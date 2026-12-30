(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Al=0,cc=1,Cl=2;var lc=1,wo=2,Zn=3,ui=0,ln=1,Dn=2,gi=0,hi=1,xi=2,uc=3,hc=4,Rl=5,Pi=100,Ll=101,Pl=102,Il=103,Dl=104,Ol=200,Fl=201,Ul=202,Nl=203,Qr=204,Kr=205,zl=206,Bl=207,Gl=208,kl=209,Hl=210,Vl=211,ql=212,Wl=213,Xl=214,Eo=0,To=1,Ao=2,ji=3,Co=4,Ro=5,Lo=6,Po=7,fc=0,jl=1,Yl=2,yi=0,Jl=1,Zl=2,$l=3,Ql=4,Kl=5,eu=6,tu=7,Qa="attached",nu="detached",dc=300,is=301,ss=302,Io=303,Do=304,dr=306,fi=1e3,Li=1001,eo=1002,gn=1003,iu=1004;var pr=1005;var Ht=1006,Oo=1007;var rn=1008;var On=1009,pc=1010,mc=1011,Fs=1012,Fo=1013,$n=1014,Tn=1015,Qn=1016,Uo=1017,No=1018,Us=1020,vc=35902,gc=35899,xc=1021,yc=1022,un=1023,Cs=1026,Ns=1027,Kn=1028,zo=1029,mr=1030,Bo=1031;var Go=1033,vr=33776,gr=33777,xr=33778,yr=33779,ko=35840,Ho=35841,Vo=35842,qo=35843,Wo=36196,Xo=37492,jo=37496,Yo=37808,Jo=37809,Zo=37810,$o=37811,Qo=37812,Ko=37813,ea=37814,ta=37815,na=37816,ia=37817,sa=37818,ra=37819,oa=37820,aa=37821,ca=36492,la=36494,ua=36495,ha=36283,fa=36284,da=36285,pa=36286;var $s=2300,to=2301,$r=2302,Ka=2400,ec=2401,tc=2402;var su=3200,ru=3201;var ou=0,au=1,on="",qt="srgb",di="srgb-linear",Qs="linear",Nt="srgb";var Xi=7680;var nc=519,cu=512,lu=513,uu=514,_c=515,hu=516,fu=517,du=518,pu=519,ic=35044;var Mc="300 es",Hn=2e3,Ks=2001;var pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ta=Math.PI/180,no=180/Math.PI;function zs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function Dt(i,e,t){return Math.max(e,Math.min(t,i))}function Hh(i,e){return(i%e+e)%e}function Aa(i,e,t){return(1-t)*i+t*e}function qs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var bt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],v=r[o+1],E=r[o+2],T=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=v,e[t+2]=E,e[t+3]=T;return}if(d!==T||l!==h||c!==v||u!==E){let y=1-a,f=l*h+c*v+u*E+d*T,A=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let F=Math.sqrt(M),P=Math.atan2(F,f*A);y=Math.sin(y*P)/F,a=Math.sin(a*P)/F}let _=a*A;if(l=l*y+h*_,c=c*y+v*_,u=u*y+E*_,d=d*y+T*_,y===1-a){let F=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=F,c*=F,u*=F,d*=F}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],h=r[o+1],v=r[o+2],E=r[o+3];return e[t]=a*E+u*d+l*v-c*h,e[t+1]=l*E+u*h+c*d-a*v,e[t+2]=c*E+u*v+a*h-l*d,e[t+3]=u*E-a*d-l*h-c*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),h=l(n/2),v=l(s/2),E=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*v*E,this._y=c*v*d-h*u*E,this._z=c*u*E+h*v*d,this._w=c*u*d-h*v*E;break;case"YXZ":this._x=h*u*d+c*v*E,this._y=c*v*d-h*u*E,this._z=c*u*E-h*v*d,this._w=c*u*d+h*v*E;break;case"ZXY":this._x=h*u*d-c*v*E,this._y=c*v*d+h*u*E,this._z=c*u*E+h*v*d,this._w=c*u*d-h*v*E;break;case"ZYX":this._x=h*u*d-c*v*E,this._y=c*v*d+h*u*E,this._z=c*u*E-h*v*d,this._w=c*u*d+h*v*E;break;case"YZX":this._x=h*u*d+c*v*E,this._y=c*v*d+h*u*E,this._z=c*u*E-h*v*d,this._w=c*u*d-h*v*E;break;case"XZY":this._x=h*u*d-c*v*E,this._y=c*v*d-h*u*E,this._z=c*u*E+h*v*d,this._w=c*u*d+h*v*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let v=.5/Math.sqrt(h+1);this._w=.25/v,this._x=(u-l)*v,this._y=(r-c)*v,this._z=(o-s)*v}else if(n>a&&n>d){let v=2*Math.sqrt(1+n-a-d);this._w=(u-l)/v,this._x=.25*v,this._y=(s+o)/v,this._z=(r+c)/v}else if(a>d){let v=2*Math.sqrt(1+a-n-d);this._w=(r-c)/v,this._x=(s+o)/v,this._y=.25*v,this._z=(l+u)/v}else{let v=2*Math.sqrt(1+d-n-a);this._w=(o-s)/v,this._x=(r+c)/v,this._y=(l+u)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let v=1-t;return this._w=v*o+t*this._w,this._x=v*n+t*this._x,this._y=v*s+t*this._y,this._z=v*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ve=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ca.copy(this).projectOnVector(e),this.sub(Ca)}reflect(e){return this.sub(Ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ca=new ve,Qc=new Pn,Tt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],v=n[5],E=n[8],T=s[0],y=s[3],f=s[6],A=s[1],M=s[4],_=s[7],F=s[2],P=s[5],N=s[8];return r[0]=o*T+a*A+l*F,r[3]=o*y+a*M+l*P,r[6]=o*f+a*_+l*N,r[1]=c*T+u*A+d*F,r[4]=c*y+u*M+d*P,r[7]=c*f+u*_+d*N,r[2]=h*T+v*A+E*F,r[5]=h*y+v*M+E*P,r[8]=h*f+v*_+E*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,v=c*r-o*l,E=t*d+n*h+s*v;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/E;return e[0]=d*T,e[1]=(s*c-u*n)*T,e[2]=(a*n-s*o)*T,e[3]=h*T,e[4]=(u*t-s*l)*T,e[5]=(s*r-a*t)*T,e[6]=v*T,e[7]=(n*l-c*t)*T,e[8]=(o*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ra.makeScale(e,t)),this}rotate(e){return this.premultiply(Ra.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ra=new Tt;function bc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mu(){let i=er("canvas");return i.style.display="block",i}var Kc={};function Rs(i){i in Kc||(Kc[i]=!0,console.warn(i))}function vu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var el=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tl=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vh(){let i={enabled:!0,workingColorSpace:di,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Nt&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Nt&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===on?Qs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[di]:{primaries:e,whitePoint:n,transfer:Qs,toXYZ:el,fromXYZ:tl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:Nt,toXYZ:el,fromXYZ:tl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),i}var Ut=Vh();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ps,io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ps===void 0&&(ps=er("canvas")),ps.width=e.width,ps.height=e.height;let s=ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=li(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qh=0,Ls=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(La(s[o].image)):r.push(La(s[o]))}else r=La(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function La(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wh=0,Pa=new ve,Qt=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Li,s=Li,r=Ht,o=rn,a=un,l=On,c=i.DEFAULT_ANISOTROPY,u=on){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=zs(),this.name="",this.source=new Ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pa).x}get height(){return this.source.getSize(Pa).y}get depth(){return this.source.getSize(Pa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fi:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fi:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=dc;Qt.DEFAULT_ANISOTROPY=1;var Pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],v=l[5],E=l[9],T=l[2],y=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-T)<.01&&Math.abs(E-y)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+T)<.1&&Math.abs(E+y)<.1&&Math.abs(c+v+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(v+1)/2,F=(f+1)/2,P=(u+h)/4,N=(d+T)/4,m=(E+y)/4;return M>_&&M>F?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=P/n,r=N/n):_>F?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=P/s,r=m/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=N/r,s=m/r),this.set(n,s,r,t),this}let A=Math.sqrt((y-E)*(y-E)+(d-T)*(d-T)+(h-u)*(h-u));return Math.abs(A)<.001&&(A=1),this.x=(y-E)/A,this.y=(d-T)/A,this.z=(h-u)/A,this.w=Math.acos((c+v+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this.w=Dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this.w=Dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},so=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Qt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ls(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends so{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yi=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ro=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(e=new ve(1/0,1/0,1/0),t=new ve(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(e.matrixWorld),this.union(Rr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ws),Lr.subVectors(this.max,Ws),ms.subVectors(e.a,Ws),vs.subVectors(e.b,Ws),gs.subVectors(e.c,Ws),Si.subVectors(vs,ms),wi.subVectors(gs,vs),Hi.subVectors(ms,gs);let t=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Hi.z,Hi.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Hi.z,0,-Hi.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Hi.y,Hi.x,0];return!Ia(t,ms,vs,gs,Lr)||(t=[1,0,0,0,1,0,0,0,1],!Ia(t,ms,vs,gs,Lr))?!1:(Pr.crossVectors(Si,wi),t=[Pr.x,Pr.y,Pr.z],Ia(t,ms,vs,gs,Lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ii=[new ve,new ve,new ve,new ve,new ve,new ve,new ve,new ve],Bn=new ve,Rr=new Vn,ms=new ve,vs=new ve,gs=new ve,Si=new ve,wi=new ve,Hi=new ve,Ws=new ve,Lr=new ve,Pr=new ve,Vi=new ve;function Ia(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vi.fromArray(i,r);let a=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),l=e.dot(Vi),c=t.dot(Vi),u=n.dot(Vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Xh=new Vn,Xs=new ve,Da=new ve,cn=class{constructor(e=new ve,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xs.subVectors(e,this.center);let t=Xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Da.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xs.copy(e.center).add(Da)),this.expandByPoint(Xs.copy(e.center).sub(Da))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},si=new ve,Oa=new ve,Ir=new ve,Ei=new ve,Fa=new ve,Dr=new ve,Ua=new ve,Ps=class{constructor(e=new ve,t=new ve(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Oa.copy(e).add(t).multiplyScalar(.5),Ir.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(Oa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ir),a=Ei.dot(this.direction),l=-Ei.dot(Ir),c=Ei.lengthSq(),u=Math.abs(1-o*o),d,h,v,E;if(u>0)if(d=o*l-a,h=o*a-l,E=r*u,d>=0)if(h>=-E)if(h<=E){let T=1/u;d*=T,h*=T,v=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),v=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),v=-d*d+h*(h+2*l)+c;else h<=-E?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),v=-d*d+h*(h+2*l)+c):h<=E?(d=0,h=Math.min(Math.max(-r,-l),r),v=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),v=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),v=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Oa).addScaledVector(Ir,h),v}intersectSphere(e,t){si.subVectors(e.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,s,r){Fa.subVectors(t,e),Dr.subVectors(n,e),Ua.crossVectors(Fa,Dr);let o=this.direction.dot(Ua),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,e);let l=a*this.direction.dot(Dr.crossVectors(Ei,Dr));if(l<0)return null;let c=a*this.direction.dot(Fa.cross(Ei));if(c<0||l+c>o)return null;let u=-a*Ei.dot(Ua);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class i{constructor(e,t,n,s,r,o,a,l,c,u,d,h,v,E,T,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,d,h,v,E,T,y)}set(e,t,n,s,r,o,a,l,c,u,d,h,v,E,T,y){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=v,f[7]=E,f[11]=T,f[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),o=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,v=o*d,E=a*u,T=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=v+E*c,t[5]=h-T*c,t[9]=-a*l,t[2]=T-h*c,t[6]=E+v*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,v=l*d,E=c*u,T=c*d;t[0]=h+T*a,t[4]=E*a-v,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=v*a-E,t[6]=T+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,v=l*d,E=c*u,T=c*d;t[0]=h-T*a,t[4]=-o*d,t[8]=E+v*a,t[1]=v+E*a,t[5]=o*u,t[9]=T-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,v=o*d,E=a*u,T=a*d;t[0]=l*u,t[4]=E*c-v,t[8]=h*c+T,t[1]=l*d,t[5]=T*c+h,t[9]=v*c-E,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,v=o*c,E=a*l,T=a*c;t[0]=l*u,t[4]=T-h*d,t[8]=E*d+v,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=v*d+E,t[10]=h-T*d}else if(e.order==="XZY"){let h=o*l,v=o*c,E=a*l,T=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+T,t[5]=o*u,t[9]=v*d-E,t[2]=E*d-v,t[6]=a*u,t[10]=T*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jh,e,Yh)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ti.crossVectors(n,Rn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ti.crossVectors(n,Rn)),Ti.normalize(),Or.crossVectors(Rn,Ti),s[0]=Ti.x,s[4]=Or.x,s[8]=Rn.x,s[1]=Ti.y,s[5]=Or.y,s[9]=Rn.y,s[2]=Ti.z,s[6]=Or.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],v=n[13],E=n[2],T=n[6],y=n[10],f=n[14],A=n[3],M=n[7],_=n[11],F=n[15],P=s[0],N=s[4],m=s[8],g=s[12],p=s[1],b=s[5],R=s[9],j=s[13],C=s[2],V=s[6],L=s[10],z=s[14],B=s[3],O=s[7],X=s[11],te=s[15];return r[0]=o*P+a*p+l*C+c*B,r[4]=o*N+a*b+l*V+c*O,r[8]=o*m+a*R+l*L+c*X,r[12]=o*g+a*j+l*z+c*te,r[1]=u*P+d*p+h*C+v*B,r[5]=u*N+d*b+h*V+v*O,r[9]=u*m+d*R+h*L+v*X,r[13]=u*g+d*j+h*z+v*te,r[2]=E*P+T*p+y*C+f*B,r[6]=E*N+T*b+y*V+f*O,r[10]=E*m+T*R+y*L+f*X,r[14]=E*g+T*j+y*z+f*te,r[3]=A*P+M*p+_*C+F*B,r[7]=A*N+M*b+_*V+F*O,r[11]=A*m+M*R+_*L+F*X,r[15]=A*g+M*j+_*z+F*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],v=e[14],E=e[3],T=e[7],y=e[11],f=e[15];return E*(+r*l*d-s*c*d-r*a*h+n*c*h+s*a*v-n*l*v)+T*(+t*l*v-t*c*h+r*o*h-s*o*v+s*c*u-r*l*u)+y*(+t*c*d-t*a*v-r*o*d+n*o*v+r*a*u-n*c*u)+f*(-s*a*u-t*l*d+t*a*h+s*o*d-n*o*h+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],v=e[11],E=e[12],T=e[13],y=e[14],f=e[15],A=d*y*c-T*h*c+T*l*v-a*y*v-d*l*f+a*h*f,M=E*h*c-u*y*c-E*l*v+o*y*v+u*l*f-o*h*f,_=u*T*c-E*d*c+E*a*v-o*T*v-u*a*f+o*d*f,F=E*d*l-u*T*l-E*a*h+o*T*h+u*a*y-o*d*y,P=t*A+n*M+s*_+r*F;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/P;return e[0]=A*N,e[1]=(T*h*r-d*y*r-T*s*v+n*y*v+d*s*f-n*h*f)*N,e[2]=(a*y*r-T*l*r+T*s*c-n*y*c-a*s*f+n*l*f)*N,e[3]=(d*l*r-a*h*r-d*s*c+n*h*c+a*s*v-n*l*v)*N,e[4]=M*N,e[5]=(u*y*r-E*h*r+E*s*v-t*y*v-u*s*f+t*h*f)*N,e[6]=(E*l*r-o*y*r-E*s*c+t*y*c+o*s*f-t*l*f)*N,e[7]=(o*h*r-u*l*r+u*s*c-t*h*c-o*s*v+t*l*v)*N,e[8]=_*N,e[9]=(E*d*r-u*T*r-E*n*v+t*T*v+u*n*f-t*d*f)*N,e[10]=(o*T*r-E*a*r+E*n*c-t*T*c-o*n*f+t*a*f)*N,e[11]=(u*a*r-o*d*r-u*n*c+t*d*c+o*n*v-t*a*v)*N,e[12]=F*N,e[13]=(u*T*s-E*d*s+E*n*h-t*T*h-u*n*y+t*d*y)*N,e[14]=(E*a*s-o*T*s-E*n*l+t*T*l+o*n*y-t*a*y)*N,e[15]=(o*d*s-u*a*s+u*n*l-t*d*l-o*n*h+t*a*h)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,v=r*u,E=r*d,T=o*u,y=o*d,f=a*d,A=l*c,M=l*u,_=l*d,F=n.x,P=n.y,N=n.z;return s[0]=(1-(T+f))*F,s[1]=(v+_)*F,s[2]=(E-M)*F,s[3]=0,s[4]=(v-_)*P,s[5]=(1-(h+f))*P,s[6]=(y+A)*P,s[7]=0,s[8]=(E+M)*N,s[9]=(y-A)*N,s[10]=(1-(h+T))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),a=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gn.copy(this);let c=1/r,u=1/o,d=1/a;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,t.setFromRotationMatrix(Gn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Hn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),v=(n+s)/(n-s),E,T;if(l)E=r/(o-r),T=o*r/(o-r);else if(a===Hn)E=-(o+r)/(o-r),T=-2*o*r/(o-r);else if(a===Ks)E=-o/(o-r),T=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=v,c[13]=0,c[2]=0,c[6]=0,c[10]=E,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Hn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),v=-(n+s)/(n-s),E,T;if(l)E=1/(o-r),T=o/(o-r);else if(a===Hn)E=-2/(o-r),T=-(o+r)/(o-r);else if(a===Ks)E=-1/(o-r),T=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=v,c[2]=0,c[6]=0,c[10]=E,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xs=new ve,Gn=new Ct,jh=new ve(0,0,0),Yh=new ve(1,1,1),Ti=new ve,Or=new ve,Rn=new ve,nl=new Ct,il=new Pn,Jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,v),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,v),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,v),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,v),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,v));break;case"XZY":this._z=Math.asin(-Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return il.setFromEuler(this),this.setFromQuaternion(il,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jh=0,sl=new ve,ys=new Pn,ri=new Ct,Fr=new ve,js=new ve,Zh=new ve,$h=new Pn,rl=new ve(1,0,0),ol=new ve(0,1,0),al=new ve(0,0,1),cl={type:"added"},Qh={type:"removed"},_s={type:"childadded",child:null},Na={type:"childremoved",child:null},Wt=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ve,t=new Jn,n=new Pn,s=new ve(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new Tt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(rl,e)}rotateY(e){return this.rotateOnAxis(ol,e)}rotateZ(e){return this.rotateOnAxis(al,e)}translateOnAxis(e,t){return sl.copy(e).applyQuaternion(this.quaternion),this.position.add(sl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rl,e)}translateY(e){return this.translateOnAxis(ol,e)}translateZ(e){return this.translateOnAxis(al,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fr.copy(e):Fr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(js,Fr,this.up):ri.lookAt(Fr,js,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(ri),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cl),_s.child=e,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qh),Na.child=e,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cl),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,Zh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,$h,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),v=o(e.animations),E=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),v.length>0&&(n.animations=v),E.length>0&&(n.nodes=E)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Wt.DEFAULT_UP=new ve(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new ve,oi=new ve,za=new ve,ai=new ve,Ms=new ve,bs=new ve,ll=new ve,Ba=new ve,Ga=new ve,ka=new ve,Ha=new Pt,Va=new Pt,qa=new Pt,Ri=class i{constructor(e=new ve,t=new ve,n=new ve){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),kn.subVectors(e,t),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){kn.subVectors(s,t),oi.subVectors(n,t),za.subVectors(e,t);let o=kn.dot(kn),a=kn.dot(oi),l=kn.dot(za),c=oi.dot(oi),u=oi.dot(za),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,v=(c*l-a*u)*h,E=(o*u-a*l)*h;return r.set(1-v-E,E,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(o,ai.y),l.addScaledVector(a,ai.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ha.setScalar(0),Va.setScalar(0),qa.setScalar(0),Ha.fromBufferAttribute(e,t),Va.fromBufferAttribute(e,n),qa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ha,r.x),o.addScaledVector(Va,r.y),o.addScaledVector(qa,r.z),o}static isFrontFacing(e,t,n,s){return kn.subVectors(n,t),oi.subVectors(e,t),kn.cross(oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),kn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ms.subVectors(s,n),bs.subVectors(r,n),Ba.subVectors(e,n);let l=Ms.dot(Ba),c=bs.dot(Ba);if(l<=0&&c<=0)return t.copy(n);Ga.subVectors(e,s);let u=Ms.dot(Ga),d=bs.dot(Ga);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ms,o);ka.subVectors(e,r);let v=Ms.dot(ka),E=bs.dot(ka);if(E>=0&&v<=E)return t.copy(r);let T=v*c-l*E;if(T<=0&&c>=0&&E<=0)return a=c/(c-E),t.copy(n).addScaledVector(bs,a);let y=u*E-v*d;if(y<=0&&d-u>=0&&v-E>=0)return ll.subVectors(r,s),a=(d-u)/(d-u+(v-E)),t.copy(s).addScaledVector(ll,a);let f=1/(y+T+h);return o=T*f,a=h*f,t.copy(n).addScaledVector(Ms,o).addScaledVector(bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function Wa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var xt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ut.workingColorSpace){if(e=Hh(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Wa(o,r,e+1/3),this.g=Wa(o,r,e),this.b=Wa(o,r,e-1/3)}return Ut.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let n=gu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return Ut.workingToColorSpace(mn.copy(this),e),Math.round(Dt(mn.r*255,0,255))*65536+Math.round(Dt(mn.g*255,0,255))*256+Math.round(Dt(mn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,r=mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=qt){Ut.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(Ur);let n=Aa(Ai.h,Ur.h,t),s=Aa(Ai.s,Ur.s,t),r=Aa(Ai.l,Ur.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new xt;xt.NAMES=gu;var Kh=0,Ii=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=hi,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qr,this.blendDst=Kr,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hi&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qr&&(n.blendSrc=this.blendSrc),this.blendDst!==Kr&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},mi=class extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ci=ef();function ef(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function tf(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Dt(i,-65504,65504),ci.floatView[0]=i;let e=ci.uint32View[0],t=e>>23&511;return ci.baseTable[t]+((e&8388607)>>ci.shiftTable[t])}function nf(i){let e=i>>10;return ci.uint32View[0]=ci.mantissaTable[ci.offsetTable[e]+(i&1023)]+ci.exponentTable[e],ci.floatView[0]}var nr=class{static toHalfFloat(e){return tf(e)}static fromHalfFloat(e){return nf(e)}},Zt=new ve,Nr=new bt,sf=0,Qe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ic,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),n=wn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),n=wn(n,this.array),s=wn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),n=wn(n,this.array),s=wn(s,this.array),r=wn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ic&&(e.usage=this.usage),e}};var ir=class extends Qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sr=class extends Qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var zt=class extends Qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},rf=0,Un=new Ct,Xa=new Wt,Ss=new ve,Ln=new Vn,Ys=new Vn,nn=new ve,yt=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bc(e)?sr:ir)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return Xa.lookAt(e),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ve(-1/0,-1/0,-1/0),new ve(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ve,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ys.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Ln.min,Ys.min),Ln.expandByPoint(nn),nn.addVectors(Ln.max,Ys.max),Ln.expandByPoint(nn)):(Ln.expandByPoint(Ys.min),Ln.expandByPoint(Ys.max))}Ln.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(nn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)nn.fromBufferAttribute(a,c),l&&(Ss.fromBufferAttribute(e,c),nn.add(Ss)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let m=0;m<n.count;m++)a[m]=new ve,l[m]=new ve;let c=new ve,u=new ve,d=new ve,h=new bt,v=new bt,E=new bt,T=new ve,y=new ve;function f(m,g,p){c.fromBufferAttribute(n,m),u.fromBufferAttribute(n,g),d.fromBufferAttribute(n,p),h.fromBufferAttribute(r,m),v.fromBufferAttribute(r,g),E.fromBufferAttribute(r,p),u.sub(c),d.sub(c),v.sub(h),E.sub(h);let b=1/(v.x*E.y-E.x*v.y);isFinite(b)&&(T.copy(u).multiplyScalar(E.y).addScaledVector(d,-v.y).multiplyScalar(b),y.copy(d).multiplyScalar(v.x).addScaledVector(u,-E.x).multiplyScalar(b),a[m].add(T),a[g].add(T),a[p].add(T),l[m].add(y),l[g].add(y),l[p].add(y))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let m=0,g=A.length;m<g;++m){let p=A[m],b=p.start,R=p.count;for(let j=b,C=b+R;j<C;j+=3)f(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let M=new ve,_=new ve,F=new ve,P=new ve;function N(m){F.fromBufferAttribute(s,m),P.copy(F);let g=a[m];M.copy(g),M.sub(F.multiplyScalar(F.dot(g))).normalize(),_.crossVectors(P,g);let b=_.dot(l[m])<0?-1:1;o.setXYZW(m,M.x,M.y,M.z,b)}for(let m=0,g=A.length;m<g;++m){let p=A[m],b=p.start,R=p.count;for(let j=b,C=b+R;j<C;j+=3)N(e.getX(j+0)),N(e.getX(j+1)),N(e.getX(j+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,v=n.count;h<v;h++)n.setXYZ(h,0,0,0);let s=new ve,r=new ve,o=new ve,a=new ve,l=new ve,c=new ve,u=new ve,d=new ve;if(e)for(let h=0,v=e.count;h<v;h+=3){let E=e.getX(h+0),T=e.getX(h+1),y=e.getX(h+2);s.fromBufferAttribute(t,E),r.fromBufferAttribute(t,T),o.fromBufferAttribute(t,y),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,E),l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,y),a.add(u),l.add(u),c.add(u),n.setXYZ(E,a.x,a.y,a.z),n.setXYZ(T,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let h=0,v=t.count;h<v;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),v=0,E=0;for(let T=0,y=l.length;T<y;T++){a.isInterleavedBufferAttribute?v=l[T]*a.data.stride+a.offset:v=l[T]*u;for(let f=0;f<u;f++)h[E++]=c[v++]}return new Qe(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],v=e(h,n);l.push(v)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let v=c[d];u.push(v.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,v=d.length;h<v;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ul=new Ct,qi=new Ps,zr=new cn,hl=new ve,Br=new ve,Gr=new ve,kr=new ve,ja=new ve,Hr=new ve,fl=new ve,Vr=new ve,_t=class extends Wt{constructor(e=new yt,t=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Hr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(ja.fromBufferAttribute(d,e),o?Hr.addScaledVector(ja,u):Hr.addScaledVector(ja.sub(t),u))}t.add(Hr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(zr.containsPoint(qi.origin)===!1&&(qi.intersectSphere(zr,hl)===null||qi.origin.distanceToSquared(hl)>(e.far-e.near)**2))&&(ul.copy(r).invert(),qi.copy(e.ray).applyMatrix4(ul),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,v=r.drawRange;if(a!==null)if(Array.isArray(o))for(let E=0,T=h.length;E<T;E++){let y=h[E],f=o[y.materialIndex],A=Math.max(y.start,v.start),M=Math.min(a.count,Math.min(y.start+y.count,v.start+v.count));for(let _=A,F=M;_<F;_+=3){let P=a.getX(_),N=a.getX(_+1),m=a.getX(_+2);s=qr(this,f,e,n,c,u,d,P,N,m),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let E=Math.max(0,v.start),T=Math.min(a.count,v.start+v.count);for(let y=E,f=T;y<f;y+=3){let A=a.getX(y),M=a.getX(y+1),_=a.getX(y+2);s=qr(this,o,e,n,c,u,d,A,M,_),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let E=0,T=h.length;E<T;E++){let y=h[E],f=o[y.materialIndex],A=Math.max(y.start,v.start),M=Math.min(l.count,Math.min(y.start+y.count,v.start+v.count));for(let _=A,F=M;_<F;_+=3){let P=_,N=_+1,m=_+2;s=qr(this,f,e,n,c,u,d,P,N,m),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let E=Math.max(0,v.start),T=Math.min(l.count,v.start+v.count);for(let y=E,f=T;y<f;y+=3){let A=y,M=y+1,_=y+2;s=qr(this,o,e,n,c,u,d,A,M,_),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function of(i,e,t,n,s,r,o,a){let l;if(e.side===ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ui,a),l===null)return null;Vr.copy(a),Vr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vr);return c<t.near||c>t.far?null:{distance:c,point:Vr.clone(),object:i}}function qr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Br),i.getVertexPosition(l,Gr),i.getVertexPosition(c,kr);let u=of(i,e,t,n,Br,Gr,kr,fl);if(u){let d=new ve;Ri.getBarycoord(fl,Br,Gr,kr,d),s&&(u.uv=Ri.getInterpolatedAttribute(s,a,l,c,d,new bt)),r&&(u.uv1=Ri.getInterpolatedAttribute(r,a,l,c,d,new bt)),o&&(u.normal=Ri.getInterpolatedAttribute(o,a,l,c,d,new ve),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new ve,materialIndex:0};Ri.getNormal(Br,Gr,kr,h.normal),u.face=h,u.barycoord=d}return u}var qn=class i extends yt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,v=0;E("z","y","x",-1,-1,n,t,e,o,r,0),E("z","y","x",1,-1,n,t,-e,o,r,1),E("x","z","y",1,1,e,n,t,s,o,2),E("x","z","y",1,-1,e,n,-t,s,o,3),E("x","y","z",1,-1,e,t,n,s,r,4),E("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(d,2));function E(T,y,f,A,M,_,F,P,N,m,g){let p=_/N,b=F/m,R=_/2,j=F/2,C=P/2,V=N+1,L=m+1,z=0,B=0,O=new ve;for(let X=0;X<L;X++){let te=X*b-j;for(let U=0;U<V;U++){let q=U*p-R;O[T]=q*A,O[y]=te*M,O[f]=C,c.push(O.x,O.y,O.z),O[T]=0,O[y]=0,O[f]=P>0?1:-1,u.push(O.x,O.y,O.z),d.push(U/N),d.push(1-X/m),z+=1}}for(let X=0;X<m;X++)for(let te=0;te<N;te++){let U=h+te+V*X,q=h+te+V*(X+1),K=h+(te+1)+V*(X+1),se=h+(te+1)+V*X;l.push(U,q,se),l.push(q,K,se),B+=6}a.addGroup(v,B,g),v+=B,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function xn(i){let e={};for(let t=0;t<i.length;t++){let n=rs(i[t]);for(let s in n)e[s]=n[s]}return e}function af(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var hn={clone:rs,merge:xn},cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,St=class extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cf,this.fragmentShader=lf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=af(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},rr=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new ve,dl=new bt,pl=new bt,vn=class extends rr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,dl,pl),t.subVectors(pl,dl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ta*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ws=-90,Es=1,oo=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(ws,Es,e,t);s.layers=this.layers,this.add(s);let r=new vn(ws,Es,e,t);r.layers=this.layers,this.add(r);let o=new vn(ws,Es,e,t);o.layers=this.layers,this.add(o);let a=new vn(ws,Es,e,t);a.layers=this.layers,this.add(a);let l=new vn(ws,Es,e,t);l.layers=this.layers,this.add(l);let c=new vn(ws,Es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=T,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,h,v),e.xr.enabled=E,n.texture.needsPMREMUpdate=!0}},or=class extends Qt{constructor(e=[],t=is,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ao=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new or(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new St({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:gi});r.uniforms.tEquirect.value=t;let o=new _t(s,r),a=t.minFilter;return t.minFilter===rn&&(t.minFilter=Ht),new oo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},sn=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},uf={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ve,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ve),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ve,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ve),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let T of e.hand.values()){let y=t.getJointPose(T,n),f=this._getHandJoint(c,T);y!==null&&(f.matrix.fromArray(y.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=y.radius),f.visible=y!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),v=.02,E=.005;c.inputState.pinching&&h>v+E?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=v-E&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(uf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ji=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ml=new ve,vl=new Pt,gl=new Pt,hf=new ve,xl=new Ct,Wr=new ve,Ya=new cn,yl=new Ct,Ja=new Ps,Di=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qa,this.bindMatrix=new Ct,this.bindMatrixInverse=new Ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wr),this.boundingBox.expandByPoint(Wr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wr),this.boundingSphere.expandByPoint(Wr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ya.copy(this.boundingSphere),Ya.applyMatrix4(s),e.ray.intersectsSphere(Ya)!==!1&&(yl.copy(s).invert(),Ja.copy(e.ray).applyMatrix4(yl),!(this.boundingBox!==null&&Ja.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ja)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qa?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;vl.fromBufferAttribute(s.attributes.skinIndex,e),gl.fromBufferAttribute(s.attributes.skinWeight,e),ml.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=gl.getComponent(r);if(o!==0){let a=vl.getComponent(r);xl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(hf.copy(ml).applyMatrix4(xl),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Oi=class extends Wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},En=class extends Qt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=gn,u=gn,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_l=new Ct,ff=new Ct,Zi=class i{constructor(e=[],t=[]){this.uuid=zs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ct)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ct;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ff;_l.multiplyMatrices(a,t[r]),_l.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new En(t,e,e,un,Tn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Oi),this.bones.push(o),this.boneInverses.push(new Ct().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Xt=class extends Qe{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new Ct,Ml=new Ct,Xr=[],bl=new Vn,df=new Ct,Js=new _t,Zs=new cn,Fi=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,df)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),bl.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(bl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),Zs.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(Zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),e.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),Ml.multiplyMatrices(n,Ts),Js.matrixWorld=Ml,Js.raycast(e,Xr);for(let o=0,a=Xr.length;o<a;o++){let l=Xr[o];l.instanceId=r,l.object=this,t.push(l)}Xr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new En(new Float32Array(s*this.count),s,this.count,Kn,Tn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Za=new ve,pf=new ve,mf=new Tt,Yn=class{constructor(e=new ve(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Za.subVectors(n,t).cross(pf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Za),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mf.getNormalMatrix(e),s=this.coplanarPoint(Za).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new cn,vf=new bt(.5,.5),jr=new ve,Ds=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],v=r[7],E=r[8],T=r[9],y=r[10],f=r[11],A=r[12],M=r[13],_=r[14],F=r[15];if(s[0].setComponents(c-o,v-u,f-E,F-A).normalize(),s[1].setComponents(c+o,v+u,f+E,F+A).normalize(),s[2].setComponents(c+a,v+d,f+T,F+M).normalize(),s[3].setComponents(c-a,v-d,f-T,F-M).normalize(),n)s[4].setComponents(l,h,y,_).normalize(),s[5].setComponents(c-l,v-h,f-y,F-_).normalize();else if(s[4].setComponents(c-l,v-h,f-y,F-_).normalize(),t===Hn)s[5].setComponents(c+l,v+h,f+y,F+_).normalize();else if(t===Ks)s[5].setComponents(l,h,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);let t=vf.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(jr.x=s.normal.x>0?e.max.x:e.min.x,jr.y=s.normal.y>0?e.max.y:e.min.y,jr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var co=class extends Ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sl=new Ct,sc=new Ps,Yr=new cn,Jr=new ve,Nn=class extends Wt{constructor(e=new yt,t=new co){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(s),Yr.radius+=r,e.ray.intersectsSphere(Yr)===!1)return;Sl.copy(s).invert(),sc.copy(e.ray).applyMatrix4(Sl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),v=Math.min(c.count,o.start+o.count);for(let E=h,T=v;E<T;E++){let y=c.getX(E);Jr.fromBufferAttribute(d,y),wl(Jr,y,l,s,e,t,this)}}else{let h=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let E=h,T=v;E<T;E++)Jr.fromBufferAttribute(d,E),wl(Jr,E,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wl(i,e,t,n,s,r,o){let a=sc.distanceSqToPoint(i);if(a<t){let l=new ve;sc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var $i=class extends Qt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qi=class extends Qt{constructor(e,t,n=$n,s,r,o,a=gn,l=gn,c,u=Cs,d=1){if(u!==Cs&&u!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ar=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Os=class i extends yt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,v=2*d+h,E=n*2+r,T=s+1,y=new ve,f=new ve;for(let A=0;A<=E;A++){let M=0,_=0,F=0,P=0;if(A<=n){let g=A/n,p=g*Math.PI/2;_=-u-e*Math.cos(p),F=e*Math.sin(p),P=-e*Math.cos(p),M=g*d}else if(A<=n+r){let g=(A-n)/r;_=-u+g*t,F=e,P=0,M=d+g*h}else{let g=(A-n-r)/n,p=g*Math.PI/2;_=u+e*Math.sin(p),F=e*Math.cos(p),P=e*Math.sin(p),M=d+h+g*d}let N=Math.max(0,Math.min(1,M/v)),m=0;A===0?m=.5/s:A===E&&(m=-.5/s);for(let g=0;g<=s;g++){let p=g/s,b=p*Math.PI*2,R=Math.sin(b),j=Math.cos(b);f.x=-F*j,f.y=_,f.z=F*R,a.push(f.x,f.y,f.z),y.set(-F*j,P,F*R),y.normalize(),l.push(y.x,y.y,y.z),c.push(p+m,N)}if(A>0){let g=(A-1)*T;for(let p=0;p<s;p++){let b=g+p,R=g+p+1,j=A*T+p,C=A*T+p+1;o.push(b,R,j),o.push(R,C,j)}}}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},cr=class i extends yt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new ve,u=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let v=n+d/t*s;c.x=e*Math.cos(v),c.y=e*Math.sin(v),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},lr=class i extends yt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],v=[],E=0,T=[],y=n/2,f=0;A(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(v,2));function A(){let _=new ve,F=new ve,P=0,N=(t-e)/n;for(let m=0;m<=r;m++){let g=[],p=m/r,b=p*(t-e)+e;for(let R=0;R<=s;R++){let j=R/s,C=j*l+a,V=Math.sin(C),L=Math.cos(C);F.x=b*V,F.y=-p*n+y,F.z=b*L,d.push(F.x,F.y,F.z),_.set(V,N,L).normalize(),h.push(_.x,_.y,_.z),v.push(j,1-p),g.push(E++)}T.push(g)}for(let m=0;m<s;m++)for(let g=0;g<r;g++){let p=T[g][m],b=T[g+1][m],R=T[g+1][m+1],j=T[g][m+1];(e>0||g!==0)&&(u.push(p,b,j),P+=3),(t>0||g!==r-1)&&(u.push(b,R,j),P+=3)}c.addGroup(f,P,0),f+=P}function M(_){let F=E,P=new bt,N=new ve,m=0,g=_===!0?e:t,p=_===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,y*p,0),h.push(0,p,0),v.push(.5,.5),E++;let b=E;for(let R=0;R<=s;R++){let C=R/s*l+a,V=Math.cos(C),L=Math.sin(C);N.x=g*L,N.y=y*p,N.z=g*V,d.push(N.x,N.y,N.z),h.push(0,p,0),P.x=V*.5+.5,P.y=L*.5*p+.5,v.push(P.x,P.y),E++}for(let R=0;R<s;R++){let j=F+R,C=b+R;_===!0?u.push(C,C+1,j):u.push(C+1,C,j),m+=3}c.addGroup(f,m,_===!0?1:2),f+=m}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var lo=class i extends yt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let M=new ve,_=new ve,F=new ve;for(let P=0;P<t.length;P+=3)v(t[P+0],M),v(t[P+1],_),v(t[P+2],F),l(M,_,F,A)}function l(A,M,_,F){let P=F+1,N=[];for(let m=0;m<=P;m++){N[m]=[];let g=A.clone().lerp(_,m/P),p=M.clone().lerp(_,m/P),b=P-m;for(let R=0;R<=b;R++)R===0&&m===P?N[m][R]=g:N[m][R]=g.clone().lerp(p,R/b)}for(let m=0;m<P;m++)for(let g=0;g<2*(P-m)-1;g++){let p=Math.floor(g/2);g%2===0?(h(N[m][p+1]),h(N[m+1][p]),h(N[m][p])):(h(N[m][p+1]),h(N[m+1][p+1]),h(N[m+1][p]))}}function c(A){let M=new ve;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(A),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function u(){let A=new ve;for(let M=0;M<r.length;M+=3){A.x=r[M+0],A.y=r[M+1],A.z=r[M+2];let _=y(A)/2/Math.PI+.5,F=f(A)/Math.PI+.5;o.push(_,1-F)}E(),d()}function d(){for(let A=0;A<o.length;A+=6){let M=o[A+0],_=o[A+2],F=o[A+4],P=Math.max(M,_,F),N=Math.min(M,_,F);P>.9&&N<.1&&(M<.2&&(o[A+0]+=1),_<.2&&(o[A+2]+=1),F<.2&&(o[A+4]+=1))}}function h(A){r.push(A.x,A.y,A.z)}function v(A,M){let _=A*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function E(){let A=new ve,M=new ve,_=new ve,F=new ve,P=new bt,N=new bt,m=new bt;for(let g=0,p=0;g<r.length;g+=9,p+=6){A.set(r[g+0],r[g+1],r[g+2]),M.set(r[g+3],r[g+4],r[g+5]),_.set(r[g+6],r[g+7],r[g+8]),P.set(o[p+0],o[p+1]),N.set(o[p+2],o[p+3]),m.set(o[p+4],o[p+5]),F.copy(A).add(M).add(_).divideScalar(3);let b=y(F);T(P,p+0,A,b),T(N,p+2,M,b),T(m,p+4,_,b)}}function T(A,M,_,F){F<0&&A.x===1&&(o[M]=A.x-1),_.x===0&&_.z===0&&(o[M]=F/2/Math.PI+.5)}function y(A){return Math.atan2(A.z,-A.x)}function f(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ki=class i extends lo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var es=class i extends yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,v=[],E=[],T=[],y=[];for(let f=0;f<u;f++){let A=f*h-o;for(let M=0;M<c;M++){let _=M*d-r;E.push(_,-A,0),T.push(0,0,1),y.push(M/a),y.push(1-f/l)}}for(let f=0;f<l;f++)for(let A=0;A<a;A++){let M=A+c*f,_=A+c*(f+1),F=A+1+c*(f+1),P=A+1+c*f;v.push(M,_,P),v.push(_,F,P)}this.setIndex(v),this.setAttribute("position",new zt(E,3)),this.setAttribute("normal",new zt(T,3)),this.setAttribute("uv",new zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var vi=class i extends yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new ve,h=new ve,v=[],E=[],T=[],y=[];for(let f=0;f<=n;f++){let A=[],M=f/n,_=0;f===0&&o===0?_=.5/t:f===n&&l===Math.PI&&(_=-.5/t);for(let F=0;F<=t;F++){let P=F/t;d.x=-e*Math.cos(s+P*r)*Math.sin(o+M*a),d.y=e*Math.cos(o+M*a),d.z=e*Math.sin(s+P*r)*Math.sin(o+M*a),E.push(d.x,d.y,d.z),h.copy(d).normalize(),T.push(h.x,h.y,h.z),y.push(P+_,1-M),A.push(c++)}u.push(A)}for(let f=0;f<n;f++)for(let A=0;A<t;A++){let M=u[f][A+1],_=u[f][A],F=u[f+1][A],P=u[f+1][A+1];(f!==0||o>0)&&v.push(M,_,P),(f!==n-1||l<Math.PI)&&v.push(_,F,P)}this.setIndex(v),this.setAttribute("position",new zt(E,3)),this.setAttribute("normal",new zt(T,3)),this.setAttribute("uv",new zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ur=class i extends yt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new ve,d=new ve,h=new ve;for(let v=0;v<=n;v++)for(let E=0;E<=s;E++){let T=E/s*r,y=v/n*Math.PI*2;d.x=(e+t*Math.cos(y))*Math.cos(T),d.y=(e+t*Math.cos(y))*Math.sin(T),d.z=t*Math.sin(y),a.push(d.x,d.y,d.z),u.x=e*Math.cos(T),u.y=e*Math.sin(T),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(E/s),c.push(v/n)}for(let v=1;v<=n;v++)for(let E=1;E<=s;E++){let T=(s+1)*v+E-1,y=(s+1)*(v-1)+E-1,f=(s+1)*(v-1)+E,A=(s+1)*v+E;o.push(T,y,A),o.push(y,f,A)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var uo=class extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ho=class extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fo=class extends ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ka,endingEnd:Ka}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ec:r=e,a=2*t-n;break;case tc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ec:o=e,l=2*n-t;break;case tc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,v=this._weightNext,E=(n-t)/(s-t),T=E*E,y=T*E,f=-h*y+2*h*T-h*E,A=(1+h)*y+(-1.5-2*h)*T+(-.5+h)*E+1,M=(-1-v)*y+(1.5+v)*T+.5*E,_=v*y-v*T;for(let F=0;F!==a;++F)r[F]=f*o[u+F]+A*o[c+F]+M*o[l+F]+_*o[d+F];return r}},po=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},mo=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zr(t,this.TimeBufferType),this.values=Zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zr(e.times,Array),values:Zr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case to:t=this.InterpolantFactoryMethodLinear;break;case $r:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return to;case this.InterpolantFactoryMethodSmooth:return $r}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&gf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$r,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,h=d-n,v=d+n;for(let E=0;E!==n;++E){let T=t[d+E];if(T!==t[h+E]||T!==t[v+E]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let v=0;v!==n;++v)t[h+v]=t[d+v]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=to;var Ui=class extends In{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=$s;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};vo.prototype.ValueTypeName="color";var go=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};go.prototype.ValueTypeName="number";var xo=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},hr=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}};hr.prototype.ValueTypeName="quaternion";hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends In{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=$s;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};yo.prototype.ValueTypeName="vector";var _o=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let v=c[d],E=c[d+1];if(v.global&&(v.lastIndex=0),v.test(u))return E}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},xu=new _o,Mo=class{constructor(e){this.manager=e!==void 0?e:xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var bo=class extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var $a=new Ct,El=new ve,Tl=new ve,rc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;El.setFromMatrixPosition(e.matrixWorld),t.position.copy(El),Tl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tl),t.updateMatrixWorld(),$a.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($a,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($a)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ns=class extends rr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oc=class extends rc{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fr=class extends bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new oc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Wn=class extends yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var So=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wc="\\[\\]\\.:\\/",xf=new RegExp("["+wc+"]","g"),Ec="[^"+wc+"]",yf="[^"+wc.replace("\\.","")+"]",_f=/((?:WC+[\/:])*)/.source.replace("WC",Ec),Mf=/(WCOD+)?/.source.replace("WCOD",yf),bf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ec),Sf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ec),wf=new RegExp("^"+_f+Mf+bf+Sf+"$"),Ef=["material","materials","bones","map"],ac=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xf,"")}static parseTrackName(e){let t=wf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ef.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=ac;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lv=new Float32Array(1);function Tc(i,e,t,n){let s=Tf(n);switch(t){case xc:return i*e;case Kn:return i*e/s.components*s.byteLength;case zo:return i*e/s.components*s.byteLength;case mr:return i*e*2/s.components*s.byteLength;case Bo:return i*e*2/s.components*s.byteLength;case yc:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case Go:return i*e*4/s.components*s.byteLength;case vr:case gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xr:case yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ho:case qo:return Math.max(i,16)*Math.max(e,8)/4;case ko:case Vo:return Math.max(i,8)*Math.max(e,8)/2;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ea:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ta:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case na:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ia:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ra:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case aa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ca:case la:case ua:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ha:case fa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case da:case pa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tf(i){switch(i){case On:case pc:return{byteLength:1,components:1};case Fs:case mc:case Qn:return{byteLength:2,components:1};case Uo:case No:return{byteLength:2,components:4};case $n:case Fo:case Tn:return{byteLength:4,components:1};case vc:case gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cf(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let v;if(c instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)v=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?v=i.HALF_FLOAT:v=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)v=i.SHORT;else if(c instanceof Uint32Array)v=i.UNSIGNED_INT;else if(c instanceof Int32Array)v=i.INT;else if(c instanceof Int8Array)v=i.BYTE;else if(c instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:v,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((v,E)=>v.start-E.start);let h=0;for(let v=1;v<d.length;v++){let E=d[h],T=d[v];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++h,d[h]=T)}d.length=h+1;for(let v=0,E=d.length;v<E;v++){let T=d[v];i.bufferSubData(c,T.start*u.BYTES_PER_ELEMENT,u,T.start,T.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Rf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lf=`#ifdef USE_ALPHAHASH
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
#endif`,Pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,If=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ff=`#ifdef USE_AOMAP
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
#endif`,Uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nf=`#ifdef USE_BATCHING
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
#endif`,zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hf=`#ifdef USE_IRIDESCENCE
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
#endif`,Vf=`#ifdef USE_BUMPMAP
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qf=`#define PI 3.141592653589793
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
} // validated`,Kf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ed=`vec3 transformedNormal = objectNormal;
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
#endif`,td=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,id=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rd="gl_FragColor = linearToOutputTexel( gl_FragColor );",od=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ad=`#ifdef USE_ENVMAP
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
#endif`,cd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ld=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hd=`#ifdef USE_ENVMAP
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
#endif`,fd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,md=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vd=`#ifdef USE_GRADIENTMAP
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
}`,gd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_d=`uniform bool receiveShadow;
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
#endif`,Md=`#ifdef USE_ENVMAP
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
#endif`,bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Td=`PhysicalMaterial material;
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
#endif`,Ad=`struct PhysicalMaterial {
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
}`,Cd=`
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
#endif`,Rd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ld=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Id=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Od=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ud=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zd=`#if defined( USE_POINTS_UV )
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
#endif`,Bd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qd=`#ifdef USE_MORPHTARGETS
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
#endif`,Wd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$d=`#ifdef USE_NORMALMAP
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
#endif`,Qd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dp=`float getShadowMask() {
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
}`,pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mp=`#ifdef USE_SKINNING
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
#endif`,vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#ifdef USE_TRANSMISSION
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rp=`uniform sampler2D t2D;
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`#include <common>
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
}`,Fp=`#if DEPTH_PACKING == 3200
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
}`,Up=`#define DISTANCE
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
}`,Np=`#define DISTANCE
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`uniform float scale;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Vp=`uniform vec3 diffuse;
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
}`,qp=`#define LAMBERT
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
}`,Wp=`#define LAMBERT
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
}`,Xp=`#define MATCAP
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
}`,jp=`#define MATCAP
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
}`,Yp=`#define NORMAL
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
}`,Jp=`#define NORMAL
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
}`,Zp=`#define PHONG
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
}`,$p=`#define PHONG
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
}`,Qp=`#define STANDARD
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
}`,Kp=`#define STANDARD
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
}`,em=`#define TOON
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
}`,tm=`#define TOON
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
}`,nm=`uniform float size;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 color;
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
}`,om=`uniform float rotation;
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
}`,am=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:Rf,alphahash_pars_fragment:Lf,alphamap_fragment:Pf,alphamap_pars_fragment:If,alphatest_fragment:Df,alphatest_pars_fragment:Of,aomap_fragment:Ff,aomap_pars_fragment:Uf,batching_pars_vertex:Nf,batching_vertex:zf,begin_vertex:Bf,beginnormal_vertex:Gf,bsdfs:kf,iridescence_fragment:Hf,bumpmap_pars_fragment:Vf,clipping_planes_fragment:qf,clipping_planes_pars_fragment:Wf,clipping_planes_pars_vertex:Xf,clipping_planes_vertex:jf,color_fragment:Yf,color_pars_fragment:Jf,color_pars_vertex:Zf,color_vertex:$f,common:Qf,cube_uv_reflection_fragment:Kf,defaultnormal_vertex:ed,displacementmap_pars_vertex:td,displacementmap_vertex:nd,emissivemap_fragment:id,emissivemap_pars_fragment:sd,colorspace_fragment:rd,colorspace_pars_fragment:od,envmap_fragment:ad,envmap_common_pars_fragment:cd,envmap_pars_fragment:ld,envmap_pars_vertex:ud,envmap_physical_pars_fragment:Md,envmap_vertex:hd,fog_vertex:fd,fog_pars_vertex:dd,fog_fragment:pd,fog_pars_fragment:md,gradientmap_pars_fragment:vd,lightmap_pars_fragment:gd,lights_lambert_fragment:xd,lights_lambert_pars_fragment:yd,lights_pars_begin:_d,lights_toon_fragment:bd,lights_toon_pars_fragment:Sd,lights_phong_fragment:wd,lights_phong_pars_fragment:Ed,lights_physical_fragment:Td,lights_physical_pars_fragment:Ad,lights_fragment_begin:Cd,lights_fragment_maps:Rd,lights_fragment_end:Ld,logdepthbuf_fragment:Pd,logdepthbuf_pars_fragment:Id,logdepthbuf_pars_vertex:Dd,logdepthbuf_vertex:Od,map_fragment:Fd,map_pars_fragment:Ud,map_particle_fragment:Nd,map_particle_pars_fragment:zd,metalnessmap_fragment:Bd,metalnessmap_pars_fragment:Gd,morphinstance_vertex:kd,morphcolor_vertex:Hd,morphnormal_vertex:Vd,morphtarget_pars_vertex:qd,morphtarget_vertex:Wd,normal_fragment_begin:Xd,normal_fragment_maps:jd,normal_pars_fragment:Yd,normal_pars_vertex:Jd,normal_vertex:Zd,normalmap_pars_fragment:$d,clearcoat_normal_fragment_begin:Qd,clearcoat_normal_fragment_maps:Kd,clearcoat_pars_fragment:ep,iridescence_pars_fragment:tp,opaque_fragment:np,packing:ip,premultiplied_alpha_fragment:sp,project_vertex:rp,dithering_fragment:op,dithering_pars_fragment:ap,roughnessmap_fragment:cp,roughnessmap_pars_fragment:lp,shadowmap_pars_fragment:up,shadowmap_pars_vertex:hp,shadowmap_vertex:fp,shadowmask_pars_fragment:dp,skinbase_vertex:pp,skinning_pars_vertex:mp,skinning_vertex:vp,skinnormal_vertex:gp,specularmap_fragment:xp,specularmap_pars_fragment:yp,tonemapping_fragment:_p,tonemapping_pars_fragment:Mp,transmission_fragment:bp,transmission_pars_fragment:Sp,uv_pars_fragment:wp,uv_pars_vertex:Ep,uv_vertex:Tp,worldpos_vertex:Ap,background_vert:Cp,background_frag:Rp,backgroundCube_vert:Lp,backgroundCube_frag:Pp,cube_vert:Ip,cube_frag:Dp,depth_vert:Op,depth_frag:Fp,distanceRGBA_vert:Up,distanceRGBA_frag:Np,equirect_vert:zp,equirect_frag:Bp,linedashed_vert:Gp,linedashed_frag:kp,meshbasic_vert:Hp,meshbasic_frag:Vp,meshlambert_vert:qp,meshlambert_frag:Wp,meshmatcap_vert:Xp,meshmatcap_frag:jp,meshnormal_vert:Yp,meshnormal_frag:Jp,meshphong_vert:Zp,meshphong_frag:$p,meshphysical_vert:Qp,meshphysical_frag:Kp,meshtoon_vert:em,meshtoon_frag:tm,points_vert:nm,points_frag:im,shadow_vert:sm,shadow_frag:rm,sprite_vert:om,sprite_frag:am},$e={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},ei={basic:{uniforms:xn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:xn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new xt(0)}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:xn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:xn([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:xn([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new xt(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:xn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:xn([$e.points,$e.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:xn([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:xn([$e.common,$e.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:xn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:xn([$e.sprite,$e.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distanceRGBA:{uniforms:xn([$e.common,$e.displacementmap,{referencePosition:{value:new ve},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distanceRGBA_vert,fragmentShader:Rt.distanceRGBA_frag},shadow:{uniforms:xn([$e.lights,$e.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};ei.physical={uniforms:xn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var ma={r:0,b:0,g:0},os=new Jn,cm=new Ct;function lm(i,e,t,n,s,r,o){let a=new xt(0),l=r===!0?0:1,c,u,d=null,h=0,v=null;function E(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function T(M){let _=!1,F=E(M);F===null?f(a,l):F&&F.isColor&&(f(F,1),_=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,_){let F=E(_);F&&(F.isCubeTexture||F.mapping===dr)?(u===void 0&&(u=new _t(new qn(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:rs(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,N,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),os.copy(_.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),u.material.uniforms.envMap.value=F,u.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cm.makeRotationFromEuler(os)),u.material.toneMapped=Ut.getTransfer(F.colorSpace)!==Nt,(d!==F||h!==F.version||v!==i.toneMapping)&&(u.material.needsUpdate=!0,d=F,h=F.version,v=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):F&&F.isTexture&&(c===void 0&&(c=new _t(new es(2,2),new St({name:"BackgroundMaterial",uniforms:rs(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=F,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ut.getTransfer(F.colorSpace)!==Nt,F.matrixAutoUpdate===!0&&F.updateMatrix(),c.material.uniforms.uvTransform.value.copy(F.matrix),(d!==F||h!==F.version||v!==i.toneMapping)&&(c.material.needsUpdate=!0,d=F,h=F.version,v=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,_){M.getRGB(ma,Sc(i)),n.buffers.color.setClear(ma.r,ma.g,ma.b,_,o)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(a,l)},render:T,addToRenderList:y,dispose:A}}function um(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(p,b,R,j,C){let V=!1,L=d(j,R,b);r!==L&&(r=L,c(r.object)),V=v(p,j,R,C),V&&E(p,j,R,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(p,b,R,j),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return i.createVertexArray()}function c(p){return i.bindVertexArray(p)}function u(p){return i.deleteVertexArray(p)}function d(p,b,R){let j=R.wireframe===!0,C=n[p.id];C===void 0&&(C={},n[p.id]=C);let V=C[b.id];V===void 0&&(V={},C[b.id]=V);let L=V[j];return L===void 0&&(L=h(l()),V[j]=L),L}function h(p){let b=[],R=[],j=[];for(let C=0;C<t;C++)b[C]=0,R[C]=0,j[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:R,attributeDivisors:j,object:p,attributes:{},index:null}}function v(p,b,R,j){let C=r.attributes,V=b.attributes,L=0,z=R.getAttributes();for(let B in z)if(z[B].location>=0){let X=C[B],te=V[B];if(te===void 0&&(B==="instanceMatrix"&&p.instanceMatrix&&(te=p.instanceMatrix),B==="instanceColor"&&p.instanceColor&&(te=p.instanceColor)),X===void 0||X.attribute!==te||te&&X.data!==te.data)return!0;L++}return r.attributesNum!==L||r.index!==j}function E(p,b,R,j){let C={},V=b.attributes,L=0,z=R.getAttributes();for(let B in z)if(z[B].location>=0){let X=V[B];X===void 0&&(B==="instanceMatrix"&&p.instanceMatrix&&(X=p.instanceMatrix),B==="instanceColor"&&p.instanceColor&&(X=p.instanceColor));let te={};te.attribute=X,X&&X.data&&(te.data=X.data),C[B]=te,L++}r.attributes=C,r.attributesNum=L,r.index=j}function T(){let p=r.newAttributes;for(let b=0,R=p.length;b<R;b++)p[b]=0}function y(p){f(p,0)}function f(p,b){let R=r.newAttributes,j=r.enabledAttributes,C=r.attributeDivisors;R[p]=1,j[p]===0&&(i.enableVertexAttribArray(p),j[p]=1),C[p]!==b&&(i.vertexAttribDivisor(p,b),C[p]=b)}function A(){let p=r.newAttributes,b=r.enabledAttributes;for(let R=0,j=b.length;R<j;R++)b[R]!==p[R]&&(i.disableVertexAttribArray(R),b[R]=0)}function M(p,b,R,j,C,V,L){L===!0?i.vertexAttribIPointer(p,b,R,C,V):i.vertexAttribPointer(p,b,R,j,C,V)}function _(p,b,R,j){T();let C=j.attributes,V=R.getAttributes(),L=b.defaultAttributeValues;for(let z in V){let B=V[z];if(B.location>=0){let O=C[z];if(O===void 0&&(z==="instanceMatrix"&&p.instanceMatrix&&(O=p.instanceMatrix),z==="instanceColor"&&p.instanceColor&&(O=p.instanceColor)),O!==void 0){let X=O.normalized,te=O.itemSize,U=e.get(O);if(U===void 0)continue;let q=U.buffer,K=U.type,se=U.bytesPerElement,re=K===i.INT||K===i.UNSIGNED_INT||O.gpuType===Fo;if(O.isInterleavedBufferAttribute){let W=O.data,ee=W.stride,oe=O.offset;if(W.isInstancedInterleavedBuffer){for(let x=0;x<B.locationSize;x++)f(B.location+x,W.meshPerAttribute);p.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let x=0;x<B.locationSize;x++)y(B.location+x);i.bindBuffer(i.ARRAY_BUFFER,q);for(let x=0;x<B.locationSize;x++)M(B.location+x,te/B.locationSize,K,X,ee*se,(oe+te/B.locationSize*x)*se,re)}else{if(O.isInstancedBufferAttribute){for(let W=0;W<B.locationSize;W++)f(B.location+W,O.meshPerAttribute);p.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let W=0;W<B.locationSize;W++)y(B.location+W);i.bindBuffer(i.ARRAY_BUFFER,q);for(let W=0;W<B.locationSize;W++)M(B.location+W,te/B.locationSize,K,X,te*se,te/B.locationSize*W*se,re)}}else if(L!==void 0){let X=L[z];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(B.location,X);break;case 3:i.vertexAttrib3fv(B.location,X);break;case 4:i.vertexAttrib4fv(B.location,X);break;default:i.vertexAttrib1fv(B.location,X)}}}}A()}function F(){m();for(let p in n){let b=n[p];for(let R in b){let j=b[R];for(let C in j)u(j[C].object),delete j[C];delete b[R]}delete n[p]}}function P(p){if(n[p.id]===void 0)return;let b=n[p.id];for(let R in b){let j=b[R];for(let C in j)u(j[C].object),delete j[C];delete b[R]}delete n[p.id]}function N(p){for(let b in n){let R=n[b];if(R[p.id]===void 0)continue;let j=R[p.id];for(let C in j)u(j[C].object),delete j[C];delete R[p.id]}}function m(){g(),o=!0,r!==s&&(r=s,c(r.object))}function g(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:m,resetDefaultState:g,dispose:F,releaseStatesOfGeometry:P,releaseStatesOfProgram:N,initAttributes:T,enableAttribute:y,disableUnusedAttributes:A}}function hm(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let v=0;for(let E=0;E<d;E++)v+=u[E];t.update(v,n,1)}function l(c,u,d,h){if(d===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let E=0;E<c.length;E++)o(c[E],u[E],h[E]);else{v.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let E=0;for(let T=0;T<d;T++)E+=u[T]*h[T];t.update(E,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function fm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==un&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let m=N===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==On&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Tn&&!m)}function l(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=E>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:v,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:y,maxAttributes:f,maxVertexUniforms:A,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:F,maxSamples:P}}function dm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Yn,a=new Tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let v=d.length!==0||h||n!==0||s;return s=h,n=d.length,v},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,v){let E=d.clippingPlanes,T=d.clipIntersection,y=d.clipShadows,f=i.get(d);if(!s||E===null||E.length===0||r&&!y)r?u(null):c();else{let A=r?0:n,M=A*4,_=f.clippingState||null;l.value=_,_=u(E,h,M,v);for(let F=0;F!==M;++F)_[F]=t[F];f.clippingState=_,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,v,E){let T=d!==null?d.length:0,y=null;if(T!==0){if(y=l.value,E!==!0||y===null){let f=v+T*4,A=h.matrixWorldInverse;a.getNormalMatrix(A),(y===null||y.length<f)&&(y=new Float32Array(f));for(let M=0,_=v;M!==T;++M,_+=4)o.copy(d[M]).applyMatrix4(A,a),o.normal.toArray(y,_),y[_+3]=o.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,y}}function pm(i){let e=new WeakMap;function t(o,a){return a===Io?o.mapping=is:a===Do&&(o.mapping=ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Io||a===Do)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ao(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Gs=4,yu=[.125,.215,.35,.446,.526,.582],ls=20,Ac=new ns,_u=new xt,Cc=null,Rc=0,Lc=0,Pc=!1,cs=(1+Math.sqrt(5))/2,Bs=1/cs,Mu=[new ve(-cs,Bs,0),new ve(cs,Bs,0),new ve(-Bs,0,cs),new ve(Bs,0,cs),new ve(0,cs,-Bs),new ve(0,cs,Bs),new ve(-1,1,-1),new ve(1,1,-1),new ve(-1,1,1),new ve(1,1,1)],mm=new ve,xa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=mm}=r;Cc=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cc,Rc,Lc),this._renderer.xr.enabled=Pc,e.scissorTest=!1,va(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cc=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:Qn,format:un,colorSpace:di,depthBuffer:!1},s=bu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vm(r)),this._blurMaterial=gm(r,e,t)}return s}_compileMaterial(e){let t=new _t(this._lodPlanes[0],e);this._renderer.compile(t,Ac)}_sceneToCubeUV(e,t,n,s,r){let l=new vn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,v=d.toneMapping;d.getClearColor(_u),d.toneMapping=yi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let T=new mi({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),y=new _t(new qn,T),f=!1,A=e.background;A?A.isColor&&(T.color.copy(A),e.background=null,f=!0):(T.color.copy(_u),f=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));let F=this._cubeSize;va(s,_*F,M>2?F:0,F,F),d.setRenderTarget(s),f&&d.render(y,l),d.render(e,l)}y.geometry.dispose(),y.material.dispose(),d.toneMapping=v,d.autoClear=h,e.background=A}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===is||e.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Su());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;va(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ac)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mu[(s-r-1)%Mu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new _t(this._lodPlanes[s],c),h=c.uniforms,v=this._sizeLods[n]-1,E=isFinite(r)?Math.PI/(2*v):2*Math.PI/(2*ls-1),T=r/E,y=isFinite(r)?1+Math.floor(u*T):ls;y>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${ls}`);let f=[],A=0;for(let N=0;N<ls;++N){let m=N/T,g=Math.exp(-m*m/2);f.push(g),N===0?A+=g:N<y&&(A+=2*g)}for(let N=0;N<f.length;N++)f[N]=f[N]/A;h.envMap.value=e.texture,h.samples.value=y,h.weights.value=f,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:M}=this;h.dTheta.value=E,h.mipInt.value=M-n;let _=this._sizeLods[s],F=3*_*(s>M-Gs?s-M+Gs:0),P=4*(this._cubeSize-_);va(t,F,P,3*_,2*_),l.setRenderTarget(t),l.render(d,Ac)}};function vm(i){let e=[],t=[],n=[],s=i,r=i-Gs+1+yu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Gs?l=yu[o-i+Gs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],v=6,E=6,T=3,y=2,f=1,A=new Float32Array(T*E*v),M=new Float32Array(y*E*v),_=new Float32Array(f*E*v);for(let P=0;P<v;P++){let N=P%3*2/3-1,m=P>2?0:-1,g=[N,m,0,N+2/3,m,0,N+2/3,m+1,0,N,m,0,N+2/3,m+1,0,N,m+1,0];A.set(g,T*E*P),M.set(h,y*E*P);let p=[P,P,P,P,P,P];_.set(p,f*E*P)}let F=new yt;F.setAttribute("position",new Qe(A,T)),F.setAttribute("uv",new Qe(M,y)),F.setAttribute("faceIndex",new Qe(_,f)),e.push(F),s>Gs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function bu(i,e,t){let n=new Mn(i,e,t);return n.texture.mapping=dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function va(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function gm(i,e,t){let n=new Float32Array(ls),s=new ve(0,1,0);return new St({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Su(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function wu(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function kc(){return`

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
	`}function xm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Io||l===Do,u=l===is||l===ss;if(c||u){let d=e.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new xa(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let v=a.image;return c&&v&&v.height>0||u&&v&&s(v)?(t===null&&(t=new xa(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ym(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Rs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _m(i,e,t,n){let s={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let E in h.attributes)e.remove(h.attributes[E]);h.removeEventListener("dispose",o),delete s[h.id];let v=r.get(h);v&&(e.remove(v),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let v in h)e.update(h[v],i.ARRAY_BUFFER)}function c(d){let h=[],v=d.index,E=d.attributes.position,T=0;if(v!==null){let A=v.array;T=v.version;for(let M=0,_=A.length;M<_;M+=3){let F=A[M+0],P=A[M+1],N=A[M+2];h.push(F,P,P,N,N,F)}}else if(E!==void 0){let A=E.array;T=E.version;for(let M=0,_=A.length/3-1;M<_;M+=3){let F=M+0,P=M+1,N=M+2;h.push(F,P,P,N,N,F)}}else return;let y=new(bc(h)?sr:ir)(h,1);y.version=T;let f=r.get(d);f&&e.remove(f),r.set(d,y)}function u(d){let h=r.get(d);if(h){let v=d.index;v!==null&&h.version<v.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function Mm(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,v){i.drawElements(n,v,r,h*o),t.update(v,n,1)}function c(h,v,E){E!==0&&(i.drawElementsInstanced(n,v,r,h*o,E),t.update(v,n,E))}function u(h,v,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,v,0,r,h,0,E);let y=0;for(let f=0;f<E;f++)y+=v[f];t.update(y,n,1)}function d(h,v,E,T){if(E===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let f=0;f<h.length;f++)c(h[f]/o,v[f],T[f]);else{y.multiDrawElementsInstancedWEBGL(n,v,0,r,h,0,T,0,E);let f=0;for(let A=0;A<E;A++)f+=v[A]*T[A];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function bm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sm(i,e,t){let n=new WeakMap,s=new Pt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let g=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",g)};h!==void 0&&h.texture.dispose();let v=a.morphAttributes.position!==void 0,E=a.morphAttributes.normal!==void 0,T=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],M=0;v===!0&&(M=1),E===!0&&(M=2),T===!0&&(M=3);let _=a.attributes.position.count*M,F=1;_>e.maxTextureSize&&(F=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let P=new Float32Array(_*F*4*d),N=new Yi(P,_,F,d);N.type=Tn,N.needsUpdate=!0;let m=M*4;for(let p=0;p<d;p++){let b=y[p],R=f[p],j=A[p],C=_*F*4*p;for(let V=0;V<b.count;V++){let L=V*m;v===!0&&(s.fromBufferAttribute(b,V),P[C+L+0]=s.x,P[C+L+1]=s.y,P[C+L+2]=s.z,P[C+L+3]=0),E===!0&&(s.fromBufferAttribute(R,V),P[C+L+4]=s.x,P[C+L+5]=s.y,P[C+L+6]=s.z,P[C+L+7]=0),T===!0&&(s.fromBufferAttribute(j,V),P[C+L+8]=s.x,P[C+L+9]=s.y,P[C+L+10]=s.z,P[C+L+11]=j.itemSize===4?s.w:1)}}h={count:d,texture:N,size:new bt(_,F)},n.set(a,h),a.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let v=0;for(let T=0;T<c.length;T++)v+=c[T];let E=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",E),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function wm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Vu=new Qt,Eu=new Qi(1,1),qu=new Yi,Wu=new ro,Xu=new or,Tu=[],Au=[],Cu=new Float32Array(16),Ru=new Float32Array(9),Lu=new Float32Array(4);function Hs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Tu[s];if(r===void 0&&(r=new Float32Array(s),Tu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _a(i,e){let t=Au[e];t===void 0&&(t=new Int32Array(e),Au[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Em(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function Am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function Cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function Rm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Kt(t,n))return;Lu.set(n),i.uniformMatrix2fv(this.addr,!1,Lu),en(t,n)}}function Lm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Kt(t,n))return;Ru.set(n),i.uniformMatrix3fv(this.addr,!1,Ru),en(t,n)}}function Pm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Kt(t,n))return;Cu.set(n),i.uniformMatrix4fv(this.addr,!1,Cu),en(t,n)}}function Im(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function Um(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function Gm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Eu.compareFunction=_c,r=Eu):r=Vu,t.setTexture2D(e||r,s)}function km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wu,s)}function Hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Xu,s)}function Vm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||qu,s)}function qm(i){switch(i){case 5126:return Em;case 35664:return Tm;case 35665:return Am;case 35666:return Cm;case 35674:return Rm;case 35675:return Lm;case 35676:return Pm;case 5124:case 35670:return Im;case 35667:case 35671:return Dm;case 35668:case 35672:return Om;case 35669:case 35673:return Fm;case 5125:return Um;case 36294:return Nm;case 36295:return zm;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Vm}}function Wm(i,e){i.uniform1fv(this.addr,e)}function Xm(i,e){let t=Hs(e,this.size,2);i.uniform2fv(this.addr,t)}function jm(i,e){let t=Hs(e,this.size,3);i.uniform3fv(this.addr,t)}function Ym(i,e){let t=Hs(e,this.size,4);i.uniform4fv(this.addr,t)}function Jm(i,e){let t=Hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zm(i,e){let t=Hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $m(i,e){let t=Hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qm(i,e){i.uniform1iv(this.addr,e)}function Km(i,e){i.uniform2iv(this.addr,e)}function e0(i,e){i.uniform3iv(this.addr,e)}function t0(i,e){i.uniform4iv(this.addr,e)}function n0(i,e){i.uniform1uiv(this.addr,e)}function i0(i,e){i.uniform2uiv(this.addr,e)}function s0(i,e){i.uniform3uiv(this.addr,e)}function r0(i,e){i.uniform4uiv(this.addr,e)}function o0(i,e,t){let n=this.cache,s=e.length,r=_a(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Vu,r[o])}function a0(i,e,t){let n=this.cache,s=e.length,r=_a(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Wu,r[o])}function c0(i,e,t){let n=this.cache,s=e.length,r=_a(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Xu,r[o])}function l0(i,e,t){let n=this.cache,s=e.length,r=_a(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||qu,r[o])}function u0(i){switch(i){case 5126:return Wm;case 35664:return Xm;case 35665:return jm;case 35666:return Ym;case 35674:return Jm;case 35675:return Zm;case 35676:return $m;case 5124:case 35670:return Qm;case 35667:case 35671:return Km;case 35668:case 35672:return e0;case 35669:case 35673:return t0;case 5125:return n0;case 36294:return i0;case 36295:return s0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return l0}}var Dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qm(t.type)}},Oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u0(t.type)}},Fc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ic=/(\w+)(\])?(\[|\.)?/g;function Pu(i,e){i.seq.push(e),i.map[e.id]=e}function h0(i,e,t){let n=i.name,s=n.length;for(Ic.lastIndex=0;;){let r=Ic.exec(n),o=Ic.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pu(t,c===void 0?new Dc(a,i,e):new Oc(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Fc(a),Pu(t,d)),t=d}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);h0(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Iu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var f0=37297,d0=0;function p0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Du=new Tt;function m0(i){Ut._getMatrix(Du,Ut.workingColorSpace,i);let e=`mat3( ${Du.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(i)){case Qs:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ou(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+p0(i.getShaderSource(e),a)}else return r}function v0(i,e){let t=m0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function g0(i,e){let t;switch(e){case Jl:t="Linear";break;case Zl:t="Reinhard";break;case $l:t="Cineon";break;case Ql:t="ACESFilmic";break;case eu:t="AgX";break;case tu:t="Neutral";break;case Kl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ga=new ve;function x0(){Ut.getLuminanceCoefficients(ga);let i=ga.x.toFixed(4),e=ga.y.toFixed(4),t=ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function _0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function M0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function _r(i){return i!==""}function Fu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Uu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var b0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(i){return i.replace(b0,w0)}var S0=new Map;function w0(i,e){let t=Rt[e];if(t===void 0){let n=S0.get(e);if(n!==void 0)t=Rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uc(t)}var E0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(i){return i.replace(E0,T0)}function T0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function A0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===wo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function C0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case is:case ss:e="ENVMAP_TYPE_CUBE";break;case dr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function R0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ss:e="ENVMAP_MODE_REFRACTION";break}return e}function L0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fc:e="ENVMAP_BLENDING_MULTIPLY";break;case jl:e="ENVMAP_BLENDING_MIX";break;case Yl:e="ENVMAP_BLENDING_ADD";break}return e}function P0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function I0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=A0(t),c=C0(t),u=R0(t),d=L0(t),h=P0(t),v=y0(t),E=_0(r),T=s.createProgram(),y,f,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(_r).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(_r).join(`
`),f.length>0&&(f+=`
`)):(y=[zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),f=[zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?Rt.tonemapping_pars_fragment:"",t.toneMapping!==yi?g0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,v0("linearToOutputTexel",t.outputColorSpace),x0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),o=Uc(o),o=Fu(o,t),o=Uu(o,t),a=Uc(a),a=Fu(a,t),a=Uu(a,t),o=Nu(o),a=Nu(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,y=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=A+y+o,_=A+f+a,F=Iu(s,s.VERTEX_SHADER,M),P=Iu(s,s.FRAGMENT_SHADER,_);s.attachShader(T,F),s.attachShader(T,P),t.index0AttributeName!==void 0?s.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(T,0,"position"),s.linkProgram(T);function N(b){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(T)||"",j=s.getShaderInfoLog(F)||"",C=s.getShaderInfoLog(P)||"",V=R.trim(),L=j.trim(),z=C.trim(),B=!0,O=!0;if(s.getProgramParameter(T,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,T,F,P);else{let X=Ou(s,F,"vertex"),te=Ou(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(T,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+V+`
`+X+`
`+te)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(L===""||z==="")&&(O=!1);O&&(b.diagnostics={runnable:B,programLog:V,vertexShader:{log:L,prefix:y},fragmentShader:{log:z,prefix:f}})}s.deleteShader(F),s.deleteShader(P),m=new ks(s,T),g=M0(s,T)}let m;this.getUniforms=function(){return m===void 0&&N(this),m};let g;this.getAttributes=function(){return g===void 0&&N(this),g};let p=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return p===!1&&(p=s.getProgramParameter(T,f0)),p},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d0++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=F,this.fragmentShader=P,this}var D0=0,Nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zc(e),t.set(e,n)),n}},zc=class{constructor(e){this.id=D0++,this.code=e,this.usedTimes=0}};function O0(i,e,t,n,s,r,o){let a=new tr,l=new Nc,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,v=s.precision,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(g){return c.add(g),g===0?"uv":`uv${g}`}function y(g,p,b,R,j){let C=R.fog,V=j.geometry,L=g.isMeshStandardMaterial?R.environment:null,z=(g.isMeshStandardMaterial?t:e).get(g.envMap||L),B=z&&z.mapping===dr?z.image.height:null,O=E[g.type];g.precision!==null&&(v=s.getMaxPrecision(g.precision),v!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",v,"instead."));let X=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,te=X!==void 0?X.length:0,U=0;V.morphAttributes.position!==void 0&&(U=1),V.morphAttributes.normal!==void 0&&(U=2),V.morphAttributes.color!==void 0&&(U=3);let q,K,se,re;if(O){let Me=ei[O];q=Me.vertexShader,K=Me.fragmentShader}else q=g.vertexShader,K=g.fragmentShader,l.update(g),se=l.getVertexShaderID(g),re=l.getFragmentShaderID(g);let W=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),oe=j.isInstancedMesh===!0,x=j.isBatchedMesh===!0,G=!!g.map,I=!!g.matcap,w=!!z,ne=!!g.aoMap,Q=!!g.lightMap,$=!!g.bumpMap,ie=!!g.normalMap,k=!!g.displacementMap,he=!!g.emissiveMap,ge=!!g.metalnessMap,xe=!!g.roughnessMap,Fe=g.anisotropy>0,Y=g.clearcoat>0,D=g.dispersion>0,le=g.iridescence>0,ye=g.sheen>0,Ce=g.transmission>0,we=Fe&&!!g.anisotropyMap,tt=Y&&!!g.clearcoatMap,De=Y&&!!g.clearcoatNormalMap,ke=Y&&!!g.clearcoatRoughnessMap,ue=le&&!!g.iridescenceMap,ze=le&&!!g.iridescenceThicknessMap,Oe=ye&&!!g.sheenColorMap,Re=ye&&!!g.sheenRoughnessMap,Xe=!!g.specularMap,Ie=!!g.specularColorMap,it=!!g.specularIntensityMap,pe=Ce&&!!g.transmissionMap,He=Ce&&!!g.thicknessMap,je=!!g.gradientMap,Ye=!!g.alphaMap,Ue=g.alphaTest>0,Pe=!!g.alphaHash,Ke=!!g.extensions,ce=yi;g.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(ce=i.toneMapping);let _e={shaderID:O,shaderType:g.type,shaderName:g.name,vertexShader:q,fragmentShader:K,defines:g.defines,customVertexShaderID:se,customFragmentShaderID:re,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:v,batching:x,batchingColor:x&&j._colorsTexture!==null,instancing:oe,instancingColor:oe&&j.instanceColor!==null,instancingMorph:oe&&j.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:di,alphaToCoverage:!!g.alphaToCoverage,map:G,matcap:I,envMap:w,envMapMode:w&&z.mapping,envMapCubeUVHeight:B,aoMap:ne,lightMap:Q,bumpMap:$,normalMap:ie,displacementMap:h&&k,emissiveMap:he,normalMapObjectSpace:ie&&g.normalMapType===au,normalMapTangentSpace:ie&&g.normalMapType===ou,metalnessMap:ge,roughnessMap:xe,anisotropy:Fe,anisotropyMap:we,clearcoat:Y,clearcoatMap:tt,clearcoatNormalMap:De,clearcoatRoughnessMap:ke,dispersion:D,iridescence:le,iridescenceMap:ue,iridescenceThicknessMap:ze,sheen:ye,sheenColorMap:Oe,sheenRoughnessMap:Re,specularMap:Xe,specularColorMap:Ie,specularIntensityMap:it,transmission:Ce,transmissionMap:pe,thicknessMap:He,gradientMap:je,opaque:g.transparent===!1&&g.blending===hi&&g.alphaToCoverage===!1,alphaMap:Ye,alphaTest:Ue,alphaHash:Pe,combine:g.combine,mapUv:G&&T(g.map.channel),aoMapUv:ne&&T(g.aoMap.channel),lightMapUv:Q&&T(g.lightMap.channel),bumpMapUv:$&&T(g.bumpMap.channel),normalMapUv:ie&&T(g.normalMap.channel),displacementMapUv:k&&T(g.displacementMap.channel),emissiveMapUv:he&&T(g.emissiveMap.channel),metalnessMapUv:ge&&T(g.metalnessMap.channel),roughnessMapUv:xe&&T(g.roughnessMap.channel),anisotropyMapUv:we&&T(g.anisotropyMap.channel),clearcoatMapUv:tt&&T(g.clearcoatMap.channel),clearcoatNormalMapUv:De&&T(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&T(g.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&T(g.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&T(g.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&T(g.sheenColorMap.channel),sheenRoughnessMapUv:Re&&T(g.sheenRoughnessMap.channel),specularMapUv:Xe&&T(g.specularMap.channel),specularColorMapUv:Ie&&T(g.specularColorMap.channel),specularIntensityMapUv:it&&T(g.specularIntensityMap.channel),transmissionMapUv:pe&&T(g.transmissionMap.channel),thicknessMapUv:He&&T(g.thicknessMap.channel),alphaMapUv:Ye&&T(g.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ie||Fe),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!V.attributes.uv&&(G||Ye),fog:!!C,useFog:g.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:g.flatShading===!0&&g.wireframe===!1,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:j.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:U,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:G&&g.map.isVideoTexture===!0&&Ut.getTransfer(g.map.colorSpace)===Nt,decodeVideoTextureEmissive:he&&g.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(g.emissiveMap.colorSpace)===Nt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Dn,flipSided:g.side===ln,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ke&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&g.extensions.multiDraw===!0||x)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function f(g){let p=[];if(g.shaderID?p.push(g.shaderID):(p.push(g.customVertexShaderID),p.push(g.customFragmentShaderID)),g.defines!==void 0)for(let b in g.defines)p.push(b),p.push(g.defines[b]);return g.isRawShaderMaterial===!1&&(A(p,g),M(p,g),p.push(i.outputColorSpace)),p.push(g.customProgramCacheKey),p.join()}function A(g,p){g.push(p.precision),g.push(p.outputColorSpace),g.push(p.envMapMode),g.push(p.envMapCubeUVHeight),g.push(p.mapUv),g.push(p.alphaMapUv),g.push(p.lightMapUv),g.push(p.aoMapUv),g.push(p.bumpMapUv),g.push(p.normalMapUv),g.push(p.displacementMapUv),g.push(p.emissiveMapUv),g.push(p.metalnessMapUv),g.push(p.roughnessMapUv),g.push(p.anisotropyMapUv),g.push(p.clearcoatMapUv),g.push(p.clearcoatNormalMapUv),g.push(p.clearcoatRoughnessMapUv),g.push(p.iridescenceMapUv),g.push(p.iridescenceThicknessMapUv),g.push(p.sheenColorMapUv),g.push(p.sheenRoughnessMapUv),g.push(p.specularMapUv),g.push(p.specularColorMapUv),g.push(p.specularIntensityMapUv),g.push(p.transmissionMapUv),g.push(p.thicknessMapUv),g.push(p.combine),g.push(p.fogExp2),g.push(p.sizeAttenuation),g.push(p.morphTargetsCount),g.push(p.morphAttributeCount),g.push(p.numDirLights),g.push(p.numPointLights),g.push(p.numSpotLights),g.push(p.numSpotLightMaps),g.push(p.numHemiLights),g.push(p.numRectAreaLights),g.push(p.numDirLightShadows),g.push(p.numPointLightShadows),g.push(p.numSpotLightShadows),g.push(p.numSpotLightShadowsWithMaps),g.push(p.numLightProbes),g.push(p.shadowMapType),g.push(p.toneMapping),g.push(p.numClippingPlanes),g.push(p.numClipIntersection),g.push(p.depthPacking)}function M(g,p){a.disableAll(),p.supportsVertexTextures&&a.enable(0),p.instancing&&a.enable(1),p.instancingColor&&a.enable(2),p.instancingMorph&&a.enable(3),p.matcap&&a.enable(4),p.envMap&&a.enable(5),p.normalMapObjectSpace&&a.enable(6),p.normalMapTangentSpace&&a.enable(7),p.clearcoat&&a.enable(8),p.iridescence&&a.enable(9),p.alphaTest&&a.enable(10),p.vertexColors&&a.enable(11),p.vertexAlphas&&a.enable(12),p.vertexUv1s&&a.enable(13),p.vertexUv2s&&a.enable(14),p.vertexUv3s&&a.enable(15),p.vertexTangents&&a.enable(16),p.anisotropy&&a.enable(17),p.alphaHash&&a.enable(18),p.batching&&a.enable(19),p.dispersion&&a.enable(20),p.batchingColor&&a.enable(21),p.gradientMap&&a.enable(22),g.push(a.mask),a.disableAll(),p.fog&&a.enable(0),p.useFog&&a.enable(1),p.flatShading&&a.enable(2),p.logarithmicDepthBuffer&&a.enable(3),p.reversedDepthBuffer&&a.enable(4),p.skinning&&a.enable(5),p.morphTargets&&a.enable(6),p.morphNormals&&a.enable(7),p.morphColors&&a.enable(8),p.premultipliedAlpha&&a.enable(9),p.shadowMapEnabled&&a.enable(10),p.doubleSided&&a.enable(11),p.flipSided&&a.enable(12),p.useDepthPacking&&a.enable(13),p.dithering&&a.enable(14),p.transmission&&a.enable(15),p.sheen&&a.enable(16),p.opaque&&a.enable(17),p.pointsUvs&&a.enable(18),p.decodeVideoTexture&&a.enable(19),p.decodeVideoTextureEmissive&&a.enable(20),p.alphaToCoverage&&a.enable(21),g.push(a.mask)}function _(g){let p=E[g.type],b;if(p){let R=ei[p];b=hn.clone(R.uniforms)}else b=g.uniforms;return b}function F(g,p){let b;for(let R=0,j=u.length;R<j;R++){let C=u[R];if(C.cacheKey===p){b=C,++b.usedTimes;break}}return b===void 0&&(b=new I0(i,p,g,r),u.push(b)),b}function P(g){if(--g.usedTimes===0){let p=u.indexOf(g);u[p]=u[u.length-1],u.pop(),g.destroy()}}function N(g){l.remove(g)}function m(){l.dispose()}return{getParameters:y,getProgramCacheKey:f,getUniforms:_,acquireProgram:F,releaseProgram:P,releaseShaderCache:N,programs:u,dispose:m}}function F0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function U0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Bu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,h,v,E,T,y){let f=i[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:v,groupOrder:E,renderOrder:d.renderOrder,z:T,group:y},i[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=v,f.groupOrder=E,f.renderOrder=d.renderOrder,f.z=T,f.group=y),e++,f}function a(d,h,v,E,T,y){let f=o(d,h,v,E,T,y);v.transmission>0?n.push(f):v.transparent===!0?s.push(f):t.push(f)}function l(d,h,v,E,T,y){let f=o(d,h,v,E,T,y);v.transmission>0?n.unshift(f):v.transparent===!0?s.unshift(f):t.unshift(f)}function c(d,h){t.length>1&&t.sort(d||U0),n.length>1&&n.sort(h||Bu),s.length>1&&s.sort(h||Bu)}function u(){for(let d=e,h=i.length;d<h;d++){let v=i[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function N0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Gu,i.set(n,[o])):s>=r.length?(o=new Gu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function z0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ve,color:new xt};break;case"SpotLight":t={position:new ve,direction:new ve,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ve,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ve,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new ve,halfWidth:new ve,halfHeight:new ve};break}return i[e.id]=t,t}}}function B0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var G0=0;function k0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function H0(i){let e=new z0,t=B0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ve);let s=new ve,r=new Ct,o=new Ct;function a(c){let u=0,d=0,h=0;for(let g=0;g<9;g++)n.probe[g].set(0,0,0);let v=0,E=0,T=0,y=0,f=0,A=0,M=0,_=0,F=0,P=0,N=0;c.sort(k0);for(let g=0,p=c.length;g<p;g++){let b=c[g],R=b.color,j=b.intensity,C=b.distance,V=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=R.r*j,d+=R.g*j,h+=R.b*j;else if(b.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(b.sh.coefficients[L],j);N++}else if(b.isDirectionalLight){let L=e.get(b);if(L.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let z=b.shadow,B=t.get(b);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.directionalShadow[v]=B,n.directionalShadowMap[v]=V,n.directionalShadowMatrix[v]=b.shadow.matrix,A++}n.directional[v]=L,v++}else if(b.isSpotLight){let L=e.get(b);L.position.setFromMatrixPosition(b.matrixWorld),L.color.copy(R).multiplyScalar(j),L.distance=C,L.coneCos=Math.cos(b.angle),L.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),L.decay=b.decay,n.spot[T]=L;let z=b.shadow;if(b.map&&(n.spotLightMap[F]=b.map,F++,z.updateMatrices(b),b.castShadow&&P++),n.spotLightMatrix[T]=z.matrix,b.castShadow){let B=t.get(b);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.spotShadow[T]=B,n.spotShadowMap[T]=V,_++}T++}else if(b.isRectAreaLight){let L=e.get(b);L.color.copy(R).multiplyScalar(j),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),n.rectArea[y]=L,y++}else if(b.isPointLight){let L=e.get(b);if(L.color.copy(b.color).multiplyScalar(b.intensity),L.distance=b.distance,L.decay=b.decay,b.castShadow){let z=b.shadow,B=t.get(b);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,B.shadowCameraNear=z.camera.near,B.shadowCameraFar=z.camera.far,n.pointShadow[E]=B,n.pointShadowMap[E]=V,n.pointShadowMatrix[E]=b.shadow.matrix,M++}n.point[E]=L,E++}else if(b.isHemisphereLight){let L=e.get(b);L.skyColor.copy(b.color).multiplyScalar(j),L.groundColor.copy(b.groundColor).multiplyScalar(j),n.hemi[f]=L,f++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let m=n.hash;(m.directionalLength!==v||m.pointLength!==E||m.spotLength!==T||m.rectAreaLength!==y||m.hemiLength!==f||m.numDirectionalShadows!==A||m.numPointShadows!==M||m.numSpotShadows!==_||m.numSpotMaps!==F||m.numLightProbes!==N)&&(n.directional.length=v,n.spot.length=T,n.rectArea.length=y,n.point.length=E,n.hemi.length=f,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+F-P,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=N,m.directionalLength=v,m.pointLength=E,m.spotLength=T,m.rectAreaLength=y,m.hemiLength=f,m.numDirectionalShadows=A,m.numPointShadows=M,m.numSpotShadows=_,m.numSpotMaps=F,m.numLightProbes=N,n.version=G0++)}function l(c,u){let d=0,h=0,v=0,E=0,T=0,y=u.matrixWorldInverse;for(let f=0,A=c.length;f<A;f++){let M=c[f];if(M.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(y),d++}else if(M.isSpotLight){let _=n.spot[v];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(y),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(y),v++}else if(M.isRectAreaLight){let _=n.rectArea[E];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(y),o.identity(),r.copy(M.matrixWorld),r.premultiply(y),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),E++}else if(M.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(y),h++}else if(M.isHemisphereLight){let _=n.hemi[T];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(y),T++}}}return{setup:a,setupView:l,state:n}}function ku(i){let e=new H0(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function V0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ku(i),e.set(s,[a])):r>=o.length?(a=new ku(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W0=`uniform sampler2D shadow_pass;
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
}`;function X0(i,e,t){let n=new Ds,s=new bt,r=new bt,o=new Pt,a=new uo({depthPacking:ru}),l=new ho,c={},u=t.maxTextureSize,d={[ui]:ln,[ln]:ui,[Dn]:Dn},h=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:q0,fragmentShader:W0}),v=h.clone();v.defines.HORIZONTAL_PASS=1;let E=new yt;E.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new _t(E,h),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lc;let f=this.type;this.render=function(P,N,m){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||P.length===0)return;let g=i.getRenderTarget(),p=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),R=i.state;R.setBlending(gi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let j=f!==Zn&&this.type===Zn,C=f===Zn&&this.type!==Zn;for(let V=0,L=P.length;V<L;V++){let z=P[V],B=z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let O=B.getFrameExtents();if(s.multiply(O),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,B.mapSize.y=r.y)),B.map===null||j===!0||C===!0){let te=this.type!==Zn?{minFilter:gn,magFilter:gn}:{};B.map!==null&&B.map.dispose(),B.map=new Mn(s.x,s.y,te),B.map.texture.name=z.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let X=B.getViewportCount();for(let te=0;te<X;te++){let U=B.getViewport(te);o.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),R.viewport(o),B.updateMatrices(z,te),n=B.getFrustum(),_(N,m,B.camera,z,this.type)}B.isPointLightShadow!==!0&&this.type===Zn&&A(B,m),B.needsUpdate=!1}f=this.type,y.needsUpdate=!1,i.setRenderTarget(g,p,b)};function A(P,N){let m=e.update(T);h.defines.VSM_SAMPLES!==P.blurSamples&&(h.defines.VSM_SAMPLES=P.blurSamples,v.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,v.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Mn(s.x,s.y)),h.uniforms.shadow_pass.value=P.map.texture,h.uniforms.resolution.value=P.mapSize,h.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(N,null,m,h,T,null),v.uniforms.shadow_pass.value=P.mapPass.texture,v.uniforms.resolution.value=P.mapSize,v.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(N,null,m,v,T,null)}function M(P,N,m,g){let p=null,b=m.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(b!==void 0)p=b;else if(p=m.isPointLight===!0?l:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let R=p.uuid,j=N.uuid,C=c[R];C===void 0&&(C={},c[R]=C);let V=C[j];V===void 0&&(V=p.clone(),C[j]=V,N.addEventListener("dispose",F)),p=V}if(p.visible=N.visible,p.wireframe=N.wireframe,g===Zn?p.side=N.shadowSide!==null?N.shadowSide:N.side:p.side=N.shadowSide!==null?N.shadowSide:d[N.side],p.alphaMap=N.alphaMap,p.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,p.map=N.map,p.clipShadows=N.clipShadows,p.clippingPlanes=N.clippingPlanes,p.clipIntersection=N.clipIntersection,p.displacementMap=N.displacementMap,p.displacementScale=N.displacementScale,p.displacementBias=N.displacementBias,p.wireframeLinewidth=N.wireframeLinewidth,p.linewidth=N.linewidth,m.isPointLight===!0&&p.isMeshDistanceMaterial===!0){let R=i.properties.get(p);R.light=m}return p}function _(P,N,m,g,p){if(P.visible===!1)return;if(P.layers.test(N.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&p===Zn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,P.matrixWorld);let j=e.update(P),C=P.material;if(Array.isArray(C)){let V=j.groups;for(let L=0,z=V.length;L<z;L++){let B=V[L],O=C[B.materialIndex];if(O&&O.visible){let X=M(P,O,g,p);P.onBeforeShadow(i,P,N,m,j,X,B),i.renderBufferDirect(m,null,j,X,P,B),P.onAfterShadow(i,P,N,m,j,X,B)}}}else if(C.visible){let V=M(P,C,g,p);P.onBeforeShadow(i,P,N,m,j,V,null),i.renderBufferDirect(m,null,j,V,P,null),P.onAfterShadow(i,P,N,m,j,V,null)}}let R=P.children;for(let j=0,C=R.length;j<C;j++)_(R[j],N,m,g,p)}function F(P){P.target.removeEventListener("dispose",F);for(let m in c){let g=c[m],p=P.target.uuid;p in g&&(g[p].dispose(),delete g[p])}}}var j0={[Eo]:To,[Ao]:Lo,[Co]:Po,[ji]:Ro,[To]:Eo,[Lo]:Ao,[Po]:Co,[Ro]:ji};function Y0(i,e){function t(){let pe=!1,He=new Pt,je=null,Ye=new Pt(0,0,0,0);return{setMask:function(Ue){je!==Ue&&!pe&&(i.colorMask(Ue,Ue,Ue,Ue),je=Ue)},setLocked:function(Ue){pe=Ue},setClear:function(Ue,Pe,Ke,ce,_e){_e===!0&&(Ue*=ce,Pe*=ce,Ke*=ce),He.set(Ue,Pe,Ke,ce),Ye.equals(He)===!1&&(i.clearColor(Ue,Pe,Ke,ce),Ye.copy(He))},reset:function(){pe=!1,je=null,Ye.set(-1,0,0,0)}}}function n(){let pe=!1,He=!1,je=null,Ye=null,Ue=null;return{setReversed:function(Pe){if(He!==Pe){let Ke=e.get("EXT_clip_control");Pe?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),He=Pe;let ce=Ue;Ue=null,this.setClear(ce)}},getReversed:function(){return He},setTest:function(Pe){Pe?W(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(Pe){je!==Pe&&!pe&&(i.depthMask(Pe),je=Pe)},setFunc:function(Pe){if(He&&(Pe=j0[Pe]),Ye!==Pe){switch(Pe){case Eo:i.depthFunc(i.NEVER);break;case To:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case Co:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Lo:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ye=Pe}},setLocked:function(Pe){pe=Pe},setClear:function(Pe){Ue!==Pe&&(He&&(Pe=1-Pe),i.clearDepth(Pe),Ue=Pe)},reset:function(){pe=!1,je=null,Ye=null,Ue=null,He=!1}}}function s(){let pe=!1,He=null,je=null,Ye=null,Ue=null,Pe=null,Ke=null,ce=null,_e=null;return{setTest:function(Me){pe||(Me?W(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(Me){He!==Me&&!pe&&(i.stencilMask(Me),He=Me)},setFunc:function(Me,Ne,Be){(je!==Me||Ye!==Ne||Ue!==Be)&&(i.stencilFunc(Me,Ne,Be),je=Me,Ye=Ne,Ue=Be)},setOp:function(Me,Ne,Be){(Pe!==Me||Ke!==Ne||ce!==Be)&&(i.stencilOp(Me,Ne,Be),Pe=Me,Ke=Ne,ce=Be)},setLocked:function(Me){pe=Me},setClear:function(Me){_e!==Me&&(i.clearStencil(Me),_e=Me)},reset:function(){pe=!1,He=null,je=null,Ye=null,Ue=null,Pe=null,Ke=null,ce=null,_e=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,v=[],E=null,T=!1,y=null,f=null,A=null,M=null,_=null,F=null,P=null,N=new xt(0,0,0),m=0,g=!1,p=null,b=null,R=null,j=null,C=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,z=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),L=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),L=z>=2);let O=null,X={},te=i.getParameter(i.SCISSOR_BOX),U=i.getParameter(i.VIEWPORT),q=new Pt().fromArray(te),K=new Pt().fromArray(U);function se(pe,He,je,Ye){let Ue=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(pe,Pe),i.texParameteri(pe,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(pe,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<je;Ke++)pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?i.texImage3D(He,0,i.RGBA,1,1,Ye,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(He+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return Pe}let re={};re[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(ji),$(!1),ie(cc),W(i.CULL_FACE),ne(gi);function W(pe){u[pe]!==!0&&(i.enable(pe),u[pe]=!0)}function ee(pe){u[pe]!==!1&&(i.disable(pe),u[pe]=!1)}function oe(pe,He){return d[pe]!==He?(i.bindFramebuffer(pe,He),d[pe]=He,pe===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=He),pe===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=He),!0):!1}function x(pe,He){let je=v,Ye=!1;if(pe){je=h.get(He),je===void 0&&(je=[],h.set(He,je));let Ue=pe.textures;if(je.length!==Ue.length||je[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,Ke=Ue.length;Pe<Ke;Pe++)je[Pe]=i.COLOR_ATTACHMENT0+Pe;je.length=Ue.length,Ye=!0}}else je[0]!==i.BACK&&(je[0]=i.BACK,Ye=!0);Ye&&i.drawBuffers(je)}function G(pe){return E!==pe?(i.useProgram(pe),E=pe,!0):!1}let I={[Pi]:i.FUNC_ADD,[Ll]:i.FUNC_SUBTRACT,[Pl]:i.FUNC_REVERSE_SUBTRACT};I[Il]=i.MIN,I[Dl]=i.MAX;let w={[Ol]:i.ZERO,[Fl]:i.ONE,[Ul]:i.SRC_COLOR,[Qr]:i.SRC_ALPHA,[Hl]:i.SRC_ALPHA_SATURATE,[Gl]:i.DST_COLOR,[zl]:i.DST_ALPHA,[Nl]:i.ONE_MINUS_SRC_COLOR,[Kr]:i.ONE_MINUS_SRC_ALPHA,[kl]:i.ONE_MINUS_DST_COLOR,[Bl]:i.ONE_MINUS_DST_ALPHA,[Vl]:i.CONSTANT_COLOR,[ql]:i.ONE_MINUS_CONSTANT_COLOR,[Wl]:i.CONSTANT_ALPHA,[Xl]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(pe,He,je,Ye,Ue,Pe,Ke,ce,_e,Me){if(pe===gi){T===!0&&(ee(i.BLEND),T=!1);return}if(T===!1&&(W(i.BLEND),T=!0),pe!==Rl){if(pe!==y||Me!==g){if((f!==Pi||_!==Pi)&&(i.blendEquation(i.FUNC_ADD),f=Pi,_=Pi),Me)switch(pe){case hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xi:i.blendFunc(i.ONE,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",pe);break}else switch(pe){case hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",pe);break}A=null,M=null,F=null,P=null,N.set(0,0,0),m=0,y=pe,g=Me}return}Ue=Ue||He,Pe=Pe||je,Ke=Ke||Ye,(He!==f||Ue!==_)&&(i.blendEquationSeparate(I[He],I[Ue]),f=He,_=Ue),(je!==A||Ye!==M||Pe!==F||Ke!==P)&&(i.blendFuncSeparate(w[je],w[Ye],w[Pe],w[Ke]),A=je,M=Ye,F=Pe,P=Ke),(ce.equals(N)===!1||_e!==m)&&(i.blendColor(ce.r,ce.g,ce.b,_e),N.copy(ce),m=_e),y=pe,g=!1}function Q(pe,He){pe.side===Dn?ee(i.CULL_FACE):W(i.CULL_FACE);let je=pe.side===ln;He&&(je=!je),$(je),pe.blending===hi&&pe.transparent===!1?ne(gi):ne(pe.blending,pe.blendEquation,pe.blendSrc,pe.blendDst,pe.blendEquationAlpha,pe.blendSrcAlpha,pe.blendDstAlpha,pe.blendColor,pe.blendAlpha,pe.premultipliedAlpha),o.setFunc(pe.depthFunc),o.setTest(pe.depthTest),o.setMask(pe.depthWrite),r.setMask(pe.colorWrite);let Ye=pe.stencilWrite;a.setTest(Ye),Ye&&(a.setMask(pe.stencilWriteMask),a.setFunc(pe.stencilFunc,pe.stencilRef,pe.stencilFuncMask),a.setOp(pe.stencilFail,pe.stencilZFail,pe.stencilZPass)),he(pe.polygonOffset,pe.polygonOffsetFactor,pe.polygonOffsetUnits),pe.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(pe){p!==pe&&(pe?i.frontFace(i.CW):i.frontFace(i.CCW),p=pe)}function ie(pe){pe!==Al?(W(i.CULL_FACE),pe!==b&&(pe===cc?i.cullFace(i.BACK):pe===Cl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),b=pe}function k(pe){pe!==R&&(L&&i.lineWidth(pe),R=pe)}function he(pe,He,je){pe?(W(i.POLYGON_OFFSET_FILL),(j!==He||C!==je)&&(i.polygonOffset(He,je),j=He,C=je)):ee(i.POLYGON_OFFSET_FILL)}function ge(pe){pe?W(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function xe(pe){pe===void 0&&(pe=i.TEXTURE0+V-1),O!==pe&&(i.activeTexture(pe),O=pe)}function Fe(pe,He,je){je===void 0&&(O===null?je=i.TEXTURE0+V-1:je=O);let Ye=X[je];Ye===void 0&&(Ye={type:void 0,texture:void 0},X[je]=Ye),(Ye.type!==pe||Ye.texture!==He)&&(O!==je&&(i.activeTexture(je),O=je),i.bindTexture(pe,He||re[pe]),Ye.type=pe,Ye.texture=He)}function Y(){let pe=X[O];pe!==void 0&&pe.type!==void 0&&(i.bindTexture(pe.type,null),pe.type=void 0,pe.texture=void 0)}function D(){try{i.compressedTexImage2D(...arguments)}catch(pe){console.error("THREE.WebGLState:",pe)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(pe){console.error("THREE.WebGLState:",pe)}}function ye(){try{i.texSubImage2D(...arguments)}catch(pe){console.error("THREE.WebGLState:",pe)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(pe){console.error("THREE.WebGLState:",pe)}}function we(){try{i.compressedTexSubImage2D(...arguments)}catch(pe){console.error("THREE.WebGLState:",pe)}}function tt(){try{i.compressedTexSubImage3D(...arguments)}catch(pe){console.error("THREE.WebGLState:",pe)}}function De(){try{i.texStorage2D(...arguments)}catch(pe){console.error("THREE.WebGLState:",pe)}}function ke(){try{i.texStorage3D(...arguments)}catch(pe){console.error("THREE.WebGLState:",pe)}}function ue(){try{i.texImage2D(...arguments)}catch(pe){console.error("THREE.WebGLState:",pe)}}function ze(){try{i.texImage3D(...arguments)}catch(pe){console.error("THREE.WebGLState:",pe)}}function Oe(pe){q.equals(pe)===!1&&(i.scissor(pe.x,pe.y,pe.z,pe.w),q.copy(pe))}function Re(pe){K.equals(pe)===!1&&(i.viewport(pe.x,pe.y,pe.z,pe.w),K.copy(pe))}function Xe(pe,He){let je=c.get(He);je===void 0&&(je=new WeakMap,c.set(He,je));let Ye=je.get(pe);Ye===void 0&&(Ye=i.getUniformBlockIndex(He,pe.name),je.set(pe,Ye))}function Ie(pe,He){let Ye=c.get(He).get(pe);l.get(He)!==Ye&&(i.uniformBlockBinding(He,Ye,pe.__bindingPointIndex),l.set(He,Ye))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},O=null,X={},d={},h=new WeakMap,v=[],E=null,T=!1,y=null,f=null,A=null,M=null,_=null,F=null,P=null,N=new xt(0,0,0),m=0,g=!1,p=null,b=null,R=null,j=null,C=null,q.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:ee,bindFramebuffer:oe,drawBuffers:x,useProgram:G,setBlending:ne,setMaterial:Q,setFlipSided:$,setCullFace:ie,setLineWidth:k,setPolygonOffset:he,setScissorTest:ge,activeTexture:xe,bindTexture:Fe,unbindTexture:Y,compressedTexImage2D:D,compressedTexImage3D:le,texImage2D:ue,texImage3D:ze,updateUBOMapping:Xe,uniformBlockBinding:Ie,texStorage2D:De,texStorage3D:ke,texSubImage2D:ye,texSubImage3D:Ce,compressedTexSubImage2D:we,compressedTexSubImage3D:tt,scissor:Oe,viewport:Re,reset:it}}function J0(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,u=new WeakMap,d,h=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(Y,D){return v?new OffscreenCanvas(Y,D):er("canvas")}function T(Y,D,le){let ye=1,Ce=Fe(Y);if((Ce.width>le||Ce.height>le)&&(ye=le/Math.max(Ce.width,Ce.height)),ye<1)if(typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Y instanceof ImageBitmap||typeof VideoFrame<"u"&&Y instanceof VideoFrame){let we=Math.floor(ye*Ce.width),tt=Math.floor(ye*Ce.height);d===void 0&&(d=E(we,tt));let De=D?E(we,tt):d;return De.width=we,De.height=tt,De.getContext("2d").drawImage(Y,0,0,we,tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ce.width+"x"+Ce.height+") to ("+we+"x"+tt+")."),De}else return"data"in Y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ce.width+"x"+Ce.height+")."),Y;return Y}function y(Y){return Y.generateMipmaps}function f(Y){i.generateMipmap(Y)}function A(Y){return Y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Y.isWebGL3DRenderTarget?i.TEXTURE_3D:Y.isWebGLArrayRenderTarget||Y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(Y,D,le,ye,Ce=!1){if(Y!==null){if(i[Y]!==void 0)return i[Y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Y+"'")}let we=D;if(D===i.RED&&(le===i.FLOAT&&(we=i.R32F),le===i.HALF_FLOAT&&(we=i.R16F),le===i.UNSIGNED_BYTE&&(we=i.R8)),D===i.RED_INTEGER&&(le===i.UNSIGNED_BYTE&&(we=i.R8UI),le===i.UNSIGNED_SHORT&&(we=i.R16UI),le===i.UNSIGNED_INT&&(we=i.R32UI),le===i.BYTE&&(we=i.R8I),le===i.SHORT&&(we=i.R16I),le===i.INT&&(we=i.R32I)),D===i.RG&&(le===i.FLOAT&&(we=i.RG32F),le===i.HALF_FLOAT&&(we=i.RG16F),le===i.UNSIGNED_BYTE&&(we=i.RG8)),D===i.RG_INTEGER&&(le===i.UNSIGNED_BYTE&&(we=i.RG8UI),le===i.UNSIGNED_SHORT&&(we=i.RG16UI),le===i.UNSIGNED_INT&&(we=i.RG32UI),le===i.BYTE&&(we=i.RG8I),le===i.SHORT&&(we=i.RG16I),le===i.INT&&(we=i.RG32I)),D===i.RGB_INTEGER&&(le===i.UNSIGNED_BYTE&&(we=i.RGB8UI),le===i.UNSIGNED_SHORT&&(we=i.RGB16UI),le===i.UNSIGNED_INT&&(we=i.RGB32UI),le===i.BYTE&&(we=i.RGB8I),le===i.SHORT&&(we=i.RGB16I),le===i.INT&&(we=i.RGB32I)),D===i.RGBA_INTEGER&&(le===i.UNSIGNED_BYTE&&(we=i.RGBA8UI),le===i.UNSIGNED_SHORT&&(we=i.RGBA16UI),le===i.UNSIGNED_INT&&(we=i.RGBA32UI),le===i.BYTE&&(we=i.RGBA8I),le===i.SHORT&&(we=i.RGBA16I),le===i.INT&&(we=i.RGBA32I)),D===i.RGB&&(le===i.UNSIGNED_INT_5_9_9_9_REV&&(we=i.RGB9_E5),le===i.UNSIGNED_INT_10F_11F_11F_REV&&(we=i.R11F_G11F_B10F)),D===i.RGBA){let tt=Ce?Qs:Ut.getTransfer(ye);le===i.FLOAT&&(we=i.RGBA32F),le===i.HALF_FLOAT&&(we=i.RGBA16F),le===i.UNSIGNED_BYTE&&(we=tt===Nt?i.SRGB8_ALPHA8:i.RGBA8),le===i.UNSIGNED_SHORT_4_4_4_4&&(we=i.RGBA4),le===i.UNSIGNED_SHORT_5_5_5_1&&(we=i.RGB5_A1)}return(we===i.R16F||we===i.R32F||we===i.RG16F||we===i.RG32F||we===i.RGBA16F||we===i.RGBA32F)&&e.get("EXT_color_buffer_float"),we}function _(Y,D){let le;return Y?D===null||D===$n||D===Us?le=i.DEPTH24_STENCIL8:D===Tn?le=i.DEPTH32F_STENCIL8:D===Fs&&(le=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===$n||D===Us?le=i.DEPTH_COMPONENT24:D===Tn?le=i.DEPTH_COMPONENT32F:D===Fs&&(le=i.DEPTH_COMPONENT16),le}function F(Y,D){return y(Y)===!0||Y.isFramebufferTexture&&Y.minFilter!==gn&&Y.minFilter!==Ht?Math.log2(Math.max(D.width,D.height))+1:Y.mipmaps!==void 0&&Y.mipmaps.length>0?Y.mipmaps.length:Y.isCompressedTexture&&Array.isArray(Y.image)?D.mipmaps.length:1}function P(Y){let D=Y.target;D.removeEventListener("dispose",P),m(D),D.isVideoTexture&&u.delete(D)}function N(Y){let D=Y.target;D.removeEventListener("dispose",N),p(D)}function m(Y){let D=n.get(Y);if(D.__webglInit===void 0)return;let le=Y.source,ye=h.get(le);if(ye){let Ce=ye[D.__cacheKey];Ce.usedTimes--,Ce.usedTimes===0&&g(Y),Object.keys(ye).length===0&&h.delete(le)}n.remove(Y)}function g(Y){let D=n.get(Y);i.deleteTexture(D.__webglTexture);let le=Y.source,ye=h.get(le);delete ye[D.__cacheKey],o.memory.textures--}function p(Y){let D=n.get(Y);if(Y.depthTexture&&(Y.depthTexture.dispose(),n.remove(Y.depthTexture)),Y.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(D.__webglFramebuffer[ye]))for(let Ce=0;Ce<D.__webglFramebuffer[ye].length;Ce++)i.deleteFramebuffer(D.__webglFramebuffer[ye][Ce]);else i.deleteFramebuffer(D.__webglFramebuffer[ye]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[ye])}else{if(Array.isArray(D.__webglFramebuffer))for(let ye=0;ye<D.__webglFramebuffer.length;ye++)i.deleteFramebuffer(D.__webglFramebuffer[ye]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let ye=0;ye<D.__webglColorRenderbuffer.length;ye++)D.__webglColorRenderbuffer[ye]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[ye]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let le=Y.textures;for(let ye=0,Ce=le.length;ye<Ce;ye++){let we=n.get(le[ye]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(le[ye])}n.remove(Y)}let b=0;function R(){b=0}function j(){let Y=b;return Y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+Y+" texture units while this GPU supports only "+s.maxTextures),b+=1,Y}function C(Y){let D=[];return D.push(Y.wrapS),D.push(Y.wrapT),D.push(Y.wrapR||0),D.push(Y.magFilter),D.push(Y.minFilter),D.push(Y.anisotropy),D.push(Y.internalFormat),D.push(Y.format),D.push(Y.type),D.push(Y.generateMipmaps),D.push(Y.premultiplyAlpha),D.push(Y.flipY),D.push(Y.unpackAlignment),D.push(Y.colorSpace),D.join()}function V(Y,D){let le=n.get(Y);if(Y.isVideoTexture&&ge(Y),Y.isRenderTargetTexture===!1&&Y.isExternalTexture!==!0&&Y.version>0&&le.__version!==Y.version){let ye=Y.image;if(ye===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(le,Y,D);return}}else Y.isExternalTexture&&(le.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,le.__webglTexture,i.TEXTURE0+D)}function L(Y,D){let le=n.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&le.__version!==Y.version){re(le,Y,D);return}t.bindTexture(i.TEXTURE_2D_ARRAY,le.__webglTexture,i.TEXTURE0+D)}function z(Y,D){let le=n.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&le.__version!==Y.version){re(le,Y,D);return}t.bindTexture(i.TEXTURE_3D,le.__webglTexture,i.TEXTURE0+D)}function B(Y,D){let le=n.get(Y);if(Y.version>0&&le.__version!==Y.version){W(le,Y,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture,i.TEXTURE0+D)}let O={[fi]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[eo]:i.MIRRORED_REPEAT},X={[gn]:i.NEAREST,[iu]:i.NEAREST_MIPMAP_NEAREST,[pr]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[Oo]:i.LINEAR_MIPMAP_NEAREST,[rn]:i.LINEAR_MIPMAP_LINEAR},te={[cu]:i.NEVER,[pu]:i.ALWAYS,[lu]:i.LESS,[_c]:i.LEQUAL,[uu]:i.EQUAL,[du]:i.GEQUAL,[hu]:i.GREATER,[fu]:i.NOTEQUAL};function U(Y,D){if(D.type===Tn&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===Ht||D.magFilter===Oo||D.magFilter===pr||D.magFilter===rn||D.minFilter===Ht||D.minFilter===Oo||D.minFilter===pr||D.minFilter===rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Y,i.TEXTURE_WRAP_S,O[D.wrapS]),i.texParameteri(Y,i.TEXTURE_WRAP_T,O[D.wrapT]),(Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Y,i.TEXTURE_WRAP_R,O[D.wrapR]),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,X[D.magFilter]),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,X[D.minFilter]),D.compareFunction&&(i.texParameteri(Y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Y,i.TEXTURE_COMPARE_FUNC,te[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===gn||D.minFilter!==pr&&D.minFilter!==rn||D.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");i.texParameterf(Y,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function q(Y,D){let le=!1;Y.__webglInit===void 0&&(Y.__webglInit=!0,D.addEventListener("dispose",P));let ye=D.source,Ce=h.get(ye);Ce===void 0&&(Ce={},h.set(ye,Ce));let we=C(D);if(we!==Y.__cacheKey){Ce[we]===void 0&&(Ce[we]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,le=!0),Ce[we].usedTimes++;let tt=Ce[Y.__cacheKey];tt!==void 0&&(Ce[Y.__cacheKey].usedTimes--,tt.usedTimes===0&&g(D)),Y.__cacheKey=we,Y.__webglTexture=Ce[we].texture}return le}function K(Y,D,le){return Math.floor(Math.floor(Y/le)/D)}function se(Y,D,le,ye){let we=Y.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,le,ye,D.data);else{we.sort((ze,Oe)=>ze.start-Oe.start);let tt=0;for(let ze=1;ze<we.length;ze++){let Oe=we[tt],Re=we[ze],Xe=Oe.start+Oe.count,Ie=K(Re.start,D.width,4),it=K(Oe.start,D.width,4);Re.start<=Xe+1&&Ie===it&&K(Re.start+Re.count-1,D.width,4)===Ie?Oe.count=Math.max(Oe.count,Re.start+Re.count-Oe.start):(++tt,we[tt]=Re)}we.length=tt+1;let De=i.getParameter(i.UNPACK_ROW_LENGTH),ke=i.getParameter(i.UNPACK_SKIP_PIXELS),ue=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let ze=0,Oe=we.length;ze<Oe;ze++){let Re=we[ze],Xe=Math.floor(Re.start/4),Ie=Math.ceil(Re.count/4),it=Xe%D.width,pe=Math.floor(Xe/D.width),He=Ie,je=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,it),i.pixelStorei(i.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(i.TEXTURE_2D,0,it,pe,He,je,le,ye,D.data)}Y.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,De),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function re(Y,D,le){let ye=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ye=i.TEXTURE_3D);let Ce=q(Y,D),we=D.source;t.bindTexture(ye,Y.__webglTexture,i.TEXTURE0+le);let tt=n.get(we);if(we.version!==tt.__version||Ce===!0){t.activeTexture(i.TEXTURE0+le);let De=Ut.getPrimaries(Ut.workingColorSpace),ke=D.colorSpace===on?null:Ut.getPrimaries(D.colorSpace),ue=D.colorSpace===on||De===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let ze=T(D.image,!1,s.maxTextureSize);ze=xe(D,ze);let Oe=r.convert(D.format,D.colorSpace),Re=r.convert(D.type),Xe=M(D.internalFormat,Oe,Re,D.colorSpace,D.isVideoTexture);U(ye,D);let Ie,it=D.mipmaps,pe=D.isVideoTexture!==!0,He=tt.__version===void 0||Ce===!0,je=we.dataReady,Ye=F(D,ze);if(D.isDepthTexture)Xe=_(D.format===Ns,D.type),He&&(pe?t.texStorage2D(i.TEXTURE_2D,1,Xe,ze.width,ze.height):t.texImage2D(i.TEXTURE_2D,0,Xe,ze.width,ze.height,0,Oe,Re,null));else if(D.isDataTexture)if(it.length>0){pe&&He&&t.texStorage2D(i.TEXTURE_2D,Ye,Xe,it[0].width,it[0].height);for(let Ue=0,Pe=it.length;Ue<Pe;Ue++)Ie=it[Ue],pe?je&&t.texSubImage2D(i.TEXTURE_2D,Ue,0,0,Ie.width,Ie.height,Oe,Re,Ie.data):t.texImage2D(i.TEXTURE_2D,Ue,Xe,Ie.width,Ie.height,0,Oe,Re,Ie.data);D.generateMipmaps=!1}else pe?(He&&t.texStorage2D(i.TEXTURE_2D,Ye,Xe,ze.width,ze.height),je&&se(D,ze,Oe,Re)):t.texImage2D(i.TEXTURE_2D,0,Xe,ze.width,ze.height,0,Oe,Re,ze.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){pe&&He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,Xe,it[0].width,it[0].height,ze.depth);for(let Ue=0,Pe=it.length;Ue<Pe;Ue++)if(Ie=it[Ue],D.format!==un)if(Oe!==null)if(pe){if(je)if(D.layerUpdates.size>0){let Ke=Tc(Ie.width,Ie.height,D.format,D.type);for(let ce of D.layerUpdates){let _e=Ie.data.subarray(ce*Ke/Ie.data.BYTES_PER_ELEMENT,(ce+1)*Ke/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ue,0,0,ce,Ie.width,Ie.height,1,Oe,_e)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ue,0,0,0,Ie.width,Ie.height,ze.depth,Oe,Ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ue,Xe,Ie.width,Ie.height,ze.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ue,0,0,0,Ie.width,Ie.height,ze.depth,Oe,Re,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ue,Xe,Ie.width,Ie.height,ze.depth,0,Oe,Re,Ie.data)}else{pe&&He&&t.texStorage2D(i.TEXTURE_2D,Ye,Xe,it[0].width,it[0].height);for(let Ue=0,Pe=it.length;Ue<Pe;Ue++)Ie=it[Ue],D.format!==un?Oe!==null?pe?je&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ue,0,0,Ie.width,Ie.height,Oe,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,Ue,Xe,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?je&&t.texSubImage2D(i.TEXTURE_2D,Ue,0,0,Ie.width,Ie.height,Oe,Re,Ie.data):t.texImage2D(i.TEXTURE_2D,Ue,Xe,Ie.width,Ie.height,0,Oe,Re,Ie.data)}else if(D.isDataArrayTexture)if(pe){if(He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,Xe,ze.width,ze.height,ze.depth),je)if(D.layerUpdates.size>0){let Ue=Tc(ze.width,ze.height,D.format,D.type);for(let Pe of D.layerUpdates){let Ke=ze.data.subarray(Pe*Ue/ze.data.BYTES_PER_ELEMENT,(Pe+1)*Ue/ze.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,ze.width,ze.height,1,Oe,Re,Ke)}D.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ze.width,ze.height,ze.depth,Oe,Re,ze.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Xe,ze.width,ze.height,ze.depth,0,Oe,Re,ze.data);else if(D.isData3DTexture)pe?(He&&t.texStorage3D(i.TEXTURE_3D,Ye,Xe,ze.width,ze.height,ze.depth),je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ze.width,ze.height,ze.depth,Oe,Re,ze.data)):t.texImage3D(i.TEXTURE_3D,0,Xe,ze.width,ze.height,ze.depth,0,Oe,Re,ze.data);else if(D.isFramebufferTexture){if(He)if(pe)t.texStorage2D(i.TEXTURE_2D,Ye,Xe,ze.width,ze.height);else{let Ue=ze.width,Pe=ze.height;for(let Ke=0;Ke<Ye;Ke++)t.texImage2D(i.TEXTURE_2D,Ke,Xe,Ue,Pe,0,Oe,Re,null),Ue>>=1,Pe>>=1}}else if(it.length>0){if(pe&&He){let Ue=Fe(it[0]);t.texStorage2D(i.TEXTURE_2D,Ye,Xe,Ue.width,Ue.height)}for(let Ue=0,Pe=it.length;Ue<Pe;Ue++)Ie=it[Ue],pe?je&&t.texSubImage2D(i.TEXTURE_2D,Ue,0,0,Oe,Re,Ie):t.texImage2D(i.TEXTURE_2D,Ue,Xe,Oe,Re,Ie);D.generateMipmaps=!1}else if(pe){if(He){let Ue=Fe(ze);t.texStorage2D(i.TEXTURE_2D,Ye,Xe,Ue.width,Ue.height)}je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Oe,Re,ze)}else t.texImage2D(i.TEXTURE_2D,0,Xe,Oe,Re,ze);y(D)&&f(ye),tt.__version=we.version,D.onUpdate&&D.onUpdate(D)}Y.__version=D.version}function W(Y,D,le){if(D.image.length!==6)return;let ye=q(Y,D),Ce=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+le);let we=n.get(Ce);if(Ce.version!==we.__version||ye===!0){t.activeTexture(i.TEXTURE0+le);let tt=Ut.getPrimaries(Ut.workingColorSpace),De=D.colorSpace===on?null:Ut.getPrimaries(D.colorSpace),ke=D.colorSpace===on||tt===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let ue=D.isCompressedTexture||D.image[0].isCompressedTexture,ze=D.image[0]&&D.image[0].isDataTexture,Oe=[];for(let Pe=0;Pe<6;Pe++)!ue&&!ze?Oe[Pe]=T(D.image[Pe],!0,s.maxCubemapSize):Oe[Pe]=ze?D.image[Pe].image:D.image[Pe],Oe[Pe]=xe(D,Oe[Pe]);let Re=Oe[0],Xe=r.convert(D.format,D.colorSpace),Ie=r.convert(D.type),it=M(D.internalFormat,Xe,Ie,D.colorSpace),pe=D.isVideoTexture!==!0,He=we.__version===void 0||ye===!0,je=Ce.dataReady,Ye=F(D,Re);U(i.TEXTURE_CUBE_MAP,D);let Ue;if(ue){pe&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,it,Re.width,Re.height);for(let Pe=0;Pe<6;Pe++){Ue=Oe[Pe].mipmaps;for(let Ke=0;Ke<Ue.length;Ke++){let ce=Ue[Ke];D.format!==un?Xe!==null?pe?je&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ke,0,0,ce.width,ce.height,Xe,ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ke,it,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?je&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ke,0,0,ce.width,ce.height,Xe,Ie,ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ke,it,ce.width,ce.height,0,Xe,Ie,ce.data)}}}else{if(Ue=D.mipmaps,pe&&He){Ue.length>0&&Ye++;let Pe=Fe(Oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,it,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(ze){pe?je&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Oe[Pe].width,Oe[Pe].height,Xe,Ie,Oe[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,it,Oe[Pe].width,Oe[Pe].height,0,Xe,Ie,Oe[Pe].data);for(let Ke=0;Ke<Ue.length;Ke++){let _e=Ue[Ke].image[Pe].image;pe?je&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ke+1,0,0,_e.width,_e.height,Xe,Ie,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ke+1,it,_e.width,_e.height,0,Xe,Ie,_e.data)}}else{pe?je&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Xe,Ie,Oe[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,it,Xe,Ie,Oe[Pe]);for(let Ke=0;Ke<Ue.length;Ke++){let ce=Ue[Ke];pe?je&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ke+1,0,0,Xe,Ie,ce.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ke+1,it,Xe,Ie,ce.image[Pe])}}}y(D)&&f(i.TEXTURE_CUBE_MAP),we.__version=Ce.version,D.onUpdate&&D.onUpdate(D)}Y.__version=D.version}function ee(Y,D,le,ye,Ce,we){let tt=r.convert(le.format,le.colorSpace),De=r.convert(le.type),ke=M(le.internalFormat,tt,De,le.colorSpace),ue=n.get(D),ze=n.get(le);if(ze.__renderTarget=D,!ue.__hasExternalTextures){let Oe=Math.max(1,D.width>>we),Re=Math.max(1,D.height>>we);Ce===i.TEXTURE_3D||Ce===i.TEXTURE_2D_ARRAY?t.texImage3D(Ce,we,ke,Oe,Re,D.depth,0,tt,De,null):t.texImage2D(Ce,we,ke,Oe,Re,0,tt,De,null)}t.bindFramebuffer(i.FRAMEBUFFER,Y),he(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,Ce,ze.__webglTexture,0,k(D)):(Ce===i.TEXTURE_2D||Ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,Ce,ze.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(Y,D,le){if(i.bindRenderbuffer(i.RENDERBUFFER,Y),D.depthBuffer){let ye=D.depthTexture,Ce=ye&&ye.isDepthTexture?ye.type:null,we=_(D.stencilBuffer,Ce),tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=k(D);he(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,we,D.width,D.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,we,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,we,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Y)}else{let ye=D.textures;for(let Ce=0;Ce<ye.length;Ce++){let we=ye[Ce],tt=r.convert(we.format,we.colorSpace),De=r.convert(we.type),ke=M(we.internalFormat,tt,De,we.colorSpace),ue=k(D);le&&he(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,ke,D.width,D.height):he(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,ke,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,ke,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function x(Y,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,Y),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ye=n.get(D.depthTexture);ye.__renderTarget=D,(!ye.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),V(D.depthTexture,0);let Ce=ye.__webglTexture,we=k(D);if(D.depthTexture.format===Cs)he(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ce,0,we):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ce,0);else if(D.depthTexture.format===Ns)he(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ce,0,we):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ce,0);else throw new Error("Unknown depthTexture format")}function G(Y){let D=n.get(Y),le=Y.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==Y.depthTexture){let ye=Y.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),ye){let Ce=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,ye.removeEventListener("dispose",Ce)};ye.addEventListener("dispose",Ce),D.__depthDisposeCallback=Ce}D.__boundDepthTexture=ye}if(Y.depthTexture&&!D.__autoAllocateDepthBuffer){if(le)throw new Error("target.depthTexture not supported in Cube render targets");let ye=Y.texture.mipmaps;ye&&ye.length>0?x(D.__webglFramebuffer[0],Y):x(D.__webglFramebuffer,Y)}else if(le){D.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[ye]),D.__webglDepthbuffer[ye]===void 0)D.__webglDepthbuffer[ye]=i.createRenderbuffer(),oe(D.__webglDepthbuffer[ye],Y,!1);else{let Ce=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=D.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,we)}}else{let ye=Y.texture.mipmaps;if(ye&&ye.length>0?t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),oe(D.__webglDepthbuffer,Y,!1);else{let Ce=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,we)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function I(Y,D,le){let ye=n.get(Y);D!==void 0&&ee(ye.__webglFramebuffer,Y,Y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),le!==void 0&&G(Y)}function w(Y){let D=Y.texture,le=n.get(Y),ye=n.get(D);Y.addEventListener("dispose",N);let Ce=Y.textures,we=Y.isWebGLCubeRenderTarget===!0,tt=Ce.length>1;if(tt||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=D.version,o.memory.textures++),we){le.__webglFramebuffer=[];for(let De=0;De<6;De++)if(D.mipmaps&&D.mipmaps.length>0){le.__webglFramebuffer[De]=[];for(let ke=0;ke<D.mipmaps.length;ke++)le.__webglFramebuffer[De][ke]=i.createFramebuffer()}else le.__webglFramebuffer[De]=i.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){le.__webglFramebuffer=[];for(let De=0;De<D.mipmaps.length;De++)le.__webglFramebuffer[De]=i.createFramebuffer()}else le.__webglFramebuffer=i.createFramebuffer();if(tt)for(let De=0,ke=Ce.length;De<ke;De++){let ue=n.get(Ce[De]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(Y.samples>0&&he(Y)===!1){le.__webglMultisampledFramebuffer=i.createFramebuffer(),le.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer);for(let De=0;De<Ce.length;De++){let ke=Ce[De];le.__webglColorRenderbuffer[De]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,le.__webglColorRenderbuffer[De]);let ue=r.convert(ke.format,ke.colorSpace),ze=r.convert(ke.type),Oe=M(ke.internalFormat,ue,ze,ke.colorSpace,Y.isXRRenderTarget===!0),Re=k(Y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Oe,Y.width,Y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,le.__webglColorRenderbuffer[De])}i.bindRenderbuffer(i.RENDERBUFFER,null),Y.depthBuffer&&(le.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(le.__webglDepthRenderbuffer,Y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),U(i.TEXTURE_CUBE_MAP,D);for(let De=0;De<6;De++)if(D.mipmaps&&D.mipmaps.length>0)for(let ke=0;ke<D.mipmaps.length;ke++)ee(le.__webglFramebuffer[De][ke],Y,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ke);else ee(le.__webglFramebuffer[De],Y,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0);y(D)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(tt){for(let De=0,ke=Ce.length;De<ke;De++){let ue=Ce[De],ze=n.get(ue),Oe=i.TEXTURE_2D;(Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(Oe=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Oe,ze.__webglTexture),U(Oe,ue),ee(le.__webglFramebuffer,Y,ue,i.COLOR_ATTACHMENT0+De,Oe,0),y(ue)&&f(Oe)}t.unbindTexture()}else{let De=i.TEXTURE_2D;if((Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(De=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(De,ye.__webglTexture),U(De,D),D.mipmaps&&D.mipmaps.length>0)for(let ke=0;ke<D.mipmaps.length;ke++)ee(le.__webglFramebuffer[ke],Y,D,i.COLOR_ATTACHMENT0,De,ke);else ee(le.__webglFramebuffer,Y,D,i.COLOR_ATTACHMENT0,De,0);y(D)&&f(De),t.unbindTexture()}Y.depthBuffer&&G(Y)}function ne(Y){let D=Y.textures;for(let le=0,ye=D.length;le<ye;le++){let Ce=D[le];if(y(Ce)){let we=A(Y),tt=n.get(Ce).__webglTexture;t.bindTexture(we,tt),f(we),t.unbindTexture()}}}let Q=[],$=[];function ie(Y){if(Y.samples>0){if(he(Y)===!1){let D=Y.textures,le=Y.width,ye=Y.height,Ce=i.COLOR_BUFFER_BIT,we=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=n.get(Y),De=D.length>1;if(De)for(let ue=0;ue<D.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer);let ke=Y.texture.mipmaps;ke&&ke.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let ue=0;ue<D.length;ue++){if(Y.resolveDepthBuffer&&(Y.depthBuffer&&(Ce|=i.DEPTH_BUFFER_BIT),Y.stencilBuffer&&Y.resolveStencilBuffer&&(Ce|=i.STENCIL_BUFFER_BIT)),De){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,tt.__webglColorRenderbuffer[ue]);let ze=n.get(D[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,le,ye,0,0,le,ye,Ce,i.NEAREST),l===!0&&(Q.length=0,$.length=0,Q.push(i.COLOR_ATTACHMENT0+ue),Y.depthBuffer&&Y.resolveDepthBuffer===!1&&(Q.push(we),$.push(we),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),De)for(let ue=0;ue<D.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,tt.__webglColorRenderbuffer[ue]);let ze=n.get(D[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(Y.depthBuffer&&Y.resolveDepthBuffer===!1&&l){let D=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function k(Y){return Math.min(s.maxSamples,Y.samples)}function he(Y){let D=n.get(Y);return Y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function ge(Y){let D=o.render.frame;u.get(Y)!==D&&(u.set(Y,D),Y.update())}function xe(Y,D){let le=Y.colorSpace,ye=Y.format,Ce=Y.type;return Y.isCompressedTexture===!0||Y.isVideoTexture===!0||le!==di&&le!==on&&(Ut.getTransfer(le)===Nt?(ye!==un||Ce!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",le)),D}function Fe(Y){return typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement?(c.width=Y.naturalWidth||Y.width,c.height=Y.naturalHeight||Y.height):typeof VideoFrame<"u"&&Y instanceof VideoFrame?(c.width=Y.displayWidth,c.height=Y.displayHeight):(c.width=Y.width,c.height=Y.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=R,this.setTexture2D=V,this.setTexture2DArray=L,this.setTexture3D=z,this.setTextureCube=B,this.rebindTextures=I,this.setupRenderTarget=w,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=he}function Z0(i,e){function t(n,s=on){let r,o=Ut.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===No)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pc)return i.BYTE;if(n===mc)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===Fo)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===xc)return i.ALPHA;if(n===yc)return i.RGB;if(n===un)return i.RGBA;if(n===Cs)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===Kn)return i.RED;if(n===zo)return i.RED_INTEGER;if(n===mr)return i.RG;if(n===Bo)return i.RG_INTEGER;if(n===Go)return i.RGBA_INTEGER;if(n===vr||n===gr||n===xr||n===yr)if(o===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Ho||n===Vo||n===qo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Xo||n===jo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wo||n===Xo)return o===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jo)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yo||n===Jo||n===Zo||n===$o||n===Qo||n===Ko||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$o)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ko)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ea)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ta)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===na)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ia)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sa)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ra)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oa)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===aa)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ca||n===la||n===ua)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ca)return o===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===la)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ha||n===fa||n===da||n===pa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ha)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q0=`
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

}`,Bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new St({vertexShader:$0,fragmentShader:Q0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gc=class extends pi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,v=null,E=null,T=typeof XRWebGLBinding<"u",y=new Bc,f={},A=t.getContextAttributes(),M=null,_=null,F=[],P=[],N=new bt,m=null,g=new vn;g.viewport=new Pt;let p=new vn;p.viewport=new Pt;let b=[g,p],R=new So,j=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let W=F[re];return W===void 0&&(W=new Is,F[re]=W),W.getTargetRaySpace()},this.getControllerGrip=function(re){let W=F[re];return W===void 0&&(W=new Is,F[re]=W),W.getGripSpace()},this.getHand=function(re){let W=F[re];return W===void 0&&(W=new Is,F[re]=W),W.getHandSpace()};function V(re){let W=P.indexOf(re.inputSource);if(W===-1)return;let ee=F[W];ee!==void 0&&(ee.update(re.inputSource,re.frame,c||o),ee.dispatchEvent({type:re.type,data:re.inputSource}))}function L(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",z);for(let re=0;re<F.length;re++){let W=P[re];W!==null&&(P[re]=null,F[re].disconnect(W))}j=null,C=null,y.reset();for(let re in f)delete f[re];e.setRenderTarget(M),v=null,h=null,d=null,s=null,_=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(m),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return h!==null?h:v},this.getBinding=function(){return d===null&&T&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return E},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",L),s.addEventListener("inputsourceschange",z),A.xrCompatible!==!0&&await t.makeXRCompatible(),m=e.getPixelRatio(),e.getSize(N),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,oe=null,x=null;A.depth&&(x=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=A.stencil?Ns:Cs,oe=A.stencil?Us:$n);let G={colorFormat:t.RGBA8,depthFormat:x,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(G),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Mn(h.textureWidth,h.textureHeight,{format:un,type:On,depthTexture:new Qi(h.textureWidth,h.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ee={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),_=new Mn(v.framebufferWidth,v.framebufferHeight,{format:un,type:On,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function z(re){for(let W=0;W<re.removed.length;W++){let ee=re.removed[W],oe=P.indexOf(ee);oe>=0&&(P[oe]=null,F[oe].disconnect(ee))}for(let W=0;W<re.added.length;W++){let ee=re.added[W],oe=P.indexOf(ee);if(oe===-1){for(let G=0;G<F.length;G++)if(G>=P.length){P.push(ee),oe=G;break}else if(P[G]===null){P[G]=ee,oe=G;break}if(oe===-1)break}let x=F[oe];x&&x.connect(ee)}}let B=new ve,O=new ve;function X(re,W,ee){B.setFromMatrixPosition(W.matrixWorld),O.setFromMatrixPosition(ee.matrixWorld);let oe=B.distanceTo(O),x=W.projectionMatrix.elements,G=ee.projectionMatrix.elements,I=x[14]/(x[10]-1),w=x[14]/(x[10]+1),ne=(x[9]+1)/x[5],Q=(x[9]-1)/x[5],$=(x[8]-1)/x[0],ie=(G[8]+1)/G[0],k=I*$,he=I*ie,ge=oe/(-$+ie),xe=ge*-$;if(W.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(xe),re.translateZ(ge),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),x[10]===-1)re.projectionMatrix.copy(W.projectionMatrix),re.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let Fe=I+ge,Y=w+ge,D=k-xe,le=he+(oe-xe),ye=ne*w/Y*Fe,Ce=Q*w/Y*Fe;re.projectionMatrix.makePerspective(D,le,ye,Ce,Fe,Y),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function te(re,W){W===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(W.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let W=re.near,ee=re.far;y.texture!==null&&(y.depthNear>0&&(W=y.depthNear),y.depthFar>0&&(ee=y.depthFar)),R.near=p.near=g.near=W,R.far=p.far=g.far=ee,(j!==R.near||C!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),j=R.near,C=R.far),R.layers.mask=re.layers.mask|6,g.layers.mask=R.layers.mask&3,p.layers.mask=R.layers.mask&5;let oe=re.parent,x=R.cameras;te(R,oe);for(let G=0;G<x.length;G++)te(x[G],oe);x.length===2?X(R,g,p):R.projectionMatrix.copy(g.projectionMatrix),U(re,R,oe)};function U(re,W,ee){ee===null?re.matrix.copy(W.matrixWorld):(re.matrix.copy(ee.matrixWorld),re.matrix.invert(),re.matrix.multiply(W.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(W.projectionMatrix),re.projectionMatrixInverse.copy(W.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=no*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&v===null))return l},this.setFoveation=function(re){l=re,h!==null&&(h.fixedFoveation=re),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=re)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(R)},this.getCameraTexture=function(re){return f[re]};let q=null;function K(re,W){if(u=W.getViewerPose(c||o),E=W,u!==null){let ee=u.views;v!==null&&(e.setRenderTargetFramebuffer(_,v.framebuffer),e.setRenderTarget(_));let oe=!1;ee.length!==R.cameras.length&&(R.cameras.length=0,oe=!0);for(let w=0;w<ee.length;w++){let ne=ee[w],Q=null;if(v!==null)Q=v.getViewport(ne);else{let ie=d.getViewSubImage(h,ne);Q=ie.viewport,w===0&&(e.setRenderTargetTextures(_,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(_))}let $=b[w];$===void 0&&($=new vn,$.layers.enable(w),$.viewport=new Pt,b[w]=$),$.matrix.fromArray(ne.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(ne.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Q.x,Q.y,Q.width,Q.height),w===0&&(R.matrix.copy($.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),oe===!0&&R.cameras.push($)}let x=s.enabledFeatures;if(x&&x.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){d=n.getBinding();let w=d.getDepthInformation(ee[0]);w&&w.isValid&&w.texture&&y.init(w,s.renderState)}if(x&&x.includes("camera-access")&&T){e.state.unbindTexture(),d=n.getBinding();for(let w=0;w<ee.length;w++){let ne=ee[w].camera;if(ne){let Q=f[ne];Q||(Q=new ar,f[ne]=Q);let $=d.getCameraImage(ne);Q.sourceTexture=$}}}}for(let ee=0;ee<F.length;ee++){let oe=P[ee],x=F[ee];oe!==null&&x!==void 0&&x.update(oe,W,c||o)}q&&q(re,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),E=null}let se=new Hu;se.setAnimationLoop(K),this.setAnimationLoop=function(re){q=re},this.dispose=function(){}}},as=new Jn,K0=new Ct;function ev(i,e){function t(y,f){y.matrixAutoUpdate===!0&&y.updateMatrix(),f.value.copy(y.matrix)}function n(y,f){f.color.getRGB(y.fogColor.value,Sc(i)),f.isFog?(y.fogNear.value=f.near,y.fogFar.value=f.far):f.isFogExp2&&(y.fogDensity.value=f.density)}function s(y,f,A,M,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(y,f):f.isMeshToonMaterial?(r(y,f),d(y,f)):f.isMeshPhongMaterial?(r(y,f),u(y,f)):f.isMeshStandardMaterial?(r(y,f),h(y,f),f.isMeshPhysicalMaterial&&v(y,f,_)):f.isMeshMatcapMaterial?(r(y,f),E(y,f)):f.isMeshDepthMaterial?r(y,f):f.isMeshDistanceMaterial?(r(y,f),T(y,f)):f.isMeshNormalMaterial?r(y,f):f.isLineBasicMaterial?(o(y,f),f.isLineDashedMaterial&&a(y,f)):f.isPointsMaterial?l(y,f,A,M):f.isSpriteMaterial?c(y,f):f.isShadowMaterial?(y.color.value.copy(f.color),y.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(y,f){y.opacity.value=f.opacity,f.color&&y.diffuse.value.copy(f.color),f.emissive&&y.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(y.map.value=f.map,t(f.map,y.mapTransform)),f.alphaMap&&(y.alphaMap.value=f.alphaMap,t(f.alphaMap,y.alphaMapTransform)),f.bumpMap&&(y.bumpMap.value=f.bumpMap,t(f.bumpMap,y.bumpMapTransform),y.bumpScale.value=f.bumpScale,f.side===ln&&(y.bumpScale.value*=-1)),f.normalMap&&(y.normalMap.value=f.normalMap,t(f.normalMap,y.normalMapTransform),y.normalScale.value.copy(f.normalScale),f.side===ln&&y.normalScale.value.negate()),f.displacementMap&&(y.displacementMap.value=f.displacementMap,t(f.displacementMap,y.displacementMapTransform),y.displacementScale.value=f.displacementScale,y.displacementBias.value=f.displacementBias),f.emissiveMap&&(y.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,y.emissiveMapTransform)),f.specularMap&&(y.specularMap.value=f.specularMap,t(f.specularMap,y.specularMapTransform)),f.alphaTest>0&&(y.alphaTest.value=f.alphaTest);let A=e.get(f),M=A.envMap,_=A.envMapRotation;M&&(y.envMap.value=M,as.copy(_),as.x*=-1,as.y*=-1,as.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),y.envMapRotation.value.setFromMatrix4(K0.makeRotationFromEuler(as)),y.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=f.reflectivity,y.ior.value=f.ior,y.refractionRatio.value=f.refractionRatio),f.lightMap&&(y.lightMap.value=f.lightMap,y.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,y.lightMapTransform)),f.aoMap&&(y.aoMap.value=f.aoMap,y.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,y.aoMapTransform))}function o(y,f){y.diffuse.value.copy(f.color),y.opacity.value=f.opacity,f.map&&(y.map.value=f.map,t(f.map,y.mapTransform))}function a(y,f){y.dashSize.value=f.dashSize,y.totalSize.value=f.dashSize+f.gapSize,y.scale.value=f.scale}function l(y,f,A,M){y.diffuse.value.copy(f.color),y.opacity.value=f.opacity,y.size.value=f.size*A,y.scale.value=M*.5,f.map&&(y.map.value=f.map,t(f.map,y.uvTransform)),f.alphaMap&&(y.alphaMap.value=f.alphaMap,t(f.alphaMap,y.alphaMapTransform)),f.alphaTest>0&&(y.alphaTest.value=f.alphaTest)}function c(y,f){y.diffuse.value.copy(f.color),y.opacity.value=f.opacity,y.rotation.value=f.rotation,f.map&&(y.map.value=f.map,t(f.map,y.mapTransform)),f.alphaMap&&(y.alphaMap.value=f.alphaMap,t(f.alphaMap,y.alphaMapTransform)),f.alphaTest>0&&(y.alphaTest.value=f.alphaTest)}function u(y,f){y.specular.value.copy(f.specular),y.shininess.value=Math.max(f.shininess,1e-4)}function d(y,f){f.gradientMap&&(y.gradientMap.value=f.gradientMap)}function h(y,f){y.metalness.value=f.metalness,f.metalnessMap&&(y.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,y.metalnessMapTransform)),y.roughness.value=f.roughness,f.roughnessMap&&(y.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,y.roughnessMapTransform)),f.envMap&&(y.envMapIntensity.value=f.envMapIntensity)}function v(y,f,A){y.ior.value=f.ior,f.sheen>0&&(y.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),y.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(y.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,y.sheenColorMapTransform)),f.sheenRoughnessMap&&(y.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,y.sheenRoughnessMapTransform))),f.clearcoat>0&&(y.clearcoat.value=f.clearcoat,y.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(y.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,y.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(y.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ln&&y.clearcoatNormalScale.value.negate())),f.dispersion>0&&(y.dispersion.value=f.dispersion),f.iridescence>0&&(y.iridescence.value=f.iridescence,y.iridescenceIOR.value=f.iridescenceIOR,y.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(y.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,y.iridescenceMapTransform)),f.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),f.transmission>0&&(y.transmission.value=f.transmission,y.transmissionSamplerMap.value=A.texture,y.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(y.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,y.transmissionMapTransform)),y.thickness.value=f.thickness,f.thicknessMap&&(y.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=f.attenuationDistance,y.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(y.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(y.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=f.specularIntensity,y.specularColor.value.copy(f.specularColor),f.specularColorMap&&(y.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,y.specularColorMapTransform)),f.specularIntensityMap&&(y.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,f){f.matcap&&(y.matcap.value=f.matcap)}function T(y,f){let A=e.get(f).light;y.referencePosition.value.setFromMatrixPosition(A.matrixWorld),y.nearDistance.value=A.shadow.camera.near,y.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,M){let _=M.program;n.uniformBlockBinding(A,_)}function c(A,M){let _=s[A.id];_===void 0&&(E(A),_=u(A),s[A.id]=_,A.addEventListener("dispose",y));let F=M.program;n.updateUBOMapping(A,F);let P=e.render.frame;r[A.id]!==P&&(h(A),r[A.id]=P)}function u(A){let M=d();A.__bindingPointIndex=M;let _=i.createBuffer(),F=A.__size,P=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,F,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function d(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(A){let M=s[A.id],_=A.uniforms,F=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let P=0,N=_.length;P<N;P++){let m=Array.isArray(_[P])?_[P]:[_[P]];for(let g=0,p=m.length;g<p;g++){let b=m[g];if(v(b,P,g,F)===!0){let R=b.__offset,j=Array.isArray(b.value)?b.value:[b.value],C=0;for(let V=0;V<j.length;V++){let L=j[V],z=T(L);typeof L=="number"||typeof L=="boolean"?(b.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,R+C,b.__data)):L.isMatrix3?(b.__data[0]=L.elements[0],b.__data[1]=L.elements[1],b.__data[2]=L.elements[2],b.__data[3]=0,b.__data[4]=L.elements[3],b.__data[5]=L.elements[4],b.__data[6]=L.elements[5],b.__data[7]=0,b.__data[8]=L.elements[6],b.__data[9]=L.elements[7],b.__data[10]=L.elements[8],b.__data[11]=0):(L.toArray(b.__data,C),C+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function v(A,M,_,F){let P=A.value,N=M+"_"+_;if(F[N]===void 0)return typeof P=="number"||typeof P=="boolean"?F[N]=P:F[N]=P.clone(),!0;{let m=F[N];if(typeof P=="number"||typeof P=="boolean"){if(m!==P)return F[N]=P,!0}else if(m.equals(P)===!1)return m.copy(P),!0}return!1}function E(A){let M=A.uniforms,_=0,F=16;for(let N=0,m=M.length;N<m;N++){let g=Array.isArray(M[N])?M[N]:[M[N]];for(let p=0,b=g.length;p<b;p++){let R=g[p],j=Array.isArray(R.value)?R.value:[R.value];for(let C=0,V=j.length;C<V;C++){let L=j[C],z=T(L),B=_%F,O=B%z.boundary,X=B+O;_+=O,X!==0&&F-X<z.storage&&(_+=F-X),R.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=z.storage}}}let P=_%F;return P>0&&(_+=F-P),A.__size=_,A.__cache={},this}function T(A){let M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=48,M.storage=48):A.isMatrix4?(M.boundary=64,M.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),M}function y(A){let M=A.target;M.removeEventListener("dispose",y);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var ya=class{constructor(e={}){let{canvas:t=mu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let E=new Uint32Array(4),T=new Int32Array(4),y=null,f=null,A=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,F=!1;this._outputColorSpace=qt;let P=0,N=0,m=null,g=-1,p=null,b=new Pt,R=new Pt,j=null,C=new xt(0),V=0,L=t.width,z=t.height,B=1,O=null,X=null,te=new Pt(0,0,L,z),U=new Pt(0,0,L,z),q=!1,K=new Ds,se=!1,re=!1,W=new Ct,ee=new ve,oe=new Pt,x={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function I(){return m===null?B:1}let w=n;function ne(S,J){return t.getContext(S,J)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),w===null){let J="webgl2";if(w=ne(J,S),w===null)throw ne(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Q,$,ie,k,he,ge,xe,Fe,Y,D,le,ye,Ce,we,tt,De,ke,ue,ze,Oe,Re,Xe,Ie,it;function pe(){Q=new ym(w),Q.init(),Xe=new Z0(w,Q),$=new fm(w,Q,e,Xe),ie=new Y0(w,Q),$.reversedDepthBuffer&&h&&ie.buffers.depth.setReversed(!0),k=new bm(w),he=new F0,ge=new J0(w,Q,ie,he,$,Xe,k),xe=new pm(_),Fe=new xm(_),Y=new Cf(w),Ie=new um(w,Y),D=new _m(w,Y,k,Ie),le=new wm(w,D,Y,k),ze=new Sm(w,$,ge),De=new dm(he),ye=new O0(_,xe,Fe,Q,$,Ie,De),Ce=new ev(_,he),we=new N0,tt=new V0(Q),ue=new lm(_,xe,Fe,ie,le,v,l),ke=new X0(_,le,$),it=new tv(w,k,$,ie),Oe=new hm(w,Q,k),Re=new Mm(w,Q,k),k.programs=ye.programs,_.capabilities=$,_.extensions=Q,_.properties=he,_.renderLists=we,_.shadowMap=ke,_.state=ie,_.info=k}pe();let He=new Gc(_,w);this.xr=He,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let S=Q.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Q.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(S){S!==void 0&&(B=S,this.setSize(L,z,!1))},this.getSize=function(S){return S.set(L,z)},this.setSize=function(S,J,ae=!0){if(He.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=S,z=J,t.width=Math.floor(S*B),t.height=Math.floor(J*B),ae===!0&&(t.style.width=S+"px",t.style.height=J+"px"),this.setViewport(0,0,S,J)},this.getDrawingBufferSize=function(S){return S.set(L*B,z*B).floor()},this.setDrawingBufferSize=function(S,J,ae){L=S,z=J,B=ae,t.width=Math.floor(S*ae),t.height=Math.floor(J*ae),this.setViewport(0,0,S,J)},this.getCurrentViewport=function(S){return S.copy(b)},this.getViewport=function(S){return S.copy(te)},this.setViewport=function(S,J,ae,fe){S.isVector4?te.set(S.x,S.y,S.z,S.w):te.set(S,J,ae,fe),ie.viewport(b.copy(te).multiplyScalar(B).round())},this.getScissor=function(S){return S.copy(U)},this.setScissor=function(S,J,ae,fe){S.isVector4?U.set(S.x,S.y,S.z,S.w):U.set(S,J,ae,fe),ie.scissor(R.copy(U).multiplyScalar(B).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(S){ie.setScissorTest(q=S)},this.setOpaqueSort=function(S){O=S},this.setTransparentSort=function(S){X=S},this.getClearColor=function(S){return S.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor(...arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha(...arguments)},this.clear=function(S=!0,J=!0,ae=!0){let fe=0;if(S){let de=!1;if(m!==null){let Se=m.texture.format;de=Se===Go||Se===Bo||Se===zo}if(de){let Se=m.texture.type,Z=Se===On||Se===$n||Se===Fs||Se===Us||Se===Uo||Se===No,me=ue.getClearColor(),H=ue.getClearAlpha(),be=me.r,Ve=me.g,Le=me.b;Z?(E[0]=be,E[1]=Ve,E[2]=Le,E[3]=H,w.clearBufferuiv(w.COLOR,0,E)):(T[0]=be,T[1]=Ve,T[2]=Le,T[3]=H,w.clearBufferiv(w.COLOR,0,T))}else fe|=w.COLOR_BUFFER_BIT}J&&(fe|=w.DEPTH_BUFFER_BIT),ae&&(fe|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),ue.dispose(),we.dispose(),tt.dispose(),he.dispose(),xe.dispose(),Fe.dispose(),le.dispose(),Ie.dispose(),it.dispose(),ye.dispose(),He.dispose(),He.removeEventListener("sessionstart",Be),He.removeEventListener("sessionend",Te),Ae.stop()};function je(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Ye(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let S=k.autoReset,J=ke.enabled,ae=ke.autoUpdate,fe=ke.needsUpdate,de=ke.type;pe(),k.autoReset=S,ke.enabled=J,ke.autoUpdate=ae,ke.needsUpdate=fe,ke.type=de}function Ue(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Pe(S){let J=S.target;J.removeEventListener("dispose",Pe),Ke(J)}function Ke(S){ce(S),he.remove(S)}function ce(S){let J=he.get(S).programs;J!==void 0&&(J.forEach(function(ae){ye.releaseProgram(ae)}),S.isShaderMaterial&&ye.releaseShaderCache(S))}this.renderBufferDirect=function(S,J,ae,fe,de,Se){J===null&&(J=x);let Z=de.isMesh&&de.matrixWorld.determinant()<0,me=qe(S,J,ae,fe,de);ie.setMaterial(fe,Z);let H=ae.index,be=1;if(fe.wireframe===!0){if(H=D.getWireframeAttribute(ae),H===void 0)return;be=2}let Ve=ae.drawRange,Le=ae.attributes.position,st=Ve.start*be,ht=(Ve.start+Ve.count)*be;Se!==null&&(st=Math.max(st,Se.start*be),ht=Math.min(ht,(Se.start+Se.count)*be)),H!==null?(st=Math.max(st,0),ht=Math.min(ht,H.count)):Le!=null&&(st=Math.max(st,0),ht=Math.min(ht,Le.count));let vt=ht-st;if(vt<0||vt===1/0)return;Ie.setup(de,fe,me,ae,H);let Mt,ft=Oe;if(H!==null&&(Mt=Y.get(H),ft=Re,ft.setIndex(Mt)),de.isMesh)fe.wireframe===!0?(ie.setLineWidth(fe.wireframeLinewidth*I()),ft.setMode(w.LINES)):ft.setMode(w.TRIANGLES);else if(de.isLine){let rt=fe.linewidth;rt===void 0&&(rt=1),ie.setLineWidth(rt*I()),de.isLineSegments?ft.setMode(w.LINES):de.isLineLoop?ft.setMode(w.LINE_LOOP):ft.setMode(w.LINE_STRIP)}else de.isPoints?ft.setMode(w.POINTS):de.isSprite&&ft.setMode(w.TRIANGLES);if(de.isBatchedMesh)if(de._multiDrawInstances!==null)Rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount,de._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))ft.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let rt=de._multiDrawStarts,wt=de._multiDrawCounts,ot=de._multiDrawCount,lt=H?Y.get(H).bytesPerElement:1,dt=he.get(fe).currentProgram.getUniforms();for(let It=0;It<ot;It++)dt.setValue(w,"_gl_DrawID",It),ft.render(rt[It]/lt,wt[It])}else if(de.isInstancedMesh)ft.renderInstances(st,vt,de.count);else if(ae.isInstancedBufferGeometry){let rt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,wt=Math.min(ae.instanceCount,rt);ft.renderInstances(st,vt,wt)}else ft.render(st,vt)};function _e(S,J,ae){S.transparent===!0&&S.side===Dn&&S.forceSinglePass===!1?(S.side=ln,S.needsUpdate=!0,ut(S,J,ae),S.side=ui,S.needsUpdate=!0,ut(S,J,ae),S.side=Dn):ut(S,J,ae)}this.compile=function(S,J,ae=null){ae===null&&(ae=S),f=tt.get(ae),f.init(J),M.push(f),ae.traverseVisible(function(de){de.isLight&&de.layers.test(J.layers)&&(f.pushLight(de),de.castShadow&&f.pushShadow(de))}),S!==ae&&S.traverseVisible(function(de){de.isLight&&de.layers.test(J.layers)&&(f.pushLight(de),de.castShadow&&f.pushShadow(de))}),f.setupLights();let fe=new Set;return S.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let Se=de.material;if(Se)if(Array.isArray(Se))for(let Z=0;Z<Se.length;Z++){let me=Se[Z];_e(me,ae,de),fe.add(me)}else _e(Se,ae,de),fe.add(Se)}),f=M.pop(),fe},this.compileAsync=function(S,J,ae=null){let fe=this.compile(S,J,ae);return new Promise(de=>{function Se(){if(fe.forEach(function(Z){he.get(Z).currentProgram.isReady()&&fe.delete(Z)}),fe.size===0){de(S);return}setTimeout(Se,10)}Q.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Me=null;function Ne(S){Me&&Me(S)}function Be(){Ae.stop()}function Te(){Ae.start()}let Ae=new Hu;Ae.setAnimationLoop(Ne),typeof self<"u"&&Ae.setContext(self),this.setAnimationLoop=function(S){Me=S,He.setAnimationLoop(S),S===null?Ae.stop():Ae.start()},He.addEventListener("sessionstart",Be),He.addEventListener("sessionend",Te),this.render=function(S,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),He.enabled===!0&&He.isPresenting===!0&&(He.cameraAutoUpdate===!0&&He.updateCamera(J),J=He.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,J,m),f=tt.get(S,M.length),f.init(J),M.push(f),W.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),K.setFromProjectionMatrix(W,Hn,J.reversedDepth),re=this.localClippingEnabled,se=De.init(this.clippingPlanes,re),y=we.get(S,A.length),y.init(),A.push(y),He.enabled===!0&&He.isPresenting===!0){let Se=_.xr.getDepthSensingMesh();Se!==null&&We(Se,J,-1/0,_.sortObjects)}We(S,J,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(O,X),G=He.enabled===!1||He.isPresenting===!1||He.hasDepthSensing()===!1,G&&ue.addToRenderList(y,S),this.info.render.frame++,se===!0&&De.beginShadows();let ae=f.state.shadowsArray;ke.render(ae,S,J),se===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset();let fe=y.opaque,de=y.transmissive;if(f.setupLights(),J.isArrayCamera){let Se=J.cameras;if(de.length>0)for(let Z=0,me=Se.length;Z<me;Z++){let H=Se[Z];nt(fe,de,S,H)}G&&ue.render(S);for(let Z=0,me=Se.length;Z<me;Z++){let H=Se[Z];Je(y,S,H,H.viewport)}}else de.length>0&&nt(fe,de,S,J),G&&ue.render(S),Je(y,S,J);m!==null&&N===0&&(ge.updateMultisampleRenderTarget(m),ge.updateRenderTargetMipmap(m)),S.isScene===!0&&S.onAfterRender(_,S,J),Ie.resetDefaultState(),g=-1,p=null,M.pop(),M.length>0?(f=M[M.length-1],se===!0&&De.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?y=A[A.length-1]:y=null};function We(S,J,ae,fe){if(S.visible===!1)return;if(S.layers.test(J.layers)){if(S.isGroup)ae=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(J);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||K.intersectsSprite(S)){fe&&oe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(W);let Z=le.update(S),me=S.material;me.visible&&y.push(S,Z,me,ae,oe.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||K.intersectsObject(S))){let Z=le.update(S),me=S.material;if(fe&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),oe.copy(S.boundingSphere.center)):(Z.boundingSphere===null&&Z.computeBoundingSphere(),oe.copy(Z.boundingSphere.center)),oe.applyMatrix4(S.matrixWorld).applyMatrix4(W)),Array.isArray(me)){let H=Z.groups;for(let be=0,Ve=H.length;be<Ve;be++){let Le=H[be],st=me[Le.materialIndex];st&&st.visible&&y.push(S,Z,st,ae,oe.z,Le)}}else me.visible&&y.push(S,Z,me,ae,oe.z,null)}}let Se=S.children;for(let Z=0,me=Se.length;Z<me;Z++)We(Se[Z],J,ae,fe)}function Je(S,J,ae,fe){let de=S.opaque,Se=S.transmissive,Z=S.transparent;f.setupLightsView(ae),se===!0&&De.setGlobalState(_.clippingPlanes,ae),fe&&ie.viewport(b.copy(fe)),de.length>0&&at(de,J,ae),Se.length>0&&at(Se,J,ae),Z.length>0&&at(Z,J,ae),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function nt(S,J,ae,fe){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[fe.id]===void 0&&(f.state.transmissionRenderTarget[fe.id]=new Mn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Qn:On,minFilter:rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));let Se=f.state.transmissionRenderTarget[fe.id],Z=fe.viewport||b;Se.setSize(Z.z*_.transmissionResolutionScale,Z.w*_.transmissionResolutionScale);let me=_.getRenderTarget(),H=_.getActiveCubeFace(),be=_.getActiveMipmapLevel();_.setRenderTarget(Se),_.getClearColor(C),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),G&&ue.render(ae);let Ve=_.toneMapping;_.toneMapping=yi;let Le=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),f.setupLightsView(fe),se===!0&&De.setGlobalState(_.clippingPlanes,fe),at(S,ae,fe),ge.updateMultisampleRenderTarget(Se),ge.updateRenderTargetMipmap(Se),Q.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let ht=0,vt=J.length;ht<vt;ht++){let Mt=J[ht],ft=Mt.object,rt=Mt.geometry,wt=Mt.material,ot=Mt.group;if(wt.side===Dn&&ft.layers.test(fe.layers)){let lt=wt.side;wt.side=ln,wt.needsUpdate=!0,mt(ft,ae,fe,rt,wt,ot),wt.side=lt,wt.needsUpdate=!0,st=!0}}st===!0&&(ge.updateMultisampleRenderTarget(Se),ge.updateRenderTargetMipmap(Se))}_.setRenderTarget(me,H,be),_.setClearColor(C,V),Le!==void 0&&(fe.viewport=Le),_.toneMapping=Ve}function at(S,J,ae){let fe=J.isScene===!0?J.overrideMaterial:null;for(let de=0,Se=S.length;de<Se;de++){let Z=S[de],me=Z.object,H=Z.geometry,be=Z.group,Ve=Z.material;Ve.allowOverride===!0&&fe!==null&&(Ve=fe),me.layers.test(ae.layers)&&mt(me,J,ae,H,Ve,be)}}function mt(S,J,ae,fe,de,Se){S.onBeforeRender(_,J,ae,fe,de,Se),S.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),de.onBeforeRender(_,J,ae,fe,S,Se),de.transparent===!0&&de.side===Dn&&de.forceSinglePass===!1?(de.side=ln,de.needsUpdate=!0,_.renderBufferDirect(ae,J,fe,de,S,Se),de.side=ui,de.needsUpdate=!0,_.renderBufferDirect(ae,J,fe,de,S,Se),de.side=Dn):_.renderBufferDirect(ae,J,fe,de,S,Se),S.onAfterRender(_,J,ae,fe,de,Se)}function ut(S,J,ae){J.isScene!==!0&&(J=x);let fe=he.get(S),de=f.state.lights,Se=f.state.shadowsArray,Z=de.state.version,me=ye.getParameters(S,de.state,Se,J,ae),H=ye.getProgramCacheKey(me),be=fe.programs;fe.environment=S.isMeshStandardMaterial?J.environment:null,fe.fog=J.fog,fe.envMap=(S.isMeshStandardMaterial?Fe:xe).get(S.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&S.envMap===null?J.environmentRotation:S.envMapRotation,be===void 0&&(S.addEventListener("dispose",Pe),be=new Map,fe.programs=be);let Ve=be.get(H);if(Ve!==void 0){if(fe.currentProgram===Ve&&fe.lightsStateVersion===Z)return gt(S,me),Ve}else me.uniforms=ye.getUniforms(S),S.onBeforeCompile(me,_),Ve=ye.acquireProgram(me,H),be.set(H,Ve),fe.uniforms=me.uniforms;let Le=fe.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Le.clippingPlanes=De.uniform),gt(S,me),fe.needsLights=At(S),fe.lightsStateVersion=Z,fe.needsLights&&(Le.ambientLightColor.value=de.state.ambient,Le.lightProbe.value=de.state.probe,Le.directionalLights.value=de.state.directional,Le.directionalLightShadows.value=de.state.directionalShadow,Le.spotLights.value=de.state.spot,Le.spotLightShadows.value=de.state.spotShadow,Le.rectAreaLights.value=de.state.rectArea,Le.ltc_1.value=de.state.rectAreaLTC1,Le.ltc_2.value=de.state.rectAreaLTC2,Le.pointLights.value=de.state.point,Le.pointLightShadows.value=de.state.pointShadow,Le.hemisphereLights.value=de.state.hemi,Le.directionalShadowMap.value=de.state.directionalShadowMap,Le.directionalShadowMatrix.value=de.state.directionalShadowMatrix,Le.spotShadowMap.value=de.state.spotShadowMap,Le.spotLightMatrix.value=de.state.spotLightMatrix,Le.spotLightMap.value=de.state.spotLightMap,Le.pointShadowMap.value=de.state.pointShadowMap,Le.pointShadowMatrix.value=de.state.pointShadowMatrix),fe.currentProgram=Ve,fe.uniformsList=null,Ve}function Ot(S){if(S.uniformsList===null){let J=S.currentProgram.getUniforms();S.uniformsList=ks.seqWithValue(J.seq,S.uniforms)}return S.uniformsList}function gt(S,J){let ae=he.get(S);ae.outputColorSpace=J.outputColorSpace,ae.batching=J.batching,ae.batchingColor=J.batchingColor,ae.instancing=J.instancing,ae.instancingColor=J.instancingColor,ae.instancingMorph=J.instancingMorph,ae.skinning=J.skinning,ae.morphTargets=J.morphTargets,ae.morphNormals=J.morphNormals,ae.morphColors=J.morphColors,ae.morphTargetsCount=J.morphTargetsCount,ae.numClippingPlanes=J.numClippingPlanes,ae.numIntersection=J.numClipIntersection,ae.vertexAlphas=J.vertexAlphas,ae.vertexTangents=J.vertexTangents,ae.toneMapping=J.toneMapping}function qe(S,J,ae,fe,de){J.isScene!==!0&&(J=x),ge.resetTextureUnits();let Se=J.fog,Z=fe.isMeshStandardMaterial?J.environment:null,me=m===null?_.outputColorSpace:m.isXRRenderTarget===!0?m.texture.colorSpace:di,H=(fe.isMeshStandardMaterial?Fe:xe).get(fe.envMap||Z),be=fe.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Ve=!!ae.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),Le=!!ae.morphAttributes.position,st=!!ae.morphAttributes.normal,ht=!!ae.morphAttributes.color,vt=yi;fe.toneMapped&&(m===null||m.isXRRenderTarget===!0)&&(vt=_.toneMapping);let Mt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,ft=Mt!==void 0?Mt.length:0,rt=he.get(fe),wt=f.state.lights;if(se===!0&&(re===!0||S!==p)){let Yt=S===p&&fe.id===g;De.setState(fe,S,Yt)}let ot=!1;fe.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==wt.state.version||rt.outputColorSpace!==me||de.isBatchedMesh&&rt.batching===!1||!de.isBatchedMesh&&rt.batching===!0||de.isBatchedMesh&&rt.batchingColor===!0&&de.colorTexture===null||de.isBatchedMesh&&rt.batchingColor===!1&&de.colorTexture!==null||de.isInstancedMesh&&rt.instancing===!1||!de.isInstancedMesh&&rt.instancing===!0||de.isSkinnedMesh&&rt.skinning===!1||!de.isSkinnedMesh&&rt.skinning===!0||de.isInstancedMesh&&rt.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&rt.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&rt.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&rt.instancingMorph===!1&&de.morphTexture!==null||rt.envMap!==H||fe.fog===!0&&rt.fog!==Se||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==De.numPlanes||rt.numIntersection!==De.numIntersection)||rt.vertexAlphas!==be||rt.vertexTangents!==Ve||rt.morphTargets!==Le||rt.morphNormals!==st||rt.morphColors!==ht||rt.toneMapping!==vt||rt.morphTargetsCount!==ft)&&(ot=!0):(ot=!0,rt.__version=fe.version);let lt=rt.currentProgram;ot===!0&&(lt=ut(fe,J,de));let dt=!1,It=!1,Bt=!1,Et=lt.getUniforms(),Gt=rt.uniforms;if(ie.useProgram(lt.program)&&(dt=!0,It=!0,Bt=!0),fe.id!==g&&(g=fe.id,It=!0),dt||p!==S){ie.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Et.setValue(w,"projectionMatrix",S.projectionMatrix),Et.setValue(w,"viewMatrix",S.matrixWorldInverse);let Jt=Et.map.cameraPosition;Jt!==void 0&&Jt.setValue(w,ee.setFromMatrixPosition(S.matrixWorld)),$.logarithmicDepthBuffer&&Et.setValue(w,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&Et.setValue(w,"isOrthographic",S.isOrthographicCamera===!0),p!==S&&(p=S,It=!0,Bt=!0)}if(de.isSkinnedMesh){Et.setOptional(w,de,"bindMatrix"),Et.setOptional(w,de,"bindMatrixInverse");let Yt=de.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Et.setValue(w,"boneTexture",Yt.boneTexture,ge))}de.isBatchedMesh&&(Et.setOptional(w,de,"batchingTexture"),Et.setValue(w,"batchingTexture",de._matricesTexture,ge),Et.setOptional(w,de,"batchingIdTexture"),Et.setValue(w,"batchingIdTexture",de._indirectTexture,ge),Et.setOptional(w,de,"batchingColorTexture"),de._colorsTexture!==null&&Et.setValue(w,"batchingColorTexture",de._colorsTexture,ge));let Vt=ae.morphAttributes;if((Vt.position!==void 0||Vt.normal!==void 0||Vt.color!==void 0)&&ze.update(de,ae,lt),(It||rt.receiveShadow!==de.receiveShadow)&&(rt.receiveShadow=de.receiveShadow,Et.setValue(w,"receiveShadow",de.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(Gt.envMap.value=H,Gt.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&J.environment!==null&&(Gt.envMapIntensity.value=J.environmentIntensity),It&&(Et.setValue(w,"toneMappingExposure",_.toneMappingExposure),rt.needsLights&&pt(Gt,Bt),Se&&fe.fog===!0&&Ce.refreshFogUniforms(Gt,Se),Ce.refreshMaterialUniforms(Gt,fe,B,z,f.state.transmissionRenderTarget[S.id]),ks.upload(w,Ot(rt),Gt,ge)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(ks.upload(w,Ot(rt),Gt,ge),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&Et.setValue(w,"center",de.center),Et.setValue(w,"modelViewMatrix",de.modelViewMatrix),Et.setValue(w,"normalMatrix",de.normalMatrix),Et.setValue(w,"modelMatrix",de.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let Yt=fe.uniformsGroups;for(let Jt=0,bi=Yt.length;Jt<bi;Jt++){let dn=Yt[Jt];it.update(dn,lt),it.bind(dn,lt)}}return lt}function pt(S,J){S.ambientLightColor.needsUpdate=J,S.lightProbe.needsUpdate=J,S.directionalLights.needsUpdate=J,S.directionalLightShadows.needsUpdate=J,S.pointLights.needsUpdate=J,S.pointLightShadows.needsUpdate=J,S.spotLights.needsUpdate=J,S.spotLightShadows.needsUpdate=J,S.rectAreaLights.needsUpdate=J,S.hemisphereLights.needsUpdate=J}function At(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return m},this.setRenderTargetTextures=function(S,J,ae){let fe=he.get(S);fe.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),he.get(S.texture).__webglTexture=J,he.get(S.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:ae,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,J){let ae=he.get(S);ae.__webglFramebuffer=J,ae.__useDefaultFramebuffer=J===void 0};let tn=w.createFramebuffer();this.setRenderTarget=function(S,J=0,ae=0){m=S,P=J,N=ae;let fe=!0,de=null,Se=!1,Z=!1;if(S){let H=he.get(S);if(H.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(w.FRAMEBUFFER,null),fe=!1;else if(H.__webglFramebuffer===void 0)ge.setupRenderTarget(S);else if(H.__hasExternalTextures)ge.rebindTextures(S,he.get(S.texture).__webglTexture,he.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Le=S.depthTexture;if(H.__boundDepthTexture!==Le){if(Le!==null&&he.has(Le)&&(S.width!==Le.image.width||S.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(S)}}let be=S.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(Z=!0);let Ve=he.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ve[J])?de=Ve[J][ae]:de=Ve[J],Se=!0):S.samples>0&&ge.useMultisampledRTT(S)===!1?de=he.get(S).__webglMultisampledFramebuffer:Array.isArray(Ve)?de=Ve[ae]:de=Ve,b.copy(S.viewport),R.copy(S.scissor),j=S.scissorTest}else b.copy(te).multiplyScalar(B).floor(),R.copy(U).multiplyScalar(B).floor(),j=q;if(ae!==0&&(de=tn),ie.bindFramebuffer(w.FRAMEBUFFER,de)&&fe&&ie.drawBuffers(S,de),ie.viewport(b),ie.scissor(R),ie.setScissorTest(j),Se){let H=he.get(S.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+J,H.__webglTexture,ae)}else if(Z){let H=J;for(let be=0;be<S.textures.length;be++){let Ve=he.get(S.textures[be]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+be,Ve.__webglTexture,ae,H)}}else if(S!==null&&ae!==0){let H=he.get(S.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,H.__webglTexture,ae)}g=-1},this.readRenderTargetPixels=function(S,J,ae,fe,de,Se,Z,me=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let H=he.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Z!==void 0&&(H=H[Z]),H){ie.bindFramebuffer(w.FRAMEBUFFER,H);try{let be=S.textures[me],Ve=be.format,Le=be.type;if(!$.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=S.width-fe&&ae>=0&&ae<=S.height-de&&(S.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+me),w.readPixels(J,ae,fe,de,Xe.convert(Ve),Xe.convert(Le),Se))}finally{let be=m!==null?he.get(m).__webglFramebuffer:null;ie.bindFramebuffer(w.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(S,J,ae,fe,de,Se,Z,me=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let H=he.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Z!==void 0&&(H=H[Z]),H)if(J>=0&&J<=S.width-fe&&ae>=0&&ae<=S.height-de){ie.bindFramebuffer(w.FRAMEBUFFER,H);let be=S.textures[me],Ve=be.format,Le=be.type;if(!$.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,st),w.bufferData(w.PIXEL_PACK_BUFFER,Se.byteLength,w.STREAM_READ),S.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+me),w.readPixels(J,ae,fe,de,Xe.convert(Ve),Xe.convert(Le),0);let ht=m!==null?he.get(m).__webglFramebuffer:null;ie.bindFramebuffer(w.FRAMEBUFFER,ht);let vt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await vu(w,vt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,st),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Se),w.deleteBuffer(st),w.deleteSync(vt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,J=null,ae=0){let fe=Math.pow(2,-ae),de=Math.floor(S.image.width*fe),Se=Math.floor(S.image.height*fe),Z=J!==null?J.x:0,me=J!==null?J.y:0;ge.setTexture2D(S,0),w.copyTexSubImage2D(w.TEXTURE_2D,ae,0,0,Z,me,de,Se),ie.unbindTexture()};let jt=w.createFramebuffer(),_n=w.createFramebuffer();this.copyTextureToTexture=function(S,J,ae=null,fe=null,de=0,Se=null){Se===null&&(de!==0?(Rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=de,de=0):Se=0);let Z,me,H,be,Ve,Le,st,ht,vt,Mt=S.isCompressedTexture?S.mipmaps[Se]:S.image;if(ae!==null)Z=ae.max.x-ae.min.x,me=ae.max.y-ae.min.y,H=ae.isBox3?ae.max.z-ae.min.z:1,be=ae.min.x,Ve=ae.min.y,Le=ae.isBox3?ae.min.z:0;else{let Vt=Math.pow(2,-de);Z=Math.floor(Mt.width*Vt),me=Math.floor(Mt.height*Vt),S.isDataArrayTexture?H=Mt.depth:S.isData3DTexture?H=Math.floor(Mt.depth*Vt):H=1,be=0,Ve=0,Le=0}fe!==null?(st=fe.x,ht=fe.y,vt=fe.z):(st=0,ht=0,vt=0);let ft=Xe.convert(J.format),rt=Xe.convert(J.type),wt;J.isData3DTexture?(ge.setTexture3D(J,0),wt=w.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ge.setTexture2DArray(J,0),wt=w.TEXTURE_2D_ARRAY):(ge.setTexture2D(J,0),wt=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,J.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,J.unpackAlignment);let ot=w.getParameter(w.UNPACK_ROW_LENGTH),lt=w.getParameter(w.UNPACK_IMAGE_HEIGHT),dt=w.getParameter(w.UNPACK_SKIP_PIXELS),It=w.getParameter(w.UNPACK_SKIP_ROWS),Bt=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,Mt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Mt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,be),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ve),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Le);let Et=S.isDataArrayTexture||S.isData3DTexture,Gt=J.isDataArrayTexture||J.isData3DTexture;if(S.isDepthTexture){let Vt=he.get(S),Yt=he.get(J),Jt=he.get(Vt.__renderTarget),bi=he.get(Yt.__renderTarget);ie.bindFramebuffer(w.READ_FRAMEBUFFER,Jt.__webglFramebuffer),ie.bindFramebuffer(w.DRAW_FRAMEBUFFER,bi.__webglFramebuffer);for(let dn=0;dn<H;dn++)Et&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,he.get(S).__webglTexture,de,Le+dn),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,he.get(J).__webglTexture,Se,vt+dn)),w.blitFramebuffer(be,Ve,Z,me,st,ht,Z,me,w.DEPTH_BUFFER_BIT,w.NEAREST);ie.bindFramebuffer(w.READ_FRAMEBUFFER,null),ie.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(de!==0||S.isRenderTargetTexture||he.has(S)){let Vt=he.get(S),Yt=he.get(J);ie.bindFramebuffer(w.READ_FRAMEBUFFER,jt),ie.bindFramebuffer(w.DRAW_FRAMEBUFFER,_n);for(let Jt=0;Jt<H;Jt++)Et?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Vt.__webglTexture,de,Le+Jt):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Vt.__webglTexture,de),Gt?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Yt.__webglTexture,Se,vt+Jt):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Yt.__webglTexture,Se),de!==0?w.blitFramebuffer(be,Ve,Z,me,st,ht,Z,me,w.COLOR_BUFFER_BIT,w.NEAREST):Gt?w.copyTexSubImage3D(wt,Se,st,ht,vt+Jt,be,Ve,Z,me):w.copyTexSubImage2D(wt,Se,st,ht,be,Ve,Z,me);ie.bindFramebuffer(w.READ_FRAMEBUFFER,null),ie.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Gt?S.isDataTexture||S.isData3DTexture?w.texSubImage3D(wt,Se,st,ht,vt,Z,me,H,ft,rt,Mt.data):J.isCompressedArrayTexture?w.compressedTexSubImage3D(wt,Se,st,ht,vt,Z,me,H,ft,Mt.data):w.texSubImage3D(wt,Se,st,ht,vt,Z,me,H,ft,rt,Mt):S.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Se,st,ht,Z,me,ft,rt,Mt.data):S.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Se,st,ht,Mt.width,Mt.height,ft,Mt.data):w.texSubImage2D(w.TEXTURE_2D,Se,st,ht,Z,me,ft,rt,Mt);w.pixelStorei(w.UNPACK_ROW_LENGTH,ot),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,lt),w.pixelStorei(w.UNPACK_SKIP_PIXELS,dt),w.pixelStorei(w.UNPACK_SKIP_ROWS,It),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Bt),Se===0&&J.generateMipmaps&&w.generateMipmap(wt),ie.unbindTexture()},this.initRenderTarget=function(S){he.get(S).__webglFramebuffer===void 0&&ge.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ge.setTextureCube(S,0):S.isData3DTexture?ge.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ge.setTexture2DArray(S,0):ge.setTexture2D(S,0),ie.unbindTexture()},this.resetState=function(){P=0,N=0,m=null,ie.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};var ju=`#vivre{position:fixed;inset:0;z-index:3000;background:#0d1c24;color:#fff;font:15px/1.35 Overpass,system-ui,sans-serif;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none;color-scheme:dark;-webkit-tap-highlight-color:transparent}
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
`;var Ge=(i,e,t)=>Math.max(e,Math.min(t,i)),Ee=(i,e,t)=>i+(e-i)*t,ct=(i,e,t)=>(t=Ge((t-i)/(e-i),0,1),t*t*(3-2*t)),et=(i,e,t)=>{let n=Math.imul(i|0,374761393)^Math.imul(e|0,668265263)^Math.imul(t|0,1274126177);return n=Math.imul(n^n>>>13,1103515245),n^=n>>>16,(n>>>0)/4294967296},Hc=(i,e,t)=>{let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s;return r=r*r*(3-2*r),o=o*o*(3-2*o),Ee(Ee(et(n,s,t),et(n+1,s,t),r),Ee(et(n,s+1,t),et(n+1,s+1,t),r),o)-.5},Xn=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)),zi=async(i,e="deflate-raw")=>new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream(e))).arrayBuffer());async function Yu(i){let{bounds:[[e,t],[n,s]],relief:r}=i,o=Math.PI/180,a=111320*Math.cos((e+n)/2*o),l=111320,c=(s-t)*a,u=(n-e)*l,d=ce=>(ce-t)*a-c/2,h=ce=>u/2-(ce-e)*l,[v,E]=r.n,T=await zi(Xn(r.h)),y=v*E,f=new Float32Array(y);{let ce=new Int32Array(y);for(let _e=0,Me=0;_e<E;_e++)for(let Ne=0;Ne<v;Ne++,Me++){let Be=T[Me]|T[Me+y]<<8,Te=Be&1?-(Be+1>>1):Be>>1;ce[Me]=Me?Te+(Ne?ce[Me-1]:0)+(_e?ce[Me-v]:0)-(Ne&&_e?ce[Me-v-1]:0):r.z,f[Me]=ce[Me]/r.unit}}let A=1e9;for(let ce=0;ce<y;ce++)f[ce]<A&&(A=f[ce]);for(let ce=0;ce<y;ce++)f[ce]-=A;let M=c/(v-1),_=u/(E-1),F=(ce,_e,Me,Ne,Be)=>_e+.5*Be*(Me-ce+Be*(2*ce-5*_e+4*Me-Ne+Be*(3*(_e-Me)+Ne-ce))),P=(ce,_e)=>{let Me=Ge((ce+c/2)/M,1,v-3.001),Ne=Ge((_e+u/2)/_,1,E-3.001),Be=Me|0,Te=Ne|0,Ae=Me-Be,We=Ne-Te,Je=(Te-1)*v+Be-1,nt=at=>F(f[at],f[at+1],f[at+2],f[at+3],Ae);return F(nt(Je),nt(Je+v),nt(Je+2*v),nt(Je+3*v),We)},N=(ce,_e)=>{let Me=Ge((ce+c/2)/M,0,v-1.001),Ne=Ge((_e+u/2)/_,0,E-1.001),Be=Me|0,Te=Ne|0,Ae=Me-Be,We=Ne-Te,Je=Te*v+Be;return Ee(Ee(f[Je],f[Je+1],Ae),Ee(f[Je+v],f[Je+v+1],Ae),We)},m=(ce,_e)=>Math.hypot(N(ce+9,_e)-N(ce-9,_e),N(ce,_e+9)-N(ce,_e-9))/18,g={trail:0,foot:1,road:2,major:3},p=[.55,.9,4.2,6.6],b=32,R=new Map,j=(ce,_e)=>ce*4096+_e,C=[],V=(ce,_e,Me,Ne,Be,Te)=>{let Ae=C.length/6;C.push(ce,_e,Me,Ne,Be,Te);let We=12,Je=Math.floor((Math.min(ce,Me)-We+c/2)/b),nt=Math.floor((Math.max(ce,Me)+We+c/2)/b),at=Math.floor((Math.min(_e,Ne)-We+u/2)/b),mt=Math.floor((Math.max(_e,Ne)+We+u/2)/b);for(let ut=Je;ut<=nt;ut++)for(let Ot=at;Ot<=mt;Ot++){let gt=j(ut,Ot),qe=R.get(gt);qe||R.set(gt,qe=[]),qe.push(Ae)}},L=[];for(let ce in i.vec)for(let _e of i.vec[ce]){let Me=_e.map(Ne=>[d(Ne[1]),h(Ne[0])]);L.push({k:g[ce],p:Me});for(let Ne=1;Ne<Me.length;Ne++)V(...Me[Ne-1],...Me[Ne],g[ce],-1)}let z={d:99,k:-1,x:0,z:0,s:0},B=(ce,_e,Me=12,Ne=null)=>{z.d=Me,z.k=-1;let Be=R.get(j(Math.floor((ce+c/2)/b),Math.floor((_e+u/2)/b)));if(Be)for(let Te of Be){let Ae=Te*6;if(Ne&&!Ne(C[Ae+4],C[Ae+5]))continue;let We=C[Ae],Je=C[Ae+1],nt=C[Ae+2]-We,at=C[Ae+3]-Je,mt=Ge(((ce-We)*nt+(_e-Je)*at)/(nt*nt+at*at||1),0,1),ut=We+nt*mt,Ot=Je+at*mt,gt=Math.hypot(ce-ut,_e-Ot);gt<z.d&&(z.d=gt,z.k=C[Ae+4],z.x=ut,z.z=Ot,z.s=C[Ae+5]<0?-1:C[Ae+5]+mt)}return z},O=8,X=i.bati.n,te=new Float32Array(X*O),U=new Int32Array(X),q=[],K=100,se=Math.ceil(c/K),re=new Uint8Array(se*Math.ceil(u/K)),W=new Map;{let ce=await zi(Xn(i.bati.d)),_e=[3,3,2,2,2,2],Me=_e.map(()=>new Int32Array(X)),Ne=0;_e.forEach((Ae,We)=>{for(let Je=0;Je<Ae;Je++)for(let nt=0;nt<X;nt++)Me[We][nt]|=ce[Ne++]<<8*Je});let Be=0,Te=0;for(let Ae=0;Ae<X;Ae++){let We=At=>At&1?-(At+1>>1):At>>1;Be+=We(Me[0][Ae]),Te+=We(Me[1][Ae]);let Je=Be/10-c/2,nt=Te/10-u/2,at=Me[5][Ae],mt=at&7,ut=at>>3&7;mt!==1?q.push({i:Ae,n:1,et:ut}):q[q.length-1].n++;let Ot=q.length-1;U[Ae]=Ot,te.set([Je,nt,Me[2][Ae]/10,Me[3][Ae]/10,Me[4][Ae]/4096*2*Math.PI,mt<3?ut>1?5.5:2.75:(at>>6)/4,et(Ot,1,5),mt],Ae*O);let gt=((nt+u/2)/K|0)*se+((Je+c/2)/K|0);mt!==1&&re[gt]<255&&re[gt]++;let qe=j((Je+c/2)/128|0,(nt+u/2)/128|0),pt=W.get(qe);pt||W.set(qe,pt=[]),pt.push(Ae)}}let ee=(ce,_e)=>{let Me=0,Ne=(ce+c/2)/K-.5,Be=(_e+u/2)/K-.5,Te=Math.floor(Ne),Ae=Math.floor(Be),We=Ne-Te,Je=Be-Ae;for(let[nt,at,mt]of[[Te,Ae,(1-We)*(1-Je)],[Te+1,Ae,We*(1-Je)],[Te,Ae+1,(1-We)*Je],[Te+1,Ae+1,We*Je]])Me+=mt*Math.min(4,nt>=0&&at>=0&&nt<se&&re[at*se+nt]||0);return Me/4},oe=(ce,_e,Me,Ne)=>{for(let Be=Math.floor((ce-Me+c/2)/128);Be<=Math.floor((ce+Me+c/2)/128);Be++)for(let Te=Math.floor((_e-Me+u/2)/128);Te<=Math.floor((_e+Me+u/2)/128);Te++){let Ae=W.get(j(Be,Te));if(Ae)for(let We of Ae)Ne(We*O)}},x=(ce,_e,Me)=>{let Ne=Math.cos(te[ce+4]),Be=Math.sin(te[ce+4]),Te=_e-te[ce],Ae=Me-te[ce+1],We=Math.abs(Te*Ne+Ae*Be)-te[ce+2]/2,Je=Math.abs(Ae*Ne-Te*Be)-te[ce+3]/2;return We>0&&Je>0?Math.hypot(We,Je):Math.max(We,Je)},G=new Set,I=(ce,_e,Me)=>{let Ne=!1;return oe(ce,_e,70,Be=>{!Ne&&!G.has(Be)&&x(Be,ce,_e)<Me&&(Ne=!0)}),Ne},w=ce=>{let _e=q[ce];if(_e.y===void 0){let Me=1e9,Ne=-1e9;for(let Be=_e.i;Be<_e.i+_e.n;Be++){let Te=Be*O,Ae=Math.cos(te[Te+4]),We=Math.sin(te[Te+4]);for(let[Je,nt]of[[0,0],[1,1],[1,-1],[-1,1],[-1,-1]]){let at=N(te[Te]+(Ae*Je*te[Te+2]-We*nt*te[Te+3])/2,te[Te+1]+(We*Je*te[Te+2]+Ae*nt*te[Te+3])/2);Me=Math.min(Me,at),Ne=Math.max(Ne,at)}}_e.mn=Me,_e.mx=Ne,_e.y=Math.max(Ee(Me,Ne,.72),Ne-1.4)+.25}return _e.y},ne=new Map;q.forEach((ce,_e)=>{let Me=ce.i*O,Ne=Math.hypot(te[Me+2],te[Me+3])/2+9;if(!(te[Me+7]>2))for(let Be=Math.floor((te[Me]-Ne)/32);Be<=Math.floor((te[Me]+Ne)/32);Be++)for(let Te=Math.floor((te[Me+1]-Ne)/32);Te<=Math.floor((te[Me+1]+Ne)/32);Te++){let Ae=j(Be+2e3,Te+2e3),We=ne.get(Ae);We||ne.set(Ae,We=[]),We.push(_e)}});let Q=(ce,_e,Me)=>{let Ne=ne.get(j(Math.floor(ce/32)+2e3,Math.floor(_e/32)+2e3));if(Ne)for(let Be of Ne){let Te=q[Be],Ae=99;for(let nt=Te.i;nt<Te.i+Te.n;nt++)Ae=Math.min(Ae,x(nt*O,ce,_e));if(Ae>7)continue;let We=w(Be)-.22,Je=Math.max(0,Ae-1.3);Me=Math.min(Me,We+Je*.5),Me<We&&(Me+=Math.min(1.2,We-Me)*(1-ct(1.2,5.5,Ae)))}return Me},$=(ce,_e)=>{let Me=90,Ne=0,Be=0,Te=-1,Ae=Math.floor((ce+c/2)/b),We=Math.floor((_e+u/2)/b);for(let Je=Ae-2;Je<=Ae+2;Je++)for(let nt=We-2;nt<=We+2;nt++){let at=R.get(j(Je,nt));if(at)for(let mt of at){let ut=mt*6;if(C[ut+4]<2||C[ut+5]>=0)continue;let Ot=C[ut],gt=C[ut+1],qe=C[ut+2]-Ot,pt=C[ut+3]-gt,At=Ge(((ce-Ot)*qe+(_e-gt)*pt)/(qe*qe+pt*pt||1),0,1),tn=Math.hypot(ce-Ot-qe*At,_e-gt-pt*At);tn<Me&&(Me=tn,Ne=Ot+qe*At,Be=gt+pt*At,Te=C[ut+4])}}return{d:Me,x:Ne,z:Be,k:Te}},ie=i.trail.pts,k=ie.map(ce=>[d(ce[1]),h(ce[0])]),he=0,ge=[0];for(let ce=1;ce<k.length;ce++)ge.push(he+=Math.hypot(k[ce][0]-k[ce-1][0],k[ce][1]-k[ce-1][1]));let xe=Math.floor(he),Fe=new Float32Array(xe),Y=new Float32Array(xe);for(let ce=0,_e=0;ce<xe;ce++){for(;_e<ge.length-2&&ge[_e+1]<ce;)_e++;let Me=(ce-ge[_e])/(ge[_e+1]-ge[_e]||1);Fe[ce]=Ee(k[_e][0],k[_e+1][0],Me),Y[ce]=Ee(k[_e][1],k[_e+1][1],Me)}let D=Math.hypot(k[0][0]-k[k.length-1][0],k[0][1]-k[k.length-1][1])<40,le=ce=>(D?(ce%xe+xe)%xe:Ge(ce,0,xe-1))|0,ye=(ce,_e)=>{let Me=Math.ceil(_e*2.5),Ne=[],Be=0;for(let Ae=-Me;Ae<=Me;Ae++)Be+=Ne[Ae+Me]=Math.exp(-Ae*Ae/(2*_e*_e));let Te=new Float32Array(xe);for(let Ae=0;Ae<xe;Ae++){let We=0;for(let Je=-Me;Je<=Me;Je++)We+=ce[le(Ae+Je)]*Ne[Je+Me];Te[Ae]=We/Be}return Te},Ce=new Uint8Array(xe),we=new Float32Array(xe);for(let ce=0;ce<xe;ce++){let _e=B(Fe[ce],Y[ce],9);Ce[ce]=_e.k<0?0:_e.k}for(let ce=0;ce<xe;){let _e=ce;for(;_e<xe&&Ce[_e]>=2==Ce[ce]>=2;)_e++;if(Ce[ce]>=2&&_e-ce<14)for(let Me=ce;Me<_e;Me++)Ce[Me]=1;ce=_e}for(let ce=0;ce<xe;ce++)we[ce]=Ce[ce]===2?1.25:Ce[ce]===3?8.8:0;let tt=ye(we,7),De=ye(Fe,2.2),ke=ye(Y,2.2);for(let ce=0;ce<xe;ce++){let _e=le(ce-1),Me=le(ce+1),Ne=De[Me]-De[_e],Be=ke[Me]-ke[_e],Te=Math.hypot(Ne,Be)||1;Fe[ce]=De[ce]-Be/Te*tt[ce],Y[ce]=ke[ce]+Ne/Te*tt[ce]}{let ce=ye(Fe,1.6),_e=ye(Y,1.6);Fe.set(ce),Y.set(_e)}for(let ce=0;ce<xe;ce++)oe(Fe[ce],Y[ce],70,_e=>{x(_e,Fe[ce],Y[ce])<.35&&G.add(_e)});let ue=new Map;for(let ce=0;ce<xe;ce++){let _e=j(Math.floor(Fe[ce]/8)+2e3,Math.floor(Y[ce]/8)+2e3),Me=ue.get(_e);Me||ue.set(_e,Me=[]),Me.push(ce)}let ze=(ce,_e,Me)=>{let Ne=Math.floor(ce/8)+2e3,Be=Math.floor(_e/8)+2e3;for(let Te=Ne-1;Te<=Ne+1;Te++)for(let Ae=Be-1;Ae<=Be+1;Ae++)for(let We of ue.get(j(Te,Ae))||[])if(Math.hypot(Fe[We]-ce,Y[We]-_e)<Me)return!0;return!1};for(let ce=0;ce<xe;ce+=2){let _e=le(ce+2);Ce[ce]<2&&(D||_e>ce)&&V(Fe[ce],Y[ce],Fe[_e],Y[_e],0,ce)}let Oe=(i.ruisseaux||[]).map(ce=>{let _e=[];for(let Me=0;Me<ce.length;Me+=2)_e.push([d(ce[Me+1]),h(ce[Me])]);return _e}),Re=new Map,Xe=[];for(let ce of Oe)for(let _e=1;_e<ce.length;_e++){let Me=Xe.length/4,[Ne,Be]=ce[_e-1],[Te,Ae]=ce[_e];Xe.push(Ne,Be,Te,Ae);for(let We=Math.floor((Math.min(Ne,Te)-6)/b);We<=Math.floor((Math.max(Ne,Te)+6)/b);We++)for(let Je=Math.floor((Math.min(Be,Ae)-6)/b);Je<=Math.floor((Math.max(Be,Ae)+6)/b);Je++){let nt=j(We+2e3,Je+2e3),at=Re.get(nt);at||Re.set(nt,at=[]),at.push(Me)}}let Ie={d:9,x:0,z:0},it=(ce,_e)=>{Ie.d=9;let Me=Re.get(j(Math.floor(ce/b)+2e3,Math.floor(_e/b)+2e3));if(Me)for(let Ne of Me){let Be=Ne*4,Te=Xe[Be],Ae=Xe[Be+1],We=Xe[Be+2]-Te,Je=Xe[Be+3]-Ae,nt=Ge(((ce-Te)*We+(_e-Ae)*Je)/(We*We+Je*Je||1),0,1),at=Math.hypot(ce-Te-We*nt,_e-Ae-Je*nt);at<Ie.d&&(Ie.d=at,Ie.x=Te+We*nt,Ie.z=Ae+Je*nt)}return Ie},pe={},He=new Map,je=(ce,_e)=>{let Me=He.get(j(Math.floor(ce/b)+2e3,Math.floor(_e/b)+2e3));if(Me)for(let[Ne,Be,Te,Ae,We]of Me){let Je=Te-Ne,nt=Ae-Be,at=Ge(((ce-Ne)*Je+(_e-Be)*nt)/(Je*Je+nt*nt||1),0,1);if(Math.hypot(ce-Ne-Je*at,_e-Be-nt*at)<We/2+.5)return!0}return!1},Ye=(ce,_e,Me=!0)=>{let Ne=P(ce,_e);if(!Me)return Ne;let Be=B(ce,_e,12),Te=Be.k<0?0:p[Be.k],Ae=Be.k>=2?ct(.15,.4,ee(ce,_e)):0,We=Ae*2.9,Je=Be.k<0?1:ct(Te+We,Te+We+2.8,Be.d),nt=Hc(ce/5.3,_e/5.3,21),at=nt*.34+Hc(ce/1.7,_e/1.7,22)*.11;if(Ne=Q(ce,_e,Ne),Be.k>=0&&Je<1){let ut=P(Be.x,Be.z);Ne=Ee(Ee(ut,Ne,Be.k>=2?.12+.55*ct(Te,Te+We+.1,Be.d):.22),Ne,Je),Be.k===0&&(Ne-=.07*(1-ct(.2,.9,Be.d)))}if(Ae>0&&Be.d>Te-.2&&Be.d<Te+1.6){let ut=(.2+.36*(nt+.5))*ct(Te-.15,Te+.5,Be.d)*(1-ct(Te+.75,Te+1.5,Be.d));pe.prepare&&pe.prepare(ce,_e),!je(ce,_e)&&!ze(ce,_e,1.5)&&(Ne+=ut*Ae*(.75+.9*(Hc(ce/.9,_e/.9,23)+.5)*.5))}let mt=it(ce,_e);if(mt.d<5&&Je>0){let ut=P(mt.x,mt.z);Ne=Ee(Ne,Ee(Math.min(ut,Ne+.3)-.62,Ne,ct(.7,3.8,mt.d)),Je)}return Ne+at*Je*Je*(1-.6*Ae)},Ue=(ce,_e)=>{_e=D?(_e%xe+xe)%xe:Ge(_e,0,xe-1);let Me=_e|0;return Ee(ce[Me],ce[le(Me+1)],_e-Me)},Pe=new Float32Array(xe);for(let ce=0;ce<xe;ce++)Pe[ce]=Ye(Fe[ce],Y[ce]);let Ke=ye(Pe,1.3);return Object.assign(pe,{X:d,Z:h,WX:c,WZ:u,KX:a,KY:l,N:xe,boucle:D,ix:le,px:Fe,pz:Y,py:Ke,sol:Ce,at:Ue,h:Ye,lisse:P,vite:N,pente:m,proche:B,ville:ee,autour:oe,dedans:I,ote:G,passe:ze,F:te,FS:O,BN:X,GR:q,GI:U,socle:w,rue:$,ecart:x,entrees:He,lines:L,HALF:p,C:b,z0:A,far:null,ruisseaux:Oe,flot:it,entree:je,allees:[]})}var Ju=Math.PI/180,Mr=i=>new xt(i),iv={matin:[[127,12],"#ffd9b0",2.5,"#a9c2ea",.56,"#c9d4e6",.34,"#f3e2d2","#6f9fd6",1,.66],jour:[[196,27],"#fff0dc",2.5,"#a6c4f0",.6,"#dbe4f0",.36,"#d3e2f0","#4a86cf",.8,.52],soir:[[236,5],"#ffa873",2.5,"#9caee0",.5,"#bdb4d2",.28,"#ffc8a0","#6a86c4",1.2,.84],nuit:[[118,40],"#b9cdff",.085,"#7f97cf",.029,"#98a9cf",.02,"#1b2234","#050a18",.75,1.75]},Ze={uSun:{value:new ve(0,1,0)},uSunC:{value:new xt},uSkyC:{value:new xt},uGndC:{value:new xt},uHor:{value:new xt},uZen:{value:new xt},uAir:{value:new bt(1,1)},uTime:{value:0},uWind:{value:new ve(.8,.6,.8)},ex:1,uSoir:{value:0},uNuit:{value:0},uEye:{value:new ve},uOm:{value:null},uOmS:{value:new bt(1,1)},uL0:{value:null},uL1:{value:null},uK0:{value:new ve(1e9,0,1)},uK1:{value:new ve(1e9,0,1)},uLampe:{value:new Pt(0,0,-1,0)},uMet:{value:new Pt(0,0,0,0)},uVoile:{value:new xt}},$u=`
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
`,Lt=$u,Qu=i=>{Lt=(i?`
#define HDR
`:"")+$u},Ft={sun:new xt,sky:new xt,gnd:new xt,hor:new xt,zen:new xt,ex:1},Zu=i=>{let e=i.r*.3+i.g*.55+i.b*.15;return new xt(e*.97,e*.995,e*1.045)};function Ku(i){let[[e,t],n,s,r,o,a,l,c,u,d,h]=iv[i],v=e*Ju,E=t*Ju;Ze.uSun.value.set(Math.sin(v)*Math.cos(E),Math.sin(E),-Math.cos(v)*Math.cos(E)),Ze.uSunC.value.copy(Mr(n)).multiplyScalar(s),Ze.uSkyC.value.copy(Mr(r)).multiplyScalar(o),Ze.uGndC.value.copy(Mr(a)).multiplyScalar(l),Ze.uHor.value.copy(Mr(c)),Ze.uZen.value.copy(Mr(u)),Ze.uAir.value.set(d,h),Ze.ex=Ft.ex=h,Ft.sun.copy(Ze.uSunC.value),Ft.sky.copy(Ze.uSkyC.value),Ft.gnd.copy(Ze.uGndC.value),Ft.hor.copy(Ze.uHor.value),Ft.zen.copy(Ze.uZen.value),Ze.uSoir.value=i==="soir"?1:0,Ze.uNuit.value=i==="nuit"?1:0}function eh(i,e,t,n){let s=Math.max(ct(0,.55,i)*.95,e*ct(t+22,t-40,n)),r=Ze.uNuit.value>.5;if(Ze.uMet.value.set(i,e,t,s),i+e<.001){Ze.uSunC.value.copy(Ft.sun),Ze.uSkyC.value.copy(Ft.sky),Ze.uGndC.value.copy(Ft.gnd),Ze.uHor.value.copy(Ft.hor),Ze.uZen.value.copy(Ft.zen),Ze.ex=Ft.ex;return}let o=Zu(Ft.sun),a=Zu(Ft.sky).lerp(Ft.sky,.35);a.r+=o.r*(r?.02:.1),a.g+=o.g*(r?.02:.1),a.b+=o.b*(r?.02:.1),r&&(a.r+=.017,a.g+=.01,a.b+=.004);let l=a.clone().multiplyScalar(r?1.05:.94),c=new xt(Ft.sun.r*.34+Ft.sky.r,Ft.sun.g*.34+Ft.sky.g,Ft.sun.b*.34+Ft.sky.b);r&&c.set(Ft.sun.r*.34+Ft.sky.r+.02,Ft.sun.g*.34+Ft.sky.g+.011,Ft.sun.b*.34+Ft.sky.b+.004),Ze.uSunC.value.copy(Ft.sun).multiplyScalar(1-.95*s),Ze.uSkyC.value.copy(Ft.sky).lerp(a,s),Ze.uGndC.value.copy(Ft.gnd).lerp(a.clone().multiplyScalar(.72),s),Ze.uVoile.value.copy(c).lerp(l,s),Ze.uHor.value.copy(Ft.hor).lerp(l,s),Ze.uZen.value.copy(Ft.zen).lerp(l.clone().multiplyScalar(.8),s),Ze.ex=Ee(Ft.ex,r?Ft.ex:Math.min(1.25,Ft.ex*1.75),s)}function th(i,e){let t=new St({side:ln,depthWrite:!1,depthTest:!0,uniforms:{...Ze,Q:{value:e}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform sampler2D Q;${Lt}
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
gl_FragColor=vec4(tone(c),1.);}`}),n=new _t(new vi(1,48,24),t);return n.frustumCulled=!1,n.renderOrder=5,i.add(n),n}function nh(i,e,t){let n=new yt,s=new Float32Array(t*4);for(let a=0;a<t;a++)s.set([et(a,1,1),et(a,2,1),et(a,3,1),et(a,4,1)],a*4);n.setAttribute("position",new Qe(new Float32Array(t*3),3)),n.setAttribute("a",new Qe(s,4));let r={value:1},o=[1,3.1].map((a,l)=>{let c=new St({transparent:!0,depthWrite:!1,uniforms:{...Ze,uPix:r,uB:{value:a}},vertexShader:`attribute vec4 a;uniform float uPix,uB;varying float k;varying vec3 vL;${Lt}
void main(){vec3 b=vec3(26.,11.,26.)*uB;vec3 w=a.xyz*b;float t=uTime,f=uMet.x,g=.6+.4*sin(t*.21)*sin(t*.083+1.);w+=vec3(sin(t*.7+a.w*40.)*.6+t*(.5+2.1*f*g),-t*(.9+a.w*.7+f*.5),cos(t*.5+a.w*50.)*.6+t*.8*f*g);
vec3 r=mod(w-uEye,b)-b*.5;r.y+=2.;vec4 q=viewMatrix*vec4(r+uEye,1.);float d=length(r);gl_Position=projectionMatrix*q;gl_PointSize=uPix*(.012+.016*a.w)*(1.+.85*f)*mix(1.,2.1,step(1.5,uB))/max(-q.z,.3);k=smoothstep(1.,2.6,d)*smoothstep(b.x*.5,b.x*.3,d)*.85;vL=vec3(.9)*(uSkyC*(1.3+.45*f)+uSunC*.25+nui(r+uEye,normalize(-r),1.)*1.6);}`,fragmentShader:`varying float k;varying vec3 vL;${Lt}void main(){float r=length(gl_PointCoord-.5)*2.;float a=(1.-smoothstep(.2,1.,r))*k;if(a<.02)discard;gl_FragColor=vec4(tone(vL),a*.92);}`}),u=new Nn(l?n.clone():n,c);return u.frustumCulled=!1,u.renderOrder=9,i.add(u),u});return{uPix:r,L:o,maj(a){o[0].geometry.setDrawRange(0,Math.round(Ee(e,t,ct(0,.9,a)))),o[1].visible=a>.04,o[1].geometry.setDrawRange(0,Math.round(t*.8*ct(0,1,a)))}}}function ih(i,e){let t=new Wn;t.setAttribute("position",new Qe(new Float32Array([0,0,-.34,.1,0,.12,-.1,0,.12,.03,0,-.1,.62,0,.02,.07,0,.16,.62,0,.02,1.12,0,.2,.56,0,.2,-.03,0,-.1,-.07,0,.16,-.62,0,.02,-.62,0,.02,-.56,0,.2,-1.12,0,.2,0,0,.1,.11,0,.4,-.11,0,.4]),3)),t.instanceCount=e;let n=new Float32Array(e*4);for(let o=0;o<e;o++)n.set([et(o,4,1),et(o,4,2),et(o,4,3),et(o,4,4)],o*4);t.setAttribute("a",new Xt(n,4));let s=new St({side:2,uniforms:{...Ze,uC:{value:new ve}},vertexShader:`attribute vec4 a;uniform vec3 uC;varying vec3 vW;${Lt}
void main(){float t=uTime*(.10+.07*a.x)*(a.w>.5?1.:-1.)+a.y*40.,R=22.+75.*a.x;vec3 c=uC+vec3((a.y-.5)*190.,26.+44.*a.z,(a.w-.5)*190.);vec3 o=c+vec3(cos(t)*R,sin(t*.7+a.z*9.)*5.,sin(t)*R);float s=a.w>.5?1.:-1.;vec2 d=vec2(-sin(t),cos(t))*s;float plane=smoothstep(-.2,.5,sin(uTime*.23+a.z*30.)),f=sin(uTime*(7.+3.*a.x)+a.y*20.)*(1.-plane);vec3 p=position*(.75+.55*a.x);float w=abs(position.x);p.y+=w*(.16+f*.75)*.8;p.xy=mat2(.93,.36*s,-.36*s,.93)*p.xy;vec3 q=vec3(-d.y*p.x-d.x*p.z,p.y,d.x*p.x-d.y*p.z);vW=o+q;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:`varying vec3 vW;${Lt}void main(){vec3 r=vW-cameraPosition;gl_FragColor=vec4(tone(air(vec3(.035,.03,.026)*(uSkyC*1.5+uSunC*.4),r)),1.);}`}),r=new _t(t,s);return r.frustumCulled=!1,i.add(r),{o:r,maj(o){let a=s.uniforms.uC.value;a.distanceTo(o)>260&&a.copy(o)}}}var yn=Math.PI,br=(i,e)=>((e-i+yn)%(2*yn)+2*yn)%(2*yn)-yn,Vs=(i,e)=>Ge(i,-e,e),sv={pas:{d:.64,ph:[.25,.75,0,.5],F:.75,bob:.012},trot:{d:.44,ph:[.5,0,0,.5],F:1.25,bob:.035},galop:{d:.28,ph:[.5,.6,.02,.12],F:1.7,bob:.16,saut:1},bond:{d:.24,ph:[0,.02,.03,.05],F:1.9,bob:.42,saut:1}},rv={biche:{nom:"cerf",pas:[1,1.25],trot:[3,2],galop:[8,4.4],bond:[7.5,4.6],lev:.1,neige:.06,cou:[-1.05,-.78,.95],son:1},cerf:{nom:"cerf",pas:[1,1.35],trot:[3,2.1],galop:[8,4.6],bond:[7.5,4.8],lev:.1,neige:.06,cou:[-1.02,-.74,.92],son:1},renard:{nom:"renard",pas:[.8,.62],trot:[2.6,.98],galop:[8,2.1],bond:[6,2.1],lev:.05,neige:.025,cou:[-.75,-.5,.25],son:.35},elan:{nom:"elan",pas:[1.1,2.15],trot:[4,3.4],galop:[7,4.6],bond:[7,4.6],lev:.22,neige:.12,cou:[-.62,-.36,.3],son:1.6}},Vc={cerf:[" cerf mulet"," cerfs mulets"],renard:[" renard roux"," renards roux"],elan:[" \xE9lan"," \xE9lans"]};async function sh(i,e,t,n,s){let r=n.os.length,o=Object.fromEntries(n.os.map((x,G)=>[x,G])),a={};await Promise.all(Object.entries(n.betes).map(async([x,G])=>{let I=(await zi(Xn(G.d))).buffer,w=G.n,ne=new yt,Q=(k,he,ge)=>new k(I.slice(he,he+ge*k.BYTES_PER_ELEMENT)),$=Q(Int16Array,0,w*3),ie=new Float32Array(w*3);for(let k=0;k<w*3;k++)ie[k]=$[k]/32767*G.e;ne.setAttribute("position",new Qe(ie,3)),ne.setAttribute("nm",new Qe(Q(Int8Array,w*6,w*4),4,!0)),ne.setAttribute("skinIndex",new Qe(Q(Uint8Array,w*10,w*4),4)),ne.setAttribute("skinWeight",new Qe(Q(Uint8Array,w*14,w*4),4,!0)),ne.setAttribute("c",new Qe(Q(Uint8Array,w*18,w*4),4,!0)),ne.setIndex(new Qe(Q(Uint16Array,w*22,G.t*3),1)),a[x]={g:ne,J:G.j}}));let l=new St({lights:!0,side:2,uniforms:{...hn.clone($e.lights),...Ze,Q:{value:t.Q}},vertexShader:`#include <common>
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
varying vec3 vW,vN,vC,vP;varying float vM;uniform sampler2D Q;${Lt}
/* le faisceau \xE9troit de la frontale porte jusqu'\xE0 l'animal */
vec3 phare(vec3 n){if(uLampe.w<=0.)return vec3(0.);vec3 r=vW-uEye;float d=length(r);r/=d;return vec3(1.,.94,.85)*uLampe.w*smoothstep(.80,.985,dot(r,uLampe.xyz))*(.3+.7*max(dot(n,-r),0.))*.62/(1.+d*d*.0035);}
void main(){vec3 r=vW-cameraPosition;float d=length(r);vec3 e=r/d,n=normalize(vN);if(!gl_FrontFacing)n=-n;float sh=getShadowMask()*om(vW);vec3 k=mix(vec3(dot(vC,vec3(.3,.5,.2))),vC,.74)*.92,c;
if(vM<.5){/* poil : m\xE8ches couch\xE9es vers l'arri\xE8re, duvet clair en contre-jour */float f=1.-smoothstep(10.,38.,d);vec2 q=vec2(vP.z*3.2+vP.x*1.3,vP.y*7.5+abs(vP.x)*6.);vec4 a=texture2D(Q,q),b=texture2D(Q,q*2.7+.4);k*=mix(1.,.72+.24*a.r+.36*b.r,.35+.65*f);n=normalize(n+vec3(a.b-.5,(b.b-.5)*.7,a.a-.5)*.75*f);float ao=.62+.38*smoothstep(-.9,.3,n.y);c=k*(lum(n,sh,ao)+uSkyC*.40+nui(vW,n,.8)+phare(n));float z=pow(1.-max(dot(-e,normalize(vN)),0.),2.6);c+=sqrt(k)*z*(uSkyC*.22+uSunC*sh*(.05+.30*pow(max(dot(e,uSun),0.),2.))+nui(vW,-e,.8)*.10);
/* flocons accroch\xE9s au dos quand il neige */c=mix(c,vec3(.82,.88,.96)*(lum(n,sh,1.)+nui(vW,n,.8)),smoothstep(.55,.95,n.y+(b.r-.5)*.8)*uMet.x*.55);}
else if(vM<1.5){vec3 f=reflect(e,n);c=k*lum(n,sh,.6)+mix(uHor,uZen,.4)*smoothstep(.1,.8,f.y)*.35+uSunC*pow(max(dot(f,uSun),0.),90.)*2.*sh;if(uLampe.w>0.){/* reflet des yeux dans la frontale */vec3 v=normalize(vW-uEye);c+=vec3(.70,1.,.55)*uLampe.w*smoothstep(.72,.97,dot(v,uLampe.xyz))*smoothstep(-.15,.55,dot(n,-v))*3.4/(1.+d*d*.0009);}}
else{float w=vM<2.5?.35:.12;vec3 f=reflect(e,n);if(vM>2.5)k*=.75+.5*texture2D(Q,vec2(vP.x+vP.z,vP.y*.3)*6.).r;c=k*(lum(n,sh,.8)+nui(vW,n,.8)+phare(n))+mix(uHor,uZen,.4)*w*.2*smoothstep(0.,1.,f.y)+uSunC*pow(max(dot(f,uSun),0.),24.)*w*.3*sh;}
gl_FragColor=vec4(tone(air(c,r)),1.);}`}),c=140,u=new yt,d=new Qe(new Float32Array(c*3),3),h=new Qe(new Float32Array(c*4),4),v=new Qe(new Float32Array(c*3).fill(-99),3);u.setAttribute("position",d),u.setAttribute("v",h),u.setAttribute("b",v);let E=0,T=new St({transparent:!0,depthWrite:!1,uniforms:{...Ze,uPix:t.uPix,Q:{value:t.Q}},vertexShader:`attribute vec4 v;attribute vec3 b;uniform float uPix;varying float vA,vB;varying vec3 vL,vW;${Lt}
void main(){float t=uTime-b.x,k=t/b.y;vec3 p=position+(b.z>.5?v.xyz*(1.-exp(-t*2.2))/2.2+vec3(.25*t*t,.10*t,.1*t):v.xyz*t-vec3(0.,3.2*t*t,0.));vW=p;vB=v.w;vec4 q=viewMatrix*vec4(p,1.);float s=b.z>.3&&b.z<.5?.035+.15*k:b.z>.5?.10+.50*k:.12+.42*k;vA=k<0.||k>1.?0.:(1.-k)*smoothstep(0.,.08,k)*(b.z>.5?.13:b.z>.3?.50:b.z>.1?.30:.72);gl_Position=vA>0.?projectionMatrix*q:vec4(2.);gl_PointSize=min(uPix*s/max(-q.z,.4),200.);vL=vec3(.86,.89,.94)*(uSkyC*1.2+uSunC*.5+nui(p,normalize(cameraPosition-p),.6)*1.2);}`,fragmentShader:`varying float vA,vB;varying vec3 vL,vW;uniform sampler2D Q;${Lt}void main(){vec2 u=gl_PointCoord-.5;float r=length(u)*2.,n=texture2D(Q,u*.4+vB).r,a=smoothstep(1.,.2,r+(n-.5)*.9)*vA;a*=smoothstep(1.,.7,r);if(a<.005)discard;gl_FragColor=vec4(tone(air(vL,vW-cameraPosition)),a);}`}),y=new Nn(u,T);y.frustumCulled=!1,y.renderOrder=8,e.add(y);let f=(x,G,I,w,ne,Q,$,ie)=>{let k=E++%c;d.setXYZ(k,x,G,I),h.setXYZW(k,w,ne,Q,Math.random()),v.setXYZ(k,Ze.uTime.value,$,ie?1:0),d.needsUpdate=h.needsUpdate=v.needsUpdate=!0},A=(x,G,I,w,ne)=>{for(let Q=0;Q<w;Q++){let $=Math.random()*2*yn,ie=Math.random();f(x+Math.cos($)*.15*ne,G+.03,I+Math.sin($)*.15*ne,Math.cos($)*(.4+ie)*ne,(.8+1.4*Math.random())*ne,Math.sin($)*(.4+ie)*ne,.55+.5*ie,!1)}},M=new ve;class _{constructor(G){let{g:I,J:w}=a[G],ne=n.os.map(()=>new Oi);this.k=G,this.q=rv[G],this.J=w,this.B=ne,ne.forEach(($,ie)=>{let k=n.par[ie],he=k<0?[0,0,0]:w[k];$.position.set(w[ie][0]-he[0],w[ie][1]-he[1],w[ie][2]-he[2]),$.rotation.order="YXZ",k>=0&&ne[k].add($)}),this.m=new Di(I,l),this.m.add(ne[0]),this.m.updateMatrixWorld(!0),this.m.bind(new Zi(ne)),this.m.frustumCulled=!1,this.m.castShadow=this.m.receiveShadow=!0,this.m.visible=!1,this.m.rotation.order="YXZ",e.add(this.m);let Q=$=>[-w[$][2],w[$][1]];this.L=["AG","AD","PG","PD"].map($=>{let ie=[0,1,2,3].map(xe=>o[$[0]+xe+$[1]]),k=ie.map(Q),he=[0,1,2].map(xe=>[Math.hypot(k[xe+1][0]-k[xe][0],k[xe+1][1]-k[xe][1]),Math.atan2(k[xe+1][1]-k[xe][1],k[xe+1][0]-k[xe][0])]),ge=(k[2][0]-k[0][0])*(k[1][1]-k[0][1])-(k[2][1]-k[0][1])*(k[1][0]-k[0][0]);return{I:ie,Q:k,s:he,sg:Math.sign(ge),av:$[0]==="A",x:w[ie[0]][0],base:Math.atan2(k[3][1]-k[0][1],k[3][0]-k[0][0]),app:!0}}),this.b0=Q(0),this.t0=Q(1),this.ec=this.L[0].Q[3][0]-this.L[2].Q[3][0],this.mi=(this.L[0].Q[3][0]+this.L[2].Q[3][0])/2}pose(G,I,w,ne=1){return Object.assign(this,{x:G,z:I,cap:w,cc:w,v:0,vc:0,al:"pas",ph:Math.random(),h:0,hc:0,look:0,lc:0,ly:0,lp:0,ech:ne,t:Math.random()*9,tq:Math.random()*9,plie:0,plc:0,saut:null,ry:0,tang:0,ro:[0,0],y:i.h(G,I)}),this.m.scale.setScalar(ne),this.m.visible=!0,this.maj(0,null),this}cache(){this.m.visible=!1}maj(G,I){let{q:w,B:ne,L:Q,ech:$}=this,ie=qe=>G?1-Math.exp(-G*qe):1,k=sv[this.al],[he,ge]=w[this.al];this.t+=G,this.v+=Ge(this.vc-this.v,-G*(this.vc<.1?9:7),G*(this.al==="pas"?2.2:9));let xe=br(this.cap,this.cc),Fe=Ge(this.v/(he*.5),0,1);this.cap+=Ge(xe,-G*(1.1+this.v*.5),G*(1.1+this.v*.5))*(this.v>.05||Math.abs(xe)>.3?1:0),this.x+=Math.sin(this.cap)*this.v*G,this.z-=Math.cos(this.cap)*this.v*G;let Y=ge*$*Ee(.55,1,Ge(this.v/he,0,1)),D=Y*k.d*(this.v>.03?1:0),le=this.ph;this.ph=(this.ph+G*this.v/Y)%1,this.ph<le&&(this.tc=(this.tc||0)+1),this.h=Ee(this.h,this.hc,ie(2.4)),this.look=Ee(this.look,this.lc,ie(5)),this.plie=Ee(this.plie,this.plc,ie(6)),this.am=Ee(this.am||0,Fe,ie(8));let ye=this.am,Ce=Math.sin(this.cap),we=Math.cos(this.cap),tt=(qe,pt)=>i.h(this.x+Ce*qe+we*pt,this.z-we*qe+Ce*pt)-w.neige*$,De=Q.map(qe=>tt(qe.Q[3][0]*$,qe.x*$)),ke=(De[0]+De[1])/2,ue=(De[2]+De[3])/2;this.tang=Ee(this.tang,Vs(Math.atan2(ke-ue,this.ec*$),.7),ie(9));let ze=(ke+ue)/2;this.y=G?Ee(this.y,ze,ie(14)):ze;let Oe=0,Re=0;if(this.saut){let qe=this.saut;qe.t+=G;let pt=qe.t/qe.d;pt<1?(Oe=4*qe.h*pt*(1-pt),Re=Ee(.75,-1.05,ct(.05,.95,pt)),this.x+=Math.sin(this.cap)*qe.l/qe.d*G,this.z-=Math.cos(this.cap)*qe.l/qe.d*G):(qe.fini||(qe.fini=!0,A(this.x+Ce*.4,this.y,this.z-we*.4,14,1.1)),Re=-.85*(1-ct(1.5,2.4,pt)),pt>2.4&&(this.saut=null))}let Xe=(this.ph-k.ph[2]+2)%1,Ie=k.saut?ct(k.d,1,Xe):0,it=ye*Math.min(1.3,this.b0[1]/.84*(this.k==="renard"?1.35:1))*(k.saut?k.bob*4*Math.max(0,(Xe-k.d)/(1-k.d)*(1-(Xe-k.d)/(1-k.d))):k.bob*Math.cos(this.ph*4*yn)),pe=k.saut?ye*(this.al==="bond"?.16:.13)*Math.sin((Xe-k.d*.5)*2*yn):0,He=this.al==="galop"?ye*.22*Math.cos((Xe-.05)*2*yn):0,je=this.m,Ye=this.tang+Re;je.position.set(this.x,this.y+Oe,this.z),je.rotation.set(Ye,-this.cap,Vs(-xe*this.v*.03,.12));let Ue=pe-He,Pe=it-this.plie*.1*this.b0[1],Ke=pe+He-this.h*.06-this.plie*.05;ne[0].position.y=this.J[0][1]+Pe,ne[0].rotation.x=Ue,ne[1].rotation.x=Ke-Ue;let ce=(qe,pt,At)=>[pt*Math.cos(qe)-At*Math.sin(qe),pt*Math.sin(qe)+At*Math.cos(qe)],_e=[this.b0[0],this.b0[1]+Pe],Me=ce(Ue,this.t0[0]-this.b0[0],this.t0[1]-this.b0[1]),Ne=[_e[0]+Me[0],_e[1]+Me[1]],Be=Math.cos(this.tang),Te=Math.sin(this.tang);Q.forEach((qe,pt)=>{let At=(this.ph-k.ph[pt]+2)%1,tn=qe.Q[3],jt=At>k.d?(At-k.d)/(1-k.d):-1,_n,S=0,J=0;jt<0?_n=D/$*(.5-At/k.d):(_n=D/$*(-.5+ct(.05,.95,jt)),S=Math.sin(jt*yn)*w.lev*(k.saut?1.5:this.al==="trot"?1.3:1)*ye,J=Math.sin(Ge(jt*1.25,0,1)*yn)*ye,k.saut&&(S+=it*.92,_n*=1.15)),_n*=ye,this.saut&&!this.saut.fini&&(S+=.04,J=qe.av?.8:.3,_n+=qe.av?.06:-.1);let ae=Oe?0:(De[pt]-this.y)/$,fe=tn[0]+_n,de=ae,Se=fe*Be+de*Te,Z=-tn[0]*0-fe*Te+de*Be+tn[1]+S;Oe&&(Se=fe,Z=tn[1]+S),jt<0&&qe.sw&&this.v>3&&k.saut&&ye>.5&&(pt%2===0&&A(this.x+Ce*_n,this.y,this.z-we*_n,this.k==="renard"?1:3,this.k==="renard"?.5:.9),this.pose_=pt),qe.sw=jt>=0;let me=qe.av?Ne:_e,H=qe.av?Ke:Ue,be=qe.av?this.t0:this.b0,Ve=ce(H,qe.Q[0][0]-be[0],qe.Q[0][1]-be[1]),Le=[me[0]+Ve[0],me[1]+Ve[1]],[[st,ht],[vt,Mt],[ft,rt]]=qe.s,wt=Math.atan2(Z-Le[1],Se-Le[0])-qe.base,ot=rt+wt*.85-J*k.F*(qe.av?1:.62),lt=Se-Math.cos(ot)*ft,dt=Z-Math.sin(ot)*ft,It=lt-Le[0],Bt=dt-Le[1],Et=Math.hypot(It,Bt),Gt=st+vt-.002;Et>Gt&&(It*=Gt/Et,Bt*=Gt/Et,Et=Gt),Et=Math.max(Et,Math.abs(st-vt)+.01);let Vt=Math.atan2(Bt,It),Yt=Math.acos(Ge((st*st+Et*Et-vt*vt)/(2*st*Et),-1,1)),Jt=Vt+qe.sg*Yt,bi=Le[0]+Math.cos(Jt)*st,dn=Le[1]+Math.sin(Jt)*st,Ea=Math.atan2(Le[1]+Bt-dn,Le[0]+It-bi),Cn=Jt-ht,Gi=Ea-Mt,Cr=ot-rt,an=jt<0?0:-J*(qe.av?1.1:1)+.25*ct(.7,1,jt);ne[qe.I[0]].rotation.x=Cn-H,ne[qe.I[1]].rotation.x=Gi-Cn,ne[qe.I[2]].rotation.x=Cr-Gi,ne[qe.I[3]].rotation.x=br(0,an-Cr)});let Ae=w.cou,We=this.h,Je=this.t,nt=0,at=0;if(I){let qe=o.tete,pt=this.J[qe][1]*$*.95,At=I.x-this.x-Ce*-this.J[qe][2]*$,tn=I.z-this.z+we*-this.J[qe][2]*$;nt=Vs(br(this.cap,Math.atan2(At,-tn)),2.2),at=Vs(Math.atan2(I.y-this.y-pt,Math.hypot(At,tn))-this.tang*Math.cos(nt),.5)}this.ly=Ee(this.ly,nt*this.look,ie(4.5)),this.lp=Ee(this.lp,at*this.look,ie(4.5));let mt=ye*(this.al==="pas"?Math.sin(this.ph*4*yn)*.05-.16:this.k==="renard"?-.22:-.1),ut=We>.7?Math.sin(Je*5.2)*.035:0,Ot=this.look*(1-We)*.06;ne[2].rotation.set(Ae[0]*We+mt*.6+Ot-this.plie*.25,-this.ly*.3,0),ne[3].rotation.set(Ae[1]*We+mt*.4+Ot*.6,-this.ly*.3,0),ne[4].rotation.set(Ae[2]*We-mt*.8+ut-Ot+this.lp+(this.incl?.1:0),-this.ly*.38,(this.incl||0)*.3-this.ly*.06),this.tq-=G,this.tq<0&&(this.tq=.8+Math.random()*3.5,this.ro[Math.random()*2|0]=(Math.random()-.5)*1.1),this.ro[0]*=1-ie(3)*(G?1:0),this.ro[1]*=1-ie(3)*(G?1:0);let gt=Ge((this.v-4)/4,0,1);if(ne[5].rotation.set(-.15*this.look+.7*gt,.55*(1-this.look)+this.ro[0]+.3*gt,0),ne[6].rotation.set(-.15*this.look+.7*gt,-.55*(1-this.look)+this.ro[1]-.3*gt,0),this.k==="renard"){let qe=Ge(this.v/3,0,1),pt=Math.sin(Je*(1.3+5*qe))*(.16-.08*qe);ne[7].rotation.set(-.35*qe+.12+(this.saut?-.5:0),pt,0),ne[8].rotation.set(-.18*qe+.05*Math.sin(Je*2.1),pt*1.3,0)}else{let qe=Math.sin(Je*11)*Math.max(0,Math.sin(Je*.9+this.ech*20)-.86)*5;ne[7].rotation.set(-.5*gt,qe*.5,0),ne[8].rotation.set(-.3*gt,qe*.5,0)}if(G&&this.k!=="renard"&&I&&(this.bu=(this.bu||1)-G)<0&&(this.bu=this.v>2?.8:2.6+Math.random(),We<.5)){je.updateMatrixWorld(),M.set(0,-.13*(this.k==="elan"?2.6:1),-.3*(this.k==="elan"?2.1:1)).applyMatrix4(ne[4].matrixWorld);let qe=this.cap+this.ly;for(let pt=0;pt<3;pt++)f(M.x,M.y,M.z,Math.sin(qe)*(.5+pt*.2),-.12,-Math.cos(qe)*(.5+pt*.2),1.3+pt*.3,!0)}}}let F=i.N,P=i.ix,N=x=>{i.boucle||(x=Math.max(2,Math.min(F-3,x)));let G=P(x-2),I=P(x+2);return[i.px[I]-i.px[G],i.pz[I]-i.pz[G]]},m=(x,G,I)=>!i.dedans(x,G,I)&&!s.arbre(x,G,I*.7+.5)&&!s.decor(x,G,I+.6)&&Math.abs(x)<i.WX/2-30&&Math.abs(G)<i.WZ/2-30,g=(x,G,I,w)=>{let ne=i.px[P(x)],Q=i.pz[P(x)],$=i.py[P(x)]+1.6,ie=Math.hypot(G-ne,I-Q),k=Math.ceil(ie/3);for(let he=1;he<k;he++){let ge=he/k,xe=Ee(ne,G,ge),Fe=Ee(Q,I,ge);if(i.vite(xe,Fe)+.25>Ee($,w+.9,ge)||i.dedans(xe,Fe,.3))return!1}return!0},p=(x,G,I,w,ne,Q)=>{for(let $=0;$<60;$++){let ie=x+(et($,G,71)-.5)*(40+$),k=(et($>>1,G,72)<.5?-1:1)*($&1?-1:1),he=Ee(w,ne,et($,G,73)),ge=P(ie),[xe,Fe]=N(ie),Y=Math.hypot(xe,Fe)||1,D=i.px[ge]-Fe/Y*he*k,le=i.pz[ge]+xe/Y*he*k,ye=i.vite(D,le);if(!m(D,le,Q)||i.passe(D,le,w*.7)||i.entree(D,le)||Math.abs(ye-i.py[ge])>7||i.pente(D,le)>.75)continue;let Ce=i.proche(D,le,12);if(!(Ce.k>=2&&Ce.d<i.HALF[Ce.k]+2.6)&&!(!g(ie-42,D,le,ye)||!g(ie-22,D,le,ye)))return{s:ie,x:D,z:le,sd:k,u:xe/Y,v:Fe/Y,d:he}}return null},b=(x,G,I=0,w=2)=>{let ne=null,Q=-1e9;for(let $=0;$<16;$++){let ie=$/16*2*yn,k=Math.sin(ie),he=-Math.cos(ie),ge=0;for(;ge<8;ge++){let le=x.x+k*(ge+1)*5,ye=x.z+he*(ge+1)*5;if(!m(le,ye,.8)||i.pente(le,ye)>.9||ge>=I&&i.passe(le,ye,6))break}let xe=x.x-G.x,Fe=x.z-G.z,Y=Math.hypot(xe,Fe)||1,D=ge*.35+(k*xe+he*Fe)/Y*1.6+Math.cos(ie-x.cap)*.5;ge>w&&D>Q&&(Q=D,ne=[ie,ge*5])}return ne},R={},j=x=>{let G=R[x]=R[x]||[],I=G.find(w=>!w.m.visible);return I||G.push(I=new _(x)),I};j("biche"),j("cerf"),j("renard"),j("elan");let C=t.fige?7:Math.random()*1e6|0,V=560,L=Math.max(3,Math.round((F-300)/V)),z=x=>250+x*(F-300)/L+(et(x,C,80)-.5)*160,B=[["cerf","renard","elan","cerf"],["renard","cerf","elan","cerf"],["cerf","elan","renard","cerf"]][C%3],O=null,X=-1,te={cerf:0,renard:0,elan:0},U=()=>{if(O)for(let x of O.A)x.cache();O=null},q=(x,G,I)=>{let w=z(x),ne=P(w),Q=i.ville(i.px[ne],i.pz[ne]),$=G||B[(x+(C>>3))%4];!G&&$==="elan"&&(Q>.12||i.py[ne]+i.z0<1560)&&($=et(x,C,81)<.6?"cerf":"renard");let ie=C+x*13,k=$==="renard"?p(w,ie,0,Q>.25?5:4.5,Q>.25?10:7.5,.7):$==="elan"?p(w,ie,0,10,16,1.6):p(w,ie,0,7.5,14,1.2);return k?K($,k,ie,Q):null},K=(x,G,I,w)=>{let ne=[],Q=k=>et(I,k,90),$=Math.atan2(G.u,-G.v),ie={k:x,s:G.s,A:ne,t:0,vu:!1,pres:!1,ville:w};if(x==="cerf"){let k=1+Math.round(Q(1)*3.2),he=Q(2)<.62;for(let ge=0;ge<k;ge++){let xe=G.x,Fe=G.z;if(ge){let D=!1;for(let le=0;le<14&&!D;le++){let ye=Q(10+ge*20+le)*6.28,Ce=2.2+3.6*Q(11+ge*20+le)+ge*.5;xe=G.x+Math.cos(ye)*Ce,Fe=G.z+Math.sin(ye)*Ce,D=m(xe,Fe,1.1)&&!i.passe(xe,Fe,7)&&!i.entree(xe,Fe)&&ne.every(we=>Math.hypot(we.x-xe,we.z-Fe)>2)&&i.pente(xe,Fe)<.8&&!(we=>we.k>=2&&we.d<i.HALF[we.k]+2.4)(i.proche(xe,Fe,12))}if(!D)continue}let Y=j(ge===0&&he?"cerf":"biche").pose(xe,Fe,Q(4+ge)*6.28,ge===0&&he?1.08:ge===k-1&&k>2?.76:.94+.08*Q(5+ge));Y.etat="broute",Y.hc=Y.h=Q(6+ge)<.75?1:0,Y.att=Q(7+ge)*.9,Y.tt=2+5*Q(8+ge),ne.push(Y)}ie.calme=Q(3)<(w>.25?.5:.22)}else if(x==="elan"){let k=j("elan").pose(G.x,G.z,$+(Q(1)<.5?.35:yn-.35),.97+.1*Q(2));k.etat="broute",k.hc=k.h=.8,k.tt=3,k.att=.5,ne.push(k)}else{let k=j("renard").pose(G.x,G.z,$+(G.sd>0?-yn/2:yn/2),1);ie.jeu=w<.2&&Q(1)<.5?"mulote":"guide",k.etat="ecoute",k.tt=1.5,ie.jeu==="mulote"&&k.pose(G.x,G.z,$+(Q(2)-.5)*1.4,1),ne.push(k)}return ie},se={vus:te,get cur(){return O},Bete:_,pool:R,NR:L,sR:z,bouffee:f,fine(x,G,I,w,ne){for(let Q=0;Q<2;Q++){let $=E%c,ie=Math.random()*6.28;f(x+Math.cos(ie)*.05,G+.01,I+Math.sin(ie)*.05,w+Math.cos(ie)*.3,.35+.5*Math.random(),ne+Math.sin(ie)*.3,.32+.22*Math.random(),!1),v.setZ($,.25)}},eclat(x,G,I,w,ne,Q=9){for(let $=0;$<Q;$++){let ie=E%c,k=Math.random()*6.28,he=.5+1.6*Math.random();f(x,G,I,w+Math.cos(k)*he,.3+1.7*Math.random(),ne+Math.sin(k)*he,.22+.26*Math.random(),!1),v.setZ(ie,.4)}},montre(x,G,I,w,ne={}){U();let Q=P(G+I),[$,ie]=N(G+I),k=Math.hypot($,ie)||1;return O=K(x,{s:G+I,x:i.px[Q]-ie/k*w,z:i.pz[Q]+$/k*w,sd:Math.sign(w)||1,u:$/k,v:ie/k,d:w},ne.h||3,0),X=-2,O},saute(){U(),X=-1},cible:null,cri:null,maj(x,G,I,w,ne){let Q=G.s;if((X!==-2||O&&(Q>O.s+110||Q<O.s-260))&&(O&&(Q>O.s+75||Q<O.s-220)&&(U(),X=-1),!O))for(let he=0;he<L;he++){let ge=z(he);if(ge-Q>-8&&ge-Q<175&&he!==X){X=he,O=q(he);break}}if(se.cible=null,!O)return;O.t+=x;let $={x:I.x,y:I.y-.1,z:I.z},ie=1e9,k=null;for(let he of O.A){let ge=Math.hypot(he.x-$.x,he.z-$.z);if(he.d=ge,ge<ie&&(ie=ge,k=he),he.m.castShadow=ge<48,ge>45&&he.v<.1&&(he.vd=(he.vd||0)-x)<0){he.vd=.6;for(let Fe=1;Fe<26&&!m(he.x,he.z,.7);Fe++)he.x+=Math.cos(Fe*2.4)*Fe*.5,he.z+=Math.sin(Fe*2.4)*Fe*.5}if(he.saute=(he.saute||0)+x,ge>85&&he.saute<.12)continue;let xe=Math.min(he.saute,.12);he.saute=0,O.k==="renard"?W(he,xe,ge,$,G,Q):re(he,xe,ge,$,G),he.maj(xe,ge<75?$:null)}if(k&&ie<60){let he=br(G.cap,Math.atan2(k.x-I.x,-(k.z-I.z)));se.cible={g:he,d:ie,y:k.y+k.J[o.tete][1]*k.ech*.7},!O.vu&&Math.abs(he)<1.1&&ie<(O.k==="renard"?22:O.k==="elan"?42:33)&&x&&g(Q,k.x,k.z,k.y)&&(O.vu=!0,te[O.k]+=O.A.length)}if(k&&k.v>2&&x&&s.son){let he=((k.tc||0)+k.ph)*(k.al==="bond"?1:2)|0;he!==k.np&&(k.np=he,s.son("pas",Vs(se.cible?se.cible.g:0,1),Ge(1-ie/45,0,1)*k.q.son))}}},re=(x,G,I,w,ne)=>{let Q=O,$=x.k==="elan",ie=$?34:27+ne.v*1.5,k=$?0:Q.calme?4:9+ne.v*.8;if(x.tt-=G,x.etat==="broute"){if(x.lc=0,x.tt<0){x.tt=2+5*Math.random();let he=Math.random();if(x.vc>0)x.vc=0,x.hc=$?.8:1;else if(he<.35)x.hc=0,x.lc=0,x.tt=1.5+Math.random()*2;else if(he<.6){let ge=x.cap+(Math.random()-.5)*1.2,xe=x.x+Math.sin(ge)*3,Fe=x.z-Math.cos(ge)*3;m(xe,Fe,1.2)&&!i.passe(xe,Fe,7)&&!i.entree(xe,Fe)&&(x.cc=ge,x.al="pas",x.vc=x.q.pas[0]*.55,x.hc=$?.5:.55,x.tt=1.6+Math.random()*1.5)}else x.hc=$?.8:1}I<ie&&(x.att-=G)<0&&(x.etat="guet",x.vc=0,x.tt=0)}else if(x.etat==="guet"){x.hc=0,x.lc=1,x.vc=0;let he=ne.s<Q.s+14;if(k&&I<k&&he&&x.att<-.35-x.ech*.2){let ge=b(x,w);ge?(x.etat="fuite",x.cc=ge[0],x.reste=Math.min(ge[1]-3,24+14*Math.random()),x.al=Math.random()<.7?"bond":"galop",x.vc=x.q[x.al][0]*(.85+.3*Math.random()),x.x0=x.x,x.z0=x.z,!Q.pres&&s.son&&(Q.pres=!0,s.son("souffle",Vs(br(ne.cap,Math.atan2(x.x-w.x,-(x.z-w.z))),1),.8))):x.att=99}else x.att-=G,$&&I<20&&x.tt<-4&&Math.random()<G*.5&&(x.etat="broute",x.att=6,x.tt=3,x.hc=.8);I>ie+12&&x.tt<-6&&(x.etat="broute",x.tt=1,x.att=.5)}else x.etat==="fuite"?(x.lc=0,x.hc=0,(Math.hypot(x.x-x.x0,x.z-x.z0)>x.reste||!m(x.x+Math.sin(x.cap)*3,x.z-Math.cos(x.cap)*3,.7))&&(x.vc=0,x.v<.2&&(x.al="pas",x.etat="loin",x.tt=1))):(x.lc=1,x.hc=0,I<8&&(x.etat="guet"))},W=(x,G,I,w,ne,Q)=>{let $=O;if(x.tt-=G,x.lc=I<30?1:0,$.jeu==="mulote")x.etat==="ecoute"?(x.hc=.35,x.lc=0,x.incl=Math.sin(x.t*1.7),x.plc=x.tt<.6?1:.15,x.tt<0&&I<46&&(x.saut={t:0,d:.58,h:.62,l:1.7},x.plc=0,x.etat="saut",x.incl=0,x.tt=2.6,x.nb=(x.nb||0)+1)):x.etat==="saut"?(x.hc=1,!x.saut&&x.tt<0&&(x.etat=x.nb<3&&I>10?"ecoute":"regarde",x.tt=1.6+Math.random(),x.cc=x.cap+(Math.random()-.5)*.9)):x.etat==="regarde"?(x.hc=0,x.lc=1,I<4.2&&ee(x,w)):oe(x,I,w);else{let ie=(k,he)=>{let ge=P(k),xe=i.px[ge]-x.x,Fe=i.pz[ge]-x.z;return x.cc=Math.atan2(xe,-Fe),x.vc=he,x.al=he>4.2?"galop":he>1.3?"trot":"pas",Math.hypot(xe,Fe)};if(x.etat==="ecoute")x.vc=0,x.hc=.2,$.s-Q<34+ne.v*2&&(x.etat="vient",x.sf=$.s);else if(x.etat==="vient")x.hc=.1,ie(Math.max($.s,Q+9),3+Math.max(0,ne.v-3))<1.6&&(x.etat="guide",x.sf=Math.max($.s,Q+9),x.deb=x.sf,x.tt=3,x.pa=0),I<4.5&&ee(x,w);else if(x.etat==="guide"){let k=x.sf-Q;if(x.pa>0)x.pa-=G,x.vc=0,x.lc=1,k<7+ne.v&&(x.pa=0);else{let he=Ge(ne.v+(11+ne.v*.7-k)*.45,0,9);x.sf+=(ne.v<.1&&k>9?0:he)*G,ne.v<.1&&k>9?(x.vc=0,x.lc=1):(ie(x.sf+2.2,he),x.lc=0),x.tt<0&&k>9.5+ne.v*.7&&ne.v<6&&(x.pa=1.5,x.tt=6)}(x.sf-x.deb>95||ne.v>7.5||I<4)&&ee(x,w),$.s=Math.max($.s,x.sf-30)}else oe(x,I,w)}},ee=(x,G)=>{let I=b(x,G,2)||b(x,G,2,1);if(x.etat="file",x.pa=0,x.hc=0,x.plc=0,x.incl=0,I)x.cc=I[0],x.reste=Math.min(I[1],30);else{let[w,ne]=N(O.s),Q=Math.hypot(w,ne)||1,$=(G.x-x.x)*ne-(G.z-x.z)*w>0?-1:1;x.reste=9,x.cc=Math.atan2(ne/Q*$,w/Q*$)}x.x0=x.x,x.z0=x.z,x.al="galop",x.vc=7},oe=(x,G,I)=>{x.lc=0,G<3.2&&x.t>(x.rf||0)&&(x.rf=x.t+1.5,ee(x,I)),(Math.hypot(x.x-x.x0,x.z-x.z0)>x.reste||i.dedans(x.x+Math.sin(x.cap)*1.6,x.z-Math.cos(x.cap)*1.6,.5))&&(x.vc=0,x.v<.3&&(x.al="pas",x.lc=1))};return se}var qc=`uniform vec3 uWind;
/* balancement : lent pour l'arbre entier, vif pour les feuilles */
vec3 vent(vec3 p,vec3 o,float h,float k){float t=uTime,g=.55+.45*sin(t*.31+o.x*.013+o.z*.017);vec2 b=uWind.xy*uWind.z*g*(sin(t*1.1+o.x*.21+o.z*.13)*.5+.7)*h*h*.045;p.xz+=b*k;p+=k*vec3(sin(t*5.3+p.x*3.1+p.y*2.3),sin(t*4.1+p.z*2.9+p.x)*.6,cos(t*4.7+p.z*3.3+p.y*1.7))*.016*uWind.z*g;return p;}`;function rh(i){let e=document.createElement("canvas"),t=e.width=1100,n=e.height=832,s=e.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0,t,n);let r=s.getImageData(0,0,t,n).data;return(o,a,l)=>{let c=Ge((a/o.WX+.5)*t|0,0,t-1),u=Ge((l/o.WZ+.5)*n|0,0,n-1),d=(u*t+c)*4,h=r[d],v=r[d+1],E=r[d+2],T=(2*v-h-E)/(h+v+E+1),y=(h+v+E)/3;return{ex:T,L:y,bois:ct(.05,.13,T)*ct(108,74,y),brousse:ct(.03,.12,T)}}}async function oh(i,e,t){let n=t.data,s=n.length,r=O=>t.tex(`feuille_${O}`),o=O=>t.tex(`ecorce_${O}`,!0),a=(O,X)=>new X(Xn(O).buffer),l={lights:!0,uniforms:()=>({...hn.clone($e.lights),...Ze})},c=[],u=t.low?26:t.small?38:58,d=t.low?14:26,h=new sn;e.add(h);let v=(O,X,te)=>{let U=a(O.p,Int16Array),q=a(O.q,Int8Array),K=a(O.u,Int16Array),se=O.n,re=new Float32Array(se*3),W=new Float32Array(se*4),ee=new Float32Array(se*2);for(let x=0;x<se;x++){for(let G=0;G<3;G++)re[x*3+G]=U[x*4+G]/32767*X,W[x*4+G]=q[x*4+G]/127;W[x*4+3]=q[x*4+3]/127,ee[x*2]=K[x*2]/2048*te[0],ee[x*2+1]=K[x*2+1]/2048*te[1]}let oe=new yt;return oe.setAttribute("position",new Qe(re,3)),oe.setAttribute("nm",new Qe(W,4)),oe.setAttribute("uv",new Qe(ee,2)),oe.setIndex(new Qe(a(O.i,Uint16Array),1)),oe},E=(O,X)=>`${X?"":`#include <common>
`}attribute vec4 nm;varying vec2 v;varying vec4 vN;varying vec3 vW,vT;varying float vH;${X?"":`
#include <shadowmap_pars_vertex>
`}uniform float uTime;${qc}
void main(){vec3 o=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz,wo=(modelMatrix*vec4(o,1.)).xyz;float s=length(instanceMatrix[1].xyz);vec4 p=instanceMatrix*vec4(position,1.);p.xyz=o+vent(p.xyz-o,wo,max(position.y,0.)*sqrt(s),${O?"1.":".35"});vec4 worldPosition=modelMatrix*p;vW=worldPosition.xyz;vN=vec4(normalize(mat3(instanceMatrix)*nm.xyz),nm.w);v=uv;vT=instanceColor;vH=position.y*s;
${X?"":`vec3 transformedNormal=normalMatrix*vN.xyz;
#include <shadowmap_vertex>
`}gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,T=O=>`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec2 v;varying vec4 vN;varying vec3 vW,vT;varying float vH;uniform sampler2D map;${Lt}
void main(){vec4 t=texture2D(map,v);${O?"float a=clamp((t.a-.45)/max(fwidth(t.a),.05)+.5,0.,1.);if(a<.35)discard;":"float a=1.;"}vec3 r=vW-cameraPosition,e=normalize(r),n=normalize(vN.xyz);vec3 k=t.rgb*${O?"vT*1.25":"mix(vec3(1.),vec3(.8),.3)"};float up=n.y;
{float s=${O?"smoothstep(.34,.92,up*.62+vN.w*.34+(t.g-.12)*1.3)*.92":"smoothstep(.35,.8,up)*.9"};k=mix(k*.8,vec3(.80,.86,.95),s);}
float sh=mix(.09,1.,getShadowMask())*om(vW);vec3 l=lum(n,sh,vN.w);${O?"float tr=pow(max(dot(e,uSun),0.),3.)*.9+.25*max(-dot(n,uSun),0.);l+=uSunC*tr*sh*vN.w*.2;":""}l+=nui(vW,n,vH)*(.4+.6*vN.w);
gl_FragColor=vec4(tone(air(k*l,r)),1.);}`,y=(O,X)=>new St({side:2,uniforms:{...Ze,map:{value:O}},vertexShader:E(X,!0),fragmentShader:`#include <packing>
varying vec2 v;uniform sampler2D map;void main(){${X?"if(texture2D(map,v).a<.4)discard;":""}gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}`});for(let O of n)for(let X of[0,1]){let te=X?r(O.leaf):o(O.bark),U=v(X?O.feuilles:O.bois,O.ext,X?[1,1]:O.rep),q=new St({lights:!0,side:X?2:0,uniforms:{...l.uniforms(),map:{value:te}},vertexShader:E(X),fragmentShader:T(X)}),K=new Fi(U,q,d);K.instanceColor=new Xt(new Float32Array(d*3),3),K.customDepthMaterial=y(te,X),K.castShadow=K.receiveShadow=!0,K.frustumCulled=!1,K.count=0,K.f=X,h.add(K),c.push(K)}let f=128,A=t.low?500:t.small?900:1500,M=new Map,_=new yt;_.setAttribute("position",new Qe(new Float32Array([-1,0,0,1,0,0,-1,1,0,1,1,0]),3)),_.setIndex([0,1,2,2,1,3]);let F=new St({side:2,uniforms:{...Ze,map:{value:null},uSize:{value:n.map(O=>O.size)},uN:{value:new Pt(u,A,1,0)}},vertexShader:`attribute vec4 a,b;uniform float uSize[${s}];uniform vec4 uN;varying vec2 v,q;varying vec3 vW,vT,vR;varying float vA,vH;uniform float uTime;${qc}
void main(){vec3 o=a.xyz+modelMatrix[3].xyz,d=o-cameraPosition;float D=length(d.xz);int k=int(b.w);float s=a.w*uSize[k];vR=normalize(vec3(d.z,0.,-d.x)+1e-5);s*=smoothstep(uN.x*.86,uN.x,D)*(1.-smoothstep(uN.y*.86,uN.y,D));vec3 p=o+vR*position.x*s*.5+vec3(0.,(position.y*1.015-.015)*s,0.);p=vent(p-o,o,position.y*sqrt(a.w),1.)+o;vW=p;float f=fract(a.x*7.3+a.z*3.1);v=vec2((position.x*(f>.5?.496:-.496)+.5+float((k*2+int(f*13.)%2)%4))/4.,1.-(1.-position.y*.996+float(k/2))/4.);q=vec2(position.x,position.y);vT=b.rgb;vA=min(D/400.,1.);vH=position.y*s;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);if(s<.02)gl_Position=vec4(2.);}`,fragmentShader:`varying vec2 v,q;varying vec3 vW,vT,vR;varying float vA,vH;uniform sampler2D map;${Lt}void main(){vec4 t=texture2D(map,v);if(t.a<mix(.42,.30,vA))discard;vec3 r=vW-cameraPosition,e=normalize(r),n=normalize(vR*q.x*.95+vec3(0.,(q.y-.45)*1.3+.25,0.)-e*.75);vec3 l=lum(n,mix(.92,.80,vA)*om(vW),.72+.28*q.y);l+=uSunC*pow(max(dot(e,uSun),0.),3.)*.09+nui(vW,n,vH);vec3 k=t.rgb*mix(vec3(1.12),vec3(.80,.86,.92),vA);gl_FragColor=vec4(tone(air(k*l,r)),1.);}`}),P=(O,X)=>{let te=O*f-i.WX/2,U=X*f-i.WZ/2,q=[],K=Math.floor(f/5.5),se=f/K;for(let W=0;W<K;W++)for(let ee=0;ee<K;ee++){let oe=O*64+ee,x=X*64+W,G=te+(ee+et(oe,x,1))*se,I=U+(W+et(oe,x,2))*se;if(Math.abs(G)>i.WX/2-9||Math.abs(I)>i.WZ/2-9)continue;let w=t.veg(i,G,I),ne=i.ville(G,I),Q=et(oe,x,3),$=et(oe,x,4),ie=et(oe,x,5),k=ne>.2?.11+.1*w.brousse:Math.max(w.bois*.74,w.brousse*.3,.035);if(Q>k)continue;let he=i.proche(G,I,9),ge,xe;if(ne>.2){if(ge=ie<.13?4+($*2|0):ie<.62?2:ie<.75?3:$>.5?0:6,xe=ge===6?1.6+1.4*$:ge<2?5+3*$:7+7*$,he.d<i.HALF[Math.max(he.k,0)]+(he.k>1?3.6:ge===6?.9:1.5)||i.entree(G,I)||i.dedans(G,I,ge===6?.8:2.6))continue}else{let le=i.vite(G,I)+i.z0;if(Q<w.bois*.74&&ie<ct(1900,2450,le)*.8+.07?(ge=4+($*2|0),xe=7+11*$*$):Q<w.bois*.74?(ge=ie>.93&&le>1800?3:ie>.86&&le<1750?2:ie>.45?0:1,xe=ge===3?7+5*$:ge===2?7+6*$:2.6+2.9*$):w.brousse>.35?(ge=ie>.5?6:1,xe=1.2+1.5*$):(ge=7,xe=.5+.75*$),he.k>=0&&he.d<i.HALF[he.k]+(xe<1.4?.55+xe*.5:.9+xe*.12)||i.dedans(G,I,2)||i.flot(G,I).d<1.6)continue}let Fe=Ge(w.L/105,.7,1.3),Y=.86+.28*et(oe,x,7),D=et(oe,x,8);q.push([G,i.h(G,I)-.06,I,xe,...ge===7?[1.25*Y,1.1*Y,1.55*Y]:ge>3&&ge<6?[.64*Y,.74*Y,.7*Y]:[(1.02+.45*D)*Y*Fe,1.02*Y*Fe,(.92-.2*D)*Y*Fe],ge,et(oe,x,9)*6.28])}let re={P:q,x:te+f/2,z:U+f/2,used:0};if(q.length){q.sort((I,w)=>et(I[0]*9,I[2]*9,3)-et(w[0]*9,w[2]*9,3));let W=new Float32Array(q.length*4),ee=new Float32Array(q.length*4),oe=1e9,x=-1e9;q.forEach((I,w)=>{W.set([I[0]-re.x,I[1],I[2]-re.z,I[3]],w*4),ee.set([I[4],I[5],I[6],I[7]],w*4),oe=Math.min(oe,I[1]),x=Math.max(x,I[1]+I[3])});let G=new Wn;G.index=_.index,G.setAttribute("position",_.attributes.position),G.setAttribute("a",new Xt(W,4)),G.setAttribute("b",new Xt(ee,4)),G.instanceCount=q.length,G.boundingSphere=new cn(new ve(0,(oe+x)/2,0),Math.hypot(f*.72,(x-oe)/2)),re.m=new _t(G,F),re.m.position.set(re.x,0,re.z),re.m.updateMatrixWorld(),re.m.matrixAutoUpdate=!1,e.add(re.m)}return re},N={P:[],x:0,z:0,d:0},m=260,g=new Xt(new Float32Array(m*4),4),p=new Xt(new Float32Array(m*4),4);{let O=new Wn;O.index=_.index,O.setAttribute("position",_.attributes.position),O.setAttribute("a",g),O.setAttribute("b",p),O.instanceCount=0,N.m=new _t(O,F),N.m.frustumCulled=!1,e.add(N.m)}let b=O=>{N.P=O.slice(0,m).map(X=>[X.x,i.h(X.x,X.z)-.06,X.z,X.h,.64,.74,.7,4+(et(X.x*9,X.z*9,6)*2|0),et(X.x*9,X.z*9,7)*6.28]),N.P.forEach((X,te)=>{g.array.set(X.slice(0,4),te*4),p.array.set(X.slice(4,8),te*4)}),g.needsUpdate=p.needsUpdate=!0,N.m.geometry.instanceCount=N.P.length,j=null},R=0,j=null,C=new Ct,V=new Pn,L=new ve(0,1,0),z=new ve,B=new ve;return{meshes:c,RN:u,im:F,jardins:b,proche(O,X,te){let U=Math.floor((O+i.WX/2)/f),q=Math.floor((X+i.WZ/2)/f);for(let K=U-1;K<=U+1;K++)for(let se=q-1;se<=q+1;se++){let re=M.get(K*1e3+se);if(re&&Math.abs(re.x-O)<f/2+te&&Math.abs(re.z-X)<f/2+te){for(let W of re.P)if(W[7]!==7&&Math.abs(W[0]-O)<te&&Math.abs(W[2]-X)<te)return!0}}return N.P.some(K=>Math.hypot(K[0]-O,K[2]-X)<te+K[3]*.22)},get n(){return h.children.reduce((O,X)=>O+(X.f?0:X.count),0)},hiver(O){F.uniforms.map.value=O,c.forEach((X,te)=>{X.off=X.f&&!n[te>>1].name.startsWith("sapin"),X.visible=!X.off})},maj(O,X,te,U=1){R++;let q=performance.now(),K=A*U,se=Math.max(0,Math.floor((O.x-K+i.WX/2)/f)),re=Math.floor((O.x+K+i.WX/2)/f),W=Math.max(0,Math.floor((O.z-K+i.WZ/2)/f)),ee=Math.floor((O.z+K+i.WZ/2)/f),oe=[];for(let G=se;G<=re;G++)for(let I=W;I<=ee;I++){let w=Math.hypot((G+.5)*f-i.WX/2-O.x,(I+.5)*f-i.WZ/2-O.z);w<K+60&&oe.push([w,G,I])}oe.sort((G,I)=>G[0]-I[0]);let x=0;for(let[G,I,w]of oe){let ne=I*1e3+w,Q=M.get(ne);if(!Q){if(!te&&performance.now()-q>t.budget){x++;continue}M.set(ne,Q=P(I,w))}if(Q.used=R,Q.d=G,Q.m){Q.m.visible=!0;let $=G<200?1:Ge(330/G,.22,1);Q.m.geometry.instanceCount=Math.ceil(Q.P.length*$)}}for(let[G,I]of M)I.used!==R&&(I.m&&(I.m.visible=!1),(R-I.used>900||M.size>700)&&(I.m&&(e.remove(I.m),I.m.geometry.dispose()),M.delete(G)));if(F.uniforms.uN.value.y=K,!j||Math.hypot(j.x-O.x,j.z-O.z)>2.5||te){j={x:O.x,z:O.z};let G=Math.round(O.x/64)*64,I=Math.round(O.z/64)*64;h.position.set(G,0,I),h.updateMatrixWorld();let w=[];for(let $ of N.P){let ie=Math.hypot($[0]-O.x,$[2]-O.z);ie<u+3&&w.push([ie,$])}for(let[$,ie,k]of oe){if($>u+95)break;let he=M.get(ie*1e3+k);if(he)for(let ge of he.P){let xe=Math.hypot(ge[0]-O.x,ge[2]-O.z);xe<u+3&&w.push([xe,ge])}}w.sort(($,ie)=>$[0]-ie[0]);let ne=new Array(s).fill(0),Q=u;for(let[$,ie]of w){let k=ie[7];if(ne[k]>=d){Q=Math.min(Q,$);continue}let he=ne[k]++;C.compose(z.set(ie[0]-G,ie[1],ie[2]-I),V.setFromAxisAngle(L,ie[8]),B.set(ie[3],ie[3],ie[3]));for(let ge of[0,1]){let xe=c[k*2+ge];xe.setMatrixAt(he,C),xe.instanceColor.setXYZ(he,ie[4],ie[5],ie[6])}}c.forEach(($,ie)=>{$.count=ne[ie>>1],$.instanceMatrix.needsUpdate=$.instanceColor.needsUpdate=!0,$.visible=!$.off&&$.count>0}),F.uniforms.uN.value.x=Q}return x}}}function ah(i,e,t){let r=new Float32Array(32768),o=new En(r,128,128,mr,Tn);o.minFilter=o.magFilter=gn;let a={value:o},l={value:new ve},c=1e9,u=0,d=document.createElement("canvas");d.width=512,d.height=256;let h=d.getContext("2d"),v=1,E=()=>et(v++,5,9);for(let[F,P,N,m,g]of[[0,30,70,246,.5],[256,17,90,250,.75]]){let p=[];for(let b=0;b<P;b++){let R=E()-.5;p.push([F+128+R*214,(N+(m-N)*E()*E())*(1-2.2*R*R),(E()-.5)*60+R*70,E()])}p.sort((b,R)=>R[1]-b[1]);for(let[b,R,j,C]of p){let V=.9+1*E(),L=105+130*C,z=h.createLinearGradient(0,256,0,256-R);z.addColorStop(0,`rgb(${L*.42|0},${L*.42|0},${L*.42|0})`),z.addColorStop(1,`rgb(${L|0},${L|0},${L|0})`),h.fillStyle=z;let B=Ge(b+j,F+6,F+250),O=256-R,X=b+j*.25,te=256-R*.6;if(h.beginPath(),h.moveTo(b-V,256),h.quadraticCurveTo(X-V*.8,te,B,O),h.quadraticCurveTo(X+V*.8,te,b+V,256),h.fill(),E()<g){h.fillStyle=`rgb(${L|0},${L|0},${L|0})`;for(let U=0;U<9;U++)h.beginPath(),h.ellipse(B-j*.05*U+(U%2?3:-3),O+U*5,2.6,5,j/200,0,7),h.fill()}}}{let F=h.getImageData(0,0,512,256),P=F.data;for(let g=0;g<P.length;g+=4)P[g+3]||(P[g]=P[g+1]=P[g+2]=120);let N=new Uint8Array(P.buffer.slice(0)),m=new En(N,512,256);m.flipY=!1,m.generateMipmaps=!0,m.minFilter=rn,m.magFilter=Ht,m.anisotropy=4,m.needsUpdate=!0,t.blade=m}let T=new yt,y=[],f=[],A=[];for(let F=0;F<3;F++){let P=F*Math.PI/3,N=Math.cos(P)*.5,m=Math.sin(P)*.5,g=y.length/3;y.push(-N,0,-m,N,0,m,-N,1,-m,N,1,m),f.push(0,1,1,1,0,0,1,0),A.push(g,g+1,g+2,g+2,g+1,g+3)}T.setAttribute("position",new Qe(new Float32Array(y),3)),T.setAttribute("uv",new Qe(new Float32Array(f),2)),T.setIndex(A);let M=(F,P,N,m)=>{let g=Math.ceil(F*2/P),p=new Wn;p.index=T.index,p.setAttribute("position",T.attributes.position),p.setAttribute("uv",T.attributes.uv),p.instanceCount=g*g;let b=new St({side:2,lights:!0,uniforms:{...hn.clone($e.lights),...Ze,map:{value:t.blade},uH:a,uO:l,Q:{value:t.Q},Ph:{value:null},C0:{value:t.E.L[0].t},k0:t.E.L[0].u,uB:t.uB,uG:{value:new Pt(g,P,F,m)},uC:{value:new bt},uSz:{value:N},uD:{value:1}},vertexShader:`#include <common>
#include <shadowmap_pars_vertex>
uniform sampler2D uH,Q,Ph,C0;uniform vec3 uO,k0;uniform vec4 uG,uB;uniform vec2 uC;uniform float uSz,uD;varying vec2 v;varying vec3 vK,vW;varying float vY;${Lt}${qc}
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
varying vec2 v;varying vec3 vK,vW;varying float vY;uniform sampler2D map;${Lt}
void main(){vec4 t=texture2D(map,v);vec3 r=vW-cameraPosition;if(t.a<mix(.40,.16,smoothstep(2.,16.,length(r))))discard;vec3 e=normalize(r);float sh=mix(.24,1.,getShadowMask())*om(vW);vec3 l=lum(normalize(vec3(uSun.x*.35,1.,uSun.z*.35)),sh,.35+.65*vY);l+=uSunC*sh*(.10+pow(max(dot(e,uSun),0.),3.)*.9)*vY+nui(vW,vec3(0.,1.,0.),vY*.4);gl_FragColor=vec4(tone(air(vK*(.18+t.r*1.25)*mix(.55,1.1,vY)*l,r)),1.);}`}),R=new _t(p,b);return R.frustumCulled=!1,R.receiveShadow=!0,e.add(R),{M:R,m:b,step:P}},_=t.low?[M(13,.5,.42,0)]:t.small?[M(15,.29,.34,0),M(44,1.05,.52,13)]:[M(22,.25,.33,0),M(70,.85,.5,19)];return{L:_,maj(F,P,N){let m=F.x+P*18,g=F.z+N*18;if(Math.hypot(m-c,g-u)>20){c=m,u=g;let p=Math.round(m-128/2),b=Math.round(g-128/2),R=128/128,j=new Float32Array(16384*2),C=_.x0!==void 0;for(let V=0;V<128;V++)for(let L=0;L<128;L++){let z=L+p-_.x0,B=V+b-_.z0,O=(V*128+L)*2,X=(B*128+z)*2,te=C&&z>=0&&B>=0&&z<128&&B<128;j[O]=te?r[X]:i.h(p+(L+.5)*R,b+(V+.5)*R),j[O+1]=te?r[X+1]:i.ville(p+(L+.5)*R,b+(V+.5)*R)}r.set(j),_.x0=p,_.z0=b,o.needsUpdate=!0,l.value.set(p,b,0)}for(let p of _)p.m.uniforms.uC.value.set(Math.floor(F.x/p.step),Math.floor(F.z/p.step))}}}function ch(i,e,t){let n=t.low?60:220,s=[0,1,2].map(u=>{let d=new Ki(1,3),h=d.attributes.position;for(let v=0;v<h.count;v++){let E=h.getX(v),T=h.getY(v),y=h.getZ(v),f=1;for(let A=0;A<9;A++){let M=et(A,u,1)*6.28,_=et(A,u,2)*2-1,F=Math.sqrt(1-_*_),P=E*Math.cos(M)*F+T*_+y*Math.sin(M)*F,N=.62+.3*et(A,u,3);P*f>N&&(f=N/P)}h.setXYZ(v,E*f*1.2,T*f*.75,y*f)}return d.computeVertexNormals(),d}),r=new St({lights:!0,uniforms:{...hn.clone($e.lights),...Ze,Lc:{value:t.sols.c},Ln:{value:t.sols.n}},vertexShader:`#include <common>
#include <shadowmap_pars_vertex>
varying vec3 vW,vN,vL;void main(){vec4 worldPosition=modelMatrix*instanceMatrix*vec4(position,1.);vW=worldPosition.xyz;vN=normalize(mat3(instanceMatrix)*normal);vL=position*length(instanceMatrix[0].xyz)+instanceMatrix[3].xyz*.37;vec3 transformedNormal=normalMatrix*vN;
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,fragmentShader:`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec3 vW,vN,vL;uniform sampler2DArray Lc,Ln;${Lt}
void main(){vec3 r=vW-cameraPosition,n=normalize(vN),w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;vec3 p=vL*.7;vec3 k=texture(Lc,vec3(p.zy,2.)).rgb*w.x+texture(Lc,vec3(p.xz,2.)).rgb*w.y+texture(Lc,vec3(p.xy,2.)).rgb*w.z;vec2 q=(texture(Ln,vec3(p.zy,2.)).xy*w.x+texture(Ln,vec3(p.xz,2.)).xy*w.y+texture(Ln,vec3(p.xy,2.)).xy*w.z)*2.-1.;n=normalize(n+vec3(q.x,0.,q.y)*.8);k=mix(k,vec3(.80,.86,.95),smoothstep(.45,.75,n.y));gl_FragColor=vec4(tone(air(k*(lum(n,getShadowMask()*om(vW),.85)+nui(vW,n,.3)),r)),1.);}`}),o=s.map(u=>{let d=new Fi(u,r,n);return d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1,d.count=0,e.add(d),d}),a=null,l=new Wt,c=t.low?40:95;return{maj(u){if(a&&Math.hypot(a.x-u.x,a.z-u.z)<14)return;a={x:u.x,z:u.z};let d=[0,0,0],h=3.4,v=Math.round(u.x/64)*64,E=Math.round(u.z/64)*64;for(let T of o)T.position.set(v,0,E),T.updateMatrixWorld();for(let T=Math.floor((u.x-c)/h);T<=(u.x+c)/h;T++)for(let y=Math.floor((u.z-c)/h);y<=(u.z+c)/h;y++){let f=et(T,y,31);if(f>.1)continue;let A=(T+et(T,y,32))*h,M=(y+et(T,y,33))*h;if(Math.hypot(A-u.x,M-u.z)>c)continue;let F=i.pente(A,M);if(i.ville(A,M)>.15||f>.012+ct(.35,.9,F)*.09)continue;let N=et(T,y,34)*3|0,m=.1+.62*et(T,y,35)**3*(1+F),g=i.proche(A,M,9);g.k>=0&&g.d<i.HALF[g.k]+m*1.2+.1||d[N]>=n||(l.position.set(A-v,i.h(A,M)+m*.12,M-E),l.rotation.set(et(T,y,36)*.7,et(T,y,37)*6.28,et(T,y,38)*.7),l.scale.setScalar(m),l.updateMatrix(),o[N].setMatrixAt(d[N]++,l.matrix))}o.forEach((T,y)=>{T.count=d[y],T.instanceMatrix.needsUpdate=!0})}}}function lh(i,e){let t=i.getContext();if(!t.getExtension("EXT_color_buffer_float")&&!t.getExtension("EXT_color_buffer_half_float"))return null;let n=e?4:6,s=new ns(-1,1,1,-1,0,1),r=new yt;r.setAttribute("position",new Qe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let o=new Ji,a=new _t(r);a.frustumCulled=!1,o.add(a);let l={type:Qn,format:un,minFilter:Ht,magFilter:Ht,depthBuffer:!1,generateMipmaps:!1},c=new Mn(4,4,{...l,depthBuffer:!0,samples:e?2:4}),u=!e;u&&(c.depthTexture=new Qi(4,4,$n));let d=Array.from({length:n},()=>new Mn(2,2,l)),h=Array.from({length:n-1},()=>new Mn(2,2,l)),v=u?new Mn(2,2,{format:Kn,depthBuffer:!1}):null,E="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",T=(N,m)=>new St({uniforms:N,vertexShader:E,fragmentShader:"varying vec2 v;"+m,depthTest:!1,depthWrite:!1,toneMapped:!1}),y=()=>({value:null}),f=()=>({value:new bt}),A=T({T:y(),p:f(),k:{value:0}},"uniform sampler2D T;uniform vec2 p;uniform float k;vec3 s(vec2 o){vec3 c=min(texture2D(T,v+o*p).rgb,vec3(24.));return k>.5?c/(1.+max(c.r,max(c.g,c.b))*.25):c;}void main(){vec3 c=s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.));gl_FragColor=vec4(c*.125+(s(vec2(0.))*.25+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,-2.))+s(vec2(0.,2.)))*.0625),1.);}"),M=T({T:y(),S:y(),p:f(),k:{value:.5}},"uniform sampler2D T,S;uniform vec2 p;uniform float k;void main(){vec3 c=texture2D(T,v).rgb*4.;for(int i=0;i<4;i++){vec2 o=i==0?vec2(1.,0.):i==1?vec2(-1.,0.):i==2?vec2(0.,1.):vec2(0.,-1.);c+=texture2D(T,v+o*p).rgb*2.+texture2D(T,v+(o+o.yx*vec2(1.,-1.))*p).rgb;}gl_FragColor=vec4(texture2D(S,v).rgb+c/16.*k,1.);}"),_=u?T({Z:y(),I:{value:new Ct},q:{value:new Pt}},`uniform sampler2D Z;uniform vec4 q;/* demi-champs, proche, loin */float z(vec2 u){float d=texture2D(Z,u).r*2.-1.;return 2.*q.z*q.w/(q.w+q.z-d*(q.w-q.z));}vec3 P(vec2 u){float d=z(u);return vec3((u*2.-1.)*q.xy*d,-d);}
void main(){float d=z(v);if(d>90.){gl_FragColor=vec4(1.);return;}vec3 p=P(v);vec2 e=1./vec2(textureSize(Z,0));vec3 a=P(v+vec2(e.x,0.))-p,a2=p-P(v-vec2(e.x,0.)),b=P(v+vec2(0.,e.y))-p,b2=p-P(v-vec2(0.,e.y));if(abs(a2.z)<abs(a.z))a=a2;if(abs(b2.z)<abs(b.z))b=b2;vec3 n=normalize(cross(a,b));float R=mix(.35,1.5,smoothstep(2.,30.,d)),s=0.,g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;for(int i=0;i<10;i++){float f=(float(i)+.6)/10.,t=float(i)*2.39996+g;vec2 o=vec2(cos(t),sin(t))*sqrt(f)*R/d/q.xy*.5;o=clamp(o,-.16,.16);vec3 w=P(v+o)-p;float l=length(w);s+=max(dot(w,n)/max(l,.001)-.12,0.)*smoothstep(R*1.8,R*.5,l);}float k=1.-s/10.*1.9;gl_FragColor=vec4(mix(clamp(k,0.,1.),1.,smoothstep(45.,90.,d)));}`):null,F=T({T:y(),B:y(),O:y(),p:f(),k:{value:.05},a:{value:u?1:0},uTime:Ze.uTime,n:Ze.uNuit},`uniform sampler2D T,B,O;uniform vec2 p;uniform float k,a,uTime,n;float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233))+uTime*3.7)*43758.5453);}
void main(){vec3 c=texture2D(T,v).rgb;if(a>.5){float o=(texture2D(O,v+p*vec2(.5,1.)).r+texture2D(O,v+p*vec2(-1.,.5)).r+texture2D(O,v+p*vec2(-.5,-1.)).r+texture2D(O,v+p*vec2(1.,-.5)).r)*.25;c*=mix(o,1.,smoothstep(.8,3.,max(c.r,c.g)));}c=mix(c,texture2D(B,v).rgb*.34,k);
vec2 q=v-.5;c*=1.-dot(q,q)*mix(.34,.55,n);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=clamp(mix(vec3(dot(c,vec3(.25,.6,.15))),c,1.11),0.,1.);c=pow(c,vec3(1./2.2));c+=(h(gl_FragCoord.xy)-.5)*mix(.012,.022,n);gl_FragColor=vec4(c,1.);}`),P=(N,m)=>{a.material=N,i.setRenderTarget(m),i.render(o,s)};return{taille(N,m){c.setSize(N,m);let g=N,p=m;d.forEach((b,R)=>{g=Math.max(2,g>>1),p=Math.max(2,p>>1),b.setSize(g,p),R<n-1&&h[R].setSize(g,p)}),v&&v.setSize(Math.max(2,N>>1),Math.max(2,m>>1))},rendre(N,m){i.setRenderTarget(c),i.clear(),i.render(N,m);let g=i.shadowMap.autoUpdate;if(i.shadowMap.autoUpdate=!1,u){_.uniforms.Z.value=c.depthTexture;let b=Math.tan(m.fov*Math.PI/360);_.uniforms.q.value.set(b*m.aspect,b,m.near,m.far),P(_,v),F.uniforms.O.value=v.texture,F.uniforms.p.value.set(1/v.width,1/v.height)}let p=c;d.forEach((b,R)=>{A.uniforms.T.value=p.texture,A.uniforms.p.value.set(1/p.width,1/p.height),A.uniforms.k.value=R?0:1,P(A,b),p=b});for(let b=n-2;b>=0;b--)M.uniforms.T.value=p.texture,M.uniforms.S.value=d[b].texture,M.uniforms.p.value.set(1/p.width,1/p.height),M.uniforms.k.value=.85,P(M,h[b]),p=h[b];F.uniforms.T.value=c.texture,F.uniforms.B.value=p.texture,F.uniforms.k.value=Ze.uNuit.value>.5?.17:Ze.uSoir.value>.5?.1:.055,P(F,null),i.shadowMap.autoUpdate=g},fermer(){for(let N of[c,...d,...h,v])N&&N.dispose();c.depthTexture&&c.depthTexture.dispose();for(let N of[A,M,_,F])N&&N.dispose();r.dispose()}}}function uh(i,e,t){let n=1e9,s=-1e9;for(let P of i.py)n=Math.min(n,P),s=Math.max(s,P);let r=Ge(Ee(n,s,.44),Math.min(1565-i.z0,s-45),1760-i.z0),o=512,a=384,l=new Uint16Array(o*a);for(let P=0,N=0;P<a;P++)for(let m=0;m<o;m++,N++)l[N]=nr.toHalfFloat(i.vite((m/(o-1)-.5)*i.WX,(P/(a-1)-.5)*i.WZ));let c=new En(l,o,a,Kn,Qn);c.minFilter=c.magFilter=Ht,c.needsUpdate=!0;let u=t.low?72:t.small?112:176,d=[0,0,0],h=[],v=[0];for(let P=7;P<62e3;P*=t.low?1.16:t.small?1.1:1.07)v.push(P);for(let P=1;P<v.length;P++)for(let N=0;N<u;N++){let m=(N+P%2*.5)/u*2*Math.PI;d.push(Math.cos(m)*v[P],0,Math.sin(m)*v[P]);let g=1+(P-1)*u+N,p=1+(P-1)*u+(N+1)%u;if(P===1)h.push(0,p,g);else{let b=g-u,R=p-u;P%2?h.push(b,R,g,R,p,g):h.push(b,p,g,b,R,p)}}let E=new yt;E.setAttribute("position",new Qe(new Float32Array(d),3)),E.setIndex(h);let T=`uniform sampler2D Q;
/* bruit sans grain : la petite image, liss\xE9e entre ses points */
float ro(vec2 u){u=u*32.+.5;vec2 i=floor(u),f=fract(u);f=f*f*f*(f*(f*6.-15.)+10.);return textureLod(Q,(i+f-.5)/32.,3.).r*2.-1.;}
/* relief de la nappe : houle large, puis bourrelets ronds */
float nue(vec2 p,float d){vec2 t=uTime*vec2(1.9,1.1);float a=ro((p+t)/9000.),b=ro((p+t*1.4)/3300.+.37),c=ro((p.yx+t*1.9)/1250.+.61);b=1.-b*b*2.4;c=1.-c*c*2.2;return a*34.+(b*20.-12.)*(1.-smoothstep(16000.,36000.,d))+(c*15.-9.)*(1.-smoothstep(5000.,14000.,d));}`,y=new St({transparent:!0,depthWrite:!1,side:2,uniforms:{...Ze,Q:{value:t.Q},uAlt:{value:c}},vertexShader:`varying vec3 vW;${Lt}${T}
void main(){vec3 p=position+vec3(uEye.x,uMet.z,uEye.z);float d=length(position.xz);p.y+=nue(p.xz,d)*smoothstep(0.,60.,d);vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 vW;uniform sampler2D uAlt;${Lt}${T}
void main(){vec3 r=vW-cameraPosition;float d=length(r.xz),e=max(12.,d*.010);vec2 p=vW.xz;float h=nue(p,d);vec3 n=normalize(vec3(h-nue(p+vec2(e,0.),d),e*.85,h-nue(p+vec2(0.,e),d)));float g=texture2D(Q,p/164.+uTime*.004).r*.6+texture2D(Q,p.yx/47.+uTime*.006).r*.4;n=normalize(n+vec3(texture2D(Q,p/210.).b-.5,0.,texture2D(Q,p/210.).a-.5)*.55*(1.-smoothstep(600.,3500.,d)));
/* creux bleut\xE9s, cr\xEAtes au soleil, lumi\xE8re qui traverse les bourrelets */
float ha=clamp((h+26.)/60.,0.,1.),ndl=dot(n,uSun),s=pow(max(dot(normalize(r),uSun),0.),6.);vec3 c=vec3(.80,.82,.86)*(uSunC*(max(ndl*.70+.22,0.)*mix(.45,1.,ha)+s*.20*ha)+uSkyC*mix(.60,1.05,ha))*(.90+.20*g);
/* la nuit, la ville \xE9claire la nappe par dessous */
if(uNuit+uSoir>.01){float v=exp(-pow((p.x+1500.)/9000.,2.))*mix(1.,.45,smoothstep(12000.,40000.,p.y))*smoothstep(-15000.,-6000.,p.y),q=texture2D(Q,p/9000.+.2,3.).r,b=texture2D(Q,p/3600.+.7,2.).r;c+=vec3(1.,.56,.25)*max(uNuit,uSoir*.10)*v*(.018+.15*pow(q*.55+b*.6,3.))*(1.25-ha*.75);}
vec2 u=p/uOmS+.5;float t=textureLod(uAlt,clamp(u,0.,1.),0.).r,k=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.),a=mix(1.,smoothstep(-6.,30.,vW.y-t+(g-.5)*34.),k);a*=smoothstep(14.,120.,length(r))*smoothstep(uMet.z-4.,uMet.z+26.,uEye.y)*uMet.y;if(a<.004)discard;
gl_FragColor=vec4(tone(air(c,r)),a);}`}),f=new _t(E,y);f.frustumCulled=!1,f.renderOrder=7,f.visible=!1,e.add(f);let A={n:0,m:0,cn:0,cm:0,mode:"auto",t:0,fin:45,dernier:-999,vite:0},M={clair:[0,0],neige:[1,0],mer:[0,1]},_=(P,N)=>{[A.cn,A.cm]=M[P],A.etat=P,A.vite=N};return _("clair",1),{S:A,T:r,N:f,maj:(P,N,m)=>{if(A.mode==="auto"&&m){A.t+=P;let p=N.y>r+32;A.etat==="clair"&&p&&A.t>25&&Ze.uTime.value-A.dernier>260?(_("mer",14),A.fin=A.t+150):A.t>A.fin&&(A.etat==="clair"?(_("neige",16),A.fin=A.t+80+40*Math.random()):(A.etat==="mer"&&(A.dernier=Ze.uTime.value),_("clair",16),A.fin=A.t+60+30*Math.random()))}let g=(p,b)=>A.vite?p+Ge(b-p,-P/A.vite,P/A.vite):b;A.n=g(A.n,A.cn),A.m=g(A.m,A.cm),eh(ct(0,1,A.n),ct(0,1,A.m),r,N.y),f.visible=A.m>.004&&N.y>r-6},get neige(){return A.n},get couvert(){return Ze.uMet.value.w},mode(P,N){A.mode=P,P==="auto"?(A.t=0,A.fin=30,A.etat==="clair"&&(A.dernier=-999),N&&_("clair",0)):_(P,N?0:5)},cache(P,N,m,g){let p=Math.hypot(P-g.x,N-g.y,m-g.z);return A.n>.25&&p*A.n>900||A.m>.3&&(N<r+4||g.y<r-8)}}}var ba=i=>[parseInt(i.slice(0,2),16),parseInt(i.slice(2,4),16),parseInt(i.slice(4,6),16)],hs=i=>i.split(" ").map(ba),hh=hs("8d5140 9a5f4a 7b4c3e a9775f b3937a 94654f"),us=hs("e9e6de d3d6d5 aab4b8 78878e 4e5b63 ddd2bd 8d9788 b9ac93 57665c c9c3b4"),fh=hs("dcd2bf e8e2d5 cbbba1 b3a794 d9d6cf"),Wc=hs("9e968a 8d867d b4a998 a29a92"),ov=hs("80553a 634530 9a6d47 4c3a2e"),av=hs("403e3c 4d4844 57504a 34363a 5e5650"),cv=hs("7a1f1c 1f3040 22372c 5b3a22 2b2b2d 8a5a2a"),Ma=ba("efede8"),lv=ba("26282b"),uv=ba("4a3b30"),Sr=[[1,.7,.36],[1,.07,.04],[.08,1,.16],[.08,.22,1],[1,.52,.06],[.72,.86,1],[1,.14,.55]],dh=[[0],[0],[0],[1,2,3,4,6],[1,2,3,4],[1,5],[3,5],[1,2],[5]];function ph(i){let{F:e,FS:t,GR:n}=i,s=new Map,r=(l,c)=>{let u=s.get(l);if(u)return u;let d=n[l],h=U=>et(l,U,77),v=(U,q)=>U[h(q)*U.length|0],E=i.socle(l),T=d.i*t,y=e[T+7]===2,f=h(1),A=d.et>1?2:1,M=y?"garage":A===1?f<.42?"ranch":f<.7?"cottage":f<.86?"moderne":"tradition":f<.34?"tradition":f<.58?"cottage":f<.72?"tudor":"moderne",_={ranch:()=>({pente:.3+.1*h(2),croupe:h(3)<.5,deb:.75,m:2,c:v(hh,4),m2:0,mp:h(5)<.5?13:1,cp:v(us,6),cad:Ma,fen:[1.7,1.25,1],cor:2}),cottage:()=>({pente:.62+.22*h(2),croupe:!1,deb:.6,m:h(5)<.3?13:1,c:v(us,4),m2:3,h2:1.05,c2:v(Wc,7),mp:13,cp:v(us,6),cad:Ma,fen:[1.05,1.45,2],cor:3}),tradition:()=>({pente:.52+.2*h(2),croupe:h(3)<.35,deb:.45,m:h(5)<.55?2:1,c:null,m2:0,mp:1,cp:v(us,6),cad:Ma,fen:[1.05,1.5,3],vol:h(8)<.7,cor:1}),tudor:()=>({pente:.95+.25*h(2),croupe:!1,deb:.4,m:h(5)<.5?2:4,c:null,m2:3,h2:2.75,c2:v(Wc,7),mp:4,cp:v(fh,6),cad:uv,fen:[1.1,1.4,4],cor:1,pans:!0}),moderne:()=>({pente:.14+.16*h(2),croupe:h(3)<.25,deb:1,m:h(5)<.5?4:13,c:null,m2:3,h2:h(9)<.6?2.75:1.05,c2:v(Wc,7),mp:7,cp:v(ov,6),cad:lv,fen:[2.3,1.75,5],cor:4}),garage:()=>({pente:.42,croupe:!1,deb:.35,m:1,c:v(us,4),m2:0,mp:1,cp:v(us,4),cad:Ma,fen:[.9,.9,1],cor:0})}[M]();_.c||(_.c=_.m===2?v(hh,4):_.m===4?v(fh,4):v(us,4)),_.toit=v(av,10),_.porte=v(cv,11),u={id:l,st:M,S:_,y0:E,g:d,x:e[T],z:e[T+1],r:h,V:[],lampes:[],allees:[],sapins:[],src:[]},c||s.set(l,u);let F=e[T+4],P=[];for(let U=d.i;U<d.i+d.n;U++){let q=U*t,K=((e[q+4]-F)%Math.PI+Math.PI)%Math.PI,se=Math.abs(K-Math.PI/2)<.06,re=se||K<.06||K>Math.PI-.06;P.push({b:q,x:e[q],z:e[q+1],hu:(se?e[q+3]:e[q+2])/2,hv:(se?e[q+2]:e[q+3])/2,a:re?F:e[q+4],eq:re})}let N=Math.cos(F),m=Math.sin(F),g=P[0];for(let U of P){let q=U.x-g.x,K=U.z-g.z;U.u=q*N+K*m,U.v=K*N-q*m}let p=(U,q,K,se)=>{let re=U.a+(q?Math.PI/2:0),W=q?U.hv:U.hu,ee=q?U.hu:U.hv;return{b:U.b,x:U.x,z:U.z,a:re,hl:W,hw:ee,y1:2.75,rise:_.pente*ee,hip:0,rv:0,ext:[0,0],...se}},b=A===2&&(M==="cottage"||M==="tudor"||M==="tradition"&&h(33)<.45);b&&(_.pente=Math.max(_.pente,.78+.2*h(2)),_.croupe=!1,u.demi=!0);let R=A===2?b?3.55:5.45:2.8,j=g.hu>=g.hv?0:1,C=p(g,j,0,{y1:y?2.5:R});C.rise=Math.min(C.rise,M==="moderne"?1.7:b?5.6:4.6),C.pt=C.rise/C.hw,_.croupe&&C.hl>C.hw+.8&&(C.hip=C.hw),M==="moderne"&&!_.croupe&&(C.rv=h(12)<.5?.45:-.45),C.hl<C.hw*1.12&&_.croupe&&(C.hip=Math.min(C.hw,C.hl-.2)),u.V.push(C);for(let U of P.slice(1)){if(i.ote.has(U.b))continue;let q={y1:A===2&&!b&&h(20+U.b)<.5&&U.hu*U.hv>9?5.3:y?2.4:2.7},K=U.hu>=U.hv?0:1,se=null;if(U.eq){let re=Math.abs(U.u-g.u)-g.hu-U.hu,W=Math.abs(U.v-g.v)-g.hv-U.hv,ee=re>W?0:1,oe=Math.sign(ee?U.v-g.v:U.u-g.u),x=2*(ee?U.hv:U.hu),G=2*(ee?U.hu:U.hv);if(Math.max(re,W)>-2.5)if(x<3.2&&G>x*1.4){se=p(U,1-ee,0,{y1:q.y1}),se.y1=Math.min(q.y1,C.y1)-.25,se.rise=Math.min(.9,x*.28);let I=ee?[-m*oe,N*oe]:[N*oe,m*oe],w=[-Math.sin(se.a),Math.cos(se.a)];se.rv=I[0]*w[0]+I[1]*w[1]>0?-1:1,se.y1-=se.rise*.6}else{se=p(U,ee,0,q);let I=ee!==j;se.rise=_.pente*se.hw,se.y1+se.rise>C.y1+C.rise-.12&&(se.rise=Math.max(.5,C.y1+C.rise-.12-se.y1));let w=I?Ge((se.y1+se.rise-C.y1)/Math.max(C.pt,.1),0,C.hw)+.15:.1;w=Math.max(w,Math.max(re,W)+.1);let ne=ee?[-m*oe,N*oe]:[N*oe,m*oe],Q=[Math.cos(se.a),Math.sin(se.a)],$=ne[0]*Q[0]+ne[1]*Q[1]>0?0:1;se.ext[$]=1,se.hl+=w/2,se.x-=ne[0]*w/2,se.z-=ne[1]*w/2,_.croupe&&se.hl*2-w>se.hw*1.2&&(se.hip2=$?0:1)}}se||(se=p(U,K,0,q),se.rise=Math.min(se.rise,3.2)),u.V.push(se)}for(let U of u.V)U.c=Math.cos(U.a),U.s=Math.sin(U.a);if(u.haut=Math.max(...u.V.map(U=>U.y1+U.rise)),c)return u;let V=i.rue(u.x,u.z);if(u.rue=V,V.d<88){let U=Math.hypot(V.x-u.x,V.z-u.z)||1;u.f=[(V.x-u.x)/U,(V.z-u.z)/U]}else u.f=[0,1];u.murs=[],u.V.forEach((U,q)=>{let K=[-U.s,U.c],se=[U.c,U.s];for(let re=0;re<4;re++){let W=re===0?K:re===1?[-K[0],-K[1]]:re===2?se:[-se[0],-se[1]],ee=re<2?U.hl:U.hw,oe=re<2?U.hw:U.hl,x=[U.x+W[0]*oe,U.z+W[1]*oe],G=[W[1],-W[0]],I=Math.max(4,Math.ceil(ee*2/.3)),w=[],ne=null;for(let Q=0;Q<=I;Q++){let $=-ee+2*ee*Q/I,ie=Q===0?.06:Q===I?-.06:0,k=x[0]+G[0]*($+ie)+W[0]*.2,he=x[1]+G[1]*($+ie)+W[1]*.2,ge=!0;for(let xe of u.V)if(xe!==U){let Fe=(k-xe.x)*xe.c+(he-xe.z)*xe.s,Y=(he-xe.z)*xe.c-(k-xe.x)*xe.s;if(Math.abs(Fe)<xe.hl&&Math.abs(Y)<xe.hw){ge=!1;break}}if(ge&&ne===null&&(ne=$),(!ge||Q===I)&&ne!==null){let xe=ge?$:$-2*ee/I;xe-ne>.5&&w.push([ne,xe]),ne=null}}u.murs.push({v:U,vi:q,k:re,n:W,O:x,D:G,half:ee,I:w,fr:W[0]*u.f[0]+W[1]*u.f[1]})}});let L=u.murs.filter(U=>U.fr>.7).flatMap(U=>U.I.map(q=>({m:U,a:q[0],b:q[1],l:q[1]-q[0],d:(U.O[0]-u.x)*u.f[0]+(U.O[1]-u.z)*u.f[1]}))),z=!y&&(()=>{let U=!1;return i.autour(u.x,u.z,40,q=>{e[q+7]===2&&Math.hypot(e[q]-u.x,e[q+1]-u.z)<27&&(U=!0)}),U})(),B=null;if(y){let q=(L.length?L:u.murs.flatMap(K=>K.I.map(se=>({m:K,a:se[0],b:se[1],l:se[1]-se[0],d:0})))).filter(K=>K.l>2.9).sort((K,se)=>se.m.fr-K.m.fr)[0];q&&(B={m:q.m,x:(q.a+q.b)/2,w:q.l>5.6?4.9:2.5})}else if(!z&&V.d<60){let U=L.filter(q=>q.l>5.6&&q.l<9.5&&q.m.vi>0).sort((q,K)=>K.d-q.d)[0];if(U)B={m:U.m,x:(U.a+U.b)/2,w:4.9};else{let q=L.filter(K=>K.l>12.5).sort((K,se)=>se.l-K.l)[0];q&&(B={m:q.m,x:h(13)<.5?q.a+3.3:q.b-3.3,w:4.9})}}if(B&&(u.gar=B),!y){let U=L.map(q=>{let{a:K,b:se}=q;return B&&B.m===q.m&&B.x>K&&B.x<se&&(B.x-K<se-B.x?K=B.x+B.w/2+.3:se=B.x-B.w/2-.3),{m:q.m,a:K,b:se,l:se-K,d:q.d}}).filter(q=>q.l>1.8).sort((q,K)=>Math.min(K.l,7)-Math.min(q.l,7)+(K.d-q.d)*.15)[0];U&&(u.por={m:U.m,x:U.l>5?Ee(U.a+1.3,U.b-1.3,h(14)<.5?.5:h(15)<.5?.28:.72):(U.a+U.b)/2,w:M==="moderne"||h(16)<.25?1.5:1})}let O=(U,q)=>[U.m.O[0]+U.m.D[0]*U.x+U.m.n[0]*q,U.m.O[1]+U.m.D[1]*U.x+U.m.n[1]*q],X=(U,q,K)=>{let se=[...U,...q,K];u.allees.push(se),i.allees.push(se);for(let re=Math.floor(Math.min(U[0],q[0])/32-.1);re<=Math.floor(Math.max(U[0],q[0])/32+.1);re++)for(let W=Math.floor(Math.min(U[1],q[1])/32-.1);W<=Math.floor(Math.max(U[1],q[1])/32+.1);W++){let ee=(re+2e3)*4096+W+2e3,oe=i.entrees.get(ee);oe||i.entrees.set(ee,oe=[]),oe.push(se)}};if(B){let U=O(B,.1),q=i.rue(U[0],U[1]);if(q.d<45){let K=B.m.n,se=(q.x-U[0])*K[0]+(q.z-U[1])*K[1];se>2?X(U,se>q.d*.75?[U[0]+K[0]*se,U[1]+K[1]*se]:[q.x,q.z],B.w>3?5.4:3.1):X(U,[q.x,q.z],3.1)}}if(u.por){let U=O(u.por,1.4),q=i.rue(U[0],U[1]);q.d<40&&X(U,[q.x,q.z],1.25)}let te=y||h(30)<.1?0:h(30)<.42?1:h(30)<.78?2:3;if(u.noel=te,u.lux=dh[h(31)*dh.length|0],u.clig=h(32)<.22,!y&&V.d<60)for(let U=0;U<5&&u.sapins.length<(te>2?2:1);U++){if(h(40+U)>(te>1?.8:.28))continue;let q=Ee(4.5,Math.max(5,V.d-11),h(45+U)),K=(h(50+U)-.5)*15,se=u.x+u.f[0]*(q+g.hv)-u.f[1]*K,re=u.z+u.f[1]*(q+g.hv)+u.f[0]*K;i.dedans(se,re,2.4)||i.entree(se,re)||i.rue(se,re).d<8.3||i.passe(se,re,2.2)||u.sapins.push({x:se,z:re,h:3+3.4*h(55+U),lux:h(60+U)<.5?[0]:u.lux})}return u},o=new Set,a=(l,c,u,d)=>{for(let h=Math.floor(l/64);h<=Math.floor(u/64);h++)for(let v=Math.floor(c/64);v<=Math.floor(d/64);v++){let E=h*8192+v;o.has(E)||(o.add(E),i.autour(h*64+32,v*64+32,46,T=>{if(e[T+7]===0||e[T+7]===2){let y=i.GI[T/t];n[y].i*t===T&&!i.ote.has(T)&&r(y)}}))}};return i.prepare=(l,c)=>{let u=Math.floor(l/64)*8192+Math.floor(c/64);o.has(u)||a(l-46,c-46,l+46,c+46)},{plan:l=>r(l),leger:l=>r(l,!0),zone:a,cache:s}}var mh=[236,234,229],bn=[232,238,247],fs=[168,163,154],Sa=[30,31,33],vh=[30,58,30],ds=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.m=[],this.i=[]}q(e,t,n,s,r,o=0,a=1){let l=this.p.length/3;for(let c=0;c<e.length;c++)this.p.push(e[c][0],e[c][1],e[c][2]),this.n.push(t[0]*127,t[1]*127,t[2]*127,0),this.u.push(n[c][0],n[c][1]),this.c.push(s[0],s[1],s[2],255*(typeof a=="number"?a:a[c])),this.m.push(r,o*255,0,0);for(let c=1;c<e.length-1;c++)this.i.push(l,l+c,l+c+1)}b(e,t,n,s,r,o,a,l,c,u=0,d=1,h=63){let v=(F,P,N)=>e(F,P,N),E=e.D,T=e.n,y=[T[0],0,T[1]],f=[E[0],0,E[1]],A=n-t,M=r-s,_=a-o;h&1&&this.q([v(t,s,a),v(n,s,a),v(n,r,a),v(t,r,a)],y,[[t,s],[n,s],[n,r],[t,r]],l,c,u,d),h&2&&this.q([v(n,s,a),v(n,s,o),v(n,r,o),v(n,r,a)],f,[[0,s],[_,s],[_,r],[0,r]],l,c,u,d),h&4&&this.q([v(t,s,o),v(t,s,a),v(t,r,a),v(t,r,o)],[-f[0],0,-f[2]],[[0,s],[_,s],[_,r],[0,r]],l,c,u,d),h&8&&this.q([v(t,r,a),v(n,r,a),v(n,r,o),v(t,r,o)],[0,1,0],[[t,0],[n,0],[n,_],[t,_]],l,c,u,d),h&16&&this.q([v(t,s,o),v(n,s,o),v(n,s,a),v(t,s,a)],[0,-1,0],[[t,0],[n,0],[n,_],[t,_]],l,c,u,d*.7),h&32&&this.q([v(n,s,o),v(t,s,o),v(t,r,o),v(n,r,o)],[-y[0],0,-y[2]],[[0,s],[A,s],[A,r],[0,r]],l,c,u,d)}t(e,t,n,s,r,o,a,l=0,c=!0){let u=this.p.length/3,d=s.length;for(let h=0;h<=r;h++){let v=h/r*6.28318,E=Math.cos(v),T=Math.sin(v);for(let y=0;y<d;y++){let[f,A]=s[y],[M,_]=s[Math.max(0,y-1)],[F,P]=s[Math.min(d-1,y+1)],N=Math.hypot(F-M,P-_)||1,m=(P-_)/N,g=-(F-M)/N;if(this.p.push(e+E*f,t+A,n+T*f),this.n.push(E*m*127,g*127,T*m*127,0),this.u.push(v*.3,A),this.c.push(o[0],o[1],o[2],255),this.m.push(a,l*255,0,0),h&&y){let p=u+(h-1)*d+y,b=p+d;this.i.push(p-1,p,b,p-1,b,b-1)}}}}},gh=(i,e)=>{let t=i.O,n=(s,r,o)=>[t[0]-e.x+i.D[0]*s+i.n[0]*o,r,t[1]-e.z+i.D[1]*s+i.n[1]*o];return n.D=i.D,n.n=i.n,n};function xh(i,e){e.lampes=[];let t=new ds,n=e.S,s=e.r,r=[],o=0,a=(m,g)=>i.h(m,g)-e.y0,l=0,c=()=>et(e.id,l++,91),u=(m,g,p=1,b=c())=>r.push(m[0],m[1],m[2],g,p,b),d=m=>e.lux[(m%e.lux.length+e.lux.length)%e.lux.length],h=(m,g,p,b,R,j={})=>{let C=n.cad,V=j.e||.1,L=-.1,z=p-g,B=R-b,O=c(),X=(g+p)/2,te=[Ge(z/6,0,1)*255,Ge(B/4,0,1)*255,(j.sapin?1:0)*128+(j.rez?64:0)+20];t.q([m(g,b,L),m(p,b,L),m(p,R,L),m(g,R,L)],[m.n[0],0,m.n[1]],[[g-X,0],[p-X,0],[p-X,B],[g-X,B]],te,6,O),t.b(m,g,p,R,R,L,0,C,0,0,.55,16),t.b(m,g,p,b,b,L,0,C,0,0,.9,8),t.q([m(g,b,0),m(g,b,L),m(g,R,L),m(g,R,0)],[m.D[0],0,m.D[1]],[[0,b],[.1,b],[.1,R],[0,R]],C,0,0,.7),t.q([m(p,b,L),m(p,b,0),m(p,R,0),m(p,R,L)],[-m.D[0],0,-m.D[1]],[[0,b],[.1,b],[.1,R],[0,R]],C,0,0,.7);let U=.045;t.b(m,g-V,g,b-V,R+V,0,U,C,0,0,1,7),t.b(m,p,p+V,b-V,R+V,0,U,C,0,0,1,7),t.b(m,g,p,R,R+V,0,U,C,0,0,1,25),t.b(m,g-V-.04,p+V+.04,b-.08,b,0,.09,C,0,0,1,31),t.b(m,g-V,p+V,b,b+.055,-.08,.085,bn,9,0,1,15);let q=.035,K=W=>t.b(m,W-q/2,W+q/2,b,R,L,L+.025,C,0,0,.95,7),se=W=>t.b(m,g,p,W-q/2,W+q/2,L,L+.025,C,0,0,.95,9),re=j.g||n.fen[2];if(t.b(m,g,g+.05,b,R,L,L+.04,C,0,0,.9,3),t.b(m,p-.05,p,b,R,L,L+.04,C,0,0,.9,5),se(R-.025),se(b+.025),re===1)z>1.3&&(K(Ee(g,p,.27)),K(Ee(g,p,.73)));else if(re===2)se(Ee(b,R,.5)),K(X),z>1.3&&(K(Ee(g,p,.25)),K(Ee(g,p,.75)));else if(re===3)se(Ee(b,R,.5)),se(Ee(b,R,.25)),se(Ee(b,R,.75)),K(Ee(g,p,.333)),K(Ee(g,p,.667));else if(re===4){se(Ee(b,R,.68));for(let W=1;W<Math.round(z/.42);W++)K(Ee(g,p,W/Math.round(z/.42)))}else z>1.6&&K(Ee(g,p,z>2.4?.33:.5)),z>2.4&&K(Ee(g,p,.67)),B>1.9&&se(R-.5);if(n.vol&&j.vol!==!1&&z<1.4)for(let W of[-1,1]){let ee=W<0?g-V-.42:p+V+.02;t.b(m,ee,ee+.4,b-.04,R+.04,0,.05,n.porte,13,0,1,15)}if(e.noel>1&&j.rez&&j.fr>.6){let W=e.lux.length===1?e.lux[0]:0;if(s(70)<.45){let ee=Math.round((z+B)*2/.16);for(let oe=0;oe<ee;oe++){let x=oe/ee*(z+B)*2,G,I;x<z?(G=g+x,I=R+V):(x-=z)<B?(G=p+V,I=R-x):(x-=B)<z?(G=p-x,I=b-.02):(x-=z,G=g-V,I=b+x),u(m(G,I,.08),e.lux.length>1?d(oe):W,.6)}}else s(71)<.5&&v(m,X,Ee(b,R,.62),.02,.27)}},v=(m,g,p,b,R)=>{for(let C=0;C<14;C++){let V=C/14*6.2832,L=(C+1)/14*6.2832,z=(B,O,X)=>m(g+Math.cos(B)*R*O,p+Math.sin(B)*R*O,b+X);for(let[B,O,X,te,U]of[[1.22,.01,1,.11,1],[1,.11,.72,.01,-1]]){let q=Math.cos((V+L)/2)*U,K=Math.sin((V+L)/2)*U,se=[(m.D[0]*q+m.n[0])*.7,K*.7,(m.D[1]*q+m.n[1])*.7];t.q([z(V,B,O),z(L,B,O),z(L,X,te),z(V,X,te)],se,[[V*R,0],[L*R,0],[L*R,.14],[V*R,.14]],vh,12)}C%2===0&&u(z(V,1,.13),0,.5)}for(let C of[-1,1])t.q([m(g,p-R*.95,b+.13),m(g+C*.13,p-R*.95-.07,b+.13),m(g+C*.13,p-R*.95+.09,b+.13)].sort(()=>0),[m.n[0],0,m.n[1]],[[0,0],[1,0],[1,1]],[170,18,20],0)};for(let m of e.murs){let g=m.v,p=n,b=gh(m,e),R=m.k>1,j=m.k===0?1:-1,C=g.y1+(!R&&g.rv===j?g.rise:0),V=R&&!(g.hip||g.hip2===(m.k===2?1:0)&&g.hip2!==void 0),L=g.rv*g.hw,z=m.k===2?-L:L,B=0;for(let I=0;I<=4;I++){let w=Ee(-m.half,m.half,I/4);B=Math.min(B,a(m.O[0]+m.D[0]*w,m.O[1]+m.D[1]*w))}if(!m.I.length)continue;let O=B<-2.25,X=[],te=C>4.9?2:1,[U,q,K]=n.fen,se=m.fr>.7;for(let[I,w]of m.I){let ne=[];if(e.gar&&e.gar.m===m&&e.gar.x>I&&e.gar.x<w){let k=e.gar;X.push({x0:k.x-k.w/2,x1:k.x+k.w/2,a:-.12,b:2.12,t:"garage"}),ne.push([k.x-k.w/2-.4,k.x+k.w/2+.4])}if(e.por&&e.por.m===m&&e.por.x>I&&e.por.x<w){let k=e.por;X.push({x0:k.x-k.w/2,x1:k.x+k.w/2,a:0,b:2.1,t:"porte"}),ne.push([k.x-k.w/2-.7,k.x+k.w/2+.7])}if(e.st==="garage"&&!se){w-I>3&&s(17)<.6&&X.push({x0:(I+w)/2-.45,x1:(I+w)/2+.45,a:1.1,b:1.9,t:"f",rez:!0});continue}if(e.st==="garage")continue;let Q=se?U+1.9:U+2.6,$=Math.floor((w-I-.5)/Q),ie=w-I;for(let k=O?-1:0;k<te;k++){let he=k<1?ne:[],ge=Math.max($,ie>1.9?1:0);for(let xe=0;xe<ge;xe++){let Fe=I+ie*(xe+.5)/ge,Y=se&&k===0&&ie>5.5&&xe===(s(18)*ge|0)&&n.fen[2]!==5,D=Math.min(Y?Math.max(2.3,U):k===0||n.fen[2]===5?U:Math.min(U,1.25),ie-.8),le=Y?1.55:k<1||n.fen[2]!==5?q:1.3;if(!se&&c()<.28)continue;if(!se&&c()<.3&&(D=Math.min(D,.8),le=.8),he.some(Ce=>Fe+D/2>Ce[0]&&Fe-D/2<Ce[1])){let Ce=he.find(De=>Fe+D/2>De[0]&&Fe-D/2<De[1]),we=Ce[0]-I,tt=w-Ce[1];continue}if(D<.5)continue;let ye=k*2.78+2.15;ye+.25>C&&!V||X.push({x0:Fe-D/2,x1:Fe+D/2,a:Math.max(ye-le,k*2.78+.28),b:ye,t:"f",rez:k===0,fr:m.fr,g:Y&&n.fen[2]<4?5:0,sapin:Y&&k===0&&s(19)<.75&&e.noel>0})}}}let re=[-m.half,m.half],W=O?-2.75:-.06,ee=[B-.4,C,W];n.m2&&e.st!=="garage"&&ee.push(n.h2),C>1.5&&ee.push(C-.5),ee.push(Math.min(B+.9,C-.6));for(let I of X)re.push(I.x0,I.x1),ee.push(I.a,I.b);let oe=I=>[...new Set(I.map(w=>Math.round(w*1e3)/1e3))].sort((w,ne)=>w-ne),x=oe(re),G=oe(ee).filter(I=>I>=B-.401&&I<=C+.001);for(let I=0;I<G.length-1;I++){let w=G[I],ne=G[I+1],Q=(w+ne)/2,$=Q<W,ie=!$&&n.m2&&e.st!=="garage"&&Q<n.h2&&(n.h2<2||m.fr>.7||n.m2===3&&n.h2<2),k=$?10:ie?n.m2:n.m,he=$?fs:ie?n.c2:n.c;for(let ge=0;ge<x.length-1;ge++){let xe=x[ge],Fe=x[ge+1],Y=(xe+Fe)/2;if(X.some(ye=>Y>ye.x0&&Y<ye.x1&&Q>ye.a&&Q<ye.b))continue;let D=ye=>Ee(.62,1,Ge((ye-B)/1.1,0,1))*(ye>C-.02?.62:1),le=m.k*3.7+m.vi;t.q([b(xe,w,0),b(Fe,w,0),b(Fe,ne,0),b(xe,ne,0)],[m.n[0],0,m.n[1]],[[xe+le,w],[Fe+le,w],[Fe+le,ne],[xe+le,ne]],he,k,0,[D(w),D(w),D(ne),D(ne)])}ie&&n.h2<2&&Math.abs(ne-n.h2)<.01&&!X.length&&t.b(b,-m.half,m.half,ne,ne+.07,0,.07,fs,10,0,1,31)}if(V){let I=g.y1,w=g.y1+g.rise,ne=m.k*3.7;if(t.q([b(-m.half,I,0),b(m.half,I,0),b(z,w,0)],[m.n[0],0,m.n[1]],[[ne-m.half,I],[ne+m.half,I],[ne+z,w]],n.cp,n.mp,0,[.75,.75,.7]),t.b(b,-m.half,m.half,I-.12,I+.06,0,.035,n.cad,0,0,.8,31),g.rise>1.5&&Math.abs(g.rv)<.6){let $=g.rise*.42;g.rise>2.4&&e.st!=="garage"?(h(Object.assign((ie,k,he)=>b(ie+z,k,he+.12),{D:b.D,n:b.n}),-.45,.45,I+.55,I+1.45,{vol:!1,g:2}),t.b(b,z-.56,z+.56,I+.44,I+1.56,0,.02,n.cad,0,0,1,1)):t.b(b,z-.32,z+.32,I+$-.22,I+$+.22,0,.05,n.cad,13,0,1,31)}if(n.pans&&m.fr>.3){let Q=Math.max(2,Math.round(m.half*2/1.1));for(let $=1;$<Q;$++){let ie=Ee(-m.half,m.half,$/Q),k=I+g.rise*(1-Math.abs(ie-z)/m.half)-.1;k>I+.3&&t.b(b,ie-.07,ie+.07,I,k,0,.04,n.cad,7,0,1,7)}}}if(n.pans&&te===2&&m.fr>.3)for(let I of[2.74,C-.14])t.b(b,-m.half,m.half,I,I+.14,0,.04,n.cad,7,0,1,31);for(let I of n.cad===mh||n.m===1||n.m===13?[-1,1]:[]){let w=I*m.half;t.b(b,Math.min(w,w-I*.11),Math.max(w,w-I*.11),W,C,0,.03,n.cad,0,0,1,7)}for(let I of X){if(I.t==="f"){h(b,I.x0,I.x1,I.a,I.b,I);continue}let w=I.x1-I.x0,ne=(I.x0+I.x1)/2,Q=-.14;t.b(b,I.x0,I.x1,I.b,I.b,Q,0,n.cad,0,0,.5,16),t.q([b(I.x0,I.a,0),b(I.x0,I.a,Q),b(I.x0,I.b,Q),b(I.x0,I.b,0)],[b.D[0],0,b.D[1]],[[0,0],[1,0],[1,1],[0,1]],n.cad,0,0,.6),t.q([b(I.x1,I.a,Q),b(I.x1,I.a,0),b(I.x1,I.b,0),b(I.x1,I.b,Q)],[-b.D[0],0,-b.D[1]],[[0,0],[1,0],[1,1],[0,1]],n.cad,0,0,.6);for(let[ie,k,he,ge]of[[I.x0-.12,I.x0,I.a,I.b+.12],[I.x1,I.x1+.12,I.a,I.b+.12],[I.x0,I.x1,I.b,I.b+.12]])t.b(b,ie,k,he,ge,0,.05,n.cad,0,0,1,31);let $=I.b-I.a;if(I.t==="garage"){let ie=e.st==="moderne"||s(21)<.25?n.cp:mh;t.q([b(I.x0,I.a,Q),b(I.x1,I.a,Q),b(I.x1,I.b,Q),b(I.x0,I.b,Q)],[b.n[0],0,b.n[1]],[[0,0],[w,0],[w,$],[0,$]],ie,8,s(22),[.75,.75,.9,.9]);for(let k of w>3?[-1,1]:[1])E(b,ne+k*(w/2+.42),1.85);e.noel>1&&s(72)<.6&&T(b,I.x0-.2,I.x1+.2,I.b+.2,.1)}else{let ie=w>1.2,k=ie?1:w;if(t.q([b(I.x0,I.a,Q),b(I.x0+k,I.a,Q),b(I.x0+k,I.b,Q),b(I.x0,I.b,Q)],[b.n[0],0,b.n[1]],[[0,0],[1,0],[1,1],[0,1]],n.porte,14,s(23),.92),ie){let he=I.x0+k+.06;t.q([b(he,I.a,Q),b(I.x1,I.a,Q),b(I.x1,I.b,Q),b(he,I.b,Q)],[b.n[0],0,b.n[1]],[[-.22,0],[.22,0],[.22,$],[-.22,$]],[20,130,84],6,c()),t.b(b,I.x0+k,he,I.a,I.b,Q,Q+.05,n.cad,0,0,.9,7)}e.noel&&v(b,I.x0+k/2,1.5,Q+.03,.22),E(b,I.x1+.42,1.8),y(b,m,ne,w,g)}}}function E(m,g,p){t.b(m,g-.06,g+.06,p-.14,p+.1,.03,.15,[255,214,150],11,0,1,31),t.b(m,g-.08,g+.08,p+.1,p+.15,0,.18,Sa,0,0,1,31);let b=m(g,p,.5);e.lampes.push([b[0]+e.x,b[2]+e.z,5.2,0,.8])}function T(m,g,p,b,R){let j=Math.max(3,Math.round((p-g)/.35));for(let C=0;C<j;C++){let V=C/j,L=(C+1)/j,z=B=>b-.16*Math.sin(B*Math.max(1,Math.round((p-g)/1.8))%1*Math.PI);t.b(m,Ee(g,p,V),Ee(g,p,L),z((V+L)/2)-.07,z((V+L)/2)+.07,R-.08,R+.06,vh,12,0,1,31),u(m(Ee(g,p,V),z(V)+.02,R+.08),e.lux.length>1?d(C):0,.55)}}function y(m,g,p,b,R){let j=n.cor,C=Math.min(0,a(g.O[0]+g.D[0]*p+g.n[0]*2.2,g.O[1]+g.D[1]*p+g.n[1]*2.2)),V=Math.max(1,Math.min(9,Math.round(-C/.17))),L=j===0?1:j===2?1.3:j===4?1.6:1.7,z=j===3?Math.min(6.4,Math.max(2.8,g.half*1.1)):j===4?b+1.6:2.7,B=g.I.find(K=>p>K[0]&&p<K[1])||[-g.half,g.half],O=Math.max(B[0]+.05,p-z/2),X=Math.min(B[1]-.05,p+z/2);e.gar&&e.gar.m,t.b(m,O,X,Math.min(C-.3,-.5),-.02,0,L,fs,10,0,.95,15),t.b(m,O,X,-.02,.02,L-.28,L,bn,9,0,1,15);for(let K=1;K<V;K++)t.b(m,p-.85,p+.85,Math.min(C-.3,-.5),-.02-.17*K,L+.28*(K-1),L+.28*K,fs,10,0,.9,15);if(j===0||j===2&&s(24)<.5)return;let te=Math.min(2.5,R.y1-.1),U=(K,se)=>{if(j===3){t.b(m,K-.2,K+.2,0,.95,se-.2,se+.2,n.c2||fs,3,0,1,15);let re=(W,ee)=>[[K-W,ee,se-W],[K+W,ee,se-W],[K+W,ee,se+W],[K-W,ee,se+W]];t.b(m,K-.11,K+.11,.95,te,se-.11,se+.11,n.cad,0,0,1,15),t.b(m,K-.24,K+.24,.95,1.03,se-.24,se+.24,fs,10,0,1,15)}else if(j===4)t.b(m,K-.08,K+.08,0,te,se-.08,se+.08,n.cad,0,0,1,15);else{let re=m(K,0,se);t.t(re[0],0,re[2],[[.16,0],[.16,.1],[.115,.14],[.1,te-.12],[.15,te-.08],[.15,te]],12,n.cad,0)}if(e.noel>1&&s(73)<.7){let re=m(K,0,se),W=34;for(let ee=0;ee<W;ee++){let oe=ee/W,x=oe*34;u([re[0]+Math.cos(x)*.19,.15+oe*(te-.3),re[2]+Math.sin(x)*.19],e.lux.length>1?0:e.lux[0],.5)}}},q=j===3&&X-O>4?4:2;for(let K=0;K<q;K++)U(Ee(O+.22,X-.22,K/(q-1)),L-.24);if(t.b(m,O,X,te,te+.24,.02,L,n.cad,0,0,1,31),j===4)t.b(m,O-.25,X+.25,te+.24,te+.36,.02,L+.35,n.cp,7,0,1,31),t.b(m,O-.2,X+.2,te+.36,te+.56,.02,L+.3,bn,9,0,1,15);else{let K=j===3&&X-O>4?0:Math.min(.95,(X-O)/2*.7),se=te+.24,re=(O+X)/2,W=[m.n[0],0,m.n[1]];if(K){t.q([m(O,se,L),m(X,se,L),m(re,se+K,L)],W,[[O,0],[X,0],[re,K]],n.cp,n.mp,0,.85);for(let ee of[-1,1]){let oe=ee<0?O-.2:X+.2,x=se-K*.2/((X-O)/2),G=Math.hypot(K,re-O),I=[m.D[0]*ee*K/G,(re-O)/G,m.D[1]*ee*K/G],w=($,ie,k,he,ge)=>{let xe=[m(oe,x+k,ie),m(re,se+K+k,ie),m(re,se+K+k,$),m(oe,x+k,$)];t.q(ee>0?xe:xe.reverse(),I,[[0,0],[G,0],[G,ie],[0,ie]],he,ge)};w(-.6,L+.2,.02,n.toit,5),w(-.6,L+.14,.2,bn,9);let ne=[m(oe,x-.06,L+.2),m(re,se+K-.06,L+.2),m(re,se+K+.2,L+.17),m(oe,x+.2,L+.17)];t.q(ee<0?ne:ne.reverse(),W,[[0,0],[1,0],[1,.2],[0,.2]],n.cad,0);let Q=[m(oe,x+.03,0),m(oe,x+.03,L+.2),m(oe,x+.2,L+.15),m(oe,x+.2,0)];if(t.q(ee<0?Q:Q.reverse(),[m.D[0]*ee,0,m.D[1]*ee],[[0,0],[1,0],[1,.2],[0,.2]],bn,9),e.noel){let $=Math.round(G/.24);for(let ie=0;ie<=$;ie++)u(m(Ee(oe,re,ie/$),Ee(x,se+K,ie/$)-.04,L+.24),d(ie))}}}else{let ee=te+.2,oe=Math.min(te+1,R.y1+.3),x=Math.hypot(L+.3,oe-ee),G=[m.n[0]*(oe-ee)/x,(L+.3)/x,m.n[1]*(oe-ee)/x];for(let[I,w,ne]of[[.02,n.toit,5],[.2,bn,9]])t.q([m(O-.3,ee+I,L+.3),m(X+.3,ee+I,L+.3),m(X+.3,oe+I,0),m(O-.3,oe+I,0)],G,[[O,0],[X,0],[X,x],[O,x]],w,ne);if(t.b(m,O-.3,X+.3,ee-.1,ee+.19,L+.22,L+.3,bn,9,0,1,31),e.noel){let I=Math.round((X-O)/.26);for(let w=0;w<=I;w++)u(m(Ee(O-.3,X+.3,w/I),ee-.14,L+.32),d(w));T(m,O,X,te-.05,L-.05)}}}}let f=.13,A=m=>(g,p)=>{let b=m.pt=m.rise/m.hw,R=m.rv*m.hw;return m.y1+(p<R?m.rise*(p+m.hw)/(R+m.hw||.001):m.rise*(m.hw-p)/(m.hw-R||.001))},M=(m,g={})=>{let p=g.deb??(m.rv===1||m.rv===-1?.3:n.deb),b=(te,U,q)=>[m.x-e.x+m.c*te-m.s*U,q,m.z-e.z+m.s*te+m.c*U],R=m.rv*m.hw,j=m.y1+m.rise,C=[m.hip||(m.hip2===0?Math.min(m.hw,m.hl):0),m.hip||(m.hip2===1?Math.min(m.hw,m.hl):0)],V=g.ep??Ee(.16,.28,s(25)),L=-m.hl-(m.ext[0]?0:p),z=m.hl+(m.ext[1]?0:p),B=C[0]?-m.hl+C[0]:L,O=C[1]?m.hl-C[1]:z,X=(te,U)=>{let q=m.x+m.c*te-m.s*U,K=m.z+m.s*te+m.c*U;for(let se of e.V)if(se!==m){let re=(q-se.x)*se.c+(K-se.z)*se.s,W=(K-se.z)*se.c-(q-se.x)*se.s;if(Math.abs(re)<se.hl&&Math.abs(W)<se.hw&&se.y1+se.rise>m.y1+.2)return!1}return!0};for(let te of[1,-1]){let U=Math.abs(te*m.hw-R);if(U<.05)continue;let q=m.rise/U,K=te*(m.hw+p),se=m.y1-p*q,re=Math.hypot(U+p,m.rise+p*q),W=Math.hypot(1,q),ee=[-m.s*te*q/W,1/W,m.c*te*q/W],oe=Oe=>te>0?Oe:Oe.slice().reverse(),x=(Oe,Re)=>[Oe[0]+ee[0]*Re,Oe[1]+ee[1]*Re,Oe[2]+ee[2]*Re],G=b(L,K,se),I=b(z,K,se),w=b(O,R,j),ne=b(B,R,j),Q=[[L,0],[z,0],[O,re],[B,re]],$=[m.c,0,m.s],ie=[-m.s*te,0,m.c*te];t.q(oe([G,I,w,ne].map(Oe=>x(Oe,f*.5))),ee,te>0?Q:Q.slice().reverse(),n.toit,5),t.q(oe([ne,w,I,G].map(Oe=>x(Oe,-f*.5))),ee.map(Oe=>-Oe),Q,n.cad,0,0,.55),t.q(oe([x(G,-.1),x(I,-.1),x(I,f*.5),x(G,f*.5)]),ie,[[L,0],[z,0],[z,.2],[L,.2]],n.cad,0);for(let[Oe,Re,Xe,Ie]of[[G,ne,-1,m.ext[0]||C[0]],[I,w,1,m.ext[1]||C[1]]])if(!Ie){let it=[x(Oe,-.12),x(Re,-.12),x(Re,f*.5),x(Oe,f*.5)];t.q(Xe>0==te>0?it:it.reverse(),[$[0]*Xe,0,$[2]*Xe],[[0,0],[re,0],[re,.2],[0,.2]],n.cad,0)}let k=ee[2]>.12&&s(26)<.22?.55:1,he=V*k,ge=.09,xe=L+(m.ext[0]||C[0]?0:ge),Fe=z-(m.ext[1]||C[1]?0:ge),Y=b(xe,te*(m.hw+p-ge),se+ge*q),D=b(Fe,te*(m.hw+p-ge),se+ge*q),le=b(xe+(m.ext[0]||C[0]?0:.1),te*(m.hw+p-ge-.14),se+(ge+.14)*q),ye=b(Fe-(m.ext[1]||C[1]?0:.1),te*(m.hw+p-ge-.14),se+(ge+.14)*q),Ce=b(O-(m.ext[1]||C[1]?0:.1+ge),R,j),we=b(B+(m.ext[0]||C[0]?0:.1+ge),R,j),tt=k<1?.5:0,De=he+f*.5;t.q(oe([x(le,De),x(ye,De),x(Ce,De),x(we,De)]),ee,te>0?Q:Q.slice().reverse(),bn,9,tt);let ke=[ee[0]*.6+ie[0]*.8,ee[1]*.6,ee[2]*.6+ie[2]*.8];t.q(oe([x(Y,f*.5),x(D,f*.5),x(ye,De),x(le,De)]),ke,[[L,0],[z,0],[z,.2],[L,.2]],bn,9,tt);for(let[Oe,Re,Xe,Ie,it]of[[Y,le,we,-1,m.ext[0]||C[0]],[D,ye,Ce,1,m.ext[1]||C[1]]])if(!it){let pe=[Xe[0]+$[0]*Ie*.1,Xe[1],Xe[2]+$[2]*Ie*.1],He=[x(Oe,f*.5),x(pe,f*.5),x(Xe,De),x(Re,De)];t.q(Ie>0==te>0?He:He.reverse(),[$[0]*Ie*.8+ee[0]*.4,ee[1]*.5,$[2]*Ie*.8+ee[2]*.4],[[0,0],[re,0],[re,.2],[0,.2]],bn,9,tt)}let ue=-m.s*te*e.f[0]+m.c*te*e.f[1],ze=z-L;if(!g.nu){for(let Oe=L+.15;Oe<z-.1;Oe+=.1+.5*c()**2){if(c()<.45||!X(Oe,K))continue;let Re=.08+.5*c()**3,Xe=.018+Re*.03,Ie=b(Oe,K+te*.01,se-.08),it=(je,Ye,Ue)=>[Ie[0]+je,Ie[1]+Ye,Ie[2]+Ue],pe=[it(Xe,0,0),it(-Xe*.5,0,Xe*.87),it(-Xe*.5,0,-Xe*.87)],He=it(0,-Re,0);for(let je=0;je<3;je++){let Ye=pe[je],Ue=pe[(je+1)%3],Pe=[(Ye[0]+Ue[0])/2-Ie[0],.1,(Ye[2]+Ue[2])/2-Ie[2]],Ke=Math.hypot(...Pe);t.q([Ye,Ue,He],Pe.map(ce=>ce/Ke),[[0,0],[1,0],[.5,1]],[214,230,246],15)}}if(e.noel&&ue>-.3){let Oe=Math.round(ze/.27);for(let Re=0;Re<=Oe;Re++){let Xe=Ee(L,z,Re/Oe);if(!X(Xe,K))continue;let Ie=b(Xe,K+te*.05,se-.02);if(u(Ie,d(Re)),e.noel>2&&s(74)<.6){let it=1+(c()*4|0);for(let pe=1;pe<=it;pe++)u([Ie[0],Ie[1]-pe*.13,Ie[2]],5,.45)}}if(ue>.3)for(let Re=L+1.5;Re<z;Re+=3){let Xe=b(Re,K+te*1.6,0);e.lampes.push([Xe[0]+e.x,Xe[2]+e.z,4.6,d(Re/3|0),.55])}}}}if([0,1].forEach(te=>{if(!C[te])return;let U=te?1:-1,q=C[te],K=m.rise/q,se=m.y1-p*K,re=U*(m.hl+p),W=Math.hypot(q+p,m.rise+p*K),ee=Math.hypot(1,K),oe=[m.c*U*K/ee,1/ee,m.s*U*K/ee],x=(D,le)=>[D[0]+oe[0]*le,D[1]+oe[1]*le,D[2]+oe[2]*le],G=m.hw+p,I=b(re,U*-G,se),w=b(re,U*G,se),ne=b(U*(m.hl-q),R,j),Q=[I,w,ne],$=[m.c*U,0,m.s*U],ie=D=>(U>0,D),k=[w,I,ne],he=(D,le)=>D.map(ye=>x(ye,le));t.q(he(k,f*.5),oe,[[G,0],[-G,0],[0,W]],n.toit,5),t.q(he([I,w,ne],-f*.5),oe.map(D=>-D),[[G,0],[-G,0],[0,W]],n.cad,0,0,.55),t.q([x(w,-.1),x(I,-.1),x(I,f*.5),x(w,f*.5)],$,[[-G,0],[G,0],[G,.2],[-G,.2]],n.cad,0);let ge=.12,xe=b(U*(m.hl+p-ge),-U*(G-ge),se+ge*K),Fe=b(U*(m.hl+p-ge),U*(G-ge),se+ge*K),Y=V+f*.5;if(t.q([x(Fe,Y),x(xe,Y),x(ne,Y)],oe,[[G,0],[-G,0],[0,W]],bn,9),t.q([x(w,f*.5),x(I,f*.5),x(xe,Y),x(Fe,Y)],[oe[0]*.5+$[0]*.8,oe[1]*.6,oe[2]*.5+$[2]*.8],[[0,0],[1,0],[1,.2],[0,.2]],bn,9),e.noel&&!g.nu&&$[0]*e.f[0]+$[2]*e.f[1]>-.3){let D=Math.round(2*G/.27);for(let le=0;le<=D;le++){let ye=Ee(-G,G,le/D);X(re,ye)&&u(b(re+U*.05,ye,se-.02),d(le))}}}),e.noel&&!g.nu){for(let[te,U,q]of[[L,m.ext[0]||C[0],-1],[z,m.ext[1]||C[1],1]])if(!(U||m.c*q*e.f[0]+m.s*q*e.f[1]<-.2))for(let K of[1,-1]){let se=Math.abs(K*m.hw-R);if(se<.05)continue;let re=m.rise/se,W=Math.round(Math.hypot(se+p,m.rise)/.27);for(let ee=0;ee<=W;ee++){let oe=Ee(K*(m.hw+p),R,ee/W),x=m.y1+m.rise-Math.abs(oe-R)*re;X(te,oe)&&u(b(te+q*.06,oe,x-.03),d(ee))}}}};for(let m of e.V)M(m);let _=e.V[0];if((e.st==="tradition"||e.st==="cottage"||e.st==="tudor")&&_.rise>2.1&&!_.hip&&(e.demi||s(27)<.4)){let m=-_.s*e.f[0]+_.c*e.f[1],g=m>0?1:-1;if(Math.abs(m)>.75){let p=_.hl>6?3:_.hl>4?2:1;for(let b=0;b<p;b++){let R=Ee(-_.hl,_.hl,(b+1)/(p+1)),j=_.hw*.62,C=A(_)(0,g*j)-.05,V=Math.min(1.25,_.y1+_.rise-C-.75),L=Math.min(_.hw*.6,(V+.6)/(_.rise/_.hw));if(V<.8)continue;let z=_.x+_.c*R-_.s*g*(j-L/2),B=_.z+_.s*R+_.c*g*(j-L/2),O=Math.atan2(_.c*g,-_.s*g),X={x:z,z:B,a:O,c:Math.cos(O),s:Math.sin(O),hl:L/2,hw:.82,y1:C+V,rise:.55,hip:0,rv:0,ext:[1,0]};if(e.V.some(q=>q!==_&&Math.abs((z-q.x)*q.c+(B-q.z)*q.s)<q.hl+.5&&Math.abs((B-q.z)*q.c-(z-q.x)*q.s)<q.hw+.5))continue;let te={O:[z+X.c*L/2,B+X.s*L/2],n:[X.c,X.s],D:[X.s,-X.c]},U=gh(te,e);t.q([U(-.82,C-.3,0),U(.82,C-.3,0),U(.82,C+V,0),U(0,C+V+.55,0),U(-.82,C+V,0)],[X.c,0,X.s],[[0,0],[1.6,0],[1.6,1.2],[.8,1.8],[0,1.2]],n.cp,n.mp);for(let q of[-1,1]){let K=[U(q*.82,C-.3,0),U(q*.82,C-.3,-L),U(q*.82,C+V,-L),U(q*.82,C+V,0)];t.q(q>0?K:K.reverse(),[U.D[0]*q,0,U.D[1]*q],[[0,0],[L,0],[L,V],[0,V]],n.cp,n.mp,0,.85)}h(Object.assign((q,K,se)=>U(q,K,se+.12),{D:U.D,n:U.n}),-.42,.42,C+.12,C+V-.02,{vol:!1,g:2}),M(X,{deb:.18,ep:.16,nu:!0})}}}if(e.st!=="garage"&&s(28)<.8){let m=s(29)<.4&&!_.hip,g=m?(s(34)<.5?-1:1)*(_.hl+.32):(s(34)-.5)*_.hl*1.1,p=m?_.hw*.1:_.hw*(s(35)-.5)*.5,b=_.x+_.c*g-_.s*p,R=_.z+_.s*g+_.c*p;if(!m||!i.F||!e.V.some(j=>j!==_&&Math.abs((b-j.x)*j.c+(R-j.z)*j.s)<j.hl+.5&&Math.abs((R-j.z)*j.c-(b-j.x)*j.s)<j.hw+.5)){let j=Object.assign((L,z,B)=>[b-e.x+_.s*L+_.c*B,z,R-e.z-_.c*L+_.s*B],{D:[_.s,-_.c],n:[_.c,_.s]}),C=_.y1+_.rise,V=n.m===2?[n.c,2]:n.c2?[n.c2,3]:[[140,90,72],2];t.b(j,-.55,.55,m?a(b,R)-.5:A(_)(g,p)-.6,C+.75,-.36,.36,V[0],V[1],0,1,47),t.b(j,-.64,.64,C+.75,C+.87,-.45,.45,fs,10,0,1,63),t.b(j,-.6,.6,C+.87,C+1.03,-.41,.41,bn,9,0,1,47);for(let L of e.st==="moderne"?[0]:[-.24,.24]){let z=j(L,0,0);t.t(z[0],C+1,z[2],[[.12,0],[.11,.32],[.13,.34],[.13,.38],[.08,.38]],8,[120,70,52],0)}s(36)<.5&&(e.fumee=[b,e.y0+C+1.4,R])}}if(e.st!=="garage"){let m=0;for(let g of e.murs)if(g.fr>.7)for(let[p,b]of g.I)for(let R=p+.6;R<b-.5&&m<14;R+=1.15+.5*c()){if(e.gar&&e.gar.m===g&&Math.abs(R-e.gar.x)<e.gar.w/2+1||e.por&&e.por.m===g&&Math.abs(R-e.por.x)<2.3||c()<.3)continue;let j=[g.O[0]+g.D[0]*R+g.n[0]*.95,g.O[1]+g.D[1]*R+g.n[1]*.95],C=a(j[0],j[1]),V=.36+.22*c(),L=V*(1.3+.5*c());if(!(C<-2||i.entree(j[0],j[1]))&&(m++,t.t(j[0]-e.x,C-.1,j[1]-e.z,[[V*.7,0],[V,L*.3],[V*.96,L*.6],[V*.7,L*.86],[V*.3,L*.98],[.01,L]],10,[38,56,34],12,c()),e.noel>1&&s(75)<.75))for(let z=0;z<26;z++){let B=c()*6.28,O=c(),X=V*(O<.6?1:1-(O-.6)*1.6)+.02;u([j[0]-e.x+Math.cos(B)*X,C-.05+L*(.12+O*.84),j[1]-e.z+Math.sin(B)*X],e.lux.length>1?d(z):e.lux[0],.6)}}}let F=e.allees[0];if(F&&e.st!=="garage"&&e.rue.d<60){let m=i.rue(F[2],F[3]),g=Math.hypot(F[2]-F[0],F[3]-F[1])||1,p=(F[2]-F[0])/g,b=(F[3]-F[1])/g,R=g-5.1,j=F[0]+p*R-b*(F[4]/2+.7),C=F[1]+b*R+p*(F[4]/2+.7);if(R>2&&!i.passe(j,C,1)){let V=a(j,C),L=Object.assign((z,B,O)=>[j-e.x-b*z+p*O,V+B,C-e.z+p*z+b*O],{D:[-b,p],n:[p,b]});t.b(L,-.05,.05,-.3,1.05,-.05,.05,[92,70,50],7),t.b(L,-.09,.09,1.05,1.27,-.26,.26,s(37)<.5?Sa:[150,152,155],0,0,1,63),t.b(L,-.095,.095,1.27,1.36,-.27,.27,bn,9,0,1,47),t.b(L,.09,.1,1.12,1.32,-.1,-.05,[180,20,20],0,0,1,63)}}let P=(m,g,p=.9)=>{let b=e.x+e.f[0]*m-e.f[1]*g,R=e.z+e.f[1]*m+e.f[0]*g;return i.dedans(b,R,p)||i.entree(b,R)||i.rue(b,R).d<8||i.passe(b,R,1.6)?null:[b,R,a(b,R)]},N=Math.abs(e.f[0]*_.c+e.f[1]*_.s)>.7?_.hl:_.hw;if(e.st!=="garage"&&e.rue.d<50&&e.rue.d>N+9){let m=Math.max(2,e.rue.d-N-9.5),g=[],p=(b,R)=>P(N+2.2+m*s(80+b)*.8,R);s(38)<.22&&g.push(["bonhomme",p(1,(s(81)-.5)*14)]),e.noel>2?(g.push(["cerf",p(2,-3-5*s(83))],["cerf",p(2,-5-5*s(83))]),s(84)<.6&&g.push(["gonflable",p(3,3+5*s(85))]),s(86)<.5&&g.push(["paquets",p(4,2+4*s(87))])):e.noel===2&&s(88)<.4&&g.push([s(89)<.5?"cerf":"gonflable",p(5,(s(90)-.5)*12)]),e.deco=[];for(let[b,R]of g){if(!R)continue;let[j,C,V]=R;e.deco.push([j,C]);let L=j-e.x,z=C-e.z,B=s(91)<.5?1:-1,O=[-e.f[1]*B,e.f[0]*B],X=Object.assign((te,U,q)=>[L+O[0]*te+e.f[0]*q,V+U,z+O[1]*te+e.f[1]*q],{D:O,n:e.f});if(b==="bonhomme"){for(let[q,K]of[[.32,.42],[.88,.3],[1.33,.21]])t.t(L,V+q,z,Array.from({length:8},(se,re)=>[Math.max(.001,Math.sin(re/7*3.1416)*K),-Math.cos(re/7*3.1416)*K*.95]),14,bn,9);t.t(L,V+1.48,z,[[.24,0],[.24,.03],[.15,.03],[.14,.26],[.001,.26]],12,Sa,0);let te=[L+e.f[0]*.2,V+1.34,z+e.f[1]*.2],U=[e.f[0]*.28,-.02,e.f[1]*.28];for(let q=0;q<4;q++){let K=se=>{let re=se/4*6.28;return[te[0]-e.f[1]*Math.cos(re)*.035,te[1]+Math.sin(re)*.035,te[2]+e.f[0]*Math.cos(re)*.035]};t.q([K(q),K(q+1),[te[0]+U[0],te[1]+U[1],te[2]+U[2]]],[0,.7,.3],[[0,0],[1,0],[0,1]],[224,110,24],0)}for(let q of[-1,1])t.t(L+e.f[0]*.19-e.f[1]*.075*q,V+1.42,z+e.f[1]*.19+e.f[0]*.075*q,[[.001,-.02],[.022,0],[.001,.02]],6,Sa,0);t.t(L,V+1.1,z,[[.21,0],[.25,.05],[.21,.1]],12,[168,24,28],0)}else if(b==="cerf"){let te=[[[-.55,.95],[.45,.98]],[[-.55,.62],[.4,.6]],[[-.55,.95],[-.62,.78],[-.55,.62]],[[.45,.98],[.55,.78],[.4,.6]],[[.45,.98],[.7,1.34]],[[.52,.82],[.8,1.2]],[[.7,1.34],[.8,1.42],[1.02,1.3],[1,1.22],[.8,1.2]],[[-.5,.62],[-.55,.3],[-.48,0]],[[-.38,.62],[-.36,.3],[-.3,0]],[[.3,.6],[.3,.3],[.26,0]],[[.4,.6],[.46,.3],[.44,0]],[[.76,1.42],[.66,1.66],[.52,1.8]],[[.68,1.6],[.84,1.8]],[[.8,1.42],[.9,1.62],[.86,1.84]],[[.88,1.58],[1.06,1.74]],[[-.62,.92],[-.74,1]]];for(let U of te)for(let q=1;q<U.length;q++){let[K,se]=U[q-1],[re,W]=U[q],ee=Math.max(2,Math.round(Math.hypot(re-K,W-se)/.055));for(let oe of[-.12,.12])if(!(U[0][1]>1.1&&oe>0&&U.length>3)){for(let x=0;x<ee;x++)u(X(Ee(K,re,x/ee),Ee(se,W,x/ee)+.05,oe*(se<.65?1:.6)),0,.5,0);t.b(Object.assign((x,G,I)=>X(Ee(K,re,x)+0,Ee(se,W,x)+G+.05,oe*(se<.65?1:.6)+I),{D:O,n:e.f}),0,1,-.008,.008,-.008,.008,[232,232,230],0,0,1,25)}}e.lampes.push([j,C,3.4,0,.8])}else if(b==="gonflable"){let te=s(92)<.5,U=(K,se,re,W=1,ee=0,oe=0)=>{let x=X(ee,0,oe);t.t(x[0],V+K,x[2],Array.from({length:9},(G,I)=>[Math.max(.001,Math.sin(I/8*3.1416)*se),-Math.cos(I/8*3.1416)*se*W]),16,re,17)};te?(U(.55,.62,[250,250,252]),U(1.38,.46,[250,250,252]),U(2,.34,[250,250,252]),U(1.7,.37,[206,24,28],.28),t.t(L,V+2.24,z,[[.42,0],[.42,.07],[.27,.07],[.25,.42],[.001,.44]],14,[28,28,32],17)):(U(.72,.66,[206,20,24]),t.t(L,V+.62,z,[[.67,0],[.7,.08],[.66,.16]],18,[24,24,26],17),U(1.52,.36,[250,210,180]),U(1.38,.34,[252,252,252],.8,0,.14),t.t(L,V+1.74,z,[[.36,0],[.38,.1],[.33,.13],[.2,.42],[.001,.62]],14,[206,20,24],17),U(1.8,.37,[252,252,252],.22),U(2.36,.1,[252,252,252]),U(.98,.2,[206,20,24],1.3,.62),U(.98,.2,[206,20,24],1.3,-.62));let q=X(-.04,0,.33);t.t(q[0],V+(te?2:1.5),q[2],[[.001,-.05],[.05,0],[.001,.05]],8,[236,120,30],17),e.lampes.push([j,C,5,te?5:1,.9])}else for(let[te,U,q,K,se]of[[0,0,.3,1,.6],[.62,.15,.22,2,.42],[.25,.55,.17,0,.3]]){let re=[[255,220,170],[230,40,36],[60,190,80]][K];t.b(X,te-q,te+q,0,se,U-q,U+q,re,17,0,1,15),t.b(X,te-.03,te+.03,0,se+.01,U-q-.005,U+q+.005,[255,240,190],17,0,1,15)}}if(e.noel>1&&e.allees.length&&s(93)<.55){let b=e.allees[e.allees.length-1],R=Math.hypot(b[2]-b[0],b[3]-b[1]),j=(b[2]-b[0])/R,C=(b[3]-b[1])/R;for(let V=1.2;V<Math.min(R-6.5,9);V+=1.7)for(let L of[-1,1]){let z=b[0]+j*V-C*L*(b[4]/2+.35),B=b[1]+C*V+j*L*(b[4]/2+.35),O=a(z,B),X=[];for(let te=0;te<=9;te++){let U=te/9;X.push(U<.55?[0,U/.55*.62]:[(1-Math.cos((U-.55)/.45*3.3))*.1,.62+Math.sin((U-.55)/.45*3.3)*.1])}for(let te=1;te<X.length;te++){let U=(q,K)=>{let se=K/5*6.2832;return[z-e.x+j*X[q][0]+j*Math.cos(se)*.026,O+X[q][1],B-e.z+C*X[q][0]+C*Math.cos(se)*.026+0*Math.sin(se)].map((re,W)=>re+(W===0?-C:W===2?j:0)*Math.sin(se)*.026)};for(let q=0;q<5;q++)t.q([U(te-1,q),U(te,q),U(te,q+1),U(te-1,q+1)],[Math.cos(q/5*6.28)*j,0,Math.sin(q/5*6.28)],[[q/5,(te-1)/9],[q/5,te/9],[(q+1)/5,te/9],[(q+1)/5,(te-1)/9]],[255,255,255],16)}e.lampes.push([z,B,1.5,1,.35])}}}if(e.noel)for(let m of e.sapins){let g=a(m.x,m.z),p=Math.round(150*m.h/5);for(let b=0;b<p;b++){let R=Math.sqrt((b+.5)/p),j=b*2.39996,C=1-R,V=.12+.84*C,L=m.h*(.03+.235*Math.pow(R,.85))*(.86+.2*c());u([m.x-e.x+Math.cos(j)*L,g+m.h*V,m.z-e.z+Math.sin(j)*L],m.lux[b%m.lux.length],1.05)}for(let b=0;b<5;b++)u([m.x-e.x,g+m.h*1.01+(b-2)*.02,m.z-e.z],0,1.5,0);e.lampes.push([m.x,m.z,m.h*.95,(m.lux.length>1,m.lux[0]),1])}return{T:t,bulbes:new Float32Array(r)}}var hv=[[255,206,146],[255,176,96],[226,236,255]],yh=i=>{let e=new yt;return e.setAttribute("position",new Qe(new Float32Array(i.p),3)),e.setAttribute("normal",new Qe(new Int8Array(i.n.map(Math.round)),4,!0)),e.setAttribute("uv",new Qe(new Float32Array(i.u),2)),e.setAttribute("c",new Qe(new Uint8Array(i.c.map(Math.round)),4,!0)),e.setAttribute("k",new Qe(new Uint8Array(i.m.map(Math.round)),4)),e.setIndex(new Qe(new Uint32Array(i.i),1)),e.computeBoundingSphere(),e},fn=(i,e,t)=>[i,e,t];fn.D=[1,0];fn.n=[0,1];function _h(i,e,t,n){let s=[],r={2:58,3:44};i.lines.forEach((W,ee)=>{if(W.k<2)return;let oe=et(ee,1,40)*r[W.k],x=0;for(let G=1;G<W.p.length;G++){let[I,w]=W.p[G-1],[ne,Q]=W.p[G],$=Math.hypot(ne-I,Q-w);for(;oe<$;){let ie=Ee(I,ne,oe/$),k=Ee(w,Q,oe/$);if(Math.abs(ie)<i.WX/2-5&&Math.abs(k)<i.WZ/2-5&&i.ville(ie,k)>.12){let he=x++%2?1:-1,ge=(ne-I)/$,xe=(Q-w)/$,Fe=i.HALF[W.k]+1;s.push({x:ie-xe*he*Fe,z:k+ge*he*Fe,a:Math.atan2(ge*he,xe*he),ux:ge,uz:xe,k:W.k,t:et(ee,x,41)<.72?0:1})}oe+=r[W.k]}oe-=$}});let o=128,a=new Map;for(let W of s){let ee=Math.floor(W.x/o)*1e3+Math.floor(W.z/o),oe=a.get(ee);oe||a.set(ee,oe=[]),oe.push(W)}let l=(W,ee,oe,x)=>{for(let G=Math.floor((W-oe)/o);G<=Math.floor((W+oe)/o);G++)for(let I=Math.floor((ee-oe)/o);I<=Math.floor((ee+oe)/o);I++)for(let w of a.get(G*1e3+I)||[])x(w)},c=new ds,u=[96,100,98];c.t(0,0,0,[[.17,-.3],[.17,.5],[.1,.56],[.085,3],[.06,6.6],[.055,7.1]],10,u,0);for(let W=0;W<6;W++){let ee=G=>[0,7+Math.sin(G*1.4)*.75,G*1.9],oe=ee(W/6),x=ee((W+1)/6);for(let G=0;G<6;G++){let I=(w,ne)=>{let Q=ne/6*6.2832;return[Math.cos(Q)*.04,w[1]+Math.sin(Q)*.04,w[2]]};c.q([I(oe,G),I(oe,G+1),I(x,G+1),I(x,G)],[Math.cos(G+.5),Math.sin(G+.5),0].map(w=>w),[[0,0],[1,0],[1,1],[0,1]],u,0)}}c.b(fn,-.15,.15,7.62,7.76,1.75,2.45,u,0,0,1,63),c.b(fn,-.12,.12,7.59,7.62,1.82,2.36,[255,226,180],11,0,1,63),c.b(fn,-.15,.15,7.76,7.84,1.75,2.45,[232,238,247],9,0,1,15);let d=yh(c),h=[],v=t.low?6:t.small?14:26;for(let W=0;W<v;W++){let ee=new _t(d,n.m);ee.castShadow=ee.receiveShadow=!0,ee.visible=!1,e.add(ee),h.push(ee)}let E=t.low?256:512,T=[],y=W=>{let ee=document.createElement("canvas");ee.width=ee.height=64;let oe=ee.getContext("2d"),x=oe.createRadialGradient(32,32,0,32,32,32),G=I=>`rgba(${W.map(w=>w|0).join()},${I})`;for(let[I,w]of[[0,1],[.12,.9],[.28,.62],[.48,.32],[.72,.1],[1,0]])x.addColorStop(I,G(w));return oe.fillStyle=x,oe.fillRect(0,0,64,64),ee},f=Sr.map(W=>y(W.map(ee=>255*Math.pow(ee,.6)))),A=hv.map(y),M=[[200,Ze.uL0,Ze.uK0],[1500,Ze.uL1,Ze.uK1]].map(([W,ee,oe])=>{let x=document.createElement("canvas");x.width=x.height=E;let G=new $i(x);return G.flipY=!1,G.generateMipmaps=!1,G.minFilter=G.magFilter=Ht,G.colorSpace=on,ee.value=G,{s:W,k:oe,c:x,g:x.getContext("2d",{alpha:!1}),t:G,vu:-1}}),_=(W,ee,oe)=>{let{g:x,s:G}=W,I=E/G,w=ee-G/2,ne=oe-G/2,Q=($,ie,k,he,ge)=>{x.globalAlpha=Math.min(1,ge),x.drawImage($,(ie-he-w)*I,(k-he-ne)*I,2*he*I,2*he*I)};if(x.globalCompositeOperation="source-over",x.globalAlpha=1,x.fillStyle="#000",x.fillRect(0,0,E,E),x.globalCompositeOperation="lighter",l(ee,oe,G/2+20,$=>{let ie=$.x-Math.sin($.a)*0,k=i.HALF[$.k]*.25;Q(A[$.t],ie,$.z,G>500?26:19,G>500?.62:.66)}),G<500)for(let[,$]of n.cache())for(let[ie,k,he,ge,xe]of $.q.lampes)Math.abs(ie-ee)<G/2+8&&Math.abs(k-oe)<G/2+8&&Q(f[ge],ie,k,he,xe*.52);else{let $=0;i.autour(ee,oe,G/2,ie=>{i.F[ie+7]===0&&$++<2500&&Q(f[0],i.F[ie],i.F[ie+1],14,.2)})}x.globalAlpha=1,W.t.needsUpdate=!0,W.k.value.set(ee,oe,1/G),W.x=ee,W.z=oe,W.vu=n.n},F=i.far,P=(W,ee)=>{let oe=(ne,Q)=>{let $=0,ie=ne.length-1;if(Q<ne[0]||Q>ne[ie])return null;for(;ie-$>1;){let k=$+ie>>1;ne[k]<=Q?$=k:ie=k}return[$,(Q-ne[$])/(ne[$+1]-ne[$])]},x=oe(F.xs,W),G=oe(F.zs,ee);if(!x||!G)return null;let I=F.xs.length,w=G[0]*I+x[0];return Ee(Ee(F.HF[w],F.HF[w+1],x[1]),Ee(F.HF[w+I],F.HF[w+I+1],x[1]),G[1])},N=[],m=(W,ee,oe,x,G)=>N.push(W,ee,oe,x+G*.9);for(let W of s)m(W.x,i.vite(W.x,W.z)+7.6,W.z,W.t,.5+.3*et(W.x*3,W.z*3,42));i.GR.forEach((W,ee)=>{let oe=W.i*i.FS;if(i.F[oe+7]===2||ee%(t.low?4:t.small?2:1))return;let G=i.F[oe],I=i.F[oe+1],w=et(ee,2,51);m(G,i.vite(G,I)+3+i.F[oe+5]*.4,I,w<.8?0:w<.9?2:3+ee%3,.12+.22*et(ee,3,51))});{let W=t.low?.25:t.small?.55:1,ee=(ie,k)=>Math.abs(ie)<i.WX/2&&Math.abs(k)<i.WZ/2,oe=-26e3,x=i.WX/2+2500,G=-26e3,I=42e3,w=ie=>Math.exp(-(((ie+1200)/9500)**2)),ne=(ie,k,he,ge,xe)=>{if(ee(ie,k))return;let Fe=P(ie,k);if(Fe===null)return;let Y=Fe+i.z0;if(Y<1284||Y>1500)return;let D=P(ie+350,k),le=P(ie,k+350);if(D===null||le===null||Math.abs(D-Fe)+Math.abs(le-Fe)>40)return;let ye=k<-i.WZ/2,Ce=ye?Q(ie):w(ie)*(1-.55*Ge((k-16e3)/26e3,0,1))+.05;et(ie*7,k*7,43)<Ce*xe&&m(ie,Fe+9,k,he,ge)},Q=ie=>ie>-9e3&&ie<1500?.8:.08;for(let ie=Math.ceil(G/805);ie*805<I;ie++)for(let k=oe;k<x;k+=52/W)ne(k+et(k,ie,44)*14,ie*805+180,et(k,ie,45)<.75?0:1,.75,.95);for(let ie=Math.ceil(oe/805);ie*805<x;ie++)for(let k=G;k<I;k+=52/W)ne(ie*805-120,k+et(k,ie,46)*14,et(k,ie,47)<.75?0:1,.75,.95);for(let ie=G;ie<I;ie+=34/W)for(let k of[-16,16])ne(-1350+k+Math.sin(ie/5200)*420,ie,2,.95,1.6);let $=95e3*W;for(let ie=0;ie<$;ie++){let k=Ee(oe,x,et(ie,1,48)),he=Ee(G,I,et(ie,2,48));ne(Math.round(k/101)*101+(et(ie,3,48)-.5)*30,he,et(ie,4,48)*3|0,.25+.4*et(ie,5,48),.8)}}{let W=i.X(-111.83987),ee=i.Z(40.77937);for(let oe=0;oe<64;oe++){let x=oe/63,G=x<.38?[-12,-15+x/.38*22]:x>.62?[12,7-(x-.62)/.38*22]:[-12*Math.cos((x-.38)/.24*3.1416),7+9*Math.sin((x-.38)/.24*3.1416)];for(let I of[0,3.4])m(W+G[0]*(1+I/14),i.vite(W+G[0],ee+G[1])+1.6,ee+G[1],2,.95)}}let g=new yt,p=N.length/4,b=new Float32Array(p*3),R=new Float32Array(p);for(let W=0;W<p;W++)b.set([N[W*4],N[W*4+1],N[W*4+2]],W*3),R[W]=N[W*4+3];g.setAttribute("position",new Qe(b,3)),g.setAttribute("b",new Qe(R,1));let j=new St({transparent:!0,depthWrite:!1,blending:xi,uniforms:{...Ze,uPix:n.px},vertexShader:`attribute float b;uniform float uPix;varying vec3 vC;${Lt}
void main(){vec4 q=modelViewMatrix*vec4(position,1.);float d=max(-q.z,1.),t=floor(b),s=fract(b)/.9;float px=uPix*.5/d,m=clamp(px,mix(2.5,1.5,smoothstep(2500.,16000.,d))*uPix/1100.,9.);gl_Position=projectionMatrix*q;gl_PointSize=m;vec3 c=t<.5?vec3(1.,.72,.42):t<1.5?vec3(1.,.48,.16):t<2.5?vec3(.82,.90,1.):t<3.5?vec3(1.,.10,.06):t<4.5?vec3(.10,1.,.25):vec3(.16,.34,1.);float h=fract(sin(dot(position.xz,vec2(12.9,78.2)))*43758.5);float sc=1.+.35*sin(uTime*(3.+5.*h)+h*60.)*smoothstep(2500.,9000.,d);
vC=c*s*sc*(px>1.5?2.6:clamp(px*px*.98,mix(1.9,.75,smoothstep(1500.,16000.,d)),2.6))*exp(-d/34000.)*max(uNuit,uSoir*.13)*smoothstep(70.,120.,d);vC*=voile((modelMatrix*vec4(position,1.)).xyz-cameraPosition);if(max(vC.r,max(vC.g,vC.b))<.004)gl_Position=vec4(2.);}`,fragmentShader:`varying vec3 vC;${Lt}void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*uAir.y*smoothstep(1.,.25,r),1.);}`}),C=new Nn(g,j);C.frustumCulled=!1,C.renderOrder=6,e.add(C);let V=(W,ee,oe)=>{let x=i.X(ee),G=i.Z(W);return i.autour(x,G,oe,I=>{Math.hypot(i.F[I]-x,i.F[I+1]-G)<oe&&i.ote.add(I)}),{x,z:G}},L=(W,ee,oe=10)=>Array.from({length:oe+1},(x,G)=>[Math.max(.01,Math.cos(G/oe*1.5708)*W),Math.sin(G/oe*1.5708)*ee]),z=(W,ee,oe)=>{let x=new _t(yh(W),n.m);return x.position.set(ee.x,oe,ee.z),x.updateMatrixWorld(),x.matrixAutoUpdate=!1,e.add(x),x},B=[];{let W=V(40.77743,-111.88822,46),ee=new ds,oe=[214,208,196],x=[150,142,128],G=[96,92,84],I=i.vite(W.x,W.z);ee.b(fn,-62,62,-14,5,-37,37,oe,18),ee.b(fn,-58,58,5,23,-24,24,oe,18),ee.b(fn,-21,21,5,27,-33,31,oe,18),ee.b(fn,-59.5,59.5,19.5,22,-27.5,27.5,oe,18),ee.b(fn,-57,57,22,25,-23,23,oe,18);for(let w=0;w<34;w++){let ne=Ee(-56,56,w/33);for(let Q of[-1,1])Math.abs(ne)<22||(ee.t(ne,5.5,Q*26.4,[[.85,0],[.8,1],[.68,13],[1,14]],8,oe,18),ee.b(fn,ne-1+1.7,ne+1+1.7,8,11.5,Q>0?24:-24.1,Q>0?24.1:-24,G,19,0,1,63),ee.b(fn,ne+.7,ne+2.7,13.5,17,Q>0?24:-24.1,Q>0?24.1:-24,G,19,0,1,63))}for(let w=0;w<8;w++)for(let ne of[34,-34.5])ee.t(Ee(-18,18,w/7),5.5,ne,[[1,0],[.95,1],[.8,14.5],[1.2,16]],10,oe,18);ee.b(fn,-21,21,21.5,25,31,35.5,oe,18),ee.q([[-21,25,35.5],[21,25,35.5],[0,31.5,35.5]],[0,0,1],[[0,0],[1,0],[.5,1]],oe,18),ee.q([[21,25,35.5],[21,25,0],[0,31.5,0],[0,31.5,35.5]],[.3,.95,0],[[0,0],[1,0],[1,1],[0,1]],[232,238,247],9),ee.q([[-21,25,0],[-21,25,35.5],[0,31.5,35.5],[0,31.5,0]],[-.3,.95,0],[[0,0],[1,0],[1,1],[0,1]],[232,238,247],9),ee.b(fn,-18,18,25,33,-18,18,oe,18),ee.t(0,33,0,[[16,0],[16,4],[15,4.4],[12,4.5],[12,19],[14.6,19.2],[14.6,21],[13,21.4],[12.6,24]],40,oe,18);for(let w=0;w<24;w++){let ne=w/24*6.2832;ee.t(Math.cos(ne)*13.8,37.4,Math.sin(ne)*13.8,[[.62,0],[.55,13.6],[.8,14.8]],7,oe,18),ee.t(Math.cos(ne+.13)*11.7,40,Math.sin(ne+.13)*11.7,[[.95,0],[.95,8]],6,G,19)}ee.t(0,57,0,L(12.4,14.5,12),40,x,18),ee.t(0,71,0,[[2.6,0],[2.6,.6],[2,.8],[2,6],[2.7,6.2],[2.5,7],[1.2,9.5],[.25,11],[.12,15]],14,oe,18),B.push([z(ee,W,I),5200,W])}{let W=V(40.77043,-111.89191,30),ee=new ds,oe=[206,203,196],x=i.vite(W.x,W.z),G=[92,90,84];ee.b(fn,-24,24,-3,29,-17,17,oe,18);for(let I=0;I<16;I++)for(let w of[-1,1])ee.b(fn,-23+I*3,-21.4+I*3,29,30.8,w>0?16:-17,w>0?17:-16,oe,18);for(let I=0;I<9;I++)for(let w of[17,-17.1])for(let[ne,Q]of[[4,9.5],[12,14],[17,22.5],[24.5,26.5]])ee.b(fn,-19.4+I*4.6,-17.6+I*4.6,ne,Q,w,w+.1,G,19,0,1,63);for(let I of[-1,1])for(let[w,ne]of[[0,I>0?64:62],[-13.5,57],[13.5,57]]){let Q=I*26.5,$=w?4.6:5.4,ie=(k,he,ge)=>ee.b(Object.assign((xe,Fe,Y)=>[Q+xe,Fe,w+Y],{D:[1,0],n:[0,1]}),-k,k,he,ge,-k,k,oe,18);ie($,-3,ne*.58),ie($*.84,ne*.58,ne*.68),ie($*.66,ne*.68,ne*.76);for(let k of[-1,1])for(let he of[-1,1])ee.t(Q+k*$*.85,ne*.58,w+he*$*.85,[[.55,0],[.5,ne*.08],[.01,ne*.13]],6,oe,18),ee.t(Q+k*$*.66,ne*.68,w+he*$*.66,[[.45,0],[.4,ne*.06],[.01,ne*.1]],6,oe,18);ee.t(Q,ne*.76,w,[[$*.62,0],[.35,ne*.22],[.01,ne*.24]],4,oe,18);for(let k of[.12,.28,.44])for(let[he,ge]of[[$+.02,0],[-$-.02,0],[0,$+.02],[0,-$-.02]])ee.b(Object.assign((xe,Fe,Y)=>[Q+he+xe,Fe,w+ge+Y],{D:[1,0],n:[0,1]}),-(ge?.8:.05),ge?.8:.05,ne*k,ne*k+4.6,-(ge?.05:.8),ge?.05:.8,G,19,0,1,63)}ee.t(26.5,63.6,0,[[.6,0],[.35,.3],[.45,1.6],[.3,2.8],[.3,3.3],[.01,3.7]],8,[232,178,60],11),B.push([z(ee,W,x),4200,W])}let O=t.low?3:9,X=16,te=new yt,U=new Float32Array(O*X*3),q=new Float32Array(O*X);for(let W=0;W<O*X;W++)q[W]=(W%X+et(W,1,50)*.6)/X;te.setAttribute("position",new Qe(U,3)),te.setAttribute("b",new Qe(q,1));let K=new St({transparent:!0,depthWrite:!1,uniforms:{...Ze,uPix:n.px,Q:{value:t.Q}},vertexShader:`attribute float b;uniform float uPix;varying float vA,vB;varying vec3 vW;${Lt}
void main(){float t=fract(b+uTime*.045);vec3 p=position+vec3(1.,0.,.6)*(t*t*5.5+sin(t*9.+position.x)*.25*t)+vec3(0.,t*5.2-t*t*1.6,0.);vW=p;vA=smoothstep(0.,.08,t)*pow(1.-t,1.6);vB=b;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(uPix*(.45+2.6*t)/max(-q.z,.5),260.);}`,fragmentShader:`varying float vA,vB;varying vec3 vW;uniform sampler2D Q;${Lt}void main(){vec2 u=gl_PointCoord-.5;float r=length(u)*2.,n=texture2D(Q,u*.32+vB*7.+uTime*.012).r;float a=smoothstep(1.,.15,r+(n-.5)*1.1)*vA*.34;if(a<.004)discard;vec3 k=vec3(.80,.82,.86)*(uSkyC*1.2+uSunC*.42+vec3(1.,.7,.42)*.035*uNuit);gl_FragColor=vec4(tone(air(k,vW-cameraPosition)),a);}`}),se=new Nn(te,K);se.frustumCulled=!1,se.renderOrder=8,e.add(se);let re=null;return{R:s,L:M,np:p,mons:B,maj(W,ee,oe,x){let G=Ze.uNuit.value<.5;if(G||M.forEach((I,w)=>{let ne=w?0:38,Q=W.x+ee*ne,$=W.z+oe*ne;(I.x===void 0||Math.hypot(Q-I.x,$-I.z)>I.s*(w?.15:.14)||!w&&I.vu!==n.n&&(x||Ze.uTime.value-(I.quand||0)>.6))&&(I.quand=Ze.uTime.value,_(I,Math.round(Q),Math.round($)))}),C.visible=!G||Ze.uSoir.value>0,!re||x||Math.hypot(re.x-W.x,re.z-W.z)>9){re={x:W.x,z:W.z};let I=[];l(W.x,W.z,130,ne=>{let Q=Math.hypot(ne.x-W.x,ne.z-W.z);Q<130&&I.push([Q,ne])}),I.sort((ne,Q)=>ne[0]-Q[0]),h.forEach((ne,Q)=>{let $=I[Q]&&I[Q][1];if(ne.visible=!!$,!$)return;if(!$.vu){$.vu=1,i.prepare($.x,$.z);for(let k=0;k<4&&(i.entree($.x,$.z)||i.passe($.x,$.z,.7));k++)$.x+=$.ux*3,$.z+=$.uz*3}ne.position.set($.x,i.h($.x,$.z),$.z),ne.rotation.y=Math.atan2(-Math.sign(1)*($.ux,0),1);let ie=i.rue($.x,$.z);ne.rotation.y=Math.atan2(ie.x-$.x,ie.z-$.z),ne.updateMatrixWorld(),ne.castShadow=I[Q][0]<50});let w=[];for(let[,ne]of n.cache())if(ne.q.fumee){let Q=Math.hypot(ne.q.x-W.x,ne.q.z-W.z);w.push([Q,ne.q.fumee])}w.sort((ne,Q)=>ne[0]-Q[0]);for(let ne=0;ne<O*X;ne++){let Q=w[ne/X|0];U.set(Q?Q[1]:[0,-999,0],ne*3)}te.attributes.position.needsUpdate=!0;for(let[ne,Q,$]of B)ne.visible=Math.hypot($.x-W.x,$.z-W.z)<Q*2}}}}var fv=`#include <common>
#include <shadowmap_pars_vertex>`,dv=`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`,Mh=(i,e,t,n={})=>new St({lights:!0,...n,uniforms:{...hn.clone($e.lights),...Ze,...i},vertexShader:fv+e,fragmentShader:dv+`
`+Lt+t}),bh=`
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
`,pv=(i,e)=>new St({transparent:!0,depthWrite:!1,blending:xi,uniforms:{...Ze,uPix:i,uLux:{value:Sr.map(t=>new ve(...t))},uClig:{value:0}},vertexShader:`attribute vec3 b;uniform vec3 uLux[7];uniform float uPix;varying vec3 vC;varying float vS;${Lt}
void main(){vec4 q=modelViewMatrix*vec4(position,1.);float d=max(-q.z,.2),s=uPix*.085*b.y/d,m=max(s,${e?"1.7":"2.1"});gl_Position=projectionMatrix*q;gl_PointSize=min(m,42.);int i=int(b.x+.5);vec3 c=uLux[i];float t=uTime*(.7+b.z)+b.z*40.;float cl=b.z>.86?.55+.45*sin(t*3.):1.;vS=s;float r=s/m;vC=c*cl*mix(.35,1.,uNuit)*mix(.55*uSoir+.10,1.,uNuit)*(1.6+7.*r*r)*mix(1.,.55,smoothstep(60.,260.,d))*(1.-smoothstep(240.,420.,d))*voile((modelMatrix*vec4(position,1.)).xyz-cameraPosition);}`,fragmentShader:`varying vec3 vC;varying float vS;${Lt}void main(){float r=length(gl_PointCoord-.5)*2.;float c=smoothstep(.42,.18,r),h=pow(max(1.-r,0.),2.2);if(r>1.)discard;vec3 k=vC*(h*.20+c)+vec3(1.,.9,.75)*dot(vC,vec3(.3))*c*.35;gl_FragColor=vec4(k*uAir.y*.30,1.);}`});function Sh(i,e,t){let{F:n,FS:s,GR:r}=i,o=ph(i),a=t.low?70:t.small?115:170,l=new Map,c=new sn,u={value:700};e.add(c);let d=Mh({Q:{value:t.Q}},`
attribute vec4 c;attribute vec4 k;varying vec2 v;varying vec3 vW,vN;varying vec4 vC;flat varying vec2 vK;varying float vY;
void main(){vec4 worldPosition=modelMatrix*vec4(position,1.);vW=worldPosition.xyz;vN=mat3(modelMatrix)*normal;v=uv;vC=c;vK=k.xy;vY=position.y;vec3 transformedNormal=normalMatrix*normal;
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,`
varying vec2 v;varying vec3 vW,vN;varying vec4 vC;flat varying vec2 vK;varying float vY;
${bh}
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
c=k*(lum(n,sh,ao)+nui(vW,n,vY)*ao);if(uNuit<.5)c+=k*vec3(.80,.86,.95)*(uSkyC+uSunC*.30*sh)*max(-n.y*.5+.5,0.)*.22*ao;/* la neige \xE9claire par dessous */gl_FragColor=vec4(tone(air(c,r)),1.);}`),h=pv(u,t.small),v=C=>{let{T:V,bulbes:L}=xh(i,C),z=new yt;z.setAttribute("position",new Qe(new Float32Array(V.p),3)),z.setAttribute("normal",new Qe(new Int8Array(V.n.map(Math.round)),4,!0)),z.setAttribute("uv",new Qe(new Float32Array(V.u),2)),z.setAttribute("c",new Qe(new Uint8Array(V.c.map(Math.round)),4,!0)),z.setAttribute("k",new Qe(new Uint8Array(V.m.map(Math.round)),4)),z.setIndex(V.p.length/3>65535?new Qe(new Uint32Array(V.i),1):new Qe(new Uint16Array(V.i),1)),z.computeBoundingSphere();let B=new _t(z,d);B.position.set(C.x,C.y0,C.z),B.updateMatrixWorld(),B.matrixAutoUpdate=!1,B.receiveShadow=!0,c.add(B);let O=null;if(L.length){let X=L.length/6,te=new yt,U=new Float32Array(X*3),q=new Float32Array(X*3);for(let K=0;K<X;K++)U.set(L.subarray(K*6,K*6+3),K*3),q.set([L[K*6+3],L[K*6+4],C.clig?L[K*6+5]:Math.min(L[K*6+5],.85)],K*3);te.setAttribute("position",new Qe(U,3)),te.setAttribute("b",new Qe(q,3)),te.computeBoundingSphere(),te.boundingSphere.radius+=1,O=new Nn(te,h),O.position.copy(B.position),O.updateMatrixWorld(),O.matrixAutoUpdate=!1,O.renderOrder=7,c.add(O)}return{M:B,L:O,q:C,tri:V.i.length/3}},E=[],T=[],y=[],f=(C,V,...L)=>{let z=E.length/3;for(let B of L)E.push(...B),T.push(...C,V);for(let B=1;B<L.length-1;B++)y.push(z,z+B,z+B+1)};f([0,0,1],0,[-1,0,1],[1,0,1],[1,1,1],[-1,1,1]),f([0,0,-1],0,[1,0,-1],[-1,0,-1],[-1,1,-1],[1,1,-1]),f([1,0,0],0,[1,0,1],[1,0,-1],[1,1,-1],[1,2,0],[1,1,1]),f([-1,0,0],0,[-1,0,-1],[-1,0,1],[-1,1,1],[-1,2,0],[-1,1,-1]),f([0,1,1],1,[-1,1,1],[1,1,1],[1,2,0],[-1,2,0]),f([0,1,-1],1,[1,1,-1],[-1,1,-1],[-1,2,0],[1,2,0]),f([1,1,0],1,[1,1,1],[1,1,-1],[1,2,0]),f([-1,1,0],1,[-1,1,-1],[-1,1,1],[-1,2,0]);let A=new yt;A.setAttribute("position",new Qe(new Float32Array(E),3)),A.setAttribute("nm",new Qe(new Float32Array(T),4)),A.setIndex(y);let M=Mh({Q:{value:t.Q},uLux:{value:Sr.map(C=>new ve(...C))}},`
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
${bh}
void main(){vec3 r=vW-cameraPosition;float d=length(r);vec3 n=normalize(vN),ng=n,e=r/d,k,li=vec3(0.);float id=vT.w,sh=getShadowMask()*om(vW),fine=1.-smoothstep(40.,130.,d),z=0.,ao=1.,gl=0.;bool plat=vD.z>.5;float x=vF.x+vF.w,y=vF.y,W=vF.w*2.;
if(vF.z>.5){float s=texture2D(Q,vW.xz/7.).r+texture2D(Q,vW.xz/1.9).r*.3;k=mix(pow(vT.rgb,vec3(2.2)),vec3(.80,.86,.95)*(.9+.12*s),smoothstep(.38,.46,s+n.y*.12));}
else{int m=int(vD.y+.5);k=pow(vM.rgb,vec3(2.2))*paroi(m,vec2(vF.x,y),fine,z);float tall=smoothstep(13.,20.,vD.x),st=plat?mix(3.3,3.6,tall):2.78,nx=max(1.,floor(W/(plat?mix(3.2,2.3,tall):3.4))),fx=fract(x/W*nx),cx=W/nx,ry=y/st,fy=fract(ry),fl=floor(ry),ix=floor(x/W*nx),hw=plat?mix(.80,cx*.44,tall):.62,hh=plat?mix(.85,1.15,tall):.68;if(plat&&id>.7){hw=cx*.5-.06;hh=.95;}
vec2 q=vec2((fx-.5)*cx,(fy-.52)*st);float has=step(-.5,fl)*step((fl+.86)*st,vD.x+.3)*(plat?1.:step(.22,h2(vec2(ix+id*17.,fl+.3)))),s=max(abs(q.x)-hw,abs(q.y)-hh),aa=max(fwidth(s),.004),win=(1.-smoothstep(-aa,aa,s))*has,fr=(1.-smoothstep(-aa,aa,s-.10))*has*(1.-win);k=mix(k,vec3(.70,.69,.66),fr*(plat?.35:1.));float cro=plat?1.:smoothstep(.03-aa,.03+aa,min(abs(q.x),abs(q.y)));k=mix(k,mix(vec3(.70),vec3(.03,.04,.05),cro),win);gl=win*cro;
float h=h2(vec2(ix*3.1+id*70.,fl*5.3+1.)),on=step(plat?.52:.42,h);vec3 tc=mix(vec3(1.,.62,.28),vec3(1.,.86,.66),plat?h1(h*9.):.15);li=gl*on*tc*(.35+.9*h1(h*31.))*mix(.75*uSoir,plat?.26:.32,uNuit);ao=mix(.6,1.,smoothstep(-.2,1.6,y))*mix(1.,.72,smoothstep(.7,0.,vD.x-y)*(plat?0.:1.)*step(y,vD.x));if(y<-.05)k=vec3(.38,.36,.33);
if(!plat&&vM.w>=0.){/* guirlande sous le toit */float g=vT.w*8.;float no=step(.16,fract(g));vec2 u=vec2(fract(vF.x/.42)-.5,(y-vD.x+.02)/.42);float b=smoothstep(.40,.10,length(u));float lo=smoothstep(35.,140.,d);b=mix(b,(1.-smoothstep(.0,.5,abs(u.y)))*.32,lo);int sc=int(fract(g*3.7)*5.);float i=floor(vF.x/.42);vec3 lc=sc==0||sc==1?uLux[0]:sc==2?uLux[1+int(mod(i,4.))]:sc==3?(mod(i,2.)<.5?uLux[1]:uLux[5]):(mod(i,2.)<.5?uLux[3]:uLux[5]);li+=lc*b*no*mix(.5*uSoir,.9,uNuit);}
ng=n;n=bosse(n,vW,z);}
vec3 c=k*(lum(n,sh,ao)+nui(vW,n,vY));if(gl>.01){vec3 f=reflect(e,ng);float fr=.08+.75*pow(1.-max(dot(-e,ng),0.),4.);vec3 s=mix(uHor,uZen,smoothstep(0.,.6,f.y))*(f.y<-.02?.35:1.);c=mix(c,s,gl*fr)+uSunC*pow(max(dot(f,uSun),0.),260.)*gl*3.*sh;}
/* haut des tours : corniche \xE9clair\xE9e */if(plat&&uNuit>.5&&vD.x>45.&&vF.z<.5)c+=mix(vec3(1.,.8,.5),vec3(.5,.7,1.),step(.6,id))*.30*smoothstep(vD.x-4.,vD.x-.5,y);
gl_FragColor=vec4(tone(air(c+li,r)),1.);}`),_=512,F=new Map,P=new Map,N={3:[[176,150,126],[150,96,78],[206,198,184]],4:[[190,180,164],[142,92,74],[168,172,174],[120,126,132]],5:[[176,160,138],[150,98,80]]};for(let C=0;C<r.length;C++){let V=r[C].i*s,L=Math.floor((n[V]+i.WX/2)/_)*100+Math.floor((n[V+1]+i.WZ/2)/_),z=F.get(L);z||F.set(L,z=[]),z.push(C)}let m=[];for(let C of F.values()){let V=0,L=0;for(let z of C)V+=n[r[z].i*s],L+=n[r[z].i*s+1];V=Math.round(V/C.length),L=Math.round(L/C.length),m.push({l:C,x:V,z:L,r:Math.max(...C.map(z=>Math.hypot(n[r[z].i*s]-V,n[r[z].i*s+1]-L)))+30,M:null})}let g=C=>{let V=[],L=[],z=[],B=[],O=[],X=1e9,te=-1e9;for(let q of C.l){let K=r[q],se=K.i*s,re=n[se+7],W=i.socle(q),ee=V.length/4;if(re<3){let oe=o.leger(q);for(let x of oe.V)i.ote.has(x.b)||(V.push(x.x-C.x,x.z-C.z,x.hl,x.hw),L.push(x.a,x.y1,W-K.mn+.5,x.rise),z.push(x.rv,x.hip||0,W,0),B.push(...oe.S.c,oe.S.m),O.push(...oe.S.toit,et(q,4,4)*255),te=Math.max(te,W+x.y1+x.rise))}else for(let oe=K.i;oe<K.i+K.n;oe++){let x=oe*s;if(i.ote.has(x))continue;let G=Math.max(n[x+5],3),I=N[re],w=et(q,5,5),ne=re===5||re===3&&G<9,Q=Math.max(n[x+2],n[x+3])/2,$=Math.min(n[x+2],n[x+3])/2;V.push(n[x]-C.x,n[x+1]-C.z,Q,$),L.push(n[x+4]+(n[x+2]>=n[x+3]?0:Math.PI/2),G,W-K.mn+.6,ne?Math.min($*(re===5?1:.5),7):.02),z.push(0,0,W,ne?0:1),B.push(...I[w*I.length|0],G>20?4:w<.5?2:4),O.push(96,94,92,et(q,4,4)*255),te=Math.max(te,W+G+7)}X=Math.min(X,K.mn-1),P.set(q,[C,ee,V.length/4-ee])}let U=new Wn;U.index=A.index,U.setAttribute("position",A.attributes.position),U.setAttribute("nm",A.attributes.nm),C.A=new Float32Array(V),C.A0=C.A.slice(),C.at=new Xt(C.A,4),U.setAttribute("a",C.at),U.setAttribute("b",new Xt(new Float32Array(L),4)),U.setAttribute("e",new Xt(new Float32Array(z),4)),U.setAttribute("mu",new Xt(new Uint8Array(B),4,!0)),U.setAttribute("to",new Xt(new Uint8Array(O),4,!0)),U.instanceCount=V.length/4,U.boundingSphere=new cn(new ve(0,(X+te)/2,0),Math.hypot(C.r+30,(te-X)/2)),C.M=new _t(U,M),C.M.position.set(C.x,0,C.z),C.M.updateMatrixWorld(),C.M.matrixAutoUpdate=!1,C.M.receiveShadow=!0,e.add(C.M);for(let q of C.l)l.get(q)&&p(q,!0)},p=(C,V)=>{let L=P.get(C);if(!L)return;let[z,B,O]=L;for(let X=B;X<B+O;X++)z.A[X*4+3]=V?0:z.A0[X*4+3];z.at.needsUpdate=!0},b=null,R=[],j=0;return{m:d,ml:M,pm:h,px:u,P:o,R:a,get n(){return j},cache:()=>l,decor(C,V,L){for(let z of l.values())for(let[B,O]of z.q&&z.q.deco||[])if(Math.hypot(B-C,O-V)<L)return!0;return!1},get nb(){return l.size},get tri(){let C=0;for(let V of l.values())C+=V.tri;return C},tout(){for(let C of m)C.M||g(C)},maj(C,V,L,z,B=1){let O=performance.now(),X=a*B,te=0;if(!b||V||Math.hypot(b.x-C.x,b.z-C.z)>6){b={x:C.x,z:C.z},R=[];let U=new Set;i.autour(C.x,C.z,X,q=>{let K=i.GI[q/s],se=r[K];if(U.has(K)||n[se.i*s+7]>2)return;U.add(K);let re=Math.hypot(n[se.i*s]-C.x,n[se.i*s+1]-C.z);re<X&&R.push([re,K])}),R.sort((q,K)=>q[0]-K[0]);for(let[q,K]of l)Math.hypot(K.q.x-C.x,K.q.z-C.z)>X+25&&(c.remove(K.M),K.M.geometry.dispose(),K.L&&(c.remove(K.L),K.L.geometry.dispose()),l.delete(q),p(q,!1),j++)}for(let[U,q]of R)if(!l.has(q)){if(!V&&performance.now()-O>z){te++;continue}if(i.ote.has(r[q].i*s))continue;let K=o.plan(q);if(!K.S)continue;l.set(q,v(K)),p(q,!0),j++}for(let U of l.values()){let q=Math.hypot(U.q.x-C.x,U.q.z-C.z);U.M.castShadow=q<62,U.L&&(U.L.visible=Ze.uNuit.value>0||q<90)}for(let U of m){let q=Math.hypot(U.x-C.x,U.z-C.z)-U.r;q<L&&!U.M&&(V||performance.now()-O<z*2?g(U):te++),U.M&&(U.M.visible=q<L,U.M.castShadow=q<60)}return te}}}var wh={vs:`#include <common>
#include <shadowmap_pars_vertex>`,fs:`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`},Eh=(i,e,t,n)=>new St({lights:!0,...i,uniforms:{...hn.clone($e.lights),...Ze,...e},vertexShader:wh.vs+t,fragmentShader:wh.fs+`
`+Lt+n});function Th(i,e,t){let n=Eh({side:2,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4},{Q:{value:t.Q}},`
attribute float f;varying float vF;varying vec2 v;varying vec3 vW;void main(){v=uv;vF=f;vec4 worldPosition=modelMatrix*vec4(position,1.);vW=worldPosition.xyz;vec3 transformedNormal=normalMatrix*vec3(0.,1.,0.);
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,`
varying float vF;varying vec2 v;varying vec3 vW;uniform sampler2D Q;void main(){vec3 r=vW-cameraPosition,e=normalize(r);float t=uTime;vec2 p=vec2(v.x*.55,v.y*.28);vec4 a=texture2D(Q,p*.35+vec2(0.,t*.16)),b=texture2D(Q,p*.9+vec2(.3,t*.31));vec3 n=normalize(vec3((a.b-.5)*.8+(b.b-.5)*.6,1.,(a.a-.5)*.8+(b.a-.5)*.6));float ed=1.-abs(v.x),sh=getShadowMask()*om(vW),foam=smoothstep(.72,.95,b.g*.55+a.r*.5+(1.-ed)*.12);
vec3 f=reflect(e,n);float fr=.03+.55*pow(1.-max(dot(-e,n),0.),4.);vec4 g=texture2D(Q,vW.xz/1.7);vec3 k=mix(vec3(.040,.050,.036),vec3(.105,.100,.070),g.g*(1.-ed*.6))*(lum(n,sh,.9)+nui(vW,n,0.));k=mix(k,mix(uHor,uZen,.6)*.55,fr)+uSunC*pow(max(dot(f,uSun),0.),160.)*1.6*sh;k=mix(k,vec3(.8)*lum(n,sh,1.),foam*.75);k=mix(k,vec3(.75,.82,.92)*(lum(vec3(0.,1.,0.),sh,1.)+nui(vW,vec3(0.,1.,0.),0.)),smoothstep(.45,.05,ed+a.r*.3-.15));
gl_FragColor=vec4(tone(air(k,r)),smoothstep(0.,.30,ed+(g.r-.5)*.5)*.95*vF);}`),s=new Map,r=256;for(let l of i.ruisseaux){let c=0;for(let u=1;u<l.length;u++){let[d,h]=l[u-1],[v,E]=l[u],T=Math.hypot(v-d,E-h);if(T<.5)continue;let y=Math.ceil(T/2.5);for(let f=0;f<y;f++){let A=Ee(d,v,f/y),M=Ee(h,E,f/y),_=Math.floor(A/r)*1e3+Math.floor(M/r),F=s.get(_);F||s.set(_,F=[]),F.push([A,M,Ee(d,v,(f+1)/y),Ee(h,E,(f+1)/y),c,c+T/y]),c+=T/y}}}let o=new Map,a=1;return{m:n,proche(l,c){let u=99,d=Math.floor(l/r),h=Math.floor(c/r);for(let v=d-1;v<=d+1;v++)for(let E=h-1;E<=h+1;E++)for(let T of s.get(v*1e3+E)||[])u=Math.min(u,Math.hypot(T[0]-l,T[1]-c));return u},maj(l){let c=Math.floor(l.x/r),u=Math.floor(l.z/r);for(let d of o.values())d.visible=!1;for(let d=c-a;d<=c+a;d++)for(let h=u-a;h<=u+a;h++){let v=d*1e3+h,E=s.get(v);if(!E)continue;let T=o.get(v);if(!T){let y=[],f=[],A=[],M=[];for(let[F,P,N,m,g,p]of E){let b=N-F,R=m-P,j=Math.hypot(b,R),C=-R/j,V=b/j,L=y.length/3;for(let[z,B,O]of[[F,P,g],[N,m,p]]){let X=.75+.4*et(Math.round(O),3,3),te=i.lisse(z,B)-.36,U=i.proche(z,B,9),q=U.k<0?1:ct(i.HALF[U.k]+.2,i.HALF[U.k]+2.4,U.d);for(let K of[-1,1])y.push(z+C*K*X,te,B+V*K*X),f.push(K,O),M.push(q)}A.push(L,L+1,L+2,L+2,L+1,L+3)}let _=new yt;_.setAttribute("position",new Qe(new Float32Array(y),3)),_.setAttribute("uv",new Qe(new Float32Array(f),2)),_.setAttribute("f",new Qe(new Float32Array(M),1)),_.setIndex(A),_.computeBoundingSphere(),T=new _t(_,n),T.receiveShadow=!0,T.renderOrder=2,e.add(T),o.set(v,T)}T.visible=!0}}}}function Ah(i,e,t){let n={b:.93,t:.6,r:.325,x:[1.42,-1.36],S:[[2.29,.6,.6],[2.27,.72,.74],[2.16,.8,.84],[1.9,.86,.885],[1.5,.91,.905],[1.08,.955,.915],[.74,1.16,.915],[.36,1.37,.915],[0,1.445,.915],[-.45,1.46,.915],[-.95,1.42,.915],[-1.38,1.28,.915],[-1.72,1.09,.91],[-1.98,1.03,.895],[-2.2,.98,.85],[-2.29,.82,.78],[-2.31,.6,.66]]},s={b:1.06,t:.66,r:.37,x:[1.42,-1.4],S:[[2.3,.66,.64],[2.29,.84,.78],[2.2,.97,.87],[1.95,1.03,.92],[1.5,1.07,.945],[1.05,1.1,.95],[.74,1.3,.95],[.36,1.55,.95],[0,1.67,.95],[-.6,1.71,.95],[-1.3,1.69,.95],[-1.8,1.62,.94],[-2.02,1.46,.93],[-2.16,1.18,.91],[-2.24,1.02,.88],[-2.3,.84,.82],[-2.31,.64,.72]]},r=v=>{let{b:E,t:T,S:y}=v,f=[],A=[],M=[],_=[],F=5,P=Math.max(...y.map(V=>V[1])),N=([V,L,z])=>{let B=Ge((L-E-.02)/(P-E),0,1),O=Math.min(L-.03,E),X=Ee(z*.9,T,B),te=[[.27,z*.86],[.31,z*.955],[.46,z*.99],[Math.min(O,.7),z],[O-.02,z*.985],[O,z*.955]];B>.02?te.push([Ee(O,L,.5),Ee(z*.955,X,.52)],[L-.075*B-.012,X+.012]):te.push([O+.008,z*.9],[L-.012,z*.8]);for(let U=1;U<=F;U++){let q=U/F*Math.PI/2;te.push([L-.075*B-.012+Math.sin(q)*(.075*B+.024*(1-B)+.012),(B>.02?X+.012:z*.8)*(U===F?0:1-Math.sin(q*.98)**3*.62*(B>.02,1))])}return te.map(([U,q])=>[V,U,q])},m=y.map(N),g=m[0].length,p=(V,L)=>V.map(z=>[z[0]+L,Ee(z[1],.55,.04),0]),b=[p(m[0],.015),...m,p(m[m.length-1],-.015)];for(let V of[1,-1]){let L=f.length/3;for(let z of b)for(let B of z)f.push(B[0],B[1],B[2]*V);for(let z=0;z<b.length-1;z++)for(let B=0;B<g-1;B++){let O=L+z*g+B,X=O+g;V>0?M.push(O,O+1,X,X,O+1,X+1):M.push(O,X,O+1,X,X+1,O+1)}}let R=new yt;R.setAttribute("position",new Qe(new Float32Array(f),3)),R.setIndex(M),R.computeVertexNormals();let j=R.attributes.normal.array;for(let V=0;V<f.length/3;V++)_.push(j[V*3],j[V*3+1],V%g===g-1?0:j[V*3+2],0);for(let V of[1,-1]){for(let z of v.x)for(let[X,te,U,q]of[[1,1,.83-.16,.93-.03],[1,.9,.93-.03,.93],[.9,.72,.93,.93-.005],[.72,0,.93-.012,.93-.045]]){let K=f.length/3;for(let se=0;se<=22;se++){let re=se/22*6.2832,W=Math.cos(re),ee=Math.sin(re),oe=Math.abs(X-te)<.01;for(let[x,G]of[[X,U],[te,q]])f.push(z+W*v.r*x,v.r+ee*v.r*x,G*V),_.push(oe?W:0,oe?ee:0,oe?0:V,1);if(se){let x=K+se*2;V>0?M.push(x-2,x,x-1,x-1,x,x+1):M.push(x-2,x-1,x,x-1,x+1,x)}}}((z,B,O,X,te,U)=>{let q=f.length/3,K=new vi(1,10,7),se=K.attributes.position;for(let re=0;re<se.count;re++)f.push(z+se.getX(re)*X,B+se.getY(re)*te,O*V+se.getZ(re)*U),_.push(se.getX(re),se.getY(re),se.getZ(re),2);for(let re of K.index.array)M.push(q+re)})(.7,E+.09,v.S[6][2]+.1,.07,.075,.1)}let C=new yt;return C.setAttribute("position",new Qe(new Float32Array(f),3)),C.setAttribute("nm",new Qe(new Float32Array(_),4)),C.setIndex(M),C},o=t.low?24:60,a=[[.52,.53,.54],[.028,.028,.032],[.7,.7,.69],[.12,.13,.145],[.25,.018,.018],[.03,.065,.17],[.28,.28,.28],[.085,.11,.085],[.34,.3,.24]],l=[n,s].map((v,E)=>{let T=Eh({side:2},{Q:{value:t.Q},uV:{value:new Pt(v.b,Math.max(...v.S.map(f=>f[1])),v.r,E)}},`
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
vec3 nn=normalize(n+vec3(texture2D(Q,vW.xz*.8).b-.5,0.,texture2D(Q,vW.xz*.8).a-.5)*.7);c=mix(c,vec3(.80,.86,.95)*(lum(nn,sh,1.)+nui(vW,nn,1.)),ne);gl_FragColor=vec4(tone(air(c,r)),1.);}`.replace("nm_x(0.)","n.y")),y=new Fi(r(v),T,o);return y.instanceColor=new Xt(new Float32Array(o*3),3),y.castShadow=y.receiveShadow=!0,y.frustumCulled=!1,y.count=0,e.add(y),y}),c=new Wt,u=null,d=i.lines.filter(v=>v.k===2),h=170;return{L:l,maj(v,E){if(u&&!E&&Math.hypot(u.x-v.x,u.z-v.z)<25)return;u={x:v.x,z:v.z};let T=Math.round(v.x/64)*64,y=Math.round(v.z/64)*64,f=[0,0];for(let M of l)M.position.set(T,0,y),M.updateMatrixWorld();let A=(M,_,F,P,N)=>{let m=N*71%1<.62?1:0;if(f[m]>=o)return;let g=i.h(M-F*1.4,_-P*1.4),p=i.h(M+F*1.4,_+P*1.4);c.position.set(M-T,(g+p)/2+.01,_-y),c.rotation.order="YXZ",c.rotation.set(0,-Math.atan2(P,F),Math.atan2(p-g,2.8)),c.scale.set(.98+N*53%1*.07,.97+N*31%1*.07,1),c.updateMatrix(),l[m].setMatrixAt(f[m],c.matrix),l[m].instanceColor.setXYZ(f[m]++,...a[(N*997|0)%a.length])};for(let[M,_,F,P,N]of i.allees){if(N<3||Math.hypot(M-v.x,_-v.z)>h)continue;let m=Math.hypot(F-M,P-_),g=et(Math.round(M*5),Math.round(_*5),62);if(g>.46||m<9.5)continue;let p=(F-M)/m,b=(P-_)/m,R=N>5?(g*40%1<.5?1:-1)*1.28:0,j=3.5+g*90%1*.8,C=M+p*j-b*R,V=_+b*j+p*R;if(i.passe(C,V,3)||i.dedans(C,V,.95))continue;let L=g*17%1<.6?-1:1;A(C,V,p*L,b*L,g)}d.forEach(M=>{for(let _=1;_<M.p.length;_++){let[F,P]=M.p[_-1],[N,m]=M.p[_],g=Math.hypot(N-F,m-P);if(Math.min(F,N)<v.x+h&&Math.max(F,N)>v.x-h&&Math.min(P,m)<v.z+h&&Math.max(P,m)>v.z-h)for(let p=8;p<g-8;p+=7)for(let b of[-1,1]){let R=Ee(F,N,p/g),j=Ee(P,m,p/g),C=et(Math.round(R*3),Math.round(j*3),b+60);if(C>.055||Math.hypot(R-v.x,j-v.z)>h||i.ville(R,j)<.35)continue;let V=(N-F)/g,L=(m-P)/g,z=R-L*b*3.35,B=j+V*b*3.35;if(i.passe(z,B,2.6)||i.passe(z+V*1.7,B+L*1.7,2.4)||i.passe(z-V*1.7,B-L*1.7,2.4)||i.dedans(z,B,1)||i.entree(z,B)||i.entree(z+V*2.4,B+L*2.4)||i.entree(z-V*2.4,B-L*2.4))continue;let O=i.proche(z,B,5,(X,te)=>te<0&&X>=2);O.k===3&&O.d<7||A(z,B,V*b,L*b,C*17%1)}}}),l.forEach((M,_)=>{M.count=f[_],M.instanceMatrix.needsUpdate=M.instanceColor.needsUpdate=!0})}}}function Ch(){let e=new Float32Array(65536),t=new Float32Array(256*256),n=new Uint8Array(256*256*4);for(let o=0,a=8,l=.5;o<5;o++,a*=2,l*=.55)for(let c=0,u=0;c<256;c++){let d=c*a/256,h=d|0,v=d-h,E=v*v*(3-2*v);for(let T=0;T<256;T++,u++){let y=T*a/256,f=y|0,A=y-f,M=A*A*(3-2*A),_=(F,P)=>et(F%a,P%a,o);e[u]+=l*((_(f,h)*(1-M)+_(f+1,h)*M)*(1-E)+(_(f,h+1)*(1-M)+_(f+1,h+1)*M)*E)}}for(let[o,a,l]of[[15,12,1],[37,20,.75]])for(let c=0,u=0;c<256;c++)for(let d=0;d<256;d++,u++){let h=d*o/256,v=c*o/256,E=h|0,T=v|0,y=0;for(let f=-1;f<2;f++)for(let A=-1;A<2;A++){let M=(E+A+o)%o,_=(T+f+o)%o,F=et(M,_,a+2);F<.38||(y=Math.max(y,1-Math.hypot(E+A+et(M,_,a)-h,T+f+et(M,_,a+1)-v)/(.35+.75*F)-(e[u]-.56)*.9))}t[u]=Math.max(t[u],Ge(y*1.35*l,0,1))}for(let o=0;o<256*256;o++)t[o]=Ge(t[o]*.72+(e[o]-.56)*1.3+.22,0,1);let s=(o,a)=>{let l=(a+256)%256*256+(o+256)%256;return e[l]*1.7+t[l]*.55};for(let o=0,a=0;o<256;o++)for(let l=0;l<256;l++,a++)n.set([Ge((e[a]-.56)*1.7+.5,0,1)*255,t[a]*255,Ge(.5+(s(l-1,o)-s(l+1,o))*1.6,0,1)*255,Ge(.5+(s(l,o-1)-s(l,o+1))*1.6,0,1)*255],a*4);let r=new En(n,256,256);return r.wrapS=r.wrapT=fi,r.minFilter=rn,r.magFilter=Ht,r.generateMipmaps=!0,r.needsUpdate=!0,r}function Rh(i,e){let n=[[136,0],[1100,0]].map(([o])=>{let a=document.createElement("canvas");a.width=a.height=1024;let l=new $i(a);return l.flipY=!1,l.generateMipmaps=!0,l.minFilter=rn,l.anisotropy=e.low?2:6,l.colorSpace=on,{s:o,k:a,g:a.getContext("2d",{alpha:!1}),t:l,u:{value:new ve(1e9,0,1/o)}}}),s=i.lines.map(o=>{let a=[1e9,1e9,-1e9,-1e9];for(let[c,u]of o.p)a[0]=Math.min(a[0],c),a[1]=Math.min(a[1],u),a[2]=Math.max(a[2],c),a[3]=Math.max(a[3],u);let l=o.k<2?o.p.map(([c,u],d)=>{if(!d)return!1;let[h,v]=o.p[d-1];return i.proche((c+h)/2,(u+v)/2,3.2,(E,T)=>T>=0).k>=0}):null;return{...o,b:a,hide:l}}),r=(o,a,l)=>{let{g:c,s:u}=o,d=1024/u;u<500&&e.plans&&e.plans.zone(a-u/2,l-u/2,a+u/2,l+u/2),a=Math.round(a*d)/d,l=Math.round(l*d)/d;let h=a-u/2,v=l-u/2,E=A=>Math.max(A*d,1.1),T=(A,M,_,F=1)=>{c.strokeStyle=_,c.globalAlpha=F,c.lineWidth=E(M),c.beginPath();for(let P of s)!A.includes(P.k)||P.b[0]>h+u+9||P.b[2]<h-9||P.b[1]>v+u+9||P.b[3]<v-9||P.p.forEach(([N,m],g)=>g&&!(P.hide&&P.hide[g])?c.lineTo((N-h)*d,(m-v)*d):c.moveTo((N-h)*d,(m-v)*d));c.stroke()};c.globalCompositeOperation="source-over",c.globalAlpha=1,c.fillStyle="#000",c.fillRect(0,0,1024,1024),c.lineCap=c.lineJoin="round";let y=s.filter(A=>A.k>=2&&A.b[0]<h+u+9&&A.b[2]>h-9&&A.b[1]<v+u+9&&A.b[3]>v-9),f=(A,M,_,F)=>{c.strokeStyle=F,c.lineWidth=E(_),c.beginPath();for(let P of y)if(P.k===A){P.u=P.u||P.p.map(([N,m])=>i.ville(N,m)>.22?1:0);for(let N=1;N<P.p.length;N++)Math.max(P.u[N],P.u[N-1])===M&&(c.moveTo((P.p[N-1][0]-h)*d,(P.p[N-1][1]-v)*d),c.lineTo((P.p[N][0]-h)*d,(P.p[N][1]-v)*d))}c.stroke()};f(3,0,15.5,"#900"),f(2,0,7.6,"#900"),f(3,1,19,"#00f"),f(2,1,14.2,"#00f"),f(3,1,16.3,"#000"),f(2,1,11.5,"#000"),f(3,0,13.2,"#0f0"),f(2,0,6,"#0a0");for(let[A,M]of[[4.4,"#0f0"],[3.2,"#0a0"],[1.9,"#0f0"],[.8,"#0a0"]])f(2,0,A,M);c.strokeStyle="#00f",c.lineCap="butt";for(let[A,M,_,F,P]of i.allees)Math.max(A,_)<h||Math.min(A,_)>h+u||Math.max(M,F)<v||Math.min(M,F)>v+u||(c.lineWidth=E(P),c.beginPath(),c.moveTo((A-h)*d,(M-v)*d),c.lineTo((_-h)*d,(F-v)*d),c.stroke());c.lineCap="round",f(3,1,13.2,"#0f0"),f(2,1,8.4,"#0a0");for(let[A,M]of[[5.9,"#0c0"],[5.4,"#0f0"],[4.6,"#0c0"],[4.1,"#0a0"],[2.6,"#0c0"],[2.1,"#0f0"],[1.4,"#0c0"],[.9,"#0a0"]])f(2,1,A,M);c.globalCompositeOperation="lighten",T([0],2.6,"#f00",.35),T([0],1.5,"#f00",.7),T([0],.9,"#f00");for(let A of s)if(!(A.k!==1||A.b[0]>h+u+9||A.b[2]<h-9||A.b[1]>v+u+9||A.b[3]<v-9))for(let M=1;M<A.p.length;M++){if(A.hide[M])continue;let[_,F]=A.p[M-1],[P,N]=A.p[M];c.globalAlpha=1,c.strokeStyle=i.ville((_+P)/2,(F+N)/2)>.3?"#00f":"#f00",c.lineWidth=E(1.7),c.beginPath(),c.moveTo((_-h)*d,(F-v)*d),c.lineTo((P-h)*d,(N-v)*d),c.stroke()}for(let[A,M]of[[2.1,.3],[1.25,.7],[.75,1]]){c.globalAlpha=M;for(let[_,F]of[["#f00",0],["#00f",1]]){c.strokeStyle=_,c.lineWidth=E(F?1.8:A),c.beginPath();let P=!1;for(let N=0;N<i.N+i.boucle;N++){let m=N%i.N,g=i.px[m],p=i.pz[m],b=g>h-6&&g<h+u+6&&p>v-6&&p<v+u+6&&i.sol[m]<2&&(i.sol[m]===1&&i.ville(g,p)>.3?1:0)===F;b&&(P?c.lineTo((g-h)*d,(p-v)*d):c.moveTo((g-h)*d,(p-v)*d)),P=b}c.stroke()}}d>3&&(c.globalAlpha=.95,c.setLineDash([3*d,9*d]),T([3],.16,"#fff",.95),c.setLineDash([])),c.globalAlpha=1,o.t.needsUpdate=!0,o.u.value.set(a,l,1/u),o.x=a,o.z=l};return{L:n,maj(o,a,l,c){n.forEach((u,d)=>{let h=d?0:26,v=o+l*h,E=a+c*h;(u.x===void 0||Math.hypot(v-u.x,E-u.z)>u.s*(d?.16:.13))&&r(u,v,E)})}}}var mv=`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`,vv=`#include <common>
#include <shadowmap_pars_vertex>`;function Lh(i,e){return new St({lights:!0,side:Dn,uniforms:{...hn.clone($e.lights),...Ze,Q:{value:e.Q},Ph:{value:null},Dt:{value:null},Lc:{value:e.sols.c},Ln:{value:e.sols.n},C0:{value:e.E.L[0].t},C1:{value:e.E.L[1].t},k0:e.E.L[0].u,k1:e.E.L[1].u,uB:{value:new Pt(i.WX,i.WZ,e.merc,0)},uMoy:{value:e.sols.moy}},vertexShader:`${vv}
attribute float urb;varying vec3 vW,vN;varying vec2 vL;varying float vU;uniform vec4 uB;
void main(){vec3 transformed=position,objectNormal=normal;vec3 transformedNormal=normalMatrix*objectNormal;vec4 worldPosition=modelMatrix*vec4(transformed,1.);vW=worldPosition.xyz;vL=position.xz;vN=normal;vU=urb;gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);
#include <shadowmap_vertex>
}`,fragmentShader:`precision highp sampler2DArray;
${mv}
${Lt}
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
gl_FragColor=vec4(tone(air(c,rel)),1.);}`})}function Ph(i,e,t,n){let s=n.low?20:32,r=24,o=8,a=new sn,l=new Map,c=[];t.add(a);{let f=s+3,A=(M,_)=>(_+1)*f+M+1;for(let M=-1;M<=s;M++)for(let _=-1;_<=s;_++)c.push(A(_,M),A(_,M+1),A(_+1,M),A(_+1,M),A(_,M+1),A(_+1,M+1))}let u=new Qe(new Uint16Array(c),1),d=-Math.ceil(i.WX/2/3072)*3072,h=-Math.ceil(i.WZ/2/3072)*3072,v=(f,A,M)=>{let _=M/s,F=s+3,P=M<=96,N=new Float32Array(F*F*3),m=new Float32Array(F*F*3),g=new Float32Array(F*F),p=new Float32Array((F+2)*(F+2)),b=1e9,R=-1e9;for(let L=-2;L<=s+2;L++)for(let z=-2;z<=s+2;z++){let B=p[(L+2)*(F+2)+z+2]=M>400?i.vite(f+z*_,A+L*_):i.h(f+z*_,A+L*_,P);b=Math.min(b,B),R=Math.max(R,B)}let j=(L,z)=>p[(z+2)*(F+2)+L+2];for(let L=-1,z=0;L<=s+1;L++)for(let B=-1;B<=s+1;B++,z++){let O=Ge(B,0,s),X=Ge(L,0,s),te=B<0||L<0||B>s||L>s,U=j(O,X)-b-(te?_*.9+.3:0),q=j(O-1,X)-j(O+1,X),K=j(O,X-1)-j(O,X+1),se=Math.hypot(q,2*_,K);N.set([O*_,U,X*_],z*3),m.set([q/se,2*_/se,K/se],z*3),g[z]=M>800?0:i.ville(f+O*_,A+X*_)}let C=new yt;C.setAttribute("position",new Qe(N,3)),C.setAttribute("normal",new Qe(m,3)),C.setAttribute("urb",new Qe(g,1)),C.setIndex(u),C.boundingSphere=new cn(new ve(M/2,(R-b)/2,M/2),Math.hypot(M/2,(R-b)/2,M/2)+2);let V=new _t(C,e);return V.position.set(f,b,A),V.receiveShadow=!0,V.castShadow=!1,V.updateMatrixWorld(),V.matrixAutoUpdate=!1,V.visible=!1,a.add(V),{m:V,s:M,y:(b+R)/2,used:0}},E=0,T=0,y=(f,A,M,_,F)=>{let P=M+","+f+","+A,N=l.get(P);if(!N){if(!_&&performance.now()-F>n.budget)return T++,null;l.set(P,N=v(f,A,M))}return N.used=E,N};return{G:a,get todo(){return T},maj(f,A){E++,T=0;let M=performance.now(),_=[],F=n.low?1.5:1.9,P=(N,m,g)=>{if(N>i.WX/2||m>i.WZ/2||N+g<-i.WX/2||m+g<-i.WZ/2)return!0;let p=Math.max(N-f.x,0,f.x-N-g),b=Math.max(m-f.z,0,f.z-m-g),R=Math.hypot(p,b);if(g>r&&R<g*F){let C=g/2,V=[[N,m],[N+C,m],[N,m+C],[N+C,m+C]],L=_.length,z=!0;for(let[O,X]of V.sort((te,U)=>Math.hypot(te[0]+C/2-f.x,te[1]+C/2-f.z)-Math.hypot(U[0]+C/2-f.x,U[1]+C/2-f.z)))z=P(O,X,C)&&z;if(z)return!0;_.length=L;let B=y(N,m,g,!0,M);return _.push(B),!0}let j=y(N,m,g,A,M);return j?(_.push(j),!0):!1};for(let N=d;N<i.WX/2;N+=3072)for(let m=h;m<i.WZ/2;m+=3072)P(N,m,3072);for(let N of l.values())N.m.visible=!1;for(let N of _)N.m.visible=!0;if(l.size>900)for(let[N,m]of[...l].sort((g,p)=>g[1].used-p[1].used).slice(0,250))m.used<E-5&&(a.remove(m.m),m.m.geometry.dispose(),l.delete(N));return _.length}}}function Ih(i,e,t){let{xs:n,zs:s,us:r,vs:o,HF:a,keep:l}=i.far,c=n.length,u=c*s.length,d=new Float32Array(u*3),h=new Float32Array(u*2),v=[];for(let f=0,A=0;f<s.length;f++)for(let M=0;M<c;M++,A++)d.set([n[M],a[A],s[f]],A*3),h.set([r[M],o[f]],A*2);for(let f=0;f<s.length-1;f++)for(let A=0;A<c-1;A++)if(l(A,f)){let M=f*c+A;v.push(M,M+c,M+1,M+1,M+c,M+c+1)}let E=new yt;E.setAttribute("position",new Qe(d,3)),E.setAttribute("uv",new Qe(h,2)),E.setIndex(v),E.computeVertexNormals();let T=new St({side:Dn,uniforms:{...Ze,map:{value:null}},vertexShader:"varying vec2 v;varying vec3 w,n;void main(){v=uv;w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;varying vec3 w,n;uniform sampler2D map;${Lt}void main(){vec3 r=w-cameraPosition,k=texture2D(map,v,smoothstep(4000.,12000.,length(r))*1.4).rgb;gl_FragColor=vec4(tone(air(k*(lum(normalize(n),1.,1.)*.95+uNuit*vec3(1.,.60,.30)*.20*smoothstep(260.,60.,w.y)*smoothstep(15000.,3000.,abs(w.x+1200.))),r)),1.);}`}),y=new _t(E,T);return y.frustumCulled=!1,e.add(y),T}function Xc(){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;let e;try{e=new i}catch{return null}let t=e.createGain(),n=e.createDynamicsCompressor();t.gain.value=0,t.connect(n),n.connect(e.destination);let s=e.sampleRate,r=Math.random,o=(p,b,R=1)=>{let j=e.createBuffer(R,s*p|0,s);for(let C=0;C<R;C++)b(j.getChannelData(C),C);return j},a=o(3,p=>{for(let b=0;b<p.length;b++)p[b]=r()*2-1}),l=o(7,p=>{let b=0,R=0,j=0;for(let L=0;L<p.length;L++){let z=r()*2-1;b=.997*b+z*.03,R=.97*R+z*.1,j=.8*j+z*.2,p[L]=(b*2.4+R*.7+j*.25)*.6}let C=s*.4|0,V=p.length;for(let L=0;L<C;L++){let z=L/C;p[V-C+L]=p[V-C+L]*(1-z)+p[L]*z}},2),c=e.createConvolver();c.buffer=o(1.8,p=>{for(let b=0;b<p.length;b++){let R=b/p.length;p[b]=(r()*2-1)*Math.pow(1-R,3.5)*(b<s*.03?0:1)}},2);let u=e.createGain();u.gain.value=.22,c.connect(u),u.connect(t);let d=(p,b,R,j)=>{let C=e.createBufferSource(),V=e.createBiquadFilter(),L=e.createGain();C.buffer=p,C.loop=!0,C.loopEnd=p.duration-(p===l?.4:0),V.type=b,V.frequency.value=R,V.Q.value=j,L.gain.value=0;let z=e.createBiquadFilter();return z.type="highpass",z.frequency.value=95,C.connect(V),V.connect(z),z.connect(L),L.connect(t),C.start(0,r()*2),{f:V.frequency,g:L.gain,s:C}},h=d(l,"lowpass",420,.4),v=d(a,"bandpass",3800,.5),E=d(a,"bandpass",1500,.45),T=d(l,"bandpass",420,.6),y=d(l,"lowpass",150,.3),f=(p,b,R,j,C,V="sine",L=0)=>{let z=e.createOscillator(),B=e.createGain();z.type=V,z.frequency.setValueAtTime(b,p),z.frequency.exponentialRampToValueAtTime(Math.max(20,R),p+j),B.gain.setValueAtTime(0,p),B.gain.linearRampToValueAtTime(C,p+.004),B.gain.exponentialRampToValueAtTime(1e-4,p+j),z.connect(B);let O=B;if(L&&e.createStereoPanner){let X=e.createStereoPanner();X.pan.value=L,B.connect(X),O=X}return O.connect(t),z.start(p),z.stop(p+j+.02),O},A=(p,b,R,j,C,V,L=0,z="bandpass")=>{let B=e.createBufferSource(),O=e.createBiquadFilter(),X=e.createGain();B.buffer=a,O.type=z,O.frequency.value=b,O.Q.value=R,X.gain.setValueAtTime(0,p),X.gain.linearRampToValueAtTime(V,p+j),X.gain.exponentialRampToValueAtTime(1e-4,p+j+C),B.connect(O),O.connect(X);let te=X;if(e.createStereoPanner){let U=e.createStereoPanner();U.pan.value=L,X.connect(U),te=U}te.connect(t),B.start(p,r()*2.5),B.stop(p+j+C+.02)},M=(p,b)=>{let R=e.currentTime+.01;A(R,b?1750:1050,.9,.1,b?.2:.3,.055*p),A(R,b?3600:2300,.8,.1,b?.16:.24,.02*p)},_=()=>{let p=e.currentTime+.05,b=r()*1.6-.8,R=.016+r()*.045,j=r()*3|0,C=[];if(j===0){let V=3300+r()*900;for(let L=0;L<2+(r()*3|0);L++)C.push(f(p+L*.28,V*(L?.82:1),V*(L?.8:.97),.22,R,"sine",b))}else if(j===1){let V=2600+r()*1200,L=7+(r()*9|0);for(let z=0;z<L;z++)C.push(f(p+z*.075,V*(1.25+.1*(z%2)),V,.055,R*.8,"triangle",b))}else for(let V=0;V<4+(r()*5|0);V++){let L=2100+r()*2300;C.push(f(p+V*(.13+r()*.03),L,L*(.7+r()*.7),.11,R,"sine",b))}for(let V of C)V.connect(c)},F=()=>{let p=e.currentTime+.05,b=r()*1.2-.6;f(p,2900,1750,.95,.02,"sawtooth",b).connect(c)},P=()=>{let p=e.currentTime+.05,b=r()*1.6-.8,R=.02+r()*.02,j=330+r()*50;for(let[C,V]of[[0,.22],[.42,.1],[.6,.1],[1.05,.3],[1.6,.34]])f(p+C,j,j*.94,V,R,"sine",b).connect(c)},N=!1,m=3,g=(p,b,R=.6)=>p.setTargetAtTime(b,e.currentTime,R);return{c:e,sortie:n,get on(){return N},actif(p){N=p,p&&e.resume(),g(t.gain,p?.9:0,.25),p||setTimeout(()=>{!N&&e.state==="running"&&e.suspend()},900)},respire(...p){N&&e.state==="running"&&M(...p)},bete(p,b,R){if(!N||e.state!=="running")return;let j=e.currentTime+.005;p==="pas"?(f(j,88,44,.1,.2*R,"sine",b),A(j,1300+r()*700,1.4,.004,.07,.09*R,b)):(A(j,1500,.8,.012,.2,.3*R,b),A(j+.02,3200,.9,.01,.12,.1*R,b),A(j+.62,1350,.8,.012,.17,.2*R,b))},fermer(){N=!1;try{e.close()}catch{}},maj(p,b){if(!N||e.state!=="running")return;let R=.5+.5*Math.sin(p.t*.37)*Math.sin(p.t*.13+1)+.12*Math.sin(p.t*1.3),j=Ge(.25+.6*p.vent*R+p.v/30,0,1);g(h.g,.01+.085*j*j*1.2),g(h.f,300+900*j);let C=p.neige||0;g(v.g,.001+.0035*C);let V=Ge(1-p.eau/60,0,1)**2;g(E.g,.03*V),g(T.g,.12*V),g(y.g,(.01+.11*p.ville)*(1-.6*C)),(m-=b)<0&&(m=(p.nuit?22:9)*(.4+r()*1.6)/(.35+p.arbres)*(1+3*C),p.nuit?P():r()<.08&&p.ville<.2?F():_())}}}var An=Math.PI,wr=Pn,$t=ve,Fn=new $t(1,0,0),wa=new $t(0,1,0),ti=new $t(0,0,1),gv=(i,e)=>((e-i+An)%(2*An)+2*An)%(2*An)-An,Dh=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=()=>t(new Error("texture")),n.src=i}),xv=`#include <common>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
attribute vec4 nm;attribute vec3 c;attribute vec2 t;varying vec3 vW,vN,vC;varying vec2 vU;varying float vM,vH;uniform float uSol;
void main(){
#include <skinbase_vertex>
mat4 S=bindMatrixInverse*(boneMatX*skinWeight.x+boneMatY*skinWeight.y+boneMatZ*skinWeight.z+boneMatW*skinWeight.w)*bindMatrix;vM=nm.w*127./16.;vec4 worldPosition=modelMatrix*S*vec4(position,1.);vN=normalize(mat3(modelMatrix)*mat3(S)*nm.xyz);vW=worldPosition.xyz;vH=vW.y-uSol;vC=pow(c,vec3(2.2));vU=t*32767./16383.;vec3 transformedNormal=normalize(mat3(viewMatrix)*vN);
#include <shadowmap_vertex>
gl_Position=projectionMatrix*viewMatrix*worldPosition;}`,yv=()=>`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec3 vW,vN,vC;varying vec2 vU;varying float vM,vH;uniform sampler2D Q,Co,Re;uniform vec3 uGaz;uniform float uFroid,uSue;${Lt}
vec3 bosse(vec3 n,float k){vec2 a=dFdx(vU),b=dFdy(vU);float h=texture2D(Re,vU).r;vec2 d=vec2(texture2D(Re,vU+a).r-h,texture2D(Re,vU+b).r-h)*.0064*k;vec3 x=dFdx(vW),y=dFdy(vW),r1=cross(y,n),r2=cross(n,x);float D=dot(x,r1);D*=gl_FrontFacing?1.:-1.;if(abs(D)<2e-8)return n;return normalize(abs(D)*n-sign(D)*(d.x*r1+d.y*r2));}
void main(){vec3 r=vW-cameraPosition;float d=length(r);vec3 e=r/d,n=normalize(vN),c;float sh=getShadowMask()*om(vW),pr=1.-smoothstep(7.,16.,d),v=max(dot(-e,n),0.),h=max(vH,0.);
if(vM<1.5){/* \xE9toffe, peau : la texture donne la couleur, le relief et les plis */vec3 a=texture2D(Co,vU).rgb;float ao=clamp(vC.g,.02,1.);if(pr>0.)n=bosse(n,pr);v=max(dot(-e,n),0.);
if(vM<.5){vec3 l=lum(n,sh,ao);c=a*(l+nui(vW,n,h))+sqrt(max(a,0.))*pow(1.-v,3.5)*(uSkyC*.20+uSunC*sh*.10*pow(max(dot(e,uSun),0.),2.))*ao;float g=pow(max(dot(reflect(e,n),uSun),0.),14.);c+=uSunC*g*.045*sh;}
else{/* peau : la lumi\xE8re la traverse un peu, le froid rosit, l'effort fait briller */float nl=dot(n,uSun);vec3 w=vec3(max((nl+.14)/1.14,0.),max((nl+.075)/1.075,0.),max((nl+.06)/1.06,0.)),s=vec3(sh);a*=mix(vec3(1.),vec3(1.05,.90,.88),uFroid);c=a*(uSunC*w*s+mix(uGndC,uSkyC,n.y*.5+.5)*mix(vec3(ao),vec3(sqrt(ao),ao,ao),.22)+nui(vW,n,h)*1.05);float f=pow(1.-v,4.);vec3 q=reflect(e,n);c+=mix(uHor,uZen,.5)*(.035+.30*f)*smoothstep(-.1,.7,q.y)*ao*.55+uSunC*sh*(pow(max(dot(q,uSun),0.),22.)*(.07+.20*uSue)+pow(max(dot(q,uSun),0.),90.)*.35*uSue);}}
else if(vM<2.5){/* cheveux : m\xE8ches effil\xE9es, reflet le long du poil */float s=fract(vU.x),m=vU.y;vec4 b=texture2D(Q,vec2(vU.x*.61,m*.045+vU.x*.13)),b2=texture2D(Q,vec2(vU.x*.23+.4,m*.09));float bo=min(s,1.-s)*2.;if(bo+(b.r-.5)*1.1*smoothstep(.1,1.,m)+(1.-m)*.75<.40+.55*m*m||(m>.55&&b.g+b2.r*.4<m*.62))discard;
vec3 x=dFdx(vW),y=dFdy(vW);float u1=dFdx(vU.x),u2=dFdy(vU.x);vec3 T=x*u2-y*u1;T=length(T)>1e-9?normalize(T):vec3(0.,1.,0.);if(dot(n,e)>0.)n=normalize(n-e*dot(n,e)*1.4);float br=.62+.55*b.r+.35*b2.g;vec3 a=max(vC,0.)*br*mix(.70,1.12,smoothstep(0.,.8,m));float tl=dot(T,uSun);float df=mix(sqrt(max(1.-tl*tl,0.)),1.,.2)*max((dot(n,uSun)+.35)/1.35,0.);vec3 H=normalize(uSun-e);float th=dot(T,H)+(b.b-.5)*.24,sp=pow(sqrt(max(1.-th*th,0.)),46.);c=a*(uSunC*df*sh+mix(uGndC,uSkyC,n.y*.5+.5)*(.70+.3*m)+nui(vW,n,h))+uSunC*sh*sp*mix(vec3(.10),sqrt(max(a,0.)),.65)*.22*smoothstep(-.1,.3,dot(n,uSun))+sqrt(max(a,0.))*pow(max(dot(e,uSun),0.),6.)*uSunC*sh*.20*smoothstep(.4,1.,m);c=mix(c,vec3(.82,.88,.96)*lum(n,sh,1.),smoothstep(.66,.95,n.y+(b2.b-.5)*1.1)*uMet.x*.55);}
else if(vM<3.5){/* \u0153il : iris tourn\xE9 vers ce qu'il regarde */vec2 p=vU-uGaz.xy;float q=length(p),an=atan(p.y,p.x);vec3 sc=vec3(.80,.76,.74)*(1.-.35*smoothstep(.3,.9,abs(vU.x))),ir=vC*(.55+1.3*smoothstep(.12,.40,q))*(.75+.5*texture2D(Q,vec2(an*.32,q*.2)).r);vec3 a=mix(ir,sc,smoothstep(.42,.47,q));a*=1.-.75*smoothstep(.36,.44,q)*(1.-smoothstep(.44,.49,q));a=mix(vec3(.010),a,smoothstep(.15,.18,q));float om_=smoothstep(.62,.18,vU.y)*.75+.25;vec3 f=reflect(e,n);c=a*(lum(n,sh,.75)+nui(vW,n,h))*om_+mix(uHor,uZen,.3)*.22*smoothstep(.15,.6,f.y)*om_+uSunC*pow(max(dot(f,uSun),0.),160.)*2.2*sh;}
else{float w=vM<4.5?.10:vM<5.5?.16:.55;vec3 a=vM<4.5?texture2D(Co,vU).rgb*vC:vC;vec3 f=reflect(e,n);c=a*(lum(n,sh,.85)+nui(vW,n,h))+mix(uHor,uZen,.4)*(w*.18+w*.7*pow(1.-v,4.))*smoothstep(-.1,.8,f.y)+uSunC*pow(max(dot(f,uSun),0.),mix(18.,70.,w))*w*.55*sh;}
if(uLampe.w>0.){vec3 z=vW-uEye;float q=length(z);z/=q;vec3 a=vM<1.5||vM>3.5&&vM<4.5?texture2D(Co,vU).rgb:vC;c+=a*vec3(1.,.94,.85)*uLampe.w*smoothstep(.80,.985,dot(z,uLampe.xyz))*(.3+.7*max(dot(n,-z),0.))*.45/(1.+q*q*.010);}
gl_FragColor=vec4(tone(air(c,r)),1.);}`;async function Oh(i,e,t,n){let s=i.os,r=s.length,o=Object.fromEntries(s.map((L,z)=>[L,z])),a=i.par,l=i.foulees,c=l.n,u={},d=hn.clone($e.lights),h={};for(let L in l.c){let z=Xn(l.c[L].q),B=new Int16Array(z.buffer),O=new Float32Array(B.length);for(let X=0;X<B.length;X++)O[X]=B[X]/32767;u[L]={...l.c[L],q:O}}u.sacchett=u.odile;let v=async L=>{let z=(await zi(Xn(L.d))).buffer,B=L.n,O=0,X=(K,se)=>{let re=new K(z,O,se);return O+=se*K.BYTES_PER_ELEMENT,re},te=X(Int16Array,B*3),U=new Float32Array(B*3);for(let K=0;K<B*3;K++)U[K]=te[K]/32767*L.e;let q=new yt;return q.setAttribute("position",new Qe(U,3)),q.setAttribute("t",new Qe(X(Int16Array,B*2),2,!0)),q.setIndex(new Qe(X(Uint16Array,L.t*3),1)),q.setAttribute("nm",new Qe(X(Int8Array,B*4),4,!0)),q.setAttribute("c",new Qe(X(Uint8Array,B*3),3,!0)),q.setAttribute("skinIndex",new Qe(X(Uint8Array,B*4),4)),q.setAttribute("skinWeight",new Qe(X(Uint8Array,B*4),4,!0)),q},E=(L,z)=>{let B=new Qt(L);return B.flipY=!1,B.colorSpace=z,B.generateMipmaps=!0,B.minFilter=rn,B.anisotropy=4,B.needsUpdate=!0,B};await Promise.all(["gaby","lucas","odile","sacchett"].map(async L=>{let z=i[L],[B,O,X,te]=await Promise.all([v(z.fin),v(z.loin),Dh(z.img),Dh(z.rel)]);h[L]={f:B,l:O,J:z.J,L:z.L,H:z.H,co:E(X,qt),re:E(te,on)}}));let T=new St({uniforms:{...Ze},vertexShader:"varying vec3 vW,vN,vC;attribute vec3 color;void main(){vC=color;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vW,vN,vC;${Lt}void main(){vec3 n=normalize(vN);vec3 c=vC.r>1.5?vec3(7.,6.6,5.8):vC*(lum(n,1.,.8)+nui(vW,n,1.6));gl_FragColor=vec4(tone(air(c,vW-cameraPosition)),1.);}`}),y=(L,z)=>{let B=L.attributes.position.count,O=new Float32Array(B*3);for(let X=0;X<B;X++)O.set(z,X*3);return L.setAttribute("color",new Qe(O,3)),L},f=new mi({colorWrite:!1,depthWrite:!1}),A=l.os.length,M=l.os.map(L=>o[L]),_=new wr,F=new wr,P=new wr,N=new $t,m=new $t,g=new $t,p=new $t,b=new $t,R=new $t,j=s.map((L,z)=>{let B=[z];for(let O=z+1;O<r;O++)B.includes(a[O])&&B.push(O);return B}),C=[];{let L=new Set;for(;C.length<r;)for(let z=0;z<r;z++)!L.has(z)&&(a[z]<0||L.has(a[z]))&&(C.push(z),L.add(z))}for(let L=0;L<r;L++)j[L]=C.filter(z=>{let B=z;for(;B>=0;){if(B===L)return!0;B=a[B]}return!1});class V{constructor(z){let B=h[z],O=B.J,X=this.B=s.map(()=>new Oi);this.n=z,this.J=O,this.H=B.H,this.k=B.H/1.75,X.forEach((x,G)=>{let I=a[G],w=I<0?[0,0,0]:O[I];x.position.set(O[G][0]-w[0],O[G][1]-w[1],O[G][2]-w[2]),I>=0&&X[I].add(x)}),this.u={...hn.clone(d),...Ze,Q:{value:n.Q},Co:{value:B.co},Re:{value:B.re},uGaz:{value:new $t},uFroid:{value:.5},uSue:{value:0},uSol:{value:0}};let te=this.mat=new St({lights:!0,side:2,uniforms:this.u,vertexShader:xv,fragmentShader:yv()});this.g=new sn,this.g.rotation.order="YXZ";let U=this.sk=new Zi(X);this.g.add(X[0]),this.g.updateMatrixWorld(!0),U.calculateInverses(),this.mf=new Di(B.f,te),this.ml=new Di(B.l,te);for(let x of[this.mf,this.ml])this.g.add(x),x.bind(U,new Ct),x.frustumCulled=!1,x.receiveShadow=!0;this.ml.castShadow=!0,this.mf.castShadow=!1,this.g.visible=!1,t.add(this.g),this.off=O.map((x,G)=>a[G]<0?new $t(...x):new $t(x[0]-O[a[G]][0],x[1]-O[a[G]][1],x[2]-O[a[G]][2])),this.R=s.map(()=>new wr),this.P=s.map(()=>new $t),this.C=s.map(()=>new wr);for(let x of"LR"){let G=(w,ne)=>new $t(O[o[ne+x]][0]-O[o[w+x]][0],O[o[ne+x]][1]-O[o[w+x]][1],O[o[ne+x]][2]-O[o[w+x]][2]).normalize(),I=(w,ne)=>this.C[o[w+x]].setFromUnitVectors(ne,new $t(...l.dirs[w+x]));I("ar",G("ar","fo")),I("fo",G("fo","ha")),this.C[o["ha"+x]].copy(this.C[o["fo"+x]]),I("th",G("th","sh")),I("sh",G("sh","ft"))}this.jambe=Math.hypot(...["x","y","z"].map(x=>this.off[o.shL][x]))+Math.hypot(...["x","y","z"].map(x=>this.off[o.ftL][x])),this.lb={};for(let x of"LR")for(let G of["sh","ft","fo","ha"])this.lb[G+x]=this.off[o[G+x]].length();this.pied=O[o.ftL][1]-.001,this.dos={},Object.assign(this,{x:0,y:0,z:0,cap:0,v:0,ph:Math.random(),pe:0,rl:0,yl:0,pl:0,w:{},geste:null,tg:0,parle:0,jaw:0,cligne:2,cl:0,ry:0,rp:0,regard:null,a1:0,a2:0,va:0,vb:0,sou:0,effort:.3,tb:Math.random()*9,repos:1,incl:0,epuise:0,uy:0,hy:null,pas:[0,0]}),this.dh={};for(let x in u){let G=9;for(let I=0;I<c;I++)this.cycle([[x,1]],[[x,1]],I/c),this.fk(this.J[0][1]+u[x].y[I]*this.jambe),G=Math.min(G,this.bas("L"),this.bas("R"));this.dh[x]=-G}let q=this.lampe=new sn,K=O[o.head],se=O[o.lids][1]+.058*this.k,re=K[2]+.012,W=new ur(1,.06,6,28);W.scale(1,1,2.2),W.rotateX(An/2+.1),W.scale(.088*this.k,.088*this.k,.108*this.k),W.translate(0,se-K[1],re-K[2]),q.add(new _t(y(W,[.05,.05,.06]),T));let ee=new qn(.044,.03,.026);ee.translate(0,se-K[1]-.01,re-K[2]+.122*this.k),q.add(new _t(y(ee,[.06,.06,.07]),T));let oe=new cr(.0125,14);oe.translate(0,se-K[1]-.01,re-K[2]+.122*this.k+.0135),q.add(new _t(y(oe,[2,2,2]),T)),q.visible=!1,X[o.head].add(q)}cycle(z,B,O){let X=O*c,te=Math.floor(X)%c,U=(te+1)%c,q=X-Math.floor(X);for(let K=0;K<A;K++){let se=K>=13||K===0?z:B,re=0,W=0,ee=0,oe=0;for(let[x,G]of se){if(G<.001)continue;let I=u[x].q,w=(K*c+te)*4,ne=(K*c+U)*4,Q=I[w]*I[ne]+I[w+1]*I[ne+1]+I[w+2]*I[ne+2]+I[w+3]*I[ne+3]<0?-1:1,$=I[w]*(1-q)+I[ne]*q*Q,ie=I[w+1]*(1-q)+I[ne+1]*q*Q,k=I[w+2]*(1-q)+I[ne+2]*q*Q,he=I[w+3]*(1-q)+I[ne+3]*q*Q;Q=re*$+W*ie+ee*k+oe*he<0?-G:G,re+=$*Q,W+=ie*Q,ee+=k*Q,oe+=he*Q}this.R[M[K]].set(re,W,ee,oe).normalize()}}fk(z,B=0,O=0){for(let X of C){let te=a[X];if(te<0){this.P[X].set(this.off[X].x+B,z,this.off[X].z+O);continue}_.multiplyQuaternions(this.R[te],this.C[te]),this.P[X].copy(this.off[X]).applyQuaternion(_).add(this.P[te])}}bas(z){let B=o["ft"+z],O=o["to"+z];return N.set(0,-this.pied,-.055*this.k).applyQuaternion(this.R[B]),m.set(0,-this.J[O][1],.055*this.k).applyQuaternion(this.R[O]),Math.min(this.P[B].y+N.y,this.P[O].y+m.y)}tourner(z,B){for(let O of j[o[z]])this.R[O].premultiply(B)}axe(z,B,O){this.tourner(z,P.setFromAxisAngle(B,O))}deux(z,B,O,X,te,U=1){let q=this.P[o[z]],K=this.P[o[B]],se=this.P[o[O]],re=this.lb[B],W=this.lb[O];N.copy(se).lerp(X,U).sub(q);let ee=N.length(),oe=(re+W)*.9995;ee>oe&&(N.multiplyScalar(oe/ee),ee=oe),ee<Math.abs(re-W)+.01&&(ee=Math.abs(re-W)+.01);let x=m.copy(N).normalize(),G=Ge((re*re+ee*ee-W*W)/(2*re*ee),-1,1),I=Math.sqrt(1-G*G)*re;g.copy(K).sub(q),te&&g.lerp(p.copy(te).multiplyScalar(re),U),g.addScaledVector(x,-g.dot(x)),te||(g.z+=.02+.35*(this.droit||0),g.addScaledVector(x,-g.dot(x))),g.lengthSq()<1e-8&&g.set(0,0,1).addScaledVector(x,-x.z),g.normalize(),p.copy(x).multiplyScalar(G*re).addScaledVector(g,I),b.copy(K).sub(q).normalize();let w=R.copy(p).normalize();return _.setFromUnitVectors(b,w),this.R[o[z]].premultiply(_),b.copy(se).sub(K).normalize(),R.copy(x).multiplyScalar(ee).sub(p).normalize(),_.setFromUnitVectors(b,R),this.R[o[B]].premultiply(_),K.copy(q).add(p),se.copy(q).addScaledVector(x,ee),this}bras(z,B,O,X,te,U){if(te<.002)return;let q=o.sp2;b.set(B*this.k,O*this.k,X*this.k).applyQuaternion(this.R[q]).add(this.P[q]);let K=b.clone(),se=new $t(...U).applyQuaternion(this.R[q]);this.deux("ar"+z,"fo"+z,"ha"+z,K,se,te),this.R[o["ha"+z]].slerp(this.R[o["fo"+z]],te)}poser(z,B,O){return this.x=z,this.z=B,this.cap=O,this.hy=null,this}faire(z,B){this.geste=z,this.dg=B,this.tg=0}maj(z,B,O={}){let X=this.tb+=z,te=this.v,U=this.k,q=this.jambe,K=this.n,se=An-this.cap,re=Math.cos(se),W=Math.sin(se),ee=(Te,Ae)=>[this.x+re*Te+W*Ae,this.z-W*Te+re*Ae],oe=e.h(this.x,this.z);this.y=oe;let x=(e.h(...ee(0,.7))-e.h(...ee(0,-.7)))/1.4;this.pe=Ee(this.pe,Ge(x,-.6,.6),z?1-Math.exp(-z*6):1);let G=1-ct(.12,.75,te),I=1-ct(1.75,2.35,te),w=te<2.3?Ee(1.15,1.02,ct(1,2,te)):Ee(.765,.69,ct(2.3,5.4,te))*(1-.1*ct(.08,.3,this.pe)),ne=u.odile.L,Q=u[K].L,$=Ge(te,.4,9)*Ee(w,1.08,I),ie=K==="odile"?0:Ge(($/q-ne)/(Q-ne),0,1.15),k=[["marche",I],["odile",(1-I)*(1-ie)],[K,(1-I)*ie]],he=[["marche",I],[K,1-I]];this.ph=(this.ph+(te>.05?te*z/$:0))%1,this.cycle(k,he,this.ph);let ge=this.ph*c,xe=ge|0,Fe=(xe+1)%c,Y=ge-xe,D=0,le=0,ye=0;for(let[Te,Ae]of k)D+=Ae*Ee(u[Te].y[xe],u[Te].y[Fe],Y),ye+=Ae*Ee(u[Te].x[xe],u[Te].x[Fe],Y),le+=Ae*this.dh[Te];let Ce=Math.min(1.1,$/q/Ee(ne,Q,Ge(ie,0,1)));I<.5&&Ce<1&&(D*=Ce);let we=this.geste,tt=this.dg||3,De=0;we&&(this.tg+=z,De=ct(0,.35,this.tg)*(1-ct(tt-.4,tt,this.tg)),this.tg>tt&&(this.geste=null,De=0));let ke=Te=>we===Te?De:0,ue=this.epu=Ee(this.epu||0,this.epuise,1-Math.exp(-z*2.2)),ze=Ee(.32,1.05,Ge(this.effort,0,1)),Oe=Math.sin(X*ze*2*An),Re=Ge(this.effort,0,1);if(G>.001){let Te=Math.sin(X*.55+(K==="lucas"?2:0))*(1-ue);F.identity();for(let Ae of["hips","sp1","sp2","neck","head","thL","thR","shL","shR","ftL","ftR","toL","toR"])this.R[o[Ae]].slerp(F,G);for(let Ae of"LR"){let We=Ae==="L"?1:-1,Je=(nt,at,mt,ut)=>{F.setFromUnitVectors(N.set(...l.dirs[nt+Ae]),m.set(at*We,mt,ut).normalize()),this.R[o[nt+Ae]].slerp(F,G)};Je("ar",.2,-.97,-.06),Je("fo",.1,-.95,.3),this.R[o["ha"+Ae]].slerp(this.R[o["fo"+Ae]],G),this.R[o["cl"+Ae]].slerp(F.identity(),G)}this.axe("sp1",ti,-.035*Te*G),ye=Ee(ye,.022*Te*U/q,G),D=Ee(D,-.004,G),le=Ee(le,0,G)}let Xe=Ge(this.pe,-.3,.4)*Ee(.3,.55,ct(0,.3,this.pe))+.05*Re*(1-G)+Ge(this.acc||0,-1,1.5)*.05;this.incl=Ee(this.incl,Xe,1-Math.exp(-z*4)),this.axe("sp1",Fn,this.incl+ue*.72+.012*Oe*Re),this.axe("hips",Fn,ue*.32);for(let Te of"LR")this.axe("th"+Te,Fn,-ue*.32-.1*ue),this.axe("sh"+Te,Fn,.16*ue),this.axe("ft"+Te,Fn,-.06*ue);this.axe("sp2",Fn,-.03*Oe*(.3+Re)),this.axe("clL",ti,-.1),this.axe("clR",ti,.1),G<.9&&this.axe("hips",ti,Ge(this.vir||0,-.12,.12)),this.penche&&this.axe("sp1",Fn,this.penche*(1-G));let Ie=ke("haussement");Ie&&(this.axe("clL",ti,.22*Ie),this.axe("clR",ti,-.22*Ie),this.axe("head",ti,.12*Ie));let it=0,pe=-.1*(1-G)-ue*.55,He=0;if(this.regard){let Te=this.regard.x-this.x,Ae=this.regard.z-this.z,We=Math.hypot(Te,Ae);it=Ge(gv(this.cap,Math.atan2(Te,-Ae)),-1.75,1.75),pe=-Math.atan2(this.regard.y-(oe+this.H*.93),We),He=1}ke("montre")&&(it=Ee(it,-.3,ke("montre")),pe=Ee(pe,.55,ke("montre")));let je=1-Math.exp(-z*5.5);this.ry=Ee(this.ry,it,je),this.rp=Ee(this.rp,Ge(pe,-.7,.8),je);let Ye=-this.ry;if(Math.abs(this.ry)>.6){let Te=(Math.abs(this.ry)-.6)*Math.sign(this.ry);this.axe("sp1",wa,-Te*.28),this.axe("sp2",wa,-Te*.34),this.ryt=Te*.62}else this.ryt=0;this.R[o.neck].slerp(F.identity().slerp(this.R[o.sp2],.5),.55),this.R[o.head].slerp(F.identity(),.72);let Ue=-(this.ry-this.ryt);F.setFromAxisAngle(wa,Ge(Ue*.35,-.5,.5)),this.R[o.neck].premultiply(F),F.setFromAxisAngle(wa,Ge(Ye,-1.72,1.72)),P.setFromAxisAngle(Fn,this.rp),F.multiply(P),_.setFromAxisAngle(ti,(this.tete||0)+.02*Math.sin(X*.7)),F.multiply(_),this.R[o.head].premultiply(F);for(let Te of["jaw","lids","que1","que2"])this.R[o[Te]].copy(this.R[o.head]);let Pe=Math.max(this.parle?.05+.21*this.parle:0,(Re>.55?.045+.05*Math.max(0,Oe):0)*(ue?1.6:1));if(this.jaw=Ee(this.jaw,Pe,1-Math.exp(-z*26)),this.R[o.jaw].multiply(P.setFromAxisAngle(Fn,this.jaw)),this.cligne-=z,this.cligne<0&&(this.cl=.17,this.cligne=1.6+Math.random()*4),this.cl=Math.max(0,this.cl-z),this.R[o.lids].multiply(P.setFromAxisAngle(Fn,.5*Math.sin(Ge(this.cl/.17,0,1)*An)+(ue?.14:.02))),this.u.uGaz.value.set(Ge(-(it-this.ry)*.5+(He?0:.06*Math.sin(X*.9)),-.34,.34),He?Ge(-(pe-this.rp)*.5,-.2,.2):-.1,0),K==="odile"){let Te=Math.sin(this.ph*4*An+.7)*(1-G),Ae=.1+.26*(1-G)+.34*Te,We=.05+.2*(1-G)+.55*Math.sin(this.ph*4*An-.6)*(1-G),Je=.22*Math.sin(this.ph*2*An)*(1-G)+Ge((this.dyaw||0)*.5,-.7,.7);P.setFromAxisAngle(Fn,Ae),this.R[o.que1].multiply(P).multiply(P.setFromAxisAngle(ti,Je)),this.R[o.que2].copy(this.R[o.que1]).multiply(P.setFromAxisAngle(Fn,We-Ae*.4)).multiply(P.setFromAxisAngle(ti,Je*.9))}let Ke=.02*G+.1*ue,ce=this.J[0][1]+(D*q+le)-Ke*q-Math.abs(this.pe)*.1*q*(1-G)-(this.accroupi||0)*.3;this.fk(ce,ye*q,-ue*.1*U),this.droit=G;let _e={};for(let Te of"LR"){let Ae=o["ft"+Te],We=this.P[Ae],[Je,nt]=ee(We.x,We.z+.05*U),at=e.h(Je,nt)-oe;_e[Te]=at;let mt=b.copy(We);mt.y+=at,G>.001&&(mt.x=Ee(mt.x,(Te==="L"?1:-1)*.115*U+this.off[0].x,G),mt.z=Ee(mt.z,(Te==="L"?.03:-.02)*U,G),mt.y=Ee(mt.y,this.pied+at,G));let ut=this.bas(Te)+at;ut<at&&(mt.y+=at-ut);let Ot=mt.clone();this.deux("th"+Te,"sh"+Te,"ft"+Te,Ot,null,1);let gt=Math.max(G,1-ct(.015,.09,this.bas(Te)-at));gt>.01&&(P.setFromAxisAngle(Fn,-Math.atan(this.pe)*gt),this.tourner("ft"+Te,P))}this.fkHaut();{let Te=ke("montre");Te&&this.bras("L",.02,.02,.3,Te,[.55,-.75,.1]);let Ae=ke("signe");Ae&&this.bras("R",-.26+.1*Math.sin(this.tg*11),.44,.1,Ae,[-1,-.25,-.1]);let We=ke("pointe");We&&this.bras("R",-.16,.2,.62,We,[-.7,-.7,0]);let Je=ke("viens");Je&&this.bras("R",-.3,.16+.16*Math.sin(this.tg*9),.3+.1*Math.cos(this.tg*9),Je,[-1,-.5,-.1]);let nt=Math.max(ke("hanches"),(this.hanches||0)*G*(1-ue)*(De?0:1));if(nt)for(let qe of"LR")this.bras(qe,(qe==="L"?1:-1)*.165,-.235,.035,nt,[qe==="L"?1:-1,-.1,-.45]);if(Ie)for(let qe of"LR")this.bras(qe,(qe==="L"?1:-1)*.33,-.1,.3,Ie,[qe==="L"?.5:-.5,-.9,-.1]);let at=ke("bravo");if(at)for(let qe of"LR")this.bras(qe,(qe==="L"?1:-1)*.24,.58+.04*Math.sin(this.tg*10),.06,at,[qe==="L"?1:-1,.1,0]);let mt=ke("cote");mt&&this.bras("R",-.15,-.12,.1,mt,[-1,-.3,-.2]);let ut=ke("tape");ut&&this.bras("L",.44,.12,.26+.06*Math.sin(this.tg*8),ut,[.7,-.7,0]);let Ot=ke("lance");if(Ot){let qe=ct(.3,.66,this.tg);this.bras("R",Ee(-.34,-.1,qe),Ee(.36,.1,qe)+.3*Math.sin(qe*An),Ee(-.24,.56,qe),Ot,[-1,.35,-.3])}let gt=this.tend;if(gt&&gt.k>.002){let qe=gt.x-this.x,pt=gt.z-this.z;this.deux("ar"+gt.s,"fo"+gt.s,"ha"+gt.s,new $t(re*qe-W*pt,gt.y-oe,W*qe+re*pt),new $t(gt.s==="L"?.6:-.6,-.7,-.3),gt.k)}if(ue>.02)for(let qe of"LR"){let pt=qe==="L"?1:-1,At=this.P[o["sh"+qe]];b.copy(At).add(R.set(.015*pt,.075*U,.055*U)),this.deux("ar"+qe,"fo"+qe,"ha"+qe,b.clone(),new $t(pt*.8,-.1,-.3),ue)}}for(let Te of C){let Ae=a[Te],We=this.B[Te];_.multiplyQuaternions(this.R[Te],this.C[Te]),Ae<0?(We.quaternion.copy(_),We.position.copy(this.P[Te])):(F.multiplyQuaternions(this.R[Ae],this.C[Ae]).invert(),We.quaternion.multiplyQuaternions(F,_))}this.g.position.set(this.x,oe,this.z),this.g.rotation.y=se,this.u.uSol.value=oe;let Me=this.d=B?Math.hypot(this.x-B.x,this.z-B.z):0,Ne=Me<(n.small?9:14);if(this.mf.visible=Ne,this.ml.material=Ne?f:this.mat,this.lampe.visible=Ze.uNuit.value>.5,this.g.updateMatrixWorld(!0),this.u.uSue.value=ct(.6,1,Re),this.u.uFroid.value=.35+.65*ct(.3,.95,Re),this.ev=null,te>1.2)for(let[Te,Ae,We]of[[0,"L",.06],[1,"R",.56]]){let Je=(this.ph-We+1)%1;if(Je<.3&&this.pas[Te]>.6){let nt=this.P[o["ft"+Ae]],[at,mt]=ee(nt.x,nt.z);this.ev={x:at,y:oe+_e[Ae],z:mt,s:Ae}}this.pas[Te]=Je}let Be=Math.sin(X*ze*2*An);this.expire=this.rs0>0&&Be<=0,this.rs0=Be}fkHaut(){for(let z of C){let B=s[z];if(z===0||/^(th|sh|ft)/.test(B))continue;let O=a[z];_.multiplyQuaternions(this.R[O],this.C[O]),this.P[z].copy(this.off[z]).applyQuaternion(_).add(this.P[O])}}monde(z,B=0,O=0,X=0,te=new $t){return te.set(B,O,X).applyMatrix4(this.B[o[z]].matrixWorld)}voir(z){this.g.visible=z}}return Object.fromEntries(["gaby","lucas","odile","sacchett"].map(L=>[L,new V(L)]))}var jn=[["depart",{},[["G","Bon, je vous pr\xE9viens : aujourd\u2019hui, EF. Endurance fondamentale. Tranquille.",{v:"toi"}],["L","Mais oui, Gaby. Comme mardi ?",{v:"G"}],["O","Tranquille, hein ? Promis ?",{v:"G"}],["G","Promis ! On doit pouvoir parler tout du long.",{v:"O"}]]],["depart",{},[["G","Alors, le programme : EF, et rien d\u2019autre. Je ne d\xE9passe pas 140.",{v:"toi",a:"montre"}],["O","140 de c\u0153ur, ou 140 m\xE8tres d\u2019avance sur moi ?",{v:"G"}],["L","Moi, je dis : dix minutes et il est \xE0 fond.",{v:"toi"}],["G","N\u2019importe quoi. Regarde, je trottine.",{v:"L"}]]],["depart",{},[["L","On court comment, aujourd\u2019hui ?",{v:"G"}],["G","EF. J\u2019ai les jambes lourdes, je veux juste trottiner.",{v:"toi"}],["L","Tu as dit \xE7a la semaine derni\xE8re, et tu as battu ton record.",{v:"G"}],["O","Je note l\u2019heure. On va voir combien de temps \xE7a tient.",{v:"toi",a:"montre"}],["G","Cette fois, c\u2019est vrai.",{v:"O"}]]],["depart",{},[["G","Petite sortie EF, on discute, on profite du paysage.",{v:"toi"}],["O","Voil\xE0. \xC7a, \xE7a me va tr\xE8s bien.",{v:"G"}],["L","Je lui laisse un kilom\xE8tre avant qu\u2019il craque.",{v:"O"}],["G","Je t\u2019entends, Lucas.",{v:"L"}]]],["ef",{},[["G","L\xE0, je suis \xE0 l\u2019aise. Je pourrais r\xE9citer un po\xE8me.",{v:"toi"}],["L","Surtout, ne r\xE9cite pas de po\xE8me.",{v:"G"}]]],["ef",{},[["G","Tu vois, l\u2019EF, c\u2019est la base de tout. Quatre-vingts pour cent du volume.",{v:"toi"}],["L","Et toi, tu fais les vingt autres pour cent tous les jours.",{v:"G"}],["G","C\u2019est faux. Presque faux.",{v:"L"}]]],["ef",{},[["O","C\u2019est \xE7a que vous appelez tranquille ?",{c:1}],["G","Oui ! C\u2019est m\xEAme un peu lent !",{c:1,v:"O"}],["O","Un peu lent ? Je suis d\xE9j\xE0 en train de souffler !",{c:1}]]],["ef",{},[["L","Tu respires par le nez, l\xE0 ?",{v:"G"}],["G","Bien s\xFBr. Test de la parole r\xE9ussi.",{v:"L"}],["L","On en reparle dans deux kilom\xE8tres.",{v:"G"}]]],["ef",{},[["L","Dis donc, tu n\u2019acc\xE9l\xE8res pas, l\xE0 ?",{v:"G"}],["G","Non, c\u2019est la route qui descend.",{v:"L",a:"haussement"}],["L","La route est plate, Gaby.",{v:"G"}]]],["ef",{},[["O","Je reste derri\xE8re, je g\xE8re mon allure !",{c:1}],["L","Tu g\xE8res quinze m\xE8tres d\u2019\xE9cart, surtout !",{c:1,v:"O"}],["O","Exactement ! C\u2019est ma distance de s\xE9curit\xE9 !",{c:1}]]],["ef",{},[["G","Tu es bien, toi ? L\u2019allure te va ?",{v:"toi"}],["O","Et \xE0 moi, on ne demande pas ?",{c:1}],["G","Si, si ! \xC7a va, Odile ?",{c:1,v:"O"}],["O","Non !",{c:1}]]],["ef",{},[["G","Regarde-moi \xE7a : r\xE9gulier. Un m\xE9tronome.",{v:"toi",a:"montre"}],["L","Un m\xE9tronome qui a pris de l\u2019avance.",{v:"G"}]]],["milieu",{f:[.15,.8]},[["L","Tu es pass\xE9 devant, l\xE0.",{v:"G"}],["G","Moi ? Non. C\u2019est vous qui ralentissez.",{v:"L"}]]],["milieu",{f:[.15,.7]},[["O","On avait dit tranquille !",{c:1}],["G","Mais c\u2019est tranquille !",{c:1,v:"O"}],["L","Il est \xE0 combien, son tranquille ?",{v:"toi"}]]],["milieu",{f:[.2,.85]},[["L","Montre ta montre.",{v:"G"}],["G","Elle d\xE9conne, avec le froid.",{v:"L",a:"montre"}],["L","Elle affiche combien ?",{v:"G"}],["G","Des chiffres.",{v:"devant"}]]],["milieu",{f:[.2,.9]},[["O","Vous allez trop vite !",{c:1,a:"signe"}],["L","C\u2019est Gaby !",{c:1,v:"O"}],["G","C\u2019est Lucas !",{c:1,v:"O"}],["O","C\u2019est vous deux !",{c:1}]]],["milieu",{f:[.2,.9]},[["O","Je vois vos dos depuis le d\xE9but, moi !",{c:1}],["L","Et ils sont comment ?",{c:1,v:"O"}],["O","Trop loin !",{c:1}]]],["milieu",{f:[.25,.9]},[["G","C\u2019est encore de l\u2019EF, \xE7a. De l\u2019EF haute.",{v:"toi"}],["L","\xC7a n\u2019existe pas, l\u2019EF haute.",{v:"G"}],["G","Si, c\u2019est nouveau.",{v:"L"}]]],["milieu",{f:[.25,.9]},[["L","Je te signale que je suis juste derri\xE8re toi.",{v:"G"}],["G","Je sais. Je t\u2019entends souffler.",{v:"devant"}],["L","Moi, je souffle ? Tu vas voir.",{v:"G"}]]],["milieu",{f:[.15,.9]},[["O","Attendez-moi !",{c:1,a:"signe"}],["G","Mais on t\u2019attend ! On t\u2019attend en courant !",{c:1,v:"O"}],["O","\xC7a ne s\u2019appelle pas attendre !",{c:1}]]],["milieu",{f:[.2,.9]},[["O","J\u2019ai un point de c\xF4t\xE9 !",{c:1,a:"cote"}],["L","Souffle fort sur le pied gauche !",{c:1,v:"O"}],["O","Je vais souffler sur le tien, moi !",{c:1}]]],["milieu",{f:[.15,.8]},[["G","Tu sais que je suis en r\xE9cup\xE9ration, l\xE0 ?",{v:"L"}],["L","En r\xE9cup\xE9ration de quoi ?",{v:"G"}],["G","De la prochaine c\xF4te.",{v:"devant"}]]],["milieu",{f:[.3,.9]},[["L","Ton cardio s\u2019entend d\u2019ici.",{v:"G"}],["G","Mais non, \xE7a, c\u2019est l\u2019\xE9cho de la montagne.",{v:"L"}]]],["milieu",{f:[.2,.8]},[["L","Tu viens souvent avec eux ?",{v:"toi",a:"pointe"}],["L","Moi, \xE0 chaque fois je dis que c\u2019est la derni\xE8re.",{v:"toi"}]]],["milieu",{f:[.2,.85]},[["G","Odile est toujours l\xE0 ?",{v:"toi"}],["O","Quinze m\xE8tres ! Comme d\u2019habitude !",{c:1}],["L","Au moins, il y a quelqu\u2019un de r\xE9gulier.",{v:"G"}]]],["milieu",{f:[.3,.9]},[["O","La prochaine fois, je prends le v\xE9lo !",{c:1}],["L","Tu seras quand m\xEAme quinze m\xE8tres derri\xE8re !",{c:1,v:"O"}],["O","Oui, mais sur une selle !",{c:1}]]],["milieu",{f:[.35,.9]},[["G","J\u2019acc\xE9l\xE8re un tout petit peu, juste pour me d\xE9gourdir.",{v:"toi"}],["O","J\u2019ai entendu !",{c:1}]]],["milieu",{f:[.3,.9]},[["L","Moi, mon cardio est sage. Et le tien ?",{v:"G",a:"montre"}],["G","Sage aussi.",{v:"L"}],["L","Montre.",{v:"G"}],["G","Oh, la belle vue !",{v:"devant",a:"pointe"}]]],["milieu",{f:[.4,.92]},[["O","\xC7a fait une heure que c\u2019est la derni\xE8re acc\xE9l\xE9ration !",{c:1}],["G","Celle-l\xE0, c\u2019est la bonne !",{c:1,v:"O"}]]],["milieu",{f:[.2,.9]},[["L","Si je passe devant, tu fais quoi ?",{v:"G"}],["G","Rien. Je suis en EF.",{v:"L"}],["L","On va v\xE9rifier.",{v:"toi"}]],{puis:"duelL"}],["milieu",{f:[.15,.9]},[["O","Je profite du paysage, moi ! Je le vois, au moins !",{c:1}],["G","Quel paysage ?",{v:"L"}]]],["milieu",{f:[.15,.9]},[["G","Tu veux boire ? J\u2019ai de la tisane dans ma gourde.",{v:"toi"}],["L","De la tisane. Et \xE7a veut courir vite.",{v:"toi"}],["G","Je ne cours pas vite. Je cours en EF.",{v:"L"}]]],["milieu",{f:[.25,.9]},[["O","Quelqu\u2019un a une barre de c\xE9r\xE9ales ?",{c:1}],["L","Viens la chercher !",{c:1,v:"O"}],["O","C\u2019est du chantage !",{c:1}]]],["milieu",{f:[.3,.9]},[["L","Bon, on fait la paix ? C\xF4te \xE0 c\xF4te ?",{v:"G"}],["G","D\u2019accord. C\xF4te \xE0 c\xF4te.",{v:"L"}],["L","Tu as dix centim\xE8tres d\u2019avance.",{v:"G"}],["G","Ce sont mes grandes jambes.",{v:"L",a:"haussement"}]]],["milieu",{f:[.15,.85]},[["O","Moi, je suis en EF ! La vraie !",{c:1}],["G","Moi aussi !",{c:1,v:"O"}],["O","Alors pourquoi tu rapetisses ?",{c:1}]]],["duelL",{},[["L","Bon, moi je vais juste v\xE9rifier un truc, l\xE0-bas.",{v:"G"}],["G","Ah non. Ah non, non, non.",{v:"L"}]]],["duelL",{},[["L","\xC0 tout \xE0 l\u2019heure, les endurants !",{v:"G"}],["G","Je ne r\xE9ponds pas. Je ne r\xE9ponds pas.",{v:"toi"}],["G","Bon, je r\xE9ponds.",{v:"devant"}]]],["duelL",{},[["L","Premier au prochain virage !",{v:"G"}],["G","Je suis en EF, moi !",{v:"L"}],["O","Alors pourquoi tu sprintes ?",{c:1}]]],["duelL",{},[["L","Hop, je passe.",{v:"devant"}],["G","C\u2019est \xE7a. Profites-en.",{v:"L"}]]],["duelG",{},[["G","Je me mets devant, juste pour couper le vent.",{v:"toi"}],["L","Il n\u2019y a pas de vent !",{v:"G"}]]],["duelG",{},[["G","Tiens, une petite relance.",{v:"devant"}],["L","Et voil\xE0. Et voil\xE0, c\u2019est reparti.",{v:"toi"}],["O","Je le savais !",{c:1}]]],["duelG",{},[["L","H\xE9 ! Tu vas o\xF9, comme \xE7a ?",{v:"G",c:1}],["G","Nulle part ! C\u2019est mon allure naturelle !",{v:"L",c:1}]]],["duelG",{},[["G","\xC7a va, Lucas ? Tu suis ?",{v:"L"}],["L","Je suis ? Je te pousse, oui !",{v:"G"}]]],["duelfin",{},[["L","\xC9galit\xE9 ?",{v:"G"}],["G","\xC9galit\xE9. Mais devant.",{v:"L"}]]],["duelfin",{},[["O","Vous avez fini, les enfants ?",{c:1}],["L","C\u2019est lui qui a commenc\xE9 !",{c:1,v:"O",a:"pointe"}]]],["duelfin",{},[["G","Ce n\u2019\xE9tait pas une course.",{v:"L"}],["L","Non. Mais j\u2019ai gagn\xE9.",{v:"G"}]]],["duelfin",{f:[.3,1]},[["L","Tu \xE9tais \xE0 combien, l\xE0 ?",{v:"G"}],["G","Je ne regarde pas, c\u2019est mieux pour le moral.",{v:"L"}]]],["montee",{},[["G","En c\xF4te, on ne compte pas le cardio. C\u2019est la r\xE8gle.",{v:"toi"}],["L","Quelle r\xE8gle ?",{v:"G"}],["G","La mienne.",{v:"devant"}]]],["montee",{},[["O","On peut marcher, dans les mont\xE9es !",{c:1}],["G","On peut !",{c:1,v:"O"}],["O","Mais vous ne marchez pas !",{c:1}]]],["montee",{},[["L","Le premier en haut paie sa tourn\xE9e.",{v:"G"}],["G","Le premier ? Le dernier, plut\xF4t.",{v:"L"}],["O","Je vous entends !",{c:1}]]],["montee",{},[["O","Qui a choisi cette boucle ?",{c:1}],["L","Quelqu\u2019un juste devant toi !",{c:1,v:"toi",a:"pointe"}]]],["montee",{},[["L","Mains sur les cuisses, Gaby. Personne ne regarde.",{v:"G"}],["G","Jamais.",{v:"devant"}]]],["descente",{},[["G","En descente, on laisse aller, c\u2019est gratuit !",{v:"toi"}],["O","Mes genoux ne sont pas d\u2019accord !",{c:1}]]],["descente",{},[["L","Attention, \xE7a glisse un peu, ici.",{v:"toi"}],["G","Raison de plus pour passer vite !",{v:"L"}]]],["descente",{},[["O","Doucement dans la descente !",{c:1}],["L","Dis \xE7a \xE0 Gaby, il a l\xE2ch\xE9 les freins !",{c:1,v:"O"}]]],["sommet",{une:1},[["L","Le point haut ! On a fait le plus dur.",{v:"toi"}],["O","C\u2019est ce que vous dites \xE0 chaque fois !",{c:1}],["G","Cette fois, c\u2019est vrai. Et \xE7a descend\u2026 On va pouvoir d\xE9rouler.",{v:"toi"}],["O","Oh non.",{c:1}]]],["sommet",{une:1},[["G","Regarde-moi cette vue !",{v:"devant",a:"pointe"}],["L","On s\u2019arr\xEAte une minute ?",{v:"G"}],["G","En EF, on ne s\u2019arr\xEAte pas.",{v:"L"}],["O","Moi, je vote pour !",{c:1,a:"signe"}]]],["ville",{},[["L","Elles sont belles, ces rues enneig\xE9es.",{v:"toi"}],["G","Belles, et bien plates. Id\xE9al pour relancer.",{v:"L"}]]],["ville",{},[["O","Il y a s\xFBrement un caf\xE9, par ici !",{c:1}],["G","On n\u2019a pas pris d\u2019argent !",{c:1,v:"O"}],["O","Moi, si !",{c:1}]]],["neige",{},[["L","\xC7a tombe bien, l\xE0.",{v:"toi"}],["G","La neige, \xE7a amortit. On peut aller plus vite.",{v:"L"}],["L","Tu as une excuse pour tout, toi.",{v:"G"}]]],["neige",{},[["O","Vos traces sont d\xE9j\xE0 recouvertes !",{c:1}],["L","Suis le bruit de Gaby qui souffle !",{c:1,v:"O"}]]],["nuit",{},[["L","La ville, de nuit, je ne m\u2019en lasse pas.",{v:"toi"}],["G","Et dans le noir, personne ne voit mon cardio.",{v:"L"}]]],["nuit",{},[["O","Je ne vois plus que vos lampes !",{c:1}],["L","Suis la plus haute, c\u2019est Gaby !",{c:1,v:"O"}],["O","Elle s\u2019\xE9loigne, la plus haute !",{c:1}]]],["vite",{},[["O","Mais c\u2019est quoi, cette allure ?",{c:1}],["L","Ah, l\xE0, \xE7a me pla\xEEt !",{v:"toi"}],["G","Moi, \xE7a va, je suis facile.",{v:"L"}]]],["vite",{},[["G","Tu vois, ce n\u2019est pas moi qui acc\xE9l\xE8re, cette fois !",{v:"O",c:1}],["O","Je vous d\xE9teste tous !",{c:1}]]],["lent",{},[["O","Voil\xE0 ! \xC7a, c\u2019est une bonne allure !",{c:1}],["G","On va prendre froid, \xE0 cette vitesse.",{v:"L"}],["L","Il ne tient plus en place, regarde.",{v:"toi"}]]],["lent",{},[["G","On trottine sur place, l\xE0, non ?",{v:"toi"}],["O","C\u2019est \xE7a, l\u2019EF, Gaby !",{c:1}]]],["pause",{},[["O","Ah. Enfin une pause.",{v:"toi"}],["G","On ne va pas refroidir, hein ?",{v:"toi"}],["O","Si. Si, on va refroidir.",{v:"G"}]]],["pause",{},[["G","J\u2019arr\xEAte la montre. Pour la moyenne.",{v:"L",a:"montre"}],["L","La moyenne d\u2019une sortie EF ?",{v:"G"}],["O","Laissez-moi respirer deux minutes.",{v:"toi"}]]],["pause",{},[["L","Bonne id\xE9e. On regroupe.",{v:"toi"}],["O","Me voil\xE0 ! Ne repartez pas tout de suite.",{v:"G"}]]],["pause",{},[["O","Merci. Sinc\xE8rement, merci.",{v:"toi"}],["L","Tu vois, Gaby, \xE7a s\u2019appelle attendre.",{v:"G"}],["G","Je suis \xE0 l\u2019arr\xEAt et \xE7a ne redescend pas, ce n\u2019est pas normal.",{v:"L",a:"montre"}]]],["reprise",{},[["O","D\xE9j\xE0 ?",{v:"toi"}],["G","Allez, on repart en EF !",{v:"O",a:"viens"}]]],["reprise",{},[["L","Et c\u2019est reparti.",{v:"devant"}],["O","J\u2019arrive \xE0 peine !",{c:1}]]],["reprise",{},[["G","Tout doux pour la reprise, hein.",{v:"toi"}],["L","Il dit \xE7a, et il est d\xE9j\xE0 devant.",{v:"toi",a:"pointe"}]]],["survol",{},[["L","H\xE9 ! Attends-nous !",{c:1,v:"toi"}],["G","\xC7a, ce n\u2019est plus de l\u2019EF !",{c:1,v:"toi"}]]],["survol",{},[["O","Voil\xE0 ! Vous voyez ce que \xE7a fait !",{c:1}]]],["retour",{},[["L","Ah, te revoil\xE0 ! Tu \xE9tais o\xF9 ?",{v:"toi"}],["G","On a acc\xE9l\xE9r\xE9 un peu pour te rattraper. Un tout petit peu.",{v:"toi"}]]],["retour",{},[["G","Rattrapage en EF, c\u2019est possible, la preuve.",{v:"toi"}],["L","Il ne peut m\xEAme plus finir ses phrases.",{v:"toi"}]]],["regard",{},[["O","Oui, oui, je suis l\xE0 ! Ne m\u2019attendez surtout pas !",{v:"toi",a:"signe"}]]],["regard",{},[["O","Regarde devant toi, tu vas tomber !",{v:"toi",a:"pointe"}]]],["regard",{},[["O","Dis-leur de ralentir, toi, ils t\u2019\xE9coutent !",{v:"toi"}]]],["regard",{},[["O","Quinze m\xE8tres. Je suis \xE0 mes quinze m\xE8tres, tout va bien.",{v:"toi",a:"cote"}]]],["fin",{f:[.8,.97]},[["L","On finit au calme ?",{v:"G"}],["G","Oui, oui. Au calme.",{v:"L"}],["O","Il acc\xE9l\xE8re !",{c:1}]]],["fin",{f:[.8,.97]},[["L","Plus de 170, Gaby. Je l\u2019ai vu sur ta montre.",{v:"G"}],["G","C\u2019est l\u2019altitude.",{v:"L"}]]],["fin",{f:[.78,.97]},[["O","C\u2019\xE9tait cens\xE9 \xEAtre tranquille !",{c:1}],["G","Encore un tout petit effort !",{c:1,v:"O"}],["O","En EF, il n\u2019y a pas d\u2019effort !",{c:1}]]],["fin",{f:[.8,.97]},[["L","Je ne te l\xE2che pas.",{v:"G"}],["G","Je ne fais m\xEAme pas la course.",{v:"devant"}]]],["sprint",{},[["G","Allez, je d\xE9roule jusqu\u2019\xE0 l\u2019arriv\xE9e !",{v:"toi"}],["L","D\xE9rouler ? Il sprinte !",{v:"toi"}],["O","Et voil\xE0 ! Comme \xE0 chaque fois !",{c:1}]]],["sprint",{},[["L","Je passe \xE0 l\u2019int\xE9rieur !",{v:"G"}],["G","Certainement pas !",{v:"L"}],["O","C\u2019est pas vrai !",{c:1}]]],["arrivee",{},[["G","180\u2026 Mais en EF, hein.",{v:"toi"}],["L","En EF. \xC0 180.",{v:"toi"}],["G","J\u2019\xE9tais devant, en tout cas.",{v:"L"}],["O","Je vous avais dit que \xE7a allait trop vite !",{v:"G"}],["L","M\xEAme heure demain ?",{v:"O"}],["G","Demain ? EF. Tranquille.",{v:"toi"}]]],["arrivee",{},[["L","Alors ? Ton cardio ?",{v:"G"}],["G","Cent\u2026 cent quatre-vingts.",{v:"L"}],["L","Et tu avais dit ?",{v:"G"}],["G","Tranquille.",{v:"toi"}],["O","Plus jamais. Plus jamais avec vous.",{v:"toi"}],["L","\xC0 jeudi, Odile !",{v:"O",a:"signe"}],["O","\xC0 jeudi.",{v:"L"}]]],["milieu",{f:[.15,.9]},[["L","M\xEAme allure, et tu as vingt pulsations de plus que moi.",{v:"G",a:"montre"}],["G","C\u2019est un gros moteur.",{v:"L"}],["L","Un gros moteur qui chauffe.",{v:"toi"}]]],["ef",{},[["O","Gaby, ton cardio est d\xE9j\xE0 plus haut que le mien !",{c:1}],["G","C\u2019est parce que je suis plus grand !",{c:1,v:"O"}],["O","\xC7a ne marche pas comme \xE7a !",{c:1}]]],["milieu",{f:[.15,.9]},[["G","Qui a le cardio le plus haut ?",{v:"toi"}],["L","Toi.",{v:"G"}],["O","Toi !",{c:1}],["G","Je demandais, c\u2019est tout.",{v:"devant",a:"haussement"}]]],["pause",{},[["L","M\xEAme \xE0 l\u2019arr\xEAt, tu es au-dessus de tout le monde.",{v:"G"}],["G","Elle est mal r\xE9gl\xE9e, cette montre.",{v:"L",a:"montre"}],["O","\xC7a fait trois ans qu\u2019elle est mal r\xE9gl\xE9e.",{v:"G"}]]],["sacOui",{},[["S","Attendez, attendez. Il y a combien de d\xE9nivel\xE9 ?",{v:"L"}],["L","#D",{v:"S"}],["S","Bon. \xC7a, je peux. Je reste avec vous.",{v:"toi"}],["O","On reste ensemble, hein ?",{v:"S"}],["S","Bien s\xFBr. Jusqu\u2019en haut.",{v:"O"}]]],["sacOui",{},[["S","Au fait, il y a combien de d\xE9nivel\xE9 ?",{v:"L",a:"montre"}],["L","#D",{v:"S"}],["S","\xC7a va. J\u2019ai les jambes, aujourd\u2019hui.",{v:"L"}],["L","On verra \xE7a dans la premi\xE8re mont\xE9e.",{v:"toi"}]]],["sacOui",{},[["S","Le d\xE9nivel\xE9, c\u2019est combien ?",{v:"toi"}],["L","#D",{v:"S"}],["S","En une seule fois ?",{v:"L"}],["G","Non, r\xE9parti.",{v:"S"}],["S","Alors je reste.",{v:"G"}]]],["sacOui",{},[["S","Quelqu\u2019un a regard\xE9 le d\xE9nivel\xE9 ?",{v:"G"}],["L","#D",{v:"S"}],["S","C\u2019est ma limite. Ma limite haute.",{v:"toi"}],["G","On fait \xE7a en EF, tu ne sentiras rien.",{v:"S"}]]],["sacNon",{},[["S","Attendez, attendez. Il y a combien de d\xE9nivel\xE9 ?",{v:"L"}],["L","#D",{v:"S"}],["S","Ah non. C\u2019est trop. Je vais faire un petit tour de mon c\xF4t\xE9.",{v:"toi",a:"haussement"}],["G","Tu es s\xFBr ? C\u2019est de l\u2019EF !",{v:"S"}],["S","Justement. Bonne sortie !",{v:"G",a:"signe",part:1}]]],["sacNon",{},[["S","Au fait, il y a combien de d\xE9nivel\xE9 ?",{v:"L",a:"montre"}],["L","#D",{v:"S"}],["S","C\u2019est une blague ?",{v:"L"}],["L","Non.",{v:"S"}],["S","Alors je vous laisse. Moi, je vais courir \xE0 plat.",{v:"toi",a:"signe",part:1}],["O","Il a peut-\xEAtre raison, lui.",{v:"toi"}]]],["sacNon",{},[["S","Le d\xE9nivel\xE9, c\u2019est combien ?",{v:"toi"}],["L","#D",{v:"S"}],["S","Par personne ?",{v:"L"}],["L","Par personne.",{v:"S"}],["S","On se retrouve \xE0 l\u2019arriv\xE9e. Moi, je reste en bas.",{v:"toi",a:"signe",part:1}]]],["sacNon",{},[["S","Quelqu\u2019un a regard\xE9 le d\xE9nivel\xE9 ?",{v:"G"}],["L","#D",{v:"S"}],["S","Vous me direz comment c\u2019\xE9tait.",{v:"toi",a:"signe",part:1}],["G","Il ne sait pas ce qu\u2019il rate.",{v:"toi"}],["O","Je crois qu\u2019il le sait tr\xE8s bien.",{v:"G"}]]],["sacMonte",{},[["S","Ah. \xC7a monte, l\xE0.",{v:"devant"}],["L","C\u2019est la premi\xE8re, Sacchett !",{c:1,v:"S"}],["S","Allez-y ! Je g\xE8re !",{c:1,v:"toi",a:"signe"}],["O","Allez, Sacchett, on s\u2019accroche !",{c:1,v:"S"}],["S","Non !",{c:1}]]],["sacMonte",{},[["S","C\u2019est d\xE9j\xE0 la mont\xE9e ?",{v:"G"}],["G","\xC7a ? C\u2019est un faux plat !",{c:1,v:"S"}],["S","Il est tr\xE8s faux, alors ! Partez devant !",{c:1,v:"toi",a:"signe"}]]],["sacMonte",{},[["S","Je vais ralentir un tout petit peu.",{v:"toi"}],["L","Il marche.",{v:"toi"}],["G","Il marche d\xE9j\xE0 ?",{v:"L"}],["S","Je vous rattrape dans la descente !",{c:1,a:"signe"}]]],["sacMonte",{},[["S","Vous n\u2019aviez pas dit que \xE7a montait tout de suite !",{v:"L",c:1,a:"haussement"}],["L","Tu as demand\xE9 combien, pas o\xF9 !",{c:1,v:"S"}],["S","La prochaine fois, je demanderai les deux !",{c:1,v:"L"}]]],["sacLache",{une:1,f:[0,.8]},[["L","On a perdu Sacchett.",{v:"G"}],["G","Il g\xE8re. Il l\u2019a dit.",{v:"L"}],["O","Lui, au moins, il a tout compris !",{c:1}]]],["sacLache",{une:1,f:[0,.8]},[["O","Il marche, Sacchett ! Lui, il a le droit !",{c:1}],["G","Tu veux marcher ?",{c:1,v:"O"}],["O","Oui !",{c:1}],["L","Trop tard.",{v:"toi"}]]],["sacLache",{une:1,f:[0,.8]},[["L","Tu crois que Sacchett suit encore ?",{v:"toi"}],["G","Il suit. De loin.",{v:"L"}],["O","De tr\xE8s loin ! Je ne le vois plus !",{c:1}]]],["sacPart",{une:1,f:[.1,.9]},[["O","Sacchett avait raison ! Il est au plat, lui !",{c:1}],["L","Il est s\xFBrement d\xE9j\xE0 au caf\xE9 !",{c:1,v:"O"}],["O","Ne me parle pas de caf\xE9 !",{c:1}]]],["sacPart",{une:1,f:[.1,.9]},[["L","\xC0 cette heure-ci, Sacchett court \xE0 plat.",{v:"G"}],["G","Le pauvre.",{v:"L"}],["O","Le veinard, oui !",{c:1}]]],["sacPart",{une:1,f:[.1,.9]},[["O","On monte de combien, d\xE9j\xE0 ?",{c:1}],["L","Tu parles comme Sacchett !",{c:1,v:"O"}],["O","Je commence \xE0 le comprendre !",{c:1}]]],["finLache",{},[["L","Et Sacchett ?",{v:"O"}],["O","Toujours dans la premi\xE8re mont\xE9e.",{v:"L"}],["G","Il g\xE8re.",{v:"toi"}]]],["finLache",{},[["O","On attend Sacchett ?",{v:"G"}],["G","Il a dit qu\u2019il nous rattrapait dans la descente.",{v:"O"}],["L","Quelle descente ? On est arriv\xE9s.",{v:"G"}]]],["finPart",{},[["S","Ah, vous voil\xE0 ! Moi, j\u2019ai fait mon petit tour. Z\xE9ro d\xE9nivel\xE9.",{v:"toi"}],["L","Et c\u2019\xE9tait comment ?",{v:"S"}],["S","Plat. Magnifique.",{v:"L"}]]],["finPart",{},[["S","Alors, il y en avait combien, finalement ?",{v:"L"}],["L","#D",{v:"S"}],["S","J\u2019ai bien fait.",{v:"toi"}],["O","La prochaine fois, je pars avec Sacchett.",{v:"G"}]]],["milieu",{f:[.08,.9]},[["L","Et toi, tu es \xE0 combien ?",{v:"toi"}],["G","Vingt de moins que nous. J\u2019ai regard\xE9 deux fois.",{v:"L"}],["O","Vingt de moins ? Mais comment tu fais ?",{c:1}]]],["montee",{},[["G","Tu montes \xE0 vingt pulsations de moins que nous, toi ?",{v:"toi"}],["L","C\u2019est \xE7a, l\u2019EF, Gaby.",{v:"G"}],["G","Ah. C\u2019\xE9tait donc \xE7a.",{v:"devant"}]]],["pause",{},[["O","Toi, tu ne souffles m\xEAme pas.",{v:"toi"}],["L","Prends exemple, Gaby.",{v:"G"}],["G","Elle marche, ta montre ?",{v:"toi",a:"pointe"}]]],["depart",{},[["G","Aujourd\u2019hui, c\u2019est s\xE9rieux : EF du d\xE9but \xE0 la fin.",{v:"toi"}],["L","Du d\xE9but, j\u2019y crois.",{v:"G"}],["O","Moi, j\u2019ai annul\xE9 tous mes plans de la journ\xE9e.",{v:"G"}],["G","Faites-moi confiance, pour une fois.",{v:"O"}]]],["depart",{},[["L","Antoine, tu paries combien ?",{v:"toi"}],["G","Sur quoi ?",{v:"L"}],["L","Sur le moment o\xF9 tu acc\xE9l\xE8res.",{v:"G"}],["G","Z\xE9ro. EF. Point final.",{v:"L"}],["O","Moi, je dis : avant le bout de la rue.",{v:"toi"}]]],["depart",{},[["G","J\u2019ai lu un article. L\u2019EF, tout est dans la patience.",{v:"toi"}],["L","Et tu l\u2019as lu jusqu\u2019au bout ?",{v:"G"}],["G","Presque.",{v:"L"}],["O","\xC7a promet.",{v:"toi"}]]],["depart",{},[["O","R\xE8gle num\xE9ro un : on ne s\xE8me personne.",{v:"G"}],["G","Promis. EF.",{v:"O"}],["L","R\xE8gle num\xE9ro deux : on ne croit pas Gaby.",{v:"O"}],["G","J\u2019ai entendu.",{v:"L"}]]],["depart",{},[["G","Mon coach dit : soixante-dix pour cent, pas plus.",{v:"toi"}],["L","Ton coach, c\u2019est toi.",{v:"G"}],["G","Justement. Je suis tr\xE8s strict.",{v:"L"}],["O","On va voir \xE7a.",{v:"toi"}]]],["depart",{},[["L","Qui surveille le cardio de Gaby, aujourd\u2019hui ?",{v:"toi"}],["O","Antoine.",{v:"toi"}],["G","Pas besoin. Je me surveille tout seul. EF.",{v:"toi"}],["L","C\u2019est bien ce qui m\u2019inqui\xE8te.",{v:"G"}]]],["depart",{},[["G","EF, aujourd\u2019hui. Si j\u2019acc\xE9l\xE8re, arr\xEAtez-moi.",{v:"toi"}],["L","Avec quoi ?",{v:"G"}],["O","On n\u2019a jamais r\xE9ussi \xE0 te rattraper pour t\u2019arr\xEAter.",{v:"G"}],["G","Alors faites-moi confiance.",{v:"O"}]]],["sacOui",{},[["S","Question habituelle.",{v:"L"}],["L","Le d\xE9nivel\xE9 ?",{v:"S"}],["S","Le d\xE9nivel\xE9.",{v:"L"}],["L","#D",{v:"S"}],["S","D\u2019accord. Mais je me r\xE9serve le droit de r\xE2ler.",{v:"toi"}]]],["sacOui",{},[["S","Antoine, il y a combien de d\xE9nivel\xE9 ?",{v:"toi"}],["L","#D",{v:"S"}],["S","D\u2019affil\xE9e, ou avec des pauses ?",{v:"L"}],["O","Avec des pauses, j\u2019esp\xE8re !",{v:"L"}],["S","Alors \xE7a me va.",{v:"O"}]]],["sacOui",{},[["S","Il y a combien de d\xE9nivel\xE9, d\xE9j\xE0 ?",{v:"G"}],["L","#D",{v:"S"}],["S","Ah. Une sortie plate, quoi.",{v:"L"}],["G","Voil\xE0, c\u2019est \xE7a, l\u2019esprit EF !",{v:"S"}],["S","Je disais \xE7a pour me rassurer.",{v:"toi"}]]],["sacNon",{},[["S","Question habituelle.",{v:"L"}],["L","Le d\xE9nivel\xE9 ?",{v:"S"}],["S","Le d\xE9nivel\xE9.",{v:"L"}],["L","#D",{v:"S"}],["S","Bon. Eh bien, je vous attends \xE0 l\u2019arriv\xE9e !",{v:"toi",a:"signe",part:1}],["L","Il a tenu trente m\xE8tres. C\u2019est mieux que mardi.",{v:"toi"}]]],["sacNon",{},[["S","Antoine, il y a combien de d\xE9nivel\xE9 ?",{v:"toi"}],["L","#D",{v:"S"}],["S","Mon m\xE9decin me l\u2019interdit.",{v:"L"}],["G","Ton m\xE9decin ?",{v:"S"}],["S","Il court \xE0 plat, lui aussi. Allez, salut !",{v:"G",a:"signe",part:1}]]],["sacNon",{},[["S","Il y a combien de d\xE9nivel\xE9, d\xE9j\xE0 ?",{v:"G"}],["L","#D",{v:"S"}],["S","Et par l\u2019ascenseur ?",{v:"L"}],["L","Il n\u2019y a pas d\u2019ascenseur.",{v:"S"}],["S","Alors je passe mon tour. \xC0 tout \xE0 l\u2019heure !",{v:"toi",a:"signe",part:1}],["O","Emm\xE8ne-moi !",{v:"S",c:1}]]],["groupe",{},[["S","Pour l\u2019instant, c\u2019est parfait. C\u2019est presque plat.",{v:"toi"}],["G","Profites-en bien.",{v:"S"}],["S","Comment \xE7a, \xAB profites-en \xBB ?",{v:"G"}]]],["groupe",{},[["S","Elle est o\xF9, la premi\xE8re mont\xE9e ?",{v:"L"}],["L","Tu la verras.",{v:"S"}],["S","C\u2019est ce qui me fait peur.",{v:"toi"}]]],["groupe",{},[["G","Tu vois, Sacchett, l\u2019EF, c\u2019est fait pour toi.",{v:"S"}],["S","Il existe de l\u2019EF sans mont\xE9e ?",{v:"G"}],["G","Oui. \xC7a s\u2019appelle le canap\xE9.",{v:"S"}]]],["groupe",{},[["S","Antoine, si je ralentis, tu ne dis rien \xE0 personne ?",{v:"toi"}],["L","On t\u2019entend, Sacchett.",{v:"S"}]]],["groupe",{},[["O","Sacchett, reste avec moi, derri\xE8re !",{v:"S",c:1}],["S","C\u2019est loin comment, derri\xE8re ?",{v:"O",c:1}],["O","Quinze m\xE8tres !",{v:"S",c:1}],["S","C\u2019est d\xE9j\xE0 trop loin.",{v:"toi"}]]],["groupe",{},[["L","Tu tiens bien la cadence, aujourd\u2019hui !",{v:"S"}],["S","\xC7a fait une minute qu\u2019on est partis.",{v:"L"}],["L","C\u2019est ce que je dis.",{v:"S"}]]],["sacMonte",{},[["S","C\u2019est quoi, \xE7a ?",{v:"devant",a:"pointe"}],["L","Une mont\xE9e !",{v:"S",c:1}],["S","Elle n\u2019\xE9tait pas dans le contrat !",{v:"L",c:1}],["S","Continuez, je n\xE9gocie !",{v:"toi",a:"signe",c:1}]]],["sacMonte",{},[["S","Mon lacet. Je refais mon lacet.",{v:"toi"}],["G","Il est fait, ton lacet !",{v:"S",c:1}],["S","Je vais le refaire mieux !",{v:"G",c:1}]]],["sacMonte",{},[["S","Antoine, tu leur diras que j\u2019ai lutt\xE9.",{v:"toi"}],["L","\xC7a fait dix m\xE8tres que \xE7a monte !",{v:"S",c:1}],["S","Dix m\xE8tres h\xE9ro\xEFques !",{v:"L",c:1}]]],["sacLache",{une:1},[["G","Sacchett a dit qu\u2019il nous rattrapait.",{v:"L"}],["O","Il a dit \xE7a la derni\xE8re fois !",{c:1}],["L","Et la fois d\u2019avant.",{v:"G"}]]],["sacLache",{une:1},[["O","Je crois que j\u2019ai vu Sacchett s\u2019asseoir !",{c:1}],["L","S\u2019asseoir ?",{v:"O",c:1}],["O","Avec beaucoup de style !",{c:1}]]],["sacLache",{une:1},[["L","Si Sacchett marche, il est \xE0 combien de cardio ?",{v:"G"}],["G","Plus bas que moi.",{v:"L"}],["L","Tout le monde est plus bas que lui.",{v:"toi"}]]],["sacLache",{une:1},[["O","Quelqu\u2019un a pris l\u2019eau de Sacchett ?",{c:1}],["G","Pas moi !",{v:"O",c:1}],["L","Pas moi non plus !",{v:"O",c:1}],["O","Alors il a int\xE9r\xEAt \xE0 redescendre !",{c:1}]]],["sacPart",{une:1},[["G","Sacchett rate quelque chose, l\xE0.",{v:"toi"}],["L","Quoi ?",{v:"G"}],["G","Le d\xE9nivel\xE9.",{v:"L"}],["L","C\u2019est exactement ce qu\u2019il voulait rater.",{v:"toi"}]]],["sacPart",{une:1},[["O","\xC0 votre avis, Sacchett est d\xE9j\xE0 arriv\xE9 ?",{c:1}],["L","Il doit \xEAtre bien au chaud !",{v:"O",c:1}],["O","Je veux \xEAtre Sacchett !",{c:1}]]],["sacPart",{une:1},[["L","On lui racontera quoi, \xE0 Sacchett ?",{v:"G"}],["G","Que c\u2019\xE9tait plat.",{v:"L"}],["L","Il ne nous croira jamais.",{v:"G"}]]],["sacPart",{une:1},[["O","La prochaine fois, je demande le d\xE9nivel\xE9, moi aussi !",{c:1}],["G","Et tu ferais quoi ?",{v:"O",c:1}],["O","Demi-tour !",{c:1}]]],["ef",{},[["G","\xC0 cette allure, je pourrais tenir des heures.",{v:"toi"}],["L","Hier aussi. Et tu as fini en sprint jusqu\u2019au panneau stop.",{v:"G"}],["G","Il \xE9tait bien plac\xE9.",{v:"L"}]]],["ef",{},[["L","Antoine, regarde bien : dans deux minutes, il est devant.",{v:"toi"}],["G","N\u2019importe quoi.",{v:"L"}],["L","Tu vois, il a d\xE9j\xE0 commenc\xE9.",{v:"toi"}]]],["ef",{},[["O","On peut se parler, \xE0 cette allure ?",{c:1}],["G","Oui ! C\u2019est le principe de l\u2019EF !",{v:"O",c:1}],["O","Alors parlons de ralentir !",{c:1}]]],["ef",{},[["G","#C. Parfait, je suis pile dedans.",{v:"L",a:"montre"}],["L","Dans quoi ?",{v:"G"}],["G","Dans mon EF d\u2019\xE9chauffement.",{v:"L"}]]],["ef",{},[["L","Tu es \xE0 #C, Gaby. Antoine est \xE0 #M.",{v:"G"}],["G","Chacun son moteur.",{v:"L"}],["O","Le tien chauffe !",{c:1}]]],["ef",{},[["G","J\u2019inspire sur trois pas, j\u2019expire sur trois pas.",{v:"toi"}],["L","L\xE0, tu viens d\u2019en faire un sur un.",{v:"G"}],["G","C\u2019est la version rapide.",{v:"L"}]]],["ef",{},[["L","On parie un caf\xE9 que Gaby craque avant la moiti\xE9 ?",{v:"toi"}],["G","Je t\u2019entends.",{v:"L"}],["L","C\u2019est fait pour.",{v:"G"}]]],["ef",{},[["O","Vos foul\xE9es sont trop grandes !",{c:1}],["G","On fait des petits pas !",{v:"O",c:1}],["O","Des petits pas de g\xE9ant !",{c:1}]]],["ef",{},[["G","L\u2019EF, \xE7a d\xE9veloppe les capillaires.",{v:"toi"}],["L","Et la mauvaise foi, \xE7a se d\xE9veloppe comment ?",{v:"G"}],["G","En c\xF4te.",{v:"L"}]]],["ef",{},[["G","Aujourd\u2019hui, je cours aux sensations.",{v:"toi"}],["L","Et tu sens quoi ?",{v:"G"}],["G","Que vous \xEAtes lents.",{v:"L"}]]],["ef",{},[["O","Je fais ma sortie, vous faites la v\xF4tre !",{c:1}],["L","\xC7a s\u2019appelle courir ensemble !",{v:"O",c:1}],["O","\xC0 quinze m\xE8tres pr\xE8s !",{c:1}]]],["ef",{},[["L","Tu me pr\xE9viens, quand \xE7a commence, l\u2019EF ?",{v:"G"}],["G","On y est depuis le d\xE9part.",{v:"L"}],["L","Ah. Je n\u2019avais pas remarqu\xE9.",{v:"toi"}]]],["ef",{},[["L","Entre nous, Antoine : j\u2019ai de bonnes jambes, aujourd\u2019hui.",{v:"toi"}],["L","Pas un mot \xE0 Gaby.",{v:"toi"}],["G","Un mot sur quoi ?",{v:"L",c:1}]],{cote:"L"}],["ef",{},[["G","Antoine, dis-moi la v\xE9rit\xE9 : \xE7a se voit, que je suis en EF ?",{v:"toi"}],["L","Ne r\xE9ponds pas, c\u2019est un pi\xE8ge !",{v:"toi",c:1}],["G","Je prends \xE7a pour un oui.",{v:"toi"}]],{cote:"G"}],["ef",{},[["L","Antoine, on fait \xE9quipe, tous les deux ?",{v:"toi"}],["L","Toi, tu restes \xE0 #M. Moi, je m\u2019occupe de Gaby.",{v:"toi"}],["G","\xC7a complote, derri\xE8re ?",{v:"L",c:1}]],{cote:"L"}],["milieu",{f:[.12,.93]},[["L","Si tu finis en dessous de 160, je t\u2019invite au resto.",{v:"G",fait:["tope"]}],["G","Tope l\xE0 !",{v:"L",quand:"tope"}],["L","Antoine, tu es t\xE9moin. Je ne risque rien.",{v:"toi"}]]],["milieu",{f:[.12,.93]},[["G","Avoue qu\u2019on est bien, l\xE0. Allez, tape !",{v:"L",fait:["tope"]}],["L","On est bien.",{v:"G",quand:"tope"}],["G","C\u2019est la premi\xE8re fois que tu le dis.",{v:"L"}]]],["milieu",{f:[.12,.93]},[["L","Le perdant porte les deux sacs ?",{v:"G",fait:["tope"]}],["G","Tenu !",{v:"L",quand:"tope"}],["O","Moi, je peux perdre tout de suite ?",{c:1}]],{puis:"duelL"}],["milieu",{f:[.12,.93]},[["G","Allez, on se motive. Tape l\xE0 !",{v:"L",fait:["tope"]}],["L","A\xEFe. Doucement !",{v:"G",quand:"tope"}],["G","C\u2019\xE9tait une tape en EF.",{v:"L"}]]],["milieu",{f:[.12,.93]},[["L","Antoine, ne dis rien. Regarde bien.",{v:"toi"}],["L","Hop.",{v:"G",fait:["boule","L","G"]}],["G","H\xE9 ! Qui a fait \xE7a ?",{v:"L",quand:"boule"}],["L","Le vent.",{v:"G",a:"haussement"}]]],["milieu",{f:[.12,.93]},[["L","J\u2019ai une id\xE9e pour le ralentir.",{v:"toi"}],["L","Bouge pas, Gaby.",{v:"G",fait:["boule","L","G"]}],["G","C\u2019est froid !",{v:"L",quand:"boule"}],["L","\xC7a va faire baisser ton cardio.",{v:"G"}]]],["milieu",{f:[.12,.93]},[["L","Attention, derri\xE8re toi !",{v:"G",fait:["boule","L","G",1]}],["G","Rat\xE9 !",{v:"L",quand:"boule"}],["L","C\u2019\xE9tait un avertissement.",{v:"G"}]]],["milieu",{f:[.12,.93]},[["O","Gaby ! Ralentis !",{v:"G",c:1}],["O","Dernier avertissement !",{v:"G",c:1,fait:["boule","O","G"]}],["G","Quinze m\xE8tres, et tu vises comme \xE7a ?",{v:"O",c:1,quand:"boule"}],["O","J\u2019ai de l\u2019entra\xEEnement !",{c:1}]]],["milieu",{f:[.12,.93]},[["L","D\u2019ici, Odile ne peut pas nous atteindre.",{v:"G"}],["O","Ah oui ?",{c:1,fait:["boule","O","L"]}],["L","D\u2019accord ! Je n\u2019ai rien dit !",{v:"O",c:1,quand:"boule"}]]],["milieu",{f:[.12,.93]},[["O","Lucas ! Attrape !",{c:1,fait:["boule","O","L"]}],["L","Mais je n\u2019ai rien fait, moi !",{v:"O",c:1,quand:"boule"}],["O","C\u2019\xE9tait pr\xE9ventif !",{c:1}]]],["milieu",{f:[.12,.93]},[["O","Gaby, une petite pause ?",{c:1,fait:["boule","O","G",1]}],["G","Rat\xE9 !",{v:"O",c:1,quand:"boule"}],["O","Je ne visais pas ! Je n\xE9gociais !",{c:1}]]],["milieu",{une:1,f:[.12,.93]},[["O","Gaby, baisse-toi !",{c:1,fait:["boule","O","toi"]}],["O","Pardon, Antoine ! Je visais Gaby !",{c:1,quand:"boule"}],["L","Solidarit\xE9 avec Antoine.",{v:"toi"}],["G","Encore rat\xE9 !",{v:"O",c:1}]]],["milieu",{f:[.12,.93]},[["G","Je vais voir si tout va bien derri\xE8re.",{v:"toi",fait:["visite","G"]}],["G","Alors, Odile, \xE7a va ?",{v:"O",quand:"visite"}],["O","\xC7a allait. Jusqu\u2019\xE0 ce que tu me parles.",{v:"G"}],["G","Allez, courage ! Je remonte, en EF.",{v:"O",fait:["rentre"]}],["O","En EF ? Il est d\xE9j\xE0 l\xE0-bas !",{c:1}]]],["milieu",{f:[.12,.93]},[["L","Antoine, garde un \u0153il sur Gaby. Je vais voir Odile.",{v:"toi",fait:["visite","L"]}],["L","Allez, monte avec moi, on le rattrape.",{v:"O",quand:"visite"}],["O","Non merci. Moi, c\u2019est quinze m\xE8tres. C\u2019est sign\xE9.",{v:"L"}],["L","Respect.",{v:"O",fait:["rentre"]}],["O","Dis-lui de ralentir !",{c:1}]]],["milieu",{f:[.12,.93]},[["G","Tiens, je redescends. \xC7a me fera du volume.",{v:"L",fait:["visite","G"]}],["G","Tu veux que je porte ton sac, Odile ?",{v:"O",quand:"visite"}],["O","Je veux que tu ralentisses.",{v:"G"}],["G","Le sac, alors ? Non ? Bon.",{v:"O",fait:["rentre"]}]]],["milieu",{f:[.12,.93]},[["L","Tu me gardes la place ? Je vais prendre des nouvelles.",{v:"G",fait:["visite","L"]}],["L","Odile, il est \xE0 #C. Je voulais que tu le saches.",{v:"O",quand:"visite"}],["O","Merci. \xC7a me fait du bien.",{v:"L"}],["L","\xC0 ton service.",{v:"O",fait:["rentre"]}]]],["milieu",{f:[.12,.93]},[["L","Serre un peu, je passe.",{v:"G",fait:["bouscule"]}],["G","Eh ! Priorit\xE9 \xE0 droite !",{v:"L",quand:"choc"}],["L","On est dans la neige, Gaby.",{v:"G"}]]],["milieu",{f:[.12,.93]},[["G","Pardon, je me rabats.",{v:"L",fait:["bouscule"]}],["L","Et le clignotant ?",{v:"G",quand:"choc"}],["G","Tu \xE9tais dans mon angle mort.",{v:"L"}]]],["milieu",{f:[.12,.93]},[["L","Tu prends toute la place.",{v:"G",fait:["bouscule"]}],["G","Je cours droit, moi !",{v:"L",quand:"choc"}],["O","Je vous s\xE9pare ou \xE7a va aller ?",{c:1}],["L","C\u2019est lui qui a commenc\xE9 !",{v:"O",c:1}]]],["milieu",{f:[.12,.93]},[["L","Antoine, je te dis un truc : il est cuit.",{v:"toi"}],["G","Qui est cuit ?",{v:"L",c:1}],["L","Le r\xF4ti, Gaby ! Le r\xF4ti !",{v:"G",c:1}]],{cote:"L"}],["milieu",{f:[.12,.93]},[["L","Tu es \xE0 #M ? Moi, je suis \xE0 #L. Ce n\u2019est pas juste.",{v:"toi"}],["L","Gaby, lui, est \xE0 #C. Ah. \xC7a va mieux.",{v:"toi"}]],{cote:"L"}],["milieu",{f:[.12,.93]},[["G","Antoine, on va vite, l\xE0, ou pas ?",{v:"toi"}],["G","Parce que moi, j\u2019ai l\u2019impression de marcher.",{v:"toi"}],["L","Il a l\u2019impression de marcher, \xE0 #C !",{v:"G",c:1}]],{cote:"G"}],["milieu",{f:[.12,.93]},[["G","Tu sais ce qui est le plus dur, en EF ?",{v:"toi"}],["G","Rester en EF.",{v:"toi"}],["O","On avait remarqu\xE9 !",{c:1}]],{cote:"G"}],["milieu",{f:[.12,.93]},[["G","Dis, Antoine, comment tu fais pour rester \xE0 #M ?",{v:"toi"}],["L","Il suffit de ne pas faire la course !",{v:"G",c:1}],["G","Quelle course ?",{v:"L",c:1}]],{cote:"G"}],["milieu",{f:[.12,.93]},[["L","Tu sais pourquoi Odile reste \xE0 quinze m\xE8tres ?",{v:"toi"}],["L","Pour ne pas entendre les excuses de Gaby.",{v:"toi"}],["O","Je les entends quand m\xEAme !",{c:1}]],{cote:"L"}],["milieu",{f:[.12,.93]},[["L","Tu acc\xE9l\xE8res.",{v:"G"}],["G","Non.",{v:"L"}],["L","Tu acc\xE9l\xE8res.",{v:"G"}],["G","Un peu.",{v:"L"}]]],["milieu",{f:[.12,.93]},[["O","J\u2019ai mis un traceur dans le sac de Gaby !",{c:1}],["G","Pour quoi faire ?",{v:"O",c:1}],["O","Pour retrouver le chemin !",{c:1}]]],["milieu",{f:[.12,.93]},[["G","Tu sais que je retiens ma foul\xE9e, l\xE0 ?",{v:"L"}],["L","Retiens-la mieux.",{v:"G"}]]],["milieu",{f:[.12,.93]},[["O","Vous parlez de quoi, devant ?",{c:1}],["L","De ralentir !",{v:"O",c:1}],["O","Menteurs !",{c:1}]]],["milieu",{f:[.12,.93]},[["L","Antoine, tu es \xE0 #M et tu as l\u2019air de fl\xE2ner.",{v:"toi"}],["G","C\u2019est parce que \xE7a ne force pas.",{v:"L"}],["L","Exactement, Gaby. Exactement.",{v:"G"}]]],["milieu",{f:[.12,.93]},[["G","C\u2019est la derni\xE8re fois que je cours avec vous.",{v:"L"}],["L","Tu as dit \xE7a mardi.",{v:"G"}],["G","Mardi, j\u2019\xE9tais sinc\xE8re.",{v:"L"}]]],["milieu",{f:[.12,.93]},[["O","Gaby ! Ton lacet !",{c:1}],["G","Quoi, mon lacet ?",{v:"O",c:1}],["O","Rien ! C\u2019\xE9tait pour que tu ralentisses !",{c:1}]]],["milieu",{f:[.12,.93]},[["L","On dirait que tu boites.",{v:"G"}],["G","Pas du tout.",{v:"L"}],["L","Dommage, j\u2019aurais pu passer.",{v:"G"}]]],["milieu",{f:[.12,.93]},[["G","J\u2019ai un mantra : courir lentement pour aller vite.",{v:"toi"}],["L","Tu as oubli\xE9 la premi\xE8re moiti\xE9.",{v:"G"}]]],["milieu",{f:[.12,.93]},[["O","Je chante pour me donner du courage !",{c:1}],["L","Tu peux chanter moins fort ?",{v:"O",c:1}],["O","Non !",{c:1}]]],["milieu",{f:[.12,.93]},[["L","Cent m\xE8tres sans acc\xE9l\xE9rer, tu peux ?",{v:"G"}],["G","Facile.",{v:"L"}],["L","Un, deux\u2026 Perdu.",{v:"toi"}]]],["milieu",{f:[.12,.93]},[["G","Et si on faisait un petit fractionn\xE9 ?",{v:"L"}],["O","J\u2019ai entendu \xAB fractionn\xE9 \xBB !",{c:1}],["G","J\u2019ai dit \xAB fractions \xBB ! On parle de maths !",{v:"O",c:1}]]],["milieu",{f:[.12,.93]},[["L","Ta montre vient de biper.",{v:"G"}],["G","C\u2019est un message.",{v:"L",a:"montre"}],["L","Il dit quoi ?",{v:"G"}],["G","\xAB Fr\xE9quence cardiaque \xE9lev\xE9e. \xBB",{v:"devant"}]]],["milieu",{f:[.12,.93]},[["O","Antoine, je compte sur toi ! Ralentis !",{v:"toi",c:1}],["G","Antoine, surtout, n\u2019\xE9coute pas.",{v:"toi"}],["O","J\u2019ai entendu !",{c:1}]]],["milieu",{f:[.3,.95]},[["L","Si tu arrives encore \xE0 parler, c\u2019est que tu es en EF.",{v:"G"}],["G","\u2026",{v:"L"}],["L","Voil\xE0.",{v:"toi"}]]],["milieu",{f:[.12,.93]},[["G","On mange quoi, ce soir ?",{v:"toi"}],["O","Des p\xE2tes !",{c:1}],["G","Des p\xE2tes. Deux fois.",{v:"L"}]]],["milieu",{f:[.12,.93]},[["O","C\u2019est encore loin ?",{c:1}],["L","Non !",{v:"O",c:1}],["O","Tu dis \xE7a depuis le d\xE9part !",{c:1}]]],["milieu",{f:[.12,.93]},[["L","Tu vois le virage, l\xE0-bas ?",{v:"G",a:"pointe"}],["G","Non. Non, non. Pas de course.",{v:"L"}],["L","Je demandais juste si tu le voyais.",{v:"G"}]],{puis:"duelL"}],["milieu",{f:[.12,.93]},[["G","Je ralentis. Regardez, je ralentis.",{v:"toi"}],["L","Tu viens de me doubler.",{v:"G"}]]],["milieu",{f:[.12,.93]},[["O","Je vous ai fait un compliment, mais vous \xE9tiez trop loin !",{c:1}],["G","C\u2019\xE9tait quoi ?",{v:"O",c:1}],["O","Trop tard !",{c:1}]]],["milieu",{f:[.12,.93]},[["L","Un jour, je te ferai courir derri\xE8re Odile.",{v:"G"}],["G","Pour quoi faire ?",{v:"L"}],["L","Pour que tu d\xE9couvres l\u2019EF.",{v:"G"}]]],["milieu",{f:[.12,.93]},[["G","Souriez, c\u2019est pour la photo !",{v:"toi"}],["L","Quelle photo ?",{v:"G"}],["G","Celle que je prendrais si je m\u2019arr\xEAtais.",{v:"L"}]]],["milieu",{f:[.3,.95]},[["O","J\u2019ai compt\xE9 ! Vous avez acc\xE9l\xE9r\xE9 six fois !",{c:1}],["L","Sept !",{v:"O",c:1}],["O","Merci, Lucas !",{c:1}]]],["milieu",{f:[.45,.95]},[["L","\xC0 #C, on n\u2019appelle plus \xE7a discuter.",{v:"G"}],["G","Si. Avec des phrases\u2026 courtes.",{v:"L"}]]],["milieu",{f:[.12,.93]},[["G","Tu penses \xE0 quoi, Antoine ?",{v:"toi"}],["L","\xC0 #M pulsations, on a le temps de penser.",{v:"G"}]]],["milieu",{f:[.12,.93]},[["L","\xC0 trois, on ralentit. Un, deux, trois.",{v:"G"}],["G","Voil\xE0.",{v:"L"}],["L","Tu n\u2019as pas ralenti.",{v:"G"}],["G","Toi non plus.",{v:"L"}]]],["milieu",{f:[.12,.93]},[["G","Vous avez froid ?",{v:"toi"}],["O","Oui !",{c:1}],["G","Alors on acc\xE9l\xE8re. C\u2019est m\xE9dical.",{v:"L"}]]],["milieu",{f:[.12,.93]},[["O","Faites au moins semblant de m\u2019attendre !",{c:1}],["G","On fait semblant !",{v:"O",c:1}],["O","Mieux que \xE7a !",{c:1}]]],["milieu",{pts:1,f:[.12,.93]},[["L","On en est \xE0 combien, au score ?",{v:"G"}],["G","#P",{v:"L"}],["L","Tu comptes, maintenant ?",{v:"G"}]]],["milieu",{pts:1,f:[.12,.93]},[["O","C\u2019est qui, qui gagne ?",{c:1}],["L","#P",{v:"O",c:1}],["O","Et moi, je suis o\xF9 ?",{c:1}],["L","Toi, tu arbitres !",{v:"O",c:1}]]],["milieu",{f:[.12,.93]},[["L","Gaby me doit trois caf\xE9s.",{v:"toi"}],["G","Deux.",{v:"L"}],["L","Trois, avec celui que tu vas perdre.",{v:"G"}]],{puis:"duelL"}],["milieu",{f:[.12,.93]},[["G","Tu respires fort.",{v:"L"}],["L","C\u2019est toi que tu entends.",{v:"G"}],["G","Ah. Oui.",{v:"L"}]]],["milieu",{f:[.12,.93]},[["O","Vous \xEAtes encore l\xE0 ?",{c:1}],["L","Oui ! Pourquoi ?",{v:"O",c:1}],["O","Je v\xE9rifie !",{c:1}]]],["milieu",{f:[.12,.93]},[["L","Qu\u2019est-ce que tu fais, si je m\u2019arr\xEAte ?",{v:"G"}],["G","Je t\u2019attends.",{v:"L"}],["L","Et en vrai ?",{v:"G"}],["G","Je t\u2019attends plus loin.",{v:"L"}]]],["milieu",{f:[.12,.93]},[["G","Odile, tu veux passer devant ?",{v:"O",c:1}],["O","Pour vous donner l\u2019allure ?",{c:1}],["G","Oui !",{v:"O",c:1}],["O","Vous me doubleriez en dix secondes !",{c:1}]]],["milieu",{f:[.12,.93]},[["O","Je viens de battre mon record !",{c:1}],["L","Quel record ?",{v:"O",c:1}],["O","De patience !",{c:1}]]],["milieu",{f:[.12,.93]},[["L","Si je devais d\xE9crire Gaby en deux lettres\u2026",{v:"toi"}],["G","EF ?",{v:"L"}],["L","Non. Mais bien essay\xE9.",{v:"G"}]]],["milieu",{f:[.12,.93]},[["G","C\u2019est fou, je ne transpire m\xEAme pas.",{v:"toi"}],["L","\xC7a g\xE8le avant de couler.",{v:"G"}]]],["milieu",{f:[.12,.93]},[["O","Antoine, il fait quoi, son cardio ?",{c:1}],["L","#C !",{v:"O",c:1}],["O","Et il parle encore ?",{c:1}],["L","Toujours !",{v:"O",c:1}]]],["milieu",{f:[.12,.93]},[["G","Je crois que ma montre surestime.",{v:"L"}],["L","De combien ?",{v:"G"}],["G","De tout ce qui d\xE9passe 140.",{v:"L"}]]],["duelL",{},[["L","Je m\u2019ennuie, moi.",{v:"G"}],["G","Oh non. Reste ici.",{v:"L"}],["L","Viens me chercher !",{v:"G"}]]],["duelL",{},[["L","Antoine, tu chronom\xE8tres ?",{v:"toi"}],["G","Chronom\xE9trer quoi ?",{v:"L"}],["L","\xC7a !",{v:"G"}]]],["duelL",{},[["L","Le premier qui r\xE9pond a perdu.",{v:"G"}],["G","N\u2019importe quoi.",{v:"L"}],["L","Perdu !",{v:"G"}]]],["duelL",{},[["L","Dis, Gaby, tu as d\xE9j\xE0 vu mon dos ?",{v:"G"}],["G","Non, et je n\u2019y tiens pas.",{v:"L"}],["L","Regarde bien !",{v:"G"}]]],["duelG",{},[["G","J\u2019ai une crampe. Il faut que j\u2019allonge la foul\xE9e.",{v:"L"}],["L","C\u2019est m\xE9dical, \xE7a aussi ?",{v:"G"}]]],["duelG",{},[["G","J\u2019ai oubli\xE9 quelque chose, l\xE0-bas devant.",{v:"toi"}],["L","Devant ? On n\u2019y est pas encore pass\xE9s !",{v:"G"}]]],["duelG",{},[["G","Je teste mes chaussures, rien de plus.",{v:"toi"}],["L","Elles marchent ! Reviens !",{v:"G",c:1}],["O","Les miennes vont tr\xE8s bien, merci !",{c:1}]]],["duelG",{},[["G","Antoine, pas un mot \xE0 mon coach.",{v:"toi"}],["L","C\u2019est toi, ton coach !",{v:"G"}]]],["duelfin",{pts:1},[["L","#P",{v:"G"}],["G","On ne compte pas, en EF.",{v:"L"}],["L","C\u2019est pour \xE7a que je compte.",{v:"G"}]]],["duelfin",{mene:"G"},[["G","#P",{v:"toi"}],["L","Depuis quand tu comptes ?",{v:"G"}],["G","Depuis que je gagne.",{v:"L"}]]],["duelfin",{mene:"L"},[["L","#P",{v:"toi"}],["G","Il triche, il est en forme.",{v:"L"}],["L","Merci !",{v:"G"}]]],["duelfin",{},[["O","C\u2019est qui, le vainqueur ?",{c:1}],["L","#P",{v:"O",c:1}],["O","Bravo ! Maintenant, on marche ?",{c:1}]]],["duelfin",{gagne:"L"},[["L","Tu l\u2019as fait expr\xE8s, de perdre ?",{v:"G"}],["G","Je n\u2019ai pas perdu. J\u2019ai \xE9conomis\xE9.",{v:"L"}]]],["duelfin",{gagne:"G"},[["G","Voil\xE0. Et sans forcer.",{v:"L"}],["L","Tu es \xE0 #C.",{v:"G"}],["G","Sans forcer beaucoup.",{v:"L"}]]],["duelfin",{},[["L","Beau sprint.",{v:"G",fait:["tope"]}],["G","Quel sprint ?",{v:"L",quand:"tope"}],["L","C\u2019est \xE7a. Beau sprint.",{v:"G"}]]],["duelfin",{},[["O","Revenez ! C\u2019\xE9tait tr\xE8s beau, revenez !",{c:1}],["G","On revient !",{v:"O",c:1}],["O","Ils ne reviennent pas.",{v:"toi",c:1}]]],["montee",{},[["O","Je monte \xE0 mon rythme !",{c:1}],["L","C\u2019est quoi, ton rythme ?",{v:"O",c:1}],["O","Celui de la marche !",{c:1}]]],["montee",{},[["G","Petits pas, buste droit, on respire.",{v:"toi"}],["L","Tu donnes un cours ?",{v:"G"}],["G","Oui. EF en c\xF4te, niveau avanc\xE9.",{v:"L"}]]],["montee",{},[["L","\xC7a pique un peu, non ?",{v:"G"}],["G","Quoi donc ?",{v:"L"}],["L","#C, par exemple.",{v:"G"}]]],["montee",{sans:1},[["O","Sacchett nous avait pr\xE9venus !",{c:1}],["L","Il avait surtout demand\xE9 !",{v:"O",c:1}],["O","Moi aussi, je demanderai !",{c:1}]]],["montee",{},[["L","Qui parle en mont\xE9e a encore de la r\xE9serve.",{v:"toi"}],["O","J\u2019ai encore de la r\xE9serve !",{c:1}],["L","Alors rattrape-nous !",{v:"O",c:1}],["O","Non !",{c:1}]]],["montee",{},[["G","Une c\xF4te, c\u2019est dans la t\xEAte.",{v:"toi"}],["O","Non ! C\u2019est dans les cuisses !",{c:1}]]],["montee",{},[["O","Vous pourriez au moins souffler un peu !",{c:1}],["G","On souffle !",{v:"O",c:1}],["O","Alors soufflez plus fort, que je vous retrouve !",{c:1}]]],["montee",{},[["L","Tu ne dis plus rien, Gaby.",{v:"G"}],["G","J\u2019admire.",{v:"L"}],["L","Tu admires quoi ?",{v:"G"}],["G","Mes\u2026 chaussures.",{v:"L"}]]],["descente",{},[["G","Les bras, rel\xE2chez les bras !",{v:"toi"}],["L","On dirait un moulin.",{v:"G"}],["G","Un moulin rapide.",{v:"L"}]]],["descente",{},[["O","Enfin, \xE7a descend !",{c:1}],["L","Tu vas nous rattraper ?",{v:"O",c:1}],["O","Jamais de la vie !",{c:1}]]],["descente",{},[["L","En descente, ton cardio devrait baisser.",{v:"G"}],["G","Il devrait.",{v:"L"}],["L","#C.",{v:"G"}],["G","Il r\xE9fl\xE9chit.",{v:"L"}]]],["descente",{},[["G","Regarde la technique.",{v:"toi"}],["L","Regarde la neige, surtout.",{v:"G"}]]],["descente",{},[["O","Si je glisse, je vous double tous !",{c:1}],["L","Tu seras enfin devant !",{v:"O",c:1}],["O","Sur les fesses, mais devant !",{c:1}]]],["descente",{},[["L","Le premier en bas choisit le caf\xE9.",{v:"G"}],["G","Je prendrai un d\xE9ca. Pour le cardio.",{v:"L"}]],{puis:"duelL"}],["sommet",{une:1},[["O","C\u2019est fini ? \xC7a ne monte plus ?",{c:1}],["L","Presque plus !",{v:"O",c:1}],["O","Je n\u2019aime pas le mot \xAB presque \xBB !",{c:1}]]],["sommet",{une:1},[["G","Et voil\xE0 le travail !",{v:"L",a:"bravo",fait:["tope"]}],["L","Bien jou\xE9. Tape !",{v:"G",quand:"tope"}],["O","Attendez-moi pour la photo !",{c:1}],["G","On t\u2019attend en trottinant !",{v:"O",c:1}]]],["sommet",{une:1},[["L","Respire, Gaby. Regarde comme c\u2019est beau.",{v:"G"}],["G","Je regarde. Je respire. On y va ?",{v:"L"}],["O","Non !",{c:1}]]],["sentier",{une:1},[["L","Ah, enfin le sentier.",{v:"toi"}],["G","L\xE0, c\u2019est mon terrain.",{v:"L"}],["O","Tout est ton terrain !",{c:1}]]],["sentier",{une:1},[["G","Sur le sentier, on passe en file.",{v:"L"}],["L","Et qui est devant ?",{v:"G"}],["G","Je me d\xE9voue.",{v:"L"}]]],["sentier",{une:1},[["O","Au revoir, la route plate !",{c:1}],["L","Courage, Odile !",{v:"O",c:1}],["O","Je lui avais \xE0 peine dit bonjour !",{c:1}]]],["rue",{une:1},[["L","La rue ! On est presque arriv\xE9s.",{v:"toi"}],["G","Presque ! C\u2019est l\xE0 qu\u2019on acc\xE9l\xE8re.",{v:"L"}],["O","Presque ! C\u2019est l\xE0 qu\u2019on marche !",{c:1}]]],["rue",{une:1},[["O","Du bitume ! Je vois du bitume !",{c:1}],["L","Sacchett serait content !",{v:"O",c:1}],["O","Je suis Sacchett, dans mon c\u0153ur !",{c:1}]]],["rue",{une:1},[["G","Le bitume ! Plus que la derni\xE8re ligne droite.",{v:"toi"}],["L","Elle fait combien, ta ligne droite ?",{v:"G"}],["G","\xC7a d\xE9pend de toi.",{v:"L"}]]],["mi",{une:1},[["L","On a fait la moiti\xE9 !",{v:"toi"}],["G","La moiti\xE9 la plus lente.",{v:"L"}],["O","Pardon ?",{c:1}]]],["mi",{une:1},[["O","On en est \xE0 la moiti\xE9 ?",{c:1}],["G","Oui ! Il n\u2019en reste que la moiti\xE9 !",{v:"O",c:1}],["O","\xC7a fait deux moiti\xE9s, ton histoire !",{c:1}]]],["mi",{une:1},[["L","Mi-parcours. Ton bilan, Gaby ?",{v:"G"}],["G","EF ma\xEEtris\xE9e.",{v:"L"}],["L","\xC0 #C.",{v:"G"}],["G","Ma\xEEtris\xE9e \xE0 #C.",{v:"L"}]]],["km",{km:1},[["G","Kilom\xE8tre #K. Frais comme au d\xE9part.",{v:"toi",a:"montre"}],["L","Au d\xE9part, tu n\u2019\xE9tais pas \xE0 #C.",{v:"G"}]]],["km",{km:1},[["O","\xC7a fait combien de kilom\xE8tres ?",{c:1}],["L","#K !",{v:"O",c:1}],["O","C\u2019est tout ?",{c:1}]]],["km",{km:1},[["L","Kilom\xE8tre #K.",{v:"toi"}],["G","D\xE9j\xE0 ?",{v:"L"}],["O","Seulement ?",{c:1}]]],["km",{km:1},[["G","#K kilom\xE8tres. On est dans le rythme.",{v:"L",a:"montre"}],["O","Lequel ? Le v\xF4tre ou le mien ?",{c:1}]]],["km",{km:1},[["O","Kilom\xE8tre #K ! Qui me porte ?",{c:1}],["L","Gaby !",{v:"O",c:1}],["G","Je suis en EF, je ne porte rien !",{v:"O",c:1}]]],["km",{km:1},[["L","Antoine, #K kilom\xE8tres, et toujours \xE0 #M. Respect.",{v:"toi"}],["G","Et moi, j\u2019ai droit au respect ?",{v:"L"}],["L","Toi, tu as droit \xE0 une pause.",{v:"G"}]]],["ville",{},[["L","Un jour, quelqu\u2019un va signaler Gaby.",{v:"toi"}],["G","Pour quel motif ?",{v:"L"}],["L","Exc\xE8s de vitesse en zone r\xE9sidentielle.",{v:"G"}]]],["ville",{},[["O","Quelqu\u2019un a vu une boulangerie ?",{c:1}],["L","Tu as faim ?",{v:"O",c:1}],["O","Depuis le d\xE9part !",{c:1}]]],["ville",{},[["L","Moins de bruit, il y a des gens qui dorment.",{v:"G"}],["O","D\u2019ACCORD !",{c:1}],["G","Discr\xE9tion totale.",{v:"L"}]]],["ville",{},[["G","Au prochain lampadaire, je ralentis.",{v:"toi"}],["L","C\u2019\xE9tait celui-l\xE0.",{v:"G"}],["G","Le prochain prochain.",{v:"L"}]]],["ville",{},[["O","Je connais quelqu\u2019un dans cette rue !",{c:1}],["L","C\u2019est vrai ?",{v:"O",c:1}],["O","Non ! Mais je peux sonner et m\u2019asseoir !",{c:1}]]],["neige",{},[["O","J\u2019ai de la neige dans le cou !",{c:1}],["L","Ce n\u2019est pas moi, cette fois !",{v:"O",c:1}]]],["neige",{},[["G","Avec la neige, on perd dix secondes au kilom\xE8tre.",{v:"L"}],["L","Je croyais qu\u2019on ne regardait pas l\u2019allure.",{v:"G"}],["G","Je ne regarde pas. Je calcule.",{v:"L"}]]],["neige",{},[["L","Il neige, Gaby.",{v:"G",fait:["boule","L","G"]}],["G","Elle est tomb\xE9e bien group\xE9e, celle-l\xE0.",{v:"L",quand:"boule"}]]],["neige",{},[["O","On s\u2019arr\xEAte faire un bonhomme de neige ?",{c:1}],["G","En courant ?",{v:"O",c:1}],["O","Non ! \xC0 l\u2019arr\xEAt ! C\u2019est tout l\u2019int\xE9r\xEAt !",{c:1}]]],["neige",{},[["G","J\u2019ouvre la trace, suivez-moi.",{v:"toi"}],["L","Tu ouvres surtout l\u2019\xE9cart.",{v:"G"}]]],["nuit",{},[["G","La nuit, on a toujours l\u2019impression d\u2019aller plus vite.",{v:"toi"}],["L","Toi, ce n\u2019est pas une impression.",{v:"G"}]]],["nuit",{},[["O","Qui a \xE9teint la lumi\xE8re ?",{c:1}],["L","L\u2019hiver !",{v:"O",c:1}],["O","Dites-lui de rallumer !",{c:1}]]],["nuit",{},[["L","Toutes ces lumi\xE8res\u2026 C\u2019est beau.",{v:"toi"}],["G","On dirait ma courbe de cardio.",{v:"L"}],["L","En plus calme.",{v:"G"}]]],["nuit",{},[["L","Antoine, \xE9claire Gaby.",{v:"toi"}],["G","Pourquoi ?",{v:"L"}],["L","Pour voir s\u2019il est rouge.",{v:"G"}]]],["nuit",{ville:1},[["O","J\u2019aime bien les guirlandes !",{c:1}],["G","Elles clignotent vite !",{v:"O",c:1}],["L","Comme Gaby !",{v:"O",c:1}]]],["matin",{},[["O","Qui a eu l\u2019id\xE9e de partir si t\xF4t ?",{c:1}],["L","Antoine.",{v:"toi"}],["O","Antoine, on en reparlera !",{c:1}]]],["matin",{},[["G","Courir le matin, \xE7a r\xE9veille.",{v:"toi"}],["L","Tu es debout depuis quelle heure ?",{v:"G"}],["G","Quatre heures. J\u2019avais h\xE2te de courir lentement.",{v:"L"}]]],["matin",{},[["L","Cette lumi\xE8re, le matin\u2026",{v:"toi"}],["G","Superbe. On acc\xE9l\xE8re, pour en voir plus ?",{v:"L"}]]],["soir",{},[["L","Le soleil se couche.",{v:"toi"}],["G","Il est en EF, lui aussi.",{v:"L"}],["L","Lui, oui.",{v:"G"}]]],["soir",{},[["O","On finit avant la nuit ?",{c:1}],["G","Si on acc\xE9l\xE8re !",{v:"O",c:1}],["O","Alors on finira de nuit !",{c:1}]]],["soir",{},[["L","Antoine, profite, c\u2019est la plus belle heure.",{v:"toi"}],["G","Et la meilleure pour un record.",{v:"toi"}],["L","Gaby.",{v:"G"}],["G","Un record de lenteur.",{v:"L"}]]],["mer",{},[["L","On est au-dessus des nuages.",{v:"toi"}],["G","C\u2019est l\u2019altitude qui fait monter mon cardio.",{v:"L"}],["O","Il montait d\xE9j\xE0 en bas !",{c:1}]]],["mer",{},[["O","Je ne vois plus la ville !",{c:1}],["L","C\u2019est normal, elle est sous les nuages !",{v:"O",c:1}],["O","Moi aussi, je veux \xEAtre sous une couette !",{c:1}]]],["vite",{},[["G","Antoine, l\xE0, c\u2019est toi qui acc\xE9l\xE8res !",{v:"toi"}],["L","On a deux Gaby, maintenant.",{v:"toi"}]]],["vite",{},[["O","Antoine ! Pas toi aussi !",{c:1}],["G","Bienvenue au club !",{v:"O",c:1}]]],["vite",{},[["L","M\xEAme \xE0 cette vitesse, Antoine reste \xE0 #M.",{v:"G"}],["G","Et moi, \xE0 #C. Et je suis heureux.",{v:"L"}]]],["vite",{},[["G","\xC7a, c\u2019est de l\u2019EF\u2026 de comp\xE9tition.",{v:"toi"}],["L","\xC7a n\u2019existe pas non plus.",{v:"G"}]]],["lent",{},[["G","\xC0 cette allure, je peux courir sur les mains.",{v:"toi"}],["L","Montre.",{v:"G"}],["G","Je me r\xE9serve pour la mont\xE9e.",{v:"L"}]]],["lent",{},[["O","Antoine, surtout, ne change rien !",{c:1}],["G","Odile va nous doubler.",{v:"L"}],["L","Impossible. Quinze m\xE8tres.",{v:"G"}]]],["lent",{},[["L","Enfin une vraie EF.",{v:"G"}],["G","C\u2019est long, une vraie EF.",{v:"L"}]]],["lent",{},[["G","Mes jambes s\u2019ennuient.",{v:"toi"}],["L","Et ton cardio ?",{v:"G"}],["G","Lui, il a trouv\xE9 de quoi s\u2019occuper.",{v:"L"}]]],["pause",{},[["G","On repart ?",{v:"toi"}],["O","Non.",{v:"G"}],["G","Et l\xE0 ?",{v:"O"}],["O","Non.",{v:"G"}]]],["pause",{},[["L","Antoine est \xE0 #M. Moi, \xE0 #L.",{v:"toi"}],["G","Et moi, on ne me demande pas ?",{v:"L"}],["L","On sait.",{v:"G"}]]],["pause",{},[["O","Quelqu\u2019un a du chocolat ?",{v:"L"}],["L","Moi.",{v:"O"}],["O","Lucas, je retire tout ce que j\u2019ai dit.",{v:"L"}],["G","C\u2019est de la triche.",{v:"L"}]]],["pause",{},[["G","Je fais des \xE9tirements, en attendant.",{v:"toi",a:"hanches"}],["O","Ne bouge plus, Gaby. Juste une minute.",{v:"G"}],["G","C\u2019est long, une minute.",{v:"O"}]]],["pause",{},[["L","On est bien, l\xE0.",{v:"toi"}],["O","Tr\xE8s bien.",{v:"L"}],["G","Trop bien. \xC7a m\u2019inqui\xE8te.",{v:"L"}]]],["pause",{},[["O","Et si on disait que c\u2019\xE9tait fini ?",{v:"toi"}],["L","Il en reste.",{v:"O"}],["O","Et si on disait que non ?",{v:"L"}]]],["pause",{},[["G","#C. \xC7a descend.",{v:"L",a:"montre"}],["L","On est \xE0 l\u2019arr\xEAt.",{v:"G"}],["G","\xC7a descend en EF.",{v:"L"}]]],["reprise",{},[["G","Enfin !",{v:"toi"}],["O","Antoine, je ne te parle plus.",{v:"toi"}]]],["reprise",{},[["L","On repart doucement. Gaby, doucement.",{v:"G"}],["G","Je suis tout doux.",{v:"L"}],["L","Il est d\xE9j\xE0 loin.",{v:"toi"}]]],["reprise",{},[["O","Une minute de plus, c\u2019\xE9tait trop demander ?",{v:"toi"}],["G","Oui !",{v:"O"}]]],["reprise",{},[["G","Les muscles sont froids : on acc\xE9l\xE8re progressivement.",{v:"toi"}],["L","Tu as saut\xE9 le \xAB progressivement \xBB.",{v:"G"}]]],["survol",{},[["L","Antoine a mis le turbo !",{v:"toi",c:1}],["G","Suivez Antoine !",{v:"toi",c:1}],["O","Sans moi !",{c:1}]]],["survol",{},[["G","Attends ! C\u2019est moi qui acc\xE9l\xE8re, d\u2019habitude !",{v:"toi",c:1}]]],["retour",{},[["G","Ne refais jamais \xE7a.",{v:"toi"}],["L","Il a failli pleurer.",{v:"toi"}],["G","C\u2019\xE9tait le vent.",{v:"L"}]]],["retour",{},[["L","Antoine, la prochaine fois, pr\xE9viens Gaby.",{v:"toi"}],["G","J\u2019\xE9tais \xE0 deux doigts de te suivre.",{v:"L"}],["L","\xC0 #C, on voit \xE7a.",{v:"G"}]]],["retour",{},[["O","J\u2019ai suivi vos traces ! Elles, au moins, ne bougent pas !",{c:1}],["L","On est l\xE0, Odile !",{v:"O",c:1}],["O","Je sais ! Je vous entends souffler !",{c:1}]]],["regard",{},[["O","Antoine, retourne-toi, tu rates la vue !",{v:"toi",a:"pointe"}]]],["regard",{},[["O","Antoine, tout va bien. Enfin, presque.",{v:"toi",a:"cote"}]]],["regard",{},[["O","Si tu ralentis, je ne le dirai \xE0 personne.",{v:"toi"}]]],["regard",{},[["O","Ils parlent de moi, devant ?",{v:"toi"}],["L","Toujours en bien !",{v:"O",c:1}]]],["regard",{},[["O","Coucou ! Toujours quinze m\xE8tres !",{v:"toi",a:"signe"}]]],["fin",{},[["L","Antoine, regarde sa montre.",{v:"toi"}],["G","Elle est \xE9teinte.",{v:"L"}],["L","Elle clignote en rouge.",{v:"G"}]]],["fin",{},[["G","Je sens l\u2019arriv\xE9e.",{v:"toi"}],["L","Tu sens surtout tes cuisses.",{v:"G"}]]],["fin",{},[["O","Finissez sans moi !",{c:1}],["G","On t\u2019attend \xE0 l\u2019arriv\xE9e !",{v:"O",c:1}],["O","Comme d\u2019habitude !",{c:1}]]],["fin",{},[["L","On finit ensemble, c\xF4te \xE0 c\xF4te ?",{v:"G"}],["G","\xC9videmment.",{v:"L"}],["L","Alors pourquoi tu es devant ?",{v:"G"}],["G","Je vous ouvre la voie.",{v:"L"}]]],["fin",{},[["L","#C ! On parie qu\u2019il finit \xE0 180 ?",{v:"toi"}],["G","Jamais de la vie.",{v:"L"}],["O","Moi, je dis 180 !",{c:1}]]],["fin",{},[["G","Le dernier kilom\xE8tre, c\u2019est du bonus.",{v:"toi"}],["L","Du bonus \xE0 #C.",{v:"G"}]]],["fin",{},[["L","Quoi qu\u2019il arrive, belle sortie.",{v:"G",fait:["tope"]}],["G","Belle sortie. Tu me laisses passer ?",{v:"L",quand:"tope"}],["L","Jamais.",{v:"G"}],["G","Tant mieux.",{v:"L"}]]],["fin",{},[["O","Je sens le chocolat chaud d\u2019ici !",{c:1}],["L","Courage, c\u2019est bient\xF4t fini !",{v:"O",c:1}],["O","Tu dis \xE7a depuis le d\xE9part !",{c:1}]]],["sprint",{},[["G","Je vois l\u2019arriv\xE9e. D\xE9sol\xE9, Lucas.",{v:"L"}],["L","D\xE9sol\xE9 de quoi ? H\xE9 !",{v:"G"}],["O","Et l\u2019EF, Gaby ?",{c:1}]]],["sprint",{},[["L","Antoine, accroche-toi, \xE7a part !",{v:"toi"}],["G","Rien ne part ! Je finis en souplesse !",{v:"L"}],["O","\xC7a, de la souplesse ?",{c:1}]]],["sprint",{},[["G","Trois, deux, un\u2026",{v:"L"}],["L","On n\u2019avait pas dit qu\u2019on\u2026",{v:"G"}],["G","Z\xE9ro !",{v:"L",c:1}]]],["arrivee",{},[["L","Verdict ?",{v:"G"}],["G","180. Record de\u2026 de tranquillit\xE9.",{v:"L"}],["L","Antoine finit \xE0 #M, et respire par le nez.",{v:"toi"}],["G","Je ne comprends pas. On a fait la m\xEAme sortie.",{v:"toi"}],["O","Non, Gaby. Pas du tout.",{v:"G"}]]],["arrivee",{},[["G","Premier.",{v:"L"}],["L","Ce n\u2019\xE9tait pas une course.",{v:"G"}],["G","Alors pourquoi tu as sprint\xE9 ?",{v:"L"}],["L","Parce que tu as sprint\xE9 !",{v:"G"}],["O","Je ne cours plus qu\u2019avec Antoine.",{v:"toi"}],["G","Demain, EF. Jur\xE9.",{v:"O"}]]],["arrivee",{},[["L","Alors, ce cardio ?",{v:"G"}],["G","180. C\u2019est\u2026 normal.",{v:"L"}],["L","Souffle, on ne comprend rien.",{v:"G"}],["O","Il dit que c\u2019\xE9tait tranquille.",{v:"L"}],["G","Voil\xE0. Exactement.",{v:"O"}]]],["arrivee",{},[["O","C\u2019est fini ? Vraiment fini ?",{v:"L"}],["L","Fini.",{v:"O"}],["G","Je ferais bien un petit retour au calme\u2026",{v:"toi"}],["L","Gaby. Non.",{v:"G"}],["G","180, il faut bien redescendre.",{v:"L"}]]],["arrivee",{pts:1},[["L","#P",{v:"G"}],["G","Je demande une revanche.",{v:"L"}],["L","Jeudi ?",{v:"G"}],["G","Jeudi. En EF.",{v:"L"}],["O","Antoine, on ne les conna\xEEt pas.",{v:"toi"}]]],["finLache",{},[["O","Sacchett a envoy\xE9 un message : \xAB J\u2019arrive. \xBB",{v:"toi"}],["L","Il l\u2019a envoy\xE9 quand ?",{v:"O"}],["O","Au d\xE9part.",{v:"L"}]]],["finLache",{},[["L","Qui va chercher Sacchett ?",{v:"O"}],["G","Moi ! En EF !",{v:"L"}],["O","Non. Toi, tu restes l\xE0.",{v:"G"}]]],["finPart",{},[["S","Vous en avez mis, du temps.",{v:"toi"}],["L","On a grimp\xE9, nous.",{v:"S"}],["S","Je sais. J\u2019ai pens\xE9 \xE0 vous, sur mon banc.",{v:"L"}]]],["finPart",{},[["S","Gaby, tu es tout rouge.",{v:"G"}],["G","C\u2019est le froid.",{v:"S"}],["S","Moi aussi, j\u2019ai froid. Et je suis \xE0 72.",{v:"G"}]]],["finPart",{},[["O","Tu as fait quoi, toi ?",{v:"S"}],["S","Cinq kilom\xE8tres et un chocolat chaud.",{v:"O"}],["O","Un chocolat chaud ?",{v:"S"}],["S","Deux.",{v:"O"}]]]],Fh=i=>{let e=Math.round(i/100)*100;return e?`Environ ${e.toLocaleString("fr")} m.`:"Presque rien."};var _i=Math.PI,Er=(i,e)=>((e-i+_i)%(2*_i)+2*_i)%(2*_i)-_i,jc=(i,e,t)=>{if(i<=e[0])return t[0];for(let n=1;n<e.length;n++)if(i<=e[n])return Ee(t[n-1],t[n],(i-e[n-1])/(e[n]-e[n-1]));return t[t.length-1]},Sn=(i,e)=>i+(e-i)*Math.random(),Yc={G:"Gaby",L:"Lucas",O:"Odile",S:"Sacchett"},_v=700,Nh=`
#vivre .vam{position:absolute;inset:0;pointer-events:none;overflow:hidden}
#vivre .vbu{position:absolute;left:0;top:0;width:max-content;max-width:min(270px,64vw);background:#fff;color:#13242e;border-radius:14px;padding:8px 13px 9px;font-size:16px;line-height:1.28;box-shadow:0 3px 14px #0d1c2466;opacity:0;transition:opacity .18s;text-align:left;font-weight:500}
#vivre .vbu.on{opacity:1}#vivre .vbu b{font-weight:800;margin-right:7px}#vivre .vbu i{font-style:normal;font-size:13px;color:#4d6069;font-variant-numeric:tabular-nums;white-space:nowrap}#vivre .vbu span{display:block;text-wrap:pretty}
#vivre .vbu::after{content:"";position:absolute;left:var(--q,50%);bottom:-7px;margin-left:-8px;border:8px solid transparent;border-top-color:#fff;border-bottom:0}
#vivre .vbu.g::after{left:-7px;top:50%;bottom:auto;margin:-8px 0 0;border:8px solid transparent;border-right-color:#fff;border-left:0}#vivre .vbu.d::after{left:auto;right:-7px;top:50%;bottom:auto;margin:-8px 0 0;border:8px solid transparent;border-left-color:#fff;border-right:0}
#vivre .vbu[data-q=G] b{color:#08708d}#vivre .vbu[data-q=L] b{color:#b5430f}#vivre .vbu[data-q=O] b{color:#4d5f2a}#vivre .vbu[data-q=S] b{color:#6a3f8f}
#vivre button.vbu{font:500 16px/1.28 Overpass,system-ui,sans-serif;color:#13242e;border:0}#vivre .vbu.on.arr{pointer-events:auto;cursor:pointer}
#vivre .vco{display:flex;gap:5px;margin-top:7px;flex-wrap:wrap}#vivre .vco span{background:#0d1c2499;border-radius:9px;padding:3px 8px;font-size:13px;line-height:1.35;white-space:nowrap;font-variant-numeric:tabular-nums;text-shadow:none}#vivre .vco span[hidden]{display:none}#vivre .vco span b{display:inline;font-size:13px;font-weight:700;margin-right:4px}#vivre .vco .haut{background:#a3105fd9}#vivre .vco .moi{box-shadow:inset 0 0 0 1.5px #ffffffb3}
#vivre.amis .vfin{top:auto;bottom:calc(14px + env(safe-area-inset-bottom));transform:translateX(-50%);padding:14px 22px 16px;width:max-content;max-width:min(520px,94vw)}#vivre.amis .vfin b{font-size:20px}#vivre.amis .vfin>div{margin-top:8px}#vivre.amis:has(.vfin:not([hidden])) .vbas{opacity:0;pointer-events:none}
@media (min-width:821px){#vivre.amis .vfin{display:grid;grid-template-columns:1fr auto;column-gap:26px;align-items:center;justify-items:start;max-width:min(820px,94vw);text-align:left}#vivre.amis .vfin[hidden]{display:none}#vivre.amis .vfin>*{grid-column:1}#vivre.amis .vfin>:last-child{grid-column:2;grid-row:1/4;margin:0}}
@media (min-width:561px){#vivre .vregl{min-width:320px}}
@media (max-height:500px){#vivre .vbu{font-size:14.5px;max-width:240px;padding:6px 11px 7px}}`,Uh=i=>new Promise((e,t)=>{let n=document.createElement("script");n.src=i,n.onload=e,n.onerror=()=>{n.remove(),t(new Error("r\xE9seau"))},document.head.append(n)}),Mv=i=>Uh(i+"coureurs.js?v=0a1797ad7e").catch(()=>Uh(i+"coureurs.js"));async function zh(i,{W:e,scene:t,q:n,E:s,cam:r,box:o,P:a,an:l,eye:c}){window.VIVRE_C||await Mv(i.base);let u=await Oh(window.VIVRE_C,e,t,n),d=e.N;delete a.amis,o.classList.add("amis");let h=Array.isArray(a.dits)?a.dits:a.dits=[],v=S=>o.querySelector(S),E=(S,J,ae)=>{let fe=document.createElement(J||"div");return fe.className=S,ae.append(fe),fe},T=E("vam","div",o);v(".vlab").after(T);let y=E("vbu","button",T);y.tabIndex=-1,y.type="button";let f=E("vco","div",v(".vnom")),A=S=>{let J=E("","span",f);return J.innerHTML=`<b>${S}</b><i style="font-style:normal"></i>`,J},M={};for(let[S,J,ae,fe]of[["G","gaby",1,.75],["L","lucas",-1,.75],["O","odile",1,.35],["S","sacchett",-1,0]])M[S]={k:S,m:u[J],e:0,l:0,ec:0,es:0,u:0,base:ae,lat:fe,bpm:100,cap:0,vmax:6.6,puce:A(Yc[S]),tr:Sn(3,8),glance:0,vis:!0};let _=[M.G,M.L,M.O,M.S],F=_.slice(0,3),P={bpm:82,puce:A("Antoine")};P.puce.className="moi";let N=S=>e.boucle?0:S<0?S:S>d-1?S-(d-1):0,m=S=>{let J=e.boucle?S:Ge(S,1.6,d-2.6),ae=e.at(e.px,J-1.6),fe=e.at(e.pz,J-1.6),de=e.at(e.px,J+1.6),Se=e.at(e.pz,J+1.6);return Math.atan2(de-ae,-(Se-fe))},g=(S,J)=>{let ae=m(S),fe=N(S);return[e.at(e.px,S)+Math.sin(ae)*fe+Math.cos(ae)*J,e.at(e.pz,S)-Math.cos(ae)*fe+Math.sin(ae)*J,ae]},p=S=>Ge(e.boucle?(S%d+d)%d:S,0,d-1)|0,b=(S,J,ae)=>{S.e=J,S.l=ae,S.u=s.v;let[fe,de,Se]=g(s.s+J,ae);S.cap=Se,S.m.poser(fe,de,Se),S.vis=!0},R=S=>{let J=jc(S,[0,.08,.2,.4,.6,.8,.93,1],[3.6,3.9,4.8,6,7.4,9.2,11.5,14]);return[J,S<.1?4.6:J-jc(S,[.1,.5,1],[.1,1.5,2.6]),-15,6.4]},j=1,C=0,V=0,L="course",z=0,B=0,O=null,X=Sn(35,60),te=0,U=0,q=null,K=0,se=!1,re=0,W=0,ee=!1,oe=0,x=0,G=0,I=0;for(let S=0;S<d;S++)e.py[S]>e.py[I]&&(I=S);let w=Fh(i.trail.up),ne=Math.round(i.trail.up/100)*100>_v,Q="oui",$=d*2,ie=[];for(let S=130;S<d-400;S++)if(e.py[S+90]-e.py[S]>5){$=S+12;break}let k=null,he=12,ge=jn.map((S,J)=>J),xe={},Fe=S=>{let[,J,ae]=jn[S],fe=s.s/d;if(J.f&&(fe<J.f[0]||fe>J.f[1])||J.une&&xe[S]!==void 0||J.pts&&!(Ie.G+Ie.L)||J.gagne&&J.gagne!==Xe||J.mene&&Ie[J.mene]<=Ie[J.mene==="G"?"L":"G"]||J.sans&&Q==="oui"||J.ville&&Re<.4||J.km&&s.s<1900)return!1;let de=jn[S][3];return de&&de.cote&&!He("cote",de.cote)?!1:ae.every(([Se,,Z])=>M[Se].vis&&!(Z&&Z.fait&&!He(...Z.fait)))},Y=(...S)=>{let J=ge.filter(me=>S.includes(jn[me][0])&&Fe(me));if(!J.length)return-1;let ae=me=>{let H=h.lastIndexOf(me);return H<0?-1:H};J.sort((me,H)=>ae(me)-ae(H)||0);let fe=ae(J[0]),de=fe<0?J.filter(me=>ae(me)<0):J.slice(0,Math.max(1,J.length>>1)),Se=me=>jn[me][3]&&jn[me][3].cote||jn[me][2].some(H=>H[2]&&H[2].fait)?2.2:1,Z=Math.random()*de.reduce((me,H)=>me+Se(H),0);return de.find(me=>(Z-=Se(me))<0)??de[0]},D=S=>{if(S<0)return!1;for(ye(),k={i:S,j:-1,t:.05,r:jn[S][2],ouvert:!1},xe[S]=s.t,h.push(S);h.length>240;)h.shift();let J=jn[S][3];ze=J&&J.cote||null;let ae=k.r.find(fe=>fe[2]&&fe[2].fait&&fe[2].fait[0]==="boule"&&fe[0]!=="O");return De=ae?ae[2].fait:null,!0},le=(...S)=>D(Y(...S)),ye=()=>{y.classList.remove("on");for(let S of _)S.m.parle=0,S.cible=null;if(k)for(let S of k.r)S[2]&&S[2].part&&Q==="oui"&&ne&&(Q="part");k=null},Ce=()=>{let S=jn[k.i][3];S&&S.puis&&!O&&Me(S.puis==="duelL"?"L":"G",!0)};function we(S){let[J,ae,fe={}]=S,de=pe(ae),Se=M[J];k.d=Math.max(1.5,1+de.length*.055),k.dt=0,k.w=J,y.dataset.q=J,y.innerHTML=`<b>${Yc[J]}</b><i></i><span></span>`,y.lastChild.textContent=de,k.bpm=-1,y.classList.add("on"),fe.a&&Se.m.faire(fe.a,Math.max(1.7,Math.min(3.2,k.d)));let Z=fe.v;Se.cible=Z==="toi"?"toi":Z&&Yc[Z]?Z:Z==="devant"?null:J==="O"?"toi":J==="G"?"L":"G";for(let me of _)me!==Se&&(me.cible=Se.cible===me.k||me.k!=="O"&&Math.random()<.5?J:null);fe.part&&(Q="part"),fe.fait&&je(...fe.fait)}let tt=S=>{if(!k)return;if(!k.ouvert){if((k.t-=S)>0)return;let ae=k.r[k.j+1],fe=ae&&ae[2]&&(ae[2].quand||ae[2].fait&&ae[2].fait[0]==="boule"&&"recul")||k.j<0&&ze&&"cote";if(fe&&!Ye[fe]()&&(k.att=(k.att||0)+S)<13)return;if(k.att=0,ae&&ae[2]&&ae[2].fait&&!He(...ae[2].fait))return ye();if(k.j++,k.j>=k.r.length){let de=k.i;Ce(),k&&k.i===de&&ye();return}k.ouvert=!0,we(k.r[k.j]);return}k.dt+=S;let J=M[k.w];k.dt<k.d?J.m.parle=.25+.75*Math.abs(Math.sin(k.dt*13)*Math.sin(k.dt*5.3+1)):J.m.parle=0,k.dt>k.d+.3&&(y.classList.remove("on"),k.ouvert=!1,k.t=Sn(.08,.28))},De=null,ke=null,ue=null,ze=null,Oe=null,Re=0,Xe=null,Ie={G:0,L:0},it=()=>Ie.G===Ie.L?`\xC9galit\xE9, ${Ie.G} partout.`:`${Math.max(Ie.G,Ie.L)} \xE0 ${Math.min(Ie.G,Ie.L)} pour ${Ie.G>Ie.L?"Gaby":"Lucas"}.`,pe=S=>S==="#D"?w:S.replace("#P",it()).replace("#K",Math.max(1,Math.round(s.s/1e3))).replace(/#([CLM])/g,(J,ae)=>Math.round(ae==="C"?M.G.bpm:ae==="L"?M.L.bpm:P.bpm)),He=(S,J,ae)=>{let fe=M.G,de=M.L,Se=M.O,Z=s.v*3.6;return S==="rentre"?!0:L!=="course"||U||!s.joue||Z<4||Oe?!1:S==="boule"?J==="O"?Se.e<-9&&Se.e>-20:M[J].e<M[ae].e-.7&&M[J].e>1.5:S==="visite"?Se.e<-10&&Se.e>-20&&Z<13.5&&!O:S==="cote"?Z<16&&!O:Math.abs(fe.e-de.e)<4.5&&Z<17},je=(S,J,ae,fe)=>{if(S==="rentre")ue=null;else if(He(S,J,ae))S==="visite"?ue=J:S==="boule"?(Oe={a:J,b:ae,rate:fe,t:0,vol:!1},M[J].m.faire("lance",1.2)):ke={quoi:S,t:0,tf:0};else return},Ye={tope:()=>!ke||ke.tf>.3,choc:()=>!ke||ke.tf>.1,boule:()=>!Oe,recul:()=>!De||M[De[2]].e-M[De[1]].e>1.7,visite:()=>!ue||M[ue].e<M.O.e+2.8,retour:()=>M.G.e>1.5&&M.L.e>1.5,cote:()=>!ze||M[ze].e<(r.aspect<1?4.2:3.4)},Ue=new _t(new Ki(.048,2),new St({uniforms:{...Ze},vertexShader:"varying vec3 vW,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vW,vN;${Lt}void main(){vec3 n=normalize(vN),c=vec3(.86,.89,.94)*(uSkyC*(.75+.35*n.y)+uSunC*max(dot(n,uSun),0.)*.9+nui(vW,n,.6)*1.2);gl_FragColor=vec4(tone(air(c,vW-cameraPosition)),1.);}`}));Ue.visible=!1,Ue.castShadow=!0,t.add(Ue);let Pe=new ve,Ke=new ve,ce=S=>{if(!Oe)return;let J=Oe,ae=M[J.a];if(J.t+=S,J.vol){let fe=J.b==="toi"?null:M[J.b],de=(J.t-.5)/J.T;J.but?Ke.set(...J.but):fe?fe.m.monde("sp2",0,.06,-.13,Ke):Ke.set(c.x+Math.sin(s.cap)*.8,c.y-.1,c.z-Math.cos(s.cap)*.8);let Se=Math.min(1,de);Pe.set(Ee(J.x,Ke.x,Se),Ee(J.y,Ke.y,Se)+4.9*J.T*J.T*Se*(1-Se),Ee(J.z,Ke.z,Se)),Ue.rotation.set(J.t*9,J.t*7,0),de>=1&&(Ue.visible=!1,l.eclat&&l.eclat(Ke.x,Ke.y,Ke.z,Math.sin(s.cap)*s.v*(J.but?.3:.9),-Math.cos(s.cap)*s.v*(J.but?.3:.9),fe?14:22),fe&&!J.but&&(fe.m.faire("haussement",1.1),k&&k.ouvert&&k.w===J.b||(fe.cible=J.a)),Oe=null)}else if(ae.m.monde("haR",0,-.085,.025,Pe),Ue.visible=J.t>.12&&ae.vis,J.t>.5){J.vol=!0,J.x=Pe.x,J.y=Pe.y,J.z=Pe.z;let fe=J.b==="toi"?null:M[J.b],de=fe?fe.e-ae.e:-ae.e;if(J.T=Ge(de/12,.3,1.6),J.rate){let[Se,Z]=g(s.s+fe.e+s.v*J.T+3.5,fe.l+.8*fe.base);J.but=[Se,e.h(Se,Z),Z]}}Ue.position.copy(Pe)},_e=S=>{for(let Z of[M.G,M.L])Z.m.tend=null;if(!ke||O)return;let J=M.G,ae=M.L,fe=(J.ec+ae.ec)/2;ke.t+=S,J.es=fe-J.ec,ae.es=fe-ae.ec;let de=ke.quoi==="tope"?.42:.3;if(!ke.tf){Math.abs(J.e-ae.e)<.28&&J.l-ae.l<2*de+.14?ke.tf=.001:ke.t>9&&(ke=null);return}ke.tf+=S;let Se=ke.tf;if(ke.quoi==="tope"){let Z=ct(0,.3,Se)*(1-ct(.55,.95,Se)),me=.17*(1-ct(.18,.36,Se))+.16*ct(.42,.65,Se),H=(J.e+ae.e)/2+.24,be=(J.l+ae.l)/2;for(let[Ve,Le,st]of[[J,"L",1],[ae,"R",-1]]){let[ht,vt]=g(s.s+H,be+st*(me+.035));Ve.m.tend={s:Le,x:ht,z:vt,y:e.h(ht,vt)+1.6-.5*me,k:Z}}if(Se>.36&&!ke.clap){ke.clap=!0;let[Ve,Le]=g(s.s+H,be);l.eclat&&l.eclat(Ve,e.h(Ve,Le)+1.6,Le,Math.sin(s.cap)*s.v,-Math.cos(s.cap)*s.v,3)}Se>1&&(ke=null)}else{for(let Z of[J,ae])Z.m.vir=-Z.base*.12*ct(0,.12,Se)*(1-ct(.3,.8,Se));Se>.9&&(ke=null)}},Me=(S,J)=>{O={w:S,t:0,d:Sn(11,15),rep:Sn(1.4,2.6),dit:!1},!J&&!k&&le(S==="L"?"duelL":"duelG")},Ne=S=>{for(let J of _)J.vis=S},Be=()=>{L="course",O=null,U=0,z=0,se=!1,ee=!1,W=0,Ie.G=Ie.L=0,Xe=null,j=1,C=V=0,X=Sn(35,60);for(let S in xe)delete xe[S];if(ie=[],Q="oui",ye(),Q="oui",Ne(!0),s.s>30){We();return}B=.001,te=1.2,ie=[ne?"sacNon":"sacOui","depart"],M.S.adieu=1.2;for(let S of _){let[J,ae]=Te(S);S.es=0,b(S,J,ae),S.bpm={G:124,L:102,O:106,S:110}[S.k],S.m.epuise=S.m.hanches=0}},Te=S=>{let J=e.sol[p(s.s)],ae=J<2?e.HALF[J]-.08:0;return J<2?{G:[5,.75*ae],L:[5.5,-.75*ae],O:[3.4,.35*ae],S:[6.8,0]}[S.k]:r.aspect<1?{G:[4.6,.42],L:[5.2,-.38],O:[5.7,1.15],S:[6.3,-1.1]}[S.k]:{G:[4.1,.5],L:[4.5,-.45],O:[5.2,1.45],S:[5.9,-1.3]}[S.k]},Ae=()=>{B&&(B=0,ie=[],he=ne?Sn(8,13):Sn(2.5,5),ne&&Q==="oui"&&(Q="part"))},We=()=>{ye(),B=0,ie=[],O=null,U=0,L="course",se=!1,W=0;let S=s.s/d,J=R(S);Ne(!0),Q=ne?"parti":s.s+6<$?"oui":"parti",Q==="parti"&&(M.S.vis=!1),_.forEach((ae,fe)=>{ae.es=0,ae.ec=J[fe],b(ae,J[fe],ae.base*ae.lat*.6),ae.bpm=nt(ae,S,0),ae.m.epuise=0,ae.m.hanches=0,ae.u=s.v}),Q==="parti"&&(M.S.vis=!1),he=Math.min(he,Sn(4,8)),ee=Math.abs(s.s-I)<40,G=s.s,j=Math.floor(s.s/1e3),C=V=0,Oe=null,Ue.visible=!1},Je={G:[128,156,163,169,173,176,178,180],L:[104,131,138,144,150,156,161,164],O:[108,134,140,145,149,153,156,159],S:[112,136,141,145,149,152,155,158]},nt=(S,J,ae)=>{let fe=Se=>jc(J,[0,.06,.2,.4,.6,.8,.93,1],Je[Se])+Ge(ae*55,-5,6)+Ge((s.v*3.6-11)*.8,-6,5)+(O&&(Se==="G"||Se==="L")?3:0)+(Se==="S"&&Q==="lache"?9:0),de=Ge(fe("G"),95,179);return S.k==="G"?de:Math.min(fe(S.k),de-8)},at=()=>{U=.001,ye(),O=null,B=0,Ne(!0),Q!=="oui"&&Q!=="attend"&&(M.S.vis=!1);for(let S of F)S.es=0,S.e<-30&&b(S,-16,S.base*.5),S.k!=="O"&&S.e<1&&b(S,5,S.base*.7);return ne&&Q!=="attend"&&(Q="attend",mt()),M.G.bpm=180,`Gaby\xA0: 180\xA0bpm, \xAB\xA0en EF\xA0\xBB. Lucas\xA0: ${Math.round(M.L.bpm)}\xA0bpm. Odile\xA0: ${Math.round(M.O.bpm)}\xA0bpm, 15\xA0m derri\xE8re. Sacchett\xA0: ${ne?"sortie \xE0 part, \xE0 plat":Q==="oui"?"l\xE0, \xE9tonnamment":"l\xE2ch\xE9 dans la premi\xE8re mont\xE9e"}. Antoine\xA0: ${Math.round(P.bpm)}\xA0bpm.`},mt=()=>{let S=r.aspect<1,J=M.S;J.vis=!0,b(J,d-1-s.s+(S?6.3:5.2),S?-.37:-2.15),J.u=0,J.cap=J.m.cap=Er(0,J.cap+_i),J.bpm=72,J.m.v=0},ut=()=>{q||(q={t:0,sg:s.rx<0?-1:1})};y.addEventListener("click",S=>{S.stopPropagation(),y.classList.contains("arr")&&ut()});let Ot=6,gt=(S,J,ae)=>{let fe=new es(1,1,S,J);fe.rotateX(-_i/2),fe.setAttribute("uvo",fe.attributes.uv.clone());let de=new St({transparent:!0,depthWrite:!1,blending:ae?xi:hi,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:{...Ze,k:{value:1}},vertexShader:"attribute vec2 uvo;varying vec2 u;varying vec3 vW;void main(){u=uvo;vec4 w=vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 u;varying vec3 vW;uniform float k;${Lt}void main(){vec2 p=u*2.-1.;${ae?"float r=length(vec2(p.x,p.y*.9+.05));float a=smoothstep(1.,.15,r)*.7+smoothstep(.55,.0,r)*.8;gl_FragColor=vec4(tone(vec3(.80,.78,.72)*a*.22*k)*voile(vW-cameraPosition),1.);":"float a=smoothstep(1.,.1,length(p));gl_FragColor=vec4(0.,0.,0.,a*a*.34*k);"}}`}),Se=new _t(fe,de);return Se.frustumCulled=!1,Se.renderOrder=ae?3:2,Se.visible=!1,t.add(Se),Se};for(let S of _)S.halo=gt(Ot,Ot,!0),S.omb=gt(2,2,!1);let qe=(S,J,ae,fe,de,Se,Z)=>{let me=S.geometry.attributes.position,H=S.geometry.attributes.uvo,be=Math.sin(fe),Ve=Math.cos(fe);for(let Le=0;Le<me.count;Le++){let st=de+(H.getY(Le)-.5)*Se,ht=(H.getX(Le)-.5)*Z,vt=J+be*st+Ve*ht,Mt=ae-Ve*st+be*ht;me.setXYZ(Le,vt,e.h(vt,Mt)+.025,Mt)}me.needsUpdate=!0},pt=62,At=new ve,tn=()=>{if(!k||!k.ouvert)return;let S=M[k.w],J=Math.round(S.bpm);J!==k.bpm&&(k.bpm=J,y.children[1].textContent=J+" bpm"+(S.e<-5?` \xB7 ${Math.round(-S.e)} m derri\xE8re`:""));let ae=o.clientWidth,fe=o.clientHeight,de=y.offsetWidth,Se=y.offsetHeight,Z=ae<=820&&fe>500?215:fe<=500?84:118,me=pt;S.m.monde("head",0,S.m.H*.152,.02,At);let H=At.y;At.project(r);let be=Er(s.cap+s.rx+s.rg,Math.atan2(S.m.x-c.x,-(S.m.z-c.z))),Ve=Math.abs(be)<1.3&&At.z<1&&Math.abs(At.x)<1.02,Le,st,ht="vbu on";if(Ve){let Mt=(At.x+1)/2*ae,ft=(1-At.y)/2*fe;Le=Ge(Mt-de/2,8,ae-de-8);let rt=ft;for(let wt of _)if(wt!==S&&wt.vis&&wt.e>0){wt.m.monde("head",0,wt.m.H*.152,.02,At).project(r);let ot=(At.x+1)/2*ae,lt=(1-At.y)/2*fe;At.z<1&&ot>Le-12&&ot<Le+de+12&&lt<rt&&ft-lt<80&&(rt=lt)}ft=rt,st=Ge(ft-Se-13,me,fe-Z-Se),y.style.setProperty("--q",Ge(Mt-Le,20,de-20)+"px")}else Math.abs(be)>2?(Le=(ae-de)/2,st=fe-Z-Se-8,y.style.setProperty("--q","50%"),ht+=" arr"):(Le=be>0?ae-de-16:16,st=fe*.32,ht+=be>0?" d":" g");y.className!==ht&&(y.className=ht);let vt=k.px===void 0||k.pj!==k.j||k.pc!==ht?1:.25;k.px=Ee(k.px??Le,Le,vt),k.py=Ee(k.py??st,st,vt),k.pj=k.j,k.pc=ht,y.style.transform=`translate(${k.px.toFixed(1)}px,${k.py.toFixed(1)}px)`},jt=0,_n=(S,J)=>{let ae=s.s/d,fe=s.v*3.6;z+=S,Re=J;let de=s.s-(s.sv??s.s);if(s.sv=s.s,(!S||Math.abs(de)>Math.max(2,s.v*S*3))&&(de=s.v*S),q)if(q.t+=S,s.tire)q=null;else{s.lache=s.t;let H=ct(0,.55,q.t)*(1-ct(3.4,4.1,q.t));s.rx=q.sg*_i*.97*H,q.t>4.1&&(q=null,s.rx=0)}if(S&&(fe>25?(re+=S,L==="course"&&re>1&&!U&&(L="perdus",O=null,B&&(ye(),Ae()),Q==="oui"&&(Q="lache"),(!xe.survol||s.t-xe.survol>40)&&(xe.survol=s.t,le("survol")))):re=0,L==="perdus"&&fe<21&&!U&&(L="course",W=1,!F.every(be=>be.vis)))){for(let be of F)be.vis=!0;b(M.G,-24,1.15),b(M.L,-29,-1.15),b(M.O,-46,.4)}!B&&!U&&S&&(!s.joue&&s.v<.3?(K+=S,!se&&K>.4&&(se=!0,K=0,k&&ye()),se===!0&&M.O.e>-1.5&&K>1.5&&(se=2,le("pause"))):(se&&s.joue&&(K>3&&(ye(),le("reprise"),he=Sn(12,20)),se=!1),K=0));let Se=R(ae),Z=!s.joue&&!U,me=d-1-s.s;if(M.G.ec=Se[0],M.L.ec=Se[1],M.O.ec=Se[2]+Math.sin(z*.13)*1.1,Z&&(M.G.ec=4.6,M.L.ec=5.3,M.O.ec=3.4),M.S.ec=Z?r.aspect<1?6.4:5.6:6.4,B&&!Z)for(let H of _)H.ec=Te(H)[0];if(Q==="oui"&&!B&&!U&&s.s+M.S.e>$&&(!k||(M.S.att=(M.S.att||0)+S)>3)&&s.v>.8&&(M.S.att=0,Q="lache",le("sacMonte"),he=Math.max(he,8)),ne&&!U&&Q!=="attend"&&!B&&me<130&&(Q="attend",mt()),(Z||U||L!=="course")&&(ke=ue=ze=null),k||(ue=ze=De=null),M.G.es=M.L.es=0,O){O.t+=S;let H=M[O.w],be=O.w==="G"?M.L:M.G,Ve=ct(0,1,O.t)*(1-ct(O.d-2.5,O.d,O.t)),Le=ct(O.rep,O.rep+1,O.t)*(1-ct(O.d-1.5,O.d+.5,O.t));H.es=5.5*Ve+.7*Math.sin(O.t*1.5)*Ve,be.es=6.4*Le+.7*Math.sin(O.t*1.5+2)*Le+(O.w==="L"?0:1.4*Le),!O.dit&&O.t>O.d*.8&&!k&&(O.dit=!0,Xe=M.G.e>M.L.e?"G":"L",Ie[Xe]++,le("duelfin")),(O.t>O.d+.6||Z||U)&&(H.es=be.es=0,O=null,X=Sn(40,75))}else!Z&&!B&&!U&&L==="course"&&!ke&&!ue&&!ze&&ae>.04&&ae<.94&&Q!=="oui"&&fe>6.5&&fe<19&&!k&&(X-=S)<0&&he>2&&Me(Math.random()<.5?"L":"G");if(ue&&(M[ue].es=M.O.e+1.3-M[ue].ec),ze&&(M[ze].es=(r.aspect<1?3.3:2.3)-M[ze].ec),De&&(M[De[1]].es=Math.max(2.6,M[De[2]].ec-2.1)-M[De[1]].ec),_e(S),U){U+=S;let H=r.aspect<1;M.G.ec=H?4.4:3.9,M.L.ec=H?5.1:4.5,M.O.ec=U>1.2?H?4.9:4:-9,M.S.ec=H?6.4:5.2}me<170&&!U&&!xe.sprint&&fe<25&&s.joue&&L==="course"&&(xe.sprint=1,le("sprint"));for(let H of _){let be=H.m;if(!H.vis){be.voir(!1),H.halo.visible=H.omb.visible=!1;continue}be.voir(!0);let Ve=H.ec+H.es,Le=H.k==="S"&&Q!=="oui",st=e.sol[p(s.s+H.e)];!U&&!e.boucle&&(Ve=Math.min(Ve,me+(H.k==="G"?4.4:5)));let ht=s.s+H.e,vt=Ve-H.e,Mt=s.v<.35,ft=s.v+Ge(vt*(ke&&H.es?1.1:.45),-2.3,2.9);Mt?ft=Math.abs(vt)<.45?0:Ge(vt*.8,H.k==="O"?-1.3:-2.1,H.k==="O"&&U?2.5:3.4):ft=Math.max(ft,H.e>1.5?.6*s.v:0),H.k==="O"&&Mt&&H.e<-4&&!U&&(ft=Math.max(ft,2.9)),ft=Ge(ft,-2.1,W?7.6:H.vmax),Le&&(ft=Q==="part"?(H.adieu-=S)>0?s.v:-3.1:Q==="attend"?0:Mt?H.e<-2.6?1.2:0:st<2&&H.e>M.L.e+.3&&H.l>-.95?s.v*.92:Math.min(1.25,Math.max(.7,s.v*.55)));let rt=Math.sign(ft-H.u)>0?3:3.4,wt=H.u;if(H.u+=Ge(ft-H.u,-rt*S,rt*S),Math.abs(H.u)<.03&&!ft&&(H.u=0),H.e+=H.u*S-de,be.acc=Ee(be.acc||0,S?(H.u-wt)/S:0,.08),L==="perdus"&&H.e<-75||Le&&Q!=="attend"&&H.e<(Q==="part"?-55:-95)){H.vis=!1,be.voir(!1),Le&&(Q="parti");continue}let ot=st,lt=ot<2?e.HALF[ot]-.08:r.aspect<1?.85:1.35,dt=H.base*H.lat*lt;if(U||Z){let an=r.aspect<1,ki=U?1:1.1;dt=H.k==="G"?(an?.36:.25)*ki:H.k==="L"?(an?-1.08:-1.1)*ki:(an?1.05:1.45)*ki}if(H.k==="S")dt=Q==="attend"?H.l:Le&&ot>=2&&H.e>2.8&&Q!=="part"?H.l<-1.1?-2.2:0:Le&&Q==="part"?ot<2?-1.3:-2.2:Le&&H.e>-19?ot>=2&&H.l<-1.05?-2.2:-1.3:U||Z?r.aspect<1?-.37:-2.15:0;else if(H.k==="O")!U&&!Z&&ot>=2&&(dt=Ee(dt,2.15,ct(2.8,1.5,Math.abs(M.G.e-H.e))));else{let an=H.k==="G"?M.L:M.G,ki=ct(2.6,1.1,Math.abs(an.e-H.e));!U&&!Z&&(dt=H.base*Math.max(Math.abs(dt),.48*ki,ot>=2&&Q==="lache"&&M.S.vis?1.02*ct(3.2,1.8,Math.abs(M.S.e-H.e)):0))}B&&!Z&&!Le&&(dt=Te(H)[1]);let It=ct(3,1.6,Math.abs(H.e));It>0&&!(Le&&Q==="attend")&&(dt=(Math.abs(H.l)>.35?Math.sign(H.l):H.base)*Math.max(Math.abs(dt),1.15*It)),ze===H.k&&(dt=H.base*(r.aspect<1?.6:ot>=2?1.2:.95)),ke&&!O&&(H.k==="G"||H.k==="L")&&(dt=H.base*(ke.tf&&ke.quoi!=="tope"?1.25:ke.quoi==="tope"?.42:.3));{let an=Math.max(.25,Math.min(1.3,Math.abs(H.u)*.5+(It?.5:0)));H.l+=Ge(dt-H.l,-an*S,an*S)}let[Bt,Et,Gt]=g(s.s+H.e,H.l),Vt=Math.abs(H.u)<.3,Yt=Gt+(H.u<-.3?_i:0);Vt&&(Z||U||Le)&&(Yt=Math.atan2(c.x-Bt,-(c.z-Et))+(U&&H.k==="G"?.35:0));let Jt=Er(H.cap,Yt),bi=Vt||H.u<0?4.2:7,dn=H.cap+Ge(Jt*(1-Math.exp(-S*7)),-bi*S,bi*S);be.vir=Ee(be.vir||0,S&&!Vt?-Er(H.cap,dn)/S*H.u*.03:0,.1),be.dyaw=Er(H.cap,dn)/(S||1),H.cap=dn,be.x=Bt,be.z=Et,be.cap=dn,be.v=Math.abs(H.u);let Ea=H.k==="S"&&Q==="attend"?72:U?H.k==="G"?180:H.bpm-.02:Z?Math.max({G:120,L:100,O:104,S:104}[H.k],nt(H,ae,0)-26):nt(H,ae,s.pe);S&&(H.bpm=Ee(H.bpm,Ea,1-Math.exp(-S/(Z?14:6)))),H.k==="G"&&!U&&me<90&&(H.bpm=Math.max(H.bpm,Ee(179,174,me/90))),be.effort=Ge((H.bpm-108)/68,0,1),be.epuise=U&&H.k==="G"&&Vt&&U<9.5?1:U&&H.k==="O"&&Vt&&U<8?.55:0,be.hanches=H.k==="L"&&(U||Z)?1:H.k==="S"&&Q==="lache"?Math.abs(H.u)<2?.55:0:H.k==="O"&&(U>8||Z)?1:0;let Cn=H.cible;if(!k&&S&&((H.tr-=S)<0&&(H.tr=Sn(4,10),H.glance=Sn(.9,1.8),H.gl=H.k==="O"||H.k==="S"?"toi":Math.random()<.55?H.k==="G"?"L":"G":"toi",H.k==="G"&&!Vt&&Math.random()<.22&&be.faire("montre",2.2),H.k==="S"&&Q==="attend"&&H.d<30&&Math.random()<.5&&be.faire("signe",2.4)),(H.glance-=S)>0&&(Cn=H.gl)),!Cn&&Vt&&(Z||U||Le)&&(Cn=k&&k.w!==H.k?k.w:"toi"),Cn==="toi")(H.vr=H.vr||new ve).copy(c);else if(Cn&&M[Cn]&&M[Cn].vis){let an=M[Cn].m;(H.vr=H.vr||new ve).set(an.x,an.y+an.H*.93,an.z)}else Cn=null;be.regard=Cn?H.vr:null,be.maj(S,c);let Gi=be.d;if(be.expire&&Gi<30&&l.bouffee){be.monde("jaw",0,-.045,.11,At);let an=Math.sin(be.cap+be.ry),ki=-Math.cos(be.cap+be.ry),$c=.4+H.u*.55;l.bouffee(At.x,At.y,At.z,an*$c+Math.sin(Gt)*H.u*.35,-.05,ki*$c-Math.cos(Gt)*H.u*.35,.8+.5*be.effort,!0)}be.ev&&ot<2&&Gi<22&&l.fine&&l.fine(be.ev.x,be.ev.y,be.ev.z,-Math.sin(Gt)*.5,Math.cos(Gt)*.5);let Cr=Ze.uNuit.value>.5;H.omb.visible=Gi<45,H.omb.visible&&qe(H.omb,Bt,Et,dn,0,.95,.8),H.halo.visible=Cr&&Gi<60,H.halo.visible&&(H.halo.material.uniforms.k.value=1-.75*Ge(J*1.6,0,1),qe(H.halo,Bt,Et,dn+be.ry*.6,2.7,3.6,2.5))}if(ce(S),W&&M.G.e>2&&(W===1&&(W=2,k||le("retour")),M.L.e>1&&(W=0)),B){if(B+=S,!k&&S&&(te-=S)<0){let H=ie.shift();te=.5,H?le(H):Ae()}}else if(U)U>2.2&&!xe.arrivee?(xe.arrivee=1,le("arrivee"),xe.t1=0):xe.arrivee&&!k&&!xe.epi&&(xe.t1+=S)>1.6&&(xe.epi=1,ne?le("finPart"):Q!=="oui"&&le("finLache"));else if(S){if(!Z&&L==="course"){!ee&&s.s>I&&G<=I&&I>200&&I<d-200&&!k&&(ee=!0,le("sommet")),Math.floor(s.s/1e3)>j&&(j=Math.floor(s.s/1e3),!k&&!O&&j>1&&Math.random()<.6&&le("km")),!xe.mi&&ae>.5&&ae<.55&&!k&&!O&&(xe.mi=1,le("mi"));{let H=e.sol[p(s.s)]<2?1:-1;if(V=H===C?0:V+S,V>8&&!k&&!O){let be=C;C=H,V=0,H>0&&be<0&&!xe.sentier?(xe.sentier=1,le("sentier")):H<0&&be>0&&ae>.6&&ae<.97&&!xe.rue&&(xe.rue=1,le("rue"))}}if(!k&&!O&&fe>3&&(he-=S)<0){let H=[];Q==="oui"?H.push("groupe"):(ae<.2&&H.push("ef","ef"),ae>=.15&&ae<.92&&H.push("milieu","milieu","milieu"),ae>=.78&&H.push("fin","fin","fin"),s.pe>.09&&H.push("montee","montee"),s.pe<-.09&&H.push("descente"),J>.5&&H.push("ville"),Ze.uMet.value.x>.3&&H.push("neige"),z>60&&(Q==="lache"||Q==="parti")&&H.push(ne?"sacPart":"sacLache"),Ze.uNuit.value>.5&&H.push("nuit"),z>30&&(a.heure==="matin"||a.heure==="soir")&&H.push(a.heure),Ze.uMet.value.y>.5&&c.y>Ze.uMet.value.z+20&&H.push("mer"),fe>14.5&&H.push("vite"),fe<7.5&&s.pe<.06&&H.push("lent","lent")),!le(H[Math.random()*H.length|0]||"milieu")&&Q!=="oui"&&le("milieu","ef"),he=z>900?Sn(14,27):Sn(9,18)}}oe-=S,Math.abs(s.rx)>2.1&&M.O.vis&&M.O.e<-5&&M.O.e>-30?(x+=S,x>.5&&oe<0&&!(k&&k.w==="O")&&(oe=25,le("regard"))):x=0}if(G=s.s,!U){let H=1/0;for(let be of _)(be.k!=="S"||Q==="oui")&&(H=Math.min(H,be.bpm));H+=1.6*Math.sin(z*.21)-20,P.bpm=Math.abs(H-P.bpm)>12?H:Ee(P.bpm,H,1-Math.exp(-S/3))}if(tt(S),tn(),(jt-=S)<0){jt=.5;{let H=v(".vnom").getBoundingClientRect(),be=o.getBoundingClientRect();pt=(o.clientWidth<=820||o.clientHeight<=500)&&!o.classList.contains("calme")?H.bottom-be.top+8:62}for(let H of _){let be=Math.round(H.bpm);H.puce.lastChild.textContent=H.k==="S"&&Q!=="oui"&&Q!=="attend"?ne?"\xE0 plat":"l\xE2ch\xE9":H.vis?be:"\u2026",H.puce.classList.toggle("haut",be>=175&&H.k==="G")}P.puce.lastChild.textContent=Math.round(P.bpm)}};for(let S of _)S.m.voir(!1);return{maj:_n,depart:Be,saute:We,arrivee:at,regarder:ut,qui:M,moi:P,scene:le,jouer:D,agir:je,score:Ie,get geste(){return{duo:ke&&{...ke},visite:ue,cote:ze,boule:Oe&&{...Oe}}},patience:S=>(B&&!k&&(S=Math.min(S,4800),te=S/1e3+.3),S),passer(){ye(),Ae()},get etat(){return{mode:L,intro:B,fin:U,duel:!!O,sc:k&&{i:k.i,j:k.j,w:k.w},arrete:se,retour:W,sac:Q}}}}var Bh=Math.PI/180,Jc=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),ni=(i,e=0)=>i.toLocaleString("fr-FR",{minimumFractionDigits:e,maximumFractionDigits:e}),kh=()=>new Promise(i=>setTimeout(i)),bv={play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',stop:'<path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/>',son:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z" fill="currentColor"/><path d="M15 9a4.200 4.200 0 0 1 0 6M17.500 6.500a8 8 0 0 1 0 11"/>',muet:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9.500l5 5M20.500 9.500l-5 5"/>',plein:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',x:'<path d="M5 5l14 14M19 5L5 19"/>',lune:'<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>',soleil:'<circle cx="12" cy="12" r="4.200"/><path d="M12 2.500v2.200M12 19.300v2.200M2.500 12h2.200M19.300 12h2.200M5.300 5.300l1.500 1.500M17.200 17.200l1.500 1.500M18.700 5.300l-1.500 1.500M6.800 17.200l-1.500 1.500"/>',regl:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>'},Bi=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${bv[i]}</svg>`,Ar=4,Zc=80,Gh=i=>Math.log(i/Ar)/Math.log(Zc/Ar),Sv=i=>Ar*Math.pow(Zc/Ar,i),wv=i=>i<7?"Marche":i<11.5?"Footing":i<17?"Course":i<32?"\xC0 v\xE9lo":"Survol",Tr=null,Mi=(i,e)=>new Promise((t,n)=>{let s=new Image;e&&(s.crossOrigin="anonymous"),s.onload=()=>t(s),s.onerror=()=>n(new Error("image "+i.slice(0,60))),s.src=i});async function Ev(i,e,t){let n=[0,1,3,4,5,6],s=n.length,r=new Uint8Array(t*t*4*s),o=new Uint8Array(t*t*4*s),a=document.createElement("canvas");a.width=a.height=t;let l=a.getContext("2d",{willReadFrequently:!0}),c=h=>(l.drawImage(h,0,0,t,t),l.getImageData(0,0,t,t).data),u=[2.2,1.7,5,1.3,1.3,2.2];await Promise.all(n.map(async(h,v)=>{let[E,T]=await Promise.all([Mi(`${i}sol${h}.webp`,!0),Mi(`${i}sol${h}h.webp`,!0)]),y=c(E),f=v*t*t*4;r.set(y,f);let A=c(T),M=u[v]*t/1024/255*2.2;for(let _=0,F=0;_<t;_++){let P=(_+t-1)%t*t,N=(_+1)%t*t,m=_*t;for(let g=0;g<t;g++,F++){let p=(g+t-1)%t,b=(g+1)%t;r[f+F*4+3]=A[F*4];let R=(A[(m+p)*4]-A[(m+b)*4])*2+A[(P+p)*4]-A[(P+b)*4]+A[(N+p)*4]-A[(N+b)*4],j=(A[(P+g)*4]-A[(N+g)*4])*2+A[(P+p)*4]-A[(N+p)*4]+A[(P+b)*4]-A[(N+b)*4],C=R*M,V=j*M,L=1/Math.sqrt(1+C*C+V*V);o[f+F*4]=C*L*127+128,o[f+F*4+1]=V*L*127+128,o[f+F*4+2]=L*127+128,o[f+F*4+3]=255}}await kh()}));let d=(h,v)=>{let E=new Yi(h,t,t,s);return E.format=un,E.type=On,E.colorSpace=v,E.wrapS=E.wrapT=fi,E.minFilter=rn,E.magFilter=Ht,E.generateMipmaps=!0,E.anisotropy=t>512?8:4,E.needsUpdate=!0,E};return{c:d(r,qt),n:d(o,on),moy:n.map(h=>e[h]).map(h=>new ve(...h))}}function Tv(i){let n=new Float32Array(442368),s=new Uint8Array(768*576),r=i.WX/767,o=i.WZ/575;for(let c=0,u=0;c<576;c++)for(let d=0;d<768;d++,u++)n[u]=i.vite(d*r-i.WX/2,c*o-i.WZ/2);let a=new En(s,768,576,Kn);a.minFilter=a.magFilter=Ht;let l=n.reduce((c,u)=>Math.max(c,u),0);return{t:a,at(c,u){let d=Ge((c/i.WX+.5)*768|0,0,767),h=Ge((u/i.WZ+.5)*576|0,0,575);return s[h*768+d]/255},maj(){let c=Ze.uSun.value,u=Math.hypot(c.x,c.z),d=c.y/u,h=c.x/u,v=c.z/u;for(let E=0,T=0;E<576;E++)for(let y=0;y<768;y++,T++){let f=1,A=n[T]+2;for(let M=40;M<9e3;M*=1.09){let _=A+M*d;if(_>l)break;let F=y+h*M/r+.5|0,P=E+v*M/o+.5|0;if(F<0||P<0||F>=768||P>=576)break;let N=(_-n[P*768+F])/(M*.022+5)+.5;if(N<f&&(f=N,f<=0))break}s[T]=Ge(f,0,1)*255}a.needsUpdate=!0}}}function Av(i){let e=new mi({colorWrite:!1,depthWrite:!1}),t=new sn,n=(a,l)=>{let c=new Os(a,l,3,8);return c.translate(0,-l/2,0),c},s=(a,l,c,u,d)=>{let h=new _t(l,e);return h.castShadow=!0,h.frustumCulled=!1,h.position.set(c,u,d),a.add(h),h};i.add(t);let r=s(t,new Os(.135,.4,4,10),0,1.16,0);r.scale.set(1.12,1,.72),s(t,new lr(.05,.055,.14,8),0,1.52,0),s(t,new vi(.115,12,10),0,1.66,-.03),s(t,new qn(.2,.03,.15),0,1.7,-.13);let o=[1,-1].map(a=>{let l=s(t,n(.075,.36),.1*a,.9,0),c=s(l,n(.055,.36),0,-.42,0);s(c,new qn(.09,.07,.27),0,-.41,-.06);let u=s(t,n(.048,.22),.235*a,1.4,0),d=s(u,n(.04,.2),0,-.27,0);return d.rotation.x=1.5,{c:l,k:c,b:u,a:d,s:a}});return{G:t,maj(a,l){for(let c of o){let u=Math.sin(a+(c.s>0?0:Math.PI)),d=Math.cos(a+(c.s>0?0:Math.PI));c.c.rotation.x=(.18+u*.62)*l,c.k.rotation.x=-(.35+.75*Math.max(0,d))*l,c.b.rotation.x=-u*.65*l}r.rotation.x=-.09*l}}}function Cv(i){let e=(t,n,s)=>`<div class="vseg" role="group" aria-label="${t}">${n.map(([r,o])=>`<button data-${s}="${r}">${o}</button>`).join("")}</div>`;return`<canvas class="vc" tabindex="-1" aria-label="Vue \xE0 la premi\xE8re personne"></canvas><div class="vlab" aria-hidden="true"></div><div class="vfade"></div>
<div class="vtop"><div class="vnom"><b>${Jc(i.nom)}</b><span class="vsur"></span></div><div class="vbts"><button data-a="nuit" aria-label="Nuit" aria-pressed="false">${Bi("lune")}</button><button data-a="regl" aria-label="R\xE9glages" aria-expanded="false">${Bi("regl")}</button><button data-a="son" aria-label="Son">${Bi("son")}</button><button data-a="plein" aria-label="Plein \xE9cran">${Bi("plein")}</button><button data-a="x" aria-label="Quitter">${Bi("x")}</button></div></div>
<div class="vregl" hidden><p>Heure</p>${e("Heure",[["matin","Matin"],["jour","Jour"],["soir","Coucher"],["nuit","Nuit"]],"he")}<p>Mouvement de la course</p>${e("Mouvement de la course",[["1","Oui"],["0","Non"]],"mo")}</div>
<div class="vbas"><div class="vhud"><div><b class="vkm"></b><span>sur ${ni(i.km,1)} km</span></div><div><b class="valt"></b><span>altitude</span></div><div><b class="vpen"></b><span>pente</span></div><div><b class="vdp"></b><span>de mont\xE9e</span></div></div>
<div class="vprof" role="slider" tabindex="0" aria-label="Position sur le parcours" aria-valuemin="0" aria-valuemax="100"><svg preserveAspectRatio="none" viewBox="0 0 1000 100"><defs><linearGradient id="vgr"><stop offset="0" stop-color="#ff5fae"/><stop class="vst" offset="0" stop-color="#ff5fae"/><stop class="vst" offset="0" stop-color="#fff" stop-opacity=".34"/></linearGradient></defs><path fill="url(#vgr)"/></svg><i></i></div>
<div class="vcmd"><button class="vplay" data-a="play"></button><label class="vvit"><span class="vvt"><b class="vv"></b><i class="vva"></i></span><input type="range" min="0" max="1000" aria-label="Vitesse"></label></div></div>
<div class="vaide" role="status"></div><div class="vcharge" role="status"><b>${Jc(i.nom)}</b><span class="vmsg">Pr\xE9paration du paysage\u2026</span><div class="vjauge"><i></i></div><button data-a="x" class="vann">Annuler</button></div>
<div class="vfin" hidden><b>${i.trail.mien?"Itin\xE9raire termin\xE9":"Boucle termin\xE9e"}</b><span class="vres"></span><span class="vren"></span><div><button data-a="re">Revivre</button><button data-a="x" class="g">Quitter</button></div></div>`}async function Rv(i){Tr&&Tr.fermer();let e=window.VIVRE_D,t=document.createElement("div"),n=M=>t.querySelector(M),s=matchMedia("(pointer:coarse)").matches||i.petit,r=i.niveau==="low"||(navigator.deviceMemory||4)<=2,o=matchMedia("(prefers-reduced-motion:reduce)").matches;if(!document.getElementById("vcss")){let M=document.createElement("style");M.id="vcss",M.textContent=ju+Nh,document.head.append(M)}t.id="vivre",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","Vivre l\u2019exp\xE9rience : "+i.nom),t.innerHTML=Cv(i),document.body.append(t);let a=document.activeElement,l=[...document.body.children].filter(M=>M!==t&&!M.inert&&!/SCRIPT|STYLE/.test(M.tagName));l.forEach(M=>M.inert=!0),n(".vann").focus();let c={heure:"jour",meteo:"auto",v:12,son:!0,bouge:!o,...i.prefs};delete c.saison,["matin","jour","soir","nuit"].includes(c.heure)||(c.heure="jour"),c.meteo="auto";let u=!1,d=0,h={},v=()=>{if(u)throw new Error("ferm\xE9")},E=c.son?Xc():null;E&&E.actif(!0);let T=Tr={box:t,R:h,fermer(){if(!u){u=!0,cancelAnimationFrame(d),Tr=null,T.a&&T.a.fermer();for(let[M,_,F,P]of y)M.removeEventListener(_,F,P);document.fullscreenElement&&T.plein&&document.exitFullscreen().catch(()=>{}),T.veille&&T.veille.release().catch(()=>{}),h.r&&(h.scene.traverse(M=>{if(M.geometry&&M.geometry.dispose(),M.material){for(let _ of Object.values(M.material.uniforms||{}))_.value&&_.value.isTexture&&_.value.dispose();M.material.dispose()}}),h.im&&h.im.fermer(),h.r.dispose(),h.r.forceContextLoss()),t.remove(),l.forEach(M=>M.inert=!1),a&&a.focus&&a.focus({preventScroll:!0}),delete c.avant,i.fin&&i.fin({...c})}}},y=[],f=(M,_,F,P)=>{M.addEventListener(_,F,P),y.push([M,_,F,P])};T.a=E,f(t,"click",M=>{M.target.closest('[data-a="x"]')&&T.fermer()}),f(document,"keydown",M=>{M.key==="Escape"&&!document.fullscreenElement&&(M.preventDefault(),M.stopPropagation(),T.fermer())},!0);try{await A()}catch(M){if(u)return;throw console.error(M),T.fermer(),M}async function A(){let M=0,_=async(Z,me)=>{v(),(h.temps=h.temps||[]).push([Z||"\xB7",Math.round(performance.now())]),Z&&(n(".vmsg").textContent=Z),M=me,n(".vjauge i").style.width=me*100+"%",await kh(),await new Promise(H=>requestAnimationFrame(H)),v()};await _("Pr\xE9paration du paysage\u2026",.04);let F=n(".vc"),P=h.r=new ya({canvas:F,antialias:!1,powerPreference:"high-performance",stencil:!1});P.setClearColor(10467016),P.shadowMap.enabled=!0,P.shadowMap.type=wo,P.info.autoReset=!1,P.outputColorSpace=di;let N=h.im=r?null:lh(P,s);Qu(!!N);let m=h.scene=new Ji,g=h.cam=new vn(66,1,.22,9e4),p=i.r3.far,b=Z=>Z.reduce((me,H)=>me+H,1),R=h.W=await Yu({bounds:i.bounds,relief:e.relief,vec:i.vec,bati:e.batiments,trail:i.trail,ruisseaux:e.ruisseaux}),j=R.z0;await _("Le relief\u2026",.16);{let[Z,me]=p.n,H=b(Z),be=b(me),Ve=H*be,Le=await zi(Xn(p.h)),st=new Float32Array(Ve),ht=(ot,lt,dt)=>Array.from({length:dt+1},(It,Bt)=>ot+(lt-ot)*Bt/dt),vt=(ot,lt)=>lt.flatMap((dt,It)=>ht(ot[It],ot[It+1],dt).slice(It?1:0)),Mt=vt([R.X(p.box[0]),-R.WX/2,R.WX/2,R.X(p.box[2])],Z),ft=vt([R.Z(p.box[3]),-R.WZ/2,R.WZ/2,R.Z(p.box[1])],me),rt=(ot,lt,dt)=>ot>=Z[0]+dt&&ot<=Z[0]+Z[1]-dt&&lt>=me[0]+dt&&lt<=me[0]+me[1]-dt,wt=new Int32Array(Ve);for(let ot=0,lt=0;ot<be;ot++)for(let dt=0;dt<H;dt++,lt++){let It=Le[lt]|Le[lt+Ve]<<8,Bt=It&1?-(It+1>>1):It>>1;wt[lt]=lt?Bt+(dt?wt[lt-1]:0)+(ot?wt[lt-H]:0)-(dt&&ot?wt[lt-H-1]:0):p.z,st[lt]=wt[lt]-j-(rt(dt,ot,1)?45:0)}R.far={xs:Mt,zs:ft,us:p.uv[0],vs:p.uv[1],HF:st,keep:(ot,lt)=>!(rt(ot,lt,2)&&rt(ot+1,lt+1,2))}}let C={low:r,small:s,Q:Ch(),budget:s?3:4},[V,...L]=await Promise.all([Ev(i.base,e.sols,s||r?512:1024),Mi(i.photo.ete.src),Mi(i.photo.hiver.src),Mi(i.photo.hiver.far),Mi(i.modele),Mi(i.base+"arbres_hiver.webp",!0)]);await _("Les sentiers\u2026",.42);let z=(Z,me=qt,H=!1,be=!1)=>{let Ve=new Qt(Z);return Ve.flipY=H,Ve.colorSpace=me,Ve.generateMipmaps=!0,Ve.minFilter=rn,Ve.anisotropy=4,be&&(Ve.wrapS=Ve.wrapT=fi),Ve.needsUpdate=!0,Ve},B={sol:z(L[1]),loin:z(L[2]),mod:z(L[3],on),arbres:z(L[4],qt,!0)};C.sols=V;let O=Sh(R,m,C);C.plans=O.P,C.E=Rh(R,C);let X=Z=>Math.log(Math.tan(Math.PI/4+Z*Bh/2)),[[te],[U]]=i.bounds;C.merc=4*((X(U)-X((te+U)/2))/(X(U)-X(te))-.5),C.veg=rh(L[0]);let q={};await Promise.all(["oak","ash","aspen","pine"].map(async Z=>q["feuille_"+Z]=z(await Mi(`${i.base}feuille_${Z}.webp`,!0),qt,!0)).concat(["oak","birch","pine"].map(async Z=>q["ecorce_"+Z]=z(await Mi(`${i.base}ecorce_${Z}.webp`,!0),qt,!0,!0)))),C.tex=Z=>q[Z],C.data=e.arbres,await _("",.5);let K=h.om=Tv(R);Ze.uOm.value=K.t,Ze.uOmS.value.set(R.WX,R.WZ);let se=Lh(R,C);se.uniforms.Dt.value=B.mod,C.uB=se.uniforms.uB;let re=Ph(R,se,m,C),W=Ih(R,m,C);await _("Les arbres\u2026",.58);let ee=await oh(R,m,C);await _("La ville\u2026",.66);let oe=_h(R,m,C,O),x=Th(R,m,C),G=Ah(R,m,C),I=ah(R,m,C),w=ch(R,m,C),ne=th(m,C.Q),Q=nh(m,r?120:s?260:600,r?900:s?2600:7e3),$=uh(R,m,C),ie=Av(m),k=ih(m,r?4:9),he=new fr(16777215,1),ge=r?18:34;he.castShadow=!0,he.shadow.mapSize.setScalar(r?1024:2048),Object.assign(he.shadow.camera,{left:-ge,right:ge,top:ge,bottom:-ge,near:1,far:260}),he.shadow.bias=-6e-4,he.shadow.normalBias=.035,he.shadow.radius=2.2,m.add(he,he.target),$.mode(c.meteo,!0),C.uPix=Q.uPix,C.fige=i.fige;let xe=await sh(R,m,C,e.animaux,{arbre:(Z,me,H)=>ee.proche(Z,me,H),decor:(Z,me,H)=>O.decor(Z,me,H),son:(...Z)=>{T.a&&T.a.bete(...Z)}});Object.assign(h,{an:xe,me:$,te:re,ar:ee,vi:O,nu:oe,ea:x,vo:G,he:I,ro:w,ci:ne,pa:Q,co:ie,sol:he,q:C,ms:se}),se.uniforms.Ph.value=B.sol;for(let Z of I.L)Z.m.uniforms.Ph.value=B.sol;W.uniforms.map.value=B.loin,ee.hiver(B.arbres);let Fe=()=>{Ku(c.heure),K.maj(),c.heure!=="nuit"&&(c.avant=c.heure);let Z=n('[data-a="nuit"]'),me=c.heure==="nuit";Z.innerHTML=Bi(me?"soleil":"lune"),Z.setAttribute("aria-label",me?"Revenir au jour":"Voir de nuit"),Z.setAttribute("aria-pressed",me),k.o.visible=!me,t.dataset.heure=c.heure,t.querySelectorAll("[data-he]").forEach(H=>H.setAttribute("aria-pressed",H.dataset.he===c.heure)),t.querySelectorAll("[data-me]").forEach(H=>H.setAttribute("aria-pressed",H.dataset.me===c.meteo)),t.querySelectorAll("[data-mo]").forEach(H=>H.setAttribute("aria-pressed",H.dataset.mo==="1"===c.bouge))},Y=i.trail.pts,D=Y.length,le=[0],ye=[0];for(let Z=1;Z<D;Z++){let me=Y[Z-1],H=Y[Z];le.push(le[Z-1]+Math.hypot((H[1]-me[1])*R.KX,(H[0]-me[0])*R.KY))}{let Z=Y[0][2];for(let H=1;H<D;H++){let be=Y[H][2]-Z,Ve=ye[H-1];be>3?(Ve+=be,Z=Y[H][2]):be<-3&&(Z=Y[H][2]),ye.push(Ve)}let me=i.trail.up/(ye[D-1]||1);for(let H=0;H<D;H++)ye[H]*=me}let Ce=le[D-1],we=Z=>{let me=Z*Ce,H=0,be=D-1;for(;be-H>1;){let Le=H+be>>1;le[Le]<=me?H=Le:be=Le}let Ve=(me-le[H])/(le[be]-le[H]||1);return{alt:R.at(R.py,Z*(R.N-1))+j,mon:Ee(ye[H],ye[be],Ve)}},tt=1e9,De=-1e9;for(let Z of R.py)tt=Math.min(tt,Z+j),De=Math.max(De,Z+j);let ke="";for(let Z=0;Z<=240;Z++)ke+=`${Z?"L":"M"}${(Z/.24).toFixed(1)} ${(94-84*(we(Z/240).alt-tt)/(De-tt||1)).toFixed(1)}`;t.querySelectorAll(".vprof path").forEach(Z=>Z.setAttribute("d",ke+"L1000 100L0 100Z"));let ue=h.E={s:0,v:0,joue:!1,ph:0,cap:0,tang:0,rx:0,ry:0,rg:0,rh:0,t:0,d:0,eff:.4,dpr:1,fini:!1,tire:!1},ze=Z=>{let me=R.at(R.px,Z-.7),H=R.at(R.pz,Z-.7),be=R.at(R.px,Z+7),Ve=R.at(R.pz,Z+7);return Math.atan2(be-me,-(Ve-H))},Oe=(Z,me)=>((me-Z+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,Re=new ve,Xe=Z=>(R.at(R.py,Z+9)-R.at(R.py,Z-3))/12,Ie=Z=>Ge(Math.atan(Z)*.62,-.21,.24)-.04;ue.cap=ze(0),ue.tang=Ie(Xe(0));let it=Z=>{let me=ue.s,H=c.bouge?1-ct(16,34,ue.v*3.6):0,be=1-Math.exp(-Z*(2.2+ue.v*.35));ue.cap+=Oe(ue.cap,ze(me))*(Z?be:1);let Ve=Xe(me);ue.tang=Ee(ue.tang,Ie(Ve),Z?1-Math.exp(-Z*2.2):1),!ue.tire&&ue.v>.3&&ue.t-(ue.lache||0)>1.6&&(ue.rx*=Math.exp(-Z*.9),ue.ry*=Math.exp(-Z*.9));let Le=Ge(ue.v/2.4,0,1)*H,st=R.at(R.px,me),ht=R.at(R.pz,me),vt=R.at(R.py,me),Mt=Math.cos(ue.cap),ft=Math.sin(ue.cap),rt=Math.sin(ue.ph)*.022*Le;return Re.set(st+Mt*rt,vt+1.64+(Math.abs(Math.cos(ue.ph))-.6)*.062*Le+Math.sin(ue.t*1.3)*.004,ht+ft*rt),g.position.copy(Re),g.rotation.order="YXZ",g.rotation.set(Ge(ue.tang+ue.ry+ue.rh+Math.sin(ue.ph*2+.6)*.0042*Le,-1.35,1.35),-(ue.cap+ue.rx+ue.rg)+Math.sin(ue.ph)*.0035*Le,-Math.sin(ue.ph)*.0045*Le+Ge(ue.vir||0,-.05,.05)*(c.bouge?1:0)),g.updateMatrixWorld(),Ze.uEye.value.copy(Re),Ve},pe=Z=>{let me=Math.sin(ue.cap),H=-Math.cos(ue.cap);C.E.maj(Re.x,Re.z,me,H),re.maj(Re,Z);let be=ee.maj(Re,.1,Z,h.vue||1);I.maj(Re,me,H),r||w.maj(Re),k.maj(Re);let Ve=O.maj(Re,Z,r?1800:s?5200:14e3,C.budget,h.vue||1);if(oe.maj(Re,me,H,Z),O.n!==h.jn&&(Z||!Ve)){h.jn=O.n;let Le=[];for(let[,st]of O.cache())Le.push(...st.q.sapins);ee.jardins(Le)}return x.maj(Re),G.maj(Re,Z),re.todo+be+Ve};h.va=(Z,me)=>{ue.s=Ge(Z,0,.9999)*R.N,ue.cap=ze(ue.s),ue.rx=ue.ry=0,ue.tang=Ie(Xe(ue.s)),it(0),pe(me!==!1)};let He=n(".vlab"),je=i.peaks.map(Z=>{let me=document.createElement("div");me.innerHTML=`<b>${Jc(Z[2])}</b><span>${ni(Z[3])} m</span>`,me.hidden=!0,He.append(me);let H=R.X(Z[1]),be=R.Z(Z[0]),Ve=Math.abs(H)<R.WX/2&&Math.abs(be)<R.WZ/2;return{e:me,x:H,z:be,y:Ve?R.vite(H,be):Z[3]-j,vu:!1}}),Ye=new ve,Ue=0,Pe=()=>{for(let Z of je){let me=Math.hypot(Z.x-Re.x,Z.z-Re.z);Z.d=me,Z.vu=me>250&&me<16e3&&!$.cache(Z.x,Z.y,Z.z,Re);for(let H=1;H<60&&Z.vu;H++){let be=(H/60)**1.6,Ve=Ee(Re.x,Z.x,be),Le=Ee(Re.z,Z.z,be);Math.abs(Ve)<R.WX/2&&Math.abs(Le)<R.WZ/2&&R.vite(Ve,Le)>Ee(Re.y,Z.y+6,be)+1&&(Z.vu=!1)}}},Ke=()=>{let Z=t.clientWidth,me=t.clientHeight,H=[];for(let be of[...je].sort((Ve,Le)=>Ve.d-Le.d)){let Ve=be.vu;if(Ve&&(Ye.set(be.x,be.y+4,be.z).project(g),Ve=Ye.z<1&&Math.abs(Ye.x)<.96&&Ye.y<.8&&Ye.y>-.5,Ve)){let Le=(Ye.x+1)/2*Z,st=(1-Ye.y)/2*me;Le<64||Le>Z-64||H.some(ht=>Math.abs(ht[0]-Le)<104&&Math.abs(ht[1]-st)<40)?Ve=!1:(H.push([Le,st]),be.e.style.transform=`translate(${Le.toFixed(1)}px,${st.toFixed(1)}px) translate(-50%,-100%)`)}be.e.hidden=!Ve}},ce=n(".vvit input"),_e=n(".vplay"),Me=n(".vprof"),Ne=Z=>{c.v=Ge(Z,Ar,Zc),ce.value=Math.round(Gh(c.v)*1e3),n(".vv").textContent=ni(c.v<10?Math.round(c.v*2)/2:Math.round(c.v))+" km/h",n(".vva").textContent=wv(c.v),ce.setAttribute("aria-valuetext",n(".vv").textContent),ce.style.setProperty("--p",Gh(c.v)*100+"%")},Be=Z=>{if(Z&&ue.fini){ue.fini=!1,n(".vfin").hidden=!0,h.va(0),xe.saute();for(let me in xe.vus)xe.vus[me]=0;h.cp&&h.cp.depart()}ue.joue=Z,_e.innerHTML=Bi(Z?"stop":"play"),_e.setAttribute("aria-label",Z?"Pause":"Reprendre"),We(),Z&&navigator.wakeLock&&!T.veille&&navigator.wakeLock.request("screen").then(me=>{T.veille=me,me.addEventListener("release",()=>T.veille=null)}).catch(()=>{}),!Z&&T.veille&&T.veille.release().catch(()=>{})},Te=(Z,me=5e3)=>{h.cp&&(me=h.cp.patience(me));let H=n(".vaide");H.textContent=Z,H.classList.add("on"),clearTimeout(Te.h),Te.h=setTimeout(()=>H.classList.remove("on"),me)},Ae=performance.now(),We=()=>{Ae=performance.now(),t.classList.remove("calme")},Je=()=>{let Z=n('[data-a="son"]'),me=!!(T.a&&T.a.on);Z.innerHTML=Bi(me?"son":"muet"),Z.setAttribute("aria-label",me?"Couper le son":"Activer le son")};Object.assign(h,{setV:Ne,joue:Be,P:c,aide:Te}),f(ce,"input",()=>{Ne(Sv(ce.value/1e3)),We()}),f(t,"click",Z=>{let me=Z.target.closest("button");if(!me)return;let H=me.dataset.a;if(We(),H==="play")Be(!ue.joue);else if(H==="re")Be(!0),_e.focus();else if(H==="son")T.a||(T.a=Xc()),T.a&&T.a.actif(!T.a.on),c.son=!!(T.a&&T.a.on),Je();else if(H==="plein")document.fullscreenElement?document.exitFullscreen():t.requestFullscreen?t.requestFullscreen({navigationUI:"hide"}).then(()=>T.plein=!0).catch(()=>Te("Le plein \xE9cran n\u2019est pas disponible ici.")):Te("Le plein \xE9cran n\u2019est pas disponible ici.");else if(H==="regl"){let be=n(".vregl");be.hidden=!be.hidden,me.setAttribute("aria-expanded",!be.hidden)}else H==="nuit"?(c.heure=c.heure==="nuit"?c.avant||"jour":"nuit",Fe(),oe.maj(Re,Math.sin(ue.cap),-Math.cos(ue.cap),!0)):me.dataset.he?(c.heure=me.dataset.he,Fe(),oe.maj(Re,Math.sin(ue.cap),-Math.cos(ue.cap),!0)):me.dataset.me?(c.meteo=me.dataset.me,$.mode(c.meteo),Fe()):me.dataset.mo&&(c.bouge=me.dataset.mo==="1",Fe())});let nt=Z=>{h.va(Ge(Z,0,.999),!1),xe.saute(),h.cp&&h.cp.saute(),ue.fini=!1,n(".vfin").hidden=!0,tn(!0),We();let me=n(".vfade");me.classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>me.classList.remove("on"))),Pe()},at=!1,mt=Z=>{let me=Me.getBoundingClientRect();return Ge((Z.clientX-me.left)/me.width,0,.999)};f(Me,"pointerdown",Z=>{at=!0,Me.setPointerCapture(Z.pointerId),nt(mt(Z))}),f(Me,"pointermove",Z=>{at&&nt(mt(Z))});for(let Z of["pointerup","pointercancel"])f(Me,Z,()=>at=!1);f(Me,"keydown",Z=>{let me={ArrowRight:.01,ArrowUp:.01,ArrowLeft:-.01,ArrowDown:-.01,PageUp:.1,PageDown:-.1}[Z.key];me&&(Z.preventDefault(),Z.stopPropagation(),nt(ue.s/R.N+me))});let ut=null;f(F,"pointerdown",Z=>{ut=[Z.clientX,Z.clientY,0,t.classList.contains("calme")||!n(".vregl").hidden],ue.tire=!0,F.setPointerCapture(Z.pointerId),We(),n(".vregl").hidden=!0,n('[data-a="regl"]').setAttribute("aria-expanded","false")}),f(F,"pointermove",Z=>{if(!ut){Z.pointerType==="mouse"&&We();return}let me=.0042*(s?1.25:1),H=Z.clientX-ut[0],be=Z.clientY-ut[1];ut=[Z.clientX,Z.clientY,ut[2]+Math.abs(H)+Math.abs(be),ut[3]],ue.rx=Ge(ue.rx-H*me,-Math.PI,Math.PI),ue.ry=Ge(ue.ry+be*me,-1.2,1.2)});for(let Z of["pointerup","pointercancel"])f(F,Z,()=>{ut&&ut[2]<5&&!ut[3]&&Z==="pointerup"&&Be(!ue.joue),ut=null,ue.tire=!1,ue.lache=ue.t});f(document,"keydown",Z=>{if(Z.target.closest&&Z.target.closest("input,.vprof"))return;let me=Z.key;if(me===" "&&Z.target.tagName!=="BUTTON")Be(!ue.joue);else if(me==="ArrowUp"||me==="+")Ne(c.v*1.15);else if(me==="ArrowDown"||me==="-")Ne(c.v/1.15);else if(me==="ArrowLeft"||me==="ArrowRight")ue.rx=Ge(ue.rx+(me==="ArrowLeft"?-.14:.14),-Math.PI,Math.PI),ue.lache=ue.t;else return;Z.preventDefault(),We()}),f(t,"pointerdown",()=>{T.a&&T.a.on&&T.a.c.state!=="running"&&T.a.c.resume()},!0),t.requestFullscreen||(n('[data-a="plein"]').hidden=!0),f(document,"visibilitychange",()=>{document.hidden&&ue.joue&&Be(!1),T.a&&c.son&&T.a.actif(!document.hidden)}),f(F,"webglcontextlost",Z=>{Z.preventDefault(),u||(T.fermer(),i.souci&&i.souci("La vue 3D s\u2019est interrompue : la m\xE9moire graphique est pleine. Relancez-la, ou essayez sur un autre appareil."))});let Ot=()=>{let Z=t.clientWidth,me=t.clientHeight;if(Z){if(h.max=Math.min(devicePixelRatio||1,s?1.6:2),P.setPixelRatio(h.max*ue.dpr),P.setSize(Z,me,!1),N){let H=P.getDrawingBufferSize(new bt);N.taille(H.x,H.y)}g.aspect=Z/me,g.fov=g.fovB=Z>me?58:72,g.updateProjectionMatrix(),O.px.value=Q.uPix.value=me*h.max*ue.dpr/Math.tan(g.fov*Bh/2)}};f(window,"resize",Ot),h.taille=Ot;let gt=0,qe=0,pt=Z=>{if(!(i.fige||document.hidden))if(Z>30?(gt++,qe=0):(qe++,gt=Math.max(0,gt-.5)),gt>24&&ue.dpr>.5)ue.dpr=Math.max(.5,ue.dpr*.85),gt=0,Ot();else if(gt>40&&(h.vue||1)>.5){h.vue=(h.vue||1)-.25;for(let me of I.L)me.m.uniforms.uD.value*=.8;gt=0}else qe>500&&Z<13&&ue.dpr<1&&(ue.dpr=Math.min(1,ue.dpr*1.12),qe=0,Ot())},At=t.querySelectorAll(".vst"),tn=()=>{let Z=ue.s/R.N,me=we(Z),H=(R.at(R.py,ue.s+25)-R.at(R.py,ue.s-25))/50*100;n(".vkm").textContent=ni(Z*i.km,2)+" km",n(".valt").textContent=ni(Math.round(me.alt))+" m",n(".vpen").textContent=(H>.5?"+":H<-.5?"\u2212":"")+Math.abs(Math.round(H))+" %",n(".vdp").textContent=ni(Math.round(me.mon))+" m",Me.style.setProperty("--p",Z*100+"%");for(let be of At)be.setAttribute("offset",Z);Me.setAttribute("aria-valuenow",Math.round(Z*100)),Me.setAttribute("aria-valuetext",`${ni(Z*i.km,1)} km sur ${ni(i.km,1)}`),n(".vsur").textContent={0:"",1:"Chemin",2:"Rue",3:"Avenue"}[R.sol[ue.s|0]]||(R.ville(Re.x,Re.z)<.1?"Sentier":"Chemin")},jt=0,_n=0,S=99,J=0,ae=.3,fe={ville:0},de=Z=>{let me=jt?Math.max(0,Z-jt):16;jt=Z;let H=Math.min(me,100)/1e3;ue.t+=H,Ze.uTime.value+=H;let be=ue.joue&&!ue.fini?c.v/3.6*Ge(1-Math.max(0,ue.pe||0)*(c.v<20?1.1:.25),.45,1.1):0;ue.v=Ee(ue.v,be,1-Math.exp(-H*1.8)),ue.v<.02&&!be&&(ue.v=0);let Ve=ue.cap;if(ue.s+=ue.v*H,ue.s>=R.N-1&&(ue.s=R.N-1,!ue.fini&&ue.joue)){ue.fini=!0,Be(!1),n(".vres").textContent=`${ni(i.km,1)} km et ${ni(i.trail.up)} m de mont\xE9e.`;{let lt=Object.keys(Vc).filter(dt=>xe.vus[dt]).map(dt=>xe.vus[dt]+Vc[dt][xe.vus[dt]>1?1:0]);n(".vren").textContent=lt.length?"Rencontres : "+lt.join(", ")+".":"",h.cp&&(n(".vren").textContent=h.cp.arrivee()+" "+n(".vren").textContent)}n(".vfin").hidden=!1,n(".vfin button").focus()}ue.pe=it(H),ue.vir=Ee(ue.vir||0,H?-Oe(Ve,ue.cap)/H*.035:0,1-Math.exp(-H*3));let Le=ue.v*3.6,st=Le<1?0:Le<7?Ee(1.5,2,Ge((Le-3)/4,0,1)):Ee(2.65,3.05,Ge((Le-7)/12,0,1)),ht=Math.floor(ue.ph/Math.PI+.5);ue.ph+=st*Math.PI*H;let vt=Math.floor(ue.ph/Math.PI+.5);if(vt!==ht&&T.a&&Le<34){let lt=ue.eff>.75?2:3;ue.v>.5&&vt%lt===0&&T.a.respire(Ge(ue.eff*1.25-.15,.15,1.2),(vt/lt|0)%2===0)}ue.eff=Ee(ue.eff,Ge(Le/24+Math.max(0,ue.pe)*2.6+.08,0,1.1),1-Math.exp(-H*.12)),ie.G.position.set(Re.x-Math.sin(ue.cap)*.12,Re.y-1.64,Re.z+Math.cos(ue.cap)*.12),ie.G.rotation.y=-ue.cap,ie.maj(ue.ph,Ge(ue.v/2.2,0,1));let Mt=Ze.uSun.value,ft=Math.sin(ue.cap+ue.rx+ue.rg),rt=-Math.cos(ue.cap+ue.rx+ue.rg),wt=2*ge/he.shadow.mapSize.x,ot=he.shadow.camera;Ye.set(Re.x+ft*ge*.62,Re.y-1,Re.z+rt*ge*.62),he.position.copy(Ye).addScaledVector(Mt,120),he.target.position.copy(Ye),he.updateMatrixWorld(),he.target.updateMatrixWorld();{let lt=new ve(0,1,0).cross(Mt).normalize(),dt=Mt.clone().cross(lt),It=Ye.dot(lt),Bt=Ye.dot(dt),Et=Math.round(It/wt)*wt-It,Gt=Math.round(Bt/wt)*wt-Bt;for(let Vt of[he.position,he.target.position])Vt.addScaledVector(lt,Et).addScaledVector(dt,Gt)}xe.maj(H,ue,Re);{let lt=xe.cible,dt=lt&&c.bouge&&!ue.tire&&Math.abs(ue.rx)<.3&&lt.d<42&&Math.abs(lt.g)<1.15?ct(38,24,lt.d)*ct(1.2,.9,Math.abs(lt.g)):0,It=g.aspect<1?.62:.42,Bt=H?1-Math.exp(-H*1.9):0;ue.rg=Ee(ue.rg,dt?Ge(lt.g*.85,-It,It)*dt:0,Bt),ue.rh=Ee(ue.rh,dt?Ge(Math.atan2(lt.y-Re.y,lt.d)-ue.tang,-.16,.16)*.6*dt:0,Bt);let Et=Ee(ue.zo||0,dt,Bt);Math.abs(Et-(ue.zo||0))>1e-4&&g.fovB&&(ue.zo=Et,g.fov=g.fovB*(1-(g.aspect<1?.3:.24)*Et),g.updateProjectionMatrix())}if(h.cp&&h.cp.maj(H,J),$.maj(H,Re,ue.joue),Q.maj($.neige),ue.lum!==void 0&&(ue.ex=Ee(ue.ex===void 0||!H||i.fige?ue.lum:ue.ex,ue.lum,1-Math.exp(-H*.7)),Ze.uAir.value.y=Ze.ex*Ee(Ee(c.heure==="nuit"?1.12:1.75,1,$.couvert),1,ue.ex)),c.heure==="nuit"?(g.getWorldDirection(Ye),Ye.y-=.1*(1-.9*(ue.zo||0)),Ye.normalize(),ue.lampe=Ee(ue.lampe??1,Ee(1,.16,Ge(J*1.6,0,1)),H?1-Math.exp(-H):1),Ze.uLampe.value.set(Ye.x,Ye.y,Ye.z,ue.lampe*.62)):Ze.uLampe.value.w=0,pe(!1),Z-Ue>450){Ue=Z,Pe(),S=x.proche(Re.x,Re.z),J=R.ville(Re.x,Re.z),ue.lum=K.at(Re.x,Re.z);let lt=C.veg(R,Re.x,Re.z);ae=Math.max(lt.bois,J*.5)}Ke(),Z-_n>120&&(_n=Z,tn()),T.a&&T.a.maj({v:ue.v,vent:Ge((Re.y+j-1500)/900+.3,.15,1)*(1-ae*.5),arbres:ae,ville:J,eau:S,nuit:c.heure==="nuit",neige:$.neige,t:ue.t},H),P.info.reset(),N?N.rendre(m,g):P.render(m,g),jt&&Z-(h.debut||Z)>2500&&pt(me),ue.joue&&performance.now()-Ae>4200&&n(".vregl").hidden&&!t.querySelector(".vbas:hover")&&!ue.tire&&t.classList.add("calme")};h.image=de,h.regler=Fe;try{h.cp=await zh(i,{W:R,scene:m,q:C,E:ue,cam:g,box:t,P:c,an:xe,eye:Re})}catch(Z){console.error(Z)}v(),Fe(),Ot(),Ne(c.v),Je(),it(0),C.E.maj(Re.x,Re.z,Math.sin(ue.cap),-Math.cos(ue.cap));let Se=C.budget;C.budget=60;for(let Z=0;Z<400;Z++){let me=pe(!1);if(!me)break;Z%3===0&&await _(me>60?"Les arbres\u2026":"Derniers d\xE9tails\u2026",Math.min(.95,.7+Z*.012))}if(C.budget=Se,Pe(),await _("Derniers d\xE9tails\u2026",.97),P.compileAsync&&await Promise.race([P.compileAsync(m,g),new Promise(Z=>setTimeout(Z,2e4))]),v(),de(performance.now()),tn(),v(),n(".vcharge").classList.add("off"),setTimeout(()=>n(".vcharge")&&n(".vcharge").remove(),900),Be(!i.fige),h.cp&&!i.fige&&h.cp.depart(),_e.focus({preventScroll:!0}),jt=0,h.debut=performance.now(),i.fige||Te(s?"Glissez pour regarder autour de vous. Touchez l\u2019\xE9cran pour faire une pause.":"Glissez pour regarder autour de vous. Espace : pause. Fl\xE8ches haut et bas : vitesse.",6500),!i.fige){let Z=me=>{u||(d=requestAnimationFrame(Z),document.hidden?jt=0:de(me))};d=requestAnimationFrame(Z)}T.pret=!0,i.pret&&i.pret()}return T}window.Vivre={ouvrir:Rv,get session(){return Tr}};})();
