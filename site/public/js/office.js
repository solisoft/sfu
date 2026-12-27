var np=1,Tm=2,Zi=3,Ii=0,sn=1,ir=2;var ip=2;var Rl=5,Ki=100;var qs=201;var ch=204,Cs=205;var rp=6;var o0=0,Am=1,Rm=2,wr=0,Cm=1,Pm=2,Lm=3,l0=4,Im=5,Dm=6,wu="attached",Nm="detached",ap=300,Ga=301,Va=302,hh=303,uh=304,Cl=306,Wa=1e3,Ji=1001,dh=1002,jt=1003,Su=1004;var Ec=1005;var On=1006,Um=1007;var Er=1008;var Zr=1009;var Qa=1012,sp=1013,Pi=1014,Qn=1015,Di=1016,op=1017,lp=1018,Kr=1020;var $n=1023;var Jr=1026,Xa=1027,c0=1028,cp=1029;var hp=1031,up=1033,Tc=33776,Ac=33777,Rc=33778,Cc=33779,Eu=35840,Tu=35841,Au=35842,Ru=35843,dp=36196,Cu=37492,Pu=37496,Lu=37808,Iu=37809,Du=37810,Nu=37811,Uu=37812,ku=37813,Ou=37814,zu=37815,Fu=37816,Bu=37817,Hu=37818,Gu=37819,Vu=37820,Wu=37821,Pc=36492,Xu=36494,ju=36495;var qu=36284,Yu=36285,Zu=36286;var Qo=2300,el=2301,Lc=2302,Ku=2400,Ju=2401,$u=2402;var pp=3e3,$r=3001;var Fn="",yt="srgb",$i="srgb-linear",h0="display-p3",Pl="display-p3-linear",tl="linear",Mt="srgb",nl="rec709",il="p3";var va=7680,fp=7681;var mp=517;var gp=515;var ph=35044,vp=35048;var Qu="300 es",fh=1035,ja=2e3,rl=2001,Tr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ed=1234567,Fa=Math.PI/180,Ps=180/Math.PI;function Li(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(rn[255&n]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[255&e]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[63&t|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[255&i]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function qt(n,e,t){return Math.max(e,Math.min(t,n))}function mh(n,e){return(n%e+e)%e}function ws(n,e,t){return(1-t)*n+t*e}function gh(n){return(n&n-1)==0&&n!==0}function al(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ci(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var xp={DEG2RAD:Fa,RAD2DEG:Ps,generateUUID:Li,clamp:qt,euclideanModulo:mh,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:ws,damp:function(n,e,t,i){return ws(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(mh(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(ed=n);let e=ed+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Fa},radToDeg:function(n){return n*Ps},isPowerOfTwo:gh,ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:al,setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),h=s((e+i)/2),d=a((e-i)/2),u=s((e-i)/2),p=a((i-e)/2),f=s((i-e)/2);switch(r){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*f,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*f,o*c);break;case"ZYZ":n.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:vt,denormalize:Ci},Te=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ot=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],f=i[8],v=r[0],m=r[3],y=r[6],x=r[1],g=r[4],b=r[7],_=r[2],M=r[5],S=r[8];return a[0]=s*v+o*x+l*_,a[3]=s*m+o*g+l*M,a[6]=s*y+o*b+l*S,a[1]=c*v+h*x+d*_,a[4]=c*m+h*g+d*M,a[7]=c*y+h*b+d*S,a[2]=u*v+p*x+f*_,a[5]=u*m+p*g+f*M,a[8]=u*y+p*b+f*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*s-o*c,u=o*l-h*a,p=c*a-s*l,f=t*d+i*u+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=d*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=u*v,e[4]=(h*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ic.makeScale(e,t)),this}rotate(e){return this.premultiply(Ic.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ic.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ic=new ot;function yp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function km(){let n=sl("canvas");return n.style.display="block",n}var td={};function Ss(n){n in td||(td[n]=!0,console.warn(n))}var nd=new ot().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),id=new ot().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),yo={[$i]:{transfer:tl,primaries:nl,toReference:n=>n,fromReference:n=>n},[yt]:{transfer:Mt,primaries:nl,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Pl]:{transfer:tl,primaries:il,toReference:n=>n.applyMatrix3(id),fromReference:n=>n.applyMatrix3(nd)},[h0]:{transfer:Mt,primaries:il,toReference:n=>n.convertSRGBToLinear().applyMatrix3(id),fromReference:n=>n.applyMatrix3(nd).convertLinearToSRGB()}},Om=new Set([$i,Pl]),xt={enabled:!0,_workingColorSpace:$i,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Om.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=yo[e].toReference;return(0,yo[t].fromReference)(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return yo[n].primaries},getTransfer:function(n){return n===Fn?tl:yo[n].transfer}};function Ba(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Dc(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var xa,ol=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xa===void 0&&(xa=sl("canvas")),xa.width=e.width,xa.height=e.height;let i=xa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=xa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Ba(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Ba(t[i]/255)):t[i]=Ba(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zm=0,ll=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Li(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Nc(r[s].image)):a.push(Nc(r[s]))}else a=Nc(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Nc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ol.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fm=0,Bn=class n extends Tr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Li(),this.name="",this.source=new ll(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ss("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===$r?yt:Fn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ap)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wa:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case dh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Wa:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case dh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ss("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===yt?$r:pp}set encoding(e){Ss("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===$r?yt:Fn}};Bn.DEFAULT_IMAGE=null,Bn.DEFAULT_MAPPING=ap,Bn.DEFAULT_ANISOTROPY=1;var mt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],v=l[2],m=l[6],y=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,b=(p+1)/2,_=(y+1)/2,M=(h+u)/4,S=(d+v)/4,A=(f+m)/4;return g>b&&g>_?g<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(g),r=M/i,a=S/i):b>_?b<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(b),i=M/r,a=A/r):_<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(_),i=S/a,r=A/a),this.set(i,r,a,t),this}let x=Math.sqrt((m-f)*(m-f)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+p+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vh=class extends Tr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(Ss("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===$r?yt:Fn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Bn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ll(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends vh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},cl=class extends Bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xh=class extends Bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],u=a[s+0],p=a[s+1],f=a[s+2],v=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=f,void(e[t+3]=v);if(d!==v||l!==u||c!==p||h!==f){let m=1-o,y=l*u+c*p+h*f+d*v,x=y>=0?1:-1,g=1-y*y;if(g>Number.EPSILON){let _=Math.sqrt(g),M=Math.atan2(_,y*x);m=Math.sin(m*M)/_,o=Math.sin(o*M)/_}let b=o*x;if(l=l*m+u*b,c=c*m+p*b,h=h*m+f*b,d=d*m+v*b,m===1-o){let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=a[s],u=a[s+1],p=a[s+2],f=a[s+3];return e[t]=o*f+h*d+l*p-c*u,e[t+1]=l*f+h*u+c*d-o*p,e[t+2]=c*f+h*p+o*u-l*d,e[t+3]=h*f-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),d=o(a/2),u=l(i/2),p=l(r/2),f=l(a/2);switch(s){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=s*d+this._w*u,this._x=i*d+this._x*u,this._y=r*d+this._y*u,this._z=a*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(a),i*Math.cos(a),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),d=2*(a*i-s*t);return this.x=t+l*c+s*d-o*h,this.y=i+l*h+o*c-a*d,this.z=r+l*d+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Uc.copy(this).projectOnVector(e),this.sub(Uc)}reflect(e){return this.sub(Uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uc=new U,rd=new vi,An=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,di):di.fromBufferAttribute(a,s),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ps),bo.subVectors(this.max,ps),ya.subVectors(e.a,ps),_a.subVectors(e.b,ps),ba.subVectors(e.c,ps),vr.subVectors(_a,ya),xr.subVectors(ba,_a),Gr.subVectors(ya,ba);let t=[0,-vr.z,vr.y,0,-xr.z,xr.y,0,-Gr.z,Gr.y,vr.z,0,-vr.x,xr.z,0,-xr.x,Gr.z,0,-Gr.x,-vr.y,vr.x,0,-xr.y,xr.x,0,-Gr.y,Gr.x,0];return!!kc(t,ya,_a,ba,bo)&&(t=[1,0,0,0,1,0,0,0,1],!!kc(t,ya,_a,ba,bo)&&(Mo.crossVectors(vr,xr),t=[Mo.x,Mo.y,Mo.z],kc(t,ya,_a,ba,bo)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(di).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Wi=[new U,new U,new U,new U,new U,new U,new U,new U],di=new U,_o=new An,ya=new U,_a=new U,ba=new U,vr=new U,xr=new U,Gr=new U,ps=new U,bo=new U,Mo=new U,Vr=new U;function kc(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Vr.fromArray(n,a);let o=r.x*Math.abs(Vr.x)+r.y*Math.abs(Vr.y)+r.z*Math.abs(Vr.z),l=e.dot(Vr),c=t.dot(Vr),h=i.dot(Vr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bm=new An,fs=new U,Oc=new U,Rn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Bm.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);let t=fs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(fs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(Oc)),this.expandByPoint(fs.copy(e.center).sub(Oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xi=new U,zc=new U,wo=new U,yr=new U,Fc=new U,So=new U,Bc=new U,Qi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){zc.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),yr.copy(this.origin).sub(zc);let a=.5*e.distanceTo(t),s=-this.direction.dot(wo),o=yr.dot(this.direction),l=-yr.dot(wo),c=yr.lengthSq(),h=Math.abs(1-s*s),d,u,p,f;if(h>0)if(d=s*l-o,u=s*o-l,f=a*h,d>=0)if(u>=-f)if(u<=f){let v=1/h;d*=v,u*=v,p=d*(d+s*u+2*o)+u*(s*d+u+2*l)+c}else u=a,d=Math.max(0,-(s*u+o)),p=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(s*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-s*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-a,-l),a),p=u*(u+2*l)+c):(d=Math.max(0,-(s*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),p=-d*d+u*(u+2*l)+c);else u=s>0?-a:a,d=Math.max(0,-(s*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(zc).addScaledVector(wo,u),p}intersectSphere(e,t){Xi.subVectors(e.center,this.origin);let i=Xi.dot(this.direction),r=Xi.dot(Xi)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,r,a){Fc.subVectors(t,e),So.subVectors(i,e),Bc.crossVectors(Fc,So);let s,o=this.direction.dot(Bc);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}yr.subVectors(this.origin,e);let l=s*this.direction.dot(So.crossVectors(yr,So));if(l<0)return null;let c=s*this.direction.dot(Fc.cross(yr));if(c<0||l+c>o)return null;let h=-s*yr.dot(Bc);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class n{constructor(e,t,i,r,a,s,o,l,c,h,d,u,p,f,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,d,u,p,f,v,m)}set(e,t,i,r,a,s,o,l,c,h,d,u,p,f,v,m){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=r,y[1]=a,y[5]=s,y[9]=o,y[13]=l,y[2]=c,y[6]=h,y[10]=d,y[14]=u,y[3]=p,y[7]=f,y[11]=v,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ma.setFromMatrixColumn(e,0).length(),a=1/Ma.setFromMatrixColumn(e,1).length(),s=1/Ma.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let u=s*h,p=s*d,f=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+f*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=f+p*c,t[10]=s*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,f=c*h,v=c*d;t[0]=u+v*o,t[4]=f*o-p,t[8]=s*c,t[1]=s*d,t[5]=s*h,t[9]=-o,t[2]=p*o-f,t[6]=v+u*o,t[10]=s*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,f=c*h,v=c*d;t[0]=u-v*o,t[4]=-s*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=s*h,t[9]=v-u*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let u=s*h,p=s*d,f=o*h,v=o*d;t[0]=l*h,t[4]=f*c-p,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let u=s*l,p=s*c,f=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=f*d+p,t[1]=d,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+f,t[10]=u-v*d}else if(e.order==="XZY"){let u=s*l,p=s*c,f=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=s*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hm,e,Gm)}lookAt(e,t,i){let r=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),_r.crossVectors(i,Un),_r.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),_r.crossVectors(i,Un)),_r.normalize(),Eo.crossVectors(Un,_r),r[0]=_r.x,r[4]=Eo.x,r[8]=Un.x,r[1]=_r.y,r[5]=Eo.y,r[9]=Un.y,r[2]=_r.z,r[6]=Eo.z,r[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],f=i[2],v=i[6],m=i[10],y=i[14],x=i[3],g=i[7],b=i[11],_=i[15],M=r[0],S=r[4],A=r[8],L=r[12],C=r[1],O=r[5],T=r[9],k=r[13],D=r[2],q=r[6],he=r[10],Q=r[14],ee=r[3],te=r[7],V=r[11],ne=r[15];return a[0]=s*M+o*C+l*D+c*ee,a[4]=s*S+o*O+l*q+c*te,a[8]=s*A+o*T+l*he+c*V,a[12]=s*L+o*k+l*Q+c*ne,a[1]=h*M+d*C+u*D+p*ee,a[5]=h*S+d*O+u*q+p*te,a[9]=h*A+d*T+u*he+p*V,a[13]=h*L+d*k+u*Q+p*ne,a[2]=f*M+v*C+m*D+y*ee,a[6]=f*S+v*O+m*q+y*te,a[10]=f*A+v*T+m*he+y*V,a[14]=f*L+v*k+m*Q+y*ne,a[3]=x*M+g*C+b*D+_*ee,a[7]=x*S+g*O+b*q+_*te,a[11]=x*A+g*T+b*he+_*V,a[15]=x*L+g*k+b*Q+_*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+a*l*d-r*c*d-a*o*u+i*c*u+r*o*p-i*l*p)+e[7]*(+t*l*p-t*c*u+a*s*u-r*s*p+r*c*h-a*l*h)+e[11]*(+t*c*d-t*o*p-a*s*d+i*s*p+a*o*h-i*c*h)+e[15]*(-r*o*h-t*l*d+t*o*u+r*s*d-i*s*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],v=e[13],m=e[14],y=e[15],x=d*m*c-v*u*c+v*l*p-o*m*p-d*l*y+o*u*y,g=f*u*c-h*m*c-f*l*p+s*m*p+h*l*y-s*u*y,b=h*v*c-f*d*c+f*o*p-s*v*p-h*o*y+s*d*y,_=f*d*l-h*v*l-f*o*u+s*v*u+h*o*m-s*d*m,M=t*x+i*g+r*b+a*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return e[0]=x*S,e[1]=(v*u*a-d*m*a-v*r*p+i*m*p+d*r*y-i*u*y)*S,e[2]=(o*m*a-v*l*a+v*r*c-i*m*c-o*r*y+i*l*y)*S,e[3]=(d*l*a-o*u*a-d*r*c+i*u*c+o*r*p-i*l*p)*S,e[4]=g*S,e[5]=(h*m*a-f*u*a+f*r*p-t*m*p-h*r*y+t*u*y)*S,e[6]=(f*l*a-s*m*a-f*r*c+t*m*c+s*r*y-t*l*y)*S,e[7]=(s*u*a-h*l*a+h*r*c-t*u*c-s*r*p+t*l*p)*S,e[8]=b*S,e[9]=(f*d*a-h*v*a-f*i*p+t*v*p+h*i*y-t*d*y)*S,e[10]=(s*v*a-f*o*a+f*i*c-t*v*c-s*i*y+t*o*y)*S,e[11]=(h*o*a-s*d*a-h*i*c+t*d*c+s*i*p-t*o*p)*S,e[12]=_*S,e[13]=(h*v*r-f*d*r+f*i*u-t*v*u-h*i*m+t*d*m)*S,e[14]=(f*o*r-s*v*r-f*i*l+t*v*l+s*i*m-t*o*m)*S,e[15]=(s*d*r-h*o*r+h*i*l-t*d*l-s*i*u+t*o*u)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,d=o+o,u=a*c,p=a*h,f=a*d,v=s*h,m=s*d,y=o*d,x=l*c,g=l*h,b=l*d,_=i.x,M=i.y,S=i.z;return r[0]=(1-(v+y))*_,r[1]=(p+b)*_,r[2]=(f-g)*_,r[3]=0,r[4]=(p-b)*M,r[5]=(1-(u+y))*M,r[6]=(m+x)*M,r[7]=0,r[8]=(f+g)*S,r[9]=(m-x)*S,r[10]=(1-(u+v))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Ma.set(r[0],r[1],r[2]).length(),s=Ma.set(r[4],r[5],r[6]).length(),o=Ma.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],pi.copy(this);let l=1/a,c=1/s,h=1/o;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=c,pi.elements[5]*=c,pi.elements[6]*=c,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,t.setFromRotationMatrix(pi),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),d=(t+e)/(t-e),u=(i+r)/(i-r),p,f;if(o===ja)p=-(s+a)/(s-a),f=-2*s*a/(s-a);else{if(o!==rl)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),f=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),d=1/(s-a),u=(t+e)*c,p=(i+r)*h,f,v;if(o===ja)f=(s+a)*d,v=-2*d;else{if(o!==rl)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=a*d,v=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ma=new U,pi=new je,Hm=new U(0,0,0),Gm=new U(1,1,1),_r=new U,Eo=new U,Un=new U,ad=new je,sd=new vi,Ar=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sd.setFromEuler(this),this.setFromQuaternion(sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ar.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Vm=0,od=new U,wa=new vi,ji=new je,To=new U,ms=new U,Wm=new U,Xm=new vi,ld=new U(1,0,0),cd=new U(0,1,0),hd=new U(0,0,1),jm={type:"added"},qm={type:"removed"},Ct=class n extends Tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Ar,i=new vi,r=new U(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new ot}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.multiply(wa),this}rotateOnWorldAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.premultiply(wa),this}rotateX(e){return this.rotateOnAxis(ld,e)}rotateY(e){return this.rotateOnAxis(cd,e)}rotateZ(e){return this.rotateOnAxis(hd,e)}translateOnAxis(e,t){return od.copy(e).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ld,e)}translateY(e){return this.translateOnAxis(cd,e)}translateZ(e){return this.translateOnAxis(hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?To.copy(e):To.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(ms,To,this.up):ji.lookAt(To,ms,this.up),this.quaternion.setFromRotationMatrix(ji),r&&(ji.extractRotation(r.matrixWorld),wa.setFromRotationMatrix(ji),this.quaternion.premultiply(wa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(jm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,Wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,Xm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++){let a=t[i];a.matrixWorldAutoUpdate!==!0&&e!==!0||a.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++){let o=r[a];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),d=s(e.shapes),u=s(e.skeletons),p=s(e.animations),f=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ct.DEFAULT_UP=new U(0,1,0),Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new U,qi=new U,Hc=new U,Yi=new U,Sa=new U,Ea=new U,ud=new U,Gc=new U,Vc=new U,Wc=new U,Ao=!1,Mr=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),fi.subVectors(e,t),r.cross(fi);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){fi.subVectors(r,t),qi.subVectors(i,t),Hc.subVectors(e,t);let s=fi.dot(fi),o=fi.dot(qi),l=fi.dot(Hc),c=qi.dot(qi),h=qi.dot(Hc),d=s*c-o*o;if(d===0)return a.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,f=(s*h-o*l)*u;return a.set(1-p-f,f,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Yi)!==null&&Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getUV(e,t,i,r,a,s,o,l){return Ao===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ao=!0),this.getInterpolation(e,t,i,r,a,s,o,l)}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Yi.x),l.addScaledVector(s,Yi.y),l.addScaledVector(o,Yi.z),l)}static isFrontFacing(e,t,i,r){return fi.subVectors(i,t),qi.subVectors(e,t),fi.cross(qi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),.5*fi.cross(qi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,a){return Ao===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ao=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Sa.subVectors(r,i),Ea.subVectors(a,i),Gc.subVectors(e,i);let l=Sa.dot(Gc),c=Ea.dot(Gc);if(l<=0&&c<=0)return t.copy(i);Vc.subVectors(e,r);let h=Sa.dot(Vc),d=Ea.dot(Vc);if(h>=0&&d<=h)return t.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(Sa,s);Wc.subVectors(e,a);let p=Sa.dot(Wc),f=Ea.dot(Wc);if(f>=0&&p<=f)return t.copy(a);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(Ea,o);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return ud.subVectors(a,r),o=(d-h)/(d-h+(p-f)),t.copy(r).addScaledVector(ud,o);let y=1/(m+v+u);return s=v*y,o=u*y,t.copy(i).addScaledVector(Sa,s).addScaledVector(Ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function Xc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,xt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=xt.workingColorSpace){if(e=mh(e,1),t=qt(t,0,1),i=qt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Xc(s,a,e+1/3),this.g=Xc(s,a,e),this.b=Xc(s,a,e-1/3)}return xt.toWorkingColorSpace(this,r),this}setStyle(e,t=yt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let i=_p[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ba(e.r),this.g=Ba(e.g),this.b=Ba(e.b),this}copyLinearToSRGB(e){return this.r=Dc(e.r),this.g=Dc(e.g),this.b=Dc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return xt.fromWorkingColorSpace(an.copy(this),e),65536*Math.round(qt(255*an.r,0,255))+256*Math.round(qt(255*an.g,0,255))+Math.round(qt(255*an.b,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.fromWorkingColorSpace(an.copy(this),t);let i=an.r,r=an.g,a=an.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let d=s-o;switch(c=h<=.5?d/(s+o):d/(2-s-o),s){case i:l=(r-a)/d+(r<a?6:0);break;case r:l=(a-i)/d+2;break;case a:l=(i-r)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.fromWorkingColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=yt){xt.fromWorkingColorSpace(an.copy(this),e);let t=an.r,i=an.g,r=an.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(br),this.setHSL(br.h+e,br.s+t,br.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(br),e.getHSL(Ro);let i=ws(br.h,Ro.h,t),r=ws(br.s,Ro.s,t),a=ws(br.l,Ro.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new He;He.NAMES=_p;var Ym=0,er=class extends Tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=1,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ch,this.blendDst=Cs,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ch&&(i.blendSrc=this.blendSrc),this.blendDst!==Cs&&(i.blendDst=this.blendDst),this.blendEquation!==Ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==va&&(i.stencilFail=this.stencilFail),this.stencilZFail!==va&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==va&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},xi=class extends er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=o0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},my=Zm();function Zm(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var Ot=new U,Co=new Te,Zt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ph,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),r=vt(r,this.array),a=vt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ph&&(e.usage=this.usage),e}};var hl=class extends Zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ul=class extends Zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Xe=class extends Zt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Km=0,Jn=new je,jc=new Ct,Ta=new U,kn=new An,gs=new An,Xt=new U,st=class n extends Tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yp(e)?ul:hl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new ot().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return jc.lookAt(e),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ta).negate(),this.translate(Ta.x,Ta.y,Ta.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];t.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new Xe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];kn.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new U,1/0);if(e){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(kn.min,gs.min),kn.expandByPoint(Xt),Xt.addVectors(kn.max,gs.max),kn.expandByPoint(Xt)):(kn.expandByPoint(gs.min),kn.expandByPoint(gs.max))}kn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Xt.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Xt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xt.fromBufferAttribute(o,c),l&&(Ta.fromBufferAttribute(e,c),Xt.add(Ta)),r=Math.max(r,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,r=t.position.array,a=t.normal.array,s=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let C=0;C<o;C++)c[C]=new U,h[C]=new U;let d=new U,u=new U,p=new U,f=new Te,v=new Te,m=new Te,y=new U,x=new U;function g(C,O,T){d.fromArray(r,3*C),u.fromArray(r,3*O),p.fromArray(r,3*T),f.fromArray(s,2*C),v.fromArray(s,2*O),m.fromArray(s,2*T),u.sub(d),p.sub(d),v.sub(f),m.sub(f);let k=1/(v.x*m.y-m.x*v.y);isFinite(k)&&(y.copy(u).multiplyScalar(m.y).addScaledVector(p,-v.y).multiplyScalar(k),x.copy(p).multiplyScalar(v.x).addScaledVector(u,-m.x).multiplyScalar(k),c[C].add(y),c[O].add(y),c[T].add(y),h[C].add(x),h[O].add(x),h[T].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let C=0,O=b.length;C<O;++C){let T=b[C],k=T.start;for(let D=k,q=k+T.count;D<q;D+=3)g(i[D+0],i[D+1],i[D+2])}let _=new U,M=new U,S=new U,A=new U;function L(C){S.fromArray(a,3*C),A.copy(S);let O=c[C];_.copy(O),_.sub(S.multiplyScalar(S.dot(O))).normalize(),M.crossVectors(A,O);let T=M.dot(h[C])<0?-1:1;l[4*C]=_.x,l[4*C+1]=_.y,l[4*C+2]=_.z,l[4*C+3]=T}for(let C=0,O=b.length;C<O;++C){let T=b[C],k=T.start;for(let D=k,q=k+T.count;D<q;D+=3)L(i[D+0]),L(i[D+1]),L(i[D+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Zt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new U,a=new U,s=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,m),h.subVectors(s,a),d.subVectors(r,a),h.cross(d),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,a),d.subVectors(r,a),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let v=0,m=l.length;v<m;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let y=0;y<h;y++)u[f++]=c[p++]}return new Zt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],d=a[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dd=new je,Wr=new Qi,Po=new Rn,pd=new U,Aa=new U,Ra=new U,Ca=new U,qc=new U,Lo=new U,Io=new Te,Do=new Te,No=new Te,fd=new U,md=new U,gd=new U,Uo=new U,ko=new U,at=class extends Ct{constructor(e=new st,t=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Lo.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],d=a[l];h!==0&&(qc.fromBufferAttribute(d,e),s?Lo.addScaledVector(qc,h):Lo.addScaledVector(qc.sub(t),h))}t.add(Lo)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(a),Wr.copy(e.ray).recast(e.near),Po.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(Po,pd)===null||Wr.origin.distanceToSquared(pd)>(e.far-e.near)**2))return;dd.copy(a).invert(),Wr.copy(e.ray).applyMatrix4(dd),i.boundingBox!==null&&Wr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Wr)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let f=0,v=u.length;f<v;f++){let m=u[f],y=s[m.materialIndex];for(let x=Math.max(m.start,p.start),g=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));x<g;x+=3)r=Oo(this,y,e,i,c,h,d,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);f<v;f+=3)r=Oo(this,s,e,i,c,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let f=0,v=u.length;f<v;f++){let m=u[f],y=s[m.materialIndex];for(let x=Math.max(m.start,p.start),g=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));x<g;x+=3)r=Oo(this,y,e,i,c,h,d,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);f<v;f+=3)r=Oo(this,s,e,i,c,h,d,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function Oo(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,Aa),n.getVertexPosition(l,Ra),n.getVertexPosition(c,Ca);let h=(function(d,u,p,f,v,m,y,x){let g;if(g=u.side===sn?f.intersectTriangle(y,m,v,!0,x):f.intersectTriangle(v,m,y,u.side===Ii,x),g===null)return null;ko.copy(x),ko.applyMatrix4(d.matrixWorld);let b=p.ray.origin.distanceTo(ko);return b<p.near||b>p.far?null:{distance:b,point:ko.clone(),object:d}})(n,e,t,i,Aa,Ra,Ca,Uo);if(h){r&&(Io.fromBufferAttribute(r,o),Do.fromBufferAttribute(r,l),No.fromBufferAttribute(r,c),h.uv=Mr.getInterpolation(Uo,Aa,Ra,Ca,Io,Do,No,new Te)),a&&(Io.fromBufferAttribute(a,o),Do.fromBufferAttribute(a,l),No.fromBufferAttribute(a,c),h.uv1=Mr.getInterpolation(Uo,Aa,Ra,Ca,Io,Do,No,new Te),h.uv2=h.uv1),s&&(fd.fromBufferAttribute(s,o),md.fromBufferAttribute(s,l),gd.fromBufferAttribute(s,c),h.normal=Mr.getInterpolation(Uo,Aa,Ra,Ca,fd,md,gd,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Mr.getNormal(Aa,Ra,Ca,d.normal),h.face=d}return h}var Kt=class n extends st{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=0,p=0;function f(v,m,y,x,g,b,_,M,S,A,L){let C=b/S,O=_/A,T=b/2,k=_/2,D=M/2,q=S+1,he=A+1,Q=0,ee=0,te=new U;for(let V=0;V<he;V++){let ne=V*O-k;for(let _e=0;_e<q;_e++){let P=_e*C-T;te[v]=P*x,te[m]=ne*g,te[y]=D,c.push(te.x,te.y,te.z),te[v]=0,te[m]=0,te[y]=M>0?1:-1,h.push(te.x,te.y,te.z),d.push(_e/S),d.push(1-V/A),Q+=1}}for(let V=0;V<A;V++)for(let ne=0;ne<S;ne++){let _e=u+ne+q*V,P=u+ne+q*(V+1),I=u+(ne+1)+q*(V+1),K=u+(ne+1)+q*V;l.push(_e,P,K),l.push(P,I,K),ee+=6}o.addGroup(p,ee,L),p+=ee,u+=Q}f("z","y","x",-1,-1,i,t,e,s,a,0),f("z","y","x",1,-1,i,t,-e,s,a,1),f("x","z","y",1,1,e,i,t,r,s,2),f("x","z","y",1,-1,e,i,-t,r,s,3),f("x","y","z",1,-1,e,t,i,r,a,4),f("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=qa(n[t]);for(let r in i)e[r]=i[r]}return e}function bp(n){return n.getRenderTarget()===null?n.outputColorSpace:xt.workingColorSpace}var u0={clone:qa,merge:pn},Tt=class extends er{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qa(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},tr=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=ja}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zn=class extends tr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ps*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Fa*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ps*Math.atan(Math.tan(.5*Fa*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Fa*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pa=-90,Is=class extends Ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zn(Pa,1,e,t);r.layers=this.layers,this.add(r);let a=new zn(Pa,1,e,t);a.layers=this.layers,this.add(a);let s=new zn(Pa,1,e,t);s.layers=this.layers,this.add(s);let o=new zn(Pa,1,e,t);o.layers=this.layers,this.add(o);let l=new zn(Pa,1,e,t);l.layers=this.layers,this.add(l);let c=new zn(Pa,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===ja)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==rl)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},dl=class extends Bn{constructor(e,t,i,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Ga,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ds=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(Ss("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===$r?yt:Fn),this.texture=new dl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:On}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Kt(5,5,5),a=new Tt({name:"CubemapFromEquirect",uniforms:qa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:0});a.uniforms.tEquirect.value=t;let s=new at(r,a),o=t.minFilter;return t.minFilter===Er&&(t.minFilter=On),new Is(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},Yc=new U,Jm=new U,$m=new ot,mi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Yc.subVectors(i,t).cross(Jm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Yc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||$m.getNormalMatrix(e),r=this.coplanarPoint(Yc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xr=new Rn,zo=new U,Rr=class{constructor(e=new mi,t=new mi,i=new mi,r=new mi,a=new mi,s=new mi){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],d=r[6],u=r[7],p=r[8],f=r[9],v=r[10],m=r[11],y=r[12],x=r[13],g=r[14],b=r[15];if(i[0].setComponents(l-a,u-c,m-p,b-y).normalize(),i[1].setComponents(l+a,u+c,m+p,b+y).normalize(),i[2].setComponents(l+s,u+h,m+f,b+x).normalize(),i[3].setComponents(l-s,u-h,m-f,b-x).normalize(),i[4].setComponents(l-o,u-d,m-v,b-g).normalize(),t===ja)i[5].setComponents(l+o,u+d,m+v,b+g).normalize();else{if(t!==rl)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,d,v,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(e){return Xr.center.set(0,0,0),Xr.radius=.7071067811865476,Xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(zo.x=r.normal.x>0?e.max.x:e.min.x,zo.y=r.normal.y>0?e.max.y:e.min.y,zo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mp(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Qm(n,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(r){return r.isInterleavedBufferAttribute&&(r=r.data),i.get(r)},remove:function(r){r.isInterleavedBufferAttribute&&(r=r.data);let a=i.get(r);a&&(n.deleteBuffer(a.buffer),i.delete(r))},update:function(r,a){if(r.isGLBufferAttribute){let o=i.get(r);return void((!o||o.version<r.version)&&i.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version}))}r.isInterleavedBufferAttribute&&(r=r.data);let s=i.get(r);if(s===void 0)i.set(r,(function(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer(),p;if(n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=n.HALF_FLOAT}else p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);p=n.UNSIGNED_BYTE}return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}})(r,a));else if(s.version<r.version){if(s.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,d=l._updateRange,u=l.updateRanges;if(n.bindBuffer(c,o),d.count===-1&&u.length===0&&n.bufferSubData(c,0,h),u.length!==0){for(let p=0,f=u.length;p<f;p++){let v=u[p];t?n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count):n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h.subarray(v.start,v.start+v.count))}l.clearUpdateRanges()}d.count!==-1&&(t?n.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):n.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),l.onUploadCallback()})(s.buffer,r,a),s.version=r.version}}}}var Hn=class n extends st{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=t/l,p=[],f=[],v=[],m=[];for(let y=0;y<h;y++){let x=y*u-s;for(let g=0;g<c;g++){let b=g*d-a;f.push(b,-x,0),v.push(0,0,1),m.push(g/o),m.push(1-y/l)}}for(let y=0;y<l;y++)for(let x=0;x<o;x++){let g=x+c*y,b=x+c*(y+1),_=x+1+c*(y+1),M=x+1+c*y;p.push(g,b,M),p.push(b,_,M)}this.setIndex(p),this.setAttribute("position",new Xe(f,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},tt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	if ( diffuseColor.a < alphaTest ) discard;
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
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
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
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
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
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`},Oe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Ri={basic:{uniforms:pn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:pn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new He(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:pn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:pn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:pn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new He(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:pn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:pn([Oe.points,Oe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:pn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:pn([Oe.common,Oe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:pn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:pn([Oe.sprite,Oe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:pn([Oe.common,Oe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:pn([Oe.lights,Oe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ri.physical={uniforms:pn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Fo={r:0,b:0,g:0};function eg(n,e,t,i,r,a,s){let o=new He(0),l,c,h=a===!0?0:1,d=null,u=0,p=null;function f(v,m){v.getRGB(Fo,bp(n)),i.buffers.color.setClear(Fo.r,Fo.g,Fo.b,m,s)}return{getClearColor:function(){return o},setClearColor:function(v,m=1){o.set(v),h=m,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(v){h=v,f(o,h)},render:function(v,m){let y=!1,x=m.isScene===!0?m.background:null;x&&x.isTexture&&(x=(m.backgroundBlurriness>0?t:e).get(x)),x===null?f(o,h):x&&x.isColor&&(f(x,1),y=!0);let g=n.xr.getEnvironmentBlendMode();g==="additive"?i.buffers.color.setClear(0,0,0,1,s):g==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Cl)?(c===void 0&&(c=new at(new Kt(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:qa(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,_,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=xt.getTransfer(x.colorSpace)!==Mt,d===x&&u===x.version&&p===n.toneMapping||(c.material.needsUpdate=!0,d=x,u=x.version,p=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new at(new Hn(2,2),new Tt({name:"BackgroundMaterial",uniforms:qa(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=xt.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),d===x&&u===x.version&&p===n.toneMapping||(l.material.needsUpdate=!0,d=x,u=x.version,p=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}}}function tg(n,e,t,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),a=i.isWebGL2?null:e.get("OES_vertex_array_object"),s=i.isWebGL2||a!==null,o={},l=p(null),c=l,h=!1;function d(_){return i.isWebGL2?n.bindVertexArray(_):a.bindVertexArrayOES(_)}function u(_){return i.isWebGL2?n.deleteVertexArray(_):a.deleteVertexArrayOES(_)}function p(_){let M=[],S=[],A=[];for(let L=0;L<r;L++)M[L]=0,S[L]=0,A[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:S,attributeDivisors:A,object:_,attributes:{},index:null}}function f(){let _=c.newAttributes;for(let M=0,S=_.length;M<S;M++)_[M]=0}function v(_){m(_,0)}function m(_,M){let S=c.newAttributes,A=c.enabledAttributes,L=c.attributeDivisors;S[_]=1,A[_]===0&&(n.enableVertexAttribArray(_),A[_]=1),L[_]!==M&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](_,M),L[_]=M)}function y(){let _=c.newAttributes,M=c.enabledAttributes;for(let S=0,A=M.length;S<A;S++)M[S]!==_[S]&&(n.disableVertexAttribArray(S),M[S]=0)}function x(_,M,S,A,L,C,O){O===!0?n.vertexAttribIPointer(_,M,S,L,C):n.vertexAttribPointer(_,M,S,A,L,C)}function g(){b(),h=!0,c!==l&&(c=l,d(c.object))}function b(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(_,M,S,A,L){let C=!1;if(s){let O=(function(T,k,D){let q=D.wireframe===!0,he=o[T.id];he===void 0&&(he={},o[T.id]=he);let Q=he[k.id];Q===void 0&&(Q={},he[k.id]=Q);let ee=Q[q];return ee===void 0&&(ee=p(i.isWebGL2?n.createVertexArray():a.createVertexArrayOES()),Q[q]=ee),ee})(A,S,M);c!==O&&(c=O,d(c.object)),C=(function(T,k,D,q){let he=c.attributes,Q=k.attributes,ee=0,te=D.getAttributes();for(let V in te)if(te[V].location>=0){let ne=he[V],_e=Q[V];if(_e===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(_e=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(_e=T.instanceColor)),ne===void 0||ne.attribute!==_e||_e&&ne.data!==_e.data)return!0;ee++}return c.attributesNum!==ee||c.index!==q})(_,A,S,L),C&&(function(T,k,D,q){let he={},Q=k.attributes,ee=0,te=D.getAttributes();for(let V in te)if(te[V].location>=0){let ne=Q[V];ne===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(ne=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(ne=T.instanceColor));let _e={};_e.attribute=ne,ne&&ne.data&&(_e.data=ne.data),he[V]=_e,ee++}c.attributes=he,c.attributesNum=ee,c.index=q})(_,A,S,L)}else{let O=M.wireframe===!0;c.geometry===A.id&&c.program===S.id&&c.wireframe===O||(c.geometry=A.id,c.program=S.id,c.wireframe=O,C=!0)}L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(C||h)&&(h=!1,(function(O,T,k,D){if(i.isWebGL2===!1&&(O.isInstancedMesh||D.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let q=D.attributes,he=k.getAttributes(),Q=T.defaultAttributeValues;for(let ee in he){let te=he[ee];if(te.location>=0){let V=q[ee];if(V===void 0&&(ee==="instanceMatrix"&&O.instanceMatrix&&(V=O.instanceMatrix),ee==="instanceColor"&&O.instanceColor&&(V=O.instanceColor)),V!==void 0){let ne=V.normalized,_e=V.itemSize,P=t.get(V);if(P===void 0)continue;let I=P.buffer,K=P.type,de=P.bytesPerElement,Z=i.isWebGL2===!0&&(K===n.INT||K===n.UNSIGNED_INT||V.gpuType===sp);if(V.isInterleavedBufferAttribute){let me=V.data,ie=me.stride,$=V.offset;if(me.isInstancedInterleavedBuffer){for(let ce=0;ce<te.locationSize;ce++)m(te.location+ce,me.meshPerAttribute);O.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ce=0;ce<te.locationSize;ce++)v(te.location+ce);n.bindBuffer(n.ARRAY_BUFFER,I);for(let ce=0;ce<te.locationSize;ce++)x(te.location+ce,_e/te.locationSize,K,ne,ie*de,($+_e/te.locationSize*ce)*de,Z)}else{if(V.isInstancedBufferAttribute){for(let me=0;me<te.locationSize;me++)m(te.location+me,V.meshPerAttribute);O.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let me=0;me<te.locationSize;me++)v(te.location+me);n.bindBuffer(n.ARRAY_BUFFER,I);for(let me=0;me<te.locationSize;me++)x(te.location+me,_e/te.locationSize,K,ne,_e*de,_e/te.locationSize*me*de,Z)}}else if(Q!==void 0){let ne=Q[ee];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(te.location,ne);break;case 3:n.vertexAttrib3fv(te.location,ne);break;case 4:n.vertexAttrib4fv(te.location,ne);break;default:n.vertexAttrib1fv(te.location,ne)}}}}y()})(_,M,S,A),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))},reset:g,resetDefaultState:b,dispose:function(){g();for(let _ in o){let M=o[_];for(let S in M){let A=M[S];for(let L in A)u(A[L].object),delete A[L];delete M[S]}delete o[_]}},releaseStatesOfGeometry:function(_){if(o[_.id]===void 0)return;let M=o[_.id];for(let S in M){let A=M[S];for(let L in A)u(A[L].object),delete A[L];delete M[S]}delete o[_.id]},releaseStatesOfProgram:function(_){for(let M in o){let S=o[M];if(S[_.id]===void 0)continue;let A=S[_.id];for(let L in A)u(A[L].object),delete A[L];delete S[_.id]}},initAttributes:f,enableAttribute:v,disableUnusedAttributes:y}}function ng(n,e,t,i){let r=i.isWebGL2,a;this.setMode=function(s){a=s},this.render=function(s,o){n.drawArrays(a,s,o),t.update(o,a,1)},this.renderInstances=function(s,o,l){if(l===0)return;let c,h;if(r)c=n,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](a,s,o,l),t.update(o,a,l)},this.renderMultiDraw=function(s,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(s[h],o[h]);else{c.multiDrawArraysWEBGL(a,s,0,o,0,l);let h=0;for(let d=0;d<l;d++)h+=o[d];t.update(h,a,1)}}}function ig(n,e,t){let i;function r(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",s=t.precision!==void 0?t.precision:"highp",o=r(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=a||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,g=a||e.has("OES_texture_float");return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,precision:s,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:v,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:g,floatVertexTextures:x&&g,maxSamples:a?n.getParameter(n.MAX_SAMPLES):0}}function rg(n){let e=this,t=null,i=0,r=!1,a=!1,s=new mi,o=new ot,l={value:null,needsUpdate:!1};function c(h,d,u,p){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=l.value,p!==!0||v===null){let m=u+4*f,y=d.matrixWorldInverse;o.getNormalMatrix(y),(v===null||v.length<m)&&(v=new Float32Array(m));for(let x=0,g=u;x!==f;++x,g+=4)s.copy(h[x]).applyMatrix4(y,o),s.normal.toArray(v,g),v[g+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||r;return r=d,i=h.length,u},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,m=n.get(h);if(!r||p===null||p.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let y=a?0:i,x=4*y,g=m.clippingState||null;l.value=g,g=c(p,d,x,u);for(let b=0;b!==x;++b)g[b]=t[b];m.clippingState=g,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=y}}}function ag(n){let e=new WeakMap;function t(r,a){return a===hh?r.mapping=Ga:a===uh&&(r.mapping=Va),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===hh||a===uh){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new Ds(s.height/2);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var nr=class extends tr{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vd=[.125,.215,.35,.446,.526,.582],vs=20,Zc=new nr,xd=new He,Kc=null,Jc=0,$c=0,jr=(1+Math.sqrt(5))/2,La=1/jr,yd=[new U(1,1,1),new U(-1,1,1),new U(1,1,-1),new U(-1,1,-1),new U(0,jr,La),new U(0,jr,-La),new U(La,0,jr),new U(-La,0,jr),new U(jr,La,0),new U(-jr,La,0)],Ya=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Kc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kc,Jc,$c),e.scissorTest=!1,Bo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ga||e.mapping===Va?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:On,minFilter:On,generateMipmaps:!1,type:Di,format:$n,colorSpace:$i,depthBuffer:!1},r=_d(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_d(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,d=s-4+1+vd.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let f=1/p;u>s-4?f=vd[u-s+4-1]:u===0&&(f=0),c.push(f);let v=1/(p-2),m=-v,y=1+v,x=[m,m,y,m,y,y,m,m,y,y,m,y],g=6,b=6,_=3,M=2,S=1,A=new Float32Array(_*b*g),L=new Float32Array(M*b*g),C=new Float32Array(S*b*g);for(let T=0;T<g;T++){let k=T%3*2/3-1,D=T>2?0:-1,q=[k,D,0,k+2/3,D,0,k+2/3,D+1,0,k,D,0,k+2/3,D+1,0,k,D+1,0];A.set(q,_*b*T),L.set(x,M*b*T);let he=[T,T,T,T,T,T];C.set(he,S*b*T)}let O=new st;O.setAttribute("position",new Zt(A,_)),O.setAttribute("uv",new Zt(L,M)),O.setAttribute("faceIndex",new Zt(C,S)),o.push(O),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(vs),h=new U(0,1,0);return new Tt({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:d0(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new at(this._lodPlanes[0],e);this._renderer.compile(t,Zc)}_sceneToCubeUV(e,t,i,r){let a=new zn(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(xd),l.toneMapping=wr,l.autoClear=!1;let d=new xi({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),u=new at(new Kt,d),p=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,p=!0):(d.color.copy(xd),p=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(a.up.set(0,s[v],0),a.lookAt(o[v],0,0)):m===1?(a.up.set(0,0,s[v]),a.lookAt(0,o[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,o[v]));let y=this._cubeSize;Bo(r,m*y,v>2?y:0,y,y),l.setRenderTarget(r),p&&l.render(u,a),l.render(e,a)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ga||e.mapping===Va;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bd());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new at(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;Bo(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,Zc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=yd[(r-1)%yd.length];this._blur(e,r-1,r,a,s)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new at(this._lodPlanes[r],c),d=c.uniforms,u=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*u):2*Math.PI/39,f=a/p,v=isFinite(a)?1+Math.floor(3*f):vs;v>vs&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],y=0;for(let b=0;b<vs;++b){let _=b/f,M=Math.exp(-_*_/2);m.push(M),b===0?y+=M:b<v&&(y+=2*M)}for(let b=0;b<m.length;b++)m[b]=m[b]/y;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=m,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-i;let g=this._sizeLods[r];Bo(t,3*g*(r>x-4?r-x+4:0),4*(this._cubeSize-g),3*g,2*g),l.setRenderTarget(t),l.render(h,Zc)}};function _d(n,e,t){let i=new on(n,e,t);return i.texture.mapping=Cl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Bo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function bd(){return new Tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:d0(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Md(){return new Tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:d0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function d0(){return`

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
	`}function sg(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===hh||a===uh,o=a===Ga||a===Va;if(s||o){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let l=e.get(r);return t===null&&(t=new Ya(n)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),e.set(r,l),l.texture}if(e.has(r))return e.get(r).texture;{let l=r.image;if(s&&l&&l.height>0||o&&l&&(function(c){let h=0,d=6;for(let u=0;u<d;u++)c[u]!==void 0&&h++;return h===d})(l)){t===null&&(t=new Ya(n));let c=s?t.fromEquirectangular(r):t.fromCubemap(r);return e.set(r,c),r.addEventListener("dispose",i),c.texture}return null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function og(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function lg(n,e,t,i){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,f=u.length;p<f;p++)e.remove(u[p])}c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let v=h.array;u=h.version;for(let m=0,y=v.length;m<y;m+=3){let x=v[m+0],g=v[m+1],b=v[m+2];c.push(x,g,g,b,b,x)}}else{if(d===void 0)return;{let v=d.array;u=d.version;for(let m=0,y=v.length/3-1;m<y;m+=3){let x=m+0,g=m+1,b=m+2;c.push(x,g,g,b,b,x)}}}let p=new(yp(c)?ul:hl)(c,1);p.version=u;let f=a.get(l);f&&e.remove(f),a.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],n.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,f=u.length;p<f;p++)e.update(u[p],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function cg(n,e,t,i){let r=i.isWebGL2,a,s,o;this.setMode=function(l){a=l},this.setIndex=function(l){s=l.type,o=l.bytesPerElement},this.render=function(l,c){n.drawElements(a,c,s,l*o),t.update(c,a,1)},this.renderInstances=function(l,c,h){if(h===0)return;let d,u;if(r)d=n,u="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[u](a,c,s,l*o,h),t.update(c,a,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<h;u++)this.render(l[u]/o,c[u]);else{d.multiDrawElementsWEBGL(a,c,0,s,l,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,a,1)}}}function hg(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function ug(n,e){return n[0]-e[0]}function dg(n,e){return Math.abs(e[1])-Math.abs(n[1])}function pg(n,e,t){let i={},r=new Float32Array(8),a=new WeakMap,s=new mt,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=u!==void 0?u.length:0,f=a.get(c);if(f===void 0||f.count!==p){let k=function(){O.dispose(),a.delete(c),c.removeEventListener("dispose",k)};f!==void 0&&f.texture.dispose();let y=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,g=c.morphAttributes.color!==void 0,b=c.morphAttributes.position||[],_=c.morphAttributes.normal||[],M=c.morphAttributes.color||[],S=0;y===!0&&(S=1),x===!0&&(S=2),g===!0&&(S=3);let A=c.attributes.position.count*S,L=1;A>e.maxTextureSize&&(L=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let C=new Float32Array(A*L*4*p),O=new cl(C,A,L,p);O.type=Qn,O.needsUpdate=!0;let T=4*S;for(let D=0;D<p;D++){let q=b[D],he=_[D],Q=M[D],ee=A*L*4*D;for(let te=0;te<q.count;te++){let V=te*T;y===!0&&(s.fromBufferAttribute(q,te),C[ee+V+0]=s.x,C[ee+V+1]=s.y,C[ee+V+2]=s.z,C[ee+V+3]=0),x===!0&&(s.fromBufferAttribute(he,te),C[ee+V+4]=s.x,C[ee+V+5]=s.y,C[ee+V+6]=s.z,C[ee+V+7]=0),g===!0&&(s.fromBufferAttribute(Q,te),C[ee+V+8]=s.x,C[ee+V+9]=s.y,C[ee+V+10]=s.z,C[ee+V+11]=Q.itemSize===4?s.w:1)}}f={count:p,texture:O,size:new Te(A,L)},a.set(c,f),c.addEventListener("dispose",k)}let v=0;for(let y=0;y<d.length;y++)v+=d[y];let m=c.morphTargetsRelative?1:1-v;h.getUniforms().setValue(n,"morphTargetBaseInfluence",m),h.getUniforms().setValue(n,"morphTargetInfluences",d),h.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}else{let u=d===void 0?0:d.length,p=i[c.id];if(p===void 0||p.length!==u){p=[];for(let x=0;x<u;x++)p[x]=[x,0];i[c.id]=p}for(let x=0;x<u;x++){let g=p[x];g[0]=x,g[1]=d[x]}p.sort(dg);for(let x=0;x<8;x++)x<u&&p[x][1]?(o[x][0]=p[x][0],o[x][1]=p[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(ug);let f=c.morphAttributes.position,v=c.morphAttributes.normal,m=0;for(let x=0;x<8;x++){let g=o[x],b=g[0],_=g[1];b!==Number.MAX_SAFE_INTEGER&&_?(f&&c.getAttribute("morphTarget"+x)!==f[b]&&c.setAttribute("morphTarget"+x,f[b]),v&&c.getAttribute("morphNormal"+x)!==v[b]&&c.setAttribute("morphNormal"+x,v[b]),r[x]=_,m+=_):(f&&c.hasAttribute("morphTarget"+x)===!0&&c.deleteAttribute("morphTarget"+x),v&&c.hasAttribute("morphNormal"+x)===!0&&c.deleteAttribute("morphNormal"+x),r[x]=0)}let y=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",y),h.getUniforms().setValue(n,"morphTargetInfluences",r)}}}}function fg(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var Za=class extends Bn{constructor(e,t,i,r,a,s,o,l,c,h){if((h=h!==void 0?h:Jr)!==Jr&&h!==Xa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Jr&&(i=Pi),i===void 0&&h===Xa&&(i=Kr),super(null,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:jt,this.minFilter=l!==void 0?l:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wp=new Bn,Sp=new Za(1,1);Sp.compareFunction=515;var Ep=new cl,Tp=new xh,Ap=new dl,wd=[],Sd=[],Ed=new Float32Array(16),Td=new Float32Array(9),Ad=new Float32Array(4);function es(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=wd[r];if(a===void 0&&(a=new Float32Array(r),wd[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ll(n,e){let t=Sd[e];t===void 0&&(t=new Int32Array(e),Sd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function mg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function gg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function vg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function xg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function yg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;Ad.set(i),n.uniformMatrix2fv(this.addr,!1,Ad),Gt(t,i)}}function _g(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;Td.set(i),n.uniformMatrix3fv(this.addr,!1,Td),Gt(t,i)}}function bg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;Ed.set(i),n.uniformMatrix4fv(this.addr,!1,Ed),Gt(t,i)}}function Mg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function wg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function Sg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function Eg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function Tg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ag(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function Rg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function Cg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function Pg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a=this.type===n.SAMPLER_2D_SHADOW?Sp:wp;t.setTexture2D(e||a,r)}function Lg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Tp,r)}function Ig(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Ap,r)}function Dg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ep,r)}function Ng(n,e){n.uniform1fv(this.addr,e)}function Ug(n,e){let t=es(e,this.size,2);n.uniform2fv(this.addr,t)}function kg(n,e){let t=es(e,this.size,3);n.uniform3fv(this.addr,t)}function Og(n,e){let t=es(e,this.size,4);n.uniform4fv(this.addr,t)}function zg(n,e){let t=es(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Fg(n,e){let t=es(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Bg(n,e){let t=es(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Hg(n,e){n.uniform1iv(this.addr,e)}function Gg(n,e){n.uniform2iv(this.addr,e)}function Vg(n,e){n.uniform3iv(this.addr,e)}function Wg(n,e){n.uniform4iv(this.addr,e)}function Xg(n,e){n.uniform1uiv(this.addr,e)}function jg(n,e){n.uniform2uiv(this.addr,e)}function qg(n,e){n.uniform3uiv(this.addr,e)}function Yg(n,e){n.uniform4uiv(this.addr,e)}function Zg(n,e,t){let i=this.cache,r=e.length,a=Ll(t,r);Ht(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||wp,a[s])}function Kg(n,e,t){let i=this.cache,r=e.length,a=Ll(t,r);Ht(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Tp,a[s])}function Jg(n,e,t){let i=this.cache,r=e.length,a=Ll(t,r);Ht(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Ap,a[s])}function $g(n,e,t){let i=this.cache,r=e.length,a=Ll(t,r);Ht(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Ep,a[s])}var yh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return mg;case 35664:return gg;case 35665:return vg;case 35666:return xg;case 35674:return yg;case 35675:return _g;case 35676:return bg;case 5124:case 35670:return Mg;case 35667:case 35671:return wg;case 35668:case 35672:return Sg;case 35669:case 35673:return Eg;case 5125:return Tg;case 36294:return Ag;case 36295:return Rg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Dg}})(t.type)}},_h=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Ng;case 35664:return Ug;case 35665:return kg;case 35666:return Og;case 35674:return zg;case 35675:return Fg;case 35676:return Bg;case 5124:case 35670:return Hg;case 35667:case 35671:return Gg;case 35668:case 35672:return Vg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return jg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return $g}})(t.type)}},bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function Rd(n,e){n.seq.push(e),n.map[e.id]=e}function Qg(n,e,t){let i=n.name,r=i.length;for(Qc.lastIndex=0;;){let a=Qc.exec(i),s=Qc.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){Rd(t,c===void 0?new yh(o,n,e):new _h(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new bh(o),Rd(t,h)),t=h}}}var Ha=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);Qg(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Cd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var e1=37297,t1=0;function Pd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function n1(n,e){let t=(function(i){let r=xt.getPrimaries(xt.workingColorSpace),a=xt.getPrimaries(i),s;switch(r===a?s="":r===il&&a===nl?s="LinearDisplayP3ToLinearSRGB":r===nl&&a===il&&(s="LinearSRGBToLinearDisplayP3"),i){case $i:case Pl:return[s,"LinearTransferOETF"];case yt:case h0:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[s,"LinearTransferOETF"]}})(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function i1(n,e){let t;switch(e){case Cm:t="Linear";break;case Pm:t="Reinhard";break;case Lm:t="OptimizedCineon";break;case l0:t="ACESFilmic";break;case Dm:t="AgX";break;case Im:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Ia(n){return n!==""}function Ld(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Id(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var r1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(n){return n.replace(r1,s1)}var a1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function s1(n,e){let t=tt[e];if(t===void 0){let i=a1.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Mh(t)}var o1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(n){return n.replace(o1,l1)}function l1(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Nd(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function c1(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(T){let k="SHADOWMAP_TYPE_BASIC";return T.shadowMapType===np?k="SHADOWMAP_TYPE_PCF":T.shadowMapType===Tm?k="SHADOWMAP_TYPE_PCF_SOFT":T.shadowMapType===Zi&&(k="SHADOWMAP_TYPE_VSM"),k})(t),c=(function(T){let k="ENVMAP_TYPE_CUBE";if(T.envMap)switch(T.envMapMode){case Ga:case Va:k="ENVMAP_TYPE_CUBE";break;case Cl:k="ENVMAP_TYPE_CUBE_UV"}return k})(t),h=(function(T){let k="ENVMAP_MODE_REFLECTION";return T.envMap&&T.envMapMode===Va&&(k="ENVMAP_MODE_REFRACTION"),k})(t),d=(function(T){let k="ENVMAP_BLENDING_NONE";if(T.envMap)switch(T.combine){case o0:k="ENVMAP_BLENDING_MULTIPLY";break;case Am:k="ENVMAP_BLENDING_MIX";break;case Rm:k="ENVMAP_BLENDING_ADD"}return k})(t),u=(function(T){let k=T.envMapCubeUVHeight;if(k===null)return null;let D=Math.log2(k)-2,q=1/k;return{texelWidth:1/(3*Math.max(Math.pow(2,D),112)),texelHeight:q,maxMip:D}})(t),p=t.isWebGL2?"":(function(T){return[T.extensionDerivatives||T.envMapCubeUVHeight||T.bumpMap||T.normalMapTangentSpace||T.clearcoatNormalMap||T.flatShading||T.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(T.extensionFragDepth||T.logarithmicDepthBuffer)&&T.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",T.extensionDrawBuffers&&T.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(T.extensionShaderTextureLOD||T.envMap||T.transmission)&&T.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ia).join(`
`)})(t),f=(function(T){return[T.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ia).join(`
`)})(t),v=(function(T){let k=[];for(let D in T){let q=T[D];q!==!1&&k.push("#define "+D+" "+q)}return k.join(`
`)})(a),m=r.createProgram(),y,x,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ia).join(`
`),y.length>0&&(y+=`
`),x=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ia).join(`
`),x.length>0&&(x+=`
`)):(y=[Nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),x=[p,Nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wr?"#define TONE_MAPPING":"",t.toneMapping!==wr?tt.tonemapping_pars_fragment:"",t.toneMapping!==wr?i1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,n1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ia).join(`
`)),s=Mh(s),s=Ld(s,t),s=Id(s,t),o=Mh(o),o=Ld(o,t),o=Id(o,t),s=Dd(s),o=Dd(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=g+y+s,_=g+x+o,M=Cd(r,r.VERTEX_SHADER,b),S=Cd(r,r.FRAGMENT_SHADER,_);function A(T){if(n.debug.checkShaderErrors){let k=r.getProgramInfoLog(m).trim(),D=r.getShaderInfoLog(M).trim(),q=r.getShaderInfoLog(S).trim(),he=!0,Q=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(he=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,M,S);else{let ee=Pd(r,M,"vertex"),te=Pd(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Program Info Log: `+k+`
`+ee+`
`+te)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):D!==""&&q!==""||(Q=!1);Q&&(T.diagnostics={runnable:he,programLog:k,vertexShader:{log:D,prefix:y},fragmentShader:{log:q,prefix:x}})}r.deleteShader(M),r.deleteShader(S),L=new Ha(r,m),C=(function(k,D){let q={},he=k.getProgramParameter(D,k.ACTIVE_ATTRIBUTES);for(let Q=0;Q<he;Q++){let ee=k.getActiveAttrib(D,Q),te=ee.name,V=1;ee.type===k.FLOAT_MAT2&&(V=2),ee.type===k.FLOAT_MAT3&&(V=3),ee.type===k.FLOAT_MAT4&&(V=4),q[te]={type:ee.type,location:k.getAttribLocation(D,te),locationSize:V}}return q})(r,m)}let L,C;r.attachShader(m,M),r.attachShader(m,S),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m),this.getUniforms=function(){return L===void 0&&A(this),L},this.getAttributes=function(){return C===void 0&&A(this),C};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(m,e1)),O},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}var h1=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Sh(e),t.set(e,i)),i}},Sh=class{constructor(e){this.id=h1++,this.code=e,this.usedTimes=0}};function u1(n,e,t,i,r,a,s){let o=new Ls,l=new wh,c=[],h=r.isWebGL2,d=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,y,x,g,b){let _=g.fog,M=b.geometry,S=m.isMeshStandardMaterial?g.environment:null,A=(m.isMeshStandardMaterial?t:e).get(m.envMap||S),L=A&&A.mapping===Cl?A.image.height:null,C=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let O=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,T=O!==void 0?O.length:0,k,D,q,he,Q=0;if(M.morphAttributes.position!==void 0&&(Q=1),M.morphAttributes.normal!==void 0&&(Q=2),M.morphAttributes.color!==void 0&&(Q=3),C){let wt=Ri[C];k=wt.vertexShader,D=wt.fragmentShader}else k=m.vertexShader,D=m.fragmentShader,l.update(m),q=l.getVertexShaderID(m),he=l.getFragmentShaderID(m);let ee=n.getRenderTarget(),te=b.isInstancedMesh===!0,V=b.isBatchedMesh===!0,ne=!!m.map,_e=!!m.matcap,P=!!A,I=!!m.aoMap,K=!!m.lightMap,de=!!m.bumpMap,Z=!!m.normalMap,me=!!m.displacementMap,ie=!!m.emissiveMap,$=!!m.metalnessMap,ce=!!m.roughnessMap,ve=m.anisotropy>0,N=m.clearcoat>0,w=m.iridescence>0,Y=m.sheen>0,H=m.transmission>0,F=ve&&!!m.anisotropyMap,re=N&&!!m.clearcoatMap,ue=N&&!!m.clearcoatNormalMap,xe=N&&!!m.clearcoatRoughnessMap,le=w&&!!m.iridescenceMap,Ie=w&&!!m.iridescenceThicknessMap,Me=Y&&!!m.sheenColorMap,Ce=Y&&!!m.sheenRoughnessMap,Ne=!!m.specularMap,Ze=!!m.specularColorMap,De=!!m.specularIntensityMap,j=H&&!!m.transmissionMap,se=H&&!!m.thicknessMap,Ee=!!m.gradientMap,be=!!m.alphaMap,we=m.alphaTest>0,Pe=!!m.alphaHash,ke=!!m.extensions,nt=!!M.attributes.uv1,ae=!!M.attributes.uv2,Pt=!!M.attributes.uv3,tn=wr;return m.toneMapped&&(ee!==null&&ee.isXRRenderTarget!==!0||(tn=n.toneMapping)),{isWebGL2:h,shaderID:C,shaderType:m.type,shaderName:m.name,vertexShader:k,fragmentShader:D,defines:m.defines,customVertexShaderID:q,customFragmentShaderID:he,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:V,instancing:te,instancingColor:te&&b.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:$i,map:ne,matcap:_e,envMap:P,envMapMode:P&&A.mapping,envMapCubeUVHeight:L,aoMap:I,lightMap:K,bumpMap:de,normalMap:Z,displacementMap:u&&me,emissiveMap:ie,normalMapObjectSpace:Z&&m.normalMapType===1,normalMapTangentSpace:Z&&m.normalMapType===0,metalnessMap:$,roughnessMap:ce,anisotropy:ve,anisotropyMap:F,clearcoat:N,clearcoatMap:re,clearcoatNormalMap:ue,clearcoatRoughnessMap:xe,iridescence:w,iridescenceMap:le,iridescenceThicknessMap:Ie,sheen:Y,sheenColorMap:Me,sheenRoughnessMap:Ce,specularMap:Ne,specularColorMap:Ze,specularIntensityMap:De,transmission:H,transmissionMap:j,thicknessMap:se,gradientMap:Ee,opaque:m.transparent===!1&&m.blending===1,alphaMap:be,alphaTest:we,alphaHash:Pe,combine:m.combine,mapUv:ne&&v(m.map.channel),aoMapUv:I&&v(m.aoMap.channel),lightMapUv:K&&v(m.lightMap.channel),bumpMapUv:de&&v(m.bumpMap.channel),normalMapUv:Z&&v(m.normalMap.channel),displacementMapUv:me&&v(m.displacementMap.channel),emissiveMapUv:ie&&v(m.emissiveMap.channel),metalnessMapUv:$&&v(m.metalnessMap.channel),roughnessMapUv:ce&&v(m.roughnessMap.channel),anisotropyMapUv:F&&v(m.anisotropyMap.channel),clearcoatMapUv:re&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:ue&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&v(m.sheenRoughnessMap.channel),specularMapUv:Ne&&v(m.specularMap.channel),specularColorMapUv:Ze&&v(m.specularColorMap.channel),specularIntensityMapUv:De&&v(m.specularIntensityMap.channel),transmissionMapUv:j&&v(m.transmissionMap.channel),thicknessMapUv:se&&v(m.thicknessMap.channel),alphaMapUv:be&&v(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(Z||ve),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,vertexUv1s:nt,vertexUv2s:ae,vertexUv3s:Pt,pointsUvs:b.isPoints===!0&&!!M.attributes.uv&&(ne||be),fog:!!_,useFog:m.fog===!0,fogExp2:_&&_.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:b.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:Q,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:tn,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ne&&m.map.isVideoTexture===!0&&xt.getTransfer(m.map.colorSpace)===Mt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===sn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:ke&&m.extensions.derivatives===!0,extensionFragDepth:ke&&m.extensions.fragDepth===!0,extensionDrawBuffers:ke&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:ke&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ke&&m.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)y.push(x),y.push(m.defines[x]);return m.isRawShaderMaterial===!1&&((function(x,g){x.push(g.precision),x.push(g.outputColorSpace),x.push(g.envMapMode),x.push(g.envMapCubeUVHeight),x.push(g.mapUv),x.push(g.alphaMapUv),x.push(g.lightMapUv),x.push(g.aoMapUv),x.push(g.bumpMapUv),x.push(g.normalMapUv),x.push(g.displacementMapUv),x.push(g.emissiveMapUv),x.push(g.metalnessMapUv),x.push(g.roughnessMapUv),x.push(g.anisotropyMapUv),x.push(g.clearcoatMapUv),x.push(g.clearcoatNormalMapUv),x.push(g.clearcoatRoughnessMapUv),x.push(g.iridescenceMapUv),x.push(g.iridescenceThicknessMapUv),x.push(g.sheenColorMapUv),x.push(g.sheenRoughnessMapUv),x.push(g.specularMapUv),x.push(g.specularColorMapUv),x.push(g.specularIntensityMapUv),x.push(g.transmissionMapUv),x.push(g.thicknessMapUv),x.push(g.combine),x.push(g.fogExp2),x.push(g.sizeAttenuation),x.push(g.morphTargetsCount),x.push(g.morphAttributeCount),x.push(g.numDirLights),x.push(g.numPointLights),x.push(g.numSpotLights),x.push(g.numSpotLightMaps),x.push(g.numHemiLights),x.push(g.numRectAreaLights),x.push(g.numDirLightShadows),x.push(g.numPointLightShadows),x.push(g.numSpotLightShadows),x.push(g.numSpotLightShadowsWithMaps),x.push(g.numLightProbes),x.push(g.shadowMapType),x.push(g.toneMapping),x.push(g.numClippingPlanes),x.push(g.numClipIntersection),x.push(g.depthPacking)})(y,m),(function(x,g){o.disableAll(),g.isWebGL2&&o.enable(0),g.supportsVertexTextures&&o.enable(1),g.instancing&&o.enable(2),g.instancingColor&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),x.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.skinning&&o.enable(4),g.morphTargets&&o.enable(5),g.morphNormals&&o.enable(6),g.morphColors&&o.enable(7),g.premultipliedAlpha&&o.enable(8),g.shadowMapEnabled&&o.enable(9),g.useLegacyLights&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),x.push(o.mask)})(y,m),y.push(n.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()},getUniforms:function(m){let y=f[m.type],x;if(y){let g=Ri[y];x=u0.clone(g.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,y){let x;for(let g=0,b=c.length;g<b;g++){let _=c[g];if(_.cacheKey===y){x=_,++x.usedTimes;break}}return x===void 0&&(x=new c1(n,y,m,a),c.push(x)),x},releaseProgram:function(m){if(--m.usedTimes==0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:c,dispose:function(){l.dispose()}}}function d1(){let n=new WeakMap;return{get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function p1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ud(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function kd(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,l,c,h,d){let u=n[e];return u===void 0?(u={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:d},n[e]=u):(u.id=s.id,u.object=s,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=s.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,d){let u=a(s,o,l,c,h,d);l.transmission>0?i.push(u):l.transparent===!0?r.push(u):t.push(u)},unshift:function(s,o,l,c,h,d){let u=a(s,o,l,c,h,d);l.transmission>0?i.unshift(u):l.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let s=e,o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||p1),i.length>1&&i.sort(o||Ud),r.length>1&&r.sort(o||Ud)}}}function f1(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new kd,n.set(e,[r])):t>=i.length?(r=new kd,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function m1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new He};break;case"SpotLight":t={position:new U,direction:new U,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new U,halfWidth:new U,halfHeight:new U}}return n[e.id]=t,t}}}var g1=0;function v1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function x1(n,e){let t=new m1,i=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)r.probe.push(new U);let a=new U,s=new je,o=new je;return{setup:function(l,c){let h=0,d=0,u=0;for(let C=0;C<9;C++)r.probe[C].set(0,0,0);let p=0,f=0,v=0,m=0,y=0,x=0,g=0,b=0,_=0,M=0,S=0;l.sort(v1);let A=c===!0?Math.PI:1;for(let C=0,O=l.length;C<O;C++){let T=l[C],k=T.color,D=T.intensity,q=T.distance,he=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=k.r*D*A,d+=k.g*D*A,u+=k.b*D*A;else if(T.isLightProbe){for(let Q=0;Q<9;Q++)r.probe[Q].addScaledVector(T.sh.coefficients[Q],D);S++}else if(T.isDirectionalLight){let Q=t.get(T);if(Q.color.copy(T.color).multiplyScalar(T.intensity*A),T.castShadow){let ee=T.shadow,te=i.get(T);te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,r.directionalShadow[p]=te,r.directionalShadowMap[p]=he,r.directionalShadowMatrix[p]=T.shadow.matrix,x++}r.directional[p]=Q,p++}else if(T.isSpotLight){let Q=t.get(T);Q.position.setFromMatrixPosition(T.matrixWorld),Q.color.copy(k).multiplyScalar(D*A),Q.distance=q,Q.coneCos=Math.cos(T.angle),Q.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),Q.decay=T.decay,r.spot[v]=Q;let ee=T.shadow;if(T.map&&(r.spotLightMap[_]=T.map,_++,ee.updateMatrices(T),T.castShadow&&M++),r.spotLightMatrix[v]=ee.matrix,T.castShadow){let te=i.get(T);te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,r.spotShadow[v]=te,r.spotShadowMap[v]=he,b++}v++}else if(T.isRectAreaLight){let Q=t.get(T);Q.color.copy(k).multiplyScalar(D),Q.halfWidth.set(.5*T.width,0,0),Q.halfHeight.set(0,.5*T.height,0),r.rectArea[m]=Q,m++}else if(T.isPointLight){let Q=t.get(T);if(Q.color.copy(T.color).multiplyScalar(T.intensity*A),Q.distance=T.distance,Q.decay=T.decay,T.castShadow){let ee=T.shadow,te=i.get(T);te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,te.shadowCameraNear=ee.camera.near,te.shadowCameraFar=ee.camera.far,r.pointShadow[f]=te,r.pointShadowMap[f]=he,r.pointShadowMatrix[f]=T.shadow.matrix,g++}r.point[f]=Q,f++}else if(T.isHemisphereLight){let Q=t.get(T);Q.skyColor.copy(T.color).multiplyScalar(D*A),Q.groundColor.copy(T.groundColor).multiplyScalar(D*A),r.hemi[y]=Q,y++}}m>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_FLOAT_1,r.rectAreaLTC2=Oe.LTC_FLOAT_2):(r.rectAreaLTC1=Oe.LTC_HALF_1,r.rectAreaLTC2=Oe.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_FLOAT_1,r.rectAreaLTC2=Oe.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_HALF_1,r.rectAreaLTC2=Oe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=h,r.ambient[1]=d,r.ambient[2]=u;let L=r.hash;L.directionalLength===p&&L.pointLength===f&&L.spotLength===v&&L.rectAreaLength===m&&L.hemiLength===y&&L.numDirectionalShadows===x&&L.numPointShadows===g&&L.numSpotShadows===b&&L.numSpotMaps===_&&L.numLightProbes===S||(r.directional.length=p,r.spot.length=v,r.rectArea.length=m,r.point.length=f,r.hemi.length=y,r.directionalShadow.length=x,r.directionalShadowMap.length=x,r.pointShadow.length=g,r.pointShadowMap.length=g,r.spotShadow.length=b,r.spotShadowMap.length=b,r.directionalShadowMatrix.length=x,r.pointShadowMatrix.length=g,r.spotLightMatrix.length=b+_-M,r.spotLightMap.length=_,r.numSpotLightShadowsWithMaps=M,r.numLightProbes=S,L.directionalLength=p,L.pointLength=f,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=y,L.numDirectionalShadows=x,L.numPointShadows=g,L.numSpotShadows=b,L.numSpotMaps=_,L.numLightProbes=S,r.version=g1++)},setupView:function(l,c){let h=0,d=0,u=0,p=0,f=0,v=c.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let x=l[m];if(x.isDirectionalLight){let g=r.directional[h];g.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(a),g.direction.transformDirection(v),h++}else if(x.isSpotLight){let g=r.spot[u];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(v),g.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(a),g.direction.transformDirection(v),u++}else if(x.isRectAreaLight){let g=r.rectArea[p];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(v),o.identity(),s.copy(x.matrixWorld),s.premultiply(v),o.extractRotation(s),g.halfWidth.set(.5*x.width,0,0),g.halfHeight.set(0,.5*x.height,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){let g=r.point[d];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(v),d++}else if(x.isHemisphereLight){let g=r.hemi[f];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(v),f++}}},state:r}}function Od(n,e){let t=new x1(n,e),i=[],r=[];return{init:function(){i.length=0,r.length=0},state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:function(a){t.setup(i,a)},setupLightsView:function(a){t.setupView(i,a)},pushLight:function(a){i.push(a)},pushShadow:function(a){r.push(a)}}}function y1(n,e){let t=new WeakMap;return{get:function(i,r=0){let a=t.get(i),s;return a===void 0?(s=new Od(n,e),t.set(i,[s])):r>=a.length?(s=new Od(n,e),a.push(s)):s=a[r],s},dispose:function(){t=new WeakMap}}}var Eh=class extends er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Th=class extends er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _1(n,e,t){let i=new Rr,r=new Te,a=new Te,s=new mt,o=new Eh({depthPacking:3201}),l=new Th,c={},h=t.maxTextureSize,d={[Ii]:sn,[sn]:Ii,2:2},u=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new st;f.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new at(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=np;let y=this.type;function x(M,S){let A=e.update(v);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new on(r.x,r.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(S,null,A,u,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,A,p,v,null)}function g(M,S,A,L){let C=null,O=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)C=O;else if(C=A.isPointLight===!0?l:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let T=C.uuid,k=S.uuid,D=c[T];D===void 0&&(D={},c[T]=D);let q=D[k];q===void 0&&(q=C.clone(),D[k]=q,S.addEventListener("dispose",_)),C=q}return C.visible=S.visible,C.wireframe=S.wireframe,C.side=L===Zi?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:d[S.side],C.alphaMap=S.alphaMap,C.alphaTest=S.alphaTest,C.map=S.map,C.clipShadows=S.clipShadows,C.clippingPlanes=S.clippingPlanes,C.clipIntersection=S.clipIntersection,C.displacementMap=S.displacementMap,C.displacementScale=S.displacementScale,C.displacementBias=S.displacementBias,C.wireframeLinewidth=S.wireframeLinewidth,C.linewidth=S.linewidth,A.isPointLight===!0&&C.isMeshDistanceMaterial===!0&&(n.properties.get(C).light=A),C}function b(M,S,A,L,C){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Zi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let T=e.update(M),k=M.material;if(Array.isArray(k)){let D=T.groups;for(let q=0,he=D.length;q<he;q++){let Q=D[q],ee=k[Q.materialIndex];if(ee&&ee.visible){let te=g(M,ee,L,C);M.onBeforeShadow(n,M,S,A,T,te,Q),n.renderBufferDirect(A,null,T,te,M,Q),M.onAfterShadow(n,M,S,A,T,te,Q)}}}else if(k.visible){let D=g(M,k,L,C);M.onBeforeShadow(n,M,S,A,T,D,null),n.renderBufferDirect(A,null,T,D,M,null),M.onAfterShadow(n,M,S,A,T,D,null)}}let O=M.children;for(let T=0,k=O.length;T<k;T++)b(O[T],S,A,L,C)}function _(M){M.target.removeEventListener("dispose",_);for(let S in c){let A=c[S],L=M.target.uuid;L in A&&(A[L].dispose(),delete A[L])}}this.render=function(M,S,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let L=n.getRenderTarget(),C=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),T=n.state;T.setBlending(0),T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let k=y!==Zi&&this.type===Zi,D=y===Zi&&this.type!==Zi;for(let q=0,he=M.length;q<he;q++){let Q=M[q],ee=Q.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;r.copy(ee.mapSize);let te=ee.getFrameExtents();if(r.multiply(te),a.copy(ee.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/te.x),r.x=a.x*te.x,ee.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/te.y),r.y=a.y*te.y,ee.mapSize.y=a.y)),ee.map===null||k===!0||D===!0){let ne=this.type!==Zi?{minFilter:jt,magFilter:jt}:{};ee.map!==null&&ee.map.dispose(),ee.map=new on(r.x,r.y,ne),ee.map.texture.name=Q.name+".shadowMap",ee.camera.updateProjectionMatrix()}n.setRenderTarget(ee.map),n.clear();let V=ee.getViewportCount();for(let ne=0;ne<V;ne++){let _e=ee.getViewport(ne);s.set(a.x*_e.x,a.y*_e.y,a.x*_e.z,a.y*_e.w),T.viewport(s),ee.updateMatrices(Q,ne),i=ee.getFrustum(),b(S,A,ee.camera,Q,this.type)}ee.isPointLightShadow!==!0&&this.type===Zi&&x(ee,A),ee.needsUpdate=!1}y=this.type,m.needsUpdate=!1,n.setRenderTarget(L,C,O)}}function b1(n,e,t){let i=t.isWebGL2,r=new function(){let w=!1,Y=new mt,H=null,F=new mt(0,0,0,0);return{setMask:function(re){H===re||w||(n.colorMask(re,re,re,re),H=re)},setLocked:function(re){w=re},setClear:function(re,ue,xe,le,Ie){Ie===!0&&(re*=le,ue*=le,xe*=le),Y.set(re,ue,xe,le),F.equals(Y)===!1&&(n.clearColor(re,ue,xe,le),F.copy(Y))},reset:function(){w=!1,H=null,F.set(-1,0,0,0)}}},a=new function(){let w=!1,Y=null,H=null,F=null;return{setTest:function(re){re?de(n.DEPTH_TEST):Z(n.DEPTH_TEST)},setMask:function(re){Y===re||w||(n.depthMask(re),Y=re)},setFunc:function(re){if(H!==re){switch(re){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}H=re}},setLocked:function(re){w=re},setClear:function(re){F!==re&&(n.clearDepth(re),F=re)},reset:function(){w=!1,Y=null,H=null,F=null}}},s=new function(){let w=!1,Y=null,H=null,F=null,re=null,ue=null,xe=null,le=null,Ie=null;return{setTest:function(Me){w||(Me?de(n.STENCIL_TEST):Z(n.STENCIL_TEST))},setMask:function(Me){Y===Me||w||(n.stencilMask(Me),Y=Me)},setFunc:function(Me,Ce,Ne){H===Me&&F===Ce&&re===Ne||(n.stencilFunc(Me,Ce,Ne),H=Me,F=Ce,re=Ne)},setOp:function(Me,Ce,Ne){ue===Me&&xe===Ce&&le===Ne||(n.stencilOp(Me,Ce,Ne),ue=Me,xe=Ce,le=Ne)},setLocked:function(Me){w=Me},setClear:function(Me){Ie!==Me&&(n.clearStencil(Me),Ie=Me)},reset:function(){w=!1,Y=null,H=null,F=null,re=null,ue=null,xe=null,le=null,Ie=null}}},o=new WeakMap,l=new WeakMap,c={},h={},d=new WeakMap,u=[],p=null,f=!1,v=null,m=null,y=null,x=null,g=null,b=null,_=null,M=new He(0,0,0),S=0,A=!1,L=null,C=null,O=null,T=null,k=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,he=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=he>=1):Q.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=he>=2);let ee=null,te={},V=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),_e=new mt().fromArray(V),P=new mt().fromArray(ne);function I(w,Y,H,F){let re=new Uint8Array(4),ue=n.createTexture();n.bindTexture(w,ue),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xe=0;xe<H;xe++)!i||w!==n.TEXTURE_3D&&w!==n.TEXTURE_2D_ARRAY?n.texImage2D(Y+xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage3D(Y,0,n.RGBA,1,1,F,0,n.RGBA,n.UNSIGNED_BYTE,re);return ue}let K={};function de(w){c[w]!==!0&&(n.enable(w),c[w]=!0)}function Z(w){c[w]!==!1&&(n.disable(w),c[w]=!1)}K[n.TEXTURE_2D]=I(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=I(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(K[n.TEXTURE_2D_ARRAY]=I(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=I(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),de(n.DEPTH_TEST),a.setFunc(3),ce(!1),ve(1),de(n.CULL_FACE),$(0);let me={[Ki]:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};if(i)me[103]=n.MIN,me[104]=n.MAX;else{let w=e.get("EXT_blend_minmax");w!==null&&(me[103]=w.MIN_EXT,me[104]=w.MAX_EXT)}let ie={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,[ch]:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,[Cs]:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function $(w,Y,H,F,re,ue,xe,le,Ie,Me){if(w!==0){if(f===!1&&(de(n.BLEND),f=!0),w===5)re=re||Y,ue=ue||H,xe=xe||F,Y===m&&re===g||(n.blendEquationSeparate(me[Y],me[re]),m=Y,g=re),H===y&&F===x&&ue===b&&xe===_||(n.blendFuncSeparate(ie[H],ie[F],ie[ue],ie[xe]),y=H,x=F,b=ue,_=xe),le.equals(M)!==!1&&Ie===S||(n.blendColor(le.r,le.g,le.b,Ie),M.copy(le),S=Ie),v=w,A=!1;else if(w!==v||Me!==A){if(m===Ki&&g===Ki||(n.blendEquation(n.FUNC_ADD),m=Ki,g=Ki),Me)switch(w){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}y=null,x=null,b=null,_=null,M.set(0,0,0),S=0,v=w,A=Me}}else f===!0&&(Z(n.BLEND),f=!1)}function ce(w){L!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),L=w)}function ve(w){w!==0?(de(n.CULL_FACE),w!==C&&(w===1?n.cullFace(n.BACK):w===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Z(n.CULL_FACE),C=w}function N(w,Y,H){w?(de(n.POLYGON_OFFSET_FILL),T===Y&&k===H||(n.polygonOffset(Y,H),T=Y,k=H)):Z(n.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:a,stencil:s},enable:de,disable:Z,bindFramebuffer:function(w,Y){return h[w]!==Y&&(n.bindFramebuffer(w,Y),h[w]=Y,i&&(w===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Y),w===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Y)),!0)},drawBuffers:function(w,Y){let H=u,F=!1;if(w)if(H=d.get(Y),H===void 0&&(H=[],d.set(Y,H)),w.isWebGLMultipleRenderTargets){let re=w.texture;if(H.length!==re.length||H[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,xe=re.length;ue<xe;ue++)H[ue]=n.COLOR_ATTACHMENT0+ue;H.length=re.length,F=!0}}else H[0]!==n.COLOR_ATTACHMENT0&&(H[0]=n.COLOR_ATTACHMENT0,F=!0);else H[0]!==n.BACK&&(H[0]=n.BACK,F=!0);F&&(t.isWebGL2?n.drawBuffers(H):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(H))},useProgram:function(w){return p!==w&&(n.useProgram(w),p=w,!0)},setBlending:$,setMaterial:function(w,Y){w.side===2?Z(n.CULL_FACE):de(n.CULL_FACE);let H=w.side===sn;Y&&(H=!H),ce(H),w.blending===1&&w.transparent===!1?$(0):$(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);let F=w.stencilWrite;s.setTest(F),F&&(s.setMask(w.stencilWriteMask),s.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),s.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),N(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):Z(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:ve,setLineWidth:function(w){w!==O&&(q&&n.lineWidth(w),O=w)},setPolygonOffset:N,setScissorTest:function(w){w?de(n.SCISSOR_TEST):Z(n.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=n.TEXTURE0+D-1),ee!==w&&(n.activeTexture(w),ee=w)},bindTexture:function(w,Y,H){H===void 0&&(H=ee===null?n.TEXTURE0+D-1:ee);let F=te[H];F===void 0&&(F={type:void 0,texture:void 0},te[H]=F),F.type===w&&F.texture===Y||(ee!==H&&(n.activeTexture(H),ee=H),n.bindTexture(w,Y||K[w]),F.type=w,F.texture=Y)},unbindTexture:function(){let w=te[ee];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,Y){let H=l.get(Y);H===void 0&&(H=new WeakMap,l.set(Y,H));let F=H.get(w);F===void 0&&(F=n.getUniformBlockIndex(Y,w.name),H.set(w,F))},uniformBlockBinding:function(w,Y){let H=l.get(Y).get(w);o.get(Y)!==H&&(n.uniformBlockBinding(Y,H,w.__bindingPointIndex),o.set(Y,H))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){_e.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),_e.copy(w))},viewport:function(w){P.equals(w)===!1&&(n.viewport(w.x,w.y,w.z,w.w),P.copy(w))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},ee=null,te={},h={},d=new WeakMap,u=[],p=null,f=!1,v=null,m=null,y=null,x=null,g=null,b=null,_=null,M=new He(0,0,0),S=0,A=!1,L=null,C=null,O=null,T=null,k=null,_e.set(0,0,n.canvas.width,n.canvas.height),P.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),s.reset()}}}function M1(n,e,t,i,r,a,s){let o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,I){return p?new OffscreenCanvas(P,I):sl("canvas")}function v(P,I,K,de){let Z=1;if((P.width>de||P.height>de)&&(Z=de/Math.max(P.width,P.height)),Z<1||I===!0){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){let me=I?al:Math.floor,ie=me(Z*P.width),$=me(Z*P.height);d===void 0&&(d=f(ie,$));let ce=K?f(ie,$):d;return ce.width=ie,ce.height=$,ce.getContext("2d").drawImage(P,0,0,ie,$),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+ie+"x"+$+")."),ce}return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P}return P}function m(P){return gh(P.width)&&gh(P.height)}function y(P,I){return P.generateMipmaps&&I&&P.minFilter!==jt&&P.minFilter!==On}function x(P){n.generateMipmap(P)}function g(P,I,K,de,Z=!1){if(o===!1)return I;if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let me=I;if(I===n.RED&&(K===n.FLOAT&&(me=n.R32F),K===n.HALF_FLOAT&&(me=n.R16F),K===n.UNSIGNED_BYTE&&(me=n.R8)),I===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(me=n.R8UI),K===n.UNSIGNED_SHORT&&(me=n.R16UI),K===n.UNSIGNED_INT&&(me=n.R32UI),K===n.BYTE&&(me=n.R8I),K===n.SHORT&&(me=n.R16I),K===n.INT&&(me=n.R32I)),I===n.RG&&(K===n.FLOAT&&(me=n.RG32F),K===n.HALF_FLOAT&&(me=n.RG16F),K===n.UNSIGNED_BYTE&&(me=n.RG8)),I===n.RGBA){let ie=Z?tl:xt.getTransfer(de);K===n.FLOAT&&(me=n.RGBA32F),K===n.HALF_FLOAT&&(me=n.RGBA16F),K===n.UNSIGNED_BYTE&&(me=ie===Mt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(me=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(me=n.RGB5_A1)}return me!==n.R16F&&me!==n.R32F&&me!==n.RG16F&&me!==n.RG32F&&me!==n.RGBA16F&&me!==n.RGBA32F||e.get("EXT_color_buffer_float"),me}function b(P,I,K){return y(P,K)===!0||P.isFramebufferTexture&&P.minFilter!==jt&&P.minFilter!==On?Math.log2(Math.max(I.width,I.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?I.mipmaps.length:1}function _(P){return P===jt||P===Su||P===Ec?n.NEAREST:n.LINEAR}function M(P){let I=P.target;I.removeEventListener("dispose",M),(function(K){let de=i.get(K);if(de.__webglInit===void 0)return;let Z=K.source,me=u.get(Z);if(me){let ie=me[de.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&A(K),Object.keys(me).length===0&&u.delete(Z)}i.remove(K)})(I),I.isVideoTexture&&h.delete(I)}function S(P){let I=P.target;I.removeEventListener("dispose",S),(function(K){let de=K.texture,Z=i.get(K),me=i.get(de);if(me.__webglTexture!==void 0&&(n.deleteTexture(me.__webglTexture),s.memory.textures--),K.depthTexture&&K.depthTexture.dispose(),K.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(Z.__webglFramebuffer[ie]))for(let $=0;$<Z.__webglFramebuffer[ie].length;$++)n.deleteFramebuffer(Z.__webglFramebuffer[ie][$]);else n.deleteFramebuffer(Z.__webglFramebuffer[ie]);Z.__webglDepthbuffer&&n.deleteRenderbuffer(Z.__webglDepthbuffer[ie])}else{if(Array.isArray(Z.__webglFramebuffer))for(let ie=0;ie<Z.__webglFramebuffer.length;ie++)n.deleteFramebuffer(Z.__webglFramebuffer[ie]);else n.deleteFramebuffer(Z.__webglFramebuffer);if(Z.__webglDepthbuffer&&n.deleteRenderbuffer(Z.__webglDepthbuffer),Z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(Z.__webglMultisampledFramebuffer),Z.__webglColorRenderbuffer)for(let ie=0;ie<Z.__webglColorRenderbuffer.length;ie++)Z.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(Z.__webglColorRenderbuffer[ie]);Z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(Z.__webglDepthRenderbuffer)}if(K.isWebGLMultipleRenderTargets)for(let ie=0,$=de.length;ie<$;ie++){let ce=i.get(de[ie]);ce.__webglTexture&&(n.deleteTexture(ce.__webglTexture),s.memory.textures--),i.remove(de[ie])}i.remove(de),i.remove(K)})(I)}function A(P){let I=i.get(P);n.deleteTexture(I.__webglTexture);let K=P.source;delete u.get(K)[I.__cacheKey],s.memory.textures--}let L=0;function C(P,I){let K=i.get(P);if(P.isVideoTexture&&(function(de){let Z=s.render.frame;h.get(de)!==Z&&(h.set(de,Z),de.update())})(P),P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){let de=P.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(de.complete!==!1)return void he(K,P,I);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+I)}let O={[Wa]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[dh]:n.MIRRORED_REPEAT},T={[jt]:n.NEAREST,[Su]:n.NEAREST_MIPMAP_NEAREST,[Ec]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[Um]:n.LINEAR_MIPMAP_NEAREST,[Er]:n.LINEAR_MIPMAP_LINEAR},k={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function D(P,I,K){if(K?(n.texParameteri(P,n.TEXTURE_WRAP_S,O[I.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,O[I.wrapT]),P!==n.TEXTURE_3D&&P!==n.TEXTURE_2D_ARRAY||n.texParameteri(P,n.TEXTURE_WRAP_R,O[I.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,T[I.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,T[I.minFilter])):(n.texParameteri(P,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(P,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),P!==n.TEXTURE_3D&&P!==n.TEXTURE_2D_ARRAY||n.texParameteri(P,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),I.wrapS===Ji&&I.wrapT===Ji||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(P,n.TEXTURE_MAG_FILTER,_(I.magFilter)),n.texParameteri(P,n.TEXTURE_MIN_FILTER,_(I.minFilter)),I.minFilter!==jt&&I.minFilter!==On&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),I.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,k[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let de=e.get("EXT_texture_filter_anisotropic");if(I.magFilter===jt||I.minFilter!==Ec&&I.minFilter!==Er||I.type===Qn&&e.has("OES_texture_float_linear")===!1||o===!1&&I.type===Di&&e.has("OES_texture_half_float_linear")===!1)return;(I.anisotropy>1||i.get(I).__currentAnisotropy)&&(n.texParameterf(P,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy)}}function q(P,I){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,I.addEventListener("dispose",M));let de=I.source,Z=u.get(de);Z===void 0&&(Z={},u.set(de,Z));let me=(function(ie){let $=[];return $.push(ie.wrapS),$.push(ie.wrapT),$.push(ie.wrapR||0),$.push(ie.magFilter),$.push(ie.minFilter),$.push(ie.anisotropy),$.push(ie.internalFormat),$.push(ie.format),$.push(ie.type),$.push(ie.generateMipmaps),$.push(ie.premultiplyAlpha),$.push(ie.flipY),$.push(ie.unpackAlignment),$.push(ie.colorSpace),$.join()})(I);if(me!==P.__cacheKey){Z[me]===void 0&&(Z[me]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,K=!0),Z[me].usedTimes++;let ie=Z[P.__cacheKey];ie!==void 0&&(Z[P.__cacheKey].usedTimes--,ie.usedTimes===0&&A(I)),P.__cacheKey=me,P.__webglTexture=Z[me].texture}return K}function he(P,I,K){let de=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(de=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(de=n.TEXTURE_3D);let Z=q(P,I),me=I.source;t.bindTexture(de,P.__webglTexture,n.TEXTURE0+K);let ie=i.get(me);if(me.version!==ie.__version||Z===!0){t.activeTexture(n.TEXTURE0+K);let $=xt.getPrimaries(xt.workingColorSpace),ce=I.colorSpace===Fn?null:xt.getPrimaries(I.colorSpace),ve=I.colorSpace===Fn||$===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let N=(function(Ce){return!o&&(Ce.wrapS!==Ji||Ce.wrapT!==Ji||Ce.minFilter!==jt&&Ce.minFilter!==On)})(I)&&m(I.image)===!1,w=v(I.image,N,!1,r.maxTextureSize);w=_e(I,w);let Y=m(w)||o,H=a.convert(I.format,I.colorSpace),F,re=a.convert(I.type),ue=g(I.internalFormat,H,re,I.colorSpace,I.isVideoTexture);D(de,I,Y);let xe=I.mipmaps,le=o&&I.isVideoTexture!==!0&&ue!==dp,Ie=ie.__version===void 0||Z===!0,Me=b(I,w,Y);if(I.isDepthTexture)ue=n.DEPTH_COMPONENT,o?ue=I.type===Qn?n.DEPTH_COMPONENT32F:I.type===Pi?n.DEPTH_COMPONENT24:I.type===Kr?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT16:I.type===Qn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),I.format===Jr&&ue===n.DEPTH_COMPONENT&&I.type!==Qa&&I.type!==Pi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),I.type=Pi,re=a.convert(I.type)),I.format===Xa&&ue===n.DEPTH_COMPONENT&&(ue=n.DEPTH_STENCIL,I.type!==Kr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),I.type=Kr,re=a.convert(I.type))),Ie&&(le?t.texStorage2D(n.TEXTURE_2D,1,ue,w.width,w.height):t.texImage2D(n.TEXTURE_2D,0,ue,w.width,w.height,0,H,re,null));else if(I.isDataTexture)if(xe.length>0&&Y){le&&Ie&&t.texStorage2D(n.TEXTURE_2D,Me,ue,xe[0].width,xe[0].height);for(let Ce=0,Ne=xe.length;Ce<Ne;Ce++)F=xe[Ce],le?t.texSubImage2D(n.TEXTURE_2D,Ce,0,0,F.width,F.height,H,re,F.data):t.texImage2D(n.TEXTURE_2D,Ce,ue,F.width,F.height,0,H,re,F.data);I.generateMipmaps=!1}else le?(Ie&&t.texStorage2D(n.TEXTURE_2D,Me,ue,w.width,w.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,H,re,w.data)):t.texImage2D(n.TEXTURE_2D,0,ue,w.width,w.height,0,H,re,w.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){le&&Ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,ue,xe[0].width,xe[0].height,w.depth);for(let Ce=0,Ne=xe.length;Ce<Ne;Ce++)F=xe[Ce],I.format!==$n?H!==null?le?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ce,0,0,0,F.width,F.height,w.depth,H,F.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ce,ue,F.width,F.height,w.depth,0,F.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ce,0,0,0,F.width,F.height,w.depth,H,re,F.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ce,ue,F.width,F.height,w.depth,0,H,re,F.data)}else{le&&Ie&&t.texStorage2D(n.TEXTURE_2D,Me,ue,xe[0].width,xe[0].height);for(let Ce=0,Ne=xe.length;Ce<Ne;Ce++)F=xe[Ce],I.format!==$n?H!==null?le?t.compressedTexSubImage2D(n.TEXTURE_2D,Ce,0,0,F.width,F.height,H,F.data):t.compressedTexImage2D(n.TEXTURE_2D,Ce,ue,F.width,F.height,0,F.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?t.texSubImage2D(n.TEXTURE_2D,Ce,0,0,F.width,F.height,H,re,F.data):t.texImage2D(n.TEXTURE_2D,Ce,ue,F.width,F.height,0,H,re,F.data)}else if(I.isDataArrayTexture)le?(Ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,ue,w.width,w.height,w.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,w.width,w.height,w.depth,H,re,w.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,ue,w.width,w.height,w.depth,0,H,re,w.data);else if(I.isData3DTexture)le?(Ie&&t.texStorage3D(n.TEXTURE_3D,Me,ue,w.width,w.height,w.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,w.width,w.height,w.depth,H,re,w.data)):t.texImage3D(n.TEXTURE_3D,0,ue,w.width,w.height,w.depth,0,H,re,w.data);else if(I.isFramebufferTexture){if(Ie)if(le)t.texStorage2D(n.TEXTURE_2D,Me,ue,w.width,w.height);else{let Ce=w.width,Ne=w.height;for(let Ze=0;Ze<Me;Ze++)t.texImage2D(n.TEXTURE_2D,Ze,ue,Ce,Ne,0,H,re,null),Ce>>=1,Ne>>=1}}else if(xe.length>0&&Y){le&&Ie&&t.texStorage2D(n.TEXTURE_2D,Me,ue,xe[0].width,xe[0].height);for(let Ce=0,Ne=xe.length;Ce<Ne;Ce++)F=xe[Ce],le?t.texSubImage2D(n.TEXTURE_2D,Ce,0,0,H,re,F):t.texImage2D(n.TEXTURE_2D,Ce,ue,H,re,F);I.generateMipmaps=!1}else le?(Ie&&t.texStorage2D(n.TEXTURE_2D,Me,ue,w.width,w.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,H,re,w)):t.texImage2D(n.TEXTURE_2D,0,ue,H,re,w);y(I,Y)&&x(de),ie.__version=me.version,I.onUpdate&&I.onUpdate(I)}P.__version=I.version}function Q(P,I,K,de,Z,me){let ie=a.convert(K.format,K.colorSpace),$=a.convert(K.type),ce=g(K.internalFormat,ie,$,K.colorSpace);if(!i.get(I).__hasExternalTextures){let ve=Math.max(1,I.width>>me),N=Math.max(1,I.height>>me);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,me,ce,ve,N,I.depth,0,ie,$,null):t.texImage2D(Z,me,ce,ve,N,0,ie,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ne(I)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,Z,i.get(K).__webglTexture,0,V(I)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,de,Z,i.get(K).__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(P,I,K){if(n.bindRenderbuffer(n.RENDERBUFFER,P),I.depthBuffer&&!I.stencilBuffer){let de=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(K||ne(I)){let Z=I.depthTexture;Z&&Z.isDepthTexture&&(Z.type===Qn?de=n.DEPTH_COMPONENT32F:Z.type===Pi&&(de=n.DEPTH_COMPONENT24));let me=V(I);ne(I)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,de,I.width,I.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,me,de,I.width,I.height)}else n.renderbufferStorage(n.RENDERBUFFER,de,I.width,I.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,P)}else if(I.depthBuffer&&I.stencilBuffer){let de=V(I);K&&ne(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,n.DEPTH24_STENCIL8,I.width,I.height):ne(I)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,n.DEPTH24_STENCIL8,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,P)}else{let de=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let Z=0;Z<de.length;Z++){let me=de[Z],ie=a.convert(me.format,me.colorSpace),$=a.convert(me.type),ce=g(me.internalFormat,ie,$,me.colorSpace),ve=V(I);K&&ne(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,ce,I.width,I.height):ne(I)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,ce,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,ce,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function te(P){let I=i.get(P),K=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!I.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");(function(de,Z){if(Z&&Z.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,de),!Z.depthTexture||!Z.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(Z.depthTexture).__webglTexture&&Z.depthTexture.image.width===Z.width&&Z.depthTexture.image.height===Z.height||(Z.depthTexture.image.width=Z.width,Z.depthTexture.image.height=Z.height,Z.depthTexture.needsUpdate=!0),C(Z.depthTexture,0);let me=i.get(Z.depthTexture).__webglTexture,ie=V(Z);if(Z.depthTexture.format===Jr)ne(Z)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0);else{if(Z.depthTexture.format!==Xa)throw new Error("Unknown depthTexture format");ne(Z)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0)}})(I.__webglFramebuffer,P)}else if(K){I.__webglDepthbuffer=[];for(let de=0;de<6;de++)t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[de]),I.__webglDepthbuffer[de]=n.createRenderbuffer(),ee(I.__webglDepthbuffer[de],P,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer=n.createRenderbuffer(),ee(I.__webglDepthbuffer,P,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function V(P){return Math.min(r.maxSamples,P.samples)}function ne(P){let I=i.get(P);return o&&P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function _e(P,I){let K=P.colorSpace,de=P.format,Z=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===fh||K!==$i&&K!==Fn&&(xt.getTransfer(K)===Mt?o===!1?e.has("EXT_sRGB")===!0&&de===$n?(P.format=fh,P.minFilter=On,P.generateMipmaps=!1):I=ol.sRGBToLinear(I):de===$n&&Z===Zr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),I}this.allocateTextureUnit=function(){let P=L;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),L+=1,P},this.resetTextureUnits=function(){L=0},this.setTexture2D=C,this.setTexture2DArray=function(P,I){let K=i.get(P);P.version>0&&K.__version!==P.version?he(K,P,I):t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+I)},this.setTexture3D=function(P,I){let K=i.get(P);P.version>0&&K.__version!==P.version?he(K,P,I):t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+I)},this.setTextureCube=function(P,I){let K=i.get(P);P.version>0&&K.__version!==P.version?(function(de,Z,me){if(Z.image.length!==6)return;let ie=q(de,Z),$=Z.source;t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture,n.TEXTURE0+me);let ce=i.get($);if($.version!==ce.__version||ie===!0){t.activeTexture(n.TEXTURE0+me);let ve=xt.getPrimaries(xt.workingColorSpace),N=Z.colorSpace===Fn?null:xt.getPrimaries(Z.colorSpace),w=Z.colorSpace===Fn||ve===N?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,Z.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,Z.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,w);let Y=Z.isCompressedTexture||Z.image[0].isCompressedTexture,H=Z.image[0]&&Z.image[0].isDataTexture,F=[];for(let De=0;De<6;De++)F[De]=Y||H?H?Z.image[De].image:Z.image[De]:v(Z.image[De],!1,!0,r.maxCubemapSize),F[De]=_e(Z,F[De]);let re=F[0],ue=m(re)||o,xe=a.convert(Z.format,Z.colorSpace),le=a.convert(Z.type),Ie=g(Z.internalFormat,xe,le,Z.colorSpace),Me=o&&Z.isVideoTexture!==!0,Ce=ce.__version===void 0||ie===!0,Ne,Ze=b(Z,re,ue);if(D(n.TEXTURE_CUBE_MAP,Z,ue),Y){Me&&Ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,Ie,re.width,re.height);for(let De=0;De<6;De++){Ne=F[De].mipmaps;for(let j=0;j<Ne.length;j++){let se=Ne[j];Z.format!==$n?xe!==null?Me?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,j,0,0,se.width,se.height,xe,se.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,j,Ie,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,j,0,0,se.width,se.height,xe,le,se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,j,Ie,se.width,se.height,0,xe,le,se.data)}}}else{Ne=Z.mipmaps,Me&&Ce&&(Ne.length>0&&Ze++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,Ie,F[0].width,F[0].height));for(let De=0;De<6;De++)if(H){Me?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,F[De].width,F[De].height,xe,le,F[De].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ie,F[De].width,F[De].height,0,xe,le,F[De].data);for(let j=0;j<Ne.length;j++){let se=Ne[j].image[De].image;Me?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,j+1,0,0,se.width,se.height,xe,le,se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,j+1,Ie,se.width,se.height,0,xe,le,se.data)}}else{Me?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,xe,le,F[De]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ie,xe,le,F[De]);for(let j=0;j<Ne.length;j++){let se=Ne[j];Me?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,j+1,0,0,xe,le,se.image[De]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,j+1,Ie,xe,le,se.image[De])}}}y(Z,ue)&&x(n.TEXTURE_CUBE_MAP),ce.__version=$.version,Z.onUpdate&&Z.onUpdate(Z)}de.__version=Z.version})(K,P,I):t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+I)},this.rebindTextures=function(P,I,K){let de=i.get(P);I!==void 0&&Q(de.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&te(P)},this.setupRenderTarget=function(P){let I=P.texture,K=i.get(P),de=i.get(I);P.addEventListener("dispose",S),P.isWebGLMultipleRenderTargets!==!0&&(de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture()),de.__version=I.version,s.memory.textures++);let Z=P.isWebGLCubeRenderTarget===!0,me=P.isWebGLMultipleRenderTargets===!0,ie=m(P)||o;if(Z){K.__webglFramebuffer=[];for(let $=0;$<6;$++)if(o&&I.mipmaps&&I.mipmaps.length>0){K.__webglFramebuffer[$]=[];for(let ce=0;ce<I.mipmaps.length;ce++)K.__webglFramebuffer[$][ce]=n.createFramebuffer()}else K.__webglFramebuffer[$]=n.createFramebuffer()}else{if(o&&I.mipmaps&&I.mipmaps.length>0){K.__webglFramebuffer=[];for(let $=0;$<I.mipmaps.length;$++)K.__webglFramebuffer[$]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(me)if(r.drawBuffers){let $=P.texture;for(let ce=0,ve=$.length;ce<ve;ce++){let N=i.get($[ce]);N.__webglTexture===void 0&&(N.__webglTexture=n.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&P.samples>0&&ne(P)===!1){let $=me?I:[I];K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ce=0;ce<$.length;ce++){let ve=$[ce];K.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ce]);let N=a.convert(ve.format,ve.colorSpace),w=a.convert(ve.type),Y=g(ve.internalFormat,N,w,ve.colorSpace,P.isXRRenderTarget===!0),H=V(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,H,Y,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,K.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(K.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),D(n.TEXTURE_CUBE_MAP,I,ie);for(let $=0;$<6;$++)if(o&&I.mipmaps&&I.mipmaps.length>0)for(let ce=0;ce<I.mipmaps.length;ce++)Q(K.__webglFramebuffer[$][ce],P,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce);else Q(K.__webglFramebuffer[$],P,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);y(I,ie)&&x(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){let $=P.texture;for(let ce=0,ve=$.length;ce<ve;ce++){let N=$[ce],w=i.get(N);t.bindTexture(n.TEXTURE_2D,w.__webglTexture),D(n.TEXTURE_2D,N,ie),Q(K.__webglFramebuffer,P,N,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,0),y(N,ie)&&x(n.TEXTURE_2D)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(o?$=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture($,de.__webglTexture),D($,I,ie),o&&I.mipmaps&&I.mipmaps.length>0)for(let ce=0;ce<I.mipmaps.length;ce++)Q(K.__webglFramebuffer[ce],P,I,n.COLOR_ATTACHMENT0,$,ce);else Q(K.__webglFramebuffer,P,I,n.COLOR_ATTACHMENT0,$,0);y(I,ie)&&x($),t.unbindTexture()}P.depthBuffer&&te(P)},this.updateRenderTargetMipmap=function(P){let I=m(P)||o,K=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let de=0,Z=K.length;de<Z;de++){let me=K[de];if(y(me,I)){let ie=P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,$=i.get(me).__webglTexture;t.bindTexture(ie,$),x(ie),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(P){if(o&&P.samples>0&&ne(P)===!1){let I=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],K=P.width,de=P.height,Z=n.COLOR_BUFFER_BIT,me=[],ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=i.get(P),ce=P.isWebGLMultipleRenderTargets===!0;if(ce)for(let ve=0;ve<I.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let ve=0;ve<I.length;ve++){me.push(n.COLOR_ATTACHMENT0+ve),P.depthBuffer&&me.push(ie);let N=$.__ignoreDepthValues!==void 0&&$.__ignoreDepthValues;if(N===!1&&(P.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),ce&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,$.__webglColorRenderbuffer[ve]),N===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[ie]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[ie])),ce){let w=i.get(I[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,w,0)}n.blitFramebuffer(0,0,K,de,0,0,K,de,Z,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,me)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let ve=0;ve<I.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,$.__webglColorRenderbuffer[ve]);let N=i.get(I[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=ne}function w1(n,e,t){let i=t.isWebGL2;return{convert:function(r,a=""){let s,o=xt.getTransfer(a);if(r===Zr)return n.UNSIGNED_BYTE;if(r===op)return n.UNSIGNED_SHORT_4_4_4_4;if(r===lp)return n.UNSIGNED_SHORT_5_5_5_1;if(r===1010)return n.BYTE;if(r===1011)return n.SHORT;if(r===Qa)return n.UNSIGNED_SHORT;if(r===sp)return n.INT;if(r===Pi)return n.UNSIGNED_INT;if(r===Qn)return n.FLOAT;if(r===Di)return i?n.HALF_FLOAT:(s=e.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(r===1021)return n.ALPHA;if(r===$n)return n.RGBA;if(r===1024)return n.LUMINANCE;if(r===1025)return n.LUMINANCE_ALPHA;if(r===Jr)return n.DEPTH_COMPONENT;if(r===Xa)return n.DEPTH_STENCIL;if(r===fh)return s=e.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(r===1028)return n.RED;if(r===cp)return n.RED_INTEGER;if(r===1030)return n.RG;if(r===hp)return n.RG_INTEGER;if(r===up)return n.RGBA_INTEGER;if(r===Tc||r===Ac||r===Rc||r===Cc)if(o===Mt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(r===Tc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ac)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(r===Tc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ac)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Rc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Cc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(r===Eu||r===Tu||r===Au||r===Ru){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(r===Eu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Tu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Au)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ru)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(r===dp)return s=e.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Cu||r===Pu){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(r===Cu)return o===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===Pu)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(r===Lu||r===Iu||r===Du||r===Nu||r===Uu||r===ku||r===Ou||r===zu||r===Fu||r===Bu||r===Hu||r===Gu||r===Vu||r===Wu){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(r===Lu)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Iu)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Du)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Nu)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Uu)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ku)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ou)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===zu)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Fu)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Bu)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Hu)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Gu)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Vu)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Wu)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(r===Pc||r===Xu||r===ju){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(r===Pc)return o===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Xu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ju)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(r===36283||r===qu||r===Yu||r===Zu){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(r===Pc)return s.COMPRESSED_RED_RGTC1_EXT;if(r===qu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Yu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Zu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return r===Kr?i?n.UNSIGNED_INT_24_8:(s=e.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}}}var Ah=class extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Et=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},S1={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),y=this._getHandJoint(c,v);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(S1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Rh=class extends Tr{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,v=t.getContextAttributes(),m=null,y=null,x=[],g=[],b=new Te,_=null,M=new zn;M.layers.enable(1),M.viewport=new mt;let S=new zn;S.layers.enable(2),S.viewport=new mt;let A=[M,S],L=new Ah;L.layers.enable(1),L.layers.enable(2);let C=null,O=null;function T(V){let ne=g.indexOf(V.inputSource);if(ne===-1)return;let _e=x[ne];_e!==void 0&&(_e.update(V.inputSource,V.frame,c||s),_e.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){r.removeEventListener("select",T),r.removeEventListener("selectstart",T),r.removeEventListener("selectend",T),r.removeEventListener("squeeze",T),r.removeEventListener("squeezestart",T),r.removeEventListener("squeezeend",T),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",D);for(let V=0;V<x.length;V++){let ne=g[V];ne!==null&&(g[V]=null,x[V].disconnect(ne))}C=null,O=null,e.setRenderTarget(m),p=null,u=null,d=null,r=null,y=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}function D(V){for(let ne=0;ne<V.removed.length;ne++){let _e=V.removed[ne],P=g.indexOf(_e);P>=0&&(g[P]=null,x[P].disconnect(_e))}for(let ne=0;ne<V.added.length;ne++){let _e=V.added[ne],P=g.indexOf(_e);if(P===-1){for(let K=0;K<x.length;K++){if(K>=g.length){g.push(_e),P=K;break}if(g[K]===null){g[K]=_e,P=K;break}}if(P===-1)break}let I=x[P];I&&I.connect(_e)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ne=x[V];return ne===void 0&&(ne=new Es,x[V]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(V){let ne=x[V];return ne===void 0&&(ne=new Es,x[V]=ne),ne.getGripSpace()},this.getHand=function(V){let ne=x[V];return ne===void 0&&(ne=new Es,x[V]=ne),ne.getHandSpace()},this.setFramebufferScaleFactor=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",T),r.addEventListener("selectstart",T),r.addEventListener("selectend",T),r.addEventListener("squeeze",T),r.addEventListener("squeezestart",T),r.addEventListener("squeezeend",T),r.addEventListener("end",k),r.addEventListener("inputsourceschange",D),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ne={antialias:r.renderState.layers!==void 0||v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new on(p.framebufferWidth,p.framebufferHeight,{format:$n,type:Zr,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let ne=null,_e=null,P=null;v.depth&&(P=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=v.stencil?Xa:Jr,_e=v.stencil?Kr:Pi);let I={colorFormat:t.RGBA8,depthFormat:P,scaleFactor:a};d=new XRWebGLBinding(r,t),u=d.createProjectionLayer(I),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new on(u.textureWidth,u.textureHeight,{format:$n,type:Zr,depthTexture:new Za(u.textureWidth,u.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0}),e.properties.get(y).__ignoreDepthValues=u.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),te.setContext(r),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};let q=new U,he=new U;function Q(V,ne){ne===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ne.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;L.near=S.near=M.near=V.near,L.far=S.far=M.far=V.far,C===L.near&&O===L.far||(r.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,O=L.far);let ne=V.parent,_e=L.cameras;Q(L,ne);for(let P=0;P<_e.length;P++)Q(_e[P],ne);_e.length===2?(function(P,I,K){q.setFromMatrixPosition(I.matrixWorld),he.setFromMatrixPosition(K.matrixWorld);let de=q.distanceTo(he),Z=I.projectionMatrix.elements,me=K.projectionMatrix.elements,ie=Z[14]/(Z[10]-1),$=Z[14]/(Z[10]+1),ce=(Z[9]+1)/Z[5],ve=(Z[9]-1)/Z[5],N=(Z[8]-1)/Z[0],w=(me[8]+1)/me[0],Y=ie*N,H=ie*w,F=de/(-N+w),re=F*-N;I.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(re),P.translateZ(F),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert();let ue=ie+F,xe=$+F,le=Y-re,Ie=H+(de-re),Me=ce*$/xe*ue,Ce=ve*$/xe*ue;P.projectionMatrix.makePerspective(le,Ie,Me,Ce,ue,xe),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()})(L,M,S):L.projectionMatrix.copy(M.projectionMatrix),(function(P,I,K){K===null?P.matrix.copy(I.matrixWorld):(P.matrix.copy(K.matrixWorld),P.matrix.invert(),P.matrix.multiply(I.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(I.projectionMatrix),P.projectionMatrixInverse.copy(I.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=2*Ps*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)})(V,L,ne)},this.getCamera=function(){return L},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)};let ee=null,te=new Mp;te.setAnimationLoop((function(V,ne){if(h=ne.getViewerPose(c||s),f=ne,h!==null){let _e=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let P=!1;_e.length!==L.cameras.length&&(L.cameras.length=0,P=!0);for(let I=0;I<_e.length;I++){let K=_e[I],de=null;if(p!==null)de=p.getViewport(K);else{let me=d.getViewSubImage(u,K);de=me.viewport,I===0&&(e.setRenderTargetTextures(y,me.colorTexture,u.ignoreDepthValues?void 0:me.depthStencilTexture),e.setRenderTarget(y))}let Z=A[I];Z===void 0&&(Z=new zn,Z.layers.enable(I),Z.viewport=new mt,A[I]=Z),Z.matrix.fromArray(K.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(K.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(de.x,de.y,de.width,de.height),I===0&&(L.matrix.copy(Z.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),P===!0&&L.cameras.push(Z)}}for(let _e=0;_e<x.length;_e++){let P=g[_e],I=x[_e];P!==null&&I!==void 0&&I.update(P,ne,c||s)}ee&&ee(V,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),f=null})),this.setAnimationLoop=function(V){ee=V},this.dispose=function(){}}};function E1(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===sn&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===sn&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a).envMap;if(s&&(r.envMap.value=s,r.flipEnvMap.value=s.isCubeTexture&&s.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap){r.lightMap.value=a.lightMap;let o=n._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=a.lightMapIntensity*o,t(a.lightMap,r.lightMapTransform)}a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,bp(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===sn&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function T1(n,e,t,i){let r={},a={},s=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(d,u,p,f){let v=d.value,m=u+"_"+p;if(f[m]===void 0)return f[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let y=f[m];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return f[m]=v,!0}else if(y.equals(v)===!1)return y.copy(v),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=s.indexOf(u.__bindingPointIndex);s.splice(p,1),n.deleteBuffer(r[u.id]),delete r[u.id],delete a[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){let p=r[d.id];p===void 0&&((function(m){let y=m.uniforms,x=0,g=16;for(let _=0,M=y.length;_<M;_++){let S=Array.isArray(y[_])?y[_]:[y[_]];for(let A=0,L=S.length;A<L;A++){let C=S[A],O=Array.isArray(C.value)?C.value:[C.value];for(let T=0,k=O.length;T<k;T++){let D=c(O[T]),q=x%g;q!==0&&g-q<D.boundary&&(x+=g-q),C.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=x,x+=D.storage}}}let b=x%g;b>0&&(x+=g-b),m.__size=x,m.__cache={}})(d),p=(function(m){let y=(function(){for(let _=0;_<o;_++)if(s.indexOf(_)===-1)return s.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=y;let x=n.createBuffer(),g=m.__size,b=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,g,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x})(d),r[d.id]=p,d.addEventListener("dispose",h));let f=u.program;i.updateUBOMapping(d,f);let v=e.render.frame;a[d.id]!==v&&((function(m){let y=r[m.id],x=m.uniforms,g=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,_=x.length;b<_;b++){let M=Array.isArray(x[b])?x[b]:[x[b]];for(let S=0,A=M.length;S<A;S++){let L=M[S];if(l(L,b,S,g)===!0){let C=L.__offset,O=Array.isArray(L.value)?L.value:[L.value],T=0;for(let k=0;k<O.length;k++){let D=O[k],q=c(D);typeof D=="number"||typeof D=="boolean"?(L.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,C+T,L.__data)):D.isMatrix3?(L.__data[0]=D.elements[0],L.__data[1]=D.elements[1],L.__data[2]=D.elements[2],L.__data[3]=0,L.__data[4]=D.elements[3],L.__data[5]=D.elements[4],L.__data[6]=D.elements[5],L.__data[7]=0,L.__data[8]=D.elements[6],L.__data[9]=D.elements[7],L.__data[10]=D.elements[8],L.__data[11]=0):(D.toArray(L.__data,T),T+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(d),a[d.id]=v)},dispose:function(){for(let d in r)n.deleteBuffer(r[d]);s=[],r={},a={}}}}var Ns=class{constructor(e={}){let{canvas:t=km(),context:i=null,depth:r=!0,stencil:a=!0,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,u;this.isWebGLRenderer=!0,u=i!==null?i.getContextAttributes().alpha:s;let p=new Uint32Array(4),f=new Int32Array(4),v=null,m=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yt,this._useLegacyLights=!1,this.toneMapping=wr,this.toneMappingExposure=1;let g=this,b=!1,_=0,M=0,S=null,A=-1,L=null,C=new mt,O=new mt,T=null,k=new He(0),D=0,q=t.width,he=t.height,Q=1,ee=null,te=null,V=new mt(0,0,q,he),ne=new mt(0,0,q,he),_e=!1,P=new Rr,I=!1,K=!1,de=null,Z=new je,me=new Te,ie=new U,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ce(){return S===null?Q:1}let ve,N,w,Y,H,F,re,ue,xe,le,Ie,Me,Ce,Ne,Ze,De,j,se,Ee,be,we,Pe,ke,nt,ae=i;function Pt(E,z){for(let G=0;G<E.length;G++){let X=E[G],W=t.getContext(X,z);if(W!==null)return W}return null}try{let E={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Nn,!1),t.addEventListener("webglcontextrestored",un,!1),t.addEventListener("webglcontextcreationerror",wn,!1),ae===null){let z=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&z.shift(),ae=Pt(z,E),ae===null)throw Pt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ae instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ae.getShaderPrecisionFormat===void 0&&(ae.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}function tn(){ve=new og(ae),N=new ig(ae,ve,e),ve.init(N),Pe=new w1(ae,ve,N),w=new b1(ae,ve,N),Y=new hg(ae),H=new d1,F=new M1(ae,ve,w,H,N,Pe,Y),re=new ag(g),ue=new sg(g),xe=new Qm(ae,N),ke=new tg(ae,ve,xe,N),le=new lg(ae,xe,Y,ke),Ie=new fg(ae,le,xe,Y),Ee=new pg(ae,N,F),De=new rg(H),Me=new u1(g,re,ue,ve,N,ke,De),Ce=new E1(g,H),Ne=new f1,Ze=new y1(ve,N),se=new eg(g,re,ue,w,Ie,u,l),j=new _1(g,Ie,N),nt=new T1(ae,Y,N,w),be=new ng(ae,ve,Y,N),we=new cg(ae,ve,Y,N),Y.programs=Me.programs,g.capabilities=N,g.extensions=ve,g.properties=H,g.renderLists=Ne,g.shadowMap=j,g.state=w,g.info=Y}tn();let wt=new Rh(g,ae);function Nn(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function un(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let E=Y.autoReset,z=j.enabled,G=j.autoUpdate,X=j.needsUpdate,W=j.type;tn(),Y.autoReset=E,j.enabled=z,j.autoUpdate=G,j.needsUpdate=X,j.type=W}function wn(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Sn(E){let z=E.target;z.removeEventListener("dispose",Sn),(function(G){(function(X){let W=H.get(X).programs;W!==void 0&&(W.forEach((function(oe){Me.releaseProgram(oe)})),X.isShaderMaterial&&Me.releaseShaderCache(X))})(G),H.remove(G)})(z)}function ga(E,z,G){E.transparent===!0&&E.side===2&&E.forceSinglePass===!1?(E.side=sn,E.needsUpdate=!0,B(E,z,G),E.side=Ii,E.needsUpdate=!0,B(E,z,G),E.side=2):B(E,z,G)}this.xr=wt,this.getContext=function(){return ae},this.getContextAttributes=function(){return ae.getContextAttributes()},this.forceContextLoss=function(){let E=ve.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ve.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(E){E!==void 0&&(Q=E,this.setSize(q,he,!1))},this.getSize=function(E){return E.set(q,he)},this.setSize=function(E,z,G=!0){wt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(q=E,he=z,t.width=Math.floor(E*Q),t.height=Math.floor(z*Q),G===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z))},this.getDrawingBufferSize=function(E){return E.set(q*Q,he*Q).floor()},this.setDrawingBufferSize=function(E,z,G){q=E,he=z,Q=G,t.width=Math.floor(E*G),t.height=Math.floor(z*G),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(V)},this.setViewport=function(E,z,G,X){E.isVector4?V.set(E.x,E.y,E.z,E.w):V.set(E,z,G,X),w.viewport(C.copy(V).multiplyScalar(Q).floor())},this.getScissor=function(E){return E.copy(ne)},this.setScissor=function(E,z,G,X){E.isVector4?ne.set(E.x,E.y,E.z,E.w):ne.set(E,z,G,X),w.scissor(O.copy(ne).multiplyScalar(Q).floor())},this.getScissorTest=function(){return _e},this.setScissorTest=function(E){w.setScissorTest(_e=E)},this.setOpaqueSort=function(E){ee=E},this.setTransparentSort=function(E){te=E},this.getClearColor=function(E){return E.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor.apply(se,arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha.apply(se,arguments)},this.clear=function(E=!0,z=!0,G=!0){let X=0;if(E){let W=!1;if(S!==null){let oe=S.texture.format;W=oe===up||oe===hp||oe===cp}if(W){let oe=S.texture.type,Se=oe===Zr||oe===Pi||oe===Qa||oe===Kr||oe===op||oe===lp,ge=se.getClearColor(),Le=se.getClearAlpha(),Be=ge.r,qe=ge.g,Je=ge.b;Se?(p[0]=Be,p[1]=qe,p[2]=Je,p[3]=Le,ae.clearBufferuiv(ae.COLOR,0,p)):(f[0]=Be,f[1]=qe,f[2]=Je,f[3]=Le,ae.clearBufferiv(ae.COLOR,0,f))}else X|=ae.COLOR_BUFFER_BIT}z&&(X|=ae.DEPTH_BUFFER_BIT),G&&(X|=ae.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Nn,!1),t.removeEventListener("webglcontextrestored",un,!1),t.removeEventListener("webglcontextcreationerror",wn,!1),Ne.dispose(),Ze.dispose(),H.dispose(),re.dispose(),ue.dispose(),Ie.dispose(),ke.dispose(),nt.dispose(),Me.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",ye),wt.removeEventListener("sessionend",Re),de&&(de.dispose(),de=null),Ve.stop()},this.renderBufferDirect=function(E,z,G,X,W,oe){z===null&&(z=$);let Se=W.isMesh&&W.matrixWorld.determinant()<0,ge=(function(Bt,Zn,Tn,lt,ht){Zn.isScene!==!0&&(Zn=$),F.resetTextureUnits();let us=Zn.fog,bc=lt.isMeshStandardMaterial?Zn.environment:null,vm=S===null?g.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:$i,xo=(lt.isMeshStandardMaterial?ue:re).get(lt.envMap||bc),xm=lt.vertexColors===!0&&!!Tn.attributes.color&&Tn.attributes.color.itemSize===4,ym=!!Tn.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),_m=!!Tn.morphAttributes.position,bm=!!Tn.morphAttributes.normal,Mm=!!Tn.morphAttributes.color,yu=wr;lt.toneMapped&&(S!==null&&S.isXRRenderTarget!==!0||(yu=g.toneMapping));let _u=Tn.morphAttributes.position||Tn.morphAttributes.normal||Tn.morphAttributes.color,wm=_u!==void 0?_u.length:0,dt=H.get(lt),Sm=m.state.lights;if(I===!0&&(K===!0||Bt!==L)){let Kn=Bt===L&&lt.id===A;De.setState(lt,Bt,Kn)}let hi=!1;lt.version===dt.__version?dt.needsLights&&dt.lightsStateVersion!==Sm.state.version||dt.outputColorSpace!==vm||ht.isBatchedMesh&&dt.batching===!1?hi=!0:ht.isBatchedMesh||dt.batching!==!0?ht.isInstancedMesh&&dt.instancing===!1?hi=!0:ht.isInstancedMesh||dt.instancing!==!0?ht.isSkinnedMesh&&dt.skinning===!1?hi=!0:ht.isSkinnedMesh||dt.skinning!==!0?ht.isInstancedMesh&&dt.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&dt.instancingColor===!1&&ht.instanceColor!==null||dt.envMap!==xo||lt.fog===!0&&dt.fog!==us?hi=!0:dt.numClippingPlanes===void 0||dt.numClippingPlanes===De.numPlanes&&dt.numIntersection===De.numIntersection?(dt.vertexAlphas!==xm||dt.vertexTangents!==ym||dt.morphTargets!==_m||dt.morphNormals!==bm||dt.morphColors!==Mm||dt.toneMapping!==yu||N.isWebGL2===!0&&dt.morphTargetsCount!==wm)&&(hi=!0):hi=!0:hi=!0:hi=!0:hi=!0:(hi=!0,dt.__version=lt.version);let Br=dt.currentProgram;hi===!0&&(Br=B(lt,Zn,ht));let bu=!1,ds=!1,Mc=!1,nn=Br.getUniforms(),Hr=dt.uniforms;if(w.useProgram(Br.program)&&(bu=!0,ds=!0,Mc=!0),lt.id!==A&&(A=lt.id,ds=!0),bu||L!==Bt){nn.setValue(ae,"projectionMatrix",Bt.projectionMatrix),nn.setValue(ae,"viewMatrix",Bt.matrixWorldInverse);let Kn=nn.map.cameraPosition;Kn!==void 0&&Kn.setValue(ae,ie.setFromMatrixPosition(Bt.matrixWorld)),N.logarithmicDepthBuffer&&nn.setValue(ae,"logDepthBufFC",2/(Math.log(Bt.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&nn.setValue(ae,"isOrthographic",Bt.isOrthographicCamera===!0),L!==Bt&&(L=Bt,ds=!0,Mc=!0)}if(ht.isSkinnedMesh){nn.setOptional(ae,ht,"bindMatrix"),nn.setOptional(ae,ht,"bindMatrixInverse");let Kn=ht.skeleton;Kn&&(N.floatVertexTextures?(Kn.boneTexture===null&&Kn.computeBoneTexture(),nn.setValue(ae,"boneTexture",Kn.boneTexture,F)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ht.isBatchedMesh&&(nn.setOptional(ae,ht,"batchingTexture"),nn.setValue(ae,"batchingTexture",ht._matricesTexture,F));let wc=Tn.morphAttributes;(wc.position!==void 0||wc.normal!==void 0||wc.color!==void 0&&N.isWebGL2===!0)&&Ee.update(ht,Tn,Br),(ds||dt.receiveShadow!==ht.receiveShadow)&&(dt.receiveShadow=ht.receiveShadow,nn.setValue(ae,"receiveShadow",ht.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Hr.envMap.value=xo,Hr.flipEnvMap.value=xo.isCubeTexture&&xo.isRenderTargetTexture===!1?-1:1),ds&&(nn.setValue(ae,"toneMappingExposure",g.toneMappingExposure),dt.needsLights&&(ui=Mc,(Ai=Hr).ambientLightColor.needsUpdate=ui,Ai.lightProbe.needsUpdate=ui,Ai.directionalLights.needsUpdate=ui,Ai.directionalLightShadows.needsUpdate=ui,Ai.pointLights.needsUpdate=ui,Ai.pointLightShadows.needsUpdate=ui,Ai.spotLights.needsUpdate=ui,Ai.spotLightShadows.needsUpdate=ui,Ai.rectAreaLights.needsUpdate=ui,Ai.hemisphereLights.needsUpdate=ui),us&&lt.fog===!0&&Ce.refreshFogUniforms(Hr,us),Ce.refreshMaterialUniforms(Hr,lt,Q,he,de),Ha.upload(ae,fe(dt),Hr,F));var Ai,ui;if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Ha.upload(ae,fe(dt),Hr,F),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&nn.setValue(ae,"center",ht.center),nn.setValue(ae,"modelViewMatrix",ht.modelViewMatrix),nn.setValue(ae,"normalMatrix",ht.normalMatrix),nn.setValue(ae,"modelMatrix",ht.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let Kn=lt.uniformsGroups;for(let Sc=0,Em=Kn.length;Sc<Em;Sc++)if(N.isWebGL2){let Mu=Kn[Sc];nt.update(Mu,Br),nt.bind(Mu,Br)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Br})(E,z,G,X,W);w.setMaterial(X,Se);let Le=G.index,Be=1;if(X.wireframe===!0){if(Le=le.getWireframeAttribute(G),Le===void 0)return;Be=2}let qe=G.drawRange,Je=G.attributes.position,it=qe.start*Be,Ft=(qe.start+qe.count)*Be;oe!==null&&(it=Math.max(it,oe.start*Be),Ft=Math.min(Ft,(oe.start+oe.count)*Be)),Le!==null?(it=Math.max(it,0),Ft=Math.min(Ft,Le.count)):Je!=null&&(it=Math.max(it,0),Ft=Math.min(Ft,Je.count));let En=Ft-it;if(En<0||En===1/0)return;let Vi;ke.setup(W,X,ge,G,Le);let At=be;if(Le!==null&&(Vi=xe.get(Le),At=we,At.setIndex(Vi)),W.isMesh)X.wireframe===!0?(w.setLineWidth(X.wireframeLinewidth*ce()),At.setMode(ae.LINES)):At.setMode(ae.TRIANGLES);else if(W.isLine){let Bt=X.linewidth;Bt===void 0&&(Bt=1),w.setLineWidth(Bt*ce()),W.isLineSegments?At.setMode(ae.LINES):W.isLineLoop?At.setMode(ae.LINE_LOOP):At.setMode(ae.LINE_STRIP)}else W.isPoints?At.setMode(ae.POINTS):W.isSprite&&At.setMode(ae.TRIANGLES);if(W.isBatchedMesh)At.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)At.renderInstances(it,En,W.count);else if(G.isInstancedBufferGeometry){let Bt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Zn=Math.min(G.instanceCount,Bt);At.renderInstances(it,En,Zn)}else At.render(it,En)},this.compile=function(E,z,G=null){G===null&&(G=E),m=Ze.get(G),m.init(),x.push(m),G.traverseVisible((function(W){W.isLight&&W.layers.test(z.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))})),E!==G&&E.traverseVisible((function(W){W.isLight&&W.layers.test(z.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))})),m.setupLights(g._useLegacyLights);let X=new Set;return E.traverse((function(W){let oe=W.material;if(oe)if(Array.isArray(oe))for(let Se=0;Se<oe.length;Se++){let ge=oe[Se];ga(ge,G,W),X.add(ge)}else ga(oe,G,W),X.add(oe)})),x.pop(),m=null,X},this.compileAsync=function(E,z,G=null){let X=this.compile(E,z,G);return new Promise((W=>{function oe(){X.forEach((function(Se){H.get(Se).currentProgram.isReady()&&X.delete(Se)})),X.size!==0?setTimeout(oe,10):W(E)}ve.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)}))};let gr=null;function ye(){Ve.stop()}function Re(){Ve.start()}let Ve=new Mp;function Ke(E,z,G,X){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||P.intersectsSprite(E)){X&&ie.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Z);let oe=Ie.update(E),Se=E.material;Se.visible&&v.push(E,oe,Se,G,ie.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||P.intersectsObject(E))){let oe=Ie.update(E),Se=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ie.copy(E.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),ie.copy(oe.boundingSphere.center)),ie.applyMatrix4(E.matrixWorld).applyMatrix4(Z)),Array.isArray(Se)){let ge=oe.groups;for(let Le=0,Be=ge.length;Le<Be;Le++){let qe=ge[Le],Je=Se[qe.materialIndex];Je&&Je.visible&&v.push(E,oe,Je,G,ie.z,qe)}}else Se.visible&&v.push(E,oe,Se,G,ie.z,null)}}let W=E.children;for(let oe=0,Se=W.length;oe<Se;oe++)Ke(W[oe],z,G,X)}function Qe(E,z,G,X){let W=E.opaque,oe=E.transmissive,Se=E.transparent;m.setupLightsView(G),I===!0&&De.setGlobalState(g.clippingPlanes,G),oe.length>0&&(function(ge,Le,Be,qe){if((Be.isScene===!0?Be.overrideMaterial:null)!==null)return;let it=N.isWebGL2;de===null&&(de=new on(1,1,{generateMipmaps:!0,type:ve.has("EXT_color_buffer_half_float")?Di:Zr,minFilter:Er,samples:it?4:0})),g.getDrawingBufferSize(me),it?de.setSize(me.x,me.y):de.setSize(al(me.x),al(me.y));let Ft=g.getRenderTarget();g.setRenderTarget(de),g.getClearColor(k),D=g.getClearAlpha(),D<1&&g.setClearColor(16777215,.5),g.clear();let En=g.toneMapping;g.toneMapping=wr,R(ge,Be,qe),F.updateMultisampleRenderTarget(de),F.updateRenderTargetMipmap(de);let Vi=!1;for(let At=0,Bt=Le.length;At<Bt;At++){let Zn=Le[At],Tn=Zn.object,lt=Zn.geometry,ht=Zn.material,us=Zn.group;if(ht.side===2&&Tn.layers.test(qe.layers)){let bc=ht.side;ht.side=sn,ht.needsUpdate=!0,J(Tn,Be,qe,lt,ht,us),ht.side=bc,ht.needsUpdate=!0,Vi=!0}}Vi===!0&&(F.updateMultisampleRenderTarget(de),F.updateRenderTargetMipmap(de)),g.setRenderTarget(Ft),g.setClearColor(k,D),g.toneMapping=En})(W,oe,z,G),X&&w.viewport(C.copy(X)),W.length>0&&R(W,z,G),oe.length>0&&R(oe,z,G),Se.length>0&&R(Se,z,G),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function R(E,z,G){let X=z.isScene===!0?z.overrideMaterial:null;for(let W=0,oe=E.length;W<oe;W++){let Se=E[W],ge=Se.object,Le=Se.geometry,Be=X===null?Se.material:X,qe=Se.group;ge.layers.test(G.layers)&&J(ge,z,G,Le,Be,qe)}}function J(E,z,G,X,W,oe){E.onBeforeRender(g,z,G,X,W,oe),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(g,z,G,X,E,oe),W.transparent===!0&&W.side===2&&W.forceSinglePass===!1?(W.side=sn,W.needsUpdate=!0,g.renderBufferDirect(G,z,X,W,E,oe),W.side=Ii,W.needsUpdate=!0,g.renderBufferDirect(G,z,X,W,E,oe),W.side=2):g.renderBufferDirect(G,z,X,W,E,oe),E.onAfterRender(g,z,G,X,W,oe)}function B(E,z,G){z.isScene!==!0&&(z=$);let X=H.get(E),W=m.state.lights,oe=m.state.shadowsArray,Se=W.state.version,ge=Me.getParameters(E,W.state,oe,z,G),Le=Me.getProgramCacheKey(ge),Be=X.programs;X.environment=E.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(E.isMeshStandardMaterial?ue:re).get(E.envMap||X.environment),Be===void 0&&(E.addEventListener("dispose",Sn),Be=new Map,X.programs=Be);let qe=Be.get(Le);if(qe!==void 0){if(X.currentProgram===qe&&X.lightsStateVersion===Se)return pe(E,ge),qe}else ge.uniforms=Me.getUniforms(E),E.onBuild(G,ge,g),E.onBeforeCompile(ge,g),qe=Me.acquireProgram(ge,Le),Be.set(Le,qe),X.uniforms=ge.uniforms;let Je=X.uniforms;return(E.isShaderMaterial||E.isRawShaderMaterial)&&E.clipping!==!0||(Je.clippingPlanes=De.uniform),pe(E,ge),X.needsLights=(function(it){return it.isMeshLambertMaterial||it.isMeshToonMaterial||it.isMeshPhongMaterial||it.isMeshStandardMaterial||it.isShadowMaterial||it.isShaderMaterial&&it.lights===!0})(E),X.lightsStateVersion=Se,X.needsLights&&(Je.ambientLightColor.value=W.state.ambient,Je.lightProbe.value=W.state.probe,Je.directionalLights.value=W.state.directional,Je.directionalLightShadows.value=W.state.directionalShadow,Je.spotLights.value=W.state.spot,Je.spotLightShadows.value=W.state.spotShadow,Je.rectAreaLights.value=W.state.rectArea,Je.ltc_1.value=W.state.rectAreaLTC1,Je.ltc_2.value=W.state.rectAreaLTC2,Je.pointLights.value=W.state.point,Je.pointLightShadows.value=W.state.pointShadow,Je.hemisphereLights.value=W.state.hemi,Je.directionalShadowMap.value=W.state.directionalShadowMap,Je.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Je.spotShadowMap.value=W.state.spotShadowMap,Je.spotLightMatrix.value=W.state.spotLightMatrix,Je.spotLightMap.value=W.state.spotLightMap,Je.pointShadowMap.value=W.state.pointShadowMap,Je.pointShadowMatrix.value=W.state.pointShadowMatrix),X.currentProgram=qe,X.uniformsList=null,qe}function fe(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Ha.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function pe(E,z){let G=H.get(E);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}Ve.setAnimationLoop((function(E){gr&&gr(E)})),typeof self<"u"&&Ve.setContext(self),this.setAnimationLoop=function(E){gr=E,wt.setAnimationLoop(E),E===null?Ve.stop():Ve.start()},wt.addEventListener("sessionstart",ye),wt.addEventListener("sessionend",Re),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(b===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(z),z=wt.getCamera()),E.isScene===!0&&E.onBeforeRender(g,E,z,S),m=Ze.get(E,x.length),m.init(),x.push(m),Z.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),P.setFromProjectionMatrix(Z),K=this.localClippingEnabled,I=De.init(this.clippingPlanes,K),v=Ne.get(E,y.length),v.init(),y.push(v),Ke(E,z,0,g.sortObjects),v.finish(),g.sortObjects===!0&&v.sort(ee,te),this.info.render.frame++,I===!0&&De.beginShadows();let G=m.state.shadowsArray;if(j.render(G,E,z),I===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset(),se.render(v,E),m.setupLights(g._useLegacyLights),z.isArrayCamera){let X=z.cameras;for(let W=0,oe=X.length;W<oe;W++){let Se=X[W];Qe(v,E,Se,Se.viewport)}}else Qe(v,E,z);S!==null&&(F.updateMultisampleRenderTarget(S),F.updateRenderTargetMipmap(S)),E.isScene===!0&&E.onAfterRender(g,E,z),ke.resetDefaultState(),A=-1,L=null,x.pop(),m=x.length>0?x[x.length-1]:null,y.pop(),v=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(E,z,G){H.get(E.texture).__webglTexture=z,H.get(E.depthTexture).__webglTexture=G;let X=H.get(E);X.__hasExternalTextures=!0,X.__hasExternalTextures&&(X.__autoAllocateDepthBuffer=G===void 0,X.__autoAllocateDepthBuffer||ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(E,z){let G=H.get(E);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,G=0){S=E,_=z,M=G;let X=!0,W=null,oe=!1,Se=!1;if(E){let ge=H.get(E);ge.__useDefaultFramebuffer!==void 0?(w.bindFramebuffer(ae.FRAMEBUFFER,null),X=!1):ge.__webglFramebuffer===void 0?F.setupRenderTarget(E):ge.__hasExternalTextures&&F.rebindTextures(E,H.get(E.texture).__webglTexture,H.get(E.depthTexture).__webglTexture);let Le=E.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Se=!0);let Be=H.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(W=Array.isArray(Be[z])?Be[z][G]:Be[z],oe=!0):W=N.isWebGL2&&E.samples>0&&F.useMultisampledRTT(E)===!1?H.get(E).__webglMultisampledFramebuffer:Array.isArray(Be)?Be[G]:Be,C.copy(E.viewport),O.copy(E.scissor),T=E.scissorTest}else C.copy(V).multiplyScalar(Q).floor(),O.copy(ne).multiplyScalar(Q).floor(),T=_e;if(w.bindFramebuffer(ae.FRAMEBUFFER,W)&&N.drawBuffers&&X&&w.drawBuffers(E,W),w.viewport(C),w.scissor(O),w.setScissorTest(T),oe){let ge=H.get(E.texture);ae.framebufferTexture2D(ae.FRAMEBUFFER,ae.COLOR_ATTACHMENT0,ae.TEXTURE_CUBE_MAP_POSITIVE_X+z,ge.__webglTexture,G)}else if(Se){let ge=H.get(E.texture),Le=z||0;ae.framebufferTextureLayer(ae.FRAMEBUFFER,ae.COLOR_ATTACHMENT0,ge.__webglTexture,G||0,Le)}A=-1},this.readRenderTargetPixels=function(E,z,G,X,W,oe,Se){if(!E||!E.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=H.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(ge=ge[Se]),ge){w.bindFramebuffer(ae.FRAMEBUFFER,ge);try{let Le=E.texture,Be=Le.format,qe=Le.type;if(Be!==$n&&Pe.convert(Be)!==ae.getParameter(ae.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Je=qe===Di&&(ve.has("EXT_color_buffer_half_float")||N.isWebGL2&&ve.has("EXT_color_buffer_float"));if(!(qe===Zr||Pe.convert(qe)===ae.getParameter(ae.IMPLEMENTATION_COLOR_READ_TYPE)||qe===Qn&&(N.isWebGL2||ve.has("OES_texture_float")||ve.has("WEBGL_color_buffer_float"))||Je))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");z>=0&&z<=E.width-X&&G>=0&&G<=E.height-W&&ae.readPixels(z,G,X,W,Pe.convert(Be),Pe.convert(qe),oe)}finally{let Le=S!==null?H.get(S).__webglFramebuffer:null;w.bindFramebuffer(ae.FRAMEBUFFER,Le)}}},this.copyFramebufferToTexture=function(E,z,G=0){let X=Math.pow(2,-G),W=Math.floor(z.image.width*X),oe=Math.floor(z.image.height*X);F.setTexture2D(z,0),ae.copyTexSubImage2D(ae.TEXTURE_2D,G,0,0,E.x,E.y,W,oe),w.unbindTexture()},this.copyTextureToTexture=function(E,z,G,X=0){let W=z.image.width,oe=z.image.height,Se=Pe.convert(G.format),ge=Pe.convert(G.type);F.setTexture2D(G,0),ae.pixelStorei(ae.UNPACK_FLIP_Y_WEBGL,G.flipY),ae.pixelStorei(ae.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ae.pixelStorei(ae.UNPACK_ALIGNMENT,G.unpackAlignment),z.isDataTexture?ae.texSubImage2D(ae.TEXTURE_2D,X,E.x,E.y,W,oe,Se,ge,z.image.data):z.isCompressedTexture?ae.compressedTexSubImage2D(ae.TEXTURE_2D,X,E.x,E.y,z.mipmaps[0].width,z.mipmaps[0].height,Se,z.mipmaps[0].data):ae.texSubImage2D(ae.TEXTURE_2D,X,E.x,E.y,Se,ge,z.image),X===0&&G.generateMipmaps&&ae.generateMipmap(ae.TEXTURE_2D),w.unbindTexture()},this.copyTextureToTexture3D=function(E,z,G,X,W=0){if(g.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let oe=E.max.x-E.min.x+1,Se=E.max.y-E.min.y+1,ge=E.max.z-E.min.z+1,Le=Pe.convert(X.format),Be=Pe.convert(X.type),qe;if(X.isData3DTexture)F.setTexture3D(X,0),qe=ae.TEXTURE_3D;else{if(!X.isDataArrayTexture&&!X.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");F.setTexture2DArray(X,0),qe=ae.TEXTURE_2D_ARRAY}ae.pixelStorei(ae.UNPACK_FLIP_Y_WEBGL,X.flipY),ae.pixelStorei(ae.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),ae.pixelStorei(ae.UNPACK_ALIGNMENT,X.unpackAlignment);let Je=ae.getParameter(ae.UNPACK_ROW_LENGTH),it=ae.getParameter(ae.UNPACK_IMAGE_HEIGHT),Ft=ae.getParameter(ae.UNPACK_SKIP_PIXELS),En=ae.getParameter(ae.UNPACK_SKIP_ROWS),Vi=ae.getParameter(ae.UNPACK_SKIP_IMAGES),At=G.isCompressedTexture?G.mipmaps[W]:G.image;ae.pixelStorei(ae.UNPACK_ROW_LENGTH,At.width),ae.pixelStorei(ae.UNPACK_IMAGE_HEIGHT,At.height),ae.pixelStorei(ae.UNPACK_SKIP_PIXELS,E.min.x),ae.pixelStorei(ae.UNPACK_SKIP_ROWS,E.min.y),ae.pixelStorei(ae.UNPACK_SKIP_IMAGES,E.min.z),G.isDataTexture||G.isData3DTexture?ae.texSubImage3D(qe,W,z.x,z.y,z.z,oe,Se,ge,Le,Be,At.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ae.compressedTexSubImage3D(qe,W,z.x,z.y,z.z,oe,Se,ge,Le,At.data)):ae.texSubImage3D(qe,W,z.x,z.y,z.z,oe,Se,ge,Le,Be,At),ae.pixelStorei(ae.UNPACK_ROW_LENGTH,Je),ae.pixelStorei(ae.UNPACK_IMAGE_HEIGHT,it),ae.pixelStorei(ae.UNPACK_SKIP_PIXELS,Ft),ae.pixelStorei(ae.UNPACK_SKIP_ROWS,En),ae.pixelStorei(ae.UNPACK_SKIP_IMAGES,Vi),W===0&&X.generateMipmaps&&ae.generateMipmap(qe),w.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?F.setTextureCube(E,0):E.isData3DTexture?F.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?F.setTexture2DArray(E,0):F.setTexture2D(E,0),w.unbindTexture()},this.resetState=function(){_=0,M=0,S=null,w.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ja}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===h0?"display-p3":"srgb",t.unpackColorSpace=xt.workingColorSpace===Pl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===yt?$r:pp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===$r?yt:$i}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ch=class extends Ns{};Ch.prototype.isWebGL1Renderer=!0;var pl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yi=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ph=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ph,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new U,fl=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ci(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),r=vt(r,this.array),a=vt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Us=class extends er{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Da,xs=new U,Na=new U,Ua=new U,ka=new Te,ys=new Te,Rp=new je,Ho=new U,_s=new U,Go=new U,zd=new Te,eh=new Te,Fd=new Te,ml=class extends Ct{constructor(e=new Us){if(super(),this.isSprite=!0,this.type="Sprite",Da===void 0){Da=new st;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ph(t,5);Da.setIndex([0,1,2,0,2,3]),Da.setAttribute("position",new fl(i,3,0,!1)),Da.setAttribute("uv",new fl(i,2,3,!1))}this.geometry=Da,this.material=e,this.center=new Te(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Na.setFromMatrixScale(this.matrixWorld),Rp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ua.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Na.multiplyScalar(-Ua.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let s=this.center;Vo(Ho.set(-.5,-.5,0),Ua,s,Na,r,a),Vo(_s.set(.5,-.5,0),Ua,s,Na,r,a),Vo(Go.set(.5,.5,0),Ua,s,Na,r,a),zd.set(0,0),eh.set(1,0),Fd.set(1,1);let o=e.ray.intersectTriangle(Ho,_s,Go,!1,xs);if(o===null&&(Vo(_s.set(-.5,.5,0),Ua,s,Na,r,a),eh.set(0,1),o=e.ray.intersectTriangle(Ho,Go,_s,!1,xs),o===null))return;let l=e.ray.origin.distanceTo(xs);l<e.near||l>e.far||t.push({distance:l,point:xs.clone(),uv:Mr.getInterpolation(xs,Ho,_s,Go,zd,eh,Fd,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Vo(n,e,t,i,r,a){ka.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ys.x=a*ka.x-r*ka.y,ys.y=r*ka.x+a*ka.y):ys.copy(ka),n.copy(e),n.x+=ys.x,n.y+=ys.y,n.applyMatrix4(Rp)}var gy=new U,vy=new U;var Bd=new U,Hd=new mt,Gd=new mt,A1=new U,Vd=new je,Wo=new U,th=new Rn,Wd=new je,nh=new Qi,Cr=class extends at{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wu,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Wo),this.boundingBox.expandByPoint(Wo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Wo),this.boundingSphere.expandByPoint(Wo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),th.copy(this.boundingSphere),th.applyMatrix4(r),e.ray.intersectsSphere(th)!==!1&&(Wd.copy(r).invert(),nh.copy(e.ray).applyMatrix4(Wd),this.boundingBox!==null&&nh.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,nh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Hd.fromBufferAttribute(r.attributes.skinIndex,e),Gd.fromBufferAttribute(r.attributes.skinWeight,e),Bd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=Gd.getComponent(a);if(s!==0){let o=Hd.getComponent(a);Vd.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(A1.copy(Bd).applyMatrix4(Vd),s)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}};var Ka=class extends Bn{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,h=1003,d,u){super(null,s,o,l,c,h,r,a,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xy=new je,yy=new je;var Gn=class extends Zt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Oa=new je,Xd=new je,Xo=[],jd=new An,R1=new je,bs=new at,Ms=new Rn,Ni=class extends at{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(16*i),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,R1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Oa),jd.copy(e.boundingBox).applyMatrix4(Oa),this.boundingBox.union(jd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Oa),Ms.copy(e.boundingSphere).applyMatrix4(Oa),this.boundingSphere.union(Ms)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let i=this.matrixWorld,r=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(i),e.ray.intersectsSphere(Ms)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Oa),Xd.multiplyMatrices(i,Oa),bs.matrixWorld=Xd,bs.raycast(e,Xo);for(let s=0,o=Xo.length;s<o;s++){let l=Xo[s];l.instanceId=a,l.object=this,t.push(l)}Xo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Lh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,r=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let a=i[this.index];r.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t}reset(){this.list.length=0,this.index=0}};var _y=new je,by=new je,My=new je,wy=new je,Sy=new Rr,Ey=new An,Ty=new Rn,Ay=new U,Ry=new Lh,Cy=new at;var Py=new U,Ly=new U,Iy=new je,Dy=new Qi,Ny=new Rn;var Uy=new U,ky=new U;var Oy=new je,zy=new Qi,Fy=new Rn,By=new U;var Ui=class extends Bn{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new Te:new U);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new U,r=[],a=[],s=[],o=new U,l=new je;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new U)}a[0]=new U,s[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(qt(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,f))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(qt(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let f=1;f<=e;f++)a[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),s[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ks=class extends ei{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new Te,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ih=class extends ks{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function p0(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,d){let u=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+d)+(l-o)/d;u*=h,p*=h,r(s,o,u,p)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var jo=new U,ih=new p0,rh=new p0,ah=new p0,Dh=class extends ei{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(jo.subVectors(r[0],r[1]).add(r[0]),o=jo);let d=r[c%a],u=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(jo.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=jo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(l),p);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),ih.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,f,v,m),rh.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,f,v,m),ah.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,f,v,m)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),rh.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),ah.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return i.set(ih.calc(h),rh.calc(h),ah.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qd(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function Ts(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function As(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var gl=class extends ei{constructor(e=new Te,t=new Te,i=new Te,r=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Te){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(As(e,r.x,a.x,s.x,o.x),As(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Os=class extends ei{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(As(e,r.x,a.x,s.x,o.x),As(e,r.y,a.y,s.y,o.y),As(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vl=class extends ei{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nh=class extends ei{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends ei{constructor(e=new Te,t=new Te,i=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Te){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Ts(e,r.x,a.x,s.x),Ts(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends ei{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Ts(e,r.x,a.x,s.x),Ts(e,r.y,a.y,s.y),Ts(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],d=r[s>r.length-3?r.length-1:s+2];return i.set(qd(o,l.x,c.x,h.x,d.x),qd(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Te().fromArray(r))}return this}},bl=Object.freeze({__proto__:null,ArcCurve:Ih,CatmullRomCurve3:Dh,CubicBezierCurve:gl,CubicBezierCurve3:Os,EllipseCurve:ks,LineCurve:vl,LineCurve3:Nh,QuadraticBezierCurve:xl,QuadraticBezierCurve3:yl,SplineCurve:_l}),Uh=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new bl[r.type]().fromJSON(r))}return this}},zs=class extends Uh{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new vl(this.currentPoint.clone(),new Te(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new xl(this.currentPoint.clone(),new Te(e,t),new Te(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new gl(this.currentPoint.clone(),new Te(e,t),new Te(i,r),new Te(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new _l(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new ks(e,t,i,r,a,s,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pr=class n extends st{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=qt(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,d=new U,u=new Te,p=new U,f=new U,v=new U,m=0,y=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,y=e[x+1].y-e[x].y,p.x=1*y,p.y=-m,p.z=0*y,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,y=e[x+1].y-e[x].y,p.x=1*y,p.y=-m,p.z=0*y,f.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(f)}for(let x=0;x<=t;x++){let g=i+x*h*r,b=Math.sin(g),_=Math.cos(g);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*b,d.y=e[M].y,d.z=e[M].x*_,s.push(d.x,d.y,d.z),u.x=x/t,u.y=M/(e.length-1),o.push(u.x,u.y);let S=l[3*M+0]*b,A=l[3*M+1],L=l[3*M+0]*_;c.push(S,A,L)}}for(let x=0;x<t;x++)for(let g=0;g<e.length-1;g++){let b=g+x*e.length,_=b,M=b+e.length,S=b+e.length+1,A=b+1;a.push(_,M,A),a.push(S,A,M)}this.setIndex(a),this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(o,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},kh=class n extends Pr{constructor(e=1,t=1,i=4,r=8){let a=new zs;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Fs=class n extends st{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new U,h=new Te;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(o,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jt=class n extends st{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],d=[],u=[],p=[],f=0,v=[],m=i/2,y=0;function x(g){let b=f,_=new Te,M=new U,S=0,A=g===!0?e:t,L=g===!0?1:-1;for(let O=1;O<=r;O++)d.push(0,m*L,0),u.push(0,L,0),p.push(.5,.5),f++;let C=f;for(let O=0;O<=r;O++){let T=O/r*l+o,k=Math.cos(T),D=Math.sin(T);M.x=A*D,M.y=m*L,M.z=A*k,d.push(M.x,M.y,M.z),u.push(0,L,0),_.x=.5*k+.5,_.y=.5*D*L+.5,p.push(_.x,_.y),f++}for(let O=0;O<r;O++){let T=b+O,k=C+O;g===!0?h.push(k,k+1,T):h.push(k+1,k,T),S+=3}c.addGroup(y,S,g===!0?1:2),y+=S}(function(){let g=new U,b=new U,_=0,M=(t-e)/i;for(let S=0;S<=a;S++){let A=[],L=S/a,C=L*(t-e)+e;for(let O=0;O<=r;O++){let T=O/r,k=T*l+o,D=Math.sin(k),q=Math.cos(k);b.x=C*D,b.y=-L*i+m,b.z=C*q,d.push(b.x,b.y,b.z),g.set(D,M,q).normalize(),u.push(g.x,g.y,g.z),p.push(T,1-L),A.push(f++)}v.push(A)}for(let S=0;S<r;S++)for(let A=0;A<a;A++){let L=v[A][S],C=v[A+1][S],O=v[A+1][S+1],T=v[A][S+1];h.push(L,C,T),h.push(C,O,T),_+=6}c.addGroup(y,_,0),y+=_})(),s===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bs=class n extends Jt{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qr=class n extends st{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(u,p,f,v){let m=v+1,y=[];for(let x=0;x<=m;x++){y[x]=[];let g=u.clone().lerp(f,x/m),b=p.clone().lerp(f,x/m),_=m-x;for(let M=0;M<=_;M++)y[x][M]=M===0&&x===m?g:g.clone().lerp(b,M/_)}for(let x=0;x<m;x++)for(let g=0;g<2*(m-x)-1;g++){let b=Math.floor(g/2);g%2==0?(l(y[x][b+1]),l(y[x+1][b]),l(y[x][b])):(l(y[x][b+1]),l(y[x+1][b+1]),l(y[x+1][b]))}}function l(u){a.push(u.x,u.y,u.z)}function c(u,p){let f=3*u;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(u,p,f,v){v<0&&u.x===1&&(s[p]=u.x-1),f.x===0&&f.z===0&&(s[p]=v/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new U,f=new U,v=new U;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],v),o(p,f,v,u)})(r),(function(u){let p=new U;for(let f=0;f<a.length;f+=3)p.x=a[f+0],p.y=a[f+1],p.z=a[f+2],p.normalize().multiplyScalar(u),a[f+0]=p.x,a[f+1]=p.y,a[f+2]=p.z})(i),(function(){let u=new U;for(let f=0;f<a.length;f+=3){u.x=a[f+0],u.y=a[f+1],u.z=a[f+2];let v=d(u)/2/Math.PI+.5,m=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(v,1-m)}var p;(function(){let f=new U,v=new U,m=new U,y=new U,x=new Te,g=new Te,b=new Te;for(let _=0,M=0;_<a.length;_+=9,M+=6){f.set(a[_+0],a[_+1],a[_+2]),v.set(a[_+3],a[_+4],a[_+5]),m.set(a[_+6],a[_+7],a[_+8]),x.set(s[M+0],s[M+1]),g.set(s[M+2],s[M+3]),b.set(s[M+4],s[M+5]),y.copy(f).add(v).add(m).divideScalar(3);let S=d(y);h(x,M+0,f,S),h(g,M+2,v,S),h(b,M+4,m,S)}})(),(function(){for(let f=0;f<s.length;f+=6){let v=s[f+0],m=s[f+2],y=s[f+4],x=Math.max(v,m,y),g=Math.min(v,m,y);x>.9&&g<.1&&(v<.2&&(s[f+0]+=1),m<.2&&(s[f+2]+=1),y<.2&&(s[f+4]+=1))}})()})(),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(a.slice(),3)),this.setAttribute("uv",new Xe(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Oh=class n extends Qr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},qo=new U,Yo=new U,sh=new U,Zo=new Mr,zh=class extends st{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Fa*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let f=0;f<l;f+=3){s?(c[0]=s.getX(f),c[1]=s.getX(f+1),c[2]=s.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:m,c:y}=Zo;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),y.fromBufferAttribute(o,c[2]),Zo.getNormal(sh),d[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,d[2]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let x=0;x<3;x++){let g=(x+1)%3,b=d[x],_=d[g],M=Zo[h[x]],S=Zo[h[g]],A=`${b}_${_}`,L=`${_}_${b}`;L in u&&u[L]?(sh.dot(u[L].normal)<=a&&(p.push(M.x,M.y,M.z),p.push(S.x,S.y,S.z)),u[L]=null):A in u||(u[A]={index0:c[x],index1:c[g],normal:sh.clone()})}}for(let f in u)if(u[f]){let{index0:v,index1:m}=u[f];qo.fromBufferAttribute(o,v),Yo.fromBufferAttribute(o,m),p.push(qo.x,qo.y,qo.z),p.push(Yo.x,Yo.y,Yo.z)}this.setAttribute("position",new Xe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ml=class extends zs{constructor(e){super(e),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new zs().fromJSON(r))}return this}},C1=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Yd(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,d,u,p;if(i&&(a=(function(f,v,m,y){let x=[],g,b,_,M,S;for(g=0,b=v.length;g<b;g++)_=v[g]*y,M=g<b-1?v[g+1]*y:f.length,S=Yd(f,_,M,y,!1),S===S.next&&(S.steiner=!0),x.push(O1(S));for(x.sort(N1),g=0;g<x.length;g++)m=U1(x[g],m);return m})(n,e,a,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let f=t;f<r;f+=t)d=n[f],u=n[f+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Hs(a,s,t,o,l,p,0),s};function Yd(n,e,t,i,r){let a,s;if(r===(function(o,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=Zd(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=Zd(a,n[a],n[a+1],s);return s&&Il(s,s.next)&&(Vs(s),s=s.next),s}function ea(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Il(i,i.next)&&Rt(i.prev,i,i.next)!==0)i=i.next;else{if(Vs(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Hs(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,d,u,p){let f=h;do f.z===0&&(f.z=Fh(f.x,f.y,d,u,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(v){let m,y,x,g,b,_,M,S,A=1;do{for(y=v,v=null,b=null,_=0;y;){for(_++,x=y,M=0,m=0;m<A&&(M++,x=x.nextZ,x);m++);for(S=A;M>0||S>0&&x;)M!==0&&(S===0||!x||y.z<=x.z)?(g=y,y=y.nextZ,M--):(g=x,x=x.nextZ,S--),b?b.nextZ=g:v=g,g.prevZ=b,b=g;y=x}b.nextZ=null,A*=2}while(_>1)})(f)})(n,i,r,a);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,a?L1(n,i,r,a):P1(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Vs(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?Hs(n=I1(ea(n),e,t),e,t,i,r,a,2):s===2&&D1(n,e,t,i,r,a):Hs(ea(n),e,t,i,r,a,1);break}}function P1(n){let e=n.prev,t=n,i=n.next;if(Rt(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,d=o<l?o<c?o:c:l<c?l:c,u=r>a?r>s?r:s:a>s?a:s,p=o>l?o>c?o:c:l>c?l:c,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&za(r,o,a,l,s,c,f.x,f.y)&&Rt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function L1(n,e,t,i){let r=n.prev,a=n,s=n.next;if(Rt(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,d=a.y,u=s.y,p=o<l?o<c?o:c:l<c?l:c,f=h<d?h<u?h:u:d<u?d:u,v=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,y=Fh(p,f,e,t,i),x=Fh(v,m,e,t,i),g=n.prevZ,b=n.nextZ;for(;g&&g.z>=y&&b&&b.z<=x;){if(g.x>=p&&g.x<=v&&g.y>=f&&g.y<=m&&g!==r&&g!==s&&za(o,h,l,d,c,u,g.x,g.y)&&Rt(g.prev,g,g.next)>=0||(g=g.prevZ,b.x>=p&&b.x<=v&&b.y>=f&&b.y<=m&&b!==r&&b!==s&&za(o,h,l,d,c,u,b.x,b.y)&&Rt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;g&&g.z>=y;){if(g.x>=p&&g.x<=v&&g.y>=f&&g.y<=m&&g!==r&&g!==s&&za(o,h,l,d,c,u,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;b&&b.z<=x;){if(b.x>=p&&b.x<=v&&b.y>=f&&b.y<=m&&b!==r&&b!==s&&za(o,h,l,d,c,u,b.x,b.y)&&Rt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function I1(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!Il(r,a)&&Cp(r,i,i.next,a)&&Gs(r,a)&&Gs(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),Vs(i),Vs(i.next),i=n=a),i=i.next}while(i!==n);return ea(i)}function D1(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&z1(s,o)){let l=Pp(s,o);return s=ea(s,s.next),l=ea(l,l.next),Hs(s,e,t,i,r,a,0),void Hs(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function N1(n,e){return n.x-e.x}function U1(n,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,s=o.x<o.next.x?o:o.next,m===c))return s}o=o.next}while(o!==a);if(!s)return null;let d=s,u=s.x,p=s.y,f,v=1/0;o=s;do c>=o.x&&o.x>=u&&c!==o.x&&za(h<p?c:l,h,u,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Gs(o,r)&&(f<v||f===v&&(o.x>s.x||o.x===s.x&&k1(s,o)))&&(s=o,v=f)),o=o.next;while(o!==d);return s})(n,e);if(!t)return e;let i=Pp(t,n);return ea(i,i.next),ea(t,t.next)}function k1(n,e){return Rt(n.prev,n,e.prev)<0&&Rt(e.next,n,n.next)<0}function Fh(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function O1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function za(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function z1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&Cp(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(Gs(n,e)&&Gs(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(Rt(n.prev,n,e.prev)||Rt(n,e.prev,e))||Il(n,e)&&Rt(n.prev,n,n.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Il(n,e){return n.x===e.x&&n.y===e.y}function Cp(n,e,t,i){let r=Jo(Rt(n,e,t)),a=Jo(Rt(n,e,i)),s=Jo(Rt(t,i,n)),o=Jo(Rt(t,i,e));return r!==a&&s!==o||!(r!==0||!Ko(n,t,e))||!(a!==0||!Ko(n,i,e))||!(s!==0||!Ko(t,n,i))||!(o!==0||!Ko(t,e,i))}function Ko(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Jo(n){return n>0?1:n<0?-1:0}function Gs(n,e){return Rt(n.prev,n,n.next)<0?Rt(n,e,n.next)>=0&&Rt(n,n.prev,e)>=0:Rt(n,e,n.prev)<0||Rt(n,n.next,e)<0}function Pp(n,e){let t=new Bh(n.i,n.x,n.y),i=new Bh(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Zd(n,e,t,i){let r=new Bh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Vs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Bh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Sr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];Kd(e),Jd(i,e);let s=e.length;t.forEach(Kd);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Jd(i,t[l]);let o=C1(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Kd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Jd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Hh=class n extends st{constructor(e=new Ml([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:F1,g,b,_,M,S,A=!1;y&&(g=y.getSpacedPoints(h),A=!0,u=!1,b=y.computeFrenetFrames(h,!1),_=new U,M=new U,S=new U),u||(m=0,p=0,f=0,v=0);let L=o.extractPoints(c),C=L.shape,O=L.holes;if(!Sr.isClockWise(C)){C=C.reverse();for(let ie=0,$=O.length;ie<$;ie++){let ce=O[ie];Sr.isClockWise(ce)&&(O[ie]=ce.reverse())}}let T=Sr.triangulateShape(C,O),k=C;for(let ie=0,$=O.length;ie<$;ie++){let ce=O[ie];C=C.concat(ce)}function D(ie,$,ce){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector($,ce)}let q=C.length,he=T.length;function Q(ie,$,ce){let ve,N,w,Y=ie.x-$.x,H=ie.y-$.y,F=ce.x-ie.x,re=ce.y-ie.y,ue=Y*Y+H*H,xe=Y*re-H*F;if(Math.abs(xe)>Number.EPSILON){let le=Math.sqrt(ue),Ie=Math.sqrt(F*F+re*re),Me=$.x-H/le,Ce=$.y+Y/le,Ne=((ce.x-re/Ie-Me)*re-(ce.y+F/Ie-Ce)*F)/(Y*re-H*F);ve=Me+Y*Ne-ie.x,N=Ce+H*Ne-ie.y;let Ze=ve*ve+N*N;if(Ze<=2)return new Te(ve,N);w=Math.sqrt(Ze/2)}else{let le=!1;Y>Number.EPSILON?F>Number.EPSILON&&(le=!0):Y<-Number.EPSILON?F<-Number.EPSILON&&(le=!0):Math.sign(H)===Math.sign(re)&&(le=!0),le?(ve=-H,N=Y,w=Math.sqrt(ue)):(ve=Y,N=H,w=Math.sqrt(ue/2))}return new Te(ve/w,N/w)}let ee=[];for(let ie=0,$=k.length,ce=$-1,ve=ie+1;ie<$;ie++,ce++,ve++)ce===$&&(ce=0),ve===$&&(ve=0),ee[ie]=Q(k[ie],k[ce],k[ve]);let te=[],V,ne=ee.concat();for(let ie=0,$=O.length;ie<$;ie++){let ce=O[ie];V=[];for(let ve=0,N=ce.length,w=N-1,Y=ve+1;ve<N;ve++,w++,Y++)w===N&&(w=0),Y===N&&(Y=0),V[ve]=Q(ce[ve],ce[w],ce[Y]);te.push(V),ne=ne.concat(V)}for(let ie=0;ie<m;ie++){let $=ie/m,ce=p*Math.cos($*Math.PI/2),ve=f*Math.sin($*Math.PI/2)+v;for(let N=0,w=k.length;N<w;N++){let Y=D(k[N],ee[N],ve);I(Y.x,Y.y,-ce)}for(let N=0,w=O.length;N<w;N++){let Y=O[N];V=te[N];for(let H=0,F=Y.length;H<F;H++){let re=D(Y[H],V[H],ve);I(re.x,re.y,-ce)}}}let _e=f+v;for(let ie=0;ie<q;ie++){let $=u?D(C[ie],ne[ie],_e):C[ie];A?(M.copy(b.normals[0]).multiplyScalar($.x),_.copy(b.binormals[0]).multiplyScalar($.y),S.copy(g[0]).add(M).add(_),I(S.x,S.y,S.z)):I($.x,$.y,0)}for(let ie=1;ie<=h;ie++)for(let $=0;$<q;$++){let ce=u?D(C[$],ne[$],_e):C[$];A?(M.copy(b.normals[ie]).multiplyScalar(ce.x),_.copy(b.binormals[ie]).multiplyScalar(ce.y),S.copy(g[ie]).add(M).add(_),I(S.x,S.y,S.z)):I(ce.x,ce.y,d/h*ie)}for(let ie=m-1;ie>=0;ie--){let $=ie/m,ce=p*Math.cos($*Math.PI/2),ve=f*Math.sin($*Math.PI/2)+v;for(let N=0,w=k.length;N<w;N++){let Y=D(k[N],ee[N],ve);I(Y.x,Y.y,d+ce)}for(let N=0,w=O.length;N<w;N++){let Y=O[N];V=te[N];for(let H=0,F=Y.length;H<F;H++){let re=D(Y[H],V[H],ve);A?I(re.x,re.y+g[h-1].y,g[h-1].x+ce):I(re.x,re.y,d+ce)}}}function P(ie,$){let ce=ie.length;for(;--ce>=0;){let ve=ce,N=ce-1;N<0&&(N=ie.length-1);for(let w=0,Y=h+2*m;w<Y;w++){let H=q*w,F=q*(w+1);de($+ve+H,$+N+H,$+N+F,$+ve+F)}}}function I(ie,$,ce){l.push(ie),l.push($),l.push(ce)}function K(ie,$,ce){Z(ie),Z($),Z(ce);let ve=r.length/3,N=x.generateTopUV(i,r,ve-3,ve-2,ve-1);me(N[0]),me(N[1]),me(N[2])}function de(ie,$,ce,ve){Z(ie),Z($),Z(ve),Z($),Z(ce),Z(ve);let N=r.length/3,w=x.generateSideWallUV(i,r,N-6,N-3,N-2,N-1);me(w[0]),me(w[1]),me(w[3]),me(w[1]),me(w[2]),me(w[3])}function Z(ie){r.push(l[3*ie+0]),r.push(l[3*ie+1]),r.push(l[3*ie+2])}function me(ie){a.push(ie.x),a.push(ie.y)}(function(){let ie=r.length/3;if(u){let $=0,ce=q*$;for(let ve=0;ve<he;ve++){let N=T[ve];K(N[2]+ce,N[1]+ce,N[0]+ce)}$=h+2*m,ce=q*$;for(let ve=0;ve<he;ve++){let N=T[ve];K(N[0]+ce,N[1]+ce,N[2]+ce)}}else{for(let $=0;$<he;$++){let ce=T[$];K(ce[2],ce[1],ce[0])}for(let $=0;$<he;$++){let ce=T[$];K(ce[0]+q*h,ce[1]+q*h,ce[2]+q*h)}}i.addGroup(ie,r.length/3-ie,0)})(),(function(){let ie=r.length/3,$=0;P(k,$),$+=k.length;for(let ce=0,ve=O.length;ce<ve;ce++){let N=O[ce];P(N,$),$+=N.length}i.addGroup(ie,r.length/3-ie,1)})()}this.setAttribute("position",new Xe(r,3)),this.setAttribute("uv",new Xe(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new bl[r.type]().fromJSON(r)),new n(i,e.options)}},F1={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new Te(a,s),new Te(o,l),new Te(c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],d=e[3*i+2],u=e[3*r],p=e[3*r+1],f=e[3*r+2],v=e[3*a],m=e[3*a+1],y=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new Te(s,1-l),new Te(c,1-d),new Te(u,1-f),new Te(v,1-y)]:[new Te(o,1-l),new Te(h,1-d),new Te(p,1-f),new Te(m,1-y)]}},Gh=class n extends Qr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Vh=class n extends Qr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Wh=class n extends st{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(r=Math.max(1,r)),p=new U,f=new Te;for(let v=0;v<=r;v++){for(let m=0;m<=i;m++){let y=a+m/i*s;p.x=d*Math.cos(y),p.y=d*Math.sin(y),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}d+=u}for(let v=0;v<r;v++){let m=v*(i+1);for(let y=0;y<i;y++){let x=y+m,g=x,b=x+i+1,_=x+i+2,M=x+1;o.push(g,b,M),o.push(b,_,M)}}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Xh=class n extends st{constructor(e=new Ml([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=r.length/3,u=h.extractPoints(t),p=u.shape,f=u.holes;Sr.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,y=f.length;m<y;m++){let x=f[m];Sr.isClockWise(x)===!0&&(f[m]=x.reverse())}let v=Sr.triangulateShape(p,f);for(let m=0,y=f.length;m<y;m++){let x=f[m];p=p.concat(x)}for(let m=0,y=p.length;m<y;m++){let x=p[m];r.push(x.x,x.y,0),a.push(0,0,1),s.push(x.x,x.y)}for(let m=0,y=v.length;m<y;m++){let x=v[m],g=x[0]+d,b=x[1]+d,_=x[2]+d;i.push(g,b,_),l+=3}}this.setIndex(i),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},Dt=class n extends st{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],d=new U,u=new U,p=[],f=[],v=[],m=[];for(let y=0;y<=i;y++){let x=[],g=y/i,b=0;y===0&&s===0?b=.5/t:y===i&&l===Math.PI&&(b=-.5/t);for(let _=0;_<=t;_++){let M=_/t;d.x=-e*Math.cos(r+M*a)*Math.sin(s+g*o),d.y=e*Math.cos(s+g*o),d.z=e*Math.sin(r+M*a)*Math.sin(s+g*o),f.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(M+b,1-g),x.push(c++)}h.push(x)}for(let y=0;y<i;y++)for(let x=0;x<t;x++){let g=h[y][x+1],b=h[y][x],_=h[y+1][x],M=h[y+1][x+1];(y!==0||s>0)&&p.push(g,b,M),(y!==i-1||l<Math.PI)&&p.push(b,_,M)}this.setIndex(p),this.setAttribute("position",new Xe(f,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},jh=class n extends Qr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ws=class n extends st{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new U,d=new U,u=new U;for(let p=0;p<=i;p++)for(let f=0;f<=r;f++){let v=f/r*a,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=r;f++){let v=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,y=(r+1)*(p-1)+f,x=(r+1)*p+f;s.push(v,m,x),s.push(m,y,x)}this.setIndex(s),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},qh=class n extends st{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=new U,u=new U,p=new U,f=new U,v=new U,m=new U,y=new U;for(let g=0;g<=i;++g){let b=g/i*a*Math.PI*2;x(b,a,s,e,p),x(b+.01,a,s,e,f),m.subVectors(f,p),y.addVectors(f,p),v.crossVectors(m,y),y.crossVectors(v,m),v.normalize(),y.normalize();for(let _=0;_<=r;++_){let M=_/r*Math.PI*2,S=-t*Math.cos(M),A=t*Math.sin(M);d.x=p.x+(S*y.x+A*v.x),d.y=p.y+(S*y.y+A*v.y),d.z=p.z+(S*y.z+A*v.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(g/i),h.push(_/r)}}for(let g=1;g<=i;g++)for(let b=1;b<=r;b++){let _=(r+1)*(g-1)+(b-1),M=(r+1)*g+(b-1),S=(r+1)*g+b,A=(r+1)*(g-1)+b;o.push(_,M,A),o.push(M,S,A)}function x(g,b,_,M,S){let A=Math.cos(g),L=Math.sin(g),C=_/b*g,O=Math.cos(C);S.x=M*(2+O)*.5*A,S.y=M*(2+O)*L*.5,S.z=M*Math.sin(C)*.5}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Xs=class n extends st{constructor(e=new yl(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new U,l=new U,c=new Te,h=new U,d=[],u=[],p=[],f=[];function v(m){h=e.getPointAt(m/t,h);let y=s.normals[m],x=s.binormals[m];for(let g=0;g<=r;g++){let b=g/r*Math.PI*2,_=Math.sin(b),M=-Math.cos(b);l.x=M*y.x+_*x.x,l.y=M*y.y+_*x.y,l.z=M*y.z+_*x.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(a===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let y=0;y<=r;y++)c.x=m/t,c.y=y/r,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let y=1;y<=r;y++){let x=(r+1)*(m-1)+(y-1),g=(r+1)*m+(y-1),b=(r+1)*m+y,_=(r+1)*(m-1)+y;f.push(x,g,_),f.push(g,b,_)}})()})(),this.setIndex(f),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new bl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Yh=class extends st{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new U,a=new U;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,f=u+d.count;p<f;p+=3)for(let v=0;v<3;v++){let m=o.getX(p+v),y=o.getX(p+(v+1)%3);r.fromBufferAttribute(s,m),a.fromBufferAttribute(s,y),$d(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,d),$d(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Xe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function $d(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var Hy=Object.freeze({__proto__:null,BoxGeometry:Kt,CapsuleGeometry:kh,CircleGeometry:Fs,ConeGeometry:Bs,CylinderGeometry:Jt,DodecahedronGeometry:Oh,EdgesGeometry:zh,ExtrudeGeometry:Hh,IcosahedronGeometry:Gh,LatheGeometry:Pr,OctahedronGeometry:Vh,PlaneGeometry:Hn,PolyhedronGeometry:Qr,RingGeometry:Wh,ShapeGeometry:Xh,SphereGeometry:Dt,TetrahedronGeometry:jh,TorusGeometry:Ws,TorusKnotGeometry:qh,TubeGeometry:Xs,WireframeGeometry:Yh});var _i=class extends er{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var wl=class extends er{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=o0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function $o(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function B1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ja=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zh=class extends Ja{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ku,endingEnd:Ku}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Ju:a=e,o=2*t-i;break;case $u:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ju:s=e,l=2*i-t;break;case $u:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(i-t)/(r-t),v=f*f,m=v*f,y=-u*m+2*u*v-u*f,x=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*f+1,g=(-1-p)*m+(1.5+p)*v+.5*f,b=p*m-p*v;for(let _=0;_!==o;++_)a[_]=y*s[h+_]+x*s[c+_]+g*s[l+_]+b*s[d+_];return a}},Kh=class extends Ja{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),d=1-h;for(let u=0;u!==o;++u)a[u]=s[c+u]*d+s[l+u]*h;return a}},Jh=class extends Ja{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$o(t,this.TimeBufferType),this.values=$o(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:$o(e.times,Array),values:$o(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Jh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qo:t=this.InterpolantFactoryMethodDiscrete;break;case el:t=this.InterpolantFactoryMethodLinear;break;case Lc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&B1(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Lc,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[d+p]||f!==t[u+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,d=s*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};gi.prototype.TimeBufferType=Float32Array,gi.prototype.ValueBufferType=Float32Array,gi.prototype.DefaultInterpolation=el;var qr=class extends gi{};qr.prototype.ValueTypeName="bool",qr.prototype.ValueBufferType=Array,qr.prototype.DefaultInterpolation=Qo,qr.prototype.InterpolantFactoryMethodLinear=void 0,qr.prototype.InterpolantFactoryMethodSmooth=void 0;var $h=class extends gi{};$h.prototype.ValueTypeName="color";var Qh=class extends gi{};Qh.prototype.ValueTypeName="number";var e0=class extends Ja{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)vi.slerpFlat(a,0,s,c-o,s,c,l);return a}},Rs=class extends gi{InterpolantFactoryMethodLinear(e){return new e0(this.times,this.values,this.getValueSize(),e)}};Rs.prototype.ValueTypeName="quaternion",Rs.prototype.DefaultInterpolation=el,Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends gi{};Yr.prototype.ValueTypeName="string",Yr.prototype.ValueBufferType=Array,Yr.prototype.DefaultInterpolation=Qo,Yr.prototype.InterpolantFactoryMethodLinear=void 0,Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var t0=class extends gi{};t0.prototype.ValueTypeName="vector";var n0=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},H1=new n0,i0=class{constructor(e){this.manager=e!==void 0?e:H1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};i0.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Sl=class extends js{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},oh=new je,Qd=new U,ep=new U,r0=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qd),ep.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ep),t.updateMatrixWorld(),oh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(oh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Gy=new je,Vy=new U,Wy=new U;var a0=class extends r0{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$a=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new a0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},El=class extends js{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Tl=class extends st{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Xy=new je,jy=new je,qy=new je;var Yy=new U,Zy=new vi,Ky=new U,Jy=new U;var $y=new U,Qy=new vi,e_=new U,t_=new U;var f0="\\[\\]\\.:\\/",G1=new RegExp("["+f0+"]","g"),lh="[^"+f0+"]",V1="[^"+f0.replace("\\.","")+"]",W1=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",lh)+/(WCOD+)?/.source.replace("WCOD",V1)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh)+"$"),X1=["material","materials","bones","map"],St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(G1,"")}static parseTrackName(e){let t=W1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);X1.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=class{constructor(n,e,t){let i=t||St.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray],St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n_=new Float32Array(1);var Al=class{constructor(e,t,i=0,r=1/0){this.ray=new Qi(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return s0(e,this,i,t),i.sort(tp),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)s0(e[r],this,i,t);return i.sort(tp),i}};function tp(n,e){return n.distance-e.distance}function s0(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){let r=n.children;for(let a=0,s=r.length;a<s;a++)s0(r[a],e,t,!0)}}var i_=new Te;var r_=new U,a_=new U;var s_=new U;var o_=new U,l_=new je,c_=new je;var h_=new U,u_=new He,d_=new He;var p_=new U,f_=new U,m_=new U;var g_=new U,v_=new tr;var x_=new An;var y_=new U;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Dl=`
float h12(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 h22(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33);
return fract((q.xx + q.yz) * q.zy); }
`,j1=`
float vn(vec2 p, float per) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  vec2 a = mod(i, per), b = mod(i + 1., per);
  return mix(mix(h12(a), h12(vec2(b.x, a.y)), f.x), mix(h12(vec2(a.x, b.y)), h12(b), f.x), f.y);
}
// the same with a different period each way, for grain and brushed streaks
float vn2(vec2 uv, vec2 per) {
  vec2 p = uv * per, i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  vec2 a = mod(i, per), b = mod(i + 1., per);
  return mix(mix(h12(a), h12(vec2(b.x, a.y)), f.x), mix(h12(vec2(a.x, b.y)), h12(b), f.x), f.y);
}
float fbm(vec2 uv, float per) {
  float s = 0., a = .5;
  for (int i = 0; i < 5; i++) { s += a * vn(uv * per, per); per *= 2.; a *= .5; }
  return s;
}
// nearest and second nearest feature point, and an id for the nearest cell
vec3 cells(vec2 uv, float per) {
  vec2 p = uv * per, i = floor(p), f = fract(p); vec2 d = vec2(9.); float id = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(x, y), k = mod(i + o, per), q = o + h22(k + 3.1) - f; float l = dot(q, q);
    if (l < d.x) { d.y = d.x; d.x = l; id = h12(k + 9.7); } else if (l < d.y) d.y = l;
  }
  return vec3(sqrt(d), id);
}
`,Lp={brick:{size:1024,bump:5,glsl:`
    vec2 g = uv * vec2(10., 24.); float row = floor(g.y); g.x += mod(row, 2.) * .5;
    vec2 id = vec2(mod(floor(g.x), 10.), row), f = fract(g), e = min(f, 1. - f) / vec2(.036, .11);
    float rough = fbm(uv, 48.), face = smoothstep(.7, 1.3, min(e.x, e.y) + (rough - .5) * 1.1), k = h12(id + 7.);
    h = face * (.62 + .2 * k) + .22 * fbm(uv, 90.);
    float tone = .74 + .34 * k; if (h12(id + 3.) > .92) tone *= .62;
    c = tone * (.72 + .5 * rough) * mix(vec3(1.06, .97, .9), vec3(.94, 1., 1.05), h12(id + 11.));
    c = mix(vec3(.62, .6, .57) * (.8 + .35 * rough), c, face);
    r = mix(.97, .84, face); m = face;`},stone:{size:1024,bump:3,glsl:`
    vec2 g = uv * vec2(4., 8.); float row = floor(g.y); g.x += mod(row, 2.) * .5;
    vec2 id = vec2(mod(floor(g.x), 4.), row), f = fract(g), e = min(f, 1. - f) / vec2(.012, .024);
    float face = smoothstep(.5, 1.4, min(e.x, e.y)), k = h12(id + 5.), pit = fbm(uv, 70.);
    h = face * .7 + .2 * pit + .1 * vn(uv * vec2(20., 200.), 200.);
    c = vec3(.86 + .16 * k) * (.82 + .3 * fbm(uv, 9.)) * (.9 + .16 * pit) * mix(vec3(.55), vec3(1.), face);
    r = .9; m = face;`},concrete:{size:1024,bump:2.4,glsl:`
    float n = fbm(uv, 7.), g = fbm(uv, 110.), hole = cells(uv, 34.).x;
    vec2 p = abs(fract(uv * 2.) - .5); float seam = smoothstep(.4965, .4995, max(p.x, p.y));
    float bug = 1. - smoothstep(.05, .1, hole + step(.35, cells(uv, 34.).z));
    h = .6 + .16 * g - seam * .4 - bug * .35;
    float run = fbm(uv * vec2(1., .125) + vec2(0., .37), 24.);
    c = vec3(.82) * (.8 + .28 * n) * (.9 + .2 * g) * (1. - .16 * smoothstep(.5, .8, run)) * (1. - .35 * seam - .4 *
    bug);
    r = .88 + .1 * g; m = seam;`},asphalt:{size:1024,bump:3.2,glsl:`
    vec3 grit = cells(uv, 330.), fine = cells(uv + .37, 430.);
    float n = fbm(uv, 5.), stone = smoothstep(.62, .2, grit.x);
    vec2 warp = uv + (vec2(fbm(uv, 12.), fbm(uv + .5, 12.)) - .5) * .06;
    vec3 net = cells(warp, 4.); float line = net.y - net.x, on = smoothstep(.55, .66, fbm(uv + .21, 4.));
    float crack = (1. - smoothstep(.002, .007, line)) * on, tar = (1. - smoothstep(.008, .014, line)) * smoothstep(.6,
    .64, fbm(uv + .7, 3.));
    h = .5 + .16 * stone * (.4 + grit.z) + .1 * smoothstep(.6, .2, fine.x) - crack * .4; h = mix(h, .58, tar);
    c = vec3(.098, .096, .094) * (.74 + .5 * n) * (.84 + .32 * stone * grit.z) + stone * step(.9, grit.z) * .05;
    c *= 1. - .55 * crack; c = mix(c, vec3(.034, .033, .033), tar * .85);
    r = mix(.95 - .06 * stone, .5, tar); m = tar;`},sidewalk:{size:1024,bump:2.6,glsl:`
    vec2 g = uv * 4., id = floor(g), f = fract(g), e = min(f, 1. - f);
    float edge = min(e.x, e.y), joint = 1. - smoothstep(.006, .016, edge), k = h12(id + 2.);
    float broom = vn(uv * vec2(12., 420.), 420.), g2 = fbm(uv, 90.), n = fbm(uv, 6.);
    vec3 net = cells(uv + (fbm(uv, 16.) - .5) * .04, 5.);
    float crack = (1. - smoothstep(.004, .014, net.y - net.x)) * step(.88, k);
    vec3 gum = cells(uv, 30.); float spot = (1. - smoothstep(.07, .12, gum.x)) * step(.93, gum.z);
    h = .6 + .1 * broom + .16 * g2 - joint * .5 - crack * .35 + spot * .08; h -= (1. - smoothstep(.0, .05, edge)) * .06;
    c = vec3(.47, .46, .44) * (.84 + .24 * k) * (.72 + .52 * n) * (.86 + .26 * g2);
    c *= (1. - .6 * joint) * (1. - .42 * crack); c = mix(c, vec3(.2, .195, .185), spot * .6);
    r = .9 + .08 * g2; m = joint;`},tar:{size:512,bump:2.6,glsl:`
    float x = uv.x * 4., f = fract(x), sheet = floor(x), lap = smoothstep(0., .03, f) * (1. - smoothstep(.97, 1., f));
    float n = fbm(uv, 5.), g = fbm(uv, 120.); vec3 q = cells(uv, 5.);
    float mend = step(.8, q.z) * smoothstep(.1, .14, q.y - q.x);
    h = .5 + .28 * g + .2 * f - (1. - lap) * .3 + mend * .14;
    c = vec3(.17, .172, .178) * (.8 + .3 * h12(vec2(sheet, 4.))) * (.6 + .8 * n) * (.8 + .4 * g);
    c *= mix(.45, 1., lap); c = mix(c, vec3(.085, .085, .09), mend * .75);
    r = mix(.95, .7, mend); m = 0.;`},gravel:{size:512,bump:7,glsl:`
    vec3 s = cells(uv, 46.), t = cells(uv + .31, 80.); float stone = smoothstep(.7, .1, s.x);
    h = .2 + .7 * stone * (.5 + .5 * s.z) + .15 * smoothstep(.6, .1, t.x);
    c = mix(vec3(.2, .19, .18), mix(vec3(.42, .4, .36), vec3(.66, .62, .56), s.z), stone) * (.72 + .5 * fbm(uv, 4.));
    r = .95; m = 0.;`},membrane:{size:512,bump:1.4,glsl:`
    float f = fract(uv.x * 3.), seam = 1. - smoothstep(.006, .02, min(f, 1. - f)), n = fbm(uv, 4.), g = fbm(uv, 60.);
    h = .5 + .1 * g + seam * .3 + .1 * n;
    c = vec3(.66, .67, .67) * (.78 + .22 * g) * (1. - .55 * smoothstep(.5, .78, n)) * (1. - .25 * seam);
    r = .72 + .2 * n; m = seam;`},oak:{size:1024,bump:1.5,glsl:`
    float row = floor(uv.y * 12.), v = fract(uv.y * 12.), x = uv.x * 2. + h12(vec2(row, 3.)) * 2., u = fract(x);
    vec2 id = vec2(mod(floor(x), 2.), row); float k = h12(id + 1.3), k2 = h12(id + 4.1), k3 = h12(id + 8.6);
    vec2 g = uv + vec2(0., k * .37);
    float bend = vn2(g + k2, vec2(3., 24.)) * .6 + vn2(g + .4, vec2(7., 48.)) * .4;
    float heart = abs(v - mix(-.6, 1.6, k3)) * mix(2.4, 5., k2) + bend * 2.6, ring = fract(heart), line = smoothstep(.0,
    .5, ring) * smoothstep(1., .82, ring);
    float pore = smoothstep(.62, .95, vn2(g, vec2(46., 760.))) * (.35 + .65 * line), fine = vn2(g + .21, vec2(14.,
    380.));
    float gap = min(min(v, 1. - v) / 12., min(u, 1. - u) / 2.), joint = 1. - smoothstep(.0004, .0014, gap);
    h = .6 - joint * .55 - pore * .14 + .05 * line + .05 * fine;
    vec3 tone = mix(vec3(.44, .295, .175), vec3(.58, .42, .265), k) * mix(vec3(1.), vec3(1.04, .97, .9), k2);
    c = tone * (.84 + .2 * fine) * (1. - .2 * line) * (1. - .32 * pore) * (.94 + .14 * bend); c *= 1. - .75 * joint;
    r = .5 + .16 * pore + .1 * fine + .3 * joint; m = joint;`},marble:{size:1024,bump:.8,glsl:`
    vec2 g = uv * 3., id = floor(g), f = fract(g), e = min(f, 1. - f);
    float k = h12(id + 6.), turn = step(.5, h12(id + 1.));
    vec2 p = uv + h22(id) * .5; vec2 w = p + (vec2(fbm(p, 6.), fbm(p + .37, 6.)) - .5) * .22;
    vec3 net = cells(w, 5.), thin = cells(w + .3, 11.); float cloud = fbm(p + .2, 4.);
    float vein = (1. - smoothstep(.0, .09, net.y - net.x)) * smoothstep(.42, .7, fbm(p + .6, 5.)) * .8 + (1. -
    smoothstep(.0, .05, thin.y - thin.x)) * .28 * smoothstep(.5, .7, cloud);
    float joint = 1. - smoothstep(.003, .007, min(e.x, e.y));
    h = .6 - joint * .35 + .03 * cloud;
    c = mix(vec3(.74, .72, .68), vec3(.86, .845, .81), cloud) * (.93 + .1 * k) * mix(vec3(1.), vec3(.62, .6, .57),
    vein); c = mix(c, vec3(.42, .4, .36), joint * .8);
    r = .3 + .16 * cloud + .4 * joint; m = joint;`},paving:{size:1024,bump:3.4,glsl:`
    float row = floor(uv.y * 5.), n0 = h12(vec2(row, 8.)); float x = uv.x * 3. + n0 * 3.;
    vec2 id = vec2(mod(floor(x), 3.), row), f = vec2(fract(x), fract(uv.y * 5.));
    vec2 e = min(f, 1. - f) * vec2(1. / 3., .2);
    float wob = (fbm(uv, 24.) - .5) * .012, edge = min(e.x, e.y) + wob, face = smoothstep(.004, .02, edge);
    float k = h12(id + 2.), wear = fbm(uv + k, 7.), pit = smoothstep(.62, .78, fbm(uv, 60.));
    h = face * (.62 + .1 * k) + .14 * wear - pit * .1;
    c = mix(vec3(.5, .44, .345), vec3(.67, .6, .49), k) * (.78 + .42 * wear) * (1. - .25 * pit);
    c = mix(vec3(.25, .22, .17) * (.7 + .5 * wear), c, face);
    r = mix(.97, .74 + .15 * wear, face); m = face;`},polygonal:{size:1024,bump:6,glsl:`
    vec2 w = uv + (vec2(fbm(uv, 5.), fbm(uv + .4, 5.)) - .5) * .09; vec3 net = cells(w, 5.);
    float line = net.y - net.x, face = smoothstep(.02, .11, line);
    float grit = fbm(uv, 48.), broad = fbm(uv + net.z, 6.);
    h = face * (.55 + .22 * net.z) + .2 * smoothstep(.0, .6, line) + .16 * grit;
    c = mix(vec3(.44, .39, .31), vec3(.66, .6, .5), net.z) * (.72 + .5 * broad) * (.84 + .26 * grit);
    c = mix(vec3(.15, .13, .1), c, face);
    r = .95; m = face;`},fieldstone:{size:1024,bump:7,glsl:`
    vec2 w = uv + (vec2(fbm(uv, 4.), fbm(uv + .4, 4.)) - .5) * .07; vec3 net = cells(w, 7.), mica = cells(uv, 190.);
    float grit = fbm(uv, 70.), line = net.y - net.x + (fbm(uv, 36.) - .5) * .07, face = smoothstep(.05, .13, line),
    broad = fbm(uv + net.z, 7.), k = fract(net.z * 7.31);
    h = face * (.3 + .5 * sqrt(clamp(line * 1.2, 0., 1.)) + .12 * k) + .1 * grit;
    vec3 stone = net.z < .5 ? vec3(.56, .535, .49) : net.z < .78 ? vec3(.55, .455, .345) : net.z < .9 ? vec3(.39, .275,
    .195) : vec3(.27, .265, .26);
    c = stone * (.66 + .5 * broad) * (.8 + .36 * grit) * (.85 + .3 * k);
    c = mix(c, vec3(.1, .095, .09), smoothstep(.4, .15, mica.x) * step(.7, mica.z) * .5);
    c = mix(vec3(.36, .33, .28) * (.7 + .5 * grit), c, face); r = .93; m = face;`},hull:{size:1024,bump:2.2,glsl:`
    vec2 g = uv * vec2(2., 3.), id = floor(g), f = fract(g), e = min(f, 1. - f) / vec2(2., 3.); float k = h12(id + 3.);
    if (k > .55) { float half_ = abs(f.x - .5) / 2.; e.x = min(e.x, half_); id.x += step(.5, f.x) * .5;
    k = h12(id + 7.); f.x = fract(f.x * 2.); }      // some plates come in two halves
    float edge = min(e.x, e.y), seam = 1. - smoothstep(.0008, .0024, edge), lip = 1. - smoothstep(.003, .012, edge),
    inset = (1. - smoothstep(.0008, .002, abs(edge - .02))) * step(.4, k);
    seam = max(seam, inset * .45); vec2 s = abs(f - .5) - vec2(.44, .43);
    float bolt = 1. - smoothstep(.0035, .005, length(max(abs(s) * vec2(.333, .25), 0.))), n = fbm(uv, 7.), scuff =
    smoothstep(.62, .8, vn2(uv, vec2(9., 160.))) * smoothstep(.5, .7, n);
    h = .6 - seam * .5 - lip * .05 + bolt * .06;
    c = vec3(.7, .71, .72) * (.86 + .16 * k) * (.9 + .16 * n) * (1. - .1 * scuff);
    c = mix(c, vec3(.08, .085, .09), seam * .9); c = mix(c, vec3(.4, .41, .42), bolt * .7);
    r = .42 + .2 * scuff + .12 * n + .3 * seam; m = seam;`},boards:{size:1024,bump:4,glsl:`
    float x = uv.x * 7., pair = floor(x), f = fract(x), over = step(f, .6), id = pair * 2. + over;
    float edge = (over > .5 ? min(f, .6 - f) : min(f - .6, 1. - f)) / 7., k = h12(vec2(id, 3.)), k2 = h12(vec2(id, 8.));
    float end = fract(uv.y + k), butt = (1. - smoothstep(.0006, .0022, min(end, 1. - end))) * step(.5, k2);
    float grain = vn2(uv + vec2(0., k), vec2(260., 6.)), fine = vn2(uv + vec2(0., k2), vec2(500., 18.)),
      n = fbm(uv, 6.);
    float knot = smoothstep(.16, .05, cells(uv * vec2(1., .5) + vec2(0., .13), 14.).x) * step(.86, k2);
    float worn = smoothstep(.6, .82, grain * .5 + n * .42 + .3 * smoothstep(.004, 0., edge) * over);
    h = .3 + .42 * over * smoothstep(0., .005, edge) + .1 * grain + .05 * fine - butt * .3 - knot * .06;
    c = vec3(.8 + .2 * k) * (.8 + .28 * n) * (.84 + .22 * grain) * (1. - .16 * knot);
    c = mix(c, vec3(.7, .72, .74), worn * .3); c *= 1. - .6 * butt;
    c *= over > .5 ? mix(.72, 1., smoothstep(0., .003, edge)) : mix(.4, .86, smoothstep(0., .016, edge));
    r = .7 + .22 * worn + .06 * fine; m = over;`},bejmat:{size:1024,bump:2.6,glsl:`
    vec2 g = uv * 20., sq = floor(g), f = fract(g); if (mod(sq.x + sq.y, 2.) > .5) f = f.yx;
    float row = floor(f.y * 3.), v = fract(f.y * 3.), k = h12(sq + row * 7.3 + 2.), k2 = h12(sq * 1.7 + row * 3.1 + 5.);
    float grit = fbm(uv, 150.), n = fbm(uv, 6.), chip = (fbm(uv + .3, 90.) - .5) * .05;
    float edge = min(min(f.x, 1. - f.x), min(v, 1. - v) / 3.) + chip, face = smoothstep(.014, .05, edge);
    h = face * (.5 + .2 * k) + .16 * grit;
    c = mix(vec3(.36, .152, .082), vec3(.53, .285, .172), k) * mix(.8, 1.12, k2) * (.78 + .36 * n) * (.86 + .26 * grit);
    c = k2 > .9 ? c * vec3(.62, .56, .54) : c; c = mix(vec3(.4, .31, .23) * (.66 + .4 * n), c, face);
    r = mix(.96, .4 + .26 * n + .12 * k, face); m = face;`},pise:{size:1024,bump:3.6,glsl:`
    float n = fbm(uv, 5.), grit = fbm(uv, 100.), mid = fbm(uv + .3, 22.), lift = fract(uv.y * 2. + (mid - .5) * .02);
    vec3 net = cells(uv + (vec2(fbm(uv, 14.), fbm(uv + .5, 14.)) - .5) * .09, 6.), peb = cells(uv, 74.);
    float line = 1. - smoothstep(.004, .022, min(lift, 1. - lift));
    float crack = (1. - smoothstep(.002, .012, net.y - net.x)) * smoothstep(.52, .66, fbm(uv + .6, 4.));
    float stone = smoothstep(.34, .16, peb.x) * step(.8, peb.z), pit = smoothstep(.6, .78, fbm(uv + .8, 46.));
    h = .5 + .22 * n + .2 * grit - line * .2 - crack * .3 + stone * .12 - pit * .16;
    c = vec3(.9, .87, .83) * (.7 + .4 * n) * (.82 + .32 * mid) * (.88 + .2 * grit);
    c *= (1. - .25 * line) * (1. - .45 * crack) * (1. - .22 * pit); c = mix(c, vec3(.86, .84, .8) * (.7 + .3 * peb.z),
    stone * .35);
    r = .95; m = line;`},carpet:{size:512,bump:4,glsl:`
    vec2 q = uv * vec2(64., 64.); q.x += mod(floor(q.y), 2.) * .5; vec2 f = fract(q) - .5;
    float loop = smoothstep(.62, .1, length(f * vec2(1., 1.25))), n = fbm(uv, 9.), k = h12(mod(floor(q), 64.));
    h = loop * (.7 + .3 * k); c = vec3(.86) * (.62 + .44 * loop) * (.8 + .3 * n) * (.88 + .2 * k); r = .98; m = loop;`},grain:{size:256,bump:0,raw:"gl_FragColor = vec4(fbm(uv, 4.), fbm(uv + .43, 12.), cells(uv, 16.).x, h12(floor(uv * 256.)));"}},q1="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }";function Lr(n,e,t,i){let r=new Tt({vertexShader:q1,fragmentShader:t,uniforms:i,depthTest:!1,depthWrite:!1}),a=new at(new Hn(2,2),r),s=new yi;a.frustumCulled=!1,s.add(a);let o=n.getRenderTarget();n.setRenderTarget(e),n.render(s,new tr),n.setRenderTarget(o),r.dispose(),a.geometry.dispose()}function m0(n,e,t=null){let i=Math.min(8,n.capabilities.getMaxAnisotropy()),r=[],a={},s=`varying vec2 vUv; ${Dl}${j1}`;function o(h,d){let u=new on(h,h,{wrapS:Wa,wrapT:Wa,minFilter:Er,generateMipmaps:!0,depthBuffer:!1,anisotropy:i,colorSpace:d});return r.push(u),u}function l(h){let d=e?Math.min(512,h.size):h.size;if(h.raw){let v=o(h.size,Fn);return Lr(n,v,`${s} void main() { vec2 uv = vUv; ${h.raw} }`,{}),v.texture}let u=`${s} void surf(vec2 uv, out float h, out vec3 c, out float r, out float m) { ${h.glsl} }`,p=o(d,yt),f=o(d,Fn);return Lr(n,p,`${u} void main() { float h, r, m; vec3 c; surf(vUv, h, c, r, m); gl_FragColor = vec4(c, r); }`,{}),Lr(n,f,`${u} void main() {
      float h, hx, hy, r, m, q; vec3 c; vec2 e = vec2(1. / ${d}., 0.);
      surf(vUv + e, hx, c, r, q); surf(vUv + e.yx, hy, c, r, q); surf(vUv, h, c, r, m);
      vec3 n = normalize(vec3((h - hx) * ${h.bump.toFixed(1)}, (h - hy) * ${h.bump.toFixed(1)}, 1.));
      gl_FragColor = vec4(n.xy * .5 + .5, h, m); }`,{}),{map:p.texture,relief:f.texture}}let c={has:h=>h in a,make:h=>l({size:1024,bump:3,...h}),dispose:()=>r.forEach(h=>h.dispose())};for(let h of Object.keys(Lp))Object.defineProperty(c,h,{enumerable:!0,get:()=>a[h]||=t&&t.has(h)?t[h]:l(Lp[h])});return c}var Y1=28,Z1=600,g0=9,K1=2,J1=1,$1=.14;function Ip(n){let e=new Map,t=new Float64Array(16),i=new U,r=new U,a=new je,s=new Rr,o=0,l=null,c=0;function h(g){if(g!==l||Math.abs(g.projectionMatrix.elements[5])>c*1.2)return!1;for(let b=0;b<8;b++){r.set(b&1?1:-1,b&2?1:-1,b&4?1:-1).applyMatrix4(g.projectionMatrixInverse).applyMatrix4(g.matrixWorld);for(let _=0;_<16;_+=4)if(t[_]*r.x+t[_+1]*r.y+t[_+2]*r.z+t[_+3]<0)return!1}return!0}function d(g){if(a.copy(g.projectionMatrix),l=g,c=Math.abs(a.elements[5]),g.isPerspectiveCamera)for(let b of[0,5])a.elements[b]=Math.sign(a.elements[b])/Math.tan(Math.min(1.45,Math.atan(1/Math.abs(a.elements[b]))+$1));s.setFromProjectionMatrix(a.multiply(g.matrixWorldInverse));for(let b=0;b<4;b++){let{normal:_,constant:M}=s.planes[b];t.set([_.x,_.y,_.z,M+(g.isPerspectiveCamera?J1:K1)],b*4)}i.setFromMatrixColumn(g.matrixWorld,2).negate(),o++}let u=(g,b)=>new Gn(new g.array.constructor(b*g.itemSize),g.itemSize,g.normalized).setUsage(vp);function p(g){let b=g.geometry,_=g.instanceMatrix.count,M=Object.keys(b.attributes).filter(C=>b.attributes[C].isInstancedBufferAttribute),S=b;if(M.length){S=new st,S.index=b.index;for(let C in b.attributes)S.attributes[C]=M.includes(C)?u(b.attributes[C],_):b.attributes[C]}b.boundingSphere||b.computeBoundingSphere();let A=new Ni(S,g.material,0);A.instanceMatrix=u(g.instanceMatrix,_),g.instanceColor&&(A.instanceColor=u(g.instanceColor,_)),A.frustumCulled=A.matrixAutoUpdate=!1,A.raycast=()=>{},A.matrixWorld.copy(g.matrixWorld),g.add(A);let L=[[g.instanceMatrix,A.instanceMatrix],...g.instanceColor?[[g.instanceColor,A.instanceColor]]:[],...M.map(C=>[b.attributes[C],S.attributes[C]])];return{mesh:g,view:A,own:M,pairs:L,room:_,sinks:b.attributes.aSink||null,seen:L.map(()=>-1),ids:new Uint32Array(_),shown:-1,n:-1,placed:-1,round:-1,sunk:-1,cells:0,near:[],list:[]}}function f(g){let b=e.get(g);if(e.delete(g),!!b&&(g.remove(b.view),b.view.dispose(),b.own.length)){let _=b.view.geometry;_.index=null;for(let M in _.attributes)b.own.includes(M)||delete _.attributes[M];_.dispose()}}function v(g,b){let _=g.mesh.instanceMatrix.array,M=g.mesh.matrixWorld.elements,{center:S,radius:A}=g.mesh.geometry.boundingSphere,L=g.balls?.length>=b*4?g.balls:new Float32Array(b*4),C=M[0]!==1||M[5]!==1||M[10]!==1||M[12]!==0||M[13]!==0||M[14]!==0,O=C?g.mesh.matrixWorld.getMaxScaleOnAxis():1;for(let T=0,k=0;T<b;T++,k+=16){let D=_[k]*S.x+_[k+4]*S.y+_[k+8]*S.z+_[k+12],q=_[k+1]*S.x+_[k+5]*S.y+_[k+9]*S.z+_[k+13],he=_[k+2]*S.x+_[k+6]*S.y+_[k+10]*S.z+_[k+14];C&&(r.set(D,q,he).applyMatrix4(g.mesh.matrixWorld),{x:D,y:q,z:he}=r);let Q=Math.max(_[k]*_[k]+_[k+1]*_[k+1]+_[k+2]*_[k+2],_[k+4]*_[k+4]+_[k+5]*_[k+5]+_[k+6]*_[k+6],_[k+8]*_[k+8]+_[k+9]*_[k+9]+_[k+10]*_[k+10]);L[T*4]=D,L[T*4+1]=q,L[T*4+2]=he,L[T*4+3]=Math.sqrt(Q)*A*O}g.n=b,g.balls=L,g.cells=b,g.order=g.from=null,b>Z1&&m(g,b)}function m(g,b){let _=g.balls,M=new Float64Array(b),S=new Uint32Array(b),A=g.sinks?.array;for(let O=0;O<b;O++)S[O]=O,M[O]=_[O*4+3]>g0?-1-O:(((A?A[O]:-1)+1)*1024+Math.floor(_[O*4]/g0)+512)*1024+Math.floor(_[O*4+2]/g0)+512;S.sort((O,T)=>M[O]-M[T]);let L=[],C=[];for(let O=0;O<b;){let T=O,k=[1e9,1e9,1e9],D=[-1e9,-1e9,-1e9];for(L.push(O);T<b&&M[S[T]]===M[S[O]];T++)for(let te=0,V=S[T]*4;te<3;te++)k[te]=Math.min(k[te],_[V+te]),D[te]=Math.max(D[te],_[V+te]);let[q,he,Q]=k.map((te,V)=>(te+D[V])/2),ee=0;for(let te=O;te<T;te++){let V=S[te]*4;ee=Math.max(ee,Math.hypot(_[V]-q,_[V+1]-he,_[V+2]-Q)+_[V+3])}C.push(q,he,Q,ee),O=T}L.push(b),g.cells=L.length-1,g.from=Uint32Array.from(L),g.order=S,g.balls=Float32Array.from(C)}function y(g){let{balls:b,near:_,list:M,ids:S,order:A,from:L}=g,C=g.sinks?.array;M.length=0;for(let D=0,q=0;D<g.cells;D++,q+=4){let he=b[q],Q=b[q+2],ee=b[q+3],te=C?C[A?A[L[D]]:D]:-1,V=b[q+1]-(te>=0?n.data[Math.round(te)]:0);t[0]*he+t[1]*V+t[2]*Q+t[3]<-ee||t[4]*he+t[5]*V+t[6]*Q+t[7]<-ee||t[8]*he+t[9]*V+t[10]*Q+t[11]<-ee||t[12]*he+t[13]*V+t[14]*Q+t[15]<-ee||(_[D]=i.x*he+i.y*V+i.z*Q-ee,M.push(D))}M.sort((D,q)=>_[D]-_[q]);let O=0,T=!1,k=D=>{S[O]!==D&&(S[O]=D,T=!0),O++};for(let D of M)if(A)for(let q=L[D];q<L[D+1];q++)k(A[q]);else k(D);return T||=O!==g.shown,g.shown=O,T}function x(g){let{mesh:b,view:_,ids:M}=g,S=Math.min(b.count,g.room),A=b.instanceMatrix.version!==g.placed||S!==g.n,L=g.sinks&&n.version()!==g.sunk,C=!1;_.material=b.material,_.renderOrder=b.renderOrder,A&&(v(g,S),g.placed=b.instanceMatrix.version),(A||L||g.round!==o)&&(C=y(g),g.round=o,g.sinks&&(g.sunk=n.version())),g.pairs.forEach(([O,T],k)=>{if(!C&&g.seen[k]===O.version)return;g.seen[k]=O.version;let D=O.array,q=T.array,he=O.itemSize;for(let Q=0,ee=0;Q<g.shown;Q++)for(let te=0,V=M[Q]*he;te<he;te++)q[ee++]=D[V++];T.clearUpdateRanges(),T.addUpdateRange(0,g.shown*he),T.needsUpdate=!0}),_.count=g.shown,_.visible=g.shown>0}return{sees(g,b,_,M){for(let S=0;o&&S<16;S+=4)if(t[S]*g+t[S+1]*b+t[S+2]*_+t[S+3]<-M)return!1;return!0},watch(g){g.layers.set(Y1),e.set(g,null),g.addEventListener("dispose",()=>f(g))},close:f,look(g){h(g)||d(g),e.forEach((b,_)=>{!_.parent||!_.visible||(b||e.set(_,b=p(_)),x(b))})}}}var Dp=`
varying vec3 vWorld, vWorldN;
uniform vec3 uSunDir, uProbe, uBoxMin, uBoxMax, uSkyLight, uTexel, uBounce;
uniform highp sampler2DShadow uFarMap, uNearMap, uMoverMap; uniform float uFarStep;
uniform mat4 uFarMat, uNearMat, uMoverMat;
uniform sampler2D uField, uLamps, uGrain, uRoom, uRoomLamps, uRoomLampDir;
uniform vec4 uFieldRect, uRoomRect;
uniform float uNight, uDark, uLamp, uLitShare, uTime, uMoonKey, uOpenSun, uToScreen;
${Dl}
vec3 stN, stNormal, stGlow = vec3(0.);
float stRough = .8, stMetal = 0., stSelf = 1., stGloss = 0., stAO = 1., stSun = 1., stCavity = 1., stIn = 0.;
vec4 field(vec2 p) { return texture2D(uField, (p - uFieldRect.xy) * uFieldRect.zw); }
float shadowTap(highp sampler2DShadow map, vec3 c, float texel) {
  if (any(lessThan(c, vec3(.002))) || any(greaterThan(c, vec3(.998)))) return 1.;
  float s = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += texture(map, vec3(c.xy + vec2(x, y) * texel, c.z));
  return s / 9.;
}
// mirror the surroundings from where this point stands, not from the probe
vec3 stMirror(vec3 d) {
  if (any(lessThan(vWorld, uBoxMin)) || any(greaterThan(vWorld, uBoxMax))) return d;
  vec3 m = max((uBoxMax - vWorld) / d, (uBoxMin - vWorld) / d);
  return normalize(vWorld + d * min(min(m.x, m.y), m.z) - uProbe);
}
vec4 stRoom; vec2 stRoomAt;
void stLight() {
  float up = step(.5, stN.y);
  vec4 f = field(vWorld.xz + stN.xz * .5);
  stAO = mix(mix(f.r, 1., smoothstep(0., 15., vWorld.y - f.g)), f.r, up);
  float sharp = 0.;
#ifdef STAGE_ROOM
  stRoomAt = (vWorld.xz + stN.xz * .1 - uRoomRect.xy) * uRoomRect.zw;
  vec2 rim = min(stRoomAt, 1. - stRoomAt) / uRoomRect.zw;
  stIn = smoothstep(0., 1.2, min(rim.x, rim.y)) * step(vWorld.y, 5.);
  if (stIn > 0.) {
    stRoom = texture2D(uRoom, stRoomAt);
                             // r on top of things, g on the floor below, b how high things reach
    float flat_ = vWorld.y < stRoom.b - .06 ? stRoom.g : stRoom.r;
    stAO *= mix(1., mix(mix(stRoom.g, 1., smoothstep(0., 1.25, vWorld.y)), flat_, up), stIn);
  }
  vec3 near = (uNearMat * vec4(vWorld + stN * .024, 1.)).xyz;
  if (all(greaterThan(near.xy, vec2(.003))) && all(lessThan(near, vec3(.997)))) { sharp = 1.;
  stSun = shadowTap(uNearMap, near, uTexel.y); }
#endif
  vec4 from = vec4(vWorld + stN * .055, 1.);
  // the flatter the sun falls on a wall, the further from it the wide map is asked, or its grid shows on the plaster
  float grazing = step(abs(stN.y), .5) * smoothstep(.7, .15, dot(stN, uSunDir));
  if (sharp < .5) stSun = shadowTap(uFarMap, (uFarMat * vec4(vWorld + stN * uFarStep * (1. + 2.4 * grazing),
    1.)).xyz, uTexel.x);
  stSun *= stSelf * shadowTap(uMoverMap, (uMoverMat * from).xyz, uTexel.z);
#ifndef STAGE_AFAR
  stSun *= uOpenSun;
#endif
  stAO *= stCavity;
}
vec3 stLampLight() {
  vec2 at = (vWorld.xz - uFieldRect.xy) * uFieldRect.zw, out_ = stN.xz * uFieldRect.zw;
  // a wall also faces the lamps on the other side of the pavement
  vec3 l = max(texture2D(uLamps, at + out_ * .7).rgb, texture2D(uLamps, at + out_ * 1.9).rgb);
  // less and less on a wall the higher one looks, in full on what lies about, and a little of it comes back up from the
  // ground: with a hard edge there, a chin in its own shade looks like a beard
  float side = mix(.55 * smoothstep(7., 1.5, vWorld.y), step(vWorld.y, 2.4), smoothstep(.25, .75, stN.y));
  return l * uNight * side * mix(.45, 1., smoothstep(-.9, .05, stN.y)) * stCavity;
}
`,_0=tt,x0="getDirectionalLightInfo( directionalLight, directLight );";_0.lights_fragment_begin.includes(x0)||console.error("[stage] three.js changed its light loop: shadows are off");var Q1=_0.lights_fragment_begin.replace(x0,`${x0}
    directLight.color *= UNROLLED_LOOP_INDEX == 0 ? mix(stSun, stAO, uMoonKey) * 1.28 : UNROLLED_LOOP_INDEX == 2 ? mix(stAO, stSun, uMoonKey) : stAO * .7;`),ev=_0.envmap_physical_pars_fragment.replace("vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );","vec4 envMapColor = textureCubeUV( envMap, stMirror( reflectVec ), roughness );"),tv=`
  reflectedLight.directDiffuse += stLampLight() * BRDF_Lambert(material.diffuseColor);
#ifdef STAGE_ROOM
  if (stIn * uLamp > .001) {                                       // office lamps: how much arrives, and mostly from where
    vec3 flux = texture2D(uRoomLamps, stRoomAt).rgb * uLamp * stIn, to = texture2D(uRoomLampDir, stRoomAt).xyz;
    if (stN.y > .5 && vWorld.y < stRoom.b - .06) flux *= .22;
    float facing = dot(stNormal, to), sheen = max(facing, 0.);
    reflectedLight.directDiffuse += flux * (max(0., facing * .85 + .15) * mix(.45, 1., stCavity)) *
    BRDF_Lambert(material.diffuseColor);
    if (sheen > .02) reflectedLight.directSpecular += flux * sheen * stCavity * BRDF_GGX(normalize((viewMatrix *
    vec4(to, 0.)).xyz), geometryViewDir, normal, material);
  }
  irradiance *= mix(vec3(1.), uBounce, stIn * (.5 - .5 * stNormal.y));
#endif
  // light bounced off sunlit walls and paving takes the edge off the blue of the sky
  { float level = dot(irradiance, vec3(.3, .6, .1));
  irradiance = mix(irradiance, level * vec3(1.05, 1., .93), .7) * .82; }
`,Np=`
#if defined( TONE_MAPPING )
  if (uToScreen > .5) gl_FragColor.rgb = toneMapping(gl_FragColor.rgb);
#endif`,Up="if (uToScreen > .5) gl_FragColor = linearToOutputTexel(gl_FragColor);",nv=`
varying vec3 vWorld, vWorldN;
#ifdef STAGE_SINK
  uniform highp sampler2D uSink;
  attribute float aSink;
#endif
`,y0=`
vec4 stPos = vec4(transformed, 1.);
#ifdef USE_INSTANCING
  stPos = instanceMatrix * stPos;
#endif
stPos = modelMatrix * stPos;
#ifdef STAGE_SINK
  if (aSink >= 0.) stPos.y -= texelFetch(uSink, ivec2(int(aSink + .5), 0), 0).r;
#endif
vec4 mvPosition = viewMatrix * stPos;
gl_Position = projectionMatrix * mvPosition;
`,v0=`
#ifdef STAGE_SINK
  uniform highp sampler2D uSink;
  attribute float aSink;
#endif
varying vec2 vUv; varying float vHeight;
#include <common>
#include <skinning_pars_vertex>
void main() {
  vUv = uv; vec3 transformed = position;
  #include <skinbase_vertex>
  #include <skinning_vertex>
  ${y0} vHeight = stPos.y;
}
`,kp=2048,iv=16,Op=6,zp=5,Nl=3;function Fp({renderer:n,scene:e,sky:t,W:i,H:r}){let a=t.dome,s=n.getContext(),o=s.getExtension("WEBGL_debug_renderer_info"),l=o?String(s.getParameter(o.UNMASKED_RENDERER_WEBGL)):"",c=/swiftshader|llvmpipe|software/i.test(l)||n.capabilities.maxTextureSize<8192||matchMedia("(pointer: coarse)").matches,h=[],d=ye=>(h.push(ye),ye),u=d(m0(n,c));t.uniforms.uGrain.value=u.grain;let p={x0:-Nl,z0:-Nl,x1:i+Nl,z1:r+Nl};function f(ye,Re){let Ve=d(new on(ye,ye,{format:c0,generateMipmaps:!1}));return Ve.depthTexture=d(new Za(ye,ye,Re)),Ve.depthTexture.compareFunction=gp,Ve.depthTexture.minFilter=Ve.depthTexture.magFilter=On,Ve}let v=f(c?2048:4096,Qa),m=f(c?1024:2048,Pi),y=f(c?512:1536,Qa),x=(ye,Re)=>d(new on(ye,ye,{depthBuffer:!1,type:Di,...Re})),g=c?512:1024,b=x(g),_=x(g),M=x(g),S=x(g/2),A=x(g/2),L={depthBuffer:!0,minFilter:jt,magFilter:jt},C=d(new Ds(c?128:256,{type:Di,generateMipmaps:!0,minFilter:Er}));C.isXRRenderTarget=!0,C.texture.colorSpace=yt;let O=new Is(.5,400,C),T=d(new Ya(n)),k=new Float32Array(kp),D=d(new Ka(k,kp,1,c0,Qn));D.needsUpdate=!0;let q={uSunDir:{value:new U(.4,.8,.45)},uSkyLight:{value:new He(.3,.35,.4)},uBounce:{value:new He(1,1,1)},uProbe:{value:new U(i/2,3.4,r/2)},uBoxMin:{value:new U(1,1,1)},uBoxMax:{value:new U(-1,-1,-1)},uFarMap:{value:v.depthTexture},uFarStep:{value:.055},uFarMat:{value:new je},uNearMap:{value:m.depthTexture},uNearMat:{value:new je},uMoverMap:{value:y.depthTexture},uMoverMat:{value:new je},uTexel:{value:new U(1/v.width,1/m.width,1/y.width)},uField:{value:b.texture},uFieldRect:{value:new mt(0,0,1,1)},uLamps:{value:_.texture},uGrain:{value:u.grain},uRoom:{value:M.texture},uRoomLamps:{value:S.texture},uRoomLampDir:{value:A.texture},uRoomRect:{value:new mt(p.x0,p.z0,1/(p.x1-p.x0),1/(p.z1-p.z0))},uNight:{value:0},uDark:{value:0},uLamp:{value:0},uLitShare:{value:.1},uTime:{value:0},uMoonKey:{value:0},uOpenSun:{value:1},uToScreen:t.uniforms.uToScreen,uSink:{value:D}},he=null;function Q(ye,Re){let Ve=ye.replace("#include <envmap_physical_pars_fragment>",ev).replace("#include <lights_fragment_begin>",`stLight();
${Q1}
${tv}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
iblIrradiance *= .3;`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= stAO;
        reflectedLight.indirectSpecular *= mix(1., min(1., stAO * 1.5), clamp(roughnessFactor * 1.4 + .15, 0., 1.));`).replace("#include <tonemapping_fragment>",Np).replace("#include <colorspace_fragment>",Up);return Re?Re(Ve):Ve}function ee(ye,Re){let Ve=new _i({side:ye.side??Ii});return ye.vertexColors&&(Ve.vertexColors=!0),ye.setup&&ye.setup(Ve),Ve.forceSinglePass=!0,Ve.envMap=he,Ve.defines={...Ve.defines,...ye.sink?{STAGE_SINK:""}:{},...ye.room?{STAGE_ROOM:""}:{},...ye.afar?{STAGE_AFAR:""}:{},...ye.defines},Ve.customProgramCacheKey=()=>"stage-"+ye.key,Ve.onBeforeCompile=Ke=>{Object.assign(Ke.uniforms,q,ye.uniforms),Ke.vertexShader=Ke.vertexShader.replace("#include <common>",`#include <common>
${nv}${ye.vertexPars||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${ye.vertex||""}`).replace("#include <project_vertex>",`${y0}
vWorld = stPos.xyz;`).replace("#include <worldpos_vertex>","vec4 worldPosition = stPos; vWorldN = inverseTransformDirection(transformedNormal, viewMatrix);"),ye.color&&(Ke.vertexShader=Ke.vertexShader.replace("#include <color_vertex>",ye.color)),Ke.fragmentShader=Q(Ke.fragmentShader,Qe=>Qe.replace("#include <common>",`#include <common>
${Dp}${ye.fragmentPars||""}`).replace("#include <map_fragment>",`
          stN = normalize(vWorldN) * (gl_FrontFacing ? 1. : -1.); stNormal = stN;
          ${ye.surface}`).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(stRough, .03, 1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor = stMetal;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(stNormal, 0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance = stGlow;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
          material.specularColor = mix(material.specularColor, vec3(.16), stGloss);`).replace("#include <opaque_fragment>",`${ye.light||""}
#include <opaque_fragment>
${ye.finish||""}`))},Re.push(Ve),Ve}function te({key:ye,map:Re,sink:Ve=!1,uniforms:Ke={},vertexPars:Qe="",vertex:R="",lamps:J=""},B){let fe=new Tt({lights:!0,fog:!0,side:ir,defines:{...Ve?{STAGE_SINK:""}:{}},uniforms:{...u0.merge([Oe.lights,Oe.fog]),...q,uLeaf:{value:Re},...Ke},vertexShader:`
        #include <common>
        #include <lights_pars_begin>
        #include <fog_pars_vertex>
        #ifdef STAGE_SINK
          uniform highp sampler2D uSink;
          attribute float aSink;
        #endif
        uniform highp sampler2DShadow uMoverMap; uniform float uFarStep; uniform mat4 uFarMat, uMoverMat;
        uniform sampler2D uField, uLamps; uniform vec4 uFieldRect;
        uniform vec3 uSunDir, uSkyLight; uniform float uNight, uDark, uMoonKey, uOpenSun, uTime;
        varying vec2 vLeaf; varying vec3 vSoft, vSunny, vSheen, vGloss, vFar;
        ${Qe}
        void main() {
          vec3 transformed = position, dye = vec3(1.); float open = 1., thin = 1., lampLit = 1.; vLeaf = uv;
          ${R}
          ${y0}
          mat3 turn = mat3(modelMatrix);
          #ifdef USE_INSTANCING
            turn = turn * mat3(instanceMatrix);
          #endif
          vec3 at = stPos.xyz, n = normalize(turn * normal), nv = normalize((viewMatrix * vec4(n, 0.)).xyz);
          vec4 from = vec4(at + n * uFarStep, 1.);
          vec4 f = texture2D(uField, (at.xz + n.xz * .5 - uFieldRect.xy) * uFieldRect.zw);
          float up = step(.5, n.y), sees = mix(mix(f.r, 1., smoothstep(0., 15., at.y - f.g)), f.r, up) * open, clear_ =
          1.;
          vec3 m = (uMoverMat * from).xyz;
          if (all(greaterThan(m, vec3(.002))) && all(lessThan(m, vec3(.998)))) clear_ = texture(uMoverMap, m);
          clear_ *= uOpenSun;
          vFar = (uFarMat * from).xyz;
          vec3 l[3]; for (int i = 0; i < 3; i++) l[i] = directionalLights[i].color * max(0., dot(nv,
          directionalLights[i].direction));
          l[0] *= 1.28;
          vec3 through = vec3(1.15, 1.2, .5) * directionalLights[0].color * (.12 + .3 * thin * max(0., -dot(n,
          uSunDir))) * .25;      // sun coming through from behind
          vSunny = dye * (mix(l[0], l[2], uMoonKey) * RECIPROCAL_PI + through) * clear_;
          vec3 sky_ = ambientLightColor + getHemisphereLightIrradiance(hemisphereLights[0], nv);
          sky_ = mix(sky_, dot(sky_, vec3(.3, .6, .1)) * vec3(1.05, 1., .93), .7) * (.82 + uDark * vec3(9.4, 7.6,
          9.4));   // after dark the screen's curve makes leaves plain black, or a loud green
          vec3 lamp = texture2D(uLamps, (at.xz + n.xz * .7 - uFieldRect.xy) * uFieldRect.zw).rgb * uNight * mix(.55 *
          smoothstep(7., 1.5, at.y), step(at.y, 2.4), up) * step(-.5, n.y) * open * lampLit;
          ${J}
          vec3 around = uSkyLight * 1.4;
          vSoft = dye * ((mix(l[2], l[0], uMoonKey) * sees + l[1] * sees * .7 + sky_ * sees + lamp) * RECIPROCAL_PI +
          around * .3 * sees);
          // the shine of a leaf, as rough as leaves are (.62): the sun's, then the sky's
          vec3 v = isOrthographic ? vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) :
          normalize(cameraPosition - at), h = normalize(v + uSunDir);
          float nl = max(0., dot(n, uSunDir)), nw = max(0., dot(n, v)), nh = max(0., dot(n, h)), d = nh * nh * -.8522 +
          1.;
          float shine = .1478 / (PI * d * d) * .5 / max(nl * sqrt(.1478 + .8522 * nw * nw) + nw * sqrt(.1478 + .8522 *
          nl * nl), .001) * (.04 + .96 * pow(1. - max(0., dot(v, h)), 5.)) * nl;
          vGloss = shine * clear_ * mix(directionalLights[0].color * 1.28, directionalLights[2].color, uMoonKey);
          float bent = min(.1444, exp2(-9.28 * nw)) * .38 + .0162;
                              // how much more it shines seen edge on
          vSheen = uSkyLight * 1.28 * mix(.4, 1., smoothstep(-.3, .5, reflect(-v, n).y)) * (.04 * (.6854 - 1.04 *
          bent) + 1.04 * bent - .0264) * min(1., sees * 1.5);
          #include <fog_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <fog_pars_fragment>
        uniform highp sampler2DShadow uFarMap; uniform sampler2D uLeaf; uniform float uToScreen;
        varying vec2 vLeaf; varying vec3 vSoft, vSunny, vSheen, vGloss, vFar;
        void main() {
          vec4 leaf = texture2D(uLeaf, vLeaf);
          float edge = clamp((leaf.a - .42) / max(fwidth(leaf.a), .0001) + .5, 0., 1.);
          if (edge < .02) discard;
          float lit = all(greaterThan(vFar, vec3(.002))) && all(lessThan(vFar, vec3(.998))) ? texture(uFarMap, vFar) :
          1.;
          gl_FragColor = vec4(leaf.rgb * (vSoft + vSunny * lit) + vGloss * lit + vSheen, edge);
          ${Np}
          ${Up}
          #include <fog_fragment>
        }`});return fe.alphaToCoverage=!0,fe.customProgramCacheKey=()=>"stage-"+ye,B.push(fe),fe}let V=new WeakSet;function ne(ye){if(!ye||!ye.isMeshStandardMaterial||V.has(ye))return ye;V.add(ye),ye.envMap=he,ye.defines={...ye.defines,STAGE_ROOM:""};let Re=ye.onBeforeCompile,Ve=ye.customProgramCacheKey();return ye.customProgramCacheKey=()=>"staged-"+Ve,ye.onBeforeCompile=(Ke,Qe)=>{Re&&Re.call(ye,Ke,Qe),Object.assign(Ke.uniforms,q),Ke.vertexShader=Ke.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld, vWorldN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
          vec4 stPos = vec4(transformed, 1.);
          #ifdef USE_INSTANCING
            stPos = instanceMatrix * stPos;
          #endif
          vWorld = (modelMatrix * stPos).xyz; vWorldN = inverseTransformDirection(transformedNormal, viewMatrix);`),Ke.fragmentShader=Q(Ke.fragmentShader,R=>R.replace("#include <common>",`#include <common>
${Dp}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          stN = normalize(vWorldN) * (gl_FrontFacing ? 1. : -1.); stNormal = inverseTransformDirection(normal, viewMatrix);`))},ye.needsUpdate=!0,ye}let _e=Ip({data:k,version:()=>D.version});e.onBeforeRender=(ye,Re,Ve)=>_e.look(Ve);let P=new yi,I=new yi,K=new yi;P.matrixWorldAutoUpdate=I.matrixWorldAutoUpdate=K.matrixWorldAutoUpdate=!1,K.children=[];let de={};function Z(ye,Re){let Ve=(ye?"s":"")+(Re?Re.uuid:"");return de[Ve]||(de[Ve]=new Tt({uniforms:{uSink:q.uSink,uCut:{value:Re||null}},defines:ye?{STAGE_SINK:""}:{},vertexShader:v0,side:ir,colorWrite:!1,fragmentShader:Re?"varying vec2 vUv; uniform sampler2D uCut; void main() { if (texture2D(uCut, vUv).a < .4) discard; gl_FragColor = vec4(1.); }":"varying vec2 vUv; void main() { gl_FragColor = vec4(1.); }"})),de[Ve]}let me=d(new Tt({vertexShader:v0,side:ir,fragmentShader:"varying float vHeight; void main() { gl_FragColor = vec4(vHeight, 0., 0., 1.); }"}));function ie(ye,Re,{mover:Ve=!1,sink:Ke=!1,cutout:Qe=null,solid:R=!Qe}={}){let J=Z(Ke,Qe),B=Re.isInstancedMesh?new Ni(Re.geometry,J,Re.count):new(Re.isSkinnedMesh?Cr:at)(Re.geometry,J);return Re.isInstancedMesh?B.instanceMatrix=Re.instanceMatrix:Re.isSkinnedMesh&&(B.skeleton=Re.skeleton,B.bindMode=Re.bindMode,B.boundingSphere=Re.boundingSphere),Re.updateWorldMatrix(!0,!1),B.matrixWorld.copy(Re.matrixWorld),B.matrixAutoUpdate=!1,B.frustumCulled=!1,R&&B.layers.enable(Op),(Ve?ye.movers:ye.fixed).add(B),be=!0,Re.isInstancedMesh&&(_e.watch(Re),ye.cropped.add(Re),Re.addEventListener("dispose",()=>ye.cropped.delete(Re))),B}function $(ye,Re,{sink:Ve=!1}={}){let Ke=new at(Re.geometry,new Tt({uniforms:{uSink:q.uSink},defines:Ve?{STAGE_SINK:""}:{},vertexShader:v0,fragmentShader:"void main() { gl_FragColor = vec4(1.); }",side:Re.material.side,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));return Ke.renderOrder=-1e3,Ke.frustumCulled=Re.frustumCulled,Ke.raycast=()=>{},Re.add(Ke),ye.push(Ke.material),Re}let ce=0;function ve(ye){ye.traverse(Re=>{Re.isMesh&&([].concat(Re.material).forEach(ne),Re.castShadow&&Re.layers.enable(zp))})}function N(ye,Re){let Ve=n.getRenderTarget(),Ke=n.autoClear,Qe=new He,R=n.getClearAlpha();n.getClearColor(Qe),n.setClearColor(0,0),n.setRenderTarget(ye),n.autoClear=!0,Re(),n.autoClear=Ke,n.setClearColor(Qe,R),n.setRenderTarget(Ve)}let w=new nr(-1,1,1,-1,1,500),Y=new U,H=new je;function F(ye,Re,Ve,Ke,Qe,R,J){let B=(ye.x0+ye.x1)/2,fe=(ye.z0+ye.z1)/2,pe=q.uSunDir.value;w.position.set(B,0,fe).addScaledVector(pe,200),w.lookAt(B,0,fe),w.updateMatrixWorld();let E=1e9,z=-1e9,G=1e9,X=-1e9,W=1e9,oe=-1e9;for(let ge=0;ge<8;ge++)Y.set(ge&1?ye.x1:ye.x0,ge&2?Ve:Re,ge&4?ye.z1:ye.z0).applyMatrix4(w.matrixWorldInverse),E=Math.min(E,Y.x),z=Math.max(z,Y.x),G=Math.min(G,Y.y),X=Math.max(X,Y.y),W=Math.min(W,-Y.z),oe=Math.max(oe,-Y.z);W-=Math.max(0,Ke-Ve)/Math.max(.16,pe.y),Object.assign(w,{left:E,right:z,top:X,bottom:G,near:W-1,far:oe+1}),w.updateProjectionMatrix();let Se=J?Math.max(1,Math.max(z-E,X-G)/J/.06):1;return H.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5-R*Se/(w.far-w.near),0,0,0,1),Qe.multiplyMatrices(H,w.projectionMatrix).multiply(w.matrixWorldInverse),Se}let re=new nr(-1,1,1,-1,1,600);function ue(ye,Re,Ve){let Ke=new on(Re,Re,{type:Di,...L}),Qe=ye.x1-ye.x0,R=ye.z1-ye.z0,J=k.slice();return k.fill(0),D.needsUpdate=!0,Object.assign(re,{left:-Qe/2,right:Qe/2,top:-R/2,bottom:R/2,near:1,far:600}),re.position.set((ye.x0+ye.x1)/2,300,(ye.z0+ye.z1)/2),re.rotation.set(-Math.PI/2,0,0),re.updateMatrixWorld(),re.updateProjectionMatrix(),re.layers.set(Op),P.overrideMaterial=me,N(Ke,()=>{n.setClearColor(new He(Ve,0,0),1),n.render(P,re)}),P.overrideMaterial=null,k.set(J),D.needsUpdate=!0,Ke}let xe=ye=>({value:new mt(ye.x0,ye.z0,ye.x1-ye.x0,ye.z1-ye.z0)}),le=`
    varying vec2 vUv; uniform highp sampler2D uHeights; uniform vec4 uRect;
    float tall(vec2 p) { return texture2D(uHeights, (p - uRect.xy) / uRect.zw).r; }`;function Ie(){let{bounds:ye,extra:Re}=se,Ve=ue(ye,g,se.low??0);Lr(n,b,`${le} ${Re?Re.pars:""}
      void main() {
        vec2 p = uRect.xy + vUv * uRect.zw; float own = tall(p), sky = 0., b = 0., a = 0.;
        for (int i = 0; i < 16; i++) {
          float t = (float(i) + .5) * .3926991; vec2 d = vec2(cos(t), sin(t)); float slope = 0., s = .3;
          for (int k = 0; k < 14; k++) { slope = max(slope, min(tall(p + d * s) - own, 15.) / s); s = s * 1.28 + .12; }
          sky += 1. / (1. + slope * slope);
        }
        ${Re?Re.code:""}
        gl_FragColor = vec4(mix(.16, 1., pow(sky / 16., 1.15)), own, b, a);
      }`,{uHeights:{value:Ve.texture},uRect:xe(ye),...Re?Re.uniforms:{}}),Ce(_,null,ye,se.lights||[],Ve,0),Ve.dispose()}function Me(){let ye=ue(p,g*2,0);Lr(n,M,`${le}
      void main() {
        vec2 p = uRect.xy + vUv * uRect.zw;
        float own = max(0., tall(p)), top = 0., floor_ = 0., turn = h12(gl_FragCoord.xy) * .39;
        for (int i = 0; i < 16; i++) {
          float t = float(i) * .3926991 + turn; vec2 d = vec2(cos(t), sin(t));
          float slope = 0., low = 0., cover = own > .1 ? 1. : 0., out_ = 0., s = .03;
          for (int k = 0; k < 16; k++) {
            float h = tall(p + d * s); slope = max(slope, min(h - own, 2.6) / s);
            if (cover > .5) { if (h < own - .1) { cover = 0.; out_ = s; } } else low = max(low, min(h, 2.6) / s);
            s = s * 1.24 + .025;
          }
          top += 1. / (1. + slope * slope);
          // under a table top the sky is only what shows past its edge
          float seen = 1. / (1. + low * low);
          if (own > .1) seen = min(seen, cover > .5 ? 0. : own * own / (own * own + out_ * out_) * 1.15);
          floor_ += seen;
        }
        gl_FragColor = vec4(mix(.2, 1., top / 16.), mix(.1, 1., min(1., floor_ / 16.)), own, 1.);
      }`.replace("void main",`${Dl} void main`),{uHeights:{value:ye.texture},uRect:xe(p)}),Ce(S,A,p,Ee,ye,1),ye.dispose()}function Ce(ye,Re,Ve,Ke,Qe,R){let J=Ke.map(E=>new mt(E.x,E.z,E.y,E.power)),B=Ke.map(E=>new He(E.color)),fe=Ke.map(E=>new mt(E.nx||0,E.nz||0,E.half||0,E.spread||0)),pe=40;for(let E of Re?[ye,Re]:[ye])N(E,()=>{n.clear(),n.autoClear=!1;for(let z=0;z<J.length;z+=pe){let G=Math.min(pe,J.length-z),X=new yi,W=new at(new Hn(2,2),new Tt({blending:Rl,blendEquation:Ki,blendSrc:qs,blendDst:qs,depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{uHeights:{value:Qe.texture},uRect:xe(Ve),uL:{value:J.slice(z,z+G)},uC:{value:B.slice(z,z+G)},uD:{value:fe.slice(z,z+G)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`${le} uniform vec4 uL[${G}], uD[${G}]; uniform vec3 uC[${G}];
            void main() {
              vec2 p = uRect.xy + vUv * uRect.zw; float own = max(tall(p), ${R?"0.":"-99."});
              vec4 sum = vec4(0.);
              for (int i = 0; i < ${G}; i++) {
                vec2 d = p - uL[i].xy; float half_ = uD[i].z, r2, h;
                ${R?`h = uL[i].z - own; if (h < .05) continue; r2 = dot(d, d); if (r2 > 90.) continue;
                float open = 1.; for (int k = 1; k < 13; k++) { float t = float(k) / 13.;
                open = min(open, smoothstep(-.12, .1, mix(own, uL[i].z, t) - tall(p - d * t))); }
                vec3 to = vec3(-d.x, h, -d.y) / sqrt(h * h + r2);
                float cone = uD[i].w > 0. ? smoothstep(uD[i].w, uD[i].w * .5, sqrt(r2) / h) : 1.;
                float flux = uL[i].w / (h * h + r2 + .25) * open * cone * smoothstep(90., 30., r2);`:`
                h = uL[i].z;
                if (half_ > 0.) {                                    // a shop window: a strip lighting outwards
                  float out_ = dot(d, uD[i].xy), along = abs(dot(d, vec2(-uD[i].y, uD[i].x)));
                  if (out_ < -.2) continue; along = max(0., along - half_); r2 = out_ * out_ + along * along * 1.6;
                } else r2 = dot(d, d);
                float k = h * h / (h * h + r2), flux = uL[i].w * k * k * smoothstep(120., 40., r2);`}
                sum += ${E===Re?"vec4(to * flux, flux)":"vec4(uC[i] * flux, 0.)"};
              }
              gl_FragColor = ${R?"sum":"vec4(sum.rgb * step(own, uLow), 1.)"};
            }`.replace("void main",R?"void main":"uniform float uLow; void main")}));W.material.uniforms.uLow={value:se?.lit??(se?.low||0)+1.2},W.frustumCulled=!1,X.add(W),n.render(X,new tr),W.material.dispose(),W.geometry.dispose()}});if(Re){let E=new on(Re.width,Re.height,{depthBuffer:!1,type:Di}),z="varying vec2 vUv; uniform sampler2D uFrom; uniform float uDivide; void main() { vec4 s = texture2D(uFrom, vUv); gl_FragColor = uDivide > .5 ? vec4(s.rgb / max(s.a, 1e-4), 1.) : s; }";Lr(n,E,z,{uFrom:{value:Re.texture},uDivide:{value:0}}),Lr(n,Re,z,{uFrom:{value:E.texture},uDivide:{value:1}}),E.dispose()}}let Ne=null,Ze=new Set([a]),De=new at(d(new Hn(i,r)),d(new wl({color:"#4a3324"})));De.rotation.x=-Math.PI/2,De.position.set(i/2,.01,r/2),De.visible=!1,De.raycast=()=>{},e.add(De);function j(){let ye=[],Re=a.position.clone(),Ve=a.visible,Ke=k.slice(),Qe=q.uProbe.value;for(let R of e.children)!Ze.has(R)&&!R.isLight&&R.visible&&(R.visible=!1,ye.push(R));k.fill(0),D.needsUpdate=!0,a.position.copy(Qe),a.visible=De.visible=!0,a.updateMatrixWorld(),O.position.copy(Qe),q.uToScreen.value=0,N(n.getRenderTarget(),()=>O.update(n,e)),q.uToScreen.value=1,Ne=T.fromCubemap(C.texture,Ne),he=Ne.texture,a.position.copy(Re),a.visible=Ve,De.visible=!1,k.set(Ke),D.needsUpdate=!0;for(let R of ye)R.visible=!0}let se=null,Ee=[],be=!0,we=!0,Pe=!1,ke=!0;function nt(ye){se={top:6,low:0,...ye};let Re=se.bounds,Ve=se.probe||[i/2,3.4,r/2];q.uFieldRect.value.set(Re.x0,Re.z0,1/(Re.x1-Re.x0),1/(Re.z1-Re.z0)),q.uProbe.value.set(...Ve),se.box?(q.uBoxMin.value.set(...se.box[0]),q.uBoxMax.value.set(...se.box[1])):(q.uBoxMin.value.set(1,1,1),q.uBoxMax.value.set(-1,-1,-1)),Pe=be=ke=!0}function ae(ye){Ee=ye,we=!0}function Pt(){let ye=[],Re=[],Ve={fixed:new Et,movers:new Et,cropped:new Set},Ke=m0(n,c,u);return Ve.fixed.matrixAutoUpdate=Ve.movers.matrixAutoUpdate=!1,P.add(Ve.fixed),I.add(Ve.movers),{uniforms:q,sky:t.uniforms,sinkData:k,sinkMap:D,lite:c,surfaces:Ke,W:i,H:r,renderer:n,adopt:ne,setPlan:nt,keep:Qe=>(ye.push(Qe),Qe),material:Qe=>ee(Qe,Re),foliage:Qe=>te(Qe,Re),casts:(Qe,R)=>ie(Ve,Qe,R),hides:(Qe,R)=>$(ye,Qe,R),sees:_e.sees,mirror:Qe=>(Ze.add(Qe),ye.push({dispose:()=>Ze.delete(Qe)}),ke=!0,Qe),changed:()=>{be=!0},dispose(){P.remove(Ve.fixed),I.remove(Ve.movers),[...Ve.cropped].forEach(_e.close),Ke.dispose(),ye.forEach(Qe=>Qe.dispose()),Re.forEach(Qe=>Qe.dispose()),be=!0}}}let tn=new U,wt=new U(0,-1,0),Nn=-1e9,un=-1e9,wn=-99,Sn=-1;function ga({ts:ye,hour:Re,night:Ve,lamp:Ke,sunLight:Qe,moonLight:R,skyLight:J}){let B=q,fe=!1;B.uDark.value=Ve,B.uLamp.value=Ke;let{r:pe,g:E,b:z}=B.uSkyLight.value.copy(J.color).multiplyScalar(J.intensity*.42);B.uNight.value=Math.max(Ve,.8*Ke*xp.smoothstep(-(.3*pe+.6*E+.1*z),-.17,-.035));let G=R&&Qe.intensity<.15?R:Qe;return B.uMoonKey.value=G===R?1:0,tn.copy(G.position).sub(G.target.position).normalize(),tn.dot(wt)<.99999&&(be=!0),se?(Pe&&(Ie(),Pe=!1,fe=!0),we&&(Me(),we=!1,fe=!0),be&&ye-Nn>70&&(B.uSunDir.value.copy(tn),wt.copy(tn),B.uFarStep.value=.055*F(se.bounds,se.low,se.top,se.top,B.uFarMat.value,.05,v.width),N(v,()=>n.render(P,w)),F({x0:-1.6,z0:-1.6,x1:i+1.6,z1:r+1.6},0,1.2,se.top,B.uNearMat.value,.012),N(m,()=>n.render(P,w)),Nn=ye,be=!1,fe=!0),(ke||Math.abs(Re-wn)>.2||Math.abs(Ke-Sn)>.4)&&ye-un>350&&(j(),wn=Re,Sn=Ke,un=ye,ke=!1,fe=!0),fe):!1}function gr(ye,Re,Ve){let Ke=c?15:24;F({x0:ye-Ke,x1:ye+Ke,z0:Re-Ke,z1:Re+Ke},se?se.ground??0:0,3,3,q.uMoverMat.value,.03),(ce++%30===0||Ve.some(Qe=>!K.children.includes(Qe)))&&Ve.forEach(ve),K.children=Ve,N(y,()=>{if(n.render(I,w),n.autoClear=!1,K.children.length){for(let Qe of K.children)Qe.updateMatrixWorld();K.overrideMaterial=Z(!1,null),w.layers.set(zp),n.render(K,w),w.layers.set(0)}})}return nt({bounds:p}),j(),{uniforms:q,lite:c,surfaces:u,W:i,H:r,adopt:ne,scope:Pt,setPlan:nt,setLamps:ae,frame:ga,prepare:gr,office:{sinks:iv,data:k,changed:()=>{D.needsUpdate=!0,be=!0}},refreshRoom:()=>{we=!0},refreshMirror:()=>{ke=!0},floorTone:ye=>{De.material.color.set(ye),ke=!0},dispose(){e.onBeforeRender=()=>{},Ne&&Ne.dispose(),Object.values(de).forEach(ye=>ye.dispose()),h.forEach(ye=>ye.dispose())}}}var Ul=[{h:0,zen:"#03060f",mid:"#070e20",hor:"#131c33",sunC:"#22305a",hemiSky:"#121a30",hemiGnd:"#08080f",fog:"#0a0d18",sunI:.04,hemiI:.22,ambI:.05,star:1,cloud:.3},{h:5,zen:"#0a1430",mid:"#1d2a50",hor:"#5b5068",sunC:"#5a4a6a",hemiSky:"#1c2742",hemiGnd:"#0c0c16",fog:"#1a1826",sunI:.12,hemiI:.3,ambI:.07,star:.75,cloud:.4},{h:7,zen:"#2c4f8c",mid:"#8b97b8",hor:"#f3b27c",sunC:"#ffb267",hemiSky:"#5a6e9a",hemiGnd:"#5a4a3a",fog:"#caa07a",sunI:1.2,hemiI:.8,ambI:.22,star:.08,cloud:.6},{h:9,zen:"#2f66b4",mid:"#74a5da",hor:"#cddfee",sunC:"#fff0d2",hemiSky:"#9fc2ee",hemiGnd:"#7a6a54",fog:"#cfe0ee",sunI:1.9,hemiI:1.05,ambI:.3,star:0,cloud:.8},{h:12,zen:"#2a6fc4",mid:"#6cabe4",hor:"#d0e6f5",sunC:"#f8f8fa",hemiSky:"#bfe0ff",hemiGnd:"#8a7a64",fog:"#d2ecff",sunI:2.4,hemiI:1.2,ambI:.35,star:0,cloud:.9},{h:15,zen:"#2c6abc",mid:"#6fa8df",hor:"#cfe2f1",sunC:"#fff2d8",hemiSky:"#b2d6f6",hemiGnd:"#7e6e58",fog:"#cfe6f6",sunI:2.1,hemiI:1.1,ambI:.3,star:0,cloud:.85},{h:18,zen:"#26396e",mid:"#7d6a7e",hor:"#f58a4e",sunC:"#ff8a46",hemiSky:"#5e6190",hemiGnd:"#5a4838",fog:"#c07a52",sunI:1.6,hemiI:1,ambI:.32,star:.12,cloud:.6},{h:20,zen:"#0a1330",mid:"#18264c",hor:"#40425f",sunC:"#4a3a5a",hemiSky:"#1e2844",hemiGnd:"#0e0e18",fog:"#221c2c",sunI:.2,hemiI:.32,ambI:.07,star:.6,cloud:.35},{h:24,zen:"#03060f",mid:"#070e20",hor:"#131c33",sunC:"#22305a",hemiSky:"#121a30",hemiGnd:"#08080f",fog:"#0a0d18",sunI:.04,hemiI:.22,ambI:.05,star:1,cloud:.3}].map(n=>({...n,colors:["zen","mid","hor","sunC","hemiSky","hemiGnd","fog"].map(e=>new He(n[e]))})),Wn={zenith:new He,middle:new He,horizon:new He,sun:new He,hemiSky:new He,hemiGround:new He,fog:new He,sunI:1,hemiI:1,ambI:.2,star:0,cloud:1},rv=[Wn.zenith,Wn.middle,Wn.horizon,Wn.sun,Wn.hemiSky,Wn.hemiGround,Wn.fog];function b0(n){let e=0;for(;e<Ul.length-2&&n>Ul[e+1].h;)e++;let t=Ul[e],i=Ul[e+1],r=Math.max(0,Math.min(1,(n-t.h)/(i.h-t.h)));rv.forEach((a,s)=>a.copy(t.colors[s]).lerp(i.colors[s],r));for(let a of["sunI","hemiI","ambI","star","cloud"])Wn[a]=t[a]+(i[a]-t[a])*r;return Wn}function av(n){return((n.getTime()-Date.UTC(2e3,0,6,18,14))/864e5/29.530588853%1+1)%1}var sv=`
varying vec3 vDir;
uniform vec3 uZenith, uMiddle, uHorizon, uGround, uSunTo, uSunTint, uMoonTo, uMoonLit, uGlow;
uniform vec2 uWave;
uniform float uStars, uClouds, uNight, uLow, uDip, uClock, uToScreen;
uniform sampler2D uGrain;
float h12(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 h22(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33);
return fract((q.xx + q.yz) * q.zy); }
// pinpricks of light, the same few pixels wide however far you zoom
vec3 stars(vec2 uv, float face, float n, float pixel, float rare) {
  vec2 g = (uv * .5 + .5) * n, id = floor(g) + face * 131.;
  float size = pixel * n * .5, k = h12(id + 3.7), mag = pow(k, rare);
  float r = length(fract(g) - .5 - (h22(id) - .5) * .7) / max(size, 1e-5) / (.7 + .55 * mag), twinkle = .8 + .2 *
  sin(uClock * (1.5 + 3. * k) + k * 90.);
  vec3 tint = mix(vec3(1., .8, .62), vec3(.68, .8, 1.), h12(id + 9.1));
  return tint * (smoothstep(1.5, .1, r) * (.045 + 1.3 * mag) + .09 * mag * mag * smoothstep(3.6, 0., r)) * twinkle;
}
float cloudAt(vec2 p) {
  vec2 w = uClock * vec2(.0011, .0005);
  return texture2D(uGrain, p * .047 + w).r * .56 + texture2D(uGrain, p.yx * .151 + w * 2.1 + .37).r * .27 +
  texture2D(uGrain, p * .43 + w * 3.7).g * .12 + texture2D(uGrain, p.yx * 1.3 + w * 5.).g * .05;
}
void main() {
  vec3 d = normalize(vDir); float up = max(d.y, 0.), angle = asin(clamp(up, 0., 1.)) / 1.5707963, sunward = dot(d,
  uSunTo), day = smoothstep(-.07, .04, uSunTo.y);
  vec3 c = mix(uHorizon, uMiddle, 1. - exp(-angle * 6.5)); c = mix(c, uZenith, smoothstep(.08, .95, angle));
  float side = max(dot(normalize(d.xz + 1e-5), normalize(uSunTo.xz + 1e-5)), 0.);
  c += uLow * vec3(1., .36, .1) * exp(-up * 6.) * (.04 + .5 * side * side * side);
  c += uGlow * uNight * (exp(-up * 7.) + .12);

  // night: a faint river of light, the stars, the moon in tonight's phase
  if (uStars > .01 && d.y > -.05) {
    vec3 a = abs(d); float big = max(a.x, max(a.y, a.z)), pixel = length(fwidth(d)) / big * .62; vec2 uv; float face;
    if (a.y == big) { uv = d.xz / big; face = 1. + step(0., d.y); } else if (a.x == big) { uv = d.yz / big;
    face = 3. + step(0., d.x); } else { uv = d.xy / big; face = 5. + step(0., d.z); }
    float river = dot(d, normalize(vec3(.42, .38, -.82))), dusty = texture2D(uGrain, d.xz * .7 + d.y * .3).r, band =
    exp(-river * river * 26.) * smoothstep(.28, .72, dusty) * (.6 + .8 * texture2D(uGrain, d.zx * 2.1).g);
    vec3 field = stars(uv, face, 120., pixel, 16.) + stars(uv, face + 11., 26., pixel, 13.) * 1.4;
    c += (field * (1. + band) + vec3(.62, .7, 1.) * band * .05) * uStars * smoothstep(-.02, .2, d.y);
  }
  float moonward = dot(d, uMoonTo);
  if (uNight > .03 && uMoonTo.y > -.1) {
    vec3 mx = normalize(cross(vec3(0., 1., 0.), uMoonTo)), my = cross(uMoonTo, mx);
    vec2 m = vec2(dot(d, mx), dot(d, my)) / .026; float r2 = dot(m, m), m1 = max(moonward, 0.);
    c += vec3(.5, .62, .9) * uNight * (pow(m1, 900.) * .3 + pow(m1, 60.) * .05);
    if (moonward > 0. && r2 < 1.1) {
      vec3 n = vec3(m, sqrt(max(0., 1. - r2)));
      float lit = smoothstep(-.04, .3, dot(n, uMoonLit)) * (.75 + .25 * n.z), seas = texture2D(uGrain, m * .1 + .21).r;
      vec3 face = vec3(1., .97, .9) * mix(.98, .5, smoothstep(.44, .6, seas)) * (.86 + .28 * texture2D(uGrain, m *
      .33).g);
      float soft = fwidth(r2); c = mix(c, face * (lit + .035) + c * .5 * (1. - lit), smoothstep(1. + soft, 1. - soft,
      r2) * uNight);
    }
  }

  // the sun: a small white disc in a wide glow, amber when it is low
  float s1 = max(sunward, 0.);
  c += uSunTint * day * (pow(s1, 7.) * .1 + pow(s1, 70.) * .14 + pow(s1, 900.) * .6);
  c = mix(c, mix(vec3(1.), vec3(1., .84, .58), uLow), day * smoothstep(.99990, .99996, sunward));

  // clouds: a sheet overhead, lit from the sun's side, thinning to the horizon
  if (d.y > .012 && uClouds > .01) {
    vec2 p = d.xz / (d.y + .17) * 2.4, sunAt = uSunTo.xz / (max(uSunTo.y, .05) + .17) * 2.4;
    float n = cloudAt(p), line = mix(.6, .487, uClouds);
    float cover = smoothstep(line, line + .1, n), thick = smoothstep(line, line + .22, n), shade = clamp(.62 + (n -
    cloudAt(p + normalize(sunAt - p + 1e-4) * .34)) * 7., 0., 1.);
    float level = dot(uHorizon, vec3(.3, .6, .1));
    vec3 bright = mix(vec3(level * 1.18), uHorizon * 1.2, .35) + uSunTint * .1 * day, dark = mix(uMiddle, uHorizon,
    .55) * .86 + level * .06;
    vec3 k = mix(dark, bright, shade * mix(1., .62, thick)); k += uSunTint * day * pow(s1, 14.) * (1. - thick) * .45;
    k += uGlow * uNight * .5;
    float veil = smoothstep(.5, .78, texture2D(uGrain, p * vec2(.021, .11) + uClock * .0007).r * .7 + texture2D(uGrain,
    p * vec2(.07, .37)).g * .3) * .3 * uClouds;   // high, thin streaks
    c = mix(c, bright, veil * smoothstep(.05, .3, d.y));
    c = mix(c, k, cover * smoothstep(.012, .2, d.y) * (.55 + .4 * thick) * mix(1., .75, uNight));
  }
  // lens clouds, piled up like plates: they stand still in the wave the wind makes behind high mountains
  float facing = dot(d.xz, uWave);
  if (facing > .12 && d.y > .1) {
    float along = (d.x * uWave.y - d.z * uWave.x) / facing, high = atan(d.y, facing), body = 0., lit = 0.;
    vec3 rough = texture2D(uGrain, vec2(along * .21, high * .9 + .2)).rgb - .5;
    float silk = texture2D(uGrain, vec2(along * .07, high * 2.6) + .4).r, fray = texture2D(uGrain, vec2(along * .5,
    high * 3.1)).g - .5;
    for (int i = 0; i < 4; i++) {
      vec4 w = i == 0 ? vec4(.12, .43, .95, .062) : i == 1 ? vec4(-.05, .585, .6, .04) : i == 2 ? vec4(-1.5, .33, .62,
      .034) : vec4(1.62, .36, .5, .03);   // where, how high up, half its length, how thick
      for (int k = 0; k < 3; k++) {
        float h = float(k), x = (along - w.x + rough.r * .16 - h * .07) / (w.z * (1. - .17 * h)), b = 1. - x * x;
        if (b <= 0.) continue; b = pow(b, .8);
        float q = (high - w.y) / w.w - h * .62 + rough.g * .3 + fray * .5 * x * x, in_ = q > 0. ? 1. - q / (b * 1.05) :
        1. + q / (b * .3), on = smoothstep(-.02, .75, in_) * smoothstep(.02, .55, b);
        lit = mix(lit, clamp(.2 + .72 * q / (b + .1) + .08 * h, 0., 1.), on); body = max(body, on);
      }
    }
    float level = dot(uHorizon, vec3(.3, .6, .1));
    vec3 pale = mix(vec3(level * 1.14), uHorizon * 1.12, .3) + uSunTint * .1 * day, grey = mix(uMiddle, uHorizon, .5) *
    .78, k = mix(grey, pale, clamp(lit + (silk - .5) * .9, 0., 1.));
    k = mix(k, uSunTint * (.55 + .5 * day), uLow * day * (.35 + .5 * (1. - lit)) * (.55 + .45 * silk));
    c = mix(c, k, body * (.7 + .25 * silk));
  }
  c = mix(c, uGround, smoothstep(.0, -.06, d.y + uDip));
  if (uToScreen > .5) { c = clamp(c, 0., 1.);
  c = mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c)); c += (h12(gl_FragCoord.xy) - .5) / 255.;
  }   // the last bit hides banding
  gl_FragColor = vec4(c, 1.);
}`,ov=`
varying vec3 vDir; uniform sampler2D uPicture; uniform float uToScreen;
void main() {
  vec3 d = normalize(vDir); vec4 c = texture2D(uPicture, vec2(atan(d.z, d.x) * .15915494 + .5, asin(clamp(d.y, -1.,
  1.)) * .31830989 + .5));
  gl_FragColor = vec4(uToScreen > .5 ? mix(c.rgb * 12.92, 1.055 * pow(c.rgb, vec3(1. / 2.4)) - .055, step(.0031308,
  c.rgb)) : c.rgb, 1.);
}`,lv="varying vec3 vDir; void main() { vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); p.z = p.w; gl_Position = p; }";function Bp({scene:n}){let e={uZenith:{value:Wn.zenith},uMiddle:{value:Wn.middle},uHorizon:{value:Wn.horizon},uGround:{value:new He},uGlow:{value:new He(0,0,0)},uSunTo:{value:new U(0,1,0)},uSunTint:{value:Wn.sun},uMoonTo:{value:new U(0,-1,0)},uMoonLit:{value:new U(0,0,1)},uStars:{value:0},uClouds:{value:0},uNight:{value:0},uLow:{value:0},uDip:{value:0},uWave:{value:new Te},uClock:{value:0},uToScreen:{value:1},uGrain:{value:null},uPicture:{value:null}},t={uniforms:e,side:sn,depthWrite:!1,fog:!1,vertexShader:lv},i=new Tt({...t,fragmentShader:sv}),r=new Tt({...t,fragmentShader:ov}),a=new at(new Dt(150,48,32),i);a.renderOrder=1e3,a.frustumCulled=!1,a.visible=!1,a.raycast=()=>{},n.add(a);let s={glow:null,stars:1,clouds:1,ground:"#3c3a36",dip:0,wave:null},o={...s},l=new He;return{dome:a,uniforms:e,use(c,h){o={...s,...h},e.uGlow.value.set(o.glow||"#000000"),l.set(o.ground),e.uDip.value=o.dip,e.uWave.value.fromArray(o.wave||[0,0]).normalize(),e.uPicture.value=c&&c.isTexture?c:null,a.material=c?c.isTexture?r:c:i},update(c,h,d,u){let p=e,f=Math.max(.14,Math.min(.86,av(new Date)))*Math.PI*2;p.uSunTo.value.copy(d),p.uMoonTo.value.copy(u),p.uMoonLit.value.set(Math.sin(f),0,-Math.cos(f)),p.uNight.value=h.star,p.uStars.value=Math.max(0,h.star*1.2-.2)*o.stars,p.uClouds.value=h.cloud*o.clouds,p.uLow.value=Math.max(0,1-Math.abs(d.y)/.32),p.uClock.value=performance.now()/1e3,p.uGround.value.copy(l).multiply(h.hemiSky).multiplyScalar(.25+.55*h.hemiI)},dispose(){n.remove(a),a.geometry.dispose(),i.dispose(),r.dispose()}}}var Hp=.88;function Gp(n){let{W:e,H:t,isOffice:i,renderer:r,scene:a}=n;var s=new Sl(16771524,3812902,.85);a.add(s);var o=new El(16774376,.18);a.add(o);var l=new $a(16767392,1.25);l.position.set(e*.65,22,t*.2),a.add(l);var c=new Ct;c.position.set(e*.5,0,t*.5),a.add(c),l.target=c;var h=new $a(10466024,.4);h.position.set(-e*.4,12,-t*.5),a.add(h);var d=new $a(12374783,0);d.position.set(-e*.45,30,-t*.3),a.add(d),d.target=c;function u(){if(typeof window.__bfSkyHour=="number")return(window.__bfSkyHour%24+24)%24;var D=new Date,q=D.getHours()+D.getMinutes()/60+D.getSeconds()/3600,he=+window.__bfSkySpeed;return he&&he>0&&he!==1?(q*he%24+24)%24:q}var p=Bp({scene:a}),f=p.dome,v=b0(u()),m=[],y=[];function x(D,q,he){return m.push({mat:D,off:q,on:he}),D}function g(D,q,he){return y.push({mat:D,off:q,on:he}),D}function b(D){return D>=17||D<7.5?1:D>=16.5?(D-16.5)/.5:D>=8?0:(8-D)/.5}var _=new U,M=new U,S=Math.max(e,t)*1.1+20,A=!1,L=Hp;function C(){var D=u(),q=v=b0(D),he=Math.max(0,Math.min(1,1-q.star)),Q=1-he,ee=b(D),te=(i?.08:.5)*ee,V=(i?.06:.55)*ee;l.color.copy(q.sun),l.intensity=q.sunI,s.color.copy(q.hemiSky),s.groundColor.copy(q.hemiGround),s.intensity=q.hemiI+te,o.intensity=q.ambI+.1*Q+V,a.fog.color.copy(q.fog),h.intensity=.12+.32*he,d.intensity=.6*Q*Q;for(var ne=0;ne<m.length;ne++){var _e=m[ne];_e.mat.emissiveIntensity=_e.off+(_e.on-_e.off)*ee}for(var P=0;P<y.length;P++){var I=y[P];I.mat.opacity=I.off+(I.on-I.off)*ee}O(_,D,L),O(M,(D+12)%24,.72),T(l,_,.16),T(d,M,.42),p.update(D,q,_,M)}function O(D,q,he){var Q=Math.sin((q-6)/12*Math.PI)*he,ee=Math.sqrt(1-Q*Q),te=Math.PI*q/12;D.set(-Math.cos(te)*ee,Q,Math.sin(te)*ee),A&&D.set(D.z,Q,D.x)}function T(D,q,he){var Q=Math.max(he,q.y),ee=Math.sqrt(1-Q*Q)/(Math.hypot(q.x,q.z)||1);D.position.set(e*.5+q.x*ee*S,Q*S,t*.5+q.z*ee*S)}C();var k=Fp({renderer:r,scene:a,sky:p,W:e,H:t});return{hemi:s,sun:l,moon:d,currentHour:u,sky:p,skyDome:f,registerLampEmissive:x,registerLampSprite:g,lampLevel:b,updateSky:C,lighting:k,get skyNow(){return v},get noonOverZ(){return A},set noonOverZ(D){A=D},set sunHigh(D){L=D??Hp}}}var ct={plain:0,woodX:1,woodY:2,woodZ:3,cloth:4,leather:5,mesh:6,brushed:7};function ts(n){let e=n>>>0,t=()=>{e=e+1831565813>>>0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return t.range=(i,r)=>i+t()*(r-i),t.pick=i=>i[Math.floor(t()*i.length)],t}var cv=`
attribute vec4 aSurf; varying vec4 vSurf; varying vec3 vLocal;
#ifdef STAGE_BAKED
  attribute vec2 aMore; varying vec2 vMore; varying vec3 vShape, vShapeN;
#endif
`,hv=`
#ifdef USE_COLOR
  vColor = color;
#else
  vColor = vec3(1.);
#endif
#ifdef USE_INSTANCING_COLOR
  vColor = mix(vColor, vColor * instanceColor, aSurf.w);
#endif
vSurf = aSurf; vLocal = position;
#ifdef STAGE_BAKED
  vMore = aMore; vShape = position; vShapeN = normal;
  #ifdef USE_INSTANCING
    vShape += instanceMatrix[3].xzx * vec3(3.17, 0., 5.31);
  #endif
#endif
`,uv=`
  vec3 base = vColor; stRough = vSurf.x; stMetal = vSurf.y;
#ifdef STAGE_BAKED
  stCavity = vMore.y; stuff(base);
#elif defined( STAGE_MOVING )
  float dust = smoothstep(.75, .2, vLocal.y) * .3 * step(.5, vSurf.w);
  base = mix(base, vec3(.2, .19, .17), dust); stRough = mix(stRough, .7, dust);
#else
  vec2 at = abs(stN.y) > .6 ? vWorld.xz : vec2(vWorld.x + vWorld.z, vWorld.y);
  float worn = texture2D(uGrain, at * .23).r, fine = texture2D(uGrain, at * 1.7).g;
  base *= .74 + .42 * worn + .2 * (fine - .5); stRough = clamp(stRough + (worn - .5) * .3, .05, 1.);
#endif
  diffuseColor.rgb = base;
#ifdef STAGE_ROOM
  float shine = vSurf.z < 0. ? -vSurf.z : vSurf.z * uLamp;
#else
  float shine = vSurf.z < 0. ? -vSurf.z : vSurf.z * smoothstep(.12, .7, uNight);
#endif
  stGlow = vColor * shine;
`,dv=`
varying vec4 vSurf; varying vec3 vLocal;
#ifdef STAGE_BAKED
varying vec2 vMore; varying vec3 vShape, vShapeN;
void stuff(inout vec3 base) {
  float kind = floor(vMore.x + .5); vec3 a = abs(vShapeN);
  if (kind < .5) { base *= .95 + .1 * texture2D(uGrain, (a.y > .6 ? vShape.xz : vec2(vShape.x + vShape.z, vShape.y)) *
  .7).r; return; }
  if (kind < 3.5) {
    vec3 s = kind < 1.5 ? vShape.xyz : kind < 2.5 ? vShape.yxz : vShape.zyx, n = kind < 1.5 ? a.xyz : kind < 2.5 ?
    a.yxz : a.zyx;
    vec2 q = vec2(s.x, n.y > n.z ? s.z : s.y);
    vec4 slow = texture2D(uGrain, q * vec2(.16, .9)), fine = texture2D(uGrain, q * vec2(.9, 17.));
    float ring = fract(q.y * 7. + slow.r * 6.), line = smoothstep(0., .45, ring) * smoothstep(1., .8, ring), away =
    clamp(1.4 - fwidth(q.y) * 60., 0., 1.);
    base *= mix(1., (.82 + .2 * (1. - line)) * (.84 + .32 * fine.g), away) * (.88 + .24 * slow.g) * (1. - .35 *
    smoothstep(.75, .95, n.x));
    stRough = clamp(stRough + (fine.g - .5) * .22, .1, 1.);
  } else if (kind < 4.5) {                                         // woven upholstery, with the soft edge light cloth has
    vec2 q = (a.y > a.x && a.y > a.z ? vShape.xz : a.x > a.z ? vShape.zy : vShape.xy) * 78.;
    float away = clamp(1.5 - (fwidth(q.x) + fwidth(q.y)) * 1.1, 0., 1.);
    vec2 w = sin(q * 3.14159); float over = step(0., w.x * w.y), slub = texture2D(uGrain, q * vec2(.004, .05)).g * .5 +
    texture2D(uGrain, q * vec2(.05, .004)).g * .5;
    float yarn = mix(abs(sin(q.x * 3.14159)), abs(sin(q.y * 3.14159)), over);
    base *= mix(.96, .66 + .5 * yarn, away) * (.72 + .56 * slub); stRough = .96;
    float rim = pow(1. - clamp(abs(dot(stN, normalize(cameraPosition - vWorld))), 0., 1.), 3.);
    base += base * rim * .55;
    stNormal = normalize(stN + (vec3(yarn) - .6) * .12 * away);
  } else if (kind < 5.5) {
    vec2 q = (a.y > .6 ? vShape.xz : a.x > a.z ? vShape.zy : vShape.xy);
    float pore = texture2D(uGrain, q * 2.6).b, crease = texture2D(uGrain, q * .5).r;
    base *= .74 + .3 * pore + .22 * crease; stRough = clamp(vSurf.x + (.5 - pore) * .3, .2, .9);
  } else if (kind < 6.5) {                                         // knitted chair back: more hole than thread up close
    vec2 q = (a.z > a.x ? vShape.xy : vShape.zy) * 62.; q.x += .5 * floor(q.y); vec2 f = fract(q) - .5;
    float away = clamp(1.6 - fwidth(q.y) * 1.5, 0., 1.);
    float hole = smoothstep(.36, .26, length(f)); base *= mix(.72, 1.1 - .82 * hole, away); stRough = .9;
  } else {
    float streak = texture2D(uGrain, vec2(vShape.x + vShape.z, vShape.y * 24.)).g;
    stRough = clamp(stRough + (streak - .5) * .3, .08, 1.); base *= .92 + .16 * streak;
  }
}
#endif
`;function Ys(n,{sink:e=!1,moving:t=!1,vertexColors:i=!1,baked:r=!1,room:a=!1,side:s}={}){return n.material({key:`prop-${e}-${t}-${i}-${r}-${a}-${s??0}`,sink:e,side:s,vertexColors:i,room:a,defines:{...t?{STAGE_MOVING:""}:{},...r?{STAGE_BAKED:""}:{}},vertexPars:cv,color:hv,fragmentPars:dv,surface:uv})}var pv={box:()=>new Kt(1,1,1),tube:()=>new Jt(.5,.5,1,14),cone:()=>new Bs(.5,1,18),ball:()=>new Dt(.5,16,10),dome:()=>new Dt(.5,16,7,0,Math.PI*2,0,Math.PI/2)};function ns(){let n=new Map,e=new Ct,t=new He;e.rotation.order="YXZ";function i(a,s,o,l,c,h,d,u,p={}){e.position.set(s,o,l),e.scale.set(c,h,d),e.rotation.set(p.pitch||0,p.yaw||0,p.roll||0),e.updateMatrix(),t.set(u),n.has(a)||n.set(a,{matrix:[],color:[],surf:[],sink:[]});let f=n.get(a);f.matrix.push(...e.matrix.elements),f.color.push(t.r,t.g,t.b),f.surf.push(p.rough??.8,p.metal||0,p.glow||0,1),f.sink.push(p.sink??-1)}return{add:i,box:(...a)=>i("box",...a),tube:(...a)=>i("tube",...a),cone:(...a)=>i("cone",...a),ball:(...a)=>i("ball",...a),dome:(...a)=>i("dome",...a),build(a,s={}){let o=Ys(a,{sink:!0,...s}),l=[];for(let[c,h]of n){let d=h.sink.length,u=new Ni(pv[c](),o,d);u.instanceMatrix=new Gn(new Float32Array(h.matrix),16),u.instanceColor=new Gn(new Float32Array(h.color),3),u.geometry.setAttribute("aSurf",new Gn(new Float32Array(h.surf),4)),u.geometry.setAttribute("aSink",new Gn(new Float32Array(h.sink),1)),u.frustumCulled=!1,u.raycast=()=>{},a.casts(u,{sink:!0}),l.push(u)}return l}}}function kl(){let n=[],e=[],t=[],i=[],r=[],a=[],s=[],o=new He;function l(x,g,b){let _=b?x.clone().applyMatrix4(b):x,M=n.length/3,S=_.attributes.position.count;o.set(g.color??"#ffffff");for(let A=0;A<S;A++)n.push(_.attributes.position.getX(A),_.attributes.position.getY(A),_.attributes.position.getZ(A)),e.push(_.attributes.normal.getX(A),_.attributes.normal.getY(A),_.attributes.normal.getZ(A)),a.push(_.attributes.uv?_.attributes.uv.getX(A):0,_.attributes.uv?_.attributes.uv.getY(A):0),t.push(o.r,o.g,o.b),i.push(g.rough??.6,g.metal||0,g.glow||0,g.paint?1:0),r.push(g.stuff||0,1);if(_.index)for(let A=0;A<_.index.count;A++)s.push(M+_.index.getX(A));else for(let A=0;A<S;A++)s.push(M+A)}let c=new Ct;c.rotation.order="YXZ";let h=(x,g,b,_=1,M=1,S=1,A=0,L=0,C=0)=>(c.position.set(x,g,b),c.scale.set(_,M,S),c.rotation.set(L,A,C),c.updateMatrix(),c.matrix.clone());function d(x,g,{closed:b=!0,caps:_=!1}={}){let M=x[0].length,S=[],A=[],L=x.map(he=>he.reduce((Q,ee)=>[Q[0]+ee[0]/M,Q[1]+ee[1]/M,Q[2]+ee[2]/M],[0,0,0]));x.forEach(he=>he.forEach(Q=>S.push(Q[0],Q[1],Q[2])));let C=he=>[S[he*3],S[he*3+1],S[he*3+2]],O=(he,Q,ee,te)=>{let[V,ne,_e]=[C(he),C(Q),C(ee)],P=[ne[0]-V[0],ne[1]-V[1],ne[2]-V[2]],I=[_e[0]-V[0],_e[1]-V[1],_e[2]-V[2]],K=[P[1]*I[2]-P[2]*I[1],P[2]*I[0]-P[0]*I[2],P[0]*I[1]-P[1]*I[0]];return K[0]*((V[0]+ne[0]+_e[0])/3-te[0])+K[1]*((V[1]+ne[1]+_e[1])/3-te[1])+K[2]*((V[2]+ne[2]+_e[2])/3-te[2])},T=(he,Q)=>he.forEach(([ee,te,V])=>A.push(ee,Q<0?V:te,Q<0?te:V)),k=[],D=0;for(let he=0;he<x.length-1;he++)for(let Q=0;Q<(b?M:M-1);Q++){let ee=he*M+Q,te=he*M+(Q+1)%M,V=ee+M,ne=te+M,_e=L[he].map((P,I)=>(P+L[he+1][I])/2);k.push([ee,V,te],[te,V,ne]),D+=O(ee,V,te,_e)+O(te,V,ne,_e)}if(T(k,D),_)for(let[he,Q]of[[0,1],[x.length-1,x.length-2]]){k=[],D=0;for(let ee=1;ee<M-1;ee++){let te=[he*M,he*M+ee,he*M+ee+1];k.push(te),D+=O(...te,L[Q])}T(k,D)}let q=new st;q.setAttribute("position",new Xe(S,3)),q.setIndex(A),q.computeVertexNormals(),l(q,g)}function u(x,g,b=10){d(x.map(([_,M,S,A,L])=>Array.from({length:b},(C,O)=>{let T=O/b*Math.PI*2;return[_+Math.cos(T)*A,M,S+Math.sin(T)*(L??A)]})),g,{caps:!0})}function p(){let x=new st;return x.setAttribute("position",new Xe(n,3)),x.setAttribute("normal",new Xe(e,3)),x.setAttribute("uv",new Xe(a,2)),x.setAttribute("color",new Xe(t,3)),x.setAttribute("aSurf",new Xe(i,4)),x.setAttribute("aMore",new Xe(r,2)),x.setIndex(s),x}return{append:l,at:h,skin:d,limb:u,build:p,box:(x,g,b,_,M,S,A,{r:L=.012,yaw:C=0,pitch:O=0,roll:T=0,round:k=1}={})=>{let D=fv(_,M,S,Math.min(L,_/2,M/2,S/2),k);l(D,A,h(x,g+M/2,b,1,1,1,C,O,T)),D.dispose()},lathe:(x,g,b,_,M,S=24)=>{let A=new Pr(_.map(([L,C])=>new Te(L,C)),S);l(A,M,h(x,g,b)),A.dispose()},tube:(x,g,b,{sides:_=8,bend:M=0,loop:S=!1,flat:A=1}={})=>{let L=mv(x.map(q=>new U(...q)),M,S),C=[],O=new U,T=new U,k=new U,D=new U(0,1,0);L.forEach((q,he)=>{let Q=L[S?(he-1+L.length)%L.length:Math.max(0,he-1)],ee=L[S?(he+1)%L.length:Math.min(L.length-1,he+1)];O.subVectors(ee,Q).normalize(),Math.abs(O.dot(D))>.98&&D.set(O.y>.9||O.y<-.9?1:0,Math.abs(O.y)>.9?0:1,0),T.crossVectors(O,D).normalize(),k.crossVectors(T,O).normalize(),D.copy(k),C.push(Array.from({length:_},(te,V)=>{let ne=(V+.5)/_*Math.PI*2,_e=Math.cos(ne)*g,P=Math.sin(ne)*g*A;return[q.x+T.x*_e+k.x*P,q.y+T.y*_e+k.y*P,q.z+T.z*_e+k.z*P]}))}),S&&C.push(C[0]),d(C,b,{caps:!S})},cushion:(x,g,b,_,M,S,A,{puff:L=.4,yaw:C=0,pitch:O=0,roll:T=0,seg:k=7}={})=>{let D=new Kt(2,2,2,k,Math.max(3,k>>1),k),q=D.attributes.position,he=new U;for(let ee=0;ee<q.count;ee++){he.fromBufferAttribute(q,ee);let{x:te,y:V,z:ne}=he,_e=.86,P=[te*Math.sqrt(1-V*V/2-ne*ne/2+V*V*ne*ne/3),V*Math.sqrt(1-te*te/2-ne*ne/2+te*te*ne*ne/3),ne*Math.sqrt(1-te*te/2-V*V/2+te*te*V*V/3)],I=K=>Math.sign(K)*Math.min(1,Math.abs(K)/_e)*(1-.03*Math.abs(K));q.setXYZ(ee,(I(te)*(1-L)+P[0]*L)*_/2,(I(V)*(1-L)+P[1]*1.12*L)*M/2,(I(ne)*(1-L)+P[2]*L)*S/2)}let Q=gv(D);l(Q,A,h(x,g+M/2,b,1,1,1,C,O,T)),Q.dispose(),D.dispose()}}}function fv(n,e,t,i,r){let a=r*2+1,s=new Kt(1,1,1,a,a,a),o=s.attributes.position,l=s.attributes.normal,c=new U,h=new U,d=.5/a,u=[n/2-i,e/2-i,t/2-i];for(let p=0;p<o.count;p++){c.fromBufferAttribute(o,p),h.set(c.x-Math.sign(c.x)*d,c.y-Math.sign(c.y)*d,c.z-Math.sign(c.z)*d);let f=l.getX(p)?0:l.getY(p)?1:2;[Math.abs(c.x),Math.abs(c.y),Math.abs(c.z)].every((y,x)=>x===f||y<.5-d*1.9)?h.set(l.getX(p),l.getY(p),l.getZ(p)):h.normalize(),o.setXYZ(p,Math.sign(c.x)*u[0]+h.x*i,Math.sign(c.y)*u[1]+h.y*i,Math.sign(c.z)*u[2]+h.z*i),l.setXYZ(p,h.x,h.y,h.z)}return s}function mv(n,e,t){if(!e)return n;let i=[],r=n.length;return n.forEach((a,s)=>{if(!t&&(s===0||s===r-1)){i.push(a);return}let o=n[(s-1+r)%r],l=n[(s+1)%r],c=Math.min(e,a.distanceTo(o)/2.05,a.distanceTo(l)/2.05),h=a.clone().lerp(o,c/a.distanceTo(o)),d=a.clone().lerp(l,c/a.distanceTo(l));for(let u=0;u<=4;u++){let p=u/4;i.push(h.clone().multiplyScalar((1-p)*(1-p)).addScaledVector(a,2*p*(1-p)).addScaledVector(d,p*p))}}),i}function gv(n){let e=new Map,t=[],i=[],r=n.attributes.position,a=Array.from({length:r.count},(o,l)=>{let c=[r.getX(l),r.getY(l),r.getZ(l)].map(h=>Math.round(h*5e4)).join();return e.has(c)||(e.set(c,t.length/3),t.push(r.getX(l),r.getY(l),r.getZ(l))),e.get(c)});for(let o=0;o<n.index.count;o++)i.push(a[n.index.getX(o)]);let s=new st;return s.setAttribute("position",new Xe(t,3)),s.setIndex(i),s.computeVertexNormals(),s}var vv=Array.from({length:28},(n,e)=>{let t=1-(e+.5)/14,i=Math.sqrt(1-t*t),r=e*2.39996;return[Math.cos(r)*i,t,Math.sin(r)*i]});function Vp(n,{cell:e=.035,reach:t=.55,floor:i=!0,strength:r=1}={}){n.computeBoundingBox();let{min:a,max:s}=n.boundingBox,o=n.attributes.position.array,l=n.attributes.normal.array,c=n.index.array,h=[s.x-a.x,s.y-a.y,s.z-a.z],d=Math.max(e,Math.max(...h)/90),u=h.map(y=>Math.ceil(y/d)+2),p=[a.x-d,a.y-d,a.z-d],f=new Uint8Array(u[0]*u[1]*u[2]),v=(y,x,g)=>{let b=Math.floor((y-p[0])/d),_=Math.floor((x-p[1])/d),M=Math.floor((g-p[2])/d);return b<0||_<0||M<0||b>=u[0]||_>=u[1]||M>=u[2]?-1:b+u[0]*(_+u[1]*M)};for(let y=0;y<c.length;y+=3){let[x,g,b]=[c[y]*3,c[y+1]*3,c[y+2]*3],_=[o[g]-o[x],o[g+1]-o[x+1],o[g+2]-o[x+2]],M=[o[b]-o[x],o[b+1]-o[x+1],o[b+2]-o[x+2]],S=Math.max(1,Math.ceil(Math.max(Math.hypot(..._),Math.hypot(...M))/(d*.7)));for(let A=0;A<=S;A++)for(let L=0;L<=S-A;L++){let C=A/S,O=L/S,T=v(o[x]+_[0]*C+M[0]*O,o[x+1]+_[1]*C+M[1]*O,o[x+2]+_[2]*C+M[2]*O);T>=0&&(f[T]=1)}}let m=n.attributes.aMore.array;for(let y=0;y<o.length;y+=3){let x=l[y],g=l[y+1],b=l[y+2],_=0,M=0;for(let[S,A,L]of vv){let C=S*x+A*g+L*b;if(C<.12)continue;M+=C;let O=1;for(let T=d*1.9;T<t;T+=d){let k=o[y+1]+A*T;if(i&&k<.004){O=.45+.55*T/t;break}let D=v(o[y]+S*T,k,o[y+2]+L*T);if(D<0){if(!i||A>=0)break;continue}if(f[D]){O=T/t*.75;break}}_+=C*O}m[y/3*2+1]=1-(1-(M?_/M:1))*r}return n}var pt=.65,Nt=.65,fn=.81,et={color:"#1c1d1f",rough:.45,metal:.55},ti={color:"#232528",rough:.55},Cn={color:"#121213",rough:.88},Ut={color:"#b9bdc1",rough:.3,metal:.95,stuff:ct.brushed},ln={color:"#dfe2e5",rough:.1,metal:1},zt={color:"#c79a52",rough:.24,metal:1},zl={color:"#e9e6df",rough:.42},Ks={color:"#efeae0",rough:.9},Js={color:"#efece5",rough:.22},jp={color:"#c49a68",rough:.48},qp={color:"#6a452c",rough:.42},It=(n=ct.woodX)=>({...jp,stuff:n}),bi=(n=ct.woodX)=>({...qp,stuff:n}),ut={color:"#ffffff",paint:!0,rough:.5},Xn={color:"#ffffff",paint:!0,rough:.95,stuff:ct.cloth},M0={color:"#ffffff",paint:!0,rough:.5,stuff:ct.leather},$e=n=>Array.from({length:n},(e,t)=>t);function mn(n,e,t,i,r,a,s,o,l,c=.008){let h=u=>{let p=r/2-u,f=a/2-u,v=Math.max(.004,Math.min(o-u,p,f)),m=o>.2?10:4;return[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([y,x],g)=>$e(m+1).map(b=>{let _=(g+b/m)*Math.PI/2;return[y*(p-v)+Math.cos(_)*v,x*(f-v)+Math.sin(_)*v]}))},d=(u,p)=>h(u).map(([f,v])=>[e+f,t+p,i+v]);n.skin([d(c,0),d(0,c),d(0,s-c),d(c*.3,s-c*.3),d(c,s)],l),Wp(n,d(c,s),l,1),Wp(n,d(c,0),l,-1)}function Wp(n,e,t,i){let r=new st,a=e.length,s=e.reduce((l,c)=>[l[0]+c[0]/a,l[1]+c[1]/a,l[2]+c[2]/a],[0,0,0]),o=[];for(let l=0;l<a;l++)o.push(a,...i>0?[(l+1)%a,l]:[l,(l+1)%a]);r.setAttribute("position",new Xe([...e.flat(),...s],3)),r.setAttribute("normal",new Xe($e(a+1).flatMap(()=>[0,i,0]),3)),r.setIndex(o),n.append(r,t),r.dispose()}var gn=(n,e,t,i,r,a,s,o=28)=>n.lathe(e,t,i,[[0,0],[r-.004,0],[r,.004],[r,a-.004],[r-.004,a],[0,a]],s,o),jn=(n,e,t,i,r,a=8)=>n.tube([e,t],i,r,{sides:a});function Yp(n,e,t,i,r=14,a=14){let o=(l,c)=>{let h=e(l,c),d=e(Math.min(1,l+.001),c),u=e(l,Math.min(1,c+.001)),p=e(Math.max(0,l-.001),c),f=e(l,Math.max(0,c-.001)),v=d.map((g,b)=>g-p[b]),m=u.map((g,b)=>g-f[b]),y=[v[1]*m[2]-v[2]*m[1],v[2]*m[0]-v[0]*m[2],v[0]*m[1]-v[1]*m[0]],x=Math.hypot(...y)||1;return[h,y.map(g=>g/x)]};n.skin($e(a+1).map(l=>{let c=l/a,h=[],d=[],u=Math.min(1,Math.min(c,1-c)*a*.8+.25);for(let p=0;p<=r;p++){let[f,v]=o(p/r,c),m=t/2*u*(p===0||p===r?.35:1);h.push(f.map((y,x)=>y+v[x]*m)),d.unshift(f.map((y,x)=>y-v[x]*m))}return[...h,...d]}),i,{caps:!0})}function xv(n){$e(5).forEach(i=>{let r=i/5*Math.PI*2+.3,a=Math.cos(r),s=Math.sin(r);n.tube([[a*.02,.1,s*.02],[a*.16,.088,s*.16],[a*.29,.064,s*.29]],.019,Ut,{sides:8,bend:.05,flat:.75});for(let o of[-1,1]){let l=new Jt(.029,.029,.014,14);l.rotateX(Math.PI/2),l.rotateY(-r+.6),n.append(l,Cn,n.at(a*.29-s*.012*o,.029,s*.29+a*.012*o)),l.dispose()}}),n.lathe(0,.075,0,[[0,0],[.042,0],[.045,.03],[.032,.045],[.03,.13],[.019,.132],[.019,.23],[0,.23]],ti,16),n.box(0,.285,.01,.2,.045,.24,ti,{r:.015}),n.box(0,.325,-.005,.42,.022,.42,ti,{r:.01,round:2}),n.cushion(0,.335,-.01,.47,.082,.46,Xn,{puff:.2,seg:9});let e=(i,r)=>{let a=i*2-1,s=.2+.035*Math.sin(r*2.6)-.03*r;return[a*s*(1-.06*(2*r-1)**4),.5+r*.52,.235+.07*r-.05*Math.sin(r*3.1+.2)*.6-.055*a*a]};Yp(n,e,.012,{color:"#ffffff",paint:!0,rough:.9,stuff:ct.mesh});let t=[];for(let i=0;i<=8;i++)t.push(e(0,i/8));for(let i=1;i<6;i++)t.push(e(i/6,1));for(let i=8;i>=0;i--)t.push(e(1,i/8));for(let i=5;i>0;i--)t.push(e(i/6,0));n.tube(t,.0125,ti,{sides:7,loop:!0}),n.tube([[0,.3,.1],[0,.32,.27],[0,.6,.275],[0,.78,.27]],.024,ti,{sides:8,bend:.08,flat:.6});for(let i of[-1,1])n.tube([[i*.1,.31,.03],[i*.265,.31,.03],[i*.275,.55,.03]],.014,ti,{sides:8,bend:.05,flat:1.6}),n.box(i*.275,.55,-.02,.075,.026,.24,Cn,{r:.012,round:2})}function yv(n,e){let t=n*2-1,i=e<.45?.235:.235-.05*((e-.45)/.55)**1.6,r=Math.abs(t)**2.6,a=[[-.235,.385],[-.2,.412],[-.08,.402],[.06,.392],[.15,.412],[.2,.49],[.225,.62],[.25,.76],[.268,.86]],s=e*(a.length-1),o=Math.min(a.length-2,Math.floor(s)),l=s-o,c=d=>a[Math.max(0,Math.min(a.length-1,d))],h=d=>{let[u,p,f,v]=[c(o-1)[d],c(o)[d],c(o+1)[d],c(o+2)[d]];return .5*(2*p+(f-u)*l+(2*u-5*p+4*f-v)*l*l+(3*p-u-3*f+v)*l*l*l)};return[t*i,h(1)+r*(e<.5?.075*Math.sin(Math.min(1,e/.2)*1.57):.075*(1-e)*2),h(0)-(e>.45?r*.085*Math.sin(Math.min(1,(e-.45)*3)*1.57):0)]}function _v(n){Yp(n,yv,.03,Xn,16,26);for(let e of[-1,1])for(let t of[-1,1])n.tube([[e*.1,.375,t*.1],[e*.215,0,t*.205+.01]],.0145,It(ct.woodY),{sides:10});n.tube([[-.12,.3,-.12],[.12,.3,.12]],.007,et),n.tube([[.12,.3,-.12],[-.12,.3,.12]],.007,et),n.box(0,.365,0,.2,.014,.2,et,{r:.006})}function bv(n){$e(5).forEach(e=>{let t=e/5*Math.PI*2+.3,i=Math.cos(t),r=Math.sin(t);n.tube([[i*.02,.09,r*.02],[i*.29,.058,r*.29]],.02,ln,{flat:.7}),n.append(new Dt(.027,12,8),Cn,n.at(i*.285,.027,r*.285))}),n.lathe(0,.075,0,[[0,0],[.04,0],[.03,.05],[.02,.06],[.02,.25],[0,.25]],ln,16),n.box(0,.31,0,.44,.03,.42,bi(),{r:.012,round:2}),$e(4).forEach(e=>n.cushion(0,.335,-.165+e*.108,.47,.085,.118,M0,{puff:.25,seg:5})),$e(5).forEach(e=>{let t=e/4,i=.44+e*.112,r=.205+t*.075;n.cushion(0,i,r,.46-.05*t*t,.122,.085,M0,{puff:.25,seg:5,pitch:.14})}),n.tube([[0,.31,.12],[0,.32,.27],[0,.5,.275],[0,.95,.35]],.02,ln,{bend:.08,flat:1.6});for(let e of[-1,1])n.tube([[e*.2,.32,-.1],[e*.275,.35,-.1],[e*.275,.55,-.12],[e*.275,.55,.15],[e*.22,.56,.24]],.011,ln,{bend:.05}),n.box(e*.275,.555,0,.055,.025,.22,M0,{r:.012,round:2})}function Mv(n){n.lathe(0,.375,0,[[0,0],[.155,0],[.165,.01],[.165,.028],[.155,.036],[.05,.03],[0,.03]],It(),30),$e(4).forEach(e=>{let t=e*Math.PI/2+.785,i=Math.cos(t),r=Math.sin(t);jn(n,[i*.1,.378,r*.1],[i*.175,0,r*.175],.0105,et)}),n.tube($e(20).map(e=>{let t=e/20*Math.PI*2;return[Math.cos(t)*.15,.13,Math.sin(t)*.15]}),.007,et,{loop:!0,sides:6})}function wv(n,e){let t=e*.93,i=t-.32,r=i/e;for(let a of[-1,1])for(let s of[-1,1])n.lathe(a*(t/2-.1),0,s*.33,[[0,0],[.012,0],[.02,.09],[0,.09]],bi(ct.woodY),12);n.box(0,.085,.01,t-.05,.13,.8,Xn,{r:.03,round:2});for(let a of[-1,1])n.cushion(a*(t/2-.085),.1,.005,.18,.44,.84,Xn,{puff:.1,seg:9});n.cushion(0,.14,-.345,t-.12,.56,.18,Xn,{puff:.1,seg:11,pitch:-.1}),$e(e).forEach(a=>{let s=(a+.5)*r-i/2;n.cushion(s,.2,.075,r-.012,.185,.67,Xn,{puff:.14,seg:9}),n.cushion(s,.355,-.185,r-.02,.36,.17,Xn,{puff:.36,seg:9,pitch:-.22})})}function Sv(n){for(let e of[-1,1])n.tube([[e*.345,0,.33],[e*.35,.47,.3],[e*.35,.5,-.3],[e*.345,0,-.4]],.0175,It(ct.woodZ),{bend:.09,sides:10,flat:.75}),n.box(e*.35,.475,.02,.06,.02,.5,It(ct.woodZ),{r:.009,round:2,pitch:.05});jn(n,[-.345,.2,.31],[.345,.2,.31],.013,It()),jn(n,[-.345,.17,-.36],[.345,.17,-.36],.013,It()),$e(7).forEach(e=>jn(n,[-.24+e*.08,.2,-.27],[-.24+e*.08,.76,-.42],.008,It(ct.woodY),6)),n.box(0,.745,-.415,.62,.05,.022,It(),{r:.009,pitch:-.25}),n.cushion(0,.215,.03,.64,.155,.63,Xn,{puff:.2,seg:9,pitch:-.05}),n.cushion(0,.33,-.27,.62,.46,.15,Xn,{puff:.3,seg:9,pitch:-.26})}var T0=1.9,is=.8;function Ev(n){for(let e of[-1,1]){let t=e*(T0/2-.16);n.tube([[t,.012,is/2-.09],[t,pt-.05,is/2-.09],[t,pt-.05,-is/2+.09],[t,.012,-is/2+.09]],.024,Dr,{sides:4,bend:.03}),n.box(t,0,0,.05,.02,is-.12,Dr,{r:.006})}n.box(0,pt-.1,-.2,T0-.34,.05,.03,Dr,{r:.006}),n.box(0,pt-.17,-.27,1,.06,.11,Dr,{r:.008})}var Dr={color:"#ffffff",paint:!0,rough:.42,metal:.5},Tv=n=>e=>{mn(e,0,pt-.03,0,T0,is,.03,.03,n,.006),e.lathe(.62,pt-.001,-.3,[[.032,0],[.03,.001],[.026,.002],[0,.002]],ti,20)};function Av(n){n.box(0,.045,0,.36,.5,.52,ut,{r:.008}),$e(3).forEach(e=>{let t=e?.115:.235,i=e?.06+.245+(e-1)*.125:.06;n.box(0,i,.262,.342,t,.014,ut,{r:.004}),n.box(0,i+t-.03,.272,.12,.01,.014,et,{r:.004})});for(let e of[-1,1])for(let t of[-1,1])n.append(new Dt(.022,10,8),Cn,n.at(e*.14,.022,t*.2))}var A0={wide:{panels:[[0,.3,-.19,.86,.37,0,.07]]},duo:{panels:[[-.31,.29,-.19,.58,.34,.22,0],[.31,.29,-.19,.58,.34,-.22,0]]},laptop:{panels:[[0,.155,-.075,.34,.21,0,0,-.24]]}},Rv=(n,e,t)=>t?t*(2*n/e)**2:0;function Zp(n,e){A0[e].panels.forEach(([t,i,r,a,s,o,l,c=0])=>{let h=new je().makeRotationFromEuler(new Ar(c,o,0,"YXZ")).setPosition(t,pt+i,r),d=new U,u=l?12:2,p=.009,f=e==="laptop"?.008:.03;n.skin($e(u+1).map(v=>{let m=(v/u-.5)*(a+2*p),y=Rv(m,a,l),x=s/2+p;return[[-x,.011],[-x,-f*.4],[-x*.8,-f],[x*.8,-f],[x,-f*.4],[x,.011]].map(([g,b])=>(d.set(m,g,y+b).applyMatrix4(h),[d.x,d.y,d.z]))}),e==="laptop"?Ut:ti,{caps:!0}),e!=="laptop"&&(d.set(0,-.02,-f-.01).applyMatrix4(h),n.tube([[d.x,pt+.01,d.z-.05],[d.x,d.y,d.z-.045],[d.x,d.y,d.z+.01]],.018,Ut,{bend:.03,sides:10}),mn(n,d.x,pt+.001,d.z-.03,.26,.2,.01,.05,Ut,.003))}),e==="laptop"&&(mn(n,0,pt+.001,.06,.35,.24,.014,.016,Ut,.003),Kp(n,0,.0152,.045,.29,.1,13,5),mn(n,0,pt+.0145,.135,.12,.07,.0012,.008,{...Ut,color:"#9da1a6"},5e-4))}function Kp(n,e,t,i,r,a,s,o){let l=r/s,c=a/o;$e(o).forEach(h=>$e(s).forEach(d=>{if(h===o-1&&d>3&&d<s-4){d===4&&n.box(e,pt+t,i+(h+.5)*c-a/2,l*(s-8)-.003,.005,c-.003,ti,{r:.002});return}n.append($s,ti,n.at(e+(d+.5)*l-r/2,pt+t+.0025,i+(h+.5)*c-a/2,l-.003,.005,c-.003))}))}var $s=new Kt(1,1,1);function Cv(n){mn(n,.03,pt+5e-4,.19,.78,.29,.003,.02,{color:"#ffffff",paint:!0,rough:.95,stuff:ct.leather},.001),mn(n,-.06,pt+.004,.19,.38,.125,.011,.012,{color:"#c9ccd0",rough:.4,metal:.7},.003),Kp(n,-.06,.016,.19,.365,.108,16,5),n.cushion(.25,pt+.004,.19,.055,.032,.095,{color:"#dcdde0",rough:.35},{puff:.5,seg:6})}var Pv={arm(n){gn(n,0,pt,0,.075,.014,Dr),jn(n,[0,pt+.01,0],[-.055,pt+.24,-.02],.0065,Dr),jn(n,[-.055,pt+.24,-.02],[-.2,pt+.41,.07],.0065,Dr),n.append(new Dt(.013,12,8),zt,n.at(-.055,pt+.24,-.02));let e=n.at(-.215,pt+.385,.08,1,1,1,-.4,0,-.35);n.append(new Pr([[.028,.04],[.066,-.035],[.068,-.035],[.03,.045],[.018,.05]].map(t=>new Te(...t)),24),Dr,e),n.append(new Dt(.03,14,10),{color:"#ffd9a2",rough:.4,glow:5},e.clone().multiply(new je().makeTranslation(0,-.015,0)))},globe(n){gn(n,0,pt,0,.055,.03,zt),n.append(new Dt(.085,26,18),{color:"#fff0d8",rough:.35,glow:1.9},n.at(0,pt+.11,0))},mushroom(n){n.lathe(0,pt,0,[[0,0],[.06,0],[.062,.008],[.03,.03],[.022,.12],[.03,.17],[0,.17]],ut,26),n.lathe(0,pt+.15,0,[[.03,0],[.12,0],[.128,.012],[.11,.065],[.06,.1],[0,.11]],{...ut,glow:.9},30)}};function Lv(n,e=0,t=0){n.lathe(e,0,t,[[0,.004],[.027,0],[.033,.006],[.036,.085],[.032,.085],[.03,.012],[0,.012]],{...ut,rough:.25},22),n.lathe(e,.068,t,[[.032,0],[0,0]],{color:"#2c170c",rough:.15},18),n.tube([[e+.034,.068,t],[e+.058,.066,t],[e+.058,.03,t],[e+.034,.024,t]],.005,{...ut,rough:.25},{bend:.016,sides:7})}function Qs(n,e,t,i,r,a,s,o,l=0){n.box(e,t,i,r,a,s,{color:o,rough:.7},{r:.003,yaw:l}),n.box(e+Math.cos(l)*.004,t+.003,i-Math.sin(l)*.004,r-.002,a-.006,s-.008,Ks,{r:.001,yaw:l})}var Iv=[["#e9b48c",.125],["#f3cf9f",.075],["#4f7f92",.05],["#2f4a3c",.02]],w0=n=>.026-n*.2027,Dv={mug:n=>Lv(n),books:n=>{[["#2f4858",.2,.028,.14,.1],["#b5483a",.185,.022,.13,-.12],["#e3b04b",.17,.018,.12,.25]].reduce((e,[t,i,r,a,s])=>(Qs(n,0,e,0,i,r,a,t,s),e+r),0)},notebook:n=>{mn(n,0,0,0,.14,.2,.012,.012,ut,.002),n.tube([[.045,.013,-.098],[.045,.0135,.098]],.0022,et,{sides:5}),n.tube([[-.09,.006,-.06],[-.085,.006,.075]],.0045,et,{sides:8})},pens:n=>{n.lathe(0,0,0,[[0,.003],[.03,0],[.034,.004],[.034,.09],[.031,.09],[.03,.01],[0,.01]],ut,20),[["#e3b04b",.3],["#b5483a",1.7],["#2f4858",3.1],["#1c1d1f",4.4],["#4c7a57",5.4]].forEach(([e,t],i)=>jn(n,[Math.cos(t)*.006,.01,Math.sin(t)*.006],[Math.cos(t)*.028,.135+i%3*.012,Math.sin(t)*.028],.0036,{color:e,rough:.5},6))},headphones:n=>{n.lathe(0,0,0,[[0,0],[.05,0],[.052,.008],[.012,.014],[.009,.2],[0,.2]],bi(ct.woodY),20),n.tube($e(11).map(e=>{let t=Math.PI*e/10;return[Math.cos(t)*.075,.12+Math.sin(t)*.095,0]}),.0075,ut,{flat:1.8,sides:8});for(let e of[-1,1]){let t=new Jt(.036,.036,.03,20);t.rotateZ(Math.PI/2),n.append(t,ut,n.at(e*.074,.105,0)),n.append(t,Cn,n.at(e*.06,.105,0,.7,1.06,1.06)),t.dispose()}},frame:n=>{n.box(0,.004,0,.15,.19,.014,It(ct.woodY),{r:.004,pitch:-.2}),n.box(0,.017,.0045,.122,.162,.012,Ks,{r:.001,pitch:-.2}),Iv.forEach(([e,t],i)=>n.box(0,.034,w0(.034+t/2)+i*5e-4,.092,t,.012,{color:e,rough:.5},{r:5e-4,pitch:-.2})),n.append(new Dt(.0125,16,10),{color:"#fff1c4",rough:.6},n.at(.014,.113,w0(.113)+.0065,1,1,.2,0,-.2)),n.append(Lt,{color:"#3d5a48",rough:.8},n.at(-.014,.05,w0(.05)+.0075,.03,.0135,.0025,0,-.2)),jn(n,[0,.13,-.02],[0,.002,-.075],.004,et)},cactus:n=>{n.lathe(0,0,0,[[0,0],[.034,0],[.044,.062],[.047,.062],[.047,.075],[.04,.075],[.038,.062],[0,.062]],ut,22);let e=(t,i,r,a,s,o=0)=>n.skin($e(9).map(l=>{let c=l/8,h=a*Math.sqrt(Math.max(.02,1-(c*2-.9)**4*.98));return $e(30).map(d=>{let u=d/30*Math.PI*2,p=h*(1+.1*Math.cos(u*10));return[t+o*c+Math.cos(u)*p,i+c*s,r+Math.sin(u)*p]})}),{color:"#4d7a4a",rough:.7},{caps:!0});e(0,.06,0,.032,.13),e(.03,.11,.004,.015,.06,.022),n.append(new Dt(.012,10,8),{color:"#e8628a",rough:.7},n.at(0,.196,0,1,.8,1))},succulent:n=>{n.lathe(0,0,0,[[0,0],[.036,0],[.056,.05],[.05,.05],[.044,.04],[0,.04]],ut,24),$e(26).forEach(e=>{let t=e*2.4,i=e/26,r=.016+i*.034,a=1.25-i*.95;n.append(Nv,{color:i>.6?"#7ba08a":"#a3c29a",rough:.6},new je().makeRotationY(-t).multiply(new je().makeRotationZ(a)).multiply(new je().makeScale(r,.005,.012)).premultiply(new je().makeTranslation(Math.cos(t)*r*.5*Math.cos(a),.046+Math.sin(a)*r*.6,Math.sin(t)*r*.5*Math.cos(a))))})},duck:n=>{let e={color:"#f2c230",rough:.3};n.append(Lt,e,n.at(0,.034,0,.034,.034,.046)),n.append(Lt,e,n.at(0,.052,-.038,.014,.014,.024,0,.6)),n.append(Lt,e,n.at(0,.083,.018,.026,.026,.026)),n.append(Lt,{color:"#e2712b",rough:.4},n.at(0,.079,.046,.012,.005,.014));for(let t of[-1,1])n.append(Lt,et,n.at(t*.013,.09,.038,.0042,.005,.0042))},rocket:n=>{n.lathe(0,.03,0,[[0,0],[.018,0],[.03,.05],[.032,.1],[.022,.16],[0,.205]],zl,22),n.lathe(0,.165,0,[[.0245,0],[.012,.045],[0,.071]],ut,22),n.append(Lt,{color:"#7fb4d6",rough:.1,metal:.3},n.at(0,.135,.0275,.011,.011,.005)),$e(3).forEach(e=>{let t=e*2.094+.52;n.tube([[Math.cos(t)*.025,.075,Math.sin(t)*.025],[Math.cos(t)*.05,.035,Math.sin(t)*.05],[Math.cos(t)*.055,0,Math.sin(t)*.055]],.006,ut,{flat:.6,bend:.02})})},trophy:n=>{mn(n,0,0,0,.07,.07,.035,.008,bi(),.002),n.lathe(0,.035,0,[[0,0],[.024,0],[.008,.018],[.007,.04],[.02,.055],[.04,.11],[.036,.11],[.016,.062],[0,.058]],zt,24);for(let e of[-1,1])n.tube([[e*.032,.115,0],[e*.062,.12,0],[e*.052,.085,0],[e*.026,.092,0]],.0035,zt,{bend:.015,sides:6})},radio:n=>{n.box(0,.012,0,.19,.11,.06,bi(),{r:.014,round:2}),n.box(-.035,.025,.0265,.1,.085,.008,{color:"#d8cdb4",rough:.9,stuff:ct.cloth},{r:.004});let e=new Jt(.02,.02,.012,24);e.rotateX(Math.PI/2),n.append(e,zt,n.at(.056,.085,.034)),n.append(e,zt,n.at(.056,.045,.034,.5,.5,1)),e.dispose(),jn(n,[.08,.12,-.015],[.1,.24,-.015],.0018,ln,6);for(let t of[-1,1])n.box(t*.07,0,0,.012,.014,.05,et,{r:.003})},camera:n=>{n.box(0,0,0,.115,.068,.036,Uv,{r:.008,round:2}),n.box(0,.058,0,.115,.016,.036,Ut,{r:.005}),n.box(0,.07,0,.034,.018,.03,Ut,{r:.006});let e=new Jt(.026,.028,.03,26);e.rotateX(Math.PI/2),n.append(e,et,n.at(0,.034,.032)),n.append(e,{color:"#2b2f55",rough:.05,metal:.4},n.at(0,.034,.0385,.68,.68,.6)),e.dispose(),gn(n,.04,.073,0,.009,.008,ln,16)},globe:n=>{n.lathe(0,0,0,[[0,0],[.045,0],[.047,.006],[.01,.018],[.006,.05],[0,.05]],zt,22),n.append(new Dt(.066,28,18),{color:"#3f7391",rough:.35},n.at(0,.125,0)),[[.5,.35,1,.75],[2.2,.1,.8,1],[3.7,.5,1.1,.6],[4.8,-.3,.7,.8],[1.4,-.5,.6,.5]].forEach(([e,t,i,r])=>n.append(Lt,{color:"#c9b27a",rough:.6},new je().makeTranslation(0,.125,0).multiply(new je().makeRotationY(e)).multiply(new je().makeRotationZ(t)).multiply(new je().makeTranslation(.0615,0,0)).multiply(new je().makeScale(.0065,.026*r,.03*i)))),n.tube($e(9).map(e=>{let t=-1.4+e*.35;return[Math.cos(t)*.076,.125+Math.sin(t)*.076,0]}),.003,zt,{sides:6})},console:n=>{n.box(0,0,0,.15,.052,.09,{color:"#d9d6cd",rough:.55},{r:.008}),n.box(0,.04,-.012,.09,.016,.05,{color:"#5b5a5f",rough:.6},{r:.004}),n.box(.045,.014,.043,.03,.01,.008,ut,{r:.003}),n.box(-.02,0,.115,.09,.014,.045,{color:"#cfccc4",rough:.5},{r:.006,yaw:.2}),gn(n,0,.013,.112,.006,.004,ut,12),gn(n,.014,.013,.108,.006,.004,ut,12),n.box(-.048,.013,.124,.02,.003,.007,et,{r:.001,yaw:.2}),n.box(-.048,.013,.124,.007,.003,.02,et,{r:.001,yaw:.2})},clock:n=>{let e=new Jt(.052,.052,.036,34),t=new Jt(.046,.046,.038,34);e.rotateX(Math.PI/2),t.rotateX(Math.PI/2),n.append(e,ut,n.at(0,.064,0)),n.append(t,Ks,n.at(0,.064,0)),e.dispose(),t.dispose(),n.box(0,.063,.0195,.005,.03,.002,et,{r:8e-4,roll:.5}),n.box(.008,.063,.0195,.004,.036,.002,et,{r:8e-4,roll:-1.1});for(let i of[-1,1])n.append(Lt,zt,n.at(i*.028,.117,0,.018,.013,.018)),jn(n,[i*.026,.02,0],[i*.042,0,0],.0045,zt)}},Lt=new Dt(1,16,12),Nv=new Dt(1,8,6),Uv={color:"#2a2422",rough:.6,stuff:ct.leather};function kv(n,e,t){mn(n,0,Nt-.04,0,e,t,.04,.32,bi(),.01),mn(n,0,Nt-.052,0,e-.14,t-.14,.014,.26,et,.004);let i=Math.max(2,Math.round(e/3.4));$e(i).forEach(r=>{let a=i===1?0:(r/(i-1)-.5)*(e-1.7);for(let s of[-1,1])n.tube([[a-.16,.012,s*t*.33],[a,Nt-.06,s*t*.2],[a+.16,.012,s*t*.33]],.024,et,{bend:.05,sides:4});n.tube([[a,Nt-.09,-t*.24],[a,Nt-.09,t*.24]],.022,et,{sides:4})}),n.box(0,Nt-.11,0,e-1.5,.05,.04,et,{r:.008}),$e(Math.max(1,Math.round(e/3))).forEach((r,a,s)=>{let o=(a+.5)/s.length*e-e/2;mn(n,o,Nt-5e-4,0,.3,.12,.004,.012,et,.001)})}function Ov(n,e){n.lathe(0,0,0,[[0,0],[.24,0],[.245,.01],[.2,.02],[.04,.036],[.026,.06],[.026,Nt-.05],[.12,Nt-.032],[0,Nt-.032]],et,34),n.lathe(0,Nt-.032,0,[[0,0],[e-.012,0],[e,.012],[e,.02],[e-.012,.032],[0,.032]],{color:"#e4dfd4",rough:.24},46)}function zv(n,e){n.lathe(0,.3,0,[[0,0],[e-.014,0],[e,.014],[e,.022],[e-.014,.034],[0,.034]],It(),46),$e(3).forEach(t=>{let i=t*2.094+.5,r=Math.cos(i),a=Math.sin(i),s=.09;n.tube([[r*e*.62-a*s,.3,a*e*.62+r*s],[r*e*.84,.008,a*e*.84],[r*e*.62+a*s,.3,a*e*.62-r*s]],.0065,et,{bend:.03,sides:7})}),Qs(n,-.12,.334,.06,.24,.016,.18,"#c9563a",.3),Qs(n,-.11,.35,.055,.21,.013,.16,"#efe9dc",.05),n.lathe(.16,.334,-.1,[[0,0],[.032,0],[.046,.05],[.03,.1],[.018,.12],[.022,.13],[.017,.13],[.014,.118],[0,.1]],Js,26)}function Fv(n,e,t){let a=e/2-.012,s=.29/2-.012;for(let d of[-1,1]){for(let u of[-1,1])n.box(d*a,0,u*s,.022,1.72,.022,et,{r:.004});n.tube([[d*a,.1,-s],[d*a,1.72-.03,s]],.004,et,{sides:5})}let o=["#8c3b2e","#2f4a5e","#c99a3d","#40604a","#5c4868","#d6cbb4","#1f2d3a","#b86b4b","#7f8a78","#e6dfcf","#6b2f2a"],l=t.pick([1,2]),c=t.range(.06,.6),h=t.range(.08,.62);$e(5).forEach(d=>{let u=.09+d*.39;if(n.box(0,u,0,e-.03,.024,.29,It(),{r:.004}),d===4)return;let p=-e/2+.04,f=e/2-.04,v=d===l?c:d===3?h:-1;for(;p<f-.02;){if(v>0&&(p+e/2)/e>v&&(p+e/2)/e<v+.3){p+=.01;continue}let m=t.range(.014,.04),y=t.range(.17,.27),x=t.range(.13,.19),g=t.pick(o),b=t()<.06?.14:0;if(n.box(p+m/2,u+.024,.02,m,y,x,{color:g,rough:t.range(.55,.85)},{r:.0025,roll:b}),t()<.6){let _=y*t.range(.62,.8);n.append($s,{color:t()<.5?"#d9b65c":"#efe7d4",rough:.4},n.at(p+m/2-Math.sin(b)*_,u+.028+Math.cos(b)*_,.02,m*1.02,.008,x*1.008,0,0,b))}p+=m+.0015+(b?.03:0)}}),n.lathe(e*(c-.35),.114+l*.39,.02,[[0,0],[.04,0],[.07,.06],[.05,.13],[.022,.17],[.027,.185],[0,.18]],{color:t.pick(["#c76b43","#e4ded0","#46646c"]),rough:.5},28),n.append(Lt,zt,n.at(e*(h-.35),1.284+.07,.03,.055,.055,.055)),n.lathe(e*(h-.35),1.284,.03,[[0,0],[.04,0],[.012,.02],[0,.03]],et,18)}function Bv(n){n.box(0,.62,0,.98,.68,.02,{color:"#f4f4f1",rough:.16},{r:.004}),n.tube([[-.49,.615,0],[.49,.615,0],[.49,1.305,0],[-.49,1.305,0]],.014,Ut,{loop:!0,sides:6,bend:.02});for(let e of[-1,1]){n.tube([[e*.45,.03,.22],[e*.45,.06,0],[e*.45,.62,0]],.012,Ut,{bend:.05}),n.tube([[e*.45,.03,-.22],[e*.45,.06,0]],.012,Ut);for(let t of[-.22,.22])n.append(Lt,Cn,n.at(e*.45,.022,t,.02,.022,.022))}n.box(0,.6,.035,.5,.012,.06,Ut,{r:.004}),[["#1f3a8a",-.12],["#b3261e",-.04],["#1b7a3c",.05]].forEach(([e,t])=>{let i=new Jt(.0075,.0075,.1,10);i.rotateZ(Math.PI/2),n.append(i,{color:e,rough:.4},n.at(t*1.5,.62,.04)),i.dispose()}),n.box(.2,.612,.035,.09,.03,.04,{color:"#39424c",rough:.9},{r:.005})}var Ir={w:.96,h:.54,y:1.02,z:-.115};function Hv(n){n.box(0,Ir.y-Ir.h/2-.014,Ir.z-.02,Ir.w+.028,Ir.h+.028,.034,{color:"#0f1011",rough:.3},{r:.006}),n.box(0,.05,-.18,.09,.98,.05,et,{r:.012}),n.box(0,.42,-.02,.5,.018,.3,It(),{r:.006}),n.tube([[-.34,.03,.18],[-.34,.045,-.2],[.34,.045,-.2],[.34,.03,.18]],.02,et,{bend:.06,sides:6});for(let e of[-1,1])for(let t of[.18,-.19])n.append(Lt,Cn,n.at(e*.34,.024,t,.018,.024,.024));n.box(-.1,.438,0,.2,.035,.14,{color:"#17181a",rough:.35},{r:.006}),n.box(0,Ir.y-Ir.h/2-.075,Ir.z,.52,.045,.05,{color:"#1a1b1d",rough:.8,stuff:ct.cloth},{r:.012,round:2})}function Gv(n,e,t){let i=Nt-.045,r=Math.max(2,Math.round(e/2.6)+1);mn(n,0,i,0,e,t,.045,.045,It(),.009),n.box(0,i-.06,0,e-1,.06,.06,et,{r:.008}),$e(r).forEach(a=>{let s=(a/(r-1)-.5)*(e-1.1);n.box(s,i-.075,0,.07,.075,t-.14,It(ct.woodZ),{r:.008});for(let o of[-1,1]){for(let l of[-1,1])n.tube([[s+l*.03,i-.02,o*(t/2-.15)],[s+l*.2,.004,o*(t/2-.11)]],.026,It(ct.woodY),{sides:4});n.box(s,.23,o*(t/2-.128),.27,.036,.02,It(),{r:.006})}n.box(s,.235,0,.026,.026,t-.25,It(ct.woodZ),{r:.006})}),mn(n,0,Nt-5e-4,0,e-.9,.07,.003,.02,et,.001)}function Vv(n){Zp(n,"laptop");let[e,t,i,r,a,,,s]=A0.laptop.panels[0],o=new je().makeRotationX(s).setPosition(e,pt+t,i),l=new Hn(1,1),c=(h,d,u,p,f,v,m=-.5)=>n.append(l,{color:f,rough:.35,glow:m},o.clone().multiply(new je().makeTranslation(h*r,d*a,v)).multiply(new je().makeScale(u*r,p*a,1)));c(0,0,1,1,"#1d2733",.0118,-.2),c(.1,-.02,.72,.84,"#e8e6df",.0122),c(-.39,0,.16,.8,"#33475a",.0122,-.4),[[.34,.5,"#c9563a"],[.2,.6,"#9aa3ab"],[.1,.56,"#9aa3ab"],[0,.6,"#9aa3ab"],[-.1,.36,"#9aa3ab"],[-.28,.6,"#7fa6bd"]].forEach(([h,d,u],p)=>c(.1-(.6-d)/2+.005,h,d,p===5?.16:p?.028:.05,u,.0126)),l.dispose()}function Wv(n){let r={color:"#f1f0ea",rough:.6},a={color:"#20262b",rough:.95},s=.135,o=.12;mn(n,0,.672-.024,0,2.42,1.35,.024,.008,{...ut,rough:.55},.003),n.box(0,.672-.025,0,.007,.0262,1.35+.002,et,{r:5e-4});for(let h of[-1,1])n.box(h*(2.42/2-.0105),.672-.001,0,.018,.0022,1.35-.004,r,{r:4e-4}),n.box(0,.672-.001,h*(1.35/2-.0105),2.42-.004,.0022,.018,r,{r:4e-4}),n.box(h*(2.42/4+.002),.672-.001,0,2.42/2-.02,.0021,.005,r,{r:4e-4});for(let h of[-1,1]){let d=h*.06,u=h*(2.42/2-.1),p=1.35/2-.12;n.tube([[d,.672-.045,-p],[u,.672-.045,-p],[u,.672-.045,p],[d,.672-.045,p]],.02,et,{sides:4,loop:!0,bend:.03});for(let f of[h*.24,h*(2.42/2-.28)]){n.tube([[f,.672-.05,-p+.1],[f,.085,-p+.1],[f,.085,p-.1],[f,.672-.05,p-.1]],.017,et,{sides:7,bend:.05});for(let v of[-1,1]){let m=new Jt(.036,.036,.022,18);m.rotateX(Math.PI/2),n.append(m,Cn,n.at(f,.036,v*(p-.13))),n.append(m,Ut,n.at(f,.036,v*(p-.13),.45,.45,1.15)),m.dispose(),n.box(f,.05,v*(p-.13),.03,.045,.04,et,{r:.006})}}n.tube([[h*.24,.25,0],[h*(2.42/2-.28),.25,0]],.01,et),n.tube([[0,.672-.03,h*(1.35/2-.03)],[0,.672-.03,h*(1.35/2+o)],[0,.672+s,h*(1.35/2+o)]],.0085,Ut,{bend:.012}),n.box(0,.672-.05,h*(1.35/2-.015),.045,.055,.03,Ut,{r:.005})}let l=1.35+o*2-.01;$e(5).forEach(h=>n.append($s,a,n.at(0,.672+.008+h*.0235,0,.0022,.0022,l))),$e(59).forEach(h=>n.append($s,a,n.at(0,.672+.063,(h/58-.5)*l,.0022,.118,.0022))),n.box(0,.672+.12,0,.0065,.013,l,r,{r:.002});let c=(h,d,u,p)=>{let f=Math.cos(u),v=Math.sin(u);gn(n,h,.672,d,.066,.005,Cn),gn(n,h,.672+.005,d,.066,.005,{color:p,rough:.75}),n.box(h+f*.098,.672+.001,d-v*.098,.092,.017,.025,It(),{r:.006,yaw:u})};c(-.92,.32,.6,"#b8322a"),c(.86,-.28,3.9,"#b8322a"),n.append(Lt,{color:"#f4f1e8",rough:.5},n.at(.42,.672+.0185,.14,.0177,.0177,.0177))}function Xv(n){let s={color:"#e9efe6",rough:.7},o={...ut,rough:.4};for(let p of[-1,1]){n.box(0,.5,p*(.68/2-.018),1.26,.785-.5,.036,o,{r:.008}),n.box(p*(1.26/2-.018),.5,0,.036,.785-.5,.68-.07,o,{r:.008}),n.box(0,.785-.004,p*(.68/2-.02),1.26+.016,.02,.056,bi(),{r:.006}),n.box(p*(1.26/2-.02),.785-.004,0,.056,.02,.68-.09,bi(ct.woodZ),{r:.006}),n.box(p*(1.26/2-.0375),.655,0,.003,.075,.18,et,{r:5e-4}),n.box(p*(1.26/2-.13),.655-5e-4,0,.004,.0016,.28,s,{r:3e-4});for(let f of[-1,1])n.box(p*(1.26/2-.084),.655-5e-4,f*.14,.094,.0016,.004,s,{r:3e-4});for(let f of[-1,1])n.tube([[p*(1.26/2-.1),.5+.04,f*(.68/2-.09)],[p*(1.26/2-.05),.03,f*(.68/2-.05)]],.036,bi(ct.woodY),{sides:4}),gn(n,p*(1.26/2-.05),0,f*(.68/2-.05),.027,.035,Cn,14);$e(10).forEach(f=>n.box(p*(1.26/2-.02),.785+.02,-.13+f*.026+(f>(p>0?6:3)?.03:0),.02,.02,.018,{color:p>0?"#2f63a3":"#bf3a2d",rough:.4},{r:.004})),jn(n,[p*(1.26/2-.02),.785+.03,-.17],[p*(1.26/2-.02),.785+.03,.17],.003,ln,6)}n.box(0,.5-.004,0,1.26-.06,.02,.68-.06,ti,{r:.002}),n.box(0,.655-.012,0,1.26-.07,.012,.68-.07,{color:"#2f7a47",rough:.75},{r:5e-4}),n.box(0,.655-5e-4,0,.005,.0016,.68-.074,s,{r:3e-4}),n.tube($e(22).map(p=>[Math.cos(p/22*6.2832)*.095,.655,Math.sin(p/22*6.2832)*.095]),.0022,s,{loop:!0,sides:4,flat:.5});let l=[1,2,3,5,5,3,2,1],c=[0,0,.235,.18,0,.115],h=[0,0,1,0,1,0,1,1],d=[.02,-.04,.03,0,.02,-.05,.03,-.01],u=[.1,0,-.5,.15,0,.55,0,0];l.forEach((p,f)=>{let v=(f-3.5)*1.09/7.2,m=d[f],y=h[f]?1:-1,x=.655+.078,g={color:h[f]?"#2f63a3":"#bf3a2d",rough:.4},b=Math.cos(u[f]),_=Math.sin(u[f]);jn(n,[v,x,m-.68/2-.13-(y<0?.08:0)],[v,x,m+.68/2+.13+(y>0?.08:0)],.0065,ln,10);let M=m+y*(.68/2+.2);n.tube([[v,x,M-y*.05],[v,x,M+y*.06]],.0165,Cn,{sides:10});for(let S of[-1,1])jn(n,[v,x,S*.68/2],[v,x,S*(.68/2+.011)],.0155,Cn,12);$e(p).forEach(S=>{let A=m+(S-(p-1)/2)*c[p],L=(C,O,T,k,D,q)=>n.append(q?Lt:$s,D,n.at(v-_*C,x+b*C,A,O,T,k,0,0,u[f]));L(.002,.02,.042,.032,g),L(-.038,.013,.042,.022,{color:"#efe9dc",rough:.5}),L(-.064,.022,.012,.024,ti),L(.036,.0115,.0125,.0115,{color:"#d8a47c",rough:.6},!0)})}),n.append(Lt,{color:"#f4f1e8",rough:.4},n.at(.06,.655+.0155,.12,.0155,.0155,.0155))}function jv(n){let i=(a,s,o)=>{let l=Math.min(1,Math.max(0,(a-s)/(o-s)));return l*l*(3-2*l)},r=(a,s)=>{let o=a/18,l=(o-.5)*Math.PI,c=s/30*Math.PI*2,h=.44*Math.max(1e-5,Math.cos(l))**.5*(1+.014*Math.sin(c*8+o*5)*Math.sin(o*Math.PI)),d=Math.cos(c)*h,u=Math.sin(c)*h-.04,p=i(o,.42,.75),f=.2+.205*Math.sin(l);return f+=p*(.36*i(-u,.02,.36)*(1-.35*(d/.44)**2)-.055*Math.exp(-(d*d+(u-.1)**2)/.045)),[d*(1-.12*p*i(-u,0,.4)),Math.max(0,f),u-.05*p*i(-u,.1,.4)]};n.skin($e(19).map(a=>$e(30).map(s=>r(a,s))),Xn),$e(6).forEach(a=>n.tube($e(17).map(s=>{let[o,l,c]=r(s+1,a*5+2);return[o*1.004,l+.001,c*1.004]}),.0042,Xn,{sides:5})),n.tube([[-.05,.655,-.33],[-.045,.72,-.35],[.045,.72,-.35],[.05,.655,-.33]],.009,Xn,{bend:.03,flat:.5,sides:6})}var R0=.345;function qv(n,e){let r=.11333333333333334,a=o=>({color:"#8b5f39",rough:.55,stuff:o}),s=Math.max(1,Math.round(e/1.4));$e(3).forEach(o=>{let l=.05+o*r;for(let c of[-1,1])n.box(0,l,c*(.48/2-.016),e-.03,r-.007,.022,a(ct.woodX),{r:.004}),n.box(c*(e/2-.016),l,0,.022,r-.007,.48-.05,a(ct.woodZ),{r:.004})}),$e(s+1).forEach(o=>{let l=(o/s-.5)*(e-.036);for(let c of[-1,1])n.box(l,0,c*(.48/2-.006),.036,.39,.02,et,{r:.003})});for(let o of[-1,1])n.box(0,.39-.008,o*(.48/2-.02),e+.012,.02,.06,a(ct.woodX),{r:.005}),n.box(o*(e/2-.02),.39-.008,0,.06,.02,.48-.08,a(ct.woodZ),{r:.005});n.box(0,R0-.05,0,e-.06,.05,.48-.06,{color:"#2b2018",rough:1},{r:.012,round:2})}var Zs={w:1.72,h:.968,y:1.06,z:-.12};function Yv(n){n.box(0,.06,-.08,1.92,.3,.42,{...ut,rough:.45},{r:.008}),n.box(0,.36,-.08,1.96,.028,.46,It(),{r:.008});for(let e of[-1,1])for(let t of[-.24,.08])n.box(e*.84,0,t,.05,.07,.05,et,{r:.004});$e(4).forEach(e=>{n.box((e-1.5)*.476,.075,.134,.468,.27,.014,{...ut,rough:.45},{r:.004}),n.box((e-1.5)*.476+(e%2?-.19:.19),.2,.146,.012,.09,.014,zt,{r:.004})}),n.box(0,Zs.y-Zs.h/2-.013,Zs.z-.022,Zs.w+.026,Zs.h+.026,.036,{color:"#0f1011",rough:.3},{r:.006});for(let e of[-1,1])n.tube([[e*.55,.392,.06],[e*.55,.4,-.13],[e*.55,.62,-.15]],.013,et,{bend:.03,sides:6});n.box(0,.39,.02,1,.062,.09,{color:"#1a1b1d",rough:.8,stuff:ct.cloth},{r:.022,round:2}),Qs(n,-.78,.388,-.02,.2,.03,.15,"#c9563a",.2),Qs(n,-.775,.418,-.02,.18,.022,.14,"#2f4858",-.1),n.lathe(.8,.388,-.04,[[0,0],[.045,0],[.066,.06],[.045,.13],[.022,.175],[.028,.195],[.02,.195],[.015,.175],[0,.15]],Js,28)}function C0(n,e,t=!1){let i=fn-.04,r=.64;n.box(0,0,0,e-.04,.09,r-.1,et,{r:.004}),n.box(0,.09,0,e-.004,i-.09,r-.05,{color:"#2a2c2c",rough:.8},{r:.002});let a=Math.max(1,Math.round(e/.5)),s=e/a;for(let o of[-1,1])$e(a).forEach(l=>{let c=(l+.5)*s-e/2,h=o*(r/2-.012);l%3===1&&!t?$e(3).forEach(d=>{let u=d?.17:.33,p=d?.435+(d-1)*.175:.1;n.box(c,p,h,s-.007,u-.006,.02,ut,{r:.0035}),n.box(c,p+u-.035,h+o*.017,s*.4,.009,.012,zt,{r:.004})}):(n.box(c,.1,h,s-.007,i-.106,.02,ut,{r:.0035}),n.box(c+(l%2?-1:1)*(s/2-.045),i-.2,h+o*.017,.009,.15,.012,zt,{r:.004}))})}var Fl={color:"#dcd8cf",rough:.22};function Zv(n,e){C0(n,e);let t=.72,i=-e*.22,r=[.4,.34],a=fn-.04,s=e-.004;n.box((-s/2+i-r[0]/2)/2,a,0,i-r[0]/2+s/2,.04,t,Fl,{r:.004}),n.box((s/2+i+r[0]/2)/2,a,0,s/2-i-r[0]/2,.04,t,Fl,{r:.004});for(let l of[-1,1])n.box(i,a,l*(t+r[1])/4,r[0],.04,(t-r[1])/2,Fl,{r:.002});n.box(i,a-.13,0,r[0]+.02,.01,r[1]+.02,Ut,{r:.002});for(let l of[-1,1])n.box(i+l*(r[0]/2+.004),a-.13,0,.01,.165,r[1]+.01,Ut,{r:.002}),n.box(i,a-.13,l*(r[1]/2+.004),r[0]+.01,.165,.01,Ut,{r:.002});gn(n,i,a-.121,0,.026,.003,ln,18),n.tube([[i,fn,-.23],[i,fn+.34,-.23],[i,fn+.34,-.04],[i,fn+.24,-.04]],.0105,zt,{bend:.1,sides:12}),gn(n,i,fn,-.23,.026,.012,zt,18),n.tube([[i+.02,fn+.05,-.23],[i+.075,fn+.075,-.23]],.005,zt,{sides:7});let o=(l,c)=>[e*l,fn,c];{let[l,c,h]=o(.12,.08);mn(n,l,c,h,.34,.22,.016,.02,bi(),.004),n.append(Lt,{color:"#d9a25a",rough:.85},n.at(l-.05,c+.045,h,.1,.038,.055,.35)),n.tube([[l+.1,c+.02,h-.07],[l+.13,c+.02,h+.08]],.007,et,{flat:.6})}{let[l,c,h]=o(.36,-.12);n.lathe(l,c,h,[[0,0],[.055,0],[.06,.01],[.13,.075],[.125,.075],[.055,.016],[0,.014]],Js,34),[["#c8372b",.02,.03],["#d7a02c",-.05,.02],["#7ea13f",.01,-.05],["#cf5a2a",.055,-.02],["#c8372b",-.03,-.035]].forEach(([d,u,p],f)=>n.append(Lt,{color:d,rough:.35},n.at(l+u,c+.062+(f>2?.018:0),h+p,.037,.035,.037)))}{let[l,c,h]=o(.4,.2);n.lathe(l,c,h,[[0,0],[.034,0],[.036,.1],[.03,.115],[.03,.13],[0,.13]],{color:"#8a5a33",rough:.3},20),n.lathe(l-.085,c,h+.01,[[0,0],[.034,0],[.036,.075],[.03,.088],[.03,.1],[0,.1]],{color:"#e8dcc0",rough:.35},20)}}function Kv(n,e){C0(n,e),n.box(0,fn-.04,0,e-.004,.04,.72,Fl,{r:.004});let t=fn;for(let i of[-1,1])for(let r of[-1,1])gn(n,-.06+i*.21,t,r*.14,.018,.03,Cn,12);n.box(-.06,t+.03,0,.52,.09,.4,Ut,{r:.012,round:2}),n.box(-.06,t+.12,-.1,.5,.17,.18,ut,{r:.012}),n.box(-.06,t+.27,-.02,.54,.13,.38,ut,{r:.03,round:2}),n.box(-.06,t+.118,.1,.44,.006,.18,et,{r:.002}),$e(9).forEach(i=>n.box(-.06-.2+i*.05,t+.122,.1,.012,.004,.17,Ut,{r:.001}));for(let i of[-.17,.05])gn(n,i,t+.225,.08,.036,.05,ln,22),gn(n,i,t+.205,.08,.034,.022,ln,22),n.tube([[i,t+.215,.11],[i,t+.2,.24]],.011,bi(ct.woodZ),{sides:10}),n.tube([[i,t+.206,.08],[i,t+.185,.085]],.008,ln);n.tube([[.18,t+.29,.14],[.215,t+.26,.18],[.215,t+.13,.19]],.0055,ln,{bend:.03}),n.box(-.06,t+.31,.171,.3,.05,.006,{color:"#101214",rough:.2},{r:.002}),n.append(Lt,{color:"#7df0a2",rough:.4,glow:-1.6},n.at(-.16,t+.335,.176,.006,.006,.004)),$e(8).forEach(i=>n.lathe(-.25+i%4*.085,t+.4,-.08+Math.floor(i/4)*.09,[[0,0],[.022,0],[.033,.04],[.029,.04],[.02,.006],[0,.006]],Js,16)),n.lathe(-.17,t+.128,.09,[[0,0],[.02,0],[.032,.045],[.028,.045],[.018,.008],[0,.008]],Js,18),n.box(.34,t,-.04,.15,.22,.19,et,{r:.02,round:2}),n.lathe(.34,t+.22,-.04,[[.05,0],[.078,.16],[.074,.165],[0,.17]],{color:"#4a2d1b",rough:.25},24),n.box(.34,t,.09,.1,.012,.09,et,{r:.004})}function Jv(n){for(let i of[-1,1])for(let r of[-1,1])gn(n,i*.25,0,r*.22,.022,.045,ln,14);n.box(0,.045,-.03,.62,1.6,.62-.1,S0,{r:.06,round:3}),n.box(0,.06,.235,.62,.5,.075,S0,{r:.034,round:3}),n.box(0,.572,.235,.62,1.06,.075,S0,{r:.034,round:3}),n.box(0,.555,.2,.62-.03,.02,.03,Cn,{r:.004});for(let[i,r]of[[.3,.16],[.72,.3]])n.tube([[-.62/2+.07,i,.27],[-.62/2+.07,i+.02,.32],[-.62/2+.07,i+r-.02,.32],[-.62/2+.07,i+r,.27]],.0115,ln,{bend:.03,sides:10});n.box(.02,1.48,.274,.2,.035,.006,ln,{r:.002}),[["#e3b04b",.12,1.18,.1],["#4c7a94",.2,1.05,-.12],["#f0ece2",.05,1.02,.05]].forEach(([i,r,a,s])=>n.box(r,a,.2735,.075,.095,.0015,{color:i,rough:.8},{r:5e-4,roll:s}))}var S0={color:"#ffffff",paint:!0,rough:.16};function $v(n){n.box(0,.02,0,.3,.84,.3,zl,{r:.022,round:2}),n.box(0,0,0,.27,.03,.27,et,{r:.004}),n.box(0,.52,.13,.22,.2,.045,{color:"#2b2f33",rough:.5},{r:.01}),n.box(0,.5,.17,.2,.014,.08,Ut,{r:.004}),[["#3a7fb8",-.045],["#c0392b",.045]].forEach(([e,t])=>{n.tube([[t,.68,.15],[t,.68,.185],[t,.645,.187]],.009,zl,{bend:.012}),n.box(t,.686,.172,.022,.01,.022,{color:e,rough:.4},{r:.003})}),n.lathe(0,.86,0,[[.07,0],[.085,.004],[.07,.02],[.05,.022]],zl,26),$e(6).forEach(e=>n.lathe(.115,.3+e*.012,.155,[[.022,.05],[.03,0]],Ks,14))}function Qv(n){gn(n,0,0,0,.15,.016,et,34),n.tube([[0,.01,0],[0,1.33,0]],.0095,et,{sides:10}),n.append(Lt,zt,n.at(0,1.045,0,.018,.022,.018)),n.tube([[.03,1.12,0],[.03,.98,0]],.0012,zt,{sides:4}),n.lathe(0,1.14,0,[[.225,0],[.175,.27],[.17,.27],[.22,0]],{color:"#f1e2c6",rough:.95,stuff:ct.cloth,glow:1.15},40),n.append(Lt,{color:"#ffe3b4",rough:.4,glow:6},n.at(0,1.27,0,.035,.045,.035)),n.append(Lt,zt,n.at(0,1.43,0,.012,.014,.012))}function ex(n){n.lathe(0,2.12,0,[[.215,0],[.205,.075],[.14,.155],[.045,.19],[.03,.24],[0,.245]],ut,40),n.lathe(0,2.12,0,[[0,.17],[.135,.148],[.2,.072],[.212,.002]],{color:"#fff3dd",rough:.7,glow:.75},40),n.append(Lt,{color:"#ffe2b0",rough:.4,glow:7},n.at(0,2.2,0,.045,.05,.045)),n.tube([[0,2.36,0],[0,3.24,0]],.0045,et,{sides:6})}function tx(n){n.box(0,2.3,0,1.7,.05,.055,et,{r:.006}),n.box(0,2.294,0,1.66,.01,.04,{color:"#fff1d8",rough:.6,glow:5},{r:.002});for(let e of[-1,1])n.tube([[e*.7,2.35,0],[e*.7,3.24,0]],.0025,et,{sides:4})}var nx=[n=>n.lathe(0,0,0,[[0,0],[.14,0],[.15,.01],[.2,.3],[.205,.33],[.19,.335],[.18,.3],[0,.29]],{...ut,rough:.6},34),n=>{n.lathe(0,.07,0,[[0,0],[.16,0],[.18,.012],[.18,.27],[.172,.275],[.165,.24],[0,.23]],{...ut,rough:.3},34),$e(4).forEach(e=>{let t=e*Math.PI/2+.4;n.tube([[Math.cos(t)*.185,.19,Math.sin(t)*.185],[Math.cos(t)*.185,0,Math.sin(t)*.185]],.011,It(ct.woodY),{sides:8})}),n.tube($e(24).map(e=>[Math.cos(e/24*6.2832)*.185,.1,Math.sin(e/24*6.2832)*.185]),.008,It(),{loop:!0,sides:6})},n=>{$e(9).forEach(e=>{let t=e/9,i=.15+.045*Math.sin(t*2.6);n.tube($e(26).map(r=>[Math.cos(r/26*6.2832)*i,.02+e*.035,Math.sin(r/26*6.2832)*i]),.019,{...ut,rough:.95,stuff:ct.cloth},{loop:!0,sides:6})}),n.lathe(0,.27,0,[[.17,0],[0,0]],Ks,20)}],E0=(n,e,t)=>n.lathe(0,e,0,[[t,0],[t*.6,.01],[0,.012]],{color:"#2b2018",rough:1},22);function Ol(n,e,t,i,r,a,s,{droop:o=.8,fold:l=.18,n:c=6,tip:h=1.4,notch:d=0}={}){let u=new Ar(0,t,0),p=new U,f=n.position.length/3,v=0,m=0,y=i;for(let x=0;x<=c;x++){let g=x/c,b=a/2*Math.pow(Math.sin(Math.PI*Math.pow(g,.75)*.96+.09),h)*(d&&x%2&&x<c?1-d:1);for(let _ of[-1,0,1])p.set(v,m+(_?b*l*2:0),_*b).applyEuler(u),n.position.push(e[0]+p.x,e[1]+p.y,e[2]+p.z),n.tone.push(_?0:1,g,s);if(v+=Math.cos(y)*r/c,m+=Math.sin(y)*r/c,y-=o/c,x<c)for(let _ of[0,1]){let M=f+x*3+_;n.index.push(M,M+3,M+1,M+1,M+3,M+4)}}}var P0={fig(n,e,t){let i=[t.range(-.05,.05),t.range(-.05,.05)],r=1.12;e.tube([[0,.28,0],[i[0],.7,i[1]],[i[0]*1.6,r,i[1]*1.6]],.013,{color:"#6e5a45",rough:.9},{bend:.15}),$e(34).forEach(a=>{let s=a/34,o=.48+s*(r-.46),l=(o-.28)/.84;Ol(n,[i[0]*l*1.6,o,i[1]*l*1.6],a*2.4,t.range(.35,.95),t.range(.2,.3),t.range(.12,.17),0,{droop:1.3,tip:.8,fold:.12})})},monstera(n,e,t){$e(15).forEach(i=>{let r=i*2.4,a=t.range(.35,.78)*(1-i/40),s=.12+a*.36,o=Math.cos(r)*s,l=Math.sin(r)*s,c=.28+a;e.tube([[0,.28,0],[o*.35,.28+a*.75,l*.35],[o,c,l]],.0055,{color:"#5b7a43",rough:.7},{bend:.2,sides:6}),Ol(n,[o,c,l],-r,t.range(-.1,.4),t.range(.26,.36),t.range(.24,.32),1,{droop:1.1,n:11,tip:.7,fold:.08,notch:.42})})},snake(n,e,t){$e(17).forEach(i=>{let r=i*2.4,a=.03+.09*Math.sqrt(i/17);Ol(n,[Math.cos(r)*a,.27,Math.sin(r)*a],-r,1.5-i*.014,t.range(.5,.85),t.range(.055,.075),2,{droop:-.12,n:8,tip:.55,fold:.45})})},palm(n,e,t){$e(12).forEach(i=>{let r=i*2.4,a=t.range(1,1.42),s=t.range(.75,1.02),o=9,l=[],c=0,h=.28,d=a;for(let u=0;u<=o;u++)l.push([Math.cos(r)*c,h,Math.sin(r)*c]),c+=Math.cos(d)*s/o,h+=Math.sin(d)*s/o,d-=.17;e.tube(l,.0045,{color:"#7a8f4e",rough:.7},{sides:5});for(let u=3;u<=o;u++)for(let p of[-1,1])for(let f of[0,.5]){let v=u-f,m=Math.floor(v),y=v-m,x=l[m].map((g,b)=>g+(l[Math.min(o,m+1)][b]-g)*y);Ol(n,x,-r+p*(1.05-u*.05),.25,.27*(1-(u/o-.55)**2),.027,3,{droop:1,n:4,tip:.6})}})}};function Jp(n,e){let t={position:[],tone:[],index:[]},i=kl();return P0[n](t,i,e),$p(t,i)}function $p(n,e){let t=new st;return t.setAttribute("position",new Xe(n.position,3)),t.setAttribute("aLeaf",new Xe(n.tone,3)),t.setIndex(n.index),t.computeVertexNormals(),{leaves:t,stems:e.build()}}var L0=Object.keys(P0);function Qp(n,e,t){let i={position:[],tone:[],index:[]},r=kl(),a=Math.max(2,Math.round(n/.5)),s=["monstera","snake","fig","snake","palm","monstera","snake"],o=Math.floor(t()*s.length);return $e(a).forEach(l=>{let c=s[(o+l)%s.length],h={palm:.78,fig:.86,monstera:.92,snake:.95}[c]*t.range(.88,1.1),d=t()*6.283,u=Math.cos(d)*h,p=Math.sin(d)*h,f=((l+.5)/a-.5)*(n-.2),v=t.range(-.05,.05),m=i.position.length,y=([x,g,b])=>[f+x*u+b*p,e+(g-.28)*h,v-x*p+b*u];P0[c](i,{tube:(x,g,b,_)=>r.tube(x.map(y),g*h,b,_)},t);for(let x=m;x<i.position.length;x+=3)[i.position[x],i.position[x+1],i.position[x+2]]=y(i.position.slice(x,x+3))}),$p(i,r)}function ef(n){return n.material({key:"office-leaf",side:ir,room:!0,vertexPars:"attribute vec3 aLeaf; varying vec3 vLeaf, vShape;",vertex:"vLeaf = aLeaf; vShape = position;",fragmentPars:"varying vec3 vLeaf, vShape;",surface:`
      float rib = smoothstep(.86, 1., vLeaf.x), kind = floor(vLeaf.z + .5), n = texture2D(uGrain, vShape.xz * 1.7 +
      vShape.y).r;
      vec3 green = kind < .5 ? vec3(.075, .165, .05) : kind < 1.5 ? vec3(.05, .15, .055) : kind < 2.5 ? vec3(.06, .13,
      .07) : vec3(.11, .21, .055);
      if (kind > 1.5 && kind < 2.5) { float band = texture2D(uGrain, vec2(vLeaf.y * 1.1, vShape.x * .2)).g;
      green = mix(green, vec3(.25, .33, .2), smoothstep(.5, .62, band));
      green = mix(vec3(.52, .5, .2), green, smoothstep(.02, .2, vLeaf.x)); rib = 0.; }
      diffuseColor.rgb = green * (.7 + .7 * n) + rib * vec3(.1, .13, .05); stRough = .42 + .2 * n;
        stCavity = .62 + .38 * smoothstep(.25, .9, vShape.y);`,light:"reflectedLight.directDiffuse += material.diffuseColor * vec3(1.3, 1.35, .5) * directionalLights[0].color * stSun * (.1 + .32 * max(0., -dot(stNormal, uSunDir)));"})}var ix={oak:{...jp,stuff:ct.woodX,rough:.5},walnut:{...qp,stuff:ct.woodX,rough:.46},birch:{color:"#dcc6a0",stuff:ct.woodX,rough:.5},white:{color:"#ece9e2",rough:.36},black:{color:"#232426",rough:.42},sage:{color:"#8b9c86",rough:.45},navy:{color:"#2b3d54",rough:.45},brick:{color:"#a4523a",rough:.45}},rs={"desk-frame":Ev,"desk-drawers":Av,"desk-kit":Cv,"chair-task":xv,"chair-shell":_v,"chair-leather":bv,stool:Mv,armchair:Sv,whiteboard:Bv,television:Hv,fridge:Jv,cooler:$v,"laptop-open":Vv,"table-tennis":Wv,"table-football":Xv,beanbag:jv,cinema:Yv,"lamp-floor":Qv,"pendant-dome":ex,"pendant-line":tx,"soil-0":n=>E0(n,.29,.18),"soil-1":n=>E0(n,.3,.166),"soil-2":n=>E0(n,.275,.165),pillow:n=>n.cushion(0,0,0,.34,.34,.13,Xn,{puff:.62,seg:9}),glasses:n=>$e(3).forEach(e=>n.lathe(e*.1-.1,0,e%2*.05,[[0,.006],[.026,0],[.03,.004],[.034,.1],[.032,.1],[.027,.01],[0,.01]],ut,20)),carafe:n=>n.lathe(0,0,0,[[0,.006],[.045,0],[.052,.01],[.05,.11],[.026,.17],[.032,.21],[.03,.21],[.024,.17],[.047,.11],[0,.012]],ut,26),bottle:n=>n.lathe(0,.87,0,[[.03,0],[.045,.03],[.125,.07],[.13,.09],[.13,.15],[.124,.16],[.13,.17],[.13,.3],[.11,.34],[0,.345]],ut,34)};for(let[n,e]of Object.entries(Pv))rs["lamp-"+n]=e;for(let[n,e]of Object.entries(Dv))rs["thing-"+n]=e;for(let[n,e]of Object.entries(ix))rs["top-"+n]=Tv(e);for(let n of Object.keys(A0))rs["screen-"+n]=e=>Zp(e,n);nx.forEach((n,e)=>{rs["pot-"+e]=n});var Xp={sofa:(n,e)=>wv(n,e),island:(n,e)=>Zv(n,e),espresso:(n,e)=>Kv(n,e),shelf:(n,e,t=41)=>Fv(n,e,ts(t)),project:(n,e,t)=>Gv(n,e,t),planter:(n,e)=>qv(n,e),cabinet:(n,e)=>{C0(n,e,!0),n.box(0,fn-.04,0,e-.004,.04,.7,It(),{r:.005})},table:(n,e,t)=>kv(n,e,t),round:(n,e)=>Ov(n,e),low:(n,e)=>zv(n,e)},rx=/^(thing|lamp|desk-kit|screen|laptop|top|glasses|carafe)/,ax=new Set(["pendant-dome","pendant-line","lamp-floor"]);function I0(n,e,{casts:t=!0}={}){let i=Ys(n,{vertexColors:!0,baked:!0,room:!0}),r=sx(n),a=new Map,s=new Ct,o=new He,l=new Set;s.rotation.order="YXZ";function c(d){if(a.has(d))return a.get(d);let u=kl(),[p,...f]=d.split(":");Xp[p]?Xp[p](u,...f.map(Number)):rs[d](u);let v=u.build(),m=rx.test(d);ax.has(d)||Vp(v,m?{cell:.012,reach:.12,floor:!/^(top|screen|lamp|desk-kit)/.test(d)}:{});let y={name:d,geometry:n.keep(v),copies:[],mesh:null,twin:null};return a.set(d,y),y}let h=d=>["glasses","carafe","bottle"].includes(d);return{put(d,u,p,f,{yaw:v=0,pitch:m=0,roll:y=0,scale:x=1,color:g="#ffffff"}={}){let b=c(d),_={entry:b,x:u,y:p,z:f,yaw:v,pitch:m,roll:y,scale:x,color:g};return b.copies.push(_),l.add(b),{remove(){let M=b.copies.indexOf(_);M>=0&&(b.copies.splice(M,1),l.add(b))},paint(M){_.color=M,l.add(b)}}},flush(){l.forEach(u=>{if(u.mesh&&(e.remove(u.mesh),u.mesh.dispose(),u.twin&&u.twin.parent.remove(u.twin),u.mesh=u.twin=null),!u.copies.length)return;let p=u.mesh=new Ni(u.geometry,h(u.name)?r:i,u.copies.length);u.copies.forEach((f,v)=>{s.position.set(f.x,f.y,f.z),s.rotation.set(f.pitch,f.yaw,f.roll),s.scale.setScalar(f.scale),s.updateMatrix(),p.setMatrixAt(v,s.matrix),p.setColorAt(v,o.set(f.color))}),p.frustumCulled=!1,p.raycast=()=>{},p.renderOrder=h(u.name)?3:0,e.add(p),t&&!h(u.name)&&(u.twin=n.casts(p,{solid:!/^(lamp|pendant|chair)/.test(u.name)}))});let d=l.size>0;return l.clear(),d&&n.changed(),d}}}function D0(n,{key:e,tint:t="#dfe9e6",veil:i=.06,sink:r=!1,frost:a=null}){return n.material({key:"glass-"+e,room:!0,sink:r,side:ir,setup:s=>{s.transparent=!0,s.depthWrite=!1,s.blending=Rl,s.blendSrc=qs,s.blendDst=Cs,s.premultipliedAlpha=!1},uniforms:{uGlass:{value:new He(t)},...a?{uFrost:a}:{}},vertexPars:a?"attribute float aTall; varying float vTall;":"",vertex:a?"vTall = aTall;":"",fragmentPars:"uniform vec3 uGlass; "+(a?"varying float vTall; uniform float uFrost;":""),surface:"diffuseColor.rgb = uGlass * .02; stRough = .04; stMetal = 0.; stCavity = 1.;",finish:`
      float edge = pow(1. - clamp(abs(dot(geometryViewDir, normal)), 0., 1.), 4.), calm = isOrthographic ? 1. : 1. -
      .85 * smoothstep(12., 42., length(vViewPosition));      // far off and seen flat, glass and bars would flicker
      gl_FragColor.a = clamp(${i.toFixed(3)} + .55 * edge * calm, 0., 1.);
      gl_FragColor.rgb = outgoingLight * (.55 + 1.6 * edge) * calm + uGlass * ${(i*.25).toFixed(4)}
      * (uSkyLight + uLamp * .1);
      ${a?`if (vTall > 0.) {
        float line = abs(fract(vTall * 13.) - .5), w = fwidth(vTall) * 13., film = smoothstep(.98, .99, vTall) *
        smoothstep(1.62, 1.61, vTall) * mix(smoothstep(.22 - w, .22 + w, line), .56, clamp(w * 1.2 - .2, 0., 1.)) *
        uFrost * .62;
        vec3 lit = (reflectedLight.indirectDiffuse + reflectedLight.directDiffuse) * 24.;
        gl_FragColor.rgb = mix(gl_FragColor.rgb, lit * uGlass, film); gl_FragColor.a = mix(gl_FragColor.a, 1., film);
      }`:""}`})}var sx=n=>D0(n,{key:"ware",tint:"#d4e6ea",veil:.1});var ox={top:"oak walnut birch white black sage navy brick",legs:"ink white sand sun rust rose sage sea sky plum",mat:"house ink white sand sun rust rose sage sea sky plum",chair:"task shell leather",fabric:"house ink white sand sun rust rose sage sea sky plum",screen:"wide duo laptop",show:"code design figures writing board",lamp:"arm globe mushroom none",accent:"rust ink white sand sun rose sage sea sky plum",things:"mug books notebook pens headphones frame cactus succulent duck rocket trophy radio camera globe console clock"},eo=Object.fromEntries(Object.entries(ox).map(([n,e])=>[n,e.split(" ")])),lx=Object.keys(eo),cx=5;var hx={ink:"#1d1f21",white:"#e9e5dc",sand:"#c9b592",sun:"#d3a146",rust:"#c4552f",rose:"#c98a86",sage:"#5c7a5a",sea:"#33566b",sky:"#8fb0c4",plum:"#5b3d55"};var to=(n,e)=>hx[n]||e;function ux(n,e){return eo.things.map(t=>[n(),t]).sort((t,i)=>t[0]-i[0]).slice(0,e).map(t=>t[1])}function tf(n){let e=ts(n);return{top:"oak",legs:"ink",mat:"house",chair:"task",fabric:"house",screen:e()<.25?"duo":"wide",show:e.pick(eo.show),lamp:e.pick(["arm","arm","globe","mushroom"]),accent:e.pick(["rust","sea","sun","white","sage"]),things:ux(e,2+Math.floor(e()*3))}}function nf(n,e){let t={};for(let i of lx){let r=n&&n[i];i==="things"?t.things=Array.isArray(r)?r.filter(a=>eo.things.includes(a)).slice(0,cx):e.things:t[i]=eo[i].includes(r)?r:e[i]}return t}var ni={eaves:3.16,ridge:4.7,base:.95,wall:.3,partition:2.35},vn={n:0,s:1,w:2,e:3},no=4,io={n:5,s:6,w:7,e:8},N0={city:{floor:0,tone:"#4a3324",boards:"oak",tint:"#e2bd94",wall:"brick",size:[2.05,1.62],wallTint:"#9c4f3b",steel:"#1b1d1f",sill:"#2a2b2b",carpet:"#46525c",tiles:["#ece8de","#23282b"],sofa:"#5f6f6b",pillow:["#d0693f","#d9b56a"],sea:"#33566b",ember:"#c4552f",fridge:"#c4522d",cabinet:"#36504a",slat:"#b98a58",pots:["#d8d2c6","#3b4045","#b46a48"],rug:["#ece3d0","#2a3a42","#c0613b","#d9a95c"],mat:"#2c3033"},paris:{floor:1,tone:"#7d674c",boards:"oak",tint:"#f6e4cd",wall:"stone",size:[2.6,1.3],wallTint:"#dccfb4",steel:"#22342f",sill:"#c9bca2",carpet:"#5a2f3a",tiles:["#efe9dc","#1f2020"],sofa:"#3e5a50",pillow:["#d9a7a0","#e4cf9c"],sea:"#3d5c52",ember:"#8f3b45",fridge:"#e9dcc3",cabinet:"#e4ddcf",slat:"#8a6242",pots:["#efe8da","#b98a5e","#2f4a44"],rug:["#efe6d6","#6b2c39","#c9a15a","#2f4a45"],mat:"#3a2a24"},space:{floor:3,tone:"#5f6a75",boards:"hull",tint:"#8896a3",wall:"hull",size:[3.2,2.4],wallTint:"#d5dbe1",steel:"#d5dae0",sill:"#aeb6bf",carpet:"#26364a",tiles:["#dfe5ea","#56697c"],sofa:"#d8dce0",pillow:["#e0873d","#6fc3d6"],sea:"#2f6a86",ember:"#e07b32",fridge:"#eef1f4",cabinet:"#cfd6dd",slat:"#7f8d9b",pots:["#eef0f2","#9aa6b2","#e07b32"],rug:["#dfe4e8","#22324a","#e08a3c","#6fb7cc"],mat:"#1c2530"},athens:{floor:2,tone:"#b9b0a0",boards:"marble",tint:"#c9bda8",wall:"stone",size:[3,1.5],wallTint:"#efe4cc",steel:"#7a5c38",sill:"#f1e8d6",carpet:"#2f5a74",tiles:["#f2ece0","#2c6484"],sofa:"#e6dcc6",pillow:["#2f6f93","#c8834c"],sea:"#2e6b8c",ember:"#b8643c",fridge:"#2f6f93",cabinet:"#e9e0cd",slat:"#a77e52",pots:["#b8613a","#f1e9da","#c98b5c"],rug:["#f3ead8","#275f80","#c57a45","#d9b56a"],mat:"#5a4026"},delphi:{floor:2,tone:"#8f8068",boards:"marble",tint:"#b3986c",wall:"polygonal",size:[2.6,2.6],wallTint:"#efe0c4",steel:"#4a3a28",sill:"#cbb994",carpet:"#5d5138",tiles:["#d3c19b","#8c3f20"],sofa:"#b9a988",pillow:["#8a4a34","#59653f"],sea:"#5b6a44",ember:"#a5512f",fridge:"#e8dcc0",cabinet:"#7b8257",slat:"#94683f",pots:["#b5633d","#8f8b6c","#d3bf98"],rug:["#eadfc6","#59352a","#7b8257","#cf9a4d"],mat:"#40301f"},bishop:{floor:0,tone:"#5a3d28",boards:"oak",tint:"#d6a675",wall:"fieldstone",size:[2.8,2.8],wallTint:"#ddd6ca",steel:"#33281f",sill:"#7a573b",carpet:"#4d5a4c",tiles:["#e6dcc8","#2f6a68"],sofa:"#8a6547",pillow:["#c2603a","#3f8583"],sea:"#2f6f6d",ember:"#b5522e",fridge:"#3f8583",cabinet:"#8a9277",slat:"#9a6238",pots:["#b4613c","#d9cdb6","#3f7d7a"],rug:["#eadcc2","#7a3322","#2f6f6d","#d29a45"],mat:"#3a2b1f"},hollow:{floor:1,tone:"#3b2619",boards:"oak",tint:"#a8714a",wall:"brick",size:[2.05,1.62],wallTint:"#6e3b33",steel:"#17130f",sill:"#3a2417",carpet:"#4a1a22",tiles:["#cfc6b4","#2a2226"],sofa:"#5b1f2a",pillow:["#b08d4a","#2c3a36"],sea:"#2d4640",ember:"#8e2f2a",fridge:"#2c3a36",cabinet:"#3a2a24",slat:"#6b4226",pots:["#2d2a2c","#7c4a35","#8e8672"],rug:["#d9c7a2","#4a1420","#1f2e2c","#a9803f"],mat:"#1d1512"},hongkong:{floor:0,tone:"#4d3220",boards:"oak",tint:"#c48a58",wall:"brick",size:[2.05,1.62],wallTint:"#4f8069",steel:"#17201e",sill:"#24332e",carpet:"#5a2426",tiles:["#ece6d4","#2c6a55"],sofa:"#2c5a4b",pillow:["#c23a2c","#d9ad4a"],sea:"#2a5d63",ember:"#c0392b",fridge:"#c0392b",cabinet:"#2c5a4b",slat:"#8a5a36",pots:["#35708f","#ebe7da","#b5523a"],rug:["#eadfc4","#7a1f22","#2c5a4b","#d9a441"],mat:"#231f1b"},lofoten:{floor:0,tone:"#9c8566",boards:"oak",tint:"#f6e2c8",wall:"boards",size:[1.7,1.7],wallTint:"#a5291c",steel:"#22282b",sill:"#e9e6dd",carpet:"#5b6b73",tiles:["#eef0ee","#33505c"],sofa:"#d8d2c5",pillow:["#a8322a","#6d8794"],sea:"#365a68",ember:"#a8322a",fridge:"#a8322a",cabinet:"#e3e1d8",slat:"#c7a57a",pots:["#e8e6df","#52636b","#a8322a"],rug:["#ece8de","#2f4a57","#a8322a","#93a4aa"],mat:"#2b3236"},kyoto:{floor:0,tone:"#8a6f4d",boards:"oak",tint:"#efd3a4",wall:"boards",size:[1.4,1.4],wallTint:"#7d6552",steel:"#33281f",sill:"#5a4030",carpet:"#a39c6c",tiles:["#ece6d8","#3b4a4a"],sofa:"#c9bfa6",pillow:["#7c2f35","#3c4a63"],sea:"#3c4a63",ember:"#a63d2c",fridge:"#3b4a4a",cabinet:"#4b382b",slat:"#a37a4c",pots:["#3f4a4c","#d9d2c0","#7a5a42"],rug:["#e8dfc8","#34405a","#8c3a30","#a9a173"],mat:"#2a231e"},marrakech:{floor:2,tone:"#9a6a4a",boards:"bejmat",tint:"#ffffff",wall:"pise",size:[2.4,2.4],wallTint:"#d08a63",steel:"#2f241c",sill:"#8a4f33",carpet:"#8c3b2a",tiles:["#efe6d2","#1f6a72"],sofa:"#e4d6bd",pillow:["#c4572e","#1f6a72"],sea:"#1f6a72",ember:"#c4572e",fridge:"#1f6a72",cabinet:"#7b4a2e",slat:"#9c6536",pots:["#1f4f8f","#c98a4e","#e6d9be"],rug:["#ecdcbc","#8a2b22","#1f5a66","#d89a3c"],mat:"#40281c"}},dx=`
  vec2 at = vWorld.xz; vec4 tex, rel; vec2 n;
  float broad = texture2D(uGrain, at * .061).r, mid = texture2D(uGrain, at * .27).g;
  if (uFloorKind > .5 && uFloorKind < 1.5) {
                         // chevron: boards at 45 degrees, mirrored column by column
    float wide = .74, col = floor(at.x / wide), f = at.x / wide - col, side = mod(col, 2.) * 2. - 1., bw = .118;
    float across = (at.y + side * (f - .5) * wide) / bw, row = floor(across), v = across - row, pick = h12(vec2(col,
    row) + 5.), r12 = mod(row + col * 5., 12.);
    vec2 uv = vec2((floor(pick * 2.) + .13 + f * .56 - h12(vec2(r12, 3.)) * 2.) / 2., (r12 + v) / 12.);
    vec2 dx = vec2(dFdx(at.x) / wide * .28, (dFdx(at.y) + side * dFdx(at.x)) / bw / 12.), dy = vec2(dFdy(at.x) / wide *
    .28, (dFdy(at.y) + side * dFdy(at.x)) / bw / 12.);
    tex = textureGrad(uFloor, uv, dx, dy); rel = textureGrad(uFloorN, uv, dx, dy); n = rel.xy * 2. - 1.;
    n = vec2(n.x + n.y * side, n.y - n.x * side) * .7071;
    float seam = min(f, 1. - f) * wide, w = fwidth(at.x);
    tex.rgb *= mix(1., .45, (1. - smoothstep(.002, .004 + w, seam)) * min(1., .006 / max(w, 1e-4)));
    tex.rgb *= .8 + .4 * h12(vec2(col, row));
  } else {
    vec2 uv = uFloorKind < .5 ? at / vec2(3.6, 2.1) : uFloorKind < 2.5 ? at / 3.1 : at / 4.;
    tex = texture2D(uFloor, uv); rel = texture2D(uFloorN, uv); n = rel.xy * 2. - 1.;
  }
  vec3 base = tex.rgb * uFloorTint * (.82 + .36 * broad);
  stRough = clamp(tex.a + (mid - .5) * .3 + (broad - .5) * .2, .16, 1.);
  float away = clamp(1.3 - fwidth(at.x) * 14., 0., 1.);
  stNormal = normalize(stN + vec3(n.x, 0., n.y) * (uFloorKind > 1.5 ? .7 : .5) * away);
  if (uFloorKind > 2.5) {                                            // light let into the deck
    vec2 g = abs(fract(at / vec2(4.75, 7.25)) - .5) * vec2(4.75, 7.25);
    float line = min(2.375 - g.x, 3.625 - g.y), w = fwidth(at.x);
    float lit = (1. - smoothstep(.012, .016 + w, line)); stGlow = vec3(.55, .86, 1.) * lit * 1.5;
    base = mix(base, vec3(.02), smoothstep(.05, .04, line));
  }
  diffuseColor.rgb = base; stCavity = 1.;
`,px=`
  vec2 at = abs(stN.x) > .5 ? vec2(vWorld.z, vWorld.y) : vec2(vWorld.x, vWorld.y);
  vec3 side = abs(stN.x) > .5 ? vec3(0., 0., 1.) : vec3(1., 0., 0.);
  if (stN.y > .5) at = vWorld.xz;
  vec4 tex = texture2D(uWall, at / uWallSize), rel = texture2D(uWallN, at / uWallSize); vec2 n = rel.xy * 2. - 1.;
  float broad = texture2D(uGrain, at * .13).r;
  diffuseColor.rgb = tex.rgb * mix(vec3(.72, .69, .64), uWallTint, uWallMasked > .5 ? smoothstep(.2, .8, rel.a) : 1.) *
  (.76 + .48 * broad); stRough = tex.a;
  diffuseColor.rgb *= mix(.68, 1., smoothstep(.0, .3, vWorld.y));
  stNormal = normalize(stN + (side * n.x + vec3(0., 1., 0.) * n.y) * .85);
`,fx=`
  vec2 at = vWorld.xz; vec4 rel = texture2D(uPileN, at * 1.9);
  float pile = texture2D(uPile, at * 1.9).r, broad = texture2D(uGrain, at * .11).r, mid = texture2D(uGrain, at * .9).g,
  away = clamp(1.4 - fwidth(at.x) * 26., 0., 1.);
  vec3 dye = vRug.x < 0. ? uCarpet : texture2D(uRugs, vRug).rgb;
  diffuseColor.rgb = dye * mix(.74, pile * 1.16, away) * (.84 + .2 * broad + .16 * mid); stRough = .97;
  stNormal = normalize(stN + vec3(rel.x * 2. - 1., 0., rel.y * 2. - 1.) * .8 * away * step(.5, stN.y));
  float rim = pow(1. - clamp(abs(dot(stN, normalize(cameraPosition - vWorld))), 0., 1.), 3.);
  diffuseColor.rgb *= 1. + rim * .4;
`,mx=`
  vec2 at = vWorld.xz * 6.2, q = vec2(at.x, at.y * 1.1547);
  vec2 r = vec2(1., 1.7320508), h = r * .5, p = vec2(at.x, at.y), a = mod(p, r) - h, b = mod(p - h, r) - h, g = dot(a,
  a) < dot(b, b) ? a : b; vec2 id = p - g;   // hexagons
  float edge = .5 - max(abs(g.x), dot(abs(g), vec2(.5, .8660254))), w = fwidth(at.x), k = h12(floor(id * 4. + .5));
  float grout = 1. - smoothstep(.028, .028 + max(w, .012), edge), dome = smoothstep(.0, .12, edge);
  vec2 cell = floor(id * vec2(1., 1.1547) + .5);
  float flower = step(mod(cell.x + floor(cell.y * .5) * 1. + step(6., mod(cell.y, 12.)) * 3., 6.), .5) *
  step(mod(cell.y, 6.), .5);
  vec3 glaze = mix(uTileA, uTileB, flower) * (.86 + .22 * k);
  diffuseColor.rgb = mix(glaze, vec3(.3, .29, .27), grout * min(1., .09 / max(w, .02)));
  stRough = mix(.16 + .12 * k, .9, grout);
  vec2 tilt = (h22(floor(id * 4. + .5)) - .5) * .035;
  stNormal = normalize(stN + vec3(tilt.x, 0., tilt.y) + vec3(g.x, 0., g.y) * (1. - dome) * .5 * clamp(1. - w * 6., 0.,
  1.));
`,Bl=[[.76,-.22,-.35],[-.6,.17,.3],[.62,.16,-.2],[-.82,.12,.25],[.83,.04,-.15]],gx={arm:[-.8,-.21,1.75],globe:[-.79,-.15,0],mushroom:[-.79,-.15,0]};function rf({stage:n,scene:e,W:t,H:i,cell:r,objects:a,zones:s,door:o}){let l=n.scope(),c=new Et,h=ts(Math.round(t*97+i));e.add(c);let d=R=>(R.frustumCulled=!1,R.raycast=()=>{},c.add(R),R),u=R=>({cx:(R.x+R.w/2)/r,cz:(R.y+R.h/2)/r,sx:R.w/r,sz:R.h/r}),p=new Et;c.add(p);let f=I0(l,c),v=I0(l,p,{casts:!1}),m=[],y=[],x=o.z-o.half,g=o.z+o.half,b=N0.city,_={uFloor:{value:null},uFloorN:{value:null},uFloorKind:{value:0},uFloorTint:{value:new He},uWall:{value:null},uWallN:{value:null},uWallSize:{value:new Te(1,1)},uWallTint:{value:new He},uWallMasked:{value:0},uPile:{value:l.surfaces.carpet.map},uPileN:{value:l.surfaces.carpet.relief},uCarpet:{value:new He},uRugs:{value:null},uTileA:{value:new He},uTileB:{value:new He},uFrost:{value:0}},M=(R,J)=>{let B=[],fe=[],pe=[],E=[],z=(X,W,oe,Se,ge,Le)=>{let Be=B.length/3;Le||=[[-1,0],[-1,0],[-1,0],[-1,0]],B.push(...X,...W,...oe,...Se);for(let qe=0;qe<4;qe++)fe.push(...ge),pe.push(...Le[qe]);E.push(Be,Be+1,Be+2,Be,Be+2,Be+3)};R.forEach(([X,W,oe,Se,ge])=>{if(z([X,J,Se],[oe,J,Se],[oe,J,W],[X,J,W],[0,1,0],ge&&[[ge[0],ge[3]],[ge[2],ge[3]],[ge[2],ge[1]],[ge[0],ge[1]]]),J<.003)return;let Le=ge&&[[ge[0],ge[1]],[ge[0],ge[1]],[ge[0],ge[1]],[ge[0],ge[1]]];z([X,0,Se],[oe,0,Se],[oe,J,Se],[X,J,Se],[0,0,1],Le),z([oe,0,Se],[oe,0,W],[oe,J,W],[oe,J,Se],[1,0,0],Le),z([oe,0,W],[X,0,W],[X,J,W],[oe,J,W],[0,0,-1],Le),z([X,0,W],[X,0,Se],[X,J,Se],[X,J,W],[-1,0,0],Le)});let G=l.keep(new st);return G.setAttribute("position",new Xe(B,3)),G.setAttribute("normal",new Xe(fe,3)),G.setAttribute("uv",new Xe(pe,2)),G.setIndex(E),G},S=(...R)=>Object.fromEntries(R.map(J=>[J,_[J]])),A=(R,J=900)=>(R.renderOrder=J,d(R));A(new at(M([[0,0,t,i],[-.16,x,0,g]],0),l.material({key:"floor",room:!0,uniforms:S("uFloor","uFloorN","uFloorKind","uFloorTint"),fragmentPars:"uniform sampler2D uFloor, uFloorN; uniform float uFloorKind; uniform vec3 uFloorTint;",surface:dx})));let L=R=>({x0:R.rect.x/r,z0:R.rect.y/r,x1:(R.rect.x+R.rect.w)/r,z1:(R.rect.y+R.rect.h)/r}),C=s.filter(R=>(R.audio_isolated||R.walled)&&R.rect),O=C.map(L).map(R=>[R.x0+.05,R.z0+.05,R.x1-.05,R.z1-.05,null]),T=a.filter(R=>R.type==="rug").map(R=>({...u(R),moss:/moss/.test(R.tile||""),mat:/mat/.test(R.tile||""),kind:`${R.tile}:${R.w}:${R.h}`})),k=document.createElement("canvas");k.width=2048,k.height=1024;let D=l.keep(new Ui(k));D.colorSpace=yt,D.anisotropy=8,D.flipY=!1,_.uRugs.value=D;let q=l.material({key:"carpet",room:!0,uniforms:S("uPile","uPileN","uCarpet","uRugs"),vertexPars:"varying vec2 vRug;",vertex:"vRug = uv;",fragmentPars:"varying vec2 vRug; uniform sampler2D uPile, uPileN, uRugs; uniform vec3 uCarpet;",surface:fx}),he=[...new Map(T.map(R=>[R.kind,R])).values()].sort((R,J)=>J.sz-R.sz),Q=R=>{let J=0,B=0,fe=0;return he.forEach(pe=>{pe.ppu=Math.min(R*(pe.mat?.5:1),2040/pe.sx);let E=Math.ceil(pe.sx*pe.ppu),z=Math.ceil(pe.sz*pe.ppu);J+E>2044&&(J=0,B+=fe+4,fe=0),pe.px=[J,B,E,z],J+=E+4,fe=Math.max(fe,z)}),B+fe<=1024};for(let R=128;!Q(R)&&R>16;R*=.95);T.forEach(R=>{R.px=he.find(J=>J.kind===R.kind).px}),O.length&&A(new at(M(O,.006),q),880),T.length&&A(new at(M(T.map(R=>[R.cx-R.sx/2+.06,R.cz-R.sz/2+.06,R.cx+R.sx/2-.06,R.cz+R.sz/2-.06,[R.px[0]/2048,R.px[1]/1024,(R.px[0]+R.px[2])/2048,(R.px[1]+R.px[3])/1024]]),.016),q),870);function ee(){let R=k.getContext("2d"),[J,B,fe,pe]=b.rug;R.fillStyle=J,R.fillRect(0,0,2048,1024),he.forEach(E=>{let[z,G,X,W]=E.px,oe=E.ppu;R.save(),R.beginPath(),R.rect(z,G,X,W),R.clip(),R.translate(z,G);let Se=(ge,Le,Be,qe,Je=oe*.045)=>{R.fillStyle=qe;for(let it=-Be;it<=Be;it++){let Ft=(Be-Math.abs(it))*Je;R.fillRect(ge-Ft-Je/2,Le+it*Je-Je/2,2*Ft+Je,Je+.5)}};if(E.mat)R.fillStyle=B,R.fillRect(0,0,X,W),R.strokeStyle=J,R.lineWidth=oe*.045,R.strokeRect(oe*.22,oe*.22,X-oe*.44,W-oe*.44);else if(E.moss){R.fillStyle=J,R.fillRect(0,0,X,W),R.strokeStyle=B,R.lineWidth=oe*.035;let ge=oe*.62;for(let Le of[1,-1])for(let Be=-W/ge-1;Be<X/ge+1;Be++){R.beginPath();for(let qe=0;qe<=24;qe++){let Je=qe/24*W,it=Math.sin(qe*1.7+Be*2.3)*oe*.022;R.lineTo(Be*ge+(Le>0?Je:W-Je)+it,Je)}R.stroke()}for(let Le=0;Le*ge<X+ge;Le++)for(let Be=0;Be*ge<W+ge;Be++)(Le*7+Be*5)%4===0&&Se(Le*ge+Be%2*ge/2,Be*ge/2+ge/4,2,fe,oe*.03)}else{R.fillStyle=B,R.fillRect(0,0,X,W);let ge=oe*.2,Le=E.sz<1.5;R.fillStyle=J,R.fillRect(ge*.35,ge*.35,X-ge*.7,W-ge*.7),R.fillStyle=fe,R.fillRect(ge*.55,ge*.55,X-ge*1.1,W-ge*1.1),R.fillStyle=B,R.fillRect(ge,ge,X-ge*2,W-ge*2);for(let it=ge*.8;it<X-ge*.6;it+=oe*.16)for(let Ft of[ge*.78,W-ge*.78])Se(it,Ft,1,pe,oe*.018);let Be=Math.max(1,Math.round((X-2*ge)/(Le?W*1.1:W*.98))),qe=(X-2*ge)/Be,Je=Math.floor((W-2*ge)/2/(oe*.045))-1;for(let it=0;it<Be;it++){let Ft=ge+(it+.5)*qe;if([[Je,J],[Je-2,fe],[Je-5,B],[Je-7,pe],[Je-10,B],[Je-13,J]].forEach(([En,Vi])=>{En>0&&Se(Ft,W/2,En,Vi)}),Be>1||!Le)for(let En of[ge+oe*.12,W-ge-oe*.12])Se(Ft+qe/2,En,2,pe)}}R.fillStyle="rgba(30,20,10,.05)";for(let ge=0;ge<W;ge+=2)R.fillRect(0,ge,X,1);R.restore()}),D.needsUpdate=!0}let te=s.filter(R=>/kitchen/.test(R.id||"")&&R.rect).map(L).map(R=>[R.x0-.1,R.z0-.1,R.x1+.1,R.z1+.1,null]);te.length&&A(new at(M(te,.005),l.material({key:"tiles",room:!0,uniforms:S("uTileA","uTileB"),fragmentPars:"uniform vec3 uTileA, uTileB;",surface:mx})),890);let V=ni.wall,ne=ni.base,_e=ns(),P=ns(),I=ns(),K=ns(),de=[],Z=[[-V/2,-V/2,t+V/2,V/2],[-V/2,i-V/2,t+V/2,i+V/2],[t-V/2,V/2,t+V/2,i-V/2],[-V/2,V/2,V/2,x],[-V/2,g,V/2,i-V/2]],me=l.keep(new st);{let R=[],J=[],B=[];Z.forEach(([pe,E,z,G])=>[[[pe,-.4,G],[z,-.4,G],[z,ne,G],[pe,ne,G],[0,0,1]],[[z,-.4,E],[pe,-.4,E],[pe,ne,E],[z,ne,E],[0,0,-1]],[[z,-.4,G],[z,-.4,E],[z,ne,E],[z,ne,G],[1,0,0]],[[pe,-.4,E],[pe,-.4,G],[pe,ne,G],[pe,ne,E],[-1,0,0]],[[pe,ne,G],[z,ne,G],[z,ne,E],[pe,ne,E],[0,1,0]]].forEach(([X,W,oe,Se,ge])=>{let Le=R.length/3;R.push(...X,...W,...oe,...Se);for(let Be=0;Be<4;Be++)J.push(...ge);B.push(Le,Le+1,Le+2,Le,Le+2,Le+3)})),me.setAttribute("position",new Xe(R,3)),me.setAttribute("normal",new Xe(J,3)),me.setIndex(B)}let ie=d(new at(me,l.material({key:"office-wall",room:!0,uniforms:S("uWall","uWallN","uWallSize","uWallTint","uWallMasked"),fragmentPars:"uniform sampler2D uWall, uWallN; uniform vec2 uWallSize; uniform vec3 uWallTint; uniform float uWallMasked;",surface:px})));l.casts(ie),Z.forEach(([R,J,B,fe])=>P.box((R+B)/2,ne+.02,(J+fe)/2,B-R+.07,.05,fe-J+.07,"#ffffff",{rough:.6,metal:.3}));let $=(R,J,B,fe,pe,E,z,G,X={})=>R==="x"?_e.box(J,B,fe,pe,E,z,"#ffffff",{rough:.42,metal:.6,sink:G,...X}):_e.box(fe,B,J,z,E,pe,"#ffffff",{rough:.42,metal:.6,sink:G,...X}),ce=(R,J,B,fe,pe,E,z,G=0)=>de.push(R==="x"?{p:[[J,fe,E],[B,fe,E],[B,pe,E],[J,pe,E]],sink:z,frost:G}:{p:[[E,fe,J],[E,fe,B],[E,pe,B],[E,pe,J]],sink:z,frost:G});function ve(R,J,B,fe,pe){let E=Math.max(1,Math.round((B-J)/1.62)),z=(B-J)/E,G=ni.eaves,X=ne+.045,W=2.36;$(R,(J+B)/2,X+.03,fe,B-J,.06,.09,pe),$(R,(J+B)/2,W,fe,B-J,.045,.07,pe);for(let oe=0;oe<=E;oe++)$(R,J+oe*z,(X+G)/2,fe,.055,G-X,.1,pe);for(let oe=0;oe<E;oe++){let Se=J+oe*z;for(let ge of[1/3,2/3])$(R,Se+z*ge,(X+G)/2,fe,.018,G-X,.035,pe);for(let ge=0;ge<3;ge++)ce(R,Se+z*ge/3,Se+z*(ge+1)/3,X+.05,W,fe,pe),ce(R,Se+z*ge/3,Se+z*(ge+1)/3,W,G,fe,pe)}}ve("x",0,t,0,vn.n),ve("x",0,t,i,vn.s),ve("z",0,i,t,vn.e),ve("z",0,x,0,vn.w),ve("z",g,i,0,vn.w);for(let[R,J,B,fe,pe]of[["x",t/2,0,t,"n"],["x",t/2,i,t,"s"],["z",i/2,t,i,"e"],["z",i/2,0,i,"w"]])$(R,J,ni.eaves+.09,B,fe+.16,.18,.16,vn[pe]);for(let R of[x,g])$("z",R,ni.eaves/2,0,.09,ni.eaves,.3,vn.w);$("z",o.z,2.42,0,o.half*2,.1,.24,vn.w);for(let R=1;R<6;R++)$("z",x+R*(g-x)/6,2.82,0,.018,.7,.035,vn.w);for(let R=0;R<6;R++)ce("z",x+R*(g-x)/6,x+(R+1)*(g-x)/6,2.47,ni.eaves,0,vn.w);for(let[R,J]of[[x,-1],[g,1]]){let B=R+J*1.02,fe=R-J*.3;for(let pe of[fe,B])$("z",pe,1.2,.2,.06,2.3,.045,vn.w);for(let[pe,E]of[[.08,.13],[2.32,.07],[1.05,.03]])$("z",(fe+B)/2,pe,.2,Math.abs(B-fe),E,.045,vn.w);ce("z",Math.min(fe,B),Math.max(fe,B),.14,2.3,.2,vn.w),_e.tube(.25,1.1,fe-J*.02+J*.09,.02,.7,.02,"#ffffff",{rough:.2,metal:1,sink:vn.w})}let N=Math.max(2,Math.round(t/4.75)),w=ni.ridge-ni.eaves,Y=Math.atan2(w,i/2),H=Math.hypot(w,i/2),F=ni.eaves+.18;for(let R=0;R<=N;R++){let J=R/N*t,B={rough:.45,metal:.55,sink:no},fe=Math.max(4,2*Math.round(i/7));R>0&&R<N&&K.box(J,F+.05,i/2,.08,.1,i,"#ffffff",B);for(let pe of[-1,1])K.box(J,F+w/2+.05,i/2+pe*i/4,.08,.11,H,"#ffffff",{...B,pitch:pe*Y});for(let pe=1;pe<fe;pe++){let E=pe/fe*i,z=w*(1-Math.abs(E/i-.5)*2),G=pe<fe/2?pe-1:pe+1,X=G/fe*i,W=w*(1-Math.abs(X/i-.5)*2);K.box(J,F+z/2,E,.035,z,.035,"#ffffff",B),W>.05&&pe!==fe/2&&R>0&&R<N&&K.box(J,F+W/2+.03,(E+X)/2,.024,Math.hypot(W,E-X),.024,"#ffffff",{...B,pitch:Math.atan2(X-E,W)})}}let re=Math.max(4,Math.round(H/1.5));for(let R=0;R<=re;R++)for(let J of[-1,1]){let B=R/re;K.box(t/2,F+w*B+.1,i/2+J*(i/2)*(1-B),t,.05,.045,"#ffffff",{rough:.45,metal:.55,sink:no,pitch:J*Y})}let ue=Math.round(t/.95);for(let R=0;R<ue;R++)for(let J of[-1,1]){let B=R/ue*t,fe=(R+1)/ue*t,pe=F+.13;K.box(B,pe+w/2,i/2+J*i/4,.02,.03,H,"#ffffff",{rough:.45,metal:.55,sink:no,pitch:J*Y});for(let E=0;E<re;E+=2){let z=E/re,G=Math.min(1,(E+2)/re),X=(W,oe)=>[W,pe+w*oe,i/2+J*(i/2)*(1-oe)];de.push({p:[X(B,z),X(fe,z),X(fe,G),X(B,G)],sink:no,frost:0})}}let xe=new Map,le=ni.partition;function Ie(R,J,B,fe,pe,E){if(B-J<.06)return;let z=io[pe],G=Math.max(1,Math.round((B-J)/1.25)),X=(B-J)/G,W=(J+B)/2,oe=B-J;if($(R,W,.05,fe,oe,.1,.07,z),$(R,W,le-.03,fe,oe+.05,.06,.07,z),E){let Se=pe==="n"||pe==="w"?1:-1;$(R,W,le/2,fe,oe,le-.12,.03,z,{rough:.95,metal:0});for(let ge=J+.04;ge<B;ge+=.074)for(let Le of[Se])R==="x"?I.box(ge,le/2+.01,fe+Le*.032,.04,le-.14,.032,"#ffffff",{rough:.55,sink:z}):I.box(fe+Le*.032,le/2+.01,ge,.032,le-.14,.04,"#ffffff",{rough:.55,sink:z});return}for(let Se=0;Se<=G;Se++)$(R,J+Se*X,le/2,fe,.04,le,.06,z);$(R,W,.92,fe,oe,.022,.03,z);for(let Se=0;Se<G;Se++)ce(R,J+Se*X,J+(Se+1)*X,.1,le-.05,fe,z,1)}C.forEach(R=>{let J=L(R),B=R.door,fe=B?B.x/r:0,pe=B?B.y/r:0,E=B?B.w/r:0,z=B?B.h/r:0,G=B?Math.abs(pe-J.z0)<.6?"n":Math.abs(pe-J.z1)<.6?"s":Math.abs(fe-J.x0)<.6?"w":"e":"",X={n:"s",s:"n",w:"e",e:"w"}[G]||(J.x1-J.x0>J.z1-J.z0?"n":"w");for(let[W,oe,Se,ge,Le,Be,qe]of[["n","x",J.x0,J.x1,J.z0,fe,fe+E],["s","x",J.x0,J.x1,J.z1,fe,fe+E],["w","z",J.z0,J.z1,J.x0,pe,pe+z],["e","z",J.z0,J.z1,J.x1,pe,pe+z]]){if(W!==G){Ie(oe,Se,ge,Le,W,W===X&&R.audio_isolated);continue}Ie(oe,Se,Be,Le,W),Ie(oe,qe,ge,Le,W),$(oe,(Be+qe)/2,le-.03,Le,qe-Be,.06,.07,io[W]),$(oe,(Be+qe)/2,.004,Le,qe-Be,.008,.12,-1),xe.set(R,{along:oe,g0:Be,g1:qe,across:Le+(W==="n"||W==="w"?.07:-.07),side:W})}});function Me(R,J){let B=[],fe=[],pe=[],E=[],z=[],G=[0,1,2].map(()=>new U);R.forEach(({p:oe,sink:Se,frost:ge})=>{G[0].set(...oe[1]).sub(G[2].set(...oe[0])),G[1].set(...oe[3]).sub(G[2]),G[0].cross(G[1]).normalize(),G[0].x+=h.range(-.012,.012),G[0].y+=h.range(-.012,.012),G[0].z+=h.range(-.012,.012),G[0].normalize();let Le=B.length/3;oe.forEach(Be=>{B.push(...Be),fe.push(G[0].x,G[0].y,G[0].z),pe.push(Se),E.push(ge?Be[1]:-1)}),z.push(Le,Le+1,Le+2,Le,Le+2,Le+3)});let X=l.keep(new st);X.setAttribute("position",new Xe(B,3)),X.setAttribute("normal",new Xe(fe,3)),X.setAttribute("aSink",new Xe(pe,1)),X.setAttribute("aTall",new Xe(E,1)),X.setIndex(z);let W=new at(X,Ce);return W.renderOrder=4,W.frustumCulled=!1,W.raycast=()=>{},W}let Ce=D0(l,{key:"pane",sink:!0,veil:.05,frost:_.uFrost});d(Me(de));let Ne={...l,casts:(R,J)=>l.casts(R,{...J,solid:!1})},Ze=[[_e,"steel",Ne],[K,"steel",Ne],[P,"sill",l],[I,"slat",l]].map(([R,J,B])=>{let fe=R.build(B,{room:!0});return fe.forEach(d),[fe,J]});function De(R){let J=xe.get(R);if(!J)return null;let B=new Et,fe=ns(),pe=[],E=io[J.side],z=(J.g0+J.g1)/2,G=(X,W)=>{let oe=(X+W)/2,Se=W-X,ge=(Be,qe,Je,it)=>J.along==="x"?fe.box(Be,qe,J.across,Je,it,.035,b.steel,{rough:.42,metal:.6,sink:E}):fe.box(J.across,qe,Be,.035,it,Je,b.steel,{rough:.42,metal:.6,sink:E});ge(X+.02,le/2,.04,le-.12),ge(W-.02,le/2,.04,le-.12),ge(oe,.1,Se,.1),ge(oe,le-.09,Se,.05);let Le=J.across;pe.push({p:J.along==="x"?[[X,.1,Le],[W,.1,Le],[W,le-.1,Le],[X,le-.1,Le]]:[[Le,.1,X],[Le,.1,W],[Le,le-.1,W],[Le,le-.1,X]],sink:E,frost:1})};return G(J.g0,z),G(z,J.g1),fe.build({...l,casts:()=>{}},{room:!0}).forEach(X=>B.add(X)),B.add(Me(pe)),B.visible=!1,c.add(B),B}let j={},se=[],Ee=ef(l),be=Ys(l,{vertexColors:!0,baked:!0,room:!0}),we=[],Pe=new Map,ke=(R,J)=>(we.push([R,J]),J),nt=a.filter(R=>R.type==="desk").map(R=>({o:R,...u(R)})),ae=a.filter(R=>R.type==="table").map(R=>({o:R,...u(R)})),Pt={},tn=["ember","sea","pillow1","sofa"],wt=0,Nn=0;function un(R,J){let B=j[R];if(!B)return;B.parts.forEach(X=>X.remove()),B.parts=[];let fe=(X,W,oe,Se,ge)=>{let Le=f.put(X,B.x+W,oe,B.z+Se,ge);return B.parts.push(Le),Le},pe=to(J.legs),E=to(J.accent);fe("desk-frame",0,0,0,{color:pe}),fe("top-"+J.top,0,0,0),fe("desk-drawers",.56,0,-.06,{color:pe}),fe("screen-"+J.screen,0,0,0),J.screen!=="laptop"&&fe("desk-kit",0,0,0,{color:to(J.mat,b.mat)});let z=gx[J.lamp];z&&fe("lamp-"+J.lamp,z[0],0,z[1],{color:E,yaw:z[2]}),J.things.slice(0,Bl.length).forEach((X,W)=>fe("thing-"+X,Bl[W][0],pt,Bl[W][1],{yaw:Bl[W][2],color:E}));let G=Pt[R];G&&(G.handle&&G.handle.remove(),G.handle=f.put("chair-"+J.chair,G.x,0,G.z,{yaw:G.yaw,color:to(J.fabric,b[G.dye])})),B.look=J}a.forEach((R,J)=>{let B=u(R),fe=R.tile||"";if(R.type==="desk"){let pe=R.id||"desk-"+J;j[pe]={x:B.cx,z:B.cz,parts:[],look:null,plain:tf(Math.round(B.cx*131+B.cz*17)+7)},m.push({x:B.cx-.7,z:B.cz-.06,y:1.04,power:.07,color:"#ffd09c"})}else if(R.type==="chair"){let pe=(R.rot||0)*Math.PI/180,E=/sea/.test(fe)?"sea":"ember",z=X=>Math.hypot(X.cx-B.cx,X.cz-B.cz),[G]=nt.filter(X=>z(X)<1.2).sort((X,W)=>z(X)-z(W));/stool/.test(fe)?f.put("stool",B.cx,0,B.cz):G&&!Pt[G.o.id]?Pt[G.o.id]={x:B.cx,z:B.cz,yaw:pe,dye:E}:ke(E,f.put("chair-shell",B.cx,0,B.cz,{yaw:pe+h.range(-.12,.12)}))}else if(/^table-(tennis|football)$/.test(fe))ke(fe==="table-tennis"?"sea":"cabinet",f.put(fe,B.cx,0,B.cz)),m.push({x:B.cx,z:B.cz,y:2.28,power:.8,color:"#ffe3c4"}),ke("steel",v.put("pendant-line",B.cx,0,B.cz));else if(fe==="project-table")wn(B);else if(R.type==="table")if(Math.max(B.sx,B.sz)>1.6){let pe=B.sx>=B.sz,E=Math.max(B.sx,B.sz)*.95,z=Math.min(B.sx,B.sz)*.8;f.put(`table:${E}:${z}`,B.cx,0,B.cz,{yaw:pe?0:Math.PI/2});let G=Math.max(1,Math.round(E/2.2));for(let X=0;X<G;X++){let W=((X+.5)/G-.5)*E;m.push({x:B.cx+(pe?W:0),z:B.cz+(pe?0:W),y:2.18,power:1.05,color:"#ffdcb6"}),ke("steel",v.put("pendant-dome",B.cx+(pe?W:0),0,B.cz+(pe?0:W)))}for(let X=0;X<Math.max(1,Math.round(E/4));X++){let W=((X+.5)/Math.max(1,Math.round(E/4))-.5)*E*.8,oe=B.cx+(pe?W:.1),Se=B.cz+(pe?.06:W);f.put("carafe",oe,Nt,Se,{color:"#e8f2f2"}),f.put("glasses",oe+.26,Nt,Se-.05,{color:"#eef6f6",yaw:h()*3})}for(let X=0;X<Math.round(E*.55);X++){let W=(h()-.5)*(E-1),oe=(h()<.5?-1:1)*z*.33;f.put("thing-notebook",B.cx+(pe?W:oe),Nt,B.cz+(pe?oe:W),{yaw:h.range(-.4,.4)+(oe<0?Math.PI:0),color:h.pick(["#2b3a47","#c4552f","#e6dfcf","#7b8257"])})}}else/coffee/.test(fe)?f.put("low:"+.4*Math.min(B.sx,B.sz)*1.04,B.cx,0,B.cz):(f.put("round:"+.45*Math.min(B.sx,B.sz),B.cx,0,B.cz),m.push({x:B.cx,z:B.cz,y:2.18,power:.8,color:"#ffdcb6"}),ke("steel",v.put("pendant-dome",B.cx,0,B.cz)),f.put("thing-mug",B.cx+.14,Nt,B.cz+.1,{color:"#c4552f",yaw:2}));else if(R.type==="couch"){let pe=Math.max(1,Math.round(Math.max(B.sx,B.sz))),E=(R.rot||0)*Math.PI/180,z=Math.cos(E),G=Math.sin(E),X=(W,oe)=>[B.cx+W*z+oe*G,B.cz-W*G+oe*z];ke("sofa",f.put("sofa:"+pe,B.cx,0,B.cz,{yaw:E}));for(let[W,oe]of[[-1,0],[1,1]]){let[Se,ge]=X(W*(pe*.93/2-.36),-.06);ke("pillow"+oe,f.put("pillow",Se,.375,ge,{yaw:E+W*-.5,pitch:-.42,roll:W*.16}))}}else if(R.type==="armchair"){let pe=fe==="beanbag",E=(R.rot||0)*Math.PI/180,z=R.rot?0:4.5;ae.forEach(G=>{let X=Math.hypot(G.cx-B.cx,G.cz-B.cz);X<z&&X>.2&&(z=X,E=Math.atan2(G.cx-B.cx,G.cz-B.cz))}),ke(pe?tn[wt++%tn.length]:"ember",f.put(pe?"beanbag":"armchair",B.cx,0,B.cz,{yaw:E+(pe?h.range(-.15,.15):0)}))}else if(R.type==="plant")ga(B);else if(fe==="coffee")ke("steel",f.put("espresso:"+B.sx,B.cx,0,B.cz)),m.push({x:B.cx,z:B.cz+.1,y:2.18,power:.5,color:"#ffdcb6"}),ke("steel",v.put("pendant-dome",B.cx,0,B.cz));else if(fe==="floor-lamp")f.put("lamp-floor",B.cx,0,B.cz),m.push({x:B.cx,z:B.cz,y:1.5,power:.75,color:"#ffc88e"}),y.push([B.cx,1.27,B.cz,.95]);else if(fe==="bookshelf"){let pe=Math.max(1,Math.round(B.sx));for(let E=0;E<pe;E++)f.put(`shelf:0.94:${41+Nn++%3}`,B.cx+(E-(pe-1)/2)*B.sx/pe,0,B.cz)}else if(fe==="big-screen")ke("cabinet",f.put("cinema",B.cx,0,B.cz));else if(fe==="fridge")ke("fridge",f.put("fridge",B.cx,0,B.cz));else if(fe==="whiteboard")f.put("whiteboard",B.cx,0,B.cz);else if(fe==="tv-stand")f.put("television",B.cx,0,B.cz);else if(R.type==="water")f.put("cooler",B.cx,0,B.cz),f.put("bottle",B.cx,0,B.cz,{color:"#a9d4ea"});else if(R.type==="counter"){ke("cabinet",f.put("island:"+B.sx,B.cx,0,B.cz)),f.put("thing-mug",B.cx+B.sx*.02,fn,B.cz+.24,{color:"#33566b",yaw:1});for(let pe of[-.25,.25])m.push({x:B.cx+B.sx*pe,z:B.cz,y:2.18,power:.55,color:"#ffdcb6"}),ke("steel",v.put("pendant-dome",B.cx+B.sx*pe,0,B.cz))}else["wall","rug"].includes(R.type)||ke("cabinet",f.put("cabinet:"+B.sx*.9,B.cx,0,B.cz))}),nt.forEach(R=>{ke("steel",v.put("pendant-line",R.cx,0,R.cz));for(let J of[-.45,.45])m.push({x:R.cx+J,z:R.cz+.1,y:2.28,power:.42,color:"#ffe3c4"})});for(let R=2.6;R<t-1.5;R+=3.2)for(let J=2.6;J<i-1.5;J+=3.2)m.some(B=>B.power>.3&&Math.hypot(B.x-R,B.z-J)<3.1)||C.some(B=>{let fe=L(B);return[fe.x0,fe.x1].some(pe=>Math.abs(pe-R)<.5)&&J>fe.z0&&J<fe.z1})||(m.push({x:R,z:J,y:2.6,power:1,color:"#ffdcb6"}),ke("steel",v.put("pendant-dome",R,.42,J)));function wn(R){let J=R.sx*.97,B=R.sz*.97,fe=Math.max(2,Math.round(J/1.45));f.put(`project:${J}:${B}`,R.cx,0,R.cz);for(let pe=0;pe<Math.max(2,Math.round(J/2.2));pe++){let E=R.cx+((pe+.5)/Math.max(2,Math.round(J/2.2))-.5)*J;m.push({x:E,z:R.cz,y:2.18,power:.95,color:"#ffdcb6"}),ke("steel",v.put("pendant-dome",E,0,R.cz))}for(let pe=0;pe<fe;pe++)for(let E of[-1,1]){let z=R.cx+((pe+.5)/fe-.5)*J*.97,G=E<0?Math.PI:0,X=(pe*2+(E>0?1:0))%8;[0,3,5].includes(X)?f.put("laptop-open",z,0,R.cz+E*B*.23,{yaw:G+h.range(-.12,.12)}):X!==6&&f.put("thing-notebook",z+E*.06,Nt,R.cz+E*B*.28,{yaw:G+h.range(-.3,.3),color:h.pick(["#2b3a47","#c4552f","#e6dfcf","#7b8257"])}),X%3!==1&&f.put("thing-mug",z+E*.34,Nt,R.cz+E*B*.3,{yaw:h()*6,color:h.pick(["#e9e4d8","#c4552f","#33566b","#7b8257"])})}for(let[pe,E,z]of[["succulent",-.36,"#d8d2c6"],["books",-.13],["cactus",.02,"#b46a48"],["succulent",.3,"#3b4045"],["succulent",.36,"#b46a48"]])f.put("thing-"+pe,R.cx+E*J,Nt,R.cz+.01,{yaw:h()*6,color:z})}function Sn(R){let J=Math.max(R.sx,R.sz)-.08,B=R.sx>=R.sz?0:Math.PI/2,fe=Qp(J-.12,R0,h);f.put(`planter:${J}`,R.cx,0,R.cz,{yaw:B});for(let[pe,E]of[[fe.leaves,Ee],[fe.stems,be]]){let z=d(new at(l.keep(pe),E));z.position.set(R.cx,0,R.cz),z.rotation.y=B,l.casts(z,{solid:!1})}}function ga(R){if(Math.max(R.sx,R.sz)>1.6)return Sn(R);let J=L0[Math.floor(h()*L0.length)],B=Math.floor(h()*3),fe=h.range(.88,1.1);if(!Pe.has(J)){let G=Jp(J,h);l.keep(G.leaves),l.keep(G.stems),Pe.set(J,G)}let pe=Pe.get(J),E=new Et,z=new Et;E.position.set(R.cx,0,R.cz),E.scale.setScalar(fe),E.rotation.y=h()*6.28,E.add(z),c.add(E),ke("pot"+Math.floor(h()*3),f.put("pot-"+B,R.cx,0,R.cz,{scale:fe})),f.put("soil-"+B,R.cx,0,R.cz,{scale:fe});for(let[G,X]of[[pe.leaves,Ee],[pe.stems,be]]){let W=new at(G,X);W.raycast=()=>{},z.add(W),l.casts(W,{solid:!1})}se.push({f:z,x:R.cx,z:R.cz,ax:0,az:0,vx:0,vz:0,live:!1})}if(y.length){let R=l.keep(new Tl);R.setAttribute("position",new Xe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),R.setIndex([0,1,2,0,2,3]),R.setAttribute("aSpot",new Gn(new Float32Array(y.flat()),4)),R.instanceCount=y.length;let J=d(new at(R,l.keep(new Tt({uniforms:vx(l.uniforms,"uLamp"),transparent:!0,depthWrite:!1,blending:ip,vertexShader:"attribute vec4 aSpot; varying vec2 vAt; void main() { vAt = position.xy; vec4 c = viewMatrix * vec4(aSpot.xyz, 1.); c.xy += position.xy * aSpot.w; c.z += .05; gl_Position = projectionMatrix * c; }",fragmentShader:"varying vec2 vAt; uniform float uLamp; void main() { float r = length(vAt), a = pow(max(0., 1. - r), 2.6) * uLamp; if (a < .003) discard; gl_FragColor = vec4(vec3(1., .62, .27) * a * .75, 1.); }"}))));J.renderOrder=5}function gr(R){b=N0[R]||N0.city;let J=l.surfaces[b.boards],B=l.surfaces[b.wall];n.floorTone(b.tone),_.uFloor.value=J.map,_.uFloorN.value=J.relief,_.uFloorKind.value=b.floor,_.uFloorTint.value.set(b.tint),_.uWall.value=B.map,_.uWallN.value=B.relief,_.uWallSize.value.set(...b.size),_.uWallTint.value.set(b.wallTint),_.uWallMasked.value=b.wall==="brick"?1:0,_.uCarpet.value.set(b.carpet),_.uTileA.value.set(b.tiles[0]),_.uTileB.value.set(b.tiles[1]),ee();let fe=new He(b.floor<1.5?"#c79a6c":"#dcd2c0").multiply(_.uFloorTint.value),pe=(fe.r+fe.g+fe.b)/3;l.uniforms.uBounce.value.setRGB(fe.r/pe,fe.g/pe,fe.b/pe).lerp(new He(1,1,1),.25).multiplyScalar(1.12);let E=new He;Ze.forEach(([z,G])=>z.forEach(X=>{E.set(b[G]);for(let W=0;W<X.count;W++)X.setColorAt(W,E);X.instanceColor.needsUpdate=!0})),we.forEach(([z,G])=>G.paint(z.startsWith("pillow")?b.pillow[+z[6]]:z.startsWith("pot")?b.pots[+z[3]]:b[z]));for(let z in j)un(z,j[z].custom||j[z].plain);f.flush(),v.flush()}gr("city"),n.setLamps(m.map(R=>({...R,power:R.power*5.4})));let ye=n.office.data,Re=new Float32Array(9),Ve=!1,Ke=null;function Qe({dt:R,firstPerson:J,aloft:B,camOffset:fe,coming:pe}){let E=J&&!pe,z=J&&!B,G={n:fe.z>=-.01,s:fe.z<-.01,w:fe.x>=-.01,e:fe.x<-.01},X=Ke!==E;Ke=E;for(let oe of["n","s","w","e"])Re[vn[oe]]=E||G[oe]?0:ni.eaves+.2-ne,Re[io[oe]]=E||G[oe]?0:le-.5;Re[no]=z?0:400;let W=!1;for(let oe=0;oe<9;oe++){let Se=Re[oe]-ye[oe];Math.abs(Se)<1e-4||(ye[oe]=X||!Ve||Math.abs(Se)<.01?Re[oe]:ye[oe]+Se*Math.min(1,R*8),W=!0)}return Ve=!0,p.visible=z,_.uFrost.value=z?1:.3,W&&n.office.changed(),W}return{plants:se,doorPanel:De,restyle:gr,frame:Qe,sunk:R=>ye[io[R]],deskLook:R=>j[R].custom||j[R].plain,usualDesk:R=>j[R].plain,dressDesk(R,J){let B=j[R];B.custom=J?nf(J,B.plain):null,un(R,B.custom||B.plain),f.flush()},houseColor:(R,J)=>J==="fabric"?b[Pt[R]?Pt[R].dye:"ember"]:b.mat,style:()=>b,dispose(){l.dispose(),e.remove(c)}}}var vx=(n,...e)=>Object.fromEntries(e.map(t=>[t,n[t]]));var Ae=(n,e,t)=>n+(e-n)*t,Pn=(n,e=0,t=1)=>n<e?e:n>t?t:n,Ue=(n,e,t)=>{let i=Pn((t-n)/(e-n));return i*i*(3-2*i)},Yt=(n,e,t)=>{let i=(n-e)/t;return Math.exp(-i*i)},ar=(n,e,t)=>[Ae(n[0],e[0],t),Ae(n[1],e[1],t),Ae(n[2],e[2],t)],Fe=(n,e,t=1)=>[n[0]+e[0]*t,n[1]+e[1]*t,n[2]+e[2]*t],$t=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],rr=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],xn=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],ft=n=>{let e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};function ta(n){let e=n.length,t=n[0].length-1;return i=>{let r=0;for(;r<e-2&&i>n[r+1][0];)r++;let a=n[r],s=n[r+1]||a,o=n[r-1]||a,l=n[r+2]||s,c=s[0]-a[0]||1,h=Pn((i-a[0])/c),d=h*h,u=d*h,p=[];for(let f=1;f<=t;f++){let v=(g,b)=>b[0]===g[0]?0:(b[f]-g[f])/(b[0]-g[0]),m=v(a,s),y=v(o,a)*m>0?v(o,s):0,x=m*v(s,l)>0?v(a,l):0;p.push((2*u-3*d+1)*a[f]+(u-2*d+h)*c*y+(3*d-2*u)*s[f]+(u-d)*c*x)}return t===1?p[0]:p}}function ki(){let n=[];function e(r,a){return a.k=Math.max(1e-6,r.k??1e-6),a.carve=!!r.carve,n.push(a),t}let t={ball(r,a,s={}){let o=null;if(s.turn){let[l,c,h,d,u,p]=s.turn.flatMap(f=>[Math.cos(f),Math.sin(f)]);o=[h*u,h*p,-d,c*d*u-l*p,c*d*p+l*u,c*h,l*d*u+c*p,l*d*p-c*u,l*h]}return e(s,{type:0,x:r[0],y:r[1],z:r[2],a:a[0],b:a[1],c:a[2],m:o})},limb(r,a,s,o,l={}){let c=$t(a,r),h=l.flat;return e(l,{type:1,x:r[0],y:r[1],z:r[2],ux:c[0],uy:c[1],uz:c[2],inv:1/(rr(c,c)||1),r:s,s:o-s,belly:l.belly||0,flat:h?1/(h[3]*h[3])-1:0,fx:h?h[0]:0,fy:h?h[1]:0,fz:h?h[2]:0,thin:h?Math.sqrt(h[3]):1})},tower(r,a={}){let s=ta(r),o=96,l=r[0][0],c=r[r.length-1][0],h=new Float64Array((o+1)*5);for(let d=0;d<=o;d++)h.set(s(Ae(l,c,d/o)),d*5);return e(a,{type:2,low:l,high:c,n:o,table:h})}};function i(r,a,s){r<0&&(r=-r);let o=1e3;for(let l=0;l<n.length;l++){let c=n[l],h;if(c.type===1){let u=r-c.x,p=a-c.y,f=s-c.z,v=(u*c.ux+p*c.uy+f*c.uz)*c.inv;v=v<0?0:v>1?1:v,u-=c.ux*v,p-=c.uy*v,f-=c.uz*v;let m=u*u+p*p+f*f;if(c.flat){let y=u*c.fx+p*c.fy+f*c.fz;m+=y*y*c.flat}h=(Math.sqrt(m)-c.r-c.s*v-c.belly*4*v*(1-v))*c.thin}else if(c.type===0){let u=r-c.x,p=a-c.y,f=s-c.z;if(c.m){let y=c.m,x=u,g=p,b=f;u=y[0]*x+y[1]*g+y[2]*b,p=y[3]*x+y[4]*g+y[5]*b,f=y[6]*x+y[7]*g+y[8]*b}u/=c.a,p/=c.b,f/=c.c;let v=Math.sqrt(u*u+p*p+f*f);u/=c.a,p/=c.b,f/=c.c;let m=Math.sqrt(u*u+p*p+f*f);h=m>1e-9?v*(v-1)/m:-Math.min(c.a,c.b,c.c)}else{let u=(a-c.low)/(c.high-c.low)*c.n;u=u<0?0:u>c.n-1e-6?c.n-1e-6:u;let p=u|0,f=u-p,v=p*5,m=c.table,y=O=>m[v+O]+(m[v+O+5]-m[v+O])*f,x=y(0),g=s-y(3),b=g>0?y(1):y(2),_=y(4),M=Math.sqrt(r*r+g*g),S=r/x,A=Math.abs(g)/b,L=_===2?Math.sqrt(S*S+A*A):Math.pow(Math.pow(S,_)+Math.pow(A,_),1/_);h=M>1e-6?M-M/L:-Math.min(x,b);let C=a>c.high?a-c.high:a<c.low?c.low-a:0;C>0&&(h=h>0?Math.sqrt(h*h+C*C):C)}let d=c.k;if(c.carve){h=-h;let u=d-Math.abs(o-h);o=(o>h?o:h)+(u>0?u*u/(4*d):0)}else{let u=d-Math.abs(o-h);o=(o<h?o:h)-(u>0?u*u/(4*d):0)}}return o}return Object.assign(t,xx(i))}function xx(n){return{dist:n,reach(e,t,i,r=0){let a=i,s=i,o=n(e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a)-r;if(o<=0)return i;let l=i*2e-4;for(let c=0;c<40&&o>l;c++){if(s=a,a-=o,a<=0)return 0;o=n(e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a)-r}for(let c=0;c<5&&o<-l;c++){let h=(a+s)/2,d=n(e[0]+t[0]*h,e[1]+t[1]*h,e[2]+t[2]*h)-r;d>0?s=h:(a=h,o=d)}return a},normal(e,t){let[i,r,a]=e,s=n;return ft([s(i+t,r,a)-s(i-t,r,a),s(i,r+t,a)-s(i,r-t,a),s(i,r,a+t)-s(i,r,a-t)])},open(e,t,i){let r=0,a=1,s=0;for(let o=1;o<=5;o++){let l=i*o*o/25;r+=a*Pn((l-n(e[0]+t[0]*l,e[1]+t[1]*l,e[2]+t[2]*l))/l),s+=a,a*=.8}return Pn(1-r/s)}}}function bt(n=1){let e=[],t=[],i=[],r=[],a={verts:e,index:t,grids:i,caps:r,detail:n,add(s){return e.push(s),e.length-1},face(s,o,l){s!==o&&o!==l&&s!==l&&t.push(s,o,l)},grid(s,o,l,{round:c=!1,fine:h=!1,lips:d=[0,0]}={}){let u=e.length,p=c?o:o-1;i.push({start:u,rows:s,cols:o,round:c,fine:h,lips:d});for(let f=0;f<s;f++)for(let v=0;v<o;v++)e.push(l(f,v));for(let f=0;f<s-1;f++)for(let v=0;v<p;v++){let m=u+f*o+v,y=u+f*o+(v+1)%o,x=m+o,g=y+o;a.face(m,y,x),a.face(y,g,x)}return u},cap(s,o,l,c=!1){let h=a.add(l);r.push({start:s,count:o,tip:h,fine:c});for(let d=0;d<o;d++)a.face(s+d,s+(d+1)%o,h);return h},shade(s){let o=new Map,l=e.slice(s).map(({p:c})=>{let h=c.map(d=>Math.round(d*2e4)).join();return o.has(h)||o.set(h,[0,0,0]),o.get(h)});for(let c=0;c<t.length;c+=3){let[h,d,u]=[t[c],t[c+1],t[c+2]];if(h<s)continue;let p=xn($t(e[d].p,e[h].p),$t(e[u].p,e[h].p)),f=rr(p,e[h].n)+rr(p,e[d].n)+rr(p,e[u].n)<0?-1:1;for(let v of[h,d,u]){let m=l[v-s];for(let y=0;y<3;y++)m[y]+=p[y]*f}}return l.forEach((c,h)=>{e[s+h].n=ft(c)}),a},append(s,o){let l=e.length,c=h=>({...h,start:h.start+l,tip:h.tip+l});for(let h of s.verts)e.push(o(h));for(let h of s.index)t.push(h+l);return i.push(...s.grids.map(c)),r.push(...s.caps.map(c)),a}};return a}function af(n,e,t){let i=[0,n],r=(a,s)=>{let o=t,l=0;for(let c=a+1;c<s;c++){let h=e(c,a,s);h>o&&(o=h,l=c)}l&&(i.push(l),r(a,l),r(l,s))};return r(0,n),i.sort((a,s)=>a-s)}function sf(n,e,t){let i=0,r=0,a=0;for(let o=0;o<n.length;o++){let l=t[o]-e[o];i+=(n[o]-e[o])*l,r+=l*l}let s=r?Pn(i/r):0;for(let o=0;o<n.length;o++){let l=n[o]-e[o]-(t[o]-e[o])*s;a+=l*l}return Math.sqrt(a)}function yx({verts:n,grids:e,caps:t},i){let r=[],a=new Map,s=(o,l,c)=>{o!==l&&l!==c&&o!==c&&r.push(o,l,c)};for(let{start:o,rows:l,cols:c,round:h,fine:d,lips:u}of e){if(d)continue;let p=o+u[0]*c,f=l-u[0]-u[1],v=h?c:c-1,m=n.slice(p,p+f*c),y=[...new Set(m.flatMap(M=>M.bones.map(S=>S[0])))],x=m.map(M=>{let S=[...M.p,M.gone?.03:0,...y.map(()=>0)];for(let[A,L]of M.bones)S[4+y.indexOf(A)]+=L*.05;return S}),g=(M,S)=>x[M*c+S%c],b=af(f-1,(M,S,A)=>{let L=0;for(let C=0;C<v;C++)L=Math.max(L,sf(g(M,C),g(S,C),g(A,C)));return L},i),_=b.map((M,S)=>{let A=af(v,(L,C,O)=>sf(g(M,L),g(M,C),g(M,O)),S&&S<b.length-1?i:i*.3);return a.set(p+M*c,A),A});for(let M=0;M<b.length-1;M++){let S=k=>p+b[M]*c+k%c,A=k=>p+b[M+1]*c+k%c,L=_[M],C=_[M+1],O=0,T=0;for(;O<L.length-1||T<C.length-1;)(L[O+1]??1/0)<=(C[T+1]??1/0)?(s(S(L[O]),S(L[O+1]),A(C[T])),O++):(s(S(L[O]),A(C[T+1]),A(C[T])),T++)}}for(let{start:o,count:l,tip:c,fine:h}of t){let d=a.get(o);if(!h&&d)for(let u=0;u<d.length-1;u++)s(o+d[u],o+d[u+1]%l,c)}return r}function Hl(n,e=0){let t=n.map(l=>{let c=e?yx(l,e*l.detail):l.index,h=[],d=new Map;for(let u=0;u<c.length;u+=3){let p=[c[u],c[u+1],c[u+2]];if(!p.every(f=>l.verts[f].gone))for(let f of p)d.has(f)||d.set(f,d.size),h.push(d.get(f))}return{verts:[...d.keys()].map(u=>l.verts[u]),index:h}}),i=0,r=0;for(let l of t)i+=l.verts.length,r+=l.index.length;let a={count:i,position:new Float32Array(i*3),normal:new Int16Array(i*4),uv:new Float32Array(i*2),skinIndex:new Uint8Array(i*4),skinWeight:new Uint8Array(i*4),aSurf:new Uint8Array(i*4),index:i>65535?new Uint32Array(r):new Uint16Array(r)},s=0,o=0;for(let l of t){let c=s;for(let d of l.verts){a.position.set(e&&d.tuck?Fe(d.p,d.n,-.8*e*d.tuck):d.p,s*3);for(let v=0;v<3;v++)a.normal[s*4+v]=Math.round(d.n[v]*32767);a.uv.set(d.uv||[0,0],s*2);let u=d.bones.filter(v=>v[1]>.004).sort((v,m)=>m[1]-v[1]).slice(0,4),p=u.reduce((v,m)=>v+m[1],0),f=255;u.forEach(([v,m],y)=>{let x=y===u.length-1?f:Math.min(f,Math.round(m/p*255));a.skinIndex[s*4+y]=v,a.skinWeight[s*4+y]=x,f-=x}),a.aSurf[s*4]=d.kind,a.aSurf[s*4+1]=d.tint||0,a.aSurf[s*4+2]=Math.round(Pn(d.ao??1)*255),a.aSurf[s*4+3]=Math.round(Pn(d.extra||0)*255),s++}let h=d=>l.verts[d];for(let d=0;d<l.index.length;d+=3){let u=l.index[d],p=l.index[d+1],f=l.index[d+2],v=xn($t(h(p).p,h(u).p),$t(h(f).p,h(u).p));rr(v,h(u).n)+rr(v,h(p).n)+rr(v,h(f).n)<0&&([p,f]=[f,p]),a.index[o++]=c+u,a.index[o++]=c+p,a.index[o++]=c+f}}return a}function of(n){let e=0,t=0;for(let s of n)e+=s.count,t+=s.index.length;let i={count:e,index:e>65535?new Uint32Array(t):new Uint16Array(t)};for(let s of["position","normal","uv","skinIndex","skinWeight","aSurf"]){let o=n[0][s].length/n[0].count,l=new n[0][s].constructor(e*o),c=0;for(let h of n)l.set(h[s],c),c+=h[s].length;i[s]=l}let r=0,a=0;for(let s of n){for(let o=0;o<s.index.length;o++)i.index[a++]=s.index[o]+r;r+=s.count}return i}var _x=["collar","arm","elbow","fore","hand","fingers","groin","thigh","knee","shin","foot","front","back","frontHem","backHem"],lf=["hips","spine","chest","neck","head",...["L","R"].flatMap(n=>_x.map(e=>e+n))],Ye=Object.fromEntries(lf.map((n,e)=>[n,e])),na=lf.length,ze={skin:0,face:1,hair:2,cloth:3,knit:4,denim:5,leather:6,rubber:7,metal:8,plastic:9,glass:10},We={skin:0,iris:1,hair:2,top:3,bottoms:4,shoes:5,extra:6,member:7,white:8,black:9,steel:10,tan:11,sole:12,gold:13},Gl=14,Nr={y:1.371,z:.004};var Vl={oval:{wide:1,tall:1,jaw:1,chin:1,low:0},round:{wide:1.05,tall:.96,jaw:1.13,chin:1.3,low:.014},square:{wide:1.01,tall:.98,jaw:1.17,chin:1.9,low:.002},long:{wide:.94,tall:1.05,jaw:.97,chin:1.05,low:-.012},heart:{wide:1.04,tall:1,jaw:.87,chin:.7,low:-.006}},cf={button:n=>n.ball([0,-.047,.181],[.022,.019,.022],{k:.018}),round:n=>n.ball([0,-.05,.184],[.031,.027,.029],{k:.018}),long:n=>n.limb([0,0,.17],[0,-.054,.19],.013,.023,{k:.024}),wide:n=>n.ball([0,-.05,.18],[.027,.022,.026],{k:.018}).ball([.021,-.054,.174],[.017,.016,.02],{k:.014})},Wl=n=>[n[0],n[1]+Nr.y,n[2]+Nr.z],U0=new Map;function ii(n,e=""){let t=n+" "+e;if(U0.has(t))return U0.get(t);let i=Vl[n]||Vl.oval,r=ki();return r.ball([0,.022,-.008],[.175*i.wide,.178*i.tall,.18]).ball([0,-.072,.02],[.146*i.jaw,.112,.143],{k:.1}).limb([0,-.142+i.low,.078],[.03*i.chin,-.138+i.low,.074],.044,.042,{k:.075}),cf[e]&&cf[e](r),U0.set(t,r),r}var hf=(n,e)=>n*(1-e)+e*n*n*n;function uf(n,e){let t=bt(.55),i=ii(n,e),r=23,a=33,s=[0,-.02,0];return t.grid(r,a,(o,l)=>{let c=Math.PI*hf(l/(a-1)*2-1,.5),h=hf(o/(r-1)*2-1,.42),d=-.14+h*(h>0?Math.PI/2+.14:Math.PI/2-.14),u=[Math.sin(c)*Math.cos(d),Math.sin(d),Math.cos(c)*Math.cos(d)],p=Fe(s,u,i.reach(s,u,.4)),f=i.normal(p,.004);return{p:Wl(p),n:f,uv:[0,0],bones:[[Ye.head,1]],kind:p[2]>.03?ze.face:ze.skin,tint:We.skin,ao:i.open(p,f,.03)*Ae(.62,1,Ue(-.19,-.12,p[1])),tuck:Ue(.01,-.05,p[2])}}),t}function df(n){let e=bt(.5),t=(Vl[n]||Vl.oval).wide,i=ki();i.ball([.05,0,0],[.021,.047,.036]).ball([.079,.002,.003],[.02,.03,.021],{k:.014,carve:!0});for(let r of[-1,1])e.grid(7,10,(a,s)=>{let o=a/6*2.1,l=s/9*Math.PI*2,c=[Math.cos(o),Math.sin(o)*Math.cos(l),Math.sin(o)*Math.sin(l)],h=[.05,0,0],d=Fe(h,c,i.reach(h,c,.08)),u=i.normal(d,.003),p=.32,f=[d[0]-.05,d[1],d[2]],v=f[0]*Math.cos(p)-f[2]*Math.sin(p),m=f[2]*Math.cos(p)+f[0]*Math.sin(p);return{p:Wl([r*(.184*t+v),-.03+f[1],-.026+m]),n:ft([r*(u[0]*Math.cos(p)-u[2]*Math.sin(p)),u[1],u[2]*Math.cos(p)+u[0]*Math.sin(p)]),uv:[0,0],bones:[[Ye.head,1]],kind:ze.skin,tint:We.skin,ao:Ae(.45,1,Ue(0,1.1,o)),extra:1-Ue(.2,1.3,o)}});return e}var Oi={slim:{shoulder:.134,chest:.92,waist:.88,hips:.93,arm:.88,leg:.88,bust:0,belly:0,seat:.8,neck:.95},medium:{shoulder:.142,chest:1,waist:1,hips:1,arm:1,leg:1,bust:0,belly:.2,seat:1,neck:1},athletic:{shoulder:.156,chest:1.13,waist:.96,hips:.97,arm:1.16,leg:1.06,bust:0,belly:0,seat:1,neck:1.1},curvy:{shoulder:.138,chest:1,waist:.94,hips:1.15,arm:1,leg:1.1,bust:1,belly:.2,seat:1.35,neck:.95},broad:{shoulder:.154,chest:1.18,waist:1.32,hips:1.17,arm:1.2,leg:1.16,bust:.2,belly:1,seat:1.15,neck:1.12}},ia=.5,zi=.205,as=.185,ri=[Math.sin(ia),-Math.cos(ia),0],ra=[-Math.cos(ia),-Math.sin(ia),0],k0=new Map;function ai(n){if(k0.has(n))return k0.get(n);let e=Oi[n]||Oi.medium,t=[e.shoulder-.004,1.032,-.004],i=Fe(t,ri,zi),r=Fe(i,ri,as),a=[.073*Math.sqrt(e.hips),.68,0],s=[a[0]+.006,.385,.006],o=[a[0]+.012,.078,-.008],l={shoulder:t,elbow:i,wrist:r,hip:a,knee:s,ankle:o,hips:[0,.685,0],spine:[0,.77,-.008],chest:[0,.89,-.01],neck:[0,1.09,-.008],head:[0,1.165,-.002],collar:[.02,1.066,0]};return k0.set(n,l),l}var z0=ta([[0,0],[.078,.078],[.385,.42],[.68,.742],[1.052,1.078],[1.3,1.326]]),bx=z0(1.032)-1.032,Mx=new Set(["arm","elbow","fore","hand","fingers"].flatMap(n=>[Ye[n+"L"],Ye[n+"R"]]));function yn(n){for(let e of n.verts){let t=0,i=0;for(let[r,a]of e.bones)i+=a,Mx.has(r)&&(t+=a);e.p=[e.p[0],Ae(z0(e.p[1]),e.p[1]+bx,t/i),e.p[2]]}return n}function F0(n,e=!1){let t=ai(n),i=new Array(Object.keys(Ye).length),r=e?ri:[0,-1,0],a=s=>[s[0],z0(s[1]),s[2]];for(let s of["hips","spine","chest","neck","head"])i[Ye[s]]=a(t[s]);for(let[s,o]of[["L",-1],["R",1]]){let l=(u,p)=>{i[Ye[u+s]]=[p[0]*o,p[1],p[2]]},c=a(t.shoulder),h=Fe(c,r,zi),d=Fe(h,r,as);l("collar",a(t.collar)),l("arm",c),l("elbow",h),l("fore",h),l("hand",d),l("fingers",Fe(d,r,.062)),l("groin",a(t.hip)),l("thigh",a(t.hip)),l("knee",a(t.knee)),l("shin",a(t.knee)),l("foot",a(t.ankle));for(let u of["front","back"])l(u,a(t.hip)),l(u+"Hem",a(t.knee))}return i}var O0=new Map;function cn(n,e=!0){let t=n+e;if(O0.has(t))return O0.get(t);let i=Oi[n]||Oi.medium,r=ai(n),a=i.chest,s=i.waist,o=i.hips,l=Ae(s,o,.5),c=ki();return c.tower([[.575,.11*o,.07*o,.08*o,0,2.2],[.64,.135*o,.088*o,.096*o,0,2.3],[.72,.133*l,.093*l,.09*l,0,2.3],[.8,.125*s,.093*s,.08*s,0,2.2],[.89,.13*Ae(s,a,.6),.09*Ae(s,a,.6),.083*a,0,2.2],[.98,.137*a,.087*a,.086*a,-.002,2.3],[1.035,.114*a,.074*a,.079*a,-.004,2.2],[1.082,.078*Ae(1,a,.5),.056,.064,-.005,2],[1.115,.052,.045,.05,-.006,2]]).limb([0,1.05,-.008],[0,1.26,0],.053*i.neck,.053*i.neck,{k:.04}).ball([r.shoulder[0],1.026,-.003],[.045*Ae(1,i.arm,.7),.047,.046*Ae(1,i.arm,.7)],{k:.05}).limb([r.hip[0],.655,0],r.knee,.076*i.leg,.057*Ae(1,i.leg,.8),{k:.035}).limb(r.knee,r.ankle,.056*Ae(1,i.leg,.8),.044,{k:.03}).ball([.058*o,.655,-.044],[.066*o,.062,.055*i.seat],{k:.045}),e&&c.limb(r.shoulder,r.elbow,.043*i.arm,.0375*i.arm,{k:.03}).limb(r.elbow,r.wrist,.0375*i.arm,.0282*Ae(1,i.arm,.6),{k:.03}),i.bust>0&&c.ball([.055,.952,.07],[.052,.05,.047*i.bust+.008],{k:.035}),i.belly>0&&c.ball([0,.775,.03],[.12*s,.1,.08*i.belly+.02],{k:.06}),O0.set(t,c),c}var pf=(n,[e,t,i],r=1)=>[[e,(1-n)*(1-n)*r],[t,2*n*(1-n)*r],[i,n*n*r]];function _n(n,e,{skirt:t=!1,part:i=""}={}){let r=ai(e),a=n[0]<0?"L":"R",s=[Math.abs(n[0]),n[1],n[2]],o=g=>Ye[g+a],l=$t(s,r.shoulder),c=rr(l,ri),h=Math.hypot(...Fe(l,ri,-c)),d=i==="trunk"?0:i==="arm"?Ue(-.05,.012,c):Ue(-.045,.05,c)*Ue(.105,.064,h),u=[];if(d>0){let g=Ue(-.03,.016,c-zi-as),b=Ue(-.05,.05,c-zi);u.push([o("hand"),d*g],...pf(b,[o("arm"),o("elbow"),o("fore")],d*(1-g)))}let p=1-d,f=n[1];if(f<.8){let g=t?.1:Ae(.035,5e-4,Ue(.65,.6,f)),b=Ue(-g,g,n[0]),_=Ue(.645,.585,f),M=Ue(.755,.605,f-(s[2]>0?.01:-.018))*Ae(Ue(0,.04,s[0]),1,_),S=Ue(.44,.325,f),A=t?0:Ue(.12,.066,f),L=Ue(-.07,.07,s[2]);for(let[C,O]of[["L",1-b],["R",b]]){if(O<=0)continue;let T=D=>Ye[D+C],k=M;if(u.push([Ye.hips,(1-k)*(1-k)*O*p],[T("groin"),2*k*(1-k)*O*p],[T("foot"),k*k*O*p*A]),t)for(let[D,q]of[["front",L],["back",1-L]])u.push([T(D),k*k*O*p*q*(1-S)],[T(D+"Hem"),k*k*O*p*q*S]);else u.push(...pf(S,[T("thigh"),T("knee"),T("shin")],k*k*O*p*(1-A)))}if(f>.7){let C=Ue(.7,.81,f);u.forEach(O=>{O[0]!==o("arm")&&(O[1]*=1-C)}),u.push([Ye.spine,C*p])}return jl(u)}let v=Ue(.05,.12,s[0])*Ue(.965,1.055,f)*.75,m=Ue(1.075,1.12,f)*Ue(.095,.058,s[0]),y=Ue(1.125,1.175,f),x=Ue(.8,.93,f);return u.push([Ye.spine,p*(1-x)]),p*=x,u.push([Ye.head,p*y]),p*=1-y,u.push([Ye.neck,p*m]),p*=1-m,u.push([o("collar"),p*v],[Ye.chest,p*(1-v)]),jl(u)}function jl(n){let e=new Map;for(let[t,i]of n)i>0&&e.set(t,(e.get(t)||0)+i);return[...e]}function B0(n,e,{rows:t,cols:i,ring:r,part:a,extra:s=()=>0,tuck:o=()=>!1}){let l=cn(e);return n.grid(t,i,(c,h)=>{let d=h/i*Math.PI*2,u=r(c),p=ft(Fe(Fe([0,0,0],u.u,Math.cos(d)),u.v,Math.sin(d))),f=typeof u.far=="function"?u.far(p):u.far,v=l.reach(u.o,p,f),m=Fe(u.o,p,v),y=v>=f?p:l.normal(m,.005);return{p:m,n:y,ao:l.open(Fe(m,y,.001),y,.05),bones:_n(m,e,{part:a}),kind:ze.skin,tint:We.skin,uv:[0,0],extra:s(c,d),tuck:o(c)}},{round:!0}),n}var Fi=(n,e)=>[n[0]*e,n[1],n[2]];function ff(n){let e=[1.2,1.15,1.11,1.075,1.045],t=B0(bt(),n,{rows:e.length,cols:16,tuck:i=>e[i]<1.09,ring:i=>({o:[0,e[i],-.004],u:[1,0,0],v:[0,0,1],far:r=>Ae(.13,.066,r[0]*r[0])})});for(let i of t.verts)i.ao*=Ae(1,.55,Ue(1.09,1.16,i.p[1]));return t}var H0=(n,e)=>t=>Ae(.055*n+.03,.047*n,Ue(-.2,.5,t[0]*e*ra[0]+t[1]*ra[1]));function mf(n,e=0){let t=bt(.6),i=ai(n),r=[-.02,.04,.1,.15,.185,.205,.225,.26,.305,.35,.385,.4].filter(a=>a>=e-.04);for(let a of[-1,1])B0(t,n,{rows:r.length,cols:12,part:"arm",tuck:s=>r[s]<e,ring:s=>({o:Fi(Fe(i.shoulder,ri,r[s]),a),u:Fi(ra,a),v:[0,0,1],far:H0(Oi[n].arm,a)}),extra:(s,o)=>.4*Yt(r[s],zi,.025)*Ue(0,-.7,Math.cos(o))});return t}var ql=n=>e=>e>n.knee[1]?ar(n.knee,n.hip,(e-n.knee[1])/(n.hip[1]-n.knee[1])):ar(n.ankle,n.knee,(e-n.ankle[1])/(n.knee[1]-n.ankle[1])),G0=(n,e,t)=>i=>i[0]*e<0?Math.min(t,(n-.0015)/-(i[0]*e)):t;function gf(n,e,t=.08){let i=bt(),r=ql(ai(n)),a=[.64,.58,.52,.46,.42,.385,.35,.3,.24,.18,.12,.08].filter(s=>s<=e+.05&&s>t+.025).concat(t);for(let s of[-1,1])B0(i,n,{rows:a.length,cols:12,tuck:o=>a[o]>e||a[o]===t,ring:o=>({o:Fi(r(a[o]),s),u:[1,0,0],v:[0,0,1],far:G0(r(a[o])[0],s,.12)}),extra:(o,l)=>.4*Yt(a[o],.385,.025)*Ue(0,.8,Math.sin(l))});return i}var wx=.00104,Sx=200,Ex=[[[1,-58,21],27,22,12.6,.12],[[2.5,-62,0],31,23,13,0],[[1,-57,-21],26,21,12.2,-.12]],ro=null,Xl=null;function Tx(){if(ro)return;let n=ki(),e=i=>[i[0]+Sx,i[1],i[2]];Xl=[],n.limb(e([0,14,0]),e([0,-12,0]),26,30,{flat:[1,0,0,.88]}).limb(e([0,-22,8]),e([1,-50,12]),22,20,{k:16,flat:[1,0,0,.82]}).limb(e([0,-22,-8]),e([1,-50,-14]),22,19,{k:16,flat:[1,0,0,.82]}),Ex.forEach(([i,r,a,s,o],l)=>{let c=[i],h=.1;[r,a].forEach((d,u)=>{h+=[.22+l*.05,.5][u],c.push(Fe(c[u],[-Math.sin(h),-Math.cos(h),o],d))});for(let d=0;d<2;d++)n.limb(e(c[d]),e(c[d+1]),s*[1,.98][d],s*[.98,.88][d],{k:d?3:7});Xl.push({pts:c,r:s})});let t=[[-4,-14,16],[-13,-36,35],[-20,-61,44]];n.limb(e(t[0]),e(t[1]),15,14,{k:14}).limb(e(t[1]),e(t[2]),14,11.5,{k:5}),Xl.push({pts:t,r:14,thumb:!0}),ro={reach:(i,r,a)=>n.reach(e(i),r,a),normal:(i,r)=>n.normal(e(i),r),open:(i,r,a)=>n.open(e(i),r,a)}}function Yl(n){Tx();let e=bt(.55),t=ai(n),i=wx*Ae(1,(Oi[n]||Oi.medium).arm,.35),r=(s,o)=>Fi(Fe(Fe(Fe(t.wrist,ra,-s[0]*i),ri,-s[1]*i),[0,0,1],s[2]*i),o),a=(s,o)=>Fi(Fe(Fe(Fe([0,0,0],ra,-s[0]),ri,-s[1]),[0,0,1],s[2]),o);for(let s of[-1,1]){let o=Ye[s<0?"handL":"handR"],l=Ye[s<0?"fingersL":"fingersR"],c=Ye[s<0?"foreL":"foreR"],h=(p,f,v,m,y)=>{let x=Fe(p,f,ro.reach(p,f,v)),g=ro.normal(x,1.5);return{p:r(x,s),n:a(g,s),bones:x[1]>0?[[o,.75],[c,.25]]:[[o,1-m],[l,m]],ao:ro.open(x,g,22),kind:ze.skin,tint:We.skin,uv:[0,0],extra:y}},d=[18,0,-18,-36,-52,-68],u=11;e.grid(d.length,u,(p,f)=>{let v=f/u*Math.PI*2,m=d[p];return h([0,m,0],[Math.sin(v),0,Math.cos(v)],p<3?60:35,Ue(-52,-70,m),.1)},{round:!0}),e.cap(e.verts.length-u,u,h([0,-40,0],[0,-1,0],60,1,.1));for(let{pts:p,r:f,thumb:v}of Xl){let m=[[0,v?.1:-.2],[0,.6],[1,.1],[1,.9],[1,1.3]].map(([g,b])=>({o:ar(p[g],p[g+1],b),d:ft($t(p[g+1],p[g]))})),y=e.verts.length,x=7;e.grid(m.length,x,(g,b)=>{let{o:_,d:M}=m[g],S=ft(xn(M,[0,0,1])),A=xn(M,S),L=b/x*Math.PI*2;return h(_,Fe(Fe([0,0,0],S,Math.cos(L)),A,Math.sin(L)),f*1.8,v?0:1,.1+.4*g/m.length)},{round:!0,fine:!0}),e.cap(y+(m.length-1)*x,x,h(ar(p[1],p[2],.8),m[4].d,f*3,v?0:1,.5),!0)}}return e}var Bi=Math.PI*2,Ln=[0,0,0],In=[[Ye.head,1]],sr={kind:ze.hair,tint:We.hair,extra:0},kr=(n,e)=>[Math.sin(n)*Math.sin(e),Math.cos(e),Math.cos(n)*Math.sin(e)],_t=(n,e,t,i=0)=>{let r=kr(e,t);return Fe(Ln,r,ii(n).reach(Ln,r,.5)+i)},ss=n=>{let e=Ue(-.17,-.34,n[1])*.85;return e>0?[[Ye.head,1-e],[Ye.chest,e]]:In},Jl=ta([[0,.98],[.45,1],[.8,1.12],[1.1,1.48],[1.3,1.78],[1.46,1.56],[1.75,1.5],[1.98,1.8],[2.3,2.05],[Math.PI,2.2]]);function Mi(n,e,{line:t=Jl,lift:i,strands:r=22,rows:a=9,cols:s=37,look:o=sr,uv:l,span:c=[-Math.PI,Math.PI]}){let h=n.verts.length;return n.grid(a+2,s,(d,u)=>{let p=Ae(c[0],c[1],u/(s-1)),f=t(Math.abs(p)),v=Math.min(1,d/(a-1)),m=d-(a-1),y=Math.max(.001,m===1?f+.045:m===2?f-.02:f*Math.pow(v,.9)),x=m===2?-.008:i(p,v,y)*(m===1?.45:1),g=_t(e,p,y,x);return{p:g,n:kr(p,y),uv:l?l(g,v,p):[p/Bi*r,v],bones:In,ao:m>0?.6:1,...o}}),n.shade(h)}function Zl(n,e,{gap:t,to:i,thick:r,puff:a=0,tuck:s=0,wave:o=0,rows:l=7,cols:c=25,strands:h=20}){let d=n.verts.length,u=ii(e),p=1.3,f=8,v=(_,M)=>r+a*Math.sin(_*6+M*7)*M;Mi(n,e,{rows:f,cols:15,strands:h,lift:v,span:[-t,t],line:_=>Ae(Jl(_),p,Ue(t-.3,t,_))});let m=(_,M,S)=>{let A=Ae(t,Bi-t,_/(c-1)),L=A>Math.PI?A-Bi:A,C=Math.abs(L),O=[Math.sin(L),0,Math.cos(L)],T=[A/Bi*h,M<0?1+M/f:1];if(M<0){let te=(M+f)/(f-1),V=Math.max(.001,p*Math.pow(te,.9));return{p:_t(e,L,V,v(L,te)),n:kr(L,V),uv:T,bones:In,ao:1,...sr}}let k=_t(e,L,p,v(L,1))[1],D=(M+1)/l,q=Ae(k,i(C),D),he=u.reach([0,Math.max(q,-.03),0],O,.5)+r+a*Math.sin(L*6+7)*(1-D),Q=Ue(-.06,-.36,q),ee=Fe([0,q+.012*Math.cos(L*7)*(D>.9?1:0),0],O,Ae(he,Ae(.17,.125,Ue(.6,1,C/Math.PI)),Q)-s*Math.pow(D,3)+o*Math.sin(D*9+L*3)*D+.004*Math.cos(L*7)*D-S);return{p:ee,n:S?O.map(te=>-te):O,uv:T,bones:ss(ee),ao:S?.45:1,...sr}};n.grid(f+l,c,(_,M)=>m(M,_-f,0)),n.shade(d);let y=d+(n.verts.length-d)-c,x=n.verts.length;n.grid(l,c,(_,M)=>m(M,_,.02)),n.shade(x);let g=y-(l-1)*c,b=n.verts.length;n.grid(2,c,(_,M)=>({...n.verts[(_?x+(l-1)*c:y)+M],n:[0,-1,0],ao:.7})),n.shade(b);for(let _ of[0,c-1]){let M=n.verts.length;n.grid(l,2,(S,A)=>{let L=n.verts[(A?x:g)+S*c+_];return{...L,n:[Math.sign(L.p[0])*.3,0,1],ao:.8}}),n.shade(M)}return n}var Ax=n=>e=>{let t=e*(n.length-1),i=Math.min(n.length-2,Math.floor(t)),r=t-i,a=l=>n[Math.max(0,Math.min(n.length-1,l))],s=r*r,o=s*r;return[0,1,2].map(l=>.5*(2*a(i)[l]+(a(i+1)[l]-a(i-1)[l])*r+(2*a(i-1)[l]-5*a(i)[l]+4*a(i+1)[l]-a(i+2)[l])*s+(3*a(i)[l]-a(i-1)[l]-3*a(i+1)[l]+a(i+2)[l])*o))};function Ur(n,e,{wide:t,flat:i=.55,rows:r=7,cols:a=7,grooves:s=2,look:o=sr,bones:l=In,out:c}){let h=n.verts.length,d=Ax(e);return n.grid(r,a,(u,p)=>{let f=u/(r-1),v=d(f),m=ft($t(d(Math.min(1,f+.03)),d(Math.max(0,f-.03)))),y=ft(xn(m,c||ft($t(v,Ln)))),x=xn(y,m),g=p/a*Bi-Math.PI/2,b=t(f),_=Fe(Fe([0,0,0],y,Math.cos(g)),x,Math.sin(g));return{p:Fe(Fe(v,y,Math.cos(g)*b),x,Math.sin(g)*b*i),n:_,uv:[p/a*s,f],bones:typeof l=="function"?l(v):l,ao:Ae(.6,1,.5+.5*Math.sin(g)),...o}},{round:!0}),n.shade(h),n}var Rx=(n,e=.12)=>t=>n*(t<.35?Ae(.7,1,t/.35):Ae(1,e,Math.pow((t-.35)/.65,1.4)));function sa(n,e,t,{rows:i=7,cols:r=10,look:a=sr,squash:s=1,swirl:o=4,bones:l=In}={}){let c=n.verts.length;return n.grid(i,r,(h,d)=>{let u=Ae(-Math.PI/2,Math.PI/2,h/(i-1)),p=d/(r-1)*Bi,f=[Math.cos(p)*Math.cos(u),Math.sin(u),Math.sin(p)*Math.cos(u)];return{p:Fe(e,[f[0],f[1]*s,f[2]],t),n:f,uv:[p/Bi*o+u,h/(i-1)],bones:l,ao:Ae(.65,1,Ue(-1,.3,u)),...a}}),n.shade(c)}var $l=n=>{let e=ft(n),t=ft(xn([1,0,0],e)),i=xn(e,t);return r=>{let a=ft(r);return[Math.atan2(a[0]*i[0]+a[1]*i[1]+a[2]*i[2],a[0]*t[0]+a[1]*t[1]+a[2]*t[2])/Bi*30,.6]}},Cx=(n,e,t)=>{let i=$l([-n,e,t]),r=$l([n,e,t]);return a=>a[0]<0?i(a):r(a)},aa=(n,e,t)=>t.forEach(([i,r,a,s,o,l,c,h=.026])=>Ur(n,[_t(e,i,r,h*.7),_t(e,a,s,h),_t(e,o,l,h*.55)],{wide:Rx(c),flat:.42})),vf=new Map;function Px(n,e,{out:t,size:i,line:r,puff:a=.35}){let s=[e,t,i].join(),o=vf.get(s);if(!o){o=ki();let c=Math.PI*(3-Math.sqrt(5));for(let h=0;h<58;h++){let d=1-h/57*1.55,u=h*c,p=Math.acos(d);Math.sin(u)<-.12||p>r(Math.abs(Math.atan2(Math.sin(u),Math.cos(u))))-.05||o.ball(_t(e,u,p,t),[i,i,i],{k:i*a})}vf.set(s,o)}let l=n.verts.length;Mi(n,e,{rows:14,cols:49,line:r,lift:(c,h,d)=>{let u=kr(c,d);return Math.max(.006,o.reach(Ln,u,.5)-ii(e).reach(Ln,u,.5))},look:{...sr,extra:1}});for(let c=l;c<n.verts.length;c++){let h=n.verts[c];h.ao*=Ae(.35,1,o.open(Fe(h.p,h.n,.004),h.n,.05))}}var xf={bald(){},buzz(n,e){Mi(n,e,{lift:()=>.0065,strands:40})},short(n,e){Mi(n,e,{lift:(t,i)=>.021+.013*Ue(1.6,0,Math.abs(t))*(1-i)+.004*Math.sin(t*6+i*5),strands:19}),aa(n,e,[[-.5,.45,-.55,.78,-.72,1.06,.036],[.05,.4,-.12,.76,-.34,1.05,.04],[.5,.4,.3,.76,.08,1.04,.04],[.95,.5,.75,.84,.5,1.07,.036],[1.35,.6,1.15,.95,.86,1.18,.03]])},side(n,e){Mi(n,e,{lift:(t,i)=>.018+.026*Ue(-.9,.5,Math.sin(t+.25))*(1-i*.55),strands:30}),aa(n,e,[[-.55,.62,0,.7,.62,.92,.05,.042],[-.62,.82,-.05,.9,.6,1.04,.038,.034],[-.2,.42,.5,.62,1,1.05,.05,.036]])},quiff(n,e){Mi(n,e,{lift:(t,i)=>.01+.022*Ue(1.5,.2,Math.abs(t))*(1-i),strands:26});for(let[t,i,r]of[[-.62,.034,.05],[-.3,.042,.075],[.04,.044,.088],[.38,.042,.075],[.68,.032,.05]])Ur(n,[_t(e,t,1.03,.004),_t(e,t,.95,r*.62),_t(e,t*.95+.08,.72,r),_t(e,t*.9+.2,.36,r*.52)],{wide:a=>i*(.62+.55*Math.sin(Math.PI*Math.min(1,a*.8+.12)))*(a>.85?.55:1),flat:.6,rows:9})},curly(n,e){Px(n,e,{out:.03,size:.05,line:t=>Jl(t)+.05})},afro(n,e){Mi(n,e,{rows:11,cols:41,line:t=>Jl(t)+.03,lift:(t,i)=>.092*(1-.3*Math.pow(i,6))+.0055*Math.sin(t*9+3*i)*Math.sin(i*15)*Ue(0,.3,i),look:{...sr,extra:1}})},bob(n,e){Zl(n,e,{gap:.98,to:t=>-.15+.02*Ue(1.2,3,t),thick:.029,tuck:.03,rows:6}),aa(n,e,[[-.75,.5,-.78,.85,-.8,1.14,.036],[-.38,.45,-.42,.8,-.46,1.12,.038],[0,.42,0,.78,0,1.12,.038],[.38,.45,.42,.8,.46,1.12,.038],[.75,.5,.78,.85,.8,1.14,.036]])},shoulder(n,e){Zl(n,e,{gap:1.05,to:t=>-.245-.02*Ue(1.2,3,t),thick:.028}),aa(n,e,[[.35,.42,-.35,.72,-1.05,1.32,.05,.032],[.3,.42,.62,.8,1.05,1.32,.045,.03]])},long(n,e){Zl(n,e,{gap:1.1,to:t=>-.31-.13*Ue(1.4,2.6,t),thick:.026,rows:8}),aa(n,e,[[.12,.42,-.5,.78,-1.1,1.36,.046,.03],[-.12,.42,.5,.78,1.1,1.36,.046,.03]])},wavy(n,e){Zl(n,e,{gap:1.05,to:t=>-.28-.09*Ue(1.4,2.6,t),thick:.036,puff:.007,wave:.016,rows:10,strands:14}),aa(n,e,[[-.45,.45,.25,.72,1.02,1.3,.056,.04],[-.4,.48,-.72,.84,-1.08,1.34,.042,.034]])},ponytail(n,e,t){let i=_t(e,Math.PI,t?1.52:.98,.02);Mi(n,e,{lift:()=>.0125,uv:$l(i)}),sa(n,i,.026,{rows:5,cols:8,look:{kind:ze.cloth,tint:We.extra,extra:0}}),Ur(n,[i,Fe(i,[0,.012,-.05]),Fe(i,[0,-.055,-.093]),Fe(i,[0,-.17,-.09]),Fe(i,[.012,-.29,-.04])],{wide:r=>.06*(.32+1*Math.sin(Math.PI*Math.pow(Math.min(1,r*.93+.07),.72)))*(r>.97?.35:1),flat:.72,rows:11,cols:9,grooves:4,bones:ss})},bun(n,e,t){let i=_t(e,Math.PI,t?1.6:.52,.045);Mi(n,e,{lift:()=>.0125,uv:$l(i)}),sa(n,i,.066,{rows:8,cols:13,squash:.86,swirl:5})},braids(n,e){Mi(n,e,{lift:t=>.013-.005*Yt(Math.sin(t),0,.05),uv:Cx(.17,-.06,-.05)});for(let t of[-1,1]){let i=[[.165,-.05,-.05],[.198,-.12,-.01],[.175,-.22,.055],[.132,-.33,.092],[.12,-.42,.1]].map(r=>[r[0]*t,r[1],r[2]]);Ur(n,i,{wide:r=>.031*(.78+.3*Math.abs(Math.sin(r*Math.PI*5.5)))*(r>.88?.75:1),flat:.85,rows:18,cols:8,grooves:2,bones:ss}),sa(n,Fe(i[4],[0,.028,0]),.024,{rows:5,cols:8,squash:.6,look:{kind:ze.cloth,tint:We.extra,extra:0},bones:ss(i[4])})}},locs(n,e){Mi(n,e,{lift:()=>.014,strands:16,rows:7,cols:25});for(let t=0;t<15;t++){let i=t/14*2-1,r=Math.PI+i*2.05,a=.16+.2*Math.abs(Math.sin(t*1.7)),s=.19+.05*Math.abs(Math.sin(t*2.4)),o=_t(e,r,1.6,.026);Ur(n,[_t(e,r,a,.016),_t(e,r,.85,.024),o,Fe(o,[o[0]*.03,-s*.55,o[2]*.03]),Fe(o,[-o[0]*.1,-s,-o[2]*.1])],{wide:l=>.0225*(l>.94?.6:.75+.25*Ue(0,.3,l)),flat:.85,rows:8,cols:5,grooves:1,bones:ss,out:kr(r,Math.PI/2)})}aa(n,e,[[-.3,.3,-.55,.8,-.95,1.25,.024,.024],[.3,.3,.55,.8,.95,1.25,.024,.024]])},headscarf(n,e){let t=n.verts.length,i=ii(e),r=29,a=10,s={kind:ze.cloth,tint:We.extra,extra:.15},o=ft([0,.1,1]),l=ft(xn(o,[1,0,0]));n.grid(a+2,r,(c,h)=>{let d=h/(r-1)*Bi,u=-Math.sin(d),p=1-c,f=u>0?Ae(1.06,.92,u*u):Ae(1.06,1.1,u*u),v=Math.max(0,(c-2)/(a-1)),m=c===0?f+.03:c===1?f-.03:Ae(f,Math.PI,v),y=ft(Fe(Fe(Fe([0,0,0],o,Math.cos(m)),[1,0,0],Math.cos(d)*Math.sin(m)),l,Math.sin(d)*Math.sin(m))),x=c===0?-.006:c===1?.012:.024+.006*Math.sin(d*4+v*6)*v,g=Fe(Ln,y,i.reach(Ln,y,.5)+x);return{p:g,n:y,uv:[d*10,v*30],bones:ss(g),ao:p>0?.6:Ae(.75,1,Ue(-.2,-.05,g[1])),...s}}),n.shade(t)}},Or=n=>{for(let e of n.verts)e.p=Wl(e.p);return n},Mf=new Set(["curly","afro","bob","shoulder","long","wavy","headscarf"]),oa={cap:n=>Ae(1,1.38,Ue(.3,2.4,n)),beanie:n=>Ae(1.02,1.42,Ue(.4,2.2,n)),bucket:n=>Ae(1,1.24,Ue(.4,2.2,n)),bandana:n=>Ae(.98,1.42,Ue(.3,2.6,n))};function Lx(n,e,t){let i=ii(e),r=oa[t],a=t==="bandana";for(let s of n.verts){let o=Math.hypot(...s.p),l=ft(s.p),c=Math.acos(l[1]),h=r(Math.abs(Math.atan2(l[0],l[2]))),d=a?Ue(.09,.3,Math.abs(c-h)):Ue(h+.04,h+.45,c);d<1&&(s.p=Fe(Ln,l,Math.min(o,i.reach(Ln,l,.5)+Ae(.021,.2,d)))),s.gone=!a&&c<h-.12}}function j0(n,e,t){let i=bt(),r=oa[t];return(xf[n]||xf.short)(i,e,r&&t!=="bandana"),r&&Lx(i,e,t),Or(i)}function yf(n,e,{reach:t,thick:i,low:r,upper:a}){let s=n.verts.length,o=ii(e),l=7,c=25;return n.grid(l,c,(h,d)=>{let u=d/(c-1)*2-1,p=u*t,f=h/(l-1),v=Math.abs(p),m=a(v),y=r(v),x=Ae(m,y,f),g=Math.pow(Math.sin(Math.PI*Math.min(1,f*.8+.02)),.6)*Ue(1,.86,Math.abs(u)),b=ft([Math.sin(p)*Math.cos(Math.asin(x/.2)),x/.2,Math.cos(p)*Math.cos(Math.asin(x/.2))]);return{p:Fe(Ln,b,o.reach(Ln,b,.5)-.004+(i+.004)*g+.0025*Math.cos(p*14)*g),n:b,uv:[p*4.5,.3+.6*f],bones:In,ao:.95,...sr}}),n.shade(s)}var V0=(n,e,t=.0165)=>{for(let i of[-1,1])Ur(n,[[.002,-.0735,0],[.026,-.0745,0],[.05,-.088,0],[.066,-.104,0]].map(([r,a])=>{let s=ii(e).reach([r,a,0],[0,0,1],.4);return[r*i,a,s+.006]}),{wide:r=>t*(r<.3?Ae(.75,1,r/.3):Ae(1,.18,Math.pow((r-.3)/.7,1.3))),flat:.75,rows:7,cols:7})},W0=ta([[0,-.069],[.09,-.066],[.24,-.072],[.42,-.087],[.62,-.092],[.86,-.078],[1.12,-.046],[1.38,-.012]]),Ix=ta([[0,-.9925],[.62,-.985],[.86,-.92],[1.1,-.72],[1.38,-.31]]),qn={wide:.046,y:-.101,up:.0115,down:.026},_f=[.25,.5,.72,.88,1,1.13,1.34,1.64,2.05,2.55,3.1],X0=[0,.15,.5,.84,1],Dx=[0,.06,.17,.36,.58,.78,.93,1],Kl=n=>{let e=1-Pn(n);return Math.sqrt(1-e*e)};function Nx(n,e){let t=n.verts.length,i=ii(e),r=1.38,a=p=>qn.y+qn.up*(1-p*p),s=p=>qn.y-qn.down*(1-p*p),o=(p,f)=>{let v=Math.sqrt(1-f*f),m=[Math.sin(p)*v,f,Math.cos(p)*v];return[m,i.reach(Ln,m,.5)]},l=(p,f)=>{let v=f/.19;for(let m=0;m<4;m++)v=f/o(p,v)[1];return v},c=l(.28,qn.y),h=Math.asin(qn.wide/(o(.28,c)[1]*Math.sqrt(1-c*c))),d=[..._f.map(p=>p*h),...[.32,.62,.84,1].map(p=>Ae(_f[10]*h,r,p))],u=[...d.map(p=>-p).reverse(),0,...d].map(p=>{let f=Math.abs(p),v=f/h,m=W0(f),y=Ix(f),x=M=>Ae(qn.y,Ae(m,y*.19,M),Ue(1,3.6,v)),g=l(p,m),b=l(p,v<1?a(v):x(.36)),_=l(p,v<1?s(v):x(.45));return{a:p,side:f,cheek:m,hem:y,open:v<=1,slope:(W0(f+.01)-W0(Math.max(0,f-.01)))/.0036,rows:[...X0.map(M=>Ae(g,b,M)),...Dx.map(M=>Ae(_,y,M))]}});return n.grid(u[0].rows.length,u.length,(p,f)=>{let{a:v,side:m,cheek:y,hem:x,open:g,slope:b,rows:_}=u[f],M=_[p],[S,A]=o(v,M),L=Fe(Ln,S,A),C=L[1],O=Math.abs(L[0]),T=O/qn.wide,k=2*T/qn.wide,D=Math.max((C-a(T))/Math.hypot(1,qn.up*k),(s(T)-C)/Math.hypot(1,qn.down*k)),q=.19*(Math.asin(M)-Math.asin(x)),he=Math.min(Kl(D/.013),Kl((y-C)/Math.hypot(1,b)/.017),Kl(q/.04),Kl((r-m)*.17/.03)),Q=Ae(Ae(.021,.034,Ue(-.1,-.15,C)),.024,Ue(.6,1.2,m))*(1-.3*Yt(O,0,.006)*Ue(-.1,-.09,C)),ee=(Math.hypot(O-.04,C-qn.y)+Math.hypot(O+.04,C-qn.y))/2,te=Ae(ee,m*.165,Math.max(Ue(-.1,-.135,C),Ue(.4,.8,m))),V=25*te+Ue(.04,.064,te),ne=.0025*Math.cos(V*Bi)*Ue(-.115,-.14,C)*Ue(.03,.07,q);return{p:Fe(Ln,S,A-.004+(Q+.004+ne)*he),n:S,uv:[V,.35+.5*Ue(-.07,-.18,C)],bones:In,ao:Ae(.62,1,he),gone:g&&(p===X0.length-1||p===X0.length),...sr}}),n.shade(t)}var Ux=n=>n<.42?-.131:Ae(-.131,-.012,Math.pow(Ue(.42,1.38,n),.8)),bf={moustache:V0,goatee(n,e){V0(n,e,.014),yf(n,e,{reach:.5,thick:.021,upper:()=>-.133,low:()=>-.193})},short(n,e){V0(n,e,.013),yf(n,e,{reach:1.36,thick:.0115,upper:Ux,low:t=>Ae(-.193,-.09,Ue(.7,1.38,t))})},full:Nx};function wf(n,e){let t=bt(n==="full"?.45:1);return bf[n]&&bf[n](t,e),Or(t)}var kt=Math.PI*2,lr=-Math.PI/2,Vt=Math.PI/2,kx=[1,0,0],q0=[0,1,0],Lf=[0,0,1],ca=(n,...e)=>typeof n=="function"?n(...e):n;function ha(n,e,{rings:t,cols:i,arc:r=[lr,lr+kt],look:a,bones:s,lip:o=.006,hem:l=.006,girth:c=80,fold:h,sleek:d,under:u=e,dark:p=.45,tuck:f}){let v=n.verts.length,m=t.map((C,O)=>ca(r,O,C)),y=[];t.forEach((C,O)=>y.push(Array.from({length:i},(T,k)=>{let D=Ae(m[O][0],m[O][1],k/(i-1)),q=ca(C.lift,D)||0,he=ca(C.o,D),Q=Math.cos(D)*Math.cos(q),ee=Math.sin(D)*Math.cos(q),te=[0,1,2].map(_e=>C.u[_e]*Q+C.v[_e]*ee+(C.w?C.w[_e]*Math.sin(q):0)),V=y[O-1],ne=e.reach(he,te,ca(C.far,te),ca(C.ease,D));return V&&(C.cling??1)<1&&(ne=Math.max(ne,Ae(V[k].t+(C.flare||0),ne,C.cling))),h&&(ne+=h(D,O)),{p:Fe(he,te,ne),d:te,t:ne,a:D}})));let x=(C,O,T)=>C.map((k,D)=>({...k,p:Fe(Fe(k.p,k.d,-T),ft($t(O[D].p,k.p)),T*.7),inner:!0})),g=[...o?[x(y[0],y[1],o)]:[],...y,...l?[x(y[y.length-1],y[y.length-2],l)]:[]],b=o?1:0;n.grid(g.length,i,(C,O)=>{let T=g[C][O],k=t[Pn(C-b,0,t.length-1)];return{p:T.p,n:T.d,uv:[T.a/kt*c,(k.run??T.p[1])*100],bones:s(T.p),...a,extra:ca(k.extra,T.a)??a.extra??.2,ao:(T.inner?.4:1)*(k.dim??1),tuck:f&&f(T.p,T.a)}},{lips:[o?1:0,l?1:0]}),n.shade(v);for(let C=v;C<n.verts.length;C++){let O=n.verts[C],T=d?d(O.p):0;T>0&&(O.n=ft(ar(O.n,u.normal(O.p,.006),T))),O.ao*=Ae(p,1,e.open(Fe(O.p,O.n,.005),O.n,.05))}let _=(C,O)=>n.verts[v+(C+b)*i+O],M=(C,O,T)=>({...C,p:ar(C.p,O.p,T),n:ft(ar(C.n,O.n,T)),ao:Ae(C.ao,O.ao,T),bones:jl([...C.bones.map(([k,D])=>[k,D*(1-T)]),...O.bones.map(([k,D])=>[k,D*T])])}),S=(C,O)=>{let[T,k]=m[C],D=Pn((O-T)/(k-T))*(i-1),q=Math.min(i-2,Math.floor(D));return M(_(C,q),_(C,q+1),D-q)},A=(C,O,T=0)=>{let k=S(0,C);for(let D=1;D<t.length;D++){let q=S(D,C);if(O>=q.p[1]||D===t.length-1){k=M(k,q,Pn((k.p[1]-O)/(k.p[1]-q.p[1]||1)));break}k=q}return{...k,p:Fe(k.p,k.n,T)}};return{at:A,on:(C,O,T=0,k=1)=>{let D=k*(Vt-C/.12),q;for(let he=0;he<5;he++)q=A(D<lr?D+kt:D,O,T),D+=k*(q.p[0]-C)/.13;return q},top:C=>S(0,C),piece:n}}function so(n,e,t,i,r,a=1){let s=n.piece,o=s.verts.length;return s.grid(e,t,(l,c)=>{let[h,d,u=.002]=i(c/(t-1),l/(e-1));return{...n.on(h,d,u,a),uv:[h*100,d*100],extra:.05,...r}},{fine:!0}),s.shade(o)}var la=(n,e,t,i,r,a,s,o=.0025)=>so(n,a,2,(l,c)=>[ca(e,c)+(l-.5)*t,Ae(i,r,c),o],s);function Ql(n,e,t,i,r,a=.004){let s=n.piece,o=n.on(e,t,a),l=s.verts.length;for(let c=0;c<7;c++){let h=c/7*kt;s.add({...o,...r,p:Fe(o.p,[Math.cos(h)*i,Math.sin(h)*i,0]),uv:[0,0]})}s.cap(l,7,{...o,...r,p:Fe(o.p,o.n,i*.45),uv:[0,0]},!0)}var oo=(n,e,t)=>i=>{let r=Math.sin(i);return e+(r>0?n-e:t-e)*r*r},Ox=oo(1,1.15,1.12),zx=oo(.78,1.13,1.1),ec=oo(.96,1.15,1.12),ua={u:kx,v:Lf,w:q0},If=(n,e,t)=>{let[i,r,a]=ai(n).shoulder;return s=>Ue(t,e,Math.hypot(Math.abs(s[0])-i-.012,s[1]-r,s[2]-a))};function wi(n,e,{hem:t,ease:i,cling:r=.4,flare:a=-.002,rib:s=0,clear:o=.008,neck:l=Ox,cols:c=23,...h}){let d=cn(e,!1),u=Oi[e].shoulder-.142,p=[0,.985,-.004],f=[1,.9,.78,.64,.5,.36,.22].map(m=>({...ua,o:p,lift:y=>l(y)*m,far:.235+u,ease:m===1?i*.6:i,extra:.1})),v=[.985,.935,.885,.83,.775,.72,.665].filter(m=>m>t+s+.02).concat(s?[t+s,t+s-.005,t]:[t]);return v.forEach((m,y)=>{let x=s&&y>=v.length-2,g=(x?Math.min(i,.009):i)+o*Ue(.79,.7,m);f.push({...ua,o:[0,m,-.004],far:y?.195+u:.15+u,ease:g,cling:y<2||x?1:r,flare:a,extra:x?1:b=>.1+.5*Yt(m,.77,.05)+.35*Yt(m,.95,.04)*Math.abs(Math.cos(b))})}),ha(n,d,{rings:f,cols:c,bones:m=>_n(m,e,{part:"trunk"}),under:cn(e),sleek:If(e,.055,.1),...h})}function Hi(n,e,{to:t,ease:i,wide:r=i,cuff:a=0,look:s}){let o=cn(e),l=ai(e),c=Oi[e].arm,h=[-.025,.003,.028,.06,.1,.15,.185,.205,.225,.27,.32].filter(d=>d<t-a-.018).concat(a?[t-a,t-a+.004,t]:[t]);for(let d of[-1,1])ha(n,o,{cols:11,arc:[0,kt],girth:32,look:s,bones:u=>_n(u,e,{part:"arm"}),lip:0,dark:.82,tuck:u=>(Math.abs(u[0])-l.shoulder[0])*ri[0]+(u[1]-l.shoulder[1])*ri[1]<-.012,sleek:If(e,.06,.11),rings:h.map((u,p)=>{let f=a&&p>=h.length-2;return{o:Fi(Fe(l.shoulder,ri,u),d),u:Fi(ra,d),v:Lf,far:H0(c,d),ease:f?.007:Ae(i,r,Pn(u/t))-.013*Ue(.04,-.02,u),run:-u,extra:f?1:.1+.6*Yt(u,zi,.045)+(a?.5*Yt(u,t-a,.035):0)}})})}function zr(n,e,{gap:t,rows:i,look:r,cols:a=15,extra:s=.05}){let o=n.piece,l=cn(e),c=o.verts.length;return o.grid(i.length,a,(h,d)=>{let u=Ae(Vt+t,Vt+kt-t,d/(a-1)),p=n.top(u>lr+kt?u-kt:u),f=Math.min(u-Vt,Vt+kt-u)-t,[v,m]=i[h](f,-Math.sin(u)),y=p.p[1]+v,x=[0,y,-.006],g=[Math.cos(u),0,Math.sin(u)],b=Ae(.092,.13,Math.abs(Math.sin(u))),_=Fe(x,g,l.reach(x,g,b,m));return{p:_,n:g,uv:[u/kt*62,y*100],bones:_n(_,e),ao:h?1:.6,extra:s,...r}}),o.shade(c)}var Sf=[()=>[-.004,.004],(n,e)=>[.022+.006*e,.006],(n,e)=>[.02+.006*e,.013],n=>[-.014-.03*Yt(n,.08,.4),.0185]],Fx=[()=>[-.004,.004],()=>[.018,.006],()=>[.016,.012],n=>[-.012-.016*Yt(n,.1,.5),.017]],Ef=n=>[()=>[-.009,n],()=>[.002,n+.003],()=>[.012,n-.003]];function Bx(n,e){let t=n.piece,i=t.verts.length,r=15,a=8;return t.grid(a,r,(s,o)=>{let l=Ae(Vt+.2,Vt+kt-.2,o/(r-1)),c=n.top(l>lr+kt?l-kt:l),h=Math.max(0,-Math.sin(l)),d=.014+.032*Math.pow(h,1.2)+.008*Math.abs(Math.cos(l)),u=s/(a-1)*kt,p=[Math.cos(l),0,Math.sin(l)];return{p:Fe(Fe(c.p,p,d*.8+Math.cos(u)*d*1.1),q0,d*.2+Math.sin(u)*d*.95-h*.022),n:Fe([p[0]*Math.cos(u),0,p[2]*Math.cos(u)],q0,Math.sin(u)),uv:[l*7,u*d*100],bones:c.bones,ao:Ae(.5,1,Ue(-.9,.4,Math.sin(u)))*(Math.cos(u)<-.4?.6:1),...e,extra:.2}}),t.shade(i)}var tc={kind:ze.plastic,tint:We.white,extra:0},Tf={kind:ze.metal,tint:We.steel,extra:0},Af={tshirt(n,e){let t={kind:ze.knit,tint:We.top},i=wi(n,e,{hem:.632,ease:.011,look:t});Hi(n,e,{to:.13,ease:.011,wide:.021,look:t}),zr(i,e,{gap:0,look:t,extra:.3,cols:23,rows:Ef(.0085)})},polo(n,e){let t={kind:ze.knit,tint:We.top},i=wi(n,e,{hem:.632,ease:.011,look:t,neck:ec});Hi(n,e,{to:.13,ease:.011,wide:.017,cuff:.018,look:t}),la(i,0,.032,1.062,.965,4,t,.003);for(let r of[1.035,.99])Ql(i,0,r,.0068,tc,.005);zr(i,e,{gap:.2,look:t,rows:Fx})},shirt(n,e){let t={kind:ze.cloth,tint:We.top},i=wi(n,e,{hem:.618,ease:.0125,cling:.3,look:t,neck:ec});Hi(n,e,{to:.378,ease:.012,wide:.018,cuff:.04,look:{...t}}),la(i,0,.034,1.066,.622,9,t,.003);for(let r=1.03;r>.65;r-=.075)Ql(i,0,r,.0068,tc,.005);so(i,3,3,(r,a)=>[-.036-r*.05,.985-a*.058-(a>.9&&r===.5?.009:0),.0035],t),zr(i,e,{gap:.12,look:t,rows:Sf})},sweater(n,e){let t={kind:ze.knit,tint:We.top},i=wi(n,e,{hem:.64,rib:.045,ease:.019,cling:.35,look:t});Hi(n,e,{to:.378,ease:.0185,wide:.0195,cuff:.036,look:t}),zr(i,e,{gap:0,look:t,extra:1,rows:Ef(.017)})},turtleneck(n,e){let t={kind:ze.knit,tint:We.top},i=wi(n,e,{hem:.64,ease:.014,cling:.5,look:t});Hi(n,e,{to:.378,ease:.013,wide:.013,cuff:.03,look:t}),zr(i,e,{gap:0,look:t,extra:1,cols:17,rows:[()=>[-.006,.012],()=>[.014,.02],()=>[.036,.021],()=>[.052,.016],()=>[.05,.008]]})},hoodie(n,e){let t={kind:ze.knit,tint:We.top},i=wi(n,e,{hem:.632,rib:.045,ease:.022,cling:.25,look:t,neck:ec});Hi(n,e,{to:.376,ease:.02,wide:.024,cuff:.036,look:t}),Bx(i,t),so(i,4,6,(r,a)=>[(r*2-1)*Ae(.05,.086,Ue(0,.7,a)),Ae(.8,.695,a),r===0||r===1||a===0?.001:.008],t);for(let r of[-1,1])la(i,a=>r*(.028+.006*a),.008,1.05,.93,5,{kind:ze.cloth,tint:We.white},.007)},blazer(n,e){let t={kind:ze.cloth,tint:We.top},i={kind:ze.cloth,tint:We.white},r=l=>l>.83?.03+(l-.83)*1.9:.03+Math.pow((.83-l)/.23,3)*.4,a=(l,c)=>{let h=l<7?Ae(.5,.95,(6-l)/6):r(c.o[1]);return[Vt+h,Vt+kt-h]},s=wi(n,e,{hem:.79,ease:.005,cling:1,look:i,cols:9,arc:l=>l<7?[Vt-1.2,Vt+1.2]:[Vt-.7,Vt+.7],neck:ec,tuck:(l,c)=>Math.abs(c-Vt)>(l[1]>.985?.72:.42)});la(s,0,.03,1.066,.82,6,i,.003);for(let l=1.03;l>.86;l-=.07)Ql(s,0,l,.0062,{...tc,tint:We.steel},.005);zr(s,e,{gap:.12,look:i,rows:Sf});let o=wi(n,e,{hem:.592,ease:.0225,cling:.3,flare:0,look:t,arc:a,neck:oo(.96,1.08,1.06)});Hi(n,e,{to:.366,ease:.0215,wide:.0225,look:t});for(let l of[-1,1]){let c=n.verts.length;n.grid(8,3,(h,d)=>{let u=h/7,p=Ae(.835,1.075,u),f=p>.985?Ae(.48,.9,(p-.985)/.09):r(p),v=u<.68?Ae(.03,.56,Math.pow(u/.68,.8)):Ae(.4,.36,(u-.68)/.32);return{...o.at(l>0?Vt-f+.02-v*d/2+(Vt-f<lr?kt:0):Vt+f-.02+v*d/2,p,.004+.005*(1-Math.abs(d-1))),uv:[d*3,p*100],...t,extra:0}},{fine:!0}),n.shade(c)}zr(o,e,{gap:.95,look:t,cols:11,rows:[()=>[-.004,.016],()=>[.022,.018],()=>[.02,.025],()=>[-.02,.029]]}),Ql(o,.016,.805,.009,{...tc,tint:We.black},.004);for(let l of[-1,1])so(o,2,3,(c,h)=>[l*(.066+c*.05),.722-h*.024+c*.004,.005],t)},jacket(n,e){let t={kind:ze.leather,tint:We.top},i={kind:ze.knit,tint:We.top},r=wi(n,e,{hem:.638,rib:.042,ease:.0235,cling:.3,look:t,neck:oo(.94,1.11,1.08)});Hi(n,e,{to:.376,ease:.022,wide:.0235,cuff:.034,look:t}),la(r,0,.013,1.055,.645,9,Tf,.004);for(let a of[-1,1])la(r,a*.0165,.016,1.055,.645,9,t,.005),la(r,s=>a*(.058+.024*s),.01,.83,.745,3,Tf,.003);zr(r,e,{gap:.14,look:i,extra:1,rows:[()=>[-.006,.018],()=>[.018,.02],()=>[.034,.018],()=>[.034,.009]]})},dress(n,e){let t={kind:ze.cloth,tint:We.top},i=wi(n,e,{hem:.768,ease:.0085,clear:0,cling:1,look:t,neck:zx});Hi(n,e,{to:.075,ease:.0095,wide:.021,look:t}),Y0(n,e,{waist:.782,hem:.405,ease:.0105,flare:.019,folds:6,look:t});let r=n.verts.length,a={kind:ze.leather,tint:We.extra,extra:0};n.grid(4,23,(s,o)=>({...i.at(lr+o/22*kt,[.792,.791,.769,.768][s],[.001,.0075,.0075,.001][s]),uv:[o*4,s],...a}),{fine:!0}),n.shade(r)},suit(n,e){let t={kind:ze.cloth,tint:We.member},i={kind:ze.rubber,tint:We.white,extra:0},r=wi(n,e,{hem:.655,rib:.02,ease:.034,cling:.35,look:t});Hi(n,e,{to:.366,ease:.031,wide:.034,cuff:.03,look:t});let a=n.verts.length;n.grid(4,23,(s,o)=>({...r.at(lr+o/22*kt,[.704,.703,.673,.672][s],[.001,.009,.009,.001][s]),uv:[o*4,s],...i})),n.shade(a)}},Hx={tshirt:.13,polo:.13,dress:.075};function nc(n,e){let t=bt();return(Af[n]||Af.tshirt)(t,e),t}var Df=(n,e)=>mf(e,Hx[n]??.372);function Y0(n,e,{waist:t,hem:i,ease:r,flare:a,folds:s,look:o,under:l=0}){let c=[t,.735,.7,.645,.59,.53,.47,.41,.34,.27,.2].filter((h,d)=>!d||h<t-.012&&h>i+.025).concat(i);return ha(n,cn(e),{cols:31,look:o,bones:h=>_n(h,e,{skirt:!0}),lip:.004,tuck:h=>l&&h[1]>.66,fold:(h,d)=>Math.cos(h*s+.6)*.012*Ue(l||.7,.45,c[d]),rings:c.map((h,d)=>({...ua,o:[0,h,-.004],far:.21,ease:l&&h>l?.003:r,cling:h>(l||.675)?1:0,flare:a*(c[Math.max(0,d-1)]-h)/.06,extra:u=>.12+.3*Ue(.7,.5,h)*(.5-.5*Math.cos(u*s+.6))}))})}function ao(n,e,{hem:t,ease:i,knee:r=i,ankle:a=i,cling:s=.5,look:o,cuff:l,roll:c}){let h=cn(e),d=ql(ai(e)),u=m=>_n(m,e),p=m=>Ue(.5,.58,m[1]),f=ha(n,h,{cols:21,look:o,bones:u,hem:0,sleek:p,tuck:m=>m[1]>.66,rings:[.735,.7,.665,.625,.59].map(m=>({...ua,o:[0,m,-.004],far:.2,ease:m>.66?.003:i,extra:.12+.4*Yt(m,.6,.04)}))}),v=[.625,.585,.535,.48,.435,.405,.375,.34,.29,.23,.17,.115].filter(m=>m>t+.025).concat(l?[t+.034,t+.03,t]:[t]);for(let m of[-1,1]){let y=ha(n,h,{cols:13,arc:[0,kt],girth:40,look:o,bones:u,lip:0,sleek:p,tuck:x=>x[1]<.2&&-.4,rings:v.map((x,g)=>{let b=d(x)[0],_=l&&g>=v.length-2;return{...ua,u:[m,0,0],o:Fi(d(x),m),far:G0(b,m,.12),ease:_?.0125:Ae(Ae(a,r,Ue(.08,.36,x)),i,Ue(.38,.6,x)),cling:_||x>.57?1:s,flare:-.001,extra:_?1:.12+.45*Yt(x,.385,.04)+.4*Yt(x,.6,.04)+(t<.2?.45*Yt(x,.1,.04):0)}})});if(c){let x=n.verts.length;n.grid(4,13,(g,b)=>({...y.at(b/12*kt,t+[.034,.03,.002,0][g],[0,.005,.0055,-.002][g]),uv:[b*3,g],...o,extra:0}),{fine:!0}),n.shade(x)}}return f}var os=n=>({kind:n,tint:We.bottoms}),Rf={jeans(n,e){let t=os(ze.denim),i=ao(n,e,{hem:.084,ease:.0095,knee:.012,ankle:.021,look:t,roll:!0});for(let r of[-1,1])so(i,3,3,(a,s)=>[r*(.028+a*.056),.7-s*.066-(s>.9&&a===.5?.008:0),.0035],t,-1)},chinos(n,e){ao(n,e,{hem:.082,ease:.0105,knee:.0135,ankle:.02,cling:.45,look:os(ze.cloth)})},joggers(n,e){ao(n,e,{hem:.096,ease:.016,knee:.021,ankle:.027,cling:.4,look:os(ze.knit),cuff:!0})},shorts(n,e){ao(n,e,{hem:.43,ease:.0135,knee:.024,ankle:.024,cling:0,look:os(ze.cloth)})},skirt(n,e){Y0(n,e,{waist:.75,hem:.425,ease:.0105,flare:.019,folds:6,look:os(ze.cloth),under:.63})},longskirt(n,e){Y0(n,e,{waist:.75,hem:.125,ease:.0105,flare:.0115,folds:6,look:os(ze.cloth),under:.63})},suit(n,e){ao(n,e,{hem:.12,ease:.024,knee:.032,ankle:.036,cling:.4,look:{kind:ze.cloth,tint:We.member},cuff:!0})}},Cf={shorts:.46,skirt:.46,longskirt:.2,dress:.45};function ic(n,e){let t=bt();return(Rf[n]||Rf.jeans)(t,e),t}function Nf(n,e,t){if(!Cf[n])return[];let i=gf(e,Cf[n],t?.145:.08);if(t!=="socks")return[i];let r=bt(),a=ql(ai(e));for(let s of[-1,1])ha(r,cn(e),{cols:11,girth:24,look:{kind:ze.knit,tint:We.white},bones:o=>_n(o,e),tuck:o=>o[1]<.1,rings:[.165,.13,.095,.065].map(o=>({...ua,o:Fi(a(o),s),far:.075,ease:.0045,extra:1}))});return[i,r]}var Pf={sneakers:{kind:ze.leather,top:[.104,.092],sole:.03,rim:.007,soleTint:We.sole,laces:3,cap:!0},hightops:{kind:ze.cloth,top:[.152,.148],sole:.026,rim:.0065,soleTint:We.white,laces:5,tall:!0,cap:!0},boots:{kind:ze.leather,top:[.172,.168],sole:.032,rim:.0065,soleTint:We.black,tall:!0,laces:0},loafers:{kind:ze.leather,top:[.08,.092],sole:.018,rim:.004,soleTint:We.black,laces:0,strap:!0},sandals:{kind:ze.leather,top:[.1,.1],sole:.022,rim:.006,soleTint:We.tan,laces:0,bare:!0},suit:{kind:ze.rubber,tint:We.white,top:[.15,.15],sole:.036,rim:.009,soleTint:We.steel,tall:!0,laces:0}},or=1;function Gx(n){let e=Pf[n]||Pf.sneakers,t=bt(),i=17,r=e.tall?.0565:.0455,a=e.tall?[-.004,.009]:[-.008,-.002],s={kind:e.bare?ze.skin:e.kind,tint:e.bare?We.skin:e.tint??We.shoes},o=e.sole,l=e.bare?.88:1,c=ki().ball([or,.03+o,-.024],[.044*l,.05,.044]).limb([or,.05+o,a[0]],[or,.22,a[1]],(r-.002)*l,r*l,{k:.03}).limb([or,.05+o,.004],[or-.002,.022+o,.08],.042*l,.038*l,{k:.035}).ball([or-.003,.012+o,.095],[.056*l,.04*l,.066],{k:.035}),h=(y,x)=>{let g=(Math.sin(y)+1)/2;return[or-.002*(1-x),Ae(.004+o,Ae(e.top[1],e.top[0],g),x),Ae(Ae(-.02,.09,g),-.004,x)]},d=e.tall?[1,.86,.68,.5,.34,.18,.07,0]:[1,.8,.58,.38,.2,.08,0],u=ha(t,c,{cols:i,girth:60,look:s,bones:()=>[[0,1]],hem:0,lip:e.bare?0:.007,rings:d.map(y=>({...ua,o:x=>h(x,y),lift:x=>(y>0&&y<1?Math.max(0,Math.sin(x))*.95*Math.sin(Math.PI*Math.min(1,y*(e.tall?1.35:1))):0)+.25*Yt(y,.2,.12),far:.13,ease:.001,extra:.1}))}),p={kind:ze.rubber,tint:e.soleTint,uv:[0,0],bones:[[0,1]],extra:0},f=t.verts.length;t.grid(5,i-1,(y,x)=>{let g=lr+x/(i-1)*kt,[b,_,M]=[[o+.005,-.002,.5],[o+.002,e.rim,1],[o*.6,e.rim+.002,.95],[o*.25,e.rim,.85],[.001,e.rim-.006,.5]][y],S=h(g,0),A=[Math.cos(g),0,Math.sin(g)],L=Fe(S,A,c.reach(S,A,.13,_));return{...p,p:[L[0],b,L[2]],n:A,ao:M}},{round:!0}),t.shade(f),t.cap(f+4*(i-1),i-1,{...p,p:[or,.002,.035],n:[0,-1,0],ao:.3});let v=(y,x,g,b,_,M=0)=>{let S=t.verts.length,A=g>1?10:4;t.grid(2,A+1,(L,C)=>({...u.at(Vt-Ae(-g,g,C/A),y-L*x+M*(1-Math.pow(C/A*2-1,2)),b),uv:[C,L],extra:0,..._}),{fine:!0}),t.shade(S)};for(let y=0;y<e.laces;y++)v(e.top[0]-.012-y*(e.tall?.017:.0115),.0062,e.tall?.42+y*.03:.5+y*.04,.0045,{kind:ze.cloth,tint:We.white});let m={kind:ze.leather,tint:We.shoes};if(e.strap&&v(.068,.015,1.05,.004,m,.004),e.bare&&(v(.072,.024,1.4,.005,m),v(.05,.017,1.15,.005,m)),e.cap){let y=t.verts.length;t.grid(4,9,(x,g)=>({...u.at(Vt+(g/8-.5)*2.2,Ae(o+.006,o+.034-.014*Math.abs(g/4-1),x/3),.003),uv:[g,x],extra:0,kind:ze.rubber,tint:e.soleTint}),{fine:!0}),t.shade(y)}return t}function rc(n,e){let t=Gx(n),i=bt(),r=ai(e),a=.14,s=Math.cos(a),o=Math.sin(a);for(let l of[-1,1]){let c=([h,d,u])=>[(h*s+u*o)*l,d,u*s-h*o];i.append(t,h=>{let d=c([h.p[0]-or,h.p[1],h.p[2]]),u=[d[0]+r.ankle[0]*l,d[1],d[2]+r.ankle[2]];return{...h,p:u,n:c(h.n),bones:_n(u,e)}})}return i}var cr=Math.PI*2,bn=(n,e,t=0)=>({kind:n,tint:e,extra:t}),Z0=bn(ze.plastic,We.black),zf=bn(ze.metal,We.gold),Uf=bn(ze.glass,We.black),lo=bn(ze.cloth,We.extra,.1);function co(n,e,t,i,{sides:r=6,closed:a=!1,up:s=[0,1,0]}={}){let o=n.verts.length,l=e.length,c=d=>e[a?(d+l)%l:Math.max(0,Math.min(l-1,d))],h=a?l+1:l;return n.grid(h,r,(d,u)=>{let p=ft($t(c(d+1),c(d-1))),f=ft(xn(p,s)),v=xn(f,p),m=u/r*cr,y=Fe(Fe([0,0,0],f,Math.cos(m)),v,Math.sin(m));return{p:Fe(c(d),y,t),n:y,uv:[0,0],bones:In,ao:1,...i}},{round:!0,fine:!0}),n.shade(o)}var Vx={round:{half:[.046,.046],square:2,r:.0052,look:Z0},square:{half:[.05,.039],square:4.5,r:.0062,look:Z0},aviator:{half:[.05,.045],square:2.4,r:.0036,look:zf,drop:.35,glass:Uf},sun:{half:[.053,.042],square:3.4,r:.0075,look:Z0,glass:Uf}};function Ff(n,e){let t=bt(),i=Vx[n];if(!i)return t;let r=.3,a=_t(e,.4,1.62)[2]+.019;for(let l of[-1,1]){let c=(p,f,v=0)=>[l*(.0695+p*Math.cos(r)+v*Math.sin(r)),-.013+f,a-p*Math.sin(r)+v*Math.cos(r)],h=Array.from({length:18},(p,f)=>{let v=f/18*cr,m=Math.cos(v),y=Math.sin(v),x=Math.pow(Math.pow(Math.abs(m),i.square)+Math.pow(Math.abs(y),i.square),-1/i.square),g=i.drop?1-i.drop*Math.max(0,-y)*Math.max(0,m):1;return[m*x*i.half[0]*g,y*x*i.half[1]]});if(co(t,h.map(([p,f])=>c(p,f)),i.r,i.look,{closed:!0,sides:4,up:[0,0,1]}),i.glass){let p=t.verts.length,f={n:ft($t(c(0,0,1),c(0,0))),uv:[0,0],bones:In,ao:1,...i.glass};h.forEach(([v,m])=>t.add({...f,p:c(v,m)})),t.cap(p,h.length,{...f,p:c(0,0,.006)},!0)}let d=c(i.half[0],.012),u=[.95,1.2,1.45,1.7].map((p,f)=>{let v=_t(e,p,1.55,.009);return[l*v[0],d[1]-.004*f,v[2]]});co(t,[d,...u],i.r*.85,i.look,{sides:4})}let s=.0695-i.half[0]*Math.cos(r),o=a+i.half[0]*Math.sin(r);return co(t,[-1,-.4,.4,1].map(l=>[l*s,.004+.006*(1-l*l),o+.004*(1-l*l)]),i.r*.9,i.look,{sides:4})}function K0(n,e,{line:t,lift:i,after:r=[],look:a,cols:s=33,rows:o=9}){let l=n.verts.length;return n.grid(o+r.length,s,(c,h)=>{let d=Ae(-Math.PI,Math.PI,h/(s-1)),u=t(Math.abs(d)),p=Math.min(1,c/(o-1)),[f,v,m]=c<o?[Math.max(.001,u*Math.pow(p,.9)),i(d,p)]:r[c-o](u);return{p:_t(e,d,f,v),n:kr(d,f),uv:[d/cr*60,p*20],bones:In,ao:1,...a,...m}}),n.shade(l)}var kf={cap(n,e){let t=oa.cap,i=lo;K0(n,e,{line:t,look:i,lift:(o,l)=>.034+.012*Math.sin(Math.PI*l)*Ue(1.6,0,Math.abs(o)),after:[o=>[o+.02,.026,{ao:.7}],o=>[o-.02,.004,{ao:.4}]]});let r=n.verts.length,a=5,s=13;for(let o of[0,1])n.grid(a,s,(l,c)=>{let h=c/(s-1)*2-1,d=l/(a-1),u=h*.86,p=_t(e,u,t(Math.abs(u))-.02,.028),f=.115*Math.sqrt(Math.max(0,1-h*h*.92))*d;return{p:[p[0]+Math.sin(u)*.35*f,p[1]-.16*f-.05*h*h*d-o*.007*(d<1?1:.3),p[2]+f],n:[0,o?-1:1,.1],uv:[h*10,d*10],bones:In,ao:o?.5:1,...i}});n.shade(r),sa(n,_t(e,0,.001,.036),.011,{rows:4,cols:7,look:i})},beanie(n,e){let t=a=>oa.beanie(a)-.2,i=bn(ze.knit,We.extra,.1),r={extra:1};K0(n,e,{line:t,look:i,lift:(a,s)=>.036+.022*Math.pow(1-s,2),after:[a=>[a+.004,.046,r],a=>[a+.03,.055,r],a=>[a+.17,.055,r],a=>[a+.2,.045,r],a=>[a+.19,.004,{...r,ao:.4}]]}),sa(n,_t(e,0,.001,.085),.034,{rows:6,cols:9,look:bn(ze.hair,We.white,1)})},bucket(n,e){K0(n,e,{line:oa.bucket,look:lo,lift:(t,i)=>.036+.02*Ue(.25,.75,i)*(1-.4*i),after:[t=>[t+.1,.066],t=>[t+.2,.1],t=>[t+.21,.096,{ao:.6}],t=>[t+.05,.02,{ao:.4}]]})},bandana(n,e){let t=n.verts.length,i=33,r=[[-.12,.012],[-.105,.031],[0,.034],[.105,.031],[.12,.012]];n.grid(r.length,i,(s,o)=>{let l=Ae(-Math.PI,Math.PI,o/(i-1)),c=oa.bandana(Math.abs(l))+r[s][0];return{p:_t(e,l,c,r[s][1]),n:kr(l,c),uv:[l*9,s*2],bones:In,ao:s%4?1:.6,...lo}}),n.shade(t);let a=_t(e,Math.PI,1.42,.04);sa(n,a,.024,{rows:5,cols:8,look:lo});for(let s of[-1,1])Ur(n,[a,Fe(a,[s*.025,-.03,-.012]),Fe(a,[s*.045,-.085,.002])],{wide:o=>.012+.014*o,flat:.3,rows:5,cols:6,look:lo})}};function Bf(n,e){let t=bt();return kf[n]&&kf[n](t,e),t}function J0(n,e,{rows:t,along:i,wide:r,off:a,look:s,thick:o=.006}){let l=cn(e,!1),c=n.verts.length,h=d=>{let[u,p]=i(d);return Fe(u,p,l.reach(u,p,.32,a))};return n.grid(t,4,(d,u)=>{let p=d/(t-1),f=h(p),v=l.normal(f,.01),m=ft($t(h(Math.min(1,p+.04)),h(Math.max(0,p-.04)))),y=Fe(Fe(f,xn(m,v),[-1,-.8,.8,1][u]*r/2),v,u%3?0:-o);return{p:y,n:v,uv:[u,p*40],bones:_n(y,e,{part:"trunk"}),ao:u%3?1:.7,...s}},{fine:!0}),n.shade(c)}var Of={headphones(n,e,t){let i=bn(ze.plastic,We.black),r=[0,0,-.01],a=bn(ze.plastic,We.extra);co(n,Array.from({length:15},(s,o)=>{let l=Ae(-1.62,1.62,o/14),c=[Math.sin(l),Math.cos(l),-.05];return Fe(r,c,ii(t).reach(r,c,.5)+.042-.0075*Math.abs(l))}),.0095,i,{up:[0,0,1]});for(let s of[-1,1]){let o=[s*(_t(t,Math.PI/2,1.7)[0]+.006),-.03,-.022],l=n.verts.length,c=[[0,.036,i],[.004,.045,i],[.022,.045,i],[.029,.038,i],[.0295,.031,i],[.0295,.031,a],[.032,1e-4,a]];n.grid(c.length,13,(h,d)=>{let u=d/12*cr,[p,f,v]=c[h];return{p:[o[0]+s*p,o[1]+Math.cos(u)*f,o[2]+Math.sin(u)*f],n:[s,Math.cos(u),Math.sin(u)],uv:[0,0],bones:In,ao:h?1:.6,...v}}),n.shade(l)}return Or(n)},earrings(n,e,t){for(let i of[-1,1]){let r=i*(_t(t,Math.PI/2,1.9)[0]+.016);co(n,Array.from({length:12},(a,s)=>[r,-.098+Math.cos(s/12*cr)*.019,-.022+Math.sin(s/12*cr)*.019]),.0045,zf,{closed:!0,sides:5,up:[1,0,0]})}return Or(n)},scarf(n,e){let t=cn(e,!1),i=bn(ze.knit,We.extra,.2);for(let[r,a,s]of[[1.098,.03,.05],[1.128,.024,-.09]]){let o=n.verts.length;n.grid(7,17,(l,c)=>{let h=c/16*cr,d=l/6*cr,u=[0,r+s*.3*Math.cos(h-1.2)-.012*Math.sin(h),-.006],p=[Math.cos(h),0,Math.sin(h)],f=Math.min(.085,t.reach(u,p,.12))+a*.75,v=Fe(Fe(u,p,f+Math.cos(d)*a),[0,1,0],Math.sin(d)*a);return{p:v,n:[p[0]*Math.cos(d),Math.sin(d),p[2]*Math.cos(d)],uv:[d*3,h*9],bones:_n([v[0]*.6,v[1],v[2]],e),ao:Ae(.55,1,Ue(-1,.4,Math.sin(d)))*(Math.cos(d)<-.5?.6:1),...i}}),n.shade(o)}return J0(n,e,{rows:8,wide:.07,off:.04,thick:.018,look:i,along:r=>[[.045+.02*r,Ae(1.09,.86,r),0],[0,0,1]]}),yn(n)},lanyard(n,e){let t=bn(ze.cloth,We.extra),i=cn(e,!1),r=i.reach([0,.87,0],[0,0,1],.3)+.045;for(let s of[-1,1])J0(n,e,{rows:9,wide:.013,off:.037,thick:.003,look:t,along:o=>{let l=Ue(.25,0,o);return[[s*Ae(.062,.004,Math.pow(o,.8))*(1-l),Ae(1.1,.905,o),0],ft([s*l,l*.6,1-l])]}});let a=n.verts.length;for(let[s,o,l,c,h,d]of[[-.03,.03,.835,.908,0,bn(ze.plastic,We.white)],[-.03,.03,.889,.908,.0015,bn(ze.plastic,We.extra)],[-.017,.002,.848,.879,.0015,bn(ze.plastic,We.steel)]])n.grid(4,4,(u,p)=>{let f=[Ae(s,o,[0,0,1,1][p]),Ae(c,l,[0,0,1,1][u]),r+h-(p%3&&u%3?0:.005)];return{p:f,n:[0,0,1],uv:[0,0],bones:_n([0,f[1],f[2]],e),ao:1,...d}},{fine:!0});return n.shade(a),yn(n)},backpack(n,e){let t=-cn(e,!1).reach([0,.93,0],[0,0,-1],.3)-.022,i=bn(ze.cloth,We.extra,.1),r=3.2;for(let[a,s]of[[[0,.91,t-.05],[.112,.15,.062]],[[0,.865,t-.108],[.084,.07,.024]]]){let o=n.verts.length;n.grid(8,15,(l,c)=>{let h=Ae(-Math.PI/2,Math.PI/2,l/7),d=c/14*cr,u=[Math.cos(d)*Math.cos(h),Math.sin(h),Math.sin(d)*Math.cos(h)],p=Math.pow(Math.abs(u[0])**r+Math.abs(u[1])**r+Math.abs(u[2])**r,-1/r);return{p:a.map((f,v)=>f+u[v]*p*s[v]),n:u,uv:[d*10,h*10],bones:[[Ye.chest,.8],[Ye.spine,.2]],ao:Ae(.7,1,Ue(-1,.2,u[1])),...i}}),n.shade(o)}for(let a of[-1,1])J0(n,e,{rows:15,wide:.034,off:.03,thick:.008,look:bn(ze.cloth,We.black),along:s=>{let o=Ae(-.35,Math.PI+.55,s);return[[a*Ae(.088,.1,Ue(.5,1,s)),.955,0],[a*.12*Ue(.6,1,s),Math.sin(o),-Math.cos(o)]]}});return yn(n)}},Hf=(n,e,t)=>Of[n]?Of[n](bt(),e,t):bt();var pa=Math.PI*2,ac=[[Ye.head,1]],uo=(n,e,t=0)=>({kind:n,tint:e,extra:t}),ho=uo(ze.plastic,We.member),da=uo(ze.plastic,We.white),Wx=uo(ze.glass,We.extra),Xx=[.186,.19,.186],jx=[0,Nr.y-.012,Nr.z-.004],$0=3,sc=(n,e,t=0)=>{let i=[Math.sin(n)*Math.cos(e),Math.sin(e),Math.cos(n)*Math.cos(e)];return{p:jx.map((r,a)=>r+i[a]*(Xx[a]+t)),n:i}},Gf=(n,e)=>{let t=n*pa,i=Math.cos(t),r=Math.sin(t),a=Math.pow(Math.abs(i)**$0+Math.abs(r)**$0,-1/$0)*e;return[i*a*.98,r*a*.5+.02]};function qx(){let n=bt(),e=11,t=25,i=0;n.grid(e,t,(r,a)=>{let{p:s,n:o}=sc(a/(t-1)*pa+Math.PI,Ae(Math.PI/2-.001,-1.16,r/(e-1)));return{p:s,n:o,uv:[0,0],bones:ac,ao:r===e-1?.6:1,...ho}}),i=n.verts.length,n.grid(5,25,(r,a)=>{let s=r/4,[o,l]=Gf(a/24,s),{p:c,n:h}=sc(o,l,.004+.02*(1-s*s));return{p:c,n:h,uv:[0,0],bones:ac,ao:1,...Wx}}),n.shade(i),i=n.verts.length,n.grid(5,25,(r,a)=>{let s=r/4*pa,[o,l]=Gf(a/24,1.05+.055*Math.cos(s)),{p:c,n:h}=sc(o,l,.004+.012*Math.sin(s));return{p:c,n:Fe(h,[Math.sin(o),Math.sin(l),0],Math.cos(s)),uv:[0,0],bones:ac,ao:1,...da}}),n.shade(i);for(let r of[-1,1]){i=n.verts.length;let a=sc(r*Math.PI/2,-.05).p,s=[[-.01,.048,da],[.012,.047,da],[.022,.038,da],[.022,.038,ho],[.03,.03,ho],[.033,2e-4,ho]];n.grid(s.length,13,(o,l)=>{let[c,h,d]=s[o],u=l/12*pa;return{p:Fe(a,[r*c,Math.cos(u)*h,Math.sin(u)*h]),n:[r,Math.cos(u),Math.sin(u)],uv:[0,0],bones:ac,ao:o?1:.5,...d}}),n.shade(i)}return n}function Yx(n){let e=bt(),t=7;return e.grid(t,21,(i,r)=>{let a=i/(t-1)*pa,s=r/20*pa,o=[Math.sin(s),0,Math.cos(s)];return{p:Fe([0,1.13+Math.sin(a)*.021,-.006],o,.1+Math.cos(a)*.021),n:[o[0]*Math.cos(a),Math.sin(a),o[2]*Math.cos(a)],uv:[0,0],bones:[[Ye.neck,.5],[Ye.chest,.5]],ao:Math.sin(a)>.8?.6:1,...da}}),e.shade(0)}function oc(n,e,t,i,{soft:r=3.4,rows:a=8,cols:s=15,bones:o,fine:l=!1}={}){let c=n.verts.length;return n.grid(a,s,(h,d)=>{let u=Ae(-Math.PI/2,Math.PI/2,h/(a-1)),p=d/(s-1)*pa,f=[Math.cos(p)*Math.cos(u),Math.sin(u),Math.sin(p)*Math.cos(u)],v=(Math.abs(f[0])**r+Math.abs(f[1])**r+Math.abs(f[2])**r)**(-1/r),m=e.map((y,x)=>y+f[x]*v*t[x]);return{p:m,n:f,uv:[0,0],bones:o||_n([0,m[1],m[2]],"medium"),ao:Ae(.72,1,Ue(-1,.2,f[1])),...i}},{fine:l}),n.shade(c)}function Zx(n){let e=bt(),t=cn(n,!1),i=-t.reach([0,.93,0],[0,0,-1],.3)-.03,r=t.reach([0,.92,0],[0,0,1],.3)+.036,a=[[Ye.chest,.75],[Ye.spine,.25]];return oc(e,[0,.915,i-.045],[.125,.15,.062],ho,{bones:a}),oc(e,[0,.99,i-.098],[.075,.022,.02],da,{bones:a,rows:6,cols:11}),oc(e,[0,.92,r],[.058,.036,.016],da,{bones:a,rows:6,cols:13}),[[-.03,We.extra],[0,We.gold],[.03,We.member]].forEach(([s,o])=>oc(e,[s,.926,r+.016],[.009,.009,.006],uo(ze.plastic,o),{soft:2,rows:5,cols:8,bones:a,fine:!0})),e}function Kx(n){let e=Yl(n);for(let t of e.verts)Object.assign(t,uo(ze.rubber,We.white));return e}var Vf=n=>[qx(),...[nc("suit",n),ic("suit",n),Yx(n),Zx(n),Kx(n)].map(yn),yn(rc("suit",n))];var Jx=`
attribute vec4 aSurf;
flat varying int vKind; flat varying int vTint; varying vec2 vDraw; varying vec2 vHold; varying vec3 vRest;
`,$x=`
vKind = int( aSurf.x + .5 ); vTint = int( aSurf.y + .5 ); vHold = aSurf.zw / 255.; vDraw = uv; vRest = position;
`,Qx=`
flat varying int vKind; flat varying int vTint; varying vec2 vDraw; varying vec2 vHold; varying vec3 vRest;
uniform vec3 uTints[ ${Gl} ]; uniform vec4 uMood; uniform vec4 uEyes; uniform vec4 uBrow; uniform vec4 uMouth;
uniform vec4 uMarks;
float pRough; float pMetal; float pGloss; float pSkin; float pBump;
#define INK( d ) smoothstep( aa, - aa, d )
float hash12( vec2 p ) { vec3 q = fract( vec3( p.xyx ) * .1031 ); q += dot( q, q.yzx + 33.33 );
return fract( ( q.x + q.y ) * q.z ); }
float stroke( vec2 p, vec2 a, vec2 b ) { p -= a; b -= a;
return length( p - b * clamp( dot( p, b ) / dot( b, b ), 0., 1. ) ); }
// which way a drawing coordinate runs over the surface, in view space
vec3 across( float u, vec3 n ) {
  vec3 sx = dFdx( - vViewPosition ), sy = dFdy( - vViewPosition ), r1 = cross( sy, n ), r2 = cross( n, sx );
  float det = dot( sx, r1 ); return sign( det ) * ( dFdx( u ) * r1 + dFdy( u ) * r2 ) / max( abs( det ), 1e-9 );
}
// The face, in centimetres around the middle of the head.
vec3 drawFace( vec3 skin, out float wet, out vec3 glow ) {
  vec2 f = ( vRest.xy - vec2( 0., ${Nr.y.toFixed(4)} ) ) * 100., p = vec2( abs( f.x ), f.y ), q;
  float side = f.x < 0. ? - 1. : 1., aa = .5 * length( vec2( fwidth( f.x ), fwidth( f.y ) ) ) + .012;
  vec3 c = skin, warm = skin * vec3( 1.05, .66, .6 ), ink = vec3( .07, .04, .038 );
  q = ( p - vec2( 10.6, - 6.4 ) ) / vec2( 3.6, 2.5 ); c = mix( c, warm, exp( - dot( q, q ) ) * ( .4 + .5 * uMarks.z ) );
  q = ( p - vec2( 0., - 4.7 ) ) / vec2( 2.6, 2.2 ); c = mix( c, warm, exp( - dot( q, q ) ) * .32 );
  // stubble
  float edge = - 6.6 + 7. * smoothstep( 7., 14., p.x ); q = vec2( f.x / 3.7, ( f.y + 9.9 ) / 1.5 );
  c = mix( c, mix( skin * .5, uTints[ 2 ] * .7, .35 ), smoothstep( edge + .9, edge - .9, f.y ) * ( 1. - .85 * exp( -
  pow( dot( q, q ), 2. ) ) ) * smoothstep( .036, .09, vRest.z ) * uMarks.w * .55 );
  if ( uMarks.x > 0. ) {
    vec2 g = f / 1.3, id = floor( g ), o = vec2( hash12( id ), hash12( id + 5.3 ) ) - .5;
    q = ( p - vec2( 7.6, - 5.7 ) ) / vec2( 5.4, 2.3 );
    c = mix( c, skin * vec3( .74, .52, .42 ), INK( ( length( fract( g ) - .5 - o * .5 ) - .16 - .06 * o.x ) * 1.3 ) *
    step( .4, hash12( id + 2.1 ) ) * smoothstep( 1.1, .7, length( q ) ) * uMarks.x );
  }
  c = mix( c, skin * .3, INK( length( f - vec2( 5.6, - 11.4 ) ) - .38 ) * uMarks.y );

  // eyes: white, iris, pupil and two glints, under a lid that comes down
  vec2 size = uEyes.xy, e = p - vec2( 6.9, - 1. ); e.y -= e.x * uEyes.z;
  float shut = uMood.x, rim = ( length( e / size ) - 1. ) * min( size.x, size.y ), lid = mix( size.y * 1.2, - size.y *
  .42, shut ) - size.y * .26 * e.x * e.x / ( size.x * size.x ) * ( 1. - 1.9 * shut );
  vec2 g = vec2( f.x - side * 6.9, f.y + 1. ) - uMood.yz * vec2( .85, 1. );
  float i = length( g ) / ( size.x * .86 ), soft = aa / size.x;
  vec3 white = vec3( .95, .94, .92 ) * ( 1. - .3 * smoothstep( .1, 1., e.y / size.y ) );
  vec3 iris = uTints[ 1 ] * mix( 1.9, .7, smoothstep( - 2., 1.8, g.y ) ) * ( 1. - .6 * smoothstep( .74, .98, i ) );
  vec3 eye = mix( white, iris, smoothstep( 1. + soft, 1. - soft, i ) );
  eye = mix( eye, vec3( .016, .012, .014 ), smoothstep( .56 + soft, .56 - soft, i ) );
  float glint = max( INK( length( g - vec2( - .85, 1.2 ) ) - .74 ), .75 * INK( length( g - vec2( .9, - 1.05 ) ) -
  .36 ) ), seen = INK( rim ) * INK( e.y - lid );
  c = mix( c, skin * vec3( .93, .84, .82 ), INK( rim ) ); c = mix( c, mix( eye, vec3( 1. ), glint ), seen ); wet = seen;
  glow = vec3( .55 * glint * seen ) + white * .1 * seen * smoothstep( 1. - soft, 1. + soft, i );
  // the line of the lashes, thicker outwards; it follows the lid down
  float thick = mix( .2, .5, smoothstep( - size.x, size.x, e.x ) );
  float line = max( INK( abs( rim - .06 ) - thick ) * smoothstep( - 1.4, .9, e.y ) * INK( e.y - lid - .5 ),
  INK( max( abs( e.y - lid ) - thick * .8, rim - .35 ) ) * smoothstep( .04, .16, shut ) );
  if ( uEyes.w > 0. ) for ( int k = 0; k < 3; k ++ ) { float a = .2 + .4 * float( k );
  vec2 root = vec2( cos( a ), sin( a ) ) * size;
  line = max( line, INK( stroke( e, root, root + vec2( 1.5 - .3 * float( k ), .55 + .4 * float( k ) ) ) - .2 ) * ( 1. -
  shut ) ); }
  c = mix( c, ink, line );
  // brows
  vec2 b = p - vec2( 7.2, 6.1 + uBrow.z );
  float bx = clamp( b.x, - 3.3, 3.3 ), arch = uBrow.y * ( 1. - bx * bx / 10.9 ) + bx * uBrow.w;
  c = mix( c, uTints[ 2 ] * .82, INK( length( vec2( b.x - bx, b.y - arch ) ) - uBrow.x * mix( 1., .62, smoothstep( - 1.,
  3.3, bx ) ) ) );
  // mouth
  float w = uMouth.x, mx = f.x - uMouth.z * .9, u = clamp( mx / w, - 1., 1. ), bow = 1. - u * u, lip = - 10.1 +
  uMouth.y * u * u + uMouth.z * u * .8, gape = max( uMood.w, uMouth.w * .66 ) * 3. * sqrt( bow );
  vec3 inner = mix( vec3( .3, .045, .06 ), vec3( .85, .32, .33 ), INK( length( vec2( mx * .6, f.y - lip + gape +
  .5 ) ) - 1.5 ) );
  inner = mix( inner, vec3( .96, .95, .92 ), INK( lip - f.y - .25 - mix( .55, 1.15, uMouth.w ) * bow ) );
  c = mix( c, inner, INK( max( max( f.y - lip, lip - gape - f.y ), abs( mx ) - w ) ) * step( .15, gape ) );
  c = mix( c, skin * vec3( .4, .17, .15 ), INK( length( vec2( mx - u * w, f.y - lip ) ) - .34 * ( .55 + .45 * bow ) ) );
  return c;
}
`,e2=`
pRough = .62; pMetal = 0.; pGloss = 0.; pBump = 0.; pSkin = 0.;
vec3 paint = uTints[ vTint ]; float reach = vHold.x, extra = vHold.y;
if ( vKind == ${ze.skin} ) { paint = mix( paint, paint * vec3( 1.04, .7, .64 ), extra * .6 ); pSkin = 1.;
} else if ( vKind == ${ze.face} ) {
  float wet; vec3 glow; paint = drawFace( paint, wet, glow ); pRough = mix( pRough, .14, wet ); pGloss = wet * .5;
  pSkin = 1. - wet; totalEmissiveRadiance += glow;
} else if ( vKind == ${ze.hair} ) {
  // vDraw.x counts the locks, vDraw.y runs from root to tip; extra smooths them out
  float a = vDraw.x * 3.14159, near = smoothstep( .8, .2, fwidth( vDraw.x ) ) * ( 1. - extra ), s = sin( a ), lock =
  abs( s );
  paint *= mix( .97, mix( .7, 1.08, smoothstep( 0., .75, lock ) ) * ( 1. + .05 * sin( a * 6. ) ), near ) * mix( .9,
  1.08, vDraw.y );
  pBump = cos( a ) * sign( s ) * .0085 * near; pRough = .5; pGloss = .09;
  if ( extra > .5 ) { vec3 q = vRest * 190.; float close = smoothstep( 1.6, .4, length( fwidth( q ) ) );
  paint *= 1. + .2 * sin( q.x + 1.3 * sin( q.y * .7 ) ) * sin( q.y + 1.3 * sin( q.z * .7 ) ) * sin( q.z + 1.3 *
  sin( q.x * .7 ) ) * close; pRough = .85; pGloss = .01; }
} else if ( vKind == ${ze.metal} ) { pMetal = .85; pRough = .3; pGloss = .7;
} else if ( vKind == ${ze.plastic} ) { pRough = .36; pGloss = .4;
} else if ( vKind == ${ze.glass} ) { pRough = .08; pGloss = 1.;
} else if ( vKind == ${ze.leather} ) { pRough = .48; pGloss = .16; paint *= 1. - .14 * extra;
} else if ( vKind == ${ze.rubber} ) { pRough = .7;
} else {
  // cloth: uv in centimetres; extra is how deep the folds are, 1 is ribbing
  float rib = step( .97, extra ); pRough = .9; paint *= 1. - .16 * extra * ( 1. - rib );
  if ( vKind == ${ze.knit} ) { float a = vDraw.x * 2.2, s = sin( a ), near = smoothstep( .9, .25,
  fwidth( vDraw.x ) ) * rib; paint *= mix( 1., mix( .78, 1.05, smoothstep( 0., .7, abs( s ) ) ), near );
  pBump = cos( a ) * sign( s ) * .005 * near; }
  if ( vKind == ${ze.denim} ) paint = mix( paint, paint * 1.3 + .02, .3 * smoothstep( .5, .1, extra ) );
}
diffuseColor.rgb = paint;
`,t2=`
normal = normalize( normal - across( vDraw.x, normal ) * pBump );
`,n2=`
{
  vec3 shade = pSkin > 0. ? pow( vec3( reach ), vec3( .7, 1.05, 1.15 ) ) : vec3( reach );
  reflectedLight.indirectDiffuse *= shade; reflectedLight.directDiffuse *= mix( vec3( 1. ), shade, .5 );
  reflectedLight.directSpecular *= reach * reach; reflectedLight.indirectSpecular *= reach;
#if NUM_HEMI_LIGHTS > 0
  vec3 mirror = reflect( - geometryViewDir, normal );
  float turned = 1. - saturate( dot( normal, geometryViewDir ) ), glance = pow( turned, 5. );
  vec3 sky = getHemisphereLightIrradiance( hemisphereLights[ 0 ], mirror ) * RECIPROCAL_PI;
  reflectedLight.indirectDiffuse += diffuseColor.rgb * sky * pow( turned, 3. ) * .55 * reach;
  reflectedLight.indirectSpecular += sky * ( pGloss * ( .06 + .94 * glance ) + .04 * glance * ( 1. - pRough ) + pMetal *
  .55 ) * mix( vec3( 1. ), diffuseColor.rgb, pMetal ) * reach;
#endif
}
`;function i2(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+Jx).replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
`+$x),n.fragmentShader=n.fragmentShader.replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
`+Qx).replace("#include <color_fragment>",`#include <color_fragment>
`+e2).replace("#include <roughnessmap_fragment>","float roughnessFactor = pRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = pMetal;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+t2).replace("#include <aomap_fragment>",`#include <aomap_fragment>
`+n2)}function Wf({tints:n,mood:e,eyes:t,brow:i,mouth:r,marks:a}){let s=new _i({roughness:1,metalness:0,side:ir}),o={uTints:{value:n},uMood:{value:e},uEyes:{value:t},uBrow:{value:i},uMouth:{value:r},uMarks:{value:a}};return s.onBeforeCompile=l=>{Object.assign(l.uniforms,o),i2(l)},s.customProgramCacheKey=()=>"bf-person",s.userData.look=o,s}var lc="mine white cream grey charcoal black navy denim blue sky teal green olive mustard orange red burgundy pink lilac brown tan",si={skin:"porcelain ivory sand honey almond caramel chestnut cocoa espresso ebony",build:"slim medium athletic curvy broad",height:"small shorter average taller tall",face:"oval round square long heart",nose:"button round long wide",eyes:"round tall almond sleepy lashes",eyeColor:"brown dark hazel amber green blue grey",brows:"natural thin thick arched flat",mouth:"smile grin calm smirk",marks:"none freckles mole blush",hair:"bald buzz short side quiff curly afro bob shoulder long wavy ponytail bun braids locs headscarf",hairColor:"black espresso brown chestnut auburn copper ginger sand blond platinum silver white blue pink",beard:"none stubble moustache goatee short full",glasses:"none round square aviator sun",hat:"none cap beanie bucket bandana",top:"tshirt polo shirt sweater turtleneck hoodie blazer jacket dress",topColor:lc,bottoms:"jeans chinos joggers shorts skirt longskirt",bottomsColor:lc,shoes:"sneakers hightops boots loafers sandals",shoesColor:lc,accessory:"none headphones earrings scarf lanyard backpack",accent:lc},cc=Object.fromEntries(Object.entries(si).map(([n,e])=>[n,e.split(" ")])),r2=Object.keys(cc);var a2="#fbcdb0 #f5bc97 #e9a97f #db9668 #c68052 #ab6a41 #8f5535 #75452c #5f3826 #4b2d21".split(" "),s2="#6b4226 #382417 #8f6a2c #c98a2e #4f9a58 #3f8fd0 #8298a8".split(" "),o2="#1f1a1a #3a251b #593823 #7a4828 #8c3a20 #bf5524 #e08236 #ab8455 #e3b559 #f0d9a4 #b4b8bf #eeece6 #3f78d6 #ee6fa3".split(" "),ls="#3e9c9c #f3f0ea #ecdcb8 #a3a6aa #4a4d54 #232327 #24345c #44689c #2f6fd0 #86c1ea #22918c #3d9152 #7d7d3e #e3aa2f #ec7430 #d63d34 #7d2438 #ef8fae #a68cd8 #6d4930 #c39a66".split(" "),Xf={skin:a2,eyeColor:s2,hairColor:o2,topColor:ls,bottomsColor:ls,shoesColor:ls,accent:ls};function fa(n,e,t){return Xf[n]?e==="mine"?t||ls[0]:Xf[n][Math.max(0,cc[n].indexOf(e))]:null}var l2={white:"#e9e6df",black:"#17181b",steel:"#b4b8bd",tan:"#8a5f3c",sole:"#d9d6cd",gold:"#c9a24a"};function Q0(n,e){let t={skin:fa("skin",n.skin),iris:fa("eyeColor",n.eyeColor),hair:fa("hairColor",n.hairColor),top:fa("topColor",n.topColor,e),bottoms:fa("bottomsColor",n.bottomsColor,e),shoes:fa("shoesColor",n.shoesColor,e),extra:fa("accent",n.accent,e),member:e||ls[0],...l2},i=new Array(Gl).fill("#888888");for(let r in We)i[We[r]]=t[r];return i}var c2={round:[3.1,3.9,0,0],tall:[2.75,4.2,0,0],almond:[3.35,3.15,.13,0],sleepy:[3.1,3.7,-.05,0],lashes:[3.1,3.85,.06,1]},h2={natural:[.62,.9,0,0],thin:[.36,1.1,.3,0],thick:[.95,.7,-.1,0],arched:[.55,1.75,.3,0],flat:[.68,.08,-.35,.05]},u2={smile:[4.3,1.8,0,0],grin:[4.6,1.9,0,1],calm:[3,.5,0,0],smirk:[3.6,.8,.85,0]},d2={none:[0,0,0],freckles:[1,0,.1],mole:[0,1,0],blush:[0,0,.9]},p2={none:0,stubble:1,moustache:0,goatee:.2,short:.3,full:.2},jf=n=>({eyes:c2[n.eyes],brow:h2[n.brows],mouth:u2[n.mouth],marks:[...d2[n.marks],p2[n.beard]],lid:n.eyes==="sleepy"?.3:0}),hc={small:.965,shorter:.983,average:1,taller:1.017,tall:1.035},mb={...Object.fromEntries(r2.map(n=>[n,cc[n][0]])),suit:!0,build:"medium",height:"average",accent:"sky"};function f2(n,e){let t=c=>{let h=c.split(" ");return h[Math.floor(n()*h.length)%h.length]},i=t(si.skin),r=cc.skin.indexOf(i),a=n()<.12,s={skin:i,build:t("slim medium medium athletic curvy broad"),height:t(si.height),face:t(si.face),nose:t(si.nose),eyes:t(si.eyes),eyeColor:t(r>5?"brown dark dark hazel":r>3?"brown dark hazel amber green":si.eyeColor),brows:t("natural natural thick flat thin arched"),mouth:t("smile smile grin calm smirk"),marks:t("none none none freckles blush mole"),hair:t(r>5?"buzz short curly afro braids locs bun ponytail long":"short side quiff curly bob shoulder long wavy ponytail bun buzz"),hairColor:t(a?"silver white":r>4?"black black espresso brown":"black espresso brown chestnut auburn copper sand blond"),beard:e?"none":t("none none none stubble moustache goatee short full"),glasses:t("none none none none round square"),hat:"none",top:t("tshirt shirt sweater hoodie polo"),topColor:"mine",bottoms:t("jeans jeans chinos"),bottomsColor:t("denim navy charcoal black tan"),shoes:t("sneakers sneakers boots loafers"),shoesColor:t("white white black brown"),accessory:"none",accent:t("red mustard teal navy cream")};if((s.shoes==="loafers"||s.shoes==="boots")&&(s.shoesColor=t("brown black tan")),e)return s;let o=t(si.hair),l=o==="headscarf";return{...s,hair:o,beard:l?"none":s.beard,hairColor:n()<.12?t("blue pink platinum"):s.hairColor,hat:l?"none":t("none none none none cap beanie bucket bandana"),glasses:t("none none none round square aviator sun"),top:t(si.top),topColor:n()<.4?"mine":t(si.topColor),bottoms:t("jeans chinos joggers shorts skirt longskirt"),bottomsColor:t("denim navy charcoal black tan cream olive grey burgundy"),shoes:t(si.shoes),shoesColor:t("white black brown tan navy red cream"),accessory:t("none none headphones earrings scarf lanyard backpack"),accent:t(si.accent)}}function eu(n){let e=2166136261;for(let t of String(n))e=Math.imul(e^t.charCodeAt(0),16777619);return f2(()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},!0)}var dr=Math.PI,hr=dr*2,en=(n,e=0,t=1)=>n<e?e:n>t?t:n,qf=(n,e,t)=>n+(e-n)*t,Mn=n=>{let e=en(n);return e*e*(3-2*e)},po=n=>Math.sin(en(n)*dr),tu=(n,e,t)=>Mn(n<e?n/e:n>1-t?(1-n)/t:1),$f=["x","y","z","pitch","yaw","roll","bow","twist","lean","nod","turn","tilt"],dc=["swing","out","spin","bend","roll","tip","flex","curl","long"],pc=["swing","out","spin","bend","foot"],au=n=>Object.fromEntries(n.map((e,t)=>[e,t])),Ge=au($f),rt=au(dc),gt=au(pc),Wt=$f.length,li=Wt+dc.length,Qt=li+dc.length,Fr=Qt+pc.length,cs=Fr+pc.length;function su({arms:n={},legs:e={},...t}){let i=new Float32Array(cs);for(let r in t)i[Ge[r]]=t[r];for(let r in n)i[Wt+rt[r]]=i[li+rt[r]]=n[r];for(let r in e)i[Qt+gt[r]]=i[Fr+gt[r]]=e[r];return i}function fo(n,e,t,i=0,r=cs){if(t>0)for(let a=i;a<r;a++)n[a]+=(e[a]-n[a])*t}var hn=n=>su({arms:n}),nu=su({arms:{swing:.03,out:.17,spin:.15,bend:.26,roll:.25,curl:.3},legs:{out:.02,spin:.12}}),m2=hn({swing:.2,out:2.75,bend:.1,roll:-1.2,curl:.05,long:.3}),g2=hn({swing:.35,out:1.8,spin:-1.35,bend:1.4,roll:-.35,curl:.05,long:.16}),v2=hn({swing:.28,out:.16,spin:.35,bend:1.45,curl:1.15}),x2=hn({swing:1.22,out:.32,spin:.62,bend:2,roll:.1,curl:1.15}),y2=hn({swing:.4,out:.3,spin:0,bend:1.12,roll:-.42,tip:-.18,curl:1.35}),_2=hn({swing:1.35,out:.1,bend:.25,curl:1.35,long:.12}),b2=hn({swing:1.5,out:-.06,bend:.06,curl:1.25}),M2=hn({swing:1,out:.12,spin:.1,bend:.75,curl:1.5}),w2=hn({swing:.2,out:2.5,bend:.3,roll:-.8,curl:.1,long:.22}),S2=hn({swing:.9,out:.45,spin:.5,bend:1.9,roll:.3,curl:1.3}),E2=hn({swing:.95,out:.08,spin:.3,bend:1.1,curl:.1}),T2=hn({swing:.95,out:-.12,spin:.92,bend:1.05,roll:-.25,curl:.1}),A2=hn({swing:.55,out:.12,spin:1.05,bend:2,roll:.55,curl:.35}),R2=hn({swing:.3,out:.32,spin:1,bend:1.5,roll:.5,curl:.4}),C2=hn({swing:1.85,out:.22,spin:.1,bend:.5,roll:-.7,flex:-.45,curl:.05}),P2=hn({swing:-.35,out:.4,spin:.2,bend:.55,roll:.6,curl:.2}),ou={cheer:1500,dance:2600,clap:1500,thumb:1200,sway:2e3,look:1600,laugh:1300},lu=1700,cu=520,fc=160,L2=.5,mo={swing:0,bend:0};function go(n,e,t,i,r){let a=en(Math.hypot(n,e),Math.abs(t-i)+.001,t+i-.001),s=Math.atan2(e,n),o=Math.acos(en((t*t+a*a-i*i)/(2*t*a),-1,1)),l=dr-Math.acos(en((t*t+i*i-a*a)/(2*t*i),-1,1));return mo.swing=s+(r?-o:o),mo.bend=l,mo}var Yf={chair:.41,lounge:.37},I2=.074,Zf={y:.712,z:.6},D2={desk:{z:.12,pitch:.12,bow:.2,nod:-.2,feet:.29,out:.07},chair:{z:0,pitch:0,bow:.03,nod:.06,feet:.29,out:.07,arms:{swing:.36,bend:.98,out:.1,spin:.42,roll:1.05,curl:.35}},lounge:{z:-.05,pitch:0,bow:-.2,nod:.12,feet:.33,out:.13,arms:{swing:.42,bend:.72,out:.12,spin:.55,roll:.95,curl:.35}}};function N2(n,e,t){let{z:i,pitch:r,bow:a,nod:s,feet:o,out:l,arms:c}=D2[t],h=y=>n[Ye[y]],[d,u,p]=["thighR","shinR","footR"].map(h),f=(t==="lounge"?Yf.lounge:Yf.chair)/e+I2,v=f-d[1],m={...go(f-p[1],o,d[1]-u[1],u[1]-p[1],!1)};return su({y:v,z:i,pitch:r,bow:a,nod:s,legs:{swing:m.swing+r,bend:m.bend,out:l,spin:.1,foot:m.bend-m.swing},arms:c||U2(["hips","spine","chest","armR"].map(h),e,v,i,r,a)})}function U2(n,e,t,i,r,a){let o=[r,r+a/2,r+a],l=n[0][1]+t;o.forEach((h,d)=>{let u=n[d+1][1]-n[d][1];i+=u*Math.sin(h),l+=u*Math.cos(h)});let c=go(l-Zf.y/e,Zf.z/e-i,zi*(1+.12),as*(1+.12),!0);return{swing:c.swing+r+a,bend:c.bend,long:.12,out:.12,spin:.14,roll:1.35,flex:en(c.swing+c.bend-dr/2+.12,-.4,.7),curl:.3}}var uc=4*Math.ceil(Math.sqrt(na)),Qf=n=>Object.fromEntries(["collar","arm","elbow","fore","hand","fingers","groin","thigh","knee","shin","foot","front","back","frontHem","backHem"].map(e=>[e,Ye[e+n]])),iu=Qf("R"),ru=Qf("L"),Kf=.15,k2=1.36,ur={high:.078,toe:.14,heel:.065},O2=.77,oi={z:0,y:0},Jf=n=>n<1.81?1.62*Math.sqrt(n/1.81):n/(.9+.12*n);function em(n,e,t=0){let i=new Ka(new Float32Array(uc*uc*4),uc,uc,$n,Qn),r=i.image.data,a=new Float32Array(cs),s=new Float32Array(cs),o=new Float32Array(cs),l=new Float32Array(na*3),c=new Float32Array(na*3),h=new Float32Array(na*9),d=new Float32Array(na*3),u=new Float32Array(na).fill(1),p=new Float32Array(9),f=new je,v={},m={},y=1,x=!0,g=0,b={walk:0,climb:0,spot:0,mug:0,saber:0,pistol:0,hand:0,turn:0,talk:0},_=Math.random(),M=(N,w,Y)=>{let H=w-b[N];return b[N]=Math.abs(H)<.002?w:b[N]+H*Y},S={lids:0,x:0,y:0,mouth:0},A=_*50,L=A+1+_*4,C=A+2+_*5,O=0,T=!1;function k(N,w,Y=0){let H=F0(N);y=w,x=!0,t=Y;let[F,re,ue]=["thighR","shinR","footR"].map(le=>H[Ye[le]]),xe=Math.atan2(re[2]-F[2],F[1]-re[1]);Object.assign(m,{thigh:Math.hypot(F[1]-re[1],re[2]-F[2]),shin:Math.hypot(re[1]-ue[1],ue[2]-re[2]),lean:xe,fold:Math.atan2(ue[2]-re[2],re[1]-ue[1])-xe,hip:F[1]}),l.set(H.flat()),c.set(F0(N,!0).flat());for(let le of["desk","chair","lounge"])v[le]=N2(H,w,le)}function D(N,w,Y,H,F){let re=Math.cos(Y),ue=Math.sin(Y),xe=Math.cos(H),le=Math.sin(H),Ie=Math.cos(F),Me=Math.sin(F),Ce=N*9,Ne=w*9,Ze=h;if(p[0]=Ie*xe,p[1]=-Me,p[2]=Ie*le,p[3]=re*Me*xe+ue*le,p[4]=re*Ie,p[5]=re*Me*le-ue*xe,p[6]=ue*Me*xe-re*le,p[7]=ue*Ie,p[8]=ue*Me*le+re*xe,w<0){Ze.set(p,Ce);return}let De=N*3,j=w*3,se=l[De]-l[j],Ee=(l[De+1]-l[j+1])*u[w],be=l[De+2]-l[j+2];for(let we=0;we<3;we++){let Pe=Ze[Ne+we*3],ke=Ze[Ne+we*3+1],nt=Ze[Ne+we*3+2];Ze[Ce+we*3]=Pe*p[0]+ke*p[3]+nt*p[6],Ze[Ce+we*3+1]=Pe*p[1]+ke*p[4]+nt*p[7],Ze[Ce+we*3+2]=Pe*p[2]+ke*p[5]+nt*p[8],d[De+we]=d[j+we]+Pe*se+ke*Ee+nt*be}}let q=Math.cos(ia),he=Math.sin(ia);function Q(N,w){let Y=N*9,H=N*16,F=N*3,re=w?q:1,ue=he*w,xe=u[N];for(let le=0;le<3;le++){let Ie=h[Y+le*3],Me=h[Y+le*3+1]*xe,Ce=Ie*re-Me*ue,Ne=Ie*ue+Me*re,Ze=h[Y+le*3+2];r[H+le]=Ce,r[H+4+le]=Ne,r[H+8+le]=Ze,r[H+12+le]=d[F+le]-Ce*c[F]-Ne*c[F+1]-Ze*c[F+2]}r[H+15]=1}function ee(N,w,Y,H){let F=a,re=(en(F[Y+rt.out]-.7,0,2.2)+en(F[Y]-1.1,0,2)*.5)*.3,ue=-w*F[Y+rt.roll];u[N.arm]=u[N.elbow]=u[N.fore]=1+F[Y+rt.long],D(N.collar,Ye.chest,0,0,w*re),D(N.arm,N.collar,-F[Y],-w*F[Y+rt.spin],w*(F[Y+rt.out]-re)),D(N.elbow,N.arm,-F[Y+rt.bend]*.5,ue*.12,0),D(N.fore,N.arm,-F[Y+rt.bend],ue*.5,0),D(N.hand,N.fore,-F[Y+rt.tip],ue*.5,-w*F[Y+rt.flex]),D(N.fingers,N.hand,0,0,-w*F[Y+rt.curl]),Q(N.collar,0),Q(N.arm,w),Q(N.elbow,w),Q(N.fore,w),Q(N.hand,w),Q(N.fingers,w),D(N.groin,Ye.hips,-F[H]*.5,w*F[H+gt.spin]*.5,w*F[H+gt.out]*.5),D(N.thigh,Ye.hips,-F[H],w*F[H+gt.spin],w*F[H+gt.out]),D(N.knee,N.thigh,F[H+gt.bend]*.5,0,0),D(N.shin,N.thigh,F[H+gt.bend],0,0),D(N.foot,N.shin,-F[H+gt.foot],0,0),Q(N.groin,0),Q(N.thigh,0),Q(N.knee,0),Q(N.shin,0),Q(N.foot,0)}function te(){let N=a,w=N[Qt],Y=N[Fr],H=(w-Y)/2,F=Math.sqrt(H*H+.01),re=.5+.5*H/F,ue=(F-.1)*.92-.2*Mn(((w+Y)/2-.7)/.7),xe=N[Ge.pitch],le=w-N[Qt+gt.bend]-xe,Ie=Y-N[Fr+gt.bend]-xe,Me=j=>(j+Math.sqrt(j*j+.01))/2-.05,Ce=(w+Y)/2+ue,Ne=(w+Y)/2-ue,Ze=Math.min(.5,Me(qf(Ie,le,re))),De=-1.05*Math.tanh(Me(-qf(le,Ie,re))/1.05);for(let[j,se,Ee]of[[iu,1,Qt],[ru,-1,Fr]]){let be=se*N[Ee+gt.spin],we=se*N[Ee+gt.out];D(j.front,Ye.hips,-Ce,be,we),D(j.back,Ye.hips,-Ne,be,we),D(j.frontHem,j.front,Ce-Ze-xe,0,0),D(j.backHem,j.back,Ne-De-xe,0,0),Q(j.front,0),Q(j.back,0),Q(j.frontHem,0),Q(j.backHem,0)}}function V(){let N=a,w=Ye.hips*3,Y=!x;for(let H=0;Y&&H<cs;H++)Y=Math.abs(N[H]-s[H])<2e-4;return Y?!1:(s.set(N),x=!1,d[w]=l[w]+N[Ge.x],d[w+1]=l[w+1]+N[Ge.y],d[w+2]=l[w+2]+N[Ge.z],D(Ye.hips,-1,N[Ge.pitch],N[Ge.yaw],N[Ge.roll]),D(Ye.spine,Ye.hips,N[Ge.bow]*.5,N[Ge.twist]*.45,N[Ge.lean]*.5),D(Ye.chest,Ye.spine,N[Ge.bow]*.5,N[Ge.twist]*.55,N[Ge.lean]*.5),D(Ye.neck,Ye.chest,N[Ge.nod]*.35,N[Ge.turn]*.35,N[Ge.tilt]*.4),D(Ye.head,Ye.neck,N[Ge.nod]*.65,N[Ge.turn]*.65,N[Ge.tilt]*.6),Q(Ye.hips,0),Q(Ye.spine,0),Q(Ye.chest,0),Q(Ye.neck,0),Q(Ye.head,0),ee(iu,1,Wt,Qt),ee(ru,-1,li,Fr),t&&te(),i.needsUpdate=!0,!0)}function ne(N,w){let Y=Math.cos(w),H=Math.sin(w);w>0?(oi.z=N-ur.toe-ur.heel*(1-Y)-ur.high*H,oi.y=ur.high*Y+ur.heel*H):(oi.z=N-ur.toe*Y-ur.high*H,oi.y=ur.high*Y-ur.toe*H)}function _e(N,w,Y,H,F,re,ue,xe){let le=o,Ie=Math.min(1,re/1.62),Me=.6*ue+.4*xe,Ce=Math.min(.6,O2/re),Ne=re*Ce*(.5-.04*ue),Ze=.28*Ie*(1-ue),De=.9*Ie+.1*ue,j,se=0;if(Y<Ce){let Pe=Y/Ce;j=Pe<.2?Ze*(1-Pe/.2):-De*Mn((Pe-.45)/.55),ne(Ne-re*Y,j)}else{let Pe=(Y-Ce)/(1-Ce),ke=Mn(Pe),nt=Math.min(.7,.4*re*(1-Ce));ne(Ne-re*Ce,-De);let ae=oi.z,Pt=oi.y;ne(Ne,Ze),oi.z=ae+(oi.z-ae)*ke-nt*Pe*(1-Pe)*(1-2*Pe),oi.y=Pt+(oi.y-Pt)*ke+(.045+(.155*ue+.13*xe)*(t>1?.35:1))*Ie*6.75*Pe*(1-Pe)*(1-Pe),j=Ze*Mn(Pe*2-1)-De*(1-Mn(Pe/.7)),se=6.75*Pe*(1-Pe)*(1-Pe)*ue}go(H-oi.y,oi.z,m.thigh,m.shin,!1);let Ee=mo.swing-m.lean,be=mo.bend+m.fold,we=Math.cos(Y*hr);le[N]=Ee+F,le[N+gt.out]=.015,le[N+gt.spin]=.05,le[N+gt.bend]=be,le[N+gt.foot]=(be-Ee+j)*(1-se)-.25*se,le[w]=(.5*Ie+.35*Me)*we-.05+.1*Me,le[w+rt.out]=.2-.06*Me,le[w+rt.spin]=.25,le[w+rt.bend]=.3+.15*Ie+Me+.25*we*Ie,le[w+rt.roll]=.1,le[w+rt.curl]=.45+.75*Me}function P(N,w,Y){let H=o,F=Jf(w),re=Math.min(1,F/1.62),ue=en((F-1.62)/1.5),xe=en((w-4.5)/5),le=.6*ue+.4*xe,Ie=N/hr%1,Me=Math.cos(N),Ce=Math.sin(N),Ne=.03+.07*ue+.05*xe;H.set(nu);let Ze=(.022*re+.018*ue)*Math.cos((Ie-.3-.07*ue)*2*hr);ve.bob=Ze*Y*y,H[Ge.y]=Ze-.062*re*re-.008*ue-.012*xe;let De=m.hip+H[Ge.y];_e(Qt,li,Ie,De,Ne,F,ue,xe),_e(Fr,Wt,(Ie+.5)%1,De,Ne,F,ue,xe),H[Ge.x]=.012*Ce,H[Ge.pitch]=Ne,H[Ge.yaw]=-.13*Me*re,H[Ge.roll]=.045*Ce*re,H[Ge.bow]=.04+.12*le,H[Ge.twist]=.24*Me*re,H[Ge.lean]=-.035*Ce*re,H[Ge.nod]=-.05-.15*le,H[Ge.turn]=-.1*Me*re,H[Ge.tilt]=.02*Ce,fo(a,H,Y)}function I(N,w){let Y=o,H=.74;Y.set(nu);for(let re=0;re<4;re++){let ue=re<2,xe=re%2===0,le=((N+(xe?0:.5)+(ue?0:.3))%1+1)%1,Ie=le<H?1-le/H:Mn((le-H)/(1-H)),Me=le<H?0:po((le-H)/(1-H)),Ce=L2*H*Ie;if(ue){let Ne=xe?Wt:li,Ze=go(-Ce,.23-.07*Me,zi*1.12,as*1.12,!0);Y[Ne]=Ze.swing,Y[Ne+rt.bend]=Ze.bend,Y[Ne+rt.long]=.12,Y[Ne+rt.out]=.2+.12*Me,Y[Ne+rt.spin]=-.1,Y[Ne+rt.roll]=-.5,Y[Ne+rt.flex]=-.2,Y[Ne+rt.curl]=.25+.5*(1-Me)}else{let Ne=xe?Fr:Qt,Ze=go(.63-Ce,.17-.06*Me,m.thigh,m.shin,!1),De=Ze.swing-m.lean,j=Ze.bend+m.fold;Y[Ne]=De,Y[Ne+gt.bend]=j,Y[Ne+gt.out]=.32+.3*Ie,Y[Ne+gt.spin]=.35+.45*Ie,Y[Ne+gt.foot]=j-De-.15}}let F=Math.sin((N+.12)*hr);Y[Ge.pitch]=w,Y[Ge.x]=.03*F,Y[Ge.lean]=-.09*F,Y[Ge.roll]=.05*F,Y[Ge.twist]=.1*F,Y[Ge.nod]=-.42,Y[Ge.turn]=.2*F}let K=(N,w,Y)=>{fo(a,N,w,Wt,li),fo(a,N,Y,li,Qt)},de=(N,w,Y,H=1)=>{a[N+w]+=Y,a[N+w+(N===Wt?dc.length:pc.length)]+=Y*H},Z=N=>{a[Ge.x]+=N,de(Qt,gt.out,-N*1.5,-1)};function me(N,w,Y){let H=a,F=tu(w,.12,.18),re=F*(1-Y),ue=0;if(N==="cheer")ue=Math.abs(Math.sin(w*hr))*.3,K(w2,F,F),de(Wt,rt.out,Math.sin(w*hr*5)*.16*F,-1),de(Qt,gt.swing,ue*1.8*re),de(Qt,gt.bend,ue*3.6*re),de(Qt,gt.foot,-ue*1.8*re),H[Ge.nod]-=.18*F;else if(N==="dance"){let xe=w*dr*8,le=Math.sin(xe/2),Ie=Math.sin(xe),Me=(.5-.5*Math.cos(xe*2))*.32*re;K(S2,F,F),de(Wt,rt.swing,Ie*.6*F,-1),de(Wt,rt.bend,-Ie*.35*F,-1),Z(le*.05*re),H[Ge.roll]-=le*.14*re,H[Ge.lean]+=le*.2*F,H[Ge.yaw]+=le*.28*re,H[Ge.tilt]-=le*.16*F,H[Ge.nod]+=Math.abs(Ie)*.12*F,de(Qt,gt.swing,Me*.5),de(Qt,gt.bend,Me),de(Qt,gt.foot,Me*.5),de(Qt,gt.out,.09*re),H[Ge.y]-=Me*.08}else if(N==="clap"){let xe=.5+.5*Math.sin(w*dr*12);K(E2,F,F),K(T2,F*xe,F*xe),ue=.012*xe,H[Ge.nod]+=.06*xe*F}else if(N==="thumb")K(M2,F,0),H[Wt+rt.bend]-=.25*po((w-.12)/.3)*F,ue=po(w)*.05,H[Ge.tilt]+=.14*F,H[Ge.nod]+=.16*po((w-.3)/.3);else if(N==="sway"){let xe=Math.sin(w*dr*4);K(A2,F,F),Z(xe*.045*re),H[Ge.lean]+=xe*.14*F,H[Ge.tilt]+=xe*.2*F,S.lids=Math.max(S.lids,.85*F)}else if(N==="look"){let xe=Math.sin(w*hr);K(P2,F,F),H[Ge.turn]+=xe*.7*F,H[Ge.twist]+=xe*.3*F,H[Ge.bow]+=.24*F,H[Ge.nod]-=.18*F,S.x=xe*F}else{let xe=Math.sin(w*dr*14);K(R2,F,F),ue=Math.abs(xe)*.016,H[Ge.nod]-=(.28-.05*xe)*F,H[Ge.bow]+=(.04*xe-.08)*F,S.lids=Math.max(S.lids,F),S.mouth=Math.max(S.mouth,(.75+.25*xe)*F)}return ue*F*(1-.75*Y)}function ie(N){let w=a,Y=N.dt,H=1-Math.exp(-Y*11),F=Mn(N.sit);A+=Y,Y>0&&(g+=(N.moved/Y/y-g)*(1-Math.exp(-Y/.18))),b.walk===0&&(ve.phase=1.7);let re=M("walk",N.moved>0?en(g*2):0,H),ue=(1-re)*(1-F),xe=Math.sin(A*1.7);re>0&&(ve.phase=(ve.phase+g/Jf(g)*Y*hr)%(hr*1e3)),ve.bob=S.lids=S.mouth=0,w.set(nu),w[Ge.bow]+=.014*xe,de(Wt,rt.out,.018*xe),w[Ge.nod]-=.01*xe;let le=Math.sin(A*.43)*.016*ue;if(Z(le),w[Ge.lean]-=le*1.4,w[Ge.tilt]+=le*1.2,re>0&&P(ve.phase,g,re),F>0){if(fo(w,v[N.seat],F),w[Ge.bow]+=.012*xe*F,N.typing&&N.seat==="desk"){let we=Mn(Math.sin(A*.9+_*9)*3+1.2)*F,Pe=Math.sin(A*17)*we,ke=Math.sin(A*14.3+1)*we;w[Wt+rt.flex]+=.1*Pe,w[li+rt.flex]+=.1*ke,w[Wt+rt.curl]+=.16*Pe,w[li+rt.curl]+=.16*ke,w[Wt+rt.out]+=.035*Math.sin(A*2.3)*F,w[li+rt.out]+=.035*Math.sin(A*1.9+2)*F}N.away&&(w[Ge.nod]+=.3*F,w[Ge.bow]+=.1*F)}N.away&&(S.lids=1);let Ie=M("climb",N.climb===null?0:1,H*.6),Me=M("spot",N.spot?1:0,H*.5);Ie>0&&(N.climb!==null&&I(N.climb,N.lean),fo(w,o,Ie)),Me>0&&(K(C2,Me,Me),w[Ge.nod]-=.32*Me);let Ce=M("mug",N.mug&&!N.pistol?1:0,H),Ne=M("saber",N.saber?1:0,H),Ze=M("pistol",N.pistol?1:0,H),De=M("hand",N.hand?1:0,H*.8);if(ve.sip=0,Ce>0){let we=(A+_*7)%9;N.idle&&re<.1&&we<1.9&&!N.waveStart&&!N.swingStart&&!N.emote&&(ve.sip=tu(we/1.9,.3,.3)),K(v2,0,Ce*(1-.35*F)),K(x2,0,ve.sip*Ce),w[Ge.nod]-=.16*ve.sip}if(Ne>0&&K(y2,Ne,0),Ze>0){let we=N.shotStart?en((N.ts-N.shotStart)/fc):1,Pe=1-we*we;K(b2,0,Ze),w[li]+=.22*Pe,w[li+rt.bend]+=.3*Pe,w[Ge.bow]-=.05*Pe}De>0&&(K(m2,Mn(De),0),w[Ge.lean]+=.05*De);let j=0;if(ve.guard=0,N.waveStart){let we=en((N.ts-N.waveStart)/lu),Pe=tu(we,.16,.2),ke=Math.sin(we*dr*7)*Pe;K(g2,Pe,0),w[Wt+rt.bend]+=ke*.36,w[Wt+rt.tip]+=ke*.3,w[Ge.tilt]-=.13*Pe,w[Ge.lean]+=.05*Pe}else if(N.swingStart){let we=en((N.ts-N.swingStart)/cu),Pe=N.swingSide%2?1:-1,ke=Mn(we/.15)*(1-Mn((we-.55)/.45)),nt=Pe*(we<.15?-Mn(we/.15):we<.55?2*Mn((we-.15)/.4)-1:1-Mn((we-.55)/.45));K(_2,ke,0),w[Wt+rt.out]+=nt*.95,w[Wt+rt.flex]-=nt*.5,w[Ge.twist]+=nt*.55,w[Ge.bow]+=.14*ke,ve.guard=ke}else N.emote&&(j=me(N.emote,en((N.ts-N.emoteStart)/ou[N.emote]),F));w[Ge.y]+=j/y;let se=en(N.turn,-1.35,1.35),Ee=M("turn",se,H*.55),be=M("talk",N.talk,H);return w[Ge.turn]+=Ee*.62,w[Ge.twist]+=Ee*.3,be>0&&(w[Ge.nod]+=.05*Math.sin(A*5.3)*be,w[Ge.tilt]+=.05*Math.sin(A*3.1)*be,S.mouth=Math.max(S.mouth,be*(.25+.75*Math.abs(Math.sin(A*11)*Math.sin(A*6.7+1))))),N.idle&&A>C&&(C=A+1.4+Math.random()*3.5,O=Math.random()<.45?0:(Math.random()-.5)*2),S.x+=(en((se-Ee)*1.6+Ee*.35+O*.55,-1,1)-S.x)*Math.min(1,Y*18),S.y+=((N.typing?-.3*F:0)-S.y)*Math.min(1,Y*10),A>L+Kf?(L=A+1.8+Math.random()*4.2,T=!1):A>L&&(T=T||N.idle,T?S.lids=Math.max(S.lids,po((A-L)/Kf)):L=A),V()}function $(N,w,Y,H,F){let re=N?iu.hand:ru.hand,ue=re*9,xe=re*3,le=h,Ie=N?-Y:Y;f.set(le[ue],le[ue+1],le[ue+2],0,le[ue+3],le[ue+4],le[ue+5],0,le[ue+6],le[ue+7],le[ue+8],0,0,0,0,1),w.quaternion.setFromRotationMatrix(f),w.position.set(d[xe]+le[ue]*Ie+le[ue+1]*H+le[ue+2]*F,d[xe+1]+le[ue+3]*Ie+le[ue+4]*H+le[ue+5]*F,d[xe+2]+le[ue+6]*Ie+le[ue+7]*H+le[ue+8]*F).multiplyScalar(y)}let ce=()=>(d[Ye.head*3+1]-l[Ye.head*3+1])*y-ve.bob,ve={boneTexture:i,face:S,phase:0,bob:0,sip:0,guard:0,shape:k,step:ie,grip:$,lift:ce,eye:()=>k2*y+ce()+ve.bob/2,joint:(N,w)=>w.fromArray(d,Ye[N]*3).multiplyScalar(y)};return k(n,e,t),ve}var mc={dt:0,ts:0,moved:0,sit:0,seat:"chair",typing:!1,away:!1,turn:0,talk:0,mug:!1,saber:!1,pistol:!1,hand:!1,climb:null,lean:0,spot:!1,waveStart:0,swingStart:0,swingSide:0,shotStart:0,emote:null,emoteStart:0,idle:!0};var hu=new Map,z2=.034,F2=.018;function B2(n,e,t){if(t==="street"&&(n+=" street"),!hu.has(n)){let i=[e()].flat();hu.set(n,t==="street"?[null,Hl(i,F2)]:[Hl(i),Hl(i,z2)])}return hu.get(n)}var tm=n=>{for(let e of[n].flat())for(let t of e.verts)t.tuck=-.45;return n};function H2(n,e){let t=(v,m)=>B2(v,m,e);if(n.suit)return[t(`suit ${n.build}`,()=>Vf(n.build))[e?1:0]];let{build:i,face:r,nose:a,hair:s,beard:o,glasses:l,hat:c,accessory:h,top:d,shoes:u}=n,p=d==="dress"?"dress":n.bottoms,f={sneakers:"socks",hightops:"socks",boots:"boots"}[u]||"";return[t(`head ${r} ${a}`,()=>uf(r,a)),...Mf.has(s)?[]:[t(`ears ${r}`,()=>df(r))],t(`hair ${s} ${r} ${c}`,()=>c==="none"?tm(j0(s,r,c)):j0(s,r,c)),t(`beard ${o} ${r}`,()=>tm(wf(o,r))),t(`neck ${i}`,()=>yn(ff(i))),t(`hands ${i}`,()=>yn(Yl(i))),t(`top ${d} ${i}`,()=>yn(nc(d,i))),t(`arms ${d} ${i}`,()=>yn(Df(d,i))),...d==="dress"?[]:[t(`bottom ${p} ${i}`,()=>yn(ic(p,i)))],t(`legs ${p} ${f} ${i}`,()=>Nf(p,i,f).map(yn)),t(`shoes ${u} ${i}`,()=>yn(rc(u,i))),t(`glasses ${l} ${r}`,()=>Or(Ff(l,r))),t(`hat ${c} ${r}`,()=>Or(Bf(c,r))),t(`worn ${h} ${i} ${r}`,()=>Hf(h,i,r))].map(v=>v[e?1:0]).filter(v=>v.count)}var du=new Map,nm={position:[3],normal:[4,!0],uv:[2],skinIndex:[4],skinWeight:[4,!0],aSurf:[4]},G2=["suit","build","face","nose","hair","beard","glasses","hat","top","bottoms","shoes","accessory"];function gc(n,e){let t=G2.map(r=>n[r]).join(" ")+e,i=du.get(t);if(!i){let r=of(H2(n,e)),a=new st;for(let s in nm)a.setAttribute(s,new Zt(r[s],...nm[s]));a.setIndex(new Zt(r.index,1)),du.set(t,i={key:t,geometry:a,users:0})}return i.users++,i}function uu(n){--n.users===0&&(du.delete(n.key),n.geometry.dispose())}var V2=new Rn(new U(0,.85,0),1.35),im=new An(new U(-.3,0,-.26),new U(.3,1.6,.3)),rm=new Qi,W2=new je,am=new U;function X2(n,e,t,i){if(im.max.y=1.6+e,rm.copy(t.ray).applyMatrix4(W2.copy(n.matrixWorld).invert()),!rm.intersectBox(im,am))return;let r=am.clone().applyMatrix4(n.matrixWorld);i.push({distance:t.ray.origin.distanceTo(r),point:r,object:n})}var j2=.9,q2=new He("#ffffff"),om=(n,e)=>n.set(e).lerp(q2,.55);function Y2(n){let e=new xi({color:om(new He,n),transparent:!0,opacity:.72,depthWrite:!1,depthFunc:rp,fog:!1,toneMapped:!1,stencilWrite:!0,stencilRef:1,stencilFunc:mp,stencilZPass:fp});return e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      mvPosition.z += ${j2}; gl_Position = projectionMatrix * mvPosition;`)},e.customProgramCacheKey=()=>"bf-outline",e}var sm=n=>n.suit?0:n.top==="dress"||n.bottoms==="skirt"?1:n.bottoms==="longskirt"?2:0;function lm(n,{mine:e,light:t=!1,shade:i=!1,outlined:r=!1}={}){let a=gc(n,t),s=i?gc(n,!0):null,o=0,l=()=>new mt,c=em(n.build,hc[n.height],sm(n)),h={tints:Q0(n,e).map(x=>new He(x)),mood:l(),eyes:l(),brow:l(),mouth:l(),marks:l()},d=Wf(h),u=new Cr(a.geometry,d),p={boneTexture:c.boneTexture,bones:[],update(){},dispose(){}},f=s&&new Cr(s.geometry,d),v=r&&new Cr((s||a).geometry,Y2(e));for(let x of[u,f,v].filter(Boolean))x.bindMode="detached",x.skeleton=p,x.boundingSphere=V2;u.castShadow=!f,u.raycast=(x,g)=>X2(u,c.lift(),x,g),f&&(f.castShadow=!0,f.layers.disableAll(),f.raycast=()=>{},u.add(f)),v&&(v.visible=!1,v.raycast=()=>{},u.add(v));function m(x){let g=jf(x);o=g.lid,Q0(x,e).forEach((b,_)=>h.tints[_].set(b));for(let b of["eyes","brow","mouth","marks"])h[b].fromArray(g[b]);u.scale.setScalar(hc[x.height])}m(n);let y={mesh:u,outline:v,material:d,mover:c,set(x,g=e){let b=[a,s];e=g,a=gc(x,t),u.geometry=a.geometry,f&&(s=gc(x,!0),f.geometry=s.geometry),v&&(v.geometry=(s||a).geometry,om(v.material.color,e)),b.forEach(_=>_&&uu(_)),c.shape(x.build,hc[x.height],sm(x)),m(x)},step(x){let g=c.step(x),{lids:b,x:_,y:M,mouth:S}=c.face,A=h.mood,L=Math.max(o,b),C=Math.abs(A.x-L)+Math.abs(A.y-_)+Math.abs(A.z-M)+Math.abs(A.w-S)>.004;return A.set(L,_,M,S),g||C},dispose(){uu(a),s&&uu(s),v&&v.material.dispose(),d.dispose(),c.boneTexture.dispose()}};return y.step(mc),y}var pu=new Map,fr=(n,e)=>(pu.has(n)||pu.set(n,e()),pu.get(n)),pr=(n,e,t=0)=>fr(`paint ${n} ${e}`,()=>new _i({color:n,roughness:e,metalness:t})),vc=(n,e=1)=>fr(`light ${n} ${e}`,()=>new xi({color:n,opacity:e,transparent:e<1,depthWrite:e===1})),ma=(n,e,t,i)=>fr(`tube ${n} ${e} ${t}`,()=>new Jt(n,e,t,i));function ci(n,e,t,i=0,r=0,a=0,s=0){let o=new at(e,t);return o.position.set(i,r,a),o.rotation.x=s,o.castShadow=t.isMeshStandardMaterial===!0,n.add(o),o}var cm=.86,mu=Math.PI/2,Z2=new U(0,.092,.3),K2={saber(n){let e=new Et,t=new Et;ci(e,ma(.019,.019,.2,10),pr("#2b2e33",.55),0,.01),ci(e,ma(.025,.022,.05,10),pr("#b4bac1",.3,.8),0,.125),ci(e,ma(.023,.025,.026,10),pr("#b4bac1",.3,.8),0,-.096);for(let[i,r]of[[.052,vc(n,.22)],[.026,vc(n)],[.012,vc("#ffffff")]])ci(t,ma(i*.8,i,cm,10),r,0,cm/2);return t.position.y=.145,e.add(t),e.userData.blade=t,e},pistol(n){let e=new Et;return ci(e,fr("grip",()=>new Kt(.036,.13,.05)),pr("#3a3f46",.6),0,0,0,-.12),ci(e,fr("body",()=>new Kt(.044,.056,.15)),pr("#3a3f46",.6),0,.085,.045),ci(e,ma(.02,.028,.17,10),pr("#b4bac1",.3,.8),0,.092,.2,mu),ci(e,fr("muzzle",()=>new Dt(.02,10,8)),vc(n),0,.092,.288),e},mug(n){let e=new Et;return ci(e,ma(.043,.036,.09,16),pr("#f5f3ed",.4)),ci(e,ma(.037,.037,.004,16),pr("#3a2416",.3),0,.0445),ci(e,fr("handle",()=>new Ws(.024,.0075,7,14)),pr(n,.45),.046,0,0),e}},J2={saber:[!0,.026,-.056,0],pistol:[!1,.02,-.036,-.012],mug:[!1,.05,-.058,.004]},$2=()=>fr("shadow",()=>{let n=document.createElement("canvas"),e=n.getContext("2d"),t=(n.width=n.height=64,e.createRadialGradient(32,32,4,32,32,32));return t.addColorStop(0,"rgba(0,0,0,.5)"),t.addColorStop(.55,"rgba(0,0,0,.26)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new xi({map:new Ui(n),transparent:!0,depthWrite:!1})}),Q2=50,ey=700,ty=8,ny=new U(1,0,0),xc=!1,hm=0,fu=0,Si=(n,e,t)=>{n[e]!==t&&(n[e]=t,xc=!0)};function um(n,{look:e,color:t,adopt:i=s=>s,now:r=!1,outlined:a=!1}){let s={...mc,idle:!0},o={saber:null,pistol:null,mug:null},l=ci(n,fr("disc",()=>new Fs(.34,24)),$2(),0,.03,0,-Math.PI/2),c=null,h=0,d=0,u=0,p=0,f=0,v=!1,m=1;function y(){let _=performance.now();c=lm(e,{mine:t,shade:!0,outlined:a}),fu+=performance.now()-_,i(c.material),n.add(c.mesh),v&&c.mesh.layers.disable(0),m<1&&b.fade(m)}function x(_,M){let S=o[_];if(!S&&!M)return null;if(!S){S=o[_]=new Et;let A=K2[_](t);A.rotation.x=mu,A.traverse(L=>{L.isMesh&&i(L.material)}),S.add(A),n.add(S)}if(S.visible=M,M){let[A,L,C,O]=J2[_];c.mover.grip(A,S,L,C,O)}return M?S.children[0]:null}function g(_){let{mover:M}=c,S=x("saber",s.saber),A=x("mug",s.mug&&!s.pistol&&!v);x("pistol",s.pistol&&!v),S&&v&&(o.saber.position.x+=.16*(1-M.guard)),S?(f=Math.min(1,f+_*3.5),S.userData.blade.scale.y=Math.max(.001,f),S.rotation.x=mu+1.15*M.guard):f=0,A&&(o.mug.quaternion.setFromAxisAngle(ny,-.6*M.sip),A.rotation.x=0)}r&&y();let b={kick:0,step(_,M,S,A,L){if(!c){if(A!==hm&&(hm=A,fu=0),fu>ty)return 2;y()}_.waveStart&&A-_.waveStart>=lu&&(_.waveStart=0),_.swingStart&&A-_.swingStart>=cu&&(_.swingStart=0),_.shotStart&&A-_.shotStart>=fc&&(_.shotStart=0),_.emote&&A-_.emoteStart>=ou[_.emote]&&(_.emote=null);let C=_.shotStart?Math.max(0,(A-_.shotStart)/fc):1;if(b.kick=1-C*C,xc=M>0||!!(_.waveStart||_.swingStart||_.shotStart||_.emote)||c.mover.sip>0||s.saber&&f<1||Math.abs(s.turn-_.gaze)>.02,Si(s,"sit",_.sitT),Si(s,"seat",_.seat),Si(s,"away",!!_.away),Si(s,"mug",!!_.mugOn),Si(s,"saber",!!_.saberLit),Si(s,"pistol",!!_.pistolOut),Si(s,"hand",!!_.handRaised),Si(s,"waveStart",_.waveStart),Si(s,"swingStart",_.swingStart),Si(s,"shotStart",_.shotStart),Si(s,"emote",_.emote),!n.visible)return u=p=0,0;xc&&(h=A+ey),u+=S,p+=M;let O=A<h,T=Math.floor(A/Q2);if(!O&&T===d)return 0;d=T,s.dt=Math.min(u,.1),s.moved=p,u=p=0,s.ts=A,s.typing=!!_.typing,s.turn=_.gaze,s.talk=_.bubbleT,s.swingSide=_.swingVar,s.emoteStart=_.emoteStart,s.idle=L;let k=c.step(s);return g(s.dt),O?2:k?1:0},wear(_){e=_,h=1/0,c&&c.set(_),h=0,xc=!0,d=-1},hide(_){v=_,c&&c.mesh.layers[_?"disable":"enable"](0),l.visible=!_&&m===1,d=-1,h=Math.max(h,performance.now()+100)},outline(_){c&&c.outline&&(c.outline.visible=_&&!v&&m===1)},fade(_){if(m=_,l.visible=!v&&m===1,!c)return;let{material:M}=c;M.transparent!==m<1&&(M.transparent=m<1,M.needsUpdate=!0),M.opacity=m},lift:()=>c?c.mover.lift():0,eye:()=>c?c.mover.eye():1.36,landings:()=>c?Math.floor(c.mover.phase/Math.PI):0,muzzle(_){return o.pistol?(o.pistol.updateWorldMatrix(!0,!0),o.pistol.children[0].localToWorld(_.copy(Z2))):n.getWorldPosition(_).setY(n.position.y+1)},dispose(){c&&(n.remove(c.mesh),c.dispose(),c=null)}};return b}function dm(n){let e=1,t=0,i=!1,r=[],a=0,s=null,o=!1,l=()=>{r=[],a=0},c=h=>{e=h,l(),n()};return{get scale(){return e},reset(){s=null,o=!1,e===1?l():c(1)},rest(){i=!1},frame(h,d=!0){let u=h-t,p=i&&u>0&&u<700;if(t=h,i=d,o||!p||(r.push(u),a+=u,a<2200||r.length<5))return;let f=r.sort((v,m)=>v-m)[r.length>>1];if(l(),s&&f<s.pace*.9&&(s=null),!(f<=23)){if(s&&s.steps===2){let{from:v}=s;s=null,o=!0,c(v);return}if(e*.8<.5){o=!0;return}s?s.steps++:s={pace:f,from:e,steps:1},c(e*.8)}}}}var Ei=20,Ti=14,iy=3.1,ry=3.7,ay=3.2,hs={x:10.4,z:8.15},Dn={x:1,z:1,w:8,h:6},sy=[{name:"You",cord:"#a879ff",at:[2.2,8.4]},{name:"Ana",cord:"#f0402e",place:"sofas"},{name:"Theo",cord:"#ffc21a",place:"sofas"},{name:"Mia",cord:"#ffffff",place:"table"},{name:"Sam",cord:"#4c8dff",place:"room"},{name:"Lou",cord:"#ff9ccb",place:"room"},{name:"Ines",cord:"#36c77b",place:"room"}],pm=[["Mia","sofas"],["Ines","table"],["Theo","table"],["Mia","garden"],["Ana","garden"],["Ines","room"],["Theo","sofas"],["Mia","table"],["Ana","sofas"]],oy=9e3,mm=[["conf-table-big","table",2.5,3,5,2],...[3,4.5,6].flatMap(n=>[["chair-sea","chair",n,2,1,1,180,"room"],["chair-sea","chair",n,5,1,1,0,"room"]]),["plant-tall","plant",1,1,1,1],["rug-moss","rug",12.5,1.25,4,3.75],["couch","couch",13.5,1,2,1,0,"sofas"],["coffee-table","table",14,2.75,1,1],["armchair","armchair",12.25,2.75,1,1,90,"sofas"],["armchair","armchair",15.75,2.75,1,1,270,"sofas"],["floor-lamp","block",16.5,.75,1,1],["bookshelf","block",10,0,2,1],["plant-tall","plant",18.5,.5,1,1],["project-table","table",1.5,10.875,6,1.25],...[1.75,3.25,4.75,6.25].flatMap((n,e)=>[[e%2?"chair-ember":"chair-sea","chair",n,10,1,1,180,"table"],[e%2?"chair-sea":"chair-ember","chair",n,12,1,1,0,"table"]]),["planter","plant",12.5,8.5,6,.5],["rug-moss","rug",13.75,9.75,4,3],["coffee-table","table",15.25,10.625,1,1],["beanbag","armchair",14,9.5,1,1,40,"garden"],["beanbag","armchair",16.5,9.5,1,1,320,"garden"],["beanbag","armchair",14,11.75,1,1,140,"garden"],["beanbag","armchair",16.5,11.75,1,1,220,"garden"],["plant-tall","plant",18.5,12.5,1,1],["plant-tall","plant",9.5,12.5,1,1]],ly={sofas:"to the sofas",room:"into the meeting room",table:"to the long table",garden:"to the bean bags"},gm=mm.map(([n,e,t,i,r,a,s=0],o)=>({id:`${n}-${o}`,tile:n,type:e,x:t,y:i,w:r,h:a,rot:s})),fm=mm.flatMap(([,n,e,t,i,r,a=0,s])=>{if(!s)return[];let o=e+i/2,l=t+r/2,c=a*Math.PI/180,h=Math.sin(c),d=Math.cos(c);return n==="chair"?[{x:o,z:l,yaw:c+Math.PI,kind:"chair",place:s}]:n==="armchair"?[{x:o+h*.06,z:l+d*.06,yaw:c,kind:"lounge",place:s}]:[-.39,.39].map((u,p)=>({upper:!p,x:o+u*d+.08*h,z:l-u*h+.08*d,yaw:c,kind:"lounge",place:s}))}),yc=n=>n.x>Dn.x&&n.x<Dn.x+Dn.w&&n.z>Dn.z&&n.z<Dn.z+Dn.h,mr=.25,Yn=Ei/mr,_c=Ti/mr,Gi=new Uint8Array(Yn*_c);{let n=(a,s,o,l,c)=>{for(let h=0;h<_c;h++)for(let d=0;d<Yn;d++){let u=(d+.5)*mr,p=(h+.5)*mr;u>a-c&&u<o+c&&p>s-c&&p<l+c&&(Gi[h*Yn+d]=1)}};for(let a of gm)a.type!=="rug"&&n(a.x,a.y,a.x+a.w,a.y+a.h,a.type==="chair"?-.1:.12);n(hs.x-.8,hs.z-.8,hs.x+.8,hs.z+.8,.1);let{x:e,z:t,w:i,h:r}=Dn;for(let a of[[e,t,e+i,t],[e,t,e,t+r],[e+i,t,e+i,t+r],[e,t+r,e+4,t+r],[e+7,t+r,e+i,t+r]])n(...a,.3);n(0,0,Ei,0,.4),n(0,Ti,Ei,Ti,.4),n(0,0,0,Ti,.4),n(Ei,0,Ei,Ti,.4)}var gu=n=>Math.min(_c-1,Math.max(0,Math.floor(n.z/mr)))*Yn+Math.min(Yn-1,Math.max(0,Math.floor(n.x/mr))),vo=n=>({x:(n%Yn+.5)*mr,z:(Math.floor(n/Yn)+.5)*mr});function vu(n){if(!Gi[gu(n)])return gu(n);let e=-1,t=1/0;for(let i=0;i<Gi.length;i++){if(Gi[i])continue;let r=vo(i),a=Math.hypot(r.x-n.x,r.z-n.z)+(yc(r)===yc(n)?0:50);a<t&&(t=a,e=i)}return e}function cy(n,e){let t=Math.ceil(Math.hypot(e.x-n.x,e.z-n.z)/.12);for(let i=0;i<=t;i++)if(Gi[gu({x:n.x+(e.x-n.x)*i/t,z:n.z+(e.z-n.z)*i/t})])return!1;return!0}function hy(n,e){let t=vu(n),i=vu(e),r=vo(i),a=new Float32Array(Gi.length).fill(1/0),s=new Int32Array(Gi.length).fill(-1),o=[[0,t]];for(a[t]=0;o.length;){let h=0;for(let f=1;f<o.length;f++)o[f][0]<o[h][0]&&(h=f);let[,d]=o.splice(h,1)[0];if(d===i)break;let u=d%Yn,p=(d-u)/Yn;for(let f=-1;f<=1;f++)for(let v=-1;v<=1;v++){let m=u+v,y=p+f,x=y*Yn+m;if(!(f||v)||m<0||y<0||m>=Yn||y>=_c||Gi[x]||f&&v&&(Gi[p*Yn+m]||Gi[y*Yn+u]))continue;let g=a[d]+Math.hypot(f,v);if(g>=a[x]-1e-4)continue;a[x]=g,s[x]=d;let b=vo(x);o.push([g+Math.hypot(b.x-r.x,b.z-r.z)/mr,x])}}let l=[];for(let h=i;h>=0;h=s[h])l.unshift(vo(h));let c=[l[0]];for(let h=1;h<l.length-1;h++)cy(c[c.length-1],l[h+1])||c.push(l[h]);return c.push(l[l.length-1]),c}var xu='"National Park", system-ui, sans-serif';function uy(n,e){let t=document.createElement("canvas"),i=t.getContext("2d");t.width=256,t.height=84;let r=new Ui(t);r.colorSpace=yt;let a=new ml(new Us({map:r,depthTest:!1,toneMapped:!1,transparent:!0}));a.renderOrder=6;let s=null;return a.userData.talk=o=>{if(s===o)return;s=o,i.clearRect(0,0,256,84),i.font=`600 40px ${xu}`;let l=i.measureText(n).width+62,c=(256-l)/2;i.fillStyle=o?e:"#000",i.beginPath(),i.roundRect(c,10,l,60,9),i.fill(),o&&(i.strokeStyle="#000",i.lineWidth=3,i.stroke()),i.fillStyle=o?"#000":e,i.beginPath(),i.arc(c+24,40,8,0,7),i.fill(),i.fillStyle=o?"#000":"#fff",i.textBaseline="middle",i.fillText(n,c+42,42),r.needsUpdate=!0},a.userData.talk(!1),a}var dy={vertexShader:"varying vec2 vUv; varying vec3 vN; void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform vec3 color; uniform float along, shift, plugged; varying vec2 vUv; varying vec3 vN;
    void main() {
      if (vUv.x > plugged) discard;
      float braid = smoothstep(.42, .5, abs(fract(vUv.x * along * 1.6 - shift) - .5));
      vec3 c = mix(color, color * .42, braid * .8) * (.62 + .38 * max(0., vN.y * .7 + vN.z * .6));
      gl_FragColor = vec4(c, 1.);
      #include <colorspace_fragment>
    }`};function py(n,e){let t=new Tt({...dy,uniforms:{color:{value:new He(e)},along:{value:1},shift:{value:0},plugged:{value:0}}}),i=new at(new st,t);i.frustumCulled=!1,n.add(i);let r=new Float32Array(6);return{run(a,s){let o=[a.x,a.y,a.z,s.x,s.y,s.z];if(o.every((d,u)=>Math.abs(d-r[u])<.015))return;r.set(o);let l=Math.hypot(s.x-a.x,s.z-a.z),c=Math.max(a.y,s.y)+.5+l*.13,h=new Os(a,new U(a.x+(s.x-a.x)*.2,c,a.z+(s.z-a.z)*.2),new U(a.x+(s.x-a.x)*.8,c,a.z+(s.z-a.z)*.8),s);i.geometry.dispose(),i.geometry=new Xs(h,36,.045,7),t.uniforms.along.value=h.getLength()},material:t,dispose(){n.remove(i),i.geometry.dispose(),t.dispose()}}}var fy=n=>n.length<2?n.join(""):n.slice(0,-1).join(", ")+" and "+n[n.length-1];async function Gb(n,{calm:e=!1,dark:t=!1}={}){await document.fonts?.load(`600 40px ${xu}`).catch(()=>{});let{canvas:i}=n,r=new AbortController,a=(j,se,Ee)=>j.addEventListener(se,Ee,{signal:r.signal});window.__bfSkyHour=t?20.4:10.2;let s=new Ns({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});s.setClearColor(0,0),s.toneMapping=l0,s.toneMappingExposure=t?1.45:1.3;let o=new yi;o.fog=new pl("#b9d3c1",400,900);let l=Gp({W:Ei,H:Ti,isOffice:!0,renderer:s,scene:o}),c=l.lighting,h=rf({stage:c,scene:o,W:Ei,H:Ti,cell:1,objects:gm,door:{z:8.6,half:1.1},zones:[{id:"room",name:"Meeting",audio_isolated:!0,rect:{x:Dn.x,y:Dn.z,w:Dn.w,h:Dn.h},door:{x:Dn.x+4,y:Dn.z+Dn.h,w:3,h:1}}]});h.restyle("city");let d=new at(new Hn(90,90).rotateX(-Math.PI/2),new xi({colorWrite:!1}));d.position.set(Ei/2,-.02,Ti/2),d.renderOrder=-1,o.add(d);let u=new Et,p=[d.geometry,d.material];{let j=document.createElement("canvas"),se=j.getContext("2d");j.width=320,j.height=512,se.fillStyle="#0b0c0c",se.fillRect(0,0,320,512),se.fillStyle="#fff",se.font=`600 74px ${xu}`,se.textAlign="center",se.fillText("soli-sfu",160,84);for(let nt=0;nt<7;nt++)for(let ae=0;ae<5;ae++)se.beginPath(),se.arc(48+ae*56,146+nt*54,15,0,7),se.fillStyle="#b9bdb8",se.fill(),se.beginPath(),se.arc(48+ae*56,146+nt*54,8,0,7),se.fillStyle="#000",se.fill();let Ee=new Ui(j);Ee.colorSpace=yt,Ee.anisotropy=8;let be=new _i({color:"#101211",roughness:.5}),we=new _i({map:Ee,roughness:.55});[be,we].forEach(nt=>c.adopt(nt));let Pe=new Kt(1.4,2.1,.5),ke=new at(Pe,[be,be,be,be,we,be]);ke.position.y=1.05,u.add(ke),u.position.set(hs.x,0,hs.z),u.rotation.y=Math.PI/4,o.add(u),p.push(Ee,be,we,Pe)}let f=j=>new U((j%5-2)*.23,2.08,.05).applyAxisAngle(new U(0,1,0),Math.PI/4).add(u.position),v=new Map,m=sy.map((j,se)=>{let Ee=new Et,be=j.name.toLowerCase();Ee.userData={sitT:0,seat:"chair",typing:!1,away:!1,gaze:0,bubbleT:0,handRaised:!1,saberLit:!1,pistolOut:!1,mugOn:!1,waveStart:0,swingStart:0,swingVar:0,shotStart:0,emote:null,emoteStart:0};let we=um(Ee,{look:{...eu(be+"sfu"),topColor:"mine"},color:j.cord,adopt:c.adopt,now:!0}),Pe=uy(j.name,j.cord);Ee.add(Pe),o.add(Ee);let ke={...j,id:be,session:se+1,group:Ee,body:we,tag:Pe,seat:null,way:null,peers:new Set,talking:0};return j.at?Ee.position.set(j.at[0],0,j.at[1]):(x(ke,g(j.place,ke)),Ee.position.set(ke.seat.x,0,ke.seat.z),Ee.rotation.y=ke.seat.yaw,Ee.userData.sitT=1),ke}),y=m[0];y.group.rotation.y=Math.PI/2;function x(j,se){j.seat&&v.delete(j.seat),j.seat=se,se&&(v.set(se,j),j.group.userData.seat=se.kind)}function g(j,se){let Ee=fm.filter(Pe=>Pe.place===j),be=Ee.filter(Pe=>v.has(Pe)&&v.get(Pe)!==se),we=Pe=>be.length?Math.min(...be.map(ke=>Math.hypot(ke.x-Pe.x,ke.z-Pe.z))):0;return Ee.filter(Pe=>!v.has(Pe)).sort((Pe,ke)=>we(Pe)-we(ke))[0]||null}function b(j,se,Ee=null){x(j,Ee);let be=j.group.position;if(e){be.set(se.x,0,se.z),Ee&&(j.group.rotation.y=Ee.yaw);return}j.way=hy(be,se),Ee&&j.way.push({x:Ee.x,z:Ee.z})}function _(j,se){let Ee=j.seat?.place===se?j.seat:g(se,j);Ee&&Ee!==j.seat&&b(j,Ee,Ee)}let M=(j,se)=>Math.hypot(j.group.position.x-se.group.position.x,j.group.position.z-se.group.position.z);function S(j,se){let Ee=yc(j.group.position),be=yc(se.group.position);return Ee||be?Ee&&be:M(j,se)<(j.peers.has(se)?ry:iy)}let A=[];function L(j,se){A.unshift([j,` /v1/sessions${j==="PATCH"?"/"+se.session:"  "}  { "peers": [${[...se.peers].map(Ee=>`"${Ee.id}"`).join(", ")}], \u2026 }`]),A.length=Math.min(A.length,9)}function C(){n.requests.replaceChildren(...A.flatMap(([Ee,be],we)=>{let Pe=document.createElement("b");return Pe.textContent=Ee,[we?`
`:"",Pe,be]}));let j=m.reduce((Ee,be)=>Ee+be.peers.size,0);n.count.textContent=`${m.length} people send one stream each. soli-sfu sends ${j} back out.`;let se=[...y.peers].map(Ee=>Ee.name);n.say.textContent=se.length?`You are talking with ${fy(se)}.`:"Nobody is within earshot, so nobody receives you."}function O(j){let se=m.map(be=>m.filter(we=>we!==be&&S(be,we))),Ee=!1;m.forEach((be,we)=>{se[we].length===be.peers.size&&se[we].every(Pe=>be.peers.has(Pe))&&j==="PATCH"||(be.peers=new Set(se[we]),L(j,be),Ee=!0)}),Ee&&C()}let T=new Map,k=!1,D=j=>{let se=new Set([j]);for(let Ee of se)Ee.peers.forEach(be=>se.add(be));return[...se]};function q(j){let se=new Set;for(let Ee of m){if(se.has(Ee))continue;let be=D(Ee);if(be.forEach(ae=>se.add(ae)),be.includes(y)&&k){be.forEach(ae=>{ae.talking=ae===y?j+1e3:0});continue}if(be.some(ae=>ae.talking>j))continue;let we=be.reduce((ae,Pt)=>Pt.talking>ae.talking?Pt:ae),Pe=be.filter(ae=>ae!==y&&ae!==we&&!ae.way&&ae.peers.size),ke=be.filter(ae=>ae!==y&&ae.peers.size&&!ae.way),nt=Pe.length?Pe[Math.floor(Math.random()*Pe.length)]:ke[0];nt&&(nt.talking=j+2600+Math.random()*2600)}}let he=j=>new U(j.group.position.x,1.62+j.body.lift(),j.group.position.z);function Q(j,se){let Ee=new Map;for(let be of m)be.talking<=j||!be.peers.size&&be!==y||(Ee.set(`${be.id}>`,[be,null]),be.peers.forEach(we=>Ee.set(`${be.id}>${we.id}`,[be,we])));for(let[be,[we,Pe]]of Ee)T.has(be)||T.set(be,{...py(o,we.cord),from:we,to:Pe,t:0});for(let[be,we]of T){let Pe=Ee.has(be);if(we.t=Pe?Math.min(we.to?1.8:1,we.t+se*3.2):0,!Pe){we.dispose(),T.delete(be);continue}let ke=we.material.uniforms,nt=f(we.from.session%5);we.to?we.run(nt,he(we.to)):we.run(he(we.from),nt),ke.plugged.value=e?1:we.to?Math.max(0,we.t-.8):we.t,e||(ke.shift.value+=se*1.9)}}let ee=(j,se,Ee)=>{let be=Math.atan2(Math.sin(se-j),Math.cos(se-j));return j+Math.max(-Ee,Math.min(Ee,be))};function te(j,se,Ee){let be=j.group.position,we=j.group.userData,Pe=0,ke=we.sitT<.25;if(j.way&&ke){let Nn=ay*se;for(;j.way&&Nn>0;){let un=j.way[0],wn=Math.hypot(un.x-be.x,un.z-be.z);wn>.01&&(j.group.rotation.y=ee(j.group.rotation.y,Math.atan2(un.x-be.x,un.z-be.z),se*9));let Sn=Math.min(wn,Nn);if(wn>0&&(be.x+=(un.x-be.x)/wn*Sn,be.z+=(un.z-be.z)/wn*Sn),Pe+=Sn,Nn-=Sn,wn-Sn<.01&&(j.way.shift(),j.way.length||(j.way=null)),!Sn)break}}let nt=j.seat&&!j.way;nt&&(j.group.rotation.y=ee(j.group.rotation.y,j.seat.yaw,e?9:se*11)),we.sitT=Math.max(0,Math.min(1,we.sitT+(nt?1:-1)*(e?1:se*3)));let ae=j.talking>Ee;we.bubbleT+=((ae?1:0)-we.bubbleT)*Math.min(1,se*8);let Pt=ae?null:[...j.peers].find(Nn=>Nn.talking>Ee),tn=Pt?Math.atan2(Pt.group.position.x-be.x,Pt.group.position.z-be.z)-j.group.rotation.y:0,wt=Math.atan2(Math.sin(tn),Math.cos(tn));we.gaze=Math.abs(wt)<2.2?Math.max(-1.1,Math.min(1.1,wt)):0,j.body.step(we,Pe,se,Ee,!e),j.tag.position.y=2.05+j.body.lift()+(nt&&j.seat.upper?.62:0),j.tag.renderOrder=ae?7:6,j.tag.userData.talk(ae)}let V=new nr(-1,1,1,-1,-100,300),ne=new U(11,11,11),_e=new U,P=dm(()=>Z()),I=new U(1,0,-1).normalize(),K=!1,de=1;function Z(){let j=i.clientWidth,se=i.clientHeight;if(!j||!se)return;s.setPixelRatio(Math.min(devicePixelRatio||1,1.5,Math.sqrt(45e5/(j*se)))*P.scale),s.setSize(j,se,!1);let Ee=(Ei+Ti)*Math.SQRT1_2+1.2,be=Ee*.577+3.1,we=Math.max(be/2,Ee/2/(j/se));K=j/(we*2*j/se)<24,K&&(we=se/32/2),de=we,V.top=we,V.bottom=-we,V.right=we*j/se,V.left=-V.right,V.updateProjectionMatrix();let Pe=Math.max(1,.9*(we*2/se)/.0275);m.forEach(ke=>ke.tag.scale.set(1.75*Pe,.574*Pe,1))}function me(j){let se=K?y.group.position:new U(Ei/2,0,Ti/2);_e.lerp(se,j?Math.min(1,j*4):1),V.position.copy(_e).add(ne).setY(ne.y+(K?.8:1.35)),V.lookAt(_e.x,K?.8:1.35,_e.z)}Z(),me(0);let ie={firstPerson:!1,aloft:!1,camOffset:ne,coming:null},$=0,ce=0,ve=0,N=0,w=0,Y=!0,H=!1;function F(j,se){l.updateSky();let Ee=l.currentHour();Object.assign(ie,{ts:j,dt:se,hour:Ee,night:l.skyNow.star,lamp:l.lampLevel(Ee)}),h.frame(ie),c.frame({...ie,sunLight:l.sun,moonLight:l.moon,skyLight:l.hemi}),c.prepare(_e.x,_e.z,m.map(be=>be.group)),l.skyDome.visible=!1,s.render(o,V)}function re(j){if($=0,H)return;if(!i.isConnected){Ze();return}let se=ce?Math.min(.05,(j-ce)/1e3):.016;if(ce=j,N||(N=j),!e&&j-N>oy){N=j;let[Ee,be]=pm[w++%pm.length];_(m.find(we=>we.name===Ee),be)}m.forEach(Ee=>te(Ee,se,j)),j-ve>300&&(ve=j,O("PATCH")),q(j),Q(j,se),me(e?0:se),F(j,se),P.frame(j),ue()}function ue(){!$&&!H&&Y&&!document.hidden&&($=requestAnimationFrame(re))}function xe(){cancelAnimationFrame($),$=0,ce=0,P.rest()}let le=new Al,Ie=new mi(new U(0,1,0),0),Me=new U;a(i,"click",j=>{let se=i.getBoundingClientRect();if(le.setFromCamera(new Te((j.clientX-se.left)/se.width*2-1,1-(j.clientY-se.top)/se.height*2),V),!le.ray.intersectPlane(Ie,Me)||Me.x<0||Me.z<0||Me.x>Ei||Me.z>Ti)return;let Ee=fm.filter(be=>!v.has(be)||v.get(be)===y).find(be=>Math.hypot(be.x-Me.x,be.z-Me.z)<.6);Ee?b(y,Ee,Ee):b(y,vo(vu(Me)))}),n.places.replaceChildren(...Object.entries(ly).map(([j,se])=>{let Ee=document.createElement("button");return Ee.type="button",Ee.textContent=`Walk ${se}`,a(Ee,"click",()=>_(y,j)),Ee})),a(n.talk,"click",()=>{k=!k,k||(y.talking=0),n.talk.setAttribute("aria-pressed",String(k)),n.talk.textContent=k?"Stop talking":"Talk"});let Ce=new ResizeObserver(()=>{Z(),$||F(performance.now(),0)}),Ne=new IntersectionObserver(([j])=>{Y=j.isIntersecting,Y?ue():xe()});Ce.observe(i),Ne.observe(i),a(document,"visibilitychange",()=>document.hidden?xe():ue());function Ze(){H||(H=!0,xe(),r.abort(),Ce.disconnect(),Ne.disconnect(),T.forEach(j=>j.dispose()),m.forEach(j=>{j.body.dispose(),j.tag.material.map.dispose(),j.tag.material.dispose()}),h.dispose(),c.dispose(),p.forEach(j=>j.dispose()),s.dispose(),s.forceContextLoss(),delete window.__bfSkyHour)}O("POST");let De=performance.now();return m.forEach(j=>te(j,.016,De)),F(De,.016),F(De+400,.016),ue(),{close:Ze,people:m,goTo:j=>_(y,j)}}export{Gb as open};
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
