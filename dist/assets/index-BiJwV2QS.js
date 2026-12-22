(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vo="172",Ai={ROTATE:0,DOLLY:1,PAN:2},Ti={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ac=0,fa=1,Rc=2,Tl=1,wl=2,_n=3,Nn=0,Le=1,gn=2,Ln=0,Ri=1,pa=2,ma=3,_a=4,Cc=5,qn=100,Pc=101,Dc=102,Lc=103,Ic=104,Uc=200,Nc=201,Fc=202,Oc=203,Qs=204,to=205,Bc=206,zc=207,kc=208,Hc=209,Gc=210,Vc=211,Wc=212,Xc=213,Yc=214,eo=0,no=1,io=2,Ui=3,ro=4,so=5,oo=6,ao=7,Al=0,qc=1,Zc=2,In=0,jc=1,Kc=2,$c=3,Rl=4,Jc=5,Qc=6,th=7,Cl=300,Ni=301,Fi=302,lo=303,co=304,ss=306,rr=1e3,jn=1001,ho=1002,rn=1003,eh=1004,mr=1005,cn=1006,gs=1007,Kn=1008,yn=1009,Pl=1010,Dl=1011,sr=1012,Wo=1013,Jn=1014,vn=1015,lr=1016,Xo=1017,Yo=1018,Oi=1020,Ll=35902,Il=1021,Ul=1022,nn=1023,Nl=1024,Fl=1025,Ci=1026,Bi=1027,Ol=1028,qo=1029,Bl=1030,Zo=1031,jo=1033,Wr=33776,Xr=33777,Yr=33778,qr=33779,uo=35840,fo=35841,po=35842,mo=35843,_o=36196,go=37492,vo=37496,xo=37808,Mo=37809,So=37810,yo=37811,Eo=37812,bo=37813,To=37814,wo=37815,Ao=37816,Ro=37817,Co=37818,Po=37819,Do=37820,Lo=37821,Zr=36492,Io=36494,Uo=36495,zl=36283,No=36284,Fo=36285,Oo=36286,nh=3200,ih=3201,kl=0,rh=1,Dn="",Oe="srgb",zi="srgb-linear",$r="linear",re="srgb",si=7680,ga=519,sh=512,oh=513,ah=514,Hl=515,lh=516,ch=517,hh=518,uh=519,Bo=35044,va="300 es",xn=2e3,Jr=2001;class ni{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xa=1234567;const er=Math.PI/180,or=180/Math.PI;function Mn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[r&255]+Te[r>>8&255]+Te[r>>16&255]+Te[r>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function Wt(r,t,e){return Math.max(t,Math.min(e,r))}function Ko(r,t){return(r%t+t)%t}function dh(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function fh(r,t,e){return r!==t?(e-r)/(t-r):0}function nr(r,t,e){return(1-e)*r+e*t}function ph(r,t,e,n){return nr(r,t,1-Math.exp(-e*n))}function mh(r,t=1){return t-Math.abs(Ko(r,t*2)-t)}function _h(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function gh(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function vh(r,t){return r+Math.floor(Math.random()*(t-r+1))}function xh(r,t){return r+Math.random()*(t-r)}function Mh(r){return r*(.5-Math.random())}function Sh(r){r!==void 0&&(xa=r);let t=xa+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yh(r){return r*er}function Eh(r){return r*or}function bh(r){return(r&r-1)===0&&r!==0}function Th(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function wh(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ah(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),u=o(e/2),l=s((t+n)/2),p=o((t+n)/2),d=s((t-n)/2),m=o((t-n)/2),h=s((n-t)/2),_=o((n-t)/2);switch(i){case"XYX":r.set(a*p,u*d,u*m,a*l);break;case"YZY":r.set(u*m,a*p,u*d,a*l);break;case"ZXZ":r.set(u*d,u*m,a*p,a*l);break;case"XZX":r.set(a*p,u*_,u*h,a*l);break;case"YXY":r.set(u*h,a*p,u*_,a*l);break;case"ZYZ":r.set(u*_,u*h,a*p,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function tn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ie(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const ue={DEG2RAD:er,RAD2DEG:or,generateUUID:Mn,clamp:Wt,euclideanModulo:Ko,mapLinear:dh,inverseLerp:fh,lerp:nr,damp:ph,pingpong:mh,smoothstep:_h,smootherstep:gh,randInt:vh,randFloat:xh,randFloatSpread:Mh,seededRandom:Sh,degToRad:yh,radToDeg:Eh,isPowerOfTwo:bh,ceilPowerOfTwo:Th,floorPowerOfTwo:wh,setQuaternionFromProperEuler:Ah,normalize:ie,denormalize:tn};class At{constructor(t=0,e=0){At.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,n,i,s,o,a,u,l){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,u,l)}set(t,e,n,i,s,o,a,u,l){const p=this.elements;return p[0]=t,p[1]=i,p[2]=a,p[3]=e,p[4]=s,p[5]=u,p[6]=n,p[7]=o,p[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],u=n[6],l=n[1],p=n[4],d=n[7],m=n[2],h=n[5],_=n[8],x=i[0],f=i[3],c=i[6],S=i[1],v=i[4],M=i[7],T=i[2],E=i[5],R=i[8];return s[0]=o*x+a*S+u*T,s[3]=o*f+a*v+u*E,s[6]=o*c+a*M+u*R,s[1]=l*x+p*S+d*T,s[4]=l*f+p*v+d*E,s[7]=l*c+p*M+d*R,s[2]=m*x+h*S+_*T,s[5]=m*f+h*v+_*E,s[8]=m*c+h*M+_*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],u=t[6],l=t[7],p=t[8];return e*o*p-e*a*l-n*s*p+n*a*u+i*s*l-i*o*u}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],u=t[6],l=t[7],p=t[8],d=p*o-a*l,m=a*u-p*s,h=l*s-o*u,_=e*d+n*m+i*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=d*x,t[1]=(i*l-p*n)*x,t[2]=(a*n-i*o)*x,t[3]=m*x,t[4]=(p*e-i*u)*x,t[5]=(i*s-a*e)*x,t[6]=h*x,t[7]=(n*u-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const u=Math.cos(s),l=Math.sin(s);return this.set(n*u,n*l,-n*(u*o+l*a)+o+t,-i*l,i*u,-i*(-l*o+u*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vs.makeScale(t,e)),this}rotate(t){return this.premultiply(vs.makeRotation(-t)),this}translate(t,e){return this.premultiply(vs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const vs=new kt;function Gl(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Qr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Rh(){const r=Qr("canvas");return r.style.display="block",r}const Ma={};function bi(r){r in Ma||(Ma[r]=!0,console.warn(r))}function Ch(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Ph(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Dh(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Sa=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ya=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lh(){const r={enabled:!0,workingColorSpace:zi,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===re&&(i.r=Sn(i.r),i.g=Sn(i.g),i.b=Sn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(i.r=Pi(i.r),i.g=Pi(i.g),i.b=Pi(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Dn?$r:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[zi]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:Sa,fromXYZ:ya,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:re,toXYZ:Sa,fromXYZ:ya,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),r}const $t=Lh();function Sn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Pi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let oi;class Ih{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{oi===void 0&&(oi=Qr("canvas")),oi.width=t.width,oi.height=t.height;const n=oi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=oi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Sn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Sn(e[n]/255)*255):e[n]=Sn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Uh=0;class Vl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=Mn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(xs(i[o].image)):s.push(xs(i[o]))}else s=xs(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function xs(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ih.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nh=0;class Ie extends ni{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,n=jn,i=jn,s=cn,o=Kn,a=nn,u=yn,l=Ie.DEFAULT_ANISOTROPY,p=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Mn(),this.name="",this.source=new Vl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=u,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rr:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rr:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=Cl;Ie.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,e=0,n=0,i=1){oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const u=t.elements,l=u[0],p=u[4],d=u[8],m=u[1],h=u[5],_=u[9],x=u[2],f=u[6],c=u[10];if(Math.abs(p-m)<.01&&Math.abs(d-x)<.01&&Math.abs(_-f)<.01){if(Math.abs(p+m)<.1&&Math.abs(d+x)<.1&&Math.abs(_+f)<.1&&Math.abs(l+h+c-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,M=(h+1)/2,T=(c+1)/2,E=(p+m)/4,R=(d+x)/4,C=(_+f)/4;return v>M&&v>T?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=E/n,s=R/n):M>T?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=E/i,s=C/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=R/s,i=C/s),this.set(n,i,s,e),this}let S=Math.sqrt((f-_)*(f-_)+(d-x)*(d-x)+(m-p)*(m-p));return Math.abs(S)<.001&&(S=1),this.x=(f-_)/S,this.y=(d-x)/S,this.z=(m-p)/S,this.w=Math.acos((l+h+c-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fh extends ni{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ie(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Vl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends Fh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Wl extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Oh extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ti{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let u=n[i+0],l=n[i+1],p=n[i+2],d=n[i+3];const m=s[o+0],h=s[o+1],_=s[o+2],x=s[o+3];if(a===0){t[e+0]=u,t[e+1]=l,t[e+2]=p,t[e+3]=d;return}if(a===1){t[e+0]=m,t[e+1]=h,t[e+2]=_,t[e+3]=x;return}if(d!==x||u!==m||l!==h||p!==_){let f=1-a;const c=u*m+l*h+p*_+d*x,S=c>=0?1:-1,v=1-c*c;if(v>Number.EPSILON){const T=Math.sqrt(v),E=Math.atan2(T,c*S);f=Math.sin(f*E)/T,a=Math.sin(a*E)/T}const M=a*S;if(u=u*f+m*M,l=l*f+h*M,p=p*f+_*M,d=d*f+x*M,f===1-a){const T=1/Math.sqrt(u*u+l*l+p*p+d*d);u*=T,l*=T,p*=T,d*=T}}t[e]=u,t[e+1]=l,t[e+2]=p,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],u=n[i+1],l=n[i+2],p=n[i+3],d=s[o],m=s[o+1],h=s[o+2],_=s[o+3];return t[e]=a*_+p*d+u*h-l*m,t[e+1]=u*_+p*m+l*d-a*h,t[e+2]=l*_+p*h+a*m-u*d,t[e+3]=p*_-a*d-u*m-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,u=Math.sin,l=a(n/2),p=a(i/2),d=a(s/2),m=u(n/2),h=u(i/2),_=u(s/2);switch(o){case"XYZ":this._x=m*p*d+l*h*_,this._y=l*h*d-m*p*_,this._z=l*p*_+m*h*d,this._w=l*p*d-m*h*_;break;case"YXZ":this._x=m*p*d+l*h*_,this._y=l*h*d-m*p*_,this._z=l*p*_-m*h*d,this._w=l*p*d+m*h*_;break;case"ZXY":this._x=m*p*d-l*h*_,this._y=l*h*d+m*p*_,this._z=l*p*_+m*h*d,this._w=l*p*d-m*h*_;break;case"ZYX":this._x=m*p*d-l*h*_,this._y=l*h*d+m*p*_,this._z=l*p*_-m*h*d,this._w=l*p*d+m*h*_;break;case"YZX":this._x=m*p*d+l*h*_,this._y=l*h*d+m*p*_,this._z=l*p*_-m*h*d,this._w=l*p*d-m*h*_;break;case"XZY":this._x=m*p*d-l*h*_,this._y=l*h*d-m*p*_,this._z=l*p*_+m*h*d,this._w=l*p*d+m*h*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],u=e[9],l=e[2],p=e[6],d=e[10],m=n+a+d;if(m>0){const h=.5/Math.sqrt(m+1);this._w=.25/h,this._x=(p-u)*h,this._y=(s-l)*h,this._z=(o-i)*h}else if(n>a&&n>d){const h=2*Math.sqrt(1+n-a-d);this._w=(p-u)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(s+l)/h}else if(a>d){const h=2*Math.sqrt(1+a-n-d);this._w=(s-l)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(u+p)/h}else{const h=2*Math.sqrt(1+d-n-a);this._w=(o-i)/h,this._x=(s+l)/h,this._y=(u+p)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,u=e._y,l=e._z,p=e._w;return this._x=n*p+o*a+i*l-s*u,this._y=i*p+o*u+s*a-n*l,this._z=s*p+o*l+n*u-i*a,this._w=o*p-n*a-i*u-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const u=1-a*a;if(u<=Number.EPSILON){const h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*i+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}const l=Math.sqrt(u),p=Math.atan2(l,a),d=Math.sin((1-e)*p)/l,m=Math.sin(e*p)/l;return this._w=o*d+this._w*m,this._x=n*d+this._x*m,this._y=i*d+this._y*m,this._z=s*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ea.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ea.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,u=t.w,l=2*(o*i-a*n),p=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+u*l+o*d-a*p,this.y=n+u*p+a*l-s*d,this.z=i+u*d+s*p-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,u=e.z;return this.x=i*u-s*a,this.y=s*o-n*u,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ms.copy(this).projectOnVector(t),this.sub(Ms)}reflect(t){return this.sub(Ms.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ms=new N,Ea=new ti;class cr{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($e.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($e.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=$e.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$e):$e.fromBufferAttribute(s,o),$e.applyMatrix4(t.matrixWorld),this.expandByPoint($e);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(t.matrixWorld),this.union(_r)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$e),$e.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wi),gr.subVectors(this.max,Wi),ai.subVectors(t.a,Wi),li.subVectors(t.b,Wi),ci.subVectors(t.c,Wi),bn.subVectors(li,ai),Tn.subVectors(ci,li),kn.subVectors(ai,ci);let e=[0,-bn.z,bn.y,0,-Tn.z,Tn.y,0,-kn.z,kn.y,bn.z,0,-bn.x,Tn.z,0,-Tn.x,kn.z,0,-kn.x,-bn.y,bn.x,0,-Tn.y,Tn.x,0,-kn.y,kn.x,0];return!Ss(e,ai,li,ci,gr)||(e=[1,0,0,0,1,0,0,0,1],!Ss(e,ai,li,ci,gr))?!1:(vr.crossVectors(bn,Tn),e=[vr.x,vr.y,vr.z],Ss(e,ai,li,ci,gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$e).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($e).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const un=[new N,new N,new N,new N,new N,new N,new N,new N],$e=new N,_r=new cr,ai=new N,li=new N,ci=new N,bn=new N,Tn=new N,kn=new N,Wi=new N,gr=new N,vr=new N,Hn=new N;function Ss(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Hn.fromArray(r,s);const a=i.x*Math.abs(Hn.x)+i.y*Math.abs(Hn.y)+i.z*Math.abs(Hn.z),u=t.dot(Hn),l=e.dot(Hn),p=n.dot(Hn);if(Math.max(-Math.max(u,l,p),Math.min(u,l,p))>a)return!1}return!0}const Bh=new cr,Xi=new N,ys=new N;class os{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Bh.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xi.subVectors(t,this.center);const e=Xi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Xi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ys.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xi.copy(t.center).add(ys)),this.expandByPoint(Xi.copy(t.center).sub(ys))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const dn=new N,Es=new N,xr=new N,wn=new N,bs=new N,Mr=new N,Ts=new N;class $o{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(dn.copy(this.origin).addScaledVector(this.direction,e),dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Es.copy(t).add(e).multiplyScalar(.5),xr.copy(e).sub(t).normalize(),wn.copy(this.origin).sub(Es);const s=t.distanceTo(e)*.5,o=-this.direction.dot(xr),a=wn.dot(this.direction),u=-wn.dot(xr),l=wn.lengthSq(),p=Math.abs(1-o*o);let d,m,h,_;if(p>0)if(d=o*u-a,m=o*a-u,_=s*p,d>=0)if(m>=-_)if(m<=_){const x=1/p;d*=x,m*=x,h=d*(d+o*m+2*a)+m*(o*d+m+2*u)+l}else m=s,d=Math.max(0,-(o*m+a)),h=-d*d+m*(m+2*u)+l;else m=-s,d=Math.max(0,-(o*m+a)),h=-d*d+m*(m+2*u)+l;else m<=-_?(d=Math.max(0,-(-o*s+a)),m=d>0?-s:Math.min(Math.max(-s,-u),s),h=-d*d+m*(m+2*u)+l):m<=_?(d=0,m=Math.min(Math.max(-s,-u),s),h=m*(m+2*u)+l):(d=Math.max(0,-(o*s+a)),m=d>0?s:Math.min(Math.max(-s,-u),s),h=-d*d+m*(m+2*u)+l);else m=o>0?-s:s,d=Math.max(0,-(o*m+a)),h=-d*d+m*(m+2*u)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Es).addScaledVector(xr,m),h}intersectSphere(t,e){dn.subVectors(t.center,this.origin);const n=dn.dot(this.direction),i=dn.dot(dn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,u=n+o;return u<0?null:a<0?this.at(u,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,u;const l=1/this.direction.x,p=1/this.direction.y,d=1/this.direction.z,m=this.origin;return l>=0?(n=(t.min.x-m.x)*l,i=(t.max.x-m.x)*l):(n=(t.max.x-m.x)*l,i=(t.min.x-m.x)*l),p>=0?(s=(t.min.y-m.y)*p,o=(t.max.y-m.y)*p):(s=(t.max.y-m.y)*p,o=(t.min.y-m.y)*p),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-m.z)*d,u=(t.max.z-m.z)*d):(a=(t.max.z-m.z)*d,u=(t.min.z-m.z)*d),n>u||a>i)||((a>n||n!==n)&&(n=a),(u<i||i!==i)&&(i=u),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,dn)!==null}intersectTriangle(t,e,n,i,s){bs.subVectors(e,t),Mr.subVectors(n,t),Ts.crossVectors(bs,Mr);let o=this.direction.dot(Ts),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;wn.subVectors(this.origin,t);const u=a*this.direction.dot(Mr.crossVectors(wn,Mr));if(u<0)return null;const l=a*this.direction.dot(bs.cross(wn));if(l<0||u+l>o)return null;const p=-a*wn.dot(Ts);return p<0?null:this.at(p/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,i,s,o,a,u,l,p,d,m,h,_,x,f){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,u,l,p,d,m,h,_,x,f)}set(t,e,n,i,s,o,a,u,l,p,d,m,h,_,x,f){const c=this.elements;return c[0]=t,c[4]=e,c[8]=n,c[12]=i,c[1]=s,c[5]=o,c[9]=a,c[13]=u,c[2]=l,c[6]=p,c[10]=d,c[14]=m,c[3]=h,c[7]=_,c[11]=x,c[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/hi.setFromMatrixColumn(t,0).length(),s=1/hi.setFromMatrixColumn(t,1).length(),o=1/hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),u=Math.cos(i),l=Math.sin(i),p=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const m=o*p,h=o*d,_=a*p,x=a*d;e[0]=u*p,e[4]=-u*d,e[8]=l,e[1]=h+_*l,e[5]=m-x*l,e[9]=-a*u,e[2]=x-m*l,e[6]=_+h*l,e[10]=o*u}else if(t.order==="YXZ"){const m=u*p,h=u*d,_=l*p,x=l*d;e[0]=m+x*a,e[4]=_*a-h,e[8]=o*l,e[1]=o*d,e[5]=o*p,e[9]=-a,e[2]=h*a-_,e[6]=x+m*a,e[10]=o*u}else if(t.order==="ZXY"){const m=u*p,h=u*d,_=l*p,x=l*d;e[0]=m-x*a,e[4]=-o*d,e[8]=_+h*a,e[1]=h+_*a,e[5]=o*p,e[9]=x-m*a,e[2]=-o*l,e[6]=a,e[10]=o*u}else if(t.order==="ZYX"){const m=o*p,h=o*d,_=a*p,x=a*d;e[0]=u*p,e[4]=_*l-h,e[8]=m*l+x,e[1]=u*d,e[5]=x*l+m,e[9]=h*l-_,e[2]=-l,e[6]=a*u,e[10]=o*u}else if(t.order==="YZX"){const m=o*u,h=o*l,_=a*u,x=a*l;e[0]=u*p,e[4]=x-m*d,e[8]=_*d+h,e[1]=d,e[5]=o*p,e[9]=-a*p,e[2]=-l*p,e[6]=h*d+_,e[10]=m-x*d}else if(t.order==="XZY"){const m=o*u,h=o*l,_=a*u,x=a*l;e[0]=u*p,e[4]=-d,e[8]=l*p,e[1]=m*d+x,e[5]=o*p,e[9]=h*d-_,e[2]=_*d-h,e[6]=a*p,e[10]=x*d+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zh,t,kh)}lookAt(t,e,n){const i=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),An.crossVectors(n,ze),An.lengthSq()===0&&(Math.abs(n.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),An.crossVectors(n,ze)),An.normalize(),Sr.crossVectors(ze,An),i[0]=An.x,i[4]=Sr.x,i[8]=ze.x,i[1]=An.y,i[5]=Sr.y,i[9]=ze.y,i[2]=An.z,i[6]=Sr.z,i[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],u=n[8],l=n[12],p=n[1],d=n[5],m=n[9],h=n[13],_=n[2],x=n[6],f=n[10],c=n[14],S=n[3],v=n[7],M=n[11],T=n[15],E=i[0],R=i[4],C=i[8],b=i[12],g=i[1],D=i[5],z=i[9],L=i[13],I=i[2],H=i[6],B=i[10],U=i[14],O=i[3],Z=i[7],j=i[11],ht=i[15];return s[0]=o*E+a*g+u*I+l*O,s[4]=o*R+a*D+u*H+l*Z,s[8]=o*C+a*z+u*B+l*j,s[12]=o*b+a*L+u*U+l*ht,s[1]=p*E+d*g+m*I+h*O,s[5]=p*R+d*D+m*H+h*Z,s[9]=p*C+d*z+m*B+h*j,s[13]=p*b+d*L+m*U+h*ht,s[2]=_*E+x*g+f*I+c*O,s[6]=_*R+x*D+f*H+c*Z,s[10]=_*C+x*z+f*B+c*j,s[14]=_*b+x*L+f*U+c*ht,s[3]=S*E+v*g+M*I+T*O,s[7]=S*R+v*D+M*H+T*Z,s[11]=S*C+v*z+M*B+T*j,s[15]=S*b+v*L+M*U+T*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],u=t[9],l=t[13],p=t[2],d=t[6],m=t[10],h=t[14],_=t[3],x=t[7],f=t[11],c=t[15];return _*(+s*u*d-i*l*d-s*a*m+n*l*m+i*a*h-n*u*h)+x*(+e*u*h-e*l*m+s*o*m-i*o*h+i*l*p-s*u*p)+f*(+e*l*d-e*a*h-s*o*d+n*o*h+s*a*p-n*l*p)+c*(-i*a*p-e*u*d+e*a*m+i*o*d-n*o*m+n*u*p)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],u=t[6],l=t[7],p=t[8],d=t[9],m=t[10],h=t[11],_=t[12],x=t[13],f=t[14],c=t[15],S=d*f*l-x*m*l+x*u*h-a*f*h-d*u*c+a*m*c,v=_*m*l-p*f*l-_*u*h+o*f*h+p*u*c-o*m*c,M=p*x*l-_*d*l+_*a*h-o*x*h-p*a*c+o*d*c,T=_*d*u-p*x*u-_*a*m+o*x*m+p*a*f-o*d*f,E=e*S+n*v+i*M+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/E;return t[0]=S*R,t[1]=(x*m*s-d*f*s-x*i*h+n*f*h+d*i*c-n*m*c)*R,t[2]=(a*f*s-x*u*s+x*i*l-n*f*l-a*i*c+n*u*c)*R,t[3]=(d*u*s-a*m*s-d*i*l+n*m*l+a*i*h-n*u*h)*R,t[4]=v*R,t[5]=(p*f*s-_*m*s+_*i*h-e*f*h-p*i*c+e*m*c)*R,t[6]=(_*u*s-o*f*s-_*i*l+e*f*l+o*i*c-e*u*c)*R,t[7]=(o*m*s-p*u*s+p*i*l-e*m*l-o*i*h+e*u*h)*R,t[8]=M*R,t[9]=(_*d*s-p*x*s-_*n*h+e*x*h+p*n*c-e*d*c)*R,t[10]=(o*x*s-_*a*s+_*n*l-e*x*l-o*n*c+e*a*c)*R,t[11]=(p*a*s-o*d*s-p*n*l+e*d*l+o*n*h-e*a*h)*R,t[12]=T*R,t[13]=(p*x*i-_*d*i+_*n*m-e*x*m-p*n*f+e*d*f)*R,t[14]=(_*a*i-o*x*i-_*n*u+e*x*u+o*n*f-e*a*f)*R,t[15]=(o*d*i-p*a*i+p*n*u-e*d*u-o*n*m+e*a*m)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,u=t.z,l=s*o,p=s*a;return this.set(l*o+n,l*a-i*u,l*u+i*a,0,l*a+i*u,p*a+n,p*u-i*o,0,l*u-i*a,p*u+i*o,s*u*u+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,u=e._w,l=s+s,p=o+o,d=a+a,m=s*l,h=s*p,_=s*d,x=o*p,f=o*d,c=a*d,S=u*l,v=u*p,M=u*d,T=n.x,E=n.y,R=n.z;return i[0]=(1-(x+c))*T,i[1]=(h+M)*T,i[2]=(_-v)*T,i[3]=0,i[4]=(h-M)*E,i[5]=(1-(m+c))*E,i[6]=(f+S)*E,i[7]=0,i[8]=(_+v)*R,i[9]=(f-S)*R,i[10]=(1-(m+x))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=hi.set(i[0],i[1],i[2]).length();const o=hi.set(i[4],i[5],i[6]).length(),a=hi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Je.copy(this);const l=1/s,p=1/o,d=1/a;return Je.elements[0]*=l,Je.elements[1]*=l,Je.elements[2]*=l,Je.elements[4]*=p,Je.elements[5]*=p,Je.elements[6]*=p,Je.elements[8]*=d,Je.elements[9]*=d,Je.elements[10]*=d,e.setFromRotationMatrix(Je),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=xn){const u=this.elements,l=2*s/(e-t),p=2*s/(n-i),d=(e+t)/(e-t),m=(n+i)/(n-i);let h,_;if(a===xn)h=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Jr)h=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=p,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=h,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=xn){const u=this.elements,l=1/(e-t),p=1/(n-i),d=1/(o-s),m=(e+t)*l,h=(n+i)*p;let _,x;if(a===xn)_=(o+s)*d,x=-2*d;else if(a===Jr)_=s*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=2*l,u[4]=0,u[8]=0,u[12]=-m,u[1]=0,u[5]=2*p,u[9]=0,u[13]=-h,u[2]=0,u[6]=0,u[10]=x,u[14]=-_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const hi=new N,Je=new ce,zh=new N(0,0,0),kh=new N(1,1,1),An=new N,Sr=new N,ze=new N,ba=new ce,Ta=new ti;class on{constructor(t=0,e=0,n=0,i=on.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],u=i[1],l=i[5],p=i[9],d=i[2],m=i[6],h=i[10];switch(e){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(u,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-Wt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,h),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-p,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ba.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ba,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ta.setFromEuler(this),this.setFromQuaternion(Ta,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}on.DEFAULT_ORDER="XYZ";class Xl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Hh=0;const wa=new N,ui=new ti,fn=new ce,yr=new N,Yi=new N,Gh=new N,Vh=new ti,Aa=new N(1,0,0),Ra=new N(0,1,0),Ca=new N(0,0,1),Pa={type:"added"},Wh={type:"removed"},di={type:"childadded",child:null},ws={type:"childremoved",child:null};class xe extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new N,e=new on,n=new ti,i=new N(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ce},normalMatrix:{value:new kt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.multiply(ui),this}rotateOnWorldAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.premultiply(ui),this}rotateX(t){return this.rotateOnAxis(Aa,t)}rotateY(t){return this.rotateOnAxis(Ra,t)}rotateZ(t){return this.rotateOnAxis(Ca,t)}translateOnAxis(t,e){return wa.copy(t).applyQuaternion(this.quaternion),this.position.add(wa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Aa,t)}translateY(t){return this.translateOnAxis(Ra,t)}translateZ(t){return this.translateOnAxis(Ca,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(Yi,yr,this.up):fn.lookAt(yr,Yi,this.up),this.quaternion.setFromRotationMatrix(fn),i&&(fn.extractRotation(i.matrixWorld),ui.setFromRotationMatrix(fn),this.quaternion.premultiply(ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pa),di.child=t,this.dispatchEvent(di),di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wh),ws.child=t,this.dispatchEvent(ws),ws.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pa),di.child=t,this.dispatchEvent(di),di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,t,Gh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,Vh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,u){return a[u.uuid]===void 0&&(a[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const u=a.shapes;if(Array.isArray(u))for(let l=0,p=u.length;l<p;l++){const d=u[l];s(t.shapes,d)}else s(t.shapes,u)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let u=0,l=this.material.length;u<l;u++)a.push(s(t.materials,this.material[u]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const u=this.animations[a];i.animations.push(s(t.animations,u))}}if(e){const a=o(t.geometries),u=o(t.materials),l=o(t.textures),p=o(t.images),d=o(t.shapes),m=o(t.skeletons),h=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),u.length>0&&(n.materials=u),l.length>0&&(n.textures=l),p.length>0&&(n.images=p),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),h.length>0&&(n.animations=h),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){const u=[];for(const l in a){const p=a[l];delete p.metadata,u.push(p)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}xe.DEFAULT_UP=new N(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qe=new N,pn=new N,As=new N,mn=new N,fi=new N,pi=new N,Da=new N,Rs=new N,Cs=new N,Ps=new N,Ds=new oe,Ls=new oe,Is=new oe;class Ye{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Qe.subVectors(t,e),i.cross(Qe);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Qe.subVectors(i,e),pn.subVectors(n,e),As.subVectors(t,e);const o=Qe.dot(Qe),a=Qe.dot(pn),u=Qe.dot(As),l=pn.dot(pn),p=pn.dot(As),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;const m=1/d,h=(l*u-a*p)*m,_=(o*p-a*u)*m;return s.set(1-h-_,_,h)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(t,e,n,i,s,o,a,u){return this.getBarycoord(t,e,n,i,mn)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,mn.x),u.addScaledVector(o,mn.y),u.addScaledVector(a,mn.z),u)}static getInterpolatedAttribute(t,e,n,i,s,o){return Ds.setScalar(0),Ls.setScalar(0),Is.setScalar(0),Ds.fromBufferAttribute(t,e),Ls.fromBufferAttribute(t,n),Is.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ds,s.x),o.addScaledVector(Ls,s.y),o.addScaledVector(Is,s.z),o}static isFrontFacing(t,e,n,i){return Qe.subVectors(n,e),pn.subVectors(t,e),Qe.cross(pn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qe.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),Qe.cross(pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ye.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ye.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Ye.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Ye.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ye.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;fi.subVectors(i,n),pi.subVectors(s,n),Rs.subVectors(t,n);const u=fi.dot(Rs),l=pi.dot(Rs);if(u<=0&&l<=0)return e.copy(n);Cs.subVectors(t,i);const p=fi.dot(Cs),d=pi.dot(Cs);if(p>=0&&d<=p)return e.copy(i);const m=u*d-p*l;if(m<=0&&u>=0&&p<=0)return o=u/(u-p),e.copy(n).addScaledVector(fi,o);Ps.subVectors(t,s);const h=fi.dot(Ps),_=pi.dot(Ps);if(_>=0&&h<=_)return e.copy(s);const x=h*l-u*_;if(x<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(pi,a);const f=p*_-h*d;if(f<=0&&d-p>=0&&h-_>=0)return Da.subVectors(s,i),a=(d-p)/(d-p+(h-_)),e.copy(i).addScaledVector(Da,a);const c=1/(f+x+m);return o=x*c,a=m*c,e.copy(n).addScaledVector(fi,o).addScaledVector(pi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Er={h:0,s:0,l:0};function Us(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=$t.workingColorSpace){if(t=Ko(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Us(o,s,t+1/3),this.g=Us(o,s,t),this.b=Us(o,s,t-1/3)}return $t.toWorkingColorSpace(this,i),this}setStyle(t,e=Oe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){const n=Yl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Sn(t.r),this.g=Sn(t.g),this.b=Sn(t.b),this}copyLinearToSRGB(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return $t.fromWorkingColorSpace(we.copy(this),t),Math.round(Wt(we.r*255,0,255))*65536+Math.round(Wt(we.g*255,0,255))*256+Math.round(Wt(we.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(we.copy(this),e);const n=we.r,i=we.g,s=we.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let u,l;const p=(a+o)/2;if(a===o)u=0,l=0;else{const d=o-a;switch(l=p<=.5?d/(o+a):d/(2-o-a),o){case n:u=(i-s)/d+(i<s?6:0);break;case i:u=(s-n)/d+2;break;case s:u=(n-i)/d+4;break}u/=6}return t.h=u,t.s=l,t.l=p,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(we.copy(this),e),t.r=we.r,t.g=we.g,t.b=we.b,t}getStyle(t=Oe){$t.fromWorkingColorSpace(we.copy(this),t);const e=we.r,n=we.g,i=we.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(Er);const n=nr(Rn.h,Er.h,e),i=nr(Rn.s,Er.s,e),s=nr(Rn.l,Er.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const we=new Dt;Dt.NAMES=Yl;let Xh=0;class ii extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=Mn(),this.name="",this.type="Material",this.blending=Ri,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qs,this.blendDst=to,this.blendEquation=qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Ui,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ga,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=si,this.stencilZFail=si,this.stencilZPass=si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qs&&(n.blendSrc=this.blendSrc),this.blendDst!==to&&(n.blendDst=this.blendDst),this.blendEquation!==qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ui&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ga&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const u=s[a];delete u.metadata,o.push(u)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jo extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new N,br=new At;class sn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bo,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)br.fromBufferAttribute(this,e),br.applyMatrix3(t),this.setXY(e,br.x,br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bo&&(t.usage=this.usage),t}}class ql extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Zl extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ge extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Yh=0;const Xe=new ce,Ns=new xe,mi=new N,ke=new cr,qi=new cr,ye=new N;class Ae extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gl(t)?Zl:ql)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xe.makeRotationFromQuaternion(t),this.applyMatrix4(Xe),this}rotateX(t){return Xe.makeRotationX(t),this.applyMatrix4(Xe),this}rotateY(t){return Xe.makeRotationY(t),this.applyMatrix4(Xe),this}rotateZ(t){return Xe.makeRotationZ(t),this.applyMatrix4(Xe),this}translate(t,e,n){return Xe.makeTranslation(t,e,n),this.applyMatrix4(Xe),this}scale(t,e,n){return Xe.makeScale(t,e,n),this.applyMatrix4(Xe),this}lookAt(t){return Ns.lookAt(t),Ns.updateMatrix(),this.applyMatrix4(Ns.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mi).negate(),this.translate(mi.x,mi.y,mi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];ke.setFromBufferAttribute(s),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,ke.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(ke.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];qi.setFromBufferAttribute(a),this.morphTargetsRelative?(ye.addVectors(ke.min,qi.min),ke.expandByPoint(ye),ye.addVectors(ke.max,qi.max),ke.expandByPoint(ye)):(ke.expandByPoint(qi.min),ke.expandByPoint(qi.max))}ke.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)ye.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ye));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],u=this.morphTargetsRelative;for(let l=0,p=a.count;l<p;l++)ye.fromBufferAttribute(a,l),u&&(mi.fromBufferAttribute(t,l),ye.add(mi)),i=Math.max(i,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],u=[];for(let C=0;C<n.count;C++)a[C]=new N,u[C]=new N;const l=new N,p=new N,d=new N,m=new At,h=new At,_=new At,x=new N,f=new N;function c(C,b,g){l.fromBufferAttribute(n,C),p.fromBufferAttribute(n,b),d.fromBufferAttribute(n,g),m.fromBufferAttribute(s,C),h.fromBufferAttribute(s,b),_.fromBufferAttribute(s,g),p.sub(l),d.sub(l),h.sub(m),_.sub(m);const D=1/(h.x*_.y-_.x*h.y);isFinite(D)&&(x.copy(p).multiplyScalar(_.y).addScaledVector(d,-h.y).multiplyScalar(D),f.copy(d).multiplyScalar(h.x).addScaledVector(p,-_.x).multiplyScalar(D),a[C].add(x),a[b].add(x),a[g].add(x),u[C].add(f),u[b].add(f),u[g].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,b=S.length;C<b;++C){const g=S[C],D=g.start,z=g.count;for(let L=D,I=D+z;L<I;L+=3)c(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const v=new N,M=new N,T=new N,E=new N;function R(C){T.fromBufferAttribute(i,C),E.copy(T);const b=a[C];v.copy(b),v.sub(T.multiplyScalar(T.dot(b))).normalize(),M.crossVectors(E,b);const D=M.dot(u[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,D)}for(let C=0,b=S.length;C<b;++C){const g=S[C],D=g.start,z=g.count;for(let L=D,I=D+z;L<I;L+=3)R(t.getX(L+0)),R(t.getX(L+1)),R(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,h=n.count;m<h;m++)n.setXYZ(m,0,0,0);const i=new N,s=new N,o=new N,a=new N,u=new N,l=new N,p=new N,d=new N;if(t)for(let m=0,h=t.count;m<h;m+=3){const _=t.getX(m+0),x=t.getX(m+1),f=t.getX(m+2);i.fromBufferAttribute(e,_),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),p.subVectors(o,s),d.subVectors(i,s),p.cross(d),a.fromBufferAttribute(n,_),u.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),a.add(p),u.add(p),l.add(p),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,u.x,u.y,u.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let m=0,h=e.count;m<h;m+=3)i.fromBufferAttribute(e,m+0),s.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),p.subVectors(o,s),d.subVectors(i,s),p.cross(d),n.setXYZ(m+0,p.x,p.y,p.z),n.setXYZ(m+1,p.x,p.y,p.z),n.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(a,u){const l=a.array,p=a.itemSize,d=a.normalized,m=new l.constructor(u.length*p);let h=0,_=0;for(let x=0,f=u.length;x<f;x++){a.isInterleavedBufferAttribute?h=u[x]*a.data.stride+a.offset:h=u[x]*p;for(let c=0;c<p;c++)m[_++]=l[h++]}return new sn(m,p,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,i=this.attributes;for(const a in i){const u=i[a],l=t(u,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const u=[],l=s[a];for(let p=0,d=l.length;p<d;p++){const m=l[p],h=t(m,n);u.push(h)}e.morphAttributes[a]=u}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,u=o.length;a<u;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const l in u)u[l]!==void 0&&(t[l]=u[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const u in n){const l=n[u];t.data.attributes[u]=l.toJSON(t.data)}const i={};let s=!1;for(const u in this.morphAttributes){const l=this.morphAttributes[u],p=[];for(let d=0,m=l.length;d<m;d++){const h=l[d];p.push(h.toJSON(t.data))}p.length>0&&(i[u]=p,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const p=i[l];this.setAttribute(l,p.clone(e))}const s=t.morphAttributes;for(const l in s){const p=[],d=s[l];for(let m=0,h=d.length;m<h;m++)p.push(d[m].clone(e));this.morphAttributes[l]=p}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,p=o.length;l<p;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const La=new ce,Gn=new $o,Tr=new os,Ia=new N,wr=new N,Ar=new N,Rr=new N,Fs=new N,Cr=new N,Ua=new N,Pr=new N;class Xt extends xe{constructor(t=new Ae,e=new Jo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Cr.set(0,0,0);for(let u=0,l=s.length;u<l;u++){const p=a[u],d=s[u];p!==0&&(Fs.fromBufferAttribute(d,t),o?Cr.addScaledVector(Fs,p):Cr.addScaledVector(Fs.sub(e),p))}e.add(Cr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(s),Gn.copy(t.ray).recast(t.near),!(Tr.containsPoint(Gn.origin)===!1&&(Gn.intersectSphere(Tr,Ia)===null||Gn.origin.distanceToSquared(Ia)>(t.far-t.near)**2))&&(La.copy(s).invert(),Gn.copy(t.ray).applyMatrix4(La),!(n.boundingBox!==null&&Gn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gn)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,u=s.attributes.position,l=s.attributes.uv,p=s.attributes.uv1,d=s.attributes.normal,m=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=m.length;_<x;_++){const f=m[_],c=o[f.materialIndex],S=Math.max(f.start,h.start),v=Math.min(a.count,Math.min(f.start+f.count,h.start+h.count));for(let M=S,T=v;M<T;M+=3){const E=a.getX(M),R=a.getX(M+1),C=a.getX(M+2);i=Dr(this,c,t,n,l,p,d,E,R,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{const _=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let f=_,c=x;f<c;f+=3){const S=a.getX(f),v=a.getX(f+1),M=a.getX(f+2);i=Dr(this,o,t,n,l,p,d,S,v,M),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}else if(u!==void 0)if(Array.isArray(o))for(let _=0,x=m.length;_<x;_++){const f=m[_],c=o[f.materialIndex],S=Math.max(f.start,h.start),v=Math.min(u.count,Math.min(f.start+f.count,h.start+h.count));for(let M=S,T=v;M<T;M+=3){const E=M,R=M+1,C=M+2;i=Dr(this,c,t,n,l,p,d,E,R,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{const _=Math.max(0,h.start),x=Math.min(u.count,h.start+h.count);for(let f=_,c=x;f<c;f+=3){const S=f,v=f+1,M=f+2;i=Dr(this,o,t,n,l,p,d,S,v,M),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}}}function qh(r,t,e,n,i,s,o,a){let u;if(t.side===Le?u=n.intersectTriangle(o,s,i,!0,a):u=n.intersectTriangle(i,s,o,t.side===Nn,a),u===null)return null;Pr.copy(a),Pr.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Pr);return l<e.near||l>e.far?null:{distance:l,point:Pr.clone(),object:r}}function Dr(r,t,e,n,i,s,o,a,u,l){r.getVertexPosition(a,wr),r.getVertexPosition(u,Ar),r.getVertexPosition(l,Rr);const p=qh(r,t,e,n,wr,Ar,Rr,Ua);if(p){const d=new N;Ye.getBarycoord(Ua,wr,Ar,Rr,d),i&&(p.uv=Ye.getInterpolatedAttribute(i,a,u,l,d,new At)),s&&(p.uv1=Ye.getInterpolatedAttribute(s,a,u,l,d,new At)),o&&(p.normal=Ye.getInterpolatedAttribute(o,a,u,l,d,new N),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const m={a,b:u,c:l,normal:new N,materialIndex:0};Ye.getNormal(wr,Ar,Rr,m.normal),p.face=m,p.barycoord=d}return p}class De extends Ae{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const u=[],l=[],p=[],d=[];let m=0,h=0;_("z","y","x",-1,-1,n,e,t,o,s,0),_("z","y","x",1,-1,n,e,-t,o,s,1),_("x","z","y",1,1,t,n,e,i,o,2),_("x","z","y",1,-1,t,n,-e,i,o,3),_("x","y","z",1,-1,t,e,n,i,s,4),_("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(u),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(p,3)),this.setAttribute("uv",new ge(d,2));function _(x,f,c,S,v,M,T,E,R,C,b){const g=M/R,D=T/C,z=M/2,L=T/2,I=E/2,H=R+1,B=C+1;let U=0,O=0;const Z=new N;for(let j=0;j<B;j++){const ht=j*D-L;for(let ot=0;ot<H;ot++){const it=ot*g-z;Z[x]=it*S,Z[f]=ht*v,Z[c]=I,l.push(Z.x,Z.y,Z.z),Z[x]=0,Z[f]=0,Z[c]=E>0?1:-1,p.push(Z.x,Z.y,Z.z),d.push(ot/R),d.push(1-j/C),U+=1}}for(let j=0;j<C;j++)for(let ht=0;ht<R;ht++){const ot=m+ht+H*j,it=m+ht+H*(j+1),q=m+(ht+1)+H*(j+1),J=m+(ht+1)+H*j;u.push(ot,it,J),u.push(it,q,J),O+=6}a.addGroup(h,O,b),h+=O,m+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ki(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Pe(r){const t={};for(let e=0;e<r.length;e++){const n=ki(r[e]);for(const i in n)t[i]=n[i]}return t}function Zh(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function jl(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const jh={clone:ki,merge:Pe};var Kh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$h=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kh,this.fragmentShader=$h,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ki(t.uniforms),this.uniformsGroups=Zh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Kl extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cn=new N,Na=new At,Fa=new At;class He extends Kl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z)}getViewSize(t,e){return this.getViewBounds(t,Na,Fa),e.subVectors(Fa,Na)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(er*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const u=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/u,e-=o.offsetY*n/l,i*=o.width/u,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _i=-90,gi=1;class Jh extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new He(_i,gi,t,e);i.layers=this.layers,this.add(i);const s=new He(_i,gi,t,e);s.layers=this.layers,this.add(s);const o=new He(_i,gi,t,e);o.layers=this.layers,this.add(o);const a=new He(_i,gi,t,e);a.layers=this.layers,this.add(a);const u=new He(_i,gi,t,e);u.layers=this.layers,this.add(u);const l=new He(_i,gi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,u]=e;for(const l of e)this.remove(l);if(t===xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,u,l,p]=this.children,d=t.getRenderTarget(),m=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,u),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,p),t.setRenderTarget(d,m,h),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class $l extends Ie{constructor(t,e,n,i,s,o,a,u,l,p){t=t!==void 0?t:[],e=e!==void 0?e:Ni,super(t,e,n,i,s,o,a,u,l,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qh extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new $l(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new De(5,5,5),s=new En({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:Ln});s.uniforms.tEquirect.value=e;const o=new Xt(i,s),a=e.minFilter;return e.minFilter===Kn&&(e.minFilter=cn),new Jh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class Qo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new Qo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class tu extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class eu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bo,this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ce=new N;class ts{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=tn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=tn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=tn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=tn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array),s=ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ts(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Jl extends ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let vi;const Zi=new N,xi=new N,Mi=new N,Si=new At,ji=new At,Ql=new ce,Lr=new N,Ki=new N,Ir=new N,Oa=new At,Os=new At,Ba=new At;class nu extends xe{constructor(t=new Jl){if(super(),this.isSprite=!0,this.type="Sprite",vi===void 0){vi=new Ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new eu(e,5);vi.setIndex([0,1,2,0,2,3]),vi.setAttribute("position",new ts(n,3,0,!1)),vi.setAttribute("uv",new ts(n,2,3,!1))}this.geometry=vi,this.material=t,this.center=new At(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xi.setFromMatrixScale(this.matrixWorld),Ql.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Mi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xi.multiplyScalar(-Mi.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;Ur(Lr.set(-.5,-.5,0),Mi,o,xi,i,s),Ur(Ki.set(.5,-.5,0),Mi,o,xi,i,s),Ur(Ir.set(.5,.5,0),Mi,o,xi,i,s),Oa.set(0,0),Os.set(1,0),Ba.set(1,1);let a=t.ray.intersectTriangle(Lr,Ki,Ir,!1,Zi);if(a===null&&(Ur(Ki.set(-.5,.5,0),Mi,o,xi,i,s),Os.set(0,1),a=t.ray.intersectTriangle(Lr,Ir,Ki,!1,Zi),a===null))return;const u=t.ray.origin.distanceTo(Zi);u<t.near||u>t.far||e.push({distance:u,point:Zi.clone(),uv:Ye.getInterpolation(Zi,Lr,Ki,Ir,Oa,Os,Ba,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ur(r,t,e,n,i,s){Si.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(ji.x=s*Si.x-i*Si.y,ji.y=i*Si.x+s*Si.y):ji.copy(Si),r.copy(t),r.x+=ji.x,r.y+=ji.y,r.applyMatrix4(Ql)}const Bs=new N,iu=new N,ru=new kt;class Pn{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Bs.subVectors(n,e).cross(iu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Bs),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ru.getNormalMatrix(t),i=this.coplanarPoint(Bs).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vn=new os,Nr=new N;class ta{constructor(t=new Pn,e=new Pn,n=new Pn,i=new Pn,s=new Pn,o=new Pn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xn){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],u=i[3],l=i[4],p=i[5],d=i[6],m=i[7],h=i[8],_=i[9],x=i[10],f=i[11],c=i[12],S=i[13],v=i[14],M=i[15];if(n[0].setComponents(u-s,m-l,f-h,M-c).normalize(),n[1].setComponents(u+s,m+l,f+h,M+c).normalize(),n[2].setComponents(u+o,m+p,f+_,M+S).normalize(),n[3].setComponents(u-o,m-p,f-_,M-S).normalize(),n[4].setComponents(u-a,m-d,f-x,M-v).normalize(),e===xn)n[5].setComponents(u+a,m+d,f+x,M+v).normalize();else if(e===Jr)n[5].setComponents(a,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vn)}intersectsSprite(t){return Vn.center.set(0,0,0),Vn.radius=.7071067811865476,Vn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Nr.x=i.normal.x>0?t.max.x:t.min.x,Nr.y=i.normal.y>0?t.max.y:t.min.y,Nr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zo extends ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const es=new N,ns=new N,za=new ce,$i=new $o,Fr=new os,zs=new N,ka=new N;class ks extends xe{constructor(t=new Ae,e=new zo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)es.fromBufferAttribute(e,i-1),ns.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=es.distanceTo(ns);t.setAttribute("lineDistance",new ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(i),Fr.radius+=s,t.ray.intersectsSphere(Fr)===!1)return;za.copy(i).invert(),$i.copy(t.ray).applyMatrix4(za);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=a*a,l=this.isLineSegments?2:1,p=n.index,m=n.attributes.position;if(p!==null){const h=Math.max(0,o.start),_=Math.min(p.count,o.start+o.count);for(let x=h,f=_-1;x<f;x+=l){const c=p.getX(x),S=p.getX(x+1),v=Or(this,t,$i,u,c,S);v&&e.push(v)}if(this.isLineLoop){const x=p.getX(_-1),f=p.getX(h),c=Or(this,t,$i,u,x,f);c&&e.push(c)}}else{const h=Math.max(0,o.start),_=Math.min(m.count,o.start+o.count);for(let x=h,f=_-1;x<f;x+=l){const c=Or(this,t,$i,u,x,x+1);c&&e.push(c)}if(this.isLineLoop){const x=Or(this,t,$i,u,_-1,h);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Or(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(es.fromBufferAttribute(o,i),ns.fromBufferAttribute(o,s),e.distanceSqToSegment(es,ns,zs,ka)>n)return;zs.applyMatrix4(r.matrixWorld);const u=t.ray.origin.distanceTo(zs);if(!(u<t.near||u>t.far))return{distance:u,point:ka.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}class pe extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}class tc extends Ie{constructor(t,e,n,i,s,o,a,u,l){super(t,e,n,i,s,o,a,u,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ec extends Ie{constructor(t,e,n,i,s,o,a,u,l,p=Ci){if(p!==Ci&&p!==Bi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&p===Ci&&(n=Jn),n===void 0&&p===Bi&&(n=Oi),super(null,i,s,o,a,u,p,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:rn,this.minFilter=u!==void 0?u:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ge extends Ae{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:u};const l=this;i=Math.floor(i),s=Math.floor(s);const p=[],d=[],m=[],h=[];let _=0;const x=[],f=n/2;let c=0;S(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(p),this.setAttribute("position",new ge(d,3)),this.setAttribute("normal",new ge(m,3)),this.setAttribute("uv",new ge(h,2));function S(){const M=new N,T=new N;let E=0;const R=(e-t)/n;for(let C=0;C<=s;C++){const b=[],g=C/s,D=g*(e-t)+t;for(let z=0;z<=i;z++){const L=z/i,I=L*u+a,H=Math.sin(I),B=Math.cos(I);T.x=D*H,T.y=-g*n+f,T.z=D*B,d.push(T.x,T.y,T.z),M.set(H,R,B).normalize(),m.push(M.x,M.y,M.z),h.push(L,1-g),b.push(_++)}x.push(b)}for(let C=0;C<i;C++)for(let b=0;b<s;b++){const g=x[b][C],D=x[b+1][C],z=x[b+1][C+1],L=x[b][C+1];(t>0||b!==0)&&(p.push(g,D,L),E+=3),(e>0||b!==s-1)&&(p.push(D,z,L),E+=3)}l.addGroup(c,E,0),c+=E}function v(M){const T=_,E=new At,R=new N;let C=0;const b=M===!0?t:e,g=M===!0?1:-1;for(let z=1;z<=i;z++)d.push(0,f*g,0),m.push(0,g,0),h.push(.5,.5),_++;const D=_;for(let z=0;z<=i;z++){const I=z/i*u+a,H=Math.cos(I),B=Math.sin(I);R.x=b*B,R.y=f*g,R.z=b*H,d.push(R.x,R.y,R.z),m.push(0,g,0),E.x=H*.5+.5,E.y=B*.5*g+.5,h.push(E.x,E.y),_++}for(let z=0;z<i;z++){const L=T+z,I=D+z;M===!0?p.push(I,I+1,L):p.push(I+1,I,L),C+=3}l.addGroup(c,C,M===!0?1:2),c+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ar extends Ge{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ar(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ea extends Ae{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),l(n),p(),this.setAttribute("position",new ge(s,3)),this.setAttribute("normal",new ge(s.slice(),3)),this.setAttribute("uv",new ge(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const v=new N,M=new N,T=new N;for(let E=0;E<e.length;E+=3)h(e[E+0],v),h(e[E+1],M),h(e[E+2],T),u(v,M,T,S)}function u(S,v,M,T){const E=T+1,R=[];for(let C=0;C<=E;C++){R[C]=[];const b=S.clone().lerp(M,C/E),g=v.clone().lerp(M,C/E),D=E-C;for(let z=0;z<=D;z++)z===0&&C===E?R[C][z]=b:R[C][z]=b.clone().lerp(g,z/D)}for(let C=0;C<E;C++)for(let b=0;b<2*(E-C)-1;b++){const g=Math.floor(b/2);b%2===0?(m(R[C][g+1]),m(R[C+1][g]),m(R[C][g])):(m(R[C][g+1]),m(R[C+1][g+1]),m(R[C+1][g]))}}function l(S){const v=new N;for(let M=0;M<s.length;M+=3)v.x=s[M+0],v.y=s[M+1],v.z=s[M+2],v.normalize().multiplyScalar(S),s[M+0]=v.x,s[M+1]=v.y,s[M+2]=v.z}function p(){const S=new N;for(let v=0;v<s.length;v+=3){S.x=s[v+0],S.y=s[v+1],S.z=s[v+2];const M=f(S)/2/Math.PI+.5,T=c(S)/Math.PI+.5;o.push(M,1-T)}_(),d()}function d(){for(let S=0;S<o.length;S+=6){const v=o[S+0],M=o[S+2],T=o[S+4],E=Math.max(v,M,T),R=Math.min(v,M,T);E>.9&&R<.1&&(v<.2&&(o[S+0]+=1),M<.2&&(o[S+2]+=1),T<.2&&(o[S+4]+=1))}}function m(S){s.push(S.x,S.y,S.z)}function h(S,v){const M=S*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function _(){const S=new N,v=new N,M=new N,T=new N,E=new At,R=new At,C=new At;for(let b=0,g=0;b<s.length;b+=9,g+=6){S.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),M.set(s[b+6],s[b+7],s[b+8]),E.set(o[g+0],o[g+1]),R.set(o[g+2],o[g+3]),C.set(o[g+4],o[g+5]),T.copy(S).add(v).add(M).divideScalar(3);const D=f(T);x(E,g+0,S,D),x(R,g+2,v,D),x(C,g+4,M,D)}}function x(S,v,M,T){T<0&&S.x===1&&(o[v]=S.x-1),M.x===0&&M.z===0&&(o[v]=T/2/Math.PI+.5)}function f(S){return Math.atan2(S.z,-S.x)}function c(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ea(t.vertices,t.indices,t.radius,t.details)}}class ir extends ea{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ir(t.radius,t.detail)}}class hr extends Ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),u=Math.floor(i),l=a+1,p=u+1,d=t/a,m=e/u,h=[],_=[],x=[],f=[];for(let c=0;c<p;c++){const S=c*m-o;for(let v=0;v<l;v++){const M=v*d-s;_.push(M,-S,0),x.push(0,0,1),f.push(v/a),f.push(1-c/u)}}for(let c=0;c<u;c++)for(let S=0;S<a;S++){const v=S+l*c,M=S+l*(c+1),T=S+1+l*(c+1),E=S+1+l*c;h.push(v,M,E),h.push(M,T,E)}this.setIndex(h),this.setAttribute("position",new ge(_,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.width,t.height,t.widthSegments,t.heightSegments)}}class as extends Ae{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const u=Math.min(o+a,Math.PI);let l=0;const p=[],d=new N,m=new N,h=[],_=[],x=[],f=[];for(let c=0;c<=n;c++){const S=[],v=c/n;let M=0;c===0&&o===0?M=.5/e:c===n&&u===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){const E=T/e;d.x=-t*Math.cos(i+E*s)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(i+E*s)*Math.sin(o+v*a),_.push(d.x,d.y,d.z),m.copy(d).normalize(),x.push(m.x,m.y,m.z),f.push(E+M,1-v),S.push(l++)}p.push(S)}for(let c=0;c<n;c++)for(let S=0;S<e;S++){const v=p[c][S+1],M=p[c][S],T=p[c+1][S],E=p[c+1][S+1];(c!==0||o>0)&&h.push(v,M,E),(c!==n-1||u<Math.PI)&&h.push(M,T,E)}this.setIndex(h),this.setAttribute("position",new ge(_,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new as(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class is extends Ae{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],u=[],l=[],p=new N,d=new N,m=new N;for(let h=0;h<=n;h++)for(let _=0;_<=i;_++){const x=_/i*s,f=h/n*Math.PI*2;d.x=(t+e*Math.cos(f))*Math.cos(x),d.y=(t+e*Math.cos(f))*Math.sin(x),d.z=e*Math.sin(f),a.push(d.x,d.y,d.z),p.x=t*Math.cos(x),p.y=t*Math.sin(x),m.subVectors(d,p).normalize(),u.push(m.x,m.y,m.z),l.push(_/i),l.push(h/n)}for(let h=1;h<=n;h++)for(let _=1;_<=i;_++){const x=(i+1)*h+_-1,f=(i+1)*(h-1)+_-1,c=(i+1)*(h-1)+_,S=(i+1)*h+_;o.push(x,f,S),o.push(f,c,S)}this.setIndex(o),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new is(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class wt extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Br extends wt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class su extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ou extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ls extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class au extends ls{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Hs=new ce,Ha=new N,Ga=new N;class nc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ta,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ha.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ha),Ga.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ga),e.updateMatrixWorld(),Hs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hs),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hs)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Va=new ce,Ji=new N,Gs=new N;class lu extends nc{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ji.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ji),Gs.copy(n.position),Gs.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Gs),n.updateMatrixWorld(),i.makeTranslation(-Ji.x,-Ji.y,-Ji.z),Va.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Va)}}class cu extends ls{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new lu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ic extends Kl{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,u=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=p*this.view.offsetY,u=a-p*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class hu extends nc{constructor(){super(new ic(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wa extends ls{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new hu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class uu extends ls{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class du extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Xa{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Wt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Wt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class fu extends ni{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Ya(r,t,e,n){const i=pu(n);switch(e){case Il:return r*t;case Nl:return r*t;case Fl:return r*t*2;case Ol:return r*t/i.components*i.byteLength;case qo:return r*t/i.components*i.byteLength;case Bl:return r*t*2/i.components*i.byteLength;case Zo:return r*t*2/i.components*i.byteLength;case Ul:return r*t*3/i.components*i.byteLength;case nn:return r*t*4/i.components*i.byteLength;case jo:return r*t*4/i.components*i.byteLength;case Wr:case Xr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Yr:case qr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case fo:case mo:return Math.max(r,16)*Math.max(t,8)/4;case uo:case po:return Math.max(r,8)*Math.max(t,8)/2;case _o:case go:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case vo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Mo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case So:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case yo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case bo:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case To:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case wo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Co:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Po:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Do:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Lo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Zr:case Io:case Uo:return Math.ceil(r/4)*Math.ceil(t/4)*16;case zl:case No:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Fo:case Oo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pu(r){switch(r){case yn:case Pl:return{byteLength:1,components:1};case sr:case Dl:case lr:return{byteLength:2,components:1};case Xo:case Yo:return{byteLength:2,components:4};case Jn:case Wo:case vn:return{byteLength:4,components:1};case Ll:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vo);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rc(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function mu(r){const t=new WeakMap;function e(a,u){const l=a.array,p=a.usage,d=l.byteLength,m=r.createBuffer();r.bindBuffer(u,m),r.bufferData(u,l,p),a.onUploadCallback();let h;if(l instanceof Float32Array)h=r.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=r.HALF_FLOAT:h=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=r.SHORT;else if(l instanceof Uint32Array)h=r.UNSIGNED_INT;else if(l instanceof Int32Array)h=r.INT;else if(l instanceof Int8Array)h=r.BYTE;else if(l instanceof Uint8Array)h=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,u,l){const p=u.array,d=u.updateRanges;if(r.bindBuffer(l,a),d.length===0)r.bufferSubData(l,0,p);else{d.sort((h,_)=>h.start-_.start);let m=0;for(let h=1;h<d.length;h++){const _=d[m],x=d[h];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++m,d[m]=x)}d.length=m+1;for(let h=0,_=d.length;h<_;h++){const x=d[h];r.bufferSubData(l,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count)}u.clearUpdateRanges()}u.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const u=t.get(a);u&&(r.deleteBuffer(u.buffer),t.delete(a))}function o(a,u){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const p=t.get(a);(!p||p.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,u));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,u),l.version=a.version}}return{get:i,remove:s,update:o}}var _u=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gu=`#ifdef USE_ALPHAHASH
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
#endif`,vu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Su=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yu=`#ifdef USE_AOMAP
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
#endif`,Eu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bu=`#ifdef USE_BATCHING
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
#endif`,Tu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Au=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ru=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cu=`#ifdef USE_IRIDESCENCE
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
#endif`,Pu=`#ifdef USE_BUMPMAP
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
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ou=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zu=`#define PI 3.141592653589793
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
} // validated`,ku=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hu=`vec3 transformedNormal = objectNormal;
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
#endif`,Gu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yu="gl_FragColor = linearToOutputTexel( gl_FragColor );",qu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zu=`#ifdef USE_ENVMAP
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
#endif`,ju=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ku=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ju=`#ifdef USE_ENVMAP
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
#endif`,Qu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,td=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ed=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,id=`#ifdef USE_GRADIENTMAP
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
}`,rd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ad=`uniform bool receiveShadow;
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
#endif`,ld=`#ifdef USE_ENVMAP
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
#endif`,cd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ud=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fd=`PhysicalMaterial material;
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
#endif`,pd=`struct PhysicalMaterial {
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
}`,md=`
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
#endif`,_d=`#if defined( RE_IndirectDiffuse )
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
#endif`,gd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Md=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ed=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Td=`#if defined( USE_POINTS_UV )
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
#endif`,wd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ad=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dd=`#ifdef USE_MORPHTARGETS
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
#endif`,Ld=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Id=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ud=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Od=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bd=`#ifdef USE_NORMALMAP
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
#endif`,zd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$d=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tf=`float getShadowMask() {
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
}`,ef=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nf=`#ifdef USE_SKINNING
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
#endif`,rf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sf=`#ifdef USE_SKINNING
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
#endif`,of=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,af=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hf=`#ifdef USE_TRANSMISSION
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
#endif`,uf=`#ifdef USE_TRANSMISSION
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _f=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gf=`uniform sampler2D t2D;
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
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yf=`#include <common>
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
}`,Ef=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,bf=`#define DISTANCE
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
}`,Tf=`#define DISTANCE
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
}`,wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Af=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rf=`uniform float scale;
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
}`,Cf=`uniform vec3 diffuse;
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
}`,Pf=`#include <common>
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
}`,Df=`uniform vec3 diffuse;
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
}`,Lf=`#define LAMBERT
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
}`,If=`#define LAMBERT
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
}`,Uf=`#define MATCAP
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
}`,Nf=`#define MATCAP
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
}`,Ff=`#define NORMAL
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
}`,Of=`#define NORMAL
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
}`,Bf=`#define PHONG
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
}`,zf=`#define PHONG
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
}`,kf=`#define STANDARD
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
}`,Hf=`#define STANDARD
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
}`,Gf=`#define TOON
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
}`,Vf=`#define TOON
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
}`,Wf=`uniform float size;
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
}`,Xf=`uniform vec3 diffuse;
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
}`,Yf=`#include <common>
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
}`,qf=`uniform vec3 color;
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
}`,Zf=`uniform float rotation;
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
}`,jf=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:_u,alphahash_pars_fragment:gu,alphamap_fragment:vu,alphamap_pars_fragment:xu,alphatest_fragment:Mu,alphatest_pars_fragment:Su,aomap_fragment:yu,aomap_pars_fragment:Eu,batching_pars_vertex:bu,batching_vertex:Tu,begin_vertex:wu,beginnormal_vertex:Au,bsdfs:Ru,iridescence_fragment:Cu,bumpmap_pars_fragment:Pu,clipping_planes_fragment:Du,clipping_planes_pars_fragment:Lu,clipping_planes_pars_vertex:Iu,clipping_planes_vertex:Uu,color_fragment:Nu,color_pars_fragment:Fu,color_pars_vertex:Ou,color_vertex:Bu,common:zu,cube_uv_reflection_fragment:ku,defaultnormal_vertex:Hu,displacementmap_pars_vertex:Gu,displacementmap_vertex:Vu,emissivemap_fragment:Wu,emissivemap_pars_fragment:Xu,colorspace_fragment:Yu,colorspace_pars_fragment:qu,envmap_fragment:Zu,envmap_common_pars_fragment:ju,envmap_pars_fragment:Ku,envmap_pars_vertex:$u,envmap_physical_pars_fragment:ld,envmap_vertex:Ju,fog_vertex:Qu,fog_pars_vertex:td,fog_fragment:ed,fog_pars_fragment:nd,gradientmap_pars_fragment:id,lightmap_pars_fragment:rd,lights_lambert_fragment:sd,lights_lambert_pars_fragment:od,lights_pars_begin:ad,lights_toon_fragment:cd,lights_toon_pars_fragment:hd,lights_phong_fragment:ud,lights_phong_pars_fragment:dd,lights_physical_fragment:fd,lights_physical_pars_fragment:pd,lights_fragment_begin:md,lights_fragment_maps:_d,lights_fragment_end:gd,logdepthbuf_fragment:vd,logdepthbuf_pars_fragment:xd,logdepthbuf_pars_vertex:Md,logdepthbuf_vertex:Sd,map_fragment:yd,map_pars_fragment:Ed,map_particle_fragment:bd,map_particle_pars_fragment:Td,metalnessmap_fragment:wd,metalnessmap_pars_fragment:Ad,morphinstance_vertex:Rd,morphcolor_vertex:Cd,morphnormal_vertex:Pd,morphtarget_pars_vertex:Dd,morphtarget_vertex:Ld,normal_fragment_begin:Id,normal_fragment_maps:Ud,normal_pars_fragment:Nd,normal_pars_vertex:Fd,normal_vertex:Od,normalmap_pars_fragment:Bd,clearcoat_normal_fragment_begin:zd,clearcoat_normal_fragment_maps:kd,clearcoat_pars_fragment:Hd,iridescence_pars_fragment:Gd,opaque_fragment:Vd,packing:Wd,premultiplied_alpha_fragment:Xd,project_vertex:Yd,dithering_fragment:qd,dithering_pars_fragment:Zd,roughnessmap_fragment:jd,roughnessmap_pars_fragment:Kd,shadowmap_pars_fragment:$d,shadowmap_pars_vertex:Jd,shadowmap_vertex:Qd,shadowmask_pars_fragment:tf,skinbase_vertex:ef,skinning_pars_vertex:nf,skinning_vertex:rf,skinnormal_vertex:sf,specularmap_fragment:of,specularmap_pars_fragment:af,tonemapping_fragment:lf,tonemapping_pars_fragment:cf,transmission_fragment:hf,transmission_pars_fragment:uf,uv_pars_fragment:df,uv_pars_vertex:ff,uv_vertex:pf,worldpos_vertex:mf,background_vert:_f,background_frag:gf,backgroundCube_vert:vf,backgroundCube_frag:xf,cube_vert:Mf,cube_frag:Sf,depth_vert:yf,depth_frag:Ef,distanceRGBA_vert:bf,distanceRGBA_frag:Tf,equirect_vert:wf,equirect_frag:Af,linedashed_vert:Rf,linedashed_frag:Cf,meshbasic_vert:Pf,meshbasic_frag:Df,meshlambert_vert:Lf,meshlambert_frag:If,meshmatcap_vert:Uf,meshmatcap_frag:Nf,meshnormal_vert:Ff,meshnormal_frag:Of,meshphong_vert:Bf,meshphong_frag:zf,meshphysical_vert:kf,meshphysical_frag:Hf,meshtoon_vert:Gf,meshtoon_frag:Vf,points_vert:Wf,points_frag:Xf,shadow_vert:Yf,shadow_frag:qf,sprite_vert:Zf,sprite_frag:jf},ut={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},ln={basic:{uniforms:Pe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Pe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Pe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Pe([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Pe([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Pe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Pe([ut.points,ut.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Pe([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Pe([ut.common,ut.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Pe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Pe([ut.sprite,ut.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Pe([ut.common,ut.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Pe([ut.lights,ut.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};ln.physical={uniforms:Pe([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const zr={r:0,b:0,g:0},Wn=new on,Kf=new ce;function $f(r,t,e,n,i,s,o){const a=new Dt(0);let u=s===!0?0:1,l,p,d=null,m=0,h=null;function _(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?e:t).get(M)),M}function x(v){let M=!1;const T=_(v);T===null?c(a,u):T&&T.isColor&&(c(T,1),M=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function f(v,M){const T=_(M);T&&(T.isCubeTexture||T.mapping===ss)?(p===void 0&&(p=new Xt(new De(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:ki(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(E,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(p)),Wn.copy(M.backgroundRotation),Wn.x*=-1,Wn.y*=-1,Wn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Wn.y*=-1,Wn.z*=-1),p.material.uniforms.envMap.value=T,p.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Kf.makeRotationFromEuler(Wn)),p.material.toneMapped=$t.getTransfer(T.colorSpace)!==re,(d!==T||m!==T.version||h!==r.toneMapping)&&(p.material.needsUpdate=!0,d=T,m=T.version,h=r.toneMapping),p.layers.enableAll(),v.unshift(p,p.geometry,p.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Xt(new hr(2,2),new En({name:"BackgroundMaterial",uniforms:ki(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=$t.getTransfer(T.colorSpace)!==re,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||m!==T.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,d=T,m=T.version,h=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function c(v,M){v.getRGB(zr,jl(r)),n.buffers.color.setClear(zr.r,zr.g,zr.b,M,o)}function S(){p!==void 0&&(p.geometry.dispose(),p.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),u=M,c(a,u)},getClearAlpha:function(){return u},setClearAlpha:function(v){u=v,c(a,u)},render:x,addToRenderList:f,dispose:S}}function Jf(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=m(null);let s=i,o=!1;function a(g,D,z,L,I){let H=!1;const B=d(L,z,D);s!==B&&(s=B,l(s.object)),H=h(g,L,z,I),H&&_(g,L,z,I),I!==null&&t.update(I,r.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(g,D,z,L),I!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function u(){return r.createVertexArray()}function l(g){return r.bindVertexArray(g)}function p(g){return r.deleteVertexArray(g)}function d(g,D,z){const L=z.wireframe===!0;let I=n[g.id];I===void 0&&(I={},n[g.id]=I);let H=I[D.id];H===void 0&&(H={},I[D.id]=H);let B=H[L];return B===void 0&&(B=m(u()),H[L]=B),B}function m(g){const D=[],z=[],L=[];for(let I=0;I<e;I++)D[I]=0,z[I]=0,L[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:L,object:g,attributes:{},index:null}}function h(g,D,z,L){const I=s.attributes,H=D.attributes;let B=0;const U=z.getAttributes();for(const O in U)if(U[O].location>=0){const j=I[O];let ht=H[O];if(ht===void 0&&(O==="instanceMatrix"&&g.instanceMatrix&&(ht=g.instanceMatrix),O==="instanceColor"&&g.instanceColor&&(ht=g.instanceColor)),j===void 0||j.attribute!==ht||ht&&j.data!==ht.data)return!0;B++}return s.attributesNum!==B||s.index!==L}function _(g,D,z,L){const I={},H=D.attributes;let B=0;const U=z.getAttributes();for(const O in U)if(U[O].location>=0){let j=H[O];j===void 0&&(O==="instanceMatrix"&&g.instanceMatrix&&(j=g.instanceMatrix),O==="instanceColor"&&g.instanceColor&&(j=g.instanceColor));const ht={};ht.attribute=j,j&&j.data&&(ht.data=j.data),I[O]=ht,B++}s.attributes=I,s.attributesNum=B,s.index=L}function x(){const g=s.newAttributes;for(let D=0,z=g.length;D<z;D++)g[D]=0}function f(g){c(g,0)}function c(g,D){const z=s.newAttributes,L=s.enabledAttributes,I=s.attributeDivisors;z[g]=1,L[g]===0&&(r.enableVertexAttribArray(g),L[g]=1),I[g]!==D&&(r.vertexAttribDivisor(g,D),I[g]=D)}function S(){const g=s.newAttributes,D=s.enabledAttributes;for(let z=0,L=D.length;z<L;z++)D[z]!==g[z]&&(r.disableVertexAttribArray(z),D[z]=0)}function v(g,D,z,L,I,H,B){B===!0?r.vertexAttribIPointer(g,D,z,I,H):r.vertexAttribPointer(g,D,z,L,I,H)}function M(g,D,z,L){x();const I=L.attributes,H=z.getAttributes(),B=D.defaultAttributeValues;for(const U in H){const O=H[U];if(O.location>=0){let Z=I[U];if(Z===void 0&&(U==="instanceMatrix"&&g.instanceMatrix&&(Z=g.instanceMatrix),U==="instanceColor"&&g.instanceColor&&(Z=g.instanceColor)),Z!==void 0){const j=Z.normalized,ht=Z.itemSize,ot=t.get(Z);if(ot===void 0)continue;const it=ot.buffer,q=ot.type,J=ot.bytesPerElement,at=q===r.INT||q===r.UNSIGNED_INT||Z.gpuType===Wo;if(Z.isInterleavedBufferAttribute){const K=Z.data,st=K.stride,bt=Z.offset;if(K.isInstancedInterleavedBuffer){for(let Bt=0;Bt<O.locationSize;Bt++)c(O.location+Bt,K.meshPerAttribute);g.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Bt=0;Bt<O.locationSize;Bt++)f(O.location+Bt);r.bindBuffer(r.ARRAY_BUFFER,it);for(let Bt=0;Bt<O.locationSize;Bt++)v(O.location+Bt,ht/O.locationSize,q,j,st*J,(bt+ht/O.locationSize*Bt)*J,at)}else{if(Z.isInstancedBufferAttribute){for(let K=0;K<O.locationSize;K++)c(O.location+K,Z.meshPerAttribute);g.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let K=0;K<O.locationSize;K++)f(O.location+K);r.bindBuffer(r.ARRAY_BUFFER,it);for(let K=0;K<O.locationSize;K++)v(O.location+K,ht/O.locationSize,q,j,ht*J,ht/O.locationSize*K*J,at)}}else if(B!==void 0){const j=B[U];if(j!==void 0)switch(j.length){case 2:r.vertexAttrib2fv(O.location,j);break;case 3:r.vertexAttrib3fv(O.location,j);break;case 4:r.vertexAttrib4fv(O.location,j);break;default:r.vertexAttrib1fv(O.location,j)}}}}S()}function T(){C();for(const g in n){const D=n[g];for(const z in D){const L=D[z];for(const I in L)p(L[I].object),delete L[I];delete D[z]}delete n[g]}}function E(g){if(n[g.id]===void 0)return;const D=n[g.id];for(const z in D){const L=D[z];for(const I in L)p(L[I].object),delete L[I];delete D[z]}delete n[g.id]}function R(g){for(const D in n){const z=n[D];if(z[g.id]===void 0)continue;const L=z[g.id];for(const I in L)p(L[I].object),delete L[I];delete z[g.id]}}function C(){b(),o=!0,s!==i&&(s=i,l(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:f,disableUnusedAttributes:S}}function Qf(r,t,e){let n;function i(l){n=l}function s(l,p){r.drawArrays(n,l,p),e.update(p,n,1)}function o(l,p,d){d!==0&&(r.drawArraysInstanced(n,l,p,d),e.update(p,n,d))}function a(l,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,p,0,d);let h=0;for(let _=0;_<d;_++)h+=p[_];e.update(h,n,1)}function u(l,p,d,m){if(d===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let _=0;_<l.length;_++)o(l[_],p[_],m[_]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,p,0,m,0,d);let _=0;for(let x=0;x<d;x++)_+=p[x]*m[x];e.update(_,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=u}function tp(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==nn&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const C=R===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==yn&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==vn&&!C)}function u(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const p=u(l);p!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",p,"instead."),l=p);const d=e.logarithmicDepthBuffer===!0,m=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),f=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),c=r.getParameter(r.MAX_VERTEX_ATTRIBS),S=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:m,maxTextures:h,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:f,maxAttributes:c,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:T,maxSamples:E}}function ep(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Pn,a=new kt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){const h=d.length!==0||m||n!==0||i;return i=m,n=d.length,h},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,m){e=p(d,m,0)},this.setState=function(d,m,h){const _=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,c=r.get(d);if(!i||_===null||_.length===0||s&&!f)s?p(null):l();else{const S=s?0:n,v=S*4;let M=c.clippingState||null;u.value=M,M=p(_,m,v,h);for(let T=0;T!==v;++T)M[T]=e[T];c.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){u.value!==e&&(u.value=e,u.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(d,m,h,_){const x=d!==null?d.length:0;let f=null;if(x!==0){if(f=u.value,_!==!0||f===null){const c=h+x*4,S=m.matrixWorldInverse;a.getNormalMatrix(S),(f===null||f.length<c)&&(f=new Float32Array(c));for(let v=0,M=h;v!==x;++v,M+=4)o.copy(d[v]).applyMatrix4(S,a),o.normal.toArray(f,M),f[M+3]=o.constant}u.value=f,u.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function np(r){let t=new WeakMap;function e(o,a){return a===lo?o.mapping=Ni:a===co&&(o.mapping=Fi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===lo||a===co)if(t.has(o)){const u=t.get(o).texture;return e(u,o.mapping)}else{const u=o.image;if(u&&u.height>0){const l=new Qh(u.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const u=t.get(a);u!==void 0&&(t.delete(a),u.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const wi=4,qa=[.125,.215,.35,.446,.526,.582],Zn=20,Vs=new ic,Za=new Dt;let Ws=null,Xs=0,Ys=0,qs=!1;const Yn=(1+Math.sqrt(5))/2,yi=1/Yn,ja=[new N(-Yn,yi,0),new N(Yn,yi,0),new N(-yi,0,Yn),new N(yi,0,Yn),new N(0,Yn,-yi),new N(0,Yn,yi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class Ka{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ws=this._renderer.getRenderTarget(),Xs=this._renderer.getActiveCubeFace(),Ys=this._renderer.getActiveMipmapLevel(),qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ja(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ws,Xs,Ys),this._renderer.xr.enabled=qs,t.scissorTest=!1,kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ni||t.mapping===Fi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ws=this._renderer.getRenderTarget(),Xs=this._renderer.getActiveCubeFace(),Ys=this._renderer.getActiveMipmapLevel(),qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:lr,format:nn,colorSpace:zi,depthBuffer:!1},i=$a(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$a(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ip(s)),this._blurMaterial=rp(s,t,e)}return i}_compileMaterial(t){const e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,Vs)}_sceneToCubeUV(t,e,n,i){const a=new He(90,1,e,n),u=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],p=this._renderer,d=p.autoClear,m=p.toneMapping;p.getClearColor(Za),p.toneMapping=In,p.autoClear=!1;const h=new Jo({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1}),_=new Xt(new De,h);let x=!1;const f=t.background;f?f.isColor&&(h.color.copy(f),t.background=null,x=!0):(h.color.copy(Za),x=!0);for(let c=0;c<6;c++){const S=c%3;S===0?(a.up.set(0,u[c],0),a.lookAt(l[c],0,0)):S===1?(a.up.set(0,0,u[c]),a.lookAt(0,l[c],0)):(a.up.set(0,u[c],0),a.lookAt(0,0,l[c]));const v=this._cubeSize;kr(i,S*v,c>2?v:0,v,v),p.setRenderTarget(i),x&&p.render(_,a),p.render(t,a)}_.geometry.dispose(),_.material.dispose(),p.toneMapping=m,p.autoClear=d,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ni||t.mapping===Fi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qa()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ja());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const u=this._cubeSize;kr(e,0,0,3*u,2*u),n.setRenderTarget(e),n.render(o,Vs)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ja[(i-s-1)%ja.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const u=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,d=new Xt(this._lodPlanes[i],l),m=l.uniforms,h=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Zn-1),x=s/_,f=isFinite(s)?1+Math.floor(p*x):Zn;f>Zn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Zn}`);const c=[];let S=0;for(let R=0;R<Zn;++R){const C=R/x,b=Math.exp(-C*C/2);c.push(b),R===0?S+=b:R<f&&(S+=2*b)}for(let R=0;R<c.length;R++)c[R]=c[R]/S;m.envMap.value=t.texture,m.samples.value=f,m.weights.value=c,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);const{_lodMax:v}=this;m.dTheta.value=_,m.mipInt.value=v-n;const M=this._sizeLods[i],T=3*M*(i>v-wi?i-v+wi:0),E=4*(this._cubeSize-M);kr(e,T,E,3*M,2*M),u.setRenderTarget(e),u.render(d,Vs)}}function ip(r){const t=[],e=[],n=[];let i=r;const s=r-wi+1+qa.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let u=1/a;o>r-wi?u=qa[o-r+wi-1]:o===0&&(u=0),n.push(u);const l=1/(a-2),p=-l,d=1+l,m=[p,p,d,p,d,d,p,p,d,d,p,d],h=6,_=6,x=3,f=2,c=1,S=new Float32Array(x*_*h),v=new Float32Array(f*_*h),M=new Float32Array(c*_*h);for(let E=0;E<h;E++){const R=E%3*2/3-1,C=E>2?0:-1,b=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];S.set(b,x*_*E),v.set(m,f*_*E);const g=[E,E,E,E,E,E];M.set(g,c*_*E)}const T=new Ae;T.setAttribute("position",new sn(S,x)),T.setAttribute("uv",new sn(v,f)),T.setAttribute("faceIndex",new sn(M,c)),t.push(T),i>wi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $a(r,t,e){const n=new Qn(r,t,e);return n.texture.mapping=ss,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function kr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function rp(r,t,e){const n=new Float32Array(Zn),i=new N(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:Zn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:na(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Ja(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:na(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Qa(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:na(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function na(){return`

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
	`}function sp(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const u=a.mapping,l=u===lo||u===co,p=u===Ni||u===Fi;if(l||p){let d=t.get(a);const m=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new Ka(r)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const h=a.image;return l&&h&&h.height>0||p&&h&&i(h)?(e===null&&(e=new Ka(r)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let u=0;const l=6;for(let p=0;p<l;p++)a[p]!==void 0&&u++;return u===l}function s(a){const u=a.target;u.removeEventListener("dispose",s);const l=t.get(u);l!==void 0&&(t.delete(u),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function op(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&bi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ap(r,t,e,n){const i={},s=new WeakMap;function o(d){const m=d.target;m.index!==null&&t.remove(m.index);for(const _ in m.attributes)t.remove(m.attributes[_]);m.removeEventListener("dispose",o),delete i[m.id];const h=s.get(m);h&&(t.remove(h),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(d,m){return i[m.id]===!0||(m.addEventListener("dispose",o),i[m.id]=!0,e.memory.geometries++),m}function u(d){const m=d.attributes;for(const h in m)t.update(m[h],r.ARRAY_BUFFER)}function l(d){const m=[],h=d.index,_=d.attributes.position;let x=0;if(h!==null){const S=h.array;x=h.version;for(let v=0,M=S.length;v<M;v+=3){const T=S[v+0],E=S[v+1],R=S[v+2];m.push(T,E,E,R,R,T)}}else if(_!==void 0){const S=_.array;x=_.version;for(let v=0,M=S.length/3-1;v<M;v+=3){const T=v+0,E=v+1,R=v+2;m.push(T,E,E,R,R,T)}}else return;const f=new(Gl(m)?Zl:ql)(m,1);f.version=x;const c=s.get(d);c&&t.remove(c),s.set(d,f)}function p(d){const m=s.get(d);if(m){const h=d.index;h!==null&&m.version<h.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:u,getWireframeAttribute:p}}function lp(r,t,e){let n;function i(m){n=m}let s,o;function a(m){s=m.type,o=m.bytesPerElement}function u(m,h){r.drawElements(n,h,s,m*o),e.update(h,n,1)}function l(m,h,_){_!==0&&(r.drawElementsInstanced(n,h,s,m*o,_),e.update(h,n,_))}function p(m,h,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,m,0,_);let f=0;for(let c=0;c<_;c++)f+=h[c];e.update(f,n,1)}function d(m,h,_,x){if(_===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let c=0;c<m.length;c++)l(m[c]/o,h[c],x[c]);else{f.multiDrawElementsInstancedWEBGL(n,h,0,s,m,0,x,0,_);let c=0;for(let S=0;S<_;S++)c+=h[S]*x[S];e.update(c,n,1)}}this.setMode=i,this.setIndex=a,this.render=u,this.renderInstances=l,this.renderMultiDraw=p,this.renderMultiDrawInstances=d}function cp(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function hp(r,t,e){const n=new WeakMap,i=new oe;function s(o,a,u){const l=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=p!==void 0?p.length:0;let m=n.get(a);if(m===void 0||m.count!==d){let g=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",g)};var h=g;m!==void 0&&m.texture.dispose();const _=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,c=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let M=0;_===!0&&(M=1),x===!0&&(M=2),f===!0&&(M=3);let T=a.attributes.position.count*M,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const R=new Float32Array(T*E*4*d),C=new Wl(R,T,E,d);C.type=vn,C.needsUpdate=!0;const b=M*4;for(let D=0;D<d;D++){const z=c[D],L=S[D],I=v[D],H=T*E*4*D;for(let B=0;B<z.count;B++){const U=B*b;_===!0&&(i.fromBufferAttribute(z,B),R[H+U+0]=i.x,R[H+U+1]=i.y,R[H+U+2]=i.z,R[H+U+3]=0),x===!0&&(i.fromBufferAttribute(L,B),R[H+U+4]=i.x,R[H+U+5]=i.y,R[H+U+6]=i.z,R[H+U+7]=0),f===!0&&(i.fromBufferAttribute(I,B),R[H+U+8]=i.x,R[H+U+9]=i.y,R[H+U+10]=i.z,R[H+U+11]=I.itemSize===4?i.w:1)}}m={count:d,texture:C,size:new At(T,E)},n.set(a,m),a.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let _=0;for(let f=0;f<l.length;f++)_+=l[f];const x=a.morphTargetsRelative?1:1-_;u.getUniforms().setValue(r,"morphTargetBaseInfluence",x),u.getUniforms().setValue(r,"morphTargetInfluences",l)}u.getUniforms().setValue(r,"morphTargetsTexture",m.texture,e),u.getUniforms().setValue(r,"morphTargetsTextureSize",m.size)}return{update:s}}function up(r,t,e,n){let i=new WeakMap;function s(u){const l=n.render.frame,p=u.geometry,d=t.get(u,p);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",a)===!1&&u.addEventListener("dispose",a),i.get(u)!==l&&(e.update(u.instanceMatrix,r.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,r.ARRAY_BUFFER),i.set(u,l))),u.isSkinnedMesh){const m=u.skeleton;i.get(m)!==l&&(m.update(),i.set(m,l))}return d}function o(){i=new WeakMap}function a(u){const l=u.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const sc=new Ie,tl=new ec(1,1),oc=new Wl,ac=new Oh,lc=new $l,el=[],nl=[],il=new Float32Array(16),rl=new Float32Array(9),sl=new Float32Array(4);function Hi(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=el[i];if(s===void 0&&(s=new Float32Array(i),el[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Me(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Se(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function cs(r,t){let e=nl[t];e===void 0&&(e=new Int32Array(t),nl[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function dp(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function fp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;r.uniform2fv(this.addr,t),Se(e,t)}}function pp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;r.uniform3fv(this.addr,t),Se(e,t)}}function mp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;r.uniform4fv(this.addr,t),Se(e,t)}}function _p(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;sl.set(n),r.uniformMatrix2fv(this.addr,!1,sl),Se(e,n)}}function gp(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;rl.set(n),r.uniformMatrix3fv(this.addr,!1,rl),Se(e,n)}}function vp(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;il.set(n),r.uniformMatrix4fv(this.addr,!1,il),Se(e,n)}}function xp(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Mp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;r.uniform2iv(this.addr,t),Se(e,t)}}function Sp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;r.uniform3iv(this.addr,t),Se(e,t)}}function yp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;r.uniform4iv(this.addr,t),Se(e,t)}}function Ep(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function bp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;r.uniform2uiv(this.addr,t),Se(e,t)}}function Tp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;r.uniform3uiv(this.addr,t),Se(e,t)}}function wp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;r.uniform4uiv(this.addr,t),Se(e,t)}}function Ap(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(tl.compareFunction=Hl,s=tl):s=sc,e.setTexture2D(t||s,i)}function Rp(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ac,i)}function Cp(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||lc,i)}function Pp(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||oc,i)}function Dp(r){switch(r){case 5126:return dp;case 35664:return fp;case 35665:return pp;case 35666:return mp;case 35674:return _p;case 35675:return gp;case 35676:return vp;case 5124:case 35670:return xp;case 35667:case 35671:return Mp;case 35668:case 35672:return Sp;case 35669:case 35673:return yp;case 5125:return Ep;case 36294:return bp;case 36295:return Tp;case 36296:return wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ap;case 35679:case 36299:case 36307:return Rp;case 35680:case 36300:case 36308:case 36293:return Cp;case 36289:case 36303:case 36311:case 36292:return Pp}}function Lp(r,t){r.uniform1fv(this.addr,t)}function Ip(r,t){const e=Hi(t,this.size,2);r.uniform2fv(this.addr,e)}function Up(r,t){const e=Hi(t,this.size,3);r.uniform3fv(this.addr,e)}function Np(r,t){const e=Hi(t,this.size,4);r.uniform4fv(this.addr,e)}function Fp(r,t){const e=Hi(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Op(r,t){const e=Hi(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Bp(r,t){const e=Hi(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function zp(r,t){r.uniform1iv(this.addr,t)}function kp(r,t){r.uniform2iv(this.addr,t)}function Hp(r,t){r.uniform3iv(this.addr,t)}function Gp(r,t){r.uniform4iv(this.addr,t)}function Vp(r,t){r.uniform1uiv(this.addr,t)}function Wp(r,t){r.uniform2uiv(this.addr,t)}function Xp(r,t){r.uniform3uiv(this.addr,t)}function Yp(r,t){r.uniform4uiv(this.addr,t)}function qp(r,t,e){const n=this.cache,i=t.length,s=cs(e,i);Me(n,s)||(r.uniform1iv(this.addr,s),Se(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||sc,s[o])}function Zp(r,t,e){const n=this.cache,i=t.length,s=cs(e,i);Me(n,s)||(r.uniform1iv(this.addr,s),Se(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||ac,s[o])}function jp(r,t,e){const n=this.cache,i=t.length,s=cs(e,i);Me(n,s)||(r.uniform1iv(this.addr,s),Se(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||lc,s[o])}function Kp(r,t,e){const n=this.cache,i=t.length,s=cs(e,i);Me(n,s)||(r.uniform1iv(this.addr,s),Se(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||oc,s[o])}function $p(r){switch(r){case 5126:return Lp;case 35664:return Ip;case 35665:return Up;case 35666:return Np;case 35674:return Fp;case 35675:return Op;case 35676:return Bp;case 5124:case 35670:return zp;case 35667:case 35671:return kp;case 35668:case 35672:return Hp;case 35669:case 35673:return Gp;case 5125:return Vp;case 36294:return Wp;case 36295:return Xp;case 36296:return Yp;case 35678:case 36198:case 36298:case 36306:case 35682:return qp;case 35679:case 36299:case 36307:return Zp;case 35680:case 36300:case 36308:case 36293:return jp;case 36289:case 36303:case 36311:case 36292:return Kp}}class Jp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dp(e.type)}}class Qp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$p(e.type)}}class tm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Zs=/(\w+)(\])?(\[|\.)?/g;function ol(r,t){r.seq.push(t),r.map[t.id]=t}function em(r,t,e){const n=r.name,i=n.length;for(Zs.lastIndex=0;;){const s=Zs.exec(n),o=Zs.lastIndex;let a=s[1];const u=s[2]==="]",l=s[3];if(u&&(a=a|0),l===void 0||l==="["&&o+2===i){ol(e,l===void 0?new Jp(a,r,t):new Qp(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new tm(a),ol(e,d)),e=d}}}class jr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);em(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],u=n[a.id];u.needsUpdate!==!1&&a.setValue(t,u.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function al(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const nm=37297;let im=0;function rm(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ll=new kt;function sm(r){$t._getMatrix(ll,$t.workingColorSpace,r);const t=`mat3( ${ll.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(r)){case $r:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function cl(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+rm(r.getShaderSource(t),o)}else return i}function om(r,t){const e=sm(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function am(r,t){let e;switch(t){case jc:e="Linear";break;case Kc:e="Reinhard";break;case $c:e="Cineon";break;case Rl:e="ACESFilmic";break;case Qc:e="AgX";break;case th:e="Neutral";break;case Jc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Hr=new N;function lm(){$t.getLuminanceCoefficients(Hr);const r=Hr.x.toFixed(4),t=Hr.y.toFixed(4),e=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cm(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function hm(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function um(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function tr(r){return r!==""}function hl(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ul(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const dm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ko(r){return r.replace(dm,pm)}const fm=new Map;function pm(r,t){let e=Vt[t];if(e===void 0){const n=fm.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ko(e)}const mm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dl(r){return r.replace(mm,_m)}function _m(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function fl(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function gm(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Tl?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===wl?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===_n&&(t="SHADOWMAP_TYPE_VSM"),t}function vm(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ni:case Fi:t="ENVMAP_TYPE_CUBE";break;case ss:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xm(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Fi:t="ENVMAP_MODE_REFRACTION";break}return t}function Mm(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Al:t="ENVMAP_BLENDING_MULTIPLY";break;case qc:t="ENVMAP_BLENDING_MIX";break;case Zc:t="ENVMAP_BLENDING_ADD";break}return t}function Sm(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ym(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const u=gm(e),l=vm(e),p=xm(e),d=Mm(e),m=Sm(e),h=cm(e),_=hm(s),x=i.createProgram();let f,c,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(tr).join(`
`),f.length>0&&(f+=`
`),c=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(tr).join(`
`),c.length>0&&(c+=`
`)):(f=[fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),c=[fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+p:"",e.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==In?"#define TONE_MAPPING":"",e.toneMapping!==In?Vt.tonemapping_pars_fragment:"",e.toneMapping!==In?am("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,om("linearToOutputTexel",e.outputColorSpace),lm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tr).join(`
`)),o=ko(o),o=hl(o,e),o=ul(o,e),a=ko(a),a=hl(a,e),a=ul(a,e),o=dl(o),a=dl(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,f=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,c=["#define varying in",e.glslVersion===va?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===va?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const v=S+f+o,M=S+c+a,T=al(i,i.VERTEX_SHADER,v),E=al(i,i.FRAGMENT_SHADER,M);i.attachShader(x,T),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(D){if(r.debug.checkShaderErrors){const z=i.getProgramInfoLog(x).trim(),L=i.getShaderInfoLog(T).trim(),I=i.getShaderInfoLog(E).trim();let H=!0,B=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,T,E);else{const U=cl(i,T,"vertex"),O=cl(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+U+`
`+O)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(L===""||I==="")&&(B=!1);B&&(D.diagnostics={runnable:H,programLog:z,vertexShader:{log:L,prefix:f},fragmentShader:{log:I,prefix:c}})}i.deleteShader(T),i.deleteShader(E),C=new jr(i,x),b=um(i,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=i.getProgramParameter(x,nm)),g},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=im++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}let Em=0;class bm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Tm(t),e.set(t,n)),n}}class Tm{constructor(t){this.id=Em++,this.code=t,this.usedTimes=0}}function wm(r,t,e,n,i,s,o){const a=new Xl,u=new bm,l=new Set,p=[],d=i.logarithmicDepthBuffer,m=i.vertexTextures;let h=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function f(b,g,D,z,L){const I=z.fog,H=L.geometry,B=b.isMeshStandardMaterial?z.environment:null,U=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),O=U&&U.mapping===ss?U.image.height:null,Z=_[b.type];b.precision!==null&&(h=i.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));const j=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ht=j!==void 0?j.length:0;let ot=0;H.morphAttributes.position!==void 0&&(ot=1),H.morphAttributes.normal!==void 0&&(ot=2),H.morphAttributes.color!==void 0&&(ot=3);let it,q,J,at;if(Z){const ne=ln[Z];it=ne.vertexShader,q=ne.fragmentShader}else it=b.vertexShader,q=b.fragmentShader,u.update(b),J=u.getVertexShaderID(b),at=u.getFragmentShaderID(b);const K=r.getRenderTarget(),st=r.state.buffers.depth.getReversed(),bt=L.isInstancedMesh===!0,Bt=L.isBatchedMesh===!0,Jt=!!b.map,It=!!b.matcap,ae=!!U,F=!!b.aoMap,Yt=!!b.lightMap,Ut=!!b.bumpMap,Lt=!!b.normalMap,Et=!!b.displacementMap,Ht=!!b.emissiveMap,ct=!!b.metalnessMap,P=!!b.roughnessMap,y=b.anisotropy>0,W=b.clearcoat>0,tt=b.dispersion>0,nt=b.iridescence>0,Q=b.sheen>0,Tt=b.transmission>0,pt=y&&!!b.anisotropyMap,vt=W&&!!b.clearcoatMap,Zt=W&&!!b.clearcoatNormalMap,lt=W&&!!b.clearcoatRoughnessMap,xt=nt&&!!b.iridescenceMap,Pt=nt&&!!b.iridescenceThicknessMap,Nt=Q&&!!b.sheenColorMap,Mt=Q&&!!b.sheenRoughnessMap,qt=!!b.specularMap,Gt=!!b.specularColorMap,le=!!b.specularIntensityMap,k=Tt&&!!b.transmissionMap,dt=Tt&&!!b.thicknessMap,$=!!b.gradientMap,et=!!b.alphaMap,_t=b.alphaTest>0,mt=!!b.alphaHash,zt=!!b.extensions;let de=In;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(de=r.toneMapping);const be={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:it,fragmentShader:q,defines:b.defines,customVertexShaderID:J,customFragmentShaderID:at,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:Bt,batchingColor:Bt&&L._colorsTexture!==null,instancing:bt,instancingColor:bt&&L.instanceColor!==null,instancingMorph:bt&&L.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:zi,alphaToCoverage:!!b.alphaToCoverage,map:Jt,matcap:It,envMap:ae,envMapMode:ae&&U.mapping,envMapCubeUVHeight:O,aoMap:F,lightMap:Yt,bumpMap:Ut,normalMap:Lt,displacementMap:m&&Et,emissiveMap:Ht,normalMapObjectSpace:Lt&&b.normalMapType===rh,normalMapTangentSpace:Lt&&b.normalMapType===kl,metalnessMap:ct,roughnessMap:P,anisotropy:y,anisotropyMap:pt,clearcoat:W,clearcoatMap:vt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:lt,dispersion:tt,iridescence:nt,iridescenceMap:xt,iridescenceThicknessMap:Pt,sheen:Q,sheenColorMap:Nt,sheenRoughnessMap:Mt,specularMap:qt,specularColorMap:Gt,specularIntensityMap:le,transmission:Tt,transmissionMap:k,thicknessMap:dt,gradientMap:$,opaque:b.transparent===!1&&b.blending===Ri&&b.alphaToCoverage===!1,alphaMap:et,alphaTest:_t,alphaHash:mt,combine:b.combine,mapUv:Jt&&x(b.map.channel),aoMapUv:F&&x(b.aoMap.channel),lightMapUv:Yt&&x(b.lightMap.channel),bumpMapUv:Ut&&x(b.bumpMap.channel),normalMapUv:Lt&&x(b.normalMap.channel),displacementMapUv:Et&&x(b.displacementMap.channel),emissiveMapUv:Ht&&x(b.emissiveMap.channel),metalnessMapUv:ct&&x(b.metalnessMap.channel),roughnessMapUv:P&&x(b.roughnessMap.channel),anisotropyMapUv:pt&&x(b.anisotropyMap.channel),clearcoatMapUv:vt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&x(b.sheenRoughnessMap.channel),specularMapUv:qt&&x(b.specularMap.channel),specularColorMapUv:Gt&&x(b.specularColorMap.channel),specularIntensityMapUv:le&&x(b.specularIntensityMap.channel),transmissionMapUv:k&&x(b.transmissionMap.channel),thicknessMapUv:dt&&x(b.thicknessMap.channel),alphaMapUv:et&&x(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Lt||y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(Jt||et),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:st,skinning:L.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:ot,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:de,decodeVideoTexture:Jt&&b.map.isVideoTexture===!0&&$t.getTransfer(b.map.colorSpace)===re,decodeVideoTextureEmissive:Ht&&b.emissiveMap.isVideoTexture===!0&&$t.getTransfer(b.emissiveMap.colorSpace)===re,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===gn,flipSided:b.side===Le,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:zt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&b.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function c(b){const g=[];if(b.shaderID?g.push(b.shaderID):(g.push(b.customVertexShaderID),g.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)g.push(D),g.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(S(g,b),v(g,b),g.push(r.outputColorSpace)),g.push(b.customProgramCacheKey),g.join()}function S(b,g){b.push(g.precision),b.push(g.outputColorSpace),b.push(g.envMapMode),b.push(g.envMapCubeUVHeight),b.push(g.mapUv),b.push(g.alphaMapUv),b.push(g.lightMapUv),b.push(g.aoMapUv),b.push(g.bumpMapUv),b.push(g.normalMapUv),b.push(g.displacementMapUv),b.push(g.emissiveMapUv),b.push(g.metalnessMapUv),b.push(g.roughnessMapUv),b.push(g.anisotropyMapUv),b.push(g.clearcoatMapUv),b.push(g.clearcoatNormalMapUv),b.push(g.clearcoatRoughnessMapUv),b.push(g.iridescenceMapUv),b.push(g.iridescenceThicknessMapUv),b.push(g.sheenColorMapUv),b.push(g.sheenRoughnessMapUv),b.push(g.specularMapUv),b.push(g.specularColorMapUv),b.push(g.specularIntensityMapUv),b.push(g.transmissionMapUv),b.push(g.thicknessMapUv),b.push(g.combine),b.push(g.fogExp2),b.push(g.sizeAttenuation),b.push(g.morphTargetsCount),b.push(g.morphAttributeCount),b.push(g.numDirLights),b.push(g.numPointLights),b.push(g.numSpotLights),b.push(g.numSpotLightMaps),b.push(g.numHemiLights),b.push(g.numRectAreaLights),b.push(g.numDirLightShadows),b.push(g.numPointLightShadows),b.push(g.numSpotLightShadows),b.push(g.numSpotLightShadowsWithMaps),b.push(g.numLightProbes),b.push(g.shadowMapType),b.push(g.toneMapping),b.push(g.numClippingPlanes),b.push(g.numClipIntersection),b.push(g.depthPacking)}function v(b,g){a.disableAll(),g.supportsVertexTextures&&a.enable(0),g.instancing&&a.enable(1),g.instancingColor&&a.enable(2),g.instancingMorph&&a.enable(3),g.matcap&&a.enable(4),g.envMap&&a.enable(5),g.normalMapObjectSpace&&a.enable(6),g.normalMapTangentSpace&&a.enable(7),g.clearcoat&&a.enable(8),g.iridescence&&a.enable(9),g.alphaTest&&a.enable(10),g.vertexColors&&a.enable(11),g.vertexAlphas&&a.enable(12),g.vertexUv1s&&a.enable(13),g.vertexUv2s&&a.enable(14),g.vertexUv3s&&a.enable(15),g.vertexTangents&&a.enable(16),g.anisotropy&&a.enable(17),g.alphaHash&&a.enable(18),g.batching&&a.enable(19),g.dispersion&&a.enable(20),g.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reverseDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){const g=_[b.type];let D;if(g){const z=ln[g];D=jh.clone(z.uniforms)}else D=b.uniforms;return D}function T(b,g){let D;for(let z=0,L=p.length;z<L;z++){const I=p[z];if(I.cacheKey===g){D=I,++D.usedTimes;break}}return D===void 0&&(D=new ym(r,g,b,s),p.push(D)),D}function E(b){if(--b.usedTimes===0){const g=p.indexOf(b);p[g]=p[p.length-1],p.pop(),b.destroy()}}function R(b){u.remove(b)}function C(){u.dispose()}return{getParameters:f,getProgramCacheKey:c,getUniforms:M,acquireProgram:T,releaseProgram:E,releaseShaderCache:R,programs:p,dispose:C}}function Am(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,u){r.get(o)[a]=u}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Rm(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function pl(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function ml(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(d,m,h,_,x,f){let c=r[t];return c===void 0?(c={id:d.id,object:d,geometry:m,material:h,groupOrder:_,renderOrder:d.renderOrder,z:x,group:f},r[t]=c):(c.id=d.id,c.object=d,c.geometry=m,c.material=h,c.groupOrder=_,c.renderOrder=d.renderOrder,c.z=x,c.group=f),t++,c}function a(d,m,h,_,x,f){const c=o(d,m,h,_,x,f);h.transmission>0?n.push(c):h.transparent===!0?i.push(c):e.push(c)}function u(d,m,h,_,x,f){const c=o(d,m,h,_,x,f);h.transmission>0?n.unshift(c):h.transparent===!0?i.unshift(c):e.unshift(c)}function l(d,m){e.length>1&&e.sort(d||Rm),n.length>1&&n.sort(m||pl),i.length>1&&i.sort(m||pl)}function p(){for(let d=t,m=r.length;d<m;d++){const h=r[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:u,finish:p,sort:l}}function Cm(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new ml,r.set(n,[o])):i>=s.length?(o=new ml,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Pm(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Dt};break;case"SpotLight":e={position:new N,direction:new N,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new N,halfWidth:new N,halfHeight:new N};break}return r[t.id]=e,e}}}function Dm(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Lm=0;function Im(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Um(r){const t=new Pm,e=Dm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const i=new N,s=new ce,o=new ce;function a(l){let p=0,d=0,m=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let h=0,_=0,x=0,f=0,c=0,S=0,v=0,M=0,T=0,E=0,R=0;l.sort(Im);for(let b=0,g=l.length;b<g;b++){const D=l[b],z=D.color,L=D.intensity,I=D.distance,H=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)p+=z.r*L,d+=z.g*L,m+=z.b*L;else if(D.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(D.sh.coefficients[B],L);R++}else if(D.isDirectionalLight){const B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const U=D.shadow,O=e.get(D);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,n.directionalShadow[h]=O,n.directionalShadowMap[h]=H,n.directionalShadowMatrix[h]=D.shadow.matrix,S++}n.directional[h]=B,h++}else if(D.isSpotLight){const B=t.get(D);B.position.setFromMatrixPosition(D.matrixWorld),B.color.copy(z).multiplyScalar(L),B.distance=I,B.coneCos=Math.cos(D.angle),B.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),B.decay=D.decay,n.spot[x]=B;const U=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,U.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[x]=U.matrix,D.castShadow){const O=e.get(D);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=H,M++}x++}else if(D.isRectAreaLight){const B=t.get(D);B.color.copy(z).multiplyScalar(L),B.halfWidth.set(D.width*.5,0,0),B.halfHeight.set(0,D.height*.5,0),n.rectArea[f]=B,f++}else if(D.isPointLight){const B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),B.distance=D.distance,B.decay=D.decay,D.castShadow){const U=D.shadow,O=e.get(D);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,O.shadowCameraNear=U.camera.near,O.shadowCameraFar=U.camera.far,n.pointShadow[_]=O,n.pointShadowMap[_]=H,n.pointShadowMatrix[_]=D.shadow.matrix,v++}n.point[_]=B,_++}else if(D.isHemisphereLight){const B=t.get(D);B.skyColor.copy(D.color).multiplyScalar(L),B.groundColor.copy(D.groundColor).multiplyScalar(L),n.hemi[c]=B,c++}}f>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=d,n.ambient[2]=m;const C=n.hash;(C.directionalLength!==h||C.pointLength!==_||C.spotLength!==x||C.rectAreaLength!==f||C.hemiLength!==c||C.numDirectionalShadows!==S||C.numPointShadows!==v||C.numSpotShadows!==M||C.numSpotMaps!==T||C.numLightProbes!==R)&&(n.directional.length=h,n.spot.length=x,n.rectArea.length=f,n.point.length=_,n.hemi.length=c,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,C.directionalLength=h,C.pointLength=_,C.spotLength=x,C.rectAreaLength=f,C.hemiLength=c,C.numDirectionalShadows=S,C.numPointShadows=v,C.numSpotShadows=M,C.numSpotMaps=T,C.numLightProbes=R,n.version=Lm++)}function u(l,p){let d=0,m=0,h=0,_=0,x=0;const f=p.matrixWorldInverse;for(let c=0,S=l.length;c<S;c++){const v=l[c];if(v.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(f),d++}else if(v.isSpotLight){const M=n.spot[h];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(f),h++}else if(v.isRectAreaLight){const M=n.rectArea[_];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(f),o.identity(),s.copy(v.matrixWorld),s.premultiply(f),o.extractRotation(s),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){const M=n.point[m];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(f),m++}else if(v.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(f),x++}}}return{setup:a,setupView:u,state:n}}function _l(r){const t=new Um(r),e=[],n=[];function i(p){l.camera=p,e.length=0,n.length=0}function s(p){e.push(p)}function o(p){n.push(p)}function a(){t.setup(e)}function u(p){t.setupView(e,p)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:u,pushLight:s,pushShadow:o}}function Nm(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new _l(r),t.set(i,[a])):s>=o.length?(a=new _l(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Fm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Om=`uniform sampler2D shadow_pass;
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
}`;function Bm(r,t,e){let n=new ta;const i=new At,s=new At,o=new oe,a=new su({depthPacking:ih}),u=new ou,l={},p=e.maxTextureSize,d={[Nn]:Le,[Le]:Nn,[gn]:gn},m=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Fm,fragmentShader:Om}),h=m.clone();h.defines.HORIZONTAL_PASS=1;const _=new Ae;_.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Xt(_,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tl;let c=this.type;this.render=function(E,R,C){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;const b=r.getRenderTarget(),g=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),z=r.state;z.setBlending(Ln),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const L=c!==_n&&this.type===_n,I=c===_n&&this.type!==_n;for(let H=0,B=E.length;H<B;H++){const U=E[H],O=U.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const Z=O.getFrameExtents();if(i.multiply(Z),s.copy(O.mapSize),(i.x>p||i.y>p)&&(i.x>p&&(s.x=Math.floor(p/Z.x),i.x=s.x*Z.x,O.mapSize.x=s.x),i.y>p&&(s.y=Math.floor(p/Z.y),i.y=s.y*Z.y,O.mapSize.y=s.y)),O.map===null||L===!0||I===!0){const ht=this.type!==_n?{minFilter:rn,magFilter:rn}:{};O.map!==null&&O.map.dispose(),O.map=new Qn(i.x,i.y,ht),O.map.texture.name=U.name+".shadowMap",O.camera.updateProjectionMatrix()}r.setRenderTarget(O.map),r.clear();const j=O.getViewportCount();for(let ht=0;ht<j;ht++){const ot=O.getViewport(ht);o.set(s.x*ot.x,s.y*ot.y,s.x*ot.z,s.y*ot.w),z.viewport(o),O.updateMatrices(U,ht),n=O.getFrustum(),M(R,C,O.camera,U,this.type)}O.isPointLightShadow!==!0&&this.type===_n&&S(O,C),O.needsUpdate=!1}c=this.type,f.needsUpdate=!1,r.setRenderTarget(b,g,D)};function S(E,R){const C=t.update(x);m.defines.VSM_SAMPLES!==E.blurSamples&&(m.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Qn(i.x,i.y)),m.uniforms.shadow_pass.value=E.map.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(R,null,C,m,x,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(R,null,C,h,x,null)}function v(E,R,C,b){let g=null;const D=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)g=D;else if(g=C.isPointLight===!0?u:a,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const z=g.uuid,L=R.uuid;let I=l[z];I===void 0&&(I={},l[z]=I);let H=I[L];H===void 0&&(H=g.clone(),I[L]=H,R.addEventListener("dispose",T)),g=H}if(g.visible=R.visible,g.wireframe=R.wireframe,b===_n?g.side=R.shadowSide!==null?R.shadowSide:R.side:g.side=R.shadowSide!==null?R.shadowSide:d[R.side],g.alphaMap=R.alphaMap,g.alphaTest=R.alphaTest,g.map=R.map,g.clipShadows=R.clipShadows,g.clippingPlanes=R.clippingPlanes,g.clipIntersection=R.clipIntersection,g.displacementMap=R.displacementMap,g.displacementScale=R.displacementScale,g.displacementBias=R.displacementBias,g.wireframeLinewidth=R.wireframeLinewidth,g.linewidth=R.linewidth,C.isPointLight===!0&&g.isMeshDistanceMaterial===!0){const z=r.properties.get(g);z.light=C}return g}function M(E,R,C,b,g){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&g===_n)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const L=t.update(E),I=E.material;if(Array.isArray(I)){const H=L.groups;for(let B=0,U=H.length;B<U;B++){const O=H[B],Z=I[O.materialIndex];if(Z&&Z.visible){const j=v(E,Z,b,g);E.onBeforeShadow(r,E,R,C,L,j,O),r.renderBufferDirect(C,null,L,j,E,O),E.onAfterShadow(r,E,R,C,L,j,O)}}}else if(I.visible){const H=v(E,I,b,g);E.onBeforeShadow(r,E,R,C,L,H,null),r.renderBufferDirect(C,null,L,H,E,null),E.onAfterShadow(r,E,R,C,L,H,null)}}const z=E.children;for(let L=0,I=z.length;L<I;L++)M(z[L],R,C,b,g)}function T(E){E.target.removeEventListener("dispose",T);for(const C in l){const b=l[C],g=E.target.uuid;g in b&&(b[g].dispose(),delete b[g])}}}const zm={[eo]:no,[io]:oo,[ro]:ao,[Ui]:so,[no]:eo,[oo]:io,[ao]:ro,[so]:Ui};function km(r,t){function e(){let k=!1;const dt=new oe;let $=null;const et=new oe(0,0,0,0);return{setMask:function(_t){$!==_t&&!k&&(r.colorMask(_t,_t,_t,_t),$=_t)},setLocked:function(_t){k=_t},setClear:function(_t,mt,zt,de,be){be===!0&&(_t*=de,mt*=de,zt*=de),dt.set(_t,mt,zt,de),et.equals(dt)===!1&&(r.clearColor(_t,mt,zt,de),et.copy(dt))},reset:function(){k=!1,$=null,et.set(-1,0,0,0)}}}function n(){let k=!1,dt=!1,$=null,et=null,_t=null;return{setReversed:function(mt){if(dt!==mt){const zt=t.get("EXT_clip_control");dt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const de=_t;_t=null,this.setClear(de)}dt=mt},getReversed:function(){return dt},setTest:function(mt){mt?K(r.DEPTH_TEST):st(r.DEPTH_TEST)},setMask:function(mt){$!==mt&&!k&&(r.depthMask(mt),$=mt)},setFunc:function(mt){if(dt&&(mt=zm[mt]),et!==mt){switch(mt){case eo:r.depthFunc(r.NEVER);break;case no:r.depthFunc(r.ALWAYS);break;case io:r.depthFunc(r.LESS);break;case Ui:r.depthFunc(r.LEQUAL);break;case ro:r.depthFunc(r.EQUAL);break;case so:r.depthFunc(r.GEQUAL);break;case oo:r.depthFunc(r.GREATER);break;case ao:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}et=mt}},setLocked:function(mt){k=mt},setClear:function(mt){_t!==mt&&(dt&&(mt=1-mt),r.clearDepth(mt),_t=mt)},reset:function(){k=!1,$=null,et=null,_t=null,dt=!1}}}function i(){let k=!1,dt=null,$=null,et=null,_t=null,mt=null,zt=null,de=null,be=null;return{setTest:function(ne){k||(ne?K(r.STENCIL_TEST):st(r.STENCIL_TEST))},setMask:function(ne){dt!==ne&&!k&&(r.stencilMask(ne),dt=ne)},setFunc:function(ne,je,hn){($!==ne||et!==je||_t!==hn)&&(r.stencilFunc(ne,je,hn),$=ne,et=je,_t=hn)},setOp:function(ne,je,hn){(mt!==ne||zt!==je||de!==hn)&&(r.stencilOp(ne,je,hn),mt=ne,zt=je,de=hn)},setLocked:function(ne){k=ne},setClear:function(ne){be!==ne&&(r.clearStencil(ne),be=ne)},reset:function(){k=!1,dt=null,$=null,et=null,_t=null,mt=null,zt=null,de=null,be=null}}}const s=new e,o=new n,a=new i,u=new WeakMap,l=new WeakMap;let p={},d={},m=new WeakMap,h=[],_=null,x=!1,f=null,c=null,S=null,v=null,M=null,T=null,E=null,R=new Dt(0,0,0),C=0,b=!1,g=null,D=null,z=null,L=null,I=null;const H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,U=0;const O=r.getParameter(r.VERSION);O.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=U>=1):O.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=U>=2);let Z=null,j={};const ht=r.getParameter(r.SCISSOR_BOX),ot=r.getParameter(r.VIEWPORT),it=new oe().fromArray(ht),q=new oe().fromArray(ot);function J(k,dt,$,et){const _t=new Uint8Array(4),mt=r.createTexture();r.bindTexture(k,mt),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let zt=0;zt<$;zt++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(dt,0,r.RGBA,1,1,et,0,r.RGBA,r.UNSIGNED_BYTE,_t):r.texImage2D(dt+zt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,_t);return mt}const at={};at[r.TEXTURE_2D]=J(r.TEXTURE_2D,r.TEXTURE_2D,1),at[r.TEXTURE_CUBE_MAP]=J(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[r.TEXTURE_2D_ARRAY]=J(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),at[r.TEXTURE_3D]=J(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(r.DEPTH_TEST),o.setFunc(Ui),Ut(!1),Lt(fa),K(r.CULL_FACE),F(Ln);function K(k){p[k]!==!0&&(r.enable(k),p[k]=!0)}function st(k){p[k]!==!1&&(r.disable(k),p[k]=!1)}function bt(k,dt){return d[k]!==dt?(r.bindFramebuffer(k,dt),d[k]=dt,k===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=dt),k===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=dt),!0):!1}function Bt(k,dt){let $=h,et=!1;if(k){$=m.get(dt),$===void 0&&($=[],m.set(dt,$));const _t=k.textures;if($.length!==_t.length||$[0]!==r.COLOR_ATTACHMENT0){for(let mt=0,zt=_t.length;mt<zt;mt++)$[mt]=r.COLOR_ATTACHMENT0+mt;$.length=_t.length,et=!0}}else $[0]!==r.BACK&&($[0]=r.BACK,et=!0);et&&r.drawBuffers($)}function Jt(k){return _!==k?(r.useProgram(k),_=k,!0):!1}const It={[qn]:r.FUNC_ADD,[Pc]:r.FUNC_SUBTRACT,[Dc]:r.FUNC_REVERSE_SUBTRACT};It[Lc]=r.MIN,It[Ic]=r.MAX;const ae={[Uc]:r.ZERO,[Nc]:r.ONE,[Fc]:r.SRC_COLOR,[Qs]:r.SRC_ALPHA,[Gc]:r.SRC_ALPHA_SATURATE,[kc]:r.DST_COLOR,[Bc]:r.DST_ALPHA,[Oc]:r.ONE_MINUS_SRC_COLOR,[to]:r.ONE_MINUS_SRC_ALPHA,[Hc]:r.ONE_MINUS_DST_COLOR,[zc]:r.ONE_MINUS_DST_ALPHA,[Vc]:r.CONSTANT_COLOR,[Wc]:r.ONE_MINUS_CONSTANT_COLOR,[Xc]:r.CONSTANT_ALPHA,[Yc]:r.ONE_MINUS_CONSTANT_ALPHA};function F(k,dt,$,et,_t,mt,zt,de,be,ne){if(k===Ln){x===!0&&(st(r.BLEND),x=!1);return}if(x===!1&&(K(r.BLEND),x=!0),k!==Cc){if(k!==f||ne!==b){if((c!==qn||M!==qn)&&(r.blendEquation(r.FUNC_ADD),c=qn,M=qn),ne)switch(k){case Ri:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case pa:r.blendFunc(r.ONE,r.ONE);break;case ma:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _a:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ri:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case pa:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case ma:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _a:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,v=null,T=null,E=null,R.set(0,0,0),C=0,f=k,b=ne}return}_t=_t||dt,mt=mt||$,zt=zt||et,(dt!==c||_t!==M)&&(r.blendEquationSeparate(It[dt],It[_t]),c=dt,M=_t),($!==S||et!==v||mt!==T||zt!==E)&&(r.blendFuncSeparate(ae[$],ae[et],ae[mt],ae[zt]),S=$,v=et,T=mt,E=zt),(de.equals(R)===!1||be!==C)&&(r.blendColor(de.r,de.g,de.b,be),R.copy(de),C=be),f=k,b=!1}function Yt(k,dt){k.side===gn?st(r.CULL_FACE):K(r.CULL_FACE);let $=k.side===Le;dt&&($=!$),Ut($),k.blending===Ri&&k.transparent===!1?F(Ln):F(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);const et=k.stencilWrite;a.setTest(et),et&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ht(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?K(r.SAMPLE_ALPHA_TO_COVERAGE):st(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(k){g!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),g=k)}function Lt(k){k!==Ac?(K(r.CULL_FACE),k!==D&&(k===fa?r.cullFace(r.BACK):k===Rc?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):st(r.CULL_FACE),D=k}function Et(k){k!==z&&(B&&r.lineWidth(k),z=k)}function Ht(k,dt,$){k?(K(r.POLYGON_OFFSET_FILL),(L!==dt||I!==$)&&(r.polygonOffset(dt,$),L=dt,I=$)):st(r.POLYGON_OFFSET_FILL)}function ct(k){k?K(r.SCISSOR_TEST):st(r.SCISSOR_TEST)}function P(k){k===void 0&&(k=r.TEXTURE0+H-1),Z!==k&&(r.activeTexture(k),Z=k)}function y(k,dt,$){$===void 0&&(Z===null?$=r.TEXTURE0+H-1:$=Z);let et=j[$];et===void 0&&(et={type:void 0,texture:void 0},j[$]=et),(et.type!==k||et.texture!==dt)&&(Z!==$&&(r.activeTexture($),Z=$),r.bindTexture(k,dt||at[k]),et.type=k,et.texture=dt)}function W(){const k=j[Z];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function tt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{r.texSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(){try{r.texSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Zt(){try{r.texStorage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function lt(){try{r.texStorage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(){try{r.texImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{r.texImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(k){it.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),it.copy(k))}function Mt(k){q.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),q.copy(k))}function qt(k,dt){let $=l.get(dt);$===void 0&&($=new WeakMap,l.set(dt,$));let et=$.get(k);et===void 0&&(et=r.getUniformBlockIndex(dt,k.name),$.set(k,et))}function Gt(k,dt){const et=l.get(dt).get(k);u.get(dt)!==et&&(r.uniformBlockBinding(dt,et,k.__bindingPointIndex),u.set(dt,et))}function le(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),p={},Z=null,j={},d={},m=new WeakMap,h=[],_=null,x=!1,f=null,c=null,S=null,v=null,M=null,T=null,E=null,R=new Dt(0,0,0),C=0,b=!1,g=null,D=null,z=null,L=null,I=null,it.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:st,bindFramebuffer:bt,drawBuffers:Bt,useProgram:Jt,setBlending:F,setMaterial:Yt,setFlipSided:Ut,setCullFace:Lt,setLineWidth:Et,setPolygonOffset:Ht,setScissorTest:ct,activeTexture:P,bindTexture:y,unbindTexture:W,compressedTexImage2D:tt,compressedTexImage3D:nt,texImage2D:xt,texImage3D:Pt,updateUBOMapping:qt,uniformBlockBinding:Gt,texStorage2D:Zt,texStorage3D:lt,texSubImage2D:Q,texSubImage3D:Tt,compressedTexSubImage2D:pt,compressedTexSubImage3D:vt,scissor:Nt,viewport:Mt,reset:le}}function Hm(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,p=new WeakMap;let d;const m=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,y){return h?new OffscreenCanvas(P,y):Qr("canvas")}function x(P,y,W){let tt=1;const nt=ct(P);if((nt.width>W||nt.height>W)&&(tt=W/Math.max(nt.width,nt.height)),tt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Q=Math.floor(tt*nt.width),Tt=Math.floor(tt*nt.height);d===void 0&&(d=_(Q,Tt));const pt=y?_(Q,Tt):d;return pt.width=Q,pt.height=Tt,pt.getContext("2d").drawImage(P,0,0,Q,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Q+"x"+Tt+")."),pt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function f(P){return P.generateMipmaps}function c(P){r.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(P,y,W,tt,nt=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=y;if(y===r.RED&&(W===r.FLOAT&&(Q=r.R32F),W===r.HALF_FLOAT&&(Q=r.R16F),W===r.UNSIGNED_BYTE&&(Q=r.R8)),y===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(Q=r.R8UI),W===r.UNSIGNED_SHORT&&(Q=r.R16UI),W===r.UNSIGNED_INT&&(Q=r.R32UI),W===r.BYTE&&(Q=r.R8I),W===r.SHORT&&(Q=r.R16I),W===r.INT&&(Q=r.R32I)),y===r.RG&&(W===r.FLOAT&&(Q=r.RG32F),W===r.HALF_FLOAT&&(Q=r.RG16F),W===r.UNSIGNED_BYTE&&(Q=r.RG8)),y===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(Q=r.RG8UI),W===r.UNSIGNED_SHORT&&(Q=r.RG16UI),W===r.UNSIGNED_INT&&(Q=r.RG32UI),W===r.BYTE&&(Q=r.RG8I),W===r.SHORT&&(Q=r.RG16I),W===r.INT&&(Q=r.RG32I)),y===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(Q=r.RGB8UI),W===r.UNSIGNED_SHORT&&(Q=r.RGB16UI),W===r.UNSIGNED_INT&&(Q=r.RGB32UI),W===r.BYTE&&(Q=r.RGB8I),W===r.SHORT&&(Q=r.RGB16I),W===r.INT&&(Q=r.RGB32I)),y===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(Q=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(Q=r.RGBA16UI),W===r.UNSIGNED_INT&&(Q=r.RGBA32UI),W===r.BYTE&&(Q=r.RGBA8I),W===r.SHORT&&(Q=r.RGBA16I),W===r.INT&&(Q=r.RGBA32I)),y===r.RGB&&W===r.UNSIGNED_INT_5_9_9_9_REV&&(Q=r.RGB9_E5),y===r.RGBA){const Tt=nt?$r:$t.getTransfer(tt);W===r.FLOAT&&(Q=r.RGBA32F),W===r.HALF_FLOAT&&(Q=r.RGBA16F),W===r.UNSIGNED_BYTE&&(Q=Tt===re?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT_4_4_4_4&&(Q=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(Q=r.RGB5_A1)}return(Q===r.R16F||Q===r.R32F||Q===r.RG16F||Q===r.RG32F||Q===r.RGBA16F||Q===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function M(P,y){let W;return P?y===null||y===Jn||y===Oi?W=r.DEPTH24_STENCIL8:y===vn?W=r.DEPTH32F_STENCIL8:y===sr&&(W=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Jn||y===Oi?W=r.DEPTH_COMPONENT24:y===vn?W=r.DEPTH_COMPONENT32F:y===sr&&(W=r.DEPTH_COMPONENT16),W}function T(P,y){return f(P)===!0||P.isFramebufferTexture&&P.minFilter!==rn&&P.minFilter!==cn?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function E(P){const y=P.target;y.removeEventListener("dispose",E),C(y),y.isVideoTexture&&p.delete(y)}function R(P){const y=P.target;y.removeEventListener("dispose",R),g(y)}function C(P){const y=n.get(P);if(y.__webglInit===void 0)return;const W=P.source,tt=m.get(W);if(tt){const nt=tt[y.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&b(P),Object.keys(tt).length===0&&m.delete(W)}n.remove(P)}function b(P){const y=n.get(P);r.deleteTexture(y.__webglTexture);const W=P.source,tt=m.get(W);delete tt[y.__cacheKey],o.memory.textures--}function g(P){const y=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(y.__webglFramebuffer[tt]))for(let nt=0;nt<y.__webglFramebuffer[tt].length;nt++)r.deleteFramebuffer(y.__webglFramebuffer[tt][nt]);else r.deleteFramebuffer(y.__webglFramebuffer[tt]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[tt])}else{if(Array.isArray(y.__webglFramebuffer))for(let tt=0;tt<y.__webglFramebuffer.length;tt++)r.deleteFramebuffer(y.__webglFramebuffer[tt]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let tt=0;tt<y.__webglColorRenderbuffer.length;tt++)y.__webglColorRenderbuffer[tt]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[tt]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const W=P.textures;for(let tt=0,nt=W.length;tt<nt;tt++){const Q=n.get(W[tt]);Q.__webglTexture&&(r.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(W[tt])}n.remove(P)}let D=0;function z(){D=0}function L(){const P=D;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),D+=1,P}function I(P){const y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function H(P,y){const W=n.get(P);if(P.isVideoTexture&&Et(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){const tt=P.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(W,P,y);return}}e.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+y)}function B(P,y){const W=n.get(P);if(P.version>0&&W.__version!==P.version){q(W,P,y);return}e.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+y)}function U(P,y){const W=n.get(P);if(P.version>0&&W.__version!==P.version){q(W,P,y);return}e.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+y)}function O(P,y){const W=n.get(P);if(P.version>0&&W.__version!==P.version){J(W,P,y);return}e.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+y)}const Z={[rr]:r.REPEAT,[jn]:r.CLAMP_TO_EDGE,[ho]:r.MIRRORED_REPEAT},j={[rn]:r.NEAREST,[eh]:r.NEAREST_MIPMAP_NEAREST,[mr]:r.NEAREST_MIPMAP_LINEAR,[cn]:r.LINEAR,[gs]:r.LINEAR_MIPMAP_NEAREST,[Kn]:r.LINEAR_MIPMAP_LINEAR},ht={[sh]:r.NEVER,[uh]:r.ALWAYS,[oh]:r.LESS,[Hl]:r.LEQUAL,[ah]:r.EQUAL,[hh]:r.GEQUAL,[lh]:r.GREATER,[ch]:r.NOTEQUAL};function ot(P,y){if(y.type===vn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===cn||y.magFilter===gs||y.magFilter===mr||y.magFilter===Kn||y.minFilter===cn||y.minFilter===gs||y.minFilter===mr||y.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,Z[y.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,Z[y.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,Z[y.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,j[y.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,j[y.minFilter]),y.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,ht[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===rn||y.minFilter!==mr&&y.minFilter!==Kn||y.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function it(P,y){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",E));const tt=y.source;let nt=m.get(tt);nt===void 0&&(nt={},m.set(tt,nt));const Q=I(y);if(Q!==P.__cacheKey){nt[Q]===void 0&&(nt[Q]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,W=!0),nt[Q].usedTimes++;const Tt=nt[P.__cacheKey];Tt!==void 0&&(nt[P.__cacheKey].usedTimes--,Tt.usedTimes===0&&b(y)),P.__cacheKey=Q,P.__webglTexture=nt[Q].texture}return W}function q(P,y,W){let tt=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(tt=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(tt=r.TEXTURE_3D);const nt=it(P,y),Q=y.source;e.bindTexture(tt,P.__webglTexture,r.TEXTURE0+W);const Tt=n.get(Q);if(Q.version!==Tt.__version||nt===!0){e.activeTexture(r.TEXTURE0+W);const pt=$t.getPrimaries($t.workingColorSpace),vt=y.colorSpace===Dn?null:$t.getPrimaries(y.colorSpace),Zt=y.colorSpace===Dn||pt===vt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let lt=x(y.image,!1,i.maxTextureSize);lt=Ht(y,lt);const xt=s.convert(y.format,y.colorSpace),Pt=s.convert(y.type);let Nt=v(y.internalFormat,xt,Pt,y.colorSpace,y.isVideoTexture);ot(tt,y);let Mt;const qt=y.mipmaps,Gt=y.isVideoTexture!==!0,le=Tt.__version===void 0||nt===!0,k=Q.dataReady,dt=T(y,lt);if(y.isDepthTexture)Nt=M(y.format===Bi,y.type),le&&(Gt?e.texStorage2D(r.TEXTURE_2D,1,Nt,lt.width,lt.height):e.texImage2D(r.TEXTURE_2D,0,Nt,lt.width,lt.height,0,xt,Pt,null));else if(y.isDataTexture)if(qt.length>0){Gt&&le&&e.texStorage2D(r.TEXTURE_2D,dt,Nt,qt[0].width,qt[0].height);for(let $=0,et=qt.length;$<et;$++)Mt=qt[$],Gt?k&&e.texSubImage2D(r.TEXTURE_2D,$,0,0,Mt.width,Mt.height,xt,Pt,Mt.data):e.texImage2D(r.TEXTURE_2D,$,Nt,Mt.width,Mt.height,0,xt,Pt,Mt.data);y.generateMipmaps=!1}else Gt?(le&&e.texStorage2D(r.TEXTURE_2D,dt,Nt,lt.width,lt.height),k&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,lt.width,lt.height,xt,Pt,lt.data)):e.texImage2D(r.TEXTURE_2D,0,Nt,lt.width,lt.height,0,xt,Pt,lt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Gt&&le&&e.texStorage3D(r.TEXTURE_2D_ARRAY,dt,Nt,qt[0].width,qt[0].height,lt.depth);for(let $=0,et=qt.length;$<et;$++)if(Mt=qt[$],y.format!==nn)if(xt!==null)if(Gt){if(k)if(y.layerUpdates.size>0){const _t=Ya(Mt.width,Mt.height,y.format,y.type);for(const mt of y.layerUpdates){const zt=Mt.data.subarray(mt*_t/Mt.data.BYTES_PER_ELEMENT,(mt+1)*_t/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,$,0,0,mt,Mt.width,Mt.height,1,xt,zt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,$,0,0,0,Mt.width,Mt.height,lt.depth,xt,Mt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,$,Nt,Mt.width,Mt.height,lt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?k&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,$,0,0,0,Mt.width,Mt.height,lt.depth,xt,Pt,Mt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,$,Nt,Mt.width,Mt.height,lt.depth,0,xt,Pt,Mt.data)}else{Gt&&le&&e.texStorage2D(r.TEXTURE_2D,dt,Nt,qt[0].width,qt[0].height);for(let $=0,et=qt.length;$<et;$++)Mt=qt[$],y.format!==nn?xt!==null?Gt?k&&e.compressedTexSubImage2D(r.TEXTURE_2D,$,0,0,Mt.width,Mt.height,xt,Mt.data):e.compressedTexImage2D(r.TEXTURE_2D,$,Nt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?k&&e.texSubImage2D(r.TEXTURE_2D,$,0,0,Mt.width,Mt.height,xt,Pt,Mt.data):e.texImage2D(r.TEXTURE_2D,$,Nt,Mt.width,Mt.height,0,xt,Pt,Mt.data)}else if(y.isDataArrayTexture)if(Gt){if(le&&e.texStorage3D(r.TEXTURE_2D_ARRAY,dt,Nt,lt.width,lt.height,lt.depth),k)if(y.layerUpdates.size>0){const $=Ya(lt.width,lt.height,y.format,y.type);for(const et of y.layerUpdates){const _t=lt.data.subarray(et*$/lt.data.BYTES_PER_ELEMENT,(et+1)*$/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,et,lt.width,lt.height,1,xt,Pt,_t)}y.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,xt,Pt,lt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Nt,lt.width,lt.height,lt.depth,0,xt,Pt,lt.data);else if(y.isData3DTexture)Gt?(le&&e.texStorage3D(r.TEXTURE_3D,dt,Nt,lt.width,lt.height,lt.depth),k&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,xt,Pt,lt.data)):e.texImage3D(r.TEXTURE_3D,0,Nt,lt.width,lt.height,lt.depth,0,xt,Pt,lt.data);else if(y.isFramebufferTexture){if(le)if(Gt)e.texStorage2D(r.TEXTURE_2D,dt,Nt,lt.width,lt.height);else{let $=lt.width,et=lt.height;for(let _t=0;_t<dt;_t++)e.texImage2D(r.TEXTURE_2D,_t,Nt,$,et,0,xt,Pt,null),$>>=1,et>>=1}}else if(qt.length>0){if(Gt&&le){const $=ct(qt[0]);e.texStorage2D(r.TEXTURE_2D,dt,Nt,$.width,$.height)}for(let $=0,et=qt.length;$<et;$++)Mt=qt[$],Gt?k&&e.texSubImage2D(r.TEXTURE_2D,$,0,0,xt,Pt,Mt):e.texImage2D(r.TEXTURE_2D,$,Nt,xt,Pt,Mt);y.generateMipmaps=!1}else if(Gt){if(le){const $=ct(lt);e.texStorage2D(r.TEXTURE_2D,dt,Nt,$.width,$.height)}k&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,xt,Pt,lt)}else e.texImage2D(r.TEXTURE_2D,0,Nt,xt,Pt,lt);f(y)&&c(tt),Tt.__version=Q.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function J(P,y,W){if(y.image.length!==6)return;const tt=it(P,y),nt=y.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+W);const Q=n.get(nt);if(nt.version!==Q.__version||tt===!0){e.activeTexture(r.TEXTURE0+W);const Tt=$t.getPrimaries($t.workingColorSpace),pt=y.colorSpace===Dn?null:$t.getPrimaries(y.colorSpace),vt=y.colorSpace===Dn||Tt===pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Zt=y.isCompressedTexture||y.image[0].isCompressedTexture,lt=y.image[0]&&y.image[0].isDataTexture,xt=[];for(let et=0;et<6;et++)!Zt&&!lt?xt[et]=x(y.image[et],!0,i.maxCubemapSize):xt[et]=lt?y.image[et].image:y.image[et],xt[et]=Ht(y,xt[et]);const Pt=xt[0],Nt=s.convert(y.format,y.colorSpace),Mt=s.convert(y.type),qt=v(y.internalFormat,Nt,Mt,y.colorSpace),Gt=y.isVideoTexture!==!0,le=Q.__version===void 0||tt===!0,k=nt.dataReady;let dt=T(y,Pt);ot(r.TEXTURE_CUBE_MAP,y);let $;if(Zt){Gt&&le&&e.texStorage2D(r.TEXTURE_CUBE_MAP,dt,qt,Pt.width,Pt.height);for(let et=0;et<6;et++){$=xt[et].mipmaps;for(let _t=0;_t<$.length;_t++){const mt=$[_t];y.format!==nn?Nt!==null?Gt?k&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,mt.width,mt.height,Nt,mt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,qt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,mt.width,mt.height,Nt,Mt,mt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,qt,mt.width,mt.height,0,Nt,Mt,mt.data)}}}else{if($=y.mipmaps,Gt&&le){$.length>0&&dt++;const et=ct(xt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,dt,qt,et.width,et.height)}for(let et=0;et<6;et++)if(lt){Gt?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,xt[et].width,xt[et].height,Nt,Mt,xt[et].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,qt,xt[et].width,xt[et].height,0,Nt,Mt,xt[et].data);for(let _t=0;_t<$.length;_t++){const zt=$[_t].image[et].image;Gt?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,zt.width,zt.height,Nt,Mt,zt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,qt,zt.width,zt.height,0,Nt,Mt,zt.data)}}else{Gt?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Nt,Mt,xt[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,qt,Nt,Mt,xt[et]);for(let _t=0;_t<$.length;_t++){const mt=$[_t];Gt?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,Nt,Mt,mt.image[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,qt,Nt,Mt,mt.image[et])}}}f(y)&&c(r.TEXTURE_CUBE_MAP),Q.__version=nt.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function at(P,y,W,tt,nt,Q){const Tt=s.convert(W.format,W.colorSpace),pt=s.convert(W.type),vt=v(W.internalFormat,Tt,pt,W.colorSpace),Zt=n.get(y),lt=n.get(W);if(lt.__renderTarget=y,!Zt.__hasExternalTextures){const xt=Math.max(1,y.width>>Q),Pt=Math.max(1,y.height>>Q);nt===r.TEXTURE_3D||nt===r.TEXTURE_2D_ARRAY?e.texImage3D(nt,Q,vt,xt,Pt,y.depth,0,Tt,pt,null):e.texImage2D(nt,Q,vt,xt,Pt,0,Tt,pt,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),Lt(y)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,tt,nt,lt.__webglTexture,0,Ut(y)):(nt===r.TEXTURE_2D||nt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,tt,nt,lt.__webglTexture,Q),e.bindFramebuffer(r.FRAMEBUFFER,null)}function K(P,y,W){if(r.bindRenderbuffer(r.RENDERBUFFER,P),y.depthBuffer){const tt=y.depthTexture,nt=tt&&tt.isDepthTexture?tt.type:null,Q=M(y.stencilBuffer,nt),Tt=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=Ut(y);Lt(y)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pt,Q,y.width,y.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,pt,Q,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,Q,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Tt,r.RENDERBUFFER,P)}else{const tt=y.textures;for(let nt=0;nt<tt.length;nt++){const Q=tt[nt],Tt=s.convert(Q.format,Q.colorSpace),pt=s.convert(Q.type),vt=v(Q.internalFormat,Tt,pt,Q.colorSpace),Zt=Ut(y);W&&Lt(y)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Zt,vt,y.width,y.height):Lt(y)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Zt,vt,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,vt,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function st(P,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(y.depthTexture);tt.__renderTarget=y,(!tt.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),H(y.depthTexture,0);const nt=tt.__webglTexture,Q=Ut(y);if(y.depthTexture.format===Ci)Lt(y)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0);else if(y.depthTexture.format===Bi)Lt(y)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function bt(P){const y=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){const tt=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),tt){const nt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,tt.removeEventListener("dispose",nt)};tt.addEventListener("dispose",nt),y.__depthDisposeCallback=nt}y.__boundDepthTexture=tt}if(P.depthTexture&&!y.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");st(y.__webglFramebuffer,P)}else if(W){y.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[tt]),y.__webglDepthbuffer[tt]===void 0)y.__webglDepthbuffer[tt]=r.createRenderbuffer(),K(y.__webglDepthbuffer[tt],P,!1);else{const nt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer[tt];r.bindRenderbuffer(r.RENDERBUFFER,Q),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),K(y.__webglDepthbuffer,P,!1);else{const tt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,nt=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,nt),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,nt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Bt(P,y,W){const tt=n.get(P);y!==void 0&&at(tt.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&bt(P)}function Jt(P){const y=P.texture,W=n.get(P),tt=n.get(y);P.addEventListener("dispose",R);const nt=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Tt=nt.length>1;if(Tt||(tt.__webglTexture===void 0&&(tt.__webglTexture=r.createTexture()),tt.__version=y.version,o.memory.textures++),Q){W.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer[pt]=[];for(let vt=0;vt<y.mipmaps.length;vt++)W.__webglFramebuffer[pt][vt]=r.createFramebuffer()}else W.__webglFramebuffer[pt]=r.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer=[];for(let pt=0;pt<y.mipmaps.length;pt++)W.__webglFramebuffer[pt]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(Tt)for(let pt=0,vt=nt.length;pt<vt;pt++){const Zt=n.get(nt[pt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&Lt(P)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pt=0;pt<nt.length;pt++){const vt=nt[pt];W.__webglColorRenderbuffer[pt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[pt]);const Zt=s.convert(vt.format,vt.colorSpace),lt=s.convert(vt.type),xt=v(vt.internalFormat,Zt,lt,vt.colorSpace,P.isXRRenderTarget===!0),Pt=Ut(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Pt,xt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,W.__webglColorRenderbuffer[pt])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),K(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Q){e.bindTexture(r.TEXTURE_CUBE_MAP,tt.__webglTexture),ot(r.TEXTURE_CUBE_MAP,y);for(let pt=0;pt<6;pt++)if(y.mipmaps&&y.mipmaps.length>0)for(let vt=0;vt<y.mipmaps.length;vt++)at(W.__webglFramebuffer[pt][vt],P,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,vt);else at(W.__webglFramebuffer[pt],P,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);f(y)&&c(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let pt=0,vt=nt.length;pt<vt;pt++){const Zt=nt[pt],lt=n.get(Zt);e.bindTexture(r.TEXTURE_2D,lt.__webglTexture),ot(r.TEXTURE_2D,Zt),at(W.__webglFramebuffer,P,Zt,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,0),f(Zt)&&c(r.TEXTURE_2D)}e.unbindTexture()}else{let pt=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(pt,tt.__webglTexture),ot(pt,y),y.mipmaps&&y.mipmaps.length>0)for(let vt=0;vt<y.mipmaps.length;vt++)at(W.__webglFramebuffer[vt],P,y,r.COLOR_ATTACHMENT0,pt,vt);else at(W.__webglFramebuffer,P,y,r.COLOR_ATTACHMENT0,pt,0);f(y)&&c(pt),e.unbindTexture()}P.depthBuffer&&bt(P)}function It(P){const y=P.textures;for(let W=0,tt=y.length;W<tt;W++){const nt=y[W];if(f(nt)){const Q=S(P),Tt=n.get(nt).__webglTexture;e.bindTexture(Q,Tt),c(Q),e.unbindTexture()}}}const ae=[],F=[];function Yt(P){if(P.samples>0){if(Lt(P)===!1){const y=P.textures,W=P.width,tt=P.height;let nt=r.COLOR_BUFFER_BIT;const Q=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=n.get(P),pt=y.length>1;if(pt)for(let vt=0;vt<y.length;vt++)e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let vt=0;vt<y.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=r.STENCIL_BUFFER_BIT)),pt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[vt]);const Zt=n.get(y[vt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Zt,0)}r.blitFramebuffer(0,0,W,tt,0,0,W,tt,nt,r.NEAREST),u===!0&&(ae.length=0,F.length=0,ae.push(r.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ae.push(Q),F.push(Q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,F)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),pt)for(let vt=0;vt<y.length;vt++){e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[vt]);const Zt=n.get(y[vt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,Zt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&u){const y=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function Ut(P){return Math.min(i.maxSamples,P.samples)}function Lt(P){const y=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Et(P){const y=o.render.frame;p.get(P)!==y&&(p.set(P,y),P.update())}function Ht(P,y){const W=P.colorSpace,tt=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==zi&&W!==Dn&&($t.getTransfer(W)===re?(tt!==nn||nt!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),y}function ct(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=z,this.setTexture2D=H,this.setTexture2DArray=B,this.setTexture3D=U,this.setTextureCube=O,this.rebindTextures=Bt,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Lt}function Gm(r,t){function e(n,i=Dn){let s;const o=$t.getTransfer(i);if(n===yn)return r.UNSIGNED_BYTE;if(n===Xo)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Yo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Ll)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Pl)return r.BYTE;if(n===Dl)return r.SHORT;if(n===sr)return r.UNSIGNED_SHORT;if(n===Wo)return r.INT;if(n===Jn)return r.UNSIGNED_INT;if(n===vn)return r.FLOAT;if(n===lr)return r.HALF_FLOAT;if(n===Il)return r.ALPHA;if(n===Ul)return r.RGB;if(n===nn)return r.RGBA;if(n===Nl)return r.LUMINANCE;if(n===Fl)return r.LUMINANCE_ALPHA;if(n===Ci)return r.DEPTH_COMPONENT;if(n===Bi)return r.DEPTH_STENCIL;if(n===Ol)return r.RED;if(n===qo)return r.RED_INTEGER;if(n===Bl)return r.RG;if(n===Zo)return r.RG_INTEGER;if(n===jo)return r.RGBA_INTEGER;if(n===Wr||n===Xr||n===Yr||n===qr)if(o===re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Wr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Wr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uo||n===fo||n===po||n===mo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===uo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===po)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_o||n===go||n===vo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===_o||n===go)return o===re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===vo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xo||n===Mo||n===So||n===yo||n===Eo||n===bo||n===To||n===wo||n===Ao||n===Ro||n===Co||n===Po||n===Do||n===Lo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===xo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===So)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Eo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===To)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ao)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ro)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Co)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Po)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Do)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zr||n===Io||n===Uo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Zr)return o===re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===No||n===Fo||n===Oo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Zr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===No)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Oi?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const Vm={type:"move"};class js{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,u=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const f=e.getJointPose(x,n),c=this._getHandJoint(l,x);f!==null&&(c.matrix.fromArray(f.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=f.radius),c.visible=f!==null}const p=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],m=p.position.distanceTo(d.position),h=.02,_=.005;l.inputState.pinching&&m>h+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&m<=h-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return a!==null&&(a.visible=i!==null),u!==null&&(u.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Wm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xm=`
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

}`;class Ym{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ie,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new En({vertexShader:Wm,fragmentShader:Xm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new hr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qm extends ni{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",u=1,l=null,p=null,d=null,m=null,h=null,_=null;const x=new Ym,f=e.getContextAttributes();let c=null,S=null;const v=[],M=[],T=new At;let E=null;const R=new He;R.viewport=new oe;const C=new He;C.viewport=new oe;const b=[R,C],g=new du;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=v[q];return J===void 0&&(J=new js,v[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=v[q];return J===void 0&&(J=new js,v[q]=J),J.getGripSpace()},this.getHand=function(q){let J=v[q];return J===void 0&&(J=new js,v[q]=J),J.getHandSpace()};function L(q){const J=M.indexOf(q.inputSource);if(J===-1)return;const at=v[J];at!==void 0&&(at.update(q.inputSource,q.frame,l||o),at.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",H);for(let q=0;q<v.length;q++){const J=M[q];J!==null&&(M[q]=null,v[q].disconnect(J))}D=null,z=null,x.reset(),t.setRenderTarget(c),h=null,m=null,d=null,i=null,S=null,it.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return m!==null?m:h},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(c=t.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",I),i.addEventListener("inputsourceschange",H),f.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let at=null,K=null,st=null;f.depth&&(st=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=f.stencil?Bi:Ci,K=f.stencil?Oi:Jn);const bt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:s};d=new XRWebGLBinding(i,e),m=d.createProjectionLayer(bt),i.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),S=new Qn(m.textureWidth,m.textureHeight,{format:nn,type:yn,depthTexture:new ec(m.textureWidth,m.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}else{const at={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,e,at),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new Qn(h.framebufferWidth,h.framebufferHeight,{format:nn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}S.isXRRenderTarget=!0,this.setFoveation(u),l=null,o=await i.requestReferenceSpace(a),it.setContext(i),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(q){for(let J=0;J<q.removed.length;J++){const at=q.removed[J],K=M.indexOf(at);K>=0&&(M[K]=null,v[K].disconnect(at))}for(let J=0;J<q.added.length;J++){const at=q.added[J];let K=M.indexOf(at);if(K===-1){for(let bt=0;bt<v.length;bt++)if(bt>=M.length){M.push(at),K=bt;break}else if(M[bt]===null){M[bt]=at,K=bt;break}if(K===-1)break}const st=v[K];st&&st.connect(at)}}const B=new N,U=new N;function O(q,J,at){B.setFromMatrixPosition(J.matrixWorld),U.setFromMatrixPosition(at.matrixWorld);const K=B.distanceTo(U),st=J.projectionMatrix.elements,bt=at.projectionMatrix.elements,Bt=st[14]/(st[10]-1),Jt=st[14]/(st[10]+1),It=(st[9]+1)/st[5],ae=(st[9]-1)/st[5],F=(st[8]-1)/st[0],Yt=(bt[8]+1)/bt[0],Ut=Bt*F,Lt=Bt*Yt,Et=K/(-F+Yt),Ht=Et*-F;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ht),q.translateZ(Et),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),st[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const ct=Bt+Et,P=Jt+Et,y=Ut-Ht,W=Lt+(K-Ht),tt=It*Jt/P*ct,nt=ae*Jt/P*ct;q.projectionMatrix.makePerspective(y,W,tt,nt,ct,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Z(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let J=q.near,at=q.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(at=x.depthFar)),g.near=C.near=R.near=J,g.far=C.far=R.far=at,(D!==g.near||z!==g.far)&&(i.updateRenderState({depthNear:g.near,depthFar:g.far}),D=g.near,z=g.far),R.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,g.layers.mask=R.layers.mask|C.layers.mask;const K=q.parent,st=g.cameras;Z(g,K);for(let bt=0;bt<st.length;bt++)Z(st[bt],K);st.length===2?O(g,R,C):g.projectionMatrix.copy(R.projectionMatrix),j(q,g,K)};function j(q,J,at){at===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(at.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=or*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(m===null&&h===null))return u},this.setFoveation=function(q){u=q,m!==null&&(m.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(g)};let ht=null;function ot(q,J){if(p=J.getViewerPose(l||o),_=J,p!==null){const at=p.views;h!==null&&(t.setRenderTargetFramebuffer(S,h.framebuffer),t.setRenderTarget(S));let K=!1;at.length!==g.cameras.length&&(g.cameras.length=0,K=!0);for(let bt=0;bt<at.length;bt++){const Bt=at[bt];let Jt=null;if(h!==null)Jt=h.getViewport(Bt);else{const ae=d.getViewSubImage(m,Bt);Jt=ae.viewport,bt===0&&(t.setRenderTargetTextures(S,ae.colorTexture,m.ignoreDepthValues?void 0:ae.depthStencilTexture),t.setRenderTarget(S))}let It=b[bt];It===void 0&&(It=new He,It.layers.enable(bt),It.viewport=new oe,b[bt]=It),It.matrix.fromArray(Bt.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(Bt.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),bt===0&&(g.matrix.copy(It.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),K===!0&&g.cameras.push(It)}const st=i.enabledFeatures;if(st&&st.includes("depth-sensing")){const bt=d.getDepthInformation(at[0]);bt&&bt.isValid&&bt.texture&&x.init(t,bt,i.renderState)}}for(let at=0;at<v.length;at++){const K=M[at],st=v[at];K!==null&&st!==void 0&&st.update(K,J,l||o)}ht&&ht(q,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),_=null}const it=new rc;it.setAnimationLoop(ot),this.setAnimationLoop=function(q){ht=q},this.dispose=function(){}}}const Xn=new on,Zm=new ce;function jm(r,t){function e(f,c){f.matrixAutoUpdate===!0&&f.updateMatrix(),c.value.copy(f.matrix)}function n(f,c){c.color.getRGB(f.fogColor.value,jl(r)),c.isFog?(f.fogNear.value=c.near,f.fogFar.value=c.far):c.isFogExp2&&(f.fogDensity.value=c.density)}function i(f,c,S,v,M){c.isMeshBasicMaterial||c.isMeshLambertMaterial?s(f,c):c.isMeshToonMaterial?(s(f,c),d(f,c)):c.isMeshPhongMaterial?(s(f,c),p(f,c)):c.isMeshStandardMaterial?(s(f,c),m(f,c),c.isMeshPhysicalMaterial&&h(f,c,M)):c.isMeshMatcapMaterial?(s(f,c),_(f,c)):c.isMeshDepthMaterial?s(f,c):c.isMeshDistanceMaterial?(s(f,c),x(f,c)):c.isMeshNormalMaterial?s(f,c):c.isLineBasicMaterial?(o(f,c),c.isLineDashedMaterial&&a(f,c)):c.isPointsMaterial?u(f,c,S,v):c.isSpriteMaterial?l(f,c):c.isShadowMaterial?(f.color.value.copy(c.color),f.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(f,c){f.opacity.value=c.opacity,c.color&&f.diffuse.value.copy(c.color),c.emissive&&f.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(f.map.value=c.map,e(c.map,f.mapTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,e(c.alphaMap,f.alphaMapTransform)),c.bumpMap&&(f.bumpMap.value=c.bumpMap,e(c.bumpMap,f.bumpMapTransform),f.bumpScale.value=c.bumpScale,c.side===Le&&(f.bumpScale.value*=-1)),c.normalMap&&(f.normalMap.value=c.normalMap,e(c.normalMap,f.normalMapTransform),f.normalScale.value.copy(c.normalScale),c.side===Le&&f.normalScale.value.negate()),c.displacementMap&&(f.displacementMap.value=c.displacementMap,e(c.displacementMap,f.displacementMapTransform),f.displacementScale.value=c.displacementScale,f.displacementBias.value=c.displacementBias),c.emissiveMap&&(f.emissiveMap.value=c.emissiveMap,e(c.emissiveMap,f.emissiveMapTransform)),c.specularMap&&(f.specularMap.value=c.specularMap,e(c.specularMap,f.specularMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest);const S=t.get(c),v=S.envMap,M=S.envMapRotation;v&&(f.envMap.value=v,Xn.copy(M),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),f.envMapRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(Xn)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=c.reflectivity,f.ior.value=c.ior,f.refractionRatio.value=c.refractionRatio),c.lightMap&&(f.lightMap.value=c.lightMap,f.lightMapIntensity.value=c.lightMapIntensity,e(c.lightMap,f.lightMapTransform)),c.aoMap&&(f.aoMap.value=c.aoMap,f.aoMapIntensity.value=c.aoMapIntensity,e(c.aoMap,f.aoMapTransform))}function o(f,c){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,c.map&&(f.map.value=c.map,e(c.map,f.mapTransform))}function a(f,c){f.dashSize.value=c.dashSize,f.totalSize.value=c.dashSize+c.gapSize,f.scale.value=c.scale}function u(f,c,S,v){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,f.size.value=c.size*S,f.scale.value=v*.5,c.map&&(f.map.value=c.map,e(c.map,f.uvTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,e(c.alphaMap,f.alphaMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest)}function l(f,c){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,f.rotation.value=c.rotation,c.map&&(f.map.value=c.map,e(c.map,f.mapTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,e(c.alphaMap,f.alphaMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest)}function p(f,c){f.specular.value.copy(c.specular),f.shininess.value=Math.max(c.shininess,1e-4)}function d(f,c){c.gradientMap&&(f.gradientMap.value=c.gradientMap)}function m(f,c){f.metalness.value=c.metalness,c.metalnessMap&&(f.metalnessMap.value=c.metalnessMap,e(c.metalnessMap,f.metalnessMapTransform)),f.roughness.value=c.roughness,c.roughnessMap&&(f.roughnessMap.value=c.roughnessMap,e(c.roughnessMap,f.roughnessMapTransform)),c.envMap&&(f.envMapIntensity.value=c.envMapIntensity)}function h(f,c,S){f.ior.value=c.ior,c.sheen>0&&(f.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),f.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(f.sheenColorMap.value=c.sheenColorMap,e(c.sheenColorMap,f.sheenColorMapTransform)),c.sheenRoughnessMap&&(f.sheenRoughnessMap.value=c.sheenRoughnessMap,e(c.sheenRoughnessMap,f.sheenRoughnessMapTransform))),c.clearcoat>0&&(f.clearcoat.value=c.clearcoat,f.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(f.clearcoatMap.value=c.clearcoatMap,e(c.clearcoatMap,f.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,e(c.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(f.clearcoatNormalMap.value=c.clearcoatNormalMap,e(c.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Le&&f.clearcoatNormalScale.value.negate())),c.dispersion>0&&(f.dispersion.value=c.dispersion),c.iridescence>0&&(f.iridescence.value=c.iridescence,f.iridescenceIOR.value=c.iridescenceIOR,f.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(f.iridescenceMap.value=c.iridescenceMap,e(c.iridescenceMap,f.iridescenceMapTransform)),c.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=c.iridescenceThicknessMap,e(c.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),c.transmission>0&&(f.transmission.value=c.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),c.transmissionMap&&(f.transmissionMap.value=c.transmissionMap,e(c.transmissionMap,f.transmissionMapTransform)),f.thickness.value=c.thickness,c.thicknessMap&&(f.thicknessMap.value=c.thicknessMap,e(c.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=c.attenuationDistance,f.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(f.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(f.anisotropyMap.value=c.anisotropyMap,e(c.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=c.specularIntensity,f.specularColor.value.copy(c.specularColor),c.specularColorMap&&(f.specularColorMap.value=c.specularColorMap,e(c.specularColorMap,f.specularColorMapTransform)),c.specularIntensityMap&&(f.specularIntensityMap.value=c.specularIntensityMap,e(c.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,c){c.matcap&&(f.matcap.value=c.matcap)}function x(f,c){const S=t.get(c).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Km(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function u(S,v){const M=v.program;n.uniformBlockBinding(S,M)}function l(S,v){let M=i[S.id];M===void 0&&(_(S),M=p(S),i[S.id]=M,S.addEventListener("dispose",f));const T=v.program;n.updateUBOMapping(S,T);const E=t.render.frame;s[S.id]!==E&&(m(S),s[S.id]=E)}function p(S){const v=d();S.__bindingPointIndex=v;const M=r.createBuffer(),T=S.__size,E=S.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,T,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,M),M}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(S){const v=i[S.id],M=S.uniforms,T=S.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let E=0,R=M.length;E<R;E++){const C=Array.isArray(M[E])?M[E]:[M[E]];for(let b=0,g=C.length;b<g;b++){const D=C[b];if(h(D,E,b,T)===!0){const z=D.__offset,L=Array.isArray(D.value)?D.value:[D.value];let I=0;for(let H=0;H<L.length;H++){const B=L[H],U=x(B);typeof B=="number"||typeof B=="boolean"?(D.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,z+I,D.__data)):B.isMatrix3?(D.__data[0]=B.elements[0],D.__data[1]=B.elements[1],D.__data[2]=B.elements[2],D.__data[3]=0,D.__data[4]=B.elements[3],D.__data[5]=B.elements[4],D.__data[6]=B.elements[5],D.__data[7]=0,D.__data[8]=B.elements[6],D.__data[9]=B.elements[7],D.__data[10]=B.elements[8],D.__data[11]=0):(B.toArray(D.__data,I),I+=U.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,z,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(S,v,M,T){const E=S.value,R=v+"_"+M;if(T[R]===void 0)return typeof E=="number"||typeof E=="boolean"?T[R]=E:T[R]=E.clone(),!0;{const C=T[R];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return T[R]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function _(S){const v=S.uniforms;let M=0;const T=16;for(let R=0,C=v.length;R<C;R++){const b=Array.isArray(v[R])?v[R]:[v[R]];for(let g=0,D=b.length;g<D;g++){const z=b[g],L=Array.isArray(z.value)?z.value:[z.value];for(let I=0,H=L.length;I<H;I++){const B=L[I],U=x(B),O=M%T,Z=O%U.boundary,j=O+Z;M+=Z,j!==0&&T-j<U.storage&&(M+=T-j),z.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=U.storage}}}const E=M%T;return E>0&&(M+=T-E),S.__size=M,S.__cache={},this}function x(S){const v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function f(S){const v=S.target;v.removeEventListener("dispose",f);const M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function c(){for(const S in i)r.deleteBuffer(i[S]);o=[],i={},s={}}return{bind:u,update:l,dispose:c}}class $m{constructor(t={}){const{canvas:e=Rh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:l=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const _=new Uint32Array(4),x=new Int32Array(4);let f=null,c=null;const S=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Oe,this.toneMapping=In,this.toneMappingExposure=1;const M=this;let T=!1,E=0,R=0,C=null,b=-1,g=null;const D=new oe,z=new oe;let L=null;const I=new Dt(0);let H=0,B=e.width,U=e.height,O=1,Z=null,j=null;const ht=new oe(0,0,B,U),ot=new oe(0,0,B,U);let it=!1;const q=new ta;let J=!1,at=!1;this.transmissionResolutionScale=1;const K=new ce,st=new ce,bt=new N,Bt=new oe,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let It=!1;function ae(){return C===null?O:1}let F=n;function Yt(w,G){return e.getContext(w,G)}try{const w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:u,preserveDrawingBuffer:l,powerPreference:p,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vo}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",mt,!1),F===null){const G="webgl2";if(F=Yt(G,w),F===null)throw Yt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ut,Lt,Et,Ht,ct,P,y,W,tt,nt,Q,Tt,pt,vt,Zt,lt,xt,Pt,Nt,Mt,qt,Gt,le,k;function dt(){Ut=new op(F),Ut.init(),Gt=new Gm(F,Ut),Lt=new tp(F,Ut,t,Gt),Et=new km(F,Ut),Lt.reverseDepthBuffer&&m&&Et.buffers.depth.setReversed(!0),Ht=new cp(F),ct=new Am,P=new Hm(F,Ut,Et,ct,Lt,Gt,Ht),y=new np(M),W=new sp(M),tt=new mu(F),le=new Jf(F,tt),nt=new ap(F,tt,Ht,le),Q=new up(F,nt,tt,Ht),Nt=new hp(F,Lt,P),lt=new ep(ct),Tt=new wm(M,y,W,Ut,Lt,le,lt),pt=new jm(M,ct),vt=new Cm,Zt=new Nm(Ut),Pt=new $f(M,y,W,Et,Q,h,u),xt=new Bm(M,Q,Lt),k=new Km(F,Ht,Lt,Et),Mt=new Qf(F,Ut,Ht),qt=new lp(F,Ut,Ht),Ht.programs=Tt.programs,M.capabilities=Lt,M.extensions=Ut,M.properties=ct,M.renderLists=vt,M.shadowMap=xt,M.state=Et,M.info=Ht}dt();const $=new qm(M,F);this.xr=$,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=Ut.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ut.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(w){w!==void 0&&(O=w,this.setSize(B,U,!1))},this.getSize=function(w){return w.set(B,U)},this.setSize=function(w,G,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,U=G,e.width=Math.floor(w*O),e.height=Math.floor(G*O),X===!0&&(e.style.width=w+"px",e.style.height=G+"px"),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(B*O,U*O).floor()},this.setDrawingBufferSize=function(w,G,X){B=w,U=G,O=X,e.width=Math.floor(w*X),e.height=Math.floor(G*X),this.setViewport(0,0,w,G)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(ht)},this.setViewport=function(w,G,X,Y){w.isVector4?ht.set(w.x,w.y,w.z,w.w):ht.set(w,G,X,Y),Et.viewport(D.copy(ht).multiplyScalar(O).round())},this.getScissor=function(w){return w.copy(ot)},this.setScissor=function(w,G,X,Y){w.isVector4?ot.set(w.x,w.y,w.z,w.w):ot.set(w,G,X,Y),Et.scissor(z.copy(ot).multiplyScalar(O).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(w){Et.setScissorTest(it=w)},this.setOpaqueSort=function(w){Z=w},this.setTransparentSort=function(w){j=w},this.getClearColor=function(w){return w.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(w=!0,G=!0,X=!0){let Y=0;if(w){let V=!1;if(C!==null){const rt=C.texture.format;V=rt===jo||rt===Zo||rt===qo}if(V){const rt=C.texture.type,ft=rt===yn||rt===Jn||rt===sr||rt===Oi||rt===Xo||rt===Yo,gt=Pt.getClearColor(),St=Pt.getClearAlpha(),Ft=gt.r,Ot=gt.g,Rt=gt.b;ft?(_[0]=Ft,_[1]=Ot,_[2]=Rt,_[3]=St,F.clearBufferuiv(F.COLOR,0,_)):(x[0]=Ft,x[1]=Ot,x[2]=Rt,x[3]=St,F.clearBufferiv(F.COLOR,0,x))}else Y|=F.COLOR_BUFFER_BIT}G&&(Y|=F.DEPTH_BUFFER_BIT),X&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Pt.dispose(),vt.dispose(),Zt.dispose(),ct.dispose(),y.dispose(),W.dispose(),Q.dispose(),le.dispose(),k.dispose(),Tt.dispose(),$.dispose(),$.removeEventListener("sessionstart",oa),$.removeEventListener("sessionend",aa),Bn.stop()};function et(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=Ht.autoReset,G=xt.enabled,X=xt.autoUpdate,Y=xt.needsUpdate,V=xt.type;dt(),Ht.autoReset=w,xt.enabled=G,xt.autoUpdate=X,xt.needsUpdate=Y,xt.type=V}function mt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function zt(w){const G=w.target;G.removeEventListener("dispose",zt),de(G)}function de(w){be(w),ct.remove(w)}function be(w){const G=ct.get(w).programs;G!==void 0&&(G.forEach(function(X){Tt.releaseProgram(X)}),w.isShaderMaterial&&Tt.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,X,Y,V,rt){G===null&&(G=Jt);const ft=V.isMesh&&V.matrixWorld.determinant()<0,gt=Sc(w,G,X,Y,V);Et.setMaterial(Y,ft);let St=X.index,Ft=1;if(Y.wireframe===!0){if(St=nt.getWireframeAttribute(X),St===void 0)return;Ft=2}const Ot=X.drawRange,Rt=X.attributes.position;let jt=Ot.start*Ft,Qt=(Ot.start+Ot.count)*Ft;rt!==null&&(jt=Math.max(jt,rt.start*Ft),Qt=Math.min(Qt,(rt.start+rt.count)*Ft)),St!==null?(jt=Math.max(jt,0),Qt=Math.min(Qt,St.count)):Rt!=null&&(jt=Math.max(jt,0),Qt=Math.min(Qt,Rt.count));const me=Qt-jt;if(me<0||me===1/0)return;le.setup(V,Y,gt,X,St);let fe,Kt=Mt;if(St!==null&&(fe=tt.get(St),Kt=qt,Kt.setIndex(fe)),V.isMesh)Y.wireframe===!0?(Et.setLineWidth(Y.wireframeLinewidth*ae()),Kt.setMode(F.LINES)):Kt.setMode(F.TRIANGLES);else if(V.isLine){let Ct=Y.linewidth;Ct===void 0&&(Ct=1),Et.setLineWidth(Ct*ae()),V.isLineSegments?Kt.setMode(F.LINES):V.isLineLoop?Kt.setMode(F.LINE_LOOP):Kt.setMode(F.LINE_STRIP)}else V.isPoints?Kt.setMode(F.POINTS):V.isSprite&&Kt.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Kt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ut.get("WEBGL_multi_draw"))Kt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ct=V._multiDrawStarts,Ee=V._multiDrawCounts,te=V._multiDrawCount,Ke=St?tt.get(St).bytesPerElement:1,ri=ct.get(Y).currentProgram.getUniforms();for(let Be=0;Be<te;Be++)ri.setValue(F,"_gl_DrawID",Be),Kt.render(Ct[Be]/Ke,Ee[Be])}else if(V.isInstancedMesh)Kt.renderInstances(jt,me,V.count);else if(X.isInstancedBufferGeometry){const Ct=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ee=Math.min(X.instanceCount,Ct);Kt.renderInstances(jt,me,Ee)}else Kt.render(jt,me)};function ne(w,G,X){w.transparent===!0&&w.side===gn&&w.forceSinglePass===!1?(w.side=Le,w.needsUpdate=!0,pr(w,G,X),w.side=Nn,w.needsUpdate=!0,pr(w,G,X),w.side=gn):pr(w,G,X)}this.compile=function(w,G,X=null){X===null&&(X=w),c=Zt.get(X),c.init(G),v.push(c),X.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(c.pushLight(V),V.castShadow&&c.pushShadow(V))}),w!==X&&w.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(c.pushLight(V),V.castShadow&&c.pushShadow(V))}),c.setupLights();const Y=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const rt=V.material;if(rt)if(Array.isArray(rt))for(let ft=0;ft<rt.length;ft++){const gt=rt[ft];ne(gt,X,V),Y.add(gt)}else ne(rt,X,V),Y.add(rt)}),v.pop(),c=null,Y},this.compileAsync=function(w,G,X=null){const Y=this.compile(w,G,X);return new Promise(V=>{function rt(){if(Y.forEach(function(ft){ct.get(ft).currentProgram.isReady()&&Y.delete(ft)}),Y.size===0){V(w);return}setTimeout(rt,10)}Ut.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let je=null;function hn(w){je&&je(w)}function oa(){Bn.stop()}function aa(){Bn.start()}const Bn=new rc;Bn.setAnimationLoop(hn),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(w){je=w,$.setAnimationLoop(w),w===null?Bn.stop():Bn.start()},$.addEventListener("sessionstart",oa),$.addEventListener("sessionend",aa),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(G),G=$.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,G,C),c=Zt.get(w,v.length),c.init(G),v.push(c),st.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),q.setFromProjectionMatrix(st),at=this.localClippingEnabled,J=lt.init(this.clippingPlanes,at),f=vt.get(w,S.length),f.init(),S.push(f),$.enabled===!0&&$.isPresenting===!0){const rt=M.xr.getDepthSensingMesh();rt!==null&&ms(rt,G,-1/0,M.sortObjects)}ms(w,G,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(Z,j),It=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,It&&Pt.addToRenderList(f,w),this.info.render.frame++,J===!0&&lt.beginShadows();const X=c.state.shadowsArray;xt.render(X,w,G),J===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=f.opaque,V=f.transmissive;if(c.setupLights(),G.isArrayCamera){const rt=G.cameras;if(V.length>0)for(let ft=0,gt=rt.length;ft<gt;ft++){const St=rt[ft];ca(Y,V,w,St)}It&&Pt.render(w);for(let ft=0,gt=rt.length;ft<gt;ft++){const St=rt[ft];la(f,w,St,St.viewport)}}else V.length>0&&ca(Y,V,w,G),It&&Pt.render(w),la(f,w,G);C!==null&&R===0&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(M,w,G),le.resetDefaultState(),b=-1,g=null,v.pop(),v.length>0?(c=v[v.length-1],J===!0&&lt.setGlobalState(M.clippingPlanes,c.state.camera)):c=null,S.pop(),S.length>0?f=S[S.length-1]:f=null};function ms(w,G,X,Y){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)c.pushLight(w),w.castShadow&&c.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||q.intersectsSprite(w)){Y&&Bt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(st);const ft=Q.update(w),gt=w.material;gt.visible&&f.push(w,ft,gt,X,Bt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||q.intersectsObject(w))){const ft=Q.update(w),gt=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Bt.copy(w.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Bt.copy(ft.boundingSphere.center)),Bt.applyMatrix4(w.matrixWorld).applyMatrix4(st)),Array.isArray(gt)){const St=ft.groups;for(let Ft=0,Ot=St.length;Ft<Ot;Ft++){const Rt=St[Ft],jt=gt[Rt.materialIndex];jt&&jt.visible&&f.push(w,ft,jt,X,Bt.z,Rt)}}else gt.visible&&f.push(w,ft,gt,X,Bt.z,null)}}const rt=w.children;for(let ft=0,gt=rt.length;ft<gt;ft++)ms(rt[ft],G,X,Y)}function la(w,G,X,Y){const V=w.opaque,rt=w.transmissive,ft=w.transparent;c.setupLightsView(X),J===!0&&lt.setGlobalState(M.clippingPlanes,X),Y&&Et.viewport(D.copy(Y)),V.length>0&&fr(V,G,X),rt.length>0&&fr(rt,G,X),ft.length>0&&fr(ft,G,X),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function ca(w,G,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[Y.id]===void 0&&(c.state.transmissionRenderTarget[Y.id]=new Qn(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float")?lr:yn,minFilter:Kn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const rt=c.state.transmissionRenderTarget[Y.id],ft=Y.viewport||D;rt.setSize(ft.z*M.transmissionResolutionScale,ft.w*M.transmissionResolutionScale);const gt=M.getRenderTarget();M.setRenderTarget(rt),M.getClearColor(I),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),It&&Pt.render(X);const St=M.toneMapping;M.toneMapping=In;const Ft=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),c.setupLightsView(Y),J===!0&&lt.setGlobalState(M.clippingPlanes,Y),fr(w,X,Y),P.updateMultisampleRenderTarget(rt),P.updateRenderTargetMipmap(rt),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Rt=0,jt=G.length;Rt<jt;Rt++){const Qt=G[Rt],me=Qt.object,fe=Qt.geometry,Kt=Qt.material,Ct=Qt.group;if(Kt.side===gn&&me.layers.test(Y.layers)){const Ee=Kt.side;Kt.side=Le,Kt.needsUpdate=!0,ha(me,X,Y,fe,Kt,Ct),Kt.side=Ee,Kt.needsUpdate=!0,Ot=!0}}Ot===!0&&(P.updateMultisampleRenderTarget(rt),P.updateRenderTargetMipmap(rt))}M.setRenderTarget(gt),M.setClearColor(I,H),Ft!==void 0&&(Y.viewport=Ft),M.toneMapping=St}function fr(w,G,X){const Y=G.isScene===!0?G.overrideMaterial:null;for(let V=0,rt=w.length;V<rt;V++){const ft=w[V],gt=ft.object,St=ft.geometry,Ft=Y===null?ft.material:Y,Ot=ft.group;gt.layers.test(X.layers)&&ha(gt,G,X,St,Ft,Ot)}}function ha(w,G,X,Y,V,rt){w.onBeforeRender(M,G,X,Y,V,rt),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(M,G,X,Y,w,rt),V.transparent===!0&&V.side===gn&&V.forceSinglePass===!1?(V.side=Le,V.needsUpdate=!0,M.renderBufferDirect(X,G,Y,V,w,rt),V.side=Nn,V.needsUpdate=!0,M.renderBufferDirect(X,G,Y,V,w,rt),V.side=gn):M.renderBufferDirect(X,G,Y,V,w,rt),w.onAfterRender(M,G,X,Y,V,rt)}function pr(w,G,X){G.isScene!==!0&&(G=Jt);const Y=ct.get(w),V=c.state.lights,rt=c.state.shadowsArray,ft=V.state.version,gt=Tt.getParameters(w,V.state,rt,G,X),St=Tt.getProgramCacheKey(gt);let Ft=Y.programs;Y.environment=w.isMeshStandardMaterial?G.environment:null,Y.fog=G.fog,Y.envMap=(w.isMeshStandardMaterial?W:y).get(w.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,Ft===void 0&&(w.addEventListener("dispose",zt),Ft=new Map,Y.programs=Ft);let Ot=Ft.get(St);if(Ot!==void 0){if(Y.currentProgram===Ot&&Y.lightsStateVersion===ft)return da(w,gt),Ot}else gt.uniforms=Tt.getUniforms(w),w.onBeforeCompile(gt,M),Ot=Tt.acquireProgram(gt,St),Ft.set(St,Ot),Y.uniforms=gt.uniforms;const Rt=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Rt.clippingPlanes=lt.uniform),da(w,gt),Y.needsLights=Ec(w),Y.lightsStateVersion=ft,Y.needsLights&&(Rt.ambientLightColor.value=V.state.ambient,Rt.lightProbe.value=V.state.probe,Rt.directionalLights.value=V.state.directional,Rt.directionalLightShadows.value=V.state.directionalShadow,Rt.spotLights.value=V.state.spot,Rt.spotLightShadows.value=V.state.spotShadow,Rt.rectAreaLights.value=V.state.rectArea,Rt.ltc_1.value=V.state.rectAreaLTC1,Rt.ltc_2.value=V.state.rectAreaLTC2,Rt.pointLights.value=V.state.point,Rt.pointLightShadows.value=V.state.pointShadow,Rt.hemisphereLights.value=V.state.hemi,Rt.directionalShadowMap.value=V.state.directionalShadowMap,Rt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Rt.spotShadowMap.value=V.state.spotShadowMap,Rt.spotLightMatrix.value=V.state.spotLightMatrix,Rt.spotLightMap.value=V.state.spotLightMap,Rt.pointShadowMap.value=V.state.pointShadowMap,Rt.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=Ot,Y.uniformsList=null,Ot}function ua(w){if(w.uniformsList===null){const G=w.currentProgram.getUniforms();w.uniformsList=jr.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function da(w,G){const X=ct.get(w);X.outputColorSpace=G.outputColorSpace,X.batching=G.batching,X.batchingColor=G.batchingColor,X.instancing=G.instancing,X.instancingColor=G.instancingColor,X.instancingMorph=G.instancingMorph,X.skinning=G.skinning,X.morphTargets=G.morphTargets,X.morphNormals=G.morphNormals,X.morphColors=G.morphColors,X.morphTargetsCount=G.morphTargetsCount,X.numClippingPlanes=G.numClippingPlanes,X.numIntersection=G.numClipIntersection,X.vertexAlphas=G.vertexAlphas,X.vertexTangents=G.vertexTangents,X.toneMapping=G.toneMapping}function Sc(w,G,X,Y,V){G.isScene!==!0&&(G=Jt),P.resetTextureUnits();const rt=G.fog,ft=Y.isMeshStandardMaterial?G.environment:null,gt=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:zi,St=(Y.isMeshStandardMaterial?W:y).get(Y.envMap||ft),Ft=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ot=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Rt=!!X.morphAttributes.position,jt=!!X.morphAttributes.normal,Qt=!!X.morphAttributes.color;let me=In;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(me=M.toneMapping);const fe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Kt=fe!==void 0?fe.length:0,Ct=ct.get(Y),Ee=c.state.lights;if(J===!0&&(at===!0||w!==g)){const Re=w===g&&Y.id===b;lt.setState(Y,w,Re)}let te=!1;Y.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Ee.state.version||Ct.outputColorSpace!==gt||V.isBatchedMesh&&Ct.batching===!1||!V.isBatchedMesh&&Ct.batching===!0||V.isBatchedMesh&&Ct.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ct.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ct.instancing===!1||!V.isInstancedMesh&&Ct.instancing===!0||V.isSkinnedMesh&&Ct.skinning===!1||!V.isSkinnedMesh&&Ct.skinning===!0||V.isInstancedMesh&&Ct.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ct.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ct.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ct.instancingMorph===!1&&V.morphTexture!==null||Ct.envMap!==St||Y.fog===!0&&Ct.fog!==rt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==lt.numPlanes||Ct.numIntersection!==lt.numIntersection)||Ct.vertexAlphas!==Ft||Ct.vertexTangents!==Ot||Ct.morphTargets!==Rt||Ct.morphNormals!==jt||Ct.morphColors!==Qt||Ct.toneMapping!==me||Ct.morphTargetsCount!==Kt)&&(te=!0):(te=!0,Ct.__version=Y.version);let Ke=Ct.currentProgram;te===!0&&(Ke=pr(Y,G,V));let ri=!1,Be=!1,Vi=!1;const he=Ke.getUniforms(),Ve=Ct.uniforms;if(Et.useProgram(Ke.program)&&(ri=!0,Be=!0,Vi=!0),Y.id!==b&&(b=Y.id,Be=!0),ri||g!==w){Et.buffers.depth.getReversed()?(K.copy(w.projectionMatrix),Ph(K),Dh(K),he.setValue(F,"projectionMatrix",K)):he.setValue(F,"projectionMatrix",w.projectionMatrix),he.setValue(F,"viewMatrix",w.matrixWorldInverse);const Ue=he.map.cameraPosition;Ue!==void 0&&Ue.setValue(F,bt.setFromMatrixPosition(w.matrixWorld)),Lt.logarithmicDepthBuffer&&he.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&he.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),g!==w&&(g=w,Be=!0,Vi=!0)}if(V.isSkinnedMesh){he.setOptional(F,V,"bindMatrix"),he.setOptional(F,V,"bindMatrixInverse");const Re=V.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),he.setValue(F,"boneTexture",Re.boneTexture,P))}V.isBatchedMesh&&(he.setOptional(F,V,"batchingTexture"),he.setValue(F,"batchingTexture",V._matricesTexture,P),he.setOptional(F,V,"batchingIdTexture"),he.setValue(F,"batchingIdTexture",V._indirectTexture,P),he.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&he.setValue(F,"batchingColorTexture",V._colorsTexture,P));const We=X.morphAttributes;if((We.position!==void 0||We.normal!==void 0||We.color!==void 0)&&Nt.update(V,X,Ke),(Be||Ct.receiveShadow!==V.receiveShadow)&&(Ct.receiveShadow=V.receiveShadow,he.setValue(F,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Ve.envMap.value=St,Ve.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&G.environment!==null&&(Ve.envMapIntensity.value=G.environmentIntensity),Be&&(he.setValue(F,"toneMappingExposure",M.toneMappingExposure),Ct.needsLights&&yc(Ve,Vi),rt&&Y.fog===!0&&pt.refreshFogUniforms(Ve,rt),pt.refreshMaterialUniforms(Ve,Y,O,U,c.state.transmissionRenderTarget[w.id]),jr.upload(F,ua(Ct),Ve,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(jr.upload(F,ua(Ct),Ve,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&he.setValue(F,"center",V.center),he.setValue(F,"modelViewMatrix",V.modelViewMatrix),he.setValue(F,"normalMatrix",V.normalMatrix),he.setValue(F,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Re=Y.uniformsGroups;for(let Ue=0,_s=Re.length;Ue<_s;Ue++){const zn=Re[Ue];k.update(zn,Ke),k.bind(zn,Ke)}}return Ke}function yc(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function Ec(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,G,X){ct.get(w.texture).__webglTexture=G,ct.get(w.depthTexture).__webglTexture=X;const Y=ct.get(w);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||Ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,G){const X=ct.get(w);X.__webglFramebuffer=G,X.__useDefaultFramebuffer=G===void 0};const bc=F.createFramebuffer();this.setRenderTarget=function(w,G=0,X=0){C=w,E=G,R=X;let Y=!0,V=null,rt=!1,ft=!1;if(w){const St=ct.get(w);if(St.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(F.FRAMEBUFFER,null),Y=!1;else if(St.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(St.__hasExternalTextures)P.rebindTextures(w,ct.get(w.texture).__webglTexture,ct.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Rt=w.depthTexture;if(St.__boundDepthTexture!==Rt){if(Rt!==null&&ct.has(Rt)&&(w.width!==Rt.image.width||w.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}const Ft=w.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(ft=!0);const Ot=ct.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ot[G])?V=Ot[G][X]:V=Ot[G],rt=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?V=ct.get(w).__webglMultisampledFramebuffer:Array.isArray(Ot)?V=Ot[X]:V=Ot,D.copy(w.viewport),z.copy(w.scissor),L=w.scissorTest}else D.copy(ht).multiplyScalar(O).floor(),z.copy(ot).multiplyScalar(O).floor(),L=it;if(X!==0&&(V=bc),Et.bindFramebuffer(F.FRAMEBUFFER,V)&&Y&&Et.drawBuffers(w,V),Et.viewport(D),Et.scissor(z),Et.setScissorTest(L),rt){const St=ct.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,St.__webglTexture,X)}else if(ft){const St=ct.get(w.texture),Ft=G;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.__webglTexture,X,Ft)}else if(w!==null&&X!==0){const St=ct.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,St.__webglTexture,X)}b=-1},this.readRenderTargetPixels=function(w,G,X,Y,V,rt,ft){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(gt=gt[ft]),gt){Et.bindFramebuffer(F.FRAMEBUFFER,gt);try{const St=w.texture,Ft=St.format,Ot=St.type;if(!Lt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-Y&&X>=0&&X<=w.height-V&&F.readPixels(G,X,Y,V,Gt.convert(Ft),Gt.convert(Ot),rt)}finally{const St=C!==null?ct.get(C).__webglFramebuffer:null;Et.bindFramebuffer(F.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(w,G,X,Y,V,rt,ft){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(gt=gt[ft]),gt){const St=w.texture,Ft=St.format,Ot=St.type;if(!Lt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=w.width-Y&&X>=0&&X<=w.height-V){Et.bindFramebuffer(F.FRAMEBUFFER,gt);const Rt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Rt),F.bufferData(F.PIXEL_PACK_BUFFER,rt.byteLength,F.STREAM_READ),F.readPixels(G,X,Y,V,Gt.convert(Ft),Gt.convert(Ot),0);const jt=C!==null?ct.get(C).__webglFramebuffer:null;Et.bindFramebuffer(F.FRAMEBUFFER,jt);const Qt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ch(F,Qt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Rt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,rt),F.deleteBuffer(Rt),F.deleteSync(Qt),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,G=null,X=0){w.isTexture!==!0&&(bi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1]);const Y=Math.pow(2,-X),V=Math.floor(w.image.width*Y),rt=Math.floor(w.image.height*Y),ft=G!==null?G.x:0,gt=G!==null?G.y:0;P.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,ft,gt,V,rt),Et.unbindTexture()};const Tc=F.createFramebuffer(),wc=F.createFramebuffer();this.copyTextureToTexture=function(w,G,X=null,Y=null,V=0,rt=null){w.isTexture!==!0&&(bi("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,w=arguments[1],G=arguments[2],rt=arguments[3]||0,X=null),rt===null&&(V!==0?(bi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=V,V=0):rt=0);let ft,gt,St,Ft,Ot,Rt,jt,Qt,me;const fe=w.isCompressedTexture?w.mipmaps[rt]:w.image;if(X!==null)ft=X.max.x-X.min.x,gt=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,Ft=X.min.x,Ot=X.min.y,Rt=X.isBox3?X.min.z:0;else{const We=Math.pow(2,-V);ft=Math.floor(fe.width*We),gt=Math.floor(fe.height*We),w.isDataArrayTexture?St=fe.depth:w.isData3DTexture?St=Math.floor(fe.depth*We):St=1,Ft=0,Ot=0,Rt=0}Y!==null?(jt=Y.x,Qt=Y.y,me=Y.z):(jt=0,Qt=0,me=0);const Kt=Gt.convert(G.format),Ct=Gt.convert(G.type);let Ee;G.isData3DTexture?(P.setTexture3D(G,0),Ee=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(P.setTexture2DArray(G,0),Ee=F.TEXTURE_2D_ARRAY):(P.setTexture2D(G,0),Ee=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);const te=F.getParameter(F.UNPACK_ROW_LENGTH),Ke=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ri=F.getParameter(F.UNPACK_SKIP_PIXELS),Be=F.getParameter(F.UNPACK_SKIP_ROWS),Vi=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,fe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ft),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ot),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Rt);const he=w.isDataArrayTexture||w.isData3DTexture,Ve=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){const We=ct.get(w),Re=ct.get(G),Ue=ct.get(We.__renderTarget),_s=ct.get(Re.__renderTarget);Et.bindFramebuffer(F.READ_FRAMEBUFFER,Ue.__webglFramebuffer),Et.bindFramebuffer(F.DRAW_FRAMEBUFFER,_s.__webglFramebuffer);for(let zn=0;zn<St;zn++)he&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ct.get(w).__webglTexture,V,Rt+zn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ct.get(G).__webglTexture,rt,me+zn)),F.blitFramebuffer(Ft,Ot,ft,gt,jt,Qt,ft,gt,F.DEPTH_BUFFER_BIT,F.NEAREST);Et.bindFramebuffer(F.READ_FRAMEBUFFER,null),Et.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||ct.has(w)){const We=ct.get(w),Re=ct.get(G);Et.bindFramebuffer(F.READ_FRAMEBUFFER,Tc),Et.bindFramebuffer(F.DRAW_FRAMEBUFFER,wc);for(let Ue=0;Ue<St;Ue++)he?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,We.__webglTexture,V,Rt+Ue):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,We.__webglTexture,V),Ve?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.__webglTexture,rt,me+Ue):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Re.__webglTexture,rt),V!==0?F.blitFramebuffer(Ft,Ot,ft,gt,jt,Qt,ft,gt,F.COLOR_BUFFER_BIT,F.NEAREST):Ve?F.copyTexSubImage3D(Ee,rt,jt,Qt,me+Ue,Ft,Ot,ft,gt):F.copyTexSubImage2D(Ee,rt,jt,Qt,Ft,Ot,ft,gt);Et.bindFramebuffer(F.READ_FRAMEBUFFER,null),Et.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ve?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ee,rt,jt,Qt,me,ft,gt,St,Kt,Ct,fe.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Ee,rt,jt,Qt,me,ft,gt,St,Kt,fe.data):F.texSubImage3D(Ee,rt,jt,Qt,me,ft,gt,St,Kt,Ct,fe):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,rt,jt,Qt,ft,gt,Kt,Ct,fe.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,rt,jt,Qt,fe.width,fe.height,Kt,fe.data):F.texSubImage2D(F.TEXTURE_2D,rt,jt,Qt,ft,gt,Kt,Ct,fe);F.pixelStorei(F.UNPACK_ROW_LENGTH,te),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ke),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ri),F.pixelStorei(F.UNPACK_SKIP_ROWS,Be),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Vi),rt===0&&G.generateMipmaps&&F.generateMipmap(Ee),Et.unbindTexture()},this.copyTextureToTexture3D=function(w,G,X=null,Y=null,V=0){return w.isTexture!==!0&&(bi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,w=arguments[2],G=arguments[3],V=arguments[4]||0),bi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,G,X,Y,V)},this.initRenderTarget=function(w){ct.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),Et.unbindTexture()},this.resetState=function(){E=0,R=0,C=null,Et.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}const Di=.0254,A=r=>r*Di,yt={W:504,L:1596,PLINTH:20,WALL_H:132,SLAB_T:6,PARAPET_H:40},ee={northGarden:{x1:0,z1:0,x2:504,z2:72},outerStore:{x1:169,z1:0,x2:275,z2:72},bed3:{x1:9,z1:81,x2:165,z2:249},studyLobby:{x1:169,z1:81,x2:275,z2:253},bed4:{x1:279,z1:81,x2:435,z2:249},bath3:{x1:9,z1:253,x2:99,z2:325},dress3:{x1:103,z1:253,x2:165,z2:325},dress4:{x1:279,z1:253,x2:341,z2:325},bath4:{x1:345,z1:253,x2:435,z2:325},westCourt:{x1:0,z1:334,x2:78,z2:704},staircase:{x1:87,z1:329,x2:219,z2:425},commonBath:{x1:87,z1:429,x2:171,z2:493},outsideBasin:{x1:175,z1:429,x2:219,z2:493},dress2:{x1:279,z1:329,x2:341,z2:401},bath2:{x1:345,z1:329,x2:435,z2:401},bed2:{x1:279,z1:405,x2:435,z2:573},mandir:{x1:279,z1:577,x2:365,z2:643},kitchenStore:{x1:369,z1:577,x2:435,z2:643},dining:{x1:87,z1:497,x2:275,z2:704},breezeway:{x1:181,z1:704,x2:275,z2:795},kitchen:{x1:279,z1:647,x2:435,z2:791},masterBath:{x1:9,z1:713,x2:105,z2:791},masterDress:{x1:109,z1:713,x2:177,z2:791},parentsMaster:{x1:9,z1:795,x2:177,z2:987},drawing:{x1:181,z1:795,x2:435,z2:1011},verandah:{x1:0,z1:996,x2:252,z2:1104},carPorch:{x1:252,z1:1020,x2:444,z2:1236},frontLawn:{x1:0,z1:1104,x2:252,z2:1596},driveway:{x1:252,z1:1236,x2:444,z2:1596},eastGarden:{x1:444,z1:72,x2:504,z2:1596}},en=[{id:"front-lawn",name:"South Front Lawn",dims:`21'0" × 41'0" • Main Entry Garden`,shortDims:`21'0" × 41'0"`,...ee.frontLawn,floorY:0,spawn:{x:145,z:1365,yaw:.12},color:"#3b7a47"},{id:"driveway",name:"Paved Driveway",dims:`16'0" × 30'0" • Front Approach`,shortDims:`16'0" × 30'0"`,...ee.driveway,floorY:0,spawn:{x:348,z:1410,yaw:-.18},color:"#7a7f86"},{id:"car-porch",name:"Car Parking Porch",dims:`16'0" × 18'0" • 288 sq.ft. Covered Porch`,shortDims:`16'0" × 18'0"`,...ee.carPorch,floorY:0,spawn:{x:292,z:1185,yaw:.25},color:"#5f646b"},{id:"verandah",name:"Covered Front Verandah",dims:`21'0" × 9'0"/7'0" • 177 sq.ft. SW Deck`,shortDims:`21'0" × 9'/7'`,...ee.verandah,floorY:yt.PLINTH,spawn:{x:145,z:1055,yaw:.35},color:"#c9a67a"},{id:"drawing",name:"Big Drawing Room",dims:`21'2" × 18'0" • 381 sq.ft. Stepped Pavilion`,shortDims:`21'2" × 18'0"`,...ee.drawing,floorY:yt.PLINTH,spawn:{x:245,z:960,yaw:-.55},color:"#e5d9c3"},{id:"parents-master",name:"Parents' Master Suite",dims:`14'0" × 16'0" • 224 sq.ft. + Verandah Door`,shortDims:`14'0" × 16'0"`,...ee.parentsMaster,floorY:yt.PLINTH,spawn:{x:132,z:925,yaw:.65},color:"#d8c3a5"},{id:"master-bath",name:"Master Bath",dims:`8'0" × 6'6"`,shortDims:`8'0" × 6'6"`,...ee.masterBath,floorY:yt.PLINTH,spawn:{x:60,z:752,yaw:0},color:"#b2c5cf",hideInNav:!0},{id:"master-dress",name:"Parents' Open Dress",dims:`5'8" × 6'6" • 0-Door Walk-In`,shortDims:`5'8" × 6'6"`,...ee.masterDress,floorY:yt.PLINTH,spawn:{x:140,z:752,yaw:1.5},color:"#d2c2ad",hideInNav:!0},{id:"dining",name:"Dining & Family Hall",dims:`15'8" × 17'3"+ • 324 sq.ft. Skylit Heart`,shortDims:`15'8" × 17'3"`,...ee.dining,floorY:yt.PLINTH,spawn:{x:225,z:685,yaw:.42},color:"#ece2cf"},{id:"breezeway",name:"Dining & Family Hall (Breezeway)",dims:`7'10" × 7'7" • Open Living Spine`,shortDims:"",...ee.breezeway,floorY:yt.PLINTH,spawn:{x:228,z:750,yaw:0},color:"#ece2cf",hideInNav:!0},{id:"kitchen",name:"Modern Modular Kitchen",dims:`13'0" × 12'0" • 156 sq.ft. + Store`,shortDims:`13'0" × 12'0"`,...ee.kitchen,floorY:yt.PLINTH,spawn:{x:325,z:715,yaw:-1.1},color:"#d4ddd8"},{id:"kitchen-store",name:"Attached Kitchen Store",dims:`5'6" × 5'6" • 30 sq.ft.`,shortDims:`5'6" × 5'6"`,...ee.kitchenStore,floorY:yt.PLINTH,spawn:{x:402,z:610,yaw:0},color:"#c7cbc8",hideInNav:!0},{id:"mandir",name:"East Puja Mandir",dims:`7'2" × 5'6" • 39 sq.ft. (0 WC Wall)`,shortDims:`7'2" × 5'6"`,...ee.mandir,floorY:yt.PLINTH,spawn:{x:256,z:610,yaw:-Math.PI/2},color:"#f2d388"},{id:"west-court",name:"West Open-to-Sky Light Court",dims:`6'6" × 30'10" • 200 sq.ft. Daylight Shaft`,shortDims:`6'6" × 30'10"`,...ee.westCourt,floorY:yt.PLINTH-4,spawn:{x:42,z:585,yaw:.1},color:"#88c48a"},{id:"common-bath",name:"Common Bath",dims:`7'0" × 5'4"`,shortDims:`7'0" × 5'4"`,...ee.commonBath,floorY:yt.PLINTH,spawn:{x:130,z:460,yaw:0},color:"#b2c5cf",hideInNav:!0},{id:"outside-basin",name:"Outside Basin",dims:`3'8" × 5'4"`,shortDims:`3'8" × 5'4"`,...ee.outsideBasin,floorY:yt.PLINTH,spawn:{x:197,z:472,yaw:0},color:"#d4dce0",hideInNav:!0},{id:"staircase",name:"Internal U-Turn Staircase",dims:`11'0" × 8'0" • 88 sq.ft. to Roof Terrace`,shortDims:`11'0" × 8'0"`,...ee.staircase,floorY:yt.PLINTH,spawn:{x:245,z:405,yaw:1.35},color:"#d9c5aa"},{id:"bed2",name:"Bedroom 2 (Mid-East)",dims:`13'0" × 14'0" • 182 sq.ft. + Suite 2`,shortDims:`13'0" × 14'0"`,...ee.bed2,floorY:yt.PLINTH,spawn:{x:315,z:455,yaw:-1.1},color:"#d8c3a5"},{id:"dress2",name:"Open Dress 2",dims:`5'2" × 6'0"`,shortDims:`5'2" × 6'0"`,...ee.dress2,floorY:yt.PLINTH,spawn:{x:310,z:365,yaw:-1.5},color:"#d2c2ad",hideInNav:!0},{id:"bath2",name:"Bath 2",dims:`7'6" × 6'0"`,shortDims:`7'6" × 6'0"`,...ee.bath2,floorY:yt.PLINTH,spawn:{x:390,z:365,yaw:0},color:"#b2c5cf",hideInNav:!0},{id:"study",name:"Skylit Family Study Lobby",dims:`8'10" × 14'4" • 127 sq.ft. Roof Skylight`,shortDims:`8'10" × 14'4"`,...ee.studyLobby,floorY:yt.PLINTH,spawn:{x:222,z:220,yaw:0},color:"#e8dfc9"},{id:"bed3",name:"Bedroom 3 (North-West)",dims:`13'0" × 14'0" • 182 sq.ft. + Suite 3`,shortDims:`13'0" × 14'0"`,...ee.bed3,floorY:yt.PLINTH,spawn:{x:125,z:210,yaw:.75},color:"#d8c3a5"},{id:"bath3",name:"Bath 3",dims:`7'6" × 6'0"`,shortDims:`7'6" × 6'0"`,...ee.bath3,floorY:yt.PLINTH,spawn:{x:54,z:289,yaw:0},color:"#b2c5cf",hideInNav:!0},{id:"dress3",name:"Open Dress 3",dims:`5'2" × 6'0"`,shortDims:`5'2" × 6'0"`,...ee.dress3,floorY:yt.PLINTH,spawn:{x:134,z:289,yaw:1.5},color:"#d2c2ad",hideInNav:!0},{id:"bed4",name:"Bedroom 4 (North-East)",dims:`13'0" × 14'0" • 182 sq.ft. + Suite 4`,shortDims:`13'0" × 14'0"`,...ee.bed4,floorY:yt.PLINTH,spawn:{x:315,z:210,yaw:-.75},color:"#d8c3a5"},{id:"dress4",name:"Open Dress 4",dims:`5'2" × 6'0"`,shortDims:`5'2" × 6'0"`,...ee.dress4,floorY:yt.PLINTH,spawn:{x:310,z:289,yaw:-1.5},color:"#d2c2ad",hideInNav:!0},{id:"bath4",name:"Bath 4",dims:`7'6" × 6'0"`,shortDims:`7'6" × 6'0"`,...ee.bath4,floorY:yt.PLINTH,spawn:{x:390,z:289,yaw:0},color:"#b2c5cf",hideInNav:!0},{id:"outer-store",name:"Outer Garden Utility Store",dims:`8'10" × 6'0" • 53 sq.ft.`,shortDims:`8'10" × 6'0"`,...ee.outerStore,floorY:4,spawn:{x:296,z:36,yaw:1.57},color:"#c9c2b5"},{id:"east-garden",name:"East Open Garden Strip",dims:`5'0" × 127'0" • 635 sq.ft. Morning Sun`,shortDims:`5'0" × 127'0"`,...ee.eastGarden,floorY:0,spawn:{x:474,z:860,yaw:0},color:"#4e8f56"},{id:"north-garden",name:"North Rear Garden",dims:`42'0" × 6'0" • 252 sq.ft.`,shortDims:`42'0" × 6'0"`,...ee.northGarden,floorY:0,spawn:{x:110,z:36,yaw:-Math.PI/2},color:"#4e8f56"},{id:"roof-terrace",name:"Roof Terrace & Skylights",dims:"Open Terrace • View Both Roof Skylights",shortDims:"",x1:87,z1:81,x2:435,z2:1011,floorY:yt.PLINTH+yt.WALL_H+yt.SLAB_T,spawn:{x:255,z:455,yaw:2.65},isRoof:!0,color:"#c9c4bb"}],cc=[{id:"study-skylight",name:"Study Lobby Skylight",x1:185,z1:118,x2:259,z2:214},{id:"dining-skylight",name:"Dining Hall Skylight",x1:140,z1:540,x2:242,z2:660}];function Jm(r,t,e){if(e>yt.PLINTH+yt.WALL_H-10)return en.find(i=>i.id==="roof-terrace");const n=en.find(i=>i.id==="outer-store");if(n&&r>=n.x1&&r<=n.x2&&t>=n.z1&&t<=n.z2)return n;for(const i of en)if(!(i.isRoof||i.id==="north-garden")&&r>=i.x1&&r<=i.x2&&t>=i.z1&&t<=i.z2)return i;return t>=0&&t<=72?en.find(i=>i.id==="north-garden"):en[0]}function Ne(r,t,e,n=1,i=1){const s=document.createElement("canvas");s.width=r,s.height=t;const o=s.getContext("2d");e(o,r,t);const a=new tc(s);return a.colorSpace=Oe,a.wrapS=rr,a.wrapT=rr,a.repeat.set(n,i),a.anisotropy=8,a}function Qm(){const r=Ne(512,512,(_,x,f)=>{_.fillStyle="#f4efe7",_.fillRect(0,0,x,f);for(let c=0;c<18;c++){_.beginPath();let S=Math.random()*x,v=Math.random()*f;_.moveTo(S,v);for(let M=0;M<14;M++)S+=(Math.random()-.35)*65,v+=(Math.random()-.4)*55,_.lineTo(S,v);_.strokeStyle=c%3===0?"rgba(186, 165, 134, 0.22)":"rgba(155, 150, 145, 0.16)",_.lineWidth=1+Math.random()*2.5,_.stroke()}_.strokeStyle="rgba(195, 186, 173, 0.45)",_.lineWidth=2,_.strokeRect(0,0,x/2,f/2),_.strokeRect(x/2,0,x/2,f/2),_.strokeRect(0,f/2,x/2,f/2),_.strokeRect(x/2,f/2,x/2,f/2)},5,5),t=Ne(512,512,(_,x,f)=>{_.fillStyle="#8b5a34",_.fillRect(0,0,x,f);const c=6,S=f/c;for(let v=0;v<c;v++){const M=v%3*7-7;_.fillStyle=`rgb(${144+M}, ${94+M}, ${54+M})`,_.fillRect(0,v*S,x,S-2);for(let T=0;T<38;T++){const E=v*S+Math.random()*(S-3);_.fillStyle=T%2===0?"rgba(65, 36, 16, 0.14)":"rgba(205, 152, 102, 0.12)",_.fillRect(0,E,x,1+Math.random()*1.5)}_.fillStyle="rgba(42, 24, 12, 0.45)",_.fillRect(0,(v+1)*S-2,x,2)}},4,4),e=Ne(256,256,(_,x,f)=>{_.fillStyle="#5c3920",_.fillRect(0,0,x,f);for(let c=0;c<90;c++)_.fillStyle=c%2===0?"rgba(30, 15, 6, 0.22)":"rgba(135, 86, 48, 0.14)",_.fillRect(0,Math.random()*f,x,1.5)},1,1),n=Ne(512,512,(_,x,f)=>{_.fillStyle="#d3c2a8",_.fillRect(0,0,x,f);const c=8,S=f/c;for(let v=0;v<c;v++){const M=v%2*85;for(let T=-1;T<4;T++){const E=Math.sin(v*7+T*13)*10|0;_.fillStyle=`rgb(${210+E}, ${193+E}, ${166+E})`,_.fillRect(T*170+M,v*S,168,S-2);for(let R=0;R<10;R++)_.fillStyle="rgba(148, 126, 98, 0.16)",_.fillRect(T*170+M+Math.random()*120,v*S+Math.random()*S,25+Math.random()*35,1.5)}}},3,2),i=Ne(256,256,(_,x,f)=>{_.fillStyle="#f2ece1",_.fillRect(0,0,x,f);for(let c=0;c<2400;c++){const S=Math.random()*.05;_.fillStyle=Math.random()>.5?`rgba(170,155,135,${S})`:`rgba(255,255,255,${S})`,_.fillRect(Math.random()*x,Math.random()*f,2,2)}},3,2),s=Ne(512,512,(_,x,f)=>{_.fillStyle="#beb3a2",_.fillRect(0,0,x,f);const c=4,S=x/c;for(let v=0;v<c;v++)for(let M=0;M<c;M++){const T=(v*3+M*5)%4*5-8;_.fillStyle=`rgb(${194+T}, ${182+T}, ${164+T})`,_.fillRect(M*S+2,v*S+2,S-4,S-4)}},4,3),o=Ne(512,512,(_,x,f)=>{_.fillStyle="#5c5e61",_.fillRect(0,0,x,f);const c=6,S=10,v=x/c,M=f/S;for(let T=0;T<S;T++){const E=T%2*(v*.5);for(let R=-1;R<=c;R++){const b=(T+R)%3===0?[146,134,120]:[115,118,122],g=(T*11+R*7)%14-7;_.fillStyle=`rgb(${b[0]+g},${b[1]+g},${b[2]+g})`,_.fillRect(R*v+E+2,T*M+2,v-4,M-4)}}},4,8),a=Ne(512,512,(_,x,f)=>{_.fillStyle="#4c7c3e",_.fillRect(0,0,x,f);for(let c=0;c<9e3;c++){const S=105+(Math.random()*50|0);_.fillStyle=`rgb(${55+(Math.random()*35|0)}, ${S}, ${42+(Math.random()*25|0)})`,_.fillRect(Math.random()*x,Math.random()*f,2,4)}},6,10),u=Ne(512,512,(_,x,f)=>{_.fillStyle="#e7dfd2",_.fillRect(0,0,x,f);const c=4,S=x/c;for(let v=0;v<c;v++)for(let M=0;M<c;M++){const T=(v+M)%2*5;_.fillStyle=`rgb(${232-T}, ${223-T}, ${210-T})`,_.fillRect(M*S+2,v*S+2,S-4,S-4)}for(let v=0;v<400;v++)_.fillStyle=v%2===0?"rgba(160,142,120,0.22)":"rgba(255,255,255,0.3)",_.fillRect(Math.random()*x,Math.random()*f,3,3)},3,3),l=Ne(512,512,(_,x,f)=>{_.fillStyle="#d9c5a9",_.fillRect(0,0,x,f),_.strokeStyle="#9e4e35",_.lineWidth=18,_.strokeRect(24,24,x-48,f-48),_.strokeStyle="#2d4756",_.lineWidth=6,_.strokeRect(48,48,x-96,f-96),_.strokeStyle="rgba(158, 78, 53, 0.35)",_.lineWidth=3;for(let c=96;c<=x-96;c+=64)for(let S=96;S<=f-96;S+=64)_.beginPath(),_.moveTo(c,S-18),_.lineTo(c+18,S),_.lineTo(c,S+18),_.lineTo(c-18,S),_.closePath(),_.stroke();for(let c=0;c<f;c+=4)_.fillStyle="rgba(90, 70, 50, 0.06)",_.fillRect(0,c,x,1)},1,1),p=Ne(256,256,(_,x,f)=>{_.fillStyle="#c89e52",_.fillRect(0,0,x,f),_.fillStyle="#3b2412";const c=4,S=x/c;for(let v=0;v<c;v++)for(let M=0;M<c;M++){const T=(M+.5)*S,E=(v+.5)*S;_.beginPath(),_.arc(T,E,S*.28,0,Math.PI*2),_.fill(),_.beginPath(),_.moveTo(T,E-S*.42),_.lineTo(T+S*.14,E),_.lineTo(T,E+S*.42),_.lineTo(T-S*.14,E),_.closePath(),_.fillStyle="#e5be70",_.fill(),_.fillStyle="#3b2412"}},2,3),d=Ne(256,256,(_,x,f)=>{_.fillStyle="#c8c2b8",_.fillRect(0,0,x,f);for(let c=0;c<450;c++){const S=165+(Math.random()*80|0);_.fillStyle=`rgb(${S}, ${S-4}, ${S-10})`,_.beginPath(),_.ellipse(Math.random()*x,Math.random()*f,4+Math.random()*6,3+Math.random()*4,Math.random()*Math.PI,0,Math.PI*2),_.fill()}},3,12),m=Ne(256,256,(_,x,f)=>{const c=_.createLinearGradient(0,0,x,f);c.addColorStop(0,"#f3e7d3"),c.addColorStop(1,"#d9b589"),_.fillStyle=c,_.fillRect(0,0,x,f),_.fillStyle="#b45335",_.beginPath(),_.arc(x*.5,f*.44,58,0,Math.PI*2),_.fill(),_.strokeStyle="#d4a34c",_.lineWidth=4,_.beginPath(),_.arc(x*.5,f*.56,76,Math.PI*1.05,Math.PI*1.95),_.stroke(),_.fillStyle="#28404d",_.fillRect(28,f*.72,x-56,14)},1,1),h=Ne(256,256,(_,x,f)=>{_.fillStyle="#1f363d",_.fillRect(0,0,x,f),_.strokeStyle="#e0b363",_.lineWidth=3;for(let c=20;c<=95;c+=18)_.beginPath(),_.arc(x/2,f/2,c,0,Math.PI*2),_.stroke();_.fillStyle="#d46b45",_.beginPath(),_.arc(x/2,f/2,16,0,Math.PI*2),_.fill()},1,1);return{extWall:new wt({map:i,roughness:.85,metalness:.02}),intWall:new wt({color:16249577,roughness:.88,metalness:0}),accentWall:new wt({color:14470584,roughness:.82,metalness:.02}),sageWall:new wt({color:13358024,roughness:.85}),travertine:new wt({map:n,roughness:.75,metalness:.04}),marbleFloor:new wt({map:r,roughness:.22,metalness:.06}),mandirMarble:new wt({color:16579317,roughness:.18,metalness:.05}),teakFloor:new wt({map:t,roughness:.42,metalness:.05}),teakWood:new wt({map:t,roughness:.45,metalness:.05}),darkTeak:new wt({map:e,roughness:.4,metalness:.08}),kotaStone:new wt({map:s,roughness:.72,metalness:.04}),bathTile:new wt({map:u,roughness:.35,metalness:.05}),kitchenTile:new wt({color:14933975,roughness:.35,metalness:.04}),paver:new wt({map:o,roughness:.85,metalness:.02}),grass:new wt({map:a,roughness:.95,metalness:0}),pebble:new wt({map:d,roughness:.9,metalness:.02}),roofTerrace:new wt({color:14275271,roughness:.82,metalness:.02}),roadAsphalt:new wt({color:3422269,roughness:.92}),charcoalMetal:new wt({color:2500910,roughness:.35,metalness:.75}),brass:new wt({color:13804620,roughness:.25,metalness:.88}),chrome:new wt({color:14541542,roughness:.15,metalness:.92}),ceramicWhite:new wt({color:16448248,roughness:.15,metalness:.05}),quartzCounter:new wt({color:16052456,roughness:.2,metalness:.08}),oliveCabinet:new wt({color:4937800,roughness:.45,metalness:.08}),creamCabinet:new wt({color:15722458,roughness:.4,metalness:.05}),sofaFabric:new wt({color:15196115,roughness:.88}),accentCushion:new wt({color:11951423,roughness:.85}),tealCushion:new wt({color:3103331,roughness:.85}),mustardCushion:new wt({color:13933372,roughness:.85}),bedLinen:new wt({color:16184043,roughness:.9}),bedThrow1:new wt({color:11888200,roughness:.88}),bedThrow2:new wt({color:3892075,roughness:.88}),bedThrow3:new wt({color:8096875,roughness:.88}),bedThrow4:new wt({color:12751692,roughness:.88}),rug:new wt({map:l,roughness:.95}),jaali:new wt({map:p,roughness:.4,metalness:.45}),art1:new wt({map:m,roughness:.5}),art2:new wt({map:h,roughness:.5}),neighborWall:new wt({color:13617599,roughness:.92}),neighborEastWall:new wt({color:15460060,roughness:.9}),glass:new Br({color:14676728,transparent:!0,opacity:.28,roughness:.06,metalness:.08,reflectivity:.9,depthWrite:!1}),frostedGlass:new Br({color:15660535,transparent:!0,opacity:.62,roughness:.45,metalness:.02,depthWrite:!1}),skylightGlass:new Br({color:15267583,transparent:!0,opacity:.2,roughness:.05,metalness:.05,depthWrite:!1}),water:new Br({color:5089464,transparent:!0,opacity:.72,roughness:.08,metalness:.12}),mirror:new wt({color:14476778,roughness:.05,metalness:.95}),leafDark:new wt({color:3038770,roughness:.75}),leafBright:new wt({color:4949316,roughness:.72}),bark:new wt({color:6374962,roughness:.9}),terracotta:new wt({color:12149573,roughness:.78}),bougainvillea:new wt({color:13187947,roughness:.7}),frangipani:new wt({color:16774614,roughness:.6}),warmGlow:new wt({color:16774100,emissive:16763248,emissiveIntensity:1.6,roughness:.2}),diyaFlame:new Jo({color:16758835}),screenDark:new wt({color:1118999,roughness:.15,metalness:.4})}}function t0(r,t){const e=new pe,n=new pe,i=new pe;r.add(e),r.add(n),r.add(i);const s=[],o=[],a=[],u=[],l=yt.PLINTH,p=yt.WALL_H,d=l+p,m=d+yt.SLAB_T;function h(L,I,H,B,U,O,Z,j,ht={}){const ot=Math.abs(U-I),it=Math.abs(O-H),q=Math.abs(Z-B);if(ot<.01||it<.01||q<.01)return null;const J=new Xt(new De(A(ot),A(it),A(q)),j);return J.position.set(A((I+U)/2),A((H+O)/2),A((B+Z)/2)),J.castShadow=ht.castShadow??!0,J.receiveShadow=ht.receiveShadow??!0,L.add(J),ht.collide&&s.push({minX:A(Math.min(I,U)),maxX:A(Math.max(I,U)),minZ:A(Math.min(B,Z)),maxZ:A(Math.max(B,Z)),minY:A(Math.min(H,O)),maxY:A(Math.max(H,O))}),ht.walkable&&o.push({minX:A(Math.min(I,U)),maxX:A(Math.max(I,U)),minZ:A(Math.min(B,Z)),maxZ:A(Math.max(B,Z)),y:A(Math.max(H,O))}),J}h(e,0,0,72,444,l-1,334,t.travertine,{collide:!1}),h(e,78,0,334,444,l-1,704,t.travertine,{collide:!1}),h(e,0,0,704,444,l-1,996,t.travertine,{collide:!1}),h(e,181,0,996,444,l-1,1020,t.travertine,{collide:!1}),h(e,0,0,996,252,l,1104,t.kotaStone,{walkable:!0});const _=[{z1:1104,z2:1112,y:14},{z1:1112,z2:1120,y:8},{z1:1120,z2:1128,y:3}];for(const L of _)h(e,126,0,L.z1,246,L.y,L.z2,t.kotaStone,{walkable:!0});h(e,252,0,1024,262,13,1094,t.kotaStone,{walkable:!0}),h(e,262,0,1024,272,6.5,1094,t.kotaStone,{walkable:!0}),h(e,179,l-1,793,437,l,1013,t.marbleFloor,{walkable:!0,castShadow:!1}),h(e,85,l-1,327,277,l,795,t.marbleFloor,{walkable:!0,castShadow:!1}),h(e,167,l-1,79,277,l,329,t.marbleFloor,{walkable:!0,castShadow:!1}),h(e,7,l-1,793,179,l,989,t.teakFloor,{walkable:!0,castShadow:!1}),h(e,107,l-1,711,179,l,795,t.teakFloor,{walkable:!0,castShadow:!1}),h(e,277,l-1,403,437,l,575,t.teakFloor,{walkable:!0,castShadow:!1}),h(e,277,l-1,327,343,l,405,t.teakFloor,{walkable:!0,castShadow:!1}),h(e,7,l-1,79,167,l,251,t.teakFloor,{walkable:!0,castShadow:!1}),h(e,101,l-1,251,167,l,327,t.teakFloor,{walkable:!0,castShadow:!1}),h(e,277,l-1,79,437,l,251,t.teakFloor,{walkable:!0,castShadow:!1}),h(e,277,l-1,251,343,l,327,t.teakFloor,{walkable:!0,castShadow:!1}),h(e,277,l-1,645,437,l,793,t.kitchenTile,{walkable:!0,castShadow:!1}),h(e,367,l-1,575,437,l,645,t.kitchenTile,{walkable:!0,castShadow:!1}),h(e,277,l-1,575,367,l+.5,645,t.mandirMarble,{walkable:!0,castShadow:!1}),h(e,7,l-1,711,107,l,793,t.bathTile,{walkable:!0,castShadow:!1}),h(e,85,l-1,427,173,l,495,t.bathTile,{walkable:!0,castShadow:!1}),h(e,343,l-1,327,437,l,403,t.bathTile,{walkable:!0,castShadow:!1}),h(e,7,l-1,251,101,l,327,t.bathTile,{walkable:!0,castShadow:!1}),h(e,343,l-1,251,437,l,327,t.bathTile,{walkable:!0,castShadow:!1}),h(e,0,0,334,78,l-4,704,t.pebble,{walkable:!0,castShadow:!1});for(let L=365;L<=675;L+=36)h(e,22,l-4,L-12,64,l-2.5,L+12,t.kotaStone,{walkable:!0,castShadow:!1});h(e,169,0,0,275,4,72,t.kotaStone,{walkable:!0,castShadow:!1});function x(L,I,H,B,U,O,Z,j){const ht=U-B,ot=Z-O,it=L==="z",q=new pe,J=2.2,at=2;if(it?(h(e,B,O,I-H/2-.5,B+J,Z,I+H/2+.5,t.darkTeak),h(e,U-J,O,I-H/2-.5,U,Z,I+H/2+.5,t.darkTeak),h(e,B,Z-J,I-H/2-.5,U,Z,I+H/2+.5,t.darkTeak)):(h(e,I-H/2-.5,O,B,I+H/2+.5,Z,B+J,t.darkTeak),h(e,I-H/2-.5,O,U-J,I+H/2+.5,Z,U,t.darkTeak),h(e,I-H/2-.5,Z-J,B,I+H/2+.5,Z,U,t.darkTeak)),j.type==="open")return;const K=ht-J*2,st=ot-J,bt=it?{minX:A(B),maxX:A(U),minZ:A(I-H/2),maxZ:A(I+H/2),minY:A(O),maxY:A(Z),active:!0}:{minX:A(I-H/2),maxX:A(I+H/2),minZ:A(B),maxZ:A(U),minY:A(O),maxY:A(Z),active:!0};s.push(bt);const Bt=it?new N(A((B+U)/2),A(O+st/2),A(I)):new N(A(I),A(O+st/2),A((B+U)/2));if(j.type==="double-door"){const Yt=K/2-.3,Ut=new pe,Lt=new pe;it?(Ut.position.set(A(B+J),A(O),A(I)),Lt.position.set(A(U-J),A(O),A(I))):(Ut.position.set(A(I),A(O),A(B+J)),Lt.position.set(A(I),A(O),A(U-J)));const Et=(Ht,ct)=>{const P=it?new De(A(Yt),A(st),A(at)):new De(A(at),A(st),A(Yt)),y=new Xt(P,t.darkTeak);y.castShadow=!0,y.receiveShadow=!0,it?y.position.set(A(Yt/2*ct),A(st/2),0):y.position.set(0,A(st/2),A(Yt/2*ct)),Ht.add(y);const W=new Ge(A(.55),A(.55),A(32),10);for(const tt of[-1,1]){const nt=new Xt(W,t.brass);it?nt.position.set(A((Yt-4)*ct),A(40),A(tt*2.2)):nt.position.set(A(tt*2.2),A(40),A((Yt-4)*ct)),Ht.add(nt)}for(let tt=18;tt<=st-16;tt+=16){const nt=it?new De(A(Yt-6),A(.5),A(at+.3)):new De(A(at+.3),A(.5),A(Yt-6)),Q=new Xt(nt,t.brass);it?Q.position.set(A(Yt/2*ct),A(tt),0):Q.position.set(0,A(tt),A(Yt/2*ct)),Ht.add(Q)}};Et(Ut,1),Et(Lt,-1),e.add(Ut),e.add(Lt),a.push({label:j.label||"Main Entrance Double Door",type:"double",leftPivot:Ut,rightPivot:Lt,swingDir:j.swingDir??-1,center:Bt,collider:bt,isOpen:!1,progress:0});return}if(j.type==="sliding-glass"){const Yt=K/2+1,Ut=new pe,Lt=new pe,Et=(Ht,ct)=>{const P=t.charcoalMetal,y=2.2;it?(h(Ht,ct,0,-1.5,ct+Yt,y,1.5,P),h(Ht,ct,st-y,-1.5,ct+Yt,st,1.5,P),h(Ht,ct,0,-1.5,ct+y,st,1.5,P),h(Ht,ct+Yt-y,0,-1.5,ct+Yt,st,1.5,P),h(Ht,ct+y,y,-.3,ct+Yt-y,st-y,.3,t.glass,{castShadow:!1})):(h(Ht,-1.5,0,ct,1.5,y,ct+Yt,P),h(Ht,-1.5,st-y,ct,1.5,st,ct+Yt,P),h(Ht,-1.5,0,ct,1.5,st,ct+y,P),h(Ht,-1.5,0,ct+Yt-y,1.5,st,ct+Yt,P),h(Ht,-.3,y,ct+y,.3,st-y,ct+Yt-y,t.glass,{castShadow:!1}))};it?(Ut.position.set(A(B+J),A(O),A(I-1.5)),Lt.position.set(A(B+J+K/2-1),A(O),A(I+1.5))):(Ut.position.set(A(I-1.5),A(O),A(B+J)),Lt.position.set(A(I+1.5),A(O),A(B+J+K/2-1))),Et(Ut,0),Et(Lt,0),e.add(Ut),e.add(Lt),a.push({label:j.label||"Courtyard Sliding Glass Door",type:"sliding",slideGroup:Lt,axis:it?"x":"z",basePos:it?Lt.position.x:Lt.position.z,slideDist:-A(K*.46),center:Bt,collider:bt,isOpen:!1,progress:0});return}it?q.position.set(A(B+J),A(O),A(I)):q.position.set(A(I),A(O),A(B+J));const Jt=it?new De(A(K),A(st),A(at)):new De(A(at),A(st),A(K)),It=new Xt(Jt,j.glassDoor?t.darkTeak:t.teakWood);It.castShadow=!0,It.receiveShadow=!0,it?It.position.set(A(K/2),A(st/2),0):It.position.set(0,A(st/2),A(K/2)),q.add(It);const ae=new De(A(4.5),A(1.1),A(3.2)),F=new Xt(ae,t.brass);it?F.position.set(A(K-5),A(38),0):F.position.set(0,A(38),A(K-5)),q.add(F),e.add(q),a.push({label:j.label||"Room Door",type:"single",pivot:q,swingDir:j.swingDir??1,center:Bt,collider:bt,isOpen:!1,progress:0})}function f(L,I,H,B,U,O,Z,j=!1){const ht=L==="z",ot=2,it=t.charcoalMetal,q=j?t.frostedGlass:t.glass,J=U-B,at=J>72?2:J>42?1:0;if(ht){h(e,B,O,I-2.5,U,O+ot,I+2.5,it),h(e,B,Z-ot,I-2.5,U,Z,I+2.5,it),h(e,B,O,I-2.5,B+ot,Z,I+2.5,it),h(e,U-ot,O,I-2.5,U,Z,I+2.5,it),h(e,B-1,O-1.2,I-H/2-1.5,U+1,O+.5,I+H/2+1.5,t.travertine);for(let K=1;K<=at;K++){const st=B+J*K/(at+1);h(e,st-.9,O+ot,I-1.6,st+.9,Z-ot,I+1.6,it)}h(e,B+ot,O+ot,I-.3,U-ot,Z-ot,I+.3,q,{castShadow:!1})}else{h(e,I-2.5,O,B,I+2.5,O+ot,U,it),h(e,I-2.5,Z-ot,B,I+2.5,Z,U,it),h(e,I-2.5,O,B,I+2.5,Z,B+ot,it),h(e,I-2.5,O,U-ot,I+2.5,Z,U,it),h(e,I-H/2-1.5,O-1.2,B-1,I+H/2+1.5,O+.5,U+1,t.travertine);for(let K=1;K<=at;K++){const st=B+J*K/(at+1);h(e,I-1.6,O+ot,st-.9,I+1.6,Z-ot,st+.9,it)}h(e,I-.3,O+ot,B+ot,I+.3,Z-ot,U-ot,q,{castShadow:!1})}}function c(L,I,H,B,U,O,Z,j,ht=[]){const ot=L==="z",it=(I+H)/2,q=H-I,J=[...ht].sort((K,st)=>K.from-st.from);let at=B;for(const K of J){K.from>at&&(ot?h(e,at,O,I,K.from,Z,H,j,{collide:!0}):h(e,I,O,at,H,Z,K.from,j,{collide:!0}));const st=K.sillY??O,bt=K.headY??O+86;st>O+.5&&(ot?h(e,K.from,O,I,K.to,st,H,j,{collide:!0}):h(e,I,O,K.from,H,st,K.to,j,{collide:!0})),bt<Z-.5&&(ot?h(e,K.from,bt,I,K.to,Z,H,j,{collide:!1}):h(e,I,bt,K.from,H,Z,K.to,j,{collide:!1})),K.type==="window"||K.type==="ventilator"?(f(L,it,q,K.from,K.to,st,bt,K.type==="ventilator"),ot?s.push({minX:A(K.from),maxX:A(K.to),minZ:A(I),maxZ:A(H),minY:A(O),maxY:A(Z)}):s.push({minX:A(I),maxX:A(H),minZ:A(K.from),maxZ:A(K.to),minY:A(O),maxY:A(Z)})):x(L,it,q,K.from,K.to,st,bt,K),at=K.to}at<U&&(ot?h(e,at,O,I,U,Z,H,j,{collide:!0}):h(e,I,O,at,H,Z,U,j,{collide:!0}))}c("z",72,81,0,444,l,d,t.extWall,[{from:45,to:129,sillY:l+28,headY:l+92,type:"window"},{from:192,to:252,sillY:l+28,headY:l+96,type:"window"},{from:315,to:399,sillY:l+28,headY:l+92,type:"window"}]),c("x",0,9,81,334,l,d,t.extWall,[]),c("x",0,9,704,996,l,d,t.extWall,[]),c("z",325,334,9,87,l,d,t.extWall,[{from:28,to:68,sillY:l+66,headY:l+98,type:"ventilator"}]),c("z",704,713,9,87,l,d,t.extWall,[{from:28,to:68,sillY:l+66,headY:l+98,type:"ventilator"}]),c("x",78,87,334,704,l,d,t.extWall,[{from:344,to:410,sillY:l+22,headY:l+112,type:"window"},{from:446,to:478,sillY:l+66,headY:l+98,type:"ventilator"},{from:522,to:678,sillY:l,headY:l+102,type:"sliding-glass",label:"West Light Courtyard Sliding Door"}]),c("x",435,444,81,1020,l,d,t.extWall,[{from:117,to:213,sillY:l+28,headY:l+94,type:"window"},{from:273,to:305,sillY:l+66,headY:l+98,type:"ventilator"},{from:349,to:381,sillY:l+66,headY:l+98,type:"ventilator"},{from:441,to:537,sillY:l+28,headY:l+94,type:"window"},{from:595,to:625,sillY:l+66,headY:l+96,type:"ventilator"},{from:675,to:763,sillY:l+44,headY:l+96,type:"window"},{from:830,to:976,sillY:l+16,headY:l+102,type:"window"}]),c("z",987,996,9,181,l,d,t.extWall,[{from:24,to:108,sillY:l+22,headY:l+96,type:"window"},{from:122,to:162,sillY:l,headY:l+88,type:"door",swingDir:-1,label:"Parents' Master Private Verandah Door"}]),h(e,172,l,996,181,d,1020,t.travertine,{collide:!0}),c("z",1011,1020,181,435,l,d,t.travertine,[{from:192,to:248,sillY:l,headY:l+96,type:"double-door",swingDir:-1,label:"Main Entrance Double Teak Door"},{from:268,to:412,sillY:l+16,headY:l+102,type:"window"}]),c("x",165,169,81,329,l,d,t.intWall,[{from:205,to:243,sillY:l,headY:l+86,type:"door",swingDir:-1,label:"Bedroom 3 Door"}]),c("x",275,279,81,329,l,d,t.intWall,[{from:205,to:243,sillY:l,headY:l+86,type:"door",swingDir:1,label:"Bedroom 4 Door"}]),c("z",249,253,9,165,l,d,t.intWall,[{from:112,to:156,sillY:l,headY:l+90,type:"open"}]),c("x",99,103,253,325,l,d,t.intWall,[{from:271,to:305,sillY:l,headY:l+84,type:"door",swingDir:-1,label:"Bath 3 Door"}]),c("z",249,253,279,435,l,d,t.intWall,[{from:288,to:332,sillY:l,headY:l+90,type:"open"}]),c("x",341,345,253,325,l,d,t.intWall,[{from:271,to:305,sillY:l,headY:l+84,type:"door",swingDir:1,label:"Bath 4 Door"}]),h(e,87,l,325,169,d,329,t.intWall,{collide:!0}),h(e,275,l,325,435,d,329,t.intWall,{collide:!0}),c("x",275,279,329,577,l,d,t.intWall,[{from:416,to:454,sillY:l,headY:l+86,type:"door",swingDir:1,label:"Bedroom 2 Door"}]),c("z",401,405,279,435,l,d,t.intWall,[{from:288,to:332,sillY:l,headY:l+90,type:"open"}]),c("x",341,345,329,401,l,d,t.intWall,[{from:349,to:383,sillY:l,headY:l+84,type:"door",swingDir:1,label:"Bath 2 Door"}]),h(e,279,l,573,435,d,577,t.intWall,{collide:!0}),c("x",275,279,577,647,l,d,t.intWall,[{from:586,to:634,sillY:l,headY:l+92,type:"open"}]),h(e,365,l,577,369,d,643,t.intWall,{collide:!0}),c("z",643,647,279,435,l,d,t.intWall,[{from:384,to:418,sillY:l,headY:l+84,type:"door",swingDir:-1,label:"Kitchen Store Door"}]),c("x",275,279,647,795,l,d,t.intWall,[{from:662,to:778,sillY:l,headY:l+96,type:"open"}]),h(e,275,l,791,435,d,795,t.intWall,{collide:!0}),h(e,87,l,425,223,d,429,t.intWall,{collide:!0}),h(e,219,l,429,223,d,497,t.intWall,{collide:!0}),c("x",171,175,429,493,l,d,t.intWall,[{from:445,to:479,sillY:l,headY:l+84,type:"door",swingDir:-1,label:"Common Bath Door"}]),h(e,87,l,493,175,d,497,t.intWall,{collide:!0}),c("x",177,181,704,996,l,d,t.intWall,[{from:804,to:842,sillY:l,headY:l+86,type:"door",swingDir:-1,label:"Parents' Master Door"}]),c("z",791,795,9,177,l,d,t.intWall,[{from:118,to:166,sillY:l,headY:l+90,type:"open"}]),c("x",105,109,713,791,l,d,t.intWall,[{from:735,to:769,sillY:l,headY:l+84,type:"door",swingDir:-1,label:"Master Bath Door"}]),h(e,87,l,704,181,d,713,t.intWall,{collide:!0}),h(e,165,0,0,169,102,72,t.extWall,{collide:!0}),c("x",275,279,0,72,0,102,t.extWall,[{from:18,to:54,sillY:4,headY:86,type:"door",swingDir:1,label:"Outer Utility Store Door"}]),h(n,163,102,-4,281,108,72,t.roofTerrace);const S=10,v=219,M=9,T=(89-l)/S;for(let L=0;L<S;L++){const I=v-L*M,H=I-M,B=l+(L+1)*T;h(e,H,l,379,I,B,425,t.marbleFloor,{walkable:!0}),h(e,I-1.2,B-1.2,379,I+.2,B+.1,425,t.darkTeak)}h(e,87,82,329,129,89,425,t.marbleFloor,{walkable:!0});const E=10,R=(m-89)/E;for(let L=0;L<E;L++){const I=129+L*M,H=I+M,B=89+(L+1)*R;h(e,I,B-8,329,H,B,375,t.marbleFloor,{walkable:!0}),h(e,I-.2,B-1.2,329,I+1.2,B+.1,375,t.darkTeak)}h(e,129,l,375.5,219,108,378.5,t.glass,{castShadow:!1}),h(e,129,107,375,219,110,379,t.darkTeak);const C=(L,I,H,B)=>{h(n,L,d,I,H,m,B,t.roofTerrace,{walkable:!0}),h(n,L,d-.4,I,H,d,B,t.intWall,{castShadow:!1})};C(0,72,444,118),C(0,118,185,214),C(259,118,444,214),C(0,214,444,329),C(78,329,87,425),C(219,329,444,425),C(78,425,444,540),C(78,540,140,660),C(242,540,444,660),C(78,660,444,704),C(0,704,444,996),C(177,996,448,1028);for(const L of cc){h(n,L.x1-4,m,L.z1-4,L.x2+4,m+12,L.z1,t.extWall),h(n,L.x1-4,m,L.z2,L.x2+4,m+12,L.z2+4,t.extWall),h(n,L.x1-4,m,L.z1,L.x1,m+12,L.z2,t.extWall),h(n,L.x2,m,L.z1,L.x2+4,m+12,L.z2,t.extWall),h(n,L.x1,m+12-1,L.z1,L.x2,m+12,L.z2,t.skylightGlass,{castShadow:!1});for(let B=L.z1+12;B<L.z2-6;B+=16)h(n,L.x1,d+1,B-1,L.x2,d+5,B+1,t.teakWood)}const b=m+yt.PARAPET_H;h(n,0,m,72,444,b,78,t.extWall,{collide:!0}),h(n,438,m,78,444,b,1024,t.extWall,{collide:!0}),h(n,0,m,78,6,b,334,t.extWall,{collide:!0}),h(n,0,m,704,6,b,996,t.extWall,{collide:!0}),h(n,78,m,329,84,m+38,708,t.extWall,{collide:!0}),h(n,6,m,329,78,m+38,335,t.extWall,{collide:!0}),h(n,6,m,702,78,m+38,708,t.extWall,{collide:!0}),h(n,6,m,990,181,m+24,996,t.extWall,{collide:!0}),h(n,181,m,1018,438,m+24,1024,t.extWall,{collide:!0}),h(n,181,m+24,1020,438,m+42,1022,t.glass,{castShadow:!1}),h(n,181,m+41,1019,438,m+43,1023,t.charcoalMetal);const g=m+96;h(n,84,m,325,222,g,331,t.extWall,{collide:!0}),h(n,84,m,423,222,g,429,t.extWall,{collide:!0}),h(n,84,m,331,90,g,423,t.extWall,{collide:!0}),h(n,216,m+84,331,222,g,423,t.extWall),h(n,82,g,323,226,g+6,431,t.roofTerrace),h(n,0,d-10,996,254,d-2,1110,t.extWall),h(n,2,d-11.5,998,252,d-10,1106,t.teakWood),h(e,6,l,1090,20,d-10,1104,t.travertine,{collide:!0}),h(e,112,l,1090,126,d-10,1104,t.travertine,{collide:!0}),h(e,236,l,1090,250,d-10,1104,t.travertine,{collide:!0}),h(e,6,l,1094,112,l+22,1104,t.travertine,{collide:!0}),h(n,174,d+2,1020,452,d+12,1044,t.extWall),h(n,174,d+.5,1020,450,d+2,1042,t.teakWood),h(e,435,l,1020,450,d+12,1040,t.travertine);for(let L=250;L<=264;L+=4.5)h(e,L,l+14,1020,L+1.8,d,1028,t.teakWood);for(let L=415;L<=432;L+=4.5)h(e,L,l+14,1020,L+1.8,d,1028,t.teakWood);h(e,2,l+22,1040,6,d-12,1090,t.jaali),h(n,250,d-16,1020,448,d-8,1210,t.extWall),h(n,252,d-17.5,1020,446,d-16,1208,t.teakWood),h(n,250,d-16,1210,260,d-8,1240,t.extWall),h(n,438,d-16,1210,448,d-8,1240,t.extWall),h(n,250,d-16,1234,448,d-8,1240,t.extWall);for(let L=1213;L<=1231;L+=6)h(n,260,d-14,L,438,d-9,L+2,t.darkTeak);h(e,254,0,1222,268,d-16,1236,t.travertine,{collide:!0}),h(e,430,0,1222,444,d-16,1236,t.travertine,{collide:!0}),h(i,-10,0,60,0,288,1140,t.neighborWall,{collide:!0}),h(i,-11,144,60,1,150,1140,t.kotaStone),h(i,-8,0,0,0,84,60,t.extWall,{collide:!0}),h(i,-8,0,1140,0,74,1596,t.extWall,{collide:!0}),h(i,504,0,0,512,114,1596,t.neighborEastWall,{collide:!0}),h(i,-8,0,-8,512,92,0,t.extWall,{collide:!0}),h(e,0,0,1596,120,68,1604,t.extWall,{collide:!0}),h(e,10,48,1595,110,62,1605,t.teakWood),h(e,120,0,1592,138,80,1608,t.travertine,{collide:!0}),h(e,123,52,1608,135,64,1609.5,t.brass),h(e,184,0,1592,202,80,1608,t.travertine,{collide:!0}),h(e,202,0,1596,250,68,1604,t.extWall,{collide:!0}),h(e,250,0,1592,268,86,1608,t.travertine,{collide:!0}),h(e,428,0,1592,446,86,1608,t.travertine,{collide:!0}),h(e,446,0,1596,508,68,1604,t.extWall,{collide:!0});const D=new pe;h(D,268,4,1598,344,68,1602,t.charcoalMetal);for(let L=274;L<340;L+=7)h(D,L,8,1597,L+4,64,1603,t.teakWood);e.add(D);const z=[{x:308,y:d-10,z:905,dist:11,color:16766361,label:"Drawing Chandelier"},{x:185,y:d-8,z:600,dist:10,color:16767136,label:"Dining Pendant"},{x:356,y:d-6,z:720,dist:8,color:16773332,label:"Kitchen"},{x:322,y:l+65,z:610,dist:6,color:16758861,label:"Puja Mandir Warm Glow"},{x:92,y:d-8,z:890,dist:8,color:16766366,label:"Parents Master"},{x:355,y:d-8,z:488,dist:8,color:16766366,label:"Bedroom 2"},{x:88,y:d-8,z:165,dist:8,color:16766366,label:"Bedroom 3"},{x:355,y:d-8,z:165,dist:8,color:16766366,label:"Bedroom 4"},{x:222,y:d-8,z:245,dist:8,color:16769715,label:"Study Lobby"},{x:130,y:d-16,z:1055,dist:9,color:16764032,label:"Verandah Soffit"},{x:348,y:d-20,z:1120,dist:9,color:16765578,label:"Car Porch"},{x:40,y:l+40,z:540,dist:8,color:16763768,label:"West Courtyard Uplight"}];for(const L of z){const I=new cu(L.color,0,L.dist,1.5);I.position.set(A(L.x),A(L.y),A(L.z)),r.add(I),u.push({light:I,maxIntensity:L.label.includes("Mandir")?2.4:1.7});const H=new Xt(new Ge(A(4),A(4),A(1.2),14),t.warmGlow);H.position.set(A(L.x),A(Math.min(L.y+4,d-1)),A(L.z)),n.add(H)}return{houseGroup:e,roofGroup:n,neighborGroup:i,colliders:s,walkableSurfaces:o,doors:a,interiorLights:u}}function e0(r,t,e){const n=new pe;r.add(n);const i=yt.PLINTH;function s(T,E,R,C,b,g,D,z,L={}){const I=Math.abs(b-E),H=Math.abs(g-R),B=Math.abs(D-C),U=new Xt(new De(A(I),A(H),A(B)),z);return U.position.set(A((E+b)/2),A((R+g)/2),A((C+D)/2)),U.castShadow=L.castShadow??!0,U.receiveShadow=L.receiveShadow??!0,T.add(U),L.collide&&e.push({minX:A(Math.min(E,b)),maxX:A(Math.max(E,b)),minZ:A(Math.min(C,D)),maxZ:A(Math.max(C,D)),minY:A(Math.min(R,g)),maxY:A(Math.max(R,g))}),U}function o(T,E,R,C,b,g,D,z,L=16){const I=new Xt(new Ge(A(b),A(g),A(D),L),z);return I.position.set(A(E),A(R),A(C)),I.castShadow=!0,I.receiveShadow=!0,T.add(I),I}function a(T,E,R,C=1,b=t.terracotta){const g=new pe;o(g,T,E+7*C,R,7*C,5.2*C,14*C,b,14),o(g,T,E+14*C,R,6.4*C,6.4*C,1.5*C,t.bark,12);for(let D=0;D<6;D++){const z=D/6*Math.PI*2+C,L=(5+D%2*3)*C,I=(20+D%3*8)*C,H=new Xt(new ar(A(5.5*C),A(14*C),6),D%2===0?t.leafDark:t.leafBright);H.position.set(A(T+Math.cos(z)*L),A(E+I),A(R+Math.sin(z)*L)),H.rotation.z=Math.cos(z)*.45,H.rotation.x=Math.sin(z)*.45,H.castShadow=!0,g.add(H)}n.add(g)}function u(T,E,R,C,b){const g=new pe,D=72,z=82;s(g,-D/2,0,-z/2,D/2,12,z/2,t.darkTeak),s(g,-D/2-6,0,-z/2-4,D/2+6,48,-z/2,t.teakWood),s(g,-D/2,16,-z/2-.5,D/2,44,-z/2+2.5,b),s(g,-D/2+2,12,-z/2+2,D/2-2,21,z/2-2,t.bedLinen),s(g,-D/2+1.5,19,8,D/2-1.5,22,z/2-4,C),s(g,-D/2+6,21,-z/2+5,-3,28,-z/2+20,t.bedLinen),s(g,3,21,-z/2+5,D/2-6,28,-z/2+20,t.bedLinen),s(g,-14,21,-z/2+18,14,27,-z/2+26,C);for(const H of[-1,1]){const B=H*(D/2+14);s(g,B-9,10,-z/2,B+9,19,-z/2+16,t.teakWood),o(g,B,22,-z/2+8,2.2,2.8,6,t.brass,10),o(g,B,28,-z/2+8,4.5,5.5,7,t.warmGlow,12)}g.position.set(A(T),A(i),A(E)),R==="W"?g.rotation.y=Math.PI/2:R==="E"?g.rotation.y=-Math.PI/2:R==="S"&&(g.rotation.y=Math.PI),n.add(g);const L=R==="W"||R==="E"?z/2:D/2,I=R==="W"||R==="E"?D/2:z/2;e.push({minX:A(T-L),maxX:A(T+L),minZ:A(E-I),maxZ:A(E+I),minY:A(i),maxY:A(i+36)})}function l(T,E,R,C){s(n,T,i,E,R,i+92,C,t.teakWood,{collide:!0});const b=Math.abs(R-T),g=Math.abs(C-E);if(b>g)for(let D=T+18;D<R-8;D+=22)s(n,D,i+34,C,D+1,i+56,C+1.2,t.brass);else for(let D=E+18;D<C-8;D+=22)s(n,R,i+34,D,R+1.2,i+56,D+1,t.brass)}function p(T,E,R,C,b="N"){const g=(T+R)/2,D=(E+C)/2;if(b==="N"){s(n,g-22,i+26,E+2,g+18,i+33,E+20,t.quartzCounter,{collide:!0}),s(n,g-20,i+16,E+3,g+16,i+26,E+19,t.teakWood),o(n,g-2,i+35.5,E+11,7.5,6,5,t.ceramicWhite,16),o(n,g-2,i+36,E+5,.7,.7,7,t.brass,8);const H=new Xt(new Ge(A(13),A(13),A(1),24),t.mirror);H.rotation.x=Math.PI/2,H.position.set(A(g-2),A(i+58),A(E+1.2)),n.add(H)}else{s(n,g-22,i+26,C-20,g+18,i+33,C-2,t.quartzCounter,{collide:!0}),s(n,g-20,i+16,C-19,g+16,i+26,C-3,t.teakWood),o(n,g-2,i+35.5,C-11,7.5,6,5,t.ceramicWhite,16);const H=new Xt(new Ge(A(13),A(13),A(1),24),t.mirror);H.rotation.x=Math.PI/2,H.position.set(A(g-2),A(i+58),A(C-1.2)),n.add(H)}const z=T+18,L=b==="N"?C-16:E+16;s(n,z-8,i+8,L-9,z+8,i+17,L+9,t.ceramicWhite),s(n,z-7,i+17,L-8,z+7,i+18.5,L+8,t.ceramicWhite);const I=R-34;s(n,I,i,E+2,I+1,i+82,E+42,t.glass,{castShadow:!1}),o(n,R-14,i+50,D,.7,.7,56,t.brass,8),o(n,R-18,i+78,D,5,5,1.2,t.brass,14)}s(n,240,i+.2,855,405,i+.8,975,t.rug,{castShadow:!1}),s(n,270,i,938,405,i+7,972,t.darkTeak,{collide:!0}),s(n,272,i+7,939,403,i+18,971,t.sofaFabric),s(n,270,i+18,962,405,i+34,973,t.sofaFabric),s(n,372,i,870,405,i+7,938,t.darkTeak,{collide:!0}),s(n,373,i+7,872,403,i+18,938,t.sofaFabric),s(n,395,i+18,870,405,i+34,938,t.sofaFabric);const d=[[286,956,t.accentCushion],[318,956,t.mustardCushion],[352,956,t.tealCushion],[388,952,t.accentCushion],[390,902,t.mustardCushion]];for(const[T,E,R]of d)s(n,T-7,i+18,E-4,T+7,i+30,E+4,R);for(const T of[880,926])s(n,248,i,T-14,276,i+6,T+14,t.teakWood,{collide:!0}),s(n,250,i+6,T-12,275,i+16,T+12,t.sofaFabric),s(n,248,i+16,T-13,255,i+32,T+13,t.teakWood),s(n,255,i+16,T-7,260,i+27,T+7,t.tealCushion);s(n,298,i+11,886,354,i+14,922,t.marbleFloor,{collide:!0}),s(n,304,i,891,348,i+11,917,t.darkTeak),o(n,326,i+16,904,7.5,4.5,4,t.brass,18),o(n,326,i+17.5,904,6.5,6.5,.6,t.water,16),s(n,286,i,795,420,i+116,799,t.accentWall);for(let T=288;T<=418;T+=5.5)s(n,T,i+18,799,T+2.2,i+112,801.2,t.teakWood);s(n,292,i+8,799,412,i+21,816,t.quartzCounter,{collide:!0}),s(n,294,i+10,815,410,i+19,816.5,t.brass),s(n,316,i+34,801,388,i+75,803.5,t.screenDark);const m=new Xt(new is(A(24),A(1.2),12,42),t.brass);m.rotation.x=Math.PI/2,m.position.set(A(326),A(i+yt.WALL_H-22),A(905)),n.add(m),o(n,326,i+yt.WALL_H-11,905,.6,.6,22,t.brass,8),s(n,181.2,i+48,868,183,i+96,932,t.darkTeak),s(n,183,i+51,871,183.6,i+93,929,t.art1,{castShadow:!1}),a(420,i,994,1.35,t.brass),a(198,i,994,1.15,t.terracotta);const h=182,_=602;s(n,h-24,i+28,_-46,h+24,i+31,_+46,t.marbleFloor,{collide:!0}),s(n,h-18,i,_-38,h-14,i+28,_-34,t.darkTeak),s(n,h+14,i,_-38,h+18,i+28,_-34,t.darkTeak),s(n,h-18,i,_+34,h-14,i+28,_+38,t.darkTeak),s(n,h+14,i,_+34,h+18,i+28,_+38,t.darkTeak),o(n,h,i+33,_,6,4,4,t.brass,14);for(const T of[_-30,_,_+30])for(const E of[-1,1]){const R=h+E*32;s(n,R-8,i,T-8,R+8,i+17,T+8,t.teakWood),s(n,R-7,i+17,T-7,R+7,i+19,T+7,t.sofaFabric),s(n,R+E*6,i+17,T-8,R+E*8.5,i+35,T+8,t.darkTeak)}for(const T of[-1,1]){const E=_+T*54;s(n,h-8,i,E-8,h+8,i+17,E+8,t.teakWood),s(n,h-7,i+17,E-7,h+7,i+19,E+7,t.sofaFabric),s(n,h-8,i+17,E+T*6,h+8,i+35,E+T*8.5,t.darkTeak)}s(n,177,i+28,431,217,i+34,450,t.quartzCounter,{collide:!0}),s(n,179,i+18,433,215,i+28,449,t.teakWood),o(n,197,i+36.5,441,8,6.5,5,t.ceramicWhite,16),o(n,197,i+37,435,.7,.7,7,t.brass,8);const x=new Xt(new Ge(A(13),A(13),A(1),24),t.mirror);x.rotation.x=Math.PI/2,x.position.set(A(197),A(i+58),A(430.5)),n.add(x),s(n,95,i,694,170,i+32,704,t.teakWood,{collide:!0}),s(n,94,i+32,693,171,i+34,704,t.marbleFloor),s(n,114,i+46,702.5,152,i+86,703.8,t.darkTeak),s(n,116,i+48,701.8,150,i+84,702.6,t.art2,{castShadow:!1}),a(100,i,512,1.1,t.terracotta),s(n,330,i,581,364,i+18,639,t.mandirMarble,{collide:!0}),s(n,322,i,585,330,i+8,635,t.mandirMarble),s(n,361.5,i+18,584,364.5,i+94,636,t.jaali);for(const T of[586,634])o(n,334,i+54,T,2.2,2.6,72,t.teakWood,12),o(n,334,i+20,T,3.2,3.2,4,t.brass,12);s(n,330,i+90,582,364,i+96,638,t.darkTeak),o(n,348,i+27,610,5.5,7,18,t.brass,14);const f=new Xt(new is(A(9),A(1),10,28),t.brass);f.rotation.y=Math.PI/2,f.position.set(A(353),A(i+36),A(610)),n.add(f),o(n,336,i+20,610,3.5,2,3,t.brass,12);const c=new Xt(new ar(A(1.3),A(3.8),8),t.diyaFlame);c.position.set(A(336),A(i+23.5),A(610)),n.add(c);for(const T of[596,610,624])o(n,282,i+84,T,.3,.3,14,t.brass,6),o(n,282,i+76,T,1.1,2.8,4.5,t.brass,12);s(n,408,i,650,434,i+34,789,t.oliveCabinet,{collide:!0}),s(n,407,i+34,650,435,i+36,789,t.quartzCounter),s(n,412,i+35.8,704,430,i+36.4,738,t.chrome),o(n,431,i+42,721,.7,.7,12,t.chrome,8),s(n,306,i,764,408,i+34,790,t.oliveCabinet,{collide:!0}),s(n,305,i+34,763,408,i+36,791,t.quartzCounter),s(n,342,i+36,768,376,i+37.2,787,t.screenDark),s(n,340,i+66,768,378,i+73,790,t.charcoalMetal),s(n,353,i+73,779,365,i+130,790,t.charcoalMetal),s(n,306,i+62,775,338,i+96,790,t.creamCabinet),s(n,380,i+62,775,434,i+96,790,t.creamCabinet),s(n,290,i,648,326,i+74,678,t.chrome,{collide:!0}),s(n,307.5,i+20,678,308.5,i+56,679.5,t.charcoalMetal),s(n,277,i,716,298,i+36,776,t.darkTeak,{collide:!0}),s(n,273,i+36,714,300,i+38.5,778,t.quartzCounter);for(const T of[732,760])o(n,264,i+13,T,1.2,1.2,26,t.charcoalMetal,8),o(n,264,i+26.5,T,7.5,7.5,2.5,t.teakWood,16);for(let T=16;T<=76;T+=20)s(n,371,i+T,579,433,i+T+1.8,594,t.teakWood);u(68,886,"W",t.bedThrow1,t.accentWall),s(n,34,i+.2,836,134,i+.7,944,t.rug,{castShadow:!1}),s(n,162,i+10,854,176,i+22,932,t.teakWood,{collide:!0}),s(n,174.5,i+34,868,176.8,i+66,918,t.screenDark),s(n,24,i,948,52,i+15,976,t.sofaFabric,{collide:!0}),s(n,24,i+15,948,30,i+31,976,t.teakWood),a(22,i,812,1,t.terracotta),l(154,715,176,788),p(9,713,105,791,"N"),u(366,514,"S",t.bedThrow2,t.sageWall),s(n,314,i+.2,444,418,i+.7,540,t.rug,{castShadow:!1}),s(n,281,i+27,480,303,i+29,536,t.teakWood,{collide:!0}),s(n,282,i,481,285,i+27,535,t.charcoalMetal),a(418,i,422,1,t.brass),l(280,331,302,398),p(345,329,435,401,"N"),u(68,165,"W",t.bedThrow3,t.sageWall),s(n,34,i+.2,118,134,i+.7,214,t.rug,{castShadow:!1}),s(n,142,i+27,106,164,i+29,162,t.teakWood,{collide:!0}),a(148,i,94,.95,t.terracotta),l(142,255,164,322),p(9,253,99,325,"S"),u(372,165,"E",t.bedThrow4,t.accentWall),s(n,306,i+.2,118,406,i+.7,214,t.rug,{castShadow:!1}),s(n,281,i+27,106,303,i+29,162,t.teakWood,{collide:!0}),a(294,i,94,.95,t.brass),l(280,255,302,322),p(345,253,435,325,"S"),p(87,429,171,493,"N"),s(n,182,i+28,84,262,i+30.5,110,t.teakWood,{collide:!0}),s(n,184,i,86,188,i+28,108,t.charcoalMetal),s(n,256,i,86,260,i+28,108,t.charcoalMetal);for(const T of[204,240])s(n,T-8,i+16,114,T+8,i+18.5,130,t.tealCushion),o(n,T,i+8,122,1.1,1.1,16,t.charcoalMetal,8),s(n,T-8,i+18,128,T+8,i+34,130.5,t.darkTeak);s(n,198,i+30.5,92,212,i+31.2,102,t.charcoalMetal),s(n,198,i+31.2,91.5,212,i+40,92.2,t.screenDark),o(n,248,i+38,94,1.5,3.5,14,t.brass,10),s(n,169,i,120,182,i+92,192,t.darkTeak,{collide:!0});const S=[t.accentCushion,t.tealCushion,t.mustardCushion,t.bedLinen,t.oliveCabinet];for(let T=14;T<=76;T+=16){s(n,170,i+T,122,182,i+T+1.5,190,t.teakWood);for(let E=126;E<=184;E+=8)s(n,173,i+T+1.5,E,181,i+T+11+E%4,E+4.5,S[(E+T)%S.length])}const v=64,M=1044;s(n,v-28,i+17,M-12,v+28,i+21,M+12,t.darkTeak,{collide:!0}),s(n,v-26,i+21,M-10,v+26,i+25,M+10,t.sofaFabric),s(n,v-28,i+21,M-13,v+28,i+38,M-10,t.teakWood),s(n,v-22,i+25,M-10,v-10,i+35,M-4,t.accentCushion),s(n,v+10,i+25,M-10,v+22,i+35,M-4,t.mustardCushion);for(const T of[v-26,v+26])o(n,T,i+72,M-9,.6,.6,102,t.brass,8),o(n,T,i+72,M+9,.6,.6,102,t.brass,8);o(n,168,i+19,1068,12,12,1.5,t.brass,18),o(n,168,i+9.5,1068,2,3,19,t.darkTeak,10),a(22,i,1076,1.2,t.terracotta),a(228,i,1076,1.15,t.terracotta),s(n,4,i-4,480,28,i+6,650,t.kotaStone,{collide:!0}),s(n,7,i+4.5,483,25,i+5.5,647,t.water,{castShadow:!1});for(const T of[515,555,595,625])o(n,16,i+5.8,T,4.5,4.5,.4,t.leafBright,12);s(n,10,i-4,388,32,i+14,444,t.teakWood,{collide:!0});for(const T of[356,462,668,690])a(18,i-4,T,1.55,t.terracotta);return n}function n0(r,t,e,n){const i=new pe;r.add(i);function s(c,S,v,M,T,E,R,C,b={}){const g=Math.abs(T-S),D=Math.abs(E-v),z=Math.abs(R-M),L=new Xt(new De(A(g),A(D),A(z)),C);return L.position.set(A((S+T)/2),A((v+E)/2),A((M+R)/2)),L.castShadow=b.castShadow??!0,L.receiveShadow=b.receiveShadow??!0,c.add(L),b.collide&&e.push({minX:A(Math.min(S,T)),maxX:A(Math.max(S,T)),minZ:A(Math.min(M,R)),maxZ:A(Math.max(M,R)),minY:A(Math.min(v,E)),maxY:A(Math.max(v,E))}),b.walkable&&n.push({minX:A(Math.min(S,T)),maxX:A(Math.max(S,T)),minZ:A(Math.min(M,R)),maxZ:A(Math.max(M,R)),y:A(Math.max(v,E))}),L}const o=new Xt(new hr(180,180),t.grass);o.rotation.x=-Math.PI/2,o.position.set(A(yt.W/2),-.06,A(yt.L/2)),o.receiveShadow=!0,i.add(o),s(i,0,-2,1104,252,0,1596,t.grass,{walkable:!0,castShadow:!1}),s(i,444,-2,72,504,0,1596,t.grass,{walkable:!0,castShadow:!1}),s(i,0,-2,0,504,0,72,t.grass,{walkable:!0,castShadow:!1}),s(i,252,-2,1020,444,.5,1596,t.paver,{walkable:!0,castShadow:!1});for(let c=0;c<14;c++){const S=c/13,v=1565-S*412,M=160+Math.sin(S*Math.PI)*18+S*18;s(i,M-24,0,v-12,M+24,1.6,v+12,t.kotaStone,{walkable:!0,castShadow:!1})}for(let c=95;c<=1540;c+=44)s(i,458,0,c-12,490,1.4,c+12,t.kotaStone,{walkable:!0,castShadow:!1});for(let c=34;c<=460;c+=44)c>160&&c<285||s(i,c-14,0,22,c+14,1.4,52,t.kotaStone,{walkable:!0,castShadow:!1});s(i,-260,-2,1596,780,1.5,1660,t.kotaStone,{walkable:!0,castShadow:!1}),s(i,-400,-3,1660,920,0,1980,t.roadAsphalt,{walkable:!0,castShadow:!1});for(let c=-300;c<=850;c+=95)s(i,c,.1,1816,c+48,.3,1824,t.intWall,{castShadow:!1});function a(c,S,v=150){const M=new pe,T=new Xt(new Ge(A(3.2),A(5.5),A(v),10),t.bark);T.position.set(A(c),A(v/2),A(S)),T.castShadow=!0,M.add(T);for(let E=0;E<8;E++){const R=E/8*Math.PI*2,C=new Xt(new ar(A(12),A(58),5),E%2===0?t.leafDark:t.leafBright);C.position.set(A(c+Math.cos(R)*20),A(v+6),A(S+Math.sin(R)*20)),C.rotation.z=-Math.cos(R)*1.15,C.rotation.x=Math.sin(R)*1.15,C.castShadow=!0,M.add(C)}i.add(M)}function u(c,S,v=115,M=t.frangipani){const T=new pe,E=new Xt(new Ge(A(3),A(4.8),A(v*.55),8),t.bark);E.position.set(A(c),A(v*.275),A(S)),E.castShadow=!0,T.add(E);const R=[[0,v*.72,0,28],[-16,v*.65,10,20],[16,v*.68,-8,22],[4,v*.85,8,18]];for(const[C,b,g,D]of R){const z=new Xt(new ir(A(D),1),t.leafBright);z.position.set(A(c+C),A(b),A(S+g)),z.castShadow=!0,T.add(z)}for(let C=0;C<10;C++){const b=C*1.9,g=new Xt(new as(A(4.5),8,6),M);g.position.set(A(c+Math.cos(b)*22),A(v*.74+C%3*8),A(S+Math.sin(b)*22)),T.add(g)}i.add(T)}function l(c,S,v=14,M=!1){const T=new Xt(new ir(A(v),1),t.leafDark);if(T.position.set(A(c),A(v*.65),A(S)),T.scale.y=.72,T.castShadow=!0,T.receiveShadow=!0,i.add(T),M){const E=new Xt(new ir(A(v*.45),0),t.bougainvillea);E.position.set(A(c+3),A(v*.95),A(S-2)),i.add(E)}}u(52,1480,128,t.frangipani),a(44,1210,165),a(228,1510,152),u(472,1515,112,t.bougainvillea);for(let c=1140;c<=1550;c+=56)l(18,c,15,c%112===0);for(let c=28;c<=104;c+=36)l(c,1568,14,!0);for(let c=180;c<=1350;c+=170)a(486,c,115+c%35);for(let c=120;c<=1440;c+=95)l(490,c,11,c%190===0);u(64,34,118,t.frangipani),u(385,36,116,t.bougainvillea),l(140,26,13,!1),l(315,24,14,!0);const p=new pe,d=new wt({color:14212579,roughness:.3,metalness:.28}),m=new wt({color:1579549,roughness:.85}),h=new wt({color:16777215,emissive:16773836,emissiveIntensity:.6}),_=new wt({color:13378082,emissive:11145489,emissiveIntensity:.5});s(p,-36,11,-84,36,36,84,d),s(p,-31,36,-54,31,60,42,d),s(p,-29,38,-55,29,57,43,t.screenDark,{castShadow:!1}),s(p,-31.8,38,-46,31.8,56,34,t.screenDark,{castShadow:!1}),s(p,-31,24,83.5,-18,30,84.5,h),s(p,18,24,83.5,31,30,84.5,h),s(p,-31,24,-84.5,-18,30,-83.5,_),s(p,18,24,-84.5,31,30,-83.5,_);const x=new Ge(A(13.5),A(13.5),A(8.5),18),f=new Ge(A(8),A(8),A(9),14);for(const c of[-35,35])for(const S of[-52,52]){const v=new Xt(x,m);v.rotation.z=Math.PI/2,v.position.set(A(c),A(13.5),A(S)),v.castShadow=!0,p.add(v);const M=new Xt(f,t.chrome);M.rotation.z=Math.PI/2,M.position.set(A(c),A(13.5),A(S)),p.add(M)}p.position.set(A(358),A(.5),A(1132)),i.add(p),e.push({minX:A(320),maxX:A(396),minZ:A(1046),maxZ:A(1218),minY:0,maxY:A(64)});for(const[c,S]of[[132,1490],[198,1380],[142,1265],[218,1170],[452,1320]])s(i,c-2.5,0,S-2.5,c+2.5,22,S+2.5,t.charcoalMetal),s(i,c-2.2,22,S-2.2,c+2.2,26,S+2.2,t.warmGlow);return i}const Gr=27.8*Math.PI/180,i0={summer:23.44*Math.PI/180,equinox:0,winter:-23.44*Math.PI/180};function r0(r,t,e){const n=new N(A(yt.W/2),0,A(yt.L*.45)),i=new Wa(16774368,2.8);i.castShadow=!0,i.shadow.mapSize.set(4096,4096),i.shadow.camera.near=2,i.shadow.camera.far=115;const s=30;i.shadow.camera.left=-s,i.shadow.camera.right=s,i.shadow.camera.top=s,i.shadow.camera.bottom=-s,i.shadow.bias=-45e-5,i.shadow.normalBias=.025,i.target.position.copy(n),r.add(i),r.add(i.target);const o=new Wa(8956134,0);o.position.set(n.x-18,28,n.z+20),o.target.position.copy(n),r.add(o),r.add(o.target);const a=new au(12312831,8153686,.72);r.add(a);const u=new uu(16774632,.22);r.add(u);const l={topColor:{value:new Dt(3832789)},horizonColor:{value:new Dt(14413567)},groundColor:{value:new Dt(6511696)},sunDir:{value:new N(1,1,0).normalize()},sunGlowColor:{value:new Dt(16770723)},sunStrength:{value:1}},p=new as(140,32,20),d=new En({side:Le,depthWrite:!1,uniforms:l,vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 topColor;
      uniform vec3 horizonColor;
      uniform vec3 groundColor;
      uniform vec3 sunDir;
      uniform vec3 sunGlowColor;
      uniform float sunStrength;
      varying vec3 vWorldPos;
      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = dir.y;
        vec3 col = h >= 0.0
          ? mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.55))
          : mix(horizonColor, groundColor, clamp(-h * 4.0, 0.0, 1.0));
        float sunAmt = max(dot(dir, normalize(sunDir)), 0.0);
        col += sunGlowColor * pow(sunAmt, 14.0) * 0.45 * sunStrength;
        col += vec3(1.0, 0.97, 0.88) * smoothstep(0.9985, 0.9996, sunAmt) * 1.4 * sunStrength;
        gl_FragColor = vec4(col, 1.0);
      }
    `}),m=new Xt(p,d);m.position.copy(n),r.add(m);const h=new Qo(14413567,.0052);r.fog=h;function _(c){const S=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],v=Math.round((c%360+360)%360/22.5)%16;return S[v]}function x(c){const S=Math.round(c*60),v=Math.floor(S/60)%24,M=S%60,T=v>=12?"PM":"AM",E=v%12===0?12:v%12;return`${String(E).padStart(2,"0")}:${String(M).padStart(2,"0")} ${T}`}function f(c,S="equinox"){const v=i0[S]??0,M=(c-12.25)*15*Math.PI/180,T=Math.sin(Gr)*Math.sin(v)+Math.cos(Gr)*Math.cos(v)*Math.cos(M),E=Math.asin(ue.clamp(T,-1,1)),R=E*180/Math.PI,C=(Math.sin(v)-Math.sin(E)*Math.sin(Gr))/(Math.cos(E)*Math.cos(Gr)+1e-6);let b=Math.acos(ue.clamp(C,-1,1));M>0&&(b=Math.PI*2-b);const g=b*180/Math.PI,D=Math.cos(E),z=D*Math.sin(b),L=Math.sin(E),I=-D*Math.cos(b),H=new N(z,L,I).normalize();i.position.copy(n).addScaledVector(H,52),l.sunDir.value.copy(H);const U=ue.smoothstep(R,-3,18),O=ue.clamp(1-Math.abs(R-7)/14,0,1)*ue.smoothstep(R,-4,3),Z=1-ue.smoothstep(R,-6,8),j=new Dt().setRGB(1,ue.lerp(.54,.96,ue.smoothstep(R,0,32)),ue.lerp(.28,.88,ue.smoothstep(R,2,42)));i.color.copy(j),i.intensity=R>-1?ue.lerp(.2,3.15,ue.smoothstep(R,0,40)):0,i.castShadow=R>.5;const ht=new Dt(3043268),ot=new Dt(14019583),it=new Dt(4148861),q=new Dt(16031074),J=new Dt(593696),at=new Dt(1450557),K=J.clone().lerp(ht,U).lerp(it,O*.7),st=at.clone().lerp(ot,U).lerp(q,O*.9);l.topColor.value.copy(K),l.horizonColor.value.copy(st),l.sunGlowColor.value.copy(j),l.sunStrength.value=ue.smoothstep(R,-4,8),h.color.copy(st),a.color.copy(st),a.groundColor.setHex(Z>.6?1907224:9074014),a.intensity=ue.lerp(.18,.82,U),u.intensity=ue.lerp(.12,.28,U),o.intensity=Z*.42;const bt=ue.smoothstep(Z,.15,.85),Bt=.35;for(const ae of t)ae.light.intensity=ae.maxIntensity*Math.max(bt,ae.maxIntensity>2?Bt:.08);e&&(e.emissiveIntensity=ue.lerp(.45,2.2,bt));let Jt="Night",It="☾";return R>=36?(Jt="High Sun",It="☀"):R>=16?(Jt=c<12.25?"Morning Sun":"Afternoon Sun",It="☀"):R>=2?(Jt=c<12.25?"Golden Dawn":"Golden Hour",It="🌅"):R>=-6&&(Jt=c<12.25?"Dawn Twilight":"Dusk Twilight",It="🌇"),{timeStr:x(c),phase:Jt,icon:It,altDeg:Math.round(R),azDeg:Math.round(g),compass:_(g),sunDir:H}}return{updateSun:f,sunLight:i,skyMesh:m}}const gl={type:"change"},ia={type:"start"},hc={type:"end"},Vr=new $o,vl=new Pn,s0=Math.cos(70*ue.DEG2RAD),ve=new N,Fe=2*Math.PI,se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ks=1e-6;class o0 extends fu{constructor(t,e=null){super(t,e),this.state=se.NONE,this.enabled=!0,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ai.ROTATE,MIDDLE:Ai.DOLLY,RIGHT:Ai.PAN},this.touches={ONE:Ti.ROTATE,TWO:Ti.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new ti,this._lastTargetPosition=new N,this._quat=new ti().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xa,this._sphericalDelta=new Xa,this._scale=1,this._panOffset=new N,this._rotateStart=new At,this._rotateEnd=new At,this._rotateDelta=new At,this._panStart=new At,this._panEnd=new At,this._panDelta=new At,this._dollyStart=new At,this._dollyEnd=new At,this._dollyDelta=new At,this._dollyDirection=new N,this._mouse=new At,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=l0.bind(this),this._onPointerDown=a0.bind(this),this._onPointerUp=c0.bind(this),this._onContextMenu=_0.bind(this),this._onMouseWheel=d0.bind(this),this._onKeyDown=f0.bind(this),this._onTouchStart=p0.bind(this),this._onTouchMove=m0.bind(this),this._onMouseDown=h0.bind(this),this._onMouseMove=u0.bind(this),this._interceptControlDown=g0.bind(this),this._interceptControlUp=v0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(gl),this.update(),this.state=se.NONE}update(t=null){const e=this.object.position;ve.copy(e).sub(this.target),ve.applyQuaternion(this._quat),this._spherical.setFromVector3(ve),this.autoRotate&&this.state===se.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Fe:n>Math.PI&&(n-=Fe),i<-Math.PI?i+=Fe:i>Math.PI&&(i-=Fe),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(ve.setFromSpherical(this._spherical),ve.applyQuaternion(this._quatInverse),e.copy(this.target).add(ve),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=ve.length();o=this._clampDistance(a*this._scale);const u=a-o;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),s=!!u}else if(this.object.isOrthographicCamera){const a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=u!==this.object.zoom;const l=new N(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=ve.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Vr.origin.copy(this.object.position),Vr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vr.direction))<s0?this.object.lookAt(this.target):(vl.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vr.intersectPlane(vl,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ks||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ks||this._lastTargetPosition.distanceToSquared(this.target)>Ks?(this.dispatchEvent(gl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Fe/60*this.autoRotateSpeed*t:Fe/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ve.setFromMatrixColumn(e,0),ve.multiplyScalar(-t),this._panOffset.add(ve)}_panUp(t,e){this.screenSpacePanning===!0?ve.setFromMatrixColumn(e,1):(ve.setFromMatrixColumn(e,0),ve.crossVectors(this.object.up,ve)),ve.multiplyScalar(t),this._panOffset.add(ve)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;ve.copy(i).sub(this.target);let s=ve.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Fe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Fe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Fe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Fe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Fe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Fe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new At,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function a0(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function l0(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function c0(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hc),this.state=se.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function h0(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ai.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=se.DOLLY;break;case Ai.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=se.ROTATE}break;case Ai.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=se.PAN}break;default:this.state=se.NONE}this.state!==se.NONE&&this.dispatchEvent(ia)}function u0(r){switch(this.state){case se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function d0(r){this.enabled===!1||this.enableZoom===!1||this.state!==se.NONE||(r.preventDefault(),this.dispatchEvent(ia),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(hc))}function f0(r){this.enabled!==!1&&this._handleKeyDown(r)}function p0(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case Ti.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=se.TOUCH_ROTATE;break;case Ti.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=se.TOUCH_PAN;break;default:this.state=se.NONE}break;case 2:switch(this.touches.TWO){case Ti.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=se.TOUCH_DOLLY_PAN;break;case Ti.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=se.TOUCH_DOLLY_ROTATE;break;default:this.state=se.NONE}break;default:this.state=se.NONE}this.state!==se.NONE&&this.dispatchEvent(ia)}function m0(r){switch(this._trackPointer(r),this.state){case se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=se.NONE}}function _0(r){this.enabled!==!1&&r.preventDefault()}function g0(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function v0(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function x0(r,t,e,n,i){let d="walk",m=!1,h=!1,_=0,x=0;const f=new N(A(155),0,A(1390));let c=0,S=!0,v=.14,M=.04,T=0;const E={},R=new o0(r,t);R.enableDamping=!0,R.dampingFactor=.08,R.maxPolarAngle=Math.PI*.485,R.minDistance=4,R.maxDistance=68,R.target.set(A(yt.W*.48),A(45),A(yt.L*.45)),R.enabled=!1;const C=new on(0,0,0,"YXZ");function b(){const U=S?Math.sin(T)*.025:0;r.position.set(f.x,f.y+1.64+U,f.z),C.set(M,v,0,"YXZ"),r.quaternion.setFromEuler(C)}function g(){d==="walk"&&document.pointerLockElement!==t&&t.requestPointerLock&&t.requestPointerLock()}document.addEventListener("pointerlockchange",()=>{m=document.pointerLockElement===t;const U=document.getElementById("crosshair");U&&U.classList.toggle("hidden",!m||d!=="walk")}),t.addEventListener("mousedown",U=>{d==="walk"&&U.button===0&&(h=!0,_=U.clientX,x=U.clientY)}),window.addEventListener("mouseup",()=>{h=!1}),window.addEventListener("mousemove",U=>{if(d==="walk"){if(m)v-=U.movementX*.0021,M=ue.clamp(M-U.movementY*.0021,-Math.PI*.46,Math.PI*.46);else if(h){const O=U.clientX-_,Z=U.clientY-x;_=U.clientX,x=U.clientY,v-=O*.0042,M=ue.clamp(M-Z*.0042,-Math.PI*.46,Math.PI*.46)}}}),window.addEventListener("keydown",U=>{U.target&&(U.target.tagName==="INPUT"||U.target.tagName==="TEXTAREA")||(E[U.code]=!0,U.code==="Space"&&d==="walk"&&S&&(c=5.6,S=!1))}),window.addEventListener("keyup",U=>{E[U.code]=!1});function D(U,O,Z){let j=0;const ht=.56;for(const ot of n)U>=ot.minX-.12&&U<=ot.maxX+.12&&O>=ot.minZ-.12&&O<=ot.maxZ+.12&&ot.y<=Z+ht&&ot.y>j&&(j=ot.y);return j}function z(U){const O=U.y+.35,Z=U.y+1.64;for(const j of e){if(j.active===!1||Z<=j.minY||O>=j.maxY)continue;const ht=ue.clamp(U.x,j.minX,j.maxX),ot=ue.clamp(U.z,j.minZ,j.maxZ),it=U.x-ht,q=U.z-ot,J=it*it+q*q;if(J<.26*.26){const at=Math.sqrt(J);if(at>1e-4){const K=.26-at;U.x+=it/at*K,U.z+=q/at*K}else{const K=Math.min(Math.abs(U.x-j.minX),Math.abs(j.maxX-U.x)),st=Math.min(Math.abs(U.z-j.minZ),Math.abs(j.maxZ-U.z));K<st?U.x=U.x-j.minX<j.maxX-U.x?j.minX-.26:j.maxX+.26:U.z=U.z-j.minZ<j.maxZ-U.z?j.minZ-.26:j.maxZ+.26}}}U.x=ue.clamp(U.x,-4,A(yt.W)+5),U.z=ue.clamp(U.z,-2,A(yt.L)+12)}function L(){let U=null,O=2.6;const Z=new N(f.x,f.y+1.2,f.z);for(const j of i){const ht=Z.distanceTo(j.center);ht<O&&(O=ht,U=j)}return U}function I(U,O){d=U,d!=="walk"&&document.pointerLockElement===t&&document.exitPointerLock(),d==="walk"?(R.enabled=!1,O.visible=!0,b()):d==="orbit"?(O.visible=!0,R.enabled=!0,r.position.set(A(yt.W*1.15),A(340),A(yt.L*1.06)),R.target.set(A(yt.W*.45),A(60),A(yt.L*.52)),R.update()):d==="cutaway"&&(O.visible=!1,R.enabled=!0,r.position.set(A(yt.W*.5),A(1380),A(yt.L*1.18)),R.target.set(A(yt.W*.48),A(20),A(yt.L*.5)),R.update())}function H(U,O,Z,j,ht){f.set(A(U),A(Z),A(O)),c=0,S=!0,v=j??0,M=0,d!=="walk"&&I("walk",ht),b()}function B(U){for(const it of i){const q=it.isOpen?1:0;it.progress+=(q-it.progress)*Math.min(1,U*8),it.collider.active=it.progress<.45,it.type==="single"?it.pivot.rotation.y=it.progress*(Math.PI*.48)*it.swingDir:it.type==="double"?(it.leftPivot.rotation.y=it.progress*(Math.PI*.48)*it.swingDir,it.rightPivot.rotation.y=-it.progress*(Math.PI*.48)*it.swingDir):it.type==="sliding"&&(it.slideGroup.position[it.axis]=it.basePos+it.progress*it.slideDist)}if(d!=="walk")return R.update(),{nearestDoor:null};const O=new N(-Math.sin(v),0,-Math.cos(v)),Z=new N(Math.cos(v),0,-Math.sin(v)),j=new N;(E.KeyW||E.ArrowUp)&&j.add(O),(E.KeyS||E.ArrowDown)&&j.sub(O),(E.KeyD||E.ArrowRight)&&j.add(Z),(E.KeyA||E.ArrowLeft)&&j.sub(Z);const ht=E.ShiftLeft||E.ShiftRight?6.2:3.4;j.lengthSq()>0&&(j.normalize().multiplyScalar(ht*U),f.x+=j.x,f.z+=j.z,z(f),T+=U*(ht>4.5?12:8.5));const ot=D(f.x,f.z,f.y);return!S||f.y>ot+.05?(c-=18*U,f.y+=c*U,f.y<=ot&&(f.y=ot,c=0,S=!0)):(f.y+=(ot-f.y)*Math.min(1,U*16),S=!0),b(),{nearestDoor:L()}}return{update:B,setMode:I,teleportTo:H,requestLock:g,getPlayerPos:()=>f,getYaw:()=>v,getMode:()=>d,getNearestDoor:L}}function M0(r,t){const e=r.getContext("2d"),n=r.width,i=r.height,s=8,o=Math.min((n-s*2)/yt.W,(i-s*2)/yt.L),a=(n-yt.W*o)/2,u=(i-yt.L*o)/2,l=m=>a+m*o,p=m=>u+m*o;r.addEventListener("click",m=>{const h=r.getBoundingClientRect(),_=(m.clientX-h.left)/h.width*n,x=(m.clientY-h.top)/h.height*i,f=(_-a)/o,c=(x-u)/o;if(f>=0&&f<=yt.W&&c>=0&&c<=yt.L){const S=en.find(v=>v.id==="outer-store");if(S&&f>=S.x1&&f<=S.x2&&c>=S.z1&&c<=S.z2){t(S.spawn.x,S.spawn.z,S.floorY,S.spawn.yaw,S.name);return}for(const v of en)if(!(v.isRoof||v.id==="north-garden")&&f>=v.x1&&f<=v.x2&&c>=v.z1&&c<=v.z2){t(v.spawn.x,v.spawn.z,v.floorY,v.spawn.yaw,v.name);return}t(f,c,yt.PLINTH,0,"Custom Location")}});function d(m,h,_){e.clearRect(0,0,n,i),e.fillStyle="#14171c",e.fillRect(l(0),p(0),yt.W*o,yt.L*o);const x=[...en.filter(E=>E.id==="north-garden"),...en.filter(E=>!E.isRoof&&E.id!=="north-garden")];for(const E of x)e.fillStyle=E.color,e.globalAlpha=.88,e.fillRect(l(E.x1),p(E.z1),(E.x2-E.x1)*o,(E.z2-E.z1)*o),e.globalAlpha=1,e.strokeStyle="rgba(20, 22, 26, 0.78)",e.lineWidth=.7,e.strokeRect(l(E.x1),p(E.z1),(E.x2-E.x1)*o,(E.z2-E.z1)*o);e.save(),e.setLineDash([2,2]),e.strokeStyle="#6fd3ff",e.lineWidth=1.2;for(const E of cc)e.strokeRect(l(E.x1),p(E.z1),(E.x2-E.x1)*o,(E.z2-E.z1)*o);e.restore(),e.fillStyle="#d96b43",e.fillRect(l(0)-2.5,p(60),2.5,1080*o),e.fillStyle="#14161a",e.font="bold 6.5px Inter, sans-serif",e.textAlign="center",e.textBaseline="middle";const f=[["STORE",222,36],["BED 3",87,165],["STUDY",222,165],["BED 4",357,165],["STAIR",153,377],["BED 2",357,488],["DINING",180,600],["MANDIR",322,610],["KITCHEN",357,720],["M.BATH",57,752],["MASTER",93,890],["DRAWING",308,905],["VERANDAH",126,1052],["CAR PORCH",348,1128],["FRONT LAWN",126,1350],["DRIVEWAY",348,1416]];for(const[E,R,C]of f)e.fillText(E,l(R),p(C));if(_&&_.y>-.05){const E=n-18,R=18;e.beginPath(),e.arc(E,R,10,0,Math.PI*2),e.fillStyle="rgba(15, 18, 24, 0.72)",e.fill();const C=_.x,b=_.z,g=Math.hypot(C,b)||1;e.beginPath(),e.arc(E+C/g*6.5,R+b/g*6.5,3,0,Math.PI*2),e.fillStyle="#ffd166",e.fill()}const c=l(m.x/Di),S=p(m.z/Di),v=-Math.sin(h),M=-Math.cos(h),T=Math.atan2(M,v);e.save(),e.beginPath(),e.moveTo(c,S),e.arc(c,S,18,T-.5,T+.5),e.closePath(),e.fillStyle="rgba(255, 204, 102, 0.38)",e.fill(),e.beginPath(),e.arc(c,S,4,0,Math.PI*2),e.fillStyle="#ffbe44",e.fill(),e.lineWidth=1.4,e.strokeStyle="#111",e.stroke(),e.restore()}return{render:d}}function xl(r,t,e="#f5d393"){const n=document.createElement("canvas");n.width=512,n.height=148;const i=n.getContext("2d"),s=22;i.fillStyle="rgba(16, 18, 24, 0.86)",i.strokeStyle=e,i.lineWidth=4,i.beginPath(),i.roundRect(6,6,n.width-12,n.height-12,s),i.fill(),i.stroke(),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#f7f3eb",i.font="700 34px Inter, Segoe UI, sans-serif",i.fillText(r,n.width/2,t?50:74),t&&(i.fillStyle=e,i.font="700 38px Inter, Segoe UI, sans-serif",i.fillText(t,n.width/2,102));const o=new tc(n);o.colorSpace=Oe;const a=new Jl({map:o,transparent:!0,depthTest:!1}),u=new nu(a);return u.renderOrder=20,u}function S0(r){const t=new pe;t.visible=!1,r.add(t);const e=new zo({color:16110483,transparent:!0,opacity:.92}),n=new zo({color:8049663,transparent:!0,opacity:.95});function i(a,u,l,p,d,m,h=0,_=!0){const x=[new N(A(a),A(d),A(u)),new N(A(l),A(d),A(p))];t.add(new ks(new Ae().setFromPoints(x),e));const f=14;if(_)for(const S of[a,l]){const v=[new N(A(S),A(d),A(u-f)),new N(A(S),A(d),A(u+f))];t.add(new ks(new Ae().setFromPoints(v),n))}else for(const S of[u,p]){const v=[new N(A(a-f),A(d),A(S)),new N(A(a+f),A(d),A(S))];t.add(new ks(new Ae().setFromPoints(v),n))}const c=xl(m,"","#7ad3ff");c.position.set(A((a+l)/2+(_?0:h)),A(d+14),A((u+p)/2+(_?h:0))),c.scale.set(3.2,.92,1),t.add(c)}const s=yt.PLINTH+142;i(0,-36,504,-36,20,`TOTAL WIDTH: 42' 0" (504")`,-24,!0),i(-48,0,-48,1596,20,`TOTAL LENGTH: 133' 0" (1596")`,-42,!1),i(0,1638,504,1638,20,`SOUTH ROAD FRONT: 42' 0"`,24,!0);const o=[["outer-store","OUTER STORE",`8'10" × 6'0"`],["bed3","BEDROOM 3",`13'0" × 14'0"`],["study","STUDY LOBBY",`8'10" × 14'4"`],["bed4","BEDROOM 4",`13'0" × 14'0"`],["bath3","BATH 3",`7'6" × 6'0"`],["dress3","DRESS 3",`5'2" × 6'0"`],["dress4","DRESS 4",`5'2" × 6'0"`],["bath4","BATH 4",`7'6" × 6'0"`],["staircase","U-STAIRS",`11'0" × 8'0"`],["dress2","DRESS 2",`5'2" × 6'0"`],["bath2","BATH 2",`7'6" × 6'0"`],["common-bath","C. BATH",`7'0" × 5'4"`],["outside-basin","BASIN",`3'8" × 5'4"`],["west-court","WEST LIGHT COURT",`6'6" × 30'10"`],["bed2","BEDROOM 2",`13'0" × 14'0"`],["dining","DINING & FAMILY",`15'8" × 17'3"+`],["mandir","MANDIR",`7'2" × 5'6"`],["kitchen-store","K. STORE",`5'6" × 5'6"`],["kitchen","MODULAR KITCHEN",`13'0" × 12'0"`],["master-bath","M. BATH",`8'0" × 6'6"`],["master-dress","M. DRESS",`5'8" × 6'6"`],["parents-master","PARENTS' MASTER",`14'0" × 16'0"`],["drawing","BIG DRAWING ROOM",`21'2" × 18'0"`],["verandah","VERANDAH",`21'0" × 9'/7'`],["car-porch","CAR PORCH",`16'0" × 18'0"`],["front-lawn","SOUTH FRONT LAWN",`21'0" × 41'0"`],["driveway","PAVED DRIVEWAY",`16'0" × 30'0"`],["east-garden","EAST GARDEN",`5'0" × 127'0"`]];for(const[a,u,l]of o){const p=en.find(x=>x.id===a);if(!p)continue;const d=p.x2-p.x1<110||p.z2-p.z1<85,m=xl(u,l,d?"#e2c58d":"#f5d393"),h=p.floorY>0?s:48;m.position.set(A((p.x1+p.x2)/2),A(h),A((p.z1+p.z2)/2));const _=d?1.55:2.35;m.scale.set(_,_*(148/512),1),t.add(m)}return t}const hs=document.getElementById("scene-canvas"),Fn=new $m({canvas:hs,antialias:!0,powerPreference:"high-performance"});Fn.setSize(window.innerWidth,window.innerHeight);Fn.setPixelRatio(Math.min(window.devicePixelRatio,2));Fn.shadowMap.enabled=!0;Fn.shadowMap.type=wl;Fn.toneMapping=Rl;Fn.toneMappingExposure=1.08;const Gi=new tu,rs=new He(64,window.innerWidth/window.innerHeight,.1,240);window.addEventListener("resize",()=>{rs.aspect=window.innerWidth/window.innerHeight,rs.updateProjectionMatrix(),Fn.setSize(window.innerWidth,window.innerHeight)});const us=Qm(),Ze=t0(Gi,us);e0(Gi,us,Ze.colliders);n0(Gi,us,Ze.colliders,Ze.walkableSurfaces);const y0=r0(Gi,Ze.interiorLights,us.warmGlow),E0=S0(Gi),qe=x0(rs,hs,Ze.colliders,Ze.walkableSurfaces,Ze.doors),$s=document.getElementById("toast");let Ml=null;function On(r){$s.textContent=r,$s.classList.remove("hidden"),clearTimeout(Ml),Ml=setTimeout(()=>$s.classList.add("hidden"),2400)}let Un=9.5,Kr="equinox",$n=!1,an=null;const uc=document.getElementById("sun-slider"),b0=document.getElementById("sun-time-display"),T0=document.getElementById("sun-phase-badge"),w0=document.getElementById("sun-angle-info"),A0=document.getElementById("sun-icon"),ei=document.getElementById("btn-sun-play"),Sl=document.querySelectorAll(".season-btn"),dc=document.querySelectorAll(".preset-btn");function ur(){an=y0.updateSun(Un,Kr),uc.value=Un.toFixed(2),b0.textContent=an.timeStr,T0.textContent=an.phase,A0.textContent=an.icon;const r=Kr==="summer"?"Jun 21":Kr==="winter"?"Dec 21":"Mar/Sep";w0.textContent=`Kasganj 27.8°N (${r}) • Elev ${an.altDeg}° • Azim ${an.azDeg}° (${an.compass})`,dc.forEach(t=>{const e=parseFloat(t.dataset.hour);t.classList.toggle("active",Math.abs(e-Un)<.35)})}uc.addEventListener("input",r=>{$n=!1,ei.classList.remove("playing"),ei.textContent="▶ Timelapse",Un=parseFloat(r.target.value),ur()});Sl.forEach(r=>{r.addEventListener("click",()=>{Kr=r.dataset.season,Sl.forEach(t=>t.classList.toggle("active",t===r)),ur(),On(`Solar Season: ${r.textContent}`)})});dc.forEach(r=>{r.addEventListener("click",()=>{$n=!1,ei.classList.remove("playing"),ei.textContent="▶ Timelapse",Un=parseFloat(r.dataset.hour),ur()})});function fc(){$n=!$n,ei.classList.toggle("playing",$n),ei.textContent=$n?"⏸ Pause Sun":"▶ Timelapse"}ei.addEventListener("click",fc);const ds=document.getElementById("btn-mode-walk"),fs=document.getElementById("btn-mode-orbit"),ps=document.getElementById("btn-mode-dollhouse");let Li=!1;const pc=document.getElementById("btn-toggle-dims");function ra(r){Li=r,E0.visible=Li,pc.classList.toggle("active",Li)}pc.addEventListener("click",()=>{ra(!Li),On(Li?"Exact 1:1 Dimensions Overlay ON":"Dimensions Overlay OFF")});function Ii(r){qe.setMode(r,Ze.roofGroup),ds.classList.toggle("active",r==="walk"),fs.classList.toggle("active",r==="orbit"),ps.classList.toggle("active",r==="cutaway"),ra(r==="cutaway"),On({walk:"First-Person Walk Mode",orbit:"3D Exterior Orbit Mode",cutaway:"3D Cutaway Floor Plan Mode (Exact Dimensions)"}[r])}ds.addEventListener("click",()=>Ii("walk"));fs.addEventListener("click",()=>Ii("orbit"));ps.addEventListener("click",()=>Ii("cutaway"));let Ei=!1;const Ho=document.getElementById("btn-toggle-doors");function mc(){Ei=!Ei;for(const r of Ze.doors)r.isOpen=Ei;Ho.textContent=Ei?"Doors: Open":"Doors: Closed",Ho.classList.toggle("active",Ei),On(Ei?"All doors opened":"All doors closed")}Ho.addEventListener("click",mc);let Qi=!0;const _c=document.getElementById("btn-toggle-neighbors");function gc(){Qi=!Qi,Ze.neighborGroup.visible=Qi,_c.classList.toggle("active",Qi),On(Qi?"Neighbor Walls Visible (2-Storey West Blind Wall ON)":"Neighbor Walls Hidden")}_c.addEventListener("click",gc);const sa=document.getElementById("minimap-panel"),Go=document.getElementById("btn-toggle-minimap");Go.addEventListener("click",()=>{const r=sa.classList.toggle("hidden");Go.classList.toggle("active",!r)});const R0=M0(document.getElementById("minimap-canvas"),(r,t,e,n,i)=>{qe.teleportTo(r,t,e,n,Ze.roofGroup),ds.classList.add("active"),fs.classList.remove("active"),ps.classList.remove("active"),On(`Teleported to ${i}`)}),vc=document.getElementById("room-list"),xc=new Map;for(const r of en){if(r.hideInNav)continue;const t=document.createElement("button");t.className="room-item",t.innerHTML=`<span>${r.name}</span>`,t.addEventListener("click",()=>{qe.teleportTo(r.spawn.x,r.spawn.z,r.floorY,r.spawn.yaw,Ze.roofGroup),ds.classList.add("active"),fs.classList.remove("active"),ps.classList.remove("active"),On(`Entered ${r.name}`)}),vc.appendChild(t),xc.set(r.id,t)}const yl=document.getElementById("btn-collapse-nav");yl.addEventListener("click",()=>{const r=vc.classList.toggle("hidden");yl.textContent=r?"+":"−"});const dr=document.getElementById("welcome-overlay");document.getElementById("btn-start-walk").addEventListener("click",()=>{dr.classList.add("hidden"),qe.requestLock()});document.getElementById("btn-start-explore").addEventListener("click",()=>{dr.classList.add("hidden")});document.getElementById("btn-help").addEventListener("click",()=>{document.pointerLockElement===hs&&document.exitPointerLock(),dr.classList.remove("hidden")});hs.addEventListener("dblclick",()=>{qe.getMode()==="walk"&&dr.classList.contains("hidden")&&qe.requestLock()});window.addEventListener("keydown",r=>{if(!(r.target&&(r.target.tagName==="INPUT"||r.target.tagName==="TEXTAREA")))if(r.code==="KeyE"){const t=qe.getNearestDoor();t&&(t.isOpen=!t.isOpen,On(`${t.isOpen?"Opened":"Closed"} ${t.label}`))}else if(r.code==="KeyO")mc();else if(r.code==="Digit1")Ii("walk");else if(r.code==="Digit2")Ii("orbit");else if(r.code==="Digit3")Ii("cutaway");else if(r.code==="KeyM"){const t=sa.classList.toggle("hidden");Go.classList.toggle("active",!t)}else r.code==="KeyN"?gc():r.code==="KeyD"&&qe.getMode()!=="walk"?ra(!Li):r.code==="KeyT"?fc():r.code==="KeyH"&&dr.classList.toggle("hidden")});ur();const C0=document.getElementById("current-room-name"),P0=document.getElementById("current-room-meta"),D0=document.getElementById("compass-dir"),Js=document.getElementById("interact-prompt");let El=performance.now(),bl="";function L0(r){const t=(-r*180/Math.PI%360+360)%360;return["N","NE","E","SE","S","SW","W","NW"][Math.round(t/45)%8]}function Mc(r){requestAnimationFrame(Mc);const t=Math.min((r-El)/1e3,.05);El=r,$n&&(Un+=t*1.15,Un>21.5&&(Un=5.5),ur());const{nearestDoor:e}=qe.update(t);e&&qe.getMode()==="walk"?(Js.textContent=`Press [E] to ${e.isOpen?"Close":"Open"} ${e.label}`,Js.classList.remove("hidden")):Js.classList.add("hidden");const n=qe.getPlayerPos(),i=Jm(n.x/Di,n.z/Di,n.y/Di);i&&i.id!==bl&&(bl=i.id,C0.textContent=i.name,P0.textContent=i.dims,xc.forEach((o,a)=>o.classList.toggle("active",a===i.id)));const s=qe.getYaw();D0.textContent=L0(s),sa.classList.contains("hidden")||R0.render(n,s,an==null?void 0:an.sunDir),Fn.render(Gi,rs)}requestAnimationFrame(Mc);
