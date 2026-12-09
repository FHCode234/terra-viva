(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,P=35842,F=35843,I=36196,ie=37492,ae=37496,oe=37488,L=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,ve=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,De=36284,Oe=36285,ke=36286,Ae=2300,je=2301,R=2302,Me=2303,Ne=2400,Pe=2401,z=2402,Fe=3200,Ie=`srgb`,B=`srgb-linear`,V=`linear`,Le=`srgb`,Re=7680,ze=35044,Be=2e3;function Ve(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function He(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ue(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function We(){let e=Ue(`canvas`);return e.style.display=`block`,e}var Ge={};function Ke(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Je(...e){let t=e.join(` `);t in Ge||(Ge[t]=!0,H(...e))}function Ye(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Xe={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Ze=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Qe=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),$e=Math.PI/180,et=180/Math.PI;function tt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Qe[e&255]+Qe[e>>8&255]+Qe[e>>16&255]+Qe[e>>24&255]+`-`+Qe[t&255]+Qe[t>>8&255]+`-`+Qe[t>>16&15|64]+Qe[t>>24&255]+`-`+Qe[n&63|128]+Qe[n>>8&255]+`-`+Qe[n>>16&255]+Qe[n>>24&255]+Qe[r&255]+Qe[r>>8&255]+Qe[r>>16&255]+Qe[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function nt(e,t){return(e%t+t)%t}function rt(e,t,n){return(1-n)*e+n*t}function it(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function at(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ot(e,t){if(t.constructor===Float32Array)return e;let n=at(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function st(e,t){if(t.constructor===Float32Array)return e;let n=at(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ct=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ut.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ut.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lt.copy(this).projectOnVector(e),this.sub(lt)}reflect(e){return this.sub(lt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lt=new K,ut=new ct,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Je(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(dt.makeScale(e,t)),this}rotate(e){return Je(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(dt.makeRotation(-e)),this}translate(e,t){return Je(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(dt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dt=new q,ft=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pt=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mt(){let e={enabled:!0,workingColorSpace:B,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=gt(e.r),e.g=gt(e.g),e.b=gt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=_t(e.r),e.g=_t(e.g),e.b=_t(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?V:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[B]:{primaries:t,whitePoint:r,transfer:V,toXYZ:ft,fromXYZ:pt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:r,transfer:Le,toXYZ:ft,fromXYZ:pt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),e}var ht=mt();function gt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function _t(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var vt,yt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vt===void 0&&(vt=Ue(`canvas`)),vt.width=e.width,vt.height=e.height;let t=vt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=vt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ue(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=gt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(gt(t[e]/255)*255):t[e]=gt(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},bt=0,xt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bt++}),this.uuid=tt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(St(r[t].image)):e.push(St(r[t]))}else e=St(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function St(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?yt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var Ct=0,wt=new K,Tt=class r extends Ze{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ct++}),this.uuid=tt(),this.name=``,this.source=new xt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wt).x}get height(){return this.source.getSize(wt).y}get depth(){return this.source.getSize(wt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tt.DEFAULT_IMAGE=null,Tt.DEFAULT_MAPPING=300,Tt.DEFAULT_ANISOTROPY=1;var Et=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dt=class extends Ze{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Tt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new xt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ot=class extends Dt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},kt=class extends Tt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},At=class extends Tt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},jt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Mt.setFromMatrixColumn(e,0).length(),i=1/Mt.setFromMatrixColumn(e,1).length(),a=1/Mt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pt,e,Ft)}lookAt(e,t,n){let r=this.elements;return Rt.subVectors(e,t),Rt.lengthSq()===0&&(Rt.z=1),Rt.normalize(),It.crossVectors(n,Rt),It.lengthSq()===0&&(Math.abs(n.z)===1?Rt.x+=1e-4:Rt.z+=1e-4,Rt.normalize(),It.crossVectors(n,Rt)),It.normalize(),Lt.crossVectors(Rt,It),r[0]=It.x,r[4]=Lt.x,r[8]=Rt.x,r[1]=It.y,r[5]=Lt.y,r[9]=Rt.y,r[2]=It.z,r[6]=Lt.z,r[10]=Rt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Mt.set(r[0],r[1],r[2]).length(),o=Mt.set(r[4],r[5],r[6]).length(),s=Mt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Nt.copy(this);let c=1/a,l=1/o,u=1/s;return Nt.elements[0]*=c,Nt.elements[1]*=c,Nt.elements[2]*=c,Nt.elements[4]*=l,Nt.elements[5]*=l,Nt.elements[6]*=l,Nt.elements[8]*=u,Nt.elements[9]*=u,Nt.elements[10]*=u,t.setFromRotationMatrix(Nt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Be,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Be,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mt=new K,Nt=new jt,Pt=new K(0,0,0),Ft=new K(1,1,1),It=new K,Lt=new K,Rt=new K,zt=new jt,Bt=new ct,Vt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bt.setFromEuler(this),this.setFromQuaternion(Bt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vt.DEFAULT_ORDER=`XYZ`;var Ht=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Ut=0,Wt=new K,Gt=new ct,Kt=new jt,qt=new K,Jt=new K,Yt=new K,Xt=new ct,Zt=new K(1,0,0),Qt=new K(0,1,0),$t=new K(0,0,1),en={type:`added`},tn={type:`removed`},nn={type:`childadded`,child:null},rn={type:`childremoved`,child:null},an=class e extends Ze{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ut++}),this.uuid=tt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new Vt,r=new ct,i=new K(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new jt},normalMatrix:{value:new q}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ht,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gt.setFromAxisAngle(e,t),this.quaternion.multiply(Gt),this}rotateOnWorldAxis(e,t){return Gt.setFromAxisAngle(e,t),this.quaternion.premultiply(Gt),this}rotateX(e){return this.rotateOnAxis(Zt,e)}rotateY(e){return this.rotateOnAxis(Qt,e)}rotateZ(e){return this.rotateOnAxis($t,e)}translateOnAxis(e,t){return Wt.copy(e).applyQuaternion(this.quaternion),this.position.add(Wt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zt,e)}translateY(e){return this.translateOnAxis(Qt,e)}translateZ(e){return this.translateOnAxis($t,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qt.copy(e):qt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Jt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kt.lookAt(Jt,qt,this.up):Kt.lookAt(qt,Jt,this.up),this.quaternion.setFromRotationMatrix(Kt),r&&(Kt.extractRotation(r.matrixWorld),Gt.setFromRotationMatrix(Kt),this.quaternion.premultiply(Gt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(en),nn.child=e,this.dispatchEvent(nn),nn.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tn),rn.child=e,this.dispatchEvent(rn),rn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(en),nn.child=e,this.dispatchEvent(nn),nn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jt,e,Yt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jt,Xt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};an.DEFAULT_UP=new K(0,1,0),an.DEFAULT_MATRIX_AUTO_UPDATE=!0,an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=class extends an{constructor(){super(),this.isGroup=!0,this.type=`Group`}},sn={type:`move`},cn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ln={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},un={h:0,s:0,l:0},dn={h:0,s:0,l:0};function fn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ie){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ht.workingColorSpace){if(e=nt(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fn(i,r,e+1/3),this.g=fn(i,r,e),this.b=fn(i,r,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=Ie){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ie){let n=ln[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gt(e.r),this.g=gt(e.g),this.b=gt(e.b),this}copyLinearToSRGB(e){return this.r=_t(e.r),this.g=_t(e.g),this.b=_t(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ie){return ht.workingToColorSpace(pn.copy(this),e),Math.round(W(pn.r*255,0,255))*65536+Math.round(W(pn.g*255,0,255))*256+Math.round(W(pn.b*255,0,255))}getHexString(e=Ie){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(pn.copy(this),t);let n=pn.r,r=pn.g,i=pn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Ie){ht.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,r=pn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(un),this.setHSL(un.h+e,un.s+t,un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(un),e.getHSL(dn);let n=rt(un.h,dn.h,t),r=rt(un.s,dn.s,t),i=rt(un.l,dn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new J;J.NAMES=ln;var mn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new J(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},hn=class extends an{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vt,this.environmentIntensity=1,this.environmentRotation=new Vt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gn=new K,_n=new K,vn=new K,yn=new K,bn=new K,xn=new K,Sn=new K,Cn=new K,wn=new K,Tn=new K,En=new Et,Dn=new Et,On=new Et,kn=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gn.subVectors(e,t),r.cross(gn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){gn.subVectors(r,t),_n.subVectors(n,t),vn.subVectors(e,t);let a=gn.dot(gn),o=gn.dot(_n),s=gn.dot(vn),c=_n.dot(_n),l=_n.dot(vn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yn)!==null&&yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,yn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,yn.x),s.addScaledVector(a,yn.y),s.addScaledVector(o,yn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return En.setScalar(0),Dn.setScalar(0),On.setScalar(0),En.fromBufferAttribute(e,t),Dn.fromBufferAttribute(e,n),On.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(En,i.x),a.addScaledVector(Dn,i.y),a.addScaledVector(On,i.z),a}static isFrontFacing(e,t,n,r){return gn.subVectors(n,t),_n.subVectors(e,t),gn.cross(_n).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),gn.cross(_n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;bn.subVectors(r,n),xn.subVectors(i,n),Cn.subVectors(e,n);let s=bn.dot(Cn),c=xn.dot(Cn);if(s<=0&&c<=0)return t.copy(n);wn.subVectors(e,r);let l=bn.dot(wn),u=xn.dot(wn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(bn,a);Tn.subVectors(e,i);let f=bn.dot(Tn),p=xn.dot(Tn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(xn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Sn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Sn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(bn,a).addScaledVector(xn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},An=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Mn):Mn.fromBufferAttribute(r,t),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Nn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Nn.copy(e.boundingBox)),Nn.applyMatrix4(e.matrixWorld),this.union(Nn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bn),Vn.subVectors(this.max,Bn),Pn.subVectors(e.a,Bn),Fn.subVectors(e.b,Bn),In.subVectors(e.c,Bn),Ln.subVectors(Fn,Pn),Rn.subVectors(In,Fn),zn.subVectors(Pn,In);let t=[0,-Ln.z,Ln.y,0,-Rn.z,Rn.y,0,-zn.z,zn.y,Ln.z,0,-Ln.x,Rn.z,0,-Rn.x,zn.z,0,-zn.x,-Ln.y,Ln.x,0,-Rn.y,Rn.x,0,-zn.y,zn.x,0];return!Wn(t,Pn,Fn,In,Vn)||(t=[1,0,0,0,1,0,0,0,1],!Wn(t,Pn,Fn,In,Vn))?!1:(Hn.crossVectors(Ln,Rn),t=[Hn.x,Hn.y,Hn.z],Wn(t,Pn,Fn,In,Vn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jn=[new K,new K,new K,new K,new K,new K,new K,new K],Mn=new K,Nn=new An,Pn=new K,Fn=new K,In=new K,Ln=new K,Rn=new K,zn=new K,Bn=new K,Vn=new K,Hn=new K,Un=new K;function Wn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Un.fromArray(e,a);let o=i.x*Math.abs(Un.x)+i.y*Math.abs(Un.y)+i.z*Math.abs(Un.z),s=t.dot(Un),c=n.dot(Un),l=r.dot(Un);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Gn=new K,Kn=new G,qn=0,Jn=class extends Ze{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ze,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:at(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix3(e),this.setXY(t,Kn.x,Kn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix3(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ot(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?st(e,this.array):Math.round(e*t)}},Yn=class extends Jn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Xn=class extends Jn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Zn=class extends Jn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qn=new An,$n=new K,er=new K,tr=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Qn.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$n.subVectors(e,this.center);let t=$n.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector($n,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(er.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($n.copy(e.center).add(er)),this.expandByPoint($n.copy(e.center).sub(er))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nr=0,rr=new jt,ir=new an,ar=new K,or=new An,sr=new An,cr=new K,lr=class e extends Ze{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nr++}),this.uuid=tt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ve(e)?Xn:Yn)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rr.makeRotationFromQuaternion(e),this.applyMatrix4(rr),this}rotateX(e){return rr.makeRotationX(e),this.applyMatrix4(rr),this}rotateY(e){return rr.makeRotationY(e),this.applyMatrix4(rr),this}rotateZ(e){return rr.makeRotationZ(e),this.applyMatrix4(rr),this}translate(e,t,n){return rr.makeTranslation(e,t,n),this.applyMatrix4(rr),this}scale(e,t,n){return rr.makeScale(e,t,n),this.applyMatrix4(rr),this}lookAt(e){return ir.lookAt(e),ir.updateMatrix(),this.applyMatrix4(ir.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Zn(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];or.setFromBufferAttribute(n),this.morphTargetsRelative?(cr.addVectors(this.boundingBox.min,or.min),this.boundingBox.expandByPoint(cr),cr.addVectors(this.boundingBox.max,or.max),this.boundingBox.expandByPoint(cr)):(this.boundingBox.expandByPoint(or.min),this.boundingBox.expandByPoint(or.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(or.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];sr.setFromBufferAttribute(n),this.morphTargetsRelative?(cr.addVectors(or.min,sr.min),or.expandByPoint(cr),cr.addVectors(or.max,sr.max),or.expandByPoint(cr)):(or.expandByPoint(sr.min),or.expandByPoint(sr.max))}or.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)cr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(cr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)cr.fromBufferAttribute(a,t),o&&(ar.fromBufferAttribute(e,t),cr.add(ar)),r=Math.max(r,n.distanceToSquared(cr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Jn(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Jn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cr.fromBufferAttribute(e,t),cr.normalize(),e.setXYZ(t,cr.x,cr.y,cr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Jn(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ur=new K,dr=new K,fr=new q,pr=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ur.subVectors(n,t).cross(dr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ur),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fr.getNormalMatrix(e),r=this.coplanarPoint(ur).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mr=0,hr=class extends Ze{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=tt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Re,this.stencilZFail=Re,this.stencilZPass=Re,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new pr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},gr=new K,_r=new K,vr=new K,yr=new K,br=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gr.copy(this.origin).addScaledVector(this.direction,t),gr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_r.copy(e).add(t).multiplyScalar(.5),vr.copy(t).sub(e).normalize(),yr.copy(this.origin).sub(_r);let i=e.distanceTo(t)*.5,a=-this.direction.dot(vr),o=yr.dot(this.direction),s=-yr.dot(vr),c=yr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_r).addScaledVector(vr,d),f}intersectSphere(e,t){if(e.radius<0)return null;gr.subVectors(e.center,this.origin);let n=gr.dot(this.direction),r=gr.dot(gr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,P=E-ne*D,F=O-M*A,I=k-ne*A,ie=ee-M*te,ae=j-ne*te,oe=ie*I-ae*F,L=re*ae-P*ie,se=F*P-I*re;if(r){if(oe<0||L<0||se<0)return null}else if((oe<0||L<0||se<0)&&(oe>0||L>0||se>0))return null;let ce=oe+L+se;if(ce===0)return null;let le=N*(oe*D+L*A+se*te);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xr=class extends hr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sr=new jt,Cr=new br,wr=new tr,Tr=new K,Er=new K,Dr=new K,Or=new K,kr=new K,Ar=new K,jr=new K,Mr=new K,Nr=class extends an{constructor(e=new lr,t=new xr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ar.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(kr.fromBufferAttribute(s,e),a?Ar.addScaledVector(kr,r):Ar.addScaledVector(kr.sub(t),r))}t.add(Ar)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(i),Cr.copy(e.ray).recast(e.near),wr.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(wr,Tr)===null||Cr.origin.distanceToSquared(Tr)>(e.far-e.near)**2)||(Sr.copy(i).invert(),Cr.copy(e.ray).applyMatrix4(Sr),(n.boundingBox===null||Cr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Fr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Fr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Fr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Fr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Pr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Mr.copy(s),Mr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Mr);return l<n.near||l>n.far?null:{distance:l,point:Mr.clone(),object:e}}function Fr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Er),e.getVertexPosition(c,Dr),e.getVertexPosition(l,Or);let u=Pr(e,t,n,r,Er,Dr,Or,jr);if(u){let e=new K;kn.getBarycoord(jr,Er,Dr,Or,e),i&&(u.uv=kn.getInterpolatedAttribute(i,s,c,l,e,new G)),a&&(u.uv1=kn.getInterpolatedAttribute(a,s,c,l,e,new G)),o&&(u.normal=kn.getInterpolatedAttribute(o,s,c,l,e,new K),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new K,materialIndex:0};kn.getNormal(Er,Dr,Or,t.normal),u.face=t,u.barycoord=e}return u}var Ir=class extends Tt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Lr=class extends Jn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new jt,zr=new jt,Br=[],Vr=new An,Hr=new jt,Ur=new Nr,Wr=new tr,Gr=class extends Nr{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Hr)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Vr.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Vr)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Wr.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),e.ray.intersectsSphere(Wr)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Rr),zr.multiplyMatrices(n,Rr),Ur.matrixWorld=zr,Ur.raycast(e,Br);for(let e=0,n=Br.length;e<n;e++){let n=Br[e];n.instanceId=i,n.object=this,t.push(n)}Br.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ir(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Kr=new tr,qr=new G(.5,.5),Jr=new K,Yr=class{constructor(e=new pr,t=new pr,n=new pr,r=new pr,i=new pr,a=new pr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Be,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kr)}intersectsSprite(e){return Kr.center.set(0,0,0),Kr.radius=.7071067811865476+qr.distanceTo(e.center),Kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Jr.x=r.normal.x>0?e.max.x:e.min.x,Jr.y=r.normal.y>0?e.max.y:e.min.y,Jr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xr=new jt,Zr=class e{constructor(){this.coordinateSystem=Be,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Xr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Yr),n[e].setFromProjectionMatrix(Xr,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Yr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Qr=class extends hr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$r=new jt,ei=new br,ti=new tr,ni=new K,ri=class extends an{constructor(e=new lr,t=new Qr){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ti.copy(n.boundingSphere),ti.applyMatrix4(r),ti.radius+=i,e.ray.intersectsSphere(ti)===!1)return;$r.copy(r).invert(),ei.copy(e.ray).applyMatrix4($r);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ni.fromBufferAttribute(l,n),ii(ni,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ni.fromBufferAttribute(l,a),ii(ni,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ii(e,t,n,r,i,a,o){let s=ei.distanceSqToPoint(e);if(s<n){let n=new K;ei.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ai=class extends Tt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oi=class extends Tt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},si=class extends oi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ci=class extends Tt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},li=class e extends lr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Zn(c,3)),this.setAttribute(`normal`,new Zn(l,3)),this.setAttribute(`uv`,new Zn(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ui=class e extends lr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new K,g=new K;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new Zn(o,3)),this.setAttribute(`normal`,new Zn(s,3)),this.setAttribute(`uv`,new Zn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},di=class e extends lr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Zn(a,3)),this.setAttribute(`normal`,new Zn(o,3)),this.setAttribute(`uv`,new Zn(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fi=class e extends lr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Zn(u,3)),this.setAttribute(`normal`,new Zn(d,3)),this.setAttribute(`uv`,new Zn(f,2));function _(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pi=class e extends fi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mi=class e extends lr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Zn(i,3)),this.setAttribute(`normal`,new Zn(i.slice(),3)),this.setAttribute(`uv`,new Zn(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},hi=class e extends mi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gi=class e extends lr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Zn(p,3)),this.setAttribute(`normal`,new Zn(m,3)),this.setAttribute(`uv`,new Zn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_i=class e extends lr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new K,p=new G;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Zn(s,3)),this.setAttribute(`normal`,new Zn(c,3)),this.setAttribute(`uv`,new Zn(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},vi=class e extends lr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Zn(p,3)),this.setAttribute(`normal`,new Zn(m,3)),this.setAttribute(`uv`,new Zn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},yi=class e extends lr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Zn(c,3)),this.setAttribute(`normal`,new Zn(l,3)),this.setAttribute(`uv`,new Zn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function bi(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Si(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Si(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function xi(e){let t={};for(let n=0;n<e.length;n++){let r=bi(e[n]);for(let e in r)t[e]=r[e]}return t}function Si(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ci(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function wi(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ht.workingColorSpace}var Ti={clone:bi,merge:xi},Ei=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Di=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oi=class extends hr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ei,this.fragmentShader=Di,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bi(e.uniforms),this.uniformsGroups=Ci(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Et().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new jt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ki=class extends Oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ai=class extends hr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ji=class extends hr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Fe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Mi=class extends hr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ni(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Pi(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Fi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ii=class extends Fi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ne,endingEnd:Ne}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pe:i=e,o=2*t-n;break;case z:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Pe:a=e,s=2*n-t;break;case z:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Li=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ri=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},zi=class extends Fi{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Hi(n,t,g,y,r);i[p]=Bi(x,o,_,b,m)}return i}};function Bi(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Vi(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Hi(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Bi(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Vi(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ui=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ni(t,this.TimeBufferType),this.values=Ni(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ni(e.times,Array),values:Ni(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Pi(e.settings)&&(n.settings={inTangents:Ni(e.settings.inTangents,Array),outTangents:Ni(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ri(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Li(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ii(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zi(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ae:t=this.InterpolantFactoryMethodDiscrete;break;case je:t=this.InterpolantFactoryMethodLinear;break;case R:t=this.InterpolantFactoryMethodSmooth;break;case Me:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ae;case this.InterpolantFactoryMethodLinear:return je;case this.InterpolantFactoryMethodSmooth:return R;case this.InterpolantFactoryMethodBezier:return Me}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Pi(this.settings)&&(Wi(this.settings.inTangents,e),Wi(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Pi(this.settings)&&(Gi(this.settings.inTangents,e),Gi(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&He(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===R,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Pi(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Wi(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Gi(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ui.prototype.ValueTypeName=``,Ui.prototype.TimeBufferType=Float32Array,Ui.prototype.ValueBufferType=Float32Array,Ui.prototype.DefaultInterpolation=je;var Ki=class extends Ui{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName=`bool`,Ki.prototype.ValueBufferType=Array,Ki.prototype.DefaultInterpolation=Ae,Ki.prototype.InterpolantFactoryMethodLinear=void 0,Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Ui{constructor(e,t,n,r){super(e,t,n,r)}};qi.prototype.ValueTypeName=`color`;var Ji=class extends Ui{constructor(e,t,n,r){super(e,t,n,r)}};Ji.prototype.ValueTypeName=`number`;var Yi=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ct.slerpFlat(i,0,a,c-o,a,c,s);return i}},Xi=class extends Ui{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Yi(this.times,this.values,this.getValueSize(),e)}};Xi.prototype.ValueTypeName=`quaternion`,Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Ui{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName=`string`,Zi.prototype.ValueBufferType=Array,Zi.prototype.DefaultInterpolation=Ae,Zi.prototype.InterpolantFactoryMethodLinear=void 0,Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Ui{constructor(e,t,n,r){super(e,t,n,r)}};Qi.prototype.ValueTypeName=`vector`;var $i=class extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ea=class extends $i{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ta=new jt,na=new K,ra=new K,ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yr,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;na.setFromMatrixPosition(e.matrixWorld),t.position.copy(na),ra.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ra),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ta.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ta,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ta)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},aa=new K,oa=new ct,sa=new K,ca=class extends an{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Be,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(aa,oa,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,oa,sa.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(aa,oa,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,oa,sa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},la=new K,ua=new G,da=new G,fa=class extends ca{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=et*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($e*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return et*2*Math.atan(Math.tan($e*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){la.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(la.x,la.y).multiplyScalar(-e/la.z),la.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(la.x,la.y).multiplyScalar(-e/la.z)}getViewSize(e,t){return this.getViewBounds(e,ua,da),t.subVectors(da,ua)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($e*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pa=class extends ca{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ma=class extends ia{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ha=class extends $i{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new ma}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ga=-90,_a=1,va=class extends an{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fa(ga,_a,e,t);r.layers=this.layers,this.add(r);let i=new fa(ga,_a,e,t);i.layers=this.layers,this.add(i);let a=new fa(ga,_a,e,t);a.layers=this.layers,this.add(a);let o=new fa(ga,_a,e,t);o.layers=this.layers,this.add(o);let s=new fa(ga,_a,e,t);s.layers=this.layers,this.add(s);let c=new fa(ga,_a,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ya=class extends fa{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ba=`\\[\\]\\.:\\/`,xa=RegExp(`[\\[\\]\\.:\\/]`,`g`),Sa=`[^\\[\\]\\.:\\/]`,Ca=`[^`+ba.replace(`\\.`,``)+`]`,wa=`((?:WC+[\\/:])*)`.replace(`WC`,Sa),Ta=`(WCOD+)?`.replace(`WCOD`,Ca),Ea=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Sa),Da=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Sa),Oa=RegExp(`^`+wa+Ta+Ea+Da+`$`),ka=[`material`,`materials`,`bones`,`map`],Aa=class{constructor(e,t,n){let r=n||ja.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ja=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(xa,``)}static parseTrackName(e){let t=Oa.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ka.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ja.Composite=Aa,ja.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ja.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ja.prototype.GetterByBindingType=[ja.prototype._getValue_direct,ja.prototype._getValue_array,ja.prototype._getValue_arrayElement,ja.prototype._getValue_toArray],ja.prototype.SetterByBindingTypeAndVersioning=[[ja.prototype._setValue_direct,ja.prototype._setValue_direct_setNeedsUpdate,ja.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ja.prototype._setValue_array,ja.prototype._setValue_array_setNeedsUpdate,ja.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ja.prototype._setValue_arrayElement,ja.prototype._setValue_arrayElement_setNeedsUpdate,ja.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ja.prototype._setValue_fromArray,ja.prototype._setValue_fromArray_setNeedsUpdate,ja.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ma=new jt,Na=class{constructor(e,t,n=0,r=1/0){this.ray=new br(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ht,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):U(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Ma.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ma),this}intersectObject(e,t=!0,n=[]){return Fa(e,this,n,t),n.sort(Pa),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Fa(e[r],this,n,t);return n.sort(Pa),n}};function Pa(e,t){return e.distance-t.distance}function Fa(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Fa(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Ia(e,t,n,r){let i=La(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case F:return Math.max(e,16)*Math.max(t,8)/4;case N:case P:return Math.max(e,8)*Math.max(t,8)/2;case I:case ie:case oe:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case se:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function La(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Ra(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function za(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},X={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},Ba={basic:{uniforms:xi([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:xi([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:xi([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:xi([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:xi([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:xi([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:xi([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:xi([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:xi([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:xi([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:xi([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:xi([X.common,X.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:xi([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};Ba.physical={uniforms:xi([Ba.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var Va={r:0,b:0,g:0},Ha=new jt,Ua=new q;Ua.set(-1,0,0,0,1,0,0,0,1);function Wa(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Nr(new li(1,1,1),new Oi({name:`BackgroundCubeMaterial`,uniforms:bi(Ba.backgroundCube.uniforms),vertexShader:Ba.backgroundCube.vertexShader,fragmentShader:Ba.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ha.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ua),l.material.toneMapped=ht.getTransfer(i.colorSpace)!==Le,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Nr(new gi(2,2),new Oi({name:`BackgroundMaterial`,uniforms:bi(Ba.background.uniforms),vertexShader:Ba.background.vertexShader,fragmentShader:Ba.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ht.getTransfer(i.colorSpace)!==Le,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Va,wi(e)),n.buffers.color.setClear(Va.r,Va.g,Va.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Ga(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ka(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function qa(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(H(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ja(e){let t=this,n=null,r=0,i=!1,a=!1,o=new pr,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ya=class extends Ot{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ai(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new li(5,5,5),i=new Oi({name:`CubemapFromEquirect`,uniforms:bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Nr(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new va(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Xa=256,Za=3,Qa=20,$a=256,eo=16,to=3,no=new K,ro=new J,io=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new va(1,10,null),this._boxMesh=new Nr(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=no}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ro));let h=new va(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xa,it(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Xa:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ao(e,!1,!1),n=Math.log2(e)-Za;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ao(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=fo()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uo()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=so(),this._integrationMaterial=co());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/eo);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-to)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/($a*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ao(e,t,n){return new Ya(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:B,depthBuffer:n})}function oo(e,t,n){return new Oi({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function so(){return oo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$a}u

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
	`)}function co(){return oo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eo}},`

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
	`)}function lo(){return oo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qa}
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
	`)}function uo(){return oo(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function fo(){return oo(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function po(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Ya(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new io(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new io(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function mo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Je(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ho(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Xn:Yn)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function go(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function _o(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function vo(e,t,n){let r=new WeakMap,i=new Et;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new kt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new G(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function yo(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var bo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function xo(e,t,n,r,i,a){let o=new Ot(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new lr;u.setAttribute(`position`,new Zn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Zn([0,2,0,0,2,0],2));let d=new ki({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Nr(u,d),p=new pa(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Ot(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Ot(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new oi(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ht.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=bo[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var So=new Tt,Co=new oi(1,1),wo=new si(1),To=new kt,Eo=new At,Do=new ai,Oo=[],ko=[],Ao=new Float32Array(16),jo=new Float32Array(9),Mo=new Float32Array(4);function No(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Oo[i];if(a===void 0&&(a=new Float32Array(i),Oo[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Po(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Fo(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Io(e,t){let n=ko[t];n===void 0&&(n=new Int32Array(t),ko[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Lo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ro(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Po(n,t))return;e.uniform2fv(this.addr,t),Fo(n,t)}}function zo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Po(n,t))return;e.uniform3fv(this.addr,t),Fo(n,t)}}function Bo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Po(n,t))return;e.uniform4fv(this.addr,t),Fo(n,t)}}function Vo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Po(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Fo(n,t)}else{if(Po(n,r))return;Mo.set(r),e.uniformMatrix2fv(this.addr,!1,Mo),Fo(n,r)}}function Ho(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Po(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Fo(n,t)}else{if(Po(n,r))return;jo.set(r),e.uniformMatrix3fv(this.addr,!1,jo),Fo(n,r)}}function Uo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Po(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Fo(n,t)}else{if(Po(n,r))return;Ao.set(r),e.uniformMatrix4fv(this.addr,!1,Ao),Fo(n,r)}}function Wo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Go(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Po(n,t))return;e.uniform2iv(this.addr,t),Fo(n,t)}}function Ko(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Po(n,t))return;e.uniform3iv(this.addr,t),Fo(n,t)}}function qo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Po(n,t))return;e.uniform4iv(this.addr,t),Fo(n,t)}}function Jo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Yo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Po(n,t))return;e.uniform2uiv(this.addr,t),Fo(n,t)}}function Xo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Po(n,t))return;e.uniform3uiv(this.addr,t),Fo(n,t)}}function Zo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Po(n,t))return;e.uniform4uiv(this.addr,t),Fo(n,t)}}function Qo(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function $o(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Qo(Co):So,n.setTexture2D(t||a,i)}function es(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Eo,i)}function ts(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Qo(wo):Do,n.setTextureCube(t||a,i)}function ns(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||To,i)}function rs(e){switch(e){case 5126:return Lo;case 35664:return Ro;case 35665:return zo;case 35666:return Bo;case 35674:return Vo;case 35675:return Ho;case 35676:return Uo;case 5124:case 35670:return Wo;case 35667:case 35671:return Go;case 35668:case 35672:return Ko;case 35669:case 35673:return qo;case 5125:return Jo;case 36294:return Yo;case 36295:return Xo;case 36296:return Zo;case 35678:case 36198:case 36298:case 36306:case 35682:return $o;case 35679:case 36299:case 36307:return es;case 35680:case 36300:case 36308:case 36293:return ts;case 36289:case 36303:case 36311:case 36292:return ns}}function is(e,t){e.uniform1fv(this.addr,t)}function as(e,t){let n=No(t,this.size,2);e.uniform2fv(this.addr,n)}function os(e,t){let n=No(t,this.size,3);e.uniform3fv(this.addr,n)}function ss(e,t){let n=No(t,this.size,4);e.uniform4fv(this.addr,n)}function cs(e,t){let n=No(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ls(e,t){let n=No(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function us(e,t){let n=No(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ds(e,t){e.uniform1iv(this.addr,t)}function fs(e,t){e.uniform2iv(this.addr,t)}function ps(e,t){e.uniform3iv(this.addr,t)}function ms(e,t){e.uniform4iv(this.addr,t)}function hs(e,t){e.uniform1uiv(this.addr,t)}function gs(e,t){e.uniform2uiv(this.addr,t)}function _s(e,t){e.uniform3uiv(this.addr,t)}function vs(e,t){e.uniform4uiv(this.addr,t)}function ys(e,t,n){let r=this.cache,i=t.length,a=Io(n,i);Po(r,a)||(e.uniform1iv(this.addr,a),Fo(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Qo(Co):So;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function bs(e,t,n){let r=this.cache,i=t.length,a=Io(n,i);Po(r,a)||(e.uniform1iv(this.addr,a),Fo(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Eo,a[e])}function xs(e,t,n){let r=this.cache,i=t.length,a=Io(n,i);Po(r,a)||(e.uniform1iv(this.addr,a),Fo(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Qo(wo):Do;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Ss(e,t,n){let r=this.cache,i=t.length,a=Io(n,i);Po(r,a)||(e.uniform1iv(this.addr,a),Fo(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||To,a[e])}function Cs(e){switch(e){case 5126:return is;case 35664:return as;case 35665:return os;case 35666:return ss;case 35674:return cs;case 35675:return ls;case 35676:return us;case 5124:case 35670:return ds;case 35667:case 35671:return fs;case 35668:case 35672:return ps;case 35669:case 35673:return ms;case 5125:return hs;case 36294:return gs;case 36295:return _s;case 36296:return vs;case 35678:case 36198:case 36298:case 36306:case 35682:return ys;case 35679:case 36299:case 36307:return bs;case 35680:case 36300:case 36308:case 36293:return xs;case 36289:case 36303:case 36311:case 36292:return Ss}}var ws=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rs(t.type)}},Ts=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cs(t.type)}},Es=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ds=/(\w+)(\])?(\[|\.)?/g;function Os(e,t){e.seq.push(t),e.map[t.id]=t}function ks(e,t,n){let r=e.name,i=r.length;for(Ds.lastIndex=0;;){let a=Ds.exec(r),o=Ds.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Os(n,l===void 0?new ws(s,e,t):new Ts(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Es(s),Os(n,e)),n=e}}}var As=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ks(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function js(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ms=37297,Ns=0;function Ps(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Fs=new q;function Is(e){ht._getMatrix(Fs,ht.workingColorSpace,e);let t=`mat3( ${Fs.elements.map(e=>e.toFixed(4))} )`;switch(ht.getTransfer(e)){case V:return[t,`LinearTransferOETF`];case Le:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ls(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ps(e.getShaderSource(t),r)}return i}function Rs(e,t){let n=Is(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var zs={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Bs(e,t){let n=zs[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Vs=new K;function Hs(){return ht.getLuminanceCoefficients(Vs),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Vs.x.toFixed(4)}, ${Vs.y.toFixed(4)}, ${Vs.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Us(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ks).join(`
`)}function Ws(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Gs(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ks(e){return e!==``}function qs(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Js(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ys=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xs(e){return e.replace(Ys,Zs)}function Zs(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Xs(n)}var Qs=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $s(e){return e.replace(Qs,ec)}function ec(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function tc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var nc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function rc(e){return nc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var ic={302:`ENVMAP_MODE_REFRACTION`};function ac(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ic[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var oc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function sc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:oc[e.combine]||`ENVMAP_BLENDING_NONE`}function cc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=rc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ac(n),d=sc(n),f=Us(n),p=Ws(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ks).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ks).join(`
`),g.length>0&&(g+=`
`)):(h=[tc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ks).join(`
`),g=[tc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:Bs(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,Rs(`linearToOutputTexel`,n.outputColorSpace),Hs(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ks).join(`
`)),o=Xs(o),o=qs(o,n),o=Js(o,n),s=Xs(s),s=qs(s,n),s=Js(s,n),o=$s(o),s=$s(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=js(i,i.VERTEX_SHADER,v),x=js(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Ls(i,b,`vertex`),n=Ls(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new As(i,m),w=Gs(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Ms)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ns++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var lc=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dc(e),t.set(e,n)),n}},dc=class{constructor(e){this.id=lc++,this.code=e,this.usedTimes=0}};function fc(e){return e===1030||e===37490||e===36285}function pc(e,t,n,r,i,a){let o=new Ht,s=new uc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ba[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,P=!!i.aoMap,F=!!i.lightMap,I=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,L=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,be=ue&&!!i.diffuseRoughnessMap,xe=pe&&!!i.iridescenceMap,Se=pe&&!!i.iridescenceThicknessMap,Ce=me&&!!i.sheenColorMap,we=me&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,De=!!i.specularIntensityMap,Oe=he&&!!i.transmissionMap,ke=he&&!!i.thicknessMap,Ae=!!i.gradientMap,je=!!i.alphaMap,R=i.alphaTest>0,Me=!!i.alphaHash,Ne=!!i.extensions,Pe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let z=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Fe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?z.length-1:null,envMapSize:re?z[0].width:null,aoMap:P,lightMap:F,bumpMap:I,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&fc(i.normalMap.format),metalnessMap:L,roughnessMap:se,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:be,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:De,transmission:he,transmissionMap:Oe,thicknessMap:ke,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:je,alphaTest:R,alphaHash:Me,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:P&&p(i.aoMap.channel),lightMapUv:F&&p(i.lightMap.channel),bumpMapUv:I&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:L&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:De&&p(i.specularIntensityMap.channel),transmissionMapUv:Oe&&p(i.transmissionMap.channel),thicknessMapUv:ke&&p(i.thicknessMap.channel),alphaMapUv:je&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||ce),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||je),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&ht.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&ht.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ba[t];n=Ti.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new cc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function mc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function hc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _c(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||hc),r.length>1&&r.sort(t||gc),i.length>1&&i.sort(t||gc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function vc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new _c,e.set(t,[i])):n>=r.length?(i=new _c,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function yc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new J};break;case`SpotLight`:n={position:new K,direction:new K,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function bc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var xc=0;function Sc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Cc(e){let t=new yc,n=bc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new K);let i=new K,a=new jt,o=new jt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Sc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=xc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function wc(e){let t=new Cc(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Tc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new wc(e),t.set(n,[a])):r>=i.length?(a=new wc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ec=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dc=`uniform sampler2D shadow_pass;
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
}`,Oc=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],kc=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Ac=new jt,jc=new K,Mc=new K;function Nc(e,t,n){let i=new Yr,a=new G,s=new G,c=new Et,l=new ji,u=new Mi,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:Ec,fragmentShader:Dc}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new lr;y.setAttribute(`position`,new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Nr(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){H(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Ot(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new oi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new Ya(a.x),p.map.depthTexture=new si(a.x,m)):(p.map=new Ot(a.x,a.y),p.map.depthTexture=new oi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),jc.setFromMatrixPosition(d.matrixWorld),e.position.copy(jc),Mc.copy(e.position),Mc.add(Oc[t]),e.up.copy(kc[t]),e.lookAt(Mc),e.updateMatrixWorld(),n.makeTranslation(-jc.x,-jc.y,-jc.z),Ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Ac,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ot(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Pc(e,t){function n(){let t=!1,n=new Et,r=null,i=new Et(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Xe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),I=new Et().fromArray(P),ie=new Et().fromArray(F);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),L(e.CULL_FACE),pe(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function se(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ce(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function le(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return h!==t&&(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(se(e.BLEND),g=!1);else if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function me(t,n){t.side===2?se(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?se(e.CULL_FACE):(L(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function _e(t){t!==k&&(te&&e.lineWidth(t),k=t)}function ve(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):se(e.POLYGON_OFFSET_FILL)}function ye(t){t?L(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)}function xe(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function Se(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function R(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Me(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ne(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Pe(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))}function z(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ie(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function B(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,I.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:se,bindFramebuffer:ce,drawBuffers:le,useProgram:ue,setBlending:pe,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:je,texImage3D:R,pixelStorei:Ne,getParameter:Me,updateUBOMapping:Fe,uniformBlockBinding:Ie,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:Pe,viewport:z,reset:B}}function Fc(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new G,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Ue(`canvas`)}function O(e,t,n){let r=1,i=Oe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?V:ht.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){F(e.target)}function P(e){I(e.target)}function F(e){e.removeEventListener(`dispose`,re),N(e),ie(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function I(e){e.removeEventListener(`dispose`,P),N(e),oe(e)}function ie(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ae(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function oe(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&F(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let L=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(e,t){let n=f.get(e);if(e.isVideoTexture&&Ee(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function le(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?ve(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let ue={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},de={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},fe={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function pe(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&H(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,ue[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,ue[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,ue[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,de[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,de[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,fe[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function me(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=se(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ae(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=he(r.start,t.width,4),c=he(n.start,t.width,4);r.start<=o+1&&s===c&&he(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function _e(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=me(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=ht.getPrimaries(ht.workingColorSpace),n=t.colorSpace===``?null:ht.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=De(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);pe(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ge(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Ia(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Ia(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Oe(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Oe(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ve(e,t,n){if(t.image.length!==6)return;let r=me(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=ht.getPrimaries(ht.workingColorSpace),o=t.colorSpace===``?null:ht.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=De(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);pe(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Oe(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ye(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Te(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,we(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function be(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Te(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,we(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,we(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);Te(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,we(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,we(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function xe(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?le(t.depthTexture,0):ce(t.depthTexture,0);let o=i.__webglTexture,s=we(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Te(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Te(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)xe(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?xe(t.__webglFramebuffer[0],e,0):xe(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),be(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),be(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(p.maxSamples,e.samples)}function Te(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ee(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function De(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ht.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function Oe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=L;return e>=p.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=ce,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?_e(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?_e(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=le,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&ye(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Se(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,P),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Te(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=we(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),be(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),pe(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ye(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ye(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),pe(o,r),ye(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),pe(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ye(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else ye(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Se(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Te(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ce.length=0,Ce.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ce.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ce))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?I(t):F(t))}C.clear(),b.clear()}}function Ic(e,t){function n(n,r=``){let i,a=ht.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Lc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rc=`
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

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ci(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Oi({vertexShader:Lc,fragmentShader:Rc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nr(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends Ze{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new zc,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new G,k=null,A=null,ee=new fa;ee.viewport=new Et;let j=new fa;j.viewport=new Et;let te=[ee,j],M=new ya,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new cn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new cn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new cn,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,F);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,F),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Ot(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new oi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ot(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function F(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function I(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;I(M,i);for(let e=0;e<a.length;e++)I(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,M,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=et*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ae=null;function oe(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new fa,o.layers.enable(n),o.viewport=new Et,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ci,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let L=new Ra;L.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},Vc=new jt,Hc=new q;Hc.set(-1,0,0,0,1,0,0,0,1);function Uc(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,wi(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Vc.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Hc),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Wc(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Gc=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kc=null;function qc(){return Kc===null&&(Kc=new Ir(Gc,16,16,k,g),Kc.name=`DFG_LUT`,Kc.minFilter=o,Kc.magFilter=o,Kc.wrapS=t,Kc.wrapT=t,Kc.generateMipmaps=!1,Kc.needsUpdate=!0),Kc}var Jc=class{constructor(e={}){let{canvas:t=We(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,P=null,F=null,I=null,ie=null;this._outputColorSpace=Ie;let ae=0,oe=0,L=null,se=-1,ce=null,le=new Et,ue=new Et,de=null,fe=new J(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new Et(0,0,me,he),be=new Et(0,0,me,he),xe=!1,Se=new Yr,Ce=new Zr,we=!1,Te=!1,Ee=new jt,De=new K,Oe=new Et,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function je(){return L===null?ge:1}let R=n;function Me(e,n){return t.getContext(e,n)}let Ne,Pe,z,Fe,B,V,Le,Re,ze,Ve,He,Ue,Ge,qe,Je,Xe,Ze,Qe,$e,et,tt,W,nt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,at,!1),t.addEventListener(`webglcontextrestored`,ot,!1),t.addEventListener(`webglcontextcreationerror`,st,!1),R===null){let t=`webgl2`;if(R=Me(t,e),R===null)throw Me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rt()}catch(e){throw t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),U(`WebGLRenderer: `+e.message),e}function rt(){Ne=new mo(R),Ne.init(),tt=new Ic(R,Ne),Pe=new qa(R,Ne,e,tt),z=new Pc(R,Ne),Pe.reversedDepthBuffer&&h&&z.buffers.depth.setReversed(!0),F=R.createFramebuffer(),I=R.createFramebuffer(),ie=R.createFramebuffer(),Fe=new _o(R),B=new mc,V=new Fc(R,Ne,z,B,Pe,tt,Fe),Le=new po(N),Re=new za(R),W=new Ga(R,Re),ze=new ho(R,Re,Fe,W),Ve=new yo(R,ze,Re,W,Fe),Qe=new vo(R,Pe,V),Je=new Ja(B),He=new pc(N,Le,Ne,Pe,W,Je),Ue=new Uc(N,B),Ge=new vc,qe=new Tc(Ne),Ze=new Wa(N,Le,z,Ve,x,s),Xe=new Nc(N,Ve,Pe),nt=new Wc(R,Fe,Pe,z),$e=new Ka(R,Ne,Fe),et=new go(R,Ne,Fe),Fe.programs=He.programs,N.capabilities=Pe,N.extensions=Ne,N.properties=B,N.renderLists=Ge,N.shadowMap=Xe,N.state=z,N.info=Fe}S!==1009&&(ne=new xo(S,t.width,t.height,o,r,i));let it=new Bc(N,R);this.xr=it,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){it.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),z.viewport(le.copy(ye).multiplyScalar(je()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),z.scissor(ue.copy(be).multiplyScalar(je()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){z.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=C.has(t)}if(e){let e=L.texture.type,t=w.has(e),n=Ze.getClearColor(),r=Ze.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,R.clearBufferuiv(R.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferiv(R.COLOR,0,E))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),Ze.dispose(),Ge.dispose(),qe.dispose(),V.dispose(),B.dispose(),Le.dispose(),Ve.dispose(),ze.dispose(),W.dispose(),nt.dispose(),He.dispose(),it.dispose(),it.removeEventListener(`sessionstart`,ft),it.removeEventListener(`sessionend`,pt),mt.stop()};function at(e){e.preventDefault(),Ke(`WebGLRenderer: Context Lost.`),re=!0}function ot(){Ke(`WebGLRenderer: Context Restored.`),re=!1;let e=Fe.autoReset,t=Xe.enabled,n=Xe.autoUpdate,r=Xe.needsUpdate,i=Xe.type;rt(),Fe.autoReset=e,Xe.enabled=t,Xe.autoUpdate=n,Xe.needsUpdate=r,Xe.type=i}function st(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function G(e){let t=e.target;t.removeEventListener(`dispose`,G),ct(t)}function ct(e){lt(e),B.remove(e)}function lt(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ke);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;W.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=Re.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*je()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*je()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Ne.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ut(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),we===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,St(e,t,r),e.side=0,e.needsUpdate=!0,St(e,t,r),e.side=2):St(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),j=qe.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),P!==null&&P.updateLights(j.state.lightsArray),Te=this.localClippingEnabled,we=Je.init(this.clippingPlanes,Te),we===!0&&Je.setGlobalState(this.clippingPlanes,t),P!==null&&Xe.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ut(o,n,t,e),r.add(o)}else ut(i,n,t,e),r.add(i)}}),j=M.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ne.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let q=null;function dt(e){q&&q(e)}function ft(){mt.stop()}function pt(){mt.start()}let mt=new Ra;mt.setAnimationLoop(dt),typeof self<`u`&&mt.setContext(self),this.setAnimationLoop=function(e){q=e,it.setAnimationLoop(e),e===null?mt.stop():mt.start()},it.addEventListener(`sessionstart`,ft),it.addEventListener(`sessionend`,pt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;P!==null&&P.renderStart(e,t);let n=it.enabled===!0&&it.isPresenting===!0,r=ne!==null&&(L===null||n)&&ne.begin(N,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(t),t=it.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,L),j=qe.get(e,M.length),j.init(t),j.state.textureUnits=V.getTextureUnits(),M.push(j),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(Ee,Be,t.reversedDepth),Te=this.localClippingEnabled,we=Je.init(this.clippingPlanes,Te),k=Ge.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&gt(e,t,-1/0,N.sortObjects)}gt(e,t,0,N.sortObjects),k.finish(),P!==null&&P.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(_e,ve),Ae=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ae&&Ze.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&Je.beginShadows();let i=j.state.shadowsArray;if(Xe.render(i,e,t),we===!0&&Je.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vt(n,r,e,i[t]);Ae&&Ze.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_t(k,e,n,n.viewport)}}else r.length>0&&vt(n,r,e,t),Ae&&Ze.render(e),_t(k,e,t)}L!==null&&oe===0&&(V.updateMultisampleRenderTarget(L),V.updateRenderTargetMipmap(L)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),W.resetDefaultState(),se=-1,ce=null,M.pop(),M.length>0?(j=M[M.length-1],V.setTextureUnits(j.state.textureUnits),we===!0&&Je.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,P!==null&&P.renderEnd()};function gt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=Ve.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Oe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ve.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Oe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Oe.copy(e.boundingSphere.center)),Oe.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Oe.z,s,t)}}else a.visible&&k.push(e,i,a,n,Oe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gt(i[e],t,n,r)}function _t(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),we===!0&&Je.setGlobalState(N.clippingPlanes,n),r&&z.viewport(le.copy(r)),i.length>0&&yt(i,t,n),a.length>0&&yt(a,t,n),o.length>0&&yt(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function vt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Ne.has(`EXT_color_buffer_half_float`)||Ne.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Ot(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Pe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(fe),pe=N.getClearAlpha(),pe<1&&N.setClearColor(0xffffff,.5),N.clear(),Ae&&Ze.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),we===!0&&Je.setGlobalState(N.clippingPlanes,r),yt(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),Ne.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(fe,pe),p!==void 0&&(r.viewport=p),N.toneMapping=f}function yt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bt(o,t,n,s,l,c)}}function bt(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function xt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function St(e,t,n){t.isScene!==!0&&(t=ke);let r=B.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,G),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tt(e,s),d}else s.uniforms=He.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),Tt(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xt(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ct(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=St(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=As.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tt(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=ke),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?N.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ht.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),y=j.state.lights;if(we===!0&&(Te===!0||e!==ce)){let t=e===ce&&r.id===se;Je.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xt(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Ct(r,t,i,s,h):St(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(z.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==se&&(se=r.id,w=!0),C||ce!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(R,`projectionMatrix`,e.projectionMatrix),E.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(R,De.setFromMatrixPosition(e.matrixWorld)),Pe.logarithmicDepthBuffer&&E.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(R,`sunShadowMap`,y.state.sunShadowMap,V),y.state.directionalShadowMap.length>0&&E.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,V),y.state.spotShadowMap.length>0&&E.setValue(R,`spotShadowMap`,y.state.spotShadowMap,V),y.state.pointShadowMap.length>0&&E.setValue(R,`pointShadowMap`,y.state.pointShadowMap,V)),i.isSkinnedMesh){E.setOptional(R,i,`bindMatrix`),E.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(E.setOptional(R,i,`batchingTexture`),E.setValue(R,`batchingTexture`,i._matricesTexture,V),E.setOptional(R,i,`batchingIdTexture`),E.setValue(R,`batchingIdTexture`,i._indirectTexture,V),E.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&Qe.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=qc()),w){if(E.setValue(R,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&kt(O,T),a&&r.fog===!0&&Ue.refreshFogUniforms(O,a),Ue.refreshMaterialUniforms(O,r,ge,he,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}As.upload(R,wt(v),O,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(As.upload(R,wt(v),O,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(R,`center`,i.center),E.setValue(R,`modelViewMatrix`,i.modelViewMatrix),E.setValue(R,`normalMatrix`,i.normalMatrix),E.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,S),nt.bind(n,S)}}return S}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,z.viewport(le),z.scissor(ue),z.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(ye).multiplyScalar(ge).floor(),ue.copy(be).multiplyScalar(ge).floor(),de=xe;if(n!==0&&(r=F),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(le),z.scissor(ue),z.setScissorTest(de),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}se=-1};function Mt(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Pe.textureFormatReadable(e.format),t.__typeReadable=Pe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Mt(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{let e=L===null?null:B.get(L).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=Mt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,tt.convert(l),tt.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=L===null?null:B.get(L).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Ye(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,I),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){ae=0,oe=0,L=null,z.reset(),W.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Be}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}},Yc=.47;function Xc(e){return e<.28?-22+e/.28*11:e<.47?-11+(e-.28)/.18999999999999995*10.3:e<=.76?.3+(e-Yc)/.29000000000000004*33.7:34+Math.min(1,(e-.76)/.24)*52}function Zc(e,t,n){let r=e.cellSize,i=e.cols,a=e.rows,o=Math.max(0,Math.min(i-1.001,t/r)),s=Math.max(0,Math.min(a-1.001,n/r)),c=Math.floor(o),l=Math.floor(s),u=Math.min(i-1,c+1),d=Math.min(a-1,l+1),f=o-c,p=s-l,m=e.elevation[l*i+c]??.35,h=e.elevation[l*i+u]??.35,g=e.elevation[d*i+c]??.35,_=e.elevation[d*i+u]??.35,v=m+(h-m)*f,y=Xc(v+(g+(_-g)*f-v)*p);for(let r=0;r<e.wateringHoles.length;r++){let i=e.wateringHoles[r],a=t-i.x,o=n-i.y,s=i.shoreRadius+6,c=a*a+o*o;if(c<s*s){let e=1-Math.sqrt(c)/s,t=e*e*(3-2*e);y-=t*Math.min(5.2,Math.max(1.4,y*.25+1.8))}}return y}function Qc(e){return e.kind===`tree`?10+e.growth*24:0}function $c(e,t,n,r,i=!1){let a=t-e.width*.5,o=n-e.height*.5,s=Zc(e,t,n),c;if(i){let e=s+1.4;c=s<0?Math.max(e,Math.min(-.8,r)):s+r}else c=Math.max(.35,s)+r;return{wx:a,wy:c,wz:o}}var el=class{objects=[];nextId=1;reset(e){this.objects=[],this.nextId=1;let t=Math.max(.75,Math.min(2.8,e.width*e.height/921600));this.placeKind(e,`shelter_cave`,Math.round(6*t),[`mountain`,`forest`,`savanna`,`valley`,`desert`],14,1,95),this.placeKind(e,`berry_grove`,Math.round(8*t),[`grassland`,`valley`,`forest`,`savanna`],11,4,78),this.placeKind(e,`fallen_log`,Math.round(5*t),[`forest`,`swamp`,`valley`,`grassland`],12,3,80),this.placeKind(e,`mineral_spring`,Math.max(4,Math.round(3*t)),[`valley`,`savanna`,`desert`,`grassland`],13,2,165),this.placeKind(e,`tool_stones`,Math.round(6*t),[`mountain`,`savanna`,`valley`,`beach`,`forest`],10,3,90)}placeKind(e,t,n,r,i,a,o){let s=o*o,c=n*8,l=0;for(let o=0;o<c&&l<n;o++){let n=e.findRandomPointInBiomes(r,90),o=e.getBiomeAt(n.x,n.y);if(!e.isLandBiome(o))continue;let c=!1;for(let e=0;e<this.objects.length;e++){let r=this.objects[e],i=r.x-n.x,a=r.y-n.y,o=r.kind===t?s:1296;if(i*i+a*a<o){c=!0;break}}c||(this.objects.push({id:this.nextId++,kind:t,x:n.x,y:n.y,radius:i,biome:o,charges:a,maxCharges:a,regenTimer:0,cooldownSec:0}),l++)}}resizePositions(e,t,n){for(let r=0;r<this.objects.length;r++){let i=this.objects[r];i.x=Math.min(n.width-24,Math.max(24,i.x*e)),i.y=Math.min(n.height-24,Math.max(24,i.y*t)),i.biome=n.getBiomeAt(i.x,i.y)}}step(e,t){let n=t.id===`winter`?.45:t.id===`spring`?1.25:1;for(let t=0;t<this.objects.length;t++){let r=this.objects[t];if(r.cooldownSec>0&&(r.cooldownSec=Math.max(0,r.cooldownSec-e)),r.charges<r.maxCharges){let t=r.kind===`berry_grove`?24:r.kind===`mineral_spring`?18:28;r.regenTimer+=e*n,r.regenTimer>=t&&(r.regenTimer=0,r.charges=Math.min(r.maxCharges,r.charges+1))}}}findNearest(e,t,n,r){let i=null,a=n*n;for(let o=0;o<this.objects.length;o++){let s=this.objects[o];if(r&&!r.includes(s.kind)||Math.abs(s.x-e)>n||Math.abs(s.y-t)>n)continue;let c=(s.x-e)**2+(s.y-t)**2;c<=a&&(a=c,i=s)}return i?{obj:i,dist:Math.sqrt(a)}:null}static getLabel(e){switch(e){case`shelter_cave`:return`Schutzhöhle`;case`berry_grove`:return`Beerenstrauch`;case`fallen_log`:return`Hohler Baumstamm`;case`mineral_spring`:return`Mineralquelle`;case`tool_stones`:return`Werkzeugsteine`}}static getIcon(e){switch(e){case`shelter_cave`:return`🪨`;case`berry_grove`:return`🫐`;case`fallen_log`:return`🪵`;case`mineral_spring`:return`♨`;case`tool_stones`:return`🪨`}}static getPromptHint(e,t,n){switch(e.kind){case`shelter_cave`:return t.shelteredInId===e.id?`[Q] Höhle verlassen`:t.traits.radius<=14.5?`[Q] In Schutzhöhle kriechen (Schutz vor Jägern)`:`Schutzhöhle (du bist zu groß für diese Höhle)`;case`berry_grove`:return e.charges>0?`[Q] Beerenstrauch schütteln (${e.charges}/${e.maxCharges})`:`Beerenstrauch (wächst bald nach)`;case`fallen_log`:return t.shelteredInId===e.id?`[Q] Baumstamm verlassen`:t.traits.radius<=9.2?`[Q] In hohlem Stamm verstecken / stöbern`:e.charges>0?`[Q] Rinde aufbrechen (${e.charges}/${e.maxCharges})`:`Hohler Baumstamm (abgesucht)`;case`mineral_spring`:return e.cooldownSec<=0?`[Q] Aus Mineralquelle trinken & heilen`:`Mineralquelle erholt sich (${Math.ceil(e.cooldownSec)}s)`;case`tool_stones`:return n.canUseTools?`[Q] Werkzeug-Stein aufnehmen / Nuss knacken`:`Werkzeugsteine (benötigt Greifhände Stufe 5)`}}};function tl(e,t,n){return e<t?t:e>n?n:e}function nl(e,t=1,n=0){let r=tl(Math.round(e.lightness+n),16,86);return t>=1?`hsl(${e.primaryHue} ${e.saturation}% ${r}%)`:`hsl(${e.primaryHue} ${e.saturation}% ${r}% / ${t.toFixed(3)})`}function rl(e,t=1){let n=Math.min(96,e.saturation+10),r=tl(e.lightness+10,22,82);return t>=1?`hsl(${e.accentHue} ${n}% ${r}%)`:`hsl(${e.accentHue} ${n}% ${r}% / ${t.toFixed(3)})`}function il(e){switch(e){case`microbe`:return`Einzeller`;case`fish`:return`Fisch`;case`amphibian`:return`Amphibie`;case`insect`:return`Insekt`;case`land_vertebrate`:return`Landtier`;case`flier`:return`Flugtier`}}function al(e){return e<.28?`Pflanzenfresser`:e<.62?`Allesfresser`:`Jäger`}function ol(e){switch(e){case`spring`:return`#4ade80`;case`summer`:return`#fbbf24`;case`autumn`:return`#fb923c`;case`winter`:return`#7dd3fc`}}var sl=new vi(1,12,9),cl=new li(1,1,1),ll=new pi(.65,1.4,7),ul=new _i(1.15,1.42,24);ul.rotateX(-Math.PI/2);function dl(e,t,n){return new J().setHSL((e%360+360)%360/360,t/100,n/100)}function fl(e,t,n,r,i,a=0,o=0,s=0){let c=new Nr(e,t);return c.scale.set(n,r,i),c.position.set(a,o,s),c}var pl=class{group=new on;hitMeshes=[];rigs=new Map;eyeWhiteMat=new xr({color:0xf8fafc});eyePupilMat=new xr({color:593174});carryGeo=new vi(.42,7,5);selectMat=new xr({color:0xfacc15,side:2});hideMat=new xr({color:0xa3e635,transparent:!0,opacity:.45,side:2});constructor(e){e.add(this.group)}getRigGroup(e){return this.rigs.get(e)?.group}sync(e,t,n,r,i,a,o){let s=new Set;this.hitMeshes.length=0;for(let c=0;c<e.length;c++){let l=e[c];if(!l.alive)continue;s.add(l.id);let u=this.rigs.get(l.id);u&&u.bodyPlan===l.bodyPlan&&u.speciesId===l.speciesId||(u&&this.disposeRig(l.id,u),u=this.buildRig(l),this.rigs.set(l.id,u),this.group.add(u.group)),this.hitMeshes.push(u.bodyGroup);let d=l.bodyPlan===`microbe`||l.bodyPlan===`fish`||l.bodyPlan===`amphibian`&&t.isWaterBiome(l.biome),f=l.climbingTreeId===null?Math.max(.7,l.traits.radius*.25):1,{wx:p,wy:m,wz:h}=$c(t,l.x,l.y,l.z+f,d);u.group.position.set(p,m,h),u.group.rotation.set(0,-l.heading,0);let g=(.64+.36*l.maturity)*Math.max(.45,l.traits.radius*.22),_=l.isHiding?.62:1;u.bodyGroup.scale.set(g*l.speciesStyle.bodyAspect,g*_,g),u.bodyGroup.rotation.z=l.climbingTreeId===null?0:.35,l.hurtFlash>0?(u.primaryMat.emissive.setHex(0xef4444),u.primaryMat.emissiveIntensity=.75):l.stunTimer>0?(u.primaryMat.emissive.setHex(0xfacc15),u.primaryMat.emissiveIntensity=.65):l.evadeTimer>0?(u.primaryMat.emissive.setHex(3718648),u.primaryMat.emissiveIntensity=.55):l.isHibernating?(u.primaryMat.emissive.setHex(3718648),u.primaryMat.emissiveIntensity=.25):(u.primaryMat.emissive.copy(u.primaryMat.color),u.primaryMat.emissiveIntensity=l.bodyPlan===`microbe`?.65:l.isHiding?.08:.2),u.primaryMat.opacity=l.isHiding?.66:l.bodyPlan===`microbe`?.85:1,l.carriedItem?(u.carriedMesh.visible=!0,u.carriedMesh.material.color.setHex(l.carriedItem.kind===`fruit`?0xf97316:l.carriedItem.kind===`berries`?0xd946ef:l.carriedItem.kind===`carrion`?0xdc2626:l.carriedItem.kind===`nectar`?0xfde047:l.carriedItem.kind===`stone`?9741240:l.carriedItem.kind===`stick`?0xa16207:8702998)):u.carriedMesh.visible=!1;let v=Math.hypot(l.vx,l.vy),y=a*(4.5+Math.min(12,v*.14))+l.swimPhase;for(let e=0;e<u.wings.length;e++){let t=u.wings[e],n=e===0?1:-1,r=l.z>2?.65:.15;t.rotation.x=Math.sin(a*12+l.id)*r*n}for(let e=0;e<u.limbs.length;e++){let t=u.limbs[e],n=e%2==0?1:-1;t.rotation.z=l.isHibernating||v<2?0:Math.sin(y)*.45*n}u.tail&&(u.tail.rotation.y=Math.sin(y)*(l.bodyPlan===`fish`?.48:.25));let b=i===l.id,x=n===l.id,S=r!==null&&l.speciesId===r;if(b||x||S){u.selectRing.visible=!0,u.selectRing.material.color.setHex(b&&l.evadeTimer>0?3718648:b?3003583:x?0xfacc15:3718648);let e=Math.max(1.5,l.traits.radius*.55)*(b&&l.evadeTimer>0?1.45:b||x?1.2:.95);u.selectRing.scale.set(e,1,e)}else u.selectRing.visible=!1;let C=o?.get(l.id);if(C&&C.relation!==`neutral`){u.relationRing.visible=!0;let e=u.relationRing.material;C.relation===`prey`?e.color.setHex(C.inBiteRange?0xfacc15:C.isWounded?0xf59e0b:2278750):C.isTelegraphing?e.color.setHex(Math.sin(a*14)>0?0xfacc15:0xef4444):e.color.setHex(0xef4444);let t=1+Math.sin(a*(C.isTelegraphing?14:C.inBiteRange?9:4.5)+l.id)*.14,n=Math.max(2.1,l.traits.radius*.72)*(C.isTelegraphing?1.35:1)*t;u.relationRing.scale.set(n,1,n)}else u.relationRing.visible=!1;if(u.hideRing.visible=l.isHiding,l.isHiding){let e=Math.max(1.5,l.traits.radius*.65);u.hideRing.scale.set(e,1,e)}}for(let[e,t]of this.rigs.entries())s.has(e)||this.disposeRig(e,t)}buildRig(e){let t=e.speciesStyle,n=new Ai({color:dl(t.primaryHue,t.saturation,t.lightness),roughness:e.bodyPlan===`microbe`?.22:.58,metalness:e.bodyPlan===`insect`?.22:.06,transparent:!0,opacity:e.bodyPlan===`microbe`?.85:1}),r=new Ai({color:dl(t.accentHue,Math.min(96,t.saturation+10),Math.min(82,t.lightness+10)),emissive:dl(t.accentHue,t.saturation,35),emissiveIntensity:.25,roughness:.45}),i=new on,a=new on;a.userData.creatureId=e.id,i.add(a);let o=[],s=[],c=null;if(e.bodyPlan===`microbe`){a.add(fl(sl,n,1.15,.9,1)),a.add(fl(sl,r,.45,.45,.45,.15,.1,0));let e=fl(ll,r,.22,1.2,.22,-1.2,0,0);e.rotation.z=Math.PI*.5,a.add(e),c=e}else if(e.bodyPlan===`fish`){a.add(fl(sl,n,1.5,.72,.62)),a.add(fl(cl,r,1.1,.18,.72,0,.22,0));let e=fl(ll,r,.35,.75,.14,-.1,.68,0);e.rotation.z=.35,a.add(e);let t=new on;t.position.set(-1.35,0,0);let i=fl(ll,r,.15,1,.9,-.45,0,0);i.rotation.z=-Math.PI*.5,t.add(i),a.add(t),c=t,this.addEyes(a,.95,.22,.36)}else if(e.bodyPlan===`insect`){a.add(fl(sl,r,.48,.42,.44,.95,.05,0)),a.add(fl(sl,n,.65,.48,.55,.1,0,0)),a.add(fl(sl,n,.9,.52,.6,-.95,0,0)),a.add(fl(cl,r,.6,.56,.18,-.95,.05,0));for(let t of[-1,1]){for(let e of[-.35,.1,.5]){let n=fl(cl,r,.12,.55,.12,e,-.32,t*.58);a.add(n),o.push(n)}if(e.genome.wings>=.34){let e=new on;e.position.set(.2,.42,t*.3);let n=fl(cl,r,.85,.06,1.35,-.1,0,t*.65);e.add(n),a.add(e),s.push(e)}}this.addEyes(a,1.25,.16,.28)}else if(e.bodyPlan===`flier`){a.add(fl(sl,n,1.3,.65,.65)),a.add(fl(sl,n,.5,.45,.42,1.1,.35,0));let e=fl(ll,r,.24,.65,.24,1.65,.32,0);e.rotation.z=-Math.PI*.5,a.add(e);for(let e of[-1,1]){let t=new on;t.position.set(.15,.25,e*.48);let n=fl(cl,r,.9,.09,1.9,-.05,0,e*.95);t.add(n),a.add(t),s.push(t)}let t=fl(cl,r,.95,.08,.95,-1.4,.1,0);a.add(t),c=t,this.addEyes(a,1.28,.44,.25)}else{let i=e.bodyPlan===`amphibian`;if(a.add(fl(sl,n,1.35,i?.56:.78,.82)),a.add(fl(sl,n,.64,.55,.58,1.28,i?.18:.42,0)),a.add(fl(cl,r,1.15,.22,.45,0,i?.34:.52,0)),e.genome.armor>=.36&&a.add(fl(sl,r,1.05,.5,.92,-.05,.42,0)),e.genome.horns>=.36)for(let e of[-1,1]){let t=fl(ll,r,.16,.72,.16,1.35,.9,e*.28);t.rotation.z=-.35,a.add(t)}t.crestStyle>0&&a.add(fl(ll,r,.24,.52,.24,1,.85,0));for(let e of[-.72,.72])for(let t of[-1,1]){let r=fl(cl,n,.28,i?.45:.78,.28,e,-.48,t*.62);a.add(r),o.push(r)}let s=new on;s.position.set(-1.18,.05,0);let l=fl(ll,r,.28,t.tailStyle===2?1.35:.95,.28,-.55,0,0);l.rotation.z=Math.PI*.45,s.add(l),a.add(s),c=s,this.addEyes(a,1.56,i?.34:.56,.3)}a.traverse(t=>{t.userData.creatureId=e.id});let l=new xr({color:0xf97316}),u=new Nr(this.carryGeo,l);u.position.set(1.75,.25,0),u.visible=!1,a.add(u);let d=new Nr(ul,this.selectMat.clone());d.position.y=-.4,d.visible=!1,i.add(d);let f=new Nr(ul,this.hideMat);f.position.y=-.36,f.visible=!1,i.add(f);let p=new Nr(ul,new xr({color:2278750,transparent:!0,opacity:.92,side:2}));return p.position.y=-.32,p.visible=!1,i.add(p),{group:i,bodyGroup:a,bodyPlan:e.bodyPlan,speciesId:e.speciesId,limbs:o,wings:s,tail:c,primaryMat:n,accentMat:r,carriedMesh:u,selectRing:d,hideRing:f,relationRing:p}}addEyes(e,t,n,r){for(let i of[-1,1])e.add(fl(sl,this.eyeWhiteMat,.14,.14,.14,t,n,i*r)),e.add(fl(sl,this.eyePupilMat,.08,.08,.08,t+.08,n,i*r))}disposeRig(e,t){this.group.remove(t.group),t.primaryMat.dispose(),t.accentMat.dispose(),t.carriedMesh.material.dispose(),t.selectRing.material.dispose(),t.relationRing.material.dispose(),this.rigs.delete(e)}dispose(){for(let[e,t]of this.rigs.entries())this.disposeRig(e,t);this.eyeWhiteMat.dispose(),this.eyePupilMat.dispose(),this.carryGeo.dispose(),this.selectMat.dispose(),this.hideMat.dispose()}},ml=280,hl=240,gl=180,_l=120,vl=180,yl=100,bl=160,xl=240,Sl=1800,Cl=class{group=new on;treeTrunks;treeCanopiesLow;treeCanopiesTop;bushes;reeds;cacti;kelp;nests;eggs;dungs;foods;dummy=new an;tmpColor=new J;constructor(e){this.treeTrunks=this.makeInstanced(new fi(.9,1.7,1,7),new Ai({color:0xffffff,roughness:.92}),ml),this.treeCanopiesLow=this.makeInstanced(new hi(1,0),new Ai({color:0xffffff,roughness:.85,flatShading:!0}),ml),this.treeCanopiesTop=this.makeInstanced(new hi(.76,0),new Ai({color:0xffffff,roughness:.85,flatShading:!0}),ml),this.bushes=this.makeInstanced(new hi(1,0),new Ai({color:0xffffff,roughness:.86,flatShading:!0}),hl),this.reeds=this.makeInstanced(new fi(.2,.35,1,5),new Ai({color:0xffffff,roughness:.82}),gl),this.cacti=this.makeInstanced(new ui(.85,1.2,4,6),new Ai({color:0xffffff,roughness:.8}),_l),this.kelp=this.makeInstanced(new fi(.3,.55,1,5),new Ai({color:0xffffff,emissive:339491,emissiveIntensity:.35,roughness:.7}),vl),this.nests=this.makeInstanced(new yi(1,.36,6,12),new Ai({color:0xffffff,roughness:.94}),yl),this.eggs=this.makeInstanced(new vi(1,8,6),new Ai({color:0xffffff,roughness:.45}),bl),this.dungs=this.makeInstanced(new hi(1,0),new Ai({color:7030568,roughness:.95}),xl),this.foods=this.makeInstanced(new vi(1,7,6),new Ai({color:0xffffff,emissive:1118481,emissiveIntensity:.45,roughness:.45}),Sl),this.group.add(this.treeTrunks,this.treeCanopiesLow,this.treeCanopiesTop,this.bushes,this.reeds,this.cacti,this.kelp,this.nests,this.eggs,this.dungs,this.foods),e.add(this.group)}makeInstanced(e,t,n){let r=new Gr(e,t,n);return r.frustumCulled=!1,r.count=0,r.setColorAt(0,new J(0xffffff)),r}update(e,t){let n=e.worldMap,r=n.width*.5,i=n.height*.5,a=e.seasonController.state,o=0,s=0,c=0,l=0,u=0,d=e.floraSystem.plants;for(let e=0;e<d.length;e++){let f=d[e],p=f.x-r,m=f.y-i,h=Zc(n,f.x,f.y);if(f.kind===`tree`&&o<ml){let e=Qc(f),t=Math.max(3,e*.85),n=Math.max(2.2,f.maxRadius*(.35+f.growth*.65));this.dummy.position.set(p,h+t*.5,m),this.dummy.rotation.set(0,f.id*.7,0),this.dummy.scale.set(.65+f.growth*.7,t,.65+f.growth*.7),this.dummy.updateMatrix(),this.treeTrunks.setMatrixAt(o,this.dummy.matrix),this.treeTrunks.setColorAt(o,this.tmpColor.setHex(f.stage===`dying`?6048578:7293743));let r=f.stage===`dying`?n*.45:n*(.72+f.foliageDensity*.35);this.dummy.position.set(p,h+e,m),this.dummy.scale.set(r,r*.76,r),this.dummy.updateMatrix(),this.treeCanopiesLow.setMatrixAt(o,this.dummy.matrix),this.dummy.position.set(p+r*.14,h+e+r*.52,m-r*.1),this.dummy.scale.set(r*.82,r*.68,r*.82),this.dummy.updateMatrix(),this.treeCanopiesTop.setMatrixAt(o,this.dummy.matrix),f.stage===`dying`?this.tmpColor.setHex(8415564):a.id===`autumn`?this.tmpColor.setHSL(.08+f.hueOffset*.05,.75,.46):a.id===`winter`?this.tmpColor.setHSL(.32,.25,.64):this.tmpColor.setHSL(.28+f.hueOffset*.08,.62,.38),this.treeCanopiesLow.setColorAt(o,this.tmpColor),this.treeCanopiesTop.setColorAt(o,this.tmpColor.clone().offsetHSL(0,0,.06)),o++}else if(f.kind===`bush`&&s<hl){let e=Math.max(1.5,f.maxRadius*(.38+f.growth*.65));this.dummy.position.set(p,h+e*.55,m),this.dummy.rotation.set(0,f.id*1.1,0),this.dummy.scale.set(e*1.15,e*.82,e*1.15),this.dummy.updateMatrix(),this.bushes.setMatrixAt(s,this.dummy.matrix),this.tmpColor.setHSL(a.id===`autumn`?.1:.29+f.hueOffset*.06,a.id===`winter`?.28:.64,a.id===`winter`?.68:.42),this.bushes.setColorAt(s,this.tmpColor),s++}else if(f.kind===`reed`&&c<gl){let e=3.2+f.growth*6.4,n=Math.sin(t*2+f.id)*.12;this.dummy.position.set(p,h+e*.5,m),this.dummy.rotation.set(n,f.id,0),this.dummy.scale.set(1.2,e,1.2),this.dummy.updateMatrix(),this.reeds.setMatrixAt(c,this.dummy.matrix),this.reeds.setColorAt(c,this.tmpColor.setHSL(.24,.55,.46)),c++}else if(f.kind===`cactus`&&l<_l){let e=1.6+f.growth*3.8;this.dummy.position.set(p,h+e*.7,m),this.dummy.rotation.set(0,f.id,0),this.dummy.scale.set(1.1,e*.55,1.1),this.dummy.updateMatrix(),this.cacti.setMatrixAt(l,this.dummy.matrix),this.cacti.setColorAt(l,this.tmpColor.setHex(4165451)),l++}else if(f.kind===`kelp_bed`&&u<vl){let e=Math.min(Math.max(2.5,Math.abs(h)*.8),3+f.growth*7.5),n=Math.sin(t*1.8+f.id)*.16;this.dummy.position.set(p,h+e*.5,m),this.dummy.rotation.set(n,f.id*.5,0),this.dummy.scale.set(1.2,e,1.2),this.dummy.updateMatrix(),this.kelp.setMatrixAt(u,this.dummy.matrix),this.kelp.setColorAt(u,this.tmpColor.setHex(1357957)),u++}}this.treeTrunks.count=o,this.treeCanopiesLow.count=o,this.treeCanopiesTop.count=o,this.bushes.count=s,this.reeds.count=c,this.cacti.count=l,this.kelp.count=u;let f=0,p=e.reproductionSystem.nests;for(let e=0;e<p.length&&f<yl;e++){let t=p[e],a=t.x-r,o=t.y-i,s=Zc(n,t.x,t.y)+.6;if(t.style===`canopy`){let e=d.find(e=>e.id===t.plantId&&e.kind===`tree`);e&&(s=Zc(n,e.x,e.y)+Qc(e)+2.2)}this.dummy.position.set(a,s,o),this.dummy.rotation.set(Math.PI*.5,0,t.id),this.dummy.scale.set(2.8,2.8,1.4),this.dummy.updateMatrix(),this.nests.setMatrixAt(f,this.dummy.matrix),this.nests.setColorAt(f,this.tmpColor.setHex(t.style===`reef`?6583435:0x9c7244)),f++}this.nests.count=f;let m=0,h=e.reproductionSystem.eggs;for(let e=0;e<h.length&&m<bl;e++){let t=h[e];if(!t.alive)continue;let a=Zc(n,t.x,t.y)+1;if(t.nestId!==null){let e=p.find(e=>e.id===t.nestId);if(e?.style===`canopy`){let t=d.find(t=>t.id===e.plantId&&t.kind===`tree`);t&&(a=Zc(n,t.x,t.y)+Qc(t)+2.7)}}let o=Math.max(.8,t.radius*.65);this.dummy.position.set(t.x-r,a,t.y-i),this.dummy.rotation.set(0,0,0),this.dummy.scale.set(o,o*1.25,o),this.dummy.updateMatrix(),this.eggs.setMatrixAt(m,this.dummy.matrix),this.eggs.setColorAt(m,this.tmpColor.setHSL(t.hue,.35,.86)),m++}this.eggs.count=m;let g=0,_=e.floraSystem.dungs;for(let e=0;e<_.length&&g<xl;e++){let t=_[e];if(t.consumed)continue;let a=Zc(n,t.x,t.y)+.5;this.dummy.position.set(t.x-r,a,t.y-i),this.dummy.rotation.set(0,t.id,0),this.dummy.scale.set(1.3,.75,1.3),this.dummy.updateMatrix(),this.dungs.setMatrixAt(g,this.dummy.matrix),this.dungs.setColorAt(g,this.tmpColor.setHex(7030568)),g++}this.dungs.count=g;let v=0,y=e.foods;for(let e=0;e<y.length&&v<Sl;e++){let a=y[e];if(a.energy<=0)continue;let o=Zc(n,a.x,a.y),s=n.isWaterBiome(a.biome),c=Math.sin(t*2.2+a.pulseOffset)*.45,l=s?Math.min(-.8,o+2.5)+c:Math.max(.8,o+1.4)+c*.4,u=a.kind===`fruit`||a.kind===`canopy_leaves`||a.kind===`carrion`?1.38:a.kind===`berries`||a.kind===`nectar`?.78:a.kind===`plankton`?.56:1,d=Math.max(.6,a.radius*.62*u);switch(this.dummy.position.set(a.x-r,l,a.y-i),this.dummy.rotation.set(0,0,0),this.dummy.scale.set(d,d,d),this.dummy.updateMatrix(),this.foods.setMatrixAt(v,this.dummy.matrix),a.kind){case`plankton`:this.tmpColor.setHex(6220500);break;case`kelp`:this.tmpColor.setHex(1096065);break;case`nectar`:this.tmpColor.setHex(0xfde047);break;case`berries`:this.tmpColor.setHex(0xd946ef);break;case`flora`:this.tmpColor.setHex(8702998);break;case`fruit`:this.tmpColor.setHex(0xf97316);break;case`canopy_leaves`:this.tmpColor.setHex(1483594);break;case`detritus`:this.tmpColor.setHex(0xd97706);break;case`carrion`:this.tmpColor.setHex(0xdc2626)}this.foods.setColorAt(v,this.tmpColor),v++}this.foods.count=v,this.commitUpdates()}commitUpdates(){let e=[this.treeTrunks,this.treeCanopiesLow,this.treeCanopiesTop,this.bushes,this.reeds,this.cacti,this.kelp,this.nests,this.eggs,this.dungs,this.foods];for(let t=0;t<e.length;t++){let n=e[t];n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0)}}dispose(){let e=[this.treeTrunks,this.treeCanopiesLow,this.treeCanopiesTop,this.bushes,this.reeds,this.cacti,this.kelp,this.nests,this.eggs,this.dungs,this.foods];for(let t of e)t.geometry.dispose(),t.material.dispose()}};function wl(e,t,n,r){let i=.2,a=.5,o=.3;switch(e){case`deep_ocean`:i=.03,a=.14,o=.28;break;case`shallow_water`:i=.06,a=.34,o=.48;break;case`lake`:i=.08,a=.42,o=.56;break;case`beach`:i=.78,a=.7,o=.48;break;case`swamp`:i=.16,a=.32,o=.24;break;case`valley`:i=.18+n*.08,a=.5+n*.16,o=.24;break;case`grassland`:i=.22+n*.06,a=.56+n*.12,o=.24;break;case`forest`:i=.11,a=.38+n*.1,o=.18;break;case`savanna`:i=.64,a=.56,o=.26;break;case`desert`:i=.82,a=.68,o=.4;break;case`mountain`:{let e=Math.max(0,Math.min(1,(t-.8)*5+r.snowCoverage*.45));i=.42+e*.52,a=.44+e*.52,o=.49+e*.49;break}}if(e!==`deep_ocean`&&e!==`shallow_water`&&e!==`lake`&&e!==`mountain`){if(r.id===`autumn`)i=Math.min(1,i*1.16+.06),a*=.88;else if(r.id===`winter`){let t=r.snowCoverage*(e===`desert`?.14:.48);i=i*(1-t)+.86*t,a=a*(1-t)+.9*t,o=o*(1-t)+.96*t}}return[i,a,o]}var Tl=class{group=new on;hemiLight;sunLight;terrainMesh=null;waterMesh=null;oasisMeshes=[];weatherPoints;weatherPositions;weatherCount=520;lastWorldKey=``;lastColorKey=``;lastOasisCount=-1;segX=180;segZ=124;constructor(e){this.hemiLight=new ea(0xcbe8ff,1451062,1.05),this.sunLight=new ha(0xfff1d6,1.55),this.sunLight.position.set(220,340,180),e.add(this.hemiLight,this.sunLight,this.group),this.weatherPositions=new Float32Array(this.weatherCount*3);for(let e=0;e<this.weatherCount;e++)this.weatherPositions[e*3]=(Math.random()-.5)*2600,this.weatherPositions[e*3+1]=10+Math.random()*140,this.weatherPositions[e*3+2]=(Math.random()-.5)*1800;let t=new lr;t.setAttribute(`position`,new Jn(this.weatherPositions,3));let n=new Qr({color:0xbfe6ff,size:2.2,transparent:!0,opacity:.4,depthWrite:!1});this.weatherPoints=new ri(t,n),this.weatherPoints.frustumCulled=!1,this.group.add(this.weatherPoints)}update(e,t,n,r,i,a){let o=`${e.seed}-${e.width}-${e.height}`;(o!==this.lastWorldKey||e.wateringHoles.length!==this.lastOasisCount)&&(this.lastWorldKey=o,this.lastOasisCount=e.wateringHoles.length,this.rebuildGeometry(e,t),this.lastColorKey=``);let s=`${t.id}-${Math.round(t.snowCoverage*10)}-${e.fertilityDirty?`d`:`c`}`;(s!==this.lastColorKey||e.fertilityDirty)&&(this.updateVertexColors(e,t),e.fertilityDirty=!1,this.lastColorKey=s),this.waterMesh&&(this.waterMesh.position.y=0+Math.sin(i*1.4)*.16);for(let t=0;t<this.oasisMeshes.length;t++){let n=e.wateringHoles[t],r=this.oasisMeshes[t]?.getObjectByName(`oasis-water`);if(n&&r){let e=Math.max(.2,n.waterLevel);r.scale.set(e,1,e)}}this.updateAtmosphere(t,n,r,i,a,e)}rebuildGeometry(e,t){this.terrainMesh&&(this.group.remove(this.terrainMesh),this.terrainMesh.geometry.dispose(),this.terrainMesh.material.dispose()),this.waterMesh&&(this.group.remove(this.waterMesh),this.waterMesh.geometry.dispose(),this.waterMesh.material.dispose());for(let e of this.oasisMeshes)this.group.remove(e);this.oasisMeshes=[];let n=new gi(e.width,e.height,this.segX,this.segZ);n.rotateX(-Math.PI/2);let r=n.attributes.position,i=r.count,a=new Float32Array(i*3),o=e.width*.5,s=e.height*.5;for(let n=0;n<i;n++){let i=r.getX(n)+o,c=r.getZ(n)+s,l=Zc(e,i,c);r.setY(n,l);let[u,d,f]=wl(e.getBiomeAt(i,c),e.getElevationAt(i,c),e.getFertilityAt(i,c),t);a[n*3]=u,a[n*3+1]=d,a[n*3+2]=f}n.setAttribute(`color`,new Jn(a,3)),n.computeVertexNormals();let c=new Ai({vertexColors:!0,roughness:.88,metalness:.04,flatShading:!0});this.terrainMesh=new Nr(n,c),this.group.add(this.terrainMesh);let l=new gi(e.width+60,e.height+60,24,16);l.rotateX(-Math.PI/2);let u=new Ai({color:813972,emissive:271931,emissiveIntensity:.4,transparent:!0,opacity:.68,roughness:.16,metalness:.18});this.waterMesh=new Nr(l,u),this.waterMesh.position.y=0,this.group.add(this.waterMesh);let d=new _i(.85,1.18,22);d.rotateX(-Math.PI/2);let f=new di(1,22);f.rotateX(-Math.PI/2);let p=new Ai({color:6064974,roughness:.95}),m=new Ai({color:2282478,emissive:947344,emissiveIntensity:.45,transparent:!0,opacity:.88,roughness:.12});for(let t=0;t<e.wateringHoles.length;t++){let n=e.wateringHoles[t],r=new on,i=Math.max(.5,Zc(e,n.x,n.y)+.45);r.position.set(n.x-o,i,n.y-s);let a=new Nr(d,p);a.scale.set(n.radius,1,n.radius);let c=new Nr(f,m);c.name=`oasis-water`,c.position.y=.08,c.scale.set(n.radius*.92,1,n.radius*.92),r.add(a,c),this.group.add(r),this.oasisMeshes.push(r)}}updateVertexColors(e,t){if(!this.terrainMesh)return;let n=this.terrainMesh.geometry,r=n.attributes.position,i=n.attributes.color,a=e.width*.5,o=e.height*.5;for(let n=0;n<r.count;n++){let s=r.getX(n)+a,c=r.getZ(n)+o,[l,u,d]=wl(e.getBiomeAt(s,c),e.getElevationAt(s,c),e.getFertilityAt(s,c),t);i.setXYZ(n,l,u,d)}i.needsUpdate=!0}updateAtmosphere(e,t,n,r,i,a){let o=594722,s=0xbfe6ff,c=16,l=.22;t===`monsoon`?(o=728883,s=8246268,c=110,l=.65):t===`drought`?(o=2497040,s=0xfdba74,c=12,l=.42):t===`cold_snap`||e.id===`winter`?(o=1055790,s=0xe0f2fe,c=28,l=.55):t===`meteor_surge`?(o=1773612,s=0xf472b6,c=48,l=.58):e.id===`autumn`?(o=1446944,s=0xfb923c,c=14,l=.35):e.id===`summer`&&(o=661030,s=0xfef08a,c=8,l=.25),n.fog instanceof mn&&n.fog.color.lerp(new J(o),Math.min(1,i*2)),n.background instanceof J&&n.background.lerp(new J(o),Math.min(1,i*2));let u=r*.04;this.sunLight.position.set(Math.cos(u)*320,260+Math.sin(e.yearProgress*Math.PI*2)*80,Math.sin(u)*260);let d=this.weatherPoints.material;d.color.setHex(s),d.opacity=l;let f=a.width+120,p=a.height+120;for(let e=0;e<this.weatherCount;e++){let t=this.weatherPositions[e*3],n=this.weatherPositions[e*3+1],a=this.weatherPositions[e*3+2];n-=c*i,t+=Math.sin(r+e*.3)*6*i,n<0&&(n=120+Math.random()*35,t=(Math.random()-.5)*f,a=(Math.random()-.5)*p),this.weatherPositions[e*3]=t,this.weatherPositions[e*3+1]=n,this.weatherPositions[e*3+2]=a}this.weatherPoints.geometry.attributes.position.needsUpdate=!0}dispose(){this.weatherPoints.geometry.dispose(),this.weatherPoints.material.dispose(),this.terrainMesh&&(this.terrainMesh.geometry.dispose(),this.terrainMesh.material.dispose()),this.waterMesh&&(this.waterMesh.geometry.dispose(),this.waterMesh.material.dispose())}},El=new hi(1,0),Dl=new fi(.55,.72,1,7),Ol=new hi(1,0),kl=new vi(.28,7,6),Al=new fi(.38,.44,1.9,8);Al.rotateZ(Math.PI*.5);var jl=new fi(1,1.15,.25,14),Ml=new fi(.76,.76,.28,14),Nl=new hi(.45,0),Pl=new _i(1.15,1.38,28);Pl.rotateX(-Math.PI/2);var Fl=class{group=new on;visuals=new Map;interactRing;rockMat=new Ai({color:6583435,roughness:.9,flatShading:!0});caveVoidMat=new xr({color:593174});groveLeafMat=new Ai({color:2263867,roughness:.85,flatShading:!0});berryMat=new xr({color:0xe879f9});logWoodMat=new Ai({color:7882792,roughness:.92,flatShading:!0});mossMat=new Ai({color:5078031,roughness:.88,flatShading:!0});springRimMat=new Ai({color:9741240,roughness:.85,flatShading:!0});springWaterMat=new xr({color:3718648,transparent:!0,opacity:.86});stoneMat=new Ai({color:9741240,roughness:.72,flatShading:!0});constructor(e){let t=new xr({color:3718648,transparent:!0,opacity:.88,side:2,depthWrite:!1});this.interactRing=new Nr(Pl,t),this.interactRing.visible=!1,this.group.add(this.interactRing),e.add(this.group)}update(e,t){let n=e.worldMap,r=n.width*.5,i=n.height*.5,a=e.worldObjects.objects,o=new Set,s=e.playerController.getControlledCreature(e),c=null,l=2916;for(let e=0;e<a.length;e++){let u=a[e];o.add(u.id);let d=this.visuals.get(u.id);d&&d.kind===u.kind||(d&&this.removeEntry(u.id,d),d=this.createEntry(u),this.visuals.set(u.id,d),this.group.add(d.group));let f=Zc(n,u.x,u.y);if(d.group.position.set(u.x-r,f,u.y-i),u.kind===`berry_grove`||u.kind===`tool_stones`){let e=u.maxCharges>0?u.charges/u.maxCharges:1;for(let t=0;t<d.accentMeshes.length;t++){let n=d.accentMeshes[t];n.visible=u.charges>0;let r=.5+e*.65;n.scale.set(r,r,r)}}else if(u.kind===`mineral_spring`){let e=u.cooldownSec<=0?1+Math.sin(t*3.2+u.id)*.08:.86;for(let t=0;t<d.accentMeshes.length;t++)d.accentMeshes[t].scale.set(e,1,e)}if(s&&s.alive){let e=(u.x-s.x)**2+(u.y-s.y)**2;e<l&&(l=e,c=u)}}for(let[e,t]of this.visuals.entries())o.has(e)||this.removeEntry(e,t);if(c){let e=Zc(n,c.x,c.y);this.interactRing.visible=!0,this.interactRing.position.set(c.x-r,e+.65,c.y-i);let a=Math.max(5.5,c.radius*.72)*(1+Math.sin(t*5)*.07);this.interactRing.scale.set(a,1,a)}else this.interactRing.visible=!1}createEntry(e){let t=new on,n=[],r=Math.max(4.5,e.radius*.45);if(e.kind===`shelter_cave`){let e=new Nr(El,this.rockMat);e.scale.set(r*1.4,r*1.05,r*1.25),e.position.y=r*.45;let n=new Nr(El,this.rockMat);n.scale.set(r*.85,r*.75,r*.85),n.position.set(-r*.9,r*.3,r*.35);let i=new Nr(Dl,this.caveVoidMat);i.scale.set(r*.82,r*.95,r*.75),i.position.set(r*.45,r*.35,r*.55),t.add(e,n,i)}else if(e.kind===`berry_grove`){let e=new Nr(Ol,this.groveLeafMat);e.scale.set(r*1.15,r*.95,r*1.15),e.position.y=r*.6,t.add(e);for(let e=0;e<5;e++){let i=e/5*Math.PI*2,a=new Nr(kl,this.berryMat);a.position.set(Math.cos(i)*r*.8,r*(.68+e%2*.32),Math.sin(i)*r*.8),t.add(a),n.push(a)}}else if(e.kind===`fallen_log`){let n=new Nr(Al,this.logWoodMat);n.scale.set(+r,r*.85,r*.85),n.position.y=r*.28,n.rotation.y=e.id*1.37%Math.PI;let i=new Nr(Ol,this.mossMat);i.scale.set(r*.65,r*.4,r*.55),i.position.set(0,r*.65,0),t.add(n,i)}else if(e.kind===`mineral_spring`){let e=new Nr(jl,this.springRimMat);e.scale.set(r*1.25,r*.9,r*1.25),e.position.y=.25;let i=new Nr(Ml,this.springWaterMat);i.scale.set(r*1.15,r*.9,r*1.15),i.position.y=.45,t.add(e,i),n.push(i)}else for(let e=0;e<3;e++){let i=e/3*Math.PI*2,a=new Nr(Nl,this.stoneMat);a.scale.set(r*(.55+e*.14),r*(.45+e*.1),r*.55),a.position.set(Math.cos(i)*r*.48,r*.32,Math.sin(i)*r*.48),t.add(a),e===0&&n.push(a)}return{group:t,kind:e.kind,accentMeshes:n}}removeEntry(e,t){this.group.remove(t.group),this.visuals.delete(e)}dispose(){this.visuals.clear(),El.dispose(),Dl.dispose(),Ol.dispose(),kl.dispose(),Al.dispose(),jl.dispose(),Ml.dispose(),Nl.dispose(),Pl.dispose(),this.rockMat.dispose(),this.caveVoidMat.dispose(),this.groveLeafMat.dispose(),this.berryMat.dispose(),this.logWoodMat.dispose(),this.mossMat.dispose(),this.springRimMat.dispose(),this.springWaterMat.dispose(),this.stoneMat.dispose(),this.interactRing.material.dispose()}},Il=class{renderer;scene;camera;labelCanvas;labelCtx;terrain3d;worldObjects3d;flora3d;creatures3d;raycaster=new Na;memoryGroup=new on;visionConeMesh;width=1280;height=720;elapsedSec=0;godTargetX=0;godTargetZ=0;godYaw=0;godPitch=.78;godDistance=1180;playYaw=0;playPitch=.36;playDistance=58;smoothCamPos=new K(0,740,820);smoothLookAt=new K(0,0,0);ripples=[];floatingLabels=[];ringGeo=new _i(.85,1,24);beaconGeo=new fi(.55,.55,16,6);groundPlane=new pr(new K(0,1,0),0);constructor(e,t){this.labelCanvas=t;let n=t.getContext(`2d`);if(!n)throw Error(`2D Label-Canvas Kontext nicht verfügbar`);this.labelCtx=n,this.ringGeo.rotateX(-Math.PI/2),this.scene=new hn,this.scene.background=new J(594722),this.scene.fog=new mn(594722,26e-5),this.camera=new fa(48,16/9,1.5,5200),this.camera.position.copy(this.smoothCamPos),this.camera.lookAt(this.smoothLookAt),this.renderer=new Jc({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.12,this.terrain3d=new Tl(this.scene),this.worldObjects3d=new Fl(this.scene),this.flora3d=new Cl(this.scene),this.creatures3d=new pl(this.scene);let r=new di(1,20,-.5,1);r.rotateX(-Math.PI/2);let i=new xr({color:0xf8fafc,transparent:!0,opacity:.14,side:2,depthWrite:!1});this.visionConeMesh=new Nr(r,i),this.visionConeMesh.visible=!1,this.scene.add(this.memoryGroup,this.visionConeMesh)}resize(e,t,n){this.width=Math.max(320,e),this.height=Math.max(240,t),this.renderer.setPixelRatio(Math.min(n,2)),this.renderer.setSize(this.width,this.height,!1),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix();let r=Math.min(2,Math.max(1,n));this.labelCanvas.width=Math.round(this.width*r),this.labelCanvas.height=Math.round(this.height*r),this.labelCanvas.style.width=`${this.width}px`,this.labelCanvas.style.height=`${this.height}px`,this.labelCtx.setTransform(r,0,0,r,0,0)}resetVisualState(){for(let e of this.ripples)this.scene.remove(e.mesh),e.mesh.material.dispose();this.ripples.length=0,this.floatingLabels.length=0,this.godTargetX=0,this.godTargetZ=0,this.godYaw=0,this.godPitch=.78,this.godDistance=1180}panGodCamera(e,t,n,r){let i=Math.max(.2,this.godDistance*.0014),a=Math.cos(this.godYaw),o=Math.sin(this.godYaw),s=-e*i,c=-t*i;this.godTargetX=tl(this.godTargetX+a*s-o*c,-n*.48,n*.48),this.godTargetZ=tl(this.godTargetZ+o*s+a*c,-r*.48,r*.48)}ingestEvents(e,t){for(let n=0;n<e.length;n++){let r=e[n];r.type===`alarm_call`?this.spawnRipple(t,r.x,r.y,1,5,42,0xfacc15,.9):r.type===`birth`||r.type===`hatch`?this.spawnRipple(t,r.x,r.y,.5,2,16,r.type===`hatch`?0xfde047:4906624,.6):r.type===`courtship`?this.spawnRipple(t,r.x,r.y,.5,2,18,0xf472b6,.75):r.type===`world_event`?this.spawnRipple(t,r.x,r.y,1,6,84,0xfb923c,1.2):r.type===`ability_fx`&&this.floatingLabels.push({x:r.x,y:r.y,z:r.z,text:r.label,color:r.color,life:0,maxLife:1.15})}}spawnRipple(e,t,n,r,i,a,o,s){if(this.ripples.length>48)return;let c=new xr({color:o,transparent:!0,opacity:.85,side:2,depthWrite:!1}),l=new Nr(this.ringGeo,c),{wx:u,wy:d,wz:f}=$c(e,t,n,r,!1);l.position.set(u,d+.5,f),l.scale.set(i,1,i),this.scene.add(l),this.ripples.push({mesh:l,life:0,maxLife:s,startScale:i,endScale:a})}render(e,t,n,r,i,a,o){let s=Math.min(.05,Math.max(.001,n));this.elapsedSec+=s;let c=e.playerController.getControlledCreature(e),l=c?.id??null;this.terrain3d.update(e.worldMap,e.seasonController.state,e.eventController.activeEvent.kind,this.scene,this.elapsedSec,s),this.worldObjects3d.update(e,this.elapsedSec),this.flora3d.update(e,this.elapsedSec);let u=new Map;if(c&&c.alive)for(let t=0;t<e.creatures.length;t++){let n=e.creatures[t];if(!n.alive||n.id===c.id||Math.abs(n.x-c.x)>340||Math.abs(n.y-c.y)>340)continue;let r=e.classifyCreatureRelationForPlayer(c,n);(r.relation!==`neutral`||r.isTelegraphing)&&u.set(n.id,r)}this.creatures3d.sync(e.creatures,e.worldMap,r,i,l,this.elapsedSec,u);let d=c??(r===null?void 0:e.getCreatureById(r));this.updateSelectionVisuals(e,d,a);for(let e=this.ripples.length-1;e>=0;e--){let t=this.ripples[e];if(t.life+=s,t.life>=t.maxLife){this.scene.remove(t.mesh),t.mesh.material.dispose(),this.ripples.splice(e,1);continue}let n=t.life/t.maxLife,r=t.startScale+(t.endScale-t.startScale)*n;t.mesh.scale.set(r,1,r),t.mesh.material.opacity=(1-n)*.85}this.updateCamera(e,c,s),this.renderer.render(this.scene,this.camera),this.render2DOverlay(e,c,u,i,o,s)}updateCamera(e,t,n){if(t&&t.alive){let r=t.bodyPlan===`microbe`||t.bodyPlan===`fish`||t.bodyPlan===`amphibian`&&e.worldMap.isWaterBiome(t.biome),{wx:i,wy:a,wz:o}=$c(e.worldMap,t.x,t.y,t.z+Math.max(1,t.traits.radius*.35),r),s=tl(this.playDistance+t.traits.radius*2.2,32,130),c=Math.cos(this.playPitch)*s,l=new K(i+Math.sin(this.playYaw)*c,Math.max(a+3.5,a+Math.sin(this.playPitch)*s),o+Math.cos(this.playYaw)*c),u=new K(i,a+1.8,o),d=Math.min(1,n*8.5);this.smoothCamPos.lerp(l,d),this.smoothLookAt.lerp(u,d),this.camera.position.copy(this.smoothCamPos),this.camera.lookAt(this.smoothLookAt),e.playerController.input.cameraYaw=this.playYaw;return}let r=tl(this.godPitch,.28,1.44),i=tl(this.godDistance,160,2400),a=Math.cos(r)*i,o=new K(this.godTargetX+Math.sin(this.godYaw)*a,Math.sin(r)*i,this.godTargetZ+Math.cos(this.godYaw)*a),s=new K(this.godTargetX,0,this.godTargetZ),c=Math.min(1,n*10);this.smoothCamPos.lerp(o,c),this.smoothLookAt.lerp(s,c),this.camera.position.copy(this.smoothCamPos),this.camera.lookAt(this.smoothLookAt)}updateSelectionVisuals(e,t,n){for(;this.memoryGroup.children.length>0;){let e=this.memoryGroup.children[this.memoryGroup.children.length-1];this.memoryGroup.remove(e),e instanceof Nr&&e.material.dispose()}if(!t||!t.alive){this.visionConeMesh.visible=!1;return}let r=this.creatures3d.getRigGroup(t.id);if(r&&n){this.visionConeMesh.visible=!0,this.visionConeMesh.position.set(r.position.x,r.position.y+.3,r.position.z),this.visionConeMesh.rotation.set(0,-t.heading,0);let e=Math.max(10,t.traits.visionPx*.45);this.visionConeMesh.scale.set(e,1,e)}else this.visionConeMesh.visible=!1;let i=t.brain;for(let t=0;t<i.foodSpots.length;t++){let n=i.foodSpots[t],{wx:r,wy:a,wz:o}=$c(e.worldMap,n.x,n.y,8,!1),s=new xr({color:n.kind===`water`?3718648:4906624,transparent:!0,opacity:.45}),c=new Nr(this.beaconGeo,s);c.position.set(r,a,o),this.memoryGroup.add(c)}for(let t=0;t<i.dangerSpots.length;t++){let n=i.dangerSpots[t],{wx:r,wy:a,wz:o}=$c(e.worldMap,n.x,n.y,1.2,!1),s=new xr({color:0xf87171,transparent:!0,opacity:.72,side:2}),c=new Nr(this.ringGeo,s);c.position.set(r,a,o),c.scale.set(14,1,14),this.memoryGroup.add(c)}}render2DOverlay(e,t,n,r,i,a){let o=this.labelCtx;if(o.clearRect(0,0,this.width,this.height),t&&t.alive&&n.size>0){let r=[];for(let[e,t]of n.entries())r.push({id:e,...t});r.sort((e,t)=>e.distance-t.distance);let i=this.creatures3d.getRigGroup(t.id),a=i?this.projectToScreen(i.position.x,i.position.y+3.2,i.position.z):null,s=t.isHiding||t.sprintTimer>0||t.z>4&&t.climbingTreeId===null,c=0,l=0;o.save(),o.font=`700 10.5px Inter, system-ui, sans-serif`,o.textBaseline=`middle`;for(let t=0;t<r.length;t++){let n=r[t];if(n.relation===`prey`&&c>=6||n.relation===`predator`&&l>=4||n.distance>250)continue;let i=e.getCreatureById(n.id),u=i?this.creatures3d.getRigGroup(n.id):void 0;if(!i||!i.alive||!u)continue;let d=this.projectToScreen(u.position.x,u.position.y+4.8,u.position.z);if(!d||d.x<40||d.x>this.width-40||d.y<36||d.y>this.height-90)continue;let f=i.stunTimer>0?` 💫 Betäubt`:``;if(n.relation===`prey`){c++,n.isWounded&&!n.inBiteRange&&a&&(o.save(),o.setLineDash([5,5]),o.strokeStyle=`rgba(245, 158, 11, 0.72)`,o.lineWidth=1.6,o.beginPath(),o.moveTo(a.x,a.y),o.lineTo(d.x,d.y),o.stroke(),o.restore());let e=n.inBiteRange?`${s?`💥 HINTERHALT [J]`:`⚔ BEUTE [J]`}${f}`:n.isWounded?`🎯 Verwundet · ${Math.round(n.distance)}m${f}`:`🎯 Beute · ${Math.round(n.distance)}m${f}`,t=o.measureText(e).width+12,r=d.x-t*.5,l=d.y-24;o.fillStyle=n.inBiteRange?s?`rgba(249, 115, 22, 0.94)`:`rgba(250, 204, 21, 0.92)`:n.isWounded?`rgba(120, 53, 15, 0.9)`:`rgba(6, 78, 59, 0.86)`,o.strokeStyle=n.inBiteRange?`#fef08a`:n.isWounded?`#f59e0b`:`#22c55e`,o.lineWidth=1.25,o.beginPath(),o.roundRect(r,l,t,17,8),o.fill(),o.stroke(),o.fillStyle=n.inBiteRange&&!s?`#090d16`:`#ecfdf5`,o.fillText(e,r+6,l+8.5);let u=tl(i.energy/Math.max(1,i.traits.maxEnergy),0,1);o.fillStyle=`rgba(9, 13, 22, 0.72)`,o.fillRect(r+6,l+19,t-12,3),o.fillStyle=n.isWounded?`#f59e0b`:`#4ade80`,o.fillRect(r+6,l+19,(t-12)*u,3)}else{l++,n.isTelegraphing&&a&&(o.save(),o.strokeStyle=Math.sin(this.elapsedSec*14)>0?`#facc15`:`#ef4444`,o.lineWidth=2.4,o.beginPath(),o.moveTo(a.x,a.y),o.lineTo(d.x,d.y),o.stroke(),o.restore());let e=n.isTelegraphing?`⚡ ANGRIFF! [K]${f}`:`⚠ Jäger · ${Math.round(n.distance)}m${f}`,t=o.measureText(e).width+12,r=d.x-t*.5,i=d.y-24;o.fillStyle=n.isTelegraphing?`rgba(180, 83, 9, 0.95)`:`rgba(127, 29, 29, 0.88)`,o.strokeStyle=n.isTelegraphing?`#facc15`:`#ef4444`,o.lineWidth=n.isTelegraphing?2:1.25,o.beginPath(),o.roundRect(r,i,t,17,8),o.fill(),o.stroke(),o.fillStyle=`#fef2f2`,o.fillText(e,r+6,i+8.5)}}o.restore()}if(t&&t.alive){let n=0;o.save(),o.font=`600 10.5px Inter, system-ui, sans-serif`,o.textBaseline=`middle`;let r=e.worldObjects.objects;for(let i=0;i<r.length&&n<3;i++){let a=r[i],s=Math.hypot(a.x-t.x,a.y-t.y);if(s>145)continue;let{wx:c,wy:l,wz:u}=$c(e.worldMap,a.x,a.y,7.5,!1),d=this.projectToScreen(c,l,u);if(!d||d.x<45||d.x>this.width-45||d.y<36||d.y>this.height-90)continue;n++;let f=s<=50?` [Q]`:` · ${Math.round(s)}m`,p=`${el.getIcon(a.kind)} ${el.getLabel(a.kind)}${f}`,m=o.measureText(p).width+12,h=d.x-m*.5,g=d.y-12;o.fillStyle=s<=50?`rgba(14, 116, 144, 0.92)`:`rgba(15, 23, 42, 0.82)`,o.strokeStyle=s<=50?`#38bdf8`:`rgba(148, 163, 184, 0.45)`,o.lineWidth=1,o.beginPath(),o.roundRect(h,g,m,16,7),o.fill(),o.stroke(),o.fillStyle=`#e0f2fe`,o.fillText(p,h+6,g+8)}o.restore()}for(let t=this.floatingLabels.length-1;t>=0;t--){let n=this.floatingLabels[t];if(n.life+=a,n.life>=n.maxLife){this.floatingLabels.splice(t,1);continue}let r=n.life/n.maxLife,{wx:i,wy:s,wz:c}=$c(e.worldMap,n.x,n.y,n.z+4+r*12,!1),l=this.projectToScreen(i,s,c);l&&(o.save(),o.globalAlpha=1-r,o.font=`700 12px Inter, system-ui, sans-serif`,o.textAlign=`center`,o.fillStyle=`#090d16`,o.fillText(n.text,l.x+1,l.y+1),o.fillStyle=n.color,o.fillText(n.text,l.x,l.y),o.restore())}if(!i)return;let s=e.speciesTracker.getActiveSpecies().slice().sort((e,t)=>t.population-e.population).slice(0,8);if(s.length===0)return;let c=[];o.save(),o.font=`600 10.5px Inter, system-ui, sans-serif`,o.textBaseline=`middle`;for(let t=0;t<s.length;t++){let n=s[t],i=null,a=-1;for(let t=0;t<e.creatures.length;t++){let r=e.creatures[t];if(!r.alive||r.speciesId!==n.id)continue;let o=r.traits.radius*2+r.energy/Math.max(1,r.traits.maxEnergy)*20;o>a&&(a=o,i=r)}if(!i)continue;let l=this.creatures3d.getRigGroup(i.id);if(!l)continue;let u=this.projectToScreen(l.position.x,l.position.y+4.5,l.position.z);if(!u)continue;let d=`${n.visual.emblem} ${n.name} (${n.population})`,f=o.measureText(d).width+16,p=tl(u.x-f*.5,344,Math.max(350,this.width-f-296)),m=tl(u.y-24,18,Math.max(24,this.height-104)),h=!1;for(let e=0;e<4;e++){h=!1;for(let e=0;e<c.length;e++){let t=c[e];if(p<t.x+t.w+4&&p+f+4>t.x&&m<t.y+t.h+4&&m+18+4>t.y){h=!0,m+=24;break}}if(!h)break}if(h)continue;c.push({x:p,y:m,w:f,h:18});let g=r===n.id,_=nl(n.visual,.96,6),v=rl(n.visual,.95);o.strokeStyle=_,o.lineWidth=1,o.beginPath(),o.moveTo(u.x,u.y),o.lineTo(p+f*.5,m+18),o.stroke(),o.fillStyle=g?`rgba(15, 23, 42, 0.92)`:`rgba(9, 13, 24, 0.8)`,o.strokeStyle=g?`#facc15`:_,o.lineWidth=g?1.5:1,o.beginPath(),o.roundRect(p,m,f,18,9),o.fill(),o.stroke(),o.fillStyle=_,o.beginPath(),o.arc(p+7,m+9,3.2,0,Math.PI*2),o.fill(),o.fillStyle=v,o.beginPath(),o.arc(p+7,m+9,1.5,0,Math.PI*2),o.fill(),o.fillStyle=`#f8fafc`,o.fillText(d,p+13,m+9+.5)}o.restore()}projectToScreen(e,t,n){let r=new K(e,t,n).project(this.camera);return r.z>1?null:{x:(r.x*.5+.5)*this.width,y:(-r.y*.5+.5)*this.height}}pickCreatureAtScreen(e,t,n){let r=this.renderer.domElement.getBoundingClientRect(),i=new G((e-r.left)/r.width*2-1,-((t-r.top)/r.height)*2+1);this.raycaster.setFromCamera(i,this.camera);let a=this.raycaster.intersectObjects(this.creatures3d.hitMeshes,!0);if(a.length>0){let e=a[0].object.userData.creatureId;if(e!==void 0){let t=n.getCreatureById(e);if(t&&t.alive)return t}}let o=e-r.left,s=t-r.top,c=null,l=784;for(let e=0;e<n.creatures.length;e++){let t=n.creatures[e];if(!t.alive)continue;let r=this.creatures3d.getRigGroup(t.id);if(!r)continue;let i=this.projectToScreen(r.position.x,r.position.y,r.position.z);if(!i)continue;let a=(i.x-o)**2+(i.y-s)**2;a<l&&(l=a,c=t)}return c}pickWorldPointAtScreen(e,t,n){let r=this.renderer.domElement.getBoundingClientRect(),i=new G((e-r.left)/r.width*2-1,-((t-r.top)/r.height)*2+1);if(this.raycaster.setFromCamera(i,this.camera),this.terrain3d.terrainMesh){let e=this.raycaster.intersectObject(this.terrain3d.terrainMesh,!1);if(e.length>0){let t=e[0].point;return{x:tl(t.x+n.width*.5,10,n.width-10),y:tl(t.z+n.height*.5,10,n.height-10)}}}let a=new K;return this.raycaster.ray.intersectPlane(this.groundPlane,a)?{x:tl(a.x+n.width*.5,10,n.width-10),y:tl(a.z+n.height*.5,10,n.height-10)}:null}dispose(){this.terrain3d.dispose(),this.worldObjects3d.dispose(),this.flora3d.dispose(),this.creatures3d.dispose(),this.ringGeo.dispose(),this.beaconGeo.dispose(),this.visionConeMesh.geometry.dispose(),this.visionConeMesh.material.dispose(),this.renderer.dispose()}};function Ll(e){switch(e){case`plankton`:return`Plankton`;case`kelp`:return`Seetang`;case`nectar`:return`Blütennektar`;case`berries`:return`Beeren & Samen`;case`flora`:return`Gräser & Blätter`;case`fruit`:return`Baumfrucht`;case`canopy_leaves`:return`Baumkronen-Laub`;case`detritus`:return`Organik-Reste`;case`carrion`:return`Aas`;case`stick`:return`Nist-Zweig`;case`stone`:return`Werkzeug-Stein`}}function Rl(e){return e.bodyPlan===`microbe`?{mode:`membrane`,label:`Zellmembran`,shortLabel:`Membran`,canCarry:!1,canCarryHeavy:!1,canUseTools:!1,description:`Nimmt Mikro-Nahrung direkt durch Phagozytose auf.`}:e.bodyPlan===`insect`?{mode:`mandibles`,label:`Chitin-Mandibeln`,shortLabel:`Mandibeln`,canCarry:!0,canCarryHeavy:!1,canUseTools:!1,description:`Greift Nektar, Blätter und kleine Bröckchen präzise.`}:e.traits.hasToolBaiting||(e.bodyPlan===`land_vertebrate`||e.bodyPlan===`amphibian`)&&e.genome.limbs>=.58&&e.genome.intelligence>=.48?{mode:`hands`,label:`Greifhände`,shortLabel:`Hände`,canCarry:!0,canCarryHeavy:!0,canUseTools:!0,description:`Geschickte Hände zum Aufheben, Tragen, Klettern und Werkzeugnutzen.`}:e.genome.limbs>=.34&&(e.bodyPlan===`land_vertebrate`||e.bodyPlan===`amphibian`)?{mode:`paws`,label:`Pfoten & Klauen`,shortLabel:`Pfoten`,canCarry:!0,canCarryHeavy:!0,canUseTools:!1,description:`Kräftige Gliedmaßen zum Festhalten, Klettern und Transportieren.`}:{mode:`mouth`,label:e.bodyPlan===`flier`?`Schnabel`:`Maul`,shortLabel:e.bodyPlan===`flier`?`Schnabel`:`Maul`,canCarry:!0,canCarryHeavy:!1,canUseTools:!1,description:`Transportiert Beute oder Früchte direkt im Maul bzw. Schnabel.`}}var zl=[{id:`eat_forage`,name:`Fressen / Sammeln`,shortLabel:`Fressen`,hotkey:`1 / E`,icon:`🍏`,category:`survival`,cooldownSec:.45,energyCost:0,unlockHint:`Von Anfang an verfügbar`,isUnlocked:()=>!0,canExecute:()=>({ok:!0}),execute:({sim:e,creature:t})=>{if(t.carriedItem){if(t.carriedItem.kind===`stick`||t.carriedItem.kind===`stone`)return{ok:!1,message:`${Ll(t.carriedItem.kind)} ist kein Futter — nutze [Q] Welt-Aktion oder [F] Ablegen.`,color:`#facc15`};let n=t.carriedItem.energy*(.72+(1-t.genome.diet)*.28);t.energy=Math.min(t.traits.maxEnergy,t.energy+n);let r=Ll(t.carriedItem.kind);return t.carriedItem=null,e.emitAbilityFx(t.x,t.y,t.z+2,`+${Math.round(n)}E`,`#4ade80`),{ok:!0,message:`Getragene Nahrung (${r}) gefressen!`,color:`#4ade80`}}let n=e.playerEatNearby(t);return n.ok&&e.emitAbilityFx(t.x,t.y,t.z+2,`+${Math.round(n.energyGain??0)}E`,`#4ade80`),{ok:n.ok,message:n.message,color:n.ok?`#4ade80`:`#facc15`}}},{id:`pickup_carry`,name:`Aufheben / Ablegen`,shortLabel:`Aufheben`,hotkey:`2 / F`,icon:`✋`,category:`world`,cooldownSec:.4,energyCost:.5,unlockHint:`Benötigt Mehrzeller mit Maul, Mandibeln, Pfoten oder Händen`,isUnlocked:e=>Rl(e).canCarry,isActive:e=>e.carriedItem!==null,canExecute:({creature:e})=>Rl(e).canCarry?{ok:!0}:{ok:!1,reason:`Einzeller können nichts tragen`},execute:({sim:e,creature:t})=>{let n=Rl(t),r=e.playerPickupOrDrop(t,n);return r.ok&&e.emitAbilityFx(t.x,t.y,t.z+2,r.pickedUp?n.shortLabel:`Abgelegt`,`#38bdf8`),{ok:r.ok,message:r.message,color:r.ok?`#38bdf8`:`#facc15`}}},{id:`hunt_bite`,name:`Jagen / Beißen`,shortLabel:`Jagen`,hotkey:`3 / J`,icon:`🦷`,category:`combat`,cooldownSec:1.4,energyCost:3,unlockHint:`Benötigt Kiefer, Chitin-Mandibeln oder Giftdrüsen`,isUnlocked:e=>e.traits.activeFeatures.includes(`predation_jaws`)||e.traits.activeFeatures.includes(`chitin_mandibles`)||e.traits.activeFeatures.includes(`venom_glands`),canExecute:({creature:e})=>e.attackCooldown>0?{ok:!1,reason:`Angriff noch erschöpft`}:{ok:!0},execute:({sim:e,creature:t})=>{t.isHiding=!1;let n=e.playerBiteNearby(t);return e.emitAbilityFx(t.x,t.y,t.z+2,n.hit?`Biss!`:`Stoß`,`#fb7185`),{ok:!0,message:n.message,color:n.hit?`#fb7185`:`#cbd5e1`}}},{id:`sprint_dash`,name:`Sprint / Ausbruch`,shortLabel:`Sprint`,hotkey:`4 / Shift`,icon:`⚡`,category:`movement`,cooldownSec:5.5,energyCost:4,unlockHint:`Benötigt Sprint-Muskulatur, schnelle Reflexe, Stromlinie oder Tempo >= 52%`,isUnlocked:e=>e.traits.canSprint||e.traits.activeFeatures.includes(`rapid_reflexes`)||e.traits.activeFeatures.includes(`streamlined_body`)||e.genome.speed>=.52,isActive:e=>e.sprintTimer>0,canExecute:({creature:e})=>e.energy<8?{ok:!1,reason:`Zu wenig Energie`}:{ok:!0},execute:({sim:e,creature:t})=>(t.isHiding=!1,t.sprintTimer=1.8,t.sprintCooldown=5.5,e.emitAbilityFx(t.x,t.y,t.z+2,`Sprint!`,`#38bdf8`),{ok:!0,message:`Sprint aktiviert!`,color:`#38bdf8`})},{id:`hide_stealth`,name:`Verstecken / Tarnen`,shortLabel:`Verstecken`,hotkey:`5 / H`,icon:`🌿`,category:`survival`,cooldownSec:.8,energyCost:.5,unlockHint:`Benötigt Tarnung, Grabung, Tinte, Panzerung oder Tarn-Gen >= 32%`,isUnlocked:e=>e.traits.activeFeatures.includes(`camouflage_patterns`)||e.traits.activeFeatures.includes(`burrow_shelter`)||e.traits.activeFeatures.includes(`ink_cloud`)||e.traits.activeFeatures.includes(`armor_shell`)||e.genome.stealth>=.32,isActive:e=>e.isHiding,canExecute:()=>({ok:!0}),execute:({sim:e,creature:t})=>{if(t.isHiding=!t.isHiding,t.isHiding){t.behavior=`hiding`,t.sprintTimer=0,e.worldMap.isWaterBiome(t.biome)&&t.traits.activeFeatures.includes(`ink_cloud`)&&t.inkCooldown<=0&&(t.inkCooldown=8,e.triggerInkBurst(t));let n=e.floraSystem.findNearestPlant(t.x,t.y,[`bush`,`tree`,`reed`,`kelp_bed`],28,!1);return e.emitAbilityFx(t.x,t.y,t.z+1.5,`Getarnt`,`#a3e635`),{ok:!0,message:n?`In Vegetation versteckt (Räubersicht stark reduziert).`:`Duckt sich flach in die Deckung.`,color:`#a3e635`}}return t.behavior=`wandering`,{ok:!0,message:`Versteck verlassen.`,color:`#cbd5e1`}}},{id:`climb_tree`,name:`Auf Baum klettern`,shortLabel:`Klettern`,hotkey:`6 / C`,icon:`🌳`,category:`world`,cooldownSec:.6,energyCost:1.5,unlockHint:`Benötigt Insekt, Flügel oder Gliedmaßen >= 32% & Komplexität >= 40%`,isUnlocked:e=>e.bodyPlan!==`microbe`&&e.bodyPlan!==`fish`&&(e.bodyPlan===`insect`||e.bodyPlan===`flier`||e.genome.limbs>=.32&&e.genome.complexity>=.4),isActive:e=>e.climbingTreeId!==null,canExecute:({sim:e,creature:t})=>{if(t.climbingTreeId!==null)return{ok:!0};let n=e.floraSystem.findNearestPlant(t.x,t.y,[`tree`],40,!1);return!n||n.growth<.25?{ok:!1,reason:`Kein Baum in Kletterreichweite (40px)`}:{ok:!0}},execute:({sim:e,creature:t})=>{if(t.climbingTreeId!==null)return t.climbingTreeId=null,t.z=Math.min(t.z,3),t.behavior=`wandering`,{ok:!0,message:`Vom Baum heruntergeklettert.`,color:`#cbd5e1`};let n=e.floraSystem.findNearestPlant(t.x,t.y,[`tree`],40,!1);return!n||n.growth<.25?{ok:!1,message:`Kein kletterbarer Baum direkt in der Nähe.`,color:`#facc15`}:(t.x=n.x,t.y=n.y,t.vx=0,t.vy=0,t.isHiding=!1,t.climbingTreeId=n.id,t.z=Qc(n),t.behavior=`climbing`,e.emitAbilityFx(t.x,t.y,t.z+2,`Baumkrone!`,`#86efac`),{ok:!0,message:`Auf Baumkrone geklettert — sicher vor Bodenräubern!`,color:`#86efac`})}},{id:`fly_glide`,name:`Fliegen / Gleiten`,shortLabel:`Fliegen`,hotkey:`7 / G`,icon:`🕊`,category:`movement`,cooldownSec:.6,energyCost:1.5,unlockHint:`Benötigt entwickelte Flügel (Flugtier oder geflügeltes Insekt)`,isUnlocked:e=>e.bodyPlan===`flier`||e.traits.activeFeatures.includes(`wings_gliding`)||e.bodyPlan===`insect`&&e.genome.wings>=.34,isActive:e=>e.z>4&&e.climbingTreeId===null,canExecute:()=>({ok:!0}),execute:({sim:e,creature:t})=>t.z>4&&t.climbingTreeId===null?(t.z=0,t.vz=0,{ok:!0,message:`Landeanflug eingeleitet.`,color:`#cbd5e1`}):(t.climbingTreeId=null,t.isHiding=!1,t.z=Math.max(t.z,22),t.vz=6,e.emitAbilityFx(t.x,t.y,t.z,`Abflug!`,`#bae6fd`),{ok:!0,message:`In die Lüfte erhoben! (Leertaste hoch / X runter)`,color:`#bae6fd`})},{id:`mate_court`,name:`Paaren / Teilen`,shortLabel:`Paaren`,hotkey:`8 / M`,icon:`❤`,category:`social`,cooldownSec:2.5,energyCost:4,unlockHint:`Benötigt Balzverhalten oder teilungsbereiten Einzeller`,isUnlocked:e=>e.traits.canCourt||e.bodyPlan===`microbe`,canExecute:()=>({ok:!0}),execute:({sim:e,creature:t})=>e.playerMateOrDivide(t)},{id:`build_nest`,name:`Nest bauen & Brüten`,shortLabel:`Nestbau`,hotkey:`9 / N`,icon:`🪺`,category:`world`,cooldownSec:3,energyCost:6,unlockHint:`Benötigt Evolutions-Merkmal Nestbau`,isUnlocked:e=>e.traits.canBuildNest,canExecute:({creature:e})=>e.energy<e.traits.maxEnergy*.24?{ok:!1,reason:`Zu schwach für Nestbau`}:{ok:!0},execute:({sim:e,creature:t})=>e.playerBuildNest(t)},{id:`drink_water`,name:`Wasser trinken`,shortLabel:`Trinken`,hotkey:`R`,icon:`💧`,category:`survival`,cooldownSec:1.2,energyCost:0,unlockHint:`Für Landtiere, Amphibien und Vögel an Seen/Wasserstellen`,isUnlocked:e=>e.bodyPlan===`land_vertebrate`||e.bodyPlan===`amphibian`||e.bodyPlan===`flier`,canExecute:()=>({ok:!0}),execute:({sim:e,creature:t})=>e.playerDrinkNearby(t)},{id:`alarm_call`,name:`Warnruf / Sonar`,shortLabel:`Warnruf`,hotkey:`T`,icon:`📣`,category:`social`,cooldownSec:4.5,energyCost:2,unlockHint:`Benötigt Warnrufe, Echoortung oder Stimme >= 36%`,isUnlocked:e=>e.traits.hasAlarmCalls||e.traits.hasEcholocation||e.genome.vocal>=.36,canExecute:()=>({ok:!0}),execute:({sim:e,creature:t})=>e.playerAlarmCall(t)},{id:`world_interact`,name:`Welt-Interaktion`,shortLabel:`Interagieren`,hotkey:`Q / 0`,icon:`✨`,category:`world`,cooldownSec:1,energyCost:.5,unlockHint:`Mit Höhlen, Büschen, Stämmen, Quellen, Werkzeugsteinen & Bäumen interagieren`,isUnlocked:()=>!0,isActive:e=>e.shelteredInId!==null,canExecute:({sim:e,creature:t})=>e.canPlayerInteractWorld(t),execute:({sim:e,creature:t})=>e.playerInteractWorld(t)},{id:`dodge_evade`,name:`Ausweichen / Kontern`,shortLabel:`Ausweichen`,hotkey:`K`,icon:`🛡️`,category:`combat`,cooldownSec:2.2,energyCost:2,unlockHint:`Ab sofort verfügbar — schützt vor Raubtier-Angriffen und kontert`,isUnlocked:()=>!0,isActive:e=>e.evadeTimer>0,canExecute:({creature:e})=>e.energy<2.5?{ok:!1,reason:`Zu erschöpft zum Ausweichen`}:{ok:!0},execute:({sim:e,creature:t,cameraYaw:n})=>e.playerDodgeOrCounter(t,n)}];function Bl(e){return zl.find(t=>t.id===e)}function Vl(e,t){let n=[];for(let r=0;r<zl.length;r++){let i=zl[r],a=i.isUnlocked(e.creature),o=i.isActive?i.isActive(e.creature):!1,s=Math.max(0,t.get(i.id)??0),c=a&&s<=0,l=a?void 0:i.unlockHint;if(c){let t=i.canExecute(e);c=t.ok,t.ok||(l=t.reason)}else a&&s>0&&(l=`Abklingzeit: ${s.toFixed(1)}s`);n.push({def:i,unlocked:a,active:o,canUse:c,cooldownRemaining:s,reason:l})}return n}function Hl(e){switch(e){case 1:return`Stufe 1 · Reiz-Reflex`;case 2:return`Stufe 2 · Schwarmhirn`;case 3:return`Stufe 3 · Lernfähig`;case 4:return`Stufe 4 · Taktiker`;case 5:return`Stufe 5 · Höhere Kognition`}}function Ul(e,t){let n=e.hasSocialLearning&&t&&t.foodSpots.length>0?t.foodSpots.slice().sort((e,t)=>t.strength-t.age*.008-(e.strength-e.age*.008)).slice(0,Math.min(2,e.memoryCapacity)).map(e=>({x:e.x,y:e.y,strength:Math.max(.35,e.strength*.85),age:0,kind:e.kind})):[],r=e.hasSocialLearning&&t&&t.avoidSpeciesIds.length>0?t.avoidSpeciesIds.slice(0,2):[];return{tier:e.intelligenceTier,foodSpots:n,dangerSpots:[],avoidSpeciesIds:r,lastThought:n.length>0?`Übernimmt Futterwissen`:e.intelligenceTier>=3?`Kartiert Umgebung`:`Folgt Reizen`,feintTimer:0,alarmCooldown:0,shareCooldown:0,packFlankSide:Math.random()<.5?-1:1,jinkSign:Math.random()<.5?-1:1,jinkTimer:0}}function Wl(e,t){e.feintTimer>0&&(e.feintTimer=Math.max(0,e.feintTimer-t)),e.alarmCooldown>0&&(e.alarmCooldown=Math.max(0,e.alarmCooldown-t)),e.shareCooldown>0&&(e.shareCooldown=Math.max(0,e.shareCooldown-t)),e.jinkTimer>0&&(e.jinkTimer=Math.max(0,e.jinkTimer-t));for(let n=e.foodSpots.length-1;n>=0;n--){let r=e.foodSpots[n];r.age+=t,r.strength-=.0075*t,(r.age>110||r.strength<=.04)&&e.foodSpots.splice(n,1)}for(let n=e.dangerSpots.length-1;n>=0;n--){let r=e.dangerSpots[n];r.age+=t,r.severity-=.009*t,(r.age>95||r.severity<=.04)&&e.dangerSpots.splice(n,1)}}function Gl(e,t,n,r,i){let a=e.traits.memoryCapacity;if(a<=0)return;let o=Math.max(.15,Math.min(1.5,r));for(let r=0;r<e.brain.foodSpots.length;r++){let a=e.brain.foodSpots[r];if(a.kind===i&&(a.x-t)*(a.x-t)+(a.y-n)*(a.y-n)<=1764){a.x=a.x*.55+t*.45,a.y=a.y*.55+n*.45,a.strength=Math.min(1.5,Math.max(a.strength,o)),a.age=0;return}}e.brain.foodSpots.push({x:t,y:n,strength:o,age:0,kind:i}),e.brain.foodSpots.length>a&&(e.brain.foodSpots.sort((e,t)=>t.strength-t.age*.008-(e.strength-e.age*.008)),e.brain.foodSpots.length=a)}function Kl(e,t,n,r){let i=e.traits.memoryCapacity;if(i<=0)return;r!==void 0&&e.traits.activeFeatures.includes(`associative_learning`)&&!e.brain.avoidSpeciesIds.includes(r)&&(e.brain.avoidSpeciesIds.push(r),e.brain.avoidSpeciesIds.length>5&&e.brain.avoidSpeciesIds.shift());for(let i=0;i<e.brain.dangerSpots.length;i++){let a=e.brain.dangerSpots[i];if((a.x-t)*(a.x-t)+(a.y-n)*(a.y-n)<=3136){a.x=a.x*.55+t*.45,a.y=a.y*.55+n*.45,a.severity=Math.min(1.8,Math.max(a.severity,1)+.25),a.age=0,r!==void 0&&(a.attackerSpeciesId=r);return}}e.brain.dangerSpots.push({x:t,y:n,severity:1,age:0,attackerSpeciesId:r});let a=Math.max(1,i);e.brain.dangerSpots.length>a&&(e.brain.dangerSpots.sort((e,t)=>t.severity-t.age*.01-(e.severity-e.age*.01)),e.brain.dangerSpots.length=a)}function ql(e,t,n){let r=0;for(let i=0;i<e.dangerSpots.length;i++){let a=e.dangerSpots[i],o=Math.hypot(a.x-t,a.y-n);if(o<160){let e=Math.max(.2,1-a.age/135);r+=a.severity*(1-o/160)*e}}return r}function Jl(e,t,n){if(t.length===0)return null;let r=t.some(e=>e.waterLevel>.14),i=!!n&&!e.traits.canSwim&&e.bodyPlan!==`flier`,a=null,o=1/0,s=null,c=1/0,l=null,u=1/0,d=1/0,f=e.brain.tier>=3||e.traits.memoryCapacity>=2;for(let p=0;p<t.length;p++){let m=t[p];if(r&&m.waterLevel<=.14)continue;let h=Math.hypot(m.x-e.x,m.y-e.y),g=!1;if(i&&n)for(let t=1;t<=4;t++){let r=t*.2;if(n(e.x+(m.x-e.x)*r,e.y+(m.y-e.y)*r)){g=!0;break}}if(!g&&h<o&&(o=h,a=m),h<c&&(c=h,s=m),f){let t=ql(e.brain,m.x,m.y),n=g?460:0,r=h+t*260+(1-m.waterLevel)*90+n;r<d&&(d=r,l=m,u=h)}}let p=a??s,m=a?o:c;if(!p)return null;if(!f||!l)return{hole:p,dist:m,avoidedDanger:!1};let h=ql(e.brain,p.x,p.y),g=l.id!==p.id&&h>.22;return{hole:l,dist:u,avoidedDanger:g}}function Yl(e,t){if(t.length===0)return null;let n=null,r=1/0,i=null,a=1/0,o=1/0,s=e.brain.tier>=3||e.traits.memoryCapacity>=2;for(let c=0;c<t.length;c++){let l=t[c];if(l.waterLevel<=.12)continue;let u=Math.hypot(l.x-e.x,l.y-e.y);if(u<r&&(r=u,n=l),s&&u<440){let e=u-l.drinkersCount*95-l.waterLevel*30;e<o&&(o=e,i=l,a=u)}}return n?!s||!i?{hole:n,dist:r,isStrategic:!1}:{hole:i,dist:a,isStrategic:i.drinkersCount>0||i.id!==n.id}:null}function Xl(e,t,n,r,i,a,o){let s=r!==0||i!==0?Math.atan2(i,r):Math.atan2(e.y-n,e.x-t),c=e.traits.activeFeatures.includes(`rapid_reflexes`),l=e.traits.hasDeceptiveFeint,u=e.brain.tier>=3||c||l,d=`Instinkt-Flucht`;if(u&&a<5476){e.brain.jinkTimer<=0&&(e.brain.jinkSign=Math.random()<.65?e.brain.jinkSign===1?-1:1:e.brain.jinkSign,e.brain.jinkTimer=l?.45:.68,l&&(e.brain.feintTimer=.45));let t=l?.92:c?.7:.52;s+=e.brain.jinkSign*t,d=l?`Täuschungshaken`:c?`Reflex-Ausweichen`:`Taktische Flucht`}else e.brain.tier>=3&&(d=`Ausweichkurs`);let f=(e.traits.canSprint||c)&&a<7744&&e.sprintCooldown<=0;return{angle:s,speed:e.traits.maxSpeed,thought:d,sprint:f}}function Zl(e,t,n){let r=t.x-e.x,i=t.y-e.y,a=Math.hypot(r,i);if(e.brain.tier<=1)return{angle:Math.atan2(i,r),speed:e.traits.maxSpeed,thought:`Direkte Verfolgung`,usedFlank:!1};let o=.32+e.traits.intelligenceScore*.68,s=Math.min(.62,a/Math.max(40,e.traits.maxSpeed))*o,c=t.x+t.vx*s,l=t.y+t.vy*s,u=e.brain.tier>=3?`Berechnet Abfangkurs`:`Verfolgt Beute`,d=!1;if((e.traits.hasPackTactics||e.brain.tier>=4)&&n!==null&&a>18){let t=n.id<e.id?-e.brain.packFlankSide:e.brain.packFlankSide,o=-i/a,s=r/a,f=Math.min(34,a*.42)*t;c+=o*f,l+=s*f,d=!0,u=`Rudel-Flankenangriff`}return{angle:Math.atan2(l-e.y,c-e.x),speed:e.traits.maxSpeed,thought:u,usedFlank:d}}function Ql(e){if(e.traits.memoryCapacity<=0||e.brain.foodSpots.length===0)return null;let t=null,n=0;for(let r=e.brain.foodSpots.length-1;r>=0;r--){let i=e.brain.foodSpots[r],a=Math.hypot(i.x-e.x,i.y-e.y);if(i.kind===`food`&&a<24){i.strength*=.45,i.strength<=.06&&e.brain.foodSpots.splice(r,1);continue}if(i.kind===`water`&&e.hydration>.65)continue;let o=ql(e.brain,i.x,i.y)*190,s=Math.max(.2,1-i.age/110),c=i.strength*s*155-a*.35-o;c>n&&(n=c,t={x:i.x,y:i.y,kind:i.kind,thought:o>15?`Wählt sichere Futterroute`:`Erinnert Futterquelle`})}return t}function $l(e,t){if(!e.traits.hasSocialLearning&&!t.traits.hasSocialLearning||e.brain.shareCooldown>0)return!1;let n=!1;if(e.brain.foodSpots.length>0&&t.traits.memoryCapacity>0){let r=e.brain.foodSpots[0];for(let t=1;t<e.brain.foodSpots.length;t++)e.brain.foodSpots[t].strength>r.strength&&(r=e.brain.foodSpots[t]);Gl(t,r.x,r.y,r.strength*.88,r.kind),n=!0}if(e.brain.dangerSpots.length>0&&t.traits.memoryCapacity>0){let r=e.brain.dangerSpots[0];Kl(t,r.x,r.y,r.attackerSpeciesId),n=!0}return n&&(e.brain.shareCooldown=6.5),n}var eu=70,tu=class{entries=[];nextId=1;lastCategoryTime=new Map;version=0;reset(){this.entries=[],this.nextId=1,this.lastCategoryTime.clear(),this.version++}add(e,t,n,r,i,a=0){return a>0&&e-(this.lastCategoryTime.get(r)??-9999)<a?!1:(this.lastCategoryTime.set(r,e),this.entries.push({id:this.nextId++,simTime:e,year:t,seasonId:n,category:r,text:i}),this.entries.length>eu&&this.entries.shift(),this.version++,!0)}getEntries(){return this.entries}},nu={1:`Epoche I · Ursuppe`,2:`Epoche II · Mehrzeller`,3:`Epoche III · Meeresfauna`,4:`Epoche IV · Landgang & Insekten`,5:`Epoche V · Klima & Artenvielfalt`};function ru(e){return e.complexity>=.64&&e.wings>=.34&&e.landAdaptation>=.42&&e.exoskeleton<.36&&e.size<=.46&&e.armor<=.24?`flier`:e.complexity>=.4&&e.landAdaptation>=.42&&e.exoskeleton>=.36&&e.size<=.48?`insect`:e.complexity>=.46&&e.limbs>=.28&&e.landAdaptation>=.6?`land_vertebrate`:e.complexity>=.4&&e.limbs>=.26&&e.landAdaptation>=.28?`amphibian`:e.complexity>=.18&&(e.segmentation>=.2||e.limbs>=.2)?`fish`:`microbe`}var iu=[{id:`cell_nucleus`,name:`Zellkern & Geißel`,shortLabel:`Zellkern`,description:`Einfache Einzeller mit Geißelantrieb in Küstengewässern.`,category:`morphology`,epoch:1,minComplexity:0,isUnlockedFor:()=>!0,isExpressed:()=>!0},{id:`chemoreception`,name:`Chemorezeption`,shortLabel:`Chemosinn`,description:`Erspürt Nährstoffkonzentrationen über gelöste Moleküle.`,category:`sensory`,epoch:1,minComplexity:.08,isUnlockedFor:e=>e.complexity>=.08,isExpressed:e=>e.complexity>=.08&&e.visionRadius>=.3},{id:`photosynthesis_plastids`,name:`Photosynthese-Plastiden`,shortLabel:`Plastiden`,description:`Einzeller gewinnen im Sonnenlicht sanfte Grundenergie zusätzlich zum Plankton.`,category:`climate`,epoch:1,minComplexity:.06,isUnlockedFor:e=>e.complexity>=.06,isExpressed:e=>ru(e)===`microbe`&&e.diet<.35&&e.efficiency>=.45},{id:`cilia_propulsion`,name:`Wimpernkranz-Antrieb`,shortLabel:`Wimpern`,description:`Feine Wimpernhaare erhöhen Beschleunigung und Wendigkeit im Wasser.`,category:`locomotion`,epoch:1,minComplexity:.09,isUnlockedFor:e=>e.complexity>=.09,isExpressed:e=>e.complexity>=.09&&e.speed>=.36},{id:`spore_cyst`,name:`Dauersporen-Zyste`,shortLabel:`Spore`,description:`Schützt Mikroorganismen in kargen oder kalten Phasen vor Energieverlust.`,category:`climate`,epoch:1,minComplexity:.11,isUnlockedFor:e=>e.complexity>=.11,isExpressed:e=>e.complexity>=.11&&e.fatStorage>=.22},{id:`nerve_net`,name:`Diffuses Nervennetz`,shortLabel:`Nervennetz`,description:`Erste neuronale Reizleitung ermöglicht gerichtete Flucht- und Suchreflexe.`,category:`cognition`,epoch:1,minComplexity:.12,requires:[`chemoreception`],isUnlockedFor:e=>e.complexity>=.12,isExpressed:e=>e.complexity>=.12&&e.intelligence>=.08},{id:`eyes_sensory`,name:`Augen & Sinnesfühler`,shortLabel:`Augen`,description:`Lichtempfindliche Augenpaare und Fühler für gezielte Navigation.`,category:`sensory`,epoch:2,minComplexity:.14,isUnlockedFor:e=>e.complexity>=.14,isExpressed:e=>e.complexity>=.14&&e.eyeLevel>=.2},{id:`multicellular`,name:`Mehrzelliger Körperbau`,shortLabel:`Mehrzeller`,description:`Gegliederte Körpersegmente ermöglichen größere Organismen.`,category:`morphology`,epoch:2,minComplexity:.16,isUnlockedFor:e=>e.complexity>=.16,isExpressed:e=>e.complexity>=.16&&e.segmentation>=.2},{id:`ganglia_brain`,name:`Ganglien-Zentralhirn`,shortLabel:`Ganglien`,description:`Bündelt Nervenknoten am Kopf für vorausschauende Zielverfolgung.`,category:`cognition`,epoch:2,minComplexity:.18,requires:[`nerve_net`],isUnlockedFor:e=>e.complexity>=.18&&e.intelligence>=.1,isExpressed:e=>e.complexity>=.18&&e.intelligence>=.16},{id:`streamlined_body`,name:`Stromlinien-Rumpf`,shortLabel:`Stromlinie`,description:`Reduziert Strömungs- und Luftwiderstand für +10% Spitzentempo.`,category:`locomotion`,epoch:2,minComplexity:.2,requires:[`multicellular`],isUnlockedFor:e=>e.complexity>=.2&&e.segmentation>=.2,isExpressed:e=>e.complexity>=.2&&e.segmentation>=.2&&e.speed>=.46},{id:`gills_ram`,name:`Kiemenatmung`,shortLabel:`Kiemen`,description:`Effizienter Sauerstoffaustausch im Wasser senkt Schwimmkosten.`,category:`morphology`,epoch:2,minComplexity:.21,requires:[`multicellular`],isUnlockedFor:e=>e.complexity>=.21&&e.segmentation>=.2&&e.landAdaptation<.32,isExpressed:e=>e.complexity>=.21&&e.segmentation>=.2&&e.landAdaptation<.32&&e.speed>=.42},{id:`filter_feeding`,name:`Filter-Barten`,shortLabel:`Filtermaul`,description:`Größere Fangreichweite beim Einsammeln von feinem Plankton im Wasser.`,category:`morphology`,epoch:2,minComplexity:.19,requires:[`multicellular`],isUnlockedFor:e=>e.complexity>=.19&&e.segmentation>=.2&&e.diet<.32,isExpressed:e=>e.complexity>=.19&&e.segmentation>=.2&&e.diet<.3&&e.landAdaptation<.32},{id:`chromatophores`,name:`Chromatophoren-Haut`,shortLabel:`Farbwechsel`,description:`Dynamische Pigmentzellen erschweren Räubern die Zielerfassung.`,category:`combat`,epoch:2,minComplexity:.23,requires:[`eyes_sensory`],isUnlockedFor:e=>e.complexity>=.23&&e.eyeLevel>=.2,isExpressed:e=>e.complexity>=.23&&e.pattern>=.25&&e.stealth>=.28},{id:`swim_bladder`,name:`Schwimmblase`,shortLabel:`Schwimmblase`,description:`Spart 26% Bewegungsenergie durch neutralen Auftrieb im Wasser.`,category:`locomotion`,epoch:2,minComplexity:.22,requires:[`multicellular`],isUnlockedFor:e=>e.complexity>=.22&&e.segmentation>=.2&&e.landAdaptation<.28,isExpressed:e=>e.complexity>=.22&&e.segmentation>=.2&&e.landAdaptation<.28&&e.efficiency>=.45},{id:`lateral_line`,name:`Seitenlinienorgan`,shortLabel:`Seitenlinie`,description:`Nimmt Strömungen und Beutebewegungen im Wasser präzise wahr.`,category:`sensory`,epoch:2,minComplexity:.24,requires:[`eyes_sensory`],isUnlockedFor:e=>e.complexity>=.24&&e.eyeLevel>=.2&&e.landAdaptation<.3,isExpressed:e=>e.complexity>=.24&&e.eyeLevel>=.2&&e.landAdaptation<.3&&e.visionRadius>=.42},{id:`fins_tail`,name:`Flossen & Schwanzruder`,shortLabel:`Flossen`,description:`Hydrodynamische Flossenpaare für wendiges Schwimmen.`,category:`locomotion`,epoch:3,minComplexity:.26,requires:[`multicellular`],isUnlockedFor:e=>e.complexity>=.26&&e.segmentation>=.2,isExpressed:e=>e.complexity>=.26&&e.segmentation>=.2&&e.limbs>=.2},{id:`predation_jaws`,name:`Kiefer & Jagdinstinkt`,shortLabel:`Kiefer`,description:`Spezialisierte Kiefer ermöglichen aktive Verfolgungsjagd.`,category:`combat`,epoch:3,minComplexity:.28,requires:[`eyes_sensory`],isUnlockedFor:e=>e.complexity>=.28&&e.eyeLevel>=.2,isExpressed:e=>e.complexity>=.28&&e.eyeLevel>=.2&&e.diet>=.48},{id:`armor_shell`,name:`Rücken- & Schuppenpanzer`,shortLabel:`Panzer`,description:`Schützende Platten dämpfen Bisse, kosten aber Wendigkeit und Auftrieb.`,category:`combat`,epoch:3,minComplexity:.32,requires:[`multicellular`],isUnlockedFor:e=>e.complexity>=.32&&e.segmentation>=.2,isExpressed:e=>e.complexity>=.32&&e.segmentation>=.2&&e.armor>=.26},{id:`ink_cloud`,name:`Tintenwolke`,shortLabel:`Tinte`,description:`Verwirrt verfolgende Meeresräuber auf der Flucht.`,category:`combat`,epoch:3,minComplexity:.34,requires:[`fins_tail`],isUnlockedFor:e=>e.complexity>=.34&&e.segmentation>=.2&&e.limbs>=.2&&e.landAdaptation<.28,isExpressed:e=>e.complexity>=.34&&e.segmentation>=.2&&e.limbs>=.2&&e.landAdaptation<.28&&e.diet<.45&&e.pattern>=.32},{id:`biolum_lure`,name:`Tiefsee-Locklicht`,shortLabel:`Locklicht`,description:`Leuchtender Köder lockt kleine Beute im Ozean an.`,category:`behavior`,epoch:3,minComplexity:.36,requires:[`predation_jaws`],isUnlockedFor:e=>e.complexity>=.36&&e.eyeLevel>=.2&&e.landAdaptation<.28,isExpressed:e=>e.complexity>=.36&&e.eyeLevel>=.2&&e.landAdaptation<.28&&e.diet>=.55&&e.speed<.65},{id:`courtship_mating`,name:`Balz & Paarung`,shortLabel:`Paarung`,description:`Zwei Geschlechter finden über Balzschmuck zueinander und rekombinieren ihr Erbgut.`,category:`behavior`,epoch:3,minComplexity:.3,requires:[`eyes_sensory`],isUnlockedFor:e=>e.complexity>=.3&&e.eyeLevel>=.2,isExpressed:e=>e.complexity>=.3&&e.eyeLevel>=.2&&e.display>=.28&&ru(e)!==`microbe`},{id:`electroreception`,name:`Elektrorezeption`,shortLabel:`Elektrosinn`,description:`Durchschaut Tintenwolken und Tarneffekte unter Wasser über elektrische Felder.`,category:`sensory`,epoch:3,minComplexity:.28,requires:[`lateral_line`],isUnlockedFor:e=>e.complexity>=.28&&e.landAdaptation<.36,isExpressed:e=>e.complexity>=.28&&e.landAdaptation<.36&&e.visionRadius>=.45&&e.intelligence>=.22},{id:`spiny_fins`,name:`Stachelstrahlen`,shortLabel:`Stacheln`,description:`Scharfe Rückenstacheln fügen angreifenden Wasserräubern Gegenverletzungen zu.`,category:`combat`,epoch:3,minComplexity:.3,requires:[`fins_tail`],isUnlockedFor:e=>e.complexity>=.3&&e.segmentation>=.2&&e.landAdaptation<.35,isExpressed:e=>e.complexity>=.3&&e.landAdaptation<.35&&e.armor>=.22},{id:`schooling_sync`,name:`Schwarmsynchronisation`,shortLabel:`Schwarm`,description:`Koordinierte Schwarmmanöver verwirren Jäger und senken deren Trefferquote.`,category:`behavior`,epoch:3,minComplexity:.31,requires:[`ganglia_brain`],isUnlockedFor:e=>e.complexity>=.31&&e.eyeLevel>=.2&&e.sociality>=.28,isExpressed:e=>e.complexity>=.31&&e.sociality>=.36&&e.intelligence>=.24&&e.diet<.55},{id:`spatial_memory`,name:`Raumgedächtnis`,shortLabel:`Gedächtnis`,description:`Merkt sich reiche Futterplätze, sichere Oasen und gefährliche Hinterhaltorte.`,category:`cognition`,epoch:3,minComplexity:.32,requires:[`ganglia_brain`],isUnlockedFor:e=>e.complexity>=.32&&e.intelligence>=.24,isExpressed:e=>e.complexity>=.32&&e.intelligence>=.28},{id:`venom_immunity`,name:`Giftresistenz`,shortLabel:`Immun`,description:`Mildert Schaden durch Giftdrüsen und Nesselzellen von Beute um 55%.`,category:`combat`,epoch:3,minComplexity:.35,requires:[`multicellular`],isUnlockedFor:e=>e.complexity>=.35&&e.segmentation>=.2,isExpressed:e=>e.complexity>=.35&&e.diet>=.4&&e.efficiency>=.48},{id:`rapid_reflexes`,name:`Blitzreflexe`,shortLabel:`Reflexe`,description:`Ermöglicht schlagartige Haken-Ausweichmanöver und +18% Drehgeschwindigkeit.`,category:`cognition`,epoch:3,minComplexity:.33,requires:[`nerve_net`],isUnlockedFor:e=>e.complexity>=.33&&e.reflexes>=.36,isExpressed:e=>e.complexity>=.33&&e.reflexes>=.46},{id:`amphibious_limbs`,name:`Gliedmaßen & Landgang`,shortLabel:`Landgang`,description:`Laufbeine und Luftatmung erschließen Strände und Kontinente.`,category:`locomotion`,epoch:4,minComplexity:.4,requires:[`fins_tail`],isUnlockedFor:e=>e.complexity>=.4&&e.segmentation>=.2&&e.limbs>=.24,isExpressed:e=>e.complexity>=.4&&e.segmentation>=.2&&e.limbs>=.26&&e.landAdaptation>=.28},{id:`exoskeleton`,name:`Chitin-Exoskelett (6 Beine)`,shortLabel:`Insektenbau`,description:`Leichter Chitinpanzer für kleine, flinke Land-Insekten (können nicht schwimmen).`,category:`morphology`,epoch:4,minComplexity:.4,requires:[`amphibious_limbs`],isUnlockedFor:e=>e.complexity>=.4&&e.landAdaptation>=.42&&e.size<=.48,isExpressed:e=>ru(e)===`insect`},{id:`desert_adaptation`,name:`Wüstenanpassung`,shortLabel:`Wüstenfest`,description:`Wassersparende Haut und Hitzetoleranz für dürre Sandwüsten.`,category:`climate`,epoch:4,minComplexity:.42,requires:[`amphibious_limbs`],isUnlockedFor:e=>e.complexity>=.42&&e.landAdaptation>=.45,isExpressed:e=>e.complexity>=.42&&e.landAdaptation>=.45&&e.aridityTolerance>=.54&&e.insulation<=.42},{id:`venom_glands`,name:`Giftdrüsen & Warnfarbe`,shortLabel:`Gift`,description:`Schädigt Angreifer bei Kontakt; typisch für Amphibien und Insekten.`,category:`combat`,epoch:4,minComplexity:.44,requires:[`multicellular`],isUnlockedFor:e=>e.complexity>=.44&&e.segmentation>=.2,isExpressed:e=>e.complexity>=.44&&e.segmentation>=.2&&e.venom>=.35},{id:`nest_building`,name:`Nestbau & Eiablage`,shortLabel:`Nestbau`,description:`Tiere errichten Erdhöhlen, Schilflager, Hügel oder Baumkronen-Nester für Gelege.`,category:`behavior`,epoch:4,minComplexity:.44,requires:[`courtship_mating`],isUnlockedFor:e=>e.complexity>=.44&&(e.limbs>=.22||e.exoskeleton>=.36),isExpressed:e=>e.complexity>=.44&&e.display>=.28&&e.parentalCare>=.3&&(e.limbs>=.22||e.exoskeleton>=.36)},{id:`camouflage_patterns`,name:`Tarnung & Musterung`,shortLabel:`Musterung`,description:`Streifen, Flecken oder Winkel senken die Sichtbarkeit für Jäger.`,category:`morphology`,epoch:4,minComplexity:.44,requires:[`multicellular`],isUnlockedFor:e=>e.complexity>=.44&&e.segmentation>=.2,isExpressed:e=>e.complexity>=.44&&e.segmentation>=.2&&e.pattern>=.28},{id:`fat_reserves`,name:`Energiespeicher`,shortLabel:`Fettreserven`,description:`Erhöht maximale Energiereserven um 35% für karge Wintermonate.`,category:`climate`,epoch:4,minComplexity:.46,requires:[`multicellular`],isUnlockedFor:e=>e.complexity>=.46&&e.segmentation>=.2,isExpressed:e=>e.complexity>=.46&&e.segmentation>=.2&&e.fatStorage>=.35},{id:`pheromone_trails`,name:`Pheromonspuren`,shortLabel:`Pheromone`,description:`Duftspuren führen Artgenossen zu ergiebigen Nektar- und Pflanzenquellen.`,category:`behavior`,epoch:4,minComplexity:.48,requires:[`chemoreception`],isUnlockedFor:e=>e.complexity>=.48&&e.landAdaptation>=.35,isExpressed:e=>e.complexity>=.48&&e.landAdaptation>=.35&&e.sociality>=.32},{id:`brood_care`,name:`Brutpflege & Nestschutz`,shortLabel:`Brutpflege`,description:`Eltern bewachen ihr Gelege vor Nesträubern und beschleunigen das Schlüpfen.`,category:`behavior`,epoch:4,minComplexity:.49,requires:[`nest_building`],isUnlockedFor:e=>e.complexity>=.49&&e.parentalCare>=.3&&(e.limbs>=.22||e.exoskeleton>=.36),isExpressed:e=>e.complexity>=.49&&e.display>=.28&&e.parentalCare>=.52&&e.sociality>=.24},{id:`compound_eyes`,name:`Facettenaugen`,shortLabel:`Facetten`,description:`Erweitern das Sichtfeld von Insekten für flinkes Ausweichen.`,category:`sensory`,epoch:4,minComplexity:.4,requires:[`exoskeleton`,`eyes_sensory`],isUnlockedFor:e=>e.complexity>=.4&&e.exoskeleton>=.36,isExpressed:e=>ru(e)===`insect`&&e.eyeLevel>=.3},{id:`chitin_mandibles`,name:`Chitin-Mandibeln`,shortLabel:`Mandibeln`,description:`Kräftige Beißwerkzeuge zerkleinern Früchte und hartes Laub um 25% schneller.`,category:`combat`,epoch:4,minComplexity:.42,requires:[`exoskeleton`],isUnlockedFor:e=>e.complexity>=.42&&e.exoskeleton>=.36,isExpressed:e=>ru(e)===`insect`&&e.diet>=.32},{id:`burrow_shelter`,name:`Erdbau & Deckung`,shortLabel:`Erdbau`,description:`Nutzt Mulden und Deckung, um Wüstenhitze und Entdeckung zu verringern.`,category:`climate`,epoch:4,minComplexity:.43,requires:[`amphibious_limbs`],isUnlockedFor:e=>e.complexity>=.43&&e.landAdaptation>=.45,isExpressed:e=>e.complexity>=.43&&e.landAdaptation>=.45&&e.stealth>=.36},{id:`associative_learning`,name:`Assoziatives Lernen`,shortLabel:`Lernen`,description:`Merkt sich gefährliche Räuberarten und meidet frühere Überfall-Oasen.`,category:`cognition`,epoch:4,minComplexity:.45,requires:[`spatial_memory`],isUnlockedFor:e=>e.complexity>=.45&&e.intelligence>=.38,isExpressed:e=>e.complexity>=.45&&e.intelligence>=.44},{id:`warning_mimicry`,name:`Schutz-Mimikry`,shortLabel:`Mimikry`,description:`Ungiftige Arten tragen auffällige Warnstreifen und schrecken klügere Räuber ab.`,category:`combat`,epoch:4,minComplexity:.46,requires:[`camouflage_patterns`],isUnlockedFor:e=>e.complexity>=.46&&e.diet<.48,isExpressed:e=>e.complexity>=.46&&e.diet<.45&&e.venom<.35&&e.pattern>=.36&&e.intelligence>=.32},{id:`water_retention`,name:`Nieren-Wassersparer`,shortLabel:`Wassersparer`,description:`Reduziert Wasserverlust an Land um 32% und verlängert Streifzüge zwischen Oasen.`,category:`climate`,epoch:4,minComplexity:.44,requires:[`amphibious_limbs`],isUnlockedFor:e=>e.complexity>=.44&&e.landAdaptation>=.48,isExpressed:e=>e.complexity>=.44&&e.landAdaptation>=.48&&e.aridityTolerance>=.42},{id:`fur_plumage`,name:`Fell & Gefieder`,shortLabel:`Isolation`,description:`Schützt vor Winterfrost und kalten Gebirgen, überhitzt jedoch in heißen Savannen.`,category:`climate`,epoch:5,minComplexity:.52,requires:[`amphibious_limbs`],isUnlockedFor:e=>e.complexity>=.52&&e.landAdaptation>=.44,isExpressed:e=>e.complexity>=.52&&e.landAdaptation>=.44&&e.insulation>=.35},{id:`hibernation`,name:`Winterschlaf`,shortLabel:`Winterschlaf`,description:`Senkt den Energieverbrauch bei Frost um 82% bis zum Frühling.`,category:`climate`,epoch:5,minComplexity:.5,requires:[`fat_reserves`],isUnlockedFor:e=>e.complexity>=.5&&e.landAdaptation>=.35&&e.fatStorage>=.3,isExpressed:e=>e.complexity>=.5&&e.landAdaptation>=.35&&e.fatStorage>=.34},{id:`horns_antlers`,name:`Hörner & Geweih`,shortLabel:`Geweih`,description:`Wehrhafte Pflanzenfresser fügen angreifenden Jägern Gegenschaden zu.`,category:`combat`,epoch:5,minComplexity:.56,requires:[`amphibious_limbs`],isUnlockedFor:e=>e.complexity>=.56&&e.landAdaptation>=.52&&e.exoskeleton<.36&&e.size>=.4,isExpressed:e=>e.complexity>=.56&&e.landAdaptation>=.52&&e.exoskeleton<.36&&e.size>=.4&&e.horns>=.36},{id:`ambush_sprint`,name:`Lauer- & Fluchtsprint`,shortLabel:`Sprint`,description:`Kurzer 1,45x Geschwindigkeitsschub bei Jagd oder Flucht.`,category:`locomotion`,epoch:5,minComplexity:.58,requires:[`amphibious_limbs`],isUnlockedFor:e=>e.complexity>=.58&&e.limbs>=.32,isExpressed:e=>e.complexity>=.58&&e.limbs>=.32&&e.speed>=.56},{id:`social_herding`,name:`Schwarm- & Herdeninstinkt`,shortLabel:`Herde`,description:`Koordinierte Gruppenbewegung erschwert einzelne Räuberangriffe.`,category:`behavior`,epoch:5,minComplexity:.6,requires:[`eyes_sensory`,`multicellular`],isUnlockedFor:e=>e.complexity>=.6&&e.eyeLevel>=.2&&e.segmentation>=.2,isExpressed:e=>e.complexity>=.6&&e.eyeLevel>=.2&&e.sociality>=.44&&e.diet<.62},{id:`wings_gliding`,name:`Flügel & Flugfähigkeit`,shortLabel:`Flügel`,description:`Nur bei leichtem, ungepanzertem Körperbau möglich; hoher Energiebedarf im Flug.`,category:`locomotion`,epoch:5,minComplexity:.64,requires:[`amphibious_limbs`],isUnlockedFor:e=>e.complexity>=.64&&e.landAdaptation>=.42&&e.size<=.46&&e.armor<=.24,isExpressed:e=>ru(e)===`flier`},{id:`seasonal_migration`,name:`Jahreszeiten-Zug`,shortLabel:`Migration`,description:`Zieht im Herbst Richtung wärmerer Küsten und im Frühling zurück ins Landesinnere.`,category:`behavior`,epoch:5,minComplexity:.66,requires:[`wings_gliding`],isUnlockedFor:e=>e.complexity>=.66&&(ru(e)===`flier`||e.sociality>=.45),isExpressed:e=>e.complexity>=.66&&e.visionRadius>=.42&&(ru(e)===`flier`||e.sociality>=.55)},{id:`warm_blooded`,name:`Endothermie (Warmblüter)`,shortLabel:`Warmblut`,description:`Stabile Körpertemperatur schützt im Winter und Gebirge, kostet aber mehr Grundenergie.`,category:`climate`,epoch:5,minComplexity:.54,requires:[`fur_plumage`],isUnlockedFor:e=>e.complexity>=.54&&e.landAdaptation>=.48,isExpressed:e=>e.complexity>=.54&&e.landAdaptation>=.48&&e.metabolismType>=.46},{id:`echolocation`,name:`Echoortung`,shortLabel:`Sonar`,description:`Hochfrequenzlaute orten Beute und Feinde selbst durch Tarnung und Trübung hindurch.`,category:`sensory`,epoch:5,minComplexity:.56,requires:[`eyes_sensory`,`spatial_memory`],isUnlockedFor:e=>e.complexity>=.56&&(ru(e)===`flier`||ru(e)===`fish`||e.landAdaptation>=.52),isExpressed:e=>e.complexity>=.56&&e.vocal>=.44&&e.visionRadius>=.48},{id:`alarm_calls`,name:`Soziale Warnrufe`,shortLabel:`Warnruf`,description:`Warnt Artgenossen im Umkreis vor Räubern und prägt Gefahrenorte in deren Gedächtnis ein.`,category:`cognition`,epoch:5,minComplexity:.52,requires:[`associative_learning`],isUnlockedFor:e=>e.complexity>=.52&&e.sociality>=.32&&e.vocal>=.34,isExpressed:e=>e.complexity>=.52&&e.sociality>=.34&&e.vocal>=.38&&e.intelligence>=.46},{id:`pack_tactics`,name:`Koordinierte Rudeljagd`,shortLabel:`Rudel`,description:`Zwei oder mehr Jäger derselben Art umzingeln Beute koordiniert von zwei Flanken.`,category:`cognition`,epoch:5,minComplexity:.56,requires:[`associative_learning`,`predation_jaws`],isUnlockedFor:e=>e.complexity>=.56&&e.diet>=.46&&e.intelligence>=.5,isExpressed:e=>e.complexity>=.56&&e.diet>=.48&&e.sociality>=.32&&e.intelligence>=.54},{id:`social_learning`,name:`Kulturelles Lernen`,shortLabel:`Weitergabe`,description:`Jungtiere erben die besten Futter- und Oasenplätze der Eltern; Herden tauschen Wissen.`,category:`cognition`,epoch:5,minComplexity:.62,requires:[`associative_learning`,`brood_care`],isUnlockedFor:e=>e.complexity>=.62&&e.parentalCare>=.34&&e.intelligence>=.6,isExpressed:e=>e.complexity>=.62&&e.parentalCare>=.38&&e.intelligence>=.66},{id:`deceptive_feint`,name:`Täuschungsmanöver`,shortLabel:`Finte`,description:`Schlägt im letzten Moment scharfe Haken gegen schnellere Verfolger.`,category:`cognition`,epoch:5,minComplexity:.58,requires:[`rapid_reflexes`,`associative_learning`],isUnlockedFor:e=>e.complexity>=.58&&e.reflexes>=.46&&e.intelligence>=.54,isExpressed:e=>e.complexity>=.58&&e.stealth>=.44&&e.intelligence>=.6},{id:`tool_baiting`,name:`Werkzeug & Köderlist`,shortLabel:`Werkzeug`,description:`Höchste Kognition: knackt gepanzerte Schalen um 35% effektiver und meidet Fallen.`,category:`cognition`,epoch:5,minComplexity:.68,requires:[`associative_learning`],isUnlockedFor:e=>e.complexity>=.68&&e.intelligence>=.72,isExpressed:e=>e.complexity>=.68&&e.curiosity>=.48&&e.intelligence>=.78&&ru(e)!==`microbe`}],au=new Map(iu.map(e=>[e.id,e]));function ou(e){let t=[];for(let n=0;n<iu.length;n++){let r=iu[n];r.isExpressed(e)&&t.push(r.id)}return t}function su(e){return e.complexity>=.54||ru(e)===`flier`?5:e.complexity>=.4||e.landAdaptation>=.28?4:e.complexity>=.26||e.limbs>=.22||e.armor>=.26?3:e.complexity>=.14||e.segmentation>=.2||e.eyeLevel>=.2?2:1}var cu=440,lu=220,uu=[`forest`,`valley`,`grassland`],du=[`grassland`,`valley`,`savanna`,`forest`],fu=[`swamp`,`beach`],pu=[`desert`,`savanna`],mu=[`shallow_water`,`lake`];function hu(e,t){return e+Math.random()*(t-e)}function gu(e,t){return t>=.92?`dying`:t>=.76?`old`:e>=.5?`mature`:e>=.18?`sapling`:`seedling`}function _u(e){return e===`shallow_water`||e===`lake`?`kelp_bed`:e===`deep_ocean`||e===`mountain`?null:e===`desert`?`cactus`:e===`swamp`?Math.random()<.78?`reed`:`tree`:e===`forest`?Math.random()<.72?`tree`:`bush`:e===`valley`?Math.random()<.56?`tree`:`bush`:e===`grassland`?Math.random()<.34?`tree`:`bush`:e===`savanna`?Math.random()<.25?`cactus`:`bush`:e===`beach`?Math.random()<.6?`reed`:`bush`:null}var vu=class{plants=[];dungs=[];sproutsTotal=0;deathsTotal=0;dungTotal=0;nextPlantId=1;nextDungId=1;pioneerTimer=0;reset(e){this.plants=[],this.dungs=[],this.sproutsTotal=0,this.deathsTotal=0,this.dungTotal=0,this.nextPlantId=1,this.nextDungId=1,this.pioneerTimer=0;let t=Math.max(.7,Math.min(2.6,e.width*e.height/921600));this.seedKind(`tree`,uu,Math.round(44*t),e,!0),this.seedKind(`bush`,du,Math.round(34*t),e,!0),this.seedKind(`reed`,fu,Math.round(18*t),e,!0),this.seedKind(`cactus`,pu,Math.round(12*t),e,!0),this.seedKind(`kelp_bed`,mu,Math.round(15*t),e,!0);for(let t of e.wateringHoles)for(let n=0;n<2&&!(this.plants.length>=cu);n++){let r=n/2*Math.PI*2+Math.random()*1.4,i=t.x+Math.cos(r)*(t.shoreRadius+hu(3,14)),a=t.y+Math.sin(r)*(t.shoreRadius+hu(3,14)),o=e.getBiomeAt(i,a);e.isLandBiome(o)&&this.tryAddPlant(n===0&&o!==`desert`?`reed`:`bush`,i,a,e,!0)}}seedKind(e,t,n,r,i=!1){for(let a=0;a<n&&!(this.plants.length>=cu);a++){let n=r.findRandomPointInBiomes(t,90),a=r.getBiomeAt(n.x,n.y);t.includes(a)&&this.tryAddPlant(e,n.x,n.y,r,i)}}canOccupyBiome(e,t,n){switch(e){case`tree`:return t===`forest`||t===`valley`||t===`grassland`||t===`savanna`&&n>=.56||t===`swamp`&&n>=.62;case`bush`:return t===`grassland`||t===`valley`||t===`savanna`||t===`forest`||t===`beach`||t===`desert`&&n>=.45;case`reed`:return t===`swamp`||t===`beach`;case`cactus`:return t===`desert`||t===`savanna`;case`kelp_bed`:return t===`shallow_water`||t===`lake`}}tryAddPlant(e,t,n,r,i=!1){if(this.plants.length>=cu)return null;let a=Math.min(r.width-16,Math.max(16,t)),o=Math.min(r.height-16,Math.max(16,n)),s=r.getBiomeAt(a,o),c=r.getFertilityAt(a,o);if(!this.canOccupyBiome(e,s,c))return null;let l=e===`tree`?17:10,u=l*l;for(let e=0;e<this.plants.length;e++){let t=this.plants[e],n=t.x-a,r=t.y-o;if(n*n+r*r<u)return null}let d=e===`tree`?hu(155,225):e===`cactus`?hu(130,185):hu(95,145),f=e===`tree`?hu(10.5,15):e===`bush`?hu(6.2,8.8):e===`cactus`?hu(5.8,8):e===`reed`?hu(6,8.6):hu(6.5,9.2),p=i?hu(.45,.96):hu(.06,.14),m=i?hu(d*.12,d*.52):0,h=gu(p,m/d),g={id:this.nextPlantId++,kind:e,x:a,y:o,biome:s,stage:h,growth:p,maxRadius:f,age:m,maxAge:d,health:1,seedCooldown:hu(8,22),fruitCooldown:hu(5,14),hueOffset:hu(-10,12),foliageDensity:hu(.8,1.15)};return this.plants.push(g),this.sproutsTotal++,g}addDung(e,t,n,r){this.dungs.length>=lu&&this.dungs.shift();let i={id:this.nextDungId++,x:e,y:t,nutrients:n,age:0,maxAge:15,radius:2.2+Math.min(1.6,n*.06),biome:r,consumed:!1};return this.dungs.push(i),this.dungTotal++,i}consumeFreshDung(e,t,n,r){let i=n*n;for(let n=0;n<this.dungs.length;n++){let a=this.dungs[n];if(a.consumed)continue;let o=a.x-e,s=a.y-t;if(o*o+s*s<=i)return a.consumed=!0,r.addFertility(a.x,a.y,.05,16),14+Math.min(12,a.nutrients*.45)}return 0}plantGrovesAtRandom(e,t){let n=0;for(let r=0;r<t*3&&n<t;r++){let t=r%3!=2,i=t?uu:du,a=e.findRandomPointInBiomes(i,80);e.addFertility(a.x,a.y,.14,24),this.tryAddPlant(t?`tree`:`bush`,a.x,a.y,e,!0)&&n++}return n}findNearestPlant(e,t,n,r,i=!1){let a=null,o=r*r;for(let r=0;r<this.plants.length;r++){let s=this.plants[r];if(!n.includes(s.kind)||i&&s.stage!==`mature`&&s.stage!==`old`)continue;let c=s.x-e,l=s.y-t,u=c*c+l*l;u<o&&(o=u,a=s)}return a}getTreeCount(){let e=0;for(let t=0;t<this.plants.length;t++)this.plants[t].kind===`tree`&&e++;return e}step(e,t,n,r,i){let a=r.getModifiers(),o=0;for(let n=0;n<this.dungs.length;n++){let r=this.dungs[n];if(!r.consumed){if(r.age+=e,t.isWaterBiome(r.biome)||t.addFertility(r.x,r.y,.014*e*(1+r.nutrients*.04),22),r.age>=r.maxAge){if(!t.isWaterBiome(r.biome)&&(t.addFertility(r.x,r.y,.08,24),t.getFertilityAt(r.x,r.y)>=.52&&this.plants.length<cu&&Math.random()<.28)){let e=_u(r.biome);if(e){let n=this.tryAddPlant(e,r.x+hu(-8,8),r.y+hu(-8,8),t,!1);n&&i.onSprout?.(n)}}}else this.dungs[o++]=r}}this.dungs.length=o;let s=0,c=n.id===`winter`,l=r.activeEvent.kind===`drought`;for(let r=0;r<this.plants.length;r++){let o=this.plants[r];o.age+=e;let u=t.getFertilityAt(o.x,o.y),d=o.kind===`kelp_bed`?n.waterGrowthMult:n.landGrowthMult,f=o.kind===`kelp_bed`?a.waterFoodMult:o.kind===`cactus`?l?1.25:.92:a.landFoodMult,p=o.kind===`tree`?.036:.052;if(o.growth=Math.min(1,o.growth+e*p*(.45+u*.9)*d*f),l&&o.kind!==`cactus`&&o.kind!==`kelp_bed`&&u<.35?o.health-=e*.045:o.stage===`dying`?o.health-=e*.14:o.health=Math.min(1,o.health+e*.03),o.stage=gu(o.growth,o.age/o.maxAge),o.stage===`mature`||o.stage===`old`){if(o.fruitCooldown-=e*d*f,o.fruitCooldown<=0){o.fruitCooldown=o.kind===`tree`?hu(10,17):hu(9,15);let e=hu(0,Math.PI*2),n=hu(4,o.maxRadius+10),r=Math.min(t.width-12,Math.max(12,o.x+Math.cos(e)*n)),a=Math.min(t.height-12,Math.max(12,o.y+Math.sin(e)*n)),s=t.getBiomeAt(r,a);o.kind!==`kelp_bed`&&t.isWaterBiome(s)&&(r=o.x,a=o.y,s=o.biome);let l=`flora`,u=36;if(o.kind===`kelp_bed`)l=`kelp`,u=56;else if(o.kind===`tree`){let e=Math.random();e<.5?(l=`fruit`,u=88):e<.85?(l=`canopy_leaves`,u=76):(l=`flora`,u=42)}else if(o.kind===`bush`){let e=Math.random();e<.5?(l=`berries`,u=38):!c&&e<.75?(l=`nectar`,u=28):(l=`flora`,u=38)}else o.kind===`cactus`&&(Math.random()<.5?(l=`fruit`,u=68):(l=`berries`,u=34));i.onSpawnFood(r,a,l,s,u)}if(o.seedCooldown-=e*d*(.6+u*.8),o.seedCooldown<=0&&(o.seedCooldown=o.kind===`tree`?hu(22,34):hu(16,28),this.plants.length<cu&&Math.random()<.32+u*.35)){let e=hu(0,Math.PI*2),n=hu(22,62),r=o.x+Math.cos(e)*n,a=o.y+Math.sin(e)*n,s=this.tryAddPlant(o.kind,r,a,t,!1);s&&i.onSprout?.(s)}}o.age>=o.maxAge||o.health<=0?(this.deathsTotal++,t.addFertility(o.x,o.y,.22,28),i.onSpawnFood(o.x,o.y,`detritus`,o.biome,38),i.onDeath?.(o)):this.plants[s++]=o}if(this.plants.length=s,t.relaxFertility(e),this.pioneerTimer+=e,this.pioneerTimer>=2.2&&(this.pioneerTimer=0,this.plants.length<180)){let e=t.findRandomPointInBiomes([`forest`,`valley`,`grassland`,`swamp`,`desert`,`shallow_water`,`lake`],60),n=_u(t.getBiomeAt(e.x,e.y));if(n){let r=this.tryAddPlant(n,e.x,e.y,t,!1);r&&i.onSprout?.(r)}}}};function yu(e){return e<0?0:e>1?1:e}function Z(e,t,n){return e<t?t:e>n?n:e}function Q(e,t){return e+Math.random()*(t-e)}function $(){let e=0,t=0;for(;e===0;)e=Math.random();for(;t===0;)t=Math.random();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*t)}function bu(e){let t=ru(e),n=ou(e),r=t===`microbe`?1:t===`insect`?3:Math.min(5,2+Math.floor(e.segmentation*3.5)),i;i=t===`microbe`?1.8+e.size*1.4:t===`insect`?3.2+e.size*3.2:t===`flier`?4.2+e.size*4:t===`fish`?4.4+e.size*9.4:t===`amphibian`?5+e.size*7.6:6.6+e.size*12.6;let a=i,o=(a/8)**1.85*(1+(r-1)*.04)*(t===`flier`?.72:t===`insect`?.76:1),s=1-e.armor*.26,c=t===`microbe`?.62:t===`insect`?1.12+e.limbs*.1:1+e.limbs*.14,l=t===`flier`?1.18+e.wings*.14:1,u=n.includes(`streamlined_body`)?1.1:1,d=n.includes(`cilia_propulsion`)?1.12:1,f=(48+e.speed*134)*s*c*l*u,p=e.eyeLevel>=.2?e.eyeLevel*44:0,m=n.includes(`lateral_line`)?26:0,h=n.includes(`electroreception`),g=n.includes(`echolocation`),_=(h?20:0)+(g?32:0),v=58+e.visionRadius*145+p+m+_,y=n.includes(`compound_eyes`)?.08:0,b=Math.min(.49,.25+(1-e.diet)*.16+y)*Math.PI,x=1;t===`insect`?x=.81:t===`microbe`?x=.72:t===`fish`||t===`amphibian`||t===`land_vertebrate`?x=.86:t===`flier`&&(x=.9);let S=n.includes(`courtship_mating`),C=n.includes(`nest_building`),w=n.includes(`brood_care`),T=n.includes(`desert_adaptation`),E=n.includes(`warm_blooded`),D=n.includes(`gills_ram`),O=S?1+e.display*.08:1,k=E?1.14:1,A=D?.88:1,ee=(1.12-e.efficiency*.56)*(1+e.armor*.12)*x*O*k*A,j=(210+e.speed*180)*(1.12-e.efficiency*.34)*s*d*(t===`insect`?1.15:1),te=n.includes(`rapid_reflexes`)?1.18:1,M=(3.4+(1-e.size)*2.4)*(1.1-e.efficiency*.26)*te*(t===`insect`?1.25:1),ne=n.includes(`fat_reserves`)?1.35:1,N=t===`flier`?.94:t===`insect`?.92:1,re=((t===`microbe`?76:104)+o**.85*90)*(1+e.segmentation*.2)*ne*N,P=re*(t===`insect`||t===`microbe`?.56:.58),F=n.includes(`armor_shell`)?e.armor*.62:0,I=n.includes(`camouflage_patterns`)?e.pattern*.38:0,ie=n.includes(`chromatophores`)?.14:0,ae=n.includes(`burrow_shelter`)?.1:0,oe=S?e.display*.14:0,L=Math.min(.68,Math.max(0,I+ie+ae-oe)),se=n.includes(`venom_glands`)?e.venom*.65:0,ce=n.includes(`spiny_fins`)?.36:0,le=(n.includes(`horns_antlers`)?e.horns*.65:0)+ce,ue=n.includes(`fur_plumage`),de=E?.26:0,fe=Math.min(.98,(ue?.35+e.insulation*.65:t===`fish`?.65:.14+e.fatStorage*.25)+de),pe=T?Math.min(.98,.72+e.aridityTolerance*.28):ue?Math.max(.15,.85-e.insulation*.65):.78,me=n.includes(`burrow_shelter`)?.14:0,he=Math.min(.98,(T?.55+e.aridityTolerance*.45:e.aridityTolerance*.32)+me),ge=n.includes(`hibernation`)||n.includes(`spore_cyst`)||t===`insect`&&e.fatStorage>=.2,_e=n.includes(`ambush_sprint`),ve=t===`microbe`||t===`fish`||t===`amphibian`,ye=(n.includes(`nerve_net`)?.04:0)+(n.includes(`ganglia_brain`)?.06:0)+(n.includes(`spatial_memory`)?.07:0)+(n.includes(`associative_learning`)?.08:0)+(n.includes(`social_learning`)?.05:0)+(n.includes(`tool_baiting`)?.06:0),be=yu(e.intelligence*.72+ye),xe=be>=.84?5:be>=.66?4:be>=.44?3:be>=.22?2:1;return{bodyPlan:t,radius:a,mass:o,maxSpeed:f,acceleration:j,turnRate:M,visionPx:v,visionHalfAngle:b,metabolicMultiplier:ee,maxEnergy:re,reproductionThreshold:P,segmentCount:r,defenseFactor:F,camouflageFactor:L,venomFactor:se,hornCounterFactor:le,coldTolerance:fe,heatTolerance:pe,desertTolerance:he,canHibernate:ge,canSprint:_e,canSwim:ve,canCourt:S,canBuildNest:C,hasBroodCare:w,intelligenceScore:be,intelligenceTier:xe,memoryCapacity:xe===1?0:xe===2?1:xe,brainEnergyCost:1+e.intelligence**1.45*.18*(1-e.efficiency*.28),waterRetentionFactor:n.includes(`water_retention`)?.78:1,venomResistance:n.includes(`venom_immunity`)?.45:1,hasMimicry:n.includes(`warning_mimicry`),hasElectroreception:h,hasEcholocation:g,hasAlarmCalls:n.includes(`alarm_calls`),hasPackTactics:n.includes(`pack_tactics`),hasSocialLearning:n.includes(`social_learning`),hasDeceptiveFeint:n.includes(`deceptive_feint`),hasToolBaiting:n.includes(`tool_baiting`),activeFeatures:n}}function xu(e){return{speed:e===0?Q(.28,.56):Q(.32,.62),size:e===0?Q(.16,.34):Q(.22,.4),visionRadius:Q(.28,.58),efficiency:Q(.46,.78),diet:e===0?Q(.04,.16):Q(.14,.26),complexity:Q(.03,.08),segmentation:Q(0,.04),limbs:Q(0,.03),landAdaptation:Q(0,.04),exoskeleton:0,eyeLevel:Q(.02,.08),armor:0,pattern:Q(.02,.08),wings:0,venom:0,horns:0,insulation:0,fatStorage:Q(.05,.15),sociality:Q(.08,.22),hueShift:e===0?Q(.36,.52):Q(.5,.68),display:Q(.06,.18),parentalCare:Q(.04,.14),aridityTolerance:Q(.12,.28),intelligence:Q(.03,.14),curiosity:Q(.18,.52),reflexes:Q(.15,.42),vocal:Q(0,.12),metabolismType:Q(.12,.36),stealth:Q(.12,.36)}}function Su(e,t,n,r){return Z(e+$()*t,n,r)}function Cu(e,t,n=8){let r=Math.random()<.06?1.85:1,i=t*.36*r,a;if(e.complexity<.18&&Math.random()<.42)a=Z(e.complexity+$()*.02,.04,.16);else{let i=((e.complexity<.55?.036:.008)+Math.min(.015,n*4e-4))*(.75+t*3.5),o=(.024+t*.18)*r;a=Z(e.complexity+i+$()*o,.02,1)}let o=a>=.44&&e.landAdaptation>=.48&&e.exoskeleton<.34&&e.wings<.32?.028*(.75+t*2.2):0,s=Su(e.size+o,i,.05,.96),c=Su(e.speed,i,.05,.96),l=Su(e.visionRadius,i,.05,.96),u=Su(e.efficiency,i,.05,.96),d={...e,complexity:a,size:s,speed:c,visionRadius:l,efficiency:u},f=au.get(`eyes_sensory`)?.isUnlockedFor(d)??!1,p=au.get(`multicellular`)?.isUnlockedFor(d)??!1,m=f?Z(e.eyeLevel+.055+$()*(.05+t*.25),.05,1):Z(e.eyeLevel*.9+Q(0,.03),0,.14),h=a<.18?Z(e.segmentation*.85,0,.14):p?Z(e.segmentation+.058+$()*(.05+t*.25),.04,1):Z(e.segmentation*.9+Q(0,.02),0,.14);d.eyeLevel=m,d.segmentation=h;let g=au.get(`predation_jaws`)?.isUnlockedFor(d)??!1,_=au.get(`fins_tail`)?.isUnlockedFor(d)??!1,v=au.get(`armor_shell`)?.isUnlockedFor(d)??!1,y=au.get(`camouflage_patterns`)?.isUnlockedFor(d)??!1,b=au.get(`venom_glands`)?.isUnlockedFor(d)??!1,x=au.get(`fat_reserves`)?.isUnlockedFor(d)??!1,S=_?Z(e.limbs+.056+$()*(.05+t*.26),.04,1):Z(e.limbs*.9+Q(0,.02),0,.14);d.limbs=S;let C=au.get(`amphibious_limbs`)?.isUnlockedFor(d)??!1,w=e.landAdaptation;if(!C)w=Z(e.landAdaptation*.92+Q(0,.02),0,.16);else if(e.landAdaptation<.25)w=Math.random()<.21?Z(e.landAdaptation+Q(.14,.26),.02,1):Z(e.landAdaptation+$()*.04,0,.23);else if(e.landAdaptation<.58){let n=Math.random();w=n<.38?Z(e.landAdaptation+Q(.12,.24),.02,1):n<.46?Z(e.landAdaptation-Q(.12,.2),.02,1):Z(e.landAdaptation+$()*(.05+t*.22),.24,.62)}else w=Z(e.landAdaptation+$()*(.045+t*.22),.45,1);d.landAdaptation=w;let T=a>=.4&&w>=.42&&s<=.52,E=e.exoskeleton;T?e.exoskeleton<.36?Math.random()<.16?(E=Q(.42,.68),s>.45&&(s=Q(.26,.42),d.size=s)):E=Z(e.exoskeleton+$()*.04,0,.28):E=Z(e.exoskeleton+$()*(.05+t*.2),.36,1):E=Z(e.exoskeleton*.9,0,.25),d.exoskeleton=E;let D=v&&E<.36?Z(e.armor+$()*(.055+t*.28)+(Math.random()<.3?.05:-.01),0,1):Z(e.armor*.85,0,.2);d.armor=D;let O=a>=.62&&w>=.42&&E<.36&&s<=.56&&D<=.34,k=0;O?e.wings<.34?Math.random()<.22?(k=Q(.4,.64),s=Q(.26,.43),D=Math.min(D,.18),d.size=s,d.armor=D):k=Z(e.wings+$()*.04,0,.25):k=Z(e.wings+$()*(.05+t*.22),.28,1):E>=.36&&a>=.52&&(k=Z(e.wings+$()*.08+.03,0,.85));let A=y?Z(e.pattern+.045+$()*(.05+t*.25),.04,1):Z(e.pattern*.92+Q(0,.03),0,.18),ee=b?Z(e.venom+(Math.random()<.3?.09:-.01)+$()*(.05+t*.24),0,1):0,j=x?Z(e.fatStorage+.045+$()*(.05+t*.24),0,1):Z(e.fatStorage+$()*.03,0,.28),te=au.get(`fur_plumage`)?.isUnlockedFor(d)??!1?Z(e.insulation+.018+$()*(.055+t*.24),0,1):Z(e.insulation*.9,0,.2),M=au.get(`horns_antlers`)?.isUnlockedFor(d)??!1?Z(e.horns+(Math.random()<.32?.09:-.01)+$()*(.05+t*.24),0,1):0,ne=Z(e.sociality+(a>=.5?.03:0)+$()*(.05+t*.24),0,1),N=g?1:.38,re=a>=.46&&w>=.52&&E<.34&&k<.32&&s>=.34,P;if(g&&re&&e.diet<.45&&Math.random()<.11)P=Q(.56,.82);else if(re&&e.diet>.55&&Math.random()<.11)P=Q(.1,.28);else{let t=g&&e.diet<.5&&Math.random()<.12?.08:e.diet>.62&&Math.random()<.08?-.05:0;P=Z(e.diet+t+$()*(i*.95),0,N)}let F=Z(e.hueShift+$()*(.03+t*.16),0,1),I=au.get(`courtship_mating`)?.isUnlockedFor(d)??!1?Z(e.display+.044+$()*(.055+t*.24),.06,1):Z(e.display*.92+Q(0,.02),0,.24),ie=a>=.42&&(S>=.22||E>=.36)?Z(e.parentalCare+.048+$()*(.055+t*.26),.06,1):Z(e.parentalCare*.92+Q(0,.02),0,.24),ae=a>=.4&&w>=.42?Z(e.aridityTolerance+(te<.38?.038:-.01)+$()*(.055+t*.25),.05,1):Z(e.aridityTolerance+$()*.03,.05,.38),oe;if(a<.22)oe=Z(e.intelligence+$()*.03+.008,.02,.24);else if(E>=.36)oe=Z(e.intelligence+(Math.random()<.28?.025:-.015)+$()*.04,.05,.62);else{let n=Math.random(),r=n<.44?.036+t*.18:n>.72?-.03:.004;oe=Z(e.intelligence+r+$()*(.05+t*.24),.04,1)}let L=a>=.2?Z(e.curiosity+.02+$()*(.055+t*.24),.05,1):Z(e.curiosity+$()*.04,.08,.58),se=a>=.22?Z(e.reflexes+.024+$()*(.055+t*.24),.08,1):Z(e.reflexes+$()*.04,.1,.52),ce=a>=.32?Z(e.vocal+.045+$()*(.055+t*.24),.02,1):Z(e.vocal+$()*.03,0,.26),le=a>=.38&&w>=.4?Z(e.metabolismType+.03+$()*(.05+t*.24),.08,1):Z(e.metabolismType+$()*.03,.08,.42),ue=a>=.2?Z(e.stealth+.022+$()*(.055+t*.24),.05,1):Z(e.stealth+$()*.04,.08,.42);return{speed:c,size:s,visionRadius:l,efficiency:u,diet:P,complexity:a,segmentation:h,limbs:S,landAdaptation:w,exoskeleton:E,eyeLevel:m,armor:D,pattern:A,wings:k,venom:ee,horns:M,insulation:te,fatStorage:j,sociality:ne,hueShift:F,display:I,parentalCare:ie,aridityTolerance:ae,intelligence:oe,curiosity:L,reflexes:se,vocal:ce,metabolismType:le,stealth:ue}}function wu(e,t){let n=.25+Math.random()*.5;return e*n+t*(1-n)}function Tu(e,t,n,r=10){return Cu({speed:wu(e.speed,t.speed),size:wu(e.size,t.size),visionRadius:wu(e.visionRadius,t.visionRadius),efficiency:wu(e.efficiency,t.efficiency),diet:Math.abs(e.diet-t.diet)>.24?Math.random()<.5?e.diet:t.diet:wu(e.diet,t.diet),complexity:Math.max(e.complexity,t.complexity)*.65+Math.min(e.complexity,t.complexity)*.35,segmentation:wu(e.segmentation,t.segmentation),limbs:wu(e.limbs,t.limbs),landAdaptation:wu(e.landAdaptation,t.landAdaptation),exoskeleton:Math.random()<.5?e.exoskeleton:t.exoskeleton,eyeLevel:wu(e.eyeLevel,t.eyeLevel),armor:wu(e.armor,t.armor),pattern:wu(e.pattern,t.pattern),wings:Math.random()<.5?e.wings:t.wings,venom:wu(e.venom,t.venom),horns:wu(e.horns,t.horns),insulation:wu(e.insulation,t.insulation),fatStorage:wu(e.fatStorage,t.fatStorage),sociality:wu(e.sociality,t.sociality),hueShift:wu(e.hueShift,t.hueShift),display:wu(e.display,t.display),parentalCare:wu(e.parentalCare,t.parentalCare),aridityTolerance:wu(e.aridityTolerance,t.aridityTolerance),intelligence:wu(e.intelligence,t.intelligence),curiosity:wu(e.curiosity,t.curiosity),reflexes:wu(e.reflexes,t.reflexes),vocal:wu(e.vocal,t.vocal),metabolismType:wu(e.metabolismType,t.metabolismType),stealth:wu(e.stealth,t.stealth)},n*.9,r)}function Eu(e){return e<.36?`herbivore`:e<=.64?`omnivore`:`predator`}function Du(e,t){let n=(e.speed-t.speed)*.7,r=(e.size-t.size)*1.1,i=(e.diet-t.diet)*1.8,a=(e.landAdaptation-t.landAdaptation)*1.8,o=(e.exoskeleton-t.exoskeleton)*1.9,s=(e.wings-t.wings)*2.1,c=(e.armor-t.armor)*1.1,l=(e.segmentation-t.segmentation)*.9,u=(e.hueShift-t.hueShift)*1.2,d=(e.display-t.display)*.45,f=(e.parentalCare-t.parentalCare)*.45,p=(e.aridityTolerance-t.aridityTolerance)*.55,m=(e.intelligence-t.intelligence)*.8,h=(e.stealth-t.stealth)*.5;return Math.sqrt(n*n+r*r+i*i+a*a+o*o+s*s+c*c+l*l+u*u+d*d+f*f+p*p+m*m+h*h)}function Ou(e,t){if(e===`microbe`)return 1;let n=t.intelligence*.68+Math.max(0,t.complexity-.28)*.32;return n<.15?1:n<.25?2:n<.35?3:n<.45?4:n<.56?5:n<.67?6:n<.78?7:8}function ku(e){return e.evolutionStage>=1&&e.evolutionStage<=8?e.evolutionStage:Ou(e.bodyPlan,e.genome)}function Au(e){return e.bodyPlan===`flier`||e.bodyPlan===`insect`&&e.genome.wings>=.34?`air`:e.bodyPlan===`amphibian`?`amphibian`:e.bodyPlan===`microbe`||e.bodyPlan===`fish`?`water`:`land`}function ju(e,t){let n=xu(+(t===`air`||t===`amphibian`));if(t===`water`)switch(e){case 1:return{...n,speed:.42,size:.22,visionRadius:.42,efficiency:.7,diet:.12,complexity:.08,segmentation:.12,limbs:.06,landAdaptation:.02,intelligence:.08,stealth:.28,hueShift:.46};case 2:return{...n,speed:.54,size:.28,visionRadius:.54,efficiency:.68,diet:.24,complexity:.32,segmentation:.36,limbs:.22,landAdaptation:.05,eyeLevel:.45,stealth:.36,intelligence:.24,curiosity:.4,reflexes:.48,hueShift:.52};case 3:return{...n,speed:.6,size:.42,visionRadius:.6,efficiency:.65,diet:.42,complexity:.42,segmentation:.46,limbs:.28,landAdaptation:.06,eyeLevel:.52,stealth:.42,intelligence:.32,curiosity:.46,reflexes:.54,hueShift:.56};case 4:return{...n,speed:.66,size:.56,visionRadius:.66,efficiency:.62,diet:.66,complexity:.54,segmentation:.52,limbs:.34,landAdaptation:.08,eyeLevel:.6,armor:.2,venom:.22,stealth:.44,intelligence:.42,curiosity:.52,reflexes:.6,hueShift:.08};case 5:return{...n,speed:.7,size:.7,visionRadius:.72,efficiency:.6,diet:.7,complexity:.66,segmentation:.58,limbs:.4,landAdaptation:.08,eyeLevel:.66,armor:.38,pattern:.48,sociality:.46,parentalCare:.44,intelligence:.52,curiosity:.58,reflexes:.66,vocal:.44,hueShift:.62};case 6:return{...n,speed:.78,size:.82,visionRadius:.78,efficiency:.58,diet:.82,complexity:.78,segmentation:.64,limbs:.44,landAdaptation:.06,eyeLevel:.74,armor:.34,pattern:.56,sociality:.58,parentalCare:.56,intelligence:.64,curiosity:.64,reflexes:.74,vocal:.54,metabolismType:.58,hueShift:.04};case 7:return{...n,speed:.8,size:.88,visionRadius:.84,efficiency:.62,diet:.8,complexity:.88,segmentation:.68,limbs:.48,landAdaptation:.1,eyeLevel:.82,armor:.32,pattern:.62,sociality:.78,display:.58,parentalCare:.74,intelligence:.78,curiosity:.74,reflexes:.78,vocal:.74,metabolismType:.72,stealth:.46,hueShift:.5};case 8:return{...n,speed:.82,size:.86,visionRadius:.88,efficiency:.66,diet:.74,complexity:.96,segmentation:.72,limbs:.52,landAdaptation:.12,eyeLevel:.88,armor:.3,pattern:.66,sociality:.86,display:.66,parentalCare:.84,intelligence:.92,curiosity:.86,reflexes:.84,vocal:.86,metabolismType:.8,stealth:.54,hueShift:.48}}if(t===`amphibian`)switch(e){case 1:return{...n,speed:.44,size:.24,visionRadius:.46,efficiency:.68,diet:.18,complexity:.4,segmentation:.24,limbs:.28,landAdaptation:.36,exoskeleton:.04,eyeLevel:.4,stealth:.34,intelligence:.14,curiosity:.34,reflexes:.42,hueShift:.32};case 2:return{...n,speed:.5,size:.32,visionRadius:.54,efficiency:.66,diet:.28,complexity:.46,segmentation:.28,limbs:.34,landAdaptation:.38,exoskeleton:.04,eyeLevel:.48,stealth:.4,intelligence:.24,curiosity:.44,reflexes:.48,hueShift:.36};case 3:return{...n,speed:.54,size:.42,visionRadius:.6,efficiency:.64,diet:.44,complexity:.52,segmentation:.32,limbs:.4,landAdaptation:.44,exoskeleton:.04,eyeLevel:.54,stealth:.44,vocal:.4,intelligence:.32,curiosity:.5,reflexes:.54,parentalCare:.38,hueShift:.34};case 4:return{...n,speed:.58,size:.56,visionRadius:.66,efficiency:.62,diet:.56,complexity:.62,segmentation:.36,limbs:.46,landAdaptation:.46,exoskeleton:.04,eyeLevel:.6,armor:.18,stealth:.46,vocal:.48,sociality:.44,parentalCare:.48,intelligence:.42,curiosity:.56,reflexes:.58,hueShift:.28};case 5:return{...n,speed:.62,size:.68,visionRadius:.72,efficiency:.62,diet:.66,complexity:.72,segmentation:.4,limbs:.52,landAdaptation:.48,exoskeleton:.04,eyeLevel:.68,armor:.32,pattern:.48,stealth:.48,vocal:.54,sociality:.52,parentalCare:.56,intelligence:.52,curiosity:.62,reflexes:.64,metabolismType:.54,hueShift:.22};case 6:return{...n,speed:.66,size:.78,visionRadius:.76,efficiency:.62,diet:.74,complexity:.82,segmentation:.42,limbs:.56,landAdaptation:.5,exoskeleton:.03,eyeLevel:.74,armor:.36,horns:.3,venom:.26,pattern:.56,stealth:.5,vocal:.62,sociality:.62,parentalCare:.64,intelligence:.64,curiosity:.68,reflexes:.7,metabolismType:.62,hueShift:.16};case 7:return{...n,speed:.68,size:.72,visionRadius:.82,efficiency:.66,diet:.6,complexity:.9,segmentation:.44,limbs:.68,landAdaptation:.53,exoskeleton:.02,eyeLevel:.8,armor:.26,pattern:.58,stealth:.54,vocal:.72,sociality:.74,display:.6,parentalCare:.74,intelligence:.78,curiosity:.78,reflexes:.76,metabolismType:.7,hueShift:.42};case 8:return{...n,speed:.72,size:.76,visionRadius:.86,efficiency:.68,diet:.64,complexity:.96,segmentation:.46,limbs:.78,landAdaptation:.55,exoskeleton:.02,eyeLevel:.86,armor:.28,pattern:.64,stealth:.58,vocal:.82,sociality:.86,display:.68,parentalCare:.84,intelligence:.92,curiosity:.86,reflexes:.84,metabolismType:.78,hueShift:.4}}if(t===`air`)switch(e){case 1:return{...n,speed:.48,size:.16,visionRadius:.5,efficiency:.7,diet:.16,complexity:.4,segmentation:.4,limbs:.32,landAdaptation:.56,exoskeleton:.46,eyeLevel:.46,wings:.36,stealth:.4,intelligence:.12,curiosity:.36,reflexes:.48,hueShift:.12};case 2:return{...n,speed:.56,size:.24,visionRadius:.58,efficiency:.68,diet:.3,complexity:.48,segmentation:.48,limbs:.42,landAdaptation:.62,exoskeleton:.52,eyeLevel:.54,wings:.44,stealth:.44,intelligence:.24,curiosity:.46,reflexes:.54,hueShift:.16};case 3:return{...n,speed:.64,size:.34,visionRadius:.64,efficiency:.66,diet:.46,complexity:.56,segmentation:.54,limbs:.5,landAdaptation:.68,exoskeleton:.56,eyeLevel:.58,wings:.54,venom:.26,stealth:.46,intelligence:.34,curiosity:.52,reflexes:.6,hueShift:.1};case 4:return{...n,speed:.72,size:.28,visionRadius:.72,efficiency:.64,diet:.36,complexity:.65,segmentation:.26,limbs:.36,landAdaptation:.7,exoskeleton:.04,eyeLevel:.7,armor:.08,wings:.56,insulation:.44,sociality:.46,display:.48,parentalCare:.54,aridityTolerance:.44,intelligence:.42,curiosity:.56,reflexes:.66,vocal:.5,metabolismType:.66,stealth:.36,hueShift:.58};case 5:return{...n,speed:.76,size:.34,visionRadius:.76,efficiency:.64,diet:.5,complexity:.72,segmentation:.28,limbs:.4,landAdaptation:.74,exoskeleton:.04,eyeLevel:.76,armor:.1,wings:.64,insulation:.48,fatStorage:.38,sociality:.56,display:.56,parentalCare:.62,aridityTolerance:.5,intelligence:.54,curiosity:.62,reflexes:.7,vocal:.58,metabolismType:.72,stealth:.38,hueShift:.62};case 6:return{...n,speed:.82,size:.4,visionRadius:.84,efficiency:.62,diet:.74,complexity:.8,segmentation:.3,limbs:.46,landAdaptation:.78,exoskeleton:.04,eyeLevel:.82,armor:.14,wings:.74,insulation:.52,fatStorage:.42,sociality:.62,display:.62,parentalCare:.68,aridityTolerance:.56,intelligence:.64,curiosity:.68,reflexes:.78,vocal:.66,metabolismType:.76,stealth:.44,hueShift:.06};case 7:return{...n,speed:.86,size:.44,visionRadius:.88,efficiency:.64,diet:.78,complexity:.88,segmentation:.32,limbs:.52,landAdaptation:.82,exoskeleton:.03,eyeLevel:.86,armor:.18,wings:.82,insulation:.56,fatStorage:.48,sociality:.72,display:.68,parentalCare:.74,aridityTolerance:.62,intelligence:.76,curiosity:.76,reflexes:.84,vocal:.76,metabolismType:.8,stealth:.48,hueShift:.74};case 8:return{...n,speed:.88,size:.45,visionRadius:.92,efficiency:.68,diet:.64,complexity:.96,segmentation:.34,limbs:.58,landAdaptation:.86,exoskeleton:.02,eyeLevel:.9,armor:.2,wings:.88,insulation:.6,fatStorage:.52,sociality:.84,display:.74,parentalCare:.84,aridityTolerance:.68,intelligence:.9,curiosity:.88,reflexes:.88,vocal:.86,metabolismType:.84,stealth:.54,hueShift:.78}}switch(e){case 1:return{...n,speed:.46,size:.18,visionRadius:.46,efficiency:.7,diet:.16,complexity:.4,segmentation:.4,limbs:.3,landAdaptation:.56,exoskeleton:.48,wings:0,eyeLevel:.42,stealth:.42,intelligence:.12,curiosity:.34,reflexes:.44,hueShift:.22};case 2:return{...n,speed:.54,size:.28,visionRadius:.54,efficiency:.68,diet:.3,complexity:.45,segmentation:.48,limbs:.4,landAdaptation:.64,exoskeleton:.56,wings:0,eyeLevel:.48,stealth:.44,intelligence:.24,curiosity:.44,reflexes:.5,hueShift:.18};case 3:return{...n,speed:.6,size:.38,visionRadius:.62,efficiency:.66,diet:.44,complexity:.52,segmentation:.28,limbs:.4,landAdaptation:.68,exoskeleton:.04,wings:0,eyeLevel:.58,armor:.16,stealth:.46,vocal:.38,intelligence:.34,curiosity:.5,reflexes:.56,parentalCare:.4,hueShift:.28};case 4:return{...n,speed:.68,size:.54,visionRadius:.7,efficiency:.64,diet:.54,complexity:.64,segmentation:.3,limbs:.48,landAdaptation:.76,exoskeleton:.04,wings:0,eyeLevel:.68,armor:.22,pattern:.42,insulation:.42,fatStorage:.42,sociality:.46,display:.46,parentalCare:.52,aridityTolerance:.5,intelligence:.44,curiosity:.56,reflexes:.62,vocal:.48,metabolismType:.62,stealth:.42,hueShift:.12};case 5:return{...n,speed:.66,size:.68,visionRadius:.74,efficiency:.64,diet:.64,complexity:.74,segmentation:.32,limbs:.54,landAdaptation:.8,exoskeleton:.04,wings:0,eyeLevel:.72,armor:.3,pattern:.48,horns:.42,insulation:.48,fatStorage:.48,sociality:.52,display:.54,parentalCare:.58,aridityTolerance:.56,intelligence:.54,curiosity:.6,reflexes:.64,vocal:.54,metabolismType:.68,stealth:.44,hueShift:.08};case 6:return{...n,speed:.74,size:.8,visionRadius:.8,efficiency:.62,diet:.78,complexity:.84,segmentation:.34,limbs:.56,landAdaptation:.84,exoskeleton:.03,wings:0,eyeLevel:.78,armor:.34,pattern:.54,horns:.46,insulation:.52,fatStorage:.54,sociality:.68,display:.6,parentalCare:.66,aridityTolerance:.6,intelligence:.66,curiosity:.68,reflexes:.72,vocal:.64,metabolismType:.74,stealth:.48,hueShift:.04};case 7:return{...n,speed:.7,size:.68,visionRadius:.84,efficiency:.68,diet:.56,complexity:.9,segmentation:.36,limbs:.74,landAdaptation:.88,exoskeleton:.02,wings:0,eyeLevel:.84,armor:.24,pattern:.58,horns:.24,insulation:.56,fatStorage:.54,sociality:.76,display:.64,parentalCare:.76,aridityTolerance:.64,intelligence:.78,curiosity:.8,reflexes:.78,vocal:.76,metabolismType:.76,stealth:.56,hueShift:.44};case 8:return{...n,speed:.74,size:.74,visionRadius:.88,efficiency:.7,diet:.6,complexity:.96,segmentation:.38,limbs:.84,landAdaptation:.92,exoskeleton:.02,wings:0,eyeLevel:.88,armor:.28,pattern:.64,horns:.28,insulation:.6,fatStorage:.58,sociality:.88,display:.7,parentalCare:.86,aridityTolerance:.7,intelligence:.92,curiosity:.88,reflexes:.84,vocal:.86,metabolismType:.82,stealth:.6,hueShift:.76}}}var Mu=class{controlledCreatureId=null;playTimeScale=.25;input={forward:0,strafe:0,vertical:0,sprintHeld:!1,cameraYaw:0};cooldowns=new Map;lastFeedback=null;reset(){this.controlledCreatureId=null,this.playTimeScale=.25,this.input={forward:0,strafe:0,vertical:0,sprintHeld:!1,cameraYaw:0},this.cooldowns.clear(),this.lastFeedback=null}togglePlayTimeScale(){this.playTimeScale=this.playTimeScale===.25?.5:this.playTimeScale===.5?1:.25;let e=this.playTimeScale===.25?`Spieltempo: 0.25× (Sehr ruhig & reaktionsstark)`:this.playTimeScale===.5?`Spieltempo: 0.5× (Entspannt & taktisch)`:`Spieltempo: 1.0× (Echtzeit)`;return this.pushFeedback(e,`#38bdf8`),this.playTimeScale}pushNotice(e,t=`#2dd4bf`){this.pushFeedback(e,t)}getControlledCreature(e){if(this.controlledCreatureId===null)return null;let t=e.getCreatureById(this.controlledCreatureId);return!t||!t.alive?null:t}possess(e,t){let n=this.getControlledCreature(e);n&&n.id!==t&&(n.isPlayerControlled=!1);let r=e.getCreatureById(t);if(!r||!r.alive)return this.controlledCreatureId=null,null;n||(this.playTimeScale=.25),r.isPlayerControlled=!0,r.isHibernating=!1,this.controlledCreatureId=r.id,this.cooldowns.clear();let i=Rl(r);return this.pushFeedback(`Steuere jetzt Artgenosse (${i.label})`,`#2dd4bf`),r}release(e){let t=this.getControlledCreature(e);t&&(t.isPlayerControlled=!1,t.isHiding=!1,t.shelteredInId=null),this.controlledCreatureId=null,this.input.forward=0,this.input.strafe=0,this.input.vertical=0,this.input.sprintHeld=!1,this.pushFeedback(`Freie Beobachter-Kamera aktiv`,`#94a3b8`)}cycleCreature(e,t=!0){let n=e.creatures.filter(e=>e.alive);if(n.length===0)return null;let r=this.getControlledCreature(e),i=n.slice().sort((e,t)=>{let n=e.traits.activeFeatures.length*10+e.traits.radius;return t.traits.activeFeatures.length*10+t.traits.radius-n});if(!r)return this.possess(e,i[0].id);if(t){let t=i.find(e=>e.id!==r.id&&e.speciesId!==r.speciesId);if(t)return this.possess(e,t.id)}let a=i[(i.findIndex(e=>e.id===r.id)+1)%i.length];return this.possess(e,a.id)}triggerAbility(e,t){let n=this.getControlledCreature(e);if(!n)return{ok:!1,message:`Keine Kreatur aktiv übernommen.`};let r=Bl(t);if(!r)return{ok:!1,message:`Unbekannte Fähigkeit: ${t}`};if(!r.isUnlocked(n))return this.pushFeedback(`Gesperrt: ${r.unlockHint}`,`#facc15`),{ok:!1,message:r.unlockHint};let i=this.cooldowns.get(r.id)??0;if(i>0)return{ok:!1,message:`${r.shortLabel} noch ${i.toFixed(1)}s abklingend`};let a={sim:e,creature:n,cameraYaw:this.input.cameraYaw},o=r.canExecute(a);if(!o.ok){let e=o.reason??`${r.shortLabel} gerade nicht möglich.`;return this.pushFeedback(e,`#facc15`),{ok:!1,message:e}}if(r.energyCost>0&&n.energy<=r.energyCost)return this.pushFeedback(`Zu wenig Energie!`,`#f87171`),{ok:!1,message:`Zu wenig Energie!`};let s=r.execute(a);return s.ok&&(r.energyCost>0&&(n.energy=Math.max(1,n.energy-r.energyCost)),r.cooldownSec>0&&this.cooldowns.set(r.id,r.cooldownSec)),this.pushFeedback(s.message,s.color??(s.ok?`#2dd4bf`:`#facc15`)),s}getAbilitiesForUi(e){let t=this.getControlledCreature(e);return t?Vl({sim:e,creature:t,cameraYaw:this.input.cameraYaw},this.cooldowns):[]}tickTimers(e,t){for(let[e,n]of this.cooldowns.entries()){let r=n-t;r<=0?this.cooldowns.delete(e):this.cooldowns.set(e,r)}if(this.lastFeedback&&(this.lastFeedback.remainingSec-=t,this.lastFeedback.remainingSec<=0&&(this.lastFeedback=null)),this.controlledCreatureId!==null){let t=e.getCreatureById(this.controlledCreatureId);if(!t||!t.alive){let n=e.creatures.find(e=>e.alive&&(e.parentId===this.controlledCreatureId||e.speciesId===t?.speciesId));n?(this.possess(e,n.id),this.pushFeedback(`Kreatur gestorben — Übernahme eines Artgenossen!`,`#fb923c`)):(this.controlledCreatureId=null,this.pushFeedback(`Gesteuerte Kreatur verstorben — Kamera frei.`,`#f87171`))}}}stepControlledCreature(e,t,n){let r=this.input.forward,i=this.input.strafe,a=Math.abs(r)>.05||Math.abs(i)>.05;if(this.input.sprintHeld&&a&&t.sprintCooldown<=0){let e=Bl(`sprint_dash`);e&&e.isUnlocked(t)&&(t.sprintTimer=1.4,t.sprintCooldown=5.5,this.cooldowns.set(`sprint_dash`,5.5))}let o=Math.sin(this.input.cameraYaw),s=Math.cos(this.input.cameraYaw),c=-o*r+s*i,l=-s*r-o*i,u=Math.hypot(c,l);u>1&&(c/=u,l/=u),t.isHiding&&(t.sprintTimer>0||u>.72)&&(t.isHiding=!1);let d=t.bodyPlan===`flier`||t.traits.activeFeatures.includes(`wings_gliding`)||t.bodyPlan===`insect`&&t.genome.wings>=.34,f=e.worldMap.isWaterBiome(t.biome);if(t.climbingTreeId!==null){let r=e.floraSystem.plants.find(e=>e.id===t.climbingTreeId&&e.kind===`tree`);if(!r)t.climbingTreeId=null;else{let e=Qc(r);Math.abs(this.input.vertical)>.05?(t.z=Math.max(0,Math.min(e+3,t.z+this.input.vertical*18*n)),t.z<=.5&&this.input.vertical<0&&(t.climbingTreeId=null,t.z=0)):t.z+=(e-t.z)*Math.min(1,n*6),u>.35?(t.x+=c*t.traits.maxSpeed*.45*n,t.y+=l*t.traits.maxSpeed*.45*n,t.heading=Math.atan2(l,c),Math.hypot(t.x-r.x,t.y-r.y)>22&&(t.climbingTreeId=null)):(t.vx=0,t.vy=0),t.behavior=t.climbingTreeId===null?`wandering`:`climbing`,t.brain.lastThought=t.climbingTreeId===null?`Am Boden (Spieler)`:`Klettert im Baum (Spieler)`;return}}let p=t.isHiding?.38:1,m=(a?Math.min(1,u):0)*p;if(e.clampAndMovePlayer(t,c,l,m,n),t.shelteredInId!==null){let n=e.worldObjects.objects.find(e=>e.id===t.shelteredInId);(!n||Math.hypot(t.x-n.x,t.y-n.y)>n.radius+14)&&(t.shelteredInId=null)}if(d&&(t.z>.8||this.input.vertical>.1))Math.abs(this.input.vertical)>.05?t.vz=this.input.vertical*32:t.vz+=(-2.2-t.vz)*Math.min(1,n*3),t.z=Math.max(0,Math.min(62,t.z+t.vz*n)),t.z<=.25&&this.input.vertical<=0&&(t.z=0,t.vz=0);else if(t.traits.canSwim&&f){if(Math.abs(this.input.vertical)>.05)t.z=Math.max(-14,Math.min(-.6,t.z+this.input.vertical*14*n));else{let e=t.bodyPlan===`microbe`?-3.2:t.bodyPlan===`fish`?-5:-1.2;t.z+=(e-t.z)*Math.min(1,n*2.5)}t.vz=0}else t.z<=.05&&this.input.vertical>.1&&t.bodyPlan!==`microbe`&&t.bodyPlan!==`fish`&&(t.vz=26,t.isHiding=!1),t.vz-=68*n,t.z+=t.vz*n,t.z<=0&&(t.z=0,t.vz=0);t.isHiding?(t.behavior=`hiding`,t.brain.lastThought=`Versteckt (Spieler)`):t.z>4?(t.behavior=`wandering`,t.brain.lastThought=`Fliegt (${Math.round(t.z)}m · Spieler)`):(t.behavior=a?`foraging`:`wandering`,t.brain.lastThought=a?`Erkundet (Spieler)`:`Beobachtet (Spieler)`)}pushFeedback(e,t){this.lastFeedback={text:e,color:t,remainingSec:2.8}}},Nu=55,Pu=90,Fu=class{nests=[];eggs=[];courtshipsTotal=0;hatchesTotal=0;nestsBuiltTotal=0;raidedTotal=0;nextNestId=1;nextEggId=1;reset(){this.nests=[],this.eggs=[],this.courtshipsTotal=0,this.hatchesTotal=0,this.nestsBuiltTotal=0,this.raidedTotal=0,this.nextNestId=1,this.nextEggId=1}getNestById(e){if(e!==null){for(let t=0;t<this.nests.length;t++)if(this.nests[t].id===e)return this.nests[t]}}scoreMate(e,t,n){if(!t.alive||t.id===e.id||t.sex===e.sex||t.isHibernating||t.maturity<.9||t.reproductionCooldown>0||t.pregnantGenome!==null||t.bodyPlan!==e.bodyPlan||t.energy<t.traits.reproductionThreshold*.62)return-1;let r=t.speciesId===e.speciesId;if(!r&&Du(e.genome,t.genome)>.48)return-1;let i=Math.min(1,t.energy/Math.max(1,t.traits.maxEnergy)),a=t.genome.display*.55+i*.45,o=Math.sqrt(n);return a*(r?1.25:.85)-o*.0025}findOrCreateNest(e,t,n){let r=this.getNestById(e.nestId);if(r&&r.integrity>.25)return{nest:r,isNew:!1};for(let t=0;t<this.nests.length;t++){let n=this.nests[t];if(n.speciesId===e.speciesId&&n.eggCount<4&&(n.x-e.x)**2+(n.y-e.y)**2<7225)return e.nestId=n.id,{nest:n,isNew:!1}}if(this.nests.length>=Nu){let e=0;for(let t=1;t<this.nests.length;t++)this.nests[t].eggCount===0&&this.nests[t].age>this.nests[e].age&&(e=t);this.nests.splice(e,1)}let i=`burrow`,a=e.x,o=e.y,s=null;if(e.bodyPlan===`flier`){i=`canopy`;let r=n.findNearestPlant(e.x,e.y,[`tree`],135,!0);if(r)a=r.x,o=r.y,s=r.id;else if(t.isWaterBiome(t.getBiomeAt(a,o))){let e=t.findRandomPointInBiomes([`forest`,`valley`,`grassland`],40);a=e.x,o=e.y}}else if(e.bodyPlan===`amphibian`){i=`reed_bed`;let t=n.findNearestPlant(e.x,e.y,[`reed`],115,!1);t&&(a=t.x,o=t.y,s=t.id)}else i=e.bodyPlan===`insect`?`mound`:e.bodyPlan===`fish`||e.bodyPlan===`microbe`?`reef`:`burrow`;let c=t.getBiomeAt(a,o),l={id:this.nextNestId++,speciesId:e.speciesId,ownerId:e.id,bodyPlan:e.bodyPlan,style:i,x:a,y:o,biome:c,plantId:s,integrity:1,age:0,maxAge:72,eggCount:0};return this.nests.push(l),e.nestId=l.id,this.nestsBuiltTotal++,{nest:l,isNew:!0}}layEggClutch(e,t,n,r){let i=e.bodyPlan===`insect`?e.traits.hasBroodCare?3:2:e.traits.hasBroodCare?2:1,a=0;for(let o=0;o<i&&!(this.eggs.length>=Pu);o++){let i=o===0?n:Cu(n,r*.45,e.age),s=Q(0,Math.PI*2),c=Q(1.5,4.5),l=Math.round(((156-i.diet*144+i.hueShift*48)%360+360)%360),u=e.isPlayerControlled?2:e.bodyPlan===`insect`?6.2:8.4;this.eggs.push({id:this.nextEggId++,nestId:t.id,speciesId:e.speciesId,parentCreatureId:e.id,parentSpeciesId:e.pregnantPartnerSpeciesId,genome:i,bodyPlan:e.bodyPlan,x:t.x+Math.cos(s)*c,y:t.y+Math.sin(s)*c,incubation:0,duration:u,hue:l,radius:2.1+i.size*1.4,alive:!0}),t.eggCount++,a++}return t.age=Math.max(0,t.age-15),a}hasEggGuardNearby(e,t){for(let n=0;n<t.length;n++){let r=t[n];if(!r.alive||r.isHibernating||r.speciesId!==e.speciesId||!r.traits.hasBroodCare)continue;let i=r.x-e.x,a=r.y-e.y;if(i*i+a*a<=1156)return!0}return!1}tryRaidEgg(e,t){if(this.eggs.length===0||e.genome.diet<.25)return null;let n=(e.traits.radius+14)**2;for(let r=0;r<this.eggs.length;r++){let i=this.eggs[r];if(!i.alive||i.speciesId===e.speciesId)continue;let a=this.getNestById(i.nestId);if(a?.style===`canopy`&&e.bodyPlan!==`flier`||(e.bodyPlan===`microbe`||e.bodyPlan===`fish`)&&a&&a.style!==`reef`&&a.style!==`reed_bed`)continue;let o=i.x-e.x,s=i.y-e.y;if(o*o+s*s<=n)return this.hasEggGuardNearby(i,t)?null:(i.alive=!1,this.raidedTotal++,i)}return null}step(e,t,n,r){for(let e=0;e<this.nests.length;e++)this.nests[e].eggCount=0;let i=n.id===`winter`?.58:n.id===`spring`?1.12:1,a=0;for(let n=0;n<this.eggs.length;n++){let o=this.eggs[n];if(!o.alive)continue;let s=this.hasEggGuardNearby(o,t)?i*1.42:i;o.incubation+=e*s;let c=this.getNestById(o.nestId);o.incubation>=o.duration?(o.alive=!1,this.hatchesTotal++,r(o,c)):(c&&c.eggCount++,this.eggs[a++]=o)}this.eggs.length=a;let o=0;for(let t=0;t<this.nests.length;t++){let n=this.nests[t];n.age+=e,n.eggCount===0&&n.age>24?n.integrity-=e*.04:n.eggCount>0&&(n.integrity=Math.min(1,n.integrity+e*.05)),n.age>=n.maxAge&&n.eggCount===0||n.integrity<=0||(this.nests[o++]=n)}this.nests.length=o}getBodyPlanNestStyle(e){switch(e){case`flier`:return`canopy`;case`amphibian`:return`reed_bed`;case`insect`:return`mound`;case`fish`:case`microbe`:return`reef`;case`land_vertebrate`:return`burrow`}}};function Iu(e){switch(e){case`spring`:return`Frühling`;case`summer`:return`Sommer`;case`autumn`:return`Herbst`;case`winter`:return`Winter`}}var Lu=class{state;constructor(){this.state=this.computeState(0)}update(e){return this.state=this.computeState(e),this.state}computeState(e){let t=Math.floor(e/120)+1,n=e%120/120,r,i;n<.25?(r=`spring`,i=n/.25):n<.5?(r=`summer`,i=(n-.25)/.25):n<.75?(r=`autumn`,i=(n-.5)/.25):(r=`winter`,i=(n-.75)/.25);let a=Math.sin(n*Math.PI*2),o=Math.round((10.5+15.5*a)*10)/10,s=Math.round((11.5+7.5*Math.sin((n-.05)*Math.PI*2))*10)/10,c=r===`spring`?1.45:r===`summer`?1.2:r===`autumn`?.92:.48,l=r===`spring`?1.35:r===`summer`?1.12:r===`autumn`?.95:.58,u=r===`spring`?1.65:r===`summer`?1.35:r===`autumn`?.5:.26,d=0;if(n>=.68){let e=Math.min(1,(n-.68)/.16);d=e*e*(3-2*e)}else if(n<=.12){let e=1-n/.12;d=e*e*(3-2*e)}return{id:r,year:t,yearProgress:n,seasonProgress:i,temperatureC:o,waterTempC:s,landGrowthMult:c,waterGrowthMult:l,nectarMult:u,snowCoverage:d}}},Ru=class{cellSize;cols=1;rows=1;buckets=[];usedIndices=[];constructor(e,t,n=80){this.cellSize=n,this.resize(e,t)}resize(e,t){let n=Math.max(1,Math.ceil(e/this.cellSize)),r=Math.max(1,Math.ceil(t/this.cellSize));if(n===this.cols&&r===this.rows&&this.buckets.length===n*r)return;this.cols=n,this.rows=r;let i=this.cols*this.rows;this.buckets=Array(i);for(let e=0;e<i;e++)this.buckets[e]=[];this.usedIndices.length=0}clear(){for(let e=0;e<this.usedIndices.length;e++)this.buckets[this.usedIndices[e]].length=0;this.usedIndices.length=0}insert(e){let t=Math.floor(e.x/this.cellSize),n=Math.floor(e.y/this.cellSize);t<0?t=0:t>=this.cols&&(t=this.cols-1),n<0?n=0:n>=this.rows&&(n=this.rows-1);let r=n*this.cols+t,i=this.buckets[r];i.length===0&&this.usedIndices.push(r),i.push(e)}queryRadius(e,t,n,r){r.length=0;let i=Math.max(0,Math.floor((e-n)/this.cellSize)),a=Math.min(this.cols-1,Math.floor((e+n)/this.cellSize)),o=Math.max(0,Math.floor((t-n)/this.cellSize)),s=Math.min(this.rows-1,Math.floor((t+n)/this.cellSize)),c=n*n;for(let n=o;n<=s;n++){let o=n*this.cols;for(let n=i;n<=a;n++){let i=this.buckets[o+n];for(let n=0;n<i.length;n++){let a=i[n],o=a.x-e,s=a.y-t;o*o+s*s<=c&&r.push(a)}}}return r}},zu={microbe:[`Protozoa`,`Flagella`,`Monas`,`Ciliata`,`Vortexa`],fish:[`Nectaris`,`Thalassa`,`Pelagis`,`Carcharis`,`Piscis`,`Octavia`,`Corypha`],amphibian:[`Amphibion`,`Riparia`,`Salaria`,`Hyla`,`Tritona`,`Limnora`],insect:[`Chitinor`,`Formica`,`Scarabia`,`Mantis`,`Vespara`,`Locusta`,`Bombus`],land_vertebrate:[`Cervida`,`Silvacor`,`Terravex`,`Ursina`,`Dromae`,`Bovara`,`Luparis`],flier:[`Aeropteryx`,`Falcora`,`Zephyra`,`Alaris`,`Vela`,`Hirundo`,`Stratos`]},Bu={herbivore:[`Viridis`,`Flora`,`Pacis`,`Mitis`,`Aurea`,`Serena`,`Thalli`,`Silva`],omnivore:[`Vagus`,`Mixta`,`Solis`,`Varians`,`Agile`,`Versa`,`Ruris`],predator:[`Rapax`,`Ferox`,`Rubra`,`Vorax`,`Apex`,`Venator`,`Ignis`,`Furia`]},Vu=[`●`,`◆`,`▲`,`★`,`⬢`,`✦`,`◈`,`⬟`];function Hu(e,t,n){let r=e%8,i=((Math.floor(e/8)*137.508+r*43)%360+360)%360,a=((i+142+e%3*26)%360+360)%360,o=Math.round(70+(e*19+Math.round(t.complexity*20))%22),s=Math.round(49+(e*23+Math.round(t.efficiency*16))%17);return{primaryHue:Math.round(i),accentHue:Math.round(a),saturation:o,lightness:s,patternStyle:r,crestStyle:Math.floor(e/2)%4,tailStyle:Math.floor(e/3)%3,bodyAspect:Number((.86+e*29%10*.04).toFixed(2)),emblem:Vu[e%Vu.length]}}var Uu=class{nextSpeciesId=1;speciesMap=new Map;usedNames=new Set;reset(){this.nextSpeciesId=1,this.speciesMap.clear(),this.usedNames.clear()}generateSpeciesName(e){let t=ru(e),n=Eu(e.diet),r=zu[t],i=Bu[n],a=Math.floor((e.hueShift*13+e.size*7+this.nextSpeciesId)%r.length),o=Math.floor((e.speed*11+e.armor*5+this.nextSpeciesId*3)%i.length),s=`${r[a]} ${i[o]}`;if(!this.usedNames.has(s))return this.usedNames.add(s),s;let c=[`II`,`III`,`IV`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`,`XI`,`XII`];for(let e=0;e<c.length;e++){let t=`${s} ${c[e]}`;if(!this.usedNames.has(t))return this.usedNames.add(t),t}let l=`${s} #${this.nextSpeciesId}`;return this.usedNames.add(l),l}extractKeyTrait(e){let t=ou(e);for(let e=t.length-1;e>=0;e--){let n=au.get(t[e]);if(n)return n.shortLabel}return`Zellkern`}registerSpecies(e,t,n,r){let i=this.nextSpeciesId++,a=ru(e),o=Hu(i,e,a),s={id:i,name:this.generateSpeciesName(e),parentSpeciesId:t,founderGenome:{...e},bodyPlan:a,colorDiet:e.diet,hueShift:e.hueShift,patternStyle:o.patternStyle,visual:o,foundedGeneration:n,foundedTime:r,extinctTime:null,population:1,peakPopulation:1,epoch:su(e),keyTrait:this.extractKeyTrait(e),avgIntelligence:e.intelligence,extinct:!1};return this.speciesMap.set(i,s),s}resolveSpecies(e,t,n,r){let i=this.speciesMap.get(e);if(!i)return{species:this.registerSpecies(t,null,n,r),isNewSpecies:!0};let a=ru(t),o=Du(t,i.founderGenome),s=Math.abs(t.diet-i.founderGenome.diet)>.34;if(a!==i.bodyPlan||o>.62||s){for(let e of this.speciesMap.values())if(!e.extinct&&e.bodyPlan===a&&Math.abs(e.founderGenome.diet-t.diet)<=.24&&Du(t,e.founderGenome)<=.42)return{species:e,isNewSpecies:!1};return{species:this.registerSpecies(t,i.id,n,r),isNewSpecies:!0}}return{species:i,isNewSpecies:!1}}getSpecies(e){return this.speciesMap.get(e)}recountPopulations(e,t){let n=new Map;for(let e of this.speciesMap.values())e.population=0;for(let t=0;t<e.length;t++){let r=e[t];if(!r.alive)continue;let i=this.speciesMap.get(r.speciesId);i&&(i.population++,n.set(r.speciesId,(n.get(r.speciesId)??0)+r.traits.intelligenceScore),i.population>i.peakPopulation&&(i.peakPopulation=i.population),i.extinct=!1,i.extinctTime=null)}for(let e of this.speciesMap.values())e.population>0?e.avgIntelligence=(n.get(e.id)??e.founderGenome.intelligence)/e.population:e.extinct||(e.extinct=!0,e.extinctTime=t)}getActiveSpecies(){let e=[];for(let t of this.speciesMap.values())t.population>0&&e.push(t);return e.sort((e,t)=>t.population-e.population),e}getAllSpecies(){return Array.from(this.speciesMap.values())}getTotalCount(){return this.speciesMap.size}},Wu={algal_bloom:{name:`Algenblüte`,description:`Nährstoffschub lässt Küsten-Plankton stark wachsen.`,durationSec:22,waterFoodMult:2.25,landFoodMult:1,nectarFoodMult:1,tempOffsetC:1,mutationBoost:1},monsoon:{name:`Monsunregen`,description:`Starker Regen belebt Wälder, Wiesen und Amphibien.`,durationSec:24,waterFoodMult:1.15,landFoodMult:1.85,nectarFoodMult:1.4,tempOffsetC:-2,mutationBoost:1},drought:{name:`Hitzewelle`,description:`Trockenheit begünstigt effiziente Savannen- und Insektenarten.`,durationSec:20,waterFoodMult:.9,landFoodMult:.45,nectarFoodMult:.55,tempOffsetC:9,mutationBoost:1.05},cold_snap:{name:`Kälteeinbruch`,description:`Plötzlicher Frost prüft Fell, Gefieder, Migration und Winterschlaf.`,durationSec:18,waterFoodMult:.8,landFoodMult:.45,nectarFoodMult:.2,tempOffsetC:-11,mutationBoost:1.05},meteor_surge:{name:`Meteoritenschauer`,description:`Mineralischer Impakt erhöht kurzzeitig die Mutationsrate.`,durationSec:18,waterFoodMult:1.25,landFoodMult:1.25,nectarFoodMult:1.2,tempOffsetC:2,mutationBoost:1.75}},Gu=[`algal_bloom`,`monsoon`,`drought`,`cold_snap`,`meteor_surge`],Ku=class{activeEvent={kind:`none`,name:``,description:``,remainingSec:0,durationSec:0,epicX:0,epicY:0};nextAutoTimer=42;reset(){this.activeEvent={kind:`none`,name:``,description:``,remainingSec:0,durationSec:0,epicX:0,epicY:0},this.nextAutoTimer=42+Math.random()*18}triggerEvent(e,t,n,r,i){let a=Wu[e],o=r??t*(.25+Math.random()*.5),s=i??n*(.25+Math.random()*.5);return this.activeEvent={kind:e,name:a.name,description:a.description,remainingSec:a.durationSec,durationSec:a.durationSec,epicX:o,epicY:s},this.nextAutoTimer=50+Math.random()*30,this.activeEvent}step(e,t,n){if(this.activeEvent.kind!==`none`)return this.activeEvent.remainingSec-=e,this.activeEvent.remainingSec<=0&&(this.activeEvent={kind:`none`,name:``,description:``,remainingSec:0,durationSec:0,epicX:0,epicY:0}),null;if(this.nextAutoTimer-=e,this.nextAutoTimer<=0){let e=Gu[Math.floor(Math.random()*Gu.length)];return this.triggerEvent(e,t,n)}return null}getModifiers(){if(this.activeEvent.kind===`none`)return{waterFoodMult:1,landFoodMult:1,nectarFoodMult:1,tempOffsetC:0,mutationBoost:1};let e=Wu[this.activeEvent.kind];return{waterFoodMult:e.waterFoodMult,landFoodMult:e.landFoodMult,nectarFoodMult:e.nectarFoodMult,tempOffsetC:e.tempOffsetC,mutationBoost:e.mutationBoost}}},qu=[`deep_ocean`,`shallow_water`,`lake`,`beach`,`swamp`,`valley`,`grassland`,`forest`,`savanna`,`desert`,`mountain`];function Ju(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Yu(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x55fdc781);return r^=r>>>13,r=Math.imul(r,0x4bf19f61),((r^r>>>16)>>>0)/4294967296}function Xu(e){return e*e*(3-2*e)}function Zu(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Xu(e-r),o=Xu(t-i),s=Yu(r,i,n),c=Yu(r+1,i,n),l=Yu(r,i+1,n),u=Yu(r+1,i+1,n),d=s+(c-s)*a;return d+(l+(u-l)*a-d)*o}function Qu(e,t,n,r=4){let i=0,a=.5,o=1,s=0;for(let c=0;c<r;c++)i+=Zu(e*o,t*o,n+c*101)*a,s+=a,a*=.5,o*=2.04;return i/s}function $u(e){switch(e){case`valley`:return .85;case`swamp`:return .78;case`forest`:return .72;case`grassland`:return .62;case`savanna`:return .4;case`beach`:return .25;case`mountain`:return .2;case`desert`:return .1;default:return .5}}var ed=class{cellSize=8;width=2600;height=1800;cols=1;rows=1;seed=1;elevation=new Float32Array(1);moisture=new Float32Array(1);biomes=new Uint8Array(1);lakeMask=new Uint8Array(1);valleyMask=new Float32Array(1);soilFertility=new Float32Array(1);baseFertility=new Float32Array(1);gradX=new Float32Array(1);gradY=new Float32Array(1);fertilityDirty=!0;wateringHoles=[];nextWaterHoleId=1;constructor(e,t,n){this.regenerate(e,t,n)}regenerate(e,t,n){this.width=Math.max(300,e),this.height=Math.max(260,t),this.seed=n??Math.floor(Math.random()*1e9),this.cols=Math.max(32,Math.ceil(this.width/this.cellSize)+1),this.rows=Math.max(24,Math.ceil(this.height/this.cellSize)+1);let r=this.cols*this.rows;this.elevation=new Float32Array(r),this.moisture=new Float32Array(r),this.biomes=new Uint8Array(r),this.lakeMask=new Uint8Array(r),this.valleyMask=new Float32Array(r),this.soilFertility=new Float32Array(r),this.baseFertility=new Float32Array(r),this.gradX=new Float32Array(r),this.gradY=new Float32Array(r),this.fertilityDirty=!0,this.wateringHoles=[],this.nextWaterHoleId=1;let i=Ju(this.seed),a=3+ +(i()>.4),o=[];for(let e=0;e<a;e++)o.push({cx:.22+(e+.3+i()*.4)*(.56/a),cy:.24+i()*.52,rx:.17+i()*.11,ry:.21+i()*.13,weight:.74+i()*.26});let s=this.seed+7919,c=this.seed+3571,l=new Float32Array(r),u=new Float32Array(r);for(let e=0;e<this.rows;e++){let t=e/Math.max(1,this.rows-1),n=Math.min(t,1-t),r=Math.min(1,n/.12);for(let n=0;n<this.cols;n++){let i=n/Math.max(1,this.cols-1),a=Math.min(i,1-i),d=Math.min(1,a/.1),f=.25+.75*Math.min(d,r),p=0;for(let e=0;e<o.length;e++){let n=o[e],r=(i-n.cx)/n.rx,a=(t-n.cy)/n.ry,s=r*r+a*a,c=Math.exp(-s*.85)*n.weight;c>p&&(p=c)}let m=Qu(i*4.4,t*3.8,this.seed,4),h=Qu(i*10.5,t*9.5,this.seed+313,3),g=1-Math.abs(h*2-1),_=(p*.56+m*.36+g*.12)*f,v=e*this.cols+n;l[v]=_,u[v]=Qu(i*3.8+3.1,t*3.5+1.7,s,4);let y=Math.abs(Qu(i*5+9.2,t*4.6+4.3,c,3)-.5),b=Math.max(0,1-y/.15);this.valleyMask[v]=b}}let d=Array.from(l).sort((e,t)=>e-t),f=d[Math.floor(d.length*.18)]??.2,p=d[Math.floor(d.length*.43)]??.46,m=d[Math.floor(d.length*.96)]??.85,h=Math.max(.05,p-f),g=Math.max(.05,m-p),_=[];for(let e=0;e<r;e++){let t=l[e],n;t<=p?n=.47-Math.min(.45,(p-t)/h*.32):(n=.47+Math.min(.51,(t-p)/g*.45),_.push(u[e])),this.elevation[e]=Math.min(1,Math.max(0,n))}_.sort((e,t)=>e-t);let v=_[Math.floor(_.length*.12)]??.3,y=_[Math.floor(_.length*.88)]??.7,b=Math.max(.08,y-v);for(let e=0;e<r;e++){let t=.14+(u[e]-v)/b*.72;this.moisture[e]=Math.min(.98,Math.max(.04,t))}let x=[],S=2+ +(i()>.45);for(let e=0;e<260&&x.length<S;e++){let e=Math.floor((.18+i()*.64)*this.cols),t=Math.floor((.18+i()*.64)*this.rows),n=this.elevation[t*this.cols+e],r=this.moisture[t*this.cols+e];if(n<.56||n>.75||r<.34)continue;let a=!1;for(let n of x){let r=(n.r-t)/this.rows,i=(n.c-e)/this.cols;if(r*r+i*i<.032){a=!0;break}}a||x.push({r:t,c:e,radR:Math.max(6,Math.round(this.rows*(.042+i()*.025))),radC:Math.max(7,Math.round(this.cols*(.038+i()*.025)))})}if(x.length===0){let e=0,t=-1;for(let n=0;n<r;n++)this.elevation[n]>=.56&&this.elevation[n]<=.74&&this.moisture[n]>t&&(t=this.moisture[n],e=n);x.push({r:Math.floor(e/this.cols),c:e%this.cols,radR:Math.max(6,Math.round(this.rows*.048)),radC:Math.max(7,Math.round(this.cols*.045))})}for(let e of x){let t=Math.ceil(e.radR*1.9),n=Math.ceil(e.radC*1.9),r=Math.max(1,e.r-t),i=Math.min(this.rows-2,e.r+t),a=Math.max(1,e.c-n),o=Math.min(this.cols-2,e.c+n);for(let t=r;t<=i;t++){let n=t/Math.max(1,this.rows-1);for(let r=a;r<=o;r++){let i=r/Math.max(1,this.cols-1),a=(t-e.r)/e.radR,o=(r-e.c)/e.radC,s=Qu(i*14,n*14,this.seed+911,2)-.5,c=Math.sqrt(a*a+o*o)+s*.36,l=t*this.cols+r;if(c<1&&this.elevation[l]>=.45){let e=1-c;this.elevation[l]=Math.min(this.elevation[l],.463-e*.09),this.lakeMask[l]=1,this.moisture[l]=Math.min(.98,this.moisture[l]+.35)}else if(c<1.75){let e=(1-(c-1)/.75)*.34;this.moisture[l]=Math.min(.98,this.moisture[l]+e),c<1.32&&this.elevation[l]>=.47&&this.elevation[l]>.56&&(this.elevation[l]=Math.min(this.elevation[l],.51+(c-1)*.14))}}}}for(let e=0;e<r;e++){let t=this.classifyBiomeIndex(this.elevation[e],this.moisture[e],this.lakeMask[e],this.valleyMask[e]);this.biomes[e]=t;let n=$u(qu[t]??`grassland`);this.baseFertility[e]=n,this.soilFertility[e]=n}for(let e=0;e<this.rows;e++){let t=Math.max(0,e-1),n=Math.min(this.rows-1,e+1);for(let r=0;r<this.cols;r++){let i=Math.max(0,r-1),a=Math.min(this.cols-1,r+1),o=e*this.cols+r;this.gradX[o]=(this.elevation[e*this.cols+a]-this.elevation[e*this.cols+i])*.5,this.gradY[o]=(this.elevation[n*this.cols+r]-this.elevation[t*this.cols+r])*.5}}this.placeWateringHoles(i)}classifyBiomeIndex(e,t,n,r){return n===1&&e<.47?2:e<.28?0:e<.47?1:e>.76?10:e<.555&&t>=.54?4:e<.515?3:e>=.54&&e<=.745&&r>.52&&t>=.39?5:t<.25?9:t<.38?8:t>=.56?7:6}getCellCoords(e,t){let n=Math.round(e/this.cellSize),r=Math.round(t/this.cellSize);return n<0?n=0:n>=this.cols&&(n=this.cols-1),r<0?r=0:r>=this.rows&&(r=this.rows-1),{cx:n,cy:r,idx:r*this.cols+n}}getCellIndex(e,t){return this.getCellCoords(e,t).idx}getBiomeAt(e,t){return qu[this.biomes[this.getCellIndex(e,t)]]??`shallow_water`}getElevationAt(e,t){return this.elevation[this.getCellIndex(e,t)]??.3}getMoistureAt(e,t){return this.moisture[this.getCellIndex(e,t)]??.5}getFertilityAt(e,t){return this.soilFertility[this.getCellIndex(e,t)]??.5}addFertility(e,t,n,r=22){let i=this.getCellCoords(e,t),a=Math.max(1,Math.ceil(r/this.cellSize)),o=Math.max(0,i.cy-a),s=Math.min(this.rows-1,i.cy+a),c=Math.max(0,i.cx-a),l=Math.min(this.cols-1,i.cx+a);for(let e=o;e<=s;e++)for(let t=c;t<=l;t++){let r=Math.hypot(t-i.cx,e-i.cy);if(r>a)continue;let o=1-r/(a+.5),s=e*this.cols+t,c=Math.min(1,Math.max(.05,this.soilFertility[s]+n*o));Math.abs(c-this.soilFertility[s])>.001&&(this.soilFertility[s]=c,this.fertilityDirty=!0)}}relaxFertility(e){let t=Math.min(.15,e*.0045);if(t<=0)return;let n=!1;for(let e=0;e<this.soilFertility.length;e++){let r=this.baseFertility[e]-this.soilFertility[e];Math.abs(r)>.004&&(this.soilFertility[e]+=r*t,n=!0)}n&&(this.fertilityDirty=!0)}getAverageLandFertility(){let e=0,t=0;for(let n=0;n<this.biomes.length;n++){let r=qu[this.biomes[n]];r&&this.isLandBiome(r)&&(e+=this.soilFertility[n],t++)}return t>0?e/t:.5}getBiomeCellCounts(){let e={deep_ocean:0,shallow_water:0,lake:0,beach:0,swamp:0,valley:0,grassland:0,forest:0,savanna:0,desert:0,mountain:0};for(let t=0;t<this.biomes.length;t++){let n=qu[this.biomes[t]];n&&e[n]++}return e}getGradientAt(e,t){let n=this.getCellIndex(e,t);return{gx:this.gradX[n]??0,gy:this.gradY[n]??0}}isWaterBiome(e){return e===`deep_ocean`||e===`shallow_water`||e===`lake`}isFreshwaterBiome(e){return e===`lake`}isOceanBiome(e){return e===`deep_ocean`||e===`shallow_water`}isStrictlyInlandNonMountainSpot(e,t){let n=this.getCellCoords(e,t);for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++){let r=Math.min(this.rows-1,Math.max(0,n.cy+e)),i=Math.min(this.cols-1,Math.max(0,n.cx+t)),a=qu[this.biomes[r*this.cols+i]]??`shallow_water`;if(!this.isLandBiome(a)||a===`mountain`||a===`beach`)return!1}return!0}placeWateringHoles(e){let t=Math.max(.8,Math.min(2.8,this.width*this.height/921600)),n=Math.max(6,Math.min(12,Math.round(4.5+t*2.4))),r=Math.min(90,Math.min(this.width,this.height)*.1),i=(t,n)=>{if(t<r||t>this.width-r||n<r||n>this.height-r||!this.isStrictlyInlandNonMountainSpot(t,n))return!1;for(let e of this.wateringHoles){let r=e.x-t,i=e.y-n;if(r*r+i*i<30625)return!1}let i=this.getBiomeAt(t,n),a=14+e()*7,o={id:this.nextWaterHoleId++,x:t,y:n,radius:a,shoreRadius:a+16,ambushRadius:a+62,biome:i,waterLevel:1,drinkersCount:0,ambushesTotal:0};return this.wateringHoles.push(o),this.addFertility(o.x,o.y,.24,o.shoreRadius+18),!0},a=[],o=[],s=[];for(let e=6;e<this.rows-6;e++)for(let t=6;t<this.cols-6;t++){let n=e*this.cols+t,r=qu[this.biomes[n]];r===`desert`?a.push(n):r===`savanna`||r===`grassland`||r===`valley`?o.push(n):(r===`forest`||r===`swamp`)&&s.push(n)}if(a.length>0)for(let t=0;t<50;t++){let t=a[Math.floor(e()*a.length)];if(i(t%this.cols*this.cellSize,Math.floor(t/this.cols)*this.cellSize))break}for(let t=0;t<320&&this.wateringHoles.length<n&&o.length>0;t++){let t=o[Math.floor(e()*o.length)];i(t%this.cols*this.cellSize,Math.floor(t/this.cols)*this.cellSize)}for(let t=0;t<180&&this.wateringHoles.length<Math.min(6,n)&&s.length>0;t++){let t=s[Math.floor(e()*s.length)];i(t%this.cols*this.cellSize,Math.floor(t/this.cols)*this.cellSize)}}addWateringHoleAt(e,t){if(this.wateringHoles.length>=14)return null;let n=this.getBiomeAt(e,t);if(!this.isLandBiome(n)||n===`mountain`)return null;for(let n of this.wateringHoles)if((n.x-e)**2+(n.y-t)**2<5625)return null;let r=13+Math.random()*4,i={id:this.nextWaterHoleId++,x:Math.min(this.width-30,Math.max(30,e)),y:Math.min(this.height-30,Math.max(30,t)),radius:r,shoreRadius:r+15,ambushRadius:r+58,biome:n,waterLevel:1,drinkersCount:0,ambushesTotal:0};return this.wateringHoles.push(i),this.addFertility(i.x,i.y,.24,i.shoreRadius+18),i}findNearestWateringHole(e,t){let n=null,r=1/0;for(let i=0;i<this.wateringHoles.length;i++){let a=this.wateringHoles[i],o=a.x-e,s=a.y-t,c=o*o+s*s;c<r&&(r=c,n=a)}return n?{hole:n,dist:Math.sqrt(r)}:null}updateWateringHoles(e,t,n){let r=t===`drought`?.58:t===`monsoon`||n===`spring`?1:.94,i=t===`monsoon`?.09:.032;for(let t=0;t<this.wateringHoles.length;t++){let n=this.wateringHoles[t];n.waterLevel+=(r-n.waterLevel)*Math.min(1,i*e)}}isLandBiome(e){return e===`beach`||e===`swamp`||e===`valley`||e===`grassland`||e===`forest`||e===`savanna`||e===`desert`||e===`mountain`}findRandomPointInBiomes(e,t=140){let n=Math.max(40,this.width-52),r=Math.max(40,this.height-52);for(let i=0;i<t;i++){let t=26+Math.random()*n,i=26+Math.random()*r;if(e.includes(this.getBiomeAt(t,i)))return{x:t,y:i}}let i=[];for(let t=0;t<this.biomes.length;t++){let n=qu[this.biomes[t]];n&&e.includes(n)&&i.push(t)}if(i.length>0){let e=i[Math.floor(Math.random()*i.length)],t=Math.floor(e/this.cols),n=e%this.cols;return{x:Math.min(this.width-14,Math.max(14,n*this.cellSize)),y:Math.min(this.height-14,Math.max(14,t*this.cellSize))}}return{x:26+Math.random()*n,y:26+Math.random()*r}}},td=2600,nd=1800,rd={mutationRate:.12,foodAbundance:1,autoRepopulate:!0,maxCreatures:460,baseMaxFood:620},id=180,ad=.5,od=1800,sd=160,cd=24,ld=[`shallow_water`,`deep_ocean`,`lake`],ud=[`shallow_water`,`lake`],dd=[`grassland`,`valley`,`savanna`,`swamp`],fd=[`forest`,`valley`,`grassland`,`swamp`,`savanna`,`beach`],pd=[`forest`,`valley`,`savanna`,`grassland`,`swamp`];function md(e,t){let n=e-t;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n}var hd=class{width;height;config;worldMap;worldObjects=new el;speciesTracker;seasonController;eventController;floraSystem;reproductionSystem;chronicle;playerController=new Mu;creatures=[];foods=[];clusters=[];pheromones=[];inkClouds=[];telemetryHistory=[];telemetryVersion=0;unlockedGlobalFeatures=new Set([`cell_nucleus`]);currentEpoch=1;creatureById=new Map;creatureGrid;foodGrid;nearbyCreaturesScratch=[];nearbyFoodScratch=[];events=[];nextCreatureId=1;nextFoodId=1;nextClusterId=1;simTime=0;planktonAcc=0;kelpAcc=0;nectarAcc=0;berriesAcc=0;floraAcc=0;fruitAcc=0;canopyAcc=0;telemetryTimer=0;preyFreeTimer=0;avgFertilityCache=.5;fertilitySampleTimer=0;lastSeasonSeen=`spring`;lastPlayStage=4;lastPlayHabitat=`land`;drinksTotal=0;ambushKillsTotal=0;birdMarineMeals=0;carrionSpawnedTotal=0;fruitSpawnedTotal=0;alarmCallsTotal=0;packFlanksTotal=0;memoryRecallsTotal=0;dangerAvoidsTotal=0;maxGeneration=1;totalBirths=0;totalDeaths=0;repopulationCount=0;lastRepopulationTime=-1;cladeCountsCache={microbe:0,fish:0,amphibian:0,insect:0,land_vertebrate:0,flier:0};constructor(e,t,n){this.width=Math.max(300,e),this.height=Math.max(260,t),this.config={...rd,...n},this.worldMap=new ed(this.width,this.height),this.speciesTracker=new Uu,this.seasonController=new Lu,this.eventController=new Ku,this.floraSystem=new vu,this.reproductionSystem=new Fu,this.chronicle=new tu,this.creatureGrid=new Ru(this.width,this.height,84),this.foodGrid=new Ru(this.width,this.height,72),this.reset(this.width,this.height)}reset(e,t,n){e!==void 0&&(this.width=Math.max(300,e)),t!==void 0&&(this.height=Math.max(260,t)),this.worldMap.regenerate(this.width,this.height,n),this.worldObjects.reset(this.worldMap),this.speciesTracker.reset(),this.seasonController.update(0),this.eventController.reset(),this.floraSystem.reset(this.worldMap),this.reproductionSystem.reset(),this.chronicle.reset(),this.playerController.reset(),this.creatureGrid.resize(this.width,this.height),this.foodGrid.resize(this.width,this.height),this.creatures=[],this.foods=[],this.clusters=[],this.pheromones=[],this.inkClouds=[],this.telemetryHistory=[],this.creatureById.clear(),this.events=[],this.unlockedGlobalFeatures=new Set([`cell_nucleus`]),this.currentEpoch=1,this.nextCreatureId=1,this.nextFoodId=1,this.nextClusterId=1,this.simTime=0,this.planktonAcc=0,this.kelpAcc=0,this.nectarAcc=0,this.berriesAcc=0,this.floraAcc=0,this.fruitAcc=0,this.canopyAcc=0,this.lastPlayStage=4,this.lastPlayHabitat=`land`,this.telemetryTimer=0,this.preyFreeTimer=0,this.fertilitySampleTimer=0,this.avgFertilityCache=this.worldMap.getAverageLandFertility(),this.lastSeasonSeen=this.seasonController.state.id,this.maxGeneration=1,this.totalBirths=0,this.totalDeaths=0,this.repopulationCount=0,this.lastRepopulationTime=-1,this.drinksTotal=0,this.ambushKillsTotal=0,this.birdMarineMeals=0,this.carrionSpawnedTotal=0,this.fruitSpawnedTotal=0,this.alarmCallsTotal=0,this.packFlanksTotal=0,this.memoryRecallsTotal=0,this.dangerAvoidsTotal=0,this.initClusters();let r=this.getAreaFactor(),i=Math.min(1.5,this.config.foodAbundance);for(let e=0;e<Math.round(95*r*i);e++)this.spawnFoodByKind(`plankton`);for(let e=0;e<Math.round(40*r*i);e++)this.spawnFoodByKind(`kelp`);for(let e=0;e<Math.round(52*r*i);e++)this.spawnFoodByKind(`nectar`);for(let e=0;e<Math.round(48*r*i);e++)this.spawnFoodByKind(`berries`);for(let e=0;e<Math.round(68*r*i);e++)this.spawnFoodByKind(`flora`);for(let e=0;e<Math.round(42*r*i);e++)this.spawnFoodByKind(`fruit`);for(let e=0;e<Math.round(32*r*i);e++)this.spawnFoodByKind(`canopy_leaves`);this.seedPrimordialLife(56),this.speciesTracker.recountPopulations(this.creatures,this.simTime),this.recomputeCladeCounts(),this.recordTelemetryPoint(),this.chronicle.add(this.simTime,this.seasonController.state.year,this.seasonController.state.id,`evolution`,`Mini-Erde erwacht: Erste Ur-Zellen besiedeln Meeresküsten und Süßwasserseen.`)}resize(e,t){let n=Math.max(300,e),r=Math.max(260,t);if(Math.abs(n-this.width)<2&&Math.abs(r-this.height)<2)return;let i=n/this.width,a=r/this.height;this.width=n,this.height=r,this.worldMap.regenerate(this.width,this.height,this.worldMap.seed),this.worldObjects.resizePositions(i,a,this.worldMap),this.creatureGrid.resize(this.width,this.height),this.foodGrid.resize(this.width,this.height);let o=Math.min(36,Math.min(this.width,this.height)*.12);for(let e of this.clusters)e.x=Math.min(this.width-o,Math.max(o,e.x*i)),e.y=Math.min(this.height-o,Math.max(o,e.y*a));for(let e of this.foods)e.x=Math.min(this.width-10,Math.max(10,e.x*i)),e.y=Math.min(this.height-10,Math.max(10,e.y*a)),e.biome=this.worldMap.getBiomeAt(e.x,e.y);for(let e of this.floraSystem.plants)e.x=Math.min(this.width-14,Math.max(14,e.x*i)),e.y=Math.min(this.height-14,Math.max(14,e.y*a)),e.biome=this.worldMap.getBiomeAt(e.x,e.y);for(let e of this.floraSystem.dungs)e.x=Math.min(this.width-10,Math.max(10,e.x*i)),e.y=Math.min(this.height-10,Math.max(10,e.y*a)),e.biome=this.worldMap.getBiomeAt(e.x,e.y);for(let e of this.reproductionSystem.nests)e.x=Math.min(this.width-14,Math.max(14,e.x*i)),e.y=Math.min(this.height-14,Math.max(14,e.y*a)),e.biome=this.worldMap.getBiomeAt(e.x,e.y);for(let e of this.reproductionSystem.eggs)e.x=Math.min(this.width-14,Math.max(14,e.x*i)),e.y=Math.min(this.height-14,Math.max(14,e.y*a));for(let e of this.creatures){let t=e.traits.radius+6;e.x=Math.min(this.width-t,Math.max(t,e.x*i)),e.y=Math.min(this.height-t,Math.max(t,e.y*a)),e.biome=this.worldMap.getBiomeAt(e.x,e.y)}}triggerWorldEvent(e){let t=this.eventController.triggerEvent(e,this.width,this.height);this.applyWorldEventBurst(t.kind,t.epicX,t.epicY),this.events.push({type:`world_event`,kind:t.kind,name:t.name,x:t.epicX,y:t.epicY}),this.chronicle.add(this.simTime,this.seasonController.state.year,this.seasonController.state.id,`climate`,`${t.name}: ${t.description}`)}executeChronicleCommand(e){let t=e.trim();if(!t)return;let n=t.toLowerCase(),{year:r,id:i}=this.seasonController.state;if(n.includes(`regen`)||n.includes(`monsun`))this.chronicle.add(this.simTime,r,i,`user`,`Befehl: ${t}`),this.triggerWorldEvent(`monsoon`);else if(n.includes(`dürre`)||n.includes(`hitze`)||n.includes(`sonne`))this.chronicle.add(this.simTime,r,i,`user`,`Befehl: ${t}`),this.triggerWorldEvent(`drought`);else if(n.includes(`frost`)||n.includes(`kälte`)||n.includes(`winter`))this.chronicle.add(this.simTime,r,i,`user`,`Befehl: ${t}`),this.triggerWorldEvent(`cold_snap`);else if(n.includes(`algen`)||n.includes(`plankton`))this.chronicle.add(this.simTime,r,i,`user`,`Befehl: ${t}`),this.triggerWorldEvent(`algal_bloom`);else if(n.includes(`meteor`)||n.includes(`komet`))this.chronicle.add(this.simTime,r,i,`user`,`Befehl: ${t}`),this.triggerWorldEvent(`meteor_surge`);else if(n.includes(`dünger`)||n.includes(`kot`)||n.includes(`humus`)){for(let e=0;e<16;e++){let e=this.worldMap.findRandomPointInBiomes([`grassland`,`valley`,`savanna`,`desert`,`forest`],60);this.floraSystem.addDung(e.x,e.y,18,this.worldMap.getBiomeAt(e.x,e.y)),this.worldMap.addFertility(e.x,e.y,.24,28)}this.avgFertilityCache=this.worldMap.getAverageLandFertility(),this.chronicle.add(this.simTime,r,i,`user`,`Befehl "${t}": Organischer Dünger an 16 Stellen ausgebracht.`)}else if(n.includes(`baum`)||n.includes(`wald`)||n.includes(`pflanz`)){let e=this.floraSystem.plantGrovesAtRandom(this.worldMap,12);this.chronicle.add(this.simTime,r,i,`user`,`Befehl "${t}": ${e} neue Bäume & Sträucher gepflanzt.`)}else if(n.includes(`wasser`)||n.includes(`oase`)||n.includes(`quelle`)){for(let e of this.worldMap.wateringHoles)e.waterLevel=1;let e=!1;for(let t=0;t<18;t++){let t=this.worldMap.findRandomPointInBiomes([`desert`,`savanna`,`grassland`,`valley`],56),n=this.worldMap.addWateringHoleAt(t.x,t.y);if(n){this.worldMap.addFertility(n.x,n.y,.28,n.shoreRadius+16),e=!0;break}}this.chronicle.add(this.simTime,r,i,`user`,e?`Befehl "${t}": Wasserstellen aufgefüllt & eine neue Oase geweckt.`:`Befehl "${t}": Alle ${this.worldMap.wateringHoles.length} Wasserstellen bis zum Rand gefüllt.`)}else this.chronicle.add(this.simTime,r,i,`user`,`Notiz: ${t}`)}applyWorldEventBurst(e,t,n){if(e===`algal_bloom`)for(let e=0;e<45;e++)this.spawnFoodByKind(`plankton`);else if(e===`monsoon`){for(let e=0;e<35;e++)this.spawnFoodByKind(`flora`);for(let e=0;e<20;e++)this.spawnFoodByKind(`nectar`);for(let e=0;e<15;e++)this.spawnFoodByKind(`fruit`);for(let e=0;e<6;e++){let e=this.worldMap.findRandomPointInBiomes([`savanna`,`grassland`,`valley`],50);this.worldMap.addFertility(e.x,e.y,.16,32)}}else if(e===`meteor_surge`)for(let e=0;e<20&&!(this.foods.length>=od);e++){let e=Q(0,Math.PI*2),r=Q(6,65),i=Math.min(this.width-12,Math.max(12,t+Math.cos(e)*r)),a=Math.min(this.height-12,Math.max(12,n+Math.sin(e)*r)),o=this.worldMap.getBiomeAt(i,a);this.foods.push({id:this.nextFoodId++,x:i,y:a,vx:Math.cos(e)*Q(6,18),vy:Math.sin(e)*Q(6,18),energy:42,maxEnergy:42,radius:2.7,age:0,pulseOffset:Q(0,Math.PI*2),userScattered:!1,kind:`detritus`,biome:o})}}getAreaFactor(){return Math.max(.65,Math.min(1.6,this.width*this.height/921600))}initClusters(){for(let e=0;e<4;e++){let t=this.worldMap.findRandomPointInBiomes(e<3?ud:ld,140),n=Q(0,Math.PI*2),r=Q(7,15);this.clusters.push({id:this.nextClusterId++,x:t.x,y:t.y,vx:Math.cos(n)*r,vy:Math.sin(n)*r,radius:Q(85,135),strength:Q(.9,1.2),driftPhase:Q(0,Math.PI*2),habitat:`water`})}for(let e=0;e<5;e++){let e=this.worldMap.findRandomPointInBiomes(fd,140),t=Q(0,Math.PI*2),n=Q(2,5);this.clusters.push({id:this.nextClusterId++,x:e.x,y:e.y,vx:Math.cos(t)*n,vy:Math.sin(t)*n,radius:Q(75,125),strength:Q(.85,1.15),driftPhase:Q(0,Math.PI*2),habitat:`land`})}}seedPrimordialLife(e){let t=xu(0),n=xu(1),r=this.speciesTracker.registerSpecies(t,null,1,this.simTime),i=this.speciesTracker.registerSpecies(n,null,1,this.simTime);for(let t=0;t<e;t++){let e=t%2==1,n=xu(+!!e),a=e?i:r,o=t%4==0?[`lake`]:[`shallow_water`],s=this.worldMap.findRandomPointInBiomes(o,120);this.spawnCreatureAt(n,a,s.x,s.y,1,null,{sex:t%2==0?`F`:`M`,maturity:1})}}spawnCreatureAt(e,t,n,r,i,a,o){if(this.creatures.length>=this.config.maxCreatures)return null;let s=bu(e),c=Math.max(20,s.radius+8),l=Math.min(this.width-c,Math.max(c,n)),u=Math.min(this.height-c,Math.max(c,r)),d=o?.heading??Q(0,Math.PI*2),f=s.maxSpeed*Q(.35,.65),p=this.worldMap.getBiomeAt(l,u),m=s.bodyPlan===`microbe`?-2.5:s.bodyPlan===`fish`?-4:s.bodyPlan===`flier`?15:0,h={id:this.nextCreatureId++,parentId:a,speciesId:t.id,generation:i,sex:o?.sex??(Math.random()<.5?`F`:`M`),maturity:o?.maturity??1,x:l,y:u,z:m,vz:0,vx:Math.cos(d)*f,vy:Math.sin(d)*f,heading:d,swimPhase:Q(0,Math.PI*2),genome:e,traits:s,bodyPlan:s.bodyPlan,biome:p,patternStyle:t.patternStyle,speciesStyle:{...t.visual},brain:Ul(s,o?.parentBrain),energy:o?.energy??s.reproductionThreshold*Q(.6,.82),age:o?.maturity!==void 0&&o.maturity<1?0:Q(0,3),offspringCount:0,reproductionCooldown:Q(2.4,4.8),attackCooldown:o?.maturity!==void 0&&o.maturity<1?.6:0,hurtFlash:0,isHibernating:!1,isHiding:!1,climbingTreeId:null,shelteredInId:null,carriedItem:null,isPlayerControlled:!1,sprintTimer:0,sprintCooldown:0,inkCooldown:0,drownTimer:0,pheromoneTimer:0,courtshipTimer:0,courtshipPartnerId:null,matingWaitTimer:0,pregnantGenome:null,pregnantPartnerSpeciesId:null,nestId:o?.nestId??null,digestionMeter:0,hydration:1,biomeFitness:1,behavior:o?.behavior??`wandering`,targetX:null,targetY:null,targetKind:null,evolutionStage:o?.evolutionStage??Ou(s.bodyPlan,e),stunTimer:0,evadeTimer:0,attackWindupTimer:0,alive:!0};return h.biomeFitness=this.computeBiomeFitness(h,p),this.creatures.push(h),this.creatureById.set(h.id,h),this.creatureGrid.insert(h),this.recordUnlockedFeatures(h),h}recordUnlockedFeatures(e){let t=e.traits.activeFeatures;for(let e=0;e<t.length;e++){let n=t[e];if(!this.unlockedGlobalFeatures.has(n)){this.unlockedGlobalFeatures.add(n);let e=au.get(n);e&&(e.epoch>this.currentEpoch&&(this.currentEpoch=e.epoch),this.events.push({type:`milestone`,featureName:e.name,epoch:e.epoch}),this.chronicle.add(this.simTime,this.seasonController.state.year,this.seasonController.state.id,`evolution`,`Epoche ${e.epoch}: Neues Merkmal „${e.name}“ entstanden!`))}}let n=su(e.genome);n>this.currentEpoch&&(this.currentEpoch=n)}spawnFoodByKind(e){if(this.foods.length>=od)return;let t=e===`plankton`||e===`kelp`?`water`:`land`,n=this.clusters.filter(e=>e.habitat===t),r=0,i=0,a=!1;if(e!==`kelp`&&n.length>0&&Math.random()<.78){let t=n[Math.floor(Math.random()*n.length)];for(let n=0;n<6;n++){let n=Math.min(this.width-14,Math.max(14,t.x+$()*t.radius*.48)),o=Math.min(this.height-14,Math.max(14,t.y+$()*t.radius*.48)),s=this.worldMap.getBiomeAt(n,o);if(e===`plankton`&&this.worldMap.isWaterBiome(s)||e===`nectar`&&dd.includes(s)||e===`berries`&&pd.includes(s)||(e===`fruit`||e===`canopy_leaves`)&&pd.includes(s)||e===`flora`&&this.worldMap.isLandBiome(s)&&s!==`mountain`){r=n,i=o,a=!0;break}}}if(!a){let t=e===`kelp`?ud:e===`plankton`?Math.random()<.72?ud:ld:e===`nectar`?dd:e===`fruit`||e===`berries`||e===`canopy_leaves`?pd:fd,n=this.worldMap.findRandomPointInBiomes(t,36);r=n.x,i=n.y}let o=this.worldMap.getBiomeAt(r,i),s=e===`fruit`?Q(74,108):e===`canopy_leaves`?Q(68,92):e===`kelp`?Q(48,72):e===`berries`?Q(34,48):e===`flora`?Q(34,46):e===`nectar`?Q(26,36):Q(18,26),c=e===`fruit`||e===`canopy_leaves`?Q(4.1,5.5):e===`kelp`?Q(3.4,4.6):e===`nectar`||e===`berries`?Q(2.1,2.9):e===`plankton`?Q(1.1,1.7):2.2+(s-26)/22*1.2;e===`fruit`&&this.fruitSpawnedTotal++,this.foods.push({id:this.nextFoodId++,x:r,y:i,vx:e===`plankton`?Q(-4,4):0,vy:e===`plankton`?Q(-4,4):0,energy:s,maxEnergy:s,radius:c,age:0,pulseOffset:Q(0,Math.PI*2),userScattered:!1,kind:e,biome:o})}scatterFood(e,t,n=3,r=24){let i=this.worldMap.getBiomeAt(e,t),a=this.worldMap.isWaterBiome(i)?`plankton`:`flora`;for(let i=0;i<n&&!(this.foods.length>=od);i++){let n=Q(0,Math.PI*2),i=Math.abs($())*r*.55,a=Math.min(this.width-12,Math.max(12,e+Math.cos(n)*i)),o=Math.min(this.height-12,Math.max(12,t+Math.sin(n)*i)),s=this.worldMap.getBiomeAt(a,o),c=this.worldMap.isWaterBiome(s)?(s===`shallow_water`||s===`lake`)&&Math.random()<.35?`kelp`:`plankton`:pd.includes(s)&&Math.random()<.32?Math.random()<.6?`fruit`:`canopy_leaves`:Math.random()<.34?`berries`:(s===`grassland`||s===`valley`)&&Math.random()<.32?`nectar`:`flora`,l=c===`fruit`||c===`canopy_leaves`?Q(74,102):c===`kelp`?Q(48,68):c===`plankton`?Q(18,26):c===`nectar`||c===`berries`?Q(28,42):Q(32,44),u=c===`fruit`||c===`canopy_leaves`?Q(4.1,5.4):c===`kelp`?Q(3.4,4.5):c===`plankton`?Q(1.1,1.7):c===`nectar`||c===`berries`?Q(2.1,2.9):2.3+(l-30)/16*1.1;c===`fruit`&&this.fruitSpawnedTotal++,this.foods.push({id:this.nextFoodId++,x:a,y:o,vx:c===`plankton`?Math.cos(n)*Q(4,14):0,vy:c===`plankton`?Math.sin(n)*Q(4,14):0,energy:l,maxEnergy:l,radius:u,age:0,pulseOffset:Q(0,Math.PI*2),userScattered:!0,kind:c,biome:s})}this.events.push({type:`scatter`,x:e,y:t,kind:a})}findCreatureAt(e,t,n=12){let r=null,i=1/0;for(let a=0;a<this.creatures.length;a++){let o=this.creatures[a];if(!o.alive)continue;let s=Math.max(o.traits.radius+n,20),c=o.x-e,l=o.y-t,u=c*c+l*l;u<=s*s&&u<i&&(r=o,i=u)}return r}findLivingCreatureBySpecies(e){for(let t=0;t<this.creatures.length;t++){let n=this.creatures[t];if(n.alive&&n.speciesId===e)return n}return null}getCreatureById(e){return this.creatureById.get(e)}drainEvents(){if(this.events.length===0)return[];let e=this.events.slice();return this.events.length=0,e}step(e){this.simTime+=e;let t=this.seasonController.update(this.simTime);t.id!==this.lastSeasonSeen&&(this.lastSeasonSeen=t.id,this.chronicle.add(this.simTime,t.year,t.id,`climate`,`Jahr ${t.year}: ${Iu(t.id)} beginnt (${Math.round(t.temperatureC)} °C).`,8));let n=this.eventController.step(e,this.width,this.height);n&&(this.applyWorldEventBurst(n.kind,n.epicX,n.epicY),this.events.push({type:`world_event`,kind:n.kind,name:n.name,x:n.epicX,y:n.epicY}),this.chronicle.add(this.simTime,t.year,t.id,`climate`,`${n.name}: ${n.description}`)),this.updateClusters(e);let r=this.eventController.activeEvent.kind;this.worldMap.updateWateringHoles(e,r,t.id),this.floraSystem.step(e,this.worldMap,t,this.eventController,{onSpawnFood:(e,t,n,r,i)=>{if(this.foods.length>=od)return;let a=n===`flora`?320:n===`nectar`?220:n===`berries`?210:n===`kelp`?180:n===`fruit`?220:n===`canopy_leaves`?180:n===`carrion`?110:n===`detritus`?180:340,o=0;for(let e=0;e<this.foods.length;e++)this.foods[e].kind===n&&o++;o>=a||(n===`fruit`&&this.fruitSpawnedTotal++,this.foods.push({id:this.nextFoodId++,x:e,y:t,vx:0,vy:0,energy:i,maxEnergy:i,radius:n===`fruit`||n===`canopy_leaves`?4.2+Math.min(1.4,Math.max(0,(i-70)/30)):n===`kelp`?3.8:n===`nectar`||n===`berries`?2.5:2.6,age:0,pulseOffset:Q(0,Math.PI*2),userScattered:!1,kind:n,biome:r}))},onSprout:e=>{this.events.push({type:`plant_sprout`,x:e.x,y:e.y,kind:e.kind});let n=e.kind===`tree`?`Junger Baum`:e.kind===`cactus`?`Wüstenkaktus`:e.kind===`reed`?`Sumpfschilf`:e.kind===`kelp_bed`?`Unterwasser-Kelp`:`Blütenstrauch`;this.chronicle.add(this.simTime,t.year,t.id,`flora`,`${n} sprießt auf fruchtbarem Boden.`,18)},onDeath:e=>{this.events.push({type:`plant_death`,x:e.x,y:e.y,kind:e.kind}),e.kind===`tree`&&this.chronicle.add(this.simTime,t.year,t.id,`flora`,`Alter Baum abgestorben — reichert Boden mit Humus an.`,24)}}),this.worldObjects.step(e,t),this.updateFoodSpawning(e),this.updateFoodMotion(e),this.updatePheromonesAndInk(e);for(let e=0;e<this.worldMap.wateringHoles.length;e++)this.worldMap.wateringHoles[e].drinkersCount=0;this.creatureGrid.clear();for(let e=0;e<this.creatures.length;e++){let t=this.creatures[e];t.alive&&this.creatureGrid.insert(t)}this.foodGrid.clear();for(let e=0;e<this.foods.length;e++){let t=this.foods[e];t.energy>0&&this.foodGrid.insert(t)}this.recomputeCladeCounts();let i=[],a=[],o=this.creatures.length;for(let n=0;n<o;n++){let s=this.creatures[n];if(!s.alive)continue;if(s.age+=e,s.maturity=Math.min(1,s.maturity+e/12),s.reproductionCooldown>0&&(s.reproductionCooldown=Math.max(0,s.reproductionCooldown-e)),s.attackCooldown>0&&(s.attackCooldown=Math.max(0,s.attackCooldown-e)),s.hurtFlash>0&&(s.hurtFlash=Math.max(0,s.hurtFlash-e)),s.stunTimer>0&&(s.stunTimer=Math.max(0,s.stunTimer-e)),s.evadeTimer>0&&(s.evadeTimer=Math.max(0,s.evadeTimer-e)),s.attackWindupTimer>0&&(s.attackWindupTimer=Math.max(0,s.attackWindupTimer-e)),s.sprintTimer>0&&(s.sprintTimer=Math.max(0,s.sprintTimer-e)),s.sprintCooldown>0&&(s.sprintCooldown=Math.max(0,s.sprintCooldown-e)),s.inkCooldown>0&&(s.inkCooldown=Math.max(0,s.inkCooldown-e)),s.drownTimer>0&&(s.drownTimer=Math.max(0,s.drownTimer-e)),s.pheromoneTimer>0&&(s.pheromoneTimer=Math.max(0,s.pheromoneTimer-e)),s.courtshipTimer>0&&(s.courtshipTimer=Math.max(0,s.courtshipTimer-e)),s.bodyPlan===`land_vertebrate`||s.bodyPlan===`flier`||s.bodyPlan===`amphibian`&&!this.worldMap.isWaterBiome(s.biome)){if(r===`monsoon`)s.hydration=Math.min(1,s.hydration+.08*e);else{let n=s.bodyPlan===`flier`?.022:s.bodyPlan===`amphibian`?.021:.026;s.biome===`desert`?n*=1.45:s.biome===`savanna`?n*=1.22:s.biome===`swamp`&&(n*=.4),t.id===`summer`?n*=1.18:t.id===`winter`&&(n*=.72),r===`drought`&&(n*=1.38),s.isHibernating&&(n*=.14),s.genome.diet<.35&&(n*=1.1),n*=s.traits.waterRetentionFactor,s.isPlayerControlled&&(n*=.36),s.hydration=Math.max(0,s.hydration-n*e)}}else s.hydration=Math.min(1,s.hydration+.35*e);if(Wl(s.brain,e),s.traits.activeFeatures.includes(`photosynthesis_plastids`)&&t.id!==`winter`&&this.worldMap.isWaterBiome(s.biome)&&(s.energy=Math.min(s.traits.maxEnergy,s.energy+1.6*e)),s.biomeFitness=this.computeBiomeFitness(s,s.biome),s.isPlayerControlled?(s.isHibernating=!1,this.playerController.stepControlledCreature(this,s,e)):(this.updateHibernationState(s),s.isHibernating?(s.vx=0,s.vy=0,s.behavior=`hibernating`,s.targetX=null,s.targetY=null,s.targetKind=null,s.brain.lastThought=`Ruhephase (Winterschlaf)`):this.steerAndMoveCreature(s,e),this.updateAiAltitude(s,e)),this.applyMetabolismAndEnvironment(s,e),s.energy<=0){this.killCreature(s);continue}!s.isHibernating&&!s.isPlayerControlled&&this.handleFeedingAndPredation(s);let c=this.cladeCountsCache[s.bodyPlan],l=o>28?c/o:0,u=o>=120?l<.42:l<.4||Math.random()<.08&&s.energy>=s.traits.maxEnergy*.85,d=o<120||l<.42,f=o>24&&c<=10?s.traits.reproductionThreshold*.8:s.traits.reproductionThreshold;if(s.alive&&!s.isHibernating&&d&&s.pregnantGenome!==null&&!s.traits.canBuildNest&&this.creatures.length+i.length<this.config.maxCreatures){let e=this.reproduceCreature(s,s.pregnantGenome);s.pregnantGenome=null,s.pregnantPartnerSpeciesId=null,i.push(e),s.isPlayerControlled&&a.push({parent:s,child:e,reason:`Geburt`})}else if(s.alive&&!s.isHibernating&&u&&s.maturity>=.9&&s.energy>=f&&s.age>=5.2&&s.reproductionCooldown<=0&&this.creatures.length+i.length<this.config.maxCreatures){if(!s.traits.canCourt){let e=this.reproduceCreature(s);i.push(e),s.isPlayerControlled&&a.push({parent:s,child:e,reason:`Zellteilung`})}else if(s.pregnantGenome===null&&s.matingWaitTimer>=16){let e=Cu(s.genome,this.config.mutationRate,s.age);if(s.matingWaitTimer=0,s.traits.canBuildNest)s.pregnantGenome=e;else{let t=this.reproduceCreature(s,e);i.push(t),s.isPlayerControlled&&a.push({parent:s,child:t,reason:`Geburt`})}}}}if(i.length>0)for(let e=0;e<i.length;e++){let t=i[e];this.creatures.push(t),this.creatureById.set(t.id,t)}if(a.length>0){let e=a[0];e.parent.id===this.playerController.controlledCreatureId&&e.child.alive&&this.handOffToOffspring(e.parent,e.child,e.reason)}this.reproductionSystem.step(e,this.creatures,t,(e,n)=>{if(this.creatures.length>=this.config.maxCreatures)return;let r=bu(e.genome);if(this.creatures.length>=120&&this.cladeCountsCache[r.bodyPlan]/this.creatures.length>=.42)return;let{species:i,isNewSpecies:a}=this.speciesTracker.resolveSpecies(e.speciesId,e.genome,(this.speciesTracker.getSpecies(e.speciesId)?.foundedGeneration??1)+1,this.simTime),o=this.findSafeHabitatSpawn(e.x,e.y,r.radius+5,r.bodyPlan,r.canSwim,e.x,e.y),s=e.parentCreatureId==null?void 0:this.creatureById.get(e.parentCreatureId),c=Math.max(1,s?.generation??this.speciesTracker.getSpecies(e.speciesId)?.foundedGeneration??1),l=s?Math.max(s.generation+1,2):Math.max(c+1,this.maxGeneration>2?Math.min(this.maxGeneration,c+2):2),u=s?.brain??(n?this.creatureById.get(n.ownerId)?.brain:void 0),d=this.spawnCreatureAt(e.genome,i,o.x,o.y,l,e.parentCreatureId??null,{maturity:.62,energy:r.maxEnergy*.42,nestId:n?.id??null,parentBrain:u});d&&(this.totalBirths++,d.generation>this.maxGeneration&&(this.maxGeneration=d.generation),this.events.push({type:`hatch`,x:d.x,y:d.y,diet:d.genome.diet,hueShift:d.genome.hueShift,radius:d.traits.radius}),e.parentCreatureId!=null&&e.parentCreatureId===this.playerController.controlledCreatureId&&this.handOffToOffspring(s??d,d,`Schlupf`),a?(this.events.push({type:`speciation`,speciesName:i.name,x:d.x,y:d.y}),this.chronicle.add(this.simTime,t.year,t.id,`evolution`,`Neue Art „${i.name}“ aus Gelege geschlüpft!`,8)):this.chronicle.add(this.simTime,t.year,t.id,`nest`,`Jungtier (${i.name}) aus Nest geschlüpft.`,14))}),this.playerController.tickTimers(this,e),this.sweepDeadEntities(),this.checkAutoRepopulation(e),this.speciesTracker.recountPopulations(this.creatures,this.simTime),this.recomputeCladeCounts(),this.fertilitySampleTimer+=e,this.fertilitySampleTimer>=1.2&&(this.fertilitySampleTimer=0,this.avgFertilityCache=this.worldMap.getAverageLandFertility()),this.telemetryTimer+=e,this.telemetryTimer>=ad&&(this.telemetryTimer-=ad,this.recordTelemetryPoint())}computeBiomeFitness(e,t){let n=e.bodyPlan;return n===`microbe`||n===`fish`?this.worldMap.isWaterBiome(t)?1.1:.35:n===`insect`?this.worldMap.isWaterBiome(t)?.2:t===`desert`?.65+e.traits.desertTolerance*.45:t===`swamp`||t===`valley`||t===`grassland`?1.1:t===`mountain`?.72:1:n===`amphibian`?t===`swamp`||t===`lake`||t===`shallow_water`||t===`beach`?1.16:t===`desert`?.45+e.traits.desertTolerance*.45:.9:n===`flier`?t===`forest`||t===`valley`?1.12:t===`desert`?.72+e.traits.desertTolerance*.38:1:t===`desert`?.58+e.traits.desertTolerance*.58-e.genome.insulation*.25:t===`swamp`?.85-e.genome.armor*.2:t===`mountain`?.72+e.traits.coldTolerance*.42:t===`valley`||t===`forest`||t===`grassland`?1.08:1}getLocalTempC(e){let t=this.seasonController.state,n=this.eventController.getModifiers();if(this.worldMap.isWaterBiome(e.biome))return t.waterTempC+n.tempOffsetC*.35;let r=0;return e.biome===`mountain`?r=-8:e.biome===`desert`?r=11:e.biome===`savanna`?r=5.5:e.biome===`valley`?r=1.5:e.biome===`swamp`?r=1:e.biome===`forest`&&(r=-1.5),t.temperatureC+n.tempOffsetC+r}updateHibernationState(e){if(!e.traits.canHibernate||this.worldMap.isWaterBiome(e.biome)){e.isHibernating=!1;return}let t=this.seasonController.state,n=this.getLocalTempC(e);e.isHibernating?(t.id===`spring`||n>6||e.hurtFlash>0)&&(e.isHibernating=!1):(t.id===`winter`||n<2)&&e.energy<e.traits.maxEnergy*.8&&e.hurtFlash<=0&&(e.isHibernating=!0)}updatePheromonesAndInk(e){let t=0;for(let n=0;n<this.pheromones.length;n++){let r=this.pheromones[n];r.age+=e,r.age<r.maxAge&&(this.pheromones[t++]=r)}this.pheromones.length=t;let n=0;for(let t=0;t<this.inkClouds.length;t++){let r=this.inkClouds[t];r.age+=e,r.age<r.maxAge&&(this.inkClouds[n++]=r)}this.inkClouds.length=n}updateClusters(e){let t=Math.min(60,Math.min(this.width,this.height)*.18);for(let n=0;n<this.clusters.length;n++){let r=this.clusters[n];r.driftPhase+=e*.42;let i=Math.sin(r.driftPhase)*.4*e,a=Math.cos(i),o=Math.sin(i),s=r.vx*a-r.vy*o,c=r.vx*o+r.vy*a;r.vx=s,r.vy=c;let l=r.x+r.vx*e,u=r.y+r.vy*e,d=this.worldMap.getBiomeAt(l,u);if(r.habitat===`water`?this.worldMap.isWaterBiome(d):this.worldMap.isLandBiome(d)&&d!==`mountain`)r.x=l,r.y=u;else{let e=this.worldMap.getGradientAt(l,u),t=r.habitat===`water`?-1:1;if(Math.hypot(e.gx,e.gy)>.001){let n=Math.hypot(r.vx,r.vy),i=Math.atan2(e.gy*t,e.gx*t)+Q(-.4,.4);r.vx=Math.cos(i)*n,r.vy=Math.sin(i)*n}else r.vx=-r.vx,r.vy=-r.vy}r.x<t?(r.x=t,r.vx=Math.abs(r.vx)):r.x>this.width-t&&(r.x=this.width-t,r.vx=-Math.abs(r.vx)),r.y<t?(r.y=t,r.vy=Math.abs(r.vy)):r.y>this.height-t&&(r.y=this.height-t,r.vy=-Math.abs(r.vy))}}updateFoodSpawning(e){let t=this.getAreaFactor(),n=this.config.foodAbundance,r=this.seasonController.state,i=this.eventController.getModifiers(),a=Math.min(340,Math.round(115*n*t*Math.max(.6,r.waterGrowthMult))),o=Math.min(180,Math.round(58*n*t)),s=Math.min(220,Math.round(78*n*t*Math.max(.35,r.nectarMult))),c=Math.min(210,Math.round(72*n*t*Math.max(.45,r.landGrowthMult))),l=Math.min(320,Math.round(115*n*t*Math.max(.48,r.landGrowthMult))),u=Math.min(220,Math.round(74*n*t*Math.max(.45,r.landGrowthMult))),d=Math.min(180,Math.round(60*n*t*Math.max(.45,r.landGrowthMult))),f=0,p=0,m=0,h=0,g=0,_=0,v=0;for(let e=0;e<this.foods.length;e++){let t=this.foods[e];t.kind===`plankton`?f++:t.kind===`kelp`?p++:t.kind===`nectar`?m++:t.kind===`berries`?h++:t.kind===`flora`?g++:t.kind===`fruit`?_++:t.kind===`canopy_leaves`&&v++}if(f<a)for(this.planktonAcc+=6.4*n*t*r.waterGrowthMult*i.waterFoodMult*e;this.planktonAcc>=1&&f<a;)--this.planktonAcc,this.spawnFoodByKind(`plankton`),f++;else this.planktonAcc=0;if(p<o)for(this.kelpAcc+=2.6*n*t*r.waterGrowthMult*i.waterFoodMult*e;this.kelpAcc>=1&&p<o;)--this.kelpAcc,this.spawnFoodByKind(`kelp`),p++;else this.kelpAcc=0;if(m<s)for(this.nectarAcc+=4.6*n*t*r.nectarMult*i.nectarFoodMult*e;this.nectarAcc>=1&&m<s;)--this.nectarAcc,this.spawnFoodByKind(`nectar`),m++;else this.nectarAcc=0;if(h<c)for(this.berriesAcc+=4.2*n*t*r.landGrowthMult*i.landFoodMult*e;this.berriesAcc>=1&&h<c;)--this.berriesAcc,this.spawnFoodByKind(`berries`),h++;else this.berriesAcc=0;if(g<l)for(this.floraAcc+=5.8*n*t*r.landGrowthMult*i.landFoodMult*e;this.floraAcc>=1&&g<l;)--this.floraAcc,this.spawnFoodByKind(`flora`),g++;else this.floraAcc=0;if(_<u)for(this.fruitAcc+=3.2*n*t*r.landGrowthMult*i.landFoodMult*e;this.fruitAcc>=1&&_<u;)--this.fruitAcc,this.spawnFoodByKind(`fruit`),_++;else this.fruitAcc=0;if(v<d)for(this.canopyAcc+=2.4*n*t*r.landGrowthMult*i.landFoodMult*e;this.canopyAcc>=1&&v<d;)--this.canopyAcc,this.spawnFoodByKind(`canopy_leaves`),v++;else this.canopyAcc=0}updateFoodMotion(e){let t=Math.exp(-2.2*e),n=this.seasonController.state.id===`winter`;for(let r=0;r<this.foods.length;r++){let i=this.foods[r];i.age+=e,!i.userScattered&&((i.kind===`nectar`||i.kind===`berries`||i.kind===`flora`||i.kind===`detritus`)&&(i.age>115||n&&i.kind!==`detritus`&&i.age>75)||(i.kind===`fruit`||i.kind===`canopy_leaves`||i.kind===`carrion`)&&i.age>90)?i.energy=0:(i.vx!==0||i.vy!==0)&&(i.x+=i.vx*e,i.y+=i.vy*e,i.vx*=t,i.vy*=t,i.x<10?(i.x=10,i.vx=Math.abs(i.vx)*.5):i.x>this.width-10&&(i.x=this.width-10,i.vx=-Math.abs(i.vx)*.5),i.y<10?(i.y=10,i.vy=Math.abs(i.vy)*.5):i.y>this.height-10&&(i.y=this.height-10,i.vy=-Math.abs(i.vy)*.5))}}canEnterBiome(e,t,n){let r=e.bodyPlan,i=this.worldMap.isWaterBiome(n);if(r===`microbe`||r===`fish`)return i;if(r===`amphibian`)return i?t>=.24:t<=.76;if(r===`insect`)return!i&&t<=.77;if(r===`land_vertebrate`){let n=e.traits.activeFeatures.includes(`fur_plumage`)?.9:.78;return!i&&t<=n}return!0}getTerrainSpeedFactor(e,t){let n=e.bodyPlan,r=this.worldMap.isWaterBiome(t);return n===`flier`?t===`mountain`?.92:1:n===`microbe`||n===`fish`?r?t===`lake`?1.02:1:.28:n===`insect`?r?.18:t===`mountain`?.58:t===`swamp`?.86:t===`desert`?.88+e.traits.desertTolerance*.12:t===`forest`?.94:1:n===`amphibian`?t===`mountain`?.6:t===`desert`?.64+e.traits.desertTolerance*.22:t===`shallow_water`||t===`lake`||t===`swamp`||t===`beach`?1.05:t===`valley`?.96:.88:r?.32:t===`mountain`?e.traits.activeFeatures.includes(`fur_plumage`)?.84:.58:t===`swamp`?Math.max(.68,.82-e.genome.armor*.16):t===`desert`?.78+e.traits.desertTolerance*.22:t===`forest`?.88:t===`valley`||t===`grassland`?1.04:1}isFoodAccessible(e,t){return this.getFoodDietFeedback(e,t).ok}isInsideInkCloud(e,t){for(let n=0;n<this.inkClouds.length;n++){let r=this.inkClouds[n],i=r.x-e,a=r.y-t;if(i*i+a*a<=r.radius*r.radius)return!0}return!1}canHuntPrey(e,t,n=!1){if(!t.alive||t.id===e.id||t.speciesId===e.speciesId||t.shelteredInId!==null&&e.traits.radius>t.traits.radius*1.1||t.climbingTreeId!==null&&e.bodyPlan!==`flier`&&e.climbingTreeId!==t.climbingTreeId)return!1;let r=e.traits.radius*(.62+.38*e.maturity),i=t.traits.radius*(.62+.38*t.maturity);return!(i>r*(t.behavior===`drinking`||e.behavior===`ambushing`?1.04:.85)||e.bodyPlan!==`microbe`&&i<r*.2||(e.bodyPlan===`microbe`||e.bodyPlan===`fish`)&&t.bodyPlan!==`microbe`&&t.bodyPlan!==`fish`&&t.bodyPlan!==`amphibian`||e.bodyPlan===`flier`&&(t.bodyPlan===`microbe`||t.bodyPlan===`fish`||this.worldMap.isWaterBiome(t.biome))||t.bodyPlan===`flier`&&e.bodyPlan!==`flier`&&t.behavior!==`drinking`||(e.bodyPlan===`insect`||e.bodyPlan===`land_vertebrate`)&&(t.bodyPlan===`fish`||t.bodyPlan===`microbe`)||e.bodyPlan===`land_vertebrate`&&r>=11&&t.bodyPlan===`insect`||!n&&!t.isPlayerControlled&&(this.cladeCountsCache[t.bodyPlan]<=3||this.creatures.length<40)&&e.energy>e.traits.maxEnergy*.35)}steerToDrink(e,t,n,r,i){let a=t.x-e.x,o=t.y-e.y,s=Math.atan2(o,a);if(n<=t.shoreRadius){let a=e.hydration;return e.hydration=Math.min(1,a+.62*i),t.drinkersCount++,a<.58&&e.hydration>=.58&&(this.drinksTotal++,Gl(e,t.x,t.y,1.15,`water`),this.events.push({type:`drink`,x:e.x,y:e.y})),{desiredAngle:n<t.radius*.65?s+Math.PI:s,desiredSpeed:r*.22}}return{desiredAngle:s,desiredSpeed:r*(e.hydration<.25?.96:.84)}}steerAndMoveCreature(e,t){if(e.stunTimer>0){let n=Math.max(0,1-t*5.2);e.vx*=n,e.vy*=n,e.x=Math.min(this.width-14,Math.max(14,e.x+e.vx*t)),e.y=Math.min(this.height-14,Math.max(14,e.y+e.vy*t)),e.biome=this.worldMap.getBiomeAt(e.x,e.y),e.targetX=null,e.targetY=null,e.targetKind=null,e.behavior=`fleeing`,e.brain.lastThought=`Betäubt!`;return}let{visionPx:n,visionHalfAngle:r,radius:i,maxSpeed:a}=e.traits,o=e.bodyPlan,s=Math.cos(r),c=i*3.8*(i*3.8),l=Math.cos(e.heading),u=Math.sin(e.heading),d=this.isInsideInkCloud(e.x,e.y)&&!e.traits.hasElectroreception&&!e.traits.hasEcholocation?n*.22:n;e.behavior===`drinking`&&(d*=.65);let f=e.traits.canCourt&&e.maturity>=.9&&e.reproductionCooldown<=0&&e.pregnantGenome===null&&e.energy>=e.traits.reproductionThreshold*.74;f?e.matingWaitTimer+=t:e.matingWaitTimer=0;let p=this.creatureGrid.queryRadius(e.x,e.y,d,this.nearbyCreaturesScratch),m=0,h=0,g=null,_=null,v=1/0,y=null,b=1/0,x=null,S=-1/0,C=0,w=0,T=0,E=0,D=0,O=0,k=0,A=0,ee=0,j=e.traits.activeFeatures.includes(`predation_jaws`)&&e.attackCooldown<=0&&e.energy<e.traits.reproductionThreshold*.96,te=e.traits.activeFeatures.includes(`social_herding`)||e.traits.activeFeatures.includes(`schooling_sync`),M=null,ne=1/0,N=1/0,re=null;for(let t=0;t<p.length;t++){let n=p[t];if(n.id===e.id||!n.alive)continue;let r=n.x-e.x,a=n.y-e.y,P=r*r+a*a;if(P<1e-4)continue;let F=Math.sqrt(P),I=(i+n.traits.radius)*1.4;if(F<I){let e=(I-F)/I;T-=r/F*e,E-=a/F*e}if(n.speciesId===e.speciesId&&(te&&F<d*.65&&F>I*1.4&&(D+=r/F,O+=a/F,k+=Math.cos(n.heading),A+=Math.sin(n.heading),ee++),F<44&&$l(e,n),j&&(e.traits.hasPackTactics||e.brain.tier>=4)&&n.traits.activeFeatures.includes(`predation_jaws`)&&F<130&&P<ne&&(ne=P,M=n)),f){let t=this.reproductionSystem.scoreMate(e,n,P);t>S&&(S=t,x=n)}if(!(P<=c||(r*l+a*u)/F>=s))continue;(o===`microbe`||o===`fish`&&i<8.5)&&n.traits.activeFeatures.includes(`biolum_lure`)&&F<68&&(C+=r/F*.35,w+=a/F*.35);let ie=e.brain.avoidSpeciesIds.includes(n.speciesId);if(n.traits.activeFeatures.includes(`predation_jaws`)&&(n.traits.radius>i*.94||ie&&n.traits.radius>i*.78)&&F<=(n.behavior===`ambushing`?d*.46:d)){let e=(ie?1.6:1)/Math.max(24,P*.015);m-=r/F*e,h-=a/F*e,P<v&&(v=P,g=n.x,_=n.y,re=n,N=P)}if(j&&this.canHuntPrey(e,n)){if(e.brain.avoidSpeciesIds.includes(n.speciesId)&&e.energy>e.traits.reproductionThreshold*.28)continue;let t=e.traits.hasElectroreception||e.traits.hasEcholocation?.45:1,r=n.isHiding?.28:1;if(F<=d*(1-n.traits.camouflageFactor*t)*r||P<=c){let t=F*(n.traits.hasMimicry&&e.brain.tier>=3&&!e.traits.hasEcholocation&&e.energy>e.traits.reproductionThreshold*.35?2.8:1)*(.75+n.genome.diet*.4+n.traits.defenseFactor*.65+n.traits.venomFactor*1.35);t<b&&(b=t,y=n)}}}let P=e.heading,F=a*.54,I=`wandering`,ie=null,ae=null,oe=null,L=this.worldMap.isWaterBiome(e.biome),se=e.traits.hasBroodCare&&e.nestId!==null?this.reproductionSystem.getNestById(e.nestId):void 0,ce=se!==void 0&&se.eggCount>0&&se.integrity>.2,le=(o===`land_vertebrate`||o===`flier`||o===`amphibian`&&!L)&&(e.hydration<.48||e.behavior===`drinking`&&e.hydration<.8),ue=o===`land_vertebrate`&&e.traits.activeFeatures.includes(`predation_jaws`)&&e.genome.diet>=.44&&i>=7&&e.attackCooldown<=0&&e.energy<e.traits.reproductionThreshold*.94,de=le?Jl(e,this.worldMap.wateringHoles,(e,t)=>this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(e,t))):null,fe=ue&&!le?Yl(e,this.worldMap.wateringHoles):null;if(!e.traits.canSwim&&L&&o!==`flier`){I=`drowning`,e.drownTimer=.2;let t=this.worldMap.getGradientAt(e.x,e.y);P=Math.hypot(t.gx,t.gy)>4e-4?Math.atan2(t.gy,t.gx):e.heading+Math.PI,F=a,e.brain.lastThought=`Rettet sich ans Ufer`}else if((o===`microbe`||o===`fish`)&&!L){I=`fleeing`;let t=this.worldMap.getGradientAt(e.x,e.y);P=Math.hypot(t.gx,t.gy)>4e-4?Math.atan2(-t.gy,-t.gx):e.heading+Math.PI,F=a,e.brain.lastThought=`Zurück ins Wasser`}else if(g!==null&&_!==null&&(m!==0||h!==0)){I=`fleeing`,ie=g,ae=_,oe=`threat`;let n=Xl(e,g,_,m,h,N,t);if(P=n.angle,F=n.speed,e.brain.lastThought=n.thought,N<13225&&Kl(e,g,_,re?.speciesId),e.traits.hasAlarmCalls&&e.brain.alarmCooldown<=0){e.brain.alarmCooldown=7.5,this.alarmCallsTotal++,this.events.push({type:`alarm_call`,x:e.x,y:e.y,hue:e.speciesStyle.primaryHue,radius:i});for(let t=0;t<p.length;t++){let n=p[t];n.id!==e.id&&n.alive&&n.speciesId===e.speciesId&&(n.x-e.x)*(n.x-e.x)+(n.y-e.y)*(n.y-e.y)<=18225&&Kl(n,g,_,re?.speciesId)}}L&&e.traits.activeFeatures.includes(`ink_cloud`)&&e.inkCooldown<=0&&this.inkClouds.length<cd&&(e.inkCooldown=10,this.inkClouds.push({x:e.x,y:e.y,radius:42,age:0,maxAge:5.5})),(n.sprint||e.traits.canSprint&&(ee>=2||e.traits.activeFeatures.includes(`rapid_reflexes`)))&&e.sprintCooldown<=0&&(e.sprintTimer=1.4,e.sprintCooldown=7)}else if(le&&e.hydration<.28&&de!==null){de.avoidedDanger&&e.behavior!==`drinking`&&this.dangerAvoidsTotal++,I=`drinking`,ie=de.hole.x,ae=de.hole.y,oe=`water`;let n=this.steerToDrink(e,de.hole,de.dist,a,t);P=n.desiredAngle,F=n.desiredSpeed,e.brain.lastThought=de.avoidedDanger?`Meidet unsichere Oase`:`Dringender Durst`}else if(e.pregnantGenome!==null&&e.traits.canBuildNest&&e.energy>e.traits.maxEnergy*.24){let{nest:t,isNew:n}=this.reproductionSystem.findOrCreateNest(e,this.worldMap,this.floraSystem);if(n){this.events.push({type:`nest_built`,x:t.x,y:t.y,style:t.style});let n=this.seasonController.state,r=this.speciesTracker.getSpecies(e.speciesId)?.name??`Art`,i=t.style===`canopy`?`Baumkronen-Nest`:t.style===`reed_bed`?`Schilfgelege`:t.style===`mound`?`Insektenbau`:t.style===`reef`?`Riffmulde`:`Erdhöhle`;this.chronicle.add(this.simTime,n.year,n.id,`nest`,`${r} errichtet ${i}.`,16)}I=`nesting`,ie=t.x,ae=t.y,oe=`nest`;let r=t.x-e.x,o=t.y-e.y,s=Math.hypot(r,o);if(P=Math.atan2(o,r),F=a*.85,e.brain.lastThought=`Baut & versorgt Nest`,s<=i+24){let n=this.eventController.getModifiers(),r=Math.min(.75,this.config.mutationRate*n.mutationBoost),i=this.reproductionSystem.layEggClutch(e,t,e.pregnantGenome,r);if(e.pregnantGenome=null,e.pregnantPartnerSpeciesId=null,e.matingWaitTimer=0,e.energy*=.6,e.offspringCount+=i,e.reproductionCooldown=e.bodyPlan===`insect`?4.4:5.6,i>0){this.events.push({type:`egg_laid`,x:t.x,y:t.y,count:i});let n=this.seasonController.state,r=this.speciesTracker.getSpecies(e.speciesId)?.name??`Art`;this.chronicle.add(this.simTime,n.year,n.id,`nest`,`${r} legt ${i} ${i===1?`Ei`:`Eier`} ins Nest.`,15)}}}else if(f&&x!==null&&S>-.8){I=`courting`,ie=x.x,ae=x.y,oe=`mate`;let t=x.x-e.x,n=x.y-e.y,r=Math.hypot(t,n);if(P=Math.atan2(n,t),F=a*.88,e.courtshipTimer=Math.max(e.courtshipTimer,.45),e.courtshipPartnerId=x.id,e.brain.lastThought=`Sucht Partner (Balz)`,r<=i+x.traits.radius+14){let t=e.sex===`F`?e:x,n=t===e?x:e;if(t.pregnantGenome===null){let r=this.eventController.getModifiers(),i=Math.min(.75,this.config.mutationRate*r.mutationBoost);t.pregnantGenome=Tu(t.genome,n.genome,i,(t.age+n.age)*.5),t.pregnantPartnerSpeciesId=n.speciesId,t.matingWaitTimer=0,n.matingWaitTimer=0,t.reproductionCooldown=t.bodyPlan===`insect`?3.5:4.6,n.reproductionCooldown=n.bodyPlan===`insect`?2.6:3.6,t.energy-=t.traits.reproductionThreshold*.12,n.energy-=n.traits.reproductionThreshold*.08,t.courtshipTimer=1.6,n.courtshipTimer=1.6,this.reproductionSystem.courtshipsTotal++;let a=(e.x+x.x)*.5,o=(e.y+x.y)*.5;this.events.push({type:`courtship`,x:a,y:o,hue:e.genome.hueShift});let s=this.seasonController.state,c=this.speciesTracker.getSpecies(t.speciesId)?.name??`Art`;this.chronicle.add(this.simTime,s.year,s.id,`behavior`,`Balztanz geglückt: Paarung bei ${c}.`,16)}}}else if(y!==null){I=`hunting`;let t=Math.hypot(y.x-e.x,y.y-e.y),n=Zl(e,y,M);n.usedFlank&&e.behavior!==`hunting`&&this.packFlanksTotal++,P=n.angle,F=n.speed,ie=y.x,ae=y.y,oe=`prey`,e.brain.lastThought=n.thought,e.behavior===`ambushing`&&t<125&&e.sprintCooldown<=0?(e.sprintTimer=Math.max(e.sprintTimer,1.45),e.sprintCooldown=6):e.traits.canSprint&&t<85&&e.sprintCooldown<=0&&(e.sprintTimer=1.4,e.sprintCooldown=7)}else if(le&&de!==null){de.avoidedDanger&&e.behavior!==`drinking`&&this.dangerAvoidsTotal++,I=`drinking`,ie=de.hole.x,ae=de.hole.y,oe=`water`;let n=this.steerToDrink(e,de.hole,de.dist,a,t);P=n.desiredAngle,F=n.desiredSpeed,e.brain.lastThought=de.avoidedDanger?`Wählt sichere Oase`:`Sucht Wasserstelle`}else if(ue&&fe!==null&&fe.dist<540){let t=fe.hole,n=fe.dist,r=t.x-e.x,i=t.y-e.y,o=Math.atan2(i,r);I=`ambushing`,ie=t.x,ae=t.y,oe=`water`,e.brain.lastThought=fe.isStrategic?`Lauert an belebter Oase`:`Lauert an Wasserstelle`,n>t.ambushRadius?(P=o,F=a*.72):n<t.radius+22?(P=o+Math.PI,F=a*.42):(P=o+Math.PI*.52,F=a*.26)}else if(ce&&se&&e.energy>=e.traits.maxEnergy*.54){I=`guarding`,ie=se.x,ae=se.y,oe=`nest`,e.brain.lastThought=`Bewacht Gelege`;let t=se.x-e.x,n=se.y-e.y;Math.hypot(t,n)>18?(P=Math.atan2(n,t),F=a*.72):(P=Math.atan2(n,t)+Math.PI*.48,F=a*.34)}else if(e.genome.diet<=.78||e.genome.diet>=.45&&e.energy<e.traits.reproductionThreshold*.72){let t=this.foodGrid.queryRadius(e.x,e.y,d,this.nearbyFoodScratch),n=null,r=1/0;for(let i=0;i<t.length;i++){let a=t[i];if(a.energy<=0||!this.isFoodAccessible(e,a)||e.genome.diet>.78&&a.kind!==`carrion`&&a.kind!==`detritus`)continue;let d=a.x-e.x,f=a.y-e.y,p=d*d+f*f;if(p<1e-4){n=a;break}let m=Math.sqrt(p);if(p<=c||(d*l+f*u)/m>=s){let t=1;(o===`insect`||o===`flier`)&&a.kind===`nectar`?t=.65:e.traits.radius>=9&&a.kind===`fruit`?t=.55:o===`fish`&&e.traits.radius>=8&&a.kind===`kelp`?t=.65:e.genome.diet>=.45&&a.kind===`carrion`&&(t=.6);let i=e.brain.tier>=3?ql(e.brain,a.x,a.y)*55:0,s=m*t+i;s<r&&(r=s,n=a)}}n!==null&&(I=`foraging`,P=Math.atan2(n.y-e.y,n.x-e.x),F=a*(.85+(1-Math.min(1,e.energy/e.traits.reproductionThreshold))*.15),ie=n.x,ae=n.y,oe=`food`,e.brain.lastThought=n.kind===`fruit`||n.kind===`carrion`?`Steuert reiche Nahrung an`:`Nahrungssuche`)}if(I===`wandering`){let n=Ql(e);if(n!==null)I=n.kind===`water`?`drinking`:`foraging`,P=Math.atan2(n.y-e.y,n.x-e.x),F=a*.78,ie=n.x,ae=n.y,oe=n.kind===`water`?`water`:`food`,e.brain.lastThought=n.thought,e.behavior!==I&&this.memoryRecallsTotal++;else{let n=(Math.sin(e.age*1.25+e.id*2.17)+(Math.random()-.5)*1.35)*1.05;P=e.heading+n*t*2.2,F=a*.56,e.brain.lastThought=te?`Zieht in Gruppe`:e.traits.intelligenceTier>=3?`Erkundet Gebiet`:`Folgt Reizen`}}let pe=Math.cos(P)+C,me=Math.sin(P)+w;if(T!==0||E!==0){let e=I===`wandering`?.85:.42;pe+=T*e,me+=E*e}if(ee>0&&(I===`wandering`||I===`foraging`)&&(pe+=D/ee*.25+k/ee*.25,me+=O/ee*.25+A/ee*.25),I===`wandering`&&e.traits.activeFeatures.includes(`pheromone_trails`))for(let t=0;t<this.pheromones.length;t++){let n=this.pheromones[t];if(n.speciesId!==e.speciesId)continue;let r=n.x-e.x,i=n.y-e.y,a=r*r+i*i;if(a>100&&a<d*d){let e=Math.sqrt(a);pe+=r/e*.38,me+=i/e*.38;break}}if(I===`wandering`&&e.traits.activeFeatures.includes(`seasonal_migration`)){let t=this.seasonController.state.id,n=this.worldMap.getGradientAt(e.x,e.y),r=Math.hypot(n.gx,n.gy);r>5e-4&&(t===`autumn`||t===`winter`?(pe-=n.gx/r*.35,me-=n.gy/r*.35):t===`spring`&&(pe+=n.gx/r*.3,me+=n.gy/r*.3))}let he=Math.min(this.width-4,Math.max(4,e.x+l*26)),ge=Math.min(this.height-4,Math.max(4,e.y+u*26)),_e=this.worldMap.getElevationAt(e.x,e.y),ve=this.worldMap.getElevationAt(he,ge),ye=this.worldMap.getBiomeAt(he,ge);if(!this.canEnterBiome(e,ve,ye)||!this.canEnterBiome(e,_e,e.biome)){let t=this.worldMap.getGradientAt(he,ge),n=Math.hypot(t.gx,t.gy),r=0;if(o===`microbe`||o===`fish`?r=-1:o===`insect`||o===`land_vertebrate`?r=L||this.worldMap.isWaterBiome(ye)?1:-1:o===`amphibian`&&(r=_e<.25||ve<.25?1:-1),n>5e-4&&r!==0){let i=this.canEnterBiome(e,_e,e.biome)?3.2:5;pe+=t.gx/n*r*i,me+=t.gy/n*r*i}else r!==0&&(pe-=l*1.8,me-=u*1.8)}if(o===`amphibian`&&L&&I===`wandering`){let t=this.worldMap.getGradientAt(e.x,e.y),n=Math.hypot(t.gx,t.gy);n>5e-4&&(pe+=t.gx/n*.28,me+=t.gy/n*.28)}if(o===`flier`&&this.worldMap.isOceanBiome(e.biome)){let t=this.worldMap.getGradientAt(e.x,e.y),n=Math.hypot(t.gx,t.gy);n>4e-4&&(pe+=t.gx/n*.85,me+=t.gy/n*.85)}e.x<44?pe+=(44-e.x)/44*2.4:e.x>this.width-44&&(pe-=(e.x-(this.width-44))/44*2.4),e.y<44?me+=(44-e.y)/44*2.4:e.y>this.height-44&&(me-=(e.y-(this.height-44))/44*2.4),(pe!==0||me!==0)&&(P=Math.atan2(me,pe));let be=md(P,e.heading),xe=e.traits.turnRate*t;Math.abs(be)<=xe?e.heading=P:e.heading+=Math.sign(be)*xe,e.biome=this.worldMap.getBiomeAt(e.x,e.y);let Se=this.getTerrainSpeedFactor(e,e.biome),Ce=e.sprintTimer>0?1.45:1,we=F*Se*Ce,Te=Math.hypot(e.vx,e.vy),Ee=we-Te,De=e.traits.acceleration*t,Oe=Math.abs(Ee)<=De?we:Te+Math.sign(Ee)*De,ke=e.x+Math.cos(e.heading)*Oe*t,Ae=e.y+Math.sin(e.heading)*Oe*t,je=this.worldMap.getBiomeAt(ke,Ae),R=this.worldMap.isWaterBiome(je);if((o===`microbe`||o===`fish`)&&!R){let n=this.worldMap.getGradientAt(e.x,e.y),r=Math.hypot(n.gx,n.gy)>4e-4?Math.atan2(-n.gy,-n.gx):e.heading+Math.PI;e.heading=r+Q(-.22,.22),e.vx=Math.cos(e.heading)*Oe*.7,e.vy=Math.sin(e.heading)*Oe*.7,L||(e.x+=Math.cos(r)*Oe*t,e.y+=Math.sin(r)*Oe*t)}else if((o===`insect`||o===`land_vertebrate`)&&R){let n=this.worldMap.getGradientAt(e.x,e.y),r=Math.hypot(n.gx,n.gy)>4e-4?Math.atan2(n.gy,n.gx):e.heading+Math.PI;e.heading=r+Q(-.22,.22),e.vx=Math.cos(e.heading)*Oe*.7,e.vy=Math.sin(e.heading)*Oe*.7,L&&(e.x+=Math.cos(r)*Oe*t,e.y+=Math.sin(r)*Oe*t)}else e.vx=Math.cos(e.heading)*Oe,e.vy=Math.sin(e.heading)*Oe,e.x=ke,e.y=Ae;e.swimPhase+=(2.6+Oe*.095)*t;let Me=i+4;e.x<Me?(e.x=Me,e.vx=Math.abs(e.vx),e.heading=Math.atan2(e.vy,e.vx)):e.x>this.width-Me&&(e.x=this.width-Me,e.vx=-Math.abs(e.vx),e.heading=Math.atan2(e.vy,e.vx)),e.y<Me?(e.y=Me,e.vy=Math.abs(e.vy),e.heading=Math.atan2(e.vy,e.vx)):e.y>this.height-Me&&(e.y=this.height-Me,e.vy=-Math.abs(e.vy),e.heading=Math.atan2(e.vy,e.vx)),e.biome=this.worldMap.getBiomeAt(e.x,e.y),e.behavior=I,e.targetX=ie,e.targetY=ae,e.targetKind=oe}applyMetabolismAndEnvironment(e,t){let{mass:n,metabolicMultiplier:r}=e.traits,i=Math.hypot(e.vx,e.vy)/100,a=Math.max(.82,Math.min(1.32,1/Math.max(.45,e.biomeFitness))),o=Math.max(.05,n)**.72,s=(1.05+o*1.15+e.genome.visionRadius*.85+e.genome.wings*.22)*r*a*e.traits.brainEnergyCost,c=1.85*i*i*(.48+o*.55)*r;e.isHibernating?(s*=.18,c=0):e.behavior===`ambushing`&&(c*=.55);let l=this.getLocalTempC(e),u=0;if(!e.isHibernating&&l<4){let t=(4-l)*.15*(1-e.traits.coldTolerance*.85);e.traits.activeFeatures.includes(`seasonal_migration`)&&(t*=.55),u+=Math.max(0,t)}else if(l>26){let t=(l-26)*.24*(1-e.traits.heatTolerance*.85);u+=Math.max(0,t)}!e.isHibernating&&e.biome===`desert`&&(u+=(1-e.traits.desertTolerance)*(e.bodyPlan===`amphibian`?4.8:2.2));let d=0,f=this.worldMap.isWaterBiome(e.biome);!e.traits.canSwim&&f&&e.bodyPlan!==`flier`?d=26:e.bodyPlan!==`microbe`&&e.bodyPlan!==`fish`||f||(d=22),!e.isHibernating&&e.hydration<.14&&(d+=(.14-e.hydration)*28);let p=e.age>150?(e.age-150)*.16:0;if(e.isPlayerControlled){let n=e.shelteredInId===null?e.isHiding?.58:1:.45,r=(e.sprintTimer>0?2.4:1)*(e.z>4&&e.climbingTreeId===null?1.55:1),o=e.traits.maxEnergy/170*a*n,s=e.traits.maxEnergy/245*Math.min(2.2,i*1.45)*r,c=u*(e.shelteredInId===null?.32:.1),l=d*.45,f=e.age>900?(e.age-900)*.08:0;e.energy-=(o+s+c+l+f)*t}else e.energy-=(s+c+u+d+p)*t}recordAmbushIfNearWater(e,t){let n=this.worldMap.findNearestWateringHole(t.x,t.y);if(n&&n.dist<=n.hole.ambushRadius+52){n.hole.ambushesTotal++,this.ambushKillsTotal++;let r=this.seasonController.state,i=this.speciesTracker.getSpecies(e.speciesId)?.name??`Jäger`,a=this.speciesTracker.getSpecies(t.speciesId)?.name??`Beute`;this.chronicle.add(this.simTime,r.year,r.id,`behavior`,`Hinterhalt an der Wasserstelle: ${i} erbeutet ${a} beim Trinken!`,20)}}handleFeedingAndPredation(e){let t=e.traits.activeFeatures.includes(`filter_feeding`)?6:0,n=e.traits.radius+7+t,r=this.foodGrid.queryRadius(e.x,e.y,n,this.nearbyFoodScratch),i=Math.max(.08,(1-e.genome.diet)**.78),a=e.traits.activeFeatures.includes(`chitin_mandibles`)?1.25:1,o=Math.max(24,24+e.traits.mass*44)*a;for(let n=0;n<r.length;n++){let a=r[n];if(a.energy<=0||!this.isFoodAccessible(e,a)||e.genome.diet>=.88&&a.kind!==`carrion`&&a.kind!==`detritus`)continue;let s=a.x-e.x,c=a.y-e.y,l=e.traits.radius+a.radius+3+(a.kind===`plankton`?t:0);if(s*s+c*c<=l*l){if(e.bodyPlan===`flier`&&(a.kind===`plankton`||a.kind===`kelp`||this.worldMap.isWaterBiome(a.biome)||this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(a.x,a.y)))){this.birdMarineMeals++;continue}let t=a.kind===`nectar`?e.bodyPlan===`insect`?1.4:e.bodyPlan===`flier`?1.3:1:1,n=a.kind===`carrion`?Math.max(.65,.45+e.genome.diet*.65):a.kind===`detritus`?Math.max(.45,i):i,r=a.kind===`fruit`&&e.traits.radius>=8.5?1.15:1,s=a.energy,c=Math.min(s,o),l=c*n*t*r;if(e.energy=Math.min(e.traits.maxEnergy,e.energy+l),a.kind===`fruit`||a.kind===`carrion`||a.kind===`kelp`||a.kind===`nectar`){let t=a.kind===`fruit`||a.kind===`carrion`?1.25:.85;Gl(e,a.x,a.y,t,`food`)}if(a.kind===`fruit`?e.hydration=Math.min(1,e.hydration+.04):a.kind===`carrion`&&(e.hydration=Math.min(1,e.hydration+.1)),e.digestionMeter+=l,e.digestionMeter>=42&&(e.digestionMeter-=42,!this.worldMap.isWaterBiome(e.biome)||e.bodyPlan===`amphibian`)){let t=this.floraSystem.addDung(e.x,e.y,12+e.traits.mass*4,e.biome);t&&this.events.push({type:`dung`,x:t.x,y:t.y})}a.energy-=c,a.energy<8?a.energy=0:a.radius=Math.max(1.8,a.radius*Math.sqrt(a.energy/Math.max(1,s))),this.events.push({type:`eat`,x:a.x,y:a.y,diet:e.genome.diet,hueShift:e.genome.hueShift}),e.traits.activeFeatures.includes(`pheromone_trails`)&&e.pheromoneTimer<=0&&this.pheromones.length<sd&&(e.pheromoneTimer=2.6,this.pheromones.push({x:e.x,y:e.y,speciesId:e.speciesId,age:0,maxAge:14,hue:e.genome.hueShift}))}}if((e.bodyPlan===`insect`||e.bodyPlan===`land_vertebrate`&&e.genome.diet<.65)&&e.energy<e.traits.maxEnergy*.9&&!this.worldMap.isWaterBiome(e.biome)){let t=this.floraSystem.consumeFreshDung(e.x,e.y,e.traits.radius+7,this.worldMap);t>0&&(e.energy=Math.min(e.traits.maxEnergy,e.energy+t),this.events.push({type:`eat`,x:e.x,y:e.y,diet:e.genome.diet,hueShift:e.genome.hueShift}))}if(e.genome.diet>=.25&&e.attackCooldown<=0&&e.energy<e.traits.reproductionThreshold*.92){let t=this.reproductionSystem.tryRaidEgg(e,this.creatures);t&&(e.energy=Math.min(e.traits.maxEnergy,e.energy+28),e.attackCooldown=1.6,e.digestionMeter+=16,this.events.push({type:`eat`,x:t.x,y:t.y,diet:e.genome.diet,hueShift:e.genome.hueShift}))}if(e.stunTimer<=0&&e.traits.activeFeatures.includes(`predation_jaws`)&&e.attackCooldown<=0&&e.energy<e.traits.reproductionThreshold*.96){let t=e.traits.radius+38,n=this.creatureGrid.queryRadius(e.x,e.y,t,this.nearbyCreaturesScratch);for(let t=0;t<n.length;t++){let r=n[t];if(!this.canHuntPrey(e,r))continue;let i=r.x-e.x,a=r.y-e.y,o=e.traits.radius+r.traits.radius+2.5,s=r.isPlayerControlled?o+14:o;if(i*i+a*a<=s*s){if(r.isPlayerControlled){if(r.evadeTimer>0){e.attackWindupTimer=0,e.attackCooldown=3.2,e.stunTimer=Math.max(e.stunTimer,2.4);let t=Math.max(1,Math.hypot(i,a));e.vx=-i/t*Math.max(55,e.traits.maxSpeed*.8),e.vy=-a/t*Math.max(55,e.traits.maxSpeed*.8),e.hurtFlash=.4,this.events.push({type:`ability_fx`,x:r.x,y:r.y,z:r.z+2.5,label:`Konter!`,color:`#38bdf8`}),this.playerController.pushNotice(`🛡️ Angriff ausgewichen — Räuber 2.4s betäubt!`,`#38bdf8`);break}if(e.attackWindupTimer<=0){e.attackWindupTimer=.72,this.events.push({type:`ability_fx`,x:e.x,y:e.y,z:e.z+2.5,label:`⚡!`,color:`#facc15`});break}if(e.attackWindupTimer>.2)break;if(e.attackWindupTimer=0,i*i+a*a>(o+7)*(o+7)){e.attackCooldown=1.6;break}}r.traits.venomFactor>.2&&(e.energy-=32*r.traits.venomFactor*e.traits.venomResistance,e.hurtFlash=.35,r.traits.venomFactor>.25&&Kl(e,r.x,r.y,r.speciesId)),r.traits.hornCounterFactor>.2&&r.traits.radius>=e.traits.radius*.62&&(e.energy-=28*r.traits.hornCounterFactor,e.hurtFlash=.35);let t=e.traits.hasToolBaiting?r.traits.defenseFactor*.65:r.traits.defenseFactor;if(r.isPlayerControlled||t>.2&&r.traits.radius>e.traits.radius*.58){let n=(46+e.traits.mass*26)*(1-t),o=r.isPlayerControlled?Math.min(n,r.traits.maxEnergy*.36):n;if(r.energy-=o,r.isHibernating=!1,r.hurtFlash=r.isPlayerControlled?.48:.35,e.energy=Math.min(e.traits.maxEnergy,e.energy+o*.52),e.attackCooldown=3.2,r.energy<=0)r.alive=!1,this.totalDeaths++,e.hydration=Math.min(1,e.hydration+.18),this.recordAmbushIfNearWater(e,r),this.events.push({type:`predation`,x:r.x,y:r.y,attackerDiet:e.genome.diet,attackerHueShift:e.genome.hueShift,preyDiet:r.genome.diet,preyHueShift:r.genome.hueShift,radius:r.traits.radius});else{Kl(r,e.x,e.y,e.speciesId);let t=Math.max(1,Math.hypot(i,a));r.vx=i/t*Math.max(r.traits.maxSpeed,48),r.vy=a/t*Math.max(r.traits.maxSpeed,48),r.heading=Math.atan2(a,i),r.isPlayerControlled&&this.playerController.pushNotice(`⚠️ Gebissen (-${Math.round(o)}E)! [K] Kontern oder [Shift] Flucht!`,`#fb7185`)}break}r.alive=!1,this.totalDeaths++,e.hydration=Math.min(1,e.hydration+.18),this.recordAmbushIfNearWater(e,r);let n=(54+r.traits.mass*54+Math.max(0,r.energy)*.45)*(.45+e.genome.diet*.8);if(e.energy=Math.min(e.traits.maxEnergy,e.energy+n),e.digestionMeter+=28,e.digestionMeter>=42&&!this.worldMap.isWaterBiome(e.biome)){e.digestionMeter-=42;let t=this.floraSystem.addDung(e.x,e.y,14+e.traits.mass*4,e.biome);t&&this.events.push({type:`dung`,x:t.x,y:t.y})}e.attackCooldown=3.2,this.events.push({type:`predation`,x:r.x,y:r.y,attackerDiet:e.genome.diet,attackerHueShift:e.genome.hueShift,preyDiet:r.genome.diet,preyHueShift:r.genome.hueShift,radius:r.traits.radius});break}}}}findSafeHabitatSpawn(e,t,n,r,i,a,o){let s=Math.min(this.width-n,Math.max(n,e)),c=Math.min(this.height-n,Math.max(n,t)),l=r===`microbe`||r===`fish`,u=!i&&r!==`flier`;if(l){for(let e=0;e<5&&!this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(s,c));e++){let e=this.worldMap.getGradientAt(s,c),t=Math.hypot(e.gx,e.gy);if(t<=4e-4)break;s=Math.min(this.width-n,Math.max(n,s-e.gx/t*10)),c=Math.min(this.height-n,Math.max(n,c-e.gy/t*10))}if(!this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(s,c))){if(this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(a,o)))s=a,c=o;else{let e=this.worldMap.findRandomPointInBiomes(ud,40);s=e.x,c=e.y}}}else if(u){for(let e=0;e<5&&this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(s,c));e++){let e=this.worldMap.getGradientAt(s,c),t=Math.hypot(e.gx,e.gy);if(t<=4e-4)break;s=Math.min(this.width-n,Math.max(n,s+e.gx/t*10)),c=Math.min(this.height-n,Math.max(n,c+e.gy/t*10))}if(this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(s,c))){if(!this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(a,o)))s=a,c=o;else{let e=this.worldMap.findRandomPointInBiomes(fd,40);s=e.x,c=e.y}}}return{x:s,y:c}}reproduceCreature(e,t){let n=e.energy*.43;e.energy*=.49,e.offspringCount++,e.reproductionCooldown=e.bodyPlan===`insect`?3.2:4.2;let r=this.eventController.getModifiers(),i=Math.min(.75,this.config.mutationRate*r.mutationBoost),a=t??Cu(e.genome,i,e.age),o=bu(a),s=e.generation+1;s>this.maxGeneration&&(this.maxGeneration=s),this.totalBirths++;let{species:c,isNewSpecies:l}=this.speciesTracker.resolveSpecies(e.speciesId,a,s,this.simTime),u=e.heading+Math.PI+Q(-.55,.55),d=e.traits.radius+o.radius+3,f=o.radius+5,p=e.x+Math.cos(u)*d,m=e.y+Math.sin(u)*d,h=this.findSafeHabitatSpawn(p,m,f,o.bodyPlan,o.canSwim,e.x,e.y),g=h.x,_=h.y,v=!o.canSwim&&o.bodyPlan!==`flier`,y=this.worldMap.getBiomeAt(g,_),b=v&&this.worldMap.isWaterBiome(y)?`drowning`:`wandering`;if(l){this.events.push({type:`speciation`,speciesName:c.name,x:g,y:_});let e=this.seasonController.state;this.chronicle.add(this.simTime,e.year,e.id,`evolution`,`Neue Art „${c.name}“ entstanden!`,8)}this.events.push({type:`birth`,x:g,y:_,diet:a.diet,hueShift:a.hueShift,radius:o.radius});let x=o.bodyPlan===`microbe`?-2.5:o.bodyPlan===`fish`?-4:o.bodyPlan===`flier`?15:0,S={id:this.nextCreatureId++,parentId:e.id,speciesId:c.id,generation:s,sex:Math.random()<.5?`F`:`M`,maturity:.62,x:g,y:_,z:x,vz:0,vx:Math.cos(u)*o.maxSpeed*.45,vy:Math.sin(u)*o.maxSpeed*.45,heading:u,swimPhase:Q(0,Math.PI*2),genome:a,traits:o,bodyPlan:o.bodyPlan,biome:y,patternStyle:c.patternStyle,speciesStyle:{...c.visual},brain:Ul(o,e.brain),energy:n,age:0,offspringCount:0,reproductionCooldown:o.bodyPlan===`insect`?3.2:4.2,attackCooldown:.4,hurtFlash:0,isHibernating:!1,isHiding:!1,climbingTreeId:null,shelteredInId:null,carriedItem:null,isPlayerControlled:!1,sprintTimer:0,sprintCooldown:0,inkCooldown:0,drownTimer:0,pheromoneTimer:0,courtshipTimer:0,courtshipPartnerId:null,matingWaitTimer:0,pregnantGenome:null,pregnantPartnerSpeciesId:null,nestId:null,digestionMeter:0,hydration:1,biomeFitness:1,behavior:b,targetX:null,targetY:null,targetKind:null,evolutionStage:Ou(o.bodyPlan,a),stunTimer:0,evadeTimer:0,attackWindupTimer:0,alive:!0};return S.biomeFitness=this.computeBiomeFitness(S,y),this.recordUnlockedFeatures(S),S}killCreature(e){if(e.alive=!1,e.isPlayerControlled=!1,e.climbingTreeId=null,e.shelteredInId=null,e.isHiding=!1,e.carriedItem&&e.carriedItem.kind!==`stick`&&e.carriedItem.kind!==`stone`&&this.foods.length<od&&this.foods.push({id:this.nextFoodId++,x:e.x,y:e.y,vx:0,vy:0,energy:e.carriedItem.energy,maxEnergy:e.carriedItem.energy,radius:2.8,age:0,pulseOffset:Q(0,Math.PI*2),userScattered:!1,kind:e.carriedItem.kind,biome:e.biome}),e.carriedItem=null,this.totalDeaths++,this.events.push({type:`death`,x:e.x,y:e.y,diet:e.genome.diet,hueShift:e.genome.hueShift,radius:e.traits.radius}),this.foods.length<od){let t=this.worldMap.getBiomeAt(e.x,e.y),n=e.traits.radius>=6.5,r=n?Math.min(240,58+e.traits.mass*55):22+e.traits.mass*16,i=n?Math.min(6.8,Math.max(3.4,3+e.traits.radius*.24)):2.1,a=n?`carrion`:`detritus`;n&&this.carrionSpawnedTotal++,this.foods.push({id:this.nextFoodId++,x:e.x,y:e.y,vx:n?0:Q(-2,2),vy:n?0:Q(-2,2),energy:r,maxEnergy:r,radius:i,age:0,pulseOffset:Q(0,Math.PI*2),userScattered:!1,kind:a,biome:t})}}sweepDeadEntities(){let e=0;for(let t=0;t<this.creatures.length;t++){let n=this.creatures[t];n.alive?this.creatures[e++]=n:this.creatureById.delete(n.id)}this.creatures.length=e;let t=0;for(let e=0;e<this.foods.length;e++){let n=this.foods[e];n.energy>0&&(this.foods[t++]=n)}this.foods.length=t}checkAutoRepopulation(e){if(!this.config.autoRepopulate){this.preyFreeTimer=0;return}if(this.creatures.length===0){this.seedPrimordialLife(24),this.repopulationCount++,this.lastRepopulationTime=this.simTime,this.preyFreeTimer=0,this.events.push({type:`repopulate`,count:24});return}let t=0;for(let e=0;e<this.creatures.length;e++)Eu(this.creatures[e].genome.diet)!==`predator`&&t++;t===0?(this.preyFreeTimer+=e,this.preyFreeTimer>=8&&(this.seedPrimordialLife(14),this.repopulationCount++,this.lastRepopulationTime=this.simTime,this.preyFreeTimer=0,this.events.push({type:`repopulate`,count:14}))):this.preyFreeTimer=0}recomputeCladeCounts(){let e=this.cladeCountsCache;e.microbe=0,e.fish=0,e.amphibian=0,e.insect=0,e.land_vertebrate=0,e.flier=0;for(let t=0;t<this.creatures.length;t++)e[this.creatures[t].bodyPlan]++}recordTelemetryPoint(){let e=0,t=0,n=0,r=0,i=0,a=0,o=0,s=this.creatures.length;for(let c=0;c<s;c++){let s=this.creatures[c],l=Eu(s.genome.diet);l===`herbivore`?e++:l===`omnivore`?t++:n++,r+=s.traits.maxSpeed,i+=s.traits.radius,a+=s.genome.complexity,o+=s.traits.intelligenceScore}let c=this.speciesTracker.getActiveSpecies().length;this.telemetryHistory.push({simTime:this.simTime,population:s,herbivores:e,omnivores:t,predators:n,avgSpeed:s>0?r/s:0,avgSize:s>0?i/s:0,maxGeneration:this.maxGeneration,speciesCount:c,avgComplexity:s>0?a/s:0,avgIntelligence:s>0?o/s:0}),this.telemetryHistory.length>id&&this.telemetryHistory.shift(),this.telemetryVersion++}updateAiAltitude(e,t){let n=e.bodyPlan,r=this.worldMap.isWaterBiome(e.biome);if(e.climbingTreeId!==null){let n=this.floraSystem.plants.find(t=>t.id===e.climbingTreeId&&t.kind===`tree`);if(n){e.z+=(Qc(n)-e.z)*Math.min(1,t*6),e.vz=0;return}e.climbingTreeId=null}if(n===`flier`){let n=e.behavior===`drinking`||e.behavior===`nesting`||e.isHibernating?1.4:15+Math.sin(this.simTime*1.1+e.id*.7)*5;e.z+=(n-e.z)*Math.min(1,t*2.5),e.vz=0}else if(n===`microbe`){let n=r?-2.2-e.id%5*.65:0;e.z+=(n-e.z)*Math.min(1,t*3),e.vz=0}else if(n===`fish`){let n=r?-3.4-e.id%6*.9:0;e.z+=(n-e.z)*Math.min(1,t*3),e.vz=0}else n===`amphibian`&&r?(e.z+=(-1.2-e.z)*Math.min(1,t*3),e.vz=0):(e.z+=(0-e.z)*Math.min(1,t*6),e.vz=0)}emitAbilityFx(e,t,n,r,i){this.events.push({type:`ability_fx`,x:e,y:t,z:n,label:r,color:i})}triggerInkBurst(e){this.inkClouds.length<cd&&this.inkClouds.push({x:e.x,y:e.y,radius:44,age:0,maxAge:5.5})}clampAndMovePlayer(e,t,n,r,i){let a=e.bodyPlan,o=this.getTerrainSpeedFactor(e,e.biome),s=e.sprintTimer>0?1.45:1,c=e.traits.maxSpeed*r*o*s;if(r>.05&&(t!==0||n!==0)){let r=Math.atan2(n,t),a=md(r,e.heading),o=e.traits.turnRate*1.35*i;e.heading=Math.abs(a)<=o?r:e.heading+Math.sign(a)*o}let l=Math.cos(e.heading)*c,u=Math.sin(e.heading)*c,d=Math.min(1,i*10);e.vx+=(l-e.vx)*d,e.vy+=(u-e.vy)*d;let f=e.x+e.vx*i,p=e.y+e.vy*i,m=this.worldMap.getBiomeAt(f,p),h=this.worldMap.isWaterBiome(m);(a===`microbe`||a===`fish`)&&!h?(e.vx*=.2,e.vy*=.2):(a===`insect`||a===`land_vertebrate`)&&h&&e.z<=2?(e.vx*=.25,e.vy*=.25):(e.x=f,e.y=p);let g=Math.max(18,e.traits.radius+6);e.x=Math.min(this.width-g,Math.max(g,e.x)),e.y=Math.min(this.height-g,Math.max(g,e.y)),e.biome=this.worldMap.getBiomeAt(e.x,e.y)}getFoodDietFeedback(e,t){let n=e.traits.radius*(.62+.38*e.maturity),r=e.bodyPlan,i=this.worldMap.isWaterBiome(t.biome);return r===`flier`&&(i||this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(t.x,t.y)))?{ok:!1,reason:`Vögel können keine Nahrung direkt aus dem Meer fressen.`}:r===`microbe`?i&&(t.kind===`plankton`||t.kind===`detritus`)?{ok:!0}:{ok:!1,reason:`Einzeller nehmen nur Plankton oder feine Organik-Reste im Wasser auf.`}:t.kind===`plankton`?i?n<=6.4||e.traits.activeFeatures.includes(`filter_feeding`)?{ok:!0}:{ok:!1,reason:`Plankton ist zu winzig für deine Körpergröße — suche Seetang, Aas oder Beute!`}:{ok:!1,reason:`Plankton lebt nur im Wasser.`}:t.kind===`kelp`?i?r===`fish`||r===`amphibian`?{ok:!0}:{ok:!1,reason:`Seetang eignet sich für Fische und Amphibien.`}:{ok:!1,reason:`Seetang wächst nur im Wasser.`}:t.kind===`detritus`?n<=9.2?{ok:!0}:{ok:!1,reason:`Organik-Reste sind für große Tiere zu klein — suche größere Nahrung!`}:i?{ok:!1,reason:`Diese Nahrung treibt im Wasser — Landtiere benötigen Landnahrung.`}:t.kind===`nectar`?n<=8.4?{ok:!0}:{ok:!1,reason:`Blütennektar ist zu winzig für große Tiere — suche Baumfrüchte oder Laub!`}:t.kind===`berries`?n<=11.8?{ok:!0}:{ok:!1,reason:`Kleine Beeren reichen für Riesen nicht aus — suche Baumfrüchte oder Baumlaub!`}:t.kind===`flora`?n<3?{ok:!1,reason:`Gräser sind zu zäh für Mikroorganismen.`}:n<=13.8?{ok:!0}:{ok:!1,reason:`Sehr große Pflanzenfresser bevorzugen Baumfrüchte und Baumkronen-Laub!`}:t.kind===`fruit`?n>=7||r===`flier`||Rl(e).canUseTools?{ok:!0}:{ok:!1,reason:`Baumfrüchte sind zu hart/groß für kleine Tiere — suche Beeren, Nektar oder Gräser!`}:t.kind===`canopy_leaves`?n>=10.2||r===`flier`||e.climbingTreeId!==null?{ok:!0}:{ok:!1,reason:`Hohes Baumkronen-Laub ist nur für große Tiere, Kletterer oder Flugtiere erreichbar!`}:t.kind===`carrion`?n>=4.2&&e.genome.diet>=.28?{ok:!0}:{ok:!1,reason:`Aas eignet sich nur für Fleisch- und Allesfresser ab mittlerer Größe.`}:{ok:!1,reason:`Nahrung nicht geeignet.`}}playerEatNearby(e){if(e.climbingTreeId!==null){let t=this.floraSystem.plants.find(t=>t.id===e.climbingTreeId&&t.kind===`tree`);if(t&&t.growth>=.35&&e.genome.diet<.85){let t=32*Math.max(.24,(1-e.genome.diet)**.72);return e.energy=Math.min(e.traits.maxEnergy,e.energy+t),e.hydration=Math.min(1,e.hydration+.06),this.events.push({type:`eat`,x:e.x,y:e.y,diet:e.genome.diet,hueShift:e.genome.hueShift}),{ok:!0,energyGain:t,message:`Baumfrucht & Laub in der Krone gepflückt (+${Math.round(t)}E)!`}}}let t=e.traits.radius+24,n=t*t,r=null,i=n,a=null;for(let o=0;o<this.foods.length;o++){let s=this.foods[o];if(s.energy<=0||Math.abs(s.x-e.x)>t||Math.abs(s.y-e.y)>t)continue;let c=(s.x-e.x)**2+(s.y-e.y)**2;if(c>n)continue;let l=this.getFoodDietFeedback(e,s);l.ok?c<i&&(i=c,r=s):!a&&l.reason&&(a=l.reason)}if(!r)return{ok:!1,message:a??`Keine passende Nahrung in Reichweite.`};let o=r.kind===`carrion`?Math.max(.68,.48+e.genome.diet*.65):Math.max(.22,(1-e.genome.diet)**.72),s=Math.min(r.energy,56+e.traits.mass*28),c=s*o;return e.energy=Math.min(e.traits.maxEnergy,e.energy+c),(r.kind===`berries`||r.kind===`fruit`)&&(e.hydration=Math.min(1,e.hydration+.06)),r.energy-=s,r.energy<6&&(r.energy=0),this.events.push({type:`eat`,x:r.x,y:r.y,diet:e.genome.diet,hueShift:e.genome.hueShift}),Gl(e,r.x,r.y,1,`food`),{ok:!0,energyGain:c,message:`${Ll(r.kind)} gefressen (+${Math.round(c)}E)!`}}playerPickupOrDrop(e,t){if(e.carriedItem){let n=Math.min(this.width-14,Math.max(14,e.x+Math.cos(e.heading)*(e.traits.radius+7))),r=Math.min(this.height-14,Math.max(14,e.y+Math.sin(e.heading)*(e.traits.radius+7))),i=Ll(e.carriedItem.kind);if(e.carriedItem.kind!==`stick`&&e.carriedItem.kind!==`stone`){let t=this.worldMap.getBiomeAt(n,r);this.foods.push({id:this.nextFoodId++,x:n,y:r,vx:0,vy:0,energy:e.carriedItem.energy,maxEnergy:e.carriedItem.energy,radius:3.1,age:0,pulseOffset:Q(0,Math.PI*2),userScattered:!0,kind:e.carriedItem.kind,biome:t})}return e.carriedItem=null,{ok:!0,pickedUp:!1,message:`${i} mit ${t.label} abgelegt.`}}let n=e.traits.radius+24,r=n*n,i=null,a=r;for(let t=0;t<this.foods.length;t++){let r=this.foods[t];if(r.energy<=4||Math.abs(r.x-e.x)>n||Math.abs(r.y-e.y)>n||e.bodyPlan===`flier`&&(r.kind===`plankton`||r.kind===`kelp`||this.worldMap.isWaterBiome(r.biome)||this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(r.x,r.y))))continue;let o=(r.x-e.x)**2+(r.y-e.y)**2;o<=a&&(a=o,i=r)}if(!i)return{ok:!1,message:`Kein passendes Objekt zum Aufheben in Reichweite.`};let o=t.canCarryHeavy?140:48,s=Math.min(i.energy,o);return i.energy-=s,i.energy<6&&(i.energy=0),e.carriedItem={kind:i.kind,energy:s},{ok:!0,pickedUp:!0,message:`${Ll(i.kind)} mit ${t.label} aufgehoben!`}}playerDodgeOrCounter(e,t){e.isHiding=!1,e.evadeTimer=.9;let n=e.traits.radius+125,r=this.creatureGrid.queryRadius(e.x,e.y,n,this.nearbyCreaturesScratch),i=null,a=1/0;for(let t=0;t<r.length;t++){let n=r[t];if(!n.alive||n.id===e.id||n.speciesId===e.speciesId)continue;let o=(n.x-e.x)**2+(n.y-e.y)**2;(n.attackWindupTimer>0||this.canHuntPrey(n,e,!1))&&o<a&&(a=o,i=n)}let o=-t-Math.PI*.5;i?o=Math.atan2(e.y-i.y,e.x-i.x):Math.hypot(e.vx,e.vy)>4&&(o=Math.atan2(e.vy,e.vx));let s=Math.max(72,e.traits.maxSpeed*1.18);e.vx=Math.cos(o)*s,e.vy=Math.sin(o)*s,e.heading=o,e.z<=.5&&e.bodyPlan!==`microbe`&&e.bodyPlan!==`fish`&&e.climbingTreeId===null&&(e.vz=Math.max(e.vz,16),e.z=Math.max(e.z,1.2));let c=0;for(let t=0;t<r.length;t++){let n=r[t];if(!n.alive||n.id===e.id||n.speciesId===e.speciesId)continue;let i=Math.hypot(n.x-e.x,n.y-e.y);if(i<=e.traits.radius+n.traits.radius+52&&(n.attackWindupTimer>0||this.canHuntPrey(n,e,!1))){n.attackWindupTimer=0,n.attackCooldown=Math.max(n.attackCooldown,3.2),n.stunTimer=Math.max(n.stunTimer,2.4);let t=i>.5?(n.x-e.x)/i:-Math.cos(o),r=i>.5?(n.y-e.y)/i:-Math.sin(o);n.vx=t*Math.max(55,n.traits.maxSpeed*.8),n.vy=r*Math.max(55,n.traits.maxSpeed*.8),n.hurtFlash=.4;let a=Rl(e),s=(e.traits.hornCounterFactor>.2||e.traits.venomFactor>.2||a.canUseTools?16:8)+e.traits.defenseFactor*12;n.energy=Math.max(4,n.energy-s),Kl(n,e.x,e.y,e.speciesId),c++}}return c>0?(e.energy=Math.min(e.traits.maxEnergy,e.energy+8),this.events.push({type:`ability_fx`,x:e.x,y:e.y,z:e.z+2.5,label:`Konter!`,color:`#38bdf8`}),{ok:!0,message:`🛡️ Perfekt ausgewichen & ${c} Räuber 2.4s betäubt!`,color:`#38bdf8`}):(this.events.push({type:`ability_fx`,x:e.x,y:e.y,z:e.z+2,label:`Ausweichen!`,color:`#38bdf8`}),{ok:!0,message:`🛡️ Ausweich-Rolle aktiv — Schutzschild vor Angriffen!`,color:`#38bdf8`})}handOffToOffspring(e,t,n){let r=ku(e),i=Ou(t.bodyPlan,t.genome);t.evolutionStage=Math.max(r,i),t.energy=Math.max(t.energy,t.traits.maxEnergy*.9),t.hydration=1,t.maturity=Math.max(.74,t.maturity),e.isPlayerControlled=!1,e.isHiding=!1,this.playerController.possess(this,t.id);let a=n===`Zellteilung`?`🧬 Zellteilung`:n===`Schlupf`?`🐣 Geschlüpft`:`🐾 Nachwuchs`;this.playerController.pushNotice(`${a}! Du spielst jetzt direkt dein Kind (Gen ${t.generation})`,`#2dd4bf`)}playerBiteNearby(e){let t=e.traits.radius+28,n=t*t,r=e.isHiding||e.sprintTimer>0||e.z>4&&e.climbingTreeId===null,i=null,a=n,o=null;for(let r=0;r<this.creatures.length;r++){let s=this.creatures[r];if(!s.alive||s.id===e.id||s.speciesId===e.speciesId||Math.abs(s.x-e.x)>t||Math.abs(s.y-e.y)>t)continue;let c=(s.x-e.x)**2+(s.y-e.y)**2;c>n||(this.canHuntPrey(e,s,!0)?c<a&&(a=c,i=s):o||=s)}if(e.vx+=Math.cos(e.heading)*(r?58:42),e.vy+=Math.sin(e.heading)*(r?58:42),e.attackCooldown=1.3,e.isHiding=!1,!i)return o?{ok:!0,hit:!1,message:`Ziel zu groß oder nicht jagbar! Greife grün/gold markierte 🎯 Beute an.`}:{ok:!0,hit:!1,message:`Schnappstoß ins Leere — nähere dich markierter 🎯 Beute.`};let s=(48+e.traits.mass*26)*(1-i.traits.defenseFactor*(e.traits.hasToolBaiting?.65:1))*(r?1.75:1);if(i.energy-=s,i.hurtFlash=.45,i.isHibernating=!1,i.stunTimer=Math.max(i.stunTimer,r?1.6:.45),e.energy=Math.min(e.traits.maxEnergy,e.energy+s*.56),i.energy<=0)return this.killCreature(i),e.hydration=Math.min(1,e.hydration+.24),this.recordAmbushIfNearWater(e,i),this.foods.length<od&&(this.carrionSpawnedTotal++,this.foods.push({id:this.nextFoodId++,x:i.x+Q(-5,5),y:i.y+Q(-5,5),vx:0,vy:0,energy:28+i.traits.mass*18,maxEnergy:28+i.traits.mass*18,radius:4.2,age:0,pulseOffset:Q(0,Math.PI*2),userScattered:!1,kind:`carrion`,biome:i.biome})),this.events.push({type:`predation`,x:i.x,y:i.y,attackerDiet:e.genome.diet,attackerHueShift:e.genome.hueShift,preyDiet:i.genome.diet,preyHueShift:i.genome.hueShift,radius:i.traits.radius}),{ok:!0,hit:!0,killed:!0,message:r?`💥 Hinterhalt-Schlag! Beute erlegt & Aas hinterlassen!`:`Beute erfolgreich erlegt & Aas gewonnen!`};let c=i.x-e.x,l=i.y-e.y,u=Math.max(1,Math.hypot(c,l));return i.vx=c/u*i.traits.maxSpeed*.95,i.vy=l/u*i.traits.maxSpeed*.95,i.heading=Math.atan2(l,c),Kl(i,e.x,e.y,e.speciesId),{ok:!0,hit:!0,killed:!1,message:`${r?`💥 Hinterhalt`:`Treffer`} (-${Math.round(s)}E · Beute ${Math.round(i.energy)}E)!`}}playerMateOrDivide(e){if(e.bodyPlan===`microbe`){if(e.energy<e.traits.reproductionThreshold*.72)return{ok:!1,message:`Noch zu wenig Energie für Zellteilung.`};if(this.creatures.length>=this.config.maxCreatures)return{ok:!1,message:`Maximale Population erreicht.`};let t=this.reproduceCreature(e);return this.creatures.push(t),this.creatureById.set(t.id,t),e.isPlayerControlled&&this.handOffToOffspring(e,t,`Zellteilung`),{ok:!0,message:`🧬 Zellteilung — du steuerst jetzt Kind (Gen ${t.generation})!`}}let t=this.creatureGrid.queryRadius(e.x,e.y,78,this.nearbyCreaturesScratch),n=null,r=-1/0;for(let i=0;i<t.length;i++){let a=t[i];if(a.alive&&a.id!==e.id&&a.bodyPlan===e.bodyPlan&&(a.speciesId===e.speciesId||Du(e.genome,a.genome)<.48)){let t=a.speciesId===e.speciesId?10:1;t>r&&(r=t,n=a)}}if(!n)return{ok:!1,message:`Kein passender Paarungspartner in der Nähe (78px).`};let i=Math.min(.75,this.config.mutationRate),a=Tu(e.genome,n.genome,i,(e.age+n.age)*.5);if(e.courtshipTimer=1.6,n.courtshipTimer=1.6,this.reproductionSystem.courtshipsTotal++,this.events.push({type:`courtship`,x:(e.x+n.x)*.5,y:(e.y+n.y)*.5,hue:e.genome.hueShift}),e.traits.canBuildNest&&!(e.bodyPlan===`land_vertebrate`&&e.genome.metabolismType>=.64))return e.pregnantGenome=a,e.pregnantPartnerSpeciesId=n.speciesId,{ok:!0,message:`Paarung erfolgreich — Nestbau [N] legt Ei, beim Schlupf spielst du dein Kind!`};if(this.creatures.length<this.config.maxCreatures){let t=this.reproduceCreature(e,a);return this.creatures.push(t),this.creatureById.set(t.id,t),e.isPlayerControlled&&this.handOffToOffspring(e,t,`Geburt`),{ok:!0,message:`🐾 Paarung geglückt — du spielst jetzt dein Kind (Gen ${t.generation})!`}}return{ok:!0,message:`Balz & Paarung erfolgreich!`}}playerBuildNest(e){let{nest:t,isNew:n}=this.reproductionSystem.findOrCreateNest(e,this.worldMap,this.floraSystem);e.climbingTreeId!==null&&(t.style=`canopy`,t.plantId=e.climbingTreeId),n&&this.events.push({type:`nest_built`,x:t.x,y:t.y,style:t.style});let r=e.pregnantGenome??Cu(e.genome,this.config.mutationRate,e.age),i=this.reproductionSystem.layEggClutch(e,t,r,this.config.mutationRate);return e.pregnantGenome=null,i>0?(e.offspringCount+=i,this.events.push({type:`egg_laid`,x:t.x,y:t.y,count:i}),{ok:!0,message:`Nest errichtet und ${i} Ei(er) hineingelegt!`}):{ok:!0,message:n?`Neues Nest gebaut!`:`Nest instand gesetzt!`}}playerDrinkNearby(e){let t=this.worldMap.findNearestWateringHole(e.x,e.y),n=this.worldObjects.findNearest(e.x,e.y,44,[`mineral_spring`]),r=this.worldMap.isWaterBiome(e.biome)||e.biome===`beach`||e.biome===`swamp`;return(!t||t.dist>t.hole.shoreRadius+20)&&!r&&!n?{ok:!1,message:`Keine Wasserstelle, Mineralquelle oder See in Trinkreichweite.`}:(e.hydration=1,this.drinksTotal++,t&&Gl(e,t.hole.x,t.hole.y,1.2,`water`),this.events.push({type:`drink`,x:e.x,y:e.y}),{ok:!0,message:`Wasser getrunken (Hydration 100%)!`})}canPlayerInteractWorld(e){if(e.carriedItem?.kind===`stone`||this.worldObjects.findNearest(e.x,e.y,50))return{ok:!0};let t=this.floraSystem.findNearestPlant(e.x,e.y,[`tree`],42,!1);return t&&t.growth>=.4||this.reproductionSystem.nests.find(t=>Math.hypot(t.x-e.x,t.y-e.y)<=44)&&e.carriedItem?{ok:!0}:{ok:!1,reason:`Kein interaktives Welt-Objekt in Reichweite (Höhle, Strauch, Quelle, Baum).`}}playerInteractWorld(e){let t=Rl(e);if(e.carriedItem?.kind===`stone`&&t.canUseTools){let t=0;for(let n=0;n<this.creatures.length;n++){let r=this.creatures[n];r.alive&&r.id!==e.id&&r.speciesId!==e.speciesId&&Math.hypot(r.x-e.x,r.y-e.y)<=95&&this.canHuntPrey(r,e,!1)&&(r.energy-=24,r.hurtFlash=.45,r.behavior=`fleeing`,Kl(r,e.x,e.y,e.speciesId),t++)}if(t>0)return e.carriedItem=null,this.emitAbilityFx(e.x,e.y,e.z+3,`Steinwurf!`,`#facc15`),{ok:!0,message:`Werkzeug-Stein geworfen — ${t} Jäger vertrieben!`}}if(e.carriedItem){let t=this.reproductionSystem.nests.find(t=>Math.hypot(t.x-e.x,t.y-e.y)<=46);if(t){t.integrity=Math.min(1,t.integrity+.35);let n=Ll(e.carriedItem.kind);return e.carriedItem=null,this.emitAbilityFx(t.x,t.y,4,`Nest +Vorrat`,`#86efac`),{ok:!0,message:`${n} im Nest eingelagert — Gelege gestärkt!`}}}let n=this.worldObjects.findNearest(e.x,e.y,50);if(n){let r=n.obj;if(r.kind===`shelter_cave`)return e.shelteredInId===r.id?(e.shelteredInId=null,e.isHiding=!1,e.behavior=`wandering`,{ok:!0,message:`Schutzhöhle verlassen.`}):e.traits.radius>14.5?{ok:!1,message:`Du bist zu groß für diesen Höhleneingang!`}:(e.x=r.x,e.y=r.y,e.vx=0,e.vy=0,e.shelteredInId=r.id,e.isHiding=!0,e.behavior=`hiding`,this.emitAbilityFx(e.x,e.y,4,`Schutzhöhle!`,`#93c5fd`),{ok:!0,message:`In Schutzhöhle gekrochen — sicher vor größeren Jägern (-55% Verbrauch)!`});if(r.kind===`berry_grove`){if(r.charges<=0)return{ok:!1,message:`Beerenstrauch ist abgeerntet — wächst bald nach.`};r.charges--;for(let t=0;t<3&&this.foods.length<od;t++){let n=t/3*Math.PI*2+Math.random()*.8,i=Math.min(this.width-14,Math.max(14,r.x+Math.cos(n)*Q(10,20))),a=Math.min(this.height-14,Math.max(14,r.y+Math.sin(n)*Q(10,20))),o=t===0&&e.traits.radius>=7?`fruit`:`berries`;this.foods.push({id:this.nextFoodId++,x:i,y:a,vx:Math.cos(n)*14,vy:Math.sin(n)*14,energy:o===`fruit`?84:42,maxEnergy:o===`fruit`?84:42,radius:o===`fruit`?4.4:2.9,age:0,pulseOffset:Q(0,Math.PI*2),userScattered:!0,kind:o,biome:this.worldMap.getBiomeAt(i,a)})}return this.emitAbilityFx(r.x,r.y,6,`Beeren & Frucht!`,`#e879f9`),{ok:!0,message:`Beerenstrauch geschüttelt — Beeren & Früchte sind heruntergefallen!`}}if(r.kind===`fallen_log`){if(e.traits.radius<=9.2&&e.shelteredInId!==r.id&&e.carriedItem===null&&!e.isHiding)return e.x=r.x,e.y=r.y,e.shelteredInId=r.id,e.isHiding=!0,e.behavior=`hiding`,this.emitAbilityFx(r.x,r.y,4,`Versteck!`,`#a3e635`),{ok:!0,message:`Im hohlen Baumstamm versteckt (sicher vor großen Jägern)!`};if(e.shelteredInId===r.id&&(e.shelteredInId=null,e.isHiding=!1),r.charges>0){r.charges--;for(let e=0;e<2&&this.foods.length<od;e++){let t=Math.random()*Math.PI*2,n=Math.min(this.width-14,Math.max(14,r.x+Math.cos(t)*12)),i=Math.min(this.height-14,Math.max(14,r.y+Math.sin(t)*12)),a=e===0?`berries`:`detritus`;this.foods.push({id:this.nextFoodId++,x:n,y:i,vx:Math.cos(t)*10,vy:Math.sin(t)*10,energy:44,maxEnergy:44,radius:3,age:0,pulseOffset:Q(0,Math.PI*2),userScattered:!0,kind:a,biome:this.worldMap.getBiomeAt(n,i)})}return t.canCarry&&!e.carriedItem&&(e.carriedItem={kind:`stick`,energy:24}),this.emitAbilityFx(r.x,r.y,5,`Rinde geknackt!`,`#fbbf24`),{ok:!0,message:`Baumstamm durchstöbert — Nahrung und Nistmaterial gefunden!`}}return{ok:!0,message:`Baumstamm verlassen.`}}if(r.kind===`mineral_spring`){if(r.cooldownSec>0)return e.hydration=Math.min(1,e.hydration+.5),{ok:!0,message:`Mineralquelle erholt sich (${Math.ceil(r.cooldownSec)}s), Durst teilweise gestillt.`};r.cooldownSec=14,e.hydration=1;let t=e.traits.maxEnergy*.18;return e.energy=Math.min(e.traits.maxEnergy,e.energy+t),this.drinksTotal++,this.emitAbilityFx(e.x,e.y,e.z+3,`+${Math.round(t)}E & 100% H2O`,`#38bdf8`),{ok:!0,message:`Mineralquelle getrunken: Hydration 100% & +${Math.round(t)} Energie!`}}if(r.kind===`tool_stones`)return t.canUseTools?r.charges>0&&!e.carriedItem?(r.charges--,e.carriedItem={kind:`stone`,energy:35},e.energy=Math.min(e.traits.maxEnergy,e.energy+45),this.emitAbilityFx(r.x,r.y,5,`Steinwerkzeug!`,`#bae6fd`),{ok:!0,message:`Werkzeug-Stein aufgehoben & harte Samen geknackt (+45E)! Nutze [Q] gegen Jäger.`}):(e.energy=Math.min(e.traits.maxEnergy,e.energy+36),this.emitAbilityFx(r.x,r.y,5,`+36E`,`#bae6fd`),{ok:!0,message:`Mit Steinen Nahrung aufgeschlagen (+36E)!`}):{ok:!1,message:`Werkzeugsteine erfordern Greifhände (Stufe 5 / hohe Intelligenz).`}}let r=this.floraSystem.findNearestPlant(e.x,e.y,[`tree`],42,!1);if(r&&r.growth>=.4){for(let e=0;e<2&&this.foods.length<od;e++){let t=Math.random()*Math.PI*2,n=Math.min(this.width-14,Math.max(14,r.x+Math.cos(t)*Q(10,20))),i=Math.min(this.height-14,Math.max(14,r.y+Math.sin(t)*Q(10,20))),a=e===0?`fruit`:`canopy_leaves`;this.foods.push({id:this.nextFoodId++,x:n,y:i,vx:Math.cos(t)*12,vy:Math.sin(t)*12,energy:a===`fruit`?88:76,maxEnergy:a===`fruit`?88:76,radius:4.5,age:0,pulseOffset:Q(0,Math.PI*2),userScattered:!0,kind:a,biome:this.worldMap.getBiomeAt(n,i)})}return this.emitAbilityFx(r.x,r.y,12,`Baum geschüttelt!`,`#4ade80`),{ok:!0,message:`Baum geschüttelt — Baumfrüchte & Kronen-Laub fallen herab!`}}return{ok:!1,message:`Kein Welt-Objekt direkt in Reichweite.`}}getPlayerContextPrompt(e){let t=Rl(e);if(e.carriedItem?.kind===`stone`&&t.canUseTools)for(let t=0;t<this.creatures.length;t++){let n=this.creatures[t];if(n.alive&&n.id!==e.id&&Math.hypot(n.x-e.x,n.y-e.y)<=95&&this.canHuntPrey(n,e,!1))return{text:`[Q] Stein nach Jäger werfen!`,targetX:n.x,targetY:n.y}}let n=this.worldObjects.findNearest(e.x,e.y,50);if(n)return{text:el.getPromptHint(n.obj,e,t),targetX:n.obj.x,targetY:n.obj.y};let r=this.floraSystem.findNearestPlant(e.x,e.y,[`tree`],40,!1);return r&&r.growth>=.4?{text:`[Q] Baum schütteln (Früchte/Laub) · [C] Klettern`,targetX:r.x,targetY:r.y}:null}classifyCreatureRelationForPlayer(e,t){let n=Math.hypot(t.x-e.x,t.y-e.y),r=e.traits.radius+28,i=t.attackWindupTimer>0,a=t.energy<t.traits.maxEnergy*.52,o=e.traits.activeFeatures.includes(`predation_jaws`)||e.traits.activeFeatures.includes(`chitin_mandibles`)||e.traits.activeFeatures.includes(`venom_glands`)||e.genome.diet>=.34;return(t.traits.activeFeatures.includes(`predation_jaws`)||t.traits.activeFeatures.includes(`chitin_mandibles`)||t.traits.activeFeatures.includes(`venom_glands`)||t.genome.diet>=.34)&&(i||this.canHuntPrey(t,e,!1))?{relation:`predator`,inBiteRange:!1,distance:n,isTelegraphing:i,isWounded:a}:o&&this.canHuntPrey(e,t,!0)?{relation:`prey`,inBiteRange:n<=r,distance:n,isTelegraphing:!1,isWounded:a}:{relation:`neutral`,inBiteRange:!1,distance:n,isTelegraphing:i,isWounded:a}}getPlayerThreatAlert(e){if(e.evadeTimer>0)return{level:`evade`,text:`🛡️ Ausweich-Schutz aktiv — bereit zum Kontern!`,windupProgress:0,nearestDist:0};let t=null,n=1/0,r=null,i=1/0,a=Math.max(150,e.traits.visionPx*.85),o=this.creatureGrid.queryRadius(e.x,e.y,a,this.nearbyCreaturesScratch);for(let a=0;a<o.length;a++){let s=o[a];if(!s.alive||s.id===e.id||s.speciesId===e.speciesId)continue;let c=Math.hypot(s.x-e.x,s.y-e.y);s.attackWindupTimer>0&&c<i&&(i=c,r=s),this.canHuntPrey(s,e,!1)&&c<n&&(n=c,t=s)}if(r){let e=Math.max(0,Math.min(1,1-r.attackWindupTimer/.72));return{level:`danger`,text:`⚡ ANGRIFF (${this.speciesTracker.getSpecies(r.speciesId)?.name??`Räuber`}, ${Math.round(i)}m)! Jetzt [K] Ausweichen!`,windupProgress:e,nearestDist:i}}return t&&n<=135?{level:`warn`,text:`👁️ Jäger (${this.speciesTracker.getSpecies(t.speciesId)?.name??`Räuber`}) in ${Math.round(n)}m — [H] Tarnen / [K] Ausweichen`,windupProgress:0,nearestDist:n}:{level:`safe`,text:``,windupProgress:0,nearestDist:1/0}}findOrRegisterStageSpecies(e,t,n){return this.speciesTracker.getActiveSpecies().find(n=>n.bodyPlan===t&&Du(e,n.founderGenome)<.42)??this.speciesTracker.registerSpecies(e,null,n,this.simTime)}selectPlayHabitat(e){let t=this.playerController.getControlledCreature(this),n=t?ku(t):this.lastPlayStage;return this.selectPlayStageAndHabitat(n,e)}selectPlayStage(e,t){let n=this.playerController.getControlledCreature(this),r=t??(n?Au(n):this.lastPlayHabitat);return this.selectPlayStageAndHabitat(e,r)}selectPlayStageAndHabitat(e,t){this.lastPlayStage=e,this.lastPlayHabitat=t;let n=this.playerController.getControlledCreature(this);if(n===null||ku(n)!==e||Au(n)!==t){let n=this.creatures.find(n=>n.alive&&ku(n)===e&&Au(n)===t&&n.energy>=n.traits.maxEnergy*.48);if(n){let e=this.playerController.possess(this,n.id);return e&&this.ensurePlayStageEcology(e),e}}let r=ju(e,t),i=bu(r),a=t===`water`?i.bodyPlan===`microbe`?[`shallow_water`,`lake`]:[`shallow_water`,`deep_ocean`,`lake`]:t===`amphibian`?[`beach`,`swamp`,`shallow_water`]:[`valley`,`grassland`,`forest`,`savanna`],o=this.worldMap.findRandomPointInBiomes(a,120),s=this.findSafeHabitatSpawn(o.x,o.y,i.radius+8,i.bodyPlan,i.canSwim,o.x,o.y),c=this.findOrRegisterStageSpecies(r,i.bodyPlan,e);if(this.creatures.length>=this.config.maxCreatures){let e=this.creatures.find(e=>e.alive&&!e.isPlayerControlled);e&&this.killCreature(e)}let l=this.spawnCreatureAt(r,c,s.x,s.y,e,null,{maturity:1,energy:i.maxEnergy*.96,behavior:`wandering`,evolutionStage:e});if(!l)return null;t===`air`&&(l.z=l.bodyPlan===`flier`?18:10),this.speciesTracker.recountPopulations(this.creatures,this.simTime);let u=this.playerController.possess(this,l.id);return u&&this.ensurePlayStageEcology(u),u}ensurePlayStageEcology(e){let t=Au(e),n=ku(e),r=0,i=0,a=!1,o=!1;for(let t=0;t<this.foods.length;t++){let n=this.foods[t];n.energy>0&&Math.hypot(n.x-e.x,n.y-e.y)<=180&&r++}for(let t=0;t<this.creatures.length;t++){let n=this.creatures[t];if(!n.alive||n.id===e.id)continue;let r=Math.hypot(n.x-e.x,n.y-e.y);n.speciesId===e.speciesId&&n.bodyPlan===e.bodyPlan&&r<=72&&(a=!0),r<=230&&this.canHuntPrey(e,n,!0)&&i++,r<=260&&this.canHuntPrey(n,e,!1)&&(o=!0)}if(r<6){let n=t===`water`,r=e.traits.radius,i=n?r>6.5?`kelp`:`plankton`:t===`air`?r>=7?`fruit`:`nectar`:r>=10?`fruit`:`berries`;for(let t=0;t<5&&this.foods.length<od;t++){let r=t/5*Math.PI*2,a=Math.min(this.width-16,Math.max(16,e.x+Math.cos(r)*Q(32,88))),o=Math.min(this.height-16,Math.max(16,e.y+Math.sin(r)*Q(32,88))),s=this.worldMap.getBiomeAt(a,o);n===this.worldMap.isWaterBiome(s)&&this.foods.push({id:this.nextFoodId++,x:a,y:o,vx:0,vy:0,energy:i===`fruit`?86:42,maxEnergy:i===`fruit`?86:42,radius:i===`fruit`?4.5:2.8,age:0,pulseOffset:Q(0,Math.PI*2),userScattered:!1,kind:i,biome:s})}}if(!a&&e.bodyPlan!==`microbe`&&this.creatures.length<this.config.maxCreatures){let r=this.speciesTracker.getSpecies(e.speciesId);if(r){let i=Q(0,Math.PI*2),a=e.x+Math.cos(i)*Q(26,48),o=e.y+Math.sin(i)*Q(26,48),s=this.findSafeHabitatSpawn(a,o,e.traits.radius+5,e.bodyPlan,e.traits.canSwim,e.x,e.y),c=this.spawnCreatureAt(e.genome,r,s.x,s.y,e.generation,null,{maturity:1,energy:e.traits.maxEnergy*.85,behavior:`courting`,sex:e.sex===`F`?`M`:`F`,evolutionStage:n});c&&t===`air`&&(c.z=c.bodyPlan===`flier`?14:8)}}if(i<2&&e.traits.radius>=3.5){let n=t===`water`||t===`amphibian`&&this.worldMap.isWaterBiome(e.biome),r=e.bodyPlan===`land_vertebrate`&&e.traits.radius>=11,a=ju(n?2:r?3:1,n?`water`:`land`),o=n?Math.max(.04,Math.min(.42,(e.traits.radius*.7-4.4)/9.4)):r?Math.max(.04,Math.min(.42,(e.traits.radius*.72-6.6)/12.6)):Math.max(.04,Math.min(.42,(e.traits.radius*.7-3.2)/3.2)),s={...a,size:o,diet:.14,wings:0,armor:.05,horns:.04,intelligence:Math.min(.28,a.intelligence),hueShift:.36},c=bu(s),l=this.findOrRegisterStageSpecies(s,c.bodyPlan,1),u=l.id===e.speciesId?this.speciesTracker.registerSpecies(s,null,1,this.simTime):l;for(let t=0;t<2-i&&this.creatures.length<this.config.maxCreatures;t++){let t=Q(0,Math.PI*2),n=e.x+Math.cos(t)*Q(48,108),r=e.y+Math.sin(t)*Q(48,108),i=this.findSafeHabitatSpawn(n,r,c.radius+5,c.bodyPlan,c.canSwim,e.x,e.y);this.spawnCreatureAt(s,u,i.x,i.y,1,null,{maturity:1,energy:c.maxEnergy*.72,behavior:`foraging`})}}if(!o&&n>=2&&(t===`air`?n<=5:n<=7)&&this.creatures.length<this.config.maxCreatures){let r=Math.min(8,n+2),i=t===`water`?`water`:t===`air`?`air`:`land`,a=ju(r,i),o=i===`air`?{...a,diet:Math.max(.76,a.diet),size:Math.min(.45,Math.max(a.size,e.genome.size+.14)),armor:Math.min(.2,a.armor),speed:Math.max(.72,a.speed)}:{...a,diet:Math.max(.76,a.diet),size:Math.min(.92,Math.max(a.size,e.genome.size+.18)),exoskeleton:.02,speed:Math.max(.62,a.speed)},s=bu(o),c=this.findOrRegisterStageSpecies(o,s.bodyPlan,r),l=c.id===e.speciesId?this.speciesTracker.registerSpecies(o,null,r,this.simTime):c,u=Q(0,Math.PI*2),d=e.x+Math.cos(u)*158,f=e.y+Math.sin(u)*158,p=this.findSafeHabitatSpawn(d,f,s.radius+8,s.bodyPlan,s.canSwim,e.x,e.y),m=this.spawnCreatureAt(o,l,p.x,p.y,r,null,{maturity:1,energy:Math.min(s.maxEnergy*.62,s.reproductionThreshold*.72),behavior:`hunting`,evolutionStage:r});m&&i===`air`&&(m.z=16)}}plantTreeAt(e,t){let n=this.worldMap.getBiomeAt(e,t);if(!this.worldMap.isLandBiome(n)||n===`mountain`)return!1;this.worldMap.addFertility(e,t,.28,34);let r=n===`desert`?`cactus`:n===`swamp`?`reed`:`tree`;return this.floraSystem.tryAddPlant(r,e,t,this.worldMap,!0)?(this.emitAbilityFx(e,t,10,`+Baum!`,`#4ade80`),this.events.push({type:`plant_sprout`,x:e,y:t,kind:r}),!0):!1}createOasisAt(e,t){let n=this.worldMap.addWateringHoleAt(e,t);if(!n)return!1;for(let e=0;e<3;e++){let t=e/3*Math.PI*2+.4,r=n.x+Math.cos(t)*(n.shoreRadius+8),i=n.y+Math.sin(t)*(n.shoreRadius+8);this.worldMap.isLandBiome(this.worldMap.getBiomeAt(r,i))&&this.floraSystem.tryAddPlant(e===0?`tree`:`bush`,r,i,this.worldMap,!0)}return this.emitAbilityFx(n.x,n.y,8,`+Oase!`,`#38bdf8`),!0}playerAlarmCall(e){this.alarmCallsTotal++,this.events.push({type:`alarm_call`,x:e.x,y:e.y,hue:e.speciesStyle.primaryHue,radius:e.traits.radius});let t=0,n=this.creatureGrid.queryRadius(e.x,e.y,150,this.nearbyCreaturesScratch);for(let r=0;r<n.length;r++){let i=n[r];i.alive&&i.id!==e.id&&i.speciesId===e.speciesId&&(Kl(i,e.x,e.y),t++)}return{ok:!0,message:`Warnruf ausgestoßen (${t} Artgenossen gewarnt)!`}}getStats(){let e=0,t=0,n=0,r=0,i=0,a=0,o=0,s=0,c=this.creatures.length;for(let l=0;l<c;l++){let c=this.creatures[l],u=Eu(c.genome.diet);u===`herbivore`?e++:u===`omnivore`?t++:n++,r+=c.traits.maxSpeed,i+=c.traits.radius,a+=c.genome.complexity,o+=c.traits.intelligenceScore,s+=c.generation}return{simTime:this.simTime,generation:c>0?Math.max(1,Math.round(s/c)):this.maxGeneration,maxGeneration:this.maxGeneration,population:c,herbivores:e,omnivores:t,predators:n,foodCount:this.foods.length,plantCount:this.floraSystem.plants.length,treeCount:this.floraSystem.getTreeCount(),dungCount:this.floraSystem.dungs.length,nestCount:this.reproductionSystem.nests.length,eggCount:this.reproductionSystem.eggs.length,avgFertility:this.avgFertilityCache,wateringHoleCount:this.worldMap.wateringHoles.length,drinksTotal:this.drinksTotal,ambushKillsTotal:this.ambushKillsTotal,courtshipsTotal:this.reproductionSystem.courtshipsTotal,hatchesTotal:this.reproductionSystem.hatchesTotal,totalBirths:this.totalBirths,totalDeaths:this.totalDeaths,avgSpeed:c>0?r/c:0,avgSize:c>0?i/c:0,avgComplexity:c>0?a/c:0,avgIntelligence:c>0?o/c:0,alarmCallsTotal:this.alarmCallsTotal,packFlanksTotal:this.packFlanksTotal,memoryRecallsTotal:this.memoryRecallsTotal,dangerAvoidsTotal:this.dangerAvoidsTotal,speciesCount:this.speciesTracker.getActiveSpecies().length,totalSpeciesEver:this.speciesTracker.getTotalCount(),currentEpoch:this.currentEpoch,unlockedFeatures:Array.from(this.unlockedGlobalFeatures),cladeCounts:{...this.cladeCountsCache},season:{...this.seasonController.state},activeEvent:{...this.eventController.activeEvent},repopulationCount:this.repopulationCount,lastRepopulationTime:this.lastRepopulationTime}}};function gd(e){switch(e){case`evolution`:return`Evo`;case`flora`:return`Flora`;case`behavior`:return`Balz`;case`climate`:return`Klima`;case`nest`:return`Nest`;case`user`:return`Notiz`}}var _d=class{panel;btnCollapse;logEl;countEl;formEl;inputEl;onCommand;lastVersion=-1;constructor(e){this.onCommand=e,this.panel=this.mustGet(`chronicle-panel`),this.btnCollapse=this.mustGet(`btn-chronicle-collapse`),this.logEl=this.mustGet(`chronicle-log`),this.countEl=this.mustGet(`chronicle-count`),this.formEl=this.mustGet(`chronicle-form`),this.inputEl=this.mustGet(`chronicle-input`),this.btnCollapse.addEventListener(`click`,()=>{let e=this.panel.classList.toggle(`is-collapsed`);this.btnCollapse.textContent=e?`▸`:`▾`,this.btnCollapse.setAttribute(`aria-expanded`,e?`false`:`true`)}),this.inputEl.addEventListener(`keydown`,e=>{e.stopPropagation()}),this.formEl.addEventListener(`submit`,e=>{e.preventDefault();let t=this.inputEl.value.trim();t&&(this.inputEl.value=``,this.onCommand(t))})}mustGet(e){let t=document.getElementById(e);if(!t)throw Error(`Missing DOM element #${e}`);return t}reset(){this.lastVersion=-1,this.logEl.innerHTML=``,this.countEl.textContent=`0`}update(e){if(e.version===this.lastVersion)return;this.lastVersion=e.version;let t=e.getEntries();this.countEl.textContent=`${t.length}`;let n=this.logEl.scrollHeight-this.logEl.scrollTop-this.logEl.clientHeight<=24;this.logEl.innerHTML=``;let r=t.slice(-45);for(let e=0;e<r.length;e++)this.logEl.appendChild(this.renderEntry(r[e]));n&&(this.logEl.scrollTop=this.logEl.scrollHeight)}renderEntry(e){let t=document.createElement(`div`);t.className=`chronicle-entry cat-${e.category}`;let n=document.createElement(`span`);n.className=`chronicle-tag tag-${e.category}`,n.textContent=`J.${e.year} · ${gd(e.category)}`;let r=document.createElement(`span`);return r.className=`chronicle-text`,r.textContent=e.text,t.append(n,r),t}},vd=class{isPaused=!1;timeScale=1;showAllVisionCones=!1;showSpeciesLabels=!1;activeGodTool=`food`;playPauseBtn;playAnimalBtn;playPauseIcon;playPauseLabel;speedButtons;toolFoodBtn;toolTreeBtn;toolOasisBtn;mutationSlider;mutationVal;foodSlider;foodVal;visionBtn;speciesLabelsBtn;autoRepopBtn;resetBtn;constructor(e,t,n){this.playPauseBtn=this.requireEl(`btn-play-pause`),this.playAnimalBtn=this.requireEl(`btn-play-animal`),this.playPauseIcon=this.requireEl(`icon-play-pause`),this.playPauseLabel=this.requireEl(`label-play-pause`),this.speedButtons=[this.requireEl(`btn-speed-1`),this.requireEl(`btn-speed-2`),this.requireEl(`btn-speed-5`),this.requireEl(`btn-speed-10`),this.requireEl(`btn-speed-20`)],this.toolFoodBtn=this.requireEl(`btn-tool-food`),this.toolTreeBtn=this.requireEl(`btn-tool-tree`),this.toolOasisBtn=this.requireEl(`btn-tool-oasis`),this.mutationSlider=this.requireEl(`slider-mutation`),this.mutationVal=this.requireEl(`val-mutation`),this.foodSlider=this.requireEl(`slider-food`),this.foodVal=this.requireEl(`val-food`),this.visionBtn=this.requireEl(`btn-vision-cones`),this.speciesLabelsBtn=this.requireEl(`btn-species-labels`),this.autoRepopBtn=this.requireEl(`btn-auto-repop`),this.resetBtn=this.requireEl(`btn-reset`),this.playPauseBtn.addEventListener(`click`,()=>this.togglePause()),this.playAnimalBtn.addEventListener(`click`,()=>n?.()),this.toolFoodBtn.addEventListener(`click`,()=>this.setGodTool(`food`)),this.toolTreeBtn.addEventListener(`click`,()=>this.setGodTool(`tree`)),this.toolOasisBtn.addEventListener(`click`,()=>this.setGodTool(`oasis`));for(let e of this.speedButtons)e.addEventListener(`click`,()=>{let t=Number(e.dataset.speed);(t===1||t===2||t===5||t===10||t===20)&&this.setTimeScale(t)});this.mutationSlider.addEventListener(`input`,()=>{let t=Number(this.mutationSlider.value);e.config.mutationRate=t/100,this.mutationVal.textContent=`${t}%`}),this.foodSlider.addEventListener(`input`,()=>{let t=Number(this.foodSlider.value);e.config.foodAbundance=t/100,this.foodVal.textContent=`${t}%`}),this.visionBtn.addEventListener(`click`,()=>this.toggleVisionCones()),this.speciesLabelsBtn.addEventListener(`click`,()=>this.toggleSpeciesLabels()),this.autoRepopBtn.addEventListener(`click`,()=>{e.config.autoRepopulate=!e.config.autoRepopulate,this.autoRepopBtn.classList.toggle(`active`,e.config.autoRepopulate),this.autoRepopBtn.setAttribute(`aria-pressed`,String(e.config.autoRepopulate))}),this.resetBtn.addEventListener(`click`,()=>{t()}),window.addEventListener(`keydown`,t=>{let n=t.target,r=n!==null&&(n.tagName===`INPUT`||n.tagName===`BUTTON`||n.tagName===`TEXTAREA`);t.code===`Space`&&!r&&e.playerController.controlledCreatureId===null?(t.preventDefault(),this.togglePause()):(t.key===`v`||t.key===`V`)&&!r?this.toggleVisionCones():t.key!==`l`&&t.key!==`L`||r||this.toggleSpeciesLabels()})}requireEl(e){let t=document.getElementById(e);if(!t)throw Error(`Fehlendes Control-Element: #${e}`);return t}togglePause(){this.isPaused=!this.isPaused,this.playPauseBtn.classList.toggle(`paused`,this.isPaused),this.playPauseIcon.textContent=this.isPaused?`▶`:`❚❚`,this.playPauseLabel.textContent=this.isPaused?`Play`:`Pause`}setTimeScale(e){this.timeScale=e;for(let t of this.speedButtons)t.classList.toggle(`active`,Number(t.dataset.speed)===e)}toggleVisionCones(){this.showAllVisionCones=!this.showAllVisionCones,this.visionBtn.classList.toggle(`active`,this.showAllVisionCones),this.visionBtn.setAttribute(`aria-pressed`,String(this.showAllVisionCones))}toggleSpeciesLabels(){this.showSpeciesLabels=!this.showSpeciesLabels,this.speciesLabelsBtn.classList.toggle(`active`,this.showSpeciesLabels),this.speciesLabelsBtn.setAttribute(`aria-pressed`,String(this.showSpeciesLabels))}setGodTool(e){this.activeGodTool=e,this.toolFoodBtn.classList.toggle(`active`,e===`food`),this.toolTreeBtn.classList.toggle(`active`,e===`tree`),this.toolOasisBtn.classList.toggle(`active`,e===`oasis`)}},yd=class{render(e,t,n,r){let i=e.getBoundingClientRect(),a=Math.max(240,Math.round(i.width||e.clientWidth||300)),o=Math.max(160,Math.round(i.height||e.clientHeight||220)),s=tl(window.devicePixelRatio||1,1,2),c=Math.round(a*s),l=Math.round(o*s);(e.width!==c||e.height!==l)&&(e.width=c,e.height=l);let u=e.getContext(`2d`);if(!u)return[];if(u.setTransform(s,0,0,s,0,0),u.clearRect(0,0,a,o),u.fillStyle=`rgba(7, 13, 22, 0.72)`,u.fillRect(0,0,a,o),t.length===0)return u.fillStyle=`rgba(148, 163, 184, 0.7)`,u.font=`11px system-ui, sans-serif`,u.fillText(`Noch keine Arten entstanden…`,14,28),[];let d=new Map;for(let e of t)d.set(e.id,e);let f=new Set,p=e=>{let t=e,n=0;for(;t&&n<40;)f.add(t.id),t=t.parentSpeciesId===null?void 0:d.get(t.parentSpeciesId),n++};for(let e of t)e.extinct||p(e);let m=t.filter(e=>e.extinct&&!f.has(e.id)).sort((e,t)=>t.peakPopulation-e.peakPopulation||t.foundedTime-e.foundedTime);for(let e of m){if(f.size>=28)break;p(e)}let h=t.filter(e=>f.has(e.id)),g=new Map;for(let e of h){let t=e.parentSpeciesId!==null&&f.has(e.parentSpeciesId)?e.parentSpeciesId:null,n=g.get(t);n||(n=[],g.set(t,n)),n.push(e)}for(let e of g.values())e.sort((e,t)=>e.foundedTime-t.foundedTime||e.id-t.id);let _=[],v=e=>{let t=g.get(e);if(t)for(let e of t)_.push(e),v(e.id)};v(null);let y=Math.max(60,a-14-84),b=Math.max(40,o-16-22),x=Math.max(15,n),S=e=>14+tl(e,0,x)/x*y;u.strokeStyle=`rgba(148, 163, 184, 0.1)`,u.lineWidth=1;for(let e=0;e<=4;e++){let t=14+e/4*y;u.beginPath(),u.moveTo(t,12),u.lineTo(t,16+b),u.stroke()}let C=new Map,w=_.length;for(let e=0;e<w;e++){let t=w===1?16+b*.5:16+(e+.5)/w*b;C.set(_[e].id,t)}let T=[],E=[];for(let e of _){let t=C.get(e.id)??16,n=S(e.foundedTime),i=e.extinct&&e.extinctTime!==null?e.extinctTime:x,a=Math.max(n+3,S(i)),o=nl(e.visual);if(u.save(),e.extinct?(u.strokeStyle=`rgba(148, 163, 184, 0.32)`,u.lineWidth=1.2):(u.strokeStyle=o,u.lineWidth=e.id===r?2.6:1.7),e.parentSpeciesId!==null&&C.has(e.parentSpeciesId)){let r=C.get(e.parentSpeciesId),i=Math.max(14,n-6);u.beginPath(),u.moveTo(i,r),u.bezierCurveTo(i+3,r,i+3,t,n,t),u.stroke()}if(u.beginPath(),u.moveTo(n,t),u.lineTo(a,t),u.stroke(),u.restore(),e.extinct)u.strokeStyle=`rgba(148, 163, 184, 0.42)`,u.lineWidth=1.3,u.beginPath(),u.moveTo(a-2.5,t-2.5),u.lineTo(a+2.5,t+2.5),u.moveTo(a-2.5,t+2.5),u.lineTo(a+2.5,t-2.5),u.stroke(),T.push({speciesId:e.id,name:e.name,bodyPlan:e.bodyPlan,extinct:!0,population:0,x:a,y:t,r:7});else{let n=tl(3+Math.sqrt(e.population)*.42,3.2,6.4),i=e.id===r;i&&(u.fillStyle=`rgba(248, 250, 252, 0.24)`,u.beginPath(),u.arc(a,t,n+4,0,Math.PI*2),u.fill()),u.fillStyle=o,u.beginPath(),u.arc(a,t,n,0,Math.PI*2),u.fill(),i&&(u.strokeStyle=`#f8fafc`,u.lineWidth=1.4,u.stroke()),T.push({speciesId:e.id,name:e.name,bodyPlan:e.bodyPlan,extinct:!1,population:e.population,x:a,y:t,r:Math.max(9,n+4)}),E.push({x:a+n+4,y:t,name:e.name,color:o,selected:i})}}E.sort((e,t)=>e.y-t.y);let D=-100;u.font=`10px system-ui, sans-serif`,u.textBaseline=`middle`;for(let e of E){if(e.y-D<10.5&&!e.selected)continue;D=e.y,u.fillStyle=e.selected?`#f8fafc`:`rgba(226, 232, 240, 0.86)`;let t=e.name.length>13?`${e.name.slice(0,12)}…`:e.name;u.fillText(t,e.x,e.y)}u.fillStyle=`rgba(148, 163, 184, 0.72)`,u.font=`9.5px system-ui, sans-serif`,u.textBaseline=`alphabetic`,u.fillText(`0s`,14,o-6);let O=`${Math.round(n)}s  (● Klick zum Verfolgen)`;return u.fillText(O,Math.min(48,a-155),o-6),T}};function bd(e){let t=e.getBoundingClientRect(),n=Math.max(120,Math.round(t.width||e.clientWidth||220)),r=Math.max(36,Math.round(t.height||e.clientHeight||48)),i=Math.min(window.devicePixelRatio||1,2),a=Math.round(n*i),o=Math.round(r*i);(e.width!==a||e.height!==o)&&(e.width=a,e.height=o);let s=e.getContext(`2d`);return s?(s.setTransform(i,0,0,i,0,0),s.clearRect(0,0,n,r),{ctx:s,width:n,height:r}):null}function xd(e,t){let n=bd(e);if(!n)return;let{ctx:r,width:i,height:a}=n,o=a-5-4;if(r.strokeStyle=`rgba(180, 220, 235, 0.08)`,r.lineWidth=1,r.beginPath(),r.moveTo(0,a-4),r.lineTo(i,a-4),r.stroke(),t.length<2)return;let s=10;for(let e=0;e<t.length;e++)t[e].population>s&&(s=t[e].population);s=Math.ceil(s*1.12);let c=t.length,l=i/Math.max(1,c-1),u=(e,n,i,u)=>{r.beginPath();for(let n=0;n<c;n++){let i=n*l,a=e(t[n]),c=5+o*(1-a/s);n===0?r.moveTo(i,c):r.lineTo(i,c)}if(u){r.save(),r.lineTo((c-1)*l,a-4),r.lineTo(0,a-4),r.closePath(),r.fillStyle=u,r.fill(),r.restore(),r.beginPath();for(let n=0;n<c;n++){let i=n*l,a=e(t[n]),c=5+o*(1-a/s);n===0?r.moveTo(i,c):r.lineTo(i,c)}}r.strokeStyle=n,r.lineWidth=i,r.lineJoin=`round`,r.stroke()};u(e=>e.herbivores,`rgba(54, 235, 194, 0.42)`,1),u(e=>e.predators,`rgba(255, 114, 92, 0.50)`,1);let d=r.createLinearGradient(0,5,0,a-4);d.addColorStop(0,`rgba(116, 228, 255, 0.24)`),d.addColorStop(1,`rgba(116, 228, 255, 0.01)`),u(e=>e.population,`rgba(145, 236, 255, 0.92)`,1.7,d);let f=t[c-1],p=(c-1)*l,m=5+o*(1-f.population/s);r.fillStyle=`#a8f2ff`,r.beginPath(),r.arc(p-1.5,m,2.3,0,Math.PI*2),r.fill()}function Sd(e,t,n,r,i,a,o){let s=bd(e);if(!s)return;let{ctx:c,width:l,height:u}=s,d=u-5-4;if(c.strokeStyle=`rgba(180, 220, 235, 0.08)`,c.lineWidth=1,c.beginPath(),c.moveTo(0,u-4),c.lineTo(l,u-4),c.stroke(),t.length<2)return;let f=a??1/0,p=o??-1/0;if(a===void 0||o===void 0){for(let e=0;e<t.length;e++){let r=n(t[e]);a===void 0&&r<f&&(f=r),o===void 0&&r>p&&(p=r)}let e=Math.max(1,p-f);a===void 0&&(f=Math.max(0,f-e*.25)),o===void 0&&(p+=e*.25)}let m=Math.max(.001,p-f),h=t.length,g=l/Math.max(1,h-1),_=c.createLinearGradient(0,5,0,u-4);_.addColorStop(0,i),_.addColorStop(1,`rgba(0, 0, 0, 0)`),c.beginPath();for(let e=0;e<h;e++){let r=e*g,i=5+d*(1-Math.min(1,Math.max(0,(n(t[e])-f)/m)));e===0?c.moveTo(r,i):c.lineTo(r,i)}c.save(),c.lineTo((h-1)*g,u-4),c.lineTo(0,u-4),c.closePath(),c.fillStyle=_,c.fill(),c.restore(),c.beginPath();for(let e=0;e<h;e++){let r=e*g,i=5+d*(1-Math.min(1,Math.max(0,(n(t[e])-f)/m)));e===0?c.moveTo(r,i):c.lineTo(r,i)}c.strokeStyle=r,c.lineWidth=1.65,c.lineJoin=`round`,c.stroke();let v=5+d*(1-Math.min(1,Math.max(0,(n(t[h-1])-f)/m)));c.fillStyle=r,c.beginPath(),c.arc((h-1)*g-1.5,v,2.2,0,Math.PI*2),c.fill()}var Cd=class{callbacks;phyloRenderer=new yd;activeTab=`overview`;lastTelemetryVersion=-1;lastSpeciesUiTime=-1;lastToastTime=-10;toastTimeout=null;phyloHitboxes=[];selectedSpeciesId=null;hudEl;btnCollapse;seasonDot;seasonName;seasonTemp;seasonYear;epochLabel;featureProgress;statPop;statGen;statMaxGen;statSpecies;statSizeSpeed;statFoodCount;statPlants;statNests;statEggs;statDung;cladeEls;eventBanner;eventTimerLabel;eventButtons;dietCounts;valAvgSpeed;valAvgComplexity;chartPop;chartSpeed;chartComplexity;speciesListEl;speciesTotalEverEl;featureEpochNameEl;featureCatalogEl;featureCardMap=new Map;phyloCanvas;phyloNodeCount;phyloHoverInfo;toastBanner;toastTag;toastText;constructor(e){this.callbacks=e,this.hudEl=this.mustGet(`telemetry-hud`),this.btnCollapse=this.mustGet(`btn-hud-collapse`),this.seasonDot=this.mustGet(`season-dot`),this.seasonName=this.mustGet(`season-name`),this.seasonTemp=this.mustGet(`season-temp`),this.seasonYear=this.mustGet(`season-year`),this.epochLabel=this.mustGet(`epoch-label`),this.featureProgress=this.mustGet(`feature-progress`),this.statPop=this.mustGet(`stat-pop`),this.statGen=this.mustGet(`stat-gen`),this.statMaxGen=this.mustGet(`stat-maxgen`),this.statSpecies=this.mustGet(`stat-species`),this.statSizeSpeed=this.mustGet(`stat-size-speed`),this.statFoodCount=this.mustGet(`stat-food-count`),this.statPlants=this.mustGet(`stat-plants`),this.statNests=this.mustGet(`stat-nests`),this.statEggs=this.mustGet(`stat-eggs`),this.statDung=this.mustGet(`stat-dung`),this.cladeEls={microbe:this.mustGet(`clade-microbe`),fish:this.mustGet(`clade-fish`),amphibian:this.mustGet(`clade-amphibian`),insect:this.mustGet(`clade-insect`),land_vertebrate:this.mustGet(`clade-land`),flier:this.mustGet(`clade-flier`)},this.eventBanner=this.mustGet(`event-status-banner`),this.eventTimerLabel=this.mustGet(`event-timer-label`),this.eventButtons=Array.from(document.querySelectorAll(`.event-btn`)),this.dietCounts=this.mustGet(`diet-counts`),this.valAvgSpeed=this.mustGet(`val-avg-speed`),this.valAvgComplexity=this.mustGet(`val-avg-complexity`),this.chartPop=this.mustGet(`chart-population`),this.chartSpeed=this.mustGet(`chart-speed`),this.chartComplexity=this.mustGet(`chart-complexity`),this.speciesListEl=this.mustGet(`species-list`),this.speciesTotalEverEl=this.mustGet(`species-total-ever`),this.featureEpochNameEl=this.mustGet(`feature-epoch-name`),this.featureCatalogEl=this.mustGet(`feature-catalog-list`),this.phyloCanvas=this.mustGet(`phylo-canvas`),this.phyloNodeCount=this.mustGet(`phylo-node-count`),this.phyloHoverInfo=this.mustGet(`phylo-hover-info`),this.toastBanner=this.mustGet(`toast-banner`),this.toastTag=this.mustGet(`toast-tag`),this.toastText=this.mustGet(`toast-text`),this.buildFeatureCatalogDom(),this.bindInteractions()}mustGet(e){let t=document.getElementById(e);if(!t)throw Error(`Missing DOM element #${e}`);return t}buildFeatureCatalogDom(){this.featureCatalogEl.innerHTML=``,this.featureCardMap.clear();for(let e of iu){let t=document.createElement(`div`);t.className=`feature-item`,t.title=`${e.name}: ${e.description}`;let n=document.createElement(`div`);n.className=`feature-item-title`;let r=document.createElement(`span`);r.textContent=e.shortLabel;let i=document.createElement(`span`);i.className=`feature-item-epoch`,i.textContent=`E${e.epoch}`,n.append(r,i);let a=document.createElement(`div`);a.className=`muted`,a.textContent=e.description,a.style.fontSize=`9px`,a.style.whiteSpace=`nowrap`,a.style.overflow=`hidden`,a.style.textOverflow=`ellipsis`,t.append(n,a),this.featureCatalogEl.appendChild(t),this.featureCardMap.set(e.id,t)}}bindInteractions(){this.btnCollapse.addEventListener(`click`,()=>{let e=this.hudEl.classList.toggle(`is-collapsed`);this.btnCollapse.textContent=e?`▸`:`▾`,this.btnCollapse.setAttribute(`aria-expanded`,e?`false`:`true`)});let e=document.querySelectorAll(`.hud-tab`),t=document.querySelectorAll(`.hud-tab-panel`);e.forEach(n=>{n.addEventListener(`click`,()=>{let r=n.dataset.tab;r&&(this.activeTab=r,e.forEach(e=>{let t=e.dataset.tab===r;e.classList.toggle(`is-active`,t),e.setAttribute(`aria-selected`,t?`true`:`false`)}),t.forEach(e=>{e.classList.toggle(`is-active`,e.id===`tab-${r}`)}),this.lastSpeciesUiTime=-1)})});for(let e of this.eventButtons)e.addEventListener(`click`,()=>{let t=e.dataset.event;t&&this.callbacks.onTriggerEvent(t)});this.speciesListEl.addEventListener(`click`,e=>{let t=e.target?.closest(`[data-species-id]`)??null;if(!t&&e instanceof MouseEvent&&(t=document.elementFromPoint(e.clientX,e.clientY)?.closest(`[data-species-id]`)??null),!t)return;let n=Number(t.dataset.speciesId);Number.isFinite(n)&&(this.selectedSpeciesId=n,this.lastSpeciesUiTime=-1,this.callbacks.onSelectSpecies(n))}),this.phyloCanvas.addEventListener(`pointermove`,e=>{let t=this.hitTestPhylo(e);if(!t){this.phyloHoverInfo.textContent=`Auf einen farbigen Zweig-Endpunkt klicken, um ein lebendes Exemplar zu verfolgen.`;return}let n=t.extinct?`Ausgestorben`:`${t.population} lebend`;this.phyloHoverInfo.textContent=`${t.name} (${il(t.bodyPlan)}) · ${n}`}),this.phyloCanvas.addEventListener(`click`,e=>{let t=this.hitTestPhylo(e);t&&!t.extinct&&(this.selectedSpeciesId=t.speciesId,this.callbacks.onSelectSpecies(t.speciesId))})}hitTestPhylo(e){let t=this.phyloCanvas.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top,i=null,a=1/0;for(let e of this.phyloHitboxes){let t=e.x-n,o=e.y-r,s=t*t+o*o,c=e.r+4;s<=c*c&&s<a&&(i=e,a=s)}return i}setSelectedSpeciesId(e){this.selectedSpeciesId=e}handleEvents(e){let t=performance.now()/1e3;for(let n of e)n.type===`world_event`?(this.showToast(`Klima-Ereignis`,n.name),this.lastToastTime=t):n.type===`milestone`?(this.showToast(`Epoche ${n.epoch}`,`Neues Merkmal: ${n.featureName}`),this.lastToastTime=t):n.type===`repopulate`?(this.showToast(`Neubesiedlung`,`${n.count} Ur-Zellen angesiedelt`),this.lastToastTime=t):n.type===`speciation`&&t-this.lastToastTime>6.5&&(this.showToast(`Neue Art`,n.speciesName),this.lastToastTime=t)}showToast(e,t){this.toastTag.textContent=e,this.toastText.textContent=t,this.toastBanner.classList.remove(`hidden`),this.toastTimeout!==null&&window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.toastBanner.classList.add(`hidden`),this.toastTimeout=null},3400)}update(e,t){this.seasonDot.style.background=ol(t.season.id),this.seasonName.textContent=Iu(t.season.id),this.seasonTemp.textContent=`${Math.round(t.season.temperatureC)} °C`,this.seasonYear.textContent=`J. ${t.season.year}`,this.epochLabel.textContent=`Epoche ${t.currentEpoch}/5`,this.featureProgress.textContent=`${t.unlockedFeatures.length}/${iu.length}`,this.featureEpochNameEl.textContent=nu[t.currentEpoch],this.statPop.textContent=`${t.population}`,this.statGen.textContent=`${t.generation}`,this.statMaxGen.textContent=`${t.maxGeneration}`,this.statSpecies.textContent=`${t.speciesCount}`,this.statSizeSpeed.textContent=`${Math.round(t.avgSpeed)}px/s · ${t.avgSize.toFixed(1)}`,this.statFoodCount.textContent=`${t.foodCount} Nahrung · ${t.wateringHoleCount} Oasen`,this.statPlants.textContent=`${t.plantCount}`,this.statNests.textContent=`${t.nestCount}`,this.statEggs.textContent=`${t.eggCount}`,this.statDung.textContent=`${t.dungCount}`,this.cladeEls.microbe.textContent=`${t.cladeCounts.microbe}`,this.cladeEls.fish.textContent=`${t.cladeCounts.fish}`,this.cladeEls.amphibian.textContent=`${t.cladeCounts.amphibian}`,this.cladeEls.insect.textContent=`${t.cladeCounts.insect}`,this.cladeEls.land_vertebrate.textContent=`${t.cladeCounts.land_vertebrate}`,this.cladeEls.flier.textContent=`${t.cladeCounts.flier}`,t.activeEvent.kind===`none`?(this.eventBanner.classList.remove(`is-active`),this.eventBanner.textContent=`Stabiles Weltklima — Ereignis manuell auslösbar`,this.eventTimerLabel.textContent=`Stabil`):(this.eventBanner.classList.add(`is-active`),this.eventBanner.textContent=`${t.activeEvent.name}: ${t.activeEvent.description}`,this.eventTimerLabel.textContent=`${Math.ceil(t.activeEvent.remainingSec)}s`);for(let e of this.eventButtons)e.classList.toggle(`is-active`,e.dataset.event===t.activeEvent.kind);this.dietCounts.textContent=`${t.herbivores}P · ${t.omnivores}A · ${t.predators}J`,this.valAvgSpeed.textContent=`${Math.round(t.avgSpeed)}`,this.valAvgComplexity.textContent=`${Math.round(t.avgComplexity*100)}%`,e.telemetryVersion!==this.lastTelemetryVersion&&(this.lastTelemetryVersion=e.telemetryVersion,this.activeTab===`overview`&&(xd(this.chartPop,e.telemetryHistory),Sd(this.chartSpeed,e.telemetryHistory,e=>e.avgSpeed,`#38bdf8`,`rgba(56, 189, 248, 0.22)`),Sd(this.chartComplexity,e.telemetryHistory,e=>e.avgComplexity*100,`#2dd4bf`,`rgba(45, 212, 191, 0.22)`,0,100)));let n=performance.now();if(n-this.lastSpeciesUiTime>450){if(this.lastSpeciesUiTime=n,this.activeTab===`species`)this.renderSpeciesTab(e,t);else if(this.activeTab===`phylo`){let n=e.speciesTracker.getAllSpecies();this.phyloNodeCount.textContent=`${t.speciesCount} aktiv / ${t.totalSpeciesEver}`,this.phyloHitboxes=this.phyloRenderer.render(this.phyloCanvas,n,t.simTime,this.selectedSpeciesId)}}}renderSpeciesTab(e,t){let n=e.speciesTracker.getActiveSpecies().slice().sort((e,t)=>t.population-e.population);this.speciesTotalEverEl.textContent=`${t.speciesCount} aktiv · ${t.totalSpeciesEver} gesamt`,this.speciesListEl.innerHTML=``;for(let e of n.slice(0,16)){let t=document.createElement(`div`);t.className=`species-row`,this.selectedSpeciesId===e.id&&t.classList.add(`is-selected`),t.dataset.speciesId=String(e.id),t.title=`Klicken, um ein Tier der Art "${e.name}" zu verfolgen`;let n=document.createElement(`div`);n.className=`species-row-main`;let r=document.createElement(`span`);r.className=`species-dot`;let i=nl(e.visual,.96,6),a=rl(e.visual,.96);r.style.background=`linear-gradient(135deg, ${i} 52%, ${a} 52%)`;let o=document.createElement(`span`);o.className=`species-emblem`,o.textContent=e.visual.emblem;let s=document.createElement(`div`);s.className=`species-name-wrap`;let c=document.createElement(`strong`);c.textContent=e.name;let l=document.createElement(`span`);l.className=`species-meta`;let u=Math.round(e.avgIntelligence*100);l.textContent=`${il(e.bodyPlan)} · ${e.keyTrait} · IQ ${u}%`,s.append(c,l),n.append(r,o,s);let d=document.createElement(`span`);d.className=`species-pop`,d.textContent=`${e.population}`,t.append(n,d),this.speciesListEl.appendChild(t)}let r=new Set(t.unlockedFeatures);for(let[e,t]of this.featureCardMap.entries())t.classList.toggle(`is-unlocked`,r.has(e))}};function wd(e){switch(e){case`deep_ocean`:return`Tiefsee`;case`shallow_water`:return`Flachwasser`;case`lake`:return`See`;case`beach`:return`Küste`;case`swamp`:return`Sumpf`;case`valley`:return`Tal`;case`grassland`:return`Grasland`;case`forest`:return`Wald`;case`savanna`:return`Savanne`;case`desert`:return`Wüste`;case`mountain`:return`Gebirge`}}var Td=class{selectedCreatureId=null;selectedSpeciesId=null;onSelectionChange;onPossessCreature;panel;btnClose;possessBtn;colorDot;speciesEl;cladeEl;dietEl;sexStageEl;statusEl;gripModeEl;genEl;ageEl;offspringEl;biomeEl;fitnessEl;energyTextEl;energyFillEl;waterTextEl;waterFillEl;aiTierEl;aiMemoryEl;aiThoughtEl;geneBars;featuresWrap;lastFeatureKey=``;constructor(e,t){this.onSelectionChange=e,this.onPossessCreature=t,this.panel=this.mustGet(`creature-inspector`),this.btnClose=this.mustGet(`btn-close-inspector`),this.possessBtn=this.mustGet(`btn-possess-creature`),this.colorDot=this.mustGet(`insp-color-dot`),this.speciesEl=this.mustGet(`insp-species`),this.cladeEl=this.mustGet(`insp-clade`),this.dietEl=this.mustGet(`insp-diet`),this.sexStageEl=this.mustGet(`insp-sex-stage`),this.statusEl=this.mustGet(`insp-status`),this.gripModeEl=this.mustGet(`insp-grip-mode`),this.genEl=this.mustGet(`insp-gen`),this.ageEl=this.mustGet(`insp-age`),this.offspringEl=this.mustGet(`insp-offspring`),this.biomeEl=this.mustGet(`insp-biome`),this.fitnessEl=this.mustGet(`insp-fitness`),this.energyTextEl=this.mustGet(`insp-energy-text`),this.energyFillEl=this.mustGet(`insp-energy-fill`),this.waterTextEl=this.mustGet(`insp-water-text`),this.waterFillEl=this.mustGet(`insp-water-fill`),this.aiTierEl=this.mustGet(`insp-ai-tier`),this.aiMemoryEl=this.mustGet(`insp-ai-memory`),this.aiThoughtEl=this.mustGet(`insp-ai-thought`),this.geneBars={speed:this.mustGet(`gene-speed`),size:this.mustGet(`gene-size`),vision:this.mustGet(`gene-vision`),eff:this.mustGet(`gene-eff`),complex:this.mustGet(`gene-complex`),intel:this.mustGet(`gene-intel`),curiosity:this.mustGet(`gene-curiosity`),reflexes:this.mustGet(`gene-reflexes`),vocal:this.mustGet(`gene-vocal`),stealth:this.mustGet(`gene-stealth`),warm:this.mustGet(`gene-warm`),armor:this.mustGet(`gene-armor`),exo:this.mustGet(`gene-exo`),insul:this.mustGet(`gene-insul`),display:this.mustGet(`gene-display`),care:this.mustGet(`gene-care`),aridity:this.mustGet(`gene-aridity`)},this.featuresWrap=this.mustGet(`insp-features`),this.btnClose.addEventListener(`click`,()=>this.clearSelection()),this.possessBtn.addEventListener(`click`,()=>{this.selectedCreatureId!==null&&this.onPossessCreature?.(this.selectedCreatureId)})}mustGet(e){let t=document.getElementById(e);if(!t)throw Error(`Missing DOM element #${e}`);return t}selectCreature(e,t){this.selectedCreatureId=e.id,this.selectedSpeciesId=e.speciesId,this.renderCreature(e,t),this.onSelectionChange?.(this.selectedCreatureId,this.selectedSpeciesId)}clearSelection(){this.selectedCreatureId=null,this.selectedSpeciesId=null,this.hide(),this.onSelectionChange?.(null,null)}hide(){this.panel.classList.add(`hidden`)}update(e,t){!e||!e.alive?this.selectedCreatureId===null?this.hide():this.clearSelection():this.renderCreature(e,t?.name)}renderCreature(e,t){this.panel.classList.remove(`hidden`);let n=nl(e.speciesStyle,.96,8),r=rl(e.speciesStyle,.96);this.colorDot.style.background=`linear-gradient(135deg, ${n} 52%, ${r} 52%)`,this.speciesEl.textContent=`${e.speciesStyle.emblem} ${t??`Spezies #${e.speciesId}`}`,this.cladeEl.textContent=il(e.bodyPlan),this.dietEl.textContent=al(e.genome.diet);let i=e.sex===`F`?`♀`:`♂`,a=e.maturity>=.9?`Adult`:`Jungtier`;this.sexStageEl.textContent=`${i} ${a}`;let o=Rl(e);if(this.gripModeEl.textContent=e.carriedItem?`${o.shortLabel} (${e.carriedItem.kind})`:o.label,this.gripModeEl.title=o.description,this.possessBtn.textContent=e.isPlayerControlled?`🎮 Aktiv gesteuert (Esc: Frei)`:`🎮 Tier spielen (P)`,this.possessBtn.classList.toggle(`is-active`,!!e.isPlayerControlled),this.statusEl.className=`badge status-badge`,e.isHibernating)this.statusEl.textContent=`Winterschlaf`,this.statusEl.classList.add(`status-hibernating`);else if(e.behavior===`drowning`)this.statusEl.textContent=`Ertrinkt!`,this.statusEl.classList.add(`status-drowning`);else if(e.sprintTimer>0)this.statusEl.textContent=`Sprint!`,this.statusEl.classList.add(`status-hunting`);else switch(e.behavior){case`hunting`:this.statusEl.textContent=`Jagd`,this.statusEl.classList.add(`status-hunting`);break;case`fleeing`:this.statusEl.textContent=`Flucht`,this.statusEl.classList.add(`status-drowning`);break;case`drinking`:this.statusEl.textContent=`Trinkt`,this.statusEl.classList.add(`status-drinking`);break;case`ambushing`:this.statusEl.textContent=`Lauert`,this.statusEl.classList.add(`status-ambushing`);break;case`hiding`:this.statusEl.textContent=`Versteckt`,this.statusEl.classList.add(`status-ambushing`);break;case`courting`:this.statusEl.textContent=`Balztanz`,this.statusEl.classList.add(`status-courting`);break;case`nesting`:this.statusEl.textContent=`Nestbau`,this.statusEl.classList.add(`status-nesting`);break;case`climbing`:this.statusEl.textContent=`Klettert`,this.statusEl.classList.add(`status-nesting`);break;case`guarding`:this.statusEl.textContent=`Brutpflege`,this.statusEl.classList.add(`status-nesting`);break;case`foraging`:this.statusEl.textContent=`Nahrungssuche`;break;case`hibernating`:this.statusEl.textContent=`Winterschlaf`,this.statusEl.classList.add(`status-hibernating`);break;default:this.statusEl.textContent=`Erkundung`}this.genEl.textContent=`${e.generation}`,this.ageEl.textContent=`${Math.round(e.age)}s`,this.offspringEl.textContent=`${e.offspringCount}`,this.biomeEl.textContent=wd(e.biome),this.fitnessEl.textContent=`${Math.round(e.biomeFitness*100)}%`;let s=tl(e.energy/Math.max(1,e.traits.maxEnergy)*100,0,100);this.energyTextEl.textContent=`${Math.round(e.energy)} / ${Math.round(e.traits.maxEnergy)}`,this.energyFillEl.style.width=`${s.toFixed(1)}%`;let c=tl(e.hydration*100,0,100);this.waterTextEl.textContent=e.bodyPlan===`microbe`||e.bodyPlan===`fish`?`Wasser`:`${Math.round(c)}%`,this.waterFillEl.style.width=`${c.toFixed(1)}%`,this.aiTierEl.textContent=`${Hl(e.brain.tier)} (${Math.round(e.genome.intelligence*100)}%)`,this.aiMemoryEl.textContent=`${e.brain.foodSpots.length} Orte · ${e.brain.dangerSpots.length} Gefahr`,this.aiThoughtEl.textContent=e.brain.lastThought,this.setBar(this.geneBars.speed,e.genome.speed),this.setBar(this.geneBars.size,e.genome.size),this.setBar(this.geneBars.vision,e.genome.visionRadius),this.setBar(this.geneBars.eff,e.genome.efficiency),this.setBar(this.geneBars.complex,e.genome.complexity),this.setBar(this.geneBars.intel,e.genome.intelligence),this.setBar(this.geneBars.curiosity,e.genome.curiosity),this.setBar(this.geneBars.reflexes,e.genome.reflexes),this.setBar(this.geneBars.vocal,e.genome.vocal),this.setBar(this.geneBars.stealth,e.genome.stealth),this.setBar(this.geneBars.warm,e.genome.metabolismType),this.setBar(this.geneBars.armor,e.genome.armor),this.setBar(this.geneBars.exo,e.genome.exoskeleton),this.setBar(this.geneBars.insul,e.genome.insulation),this.setBar(this.geneBars.aridity,e.genome.aridityTolerance),this.setBar(this.geneBars.care,e.genome.parentalCare),this.setBar(this.geneBars.display,e.genome.display);let l=e.traits.activeFeatures.join(`,`);if(l!==this.lastFeatureKey){this.lastFeatureKey=l,this.featuresWrap.innerHTML=``;for(let t of e.traits.activeFeatures){let e=au.get(t);if(!e)continue;let n=document.createElement(`span`);n.className=`feat-tag`,n.textContent=e.shortLabel,n.title=e.description,this.featuresWrap.appendChild(n)}if(e.traits.activeFeatures.length===0){let e=document.createElement(`span`);e.className=`muted`,e.textContent=`Ur-Organismus`,this.featuresWrap.appendChild(e)}}}setBar(e,t){e.style.width=`${tl(t*100,2,100).toFixed(0)}%`}},Ed=class{canvas;renderer;sim;inspector;getGodTool;dragMode=`none`;activePointerId=null;startX=0;startY=0;lastX=0;lastY=0;hasDragged=!1;lastFoodDropMs=0;candidateCreature=null;constructor(e,t,n,r,i){this.canvas=e,this.renderer=t,this.sim=n,this.inspector=r,this.getGodTool=i??(()=>`food`),this.canvas.addEventListener(`contextmenu`,e=>e.preventDefault()),this.canvas.addEventListener(`pointerdown`,e=>this.onPointerDown(e)),window.addEventListener(`pointermove`,e=>this.onPointerMove(e)),window.addEventListener(`pointerup`,e=>this.onPointerUp(e)),window.addEventListener(`pointercancel`,e=>this.onPointerUp(e)),this.canvas.addEventListener(`wheel`,e=>this.onWheel(e),{passive:!1})}onPointerDown(e){this.activePointerId=e.pointerId,this.startX=e.clientX,this.startY=e.clientY,this.lastX=e.clientX,this.lastY=e.clientY,this.hasDragged=!1,this.candidateCreature=null,e.button===2||e.button===1||e.button===0&&e.altKey?(this.dragMode=`orbit`,this.canvas.setPointerCapture?.(e.pointerId)):e.button===0&&e.shiftKey&&this.sim.playerController.controlledCreatureId===null?(this.dragMode=`pan`,this.canvas.setPointerCapture?.(e.pointerId)):e.button===0&&(this.dragMode=`left`,this.candidateCreature=this.renderer.pickCreatureAtScreen(e.clientX,e.clientY,this.sim),this.canvas.setPointerCapture?.(e.pointerId))}onPointerMove(e){if(this.dragMode===`none`||this.activePointerId!==null&&e.pointerId!==this.activePointerId)return;let t=e.clientX-this.lastX,n=e.clientY-this.lastY;if(this.lastX=e.clientX,this.lastY=e.clientY,!this.hasDragged&&Math.hypot(e.clientX-this.startX,e.clientY-this.startY)>5&&(this.hasDragged=!0),!this.hasDragged&&this.dragMode===`left`)return;let r=this.sim.playerController.controlledCreatureId!==null;if(this.dragMode===`orbit`)r?(this.renderer.playYaw-=t*.0065,this.renderer.playPitch=tl(this.renderer.playPitch+n*.0055,.12,1.25)):(this.renderer.godYaw-=t*.006,this.renderer.godPitch=tl(this.renderer.godPitch+n*.0055,.28,1.44));else if(this.dragMode===`pan`&&!r)this.renderer.panGodCamera(t,n,this.sim.width,this.sim.height);else if(this.dragMode===`left`){if(r)this.renderer.playYaw-=t*.0065,this.renderer.playPitch=tl(this.renderer.playPitch+n*.0055,.12,1.25);else if(this.getGodTool()===`food`){let t=performance.now();if(t-this.lastFoodDropMs>55){this.lastFoodDropMs=t;let n=this.renderer.pickWorldPointAtScreen(e.clientX,e.clientY,this.sim);n&&this.sim.scatterFood(n.x,n.y,1)}}}}onPointerUp(e){if(!(this.dragMode===`none`||this.activePointerId!==null&&e.pointerId!==this.activePointerId)){if(this.dragMode===`left`&&!this.hasDragged){if(this.candidateCreature&&this.candidateCreature.alive){let e=this.sim.speciesTracker.getSpecies(this.candidateCreature.speciesId);this.inspector.selectCreature(this.candidateCreature,e?.name)}else if(this.sim.playerController.controlledCreatureId===null){let t=this.renderer.pickWorldPointAtScreen(e.clientX,e.clientY,this.sim);if(t){let e=this.getGodTool();e===`tree`?this.sim.plantTreeAt(t.x,t.y):e===`oasis`?this.sim.createOasisAt(t.x,t.y):this.sim.scatterFood(t.x,t.y,4)}}}this.dragMode=`none`,this.activePointerId=null,this.candidateCreature=null,this.hasDragged=!1}}onWheel(e){e.preventDefault();let t=1+tl(e.deltaY*.001,-.25,.25);this.sim.playerController.controlledCreatureId===null?this.renderer.godDistance=tl(this.renderer.godDistance*t,160,2400):this.renderer.playDistance=tl(this.renderer.playDistance*t,26,115)}},Dd={Digit1:`eat_forage`,KeyE:`eat_forage`,Digit2:`pickup_carry`,KeyF:`pickup_carry`,Digit3:`hunt_bite`,KeyJ:`hunt_bite`,Digit4:`sprint_dash`,Digit5:`hide_stealth`,KeyH:`hide_stealth`,Digit6:`climb_tree`,KeyC:`climb_tree`,Digit7:`fly_glide`,KeyG:`fly_glide`,Digit8:`mate_court`,KeyM:`mate_court`,Digit9:`build_nest`,KeyN:`build_nest`,Digit0:`world_interact`,KeyQ:`world_interact`,KeyR:`drink_water`,KeyT:`alarm_call`,KeyK:`dodge_evade`},Od=class{sim;options;playHud;controlDock;stageHint;dotEl;speciesEl;cladeEl;gripEl;altitudeEl;energyFillEl;energyTextEl;pauseMiniBtn;nextBtn;exitBtn;habitatButtons;stageButtons;speedMiniBtn;radarEl;abilitiesBar;huntAlertEl;contextPromptEl;feedbackEl;keysDown=new Set;lastAbilitySignature=``;lastControlledId=null;uiElapsed=0;constructor(e,t){this.sim=e,this.options=t,this.playHud=this.mustGet(`play-hud`),this.controlDock=this.mustGet(`control-dock`),this.stageHint=this.mustGet(`stage-hint`),this.dotEl=this.mustGet(`play-color-dot`),this.speciesEl=this.mustGet(`play-species-name`),this.cladeEl=this.mustGet(`play-clade-badge`),this.gripEl=this.mustGet(`play-grip-badge`),this.altitudeEl=this.mustGet(`play-altitude-badge`),this.energyFillEl=this.mustGet(`play-energy-fill`),this.energyTextEl=this.mustGet(`play-energy-text`),this.pauseMiniBtn=this.mustGet(`btn-play-pause-mini`),this.nextBtn=this.mustGet(`btn-play-next`),this.exitBtn=this.mustGet(`btn-play-exit`),this.habitatButtons=[this.mustGet(`btn-play-hab-land`),this.mustGet(`btn-play-hab-water`),this.mustGet(`btn-play-hab-air`),this.mustGet(`btn-play-hab-amphibian`)],this.stageButtons=[this.mustGet(`btn-play-stage-1`),this.mustGet(`btn-play-stage-2`),this.mustGet(`btn-play-stage-3`),this.mustGet(`btn-play-stage-4`),this.mustGet(`btn-play-stage-5`),this.mustGet(`btn-play-stage-6`),this.mustGet(`btn-play-stage-7`),this.mustGet(`btn-play-stage-8`)],this.speedMiniBtn=this.mustGet(`btn-play-speed`),this.radarEl=this.mustGet(`play-radar-badge`),this.abilitiesBar=this.mustGet(`play-abilities-bar`),this.huntAlertEl=this.mustGet(`play-hunt-alert`),this.contextPromptEl=this.mustGet(`play-context-prompt`),this.feedbackEl=this.mustGet(`play-feedback-banner`),this.pauseMiniBtn.addEventListener(`click`,()=>{this.options.onTogglePause(),this.syncPauseButton()}),this.nextBtn.addEventListener(`click`,()=>{let e=this.sim.playerController.cycleCreature(this.sim,!0);this.options.onPossessionChanged?.(e),this.syncImmediately()}),this.exitBtn.addEventListener(`click`,()=>{this.exitPlayMode()});for(let e of this.habitatButtons)e.addEventListener(`click`,()=>{let t=e.dataset.habitat;if(t){let e=this.sim.selectPlayHabitat(t);this.options.onPossessionChanged?.(e),this.syncImmediately()}});for(let e of this.stageButtons)e.addEventListener(`click`,()=>{let t=Number(e.dataset.stage);if(t>=1&&t<=8){let e=this.sim.selectPlayStage(t);this.options.onPossessionChanged?.(e),this.syncImmediately()}});this.speedMiniBtn.addEventListener(`click`,()=>{this.sim.playerController.togglePlayTimeScale(),this.syncImmediately()}),window.addEventListener(`keydown`,e=>this.handleKeyDown(e)),window.addEventListener(`keyup`,e=>{this.keysDown.delete(e.code)}),window.addEventListener(`blur`,()=>{this.keysDown.clear()})}mustGet(e){let t=document.getElementById(e);if(!t)throw Error(`Fehlendes Play-HUD Element: #${e}`);return t}enterPlayMode(e){let t=e??this.options.getPreferredCreatureId(),n=t==null?this.sim.playerController.cycleCreature(this.sim,!1):this.sim.playerController.possess(this.sim,t)??this.sim.playerController.cycleCreature(this.sim,!1);return this.options.onPossessionChanged?.(n),this.syncImmediately(),n}exitPlayMode(){this.keysDown.clear(),this.sim.playerController.release(this.sim),this.options.onPossessionChanged?.(null),this.syncImmediately()}isControlling(){return this.sim.playerController.controlledCreatureId!==null}isFormField(e){let t=e;if(!t)return!1;let n=t.tagName;return n===`INPUT`||n===`TEXTAREA`||n===`SELECT`||t.isContentEditable}handleKeyDown(e){if(this.isFormField(e.target))return;if(this.keysDown.add(e.code),e.code===`KeyP`&&!e.repeat){e.preventDefault(),this.isControlling()?this.exitPlayMode():this.enterPlayMode();return}if(!this.isControlling())return;if(e.code===`Tab`){e.preventDefault();let t=this.sim.playerController.cycleCreature(this.sim,!0);this.options.onPossessionChanged?.(t),this.syncImmediately();return}if(e.code===`Escape`){e.preventDefault(),this.exitPlayMode();return}if(e.code===`Space`){e.preventDefault();return}if(e.repeat)return;let t=Dd[e.code];t&&(e.preventDefault(),this.sim.playerController.triggerAbility(this.sim,t),this.syncImmediately())}syncInputAndUi(e){let t=this.sim.playerController.getControlledCreature(this.sim);if(t){let t=(this.keysDown.has(`KeyW`)||this.keysDown.has(`ArrowUp`)?1:0)-(this.keysDown.has(`KeyS`)||this.keysDown.has(`ArrowDown`)?1:0),n=(this.keysDown.has(`KeyD`)||this.keysDown.has(`ArrowRight`)?1:0)-(this.keysDown.has(`KeyA`)||this.keysDown.has(`ArrowLeft`)?1:0),r=+!!this.keysDown.has(`Space`)-!!this.keysDown.has(`KeyX`);this.sim.playerController.input.forward=t,this.sim.playerController.input.strafe=n,this.sim.playerController.input.vertical=r,this.sim.playerController.input.sprintHeld=this.keysDown.has(`ShiftLeft`)||this.keysDown.has(`ShiftRight`);let i=+!!this.keysDown.has(`Comma`)-!!this.keysDown.has(`Period`);i!==0&&this.options.onOrbitYaw(i*1.9*e)}else this.sim.playerController.input.forward=0,this.sim.playerController.input.strafe=0,this.sim.playerController.input.vertical=0,this.sim.playerController.input.sprintHeld=!1;this.lastControlledId===(t?.id??null)?(this.uiElapsed+=e,this.uiElapsed>=.08&&(this.uiElapsed=0,this.renderHud(t))):(this.lastControlledId=t?.id??null,this.options.onPossessionChanged?.(t),this.syncImmediately())}syncImmediately(){let e=this.sim.playerController.getControlledCreature(this.sim);this.lastControlledId=e?.id??null,this.uiElapsed=0,this.renderHud(e)}syncPauseButton(){let e=this.options.isPaused();this.pauseMiniBtn.textContent=e?`▶ Weiter`:`❚❚ Pause`,this.pauseMiniBtn.classList.toggle(`paused`,e)}renderHud(e){if(!e||!e.alive){this.playHud.classList.add(`hidden`),this.controlDock.classList.remove(`hidden`),this.stageHint.textContent=`Rechts-Ziehen: Kamera · Rad: Zoom · Klick: Tier/Welt-Aktion · P: Selbst spielen`;return}this.playHud.classList.remove(`hidden`),this.controlDock.classList.add(`hidden`),this.stageHint.textContent=`WASD: Bewegen · Leertaste/X: Hoch/Runter · J: Jagen · K: Kontern · M: Paaren (Kind spielen) · Q: Welt · Tab/Esc`;let t=this.sim.speciesTracker.getSpecies(e.speciesId),n=nl(e.speciesStyle,.96,8),r=rl(e.speciesStyle,.96);this.dotEl.style.background=`linear-gradient(135deg, ${n} 52%, ${r} 52%)`,this.speciesEl.textContent=`${e.speciesStyle.emblem} ${t?.name??`Spezies #${e.speciesId}`}`,this.cladeEl.textContent=il(e.bodyPlan);let i=Rl(e);this.gripEl.textContent=e.carriedItem?`${i.shortLabel}: ${Ll(e.carriedItem.kind)}`:`Organ: ${i.label}`,this.gripEl.title=i.description,e.shelteredInId===null?e.climbingTreeId===null?e.evadeTimer>0?this.altitudeEl.textContent=`🛡 Ausweichen`:e.isHiding?this.altitudeEl.textContent=`Getarnt`:e.z>3?this.altitudeEl.textContent=`Flug ${Math.round(e.z)}m`:this.sim.worldMap.isWaterBiome(e.biome)?this.altitudeEl.textContent=`Im Wasser`:this.altitudeEl.textContent=`Am Boden`:this.altitudeEl.textContent=`Baumkrone (${Math.round(e.z)}m)`:this.altitudeEl.textContent=`🪨 In Höhle`;let a=tl(e.energy/Math.max(1,e.traits.maxEnergy)*100,0,100);this.energyFillEl.style.width=`${a.toFixed(1)}%`,this.energyTextEl.textContent=`${Math.round(e.energy)} / ${Math.round(e.traits.maxEnergy)}`,this.syncPauseButton();let o=Au(e);for(let e of this.habitatButtons)e.classList.toggle(`active`,e.dataset.habitat===o);let s=ku(e);for(let e of this.stageButtons)e.classList.toggle(`active`,Number(e.dataset.stage)===s);let c=this.sim.playerController.playTimeScale,l=c===.25?`0.25×`:c===.5?`0.5×`:`1.0×`;this.speedMiniBtn.textContent=`⏱ ${l}`,this.speedMiniBtn.classList.toggle(`active`,c<1);let u=0,d=0;for(let t=0;t<this.sim.creatures.length;t++){let n=this.sim.creatures[t];if(!n.alive||n.id===e.id||Math.abs(n.x-e.x)>260||Math.abs(n.y-e.y)>260)continue;let r=this.sim.classifyCreatureRelationForPlayer(e,n);r.relation===`prey`?u++:r.relation===`predator`&&d++}this.radarEl.textContent=`🎯 ${u} Beute · ⚠ ${d} Jäger`;let f=this.sim.getPlayerThreatAlert(e);this.huntAlertEl.classList.remove(`is-danger`,`is-warn`,`is-evade`,`hidden`),f.level===`safe`?this.huntAlertEl.classList.add(`hidden`):(this.huntAlertEl.textContent=f.text,this.huntAlertEl.classList.add(`is-${f.level}`));let p=this.sim.getPlayerContextPrompt(e);p?(this.contextPromptEl.textContent=p.text,this.contextPromptEl.classList.remove(`hidden`)):this.contextPromptEl.classList.add(`hidden`);let m=this.sim.playerController.lastFeedback;m?(this.feedbackEl.textContent=m.text,this.feedbackEl.style.color=m.color,this.feedbackEl.classList.remove(`hidden`)):this.feedbackEl.classList.add(`hidden`);let h=this.sim.playerController.getAbilitiesForUi(this.sim);this.renderAbilities(h)}renderAbilities(e){let t=e.map(e=>`${e.def.id}:${+!!e.unlocked}:${+!!e.active}:${+!!e.canUse}:${e.cooldownRemaining.toFixed(1)}`).join(`|`);if(t!==this.lastAbilitySignature){this.lastAbilitySignature=t,this.abilitiesBar.innerHTML=``;for(let t of e){let e=document.createElement(`button`);e.type=`button`,e.className=`ability-btn`,e.dataset.abilityId=t.def.id,t.unlocked?(e.classList.add(`is-unlocked`),t.active&&e.classList.add(`is-active`),(!t.canUse||t.cooldownRemaining>0)&&e.classList.add(`is-unavailable`),e.title=t.reason?`${t.def.name}: ${t.reason}`:`${t.def.name} (${t.def.hotkey})`):(e.classList.add(`is-locked`),e.title=`${t.def.name} — ${t.def.unlockHint}`);let n=document.createElement(`span`);n.className=`ability-key`,n.textContent=t.def.hotkey.split(`/`)[0].trim();let r=document.createElement(`span`);r.className=`ability-icon`,r.textContent=t.def.icon;let i=document.createElement(`span`);if(i.className=`ability-label`,i.textContent=t.def.shortLabel,e.append(n,r,i),t.cooldownRemaining>.05){let n=document.createElement(`span`);n.className=`ability-cd`,n.textContent=`${t.cooldownRemaining.toFixed(0)}s`,e.appendChild(n)}e.addEventListener(`click`,()=>{this.sim.playerController.triggerAbility(this.sim,t.def.id),this.syncImmediately()}),this.abilitiesBar.appendChild(e)}}}};function kd(){let e=document.getElementById(`stage-root`),t=document.getElementById(`world-canvas`),n=document.getElementById(`label-canvas`);if(!e||!t||!n)throw Error(`Stage-Elemente nicht gefunden`);let r=Math.max(320,e.clientWidth||window.innerWidth||1280),i=Math.max(260,e.clientHeight||window.innerHeight||720),a=new hd(td,nd),o=new Il(t,n);o.resize(r,i,window.devicePixelRatio||1);let s,c,l=new Td((e,t)=>{s?.setSelectedSpeciesId(t)},e=>{let t=a.playerController.getControlledCreature(a);t&&t.id===e?c?.exitPlayMode():c?.enterPlayMode(e)}),u=new _d(e=>{a.executeChronicleCommand(e)}),d=new vd(a,()=>{c?.exitPlayMode(),a.reset(td,nd),o.resetVisualState(),l.clearSelection(),u.reset()},()=>{c?.enterPlayMode()});c=new Od(a,{isPaused:()=>d.isPaused,onTogglePause:()=>d.togglePause(),getPreferredCreatureId:()=>l.selectedCreatureId,onOrbitYaw:e=>{o.playYaw+=e},onPossessionChanged:e=>{if(e&&e.alive){o.playYaw=-e.heading-Math.PI*.5;let t=a.speciesTracker.getSpecies(e.speciesId);l.selectCreature(e,t?.name)}}}),s=new Cd({onSelectSpecies:e=>{let t=a.findLivingCreatureBySpecies(e);if(t){let e=a.speciesTracker.getSpecies(t.speciesId);l.selectCreature(t,e?.name)}},onTriggerEvent:e=>{a.triggerWorldEvent(e)}}),new Ed(t,o,a,l,()=>d.activeGodTool);let f=()=>{let t=Math.max(320,e.clientWidth||window.innerWidth),n=Math.max(260,e.clientHeight||window.innerHeight);o.resize(t,n,window.devicePixelRatio||1)};typeof ResizeObserver<`u`&&new ResizeObserver(()=>f()).observe(e),window.addEventListener(`resize`,f);let p=performance.now(),m=0,h=e=>{let t=Math.min(.05,Math.max(.001,(e-p)/1e3));p=e,c.syncInputAndUi(t);let n=0;if(d.isPaused)m=0;else{let e=a.playerController.controlledCreatureId===null?d.timeScale:a.playerController.playTimeScale,r=e>=10?.025:1/60;m=Math.min(.45,m+t*e);let i=0;for(;m>=r&&i<16;)a.step(r),m-=r,n+=r,i++}let r=a.drainEvents();if(r.length>0&&(o.ingestEvents(r,a.worldMap),s.handleEvents(r)),l.selectedCreatureId!==null){let e=a.getCreatureById(l.selectedCreatureId),t=e?a.speciesTracker.getSpecies(e.speciesId):void 0;l.update(e,t)}o.render(a,n,t,l.selectedCreatureId,l.selectedSpeciesId,d.showAllVisionCones,d.showSpeciesLabels),s.update(a,a.getStats()),u.update(a.chronicle),requestAnimationFrame(h)};requestAnimationFrame(h)}document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,kd,{once:!0}):kd();