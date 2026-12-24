(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Cc=0,yo=1,Ic=2;var Mo=1,Hr=2,_n=3,Cn=0,Ct=1,Kt=2,Nn=0,In=1,Ps=2,bo=3,So=4,Pc=5,Zn=100,Lc=101,Dc=102,Uc=103,Nc=104,Fc=200,Oc=201,Bc=202,zc=203,gr=204,vr=205,kc=206,Hc=207,Vc=208,Gc=209,Wc=210,Xc=211,qc=212,Yc=213,Zc=214,Vr=0,Gr=1,Wr=2,ci=3,Xr=4,qr=5,Yr=6,Zr=7,wo=0,$c=1,Jc=2,Fn=0,Kc=1,jc=2,Qc=3,el=4,tl=5,nl=6,il=7;var Eo=300,fi=301,pi=302,$r=303,Jr=304,Ls=306,Pn=1e3,Yn=1001,xr=1002,Ut=1003,sl=1004;var Ds=1005;var Tt=1006,Kr=1007;var Nt=1008;var jt=1009,To=1010,Ao=1011,qi=1012,jr=1013,Qn=1014,Qt=1015,Yi=1016,Qr=1017,ea=1018,Zi=1020,Ro=35902,Co=35899,Io=1021,Po=1022,Wt=1023,ki=1026,$i=1027,Ji=1028,ta=1029,Us=1030,na=1031;var ia=1033,Ns=33776,Fs=33777,Os=33778,Bs=33779,sa=35840,ra=35841,aa=35842,oa=35843,ca=36196,la=37492,ha=37496,ua=37808,da=37809,fa=37810,pa=37811,ma=37812,ga=37813,va=37814,xa=37815,_a=37816,ya=37817,Ma=37818,ba=37819,Sa=37820,wa=37821,Ea=36492,Ta=36494,Aa=36495,Ra=36283,Ca=36284,Ia=36285,Pa=36286;var hs=2300,_r=2301,mr=2302,ho=2400,uo=2401,fo=2402;var rl=3200,al=3201;var ol=0,cl=1,Xt="",Mt="srgb",Ln="srgb-linear",us="linear",ht="srgb";var oi=7680;var po=519,ll=512,hl=513,ul=514,Lo=515,dl=516,fl=517,pl=518,ml=519,mo=35044;var Do="300 es",hn=2e3,ds=2001;var Dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ka=Math.PI/180,yr=180/Math.PI;function zs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function xh(i,e){return(i%e+e)%e}function Ha(i,e,t){return(1-t)*i+t*e}function is(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],_=r[a+2],g=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=_,e[t+3]=g;return}if(f!==g||l!==d||c!==p||u!==_){let m=1-o,h=l*d+c*p+u*_+f*g,b=h>=0?1:-1,v=1-h*h;if(v>Number.EPSILON){let E=Math.sqrt(v),S=Math.atan2(E,h*b);m=Math.sin(m*S)/E,o=Math.sin(o*S)/E}let x=o*b;if(l=l*m+d*x,c=c*m+p*x,u=u*m+_*x,f=f*m+g*x,m===1-o){let E=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=E,c*=E,u*=E,f*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],d=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+u*f+l*p-c*d,e[t+1]=l*_+u*d+c*f-o*p,e[t+2]=c*_+u*p+o*d-l*f,e[t+3]=u*_-o*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),d=l(n/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*p*_,this._y=c*p*f-d*u*_,this._z=c*u*_+d*p*f,this._w=c*u*f-d*p*_;break;case"YXZ":this._x=d*u*f+c*p*_,this._y=c*p*f-d*u*_,this._z=c*u*_-d*p*f,this._w=c*u*f+d*p*_;break;case"ZXY":this._x=d*u*f-c*p*_,this._y=c*p*f+d*u*_,this._z=c*u*_+d*p*f,this._w=c*u*f-d*p*_;break;case"ZYX":this._x=d*u*f-c*p*_,this._y=c*p*f+d*u*_,this._z=c*u*_-d*p*f,this._w=c*u*f+d*p*_;break;case"YZX":this._x=d*u*f+c*p*_,this._y=c*p*f+d*u*_,this._z=c*u*_-d*p*f,this._w=c*u*f-d*p*_;break;case"XZY":this._x=d*u*f-c*p*_,this._y=c*p*f-d*u*_,this._z=c*u*_+d*p*f,this._w=c*u*f+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ac.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ac.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Va.copy(this).projectOnVector(e),this.sub(Va)}reflect(e){return this.sub(Va.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Va=new X,ac=new un,$e=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],p=n[5],_=n[8],g=s[0],m=s[3],h=s[6],b=s[1],v=s[4],x=s[7],E=s[2],S=s[5],T=s[8];return r[0]=a*g+o*b+l*E,r[3]=a*m+o*v+l*S,r[6]=a*h+o*x+l*T,r[1]=c*g+u*b+f*E,r[4]=c*m+u*v+f*S,r[7]=c*h+u*x+f*T,r[2]=d*g+p*b+_*E,r[5]=d*m+p*v+_*S,r[8]=d*h+p*x+_*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,d=o*l-u*r,p=c*r-a*l,_=t*f+n*d+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return e[0]=f*g,e[1]=(s*c-u*n)*g,e[2]=(o*n-s*a)*g,e[3]=d*g,e[4]=(u*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ga.makeScale(e,t)),this}rotate(e){return this.premultiply(Ga.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ga=new $e;function Uo(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gl(){let i=fs("canvas");return i.style.display="block",i}var oc={};function Hi(i){i in oc||(oc[i]=!0,console.warn(i))}function vl(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var cc=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lc=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _h(){let i={enabled:!0,workingColorSpace:Ln,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=Rn(s.r),s.g=Rn(s.g),s.b=Rn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xt?us:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ln]:{primaries:e,whitePoint:n,transfer:us,toXYZ:cc,fromXYZ:lc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:cc,fromXYZ:lc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),i}var at=_h();function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ti,Mr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ti===void 0&&(Ti=fs("canvas")),Ti.width=e.width,Ti.height=e.height;let s=Ti.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ti}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rn(t[n]/255)*255):t[n]=Rn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yh=0,Vi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wa(s[a].image)):r.push(Wa(s[a]))}else r=Wa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mh=0,Xa=new X,At=class i extends Dn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=Tt,a=Nt,o=Wt,l=jt,c=i.DEFAULT_ANISOTROPY,u=Xt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=zs(),this.name="",this.source=new Vi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xa).x}get height(){return this.source.getSize(Xa).y}get depth(){return this.source.getSize(Xa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};At.DEFAULT_IMAGE=null;At.DEFAULT_MAPPING=Eo;At.DEFAULT_ANISOTROPY=1;var ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],_=l[9],g=l[2],m=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(p+1)/2,E=(h+1)/2,S=(u+d)/4,T=(f+g)/4,I=(_+m)/4;return v>x&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=T/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=I/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=I/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-_)*(m-_)+(f-g)*(f-g)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-_)/b,this.y=(f-g)/b,this.z=(d-u)/b,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},br=class extends Dn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new At(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vi(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends br{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},li=class extends At{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sr=class extends At{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(e.matrixWorld),this.union(Zs)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ss),$s.subVectors(this.max,ss),Ai.subVectors(e.a,ss),Ri.subVectors(e.b,ss),Ci.subVectors(e.c,ss),kn.subVectors(Ri,Ai),Hn.subVectors(Ci,Ri),ii.subVectors(Ai,Ci);let t=[0,-kn.z,kn.y,0,-Hn.z,Hn.y,0,-ii.z,ii.y,kn.z,0,-kn.x,Hn.z,0,-Hn.x,ii.z,0,-ii.x,-kn.y,kn.x,0,-Hn.y,Hn.x,0,-ii.y,ii.x,0];return!qa(t,Ai,Ri,Ci,$s)||(t=[1,0,0,0,1,0,0,0,1],!qa(t,Ai,Ri,Ci,$s))?!1:(Js.crossVectors(kn,Hn),t=[Js.x,Js.y,Js.z],qa(t,Ai,Ri,Ci,$s))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Sn=[new X,new X,new X,new X,new X,new X,new X,new X],on=new X,Zs=new gn,Ai=new X,Ri=new X,Ci=new X,kn=new X,Hn=new X,ii=new X,ss=new X,$s=new X,Js=new X,si=new X;function qa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){si.fromArray(i,r);let o=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),l=e.dot(si),c=t.dot(si),u=n.dot(si);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var bh=new gn,rs=new X,Ya=new X,kt=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rs.subVectors(e,this.center);let t=rs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(rs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ya.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rs.copy(e.center).add(Ya)),this.expandByPoint(rs.copy(e.center).sub(Ya))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wn=new X,Za=new X,Ks=new X,Vn=new X,$a=new X,js=new X,Ja=new X,ps=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wn.copy(this.origin).addScaledVector(this.direction,t),wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Za.copy(e).add(t).multiplyScalar(.5),Ks.copy(t).sub(e).normalize(),Vn.copy(this.origin).sub(Za);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ks),o=Vn.dot(this.direction),l=-Vn.dot(Ks),c=Vn.lengthSq(),u=Math.abs(1-a*a),f,d,p,_;if(u>0)if(f=a*l-o,d=a*o-l,_=r*u,f>=0)if(d>=-_)if(d<=_){let g=1/u;f*=g,d*=g,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Za).addScaledVector(Ks,d),p}intersectSphere(e,t){wn.subVectors(e.center,this.origin);let n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wn)!==null}intersectTriangle(e,t,n,s,r){$a.subVectors(t,e),js.subVectors(n,e),Ja.crossVectors($a,js);let a=this.direction.dot(Ja),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vn.subVectors(this.origin,e);let l=o*this.direction.dot(js.crossVectors(Vn,js));if(l<0)return null;let c=o*this.direction.dot($a.cross(Vn));if(c<0||l+c>a)return null;let u=-o*Vn.dot(Ja);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class i{constructor(e,t,n,s,r,a,o,l,c,u,f,d,p,_,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,d,p,_,g,m)}set(e,t,n,s,r,a,o,l,c,u,f,d,p,_,g,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=_,h[11]=g,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ii.setFromMatrixColumn(e,0).length(),r=1/Ii.setFromMatrixColumn(e,1).length(),a=1/Ii.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*u,p=a*f,_=o*u,g=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+_*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,p=l*f,_=c*u,g=c*f;t[0]=d+g*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=p*o-_,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,p=l*f,_=c*u,g=c*f;t[0]=d-g*o,t[4]=-a*f,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*u,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,p=a*f,_=o*u,g=o*f;t[0]=l*u,t[4]=_*c-p,t[8]=d*c+g,t[1]=l*f,t[5]=g*c+d,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,_=o*l,g=o*c;t[0]=l*u,t[4]=g-d*f,t[8]=_*f+p,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*f+_,t[10]=d-g*f}else if(e.order==="XZY"){let d=a*l,p=a*c,_=o*l,g=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+g,t[5]=a*u,t[9]=p*f-_,t[2]=_*f-p,t[6]=o*u,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sh,e,wh)}lookAt(e,t,n){let s=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),Gn.crossVectors(n,Yt),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),Gn.crossVectors(n,Yt)),Gn.normalize(),Qs.crossVectors(Yt,Gn),s[0]=Gn.x,s[4]=Qs.x,s[8]=Yt.x,s[1]=Gn.y,s[5]=Qs.y,s[9]=Yt.y,s[2]=Gn.z,s[6]=Qs.z,s[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],p=n[13],_=n[2],g=n[6],m=n[10],h=n[14],b=n[3],v=n[7],x=n[11],E=n[15],S=s[0],T=s[4],I=s[8],y=s[12],M=s[1],A=s[5],k=s[9],G=s[13],F=s[2],W=s[6],V=s[10],z=s[14],H=s[3],Z=s[7],ee=s[11],te=s[15];return r[0]=a*S+o*M+l*F+c*H,r[4]=a*T+o*A+l*W+c*Z,r[8]=a*I+o*k+l*V+c*ee,r[12]=a*y+o*G+l*z+c*te,r[1]=u*S+f*M+d*F+p*H,r[5]=u*T+f*A+d*W+p*Z,r[9]=u*I+f*k+d*V+p*ee,r[13]=u*y+f*G+d*z+p*te,r[2]=_*S+g*M+m*F+h*H,r[6]=_*T+g*A+m*W+h*Z,r[10]=_*I+g*k+m*V+h*ee,r[14]=_*y+g*G+m*z+h*te,r[3]=b*S+v*M+x*F+E*H,r[7]=b*T+v*A+x*W+E*Z,r[11]=b*I+v*k+x*V+E*ee,r[15]=b*y+v*G+x*z+E*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],p=e[14],_=e[3],g=e[7],m=e[11],h=e[15];return _*(+r*l*f-s*c*f-r*o*d+n*c*d+s*o*p-n*l*p)+g*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*u-r*l*u)+m*(+t*c*f-t*o*p-r*a*f+n*a*p+r*o*u-n*c*u)+h*(-s*o*u-t*l*f+t*o*d+s*a*f-n*a*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],p=e[11],_=e[12],g=e[13],m=e[14],h=e[15],b=f*m*c-g*d*c+g*l*p-o*m*p-f*l*h+o*d*h,v=_*d*c-u*m*c-_*l*p+a*m*p+u*l*h-a*d*h,x=u*g*c-_*f*c+_*o*p-a*g*p-u*o*h+a*f*h,E=_*f*l-u*g*l-_*o*d+a*g*d+u*o*m-a*f*m,S=t*b+n*v+s*x+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=b*T,e[1]=(g*d*r-f*m*r-g*s*p+n*m*p+f*s*h-n*d*h)*T,e[2]=(o*m*r-g*l*r+g*s*c-n*m*c-o*s*h+n*l*h)*T,e[3]=(f*l*r-o*d*r-f*s*c+n*d*c+o*s*p-n*l*p)*T,e[4]=v*T,e[5]=(u*m*r-_*d*r+_*s*p-t*m*p-u*s*h+t*d*h)*T,e[6]=(_*l*r-a*m*r-_*s*c+t*m*c+a*s*h-t*l*h)*T,e[7]=(a*d*r-u*l*r+u*s*c-t*d*c-a*s*p+t*l*p)*T,e[8]=x*T,e[9]=(_*f*r-u*g*r-_*n*p+t*g*p+u*n*h-t*f*h)*T,e[10]=(a*g*r-_*o*r+_*n*c-t*g*c-a*n*h+t*o*h)*T,e[11]=(u*o*r-a*f*r-u*n*c+t*f*c+a*n*p-t*o*p)*T,e[12]=E*T,e[13]=(u*g*s-_*f*s+_*n*d-t*g*d-u*n*m+t*f*m)*T,e[14]=(_*o*s-a*g*s-_*n*l+t*g*l+a*n*m-t*o*m)*T,e[15]=(a*f*s-u*o*s+u*n*l-t*f*l-a*n*d+t*o*d)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,d=r*c,p=r*u,_=r*f,g=a*u,m=a*f,h=o*f,b=l*c,v=l*u,x=l*f,E=n.x,S=n.y,T=n.z;return s[0]=(1-(g+h))*E,s[1]=(p+x)*E,s[2]=(_-v)*E,s[3]=0,s[4]=(p-x)*S,s[5]=(1-(d+h))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(_+v)*T,s[9]=(m-b)*T,s[10]=(1-(d+g))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ii.set(s[0],s[1],s[2]).length(),a=Ii.set(s[4],s[5],s[6]).length(),o=Ii.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],cn.copy(this);let c=1/r,u=1/a,f=1/o;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=u,cn.elements[5]*=u,cn.elements[6]*=u,cn.elements[8]*=f,cn.elements[9]*=f,cn.elements[10]*=f,t.setFromRotationMatrix(cn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=hn,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),_,g;if(l)_=r/(a-r),g=a*r/(a-r);else if(o===hn)_=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ds)_=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=hn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),_,g;if(l)_=1/(a-r),g=a/(a-r);else if(o===hn)_=-2/(a-r),g=-(a+r)/(a-r);else if(o===ds)_=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ii=new X,cn=new pt,Sh=new X(0,0,0),wh=new X(1,1,1),Gn=new X,Qs=new X,Yt=new X,hc=new pt,uc=new un,vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uc.setFromEuler(this),this.setFromQuaternion(uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var ms=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Eh=0,dc=new X,Pi=new un,En=new pt,er=new X,as=new X,Th=new X,Ah=new un,fc=new X(1,0,0),pc=new X(0,1,0),mc=new X(0,0,1),gc={type:"added"},Rh={type:"removed"},Li={type:"childadded",child:null},Ka={type:"childremoved",child:null},bt=class i extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new vn,n=new un,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new $e}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.premultiply(Pi),this}rotateX(e){return this.rotateOnAxis(fc,e)}rotateY(e){return this.rotateOnAxis(pc,e)}rotateZ(e){return this.rotateOnAxis(mc,e)}translateOnAxis(e,t){return dc.copy(e).applyQuaternion(this.quaternion),this.position.add(dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fc,e)}translateY(e){return this.translateOnAxis(pc,e)}translateZ(e){return this.translateOnAxis(mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?er.copy(e):er.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(as,er,this.up):En.lookAt(er,as,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),Pi.setFromRotationMatrix(En),this.quaternion.premultiply(Pi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gc),Li.child=e,this.dispatchEvent(Li),Li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rh),Ka.child=e,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),En.multiply(e.parent.matrixWorld)),e.applyMatrix4(En),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gc),Li.child=e,this.dispatchEvent(Li),Li.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,Th),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,Ah,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};bt.DEFAULT_UP=new X(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=new X,Tn=new X,ja=new X,An=new X,Di=new X,Ui=new X,vc=new X,Qa=new X,eo=new X,to=new X,no=new ut,io=new ut,so=new ut,qn=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ln.subVectors(e,t),s.cross(ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ln.subVectors(s,t),Tn.subVectors(n,t),ja.subVectors(e,t);let a=ln.dot(ln),o=ln.dot(Tn),l=ln.dot(ja),c=Tn.dot(Tn),u=Tn.dot(ja),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*u)*d,_=(a*u-o*l)*d;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return no.setScalar(0),io.setScalar(0),so.setScalar(0),no.fromBufferAttribute(e,t),io.fromBufferAttribute(e,n),so.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(no,r.x),a.addScaledVector(io,r.y),a.addScaledVector(so,r.z),a}static isFrontFacing(e,t,n,s){return ln.subVectors(n,t),Tn.subVectors(e,t),ln.cross(Tn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),ln.cross(Tn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Di.subVectors(s,n),Ui.subVectors(r,n),Qa.subVectors(e,n);let l=Di.dot(Qa),c=Ui.dot(Qa);if(l<=0&&c<=0)return t.copy(n);eo.subVectors(e,s);let u=Di.dot(eo),f=Ui.dot(eo);if(u>=0&&f<=u)return t.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Di,a);to.subVectors(e,r);let p=Di.dot(to),_=Ui.dot(to);if(_>=0&&p<=_)return t.copy(r);let g=p*c-l*_;if(g<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Ui,o);let m=u*_-p*f;if(m<=0&&f-u>=0&&p-_>=0)return vc.subVectors(r,s),o=(f-u)/(f-u+(p-_)),t.copy(s).addScaledVector(vc,o);let h=1/(m+g+d);return a=g*h,o=d*h,t.copy(n).addScaledVector(Di,a).addScaledVector(Ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function ro(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=xh(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ro(a,r,e+1/3),this.g=ro(a,r,e),this.b=ro(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=xl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return at.workingToColorSpace(Lt.copy(this),e),Math.round(st(Lt.r*255,0,255))*65536+Math.round(st(Lt.g*255,0,255))*256+Math.round(st(Lt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Lt.copy(this),t);let n=Lt.r,s=Lt.g,r=Lt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=Mt){at.workingToColorSpace(Lt.copy(this),e);let t=Lt.r,n=Lt.g,s=Lt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(tr);let n=Ha(Wn.h,tr.h,t),s=Ha(Wn.s,tr.s,t),r=Ha(Wn.l,tr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lt=new je;je.NAMES=xl;var Ch=0,$n=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=In,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gr,this.blendDst=vr,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=po,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oi,this.stencilZFail=oi,this.stencilZPass=oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==In&&(n.blending=this.blending),this.side!==Cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gr&&(n.blendSrc=this.blendSrc),this.blendDst!==vr&&(n.blendDst=this.blendDst),this.blendEquation!==Zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==po&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hi=class extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var yt=new X,nr=new Ke,Ih=0,Ze=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ih++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mo,this.updateRanges=[],this.gpuType=Qt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix3(e),this.setXY(t,nr.x,nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=is(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=is(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=is(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=is(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=is(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mo&&(e.usage=this.usage),e}};var gs=class extends Ze{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vs=class extends Ze{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends Ze{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ph=0,rn=new pt,ao=new bt,Ni=new X,Zt=new gn,os=new gn,Et=new X,dt=class i extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uo(e)?vs:gs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return ao.lookAt(e),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zt.setFromBufferAttribute(r),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];os.setFromBufferAttribute(o),this.morphTargetsRelative?(Et.addVectors(Zt.min,os.min),Zt.expandByPoint(Et),Et.addVectors(Zt.max,os.max),Zt.expandByPoint(Et)):(Zt.expandByPoint(os.min),Zt.expandByPoint(os.max))}Zt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Et.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Et));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Et.fromBufferAttribute(o,c),l&&(Ni.fromBufferAttribute(e,c),Et.add(Ni)),s=Math.max(s,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new X,l[I]=new X;let c=new X,u=new X,f=new X,d=new Ke,p=new Ke,_=new Ke,g=new X,m=new X;function h(I,y,M){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,y),f.fromBufferAttribute(n,M),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,y),_.fromBufferAttribute(r,M),u.sub(c),f.sub(c),p.sub(d),_.sub(d);let A=1/(p.x*_.y-_.x*p.y);isFinite(A)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(A),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(A),o[I].add(g),o[y].add(g),o[M].add(g),l[I].add(m),l[y].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,y=b.length;I<y;++I){let M=b[I],A=M.start,k=M.count;for(let G=A,F=A+k;G<F;G+=3)h(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let v=new X,x=new X,E=new X,S=new X;function T(I){E.fromBufferAttribute(s,I),S.copy(E);let y=o[I];v.copy(y),v.sub(E.multiplyScalar(E.dot(y))).normalize(),x.crossVectors(S,y);let A=x.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,A)}for(let I=0,y=b.length;I<y;++I){let M=b[I],A=M.start,k=M.count;for(let G=A,F=A+k;G<F;G+=3)T(e.getX(G+0)),T(e.getX(G+1)),T(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,u=new X,f=new X;if(e)for(let d=0,p=e.count;d<p;d+=3){let _=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),p=0,_=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*u;for(let h=0;h<u;h++)d[_++]=c[p++]}return new Ze(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xc=new pt,ri=new ps,ir=new kt,_c=new X,sr=new X,rr=new X,ar=new X,oo=new X,or=new X,yc=new X,cr=new X,ft=class extends bt{constructor(e=new dt,t=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(oo.fromBufferAttribute(f,e),a?or.addScaledVector(oo,u):or.addScaledVector(oo.sub(t),u))}t.add(or)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(r),ri.copy(e.ray).recast(e.near),!(ir.containsPoint(ri.origin)===!1&&(ri.intersectSphere(ir,_c)===null||ri.origin.distanceToSquared(_c)>(e.far-e.near)**2))&&(xc.copy(r).invert(),ri.copy(e.ray).applyMatrix4(xc),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=d.length;_<g;_++){let m=d[_],h=a[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,E=v;x<E;x+=3){let S=o.getX(x),T=o.getX(x+1),I=o.getX(x+2);s=lr(this,h,e,n,c,u,f,S,T,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=_,h=g;m<h;m+=3){let b=o.getX(m),v=o.getX(m+1),x=o.getX(m+2);s=lr(this,a,e,n,c,u,f,b,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,g=d.length;_<g;_++){let m=d[_],h=a[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,E=v;x<E;x+=3){let S=x,T=x+1,I=x+2;s=lr(this,h,e,n,c,u,f,S,T,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=_,h=g;m<h;m+=3){let b=m,v=m+1,x=m+2;s=lr(this,a,e,n,c,u,f,b,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Lh(i,e,t,n,s,r,a,o){let l;if(e.side===Ct?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Cn,o),l===null)return null;cr.copy(o),cr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(cr);return c<t.near||c>t.far?null:{distance:c,point:cr.clone(),object:i}}function lr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,sr),i.getVertexPosition(l,rr),i.getVertexPosition(c,ar);let u=Lh(i,e,t,n,sr,rr,ar,yc);if(u){let f=new X;qn.getBarycoord(yc,sr,rr,ar,f),s&&(u.uv=qn.getInterpolatedAttribute(s,o,l,c,f,new Ke)),r&&(u.uv1=qn.getInterpolatedAttribute(r,o,l,c,f,new Ke)),a&&(u.normal=qn.getInterpolatedAttribute(a,o,l,c,f,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new X,materialIndex:0};qn.getNormal(sr,rr,ar,d.normal),u.face=d,u.barycoord=f}return u}var Un=class i extends dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,p=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(f,2));function _(g,m,h,b,v,x,E,S,T,I,y){let M=x/T,A=E/I,k=x/2,G=E/2,F=S/2,W=T+1,V=I+1,z=0,H=0,Z=new X;for(let ee=0;ee<V;ee++){let te=ee*A-G;for(let le=0;le<W;le++){let me=le*M-k;Z[g]=me*b,Z[m]=te*v,Z[h]=F,c.push(Z.x,Z.y,Z.z),Z[g]=0,Z[m]=0,Z[h]=S>0?1:-1,u.push(Z.x,Z.y,Z.z),f.push(le/T),f.push(1-ee/I),z+=1}}for(let ee=0;ee<I;ee++)for(let te=0;te<T;te++){let le=d+te+W*ee,me=d+te+W*(ee+1),fe=d+(te+1)+W*(ee+1),xe=d+(te+1)+W*ee;l.push(le,me,xe),l.push(me,fe,xe),H+=6}o.addGroup(p,H,y),p+=H,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function mi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ft(i){let e={};for(let t=0;t<i.length;t++){let n=mi(i[t]);for(let s in n)e[s]=n[s]}return e}function Dh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function No(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var yn={clone:mi,merge:Ft},Uh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mt=class extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uh,this.fragmentShader=Nh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mi(e.uniforms),this.uniformsGroups=Dh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xs=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xn=new X,Mc=new Ke,bc=new Ke,Dt=class extends xs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z)}getViewSize(e,t){return this.getViewBounds(e,Mc,bc),t.subVectors(bc,Mc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ka*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fi=-90,Oi=1,wr=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dt(Fi,Oi,e,t);s.layers=this.layers,this.add(s);let r=new Dt(Fi,Oi,e,t);r.layers=this.layers,this.add(r);let a=new Dt(Fi,Oi,e,t);a.layers=this.layers,this.add(a);let o=new Dt(Fi,Oi,e,t);o.layers=this.layers,this.add(o);let l=new Dt(Fi,Oi,e,t);l.layers=this.layers,this.add(l);let c=new Dt(Fi,Oi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},_s=class extends At{constructor(e=[],t=fi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Er=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _s(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new mt({name:"CubemapFromEquirect",uniforms:mi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ct,blending:Nn});r.uniforms.tEquirect.value=t;let a=new ft(s,r),o=t.minFilter;return t.minFilter===Nt&&(t.minFilter=Tt),new wr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$t=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fh={type:"move"},Gi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),h=this._getHandJoint(c,g);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&d>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ys=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var dn=class extends At{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ut,u=Ut,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rt=class extends Ze{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Bi=new pt,Sc=new pt,hr=[],wc=new gn,Oh=new pt,cs=new ft,ls=new kt,Jn=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Oh)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bi),wc.copy(e.boundingBox).applyMatrix4(Bi),this.boundingBox.union(wc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bi),ls.copy(e.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(ls)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(cs.geometry=this.geometry,cs.material=this.material,cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ls.copy(this.boundingSphere),ls.applyMatrix4(n),e.ray.intersectsSphere(ls)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bi),Sc.multiplyMatrices(n,Bi),cs.matrixWorld=Sc,cs.raycast(e,hr);for(let a=0,o=hr.length;a<o;a++){let l=hr[a];l.instanceId=r,l.object=this,t.push(l)}hr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dn(new Float32Array(s*this.count),s,this.count,Ji,Qt));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},co=new X,Bh=new X,zh=new $e,pn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=co.subVectors(n,t).cross(Bh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(co),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zh.getNormalMatrix(e),s=this.coplanarPoint(co).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ai=new kt,kh=new Ke(.5,.5),ur=new X,Wi=class{constructor(e=new pn,t=new pn,n=new pn,s=new pn,r=new pn,a=new pn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],p=r[7],_=r[8],g=r[9],m=r[10],h=r[11],b=r[12],v=r[13],x=r[14],E=r[15];if(s[0].setComponents(c-a,p-u,h-_,E-b).normalize(),s[1].setComponents(c+a,p+u,h+_,E+b).normalize(),s[2].setComponents(c+o,p+f,h+g,E+v).normalize(),s[3].setComponents(c-o,p-f,h-g,E-v).normalize(),n)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,p-d,h-m,E-x).normalize();else if(s[4].setComponents(c-l,p-d,h-m,E-x).normalize(),t===hn)s[5].setComponents(c+l,p+d,h+m,E+x).normalize();else if(t===ds)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(e){ai.center.set(0,0,0);let t=kh.distanceTo(e.center);return ai.radius=.7071067811865476+t,ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ur.x=s.normal.x>0?e.max.x:e.min.x,ur.y=s.normal.y>0?e.max.y:e.min.y,ur.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ur)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Tr=class extends $n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ec=new pt,go=new ps,dr=new kt,fr=new X,Ms=class extends bt{constructor(e=new dt,t=new Tr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(s),dr.radius+=r,e.ray.intersectsSphere(dr)===!1)return;Ec.copy(s).invert(),go.copy(e.ray).applyMatrix4(Ec);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=d,g=p;_<g;_++){let m=c.getX(_);fr.fromBufferAttribute(f,m),Tc(fr,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=d,g=p;_<g;_++)fr.fromBufferAttribute(f,_),Tc(fr,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tc(i,e,t,n,s,r,a){let o=go.distanceSqToPoint(i);if(o<t){let l=new X;go.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var bs=class extends At{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ss=class extends At{constructor(e,t,n=Qn,s,r,a,o=Ut,l=Ut,c,u=ki,f=1){if(u!==ki&&u!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ws=class extends At{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xi=class i extends dt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,f=Math.PI/2*e,d=t,p=2*f+d,_=n*2+r,g=s+1,m=new X,h=new X;for(let b=0;b<=_;b++){let v=0,x=0,E=0,S=0;if(b<=n){let y=b/n,M=y*Math.PI/2;x=-u-e*Math.cos(M),E=e*Math.sin(M),S=-e*Math.cos(M),v=y*f}else if(b<=n+r){let y=(b-n)/r;x=-u+y*t,E=e,S=0,v=f+y*d}else{let y=(b-n-r)/n,M=y*Math.PI/2;x=u+e*Math.sin(M),E=e*Math.cos(M),S=e*Math.sin(M),v=f+d+y*f}let T=Math.max(0,Math.min(1,v/p)),I=0;b===0?I=.5/s:b===_&&(I=-.5/s);for(let y=0;y<=s;y++){let M=y/s,A=M*Math.PI*2,k=Math.sin(A),G=Math.cos(A);h.x=-E*G,h.y=x,h.z=E*k,o.push(h.x,h.y,h.z),m.set(-E*G,S,E*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+I,T)}if(b>0){let y=(b-1)*g;for(let M=0;M<s;M++){let A=y+M,k=y+M+1,G=b*g+M,F=b*g+M+1;a.push(A,k,G),a.push(k,F,G)}}}this.setIndex(a),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Es=class i extends dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],p=[],_=0,g=[],m=n/2,h=0;b(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(p,2));function b(){let x=new X,E=new X,S=0,T=(t-e)/n;for(let I=0;I<=r;I++){let y=[],M=I/r,A=M*(t-e)+e;for(let k=0;k<=s;k++){let G=k/s,F=G*l+o,W=Math.sin(F),V=Math.cos(F);E.x=A*W,E.y=-M*n+m,E.z=A*V,f.push(E.x,E.y,E.z),x.set(W,T,V).normalize(),d.push(x.x,x.y,x.z),p.push(G,1-M),y.push(_++)}g.push(y)}for(let I=0;I<s;I++)for(let y=0;y<r;y++){let M=g[y][I],A=g[y+1][I],k=g[y+1][I+1],G=g[y][I+1];(e>0||y!==0)&&(u.push(M,A,G),S+=3),(t>0||y!==r-1)&&(u.push(A,k,G),S+=3)}c.addGroup(h,S,0),h+=S}function v(x){let E=_,S=new Ke,T=new X,I=0,y=x===!0?e:t,M=x===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),_++;let A=_;for(let k=0;k<=s;k++){let F=k/s*l+o,W=Math.cos(F),V=Math.sin(F);T.x=y*V,T.y=m*M,T.z=y*W,f.push(T.x,T.y,T.z),d.push(0,M,0),S.x=W*.5+.5,S.y=V*.5*M+.5,p.push(S.x,S.y),_++}for(let k=0;k<s;k++){let G=E+k,F=A+k;x===!0?u.push(F,F+1,G):u.push(F+1,F,G),I+=3}c.addGroup(h,I,x===!0?1:2),h+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ar=class i extends dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let v=new X,x=new X,E=new X;for(let S=0;S<t.length;S+=3)p(t[S+0],v),p(t[S+1],x),p(t[S+2],E),l(v,x,E,b)}function l(b,v,x,E){let S=E+1,T=[];for(let I=0;I<=S;I++){T[I]=[];let y=b.clone().lerp(x,I/S),M=v.clone().lerp(x,I/S),A=S-I;for(let k=0;k<=A;k++)k===0&&I===S?T[I][k]=y:T[I][k]=y.clone().lerp(M,k/A)}for(let I=0;I<S;I++)for(let y=0;y<2*(S-I)-1;y++){let M=Math.floor(y/2);y%2===0?(d(T[I][M+1]),d(T[I+1][M]),d(T[I][M])):(d(T[I][M+1]),d(T[I+1][M+1]),d(T[I+1][M]))}}function c(b){let v=new X;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(b),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function u(){let b=new X;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let x=m(b)/2/Math.PI+.5,E=h(b)/Math.PI+.5;a.push(x,1-E)}_(),f()}function f(){for(let b=0;b<a.length;b+=6){let v=a[b+0],x=a[b+2],E=a[b+4],S=Math.max(v,x,E),T=Math.min(v,x,E);S>.9&&T<.1&&(v<.2&&(a[b+0]+=1),x<.2&&(a[b+2]+=1),E<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function p(b,v){let x=b*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function _(){let b=new X,v=new X,x=new X,E=new X,S=new Ke,T=new Ke,I=new Ke;for(let y=0,M=0;y<r.length;y+=9,M+=6){b.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),S.set(a[M+0],a[M+1]),T.set(a[M+2],a[M+3]),I.set(a[M+4],a[M+5]),E.copy(b).add(v).add(x).divideScalar(3);let A=m(E);g(S,M+0,b,A),g(T,M+2,v,A),g(I,M+4,x,A)}}function g(b,v,x,E){E<0&&b.x===1&&(a[v]=b.x-1),x.x===0&&x.z===0&&(a[v]=E/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function h(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ts=class i extends Ar{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var As=class i extends dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,d=t/l,p=[],_=[],g=[],m=[];for(let h=0;h<u;h++){let b=h*d-a;for(let v=0;v<c;v++){let x=v*f-r;_.push(x,-b,0),g.push(0,0,1),m.push(v/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let b=0;b<o;b++){let v=b+c*h,x=b+c*(h+1),E=b+1+c*(h+1),S=b+1+c*h;p.push(v,x,S),p.push(x,E,S)}this.setIndex(p),this.setAttribute("position",new xt(_,3)),this.setAttribute("normal",new xt(g,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ui=class i extends dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new X,d=new X,p=[],_=[],g=[],m=[];for(let h=0;h<=n;h++){let b=[],v=h/n,x=0;h===0&&a===0?x=.5/t:h===n&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let S=E/t;f.x=-e*Math.cos(s+S*r)*Math.sin(a+v*o),f.y=e*Math.cos(a+v*o),f.z=e*Math.sin(s+S*r)*Math.sin(a+v*o),_.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),m.push(S+x,1-v),b.push(c++)}u.push(b)}for(let h=0;h<n;h++)for(let b=0;b<t;b++){let v=u[h][b+1],x=u[h][b],E=u[h+1][b],S=u[h+1][b+1];(h!==0||a>0)&&p.push(v,x,S),(h!==n-1||l<Math.PI)&&p.push(x,E,S)}this.setIndex(p),this.setAttribute("position",new xt(_,3)),this.setAttribute("normal",new xt(g,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rr=class extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cr=class extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Hh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var di=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ir=class extends di{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ho,endingEnd:ho}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uo:r=e,o=2*t-n;break;case fo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uo:a=e,l=2*n-t;break;case fo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,_=(n-t)/(s-t),g=_*_,m=g*_,h=-d*m+2*d*g-d*_,b=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*_+1,v=(-1-p)*m+(1.5+p)*g+.5*_,x=p*m-p*g;for(let E=0;E!==o;++E)r[E]=h*a[u+E]+b*a[c+E]+v*a[l+E]+x*a[f+E];return r}},Pr=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},Lr=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pr(t,this.TimeBufferType),this.values=pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pr(e.times,Array),values:pr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ir(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hs:t=this.InterpolantFactoryMethodDiscrete;break;case _r:t=this.InterpolantFactoryMethodLinear;break;case mr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hs;case this.InterpolantFactoryMethodLinear:return _r;case this.InterpolantFactoryMethodSmooth:return mr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Hh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,p=f+n;for(let _=0;_!==n;++_){let g=t[f+_];if(g!==t[d+_]||g!==t[p+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Jt.prototype.ValueTypeName="";Jt.prototype.TimeBufferType=Float32Array;Jt.prototype.ValueBufferType=Float32Array;Jt.prototype.DefaultInterpolation=_r;var Kn=class extends Jt{constructor(e,t,n){super(e,t,n)}};Kn.prototype.ValueTypeName="bool";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=hs;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Dr=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};Dr.prototype.ValueTypeName="color";var Ur=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};Ur.prototype.ValueTypeName="number";var Nr=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)un.slerpFlat(r,0,a,c-o,a,c,l);return r}},Rs=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Nr(this.times,this.values,this.getValueSize(),e)}};Rs.prototype.ValueTypeName="quaternion";Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends Jt{constructor(e,t,n){super(e,t,n)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=hs;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};Fr.prototype.ValueTypeName="vector";var Or=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],_=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},_l=new Or,Br=class{constructor(e){this.manager=e!==void 0?e:_l,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Br.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var lo=new pt,Ac=new X,Rc=new X,vo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=jt,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ac.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ac),Rc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rc),t.updateMatrixWorld(),lo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Cs=class extends xs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xo=class extends vo{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new xo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var xn=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var kr=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Fo="\\[\\]\\.:\\/",Vh=new RegExp("["+Fo+"]","g"),Oo="[^"+Fo+"]",Gh="[^"+Fo.replace("\\.","")+"]",Wh=/((?:WC+[\/:])*)/.source.replace("WC",Oo),Xh=/(WCOD+)?/.source.replace("WCOD",Gh),qh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oo),Yh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oo),Zh=new RegExp("^"+Wh+Xh+qh+Yh+"$"),$h=["material","materials","bones","map"],_o=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vh,"")}static parseTrackName(e){let t=Zh.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$h.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=_o;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zm=new Float32Array(1);function Bo(i,e,t,n){let s=Jh(n);switch(t){case Io:return i*e;case Ji:return i*e/s.components*s.byteLength;case ta:return i*e/s.components*s.byteLength;case Us:return i*e*2/s.components*s.byteLength;case na:return i*e*2/s.components*s.byteLength;case Po:return i*e*3/s.components*s.byteLength;case Wt:return i*e*4/s.components*s.byteLength;case ia:return i*e*4/s.components*s.byteLength;case Ns:case Fs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Os:case Bs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ra:case oa:return Math.max(i,16)*Math.max(e,8)/4;case sa:case aa:return Math.max(i,8)*Math.max(e,8)/2;case ca:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case da:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ma:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ga:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case va:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _a:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ya:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ea:case Ta:case Aa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ra:case Ca:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ia:case Pa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jh(i){switch(i){case jt:case To:return{byteLength:1,components:1};case qi:case Ao:case Yi:return{byteLength:2,components:1};case Qr:case ea:return{byteLength:2,components:4};case Qn:case jr:case Qt:return{byteLength:4,components:1};case Ro:case Co:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Gl(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jh(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<f.length;p++){let _=f[d],g=f[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let g=f[p];i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Qh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eu=`#ifdef USE_ALPHAHASH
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
#endif`,tu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,su=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ru=`#ifdef USE_AOMAP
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
#endif`,au=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ou=`#ifdef USE_BATCHING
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
#endif`,cu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,du=`#ifdef USE_IRIDESCENCE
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
#endif`,fu=`#ifdef USE_BUMPMAP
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
#endif`,pu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_u=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bu=`#define PI 3.141592653589793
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
} // validated`,Su=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wu=`vec3 transformedNormal = objectNormal;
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
#endif`,Eu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Au=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ru=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Iu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pu=`#ifdef USE_ENVMAP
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
#endif`,Lu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Du=`#ifdef USE_ENVMAP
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
#endif`,Uu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Fu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ou=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ku=`#ifdef USE_GRADIENTMAP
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
}`,Hu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wu=`uniform bool receiveShadow;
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
#endif`,Xu=`#ifdef USE_ENVMAP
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
#endif`,qu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$u=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ju=`PhysicalMaterial material;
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
#endif`,Ku=`struct PhysicalMaterial {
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
}`,ju=`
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
#endif`,Qu=`#if defined( RE_IndirectDiffuse )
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
#endif`,ed=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,td=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,id=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ad=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,od=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cd=`#if defined( USE_POINTS_UV )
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
#endif`,ld=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ud=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pd=`#ifdef USE_MORPHTARGETS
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
#endif`,md=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_d=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Md=`#ifdef USE_NORMALMAP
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
#endif`,bd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ed=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Td=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ad=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Id=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ld=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ud=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Od=`float getShadowMask() {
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
}`,Bd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zd=`#ifdef USE_SKINNING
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
#endif`,kd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hd=`#ifdef USE_SKINNING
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
#endif`,Vd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qd=`#ifdef USE_TRANSMISSION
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
#endif`,Yd=`#ifdef USE_TRANSMISSION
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
#endif`,Zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$d=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qd=`uniform sampler2D t2D;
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
}`,ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rf=`#include <common>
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
}`,af=`#if DEPTH_PACKING == 3200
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
}`,of=`#define DISTANCE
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
}`,cf=`#define DISTANCE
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
}`,lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uf=`uniform float scale;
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
}`,df=`uniform vec3 diffuse;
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
}`,ff=`#include <common>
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
}`,pf=`uniform vec3 diffuse;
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
}`,mf=`#define LAMBERT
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
}`,gf=`#define LAMBERT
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
}`,vf=`#define MATCAP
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
}`,xf=`#define MATCAP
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
}`,_f=`#define NORMAL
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
}`,yf=`#define NORMAL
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
}`,Mf=`#define PHONG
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
}`,bf=`#define PHONG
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
}`,Sf=`#define STANDARD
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
}`,wf=`#define STANDARD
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
}`,Ef=`#define TOON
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
}`,Tf=`#define TOON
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
}`,Af=`uniform float size;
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
}`,Rf=`uniform vec3 diffuse;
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
}`,Cf=`#include <common>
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
}`,If=`uniform vec3 color;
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
}`,Pf=`uniform float rotation;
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
}`,Lf=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Qh,alphahash_pars_fragment:eu,alphamap_fragment:tu,alphamap_pars_fragment:nu,alphatest_fragment:iu,alphatest_pars_fragment:su,aomap_fragment:ru,aomap_pars_fragment:au,batching_pars_vertex:ou,batching_vertex:cu,begin_vertex:lu,beginnormal_vertex:hu,bsdfs:uu,iridescence_fragment:du,bumpmap_pars_fragment:fu,clipping_planes_fragment:pu,clipping_planes_pars_fragment:mu,clipping_planes_pars_vertex:gu,clipping_planes_vertex:vu,color_fragment:xu,color_pars_fragment:_u,color_pars_vertex:yu,color_vertex:Mu,common:bu,cube_uv_reflection_fragment:Su,defaultnormal_vertex:wu,displacementmap_pars_vertex:Eu,displacementmap_vertex:Tu,emissivemap_fragment:Au,emissivemap_pars_fragment:Ru,colorspace_fragment:Cu,colorspace_pars_fragment:Iu,envmap_fragment:Pu,envmap_common_pars_fragment:Lu,envmap_pars_fragment:Du,envmap_pars_vertex:Uu,envmap_physical_pars_fragment:Xu,envmap_vertex:Nu,fog_vertex:Fu,fog_pars_vertex:Ou,fog_fragment:Bu,fog_pars_fragment:zu,gradientmap_pars_fragment:ku,lightmap_pars_fragment:Hu,lights_lambert_fragment:Vu,lights_lambert_pars_fragment:Gu,lights_pars_begin:Wu,lights_toon_fragment:qu,lights_toon_pars_fragment:Yu,lights_phong_fragment:Zu,lights_phong_pars_fragment:$u,lights_physical_fragment:Ju,lights_physical_pars_fragment:Ku,lights_fragment_begin:ju,lights_fragment_maps:Qu,lights_fragment_end:ed,logdepthbuf_fragment:td,logdepthbuf_pars_fragment:nd,logdepthbuf_pars_vertex:id,logdepthbuf_vertex:sd,map_fragment:rd,map_pars_fragment:ad,map_particle_fragment:od,map_particle_pars_fragment:cd,metalnessmap_fragment:ld,metalnessmap_pars_fragment:hd,morphinstance_vertex:ud,morphcolor_vertex:dd,morphnormal_vertex:fd,morphtarget_pars_vertex:pd,morphtarget_vertex:md,normal_fragment_begin:gd,normal_fragment_maps:vd,normal_pars_fragment:xd,normal_pars_vertex:_d,normal_vertex:yd,normalmap_pars_fragment:Md,clearcoat_normal_fragment_begin:bd,clearcoat_normal_fragment_maps:Sd,clearcoat_pars_fragment:wd,iridescence_pars_fragment:Ed,opaque_fragment:Td,packing:Ad,premultiplied_alpha_fragment:Rd,project_vertex:Cd,dithering_fragment:Id,dithering_pars_fragment:Pd,roughnessmap_fragment:Ld,roughnessmap_pars_fragment:Dd,shadowmap_pars_fragment:Ud,shadowmap_pars_vertex:Nd,shadowmap_vertex:Fd,shadowmask_pars_fragment:Od,skinbase_vertex:Bd,skinning_pars_vertex:zd,skinning_vertex:kd,skinnormal_vertex:Hd,specularmap_fragment:Vd,specularmap_pars_fragment:Gd,tonemapping_fragment:Wd,tonemapping_pars_fragment:Xd,transmission_fragment:qd,transmission_pars_fragment:Yd,uv_pars_fragment:Zd,uv_pars_vertex:$d,uv_vertex:Jd,worldpos_vertex:Kd,background_vert:jd,background_frag:Qd,backgroundCube_vert:ef,backgroundCube_frag:tf,cube_vert:nf,cube_frag:sf,depth_vert:rf,depth_frag:af,distanceRGBA_vert:of,distanceRGBA_frag:cf,equirect_vert:lf,equirect_frag:hf,linedashed_vert:uf,linedashed_frag:df,meshbasic_vert:ff,meshbasic_frag:pf,meshlambert_vert:mf,meshlambert_frag:gf,meshmatcap_vert:vf,meshmatcap_frag:xf,meshnormal_vert:_f,meshnormal_frag:yf,meshphong_vert:Mf,meshphong_frag:bf,meshphysical_vert:Sf,meshphysical_frag:wf,meshtoon_vert:Ef,meshtoon_frag:Tf,points_vert:Af,points_frag:Rf,shadow_vert:Cf,shadow_frag:If,sprite_vert:Pf,sprite_frag:Lf},be={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Mn={basic:{uniforms:Ft([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Ft([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new je(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Ft([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Ft([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Ft([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new je(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Ft([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Ft([be.points,be.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Ft([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Ft([be.common,be.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Ft([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Ft([be.sprite,be.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:Ft([be.common,be.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:Ft([be.lights,be.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Mn.physical={uniforms:Ft([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var La={r:0,b:0,g:0},gi=new vn,Df=new pt;function Uf(i,e,t,n,s,r,a){let o=new je(0),l=r===!0?0:1,c,u,f=null,d=0,p=null;function _(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function g(v){let x=!1,E=_(v);E===null?h(o,l):E&&E.isColor&&(h(E,1),x=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){let E=_(x);E&&(E.isCubeTexture||E.mapping===Ls)?(u===void 0&&(u=new ft(new Un(1,1,1),new mt({name:"BackgroundCubeMaterial",uniforms:mi(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),gi.copy(x.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Df.makeRotationFromEuler(gi)),u.material.toneMapped=at.getTransfer(E.colorSpace)!==ht,(f!==E||d!==E.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=E,d=E.version,p=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new ft(new As(2,2),new mt({name:"BackgroundMaterial",uniforms:mi(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=at.getTransfer(E.colorSpace)!==ht,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||d!==E.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=E,d=E.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function h(v,x){v.getRGB(La,No(i)),n.buffers.color.setClear(La.r,La.g,La.b,x,a)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),l=x,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,h(o,l)},render:g,addToRenderList:m,dispose:b}}function Nf(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,A,k,G,F){let W=!1,V=f(G,k,A);r!==V&&(r=V,c(r.object)),W=p(M,G,k,F),W&&_(M,G,k,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(M,A,k,G),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function f(M,A,k){let G=k.wireframe===!0,F=n[M.id];F===void 0&&(F={},n[M.id]=F);let W=F[A.id];W===void 0&&(W={},F[A.id]=W);let V=W[G];return V===void 0&&(V=d(l()),W[G]=V),V}function d(M){let A=[],k=[],G=[];for(let F=0;F<t;F++)A[F]=0,k[F]=0,G[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:k,attributeDivisors:G,object:M,attributes:{},index:null}}function p(M,A,k,G){let F=r.attributes,W=A.attributes,V=0,z=k.getAttributes();for(let H in z)if(z[H].location>=0){let ee=F[H],te=W[H];if(te===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(te=M.instanceColor)),ee===void 0||ee.attribute!==te||te&&ee.data!==te.data)return!0;V++}return r.attributesNum!==V||r.index!==G}function _(M,A,k,G){let F={},W=A.attributes,V=0,z=k.getAttributes();for(let H in z)if(z[H].location>=0){let ee=W[H];ee===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor));let te={};te.attribute=ee,ee&&ee.data&&(te.data=ee.data),F[H]=te,V++}r.attributes=F,r.attributesNum=V,r.index=G}function g(){let M=r.newAttributes;for(let A=0,k=M.length;A<k;A++)M[A]=0}function m(M){h(M,0)}function h(M,A){let k=r.newAttributes,G=r.enabledAttributes,F=r.attributeDivisors;k[M]=1,G[M]===0&&(i.enableVertexAttribArray(M),G[M]=1),F[M]!==A&&(i.vertexAttribDivisor(M,A),F[M]=A)}function b(){let M=r.newAttributes,A=r.enabledAttributes;for(let k=0,G=A.length;k<G;k++)A[k]!==M[k]&&(i.disableVertexAttribArray(k),A[k]=0)}function v(M,A,k,G,F,W,V){V===!0?i.vertexAttribIPointer(M,A,k,F,W):i.vertexAttribPointer(M,A,k,G,F,W)}function x(M,A,k,G){g();let F=G.attributes,W=k.getAttributes(),V=A.defaultAttributeValues;for(let z in W){let H=W[z];if(H.location>=0){let Z=F[z];if(Z===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){let ee=Z.normalized,te=Z.itemSize,le=e.get(Z);if(le===void 0)continue;let me=le.buffer,fe=le.type,xe=le.bytesPerElement,q=fe===i.INT||fe===i.UNSIGNED_INT||Z.gpuType===jr;if(Z.isInterleavedBufferAttribute){let $=Z.data,pe=$.stride,Le=Z.offset;if($.isInstancedInterleavedBuffer){for(let Se=0;Se<H.locationSize;Se++)h(H.location+Se,$.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Se=0;Se<H.locationSize;Se++)m(H.location+Se);i.bindBuffer(i.ARRAY_BUFFER,me);for(let Se=0;Se<H.locationSize;Se++)v(H.location+Se,te/H.locationSize,fe,ee,pe*xe,(Le+te/H.locationSize*Se)*xe,q)}else{if(Z.isInstancedBufferAttribute){for(let $=0;$<H.locationSize;$++)h(H.location+$,Z.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let $=0;$<H.locationSize;$++)m(H.location+$);i.bindBuffer(i.ARRAY_BUFFER,me);for(let $=0;$<H.locationSize;$++)v(H.location+$,te/H.locationSize,fe,ee,te*xe,te/H.locationSize*$*xe,q)}}else if(V!==void 0){let ee=V[z];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(H.location,ee);break;case 3:i.vertexAttrib3fv(H.location,ee);break;case 4:i.vertexAttrib4fv(H.location,ee);break;default:i.vertexAttrib1fv(H.location,ee)}}}}b()}function E(){I();for(let M in n){let A=n[M];for(let k in A){let G=A[k];for(let F in G)u(G[F].object),delete G[F];delete A[k]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let A=n[M.id];for(let k in A){let G=A[k];for(let F in G)u(G[F].object),delete G[F];delete A[k]}delete n[M.id]}function T(M){for(let A in n){let k=n[A];if(k[M.id]===void 0)continue;let G=k[M.id];for(let F in G)u(G[F].object),delete G[F];delete k[M.id]}}function I(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:b}}function Ff(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function o(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let p=0;for(let _=0;_<f;_++)p+=u[_];t.update(p,n,1)}function l(c,u,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)a(c[_],u[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g]*d[g];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Of(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Wt&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let I=T===Yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==jt&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Qt&&!I)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=_>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:E,maxSamples:S}}function Bf(i){let e=this,t=null,n=0,s=!1,r=!1,a=new pn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){let _=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,h=i.get(f);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{let b=r?0:n,v=b*4,x=h.clippingState||null;l.value=x,x=u(_,d,v,p);for(let E=0;E!==v;++E)x[E]=t[E];h.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,p,_){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,_!==!0||m===null){let h=p+g*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<h)&&(m=new Float32Array(h));for(let v=0,x=p;v!==g;++v,x+=4)a.copy(f[v]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function zf(i){let e=new WeakMap;function t(a,o){return o===$r?a.mapping=fi:o===Jr&&(a.mapping=pi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===$r||o===Jr)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Er(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ji=4,yl=[.125,.215,.35,.446,.526,.582],_i=20,zo=new Cs,Ml=new je,ko=null,Ho=0,Vo=0,Go=!1,xi=(1+Math.sqrt(5))/2,Ki=1/xi,bl=[new X(-xi,Ki,0),new X(xi,Ki,0),new X(-Ki,0,xi),new X(Ki,0,xi),new X(0,xi,-Ki),new X(0,xi,Ki),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],kf=new X,Na=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=kf}=r;ko=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=El(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ko,Ho,Vo),this._renderer.xr.enabled=Go,e.scissorTest=!1,Da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fi||e.mapping===pi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ko=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:Yi,format:Wt,colorSpace:Ln,depthBuffer:!1},s=Sl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sl(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hf(r)),this._blurMaterial=Vf(r,e,t)}return s}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,zo)}_sceneToCubeUV(e,t,n,s,r){let l=new Dt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(Ml),f.toneMapping=Fn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let g=new hi({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1}),m=new ft(new Un,g),h=!1,b=e.background;b?b.isColor&&(g.color.copy(b),e.background=null,h=!0):(g.color.copy(Ml),h=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):x===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let E=this._cubeSize;Da(s,x*E,v>2?E:0,E,E),f.setRenderTarget(s),h&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===fi||e.mapping===pi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=El()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wl());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ft(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Da(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,zo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bl[(s-r-1)%bl.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new ft(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*_i-1),g=r/_,m=isFinite(r)?1+Math.floor(u*g):_i;m>_i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_i}`);let h=[],b=0;for(let T=0;T<_i;++T){let I=T/g,y=Math.exp(-I*I/2);h.push(y),T===0?b+=y:T<m&&(b+=2*y)}for(let T=0;T<h.length;T++)h[T]=h[T]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=_,d.mipInt.value=v-n;let x=this._sizeLods[s],E=3*x*(s>v-ji?s-v+ji:0),S=4*(this._cubeSize-x);Da(t,E,S,3*x,2*x),l.setRenderTarget(t),l.render(f,zo)}};function Hf(i){let e=[],t=[],n=[],s=i,r=i-ji+1+yl.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-ji?l=yl[a-i+ji-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,_=6,g=3,m=2,h=1,b=new Float32Array(g*_*p),v=new Float32Array(m*_*p),x=new Float32Array(h*_*p);for(let S=0;S<p;S++){let T=S%3*2/3-1,I=S>2?0:-1,y=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];b.set(y,g*_*S),v.set(d,m*_*S);let M=[S,S,S,S,S,S];x.set(M,h*_*S)}let E=new dt;E.setAttribute("position",new Ze(b,g)),E.setAttribute("uv",new Ze(v,m)),E.setAttribute("faceIndex",new Ze(x,h)),e.push(E),s>ji&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sl(i,e,t){let n=new mn(i,e,t);return n.texture.mapping=Ls,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Da(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Vf(i,e,t){let n=new Float32Array(_i),s=new X(0,1,0);return new mt({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function wl(){return new mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function El(){return new mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Qo(){return`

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
	`}function Gf(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===$r||l===Jr,u=l===fi||l===pi;if(c||u){let f=e.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Na(i)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Na(i)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Wf(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Hi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xf(i,e,t,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(f){let d=[],p=f.index,_=f.attributes.position,g=0;if(p!==null){let b=p.array;g=p.version;for(let v=0,x=b.length;v<x;v+=3){let E=b[v+0],S=b[v+1],T=b[v+2];d.push(E,S,S,T,T,E)}}else if(_!==void 0){let b=_.array;g=_.version;for(let v=0,x=b.length/3-1;v<x;v+=3){let E=v+0,S=v+1,T=v+2;d.push(E,S,S,T,T,E)}}else return;let m=new(Uo(d)?vs:gs)(d,1);m.version=g;let h=r.get(f);h&&e.remove(h),r.set(f,m)}function u(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function qf(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,d*a,_),t.update(p,n,_))}function u(d,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,_);let m=0;for(let h=0;h<_;h++)m+=p[h];t.update(m,n,1)}function f(d,p,_,g){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)c(d[h]/a,p[h],g[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,g,0,_);let h=0;for(let b=0;b<_;b++)h+=p[b]*g[b];t.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Yf(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Zf(i,e,t){let n=new WeakMap,s=new ut;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let y=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;p===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let x=o.attributes.position.count*v,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*E*4*f),T=new li(S,x,E,f);T.type=Qt,T.needsUpdate=!0;let I=v*4;for(let M=0;M<f;M++){let A=m[M],k=h[M],G=b[M],F=x*E*4*M;for(let W=0;W<A.count;W++){let V=W*I;p===!0&&(s.fromBufferAttribute(A,W),S[F+V+0]=s.x,S[F+V+1]=s.y,S[F+V+2]=s.z,S[F+V+3]=0),_===!0&&(s.fromBufferAttribute(k,W),S[F+V+4]=s.x,S[F+V+5]=s.y,S[F+V+6]=s.z,S[F+V+7]=0),g===!0&&(s.fromBufferAttribute(G,W),S[F+V+8]=s.x,S[F+V+9]=s.y,S[F+V+10]=s.z,S[F+V+11]=G.itemSize===4?s.w:1)}}d={count:f,texture:T,size:new Ke(x,E)},n.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function $f(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Wl=new At,Tl=new Ss(1,1),Xl=new li,ql=new Sr,Yl=new _s,Al=[],Rl=[],Cl=new Float32Array(16),Il=new Float32Array(9),Pl=new Float32Array(4);function es(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Al[s];if(r===void 0&&(r=new Float32Array(s),Al[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function St(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oa(i,e){let t=Rl[e];t===void 0&&(t=new Int32Array(e),Rl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Jf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Kf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function jf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function Qf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function ep(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(St(t,n))return;Pl.set(n),i.uniformMatrix2fv(this.addr,!1,Pl),wt(t,n)}}function tp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(St(t,n))return;Il.set(n),i.uniformMatrix3fv(this.addr,!1,Il),wt(t,n)}}function np(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(St(t,n))return;Cl.set(n),i.uniformMatrix4fv(this.addr,!1,Cl),wt(t,n)}}function ip(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function rp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function ap(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function op(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function cp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function lp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function hp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function up(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Tl.compareFunction=Lo,r=Tl):r=Wl,t.setTexture2D(e||r,s)}function dp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ql,s)}function fp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Yl,s)}function pp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Xl,s)}function mp(i){switch(i){case 5126:return Jf;case 35664:return Kf;case 35665:return jf;case 35666:return Qf;case 35674:return ep;case 35675:return tp;case 35676:return np;case 5124:case 35670:return ip;case 35667:case 35671:return sp;case 35668:case 35672:return rp;case 35669:case 35673:return ap;case 5125:return op;case 36294:return cp;case 36295:return lp;case 36296:return hp;case 35678:case 36198:case 36298:case 36306:case 35682:return up;case 35679:case 36299:case 36307:return dp;case 35680:case 36300:case 36308:case 36293:return fp;case 36289:case 36303:case 36311:case 36292:return pp}}function gp(i,e){i.uniform1fv(this.addr,e)}function vp(i,e){let t=es(e,this.size,2);i.uniform2fv(this.addr,t)}function xp(i,e){let t=es(e,this.size,3);i.uniform3fv(this.addr,t)}function _p(i,e){let t=es(e,this.size,4);i.uniform4fv(this.addr,t)}function yp(i,e){let t=es(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Mp(i,e){let t=es(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function bp(i,e){let t=es(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Sp(i,e){i.uniform1iv(this.addr,e)}function wp(i,e){i.uniform2iv(this.addr,e)}function Ep(i,e){i.uniform3iv(this.addr,e)}function Tp(i,e){i.uniform4iv(this.addr,e)}function Ap(i,e){i.uniform1uiv(this.addr,e)}function Rp(i,e){i.uniform2uiv(this.addr,e)}function Cp(i,e){i.uniform3uiv(this.addr,e)}function Ip(i,e){i.uniform4uiv(this.addr,e)}function Pp(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);St(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Wl,r[a])}function Lp(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);St(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ql,r[a])}function Dp(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);St(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Yl,r[a])}function Up(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);St(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Xl,r[a])}function Np(i){switch(i){case 5126:return gp;case 35664:return vp;case 35665:return xp;case 35666:return _p;case 35674:return yp;case 35675:return Mp;case 35676:return bp;case 5124:case 35670:return Sp;case 35667:case 35671:return wp;case 35668:case 35672:return Ep;case 35669:case 35673:return Tp;case 5125:return Ap;case 36294:return Rp;case 36295:return Cp;case 36296:return Ip;case 35678:case 36198:case 36298:case 36306:case 35682:return Pp;case 35679:case 36299:case 36307:return Lp;case 35680:case 36300:case 36308:case 36293:return Dp;case 36289:case 36303:case 36311:case 36292:return Up}}var Xo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mp(t.type)}},qo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Np(t.type)}},Yo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Wo=/(\w+)(\])?(\[|\.)?/g;function Ll(i,e){i.seq.push(e),i.map[e.id]=e}function Fp(i,e,t){let n=i.name,s=n.length;for(Wo.lastIndex=0;;){let r=Wo.exec(n),a=Wo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ll(t,c===void 0?new Xo(o,i,e):new qo(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Yo(o),Ll(t,f)),t=f}}}var Qi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Fp(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Dl(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Op=37297,Bp=0;function zp(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ul=new $e;function kp(i){at._getMatrix(Ul,at.workingColorSpace,i);let e=`mat3( ${Ul.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case us:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Nl(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+zp(i.getShaderSource(e),o)}else return r}function Hp(i,e){let t=kp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Vp(i,e){let t;switch(e){case Kc:t="Linear";break;case jc:t="Reinhard";break;case Qc:t="Cineon";break;case el:t="ACESFilmic";break;case nl:t="AgX";break;case il:t="Neutral";break;case tl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ua=new X;function Gp(){at.getLuminanceCoefficients(Ua);let i=Ua.x.toFixed(4),e=Ua.y.toFixed(4),t=Ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function Xp(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function qp(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ks(i){return i!==""}function Fl(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ol(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zo(i){return i.replace(Yp,$p)}var Zp=new Map;function $p(i,e){let t=Qe[e];if(t===void 0){let n=Zp.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Zo(t)}var Jp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bl(i){return i.replace(Jp,Kp)}function Kp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function jp(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hr?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_n&&(e="SHADOWMAP_TYPE_VSM"),e}function Qp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fi:case pi:e="ENVMAP_TYPE_CUBE";break;case Ls:e="ENVMAP_TYPE_CUBE_UV";break}return e}function em(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case pi:e="ENVMAP_MODE_REFRACTION";break}return e}function tm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wo:e="ENVMAP_BLENDING_MULTIPLY";break;case $c:e="ENVMAP_BLENDING_MIX";break;case Jc:e="ENVMAP_BLENDING_ADD";break}return e}function nm(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function im(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=jp(t),c=Qp(t),u=em(t),f=tm(t),d=nm(t),p=Wp(t),_=Xp(r),g=s.createProgram(),m,h,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ks).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ks).join(`
`),h.length>0&&(h+=`
`)):(m=[zl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),h=[zl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Fn?Vp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,Hp("linearToOutputTexel",t.outputColorSpace),Gp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ks).join(`
`)),a=Zo(a),a=Fl(a,t),a=Ol(a,t),o=Zo(o),o=Fl(o,t),o=Ol(o,t),a=Bl(a),o=Bl(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Do?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Do?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let v=b+m+a,x=b+h+o,E=Dl(s,s.VERTEX_SHADER,v),S=Dl(s,s.FRAGMENT_SHADER,x);s.attachShader(g,E),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(A){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(g)||"",G=s.getShaderInfoLog(E)||"",F=s.getShaderInfoLog(S)||"",W=k.trim(),V=G.trim(),z=F.trim(),H=!0,Z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,S);else{let ee=Nl(s,E,"vertex"),te=Nl(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+W+`
`+ee+`
`+te)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(V===""||z==="")&&(Z=!1);Z&&(A.diagnostics={runnable:H,programLog:W,vertexShader:{log:V,prefix:m},fragmentShader:{log:z,prefix:h}})}s.deleteShader(E),s.deleteShader(S),I=new Qi(s,g),y=qp(s,g)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,Op)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bp++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=S,this}var sm=0,$o=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jo(e),t.set(e,n)),n}},Jo=class{constructor(e){this.id=sm++,this.code=e,this.usedTimes=0}};function rm(i,e,t,n,s,r,a){let o=new ms,l=new $o,c=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,M,A,k,G){let F=k.fog,W=G.geometry,V=y.isMeshStandardMaterial?k.environment:null,z=(y.isMeshStandardMaterial?t:e).get(y.envMap||V),H=z&&z.mapping===Ls?z.image.height:null,Z=_[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let ee=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,te=ee!==void 0?ee.length:0,le=0;W.morphAttributes.position!==void 0&&(le=1),W.morphAttributes.normal!==void 0&&(le=2),W.morphAttributes.color!==void 0&&(le=3);let me,fe,xe,q;if(Z){let et=Mn[Z];me=et.vertexShader,fe=et.fragmentShader}else me=y.vertexShader,fe=y.fragmentShader,l.update(y),xe=l.getVertexShaderID(y),q=l.getFragmentShaderID(y);let $=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Le=G.isInstancedMesh===!0,Se=G.isBatchedMesh===!0,Ee=!!y.map,Ge=!!y.matcap,O=!!z,Pe=!!y.aoMap,we=!!y.lightMap,ve=!!y.bumpMap,Te=!!y.normalMap,ke=!!y.displacementMap,Ie=!!y.emissiveMap,ze=!!y.metalnessMap,ct=!!y.roughnessMap,ot=y.anisotropy>0,P=y.clearcoat>0,w=y.dispersion>0,K=y.iridescence>0,re=y.sheen>0,de=y.transmission>0,L=ot&&!!y.anisotropyMap,Ue=P&&!!y.clearcoatMap,Me=P&&!!y.clearcoatNormalMap,ge=P&&!!y.clearcoatRoughnessMap,De=K&&!!y.iridescenceMap,_e=K&&!!y.iridescenceThicknessMap,B=re&&!!y.sheenColorMap,J=re&&!!y.sheenRoughnessMap,ne=!!y.specularMap,j=!!y.specularColorMap,oe=!!y.specularIntensityMap,N=de&&!!y.transmissionMap,Q=de&&!!y.thicknessMap,ae=!!y.gradientMap,he=!!y.alphaMap,ce=y.alphaTest>0,ie=!!y.alphaHash,Ce=!!y.extensions,Fe=Fn;y.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Fe=i.toneMapping);let Je={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:me,fragmentShader:fe,defines:y.defines,customVertexShaderID:xe,customFragmentShaderID:q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Se,batchingColor:Se&&G._colorsTexture!==null,instancing:Le,instancingColor:Le&&G.instanceColor!==null,instancingMorph:Le&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ln,alphaToCoverage:!!y.alphaToCoverage,map:Ee,matcap:Ge,envMap:O,envMapMode:O&&z.mapping,envMapCubeUVHeight:H,aoMap:Pe,lightMap:we,bumpMap:ve,normalMap:Te,displacementMap:d&&ke,emissiveMap:Ie,normalMapObjectSpace:Te&&y.normalMapType===cl,normalMapTangentSpace:Te&&y.normalMapType===ol,metalnessMap:ze,roughnessMap:ct,anisotropy:ot,anisotropyMap:L,clearcoat:P,clearcoatMap:Ue,clearcoatNormalMap:Me,clearcoatRoughnessMap:ge,dispersion:w,iridescence:K,iridescenceMap:De,iridescenceThicknessMap:_e,sheen:re,sheenColorMap:B,sheenRoughnessMap:J,specularMap:ne,specularColorMap:j,specularIntensityMap:oe,transmission:de,transmissionMap:N,thicknessMap:Q,gradientMap:ae,opaque:y.transparent===!1&&y.blending===In&&y.alphaToCoverage===!1,alphaMap:he,alphaTest:ce,alphaHash:ie,combine:y.combine,mapUv:Ee&&g(y.map.channel),aoMapUv:Pe&&g(y.aoMap.channel),lightMapUv:we&&g(y.lightMap.channel),bumpMapUv:ve&&g(y.bumpMap.channel),normalMapUv:Te&&g(y.normalMap.channel),displacementMapUv:ke&&g(y.displacementMap.channel),emissiveMapUv:Ie&&g(y.emissiveMap.channel),metalnessMapUv:ze&&g(y.metalnessMap.channel),roughnessMapUv:ct&&g(y.roughnessMap.channel),anisotropyMapUv:L&&g(y.anisotropyMap.channel),clearcoatMapUv:Ue&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Me&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:B&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&g(y.sheenRoughnessMap.channel),specularMapUv:ne&&g(y.specularMap.channel),specularColorMapUv:j&&g(y.specularColorMap.channel),specularIntensityMapUv:oe&&g(y.specularIntensityMap.channel),transmissionMapUv:N&&g(y.transmissionMap.channel),thicknessMapUv:Q&&g(y.thicknessMap.channel),alphaMapUv:he&&g(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Te||ot),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!W.attributes.uv&&(Ee||he),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pe,skinning:G.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:le,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Ee&&y.map.isVideoTexture===!0&&at.getTransfer(y.map.colorSpace)===ht,decodeVideoTextureEmissive:Ie&&y.emissiveMap.isVideoTexture===!0&&at.getTransfer(y.emissiveMap.colorSpace)===ht,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Kt,flipSided:y.side===Ct,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ce&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&y.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function h(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)M.push(A),M.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(b(M,y),v(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function b(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function v(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){let M=_[y.type],A;if(M){let k=Mn[M];A=yn.clone(k.uniforms)}else A=y.uniforms;return A}function E(y,M){let A;for(let k=0,G=u.length;k<G;k++){let F=u[k];if(F.cacheKey===M){A=F,++A.usedTimes;break}}return A===void 0&&(A=new im(i,M,y,r),u.push(A)),A}function S(y){if(--y.usedTimes===0){let M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function T(y){l.remove(y)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:x,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:u,dispose:I}}function am(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function om(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function kl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hl(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,d,p,_,g,m){let h=i[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},i[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=_,h.renderOrder=f.renderOrder,h.z=g,h.group=m),e++,h}function o(f,d,p,_,g,m){let h=a(f,d,p,_,g,m);p.transmission>0?n.push(h):p.transparent===!0?s.push(h):t.push(h)}function l(f,d,p,_,g,m){let h=a(f,d,p,_,g,m);p.transmission>0?n.unshift(h):p.transparent===!0?s.unshift(h):t.unshift(h)}function c(f,d){t.length>1&&t.sort(f||om),n.length>1&&n.sort(d||kl),s.length>1&&s.sort(d||kl)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function cm(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Hl,i.set(n,[a])):s>=r.length?(a=new Hl,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function lm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new je};break;case"SpotLight":t={position:new X,direction:new X,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function hm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var um=0;function dm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fm(i){let e=new lm,t=hm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new pt,a=new pt;function o(c){let u=0,f=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,_=0,g=0,m=0,h=0,b=0,v=0,x=0,E=0,S=0,T=0;c.sort(dm);for(let y=0,M=c.length;y<M;y++){let A=c[y],k=A.color,G=A.intensity,F=A.distance,W=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=k.r*G,f+=k.g*G,d+=k.b*G;else if(A.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(A.sh.coefficients[V],G);T++}else if(A.isDirectionalLight){let V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,H=t.get(A);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=A.shadow.matrix,b++}n.directional[p]=V,p++}else if(A.isSpotLight){let V=e.get(A);V.position.setFromMatrixPosition(A.matrixWorld),V.color.copy(k).multiplyScalar(G),V.distance=F,V.coneCos=Math.cos(A.angle),V.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),V.decay=A.decay,n.spot[g]=V;let z=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,z.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[g]=z.matrix,A.castShadow){let H=t.get(A);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,n.spotShadow[g]=H,n.spotShadowMap[g]=W,x++}g++}else if(A.isRectAreaLight){let V=e.get(A);V.color.copy(k).multiplyScalar(G),V.halfWidth.set(A.width*.5,0,0),V.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=V,m++}else if(A.isPointLight){let V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),V.distance=A.distance,V.decay=A.decay,A.castShadow){let z=A.shadow,H=t.get(A);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,H.shadowCameraNear=z.camera.near,H.shadowCameraFar=z.camera.far,n.pointShadow[_]=H,n.pointShadowMap[_]=W,n.pointShadowMatrix[_]=A.shadow.matrix,v++}n.point[_]=V,_++}else if(A.isHemisphereLight){let V=e.get(A);V.skyColor.copy(A.color).multiplyScalar(G),V.groundColor.copy(A.groundColor).multiplyScalar(G),n.hemi[h]=V,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==p||I.pointLength!==_||I.spotLength!==g||I.rectAreaLength!==m||I.hemiLength!==h||I.numDirectionalShadows!==b||I.numPointShadows!==v||I.numSpotShadows!==x||I.numSpotMaps!==E||I.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=h,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,I.directionalLength=p,I.pointLength=_,I.spotLength=g,I.rectAreaLength=m,I.hemiLength=h,I.numDirectionalShadows=b,I.numPointShadows=v,I.numSpotShadows=x,I.numSpotMaps=E,I.numLightProbes=T,n.version=um++)}function l(c,u){let f=0,d=0,p=0,_=0,g=0,m=u.matrixWorldInverse;for(let h=0,b=c.length;h<b;h++){let v=c[h];if(v.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(v.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let x=n.rectArea[_];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let x=n.hemi[g];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Vl(i){let e=new fm(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function pm(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Vl(i),e.set(s,[o])):r>=a.length?(o=new Vl(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var mm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gm=`uniform sampler2D shadow_pass;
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
}`;function vm(i,e,t){let n=new Wi,s=new Ke,r=new Ke,a=new ut,o=new Rr({depthPacking:al}),l=new Cr,c={},u=t.maxTextureSize,f={[Cn]:Ct,[Ct]:Cn,[Kt]:Kt},d=new mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:mm,fragmentShader:gm}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let _=new dt;_.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ft(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mo;let h=this.type;this.render=function(S,T,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Nn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let G=h!==_n&&this.type===_n,F=h===_n&&this.type!==_n;for(let W=0,V=S.length;W<V;W++){let z=S[W],H=z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Z=H.getFrameExtents();if(s.multiply(Z),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,H.mapSize.y=r.y)),H.map===null||G===!0||F===!0){let te=this.type!==_n?{minFilter:Ut,magFilter:Ut}:{};H.map!==null&&H.map.dispose(),H.map=new mn(s.x,s.y,te),H.map.texture.name=z.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ee=H.getViewportCount();for(let te=0;te<ee;te++){let le=H.getViewport(te);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),k.viewport(a),H.updateMatrices(z,te),n=H.getFrustum(),x(T,I,H.camera,z,this.type)}H.isPointLightShadow!==!0&&this.type===_n&&b(H,I),H.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(y,M,A)};function b(S,T){let I=e.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new mn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,I,d,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,I,p,g,null)}function v(S,T,I,y){let M=null,A=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)M=A;else if(M=I.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let k=M.uuid,G=T.uuid,F=c[k];F===void 0&&(F={},c[k]=F);let W=F[G];W===void 0&&(W=M.clone(),F[G]=W,T.addEventListener("dispose",E)),M=W}if(M.visible=T.visible,M.wireframe=T.wireframe,y===_n?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:f[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=i.properties.get(M);k.light=I}return M}function x(S,T,I,y,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===_n)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let G=e.update(S),F=S.material;if(Array.isArray(F)){let W=G.groups;for(let V=0,z=W.length;V<z;V++){let H=W[V],Z=F[H.materialIndex];if(Z&&Z.visible){let ee=v(S,Z,y,M);S.onBeforeShadow(i,S,T,I,G,ee,H),i.renderBufferDirect(I,null,G,ee,S,H),S.onAfterShadow(i,S,T,I,G,ee,H)}}}else if(F.visible){let W=v(S,F,y,M);S.onBeforeShadow(i,S,T,I,G,W,null),i.renderBufferDirect(I,null,G,W,S,null),S.onAfterShadow(i,S,T,I,G,W,null)}}let k=S.children;for(let G=0,F=k.length;G<F;G++)x(k[G],T,I,y,M)}function E(S){S.target.removeEventListener("dispose",E);for(let I in c){let y=c[I],M=S.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var xm={[Vr]:Gr,[Wr]:Yr,[Xr]:Zr,[ci]:qr,[Gr]:Vr,[Yr]:Wr,[Zr]:Xr,[qr]:ci};function _m(i,e){function t(){let N=!1,Q=new ut,ae=null,he=new ut(0,0,0,0);return{setMask:function(ce){ae!==ce&&!N&&(i.colorMask(ce,ce,ce,ce),ae=ce)},setLocked:function(ce){N=ce},setClear:function(ce,ie,Ce,Fe,Je){Je===!0&&(ce*=Fe,ie*=Fe,Ce*=Fe),Q.set(ce,ie,Ce,Fe),he.equals(Q)===!1&&(i.clearColor(ce,ie,Ce,Fe),he.copy(Q))},reset:function(){N=!1,ae=null,he.set(-1,0,0,0)}}}function n(){let N=!1,Q=!1,ae=null,he=null,ce=null;return{setReversed:function(ie){if(Q!==ie){let Ce=e.get("EXT_clip_control");ie?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),Q=ie;let Fe=ce;ce=null,this.setClear(Fe)}},getReversed:function(){return Q},setTest:function(ie){ie?$(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(ie){ae!==ie&&!N&&(i.depthMask(ie),ae=ie)},setFunc:function(ie){if(Q&&(ie=xm[ie]),he!==ie){switch(ie){case Vr:i.depthFunc(i.NEVER);break;case Gr:i.depthFunc(i.ALWAYS);break;case Wr:i.depthFunc(i.LESS);break;case ci:i.depthFunc(i.LEQUAL);break;case Xr:i.depthFunc(i.EQUAL);break;case qr:i.depthFunc(i.GEQUAL);break;case Yr:i.depthFunc(i.GREATER);break;case Zr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=ie}},setLocked:function(ie){N=ie},setClear:function(ie){ce!==ie&&(Q&&(ie=1-ie),i.clearDepth(ie),ce=ie)},reset:function(){N=!1,ae=null,he=null,ce=null,Q=!1}}}function s(){let N=!1,Q=null,ae=null,he=null,ce=null,ie=null,Ce=null,Fe=null,Je=null;return{setTest:function(et){N||(et?$(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(et){Q!==et&&!N&&(i.stencilMask(et),Q=et)},setFunc:function(et,_t,qt){(ae!==et||he!==_t||ce!==qt)&&(i.stencilFunc(et,_t,qt),ae=et,he=_t,ce=qt)},setOp:function(et,_t,qt){(ie!==et||Ce!==_t||Fe!==qt)&&(i.stencilOp(et,_t,qt),ie=et,Ce=_t,Fe=qt)},setLocked:function(et){N=et},setClear:function(et){Je!==et&&(i.clearStencil(et),Je=et)},reset:function(){N=!1,Q=null,ae=null,he=null,ce=null,ie=null,Ce=null,Fe=null,Je=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},d=new WeakMap,p=[],_=null,g=!1,m=null,h=null,b=null,v=null,x=null,E=null,S=null,T=new je(0,0,0),I=0,y=!1,M=null,A=null,k=null,G=null,F=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,z=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=z>=1):H.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=z>=2);let Z=null,ee={},te=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),me=new ut().fromArray(te),fe=new ut().fromArray(le);function xe(N,Q,ae,he){let ce=new Uint8Array(4),ie=i.createTexture();i.bindTexture(N,ie),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<ae;Ce++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(Q+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return ie}let q={};q[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(ci),ve(!1),Te(yo),$(i.CULL_FACE),Pe(Nn);function $(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function pe(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Le(N,Q){return f[N]!==Q?(i.bindFramebuffer(N,Q),f[N]=Q,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Q),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Se(N,Q){let ae=p,he=!1;if(N){ae=d.get(Q),ae===void 0&&(ae=[],d.set(Q,ae));let ce=N.textures;if(ae.length!==ce.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Ce=ce.length;ie<Ce;ie++)ae[ie]=i.COLOR_ATTACHMENT0+ie;ae.length=ce.length,he=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,he=!0);he&&i.drawBuffers(ae)}function Ee(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let Ge={[Zn]:i.FUNC_ADD,[Lc]:i.FUNC_SUBTRACT,[Dc]:i.FUNC_REVERSE_SUBTRACT};Ge[Uc]=i.MIN,Ge[Nc]=i.MAX;let O={[Fc]:i.ZERO,[Oc]:i.ONE,[Bc]:i.SRC_COLOR,[gr]:i.SRC_ALPHA,[Wc]:i.SRC_ALPHA_SATURATE,[Vc]:i.DST_COLOR,[kc]:i.DST_ALPHA,[zc]:i.ONE_MINUS_SRC_COLOR,[vr]:i.ONE_MINUS_SRC_ALPHA,[Gc]:i.ONE_MINUS_DST_COLOR,[Hc]:i.ONE_MINUS_DST_ALPHA,[Xc]:i.CONSTANT_COLOR,[qc]:i.ONE_MINUS_CONSTANT_COLOR,[Yc]:i.CONSTANT_ALPHA,[Zc]:i.ONE_MINUS_CONSTANT_ALPHA};function Pe(N,Q,ae,he,ce,ie,Ce,Fe,Je,et){if(N===Nn){g===!0&&(pe(i.BLEND),g=!1);return}if(g===!1&&($(i.BLEND),g=!0),N!==Pc){if(N!==m||et!==y){if((h!==Zn||x!==Zn)&&(i.blendEquation(i.FUNC_ADD),h=Zn,x=Zn),et)switch(N){case In:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ps:i.blendFunc(i.ONE,i.ONE);break;case bo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case So:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case In:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case So:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,v=null,E=null,S=null,T.set(0,0,0),I=0,m=N,y=et}return}ce=ce||Q,ie=ie||ae,Ce=Ce||he,(Q!==h||ce!==x)&&(i.blendEquationSeparate(Ge[Q],Ge[ce]),h=Q,x=ce),(ae!==b||he!==v||ie!==E||Ce!==S)&&(i.blendFuncSeparate(O[ae],O[he],O[ie],O[Ce]),b=ae,v=he,E=ie,S=Ce),(Fe.equals(T)===!1||Je!==I)&&(i.blendColor(Fe.r,Fe.g,Fe.b,Je),T.copy(Fe),I=Je),m=N,y=!1}function we(N,Q){N.side===Kt?pe(i.CULL_FACE):$(i.CULL_FACE);let ae=N.side===Ct;Q&&(ae=!ae),ve(ae),N.blending===In&&N.transparent===!1?Pe(Nn):Pe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let he=N.stencilWrite;o.setTest(he),he&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ie(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function Te(N){N!==Cc?($(i.CULL_FACE),N!==A&&(N===yo?i.cullFace(i.BACK):N===Ic?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),A=N}function ke(N){N!==k&&(V&&i.lineWidth(N),k=N)}function Ie(N,Q,ae){N?($(i.POLYGON_OFFSET_FILL),(G!==Q||F!==ae)&&(i.polygonOffset(Q,ae),G=Q,F=ae)):pe(i.POLYGON_OFFSET_FILL)}function ze(N){N?$(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function ct(N){N===void 0&&(N=i.TEXTURE0+W-1),Z!==N&&(i.activeTexture(N),Z=N)}function ot(N,Q,ae){ae===void 0&&(Z===null?ae=i.TEXTURE0+W-1:ae=Z);let he=ee[ae];he===void 0&&(he={type:void 0,texture:void 0},ee[ae]=he),(he.type!==N||he.texture!==Q)&&(Z!==ae&&(i.activeTexture(ae),Z=ae),i.bindTexture(N,Q||q[N]),he.type=N,he.texture=Q)}function P(){let N=ee[Z];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function L(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Me(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(N){me.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),me.copy(N))}function J(N){fe.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),fe.copy(N))}function ne(N,Q){let ae=c.get(Q);ae===void 0&&(ae=new WeakMap,c.set(Q,ae));let he=ae.get(N);he===void 0&&(he=i.getUniformBlockIndex(Q,N.name),ae.set(N,he))}function j(N,Q){let he=c.get(Q).get(N);l.get(Q)!==he&&(i.uniformBlockBinding(Q,he,N.__bindingPointIndex),l.set(Q,he))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Z=null,ee={},f={},d=new WeakMap,p=[],_=null,g=!1,m=null,h=null,b=null,v=null,x=null,E=null,S=null,T=new je(0,0,0),I=0,y=!1,M=null,A=null,k=null,G=null,F=null,me.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:pe,bindFramebuffer:Le,drawBuffers:Se,useProgram:Ee,setBlending:Pe,setMaterial:we,setFlipSided:ve,setCullFace:Te,setLineWidth:ke,setPolygonOffset:Ie,setScissorTest:ze,activeTexture:ct,bindTexture:ot,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:K,texImage2D:De,texImage3D:_e,updateUBOMapping:ne,uniformBlockBinding:j,texStorage2D:Me,texStorage3D:ge,texSubImage2D:re,texSubImage3D:de,compressedTexSubImage2D:L,compressedTexSubImage3D:Ue,scissor:B,viewport:J,reset:oe}}function ym(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,u=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,w){return p?new OffscreenCanvas(P,w):fs("canvas")}function g(P,w,K){let re=1,de=ot(P);if((de.width>K||de.height>K)&&(re=K/Math.max(de.width,de.height)),re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let L=Math.floor(re*de.width),Ue=Math.floor(re*de.height);f===void 0&&(f=_(L,Ue));let Me=w?_(L,Ue):f;return Me.width=L,Me.height=Ue,Me.getContext("2d").drawImage(P,0,0,L,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+L+"x"+Ue+")."),Me}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),P;return P}function m(P){return P.generateMipmaps}function h(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,w,K,re,de=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let L=w;if(w===i.RED&&(K===i.FLOAT&&(L=i.R32F),K===i.HALF_FLOAT&&(L=i.R16F),K===i.UNSIGNED_BYTE&&(L=i.R8)),w===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(L=i.R8UI),K===i.UNSIGNED_SHORT&&(L=i.R16UI),K===i.UNSIGNED_INT&&(L=i.R32UI),K===i.BYTE&&(L=i.R8I),K===i.SHORT&&(L=i.R16I),K===i.INT&&(L=i.R32I)),w===i.RG&&(K===i.FLOAT&&(L=i.RG32F),K===i.HALF_FLOAT&&(L=i.RG16F),K===i.UNSIGNED_BYTE&&(L=i.RG8)),w===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(L=i.RG8UI),K===i.UNSIGNED_SHORT&&(L=i.RG16UI),K===i.UNSIGNED_INT&&(L=i.RG32UI),K===i.BYTE&&(L=i.RG8I),K===i.SHORT&&(L=i.RG16I),K===i.INT&&(L=i.RG32I)),w===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(L=i.RGB8UI),K===i.UNSIGNED_SHORT&&(L=i.RGB16UI),K===i.UNSIGNED_INT&&(L=i.RGB32UI),K===i.BYTE&&(L=i.RGB8I),K===i.SHORT&&(L=i.RGB16I),K===i.INT&&(L=i.RGB32I)),w===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(L=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(L=i.RGBA16UI),K===i.UNSIGNED_INT&&(L=i.RGBA32UI),K===i.BYTE&&(L=i.RGBA8I),K===i.SHORT&&(L=i.RGBA16I),K===i.INT&&(L=i.RGBA32I)),w===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(L=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(L=i.R11F_G11F_B10F)),w===i.RGBA){let Ue=de?us:at.getTransfer(re);K===i.FLOAT&&(L=i.RGBA32F),K===i.HALF_FLOAT&&(L=i.RGBA16F),K===i.UNSIGNED_BYTE&&(L=Ue===ht?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(L=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(L=i.RGB5_A1)}return(L===i.R16F||L===i.R32F||L===i.RG16F||L===i.RG32F||L===i.RGBA16F||L===i.RGBA32F)&&e.get("EXT_color_buffer_float"),L}function x(P,w){let K;return P?w===null||w===Qn||w===Zi?K=i.DEPTH24_STENCIL8:w===Qt?K=i.DEPTH32F_STENCIL8:w===qi&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Qn||w===Zi?K=i.DEPTH_COMPONENT24:w===Qt?K=i.DEPTH_COMPONENT32F:w===qi&&(K=i.DEPTH_COMPONENT16),K}function E(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ut&&P.minFilter!==Tt?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function S(P){let w=P.target;w.removeEventListener("dispose",S),I(w),w.isVideoTexture&&u.delete(w)}function T(P){let w=P.target;w.removeEventListener("dispose",T),M(w)}function I(P){let w=n.get(P);if(w.__webglInit===void 0)return;let K=P.source,re=d.get(K);if(re){let de=re[w.__cacheKey];de.usedTimes--,de.usedTimes===0&&y(P),Object.keys(re).length===0&&d.delete(K)}n.remove(P)}function y(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let K=P.source,re=d.get(K);delete re[w.__cacheKey],a.memory.textures--}function M(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let de=0;de<w.__webglFramebuffer[re].length;de++)i.deleteFramebuffer(w.__webglFramebuffer[re][de]);else i.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)i.deleteFramebuffer(w.__webglFramebuffer[re]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let K=P.textures;for(let re=0,de=K.length;re<de;re++){let L=n.get(K[re]);L.__webglTexture&&(i.deleteTexture(L.__webglTexture),a.memory.textures--),n.remove(K[re])}n.remove(P)}let A=0;function k(){A=0}function G(){let P=A;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),A+=1,P}function F(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function W(P,w){let K=n.get(P);if(P.isVideoTexture&&ze(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){let re=P.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(K,P,w);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+w)}function V(P,w){let K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){q(K,P,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+w)}function z(P,w){let K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){q(K,P,w);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+w)}function H(P,w){let K=n.get(P);if(P.version>0&&K.__version!==P.version){$(K,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+w)}let Z={[Pn]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[xr]:i.MIRRORED_REPEAT},ee={[Ut]:i.NEAREST,[sl]:i.NEAREST_MIPMAP_NEAREST,[Ds]:i.NEAREST_MIPMAP_LINEAR,[Tt]:i.LINEAR,[Kr]:i.LINEAR_MIPMAP_NEAREST,[Nt]:i.LINEAR_MIPMAP_LINEAR},te={[ll]:i.NEVER,[ml]:i.ALWAYS,[hl]:i.LESS,[Lo]:i.LEQUAL,[ul]:i.EQUAL,[pl]:i.GEQUAL,[dl]:i.GREATER,[fl]:i.NOTEQUAL};function le(P,w){if(w.type===Qt&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Tt||w.magFilter===Kr||w.magFilter===Ds||w.magFilter===Nt||w.minFilter===Tt||w.minFilter===Kr||w.minFilter===Ds||w.minFilter===Nt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Z[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Z[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Z[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ee[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ee[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,te[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ut||w.minFilter!==Ds&&w.minFilter!==Nt||w.type===Qt&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function me(P,w){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",S));let re=w.source,de=d.get(re);de===void 0&&(de={},d.set(re,de));let L=F(w);if(L!==P.__cacheKey){de[L]===void 0&&(de[L]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),de[L].usedTimes++;let Ue=de[P.__cacheKey];Ue!==void 0&&(de[P.__cacheKey].usedTimes--,Ue.usedTimes===0&&y(w)),P.__cacheKey=L,P.__webglTexture=de[L].texture}return K}function fe(P,w,K){return Math.floor(Math.floor(P/K)/w)}function xe(P,w,K,re){let L=P.updateRanges;if(L.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,K,re,w.data);else{L.sort((_e,B)=>_e.start-B.start);let Ue=0;for(let _e=1;_e<L.length;_e++){let B=L[Ue],J=L[_e],ne=B.start+B.count,j=fe(J.start,w.width,4),oe=fe(B.start,w.width,4);J.start<=ne+1&&j===oe&&fe(J.start+J.count-1,w.width,4)===j?B.count=Math.max(B.count,J.start+J.count-B.start):(++Ue,L[Ue]=J)}L.length=Ue+1;let Me=i.getParameter(i.UNPACK_ROW_LENGTH),ge=i.getParameter(i.UNPACK_SKIP_PIXELS),De=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let _e=0,B=L.length;_e<B;_e++){let J=L[_e],ne=Math.floor(J.start/4),j=Math.ceil(J.count/4),oe=ne%w.width,N=Math.floor(ne/w.width),Q=j,ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,oe,N,Q,ae,K,re,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function q(P,w,K){let re=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(re=i.TEXTURE_3D);let de=me(P,w),L=w.source;t.bindTexture(re,P.__webglTexture,i.TEXTURE0+K);let Ue=n.get(L);if(L.version!==Ue.__version||de===!0){t.activeTexture(i.TEXTURE0+K);let Me=at.getPrimaries(at.workingColorSpace),ge=w.colorSpace===Xt?null:at.getPrimaries(w.colorSpace),De=w.colorSpace===Xt||Me===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let _e=g(w.image,!1,s.maxTextureSize);_e=ct(w,_e);let B=r.convert(w.format,w.colorSpace),J=r.convert(w.type),ne=v(w.internalFormat,B,J,w.colorSpace,w.isVideoTexture);le(re,w);let j,oe=w.mipmaps,N=w.isVideoTexture!==!0,Q=Ue.__version===void 0||de===!0,ae=L.dataReady,he=E(w,_e);if(w.isDepthTexture)ne=x(w.format===$i,w.type),Q&&(N?t.texStorage2D(i.TEXTURE_2D,1,ne,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,ne,_e.width,_e.height,0,B,J,null));else if(w.isDataTexture)if(oe.length>0){N&&Q&&t.texStorage2D(i.TEXTURE_2D,he,ne,oe[0].width,oe[0].height);for(let ce=0,ie=oe.length;ce<ie;ce++)j=oe[ce],N?ae&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,j.width,j.height,B,J,j.data):t.texImage2D(i.TEXTURE_2D,ce,ne,j.width,j.height,0,B,J,j.data);w.generateMipmaps=!1}else N?(Q&&t.texStorage2D(i.TEXTURE_2D,he,ne,_e.width,_e.height),ae&&xe(w,_e,B,J)):t.texImage2D(i.TEXTURE_2D,0,ne,_e.width,_e.height,0,B,J,_e.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){N&&Q&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,ne,oe[0].width,oe[0].height,_e.depth);for(let ce=0,ie=oe.length;ce<ie;ce++)if(j=oe[ce],w.format!==Wt)if(B!==null)if(N){if(ae)if(w.layerUpdates.size>0){let Ce=Bo(j.width,j.height,w.format,w.type);for(let Fe of w.layerUpdates){let Je=j.data.subarray(Fe*Ce/j.data.BYTES_PER_ELEMENT,(Fe+1)*Ce/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Fe,j.width,j.height,1,B,Je)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,j.width,j.height,_e.depth,B,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,ne,j.width,j.height,_e.depth,0,j.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,j.width,j.height,_e.depth,B,J,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,ne,j.width,j.height,_e.depth,0,B,J,j.data)}else{N&&Q&&t.texStorage2D(i.TEXTURE_2D,he,ne,oe[0].width,oe[0].height);for(let ce=0,ie=oe.length;ce<ie;ce++)j=oe[ce],w.format!==Wt?B!==null?N?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,j.width,j.height,B,j.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,ne,j.width,j.height,0,j.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ae&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,j.width,j.height,B,J,j.data):t.texImage2D(i.TEXTURE_2D,ce,ne,j.width,j.height,0,B,J,j.data)}else if(w.isDataArrayTexture)if(N){if(Q&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,ne,_e.width,_e.height,_e.depth),ae)if(w.layerUpdates.size>0){let ce=Bo(_e.width,_e.height,w.format,w.type);for(let ie of w.layerUpdates){let Ce=_e.data.subarray(ie*ce/_e.data.BYTES_PER_ELEMENT,(ie+1)*ce/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,_e.width,_e.height,1,B,J,Ce)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,B,J,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,_e.width,_e.height,_e.depth,0,B,J,_e.data);else if(w.isData3DTexture)N?(Q&&t.texStorage3D(i.TEXTURE_3D,he,ne,_e.width,_e.height,_e.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,B,J,_e.data)):t.texImage3D(i.TEXTURE_3D,0,ne,_e.width,_e.height,_e.depth,0,B,J,_e.data);else if(w.isFramebufferTexture){if(Q)if(N)t.texStorage2D(i.TEXTURE_2D,he,ne,_e.width,_e.height);else{let ce=_e.width,ie=_e.height;for(let Ce=0;Ce<he;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,ne,ce,ie,0,B,J,null),ce>>=1,ie>>=1}}else if(oe.length>0){if(N&&Q){let ce=ot(oe[0]);t.texStorage2D(i.TEXTURE_2D,he,ne,ce.width,ce.height)}for(let ce=0,ie=oe.length;ce<ie;ce++)j=oe[ce],N?ae&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,B,J,j):t.texImage2D(i.TEXTURE_2D,ce,ne,B,J,j);w.generateMipmaps=!1}else if(N){if(Q){let ce=ot(_e);t.texStorage2D(i.TEXTURE_2D,he,ne,ce.width,ce.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,B,J,_e)}else t.texImage2D(i.TEXTURE_2D,0,ne,B,J,_e);m(w)&&h(re),Ue.__version=L.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function $(P,w,K){if(w.image.length!==6)return;let re=me(P,w),de=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+K);let L=n.get(de);if(de.version!==L.__version||re===!0){t.activeTexture(i.TEXTURE0+K);let Ue=at.getPrimaries(at.workingColorSpace),Me=w.colorSpace===Xt?null:at.getPrimaries(w.colorSpace),ge=w.colorSpace===Xt||Ue===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let De=w.isCompressedTexture||w.image[0].isCompressedTexture,_e=w.image[0]&&w.image[0].isDataTexture,B=[];for(let ie=0;ie<6;ie++)!De&&!_e?B[ie]=g(w.image[ie],!0,s.maxCubemapSize):B[ie]=_e?w.image[ie].image:w.image[ie],B[ie]=ct(w,B[ie]);let J=B[0],ne=r.convert(w.format,w.colorSpace),j=r.convert(w.type),oe=v(w.internalFormat,ne,j,w.colorSpace),N=w.isVideoTexture!==!0,Q=L.__version===void 0||re===!0,ae=de.dataReady,he=E(w,J);le(i.TEXTURE_CUBE_MAP,w);let ce;if(De){N&&Q&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,oe,J.width,J.height);for(let ie=0;ie<6;ie++){ce=B[ie].mipmaps;for(let Ce=0;Ce<ce.length;Ce++){let Fe=ce[Ce];w.format!==Wt?ne!==null?N?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,0,0,Fe.width,Fe.height,ne,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,oe,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,0,0,Fe.width,Fe.height,ne,j,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,oe,Fe.width,Fe.height,0,ne,j,Fe.data)}}}else{if(ce=w.mipmaps,N&&Q){ce.length>0&&he++;let ie=ot(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,oe,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(_e){N?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,B[ie].width,B[ie].height,ne,j,B[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,oe,B[ie].width,B[ie].height,0,ne,j,B[ie].data);for(let Ce=0;Ce<ce.length;Ce++){let Je=ce[Ce].image[ie].image;N?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,0,0,Je.width,Je.height,ne,j,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,oe,Je.width,Je.height,0,ne,j,Je.data)}}else{N?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ne,j,B[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,oe,ne,j,B[ie]);for(let Ce=0;Ce<ce.length;Ce++){let Fe=ce[Ce];N?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,0,0,ne,j,Fe.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,oe,ne,j,Fe.image[ie])}}}m(w)&&h(i.TEXTURE_CUBE_MAP),L.__version=de.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function pe(P,w,K,re,de,L){let Ue=r.convert(K.format,K.colorSpace),Me=r.convert(K.type),ge=v(K.internalFormat,Ue,Me,K.colorSpace),De=n.get(w),_e=n.get(K);if(_e.__renderTarget=w,!De.__hasExternalTextures){let B=Math.max(1,w.width>>L),J=Math.max(1,w.height>>L);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,L,ge,B,J,w.depth,0,Ue,Me,null):t.texImage2D(de,L,ge,B,J,0,Ue,Me,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Ie(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,de,_e.__webglTexture,0,ke(w)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,de,_e.__webglTexture,L),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(P,w,K){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let re=w.depthTexture,de=re&&re.isDepthTexture?re.type:null,L=x(w.stencilBuffer,de),Ue=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=ke(w);Ie(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,L,w.width,w.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,L,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,L,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,P)}else{let re=w.textures;for(let de=0;de<re.length;de++){let L=re[de],Ue=r.convert(L.format,L.colorSpace),Me=r.convert(L.type),ge=v(L.internalFormat,Ue,Me,L.colorSpace),De=ke(w);K&&Ie(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,ge,w.width,w.height):Ie(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,ge,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ge,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=n.get(w.depthTexture);re.__renderTarget=w,(!re.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),W(w.depthTexture,0);let de=re.__webglTexture,L=ke(w);if(w.depthTexture.format===ki)Ie(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(w.depthTexture.format===$i)Ie(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Ee(P){let w=n.get(P),K=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let re=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),re){let de=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,re.removeEventListener("dispose",de)};re.addEventListener("dispose",de),w.__depthDisposeCallback=de}w.__boundDepthTexture=re}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let re=P.texture.mipmaps;re&&re.length>0?Se(w.__webglFramebuffer[0],P):Se(w.__webglFramebuffer,P)}else if(K){w.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[re]),w.__webglDepthbuffer[re]===void 0)w.__webglDepthbuffer[re]=i.createRenderbuffer(),Le(w.__webglDepthbuffer[re],P,!1);else{let de=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=w.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,L)}}else{let re=P.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Le(w.__webglDepthbuffer,P,!1);else{let de=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,L)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(P,w,K){let re=n.get(P);w!==void 0&&pe(re.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Ee(P)}function O(P){let w=P.texture,K=n.get(P),re=n.get(w);P.addEventListener("dispose",T);let de=P.textures,L=P.isWebGLCubeRenderTarget===!0,Ue=de.length>1;if(Ue||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=w.version,a.memory.textures++),L){K.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer[Me]=[];for(let ge=0;ge<w.mipmaps.length;ge++)K.__webglFramebuffer[Me][ge]=i.createFramebuffer()}else K.__webglFramebuffer[Me]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer=[];for(let Me=0;Me<w.mipmaps.length;Me++)K.__webglFramebuffer[Me]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let Me=0,ge=de.length;Me<ge;Me++){let De=n.get(de[Me]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Ie(P)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Me=0;Me<de.length;Me++){let ge=de[Me];K.__webglColorRenderbuffer[Me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Me]);let De=r.convert(ge.format,ge.colorSpace),_e=r.convert(ge.type),B=v(ge.internalFormat,De,_e,ge.colorSpace,P.isXRRenderTarget===!0),J=ke(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,B,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,K.__webglColorRenderbuffer[Me])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(K.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(L){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),le(i.TEXTURE_CUBE_MAP,w);for(let Me=0;Me<6;Me++)if(w.mipmaps&&w.mipmaps.length>0)for(let ge=0;ge<w.mipmaps.length;ge++)pe(K.__webglFramebuffer[Me][ge],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ge);else pe(K.__webglFramebuffer[Me],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(w)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let Me=0,ge=de.length;Me<ge;Me++){let De=de[Me],_e=n.get(De),B=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(B=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,_e.__webglTexture),le(B,De),pe(K.__webglFramebuffer,P,De,i.COLOR_ATTACHMENT0+Me,B,0),m(De)&&h(B)}t.unbindTexture()}else{let Me=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Me=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,re.__webglTexture),le(Me,w),w.mipmaps&&w.mipmaps.length>0)for(let ge=0;ge<w.mipmaps.length;ge++)pe(K.__webglFramebuffer[ge],P,w,i.COLOR_ATTACHMENT0,Me,ge);else pe(K.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,Me,0);m(w)&&h(Me),t.unbindTexture()}P.depthBuffer&&Ee(P)}function Pe(P){let w=P.textures;for(let K=0,re=w.length;K<re;K++){let de=w[K];if(m(de)){let L=b(P),Ue=n.get(de).__webglTexture;t.bindTexture(L,Ue),h(L),t.unbindTexture()}}}let we=[],ve=[];function Te(P){if(P.samples>0){if(Ie(P)===!1){let w=P.textures,K=P.width,re=P.height,de=i.COLOR_BUFFER_BIT,L=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(P),Me=w.length>1;if(Me)for(let De=0;De<w.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let ge=P.texture.mipmaps;ge&&ge.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let De=0;De<w.length;De++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),Me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);let _e=n.get(w[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,K,re,0,0,K,re,de,i.NEAREST),l===!0&&(we.length=0,ve.length=0,we.push(i.COLOR_ATTACHMENT0+De),P.depthBuffer&&P.resolveDepthBuffer===!1&&(we.push(L),ve.push(L),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ve)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Me)for(let De=0;De<w.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);let _e=n.get(w[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ke(P){return Math.min(s.maxSamples,P.samples)}function Ie(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ze(P){let w=a.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function ct(P,w){let K=P.colorSpace,re=P.format,de=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Ln&&K!==Xt&&(at.getTransfer(K)===ht?(re!==Wt||de!==jt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),w}function ot(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=k,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=z,this.setTextureCube=H,this.rebindTextures=Ge,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Ie}function Mm(i,e){function t(n,s=Xt){let r,a=at.getTransfer(s);if(n===jt)return i.UNSIGNED_BYTE;if(n===Qr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ea)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ro)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Co)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===To)return i.BYTE;if(n===Ao)return i.SHORT;if(n===qi)return i.UNSIGNED_SHORT;if(n===jr)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Qt)return i.FLOAT;if(n===Yi)return i.HALF_FLOAT;if(n===Io)return i.ALPHA;if(n===Po)return i.RGB;if(n===Wt)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===Ji)return i.RED;if(n===ta)return i.RED_INTEGER;if(n===Us)return i.RG;if(n===na)return i.RG_INTEGER;if(n===ia)return i.RGBA_INTEGER;if(n===Ns||n===Fs||n===Os||n===Bs)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ns)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Os)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ns)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Os)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sa||n===ra||n===aa||n===oa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ca||n===la||n===ha)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ca||n===la)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ha)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===va||n===xa||n===_a||n===ya||n===Ma||n===ba||n===Sa||n===wa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ua)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===da)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fa)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pa)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ma)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ga)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===va)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xa)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_a)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ya)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ma)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ba)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sa)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wa)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ea||n===Ta||n===Aa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ea)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Aa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ra||n===Ca||n===Ia||n===Pa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ra)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var bm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sm=`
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

}`,Ko=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ws(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mt({vertexShader:bm,fragmentShader:Sm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new As(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jo=class extends Dn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,_=null,g=typeof XRWebGLBinding<"u",m=new Ko,h={},b=t.getContextAttributes(),v=null,x=null,E=[],S=[],T=new Ke,I=null,y=new Dt;y.viewport=new ut;let M=new Dt;M.viewport=new ut;let A=[y,M],k=new kr,G=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=E[q];return $===void 0&&($=new Gi,E[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=E[q];return $===void 0&&($=new Gi,E[q]=$),$.getGripSpace()},this.getHand=function(q){let $=E[q];return $===void 0&&($=new Gi,E[q]=$),$.getHandSpace()};function W(q){let $=S.indexOf(q.inputSource);if($===-1)return;let pe=E[$];pe!==void 0&&(pe.update(q.inputSource,q.frame,c||a),pe.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",z);for(let q=0;q<E.length;q++){let $=S[q];$!==null&&(S[q]=null,E[q].disconnect($))}G=null,F=null,m.reset();for(let q in h)delete h[q];e.setRenderTarget(v),p=null,d=null,f=null,s=null,x=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",V),s.addEventListener("inputsourceschange",z),b.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Le=null,Se=null;b.depth&&(Se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=b.stencil?$i:ki,Le=b.stencil?Zi:Qn);let Ee={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ee),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new mn(d.textureWidth,d.textureHeight,{format:Wt,type:jt,depthTexture:new Ss(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new mn(p.framebufferWidth,p.framebufferHeight,{format:Wt,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xe.setContext(s),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(q){for(let $=0;$<q.removed.length;$++){let pe=q.removed[$],Le=S.indexOf(pe);Le>=0&&(S[Le]=null,E[Le].disconnect(pe))}for(let $=0;$<q.added.length;$++){let pe=q.added[$],Le=S.indexOf(pe);if(Le===-1){for(let Ee=0;Ee<E.length;Ee++)if(Ee>=S.length){S.push(pe),Le=Ee;break}else if(S[Ee]===null){S[Ee]=pe,Le=Ee;break}if(Le===-1)break}let Se=E[Le];Se&&Se.connect(pe)}}let H=new X,Z=new X;function ee(q,$,pe){H.setFromMatrixPosition($.matrixWorld),Z.setFromMatrixPosition(pe.matrixWorld);let Le=H.distanceTo(Z),Se=$.projectionMatrix.elements,Ee=pe.projectionMatrix.elements,Ge=Se[14]/(Se[10]-1),O=Se[14]/(Se[10]+1),Pe=(Se[9]+1)/Se[5],we=(Se[9]-1)/Se[5],ve=(Se[8]-1)/Se[0],Te=(Ee[8]+1)/Ee[0],ke=Ge*ve,Ie=Ge*Te,ze=Le/(-ve+Te),ct=ze*-ve;if($.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ct),q.translateZ(ze),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Se[10]===-1)q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let ot=Ge+ze,P=O+ze,w=ke-ct,K=Ie+(Le-ct),re=Pe*O/P*ot,de=we*O/P*ot;q.projectionMatrix.makePerspective(w,K,re,de,ot,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function te(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let $=q.near,pe=q.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),k.near=M.near=y.near=$,k.far=M.far=y.far=pe,(G!==k.near||F!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,F=k.far),k.layers.mask=q.layers.mask|6,y.layers.mask=k.layers.mask&3,M.layers.mask=k.layers.mask&5;let Le=q.parent,Se=k.cameras;te(k,Le);for(let Ee=0;Ee<Se.length;Ee++)te(Se[Ee],Le);Se.length===2?ee(k,y,M):k.projectionMatrix.copy(y.projectionMatrix),le(q,k,Le)};function le(q,$,pe){pe===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(pe.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=yr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(q){return h[q]};let me=null;function fe(q,$){if(u=$.getViewerPose(c||a),_=$,u!==null){let pe=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Le=!1;pe.length!==k.cameras.length&&(k.cameras.length=0,Le=!0);for(let O=0;O<pe.length;O++){let Pe=pe[O],we=null;if(p!==null)we=p.getViewport(Pe);else{let Te=f.getViewSubImage(d,Pe);we=Te.viewport,O===0&&(e.setRenderTargetTextures(x,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(x))}let ve=A[O];ve===void 0&&(ve=new Dt,ve.layers.enable(O),ve.viewport=new ut,A[O]=ve),ve.matrix.fromArray(Pe.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(Pe.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(we.x,we.y,we.width,we.height),O===0&&(k.matrix.copy(ve.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Le===!0&&k.cameras.push(ve)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let O=f.getDepthInformation(pe[0]);O&&O.isValid&&O.texture&&m.init(O,s.renderState)}if(Se&&Se.includes("camera-access")&&g){e.state.unbindTexture(),f=n.getBinding();for(let O=0;O<pe.length;O++){let Pe=pe[O].camera;if(Pe){let we=h[Pe];we||(we=new ws,h[Pe]=we);let ve=f.getCameraImage(Pe);we.sourceTexture=ve}}}}for(let pe=0;pe<E.length;pe++){let Le=S[pe],Se=E[pe];Le!==null&&Se!==void 0&&Se.update(Le,$,c||a)}me&&me(q,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),_=null}let xe=new Gl;xe.setAnimationLoop(fe),this.setAnimationLoop=function(q){me=q},this.dispose=function(){}}},vi=new vn,wm=new pt;function Em(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,No(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,b,v,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),f(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h)):h.isMeshStandardMaterial?(r(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,x)):h.isMeshMatcapMaterial?(r(m,h),_(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),g(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,b,v):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Ct&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Ct&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let b=e.get(h),v=b.envMap,x=b.envMapRotation;v&&(m.envMap.value=v,vi.copy(x),vi.x*=-1,vi.y*=-1,vi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),m.envMapRotation.value.setFromMatrix4(wm.makeRotationFromEuler(vi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,b,v){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*b,m.scale.value=v*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,b){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ct&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,h){h.matcap&&(m.matcap.value=h.matcap)}function g(m,h){let b=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tm(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let x=v.program;n.uniformBlockBinding(b,x)}function c(b,v){let x=s[b.id];x===void 0&&(_(b),x=u(b),s[b.id]=x,b.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(b,E);let S=e.render.frame;r[b.id]!==S&&(d(b),r[b.id]=S)}function u(b){let v=f();b.__bindingPointIndex=v;let x=i.createBuffer(),E=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function f(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let v=s[b.id],x=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,T=x.length;S<T;S++){let I=Array.isArray(x[S])?x[S]:[x[S]];for(let y=0,M=I.length;y<M;y++){let A=I[y];if(p(A,S,y,E)===!0){let k=A.__offset,G=Array.isArray(A.value)?A.value:[A.value],F=0;for(let W=0;W<G.length;W++){let V=G[W],z=g(V);typeof V=="number"||typeof V=="boolean"?(A.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,k+F,A.__data)):V.isMatrix3?(A.__data[0]=V.elements[0],A.__data[1]=V.elements[1],A.__data[2]=V.elements[2],A.__data[3]=0,A.__data[4]=V.elements[3],A.__data[5]=V.elements[4],A.__data[6]=V.elements[5],A.__data[7]=0,A.__data[8]=V.elements[6],A.__data[9]=V.elements[7],A.__data[10]=V.elements[8],A.__data[11]=0):(V.toArray(A.__data,F),F+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,v,x,E){let S=b.value,T=v+"_"+x;if(E[T]===void 0)return typeof S=="number"||typeof S=="boolean"?E[T]=S:E[T]=S.clone(),!0;{let I=E[T];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return E[T]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function _(b){let v=b.uniforms,x=0,E=16;for(let T=0,I=v.length;T<I;T++){let y=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,A=y.length;M<A;M++){let k=y[M],G=Array.isArray(k.value)?k.value:[k.value];for(let F=0,W=G.length;F<W;F++){let V=G[F],z=g(V),H=x%E,Z=H%z.boundary,ee=H+Z;x+=Z,ee!==0&&E-ee<z.storage&&(x+=E-ee),k.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=z.storage}}}let S=x%E;return S>0&&(x+=E-S),b.__size=x,b.__cache={},this}function g(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function h(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:h}}var Fa=class{constructor(e={}){let{canvas:t=gl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=new Uint32Array(4),g=new Int32Array(4),m=null,h=null,b=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,E=!1;this._outputColorSpace=Mt;let S=0,T=0,I=null,y=-1,M=null,A=new ut,k=new ut,G=null,F=new je(0),W=0,V=t.width,z=t.height,H=1,Z=null,ee=null,te=new ut(0,0,V,z),le=new ut(0,0,V,z),me=!1,fe=new Wi,xe=!1,q=!1,$=new pt,pe=new X,Le=new ut,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Ge(){return I===null?H:1}let O=n;function Pe(R,Y){return t.getContext(R,Y)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",ce,!1),O===null){let Y="webgl2";if(O=Pe(Y,R),O===null)throw Pe(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let we,ve,Te,ke,Ie,ze,ct,ot,P,w,K,re,de,L,Ue,Me,ge,De,_e,B,J,ne,j,oe;function N(){we=new Wf(O),we.init(),ne=new Mm(O,we),ve=new Of(O,we,e,ne),Te=new _m(O,we),ve.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),ke=new Yf(O),Ie=new am,ze=new ym(O,we,Te,Ie,ve,ne,ke),ct=new zf(x),ot=new Gf(x),P=new jh(O),j=new Nf(O,P),w=new Xf(O,P,ke,j),K=new $f(O,w,P,ke),_e=new Zf(O,ve,ze),Me=new Bf(Ie),re=new rm(x,ct,ot,we,ve,j,Me),de=new Em(x,Ie),L=new cm,Ue=new pm(we),De=new Uf(x,ct,ot,Te,K,p,l),ge=new vm(x,K,ve),oe=new Tm(O,ke,ve,Te),B=new Ff(O,we,ke),J=new qf(O,we,ke),ke.programs=re.programs,x.capabilities=ve,x.extensions=we,x.properties=Ie,x.renderLists=L,x.shadowMap=ge,x.state=Te,x.info=ke}N();let Q=new jo(x,O);this.xr=Q,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=we.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=we.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(R){R!==void 0&&(H=R,this.setSize(V,z,!1))},this.getSize=function(R){return R.set(V,z)},this.setSize=function(R,Y,C=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,z=Y,t.width=Math.floor(R*H),t.height=Math.floor(Y*H),C===!0&&(t.style.width=R+"px",t.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(V*H,z*H).floor()},this.setDrawingBufferSize=function(R,Y,C){V=R,z=Y,H=C,t.width=Math.floor(R*C),t.height=Math.floor(Y*C),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(te)},this.setViewport=function(R,Y,C,D){R.isVector4?te.set(R.x,R.y,R.z,R.w):te.set(R,Y,C,D),Te.viewport(A.copy(te).multiplyScalar(H).round())},this.getScissor=function(R){return R.copy(le)},this.setScissor=function(R,Y,C,D){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,Y,C,D),Te.scissor(k.copy(le).multiplyScalar(H).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(R){Te.setScissorTest(me=R)},this.setOpaqueSort=function(R){Z=R},this.setTransparentSort=function(R){ee=R},this.getClearColor=function(R){return R.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,C=!0){let D=0;if(R){let U=!1;if(I!==null){let se=I.texture.format;U=se===ia||se===na||se===ta}if(U){let se=I.texture.type,ue=se===jt||se===Qn||se===qi||se===Zi||se===Qr||se===ea,ye=De.getClearColor(),Ae=De.getClearAlpha(),Oe=ye.r,Be=ye.g,Ne=ye.b;ue?(_[0]=Oe,_[1]=Be,_[2]=Ne,_[3]=Ae,O.clearBufferuiv(O.COLOR,0,_)):(g[0]=Oe,g[1]=Be,g[2]=Ne,g[3]=Ae,O.clearBufferiv(O.COLOR,0,g))}else D|=O.COLOR_BUFFER_BIT}Y&&(D|=O.DEPTH_BUFFER_BIT),C&&(D|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),De.dispose(),L.dispose(),Ue.dispose(),Ie.dispose(),ct.dispose(),ot.dispose(),K.dispose(),j.dispose(),oe.dispose(),re.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",qt),Q.removeEventListener("sessionend",yi),an.stop()};function ae(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let R=ke.autoReset,Y=ge.enabled,C=ge.autoUpdate,D=ge.needsUpdate,U=ge.type;N(),ke.autoReset=R,ge.enabled=Y,ge.autoUpdate=C,ge.needsUpdate=D,ge.type=U}function ce(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ie(R){let Y=R.target;Y.removeEventListener("dispose",ie),Ce(Y)}function Ce(R){Fe(R),Ie.remove(R)}function Fe(R){let Y=Ie.get(R).programs;Y!==void 0&&(Y.forEach(function(C){re.releaseProgram(C)}),R.isShaderMaterial&&re.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,C,D,U,se){Y===null&&(Y=Se);let ue=U.isMesh&&U.matrixWorld.determinant()<0,ye=Bn(R,Y,C,D,U);Te.setMaterial(D,ue);let Ae=C.index,Oe=1;if(D.wireframe===!0){if(Ae=w.getWireframeAttribute(C),Ae===void 0)return;Oe=2}let Be=C.drawRange,Ne=C.attributes.position,qe=Be.start*Oe,nt=(Be.start+Be.count)*Oe;se!==null&&(qe=Math.max(qe,se.start*Oe),nt=Math.min(nt,(se.start+se.count)*Oe)),Ae!==null?(qe=Math.max(qe,0),nt=Math.min(nt,Ae.count)):Ne!=null&&(qe=Math.max(qe,0),nt=Math.min(nt,Ne.count));let lt=nt-qe;if(lt<0||lt===1/0)return;j.setup(U,D,ye,C,Ae);let We,He=B;if(Ae!==null&&(We=P.get(Ae),He=J,He.setIndex(We)),U.isMesh)D.wireframe===!0?(Te.setLineWidth(D.wireframeLinewidth*Ge()),He.setMode(O.LINES)):He.setMode(O.TRIANGLES);else if(U.isLine){let Re=D.linewidth;Re===void 0&&(Re=1),Te.setLineWidth(Re*Ge()),U.isLineSegments?He.setMode(O.LINES):U.isLineLoop?He.setMode(O.LINE_LOOP):He.setMode(O.LINE_STRIP)}else U.isPoints?He.setMode(O.POINTS):U.isSprite&&He.setMode(O.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Hi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),He.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))He.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Re=U._multiDrawStarts,it=U._multiDrawCounts,Ye=U._multiDrawCount,It=Ae?P.get(Ae).bytesPerElement:1,zn=Ie.get(D).currentProgram.getUniforms();for(let Bt=0;Bt<Ye;Bt++)zn.setValue(O,"_gl_DrawID",Bt),He.render(Re[Bt]/It,it[Bt])}else if(U.isInstancedMesh)He.renderInstances(qe,lt,U.count);else if(C.isInstancedBufferGeometry){let Re=C._maxInstanceCount!==void 0?C._maxInstanceCount:1/0,it=Math.min(C.instanceCount,Re);He.renderInstances(qe,lt,it)}else He.render(qe,lt)};function Je(R,Y,C){R.transparent===!0&&R.side===Kt&&R.forceSinglePass===!1?(R.side=Ct,R.needsUpdate=!0,bi(R,Y,C),R.side=Cn,R.needsUpdate=!0,bi(R,Y,C),R.side=Kt):bi(R,Y,C)}this.compile=function(R,Y,C=null){C===null&&(C=R),h=Ue.get(C),h.init(Y),v.push(h),C.traverseVisible(function(U){U.isLight&&U.layers.test(Y.layers)&&(h.pushLight(U),U.castShadow&&h.pushShadow(U))}),R!==C&&R.traverseVisible(function(U){U.isLight&&U.layers.test(Y.layers)&&(h.pushLight(U),U.castShadow&&h.pushShadow(U))}),h.setupLights();let D=new Set;return R.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let se=U.material;if(se)if(Array.isArray(se))for(let ue=0;ue<se.length;ue++){let ye=se[ue];Je(ye,C,U),D.add(ye)}else Je(se,C,U),D.add(se)}),h=v.pop(),D},this.compileAsync=function(R,Y,C=null){let D=this.compile(R,Y,C);return new Promise(U=>{function se(){if(D.forEach(function(ue){Ie.get(ue).currentProgram.isReady()&&D.delete(ue)}),D.size===0){U(R);return}setTimeout(se,10)}we.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let et=null;function _t(R){et&&et(R)}function qt(){an.stop()}function yi(){an.start()}let an=new Gl;an.setAnimationLoop(_t),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(R){et=R,Q.setAnimationLoop(R),R===null?an.stop():an.start()},Q.addEventListener("sessionstart",qt),Q.addEventListener("sessionend",yi),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(Y),Y=Q.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,Y,I),h=Ue.get(R,v.length),h.init(Y),v.push(h),$.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),fe.setFromProjectionMatrix($,hn,Y.reversedDepth),q=this.localClippingEnabled,xe=Me.init(this.clippingPlanes,q),m=L.get(R,b.length),m.init(),b.push(m),Q.enabled===!0&&Q.isPresenting===!0){let se=x.xr.getDepthSensingMesh();se!==null&&Mi(se,Y,-1/0,x.sortObjects)}Mi(R,Y,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Z,ee),Ee=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Ee&&De.addToRenderList(m,R),this.info.render.frame++,xe===!0&&Me.beginShadows();let C=h.state.shadowsArray;ge.render(C,R,Y),xe===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let D=m.opaque,U=m.transmissive;if(h.setupLights(),Y.isArrayCamera){let se=Y.cameras;if(U.length>0)for(let ue=0,ye=se.length;ue<ye;ue++){let Ae=se[ue];On(D,U,R,Ae)}Ee&&De.render(R);for(let ue=0,ye=se.length;ue<ye;ue++){let Ae=se[ue];Ht(m,R,Ae,Ae.viewport)}}else U.length>0&&On(D,U,R,Y),Ee&&De.render(R),Ht(m,R,Y);I!==null&&T===0&&(ze.updateMultisampleRenderTarget(I),ze.updateRenderTargetMipmap(I)),R.isScene===!0&&R.onAfterRender(x,R,Y),j.resetDefaultState(),y=-1,M=null,v.pop(),v.length>0?(h=v[v.length-1],xe===!0&&Me.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Mi(R,Y,C,D){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)C=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)h.pushLight(R),R.castShadow&&h.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||fe.intersectsSprite(R)){D&&Le.setFromMatrixPosition(R.matrixWorld).applyMatrix4($);let ue=K.update(R),ye=R.material;ye.visible&&m.push(R,ue,ye,C,Le.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||fe.intersectsObject(R))){let ue=K.update(R),ye=R.material;if(D&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Le.copy(R.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Le.copy(ue.boundingSphere.center)),Le.applyMatrix4(R.matrixWorld).applyMatrix4($)),Array.isArray(ye)){let Ae=ue.groups;for(let Oe=0,Be=Ae.length;Oe<Be;Oe++){let Ne=Ae[Oe],qe=ye[Ne.materialIndex];qe&&qe.visible&&m.push(R,ue,qe,C,Le.z,Ne)}}else ye.visible&&m.push(R,ue,ye,C,Le.z,null)}}let se=R.children;for(let ue=0,ye=se.length;ue<ye;ue++)Mi(se[ue],Y,C,D)}function Ht(R,Y,C,D){let U=R.opaque,se=R.transmissive,ue=R.transparent;h.setupLightsView(C),xe===!0&&Me.setGlobalState(x.clippingPlanes,C),D&&Te.viewport(A.copy(D)),U.length>0&&tn(U,Y,C),se.length>0&&tn(se,Y,C),ue.length>0&&tn(ue,Y,C),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function On(R,Y,C,D){if((C.isScene===!0?C.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[D.id]===void 0&&(h.state.transmissionRenderTarget[D.id]=new mn(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float")?Yi:jt,minFilter:Nt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let se=h.state.transmissionRenderTarget[D.id],ue=D.viewport||A;se.setSize(ue.z*x.transmissionResolutionScale,ue.w*x.transmissionResolutionScale);let ye=x.getRenderTarget(),Ae=x.getActiveCubeFace(),Oe=x.getActiveMipmapLevel();x.setRenderTarget(se),x.getClearColor(F),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),Ee&&De.render(C);let Be=x.toneMapping;x.toneMapping=Fn;let Ne=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),h.setupLightsView(D),xe===!0&&Me.setGlobalState(x.clippingPlanes,D),tn(R,C,D),ze.updateMultisampleRenderTarget(se),ze.updateRenderTargetMipmap(se),we.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let nt=0,lt=Y.length;nt<lt;nt++){let We=Y[nt],He=We.object,Re=We.geometry,it=We.material,Ye=We.group;if(it.side===Kt&&He.layers.test(D.layers)){let It=it.side;it.side=Ct,it.needsUpdate=!0,ei(He,C,D,Re,it,Ye),it.side=It,it.needsUpdate=!0,qe=!0}}qe===!0&&(ze.updateMultisampleRenderTarget(se),ze.updateRenderTargetMipmap(se))}x.setRenderTarget(ye,Ae,Oe),x.setClearColor(F,W),Ne!==void 0&&(D.viewport=Ne),x.toneMapping=Be}function tn(R,Y,C){let D=Y.isScene===!0?Y.overrideMaterial:null;for(let U=0,se=R.length;U<se;U++){let ue=R[U],ye=ue.object,Ae=ue.geometry,Oe=ue.group,Be=ue.material;Be.allowOverride===!0&&D!==null&&(Be=D),ye.layers.test(C.layers)&&ei(ye,Y,C,Ae,Be,Oe)}}function ei(R,Y,C,D,U,se){R.onBeforeRender(x,Y,C,D,U,se),R.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),U.onBeforeRender(x,Y,C,D,R,se),U.transparent===!0&&U.side===Kt&&U.forceSinglePass===!1?(U.side=Ct,U.needsUpdate=!0,x.renderBufferDirect(C,Y,D,U,R,se),U.side=Cn,U.needsUpdate=!0,x.renderBufferDirect(C,Y,D,U,R,se),U.side=Kt):x.renderBufferDirect(C,Y,D,U,R,se),R.onAfterRender(x,Y,C,D,U,se)}function bi(R,Y,C){Y.isScene!==!0&&(Y=Se);let D=Ie.get(R),U=h.state.lights,se=h.state.shadowsArray,ue=U.state.version,ye=re.getParameters(R,U.state,se,Y,C),Ae=re.getProgramCacheKey(ye),Oe=D.programs;D.environment=R.isMeshStandardMaterial?Y.environment:null,D.fog=Y.fog,D.envMap=(R.isMeshStandardMaterial?ot:ct).get(R.envMap||D.environment),D.envMapRotation=D.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,Oe===void 0&&(R.addEventListener("dispose",ie),Oe=new Map,D.programs=Oe);let Be=Oe.get(Ae);if(Be!==void 0){if(D.currentProgram===Be&&D.lightsStateVersion===ue)return Si(R,ye),Be}else ye.uniforms=re.getUniforms(R),R.onBeforeCompile(ye,x),Be=re.acquireProgram(ye,Ae),Oe.set(Ae,Be),D.uniforms=ye.uniforms;let Ne=D.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ne.clippingPlanes=Me.uniform),Si(R,ye),D.needsLights=Ys(R),D.lightsStateVersion=ue,D.needsLights&&(Ne.ambientLightColor.value=U.state.ambient,Ne.lightProbe.value=U.state.probe,Ne.directionalLights.value=U.state.directional,Ne.directionalLightShadows.value=U.state.directionalShadow,Ne.spotLights.value=U.state.spot,Ne.spotLightShadows.value=U.state.spotShadow,Ne.rectAreaLights.value=U.state.rectArea,Ne.ltc_1.value=U.state.rectAreaLTC1,Ne.ltc_2.value=U.state.rectAreaLTC2,Ne.pointLights.value=U.state.point,Ne.pointLightShadows.value=U.state.pointShadow,Ne.hemisphereLights.value=U.state.hemi,Ne.directionalShadowMap.value=U.state.directionalShadowMap,Ne.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ne.spotShadowMap.value=U.state.spotShadowMap,Ne.spotLightMatrix.value=U.state.spotLightMatrix,Ne.spotLightMap.value=U.state.spotLightMap,Ne.pointShadowMap.value=U.state.pointShadowMap,Ne.pointShadowMatrix.value=U.state.pointShadowMatrix),D.currentProgram=Be,D.uniformsList=null,Be}function Xs(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=Qi.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function Si(R,Y){let C=Ie.get(R);C.outputColorSpace=Y.outputColorSpace,C.batching=Y.batching,C.batchingColor=Y.batchingColor,C.instancing=Y.instancing,C.instancingColor=Y.instancingColor,C.instancingMorph=Y.instancingMorph,C.skinning=Y.skinning,C.morphTargets=Y.morphTargets,C.morphNormals=Y.morphNormals,C.morphColors=Y.morphColors,C.morphTargetsCount=Y.morphTargetsCount,C.numClippingPlanes=Y.numClippingPlanes,C.numIntersection=Y.numClipIntersection,C.vertexAlphas=Y.vertexAlphas,C.vertexTangents=Y.vertexTangents,C.toneMapping=Y.toneMapping}function Bn(R,Y,C,D,U){Y.isScene!==!0&&(Y=Se),ze.resetTextureUnits();let se=Y.fog,ue=D.isMeshStandardMaterial?Y.environment:null,ye=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ln,Ae=(D.isMeshStandardMaterial?ot:ct).get(D.envMap||ue),Oe=D.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,Be=!!C.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),Ne=!!C.morphAttributes.position,qe=!!C.morphAttributes.normal,nt=!!C.morphAttributes.color,lt=Fn;D.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(lt=x.toneMapping);let We=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,He=We!==void 0?We.length:0,Re=Ie.get(D),it=h.state.lights;if(xe===!0&&(q===!0||R!==M)){let zt=R===M&&D.id===y;Me.setState(D,R,zt)}let Ye=!1;D.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==it.state.version||Re.outputColorSpace!==ye||U.isBatchedMesh&&Re.batching===!1||!U.isBatchedMesh&&Re.batching===!0||U.isBatchedMesh&&Re.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Re.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Re.instancing===!1||!U.isInstancedMesh&&Re.instancing===!0||U.isSkinnedMesh&&Re.skinning===!1||!U.isSkinnedMesh&&Re.skinning===!0||U.isInstancedMesh&&Re.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Re.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Re.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Re.instancingMorph===!1&&U.morphTexture!==null||Re.envMap!==Ae||D.fog===!0&&Re.fog!==se||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==Me.numPlanes||Re.numIntersection!==Me.numIntersection)||Re.vertexAlphas!==Oe||Re.vertexTangents!==Be||Re.morphTargets!==Ne||Re.morphNormals!==qe||Re.morphColors!==nt||Re.toneMapping!==lt||Re.morphTargetsCount!==He)&&(Ye=!0):(Ye=!0,Re.__version=D.version);let It=Re.currentProgram;Ye===!0&&(It=bi(D,Y,U));let zn=!1,Bt=!1,ti=!1,vt=It.getUniforms(),nn=Re.uniforms;if(Te.useProgram(It.program)&&(zn=!0,Bt=!0,ti=!0),D.id!==y&&(y=D.id,Bt=!0),zn||M!==R){Te.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),vt.setValue(O,"projectionMatrix",R.projectionMatrix),vt.setValue(O,"viewMatrix",R.matrixWorldInverse);let Vt=vt.map.cameraPosition;Vt!==void 0&&Vt.setValue(O,pe.setFromMatrixPosition(R.matrixWorld)),ve.logarithmicDepthBuffer&&vt.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&vt.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Bt=!0,ti=!0)}if(U.isSkinnedMesh){vt.setOptional(O,U,"bindMatrix"),vt.setOptional(O,U,"bindMatrixInverse");let zt=U.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),vt.setValue(O,"boneTexture",zt.boneTexture,ze))}U.isBatchedMesh&&(vt.setOptional(O,U,"batchingTexture"),vt.setValue(O,"batchingTexture",U._matricesTexture,ze),vt.setOptional(O,U,"batchingIdTexture"),vt.setValue(O,"batchingIdTexture",U._indirectTexture,ze),vt.setOptional(O,U,"batchingColorTexture"),U._colorsTexture!==null&&vt.setValue(O,"batchingColorTexture",U._colorsTexture,ze));let sn=C.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&_e.update(U,C,It),(Bt||Re.receiveShadow!==U.receiveShadow)&&(Re.receiveShadow=U.receiveShadow,vt.setValue(O,"receiveShadow",U.receiveShadow)),D.isMeshGouraudMaterial&&D.envMap!==null&&(nn.envMap.value=Ae,nn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),D.isMeshStandardMaterial&&D.envMap===null&&Y.environment!==null&&(nn.envMapIntensity.value=Y.environmentIntensity),Bt&&(vt.setValue(O,"toneMappingExposure",x.toneMappingExposure),Re.needsLights&&qs(nn,ti),se&&D.fog===!0&&de.refreshFogUniforms(nn,se),de.refreshMaterialUniforms(nn,D,H,z,h.state.transmissionRenderTarget[R.id]),Qi.upload(O,Xs(Re),nn,ze)),D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(Qi.upload(O,Xs(Re),nn,ze),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&vt.setValue(O,"center",U.center),vt.setValue(O,"modelViewMatrix",U.modelViewMatrix),vt.setValue(O,"normalMatrix",U.normalMatrix),vt.setValue(O,"modelMatrix",U.matrixWorld),D.isShaderMaterial||D.isRawShaderMaterial){let zt=D.uniformsGroups;for(let Vt=0,za=zt.length;Vt<za;Vt++){let ni=zt[Vt];oe.update(ni,It),oe.bind(ni,It)}}return It}function qs(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function Ys(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,Y,C){let D=Ie.get(R);D.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,D.__autoAllocateDepthBuffer===!1&&(D.__useRenderToTexture=!1),Ie.get(R.texture).__webglTexture=Y,Ie.get(R.depthTexture).__webglTexture=D.__autoAllocateDepthBuffer?void 0:C,D.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){let C=Ie.get(R);C.__webglFramebuffer=Y,C.__useDefaultFramebuffer=Y===void 0};let wi=O.createFramebuffer();this.setRenderTarget=function(R,Y=0,C=0){I=R,S=Y,T=C;let D=!0,U=null,se=!1,ue=!1;if(R){let Ae=Ie.get(R);if(Ae.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(O.FRAMEBUFFER,null),D=!1;else if(Ae.__webglFramebuffer===void 0)ze.setupRenderTarget(R);else if(Ae.__hasExternalTextures)ze.rebindTextures(R,Ie.get(R.texture).__webglTexture,Ie.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ne=R.depthTexture;if(Ae.__boundDepthTexture!==Ne){if(Ne!==null&&Ie.has(Ne)&&(R.width!==Ne.image.width||R.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(R)}}let Oe=R.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ue=!0);let Be=Ie.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Be[Y])?U=Be[Y][C]:U=Be[Y],se=!0):R.samples>0&&ze.useMultisampledRTT(R)===!1?U=Ie.get(R).__webglMultisampledFramebuffer:Array.isArray(Be)?U=Be[C]:U=Be,A.copy(R.viewport),k.copy(R.scissor),G=R.scissorTest}else A.copy(te).multiplyScalar(H).floor(),k.copy(le).multiplyScalar(H).floor(),G=me;if(C!==0&&(U=wi),Te.bindFramebuffer(O.FRAMEBUFFER,U)&&D&&Te.drawBuffers(R,U),Te.viewport(A),Te.scissor(k),Te.setScissorTest(G),se){let Ae=Ie.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ae.__webglTexture,C)}else if(ue){let Ae=Y;for(let Oe=0;Oe<R.textures.length;Oe++){let Be=Ie.get(R.textures[Oe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Oe,Be.__webglTexture,C,Ae)}}else if(R!==null&&C!==0){let Ae=Ie.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ae.__webglTexture,C)}y=-1},this.readRenderTargetPixels=function(R,Y,C,D,U,se,ue,ye=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ie.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ue!==void 0&&(Ae=Ae[ue]),Ae){Te.bindFramebuffer(O.FRAMEBUFFER,Ae);try{let Oe=R.textures[ye],Be=Oe.format,Ne=Oe.type;if(!ve.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-D&&C>=0&&C<=R.height-U&&(R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ye),O.readPixels(Y,C,D,U,ne.convert(Be),ne.convert(Ne),se))}finally{let Oe=I!==null?Ie.get(I).__webglFramebuffer:null;Te.bindFramebuffer(O.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(R,Y,C,D,U,se,ue,ye=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ie.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ue!==void 0&&(Ae=Ae[ue]),Ae)if(Y>=0&&Y<=R.width-D&&C>=0&&C<=R.height-U){Te.bindFramebuffer(O.FRAMEBUFFER,Ae);let Oe=R.textures[ye],Be=Oe.format,Ne=Oe.type;if(!ve.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,qe),O.bufferData(O.PIXEL_PACK_BUFFER,se.byteLength,O.STREAM_READ),R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ye),O.readPixels(Y,C,D,U,ne.convert(Be),ne.convert(Ne),0);let nt=I!==null?Ie.get(I).__webglFramebuffer:null;Te.bindFramebuffer(O.FRAMEBUFFER,nt);let lt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await vl(O,lt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,qe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,se),O.deleteBuffer(qe),O.deleteSync(lt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,C=0){let D=Math.pow(2,-C),U=Math.floor(R.image.width*D),se=Math.floor(R.image.height*D),ue=Y!==null?Y.x:0,ye=Y!==null?Y.y:0;ze.setTexture2D(R,0),O.copyTexSubImage2D(O.TEXTURE_2D,C,0,0,ue,ye,U,se),Te.unbindTexture()};let Ei=O.createFramebuffer(),rc=O.createFramebuffer();this.copyTextureToTexture=function(R,Y,C=null,D=null,U=0,se=null){se===null&&(U!==0?(Hi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=U,U=0):se=0);let ue,ye,Ae,Oe,Be,Ne,qe,nt,lt,We=R.isCompressedTexture?R.mipmaps[se]:R.image;if(C!==null)ue=C.max.x-C.min.x,ye=C.max.y-C.min.y,Ae=C.isBox3?C.max.z-C.min.z:1,Oe=C.min.x,Be=C.min.y,Ne=C.isBox3?C.min.z:0;else{let sn=Math.pow(2,-U);ue=Math.floor(We.width*sn),ye=Math.floor(We.height*sn),R.isDataArrayTexture?Ae=We.depth:R.isData3DTexture?Ae=Math.floor(We.depth*sn):Ae=1,Oe=0,Be=0,Ne=0}D!==null?(qe=D.x,nt=D.y,lt=D.z):(qe=0,nt=0,lt=0);let He=ne.convert(Y.format),Re=ne.convert(Y.type),it;Y.isData3DTexture?(ze.setTexture3D(Y,0),it=O.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ze.setTexture2DArray(Y,0),it=O.TEXTURE_2D_ARRAY):(ze.setTexture2D(Y,0),it=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Y.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,Y.unpackAlignment);let Ye=O.getParameter(O.UNPACK_ROW_LENGTH),It=O.getParameter(O.UNPACK_IMAGE_HEIGHT),zn=O.getParameter(O.UNPACK_SKIP_PIXELS),Bt=O.getParameter(O.UNPACK_SKIP_ROWS),ti=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,We.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,We.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Oe),O.pixelStorei(O.UNPACK_SKIP_ROWS,Be),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ne);let vt=R.isDataArrayTexture||R.isData3DTexture,nn=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){let sn=Ie.get(R),zt=Ie.get(Y),Vt=Ie.get(sn.__renderTarget),za=Ie.get(zt.__renderTarget);Te.bindFramebuffer(O.READ_FRAMEBUFFER,Vt.__webglFramebuffer),Te.bindFramebuffer(O.DRAW_FRAMEBUFFER,za.__webglFramebuffer);for(let ni=0;ni<Ae;ni++)vt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ie.get(R).__webglTexture,U,Ne+ni),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ie.get(Y).__webglTexture,se,lt+ni)),O.blitFramebuffer(Oe,Be,ue,ye,qe,nt,ue,ye,O.DEPTH_BUFFER_BIT,O.NEAREST);Te.bindFramebuffer(O.READ_FRAMEBUFFER,null),Te.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(U!==0||R.isRenderTargetTexture||Ie.has(R)){let sn=Ie.get(R),zt=Ie.get(Y);Te.bindFramebuffer(O.READ_FRAMEBUFFER,Ei),Te.bindFramebuffer(O.DRAW_FRAMEBUFFER,rc);for(let Vt=0;Vt<Ae;Vt++)vt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,sn.__webglTexture,U,Ne+Vt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,sn.__webglTexture,U),nn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,zt.__webglTexture,se,lt+Vt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,zt.__webglTexture,se),U!==0?O.blitFramebuffer(Oe,Be,ue,ye,qe,nt,ue,ye,O.COLOR_BUFFER_BIT,O.NEAREST):nn?O.copyTexSubImage3D(it,se,qe,nt,lt+Vt,Oe,Be,ue,ye):O.copyTexSubImage2D(it,se,qe,nt,Oe,Be,ue,ye);Te.bindFramebuffer(O.READ_FRAMEBUFFER,null),Te.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else nn?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(it,se,qe,nt,lt,ue,ye,Ae,He,Re,We.data):Y.isCompressedArrayTexture?O.compressedTexSubImage3D(it,se,qe,nt,lt,ue,ye,Ae,He,We.data):O.texSubImage3D(it,se,qe,nt,lt,ue,ye,Ae,He,Re,We):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,se,qe,nt,ue,ye,He,Re,We.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,se,qe,nt,We.width,We.height,He,We.data):O.texSubImage2D(O.TEXTURE_2D,se,qe,nt,ue,ye,He,Re,We);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ye),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,It),O.pixelStorei(O.UNPACK_SKIP_PIXELS,zn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Bt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ti),se===0&&Y.generateMipmaps&&O.generateMipmap(it),Te.unbindTexture()},this.initRenderTarget=function(R){Ie.get(R).__webglFramebuffer===void 0&&ze.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ze.setTextureCube(R,0):R.isData3DTexture?ze.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ze.setTexture2DArray(R,0):ze.setTexture2D(R,0),Te.unbindTexture()},this.resetState=function(){S=0,T=0,I=null,Te.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var Zl=`#vivre{position:fixed;inset:0;z-index:3000;background:#0d1c24;color:#fff;font:15px/1.35 Overpass,system-ui,sans-serif;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none;color-scheme:dark;-webkit-tap-highlight-color:transparent}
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
@media (max-height:500px){#vivre .vbas{grid-template-columns:auto minmax(100px,1fr) auto;padding-top:26px;gap:8px 18px}#vivre .vhud{gap:14px}#vivre .vhud b{font-size:16px}#vivre .vhud span{font-size:12px}#vivre .vprof{height:36px}#vivre .vvit{width:140px}#vivre .vplay{width:46px;height:46px}}
@media (prefers-reduced-motion:reduce){#vivre *{transition:none!important}}
`;var Ve=(i,e,t)=>Math.max(e,Math.min(t,i)),tt=(i,e,t)=>i+(e-i)*t,en=(i,e,t)=>(t=Ve((t-i)/(e-i),0,1),t*t*(3-2*t)),Xe=(i,e,t)=>{let n=Math.imul(i|0,374761393)^Math.imul(e|0,668265263)^Math.imul(t|0,1274126177);return n=Math.imul(n^n>>>13,1103515245),n^=n>>>16,(n>>>0)/4294967296},$l=(i,e,t)=>{let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s;return r=r*r*(3-2*r),a=a*a*(3-2*a),tt(tt(Xe(n,s,t),Xe(n+1,s,t),r),tt(Xe(n,s+1,t),Xe(n+1,s+1,t),r),a)-.5},ts=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)),Ba=async(i,e="deflate-raw")=>new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream(e))).arrayBuffer());async function Jl(i){let{bounds:[[e,t],[n,s]],relief:r}=i,a=Math.PI/180,o=111320*Math.cos((e+n)/2*a),l=111320,c=(s-t)*o,u=(n-e)*l,f=B=>(B-t)*o-c/2,d=B=>u/2-(B-e)*l,[p,_]=r.n,g=await Ba(ts(r.h)),m=p*_,h=new Float32Array(m);{let B=new Int32Array(m);for(let J=0,ne=0;J<_;J++)for(let j=0;j<p;j++,ne++){let oe=g[ne]|g[ne+m]<<8,N=oe&1?-(oe+1>>1):oe>>1;B[ne]=ne?N+(j?B[ne-1]:0)+(J?B[ne-p]:0)-(j&&J?B[ne-p-1]:0):r.z,h[ne]=B[ne]/r.unit}}let b=1e9;for(let B=0;B<m;B++)h[B]<b&&(b=h[B]);for(let B=0;B<m;B++)h[B]-=b;let v=c/(p-1),x=u/(_-1),E=(B,J,ne,j,oe)=>J+.5*oe*(ne-B+oe*(2*B-5*J+4*ne-j+oe*(3*(J-ne)+j-B))),S=(B,J)=>{let ne=Ve((B+c/2)/v,1,p-3.001),j=Ve((J+u/2)/x,1,_-3.001),oe=ne|0,N=j|0,Q=ne-oe,ae=j-N,he=(N-1)*p+oe-1,ce=ie=>E(h[ie],h[ie+1],h[ie+2],h[ie+3],Q);return E(ce(he),ce(he+p),ce(he+2*p),ce(he+3*p),ae)},T=(B,J)=>{let ne=Ve((B+c/2)/v,0,p-1.001),j=Ve((J+u/2)/x,0,_-1.001),oe=ne|0,N=j|0,Q=ne-oe,ae=j-N,he=N*p+oe;return tt(tt(h[he],h[he+1],Q),tt(h[he+p],h[he+p+1],Q),ae)},I=(B,J)=>Math.hypot(T(B+9,J)-T(B-9,J),T(B,J+9)-T(B,J-9))/18,y={trail:0,foot:1,road:2,major:3},M=[.55,.9,4.2,6.6],A=32,k=new Map,G=(B,J)=>B*4096+J,F=[],W=(B,J,ne,j,oe,N)=>{let Q=F.length/6;F.push(B,J,ne,j,oe,N);let ae=12,he=Math.floor((Math.min(B,ne)-ae+c/2)/A),ce=Math.floor((Math.max(B,ne)+ae+c/2)/A),ie=Math.floor((Math.min(J,j)-ae+u/2)/A),Ce=Math.floor((Math.max(J,j)+ae+u/2)/A);for(let Fe=he;Fe<=ce;Fe++)for(let Je=ie;Je<=Ce;Je++){let et=G(Fe,Je),_t=k.get(et);_t||k.set(et,_t=[]),_t.push(Q)}},V=[];for(let B in i.vec)for(let J of i.vec[B]){let ne=J.map(j=>[f(j[1]),d(j[0])]);V.push({k:y[B],p:ne});for(let j=1;j<ne.length;j++)W(...ne[j-1],...ne[j],y[B],-1)}let z={d:99,k:-1,x:0,z:0,s:0},H=(B,J,ne=12,j=null)=>{z.d=ne,z.k=-1;let oe=k.get(G(Math.floor((B+c/2)/A),Math.floor((J+u/2)/A)));if(oe)for(let N of oe){let Q=N*6;if(j&&!j(F[Q+4],F[Q+5]))continue;let ae=F[Q],he=F[Q+1],ce=F[Q+2]-ae,ie=F[Q+3]-he,Ce=Ve(((B-ae)*ce+(J-he)*ie)/(ce*ce+ie*ie||1),0,1),Fe=ae+ce*Ce,Je=he+ie*Ce,et=Math.hypot(B-Fe,J-Je);et<z.d&&(z.d=et,z.k=F[Q+4],z.x=Fe,z.z=Je,z.s=F[Q+5]<0?-1:F[Q+5]+Ce)}return z},Z=i.bati.n,ee=await Ba(ts(i.bati.d)),te=new Float32Array(Z*7),le=100,me=Math.ceil(c/le),fe=new Uint8Array(me*Math.ceil(u/le)),xe=new Map;{let B=0,J=0,ne=j=>ee[j]|ee[j+Z]<<8;for(let j=0;j<Z;j++){B=B+ne(j)&65535,J=J+ne(2*Z+j)&65535;let oe=B/65535*c-c/2,N=J/65535*u-u/2;te.set([oe,N,ee[4*Z+j]/2,ee[5*Z+j]/2,ee[6*Z+j]/256*Math.PI,ee[7*Z+j]/2,Xe(j,1,5)],j*7),fe[((N+u/2)/le|0)*me+((oe+c/2)/le|0)]++;let Q=G((oe+c/2)/128|0,(N+u/2)/128|0),ae=xe.get(Q);ae||xe.set(Q,ae=[]),ae.push(j)}}let q=(B,J)=>{let ne=0,j=(B+c/2)/le-.5,oe=(J+u/2)/le-.5,N=Math.floor(j),Q=Math.floor(oe),ae=j-N,he=oe-Q;for(let[ce,ie,Ce]of[[N,Q,(1-ae)*(1-he)],[N+1,Q,ae*(1-he)],[N,Q+1,(1-ae)*he],[N+1,Q+1,ae*he]])ne+=Ce*Math.min(4,ce>=0&&ie>=0&&ce<me&&fe[ie*me+ce]||0);return ne/4},$=(B,J,ne,j)=>{for(let oe=Math.floor((B-ne+c/2)/128);oe<=Math.floor((B+ne+c/2)/128);oe++)for(let N=Math.floor((J-ne+u/2)/128);N<=Math.floor((J+ne+u/2)/128);N++){let Q=xe.get(G(oe,N));if(Q)for(let ae of Q)j(ae*7)}},pe=new Set,Le=(B,J,ne)=>{let j=!1;return $(B,J,70,oe=>{if(j||pe.has(oe))return;let N=Math.cos(te[oe+4]),Q=Math.sin(te[oe+4]),ae=B-te[oe],he=J-te[oe+1];Math.abs(ae*N+he*Q)<te[oe+2]/2+ne&&Math.abs(he*N-ae*Q)<te[oe+3]/2+ne&&(j=!0)}),j},Se=i.trail.pts,Ee=Se.map(B=>[f(B[1]),d(B[0])]),Ge=0,O=[0];for(let B=1;B<Ee.length;B++)O.push(Ge+=Math.hypot(Ee[B][0]-Ee[B-1][0],Ee[B][1]-Ee[B-1][1]));let Pe=Math.floor(Ge),we=new Float32Array(Pe),ve=new Float32Array(Pe);for(let B=0,J=0;B<Pe;B++){for(;J<O.length-2&&O[J+1]<B;)J++;let ne=(B-O[J])/(O[J+1]-O[J]||1);we[B]=tt(Ee[J][0],Ee[J+1][0],ne),ve[B]=tt(Ee[J][1],Ee[J+1][1],ne)}let Te=(B,J)=>{let ne=Math.ceil(J*2.5),j=[],oe=0;for(let Q=-ne;Q<=ne;Q++)oe+=j[Q+ne]=Math.exp(-Q*Q/(2*J*J));let N=new Float32Array(Pe);for(let Q=0;Q<Pe;Q++){let ae=0;for(let he=-ne;he<=ne;he++)ae+=B[((Q+he)%Pe+Pe)%Pe]*j[he+ne];N[Q]=ae/oe}return N},ke=new Uint8Array(Pe),Ie=new Float32Array(Pe);for(let B=0;B<Pe;B++){let J=H(we[B],ve[B],9);ke[B]=J.k<0?0:J.k}for(let B=0;B<Pe;){let J=B;for(;J<Pe&&ke[J]>=2==ke[B]>=2;)J++;if(ke[B]>=2&&J-B<14)for(let ne=B;ne<J;ne++)ke[ne]=1;B=J}for(let B=0;B<Pe;B++)Ie[B]=ke[B]===2?1.25:ke[B]===3?7.6:0;let ze=Te(Ie,7),ct=Te(we,2.2),ot=Te(ve,2.2);for(let B=0;B<Pe;B++){let J=(B+Pe-1)%Pe,ne=(B+1)%Pe,j=ct[ne]-ct[J],oe=ot[ne]-ot[J],N=Math.hypot(j,oe)||1;we[B]=ct[B]-oe/N*ze[B],ve[B]=ot[B]+j/N*ze[B]}{let B=Te(we,1.6),J=Te(ve,1.6);we.set(B),ve.set(J)}for(let B=0;B<Pe;B++)$(we[B],ve[B],70,J=>{let ne=Math.cos(te[J+4]),j=Math.sin(te[J+4]),oe=we[B]-te[J],N=ve[B]-te[J+1];Math.abs(oe*ne+N*j)<te[J+2]/2+.35&&Math.abs(N*ne-oe*j)<te[J+3]/2+.35&&pe.add(J)});let P=new Map;for(let B=0;B<Pe;B++){let J=G(Math.floor(we[B]/8)+2e3,Math.floor(ve[B]/8)+2e3),ne=P.get(J);ne||P.set(J,ne=[]),ne.push(B)}let w=(B,J,ne)=>{let j=Math.floor(B/8)+2e3,oe=Math.floor(J/8)+2e3;for(let N=j-1;N<=j+1;N++)for(let Q=oe-1;Q<=oe+1;Q++)for(let ae of P.get(G(N,Q))||[])if(Math.hypot(we[ae]-B,ve[ae]-J)<ne)return!0;return!1};for(let B=0;B<Pe;B+=2){let J=(B+2)%Pe;ke[B]<2&&W(we[B],ve[B],we[J],ve[J],0,B)}let K=(i.ruisseaux||[]).map(B=>{let J=[];for(let ne=0;ne<B.length;ne+=2)J.push([f(B[ne+1]),d(B[ne])]);return J}),re=new Map,de=[];for(let B of K)for(let J=1;J<B.length;J++){let ne=de.length/4,[j,oe]=B[J-1],[N,Q]=B[J];de.push(j,oe,N,Q);for(let ae=Math.floor((Math.min(j,N)-6)/A);ae<=Math.floor((Math.max(j,N)+6)/A);ae++)for(let he=Math.floor((Math.min(oe,Q)-6)/A);he<=Math.floor((Math.max(oe,Q)+6)/A);he++){let ce=G(ae+2e3,he+2e3),ie=re.get(ce);ie||re.set(ce,ie=[]),ie.push(ne)}}let L={d:9,x:0,z:0},Ue=(B,J)=>{L.d=9;let ne=re.get(G(Math.floor(B/A)+2e3,Math.floor(J/A)+2e3));if(ne)for(let j of ne){let oe=j*4,N=de[oe],Q=de[oe+1],ae=de[oe+2]-N,he=de[oe+3]-Q,ce=Ve(((B-N)*ae+(J-Q)*he)/(ae*ae+he*he||1),0,1),ie=Math.hypot(B-N-ae*ce,J-Q-he*ce);ie<L.d&&(L.d=ie,L.x=N+ae*ce,L.z=Q+he*ce)}return L},Me=(B,J,ne=!0)=>{let j=S(B,J);if(!ne)return j;let oe=H(B,J,12),N=oe.k<0?0:M[oe.k],Q=oe.k<0?1:en(N,N+2.6,oe.d),ae=$l(B/5.3,J/5.3,21)*.34+$l(B/1.7,J/1.7,22)*.11;if(oe.k>=0&&Q<1){let ce=S(oe.x,oe.z);j=tt(tt(ce,j,oe.k>=2?.12:.22),j,Q),oe.k===0&&(j-=.07*(1-en(.2,.9,oe.d)))}let he=Ue(B,J);if(he.d<5&&Q>0){let ce=S(he.x,he.z);j=tt(j,tt(Math.min(ce,j+.3)-.62,j,en(.7,3.8,he.d)),Q)}return j+ae*Q*Q},ge=(B,J)=>{J=(J%Pe+Pe)%Pe;let ne=J|0;return tt(B[ne],B[(ne+1)%Pe],J-ne)},De=new Float32Array(Pe);for(let B=0;B<Pe;B++)De[B]=Me(we[B],ve[B]);let _e=Te(De,1.3);return{X:f,Z:d,WX:c,WZ:u,KX:o,KY:l,N:Pe,px:we,pz:ve,py:_e,sol:ke,at:ge,h:Me,lisse:S,vite:T,pente:I,proche:H,ville:q,autour:$,dedans:Le,ote:pe,passe:w,F:te,BN:Z,lines:V,HALF:M,C:A,z0:b,far:null,ruisseaux:K,flot:Ue}}var Kl=Math.PI/180,Vs=i=>new je(i),Rm={ete:{matin:[[88,15],"#ffcf9e",3.3,"#b9cbe4",.66,"#b89a72",.26,"#f3dfc4","#6f9fd2",1,.92],jour:[[205,52],"#fff0dc",3.1,"#a9c6ee",.66,"#c2a67c",.24,"#cbdeee","#3f7fcb",.66,.64],soir:[[287,8],"#ffbc8c",3.5,"#a3add8",.58,"#a57b62",.26,"#ffd0a2","#6f8cc4",1.25,.92]},hiver:{matin:[[127,12],"#ffdcb8",2.3,"#b0c6e8",.58,"#c9d4e6",.36,"#f1e4d8","#7aa6d8",1.1,.74],jour:[[190,28],"#fff1e0",2.3,"#b0caee",.64,"#dbe4f0",.38,"#d8e5ef","#5a93d2",.9,.66],soir:[[236,6],"#ffb486",2.4,"#a2b0dc",.54,"#c0bcd4",.3,"#fccfb2","#728fc6",1.4,.8]}},rt={uSun:{value:new X(0,1,0)},uSunC:{value:new je},uSkyC:{value:new je},uGndC:{value:new je},uHor:{value:new je},uZen:{value:new je},uAir:{value:new Ke(1,1)},uTime:{value:0},uWind:{value:new X(.8,.6,1)},ex:1,uNeige:{value:0},uSoir:{value:0},uEye:{value:new X},uOm:{value:null},uOmS:{value:new Ke(1,1)}},Ot=`
uniform vec3 uSun,uSunC,uSkyC,uGndC,uHor,uZen,uEye;uniform vec2 uAir,uOmS;uniform sampler2D uOm;uniform float uTime,uNeige,uSoir;
vec3 lum(vec3 n,float sh,float ao){return uSunC*max(dot(n,uSun),0.)*sh+mix(uGndC,uSkyC,n.y*.5+.5)*ao;}
/* ombre port\xE9e des montagnes */
float om(vec3 w){return textureLod(uOm,w.xz/uOmS+.5,0.).r;}
/* brume : bleut\xE9e loin, dor\xE9e vers le soleil, plus dense dans la vall\xE9e */
vec3 air(vec3 c,vec3 r){float d=length(r);vec3 v=r/max(d,.01);float f=1.-exp(-pow(d*uAir.x/14500.,1.18));float s=pow(max(dot(v,uSun),0.),5.);vec3 k=mix(mix(uHor,uZen,.22),uHor*1.12,.35+.65*s);return mix(c,k,f*.96);}
vec3 tone(vec3 c){c*=uAir.y;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=clamp(mix(vec3(dot(c,vec3(.25,.6,.15))),c,1.13),0.,1.);return pow(c,vec3(1./2.2));}`;function jl(i,e){let[[t,n],s,r,a,o,l,c,u,f,d,p]=Rm[i][e],_=t*Kl,g=n*Kl;rt.uSun.value.set(Math.sin(_)*Math.cos(g),Math.sin(g),-Math.cos(_)*Math.cos(g)),rt.uSunC.value.copy(Vs(s)).multiplyScalar(r),rt.uSkyC.value.copy(Vs(a)).multiplyScalar(o),rt.uGndC.value.copy(Vs(l)).multiplyScalar(c),rt.uHor.value.copy(Vs(u)),rt.uZen.value.copy(Vs(f)),rt.uAir.value.set(d,p),rt.ex=p,rt.uNeige.value=i==="hiver"?1:0,rt.uSoir.value=e==="soir"?1:0}function Ql(i,e){let t=new mt({side:Ct,depthWrite:!1,depthTest:!0,uniforms:{...rt,Q:{value:e}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform sampler2D Q;${Ot}
float nu(vec2 p){p+=(texture2D(Q,p*.7+.2).rg-.5)*.03;return texture2D(Q,p).r*.46+texture2D(Q,p.yx*2.3+.3).r*.26+texture2D(Q,p*5.9+.6).r*.15+texture2D(Q,p.yx*14.3+.1).r*.085+texture2D(Q,p*37.).r*.045+(texture2D(Q,p*.37+.55).r-.5)*.30;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.),s=max(dot(v,uSun),0.);vec3 c=mix(uHor,uZen,1.-exp(-y*3.4));c=mix(c,uHor*1.05,exp(-y*14.)*.6);
c+=uSunC*(pow(s,900.)*4.+pow(s,60.)*.09+pow(s,7.)*.035);
if(v.y>.012){vec2 p=v.xz/(v.y+.10)*.085+uTime*vec2(.00055,.00028);float n=nu(p),k=smoothstep(.515,.62,n)*smoothstep(.015,.14,v.y),l=nu(p+normalize(uSun.xz)*.014);float e=clamp((n-l)*8.+.62-(n-.6)*1.6,0.,1.);vec3 q=mix(mix(uZen,uHor,.62)*.74,uHor*.52+uSunC*.20,e);q+=uSunC*pow(s,16.)*.16*(1.-k*.6);c=mix(c,q,k*.92);}
gl_FragColor=vec4(tone(c),1.);}`}),n=new ft(new ui(1,48,24),t);return n.frustumCulled=!1,n.renderOrder=5,i.add(n),n}function eh(i,e){let t=new dt,n=new Float32Array(e*4);for(let a=0;a<e;a++)n.set([Xe(a,1,1),Xe(a,2,1),Xe(a,3,1),Xe(a,4,1)],a*4);t.setAttribute("position",new Ze(new Float32Array(e*3),3)),t.setAttribute("a",new Ze(n,4));let s=new mt({transparent:!0,depthWrite:!1,uniforms:{...rt,uPix:{value:1}},vertexShader:`attribute vec4 a;uniform float uPix;varying float k;${Ot}
void main(){vec3 b=mix(vec3(26.,9.,26.),vec3(30.,14.,30.),uNeige);vec3 w=a.xyz*b;float t=uTime;w+=uNeige>.5?vec3(sin(t*.7+a.w*40.)*.6+t*.5,-t*(.9+a.w*.7),cos(t*.5+a.w*50.)*.6):vec3(sin(t*.3+a.w*40.)*1.3+t*.35,sin(t*.25+a.w*60.)*.6,cos(t*.21+a.w*50.)*1.3);
vec3 r=mod(w-uEye,b)-b*.5;r.y+=uNeige>.5?2.:1.2;vec4 q=viewMatrix*vec4(r+uEye,1.);float d=length(r);gl_Position=projectionMatrix*q;gl_PointSize=uPix*mix(.010+.012*a.w,.03+.035*a.w,uNeige)/max(-q.z,.3);k=smoothstep(.5,1.6,d)*smoothstep(b.x*.5,b.x*.3,d)*(uNeige>.5?.85:(.12+.5*uSoir)*om(uEye)+.75*om(uEye)*pow(max(dot(normalize(r),uSun),0.),3.));}`,fragmentShader:`varying float k;${Ot}void main(){float r=length(gl_PointCoord-.5)*2.;float a=(1.-smoothstep(.2,1.,r))*k;if(a<.02)discard;vec3 c=uNeige>.5?vec3(.9)*(uSkyC*1.3+uSunC*.25):uSunC*.30;gl_FragColor=vec4(tone(c),a*mix(.5,.8,uNeige));}`}),r=new Ms(t,s);return r.frustumCulled=!1,r.renderOrder=9,i.add(r),r}function th(i,e){let t=new xn;t.setAttribute("position",new Ze(new Float32Array([0,0,-.34,.1,0,.12,-.1,0,.12,.03,0,-.1,.62,0,.02,.07,0,.16,.62,0,.02,1.12,0,.2,.56,0,.2,-.03,0,-.1,-.07,0,.16,-.62,0,.02,-.62,0,.02,-.56,0,.2,-1.12,0,.2,0,0,.1,.11,0,.4,-.11,0,.4]),3)),t.instanceCount=e;let n=new Float32Array(e*4);for(let a=0;a<e;a++)n.set([Xe(a,4,1),Xe(a,4,2),Xe(a,4,3),Xe(a,4,4)],a*4);t.setAttribute("a",new Rt(n,4));let s=new mt({side:2,uniforms:{...rt,uC:{value:new X}},vertexShader:`attribute vec4 a;uniform vec3 uC;varying vec3 vW;${Ot}
void main(){float t=uTime*(.10+.07*a.x)*(a.w>.5?1.:-1.)+a.y*40.,R=22.+75.*a.x;vec3 c=uC+vec3((a.y-.5)*190.,26.+44.*a.z,(a.w-.5)*190.);vec3 o=c+vec3(cos(t)*R,sin(t*.7+a.z*9.)*5.,sin(t)*R);float s=a.w>.5?1.:-1.;vec2 d=vec2(-sin(t),cos(t))*s;float plane=smoothstep(-.2,.5,sin(uTime*.23+a.z*30.)),f=sin(uTime*(7.+3.*a.x)+a.y*20.)*(1.-plane);vec3 p=position*(.75+.55*a.x);float w=abs(position.x);p.y+=w*(.16+f*.75)*.8;p.xy=mat2(.93,.36*s,-.36*s,.93)*p.xy;vec3 q=vec3(-d.y*p.x-d.x*p.z,p.y,d.x*p.x-d.y*p.z);vW=o+q;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:`varying vec3 vW;${Ot}void main(){vec3 r=vW-cameraPosition;gl_FragColor=vec4(tone(air(vec3(.035,.03,.026)*(uSkyC*1.5+uSunC*.4),r)),1.);}`}),r=new ft(t,s);return r.frustumCulled=!1,i.add(r),{o:r,maj(a){let o=s.uniforms.uC.value;o.distanceTo(a)>260&&o.copy(a)}}}var ec=`uniform vec3 uWind;
/* balancement : lent pour l'arbre entier, vif pour les feuilles */
vec3 vent(vec3 p,vec3 o,float h,float k){float t=uTime,g=.55+.45*sin(t*.31+o.x*.013+o.z*.017);vec2 b=uWind.xy*uWind.z*g*(sin(t*1.1+o.x*.21+o.z*.13)*.5+.7)*h*h*.045;p.xz+=b*k;p+=k*vec3(sin(t*5.3+p.x*3.1+p.y*2.3),sin(t*4.1+p.z*2.9+p.x)*.6,cos(t*4.7+p.z*3.3+p.y*1.7))*.016*uWind.z*g;return p;}`;function nh(i){let e=document.createElement("canvas"),t=e.width=1100,n=e.height=832,s=e.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0,t,n);let r=s.getImageData(0,0,t,n).data;return(a,o,l)=>{let c=Ve((o/a.WX+.5)*t|0,0,t-1),u=Ve((l/a.WZ+.5)*n|0,0,n-1),f=(u*t+c)*4,d=r[f],p=r[f+1],_=r[f+2],g=(2*p-d-_)/(d+p+_+1),m=(d+p+_)/3;return{ex:g,L:m,bois:en(.05,.13,g)*en(108,74,m),brousse:en(.03,.12,g)}}}async function ih(i,e,t){let n=t.data,s=n.length,r=F=>t.tex(`feuille_${F}`),a=F=>t.tex(`ecorce_${F}`,!0),o=(F,W)=>new W(ts(F).buffer),l={lights:!0,uniforms:()=>({...yn.clone(be.lights),...rt})},c=[],u=t.low?26:t.small?38:58,f=t.low?14:26,d=new $t;e.add(d);let p=(F,W,V)=>{let z=o(F.p,Int16Array),H=o(F.q,Int8Array),Z=o(F.u,Int16Array),ee=F.n,te=new Float32Array(ee*3),le=new Float32Array(ee*4),me=new Float32Array(ee*2);for(let xe=0;xe<ee;xe++){for(let q=0;q<3;q++)te[xe*3+q]=z[xe*4+q]/32767*W,le[xe*4+q]=H[xe*4+q]/127;le[xe*4+3]=H[xe*4+3]/127,me[xe*2]=Z[xe*2]/2048*V[0],me[xe*2+1]=Z[xe*2+1]/2048*V[1]}let fe=new dt;return fe.setAttribute("position",new Ze(te,3)),fe.setAttribute("nm",new Ze(le,4)),fe.setAttribute("uv",new Ze(me,2)),fe.setIndex(new Ze(o(F.i,Uint16Array),1)),fe},_=(F,W)=>`${W?"":`#include <common>
`}attribute vec4 nm;varying vec2 v;varying vec4 vN;varying vec3 vW,vT;${W?"":`
#include <shadowmap_pars_vertex>
`}uniform float uTime;${ec}
void main(){vec3 o=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz,wo=(modelMatrix*vec4(o,1.)).xyz;float s=length(instanceMatrix[1].xyz);vec4 p=instanceMatrix*vec4(position,1.);p.xyz=o+vent(p.xyz-o,wo,max(position.y,0.)*sqrt(s),${F?"1.":".35"});vec4 worldPosition=modelMatrix*p;vW=worldPosition.xyz;vN=vec4(normalize(mat3(instanceMatrix)*nm.xyz),nm.w);v=uv;vT=instanceColor;
${W?"":`vec3 transformedNormal=normalMatrix*vN.xyz;
#include <shadowmap_vertex>
`}gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,g=F=>`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec2 v;varying vec4 vN;varying vec3 vW,vT;uniform sampler2D map;${Ot}
void main(){vec4 t=texture2D(map,v);${F?"float a=clamp((t.a-.45)/max(fwidth(t.a),.05)+.5,0.,1.);if(a<.35)discard;":"float a=1.;"}vec3 r=vW-cameraPosition,e=normalize(r),n=normalize(vN.xyz);vec3 k=t.rgb*${F?"vT*1.25":"mix(vec3(1.),vec3(.8),.3)"};float up=n.y;
if(uNeige>.5){float s=${F?"smoothstep(.05,.7,up*.6+vN.w*.35+(t.g-.12)*1.2)":"smoothstep(.35,.8,up)*.9"};k=mix(k*.8,vec3(.80,.86,.95),s);}
float sh=mix(.09,1.,getShadowMask())*om(vW);vec3 l=lum(n,sh,vN.w);${F?"float tr=pow(max(dot(e,uSun),0.),3.)*.9+.25*max(-dot(n,uSun),0.);l+=uSunC*tr*sh*vN.w*vec3(1.,1.15,.45)*(1.-uNeige*.8);":""}
gl_FragColor=vec4(tone(air(k*l,r)),1.);}`,m=(F,W)=>new mt({side:2,uniforms:{...rt,map:{value:F}},vertexShader:_(W,!0),fragmentShader:`#include <packing>
varying vec2 v;uniform sampler2D map;void main(){${W?"if(texture2D(map,v).a<.4)discard;":""}gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}`});for(let F of n)for(let W of[0,1]){let V=W?r(F.leaf):a(F.bark),z=p(W?F.feuilles:F.bois,F.ext,W?[1,1]:F.rep),H=new mt({lights:!0,side:W?2:0,uniforms:{...l.uniforms(),map:{value:V}},vertexShader:_(W),fragmentShader:g(W)}),Z=new Jn(z,H,f);Z.instanceColor=new Rt(new Float32Array(f*3),3),Z.customDepthMaterial=m(V,W),Z.castShadow=Z.receiveShadow=!0,Z.frustumCulled=!1,Z.count=0,Z.f=W,d.add(Z),c.push(Z)}let h=128,b=t.low?500:t.small?900:1500,v=new Map,x=new dt;x.setAttribute("position",new Ze(new Float32Array([-1,0,0,1,0,0,-1,1,0,1,1,0]),3)),x.setIndex([0,1,2,2,1,3]);let E=new mt({side:2,uniforms:{...rt,map:{value:null},uSize:{value:n.map(F=>F.size)},uN:{value:new ut(u,b,1,0)}},vertexShader:`attribute vec4 a,b;uniform float uSize[${s}];uniform vec4 uN;varying vec2 v,q;varying vec3 vW,vT,vR;varying float vA;uniform float uTime;${ec}
void main(){vec3 o=a.xyz+modelMatrix[3].xyz,d=o-cameraPosition;float D=length(d.xz);int k=int(b.w);float s=a.w*uSize[k];vR=normalize(vec3(d.z,0.,-d.x)+1e-5);s*=smoothstep(uN.x*.86,uN.x,D)*(1.-smoothstep(uN.y*.86,uN.y,D));vec3 p=o+vR*position.x*s*.5+vec3(0.,(position.y*1.015-.015)*s,0.);p=vent(p-o,o,position.y*sqrt(a.w),1.)+o;vW=p;float f=fract(a.x*7.3+a.z*3.1);v=vec2((position.x*(f>.5?.496:-.496)+.5+float((k*2+int(f*13.)%2)%4))/4.,1.-(1.-position.y*.996+float(k/2))/4.);q=vec2(position.x,position.y);vT=b.rgb;vA=min(D/400.,1.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);if(s<.02)gl_Position=vec4(2.);}`,fragmentShader:`varying vec2 v,q;varying vec3 vW,vT,vR;varying float vA;uniform sampler2D map;${Ot}void main(){vec4 t=texture2D(map,v);if(t.a<mix(.42,.30,vA))discard;vec3 r=vW-cameraPosition,e=normalize(r),n=normalize(vR*q.x*.95+vec3(0.,(q.y-.45)*1.3+.25,0.)-e*.75);vec3 l=lum(n,mix(.92,.80,vA)*om(vW),.72+.28*q.y);l+=uSunC*pow(max(dot(e,uSun),0.),3.)*.45*vec3(1.,1.1,.5)*(1.-uNeige*.8);vec3 k=t.rgb*(uNeige>.5?vec3(1.15):vT*2.05);gl_FragColor=vec4(tone(air(k*l,r)),1.);}`}),S=(F,W)=>{let V=F*h-i.WX/2,z=W*h-i.WZ/2,H=[],Z=Math.floor(h/5.5),ee=h/Z;for(let le=0;le<Z;le++)for(let me=0;me<Z;me++){let fe=F*64+me,xe=W*64+le,q=V+(me+Xe(fe,xe,1))*ee,$=z+(le+Xe(fe,xe,2))*ee;if(Math.abs(q)>i.WX/2-9||Math.abs($)>i.WZ/2-9)continue;let pe=t.veg(i,q,$),Le=i.ville(q,$),Se=Xe(fe,xe,3),Ee=Xe(fe,xe,4),Ge=Xe(fe,xe,5),O=Le>.2?.11+.1*pe.brousse:Math.max(pe.bois*.74,pe.brousse*.3,.035);if(Se>O)continue;let Pe=i.proche(q,$,9),we,ve;if(Le>.2){if(we=Ge<.13?4+(Ee*2|0):Ge<.62?2:Ge<.75?3:Ee>.5?0:6,ve=we===6?1.6+1.4*Ee:we<2?5+3*Ee:7+7*Ee,Pe.d<i.HALF[Math.max(Pe.k,0)]+(we===6?.9:1.5)||i.dedans(q,$,we===6?.8:2.6))continue}else{let ze=i.vite(q,$)+i.z0;if(Se<pe.bois*.74&&Ge<en(1900,2450,ze)*.8+.07?(we=4+(Ee*2|0),ve=7+11*Ee*Ee):Se<pe.bois*.74?(we=Ge>.93&&ze>1800?3:Ge>.86&&ze<1750?2:Ge>.45?0:1,ve=we===3?7+5*Ee:we===2?7+6*Ee:2.6+2.9*Ee):pe.brousse>.35?(we=Ge>.5?6:1,ve=1.2+1.5*Ee):(we=7,ve=.5+.75*Ee),Pe.k>=0&&Pe.d<i.HALF[Pe.k]+(ve<1.4?.55+ve*.5:.9+ve*.12)||i.dedans(q,$,2)||i.flot(q,$).d<1.6)continue}let Te=Ve(pe.L/105,.7,1.3),ke=.86+.28*Xe(fe,xe,7),Ie=Xe(fe,xe,8);H.push([q,i.h(q,$)-.06,$,ve,...we===7?[1.25*ke,1.1*ke,1.55*ke]:we>3&&we<6?[.95*ke,1*ke,.95*ke]:[(1.02+.45*Ie)*ke*Te,1.02*ke*Te,(.92-.2*Ie)*ke*Te],we,Xe(fe,xe,9)*6.28])}let te={P:H,x:V+h/2,z:z+h/2,used:0};if(H.length){H.sort(($,pe)=>Xe($[0]*9,$[2]*9,3)-Xe(pe[0]*9,pe[2]*9,3));let le=new Float32Array(H.length*4),me=new Float32Array(H.length*4),fe=1e9,xe=-1e9;H.forEach(($,pe)=>{le.set([$[0]-te.x,$[1],$[2]-te.z,$[3]],pe*4),me.set([$[4],$[5],$[6],$[7]],pe*4),fe=Math.min(fe,$[1]),xe=Math.max(xe,$[1]+$[3])});let q=new xn;q.index=x.index,q.setAttribute("position",x.attributes.position),q.setAttribute("a",new Rt(le,4)),q.setAttribute("b",new Rt(me,4)),q.instanceCount=H.length,q.boundingSphere=new kt(new X(0,(fe+xe)/2,0),Math.hypot(h*.72,(xe-fe)/2)),te.m=new ft(q,E),te.m.position.set(te.x,0,te.z),te.m.updateMatrixWorld(),te.m.matrixAutoUpdate=!1,e.add(te.m)}return te},T=0,I=null,y=new pt,M=new un,A=new X(0,1,0),k=new X,G=new X;return{meshes:c,RN:u,im:E,get n(){return d.children.reduce((F,W)=>F+(W.f?0:W.count),0)},saison(F,W){E.uniforms.map.value=W,c.forEach((V,z)=>{V.off=F&&V.f&&!n[z>>1].name.startsWith("sapin"),V.visible=!V.off})},maj(F,W,V,z=1){T++;let H=performance.now(),Z=b*z,ee=Math.max(0,Math.floor((F.x-Z+i.WX/2)/h)),te=Math.floor((F.x+Z+i.WX/2)/h),le=Math.max(0,Math.floor((F.z-Z+i.WZ/2)/h)),me=Math.floor((F.z+Z+i.WZ/2)/h),fe=[];for(let q=ee;q<=te;q++)for(let $=le;$<=me;$++){let pe=Math.hypot((q+.5)*h-i.WX/2-F.x,($+.5)*h-i.WZ/2-F.z);pe<Z+60&&fe.push([pe,q,$])}fe.sort((q,$)=>q[0]-$[0]);let xe=0;for(let[q,$,pe]of fe){let Le=$*1e3+pe,Se=v.get(Le);if(!Se){if(!V&&performance.now()-H>t.budget){xe++;continue}v.set(Le,Se=S($,pe))}if(Se.used=T,Se.d=q,Se.m){Se.m.visible=!0;let Ee=q<200?1:Ve(330/q,.22,1);Se.m.geometry.instanceCount=Math.ceil(Se.P.length*Ee)}}for(let[q,$]of v)$.used!==T&&($.m&&($.m.visible=!1),(T-$.used>900||v.size>700)&&($.m&&(e.remove($.m),$.m.geometry.dispose()),v.delete(q)));if(E.uniforms.uN.value.y=Z,!I||Math.hypot(I.x-F.x,I.z-F.z)>2.5||V){I={x:F.x,z:F.z};let q=Math.round(F.x/64)*64,$=Math.round(F.z/64)*64;d.position.set(q,0,$),d.updateMatrixWorld();let pe=[];for(let[Ee,Ge,O]of fe){if(Ee>u+95)break;let Pe=v.get(Ge*1e3+O);if(Pe)for(let we of Pe.P){let ve=Math.hypot(we[0]-F.x,we[2]-F.z);ve<u+3&&pe.push([ve,we])}}pe.sort((Ee,Ge)=>Ee[0]-Ge[0]);let Le=new Array(s).fill(0),Se=u;for(let[Ee,Ge]of pe){let O=Ge[7];if(Le[O]>=f){Se=Math.min(Se,Ee);continue}let Pe=Le[O]++;y.compose(k.set(Ge[0]-q,Ge[1],Ge[2]-$),M.setFromAxisAngle(A,Ge[8]),G.set(Ge[3],Ge[3],Ge[3]));for(let we of[0,1]){let ve=c[O*2+we];ve.setMatrixAt(Pe,y),ve.instanceColor.setXYZ(Pe,Ge[4],Ge[5],Ge[6])}}c.forEach((Ee,Ge)=>{Ee.count=Le[Ge>>1],Ee.instanceMatrix.needsUpdate=Ee.instanceColor.needsUpdate=!0,Ee.visible=!Ee.off&&Ee.count>0}),E.uniforms.uN.value.x=Se}return xe}}}function sh(i,e,t){let r=new Float32Array(32768),a=new dn(r,128,128,Us,Qt);a.minFilter=a.magFilter=Ut;let o={value:a},l={value:new X},c=1e9,u=0,f=document.createElement("canvas");f.width=512,f.height=256;let d=f.getContext("2d"),p=1,_=()=>Xe(p++,5,9);for(let[E,S,T,I,y]of[[0,92,70,246,.3],[256,120,60,200,.05]]){let M=[];for(let A=0;A<S;A++){let k=_()-.5;M.push([E+128+k*214,(T+(I-T)*_()*_())*(1-2.2*k*k),(_()-.5)*60+k*70,_()])}M.sort((A,k)=>k[1]-A[1]);for(let[A,k,G,F]of M){let W=1.1+1.5*_(),V=105+130*F,z=d.createLinearGradient(0,256,0,256-k);z.addColorStop(0,`rgb(${V*.42|0},${V*.42|0},${V*.42|0})`),z.addColorStop(1,`rgb(${V|0},${V|0},${V|0})`),d.fillStyle=z;let H=Ve(A+G,E+6,E+250),Z=256-k,ee=A+G*.25,te=256-k*.6;if(d.beginPath(),d.moveTo(A-W,256),d.quadraticCurveTo(ee-W*.8,te,H,Z),d.quadraticCurveTo(ee+W*.8,te,A+W,256),d.fill(),_()<y){d.fillStyle=`rgb(${V|0},${V|0},${V|0})`;for(let le=0;le<9;le++)d.beginPath(),d.ellipse(H-G*.05*le+(le%2?3:-3),Z+le*5,2.6,5,G/200,0,7),d.fill()}}}{let E=d.getImageData(0,0,512,256),S=E.data;for(let y=0;y<S.length;y+=4)S[y+3]||(S[y]=S[y+1]=S[y+2]=120);let T=new Uint8Array(S.buffer.slice(0)),I=new dn(T,512,256);I.flipY=!1,I.generateMipmaps=!0,I.minFilter=Nt,I.magFilter=Tt,I.anisotropy=4,I.needsUpdate=!0,t.blade=I}let g=new dt,m=[],h=[],b=[];for(let E=0;E<3;E++){let S=E*Math.PI/3,T=Math.cos(S)*.5,I=Math.sin(S)*.5,y=m.length/3;m.push(-T,0,-I,T,0,I,-T,1,-I,T,1,I),h.push(0,1,1,1,0,0,1,0),b.push(y,y+1,y+2,y+2,y+1,y+3)}g.setAttribute("position",new Ze(new Float32Array(m),3)),g.setAttribute("uv",new Ze(new Float32Array(h),2)),g.setIndex(b);let v=(E,S,T,I)=>{let y=Math.ceil(E*2/S),M=new xn;M.index=g.index,M.setAttribute("position",g.attributes.position),M.setAttribute("uv",g.attributes.uv),M.instanceCount=y*y;let A=new mt({side:2,lights:!0,uniforms:{...yn.clone(be.lights),...rt,map:{value:t.blade},uH:o,uO:l,Q:{value:t.Q},Ph:{value:null},C0:{value:t.E.L[0].t},k0:t.E.L[0].u,uB:t.uB,uG:{value:new ut(y,S,E,I)},uC:{value:new Ke},uSz:{value:T},uD:{value:1}},vertexShader:`#include <common>
#include <shadowmap_pars_vertex>
uniform sampler2D uH,Q,Ph,C0;uniform vec3 uO,k0;uniform vec4 uG,uB;uniform vec2 uC;uniform float uSz,uD;varying vec2 v;varying vec3 vK,vW;varying float vY;${Ot}${ec}
float hh(ivec2 p){p&=1023;return fract(sin(float(p.x)*12.9898+float(p.y)*78.233)*43758.5453);}
float H(vec2 p){vec2 q=clamp((p-uO.xy)*${(128/128).toFixed(1)}-.5,vec2(0.),vec2(126.));ivec2 i=ivec2(q);vec2 f=q-vec2(i);return mix(mix(texelFetch(uH,i,0).r,texelFetch(uH,i+ivec2(1,0),0).r,f.x),mix(texelFetch(uH,i+ivec2(0,1),0).r,texelFetch(uH,i+ivec2(1,1),0).r,f.x),f.y);}
void main(){gl_Position=vec4(2.);int n=int(uG.x);ivec2 c=ivec2(gl_InstanceID%n,gl_InstanceID/n)-n/2+ivec2(uC);float a=hh(c),b=hh(c+ivec2(311,97)),e=hh(c+ivec2(29,571));vec2 p=(vec2(c)+vec2(a,b))*uG.y,d=p-cameraPosition.xz;float D=length(d);
if(D>uG.z||D<uG.w*.7)return;
vec3 M=textureLod(C0,(p-k0.xy)*k0.z+.5,0.).rgb;float m=max(M.r*1.15,max(M.g,M.b)*2.);if(m>.62)return;
vec2 w=p/uB.xy+.5;w.y+=uB.z*w.y*(1.-w.y);vec3 ph=textureLod(Ph,w,0.).rgb,g8=pow(ph,vec3(.4545));float ex=(2.*g8.g-g8.r-g8.b)/(g8.r+g8.g+g8.b+.01),L=dot(ph,vec3(.3333)),cl=textureLod(Q,p/19.,0.).r,cm=textureLod(Q,p/67.,0.).g,green=smoothstep(.05,.15,ex+(cl-.5)*.1);
float dens=smoothstep(.30,.62,cl*.55+cm*.35+.12+green*.12);dens=mix(dens,dens*.34,uNeige);float ur=smoothstep(.12,.5,texelFetch(uH,ivec2(clamp(p-uO.xy,vec2(0.),vec2(127.))),0).g);dens*=1.-uNeige*ur*.9;if(hh(c+ivec2(83,7))>dens*uD)return;
float y0=H(p),sl=length(vec2(H(p+vec2(1.,0.))-H(p-vec2(1.,0.)),H(p+vec2(0.,1.))-H(p-vec2(0.,1.))))*.5;
float s=uSz*(.55+.75*e)*(1.-smoothstep(.28,.62,m))*(1.-smoothstep(uG.z*.62,uG.z*.98,D))*smoothstep(uG.w*.7,uG.w+.01,D)*(1.-smoothstep(.75,1.1,sl))*mix(1.,.30+.25*step(.9,e),ur);green=max(green,ur*(.75+.25*cl));if(s<.03)return;
vec3 q=position;q.xz*=s*(.95+.5*b);q.y*=s*(.8+.5*a);float ca=cos(a*6.28),sa=sin(a*6.28);q.xz=mat2(ca,-sa,sa,ca)*q.xz;
float t=uTime;vec2 wi=uWind.xy*uWind.z*(.25+.9*textureLod(Q,p/37.-t*vec2(.05,.035),0.).r)*(1.+.35*sin(t*3.1+a*9.+p.x));q.xz+=wi*position.y*position.y*.38*s;
vec3 P=vec3(p.x,y0-.03,p.y)+q;vW=P;v=vec2(uv.x*.5+(green>.55?.5:0.),uv.y);vY=position.y;
vec3 dry=mix(vec3(.265,.185,.082),vec3(.43,.325,.165),b)*(.70+L*1.2)*mix(.72,1.2,cm),lush=mix(vec3(.125,.195,.045),vec3(.25,.30,.095),b);vK=mix(dry,lush,clamp(green*.9+(a-.5)*.3,0.,1.));if(uNeige>.5)vK=mix(vec3(.30,.22,.13),vec3(.44,.35,.23),b);
vec4 worldPosition=vec4(P,1.);vec3 transformedNormal=normalMatrix*vec3(0.,1.,0.);
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,fragmentShader:`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec2 v;varying vec3 vK,vW;varying float vY;uniform sampler2D map;${Ot}
void main(){vec4 t=texture2D(map,v);if(t.a<.42)discard;vec3 r=vW-cameraPosition,e=normalize(r);float sh=mix(.24,1.,getShadowMask())*om(vW);vec3 l=lum(normalize(vec3(uSun.x*.35,1.,uSun.z*.35)),sh,.35+.65*vY);l+=uSunC*sh*(.10+pow(max(dot(e,uSun),0.),3.)*.9)*vY;gl_FragColor=vec4(tone(air(vK*(.18+t.r*1.25)*mix(.55,1.1,vY)*l,r)),1.);}`}),k=new ft(M,A);return k.frustumCulled=!1,k.receiveShadow=!0,e.add(k),{M:k,m:A,step:S}},x=t.low?[v(13,.5,.42,0)]:t.small?[v(15,.29,.34,0),v(44,1.05,.52,13)]:[v(22,.25,.33,0),v(70,.85,.5,19)];return{L:x,maj(E,S,T){let I=E.x+S*18,y=E.z+T*18;if(Math.hypot(I-c,y-u)>20){c=I,u=y;let M=Math.round(I-128/2),A=Math.round(y-128/2),k=128/128,G=new Float32Array(16384*2),F=x.x0!==void 0;for(let W=0;W<128;W++)for(let V=0;V<128;V++){let z=V+M-x.x0,H=W+A-x.z0,Z=(W*128+V)*2,ee=(H*128+z)*2,te=F&&z>=0&&H>=0&&z<128&&H<128;G[Z]=te?r[ee]:i.h(M+(V+.5)*k,A+(W+.5)*k),G[Z+1]=te?r[ee+1]:i.ville(M+(V+.5)*k,A+(W+.5)*k)}r.set(G),x.x0=M,x.z0=A,a.needsUpdate=!0,l.value.set(M,A,0)}for(let M of x)M.m.uniforms.uC.value.set(Math.floor(E.x/M.step),Math.floor(E.z/M.step))}}}function rh(i,e,t){let n=t.low?60:220,s=[0,1,2].map(u=>{let f=new Ts(1,3),d=f.attributes.position;for(let p=0;p<d.count;p++){let _=d.getX(p),g=d.getY(p),m=d.getZ(p),h=1;for(let b=0;b<9;b++){let v=Xe(b,u,1)*6.28,x=Xe(b,u,2)*2-1,E=Math.sqrt(1-x*x),S=_*Math.cos(v)*E+g*x+m*Math.sin(v)*E,T=.62+.3*Xe(b,u,3);S*h>T&&(h=T/S)}d.setXYZ(p,_*h*1.2,g*h*.75,m*h)}return f.computeVertexNormals(),f}),r=new mt({lights:!0,uniforms:{...yn.clone(be.lights),...rt,Lc:{value:t.sols.c},Ln:{value:t.sols.n}},vertexShader:`#include <common>
#include <shadowmap_pars_vertex>
varying vec3 vW,vN,vL;void main(){vec4 worldPosition=modelMatrix*instanceMatrix*vec4(position,1.);vW=worldPosition.xyz;vN=normalize(mat3(instanceMatrix)*normal);vL=position*length(instanceMatrix[0].xyz)+instanceMatrix[3].xyz*.37;vec3 transformedNormal=normalMatrix*vN;
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,fragmentShader:`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec3 vW,vN,vL;uniform sampler2DArray Lc,Ln;${Ot}
void main(){vec3 r=vW-cameraPosition,n=normalize(vN),w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;vec3 p=vL*.7;vec3 k=texture(Lc,vec3(p.zy,3.)).rgb*w.x+texture(Lc,vec3(p.xz,3.)).rgb*w.y+texture(Lc,vec3(p.xy,3.)).rgb*w.z;vec2 q=(texture(Ln,vec3(p.zy,3.)).xy*w.x+texture(Ln,vec3(p.xz,3.)).xy*w.y+texture(Ln,vec3(p.xy,3.)).xy*w.z)*2.-1.;n=normalize(n+vec3(q.x,0.,q.y)*.8);if(uNeige>.5)k=mix(k,vec3(.80,.86,.95),smoothstep(.45,.75,n.y));gl_FragColor=vec4(tone(air(k*lum(n,getShadowMask()*om(vW),.85),r)),1.);}`}),a=s.map(u=>{let f=new Jn(u,r,n);return f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,f.count=0,e.add(f),f}),o=null,l=new bt,c=t.low?40:95;return{maj(u){if(o&&Math.hypot(o.x-u.x,o.z-u.z)<14)return;o={x:u.x,z:u.z};let f=[0,0,0],d=3.4,p=Math.round(u.x/64)*64,_=Math.round(u.z/64)*64;for(let g of a)g.position.set(p,0,_),g.updateMatrixWorld();for(let g=Math.floor((u.x-c)/d);g<=(u.x+c)/d;g++)for(let m=Math.floor((u.z-c)/d);m<=(u.z+c)/d;m++){let h=Xe(g,m,31);if(h>.1)continue;let b=(g+Xe(g,m,32))*d,v=(m+Xe(g,m,33))*d;if(Math.hypot(b-u.x,v-u.z)>c)continue;let E=i.pente(b,v);if(i.ville(b,v)>.15||h>.012+en(.35,.9,E)*.09)continue;let T=Xe(g,m,34)*3|0,I=.1+.62*Xe(g,m,35)**3*(1+E),y=i.proche(b,v,9);y.k>=0&&y.d<i.HALF[y.k]+I*1.2+.1||f[T]>=n||(l.position.set(b-p,i.h(b,v)+I*.12,v-_),l.rotation.set(Xe(g,m,36)*.7,Xe(g,m,37)*6.28,Xe(g,m,38)*.7),l.scale.setScalar(I),l.updateMatrix(),a[T].setMatrixAt(f[T]++,l.matrix))}a.forEach((g,m)=>{g.count=f[m],g.instanceMatrix.needsUpdate=!0})}}}var ah={vs:`#include <common>
#include <shadowmap_pars_vertex>`,fs:`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`},tc=(i,e,t,n)=>new mt({lights:!0,...i,uniforms:{...yn.clone(be.lights),...rt,...e},vertexShader:ah.vs+t,fragmentShader:ah.fs+`
`+Ot+n});function oh(i,e,t){let n=[],s=[],r=[],a=(g,m,...h)=>{let b=n.length/3;for(let v of h)n.push(...v),s.push(...g,m);for(let v=1;v<h.length-1;v++)r.push(b,b+v,b+v+1)};a([0,0,1],0,[-1,0,1],[1,0,1],[1,1,1],[-1,1,1]),a([0,0,-1],0,[1,0,-1],[-1,0,-1],[-1,1,-1],[1,1,-1]),a([1,0,0],0,[1,0,1],[1,0,-1],[1,1,-1],[1,2,0],[1,1,1]),a([-1,0,0],0,[-1,0,-1],[-1,0,1],[-1,1,1],[-1,2,0],[-1,1,-1]),a([0,1,1],1,[-1,1,1],[1,1,1],[1,2,0],[-1,2,0]),a([0,1,-1],1,[1,1,-1],[-1,1,-1],[-1,2,0],[1,2,0]);let o=new dt;o.setAttribute("position",new Ze(new Float32Array(n),3)),o.setAttribute("nm",new Ze(new Float32Array(s),4)),o.setIndex(r);let l=g=>`
attribute vec4 nm,a,b;attribute float c;varying vec3 vW,vN;varying vec4 vF;flat varying vec3 vD;flat varying float vR;
void main(){float ca=cos(b.x),sa=sin(b.x),pig=c>=0.?1.:0.;vec3 p=position;float y=p.y<.5?-b.z:p.y<1.5?b.y:b.y+b.w,R=nm.w;vec2 hs=a.zw*.5;float swp=hs.x<hs.y?1.:0.;if(swp>.5)hs=hs.yx;vec2 q=p.xz*hs;
if(R>.5&&pig>.5){q+=p.xz*vec2(.35,.45);if(p.y<1.5)y-=.45*b.w/max(hs.y,1.)+.02;y+=.12;}
vec3 n=nm.xyz;if(R>.5)n=pig>.5?normalize(vec3(0.,hs.y,n.z*b.w)):vec3(0.,1.,0.);
if(swp>.5){q=vec2(q.y,-q.x);n=vec3(n.z,n.y,-n.x);}
vec3 w=vec3(a.x+ca*q.x-sa*q.y,0.,a.y+sa*q.x+ca*q.y);vN=vec3(ca*n.x-sa*n.z,n.y,sa*n.x+ca*n.z);w.y=y+BASE(c);
float along=abs(nm.z)>.5&&R<.5?p.x*hs.x:abs(nm.x)>.5?p.z*hs.y:p.x*hs.x;vF=vec4(along,R>.5?p.z*length(vec2(hs.y,b.w)):y,R,abs(nm.x)>.5?hs.y:hs.x);vD=vec3(b.y,abs(c),pig);vR=fract(abs(c)*91.7);
vec4 worldPosition=modelMatrix*vec4(w,1.);vW=worldPosition.xyz;
${g?"":`vec3 transformedNormal=normalMatrix*vN;
#include <shadowmap_vertex>
`}gl_Position=projectionMatrix*viewMatrix*worldPosition;}`.replace("BASE(c)","d").replace("attribute float c;","attribute float c,d;"),c=tc({side:0},{Q:{value:t.Q}},l(!1),`
varying vec3 vW,vN;varying vec4 vF;flat varying vec3 vD;flat varying float vR;uniform sampler2D Q;
float h1(float x){return fract(sin(x*127.1)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){vec3 r=vW-cameraPosition;float d=length(r);vec3 n=normalize(vN),e=r/d;float id=vD.y,sh=getShadowMask()*om(vW),fine=1.-smoothstep(60.,260.,d);vec3 k;float gl=0.,lit=0.,ao=1.;float tall=smoothstep(13.,20.,vD.x);
if(vF.z>.5){float t=h1(id*3.7);k=t<.3?vec3(.10,.095,.09):t<.55?vec3(.17,.13,.10):t<.8?vec3(.20,.19,.18):vec3(.13,.075,.05);if(vD.z<.5)k=mix(vec3(.42,.41,.39),vec3(.20,.19,.18),step(.5,t));
else{vec2 s=vec2(vF.x/.33,vF.y/.17);float ro=floor(s.y);s.x+=mod(ro,2.)*.5+h1(ro)*.2;float br=h2(vec2(floor(s.x),ro));float ed=smoothstep(0.,.16,fract(s.y))*mix(1.,smoothstep(0.,.07,fract(s.x)),.6);k*=mix(1.,(.68+.6*br)*(.55+.45*ed),fine);}
k*=.85+.3*texture2D(Q,vW.xz/23.).r;if(uNeige>.5){float s=smoothstep(.12,.42,texture2D(Q,vW.xz/9.).r+n.y*.35-.30);k=mix(k,vec3(.82,.87,.95),s);}}
else{float t=vR;k=t<.20?vec3(.27,.105,.075):t<.34?vec3(.36,.20,.135):t<.42?vec3(.42,.34,.25):t<.60?vec3(.60,.56,.48):t<.74?vec3(.37,.40,.36):t<.90?vec3(.68,.66,.61):vec3(.22,.28,.32);if(tall>.5)k=t<.4?vec3(.48,.44,.38):t<.7?vec3(.34,.20,.15):vec3(.30,.34,.38);
float x=vF.x+vF.w,y=vF.y,W=vF.w*2.;if(t<.42){vec2 b=vec2(x/.21,y/.075);float ro=floor(b.y);b.x+=mod(ro,2.)*.5;float j=min(smoothstep(0.,.12,fract(b.x)),smoothstep(0.,.18,fract(b.y)));k*=mix(1.,mix(1.35,.78+.4*h2(vec2(floor(b.x),ro)),j),fine*(1.-smoothstep(14.,38.,d)));}
else if(tall<.5)k*=mix(1.,.80+.2*smoothstep(0.,.2,fract(y/.18)),fine*(1.-smoothstep(24.,70.,d)));
float nx=max(1.,floor(W/mix(2.9,2.4,tall))),st=mix(2.9,3.4,tall),fx=fract(x/W*nx),cx=W/nx,ry=y/st,fy=fract(ry);float fl=floor(ry),ix=floor(x/W*nx);float ww=mix(.62,.86,tall),wh=mix(.72,.98,tall);if(tall>.5&&t>.7){ww=cx*.5-.05;wh=1.45;}
vec2 q=vec2((fx-.5)*cx,(fy-.53)*st);float has=step(-.5,fl)*step((fl+.92)*st,vD.x+.6)*step(h2(vec2(ix+id*17.,fl+.3)),mix(.80,1.,tall));float door=step(fl,.5)*step(abs(ix-floor(nx*.5)),.1)*(1.-tall);
if(door>.5){ww=.50;q.y=y-1.05;wh=1.05;has=1.;}float s=max(abs(q.x)-ww,abs(q.y)-wh),aa=max(fwidth(s),.004);float win=(1.-smoothstep(-aa,aa,s))*has,fr=(1.-smoothstep(-aa,aa,s-.10))*has*(1.-win);k=mix(k,vec3(.74,.73,.70),fr*(1.-tall*.6));
float cro=smoothstep(.03-aa,.03+aa,min(abs(q.x),abs(q.y+.05)));vec3 gc=vec3(.035,.045,.055);if(door>.5)gc=mix(vec3(.20,.06,.04),vec3(.08,.12,.16),h1(id*9.1));else gl=win*mix(1.,cro,1.-tall);k=mix(k,mix(vec3(.72),gc,door>.5?1.:mix(1.,cro,1.-tall)),win);
lit=gl*uSoir*step(.42,h2(vec2(ix*3.1+id*7.,fl*5.3+1.)));ao=mix(.62,1.,smoothstep(-.2,1.6,y))*mix(1.,.72,smoothstep(.75,0.,vD.x-y)*(1.-tall)*step(y,vD.x));if(y<.35)k=mix(k,vec3(.30,.29,.27),.85);else if(vD.z>.5){float co=min(x,W-x),tr=max(1.-smoothstep(.13,.15,co),smoothstep(vD.x-.24,vD.x-.22,y)*(1.-smoothstep(vD.x-.02,vD.x,y)));k=mix(k,vec3(.72,.71,.68),tr*(1.-win));}else k=mix(k,k*1.25+.05,smoothstep(vD.x-.5,vD.x-.45,y));if(uNeige>.5&&y<.5)k=mix(k,vec3(.8,.85,.93),smoothstep(.5,.2,y+texture2D(Q,vW.xz/3.).r*.3));}
vec3 c=k*lum(n,sh,ao);if(gl>.01){vec3 f=reflect(e,n);float fre=.10+.75*pow(1.-max(dot(-e,n),0.),4.);vec3 s=mix(uHor,uZen,smoothstep(0.,.6,f.y))*(f.y<-.02?.35:1.);c=mix(c,s,gl*fre)+uSunC*pow(max(dot(f,uSun),0.),260.)*gl*3.*sh;}
c+=lit*vec3(1.9,1.05,.42)*.75;gl_FragColor=vec4(tone(air(c,r)),1.);}`),u=new mt({side:2,vertexShader:l(!0),fragmentShader:`#include <packing>
void main(){gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}`}),f=512,d=new Map,p=i.F;for(let g=0;g<i.BN;g++){if(i.ote.has(g*7))continue;let m=Math.floor((p[g*7]+i.WX/2)/f)*100+Math.floor((p[g*7+1]+i.WZ/2)/f),h=d.get(m);h||d.set(m,h=[]),h.push(g)}let _=[];for(let g of d.values()){let m=0,h=0;for(let k of g)m+=p[k*7],h+=p[k*7+1];m=Math.round(m/g.length),h=Math.round(h/g.length);let b=g.length,v=new Float32Array(b*4),x=new Float32Array(b*4),E=new Float32Array(b),S=new Float32Array(b),T=0,I=1e9,y=-1e9;g.forEach((k,G)=>{let F=k*7,W=p[F+2],V=p[F+3],z=Math.max(p[F+5],2.8),H=Math.cos(p[F+4]),Z=Math.sin(p[F+4]),ee=1e9,te=-1e9;for(let[xe,q]of[[0,0],[1,1],[1,-1],[-1,1],[-1,-1]]){let $=i.vite(p[F]+(H*xe*W-Z*q*V)/2,p[F+1]+(Z*xe*W+H*q*V)/2);ee=Math.min(ee,$),te=Math.max(te,$)}let le=tt(ee,te,.55),me=z<8.6&&W*V<430,fe=me?Ve(Math.min(W,V)*.5*.62,.5,4.2):0;v.set([p[F]-m,p[F+1]-h,W,V],G*4),x.set([p[F+4],z,le-ee+.6,fe],G*4),E[G]=(me?1:-1)*(.001+p[F+6]),S[G]=le,T=Math.max(T,Math.hypot(p[F]-m,p[F+1]-h)+W*.6),I=Math.min(I,ee),y=Math.max(y,le+z+fe)});let M=new xn;M.index=o.index,M.setAttribute("position",o.attributes.position),M.setAttribute("nm",o.attributes.nm),M.setAttribute("a",new Rt(v,4)),M.setAttribute("b",new Rt(x,4)),M.setAttribute("c",new Rt(E,1)),M.setAttribute("d",new Rt(S,1)),M.instanceCount=b,M.boundingSphere=new kt(new X(0,(I+y)/2,0),Math.hypot(T,(y-I)/2)+2);let A=new ft(M,c);A.position.set(m,0,h),A.updateMatrixWorld(),A.matrixAutoUpdate=!1,A.receiveShadow=!0,A.customDepthMaterial=u,e.add(A),_.push({M:A,x:m,z:h,r:T})}return{m:c,maj(g,m){for(let h of _){let b=Math.hypot(h.x-g.x,h.z-g.z)-h.r;h.M.visible=b<m,h.M.castShadow=b<140}}}}function ch(i,e,t){let n=tc({side:2,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4},{Q:{value:t.Q}},`
attribute float f;varying float vF;varying vec2 v;varying vec3 vW;void main(){v=uv;vF=f;vec4 worldPosition=modelMatrix*vec4(position,1.);vW=worldPosition.xyz;vec3 transformedNormal=normalMatrix*vec3(0.,1.,0.);
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,`
varying float vF;varying vec2 v;varying vec3 vW;uniform sampler2D Q;void main(){vec3 r=vW-cameraPosition,e=normalize(r);float t=uTime;vec2 p=vec2(v.x*.55,v.y*.28);vec4 a=texture2D(Q,p*.35+vec2(0.,t*.16)),b=texture2D(Q,p*.9+vec2(.3,t*.31));vec3 n=normalize(vec3((a.b-.5)*.8+(b.b-.5)*.6,1.,(a.a-.5)*.8+(b.a-.5)*.6));float ed=1.-abs(v.x),sh=getShadowMask()*om(vW),foam=smoothstep(.72,.95,b.g*.55+a.r*.5+(1.-ed)*.12);
vec3 f=reflect(e,n);float fr=.03+.55*pow(1.-max(dot(-e,n),0.),4.);vec4 g=texture2D(Q,vW.xz/1.7);vec3 k=mix(vec3(.040,.050,.036),vec3(.105,.100,.070),g.g*(1.-ed*.6))*lum(n,sh,.9);k=mix(k,mix(uHor,uZen,.6)*.55,fr)+uSunC*pow(max(dot(f,uSun),0.),160.)*1.6*sh;k=mix(k,vec3(.8)*lum(n,sh,1.),foam*.75);if(uNeige>.5)k=mix(k,vec3(.75,.82,.92)*lum(vec3(0.,1.,0.),sh,1.),smoothstep(.45,.05,ed+a.r*.3-.15));
gl_FragColor=vec4(tone(air(k,r)),smoothstep(0.,.30,ed+(g.r-.5)*.5)*.95*vF);}`),s=new Map,r=256;for(let l of i.ruisseaux){let c=0;for(let u=1;u<l.length;u++){let[f,d]=l[u-1],[p,_]=l[u],g=Math.hypot(p-f,_-d);if(g<.5)continue;let m=Math.ceil(g/2.5);for(let h=0;h<m;h++){let b=tt(f,p,h/m),v=tt(d,_,h/m),x=Math.floor(b/r)*1e3+Math.floor(v/r),E=s.get(x);E||s.set(x,E=[]),E.push([b,v,tt(f,p,(h+1)/m),tt(d,_,(h+1)/m),c,c+g/m]),c+=g/m}}}let a=new Map,o=1;return{m:n,proche(l,c){let u=99,f=Math.floor(l/r),d=Math.floor(c/r);for(let p=f-1;p<=f+1;p++)for(let _=d-1;_<=d+1;_++)for(let g of s.get(p*1e3+_)||[])u=Math.min(u,Math.hypot(g[0]-l,g[1]-c));return u},maj(l){let c=Math.floor(l.x/r),u=Math.floor(l.z/r);for(let f of a.values())f.visible=!1;for(let f=c-o;f<=c+o;f++)for(let d=u-o;d<=u+o;d++){let p=f*1e3+d,_=s.get(p);if(!_)continue;let g=a.get(p);if(!g){let m=[],h=[],b=[],v=[];for(let[E,S,T,I,y,M]of _){let A=T-E,k=I-S,G=Math.hypot(A,k),F=-k/G,W=A/G,V=m.length/3;for(let[z,H,Z]of[[E,S,y],[T,I,M]]){let ee=.75+.4*Xe(Math.round(Z),3,3),te=i.lisse(z,H)-.36,le=i.proche(z,H,9),me=le.k<0?1:en(i.HALF[le.k]+.2,i.HALF[le.k]+2.4,le.d);for(let fe of[-1,1])m.push(z+F*fe*ee,te,H+W*fe*ee),h.push(fe,Z),v.push(me)}b.push(V,V+1,V+2,V+2,V+1,V+3)}let x=new dt;x.setAttribute("position",new Ze(new Float32Array(m),3)),x.setAttribute("uv",new Ze(new Float32Array(h),2)),x.setAttribute("f",new Ze(new Float32Array(v),1)),x.setIndex(b),x.computeBoundingSphere(),g=new ft(x,n),g.receiveShadow=!0,g.renderOrder=2,e.add(g),a.set(p,g)}g.visible=!0}}}}function lh(i,e,t){let n=[[2.27,.58,.62],[2.24,.7,.76],[2.08,.79,.84],[1.6,.88,.885],[1.02,.97,.9],[.62,1.22,.9],[.22,1.41,.9],[-.25,1.465,.9],[-.85,1.45,.9],[-1.25,1.38,.9],[-1.72,1.12,.89],[-1.95,1.04,.87],[-2.2,.96,.82],[-2.27,.74,.74],[-2.28,.55,.62]],s=[],r=[],a=7,o=([v,x,E])=>{let S=Math.min(x-.02,.93),T=Math.max(0,(x-.95)/.5),I=tt(E*.93,.66,T);return[[v,.25,E*.9],[v,.42,E*.985],[v,Math.min(S,.66),E],[v,S,E*.975],[v,tt(x-.008,x-.09,T),tt(E*.8,I,T)],[v,x-.004,tt(E*.5,I-.17,T)],[v,x+.012,0]]};for(let v of[1,-1]){let x=s.length/3;for(let S of[[...n[0].slice(0,1),null],...n,null]){let T=S&&S[1]===null?o(n[0]).map(I=>[I[0]+.02,I[1]*.9+.04,0]):S?o(S):o(n[n.length-1]).map(I=>[I[0]-.02,I[1]*.9+.04,0]);for(let I of T)s.push(I[0],I[1],I[2]*v)}let E=n.length+2;for(let S=0;S<E-1;S++)for(let T=0;T<a-1;T++){let I=x+S*a+T,y=I+a;v>0?r.push(I,I+1,y,y,I+1,y+1):r.push(I,y,I+1,y,y+1,I+1)}}let l=new dt;l.setAttribute("position",new Ze(new Float32Array(s),3)),l.setIndex(r),l.computeVertexNormals();let c=l.attributes.normal.array,u=[];for(let v=0;v<s.length/3;v++){let x=c[v*3+1],E=c[v*3+2];v%a===a-1&&(E=0),u.push(c[v*3],x,E,0)}for(let v of[1,-1])for(let x of[-1.36,1.42]){let E=s.length/3;s.push(x,.32,.87*v),u.push(0,0,v,1);for(let S=0;S<=18;S++){let T=S/18*6.2832;s.push(x+Math.cos(T)*.32,.32+Math.sin(T)*.32,.87*v),u.push(0,0,v,1),S&&r.push(E,E+S,E+S+1)}}let f=new dt;f.setAttribute("position",new Ze(new Float32Array(s),3)),f.setAttribute("nm",new Ze(new Float32Array(u),4)),f.setIndex(r);let d=tc({side:2},{},`
attribute vec4 nm;varying vec3 vW,vN,vC,vP;varying float vT;void main(){vec4 worldPosition=modelMatrix*instanceMatrix*vec4(position,1.);vW=worldPosition.xyz;vN=normalize(mat3(instanceMatrix)*nm.xyz);vT=nm.w;vP=position;vC=instanceColor;vec3 transformedNormal=normalMatrix*vN;
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,`
varying vec3 vW,vN,vC,vP;varying float vT;
#define B(a,b,x) (smoothstep(a-.012,a+.012,x)*(1.-smoothstep(b-.012,b+.012,x)))
void main(){vec3 r=vW-cameraPosition,e=normalize(r),n=normalize(vN);if(dot(n,e)>.25)n=-n;float sh=getShadowMask()*om(vW),ao=mix(.45,1.,smoothstep(.2,.7,vP.y)),gl=0.,az=abs(vP.z);vec3 k=vC,em=vec3(0.);
if(vT>.5){vec2 q=vP.xy-vec2(vP.x>0.?1.42:-1.36,.32);float d=length(q),a=atan(q.y,q.x);k=d>.215?vec3(.018):mix(vec3(.05),vec3(.42),smoothstep(-.2,.3,cos(a*5.))*step(.05,d)+step(d,.06));ao=.7;}
else{float ha=mix(.955,1.40,clamp(min((1.02-vP.x)/.80,(vP.x+1.95)/.72),0.,1.)),pare=step(.95,vP.y)*(1.-smoothstep(.60,.64,az-.12*(1.45-vP.y)*2.))*(B(.27,.98,vP.x)+B(-1.88,-1.24,vP.x)),lat=smoothstep(.62,.66,az)*smoothstep(.945,.965,vP.y)*(1.-smoothstep(ha-.075,ha-.05,vP.y))*(B(-.36,.72,vP.x)+B(-1.48,-.44,vP.x));gl=clamp(max(pare,lat),0.,1.);
float jo=(1.-gl)*smoothstep(.75,.8,az)*step(vP.y,.95)*step(.36,vP.y);float po=1.-min(min(abs(vP.x-.80),abs(vP.x+.40)),abs(vP.x+1.30))/.012;k*=1.-.75*clamp(po,0.,1.)*jo;k=mix(k,vec3(.012),(1.-smoothstep(.37,.39,min(length(vP.xy-vec2(1.42,.32)),length(vP.xy-vec2(-1.36,.32)))))*step(.6,az));k=mix(k,vec3(.03),step(vP.y,.37));
float ph=step(2.02,vP.x)*B(.56,.72,vP.y)*smoothstep(.42,.46,az),fe=step(vP.x,-2.12)*B(.70,.83,vP.y)*smoothstep(.55,.58,az),ca=step(2.10,vP.x)*B(.40,.62,vP.y)*(1.-smoothstep(.40,.44,az));k=mix(k,vec3(.75),ph);k=mix(k,vec3(.30,.008,.008),fe);k=mix(k,vec3(.02),ca);
k=mix(k,vec3(.018,.022,.026),gl);if(uNeige>.5)k=mix(k,vec3(.85,.9,.96),smoothstep(.55,.8,n.y)*step(.6,vP.y)*(1.-gl*.4));}
vec3 f=reflect(e,n),c=k*lum(n,sh,ao);if(vT<.5){float fr=.04+.65*pow(1.-max(dot(-e,n),0.),4.);vec3 s=mix(uHor,uZen,smoothstep(0.,.7,f.y));s=mix(vec3(.10,.10,.09)*uSkyC*2.,s,smoothstep(-.05,.10,f.y));c=mix(c,s,min(gl*.18+fr,.9)*ao)+uSunC*pow(max(dot(f,uSun),0.),220.)*1.2*sh;}gl_FragColor=vec4(tone(air(c,r)),1.);}`),p=90,_=new Jn(f,d,p),g=new bt;_.instanceColor=new Rt(new Float32Array(p*3),3),_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,_.count=0,e.add(_);let m=[[.6,.61,.62],[.03,.03,.035],[.75,.75,.74],[.16,.17,.19],[.28,.02,.02],[.03,.07,.2],[.33,.33,.33],[.1,.13,.1]],h=null,b=i.lines.filter(v=>v.k===2);return{maj(v){if(h&&Math.hypot(h.x-v.x,h.z-v.z)<25)return;h={x:v.x,z:v.z};let x=Math.round(v.x/64)*64,E=Math.round(v.z/64)*64;_.position.set(x,0,E),_.updateMatrixWorld();let S=0,T=170;b.forEach((I,y)=>{let M=0;for(let A=1;A<I.p.length&&S<p;A++){let[k,G]=I.p[A-1],[F,W]=I.p[A],V=Math.hypot(F-k,W-G);if(Math.min(k,F)<v.x+T&&Math.max(k,F)>v.x-T&&Math.min(G,W)<v.z+T&&Math.max(G,W)>v.z-T)for(let z=7;z<V-7&&S<p;z+=6.4)for(let H of[-1,1]){let Z=tt(k,F,z/V),ee=tt(G,W,z/V),te=Xe(Math.round(Z*3),Math.round(ee*3),H+60);if(te>.17||Math.hypot(Z-v.x,ee-v.z)>T||i.ville(Z,ee)<.35)continue;let le=(F-k)/V,me=(W-G)/V,fe=Z-me*H*3.3,xe=ee+le*H*3.3;if(i.passe(fe,xe,2.1)||i.passe(fe+le*1.7,xe+me*1.7,1.9)||i.passe(fe-le*1.7,xe-me*1.7,1.9)||i.dedans(fe,xe,1))continue;let q=i.proche(fe,xe,5,(Se,Ee)=>Ee<0&&Se>=2);if(q.k===3&&q.d<7)continue;let $=i.h(fe-le*1.4,xe-me*1.4),pe=i.h(fe+le*1.4,xe+me*1.4);g.position.set(fe-x,($+pe)/2+.02,xe-E),g.rotation.set(0,0,0),g.rotation.order="YXZ",g.rotation.y=-Math.atan2(me*H,le*H),g.rotation.z=Math.atan2((pe-$)*H,2.8),g.scale.set(1+te*53%1*.06,1+te*31%1*.16,1),g.updateMatrix(),_.setMatrixAt(S,g.matrix);let Le=m[(te*997|0)%8];_.instanceColor.setXYZ(S++,...Le)}M+=V}}),_.count=S,_.instanceMatrix.needsUpdate=_.instanceColor.needsUpdate=!0}}}function hh(){let e=new Float32Array(65536),t=new Float32Array(256*256),n=new Uint8Array(256*256*4);for(let a=0,o=8,l=.5;a<5;a++,o*=2,l*=.55)for(let c=0,u=0;c<256;c++){let f=c*o/256,d=f|0,p=f-d,_=p*p*(3-2*p);for(let g=0;g<256;g++,u++){let m=g*o/256,h=m|0,b=m-h,v=b*b*(3-2*b),x=(E,S)=>Xe(E%o,S%o,a);e[u]+=l*((x(h,d)*(1-v)+x(h+1,d)*v)*(1-_)+(x(h,d+1)*(1-v)+x(h+1,d+1)*v)*_)}}for(let[a,o,l]of[[15,12,1],[37,20,.75]])for(let c=0,u=0;c<256;c++)for(let f=0;f<256;f++,u++){let d=f*a/256,p=c*a/256,_=d|0,g=p|0,m=0;for(let h=-1;h<2;h++)for(let b=-1;b<2;b++){let v=(_+b+a)%a,x=(g+h+a)%a,E=Xe(v,x,o+2);E<.38||(m=Math.max(m,1-Math.hypot(_+b+Xe(v,x,o)-d,g+h+Xe(v,x,o+1)-p)/(.35+.75*E)-(e[u]-.56)*.9))}t[u]=Math.max(t[u],Ve(m*1.35*l,0,1))}for(let a=0;a<256*256;a++)t[a]=Ve(t[a]*.72+(e[a]-.56)*1.3+.22,0,1);let s=(a,o)=>{let l=(o+256)%256*256+(a+256)%256;return e[l]*1.7+t[l]*.55};for(let a=0,o=0;a<256;a++)for(let l=0;l<256;l++,o++)n.set([Ve((e[o]-.56)*1.7+.5,0,1)*255,t[o]*255,Ve(.5+(s(l-1,a)-s(l+1,a))*1.6,0,1)*255,Ve(.5+(s(l,a-1)-s(l,a+1))*1.6,0,1)*255],o*4);let r=new dn(n,256,256);return r.wrapS=r.wrapT=Pn,r.minFilter=Nt,r.magFilter=Tt,r.generateMipmaps=!0,r.needsUpdate=!0,r}function uh(i,e){let n=[[136,0],[1100,0]].map(([a])=>{let o=document.createElement("canvas");o.width=o.height=1024;let l=new bs(o);return l.flipY=!1,l.generateMipmaps=!0,l.minFilter=Nt,l.anisotropy=e.low?2:6,l.colorSpace=Xt,{s:a,k:o,g:o.getContext("2d",{alpha:!1}),t:l,u:{value:new X(1e9,0,1/a)}}}),s=i.lines.map(a=>{let o=[1e9,1e9,-1e9,-1e9];for(let[c,u]of a.p)o[0]=Math.min(o[0],c),o[1]=Math.min(o[1],u),o[2]=Math.max(o[2],c),o[3]=Math.max(o[3],u);let l=a.k<2?a.p.map(([c,u],f)=>{if(!f)return!1;let[d,p]=a.p[f-1];return i.proche((c+d)/2,(u+p)/2,3.2,(_,g)=>g>=0).k>=0}):null;return{...a,b:o,hide:l}}),r=(a,o,l)=>{let{g:c,s:u}=a,f=1024/u;o=Math.round(o*f)/f,l=Math.round(l*f)/f;let d=o-u/2,p=l-u/2,_=b=>Math.max(b*f,1.1),g=(b,v,x,E=1)=>{c.strokeStyle=x,c.globalAlpha=E,c.lineWidth=_(v),c.beginPath();for(let S of s)!b.includes(S.k)||S.b[0]>d+u+9||S.b[2]<d-9||S.b[1]>p+u+9||S.b[3]<p-9||S.p.forEach(([T,I],y)=>y&&!(S.hide&&S.hide[y])?c.lineTo((T-d)*f,(I-p)*f):c.moveTo((T-d)*f,(I-p)*f));c.stroke()};c.globalCompositeOperation="source-over",c.globalAlpha=1,c.fillStyle="#000",c.fillRect(0,0,1024,1024),c.lineCap=c.lineJoin="round";let m=s.filter(b=>b.k>=2&&b.b[0]<d+u+9&&b.b[2]>d-9&&b.b[1]<p+u+9&&b.b[3]>p-9),h=(b,v,x,E)=>{c.strokeStyle=E,c.lineWidth=_(x),c.beginPath();for(let S of m)if(S.k===b){S.u=S.u||S.p.map(([T,I])=>i.ville(T,I)>.22?1:0);for(let T=1;T<S.p.length;T++)Math.max(S.u[T],S.u[T-1])===v&&(c.moveTo((S.p[T-1][0]-d)*f,(S.p[T-1][1]-p)*f),c.lineTo((S.p[T][0]-d)*f,(S.p[T][1]-p)*f))}c.stroke()};h(3,0,15.5,"#900"),h(2,0,7.6,"#900"),h(3,1,17.4,"#00f"),h(2,1,11.4,"#00f"),h(3,0,13.2,"#0f0"),h(2,0,6,"#0f0"),h(3,1,13.2,"#0f0"),h(2,1,8.4,"#0f0"),c.globalCompositeOperation="lighten",g([0],2.6,"#f00",.35),g([0],1.5,"#f00",.7),g([0],.9,"#f00");for(let b of s)if(!(b.k!==1||b.b[0]>d+u+9||b.b[2]<d-9||b.b[1]>p+u+9||b.b[3]<p-9))for(let v=1;v<b.p.length;v++){if(b.hide[v])continue;let[x,E]=b.p[v-1],[S,T]=b.p[v];c.globalAlpha=1,c.strokeStyle=i.ville((x+S)/2,(E+T)/2)>.3?"#00f":"#f00",c.lineWidth=_(1.7),c.beginPath(),c.moveTo((x-d)*f,(E-p)*f),c.lineTo((S-d)*f,(T-p)*f),c.stroke()}for(let[b,v]of[[2.1,.3],[1.25,.7],[.75,1]]){c.globalAlpha=v;for(let[x,E]of[["#f00",0],["#00f",1]]){c.strokeStyle=x,c.lineWidth=_(E?1.8:b),c.beginPath();let S=!1;for(let T=0;T<=i.N;T++){let I=T%i.N,y=i.px[I],M=i.pz[I],A=y>d-6&&y<d+u+6&&M>p-6&&M<p+u+6&&i.sol[I]<2&&(i.sol[I]===1&&i.ville(y,M)>.3?1:0)===E;A&&(S?c.lineTo((y-d)*f,(M-p)*f):c.moveTo((y-d)*f,(M-p)*f)),S=A}c.stroke()}}f>3&&(c.globalAlpha=.95,c.setLineDash([3*f,9*f]),g([3],.16,"#fff",.95),c.setLineDash([])),c.globalAlpha=1,a.t.needsUpdate=!0,a.u.value.set(o,l,1/u),a.x=o,a.z=l};return{L:n,maj(a,o,l,c){n.forEach((u,f)=>{let d=f?0:26,p=a+l*d,_=o+c*d;(u.x===void 0||Math.hypot(p-u.x,_-u.z)>u.s*(f?.16:.13))&&r(u,p,_)})}}}var Cm=`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`,Im=`#include <common>
#include <shadowmap_pars_vertex>`;function dh(i,e){return new mt({lights:!0,side:Kt,uniforms:{...yn.clone(be.lights),...rt,Q:{value:e.Q},Ph:{value:null},Dt:{value:null},Lc:{value:e.sols.c},Ln:{value:e.sols.n},C0:{value:e.E.L[0].t},C1:{value:e.E.L[1].t},k0:e.E.L[0].u,k1:e.E.L[1].u,uB:{value:new ut(i.WX,i.WZ,e.merc,0)},uMoy:{value:e.sols.moy}},vertexShader:`${Im}
attribute float urb;varying vec3 vW,vN;varying vec2 vL;varying float vU;uniform vec4 uB;
void main(){vec3 transformed=position,objectNormal=normal;vec3 transformedNormal=normalMatrix*objectNormal;vec4 worldPosition=modelMatrix*vec4(transformed,1.);vW=worldPosition.xyz;vL=position.xz;vN=normal;vU=urb;gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);
#include <shadowmap_vertex>
}`,fragmentShader:`precision highp sampler2DArray;
${Cm}
${Ot}
varying vec3 vW,vN;varying vec2 vL;varying float vU;uniform sampler2D Q,Ph,Dt,C0,C1;uniform sampler2DArray Lc,Ln;uniform vec3 k0,k1;uniform vec4 uB;uniform vec3 uMoy[8];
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
float ur=smoothstep(.12,.5,vU),gr=smoothstep(.06,.15,ex+(t-.42)*.15+(b.r-.5)*.07),rk=smoothstep(.72,1.08,st+(a.r-.5)*.7)*(1.-gr*.75)*(1.-ur),sn=smoothstep(.26,.48,Lg-(t-.4)*.26+(b.r-.5)*.14+.10*(1.-smoothstep(.08,.30,st))+ur*.25);
/* emprises, bords rong\xE9s par le bruit */
vec3 M=vec3(0.);if(r<700.){float i0=ins(k0),i1=ins(k1);if(i1>0.&&i0<1.)M=texture2D(C1,(m-k1.xy)*k1.z+.5).rgb*i1;if(i0>0.)M=mix(M,texture2D(C0,(m-k0.xy)*k0.z+.5).rgb,i0);}
vec2 m3=vec2(.29*m.x+.957*m.y,.957*m.x-.29*m.y);float nf=G(mr,2.9).r*.42+G(m3,.97).r*.33+G(mr.yx,.37).r*.25,tr=smoothstep(.26,.74,M.r+(nf-.5)*.85+(G(m3,9.).r-.5)*.4*step(.02,M.r)),bi=smoothstep(.45,.55,M.g),be=smoothstep(.45,.55,M.b)*(1.-bi),mk=min(min(M.r,M.g),M.b);
/* teinte de fond : la photo, plus contrast\xE9e */
vec3 dry=ph*mix(.76,1.10,1.-t*.9),lush=mix(ph,vec3(.075,.12,.028)*(.6+L*5.),.45)*mix(.6,1.35,t),base;
if(uNeige<.5){base=mix(dry,lush,gr);vec3 lawn=mix(vec3(.085,.135,.034),vec3(.15,.16,.06),b.r);base=mix(base,lawn*mix(.75,1.2,t),ur);}else{vec3 br=mix(ph,vec3(.10,.075,.055),.4)*mix(.6,1.2,t);base=mix(br,vec3(.80,.86,.95),sn);}
base=mix(base,vec3(.30,.23,.17)*(.5+L*3.),rk*(uNeige>.5?.6:.85));
/* versants : buissons bas et touffes, vus de loin */
float sb=smoothstep(.55,.80,G(m3,31.).g)*.6+smoothstep(.60,.85,G(mr,13.).g)*.55;sb*=(1.-ur)*(1.-rk)*(1.-smoothstep(500.,2600.,r));base=mix(base,uNeige>.5?vec3(.16,.13,.10):mix(vec3(.17,.155,.075),vec3(.07,.10,.035),gr),clamp(sb,0.,1.)*(uNeige>.5?.35:.42)*smoothstep(12.,60.,r));base*=mix(1.,.60+.42*G(m3,7.3).r+.52*G(mr,3.7).g,(1.-smoothstep(250.,1300.,r))*mix(1.,.35,max(uNeige,ur)));
float h=dt*2.;vec3 far=base*mix(1.,h,.62);vec3 K=far;Nn=n;float ao=1.,fine=1.-smoothstep(34.,150.,r);
if(fine>0.){float f2=smoothstep(3.,16.,r)*.62;int l=uNeige>.5?(sn>.5?4:1):(ur>.5?7:gr>.5?2:1);float per=l==4?4.:l==2?3.:2.;vec4 c;vec3 q;couche(l,per,dx,dy,f2,c,q);vec3 k=N(c.rgb,uMoy[l])*base;float hz=c.a;
if(rk>.05){vec4 c2;vec3 q2;couche(3,4.,dx,dy,f2,c2,q2);float w=smoothstep(-.12,.12,rk-.5+(c2.a-hz)*.35);k=mix(k,N(c2.rgb,uMoy[3])*mix(base,vec3(.25,.19,.14),.5),w);q=mix(q,q2,w);}
float s1=max(max(tr,bi),be);if(s1>.02){int lt=bi>.5?5:be>.5?6:0;vec4 c2;vec3 q2;couche(lt,lt==6?3.:2.,dx,dy,f2*.8,c2,q2);vec3 k2=c2.rgb;if(lt==0){k2=mix(k2,k2/uMoy[0]*mix(uMoy[0],ph*1.25,.45),.7);k2*=mix(1.,.80,smoothstep(.75,1.,M.r));
if(uNeige>.5){vec4 c3;vec3 q3;couche(4,2.,dx,dy,f2,c3,q3);float tas=smoothstep(.25,.75,nf+M.r*.25-.12);k2=mix(c3.rgb*vec3(.84,.88,.93),k2*.6,tas*.30);q2=mix(q3*vec3(1.2,1.2,1.),q2,tas*.25);}}
else if(uNeige>.5)k2=mix(k2*.75,vec3(.72,.77,.85),smoothstep(.45,.62,nf+a.r*.3-.12)*.75);if(mk>.5&&bi>.5)k2=mix(k2,vec3(.62),.8);float w=lt==0?smoothstep(-.20,.20,s1-.5+(c2.a-hz)*.45):smoothstep(-.10,.10,s1-.5);k=mix(k,k2,w);q=mix(q,q2,w);}
q.xy*=fine;Nn=normalize(vec3(n.x+q.x*.9*n.y,n.y,n.z+q.y*.9*n.y));ao=mix(1.,.72+.4*c.a,fine);K=mix(far,k*mix(1.,h,.35),fine);}
else{float s1=max(tr,max(bi,be));vec3 k2=bi>.5?uMoy[5]:be>.5?uMoy[6]:mix(uMoy[0],ph*1.3,.5);if(uNeige>.5)k2=mix(k2,vec3(.55,.60,.68),.6);K=mix(K,k2,s1*.9);Nn=normalize(vec3(n.x+(a.b-.5)*.5+(e.b-.5)*.35,n.y,n.z+(a.a-.5)*.5+(e.a-.5)*.35));}
float sh=getShadowMask()*om(vW);float gz=pow(1.-max(dot(-rel/r,Nn),0.),4.);vec3 c=K*lum(Nn,sh,ao);if(uNeige>.5)c+=uSunC*sh*pow(max(dot(reflect(rel/r,Nn),uSun),0.),30.)*.10*sn+step(.985,G(m,.37).r*G(mr,.31).g*2.4)*uSunC*.10*sh*sn*fine;
else c+=K*uSunC*sh*.35*pow(max(dot(rel/r,uSun),0.),4.)*(1.-max(tr,max(bi,be)))*(1.-rk);/* herbe \xE0 contre-jour */
gl_FragColor=vec4(tone(air(c,rel)),1.);}`})}function fh(i,e,t,n){let s=n.low?20:32,r=24,a=8,o=new $t,l=new Map,c=[];t.add(o);{let h=s+3,b=(v,x)=>(x+1)*h+v+1;for(let v=-1;v<=s;v++)for(let x=-1;x<=s;x++)c.push(b(x,v),b(x,v+1),b(x+1,v),b(x+1,v),b(x,v+1),b(x+1,v+1))}let u=new Ze(new Uint16Array(c),1),f=-Math.ceil(i.WX/2/3072)*3072,d=-Math.ceil(i.WZ/2/3072)*3072,p=(h,b,v)=>{let x=v/s,E=s+3,S=v<=96,T=new Float32Array(E*E*3),I=new Float32Array(E*E*3),y=new Float32Array(E*E),M=new Float32Array((E+2)*(E+2)),A=1e9,k=-1e9;for(let V=-2;V<=s+2;V++)for(let z=-2;z<=s+2;z++){let H=M[(V+2)*(E+2)+z+2]=v>400?i.vite(h+z*x,b+V*x):i.h(h+z*x,b+V*x,S);A=Math.min(A,H),k=Math.max(k,H)}let G=(V,z)=>M[(z+2)*(E+2)+V+2];for(let V=-1,z=0;V<=s+1;V++)for(let H=-1;H<=s+1;H++,z++){let Z=Ve(H,0,s),ee=Ve(V,0,s),te=H<0||V<0||H>s||V>s,le=G(Z,ee)-A-(te?x*.9+.3:0),me=G(Z-1,ee)-G(Z+1,ee),fe=G(Z,ee-1)-G(Z,ee+1),xe=Math.hypot(me,2*x,fe);T.set([Z*x,le,ee*x],z*3),I.set([me/xe,2*x/xe,fe/xe],z*3),y[z]=v>800?0:i.ville(h+Z*x,b+ee*x)}let F=new dt;F.setAttribute("position",new Ze(T,3)),F.setAttribute("normal",new Ze(I,3)),F.setAttribute("urb",new Ze(y,1)),F.setIndex(u),F.boundingSphere=new kt(new X(v/2,(k-A)/2,v/2),Math.hypot(v/2,(k-A)/2,v/2)+2);let W=new ft(F,e);return W.position.set(h,A,b),W.receiveShadow=!0,W.castShadow=!1,W.updateMatrixWorld(),W.matrixAutoUpdate=!1,W.visible=!1,o.add(W),{m:W,s:v,y:(A+k)/2,used:0}},_=0,g=0,m=(h,b,v,x,E)=>{let S=v+","+h+","+b,T=l.get(S);if(!T){if(!x&&performance.now()-E>n.budget)return g++,null;l.set(S,T=p(h,b,v))}return T.used=_,T};return{G:o,get todo(){return g},maj(h,b){_++,g=0;let v=performance.now(),x=[],E=n.low?1.5:1.9,S=(T,I,y)=>{if(T>i.WX/2||I>i.WZ/2||T+y<-i.WX/2||I+y<-i.WZ/2)return!0;let M=Math.max(T-h.x,0,h.x-T-y),A=Math.max(I-h.z,0,h.z-I-y),k=Math.hypot(M,A);if(y>r&&k<y*E){let F=y/2,W=[[T,I],[T+F,I],[T,I+F],[T+F,I+F]],V=x.length,z=!0;for(let[Z,ee]of W.sort((te,le)=>Math.hypot(te[0]+F/2-h.x,te[1]+F/2-h.z)-Math.hypot(le[0]+F/2-h.x,le[1]+F/2-h.z)))z=S(Z,ee,F)&&z;if(z)return!0;x.length=V;let H=m(T,I,y,!0,v);return x.push(H),!0}let G=m(T,I,y,b,v);return G?(x.push(G),!0):!1};for(let T=f;T<i.WX/2;T+=3072)for(let I=d;I<i.WZ/2;I+=3072)S(T,I,3072);for(let T of l.values())T.m.visible=!1;for(let T of x)T.m.visible=!0;if(l.size>900)for(let[T,I]of[...l].sort((y,M)=>y[1].used-M[1].used).slice(0,250))I.used<_-5&&(o.remove(I.m),I.m.geometry.dispose(),l.delete(T));return x.length}}}function ph(i,e,t){let{xs:n,zs:s,us:r,vs:a,HF:o,keep:l}=i.far,c=n.length,u=c*s.length,f=new Float32Array(u*3),d=new Float32Array(u*2),p=[];for(let h=0,b=0;h<s.length;h++)for(let v=0;v<c;v++,b++)f.set([n[v],o[b],s[h]],b*3),d.set([r[v],a[h]],b*2);for(let h=0;h<s.length-1;h++)for(let b=0;b<c-1;b++)if(l(b,h)){let v=h*c+b;p.push(v,v+c,v+1,v+1,v+c,v+c+1)}let _=new dt;_.setAttribute("position",new Ze(f,3)),_.setAttribute("uv",new Ze(d,2)),_.setIndex(p),_.computeVertexNormals();let g=new mt({side:Kt,uniforms:{...rt,map:{value:null}},vertexShader:"varying vec2 v;varying vec3 w,n;void main(){v=uv;w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;varying vec3 w,n;uniform sampler2D map;${Ot}void main(){vec3 r=w-cameraPosition,k=texture2D(map,v,smoothstep(4000.,12000.,length(r))*1.4).rgb;gl_FragColor=vec4(tone(air(k*lum(normalize(n),1.,1.)*.95,r)),1.);}`}),m=new ft(_,g);return m.frustumCulled=!1,e.add(m),g}function nc(){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;let e;try{e=new i}catch{return null}let t=e.createGain(),n=e.createDynamicsCompressor();t.gain.value=0,t.connect(n),n.connect(e.destination);let s=e.sampleRate,r=Math.random,a=(z,H,Z=1)=>{let ee=e.createBuffer(Z,s*z|0,s);for(let te=0;te<Z;te++)H(ee.getChannelData(te),te);return ee},o=a(3,z=>{for(let H=0;H<z.length;H++)z[H]=r()*2-1}),l=a(7,z=>{let H=0,Z=0,ee=0;for(let me=0;me<z.length;me++){let fe=r()*2-1;H=.997*H+fe*.03,Z=.97*Z+fe*.1,ee=.8*ee+fe*.2,z[me]=(H*2.4+Z*.7+ee*.25)*.6}let te=s*.4|0,le=z.length;for(let me=0;me<te;me++){let fe=me/te;z[le-te+me]=z[le-te+me]*(1-fe)+z[me]*fe}},2),c=e.createConvolver();c.buffer=a(1.8,z=>{for(let H=0;H<z.length;H++){let Z=H/z.length;z[H]=(r()*2-1)*Math.pow(1-Z,3.5)*(H<s*.03?0:1)}},2);let u=e.createGain();u.gain.value=.22,c.connect(u),u.connect(t);let f=(z,H,Z,ee)=>{let te=e.createBufferSource(),le=e.createBiquadFilter(),me=e.createGain();te.buffer=z,te.loop=!0,te.loopEnd=z.duration-(z===l?.4:0),le.type=H,le.frequency.value=Z,le.Q.value=ee,me.gain.value=0;let fe=e.createBiquadFilter();return fe.type="highpass",fe.frequency.value=95,te.connect(le),le.connect(fe),fe.connect(me),me.connect(t),te.start(0,r()*2),{f:le.frequency,g:me.gain,s:te}},d=f(l,"lowpass",420,.4),p=f(o,"bandpass",3800,.5),_=f(o,"bandpass",1500,.45),g=f(l,"bandpass",420,.6),m=f(l,"lowpass",150,.3),h=e.createOscillator(),b=e.createOscillator(),v=e.createGain(),x=e.createGain(),E=e.createOscillator(),S=e.createGain();h.frequency.value=4350,b.type="square",b.frequency.value=27,v.gain.value=.5,E.frequency.value=.9,S.gain.value=.35,x.gain.value=0;let T=e.createGain();T.gain.value=.4,E.connect(S),S.connect(T.gain),b.connect(v),h.connect(T),v.connect(T.gain),T.connect(x),x.connect(t),h.start(),b.start(),E.start();let I=(z,H,Z,ee,te,le="sine",me=0)=>{let fe=e.createOscillator(),xe=e.createGain();fe.type=le,fe.frequency.setValueAtTime(H,z),fe.frequency.exponentialRampToValueAtTime(Math.max(20,Z),z+ee),xe.gain.setValueAtTime(0,z),xe.gain.linearRampToValueAtTime(te,z+.004),xe.gain.exponentialRampToValueAtTime(1e-4,z+ee),fe.connect(xe);let q=xe;if(me&&e.createStereoPanner){let $=e.createStereoPanner();$.pan.value=me,xe.connect($),q=$}return q.connect(t),fe.start(z),fe.stop(z+ee+.02),q},y=(z,H,Z,ee,te,le,me=0,fe="bandpass")=>{let xe=e.createBufferSource(),q=e.createBiquadFilter(),$=e.createGain();xe.buffer=o,q.type=fe,q.frequency.value=H,q.Q.value=Z,$.gain.setValueAtTime(0,z),$.gain.linearRampToValueAtTime(le,z+ee),$.gain.exponentialRampToValueAtTime(1e-4,z+ee+te),xe.connect(q),q.connect($);let pe=$;if(e.createStereoPanner){let Le=e.createStereoPanner();Le.pan.value=me,$.connect(Le),pe=Le}pe.connect(t),xe.start(z,r()*2.5),xe.stop(z+ee+te+.02)},M=(z,H,Z)=>{let ee=e.currentTime+.005,te=H*.16;if(Z*=.8+r()*.35,z==="neige"){I(ee,95,48,.09,.16*Z);for(let le=0;le<7;le++)y(ee+le*.013+r()*.01,1500+r()*1900,2.2,.004,.03+r()*.03,.15*Z*(1-le*.09),te)}else if(z==="dur")I(ee,150,62,.07,.24*Z),y(ee,2300+r()*500,.8,.002,.035,.1*Z,te),y(ee+.055,3400,.9,.006,.04,.035*Z,te);else{I(ee,118,50,.085,.25*Z),y(ee,950+r()*500,.7,.003,.07,.16*Z,te);for(let le=0;le<5;le++)y(ee+.012+r()*.1,2600+r()*3800,3,.001,.012+r()*.02,.1*Z*r(),te)}},A=(z,H)=>{let Z=e.currentTime+.01;y(Z,H?1750:1050,.9,.1,H?.2:.3,.055*z),y(Z,H?3600:2300,.8,.1,H?.16:.24,.02*z)},k=()=>{let z=e.currentTime+.05,H=r()*1.6-.8,Z=.016+r()*.045,ee=r()*3|0,te=[];if(ee===0){let le=3300+r()*900;for(let me=0;me<2+(r()*3|0);me++)te.push(I(z+me*.28,le*(me?.82:1),le*(me?.8:.97),.22,Z,"sine",H))}else if(ee===1){let le=2600+r()*1200,me=7+(r()*9|0);for(let fe=0;fe<me;fe++)te.push(I(z+fe*.075,le*(1.25+.1*(fe%2)),le,.055,Z*.8,"triangle",H))}else for(let le=0;le<4+(r()*5|0);le++){let me=2100+r()*2300;te.push(I(z+le*(.13+r()*.03),me,me*(.7+r()*.7),.11,Z,"sine",H))}for(let le of te)le.connect(c)},G=()=>{let z=e.currentTime+.05,H=r()*1.2-.6;I(z,2900,1750,.95,.02,"sawtooth",H).connect(c)},F=!1,W=3,V=(z,H,Z=.6)=>z.setTargetAtTime(H,e.currentTime,Z);return{c:e,sortie:n,get on(){return F},actif(z){F=z,z&&e.resume(),V(t.gain,z?.9:0,.25),z||setTimeout(()=>{!F&&e.state==="running"&&e.suspend()},900)},pas(...z){F&&e.state==="running"&&M(...z)},respire(...z){F&&e.state==="running"&&A(...z)},fermer(){F=!1;try{e.close()}catch{}},maj(z,H){if(!F||e.state!=="running")return;let Z=.5+.5*Math.sin(z.t*.37)*Math.sin(z.t*.13+1)+.12*Math.sin(z.t*1.3),ee=Ve(.25+.6*z.vent*Z+z.v/30,0,1);V(d.g,.01+.085*ee*ee*(z.hiver?1.2:1)),V(d.f,300+900*ee),V(p.g,z.hiver?.001:.002+.014*ee*ee*(1-z.ville));let te=Ve(1-z.eau/60,0,1)**2;V(_.g,.03*te),V(g.g,.12*te),V(m.g,.01+.11*z.ville),V(x.gain,z.soir&&!z.hiver?.01*(1-z.ville*.6):0,1.5),(W-=H)<0&&(W=(z.hiver?9:z.soir?6:2.2)*(.4+r()*1.6)/(.35+z.arbres),r()<.08&&!z.soir&&z.ville<.2?G():k())}}}var mh=Math.PI/180,ic=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),bn=(i,e=0)=>i.toLocaleString("fr-FR",{minimumFractionDigits:e,maximumFractionDigits:e}),vh=()=>new Promise(i=>setTimeout(i)),Pm={play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',stop:'<path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/>',son:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z" fill="currentColor"/><path d="M15 9a4.200 4.200 0 0 1 0 6M17.500 6.500a8 8 0 0 1 0 11"/>',muet:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9.500l5 5M20.500 9.500l-5 5"/>',plein:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',x:'<path d="M5 5l14 14M19 5L5 19"/>',regl:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>'},ns=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Pm[i]}</svg>`,Ws=4,sc=80,gh=i=>Math.log(i/Ws)/Math.log(sc/Ws),Lm=i=>Ws*Math.pow(sc/Ws,i),Dm=i=>i<7?"Marche":i<11.5?"Footing":i<17?"Course":i<32?"\xC0 v\xE9lo":"Survol",Gs=null,fn=(i,e)=>new Promise((t,n)=>{let s=new Image;e&&(s.crossOrigin="anonymous"),s.onload=()=>t(s),s.onerror=()=>n(new Error("image "+i.slice(0,60))),s.src=i});async function Um(i,e,t){let n=new Uint8Array(t*t*4*8),s=new Uint8Array(t*t*4*8),r=document.createElement("canvas");r.width=r.height=t;let a=r.getContext("2d",{willReadFrequently:!0}),o=u=>(a.drawImage(u,0,0,t,t),a.getImageData(0,0,t,t).data),l=[2.2,1.7,1.7,5,1.3,1.3,2.2,1.5];await Promise.all([...Array(8)].map(async(u,f)=>{let[d,p]=await Promise.all([fn(`${i}sol${f}.webp`,!0),fn(`${i}sol${f}h.webp`,!0)]),_=o(d),g=f*t*t*4;n.set(_,g);let m=o(p),h=l[f]*t/1024/255*2.2;for(let b=0,v=0;b<t;b++){let x=(b+t-1)%t*t,E=(b+1)%t*t,S=b*t;for(let T=0;T<t;T++,v++){let I=(T+t-1)%t,y=(T+1)%t;n[g+v*4+3]=m[v*4];let M=(m[(S+I)*4]-m[(S+y)*4])*2+m[(x+I)*4]-m[(x+y)*4]+m[(E+I)*4]-m[(E+y)*4],A=(m[(x+T)*4]-m[(E+T)*4])*2+m[(x+I)*4]-m[(E+I)*4]+m[(x+y)*4]-m[(E+y)*4],k=M*h,G=A*h,F=1/Math.sqrt(1+k*k+G*G);s[g+v*4]=k*F*127+128,s[g+v*4+1]=G*F*127+128,s[g+v*4+2]=F*127+128,s[g+v*4+3]=255}}await vh()}));let c=(u,f)=>{let d=new li(u,t,t,8);return d.format=Wt,d.type=jt,d.colorSpace=f,d.wrapS=d.wrapT=Pn,d.minFilter=Nt,d.magFilter=Tt,d.generateMipmaps=!0,d.anisotropy=t>512?8:4,d.needsUpdate=!0,d};return{c:c(n,Mt),n:c(s,Xt),moy:e.map(u=>new X(...u))}}function Nm(i){let n=new Float32Array(442368),s=new Uint8Array(768*576),r=i.WX/767,a=i.WZ/575;for(let c=0,u=0;c<576;c++)for(let f=0;f<768;f++,u++)n[u]=i.vite(f*r-i.WX/2,c*a-i.WZ/2);let o=new dn(s,768,576,Ji);o.minFilter=o.magFilter=Tt;let l=n.reduce((c,u)=>Math.max(c,u),0);return{t:o,at(c,u){let f=Ve((c/i.WX+.5)*768|0,0,767),d=Ve((u/i.WZ+.5)*576|0,0,575);return s[d*768+f]/255},maj(){let c=rt.uSun.value,u=Math.hypot(c.x,c.z),f=c.y/u,d=c.x/u,p=c.z/u;for(let _=0,g=0;_<576;_++)for(let m=0;m<768;m++,g++){let h=1,b=n[g]+2;for(let v=40;v<9e3;v*=1.09){let x=b+v*f;if(x>l)break;let E=m+d*v/r+.5|0,S=_+p*v/a+.5|0;if(E<0||S<0||E>=768||S>=576)break;let T=(x-n[S*768+E])/(v*.022+5)+.5;if(T<h&&(h=T,h<=0))break}s[g]=Ve(h,0,1)*255}o.needsUpdate=!0}}}function Fm(i){let e=new hi({colorWrite:!1,depthWrite:!1}),t=new $t,n=(o,l)=>{let c=new Xi(o,l,3,8);return c.translate(0,-l/2,0),c},s=(o,l,c,u,f)=>{let d=new ft(l,e);return d.castShadow=!0,d.frustumCulled=!1,d.position.set(c,u,f),o.add(d),d};i.add(t);let r=s(t,new Xi(.135,.4,4,10),0,1.16,0);r.scale.set(1.12,1,.72),s(t,new Es(.05,.055,.14,8),0,1.52,0),s(t,new ui(.115,12,10),0,1.66,-.03),s(t,new Un(.2,.03,.15),0,1.7,-.13);let a=[1,-1].map(o=>{let l=s(t,n(.075,.36),.1*o,.9,0),c=s(l,n(.055,.36),0,-.42,0);s(c,new Un(.09,.07,.27),0,-.41,-.06);let u=s(t,n(.048,.22),.235*o,1.4,0),f=s(u,n(.04,.2),0,-.27,0);return f.rotation.x=1.5,{c:l,k:c,b:u,a:f,s:o}});return{G:t,maj(o,l){for(let c of a){let u=Math.sin(o+(c.s>0?0:Math.PI)),f=Math.cos(o+(c.s>0?0:Math.PI));c.c.rotation.x=(.18+u*.62)*l,c.k.rotation.x=-(.35+.75*Math.max(0,f))*l,c.b.rotation.x=-u*.65*l}r.rotation.x=-.09*l}}}function Om(i){let e=(t,n,s)=>`<div class="vseg" role="group" aria-label="${t}">${n.map(([r,a])=>`<button data-${s}="${r}">${a}</button>`).join("")}</div>`;return`<canvas class="vc" tabindex="-1" aria-label="Vue \xE0 la premi\xE8re personne"></canvas><div class="vlab" aria-hidden="true"></div><div class="vfade"></div>
<div class="vtop"><div class="vnom"><b>${ic(i.nom)}</b><span class="vsur"></span></div><div class="vbts"><button data-a="regl" aria-label="Saison et heure" aria-expanded="false">${ns("regl")}</button><button data-a="son" aria-label="Son">${ns("son")}</button><button data-a="plein" aria-label="Plein \xE9cran">${ns("plein")}</button><button data-a="x" aria-label="Quitter">${ns("x")}</button></div></div>
<div class="vregl" hidden><p>Saison</p>${e("Saison",[["ete","\xC9t\xE9"],["hiver","Hiver"]],"sa")}<p>Heure</p>${e("Heure",[["matin","Matin"],["jour","Journ\xE9e"],["soir","Coucher"]],"he")}<p>Mouvement de la course</p>${e("Mouvement de la course",[["1","Oui"],["0","Non"]],"mo")}</div>
<div class="vbas"><div class="vhud"><div><b class="vkm"></b><span>sur ${bn(i.km,1)} km</span></div><div><b class="valt"></b><span>altitude</span></div><div><b class="vpen"></b><span>pente</span></div><div><b class="vdp"></b><span>de mont\xE9e</span></div></div>
<div class="vprof" role="slider" tabindex="0" aria-label="Position sur la boucle" aria-valuemin="0" aria-valuemax="100"><svg preserveAspectRatio="none" viewBox="0 0 1000 100"><defs><linearGradient id="vgr"><stop offset="0" stop-color="#ff5fae"/><stop class="vst" offset="0" stop-color="#ff5fae"/><stop class="vst" offset="0" stop-color="#fff" stop-opacity=".34"/></linearGradient></defs><path fill="url(#vgr)"/></svg><i></i></div>
<div class="vcmd"><button class="vplay" data-a="play"></button><label class="vvit"><span class="vvt"><b class="vv"></b><i class="vva"></i></span><input type="range" min="0" max="1000" aria-label="Vitesse"></label></div></div>
<div class="vaide" role="status"></div><div class="vcharge" role="status"><b>${ic(i.nom)}</b><span class="vmsg">Pr\xE9paration du paysage\u2026</span><div class="vjauge"><i></i></div><button data-a="x" class="vann">Annuler</button></div>
<div class="vfin" hidden><b>Boucle termin\xE9e</b><span class="vres"></span><div><button data-a="re">Revivre</button><button data-a="x" class="g">Quitter</button></div></div>`}async function Bm(i){Gs&&Gs.fermer();let e=window.VIVRE_D,t=document.createElement("div"),n=v=>t.querySelector(v),s=matchMedia("(pointer:coarse)").matches||i.petit,r=i.niveau==="low"||(navigator.deviceMemory||4)<=2,a=matchMedia("(prefers-reduced-motion:reduce)").matches;if(!document.getElementById("vcss")){let v=document.createElement("style");v.id="vcss",v.textContent=Zl,document.head.append(v)}t.id="vivre",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","Vivre l\u2019exp\xE9rience : "+i.nom),t.innerHTML=Om(i),document.body.append(t);let o=document.activeElement,l=[...document.body.children].filter(v=>v!==t&&!v.inert&&!/SCRIPT|STYLE/.test(v.tagName));l.forEach(v=>v.inert=!0),n(".vann").focus();let c={saison:"ete",heure:"jour",v:12,son:!0,bouge:!a,...i.prefs},u=!1,f=0,d={},p=()=>{if(u)throw new Error("ferm\xE9")},_=c.son?nc():null;_&&_.actif(!0);let g=Gs={box:t,R:d,fermer(){if(!u){u=!0,cancelAnimationFrame(f),Gs=null,g.a&&g.a.fermer();for(let[v,x,E,S]of m)v.removeEventListener(x,E,S);document.fullscreenElement&&g.plein&&document.exitFullscreen().catch(()=>{}),g.veille&&g.veille.release().catch(()=>{}),d.r&&(d.scene.traverse(v=>{if(v.geometry&&v.geometry.dispose(),v.material){for(let x of Object.values(v.material.uniforms||{}))x.value&&x.value.isTexture&&x.value.dispose();v.material.dispose()}}),d.r.dispose(),d.r.forceContextLoss()),t.remove(),l.forEach(v=>v.inert=!1),o&&o.focus&&o.focus({preventScroll:!0}),i.fin&&i.fin({...c})}}},m=[],h=(v,x,E,S)=>{v.addEventListener(x,E,S),m.push([v,x,E,S])};g.a=_,h(t,"click",v=>{v.target.closest('[data-a="x"]')&&g.fermer()}),h(document,"keydown",v=>{v.key==="Escape"&&!document.fullscreenElement&&(v.preventDefault(),v.stopPropagation(),g.fermer())},!0);try{await b()}catch(v){if(u)return;throw console.error(v),g.fermer(),v}async function b(){let v=0,x=async(C,D)=>{p(),(d.temps=d.temps||[]).push([C||"\xB7",Math.round(performance.now())]),C&&(n(".vmsg").textContent=C),v=D,n(".vjauge i").style.width=D*100+"%",await vh(),await new Promise(U=>requestAnimationFrame(U)),p()};await x("Pr\xE9paration du paysage\u2026",.04);let E=n(".vc"),S;S=d.r=new Fa({canvas:E,antialias:!r&&!(s&&devicePixelRatio>2),powerPreference:"high-performance",stencil:!1}),S.setClearColor(10467016),S.shadowMap.enabled=!0,S.shadowMap.type=Hr,S.info.autoReset=!1,S.outputColorSpace=Ln;let T=d.scene=new ys,I=d.cam=new Dt(66,1,.22,9e4),y=i.r3.far,M=C=>C.reduce((D,U)=>D+U,1),A=d.W=await Jl({bounds:i.bounds,relief:e.relief,vec:i.vec,bati:i.bati,trail:i.trail,ruisseaux:e.ruisseaux}),k=A.z0;await x("Le relief\u2026",.16);{let[C,D]=y.n,U=M(C),se=M(D),ue=U*se,ye=await Ba(ts(y.h)),Ae=new Float32Array(ue),Oe=(We,He,Re)=>Array.from({length:Re+1},(it,Ye)=>We+(He-We)*Ye/Re),Be=(We,He)=>He.flatMap((Re,it)=>Oe(We[it],We[it+1],Re).slice(it?1:0)),Ne=Be([A.X(y.box[0]),-A.WX/2,A.WX/2,A.X(y.box[2])],C),qe=Be([A.Z(y.box[3]),-A.WZ/2,A.WZ/2,A.Z(y.box[1])],D),nt=(We,He,Re)=>We>=C[0]+Re&&We<=C[0]+C[1]-Re&&He>=D[0]+Re&&He<=D[0]+D[1]-Re,lt=new Int32Array(ue);for(let We=0,He=0;We<se;We++)for(let Re=0;Re<U;Re++,He++){let it=ye[He]|ye[He+ue]<<8,Ye=it&1?-(it+1>>1):it>>1;lt[He]=He?Ye+(Re?lt[He-1]:0)+(We?lt[He-U]:0)-(Re&&We?lt[He-U-1]:0):y.z,Ae[He]=lt[He]-k-(nt(Re,We,1)?45:0)}A.far={xs:Ne,zs:qe,us:y.uv[0],vs:y.uv[1],HF:Ae,keep:(We,He)=>!(nt(We,He,2)&&nt(We+1,He+1,2))}}let G={low:r,small:s,Q:hh(),budget:s?3:4},[F,...W]=await Promise.all([Um(i.base,e.sols,s||r?512:1024),fn(i.photo.ete.src),fn(i.photo.hiver.src),fn(i.photo.ete.far),fn(i.photo.hiver.far),fn(i.modele),fn(i.base+"arbres_ete.webp",!0),fn(i.base+"arbres_hiver.webp",!0)]);await x("Les sentiers\u2026",.42);let V=(C,D=Mt,U=!1,se=!1)=>{let ue=new At(C);return ue.flipY=U,ue.colorSpace=D,ue.generateMipmaps=!0,ue.minFilter=Nt,ue.anisotropy=4,se&&(ue.wrapS=ue.wrapT=Pn),ue.needsUpdate=!0,ue},z={ete:V(W[0]),hiver:V(W[1]),eteL:V(W[2]),hiverL:V(W[3]),mod:V(W[4],Xt),aEte:V(W[5],Mt,!0),aHiver:V(W[6],Mt,!0)};G.sols=F,G.E=uh(A,G);let H=C=>Math.log(Math.tan(Math.PI/4+C*mh/2)),[[Z],[ee]]=i.bounds;G.merc=4*((H(ee)-H((Z+ee)/2))/(H(ee)-H(Z))-.5),G.veg=nh(W[0]);let te={};await Promise.all(["oak","ash","aspen","pine"].map(async C=>te["feuille_"+C]=V(await fn(`${i.base}feuille_${C}.webp`,!0),Mt,!0)).concat(["oak","birch","pine"].map(async C=>te["ecorce_"+C]=V(await fn(`${i.base}ecorce_${C}.webp`,!0),Mt,!0,!0)))),G.tex=C=>te[C],G.data=e.arbres,await x("",.5);let le=d.om=Nm(A);rt.uOm.value=le.t,rt.uOmS.value.set(A.WX,A.WZ);let me=dh(A,G);me.uniforms.Dt.value=z.mod,G.uB=me.uniforms.uB;let fe=fh(A,me,T,G),xe=ph(A,T,G);await x("Les arbres\u2026",.58);let q=await ih(A,T,G);await x("La ville\u2026",.66);let $=oh(A,T,G),pe=ch(A,T,G),Le=lh(A,T,G),Se=sh(A,T,G),Ee=rh(A,T,G),Ge=Ql(T,G.Q),O=eh(T,r?120:s?260:600),Pe=Fm(T),we=th(T,r?4:9),ve=new Is(16777215,1),Te=r?18:34;ve.castShadow=!0,ve.shadow.mapSize.setScalar(r?1024:2048),Object.assign(ve.shadow.camera,{left:-Te,right:Te,top:Te,bottom:-Te,near:1,far:260}),ve.shadow.bias=-6e-4,ve.shadow.normalBias=.035,ve.shadow.radius=2.2,T.add(ve,ve.target),Object.assign(d,{te:fe,ar:q,vi:$,ea:pe,vo:Le,he:Se,ro:Ee,ci:Ge,pa:O,co:Pe,sol:ve,q:G,ms:me});let ke=()=>{let C=c.saison==="hiver";jl(c.saison,c.heure),le.maj(),me.uniforms.Ph.value=z[c.saison];for(let D of Se.L)D.m.uniforms.Ph.value=z[c.saison];xe.uniforms.map.value=z[c.saison+"L"],q.saison(C,C?z.aHiver:z.aEte),rt.uWind.value.set(.8,.6,C?.8:1),O.material.blending=C?In:Ps,O.material.needsUpdate=!0,t.dataset.saison=c.saison,t.querySelectorAll("[data-sa]").forEach(D=>D.setAttribute("aria-pressed",D.dataset.sa===c.saison)),t.querySelectorAll("[data-he]").forEach(D=>D.setAttribute("aria-pressed",D.dataset.he===c.heure)),t.querySelectorAll("[data-mo]").forEach(D=>D.setAttribute("aria-pressed",D.dataset.mo==="1"===c.bouge))},Ie=i.trail.pts,ze=Ie.length,ct=[0],ot=[0];for(let C=1;C<ze;C++){let D=Ie[C-1],U=Ie[C];ct.push(ct[C-1]+Math.hypot((U[1]-D[1])*A.KX,(U[0]-D[0])*A.KY))}{let C=Ie[0][2];for(let U=1;U<ze;U++){let se=Ie[U][2]-C,ue=ot[U-1];se>3?(ue+=se,C=Ie[U][2]):se<-3&&(C=Ie[U][2]),ot.push(ue)}let D=i.trail.up/(ot[ze-1]||1);for(let U=0;U<ze;U++)ot[U]*=D}let P=ct[ze-1],w=C=>{let D=C*P,U=0,se=ze-1;for(;se-U>1;){let ye=U+se>>1;ct[ye]<=D?U=ye:se=ye}let ue=(D-ct[U])/(ct[se]-ct[U]||1);return{alt:A.at(A.py,C*(A.N-1))+k,mon:tt(ot[U],ot[se],ue)}},K=1e9,re=-1e9;for(let C of A.py)K=Math.min(K,C+k),re=Math.max(re,C+k);let de="";for(let C=0;C<=240;C++)de+=`${C?"L":"M"}${(C/.24).toFixed(1)} ${(94-84*(w(C/240).alt-K)/(re-K||1)).toFixed(1)}`;t.querySelectorAll(".vprof path").forEach(C=>C.setAttribute("d",de+"L1000 100L0 100Z"));let L=d.E={s:0,v:0,joue:!1,ph:0,cap:0,tang:0,rx:0,ry:0,t:0,d:0,eff:.4,dpr:1,fini:!1,tire:!1},Ue=C=>{let D=A.at(A.px,C-.7),U=A.at(A.pz,C-.7),se=A.at(A.px,C+7),ue=A.at(A.pz,C+7);return Math.atan2(se-D,-(ue-U))},Me=(C,D)=>((D-C+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,ge=new X,De=C=>(A.at(A.py,C+9)-A.at(A.py,C-3))/12,_e=C=>Ve(Math.atan(C)*.62,-.21,.24)-.04;L.cap=Ue(0),L.tang=_e(De(0));let B=C=>{let D=L.s,U=c.bouge?1-en(16,34,L.v*3.6):0,se=1-Math.exp(-C*(2.2+L.v*.35));L.cap+=Me(L.cap,Ue(D))*(C?se:1);let ue=De(D);L.tang=tt(L.tang,_e(ue),C?1-Math.exp(-C*2.2):1),!L.tire&&L.v>.3&&L.t-(L.lache||0)>1.6&&(L.rx*=Math.exp(-C*.9),L.ry*=Math.exp(-C*.9));let ye=Ve(L.v/2.4,0,1)*U,Ae=A.at(A.px,D),Oe=A.at(A.pz,D),Be=A.at(A.py,D),Ne=Math.cos(L.cap),qe=Math.sin(L.cap),nt=Math.sin(L.ph)*.022*ye;return ge.set(Ae+Ne*nt,Be+1.64+(Math.abs(Math.cos(L.ph))-.6)*.062*ye+Math.sin(L.t*1.3)*.004,Oe+qe*nt),I.position.copy(ge),I.rotation.order="YXZ",I.rotation.set(Ve(L.tang+L.ry+Math.sin(L.ph*2+.6)*.0042*ye,-1.35,1.35),-(L.cap+L.rx)+Math.sin(L.ph)*.0035*ye,-Math.sin(L.ph)*.0045*ye+Ve(L.vir||0,-.05,.05)*(c.bouge?1:0)),I.updateMatrixWorld(),rt.uEye.value.copy(ge),ue},J=C=>{let D=Math.sin(L.cap),U=-Math.cos(L.cap);G.E.maj(ge.x,ge.z,D,U),fe.maj(ge,C);let se=q.maj(ge,.1,C,d.vue||1);return Se.maj(ge,D,U),r||Ee.maj(ge),we.maj(ge),$.maj(ge,r?1800:s?5200:14e3),pe.maj(ge),Le.maj(ge),fe.todo+se};d.va=(C,D)=>{L.s=Ve(C,0,.9999)*A.N,L.cap=Ue(L.s),L.rx=L.ry=0,L.tang=_e(De(L.s)),B(0),J(D!==!1)};let ne=n(".vlab"),j=i.peaks.map(C=>{let D=document.createElement("div");D.innerHTML=`<b>${ic(C[2])}</b><span>${bn(C[3])} m</span>`,D.hidden=!0,ne.append(D);let U=A.X(C[1]),se=A.Z(C[0]),ue=Math.abs(U)<A.WX/2&&Math.abs(se)<A.WZ/2;return{e:D,x:U,z:se,y:ue?A.vite(U,se):C[3]-k,vu:!1}}),oe=new X,N=0,Q=()=>{for(let C of j){let D=Math.hypot(C.x-ge.x,C.z-ge.z);C.d=D,C.vu=D>250&&D<16e3;for(let U=1;U<60&&C.vu;U++){let se=(U/60)**1.6,ue=tt(ge.x,C.x,se),ye=tt(ge.z,C.z,se);Math.abs(ue)<A.WX/2&&Math.abs(ye)<A.WZ/2&&A.vite(ue,ye)>tt(ge.y,C.y+6,se)+1&&(C.vu=!1)}}},ae=()=>{let C=t.clientWidth,D=t.clientHeight,U=[];for(let se of[...j].sort((ue,ye)=>ue.d-ye.d)){let ue=se.vu;if(ue&&(oe.set(se.x,se.y+4,se.z).project(I),ue=oe.z<1&&Math.abs(oe.x)<.96&&oe.y<.8&&oe.y>-.5,ue)){let ye=(oe.x+1)/2*C,Ae=(1-oe.y)/2*D;ye<64||ye>C-64||U.some(Oe=>Math.abs(Oe[0]-ye)<104&&Math.abs(Oe[1]-Ae)<40)?ue=!1:(U.push([ye,Ae]),se.e.style.transform=`translate(${ye.toFixed(1)}px,${Ae.toFixed(1)}px) translate(-50%,-100%)`)}se.e.hidden=!ue}},he=n(".vvit input"),ce=n(".vplay"),ie=n(".vprof"),Ce=C=>{c.v=Ve(C,Ws,sc),he.value=Math.round(gh(c.v)*1e3),n(".vv").textContent=bn(c.v<10?Math.round(c.v*2)/2:Math.round(c.v))+" km/h",n(".vva").textContent=Dm(c.v),he.setAttribute("aria-valuetext",n(".vv").textContent),he.style.setProperty("--p",gh(c.v)*100+"%")},Fe=C=>{C&&L.fini&&(L.fini=!1,n(".vfin").hidden=!0,d.va(0)),L.joue=C,ce.innerHTML=ns(C?"stop":"play"),ce.setAttribute("aria-label",C?"Pause":"Reprendre"),_t(),C&&navigator.wakeLock&&!g.veille&&navigator.wakeLock.request("screen").then(D=>{g.veille=D,D.addEventListener("release",()=>g.veille=null)}).catch(()=>{}),!C&&g.veille&&g.veille.release().catch(()=>{})},Je=(C,D=5e3)=>{let U=n(".vaide");U.textContent=C,U.classList.add("on"),clearTimeout(Je.h),Je.h=setTimeout(()=>U.classList.remove("on"),D)},et=performance.now(),_t=()=>{et=performance.now(),t.classList.remove("calme")},qt=()=>{let C=n('[data-a="son"]'),D=!!(g.a&&g.a.on);C.innerHTML=ns(D?"son":"muet"),C.setAttribute("aria-label",D?"Couper le son":"Activer le son")};Object.assign(d,{setV:Ce,joue:Fe,P:c,aide:Je}),h(he,"input",()=>{Ce(Lm(he.value/1e3)),_t()}),h(t,"click",C=>{let D=C.target.closest("button");if(!D)return;let U=D.dataset.a;if(_t(),U==="play")Fe(!L.joue);else if(U==="re")Fe(!0),ce.focus();else if(U==="son")g.a||(g.a=nc()),g.a&&g.a.actif(!g.a.on),c.son=!!(g.a&&g.a.on),qt();else if(U==="plein")document.fullscreenElement?document.exitFullscreen():t.requestFullscreen?t.requestFullscreen({navigationUI:"hide"}).then(()=>g.plein=!0).catch(()=>Je("Le plein \xE9cran n\u2019est pas disponible ici.")):Je("Le plein \xE9cran n\u2019est pas disponible ici.");else if(U==="regl"){let se=n(".vregl");se.hidden=!se.hidden,D.setAttribute("aria-expanded",!se.hidden)}else D.dataset.sa?(c.saison=D.dataset.sa,ke(),d.net=0):D.dataset.he?(c.heure=D.dataset.he,ke()):D.dataset.mo&&(c.bouge=D.dataset.mo==="1",ke())});let yi=C=>{d.va(Ve(C,0,.999),!1),L.fini=!1,n(".vfin").hidden=!0,Si(!0),_t();let D=n(".vfade");D.classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>D.classList.remove("on"))),Q()},an=!1,Mi=C=>{let D=ie.getBoundingClientRect();return Ve((C.clientX-D.left)/D.width,0,.999)};h(ie,"pointerdown",C=>{an=!0,ie.setPointerCapture(C.pointerId),yi(Mi(C))}),h(ie,"pointermove",C=>{an&&yi(Mi(C))});for(let C of["pointerup","pointercancel"])h(ie,C,()=>an=!1);h(ie,"keydown",C=>{let D={ArrowRight:.01,ArrowUp:.01,ArrowLeft:-.01,ArrowDown:-.01,PageUp:.1,PageDown:-.1}[C.key];D&&(C.preventDefault(),C.stopPropagation(),yi(L.s/A.N+D))});let Ht=null;h(E,"pointerdown",C=>{Ht=[C.clientX,C.clientY,0,t.classList.contains("calme")||!n(".vregl").hidden],L.tire=!0,E.setPointerCapture(C.pointerId),_t(),n(".vregl").hidden=!0,n('[data-a="regl"]').setAttribute("aria-expanded","false")}),h(E,"pointermove",C=>{if(!Ht){C.pointerType==="mouse"&&_t();return}let D=.0042*(s?1.25:1),U=C.clientX-Ht[0],se=C.clientY-Ht[1];Ht=[C.clientX,C.clientY,Ht[2]+Math.abs(U)+Math.abs(se),Ht[3]],L.rx=Ve(L.rx-U*D,-Math.PI,Math.PI),L.ry=Ve(L.ry+se*D,-1.2,1.2)});for(let C of["pointerup","pointercancel"])h(E,C,()=>{Ht&&Ht[2]<5&&!Ht[3]&&C==="pointerup"&&Fe(!L.joue),Ht=null,L.tire=!1,L.lache=L.t});h(document,"keydown",C=>{if(C.target.closest&&C.target.closest("input,.vprof"))return;let D=C.key;if(D===" "&&C.target.tagName!=="BUTTON")Fe(!L.joue);else if(D==="ArrowUp"||D==="+")Ce(c.v*1.15);else if(D==="ArrowDown"||D==="-")Ce(c.v/1.15);else if(D==="ArrowLeft"||D==="ArrowRight")L.rx=Ve(L.rx+(D==="ArrowLeft"?-.14:.14),-Math.PI,Math.PI),L.lache=L.t;else return;C.preventDefault(),_t()}),h(t,"pointerdown",()=>{g.a&&g.a.on&&g.a.c.state!=="running"&&g.a.c.resume()},!0),t.requestFullscreen||(n('[data-a="plein"]').hidden=!0),h(document,"visibilitychange",()=>{document.hidden&&L.joue&&Fe(!1),g.a&&c.son&&g.a.actif(!document.hidden)}),h(E,"webglcontextlost",C=>{C.preventDefault(),u||(g.fermer(),i.souci&&i.souci("La vue 3D s\u2019est interrompue : la m\xE9moire graphique est pleine. Relancez-la, ou essayez sur un autre appareil."))});let On=()=>{let C=t.clientWidth,D=t.clientHeight;C&&(d.max=Math.min(devicePixelRatio||1,s?1.6:2),S.setPixelRatio(d.max*L.dpr),S.setSize(C,D,!1),I.aspect=C/D,I.fov=C>D?58:72,I.updateProjectionMatrix(),O.material.uniforms.uPix.value=D*d.max*L.dpr/Math.tan(I.fov*mh/2))};h(window,"resize",On),d.taille=On;let tn=0,ei=0,bi=C=>{if(!(i.fige||document.hidden))if(C>30?(tn++,ei=0):(ei++,tn=Math.max(0,tn-.5)),tn>24&&L.dpr>.5)L.dpr=Math.max(.5,L.dpr*.85),tn=0,On();else if(tn>40&&(d.vue||1)>.5){d.vue=(d.vue||1)-.25;for(let D of Se.L)D.m.uniforms.uD.value*=.8;tn=0}else ei>500&&C<13&&L.dpr<1&&(L.dpr=Math.min(1,L.dpr*1.12),ei=0,On())},Xs=t.querySelectorAll(".vst"),Si=()=>{let C=L.s/A.N,D=w(C),U=(A.at(A.py,L.s+25)-A.at(A.py,L.s-25))/50*100;n(".vkm").textContent=bn(C*i.km,2)+" km",n(".valt").textContent=bn(Math.round(D.alt))+" m",n(".vpen").textContent=(U>.5?"+":U<-.5?"\u2212":"")+Math.abs(Math.round(U))+" %",n(".vdp").textContent=bn(Math.round(D.mon))+" m",ie.style.setProperty("--p",C*100+"%");for(let se of Xs)se.setAttribute("offset",C);ie.setAttribute("aria-valuenow",Math.round(C*100)),ie.setAttribute("aria-valuetext",`${bn(C*i.km,1)} km sur ${bn(i.km,1)}`),n(".vsur").textContent={0:"",1:"Chemin",2:"Rue",3:"Avenue"}[A.sol[L.s|0]]||(A.ville(ge.x,ge.z)<.1?"Sentier":"Chemin")},Bn=0,qs=0,Ys=99,wi=0,Ei=.3,rc={ville:0},R=C=>{let D=Bn?Math.max(0,C-Bn):16;Bn=C;let U=Math.min(D,100)/1e3;L.t+=U,rt.uTime.value+=U;let se=L.joue&&!L.fini?c.v/3.6*Ve(1-Math.max(0,L.pe||0)*(c.v<20?1.1:.25),.45,1.1):0;L.v=tt(L.v,se,1-Math.exp(-U*1.8)),L.v<.02&&!se&&(L.v=0);let ue=L.cap;L.s+=L.v*U,L.s>=A.N-1&&(L.s=A.N-1,!L.fini&&L.joue&&(L.fini=!0,Fe(!1),n(".vres").textContent=`${bn(i.km,1)} km et ${bn(i.trail.up)} m de mont\xE9e.`,n(".vfin").hidden=!1,n(".vfin button").focus())),L.pe=B(U),L.vir=tt(L.vir||0,U?-Me(ue,L.cap)/U*.035:0,1-Math.exp(-U*3));let ye=L.v*3.6,Ae=ye<1?0:ye<7?tt(1.5,2,Ve((ye-3)/4,0,1)):tt(2.65,3.05,Ve((ye-7)/12,0,1)),Oe=Math.floor(L.ph/Math.PI+.5);L.ph+=Ae*Math.PI*U;let Be=Math.floor(L.ph/Math.PI+.5),Ne=A.sol[L.s|0];if(Be!==Oe&&g.a&&ye<34){let Re=Ne>=2||Ne===1&&wi>.3,it=c.saison==="hiver"&&!(Ne>=2)?"neige":Re?"dur":"terre";g.a.pas(it,Be%2?1:-1,Ve(.45+ye/22,.5,1.05));let Ye=L.eff>.75?2:3;L.v>.5&&Be%Ye===0&&g.a.respire(Ve(L.eff*1.25-.15,.15,1.2),(Be/Ye|0)%2===0)}L.eff=tt(L.eff,Ve(ye/24+Math.max(0,L.pe)*2.6+.08,0,1.1),1-Math.exp(-U*.12)),Pe.G.position.set(ge.x-Math.sin(L.cap)*.12,ge.y-1.64,ge.z+Math.cos(L.cap)*.12),Pe.G.rotation.y=-L.cap,Pe.maj(L.ph,Ve(L.v/2.2,0,1));let qe=rt.uSun.value,nt=Math.sin(L.cap+L.rx),lt=-Math.cos(L.cap+L.rx),We=2*Te/ve.shadow.mapSize.x,He=ve.shadow.camera;oe.set(ge.x+nt*Te*.62,ge.y-1,ge.z+lt*Te*.62),ve.position.copy(oe).addScaledVector(qe,120),ve.target.position.copy(oe),ve.updateMatrixWorld(),ve.target.updateMatrixWorld();{let Re=new X(0,1,0).cross(qe).normalize(),it=qe.clone().cross(Re),Ye=oe.dot(Re),It=oe.dot(it),zn=Math.round(Ye/We)*We-Ye,Bt=Math.round(It/We)*We-It;for(let ti of[ve.position,ve.target.position])ti.addScaledVector(Re,zn).addScaledVector(it,Bt)}if(L.lum!==void 0&&(L.ex=tt(L.ex===void 0||!U||i.fige?L.lum:L.ex,L.lum,1-Math.exp(-U*.7)),rt.uAir.value.y=rt.ex*tt(2.15,1,L.ex)),J(!1),C-N>450){N=C,Q(),Ys=pe.proche(ge.x,ge.z),wi=A.ville(ge.x,ge.z),L.lum=le.at(ge.x,ge.z)*(1-.35*Ei*(c.saison==="ete"));let Re=G.veg(A,ge.x,ge.z);Ei=Math.max(Re.bois,wi*.5)}ae(),C-qs>120&&(qs=C,Si()),g.a&&g.a.maj({v:L.v,vent:Ve((ge.y+k-1500)/900+.3,.15,1)*(1-Ei*.5),arbres:Ei,ville:wi,eau:Ys,hiver:c.saison==="hiver",soir:c.heure==="soir",t:L.t},U),S.info.reset(),S.render(T,I),Bn&&C-(d.debut||C)>2500&&bi(D),L.joue&&performance.now()-et>4200&&n(".vregl").hidden&&!t.querySelector(".vbas:hover")&&!L.tire&&t.classList.add("calme")};d.image=R,d.saison=ke,ke(),On(),Ce(c.v),qt(),B(0),G.E.maj(ge.x,ge.z,Math.sin(L.cap),-Math.cos(L.cap));let Y=G.budget;G.budget=60;for(let C=0;C<400;C++){let D=J(!1);if(!D)break;C%3===0&&await x(D>60?"Les arbres\u2026":"Derniers d\xE9tails\u2026",Math.min(.95,.7+C*.012))}if(G.budget=Y,Q(),await x("Derniers d\xE9tails\u2026",.97),S.compileAsync&&await Promise.race([S.compileAsync(T,I),new Promise(C=>setTimeout(C,2e4))]),p(),R(performance.now()),Si(),p(),n(".vcharge").classList.add("off"),setTimeout(()=>n(".vcharge")&&n(".vcharge").remove(),900),Fe(!i.fige),ce.focus({preventScroll:!0}),Bn=0,d.debut=performance.now(),i.fige||Je(s?"Glissez pour regarder autour de vous. Touchez l\u2019\xE9cran pour faire une pause.":"Glissez pour regarder autour de vous. Espace : pause. Fl\xE8ches haut et bas : vitesse.",6500),!i.fige){let C=D=>{u||(f=requestAnimationFrame(C),document.hidden?Bn=0:R(D))};f=requestAnimationFrame(C)}g.pret=!0,i.pret&&i.pret()}return g}window.Vivre={ouvrir:Bm,get session(){return Gs}};})();
