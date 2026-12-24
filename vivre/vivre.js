(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var kc=0,Ia=1,Hc=2;var La=1,$r=2,In=3,Hn=0,Vt=1,dn=2,Yn=0,bi=1,Ii=2,Da=3,Ua=4,Vc=5,oi=100,Gc=101,Wc=102,qc=103,Xc=104,Yc=200,Zc=201,$c=202,Jc=203,wr=204,Er=205,Kc=206,jc=207,Qc=208,el=209,tl=210,nl=211,il=212,sl=213,rl=214,Jr=0,Kr=1,jr=2,Si=3,Qr=4,eo=5,to=6,no=7,Na=0,ol=1,al=2,Zn=0,cl=1,ll=2,hl=3,ul=4,fl=5,dl=6,pl=7;var Fa=300,Li=301,Di=302,io=303,so=304,Hs=306,Vn=1e3,ri=1001,Tr=1002,Zt=1003,ml=1004;var Vs=1005;var Pt=1006,ro=1007;var $t=1008;var pn=1009,Oa=1010,Ba=1011,hs=1012,oo=1013,Ln=1014,mn=1015,ui=1016,ao=1017,co=1018,us=1020,za=35902,ka=35899,Ha=1021,Va=1022,Jt=1023,ss=1026,fs=1027,fi=1028,lo=1029,Gs=1030,ho=1031;var uo=1033,Ws=33776,qs=33777,Xs=33778,Ys=33779,fo=35840,po=35841,mo=35842,go=35843,vo=36196,xo=37492,_o=37496,yo=37808,Mo=37809,bo=37810,So=37811,wo=37812,Eo=37813,To=37814,Ao=37815,Co=37816,Ro=37817,Po=37818,Io=37819,Lo=37820,Do=37821,Uo=36492,No=36494,Fo=36495,Oo=36283,Bo=36284,zo=36285,ko=36286;var Es=2300,Ar=2301,Sr=2302,ba=2400,Sa=2401,wa=2402;var gl=3200,vl=3201;var xl=0,_l=1,Kt="",Ft="srgb",Gn="srgb-linear",Ts="linear",Mt="srgb";var Mi=7680;var Ea=519,yl=512,Ml=513,bl=514,Ga=515,Sl=516,wl=517,El=518,Tl=519,Ta=35044;var Wa="300 es",Sn=2e3,As=2001;var Wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jo=Math.PI/180,Cr=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Wh(i,e){return(i%e+e)%e}function Qo(i,e,t){return(1-t)*i+t*e}function xs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function cn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var rt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],c=n[s+1],l=n[s+2],d=n[s+3],f=r[o+0],m=r[o+1],b=r[o+2],S=r[o+3];if(a===0){e[t+0]=h,e[t+1]=c,e[t+2]=l,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=b,e[t+3]=S;return}if(d!==S||h!==f||c!==m||l!==b){let _=1-a,u=h*f+c*m+l*b+d*S,T=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let C=Math.sqrt(M),I=Math.atan2(C,u*T);_=Math.sin(_*I)/C,a=Math.sin(a*I)/C}let y=a*T;if(h=h*_+f*y,c=c*_+m*y,l=l*_+b*y,d=d*_+S*y,_===1-a){let C=1/Math.sqrt(h*h+c*c+l*l+d*d);h*=C,c*=C,l*=C,d*=C}}e[t]=h,e[t+1]=c,e[t+2]=l,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],h=n[s+1],c=n[s+2],l=n[s+3],d=r[o],f=r[o+1],m=r[o+2],b=r[o+3];return e[t]=a*b+l*d+h*m-c*f,e[t+1]=h*b+l*f+c*d-a*m,e[t+2]=c*b+l*m+a*f-h*d,e[t+3]=l*b-a*d-h*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,c=a(n/2),l=a(s/2),d=a(r/2),f=h(n/2),m=h(s/2),b=h(r/2);switch(o){case"XYZ":this._x=f*l*d+c*m*b,this._y=c*m*d-f*l*b,this._z=c*l*b+f*m*d,this._w=c*l*d-f*m*b;break;case"YXZ":this._x=f*l*d+c*m*b,this._y=c*m*d-f*l*b,this._z=c*l*b-f*m*d,this._w=c*l*d+f*m*b;break;case"ZXY":this._x=f*l*d-c*m*b,this._y=c*m*d+f*l*b,this._z=c*l*b+f*m*d,this._w=c*l*d-f*m*b;break;case"ZYX":this._x=f*l*d-c*m*b,this._y=c*m*d+f*l*b,this._z=c*l*b-f*m*d,this._w=c*l*d+f*m*b;break;case"YZX":this._x=f*l*d+c*m*b,this._y=c*m*d+f*l*b,this._z=c*l*b-f*m*d,this._w=c*l*d-f*m*b;break;case"XZY":this._x=f*l*d-c*m*b,this._y=c*m*d-f*l*b,this._z=c*l*b+f*m*d,this._w=c*l*d+f*m*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],c=t[2],l=t[6],d=t[10],f=n+a+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(l-h)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(l-h)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(h+l)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(h+l)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,c=t._z,l=t._w;return this._x=n*l+o*a+s*c-r*h,this._y=s*l+o*h+r*a-n*c,this._z=r*l+o*c+n*h-s*a,this._w=o*l-n*a-s*h-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let h=1-a*a;if(h<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(h),l=Math.atan2(c,a),d=Math.sin((1-t)*l)/c,f=Math.sin(t*l)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ce=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,c=2*(o*s-a*n),l=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+h*c+o*d-a*l,this.y=n+h*l+a*c-r*d,this.z=s+h*d+r*l-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ea.copy(this).projectOnVector(e),this.sub(ea)}reflect(e){return this.sub(ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ea=new ce,vc=new wn,at=class i{constructor(e,t,n,s,r,o,a,h,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,c)}set(e,t,n,s,r,o,a,h,c){let l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=h,l[6]=n,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],l=n[4],d=n[7],f=n[2],m=n[5],b=n[8],S=s[0],_=s[3],u=s[6],T=s[1],M=s[4],y=s[7],C=s[2],I=s[5],L=s[8];return r[0]=o*S+a*T+h*C,r[3]=o*_+a*M+h*I,r[6]=o*u+a*y+h*L,r[1]=c*S+l*T+d*C,r[4]=c*_+l*M+d*I,r[7]=c*u+l*y+d*L,r[2]=f*S+m*T+b*C,r[5]=f*_+m*M+b*I,r[8]=f*u+m*y+b*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],l=e[8];return t*o*l-t*a*c-n*r*l+n*a*h+s*r*c-s*o*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],l=e[8],d=l*o-a*c,f=a*h-l*r,m=c*r-o*h,b=t*d+n*f+s*m;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/b;return e[0]=d*S,e[1]=(s*c-l*n)*S,e[2]=(a*n-s*o)*S,e[3]=f*S,e[4]=(l*t-s*h)*S,e[5]=(s*r-a*t)*S,e[6]=m*S,e[7]=(n*h-c*t)*S,e[8]=(o*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*o+c*a)+o+e,-s*c,s*h,-s*(-c*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ta.makeScale(e,t)),this}rotate(e){return this.premultiply(ta.makeRotation(-e)),this}translate(e,t){return this.premultiply(ta.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ta=new at;function qa(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Al(){let i=Cs("canvas");return i.style.display="block",i}var xc={};function rs(i){i in xc||(xc[i]=!0,console.warn(i))}function Cl(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var _c=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qh(){let i={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kt?Ts:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gn]:{primaries:e,whitePoint:n,transfer:Ts,toXYZ:_c,fromXYZ:yc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:_c,fromXYZ:yc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var _t=qh();function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wi,Rr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wi===void 0&&(Wi=Cs("canvas")),Wi.width=e.width,Wi.height=e.height;let s=Wi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Wi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=kn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(kn(t[n]/255)*255):t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xh=0,os=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(na(s[o].image)):r.push(na(s[o]))}else r=na(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yh=0,ia=new ce,Ht=class i extends Wn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ri,s=ri,r=Pt,o=$t,a=Jt,h=pn,c=i.DEFAULT_ANISOTROPY,l=Kt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=Zs(),this.name="",this.source=new os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ia).x}get height(){return this.source.getSize(ia).y}get depth(){return this.source.getSize(ia).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fa)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Fa;Ht.DEFAULT_ANISOTROPY=1;var vt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,c=h[0],l=h[4],d=h[8],f=h[1],m=h[5],b=h[9],S=h[2],_=h[6],u=h[10];if(Math.abs(l-f)<.01&&Math.abs(d-S)<.01&&Math.abs(b-_)<.01){if(Math.abs(l+f)<.1&&Math.abs(d+S)<.1&&Math.abs(b+_)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(m+1)/2,C=(u+1)/2,I=(l+f)/4,L=(d+S)/4,p=(b+_)/4;return M>y&&M>C?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=I/n,r=L/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=I/s,r=p/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=L/r,s=p/r),this.set(n,s,r,t),this}let T=Math.sqrt((_-b)*(_-b)+(d-S)*(d-S)+(f-l)*(f-l));return Math.abs(T)<.001&&(T=1),this.x=(_-b)/T,this.y=(d-S)/T,this.z=(f-l)/T,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pr=class extends Wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Ht(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new os(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Pr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wi=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ir=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(e=new ce(1/0,1/0,1/0),t=new ce(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)),nr.applyMatrix4(e.matrixWorld),this.union(nr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_s),ir.subVectors(this.max,_s),qi.subVectors(e.a,_s),Xi.subVectors(e.b,_s),Yi.subVectors(e.c,_s),jn.subVectors(Xi,qi),Qn.subVectors(Yi,Xi),vi.subVectors(qi,Yi);let t=[0,-jn.z,jn.y,0,-Qn.z,Qn.y,0,-vi.z,vi.y,jn.z,0,-jn.x,Qn.z,0,-Qn.x,vi.z,0,-vi.x,-jn.y,jn.x,0,-Qn.y,Qn.x,0,-vi.y,vi.x,0];return!sa(t,qi,Xi,Yi,ir)||(t=[1,0,0,0,1,0,0,0,1],!sa(t,qi,Xi,Yi,ir))?!1:(sr.crossVectors(jn,Qn),t=[sr.x,sr.y,sr.z],sa(t,qi,Xi,Yi,ir))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Nn=[new ce,new ce,new ce,new ce,new ce,new ce,new ce,new ce],yn=new ce,nr=new Cn,qi=new ce,Xi=new ce,Yi=new ce,jn=new ce,Qn=new ce,vi=new ce,_s=new ce,ir=new ce,sr=new ce,xi=new ce;function sa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xi.fromArray(i,r);let a=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),h=e.dot(xi),c=t.dot(xi),l=n.dot(xi);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>a)return!1}return!0}var Zh=new Cn,ys=new ce,ra=new ce,nn=class{constructor(e=new ce,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ys.subVectors(e,this.center);let t=ys.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ra.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ys.copy(e.center).add(ra)),this.expandByPoint(ys.copy(e.center).sub(ra))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fn=new ce,oa=new ce,rr=new ce,ei=new ce,aa=new ce,or=new ce,ca=new ce,Rs=class{constructor(e=new ce,t=new ce(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){oa.copy(e).add(t).multiplyScalar(.5),rr.copy(t).sub(e).normalize(),ei.copy(this.origin).sub(oa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(rr),a=ei.dot(this.direction),h=-ei.dot(rr),c=ei.lengthSq(),l=Math.abs(1-o*o),d,f,m,b;if(l>0)if(d=o*h-a,f=o*a-h,b=r*l,d>=0)if(f>=-b)if(f<=b){let S=1/l;d*=S,f*=S,m=d*(d+o*f+2*a)+f*(o*d+f+2*h)+c}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*h)+c;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*h)+c;else f<=-b?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-h),r),m=-d*d+f*(f+2*h)+c):f<=b?(d=0,f=Math.min(Math.max(-r,-h),r),m=f*(f+2*h)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-h),r),m=-d*d+f*(f+2*h)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(oa).addScaledVector(rr,f),m}intersectSphere(e,t){Fn.subVectors(e.center,this.origin);let n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h,c=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),l>=0?(r=(e.min.y-f.y)*l,o=(e.max.y-f.y)*l):(r=(e.max.y-f.y)*l,o=(e.min.y-f.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,h=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,h=(e.min.z-f.z)*d),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,s,r){aa.subVectors(t,e),or.subVectors(n,e),ca.crossVectors(aa,or);let o=this.direction.dot(ca),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ei.subVectors(this.origin,e);let h=a*this.direction.dot(or.crossVectors(ei,or));if(h<0)return null;let c=a*this.direction.dot(aa.cross(ei));if(c<0||h+c>o)return null;let l=-a*ei.dot(ca);return l<0?null:this.at(l/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class i{constructor(e,t,n,s,r,o,a,h,c,l,d,f,m,b,S,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,c,l,d,f,m,b,S,_)}set(e,t,n,s,r,o,a,h,c,l,d,f,m,b,S,_){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=h,u[2]=c,u[6]=l,u[10]=d,u[14]=f,u[3]=m,u[7]=b,u[11]=S,u[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Zi.setFromMatrixColumn(e,0).length(),r=1/Zi.setFromMatrixColumn(e,1).length(),o=1/Zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),c=Math.sin(s),l=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*l,m=o*d,b=a*l,S=a*d;t[0]=h*l,t[4]=-h*d,t[8]=c,t[1]=m+b*c,t[5]=f-S*c,t[9]=-a*h,t[2]=S-f*c,t[6]=b+m*c,t[10]=o*h}else if(e.order==="YXZ"){let f=h*l,m=h*d,b=c*l,S=c*d;t[0]=f+S*a,t[4]=b*a-m,t[8]=o*c,t[1]=o*d,t[5]=o*l,t[9]=-a,t[2]=m*a-b,t[6]=S+f*a,t[10]=o*h}else if(e.order==="ZXY"){let f=h*l,m=h*d,b=c*l,S=c*d;t[0]=f-S*a,t[4]=-o*d,t[8]=b+m*a,t[1]=m+b*a,t[5]=o*l,t[9]=S-f*a,t[2]=-o*c,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let f=o*l,m=o*d,b=a*l,S=a*d;t[0]=h*l,t[4]=b*c-m,t[8]=f*c+S,t[1]=h*d,t[5]=S*c+f,t[9]=m*c-b,t[2]=-c,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let f=o*h,m=o*c,b=a*h,S=a*c;t[0]=h*l,t[4]=S-f*d,t[8]=b*d+m,t[1]=d,t[5]=o*l,t[9]=-a*l,t[2]=-c*l,t[6]=m*d+b,t[10]=f-S*d}else if(e.order==="XZY"){let f=o*h,m=o*c,b=a*h,S=a*c;t[0]=h*l,t[4]=-d,t[8]=c*l,t[1]=f*d+S,t[5]=o*l,t[9]=m*d-b,t[2]=b*d-m,t[6]=a*l,t[10]=S*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($h,e,Jh)}lookAt(e,t,n){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ti.crossVectors(n,hn),ti.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ti.crossVectors(n,hn)),ti.normalize(),ar.crossVectors(hn,ti),s[0]=ti.x,s[4]=ar.x,s[8]=hn.x,s[1]=ti.y,s[5]=ar.y,s[9]=hn.y,s[2]=ti.z,s[6]=ar.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],l=n[1],d=n[5],f=n[9],m=n[13],b=n[2],S=n[6],_=n[10],u=n[14],T=n[3],M=n[7],y=n[11],C=n[15],I=s[0],L=s[4],p=s[8],g=s[12],x=s[1],v=s[5],w=s[9],F=s[13],E=s[2],U=s[6],R=s[10],B=s[14],k=s[3],q=s[7],Y=s[11],$=s[15];return r[0]=o*I+a*x+h*E+c*k,r[4]=o*L+a*v+h*U+c*q,r[8]=o*p+a*w+h*R+c*Y,r[12]=o*g+a*F+h*B+c*$,r[1]=l*I+d*x+f*E+m*k,r[5]=l*L+d*v+f*U+m*q,r[9]=l*p+d*w+f*R+m*Y,r[13]=l*g+d*F+f*B+m*$,r[2]=b*I+S*x+_*E+u*k,r[6]=b*L+S*v+_*U+u*q,r[10]=b*p+S*w+_*R+u*Y,r[14]=b*g+S*F+_*B+u*$,r[3]=T*I+M*x+y*E+C*k,r[7]=T*L+M*v+y*U+C*q,r[11]=T*p+M*w+y*R+C*Y,r[15]=T*g+M*F+y*B+C*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],c=e[13],l=e[2],d=e[6],f=e[10],m=e[14],b=e[3],S=e[7],_=e[11],u=e[15];return b*(+r*h*d-s*c*d-r*a*f+n*c*f+s*a*m-n*h*m)+S*(+t*h*m-t*c*f+r*o*f-s*o*m+s*c*l-r*h*l)+_*(+t*c*d-t*a*m-r*o*d+n*o*m+r*a*l-n*c*l)+u*(-s*a*l-t*h*d+t*a*f+s*o*d-n*o*f+n*h*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],l=e[8],d=e[9],f=e[10],m=e[11],b=e[12],S=e[13],_=e[14],u=e[15],T=d*_*c-S*f*c+S*h*m-a*_*m-d*h*u+a*f*u,M=b*f*c-l*_*c-b*h*m+o*_*m+l*h*u-o*f*u,y=l*S*c-b*d*c+b*a*m-o*S*m-l*a*u+o*d*u,C=b*d*h-l*S*h-b*a*f+o*S*f+l*a*_-o*d*_,I=t*T+n*M+s*y+r*C;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/I;return e[0]=T*L,e[1]=(S*f*r-d*_*r-S*s*m+n*_*m+d*s*u-n*f*u)*L,e[2]=(a*_*r-S*h*r+S*s*c-n*_*c-a*s*u+n*h*u)*L,e[3]=(d*h*r-a*f*r-d*s*c+n*f*c+a*s*m-n*h*m)*L,e[4]=M*L,e[5]=(l*_*r-b*f*r+b*s*m-t*_*m-l*s*u+t*f*u)*L,e[6]=(b*h*r-o*_*r-b*s*c+t*_*c+o*s*u-t*h*u)*L,e[7]=(o*f*r-l*h*r+l*s*c-t*f*c-o*s*m+t*h*m)*L,e[8]=y*L,e[9]=(b*d*r-l*S*r-b*n*m+t*S*m+l*n*u-t*d*u)*L,e[10]=(o*S*r-b*a*r+b*n*c-t*S*c-o*n*u+t*a*u)*L,e[11]=(l*a*r-o*d*r-l*n*c+t*d*c+o*n*m-t*a*m)*L,e[12]=C*L,e[13]=(l*S*s-b*d*s+b*n*f-t*S*f-l*n*_+t*d*_)*L,e[14]=(b*a*s-o*S*s-b*n*h+t*S*h+o*n*_-t*a*_)*L,e[15]=(o*d*s-l*a*s+l*n*h-t*d*h-o*n*f+t*a*f)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,c=r*o,l=r*a;return this.set(c*o+n,c*a-s*h,c*h+s*a,0,c*a+s*h,l*a+n,l*h-s*o,0,c*h-s*a,l*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,c=r+r,l=o+o,d=a+a,f=r*c,m=r*l,b=r*d,S=o*l,_=o*d,u=a*d,T=h*c,M=h*l,y=h*d,C=n.x,I=n.y,L=n.z;return s[0]=(1-(S+u))*C,s[1]=(m+y)*C,s[2]=(b-M)*C,s[3]=0,s[4]=(m-y)*I,s[5]=(1-(f+u))*I,s[6]=(_+T)*I,s[7]=0,s[8]=(b+M)*L,s[9]=(_-T)*L,s[10]=(1-(f+S))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Zi.set(s[0],s[1],s[2]).length(),o=Zi.set(s[4],s[5],s[6]).length(),a=Zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Mn.copy(this);let c=1/r,l=1/o,d=1/a;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=l,Mn.elements[5]*=l,Mn.elements[6]*=l,Mn.elements[8]*=d,Mn.elements[9]*=d,Mn.elements[10]*=d,t.setFromRotationMatrix(Mn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Sn,h=!1){let c=this.elements,l=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s),b,S;if(h)b=r/(o-r),S=o*r/(o-r);else if(a===Sn)b=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===As)b=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=b,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Sn,h=!1){let c=this.elements,l=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s),b,S;if(h)b=1/(o-r),S=o/(o-r);else if(a===Sn)b=-2/(o-r),S=-(o+r)/(o-r);else if(a===As)b=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=b,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zi=new ce,Mn=new bt,$h=new ce(0,0,0),Jh=new ce(1,1,1),ti=new ce,ar=new ce,hn=new ce,Mc=new bt,bc=new wn,Rn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],c=s[5],l=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bc.setFromEuler(this),this.setFromQuaternion(bc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kh=0,Sc=new ce,$i=new wn,On=new bt,cr=new ce,Ms=new ce,jh=new ce,Qh=new wn,wc=new ce(1,0,0),Ec=new ce(0,1,0),Tc=new ce(0,0,1),Ac={type:"added"},eu={type:"removed"},Ji={type:"childadded",child:null},la={type:"childremoved",child:null},Nt=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ce,t=new Rn,n=new wn,s=new ce(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new at}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(wc,e)}rotateY(e){return this.rotateOnAxis(Ec,e)}rotateZ(e){return this.rotateOnAxis(Tc,e)}translateOnAxis(e,t){return Sc.copy(e).applyQuaternion(this.quaternion),this.position.add(Sc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wc,e)}translateY(e){return this.translateOnAxis(Ec,e)}translateZ(e){return this.translateOnAxis(Tc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cr.copy(e):cr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Ms,cr,this.up):On.lookAt(cr,Ms,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(On),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ac),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eu),la.child=e,this.dispatchEvent(la),la.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ac),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,e,jh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Qh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){let d=h[c];r(e.shapes,d)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),c=o(e.textures),l=o(e.images),d=o(e.shapes),f=o(e.skeletons),m=o(e.animations),b=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),b.length>0&&(n.nodes=b)}return n.object=s,n;function o(a){let h=[];for(let c in a){let l=a[c];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Nt.DEFAULT_UP=new ce(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new ce,Bn=new ce,ha=new ce,zn=new ce,Ki=new ce,ji=new ce,Cc=new ce,ua=new ce,fa=new ce,da=new ce,pa=new vt,ma=new vt,ga=new vt,si=class i{constructor(e=new ce,t=new ce,n=new ce){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bn.subVectors(e,t),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bn.subVectors(s,t),Bn.subVectors(n,t),ha.subVectors(e,t);let o=bn.dot(bn),a=bn.dot(Bn),h=bn.dot(ha),c=Bn.dot(Bn),l=Bn.dot(ha),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(c*h-a*l)*f,b=(o*l-a*h)*f;return r.set(1-m-b,b,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,zn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,zn.x),h.addScaledVector(o,zn.y),h.addScaledVector(a,zn.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return pa.setScalar(0),ma.setScalar(0),ga.setScalar(0),pa.fromBufferAttribute(e,t),ma.fromBufferAttribute(e,n),ga.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(pa,r.x),o.addScaledVector(ma,r.y),o.addScaledVector(ga,r.z),o}static isFrontFacing(e,t,n,s){return bn.subVectors(n,t),Bn.subVectors(e,t),bn.cross(Bn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),bn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ki.subVectors(s,n),ji.subVectors(r,n),ua.subVectors(e,n);let h=Ki.dot(ua),c=ji.dot(ua);if(h<=0&&c<=0)return t.copy(n);fa.subVectors(e,s);let l=Ki.dot(fa),d=ji.dot(fa);if(l>=0&&d<=l)return t.copy(s);let f=h*d-l*c;if(f<=0&&h>=0&&l<=0)return o=h/(h-l),t.copy(n).addScaledVector(Ki,o);da.subVectors(e,r);let m=Ki.dot(da),b=ji.dot(da);if(b>=0&&m<=b)return t.copy(r);let S=m*c-h*b;if(S<=0&&c>=0&&b<=0)return a=c/(c-b),t.copy(n).addScaledVector(ji,a);let _=l*b-m*d;if(_<=0&&d-l>=0&&m-b>=0)return Cc.subVectors(r,s),a=(d-l)/(d-l+(m-b)),t.copy(s).addScaledVector(Cc,a);let u=1/(_+S+f);return o=S*u,a=f*u,t.copy(n).addScaledVector(Ki,o).addScaledVector(ji,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},lr={h:0,s:0,l:0};function va(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var lt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=Wh(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=va(o,r,e+1/3),this.g=va(o,r,e),this.b=va(o,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=Rl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return _t.workingToColorSpace(Xt.copy(this),e),Math.round(pt(Xt.r*255,0,255))*65536+Math.round(pt(Xt.g*255,0,255))*256+Math.round(pt(Xt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),h,c,l=(a+o)/2;if(a===o)h=0,c=0;else{let d=o-a;switch(c=l<=.5?d/(o+a):d/(2-o-a),o){case n:h=(s-r)/d+(s<r?6:0);break;case s:h=(r-n)/d+2;break;case r:h=(n-s)/d+4;break}h/=6}return e.h=h,e.s=c,e.l=l,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Ft){_t.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(lr);let n=Qo(ni.h,lr.h,t),s=Qo(ni.s,lr.s,t),r=Qo(ni.l,lr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new lt;lt.NAMES=Rl;var tu=0,ai=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=bi,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wr,this.blendDst=Er,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ea,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wr&&(n.blendSrc=this.blendSrc),this.blendDst!==Er&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ea&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ei=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new ce,hr=new rt,nu=0,$e=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ta,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix3(e),this.setXY(t,hr.x,hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xs(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xs(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xs(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),s=cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ta&&(e.usage=this.usage),e}};var Is=class extends $e{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ls=class extends $e{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var It=class extends $e{constructor(e,t,n){super(new Float32Array(e),t,n)}},iu=0,xn=new bt,xa=new Nt,Qi=new ce,un=new Cn,bs=new Cn,zt=new ce,ut=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qa(e)?Ls:Is)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return xa.lookAt(e),xa.updateMatrix(),this.applyMatrix4(xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new It(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ce(-1/0,-1/0,-1/0),new ce(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ce,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];bs.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(un.min,bs.min),un.expandByPoint(zt),zt.addVectors(un.max,bs.max),un.expandByPoint(zt)):(un.expandByPoint(bs.min),un.expandByPoint(bs.max))}un.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],h=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)zt.fromBufferAttribute(a,c),h&&(Qi.fromBufferAttribute(e,c),zt.add(Qi)),s=Math.max(s,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let p=0;p<n.count;p++)a[p]=new ce,h[p]=new ce;let c=new ce,l=new ce,d=new ce,f=new rt,m=new rt,b=new rt,S=new ce,_=new ce;function u(p,g,x){c.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),d.fromBufferAttribute(n,x),f.fromBufferAttribute(r,p),m.fromBufferAttribute(r,g),b.fromBufferAttribute(r,x),l.sub(c),d.sub(c),m.sub(f),b.sub(f);let v=1/(m.x*b.y-b.x*m.y);isFinite(v)&&(S.copy(l).multiplyScalar(b.y).addScaledVector(d,-m.y).multiplyScalar(v),_.copy(d).multiplyScalar(m.x).addScaledVector(l,-b.x).multiplyScalar(v),a[p].add(S),a[g].add(S),a[x].add(S),h[p].add(_),h[g].add(_),h[x].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let p=0,g=T.length;p<g;++p){let x=T[p],v=x.start,w=x.count;for(let F=v,E=v+w;F<E;F+=3)u(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let M=new ce,y=new ce,C=new ce,I=new ce;function L(p){C.fromBufferAttribute(s,p),I.copy(C);let g=a[p];M.copy(g),M.sub(C.multiplyScalar(C.dot(g))).normalize(),y.crossVectors(I,g);let v=y.dot(h[p])<0?-1:1;o.setXYZW(p,M.x,M.y,M.z,v)}for(let p=0,g=T.length;p<g;++p){let x=T[p],v=x.start,w=x.count;for(let F=v,E=v+w;F<E;F+=3)L(e.getX(F+0)),L(e.getX(F+1)),L(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new ce,r=new ce,o=new ce,a=new ce,h=new ce,c=new ce,l=new ce,d=new ce;if(e)for(let f=0,m=e.count;f<m;f+=3){let b=e.getX(f+0),S=e.getX(f+1),_=e.getX(f+2);s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,S),o.fromBufferAttribute(t,_),l.subVectors(o,r),d.subVectors(s,r),l.cross(d),a.fromBufferAttribute(n,b),h.fromBufferAttribute(n,S),c.fromBufferAttribute(n,_),a.add(l),h.add(l),c.add(l),n.setXYZ(b,a.x,a.y,a.z),n.setXYZ(S,h.x,h.y,h.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),l.subVectors(o,r),d.subVectors(s,r),l.cross(d),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,h){let c=a.array,l=a.itemSize,d=a.normalized,f=new c.constructor(h.length*l),m=0,b=0;for(let S=0,_=h.length;S<_;S++){a.isInterleavedBufferAttribute?m=h[S]*a.data.stride+a.offset:m=h[S]*l;for(let u=0;u<l;u++)f[b++]=c[m++]}return new $e(f,l,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let h=s[a],c=e(h,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let h=[],c=r[a];for(let l=0,d=c.length;l<d;l++){let f=c[l],m=e(f,n);h.push(m)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],l=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];l.push(m.toJSON(e.data))}l.length>0&&(s[h]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let l=s[c];this.setAttribute(c,l.clone(t))}let r=e.morphAttributes;for(let c in r){let l=[],d=r[c];for(let f=0,m=d.length;f<m;f++)l.push(d[f].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,l=o.length;c<l;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rc=new bt,_i=new Rs,ur=new nn,Pc=new ce,fr=new ce,dr=new ce,pr=new ce,_a=new ce,mr=new ce,Ic=new ce,gr=new ce,ft=class extends Nt{constructor(e=new ut,t=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){mr.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let l=a[h],d=r[h];l!==0&&(_a.fromBufferAttribute(d,e),o?mr.addScaledVector(_a,l):mr.addScaledVector(_a.sub(t),l))}t.add(mr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(ur.containsPoint(_i.origin)===!1&&(_i.intersectSphere(ur,Pc)===null||_i.origin.distanceToSquared(Pc)>(e.far-e.near)**2))&&(Rc.copy(r).invert(),_i.copy(e.ray).applyMatrix4(Rc),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let b=0,S=f.length;b<S;b++){let _=f[b],u=o[_.materialIndex],T=Math.max(_.start,m.start),M=Math.min(a.count,Math.min(_.start+_.count,m.start+m.count));for(let y=T,C=M;y<C;y+=3){let I=a.getX(y),L=a.getX(y+1),p=a.getX(y+2);s=vr(this,u,e,n,c,l,d,I,L,p),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let b=Math.max(0,m.start),S=Math.min(a.count,m.start+m.count);for(let _=b,u=S;_<u;_+=3){let T=a.getX(_),M=a.getX(_+1),y=a.getX(_+2);s=vr(this,o,e,n,c,l,d,T,M,y),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let b=0,S=f.length;b<S;b++){let _=f[b],u=o[_.materialIndex],T=Math.max(_.start,m.start),M=Math.min(h.count,Math.min(_.start+_.count,m.start+m.count));for(let y=T,C=M;y<C;y+=3){let I=y,L=y+1,p=y+2;s=vr(this,u,e,n,c,l,d,I,L,p),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let b=Math.max(0,m.start),S=Math.min(h.count,m.start+m.count);for(let _=b,u=S;_<u;_+=3){let T=_,M=_+1,y=_+2;s=vr(this,o,e,n,c,l,d,T,M,y),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function su(i,e,t,n,s,r,o,a){let h;if(e.side===Vt?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===Hn,a),h===null)return null;gr.copy(a),gr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(gr);return c<t.near||c>t.far?null:{distance:c,point:gr.clone(),object:i}}function vr(i,e,t,n,s,r,o,a,h,c){i.getVertexPosition(a,fr),i.getVertexPosition(h,dr),i.getVertexPosition(c,pr);let l=su(i,e,t,n,fr,dr,pr,Ic);if(l){let d=new ce;si.getBarycoord(Ic,fr,dr,pr,d),s&&(l.uv=si.getInterpolatedAttribute(s,a,h,c,d,new rt)),r&&(l.uv1=si.getInterpolatedAttribute(r,a,h,c,d,new rt)),o&&(l.normal=si.getInterpolatedAttribute(o,a,h,c,d,new ce),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let f={a,b:h,c,normal:new ce,materialIndex:0};si.getNormal(fr,dr,pr,f.normal),l.face=f,l.barycoord=d}return l}var qn=class i extends ut{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],c=[],l=[],d=[],f=0,m=0;b("z","y","x",-1,-1,n,t,e,o,r,0),b("z","y","x",1,-1,n,t,-e,o,r,1),b("x","z","y",1,1,e,n,t,s,o,2),b("x","z","y",1,-1,e,n,-t,s,o,3),b("x","y","z",1,-1,e,t,n,s,r,4),b("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(l,3)),this.setAttribute("uv",new It(d,2));function b(S,_,u,T,M,y,C,I,L,p,g){let x=y/L,v=C/p,w=y/2,F=C/2,E=I/2,U=L+1,R=p+1,B=0,k=0,q=new ce;for(let Y=0;Y<R;Y++){let $=Y*v-F;for(let N=0;N<U;N++){let W=N*x-w;q[S]=W*T,q[_]=$*M,q[u]=E,c.push(q.x,q.y,q.z),q[S]=0,q[_]=0,q[u]=I>0?1:-1,l.push(q.x,q.y,q.z),d.push(N/L),d.push(1-Y/p),B+=1}}for(let Y=0;Y<p;Y++)for(let $=0;$<L;$++){let N=f+$+U*Y,W=f+$+U*(Y+1),J=f+($+1)+U*(Y+1),j=f+($+1)+U*Y;h.push(N,W,j),h.push(W,J,j),k+=6}a.addGroup(m,k,g),m+=k,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ui(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=Ui(i[t]);for(let s in n)e[s]=n[s]}return e}function ru(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xa(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var _n={clone:Ui,merge:jt},ou=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,au=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ou,this.fragmentShader=au,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ui(e.uniforms),this.uniformsGroups=ru(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ds=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ii=new ce,Lc=new rt,Dc=new rt,Yt=class extends Ds{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ii.x,ii.y).multiplyScalar(-e/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-e/ii.z)}getViewSize(e,t){return this.getViewBounds(e,Lc,Dc),t.subVectors(Dc,Lc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/c,s*=o.width/h,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},es=-90,ts=1,Lr=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(es,ts,e,t);s.layers=this.layers,this.add(s);let r=new Yt(es,ts,e,t);r.layers=this.layers,this.add(r);let o=new Yt(es,ts,e,t);o.layers=this.layers,this.add(o);let a=new Yt(es,ts,e,t);a.layers=this.layers,this.add(a);let h=new Yt(es,ts,e,t);h.layers=this.layers,this.add(h);let c=new Yt(es,ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(let c of t)this.remove(c);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===As)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,c,l]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(d,f,m),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},Us=class extends Ht{constructor(e=[],t=Li,n,s,r,o,a,h,c,l){super(e,t,n,s,r,o,a,h,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Dr=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Us(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new xt({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Yn});r.uniforms.tEquirect.value=t;let o=new ft(s,r),a=t.minFilter;return t.minFilter===$t&&(t.minFilter=Pt),new Lr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},en=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},cu={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ce,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ce),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ce,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ce),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let S of e.hand.values()){let _=t.getJointPose(S,n),u=this._getHandJoint(c,S);_!==null&&(u.matrix.fromArray(_.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=_.radius),u.visible=_!==null}let l=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=l.position.distanceTo(d.position),m=.02,b=.005;c.inputState.pinching&&f>m+b?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-b&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cu)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ti=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var En=class extends Ht{constructor(e=null,t=1,n=1,s,r,o,a,h,c=Zt,l=Zt,d,f){super(null,o,a,h,c,l,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lt=class extends $e{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ns=new bt,Uc=new bt,xr=[],Nc=new Cn,lu=new bt,Ss=new ft,ws=new nn,ci=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),Nc.copy(e.boundingBox).applyMatrix4(ns),this.boundingBox.union(Nc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),ws.copy(e.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),e.ray.intersectsSphere(ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ns),Uc.multiplyMatrices(n,ns),Ss.matrixWorld=Uc,Ss.raycast(e,xr);for(let o=0,a=xr.length;o<a;o++){let h=xr[o];h.instanceId=r,h.object=this,t.push(h)}xr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Lt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new En(new Float32Array(s*this.count),s,this.count,fi,mn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;r[h]=a,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ya=new ce,hu=new ce,uu=new at,An=class{constructor(e=new ce(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ya.subVectors(n,t).cross(hu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ya),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||uu.getNormalMatrix(e),s=this.coplanarPoint(ya).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},yi=new nn,fu=new rt(.5,.5),_r=new ce,cs=class{constructor(e=new An,t=new An,n=new An,s=new An,r=new An,o=new An){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],c=r[3],l=r[4],d=r[5],f=r[6],m=r[7],b=r[8],S=r[9],_=r[10],u=r[11],T=r[12],M=r[13],y=r[14],C=r[15];if(s[0].setComponents(c-o,m-l,u-b,C-T).normalize(),s[1].setComponents(c+o,m+l,u+b,C+T).normalize(),s[2].setComponents(c+a,m+d,u+S,C+M).normalize(),s[3].setComponents(c-a,m-d,u-S,C-M).normalize(),n)s[4].setComponents(h,f,_,y).normalize(),s[5].setComponents(c-h,m-f,u-_,C-y).normalize();else if(s[4].setComponents(c-h,m-f,u-_,C-y).normalize(),t===Sn)s[5].setComponents(c+h,m+f,u+_,C+y).normalize();else if(t===As)s[5].setComponents(h,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){yi.center.set(0,0,0);let t=fu.distanceTo(e.center);return yi.radius=.7071067811865476+t,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_r.x=s.normal.x>0?e.max.x:e.min.x,_r.y=s.normal.y>0?e.max.y:e.min.y,_r.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ur=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fc=new bt,Aa=new Rs,yr=new nn,Mr=new ce,Pn=class extends Nt{constructor(e=new ut,t=new Ur){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(s),yr.radius+=r,e.ray.intersectsSphere(yr)===!1)return;Fc.copy(s).invert(),Aa.copy(e.ray).applyMatrix4(Fc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let b=f,S=m;b<S;b++){let _=c.getX(b);Mr.fromBufferAttribute(d,_),Oc(Mr,_,h,s,e,t,this)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let b=f,S=m;b<S;b++)Mr.fromBufferAttribute(d,b),Oc(Mr,b,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oc(i,e,t,n,s,r,o){let a=Aa.distanceSqToPoint(i);if(a<t){let h=new ce;Aa.closestPointToPoint(i,h),h.applyMatrix4(n);let c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ai=class extends Ht{constructor(e,t,n,s,r,o,a,h,c){super(e,t,n,s,r,o,a,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ci=class extends Ht{constructor(e,t,n=Ln,s,r,o,a=Zt,h=Zt,c,l=ss,d=1){if(l!==ss&&l!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,o,a,h,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ns=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ls=class i extends ut{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],h=[],c=[],l=t/2,d=Math.PI/2*e,f=t,m=2*d+f,b=n*2+r,S=s+1,_=new ce,u=new ce;for(let T=0;T<=b;T++){let M=0,y=0,C=0,I=0;if(T<=n){let g=T/n,x=g*Math.PI/2;y=-l-e*Math.cos(x),C=e*Math.sin(x),I=-e*Math.cos(x),M=g*d}else if(T<=n+r){let g=(T-n)/r;y=-l+g*t,C=e,I=0,M=d+g*f}else{let g=(T-n-r)/n,x=g*Math.PI/2;y=l+e*Math.sin(x),C=e*Math.cos(x),I=e*Math.sin(x),M=d+f+g*d}let L=Math.max(0,Math.min(1,M/m)),p=0;T===0?p=.5/s:T===b&&(p=-.5/s);for(let g=0;g<=s;g++){let x=g/s,v=x*Math.PI*2,w=Math.sin(v),F=Math.cos(v);u.x=-C*F,u.y=y,u.z=C*w,a.push(u.x,u.y,u.z),_.set(-C*F,I,C*w),_.normalize(),h.push(_.x,_.y,_.z),c.push(x+p,L)}if(T>0){let g=(T-1)*S;for(let x=0;x<s;x++){let v=g+x,w=g+x+1,F=T*S+x,E=T*S+x+1;o.push(v,w,F),o.push(w,E,F)}}}this.setIndex(o),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Fs=class i extends ut{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};let c=this;s=Math.floor(s),r=Math.floor(r);let l=[],d=[],f=[],m=[],b=0,S=[],_=n/2,u=0;T(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(l),this.setAttribute("position",new It(d,3)),this.setAttribute("normal",new It(f,3)),this.setAttribute("uv",new It(m,2));function T(){let y=new ce,C=new ce,I=0,L=(t-e)/n;for(let p=0;p<=r;p++){let g=[],x=p/r,v=x*(t-e)+e;for(let w=0;w<=s;w++){let F=w/s,E=F*h+a,U=Math.sin(E),R=Math.cos(E);C.x=v*U,C.y=-x*n+_,C.z=v*R,d.push(C.x,C.y,C.z),y.set(U,L,R).normalize(),f.push(y.x,y.y,y.z),m.push(F,1-x),g.push(b++)}S.push(g)}for(let p=0;p<s;p++)for(let g=0;g<r;g++){let x=S[g][p],v=S[g+1][p],w=S[g+1][p+1],F=S[g][p+1];(e>0||g!==0)&&(l.push(x,v,F),I+=3),(t>0||g!==r-1)&&(l.push(v,w,F),I+=3)}c.addGroup(u,I,0),u+=I}function M(y){let C=b,I=new rt,L=new ce,p=0,g=y===!0?e:t,x=y===!0?1:-1;for(let w=1;w<=s;w++)d.push(0,_*x,0),f.push(0,x,0),m.push(.5,.5),b++;let v=b;for(let w=0;w<=s;w++){let E=w/s*h+a,U=Math.cos(E),R=Math.sin(E);L.x=g*R,L.y=_*x,L.z=g*U,d.push(L.x,L.y,L.z),f.push(0,x,0),I.x=U*.5+.5,I.y=R*.5*x+.5,m.push(I.x,I.y),b++}for(let w=0;w<s;w++){let F=C+w,E=v+w;y===!0?l.push(E,E+1,F):l.push(E+1,E,F),p+=3}c.addGroup(u,p,y===!0?1:2),u+=p}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Nr=class i extends ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),l(),this.setAttribute("position",new It(r,3)),this.setAttribute("normal",new It(r.slice(),3)),this.setAttribute("uv",new It(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let M=new ce,y=new ce,C=new ce;for(let I=0;I<t.length;I+=3)m(t[I+0],M),m(t[I+1],y),m(t[I+2],C),h(M,y,C,T)}function h(T,M,y,C){let I=C+1,L=[];for(let p=0;p<=I;p++){L[p]=[];let g=T.clone().lerp(y,p/I),x=M.clone().lerp(y,p/I),v=I-p;for(let w=0;w<=v;w++)w===0&&p===I?L[p][w]=g:L[p][w]=g.clone().lerp(x,w/v)}for(let p=0;p<I;p++)for(let g=0;g<2*(I-p)-1;g++){let x=Math.floor(g/2);g%2===0?(f(L[p][x+1]),f(L[p+1][x]),f(L[p][x])):(f(L[p][x+1]),f(L[p+1][x+1]),f(L[p+1][x]))}}function c(T){let M=new ce;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(T),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function l(){let T=new ce;for(let M=0;M<r.length;M+=3){T.x=r[M+0],T.y=r[M+1],T.z=r[M+2];let y=_(T)/2/Math.PI+.5,C=u(T)/Math.PI+.5;o.push(y,1-C)}b(),d()}function d(){for(let T=0;T<o.length;T+=6){let M=o[T+0],y=o[T+2],C=o[T+4],I=Math.max(M,y,C),L=Math.min(M,y,C);I>.9&&L<.1&&(M<.2&&(o[T+0]+=1),y<.2&&(o[T+2]+=1),C<.2&&(o[T+4]+=1))}}function f(T){r.push(T.x,T.y,T.z)}function m(T,M){let y=T*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function b(){let T=new ce,M=new ce,y=new ce,C=new ce,I=new rt,L=new rt,p=new rt;for(let g=0,x=0;g<r.length;g+=9,x+=6){T.set(r[g+0],r[g+1],r[g+2]),M.set(r[g+3],r[g+4],r[g+5]),y.set(r[g+6],r[g+7],r[g+8]),I.set(o[x+0],o[x+1]),L.set(o[x+2],o[x+3]),p.set(o[x+4],o[x+5]),C.copy(T).add(M).add(y).divideScalar(3);let v=_(C);S(I,x+0,T,v),S(L,x+2,M,v),S(p,x+4,y,v)}}function S(T,M,y,C){C<0&&T.x===1&&(o[M]=T.x-1),y.x===0&&y.z===0&&(o[M]=C/2/Math.PI+.5)}function _(T){return Math.atan2(T.z,-T.x)}function u(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Os=class i extends Nr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Bs=class i extends ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),c=a+1,l=h+1,d=e/a,f=t/h,m=[],b=[],S=[],_=[];for(let u=0;u<l;u++){let T=u*f-o;for(let M=0;M<c;M++){let y=M*d-r;b.push(y,-T,0),S.push(0,0,1),_.push(M/a),_.push(1-u/h)}}for(let u=0;u<h;u++)for(let T=0;T<a;T++){let M=T+c*u,y=T+c*(u+1),C=T+1+c*(u+1),I=T+1+c*u;m.push(M,y,I),m.push(y,C,I)}this.setIndex(m),this.setAttribute("position",new It(b,3)),this.setAttribute("normal",new It(S,3)),this.setAttribute("uv",new It(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xn=class i extends ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(o+a,Math.PI),c=0,l=[],d=new ce,f=new ce,m=[],b=[],S=[],_=[];for(let u=0;u<=n;u++){let T=[],M=u/n,y=0;u===0&&o===0?y=.5/t:u===n&&h===Math.PI&&(y=-.5/t);for(let C=0;C<=t;C++){let I=C/t;d.x=-e*Math.cos(s+I*r)*Math.sin(o+M*a),d.y=e*Math.cos(o+M*a),d.z=e*Math.sin(s+I*r)*Math.sin(o+M*a),b.push(d.x,d.y,d.z),f.copy(d).normalize(),S.push(f.x,f.y,f.z),_.push(I+y,1-M),T.push(c++)}l.push(T)}for(let u=0;u<n;u++)for(let T=0;T<t;T++){let M=l[u][T+1],y=l[u][T],C=l[u+1][T],I=l[u+1][T+1];(u!==0||o>0)&&m.push(M,y,I),(u!==n-1||h<Math.PI)&&m.push(y,C,I)}this.setIndex(m),this.setAttribute("position",new It(b,3)),this.setAttribute("normal",new It(S,3)),this.setAttribute("uv",new It(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fr=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Or=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function br(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function du(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Br=class extends Ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ba,endingEnd:ba}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sa:r=e,a=2*t-n;break;case wa:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Sa:o=e,h=2*n-t;break;case wa:o=1,h=n+s[1]-s[0];break;default:o=e-1,h=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(h-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,l=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,b=(n-t)/(s-t),S=b*b,_=S*b,u=-f*_+2*f*S-f*b,T=(1+f)*_+(-1.5-2*f)*S+(-.5+f)*b+1,M=(-1-m)*_+(1.5+m)*S+.5*b,y=m*_-m*S;for(let C=0;C!==a;++C)r[C]=u*o[l+C]+T*o[c+C]+M*o[h+C]+y*o[d+C];return r}},zr=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,l=(n-t)/(s-t),d=1-l;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[h+f]*l;return r}},kr=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=br(t,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:br(e.times,Array),values:br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new kr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Br(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Es:t=this.InterpolantFactoryMethodDiscrete;break;case Ar:t=this.InterpolantFactoryMethodLinear;break;case Sr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return Ar;case this.InterpolantFactoryMethodSmooth:return Sr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(s!==void 0&&du(s))for(let a=0,h=s.length;a!==h;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sr,r=e.length-1,o=1;for(let a=1;a<r;++a){let h=!1,c=e[a],l=e[a+1];if(c!==l&&(a!==1||c!==e[0]))if(s)h=!0;else{let d=a*n,f=d-n,m=d+n;for(let b=0;b!==n;++b){let S=t[d+b];if(S!==t[f+b]||S!==t[m+b]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let m=0;m!==n;++m)t[f+m]=t[d+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,h=o*n,c=0;c!==n;++c)t[h+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=Ar;var li=class extends fn{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Es;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var Hr=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};Hr.prototype.ValueTypeName="color";var Vr=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};Vr.prototype.ValueTypeName="number";var Gr=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-t)/(s-t),c=e*a;for(let l=c+a;c!==l;c+=4)wn.slerpFlat(r,0,o,c-a,o,c,h);return r}},zs=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Gr(this.times,this.values,this.getValueSize(),e)}};zs.prototype.ValueTypeName="quaternion";zs.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends fn{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Es;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wr=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};Wr.prototype.ValueTypeName="vector";var qr=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,d){return c.push(l,d),this},this.removeHandler=function(l){let d=c.indexOf(l);return d!==-1&&c.splice(d,2),this},this.getHandler=function(l){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],b=c[d+1];if(m.global&&(m.lastIndex=0),m.test(l))return b}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Pl=new qr,Xr=class{constructor(e){this.manager=e!==void 0?e:Pl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Ma=new bt,Bc=new ce,zc=new ce,Ca=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bc),zc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zc),t.updateMatrixWorld(),Ma.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ma,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ma)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Pi=class extends Ds{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=l*this.view.offsetY,h=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ra=class extends Ca{constructor(){super(new Pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends Yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Ra}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Tn=class extends ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Zr=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ya="\\[\\]\\.:\\/",pu=new RegExp("["+Ya+"]","g"),Za="[^"+Ya+"]",mu="[^"+Ya.replace("\\.","")+"]",gu=/((?:WC+[\/:])*)/.source.replace("WC",Za),vu=/(WCOD+)?/.source.replace("WCOD",mu),xu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Za),_u=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Za),yu=new RegExp("^"+gu+vu+xu+_u+"$"),Mu=["material","materials","bones","map"],Pa=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pu,"")}static parseTrackName(e){let t=yu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let h=n(a.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Pa;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y0=new Float32Array(1);function $a(i,e,t,n){let s=bu(n);switch(t){case Ha:return i*e;case fi:return i*e/s.components*s.byteLength;case lo:return i*e/s.components*s.byteLength;case Gs:return i*e*2/s.components*s.byteLength;case ho:return i*e*2/s.components*s.byteLength;case Va:return i*e*3/s.components*s.byteLength;case Jt:return i*e*4/s.components*s.byteLength;case uo:return i*e*4/s.components*s.byteLength;case Ws:case qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xs:case Ys:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case po:case go:return Math.max(i,16)*Math.max(e,8)/4;case fo:case mo:return Math.max(i,8)*Math.max(e,8)/2;case vo:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Do:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Uo:case No:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Oo:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zo:case ko:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bu(i){switch(i){case pn:case Oa:return{byteLength:1,components:1};case hs:case Ba:case ui:return{byteLength:2,components:1};case ao:case co:return{byteLength:2,components:4};case Ln:case oo:case mn:return{byteLength:4,components:1};case za:case ka:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function eh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wu(i){let e=new WeakMap;function t(a,h){let c=a.array,l=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,l),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,h,c){let l=h.array,d=h.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,l);else{d.sort((m,b)=>m.start-b.start);let f=0;for(let m=1;m<d.length;m++){let b=d[f],S=d[m];S.start<=b.start+b.count+1?b.count=Math.max(b.count,S.start+S.count-b.start):(++f,d[f]=S)}d.length=f+1;for(let m=0,b=d.length;m<b;m++){let S=d[m];i.bufferSubData(c,S.start*l.BYTES_PER_ELEMENT,l,S.start,S.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,h),c.version=a.version}}return{get:s,remove:r,update:o}}var Eu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tu=`#ifdef USE_ALPHAHASH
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
#endif`,Au=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ru=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Iu=`#ifdef USE_AOMAP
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
#endif`,Lu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Du=`#ifdef USE_BATCHING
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
#endif`,Uu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ou=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bu=`#ifdef USE_IRIDESCENCE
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
#endif`,zu=`#ifdef USE_BUMPMAP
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
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zu=`#define PI 3.141592653589793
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
} // validated`,$u=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ju=`vec3 transformedNormal = objectNormal;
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
#endif`,Ku=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ju=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",nf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ff=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,df=`#ifdef USE_GRADIENTMAP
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
}`,pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vf=`uniform bool receiveShadow;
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
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,_f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sf=`PhysicalMaterial material;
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
#endif`,wf=`struct PhysicalMaterial {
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
}`,Ef=`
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
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Df=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nf=`#if defined( USE_POINTS_UV )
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
#endif`,Ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hf=`#ifdef USE_MORPHTARGETS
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
#endif`,Vf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zf=`#ifdef USE_NORMALMAP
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
#endif`,$f=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ed=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,td=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,id=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,od=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ad=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ld=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hd=`float getShadowMask() {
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
}`,ud=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fd=`#ifdef USE_SKINNING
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
#endif`,dd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pd=`#ifdef USE_SKINNING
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
#endif`,md=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_d=`#ifdef USE_TRANSMISSION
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
#endif`,yd=`#ifdef USE_TRANSMISSION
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
#endif`,Md=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ed=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Td=`uniform sampler2D t2D;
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
}`,Ad=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Id=`#include <common>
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
}`,Ld=`#if DEPTH_PACKING == 3200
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
}`,Dd=`#define DISTANCE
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
}`,Ud=`#define DISTANCE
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
}`,Nd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Od=`uniform float scale;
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
}`,Bd=`uniform vec3 diffuse;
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
}`,zd=`#include <common>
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
}`,kd=`uniform vec3 diffuse;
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
}`,Hd=`#define LAMBERT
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
}`,Vd=`#define LAMBERT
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
}`,Gd=`#define MATCAP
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
}`,Wd=`#define MATCAP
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
}`,qd=`#define NORMAL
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
}`,Xd=`#define NORMAL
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
}`,Yd=`#define PHONG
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
}`,Zd=`#define PHONG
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
}`,$d=`#define STANDARD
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
}`,Jd=`#define STANDARD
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
}`,Kd=`#define TOON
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
}`,jd=`#define TOON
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
}`,Qd=`uniform float size;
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
}`,ep=`uniform vec3 diffuse;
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
}`,tp=`#include <common>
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
}`,np=`uniform vec3 color;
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
}`,ip=`uniform float rotation;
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
}`,sp=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Eu,alphahash_pars_fragment:Tu,alphamap_fragment:Au,alphamap_pars_fragment:Cu,alphatest_fragment:Ru,alphatest_pars_fragment:Pu,aomap_fragment:Iu,aomap_pars_fragment:Lu,batching_pars_vertex:Du,batching_vertex:Uu,begin_vertex:Nu,beginnormal_vertex:Fu,bsdfs:Ou,iridescence_fragment:Bu,bumpmap_pars_fragment:zu,clipping_planes_fragment:ku,clipping_planes_pars_fragment:Hu,clipping_planes_pars_vertex:Vu,clipping_planes_vertex:Gu,color_fragment:Wu,color_pars_fragment:qu,color_pars_vertex:Xu,color_vertex:Yu,common:Zu,cube_uv_reflection_fragment:$u,defaultnormal_vertex:Ju,displacementmap_pars_vertex:Ku,displacementmap_vertex:ju,emissivemap_fragment:Qu,emissivemap_pars_fragment:ef,colorspace_fragment:tf,colorspace_pars_fragment:nf,envmap_fragment:sf,envmap_common_pars_fragment:rf,envmap_pars_fragment:of,envmap_pars_vertex:af,envmap_physical_pars_fragment:xf,envmap_vertex:cf,fog_vertex:lf,fog_pars_vertex:hf,fog_fragment:uf,fog_pars_fragment:ff,gradientmap_pars_fragment:df,lightmap_pars_fragment:pf,lights_lambert_fragment:mf,lights_lambert_pars_fragment:gf,lights_pars_begin:vf,lights_toon_fragment:_f,lights_toon_pars_fragment:yf,lights_phong_fragment:Mf,lights_phong_pars_fragment:bf,lights_physical_fragment:Sf,lights_physical_pars_fragment:wf,lights_fragment_begin:Ef,lights_fragment_maps:Tf,lights_fragment_end:Af,logdepthbuf_fragment:Cf,logdepthbuf_pars_fragment:Rf,logdepthbuf_pars_vertex:Pf,logdepthbuf_vertex:If,map_fragment:Lf,map_pars_fragment:Df,map_particle_fragment:Uf,map_particle_pars_fragment:Nf,metalnessmap_fragment:Ff,metalnessmap_pars_fragment:Of,morphinstance_vertex:Bf,morphcolor_vertex:zf,morphnormal_vertex:kf,morphtarget_pars_vertex:Hf,morphtarget_vertex:Vf,normal_fragment_begin:Gf,normal_fragment_maps:Wf,normal_pars_fragment:qf,normal_pars_vertex:Xf,normal_vertex:Yf,normalmap_pars_fragment:Zf,clearcoat_normal_fragment_begin:$f,clearcoat_normal_fragment_maps:Jf,clearcoat_pars_fragment:Kf,iridescence_pars_fragment:jf,opaque_fragment:Qf,packing:ed,premultiplied_alpha_fragment:td,project_vertex:nd,dithering_fragment:id,dithering_pars_fragment:sd,roughnessmap_fragment:rd,roughnessmap_pars_fragment:od,shadowmap_pars_fragment:ad,shadowmap_pars_vertex:cd,shadowmap_vertex:ld,shadowmask_pars_fragment:hd,skinbase_vertex:ud,skinning_pars_vertex:fd,skinning_vertex:dd,skinnormal_vertex:pd,specularmap_fragment:md,specularmap_pars_fragment:gd,tonemapping_fragment:vd,tonemapping_pars_fragment:xd,transmission_fragment:_d,transmission_pars_fragment:yd,uv_pars_fragment:Md,uv_pars_vertex:bd,uv_vertex:Sd,worldpos_vertex:wd,background_vert:Ed,background_frag:Td,backgroundCube_vert:Ad,backgroundCube_frag:Cd,cube_vert:Rd,cube_frag:Pd,depth_vert:Id,depth_frag:Ld,distanceRGBA_vert:Dd,distanceRGBA_frag:Ud,equirect_vert:Nd,equirect_frag:Fd,linedashed_vert:Od,linedashed_frag:Bd,meshbasic_vert:zd,meshbasic_frag:kd,meshlambert_vert:Hd,meshlambert_frag:Vd,meshmatcap_vert:Gd,meshmatcap_frag:Wd,meshnormal_vert:qd,meshnormal_frag:Xd,meshphong_vert:Yd,meshphong_frag:Zd,meshphysical_vert:$d,meshphysical_frag:Jd,meshtoon_vert:Kd,meshtoon_frag:jd,points_vert:Qd,points_frag:ep,shadow_vert:tp,shadow_frag:np,sprite_vert:ip,sprite_frag:sp},Oe={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Dn={basic:{uniforms:jt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:jt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new lt(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:jt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:jt([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:jt([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new lt(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:jt([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:jt([Oe.points,Oe.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:jt([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:jt([Oe.common,Oe.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:jt([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:jt([Oe.sprite,Oe.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:jt([Oe.common,Oe.displacementmap,{referencePosition:{value:new ce},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:jt([Oe.lights,Oe.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Dn.physical={uniforms:jt([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var Ho={r:0,b:0,g:0},Ni=new Rn,rp=new bt;function op(i,e,t,n,s,r,o){let a=new lt(0),h=r===!0?0:1,c,l,d=null,f=0,m=null;function b(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function S(M){let y=!1,C=b(M);C===null?u(a,h):C&&C.isColor&&(u(C,1),y=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,y){let C=b(y);C&&(C.isCubeTexture||C.mapping===Hs)?(l===void 0&&(l=new ft(new qn(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:Ui(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,L,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Ni.copy(y.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),l.material.uniforms.envMap.value=C,l.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rp.makeRotationFromEuler(Ni)),l.material.toneMapped=_t.getTransfer(C.colorSpace)!==Mt,(d!==C||f!==C.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,d=C,f=C.version,m=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new ft(new Bs(2,2),new xt({name:"BackgroundMaterial",uniforms:Ui(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=_t.getTransfer(C.colorSpace)!==Mt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||f!==C.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=C,f=C.version,m=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function u(M,y){M.getRGB(Ho,Xa(i)),n.buffers.color.setClear(Ho.r,Ho.g,Ho.b,y,o)}function T(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),h=y,u(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(M){h=M,u(a,h)},render:S,addToRenderList:_,dispose:T}}function ap(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(x,v,w,F,E){let U=!1,R=d(F,w,v);r!==R&&(r=R,c(r.object)),U=m(x,F,w,E),U&&b(x,F,w,E),E!==null&&e.update(E,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(x,v,w,F),E!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))}function h(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function l(x){return i.deleteVertexArray(x)}function d(x,v,w){let F=w.wireframe===!0,E=n[x.id];E===void 0&&(E={},n[x.id]=E);let U=E[v.id];U===void 0&&(U={},E[v.id]=U);let R=U[F];return R===void 0&&(R=f(h()),U[F]=R),R}function f(x){let v=[],w=[],F=[];for(let E=0;E<t;E++)v[E]=0,w[E]=0,F[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:w,attributeDivisors:F,object:x,attributes:{},index:null}}function m(x,v,w,F){let E=r.attributes,U=v.attributes,R=0,B=w.getAttributes();for(let k in B)if(B[k].location>=0){let Y=E[k],$=U[k];if($===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&($=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&($=x.instanceColor)),Y===void 0||Y.attribute!==$||$&&Y.data!==$.data)return!0;R++}return r.attributesNum!==R||r.index!==F}function b(x,v,w,F){let E={},U=v.attributes,R=0,B=w.getAttributes();for(let k in B)if(B[k].location>=0){let Y=U[k];Y===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(Y=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(Y=x.instanceColor));let $={};$.attribute=Y,Y&&Y.data&&($.data=Y.data),E[k]=$,R++}r.attributes=E,r.attributesNum=R,r.index=F}function S(){let x=r.newAttributes;for(let v=0,w=x.length;v<w;v++)x[v]=0}function _(x){u(x,0)}function u(x,v){let w=r.newAttributes,F=r.enabledAttributes,E=r.attributeDivisors;w[x]=1,F[x]===0&&(i.enableVertexAttribArray(x),F[x]=1),E[x]!==v&&(i.vertexAttribDivisor(x,v),E[x]=v)}function T(){let x=r.newAttributes,v=r.enabledAttributes;for(let w=0,F=v.length;w<F;w++)v[w]!==x[w]&&(i.disableVertexAttribArray(w),v[w]=0)}function M(x,v,w,F,E,U,R){R===!0?i.vertexAttribIPointer(x,v,w,E,U):i.vertexAttribPointer(x,v,w,F,E,U)}function y(x,v,w,F){S();let E=F.attributes,U=w.getAttributes(),R=v.defaultAttributeValues;for(let B in U){let k=U[B];if(k.location>=0){let q=E[B];if(q===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(q=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(q=x.instanceColor)),q!==void 0){let Y=q.normalized,$=q.itemSize,N=e.get(q);if(N===void 0)continue;let W=N.buffer,J=N.type,j=N.bytesPerElement,K=J===i.INT||J===i.UNSIGNED_INT||q.gpuType===oo;if(q.isInterleavedBufferAttribute){let V=q.data,Z=V.stride,Q=q.offset;if(V.isInstancedInterleavedBuffer){for(let X=0;X<k.locationSize;X++)u(k.location+X,V.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let X=0;X<k.locationSize;X++)_(k.location+X);i.bindBuffer(i.ARRAY_BUFFER,W);for(let X=0;X<k.locationSize;X++)M(k.location+X,$/k.locationSize,J,Y,Z*j,(Q+$/k.locationSize*X)*j,K)}else{if(q.isInstancedBufferAttribute){for(let V=0;V<k.locationSize;V++)u(k.location+V,q.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let V=0;V<k.locationSize;V++)_(k.location+V);i.bindBuffer(i.ARRAY_BUFFER,W);for(let V=0;V<k.locationSize;V++)M(k.location+V,$/k.locationSize,J,Y,$*j,$/k.locationSize*V*j,K)}}else if(R!==void 0){let Y=R[B];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(k.location,Y);break;case 3:i.vertexAttrib3fv(k.location,Y);break;case 4:i.vertexAttrib4fv(k.location,Y);break;default:i.vertexAttrib1fv(k.location,Y)}}}}T()}function C(){p();for(let x in n){let v=n[x];for(let w in v){let F=v[w];for(let E in F)l(F[E].object),delete F[E];delete v[w]}delete n[x]}}function I(x){if(n[x.id]===void 0)return;let v=n[x.id];for(let w in v){let F=v[w];for(let E in F)l(F[E].object),delete F[E];delete v[w]}delete n[x.id]}function L(x){for(let v in n){let w=n[v];if(w[x.id]===void 0)continue;let F=w[x.id];for(let E in F)l(F[E].object),delete F[E];delete w[x.id]}}function p(){g(),o=!0,r!==s&&(r=s,c(r.object))}function g(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:p,resetDefaultState:g,dispose:C,releaseStatesOfGeometry:I,releaseStatesOfProgram:L,initAttributes:S,enableAttribute:_,disableUnusedAttributes:T}}function cp(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,d){d!==0&&(i.drawArraysInstanced(n,c,l,d),t.update(l,n,d))}function a(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let m=0;for(let b=0;b<d;b++)m+=l[b];t.update(m,n,1)}function h(c,l,d,f){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let b=0;b<c.length;b++)o(c[b],l[b],f[b]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,l,0,f,0,d);let b=0;for(let S=0;S<d;S++)b+=l[S]*f[S];t.update(b,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function lp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==Jt&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let p=L===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==pn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==mn&&!p)}function h(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",l=h(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=b>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:b,maxTextureSize:S,maxCubemapSize:_,maxAttributes:u,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:C,maxSamples:I}}function hp(i){let e=this,t=null,n=0,s=!1,r=!1,o=new An,a=new at,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=l(d,f,0)},this.setState=function(d,f,m){let b=d.clippingPlanes,S=d.clipIntersection,_=d.clipShadows,u=i.get(d);if(!s||b===null||b.length===0||r&&!_)r?l(null):c();else{let T=r?0:n,M=T*4,y=u.clippingState||null;h.value=y,y=l(b,f,M,m);for(let C=0;C!==M;++C)y[C]=t[C];u.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=T}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(d,f,m,b){let S=d!==null?d.length:0,_=null;if(S!==0){if(_=h.value,b!==!0||_===null){let u=m+S*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(_===null||_.length<u)&&(_=new Float32Array(u));for(let M=0,y=m;M!==S;++M,y+=4)o.copy(d[M]).applyMatrix4(T,a),o.normal.toArray(_,y),_[y+3]=o.constant}h.value=_,h.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,_}}function up(i){let e=new WeakMap;function t(o,a){return a===io?o.mapping=Li:a===so&&(o.mapping=Di),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===io||a===so)if(e.has(o)){let h=e.get(o).texture;return t(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let c=new Dr(h.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ps=4,Il=[.125,.215,.35,.446,.526,.582],Bi=20,Ja=new Pi,Ll=new lt,Ka=null,ja=0,Qa=0,ec=!1,Oi=(1+Math.sqrt(5))/2,ds=1/Oi,Dl=[new ce(-Oi,ds,0),new ce(Oi,ds,0),new ce(-ds,0,Oi),new ce(ds,0,Oi),new ce(0,Oi,-ds),new ce(0,Oi,ds),new ce(-1,1,-1),new ce(1,1,-1),new ce(-1,1,1),new ce(1,1,1)],fp=new ce,Wo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=fp}=r;Ka=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,a),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ka,ja,Qa),this._renderer.xr.enabled=ec,e.scissorTest=!1,Vo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Li||e.mapping===Di?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ka=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pt,minFilter:Pt,generateMipmaps:!1,type:ui,format:Jt,colorSpace:Gn,depthBuffer:!1},s=Ul(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ul(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dp(r)),this._blurMaterial=pp(r,e,t)}return s}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,Ja)}_sceneToCubeUV(e,t,n,s,r){let h=new Yt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(Ll),d.toneMapping=Zn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let S=new Ei({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),_=new ft(new qn,S),u=!1,T=e.background;T?T.isColor&&(S.color.copy(T),e.background=null,u=!0):(S.color.copy(Ll),u=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(h.up.set(0,c[M],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+l[M],r.y,r.z)):y===1?(h.up.set(0,0,c[M]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+l[M],r.z)):(h.up.set(0,c[M],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+l[M]));let C=this._cubeSize;Vo(s,y*C,M>2?C:0,C,C),d.setRenderTarget(s),u&&d.render(_,h),d.render(e,h)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=m,d.autoClear=f,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Li||e.mapping===Di;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let h=this._cubeSize;Vo(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(o,Ja)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Dl[(s-r-1)%Dl.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let h=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,d=new ft(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,b=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Bi-1),S=r/b,_=isFinite(r)?1+Math.floor(l*S):Bi;_>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Bi}`);let u=[],T=0;for(let L=0;L<Bi;++L){let p=L/S,g=Math.exp(-p*p/2);u.push(g),L===0?T+=g:L<_&&(T+=2*g)}for(let L=0;L<u.length;L++)u[L]=u[L]/T;f.envMap.value=e.texture,f.samples.value=_,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=b,f.mipInt.value=M-n;let y=this._sizeLods[s],C=3*y*(s>M-ps?s-M+ps:0),I=4*(this._cubeSize-y);Vo(t,C,I,3*y,2*y),h.setRenderTarget(t),h.render(d,Ja)}};function dp(i){let e=[],t=[],n=[],s=i,r=i-ps+1+Il.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let h=1/a;o>i-ps?h=Il[o-i+ps-1]:o===0&&(h=0),n.push(h);let c=1/(a-2),l=-c,d=1+c,f=[l,l,d,l,d,d,l,l,d,d,l,d],m=6,b=6,S=3,_=2,u=1,T=new Float32Array(S*b*m),M=new Float32Array(_*b*m),y=new Float32Array(u*b*m);for(let I=0;I<m;I++){let L=I%3*2/3-1,p=I>2?0:-1,g=[L,p,0,L+2/3,p,0,L+2/3,p+1,0,L,p,0,L+2/3,p+1,0,L,p+1,0];T.set(g,S*b*I),M.set(f,_*b*I);let x=[I,I,I,I,I,I];y.set(x,u*b*I)}let C=new ut;C.setAttribute("position",new $e(T,S)),C.setAttribute("uv",new $e(M,_)),C.setAttribute("faceIndex",new $e(y,u)),e.push(C),s>ps&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ul(i,e,t){let n=new tn(i,e,t);return n.texture.mapping=Hs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function pp(i,e,t){let n=new Float32Array(Bi),s=new ce(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hc(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Nl(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Fl(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function hc(){return`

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
	`}function mp(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let h=a.mapping,c=h===io||h===so,l=h===Li||h===Di;if(c||l){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Wo(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return c&&m&&m.height>0||l&&m&&s(m)?(t===null&&(t=new Wo(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let h=0,c=6;for(let l=0;l<c;l++)a[l]!==void 0&&h++;return h===c}function r(a){let h=a.target;h.removeEventListener("dispose",r);let c=e.get(h);c!==void 0&&(e.delete(h),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function gp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&rs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vp(i,e,t,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let b in f.attributes)e.remove(f.attributes[b]);f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function h(d){let f=d.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER)}function c(d){let f=[],m=d.index,b=d.attributes.position,S=0;if(m!==null){let T=m.array;S=m.version;for(let M=0,y=T.length;M<y;M+=3){let C=T[M+0],I=T[M+1],L=T[M+2];f.push(C,I,I,L,L,C)}}else if(b!==void 0){let T=b.array;S=b.version;for(let M=0,y=T.length/3-1;M<y;M+=3){let C=M+0,I=M+1,L=M+2;f.push(C,I,I,L,L,C)}}else return;let _=new(qa(f)?Ls:Is)(f,1);_.version=S;let u=r.get(d);u&&e.remove(u),r.set(d,_)}function l(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:h,getWireframeAttribute:l}}function xp(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,m){i.drawElements(n,m,r,f*o),t.update(m,n,1)}function c(f,m,b){b!==0&&(i.drawElementsInstanced(n,m,r,f*o,b),t.update(m,n,b))}function l(f,m,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,b);let _=0;for(let u=0;u<b;u++)_+=m[u];t.update(_,n,1)}function d(f,m,b,S){if(b===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let u=0;u<f.length;u++)c(f[u]/o,m[u],S[u]);else{_.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,S,0,b);let u=0;for(let T=0;T<b;T++)u+=m[T]*S[T];t.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=d}function _p(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yp(i,e,t){let n=new WeakMap,s=new vt;function r(o,a,h){let c=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=l!==void 0?l.length:0,f=n.get(a);if(f===void 0||f.count!==d){let g=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",g)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,b=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],M=0;m===!0&&(M=1),b===!0&&(M=2),S===!0&&(M=3);let y=a.attributes.position.count*M,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let I=new Float32Array(y*C*4*d),L=new wi(I,y,C,d);L.type=mn,L.needsUpdate=!0;let p=M*4;for(let x=0;x<d;x++){let v=_[x],w=u[x],F=T[x],E=y*C*4*x;for(let U=0;U<v.count;U++){let R=U*p;m===!0&&(s.fromBufferAttribute(v,U),I[E+R+0]=s.x,I[E+R+1]=s.y,I[E+R+2]=s.z,I[E+R+3]=0),b===!0&&(s.fromBufferAttribute(w,U),I[E+R+4]=s.x,I[E+R+5]=s.y,I[E+R+6]=s.z,I[E+R+7]=0),S===!0&&(s.fromBufferAttribute(F,U),I[E+R+8]=s.x,I[E+R+9]=s.y,I[E+R+10]=s.z,I[E+R+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:L,size:new rt(y,C)},n.set(a,f),a.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let S=0;S<c.length;S++)m+=c[S];let b=a.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",b),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Mp(i,e,t,n){let s=new WeakMap;function r(h){let c=n.render.frame,l=h.geometry,d=e.get(h,l);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(h){let c=h.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var th=new Ht,Ol=new Ci(1,1),nh=new wi,ih=new Ir,sh=new Us,Bl=[],zl=[],kl=new Float32Array(16),Hl=new Float32Array(9),Vl=new Float32Array(4);function gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bl[s];if(r===void 0&&(r=new Float32Array(s),Bl[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xo(i,e){let t=zl[e];t===void 0&&(t=new Int32Array(e),zl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function wp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function Ep(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Tp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Vl.set(n),i.uniformMatrix2fv(this.addr,!1,Vl),Bt(t,n)}}function Ap(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Hl.set(n),i.uniformMatrix3fv(this.addr,!1,Hl),Bt(t,n)}}function Cp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;kl.set(n),i.uniformMatrix4fv(this.addr,!1,kl),Bt(t,n)}}function Rp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Pp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function Ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function Lp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function Dp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Up(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function Np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function Fp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function Op(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ol.compareFunction=Ga,r=Ol):r=th,t.setTexture2D(e||r,s)}function Bp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ih,s)}function zp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||sh,s)}function kp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nh,s)}function Hp(i){switch(i){case 5126:return bp;case 35664:return Sp;case 35665:return wp;case 35666:return Ep;case 35674:return Tp;case 35675:return Ap;case 35676:return Cp;case 5124:case 35670:return Rp;case 35667:case 35671:return Pp;case 35668:case 35672:return Ip;case 35669:case 35673:return Lp;case 5125:return Dp;case 36294:return Up;case 36295:return Np;case 36296:return Fp;case 35678:case 36198:case 36298:case 36306:case 35682:return Op;case 35679:case 36299:case 36307:return Bp;case 35680:case 36300:case 36308:case 36293:return zp;case 36289:case 36303:case 36311:case 36292:return kp}}function Vp(i,e){i.uniform1fv(this.addr,e)}function Gp(i,e){let t=gs(e,this.size,2);i.uniform2fv(this.addr,t)}function Wp(i,e){let t=gs(e,this.size,3);i.uniform3fv(this.addr,t)}function qp(i,e){let t=gs(e,this.size,4);i.uniform4fv(this.addr,t)}function Xp(i,e){let t=gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yp(i,e){let t=gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zp(i,e){let t=gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $p(i,e){i.uniform1iv(this.addr,e)}function Jp(i,e){i.uniform2iv(this.addr,e)}function Kp(i,e){i.uniform3iv(this.addr,e)}function jp(i,e){i.uniform4iv(this.addr,e)}function Qp(i,e){i.uniform1uiv(this.addr,e)}function em(i,e){i.uniform2uiv(this.addr,e)}function tm(i,e){i.uniform3uiv(this.addr,e)}function nm(i,e){i.uniform4uiv(this.addr,e)}function im(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||th,r[o])}function sm(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ih,r[o])}function rm(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||sh,r[o])}function om(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||nh,r[o])}function am(i){switch(i){case 5126:return Vp;case 35664:return Gp;case 35665:return Wp;case 35666:return qp;case 35674:return Xp;case 35675:return Yp;case 35676:return Zp;case 5124:case 35670:return $p;case 35667:case 35671:return Jp;case 35668:case 35672:return Kp;case 35669:case 35673:return jp;case 5125:return Qp;case 36294:return em;case 36295:return tm;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return om}}var nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hp(t.type)}},ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=am(t.type)}},sc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},tc=/(\w+)(\])?(\[|\.)?/g;function Gl(i,e){i.seq.push(e),i.map[e.id]=e}function cm(i,e,t){let n=i.name,s=n.length;for(tc.lastIndex=0;;){let r=tc.exec(n),o=tc.lastIndex,a=r[1],h=r[2]==="]",c=r[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===s){Gl(t,c===void 0?new nc(a,i,e):new ic(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new sc(a),Gl(t,d)),t=d}}}var ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);cm(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Wl(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var lm=37297,hm=0;function um(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ql=new at;function fm(i){_t._getMatrix(ql,_t.workingColorSpace,i);let e=`mat3( ${ql.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case Ts:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xl(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+um(i.getShaderSource(e),a)}else return r}function dm(i,e){let t=fm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function pm(i,e){let t;switch(e){case cl:t="Linear";break;case ll:t="Reinhard";break;case hl:t="Cineon";break;case ul:t="ACESFilmic";break;case dl:t="AgX";break;case pl:t="Neutral";break;case fl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Go=new ce;function mm(){_t.getLuminanceCoefficients(Go);let i=Go.x.toFixed(4),e=Go.y.toFixed(4),t=Go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function vm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $s(i){return i!==""}function Yl(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _m=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(i){return i.replace(_m,Mm)}var ym=new Map;function Mm(i,e){let t=ht[e];if(t===void 0){let n=ym.get(e);if(n!==void 0)t=ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rc(t)}var bm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $l(i){return i.replace(bm,Sm)}function Sm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function wm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===La?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===$r?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===In&&(e="SHADOWMAP_TYPE_VSM"),e}function Em(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Li:case Di:e="ENVMAP_TYPE_CUBE";break;case Hs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Di:e="ENVMAP_MODE_REFRACTION";break}return e}function Am(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Na:e="ENVMAP_BLENDING_MULTIPLY";break;case ol:e="ENVMAP_BLENDING_MIX";break;case al:e="ENVMAP_BLENDING_ADD";break}return e}function Cm(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Rm(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,h=wm(t),c=Em(t),l=Tm(t),d=Am(t),f=Cm(t),m=gm(t),b=vm(r),S=s.createProgram(),_,u,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter($s).join(`
`),_.length>0&&(_+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter($s).join(`
`),u.length>0&&(u+=`
`)):(_=[Jl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),u=[Jl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?ht.tonemapping_pars_fragment:"",t.toneMapping!==Zn?pm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,dm("linearToOutputTexel",t.outputColorSpace),mm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($s).join(`
`)),o=rc(o),o=Yl(o,t),o=Zl(o,t),a=rc(a),a=Yl(a,t),a=Zl(a,t),o=$l(o),a=$l(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,_=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,u=["#define varying in",t.glslVersion===Wa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=T+_+o,y=T+u+a,C=Wl(s,s.VERTEX_SHADER,M),I=Wl(s,s.FRAGMENT_SHADER,y);s.attachShader(S,C),s.attachShader(S,I),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function L(v){if(i.debug.checkShaderErrors){let w=s.getProgramInfoLog(S)||"",F=s.getShaderInfoLog(C)||"",E=s.getShaderInfoLog(I)||"",U=w.trim(),R=F.trim(),B=E.trim(),k=!0,q=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,C,I);else{let Y=Xl(s,C,"vertex"),$=Xl(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+U+`
`+Y+`
`+$)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(R===""||B==="")&&(q=!1);q&&(v.diagnostics={runnable:k,programLog:U,vertexShader:{log:R,prefix:_},fragmentShader:{log:B,prefix:u}})}s.deleteShader(C),s.deleteShader(I),p=new ms(s,S),g=xm(s,S)}let p;this.getUniforms=function(){return p===void 0&&L(this),p};let g;this.getAttributes=function(){return g===void 0&&L(this),g};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(S,lm)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hm++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=C,this.fragmentShader=I,this}var Pm=0,oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ac(e),t.set(e,n)),n}},ac=class{constructor(e){this.id=Pm++,this.code=e,this.usedTimes=0}};function Im(i,e,t,n,s,r,o){let a=new Ps,h=new oc,c=new Set,l=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(g){return c.add(g),g===0?"uv":`uv${g}`}function _(g,x,v,w,F){let E=w.fog,U=F.geometry,R=g.isMeshStandardMaterial?w.environment:null,B=(g.isMeshStandardMaterial?t:e).get(g.envMap||R),k=B&&B.mapping===Hs?B.image.height:null,q=b[g.type];g.precision!==null&&(m=s.getMaxPrecision(g.precision),m!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",m,"instead."));let Y=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,$=Y!==void 0?Y.length:0,N=0;U.morphAttributes.position!==void 0&&(N=1),U.morphAttributes.normal!==void 0&&(N=2),U.morphAttributes.color!==void 0&&(N=3);let W,J,j,K;if(q){let be=Dn[q];W=be.vertexShader,J=be.fragmentShader}else W=g.vertexShader,J=g.fragmentShader,h.update(g),j=h.getVertexShaderID(g),K=h.getFragmentShaderID(g);let V=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),Q=F.isInstancedMesh===!0,X=F.isBatchedMesh===!0,te=!!g.map,z=!!g.matcap,P=!!B,le=!!g.aoMap,de=!!g.lightMap,ne=!!g.bumpMap,se=!!g.normalMap,he=!!g.displacementMap,Me=!!g.emissiveMap,ye=!!g.metalnessMap,we=!!g.roughnessMap,ze=g.anisotropy>0,H=g.clearcoat>0,A=g.dispersion>0,ae=g.iridescence>0,me=g.sheen>0,Ee=g.transmission>0,xe=ze&&!!g.anisotropyMap,Xe=H&&!!g.clearcoatMap,ee=H&&!!g.clearcoatNormalMap,Ye=H&&!!g.clearcoatRoughnessMap,Ze=ae&&!!g.iridescenceMap,_e=ae&&!!g.iridescenceThicknessMap,Ce=me&&!!g.sheenColorMap,ke=me&&!!g.sheenRoughnessMap,Fe=!!g.specularMap,Le=!!g.specularColorMap,Qe=!!g.specularIntensityMap,ie=Ee&&!!g.transmissionMap,Te=Ee&&!!g.thicknessMap,Ue=!!g.gradientMap,Ve=!!g.alphaMap,Ie=g.alphaTest>0,G=!!g.alphaHash,re=!!g.extensions,fe=Zn;g.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Se={shaderID:q,shaderType:g.type,shaderName:g.name,vertexShader:W,fragmentShader:J,defines:g.defines,customVertexShaderID:j,customFragmentShaderID:K,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:m,batching:X,batchingColor:X&&F._colorsTexture!==null,instancing:Q,instancingColor:Q&&F.instanceColor!==null,instancingMorph:Q&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Gn,alphaToCoverage:!!g.alphaToCoverage,map:te,matcap:z,envMap:P,envMapMode:P&&B.mapping,envMapCubeUVHeight:k,aoMap:le,lightMap:de,bumpMap:ne,normalMap:se,displacementMap:f&&he,emissiveMap:Me,normalMapObjectSpace:se&&g.normalMapType===_l,normalMapTangentSpace:se&&g.normalMapType===xl,metalnessMap:ye,roughnessMap:we,anisotropy:ze,anisotropyMap:xe,clearcoat:H,clearcoatMap:Xe,clearcoatNormalMap:ee,clearcoatRoughnessMap:Ye,dispersion:A,iridescence:ae,iridescenceMap:Ze,iridescenceThicknessMap:_e,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:ke,specularMap:Fe,specularColorMap:Le,specularIntensityMap:Qe,transmission:Ee,transmissionMap:ie,thicknessMap:Te,gradientMap:Ue,opaque:g.transparent===!1&&g.blending===bi&&g.alphaToCoverage===!1,alphaMap:Ve,alphaTest:Ie,alphaHash:G,combine:g.combine,mapUv:te&&S(g.map.channel),aoMapUv:le&&S(g.aoMap.channel),lightMapUv:de&&S(g.lightMap.channel),bumpMapUv:ne&&S(g.bumpMap.channel),normalMapUv:se&&S(g.normalMap.channel),displacementMapUv:he&&S(g.displacementMap.channel),emissiveMapUv:Me&&S(g.emissiveMap.channel),metalnessMapUv:ye&&S(g.metalnessMap.channel),roughnessMapUv:we&&S(g.roughnessMap.channel),anisotropyMapUv:xe&&S(g.anisotropyMap.channel),clearcoatMapUv:Xe&&S(g.clearcoatMap.channel),clearcoatNormalMapUv:ee&&S(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ye&&S(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Ze&&S(g.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&S(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&S(g.sheenColorMap.channel),sheenRoughnessMapUv:ke&&S(g.sheenRoughnessMap.channel),specularMapUv:Fe&&S(g.specularMap.channel),specularColorMapUv:Le&&S(g.specularColorMap.channel),specularIntensityMapUv:Qe&&S(g.specularIntensityMap.channel),transmissionMapUv:ie&&S(g.transmissionMap.channel),thicknessMapUv:Te&&S(g.thicknessMap.channel),alphaMapUv:Ve&&S(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(se||ze),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(te||Ve),fog:!!E,useFog:g.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:g.flatShading===!0&&g.wireframe===!1,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Z,skinning:F.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:N,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&v.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:te&&g.map.isVideoTexture===!0&&_t.getTransfer(g.map.colorSpace)===Mt,decodeVideoTextureEmissive:Me&&g.emissiveMap.isVideoTexture===!0&&_t.getTransfer(g.emissiveMap.colorSpace)===Mt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===dn,flipSided:g.side===Vt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:re&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&g.extensions.multiDraw===!0||X)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function u(g){let x=[];if(g.shaderID?x.push(g.shaderID):(x.push(g.customVertexShaderID),x.push(g.customFragmentShaderID)),g.defines!==void 0)for(let v in g.defines)x.push(v),x.push(g.defines[v]);return g.isRawShaderMaterial===!1&&(T(x,g),M(x,g),x.push(i.outputColorSpace)),x.push(g.customProgramCacheKey),x.join()}function T(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapCubeUVHeight),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.morphAttributeCount),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)}function M(g,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),g.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),g.push(a.mask)}function y(g){let x=b[g.type],v;if(x){let w=Dn[x];v=_n.clone(w.uniforms)}else v=g.uniforms;return v}function C(g,x){let v;for(let w=0,F=l.length;w<F;w++){let E=l[w];if(E.cacheKey===x){v=E,++v.usedTimes;break}}return v===void 0&&(v=new Rm(i,x,g,r),l.push(v)),v}function I(g){if(--g.usedTimes===0){let x=l.indexOf(g);l[x]=l[l.length-1],l.pop(),g.destroy()}}function L(g){h.remove(g)}function p(){h.dispose()}return{getParameters:_,getProgramCacheKey:u,getUniforms:y,acquireProgram:C,releaseProgram:I,releaseShaderCache:L,programs:l,dispose:p}}function Lm(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Dm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Kl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jl(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,f,m,b,S,_){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:b,renderOrder:d.renderOrder,z:S,group:_},i[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=b,u.renderOrder=d.renderOrder,u.z=S,u.group=_),e++,u}function a(d,f,m,b,S,_){let u=o(d,f,m,b,S,_);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):t.push(u)}function h(d,f,m,b,S,_){let u=o(d,f,m,b,S,_);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):t.unshift(u)}function c(d,f){t.length>1&&t.sort(d||Dm),n.length>1&&n.sort(f||Kl),s.length>1&&s.sort(f||Kl)}function l(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:l,sort:c}}function Um(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new jl,i.set(n,[o])):s>=r.length?(o=new jl,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Nm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ce,color:new lt};break;case"SpotLight":t={position:new ce,direction:new ce,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ce,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ce,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new ce,halfWidth:new ce,halfHeight:new ce};break}return i[e.id]=t,t}}}function Fm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Om=0;function Bm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zm(i){let e=new Nm,t=Fm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ce);let s=new ce,r=new bt,o=new bt;function a(c){let l=0,d=0,f=0;for(let g=0;g<9;g++)n.probe[g].set(0,0,0);let m=0,b=0,S=0,_=0,u=0,T=0,M=0,y=0,C=0,I=0,L=0;c.sort(Bm);for(let g=0,x=c.length;g<x;g++){let v=c[g],w=v.color,F=v.intensity,E=v.distance,U=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)l+=w.r*F,d+=w.g*F,f+=w.b*F;else if(v.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(v.sh.coefficients[R],F);L++}else if(v.isDirectionalLight){let R=e.get(v);if(R.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let B=v.shadow,k=t.get(v);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=v.shadow.matrix,T++}n.directional[m]=R,m++}else if(v.isSpotLight){let R=e.get(v);R.position.setFromMatrixPosition(v.matrixWorld),R.color.copy(w).multiplyScalar(F),R.distance=E,R.coneCos=Math.cos(v.angle),R.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),R.decay=v.decay,n.spot[S]=R;let B=v.shadow;if(v.map&&(n.spotLightMap[C]=v.map,C++,B.updateMatrices(v),v.castShadow&&I++),n.spotLightMatrix[S]=B.matrix,v.castShadow){let k=t.get(v);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,n.spotShadow[S]=k,n.spotShadowMap[S]=U,y++}S++}else if(v.isRectAreaLight){let R=e.get(v);R.color.copy(w).multiplyScalar(F),R.halfWidth.set(v.width*.5,0,0),R.halfHeight.set(0,v.height*.5,0),n.rectArea[_]=R,_++}else if(v.isPointLight){let R=e.get(v);if(R.color.copy(v.color).multiplyScalar(v.intensity),R.distance=v.distance,R.decay=v.decay,v.castShadow){let B=v.shadow,k=t.get(v);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,k.shadowCameraNear=B.camera.near,k.shadowCameraFar=B.camera.far,n.pointShadow[b]=k,n.pointShadowMap[b]=U,n.pointShadowMatrix[b]=v.shadow.matrix,M++}n.point[b]=R,b++}else if(v.isHemisphereLight){let R=e.get(v);R.skyColor.copy(v.color).multiplyScalar(F),R.groundColor.copy(v.groundColor).multiplyScalar(F),n.hemi[u]=R,u++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=d,n.ambient[2]=f;let p=n.hash;(p.directionalLength!==m||p.pointLength!==b||p.spotLength!==S||p.rectAreaLength!==_||p.hemiLength!==u||p.numDirectionalShadows!==T||p.numPointShadows!==M||p.numSpotShadows!==y||p.numSpotMaps!==C||p.numLightProbes!==L)&&(n.directional.length=m,n.spot.length=S,n.rectArea.length=_,n.point.length=b,n.hemi.length=u,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+C-I,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=L,p.directionalLength=m,p.pointLength=b,p.spotLength=S,p.rectAreaLength=_,p.hemiLength=u,p.numDirectionalShadows=T,p.numPointShadows=M,p.numSpotShadows=y,p.numSpotMaps=C,p.numLightProbes=L,n.version=Om++)}function h(c,l){let d=0,f=0,m=0,b=0,S=0,_=l.matrixWorldInverse;for(let u=0,T=c.length;u<T;u++){let M=c[u];if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(_),d++}else if(M.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(_),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(_),m++}else if(M.isRectAreaLight){let y=n.rectArea[b];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(_),o.identity(),r.copy(M.matrixWorld),r.premultiply(_),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),b++}else if(M.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(_),f++}else if(M.isHemisphereLight){let y=n.hemi[S];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(_),S++}}}return{setup:a,setupView:h,state:n}}function Ql(i){let e=new zm(i),t=[],n=[];function s(l){c.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function o(l){n.push(l)}function a(){e.setup(t)}function h(l){e.setupView(t,l)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function km(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ql(i),e.set(s,[a])):r>=o.length?(a=new Ql(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Hm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vm=`uniform sampler2D shadow_pass;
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
}`;function Gm(i,e,t){let n=new cs,s=new rt,r=new rt,o=new vt,a=new Fr({depthPacking:vl}),h=new Or,c={},l=t.maxTextureSize,d={[Hn]:Vt,[Vt]:Hn,[dn]:dn},f=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Hm,fragmentShader:Vm}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let b=new ut;b.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ft(b,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=La;let u=this.type;this.render=function(I,L,p){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||I.length===0)return;let g=i.getRenderTarget(),x=i.getActiveCubeFace(),v=i.getActiveMipmapLevel(),w=i.state;w.setBlending(Yn),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let F=u!==In&&this.type===In,E=u===In&&this.type!==In;for(let U=0,R=I.length;U<R;U++){let B=I[U],k=B.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let q=k.getFrameExtents();if(s.multiply(q),r.copy(k.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/q.x),s.x=r.x*q.x,k.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/q.y),s.y=r.y*q.y,k.mapSize.y=r.y)),k.map===null||F===!0||E===!0){let $=this.type!==In?{minFilter:Zt,magFilter:Zt}:{};k.map!==null&&k.map.dispose(),k.map=new tn(s.x,s.y,$),k.map.texture.name=B.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let Y=k.getViewportCount();for(let $=0;$<Y;$++){let N=k.getViewport($);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),w.viewport(o),k.updateMatrices(B,$),n=k.getFrustum(),y(L,p,k.camera,B,this.type)}k.isPointLightShadow!==!0&&this.type===In&&T(k,p),k.needsUpdate=!1}u=this.type,_.needsUpdate=!1,i.setRenderTarget(g,x,v)};function T(I,L){let p=e.update(S);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,m.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new tn(s.x,s.y)),f.uniforms.shadow_pass.value=I.map.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(L,null,p,f,S,null),m.uniforms.shadow_pass.value=I.mapPass.texture,m.uniforms.resolution.value=I.mapSize,m.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(L,null,p,m,S,null)}function M(I,L,p,g){let x=null,v=p.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(v!==void 0)x=v;else if(x=p.isPointLight===!0?h:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let w=x.uuid,F=L.uuid,E=c[w];E===void 0&&(E={},c[w]=E);let U=E[F];U===void 0&&(U=x.clone(),E[F]=U,L.addEventListener("dispose",C)),x=U}if(x.visible=L.visible,x.wireframe=L.wireframe,g===In?x.side=L.shadowSide!==null?L.shadowSide:L.side:x.side=L.shadowSide!==null?L.shadowSide:d[L.side],x.alphaMap=L.alphaMap,x.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,x.map=L.map,x.clipShadows=L.clipShadows,x.clippingPlanes=L.clippingPlanes,x.clipIntersection=L.clipIntersection,x.displacementMap=L.displacementMap,x.displacementScale=L.displacementScale,x.displacementBias=L.displacementBias,x.wireframeLinewidth=L.wireframeLinewidth,x.linewidth=L.linewidth,p.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let w=i.properties.get(x);w.light=p}return x}function y(I,L,p,g,x){if(I.visible===!1)return;if(I.layers.test(L.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&x===In)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,I.matrixWorld);let F=e.update(I),E=I.material;if(Array.isArray(E)){let U=F.groups;for(let R=0,B=U.length;R<B;R++){let k=U[R],q=E[k.materialIndex];if(q&&q.visible){let Y=M(I,q,g,x);I.onBeforeShadow(i,I,L,p,F,Y,k),i.renderBufferDirect(p,null,F,Y,I,k),I.onAfterShadow(i,I,L,p,F,Y,k)}}}else if(E.visible){let U=M(I,E,g,x);I.onBeforeShadow(i,I,L,p,F,U,null),i.renderBufferDirect(p,null,F,U,I,null),I.onAfterShadow(i,I,L,p,F,U,null)}}let w=I.children;for(let F=0,E=w.length;F<E;F++)y(w[F],L,p,g,x)}function C(I){I.target.removeEventListener("dispose",C);for(let p in c){let g=c[p],x=I.target.uuid;x in g&&(g[x].dispose(),delete g[x])}}}var Wm={[Jr]:Kr,[jr]:to,[Qr]:no,[Si]:eo,[Kr]:Jr,[to]:jr,[no]:Qr,[eo]:Si};function qm(i,e){function t(){let ie=!1,Te=new vt,Ue=null,Ve=new vt(0,0,0,0);return{setMask:function(Ie){Ue!==Ie&&!ie&&(i.colorMask(Ie,Ie,Ie,Ie),Ue=Ie)},setLocked:function(Ie){ie=Ie},setClear:function(Ie,G,re,fe,Se){Se===!0&&(Ie*=fe,G*=fe,re*=fe),Te.set(Ie,G,re,fe),Ve.equals(Te)===!1&&(i.clearColor(Ie,G,re,fe),Ve.copy(Te))},reset:function(){ie=!1,Ue=null,Ve.set(-1,0,0,0)}}}function n(){let ie=!1,Te=!1,Ue=null,Ve=null,Ie=null;return{setReversed:function(G){if(Te!==G){let re=e.get("EXT_clip_control");G?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),Te=G;let fe=Ie;Ie=null,this.setClear(fe)}},getReversed:function(){return Te},setTest:function(G){G?V(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(G){Ue!==G&&!ie&&(i.depthMask(G),Ue=G)},setFunc:function(G){if(Te&&(G=Wm[G]),Ve!==G){switch(G){case Jr:i.depthFunc(i.NEVER);break;case Kr:i.depthFunc(i.ALWAYS);break;case jr:i.depthFunc(i.LESS);break;case Si:i.depthFunc(i.LEQUAL);break;case Qr:i.depthFunc(i.EQUAL);break;case eo:i.depthFunc(i.GEQUAL);break;case to:i.depthFunc(i.GREATER);break;case no:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ve=G}},setLocked:function(G){ie=G},setClear:function(G){Ie!==G&&(Te&&(G=1-G),i.clearDepth(G),Ie=G)},reset:function(){ie=!1,Ue=null,Ve=null,Ie=null,Te=!1}}}function s(){let ie=!1,Te=null,Ue=null,Ve=null,Ie=null,G=null,re=null,fe=null,Se=null;return{setTest:function(be){ie||(be?V(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(be){Te!==be&&!ie&&(i.stencilMask(be),Te=be)},setFunc:function(be,De,Pe){(Ue!==be||Ve!==De||Ie!==Pe)&&(i.stencilFunc(be,De,Pe),Ue=be,Ve=De,Ie=Pe)},setOp:function(be,De,Pe){(G!==be||re!==De||fe!==Pe)&&(i.stencilOp(be,De,Pe),G=be,re=De,fe=Pe)},setLocked:function(be){ie=be},setClear:function(be){Se!==be&&(i.clearStencil(be),Se=be)},reset:function(){ie=!1,Te=null,Ue=null,Ve=null,Ie=null,G=null,re=null,fe=null,Se=null}}}let r=new t,o=new n,a=new s,h=new WeakMap,c=new WeakMap,l={},d={},f=new WeakMap,m=[],b=null,S=!1,_=null,u=null,T=null,M=null,y=null,C=null,I=null,L=new lt(0,0,0),p=0,g=!1,x=null,v=null,w=null,F=null,E=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,B=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(k)[1]),R=B>=1):k.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),R=B>=2);let q=null,Y={},$=i.getParameter(i.SCISSOR_BOX),N=i.getParameter(i.VIEWPORT),W=new vt().fromArray($),J=new vt().fromArray(N);function j(ie,Te,Ue,Ve){let Ie=new Uint8Array(4),G=i.createTexture();i.bindTexture(ie,G),i.texParameteri(ie,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ie,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<Ue;re++)ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,Ve,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(Te+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return G}let K={};K[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(Si),ne(!1),se(Ia),V(i.CULL_FACE),le(Yn);function V(ie){l[ie]!==!0&&(i.enable(ie),l[ie]=!0)}function Z(ie){l[ie]!==!1&&(i.disable(ie),l[ie]=!1)}function Q(ie,Te){return d[ie]!==Te?(i.bindFramebuffer(ie,Te),d[ie]=Te,ie===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Te),ie===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Te),!0):!1}function X(ie,Te){let Ue=m,Ve=!1;if(ie){Ue=f.get(Te),Ue===void 0&&(Ue=[],f.set(Te,Ue));let Ie=ie.textures;if(Ue.length!==Ie.length||Ue[0]!==i.COLOR_ATTACHMENT0){for(let G=0,re=Ie.length;G<re;G++)Ue[G]=i.COLOR_ATTACHMENT0+G;Ue.length=Ie.length,Ve=!0}}else Ue[0]!==i.BACK&&(Ue[0]=i.BACK,Ve=!0);Ve&&i.drawBuffers(Ue)}function te(ie){return b!==ie?(i.useProgram(ie),b=ie,!0):!1}let z={[oi]:i.FUNC_ADD,[Gc]:i.FUNC_SUBTRACT,[Wc]:i.FUNC_REVERSE_SUBTRACT};z[qc]=i.MIN,z[Xc]=i.MAX;let P={[Yc]:i.ZERO,[Zc]:i.ONE,[$c]:i.SRC_COLOR,[wr]:i.SRC_ALPHA,[tl]:i.SRC_ALPHA_SATURATE,[Qc]:i.DST_COLOR,[Kc]:i.DST_ALPHA,[Jc]:i.ONE_MINUS_SRC_COLOR,[Er]:i.ONE_MINUS_SRC_ALPHA,[el]:i.ONE_MINUS_DST_COLOR,[jc]:i.ONE_MINUS_DST_ALPHA,[nl]:i.CONSTANT_COLOR,[il]:i.ONE_MINUS_CONSTANT_COLOR,[sl]:i.CONSTANT_ALPHA,[rl]:i.ONE_MINUS_CONSTANT_ALPHA};function le(ie,Te,Ue,Ve,Ie,G,re,fe,Se,be){if(ie===Yn){S===!0&&(Z(i.BLEND),S=!1);return}if(S===!1&&(V(i.BLEND),S=!0),ie!==Vc){if(ie!==_||be!==g){if((u!==oi||y!==oi)&&(i.blendEquation(i.FUNC_ADD),u=oi,y=oi),be)switch(ie){case bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ii:i.blendFunc(i.ONE,i.ONE);break;case Da:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ua:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",ie);break}else switch(ie){case bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Da:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ua:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",ie);break}T=null,M=null,C=null,I=null,L.set(0,0,0),p=0,_=ie,g=be}return}Ie=Ie||Te,G=G||Ue,re=re||Ve,(Te!==u||Ie!==y)&&(i.blendEquationSeparate(z[Te],z[Ie]),u=Te,y=Ie),(Ue!==T||Ve!==M||G!==C||re!==I)&&(i.blendFuncSeparate(P[Ue],P[Ve],P[G],P[re]),T=Ue,M=Ve,C=G,I=re),(fe.equals(L)===!1||Se!==p)&&(i.blendColor(fe.r,fe.g,fe.b,Se),L.copy(fe),p=Se),_=ie,g=!1}function de(ie,Te){ie.side===dn?Z(i.CULL_FACE):V(i.CULL_FACE);let Ue=ie.side===Vt;Te&&(Ue=!Ue),ne(Ue),ie.blending===bi&&ie.transparent===!1?le(Yn):le(ie.blending,ie.blendEquation,ie.blendSrc,ie.blendDst,ie.blendEquationAlpha,ie.blendSrcAlpha,ie.blendDstAlpha,ie.blendColor,ie.blendAlpha,ie.premultipliedAlpha),o.setFunc(ie.depthFunc),o.setTest(ie.depthTest),o.setMask(ie.depthWrite),r.setMask(ie.colorWrite);let Ve=ie.stencilWrite;a.setTest(Ve),Ve&&(a.setMask(ie.stencilWriteMask),a.setFunc(ie.stencilFunc,ie.stencilRef,ie.stencilFuncMask),a.setOp(ie.stencilFail,ie.stencilZFail,ie.stencilZPass)),Me(ie.polygonOffset,ie.polygonOffsetFactor,ie.polygonOffsetUnits),ie.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(ie){x!==ie&&(ie?i.frontFace(i.CW):i.frontFace(i.CCW),x=ie)}function se(ie){ie!==kc?(V(i.CULL_FACE),ie!==v&&(ie===Ia?i.cullFace(i.BACK):ie===Hc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),v=ie}function he(ie){ie!==w&&(R&&i.lineWidth(ie),w=ie)}function Me(ie,Te,Ue){ie?(V(i.POLYGON_OFFSET_FILL),(F!==Te||E!==Ue)&&(i.polygonOffset(Te,Ue),F=Te,E=Ue)):Z(i.POLYGON_OFFSET_FILL)}function ye(ie){ie?V(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function we(ie){ie===void 0&&(ie=i.TEXTURE0+U-1),q!==ie&&(i.activeTexture(ie),q=ie)}function ze(ie,Te,Ue){Ue===void 0&&(q===null?Ue=i.TEXTURE0+U-1:Ue=q);let Ve=Y[Ue];Ve===void 0&&(Ve={type:void 0,texture:void 0},Y[Ue]=Ve),(Ve.type!==ie||Ve.texture!==Te)&&(q!==Ue&&(i.activeTexture(Ue),q=Ue),i.bindTexture(ie,Te||K[ie]),Ve.type=ie,Ve.texture=Te)}function H(){let ie=Y[q];ie!==void 0&&ie.type!==void 0&&(i.bindTexture(ie.type,null),ie.type=void 0,ie.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function me(){try{i.texSubImage2D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function xe(){try{i.compressedTexSubImage2D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function ee(){try{i.texStorage2D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Ye(){try{i.texStorage3D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Ze(){try{i.texImage2D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function _e(){try{i.texImage3D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Ce(ie){W.equals(ie)===!1&&(i.scissor(ie.x,ie.y,ie.z,ie.w),W.copy(ie))}function ke(ie){J.equals(ie)===!1&&(i.viewport(ie.x,ie.y,ie.z,ie.w),J.copy(ie))}function Fe(ie,Te){let Ue=c.get(Te);Ue===void 0&&(Ue=new WeakMap,c.set(Te,Ue));let Ve=Ue.get(ie);Ve===void 0&&(Ve=i.getUniformBlockIndex(Te,ie.name),Ue.set(ie,Ve))}function Le(ie,Te){let Ve=c.get(Te).get(ie);h.get(Te)!==Ve&&(i.uniformBlockBinding(Te,Ve,ie.__bindingPointIndex),h.set(Te,Ve))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},q=null,Y={},d={},f=new WeakMap,m=[],b=null,S=!1,_=null,u=null,T=null,M=null,y=null,C=null,I=null,L=new lt(0,0,0),p=0,g=!1,x=null,v=null,w=null,F=null,E=null,W.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:Z,bindFramebuffer:Q,drawBuffers:X,useProgram:te,setBlending:le,setMaterial:de,setFlipSided:ne,setCullFace:se,setLineWidth:he,setPolygonOffset:Me,setScissorTest:ye,activeTexture:we,bindTexture:ze,unbindTexture:H,compressedTexImage2D:A,compressedTexImage3D:ae,texImage2D:Ze,texImage3D:_e,updateUBOMapping:Fe,uniformBlockBinding:Le,texStorage2D:ee,texStorage3D:Ye,texSubImage2D:me,texSubImage3D:Ee,compressedTexSubImage2D:xe,compressedTexSubImage3D:Xe,scissor:Ce,viewport:ke,reset:Qe}}function Xm(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,l=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(H,A){return m?new OffscreenCanvas(H,A):Cs("canvas")}function S(H,A,ae){let me=1,Ee=ze(H);if((Ee.width>ae||Ee.height>ae)&&(me=ae/Math.max(Ee.width,Ee.height)),me<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let xe=Math.floor(me*Ee.width),Xe=Math.floor(me*Ee.height);d===void 0&&(d=b(xe,Xe));let ee=A?b(xe,Xe):d;return ee.width=xe,ee.height=Xe,ee.getContext("2d").drawImage(H,0,0,xe,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+xe+"x"+Xe+")."),ee}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),H;return H}function _(H){return H.generateMipmaps}function u(H){i.generateMipmap(H)}function T(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(H,A,ae,me,Ee=!1){if(H!==null){if(i[H]!==void 0)return i[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let xe=A;if(A===i.RED&&(ae===i.FLOAT&&(xe=i.R32F),ae===i.HALF_FLOAT&&(xe=i.R16F),ae===i.UNSIGNED_BYTE&&(xe=i.R8)),A===i.RED_INTEGER&&(ae===i.UNSIGNED_BYTE&&(xe=i.R8UI),ae===i.UNSIGNED_SHORT&&(xe=i.R16UI),ae===i.UNSIGNED_INT&&(xe=i.R32UI),ae===i.BYTE&&(xe=i.R8I),ae===i.SHORT&&(xe=i.R16I),ae===i.INT&&(xe=i.R32I)),A===i.RG&&(ae===i.FLOAT&&(xe=i.RG32F),ae===i.HALF_FLOAT&&(xe=i.RG16F),ae===i.UNSIGNED_BYTE&&(xe=i.RG8)),A===i.RG_INTEGER&&(ae===i.UNSIGNED_BYTE&&(xe=i.RG8UI),ae===i.UNSIGNED_SHORT&&(xe=i.RG16UI),ae===i.UNSIGNED_INT&&(xe=i.RG32UI),ae===i.BYTE&&(xe=i.RG8I),ae===i.SHORT&&(xe=i.RG16I),ae===i.INT&&(xe=i.RG32I)),A===i.RGB_INTEGER&&(ae===i.UNSIGNED_BYTE&&(xe=i.RGB8UI),ae===i.UNSIGNED_SHORT&&(xe=i.RGB16UI),ae===i.UNSIGNED_INT&&(xe=i.RGB32UI),ae===i.BYTE&&(xe=i.RGB8I),ae===i.SHORT&&(xe=i.RGB16I),ae===i.INT&&(xe=i.RGB32I)),A===i.RGBA_INTEGER&&(ae===i.UNSIGNED_BYTE&&(xe=i.RGBA8UI),ae===i.UNSIGNED_SHORT&&(xe=i.RGBA16UI),ae===i.UNSIGNED_INT&&(xe=i.RGBA32UI),ae===i.BYTE&&(xe=i.RGBA8I),ae===i.SHORT&&(xe=i.RGBA16I),ae===i.INT&&(xe=i.RGBA32I)),A===i.RGB&&(ae===i.UNSIGNED_INT_5_9_9_9_REV&&(xe=i.RGB9_E5),ae===i.UNSIGNED_INT_10F_11F_11F_REV&&(xe=i.R11F_G11F_B10F)),A===i.RGBA){let Xe=Ee?Ts:_t.getTransfer(me);ae===i.FLOAT&&(xe=i.RGBA32F),ae===i.HALF_FLOAT&&(xe=i.RGBA16F),ae===i.UNSIGNED_BYTE&&(xe=Xe===Mt?i.SRGB8_ALPHA8:i.RGBA8),ae===i.UNSIGNED_SHORT_4_4_4_4&&(xe=i.RGBA4),ae===i.UNSIGNED_SHORT_5_5_5_1&&(xe=i.RGB5_A1)}return(xe===i.R16F||xe===i.R32F||xe===i.RG16F||xe===i.RG32F||xe===i.RGBA16F||xe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function y(H,A){let ae;return H?A===null||A===Ln||A===us?ae=i.DEPTH24_STENCIL8:A===mn?ae=i.DEPTH32F_STENCIL8:A===hs&&(ae=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ln||A===us?ae=i.DEPTH_COMPONENT24:A===mn?ae=i.DEPTH_COMPONENT32F:A===hs&&(ae=i.DEPTH_COMPONENT16),ae}function C(H,A){return _(H)===!0||H.isFramebufferTexture&&H.minFilter!==Zt&&H.minFilter!==Pt?Math.log2(Math.max(A.width,A.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?A.mipmaps.length:1}function I(H){let A=H.target;A.removeEventListener("dispose",I),p(A),A.isVideoTexture&&l.delete(A)}function L(H){let A=H.target;A.removeEventListener("dispose",L),x(A)}function p(H){let A=n.get(H);if(A.__webglInit===void 0)return;let ae=H.source,me=f.get(ae);if(me){let Ee=me[A.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&g(H),Object.keys(me).length===0&&f.delete(ae)}n.remove(H)}function g(H){let A=n.get(H);i.deleteTexture(A.__webglTexture);let ae=H.source,me=f.get(ae);delete me[A.__cacheKey],o.memory.textures--}function x(H){let A=n.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),n.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(A.__webglFramebuffer[me]))for(let Ee=0;Ee<A.__webglFramebuffer[me].length;Ee++)i.deleteFramebuffer(A.__webglFramebuffer[me][Ee]);else i.deleteFramebuffer(A.__webglFramebuffer[me]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[me])}else{if(Array.isArray(A.__webglFramebuffer))for(let me=0;me<A.__webglFramebuffer.length;me++)i.deleteFramebuffer(A.__webglFramebuffer[me]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let me=0;me<A.__webglColorRenderbuffer.length;me++)A.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[me]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ae=H.textures;for(let me=0,Ee=ae.length;me<Ee;me++){let xe=n.get(ae[me]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),o.memory.textures--),n.remove(ae[me])}n.remove(H)}let v=0;function w(){v=0}function F(){let H=v;return H>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+s.maxTextures),v+=1,H}function E(H){let A=[];return A.push(H.wrapS),A.push(H.wrapT),A.push(H.wrapR||0),A.push(H.magFilter),A.push(H.minFilter),A.push(H.anisotropy),A.push(H.internalFormat),A.push(H.format),A.push(H.type),A.push(H.generateMipmaps),A.push(H.premultiplyAlpha),A.push(H.flipY),A.push(H.unpackAlignment),A.push(H.colorSpace),A.join()}function U(H,A){let ae=n.get(H);if(H.isVideoTexture&&ye(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&ae.__version!==H.version){let me=H.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(ae,H,A);return}}else H.isExternalTexture&&(ae.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture,i.TEXTURE0+A)}function R(H,A){let ae=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&ae.__version!==H.version){K(ae,H,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ae.__webglTexture,i.TEXTURE0+A)}function B(H,A){let ae=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&ae.__version!==H.version){K(ae,H,A);return}t.bindTexture(i.TEXTURE_3D,ae.__webglTexture,i.TEXTURE0+A)}function k(H,A){let ae=n.get(H);if(H.version>0&&ae.__version!==H.version){V(ae,H,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture,i.TEXTURE0+A)}let q={[Vn]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[Tr]:i.MIRRORED_REPEAT},Y={[Zt]:i.NEAREST,[ml]:i.NEAREST_MIPMAP_NEAREST,[Vs]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[ro]:i.LINEAR_MIPMAP_NEAREST,[$t]:i.LINEAR_MIPMAP_LINEAR},$={[yl]:i.NEVER,[Tl]:i.ALWAYS,[Ml]:i.LESS,[Ga]:i.LEQUAL,[bl]:i.EQUAL,[El]:i.GEQUAL,[Sl]:i.GREATER,[wl]:i.NOTEQUAL};function N(H,A){if(A.type===mn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Pt||A.magFilter===ro||A.magFilter===Vs||A.magFilter===$t||A.minFilter===Pt||A.minFilter===ro||A.minFilter===Vs||A.minFilter===$t)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(H,i.TEXTURE_WRAP_S,q[A.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,q[A.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,q[A.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,Y[A.magFilter]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,Y[A.minFilter]),A.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,$[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Zt||A.minFilter!==Vs&&A.minFilter!==$t||A.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");i.texParameterf(H,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function W(H,A){let ae=!1;H.__webglInit===void 0&&(H.__webglInit=!0,A.addEventListener("dispose",I));let me=A.source,Ee=f.get(me);Ee===void 0&&(Ee={},f.set(me,Ee));let xe=E(A);if(xe!==H.__cacheKey){Ee[xe]===void 0&&(Ee[xe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ae=!0),Ee[xe].usedTimes++;let Xe=Ee[H.__cacheKey];Xe!==void 0&&(Ee[H.__cacheKey].usedTimes--,Xe.usedTimes===0&&g(A)),H.__cacheKey=xe,H.__webglTexture=Ee[xe].texture}return ae}function J(H,A,ae){return Math.floor(Math.floor(H/ae)/A)}function j(H,A,ae,me){let xe=H.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,ae,me,A.data);else{xe.sort((_e,Ce)=>_e.start-Ce.start);let Xe=0;for(let _e=1;_e<xe.length;_e++){let Ce=xe[Xe],ke=xe[_e],Fe=Ce.start+Ce.count,Le=J(ke.start,A.width,4),Qe=J(Ce.start,A.width,4);ke.start<=Fe+1&&Le===Qe&&J(ke.start+ke.count-1,A.width,4)===Le?Ce.count=Math.max(Ce.count,ke.start+ke.count-Ce.start):(++Xe,xe[Xe]=ke)}xe.length=Xe+1;let ee=i.getParameter(i.UNPACK_ROW_LENGTH),Ye=i.getParameter(i.UNPACK_SKIP_PIXELS),Ze=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let _e=0,Ce=xe.length;_e<Ce;_e++){let ke=xe[_e],Fe=Math.floor(ke.start/4),Le=Math.ceil(ke.count/4),Qe=Fe%A.width,ie=Math.floor(Fe/A.width),Te=Le,Ue=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,ie),t.texSubImage2D(i.TEXTURE_2D,0,Qe,ie,Te,Ue,ae,me,A.data)}H.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ee),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ze)}}function K(H,A,ae){let me=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(me=i.TEXTURE_3D);let Ee=W(H,A),xe=A.source;t.bindTexture(me,H.__webglTexture,i.TEXTURE0+ae);let Xe=n.get(xe);if(xe.version!==Xe.__version||Ee===!0){t.activeTexture(i.TEXTURE0+ae);let ee=_t.getPrimaries(_t.workingColorSpace),Ye=A.colorSpace===Kt?null:_t.getPrimaries(A.colorSpace),Ze=A.colorSpace===Kt||ee===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let _e=S(A.image,!1,s.maxTextureSize);_e=we(A,_e);let Ce=r.convert(A.format,A.colorSpace),ke=r.convert(A.type),Fe=M(A.internalFormat,Ce,ke,A.colorSpace,A.isVideoTexture);N(me,A);let Le,Qe=A.mipmaps,ie=A.isVideoTexture!==!0,Te=Xe.__version===void 0||Ee===!0,Ue=xe.dataReady,Ve=C(A,_e);if(A.isDepthTexture)Fe=y(A.format===fs,A.type),Te&&(ie?t.texStorage2D(i.TEXTURE_2D,1,Fe,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,Fe,_e.width,_e.height,0,Ce,ke,null));else if(A.isDataTexture)if(Qe.length>0){ie&&Te&&t.texStorage2D(i.TEXTURE_2D,Ve,Fe,Qe[0].width,Qe[0].height);for(let Ie=0,G=Qe.length;Ie<G;Ie++)Le=Qe[Ie],ie?Ue&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,Le.width,Le.height,Ce,ke,Le.data):t.texImage2D(i.TEXTURE_2D,Ie,Fe,Le.width,Le.height,0,Ce,ke,Le.data);A.generateMipmaps=!1}else ie?(Te&&t.texStorage2D(i.TEXTURE_2D,Ve,Fe,_e.width,_e.height),Ue&&j(A,_e,Ce,ke)):t.texImage2D(i.TEXTURE_2D,0,Fe,_e.width,_e.height,0,Ce,ke,_e.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ie&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,Fe,Qe[0].width,Qe[0].height,_e.depth);for(let Ie=0,G=Qe.length;Ie<G;Ie++)if(Le=Qe[Ie],A.format!==Jt)if(Ce!==null)if(ie){if(Ue)if(A.layerUpdates.size>0){let re=$a(Le.width,Le.height,A.format,A.type);for(let fe of A.layerUpdates){let Se=Le.data.subarray(fe*re/Le.data.BYTES_PER_ELEMENT,(fe+1)*re/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,fe,Le.width,Le.height,1,Ce,Se)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,Le.width,Le.height,_e.depth,Ce,Le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ie,Fe,Le.width,Le.height,_e.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?Ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,Le.width,Le.height,_e.depth,Ce,ke,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ie,Fe,Le.width,Le.height,_e.depth,0,Ce,ke,Le.data)}else{ie&&Te&&t.texStorage2D(i.TEXTURE_2D,Ve,Fe,Qe[0].width,Qe[0].height);for(let Ie=0,G=Qe.length;Ie<G;Ie++)Le=Qe[Ie],A.format!==Jt?Ce!==null?ie?Ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ie,0,0,Le.width,Le.height,Ce,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,Ie,Fe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?Ue&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,Le.width,Le.height,Ce,ke,Le.data):t.texImage2D(i.TEXTURE_2D,Ie,Fe,Le.width,Le.height,0,Ce,ke,Le.data)}else if(A.isDataArrayTexture)if(ie){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,Fe,_e.width,_e.height,_e.depth),Ue)if(A.layerUpdates.size>0){let Ie=$a(_e.width,_e.height,A.format,A.type);for(let G of A.layerUpdates){let re=_e.data.subarray(G*Ie/_e.data.BYTES_PER_ELEMENT,(G+1)*Ie/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,G,_e.width,_e.height,1,Ce,ke,re)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ce,ke,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,_e.width,_e.height,_e.depth,0,Ce,ke,_e.data);else if(A.isData3DTexture)ie?(Te&&t.texStorage3D(i.TEXTURE_3D,Ve,Fe,_e.width,_e.height,_e.depth),Ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ce,ke,_e.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,_e.width,_e.height,_e.depth,0,Ce,ke,_e.data);else if(A.isFramebufferTexture){if(Te)if(ie)t.texStorage2D(i.TEXTURE_2D,Ve,Fe,_e.width,_e.height);else{let Ie=_e.width,G=_e.height;for(let re=0;re<Ve;re++)t.texImage2D(i.TEXTURE_2D,re,Fe,Ie,G,0,Ce,ke,null),Ie>>=1,G>>=1}}else if(Qe.length>0){if(ie&&Te){let Ie=ze(Qe[0]);t.texStorage2D(i.TEXTURE_2D,Ve,Fe,Ie.width,Ie.height)}for(let Ie=0,G=Qe.length;Ie<G;Ie++)Le=Qe[Ie],ie?Ue&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,Ce,ke,Le):t.texImage2D(i.TEXTURE_2D,Ie,Fe,Ce,ke,Le);A.generateMipmaps=!1}else if(ie){if(Te){let Ie=ze(_e);t.texStorage2D(i.TEXTURE_2D,Ve,Fe,Ie.width,Ie.height)}Ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,ke,_e)}else t.texImage2D(i.TEXTURE_2D,0,Fe,Ce,ke,_e);_(A)&&u(me),Xe.__version=xe.version,A.onUpdate&&A.onUpdate(A)}H.__version=A.version}function V(H,A,ae){if(A.image.length!==6)return;let me=W(H,A),Ee=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+ae);let xe=n.get(Ee);if(Ee.version!==xe.__version||me===!0){t.activeTexture(i.TEXTURE0+ae);let Xe=_t.getPrimaries(_t.workingColorSpace),ee=A.colorSpace===Kt?null:_t.getPrimaries(A.colorSpace),Ye=A.colorSpace===Kt||Xe===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let Ze=A.isCompressedTexture||A.image[0].isCompressedTexture,_e=A.image[0]&&A.image[0].isDataTexture,Ce=[];for(let G=0;G<6;G++)!Ze&&!_e?Ce[G]=S(A.image[G],!0,s.maxCubemapSize):Ce[G]=_e?A.image[G].image:A.image[G],Ce[G]=we(A,Ce[G]);let ke=Ce[0],Fe=r.convert(A.format,A.colorSpace),Le=r.convert(A.type),Qe=M(A.internalFormat,Fe,Le,A.colorSpace),ie=A.isVideoTexture!==!0,Te=xe.__version===void 0||me===!0,Ue=Ee.dataReady,Ve=C(A,ke);N(i.TEXTURE_CUBE_MAP,A);let Ie;if(Ze){ie&&Te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,Qe,ke.width,ke.height);for(let G=0;G<6;G++){Ie=Ce[G].mipmaps;for(let re=0;re<Ie.length;re++){let fe=Ie[re];A.format!==Jt?Fe!==null?ie?Ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,re,0,0,fe.width,fe.height,Fe,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,re,Qe,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,re,0,0,fe.width,fe.height,Fe,Le,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,re,Qe,fe.width,fe.height,0,Fe,Le,fe.data)}}}else{if(Ie=A.mipmaps,ie&&Te){Ie.length>0&&Ve++;let G=ze(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,Qe,G.width,G.height)}for(let G=0;G<6;G++)if(_e){ie?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,Ce[G].width,Ce[G].height,Fe,Le,Ce[G].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,Qe,Ce[G].width,Ce[G].height,0,Fe,Le,Ce[G].data);for(let re=0;re<Ie.length;re++){let Se=Ie[re].image[G].image;ie?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,re+1,0,0,Se.width,Se.height,Fe,Le,Se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,re+1,Qe,Se.width,Se.height,0,Fe,Le,Se.data)}}else{ie?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,Fe,Le,Ce[G]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,Qe,Fe,Le,Ce[G]);for(let re=0;re<Ie.length;re++){let fe=Ie[re];ie?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,re+1,0,0,Fe,Le,fe.image[G]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,re+1,Qe,Fe,Le,fe.image[G])}}}_(A)&&u(i.TEXTURE_CUBE_MAP),xe.__version=Ee.version,A.onUpdate&&A.onUpdate(A)}H.__version=A.version}function Z(H,A,ae,me,Ee,xe){let Xe=r.convert(ae.format,ae.colorSpace),ee=r.convert(ae.type),Ye=M(ae.internalFormat,Xe,ee,ae.colorSpace),Ze=n.get(A),_e=n.get(ae);if(_e.__renderTarget=A,!Ze.__hasExternalTextures){let Ce=Math.max(1,A.width>>xe),ke=Math.max(1,A.height>>xe);Ee===i.TEXTURE_3D||Ee===i.TEXTURE_2D_ARRAY?t.texImage3D(Ee,xe,Ye,Ce,ke,A.depth,0,Xe,ee,null):t.texImage2D(Ee,xe,Ye,Ce,ke,0,Xe,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,H),Me(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Ee,_e.__webglTexture,0,he(A)):(Ee===i.TEXTURE_2D||Ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,Ee,_e.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(H,A,ae){if(i.bindRenderbuffer(i.RENDERBUFFER,H),A.depthBuffer){let me=A.depthTexture,Ee=me&&me.isDepthTexture?me.type:null,xe=y(A.stencilBuffer,Ee),Xe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=he(A);Me(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,xe,A.width,A.height):ae?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,xe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,xe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Xe,i.RENDERBUFFER,H)}else{let me=A.textures;for(let Ee=0;Ee<me.length;Ee++){let xe=me[Ee],Xe=r.convert(xe.format,xe.colorSpace),ee=r.convert(xe.type),Ye=M(xe.internalFormat,Xe,ee,xe.colorSpace),Ze=he(A);ae&&Me(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Ye,A.width,A.height):Me(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,Ye,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ye,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function X(H,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,H),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let me=n.get(A.depthTexture);me.__renderTarget=A,(!me.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),U(A.depthTexture,0);let Ee=me.__webglTexture,xe=he(A);if(A.depthTexture.format===ss)Me(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ee,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ee,0);else if(A.depthTexture.format===fs)Me(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ee,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ee,0);else throw new Error("Unknown depthTexture format")}function te(H){let A=n.get(H),ae=H.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==H.depthTexture){let me=H.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),me){let Ee=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,me.removeEventListener("dispose",Ee)};me.addEventListener("dispose",Ee),A.__depthDisposeCallback=Ee}A.__boundDepthTexture=me}if(H.depthTexture&&!A.__autoAllocateDepthBuffer){if(ae)throw new Error("target.depthTexture not supported in Cube render targets");let me=H.texture.mipmaps;me&&me.length>0?X(A.__webglFramebuffer[0],H):X(A.__webglFramebuffer,H)}else if(ae){A.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[me]),A.__webglDepthbuffer[me]===void 0)A.__webglDepthbuffer[me]=i.createRenderbuffer(),Q(A.__webglDepthbuffer[me],H,!1);else{let Ee=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=A.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,xe)}}else{let me=H.texture.mipmaps;if(me&&me.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Q(A.__webglDepthbuffer,H,!1);else{let Ee=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,xe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function z(H,A,ae){let me=n.get(H);A!==void 0&&Z(me.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ae!==void 0&&te(H)}function P(H){let A=H.texture,ae=n.get(H),me=n.get(A);H.addEventListener("dispose",L);let Ee=H.textures,xe=H.isWebGLCubeRenderTarget===!0,Xe=Ee.length>1;if(Xe||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=A.version,o.memory.textures++),xe){ae.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(A.mipmaps&&A.mipmaps.length>0){ae.__webglFramebuffer[ee]=[];for(let Ye=0;Ye<A.mipmaps.length;Ye++)ae.__webglFramebuffer[ee][Ye]=i.createFramebuffer()}else ae.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ae.__webglFramebuffer=[];for(let ee=0;ee<A.mipmaps.length;ee++)ae.__webglFramebuffer[ee]=i.createFramebuffer()}else ae.__webglFramebuffer=i.createFramebuffer();if(Xe)for(let ee=0,Ye=Ee.length;ee<Ye;ee++){let Ze=n.get(Ee[ee]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(H.samples>0&&Me(H)===!1){ae.__webglMultisampledFramebuffer=i.createFramebuffer(),ae.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer);for(let ee=0;ee<Ee.length;ee++){let Ye=Ee[ee];ae.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ae.__webglColorRenderbuffer[ee]);let Ze=r.convert(Ye.format,Ye.colorSpace),_e=r.convert(Ye.type),Ce=M(Ye.internalFormat,Ze,_e,Ye.colorSpace,H.isXRRenderTarget===!0),ke=he(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Ce,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,ae.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&(ae.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(ae.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),N(i.TEXTURE_CUBE_MAP,A);for(let ee=0;ee<6;ee++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ye=0;Ye<A.mipmaps.length;Ye++)Z(ae.__webglFramebuffer[ee][Ye],H,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ye);else Z(ae.__webglFramebuffer[ee],H,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);_(A)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Xe){for(let ee=0,Ye=Ee.length;ee<Ye;ee++){let Ze=Ee[ee],_e=n.get(Ze),Ce=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Ce=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,_e.__webglTexture),N(Ce,Ze),Z(ae.__webglFramebuffer,H,Ze,i.COLOR_ATTACHMENT0+ee,Ce,0),_(Ze)&&u(Ce)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(ee=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,me.__webglTexture),N(ee,A),A.mipmaps&&A.mipmaps.length>0)for(let Ye=0;Ye<A.mipmaps.length;Ye++)Z(ae.__webglFramebuffer[Ye],H,A,i.COLOR_ATTACHMENT0,ee,Ye);else Z(ae.__webglFramebuffer,H,A,i.COLOR_ATTACHMENT0,ee,0);_(A)&&u(ee),t.unbindTexture()}H.depthBuffer&&te(H)}function le(H){let A=H.textures;for(let ae=0,me=A.length;ae<me;ae++){let Ee=A[ae];if(_(Ee)){let xe=T(H),Xe=n.get(Ee).__webglTexture;t.bindTexture(xe,Xe),u(xe),t.unbindTexture()}}}let de=[],ne=[];function se(H){if(H.samples>0){if(Me(H)===!1){let A=H.textures,ae=H.width,me=H.height,Ee=i.COLOR_BUFFER_BIT,xe=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xe=n.get(H),ee=A.length>1;if(ee)for(let Ze=0;Ze<A.length;Ze++)t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer);let Ye=H.texture.mipmaps;Ye&&Ye.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let Ze=0;Ze<A.length;Ze++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(Ee|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(Ee|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Xe.__webglColorRenderbuffer[Ze]);let _e=n.get(A[Ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,ae,me,0,0,ae,me,Ee,i.NEAREST),h===!0&&(de.length=0,ne.length=0,de.push(i.COLOR_ATTACHMENT0+Ze),H.depthBuffer&&H.resolveDepthBuffer===!1&&(de.push(xe),ne.push(xe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let Ze=0;Ze<A.length;Ze++){t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.RENDERBUFFER,Xe.__webglColorRenderbuffer[Ze]);let _e=n.get(A[Ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ze,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&h){let A=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function he(H){return Math.min(s.maxSamples,H.samples)}function Me(H){let A=n.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ye(H){let A=o.render.frame;l.get(H)!==A&&(l.set(H,A),H.update())}function we(H,A){let ae=H.colorSpace,me=H.format,Ee=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||ae!==Gn&&ae!==Kt&&(_t.getTransfer(ae)===Mt?(me!==Jt||Ee!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ae)),A}function ze(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=w,this.setTexture2D=U,this.setTexture2DArray=R,this.setTexture3D=B,this.setTextureCube=k,this.rebindTextures=z,this.setupRenderTarget=P,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Me}function Ym(i,e){function t(n,s=Kt){let r,o=_t.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===ao)return i.UNSIGNED_SHORT_4_4_4_4;if(n===co)return i.UNSIGNED_SHORT_5_5_5_1;if(n===za)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ka)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oa)return i.BYTE;if(n===Ba)return i.SHORT;if(n===hs)return i.UNSIGNED_SHORT;if(n===oo)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===Ha)return i.ALPHA;if(n===Va)return i.RGB;if(n===Jt)return i.RGBA;if(n===ss)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===fi)return i.RED;if(n===lo)return i.RED_INTEGER;if(n===Gs)return i.RG;if(n===ho)return i.RG_INTEGER;if(n===uo)return i.RGBA_INTEGER;if(n===Ws||n===qs||n===Xs||n===Ys)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ws)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ws)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fo||n===po||n===mo||n===go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===xo||n===_o)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===xo)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_o)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yo||n===Mo||n===bo||n===So||n===wo||n===Eo||n===To||n===Ao||n===Co||n===Ro||n===Po||n===Io||n===Lo||n===Do)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yo)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mo)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bo)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===So)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wo)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eo)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===To)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ao)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Co)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ro)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Po)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Io)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lo)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Do)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===No||n===Fo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uo)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oo||n===Bo||n===zo||n===ko)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Zm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$m=`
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

}`,cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ns(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xt({vertexShader:Zm,fragmentShader:$m,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Bs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lc=class extends Wn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",h=1,c=null,l=null,d=null,f=null,m=null,b=null,S=typeof XRWebGLBinding<"u",_=new cc,u={},T=t.getContextAttributes(),M=null,y=null,C=[],I=[],L=new rt,p=null,g=new Yt;g.viewport=new vt;let x=new Yt;x.viewport=new vt;let v=[g,x],w=new Zr,F=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let V=C[K];return V===void 0&&(V=new as,C[K]=V),V.getTargetRaySpace()},this.getControllerGrip=function(K){let V=C[K];return V===void 0&&(V=new as,C[K]=V),V.getGripSpace()},this.getHand=function(K){let V=C[K];return V===void 0&&(V=new as,C[K]=V),V.getHandSpace()};function U(K){let V=I.indexOf(K.inputSource);if(V===-1)return;let Z=C[V];Z!==void 0&&(Z.update(K.inputSource,K.frame,c||o),Z.dispatchEvent({type:K.type,data:K.inputSource}))}function R(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",B);for(let K=0;K<C.length;K++){let V=I[K];V!==null&&(I[K]=null,C[K].disconnect(V))}F=null,E=null,_.reset();for(let K in u)delete u[K];e.setRenderTarget(M),m=null,f=null,d=null,s=null,y=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(p),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",R),s.addEventListener("inputsourceschange",B),T.xrCompatible!==!0&&await t.makeXRCompatible(),p=e.getPixelRatio(),e.getSize(L),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,Q=null,X=null;T.depth&&(X=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=T.stencil?fs:ss,Q=T.stencil?us:Ln);let te={colorFormat:t.RGBA8,depthFormat:X,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(te),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new tn(f.textureWidth,f.textureHeight,{format:Jt,type:pn,depthTexture:new Ci(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Z={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new tn(m.framebufferWidth,m.framebufferHeight,{format:Jt,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function B(K){for(let V=0;V<K.removed.length;V++){let Z=K.removed[V],Q=I.indexOf(Z);Q>=0&&(I[Q]=null,C[Q].disconnect(Z))}for(let V=0;V<K.added.length;V++){let Z=K.added[V],Q=I.indexOf(Z);if(Q===-1){for(let te=0;te<C.length;te++)if(te>=I.length){I.push(Z),Q=te;break}else if(I[te]===null){I[te]=Z,Q=te;break}if(Q===-1)break}let X=C[Q];X&&X.connect(Z)}}let k=new ce,q=new ce;function Y(K,V,Z){k.setFromMatrixPosition(V.matrixWorld),q.setFromMatrixPosition(Z.matrixWorld);let Q=k.distanceTo(q),X=V.projectionMatrix.elements,te=Z.projectionMatrix.elements,z=X[14]/(X[10]-1),P=X[14]/(X[10]+1),le=(X[9]+1)/X[5],de=(X[9]-1)/X[5],ne=(X[8]-1)/X[0],se=(te[8]+1)/te[0],he=z*ne,Me=z*se,ye=Q/(-ne+se),we=ye*-ne;if(V.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(we),K.translateZ(ye),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),X[10]===-1)K.projectionMatrix.copy(V.projectionMatrix),K.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let ze=z+ye,H=P+ye,A=he-we,ae=Me+(Q-we),me=le*P/H*ze,Ee=de*P/H*ze;K.projectionMatrix.makePerspective(A,ae,me,Ee,ze,H),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function $(K,V){V===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(V.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let V=K.near,Z=K.far;_.texture!==null&&(_.depthNear>0&&(V=_.depthNear),_.depthFar>0&&(Z=_.depthFar)),w.near=x.near=g.near=V,w.far=x.far=g.far=Z,(F!==w.near||E!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),F=w.near,E=w.far),w.layers.mask=K.layers.mask|6,g.layers.mask=w.layers.mask&3,x.layers.mask=w.layers.mask&5;let Q=K.parent,X=w.cameras;$(w,Q);for(let te=0;te<X.length;te++)$(X[te],Q);X.length===2?Y(w,g,x):w.projectionMatrix.copy(g.projectionMatrix),N(K,w,Q)};function N(K,V,Z){Z===null?K.matrix.copy(V.matrixWorld):(K.matrix.copy(Z.matrixWorld),K.matrix.invert(),K.matrix.multiply(V.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(V.projectionMatrix),K.projectionMatrixInverse.copy(V.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Cr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&m===null))return h},this.setFoveation=function(K){h=K,f!==null&&(f.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)},this.getCameraTexture=function(K){return u[K]};let W=null;function J(K,V){if(l=V.getViewerPose(c||o),b=V,l!==null){let Z=l.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let Q=!1;Z.length!==w.cameras.length&&(w.cameras.length=0,Q=!0);for(let P=0;P<Z.length;P++){let le=Z[P],de=null;if(m!==null)de=m.getViewport(le);else{let se=d.getViewSubImage(f,le);de=se.viewport,P===0&&(e.setRenderTargetTextures(y,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(y))}let ne=v[P];ne===void 0&&(ne=new Yt,ne.layers.enable(P),ne.viewport=new vt,v[P]=ne),ne.matrix.fromArray(le.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(le.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(de.x,de.y,de.width,de.height),P===0&&(w.matrix.copy(ne.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Q===!0&&w.cameras.push(ne)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let P=d.getDepthInformation(Z[0]);P&&P.isValid&&P.texture&&_.init(P,s.renderState)}if(X&&X.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let P=0;P<Z.length;P++){let le=Z[P].camera;if(le){let de=u[le];de||(de=new Ns,u[le]=de);let ne=d.getCameraImage(le);de.sourceTexture=ne}}}}for(let Z=0;Z<C.length;Z++){let Q=I[Z],X=C[Z];Q!==null&&X!==void 0&&X.update(Q,V,c||o)}W&&W(K,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),b=null}let j=new eh;j.setAnimationLoop(J),this.setAnimationLoop=function(K){W=K},this.dispose=function(){}}},Fi=new Rn,Jm=new bt;function Km(i,e){function t(_,u){_.matrixAutoUpdate===!0&&_.updateMatrix(),u.value.copy(_.matrix)}function n(_,u){u.color.getRGB(_.fogColor.value,Xa(i)),u.isFog?(_.fogNear.value=u.near,_.fogFar.value=u.far):u.isFogExp2&&(_.fogDensity.value=u.density)}function s(_,u,T,M,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(_,u):u.isMeshToonMaterial?(r(_,u),d(_,u)):u.isMeshPhongMaterial?(r(_,u),l(_,u)):u.isMeshStandardMaterial?(r(_,u),f(_,u),u.isMeshPhysicalMaterial&&m(_,u,y)):u.isMeshMatcapMaterial?(r(_,u),b(_,u)):u.isMeshDepthMaterial?r(_,u):u.isMeshDistanceMaterial?(r(_,u),S(_,u)):u.isMeshNormalMaterial?r(_,u):u.isLineBasicMaterial?(o(_,u),u.isLineDashedMaterial&&a(_,u)):u.isPointsMaterial?h(_,u,T,M):u.isSpriteMaterial?c(_,u):u.isShadowMaterial?(_.color.value.copy(u.color),_.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(_,u){_.opacity.value=u.opacity,u.color&&_.diffuse.value.copy(u.color),u.emissive&&_.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(_.map.value=u.map,t(u.map,_.mapTransform)),u.alphaMap&&(_.alphaMap.value=u.alphaMap,t(u.alphaMap,_.alphaMapTransform)),u.bumpMap&&(_.bumpMap.value=u.bumpMap,t(u.bumpMap,_.bumpMapTransform),_.bumpScale.value=u.bumpScale,u.side===Vt&&(_.bumpScale.value*=-1)),u.normalMap&&(_.normalMap.value=u.normalMap,t(u.normalMap,_.normalMapTransform),_.normalScale.value.copy(u.normalScale),u.side===Vt&&_.normalScale.value.negate()),u.displacementMap&&(_.displacementMap.value=u.displacementMap,t(u.displacementMap,_.displacementMapTransform),_.displacementScale.value=u.displacementScale,_.displacementBias.value=u.displacementBias),u.emissiveMap&&(_.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,_.emissiveMapTransform)),u.specularMap&&(_.specularMap.value=u.specularMap,t(u.specularMap,_.specularMapTransform)),u.alphaTest>0&&(_.alphaTest.value=u.alphaTest);let T=e.get(u),M=T.envMap,y=T.envMapRotation;M&&(_.envMap.value=M,Fi.copy(y),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),_.envMapRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(Fi)),_.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=u.reflectivity,_.ior.value=u.ior,_.refractionRatio.value=u.refractionRatio),u.lightMap&&(_.lightMap.value=u.lightMap,_.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,_.lightMapTransform)),u.aoMap&&(_.aoMap.value=u.aoMap,_.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,_.aoMapTransform))}function o(_,u){_.diffuse.value.copy(u.color),_.opacity.value=u.opacity,u.map&&(_.map.value=u.map,t(u.map,_.mapTransform))}function a(_,u){_.dashSize.value=u.dashSize,_.totalSize.value=u.dashSize+u.gapSize,_.scale.value=u.scale}function h(_,u,T,M){_.diffuse.value.copy(u.color),_.opacity.value=u.opacity,_.size.value=u.size*T,_.scale.value=M*.5,u.map&&(_.map.value=u.map,t(u.map,_.uvTransform)),u.alphaMap&&(_.alphaMap.value=u.alphaMap,t(u.alphaMap,_.alphaMapTransform)),u.alphaTest>0&&(_.alphaTest.value=u.alphaTest)}function c(_,u){_.diffuse.value.copy(u.color),_.opacity.value=u.opacity,_.rotation.value=u.rotation,u.map&&(_.map.value=u.map,t(u.map,_.mapTransform)),u.alphaMap&&(_.alphaMap.value=u.alphaMap,t(u.alphaMap,_.alphaMapTransform)),u.alphaTest>0&&(_.alphaTest.value=u.alphaTest)}function l(_,u){_.specular.value.copy(u.specular),_.shininess.value=Math.max(u.shininess,1e-4)}function d(_,u){u.gradientMap&&(_.gradientMap.value=u.gradientMap)}function f(_,u){_.metalness.value=u.metalness,u.metalnessMap&&(_.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,_.metalnessMapTransform)),_.roughness.value=u.roughness,u.roughnessMap&&(_.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,_.roughnessMapTransform)),u.envMap&&(_.envMapIntensity.value=u.envMapIntensity)}function m(_,u,T){_.ior.value=u.ior,u.sheen>0&&(_.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),_.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(_.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,_.sheenColorMapTransform)),u.sheenRoughnessMap&&(_.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,_.sheenRoughnessMapTransform))),u.clearcoat>0&&(_.clearcoat.value=u.clearcoat,_.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(_.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,_.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(_.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Vt&&_.clearcoatNormalScale.value.negate())),u.dispersion>0&&(_.dispersion.value=u.dispersion),u.iridescence>0&&(_.iridescence.value=u.iridescence,_.iridescenceIOR.value=u.iridescenceIOR,_.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(_.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,_.iridescenceMapTransform)),u.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),u.transmission>0&&(_.transmission.value=u.transmission,_.transmissionSamplerMap.value=T.texture,_.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(_.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,_.transmissionMapTransform)),_.thickness.value=u.thickness,u.thicknessMap&&(_.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=u.attenuationDistance,_.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(_.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(_.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=u.specularIntensity,_.specularColor.value.copy(u.specularColor),u.specularColorMap&&(_.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,_.specularColorMapTransform)),u.specularIntensityMap&&(_.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,_.specularIntensityMapTransform))}function b(_,u){u.matcap&&(_.matcap.value=u.matcap)}function S(_,u){let T=e.get(u).light;_.referencePosition.value.setFromMatrixPosition(T.matrixWorld),_.nearDistance.value=T.shadow.camera.near,_.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jm(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(T,M){let y=M.program;n.uniformBlockBinding(T,y)}function c(T,M){let y=s[T.id];y===void 0&&(b(T),y=l(T),s[T.id]=y,T.addEventListener("dispose",_));let C=M.program;n.updateUBOMapping(T,C);let I=e.render.frame;r[T.id]!==I&&(f(T),r[T.id]=I)}function l(T){let M=d();T.__bindingPointIndex=M;let y=i.createBuffer(),C=T.__size,I=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function d(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let M=s[T.id],y=T.uniforms,C=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let I=0,L=y.length;I<L;I++){let p=Array.isArray(y[I])?y[I]:[y[I]];for(let g=0,x=p.length;g<x;g++){let v=p[g];if(m(v,I,g,C)===!0){let w=v.__offset,F=Array.isArray(v.value)?v.value:[v.value],E=0;for(let U=0;U<F.length;U++){let R=F[U],B=S(R);typeof R=="number"||typeof R=="boolean"?(v.__data[0]=R,i.bufferSubData(i.UNIFORM_BUFFER,w+E,v.__data)):R.isMatrix3?(v.__data[0]=R.elements[0],v.__data[1]=R.elements[1],v.__data[2]=R.elements[2],v.__data[3]=0,v.__data[4]=R.elements[3],v.__data[5]=R.elements[4],v.__data[6]=R.elements[5],v.__data[7]=0,v.__data[8]=R.elements[6],v.__data[9]=R.elements[7],v.__data[10]=R.elements[8],v.__data[11]=0):(R.toArray(v.__data,E),E+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(T,M,y,C){let I=T.value,L=M+"_"+y;if(C[L]===void 0)return typeof I=="number"||typeof I=="boolean"?C[L]=I:C[L]=I.clone(),!0;{let p=C[L];if(typeof I=="number"||typeof I=="boolean"){if(p!==I)return C[L]=I,!0}else if(p.equals(I)===!1)return p.copy(I),!0}return!1}function b(T){let M=T.uniforms,y=0,C=16;for(let L=0,p=M.length;L<p;L++){let g=Array.isArray(M[L])?M[L]:[M[L]];for(let x=0,v=g.length;x<v;x++){let w=g[x],F=Array.isArray(w.value)?w.value:[w.value];for(let E=0,U=F.length;E<U;E++){let R=F[E],B=S(R),k=y%C,q=k%B.boundary,Y=k+q;y+=q,Y!==0&&C-Y<B.storage&&(y+=C-Y),w.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=y,y+=B.storage}}}let I=y%C;return I>0&&(y+=C-I),T.__size=y,T.__cache={},this}function S(T){let M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function _(T){let M=T.target;M.removeEventListener("dispose",_);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:h,update:c,dispose:u}}var qo=class{constructor(e={}){let{canvas:t=Al(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let b=new Uint32Array(4),S=new Int32Array(4),_=null,u=null,T=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=Ft;let I=0,L=0,p=null,g=-1,x=null,v=new vt,w=new vt,F=null,E=new lt(0),U=0,R=t.width,B=t.height,k=1,q=null,Y=null,$=new vt(0,0,R,B),N=new vt(0,0,R,B),W=!1,J=new cs,j=!1,K=!1,V=new bt,Z=new ce,Q=new vt,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function z(){return p===null?k:1}let P=n;function le(O,ue){return t.getContext(O,ue)}try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),P===null){let ue="webgl2";if(P=le(ue,O),P===null)throw le(ue)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let de,ne,se,he,Me,ye,we,ze,H,A,ae,me,Ee,xe,Xe,ee,Ye,Ze,_e,Ce,ke,Fe,Le,Qe;function ie(){de=new gp(P),de.init(),Fe=new Ym(P,de),ne=new lp(P,de,e,Fe),se=new qm(P,de),ne.reversedDepthBuffer&&f&&se.buffers.depth.setReversed(!0),he=new _p(P),Me=new Lm,ye=new Xm(P,de,se,Me,ne,Fe,he),we=new up(y),ze=new mp(y),H=new wu(P),Le=new ap(P,H),A=new vp(P,H,he,Le),ae=new Mp(P,A,H,he),_e=new yp(P,ne,ye),ee=new hp(Me),me=new Im(y,we,ze,de,ne,Le,ee),Ee=new Km(y,Me),xe=new Um,Xe=new km(de),Ze=new op(y,we,ze,se,ae,m,h),Ye=new Gm(y,ae,ne),Qe=new jm(P,he,ne,se),Ce=new cp(P,de,he),ke=new xp(P,de,he),he.programs=me.programs,y.capabilities=ne,y.extensions=de,y.properties=Me,y.renderLists=xe,y.shadowMap=Ye,y.state=se,y.info=he}ie();let Te=new lc(y,P);this.xr=Te,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let O=de.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=de.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(O){O!==void 0&&(k=O,this.setSize(R,B,!1))},this.getSize=function(O){return O.set(R,B)},this.setSize=function(O,ue,ge=!0){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=O,B=ue,t.width=Math.floor(O*k),t.height=Math.floor(ue*k),ge===!0&&(t.style.width=O+"px",t.style.height=ue+"px"),this.setViewport(0,0,O,ue)},this.getDrawingBufferSize=function(O){return O.set(R*k,B*k).floor()},this.setDrawingBufferSize=function(O,ue,ge){R=O,B=ue,k=ge,t.width=Math.floor(O*ge),t.height=Math.floor(ue*ge),this.setViewport(0,0,O,ue)},this.getCurrentViewport=function(O){return O.copy(v)},this.getViewport=function(O){return O.copy($)},this.setViewport=function(O,ue,ge,ve){O.isVector4?$.set(O.x,O.y,O.z,O.w):$.set(O,ue,ge,ve),se.viewport(v.copy($).multiplyScalar(k).round())},this.getScissor=function(O){return O.copy(N)},this.setScissor=function(O,ue,ge,ve){O.isVector4?N.set(O.x,O.y,O.z,O.w):N.set(O,ue,ge,ve),se.scissor(w.copy(N).multiplyScalar(k).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(O){se.setScissorTest(W=O)},this.setOpaqueSort=function(O){q=O},this.setTransparentSort=function(O){Y=O},this.getClearColor=function(O){return O.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(O=!0,ue=!0,ge=!0){let ve=0;if(O){let D=!1;if(p!==null){let oe=p.texture.format;D=oe===uo||oe===ho||oe===lo}if(D){let oe=p.texture.type,pe=oe===pn||oe===Ln||oe===hs||oe===us||oe===ao||oe===co,Ae=Ze.getClearColor(),Re=Ze.getClearAlpha(),Be=Ae.r,Ke=Ae.g,Je=Ae.b;pe?(b[0]=Be,b[1]=Ke,b[2]=Je,b[3]=Re,P.clearBufferuiv(P.COLOR,0,b)):(S[0]=Be,S[1]=Ke,S[2]=Je,S[3]=Re,P.clearBufferiv(P.COLOR,0,S))}else ve|=P.COLOR_BUFFER_BIT}ue&&(ve|=P.DEPTH_BUFFER_BIT),ge&&(ve|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Ze.dispose(),xe.dispose(),Xe.dispose(),Me.dispose(),we.dispose(),ze.dispose(),ae.dispose(),Le.dispose(),Qe.dispose(),me.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Pe),Te.removeEventListener("sessionend",Ge),He.stop()};function Ue(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let O=he.autoReset,ue=Ye.enabled,ge=Ye.autoUpdate,ve=Ye.needsUpdate,D=Ye.type;ie(),he.autoReset=O,Ye.enabled=ue,Ye.autoUpdate=ge,Ye.needsUpdate=ve,Ye.type=D}function Ie(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function G(O){let ue=O.target;ue.removeEventListener("dispose",G),re(ue)}function re(O){fe(O),Me.remove(O)}function fe(O){let ue=Me.get(O).programs;ue!==void 0&&(ue.forEach(function(ge){me.releaseProgram(ge)}),O.isShaderMaterial&&me.releaseShaderCache(O))}this.renderBufferDirect=function(O,ue,ge,ve,D,oe){ue===null&&(ue=X);let pe=D.isMesh&&D.matrixWorld.determinant()<0,Ae=gn(O,ue,ge,ve,D);se.setMaterial(ve,pe);let Re=ge.index,Be=1;if(ve.wireframe===!0){if(Re=A.getWireframeAttribute(ge),Re===void 0)return;Be=2}let Ke=ge.drawRange,Je=ge.attributes.position,it=Ke.start*Be,mt=(Ke.start+Ke.count)*Be;oe!==null&&(it=Math.max(it,oe.start*Be),mt=Math.min(mt,(oe.start+oe.count)*Be)),Re!==null?(it=Math.max(it,0),mt=Math.min(mt,Re.count)):Je!=null&&(it=Math.max(it,0),mt=Math.min(mt,Je.count));let yt=mt-it;if(yt<0||yt===1/0)return;Le.setup(D,ve,Ae,ge,Re);let gt,dt=Ce;if(Re!==null&&(gt=H.get(Re),dt=ke,dt.setIndex(gt)),D.isMesh)ve.wireframe===!0?(se.setLineWidth(ve.wireframeLinewidth*z()),dt.setMode(P.LINES)):dt.setMode(P.TRIANGLES);else if(D.isLine){let We=ve.linewidth;We===void 0&&(We=1),se.setLineWidth(We*z()),D.isLineSegments?dt.setMode(P.LINES):D.isLineLoop?dt.setMode(P.LINE_LOOP):dt.setMode(P.LINE_STRIP)}else D.isPoints?dt.setMode(P.POINTS):D.isSprite&&dt.setMode(P.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))dt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let We=D._multiDrawStarts,st=D._multiDrawCounts,tt=D._multiDrawCount,St=Re?H.get(Re).bytesPerElement:1,ln=Me.get(ve).currentProgram.getUniforms();for(let Wt=0;Wt<tt;Wt++)ln.setValue(P,"_gl_DrawID",Wt),dt.render(We[Wt]/St,st[Wt])}else if(D.isInstancedMesh)dt.renderInstances(it,yt,D.count);else if(ge.isInstancedBufferGeometry){let We=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,st=Math.min(ge.instanceCount,We);dt.renderInstances(it,yt,st)}else dt.render(it,yt)};function Se(O,ue,ge){O.transparent===!0&&O.side===dn&&O.forceSinglePass===!1?(O.side=Vt,O.needsUpdate=!0,wt(O,ue,ge),O.side=Hn,O.needsUpdate=!0,wt(O,ue,ge),O.side=dn):wt(O,ue,ge)}this.compile=function(O,ue,ge=null){ge===null&&(ge=O),u=Xe.get(ge),u.init(ue),M.push(u),ge.traverseVisible(function(D){D.isLight&&D.layers.test(ue.layers)&&(u.pushLight(D),D.castShadow&&u.pushShadow(D))}),O!==ge&&O.traverseVisible(function(D){D.isLight&&D.layers.test(ue.layers)&&(u.pushLight(D),D.castShadow&&u.pushShadow(D))}),u.setupLights();let ve=new Set;return O.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let oe=D.material;if(oe)if(Array.isArray(oe))for(let pe=0;pe<oe.length;pe++){let Ae=oe[pe];Se(Ae,ge,D),ve.add(Ae)}else Se(oe,ge,D),ve.add(oe)}),u=M.pop(),ve},this.compileAsync=function(O,ue,ge=null){let ve=this.compile(O,ue,ge);return new Promise(D=>{function oe(){if(ve.forEach(function(pe){Me.get(pe).currentProgram.isReady()&&ve.delete(pe)}),ve.size===0){D(O);return}setTimeout(oe,10)}de.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let be=null;function De(O){be&&be(O)}function Pe(){He.stop()}function Ge(){He.start()}let He=new eh;He.setAnimationLoop(De),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(O){be=O,Te.setAnimationLoop(O),O===null?He.stop():He.start()},Te.addEventListener("sessionstart",Pe),Te.addEventListener("sessionend",Ge),this.render=function(O,ue){if(ue!==void 0&&ue.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ue.parent===null&&ue.matrixWorldAutoUpdate===!0&&ue.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(ue),ue=Te.getCamera()),O.isScene===!0&&O.onBeforeRender(y,O,ue,p),u=Xe.get(O,M.length),u.init(ue),M.push(u),V.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),J.setFromProjectionMatrix(V,Sn,ue.reversedDepth),K=this.localClippingEnabled,j=ee.init(this.clippingPlanes,K),_=xe.get(O,T.length),_.init(),T.push(_),Te.enabled===!0&&Te.isPresenting===!0){let oe=y.xr.getDepthSensingMesh();oe!==null&&et(oe,ue,-1/0,y.sortObjects)}et(O,ue,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(q,Y),te=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,te&&Ze.addToRenderList(_,O),this.info.render.frame++,j===!0&&ee.beginShadows();let ge=u.state.shadowsArray;Ye.render(ge,O,ue),j===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let ve=_.opaque,D=_.transmissive;if(u.setupLights(),ue.isArrayCamera){let oe=ue.cameras;if(D.length>0)for(let pe=0,Ae=oe.length;pe<Ae;pe++){let Re=oe[pe];Tt(ve,D,O,Re)}te&&Ze.render(O);for(let pe=0,Ae=oe.length;pe<Ae;pe++){let Re=oe[pe];ot(_,O,Re,Re.viewport)}}else D.length>0&&Tt(ve,D,O,ue),te&&Ze.render(O),ot(_,O,ue);p!==null&&L===0&&(ye.updateMultisampleRenderTarget(p),ye.updateRenderTargetMipmap(p)),O.isScene===!0&&O.onAfterRender(y,O,ue),Le.resetDefaultState(),g=-1,x=null,M.pop(),M.length>0?(u=M[M.length-1],j===!0&&ee.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,T.pop(),T.length>0?_=T[T.length-1]:_=null};function et(O,ue,ge,ve){if(O.visible===!1)return;if(O.layers.test(ue.layers)){if(O.isGroup)ge=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(ue);else if(O.isLight)u.pushLight(O),O.castShadow&&u.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||J.intersectsSprite(O)){ve&&Q.setFromMatrixPosition(O.matrixWorld).applyMatrix4(V);let pe=ae.update(O),Ae=O.material;Ae.visible&&_.push(O,pe,Ae,ge,Q.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||J.intersectsObject(O))){let pe=ae.update(O),Ae=O.material;if(ve&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),Q.copy(O.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Q.copy(pe.boundingSphere.center)),Q.applyMatrix4(O.matrixWorld).applyMatrix4(V)),Array.isArray(Ae)){let Re=pe.groups;for(let Be=0,Ke=Re.length;Be<Ke;Be++){let Je=Re[Be],it=Ae[Je.materialIndex];it&&it.visible&&_.push(O,pe,it,ge,Q.z,Je)}}else Ae.visible&&_.push(O,pe,Ae,ge,Q.z,null)}}let oe=O.children;for(let pe=0,Ae=oe.length;pe<Ae;pe++)et(oe[pe],ue,ge,ve)}function ot(O,ue,ge,ve){let D=O.opaque,oe=O.transmissive,pe=O.transparent;u.setupLightsView(ge),j===!0&&ee.setGlobalState(y.clippingPlanes,ge),ve&&se.viewport(v.copy(ve)),D.length>0&&ct(D,ue,ge),oe.length>0&&ct(oe,ue,ge),pe.length>0&&ct(pe,ue,ge),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Tt(O,ue,ge,ve){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[ve.id]===void 0&&(u.state.transmissionRenderTarget[ve.id]=new tn(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?ui:pn,minFilter:$t,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));let oe=u.state.transmissionRenderTarget[ve.id],pe=ve.viewport||v;oe.setSize(pe.z*y.transmissionResolutionScale,pe.w*y.transmissionResolutionScale);let Ae=y.getRenderTarget(),Re=y.getActiveCubeFace(),Be=y.getActiveMipmapLevel();y.setRenderTarget(oe),y.getClearColor(E),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),te&&Ze.render(ge);let Ke=y.toneMapping;y.toneMapping=Zn;let Je=ve.viewport;if(ve.viewport!==void 0&&(ve.viewport=void 0),u.setupLightsView(ve),j===!0&&ee.setGlobalState(y.clippingPlanes,ve),ct(O,ge,ve),ye.updateMultisampleRenderTarget(oe),ye.updateRenderTargetMipmap(oe),de.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let mt=0,yt=ue.length;mt<yt;mt++){let gt=ue[mt],dt=gt.object,We=gt.geometry,st=gt.material,tt=gt.group;if(st.side===dn&&dt.layers.test(ve.layers)){let St=st.side;st.side=Vt,st.needsUpdate=!0,Rt(dt,ge,ve,We,st,tt),st.side=St,st.needsUpdate=!0,it=!0}}it===!0&&(ye.updateMultisampleRenderTarget(oe),ye.updateRenderTargetMipmap(oe))}y.setRenderTarget(Ae,Re,Be),y.setClearColor(E,U),Je!==void 0&&(ve.viewport=Je),y.toneMapping=Ke}function ct(O,ue,ge){let ve=ue.isScene===!0?ue.overrideMaterial:null;for(let D=0,oe=O.length;D<oe;D++){let pe=O[D],Ae=pe.object,Re=pe.geometry,Be=pe.group,Ke=pe.material;Ke.allowOverride===!0&&ve!==null&&(Ke=ve),Ae.layers.test(ge.layers)&&Rt(Ae,ue,ge,Re,Ke,Be)}}function Rt(O,ue,ge,ve,D,oe){O.onBeforeRender(y,ue,ge,ve,D,oe),O.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),D.onBeforeRender(y,ue,ge,ve,O,oe),D.transparent===!0&&D.side===dn&&D.forceSinglePass===!1?(D.side=Vt,D.needsUpdate=!0,y.renderBufferDirect(ge,ue,ve,D,O,oe),D.side=Hn,D.needsUpdate=!0,y.renderBufferDirect(ge,ue,ve,D,O,oe),D.side=dn):y.renderBufferDirect(ge,ue,ve,D,O,oe),O.onAfterRender(y,ue,ge,ve,D,oe)}function wt(O,ue,ge){ue.isScene!==!0&&(ue=X);let ve=Me.get(O),D=u.state.lights,oe=u.state.shadowsArray,pe=D.state.version,Ae=me.getParameters(O,D.state,oe,ue,ge),Re=me.getProgramCacheKey(Ae),Be=ve.programs;ve.environment=O.isMeshStandardMaterial?ue.environment:null,ve.fog=ue.fog,ve.envMap=(O.isMeshStandardMaterial?ze:we).get(O.envMap||ve.environment),ve.envMapRotation=ve.environment!==null&&O.envMap===null?ue.environmentRotation:O.envMapRotation,Be===void 0&&(O.addEventListener("dispose",G),Be=new Map,ve.programs=Be);let Ke=Be.get(Re);if(Ke!==void 0){if(ve.currentProgram===Ke&&ve.lightsStateVersion===pe)return rn(O,Ae),Ke}else Ae.uniforms=me.getUniforms(O),O.onBeforeCompile(Ae,y),Ke=me.acquireProgram(Ae,Re),Be.set(Re,Ke),ve.uniforms=Ae.uniforms;let Je=ve.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Je.clippingPlanes=ee.uniform),rn(O,Ae),ve.needsLights=Kn(O),ve.lightsStateVersion=pe,ve.needsLights&&(Je.ambientLightColor.value=D.state.ambient,Je.lightProbe.value=D.state.probe,Je.directionalLights.value=D.state.directional,Je.directionalLightShadows.value=D.state.directionalShadow,Je.spotLights.value=D.state.spot,Je.spotLightShadows.value=D.state.spotShadow,Je.rectAreaLights.value=D.state.rectArea,Je.ltc_1.value=D.state.rectAreaLTC1,Je.ltc_2.value=D.state.rectAreaLTC2,Je.pointLights.value=D.state.point,Je.pointLightShadows.value=D.state.pointShadow,Je.hemisphereLights.value=D.state.hemi,Je.directionalShadowMap.value=D.state.directionalShadowMap,Je.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Je.spotShadowMap.value=D.state.spotShadowMap,Je.spotLightMatrix.value=D.state.spotLightMatrix,Je.spotLightMap.value=D.state.spotLightMap,Je.pointShadowMap.value=D.state.pointShadowMap,Je.pointShadowMatrix.value=D.state.pointShadowMatrix),ve.currentProgram=Ke,ve.uniformsList=null,Ke}function Dt(O){if(O.uniformsList===null){let ue=O.currentProgram.getUniforms();O.uniformsList=ms.seqWithValue(ue.seq,O.uniforms)}return O.uniformsList}function rn(O,ue){let ge=Me.get(O);ge.outputColorSpace=ue.outputColorSpace,ge.batching=ue.batching,ge.batchingColor=ue.batchingColor,ge.instancing=ue.instancing,ge.instancingColor=ue.instancingColor,ge.instancingMorph=ue.instancingMorph,ge.skinning=ue.skinning,ge.morphTargets=ue.morphTargets,ge.morphNormals=ue.morphNormals,ge.morphColors=ue.morphColors,ge.morphTargetsCount=ue.morphTargetsCount,ge.numClippingPlanes=ue.numClippingPlanes,ge.numIntersection=ue.numClipIntersection,ge.vertexAlphas=ue.vertexAlphas,ge.vertexTangents=ue.vertexTangents,ge.toneMapping=ue.toneMapping}function gn(O,ue,ge,ve,D){ue.isScene!==!0&&(ue=X),ye.resetTextureUnits();let oe=ue.fog,pe=ve.isMeshStandardMaterial?ue.environment:null,Ae=p===null?y.outputColorSpace:p.isXRRenderTarget===!0?p.texture.colorSpace:Gn,Re=(ve.isMeshStandardMaterial?ze:we).get(ve.envMap||pe),Be=ve.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,Ke=!!ge.attributes.tangent&&(!!ve.normalMap||ve.anisotropy>0),Je=!!ge.morphAttributes.position,it=!!ge.morphAttributes.normal,mt=!!ge.morphAttributes.color,yt=Zn;ve.toneMapped&&(p===null||p.isXRRenderTarget===!0)&&(yt=y.toneMapping);let gt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,dt=gt!==void 0?gt.length:0,We=Me.get(ve),st=u.state.lights;if(j===!0&&(K===!0||O!==x)){let Qt=O===x&&ve.id===g;ee.setState(ve,O,Qt)}let tt=!1;ve.version===We.__version?(We.needsLights&&We.lightsStateVersion!==st.state.version||We.outputColorSpace!==Ae||D.isBatchedMesh&&We.batching===!1||!D.isBatchedMesh&&We.batching===!0||D.isBatchedMesh&&We.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&We.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&We.instancing===!1||!D.isInstancedMesh&&We.instancing===!0||D.isSkinnedMesh&&We.skinning===!1||!D.isSkinnedMesh&&We.skinning===!0||D.isInstancedMesh&&We.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&We.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&We.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&We.instancingMorph===!1&&D.morphTexture!==null||We.envMap!==Re||ve.fog===!0&&We.fog!==oe||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ee.numPlanes||We.numIntersection!==ee.numIntersection)||We.vertexAlphas!==Be||We.vertexTangents!==Ke||We.morphTargets!==Je||We.morphNormals!==it||We.morphColors!==mt||We.toneMapping!==yt||We.morphTargetsCount!==dt)&&(tt=!0):(tt=!0,We.__version=ve.version);let St=We.currentProgram;tt===!0&&(St=wt(ve,ue,D));let ln=!1,Wt=!1,mi=!1,At=St.getUniforms(),on=We.uniforms;if(se.useProgram(St.program)&&(ln=!0,Wt=!0,mi=!0),ve.id!==g&&(g=ve.id,Wt=!0),ln||x!==O){se.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),At.setValue(P,"projectionMatrix",O.projectionMatrix),At.setValue(P,"viewMatrix",O.matrixWorldInverse);let an=At.map.cameraPosition;an!==void 0&&an.setValue(P,Z.setFromMatrixPosition(O.matrixWorld)),ne.logarithmicDepthBuffer&&At.setValue(P,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(ve.isMeshPhongMaterial||ve.isMeshToonMaterial||ve.isMeshLambertMaterial||ve.isMeshBasicMaterial||ve.isMeshStandardMaterial||ve.isShaderMaterial)&&At.setValue(P,"isOrthographic",O.isOrthographicCamera===!0),x!==O&&(x=O,Wt=!0,mi=!0)}if(D.isSkinnedMesh){At.setOptional(P,D,"bindMatrix"),At.setOptional(P,D,"bindMatrixInverse");let Qt=D.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),At.setValue(P,"boneTexture",Qt.boneTexture,ye))}D.isBatchedMesh&&(At.setOptional(P,D,"batchingTexture"),At.setValue(P,"batchingTexture",D._matricesTexture,ye),At.setOptional(P,D,"batchingIdTexture"),At.setValue(P,"batchingIdTexture",D._indirectTexture,ye),At.setOptional(P,D,"batchingColorTexture"),D._colorsTexture!==null&&At.setValue(P,"batchingColorTexture",D._colorsTexture,ye));let vn=ge.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&_e.update(D,ge,St),(Wt||We.receiveShadow!==D.receiveShadow)&&(We.receiveShadow=D.receiveShadow,At.setValue(P,"receiveShadow",D.receiveShadow)),ve.isMeshGouraudMaterial&&ve.envMap!==null&&(on.envMap.value=Re,on.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),ve.isMeshStandardMaterial&&ve.envMap===null&&ue.environment!==null&&(on.envMapIntensity.value=ue.environmentIntensity),Wt&&(At.setValue(P,"toneMappingExposure",y.toneMappingExposure),We.needsLights&&Jn(on,mi),oe&&ve.fog===!0&&Ee.refreshFogUniforms(on,oe),Ee.refreshMaterialUniforms(on,ve,k,B,u.state.transmissionRenderTarget[O.id]),ms.upload(P,Dt(We),on,ye)),ve.isShaderMaterial&&ve.uniformsNeedUpdate===!0&&(ms.upload(P,Dt(We),on,ye),ve.uniformsNeedUpdate=!1),ve.isSpriteMaterial&&At.setValue(P,"center",D.center),At.setValue(P,"modelViewMatrix",D.modelViewMatrix),At.setValue(P,"normalMatrix",D.normalMatrix),At.setValue(P,"modelMatrix",D.matrixWorld),ve.isShaderMaterial||ve.isRawShaderMaterial){let Qt=ve.uniformsGroups;for(let an=0,Ko=Qt.length;an<Ko;an++){let gi=Qt[an];Qe.update(gi,St),Qe.bind(gi,St)}}return St}function Jn(O,ue){O.ambientLightColor.needsUpdate=ue,O.lightProbe.needsUpdate=ue,O.directionalLights.needsUpdate=ue,O.directionalLightShadows.needsUpdate=ue,O.pointLights.needsUpdate=ue,O.pointLightShadows.needsUpdate=ue,O.spotLights.needsUpdate=ue,O.spotLightShadows.needsUpdate=ue,O.rectAreaLights.needsUpdate=ue,O.hemisphereLights.needsUpdate=ue}function Kn(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return p},this.setRenderTargetTextures=function(O,ue,ge){let ve=Me.get(O);ve.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,ve.__autoAllocateDepthBuffer===!1&&(ve.__useRenderToTexture=!1),Me.get(O.texture).__webglTexture=ue,Me.get(O.depthTexture).__webglTexture=ve.__autoAllocateDepthBuffer?void 0:ge,ve.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,ue){let ge=Me.get(O);ge.__webglFramebuffer=ue,ge.__useDefaultFramebuffer=ue===void 0};let er=P.createFramebuffer();this.setRenderTarget=function(O,ue=0,ge=0){p=O,I=ue,L=ge;let ve=!0,D=null,oe=!1,pe=!1;if(O){let Re=Me.get(O);if(Re.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(P.FRAMEBUFFER,null),ve=!1;else if(Re.__webglFramebuffer===void 0)ye.setupRenderTarget(O);else if(Re.__hasExternalTextures)ye.rebindTextures(O,Me.get(O.texture).__webglTexture,Me.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Je=O.depthTexture;if(Re.__boundDepthTexture!==Je){if(Je!==null&&Me.has(Je)&&(O.width!==Je.image.width||O.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(O)}}let Be=O.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(pe=!0);let Ke=Me.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Ke[ue])?D=Ke[ue][ge]:D=Ke[ue],oe=!0):O.samples>0&&ye.useMultisampledRTT(O)===!1?D=Me.get(O).__webglMultisampledFramebuffer:Array.isArray(Ke)?D=Ke[ge]:D=Ke,v.copy(O.viewport),w.copy(O.scissor),F=O.scissorTest}else v.copy($).multiplyScalar(k).floor(),w.copy(N).multiplyScalar(k).floor(),F=W;if(ge!==0&&(D=er),se.bindFramebuffer(P.FRAMEBUFFER,D)&&ve&&se.drawBuffers(O,D),se.viewport(v),se.scissor(w),se.setScissorTest(F),oe){let Re=Me.get(O.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re.__webglTexture,ge)}else if(pe){let Re=ue;for(let Be=0;Be<O.textures.length;Be++){let Ke=Me.get(O.textures[Be]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Be,Ke.__webglTexture,ge,Re)}}else if(O!==null&&ge!==0){let Re=Me.get(O.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Re.__webglTexture,ge)}g=-1},this.readRenderTargetPixels=function(O,ue,ge,ve,D,oe,pe,Ae=0){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Me.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&pe!==void 0&&(Re=Re[pe]),Re){se.bindFramebuffer(P.FRAMEBUFFER,Re);try{let Be=O.textures[Ae],Ke=Be.format,Je=Be.type;if(!ne.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ue>=0&&ue<=O.width-ve&&ge>=0&&ge<=O.height-D&&(O.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ae),P.readPixels(ue,ge,ve,D,Fe.convert(Ke),Fe.convert(Je),oe))}finally{let Be=p!==null?Me.get(p).__webglFramebuffer:null;se.bindFramebuffer(P.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(O,ue,ge,ve,D,oe,pe,Ae=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Me.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&pe!==void 0&&(Re=Re[pe]),Re)if(ue>=0&&ue<=O.width-ve&&ge>=0&&ge<=O.height-D){se.bindFramebuffer(P.FRAMEBUFFER,Re);let Be=O.textures[Ae],Ke=Be.format,Je=Be.type;if(!ne.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,it),P.bufferData(P.PIXEL_PACK_BUFFER,oe.byteLength,P.STREAM_READ),O.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ae),P.readPixels(ue,ge,ve,D,Fe.convert(Ke),Fe.convert(Je),0);let mt=p!==null?Me.get(p).__webglFramebuffer:null;se.bindFramebuffer(P.FRAMEBUFFER,mt);let yt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Cl(P,yt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,it),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,oe),P.deleteBuffer(it),P.deleteSync(yt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,ue=null,ge=0){let ve=Math.pow(2,-ge),D=Math.floor(O.image.width*ve),oe=Math.floor(O.image.height*ve),pe=ue!==null?ue.x:0,Ae=ue!==null?ue.y:0;ye.setTexture2D(O,0),P.copyTexSubImage2D(P.TEXTURE_2D,ge,0,0,pe,Ae,D,oe),se.unbindTexture()};let tr=P.createFramebuffer(),Gi=P.createFramebuffer();this.copyTextureToTexture=function(O,ue,ge=null,ve=null,D=0,oe=null){oe===null&&(D!==0?(rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=D,D=0):oe=0);let pe,Ae,Re,Be,Ke,Je,it,mt,yt,gt=O.isCompressedTexture?O.mipmaps[oe]:O.image;if(ge!==null)pe=ge.max.x-ge.min.x,Ae=ge.max.y-ge.min.y,Re=ge.isBox3?ge.max.z-ge.min.z:1,Be=ge.min.x,Ke=ge.min.y,Je=ge.isBox3?ge.min.z:0;else{let vn=Math.pow(2,-D);pe=Math.floor(gt.width*vn),Ae=Math.floor(gt.height*vn),O.isDataArrayTexture?Re=gt.depth:O.isData3DTexture?Re=Math.floor(gt.depth*vn):Re=1,Be=0,Ke=0,Je=0}ve!==null?(it=ve.x,mt=ve.y,yt=ve.z):(it=0,mt=0,yt=0);let dt=Fe.convert(ue.format),We=Fe.convert(ue.type),st;ue.isData3DTexture?(ye.setTexture3D(ue,0),st=P.TEXTURE_3D):ue.isDataArrayTexture||ue.isCompressedArrayTexture?(ye.setTexture2DArray(ue,0),st=P.TEXTURE_2D_ARRAY):(ye.setTexture2D(ue,0),st=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,ue.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,ue.unpackAlignment);let tt=P.getParameter(P.UNPACK_ROW_LENGTH),St=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ln=P.getParameter(P.UNPACK_SKIP_PIXELS),Wt=P.getParameter(P.UNPACK_SKIP_ROWS),mi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,gt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,gt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Be),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ke),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Je);let At=O.isDataArrayTexture||O.isData3DTexture,on=ue.isDataArrayTexture||ue.isData3DTexture;if(O.isDepthTexture){let vn=Me.get(O),Qt=Me.get(ue),an=Me.get(vn.__renderTarget),Ko=Me.get(Qt.__renderTarget);se.bindFramebuffer(P.READ_FRAMEBUFFER,an.__webglFramebuffer),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ko.__webglFramebuffer);for(let gi=0;gi<Re;gi++)At&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(O).__webglTexture,D,Je+gi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(ue).__webglTexture,oe,yt+gi)),P.blitFramebuffer(Be,Ke,pe,Ae,it,mt,pe,Ae,P.DEPTH_BUFFER_BIT,P.NEAREST);se.bindFramebuffer(P.READ_FRAMEBUFFER,null),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(D!==0||O.isRenderTargetTexture||Me.has(O)){let vn=Me.get(O),Qt=Me.get(ue);se.bindFramebuffer(P.READ_FRAMEBUFFER,tr),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,Gi);for(let an=0;an<Re;an++)At?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,vn.__webglTexture,D,Je+an):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,vn.__webglTexture,D),on?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Qt.__webglTexture,oe,yt+an):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Qt.__webglTexture,oe),D!==0?P.blitFramebuffer(Be,Ke,pe,Ae,it,mt,pe,Ae,P.COLOR_BUFFER_BIT,P.NEAREST):on?P.copyTexSubImage3D(st,oe,it,mt,yt+an,Be,Ke,pe,Ae):P.copyTexSubImage2D(st,oe,it,mt,Be,Ke,pe,Ae);se.bindFramebuffer(P.READ_FRAMEBUFFER,null),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else on?O.isDataTexture||O.isData3DTexture?P.texSubImage3D(st,oe,it,mt,yt,pe,Ae,Re,dt,We,gt.data):ue.isCompressedArrayTexture?P.compressedTexSubImage3D(st,oe,it,mt,yt,pe,Ae,Re,dt,gt.data):P.texSubImage3D(st,oe,it,mt,yt,pe,Ae,Re,dt,We,gt):O.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,oe,it,mt,pe,Ae,dt,We,gt.data):O.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,oe,it,mt,gt.width,gt.height,dt,gt.data):P.texSubImage2D(P.TEXTURE_2D,oe,it,mt,pe,Ae,dt,We,gt);P.pixelStorei(P.UNPACK_ROW_LENGTH,tt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,St),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ln),P.pixelStorei(P.UNPACK_SKIP_ROWS,Wt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,mi),oe===0&&ue.generateMipmaps&&P.generateMipmap(st),se.unbindTexture()},this.initRenderTarget=function(O){Me.get(O).__webglFramebuffer===void 0&&ye.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?ye.setTextureCube(O,0):O.isData3DTexture?ye.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?ye.setTexture2DArray(O,0):ye.setTexture2D(O,0),se.unbindTexture()},this.resetState=function(){I=0,L=0,p=null,se.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var rh=`#vivre{position:fixed;inset:0;z-index:3000;background:#0d1c24;color:#fff;font:15px/1.35 Overpass,system-ui,sans-serif;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none;color-scheme:dark;-webkit-tap-highlight-color:transparent}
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
`;var je=(i,e,t)=>Math.max(e,Math.min(t,i)),Ne=(i,e,t)=>i+(e-i)*t,kt=(i,e,t)=>(t=je((t-i)/(e-i),0,1),t*t*(3-2*t)),qe=(i,e,t)=>{let n=Math.imul(i|0,374761393)^Math.imul(e|0,668265263)^Math.imul(t|0,1274126177);return n=Math.imul(n^n>>>13,1103515245),n^=n>>>16,(n>>>0)/4294967296},uc=(i,e,t)=>{let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s;return r=r*r*(3-2*r),o=o*o*(3-2*o),Ne(Ne(qe(n,s,t),qe(n+1,s,t),r),Ne(qe(n,s+1,t),qe(n+1,s+1,t),r),o)-.5},vs=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)),Yo=async(i,e="deflate-raw")=>new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream(e))).arrayBuffer());async function oh(i){let{bounds:[[e,t],[n,s]],relief:r}=i,o=Math.PI/180,a=111320*Math.cos((e+n)/2*o),h=111320,c=(s-t)*a,l=(n-e)*h,d=G=>(G-t)*a-c/2,f=G=>l/2-(G-e)*h,[m,b]=r.n,S=await Yo(vs(r.h)),_=m*b,u=new Float32Array(_);{let G=new Int32Array(_);for(let re=0,fe=0;re<b;re++)for(let Se=0;Se<m;Se++,fe++){let be=S[fe]|S[fe+_]<<8,De=be&1?-(be+1>>1):be>>1;G[fe]=fe?De+(Se?G[fe-1]:0)+(re?G[fe-m]:0)-(Se&&re?G[fe-m-1]:0):r.z,u[fe]=G[fe]/r.unit}}let T=1e9;for(let G=0;G<_;G++)u[G]<T&&(T=u[G]);for(let G=0;G<_;G++)u[G]-=T;let M=c/(m-1),y=l/(b-1),C=(G,re,fe,Se,be)=>re+.5*be*(fe-G+be*(2*G-5*re+4*fe-Se+be*(3*(re-fe)+Se-G))),I=(G,re)=>{let fe=je((G+c/2)/M,1,m-3.001),Se=je((re+l/2)/y,1,b-3.001),be=fe|0,De=Se|0,Pe=fe-be,Ge=Se-De,He=(De-1)*m+be-1,et=ot=>C(u[ot],u[ot+1],u[ot+2],u[ot+3],Pe);return C(et(He),et(He+m),et(He+2*m),et(He+3*m),Ge)},L=(G,re)=>{let fe=je((G+c/2)/M,0,m-1.001),Se=je((re+l/2)/y,0,b-1.001),be=fe|0,De=Se|0,Pe=fe-be,Ge=Se-De,He=De*m+be;return Ne(Ne(u[He],u[He+1],Pe),Ne(u[He+m],u[He+m+1],Pe),Ge)},p=(G,re)=>Math.hypot(L(G+9,re)-L(G-9,re),L(G,re+9)-L(G,re-9))/18,g={trail:0,foot:1,road:2,major:3},x=[.55,.9,4.2,6.6],v=32,w=new Map,F=(G,re)=>G*4096+re,E=[],U=(G,re,fe,Se,be,De)=>{let Pe=E.length/6;E.push(G,re,fe,Se,be,De);let Ge=12,He=Math.floor((Math.min(G,fe)-Ge+c/2)/v),et=Math.floor((Math.max(G,fe)+Ge+c/2)/v),ot=Math.floor((Math.min(re,Se)-Ge+l/2)/v),Tt=Math.floor((Math.max(re,Se)+Ge+l/2)/v);for(let ct=He;ct<=et;ct++)for(let Rt=ot;Rt<=Tt;Rt++){let wt=F(ct,Rt),Dt=w.get(wt);Dt||w.set(wt,Dt=[]),Dt.push(Pe)}},R=[];for(let G in i.vec)for(let re of i.vec[G]){let fe=re.map(Se=>[d(Se[1]),f(Se[0])]);R.push({k:g[G],p:fe});for(let Se=1;Se<fe.length;Se++)U(...fe[Se-1],...fe[Se],g[G],-1)}let B={d:99,k:-1,x:0,z:0,s:0},k=(G,re,fe=12,Se=null)=>{B.d=fe,B.k=-1;let be=w.get(F(Math.floor((G+c/2)/v),Math.floor((re+l/2)/v)));if(be)for(let De of be){let Pe=De*6;if(Se&&!Se(E[Pe+4],E[Pe+5]))continue;let Ge=E[Pe],He=E[Pe+1],et=E[Pe+2]-Ge,ot=E[Pe+3]-He,Tt=je(((G-Ge)*et+(re-He)*ot)/(et*et+ot*ot||1),0,1),ct=Ge+et*Tt,Rt=He+ot*Tt,wt=Math.hypot(G-ct,re-Rt);wt<B.d&&(B.d=wt,B.k=E[Pe+4],B.x=ct,B.z=Rt,B.s=E[Pe+5]<0?-1:E[Pe+5]+Tt)}return B},q=8,Y=i.bati.n,$=new Float32Array(Y*q),N=new Int32Array(Y),W=[],J=100,j=Math.ceil(c/J),K=new Uint8Array(j*Math.ceil(l/J)),V=new Map;{let G=await Yo(vs(i.bati.d)),re=[3,3,2,2,2,2],fe=re.map(()=>new Int32Array(Y)),Se=0;re.forEach((Pe,Ge)=>{for(let He=0;He<Pe;He++)for(let et=0;et<Y;et++)fe[Ge][et]|=G[Se++]<<8*He});let be=0,De=0;for(let Pe=0;Pe<Y;Pe++){let Ge=gn=>gn&1?-(gn+1>>1):gn>>1;be+=Ge(fe[0][Pe]),De+=Ge(fe[1][Pe]);let He=be/10-c/2,et=De/10-l/2,ot=fe[5][Pe],Tt=ot&7,ct=ot>>3&7;Tt!==1?W.push({i:Pe,n:1,et:ct}):W[W.length-1].n++;let Rt=W.length-1;N[Pe]=Rt,$.set([He,et,fe[2][Pe]/10,fe[3][Pe]/10,fe[4][Pe]/4096*2*Math.PI,Tt<3?ct>1?5.5:2.75:(ot>>6)/4,qe(Rt,1,5),Tt],Pe*q);let wt=((et+l/2)/J|0)*j+((He+c/2)/J|0);Tt!==1&&K[wt]<255&&K[wt]++;let Dt=F((He+c/2)/128|0,(et+l/2)/128|0),rn=V.get(Dt);rn||V.set(Dt,rn=[]),rn.push(Pe)}}let Z=(G,re)=>{let fe=0,Se=(G+c/2)/J-.5,be=(re+l/2)/J-.5,De=Math.floor(Se),Pe=Math.floor(be),Ge=Se-De,He=be-Pe;for(let[et,ot,Tt]of[[De,Pe,(1-Ge)*(1-He)],[De+1,Pe,Ge*(1-He)],[De,Pe+1,(1-Ge)*He],[De+1,Pe+1,Ge*He]])fe+=Tt*Math.min(4,et>=0&&ot>=0&&et<j&&K[ot*j+et]||0);return fe/4},Q=(G,re,fe,Se)=>{for(let be=Math.floor((G-fe+c/2)/128);be<=Math.floor((G+fe+c/2)/128);be++)for(let De=Math.floor((re-fe+l/2)/128);De<=Math.floor((re+fe+l/2)/128);De++){let Pe=V.get(F(be,De));if(Pe)for(let Ge of Pe)Se(Ge*q)}},X=(G,re,fe)=>{let Se=Math.cos($[G+4]),be=Math.sin($[G+4]),De=re-$[G],Pe=fe-$[G+1],Ge=Math.abs(De*Se+Pe*be)-$[G+2]/2,He=Math.abs(Pe*Se-De*be)-$[G+3]/2;return Ge>0&&He>0?Math.hypot(Ge,He):Math.max(Ge,He)},te=new Set,z=(G,re,fe)=>{let Se=!1;return Q(G,re,70,be=>{!Se&&!te.has(be)&&X(be,G,re)<fe&&(Se=!0)}),Se},P=G=>{let re=W[G];if(re.y===void 0){let fe=1e9,Se=-1e9;for(let be=re.i;be<re.i+re.n;be++){let De=be*q,Pe=Math.cos($[De+4]),Ge=Math.sin($[De+4]);for(let[He,et]of[[0,0],[1,1],[1,-1],[-1,1],[-1,-1]]){let ot=L($[De]+(Pe*He*$[De+2]-Ge*et*$[De+3])/2,$[De+1]+(Ge*He*$[De+2]+Pe*et*$[De+3])/2);fe=Math.min(fe,ot),Se=Math.max(Se,ot)}}re.mn=fe,re.mx=Se,re.y=Math.max(Ne(fe,Se,.72),Se-1.4)+.25}return re.y},le=new Map;W.forEach((G,re)=>{let fe=G.i*q,Se=Math.hypot($[fe+2],$[fe+3])/2+9;if(!($[fe+7]>2))for(let be=Math.floor(($[fe]-Se)/32);be<=Math.floor(($[fe]+Se)/32);be++)for(let De=Math.floor(($[fe+1]-Se)/32);De<=Math.floor(($[fe+1]+Se)/32);De++){let Pe=F(be+2e3,De+2e3),Ge=le.get(Pe);Ge||le.set(Pe,Ge=[]),Ge.push(re)}});let de=(G,re,fe)=>{let Se=le.get(F(Math.floor(G/32)+2e3,Math.floor(re/32)+2e3));if(Se)for(let be of Se){let De=W[be],Pe=99;for(let et=De.i;et<De.i+De.n;et++)Pe=Math.min(Pe,X(et*q,G,re));if(Pe>7)continue;let Ge=P(be)-.22,He=Math.max(0,Pe-1.3);fe=Math.min(fe,Ge+He*.5),fe<Ge&&(fe+=Math.min(1.2,Ge-fe)*(1-kt(1.2,5.5,Pe)))}return fe},ne=(G,re)=>{let fe=90,Se=0,be=0,De=-1,Pe=Math.floor((G+c/2)/v),Ge=Math.floor((re+l/2)/v);for(let He=Pe-2;He<=Pe+2;He++)for(let et=Ge-2;et<=Ge+2;et++){let ot=w.get(F(He,et));if(ot)for(let Tt of ot){let ct=Tt*6;if(E[ct+4]<2||E[ct+5]>=0)continue;let Rt=E[ct],wt=E[ct+1],Dt=E[ct+2]-Rt,rn=E[ct+3]-wt,gn=je(((G-Rt)*Dt+(re-wt)*rn)/(Dt*Dt+rn*rn||1),0,1),Jn=Math.hypot(G-Rt-Dt*gn,re-wt-rn*gn);Jn<fe&&(fe=Jn,Se=Rt+Dt*gn,be=wt+rn*gn,De=E[ct+4])}}return{d:fe,x:Se,z:be,k:De}},se=i.trail.pts,he=se.map(G=>[d(G[1]),f(G[0])]),Me=0,ye=[0];for(let G=1;G<he.length;G++)ye.push(Me+=Math.hypot(he[G][0]-he[G-1][0],he[G][1]-he[G-1][1]));let we=Math.floor(Me),ze=new Float32Array(we),H=new Float32Array(we);for(let G=0,re=0;G<we;G++){for(;re<ye.length-2&&ye[re+1]<G;)re++;let fe=(G-ye[re])/(ye[re+1]-ye[re]||1);ze[G]=Ne(he[re][0],he[re+1][0],fe),H[G]=Ne(he[re][1],he[re+1][1],fe)}let A=(G,re)=>{let fe=Math.ceil(re*2.5),Se=[],be=0;for(let Pe=-fe;Pe<=fe;Pe++)be+=Se[Pe+fe]=Math.exp(-Pe*Pe/(2*re*re));let De=new Float32Array(we);for(let Pe=0;Pe<we;Pe++){let Ge=0;for(let He=-fe;He<=fe;He++)Ge+=G[((Pe+He)%we+we)%we]*Se[He+fe];De[Pe]=Ge/be}return De},ae=new Uint8Array(we),me=new Float32Array(we);for(let G=0;G<we;G++){let re=k(ze[G],H[G],9);ae[G]=re.k<0?0:re.k}for(let G=0;G<we;){let re=G;for(;re<we&&ae[re]>=2==ae[G]>=2;)re++;if(ae[G]>=2&&re-G<14)for(let fe=G;fe<re;fe++)ae[fe]=1;G=re}for(let G=0;G<we;G++)me[G]=ae[G]===2?1.25:ae[G]===3?8.8:0;let Ee=A(me,7),xe=A(ze,2.2),Xe=A(H,2.2);for(let G=0;G<we;G++){let re=(G+we-1)%we,fe=(G+1)%we,Se=xe[fe]-xe[re],be=Xe[fe]-Xe[re],De=Math.hypot(Se,be)||1;ze[G]=xe[G]-be/De*Ee[G],H[G]=Xe[G]+Se/De*Ee[G]}{let G=A(ze,1.6),re=A(H,1.6);ze.set(G),H.set(re)}for(let G=0;G<we;G++)Q(ze[G],H[G],70,re=>{X(re,ze[G],H[G])<.35&&te.add(re)});let ee=new Map;for(let G=0;G<we;G++){let re=F(Math.floor(ze[G]/8)+2e3,Math.floor(H[G]/8)+2e3),fe=ee.get(re);fe||ee.set(re,fe=[]),fe.push(G)}let Ye=(G,re,fe)=>{let Se=Math.floor(G/8)+2e3,be=Math.floor(re/8)+2e3;for(let De=Se-1;De<=Se+1;De++)for(let Pe=be-1;Pe<=be+1;Pe++)for(let Ge of ee.get(F(De,Pe))||[])if(Math.hypot(ze[Ge]-G,H[Ge]-re)<fe)return!0;return!1};for(let G=0;G<we;G+=2){let re=(G+2)%we;ae[G]<2&&U(ze[G],H[G],ze[re],H[re],0,G)}let Ze=(i.ruisseaux||[]).map(G=>{let re=[];for(let fe=0;fe<G.length;fe+=2)re.push([d(G[fe+1]),f(G[fe])]);return re}),_e=new Map,Ce=[];for(let G of Ze)for(let re=1;re<G.length;re++){let fe=Ce.length/4,[Se,be]=G[re-1],[De,Pe]=G[re];Ce.push(Se,be,De,Pe);for(let Ge=Math.floor((Math.min(Se,De)-6)/v);Ge<=Math.floor((Math.max(Se,De)+6)/v);Ge++)for(let He=Math.floor((Math.min(be,Pe)-6)/v);He<=Math.floor((Math.max(be,Pe)+6)/v);He++){let et=F(Ge+2e3,He+2e3),ot=_e.get(et);ot||_e.set(et,ot=[]),ot.push(fe)}}let ke={d:9,x:0,z:0},Fe=(G,re)=>{ke.d=9;let fe=_e.get(F(Math.floor(G/v)+2e3,Math.floor(re/v)+2e3));if(fe)for(let Se of fe){let be=Se*4,De=Ce[be],Pe=Ce[be+1],Ge=Ce[be+2]-De,He=Ce[be+3]-Pe,et=je(((G-De)*Ge+(re-Pe)*He)/(Ge*Ge+He*He||1),0,1),ot=Math.hypot(G-De-Ge*et,re-Pe-He*et);ot<ke.d&&(ke.d=ot,ke.x=De+Ge*et,ke.z=Pe+He*et)}return ke},Le={},Qe=new Map,ie=(G,re)=>{let fe=Qe.get(F(Math.floor(G/v)+2e3,Math.floor(re/v)+2e3));if(fe)for(let[Se,be,De,Pe,Ge]of fe){let He=De-Se,et=Pe-be,ot=je(((G-Se)*He+(re-be)*et)/(He*He+et*et||1),0,1);if(Math.hypot(G-Se-He*ot,re-be-et*ot)<Ge/2+.5)return!0}return!1},Te=(G,re,fe=!0)=>{let Se=I(G,re);if(!fe)return Se;let be=k(G,re,12),De=be.k<0?0:x[be.k],Pe=be.k>=2?kt(.15,.4,Z(G,re)):0,Ge=Pe*2.9,He=be.k<0?1:kt(De+Ge,De+Ge+2.8,be.d),et=uc(G/5.3,re/5.3,21),ot=et*.34+uc(G/1.7,re/1.7,22)*.11;if(Se=de(G,re,Se),be.k>=0&&He<1){let ct=I(be.x,be.z);Se=Ne(Ne(ct,Se,be.k>=2?.12+.55*kt(De,De+Ge+.1,be.d):.22),Se,He),be.k===0&&(Se-=.07*(1-kt(.2,.9,be.d)))}if(Pe>0&&be.d>De-.2&&be.d<De+1.6){let ct=(.2+.36*(et+.5))*kt(De-.15,De+.5,be.d)*(1-kt(De+.75,De+1.5,be.d));Le.prepare&&Le.prepare(G,re),!ie(G,re)&&!Ye(G,re,1.5)&&(Se+=ct*Pe*(.75+.9*(uc(G/.9,re/.9,23)+.5)*.5))}let Tt=Fe(G,re);if(Tt.d<5&&He>0){let ct=I(Tt.x,Tt.z);Se=Ne(Se,Ne(Math.min(ct,Se+.3)-.62,Se,kt(.7,3.8,Tt.d)),He)}return Se+ot*He*He*(1-.6*Pe)},Ue=(G,re)=>{re=(re%we+we)%we;let fe=re|0;return Ne(G[fe],G[(fe+1)%we],re-fe)},Ve=new Float32Array(we);for(let G=0;G<we;G++)Ve[G]=Te(ze[G],H[G]);let Ie=A(Ve,1.3);return Object.assign(Le,{X:d,Z:f,WX:c,WZ:l,KX:a,KY:h,N:we,px:ze,pz:H,py:Ie,sol:ae,at:Ue,h:Te,lisse:I,vite:L,pente:p,proche:k,ville:Z,autour:Q,dedans:z,ote:te,passe:Ye,F:$,FS:q,BN:Y,GR:W,GI:N,socle:P,rue:ne,ecart:X,entrees:Qe,lines:R,HALF:x,C:v,z0:T,far:null,ruisseaux:Ze,flot:Fe,entree:ie,allees:[]})}var ah=Math.PI/180,Js=i=>new lt(i),e0={matin:[[127,12],"#ffd9b0",2.5,"#a9c2ea",.56,"#c9d4e6",.34,"#f3e2d2","#6f9fd6",1,.66],jour:[[196,27],"#fff0dc",2.5,"#a6c4f0",.6,"#dbe4f0",.36,"#d3e2f0","#4a86cf",.8,.52],soir:[[236,5],"#ffa873",2.5,"#9caee0",.5,"#bdb4d2",.28,"#ffc8a0","#6a86c4",1.2,.84],nuit:[[118,40],"#b9cdff",.085,"#7f97cf",.029,"#98a9cf",.02,"#1b2234","#050a18",.75,1.75]},nt={uSun:{value:new ce(0,1,0)},uSunC:{value:new lt},uSkyC:{value:new lt},uGndC:{value:new lt},uHor:{value:new lt},uZen:{value:new lt},uAir:{value:new rt(1,1)},uTime:{value:0},uWind:{value:new ce(.8,.6,.8)},ex:1,uSoir:{value:0},uNuit:{value:0},uEye:{value:new ce},uOm:{value:null},uOmS:{value:new rt(1,1)},uL0:{value:null},uL1:{value:null},uK0:{value:new ce(1e9,0,1)},uK1:{value:new ce(1e9,0,1)},uLampe:{value:new vt(0,0,-1,0)}},ch=`
uniform vec3 uSun,uSunC,uSkyC,uGndC,uHor,uZen,uEye,uK0,uK1;uniform vec2 uAir,uOmS;uniform vec4 uLampe;uniform sampler2D uOm,uL0,uL1;uniform float uTime,uSoir,uNuit;
vec3 lum(vec3 n,float sh,float ao){return uSunC*max(dot(n,uSun),0.)*sh+mix(uGndC,uSkyC,n.y*.5+.5)*ao;}
/* ombre port\xE9e des montagnes */
float om(vec3 w){return textureLod(uOm,w.xz/uOmS+.5,0.).r;}
/* lumi\xE8res de la nuit : r\xE9verb\xE8res, fen\xEAtres et guirlandes (carte vue de dessus, h : hauteur au-dessus du sol), et la frontale du coureur */
vec3 nui(vec3 w,vec3 n,float h){if(uNuit<.01)return vec3(0.);vec2 a=(w.xz-uK0.xy)*uK0.z,b=(w.xz-uK1.xy)*uK1.z;float i=1.-smoothstep(.42,.49,max(abs(a.x),abs(a.y))),j=1.-smoothstep(.42,.49,max(abs(b.x),abs(b.y)));vec3 c=vec3(0.);if(j>0.)c=textureLod(uL1,b+.5,0.).rgb*j;if(i>0.)c=mix(c,textureLod(uL0,a+.5,0.).rgb,i);c*=c*2.6*exp(-max(h,0.)*.16)*(.62+.38*n.y)*uNuit;
if(uLampe.w>0.){vec3 r=w-uEye;float d=length(r);r/=max(d,.1);float k=smoothstep(.80,.985,dot(r,uLampe.xyz));c+=vec3(1.,.93,.82)*uLampe.w*(k*.85+k*k*k*1.3)*(.25+.75*max(dot(n,-r),0.))/(1.+d*d*.055);}return c;}
/* brume : bleut\xE9e loin, dor\xE9e vers le soleil, plus dense dans la vall\xE9e */
vec3 air(vec3 c,vec3 r){float d=length(r);vec3 v=r/max(d,.01);float f=1.-exp(-pow(d*uAir.x/14500.,1.18));float s=pow(max(dot(v,uSun),0.),5.);vec3 k=mix(mix(uHor,uZen,.22),uHor*1.12,.35+.65*s);return mix(c,k,f*.96);}
#ifdef HDR
vec3 tone(vec3 c){return min(c*uAir.y,vec3(24.));}
#else
vec3 tone(vec3 c){c*=uAir.y;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=clamp(mix(vec3(dot(c,vec3(.25,.6,.15))),c,1.13),0.,1.);return pow(c,vec3(1./2.2));}
#endif
`,Et=ch,lh=i=>{Et=(i?`
#define HDR
`:"")+ch};function hh(i){let[[e,t],n,s,r,o,a,h,c,l,d,f]=e0[i],m=e*ah,b=t*ah;nt.uSun.value.set(Math.sin(m)*Math.cos(b),Math.sin(b),-Math.cos(m)*Math.cos(b)),nt.uSunC.value.copy(Js(n)).multiplyScalar(s),nt.uSkyC.value.copy(Js(r)).multiplyScalar(o),nt.uGndC.value.copy(Js(a)).multiplyScalar(h),nt.uHor.value.copy(Js(c)),nt.uZen.value.copy(Js(l)),nt.uAir.value.set(d,f),nt.ex=f,nt.uSoir.value=i==="soir"?1:0,nt.uNuit.value=i==="nuit"?1:0}function uh(i,e){let t=new xt({side:Vt,depthWrite:!1,depthTest:!0,uniforms:{...nt,Q:{value:e}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform sampler2D Q;${Et}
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
gl_FragColor=vec4(tone(c),1.);}`}),n=new ft(new Xn(1,48,24),t);return n.frustumCulled=!1,n.renderOrder=5,i.add(n),n}function fh(i,e){let t=new ut,n=new Float32Array(e*4);for(let o=0;o<e;o++)n.set([qe(o,1,1),qe(o,2,1),qe(o,3,1),qe(o,4,1)],o*4);t.setAttribute("position",new $e(new Float32Array(e*3),3)),t.setAttribute("a",new $e(n,4));let s=new xt({transparent:!0,depthWrite:!1,uniforms:{...nt,uPix:{value:1}},vertexShader:`attribute vec4 a;uniform float uPix;varying float k;varying vec3 vW;${Et}
void main(){vec3 b=vec3(30.,14.,30.);vec3 w=a.xyz*b;float t=uTime;w+=vec3(sin(t*.7+a.w*40.)*.6+t*.5,-t*(.9+a.w*.7),cos(t*.5+a.w*50.)*.6);
vec3 r=mod(w-uEye,b)-b*.5;r.y+=2.;vec4 q=viewMatrix*vec4(r+uEye,1.);float d=length(r);gl_Position=projectionMatrix*q;gl_PointSize=uPix*(.012+.016*a.w)/max(-q.z,.3);k=smoothstep(1.,2.6,d)*smoothstep(b.x*.5,b.x*.3,d)*.85;vW=r+uEye;}`,fragmentShader:`varying float k;varying vec3 vW;${Et}void main(){float r=length(gl_PointCoord-.5)*2.;float a=(1.-smoothstep(.2,1.,r))*k;if(a<.02)discard;vec3 c=vec3(.9)*(uSkyC*1.3+uSunC*.25+nui(vW,normalize(uEye-vW),1.)*1.6);gl_FragColor=vec4(tone(c),a*.8);}`}),r=new Pn(t,s);return r.frustumCulled=!1,r.renderOrder=9,i.add(r),r}function dh(i,e){let t=new Tn;t.setAttribute("position",new $e(new Float32Array([0,0,-.34,.1,0,.12,-.1,0,.12,.03,0,-.1,.62,0,.02,.07,0,.16,.62,0,.02,1.12,0,.2,.56,0,.2,-.03,0,-.1,-.07,0,.16,-.62,0,.02,-.62,0,.02,-.56,0,.2,-1.12,0,.2,0,0,.1,.11,0,.4,-.11,0,.4]),3)),t.instanceCount=e;let n=new Float32Array(e*4);for(let o=0;o<e;o++)n.set([qe(o,4,1),qe(o,4,2),qe(o,4,3),qe(o,4,4)],o*4);t.setAttribute("a",new Lt(n,4));let s=new xt({side:2,uniforms:{...nt,uC:{value:new ce}},vertexShader:`attribute vec4 a;uniform vec3 uC;varying vec3 vW;${Et}
void main(){float t=uTime*(.10+.07*a.x)*(a.w>.5?1.:-1.)+a.y*40.,R=22.+75.*a.x;vec3 c=uC+vec3((a.y-.5)*190.,26.+44.*a.z,(a.w-.5)*190.);vec3 o=c+vec3(cos(t)*R,sin(t*.7+a.z*9.)*5.,sin(t)*R);float s=a.w>.5?1.:-1.;vec2 d=vec2(-sin(t),cos(t))*s;float plane=smoothstep(-.2,.5,sin(uTime*.23+a.z*30.)),f=sin(uTime*(7.+3.*a.x)+a.y*20.)*(1.-plane);vec3 p=position*(.75+.55*a.x);float w=abs(position.x);p.y+=w*(.16+f*.75)*.8;p.xy=mat2(.93,.36*s,-.36*s,.93)*p.xy;vec3 q=vec3(-d.y*p.x-d.x*p.z,p.y,d.x*p.x-d.y*p.z);vW=o+q;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:`varying vec3 vW;${Et}void main(){vec3 r=vW-cameraPosition;gl_FragColor=vec4(tone(air(vec3(.035,.03,.026)*(uSkyC*1.5+uSunC*.4),r)),1.);}`}),r=new ft(t,s);return r.frustumCulled=!1,i.add(r),{o:r,maj(o){let a=s.uniforms.uC.value;a.distanceTo(o)>260&&a.copy(o)}}}var fc=`uniform vec3 uWind;
/* balancement : lent pour l'arbre entier, vif pour les feuilles */
vec3 vent(vec3 p,vec3 o,float h,float k){float t=uTime,g=.55+.45*sin(t*.31+o.x*.013+o.z*.017);vec2 b=uWind.xy*uWind.z*g*(sin(t*1.1+o.x*.21+o.z*.13)*.5+.7)*h*h*.045;p.xz+=b*k;p+=k*vec3(sin(t*5.3+p.x*3.1+p.y*2.3),sin(t*4.1+p.z*2.9+p.x)*.6,cos(t*4.7+p.z*3.3+p.y*1.7))*.016*uWind.z*g;return p;}`;function ph(i){let e=document.createElement("canvas"),t=e.width=1100,n=e.height=832,s=e.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0,t,n);let r=s.getImageData(0,0,t,n).data;return(o,a,h)=>{let c=je((a/o.WX+.5)*t|0,0,t-1),l=je((h/o.WZ+.5)*n|0,0,n-1),d=(l*t+c)*4,f=r[d],m=r[d+1],b=r[d+2],S=(2*m-f-b)/(f+m+b+1),_=(f+m+b)/3;return{ex:S,L:_,bois:kt(.05,.13,S)*kt(108,74,_),brousse:kt(.03,.12,S)}}}async function mh(i,e,t){let n=t.data,s=n.length,r=q=>t.tex(`feuille_${q}`),o=q=>t.tex(`ecorce_${q}`,!0),a=(q,Y)=>new Y(vs(q).buffer),h={lights:!0,uniforms:()=>({..._n.clone(Oe.lights),...nt})},c=[],l=t.low?26:t.small?38:58,d=t.low?14:26,f=new en;e.add(f);let m=(q,Y,$)=>{let N=a(q.p,Int16Array),W=a(q.q,Int8Array),J=a(q.u,Int16Array),j=q.n,K=new Float32Array(j*3),V=new Float32Array(j*4),Z=new Float32Array(j*2);for(let X=0;X<j;X++){for(let te=0;te<3;te++)K[X*3+te]=N[X*4+te]/32767*Y,V[X*4+te]=W[X*4+te]/127;V[X*4+3]=W[X*4+3]/127,Z[X*2]=J[X*2]/2048*$[0],Z[X*2+1]=J[X*2+1]/2048*$[1]}let Q=new ut;return Q.setAttribute("position",new $e(K,3)),Q.setAttribute("nm",new $e(V,4)),Q.setAttribute("uv",new $e(Z,2)),Q.setIndex(new $e(a(q.i,Uint16Array),1)),Q},b=(q,Y)=>`${Y?"":`#include <common>
`}attribute vec4 nm;varying vec2 v;varying vec4 vN;varying vec3 vW,vT;varying float vH;${Y?"":`
#include <shadowmap_pars_vertex>
`}uniform float uTime;${fc}
void main(){vec3 o=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz,wo=(modelMatrix*vec4(o,1.)).xyz;float s=length(instanceMatrix[1].xyz);vec4 p=instanceMatrix*vec4(position,1.);p.xyz=o+vent(p.xyz-o,wo,max(position.y,0.)*sqrt(s),${q?"1.":".35"});vec4 worldPosition=modelMatrix*p;vW=worldPosition.xyz;vN=vec4(normalize(mat3(instanceMatrix)*nm.xyz),nm.w);v=uv;vT=instanceColor;vH=position.y*s;
${Y?"":`vec3 transformedNormal=normalMatrix*vN.xyz;
#include <shadowmap_vertex>
`}gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,S=q=>`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec2 v;varying vec4 vN;varying vec3 vW,vT;varying float vH;uniform sampler2D map;${Et}
void main(){vec4 t=texture2D(map,v);${q?"float a=clamp((t.a-.45)/max(fwidth(t.a),.05)+.5,0.,1.);if(a<.35)discard;":"float a=1.;"}vec3 r=vW-cameraPosition,e=normalize(r),n=normalize(vN.xyz);vec3 k=t.rgb*${q?"vT*1.25":"mix(vec3(1.),vec3(.8),.3)"};float up=n.y;
{float s=${q?"smoothstep(.34,.92,up*.62+vN.w*.34+(t.g-.12)*1.3)*.92":"smoothstep(.35,.8,up)*.9"};k=mix(k*.8,vec3(.80,.86,.95),s);}
float sh=mix(.09,1.,getShadowMask())*om(vW);vec3 l=lum(n,sh,vN.w);${q?"float tr=pow(max(dot(e,uSun),0.),3.)*.9+.25*max(-dot(n,uSun),0.);l+=uSunC*tr*sh*vN.w*.2;":""}l+=nui(vW,n,vH)*(.4+.6*vN.w);
gl_FragColor=vec4(tone(air(k*l,r)),1.);}`,_=(q,Y)=>new xt({side:2,uniforms:{...nt,map:{value:q}},vertexShader:b(Y,!0),fragmentShader:`#include <packing>
varying vec2 v;uniform sampler2D map;void main(){${Y?"if(texture2D(map,v).a<.4)discard;":""}gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}`});for(let q of n)for(let Y of[0,1]){let $=Y?r(q.leaf):o(q.bark),N=m(Y?q.feuilles:q.bois,q.ext,Y?[1,1]:q.rep),W=new xt({lights:!0,side:Y?2:0,uniforms:{...h.uniforms(),map:{value:$}},vertexShader:b(Y),fragmentShader:S(Y)}),J=new ci(N,W,d);J.instanceColor=new Lt(new Float32Array(d*3),3),J.customDepthMaterial=_($,Y),J.castShadow=J.receiveShadow=!0,J.frustumCulled=!1,J.count=0,J.f=Y,f.add(J),c.push(J)}let u=128,T=t.low?500:t.small?900:1500,M=new Map,y=new ut;y.setAttribute("position",new $e(new Float32Array([-1,0,0,1,0,0,-1,1,0,1,1,0]),3)),y.setIndex([0,1,2,2,1,3]);let C=new xt({side:2,uniforms:{...nt,map:{value:null},uSize:{value:n.map(q=>q.size)},uN:{value:new vt(l,T,1,0)}},vertexShader:`attribute vec4 a,b;uniform float uSize[${s}];uniform vec4 uN;varying vec2 v,q;varying vec3 vW,vT,vR;varying float vA,vH;uniform float uTime;${fc}
void main(){vec3 o=a.xyz+modelMatrix[3].xyz,d=o-cameraPosition;float D=length(d.xz);int k=int(b.w);float s=a.w*uSize[k];vR=normalize(vec3(d.z,0.,-d.x)+1e-5);s*=smoothstep(uN.x*.86,uN.x,D)*(1.-smoothstep(uN.y*.86,uN.y,D));vec3 p=o+vR*position.x*s*.5+vec3(0.,(position.y*1.015-.015)*s,0.);p=vent(p-o,o,position.y*sqrt(a.w),1.)+o;vW=p;float f=fract(a.x*7.3+a.z*3.1);v=vec2((position.x*(f>.5?.496:-.496)+.5+float((k*2+int(f*13.)%2)%4))/4.,1.-(1.-position.y*.996+float(k/2))/4.);q=vec2(position.x,position.y);vT=b.rgb;vA=min(D/400.,1.);vH=position.y*s;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);if(s<.02)gl_Position=vec4(2.);}`,fragmentShader:`varying vec2 v,q;varying vec3 vW,vT,vR;varying float vA,vH;uniform sampler2D map;${Et}void main(){vec4 t=texture2D(map,v);if(t.a<mix(.42,.30,vA))discard;vec3 r=vW-cameraPosition,e=normalize(r),n=normalize(vR*q.x*.95+vec3(0.,(q.y-.45)*1.3+.25,0.)-e*.75);vec3 l=lum(n,mix(.92,.80,vA)*om(vW),.72+.28*q.y);l+=uSunC*pow(max(dot(e,uSun),0.),3.)*.09+nui(vW,n,vH);vec3 k=t.rgb*mix(vec3(1.12),vec3(.80,.86,.92),vA);gl_FragColor=vec4(tone(air(k*l,r)),1.);}`}),I=(q,Y)=>{let $=q*u-i.WX/2,N=Y*u-i.WZ/2,W=[],J=Math.floor(u/5.5),j=u/J;for(let V=0;V<J;V++)for(let Z=0;Z<J;Z++){let Q=q*64+Z,X=Y*64+V,te=$+(Z+qe(Q,X,1))*j,z=N+(V+qe(Q,X,2))*j;if(Math.abs(te)>i.WX/2-9||Math.abs(z)>i.WZ/2-9)continue;let P=t.veg(i,te,z),le=i.ville(te,z),de=qe(Q,X,3),ne=qe(Q,X,4),se=qe(Q,X,5),he=le>.2?.11+.1*P.brousse:Math.max(P.bois*.74,P.brousse*.3,.035);if(de>he)continue;let Me=i.proche(te,z,9),ye,we;if(le>.2){if(ye=se<.13?4+(ne*2|0):se<.62?2:se<.75?3:ne>.5?0:6,we=ye===6?1.6+1.4*ne:ye<2?5+3*ne:7+7*ne,Me.d<i.HALF[Math.max(Me.k,0)]+(Me.k>1?3.6:ye===6?.9:1.5)||i.entree(te,z)||i.dedans(te,z,ye===6?.8:2.6))continue}else{let ae=i.vite(te,z)+i.z0;if(de<P.bois*.74&&se<kt(1900,2450,ae)*.8+.07?(ye=4+(ne*2|0),we=7+11*ne*ne):de<P.bois*.74?(ye=se>.93&&ae>1800?3:se>.86&&ae<1750?2:se>.45?0:1,we=ye===3?7+5*ne:ye===2?7+6*ne:2.6+2.9*ne):P.brousse>.35?(ye=se>.5?6:1,we=1.2+1.5*ne):(ye=7,we=.5+.75*ne),Me.k>=0&&Me.d<i.HALF[Me.k]+(we<1.4?.55+we*.5:.9+we*.12)||i.dedans(te,z,2)||i.flot(te,z).d<1.6)continue}let ze=je(P.L/105,.7,1.3),H=.86+.28*qe(Q,X,7),A=qe(Q,X,8);W.push([te,i.h(te,z)-.06,z,we,...ye===7?[1.25*H,1.1*H,1.55*H]:ye>3&&ye<6?[.64*H,.74*H,.7*H]:[(1.02+.45*A)*H*ze,1.02*H*ze,(.92-.2*A)*H*ze],ye,qe(Q,X,9)*6.28])}let K={P:W,x:$+u/2,z:N+u/2,used:0};if(W.length){W.sort((z,P)=>qe(z[0]*9,z[2]*9,3)-qe(P[0]*9,P[2]*9,3));let V=new Float32Array(W.length*4),Z=new Float32Array(W.length*4),Q=1e9,X=-1e9;W.forEach((z,P)=>{V.set([z[0]-K.x,z[1],z[2]-K.z,z[3]],P*4),Z.set([z[4],z[5],z[6],z[7]],P*4),Q=Math.min(Q,z[1]),X=Math.max(X,z[1]+z[3])});let te=new Tn;te.index=y.index,te.setAttribute("position",y.attributes.position),te.setAttribute("a",new Lt(V,4)),te.setAttribute("b",new Lt(Z,4)),te.instanceCount=W.length,te.boundingSphere=new nn(new ce(0,(Q+X)/2,0),Math.hypot(u*.72,(X-Q)/2)),K.m=new ft(te,C),K.m.position.set(K.x,0,K.z),K.m.updateMatrixWorld(),K.m.matrixAutoUpdate=!1,e.add(K.m)}return K},L={P:[],x:0,z:0,d:0},p=260,g=new Lt(new Float32Array(p*4),4),x=new Lt(new Float32Array(p*4),4);{let q=new Tn;q.index=y.index,q.setAttribute("position",y.attributes.position),q.setAttribute("a",g),q.setAttribute("b",x),q.instanceCount=0,L.m=new ft(q,C),L.m.frustumCulled=!1,e.add(L.m)}let v=q=>{L.P=q.slice(0,p).map(Y=>[Y.x,i.h(Y.x,Y.z)-.06,Y.z,Y.h,.64,.74,.7,4+(qe(Y.x*9,Y.z*9,6)*2|0),qe(Y.x*9,Y.z*9,7)*6.28]),L.P.forEach((Y,$)=>{g.array.set(Y.slice(0,4),$*4),x.array.set(Y.slice(4,8),$*4)}),g.needsUpdate=x.needsUpdate=!0,L.m.geometry.instanceCount=L.P.length,F=null},w=0,F=null,E=new bt,U=new wn,R=new ce(0,1,0),B=new ce,k=new ce;return{meshes:c,RN:l,im:C,jardins:v,get n(){return f.children.reduce((q,Y)=>q+(Y.f?0:Y.count),0)},hiver(q){C.uniforms.map.value=q,c.forEach((Y,$)=>{Y.off=Y.f&&!n[$>>1].name.startsWith("sapin"),Y.visible=!Y.off})},maj(q,Y,$,N=1){w++;let W=performance.now(),J=T*N,j=Math.max(0,Math.floor((q.x-J+i.WX/2)/u)),K=Math.floor((q.x+J+i.WX/2)/u),V=Math.max(0,Math.floor((q.z-J+i.WZ/2)/u)),Z=Math.floor((q.z+J+i.WZ/2)/u),Q=[];for(let te=j;te<=K;te++)for(let z=V;z<=Z;z++){let P=Math.hypot((te+.5)*u-i.WX/2-q.x,(z+.5)*u-i.WZ/2-q.z);P<J+60&&Q.push([P,te,z])}Q.sort((te,z)=>te[0]-z[0]);let X=0;for(let[te,z,P]of Q){let le=z*1e3+P,de=M.get(le);if(!de){if(!$&&performance.now()-W>t.budget){X++;continue}M.set(le,de=I(z,P))}if(de.used=w,de.d=te,de.m){de.m.visible=!0;let ne=te<200?1:je(330/te,.22,1);de.m.geometry.instanceCount=Math.ceil(de.P.length*ne)}}for(let[te,z]of M)z.used!==w&&(z.m&&(z.m.visible=!1),(w-z.used>900||M.size>700)&&(z.m&&(e.remove(z.m),z.m.geometry.dispose()),M.delete(te)));if(C.uniforms.uN.value.y=J,!F||Math.hypot(F.x-q.x,F.z-q.z)>2.5||$){F={x:q.x,z:q.z};let te=Math.round(q.x/64)*64,z=Math.round(q.z/64)*64;f.position.set(te,0,z),f.updateMatrixWorld();let P=[];for(let ne of L.P){let se=Math.hypot(ne[0]-q.x,ne[2]-q.z);se<l+3&&P.push([se,ne])}for(let[ne,se,he]of Q){if(ne>l+95)break;let Me=M.get(se*1e3+he);if(Me)for(let ye of Me.P){let we=Math.hypot(ye[0]-q.x,ye[2]-q.z);we<l+3&&P.push([we,ye])}}P.sort((ne,se)=>ne[0]-se[0]);let le=new Array(s).fill(0),de=l;for(let[ne,se]of P){let he=se[7];if(le[he]>=d){de=Math.min(de,ne);continue}let Me=le[he]++;E.compose(B.set(se[0]-te,se[1],se[2]-z),U.setFromAxisAngle(R,se[8]),k.set(se[3],se[3],se[3]));for(let ye of[0,1]){let we=c[he*2+ye];we.setMatrixAt(Me,E),we.instanceColor.setXYZ(Me,se[4],se[5],se[6])}}c.forEach((ne,se)=>{ne.count=le[se>>1],ne.instanceMatrix.needsUpdate=ne.instanceColor.needsUpdate=!0,ne.visible=!ne.off&&ne.count>0}),C.uniforms.uN.value.x=de}return X}}}function gh(i,e,t){let r=new Float32Array(32768),o=new En(r,128,128,Gs,mn);o.minFilter=o.magFilter=Zt;let a={value:o},h={value:new ce},c=1e9,l=0,d=document.createElement("canvas");d.width=512,d.height=256;let f=d.getContext("2d"),m=1,b=()=>qe(m++,5,9);for(let[C,I,L,p,g]of[[0,30,70,246,.5],[256,17,90,250,.75]]){let x=[];for(let v=0;v<I;v++){let w=b()-.5;x.push([C+128+w*214,(L+(p-L)*b()*b())*(1-2.2*w*w),(b()-.5)*60+w*70,b()])}x.sort((v,w)=>w[1]-v[1]);for(let[v,w,F,E]of x){let U=.9+1*b(),R=105+130*E,B=f.createLinearGradient(0,256,0,256-w);B.addColorStop(0,`rgb(${R*.42|0},${R*.42|0},${R*.42|0})`),B.addColorStop(1,`rgb(${R|0},${R|0},${R|0})`),f.fillStyle=B;let k=je(v+F,C+6,C+250),q=256-w,Y=v+F*.25,$=256-w*.6;if(f.beginPath(),f.moveTo(v-U,256),f.quadraticCurveTo(Y-U*.8,$,k,q),f.quadraticCurveTo(Y+U*.8,$,v+U,256),f.fill(),b()<g){f.fillStyle=`rgb(${R|0},${R|0},${R|0})`;for(let N=0;N<9;N++)f.beginPath(),f.ellipse(k-F*.05*N+(N%2?3:-3),q+N*5,2.6,5,F/200,0,7),f.fill()}}}{let C=f.getImageData(0,0,512,256),I=C.data;for(let g=0;g<I.length;g+=4)I[g+3]||(I[g]=I[g+1]=I[g+2]=120);let L=new Uint8Array(I.buffer.slice(0)),p=new En(L,512,256);p.flipY=!1,p.generateMipmaps=!0,p.minFilter=$t,p.magFilter=Pt,p.anisotropy=4,p.needsUpdate=!0,t.blade=p}let S=new ut,_=[],u=[],T=[];for(let C=0;C<3;C++){let I=C*Math.PI/3,L=Math.cos(I)*.5,p=Math.sin(I)*.5,g=_.length/3;_.push(-L,0,-p,L,0,p,-L,1,-p,L,1,p),u.push(0,1,1,1,0,0,1,0),T.push(g,g+1,g+2,g+2,g+1,g+3)}S.setAttribute("position",new $e(new Float32Array(_),3)),S.setAttribute("uv",new $e(new Float32Array(u),2)),S.setIndex(T);let M=(C,I,L,p)=>{let g=Math.ceil(C*2/I),x=new Tn;x.index=S.index,x.setAttribute("position",S.attributes.position),x.setAttribute("uv",S.attributes.uv),x.instanceCount=g*g;let v=new xt({side:2,lights:!0,uniforms:{..._n.clone(Oe.lights),...nt,map:{value:t.blade},uH:a,uO:h,Q:{value:t.Q},Ph:{value:null},C0:{value:t.E.L[0].t},k0:t.E.L[0].u,uB:t.uB,uG:{value:new vt(g,I,C,p)},uC:{value:new rt},uSz:{value:L},uD:{value:1}},vertexShader:`#include <common>
#include <shadowmap_pars_vertex>
uniform sampler2D uH,Q,Ph,C0;uniform vec3 uO,k0;uniform vec4 uG,uB;uniform vec2 uC;uniform float uSz,uD;varying vec2 v;varying vec3 vK,vW;varying float vY;${Et}${fc}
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
varying vec2 v;varying vec3 vK,vW;varying float vY;uniform sampler2D map;${Et}
void main(){vec4 t=texture2D(map,v);vec3 r=vW-cameraPosition;if(t.a<mix(.40,.16,smoothstep(2.,16.,length(r))))discard;vec3 e=normalize(r);float sh=mix(.24,1.,getShadowMask())*om(vW);vec3 l=lum(normalize(vec3(uSun.x*.35,1.,uSun.z*.35)),sh,.35+.65*vY);l+=uSunC*sh*(.10+pow(max(dot(e,uSun),0.),3.)*.9)*vY+nui(vW,vec3(0.,1.,0.),vY*.4);gl_FragColor=vec4(tone(air(vK*(.18+t.r*1.25)*mix(.55,1.1,vY)*l,r)),1.);}`}),w=new ft(x,v);return w.frustumCulled=!1,w.receiveShadow=!0,e.add(w),{M:w,m:v,step:I}},y=t.low?[M(13,.5,.42,0)]:t.small?[M(15,.29,.34,0),M(44,1.05,.52,13)]:[M(22,.25,.33,0),M(70,.85,.5,19)];return{L:y,maj(C,I,L){let p=C.x+I*18,g=C.z+L*18;if(Math.hypot(p-c,g-l)>20){c=p,l=g;let x=Math.round(p-128/2),v=Math.round(g-128/2),w=128/128,F=new Float32Array(16384*2),E=y.x0!==void 0;for(let U=0;U<128;U++)for(let R=0;R<128;R++){let B=R+x-y.x0,k=U+v-y.z0,q=(U*128+R)*2,Y=(k*128+B)*2,$=E&&B>=0&&k>=0&&B<128&&k<128;F[q]=$?r[Y]:i.h(x+(R+.5)*w,v+(U+.5)*w),F[q+1]=$?r[Y+1]:i.ville(x+(R+.5)*w,v+(U+.5)*w)}r.set(F),y.x0=x,y.z0=v,o.needsUpdate=!0,h.value.set(x,v,0)}for(let x of y)x.m.uniforms.uC.value.set(Math.floor(C.x/x.step),Math.floor(C.z/x.step))}}}function vh(i,e,t){let n=t.low?60:220,s=[0,1,2].map(l=>{let d=new Os(1,3),f=d.attributes.position;for(let m=0;m<f.count;m++){let b=f.getX(m),S=f.getY(m),_=f.getZ(m),u=1;for(let T=0;T<9;T++){let M=qe(T,l,1)*6.28,y=qe(T,l,2)*2-1,C=Math.sqrt(1-y*y),I=b*Math.cos(M)*C+S*y+_*Math.sin(M)*C,L=.62+.3*qe(T,l,3);I*u>L&&(u=L/I)}f.setXYZ(m,b*u*1.2,S*u*.75,_*u)}return d.computeVertexNormals(),d}),r=new xt({lights:!0,uniforms:{..._n.clone(Oe.lights),...nt,Lc:{value:t.sols.c},Ln:{value:t.sols.n}},vertexShader:`#include <common>
#include <shadowmap_pars_vertex>
varying vec3 vW,vN,vL;void main(){vec4 worldPosition=modelMatrix*instanceMatrix*vec4(position,1.);vW=worldPosition.xyz;vN=normalize(mat3(instanceMatrix)*normal);vL=position*length(instanceMatrix[0].xyz)+instanceMatrix[3].xyz*.37;vec3 transformedNormal=normalMatrix*vN;
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,fragmentShader:`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec3 vW,vN,vL;uniform sampler2DArray Lc,Ln;${Et}
void main(){vec3 r=vW-cameraPosition,n=normalize(vN),w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;vec3 p=vL*.7;vec3 k=texture(Lc,vec3(p.zy,2.)).rgb*w.x+texture(Lc,vec3(p.xz,2.)).rgb*w.y+texture(Lc,vec3(p.xy,2.)).rgb*w.z;vec2 q=(texture(Ln,vec3(p.zy,2.)).xy*w.x+texture(Ln,vec3(p.xz,2.)).xy*w.y+texture(Ln,vec3(p.xy,2.)).xy*w.z)*2.-1.;n=normalize(n+vec3(q.x,0.,q.y)*.8);k=mix(k,vec3(.80,.86,.95),smoothstep(.45,.75,n.y));gl_FragColor=vec4(tone(air(k*(lum(n,getShadowMask()*om(vW),.85)+nui(vW,n,.3)),r)),1.);}`}),o=s.map(l=>{let d=new ci(l,r,n);return d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1,d.count=0,e.add(d),d}),a=null,h=new Nt,c=t.low?40:95;return{maj(l){if(a&&Math.hypot(a.x-l.x,a.z-l.z)<14)return;a={x:l.x,z:l.z};let d=[0,0,0],f=3.4,m=Math.round(l.x/64)*64,b=Math.round(l.z/64)*64;for(let S of o)S.position.set(m,0,b),S.updateMatrixWorld();for(let S=Math.floor((l.x-c)/f);S<=(l.x+c)/f;S++)for(let _=Math.floor((l.z-c)/f);_<=(l.z+c)/f;_++){let u=qe(S,_,31);if(u>.1)continue;let T=(S+qe(S,_,32))*f,M=(_+qe(S,_,33))*f;if(Math.hypot(T-l.x,M-l.z)>c)continue;let C=i.pente(T,M);if(i.ville(T,M)>.15||u>.012+kt(.35,.9,C)*.09)continue;let L=qe(S,_,34)*3|0,p=.1+.62*qe(S,_,35)**3*(1+C),g=i.proche(T,M,9);g.k>=0&&g.d<i.HALF[g.k]+p*1.2+.1||d[L]>=n||(h.position.set(T-m,i.h(T,M)+p*.12,M-b),h.rotation.set(qe(S,_,36)*.7,qe(S,_,37)*6.28,qe(S,_,38)*.7),h.scale.setScalar(p),h.updateMatrix(),o[L].setMatrixAt(d[L]++,h.matrix))}o.forEach((S,_)=>{S.count=d[_],S.instanceMatrix.needsUpdate=!0})}}}function xh(i,e){let t=i.getContext();if(!t.getExtension("EXT_color_buffer_float")&&!t.getExtension("EXT_color_buffer_half_float"))return null;let n=e?4:6,s=new Pi(-1,1,1,-1,0,1),r=new ut;r.setAttribute("position",new $e(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let o=new Ti,a=new ft(r);a.frustumCulled=!1,o.add(a);let h={type:ui,format:Jt,minFilter:Pt,magFilter:Pt,depthBuffer:!1,generateMipmaps:!1},c=new tn(4,4,{...h,depthBuffer:!0,samples:e?2:4}),l=!e;l&&(c.depthTexture=new Ci(4,4,Ln));let d=Array.from({length:n},()=>new tn(2,2,h)),f=Array.from({length:n-1},()=>new tn(2,2,h)),m=l?new tn(2,2,{format:fi,depthBuffer:!1}):null,b="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",S=(L,p)=>new xt({uniforms:L,vertexShader:b,fragmentShader:"varying vec2 v;"+p,depthTest:!1,depthWrite:!1,toneMapped:!1}),_=()=>({value:null}),u=()=>({value:new rt}),T=S({T:_(),p:u(),k:{value:0}},"uniform sampler2D T;uniform vec2 p;uniform float k;vec3 s(vec2 o){vec3 c=min(texture2D(T,v+o*p).rgb,vec3(24.));return k>.5?c/(1.+max(c.r,max(c.g,c.b))*.25):c;}void main(){vec3 c=s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.));gl_FragColor=vec4(c*.125+(s(vec2(0.))*.25+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,-2.))+s(vec2(0.,2.)))*.0625),1.);}"),M=S({T:_(),S:_(),p:u(),k:{value:.5}},"uniform sampler2D T,S;uniform vec2 p;uniform float k;void main(){vec3 c=texture2D(T,v).rgb*4.;for(int i=0;i<4;i++){vec2 o=i==0?vec2(1.,0.):i==1?vec2(-1.,0.):i==2?vec2(0.,1.):vec2(0.,-1.);c+=texture2D(T,v+o*p).rgb*2.+texture2D(T,v+(o+o.yx*vec2(1.,-1.))*p).rgb;}gl_FragColor=vec4(texture2D(S,v).rgb+c/16.*k,1.);}"),y=l?S({Z:_(),I:{value:new bt},q:{value:new vt}},`uniform sampler2D Z;uniform vec4 q;/* demi-champs, proche, loin */float z(vec2 u){float d=texture2D(Z,u).r*2.-1.;return 2.*q.z*q.w/(q.w+q.z-d*(q.w-q.z));}vec3 P(vec2 u){float d=z(u);return vec3((u*2.-1.)*q.xy*d,-d);}
void main(){float d=z(v);if(d>90.){gl_FragColor=vec4(1.);return;}vec3 p=P(v);vec2 e=1./vec2(textureSize(Z,0));vec3 a=P(v+vec2(e.x,0.))-p,a2=p-P(v-vec2(e.x,0.)),b=P(v+vec2(0.,e.y))-p,b2=p-P(v-vec2(0.,e.y));if(abs(a2.z)<abs(a.z))a=a2;if(abs(b2.z)<abs(b.z))b=b2;vec3 n=normalize(cross(a,b));float R=mix(.35,1.5,smoothstep(2.,30.,d)),s=0.,g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;for(int i=0;i<10;i++){float f=(float(i)+.6)/10.,t=float(i)*2.39996+g;vec2 o=vec2(cos(t),sin(t))*sqrt(f)*R/d/q.xy*.5;o=clamp(o,-.16,.16);vec3 w=P(v+o)-p;float l=length(w);s+=max(dot(w,n)/max(l,.001)-.12,0.)*smoothstep(R*1.8,R*.5,l);}float k=1.-s/10.*1.9;gl_FragColor=vec4(mix(clamp(k,0.,1.),1.,smoothstep(45.,90.,d)));}`):null,C=S({T:_(),B:_(),O:_(),p:u(),k:{value:.05},a:{value:l?1:0},uTime:nt.uTime,n:nt.uNuit},`uniform sampler2D T,B,O;uniform vec2 p;uniform float k,a,uTime,n;float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233))+uTime*3.7)*43758.5453);}
void main(){vec3 c=texture2D(T,v).rgb;if(a>.5){float o=(texture2D(O,v+p*vec2(.5,1.)).r+texture2D(O,v+p*vec2(-1.,.5)).r+texture2D(O,v+p*vec2(-.5,-1.)).r+texture2D(O,v+p*vec2(1.,-.5)).r)*.25;c*=mix(o,1.,smoothstep(.8,3.,max(c.r,c.g)));}c=mix(c,texture2D(B,v).rgb*.34,k);
vec2 q=v-.5;c*=1.-dot(q,q)*mix(.34,.55,n);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=clamp(mix(vec3(dot(c,vec3(.25,.6,.15))),c,1.11),0.,1.);c=pow(c,vec3(1./2.2));c+=(h(gl_FragCoord.xy)-.5)*mix(.012,.022,n);gl_FragColor=vec4(c,1.);}`),I=(L,p)=>{a.material=L,i.setRenderTarget(p),i.render(o,s)};return{taille(L,p){c.setSize(L,p);let g=L,x=p;d.forEach((v,w)=>{g=Math.max(2,g>>1),x=Math.max(2,x>>1),v.setSize(g,x),w<n-1&&f[w].setSize(g,x)}),m&&m.setSize(Math.max(2,L>>1),Math.max(2,p>>1))},rendre(L,p){i.setRenderTarget(c),i.clear(),i.render(L,p);let g=i.shadowMap.autoUpdate;if(i.shadowMap.autoUpdate=!1,l){y.uniforms.Z.value=c.depthTexture;let v=Math.tan(p.fov*Math.PI/360);y.uniforms.q.value.set(v*p.aspect,v,p.near,p.far),I(y,m),C.uniforms.O.value=m.texture,C.uniforms.p.value.set(1/m.width,1/m.height)}let x=c;d.forEach((v,w)=>{T.uniforms.T.value=x.texture,T.uniforms.p.value.set(1/x.width,1/x.height),T.uniforms.k.value=w?0:1,I(T,v),x=v});for(let v=n-2;v>=0;v--)M.uniforms.T.value=x.texture,M.uniforms.S.value=d[v].texture,M.uniforms.p.value.set(1/x.width,1/x.height),M.uniforms.k.value=.85,I(M,f[v]),x=f[v];C.uniforms.T.value=c.texture,C.uniforms.B.value=x.texture,C.uniforms.k.value=nt.uNuit.value>.5?.17:nt.uSoir.value>.5?.1:.055,I(C,null),i.shadowMap.autoUpdate=g},fermer(){for(let L of[c,...d,...f,m])L&&L.dispose();c.depthTexture&&c.depthTexture.dispose();for(let L of[T,M,y,C])L&&L.dispose();r.dispose()}}}var $o=i=>[parseInt(i.slice(0,2),16),parseInt(i.slice(2,4),16),parseInt(i.slice(4,6),16)],ki=i=>i.split(" ").map($o),_h=ki("8d5140 9a5f4a 7b4c3e a9775f b3937a 94654f"),zi=ki("e9e6de d3d6d5 aab4b8 78878e 4e5b63 ddd2bd 8d9788 b9ac93 57665c c9c3b4"),yh=ki("dcd2bf e8e2d5 cbbba1 b3a794 d9d6cf"),dc=ki("9e968a 8d867d b4a998 a29a92"),t0=ki("80553a 634530 9a6d47 4c3a2e"),n0=ki("403e3c 4d4844 57504a 34363a 5e5650"),i0=ki("7a1f1c 1f3040 22372c 5b3a22 2b2b2d 8a5a2a"),Zo=$o("efede8"),s0=$o("26282b"),r0=$o("4a3b30"),Ks=[[1,.7,.36],[1,.07,.04],[.08,1,.16],[.08,.22,1],[1,.52,.06],[.72,.86,1],[1,.14,.55]],Mh=[[0],[0],[0],[1,2,3,4,6],[1,2,3,4],[1,5],[3,5],[1,2],[5]];function bh(i){let{F:e,FS:t,GR:n}=i,s=new Map,r=(h,c)=>{let l=s.get(h);if(l)return l;let d=n[h],f=N=>qe(h,N,77),m=(N,W)=>N[f(W)*N.length|0],b=i.socle(h),S=d.i*t,_=e[S+7]===2,u=f(1),T=d.et>1?2:1,M=_?"garage":T===1?u<.42?"ranch":u<.7?"cottage":u<.86?"moderne":"tradition":u<.34?"tradition":u<.58?"cottage":u<.72?"tudor":"moderne",y={ranch:()=>({pente:.3+.1*f(2),croupe:f(3)<.5,deb:.75,m:2,c:m(_h,4),m2:0,mp:f(5)<.5?13:1,cp:m(zi,6),cad:Zo,fen:[1.7,1.25,1],cor:2}),cottage:()=>({pente:.62+.22*f(2),croupe:!1,deb:.6,m:f(5)<.3?13:1,c:m(zi,4),m2:3,h2:1.05,c2:m(dc,7),mp:13,cp:m(zi,6),cad:Zo,fen:[1.05,1.45,2],cor:3}),tradition:()=>({pente:.52+.2*f(2),croupe:f(3)<.35,deb:.45,m:f(5)<.55?2:1,c:null,m2:0,mp:1,cp:m(zi,6),cad:Zo,fen:[1.05,1.5,3],vol:f(8)<.7,cor:1}),tudor:()=>({pente:.95+.25*f(2),croupe:!1,deb:.4,m:f(5)<.5?2:4,c:null,m2:3,h2:2.75,c2:m(dc,7),mp:4,cp:m(yh,6),cad:r0,fen:[1.1,1.4,4],cor:1,pans:!0}),moderne:()=>({pente:.14+.16*f(2),croupe:f(3)<.25,deb:1,m:f(5)<.5?4:13,c:null,m2:3,h2:f(9)<.6?2.75:1.05,c2:m(dc,7),mp:7,cp:m(t0,6),cad:s0,fen:[2.3,1.75,5],cor:4}),garage:()=>({pente:.42,croupe:!1,deb:.35,m:1,c:m(zi,4),m2:0,mp:1,cp:m(zi,4),cad:Zo,fen:[.9,.9,1],cor:0})}[M]();y.c||(y.c=y.m===2?m(_h,4):y.m===4?m(yh,4):m(zi,4)),y.toit=m(n0,10),y.porte=m(i0,11),l={id:h,st:M,S:y,y0:b,g:d,x:e[S],z:e[S+1],r:f,V:[],lampes:[],allees:[],sapins:[],src:[]},c||s.set(h,l);let C=e[S+4],I=[];for(let N=d.i;N<d.i+d.n;N++){let W=N*t,J=((e[W+4]-C)%Math.PI+Math.PI)%Math.PI,j=Math.abs(J-Math.PI/2)<.06,K=j||J<.06||J>Math.PI-.06;I.push({b:W,x:e[W],z:e[W+1],hu:(j?e[W+3]:e[W+2])/2,hv:(j?e[W+2]:e[W+3])/2,a:K?C:e[W+4],eq:K})}let L=Math.cos(C),p=Math.sin(C),g=I[0];for(let N of I){let W=N.x-g.x,J=N.z-g.z;N.u=W*L+J*p,N.v=J*L-W*p}let x=(N,W,J,j)=>{let K=N.a+(W?Math.PI/2:0),V=W?N.hv:N.hu,Z=W?N.hu:N.hv;return{b:N.b,x:N.x,z:N.z,a:K,hl:V,hw:Z,y1:2.75,rise:y.pente*Z,hip:0,rv:0,ext:[0,0],...j}},v=T===2&&(M==="cottage"||M==="tudor"||M==="tradition"&&f(33)<.45);v&&(y.pente=Math.max(y.pente,.78+.2*f(2)),y.croupe=!1,l.demi=!0);let w=T===2?v?3.55:5.45:2.8,F=g.hu>=g.hv?0:1,E=x(g,F,0,{y1:_?2.5:w});E.rise=Math.min(E.rise,M==="moderne"?1.7:v?5.6:4.6),E.pt=E.rise/E.hw,y.croupe&&E.hl>E.hw+.8&&(E.hip=E.hw),M==="moderne"&&!y.croupe&&(E.rv=f(12)<.5?.45:-.45),E.hl<E.hw*1.12&&y.croupe&&(E.hip=Math.min(E.hw,E.hl-.2)),l.V.push(E);for(let N of I.slice(1)){if(i.ote.has(N.b))continue;let W={y1:T===2&&!v&&f(20+N.b)<.5&&N.hu*N.hv>9?5.3:_?2.4:2.7},J=N.hu>=N.hv?0:1,j=null;if(N.eq){let K=Math.abs(N.u-g.u)-g.hu-N.hu,V=Math.abs(N.v-g.v)-g.hv-N.hv,Z=K>V?0:1,Q=Math.sign(Z?N.v-g.v:N.u-g.u),X=2*(Z?N.hv:N.hu),te=2*(Z?N.hu:N.hv);if(Math.max(K,V)>-2.5)if(X<3.2&&te>X*1.4){j=x(N,1-Z,0,{y1:W.y1}),j.y1=Math.min(W.y1,E.y1)-.25,j.rise=Math.min(.9,X*.28);let z=Z?[-p*Q,L*Q]:[L*Q,p*Q],P=[-Math.sin(j.a),Math.cos(j.a)];j.rv=z[0]*P[0]+z[1]*P[1]>0?-1:1,j.y1-=j.rise*.6}else{j=x(N,Z,0,W);let z=Z!==F;j.rise=y.pente*j.hw,j.y1+j.rise>E.y1+E.rise-.12&&(j.rise=Math.max(.5,E.y1+E.rise-.12-j.y1));let P=z?je((j.y1+j.rise-E.y1)/Math.max(E.pt,.1),0,E.hw)+.15:.1;P=Math.max(P,Math.max(K,V)+.1);let le=Z?[-p*Q,L*Q]:[L*Q,p*Q],de=[Math.cos(j.a),Math.sin(j.a)],ne=le[0]*de[0]+le[1]*de[1]>0?0:1;j.ext[ne]=1,j.hl+=P/2,j.x-=le[0]*P/2,j.z-=le[1]*P/2,y.croupe&&j.hl*2-P>j.hw*1.2&&(j.hip2=ne?0:1)}}j||(j=x(N,J,0,W),j.rise=Math.min(j.rise,3.2)),l.V.push(j)}for(let N of l.V)N.c=Math.cos(N.a),N.s=Math.sin(N.a);if(l.haut=Math.max(...l.V.map(N=>N.y1+N.rise)),c)return l;let U=i.rue(l.x,l.z);if(l.rue=U,U.d<88){let N=Math.hypot(U.x-l.x,U.z-l.z)||1;l.f=[(U.x-l.x)/N,(U.z-l.z)/N]}else l.f=[0,1];l.murs=[],l.V.forEach((N,W)=>{let J=[-N.s,N.c],j=[N.c,N.s];for(let K=0;K<4;K++){let V=K===0?J:K===1?[-J[0],-J[1]]:K===2?j:[-j[0],-j[1]],Z=K<2?N.hl:N.hw,Q=K<2?N.hw:N.hl,X=[N.x+V[0]*Q,N.z+V[1]*Q],te=[V[1],-V[0]],z=Math.max(4,Math.ceil(Z*2/.3)),P=[],le=null;for(let de=0;de<=z;de++){let ne=-Z+2*Z*de/z,se=de===0?.06:de===z?-.06:0,he=X[0]+te[0]*(ne+se)+V[0]*.2,Me=X[1]+te[1]*(ne+se)+V[1]*.2,ye=!0;for(let we of l.V)if(we!==N){let ze=(he-we.x)*we.c+(Me-we.z)*we.s,H=(Me-we.z)*we.c-(he-we.x)*we.s;if(Math.abs(ze)<we.hl&&Math.abs(H)<we.hw){ye=!1;break}}if(ye&&le===null&&(le=ne),(!ye||de===z)&&le!==null){let we=ye?ne:ne-2*Z/z;we-le>.5&&P.push([le,we]),le=null}}l.murs.push({v:N,vi:W,k:K,n:V,O:X,D:te,half:Z,I:P,fr:V[0]*l.f[0]+V[1]*l.f[1]})}});let R=l.murs.filter(N=>N.fr>.7).flatMap(N=>N.I.map(W=>({m:N,a:W[0],b:W[1],l:W[1]-W[0],d:(N.O[0]-l.x)*l.f[0]+(N.O[1]-l.z)*l.f[1]}))),B=!_&&(()=>{let N=!1;return i.autour(l.x,l.z,40,W=>{e[W+7]===2&&Math.hypot(e[W]-l.x,e[W+1]-l.z)<27&&(N=!0)}),N})(),k=null;if(_){let W=(R.length?R:l.murs.flatMap(J=>J.I.map(j=>({m:J,a:j[0],b:j[1],l:j[1]-j[0],d:0})))).filter(J=>J.l>2.9).sort((J,j)=>j.m.fr-J.m.fr)[0];W&&(k={m:W.m,x:(W.a+W.b)/2,w:W.l>5.6?4.9:2.5})}else if(!B&&U.d<60){let N=R.filter(W=>W.l>5.6&&W.l<9.5&&W.m.vi>0).sort((W,J)=>J.d-W.d)[0];if(N)k={m:N.m,x:(N.a+N.b)/2,w:4.9};else{let W=R.filter(J=>J.l>12.5).sort((J,j)=>j.l-J.l)[0];W&&(k={m:W.m,x:f(13)<.5?W.a+3.3:W.b-3.3,w:4.9})}}if(k&&(l.gar=k),!_){let N=R.map(W=>{let{a:J,b:j}=W;return k&&k.m===W.m&&k.x>J&&k.x<j&&(k.x-J<j-k.x?J=k.x+k.w/2+.3:j=k.x-k.w/2-.3),{m:W.m,a:J,b:j,l:j-J,d:W.d}}).filter(W=>W.l>1.8).sort((W,J)=>Math.min(J.l,7)-Math.min(W.l,7)+(J.d-W.d)*.15)[0];N&&(l.por={m:N.m,x:N.l>5?Ne(N.a+1.3,N.b-1.3,f(14)<.5?.5:f(15)<.5?.28:.72):(N.a+N.b)/2,w:M==="moderne"||f(16)<.25?1.5:1})}let q=(N,W)=>[N.m.O[0]+N.m.D[0]*N.x+N.m.n[0]*W,N.m.O[1]+N.m.D[1]*N.x+N.m.n[1]*W],Y=(N,W,J)=>{let j=[...N,...W,J];l.allees.push(j),i.allees.push(j);for(let K=Math.floor(Math.min(N[0],W[0])/32-.1);K<=Math.floor(Math.max(N[0],W[0])/32+.1);K++)for(let V=Math.floor(Math.min(N[1],W[1])/32-.1);V<=Math.floor(Math.max(N[1],W[1])/32+.1);V++){let Z=(K+2e3)*4096+V+2e3,Q=i.entrees.get(Z);Q||i.entrees.set(Z,Q=[]),Q.push(j)}};if(k){let N=q(k,.1),W=i.rue(N[0],N[1]);if(W.d<45){let J=k.m.n,j=(W.x-N[0])*J[0]+(W.z-N[1])*J[1];j>2?Y(N,j>W.d*.75?[N[0]+J[0]*j,N[1]+J[1]*j]:[W.x,W.z],k.w>3?5.4:3.1):Y(N,[W.x,W.z],3.1)}}if(l.por){let N=q(l.por,1.4),W=i.rue(N[0],N[1]);W.d<40&&Y(N,[W.x,W.z],1.25)}let $=_||f(30)<.1?0:f(30)<.42?1:f(30)<.78?2:3;if(l.noel=$,l.lux=Mh[f(31)*Mh.length|0],l.clig=f(32)<.22,!_&&U.d<60)for(let N=0;N<5&&l.sapins.length<($>2?2:1);N++){if(f(40+N)>($>1?.8:.28))continue;let W=Ne(4.5,Math.max(5,U.d-11),f(45+N)),J=(f(50+N)-.5)*15,j=l.x+l.f[0]*(W+g.hv)-l.f[1]*J,K=l.z+l.f[1]*(W+g.hv)+l.f[0]*J;i.dedans(j,K,2.4)||i.entree(j,K)||i.rue(j,K).d<8.3||i.passe(j,K,2.2)||l.sapins.push({x:j,z:K,h:3+3.4*f(55+N),lux:f(60+N)<.5?[0]:l.lux})}return l},o=new Set,a=(h,c,l,d)=>{for(let f=Math.floor(h/64);f<=Math.floor(l/64);f++)for(let m=Math.floor(c/64);m<=Math.floor(d/64);m++){let b=f*8192+m;o.has(b)||(o.add(b),i.autour(f*64+32,m*64+32,46,S=>{if(e[S+7]===0||e[S+7]===2){let _=i.GI[S/t];n[_].i*t===S&&!i.ote.has(S)&&r(_)}}))}};return i.prepare=(h,c)=>{let l=Math.floor(h/64)*8192+Math.floor(c/64);o.has(l)||a(h-46,c-46,h+46,c+46)},{plan:h=>r(h),leger:h=>r(h,!0),zone:a,cache:s}}var Sh=[236,234,229],sn=[232,238,247],Hi=[168,163,154],Jo=[30,31,33],wh=[30,58,30],Vi=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.m=[],this.i=[]}q(e,t,n,s,r,o=0,a=1){let h=this.p.length/3;for(let c=0;c<e.length;c++)this.p.push(e[c][0],e[c][1],e[c][2]),this.n.push(t[0]*127,t[1]*127,t[2]*127,0),this.u.push(n[c][0],n[c][1]),this.c.push(s[0],s[1],s[2],255*(typeof a=="number"?a:a[c])),this.m.push(r,o*255,0,0);for(let c=1;c<e.length-1;c++)this.i.push(h,h+c,h+c+1)}b(e,t,n,s,r,o,a,h,c,l=0,d=1,f=63){let m=(C,I,L)=>e(C,I,L),b=e.D,S=e.n,_=[S[0],0,S[1]],u=[b[0],0,b[1]],T=n-t,M=r-s,y=a-o;f&1&&this.q([m(t,s,a),m(n,s,a),m(n,r,a),m(t,r,a)],_,[[t,s],[n,s],[n,r],[t,r]],h,c,l,d),f&2&&this.q([m(n,s,a),m(n,s,o),m(n,r,o),m(n,r,a)],u,[[0,s],[y,s],[y,r],[0,r]],h,c,l,d),f&4&&this.q([m(t,s,o),m(t,s,a),m(t,r,a),m(t,r,o)],[-u[0],0,-u[2]],[[0,s],[y,s],[y,r],[0,r]],h,c,l,d),f&8&&this.q([m(t,r,a),m(n,r,a),m(n,r,o),m(t,r,o)],[0,1,0],[[t,0],[n,0],[n,y],[t,y]],h,c,l,d),f&16&&this.q([m(t,s,o),m(n,s,o),m(n,s,a),m(t,s,a)],[0,-1,0],[[t,0],[n,0],[n,y],[t,y]],h,c,l,d*.7),f&32&&this.q([m(n,s,o),m(t,s,o),m(t,r,o),m(n,r,o)],[-_[0],0,-_[2]],[[0,s],[T,s],[T,r],[0,r]],h,c,l,d)}t(e,t,n,s,r,o,a,h=0,c=!0){let l=this.p.length/3,d=s.length;for(let f=0;f<=r;f++){let m=f/r*6.28318,b=Math.cos(m),S=Math.sin(m);for(let _=0;_<d;_++){let[u,T]=s[_],[M,y]=s[Math.max(0,_-1)],[C,I]=s[Math.min(d-1,_+1)],L=Math.hypot(C-M,I-y)||1,p=(I-y)/L,g=-(C-M)/L;if(this.p.push(e+b*u,t+T,n+S*u),this.n.push(b*p*127,g*127,S*p*127,0),this.u.push(m*.3,T),this.c.push(o[0],o[1],o[2],255),this.m.push(a,h*255,0,0),f&&_){let x=l+(f-1)*d+_,v=x+d;this.i.push(x-1,x,v,x-1,v,v-1)}}}}},Eh=(i,e)=>{let t=i.O,n=(s,r,o)=>[t[0]-e.x+i.D[0]*s+i.n[0]*o,r,t[1]-e.z+i.D[1]*s+i.n[1]*o];return n.D=i.D,n.n=i.n,n};function Th(i,e){e.lampes=[];let t=new Vi,n=e.S,s=e.r,r=[],o=0,a=(p,g)=>i.h(p,g)-e.y0,h=0,c=()=>qe(e.id,h++,91),l=(p,g,x=1,v=c())=>r.push(p[0],p[1],p[2],g,x,v),d=p=>e.lux[(p%e.lux.length+e.lux.length)%e.lux.length],f=(p,g,x,v,w,F={})=>{let E=n.cad,U=F.e||.1,R=-.1,B=x-g,k=w-v,q=c(),Y=(g+x)/2,$=[je(B/6,0,1)*255,je(k/4,0,1)*255,(F.sapin?1:0)*128+(F.rez?64:0)+20];t.q([p(g,v,R),p(x,v,R),p(x,w,R),p(g,w,R)],[p.n[0],0,p.n[1]],[[g-Y,0],[x-Y,0],[x-Y,k],[g-Y,k]],$,6,q),t.b(p,g,x,w,w,R,0,E,0,0,.55,16),t.b(p,g,x,v,v,R,0,E,0,0,.9,8),t.q([p(g,v,0),p(g,v,R),p(g,w,R),p(g,w,0)],[p.D[0],0,p.D[1]],[[0,v],[.1,v],[.1,w],[0,w]],E,0,0,.7),t.q([p(x,v,R),p(x,v,0),p(x,w,0),p(x,w,R)],[-p.D[0],0,-p.D[1]],[[0,v],[.1,v],[.1,w],[0,w]],E,0,0,.7);let N=.045;t.b(p,g-U,g,v-U,w+U,0,N,E,0,0,1,7),t.b(p,x,x+U,v-U,w+U,0,N,E,0,0,1,7),t.b(p,g,x,w,w+U,0,N,E,0,0,1,25),t.b(p,g-U-.04,x+U+.04,v-.08,v,0,.09,E,0,0,1,31),t.b(p,g-U,x+U,v,v+.055,-.08,.085,sn,9,0,1,15);let W=.035,J=V=>t.b(p,V-W/2,V+W/2,v,w,R,R+.025,E,0,0,.95,7),j=V=>t.b(p,g,x,V-W/2,V+W/2,R,R+.025,E,0,0,.95,9),K=F.g||n.fen[2];if(t.b(p,g,g+.05,v,w,R,R+.04,E,0,0,.9,3),t.b(p,x-.05,x,v,w,R,R+.04,E,0,0,.9,5),j(w-.025),j(v+.025),K===1)B>1.3&&(J(Ne(g,x,.27)),J(Ne(g,x,.73)));else if(K===2)j(Ne(v,w,.5)),J(Y),B>1.3&&(J(Ne(g,x,.25)),J(Ne(g,x,.75)));else if(K===3)j(Ne(v,w,.5)),j(Ne(v,w,.25)),j(Ne(v,w,.75)),J(Ne(g,x,.333)),J(Ne(g,x,.667));else if(K===4){j(Ne(v,w,.68));for(let V=1;V<Math.round(B/.42);V++)J(Ne(g,x,V/Math.round(B/.42)))}else B>1.6&&J(Ne(g,x,B>2.4?.33:.5)),B>2.4&&J(Ne(g,x,.67)),k>1.9&&j(w-.5);if(n.vol&&F.vol!==!1&&B<1.4)for(let V of[-1,1]){let Z=V<0?g-U-.42:x+U+.02;t.b(p,Z,Z+.4,v-.04,w+.04,0,.05,n.porte,13,0,1,15)}if(e.noel>1&&F.rez&&F.fr>.6){let V=e.lux.length===1?e.lux[0]:0;if(s(70)<.45){let Z=Math.round((B+k)*2/.16);for(let Q=0;Q<Z;Q++){let X=Q/Z*(B+k)*2,te,z;X<B?(te=g+X,z=w+U):(X-=B)<k?(te=x+U,z=w-X):(X-=k)<B?(te=x-X,z=v-.02):(X-=B,te=g-U,z=v+X),l(p(te,z,.08),e.lux.length>1?d(Q):V,.6)}}else s(71)<.5&&m(p,Y,Ne(v,w,.62),.02,.27)}},m=(p,g,x,v,w)=>{for(let E=0;E<14;E++){let U=E/14*6.2832,R=(E+1)/14*6.2832,B=(k,q,Y)=>p(g+Math.cos(k)*w*q,x+Math.sin(k)*w*q,v+Y);for(let[k,q,Y,$,N]of[[1.22,.01,1,.11,1],[1,.11,.72,.01,-1]]){let W=Math.cos((U+R)/2)*N,J=Math.sin((U+R)/2)*N,j=[(p.D[0]*W+p.n[0])*.7,J*.7,(p.D[1]*W+p.n[1])*.7];t.q([B(U,k,q),B(R,k,q),B(R,Y,$),B(U,Y,$)],j,[[U*w,0],[R*w,0],[R*w,.14],[U*w,.14]],wh,12)}E%2===0&&l(B(U,1,.13),0,.5)}for(let E of[-1,1])t.q([p(g,x-w*.95,v+.13),p(g+E*.13,x-w*.95-.07,v+.13),p(g+E*.13,x-w*.95+.09,v+.13)].sort(()=>0),[p.n[0],0,p.n[1]],[[0,0],[1,0],[1,1]],[170,18,20],0)};for(let p of e.murs){let g=p.v,x=n,v=Eh(p,e),w=p.k>1,F=p.k===0?1:-1,E=g.y1+(!w&&g.rv===F?g.rise:0),U=w&&!(g.hip||g.hip2===(p.k===2?1:0)&&g.hip2!==void 0),R=g.rv*g.hw,B=p.k===2?-R:R,k=0;for(let z=0;z<=4;z++){let P=Ne(-p.half,p.half,z/4);k=Math.min(k,a(p.O[0]+p.D[0]*P,p.O[1]+p.D[1]*P))}if(!p.I.length)continue;let q=k<-2.25,Y=[],$=E>4.9?2:1,[N,W,J]=n.fen,j=p.fr>.7;for(let[z,P]of p.I){let le=[];if(e.gar&&e.gar.m===p&&e.gar.x>z&&e.gar.x<P){let he=e.gar;Y.push({x0:he.x-he.w/2,x1:he.x+he.w/2,a:-.12,b:2.12,t:"garage"}),le.push([he.x-he.w/2-.4,he.x+he.w/2+.4])}if(e.por&&e.por.m===p&&e.por.x>z&&e.por.x<P){let he=e.por;Y.push({x0:he.x-he.w/2,x1:he.x+he.w/2,a:0,b:2.1,t:"porte"}),le.push([he.x-he.w/2-.7,he.x+he.w/2+.7])}if(e.st==="garage"&&!j){P-z>3&&s(17)<.6&&Y.push({x0:(z+P)/2-.45,x1:(z+P)/2+.45,a:1.1,b:1.9,t:"f",rez:!0});continue}if(e.st==="garage")continue;let de=j?N+1.9:N+2.6,ne=Math.floor((P-z-.5)/de),se=P-z;for(let he=q?-1:0;he<$;he++){let Me=he<1?le:[],ye=Math.max(ne,se>1.9?1:0);for(let we=0;we<ye;we++){let ze=z+se*(we+.5)/ye,H=j&&he===0&&se>5.5&&we===(s(18)*ye|0)&&n.fen[2]!==5,A=Math.min(H?Math.max(2.3,N):he===0||n.fen[2]===5?N:Math.min(N,1.25),se-.8),ae=H?1.55:he<1||n.fen[2]!==5?W:1.3;if(!j&&c()<.28)continue;if(!j&&c()<.3&&(A=Math.min(A,.8),ae=.8),Me.some(Ee=>ze+A/2>Ee[0]&&ze-A/2<Ee[1])){let Ee=Me.find(ee=>ze+A/2>ee[0]&&ze-A/2<ee[1]),xe=Ee[0]-z,Xe=P-Ee[1];continue}if(A<.5)continue;let me=he*2.78+2.15;me+.25>E&&!U||Y.push({x0:ze-A/2,x1:ze+A/2,a:Math.max(me-ae,he*2.78+.28),b:me,t:"f",rez:he===0,fr:p.fr,g:H&&n.fen[2]<4?5:0,sapin:H&&he===0&&s(19)<.75&&e.noel>0})}}}let K=[-p.half,p.half],V=q?-2.75:-.06,Z=[k-.4,E,V];n.m2&&e.st!=="garage"&&Z.push(n.h2),E>1.5&&Z.push(E-.5),Z.push(Math.min(k+.9,E-.6));for(let z of Y)K.push(z.x0,z.x1),Z.push(z.a,z.b);let Q=z=>[...new Set(z.map(P=>Math.round(P*1e3)/1e3))].sort((P,le)=>P-le),X=Q(K),te=Q(Z).filter(z=>z>=k-.401&&z<=E+.001);for(let z=0;z<te.length-1;z++){let P=te[z],le=te[z+1],de=(P+le)/2,ne=de<V,se=!ne&&n.m2&&e.st!=="garage"&&de<n.h2&&(n.h2<2||p.fr>.7||n.m2===3&&n.h2<2),he=ne?10:se?n.m2:n.m,Me=ne?Hi:se?n.c2:n.c;for(let ye=0;ye<X.length-1;ye++){let we=X[ye],ze=X[ye+1],H=(we+ze)/2;if(Y.some(me=>H>me.x0&&H<me.x1&&de>me.a&&de<me.b))continue;let A=me=>Ne(.62,1,je((me-k)/1.1,0,1))*(me>E-.02?.62:1),ae=p.k*3.7+p.vi;t.q([v(we,P,0),v(ze,P,0),v(ze,le,0),v(we,le,0)],[p.n[0],0,p.n[1]],[[we+ae,P],[ze+ae,P],[ze+ae,le],[we+ae,le]],Me,he,0,[A(P),A(P),A(le),A(le)])}se&&n.h2<2&&Math.abs(le-n.h2)<.01&&!Y.length&&t.b(v,-p.half,p.half,le,le+.07,0,.07,Hi,10,0,1,31)}if(U){let z=g.y1,P=g.y1+g.rise,le=p.k*3.7;if(t.q([v(-p.half,z,0),v(p.half,z,0),v(B,P,0)],[p.n[0],0,p.n[1]],[[le-p.half,z],[le+p.half,z],[le+B,P]],n.cp,n.mp,0,[.75,.75,.7]),t.b(v,-p.half,p.half,z-.12,z+.06,0,.035,n.cad,0,0,.8,31),g.rise>1.5&&Math.abs(g.rv)<.6){let ne=g.rise*.42;g.rise>2.4&&e.st!=="garage"?(f(Object.assign((se,he,Me)=>v(se+B,he,Me+.12),{D:v.D,n:v.n}),-.45,.45,z+.55,z+1.45,{vol:!1,g:2}),t.b(v,B-.56,B+.56,z+.44,z+1.56,0,.02,n.cad,0,0,1,1)):t.b(v,B-.32,B+.32,z+ne-.22,z+ne+.22,0,.05,n.cad,13,0,1,31)}if(n.pans&&p.fr>.3){let de=Math.max(2,Math.round(p.half*2/1.1));for(let ne=1;ne<de;ne++){let se=Ne(-p.half,p.half,ne/de),he=z+g.rise*(1-Math.abs(se-B)/p.half)-.1;he>z+.3&&t.b(v,se-.07,se+.07,z,he,0,.04,n.cad,7,0,1,7)}}}if(n.pans&&$===2&&p.fr>.3)for(let z of[2.74,E-.14])t.b(v,-p.half,p.half,z,z+.14,0,.04,n.cad,7,0,1,31);for(let z of n.cad===Sh||n.m===1||n.m===13?[-1,1]:[]){let P=z*p.half;t.b(v,Math.min(P,P-z*.11),Math.max(P,P-z*.11),V,E,0,.03,n.cad,0,0,1,7)}for(let z of Y){if(z.t==="f"){f(v,z.x0,z.x1,z.a,z.b,z);continue}let P=z.x1-z.x0,le=(z.x0+z.x1)/2,de=-.14;t.b(v,z.x0,z.x1,z.b,z.b,de,0,n.cad,0,0,.5,16),t.q([v(z.x0,z.a,0),v(z.x0,z.a,de),v(z.x0,z.b,de),v(z.x0,z.b,0)],[v.D[0],0,v.D[1]],[[0,0],[1,0],[1,1],[0,1]],n.cad,0,0,.6),t.q([v(z.x1,z.a,de),v(z.x1,z.a,0),v(z.x1,z.b,0),v(z.x1,z.b,de)],[-v.D[0],0,-v.D[1]],[[0,0],[1,0],[1,1],[0,1]],n.cad,0,0,.6);for(let[se,he,Me,ye]of[[z.x0-.12,z.x0,z.a,z.b+.12],[z.x1,z.x1+.12,z.a,z.b+.12],[z.x0,z.x1,z.b,z.b+.12]])t.b(v,se,he,Me,ye,0,.05,n.cad,0,0,1,31);let ne=z.b-z.a;if(z.t==="garage"){let se=e.st==="moderne"||s(21)<.25?n.cp:Sh;t.q([v(z.x0,z.a,de),v(z.x1,z.a,de),v(z.x1,z.b,de),v(z.x0,z.b,de)],[v.n[0],0,v.n[1]],[[0,0],[P,0],[P,ne],[0,ne]],se,8,s(22),[.75,.75,.9,.9]);for(let he of P>3?[-1,1]:[1])b(v,le+he*(P/2+.42),1.85);e.noel>1&&s(72)<.6&&S(v,z.x0-.2,z.x1+.2,z.b+.2,.1)}else{let se=P>1.2,he=se?1:P;if(t.q([v(z.x0,z.a,de),v(z.x0+he,z.a,de),v(z.x0+he,z.b,de),v(z.x0,z.b,de)],[v.n[0],0,v.n[1]],[[0,0],[1,0],[1,1],[0,1]],n.porte,14,s(23),.92),se){let Me=z.x0+he+.06;t.q([v(Me,z.a,de),v(z.x1,z.a,de),v(z.x1,z.b,de),v(Me,z.b,de)],[v.n[0],0,v.n[1]],[[-.22,0],[.22,0],[.22,ne],[-.22,ne]],[20,130,84],6,c()),t.b(v,z.x0+he,Me,z.a,z.b,de,de+.05,n.cad,0,0,.9,7)}e.noel&&m(v,z.x0+he/2,1.5,de+.03,.22),b(v,z.x1+.42,1.8),_(v,p,le,P,g)}}}function b(p,g,x){t.b(p,g-.06,g+.06,x-.14,x+.1,.03,.15,[255,214,150],11,0,1,31),t.b(p,g-.08,g+.08,x+.1,x+.15,0,.18,Jo,0,0,1,31);let v=p(g,x,.5);e.lampes.push([v[0]+e.x,v[2]+e.z,5.2,0,.8])}function S(p,g,x,v,w){let F=Math.max(3,Math.round((x-g)/.35));for(let E=0;E<F;E++){let U=E/F,R=(E+1)/F,B=k=>v-.16*Math.sin(k*Math.max(1,Math.round((x-g)/1.8))%1*Math.PI);t.b(p,Ne(g,x,U),Ne(g,x,R),B((U+R)/2)-.07,B((U+R)/2)+.07,w-.08,w+.06,wh,12,0,1,31),l(p(Ne(g,x,U),B(U)+.02,w+.08),e.lux.length>1?d(E):0,.55)}}function _(p,g,x,v,w){let F=n.cor,E=Math.min(0,a(g.O[0]+g.D[0]*x+g.n[0]*2.2,g.O[1]+g.D[1]*x+g.n[1]*2.2)),U=Math.max(1,Math.min(9,Math.round(-E/.17))),R=F===0?1:F===2?1.3:F===4?1.6:1.7,B=F===3?Math.min(6.4,Math.max(2.8,g.half*1.1)):F===4?v+1.6:2.7,k=g.I.find(J=>x>J[0]&&x<J[1])||[-g.half,g.half],q=Math.max(k[0]+.05,x-B/2),Y=Math.min(k[1]-.05,x+B/2);e.gar&&e.gar.m,t.b(p,q,Y,Math.min(E-.3,-.5),-.02,0,R,Hi,10,0,.95,15),t.b(p,q,Y,-.02,.02,R-.28,R,sn,9,0,1,15);for(let J=1;J<U;J++)t.b(p,x-.85,x+.85,Math.min(E-.3,-.5),-.02-.17*J,R+.28*(J-1),R+.28*J,Hi,10,0,.9,15);if(F===0||F===2&&s(24)<.5)return;let $=Math.min(2.5,w.y1-.1),N=(J,j)=>{if(F===3){t.b(p,J-.2,J+.2,0,.95,j-.2,j+.2,n.c2||Hi,3,0,1,15);let K=(V,Z)=>[[J-V,Z,j-V],[J+V,Z,j-V],[J+V,Z,j+V],[J-V,Z,j+V]];t.b(p,J-.11,J+.11,.95,$,j-.11,j+.11,n.cad,0,0,1,15),t.b(p,J-.24,J+.24,.95,1.03,j-.24,j+.24,Hi,10,0,1,15)}else if(F===4)t.b(p,J-.08,J+.08,0,$,j-.08,j+.08,n.cad,0,0,1,15);else{let K=p(J,0,j);t.t(K[0],0,K[2],[[.16,0],[.16,.1],[.115,.14],[.1,$-.12],[.15,$-.08],[.15,$]],12,n.cad,0)}if(e.noel>1&&s(73)<.7){let K=p(J,0,j),V=34;for(let Z=0;Z<V;Z++){let Q=Z/V,X=Q*34;l([K[0]+Math.cos(X)*.19,.15+Q*($-.3),K[2]+Math.sin(X)*.19],e.lux.length>1?0:e.lux[0],.5)}}},W=F===3&&Y-q>4?4:2;for(let J=0;J<W;J++)N(Ne(q+.22,Y-.22,J/(W-1)),R-.24);if(t.b(p,q,Y,$,$+.24,.02,R,n.cad,0,0,1,31),F===4)t.b(p,q-.25,Y+.25,$+.24,$+.36,.02,R+.35,n.cp,7,0,1,31),t.b(p,q-.2,Y+.2,$+.36,$+.56,.02,R+.3,sn,9,0,1,15);else{let J=F===3&&Y-q>4?0:Math.min(.95,(Y-q)/2*.7),j=$+.24,K=(q+Y)/2,V=[p.n[0],0,p.n[1]];if(J){t.q([p(q,j,R),p(Y,j,R),p(K,j+J,R)],V,[[q,0],[Y,0],[K,J]],n.cp,n.mp,0,.85);for(let Z of[-1,1]){let Q=Z<0?q-.2:Y+.2,X=j-J*.2/((Y-q)/2),te=Math.hypot(J,K-q),z=[p.D[0]*Z*J/te,(K-q)/te,p.D[1]*Z*J/te],P=(ne,se,he,Me,ye)=>{let we=[p(Q,X+he,se),p(K,j+J+he,se),p(K,j+J+he,ne),p(Q,X+he,ne)];t.q(Z>0?we:we.reverse(),z,[[0,0],[te,0],[te,se],[0,se]],Me,ye)};P(-.6,R+.2,.02,n.toit,5),P(-.6,R+.14,.2,sn,9);let le=[p(Q,X-.06,R+.2),p(K,j+J-.06,R+.2),p(K,j+J+.2,R+.17),p(Q,X+.2,R+.17)];t.q(Z<0?le:le.reverse(),V,[[0,0],[1,0],[1,.2],[0,.2]],n.cad,0);let de=[p(Q,X+.03,0),p(Q,X+.03,R+.2),p(Q,X+.2,R+.15),p(Q,X+.2,0)];if(t.q(Z<0?de:de.reverse(),[p.D[0]*Z,0,p.D[1]*Z],[[0,0],[1,0],[1,.2],[0,.2]],sn,9),e.noel){let ne=Math.round(te/.24);for(let se=0;se<=ne;se++)l(p(Ne(Q,K,se/ne),Ne(X,j+J,se/ne)-.04,R+.24),d(se))}}}else{let Z=$+.2,Q=Math.min($+1,w.y1+.3),X=Math.hypot(R+.3,Q-Z),te=[p.n[0]*(Q-Z)/X,(R+.3)/X,p.n[1]*(Q-Z)/X];for(let[z,P,le]of[[.02,n.toit,5],[.2,sn,9]])t.q([p(q-.3,Z+z,R+.3),p(Y+.3,Z+z,R+.3),p(Y+.3,Q+z,0),p(q-.3,Q+z,0)],te,[[q,0],[Y,0],[Y,X],[q,X]],P,le);if(t.b(p,q-.3,Y+.3,Z-.1,Z+.19,R+.22,R+.3,sn,9,0,1,31),e.noel){let z=Math.round((Y-q)/.26);for(let P=0;P<=z;P++)l(p(Ne(q-.3,Y+.3,P/z),Z-.14,R+.32),d(P));S(p,q,Y,$-.05,R-.05)}}}}let u=.13,T=p=>(g,x)=>{let v=p.pt=p.rise/p.hw,w=p.rv*p.hw;return p.y1+(x<w?p.rise*(x+p.hw)/(w+p.hw||.001):p.rise*(p.hw-x)/(p.hw-w||.001))},M=(p,g={})=>{let x=g.deb??(p.rv===1||p.rv===-1?.3:n.deb),v=($,N,W)=>[p.x-e.x+p.c*$-p.s*N,W,p.z-e.z+p.s*$+p.c*N],w=p.rv*p.hw,F=p.y1+p.rise,E=[p.hip||(p.hip2===0?Math.min(p.hw,p.hl):0),p.hip||(p.hip2===1?Math.min(p.hw,p.hl):0)],U=g.ep??Ne(.16,.28,s(25)),R=-p.hl-(p.ext[0]?0:x),B=p.hl+(p.ext[1]?0:x),k=E[0]?-p.hl+E[0]:R,q=E[1]?p.hl-E[1]:B,Y=($,N)=>{let W=p.x+p.c*$-p.s*N,J=p.z+p.s*$+p.c*N;for(let j of e.V)if(j!==p){let K=(W-j.x)*j.c+(J-j.z)*j.s,V=(J-j.z)*j.c-(W-j.x)*j.s;if(Math.abs(K)<j.hl&&Math.abs(V)<j.hw&&j.y1+j.rise>p.y1+.2)return!1}return!0};for(let $ of[1,-1]){let N=Math.abs($*p.hw-w);if(N<.05)continue;let W=p.rise/N,J=$*(p.hw+x),j=p.y1-x*W,K=Math.hypot(N+x,p.rise+x*W),V=Math.hypot(1,W),Z=[-p.s*$*W/V,1/V,p.c*$*W/V],Q=Ce=>$>0?Ce:Ce.slice().reverse(),X=(Ce,ke)=>[Ce[0]+Z[0]*ke,Ce[1]+Z[1]*ke,Ce[2]+Z[2]*ke],te=v(R,J,j),z=v(B,J,j),P=v(q,w,F),le=v(k,w,F),de=[[R,0],[B,0],[q,K],[k,K]],ne=[p.c,0,p.s],se=[-p.s*$,0,p.c*$];t.q(Q([te,z,P,le].map(Ce=>X(Ce,u*.5))),Z,$>0?de:de.slice().reverse(),n.toit,5),t.q(Q([le,P,z,te].map(Ce=>X(Ce,-u*.5))),Z.map(Ce=>-Ce),de,n.cad,0,0,.55),t.q(Q([X(te,-.1),X(z,-.1),X(z,u*.5),X(te,u*.5)]),se,[[R,0],[B,0],[B,.2],[R,.2]],n.cad,0);for(let[Ce,ke,Fe,Le]of[[te,le,-1,p.ext[0]||E[0]],[z,P,1,p.ext[1]||E[1]]])if(!Le){let Qe=[X(Ce,-.12),X(ke,-.12),X(ke,u*.5),X(Ce,u*.5)];t.q(Fe>0==$>0?Qe:Qe.reverse(),[ne[0]*Fe,0,ne[2]*Fe],[[0,0],[K,0],[K,.2],[0,.2]],n.cad,0)}let he=Z[2]>.12&&s(26)<.22?.55:1,Me=U*he,ye=.09,we=R+(p.ext[0]||E[0]?0:ye),ze=B-(p.ext[1]||E[1]?0:ye),H=v(we,$*(p.hw+x-ye),j+ye*W),A=v(ze,$*(p.hw+x-ye),j+ye*W),ae=v(we+(p.ext[0]||E[0]?0:.1),$*(p.hw+x-ye-.14),j+(ye+.14)*W),me=v(ze-(p.ext[1]||E[1]?0:.1),$*(p.hw+x-ye-.14),j+(ye+.14)*W),Ee=v(q-(p.ext[1]||E[1]?0:.1+ye),w,F),xe=v(k+(p.ext[0]||E[0]?0:.1+ye),w,F),Xe=he<1?.5:0,ee=Me+u*.5;t.q(Q([X(ae,ee),X(me,ee),X(Ee,ee),X(xe,ee)]),Z,$>0?de:de.slice().reverse(),sn,9,Xe);let Ye=[Z[0]*.6+se[0]*.8,Z[1]*.6,Z[2]*.6+se[2]*.8];t.q(Q([X(H,u*.5),X(A,u*.5),X(me,ee),X(ae,ee)]),Ye,[[R,0],[B,0],[B,.2],[R,.2]],sn,9,Xe);for(let[Ce,ke,Fe,Le,Qe]of[[H,ae,xe,-1,p.ext[0]||E[0]],[A,me,Ee,1,p.ext[1]||E[1]]])if(!Qe){let ie=[Fe[0]+ne[0]*Le*.1,Fe[1],Fe[2]+ne[2]*Le*.1],Te=[X(Ce,u*.5),X(ie,u*.5),X(Fe,ee),X(ke,ee)];t.q(Le>0==$>0?Te:Te.reverse(),[ne[0]*Le*.8+Z[0]*.4,Z[1]*.5,ne[2]*Le*.8+Z[2]*.4],[[0,0],[K,0],[K,.2],[0,.2]],sn,9,Xe)}let Ze=-p.s*$*e.f[0]+p.c*$*e.f[1],_e=B-R;if(!g.nu){for(let Ce=R+.15;Ce<B-.1;Ce+=.1+.5*c()**2){if(c()<.45||!Y(Ce,J))continue;let ke=.08+.5*c()**3,Fe=.018+ke*.03,Le=v(Ce,J+$*.01,j-.08),Qe=(Ue,Ve,Ie)=>[Le[0]+Ue,Le[1]+Ve,Le[2]+Ie],ie=[Qe(Fe,0,0),Qe(-Fe*.5,0,Fe*.87),Qe(-Fe*.5,0,-Fe*.87)],Te=Qe(0,-ke,0);for(let Ue=0;Ue<3;Ue++){let Ve=ie[Ue],Ie=ie[(Ue+1)%3],G=[(Ve[0]+Ie[0])/2-Le[0],.1,(Ve[2]+Ie[2])/2-Le[2]],re=Math.hypot(...G);t.q([Ve,Ie,Te],G.map(fe=>fe/re),[[0,0],[1,0],[.5,1]],[214,230,246],15)}}if(e.noel&&Ze>-.3){let Ce=Math.round(_e/.27);for(let ke=0;ke<=Ce;ke++){let Fe=Ne(R,B,ke/Ce);if(!Y(Fe,J))continue;let Le=v(Fe,J+$*.05,j-.02);if(l(Le,d(ke)),e.noel>2&&s(74)<.6){let Qe=1+(c()*4|0);for(let ie=1;ie<=Qe;ie++)l([Le[0],Le[1]-ie*.13,Le[2]],5,.45)}}if(Ze>.3)for(let ke=R+1.5;ke<B;ke+=3){let Fe=v(ke,J+$*1.6,0);e.lampes.push([Fe[0]+e.x,Fe[2]+e.z,4.6,d(ke/3|0),.55])}}}}if([0,1].forEach($=>{if(!E[$])return;let N=$?1:-1,W=E[$],J=p.rise/W,j=p.y1-x*J,K=N*(p.hl+x),V=Math.hypot(W+x,p.rise+x*J),Z=Math.hypot(1,J),Q=[p.c*N*J/Z,1/Z,p.s*N*J/Z],X=(A,ae)=>[A[0]+Q[0]*ae,A[1]+Q[1]*ae,A[2]+Q[2]*ae],te=p.hw+x,z=v(K,N*-te,j),P=v(K,N*te,j),le=v(N*(p.hl-W),w,F),de=[z,P,le],ne=[p.c*N,0,p.s*N],se=A=>(N>0,A),he=[P,z,le],Me=(A,ae)=>A.map(me=>X(me,ae));t.q(Me(he,u*.5),Q,[[te,0],[-te,0],[0,V]],n.toit,5),t.q(Me([z,P,le],-u*.5),Q.map(A=>-A),[[te,0],[-te,0],[0,V]],n.cad,0,0,.55),t.q([X(P,-.1),X(z,-.1),X(z,u*.5),X(P,u*.5)],ne,[[-te,0],[te,0],[te,.2],[-te,.2]],n.cad,0);let ye=.12,we=v(N*(p.hl+x-ye),-N*(te-ye),j+ye*J),ze=v(N*(p.hl+x-ye),N*(te-ye),j+ye*J),H=U+u*.5;if(t.q([X(ze,H),X(we,H),X(le,H)],Q,[[te,0],[-te,0],[0,V]],sn,9),t.q([X(P,u*.5),X(z,u*.5),X(we,H),X(ze,H)],[Q[0]*.5+ne[0]*.8,Q[1]*.6,Q[2]*.5+ne[2]*.8],[[0,0],[1,0],[1,.2],[0,.2]],sn,9),e.noel&&!g.nu&&ne[0]*e.f[0]+ne[2]*e.f[1]>-.3){let A=Math.round(2*te/.27);for(let ae=0;ae<=A;ae++){let me=Ne(-te,te,ae/A);Y(K,me)&&l(v(K+N*.05,me,j-.02),d(ae))}}}),e.noel&&!g.nu){for(let[$,N,W]of[[R,p.ext[0]||E[0],-1],[B,p.ext[1]||E[1],1]])if(!(N||p.c*W*e.f[0]+p.s*W*e.f[1]<-.2))for(let J of[1,-1]){let j=Math.abs(J*p.hw-w);if(j<.05)continue;let K=p.rise/j,V=Math.round(Math.hypot(j+x,p.rise)/.27);for(let Z=0;Z<=V;Z++){let Q=Ne(J*(p.hw+x),w,Z/V),X=p.y1+p.rise-Math.abs(Q-w)*K;Y($,Q)&&l(v($+W*.06,Q,X-.03),d(Z))}}}};for(let p of e.V)M(p);let y=e.V[0];if((e.st==="tradition"||e.st==="cottage"||e.st==="tudor")&&y.rise>2.1&&!y.hip&&(e.demi||s(27)<.4)){let p=-y.s*e.f[0]+y.c*e.f[1],g=p>0?1:-1;if(Math.abs(p)>.75){let x=y.hl>6?3:y.hl>4?2:1;for(let v=0;v<x;v++){let w=Ne(-y.hl,y.hl,(v+1)/(x+1)),F=y.hw*.62,E=T(y)(0,g*F)-.05,U=Math.min(1.25,y.y1+y.rise-E-.75),R=Math.min(y.hw*.6,(U+.6)/(y.rise/y.hw));if(U<.8)continue;let B=y.x+y.c*w-y.s*g*(F-R/2),k=y.z+y.s*w+y.c*g*(F-R/2),q=Math.atan2(y.c*g,-y.s*g),Y={x:B,z:k,a:q,c:Math.cos(q),s:Math.sin(q),hl:R/2,hw:.82,y1:E+U,rise:.55,hip:0,rv:0,ext:[1,0]};if(e.V.some(W=>W!==y&&Math.abs((B-W.x)*W.c+(k-W.z)*W.s)<W.hl+.5&&Math.abs((k-W.z)*W.c-(B-W.x)*W.s)<W.hw+.5))continue;let $={O:[B+Y.c*R/2,k+Y.s*R/2],n:[Y.c,Y.s],D:[Y.s,-Y.c]},N=Eh($,e);t.q([N(-.82,E-.3,0),N(.82,E-.3,0),N(.82,E+U,0),N(0,E+U+.55,0),N(-.82,E+U,0)],[Y.c,0,Y.s],[[0,0],[1.6,0],[1.6,1.2],[.8,1.8],[0,1.2]],n.cp,n.mp);for(let W of[-1,1]){let J=[N(W*.82,E-.3,0),N(W*.82,E-.3,-R),N(W*.82,E+U,-R),N(W*.82,E+U,0)];t.q(W>0?J:J.reverse(),[N.D[0]*W,0,N.D[1]*W],[[0,0],[R,0],[R,U],[0,U]],n.cp,n.mp,0,.85)}f(Object.assign((W,J,j)=>N(W,J,j+.12),{D:N.D,n:N.n}),-.42,.42,E+.12,E+U-.02,{vol:!1,g:2}),M(Y,{deb:.18,ep:.16,nu:!0})}}}if(e.st!=="garage"&&s(28)<.8){let p=s(29)<.4&&!y.hip,g=p?(s(34)<.5?-1:1)*(y.hl+.32):(s(34)-.5)*y.hl*1.1,x=p?y.hw*.1:y.hw*(s(35)-.5)*.5,v=y.x+y.c*g-y.s*x,w=y.z+y.s*g+y.c*x;if(!p||!i.F||!e.V.some(F=>F!==y&&Math.abs((v-F.x)*F.c+(w-F.z)*F.s)<F.hl+.5&&Math.abs((w-F.z)*F.c-(v-F.x)*F.s)<F.hw+.5)){let F=Object.assign((R,B,k)=>[v-e.x+y.s*R+y.c*k,B,w-e.z-y.c*R+y.s*k],{D:[y.s,-y.c],n:[y.c,y.s]}),E=y.y1+y.rise,U=n.m===2?[n.c,2]:n.c2?[n.c2,3]:[[140,90,72],2];t.b(F,-.55,.55,p?a(v,w)-.5:T(y)(g,x)-.6,E+.75,-.36,.36,U[0],U[1],0,1,47),t.b(F,-.64,.64,E+.75,E+.87,-.45,.45,Hi,10,0,1,63),t.b(F,-.6,.6,E+.87,E+1.03,-.41,.41,sn,9,0,1,47);for(let R of e.st==="moderne"?[0]:[-.24,.24]){let B=F(R,0,0);t.t(B[0],E+1,B[2],[[.12,0],[.11,.32],[.13,.34],[.13,.38],[.08,.38]],8,[120,70,52],0)}s(36)<.5&&(e.fumee=[v,e.y0+E+1.4,w])}}if(e.st!=="garage"){let p=0;for(let g of e.murs)if(g.fr>.7)for(let[x,v]of g.I)for(let w=x+.6;w<v-.5&&p<14;w+=1.15+.5*c()){if(e.gar&&e.gar.m===g&&Math.abs(w-e.gar.x)<e.gar.w/2+1||e.por&&e.por.m===g&&Math.abs(w-e.por.x)<2.3||c()<.3)continue;let F=[g.O[0]+g.D[0]*w+g.n[0]*.95,g.O[1]+g.D[1]*w+g.n[1]*.95],E=a(F[0],F[1]),U=.36+.22*c(),R=U*(1.3+.5*c());if(!(E<-2||i.entree(F[0],F[1]))&&(p++,t.t(F[0]-e.x,E-.1,F[1]-e.z,[[U*.7,0],[U,R*.3],[U*.96,R*.6],[U*.7,R*.86],[U*.3,R*.98],[.01,R]],10,[38,56,34],12,c()),e.noel>1&&s(75)<.75))for(let B=0;B<26;B++){let k=c()*6.28,q=c(),Y=U*(q<.6?1:1-(q-.6)*1.6)+.02;l([F[0]-e.x+Math.cos(k)*Y,E-.05+R*(.12+q*.84),F[1]-e.z+Math.sin(k)*Y],e.lux.length>1?d(B):e.lux[0],.6)}}}let C=e.allees[0];if(C&&e.st!=="garage"&&e.rue.d<60){let p=i.rue(C[2],C[3]),g=Math.hypot(C[2]-C[0],C[3]-C[1])||1,x=(C[2]-C[0])/g,v=(C[3]-C[1])/g,w=g-5.1,F=C[0]+x*w-v*(C[4]/2+.7),E=C[1]+v*w+x*(C[4]/2+.7);if(w>2&&!i.passe(F,E,1)){let U=a(F,E),R=Object.assign((B,k,q)=>[F-e.x-v*B+x*q,U+k,E-e.z+x*B+v*q],{D:[-v,x],n:[x,v]});t.b(R,-.05,.05,-.3,1.05,-.05,.05,[92,70,50],7),t.b(R,-.09,.09,1.05,1.27,-.26,.26,s(37)<.5?Jo:[150,152,155],0,0,1,63),t.b(R,-.095,.095,1.27,1.36,-.27,.27,sn,9,0,1,47),t.b(R,.09,.1,1.12,1.32,-.1,-.05,[180,20,20],0,0,1,63)}}let I=(p,g,x=.9)=>{let v=e.x+e.f[0]*p-e.f[1]*g,w=e.z+e.f[1]*p+e.f[0]*g;return i.dedans(v,w,x)||i.entree(v,w)||i.rue(v,w).d<8||i.passe(v,w,1.6)?null:[v,w,a(v,w)]},L=Math.abs(e.f[0]*y.c+e.f[1]*y.s)>.7?y.hl:y.hw;if(e.st!=="garage"&&e.rue.d<50&&e.rue.d>L+9){let p=Math.max(2,e.rue.d-L-9.5),g=[],x=(v,w)=>I(L+2.2+p*s(80+v)*.8,w);s(38)<.22&&g.push(["bonhomme",x(1,(s(81)-.5)*14)]),e.noel>2?(g.push(["cerf",x(2,-3-5*s(83))],["cerf",x(2,-5-5*s(83))]),s(84)<.6&&g.push(["gonflable",x(3,3+5*s(85))]),s(86)<.5&&g.push(["paquets",x(4,2+4*s(87))])):e.noel===2&&s(88)<.4&&g.push([s(89)<.5?"cerf":"gonflable",x(5,(s(90)-.5)*12)]);for(let[v,w]of g){if(!w)continue;let[F,E,U]=w,R=F-e.x,B=E-e.z,k=s(91)<.5?1:-1,q=[-e.f[1]*k,e.f[0]*k],Y=Object.assign(($,N,W)=>[R+q[0]*$+e.f[0]*W,U+N,B+q[1]*$+e.f[1]*W],{D:q,n:e.f});if(v==="bonhomme"){for(let[W,J]of[[.32,.42],[.88,.3],[1.33,.21]])t.t(R,U+W,B,Array.from({length:8},(j,K)=>[Math.max(.001,Math.sin(K/7*3.1416)*J),-Math.cos(K/7*3.1416)*J*.95]),14,sn,9);t.t(R,U+1.48,B,[[.24,0],[.24,.03],[.15,.03],[.14,.26],[.001,.26]],12,Jo,0);let $=[R+e.f[0]*.2,U+1.34,B+e.f[1]*.2],N=[e.f[0]*.28,-.02,e.f[1]*.28];for(let W=0;W<4;W++){let J=j=>{let K=j/4*6.28;return[$[0]-e.f[1]*Math.cos(K)*.035,$[1]+Math.sin(K)*.035,$[2]+e.f[0]*Math.cos(K)*.035]};t.q([J(W),J(W+1),[$[0]+N[0],$[1]+N[1],$[2]+N[2]]],[0,.7,.3],[[0,0],[1,0],[0,1]],[224,110,24],0)}for(let W of[-1,1])t.t(R+e.f[0]*.19-e.f[1]*.075*W,U+1.42,B+e.f[1]*.19+e.f[0]*.075*W,[[.001,-.02],[.022,0],[.001,.02]],6,Jo,0);t.t(R,U+1.1,B,[[.21,0],[.25,.05],[.21,.1]],12,[168,24,28],0)}else if(v==="cerf"){let $=[[[-.55,.95],[.45,.98]],[[-.55,.62],[.4,.6]],[[-.55,.95],[-.62,.78],[-.55,.62]],[[.45,.98],[.55,.78],[.4,.6]],[[.45,.98],[.7,1.34]],[[.52,.82],[.8,1.2]],[[.7,1.34],[.8,1.42],[1.02,1.3],[1,1.22],[.8,1.2]],[[-.5,.62],[-.55,.3],[-.48,0]],[[-.38,.62],[-.36,.3],[-.3,0]],[[.3,.6],[.3,.3],[.26,0]],[[.4,.6],[.46,.3],[.44,0]],[[.76,1.42],[.66,1.66],[.52,1.8]],[[.68,1.6],[.84,1.8]],[[.8,1.42],[.9,1.62],[.86,1.84]],[[.88,1.58],[1.06,1.74]],[[-.62,.92],[-.74,1]]];for(let N of $)for(let W=1;W<N.length;W++){let[J,j]=N[W-1],[K,V]=N[W],Z=Math.max(2,Math.round(Math.hypot(K-J,V-j)/.055));for(let Q of[-.12,.12])if(!(N[0][1]>1.1&&Q>0&&N.length>3)){for(let X=0;X<Z;X++)l(Y(Ne(J,K,X/Z),Ne(j,V,X/Z)+.05,Q*(j<.65?1:.6)),0,.5,0);t.b(Object.assign((X,te,z)=>Y(Ne(J,K,X)+0,Ne(j,V,X)+te+.05,Q*(j<.65?1:.6)+z),{D:q,n:e.f}),0,1,-.008,.008,-.008,.008,[232,232,230],0,0,1,25)}}e.lampes.push([F,E,3.4,0,.8])}else if(v==="gonflable"){let $=s(92)<.5,N=(J,j,K,V=1,Z=0,Q=0)=>{let X=Y(Z,0,Q);t.t(X[0],U+J,X[2],Array.from({length:9},(te,z)=>[Math.max(.001,Math.sin(z/8*3.1416)*j),-Math.cos(z/8*3.1416)*j*V]),16,K,17)};$?(N(.55,.62,[250,250,252]),N(1.38,.46,[250,250,252]),N(2,.34,[250,250,252]),N(1.7,.37,[206,24,28],.28),t.t(R,U+2.24,B,[[.42,0],[.42,.07],[.27,.07],[.25,.42],[.001,.44]],14,[28,28,32],17)):(N(.72,.66,[206,20,24]),t.t(R,U+.62,B,[[.67,0],[.7,.08],[.66,.16]],18,[24,24,26],17),N(1.52,.36,[250,210,180]),N(1.38,.34,[252,252,252],.8,0,.14),t.t(R,U+1.74,B,[[.36,0],[.38,.1],[.33,.13],[.2,.42],[.001,.62]],14,[206,20,24],17),N(1.8,.37,[252,252,252],.22),N(2.36,.1,[252,252,252]),N(.98,.2,[206,20,24],1.3,.62),N(.98,.2,[206,20,24],1.3,-.62));let W=Y(-.04,0,.33);t.t(W[0],U+($?2:1.5),W[2],[[.001,-.05],[.05,0],[.001,.05]],8,[236,120,30],17),e.lampes.push([F,E,5,$?5:1,.9])}else for(let[$,N,W,J,j]of[[0,0,.3,1,.6],[.62,.15,.22,2,.42],[.25,.55,.17,0,.3]]){let K=[[255,220,170],[230,40,36],[60,190,80]][J];t.b(Y,$-W,$+W,0,j,N-W,N+W,K,17,0,1,15),t.b(Y,$-.03,$+.03,0,j+.01,N-W-.005,N+W+.005,[255,240,190],17,0,1,15)}}if(e.noel>1&&e.allees.length&&s(93)<.55){let v=e.allees[e.allees.length-1],w=Math.hypot(v[2]-v[0],v[3]-v[1]),F=(v[2]-v[0])/w,E=(v[3]-v[1])/w;for(let U=1.2;U<Math.min(w-6.5,9);U+=1.7)for(let R of[-1,1]){let B=v[0]+F*U-E*R*(v[4]/2+.35),k=v[1]+E*U+F*R*(v[4]/2+.35),q=a(B,k),Y=[];for(let $=0;$<=9;$++){let N=$/9;Y.push(N<.55?[0,N/.55*.62]:[(1-Math.cos((N-.55)/.45*3.3))*.1,.62+Math.sin((N-.55)/.45*3.3)*.1])}for(let $=1;$<Y.length;$++){let N=(W,J)=>{let j=J/5*6.2832;return[B-e.x+F*Y[W][0]+F*Math.cos(j)*.026,q+Y[W][1],k-e.z+E*Y[W][0]+E*Math.cos(j)*.026+0*Math.sin(j)].map((K,V)=>K+(V===0?-E:V===2?F:0)*Math.sin(j)*.026)};for(let W=0;W<5;W++)t.q([N($-1,W),N($,W),N($,W+1),N($-1,W+1)],[Math.cos(W/5*6.28)*F,0,Math.sin(W/5*6.28)],[[W/5,($-1)/9],[W/5,$/9],[(W+1)/5,$/9],[(W+1)/5,($-1)/9]],[255,255,255],16)}e.lampes.push([B,k,1.5,1,.35])}}}if(e.noel)for(let p of e.sapins){let g=a(p.x,p.z),x=Math.round(150*p.h/5);for(let v=0;v<x;v++){let w=Math.sqrt((v+.5)/x),F=v*2.39996,E=1-w,U=.12+.84*E,R=p.h*(.03+.235*Math.pow(w,.85))*(.86+.2*c());l([p.x-e.x+Math.cos(F)*R,g+p.h*U,p.z-e.z+Math.sin(F)*R],p.lux[v%p.lux.length],1.05)}for(let v=0;v<5;v++)l([p.x-e.x,g+p.h*1.01+(v-2)*.02,p.z-e.z],0,1.5,0);e.lampes.push([p.x,p.z,p.h*.95,(p.lux.length>1,p.lux[0]),1])}return{T:t,bulbes:new Float32Array(r)}}var o0=[[255,206,146],[255,176,96],[226,236,255]],Ah=i=>{let e=new ut;return e.setAttribute("position",new $e(new Float32Array(i.p),3)),e.setAttribute("normal",new $e(new Int8Array(i.n.map(Math.round)),4,!0)),e.setAttribute("uv",new $e(new Float32Array(i.u),2)),e.setAttribute("c",new $e(new Uint8Array(i.c.map(Math.round)),4,!0)),e.setAttribute("k",new $e(new Uint8Array(i.m.map(Math.round)),4)),e.setIndex(new $e(new Uint32Array(i.i),1)),e.computeBoundingSphere(),e},Gt=(i,e,t)=>[i,e,t];Gt.D=[1,0];Gt.n=[0,1];function Ch(i,e,t,n){let s=[],r={2:58,3:44};i.lines.forEach((V,Z)=>{if(V.k<2)return;let Q=qe(Z,1,40)*r[V.k],X=0;for(let te=1;te<V.p.length;te++){let[z,P]=V.p[te-1],[le,de]=V.p[te],ne=Math.hypot(le-z,de-P);for(;Q<ne;){let se=Ne(z,le,Q/ne),he=Ne(P,de,Q/ne);if(Math.abs(se)<i.WX/2-5&&Math.abs(he)<i.WZ/2-5&&i.ville(se,he)>.12){let Me=X++%2?1:-1,ye=(le-z)/ne,we=(de-P)/ne,ze=i.HALF[V.k]+1;s.push({x:se-we*Me*ze,z:he+ye*Me*ze,a:Math.atan2(ye*Me,we*Me),ux:ye,uz:we,k:V.k,t:qe(Z,X,41)<.72?0:1})}Q+=r[V.k]}Q-=ne}});let o=128,a=new Map;for(let V of s){let Z=Math.floor(V.x/o)*1e3+Math.floor(V.z/o),Q=a.get(Z);Q||a.set(Z,Q=[]),Q.push(V)}let h=(V,Z,Q,X)=>{for(let te=Math.floor((V-Q)/o);te<=Math.floor((V+Q)/o);te++)for(let z=Math.floor((Z-Q)/o);z<=Math.floor((Z+Q)/o);z++)for(let P of a.get(te*1e3+z)||[])X(P)},c=new Vi,l=[96,100,98];c.t(0,0,0,[[.17,-.3],[.17,.5],[.1,.56],[.085,3],[.06,6.6],[.055,7.1]],10,l,0);for(let V=0;V<6;V++){let Z=te=>[0,7+Math.sin(te*1.4)*.75,te*1.9],Q=Z(V/6),X=Z((V+1)/6);for(let te=0;te<6;te++){let z=(P,le)=>{let de=le/6*6.2832;return[Math.cos(de)*.04,P[1]+Math.sin(de)*.04,P[2]]};c.q([z(Q,te),z(Q,te+1),z(X,te+1),z(X,te)],[Math.cos(te+.5),Math.sin(te+.5),0].map(P=>P),[[0,0],[1,0],[1,1],[0,1]],l,0)}}c.b(Gt,-.15,.15,7.62,7.76,1.75,2.45,l,0,0,1,63),c.b(Gt,-.12,.12,7.59,7.62,1.82,2.36,[255,226,180],11,0,1,63),c.b(Gt,-.15,.15,7.76,7.84,1.75,2.45,[232,238,247],9,0,1,15);let d=Ah(c),f=[],m=t.low?6:t.small?14:26;for(let V=0;V<m;V++){let Z=new ft(d,n.m);Z.castShadow=Z.receiveShadow=!0,Z.visible=!1,e.add(Z),f.push(Z)}let b=t.low?256:512,S=[],_=V=>{let Z=document.createElement("canvas");Z.width=Z.height=64;let Q=Z.getContext("2d"),X=Q.createRadialGradient(32,32,0,32,32,32),te=z=>`rgba(${V.map(P=>P|0).join()},${z})`;for(let[z,P]of[[0,1],[.12,.9],[.28,.62],[.48,.32],[.72,.1],[1,0]])X.addColorStop(z,te(P));return Q.fillStyle=X,Q.fillRect(0,0,64,64),Z},u=Ks.map(V=>_(V.map(Z=>255*Math.pow(Z,.6)))),T=o0.map(_),M=[[200,nt.uL0,nt.uK0],[1500,nt.uL1,nt.uK1]].map(([V,Z,Q])=>{let X=document.createElement("canvas");X.width=X.height=b;let te=new Ai(X);return te.flipY=!1,te.generateMipmaps=!1,te.minFilter=te.magFilter=Pt,te.colorSpace=Kt,Z.value=te,{s:V,k:Q,c:X,g:X.getContext("2d",{alpha:!1}),t:te,vu:-1}}),y=(V,Z,Q)=>{let{g:X,s:te}=V,z=b/te,P=Z-te/2,le=Q-te/2,de=(ne,se,he,Me,ye)=>{X.globalAlpha=Math.min(1,ye),X.drawImage(ne,(se-Me-P)*z,(he-Me-le)*z,2*Me*z,2*Me*z)};if(X.globalCompositeOperation="source-over",X.globalAlpha=1,X.fillStyle="#000",X.fillRect(0,0,b,b),X.globalCompositeOperation="lighter",h(Z,Q,te/2+20,ne=>{let se=ne.x-Math.sin(ne.a)*0,he=i.HALF[ne.k]*.25;de(T[ne.t],se,ne.z,te>500?26:19,te>500?.62:.66)}),te<500)for(let[,ne]of n.cache())for(let[se,he,Me,ye,we]of ne.q.lampes)Math.abs(se-Z)<te/2+8&&Math.abs(he-Q)<te/2+8&&de(u[ye],se,he,Me,we*.52);else{let ne=0;i.autour(Z,Q,te/2,se=>{i.F[se+7]===0&&ne++<2500&&de(u[0],i.F[se],i.F[se+1],14,.2)})}X.globalAlpha=1,V.t.needsUpdate=!0,V.k.value.set(Z,Q,1/te),V.x=Z,V.z=Q,V.vu=n.n},C=i.far,I=(V,Z)=>{let Q=(le,de)=>{let ne=0,se=le.length-1;if(de<le[0]||de>le[se])return null;for(;se-ne>1;){let he=ne+se>>1;le[he]<=de?ne=he:se=he}return[ne,(de-le[ne])/(le[ne+1]-le[ne])]},X=Q(C.xs,V),te=Q(C.zs,Z);if(!X||!te)return null;let z=C.xs.length,P=te[0]*z+X[0];return Ne(Ne(C.HF[P],C.HF[P+1],X[1]),Ne(C.HF[P+z],C.HF[P+z+1],X[1]),te[1])},L=[],p=(V,Z,Q,X,te)=>L.push(V,Z,Q,X+te*.9);for(let V of s)p(V.x,i.vite(V.x,V.z)+7.6,V.z,V.t,.5+.3*qe(V.x*3,V.z*3,42));i.GR.forEach((V,Z)=>{let Q=V.i*i.FS;if(i.F[Q+7]===2||Z%(t.low?4:t.small?2:1))return;let te=i.F[Q],z=i.F[Q+1],P=qe(Z,2,51);p(te,i.vite(te,z)+3+i.F[Q+5]*.4,z,P<.8?0:P<.9?2:3+Z%3,.12+.22*qe(Z,3,51))});{let V=t.low?.25:t.small?.55:1,Z=(se,he)=>Math.abs(se)<i.WX/2&&Math.abs(he)<i.WZ/2,Q=-26e3,X=i.WX/2+2500,te=-26e3,z=42e3,P=se=>Math.exp(-(((se+1200)/9500)**2)),le=(se,he,Me,ye,we)=>{if(Z(se,he))return;let ze=I(se,he);if(ze===null)return;let H=ze+i.z0;if(H<1284||H>1500)return;let A=I(se+350,he),ae=I(se,he+350);if(A===null||ae===null||Math.abs(A-ze)+Math.abs(ae-ze)>40)return;let me=he<-i.WZ/2,Ee=me?de(se):P(se)*(1-.55*je((he-16e3)/26e3,0,1))+.05;qe(se*7,he*7,43)<Ee*we&&p(se,ze+9,he,Me,ye)},de=se=>se>-9e3&&se<1500?.8:.08;for(let se=Math.ceil(te/805);se*805<z;se++)for(let he=Q;he<X;he+=52/V)le(he+qe(he,se,44)*14,se*805+180,qe(he,se,45)<.75?0:1,.75,.95);for(let se=Math.ceil(Q/805);se*805<X;se++)for(let he=te;he<z;he+=52/V)le(se*805-120,he+qe(he,se,46)*14,qe(he,se,47)<.75?0:1,.75,.95);for(let se=te;se<z;se+=34/V)for(let he of[-16,16])le(-1350+he+Math.sin(se/5200)*420,se,2,.95,1.6);let ne=95e3*V;for(let se=0;se<ne;se++){let he=Ne(Q,X,qe(se,1,48)),Me=Ne(te,z,qe(se,2,48));le(Math.round(he/101)*101+(qe(se,3,48)-.5)*30,Me,qe(se,4,48)*3|0,.25+.4*qe(se,5,48),.8)}}{let V=i.X(-111.83987),Z=i.Z(40.77937);for(let Q=0;Q<64;Q++){let X=Q/63,te=X<.38?[-12,-15+X/.38*22]:X>.62?[12,7-(X-.62)/.38*22]:[-12*Math.cos((X-.38)/.24*3.1416),7+9*Math.sin((X-.38)/.24*3.1416)];for(let z of[0,3.4])p(V+te[0]*(1+z/14),i.vite(V+te[0],Z+te[1])+1.6,Z+te[1],2,.95)}}let g=new ut,x=L.length/4,v=new Float32Array(x*3),w=new Float32Array(x);for(let V=0;V<x;V++)v.set([L[V*4],L[V*4+1],L[V*4+2]],V*3),w[V]=L[V*4+3];g.setAttribute("position",new $e(v,3)),g.setAttribute("b",new $e(w,1));let F=new xt({transparent:!0,depthWrite:!1,blending:Ii,uniforms:{...nt,uPix:n.px},vertexShader:`attribute float b;uniform float uPix;varying vec3 vC;${Et}
void main(){vec4 q=modelViewMatrix*vec4(position,1.);float d=max(-q.z,1.),t=floor(b),s=fract(b)/.9;float px=uPix*.5/d,m=clamp(px,mix(2.5,1.5,smoothstep(2500.,16000.,d))*uPix/1100.,9.);gl_Position=projectionMatrix*q;gl_PointSize=m;vec3 c=t<.5?vec3(1.,.72,.42):t<1.5?vec3(1.,.48,.16):t<2.5?vec3(.82,.90,1.):t<3.5?vec3(1.,.10,.06):t<4.5?vec3(.10,1.,.25):vec3(.16,.34,1.);float h=fract(sin(dot(position.xz,vec2(12.9,78.2)))*43758.5);float sc=1.+.35*sin(uTime*(3.+5.*h)+h*60.)*smoothstep(2500.,9000.,d);
vC=c*s*sc*(px>1.5?2.6:clamp(px*px*.98,mix(1.9,.75,smoothstep(1500.,16000.,d)),2.6))*exp(-d/34000.)*max(uNuit,uSoir*.13)*smoothstep(70.,120.,d);if(vC.r<.004)gl_Position=vec4(2.);}`,fragmentShader:`varying vec3 vC;${Et}void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*uAir.y*smoothstep(1.,.25,r),1.);}`}),E=new Pn(g,F);E.frustumCulled=!1,E.renderOrder=6,e.add(E);let U=(V,Z,Q)=>{let X=i.X(Z),te=i.Z(V);return i.autour(X,te,Q,z=>{Math.hypot(i.F[z]-X,i.F[z+1]-te)<Q&&i.ote.add(z)}),{x:X,z:te}},R=(V,Z,Q=10)=>Array.from({length:Q+1},(X,te)=>[Math.max(.01,Math.cos(te/Q*1.5708)*V),Math.sin(te/Q*1.5708)*Z]),B=(V,Z,Q)=>{let X=new ft(Ah(V),n.m);return X.position.set(Z.x,Q,Z.z),X.updateMatrixWorld(),X.matrixAutoUpdate=!1,e.add(X),X},k=[];{let V=U(40.77743,-111.88822,46),Z=new Vi,Q=[214,208,196],X=[150,142,128],te=[96,92,84],z=i.vite(V.x,V.z);Z.b(Gt,-62,62,-14,5,-37,37,Q,18),Z.b(Gt,-58,58,5,23,-24,24,Q,18),Z.b(Gt,-21,21,5,27,-33,31,Q,18),Z.b(Gt,-59.5,59.5,19.5,22,-27.5,27.5,Q,18),Z.b(Gt,-57,57,22,25,-23,23,Q,18);for(let P=0;P<34;P++){let le=Ne(-56,56,P/33);for(let de of[-1,1])Math.abs(le)<22||(Z.t(le,5.5,de*26.4,[[.85,0],[.8,1],[.68,13],[1,14]],8,Q,18),Z.b(Gt,le-1+1.7,le+1+1.7,8,11.5,de>0?24:-24.1,de>0?24.1:-24,te,19,0,1,63),Z.b(Gt,le+.7,le+2.7,13.5,17,de>0?24:-24.1,de>0?24.1:-24,te,19,0,1,63))}for(let P=0;P<8;P++)for(let le of[34,-34.5])Z.t(Ne(-18,18,P/7),5.5,le,[[1,0],[.95,1],[.8,14.5],[1.2,16]],10,Q,18);Z.b(Gt,-21,21,21.5,25,31,35.5,Q,18),Z.q([[-21,25,35.5],[21,25,35.5],[0,31.5,35.5]],[0,0,1],[[0,0],[1,0],[.5,1]],Q,18),Z.q([[21,25,35.5],[21,25,0],[0,31.5,0],[0,31.5,35.5]],[.3,.95,0],[[0,0],[1,0],[1,1],[0,1]],[232,238,247],9),Z.q([[-21,25,0],[-21,25,35.5],[0,31.5,35.5],[0,31.5,0]],[-.3,.95,0],[[0,0],[1,0],[1,1],[0,1]],[232,238,247],9),Z.b(Gt,-18,18,25,33,-18,18,Q,18),Z.t(0,33,0,[[16,0],[16,4],[15,4.4],[12,4.5],[12,19],[14.6,19.2],[14.6,21],[13,21.4],[12.6,24]],40,Q,18);for(let P=0;P<24;P++){let le=P/24*6.2832;Z.t(Math.cos(le)*13.8,37.4,Math.sin(le)*13.8,[[.62,0],[.55,13.6],[.8,14.8]],7,Q,18),Z.t(Math.cos(le+.13)*11.7,40,Math.sin(le+.13)*11.7,[[.95,0],[.95,8]],6,te,19)}Z.t(0,57,0,R(12.4,14.5,12),40,X,18),Z.t(0,71,0,[[2.6,0],[2.6,.6],[2,.8],[2,6],[2.7,6.2],[2.5,7],[1.2,9.5],[.25,11],[.12,15]],14,Q,18),k.push([B(Z,V,z),5200,V])}{let V=U(40.77043,-111.89191,30),Z=new Vi,Q=[206,203,196],X=i.vite(V.x,V.z),te=[92,90,84];Z.b(Gt,-24,24,-3,29,-17,17,Q,18);for(let z=0;z<16;z++)for(let P of[-1,1])Z.b(Gt,-23+z*3,-21.4+z*3,29,30.8,P>0?16:-17,P>0?17:-16,Q,18);for(let z=0;z<9;z++)for(let P of[17,-17.1])for(let[le,de]of[[4,9.5],[12,14],[17,22.5],[24.5,26.5]])Z.b(Gt,-19.4+z*4.6,-17.6+z*4.6,le,de,P,P+.1,te,19,0,1,63);for(let z of[-1,1])for(let[P,le]of[[0,z>0?64:62],[-13.5,57],[13.5,57]]){let de=z*26.5,ne=P?4.6:5.4,se=(he,Me,ye)=>Z.b(Object.assign((we,ze,H)=>[de+we,ze,P+H],{D:[1,0],n:[0,1]}),-he,he,Me,ye,-he,he,Q,18);se(ne,-3,le*.58),se(ne*.84,le*.58,le*.68),se(ne*.66,le*.68,le*.76);for(let he of[-1,1])for(let Me of[-1,1])Z.t(de+he*ne*.85,le*.58,P+Me*ne*.85,[[.55,0],[.5,le*.08],[.01,le*.13]],6,Q,18),Z.t(de+he*ne*.66,le*.68,P+Me*ne*.66,[[.45,0],[.4,le*.06],[.01,le*.1]],6,Q,18);Z.t(de,le*.76,P,[[ne*.62,0],[.35,le*.22],[.01,le*.24]],4,Q,18);for(let he of[.12,.28,.44])for(let[Me,ye]of[[ne+.02,0],[-ne-.02,0],[0,ne+.02],[0,-ne-.02]])Z.b(Object.assign((we,ze,H)=>[de+Me+we,ze,P+ye+H],{D:[1,0],n:[0,1]}),-(ye?.8:.05),ye?.8:.05,le*he,le*he+4.6,-(ye?.05:.8),ye?.05:.8,te,19,0,1,63)}Z.t(26.5,63.6,0,[[.6,0],[.35,.3],[.45,1.6],[.3,2.8],[.3,3.3],[.01,3.7]],8,[232,178,60],11),k.push([B(Z,V,X),4200,V])}let q=t.low?3:9,Y=16,$=new ut,N=new Float32Array(q*Y*3),W=new Float32Array(q*Y);for(let V=0;V<q*Y;V++)W[V]=(V%Y+qe(V,1,50)*.6)/Y;$.setAttribute("position",new $e(N,3)),$.setAttribute("b",new $e(W,1));let J=new xt({transparent:!0,depthWrite:!1,uniforms:{...nt,uPix:n.px,Q:{value:t.Q}},vertexShader:`attribute float b;uniform float uPix;varying float vA,vB;varying vec3 vW;${Et}
void main(){float t=fract(b+uTime*.045);vec3 p=position+vec3(1.,0.,.6)*(t*t*5.5+sin(t*9.+position.x)*.25*t)+vec3(0.,t*5.2-t*t*1.6,0.);vW=p;vA=smoothstep(0.,.08,t)*pow(1.-t,1.6);vB=b;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(uPix*(.45+2.6*t)/max(-q.z,.5),260.);}`,fragmentShader:`varying float vA,vB;varying vec3 vW;uniform sampler2D Q;${Et}void main(){vec2 u=gl_PointCoord-.5;float r=length(u)*2.,n=texture2D(Q,u*.32+vB*7.+uTime*.012).r;float a=smoothstep(1.,.15,r+(n-.5)*1.1)*vA*.34;if(a<.004)discard;vec3 k=vec3(.80,.82,.86)*(uSkyC*1.2+uSunC*.42+vec3(1.,.7,.42)*.035*uNuit);gl_FragColor=vec4(tone(air(k,vW-cameraPosition)),a);}`}),j=new Pn($,J);j.frustumCulled=!1,j.renderOrder=8,e.add(j);let K=null;return{R:s,L:M,np:x,mons:k,maj(V,Z,Q,X){let te=nt.uNuit.value<.5;if(te||M.forEach((z,P)=>{let le=P?0:38,de=V.x+Z*le,ne=V.z+Q*le;(z.x===void 0||Math.hypot(de-z.x,ne-z.z)>z.s*(P?.15:.14)||!P&&z.vu!==n.n&&(X||nt.uTime.value-(z.quand||0)>.6))&&(z.quand=nt.uTime.value,y(z,Math.round(de),Math.round(ne)))}),E.visible=!te||nt.uSoir.value>0,!K||X||Math.hypot(K.x-V.x,K.z-V.z)>9){K={x:V.x,z:V.z};let z=[];h(V.x,V.z,130,le=>{let de=Math.hypot(le.x-V.x,le.z-V.z);de<130&&z.push([de,le])}),z.sort((le,de)=>le[0]-de[0]),f.forEach((le,de)=>{let ne=z[de]&&z[de][1];if(le.visible=!!ne,!ne)return;if(!ne.vu){ne.vu=1,i.prepare(ne.x,ne.z);for(let he=0;he<4&&(i.entree(ne.x,ne.z)||i.passe(ne.x,ne.z,.7));he++)ne.x+=ne.ux*3,ne.z+=ne.uz*3}le.position.set(ne.x,i.h(ne.x,ne.z),ne.z),le.rotation.y=Math.atan2(-Math.sign(1)*(ne.ux,0),1);let se=i.rue(ne.x,ne.z);le.rotation.y=Math.atan2(se.x-ne.x,se.z-ne.z),le.updateMatrixWorld(),le.castShadow=z[de][0]<50});let P=[];for(let[,le]of n.cache())if(le.q.fumee){let de=Math.hypot(le.q.x-V.x,le.q.z-V.z);P.push([de,le.q.fumee])}P.sort((le,de)=>le[0]-de[0]);for(let le=0;le<q*Y;le++){let de=P[le/Y|0];N.set(de?de[1]:[0,-999,0],le*3)}$.attributes.position.needsUpdate=!0;for(let[le,de,ne]of k)le.visible=Math.hypot(ne.x-V.x,ne.z-V.z)<de*2}}}}var a0=`#include <common>
#include <shadowmap_pars_vertex>`,c0=`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`,Rh=(i,e,t,n={})=>new xt({lights:!0,...n,uniforms:{..._n.clone(Oe.lights),...nt,...i},vertexShader:a0+e,fragmentShader:c0+`
`+Et+t}),Ph=`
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
`,l0=(i,e)=>new xt({transparent:!0,depthWrite:!1,blending:Ii,uniforms:{...nt,uPix:i,uLux:{value:Ks.map(t=>new ce(...t))},uClig:{value:0}},vertexShader:`attribute vec3 b;uniform vec3 uLux[7];uniform float uPix;varying vec3 vC;varying float vS;${Et}
void main(){vec4 q=modelViewMatrix*vec4(position,1.);float d=max(-q.z,.2),s=uPix*.085*b.y/d,m=max(s,${e?"1.7":"2.1"});gl_Position=projectionMatrix*q;gl_PointSize=min(m,42.);int i=int(b.x+.5);vec3 c=uLux[i];float t=uTime*(.7+b.z)+b.z*40.;float cl=b.z>.86?.55+.45*sin(t*3.):1.;vS=s;float r=s/m;vC=c*cl*mix(.35,1.,uNuit)*mix(.55*uSoir+.10,1.,uNuit)*(1.6+7.*r*r)*mix(1.,.55,smoothstep(60.,260.,d))*(1.-smoothstep(240.,420.,d));}`,fragmentShader:`varying vec3 vC;varying float vS;${Et}void main(){float r=length(gl_PointCoord-.5)*2.;float c=smoothstep(.42,.18,r),h=pow(max(1.-r,0.),2.2);if(r>1.)discard;vec3 k=vC*(h*.20+c)+vec3(1.,.9,.75)*dot(vC,vec3(.3))*c*.35;gl_FragColor=vec4(k*uAir.y*.30,1.);}`});function Ih(i,e,t){let{F:n,FS:s,GR:r}=i,o=bh(i),a=t.low?70:t.small?115:170,h=new Map,c=new en,l={value:700};e.add(c);let d=Rh({Q:{value:t.Q}},`
attribute vec4 c;attribute vec4 k;varying vec2 v;varying vec3 vW,vN;varying vec4 vC;flat varying vec2 vK;varying float vY;
void main(){vec4 worldPosition=modelMatrix*vec4(position,1.);vW=worldPosition.xyz;vN=mat3(modelMatrix)*normal;v=uv;vC=c;vK=k.xy;vY=position.y;vec3 transformedNormal=normalMatrix*normal;
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,`
varying vec2 v;varying vec3 vW,vN;varying vec4 vC;flat varying vec2 vK;varying float vY;
${Ph}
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
c=k*(lum(n,sh,ao)+nui(vW,n,vY)*ao);if(uNuit<.5)c+=k*vec3(.80,.86,.95)*(uSkyC+uSunC*.30*sh)*max(-n.y*.5+.5,0.)*.22*ao;/* la neige \xE9claire par dessous */gl_FragColor=vec4(tone(air(c,r)),1.);}`),f=l0(l,t.small),m=E=>{let{T:U,bulbes:R}=Th(i,E),B=new ut;B.setAttribute("position",new $e(new Float32Array(U.p),3)),B.setAttribute("normal",new $e(new Int8Array(U.n.map(Math.round)),4,!0)),B.setAttribute("uv",new $e(new Float32Array(U.u),2)),B.setAttribute("c",new $e(new Uint8Array(U.c.map(Math.round)),4,!0)),B.setAttribute("k",new $e(new Uint8Array(U.m.map(Math.round)),4)),B.setIndex(U.p.length/3>65535?new $e(new Uint32Array(U.i),1):new $e(new Uint16Array(U.i),1)),B.computeBoundingSphere();let k=new ft(B,d);k.position.set(E.x,E.y0,E.z),k.updateMatrixWorld(),k.matrixAutoUpdate=!1,k.receiveShadow=!0,c.add(k);let q=null;if(R.length){let Y=R.length/6,$=new ut,N=new Float32Array(Y*3),W=new Float32Array(Y*3);for(let J=0;J<Y;J++)N.set(R.subarray(J*6,J*6+3),J*3),W.set([R[J*6+3],R[J*6+4],E.clig?R[J*6+5]:Math.min(R[J*6+5],.85)],J*3);$.setAttribute("position",new $e(N,3)),$.setAttribute("b",new $e(W,3)),$.computeBoundingSphere(),$.boundingSphere.radius+=1,q=new Pn($,f),q.position.copy(k.position),q.updateMatrixWorld(),q.matrixAutoUpdate=!1,q.renderOrder=7,c.add(q)}return{M:k,L:q,q:E,tri:U.i.length/3}},b=[],S=[],_=[],u=(E,U,...R)=>{let B=b.length/3;for(let k of R)b.push(...k),S.push(...E,U);for(let k=1;k<R.length-1;k++)_.push(B,B+k,B+k+1)};u([0,0,1],0,[-1,0,1],[1,0,1],[1,1,1],[-1,1,1]),u([0,0,-1],0,[1,0,-1],[-1,0,-1],[-1,1,-1],[1,1,-1]),u([1,0,0],0,[1,0,1],[1,0,-1],[1,1,-1],[1,2,0],[1,1,1]),u([-1,0,0],0,[-1,0,-1],[-1,0,1],[-1,1,1],[-1,2,0],[-1,1,-1]),u([0,1,1],1,[-1,1,1],[1,1,1],[1,2,0],[-1,2,0]),u([0,1,-1],1,[1,1,-1],[-1,1,-1],[-1,2,0],[1,2,0]),u([1,1,0],1,[1,1,1],[1,1,-1],[1,2,0]),u([-1,1,0],1,[-1,1,-1],[-1,1,1],[-1,2,0]);let T=new ut;T.setAttribute("position",new $e(new Float32Array(b),3)),T.setAttribute("nm",new $e(new Float32Array(S),4)),T.setIndex(_);let M=Rh({Q:{value:t.Q},uLux:{value:Ks.map(E=>new ce(...E))}},`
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
${Ph}
void main(){vec3 r=vW-cameraPosition;float d=length(r);vec3 n=normalize(vN),ng=n,e=r/d,k,li=vec3(0.);float id=vT.w,sh=getShadowMask()*om(vW),fine=1.-smoothstep(40.,130.,d),z=0.,ao=1.,gl=0.;bool plat=vD.z>.5;float x=vF.x+vF.w,y=vF.y,W=vF.w*2.;
if(vF.z>.5){float s=texture2D(Q,vW.xz/7.).r+texture2D(Q,vW.xz/1.9).r*.3;k=mix(pow(vT.rgb,vec3(2.2)),vec3(.80,.86,.95)*(.9+.12*s),smoothstep(.38,.46,s+n.y*.12));}
else{int m=int(vD.y+.5);k=pow(vM.rgb,vec3(2.2))*paroi(m,vec2(vF.x,y),fine,z);float tall=smoothstep(13.,20.,vD.x),st=plat?mix(3.3,3.6,tall):2.78,nx=max(1.,floor(W/(plat?mix(3.2,2.3,tall):3.4))),fx=fract(x/W*nx),cx=W/nx,ry=y/st,fy=fract(ry),fl=floor(ry),ix=floor(x/W*nx),hw=plat?mix(.80,cx*.44,tall):.62,hh=plat?mix(.85,1.15,tall):.68;if(plat&&id>.7){hw=cx*.5-.06;hh=.95;}
vec2 q=vec2((fx-.5)*cx,(fy-.52)*st);float has=step(-.5,fl)*step((fl+.86)*st,vD.x+.3)*(plat?1.:step(.22,h2(vec2(ix+id*17.,fl+.3)))),s=max(abs(q.x)-hw,abs(q.y)-hh),aa=max(fwidth(s),.004),win=(1.-smoothstep(-aa,aa,s))*has,fr=(1.-smoothstep(-aa,aa,s-.10))*has*(1.-win);k=mix(k,vec3(.70,.69,.66),fr*(plat?.35:1.));float cro=plat?1.:smoothstep(.03-aa,.03+aa,min(abs(q.x),abs(q.y)));k=mix(k,mix(vec3(.70),vec3(.03,.04,.05),cro),win);gl=win*cro;
float h=h2(vec2(ix*3.1+id*70.,fl*5.3+1.)),on=step(plat?.52:.42,h);vec3 tc=mix(vec3(1.,.62,.28),vec3(1.,.86,.66),plat?h1(h*9.):.15);li=gl*on*tc*(.35+.9*h1(h*31.))*mix(.75*uSoir,plat?.26:.32,uNuit);ao=mix(.6,1.,smoothstep(-.2,1.6,y))*mix(1.,.72,smoothstep(.7,0.,vD.x-y)*(plat?0.:1.)*step(y,vD.x));if(y<-.05)k=vec3(.38,.36,.33);
if(!plat&&vM.w>=0.){/* guirlande sous le toit */float g=vT.w*8.;float no=step(.16,fract(g));vec2 u=vec2(fract(vF.x/.42)-.5,(y-vD.x+.02)/.42);float b=smoothstep(.40,.10,length(u));float lo=smoothstep(35.,140.,d);b=mix(b,(1.-smoothstep(.0,.5,abs(u.y)))*.32,lo);int sc=int(fract(g*3.7)*5.);float i=floor(vF.x/.42);vec3 lc=sc==0||sc==1?uLux[0]:sc==2?uLux[1+int(mod(i,4.))]:sc==3?(mod(i,2.)<.5?uLux[1]:uLux[5]):(mod(i,2.)<.5?uLux[3]:uLux[5]);li+=lc*b*no*mix(.5*uSoir,.9,uNuit);}
ng=n;n=bosse(n,vW,z);}
vec3 c=k*(lum(n,sh,ao)+nui(vW,n,vY));if(gl>.01){vec3 f=reflect(e,ng);float fr=.08+.75*pow(1.-max(dot(-e,ng),0.),4.);vec3 s=mix(uHor,uZen,smoothstep(0.,.6,f.y))*(f.y<-.02?.35:1.);c=mix(c,s,gl*fr)+uSunC*pow(max(dot(f,uSun),0.),260.)*gl*3.*sh;}
/* haut des tours : corniche \xE9clair\xE9e */if(plat&&uNuit>.5&&vD.x>45.&&vF.z<.5)c+=mix(vec3(1.,.8,.5),vec3(.5,.7,1.),step(.6,id))*.30*smoothstep(vD.x-4.,vD.x-.5,y);
gl_FragColor=vec4(tone(air(c+li,r)),1.);}`),y=512,C=new Map,I=new Map,L={3:[[176,150,126],[150,96,78],[206,198,184]],4:[[190,180,164],[142,92,74],[168,172,174],[120,126,132]],5:[[176,160,138],[150,98,80]]};for(let E=0;E<r.length;E++){let U=r[E].i*s,R=Math.floor((n[U]+i.WX/2)/y)*100+Math.floor((n[U+1]+i.WZ/2)/y),B=C.get(R);B||C.set(R,B=[]),B.push(E)}let p=[];for(let E of C.values()){let U=0,R=0;for(let B of E)U+=n[r[B].i*s],R+=n[r[B].i*s+1];U=Math.round(U/E.length),R=Math.round(R/E.length),p.push({l:E,x:U,z:R,r:Math.max(...E.map(B=>Math.hypot(n[r[B].i*s]-U,n[r[B].i*s+1]-R)))+30,M:null})}let g=E=>{let U=[],R=[],B=[],k=[],q=[],Y=1e9,$=-1e9;for(let W of E.l){let J=r[W],j=J.i*s,K=n[j+7],V=i.socle(W),Z=U.length/4;if(K<3){let Q=o.leger(W);for(let X of Q.V)i.ote.has(X.b)||(U.push(X.x-E.x,X.z-E.z,X.hl,X.hw),R.push(X.a,X.y1,V-J.mn+.5,X.rise),B.push(X.rv,X.hip||0,V,0),k.push(...Q.S.c,Q.S.m),q.push(...Q.S.toit,qe(W,4,4)*255),$=Math.max($,V+X.y1+X.rise))}else for(let Q=J.i;Q<J.i+J.n;Q++){let X=Q*s;if(i.ote.has(X))continue;let te=Math.max(n[X+5],3),z=L[K],P=qe(W,5,5),le=K===5||K===3&&te<9,de=Math.max(n[X+2],n[X+3])/2,ne=Math.min(n[X+2],n[X+3])/2;U.push(n[X]-E.x,n[X+1]-E.z,de,ne),R.push(n[X+4]+(n[X+2]>=n[X+3]?0:Math.PI/2),te,V-J.mn+.6,le?Math.min(ne*(K===5?1:.5),7):.02),B.push(0,0,V,le?0:1),k.push(...z[P*z.length|0],te>20?4:P<.5?2:4),q.push(96,94,92,qe(W,4,4)*255),$=Math.max($,V+te+7)}Y=Math.min(Y,J.mn-1),I.set(W,[E,Z,U.length/4-Z])}let N=new Tn;N.index=T.index,N.setAttribute("position",T.attributes.position),N.setAttribute("nm",T.attributes.nm),E.A=new Float32Array(U),E.A0=E.A.slice(),E.at=new Lt(E.A,4),N.setAttribute("a",E.at),N.setAttribute("b",new Lt(new Float32Array(R),4)),N.setAttribute("e",new Lt(new Float32Array(B),4)),N.setAttribute("mu",new Lt(new Uint8Array(k),4,!0)),N.setAttribute("to",new Lt(new Uint8Array(q),4,!0)),N.instanceCount=U.length/4,N.boundingSphere=new nn(new ce(0,(Y+$)/2,0),Math.hypot(E.r+30,($-Y)/2)),E.M=new ft(N,M),E.M.position.set(E.x,0,E.z),E.M.updateMatrixWorld(),E.M.matrixAutoUpdate=!1,E.M.receiveShadow=!0,e.add(E.M);for(let W of E.l)h.get(W)&&x(W,!0)},x=(E,U)=>{let R=I.get(E);if(!R)return;let[B,k,q]=R;for(let Y=k;Y<k+q;Y++)B.A[Y*4+3]=U?0:B.A0[Y*4+3];B.at.needsUpdate=!0},v=null,w=[],F=0;return{m:d,ml:M,pm:f,px:l,P:o,R:a,get n(){return F},cache:()=>h,get nb(){return h.size},get tri(){let E=0;for(let U of h.values())E+=U.tri;return E},tout(){for(let E of p)E.M||g(E)},maj(E,U,R,B,k=1){let q=performance.now(),Y=a*k,$=0;if(!v||U||Math.hypot(v.x-E.x,v.z-E.z)>6){v={x:E.x,z:E.z},w=[];let N=new Set;i.autour(E.x,E.z,Y,W=>{let J=i.GI[W/s],j=r[J];if(N.has(J)||n[j.i*s+7]>2)return;N.add(J);let K=Math.hypot(n[j.i*s]-E.x,n[j.i*s+1]-E.z);K<Y&&w.push([K,J])}),w.sort((W,J)=>W[0]-J[0]);for(let[W,J]of h)Math.hypot(J.q.x-E.x,J.q.z-E.z)>Y+25&&(c.remove(J.M),J.M.geometry.dispose(),J.L&&(c.remove(J.L),J.L.geometry.dispose()),h.delete(W),x(W,!1),F++)}for(let[N,W]of w)if(!h.has(W)){if(!U&&performance.now()-q>B){$++;continue}if(i.ote.has(r[W].i*s))continue;let J=o.plan(W);if(!J.S)continue;h.set(W,m(J)),x(W,!0),F++}for(let N of h.values()){let W=Math.hypot(N.q.x-E.x,N.q.z-E.z);N.M.castShadow=W<62,N.L&&(N.L.visible=nt.uNuit.value>0||W<90)}for(let N of p){let W=Math.hypot(N.x-E.x,N.z-E.z)-N.r;W<R&&!N.M&&(U||performance.now()-q<B*2?g(N):$++),N.M&&(N.M.visible=W<R,N.M.castShadow=W<60)}return $}}}var Lh={vs:`#include <common>
#include <shadowmap_pars_vertex>`,fs:`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`},Dh=(i,e,t,n)=>new xt({lights:!0,...i,uniforms:{..._n.clone(Oe.lights),...nt,...e},vertexShader:Lh.vs+t,fragmentShader:Lh.fs+`
`+Et+n});function Uh(i,e,t){let n=Dh({side:2,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4},{Q:{value:t.Q}},`
attribute float f;varying float vF;varying vec2 v;varying vec3 vW;void main(){v=uv;vF=f;vec4 worldPosition=modelMatrix*vec4(position,1.);vW=worldPosition.xyz;vec3 transformedNormal=normalMatrix*vec3(0.,1.,0.);
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,`
varying float vF;varying vec2 v;varying vec3 vW;uniform sampler2D Q;void main(){vec3 r=vW-cameraPosition,e=normalize(r);float t=uTime;vec2 p=vec2(v.x*.55,v.y*.28);vec4 a=texture2D(Q,p*.35+vec2(0.,t*.16)),b=texture2D(Q,p*.9+vec2(.3,t*.31));vec3 n=normalize(vec3((a.b-.5)*.8+(b.b-.5)*.6,1.,(a.a-.5)*.8+(b.a-.5)*.6));float ed=1.-abs(v.x),sh=getShadowMask()*om(vW),foam=smoothstep(.72,.95,b.g*.55+a.r*.5+(1.-ed)*.12);
vec3 f=reflect(e,n);float fr=.03+.55*pow(1.-max(dot(-e,n),0.),4.);vec4 g=texture2D(Q,vW.xz/1.7);vec3 k=mix(vec3(.040,.050,.036),vec3(.105,.100,.070),g.g*(1.-ed*.6))*(lum(n,sh,.9)+nui(vW,n,0.));k=mix(k,mix(uHor,uZen,.6)*.55,fr)+uSunC*pow(max(dot(f,uSun),0.),160.)*1.6*sh;k=mix(k,vec3(.8)*lum(n,sh,1.),foam*.75);k=mix(k,vec3(.75,.82,.92)*(lum(vec3(0.,1.,0.),sh,1.)+nui(vW,vec3(0.,1.,0.),0.)),smoothstep(.45,.05,ed+a.r*.3-.15));
gl_FragColor=vec4(tone(air(k,r)),smoothstep(0.,.30,ed+(g.r-.5)*.5)*.95*vF);}`),s=new Map,r=256;for(let h of i.ruisseaux){let c=0;for(let l=1;l<h.length;l++){let[d,f]=h[l-1],[m,b]=h[l],S=Math.hypot(m-d,b-f);if(S<.5)continue;let _=Math.ceil(S/2.5);for(let u=0;u<_;u++){let T=Ne(d,m,u/_),M=Ne(f,b,u/_),y=Math.floor(T/r)*1e3+Math.floor(M/r),C=s.get(y);C||s.set(y,C=[]),C.push([T,M,Ne(d,m,(u+1)/_),Ne(f,b,(u+1)/_),c,c+S/_]),c+=S/_}}}let o=new Map,a=1;return{m:n,proche(h,c){let l=99,d=Math.floor(h/r),f=Math.floor(c/r);for(let m=d-1;m<=d+1;m++)for(let b=f-1;b<=f+1;b++)for(let S of s.get(m*1e3+b)||[])l=Math.min(l,Math.hypot(S[0]-h,S[1]-c));return l},maj(h){let c=Math.floor(h.x/r),l=Math.floor(h.z/r);for(let d of o.values())d.visible=!1;for(let d=c-a;d<=c+a;d++)for(let f=l-a;f<=l+a;f++){let m=d*1e3+f,b=s.get(m);if(!b)continue;let S=o.get(m);if(!S){let _=[],u=[],T=[],M=[];for(let[C,I,L,p,g,x]of b){let v=L-C,w=p-I,F=Math.hypot(v,w),E=-w/F,U=v/F,R=_.length/3;for(let[B,k,q]of[[C,I,g],[L,p,x]]){let Y=.75+.4*qe(Math.round(q),3,3),$=i.lisse(B,k)-.36,N=i.proche(B,k,9),W=N.k<0?1:kt(i.HALF[N.k]+.2,i.HALF[N.k]+2.4,N.d);for(let J of[-1,1])_.push(B+E*J*Y,$,k+U*J*Y),u.push(J,q),M.push(W)}T.push(R,R+1,R+2,R+2,R+1,R+3)}let y=new ut;y.setAttribute("position",new $e(new Float32Array(_),3)),y.setAttribute("uv",new $e(new Float32Array(u),2)),y.setAttribute("f",new $e(new Float32Array(M),1)),y.setIndex(T),y.computeBoundingSphere(),S=new ft(y,n),S.receiveShadow=!0,S.renderOrder=2,e.add(S),o.set(m,S)}S.visible=!0}}}}function Nh(i,e,t){let n={b:.93,t:.6,r:.325,x:[1.42,-1.36],S:[[2.29,.6,.6],[2.27,.72,.74],[2.16,.8,.84],[1.9,.86,.885],[1.5,.91,.905],[1.08,.955,.915],[.74,1.16,.915],[.36,1.37,.915],[0,1.445,.915],[-.45,1.46,.915],[-.95,1.42,.915],[-1.38,1.28,.915],[-1.72,1.09,.91],[-1.98,1.03,.895],[-2.2,.98,.85],[-2.29,.82,.78],[-2.31,.6,.66]]},s={b:1.06,t:.66,r:.37,x:[1.42,-1.4],S:[[2.3,.66,.64],[2.29,.84,.78],[2.2,.97,.87],[1.95,1.03,.92],[1.5,1.07,.945],[1.05,1.1,.95],[.74,1.3,.95],[.36,1.55,.95],[0,1.67,.95],[-.6,1.71,.95],[-1.3,1.69,.95],[-1.8,1.62,.94],[-2.02,1.46,.93],[-2.16,1.18,.91],[-2.24,1.02,.88],[-2.3,.84,.82],[-2.31,.64,.72]]},r=m=>{let{b,t:S,S:_}=m,u=[],T=[],M=[],y=[],C=5,I=Math.max(..._.map(U=>U[1])),L=([U,R,B])=>{let k=je((R-b-.02)/(I-b),0,1),q=Math.min(R-.03,b),Y=Ne(B*.9,S,k),$=[[.27,B*.86],[.31,B*.955],[.46,B*.99],[Math.min(q,.7),B],[q-.02,B*.985],[q,B*.955]];k>.02?$.push([Ne(q,R,.5),Ne(B*.955,Y,.52)],[R-.075*k-.012,Y+.012]):$.push([q+.008,B*.9],[R-.012,B*.8]);for(let N=1;N<=C;N++){let W=N/C*Math.PI/2;$.push([R-.075*k-.012+Math.sin(W)*(.075*k+.024*(1-k)+.012),(k>.02?Y+.012:B*.8)*(N===C?0:1-Math.sin(W*.98)**3*.62*(k>.02,1))])}return $.map(([N,W])=>[U,N,W])},p=_.map(L),g=p[0].length,x=(U,R)=>U.map(B=>[B[0]+R,Ne(B[1],.55,.04),0]),v=[x(p[0],.015),...p,x(p[p.length-1],-.015)];for(let U of[1,-1]){let R=u.length/3;for(let B of v)for(let k of B)u.push(k[0],k[1],k[2]*U);for(let B=0;B<v.length-1;B++)for(let k=0;k<g-1;k++){let q=R+B*g+k,Y=q+g;U>0?M.push(q,q+1,Y,Y,q+1,Y+1):M.push(q,Y,q+1,Y,Y+1,q+1)}}let w=new ut;w.setAttribute("position",new $e(new Float32Array(u),3)),w.setIndex(M),w.computeVertexNormals();let F=w.attributes.normal.array;for(let U=0;U<u.length/3;U++)y.push(F[U*3],F[U*3+1],U%g===g-1?0:F[U*3+2],0);for(let U of[1,-1]){for(let B of m.x)for(let[Y,$,N,W]of[[1,1,.83-.16,.93-.03],[1,.9,.93-.03,.93],[.9,.72,.93,.93-.005],[.72,0,.93-.012,.93-.045]]){let J=u.length/3;for(let j=0;j<=22;j++){let K=j/22*6.2832,V=Math.cos(K),Z=Math.sin(K),Q=Math.abs(Y-$)<.01;for(let[X,te]of[[Y,N],[$,W]])u.push(B+V*m.r*X,m.r+Z*m.r*X,te*U),y.push(Q?V:0,Q?Z:0,Q?0:U,1);if(j){let X=J+j*2;U>0?M.push(X-2,X,X-1,X-1,X,X+1):M.push(X-2,X-1,X,X-1,X+1,X)}}}((B,k,q,Y,$,N)=>{let W=u.length/3,J=new Xn(1,10,7),j=J.attributes.position;for(let K=0;K<j.count;K++)u.push(B+j.getX(K)*Y,k+j.getY(K)*$,q*U+j.getZ(K)*N),y.push(j.getX(K),j.getY(K),j.getZ(K),2);for(let K of J.index.array)M.push(W+K)})(.7,b+.09,m.S[6][2]+.1,.07,.075,.1)}let E=new ut;return E.setAttribute("position",new $e(new Float32Array(u),3)),E.setAttribute("nm",new $e(new Float32Array(y),4)),E.setIndex(M),E},o=t.low?24:60,a=[[.52,.53,.54],[.028,.028,.032],[.7,.7,.69],[.12,.13,.145],[.25,.018,.018],[.03,.065,.17],[.28,.28,.28],[.085,.11,.085],[.34,.3,.24]],h=[n,s].map((m,b)=>{let S=Dh({side:2},{Q:{value:t.Q},uV:{value:new vt(m.b,Math.max(...m.S.map(u=>u[1])),m.r,b)}},`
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
vec3 nn=normalize(n+vec3(texture2D(Q,vW.xz*.8).b-.5,0.,texture2D(Q,vW.xz*.8).a-.5)*.7);c=mix(c,vec3(.80,.86,.95)*(lum(nn,sh,1.)+nui(vW,nn,1.)),ne);gl_FragColor=vec4(tone(air(c,r)),1.);}`.replace("nm_x(0.)","n.y")),_=new ci(r(m),S,o);return _.instanceColor=new Lt(new Float32Array(o*3),3),_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,_.count=0,e.add(_),_}),c=new Nt,l=null,d=i.lines.filter(m=>m.k===2),f=170;return{L:h,maj(m,b){if(l&&!b&&Math.hypot(l.x-m.x,l.z-m.z)<25)return;l={x:m.x,z:m.z};let S=Math.round(m.x/64)*64,_=Math.round(m.z/64)*64,u=[0,0];for(let M of h)M.position.set(S,0,_),M.updateMatrixWorld();let T=(M,y,C,I,L)=>{let p=L*71%1<.62?1:0;if(u[p]>=o)return;let g=i.h(M-C*1.4,y-I*1.4),x=i.h(M+C*1.4,y+I*1.4);c.position.set(M-S,(g+x)/2+.01,y-_),c.rotation.order="YXZ",c.rotation.set(0,-Math.atan2(I,C),Math.atan2(x-g,2.8)),c.scale.set(.98+L*53%1*.07,.97+L*31%1*.07,1),c.updateMatrix(),h[p].setMatrixAt(u[p],c.matrix),h[p].instanceColor.setXYZ(u[p]++,...a[(L*997|0)%a.length])};for(let[M,y,C,I,L]of i.allees){if(L<3||Math.hypot(M-m.x,y-m.z)>f)continue;let p=Math.hypot(C-M,I-y),g=qe(Math.round(M*5),Math.round(y*5),62);if(g>.46||p<9.5)continue;let x=(C-M)/p,v=(I-y)/p,w=L>5?(g*40%1<.5?1:-1)*1.28:0,F=3.5+g*90%1*.8,E=M+x*F-v*w,U=y+v*F+x*w;if(i.passe(E,U,3)||i.dedans(E,U,.95))continue;let R=g*17%1<.6?-1:1;T(E,U,x*R,v*R,g)}d.forEach(M=>{for(let y=1;y<M.p.length;y++){let[C,I]=M.p[y-1],[L,p]=M.p[y],g=Math.hypot(L-C,p-I);if(Math.min(C,L)<m.x+f&&Math.max(C,L)>m.x-f&&Math.min(I,p)<m.z+f&&Math.max(I,p)>m.z-f)for(let x=8;x<g-8;x+=7)for(let v of[-1,1]){let w=Ne(C,L,x/g),F=Ne(I,p,x/g),E=qe(Math.round(w*3),Math.round(F*3),v+60);if(E>.055||Math.hypot(w-m.x,F-m.z)>f||i.ville(w,F)<.35)continue;let U=(L-C)/g,R=(p-I)/g,B=w-R*v*3.35,k=F+U*v*3.35;if(i.passe(B,k,2.6)||i.passe(B+U*1.7,k+R*1.7,2.4)||i.passe(B-U*1.7,k-R*1.7,2.4)||i.dedans(B,k,1)||i.entree(B,k)||i.entree(B+U*2.4,k+R*2.4)||i.entree(B-U*2.4,k-R*2.4))continue;let q=i.proche(B,k,5,(Y,$)=>$<0&&Y>=2);q.k===3&&q.d<7||T(B,k,U*v,R*v,E*17%1)}}}),h.forEach((M,y)=>{M.count=u[y],M.instanceMatrix.needsUpdate=M.instanceColor.needsUpdate=!0})}}}function Fh(){let e=new Float32Array(65536),t=new Float32Array(256*256),n=new Uint8Array(256*256*4);for(let o=0,a=8,h=.5;o<5;o++,a*=2,h*=.55)for(let c=0,l=0;c<256;c++){let d=c*a/256,f=d|0,m=d-f,b=m*m*(3-2*m);for(let S=0;S<256;S++,l++){let _=S*a/256,u=_|0,T=_-u,M=T*T*(3-2*T),y=(C,I)=>qe(C%a,I%a,o);e[l]+=h*((y(u,f)*(1-M)+y(u+1,f)*M)*(1-b)+(y(u,f+1)*(1-M)+y(u+1,f+1)*M)*b)}}for(let[o,a,h]of[[15,12,1],[37,20,.75]])for(let c=0,l=0;c<256;c++)for(let d=0;d<256;d++,l++){let f=d*o/256,m=c*o/256,b=f|0,S=m|0,_=0;for(let u=-1;u<2;u++)for(let T=-1;T<2;T++){let M=(b+T+o)%o,y=(S+u+o)%o,C=qe(M,y,a+2);C<.38||(_=Math.max(_,1-Math.hypot(b+T+qe(M,y,a)-f,S+u+qe(M,y,a+1)-m)/(.35+.75*C)-(e[l]-.56)*.9))}t[l]=Math.max(t[l],je(_*1.35*h,0,1))}for(let o=0;o<256*256;o++)t[o]=je(t[o]*.72+(e[o]-.56)*1.3+.22,0,1);let s=(o,a)=>{let h=(a+256)%256*256+(o+256)%256;return e[h]*1.7+t[h]*.55};for(let o=0,a=0;o<256;o++)for(let h=0;h<256;h++,a++)n.set([je((e[a]-.56)*1.7+.5,0,1)*255,t[a]*255,je(.5+(s(h-1,o)-s(h+1,o))*1.6,0,1)*255,je(.5+(s(h,o-1)-s(h,o+1))*1.6,0,1)*255],a*4);let r=new En(n,256,256);return r.wrapS=r.wrapT=Vn,r.minFilter=$t,r.magFilter=Pt,r.generateMipmaps=!0,r.needsUpdate=!0,r}function Oh(i,e){let n=[[136,0],[1100,0]].map(([o])=>{let a=document.createElement("canvas");a.width=a.height=1024;let h=new Ai(a);return h.flipY=!1,h.generateMipmaps=!0,h.minFilter=$t,h.anisotropy=e.low?2:6,h.colorSpace=Kt,{s:o,k:a,g:a.getContext("2d",{alpha:!1}),t:h,u:{value:new ce(1e9,0,1/o)}}}),s=i.lines.map(o=>{let a=[1e9,1e9,-1e9,-1e9];for(let[c,l]of o.p)a[0]=Math.min(a[0],c),a[1]=Math.min(a[1],l),a[2]=Math.max(a[2],c),a[3]=Math.max(a[3],l);let h=o.k<2?o.p.map(([c,l],d)=>{if(!d)return!1;let[f,m]=o.p[d-1];return i.proche((c+f)/2,(l+m)/2,3.2,(b,S)=>S>=0).k>=0}):null;return{...o,b:a,hide:h}}),r=(o,a,h)=>{let{g:c,s:l}=o,d=1024/l;l<500&&e.plans&&e.plans.zone(a-l/2,h-l/2,a+l/2,h+l/2),a=Math.round(a*d)/d,h=Math.round(h*d)/d;let f=a-l/2,m=h-l/2,b=T=>Math.max(T*d,1.1),S=(T,M,y,C=1)=>{c.strokeStyle=y,c.globalAlpha=C,c.lineWidth=b(M),c.beginPath();for(let I of s)!T.includes(I.k)||I.b[0]>f+l+9||I.b[2]<f-9||I.b[1]>m+l+9||I.b[3]<m-9||I.p.forEach(([L,p],g)=>g&&!(I.hide&&I.hide[g])?c.lineTo((L-f)*d,(p-m)*d):c.moveTo((L-f)*d,(p-m)*d));c.stroke()};c.globalCompositeOperation="source-over",c.globalAlpha=1,c.fillStyle="#000",c.fillRect(0,0,1024,1024),c.lineCap=c.lineJoin="round";let _=s.filter(T=>T.k>=2&&T.b[0]<f+l+9&&T.b[2]>f-9&&T.b[1]<m+l+9&&T.b[3]>m-9),u=(T,M,y,C)=>{c.strokeStyle=C,c.lineWidth=b(y),c.beginPath();for(let I of _)if(I.k===T){I.u=I.u||I.p.map(([L,p])=>i.ville(L,p)>.22?1:0);for(let L=1;L<I.p.length;L++)Math.max(I.u[L],I.u[L-1])===M&&(c.moveTo((I.p[L-1][0]-f)*d,(I.p[L-1][1]-m)*d),c.lineTo((I.p[L][0]-f)*d,(I.p[L][1]-m)*d))}c.stroke()};u(3,0,15.5,"#900"),u(2,0,7.6,"#900"),u(3,1,19,"#00f"),u(2,1,14.2,"#00f"),u(3,1,16.3,"#000"),u(2,1,11.5,"#000"),u(3,0,13.2,"#0f0"),u(2,0,6,"#0a0");for(let[T,M]of[[4.4,"#0f0"],[3.2,"#0a0"],[1.9,"#0f0"],[.8,"#0a0"]])u(2,0,T,M);c.strokeStyle="#00f",c.lineCap="butt";for(let[T,M,y,C,I]of i.allees)Math.max(T,y)<f||Math.min(T,y)>f+l||Math.max(M,C)<m||Math.min(M,C)>m+l||(c.lineWidth=b(I),c.beginPath(),c.moveTo((T-f)*d,(M-m)*d),c.lineTo((y-f)*d,(C-m)*d),c.stroke());c.lineCap="round",u(3,1,13.2,"#0f0"),u(2,1,8.4,"#0a0");for(let[T,M]of[[5.9,"#0c0"],[5.4,"#0f0"],[4.6,"#0c0"],[4.1,"#0a0"],[2.6,"#0c0"],[2.1,"#0f0"],[1.4,"#0c0"],[.9,"#0a0"]])u(2,1,T,M);c.globalCompositeOperation="lighten",S([0],2.6,"#f00",.35),S([0],1.5,"#f00",.7),S([0],.9,"#f00");for(let T of s)if(!(T.k!==1||T.b[0]>f+l+9||T.b[2]<f-9||T.b[1]>m+l+9||T.b[3]<m-9))for(let M=1;M<T.p.length;M++){if(T.hide[M])continue;let[y,C]=T.p[M-1],[I,L]=T.p[M];c.globalAlpha=1,c.strokeStyle=i.ville((y+I)/2,(C+L)/2)>.3?"#00f":"#f00",c.lineWidth=b(1.7),c.beginPath(),c.moveTo((y-f)*d,(C-m)*d),c.lineTo((I-f)*d,(L-m)*d),c.stroke()}for(let[T,M]of[[2.1,.3],[1.25,.7],[.75,1]]){c.globalAlpha=M;for(let[y,C]of[["#f00",0],["#00f",1]]){c.strokeStyle=y,c.lineWidth=b(C?1.8:T),c.beginPath();let I=!1;for(let L=0;L<=i.N;L++){let p=L%i.N,g=i.px[p],x=i.pz[p],v=g>f-6&&g<f+l+6&&x>m-6&&x<m+l+6&&i.sol[p]<2&&(i.sol[p]===1&&i.ville(g,x)>.3?1:0)===C;v&&(I?c.lineTo((g-f)*d,(x-m)*d):c.moveTo((g-f)*d,(x-m)*d)),I=v}c.stroke()}}d>3&&(c.globalAlpha=.95,c.setLineDash([3*d,9*d]),S([3],.16,"#fff",.95),c.setLineDash([])),c.globalAlpha=1,o.t.needsUpdate=!0,o.u.value.set(a,h,1/l),o.x=a,o.z=h};return{L:n,maj(o,a,h,c){n.forEach((l,d)=>{let f=d?0:26,m=o+h*f,b=a+c*f;(l.x===void 0||Math.hypot(m-l.x,b-l.z)>l.s*(d?.16:.13))&&r(l,m,b)})}}}var h0=`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`,u0=`#include <common>
#include <shadowmap_pars_vertex>`;function Bh(i,e){return new xt({lights:!0,side:dn,uniforms:{..._n.clone(Oe.lights),...nt,Q:{value:e.Q},Ph:{value:null},Dt:{value:null},Lc:{value:e.sols.c},Ln:{value:e.sols.n},C0:{value:e.E.L[0].t},C1:{value:e.E.L[1].t},k0:e.E.L[0].u,k1:e.E.L[1].u,uB:{value:new vt(i.WX,i.WZ,e.merc,0)},uMoy:{value:e.sols.moy}},vertexShader:`${u0}
attribute float urb;varying vec3 vW,vN;varying vec2 vL;varying float vU;uniform vec4 uB;
void main(){vec3 transformed=position,objectNormal=normal;vec3 transformedNormal=normalMatrix*objectNormal;vec4 worldPosition=modelMatrix*vec4(transformed,1.);vW=worldPosition.xyz;vL=position.xz;vN=normal;vU=urb;gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);
#include <shadowmap_vertex>
}`,fragmentShader:`precision highp sampler2DArray;
${h0}
${Et}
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
gl_FragColor=vec4(tone(air(c,rel)),1.);}`})}function zh(i,e,t,n){let s=n.low?20:32,r=24,o=8,a=new en,h=new Map,c=[];t.add(a);{let u=s+3,T=(M,y)=>(y+1)*u+M+1;for(let M=-1;M<=s;M++)for(let y=-1;y<=s;y++)c.push(T(y,M),T(y,M+1),T(y+1,M),T(y+1,M),T(y,M+1),T(y+1,M+1))}let l=new $e(new Uint16Array(c),1),d=-Math.ceil(i.WX/2/3072)*3072,f=-Math.ceil(i.WZ/2/3072)*3072,m=(u,T,M)=>{let y=M/s,C=s+3,I=M<=96,L=new Float32Array(C*C*3),p=new Float32Array(C*C*3),g=new Float32Array(C*C),x=new Float32Array((C+2)*(C+2)),v=1e9,w=-1e9;for(let R=-2;R<=s+2;R++)for(let B=-2;B<=s+2;B++){let k=x[(R+2)*(C+2)+B+2]=M>400?i.vite(u+B*y,T+R*y):i.h(u+B*y,T+R*y,I);v=Math.min(v,k),w=Math.max(w,k)}let F=(R,B)=>x[(B+2)*(C+2)+R+2];for(let R=-1,B=0;R<=s+1;R++)for(let k=-1;k<=s+1;k++,B++){let q=je(k,0,s),Y=je(R,0,s),$=k<0||R<0||k>s||R>s,N=F(q,Y)-v-($?y*.9+.3:0),W=F(q-1,Y)-F(q+1,Y),J=F(q,Y-1)-F(q,Y+1),j=Math.hypot(W,2*y,J);L.set([q*y,N,Y*y],B*3),p.set([W/j,2*y/j,J/j],B*3),g[B]=M>800?0:i.ville(u+q*y,T+Y*y)}let E=new ut;E.setAttribute("position",new $e(L,3)),E.setAttribute("normal",new $e(p,3)),E.setAttribute("urb",new $e(g,1)),E.setIndex(l),E.boundingSphere=new nn(new ce(M/2,(w-v)/2,M/2),Math.hypot(M/2,(w-v)/2,M/2)+2);let U=new ft(E,e);return U.position.set(u,v,T),U.receiveShadow=!0,U.castShadow=!1,U.updateMatrixWorld(),U.matrixAutoUpdate=!1,U.visible=!1,a.add(U),{m:U,s:M,y:(v+w)/2,used:0}},b=0,S=0,_=(u,T,M,y,C)=>{let I=M+","+u+","+T,L=h.get(I);if(!L){if(!y&&performance.now()-C>n.budget)return S++,null;h.set(I,L=m(u,T,M))}return L.used=b,L};return{G:a,get todo(){return S},maj(u,T){b++,S=0;let M=performance.now(),y=[],C=n.low?1.5:1.9,I=(L,p,g)=>{if(L>i.WX/2||p>i.WZ/2||L+g<-i.WX/2||p+g<-i.WZ/2)return!0;let x=Math.max(L-u.x,0,u.x-L-g),v=Math.max(p-u.z,0,u.z-p-g),w=Math.hypot(x,v);if(g>r&&w<g*C){let E=g/2,U=[[L,p],[L+E,p],[L,p+E],[L+E,p+E]],R=y.length,B=!0;for(let[q,Y]of U.sort(($,N)=>Math.hypot($[0]+E/2-u.x,$[1]+E/2-u.z)-Math.hypot(N[0]+E/2-u.x,N[1]+E/2-u.z)))B=I(q,Y,E)&&B;if(B)return!0;y.length=R;let k=_(L,p,g,!0,M);return y.push(k),!0}let F=_(L,p,g,T,M);return F?(y.push(F),!0):!1};for(let L=d;L<i.WX/2;L+=3072)for(let p=f;p<i.WZ/2;p+=3072)I(L,p,3072);for(let L of h.values())L.m.visible=!1;for(let L of y)L.m.visible=!0;if(h.size>900)for(let[L,p]of[...h].sort((g,x)=>g[1].used-x[1].used).slice(0,250))p.used<b-5&&(a.remove(p.m),p.m.geometry.dispose(),h.delete(L));return y.length}}}function kh(i,e,t){let{xs:n,zs:s,us:r,vs:o,HF:a,keep:h}=i.far,c=n.length,l=c*s.length,d=new Float32Array(l*3),f=new Float32Array(l*2),m=[];for(let u=0,T=0;u<s.length;u++)for(let M=0;M<c;M++,T++)d.set([n[M],a[T],s[u]],T*3),f.set([r[M],o[u]],T*2);for(let u=0;u<s.length-1;u++)for(let T=0;T<c-1;T++)if(h(T,u)){let M=u*c+T;m.push(M,M+c,M+1,M+1,M+c,M+c+1)}let b=new ut;b.setAttribute("position",new $e(d,3)),b.setAttribute("uv",new $e(f,2)),b.setIndex(m),b.computeVertexNormals();let S=new xt({side:dn,uniforms:{...nt,map:{value:null}},vertexShader:"varying vec2 v;varying vec3 w,n;void main(){v=uv;w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;varying vec3 w,n;uniform sampler2D map;${Et}void main(){vec3 r=w-cameraPosition,k=texture2D(map,v,smoothstep(4000.,12000.,length(r))*1.4).rgb;gl_FragColor=vec4(tone(air(k*(lum(normalize(n),1.,1.)*.95+uNuit*vec3(1.,.60,.30)*.20*smoothstep(260.,60.,w.y)*smoothstep(15000.,3000.,abs(w.x+1200.))),r)),1.);}`}),_=new ft(b,S);return _.frustumCulled=!1,e.add(_),S}function pc(){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;let e;try{e=new i}catch{return null}let t=e.createGain(),n=e.createDynamicsCompressor();t.gain.value=0,t.connect(n),n.connect(e.destination);let s=e.sampleRate,r=Math.random,o=(v,w,F=1)=>{let E=e.createBuffer(F,s*v|0,s);for(let U=0;U<F;U++)w(E.getChannelData(U),U);return E},a=o(3,v=>{for(let w=0;w<v.length;w++)v[w]=r()*2-1}),h=o(7,v=>{let w=0,F=0,E=0;for(let B=0;B<v.length;B++){let k=r()*2-1;w=.997*w+k*.03,F=.97*F+k*.1,E=.8*E+k*.2,v[B]=(w*2.4+F*.7+E*.25)*.6}let U=s*.4|0,R=v.length;for(let B=0;B<U;B++){let k=B/U;v[R-U+B]=v[R-U+B]*(1-k)+v[B]*k}},2),c=e.createConvolver();c.buffer=o(1.8,v=>{for(let w=0;w<v.length;w++){let F=w/v.length;v[w]=(r()*2-1)*Math.pow(1-F,3.5)*(w<s*.03?0:1)}},2);let l=e.createGain();l.gain.value=.22,c.connect(l),l.connect(t);let d=(v,w,F,E)=>{let U=e.createBufferSource(),R=e.createBiquadFilter(),B=e.createGain();U.buffer=v,U.loop=!0,U.loopEnd=v.duration-(v===h?.4:0),R.type=w,R.frequency.value=F,R.Q.value=E,B.gain.value=0;let k=e.createBiquadFilter();return k.type="highpass",k.frequency.value=95,U.connect(R),R.connect(k),k.connect(B),B.connect(t),U.start(0,r()*2),{f:R.frequency,g:B.gain,s:U}},f=d(h,"lowpass",420,.4),m=d(a,"bandpass",3800,.5),b=d(a,"bandpass",1500,.45),S=d(h,"bandpass",420,.6),_=d(h,"lowpass",150,.3),u=(v,w,F,E,U,R="sine",B=0)=>{let k=e.createOscillator(),q=e.createGain();k.type=R,k.frequency.setValueAtTime(w,v),k.frequency.exponentialRampToValueAtTime(Math.max(20,F),v+E),q.gain.setValueAtTime(0,v),q.gain.linearRampToValueAtTime(U,v+.004),q.gain.exponentialRampToValueAtTime(1e-4,v+E),k.connect(q);let Y=q;if(B&&e.createStereoPanner){let $=e.createStereoPanner();$.pan.value=B,q.connect($),Y=$}return Y.connect(t),k.start(v),k.stop(v+E+.02),Y},T=(v,w,F,E,U,R,B=0,k="bandpass")=>{let q=e.createBufferSource(),Y=e.createBiquadFilter(),$=e.createGain();q.buffer=a,Y.type=k,Y.frequency.value=w,Y.Q.value=F,$.gain.setValueAtTime(0,v),$.gain.linearRampToValueAtTime(R,v+E),$.gain.exponentialRampToValueAtTime(1e-4,v+E+U),q.connect(Y),Y.connect($);let N=$;if(e.createStereoPanner){let W=e.createStereoPanner();W.pan.value=B,$.connect(W),N=W}N.connect(t),q.start(v,r()*2.5),q.stop(v+E+U+.02)},M=(v,w,F)=>{let E=e.currentTime+.005,U=w*.16;if(F*=.8+r()*.35,v==="neige"){u(E,95,48,.09,.16*F);for(let R=0;R<7;R++)T(E+R*.013+r()*.01,1500+r()*1900,2.2,.004,.03+r()*.03,.15*F*(1-R*.09),U)}else if(v==="dur")u(E,150,62,.07,.24*F),T(E,2300+r()*500,.8,.002,.035,.1*F,U),T(E+.055,3400,.9,.006,.04,.035*F,U);else{u(E,118,50,.085,.25*F),T(E,950+r()*500,.7,.003,.07,.16*F,U);for(let R=0;R<5;R++)T(E+.012+r()*.1,2600+r()*3800,3,.001,.012+r()*.02,.1*F*r(),U)}},y=(v,w)=>{let F=e.currentTime+.01;T(F,w?1750:1050,.9,.1,w?.2:.3,.055*v),T(F,w?3600:2300,.8,.1,w?.16:.24,.02*v)},C=()=>{let v=e.currentTime+.05,w=r()*1.6-.8,F=.016+r()*.045,E=r()*3|0,U=[];if(E===0){let R=3300+r()*900;for(let B=0;B<2+(r()*3|0);B++)U.push(u(v+B*.28,R*(B?.82:1),R*(B?.8:.97),.22,F,"sine",w))}else if(E===1){let R=2600+r()*1200,B=7+(r()*9|0);for(let k=0;k<B;k++)U.push(u(v+k*.075,R*(1.25+.1*(k%2)),R,.055,F*.8,"triangle",w))}else for(let R=0;R<4+(r()*5|0);R++){let B=2100+r()*2300;U.push(u(v+R*(.13+r()*.03),B,B*(.7+r()*.7),.11,F,"sine",w))}for(let R of U)R.connect(c)},I=()=>{let v=e.currentTime+.05,w=r()*1.2-.6;u(v,2900,1750,.95,.02,"sawtooth",w).connect(c)},L=()=>{let v=e.currentTime+.05,w=r()*1.6-.8,F=.02+r()*.02,E=330+r()*50;for(let[U,R]of[[0,.22],[.42,.1],[.6,.1],[1.05,.3],[1.6,.34]])u(v+U,E,E*.94,R,F,"sine",w).connect(c)},p=!1,g=3,x=(v,w,F=.6)=>v.setTargetAtTime(w,e.currentTime,F);return{c:e,sortie:n,get on(){return p},actif(v){p=v,v&&e.resume(),x(t.gain,v?.9:0,.25),v||setTimeout(()=>{!p&&e.state==="running"&&e.suspend()},900)},pas(...v){p&&e.state==="running"&&M(...v)},respire(...v){p&&e.state==="running"&&y(...v)},fermer(){p=!1;try{e.close()}catch{}},maj(v,w){if(!p||e.state!=="running")return;let F=.5+.5*Math.sin(v.t*.37)*Math.sin(v.t*.13+1)+.12*Math.sin(v.t*1.3),E=je(.25+.6*v.vent*F+v.v/30,0,1);x(f.g,.01+.085*E*E*1.2),x(f.f,300+900*E),x(m.g,.001);let U=je(1-v.eau/60,0,1)**2;x(b.g,.03*U),x(S.g,.12*U),x(_.g,.01+.11*v.ville),(g-=w)<0&&(g=(v.nuit?22:9)*(.4+r()*1.6)/(.35+v.arbres),v.nuit?L():r()<.08&&v.ville<.2?I():C())}}}var Hh=Math.PI/180,mc=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Un=(i,e=0)=>i.toLocaleString("fr-FR",{minimumFractionDigits:e,maximumFractionDigits:e}),Gh=()=>new Promise(i=>setTimeout(i)),f0={play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',stop:'<path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/>',son:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z" fill="currentColor"/><path d="M15 9a4.200 4.200 0 0 1 0 6M17.500 6.500a8 8 0 0 1 0 11"/>',muet:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9.500l5 5M20.500 9.500l-5 5"/>',plein:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',x:'<path d="M5 5l14 14M19 5L5 19"/>',lune:'<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>',soleil:'<circle cx="12" cy="12" r="4.200"/><path d="M12 2.500v2.200M12 19.300v2.200M2.500 12h2.200M19.300 12h2.200M5.300 5.300l1.500 1.500M17.200 17.200l1.500 1.500M18.700 5.300l-1.500 1.500M6.800 17.200l-1.500 1.500"/>',regl:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>'},pi=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${f0[i]}</svg>`,Qs=4,gc=80,Vh=i=>Math.log(i/Qs)/Math.log(gc/Qs),d0=i=>Qs*Math.pow(gc/Qs,i),p0=i=>i<7?"Marche":i<11.5?"Footing":i<17?"Course":i<32?"\xC0 v\xE9lo":"Survol",js=null,$n=(i,e)=>new Promise((t,n)=>{let s=new Image;e&&(s.crossOrigin="anonymous"),s.onload=()=>t(s),s.onerror=()=>n(new Error("image "+i.slice(0,60))),s.src=i});async function m0(i,e,t){let n=[0,1,3,4,5,6],s=n.length,r=new Uint8Array(t*t*4*s),o=new Uint8Array(t*t*4*s),a=document.createElement("canvas");a.width=a.height=t;let h=a.getContext("2d",{willReadFrequently:!0}),c=f=>(h.drawImage(f,0,0,t,t),h.getImageData(0,0,t,t).data),l=[2.2,1.7,5,1.3,1.3,2.2];await Promise.all(n.map(async(f,m)=>{let[b,S]=await Promise.all([$n(`${i}sol${f}.webp`,!0),$n(`${i}sol${f}h.webp`,!0)]),_=c(b),u=m*t*t*4;r.set(_,u);let T=c(S),M=l[m]*t/1024/255*2.2;for(let y=0,C=0;y<t;y++){let I=(y+t-1)%t*t,L=(y+1)%t*t,p=y*t;for(let g=0;g<t;g++,C++){let x=(g+t-1)%t,v=(g+1)%t;r[u+C*4+3]=T[C*4];let w=(T[(p+x)*4]-T[(p+v)*4])*2+T[(I+x)*4]-T[(I+v)*4]+T[(L+x)*4]-T[(L+v)*4],F=(T[(I+g)*4]-T[(L+g)*4])*2+T[(I+x)*4]-T[(L+x)*4]+T[(I+v)*4]-T[(L+v)*4],E=w*M,U=F*M,R=1/Math.sqrt(1+E*E+U*U);o[u+C*4]=E*R*127+128,o[u+C*4+1]=U*R*127+128,o[u+C*4+2]=R*127+128,o[u+C*4+3]=255}}await Gh()}));let d=(f,m)=>{let b=new wi(f,t,t,s);return b.format=Jt,b.type=pn,b.colorSpace=m,b.wrapS=b.wrapT=Vn,b.minFilter=$t,b.magFilter=Pt,b.generateMipmaps=!0,b.anisotropy=t>512?8:4,b.needsUpdate=!0,b};return{c:d(r,Ft),n:d(o,Kt),moy:n.map(f=>e[f]).map(f=>new ce(...f))}}function g0(i){let n=new Float32Array(442368),s=new Uint8Array(768*576),r=i.WX/767,o=i.WZ/575;for(let c=0,l=0;c<576;c++)for(let d=0;d<768;d++,l++)n[l]=i.vite(d*r-i.WX/2,c*o-i.WZ/2);let a=new En(s,768,576,fi);a.minFilter=a.magFilter=Pt;let h=n.reduce((c,l)=>Math.max(c,l),0);return{t:a,at(c,l){let d=je((c/i.WX+.5)*768|0,0,767),f=je((l/i.WZ+.5)*576|0,0,575);return s[f*768+d]/255},maj(){let c=nt.uSun.value,l=Math.hypot(c.x,c.z),d=c.y/l,f=c.x/l,m=c.z/l;for(let b=0,S=0;b<576;b++)for(let _=0;_<768;_++,S++){let u=1,T=n[S]+2;for(let M=40;M<9e3;M*=1.09){let y=T+M*d;if(y>h)break;let C=_+f*M/r+.5|0,I=b+m*M/o+.5|0;if(C<0||I<0||C>=768||I>=576)break;let L=(y-n[I*768+C])/(M*.022+5)+.5;if(L<u&&(u=L,u<=0))break}s[S]=je(u,0,1)*255}a.needsUpdate=!0}}}function v0(i){let e=new Ei({colorWrite:!1,depthWrite:!1}),t=new en,n=(a,h)=>{let c=new ls(a,h,3,8);return c.translate(0,-h/2,0),c},s=(a,h,c,l,d)=>{let f=new ft(h,e);return f.castShadow=!0,f.frustumCulled=!1,f.position.set(c,l,d),a.add(f),f};i.add(t);let r=s(t,new ls(.135,.4,4,10),0,1.16,0);r.scale.set(1.12,1,.72),s(t,new Fs(.05,.055,.14,8),0,1.52,0),s(t,new Xn(.115,12,10),0,1.66,-.03),s(t,new qn(.2,.03,.15),0,1.7,-.13);let o=[1,-1].map(a=>{let h=s(t,n(.075,.36),.1*a,.9,0),c=s(h,n(.055,.36),0,-.42,0);s(c,new qn(.09,.07,.27),0,-.41,-.06);let l=s(t,n(.048,.22),.235*a,1.4,0),d=s(l,n(.04,.2),0,-.27,0);return d.rotation.x=1.5,{c:h,k:c,b:l,a:d,s:a}});return{G:t,maj(a,h){for(let c of o){let l=Math.sin(a+(c.s>0?0:Math.PI)),d=Math.cos(a+(c.s>0?0:Math.PI));c.c.rotation.x=(.18+l*.62)*h,c.k.rotation.x=-(.35+.75*Math.max(0,d))*h,c.b.rotation.x=-l*.65*h}r.rotation.x=-.09*h}}}function x0(i){let e=(t,n,s)=>`<div class="vseg" role="group" aria-label="${t}">${n.map(([r,o])=>`<button data-${s}="${r}">${o}</button>`).join("")}</div>`;return`<canvas class="vc" tabindex="-1" aria-label="Vue \xE0 la premi\xE8re personne"></canvas><div class="vlab" aria-hidden="true"></div><div class="vfade"></div>
<div class="vtop"><div class="vnom"><b>${mc(i.nom)}</b><span class="vsur"></span></div><div class="vbts"><button data-a="nuit" aria-label="Nuit" aria-pressed="false">${pi("lune")}</button><button data-a="regl" aria-label="R\xE9glages" aria-expanded="false">${pi("regl")}</button><button data-a="son" aria-label="Son">${pi("son")}</button><button data-a="plein" aria-label="Plein \xE9cran">${pi("plein")}</button><button data-a="x" aria-label="Quitter">${pi("x")}</button></div></div>
<div class="vregl" hidden><p>Heure</p>${e("Heure",[["matin","Matin"],["jour","Jour"],["soir","Coucher"],["nuit","Nuit"]],"he")}<p>Mouvement de la course</p>${e("Mouvement de la course",[["1","Oui"],["0","Non"]],"mo")}</div>
<div class="vbas"><div class="vhud"><div><b class="vkm"></b><span>sur ${Un(i.km,1)} km</span></div><div><b class="valt"></b><span>altitude</span></div><div><b class="vpen"></b><span>pente</span></div><div><b class="vdp"></b><span>de mont\xE9e</span></div></div>
<div class="vprof" role="slider" tabindex="0" aria-label="Position sur la boucle" aria-valuemin="0" aria-valuemax="100"><svg preserveAspectRatio="none" viewBox="0 0 1000 100"><defs><linearGradient id="vgr"><stop offset="0" stop-color="#ff5fae"/><stop class="vst" offset="0" stop-color="#ff5fae"/><stop class="vst" offset="0" stop-color="#fff" stop-opacity=".34"/></linearGradient></defs><path fill="url(#vgr)"/></svg><i></i></div>
<div class="vcmd"><button class="vplay" data-a="play"></button><label class="vvit"><span class="vvt"><b class="vv"></b><i class="vva"></i></span><input type="range" min="0" max="1000" aria-label="Vitesse"></label></div></div>
<div class="vaide" role="status"></div><div class="vcharge" role="status"><b>${mc(i.nom)}</b><span class="vmsg">Pr\xE9paration du paysage\u2026</span><div class="vjauge"><i></i></div><button data-a="x" class="vann">Annuler</button></div>
<div class="vfin" hidden><b>Boucle termin\xE9e</b><span class="vres"></span><div><button data-a="re">Revivre</button><button data-a="x" class="g">Quitter</button></div></div>`}async function _0(i){js&&js.fermer();let e=window.VIVRE_D,t=document.createElement("div"),n=M=>t.querySelector(M),s=matchMedia("(pointer:coarse)").matches||i.petit,r=i.niveau==="low"||(navigator.deviceMemory||4)<=2,o=matchMedia("(prefers-reduced-motion:reduce)").matches;if(!document.getElementById("vcss")){let M=document.createElement("style");M.id="vcss",M.textContent=rh,document.head.append(M)}t.id="vivre",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","Vivre l\u2019exp\xE9rience : "+i.nom),t.innerHTML=x0(i),document.body.append(t);let a=document.activeElement,h=[...document.body.children].filter(M=>M!==t&&!M.inert&&!/SCRIPT|STYLE/.test(M.tagName));h.forEach(M=>M.inert=!0),n(".vann").focus();let c={heure:"jour",v:12,son:!0,bouge:!o,...i.prefs};delete c.saison,["matin","jour","soir","nuit"].includes(c.heure)||(c.heure="jour");let l=!1,d=0,f={},m=()=>{if(l)throw new Error("ferm\xE9")},b=c.son?pc():null;b&&b.actif(!0);let S=js={box:t,R:f,fermer(){if(!l){l=!0,cancelAnimationFrame(d),js=null,S.a&&S.a.fermer();for(let[M,y,C,I]of _)M.removeEventListener(y,C,I);document.fullscreenElement&&S.plein&&document.exitFullscreen().catch(()=>{}),S.veille&&S.veille.release().catch(()=>{}),f.r&&(f.scene.traverse(M=>{if(M.geometry&&M.geometry.dispose(),M.material){for(let y of Object.values(M.material.uniforms||{}))y.value&&y.value.isTexture&&y.value.dispose();M.material.dispose()}}),f.im&&f.im.fermer(),f.r.dispose(),f.r.forceContextLoss()),t.remove(),h.forEach(M=>M.inert=!1),a&&a.focus&&a.focus({preventScroll:!0}),delete c.avant,i.fin&&i.fin({...c})}}},_=[],u=(M,y,C,I)=>{M.addEventListener(y,C,I),_.push([M,y,C,I])};S.a=b,u(t,"click",M=>{M.target.closest('[data-a="x"]')&&S.fermer()}),u(document,"keydown",M=>{M.key==="Escape"&&!document.fullscreenElement&&(M.preventDefault(),M.stopPropagation(),S.fermer())},!0);try{await T()}catch(M){if(l)return;throw console.error(M),S.fermer(),M}async function T(){let M=0,y=async(D,oe)=>{m(),(f.temps=f.temps||[]).push([D||"\xB7",Math.round(performance.now())]),D&&(n(".vmsg").textContent=D),M=oe,n(".vjauge i").style.width=oe*100+"%",await Gh(),await new Promise(pe=>requestAnimationFrame(pe)),m()};await y("Pr\xE9paration du paysage\u2026",.04);let C=n(".vc"),I=f.r=new qo({canvas:C,antialias:!1,powerPreference:"high-performance",stencil:!1});I.setClearColor(10467016),I.shadowMap.enabled=!0,I.shadowMap.type=$r,I.info.autoReset=!1,I.outputColorSpace=Gn;let L=f.im=r?null:xh(I,s);lh(!!L);let p=f.scene=new Ti,g=f.cam=new Yt(66,1,.22,9e4),x=i.r3.far,v=D=>D.reduce((oe,pe)=>oe+pe,1),w=f.W=await oh({bounds:i.bounds,relief:e.relief,vec:i.vec,bati:e.batiments,trail:i.trail,ruisseaux:e.ruisseaux}),F=w.z0;await y("Le relief\u2026",.16);{let[D,oe]=x.n,pe=v(D),Ae=v(oe),Re=pe*Ae,Be=await Yo(vs(x.h)),Ke=new Float32Array(Re),Je=(We,st,tt)=>Array.from({length:tt+1},(St,ln)=>We+(st-We)*ln/tt),it=(We,st)=>st.flatMap((tt,St)=>Je(We[St],We[St+1],tt).slice(St?1:0)),mt=it([w.X(x.box[0]),-w.WX/2,w.WX/2,w.X(x.box[2])],D),yt=it([w.Z(x.box[3]),-w.WZ/2,w.WZ/2,w.Z(x.box[1])],oe),gt=(We,st,tt)=>We>=D[0]+tt&&We<=D[0]+D[1]-tt&&st>=oe[0]+tt&&st<=oe[0]+oe[1]-tt,dt=new Int32Array(Re);for(let We=0,st=0;We<Ae;We++)for(let tt=0;tt<pe;tt++,st++){let St=Be[st]|Be[st+Re]<<8,ln=St&1?-(St+1>>1):St>>1;dt[st]=st?ln+(tt?dt[st-1]:0)+(We?dt[st-pe]:0)-(tt&&We?dt[st-pe-1]:0):x.z,Ke[st]=dt[st]-F-(gt(tt,We,1)?45:0)}w.far={xs:mt,zs:yt,us:x.uv[0],vs:x.uv[1],HF:Ke,keep:(We,st)=>!(gt(We,st,2)&&gt(We+1,st+1,2))}}let E={low:r,small:s,Q:Fh(),budget:s?3:4},[U,...R]=await Promise.all([m0(i.base,e.sols,s||r?512:1024),$n(i.photo.ete.src),$n(i.photo.hiver.src),$n(i.photo.hiver.far),$n(i.modele),$n(i.base+"arbres_hiver.webp",!0)]);await y("Les sentiers\u2026",.42);let B=(D,oe=Ft,pe=!1,Ae=!1)=>{let Re=new Ht(D);return Re.flipY=pe,Re.colorSpace=oe,Re.generateMipmaps=!0,Re.minFilter=$t,Re.anisotropy=4,Ae&&(Re.wrapS=Re.wrapT=Vn),Re.needsUpdate=!0,Re},k={sol:B(R[1]),loin:B(R[2]),mod:B(R[3],Kt),arbres:B(R[4],Ft,!0)};E.sols=U;let q=Ih(w,p,E);E.plans=q.P,E.E=Oh(w,E);let Y=D=>Math.log(Math.tan(Math.PI/4+D*Hh/2)),[[$],[N]]=i.bounds;E.merc=4*((Y(N)-Y(($+N)/2))/(Y(N)-Y($))-.5),E.veg=ph(R[0]);let W={};await Promise.all(["oak","ash","aspen","pine"].map(async D=>W["feuille_"+D]=B(await $n(`${i.base}feuille_${D}.webp`,!0),Ft,!0)).concat(["oak","birch","pine"].map(async D=>W["ecorce_"+D]=B(await $n(`${i.base}ecorce_${D}.webp`,!0),Ft,!0,!0)))),E.tex=D=>W[D],E.data=e.arbres,await y("",.5);let J=f.om=g0(w);nt.uOm.value=J.t,nt.uOmS.value.set(w.WX,w.WZ);let j=Bh(w,E);j.uniforms.Dt.value=k.mod,E.uB=j.uniforms.uB;let K=zh(w,j,p,E),V=kh(w,p,E);await y("Les arbres\u2026",.58);let Z=await mh(w,p,E);await y("La ville\u2026",.66);let Q=Ch(w,p,E,q),X=Uh(w,p,E),te=Nh(w,p,E),z=gh(w,p,E),P=vh(w,p,E),le=uh(p,E.Q),de=fh(p,r?120:s?260:600),ne=v0(p),se=dh(p,r?4:9),he=new ks(16777215,1),Me=r?18:34;he.castShadow=!0,he.shadow.mapSize.setScalar(r?1024:2048),Object.assign(he.shadow.camera,{left:-Me,right:Me,top:Me,bottom:-Me,near:1,far:260}),he.shadow.bias=-6e-4,he.shadow.normalBias=.035,he.shadow.radius=2.2,p.add(he,he.target),Object.assign(f,{te:K,ar:Z,vi:q,nu:Q,ea:X,vo:te,he:z,ro:P,ci:le,pa:de,co:ne,sol:he,q:E,ms:j}),j.uniforms.Ph.value=k.sol;for(let D of z.L)D.m.uniforms.Ph.value=k.sol;V.uniforms.map.value=k.loin,Z.hiver(k.arbres);let ye=()=>{hh(c.heure),J.maj(),c.heure!=="nuit"&&(c.avant=c.heure);let D=n('[data-a="nuit"]'),oe=c.heure==="nuit";D.innerHTML=pi(oe?"soleil":"lune"),D.setAttribute("aria-label",oe?"Revenir au jour":"Voir de nuit"),D.setAttribute("aria-pressed",oe),se.o.visible=!oe,de.visible=!0,t.dataset.heure=c.heure,t.querySelectorAll("[data-he]").forEach(pe=>pe.setAttribute("aria-pressed",pe.dataset.he===c.heure)),t.querySelectorAll("[data-mo]").forEach(pe=>pe.setAttribute("aria-pressed",pe.dataset.mo==="1"===c.bouge))},we=i.trail.pts,ze=we.length,H=[0],A=[0];for(let D=1;D<ze;D++){let oe=we[D-1],pe=we[D];H.push(H[D-1]+Math.hypot((pe[1]-oe[1])*w.KX,(pe[0]-oe[0])*w.KY))}{let D=we[0][2];for(let pe=1;pe<ze;pe++){let Ae=we[pe][2]-D,Re=A[pe-1];Ae>3?(Re+=Ae,D=we[pe][2]):Ae<-3&&(D=we[pe][2]),A.push(Re)}let oe=i.trail.up/(A[ze-1]||1);for(let pe=0;pe<ze;pe++)A[pe]*=oe}let ae=H[ze-1],me=D=>{let oe=D*ae,pe=0,Ae=ze-1;for(;Ae-pe>1;){let Be=pe+Ae>>1;H[Be]<=oe?pe=Be:Ae=Be}let Re=(oe-H[pe])/(H[Ae]-H[pe]||1);return{alt:w.at(w.py,D*(w.N-1))+F,mon:Ne(A[pe],A[Ae],Re)}},Ee=1e9,xe=-1e9;for(let D of w.py)Ee=Math.min(Ee,D+F),xe=Math.max(xe,D+F);let Xe="";for(let D=0;D<=240;D++)Xe+=`${D?"L":"M"}${(D/.24).toFixed(1)} ${(94-84*(me(D/240).alt-Ee)/(xe-Ee||1)).toFixed(1)}`;t.querySelectorAll(".vprof path").forEach(D=>D.setAttribute("d",Xe+"L1000 100L0 100Z"));let ee=f.E={s:0,v:0,joue:!1,ph:0,cap:0,tang:0,rx:0,ry:0,t:0,d:0,eff:.4,dpr:1,fini:!1,tire:!1},Ye=D=>{let oe=w.at(w.px,D-.7),pe=w.at(w.pz,D-.7),Ae=w.at(w.px,D+7),Re=w.at(w.pz,D+7);return Math.atan2(Ae-oe,-(Re-pe))},Ze=(D,oe)=>((oe-D+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,_e=new ce,Ce=D=>(w.at(w.py,D+9)-w.at(w.py,D-3))/12,ke=D=>je(Math.atan(D)*.62,-.21,.24)-.04;ee.cap=Ye(0),ee.tang=ke(Ce(0));let Fe=D=>{let oe=ee.s,pe=c.bouge?1-kt(16,34,ee.v*3.6):0,Ae=1-Math.exp(-D*(2.2+ee.v*.35));ee.cap+=Ze(ee.cap,Ye(oe))*(D?Ae:1);let Re=Ce(oe);ee.tang=Ne(ee.tang,ke(Re),D?1-Math.exp(-D*2.2):1),!ee.tire&&ee.v>.3&&ee.t-(ee.lache||0)>1.6&&(ee.rx*=Math.exp(-D*.9),ee.ry*=Math.exp(-D*.9));let Be=je(ee.v/2.4,0,1)*pe,Ke=w.at(w.px,oe),Je=w.at(w.pz,oe),it=w.at(w.py,oe),mt=Math.cos(ee.cap),yt=Math.sin(ee.cap),gt=Math.sin(ee.ph)*.022*Be;return _e.set(Ke+mt*gt,it+1.64+(Math.abs(Math.cos(ee.ph))-.6)*.062*Be+Math.sin(ee.t*1.3)*.004,Je+yt*gt),g.position.copy(_e),g.rotation.order="YXZ",g.rotation.set(je(ee.tang+ee.ry+Math.sin(ee.ph*2+.6)*.0042*Be,-1.35,1.35),-(ee.cap+ee.rx)+Math.sin(ee.ph)*.0035*Be,-Math.sin(ee.ph)*.0045*Be+je(ee.vir||0,-.05,.05)*(c.bouge?1:0)),g.updateMatrixWorld(),nt.uEye.value.copy(_e),Re},Le=D=>{let oe=Math.sin(ee.cap),pe=-Math.cos(ee.cap);E.E.maj(_e.x,_e.z,oe,pe),K.maj(_e,D);let Ae=Z.maj(_e,.1,D,f.vue||1);z.maj(_e,oe,pe),r||P.maj(_e),se.maj(_e);let Re=q.maj(_e,D,r?1800:s?5200:14e3,E.budget,f.vue||1);if(Q.maj(_e,oe,pe,D),q.n!==f.jn&&(D||!Re)){f.jn=q.n;let Be=[];for(let[,Ke]of q.cache())Be.push(...Ke.q.sapins);Z.jardins(Be)}return X.maj(_e),te.maj(_e,D),K.todo+Ae+Re};f.va=(D,oe)=>{ee.s=je(D,0,.9999)*w.N,ee.cap=Ye(ee.s),ee.rx=ee.ry=0,ee.tang=ke(Ce(ee.s)),Fe(0),Le(oe!==!1)};let Qe=n(".vlab"),ie=i.peaks.map(D=>{let oe=document.createElement("div");oe.innerHTML=`<b>${mc(D[2])}</b><span>${Un(D[3])} m</span>`,oe.hidden=!0,Qe.append(oe);let pe=w.X(D[1]),Ae=w.Z(D[0]),Re=Math.abs(pe)<w.WX/2&&Math.abs(Ae)<w.WZ/2;return{e:oe,x:pe,z:Ae,y:Re?w.vite(pe,Ae):D[3]-F,vu:!1}}),Te=new ce,Ue=0,Ve=()=>{for(let D of ie){let oe=Math.hypot(D.x-_e.x,D.z-_e.z);D.d=oe,D.vu=oe>250&&oe<16e3;for(let pe=1;pe<60&&D.vu;pe++){let Ae=(pe/60)**1.6,Re=Ne(_e.x,D.x,Ae),Be=Ne(_e.z,D.z,Ae);Math.abs(Re)<w.WX/2&&Math.abs(Be)<w.WZ/2&&w.vite(Re,Be)>Ne(_e.y,D.y+6,Ae)+1&&(D.vu=!1)}}},Ie=()=>{let D=t.clientWidth,oe=t.clientHeight,pe=[];for(let Ae of[...ie].sort((Re,Be)=>Re.d-Be.d)){let Re=Ae.vu;if(Re&&(Te.set(Ae.x,Ae.y+4,Ae.z).project(g),Re=Te.z<1&&Math.abs(Te.x)<.96&&Te.y<.8&&Te.y>-.5,Re)){let Be=(Te.x+1)/2*D,Ke=(1-Te.y)/2*oe;Be<64||Be>D-64||pe.some(Je=>Math.abs(Je[0]-Be)<104&&Math.abs(Je[1]-Ke)<40)?Re=!1:(pe.push([Be,Ke]),Ae.e.style.transform=`translate(${Be.toFixed(1)}px,${Ke.toFixed(1)}px) translate(-50%,-100%)`)}Ae.e.hidden=!Re}},G=n(".vvit input"),re=n(".vplay"),fe=n(".vprof"),Se=D=>{c.v=je(D,Qs,gc),G.value=Math.round(Vh(c.v)*1e3),n(".vv").textContent=Un(c.v<10?Math.round(c.v*2)/2:Math.round(c.v))+" km/h",n(".vva").textContent=p0(c.v),G.setAttribute("aria-valuetext",n(".vv").textContent),G.style.setProperty("--p",Vh(c.v)*100+"%")},be=D=>{D&&ee.fini&&(ee.fini=!1,n(".vfin").hidden=!0,f.va(0)),ee.joue=D,re.innerHTML=pi(D?"stop":"play"),re.setAttribute("aria-label",D?"Pause":"Reprendre"),Ge(),D&&navigator.wakeLock&&!S.veille&&navigator.wakeLock.request("screen").then(oe=>{S.veille=oe,oe.addEventListener("release",()=>S.veille=null)}).catch(()=>{}),!D&&S.veille&&S.veille.release().catch(()=>{})},De=(D,oe=5e3)=>{let pe=n(".vaide");pe.textContent=D,pe.classList.add("on"),clearTimeout(De.h),De.h=setTimeout(()=>pe.classList.remove("on"),oe)},Pe=performance.now(),Ge=()=>{Pe=performance.now(),t.classList.remove("calme")},He=()=>{let D=n('[data-a="son"]'),oe=!!(S.a&&S.a.on);D.innerHTML=pi(oe?"son":"muet"),D.setAttribute("aria-label",oe?"Couper le son":"Activer le son")};Object.assign(f,{setV:Se,joue:be,P:c,aide:De}),u(G,"input",()=>{Se(d0(G.value/1e3)),Ge()}),u(t,"click",D=>{let oe=D.target.closest("button");if(!oe)return;let pe=oe.dataset.a;if(Ge(),pe==="play")be(!ee.joue);else if(pe==="re")be(!0),re.focus();else if(pe==="son")S.a||(S.a=pc()),S.a&&S.a.actif(!S.a.on),c.son=!!(S.a&&S.a.on),He();else if(pe==="plein")document.fullscreenElement?document.exitFullscreen():t.requestFullscreen?t.requestFullscreen({navigationUI:"hide"}).then(()=>S.plein=!0).catch(()=>De("Le plein \xE9cran n\u2019est pas disponible ici.")):De("Le plein \xE9cran n\u2019est pas disponible ici.");else if(pe==="regl"){let Ae=n(".vregl");Ae.hidden=!Ae.hidden,oe.setAttribute("aria-expanded",!Ae.hidden)}else pe==="nuit"?(c.heure=c.heure==="nuit"?c.avant||"jour":"nuit",ye(),Q.maj(_e,Math.sin(ee.cap),-Math.cos(ee.cap),!0)):oe.dataset.he?(c.heure=oe.dataset.he,ye(),Q.maj(_e,Math.sin(ee.cap),-Math.cos(ee.cap),!0)):oe.dataset.mo&&(c.bouge=oe.dataset.mo==="1",ye())});let et=D=>{f.va(je(D,0,.999),!1),ee.fini=!1,n(".vfin").hidden=!0,Jn(!0),Ge();let oe=n(".vfade");oe.classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>oe.classList.remove("on"))),Ve()},ot=!1,Tt=D=>{let oe=fe.getBoundingClientRect();return je((D.clientX-oe.left)/oe.width,0,.999)};u(fe,"pointerdown",D=>{ot=!0,fe.setPointerCapture(D.pointerId),et(Tt(D))}),u(fe,"pointermove",D=>{ot&&et(Tt(D))});for(let D of["pointerup","pointercancel"])u(fe,D,()=>ot=!1);u(fe,"keydown",D=>{let oe={ArrowRight:.01,ArrowUp:.01,ArrowLeft:-.01,ArrowDown:-.01,PageUp:.1,PageDown:-.1}[D.key];oe&&(D.preventDefault(),D.stopPropagation(),et(ee.s/w.N+oe))});let ct=null;u(C,"pointerdown",D=>{ct=[D.clientX,D.clientY,0,t.classList.contains("calme")||!n(".vregl").hidden],ee.tire=!0,C.setPointerCapture(D.pointerId),Ge(),n(".vregl").hidden=!0,n('[data-a="regl"]').setAttribute("aria-expanded","false")}),u(C,"pointermove",D=>{if(!ct){D.pointerType==="mouse"&&Ge();return}let oe=.0042*(s?1.25:1),pe=D.clientX-ct[0],Ae=D.clientY-ct[1];ct=[D.clientX,D.clientY,ct[2]+Math.abs(pe)+Math.abs(Ae),ct[3]],ee.rx=je(ee.rx-pe*oe,-Math.PI,Math.PI),ee.ry=je(ee.ry+Ae*oe,-1.2,1.2)});for(let D of["pointerup","pointercancel"])u(C,D,()=>{ct&&ct[2]<5&&!ct[3]&&D==="pointerup"&&be(!ee.joue),ct=null,ee.tire=!1,ee.lache=ee.t});u(document,"keydown",D=>{if(D.target.closest&&D.target.closest("input,.vprof"))return;let oe=D.key;if(oe===" "&&D.target.tagName!=="BUTTON")be(!ee.joue);else if(oe==="ArrowUp"||oe==="+")Se(c.v*1.15);else if(oe==="ArrowDown"||oe==="-")Se(c.v/1.15);else if(oe==="ArrowLeft"||oe==="ArrowRight")ee.rx=je(ee.rx+(oe==="ArrowLeft"?-.14:.14),-Math.PI,Math.PI),ee.lache=ee.t;else return;D.preventDefault(),Ge()}),u(t,"pointerdown",()=>{S.a&&S.a.on&&S.a.c.state!=="running"&&S.a.c.resume()},!0),t.requestFullscreen||(n('[data-a="plein"]').hidden=!0),u(document,"visibilitychange",()=>{document.hidden&&ee.joue&&be(!1),S.a&&c.son&&S.a.actif(!document.hidden)}),u(C,"webglcontextlost",D=>{D.preventDefault(),l||(S.fermer(),i.souci&&i.souci("La vue 3D s\u2019est interrompue : la m\xE9moire graphique est pleine. Relancez-la, ou essayez sur un autre appareil."))});let Rt=()=>{let D=t.clientWidth,oe=t.clientHeight;if(D){if(f.max=Math.min(devicePixelRatio||1,s?1.6:2),I.setPixelRatio(f.max*ee.dpr),I.setSize(D,oe,!1),L){let pe=I.getDrawingBufferSize(new rt);L.taille(pe.x,pe.y)}g.aspect=D/oe,g.fov=D>oe?58:72,g.updateProjectionMatrix(),q.px.value=de.material.uniforms.uPix.value=oe*f.max*ee.dpr/Math.tan(g.fov*Hh/2)}};u(window,"resize",Rt),f.taille=Rt;let wt=0,Dt=0,rn=D=>{if(!(i.fige||document.hidden))if(D>30?(wt++,Dt=0):(Dt++,wt=Math.max(0,wt-.5)),wt>24&&ee.dpr>.5)ee.dpr=Math.max(.5,ee.dpr*.85),wt=0,Rt();else if(wt>40&&(f.vue||1)>.5){f.vue=(f.vue||1)-.25;for(let oe of z.L)oe.m.uniforms.uD.value*=.8;wt=0}else Dt>500&&D<13&&ee.dpr<1&&(ee.dpr=Math.min(1,ee.dpr*1.12),Dt=0,Rt())},gn=t.querySelectorAll(".vst"),Jn=()=>{let D=ee.s/w.N,oe=me(D),pe=(w.at(w.py,ee.s+25)-w.at(w.py,ee.s-25))/50*100;n(".vkm").textContent=Un(D*i.km,2)+" km",n(".valt").textContent=Un(Math.round(oe.alt))+" m",n(".vpen").textContent=(pe>.5?"+":pe<-.5?"\u2212":"")+Math.abs(Math.round(pe))+" %",n(".vdp").textContent=Un(Math.round(oe.mon))+" m",fe.style.setProperty("--p",D*100+"%");for(let Ae of gn)Ae.setAttribute("offset",D);fe.setAttribute("aria-valuenow",Math.round(D*100)),fe.setAttribute("aria-valuetext",`${Un(D*i.km,1)} km sur ${Un(i.km,1)}`),n(".vsur").textContent={0:"",1:"Chemin",2:"Rue",3:"Avenue"}[w.sol[ee.s|0]]||(w.ville(_e.x,_e.z)<.1?"Sentier":"Chemin")},Kn=0,er=0,tr=99,Gi=0,O=.3,ue={ville:0},ge=D=>{let oe=Kn?Math.max(0,D-Kn):16;Kn=D;let pe=Math.min(oe,100)/1e3;ee.t+=pe,nt.uTime.value+=pe;let Ae=ee.joue&&!ee.fini?c.v/3.6*je(1-Math.max(0,ee.pe||0)*(c.v<20?1.1:.25),.45,1.1):0;ee.v=Ne(ee.v,Ae,1-Math.exp(-pe*1.8)),ee.v<.02&&!Ae&&(ee.v=0);let Re=ee.cap;ee.s+=ee.v*pe,ee.s>=w.N-1&&(ee.s=w.N-1,!ee.fini&&ee.joue&&(ee.fini=!0,be(!1),n(".vres").textContent=`${Un(i.km,1)} km et ${Un(i.trail.up)} m de mont\xE9e.`,n(".vfin").hidden=!1,n(".vfin button").focus())),ee.pe=Fe(pe),ee.vir=Ne(ee.vir||0,pe?-Ze(Re,ee.cap)/pe*.035:0,1-Math.exp(-pe*3));let Be=ee.v*3.6,Ke=Be<1?0:Be<7?Ne(1.5,2,je((Be-3)/4,0,1)):Ne(2.65,3.05,je((Be-7)/12,0,1)),Je=Math.floor(ee.ph/Math.PI+.5);ee.ph+=Ke*Math.PI*pe;let it=Math.floor(ee.ph/Math.PI+.5),mt=w.sol[ee.s|0];if(it!==Je&&S.a&&Be<34){let tt=mt>=2?"dur":"neige";S.a.pas(tt,it%2?1:-1,je(.45+Be/22,.5,1.05));let St=ee.eff>.75?2:3;ee.v>.5&&it%St===0&&S.a.respire(je(ee.eff*1.25-.15,.15,1.2),(it/St|0)%2===0)}ee.eff=Ne(ee.eff,je(Be/24+Math.max(0,ee.pe)*2.6+.08,0,1.1),1-Math.exp(-pe*.12)),ne.G.position.set(_e.x-Math.sin(ee.cap)*.12,_e.y-1.64,_e.z+Math.cos(ee.cap)*.12),ne.G.rotation.y=-ee.cap,ne.maj(ee.ph,je(ee.v/2.2,0,1));let yt=nt.uSun.value,gt=Math.sin(ee.cap+ee.rx),dt=-Math.cos(ee.cap+ee.rx),We=2*Me/he.shadow.mapSize.x,st=he.shadow.camera;Te.set(_e.x+gt*Me*.62,_e.y-1,_e.z+dt*Me*.62),he.position.copy(Te).addScaledVector(yt,120),he.target.position.copy(Te),he.updateMatrixWorld(),he.target.updateMatrixWorld();{let tt=new ce(0,1,0).cross(yt).normalize(),St=yt.clone().cross(tt),ln=Te.dot(tt),Wt=Te.dot(St),mi=Math.round(ln/We)*We-ln,At=Math.round(Wt/We)*We-Wt;for(let on of[he.position,he.target.position])on.addScaledVector(tt,mi).addScaledVector(St,At)}if(ee.lum!==void 0&&(ee.ex=Ne(ee.ex===void 0||!pe||i.fige?ee.lum:ee.ex,ee.lum,1-Math.exp(-pe*.7)),nt.uAir.value.y=nt.ex*Ne(c.heure==="nuit"?1.12:1.75,1,ee.ex)),c.heure==="nuit"?(g.getWorldDirection(Te),Te.y-=.1,Te.normalize(),ee.lampe=Ne(ee.lampe??1,Ne(1,.16,je(Gi*1.6,0,1)),pe?1-Math.exp(-pe):1),nt.uLampe.value.set(Te.x,Te.y,Te.z,ee.lampe*.62)):nt.uLampe.value.w=0,Le(!1),D-Ue>450){Ue=D,Ve(),tr=X.proche(_e.x,_e.z),Gi=w.ville(_e.x,_e.z),ee.lum=J.at(_e.x,_e.z);let tt=E.veg(w,_e.x,_e.z);O=Math.max(tt.bois,Gi*.5)}Ie(),D-er>120&&(er=D,Jn()),S.a&&S.a.maj({v:ee.v,vent:je((_e.y+F-1500)/900+.3,.15,1)*(1-O*.5),arbres:O,ville:Gi,eau:tr,nuit:c.heure==="nuit",t:ee.t},pe),I.info.reset(),L?L.rendre(p,g):I.render(p,g),Kn&&D-(f.debut||D)>2500&&rn(oe),ee.joue&&performance.now()-Pe>4200&&n(".vregl").hidden&&!t.querySelector(".vbas:hover")&&!ee.tire&&t.classList.add("calme")};f.image=ge,f.regler=ye,ye(),Rt(),Se(c.v),He(),Fe(0),E.E.maj(_e.x,_e.z,Math.sin(ee.cap),-Math.cos(ee.cap));let ve=E.budget;E.budget=60;for(let D=0;D<400;D++){let oe=Le(!1);if(!oe)break;D%3===0&&await y(oe>60?"Les arbres\u2026":"Derniers d\xE9tails\u2026",Math.min(.95,.7+D*.012))}if(E.budget=ve,Ve(),await y("Derniers d\xE9tails\u2026",.97),I.compileAsync&&await Promise.race([I.compileAsync(p,g),new Promise(D=>setTimeout(D,2e4))]),m(),ge(performance.now()),Jn(),m(),n(".vcharge").classList.add("off"),setTimeout(()=>n(".vcharge")&&n(".vcharge").remove(),900),be(!i.fige),re.focus({preventScroll:!0}),Kn=0,f.debut=performance.now(),i.fige||De(s?"Glissez pour regarder autour de vous. Touchez l\u2019\xE9cran pour faire une pause.":"Glissez pour regarder autour de vous. Espace : pause. Fl\xE8ches haut et bas : vitesse.",6500),!i.fige){let D=oe=>{l||(d=requestAnimationFrame(D),document.hidden?Kn=0:ge(oe))};d=requestAnimationFrame(D)}S.pret=!0,i.pret&&i.pret()}return S}window.Vivre={ouvrir:_0,get session(){return js}};})();
