(()=>{var bc="170";var Ud=0,ah=1,kd=2;var yu=1,Sc=2,jn=3,Mi=0,Zt=1,Dt=2,kn=0,Ms=1,On=2,lh=3,ch=4,Od=5,zi=100,Fd=101,Bd=102,Hd=103,zd=104,Vd=200,Gd=201,Wd=202,Xd=203,el=204,tl=205,Yd=206,qd=207,Zd=208,$d=209,Jd=210,Kd=211,jd=212,Qd=213,ef=214,nl=0,il=1,sl=2,Ts=3,rl=4,ol=5,al=6,ll=7,xu=0,tf=1,nf=2,vi=0,wc=1,Tc=2,Ec=3,wr=4,sf=5,Ac=6,Rc=7;var vu=300,Es=301,As=302,hr=303,cl=304,zo=306,ur=1e3,Gi=1001,hl=1002,wn=1003,rf=1004;var kr=1005;var Un=1006,xa=1007;var Wi=1008;var si=1009,_u=1010,Mu=1011,dr=1012,Cc=1013,Xi=1014,ei=1015,An=1016,Ic=1017,Pc=1018,Rs=1020,bu=35902,Su=1021,wu=1022,Sn=1023,Tu=1024,Eu=1025,bs=1026,Cs=1027,Au=1028,Lc=1029,Ru=1030,Dc=1031;var Nc=1033,ho=33776,uo=33777,fo=33778,po=33779,ul=35840,dl=35841,fl=35842,pl=35843,ml=36196,gl=37492,yl=37496,xl=37808,vl=37809,_l=37810,Ml=37811,bl=37812,Sl=37813,wl=37814,Tl=37815,El=37816,Al=37817,Rl=37818,Cl=37819,Il=37820,Pl=37821,mo=36492,Ll=36494,Dl=36495,Cu=36283,Nl=36284,Ul=36285,kl=36286;var go=2300,Ol=2301,va=2302,hh=2400,uh=2401,dh=2402;var of=3200,af=3201;var Iu=0,lf=1,yi="",qt="srgb",zs="srgb-linear",Vo="linear",dt="srgb";var ts=7680;var fh=519,cf=512,hf=513,uf=514,Pu=515,df=516,ff=517,pf=518,mf=519,Fl=35044;var ph="300 es",ti=2e3,yo=2001,bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _a=Math.PI/180,xo=180/Math.PI;function ni(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function Bt(n,e,t){return Math.max(e,Math.min(t,n))}function gf(n,e){return(n%e+e)%e}function Ma(n,e,t){return(1-t)*n+t*e}function Nn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var K=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],y=s[0],m=s[3],p=s[6],M=s[1],v=s[4],x=s[7],R=s[2],T=s[5],A=s[8];return r[0]=o*y+a*M+l*R,r[3]=o*m+a*v+l*T,r[6]=o*p+a*x+l*A,r[1]=c*y+h*M+u*R,r[4]=c*m+h*v+u*T,r[7]=c*p+h*x+u*A,r[2]=d*y+f*M+g*R,r[5]=d*m+f*v+g*T,r[8]=d*p+f*x+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(s*c-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ba.makeScale(e,t)),this}rotate(e){return this.premultiply(ba.makeRotation(-e)),this}translate(e,t){return this.premultiply(ba.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ba=new Je;function Lu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function vo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yf(){let n=vo("canvas");return n.style.display="block",n}var mh={};function rr(n){n in mh||(mh[n]=!0,console.warn(n))}function xf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function vf(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function _f(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var nt={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===dt&&(n.r=ii(n.r),n.g=ii(n.g),n.b=ii(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===dt&&(n.r=Ss(n.r),n.g=Ss(n.g),n.b=Ss(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===yi?Vo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ss(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gh=[.64,.33,.3,.6,.15,.06],yh=[.2126,.7152,.0722],xh=[.3127,.329],vh=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_h=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt.define({[zs]:{primaries:gh,whitePoint:xh,transfer:Vo,toXYZ:vh,fromXYZ:_h,luminanceCoefficients:yh,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:gh,whitePoint:xh,transfer:dt,toXYZ:vh,fromXYZ:_h,luminanceCoefficients:yh,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}});var ns,Bl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ns===void 0&&(ns=vo("canvas")),ns.width=e.width,ns.height=e.height;let i=ns.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ns}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ii(t[i]/255)*255):t[i]=ii(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mf=0,_o=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sa(s[o].image)):r.push(Sa(s[o]))}else r=Sa(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Sa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bf=0,rn=class n extends bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gi,s=Gi,r=Un,o=Wi,a=Sn,l=si,c=n.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=ni(),this.name="",this.source=new _o(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ur:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ur:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=vu;rn.DEFAULT_ANISOTROPY=1;var mt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(f+1)/2,R=(p+1)/2,T=(h+d)/4,A=(u+y)/4,P=(g+m)/4;return v>x&&v>R?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=A/i):x>R?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=T/s,r=P/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=A/r,s=P/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-y)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hl=class extends bi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new rn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new _o(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends Hl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Mo=class extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*y,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let R=Math.sqrt(v),T=Math.atan2(R,p*M);m=Math.sin(m*T)/R,a=Math.sin(a*T)/R}let x=a*M;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+y*x,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wa.copy(this).projectOnVector(e),this.sub(wa)}reflect(e){return this.sub(wa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wa=new C,Mh=new Si,Yi=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Or.copy(i.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ks),Fr.subVectors(this.max,Ks),is.subVectors(e.a,Ks),ss.subVectors(e.b,Ks),rs.subVectors(e.c,Ks),ui.subVectors(ss,is),di.subVectors(rs,ss),Ni.subVectors(is,rs);let t=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Ni.z,Ni.y,ui.z,0,-ui.x,di.z,0,-di.x,Ni.z,0,-Ni.x,-ui.y,ui.x,0,-di.y,di.x,0,-Ni.y,Ni.x,0];return!Ta(t,is,ss,rs,Fr)||(t=[1,0,0,0,1,0,0,0,1],!Ta(t,is,ss,rs,Fr))?!1:(Br.crossVectors(ui,di),t=[Br.x,Br.y,Br.z],Ta(t,is,ss,rs,Fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},qn=[new C,new C,new C,new C,new C,new C,new C,new C],_n=new C,Or=new Yi,is=new C,ss=new C,rs=new C,ui=new C,di=new C,Ni=new C,Ks=new C,Fr=new C,Br=new C,Ui=new C;function Ta(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ui.fromArray(n,r);let a=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=e.dot(Ui),c=t.dot(Ui),h=i.dot(Ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Sf=new Yi,js=new C,Ea=new C,fr=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Sf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(js,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(Ea)),this.expandByPoint(js.copy(e.center).sub(Ea))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zn=new C,Aa=new C,Hr=new C,fi=new C,Ra=new C,zr=new C,Ca=new C,bo=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Aa.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),fi.copy(this.origin).sub(Aa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Hr),a=fi.dot(this.direction),l=-fi.dot(Hr),c=fi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Aa).addScaledVector(Hr,d),f}intersectSphere(e,t){Zn.subVectors(e.center,this.origin);let i=Zn.dot(this.direction),s=Zn.dot(Zn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,i,s,r){Ra.subVectors(t,e),zr.subVectors(i,e),Ca.crossVectors(Ra,zr);let o=this.direction.dot(Ca),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fi.subVectors(this.origin,e);let l=a*this.direction.dot(zr.crossVectors(fi,zr));if(l<0)return null;let c=a*this.direction.dot(Ra.cross(fi));if(c<0||l+c>o)return null;let h=-a*fi.dot(Ca);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,g,y,m)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/os.setFromMatrixColumn(e,0).length(),r=1/os.setFromMatrixColumn(e,1).length(),o=1/os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,y=c*u;t[0]=d+y*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,y=c*u;t[0]=d-y*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wf,e,Tf)}lookAt(e,t,i){let s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),pi.crossVectors(i,tn),pi.lengthSq()===0&&(Math.abs(i.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),pi.crossVectors(i,tn)),pi.normalize(),Vr.crossVectors(tn,pi),s[0]=pi.x,s[4]=Vr.x,s[8]=tn.x,s[1]=pi.y,s[5]=Vr.y,s[9]=tn.y,s[2]=pi.z,s[6]=Vr.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],y=i[6],m=i[10],p=i[14],M=i[3],v=i[7],x=i[11],R=i[15],T=s[0],A=s[4],P=s[8],w=s[12],b=s[1],L=s[5],z=s[9],F=s[13],V=s[2],j=s[6],W=s[10],se=s[14],X=s[3],de=s[7],_e=s[11],Ee=s[15];return r[0]=o*T+a*b+l*V+c*X,r[4]=o*A+a*L+l*j+c*de,r[8]=o*P+a*z+l*W+c*_e,r[12]=o*w+a*F+l*se+c*Ee,r[1]=h*T+u*b+d*V+f*X,r[5]=h*A+u*L+d*j+f*de,r[9]=h*P+u*z+d*W+f*_e,r[13]=h*w+u*F+d*se+f*Ee,r[2]=g*T+y*b+m*V+p*X,r[6]=g*A+y*L+m*j+p*de,r[10]=g*P+y*z+m*W+p*_e,r[14]=g*w+y*F+m*se+p*Ee,r[3]=M*T+v*b+x*V+R*X,r[7]=M*A+v*L+x*j+R*de,r[11]=M*P+v*z+x*W+R*_e,r[15]=M*w+v*F+x*se+R*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+y*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],M=u*m*c-y*d*c+y*l*f-a*m*f-u*l*p+a*d*p,v=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,x=h*y*c-g*u*c+g*a*f-o*y*f-h*a*p+o*u*p,R=g*u*l-h*y*l-g*a*d+o*y*d+h*a*m-o*u*m,T=t*M+i*v+s*x+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=M*A,e[1]=(y*d*r-u*m*r-y*s*f+i*m*f+u*s*p-i*d*p)*A,e[2]=(a*m*r-y*l*r+y*s*c-i*m*c-a*s*p+i*l*p)*A,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*A,e[4]=v*A,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*A,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*A,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*A,e[8]=x*A,e[9]=(g*u*r-h*y*r-g*i*f+t*y*f+h*i*p-t*u*p)*A,e[10]=(o*y*r-g*a*r+g*i*c-t*y*c-o*i*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*f-t*a*f)*A,e[12]=R*A,e[13]=(h*y*s-g*u*s+g*i*d-t*y*d-h*i*m+t*u*m)*A,e[14]=(g*a*s-o*y*s-g*i*l+t*y*l+o*i*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,y=o*h,m=o*u,p=a*u,M=l*c,v=l*h,x=l*u,R=i.x,T=i.y,A=i.z;return s[0]=(1-(y+p))*R,s[1]=(f+x)*R,s[2]=(g-v)*R,s[3]=0,s[4]=(f-x)*T,s[5]=(1-(d+p))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+v)*A,s[9]=(m-M)*A,s[10]=(1-(d+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=os.set(s[0],s[1],s[2]).length(),o=os.set(s[4],s[5],s[6]).length(),a=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Mn.copy(this);let c=1/r,h=1/o,u=1/a;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,t.setFromRotationMatrix(Mn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ti){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,g;if(a===ti)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===yo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ti){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),d=(t+e)*c,f=(i+s)*h,g,y;if(a===ti)g=(o+r)*u,y=-2*u;else if(a===yo)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},os=new C,Mn=new _t,wf=new C(0,0,0),Tf=new C(1,1,1),pi=new C,Vr=new C,tn=new C,bh=new _t,Sh=new Si,Fn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ef=0,wh=new C,as=new Si,$n=new _t,Gr=new C,Qs=new C,Af=new C,Rf=new Si,Th=new C(1,0,0),Eh=new C(0,1,0),Ah=new C(0,0,1),Rh={type:"added"},Cf={type:"removed"},ls={type:"childadded",child:null},Ia={type:"childremoved",child:null},At=class n extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new Fn,i=new Si,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new Je}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(Th,e)}rotateY(e){return this.rotateOnAxis(Eh,e)}rotateZ(e){return this.rotateOnAxis(Ah,e)}translateOnAxis(e,t){return wh.copy(e).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Th,e)}translateY(e){return this.translateOnAxis(Eh,e)}translateZ(e){return this.translateOnAxis(Ah,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Gr.copy(e):Gr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Qs,Gr,this.up):$n.lookAt(Gr,Qs,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),as.setFromRotationMatrix($n),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rh),ls.child=e,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cf),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rh),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,Af),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Rf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};At.DEFAULT_UP=new C(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new C,Jn=new C,Pa=new C,Kn=new C,cs=new C,hs=new C,Ch=new C,La=new C,Da=new C,Na=new C,Ua=new mt,ka=new mt,Oa=new mt,xi=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bn.subVectors(e,t),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){bn.subVectors(s,t),Jn.subVectors(i,t),Pa.subVectors(e,t);let o=bn.dot(bn),a=bn.dot(Jn),l=bn.dot(Pa),c=Jn.dot(Jn),h=Jn.dot(Pa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ua.setScalar(0),ka.setScalar(0),Oa.setScalar(0),Ua.fromBufferAttribute(e,t),ka.fromBufferAttribute(e,i),Oa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ua,r.x),o.addScaledVector(ka,r.y),o.addScaledVector(Oa,r.z),o}static isFrontFacing(e,t,i,s){return bn.subVectors(i,t),Jn.subVectors(e,t),bn.cross(Jn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),bn.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;cs.subVectors(s,i),hs.subVectors(r,i),La.subVectors(e,i);let l=cs.dot(La),c=hs.dot(La);if(l<=0&&c<=0)return t.copy(i);Da.subVectors(e,s);let h=cs.dot(Da),u=hs.dot(Da);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(cs,o);Na.subVectors(e,r);let f=cs.dot(Na),g=hs.dot(Na);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(hs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ch.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Ch,a);let p=1/(m+y+d);return o=y*p,a=d*p,t.copy(i).addScaledVector(cs,o).addScaledVector(hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function Fa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ae=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=gf(e,1),t=Bt(t,0,1),i=Bt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Fa(o,r,e+1/3),this.g=Fa(o,r,e),this.b=Fa(o,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=qt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=Du[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return nt.fromWorkingColorSpace(Yt.copy(this),e),Math.round(Bt(Yt.r*255,0,255))*65536+Math.round(Bt(Yt.g*255,0,255))*256+Math.round(Bt(Yt.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Yt.copy(this),t);let i=Yt.r,s=Yt.g,r=Yt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=qt){nt.fromWorkingColorSpace(Yt.copy(this),e);let t=Yt.r,i=Yt.g,s=Yt.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Wr);let i=Ma(mi.h,Wr.h,t),s=Ma(mi.s,Wr.s,t),r=Ma(mi.l,Wr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Ae;Ae.NAMES=Du;var If=0,wi=class extends bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=ni(),this.name="",this.blending=Ms,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=tl,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(i.blending=this.blending),this.side!==Mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==el&&(i.blendSrc=this.blendSrc),this.blendDst!==tl&&(i.blendDst=this.blendDst),this.blendEquation!==zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wt=class extends wi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Lt=new C,Xr=new K,sn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fl,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Nn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Nn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Nn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Nn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Nn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fl&&(e.usage=this.usage),e}};var So=class extends sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var wo=class extends sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var qe=class extends sn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Pf=0,pn=new _t,Ba=new At,us=new C,nn=new Yi,er=new Yi,Ft=new C,It=class n extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lu(e)?wo:So)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,i){return pn.makeTranslation(e,t,i),this.applyMatrix4(pn),this}scale(e,t,i){return pn.makeScale(e,t,i),this.applyMatrix4(pn),this}lookAt(e){return Ba.lookAt(e),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];er.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(nn.min,er.min),nn.expandByPoint(Ft),Ft.addVectors(nn.max,er.max),nn.expandByPoint(Ft)):(nn.expandByPoint(er.min),nn.expandByPoint(er.max))}nn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ft));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ft.fromBufferAttribute(a,c),l&&(us.fromBufferAttribute(e,c),Ft.add(us)),s=Math.max(s,i.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new C,l[P]=new C;let c=new C,h=new C,u=new C,d=new K,f=new K,g=new K,y=new C,m=new C;function p(P,w,b){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[P].add(y),a[w].add(y),a[b].add(y),l[P].add(m),l[w].add(m),l[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,w=M.length;P<w;++P){let b=M[P],L=b.start,z=b.count;for(let F=L,V=L+z;F<V;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new C,x=new C,R=new C,T=new C;function A(P){R.fromBufferAttribute(s,P),T.copy(R);let w=a[P];v.copy(w),v.sub(R.multiplyScalar(R.dot(w))).normalize(),x.crossVectors(T,w);let L=x.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,L)}for(let P=0,w=M.length;P<w;++P){let b=M[P],L=b.start,z=b.count;for(let F=L,V=L+z;F<V;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new sn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ih=new _t,ki=new bo,Yr=new fr,Ph=new C,qr=new C,Zr=new C,$r=new C,Ha=new C,Jr=new C,Lh=new C,Kr=new C,ke=class extends At{constructor(e=new It,t=new wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ha.fromBufferAttribute(u,e),o?Jr.addScaledVector(Ha,h):Jr.addScaledVector(Ha.sub(t),h))}t.add(Jr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yr.copy(i.boundingSphere),Yr.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(Yr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Yr,Ph)===null||ki.origin.distanceToSquared(Ph)>(e.far-e.near)**2))&&(Ih.copy(r).invert(),ki.copy(e.ray).applyMatrix4(Ih),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,R=v;x<R;x+=3){let T=a.getX(x),A=a.getX(x+1),P=a.getX(x+2);s=jr(this,p,e,i,c,h,u,T,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let M=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=jr(this,o,e,i,c,h,u,M,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,R=v;x<R;x+=3){let T=x,A=x+1,P=x+2;s=jr(this,p,e,i,c,h,u,T,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let M=m,v=m+1,x=m+2;s=jr(this,o,e,i,c,h,u,M,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Lf(n,e,t,i,s,r,o,a){let l;if(e.side===Zt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Mi,a),l===null)return null;Kr.copy(a),Kr.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Kr);return c<t.near||c>t.far?null:{distance:c,point:Kr.clone(),object:n}}function jr(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,qr),n.getVertexPosition(l,Zr),n.getVertexPosition(c,$r);let h=Lf(n,e,t,i,qr,Zr,$r,Lh);if(h){let u=new C;xi.getBarycoord(Lh,qr,Zr,$r,u),s&&(h.uv=xi.getInterpolatedAttribute(s,a,l,c,u,new K)),r&&(h.uv1=xi.getInterpolatedAttribute(r,a,l,c,u,new K)),o&&(h.normal=xi.getInterpolatedAttribute(o,a,l,c,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new C,materialIndex:0};xi.getNormal(qr,Zr,$r,d.normal),h.face=d,h.barycoord=u}return h}var Ht=class n extends It{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(u,2));function g(y,m,p,M,v,x,R,T,A,P,w){let b=x/A,L=R/P,z=x/2,F=R/2,V=T/2,j=A+1,W=P+1,se=0,X=0,de=new C;for(let _e=0;_e<W;_e++){let Ee=_e*L-F;for(let Ye=0;Ye<j;Ye++){let ct=Ye*b-z;de[y]=ct*M,de[m]=Ee*v,de[p]=V,c.push(de.x,de.y,de.z),de[y]=0,de[m]=0,de[p]=T>0?1:-1,h.push(de.x,de.y,de.z),u.push(Ye/A),u.push(1-_e/P),se+=1}}for(let _e=0;_e<P;_e++)for(let Ee=0;Ee<A;Ee++){let Ye=d+Ee+j*_e,ct=d+Ee+j*(_e+1),$=d+(Ee+1)+j*(_e+1),oe=d+(Ee+1)+j*_e;l.push(Ye,ct,oe),l.push(ct,$,oe),X+=6}a.addGroup(f,X,w),f+=X,d+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Is(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Jt(n){let e={};for(let t=0;t<n.length;t++){let i=Is(n[t]);for(let s in i)e[s]=i[s]}return e}function Df(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Nu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Ai={clone:Is,merge:Jt},Nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends wi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nf,this.fragmentShader=Uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=Df(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},To=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new C,Dh=new K,Nh=new K,zt=class extends To{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,Dh,Nh),t.subVectors(Nh,Dh)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_a*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ds=-90,fs=1,Vl=class extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(ds,fs,e,t);s.layers=this.layers,this.add(s);let r=new zt(ds,fs,e,t);r.layers=this.layers,this.add(r);let o=new zt(ds,fs,e,t);o.layers=this.layers,this.add(o);let a=new zt(ds,fs,e,t);a.layers=this.layers,this.add(a);let l=new zt(ds,fs,e,t);l.layers=this.layers,this.add(l);let c=new zt(ds,fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Eo=class extends rn{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Es,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gl=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Eo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ht(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:kn});r.uniforms.tEquirect.value=t;let o=new ke(s,r),a=t.minFilter;return t.minFilter===Wi&&(t.minFilter=Un),new Vl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},za=new C,kf=new C,Of=new Je,Qn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=za.subVectors(i,t).cross(kf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(za),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Of.getNormalMatrix(e),s=this.coplanarPoint(za).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new fr,Qr=new C,mr=class{constructor(e=new Qn,t=new Qn,i=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],y=s[10],m=s[11],p=s[12],M=s[13],v=s[14],x=s[15];if(i[0].setComponents(l-r,d-c,m-f,x-p).normalize(),i[1].setComponents(l+r,d+c,m+f,x+p).normalize(),i[2].setComponents(l+o,d+h,m+g,x+M).normalize(),i[3].setComponents(l-o,d-h,m-g,x-M).normalize(),i[4].setComponents(l-a,d-u,m-y,x-v).normalize(),t===ti)i[5].setComponents(l+a,d+u,m+y,x+v).normalize();else if(t===yo)i[5].setComponents(a,u,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){return Oi.center.set(0,0,0),Oi.radius=.7071067811865476,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Qr.x=s.normal.x>0?e.max.x:e.min.x,Qr.y=s.normal.y>0?e.max.y:e.min.y,Qr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Uu(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ff(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Qt=class n extends It{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let M=p*d-o;for(let v=0;v<c;v++){let x=v*u-r;g.push(x,-M,0),y.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let v=M+c*p,x=M+c*(p+1),R=M+1+c*(p+1),T=M+1+c*p;f.push(v,x,T),f.push(x,R,T)}this.setIndex(f),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hf=`#ifdef USE_ALPHAHASH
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
#endif`,zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xf=`#ifdef USE_AOMAP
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
#endif`,Yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qf=`#ifdef USE_BATCHING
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
#endif`,Zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Qf=`#ifdef USE_BUMPMAP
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lp=`#define PI 3.141592653589793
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
} // validated`,cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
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
}`,Ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ip=`uniform bool receiveShadow;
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
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,Op=`struct PhysicalMaterial {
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
}`,Fp=`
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zp=`#if defined( USE_POINTS_UV )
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
#endif`,$p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,am=`#ifdef USE_NORMALMAP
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
#endif`,lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sm=`float getShadowMask() {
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
}`,wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bm=`uniform sampler2D t2D;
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`#include <common>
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
}`,Xm=`#if DEPTH_PACKING == 3200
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
}`,Ym=`#define DISTANCE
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
}`,qm=`#define DISTANCE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`uniform float scale;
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
}`,Km=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Qm=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,t0=`#define LAMBERT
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
}`,n0=`#define MATCAP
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
}`,i0=`#define MATCAP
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
}`,s0=`#define NORMAL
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
}`,r0=`#define NORMAL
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
}`,o0=`#define PHONG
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
}`,a0=`#define PHONG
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
}`,l0=`#define STANDARD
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
}`,c0=`#define STANDARD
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
}`,h0=`#define TOON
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
}`,u0=`#define TOON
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
}`,d0=`uniform float size;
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 color;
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
}`,g0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Bf,alphahash_pars_fragment:Hf,alphamap_fragment:zf,alphamap_pars_fragment:Vf,alphatest_fragment:Gf,alphatest_pars_fragment:Wf,aomap_fragment:Xf,aomap_pars_fragment:Yf,batching_pars_vertex:qf,batching_vertex:Zf,begin_vertex:$f,beginnormal_vertex:Jf,bsdfs:Kf,iridescence_fragment:jf,bumpmap_pars_fragment:Qf,clipping_planes_fragment:ep,clipping_planes_pars_fragment:tp,clipping_planes_pars_vertex:np,clipping_planes_vertex:ip,color_fragment:sp,color_pars_fragment:rp,color_pars_vertex:op,color_vertex:ap,common:lp,cube_uv_reflection_fragment:cp,defaultnormal_vertex:hp,displacementmap_pars_vertex:up,displacementmap_vertex:dp,emissivemap_fragment:fp,emissivemap_pars_fragment:pp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:yp,envmap_common_pars_fragment:xp,envmap_pars_fragment:vp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Pp,envmap_vertex:Mp,fog_vertex:bp,fog_pars_vertex:Sp,fog_fragment:wp,fog_pars_fragment:Tp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:Ap,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Cp,lights_pars_begin:Ip,lights_toon_fragment:Lp,lights_toon_pars_fragment:Dp,lights_phong_fragment:Np,lights_phong_pars_fragment:Up,lights_physical_fragment:kp,lights_physical_pars_fragment:Op,lights_fragment_begin:Fp,lights_fragment_maps:Bp,lights_fragment_end:Hp,logdepthbuf_fragment:zp,logdepthbuf_pars_fragment:Vp,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:Wp,map_fragment:Xp,map_pars_fragment:Yp,map_particle_fragment:qp,map_particle_pars_fragment:Zp,metalnessmap_fragment:$p,metalnessmap_pars_fragment:Jp,morphinstance_vertex:Kp,morphcolor_vertex:jp,morphnormal_vertex:Qp,morphtarget_pars_vertex:em,morphtarget_vertex:tm,normal_fragment_begin:nm,normal_fragment_maps:im,normal_pars_fragment:sm,normal_pars_vertex:rm,normal_vertex:om,normalmap_pars_fragment:am,clearcoat_normal_fragment_begin:lm,clearcoat_normal_fragment_maps:cm,clearcoat_pars_fragment:hm,iridescence_pars_fragment:um,opaque_fragment:dm,packing:fm,premultiplied_alpha_fragment:pm,project_vertex:mm,dithering_fragment:gm,dithering_pars_fragment:ym,roughnessmap_fragment:xm,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:Mm,shadowmap_vertex:bm,shadowmask_pars_fragment:Sm,skinbase_vertex:wm,skinning_pars_vertex:Tm,skinning_vertex:Em,skinnormal_vertex:Am,specularmap_fragment:Rm,specularmap_pars_fragment:Cm,tonemapping_fragment:Im,tonemapping_pars_fragment:Pm,transmission_fragment:Lm,transmission_pars_fragment:Dm,uv_pars_fragment:Nm,uv_pars_vertex:Um,uv_vertex:km,worldpos_vertex:Om,background_vert:Fm,background_frag:Bm,backgroundCube_vert:Hm,backgroundCube_frag:zm,cube_vert:Vm,cube_frag:Gm,depth_vert:Wm,depth_frag:Xm,distanceRGBA_vert:Ym,distanceRGBA_frag:qm,equirect_vert:Zm,equirect_frag:$m,linedashed_vert:Jm,linedashed_frag:Km,meshbasic_vert:jm,meshbasic_frag:Qm,meshlambert_vert:e0,meshlambert_frag:t0,meshmatcap_vert:n0,meshmatcap_frag:i0,meshnormal_vert:s0,meshnormal_frag:r0,meshphong_vert:o0,meshphong_frag:a0,meshphysical_vert:l0,meshphysical_frag:c0,meshtoon_vert:h0,meshtoon_frag:u0,points_vert:d0,points_frag:f0,shadow_vert:p0,shadow_frag:m0,sprite_vert:g0,sprite_frag:y0},fe={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Dn={basic:{uniforms:Jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ae(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Jt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Jt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ae(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Jt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Jt([fe.points,fe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Jt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Jt([fe.common,fe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Jt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Jt([fe.sprite,fe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Jt([fe.common,fe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Jt([fe.lights,fe.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Dn.physical={uniforms:Jt([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var eo={r:0,b:0,g:0},Fi=new Fn,x0=new _t;function v0(n,e,t,i,s,r,o){let a=new Ae(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function y(M){let v=!1,x=g(M);x===null?p(a,l):x&&x.isColor&&(p(x,1),v=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===zo)?(h===void 0&&(h=new ke(new Ht(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:Is(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fi.copy(v.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(x0.makeRotationFromEuler(Fi)),h.material.toneMapped=nt.getTransfer(x.colorSpace)!==dt,(u!==x||d!==x.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ke(new Qt(2,2),new Nt({name:"BackgroundMaterial",uniforms:Is(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=nt.getTransfer(x.colorSpace)!==dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(eo,Nu(n)),i.buffers.color.setClear(eo.r,eo.g,eo.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:y,addToRenderList:m}}function _0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(b,L,z,F,V){let j=!1,W=u(F,z,L);r!==W&&(r=W,c(r.object)),j=f(b,F,z,V),j&&g(b,F,z,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,x(b,L,z,F),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,L,z){let F=z.wireframe===!0,V=i[b.id];V===void 0&&(V={},i[b.id]=V);let j=V[L.id];j===void 0&&(j={},V[L.id]=j);let W=j[F];return W===void 0&&(W=d(l()),j[F]=W),W}function d(b){let L=[],z=[],F=[];for(let V=0;V<t;V++)L[V]=0,z[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:F,object:b,attributes:{},index:null}}function f(b,L,z,F){let V=r.attributes,j=L.attributes,W=0,se=z.getAttributes();for(let X in se)if(se[X].location>=0){let _e=V[X],Ee=j[X];if(Ee===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(Ee=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(Ee=b.instanceColor)),_e===void 0||_e.attribute!==Ee||Ee&&_e.data!==Ee.data)return!0;W++}return r.attributesNum!==W||r.index!==F}function g(b,L,z,F){let V={},j=L.attributes,W=0,se=z.getAttributes();for(let X in se)if(se[X].location>=0){let _e=j[X];_e===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(_e=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(_e=b.instanceColor));let Ee={};Ee.attribute=_e,_e&&_e.data&&(Ee.data=_e.data),V[X]=Ee,W++}r.attributes=V,r.attributesNum=W,r.index=F}function y(){let b=r.newAttributes;for(let L=0,z=b.length;L<z;L++)b[L]=0}function m(b){p(b,0)}function p(b,L){let z=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;z[b]=1,F[b]===0&&(n.enableVertexAttribArray(b),F[b]=1),V[b]!==L&&(n.vertexAttribDivisor(b,L),V[b]=L)}function M(){let b=r.newAttributes,L=r.enabledAttributes;for(let z=0,F=L.length;z<F;z++)L[z]!==b[z]&&(n.disableVertexAttribArray(z),L[z]=0)}function v(b,L,z,F,V,j,W){W===!0?n.vertexAttribIPointer(b,L,z,V,j):n.vertexAttribPointer(b,L,z,F,V,j)}function x(b,L,z,F){y();let V=F.attributes,j=z.getAttributes(),W=L.defaultAttributeValues;for(let se in j){let X=j[se];if(X.location>=0){let de=V[se];if(de===void 0&&(se==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),se==="instanceColor"&&b.instanceColor&&(de=b.instanceColor)),de!==void 0){let _e=de.normalized,Ee=de.itemSize,Ye=e.get(de);if(Ye===void 0)continue;let ct=Ye.buffer,$=Ye.type,oe=Ye.bytesPerElement,Re=$===n.INT||$===n.UNSIGNED_INT||de.gpuType===Cc;if(de.isInterleavedBufferAttribute){let ce=de.data,Oe=ce.stride,We=de.offset;if(ce.isInstancedInterleavedBuffer){for(let Ve=0;Ve<X.locationSize;Ve++)p(X.location+Ve,ce.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ve=0;Ve<X.locationSize;Ve++)m(X.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let Ve=0;Ve<X.locationSize;Ve++)v(X.location+Ve,Ee/X.locationSize,$,_e,Oe*oe,(We+Ee/X.locationSize*Ve)*oe,Re)}else{if(de.isInstancedBufferAttribute){for(let ce=0;ce<X.locationSize;ce++)p(X.location+ce,de.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ce=0;ce<X.locationSize;ce++)m(X.location+ce);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let ce=0;ce<X.locationSize;ce++)v(X.location+ce,Ee/X.locationSize,$,_e,Ee*oe,Ee/X.locationSize*ce*oe,Re)}}else if(W!==void 0){let _e=W[se];if(_e!==void 0)switch(_e.length){case 2:n.vertexAttrib2fv(X.location,_e);break;case 3:n.vertexAttrib3fv(X.location,_e);break;case 4:n.vertexAttrib4fv(X.location,_e);break;default:n.vertexAttrib1fv(X.location,_e)}}}}M()}function R(){P();for(let b in i){let L=i[b];for(let z in L){let F=L[z];for(let V in F)h(F[V].object),delete F[V];delete L[z]}delete i[b]}}function T(b){if(i[b.id]===void 0)return;let L=i[b.id];for(let z in L){let F=L[z];for(let V in F)h(F[V].object),delete F[V];delete L[z]}delete i[b.id]}function A(b){for(let L in i){let z=i[L];if(z[b.id]===void 0)continue;let F=z[b.id];for(let V in F)h(F[V].object),delete F[V];delete z[b.id]}}function P(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function M0(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*d[y];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function b0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Sn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let P=A===An&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==si&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ei&&!P)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:R,maxSamples:T}}function S0(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Qn,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,v=M*4,x=p.clippingState||null;l.value=x,x=h(g,d,v,f);for(let R=0;R!==v;++R)x[R]=t[R];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=f;v!==y;++v,x+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function w0(n){let e=new WeakMap;function t(o,a){return a===hr?o.mapping=Es:a===cl&&(o.mapping=As),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===hr||a===cl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Gl(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ps=class extends To{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vs=4,Uh=[.125,.215,.35,.446,.526,.582],Vi=20,Va=new Ps,kh=new Ae,Ga=null,Wa=0,Xa=0,Ya=!1,Hi=(1+Math.sqrt(5))/2,ps=1/Hi,Oh=[new C(-Hi,ps,0),new C(Hi,ps,0),new C(-ps,0,Hi),new C(ps,0,Hi),new C(0,Hi,-ps),new C(0,Hi,ps),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Ls=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ga=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),Ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ga,Wa,Xa),this._renderer.xr.enabled=Ya,e.scissorTest=!1,to(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Es||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ga=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),Ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:An,format:Sn,colorSpace:zs,depthBuffer:!1},s=Fh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=T0(r)),this._blurMaterial=E0(r,e,t)}return s}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,Va)}_sceneToCubeUV(e,t,i,s){let a=new zt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(kh),h.toneMapping=vi,h.autoClear=!1;let f=new wt({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),g=new ke(new Ht,f),y=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,y=!0):(f.color.copy(kh),y=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;to(s,M*v,p>2?v:0,v,v),h.setRenderTarget(s),y&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Es||e.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;to(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Va)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Oh[(s-r-1)%Oh.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ke(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Vi-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Vi;m>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vi}`);let p=[],M=0;for(let A=0;A<Vi;++A){let P=A/y,w=Math.exp(-P*P/2);p.push(w),A===0?M+=w:A<m&&(M+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let x=this._sizeLods[s],R=3*x*(s>v-vs?s-v+vs:0),T=4*(this._cubeSize-x);to(t,R,T,3*x,2*x),l.setRenderTarget(t),l.render(u,Va)}};function T0(n){let e=[],t=[],i=[],s=n,r=n-vs+1+Uh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-vs?l=Uh[o-n+vs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,y=3,m=2,p=1,M=new Float32Array(y*g*f),v=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,P=T>2?0:-1,w=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];M.set(w,y*g*T),v.set(d,m*g*T);let b=[T,T,T,T,T,T];x.set(b,p*g*T)}let R=new It;R.setAttribute("position",new sn(M,y)),R.setAttribute("uv",new sn(v,m)),R.setAttribute("faceIndex",new sn(x,p)),e.push(R),s>vs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Fh(n,e,t){let i=new Kt(n,e,t);return i.texture.mapping=zo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function to(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function E0(n,e,t){let i=new Float32Array(Vi),s=new C(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Bh(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Hh(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}function A0(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===hr||l===cl,h=l===Es||l===As;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ls(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Ls(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function R0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&rr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function C0(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let y=f[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,y=0;if(f!==null){let M=f.array;y=f.version;for(let v=0,x=M.length;v<x;v+=3){let R=M[v+0],T=M[v+1],A=M[v+2];d.push(R,T,T,A,A,R)}}else if(g!==void 0){let M=g.array;y=g.version;for(let v=0,x=M.length/3-1;v<x;v+=3){let R=v+0,T=v+1,A=v+2;d.push(R,T,T,A,A,R)}}else return;let m=new(Lu(d)?wo:So)(d,1);m.version=y;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function I0(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,y,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*y[M];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function P0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function L0(n,e,t){let i=new WeakMap,s=new mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let w=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let x=a.attributes.position.count*v,R=1;x>e.maxTextureSize&&(R=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*R*4*u),A=new Mo(T,x,R,u);A.type=ei,A.needsUpdate=!0;let P=v*4;for(let b=0;b<u;b++){let L=m[b],z=p[b],F=M[b],V=x*R*4*b;for(let j=0;j<L.count;j++){let W=j*P;f===!0&&(s.fromBufferAttribute(L,j),T[V+W+0]=s.x,T[V+W+1]=s.y,T[V+W+2]=s.z,T[V+W+3]=0),g===!0&&(s.fromBufferAttribute(z,j),T[V+W+4]=s.x,T[V+W+5]=s.y,T[V+W+6]=s.z,T[V+W+7]=0),y===!0&&(s.fromBufferAttribute(F,j),T[V+W+8]=s.x,T[V+W+9]=s.y,T[V+W+10]=s.z,T[V+W+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new K(x,R)},i.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function D0(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ao=class extends rn{constructor(e,t,i,s,r,o,a,l,c,h=bs){if(h!==bs&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===bs&&(i=Xi),i===void 0&&h===Cs&&(i=Rs),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:wn,this.minFilter=l!==void 0?l:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ku=new rn,zh=new Ao(1,1),Ou=new Mo,Fu=new zl,Bu=new Eo,Vh=[],Gh=[],Wh=new Float32Array(16),Xh=new Float32Array(9),Yh=new Float32Array(4);function Vs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Vh[s];if(r===void 0&&(r=new Float32Array(s),Vh[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ut(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Go(n,e){let t=Gh[e];t===void 0&&(t=new Int32Array(e),Gh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function N0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function U0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function k0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function O0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function F0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ut(t,i))return;Yh.set(i),n.uniformMatrix2fv(this.addr,!1,Yh),kt(t,i)}}function B0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ut(t,i))return;Xh.set(i),n.uniformMatrix3fv(this.addr,!1,Xh),kt(t,i)}}function H0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ut(t,i))return;Wh.set(i),n.uniformMatrix4fv(this.addr,!1,Wh),kt(t,i)}}function z0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function V0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function G0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function W0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function X0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Y0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function q0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function Z0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function $0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(zh.compareFunction=Pu,r=zh):r=ku,t.setTexture2D(e||r,s)}function J0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Fu,s)}function K0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Bu,s)}function j0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ou,s)}function Q0(n){switch(n){case 5126:return N0;case 35664:return U0;case 35665:return k0;case 35666:return O0;case 35674:return F0;case 35675:return B0;case 35676:return H0;case 5124:case 35670:return z0;case 35667:case 35671:return V0;case 35668:case 35672:return G0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return Y0;case 36295:return q0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return j0}}function eg(n,e){n.uniform1fv(this.addr,e)}function tg(n,e){let t=Vs(e,this.size,2);n.uniform2fv(this.addr,t)}function ng(n,e){let t=Vs(e,this.size,3);n.uniform3fv(this.addr,t)}function ig(n,e){let t=Vs(e,this.size,4);n.uniform4fv(this.addr,t)}function sg(n,e){let t=Vs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function rg(n,e){let t=Vs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function og(n,e){let t=Vs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ag(n,e){n.uniform1iv(this.addr,e)}function lg(n,e){n.uniform2iv(this.addr,e)}function cg(n,e){n.uniform3iv(this.addr,e)}function hg(n,e){n.uniform4iv(this.addr,e)}function ug(n,e){n.uniform1uiv(this.addr,e)}function dg(n,e){n.uniform2uiv(this.addr,e)}function fg(n,e){n.uniform3uiv(this.addr,e)}function pg(n,e){n.uniform4uiv(this.addr,e)}function mg(n,e,t){let i=this.cache,s=e.length,r=Go(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ku,r[o])}function gg(n,e,t){let i=this.cache,s=e.length,r=Go(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Fu,r[o])}function yg(n,e,t){let i=this.cache,s=e.length,r=Go(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Bu,r[o])}function xg(n,e,t){let i=this.cache,s=e.length,r=Go(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ou,r[o])}function vg(n){switch(n){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return og;case 5124:case 35670:return ag;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return xg}}var Wl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Q0(t.type)}},Xl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vg(t.type)}},Yl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},qa=/(\w+)(\])?(\[|\.)?/g;function qh(n,e){n.seq.push(e),n.map[e.id]=e}function _g(n,e,t){let i=n.name,s=i.length;for(qa.lastIndex=0;;){let r=qa.exec(i),o=qa.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qh(t,c===void 0?new Wl(a,n,e):new Xl(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Yl(a),qh(t,u)),t=u}}}var ws=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);_g(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Zh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Mg=37297,bg=0;function Sg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var $h=new Je;function wg(n){nt._getMatrix($h,nt.workingColorSpace,n);let e=`mat3( ${$h.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case Vo:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Jh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Sg(n.getShaderSource(e),o)}else return s}function Tg(n,e){let t=wg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Eg(n,e){let t;switch(e){case wc:t="Linear";break;case Tc:t="Reinhard";break;case Ec:t="Cineon";break;case wr:t="ACESFilmic";break;case Ac:t="AgX";break;case Rc:t="Neutral";break;case sf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var no=new C;function Ag(){nt.getLuminanceCoefficients(no);let n=no.x.toFixed(4),e=no.y.toFixed(4),t=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function Cg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ig(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function or(n){return n!==""}function Kh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(n){return n.replace(Pg,Dg)}var Lg=new Map;function Dg(n,e){let t=je[e];if(t===void 0){let i=Lg.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ql(t)}var Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qh(n){return n.replace(Ng,Ug)}function Ug(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function kg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===jn&&(e="SHADOWMAP_TYPE_VSM"),e}function Og(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Es:case As:e="ENVMAP_TYPE_CUBE";break;case zo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Fg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case As:e="ENVMAP_MODE_REFRACTION";break}return e}function Bg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case xu:e="ENVMAP_BLENDING_MULTIPLY";break;case tf:e="ENVMAP_BLENDING_MIX";break;case nf:e="ENVMAP_BLENDING_ADD";break}return e}function Hg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function zg(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=kg(t),c=Og(t),h=Fg(t),u=Bg(t),d=Hg(t),f=Rg(t),g=Cg(r),y=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(or).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(or).join(`
`),p.length>0&&(p+=`
`)):(m=[eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?je.tonemapping_pars_fragment:"",t.toneMapping!==vi?Eg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Tg("linearToOutputTexel",t.outputColorSpace),Ag(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),o=ql(o),o=Kh(o,t),o=jh(o,t),a=ql(a),a=Kh(a,t),a=jh(a,t),o=Qh(o),a=Qh(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+m+o,x=M+p+a,R=Zh(s,s.VERTEX_SHADER,v),T=Zh(s,s.FRAGMENT_SHADER,x);s.attachShader(y,R),s.attachShader(y,T),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(L){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(y).trim(),F=s.getShaderInfoLog(R).trim(),V=s.getShaderInfoLog(T).trim(),j=!0,W=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,R,T);else{let se=Jh(s,R,"vertex"),X=Jh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+se+`
`+X)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||V==="")&&(W=!1);W&&(L.diagnostics={runnable:j,programLog:z,vertexShader:{log:F,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(R),s.deleteShader(T),P=new ws(s,y),w=Ig(s,y)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,Mg)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bg++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=T,this}var Vg=0,Zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $l(e),t.set(e,i)),i}},$l=class{constructor(e){this.id=Vg++,this.code=e,this.usedTimes=0}};function Gg(n,e,t,i,s,r,o){let a=new pr,l=new Zl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,L,z,F){let V=z.fog,j=F.geometry,W=w.isMeshStandardMaterial?z.environment:null,se=(w.isMeshStandardMaterial?t:e).get(w.envMap||W),X=se&&se.mapping===zo?se.image.height:null,de=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let _e=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ee=_e!==void 0?_e.length:0,Ye=0;j.morphAttributes.position!==void 0&&(Ye=1),j.morphAttributes.normal!==void 0&&(Ye=2),j.morphAttributes.color!==void 0&&(Ye=3);let ct,$,oe,Re;if(de){let ft=Dn[de];ct=ft.vertexShader,$=ft.fragmentShader}else ct=w.vertexShader,$=w.fragmentShader,l.update(w),oe=l.getVertexShaderID(w),Re=l.getFragmentShaderID(w);let ce=n.getRenderTarget(),Oe=n.state.buffers.depth.getReversed(),We=F.isInstancedMesh===!0,Ve=F.isBatchedMesh===!0,st=!!w.map,ee=!!w.matcap,re=!!se,I=!!w.aoMap,Ne=!!w.lightMap,ne=!!w.bumpMap,Se=!!w.normalMap,he=!!w.displacementMap,He=!!w.emissiveMap,Me=!!w.metalnessMap,E=!!w.roughnessMap,_=w.anisotropy>0,O=w.clearcoat>0,q=w.dispersion>0,te=w.iridescence>0,Z=w.sheen>0,Ie=w.transmission>0,pe=_&&!!w.anisotropyMap,be=O&&!!w.clearcoatMap,tt=O&&!!w.clearcoatNormalMap,ie=O&&!!w.clearcoatRoughnessMap,we=te&&!!w.iridescenceMap,ze=te&&!!w.iridescenceThicknessMap,Ge=Z&&!!w.sheenColorMap,Te=Z&&!!w.sheenRoughnessMap,it=!!w.specularMap,Ke=!!w.specularColorMap,gt=!!w.specularIntensityMap,D=Ie&&!!w.transmissionMap,me=Ie&&!!w.thicknessMap,Y=!!w.gradientMap,Q=!!w.alphaMap,ve=w.alphaTest>0,ye=!!w.alphaHash,Ze=!!w.extensions,Et=vi;w.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Et=n.toneMapping);let Wt={shaderID:de,shaderType:w.type,shaderName:w.name,vertexShader:ct,fragmentShader:$,defines:w.defines,customVertexShaderID:oe,customFragmentShaderID:Re,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ve,batchingColor:Ve&&F._colorsTexture!==null,instancing:We,instancingColor:We&&F.instanceColor!==null,instancingMorph:We&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:zs,alphaToCoverage:!!w.alphaToCoverage,map:st,matcap:ee,envMap:re,envMapMode:re&&se.mapping,envMapCubeUVHeight:X,aoMap:I,lightMap:Ne,bumpMap:ne,normalMap:Se,displacementMap:d&&he,emissiveMap:He,normalMapObjectSpace:Se&&w.normalMapType===lf,normalMapTangentSpace:Se&&w.normalMapType===Iu,metalnessMap:Me,roughnessMap:E,anisotropy:_,anisotropyMap:pe,clearcoat:O,clearcoatMap:be,clearcoatNormalMap:tt,clearcoatRoughnessMap:ie,dispersion:q,iridescence:te,iridescenceMap:we,iridescenceThicknessMap:ze,sheen:Z,sheenColorMap:Ge,sheenRoughnessMap:Te,specularMap:it,specularColorMap:Ke,specularIntensityMap:gt,transmission:Ie,transmissionMap:D,thicknessMap:me,gradientMap:Y,opaque:w.transparent===!1&&w.blending===Ms&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:ve,alphaHash:ye,combine:w.combine,mapUv:st&&y(w.map.channel),aoMapUv:I&&y(w.aoMap.channel),lightMapUv:Ne&&y(w.lightMap.channel),bumpMapUv:ne&&y(w.bumpMap.channel),normalMapUv:Se&&y(w.normalMap.channel),displacementMapUv:he&&y(w.displacementMap.channel),emissiveMapUv:He&&y(w.emissiveMap.channel),metalnessMapUv:Me&&y(w.metalnessMap.channel),roughnessMapUv:E&&y(w.roughnessMap.channel),anisotropyMapUv:pe&&y(w.anisotropyMap.channel),clearcoatMapUv:be&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:tt&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:Te&&y(w.sheenRoughnessMap.channel),specularMapUv:it&&y(w.specularMap.channel),specularColorMapUv:Ke&&y(w.specularColorMap.channel),specularIntensityMapUv:gt&&y(w.specularIntensityMap.channel),transmissionMapUv:D&&y(w.transmissionMap.channel),thicknessMapUv:me&&y(w.thicknessMap.channel),alphaMapUv:Q&&y(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Se||_),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!j.attributes.uv&&(st||Q),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Oe,skinning:F.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ye,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Et,decodeVideoTexture:st&&w.map.isVideoTexture===!0&&nt.getTransfer(w.map.colorSpace)===dt,decodeVideoTextureEmissive:He&&w.emissiveMap.isVideoTexture===!0&&nt.getTransfer(w.emissiveMap.colorSpace)===dt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Dt,flipSided:w.side===Zt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ze&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&w.extensions.multiDraw===!0||Ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)b.push(L),b.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(M(b,w),v(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function M(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function v(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let b=g[w.type],L;if(b){let z=Dn[b];L=Ai.clone(z.uniforms)}else L=w.uniforms;return L}function R(w,b){let L;for(let z=0,F=h.length;z<F;z++){let V=h[z];if(V.cacheKey===b){L=V,++L.usedTimes;break}}return L===void 0&&(L=new zg(n,b,w,r),h.push(L)),L}function T(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:P}}function Wg(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Xg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function tu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function nu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,g,y,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),e++,p}function a(u,d,f,g,y,m){let p=o(u,d,f,g,y,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,y,m){let p=o(u,d,f,g,y,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Xg),i.length>1&&i.sort(d||tu),s.length>1&&s.sort(d||tu)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Yg(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new nu,n.set(i,[o])):s>=r.length?(o=new nu,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function qg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ae};break;case"SpotLight":t={position:new C,direction:new C,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function Zg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var $g=0;function Jg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Kg(n){let e=new qg,t=Zg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let s=new C,r=new _t,o=new _t;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,M=0,v=0,x=0,R=0,T=0,A=0;c.sort(Jg);for(let w=0,b=c.length;w<b;w++){let L=c[w],z=L.color,F=L.intensity,V=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=z.r*F,u+=z.g*F,d+=z.b*F;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],F);A++}else if(L.isDirectionalLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let se=L.shadow,X=t.get(L);X.shadowIntensity=se.intensity,X.shadowBias=se.bias,X.shadowNormalBias=se.normalBias,X.shadowRadius=se.radius,X.shadowMapSize=se.mapSize,i.directionalShadow[f]=X,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=L.shadow.matrix,M++}i.directional[f]=W,f++}else if(L.isSpotLight){let W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(z).multiplyScalar(F),W.distance=V,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[y]=W;let se=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,se.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[y]=se.matrix,L.castShadow){let X=t.get(L);X.shadowIntensity=se.intensity,X.shadowBias=se.bias,X.shadowNormalBias=se.normalBias,X.shadowRadius=se.radius,X.shadowMapSize=se.mapSize,i.spotShadow[y]=X,i.spotShadowMap[y]=j,x++}y++}else if(L.isRectAreaLight){let W=e.get(L);W.color.copy(z).multiplyScalar(F),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=W,m++}else if(L.isPointLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let se=L.shadow,X=t.get(L);X.shadowIntensity=se.intensity,X.shadowBias=se.bias,X.shadowNormalBias=se.normalBias,X.shadowRadius=se.radius,X.shadowMapSize=se.mapSize,X.shadowCameraNear=se.camera.near,X.shadowCameraFar=se.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=L.shadow.matrix,v++}i.point[g]=W,g++}else if(L.isHemisphereLight){let W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(F),W.groundColor.copy(L.groundColor).multiplyScalar(F),i.hemi[p]=W,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==v||P.numSpotShadows!==x||P.numSpotMaps!==R||P.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+R-T,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,P.directionalLength=f,P.pointLength=g,P.spotLength=y,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=R,P.numLightProbes=A,i.version=$g++)}function l(c,h){let u=0,d=0,f=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let v=c[p];if(v.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(v.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let x=i.hemi[y];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:i}}function iu(n){let e=new Kg(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function jg(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new iu(n),e.set(s,[a])):r>=o.length?(a=new iu(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Jl=class extends wi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kl=class extends wi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ey=`uniform sampler2D shadow_pass;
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
}`;function ty(n,e,t){let i=new mr,s=new K,r=new K,o=new mt,a=new Jl({depthPacking:af}),l=new Kl,c={},h=t.maxTextureSize,u={[Mi]:Zt,[Zt]:Mi,[Dt]:Dt},d=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:Qg,fragmentShader:ey}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new It;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ke(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yu;let p=this.type;this.render=function(T,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),z=n.state;z.setBlending(kn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let F=p!==jn&&this.type===jn,V=p===jn&&this.type!==jn;for(let j=0,W=T.length;j<W;j++){let se=T[j],X=se.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let de=X.getFrameExtents();if(s.multiply(de),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,X.mapSize.y=r.y)),X.map===null||F===!0||V===!0){let Ee=this.type!==jn?{minFilter:wn,magFilter:wn}:{};X.map!==null&&X.map.dispose(),X.map=new Kt(s.x,s.y,Ee),X.map.texture.name=se.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let _e=X.getViewportCount();for(let Ee=0;Ee<_e;Ee++){let Ye=X.getViewport(Ee);o.set(r.x*Ye.x,r.y*Ye.y,r.x*Ye.z,r.y*Ye.w),z.viewport(o),X.updateMatrices(se,Ee),i=X.getFrustum(),x(A,P,X.camera,se,this.type)}X.isPointLightShadow!==!0&&this.type===jn&&M(X,P),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,b,L)};function M(T,A){let P=e.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Kt(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,P,d,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,P,f,y,null)}function v(T,A,P,w){let b=null,L=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)b=L;else if(b=P.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let z=b.uuid,F=A.uuid,V=c[z];V===void 0&&(V={},c[z]=V);let j=V[F];j===void 0&&(j=b.clone(),V[F]=j,A.addEventListener("dispose",R)),b=j}if(b.visible=A.visible,b.wireframe=A.wireframe,w===jn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let z=n.properties.get(b);z.light=P}return b}function x(T,A,P,w,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===jn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let F=e.update(T),V=T.material;if(Array.isArray(V)){let j=F.groups;for(let W=0,se=j.length;W<se;W++){let X=j[W],de=V[X.materialIndex];if(de&&de.visible){let _e=v(T,de,w,b);T.onBeforeShadow(n,T,A,P,F,_e,X),n.renderBufferDirect(P,null,F,_e,T,X),T.onAfterShadow(n,T,A,P,F,_e,X)}}}else if(V.visible){let j=v(T,V,w,b);T.onBeforeShadow(n,T,A,P,F,j,null),n.renderBufferDirect(P,null,F,j,T,null),T.onAfterShadow(n,T,A,P,F,j,null)}}let z=T.children;for(let F=0,V=z.length;F<V;F++)x(z[F],A,P,w,b)}function R(T){T.target.removeEventListener("dispose",R);for(let P in c){let w=c[P],b=T.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var ny={[nl]:il,[sl]:al,[rl]:ll,[Ts]:ol,[il]:nl,[al]:sl,[ll]:rl,[ol]:Ts};function iy(n,e){function t(){let D=!1,me=new mt,Y=null,Q=new mt(0,0,0,0);return{setMask:function(ve){Y!==ve&&!D&&(n.colorMask(ve,ve,ve,ve),Y=ve)},setLocked:function(ve){D=ve},setClear:function(ve,ye,Ze,Et,Wt){Wt===!0&&(ve*=Et,ye*=Et,Ze*=Et),me.set(ve,ye,Ze,Et),Q.equals(me)===!1&&(n.clearColor(ve,ye,Ze,Et),Q.copy(me))},reset:function(){D=!1,Y=null,Q.set(-1,0,0,0)}}}function i(){let D=!1,me=!1,Y=null,Q=null,ve=null;return{setReversed:function(ye){if(me!==ye){let Ze=e.get("EXT_clip_control");me?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT);let Et=ve;ve=null,this.setClear(Et)}me=ye},getReversed:function(){return me},setTest:function(ye){ye?ce(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(ye){Y!==ye&&!D&&(n.depthMask(ye),Y=ye)},setFunc:function(ye){if(me&&(ye=ny[ye]),Q!==ye){switch(ye){case nl:n.depthFunc(n.NEVER);break;case il:n.depthFunc(n.ALWAYS);break;case sl:n.depthFunc(n.LESS);break;case Ts:n.depthFunc(n.LEQUAL);break;case rl:n.depthFunc(n.EQUAL);break;case ol:n.depthFunc(n.GEQUAL);break;case al:n.depthFunc(n.GREATER);break;case ll:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=ye}},setLocked:function(ye){D=ye},setClear:function(ye){ve!==ye&&(me&&(ye=1-ye),n.clearDepth(ye),ve=ye)},reset:function(){D=!1,Y=null,Q=null,ve=null,me=!1}}}function s(){let D=!1,me=null,Y=null,Q=null,ve=null,ye=null,Ze=null,Et=null,Wt=null;return{setTest:function(ft){D||(ft?ce(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(ft){me!==ft&&!D&&(n.stencilMask(ft),me=ft)},setFunc:function(ft,xn,Xn){(Y!==ft||Q!==xn||ve!==Xn)&&(n.stencilFunc(ft,xn,Xn),Y=ft,Q=xn,ve=Xn)},setOp:function(ft,xn,Xn){(ye!==ft||Ze!==xn||Et!==Xn)&&(n.stencilOp(ft,xn,Xn),ye=ft,Ze=xn,Et=Xn)},setLocked:function(ft){D=ft},setClear:function(ft){Wt!==ft&&(n.clearStencil(ft),Wt=ft)},reset:function(){D=!1,me=null,Y=null,Q=null,ve=null,ye=null,Ze=null,Et=null,Wt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,y=!1,m=null,p=null,M=null,v=null,x=null,R=null,T=null,A=new Ae(0,0,0),P=0,w=!1,b=null,L=null,z=null,F=null,V=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,se=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=se>=1):X.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=se>=2);let de=null,_e={},Ee=n.getParameter(n.SCISSOR_BOX),Ye=n.getParameter(n.VIEWPORT),ct=new mt().fromArray(Ee),$=new mt().fromArray(Ye);function oe(D,me,Y,Q){let ve=new Uint8Array(4),ye=n.createTexture();n.bindTexture(D,ye),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<Y;Ze++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(me+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ye}let Re={};Re[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(n.DEPTH_TEST),o.setFunc(Ts),ne(!1),Se(ah),ce(n.CULL_FACE),I(kn);function ce(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Oe(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function We(D,me){return u[D]!==me?(n.bindFramebuffer(D,me),u[D]=me,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=me),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=me),!0):!1}function Ve(D,me){let Y=f,Q=!1;if(D){Y=d.get(me),Y===void 0&&(Y=[],d.set(me,Y));let ve=D.textures;if(Y.length!==ve.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,Ze=ve.length;ye<Ze;ye++)Y[ye]=n.COLOR_ATTACHMENT0+ye;Y.length=ve.length,Q=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,Q=!0);Q&&n.drawBuffers(Y)}function st(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let ee={[zi]:n.FUNC_ADD,[Fd]:n.FUNC_SUBTRACT,[Bd]:n.FUNC_REVERSE_SUBTRACT};ee[Hd]=n.MIN,ee[zd]=n.MAX;let re={[Vd]:n.ZERO,[Gd]:n.ONE,[Wd]:n.SRC_COLOR,[el]:n.SRC_ALPHA,[Jd]:n.SRC_ALPHA_SATURATE,[Zd]:n.DST_COLOR,[Yd]:n.DST_ALPHA,[Xd]:n.ONE_MINUS_SRC_COLOR,[tl]:n.ONE_MINUS_SRC_ALPHA,[$d]:n.ONE_MINUS_DST_COLOR,[qd]:n.ONE_MINUS_DST_ALPHA,[Kd]:n.CONSTANT_COLOR,[jd]:n.ONE_MINUS_CONSTANT_COLOR,[Qd]:n.CONSTANT_ALPHA,[ef]:n.ONE_MINUS_CONSTANT_ALPHA};function I(D,me,Y,Q,ve,ye,Ze,Et,Wt,ft){if(D===kn){y===!0&&(Oe(n.BLEND),y=!1);return}if(y===!1&&(ce(n.BLEND),y=!0),D!==Od){if(D!==m||ft!==w){if((p!==zi||x!==zi)&&(n.blendEquation(n.FUNC_ADD),p=zi,x=zi),ft)switch(D){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case On:n.blendFunc(n.ONE,n.ONE);break;case lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ch:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case On:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ch:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,v=null,R=null,T=null,A.set(0,0,0),P=0,m=D,w=ft}return}ve=ve||me,ye=ye||Y,Ze=Ze||Q,(me!==p||ve!==x)&&(n.blendEquationSeparate(ee[me],ee[ve]),p=me,x=ve),(Y!==M||Q!==v||ye!==R||Ze!==T)&&(n.blendFuncSeparate(re[Y],re[Q],re[ye],re[Ze]),M=Y,v=Q,R=ye,T=Ze),(Et.equals(A)===!1||Wt!==P)&&(n.blendColor(Et.r,Et.g,Et.b,Wt),A.copy(Et),P=Wt),m=D,w=!1}function Ne(D,me){D.side===Dt?Oe(n.CULL_FACE):ce(n.CULL_FACE);let Y=D.side===Zt;me&&(Y=!Y),ne(Y),D.blending===Ms&&D.transparent===!1?I(kn):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Q=D.stencilWrite;a.setTest(Q),Q&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),He(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ne(D){b!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),b=D)}function Se(D){D!==Ud?(ce(n.CULL_FACE),D!==L&&(D===ah?n.cullFace(n.BACK):D===kd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),L=D}function he(D){D!==z&&(W&&n.lineWidth(D),z=D)}function He(D,me,Y){D?(ce(n.POLYGON_OFFSET_FILL),(F!==me||V!==Y)&&(n.polygonOffset(me,Y),F=me,V=Y)):Oe(n.POLYGON_OFFSET_FILL)}function Me(D){D?ce(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function E(D){D===void 0&&(D=n.TEXTURE0+j-1),de!==D&&(n.activeTexture(D),de=D)}function _(D,me,Y){Y===void 0&&(de===null?Y=n.TEXTURE0+j-1:Y=de);let Q=_e[Y];Q===void 0&&(Q={type:void 0,texture:void 0},_e[Y]=Q),(Q.type!==D||Q.texture!==me)&&(de!==Y&&(n.activeTexture(Y),de=Y),n.bindTexture(D,me||Re[D]),Q.type=D,Q.texture=me)}function O(){let D=_e[de];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ze(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ge(D){ct.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ct.copy(D))}function Te(D){$.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),$.copy(D))}function it(D,me){let Y=c.get(me);Y===void 0&&(Y=new WeakMap,c.set(me,Y));let Q=Y.get(D);Q===void 0&&(Q=n.getUniformBlockIndex(me,D.name),Y.set(D,Q))}function Ke(D,me){let Q=c.get(me).get(D);l.get(me)!==Q&&(n.uniformBlockBinding(me,Q,D.__bindingPointIndex),l.set(me,Q))}function gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},de=null,_e={},u={},d=new WeakMap,f=[],g=null,y=!1,m=null,p=null,M=null,v=null,x=null,R=null,T=null,A=new Ae(0,0,0),P=0,w=!1,b=null,L=null,z=null,F=null,V=null,ct.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Oe,bindFramebuffer:We,drawBuffers:Ve,useProgram:st,setBlending:I,setMaterial:Ne,setFlipSided:ne,setCullFace:Se,setLineWidth:he,setPolygonOffset:He,setScissorTest:Me,activeTexture:E,bindTexture:_,unbindTexture:O,compressedTexImage2D:q,compressedTexImage3D:te,texImage2D:we,texImage3D:ze,updateUBOMapping:it,uniformBlockBinding:Ke,texStorage2D:tt,texStorage3D:ie,texSubImage2D:Z,texSubImage3D:Ie,compressedTexSubImage2D:pe,compressedTexSubImage3D:be,scissor:Ge,viewport:Te,reset:gt}}function su(n,e,t,i){let s=sy(i);switch(t){case Su:return n*e;case Tu:return n*e;case Eu:return n*e*2;case Au:return n*e/s.components*s.byteLength;case Lc:return n*e/s.components*s.byteLength;case Ru:return n*e*2/s.components*s.byteLength;case Dc:return n*e*2/s.components*s.byteLength;case wu:return n*e*3/s.components*s.byteLength;case Sn:return n*e*4/s.components*s.byteLength;case Nc:return n*e*4/s.components*s.byteLength;case ho:case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fo:case po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dl:case pl:return Math.max(n,16)*Math.max(e,8)/4;case ul:case fl:return Math.max(n,8)*Math.max(e,8)/2;case ml:case gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Il:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case mo:case Ll:case Dl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Cu:case Nl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ul:case kl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sy(n){switch(n){case si:case _u:return{byteLength:1,components:1};case dr:case Mu:case An:return{byteLength:2,components:1};case Ic:case Pc:return{byteLength:2,components:4};case Xi:case Cc:case ei:return{byteLength:4,components:1};case bu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function ry(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new K,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return f?new OffscreenCanvas(E,_):vo("canvas")}function y(E,_,O){let q=1,te=Me(E);if((te.width>O||te.height>O)&&(q=O/Math.max(te.width,te.height)),q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Z=Math.floor(q*te.width),Ie=Math.floor(q*te.height);u===void 0&&(u=g(Z,Ie));let pe=_?g(Z,Ie):u;return pe.width=Z,pe.height=Ie,pe.getContext("2d").drawImage(E,0,0,Z,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Z+"x"+Ie+")."),pe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(E,_,O,q,te=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Z=_;if(_===n.RED&&(O===n.FLOAT&&(Z=n.R32F),O===n.HALF_FLOAT&&(Z=n.R16F),O===n.UNSIGNED_BYTE&&(Z=n.R8)),_===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.R8UI),O===n.UNSIGNED_SHORT&&(Z=n.R16UI),O===n.UNSIGNED_INT&&(Z=n.R32UI),O===n.BYTE&&(Z=n.R8I),O===n.SHORT&&(Z=n.R16I),O===n.INT&&(Z=n.R32I)),_===n.RG&&(O===n.FLOAT&&(Z=n.RG32F),O===n.HALF_FLOAT&&(Z=n.RG16F),O===n.UNSIGNED_BYTE&&(Z=n.RG8)),_===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.RG8UI),O===n.UNSIGNED_SHORT&&(Z=n.RG16UI),O===n.UNSIGNED_INT&&(Z=n.RG32UI),O===n.BYTE&&(Z=n.RG8I),O===n.SHORT&&(Z=n.RG16I),O===n.INT&&(Z=n.RG32I)),_===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),O===n.UNSIGNED_INT&&(Z=n.RGB32UI),O===n.BYTE&&(Z=n.RGB8I),O===n.SHORT&&(Z=n.RGB16I),O===n.INT&&(Z=n.RGB32I)),_===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),O===n.UNSIGNED_INT&&(Z=n.RGBA32UI),O===n.BYTE&&(Z=n.RGBA8I),O===n.SHORT&&(Z=n.RGBA16I),O===n.INT&&(Z=n.RGBA32I)),_===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),_===n.RGBA){let Ie=te?Vo:nt.getTransfer(q);O===n.FLOAT&&(Z=n.RGBA32F),O===n.HALF_FLOAT&&(Z=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Z=Ie===dt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(E,_){let O;return E?_===null||_===Xi||_===Rs?O=n.DEPTH24_STENCIL8:_===ei?O=n.DEPTH32F_STENCIL8:_===dr&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Xi||_===Rs?O=n.DEPTH_COMPONENT24:_===ei?O=n.DEPTH_COMPONENT32F:_===dr&&(O=n.DEPTH_COMPONENT16),O}function R(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==wn&&E.minFilter!==Un?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function T(E){let _=E.target;_.removeEventListener("dispose",T),P(_),_.isVideoTexture&&h.delete(_)}function A(E){let _=E.target;_.removeEventListener("dispose",A),b(_)}function P(E){let _=i.get(E);if(_.__webglInit===void 0)return;let O=E.source,q=d.get(O);if(q){let te=q[_.__cacheKey];te.usedTimes--,te.usedTimes===0&&w(E),Object.keys(q).length===0&&d.delete(O)}i.remove(E)}function w(E){let _=i.get(E);n.deleteTexture(_.__webglTexture);let O=E.source,q=d.get(O);delete q[_.__cacheKey],o.memory.textures--}function b(E){let _=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(_.__webglFramebuffer[q]))for(let te=0;te<_.__webglFramebuffer[q].length;te++)n.deleteFramebuffer(_.__webglFramebuffer[q][te]);else n.deleteFramebuffer(_.__webglFramebuffer[q]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[q])}else{if(Array.isArray(_.__webglFramebuffer))for(let q=0;q<_.__webglFramebuffer.length;q++)n.deleteFramebuffer(_.__webglFramebuffer[q]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let q=0;q<_.__webglColorRenderbuffer.length;q++)_.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let O=E.textures;for(let q=0,te=O.length;q<te;q++){let Z=i.get(O[q]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(O[q])}i.remove(E)}let L=0;function z(){L=0}function F(){let E=L;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),L+=1,E}function V(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function j(E,_){let O=i.get(E);if(E.isVideoTexture&&he(E),E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){let q=E.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(O,E,_);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+_)}function W(E,_){let O=i.get(E);if(E.version>0&&O.__version!==E.version){$(O,E,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+_)}function se(E,_){let O=i.get(E);if(E.version>0&&O.__version!==E.version){$(O,E,_);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+_)}function X(E,_){let O=i.get(E);if(E.version>0&&O.__version!==E.version){oe(O,E,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+_)}let de={[ur]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[hl]:n.MIRRORED_REPEAT},_e={[wn]:n.NEAREST,[rf]:n.NEAREST_MIPMAP_NEAREST,[kr]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[xa]:n.LINEAR_MIPMAP_NEAREST,[Wi]:n.LINEAR_MIPMAP_LINEAR},Ee={[cf]:n.NEVER,[mf]:n.ALWAYS,[hf]:n.LESS,[Pu]:n.LEQUAL,[uf]:n.EQUAL,[pf]:n.GEQUAL,[df]:n.GREATER,[ff]:n.NOTEQUAL};function Ye(E,_){if(_.type===ei&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Un||_.magFilter===xa||_.magFilter===kr||_.magFilter===Wi||_.minFilter===Un||_.minFilter===xa||_.minFilter===kr||_.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,de[_.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,de[_.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,de[_.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,_e[_.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,_e[_.minFilter]),_.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Ee[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===wn||_.minFilter!==kr&&_.minFilter!==Wi||_.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ct(E,_){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",T));let q=_.source,te=d.get(q);te===void 0&&(te={},d.set(q,te));let Z=V(_);if(Z!==E.__cacheKey){te[Z]===void 0&&(te[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),te[Z].usedTimes++;let Ie=te[E.__cacheKey];Ie!==void 0&&(te[E.__cacheKey].usedTimes--,Ie.usedTimes===0&&w(_)),E.__cacheKey=Z,E.__webglTexture=te[Z].texture}return O}function $(E,_,O){let q=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(q=n.TEXTURE_3D);let te=ct(E,_),Z=_.source;t.bindTexture(q,E.__webglTexture,n.TEXTURE0+O);let Ie=i.get(Z);if(Z.version!==Ie.__version||te===!0){t.activeTexture(n.TEXTURE0+O);let pe=nt.getPrimaries(nt.workingColorSpace),be=_.colorSpace===yi?null:nt.getPrimaries(_.colorSpace),tt=_.colorSpace===yi||pe===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ie=y(_.image,!1,s.maxTextureSize);ie=He(_,ie);let we=r.convert(_.format,_.colorSpace),ze=r.convert(_.type),Ge=v(_.internalFormat,we,ze,_.colorSpace,_.isVideoTexture);Ye(q,_);let Te,it=_.mipmaps,Ke=_.isVideoTexture!==!0,gt=Ie.__version===void 0||te===!0,D=Z.dataReady,me=R(_,ie);if(_.isDepthTexture)Ge=x(_.format===Cs,_.type),gt&&(Ke?t.texStorage2D(n.TEXTURE_2D,1,Ge,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Ge,ie.width,ie.height,0,we,ze,null));else if(_.isDataTexture)if(it.length>0){Ke&&gt&&t.texStorage2D(n.TEXTURE_2D,me,Ge,it[0].width,it[0].height);for(let Y=0,Q=it.length;Y<Q;Y++)Te=it[Y],Ke?D&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Te.width,Te.height,we,ze,Te.data):t.texImage2D(n.TEXTURE_2D,Y,Ge,Te.width,Te.height,0,we,ze,Te.data);_.generateMipmaps=!1}else Ke?(gt&&t.texStorage2D(n.TEXTURE_2D,me,Ge,ie.width,ie.height),D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie.width,ie.height,we,ze,ie.data)):t.texImage2D(n.TEXTURE_2D,0,Ge,ie.width,ie.height,0,we,ze,ie.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ke&&gt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Ge,it[0].width,it[0].height,ie.depth);for(let Y=0,Q=it.length;Y<Q;Y++)if(Te=it[Y],_.format!==Sn)if(we!==null)if(Ke){if(D)if(_.layerUpdates.size>0){let ve=su(Te.width,Te.height,_.format,_.type);for(let ye of _.layerUpdates){let Ze=Te.data.subarray(ye*ve/Te.data.BYTES_PER_ELEMENT,(ye+1)*ve/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,ye,Te.width,Te.height,1,we,Ze)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Te.width,Te.height,ie.depth,we,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Ge,Te.width,Te.height,ie.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Te.width,Te.height,ie.depth,we,ze,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,Ge,Te.width,Te.height,ie.depth,0,we,ze,Te.data)}else{Ke&&gt&&t.texStorage2D(n.TEXTURE_2D,me,Ge,it[0].width,it[0].height);for(let Y=0,Q=it.length;Y<Q;Y++)Te=it[Y],_.format!==Sn?we!==null?Ke?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,Te.width,Te.height,we,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,Ge,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?D&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Te.width,Te.height,we,ze,Te.data):t.texImage2D(n.TEXTURE_2D,Y,Ge,Te.width,Te.height,0,we,ze,Te.data)}else if(_.isDataArrayTexture)if(Ke){if(gt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Ge,ie.width,ie.height,ie.depth),D)if(_.layerUpdates.size>0){let Y=su(ie.width,ie.height,_.format,_.type);for(let Q of _.layerUpdates){let ve=ie.data.subarray(Q*Y/ie.data.BYTES_PER_ELEMENT,(Q+1)*Y/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,ie.width,ie.height,1,we,ze,ve)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,we,ze,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ge,ie.width,ie.height,ie.depth,0,we,ze,ie.data);else if(_.isData3DTexture)Ke?(gt&&t.texStorage3D(n.TEXTURE_3D,me,Ge,ie.width,ie.height,ie.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,we,ze,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Ge,ie.width,ie.height,ie.depth,0,we,ze,ie.data);else if(_.isFramebufferTexture){if(gt)if(Ke)t.texStorage2D(n.TEXTURE_2D,me,Ge,ie.width,ie.height);else{let Y=ie.width,Q=ie.height;for(let ve=0;ve<me;ve++)t.texImage2D(n.TEXTURE_2D,ve,Ge,Y,Q,0,we,ze,null),Y>>=1,Q>>=1}}else if(it.length>0){if(Ke&&gt){let Y=Me(it[0]);t.texStorage2D(n.TEXTURE_2D,me,Ge,Y.width,Y.height)}for(let Y=0,Q=it.length;Y<Q;Y++)Te=it[Y],Ke?D&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,we,ze,Te):t.texImage2D(n.TEXTURE_2D,Y,Ge,we,ze,Te);_.generateMipmaps=!1}else if(Ke){if(gt){let Y=Me(ie);t.texStorage2D(n.TEXTURE_2D,me,Ge,Y.width,Y.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,ze,ie)}else t.texImage2D(n.TEXTURE_2D,0,Ge,we,ze,ie);m(_)&&p(q),Ie.__version=Z.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function oe(E,_,O){if(_.image.length!==6)return;let q=ct(E,_),te=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+O);let Z=i.get(te);if(te.version!==Z.__version||q===!0){t.activeTexture(n.TEXTURE0+O);let Ie=nt.getPrimaries(nt.workingColorSpace),pe=_.colorSpace===yi?null:nt.getPrimaries(_.colorSpace),be=_.colorSpace===yi||Ie===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let tt=_.isCompressedTexture||_.image[0].isCompressedTexture,ie=_.image[0]&&_.image[0].isDataTexture,we=[];for(let Q=0;Q<6;Q++)!tt&&!ie?we[Q]=y(_.image[Q],!0,s.maxCubemapSize):we[Q]=ie?_.image[Q].image:_.image[Q],we[Q]=He(_,we[Q]);let ze=we[0],Ge=r.convert(_.format,_.colorSpace),Te=r.convert(_.type),it=v(_.internalFormat,Ge,Te,_.colorSpace),Ke=_.isVideoTexture!==!0,gt=Z.__version===void 0||q===!0,D=te.dataReady,me=R(_,ze);Ye(n.TEXTURE_CUBE_MAP,_);let Y;if(tt){Ke&&gt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,it,ze.width,ze.height);for(let Q=0;Q<6;Q++){Y=we[Q].mipmaps;for(let ve=0;ve<Y.length;ve++){let ye=Y[ve];_.format!==Sn?Ge!==null?Ke?D&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve,0,0,ye.width,ye.height,Ge,ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve,it,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve,0,0,ye.width,ye.height,Ge,Te,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve,it,ye.width,ye.height,0,Ge,Te,ye.data)}}}else{if(Y=_.mipmaps,Ke&&gt){Y.length>0&&me++;let Q=Me(we[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,it,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ie){Ke?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,we[Q].width,we[Q].height,Ge,Te,we[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,it,we[Q].width,we[Q].height,0,Ge,Te,we[Q].data);for(let ve=0;ve<Y.length;ve++){let Ze=Y[ve].image[Q].image;Ke?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve+1,0,0,Ze.width,Ze.height,Ge,Te,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve+1,it,Ze.width,Ze.height,0,Ge,Te,Ze.data)}}else{Ke?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ge,Te,we[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,it,Ge,Te,we[Q]);for(let ve=0;ve<Y.length;ve++){let ye=Y[ve];Ke?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve+1,0,0,Ge,Te,ye.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve+1,it,Ge,Te,ye.image[Q])}}}m(_)&&p(n.TEXTURE_CUBE_MAP),Z.__version=te.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function Re(E,_,O,q,te,Z){let Ie=r.convert(O.format,O.colorSpace),pe=r.convert(O.type),be=v(O.internalFormat,Ie,pe,O.colorSpace),tt=i.get(_),ie=i.get(O);if(ie.__renderTarget=_,!tt.__hasExternalTextures){let we=Math.max(1,_.width>>Z),ze=Math.max(1,_.height>>Z);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,Z,be,we,ze,_.depth,0,Ie,pe,null):t.texImage2D(te,Z,be,we,ze,0,Ie,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),Se(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,te,ie.__webglTexture,0,ne(_)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,te,ie.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(E,_,O){if(n.bindRenderbuffer(n.RENDERBUFFER,E),_.depthBuffer){let q=_.depthTexture,te=q&&q.isDepthTexture?q.type:null,Z=x(_.stencilBuffer,te),Ie=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=ne(_);Se(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,Z,_.width,_.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,Z,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Z,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,E)}else{let q=_.textures;for(let te=0;te<q.length;te++){let Z=q[te],Ie=r.convert(Z.format,Z.colorSpace),pe=r.convert(Z.type),be=v(Z.internalFormat,Ie,pe,Z.colorSpace),tt=ne(_);O&&Se(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,be,_.width,_.height):Se(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt,be,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,be,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(_.depthTexture);q.__renderTarget=_,(!q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),j(_.depthTexture,0);let te=q.__webglTexture,Z=ne(_);if(_.depthTexture.format===bs)Se(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(_.depthTexture.format===Cs)Se(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function We(E){let _=i.get(E),O=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let q=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),q){let te=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,q.removeEventListener("dispose",te)};q.addEventListener("dispose",te),_.__depthDisposeCallback=te}_.__boundDepthTexture=q}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Oe(_.__webglFramebuffer,E)}else if(O){_.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[q]),_.__webglDepthbuffer[q]===void 0)_.__webglDepthbuffer[q]=n.createRenderbuffer(),ce(_.__webglDepthbuffer[q],E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),ce(_.__webglDepthbuffer,E,!1);else{let q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(E,_,O){let q=i.get(E);_!==void 0&&Re(q.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&We(E)}function st(E){let _=E.texture,O=i.get(E),q=i.get(_);E.addEventListener("dispose",A);let te=E.textures,Z=E.isWebGLCubeRenderTarget===!0,Ie=te.length>1;if(Ie||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=_.version,o.memory.textures++),Z){O.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[pe]=[];for(let be=0;be<_.mipmaps.length;be++)O.__webglFramebuffer[pe][be]=n.createFramebuffer()}else O.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let pe=0;pe<_.mipmaps.length;pe++)O.__webglFramebuffer[pe]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let pe=0,be=te.length;pe<be;pe++){let tt=i.get(te[pe]);tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&Se(E)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let pe=0;pe<te.length;pe++){let be=te[pe];O.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[pe]);let tt=r.convert(be.format,be.colorSpace),ie=r.convert(be.type),we=v(be.internalFormat,tt,ie,be.colorSpace,E.isXRRenderTarget===!0),ze=ne(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,we,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,O.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Ye(n.TEXTURE_CUBE_MAP,_);for(let pe=0;pe<6;pe++)if(_.mipmaps&&_.mipmaps.length>0)for(let be=0;be<_.mipmaps.length;be++)Re(O.__webglFramebuffer[pe][be],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,be);else Re(O.__webglFramebuffer[pe],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(_)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let pe=0,be=te.length;pe<be;pe++){let tt=te[pe],ie=i.get(tt);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture),Ye(n.TEXTURE_2D,tt),Re(O.__webglFramebuffer,E,tt,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,0),m(tt)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(pe=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,q.__webglTexture),Ye(pe,_),_.mipmaps&&_.mipmaps.length>0)for(let be=0;be<_.mipmaps.length;be++)Re(O.__webglFramebuffer[be],E,_,n.COLOR_ATTACHMENT0,pe,be);else Re(O.__webglFramebuffer,E,_,n.COLOR_ATTACHMENT0,pe,0);m(_)&&p(pe),t.unbindTexture()}E.depthBuffer&&We(E)}function ee(E){let _=E.textures;for(let O=0,q=_.length;O<q;O++){let te=_[O];if(m(te)){let Z=M(E),Ie=i.get(te).__webglTexture;t.bindTexture(Z,Ie),p(Z),t.unbindTexture()}}}let re=[],I=[];function Ne(E){if(E.samples>0){if(Se(E)===!1){let _=E.textures,O=E.width,q=E.height,te=n.COLOR_BUFFER_BIT,Z=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(E),pe=_.length>1;if(pe)for(let be=0;be<_.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let be=0;be<_.length;be++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[be]);let tt=i.get(_[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,tt,0)}n.blitFramebuffer(0,0,O,q,0,0,O,q,te,n.NEAREST),l===!0&&(re.length=0,I.length=0,re.push(n.COLOR_ATTACHMENT0+be),E.depthBuffer&&E.resolveDepthBuffer===!1&&(re.push(Z),I.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let be=0;be<_.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[be]);let tt=i.get(_[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,tt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let _=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ne(E){return Math.min(s.maxSamples,E.samples)}function Se(E){let _=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function he(E){let _=o.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function He(E,_){let O=E.colorSpace,q=E.format,te=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==zs&&O!==yi&&(nt.getTransfer(O)===dt?(q!==Sn||te!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),_}function Me(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=z,this.setTexture2D=j,this.setTexture2DArray=W,this.setTexture3D=se,this.setTextureCube=X,this.rebindTextures=Ve,this.setupRenderTarget=st,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Se}function oy(n,e){function t(i,s=yi){let r,o=nt.getTransfer(s);if(i===si)return n.UNSIGNED_BYTE;if(i===Ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_u)return n.BYTE;if(i===Mu)return n.SHORT;if(i===dr)return n.UNSIGNED_SHORT;if(i===Cc)return n.INT;if(i===Xi)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===An)return n.HALF_FLOAT;if(i===Su)return n.ALPHA;if(i===wu)return n.RGB;if(i===Sn)return n.RGBA;if(i===Tu)return n.LUMINANCE;if(i===Eu)return n.LUMINANCE_ALPHA;if(i===bs)return n.DEPTH_COMPONENT;if(i===Cs)return n.DEPTH_STENCIL;if(i===Au)return n.RED;if(i===Lc)return n.RED_INTEGER;if(i===Ru)return n.RG;if(i===Dc)return n.RG_INTEGER;if(i===Nc)return n.RGBA_INTEGER;if(i===ho||i===uo||i===fo||i===po)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ul||i===dl||i===fl||i===pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ml||i===gl||i===yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ml||i===gl)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===xl||i===vl||i===_l||i===Ml||i===bl||i===Sl||i===wl||i===Tl||i===El||i===Al||i===Rl||i===Cl||i===Il||i===Pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===xl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_l)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ml)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===El)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Al)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Il)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mo||i===Ll||i===Dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===mo)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cu||i===Nl||i===Ul||i===kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===mo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var jl=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},lt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},ay={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ay)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ly=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cy=`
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

}`,Ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Nt({vertexShader:ly,fragmentShader:cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new Qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ec=class extends bi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,y=new Ql,m=t.getContextAttributes(),p=null,M=null,v=[],x=[],R=new K,T=null,A=new zt;A.viewport=new mt;let P=new zt;P.viewport=new mt;let w=[A,P],b=new jl,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let oe=v[$];return oe===void 0&&(oe=new ar,v[$]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function($){let oe=v[$];return oe===void 0&&(oe=new ar,v[$]=oe),oe.getGripSpace()},this.getHand=function($){let oe=v[$];return oe===void 0&&(oe=new ar,v[$]=oe),oe.getHandSpace()};function F($){let oe=x.indexOf($.inputSource);if(oe===-1)return;let Re=v[oe];Re!==void 0&&(Re.update($.inputSource,$.frame,c||o),Re.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let $=0;$<v.length;$++){let oe=x[$];oe!==null&&(x[$]=null,v[$].disconnect(oe))}L=null,z=null,y.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,ct.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){let oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Kt(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let oe=null,Re=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=m.stencil?Cs:bs,Re=m.stencil?Rs:Xi);let Oe={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Kt(d.textureWidth,d.textureHeight,{format:Sn,type:si,depthTexture:new Ao(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function j($){for(let oe=0;oe<$.removed.length;oe++){let Re=$.removed[oe],ce=x.indexOf(Re);ce>=0&&(x[ce]=null,v[ce].disconnect(Re))}for(let oe=0;oe<$.added.length;oe++){let Re=$.added[oe],ce=x.indexOf(Re);if(ce===-1){for(let We=0;We<v.length;We++)if(We>=x.length){x.push(Re),ce=We;break}else if(x[We]===null){x[We]=Re,ce=We;break}if(ce===-1)break}let Oe=v[ce];Oe&&Oe.connect(Re)}}let W=new C,se=new C;function X($,oe,Re){W.setFromMatrixPosition(oe.matrixWorld),se.setFromMatrixPosition(Re.matrixWorld);let ce=W.distanceTo(se),Oe=oe.projectionMatrix.elements,We=Re.projectionMatrix.elements,Ve=Oe[14]/(Oe[10]-1),st=Oe[14]/(Oe[10]+1),ee=(Oe[9]+1)/Oe[5],re=(Oe[9]-1)/Oe[5],I=(Oe[8]-1)/Oe[0],Ne=(We[8]+1)/We[0],ne=Ve*I,Se=Ve*Ne,he=ce/(-I+Ne),He=he*-I;if(oe.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(He),$.translateZ(he),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Oe[10]===-1)$.projectionMatrix.copy(oe.projectionMatrix),$.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Me=Ve+he,E=st+he,_=ne-He,O=Se+(ce-He),q=ee*st/E*Me,te=re*st/E*Me;$.projectionMatrix.makePerspective(_,O,q,te,Me,E),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function de($,oe){oe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(oe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let oe=$.near,Re=$.far;y.texture!==null&&(y.depthNear>0&&(oe=y.depthNear),y.depthFar>0&&(Re=y.depthFar)),b.near=P.near=A.near=oe,b.far=P.far=A.far=Re,(L!==b.near||z!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,z=b.far),A.layers.mask=$.layers.mask|2,P.layers.mask=$.layers.mask|4,b.layers.mask=A.layers.mask|P.layers.mask;let ce=$.parent,Oe=b.cameras;de(b,ce);for(let We=0;We<Oe.length;We++)de(Oe[We],ce);Oe.length===2?X(b,A,P):b.projectionMatrix.copy(A.projectionMatrix),_e($,b,ce)};function _e($,oe,Re){Re===null?$.matrix.copy(oe.matrixWorld):($.matrix.copy(Re.matrixWorld),$.matrix.invert(),$.matrix.multiply(oe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(oe.projectionMatrix),$.projectionMatrixInverse.copy(oe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=xo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let Ee=null;function Ye($,oe){if(h=oe.getViewerPose(c||o),g=oe,h!==null){let Re=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ce=!1;Re.length!==b.cameras.length&&(b.cameras.length=0,ce=!0);for(let We=0;We<Re.length;We++){let Ve=Re[We],st=null;if(f!==null)st=f.getViewport(Ve);else{let re=u.getViewSubImage(d,Ve);st=re.viewport,We===0&&(e.setRenderTargetTextures(M,re.colorTexture,d.ignoreDepthValues?void 0:re.depthStencilTexture),e.setRenderTarget(M))}let ee=w[We];ee===void 0&&(ee=new zt,ee.layers.enable(We),ee.viewport=new mt,w[We]=ee),ee.matrix.fromArray(Ve.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ve.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(st.x,st.y,st.width,st.height),We===0&&(b.matrix.copy(ee.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ce===!0&&b.cameras.push(ee)}let Oe=s.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")){let We=u.getDepthInformation(Re[0]);We&&We.isValid&&We.texture&&y.init(e,We,s.renderState)}}for(let Re=0;Re<v.length;Re++){let ce=x[Re],Oe=v[Re];ce!==null&&Oe!==void 0&&Oe.update(ce,oe,c||o)}Ee&&Ee($,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),g=null}let ct=new Uu;ct.setAnimationLoop(Ye),this.setAnimationLoop=function($){Ee=$},this.dispose=function(){}}},Bi=new Fn,hy=new _t;function uy(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Nu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),v=M.envMap,x=M.envMapRotation;v&&(m.envMap.value=v,Bi.copy(x),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),m.envMapRotation.value.setFromMatrix4(hy.makeRotationFromEuler(Bi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function dy(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let x=v.program;i.uniformBlockBinding(M,x)}function c(M,v){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));let R=v.program;i.updateUBOMapping(M,R);let T=e.render.frame;r[M.id]!==T&&(d(M),r[M.id]=T)}function h(M){let v=u();M.__bindingPointIndex=v;let x=n.createBuffer(),R=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,R,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=s[M.id],x=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,A=x.length;T<A;T++){let P=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,b=P.length;w<b;w++){let L=P[w];if(f(L,T,w,R)===!0){let z=L.__offset,F=Array.isArray(L.value)?L.value:[L.value],V=0;for(let j=0;j<F.length;j++){let W=F[j],se=y(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,z+V,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,V),V+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,v,x,R){let T=M.value,A=v+"_"+x;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{let P=R[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return R[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(M){let v=M.uniforms,x=0,R=16;for(let A=0,P=v.length;A<P;A++){let w=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,L=w.length;b<L;b++){let z=w[b],F=Array.isArray(z.value)?z.value:[z.value];for(let V=0,j=F.length;V<j;V++){let W=F[V],se=y(W),X=x%R,de=X%se.boundary,_e=X+de;x+=de,_e!==0&&R-_e<se.storage&&(x+=R-_e),z.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=se.storage}}}let T=x%R;return T>0&&(x+=R-T),M.__size=x,M.__cache={},this}function y(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ro=class{constructor(e={}){let{canvas:t=yf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qt,this.toneMapping=vi,this.toneMappingExposure=1;let x=this,R=!1,T=0,A=0,P=null,w=-1,b=null,L=new mt,z=new mt,F=null,V=new Ae(0),j=0,W=t.width,se=t.height,X=1,de=null,_e=null,Ee=new mt(0,0,W,se),Ye=new mt(0,0,W,se),ct=!1,$=new mr,oe=!1,Re=!1,ce=new _t,Oe=new _t,We=new C,Ve=new mt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function re(){return P===null?X:1}let I=i;function Ne(S,N){return t.getContext(S,N)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bc}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ye,!1),I===null){let N="webgl2";if(I=Ne(N,S),I===null)throw Ne(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ne,Se,he,He,Me,E,_,O,q,te,Z,Ie,pe,be,tt,ie,we,ze,Ge,Te,it,Ke,gt,D;function me(){ne=new R0(I),ne.init(),Ke=new oy(I,ne),Se=new b0(I,ne,e,Ke),he=new iy(I,ne),Se.reverseDepthBuffer&&d&&he.buffers.depth.setReversed(!0),He=new P0(I),Me=new Wg,E=new ry(I,ne,he,Me,Se,Ke,He),_=new w0(x),O=new A0(x),q=new Ff(I),gt=new _0(I,q),te=new C0(I,q,He,gt),Z=new D0(I,te,q,He),Ge=new L0(I,Se,E),ie=new S0(Me),Ie=new Gg(x,_,O,ne,Se,gt,ie),pe=new uy(x,Me),be=new Yg,tt=new jg(ne),ze=new v0(x,_,O,he,Z,f,l),we=new ty(x,Z,Se),D=new dy(I,He,Se,he),Te=new M0(I,ne,He),it=new I0(I,ne,He),He.programs=Ie.programs,x.capabilities=Se,x.extensions=ne,x.properties=Me,x.renderLists=be,x.shadowMap=we,x.state=he,x.info=He}me();let Y=new ec(x,I);this.xr=Y,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let S=ne.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ne.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(S){S!==void 0&&(X=S,this.setSize(W,se,!1))},this.getSize=function(S){return S.set(W,se)},this.setSize=function(S,N,B=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,se=N,t.width=Math.floor(S*X),t.height=Math.floor(N*X),B===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(W*X,se*X).floor()},this.setDrawingBufferSize=function(S,N,B){W=S,se=N,X=B,t.width=Math.floor(S*B),t.height=Math.floor(N*B),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(Ee)},this.setViewport=function(S,N,B,H){S.isVector4?Ee.set(S.x,S.y,S.z,S.w):Ee.set(S,N,B,H),he.viewport(L.copy(Ee).multiplyScalar(X).round())},this.getScissor=function(S){return S.copy(Ye)},this.setScissor=function(S,N,B,H){S.isVector4?Ye.set(S.x,S.y,S.z,S.w):Ye.set(S,N,B,H),he.scissor(z.copy(Ye).multiplyScalar(X).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(S){he.setScissorTest(ct=S)},this.setOpaqueSort=function(S){de=S},this.setTransparentSort=function(S){_e=S},this.getClearColor=function(S){return S.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(S=!0,N=!0,B=!0){let H=0;if(S){let U=!1;if(P!==null){let ae=P.texture.format;U=ae===Nc||ae===Dc||ae===Lc}if(U){let ae=P.texture.type,xe=ae===si||ae===Xi||ae===dr||ae===Rs||ae===Ic||ae===Pc,Pe=ze.getClearColor(),Le=ze.getClearAlpha(),Xe=Pe.r,$e=Pe.g,De=Pe.b;xe?(g[0]=Xe,g[1]=$e,g[2]=De,g[3]=Le,I.clearBufferuiv(I.COLOR,0,g)):(y[0]=Xe,y[1]=$e,y[2]=De,y[3]=Le,I.clearBufferiv(I.COLOR,0,y))}else H|=I.COLOR_BUFFER_BIT}N&&(H|=I.DEPTH_BUFFER_BIT),B&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),be.dispose(),tt.dispose(),Me.dispose(),_.dispose(),O.dispose(),Z.dispose(),gt.dispose(),D.dispose(),Ie.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Qc),Y.removeEventListener("sessionend",eh),Di.stop()};function Q(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let S=He.autoReset,N=we.enabled,B=we.autoUpdate,H=we.needsUpdate,U=we.type;me(),He.autoReset=S,we.enabled=N,we.autoUpdate=B,we.needsUpdate=H,we.type=U}function ye(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ze(S){let N=S.target;N.removeEventListener("dispose",Ze),Et(N)}function Et(S){Wt(S),Me.remove(S)}function Wt(S){let N=Me.get(S).programs;N!==void 0&&(N.forEach(function(B){Ie.releaseProgram(B)}),S.isShaderMaterial&&Ie.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,B,H,U,ae){N===null&&(N=st);let xe=U.isMesh&&U.matrixWorld.determinant()<0,Pe=Ld(S,N,B,H,U);he.setMaterial(H,xe);let Le=B.index,Xe=1;if(H.wireframe===!0){if(Le=te.getWireframeAttribute(B),Le===void 0)return;Xe=2}let $e=B.drawRange,De=B.attributes.position,ot=$e.start*Xe,yt=($e.start+$e.count)*Xe;ae!==null&&(ot=Math.max(ot,ae.start*Xe),yt=Math.min(yt,(ae.start+ae.count)*Xe)),Le!==null?(ot=Math.max(ot,0),yt=Math.min(yt,Le.count)):De!=null&&(ot=Math.max(ot,0),yt=Math.min(yt,De.count));let xt=yt-ot;if(xt<0||xt===1/0)return;gt.setup(U,H,Pe,B,Le);let jt,ht=Te;if(Le!==null&&(jt=q.get(Le),ht=it,ht.setIndex(jt)),U.isMesh)H.wireframe===!0?(he.setLineWidth(H.wireframeLinewidth*re()),ht.setMode(I.LINES)):ht.setMode(I.TRIANGLES);else if(U.isLine){let Ue=H.linewidth;Ue===void 0&&(Ue=1),he.setLineWidth(Ue*re()),U.isLineSegments?ht.setMode(I.LINES):U.isLineLoop?ht.setMode(I.LINE_LOOP):ht.setMode(I.LINE_STRIP)}else U.isPoints?ht.setMode(I.POINTS):U.isSprite&&ht.setMode(I.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ht.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))ht.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Ue=U._multiDrawStarts,Yn=U._multiDrawCounts,ut=U._multiDrawCount,vn=Le?q.get(Le).bytesPerElement:1,es=Me.get(H).currentProgram.getUniforms();for(let en=0;en<ut;en++)es.setValue(I,"_gl_DrawID",en),ht.render(Ue[en]/vn,Yn[en])}else if(U.isInstancedMesh)ht.renderInstances(ot,xt,U.count);else if(B.isInstancedBufferGeometry){let Ue=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Yn=Math.min(B.instanceCount,Ue);ht.renderInstances(ot,xt,Yn)}else ht.render(ot,xt)};function ft(S,N,B){S.transparent===!0&&S.side===Dt&&S.forceSinglePass===!1?(S.side=Zt,S.needsUpdate=!0,Ur(S,N,B),S.side=Mi,S.needsUpdate=!0,Ur(S,N,B),S.side=Dt):Ur(S,N,B)}this.compile=function(S,N,B=null){B===null&&(B=S),p=tt.get(B),p.init(N),v.push(p),B.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),S!==B&&S.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let H=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ae=U.material;if(ae)if(Array.isArray(ae))for(let xe=0;xe<ae.length;xe++){let Pe=ae[xe];ft(Pe,B,U),H.add(Pe)}else ft(ae,B,U),H.add(ae)}),v.pop(),p=null,H},this.compileAsync=function(S,N,B=null){let H=this.compile(S,N,B);return new Promise(U=>{function ae(){if(H.forEach(function(xe){Me.get(xe).currentProgram.isReady()&&H.delete(xe)}),H.size===0){U(S);return}setTimeout(ae,10)}ne.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let xn=null;function Xn(S){xn&&xn(S)}function Qc(){Di.stop()}function eh(){Di.start()}let Di=new Uu;Di.setAnimationLoop(Xn),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(S){xn=S,Y.setAnimationLoop(S),S===null?Di.stop():Di.start()},Y.addEventListener("sessionstart",Qc),Y.addEventListener("sessionend",eh),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,N,P),p=tt.get(S,v.length),p.init(N),v.push(p),Oe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(Oe),Re=this.localClippingEnabled,oe=ie.init(this.clippingPlanes,Re),m=be.get(S,M.length),m.init(),M.push(m),Y.enabled===!0&&Y.isPresenting===!0){let ae=x.xr.getDepthSensingMesh();ae!==null&&ya(ae,N,-1/0,x.sortObjects)}ya(S,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(de,_e),ee=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ee&&ze.addToRenderList(m,S),this.info.render.frame++,oe===!0&&ie.beginShadows();let B=p.state.shadowsArray;we.render(B,S,N),oe===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,U=m.transmissive;if(p.setupLights(),N.isArrayCamera){let ae=N.cameras;if(U.length>0)for(let xe=0,Pe=ae.length;xe<Pe;xe++){let Le=ae[xe];nh(H,U,S,Le)}ee&&ze.render(S);for(let xe=0,Pe=ae.length;xe<Pe;xe++){let Le=ae[xe];th(m,S,Le,Le.viewport)}}else U.length>0&&nh(H,U,S,N),ee&&ze.render(S),th(m,S,N);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,N),gt.resetDefaultState(),w=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],oe===!0&&ie.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ya(S,N,B,H){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)B=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$.intersectsSprite(S)){H&&Ve.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Oe);let xe=Z.update(S),Pe=S.material;Pe.visible&&m.push(S,xe,Pe,B,Ve.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$.intersectsObject(S))){let xe=Z.update(S),Pe=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ve.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ve.copy(xe.boundingSphere.center)),Ve.applyMatrix4(S.matrixWorld).applyMatrix4(Oe)),Array.isArray(Pe)){let Le=xe.groups;for(let Xe=0,$e=Le.length;Xe<$e;Xe++){let De=Le[Xe],ot=Pe[De.materialIndex];ot&&ot.visible&&m.push(S,xe,ot,B,Ve.z,De)}}else Pe.visible&&m.push(S,xe,Pe,B,Ve.z,null)}}let ae=S.children;for(let xe=0,Pe=ae.length;xe<Pe;xe++)ya(ae[xe],N,B,H)}function th(S,N,B,H){let U=S.opaque,ae=S.transmissive,xe=S.transparent;p.setupLightsView(B),oe===!0&&ie.setGlobalState(x.clippingPlanes,B),H&&he.viewport(L.copy(H)),U.length>0&&Nr(U,N,B),ae.length>0&&Nr(ae,N,B),xe.length>0&&Nr(xe,N,B),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function nh(S,N,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Kt(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?An:si,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let ae=p.state.transmissionRenderTarget[H.id],xe=H.viewport||L;ae.setSize(xe.z,xe.w);let Pe=x.getRenderTarget();x.setRenderTarget(ae),x.getClearColor(V),j=x.getClearAlpha(),j<1&&x.setClearColor(16777215,.5),x.clear(),ee&&ze.render(B);let Le=x.toneMapping;x.toneMapping=vi;let Xe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),oe===!0&&ie.setGlobalState(x.clippingPlanes,H),Nr(S,B,H),E.updateMultisampleRenderTarget(ae),E.updateRenderTargetMipmap(ae),ne.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let De=0,ot=N.length;De<ot;De++){let yt=N[De],xt=yt.object,jt=yt.geometry,ht=yt.material,Ue=yt.group;if(ht.side===Dt&&xt.layers.test(H.layers)){let Yn=ht.side;ht.side=Zt,ht.needsUpdate=!0,ih(xt,B,H,jt,ht,Ue),ht.side=Yn,ht.needsUpdate=!0,$e=!0}}$e===!0&&(E.updateMultisampleRenderTarget(ae),E.updateRenderTargetMipmap(ae))}x.setRenderTarget(Pe),x.setClearColor(V,j),Xe!==void 0&&(H.viewport=Xe),x.toneMapping=Le}function Nr(S,N,B){let H=N.isScene===!0?N.overrideMaterial:null;for(let U=0,ae=S.length;U<ae;U++){let xe=S[U],Pe=xe.object,Le=xe.geometry,Xe=H===null?xe.material:H,$e=xe.group;Pe.layers.test(B.layers)&&ih(Pe,N,B,Le,Xe,$e)}}function ih(S,N,B,H,U,ae){S.onBeforeRender(x,N,B,H,U,ae),S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(x,N,B,H,S,ae),U.transparent===!0&&U.side===Dt&&U.forceSinglePass===!1?(U.side=Zt,U.needsUpdate=!0,x.renderBufferDirect(B,N,H,U,S,ae),U.side=Mi,U.needsUpdate=!0,x.renderBufferDirect(B,N,H,U,S,ae),U.side=Dt):x.renderBufferDirect(B,N,H,U,S,ae),S.onAfterRender(x,N,B,H,U,ae)}function Ur(S,N,B){N.isScene!==!0&&(N=st);let H=Me.get(S),U=p.state.lights,ae=p.state.shadowsArray,xe=U.state.version,Pe=Ie.getParameters(S,U.state,ae,N,B),Le=Ie.getProgramCacheKey(Pe),Xe=H.programs;H.environment=S.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(S.isMeshStandardMaterial?O:_).get(S.envMap||H.environment),H.envMapRotation=H.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Xe===void 0&&(S.addEventListener("dispose",Ze),Xe=new Map,H.programs=Xe);let $e=Xe.get(Le);if($e!==void 0){if(H.currentProgram===$e&&H.lightsStateVersion===xe)return rh(S,Pe),$e}else Pe.uniforms=Ie.getUniforms(S),S.onBeforeCompile(Pe,x),$e=Ie.acquireProgram(Pe,Le),Xe.set(Le,$e),H.uniforms=Pe.uniforms;let De=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(De.clippingPlanes=ie.uniform),rh(S,Pe),H.needsLights=Nd(S),H.lightsStateVersion=xe,H.needsLights&&(De.ambientLightColor.value=U.state.ambient,De.lightProbe.value=U.state.probe,De.directionalLights.value=U.state.directional,De.directionalLightShadows.value=U.state.directionalShadow,De.spotLights.value=U.state.spot,De.spotLightShadows.value=U.state.spotShadow,De.rectAreaLights.value=U.state.rectArea,De.ltc_1.value=U.state.rectAreaLTC1,De.ltc_2.value=U.state.rectAreaLTC2,De.pointLights.value=U.state.point,De.pointLightShadows.value=U.state.pointShadow,De.hemisphereLights.value=U.state.hemi,De.directionalShadowMap.value=U.state.directionalShadowMap,De.directionalShadowMatrix.value=U.state.directionalShadowMatrix,De.spotShadowMap.value=U.state.spotShadowMap,De.spotLightMatrix.value=U.state.spotLightMatrix,De.spotLightMap.value=U.state.spotLightMap,De.pointShadowMap.value=U.state.pointShadowMap,De.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=$e,H.uniformsList=null,$e}function sh(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=ws.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function rh(S,N){let B=Me.get(S);B.outputColorSpace=N.outputColorSpace,B.batching=N.batching,B.batchingColor=N.batchingColor,B.instancing=N.instancing,B.instancingColor=N.instancingColor,B.instancingMorph=N.instancingMorph,B.skinning=N.skinning,B.morphTargets=N.morphTargets,B.morphNormals=N.morphNormals,B.morphColors=N.morphColors,B.morphTargetsCount=N.morphTargetsCount,B.numClippingPlanes=N.numClippingPlanes,B.numIntersection=N.numClipIntersection,B.vertexAlphas=N.vertexAlphas,B.vertexTangents=N.vertexTangents,B.toneMapping=N.toneMapping}function Ld(S,N,B,H,U){N.isScene!==!0&&(N=st),E.resetTextureUnits();let ae=N.fog,xe=H.isMeshStandardMaterial?N.environment:null,Pe=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:zs,Le=(H.isMeshStandardMaterial?O:_).get(H.envMap||xe),Xe=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,$e=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),De=!!B.morphAttributes.position,ot=!!B.morphAttributes.normal,yt=!!B.morphAttributes.color,xt=vi;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(xt=x.toneMapping);let jt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ht=jt!==void 0?jt.length:0,Ue=Me.get(H),Yn=p.state.lights;if(oe===!0&&(Re===!0||S!==b)){let fn=S===b&&H.id===w;ie.setState(H,S,fn)}let ut=!1;H.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Yn.state.version||Ue.outputColorSpace!==Pe||U.isBatchedMesh&&Ue.batching===!1||!U.isBatchedMesh&&Ue.batching===!0||U.isBatchedMesh&&Ue.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ue.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ue.instancing===!1||!U.isInstancedMesh&&Ue.instancing===!0||U.isSkinnedMesh&&Ue.skinning===!1||!U.isSkinnedMesh&&Ue.skinning===!0||U.isInstancedMesh&&Ue.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ue.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ue.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ue.instancingMorph===!1&&U.morphTexture!==null||Ue.envMap!==Le||H.fog===!0&&Ue.fog!==ae||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ie.numPlanes||Ue.numIntersection!==ie.numIntersection)||Ue.vertexAlphas!==Xe||Ue.vertexTangents!==$e||Ue.morphTargets!==De||Ue.morphNormals!==ot||Ue.morphColors!==yt||Ue.toneMapping!==xt||Ue.morphTargetsCount!==ht)&&(ut=!0):(ut=!0,Ue.__version=H.version);let vn=Ue.currentProgram;ut===!0&&(vn=Ur(H,N,U));let es=!1,en=!1,$s=!1,vt=vn.getUniforms(),Ln=Ue.uniforms;if(he.useProgram(vn.program)&&(es=!0,en=!0,$s=!0),H.id!==w&&(w=H.id,en=!0),es||b!==S){he.buffers.depth.getReversed()?(ce.copy(S.projectionMatrix),vf(ce),_f(ce),vt.setValue(I,"projectionMatrix",ce)):vt.setValue(I,"projectionMatrix",S.projectionMatrix),vt.setValue(I,"viewMatrix",S.matrixWorldInverse);let ci=vt.map.cameraPosition;ci!==void 0&&ci.setValue(I,We.setFromMatrixPosition(S.matrixWorld)),Se.logarithmicDepthBuffer&&vt.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&vt.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,en=!0,$s=!0)}if(U.isSkinnedMesh){vt.setOptional(I,U,"bindMatrix"),vt.setOptional(I,U,"bindMatrixInverse");let fn=U.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),vt.setValue(I,"boneTexture",fn.boneTexture,E))}U.isBatchedMesh&&(vt.setOptional(I,U,"batchingTexture"),vt.setValue(I,"batchingTexture",U._matricesTexture,E),vt.setOptional(I,U,"batchingIdTexture"),vt.setValue(I,"batchingIdTexture",U._indirectTexture,E),vt.setOptional(I,U,"batchingColorTexture"),U._colorsTexture!==null&&vt.setValue(I,"batchingColorTexture",U._colorsTexture,E));let Js=B.morphAttributes;if((Js.position!==void 0||Js.normal!==void 0||Js.color!==void 0)&&Ge.update(U,B,vn),(en||Ue.receiveShadow!==U.receiveShadow)&&(Ue.receiveShadow=U.receiveShadow,vt.setValue(I,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Ln.envMap.value=Le,Ln.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(Ln.envMapIntensity.value=N.environmentIntensity),en&&(vt.setValue(I,"toneMappingExposure",x.toneMappingExposure),Ue.needsLights&&Dd(Ln,$s),ae&&H.fog===!0&&pe.refreshFogUniforms(Ln,ae),pe.refreshMaterialUniforms(Ln,H,X,se,p.state.transmissionRenderTarget[S.id]),ws.upload(I,sh(Ue),Ln,E)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ws.upload(I,sh(Ue),Ln,E),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&vt.setValue(I,"center",U.center),vt.setValue(I,"modelViewMatrix",U.modelViewMatrix),vt.setValue(I,"normalMatrix",U.normalMatrix),vt.setValue(I,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let fn=H.uniformsGroups;for(let ci=0,hi=fn.length;ci<hi;ci++){let oh=fn[ci];D.update(oh,vn),D.bind(oh,vn)}}return vn}function Dd(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Nd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,N,B){Me.get(S.texture).__webglTexture=N,Me.get(S.depthTexture).__webglTexture=B;let H=Me.get(S);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=B===void 0,H.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){let B=Me.get(S);B.__webglFramebuffer=N,B.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,B=0){P=S,T=N,A=B;let H=!0,U=null,ae=!1,xe=!1;if(S){let Le=Me.get(S);if(Le.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(I.FRAMEBUFFER,null),H=!1;else if(Le.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(Le.__hasExternalTextures)E.rebindTextures(S,Me.get(S.texture).__webglTexture,Me.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let De=S.depthTexture;if(Le.__boundDepthTexture!==De){if(De!==null&&Me.has(De)&&(S.width!==De.image.width||S.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}let Xe=S.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(xe=!0);let $e=Me.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray($e[N])?U=$e[N][B]:U=$e[N],ae=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?U=Me.get(S).__webglMultisampledFramebuffer:Array.isArray($e)?U=$e[B]:U=$e,L.copy(S.viewport),z.copy(S.scissor),F=S.scissorTest}else L.copy(Ee).multiplyScalar(X).floor(),z.copy(Ye).multiplyScalar(X).floor(),F=ct;if(he.bindFramebuffer(I.FRAMEBUFFER,U)&&H&&he.drawBuffers(S,U),he.viewport(L),he.scissor(z),he.setScissorTest(F),ae){let Le=Me.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,Le.__webglTexture,B)}else if(xe){let Le=Me.get(S.texture),Xe=N||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Le.__webglTexture,B||0,Xe)}w=-1},this.readRenderTargetPixels=function(S,N,B,H,U,ae,xe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Me.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Pe=Pe[xe]),Pe){he.bindFramebuffer(I.FRAMEBUFFER,Pe);try{let Le=S.texture,Xe=Le.format,$e=Le.type;if(!Se.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-H&&B>=0&&B<=S.height-U&&I.readPixels(N,B,H,U,Ke.convert(Xe),Ke.convert($e),ae)}finally{let Le=P!==null?Me.get(P).__webglFramebuffer:null;he.bindFramebuffer(I.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(S,N,B,H,U,ae,xe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Me.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Pe=Pe[xe]),Pe){let Le=S.texture,Xe=Le.format,$e=Le.type;if(!Se.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-H&&B>=0&&B<=S.height-U){he.bindFramebuffer(I.FRAMEBUFFER,Pe);let De=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,De),I.bufferData(I.PIXEL_PACK_BUFFER,ae.byteLength,I.STREAM_READ),I.readPixels(N,B,H,U,Ke.convert(Xe),Ke.convert($e),0);let ot=P!==null?Me.get(P).__webglFramebuffer:null;he.bindFramebuffer(I.FRAMEBUFFER,ot);let yt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await xf(I,yt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,De),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ae),I.deleteBuffer(De),I.deleteSync(yt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,B=0){S.isTexture!==!0&&(rr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);let H=Math.pow(2,-B),U=Math.floor(S.image.width*H),ae=Math.floor(S.image.height*H),xe=N!==null?N.x:0,Pe=N!==null?N.y:0;E.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,B,0,0,xe,Pe,U,ae),he.unbindTexture()},this.copyTextureToTexture=function(S,N,B=null,H=null,U=0){S.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,S=arguments[1],N=arguments[2],U=arguments[3]||0,B=null);let ae,xe,Pe,Le,Xe,$e,De,ot,yt,xt=S.isCompressedTexture?S.mipmaps[U]:S.image;B!==null?(ae=B.max.x-B.min.x,xe=B.max.y-B.min.y,Pe=B.isBox3?B.max.z-B.min.z:1,Le=B.min.x,Xe=B.min.y,$e=B.isBox3?B.min.z:0):(ae=xt.width,xe=xt.height,Pe=xt.depth||1,Le=0,Xe=0,$e=0),H!==null?(De=H.x,ot=H.y,yt=H.z):(De=0,ot=0,yt=0);let jt=Ke.convert(N.format),ht=Ke.convert(N.type),Ue;N.isData3DTexture?(E.setTexture3D(N,0),Ue=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(E.setTexture2DArray(N,0),Ue=I.TEXTURE_2D_ARRAY):(E.setTexture2D(N,0),Ue=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let Yn=I.getParameter(I.UNPACK_ROW_LENGTH),ut=I.getParameter(I.UNPACK_IMAGE_HEIGHT),vn=I.getParameter(I.UNPACK_SKIP_PIXELS),es=I.getParameter(I.UNPACK_SKIP_ROWS),en=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,xt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Le),I.pixelStorei(I.UNPACK_SKIP_ROWS,Xe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,$e);let $s=S.isDataArrayTexture||S.isData3DTexture,vt=N.isDataArrayTexture||N.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Ln=Me.get(S),Js=Me.get(N),fn=Me.get(Ln.__renderTarget),ci=Me.get(Js.__renderTarget);he.bindFramebuffer(I.READ_FRAMEBUFFER,fn.__webglFramebuffer),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let hi=0;hi<Pe;hi++)$s&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Me.get(S).__webglTexture,U,$e+hi),S.isDepthTexture?(vt&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Me.get(N).__webglTexture,U,yt+hi),I.blitFramebuffer(Le,Xe,ae,xe,De,ot,ae,xe,I.DEPTH_BUFFER_BIT,I.NEAREST)):vt?I.copyTexSubImage3D(Ue,U,De,ot,yt+hi,Le,Xe,ae,xe):I.copyTexSubImage2D(Ue,U,De,ot,yt+hi,Le,Xe,ae,xe);he.bindFramebuffer(I.READ_FRAMEBUFFER,null),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else vt?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(Ue,U,De,ot,yt,ae,xe,Pe,jt,ht,xt.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Ue,U,De,ot,yt,ae,xe,Pe,jt,xt.data):I.texSubImage3D(Ue,U,De,ot,yt,ae,xe,Pe,jt,ht,xt):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,U,De,ot,ae,xe,jt,ht,xt.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,U,De,ot,xt.width,xt.height,jt,xt.data):I.texSubImage2D(I.TEXTURE_2D,U,De,ot,ae,xe,jt,ht,xt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Yn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ut),I.pixelStorei(I.UNPACK_SKIP_PIXELS,vn),I.pixelStorei(I.UNPACK_SKIP_ROWS,es),I.pixelStorei(I.UNPACK_SKIP_IMAGES,en),U===0&&N.generateMipmaps&&I.generateMipmap(Ue),he.unbindTexture()},this.copyTextureToTexture3D=function(S,N,B=null,H=null,U=0){return S.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,H=arguments[1]||null,S=arguments[2],N=arguments[3],U=arguments[4]||0),rr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,B,H,U)},this.initRenderTarget=function(S){Me.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),he.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,he.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}},gr=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ds=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},tc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fl,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$t=new C,Co=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Nn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Nn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Nn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Nn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Nn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},qi=class extends wi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ms,tr=new C,gs=new C,ys=new C,xs=new K,nr=new K,Hu=new _t,io=new C,ir=new C,so=new C,ru=new K,Za=new K,ou=new K,Ns=class extends At{constructor(e=new qi){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new It;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new tc(t,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new Co(i,3,0,!1)),ms.setAttribute("uv",new Co(i,2,3,!1))}this.geometry=ms,this.material=e,this.center=new K(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),Hu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-ys.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ro(io.set(-.5,-.5,0),ys,o,gs,s,r),ro(ir.set(.5,-.5,0),ys,o,gs,s,r),ro(so.set(.5,.5,0),ys,o,gs,s,r),ru.set(0,0),Za.set(1,0),ou.set(1,1);let a=e.ray.intersectTriangle(io,ir,so,!1,tr);if(a===null&&(ro(ir.set(-.5,.5,0),ys,o,gs,s,r),Za.set(0,1),a=e.ray.intersectTriangle(io,so,ir,!1,tr),a===null))return;let l=e.ray.origin.distanceTo(tr);l<e.near||l>e.far||t.push({distance:l,point:tr.clone(),uv:xi.getInterpolation(tr,io,ir,so,ru,Za,ou,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ro(n,e,t,i,s,r){xs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(nr.x=r*xs.x-s*xs.y,nr.y=s*xs.x+r*xs.y):nr.copy(xs),n.copy(e),n.x+=nr.x,n.y+=nr.y,n.applyMatrix4(Hu)}var Bn=class extends rn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new K:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new C,s=[],r=[],o=[],a=new C,l=new _t;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Bt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Bt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},yr=class extends mn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new K){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nc=class extends yr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kc(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var oo=new C,$a=new kc,Ja=new kc,Ka=new kc,Ti=class extends mn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(oo.subVectors(s[0],s[1]).add(s[0]),c=oo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(oo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=oo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),$a.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,y,m),Ja.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,y,m),Ka.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&($a.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ja.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ka.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set($a.calc(l),Ja.calc(l),Ka.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function au(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function fy(n,e){let t=1-n;return t*t*e}function py(n,e){return 2*(1-n)*n*e}function my(n,e){return n*n*e}function lr(n,e,t,i){return fy(n,e)+py(n,t)+my(n,i)}function gy(n,e){let t=1-n;return t*t*t*e}function yy(n,e){let t=1-n;return 3*t*t*n*e}function xy(n,e){return 3*(1-n)*n*n*e}function vy(n,e){return n*n*n*e}function cr(n,e,t,i,s){return gy(n,e)+yy(n,t)+xy(n,i)+vy(n,s)}var Io=class extends mn{constructor(e=new K,t=new K,i=new K,s=new K){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new K){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(cr(e,s.x,r.x,o.x,a.x),cr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends mn{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(cr(e,s.x,r.x,o.x,a.x),cr(e,s.y,r.y,o.y,a.y),cr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Po=class extends mn{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new K){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends mn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends mn{constructor(e=new K,t=new K,i=new K){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new K){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(lr(e,s.x,r.x,o.x),lr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends mn{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(lr(e,s.x,r.x,o.x),lr(e,s.y,r.y,o.y),lr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Us=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new K){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(au(a,l.x,c.x,h.x,u.x),au(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new K().fromArray(s))}return this}},No=Object.freeze({__proto__:null,ArcCurve:nc,CatmullRomCurve3:Ti,CubicBezierCurve:Io,CubicBezierCurve3:ic,EllipseCurve:yr,LineCurve:Po,LineCurve3:sc,QuadraticBezierCurve:Lo,QuadraticBezierCurve3:Do,SplineCurve:Us}),rc=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new No[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new No[s.type]().fromJSON(s))}return this}},Zi=class extends rc{constructor(e){super(),this.type="Path",this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Po(this.currentPoint.clone(),new K(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Lo(this.currentPoint.clone(),new K(e,t),new K(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Io(this.currentPoint.clone(),new K(e,t),new K(i,s),new K(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Us(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new yr(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xr=class n extends It{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Bt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new C,d=new K,f=new C,g=new C,y=new C,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let M=0;M<=t;M++){let v=i+M*h*s,x=Math.sin(v),R=Math.cos(v);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*x,u.y=e[T].y,u.z=e[T].x*R,o.push(u.x,u.y,u.z),d.x=M/t,d.y=T/(e.length-1),a.push(d.x,d.y);let A=l[3*T+0]*x,P=l[3*T+1],w=l[3*T+0]*R;c.push(A,P,w)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let x=v+M*e.length,R=x,T=x+e.length,A=x+e.length+1,P=x+1;r.push(R,T,P),r.push(A,P,T)}this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("uv",new qe(a,2)),this.setAttribute("normal",new qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ri=class n extends xr{constructor(e=1,t=1,i=4,s=8){let r=new Zi;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Uo=class n extends It{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new C,h=new K;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(a,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ot=class n extends It{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],m=i/2,p=0;M(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(f,2));function M(){let x=new C,R=new C,T=0,A=(t-e)/i;for(let P=0;P<=r;P++){let w=[],b=P/r,L=b*(t-e)+e;for(let z=0;z<=s;z++){let F=z/s,V=F*l+a,j=Math.sin(V),W=Math.cos(V);R.x=L*j,R.y=-b*i+m,R.z=L*W,u.push(R.x,R.y,R.z),x.set(j,A,W).normalize(),d.push(x.x,x.y,x.z),f.push(F,1-b),w.push(g++)}y.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let b=y[w][P],L=y[w+1][P],z=y[w+1][P+1],F=y[w][P+1];(e>0||w!==0)&&(h.push(b,L,F),T+=3),(t>0||w!==r-1)&&(h.push(L,z,F),T+=3)}c.addGroup(p,T,0),p+=T}function v(x){let R=g,T=new K,A=new C,P=0,w=x===!0?e:t,b=x===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let L=g;for(let z=0;z<=s;z++){let V=z/s*l+a,j=Math.cos(V),W=Math.sin(V);A.x=w*W,A.y=m*b,A.z=w*j,u.push(A.x,A.y,A.z),d.push(0,b,0),T.x=j*.5+.5,T.y=W*.5*b+.5,f.push(T.x,T.y),g++}for(let z=0;z<s;z++){let F=R+z,V=L+z;x===!0?h.push(V,V+1,F):h.push(V+1,V,F),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},on=class n extends Ot{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hn=class extends Zi{constructor(e){super(e),this.uuid=ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Zi().fromJSON(s))}return this}},_y={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=zu(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(i&&(r=Ty(n,e,r,t)),n.length>80*t){a=c=n[0],l=h=n[1];for(let g=t;g<s;g+=t)u=n[g],d=n[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return vr(r,o,t,a,l,f,0),o}};function zu(n,e,t,i,s){let r,o;if(s===ky(n,e,t,i)>0)for(r=e;r<t;r+=i)o=lu(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=lu(r,n[r],n[r+1],o);return o&&Wo(o,o.next)&&(Mr(o),o=o.next),o}function $i(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Wo(t,t.next)||St(t.prev,t,t.next)===0)){if(Mr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function vr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Iy(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?by(n,i,s,r):My(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Mr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Sy($i(n),e,t),vr(n,e,t,i,s,r,2)):o===2&&wy(n,e,t,i,s,r):vr($i(n),e,t,i,s,r,1);break}}}function My(n){let e=n.prev,t=n,i=n.next;if(St(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&_s(s,a,r,l,o,c,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function by(n,e,t,i){let s=n.prev,r=n,o=n.next;if(St(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,y=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=oc(f,g,e,t,i),M=oc(y,m,e,t,i),v=n.prevZ,x=n.nextZ;for(;v&&v.z>=p&&x&&x.z<=M;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&_s(a,h,l,u,c,d,v.x,v.y)&&St(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&_s(a,h,l,u,c,d,x.x,x.y)&&St(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&_s(a,h,l,u,c,d,v.x,v.y)&&St(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&_s(a,h,l,u,c,d,x.x,x.y)&&St(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Sy(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Wo(s,r)&&Vu(s,i,i.next,r)&&_r(s,r)&&_r(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Mr(i),Mr(i.next),i=n=r),i=i.next}while(i!==n);return $i(i)}function wy(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dy(o,a)){let l=Gu(o,a);o=$i(o,o.next),l=$i(l,l.next),vr(o,e,t,i,s,r,0),vr(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Ty(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=zu(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Ly(c));for(s.sort(Ey),r=0;r<s.length;r++)t=Ay(s[r],t);return t}function Ey(n,e){return n.x-e.x}function Ay(n,e){let t=Ry(n,e);if(!t)return e;let i=Gu(t,n);return $i(i,i.next),$i(t,t.next)}function Ry(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&_s(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),_r(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Cy(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Cy(n,e){return St(n.prev,n,e.prev)<0&&St(e.next,n,n.next)<0}function Iy(n,e,t,i){let s=n;do s.z===0&&(s.z=oc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Py(s)}function Py(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function oc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ly(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function _s(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Dy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Ny(n,e)&&(_r(n,e)&&_r(e,n)&&Uy(n,e)&&(St(n.prev,n,e.prev)||St(n,e.prev,e))||Wo(n,e)&&St(n.prev,n,n.next)>0&&St(e.prev,e,e.next)>0)}function St(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Wo(n,e){return n.x===e.x&&n.y===e.y}function Vu(n,e,t,i){let s=lo(St(n,e,t)),r=lo(St(n,e,i)),o=lo(St(t,i,n)),a=lo(St(t,i,e));return!!(s!==r&&o!==a||s===0&&ao(n,t,e)||r===0&&ao(n,i,e)||o===0&&ao(t,n,i)||a===0&&ao(t,e,i))}function ao(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function lo(n){return n>0?1:n<0?-1:0}function Ny(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Vu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function _r(n,e){return St(n.prev,n,n.next)<0?St(n,e,n.next)>=0&&St(n,n.prev,e)>=0:St(n,e,n.prev)<0||St(n,n.next,e)<0}function Uy(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Gu(n,e){let t=new ac(n.i,n.x,n.y),i=new ac(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function lu(n,e,t,i){let s=new ac(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Mr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ac(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ky(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var _i=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];cu(e),hu(i,e);let o=e.length;t.forEach(cu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,hu(i,t[l]);let a=_y.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function cu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function hu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ks=class n extends It{constructor(e=new Hn([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Oy,v,x=!1,R,T,A,P;p&&(v=p.getSpacedPoints(h),x=!0,d=!1,R=p.computeFrenetFrames(h,!1),T=new C,A=new C,P=new C),d||(m=0,f=0,g=0,y=0);let w=a.extractPoints(c),b=w.shape,L=w.holes;if(!_i.isClockWise(b)){b=b.reverse();for(let ee=0,re=L.length;ee<re;ee++){let I=L[ee];_i.isClockWise(I)&&(L[ee]=I.reverse())}}let F=_i.triangulateShape(b,L),V=b;for(let ee=0,re=L.length;ee<re;ee++){let I=L[ee];b=b.concat(I)}function j(ee,re,I){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(re,I)}let W=b.length,se=F.length;function X(ee,re,I){let Ne,ne,Se,he=ee.x-re.x,He=ee.y-re.y,Me=I.x-ee.x,E=I.y-ee.y,_=he*he+He*He,O=he*E-He*Me;if(Math.abs(O)>Number.EPSILON){let q=Math.sqrt(_),te=Math.sqrt(Me*Me+E*E),Z=re.x-He/q,Ie=re.y+he/q,pe=I.x-E/te,be=I.y+Me/te,tt=((pe-Z)*E-(be-Ie)*Me)/(he*E-He*Me);Ne=Z+he*tt-ee.x,ne=Ie+He*tt-ee.y;let ie=Ne*Ne+ne*ne;if(ie<=2)return new K(Ne,ne);Se=Math.sqrt(ie/2)}else{let q=!1;he>Number.EPSILON?Me>Number.EPSILON&&(q=!0):he<-Number.EPSILON?Me<-Number.EPSILON&&(q=!0):Math.sign(He)===Math.sign(E)&&(q=!0),q?(Ne=-He,ne=he,Se=Math.sqrt(_)):(Ne=he,ne=He,Se=Math.sqrt(_/2))}return new K(Ne/Se,ne/Se)}let de=[];for(let ee=0,re=V.length,I=re-1,Ne=ee+1;ee<re;ee++,I++,Ne++)I===re&&(I=0),Ne===re&&(Ne=0),de[ee]=X(V[ee],V[I],V[Ne]);let _e=[],Ee,Ye=de.concat();for(let ee=0,re=L.length;ee<re;ee++){let I=L[ee];Ee=[];for(let Ne=0,ne=I.length,Se=ne-1,he=Ne+1;Ne<ne;Ne++,Se++,he++)Se===ne&&(Se=0),he===ne&&(he=0),Ee[Ne]=X(I[Ne],I[Se],I[he]);_e.push(Ee),Ye=Ye.concat(Ee)}for(let ee=0;ee<m;ee++){let re=ee/m,I=f*Math.cos(re*Math.PI/2),Ne=g*Math.sin(re*Math.PI/2)+y;for(let ne=0,Se=V.length;ne<Se;ne++){let he=j(V[ne],de[ne],Ne);ce(he.x,he.y,-I)}for(let ne=0,Se=L.length;ne<Se;ne++){let he=L[ne];Ee=_e[ne];for(let He=0,Me=he.length;He<Me;He++){let E=j(he[He],Ee[He],Ne);ce(E.x,E.y,-I)}}}let ct=g+y;for(let ee=0;ee<W;ee++){let re=d?j(b[ee],Ye[ee],ct):b[ee];x?(A.copy(R.normals[0]).multiplyScalar(re.x),T.copy(R.binormals[0]).multiplyScalar(re.y),P.copy(v[0]).add(A).add(T),ce(P.x,P.y,P.z)):ce(re.x,re.y,0)}for(let ee=1;ee<=h;ee++)for(let re=0;re<W;re++){let I=d?j(b[re],Ye[re],ct):b[re];x?(A.copy(R.normals[ee]).multiplyScalar(I.x),T.copy(R.binormals[ee]).multiplyScalar(I.y),P.copy(v[ee]).add(A).add(T),ce(P.x,P.y,P.z)):ce(I.x,I.y,u/h*ee)}for(let ee=m-1;ee>=0;ee--){let re=ee/m,I=f*Math.cos(re*Math.PI/2),Ne=g*Math.sin(re*Math.PI/2)+y;for(let ne=0,Se=V.length;ne<Se;ne++){let he=j(V[ne],de[ne],Ne);ce(he.x,he.y,u+I)}for(let ne=0,Se=L.length;ne<Se;ne++){let he=L[ne];Ee=_e[ne];for(let He=0,Me=he.length;He<Me;He++){let E=j(he[He],Ee[He],Ne);x?ce(E.x,E.y+v[h-1].y,v[h-1].x+I):ce(E.x,E.y,u+I)}}}$(),oe();function $(){let ee=s.length/3;if(d){let re=0,I=W*re;for(let Ne=0;Ne<se;Ne++){let ne=F[Ne];Oe(ne[2]+I,ne[1]+I,ne[0]+I)}re=h+m*2,I=W*re;for(let Ne=0;Ne<se;Ne++){let ne=F[Ne];Oe(ne[0]+I,ne[1]+I,ne[2]+I)}}else{for(let re=0;re<se;re++){let I=F[re];Oe(I[2],I[1],I[0])}for(let re=0;re<se;re++){let I=F[re];Oe(I[0]+W*h,I[1]+W*h,I[2]+W*h)}}i.addGroup(ee,s.length/3-ee,0)}function oe(){let ee=s.length/3,re=0;Re(V,re),re+=V.length;for(let I=0,Ne=L.length;I<Ne;I++){let ne=L[I];Re(ne,re),re+=ne.length}i.addGroup(ee,s.length/3-ee,1)}function Re(ee,re){let I=ee.length;for(;--I>=0;){let Ne=I,ne=I-1;ne<0&&(ne=ee.length-1);for(let Se=0,he=h+m*2;Se<he;Se++){let He=W*Se,Me=W*(Se+1),E=re+Ne+He,_=re+ne+He,O=re+ne+Me,q=re+Ne+Me;We(E,_,O,q)}}}function ce(ee,re,I){l.push(ee),l.push(re),l.push(I)}function Oe(ee,re,I){Ve(ee),Ve(re),Ve(I);let Ne=s.length/3,ne=M.generateTopUV(i,s,Ne-3,Ne-2,Ne-1);st(ne[0]),st(ne[1]),st(ne[2])}function We(ee,re,I,Ne){Ve(ee),Ve(re),Ve(Ne),Ve(re),Ve(I),Ve(Ne);let ne=s.length/3,Se=M.generateSideWallUV(i,s,ne-6,ne-3,ne-2,ne-1);st(Se[0]),st(Se[1]),st(Se[3]),st(Se[1]),st(Se[2]),st(Se[3])}function Ve(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function st(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Fy(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new No[s.type]().fromJSON(s)),new n(i,e.options)}},Oy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new K(r,o),new K(a,l),new K(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new K(o,1-l),new K(c,1-u),new K(d,1-g),new K(y,1-p)]:[new K(a,1-l),new K(h,1-u),new K(f,1-g),new K(m,1-p)]}};function Fy(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ko=class n extends It{constructor(e=new Hn([new K(0,.5),new K(-.5,-.5),new K(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(r,3)),this.setAttribute("uv",new qe(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;_i.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let M=g[m];_i.isClockWise(M)===!0&&(g[m]=M.reverse())}let y=_i.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){let M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=y.length;m<p;m++){let M=y[m],v=M[0]+u,x=M[1]+u,R=M[2]+u;i.push(v,x,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return By(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function By(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var an=class n extends It{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new C,d=new C,f=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let M=[],v=p/i,x=0;p===0&&o===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){let T=R/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(T+x,1-v),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){let v=h[p][M+1],x=h[p][M],R=h[p+1][M],T=h[p+1][M+1];(p!==0||o>0)&&f.push(v,x,T),(p!==i-1||l<Math.PI)&&f.push(x,R,T)}this.setIndex(f),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vt=class n extends It{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new C,u=new C,d=new C;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let y=g/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let y=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(y,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Os=class n extends It{constructor(e=new Do(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new K,h=new C,u=[],d=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(f,2));function y(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),M(),p()}function m(v){h=e.getPointAt(v/t,h);let x=o.normals[v],R=o.binormals[v];for(let T=0;T<=s;T++){let A=T/s*Math.PI*2,P=Math.sin(A),w=-Math.cos(A);l.x=w*x.x+P*R.x,l.y=w*x.y+P*R.y,l.z=w*x.z+P*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let x=1;x<=s;x++){let R=(s+1)*(v-1)+(x-1),T=(s+1)*v+(x-1),A=(s+1)*v+x,P=(s+1)*(v-1)+x;g.push(R,T,P),g.push(T,A,P)}}function M(){for(let v=0;v<=t;v++)for(let x=0;x<=s;x++)c.x=v/t,c.y=x/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new No[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Oo=class extends Nt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Be=class extends wi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Iu,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ln=class extends Be{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function co(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Hy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uh:r=e,a=2*t-i;break;case dh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uh:o=e,l=2*i-t;break;case dh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,M=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*y+.5*g,x=f*m-f*y;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+M*o[c+R]+v*o[l+R]+x*o[u+R];return r}},cc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},hc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=co(t,this.TimeBufferType),this.values=co(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:co(e.times,Array),values:co(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case go:t=this.InterpolantFactoryMethodDiscrete;break;case Ol:t=this.InterpolantFactoryMethodLinear;break;case va:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return va}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Hy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===va,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let y=t[u+g];if(y!==t[d+g]||y!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Ol;var Ji=class extends Tn{constructor(e,t,i){super(e,t,i)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=go;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends Tn{};uc.prototype.ValueTypeName="color";var dc=class extends Tn{};dc.prototype.ValueTypeName="number";var fc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Si.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fo=class extends Tn{InterpolantFactoryMethodLinear(e){return new fc(this.times,this.values,this.getValueSize(),e)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Tn{constructor(e,t,i){super(e,t,i)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=go;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends Tn{};pc.prototype.ValueTypeName="vector";var mc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},zy=new mc,gc=class{constructor(e){this.manager=e!==void 0?e:zy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},br=class extends Bs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ja=new _t,uu=new C,du=new C,Sr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(uu),du.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(du),t.updateMatrixWorld(),ja.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ja),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ja)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yc=class extends Sr{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=xo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ei=class extends Bs{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},fu=new _t,sr=new C,Qa=new C,xc=class extends Sr{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new K(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),sr.setFromMatrixPosition(e.matrixWorld),i.position.copy(sr),Qa.copy(i.position),Qa.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Qa),i.updateMatrixWorld(),s.makeTranslation(-sr.x,-sr.y,-sr.z),fu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fu)}},En=class extends Bs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new xc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},vc=class extends Sr{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bo=class extends Bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new vc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Hs=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=pu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function pu(){return performance.now()}var Oc="\\[\\]\\.:\\/",Vy=new RegExp("["+Oc+"]","g"),Fc="[^"+Oc+"]",Gy="[^"+Oc.replace("\\.","")+"]",Wy=/((?:WC+[\/:])*)/.source.replace("WC",Fc),Xy=/(WCOD+)?/.source.replace("WCOD",Gy),Yy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),qy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),Zy=new RegExp("^"+Wy+Xy+Yy+qy+"$"),$y=["material","materials","bones","map"],_c=class{constructor(e,t,i){let s=i||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vy,"")}static parseTrackName(e){let t=Zy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$y.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=_c;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cx=new Float32Array(1);var mu=new _t,Ho=class{constructor(e,t,i=0,s=1/0){this.ray=new bo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mu),this}intersectObject(e,t=!0,i=[]){return Mc(e,this,i,t),i.sort(gu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Mc(e[s],this,i,t);return i.sort(gu),i}};function gu(n,e){return n.distance-e.distance}function Mc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Mc(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bc);var Xo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var cn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Jy=new Ps(-1,1,1,-1,0,1),Bc=class extends It{constructor(){super(),this.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qe([0,2,0,0,2,0],2))}},Ky=new Bc,Ri=class{constructor(e){this._mesh=new ke(Ky,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Jy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Gs=class extends cn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Nt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ai.clone(e.uniforms),this.material=new Nt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ri(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Tr=class extends cn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Yo=class extends cn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var qo=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new K);this._width=i.width,this._height=i.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gs(Xo),this.copyPass.material.blending=kn,this.clock=new Hs}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Tr!==void 0&&(o instanceof Tr?i=!0:o instanceof Yo&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new K);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Zo=class extends cn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ae}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Wu={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ae(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ws=class n extends cn{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new K(e.x,e.y):new K(256,256),this.clearColor=new Ae(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Kt(r,o,{type:An}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Kt(r,o,{type:An});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Kt(r,o,{type:An});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Wu;this.highPassUniforms=Ai.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Nt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new K(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Xo;this.copyUniforms=Ai.clone(h.uniforms),this.blendMaterial=new Nt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:On,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ae,this.oldClearAlpha=1,this.basic=new wt,this.fsQuad=new Ri(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new K(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Nt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new K(.5,.5)},direction:{value:new K(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Nt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Ws.BlurDirectionX=new K(1,0);Ws.BlurDirectionY=new K(0,1);var Xu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var $o=class extends cn{constructor(){super();let e=Xu;this.uniforms=Ai.clone(e.uniforms),this.material=new Oo({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ri(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nt.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===wc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Tc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ec?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ac?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Rc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Jo=class extends Ds{constructor(){super();let e=new Ht;e.deleteAttribute("uv");let t=new Be({side:Zt}),i=new Be,s=new En(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ke(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ke(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new ke(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new ke(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new ke(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new ke(e,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new ke(e,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new ke(e,Xs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new ke(e,Xs(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new ke(e,Xs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let y=new ke(e,Xs(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let m=new ke(e,Xs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new ke(e,Xs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Xs(n){let e=new wt;return e.color.setScalar(n),e}function gn(n){let e=n>>>0;return function(){e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Ci=(n,e,t)=>n<e?e:n>t?t:n,Ko=(n,e,t)=>n+(e-n)*t,Yu=n=>n*n*(3-2*n),ji=(n,e,t,i)=>Ko(n,e,1-Math.exp(-t*i));function Hc(n,e){let t=e-n;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function Er(n,e){let t=gn(n),i=new Float32Array(e*e);for(let r=0;r<i.length;r++)i[r]=t();let s=(r,o)=>i[(o%e+e)%e*e+(r%e+e)%e];return function(r,o){let a=Math.floor(r),l=Math.floor(o),c=r-a,h=o-l,u=Yu(c),d=Yu(h),f=s(a,l),g=s(a+1,l),y=s(a,l+1),m=s(a+1,l+1);return Ko(Ko(f,g,u),Ko(y,m,u),d)}}function zc(n,e,t,i=4){let s=0,r=.5,o=1,a=0;for(let l=0;l<i;l++)s+=n(e*o,t*o)*r,a+=r,r*=.5,o*=2;return s/a}function Ar(n,e){return e[Math.floor(n()*e.length)]}var Vc=new Map,$u=4;function Ju(n){$u=n}function Rn(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function Cn(n,{repeat:e=!0,srgb:t=!0}={}){let i=new Bn(n);return e&&(i.wrapS=i.wrapT=ur),t&&(i.colorSpace=qt),i.anisotropy=$u,i.needsUpdate=!0,i}function In(n,e){return Vc.has(n)||Vc.set(n,e()),Vc.get(n)}var jy=n=>new Ae(n);function hn(n,e,t,i,s=.35,r=8,o=0){let a=n.getImageData(0,0,e,t),l=a.data,c=Er(i,r),h=Er(i+7,r*4);for(let u=0;u<t;u++)for(let d=0;d<e;d++){let f=(u*e+d)*4,g=d/e*r,y=u/t*r,m=zc(c,g,y,4),p=h(d/e*r*4,u/t*r*4),M=1-s*Math.max(0,m-.35)*1.8-(p>.82?.12:0);o&&(M-=o*Math.pow(u/t,6)),l[f]*=M,l[f+1]*=M*.98,l[f+2]*=M*.95}n.putImageData(a,0,0)}function Rr(n){let e="wall:"+JSON.stringify(n);return In(e,()=>{let{base:t="#c9b37a",alt:i="#b59c5c",wains:s="#5b3b2a",motif:r="stripes",seed:o=1,trim:a="#3a2418",panel:l=!0}=n,c=512,h=1024,u=Rn(c,h),d=u.getContext("2d");d.fillStyle=t,d.fillRect(0,0,c,h);let f=gn(o);if(d.save(),d.beginPath(),d.rect(0,0,c,h*.68),d.clip(),d.fillStyle=i,d.strokeStyle=i,r==="stripes")for(let g=0;g<c;g+=64)d.fillRect(g,0,26,h);else if(r==="suns"||r==="stars"||r==="moons"||r==="dots"||r==="hearts")for(let g=40;g<h*.7;g+=128)for(let y=0;y<c+64;y+=128){let m=(g/128|0)%2?64:0;Qy(d,r,y+m,g,26,i)}else if(r==="diamond"){d.lineWidth=6;for(let g=-h;g<c+h;g+=64)d.beginPath(),d.moveTo(g,0),d.lineTo(g+h,h),d.stroke(),d.beginPath(),d.moveTo(g,0),d.lineTo(g-h,h),d.stroke()}else if(r==="tiles"){d.fillStyle=i;for(let g=0;g<h;g+=64)for(let y=0;y<c;y+=64)d.fillRect(y+2,g+2,60,60);d.fillStyle=t}else if(r==="bricks")for(let g=0;g<h;g+=48){let y=(g/48|0)%2?64:0;for(let m=-128;m<c;m+=128)d.fillStyle=f()>.5?i:t,d.fillRect(m+y+3,g+3,122,42)}else if(r==="pipes")for(let g=20;g<c;g+=170){let y=d.createLinearGradient(g,0,g+40,0);y.addColorStop(0,"#222"),y.addColorStop(.5,i),y.addColorStop(1,"#111"),d.fillStyle=y,d.fillRect(g,0,40,h)}if(d.restore(),l){d.fillStyle=s,d.fillRect(0,h*.68,c,h*.32),d.strokeStyle="rgba(0,0,0,0.45)",d.lineWidth=6;for(let g=16;g<c;g+=128)d.strokeRect(g,h*.72,96,h*.22);d.strokeStyle="rgba(255,255,255,0.08)",d.lineWidth=2;for(let g=16;g<c;g+=128)d.strokeRect(g+4,h*.72+4,96,h*.22);d.fillStyle=a,d.fillRect(0,h*.665,c,18),d.fillRect(0,h-28,c,28)}d.fillStyle=a,d.fillRect(0,0,c,10);for(let g=0;g<6;g++){let y=f()*c,m=100+f()*500,p=d.createLinearGradient(0,0,0,m);p.addColorStop(0,"rgba(40,30,10,0.35)"),p.addColorStop(1,"rgba(40,30,10,0)"),d.fillStyle=p,d.fillRect(y,0,6+f()*18,m)}return hn(d,c,h,o+11,.45,8,.4),Cn(u)})}function Qy(n,e,t,i,s,r){if(n.save(),n.translate(t,i),n.fillStyle=r,n.strokeStyle=r,n.lineWidth=4,e==="suns"){n.beginPath(),n.arc(0,0,s*.6,0,Math.PI*2),n.fill();for(let o=0;o<10;o++){let a=o/10*Math.PI*2;n.beginPath(),n.moveTo(Math.cos(a)*s*.75,Math.sin(a)*s*.75),n.lineTo(Math.cos(a)*s*1.2,Math.sin(a)*s*1.2),n.stroke()}}else if(e==="stars"){n.beginPath();for(let o=0;o<10;o++){let a=o/10*Math.PI*2-Math.PI/2,l=o%2?s*.45:s;n.lineTo(Math.cos(a)*l,Math.sin(a)*l)}n.closePath(),n.fill()}else e==="moons"?(n.beginPath(),n.arc(0,0,s,0,Math.PI*2),n.fill(),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(s*.45,-s*.2,s*.85,0,Math.PI*2),n.fill()):e==="dots"?(n.beginPath(),n.arc(0,0,s*.5,0,Math.PI*2),n.fill()):e==="hearts"&&(n.beginPath(),n.moveTo(0,s*.7),n.bezierCurveTo(-s*1.4,-s*.2,-s*.5,-s*1.1,0,-s*.35),n.bezierCurveTo(s*.5,-s*1.1,s*1.4,-s*.2,0,s*.7),n.fill());n.restore()}function Ii(n,e={}){let t="floor:"+n+JSON.stringify(e);return In(t,()=>{let r=Rn(512,512),o=r.getContext("2d"),a=e.seed||3,l=gn(a);if(n==="checker"){let c=e.a||"#d8d2c0",h=e.b||"#2a2a2e";for(let u=0;u<4;u++)for(let d=0;d<4;d++)o.fillStyle=(d+u)%2?c:h,o.fillRect(d*128,u*128,128,128);o.strokeStyle="rgba(0,0,0,0.5)",o.lineWidth=3;for(let u=0;u<=4;u++)o.beginPath(),o.moveTo(u*128,0),o.lineTo(u*128,512),o.stroke(),o.beginPath(),o.moveTo(0,u*128),o.lineTo(512,u*128),o.stroke();hn(o,512,512,a,.5,4)}else if(n==="carpet"){o.fillStyle=e.a||"#3b1f4a",o.fillRect(0,0,512,512);let c=e.cols||["#f2c14e","#3fa7d6","#e85d75","#59cd90"];for(let h=0;h<70;h++){o.fillStyle=c[h%c.length];let u=l()*512,d=l()*512,f=8+l()*16;o.save(),o.translate(u,d),o.rotate(l()*6);let g=h%4;g===0?(o.beginPath(),o.arc(0,0,f*.6,0,7),o.fill()):g===1?o.fillRect(-f/2,-f/6,f,f/3):g===2?(o.beginPath(),o.moveTo(0,-f/2),o.lineTo(f/2,f/2),o.lineTo(-f/2,f/2),o.fill()):(o.lineWidth=3,o.strokeStyle=o.fillStyle,o.beginPath(),o.arc(0,0,f*.6,0,3),o.stroke()),o.restore()}hn(o,512,512,a,.55,8),qu(o,512,512,a,22)}else if(n==="wood"){let c=jy(e.a||"#6b4426");for(let h=0;h<8;h++){let u=c.clone().offsetHSL(0,0,(l()-.5)*.08);o.fillStyle="#"+u.getHexString(),o.fillRect(0,h*64,512,64),o.fillStyle="rgba(0,0,0,0.5)",o.fillRect(0,h*64,512,2);let d=l()*512;o.fillRect(d,h*64,2,64),o.strokeStyle="rgba(0,0,0,0.12)",o.lineWidth=1;for(let f=0;f<6;f++){o.beginPath();let g=h*64+8+l()*48;o.moveTo(0,g);for(let y=0;y<=512;y+=32)o.lineTo(y,g+Math.sin(y*.02+f)*3);o.stroke()}}hn(o,512,512,a,.4,4)}else if(n==="concrete"){o.fillStyle=e.a||"#6f6d68",o.fillRect(0,0,512,512),hn(o,512,512,a,.6,8),qu(o,512,512,a+1,18),o.strokeStyle="rgba(0,0,0,0.35)",o.lineWidth=2;for(let c=0;c<4;c++){o.beginPath();let h=l()*512,u=l()*512;o.moveTo(h,u);for(let d=0;d<8;d++)h+=(l()-.5)*60,u+=(l()-.5)*60,o.lineTo(h,u);o.stroke()}o.fillStyle="rgba(0,0,0,0.25)",o.fillRect(0,0,512,3),o.fillRect(0,0,3,512)}else if(n==="metal"){o.fillStyle=e.a||"#4a4d52",o.fillRect(0,0,512,512),o.fillStyle="rgba(255,255,255,0.06)";for(let d=0;d<512;d+=32)for(let f=d/32%2?16:0;f<512;f+=32)o.save(),o.translate(f+8,d+8),o.rotate(.7),o.fillRect(-10,-3,20,6),o.restore();hn(o,512,512,a,.7,6);let c=Er(a+9,6),h=o.getImageData(0,0,512,512),u=h.data;for(let d=0;d<512;d++)for(let f=0;f<512;f++){let g=zc(c,f/512*6,d/512*6,3);if(g>.6){let y=(d*512+f)*4,m=Math.min(1,(g-.6)*4);u[y]=u[y]*(1-m)+110*m,u[y+1]=u[y+1]*(1-m)+55*m,u[y+2]=u[y+2]*(1-m)+25*m}}o.putImageData(h,0,0)}else if(n==="grass"){o.fillStyle=e.a||"#1f3320",o.fillRect(0,0,512,512);for(let c=0;c<9e3;c++){let h=30+l()*60;o.fillStyle=`rgba(${h*.5|0},${h+30|0},${h*.4|0},0.5)`,o.fillRect(l()*512,l()*512,1.5,4+l()*6)}hn(o,512,512,a,.6,4)}else if(n==="flesh"){o.fillStyle=e.a||"#3a0d12",o.fillRect(0,0,512,512),o.strokeStyle="rgba(170,30,40,0.55)";for(let c=0;c<40;c++){o.lineWidth=1+l()*5,o.beginPath();let h=l()*512,u=l()*512;o.moveTo(h,u);for(let d=0;d<10;d++)h+=(l()-.5)*70,u+=(l()-.5)*70,o.lineTo(h,u);o.stroke()}hn(o,512,512,a,.6,6)}else if(n==="stone"){o.fillStyle=e.a||"#4c4a52",o.fillRect(0,0,512,512);for(let c=0;c<4;c++)for(let h=0;h<4;h++){let u=c%2?64:0;o.fillStyle=`rgba(0,0,0,${.1+l()*.2})`,o.fillRect(h*128+u+4,c*128+4,120,120)}hn(o,512,512,a,.6,8)}return Cn(r)})}function qu(n,e,t,i,s){let r=n.getImageData(0,0,e,t),o=r.data,a=gn(i);for(let l=0;l<o.length;l+=4){let c=(a()-.5)*s;o[l]+=c,o[l+1]+=c,o[l+2]+=c}n.putImageData(r,0,0)}function Ku(){return In("fabric",()=>{let t=Rn(256,256),i=t.getContext("2d"),s=i.createImageData(256,256),r=s.data,o=Er(42,64),a=gn(5);for(let c=0;c<256;c++)for(let h=0;h<256;h++){let u=Math.sin(h*1.6)*Math.sin(c*1.6)*18,d=128+(o(h/4,c/4)-.5)*120+(a()-.5)*60+u,f=(c*256+h)*4;r[f]=r[f+1]=r[f+2]=d,r[f+3]=255}i.putImageData(s,0,0);let l=Cn(t,{srgb:!1});return l.repeat.set(6,6),l})}function Gc(){return In("hedge",()=>{let t=Rn(512,512),i=t.getContext("2d");i.fillStyle="#0f2412",i.fillRect(0,0,512,512);let s=gn(77);for(let r=0;r<2600;r++){let o=s()*512,a=s()*512,l=6+s()*10,c=40+s()*70;i.fillStyle=`rgb(${c*.35|0},${c|0},${c*.3|0})`,i.save(),i.translate(o,a),i.rotate(s()*6),i.beginPath(),i.ellipse(0,0,l,l*.45,0,0,7),i.fill(),i.restore(),(o<16||a<16)&&(i.save(),i.translate(o+(o<16?512:0),a+(a<16?512:0)),i.beginPath(),i.ellipse(0,0,l,l*.45,0,0,7),i.fill(),i.restore())}return hn(i,512,512,4,.4,4),Cn(t)})}function ju(n,e){return In("poster:"+n+e,()=>{let s=Rn(256,384),r=s.getContext("2d"),o={sunny:["#ffcf3f","#ff8a1f","#3b1f0f","#ffd9a0"],chompsy:["#5cc45a","#2c7a3a","#0d2a12","#f2f2d0"],lulla:["#c7b8ff","#7d6ad6","#1f1640","#fff6ea"],dot:["#ff4d5e","#b3102a","#200008","#ffe9ec"],hoots:["#b88a5a","#6b4a2b","#1a1008","#ffe08a"],warning:["#f2d33a","#111","#111","#f2d33a"]},[a,l,c,h]=o[n]||o.sunny,u=r.createLinearGradient(0,0,0,384);u.addColorStop(0,h),u.addColorStop(1,a),r.fillStyle=u,r.fillRect(0,0,256,384),r.save(),r.translate(256/2,384*.42),r.fillStyle="rgba(255,255,255,0.25)";for(let f=0;f<16;f++)r.rotate(Math.PI/8),r.beginPath(),r.moveTo(0,0),r.lineTo(-14,-200),r.lineTo(14,-200),r.fill();if(n==="warning")r.restore(),r.fillStyle="#111",r.fillRect(0,0,256,40),r.fillRect(0,344,256,40),r.fillStyle="#111",r.font="bold 44px Impact, sans-serif",r.textAlign="center",r.fillText("!",256/2,384*.45),r.font="bold 26px Impact, sans-serif",Zu(r,e,256/2,384*.6,226,30);else{if(r.fillStyle=l,r.beginPath(),r.arc(0,0,78,0,7),r.fill(),n==="sunny")for(let f=0;f<12;f++){let g=f/12*Math.PI*2;r.save(),r.rotate(g),r.fillStyle="#ff6a00",r.beginPath(),r.moveTo(-14,-70),r.lineTo(0,-104),r.lineTo(14,-70),r.fill(),r.restore()}if(n==="lulla"){r.fillStyle="#fff";for(let f=0;f<9;f++){let g=f/9*Math.PI*2;r.beginPath(),r.arc(Math.cos(g)*66,Math.sin(g)*66,26,0,7),r.fill()}}r.fillStyle=a,r.beginPath(),r.arc(0,0,64,0,7),r.fill(),r.fillStyle=l,n!=="chompsy"&&(r.beginPath(),r.arc(-58,-54,20,0,7),r.arc(58,-54,20,0,7),r.fill()),r.fillStyle="#fff",r.beginPath(),r.ellipse(-24,-12,17,21,0,0,7),r.ellipse(24,-12,17,21,0,0,7),r.fill(),r.fillStyle=c,r.beginPath(),r.arc(-22,-8,9,0,7),r.arc(26,-8,9,0,7),r.fill(),r.fillStyle="#fff",r.beginPath(),r.arc(-19,-12,3,0,7),r.arc(29,-12,3,0,7),r.fill(),r.strokeStyle=c,r.lineWidth=5,r.beginPath(),r.arc(0,14,34,.15*Math.PI,.85*Math.PI),r.stroke(),r.fillStyle="#fff";for(let f=-3;f<=3;f++){r.beginPath();let g=f*9;r.moveTo(g-4,38),r.lineTo(g,46),r.lineTo(g+4,38),r.fill()}r.restore(),r.fillStyle=c,r.textAlign="center",r.font='bold 30px "Trebuchet MS", sans-serif',Zu(r,e,256/2,384*.78,236,30),r.font='bold 13px "Trebuchet MS", sans-serif',r.fillText("MERRYMOON TOYWORKS",256/2,370)}return hn(r,256,384,e.length*13+1,.5,4),r.globalCompositeOperation="destination-out",r.beginPath(),r.moveTo(256,0),r.lineTo(216,0),r.lineTo(256,50),r.fill(),Cn(s,{repeat:!1})})}function Zu(n,e,t,i,s,r){let o=e.split(" "),a="";for(let l of o){let c=a?a+" "+l:l;n.measureText(c).width>s&&a?(n.fillText(a,t,i),a=l,i+=r):a=c}n.fillText(a,t,i)}function Qu(n,e="#a0101a"){return In("graf:"+n+e,()=>{let s=Rn(512,256),r=s.getContext("2d");r.fillStyle=e,r.strokeStyle=e,r.font='bold 64px "Comic Sans MS", "Chalkboard SE", cursive',r.textAlign="center",r.textBaseline="middle";let o=gn(n.length*31),a=n.split(`
`);a.forEach((l,c)=>{let h=128+(c-(a.length-1)/2)*70,u=512/2-r.measureText(l).width/2;for(let d of l){let f=r.measureText(d).width;r.save(),r.translate(u+f/2,h+(o()-.5)*10),r.rotate((o()-.5)*.3),r.globalAlpha=.75+o()*.25,r.fillText(d,0,0),r.restore(),u+=f}});for(let l=0;l<10;l++)r.globalAlpha=.6,r.fillRect(40+o()*432,256/2+10,3,20+o()*80);return Cn(s,{repeat:!1})})}function Vn(n,{bg:e="#111",fg:t="#eee",w:i=512,h:s=128,font:r="bold 56px Impact, sans-serif",border:o=null}={}){return In("label:"+n+e+t+i+s+r+o,()=>{let a=Rn(i,s),l=a.getContext("2d");l.fillStyle=e,l.fillRect(0,0,i,s),o&&(l.strokeStyle=o,l.lineWidth=10,l.strokeRect(5,5,i-10,s-10)),l.fillStyle=t,l.font=r,l.textAlign="center",l.textBaseline="middle";let c=n.split(`
`);return c.forEach((h,u)=>l.fillText(h,i/2,s/2+(u-(c.length-1)/2)*(s/(c.length+.5)))),hn(l,i,s,n.length+3,.3,4),Cn(a,{repeat:!1})})}function ed(){return In("wing",()=>{let t=Rn(256,256),i=t.getContext("2d"),s=i.createRadialGradient(40,128,10,80,128,220);s.addColorStop(0,"#efe6ff"),s.addColorStop(.6,"#a593e0"),s.addColorStop(1,"#3a2b70"),i.fillStyle=s,i.fillRect(0,0,256,256),i.strokeStyle="rgba(40,20,80,0.5)",i.lineWidth=2;for(let r=0;r<8;r++)i.beginPath(),i.moveTo(0,128),i.quadraticCurveTo(120,128+(r-4)*30,256,r/7*256),i.stroke();return i.fillStyle="#1a0f33",i.beginPath(),i.arc(160,120,40,0,7),i.fill(),i.fillStyle="#f5d76e",i.beginPath(),i.arc(160,120,28,0,7),i.fill(),i.fillStyle="#120a22",i.beginPath(),i.arc(160,120,14,0,7),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(154,112,5,0,7),i.fill(),Cn(t,{repeat:!1})})}function td(n="#d4142a"){return In("spots"+n,()=>{let i=Rn(256,256),s=i.getContext("2d");s.fillStyle=n,s.fillRect(0,0,256,256),s.fillStyle="#120608";let r=gn(9);for(let o=0;o<14;o++){let a=r()*256,l=r()*256,c=10+r()*14;for(let h of[-256,0,256])for(let u of[-256,0,256])s.beginPath(),s.arc(a+h,l+u,c,0,7),s.fill()}return Cn(i)})}function nd(){return In("paper",()=>{let t=Rn(128,160),i=t.getContext("2d");i.fillStyle="#e8e0c8",i.fillRect(0,0,128,160),i.fillStyle="rgba(30,30,60,0.55)";for(let s=22;s<150;s+=9)i.fillRect(12,s,60+Math.random()*44,2);return i.fillStyle="rgba(160,20,20,0.5)",i.fillRect(12,10,50,4),hn(i,128,160,8,.4,4),Cn(t,{repeat:!1})})}function id(){return In("sky",()=>{let t=Rn(1024,512),i=t.getContext("2d"),s=i.createLinearGradient(0,0,0,512);s.addColorStop(0,"#02030a"),s.addColorStop(.55,"#0b1024"),s.addColorStop(1,"#1d1a2e"),i.fillStyle=s,i.fillRect(0,0,1024,512);let r=gn(3);for(let a=0;a<900;a++)i.fillStyle=`rgba(255,255,255,${r()*.8})`,i.fillRect(r()*1024,r()*512*.6,r()<.05?2:1,r()<.05?2:1);let o=Cn(t,{repeat:!1});return o.mapping=hr,o})}var Wc=new Map;function Cr(n,e){return Wc.has(n)||Wc.set(n,e()),Wc.get(n)}function Pt(n,e){return Cr("plush"+n+e,()=>{let t=new Ae(n);return new ln({color:t,roughness:.92,sheen:1,sheenRoughness:.4,sheenColor:e?new Ae(e):t.clone().lerp(new Ae("#ffffff"),.45),bumpMap:Ku(),bumpScale:1.2})})}function un(n,e=.12){return Cr("glossy"+n+e,()=>new ln({color:n,roughness:e,clearcoat:1,clearcoatRoughness:.05,metalness:0}))}function ai(n){return Cr("rubber"+n,()=>new ln({color:n,roughness:.38,clearcoat:.7,clearcoatRoughness:.25}))}function jo(n="#f4ebe2"){return Cr("porc"+n,()=>new ln({color:n,roughness:.22,clearcoat:1,clearcoatRoughness:.08,sheen:.2}))}function Rt(n,e=.8,t=0){return Cr("matte"+n+e+t,()=>new Be({color:n,roughness:e,metalness:t}))}function sd(n,e=2){return new Be({color:"#000",emissive:n,emissiveIntensity:e,roughness:.3})}function J(n,e,t,i,s,r){let o=new ke(n,e);return i&&o.position.set(i[0],i[1],i[2]),s&&(typeof s=="number"?o.scale.setScalar(s):o.scale.set(s[0],s[1],s[2])),r&&o.rotation.set(r[0],r[1],r[2]),o.castShadow=!0,o.receiveShadow=!0,t&&t.add(o),o}function rt(n,e,t,i){let s=new lt;return s.position.set(e,t,i),n.add(s),s}var oi=new Map;function Fe(n=1,e=48,t=32){let i="s"+n+e+t;return oi.has(i)||oi.set(i,new an(n,e,t)),oi.get(i)}function Gn(n,e,t=12,i=24){let s="c"+n+e;return oi.has(s)||oi.set(s,new ri(n,e,t,i)),oi.get(s)}function Gt(n,e,t=24){let i="k"+n+e+t;return oi.has(i)||oi.set(i,new on(n,e,t)),oi.get(i)}function Qi(n,e=64){let i=new Us(n.map(r=>new K(r[0],r[1]))).getPoints(48).map(r=>new K(Math.max(.001,r.x),r.y)),s=new xr(i,e);return s.computeVertexNormals(),s}function li(n,e,t=48,i=!1){let s=new Ti(n.map(r=>new C(r[0],r[1],r[2])),i);return new Os(s,t,e,10,i)}function Ys(n,e,t,{iris:i="#3b2a1a",pupil:s="#050505",glowColor:r=null,look:o=[0,0]}={}){let a=rt(n,t[0],t[1],t[2]);J(Fe(e),un("#f7f3ea",.08),a);let l=r?new Be({color:i,emissive:r,emissiveIntensity:0,roughness:.2}):un(i,.1),c=J(Fe(e*.62),l,a,[0,0,e*.78],[1,1,.45]),h=J(Fe(e*.34),un(s,.05),a,[0,0,e*.95],[1,1,.4]),u=J(Fe(e*.1,12,8),new wt({color:"#ffffff"}),a,[e*.2,e*.22,e*1.1]);return u.castShadow=!1,a.rotation.set(o[1],o[0],0),{group:a,irisMat:l,iris:c,pupil:h}}function rd(n,e,t,i="#1a1020"){let s=rt(n,t[0],t[1],t[2]),r=new Ot(e*.08,e*.08,e*1.6,8);return J(r,Rt(i,.9),s,[0,0,0],null,[0,0,Math.PI/4]),J(r,Rt(i,.9),s,[0,0,0],null,[0,0,-Math.PI/4]),s}function Qo(n,e,t,i){let s=Math.sin(e),r=Math.cos(e);n.legL&&(n.legL.rotation.x=s*.55*t),n.legR&&(n.legR.rotation.x=-s*.55*t),n.armL&&(n.armL.rotation.x=-s*.45*t+(n.armRestX||0)),n.armR&&(n.armR.rotation.x=s*.45*t+(n.armRestX||0)),n.body&&(n.body.position.y=(n.bodyY||0)+Math.abs(r)*.06*t,n.body.rotation.z=s*.05*t),n.head&&(n.head.rotation.z=Math.sin(i*.7)*.06+s*.04*t)}function ex(n,e,t,i,s,r=-1,o){let a=new Ti(e.map(l=>new C(...l)));for(let l=0;l<t;l++){let c=a.getPointAt((l+.5)/t),h=o?o(l/(t-1)):1,u=J(Gt(i*.42*h,i*h,10),s,n,[c.x,c.y+r*i*h*.4,c.z]);r<0&&(u.rotation.z=Math.PI),u.castShadow=!1}}function od({torn:n=!1}={}){let e=new lt,t=Pt("#f2b822","#ffe9a0"),i=Pt("#e8701a","#ffb070"),s=Pt("#f6e3b8","#ffffff"),r=un("#1a0c06"),o=rt(e,0,0,0),a={body:o,bodyY:0,armRestX:0};for(let g of[-1,1]){let y=rt(o,g*.25,.86,0);J(Gn(.2,.45),t,y,[0,-.4,0]),J(Fe(.22),t,y,[0,-.78,.1],[1,.55,1.4]),J(Fe(.12),s,y,[0,-.8,.36],[1,.4,.4]),a[g<0?"legL":"legR"]=y}J(Qi([[.05,.6],[.46,.74],[.62,1.05],[.56,1.42],[.38,1.72],[.2,1.84],[.02,1.88]]),t,o),J(Fe(.4),s,o,[0,1.12,.42],[1,1.12,.38]);let l=rt(o,0,1.18,.57);J(Fe(.12),i,l,[0,0,0],[1,1,.35]);for(let g=0;g<10;g++){let y=g/10*Math.PI*2,m=J(Gt(.035,.1,8),i,l,[Math.cos(y)*.18,Math.sin(y)*.18,-.01]);m.rotation.z=y-Math.PI/2}let c=rt(o,0,1.78,.3);J(Gt(.12,.22,16),Pt("#c4122f"),c,[-.12,0,0],null,[0,0,-Math.PI/2]),J(Gt(.12,.22,16),Pt("#c4122f"),c,[.12,0,0],null,[0,0,Math.PI/2]),J(Fe(.06),Pt("#8a0a1f"),c);for(let g of[-1,1]){let y=rt(o,g*.52,1.6,0);y.rotation.z=g*.18,J(Gn(.15,.7),t,y,[0,-.45,0]),J(Fe(.2),t,y,[0,-.92,.02]),J(Fe(.11),s,y,[0,-.98,.12],[1,.8,.5]);for(let m=-1;m<=1;m++){let p=J(Gt(.035,.16,10),r,y,[m*.08,-1.1,.1]);p.rotation.x=Math.PI+.4}a[g<0?"armL":"armR"]=y}let h=rt(o,0,1.92,0);a.head=h,J(Fe(.56),t,h,[0,.45,0],[1,.93,.95]),J(Fe(.27),s,h,[0,.3,.42],[1.3,.88,.85]),J(Fe(.09),r,h,[0,.42,.65],[1.35,.9,.9]);let u=[[-.36,.3,.42],[-.22,.16,.58],[0,.12,.63],[.22,.16,.58],[.36,.3,.42]];J(li(u,n?.04:.028),Rt("#2a0606",.6),h),ex(h,u,n?13:11,n?.1:.06,un("#f8f1dc",.25),-1,g=>.7+Math.sin(g*Math.PI)*.5);for(let g of[-1,1])J(Fe(.18),t,h,[g*.4,.9,-.02],[1,1,.45]),J(Fe(.1),s,h,[g*.4,.89,.05],[1,1,.3]);let d=rt(h,0,.45,-.18);for(let g=0;g<18;g++){let y=g/18*Math.PI*2,m=g%2?.3:.42,p=J(Gt(.11,m,16),g%2?t:i,d,[Math.cos(y)*(.55+m/2),Math.sin(y)*(.5+m/2),0]);p.rotation.z=y-Math.PI/2}let f=[];if(n){f.push(Ys(h,.15,[-.21,.6,.42],{iris:"#111",glowColor:"#ff5a1f"}));let g=J(Fe(.12),Rt("#120404",1),h,[.21,.6,.45],[1,1,.5]),y=J(Fe(.045,16,12),sd("#ff1a1a",6),h,[.21,.6,.5]);y.castShadow=!1,f.push({irisMat:y.material,glowOnly:!0});for(let m=0;m<9;m++)J(Fe(.09+m%3*.03,16,12),Pt("#f4f1ea"),o,[-.15+m%3*.12,.95+Math.floor(m/3)*.11,.5+m%2*.05]);J(Fe(.2,24,16),Rt("#2a1208",1),o,[.3,1.45,.38],[1,.4,.3]),J(Fe(.15,24,16),Rt("#2a1208",1),h,[-.35,.3,.38],[.8,.5,.3]),J(li([[.1,.8,.45],[.25,.7,.48],[.35,.5,.4]],.012),Rt("#111"),h)}else f.push(Ys(h,.15,[-.21,.6,.42],{iris:"#14304a",glowColor:"#ff7a1a"})),f.push(Ys(h,.15,[.21,.6,.42],{iris:"#14304a",glowColor:"#ff7a1a"}));return e.scale.setScalar(n?1.12:1.05),{root:e,rig:a,head:h,eyes:f,height:n?2.9:2.7,faceY:2.45*(n?1.12:1.05),animate(g,y,m,p){let M=Math.min(1,m/2.5);this.phase=(this.phase||0)+g*(2.2+m*1.6),Qo(a,this.phase,M,y),h.rotation.y=p==="chase"?0:Math.sin(y*.4)*.35,h.rotation.x=p==="chase"?.12:Math.sin(y*.3)*.05,p==="chase"&&(a.armL.rotation.x-=.9,a.armR.rotation.x-=.9)}}}function tx(){let n=new lt,e=ai("#3fa34d"),t=ai("#c9e39a"),i=ai("#d4272c"),s=ai("#f2c230"),r=un("#fffbe6",.2),o={},a=rt(n,0,0,0);J(Qi([[.02,.16],[.62,.18],[.66,.3],[.6,.44],[.02,.46]],48),i,a,null,[1,1,1.2]),J(new Vt(.62,.05,12,64),s,a,[0,.44,0],[1,1.2,1],[Math.PI/2,0,0]),o.wheels=[];for(let[y,m]of[[-.5,.5],[.5,.5],[-.5,-.5],[.5,-.5]]){let p=rt(a,y,.17,m);J(new Ot(.17,.17,.12,32),Rt("#222",.5),p,null,null,[0,0,Math.PI/2]),J(new Ot(.08,.08,.13,16),s,p,null,null,[0,0,Math.PI/2]),o.wheels.push(p)}let l=new Os(new Ti(Array.from({length:40},(y,m)=>new C(Math.cos(m*.9)*.15,.45+m*.008,Math.sin(m*.9)*.15))),160,.025,8);J(l,Rt("#bbb",.3,.9),a);let c=rt(n,0,.72,0);o.body=c,o.bodyY=.72,J(Qi([[.04,0],[.42,.12],[.5,.45],[.42,.8],[.28,.98],[.04,1.02]]),e,c);for(let y=0;y<4;y++)J(Fe(.3),t,c,[0,.2+y*.17,.27],[1.15-y*.12,.32,.5]);for(let y=0;y<6;y++){let m=J(Gt(.06,.16,10),ai("#2d7a39"),c,[0,.15+y*.15,-.44+y*.03]);m.rotation.x=-.6}let h=rt(c,0,.12,-.4);o.tail=[];for(let y=0;y<7;y++){let m=rt(h,0,0,y===0?0:-.2);J(Fe(.16-y*.018),e,m,null,[1,.8,1.4]),o.tail.push(m),h=m}for(let y of[-1,1]){let m=rt(c,y*.42,.62,.1);J(Gn(.08,.28),e,m,[0,-.18,.08],null,[.6,0,0]);for(let p=-1;p<=1;p++)J(Gt(.025,.08,8),r,m,[p*.04,-.36,.25],null,[1.9,0,0]);o[y<0?"armL":"armR"]=m}J(new Vt(.3,.06,12,48),Pt("#d62f3c"),c,[0,.92,0],null,[Math.PI/2,0,0]);let u=rt(c,0,1.02,.05);o.head=u,J(Fe(.38),e,u,[0,.16,.3],[1,.62,1.55]),J(Fe(.3),ai("#7a1420"),u,[0,.02,.4],[.9,.35,1.3]);let d=[];for(let y=-1;y<=1;y+=2)for(let m=0;m<7;m++)d.push([y*(.3-m*.025),.01,.18+m*.09]);for(let y of d){let m=J(Gt(.03,.11,8),r,u,y);m.rotation.z=Math.PI,m.castShadow=!1}J(Fe(.04),Rt("#0d1a0d"),u,[-.09,.25,.86]),J(Fe(.04),Rt("#0d1a0d"),u,[.09,.25,.86]);let f=[];for(let y of[-1,1])J(Fe(.17),e,u,[y*.2,.36,.08],[1,.9,1]),f.push(Ys(u,.13,[y*.2,.42,.16],{iris:"#e6c21a",pupil:"#000",glowColor:"#ffd21a"})),f[f.length-1].pupil.scale.set(.35,1.3,.4);let g=rt(u,0,0,0);o.jaw=g,J(Fe(.34),e,g,[0,-.1,.32],[.95,.38,1.45]),J(Fe(.28),t,g,[0,-.15,.32],[.9,.25,1.35]);for(let y=-1;y<=1;y+=2)for(let m=0;m<6;m++){let p=J(Gt(.028,.1,8),r,g,[y*(.26-m*.025),-.02,.22+m*.09]);p.castShadow=!1}return{root:n,rig:o,head:u,eyes:f,height:2,faceY:1.9,animate(y,m,p,M){for(let x of o.wheels)x.rotation.x+=y*p*5.5;c.position.y=o.bodyY+Math.abs(Math.sin(m*(4+p*2)))*.05*Math.min(1,p),c.rotation.z=Math.sin(m*3)*.06*Math.min(1,p+.3);let v=M==="chase"?11:2.5;g.rotation.x=.15+Math.max(0,Math.sin(m*v))*(M==="chase"?.6:.25),o.tail.forEach((x,R)=>{x.rotation.y=Math.sin(m*3-R*.6)*.18}),u.rotation.y=M==="chase"?0:Math.sin(m*.5)*.4,o.armL.rotation.x=Math.sin(m*6)*.3,o.armR.rotation.x=-Math.sin(m*6)*.3}}}function nx(){let n=new lt,e=Pt("#efe8f7","#ffffff"),t=Pt("#4a3a63","#9a86c4"),i=un("#2a1f2e",.3),s=jo("#e9dcc0"),r={armRestX:-.35},o=rt(n,0,0,0);r.body=o,r.bodyY=0;for(let d of[-1,1]){let f=rt(o,d*.17,1.3,0);J(Gn(.065,1.05),t,f,[0,-.6,0]),J(Fe(.11),e,f,[0,-.15,0]),J(new Ot(.07,.1,.14,20),i,f,[0,-1.22,.02]),r[d<0?"legL":"legR"]=f}let a=[[0,1.7,0,.36],[.2,1.55,.08,.27],[-.22,1.58,.06,.27],[.15,1.85,.1,.25],[-.16,1.86,.08,.25],[0,1.45,.12,.26],[.24,1.72,-.12,.25],[-.24,1.72,-.14,.25],[0,1.98,-.05,.22],[0,1.6,-.22,.27],[.12,1.38,-.05,.22],[-.12,1.38,-.05,.22],[.3,1.9,0,.18],[-.3,1.9,0,.18]];for(let[d,f,g,y]of a)J(Fe(y,32,24),e,o,[d,f,g]);let l=rt(o,0,1.7,-.45);r.key=l,J(new Ot(.035,.035,.25,12),Rt("#b08d3c",.3,.9),l,[0,0,-.1],null,[Math.PI/2,0,0]);for(let d of[-1,1])J(new Vt(.1,.03,12,32),Rt("#b08d3c",.3,.9),l,[d*.11,0,-.24]);let c=new Be({map:ed(),side:Dt,roughness:.7,transparent:!0,opacity:.93});r.wings=[];let h=d=>{let f=new Hn,g=d?1.1:.75,y=d?.75:.5;f.moveTo(0,0),f.bezierCurveTo(g*.3,y*1.1,g*1,y*1.2,g,y*.5),f.bezierCurveTo(g*1.05,0,g*.6,-y*.4,0,0);let m=new ko(f,24),p=m.attributes.uv,M=m.attributes.position;for(let v=0;v<p.count;v++)p.setXY(v,M.getX(v)/g,(M.getY(v)+y*.4)/(y*1.6));return m};for(let d of[-1,1])for(let f of[!0,!1]){let g=rt(o,d*.12,f?1.85:1.6,-.28),y=J(h(f),c,g,null,[d,1,1]);y.rotation.z=f?.25:-.45,g.rotation.y=d*-.6,g.userData.sx=d,g.userData.base=d*-.6,r.wings.push(g)}for(let d of[-1,1]){let f=rt(o,d*.33,1.88,.05);f.rotation.z=d*.12,J(Fe(.12),e,f),J(Gn(.05,.95),t,f,[0,-.55,0]),J(new Ot(.05,.075,.1,16),i,f,[0,-1.08,0]),r[d<0?"armL":"armR"]=f}J(Gn(.07,.3),t,o,[0,2.12,.08],null,[.3,0,0]);let u=rt(o,0,2.28,.16);r.head=u,J(Fe(.22),t,u,[0,.08,.06],[.85,1.25,1.05]),J(Fe(.12),t,u,[0,-.08,.18],[1,.8,1]);for(let d=0;d<6;d++)J(Fe(.1,24,16),e,u,[Math.cos(d)*.12,.3+d%2*.04,Math.sin(d)*.08-.02]);for(let d of[-1,1]){rd(u,.06,[d*.09,.12,.27],"#e8dff5"),J(new Vt(.1,.035,12,32,Math.PI*1.5),s,u,[d*.2,.2,-.02]).rotation.set(0,d*Math.PI/2,0),J(Fe(.11,24,16),t,u,[d*.23,.02,0],[.4,.9,.5],[0,0,d*.9]);let g=li([[d*.05,.32,.05],[d*.15,.55,.12],[d*.3,.7,.1],[d*.42,.72,.02]],.012,24);J(g,t,u),J(Fe(.05,16,12),e,u,[d*.42,.72,.02])}return J(li([[-.06,-.12,.27],[0,-.14,.3],[.06,-.12,.27]],.01,12),Rt("#e8dff5"),u),{root:n,rig:r,head:u,eyes:[],height:2.6,faceY:2.4,animate(d,f,g,y){this.phase=(this.phase||0)+d*(1.5+g*1.8),Qo(r,this.phase,Math.min(1,g/2),f);for(let m of r.wings){let p=y==="chase"?Math.sin(f*14)*.6:Math.sin(f*1.4)*.15;m.rotation.y=m.userData.base+m.userData.sx*p}r.key.rotation.z+=d*(y==="chase"?8:1.2),u.rotation.z=Math.sin(f*.9)*.25,u.rotation.y=Math.sin(f*.37)*.6,u.rotation.x=y==="investigate"?-.2+Math.sin(f*5)*.08:0}}}var Xc=[{aL:[-2.6,0,.3],aR:[-2.6,0,-.3],h:[0,0,.2],lL:0,lR:0},{aL:[-1.4,0,.6],aR:[.2,0,-.4],h:[.2,.5,-.3],lL:-.4,lR:.2},{aL:[-.6,0,1.2],aR:[-.6,0,-1.2],h:[-.3,0,.5],lL:0,lR:-.9},{aL:[-3,0,0],aR:[-1.5,0,-.2],h:[.4,-.6,0],lL:.3,lR:-.3},{aL:[-1.6,.4,.2],aR:[-1.6,-.4,-.2],h:[0,0,.9],lL:0,lR:0}];function ad({variant:n="dot"}={}){let e=new lt,i=td(n==="dot"?"#d4142a":"#1f8a8a");i.repeat.set(3,2);let s=new ln({map:i,roughness:.6,sheen:.15,sheenColor:new Ae("#ffffff"),side:Dt}),r=new ln({map:i,roughness:.15,clearcoat:1}),o=jo("#f3e6dc"),a=un("#0b0b0d",.1),l={},c=rt(e,0,0,0);l.body=c,l.bodyY=0;for(let y of[-1,1]){let m=rt(c,y*.08,.74,0);J(Gn(.045,.6),o,m,[0,-.35,0]),J(Fe(.06),a,m,[0,-.7,.04],[.8,.6,1.6]),l[y<0?"legL":"legR"]=m}J(Qi([[.04,.95],[.16,.9],[.4,.76],[.52,.7],[.3,.68],[.04,.67]],64),s,c),J(Qi([[.04,.78],[.15,.85],[.17,1],[.12,1.15],[.04,1.2]],48),s,c);for(let y of[-1,1])J(Fe(.17),r,c,[y*.09,1.02,-.12],[.7,1.2,.5],[.1,y*.3,y*.15]);for(let y of[-1,1]){let m=rt(c,y*.15,1.12,0);J(Gn(.035,.42),o,m,[0,-.24,0]),J(Fe(.045),o,m,[0,-.5,0]),l[y<0?"armL":"armR"]=m}J(new Ot(.04,.05,.1,16),o,c,[0,1.22,0]);let h=rt(c,0,1.25,0);l.head=h,J(Fe(.2),o,h,[0,.18,0],[.95,1.05,.95]);let u=new an(.212,48,24,0,Math.PI*2,0,Math.PI*.42);J(u,a,h,[0,.19,-.02],null,[-.35,0,0]);let d=[];for(let y of[-1,1]){let m=J(Fe(.06),a,h,[y*.075,.17,.16],[1,1.25,.6]);J(Fe(.015,12,8),new wt({color:"#fff"}),h,[y*.075+.015,.2,.195]),J(Fe(.035,16,12),jo("#f2a3a8"),h,[y*.12,.09,.15],[1,.6,.4]),J(li([[y*.04,.36,.02],[y*.1,.48,0],[y*.16,.52,-.05]],.008,16),a,h),J(Fe(.025,16,12),a,h,[y*.16,.52,-.05]),d.push({irisMat:m.material,glowOnly:!0})}J(li([[-.035,.06,.17],[0,.045,.18],[.035,.06,.17]],.007,12),Rt("#8a0a14"),h),n==="dash"&&J(li([[.02,.32,.12],[.06,.22,.17],[.03,.12,.18],[.07,.04,.16]],.004,24),Rt("#3a2a2a"),h);let f=0,g=y=>{let m=Xc[y%Xc.length];l.armL.rotation.set(...m.aL),l.armR.rotation.set(...m.aR),h.rotation.set(...m.h),l.legL.rotation.x=m.lL,l.legR.rotation.x=m.lR};return g(n==="dot"?0:2),{root:e,rig:l,head:h,eyes:d,height:1.6,faceY:1.45,nextPose(){f=(f+1+Math.floor(Math.random()*3))%Xc.length,g(f)},animate(y,m,p,M){p>.1?c.rotation.y+=y*10:c.rotation.y=0}}}function ix(){let n=new lt,e=Pt("#7a5130","#c4996a"),t=Pt("#e8d3a8","#fff6dd"),i=Pt("#4a2e18","#8a6040"),s=un("#e09a2a",.3),r={},o=rt(n,0,0,0);r.body=o,r.bodyY=0;for(let u of[-1,1]){let d=rt(o,u*.22,.42,.05);J(Gn(.1,.22),i,d,[0,-.2,0]);for(let f=-1;f<=1;f++){let g=J(Gt(.04,.2,10),s,d,[f*.07,-.38,.14]);g.rotation.x=Math.PI/2+.3}r[u<0?"legL":"legR"]=d}J(Qi([[.05,.32],[.48,.48],[.64,.9],[.58,1.32],[.42,1.62],[.05,1.76]]),e,o),J(Fe(.44),t,o,[0,.98,.3],[1,1.25,.45]);for(let u=0;u<4;u++)for(let d=-2;d<=2;d++)J(Gt(.05,.08,8),i,o,[d*.12+u%2*.06,.65+u*.17,.5],null,[Math.PI,0,0]);for(let u of[-1,1]){let d=rt(o,u*.58,1.36,0);J(Fe(.42),i,d,[u*.05,-.38,0],[.24,1,.62]);for(let f=0;f<4;f++)J(Gt(.07,.3,10),i,d,[u*.05,-.82,-.15+f*.1],null,[Math.PI,0,0]);r[u<0?"armL":"armR"]=d}J(Gt(.07,.35,4),Pt("#2a3e8a"),o,[0,1.42,.52],null,[Math.PI-.25,Math.PI/4,0]);let a=rt(o,0,1.58,0);r.head=a,J(Fe(.5),e,a,[0,.3,0],[1.05,.9,.95]),J(Fe(.42),t,a,[0,.28,.25],[1.1,.92,.38]);let l=J(Gt(.07,.24,16),s,a,[0,.18,.52]);l.rotation.x=Math.PI/2+.6;for(let u of[-1,1]){let d=J(Gt(.1,.36,16),i,a,[u*.34,.76,0]);d.rotation.z=-u*.4}let c=[];for(let u of[-1,1])c.push(Ys(a,.15,[u*.19,.36,.38],{iris:"#e8c22a",glowColor:"#ffe27a"})),J(new Vt(.19,.018,12,48),Rt("#b8902a",.3,.9),a,[u*.19,.36,.5]);J(new Ot(.012,.012,.06,8),Rt("#b8902a",.3,.9),a,[0,.38,.52],null,[0,0,Math.PI/2]);let h=rt(a,0,.74,-.02);return h.rotation.set(-.12,.2,.08),J(new Ot(.3,.32,.16,32),Rt("#151515",.6),h),J(new Ht(.82,.04,.82),Rt("#151515",.6),h,[0,.1,0]),J(li([[0,.13,0],[.3,.12,.3],[.38,-.05,.38],[.38,-.2,.4]],.012,16),Rt("#d4a62a",.6),h),r.headPhase=0,{root:n,rig:r,head:a,eyes:c,height:2.5,faceY:2,animate(u,d,f,g){if(this.phase=(this.phase||0)+u*(2+f*2.2),Qo(r,this.phase,Math.min(1,f/2),d),o.rotation.z=Math.sin(this.phase)*.12*Math.min(1,f),g==="patrol"||g==="search"){r.headPhase+=u;let y=[0,.9,0,-.9,0,1.4,-1.4],m=y[Math.floor(r.headPhase/1.6)%y.length];a.rotation.y+=(m-a.rotation.y)*Math.min(1,u*10)}else a.rotation.y*=.8;r.armL.rotation.z=-.1-(g==="chase"?Math.abs(Math.sin(d*10))*.8:0),r.armR.rotation.z=.1+(g==="chase"?Math.abs(Math.sin(d*10))*.8:0)}}}function Wn(n,e){switch(n){case"sunny":return od(e);case"sunnyTorn":return od({torn:!0});case"chompsy":return tx();case"lulla":return nx();case"dot":return ad({variant:"dot"});case"dash":return ad({variant:"dash"});case"hoots":return ix()}throw new Error("unknown mascot "+n)}var Yc=new Map,qc=new Map,Mt=(n,e)=>(Yc.has(n)||Yc.set(n,e()),Yc.get(n)),yn=(n,e)=>(qc.has(n)||qc.set(n,e()),qc.get(n)),G={wood:()=>yn("wood",()=>new Be({map:Ii("wood",{a:"#7a5232",seed:21}),roughness:.75})),darkWood:()=>yn("dwood",()=>new Be({map:Ii("wood",{a:"#3d2516",seed:22}),roughness:.7})),metal:()=>yn("metal",()=>new Be({map:Ii("metal",{a:"#5a6068",seed:23}),roughness:.55,metalness:.6})),greenMetal:()=>yn("gmetal",()=>new Be({map:Ii("metal",{a:"#3c5a48",seed:24}),roughness:.55,metalness:.5})),cardboard:()=>yn("card",()=>new Be({color:"#a37b4c",roughness:.95})),paint:n=>yn("paint"+n,()=>new Be({color:n,roughness:.6})),shiny:n=>yn("shiny"+n,()=>new Be({color:n,roughness:.25,metalness:.3})),chrome:()=>yn("chrome",()=>new Be({color:"#cfd3d8",roughness:.18,metalness:1})),black:()=>yn("black",()=>new Be({color:"#111",roughness:.5})),fabric:n=>yn("fab"+n,()=>new Be({color:n,roughness:.95}))};function le(n,e,t){return Mt(`b${n},${e},${t}`,()=>new Ht(n,e,t))}function Qe(n,e,t,i=24){return Mt(`c${n},${e},${t},${i}`,()=>new Ot(n,e,t,i))}function Tt(n,e=24,t=16){return Mt(`s${n},${e},${t}`,()=>new an(n,e,t))}function k(n,e,t,i=0,s=0,r=0,o=0,a=0,l=0,c=!0){let h=new ke(e,t);return h.position.set(i,s,r),h.rotation.set(o,a,l),h.castShadow=c,h.receiveShadow=!0,n.add(h),h}function dn(n,e){return new Be({color:n,emissive:e||n,emissiveIntensity:.35,roughness:.35,metalness:.3})}var sx={crate(n,e){let t=e.size||1.1;k(n,le(t,t,t),G.wood(),0,t/2,0);for(let i of[.06,t-.06])k(n,le(t+.02,.1,t+.02),G.darkWood(),0,i,0);return[t,t]},boxes(n,e,t){let i=0;for(let s=0;s<2+Math.floor(t()*2);s++){let r=.5+t()*.3,o=.35+t()*.25;k(n,le(r,o,r),G.cardboard(),(t()-.5)*.15,i+o/2,(t()-.5)*.15,0,t()*.6),i+=o}return[.8,.8]},barrel(n){k(n,Qe(.38,.38,1.1,24),G.greenMetal(),0,.55,0);for(let e of[.2,.9])k(n,Qe(.395,.395,.05,24),G.metal(),0,e,0);return[.8,.8]},desk(n,e){return k(n,le(1.6,.06,.8),G.wood(),0,.76,0),k(n,le(.45,.73,.75),G.darkWood(),-.55,.37,0),k(n,le(.05,.73,.75),G.darkWood(),.77,.37,0),e.clutter!==!1&&(k(n,le(.4,.3,.35),G.paint("#d9d2b8"),.35,.94,-.1),k(n,le(.32,.22,.02),G.paint("#0a1a12"),.35,.95,.08),k(n,le(.3,.02,.22),G.paint("#e8e0c8"),-.3,.8,.1,0,.3)),[1.6,.8]},chair(n,e,t){let i=new lt;n.add(i),i.rotation.y=(t()-.5)*1.2,k(i,le(.45,.05,.45),G.paint("#5a2a2a"),0,.46,0),k(i,le(.45,.5,.05),G.paint("#5a2a2a"),0,.72,-.2);for(let[s,r]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])k(i,Qe(.02,.02,.45,8),G.metal(),s,.22,r);return t()<.25&&(i.rotation.z=Math.PI/2,i.position.y=.25),null},shelf(n,e,t){for(let o of[-1.8/2,1.8/2])k(n,le(.05,2,.5),G.metal(),o,2/2,0);for(let o=0;o<4;o++){let a=.15+o*.6;k(n,le(1.8,.04,.5),G.metal(),0,a,0);for(let l=0;l<3;l++){if(t()<.35)continue;let c=-.6+l*.6+(t()-.5)*.2,h=t();h<.4?Ir(n,c,a+.02,0,t):h<.7?k(n,le(.35,.3,.3),G.cardboard(),c,a+.17,0,0,t()-.5):k(n,Tt(.12),ai(["#d4272c","#3fa34d","#f2c230","#3b6fd4"][Math.floor(t()*4)]),c,a+.14,0)}}return[1.8,.5]},bookshelf(n,e,t){k(n,le(2,2.6,.04),G.darkWood(),0,2.6/2,-.45/2);for(let a of[-2/2,2/2])k(n,le(.06,2.6,.45),G.darkWood(),a,2.6/2,0);let o=["#6b1f1f","#1f3b6b","#2f5a2a","#6b5a1f","#3a2a4a","#222"];for(let a=0;a<5;a++){let l=.08+a*.52;k(n,le(2,.04,.45),G.darkWood(),0,l,0);let c=-2/2+.08;for(;c<2/2-.12;){let h=.05+t()*.06,u=.3+t()*.12;t()<.9&&k(n,le(h,u,.3),G.paint(o[Math.floor(t()*o.length)]),c+h/2,l+u/2+.02,.02,0,0,t()<.08?.3:0,!1),c+=h+.005}}return[2,.45]},filing(n){k(n,le(.5,1.3,.6),G.paint("#6b7068"),0,.65,0);for(let e=0;e<4;e++)k(n,le(.12,.03,.03),G.chrome(),0,.3+e*.3,.31);return[.5,.6]},locker(n){k(n,le(.9,2.1,.7),G.paint("#3d5a73"),0,1.05,0);let e=k(n,le(.82,1.95,.03),G.paint("#4a6b88"),0,1.05,.36);for(let t=0;t<6;t++)k(n,le(.5,.025,.02),G.black(),0,1.75-t*.05,.38,0,0,0,!1);return k(n,le(.04,.2,.04),G.chrome(),.3,1.1,.39),n.userData.door=e,[.9,.7]},wardrobe(n){return k(n,le(1.1,2.2,.7),G.darkWood(),0,1.1,0),k(n,le(.02,2,.02),G.black(),0,1.1,.36),k(n,Tt(.03),G.chrome(),-.08,1.1,.37),k(n,Tt(.03),G.chrome(),.08,1.1,.37),[1.1,.7]},crib(n,e,t){k(n,le(1.3,.08,.75),G.paint("#e9e4f2"),0,.45,0);for(let r of[-.75/2,.75/2]){k(n,le(1.3,.06,.06),G.paint("#e9e4f2"),0,1,r);for(let o=0;o<10;o++)k(n,Qe(.015,.015,.55,6),G.paint("#e9e4f2"),-1.3/2+.06+o*(1.3-.12)/9,.72,r,0,0,0,!1)}for(let r of[-1.3/2,1.3/2])for(let o of[-.75/2,.75/2])k(n,Qe(.03,.03,1.05,8),G.paint("#e9e4f2"),r,.52,o);return k(n,le(1.3-.1,.12,.75-.1),G.fabric("#c9bfe0"),0,.53,0),t()<.6&&Ir(n,(t()-.5)*.6,.6,0,t),[1.3,.75]},mobile(n,e,t){let i=k(n,Qe(.01,.01,.6,6),G.chrome(),0,-.3,0),s=new lt;s.position.y=-.6,n.add(s);let r=["#ffd84d","#b8a6ff","#ffffff","#ff9ec2"];for(let o=0;o<5;o++){let a=o/5*Math.PI*2;k(s,Qe(.004,.004,.3,4),G.black(),Math.cos(a)*.35,-.15,Math.sin(a)*.35,0,0,0,!1),k(s,o%2?Tt(.07):Mt("moonT",()=>new Vt(.07,.025,8,16,Math.PI*1.3)),G.shiny(r[o%4]),Math.cos(a)*.35,-.32,Math.sin(a)*.35)}return k(s,Qe(.4,.4,.02,24),G.paint("#e9e4f2"),0,0,0),n.userData.spin=s,null},toyBlocks(n,e,t){let i=["#d4272c","#3fa34d","#f2c230","#3b6fd4","#9b4fd4"];for(let s=0;s<6;s++)k(n,le(.22,.22,.22),G.shiny(i[s%5]),(t()-.5)*.8,.11+(s>3?.22:0),(t()-.5)*.8,0,t()*2);return null},rockingHorse(n){return k(n,Mt("rocker",()=>new Vt(.8,.04,8,32,Math.PI*.5)),G.wood(),-.2,.85,0,0,Math.PI/2,Math.PI*1.25),k(n,Mt("rocker",()=>new Vt(.8,.04,8,32,Math.PI*.5)),G.wood(),.2,.85,0,0,Math.PI/2,Math.PI*1.25),k(n,Mt("hbody",()=>new ri(.2,.6,8,16)),G.paint("#e8e0d0"),0,.55,0,Math.PI/2),k(n,Mt("hhead",()=>new ri(.12,.3,8,16)),G.paint("#e8e0d0"),0,.85,.42,.5),k(n,Tt(.05),G.black(),.08,.95,.5),k(n,Tt(.05),G.black(),-.08,.95,.5),[.6,1.2]},conveyor(n,e){let t=e.len||3;k(n,le(1.2,.1,t),G.black(),0,.9,0);for(let i=0;i<t/.3;i++)k(n,Qe(.06,.06,1.2,10),G.chrome(),0,.82,-t/2+.15+i*.3,0,0,Math.PI/2,!1);for(let i of[-.62,.62])k(n,le(.06,.25,t),G.paint("#c98a1a"),i,.92,0);for(let i of[-t/2+.2,t/2-.2])for(let s of[-.55,.55])k(n,le(.08,.85,.08),G.metal(),s,.42,i);return[1.3,t]},machine(n,e,t){k(n,le(1.8,1.6,1.4),G.paint(e.color||"#8a7a3a"),0,.8,0),k(n,le(1.4,.5,.05),G.paint("#222"),0,1.2,.71);for(let i=0;i<5;i++)k(n,Tt(.05),new Be({color:"#000",emissive:["#ff2020","#20ff40","#ffc020"][i%3],emissiveIntensity:t()<.5?1.5:.1}),-.5+i*.25,1.2,.74);return k(n,Qe(.15,.15,1.2,16),G.chrome(),.5,2.1,-.3),k(n,le(.6,.4,.3),G.metal(),-.4,1.8,0),[1.8,1.4]},pipes(n,e){let t=e.h||3.4;for(let i=0;i<3;i++)k(n,Qe(.08+i*.03,.08+i*.03,t,12),i===1?G.greenMetal():G.metal(),-.4+i*.4,t/2,0);return null},schoolDesk(n){k(n,le(.7,.04,.5),G.wood(),0,.7,0,-.1);for(let[e,t]of[[-.3,-.2],[.3,-.2],[-.3,.2],[.3,.2]])k(n,Qe(.02,.02,.7,8),G.metal(),e,.35,t);return k(n,le(.4,.04,.4),G.wood(),0,.42,-.55),k(n,le(.4,.35,.04),G.wood(),0,.65,-.75),[.75,1]},chalkboard(n,e){if(k(n,le(2.6,1.3,.05),G.paint("#1f3326"),0,1.6,0),k(n,le(2.7,.06,.12),G.wood(),0,.95,.05),e.text){let t=new wt({map:Vn(e.text,{bg:"#1f3326",fg:"#e6e6d8",w:1024,h:512,font:'64px "Comic Sans MS", cursive'}),toneMapped:!0});k(n,Mt("cbtext",()=>new Qt(2.5,1.2)),t,0,1.6,.03,0,0,0,!1)}return null},displayCase(n,e,t){k(n,le(1,.9,1),G.paint("#e8d0d8"),0,.45,0);let i=yn("glass",()=>new ln({color:"#ffffff",roughness:.05,transmission:0,transparent:!0,opacity:.18,metalness:0}));k(n,le(.95,1,.95),i,0,1.4,0,0,0,0,!1);let s=Wn(t()<.5?"dot":"dash");return s.root.scale.setScalar(.55),s.root.position.y=.9,s.nextPose&&s.nextPose(),n.add(s.root),[1,1]},dollStand(n,e,t){k(n,Qe(.35,.4,.15,24),G.paint("#3a1820"),0,.075,0);let i=Wn(t()<.5?"dot":"dash");i.root.position.y=.15;for(let s=0;s<Math.floor(t()*4);s++)i.nextPose();return n.add(i.root),[.7,.7]},plushPile(n,e,t){for(let i=0;i<7;i++)Ir(n,(t()-.5)*1,.12+(i>4?.2:0),(t()-.5)*1,t,1.4);return null},mascotStatue(n,e){let t=Wn(e.kind||"sunny");return k(n,Qe(.9,1,.4,32),G.paint("#6b1f2a"),0,.2,0),t.root.position.y=.4,t.animate&&t.animate(.016,0,0,"idle"),n.add(t.root),n.userData.mascot=t,[1.8,1.8]},bench(n){k(n,le(1.8,.06,.5),G.wood(),0,.48,0),k(n,le(1.8,.4,.05),G.wood(),0,.75,-.25);for(let e of[-.8,.8])k(n,le(.06,.48,.5),G.black(),e,.24,0);return[1.8,.6]},lampPost(n){return k(n,Qe(.07,.1,3.6,12),G.black(),0,1.8,0),k(n,Tt(.2),new Be({color:"#000",emissive:"#ffd9a0",emissiveIntensity:2}),0,3.7,0,0,0,0,!1),[.3,.3]},booth(n,e,t){let i=e.color||["#c4122f","#1f6bc4","#e8a01a"][Math.floor(t()*3)];k(n,le(2.2,1,1.2),G.paint("#e8e0d0"),0,.5,0);for(let r of[-1.05,1.05])k(n,Qe(.05,.05,2.6,8),G.paint(i),r,1.3,.55);return k(n,Mt("roof",()=>new on(1.7,.8,4)),G.paint(i),0,2.9,0,0,Math.PI/4).scale.set(1,1,.75),k(n,le(2,.4,.05),G.shiny(i),0,2.3,.6),Ir(n,-.5,1,0,t,1.6),Ir(n,.4,1,.1,t,1.6),[2.2,1.2]},carousel(n){k(n,Qe(4.2,4.4,.5,48),G.paint("#7a1a2a"),0,.25,0);let e=new lt;n.add(e),k(e,Qe(.25,.25,4.8,16),G.chrome(),0,2.4,0);let t=k(e,Mt("croof",()=>new on(4.6,1.6,48,1,!0)),G.paint("#e8c13a"),0,5.4,0);t.material=yn("croofm",()=>new Be({color:"#d9b030",roughness:.5,side:Dt})),k(e,Qe(4.6,4.6,.4,48,!0),G.paint("#b81a2f"),0,4.5,0);for(let i=0;i<8;i++){let s=i/8*Math.PI*2,r=Math.cos(s)*3.2,o=Math.sin(s)*3.2;k(e,Qe(.04,.04,4,8),G.chrome(),r,2.5,o);let a=new lt;a.position.set(r,1.4,o),a.rotation.y=-s,e.add(a),k(a,Mt("hbody",()=>new ri(.2,.6,8,16)),G.paint(i%2?"#f2f0e8":"#f2c14e"),0,0,0,Math.PI/2),k(a,Mt("hhead",()=>new ri(.12,.3,8,16)),G.paint(i%2?"#f2f0e8":"#f2c14e"),0,.3,.42,.5)}for(let i=0;i<24;i++){let s=i/24*Math.PI*2;k(e,Tt(.07,8,6),new Be({color:"#000",emissive:"#ffcf6a",emissiveIntensity:0}),Math.cos(s)*4.62,4.5,Math.sin(s)*4.62,0,0,0,!1).userData.bulb=!0}return n.userData.spin=e,[9,9]},tree(n,e,t){k(n,Qe(.15,.25,3,10),G.paint("#2a1c12"),0,1.5,0);for(let i=0;i<4;i++)k(n,Mt("branch",()=>new Ot(.02,.07,1.6,6)),G.paint("#2a1c12"),0,2.4+i*.3,0,(t()-.5)*1.6,t()*6,.9);return[.6,.6]},heartCore(n){let e=new lt;e.position.y=3,n.add(e);let t=new ln({color:"#8a0a1a",emissive:"#ff2030",emissiveIntensity:.6,roughness:.3,clearcoat:1});k(e,Tt(1.1,48,32),t,-.45,.2,0),k(e,Tt(1.1,48,32),t,.45,.2,0),k(e,Mt("hcone",()=>new on(1.42,1.9,48)),t,0,-.9,0,Math.PI),k(n,Qe(1.2,1.6,1.2,32),G.metal(),0,.6,0);for(let i=0;i<6;i++){let s=i/6*Math.PI*2;k(n,Qe(.06,.06,4,8),G.black(),Math.cos(s)*1.4,3,Math.sin(s)*1.4,Math.sin(s)*.3,0,Math.cos(s)*.3)}return n.userData.heart=e,n.userData.heartMat=t,[3.2,3.2]},fusebox(n){k(n,le(.8,1,.25),G.paint("#5a5f52"),0,1.4,0),k(n,le(.7,.2,.05),new wt({map:Vn("POWER",{bg:"#e2c63a",fg:"#111"})}),0,2,.13),n.userData.slots=[];for(let e=0;e<3;e++){k(n,le(.15,.4,.05),G.black(),-.22+e*.22,1.35,.13);let t=k(n,Qe(.05,.05,.3,12),dn("#d9a01a"),-.22+e*.22,1.35,.17);t.visible=!1,n.userData.slots.push(t)}return[.8,.3]},lever(n){k(n,le(.5,.7,.2),G.paint("#7a2020"),0,1.3,0);let e=new lt;return e.position.set(0,1.3,.12),n.add(e),k(e,Qe(.03,.03,.5,8),G.chrome(),0,.25,0),k(e,Tt(.07),G.shiny("#111"),0,.5,0),e.rotation.x=.7,n.userData.arm=e,[.5,.3]},keypad(n){k(n,le(.3,.45,.06),G.metal(),0,1.4,0),k(n,le(.24,.08,.02),new Be({color:"#000",emissive:"#30ff60",emissiveIntensity:.5}),0,1.55,.035);for(let e=0;e<12;e++)k(n,le(.05,.04,.02),G.paint("#ccc"),-.07+e%3*.07,1.47-Math.floor(e/3)*.055,.035,0,0,0,!1);return null},valve(n){k(n,Qe(.12,.12,1.6,16),G.greenMetal(),0,.8,0);let e=new lt;e.position.set(0,1.1,.2),n.add(e),k(e,Mt("vwheel",()=>new Vt(.25,.03,10,32)),G.paint("#b81a1a"),0,0,0);for(let t=0;t<3;t++)k(e,le(.5,.03,.03),G.paint("#b81a1a"),0,0,0,0,0,t*Math.PI/3);return n.userData.wheel=e,[.5,.5]},generator(n){return k(n,le(1.6,1.1,1),G.paint("#b8461a"),0,.55,0),k(n,Qe(.3,.3,.9,24),G.metal(),.3,1.2,0,0,0,Math.PI/2),k(n,le(.4,.3,.3),G.black(),-.5,1.25,0),k(n,Tt(.06),new Be({color:"#000",emissive:"#ff3010",emissiveIntensity:1}),-.5,1.25,.16).userData.light=!0,[1.6,1]},gearbox(n){k(n,le(1.2,1.4,.6),G.paint("#3a4a5a"),0,.7,0),n.userData.slots=[];for(let e=0;e<4;e++){let t=k(n,Mt("gear",ld),dn("#c0c4c8","#404448"),-.38+e%2*.76*.5+(e>=2?.38:0),.95-Math.floor(e/2)*.5,.32);t.position.x=-.3+e%2*.6,t.position.y=1-Math.floor(e/2)*.55,t.scale.setScalar(1.4),t.visible=!1,n.userData.slots.push(t),k(n,Qe(.03,.03,.1,8),G.chrome(),t.position.x,t.position.y,.32,Math.PI/2)}return[1.2,.6]},musicBox(n,e){k(n,le(.6,.8,.6),G.paint("#e8d8f0"),0,.4,0),k(n,le(.5,.35,.5),G.paint(e.color||"#b8a6ff"),0,.97,0);let t=new lt;t.position.y=1.2,n.add(t);let i=e.symbol||"star",s=new Be({color:e.color||"#ffd84d",emissive:e.color||"#ffd84d",emissiveIntensity:.25,roughness:.3});if(i==="star"){let o=new Hn;for(let a=0;a<10;a++){let l=a/10*Math.PI*2+Math.PI/2,c=a%2?.08:.2;a?o.lineTo(Math.cos(l)*c,Math.sin(l)*c):o.moveTo(Math.cos(l)*c,Math.sin(l)*c)}k(t,new ks(o,{depth:.05,bevelSize:.01,bevelThickness:.01}),s,0,.2,0)}else if(i==="moon")k(t,new Vt(.15,.06,12,32,Math.PI*1.3),s,0,.2,0,0,0,.8);else if(i==="cloud")for(let[o,a,l]of[[-.1,.18,.09],[0,.24,.11],[.11,.18,.09]])k(t,Tt(l),s,o,a,0);else if(i==="sun"){k(t,Tt(.11),s,0,.22,0);for(let o=0;o<8;o++){let a=o/8*Math.PI*2;k(t,Mt("ray",()=>new on(.03,.1,6)),s,Math.cos(a)*.18,.22+Math.sin(a)*.18,0,0,0,a-Math.PI/2)}}k(t,Qe(.02,.02,.2,8),G.chrome(),0,.05,0);let r=new lt;return r.position.set(.32,.95,0),n.add(r),k(r,Qe(.02,.02,.15,8),G.chrome(),.05,0,0,0,0,Math.PI/2),k(r,Mt("keyloop",()=>new Vt(.05,.015,8,16)),G.chrome(),.14,.05,0,0,Math.PI/2),k(r,Mt("keyloop",()=>new Vt(.05,.015,8,16)),G.chrome(),.14,-.05,0,0,Math.PI/2),n.userData.top=t,n.userData.key=r,n.userData.symMat=s,[.6,.6]},bookSlot(n){return k(n,le(1.6,1.2,.5),G.darkWood(),0,.6,0),k(n,le(1.4,.06,.4),G.wood(),0,1.23,0),k(n,le(1.2,.2,.02),new wt({map:Vn("RESTRICTED",{bg:"#3a1a10",fg:"#e8c070",font:"bold 54px Georgia, serif"})}),0,1,.26),n.userData.slots=[],["#b81a1a","#1a4ab8","#1a8a3a"].forEach((e,t)=>{let i=k(n,le(.12,.4,.3),dn(e),-.3+t*.3,1.46,0);i.visible=!1,n.userData.slots.push(i)}),[1.6,.5]},heartCable(n){k(n,le(.7,1.4,.4),G.paint("#3a0a12"),0,.7,0);let e=k(n,Qe(.12,.12,.4,16),new Be({color:"#400",emissive:"#ff2030",emissiveIntensity:1.2}),0,1.1,.3,Math.PI/2);return k(n,Qe(.06,.06,3,8),G.black(),0,2.8,0),n.userData.plug=e,[.7,.4]},console(n){k(n,le(1.8,1,.8),G.metal(),0,.5,0),k(n,le(1.7,.05,.7),G.black(),0,1.03,.05,-.3),k(n,le(1.4,.8,.05),new Be({color:"#000",emissive:"#ff3040",emissiveIntensity:.6}),0,1.7,-.3);for(let e=0;e<8;e++)k(n,Tt(.04),new Be({color:"#000",emissive:e%2?"#30ff60":"#ff3030",emissiveIntensity:1.5}),-.6+e*.17,1.08,.2);return[1.8,.8]},liftGate(n){k(n,le(2.4,.15,2.4),G.metal(),0,.075,0);for(let e of[-1.2,1.2])k(n,le(.1,3,.1),G.paint("#c9a01a"),e,1.5,1.2);return null},tokenSlot(n){return k(n,Qe(.35,.4,1.1,24),G.paint("#5a1a6b"),0,.55,0),k(n,le(.5,.15,.05),new wt({map:Vn("INSERT STARS",{bg:"#2a0a3a",fg:"#ffd84d",font:"bold 44px Impact"})}),0,.9,.36),[.8,.8]},fuse(n){return k(n,Qe(.05,.05,.3,12),dn("#d9a01a"),0,.15,0,0,0,Math.PI/2),k(n,Qe(.055,.055,.05,12),G.chrome(),-.13,.15,0,0,0,Math.PI/2),k(n,Qe(.055,.055,.05,12),G.chrome(),.13,.15,0,0,0,Math.PI/2),null},key(n,e){let t=dn(e.color||"#e0b030");return k(n,Mt("keyring",()=>new Vt(.06,.018,8,20)),t,-.1,.05,0,Math.PI/2),k(n,le(.2,.02,.03),t,.05,.05,0),k(n,le(.02,.02,.06),t,.12,.05,.03),null},keycard(n,e){return k(n,le(.18,.01,.28),dn(e.color||"#3080ff"),0,.02,0),null},gear(n){return k(n,Mt("gear",ld),dn("#c0c4c8","#606468"),0,.05,0,Math.PI/2).scale.setScalar(1.2),null},battery(n){return k(n,Qe(.05,.05,.2,12),dn("#30a040","#30ff60"),0,.1,0),k(n,Qe(.02,.02,.03,8),G.chrome(),0,.215,0),null},tape(n){return k(n,le(.19,.025,.1),dn("#222","#ff4040"),0,.02,0),k(n,le(.15,.027,.05),G.paint("#e8e0c8"),0,.02,.01,0,0,0,!1),null},note(n){let e=new Be({map:nd(),roughness:.9,emissive:"#fff8e0",emissiveIntensity:.12,side:Dt});return k(n,Mt("notep",()=>new Qt(.22,.28)),e,0,.012,0,-Math.PI/2,0,.3,!1),null},book(n,e){return k(n,le(.25,.06,.32),dn(e.color||"#b81a1a"),0,.03,0),k(n,le(.23,.05,.3),G.paint("#f0e8d0"),.015,.03,0,0,0,0,!1),null},canister(n){return k(n,le(.3,.45,.18),dn("#c42020","#601010"),0,.23,0),k(n,Qe(.04,.04,.08,8),G.black(),.08,.5,0),null},star(n){let e=new Hn;for(let t=0;t<10;t++){let i=t/10*Math.PI*2+Math.PI/2,s=t%2?.07:.17;t?e.lineTo(Math.cos(i)*s,Math.sin(i)*s):e.moveTo(Math.cos(i)*s,Math.sin(i)*s)}return k(n,Mt("starG",()=>new ks(e,{depth:.04,bevelSize:.01,bevelThickness:.01})),dn("#ffd84d","#ffb000"),0,.5,0),null},drawing(n){let e=new Be({map:Vn(`ME + SUNNY
\u2665`,{bg:"#f4f0e0",fg:"#d48a1a",w:256,h:256,font:'bold 40px "Comic Sans MS", cursive'}),emissive:"#ffffff",emissiveIntensity:.15,side:Dt});return k(n,Mt("drawp",()=>new Qt(.3,.3)),e,0,.012,0,-Math.PI/2,0,.2,!1),null},file(n){return k(n,le(.25,.04,.33),dn("#c9a060","#806030"),0,.02,0),k(n,le(.15,.042,.05),G.paint("#b81a1a"),0,.02,.05,0,0,0,!1),null}};function ld(){let n=new Hn,e=10;for(let s=0;s<e*2;s++){let r=s/(e*2)*Math.PI*2,o=s%2?.09:.12,a=r+Math.PI/(e*2);s===0?n.moveTo(Math.cos(r)*o,Math.sin(r)*o):n.lineTo(Math.cos(r)*o,Math.sin(r)*o),n.lineTo(Math.cos(a)*o,Math.sin(a)*o)}let t=new Zi;t.absarc(0,0,.03,0,Math.PI*2,!0),n.holes.push(t);let i=new ks(n,{depth:.03,bevelEnabled:!1});return i.translate(0,0,-.015),i}function Ir(n,e,t,i,s,r=1){let o=[["#f2b822","#f6e3b8"],["#3fa34d","#c9e39a"],["#b8a6ff","#efe8f7"],["#d4142a","#f3e6dc"],["#7a5130","#e8d3a8"]],[a,l]=o[Math.floor(s()*o.length)],c=.12*r,h=new lt;h.position.set(e,t+c,i),h.rotation.set((s()-.5)*.8,(s()-.5)*1.5,(s()-.5)*.8),n.add(h),k(h,Tt(c,20,14),Pt(a),0,0,0,0,0,0,!1),k(h,Tt(c*.45,12,8),Pt(l),0,-c*.25,c*.8,0,0,0,!1),s()<.7?(k(h,Tt(c*.18,10,8),un("#111"),-c*.35,c*.25,c*.85,0,0,0,!1),k(h,Tt(c*.18,10,8),un("#111"),c*.35,c*.25,c*.85,0,0,0,!1)):k(h,Tt(c*.12,8,6),Pt("#f4f1ea"),c*.3,c*.3,c*.85,0,0,0,!1),k(h,Tt(c*.35,12,8),Pt(a),-c*.75,c*.75,0,0,0,0,!1),k(h,Tt(c*.35,12,8),Pt(a),c*.75,c*.75,0,0,0,0,!1)}function Pn(n,e={},t=Math.random){let i=new lt,s=sx[n];if(!s)throw new Error("Unknown prop "+n);let r=s(i,e,t);return{obj:i,solid:r}}function Pr(n,e,t){let i,s,r;n==="poster"?(i=ju(e,t),s=.9,r=1.35):n==="graffiti"?(i=Qu(e,t),s=2.4,r=1.2):(i=Vn(e,t||{}),s=t&&t.ww||1.6,r=t&&t.hh||.4);let o=new Be({map:i,transparent:n==="graffiti",roughness:.8,depthWrite:n!=="graffiti",polygonOffset:!0,polygonOffsetFactor:-2});t&&t.emissive&&(o.emissive=new Ae("#ffffff"),o.emissiveMap=i,o.emissiveIntensity=t.emissive);let a=new ke(new Qt(s,r),o);return a.receiveShadow=!0,a}var ge=2.5,rx=new Set(["#","%"]),Lr=[[0,-1],[1,0],[0,1],[-1,0]],ta=class{constructor(e,t){this.game=e,this.ch=t,this.theme=t.theme,this.H=this.theme.wallHeight||3.4,this.group=new lt,this.rows=t.map,this.h=this.rows.length,this.w=Math.max(...this.rows.map(i=>i.length)),this.grid=new Uint8Array(this.w*this.h),this.doors=[],this.doorAt=new Map,this.lamps=[],this.waypoints={},this.entities=[],this.staticBoxes=new Map,this.occupied=new Set,this.rnd=gn(t.id*977+13)}key(e,t){return t*this.w+e}char(e,t){let i=this.rows[t];return i&&e>=0&&e<i.length?i[e]:"#"}isWall(e,t){return e<0||t<0||e>=this.w||t>=this.h?!0:this.grid[this.key(e,t)]===1}isFloor(e,t){return!this.isWall(e,t)}tileOf(e,t){return[Math.floor(e/ge),Math.floor(t/ge)]}center(e,t,i=0){return new C(e*ge+ge/2,i,t*ge+ge/2)}build(){let e=this.ch.legend||{};for(let t=0;t<this.h;t++)for(let i=0;i<this.w;i++){let s=this.char(i,t),r=e[s];rx.has(s)&&!r?this.grid[this.key(i,t)]=1:s==="D"||r&&r.type==="door"?this.grid[this.key(i,t)]=2:this.grid[this.key(i,t)]=0}for(let t=0;t<this.h;t++)for(let i=0;i<this.w;i++){let s=this.char(i,t),r=e[s];s==="P"?this.spawn={x:i,z:t}:s==="D"?this.addDoor(i,t,{style:this.theme.doorStyle||"door"}):r&&r.type==="door"?this.addDoor(i,t,r):s==="L"?this.addLamp(i,t,{}):s==="H"?this.entities.push({x:i,z:t,def:{type:"locker",prop:this.theme.lockerProp}}):s==="B"?this.entities.push({x:i,z:t,def:{type:"battery"}}):s==="x"?this.entities.push({x:i,z:t,def:{type:"prop",prop:Ar(this.rnd,this.theme.clutter||["crate","boxes","barrel"]),solid:!0}}):r?(r.type==="lamp"?this.addLamp(i,t,r):this.entities.push({x:i,z:t,def:r,char:s}),r.lamp&&this.addLamp(i,t,r.lamp===!0?{}:r.lamp)):s>="a"&&s<="z"&&s!=="x"&&(this.waypoints[s]={x:i,z:t})}return this.buildGeometry(),this.decorate(),this}buildGeometry(){let e=this.H,t=this.theme,i=t.hedge?new Be({map:Gc(),roughness:1,bumpMap:Gc(),bumpScale:3}):new Be({map:Rr(t.wall||{}),roughness:.85,bumpMap:Rr(t.wall||{}),bumpScale:1.5}),s=t.wall2?new Be({map:Rr(t.wall2),roughness:.85,bumpMap:Rr(t.wall2),bumpScale:1.5}):i,r={pos:[],nor:[],uv:[]},o={pos:[],nor:[],uv:[]},a=(v,x,R,T,A,P,w,b,L,z)=>{v.pos.push(...x,...R,...T,...x,...T,...A);for(let F=0;F<6;F++)v.nor.push(...P);v.uv.push(w,L,b,L,b,z,w,L,b,z,w,z)};this.wallQuad=a;let l=t.hedge?1/2.5:1/ge,c=t.hedge?e/2.5:1,h=(v,x,R,T,A,P,w=0,b=e)=>{let L=Math.hypot(T-x,A-R),z=(Math.abs(P[0])>0?R:x)*l;a(v,[x,w,R],[T,w,A],[T,b,A],[x,b,R],P,z,z+L*l,w/e*c,b/e*c)};this.face=h;for(let v=0;v<this.h;v++)for(let x=0;x<this.w;x++){if(!this.isWall(x,v))continue;let R=this.char(x,v)==="%"?o:r,T=x*ge,A=T+ge,P=v*ge,w=P+ge;this.isWall(x,v-1)||h(R,A,P,T,P,[0,0,-1]),this.isWall(x,v+1)||h(R,T,w,A,w,[0,0,1]),this.isWall(x-1,v)||h(R,T,P,T,w,[-1,0,0]),this.isWall(x+1,v)||h(R,A,w,A,P,[1,0,0]),this.addBox(x,v,{minX:T,maxX:A,minZ:P,maxZ:w})}for(let v of this.doors)this.doorFrameGeometry(v,r);let u=(v,x)=>{if(!v.pos.length)return;let R=new It;R.setAttribute("position",new qe(v.pos,3)),R.setAttribute("normal",new qe(v.nor,3)),R.setAttribute("uv",new qe(v.uv,2));let T=new ke(R,x);T.receiveShadow=!0,T.castShadow=!0,this.group.add(T)};u(r,i),s!==i&&u(o,s);let d={pos:[],nor:[],uv:[]},f={pos:[],nor:[],uv:[]},g=t.floorScale||1;for(let v=0;v<this.h;v++)for(let x=0;x<this.w;x++){if(this.isWall(x,v))continue;let R=x*ge,T=R+ge,A=v*ge,P=A+ge;a(d,[R,0,P],[T,0,P],[T,0,A],[R,0,A],[0,1,0],R/ge*g,T/ge*g,-P/ge*g,-A/ge*g),t.ceiling!==null&&a(f,[R,e,A],[T,e,A],[T,e,P],[R,e,P],[0,-1,0],R/ge,T/ge,A/ge,P/ge)}let y=t.floor||{kind:"concrete"},m=Ii(y.kind,y.opts||{}),p=new Be({map:m,roughness:y.rough??.8,metalness:y.metal||0,bumpMap:m,bumpScale:1}),M=(v,x,R)=>{let T=new It;T.setAttribute("position",new qe(v.pos,3)),T.setAttribute("normal",new qe(v.nor,3)),T.setAttribute("uv",new qe(v.uv,2));let A=new ke(T,x);return A.receiveShadow=!0,A.castShadow=R,this.group.add(A),A};if(M(d,p,!1),t.ceiling!==null&&f.pos.length){let v=t.ceiling||{kind:"concrete",opts:{a:"#3a3835"}};M(f,new Be({map:Ii(v.kind,v.opts||{}),roughness:.95}),!1)}if(t.hedge){let v={pos:[],nor:[],uv:[]};for(let x=0;x<this.h;x++)for(let R=0;R<this.w;R++){if(!this.isWall(R,x))continue;let T=R*ge,A=T+ge,P=x*ge,w=P+ge;a(v,[T,e,w],[A,e,w],[A,e,P],[T,e,P],[0,1,0],T/2.5,A/2.5,w/2.5,P/2.5)}M(v,i,!1)}}addBox(e,t,i){let s=this.key(e,t);this.staticBoxes.has(s)||this.staticBoxes.set(s,[]),this.staticBoxes.get(s).push(i)}addDoor(e,t,i){let s=this.isWall(e-1,t)&&this.isWall(e+1,t),r={x:e,z:t,alongX:s,id:i.id||`door_${e}_${t}`,name:i.name||"Door",lock:i.lock||null,lockText:i.lockText,style:i.style||this.theme.doorStyle||"door",open:!1,amount:0,target:0,swing:1,def:i};this.doors.push(r),this.doorAt.set(this.key(e,t),r)}doorFrameGeometry(e,t){let i=this.H,s=1.35,r=2.4,o=e.x*ge+ge/2,a=e.z*ge+ge/2,l=(ge-s)/2,c=this.face;if(e.alongX){let p=e.x*ge,M=p+ge,v=e.z*ge,x=v+ge;for(let[R,T]of[[p,p+l],[M-l,M]])c(t,T,v,R,v,[0,0,-1]),c(t,R,x,T,x,[0,0,1]),R===p?c(t,T,x,T,v,[1,0,0]):c(t,R,v,R,x,[-1,0,0]),this.addBox(e.x,e.z,{minX:R,maxX:T,minZ:v,maxZ:x});c(t,p+l+s,v,p+l,v,[0,0,-1],r,i),c(t,p+l,x,p+l+s,x,[0,0,1],r,i),this.wallQuad(t,[p+l,r,v],[p+l+s,r,v],[p+l+s,r,x],[p+l,r,x],[0,-1,0],0,1,0,.1)}else{let p=e.x*ge,M=p+ge,v=e.z*ge,x=v+ge;for(let[R,T]of[[v,v+l],[x-l,x]])c(t,p,R,p,T,[-1,0,0]),c(t,M,T,M,R,[1,0,0]),R===v?c(t,p,T,M,T,[0,0,1]):c(t,M,R,p,R,[0,0,-1]),this.addBox(e.x,e.z,{minX:p,maxX:M,minZ:R,maxZ:T});c(t,p,v+l,p,v+l+s,[-1,0,0],r,i),c(t,M,v+l+s,M,v+l,[1,0,0],r,i),this.wallQuad(t,[p,r,v+l],[M,r,v+l],[M,r,v+l+s],[p,r,v+l+s],[0,-1,0],0,1,0,.1)}let h=new lt,u=new lt,d=e.style==="shutter",f=d?G.metal():e.style==="gate"?G.black():G.darkWood();if(d){let p=new ke(new Ht(s,r,.08),f);p.castShadow=p.receiveShadow=!0;for(let M=0;M<10;M++){let v=new ke(new Ht(s,.03,.1),G.black());v.position.y=-r/2+M*.24,p.add(v)}if(p.position.y=r/2,u.add(p),e.lock){let M=new ke(new Qt(s*.9,.3),new Be({map:Vn(e.lockText||"NO POWER",{bg:"#e2c63a",fg:"#111",font:"bold 60px Impact"})}));M.position.set(0,1.4,.045),u.add(M);let v=M.clone();v.rotation.y=Math.PI,v.position.z=-.045,u.add(v)}h.add(u),h.position.set(o,0,a),e.alongX||(h.rotation.y=Math.PI/2)}else{let p=new ke(new Ht(s-.04,r-.03,.07),f);p.castShadow=p.receiveShadow=!0,p.position.set((s-.04)/2,r/2,0),u.add(p);for(let x of[.7,1.7]){let R=new ke(new Ht(s*.7,.7,.09),G.wood());R.position.set(s/2,x,0),R.castShadow=!0,u.add(R)}let M=new ke(new an(.045,16,12),G.chrome());M.position.set(s-.15,1.05,.07),u.add(M);let v=M.clone();if(v.position.z=-.07,u.add(v),e.lock){let x=new ke(new Qt(.5,.16),new Be({map:Vn(e.lockText||"LOCKED",{bg:"#2a1a12",fg:"#e8c070",font:"bold 48px Georgia"})}));x.position.set(s/2,1.55,.05),u.add(x);let R=x.clone();R.rotation.y=Math.PI,R.position.z=-.05,u.add(R)}h.add(u),e.alongX?h.position.set(o-s/2+.02,0,a):(h.position.set(o,0,a+s/2-.02),h.rotation.y=Math.PI/2)}let g=G.darkWood(),y=new Ht(.1,r,.14),m=new Ht(s+.2,.1,.14);for(let p of[-1,1])for(let M of[-ge/2,ge/2]){let v=new ke(y,g),x=new ke(m,g);e.alongX?(v.position.set(o+p*(s/2+.05),r/2,a+M),x.position.set(o,r+.05,a+M)):(v.position.set(o+M,r/2,a+p*(s/2+.05)),v.rotation.y=Math.PI/2,x.position.set(o+M,r+.05,a),x.rotation.y=Math.PI/2),this.group.add(v),p>0&&this.group.add(x)}this.group.add(h),e.hinge=h,e.panel=u,e.opening=s,e.center=new C(o,1.2,a),e.interactMesh=u,u.traverse(p=>{p.userData.door=e})}updateDoors(e){for(let t of this.doors){let i=t.open?1:0;if(Math.abs(t.amount-i)<.001)continue;let s=t.slam?6:t.style==="shutter"?.8:2.2;t.amount+=Math.sign(i-t.amount)*Math.min(Math.abs(i-t.amount),e*s),t.style==="shutter"?t.panel.position.y=t.amount*2.3:t.panel.rotation.y=-t.swing*t.amount*1.75,t.amount===i&&(t.slam=!1)}}doorBlocks(e){return e.amount<.6}doorBox(e){let t=e.x*ge+ge/2,i=e.z*ge+ge/2,s=e.opening/2;return e.alongX?{minX:t-s,maxX:t+s,minZ:i-.12,maxZ:i+.12}:{minX:t-.12,maxX:t+.12,minZ:i-s,maxZ:i+s}}boxesNear(e,t,i=1){let[s,r]=this.tileOf(e,t),o=[];for(let a=-i;a<=i;a++)for(let l=-i;l<=i;l++){let c=this.key(s+l,r+a);if(s+l<0||r+a<0||s+l>=this.w||r+a>=this.h){o.push({minX:(s+l)*ge,maxX:(s+l+1)*ge,minZ:(r+a)*ge,maxZ:(r+a+1)*ge});continue}let h=this.staticBoxes.get(c);h&&o.push(...h);let u=this.doorAt.get(c);u&&this.doorBlocks(u)&&o.push(this.doorBox(u))}return o}collide(e,t){for(let i=0;i<3;i++){let s=!1;for(let r of this.boxesNear(e.x,e.z)){let o=Math.max(r.minX,Math.min(e.x,r.maxX)),a=Math.max(r.minZ,Math.min(e.z,r.maxZ)),l=e.x-o,c=e.z-a,h=l*l+c*c;if(h<t*t)if(s=!0,h>1e-8){let u=Math.sqrt(h),d=t-u;e.x+=l/u*d,e.z+=c/u*d}else{let u=e.x-r.minX,d=r.maxX-e.x,f=e.z-r.minZ,g=r.maxZ-e.z,y=Math.min(u,d,f,g);y===u?e.x=r.minX-t:y===d?e.x=r.maxX+t:y===f?e.z=r.minZ-t:e.z=r.maxZ+t}}if(!s)break}}los(e,t,i,s){let r=i-e,o=s-t,a=Math.hypot(r,o),l=Math.ceil(a/.3);for(let c=1;c<l;c++){let h=e+r*c/l,u=t+o*c/l,[d,f]=this.tileOf(h,u);if(this.isWall(d,f))return!1;let g=this.doorAt.get(this.key(d,f));if(g&&this.doorBlocks(g)&&(g.alongX?Math.abs(u-(f*ge+ge/2)):Math.abs(h-(d*ge+ge/2)))<.3||g&&(g.alongX?Math.abs(h-(d*ge+ge/2)):Math.abs(u-(f*ge+ge/2)))>g.opening/2)return!1}return!0}findPath(e,t,i,s,r){if(this.isWall(i,s))return null;let o=this.w,a=this.h,l=t*o+e,c=s*o+i,h=new Float32Array(o*a).fill(1/0),u=new Int32Array(o*a).fill(-1),d=new Uint8Array(o*a),f=[l];h[l]=0;let g=p=>Math.abs(p%o-i)+Math.abs(Math.floor(p/o)-s),y=new Float32Array(o*a).fill(1/0);y[l]=g(l);let m=0;for(;f.length&&m++<6e3;){let p=0;for(let R=1;R<f.length;R++)y[f[R]]<y[f[p]]&&(p=R);let M=f[p];if(M===c){let R=[],T=M;for(;T!==-1;)R.push({x:T%o,z:Math.floor(T/o)}),T=u[T];return R.reverse()}f.splice(p,1),d[M]=1;let v=M%o,x=Math.floor(M/o);for(let[R,T]of Lr){let A=v+R,P=x+T;if(this.isWall(A,P))continue;let w=P*o+A;if(d[w])continue;let b=this.doorAt.get(w);if(b&&(r&&!r(b)||(b.alongX?R!==0:T!==0)))continue;let L=this.doorAt.get(M);if(L&&(L.alongX?R!==0:T!==0))continue;let z=h[M]+1;z<h[w]&&(u[w]=M,h[w]=z,y[w]=z+g(w),f.includes(w)||f.push(w))}}return null}wallDir(e,t,i){let s=i!=null?[i,0,1,2,3]:[0,1,2,3];for(let r of s){let[o,a]=Lr[r];if(this.isWall(e+o,t+a)&&!this.doorAt.has(this.key(e+o,t+a)))return r}return-1}dirVec(e){return Lr[e]}addLamp(e,t,i){let s=this.center(e,t,this.H-.15);i.pos&&s.set(i.pos[0],i.pos[1],i.pos[2]);let r=new Ae(i.color||this.theme.lampColor||"#ffd9a0"),o=new lt;o.position.copy(s);let a=this.theme.ceiling===null,l;if(a){let{obj:d}=Pn("lampPost");d.position.set(s.x,0,s.z),this.group.add(d),s.y=3.7,o.visible=!1,l=d.children[1].material}if(!a){let d=new ke(new on(.35,.25,24,1,!0),new Be({color:"#2a2a2a",roughness:.6,metalness:.5,side:Dt}));d.position.y=0,o.add(d);let f=new ke(new Ot(.01,.01,.3,4),G.black());f.position.y=.25,o.add(f)}l?l.emissive.copy(r):l=new Be({color:"#000",emissive:r,emissiveIntensity:3});let c=new ke(new an(a?.2:.09,16,12),l);c.position.y=-.1,o.add(c);let h=new ke(new Uo(ge*(a?1.8:1.2),32),new wt({map:ox(),color:r,transparent:!0,opacity:.18,depthWrite:!1,blending:On}));h.rotation.x=-Math.PI/2,h.position.set(s.x,.02,s.z),this.group.add(h),this.group.add(o);let u={pos:s.clone().setY(s.y-.2),color:r,intensity:(i.intensity||this.theme.lampIntensity||20)*2.5,flicker:i.flicker??this.rnd()<.3,on:i.on??(i.off?!1:this.theme.lampsOn??!0),bulbMat:l,pool:h,fixture:o,group:i.group,level:1};return this.lamps.push(u),this.setLampOn(u,u.on),u}setLampOn(e,t){e.on=t,e.bulbMat.emissiveIntensity=t?3:0,e.pool.visible=t}decorate(){let e=this.theme,t=this.rnd,i=e.decor||[],s=e.decorDensity??.12,r=new Set;for(let o of this.entities)for(let a=-1;a<=1;a++)for(let l=-1;l<=1;l++)r.add(this.key(o.x+l,o.z+a));for(let o of this.doors)for(let a=-1;a<=1;a++)for(let l=-1;l<=1;l++)r.add(this.key(o.x+l,o.z+a));this.spawn&&r.add(this.key(this.spawn.x,this.spawn.z));for(let o of Object.values(this.waypoints))r.add(this.key(o.x,o.z));this.decorReserved=r;for(let o=1;o<this.h-1;o++)for(let a=1;a<this.w-1;a++){if(this.isWall(a,o)||this.doorAt.has(this.key(a,o))||r.has(this.key(a,o)))continue;let l=0;for(let g=-1;g<=1;g++)for(let y=-1;y<=1;y++)this.isWall(a+y,o+g)||l++;let c=this.wallDir(a,o);if(c>=0&&t()<(e.decalDensity??.07)){let[g,y]=Lr[c],m=t()<.6&&e.posters?"poster":"graffiti",p;if(m==="poster"&&e.posters){let M=Ar(t,e.posters);p=Pr("poster",M[0],M[1])}else e.graffiti&&(p=Pr("graffiti",Ar(t,e.graffiti),e.graffitiColor||"#8a0c14"));if(p){let M=this.center(a,o,m==="poster"?1.7:1.9+t()*.4);M.x+=g*(ge/2-.02),M.z+=y*(ge/2-.02),p.position.copy(M),p.rotation.y=Math.atan2(-g,-y),p.rotation.z=(t()-.5)*.12,this.group.add(p)}}if(l<7||t()>s||!i.length)continue;let h=Ar(t,i),{obj:u,solid:d}=Pn(h,{},t),f=this.center(a,o);if(c>=0&&d){let[g,y]=Lr[c],m=d[1];f.x+=g*(ge/2-m/2-.05),f.z+=y*(ge/2-m/2-.05),u.rotation.y=Math.atan2(-g,-y);let p=[Math.abs(g)?m/2:d[0]/2,Math.abs(y)?m/2:d[0]/2];this.addBox(a,o,{minX:f.x-p[0],maxX:f.x+p[0],minZ:f.z-p[1],maxZ:f.z+p[1]})}else if(d){if(l<9)continue;u.rotation.y=Math.floor(t()*4)*Math.PI/2;let g=Math.max(d[0],d[1])/2;this.addBox(a,o,{minX:f.x-g,maxX:f.x+g,minZ:f.z-g,maxZ:f.z+g}),this.occupied.add(this.key(a,o))}else f.x+=(t()-.5)*.8,f.z+=(t()-.5)*.8,u.rotation.y=t()*6;u.position.copy(f),h==="mobile"&&(u.position.y=this.H),this.group.add(u),u.userData.spin&&(this.spinners||(this.spinners=[])).push(u.userData.spin)}}},ea;function ox(){if(ea)return ea;let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.4,"rgba(255,255,255,0.4)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),ea=new Bn(n),ea}var Zc=1.62,ax=.95,na=class{constructor(e){this.game=e,this.pos=new C,this.vel=new C,this.yaw=0,this.pitch=0,this.eye=Zc,this.crouching=!1,this.sprinting=!1,this.stamina=1,this.exhausted=!1,this.battery=1,this.flashOn=!0,this.bob=0,this.stepDist=0,this.hidden=null,this.radius=.32,this.lean=0,this.moveAmount=0,this.frozen=!1,this.cam=e.camera;let t=this.flashlight=new Ei("#fff1d6",55,30,.44,.5,1.6);t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=.15,t.shadow.camera.far=30,t.shadow.bias=-4e-4,t.shadow.normalBias=.02,this.flTarget=new At,t.target=this.flTarget,e.scene.add(t),e.scene.add(this.flTarget),this.flDir=new C(0,0,-1),this.fill=new En("#8090b0",.6,5,2),e.scene.add(this.fill)}attach(e){e.add(this.flashlight),e.add(this.flTarget),e.add(this.fill)}place(e,t,i=0){this.pos.set(e,0,t),this.yaw=i,this.pitch=0,this.vel.set(0,0,0),this.hidden=null,this.crouching=!1,this.eye=Zc,this.flDir.set(-Math.sin(i),0,-Math.cos(i))}get forward(){return new C(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}get noiseRadius(){return this.hidden||this.moveAmount<.1?0:this.sprinting?16:this.crouching?2.2:6.5}update(e,t){let i=this.game,[s,r]=t.consumeMouse(),o=.0022*t.sensitivity;if(this.frozen||(this.yaw-=s*o,this.pitch=Ci(this.pitch-r*o*(t.invert?-1:1),-1.45,1.45)),this.hidden){let T=this.hidden.yaw,A=this.yaw-T;for(;A>Math.PI;)A-=Math.PI*2;for(;A<-Math.PI;)A+=Math.PI*2;this.yaw=T+Ci(A,-.5,.5),this.pitch=Ci(this.pitch,-.3,.3),this.updateCamera(e),this.updateFlash(e,t),this.stamina=Math.min(1,this.stamina+e*.25);return}let a=0,l=0;this.frozen||((t.down("KeyW")||t.down("ArrowUp"))&&(l+=1),(t.down("KeyS")||t.down("ArrowDown"))&&(l-=1),(t.down("KeyA")||t.down("ArrowLeft"))&&(a-=1),(t.down("KeyD")||t.down("ArrowRight"))&&(a+=1));let c=t.down("KeyC");c!==this.crouching&&(this.crouching=c);let h=(t.down("ShiftLeft")||t.down("ShiftRight"))&&l>0&&!this.crouching;this.exhausted&&this.stamina>.35&&(this.exhausted=!1),this.sprinting=h&&!this.exhausted&&this.stamina>0;let u=i.settings.difficulty==="easy"?1.08:1,d=(this.sprinting?5.7:this.crouching?1.6:3.1)*u,f=Math.hypot(a,l)||1,g=this.forward,y=new C(-g.z,0,g.x),m=new C().addScaledVector(g,l/f).addScaledVector(y,a/f).multiplyScalar(d),p=12;this.vel.x=ji(this.vel.x,m.x,p,e),this.vel.z=ji(this.vel.z,m.z,p,e);let M=this.pos.clone();this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,i.level.collide(this.pos,this.radius),i.collideDynamic(this.pos,this.radius);let v=Math.hypot(this.pos.x-M.x,this.pos.z-M.z);this.moveAmount=v/Math.max(e,1e-4)/3.1,this.sprinting&&v>.001?(this.stamina-=e/5.5,this.stamina<=0&&(this.stamina=0,this.exhausted=!0,i.audio.burst(null,900,.6,.12,"bandpass"))):this.stamina=Math.min(1,this.stamina+e/(this.crouching?4:6)),this.stepDist+=v;let x=this.sprinting?2:this.crouching?1.1:1.5;if(this.stepDist>x){this.stepDist=0;let T=i.level.theme.footstep||"hard";i.audio.footstep(T,this.sprinting?1.4:this.crouching?.35:.8);let A=this.noiseRadius;A>0&&i.emitNoise(this.pos,A,"step")}this.bob+=v*(this.sprinting?2.4:2.8);let R=this.crouching?ax:Zc;this.eye=ji(this.eye,R,10,e),this.updateCamera(e),this.updateFlash(e,t)}updateCamera(e){let t=this.cam,i=this.hidden?0:Math.min(1,this.moveAmount)*(this.sprinting?.06:.035),s=Math.sin(this.bob*2)*i,r=Math.cos(this.bob)*i*.6,o=new C(Math.cos(this.yaw),0,-Math.sin(this.yaw));t.position.set(this.pos.x+o.x*r,this.eye+s,this.pos.z+o.z*r);let a=this.game.shake||0;t.rotation.order="YXZ",t.rotation.set(this.pitch+(Math.random()-.5)*a*.05,this.yaw+(Math.random()-.5)*a*.05,Math.sin(this.bob)*i*.3)}updateFlash(e,t){let i=this.game;if(t.hit("KeyF")&&!this.frozen&&(this.battery>0?(this.flashOn=!this.flashOn,i.audio.click()):i.ui.toast("Flashlight is dead \u2014 find batteries")),this.flashOn){let l=i.settings.difficulty==="easy"?260:190;this.battery=Math.max(0,this.battery-e/l),this.battery<=0&&(this.flashOn=!1,i.audio.click(),i.ui.toast("Flashlight battery depleted"))}let s=new C;this.cam.getWorldDirection(s),this.flDir.lerp(s,1-Math.exp(-14*e)).normalize();let r=this.flashlight,o=new C(Math.cos(this.yaw),0,-Math.sin(this.yaw));r.position.copy(this.cam.position).addScaledVector(o,.18).add(new C(0,-.15,0)),this.flTarget.position.copy(r.position).add(this.flDir);let a=this.flashOn?55:0;this.flashOn&&this.battery<.15&&(a*=Math.random()<.12?.1:.6+this.battery*2),i.flickerFlash>0&&(i.flickerFlash-=e,a*=Math.random()<.5?.05:1),r.intensity=a,this.fill.position.set(this.pos.x,this.eye+.3,this.pos.z)}};var lx={sunny:{walk:1.6,chase:4.9,sight:22,fov:1.9,hearing:1,behavior:"stalker",radius:.5,catchDist:1.25,name:"Sunny Bumbles"},sunnyTorn:{walk:2,chase:5.2,sight:26,fov:2.2,hearing:1.2,behavior:"stalker",radius:.5,catchDist:1.35,name:"Sunny"},chompsy:{walk:2.2,chase:5.1,sight:18,fov:1.7,hearing:1,behavior:"stalker",radius:.55,catchDist:1.3,name:"Chompsy"},lulla:{walk:1.2,chase:4.3,sight:0,fov:0,hearing:1.7,behavior:"blind",radius:.4,catchDist:1.2,name:"Lulla"},dot:{walk:0,chase:4.4,sight:40,fov:6.3,hearing:0,behavior:"statue",radius:.35,catchDist:1,name:"Dot"},dash:{walk:0,chase:4.4,sight:40,fov:6.3,hearing:0,behavior:"statue",radius:.35,catchDist:1,name:"Dash"},hoots:{walk:1.4,chase:4.2,sight:15,fov:.75,hearing:.9,behavior:"searchlight",radius:.5,catchDist:1.25,name:"Professor Hootsworth"}},ia=class{constructor(e,t,i){this.game=e,this.def=t,this.kind=t.kind,this.id=t.id||t.kind,this.cfg={...lx[t.kind],...t.cfg||{}},e.settings.difficulty==="easy"&&(this.cfg.chase*=.88,this.cfg.sight*=.8,this.cfg.hearing*=.8),this.model=Wn(t.kind),this.root=this.model.root,e.scene.add(this.root),this.spawnTile=i,this.pos=new C,this.yaw=t.yaw||0,this.patrol=(t.patrol||"").split("").map(s=>e.level.waypoints[s]).filter(Boolean),this.active=t.active!==!1,this.reset(),this.cfg.behavior==="searchlight"&&this.makeSearchlight(),this.soundTimer=Math.random()*3,this.stepAcc=0}reset(e){let t=e||this.spawnTile,i=this.game.level.center(t.x,t.z);this.pos.copy(i),this.state=this.active?this.patrol.length?"patrol":"idle":"dormant",this.patrolIdx=0,this.path=null,this.pathGoal=null,this.repath=0,this.suspicion=0,this.lastSeen=null,this.lostTimer=0,this.searchTimer=0,this.speed=0,this.stuckTimer=0,this.lastPos=this.pos.clone(),this.sawHide=!1,this.root.visible=this.active||this.def.visibleDormant,this.root.position.copy(this.pos),this.root.rotation.y=this.yaw,this.frozen=!1,this.wait=0}activate(e="patrol"){this.active=!0,this.root.visible=!0,this.state=this.patrol.length?e:e==="patrol"?"idle":e,e==="chase"&&this.startChase()}deactivate(){this.active=!1,this.state="dormant",this.root.visible=!!this.def.visibleDormant,this.game.audio&&this.chaseEnd()}makeSearchlight(){let e=new Ei("#ffe9a0",40,18,.38,.4,1.4),t=new At;this.model.head.add(e),this.model.head.add(t),e.position.set(0,.36,.5),t.position.set(0,-.6,6),e.target=t,this.searchlight=e;let i=new on(Math.tan(.38)*9,9,32,1,!0);i.translate(0,-4.5,0),i.rotateX(-Math.PI/2);let s=new ke(i,new wt({color:"#ffe9a0",transparent:!0,opacity:.05,depthWrite:!1,blending:On,side:Dt}));s.position.set(0,.36,.5),s.rotation.x=Math.atan2(.96,5.5),this.model.head.add(s),this.cone=s}get eyePos(){return new C(this.pos.x,this.model.faceY||1.8,this.pos.z)}facing(){let e=this.yaw;return this.cfg.behavior==="searchlight"&&(e+=this.model.head.rotation.y),e}canSee(){let e=this.game,t=e.player;if(t.hidden||this.cfg.sight<=0)return!1;let i=t.pos.x-this.pos.x,s=t.pos.z-this.pos.z,r=Math.hypot(i,s),o=this.cfg.sight;if(t.flashOn?t.crouching&&(o*=.85):o*=t.crouching?.4:.7,r>o)return!1;if(r>2.2){let a=Math.atan2(i,s);if(Math.abs(Hc(this.facing(),a))>this.cfg.fov/2)return!1}return e.level.los(this.pos.x,this.pos.z,t.pos.x,t.pos.z)}isObserved(){let e=this.game,t=e.camera;if(e.player.hidden)return!1;let i=[new C(this.pos.x,.5,this.pos.z),new C(this.pos.x,1.3,this.pos.z)];for(let s of i){let r=s.clone().project(t);if(!(r.z>1||Math.abs(r.x)>1.08||Math.abs(r.y)>1.1)&&e.level.los(t.position.x,t.position.z,this.pos.x,this.pos.z))return!0}return!1}hear(e){if(!this.active||this.cfg.hearing<=0||this.state==="dormant")return;let t=this.pos.distanceTo(e.pos),i=e.radius*this.cfg.hearing;if(t>i)return;if(this.state==="chase"){this.cfg.behavior==="blind"&&(this.lastSeen=e.pos.clone(),this.lostTimer=0);return}let s=e.radius>=12||t<i*.4;if(this.cfg.behavior==="blind"&&s&&t<9){this.lastSeen=e.pos.clone(),this.startChase();return}this.state="investigate",this.investigatePos=e.pos.clone(),this.path=null,this.wait=.4,this.suspicion=Math.min(.9,this.suspicion+(s?.6:.3)),this.cfg.behavior==="blind"&&this.game.audio.giggle(this.eyePos,.25,.7)}startChase(){if(this.state!=="chase"){this.game.onChaseStart(this);let e=this.game.audio,t=this.eyePos;this.kind==="chompsy"?e.growl(t,.6,90):this.kind==="hoots"?e.hoot(t,.6):this.kind==="lulla"?e.giggle(t,.5,.6):this.kind.startsWith("sunny")&&(e.growl(t,.7,50),e.giggle(t,.3,.8))}this.state="chase",this.lostTimer=0,this.path=null}chaseEnd(){this.game.onChaseEnd(this)}update(e){let t=this.game,i=t.level,s=t.player;if(!this.active)return;let r=t.time,o=this.cfg.behavior,a=Math.hypot(s.pos.x-this.pos.x,s.pos.z-this.pos.z),l=null,c=0;if(o==="statue"){if(this.isObserved()){this.frozen||(this.frozen=!0,this.model.nextPose&&this.model.nextPose(),t.audio.porcelain(this.eyePos,.35)),this.speed=0,this.model.animate(e,r,0,"frozen"),this.syncRoot(e);return}if(this.frozen=!1,a<30&&!s.hidden?(l=s.pos,c=this.cfg.chase*(a>14?1.4:1),this.state="chase"):this.patrol.length?this.state="patrol":this.state="idle",!this.frozen&&a<this.cfg.catchDist&&!s.hidden){t.caught(this);return}this.clickTimer=(this.clickTimer||0)-e,c>0&&this.clickTimer<0&&(this.clickTimer=.28,t.audio.porcelain(this.eyePos,.18))}if(o!=="statue"){let h=this.canSee();if(o==="blind"&&!s.hidden&&a<2.6&&!s.crouching&&this.state!=="chase"&&(this.lastSeen=s.pos.clone(),this.startChase()),h){let u=a<5?6:1.6*(1-a/(this.cfg.sight+1))+.7;this.suspicion+=e*u*(t.settings.difficulty==="easy"?.7:1),this.state!=="chase"&&t.ui.setDetect(this.suspicion),this.suspicion>=1&&(this.lastSeen=s.pos.clone(),this.startChase()),this.state==="chase"&&(this.lastSeen=s.pos.clone(),this.lostTimer=0,this.lastSeenTime=r)}else this.suspicion=Math.max(0,this.suspicion-e*.35);s.hidden&&this.state==="chase"&&this.sawHide===!1&&this.lastSeenTime&&r-this.lastSeenTime<.9&&a<11&&(this.sawHide=s.hidden)}switch(this.state){case"idle":c=0,this.def.wander&&(this.state="search",this.searchTimer=9999);break;case"patrol":{if(o==="statue")break;let h=this.patrol[this.patrolIdx%this.patrol.length],u=i.center(h.x,h.z);if(this.wait>0){this.wait-=e;break}if(Math.hypot(u.x-this.pos.x,u.z-this.pos.z)<.6){this.patrolIdx++,this.wait=this.def.pause??1.5,this.path=null;break}l=u,c=this.cfg.walk;break}case"investigate":{if(this.wait>0){this.wait-=e;break}let h=this.investigatePos;if(!h||Math.hypot(h.x-this.pos.x,h.z-this.pos.z)<.9){this.state="search",this.searchTimer=6,this.path=null;break}l=h,c=(this.cfg.walk+this.cfg.chase)/2,o==="blind"&&(c=this.cfg.chase*.75);break}case"chase":{if(o==="statue")break;if(s.hidden){if(this.sawHide&&this.sawHide===s.hidden){if(l=s.hidden.front,c=this.cfg.chase,Math.hypot(s.hidden.front.x-this.pos.x,s.hidden.front.z-this.pos.z)<1){t.caught(this,!0);return}break}this.lostTimer+=e*2}else if((o==="blind"?!1:this.canSee())||(this.lostTimer+=e),o==="blind"&&a<4&&!s.crouching&&(this.lastSeen=s.pos.clone(),this.lostTimer=0),a<this.cfg.catchDist+.2&&Math.abs(s.pos.y)<1){t.caught(this);return}let h=this.lostTimer<(o==="blind"?0:1.4)&&!s.hidden;l=h?s.pos:this.lastSeen,c=this.cfg.chase*(this.boost||1),(this.lostTimer>(o==="blind"?3.5:4.5)||!h&&this.lastSeen&&Math.hypot(this.lastSeen.x-this.pos.x,this.lastSeen.z-this.pos.z)<.8&&this.lostTimer>1.5)&&(this.state="search",this.searchTimer=8,this.path=null,this.sawHide=!1,this.suspicion=.4,this.chaseEnd());break}case"search":{if(this.searchTimer-=e,this.searchTimer<=0){this.state=this.patrol.length?"patrol":"idle",this.path=null;break}(!this.searchGoal||Math.hypot(this.searchGoal.x-this.pos.x,this.searchGoal.z-this.pos.z)<.8||this.searchRetarget<0)&&(this.searchGoal=this.randomNearby(this.lastSeen||this.pos,4),this.searchRetarget=5,this.path=null),this.searchRetarget-=e,l=this.searchGoal,c=this.cfg.walk*1.2;break}}this.state!=="chase"&&this.chasing&&this.chaseEnd(),this.def.stalk&&this.state!=="chase"&&a>30&&(this.stalkTimer=(this.stalkTimer||0)+e,this.stalkTimer>12&&(this.stalkTimer=0,this.relocateNear())),l&&c>0?this.moveTowards(l,c,e):this.speed=0,this.model.animate(e,r,this.speed,this.state),this.syncRoot(e),this.sounds(e,a)}syncRoot(){this.root.position.set(this.pos.x,0,this.pos.z),this.root.rotation.y=this.yaw}moveTowards(e,t,i){let s=this.game.level,r=e.x,o=e.z,a=s.los(this.pos.x,this.pos.z,r,o)&&Math.hypot(r-this.pos.x,o-this.pos.z)<14,l=r,c=o;if(!a){this.repath-=i;let[m,p]=s.tileOf(r,o);if(!this.path||this.repath<=0||!this.pathGoal||this.pathGoal.x!==m||this.pathGoal.z!==p){let[v,x]=s.tileOf(this.pos.x,this.pos.z);if(this.path=s.findPath(v,x,m,p,R=>!R.lock||R.unlocked||this.def.ignoreLocks),this.pathGoal={x:m,z:p},this.pathIdx=1,this.repath=this.state==="chase"?.4:2,!this.path){this.speed=0,this.stuck(i);return}}for(;this.path&&this.pathIdx<this.path.length-1;){let v=this.path[this.pathIdx+1],x=s.center(v.x,v.z);if(s.los(this.pos.x,this.pos.z,x.x,x.z)&&!s.doorAt.has(s.key(this.path[this.pathIdx].x,this.path[this.pathIdx].z)))this.pathIdx++;else break}let M=this.path&&this.path[Math.min(this.pathIdx,this.path.length-1)];if(M){let v=s.center(M.x,M.z);l=v.x,c=v.z,Math.hypot(l-this.pos.x,c-this.pos.z)<.4&&this.pathIdx++;let x=s.doorAt.get(s.key(M.x,M.z));x&&!x.open&&Math.hypot(l-this.pos.x,c-this.pos.z)<2.6&&this.game.openDoor(x,this.pos,this.state==="chase")}}let h=l-this.pos.x,u=c-this.pos.z,d=Math.hypot(h,u);if(d<.05){this.speed=0;return}let f=Math.atan2(h,u);this.yaw+=Hc(this.yaw,f)*Math.min(1,i*7);let g=Math.min(t,d/i),y=this.pos.clone();this.pos.x+=h/d*g*i,this.pos.z+=u/d*g*i,s.collide(this.pos,this.cfg.radius*.8),this.speed=y.distanceTo(this.pos)/i,this.stuck(i)}stuck(e){this.stuckTimer+=e,this.stuckTimer>1.5&&(this.pos.distanceTo(this.lastPos)<.3&&(this.path=null,this.state==="patrol"?this.patrolIdx++:this.state==="search"?this.searchGoal=null:this.state==="investigate"&&(this.state="search",this.searchTimer=5)),this.stuckTimer=0,this.lastPos.copy(this.pos))}randomNearby(e,t){let i=this.game.level,[s,r]=i.tileOf(e.x,e.z);for(let o=0;o<30;o++){let a=s+Math.round((Math.random()-.5)*2*t),l=r+Math.round((Math.random()-.5)*2*t);if(!i.isWall(a,l)&&!i.doorAt.has(i.key(a,l)))return i.center(a,l)}return e.clone()}relocateNear(){let e=this.game,t=e.level,i=e.player,[s,r]=t.tileOf(i.pos.x,i.pos.z);for(let o=0;o<60;o++){let a=s+Math.round((Math.random()-.5)*16),l=r+Math.round((Math.random()-.5)*16);if(t.isWall(a,l)||t.doorAt.has(t.key(a,l)))continue;let c=t.center(a,l),h=Math.hypot(c.x-i.pos.x,c.z-i.pos.z);if(!(h<14||h>22)&&!t.los(i.pos.x,i.pos.z,c.x,c.z)&&t.findPath(a,l,s,r,u=>!u.lock||u.unlocked)){this.pos.copy(c),this.state="search",this.searchTimer=10,this.lastSeen=i.pos.clone(),this.path=null;return}}}sounds(e,t){let i=this.game.audio,s=this.eyePos;this.soundTimer-=e,this.stepAcc+=this.speed*e,this.kind.startsWith("sunny")||this.kind==="hoots"?this.stepAcc>1.3&&(this.stepAcc=0,i.thud(s.clone().setY(.2),this.kind==="hoots"?.25:.45)):this.kind==="lulla"&&this.stepAcc>1.1&&(this.stepAcc=0,i.tone(900+Math.random()*200,.05,.15,"triangle",s)),this.soundTimer<=0&&(this.kind==="chompsy"?(this.speed>.2&&i.squeak(s,.3),this.soundTimer=this.state==="chase"?.25:.7,Math.random()<.15&&i.growl(s,.3,80)):this.kind==="lulla"?(this.soundTimer=7+Math.random()*5,i.musicBox(s,.06,.7,4)):this.kind==="hoots"?(this.soundTimer=6+Math.random()*6,i.hoot(s,.35)):this.kind.startsWith("sunny")?(this.soundTimer=6+Math.random()*8,Math.random()<.6?i.giggle(s,.25,.75):i.growl(s,.3,55)):this.soundTimer=2),this.cone&&(this.cone.material.opacity=this.state==="chase"?.09:.05);let r=this.state==="chase"?3:this.state==="investigate"||this.state==="search"?1:.15;for(let o of this.model.eyes)o.irisMat&&!o.glowOnly&&(o.irisMat.emissiveIntensity=r)}dispose(){this.game.scene.remove(this.root)}};var sa=class{constructor(e){this.canvas=e,this.keys=new Set,this.pressed=new Set,this.mdx=0,this.mdy=0,this.mouseDown=!1,this.sensitivity=1,this.locked=!1,addEventListener("keydown",t=>{t.repeat||(this.keys.add(t.code),this.pressed.add(t.code),["Space","Tab","ControlLeft"].includes(t.code)&&t.preventDefault())}),addEventListener("keyup",t=>this.keys.delete(t.code)),addEventListener("blur",()=>this.keys.clear()),addEventListener("mousemove",t=>{this.locked&&(this.mdx+=t.movementX||0,this.mdy+=t.movementY||0)}),addEventListener("mousedown",t=>{t.button===0&&(this.mouseDown=!0,this.locked&&this.pressed.add("Mouse0"))}),addEventListener("mouseup",t=>{t.button===0&&(this.mouseDown=!1)}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.canvas,this.onLockChange&&this.onLockChange(this.locked)})}lock(){try{let e=this.canvas.requestPointerLock();e&&e.catch&&e.catch(()=>{})}catch{}}unlock(){document.pointerLockElement&&document.exitPointerLock()}down(e){return this.keys.has(e)}hit(e){return this.pressed.has(e)}consumeMouse(){let e=[this.mdx,this.mdy];return this.mdx=this.mdy=0,e}endFrame(){this.pressed.clear()}};var et=n=>document.getElementById(n),ra=class{constructor(e){this.game=e,this.subQueue=[],this.subTimer=0,this.toastTimer=0,this.detect=0,this.modal=null}show(e,t=!0){let i=et(e);i&&i.classList.toggle("hidden",!t)}isOpen(e){let t=et(e);return t&&!t.classList.contains("hidden")}setObjective(e){let t=et("objective");t.innerHTML=e?`<span class="obj-label">OBJECTIVE</span>${e}`:"",t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash")}prompt(e,t=0){let i=et("prompt");if(!e){i.style.opacity=0,et("holdring").style.opacity=0;return}i.innerHTML=e,i.style.opacity=1;let s=et("holdring");t>0?(s.style.opacity=1,s.style.setProperty("--p",Math.round(t*100)+"%")):s.style.opacity=0}toast(e,t=3){let i=et("toast");i.textContent=e,i.style.opacity=1,this.toastTimer=t}say(e,t="",i=null,s=null){this.subQueue.push({text:e,speaker:t,time:i||Math.max(2.5,e.length*.065),voice:s}),this.subTimer<=0&&this.nextSub()}nextSub(){let e=this.subQueue.shift(),t=et("subtitle");if(!e){t.style.opacity=0,this.subTimer=0;return}t.innerHTML=(e.speaker?`<b>${e.speaker}:</b> `:"")+e.text,t.style.opacity=1,this.subTimer=e.time,e.voice&&this.game.audio.speak(e.text,e.voice)}clearSubs(){this.subQueue=[],this.subTimer=0,et("subtitle").style.opacity=0}setDetect(e){this.detect=Math.max(this.detect,Math.min(1,e))}update(e){let t=this.game,i=t.player;this.subTimer>0&&(this.subTimer-=e,this.subTimer<=0&&this.nextSub()),this.toastTimer>0&&(this.toastTimer-=e,this.toastTimer<=0&&(et("toast").style.opacity=0)),et("stamina").style.width=(i.stamina*100).toFixed(1)+"%",et("staminawrap").style.opacity=i.stamina<.99?1:0,et("stamina").classList.toggle("low",i.exhausted);let s=et("battery");s.style.width=(i.battery*100).toFixed(1)+"%",s.classList.toggle("low",i.battery<.2),et("batterywrap").classList.toggle("off",!i.flashOn);let r=et("detect");r.style.opacity=this.detect>.05?Math.min(1,this.detect+.2):0,r.style.transform=`translateX(-50%) scale(${.8+this.detect*.4})`,this.detect=Math.max(0,this.detect-e*.8),et("crouchicon").style.opacity=i.crouching?1:0}setInventory(e,t){let i=et("inventory"),s=[];for(let[r,o]of e)o>0&&s.push(`<div class="inv">${t[r]||r}${o>1?" \xD7"+o:""}</div>`);i.innerHTML=s.join("")}openNote(e,t,i="note"){let s=this.game;et("notetitle").textContent=e,et("notebody").innerHTML=t.replace(/\n/g,"<br>"),et("note").className="modal "+i,this.modal="note",s.setPaused(!0,!0)}closeNote(){this.show("note",!1),this.modal=null,this.game.setPaused(!1,!0)}openKeypad(e,t=4,i=""){this.modal="keypad",this.kpValue="",this.kpDigits=t,this.kpSubmit=e,et("kphint").textContent=i,et("kpdisplay").textContent="_".repeat(t),et("kpdisplay").className="",this.show("keypad"),this.game.setPaused(!0,!0)}keypadPress(e){let t=this.game.audio;if(e==="C")this.kpValue="",t.click();else if(e==="X"){this.closeKeypad();return}else if(e==="OK"){let i=this.kpSubmit(this.kpValue);if(t.beep(i),et("kpdisplay").className=i?"ok":"bad",i){setTimeout(()=>this.closeKeypad(),500);return}this.kpValue="",setTimeout(()=>{this.modal==="keypad"&&(et("kpdisplay").className="",et("kpdisplay").textContent="_".repeat(this.kpDigits))},600);return}else this.kpValue.length<this.kpDigits&&(this.kpValue+=e,t.click());et("kpdisplay").textContent=(this.kpValue+"_".repeat(this.kpDigits)).slice(0,this.kpDigits)}closeKeypad(){this.show("keypad",!1),this.modal=null,this.game.setPaused(!1,!0)}openChoice(e,t,i){this.modal="choice",et("choicetitle").textContent=e,et("choicetext").innerHTML=t;let s=et("choicebtns");s.innerHTML="";for(let r of i){let o=document.createElement("button");o.textContent=r.label,o.onclick=()=>{this.show("choice",!1),this.modal=null,r.fn()},s.appendChild(o)}this.show("choice"),this.game.input.unlock()}titleCard(e,t,i){let s=et("titlecard");et("tc-num").textContent=e?`CHAPTER ${e}`:"",et("tc-title").textContent=t,et("tc-sub").textContent=i||"",s.classList.remove("play"),s.offsetWidth,s.classList.add("play")}fade(e,t=1){let i=et("fade");return i.style.transition=`opacity ${t}s`,i.style.opacity=e,new Promise(s=>setTimeout(s,t*1e3))}flashRed(){let e=et("redflash");e.classList.remove("go"),e.offsetWidth,e.classList.add("go")}};var oa=class{constructor(){this.ctx=null,this.volume=.8,this.musicVolume=.7,this.voiceOn=!0,this.loops=new Set}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.volume;let i=t.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=4,this.master.connect(i),i.connect(t.destination),this.sfx=t.createGain(),this.sfx.connect(this.master),this.music=t.createGain(),this.music.gain.value=this.musicVolume,this.music.connect(this.master),this.amb=t.createGain(),this.amb.gain.value=.9,this.amb.connect(this.master),this.reverb=t.createConvolver(),this.reverb.buffer=this.impulse(2.8,2.2),this.revSend=t.createGain(),this.revSend.gain.value=.35,this.revSend.connect(this.reverb),this.reverb.connect(this.master),this.sfx.connect(this.revSend),this.noiseBuf=this.makeNoise(2),this.brownBuf=this.makeBrown(4),this.distCurve=this.makeDist(60)}setVolume(e){this.volume=e,this.master&&(this.master.gain.value=e)}setMusicVolume(e){this.musicVolume=e,this.music&&(this.music.gain.value=e)}impulse(e,t){let i=this.ctx,s=i.sampleRate*e,r=i.createBuffer(2,s,i.sampleRate);for(let o=0;o<2;o++){let a=r.getChannelData(o);for(let l=0;l<s;l++)a[l]=(Math.random()*2-1)*Math.pow(1-l/s,t)}return r}makeNoise(e){let t=this.ctx,i=t.createBuffer(1,t.sampleRate*e,t.sampleRate),s=i.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;return i}makeBrown(e){let t=this.ctx,i=t.createBuffer(1,t.sampleRate*e,t.sampleRate),s=i.getChannelData(0),r=0;for(let o=0;o<s.length;o++){let a=Math.random()*2-1;r=(r+.02*a)/1.02,s[o]=r*3.5}return i}makeDist(e){let i=new Float32Array(2048);for(let s=0;s<2048;s++){let r=s*2/2048-1;i[s]=(3+e)*r*20*Math.PI/180/(Math.PI+e*Math.abs(r))}return i}get now(){return this.ctx?this.ctx.currentTime:0}updateListener(e){if(!this.ctx)return;let t=this.ctx.listener,i=e.position,s=e.getWorldDirection(this._v||(this._v=e.position.clone())),r=this.ctx.currentTime;t.positionX?(t.positionX.setTargetAtTime(i.x,r,.02),t.positionY.setTargetAtTime(i.y,r,.02),t.positionZ.setTargetAtTime(i.z,r,.02),t.forwardX.setTargetAtTime(s.x,r,.02),t.forwardY.setTargetAtTime(s.y,r,.02),t.forwardZ.setTargetAtTime(s.z,r,.02),t.upX.value=0,t.upY.value=1,t.upZ.value=0):(t.setPosition(i.x,i.y,i.z),t.setOrientation(s.x,s.y,s.z,0,1,0))}out(e,t=1,i){let s=this.ctx,r=s.createGain();if(r.gain.value=t,e){let o=s.createPanner();o.panningModel="HRTF",o.distanceModel="inverse",o.refDistance=2.5,o.rolloffFactor=1.4,o.maxDistance=80,o.positionX?(o.positionX.value=e.x,o.positionY.value=e.y,o.positionZ.value=e.z):o.setPosition(e.x,e.y,e.z),r.connect(o),o.connect(i||this.sfx),r._panner=o}else r.connect(i||this.sfx);return r}movePanner(e,t){let i=e&&e._panner;if(!i)return;let s=this.ctx.currentTime;i.positionX?(i.positionX.setTargetAtTime(t.x,s,.05),i.positionY.setTargetAtTime(t.y,s,.05),i.positionZ.setTargetAtTime(t.z,s,.05)):i.setPosition(t.x,t.y,t.z)}noiseSrc(e){let t=this.ctx.createBufferSource();return t.buffer=e||this.noiseBuf,t}env(e,t,i,s,r){e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(s,t+i),e.gain.exponentialRampToValueAtTime(1e-4,t+i+r)}footstep(e="hard",t=1){if(!this.ctx)return;let i=this.ctx,s=i.currentTime,r=this.noiseSrc(),o=i.createBiquadFilter();o.type="bandpass",o.frequency.value=e==="soft"?380:e==="metal"?1800:e==="grass"?2600:900,o.Q.value=e==="metal"?6:1.2;let a=i.createGain();this.env(a,s,.004,.22*t,.11),r.connect(o),o.connect(a),a.connect(this.out(null,1)),r.start(s,Math.random()*1.5,.2),e==="metal"&&this.tone(140+Math.random()*40,.08,.04*t,"triangle")}tone(e,t,i=.2,s="sine",r=null,o=null,a=0){if(!this.ctx)return;let l=this.ctx,c=l.currentTime+a,h=l.createOscillator();h.type=s,h.frequency.setValueAtTime(e,c),o&&h.frequency.exponentialRampToValueAtTime(o,c+t);let u=l.createGain();this.env(u,c,.005,i,t),h.connect(u),u.connect(this.out(r,1)),h.start(c),h.stop(c+t+.05)}pickup(){this.tone(660,.12,.12,"triangle"),this.tone(990,.25,.1,"triangle",null,null,.09)}objective(){[523,659,784,1046].forEach((e,t)=>this.tone(e,.5,.06,"sine",null,null,t*.08))}click(){this.tone(1400,.03,.08,"square")}beep(e=!0){this.tone(e?1200:220,e?.08:.3,.07,e?"sine":"sawtooth")}locked(){this.tone(90,.08,.25,"square"),this.tone(70,.1,.2,"square",null,null,.09),this.thud(null,.3)}paper(){this.burst(null,3200,.25,.08,"highpass")}burst(e,t,i,s,r="bandpass",o=1){if(!this.ctx)return;let a=this.ctx,l=a.currentTime,c=this.noiseSrc(),h=a.createBiquadFilter();h.type=r,h.frequency.value=t,h.Q.value=o;let u=a.createGain();this.env(u,l,.01,s,i),c.connect(h),h.connect(u),u.connect(this.out(e,1)),c.start(l,Math.random(),i+.1)}thud(e,t=.5){this.tone(70,.3,t,"sine",e,35),this.burst(e,300,.2,t*.5,"lowpass")}creak(e,t=.3){if(!this.ctx)return;let i=this.ctx,s=i.currentTime,r=i.createOscillator();r.type="sawtooth";let o=70+Math.random()*60;r.frequency.setValueAtTime(o,s);for(let c=1;c<8;c++)r.frequency.linearRampToValueAtTime(o*(.8+Math.random()*.8),s+c*.08);let a=i.createBiquadFilter();a.type="bandpass",a.frequency.value=900,a.Q.value=8;let l=i.createGain();l.gain.setValueAtTime(1e-4,s),l.gain.exponentialRampToValueAtTime(t,s+.05),l.gain.exponentialRampToValueAtTime(1e-4,s+.7),r.connect(a),a.connect(l),l.connect(this.out(e,1)),r.start(s),r.stop(s+.75)}door(e,t=!1){this.creak(e,t?.4:.25),t?this.thud(e,.8):this.thud(e,.15)}metalClank(e,t=.4){[320,517,811,1220].forEach(i=>this.tone(i*(.95+Math.random()*.1),.6+Math.random()*.6,t*.25,"triangle",e)),this.burst(e,2e3,.1,t*.4)}squeak(e,t=.18){let i=1800+Math.random()*900;this.tone(i,.14,t,"square",e,i*1.3)}porcelain(e,t=.25){this.tone(2400+Math.random()*1200,.05,t,"triangle",e),this.tone(3800+Math.random()*800,.04,t*.6,"sine",e,null,.03)}hoot(e,t=.4){this.tone(420,.25,t,"sine",e,380),this.tone(400,.55,t,"sine",e,300,.3)}steam(e,t=1.5,i=.25){this.burst(e,5e3,t,i,"highpass")}giggle(e,t=.3,i=1){if(this.ctx)for(let s=0;s<5;s++){let r=(500+Math.random()*120)*i;this.tone(r,.09,t,"triangle",e,r*1.25,s*.11),this.tone(r*2.01,.07,t*.3,"sine",e,r*2.4,s*.11)}}growl(e,t=.5,i=60){if(!this.ctx)return;let s=this.ctx,r=s.currentTime,o=s.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(i,r),o.frequency.linearRampToValueAtTime(i*.7,r+1.2);let a=s.createOscillator();a.frequency.value=22;let l=s.createGain();l.gain.value=18,a.connect(l),l.connect(o.frequency);let c=s.createBiquadFilter();c.type="lowpass",c.frequency.value=600;let h=s.createGain();this.env(h,r,.15,t,1.1),o.connect(c),c.connect(h),h.connect(this.out(e,1)),o.start(r),a.start(r),o.stop(r+1.4),a.stop(r+1.4)}musicBox(e,t=.22,i=1,s=0){if(!this.ctx)return 0;let r=[76,72,69,72,76,77,76,72,74,71,67,71,74,76,74,69,72,69,64,69,72,74,72,68,69],o=.32/i;return r.forEach((a,l)=>{let c=440*Math.pow(2,(a-69)/12)*(1+(Math.random()-.5)*.01*(1+s)),h=l*o*(1+(Math.random()-.5)*.06*s);this.tone(c,.9,t,"sine",e,null,h),this.tone(c*3,.25,t*.18,"sine",e,null,h)}),r.length*o}chime(e,t=0,i=.2){let s=[72,76,79,83,84,88],r=440*Math.pow(2,(s[t%s.length]-69)/12);this.tone(r,1.4,i,"sine",e),this.tone(r*2.76,.6,i*.2,"sine",e)}stinger(e=.5){if(!this.ctx)return;let t=this.ctx,i=t.currentTime;[0,1,6,11].forEach(s=>{let r=t.createOscillator();r.type="sawtooth",r.frequency.value=220*Math.pow(2,s/12);let o=t.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(400,i),o.frequency.exponentialRampToValueAtTime(4e3,i+.4);let a=t.createGain();this.env(a,i,.02,e*.15,1.6),r.connect(o),o.connect(a),a.connect(this.music),r.start(i),r.stop(i+1.8)}),this.thud(null,.8)}screech(e=.9){if(!this.ctx)return;let t=this.ctx,i=t.currentTime,s=t.createWaveShaper();s.curve=this.distCurve;let r=t.createGain();r.gain.setValueAtTime(e,i),r.gain.setValueAtTime(e,i+1),r.gain.exponentialRampToValueAtTime(1e-4,i+1.6),s.connect(r),r.connect(this.master);for(let c=0;c<5;c++){let h=t.createOscillator();h.type="sawtooth";let u=300+c*173;h.frequency.setValueAtTime(u,i),h.frequency.exponentialRampToValueAtTime(u*2.6,i+.35),h.frequency.exponentialRampToValueAtTime(u*1.7,i+1.5);let d=t.createGain();d.gain.value=.12,h.connect(d),d.connect(s),h.start(i),h.stop(i+1.6)}let o=this.noiseSrc(),a=t.createBiquadFilter();a.type="bandpass",a.Q.value=2,a.frequency.setValueAtTime(800,i),a.frequency.exponentialRampToValueAtTime(5e3,i+.4);let l=t.createGain();l.gain.value=.6,o.connect(a),a.connect(l),l.connect(s),o.start(i),o.stop(i+1.6)}loopNoise(e,t,i,s="bandpass",r=1){if(!this.ctx)return null;let o=this.noiseSrc(this.brownBuf);o.loop=!0;let a=this.ctx.createBiquadFilter();a.type=s,a.frequency.value=t,a.Q.value=r;let l=this.out(e,i);o.connect(a),a.connect(l),o.start();let c={stop:()=>{try{o.stop()}catch{}this.loops.delete(c)},gain:l,move:h=>this.movePanner(l,h)};return this.loops.add(c),c}loopTone(e,t,i,s="sawtooth",r=400){if(!this.ctx)return null;let o=this.ctx.createOscillator();o.type=s,o.frequency.value=t;let a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=r;let l=this.out(e,i);o.connect(a),a.connect(l),o.start();let c={stop:()=>{try{o.stop()}catch{}this.loops.delete(c)},gain:l,osc:o,move:h=>this.movePanner(l,h)};return this.loops.add(c),c}startAmbience(e={}){if(!this.ctx)return;this.stopAmbience();let t=this.ctx,i=t.currentTime,s=e.root||55,r=[],o=t.createGain();o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(e.vol||.22,i+3);let a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=e.bright||300;let l=t.createOscillator();l.frequency.value=.07;let c=t.createGain();c.gain.value=(e.bright||300)*.5,l.connect(c),c.connect(a.frequency),l.start(),r.push(l),a.connect(o),o.connect(this.amb),[1,1.498,2,1.189].forEach((f,g)=>{let y=t.createOscillator();y.type=g%2?"triangle":"sawtooth",y.frequency.value=s*f,y.detune.value=(Math.random()-.5)*14;let m=t.createGain();m.gain.value=g===3?.08:.18,y.connect(m),m.connect(a),y.start(),r.push(y)});let h=this.noiseSrc(this.brownBuf);h.loop=!0;let u=t.createBiquadFilter();u.type="bandpass",u.frequency.value=e.noise||400,u.Q.value=.5;let d=t.createGain();d.gain.value=e.noiseVol||.25,h.connect(u),u.connect(d),d.connect(o),h.start(),r.push(h),this.ambNodes={nodes:r,g:o}}stopAmbience(){if(!this.ambNodes)return;let{nodes:e,g:t}=this.ambNodes,i=this.ctx.currentTime;t.gain.setTargetAtTime(1e-4,i,.5),setTimeout(()=>e.forEach(s=>{try{s.stop()}catch{}}),2500),this.ambNodes=null}setChase(e){if(this.ctx){if(e&&!this.chase){let t=this.ctx,i=t.createGain();i.gain.value=1e-4,i.connect(this.music),i.gain.setTargetAtTime(.55,t.currentTime,.3);let s=t.createOscillator();s.type="sawtooth",s.frequency.value=73.4;let r=t.createOscillator();r.type="sawtooth",r.frequency.value=77.8;let o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=500;let a=t.createGain();a.gain.value=.12,s.connect(o),r.connect(o),o.connect(a),a.connect(i),s.start(),r.start();let l={g:i,drone:s,d2:r,next:t.currentTime+.05,step:0};l.timer=setInterval(()=>{let c=t.currentTime;for(;l.next<c+.2;){let h=l.next,u=l.step%16;(u%4===0||u===10)&&this.kick(h,i),u%2===1&&this.hat(h,i),(u===0||u===8)&&this.stab(h,i,u===0?146.8:155.6),l.step++,l.next+=60/150/4*2}},50),this.chase=l}else if(!e&&this.chase){let t=this.chase;this.chase=null,clearInterval(t.timer),t.g.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.6),setTimeout(()=>{try{t.drone.stop(),t.d2.stop()}catch{}},3e3)}}}kick(e,t){let i=this.ctx.createOscillator();i.frequency.setValueAtTime(130,e),i.frequency.exponentialRampToValueAtTime(40,e+.15);let s=this.ctx.createGain();this.env(s,e,.003,.9,.22),i.connect(s),s.connect(t),i.start(e),i.stop(e+.3)}hat(e,t){let i=this.noiseSrc(),s=this.ctx.createBiquadFilter();s.type="highpass",s.frequency.value=7e3;let r=this.ctx.createGain();this.env(r,e,.002,.15,.04),i.connect(s),s.connect(r),r.connect(t),i.start(e,Math.random(),.08)}stab(e,t,i){[1,1.06,1.41].forEach(s=>{let r=this.ctx.createOscillator();r.type="sawtooth",r.frequency.value=i*s*2;let o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(3e3,e),o.frequency.exponentialRampToValueAtTime(300,e+.4);let a=this.ctx.createGain();this.env(a,e,.01,.07,.45),r.connect(o),o.connect(a),a.connect(t),r.start(e),r.stop(e+.5)})}heartbeat(e=.5){this.ctx&&(this.tone(55,.18,e,"sine",null,35),this.tone(50,.2,e*.7,"sine",null,32,.22))}randomAmbient(e,t){if(!this.ctx)return;let i=Math.random()*Math.PI*2,s=12+Math.random()*20,r={x:e.x+Math.cos(i)*s,y:1.5,z:e.z+Math.sin(i)*s},o=Math.random();o<.25?this.creak(r,.25):o<.45?this.metalClank(r,.25):o<.6?this.giggle(r,.12,t==="lulla"?.7:1):o<.75?this.thud(r,.3):o<.85?this.musicBox(r,.05,.8,3):this.burst(r,600,1.2,.12,"lowpass")}stopAll(){for(let e of[...this.loops])e.stop();this.setChase(!1),window.speechSynthesis&&window.speechSynthesis.cancel()}speak(e,{pitch:t=1,rate:i=.95}={}){if(!(!this.voiceOn||!window.speechSynthesis))try{window.speechSynthesis.cancel();let s=new SpeechSynthesisUtterance(e);s.pitch=t,s.rate=i,s.volume=Math.min(1,this.volume+.1),window.speechSynthesis.speak(s)}catch{}}};var cd=4,hd="merrymoon-save-v1",ud="merrymoon-settings-v1",cx={uniforms:{tDiffuse:{value:null},time:{value:0},fear:{value:0},grain:{value:.028},hurt:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float time, fear, grain, hurt; varying vec2 vUv;
    float rand(vec2 co){ return fract(sin(dot(co, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 uv = vUv; vec2 c = uv - 0.5;
      uv.x += sin(uv.y * 38.0 + time * 9.0) * 0.0018 * fear;
      float ab = 0.0012 + fear * 0.006 + hurt * 0.02;
      vec3 col;
      col.r = texture2D(tDiffuse, uv + c * ab).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - c * ab).b;
      float v = smoothstep(0.9, 0.22, length(c) * (1.0 + fear * 0.5));
      col *= mix(0.28, 1.0, v);
      col = mix(col, col * vec3(1.25, 0.7, 0.7), clamp(fear * 0.5 + hurt, 0.0, 1.0));
      col += (rand(uv * (time + 1.0)) - 0.5) * grain * (1.0 + fear);
      float scan = sin(vUv.y * 900.0) * 0.012 * (fear + hurt);
      gl_FragColor = vec4(max(col + scan, 0.0), 1.0);
    }`},la=class{constructor(e){this.chapters=e,this.settings=Object.assign({sens:1,vol:.8,music:.7,bright:1.15,quality:"high",difficulty:"normal",voice:!0,invert:!1},fd(localStorage.getItem(ud))),this.save=Object.assign({unlocked:1,current:0,tapes:{},journal:[],deaths:0,playTime:0,endings:{}},fd(localStorage.getItem(hd)));let t=this.renderer=new Ro({antialias:!1,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,1.5)),t.setSize(innerWidth,innerHeight),t.outputColorSpace=qt,t.toneMapping=wr,t.shadowMap.enabled=!0,t.shadowMap.type=Sc,document.body.prepend(t.domElement),Ju(Math.min(8,t.capabilities.getMaxAnisotropy())),this.scene=new Ds,this.camera=new zt(72,innerWidth/innerHeight,.05,120),this.pmrem=new Ls(t),this.envTex=this.pmrem.fromScene(new Jo,.04).texture,this.audio=new oa,this.input=new sa(t.domElement),this.ui=new ra(this),this.player=new na(this),this.lightPool=[];for(let i=0;i<cd;i++){let s=new En("#ffd9a0",0,16,1.6);this.lightPool.push(s)}this.hemi=new br("#8090b0","#201810",.12),this.moon=new Bo("#8fa6ff",0),this.setupComposer(),this.applySettings(),this.state="menu",this.time=0,this.clock=new Hs,this.raycaster=new Ho,this.raycaster.far=2.7,this.inventory=new Map,this.flags={},this.enemies=[],this.entities=[],this.dynamicBoxes=[],this.timers=[],this.chasers=new Set,this.fear=0,this.shake=0,this.hurt=0,this.input.onLockChange=i=>{!i&&this.state==="playing"&&!this.ui.modal&&this.openPause(),document.getElementById("clicktoplay").classList.add("hidden")},addEventListener("resize",()=>this.resize()),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}persist(){localStorage.setItem(hd,JSON.stringify(this.save))}persistSettings(){localStorage.setItem(ud,JSON.stringify(this.settings))}applySettings(){let e=this.settings;this.input.sensitivity=e.sens,this.input.invert=e.invert,this.audio.setVolume(e.vol),this.audio.setMusicVolume(e.music),this.audio.voiceOn=e.voice,this.renderer.toneMappingExposure=e.bright;let t=e.quality;this.player.flashlight.castShadow=t!=="low",this.player.flashlight.shadow.mapSize.set(t==="high"?1024:512,t==="high"?1024:512),this.player.flashlight.shadow.map&&(this.player.flashlight.shadow.map.dispose(),this.player.flashlight.shadow.map=null),this.renderer.setPixelRatio(t==="low"?1:Math.min(devicePixelRatio,t==="high"?1.5:1.2)),this.bloom.enabled=t==="high",this.resize()}setupComposer(){let e=this.renderer;this.composer=new qo(e),this.renderPass=new Zo(this.scene,this.camera),this.composer.addPass(this.renderPass),this.bloom=new Ws(new K(innerWidth/2,innerHeight/2),.55,.5,.82),this.composer.addPass(this.bloom),this.fx=new Gs(cx),this.composer.addPass(this.fx),this.composer.addPass(new $o)}resize(){this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(innerWidth,innerHeight),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(innerWidth,innerHeight)}clearWorld(){this.audio.stopAll();for(let e of this.enemies)e.dispose();for(this.enemies=[],this.entities=[],this.dynamicBoxes=[],this.timers=[],this.chasers.clear(),this.level&&this.level.group.traverse(e=>{e.isMesh&&e.geometry&&e.geometry.userData.keep});this.scene.children.length;)this.scene.remove(this.scene.children[0]);this.level=null}async startChapter(e,t={}){this.state="loading",this.input.unlock(),await this.ui.fade(1,.6);for(let s of["menu","chapters","pause","death","ending","settings","controls","journal"])this.ui.show(s,!1);this.ui.show("loading",!0),await new Promise(s=>setTimeout(s,30)),this.clearWorld();let i=this.chapters[e];this.chIndex=e,this.chapter=i,this.save.current=e,this.save.unlocked=Math.max(this.save.unlocked,e+1),this.persist(),t.keepInventory||(this.inventory=new Map,this.flags={}),this.chapterStart=performance.now(),this.buildScene(i),this.ui.show("loading",!1),this.ui.show("hud",!0),this.ui.clearSubs(),this.updateTapeCount(),this.state="playing",this.ui.titleCard(i.id,i.title,i.subtitle),this.audio.startAmbience(i.theme.music||{}),this.renderer.compile(this.scene,this.camera),this.ui.fade(0,2.2),this.input.lock(),this.input.locked||setTimeout(()=>{!this.input.locked&&this.state==="playing"&&document.getElementById("clicktoplay").classList.remove("hidden")},600),i.intro&&this.later(2.5,()=>i.intro(this))}buildScene(e){let t=e.theme,i=this.scene;i.background=t.ceiling===null?id():new Ae(t.fog?t.fog.color:"#000"),i.fog=t.fog?new gr(t.fog.color,t.fog.density):null,i.environment=this.envTex,i.environmentIntensity=t.envIntensity??.05,this.hemi.color.set(t.hemi?.[0]||"#8090b0"),this.hemi.groundColor.set(t.hemi?.[1]||"#201810"),this.hemi.intensity=t.hemi?.[2]??.12,i.add(this.hemi),this.moon.intensity=t.moon||0,t.moon&&(this.moon.position.set(-40,60,-30),i.add(this.moon),i.add(this.moon.target));for(let a of this.lightPool)a.intensity=0,i.add(a);this.player.attach(i);let s=this.level=new ta(this,e).build();i.add(s.group);for(let a of s.entities)this.spawnEntity(a);if(t.moon){let a=new ke(new an(6,32,16),new wt({color:"#f4f0dc",fog:!1}));a.position.set(s.w*ge/2-120,90,s.h*ge/2-100),i.add(a)}let r=s.spawn||{x:1,z:1},o=s.center(r.x,r.z);this.player.place(o.x,o.z,e.spawnYaw||0),this.player.battery=Math.max(this.player.battery,e.startBattery??1),this.player.flashOn=!0,this.checkpoint={x:o.x,z:o.z,yaw:e.spawnYaw||0},this.objIdx=0,e.setup&&e.setup(this),this.refreshObjective(),this.ui.setInventory(this.inventory,e.itemNames||{}),this.lampTimer=0,this.ambientTimer=10,this.heartTimer=0}spawnEntity(e){let{def:t}=e,i=this.level,s={def:t,x:e.x,z:e.z,char:e.char,type:t.type,alive:!0,id:t.id||`${t.type}_${e.x}_${e.z}`},r=i.center(e.x,e.z);t.offset&&(r.x+=t.offset[0],r.z+=t.offset[1]),s.pos=r;let o=(d,f,g)=>{let y=i.wallDir(e.x,e.z,g);if(y<0)return!1;let[m,p]=i.dirVec(y);return d.position.set(r.x+m*(ge/2-f/2-.03),0,r.z+p*(ge/2-f/2-.03)),d.rotation.y=Math.atan2(-m,-p),s.facing=[-m,-p],!0},a=t.face!=null?"NESW".indexOf(t.face):void 0,l=null,c=null;switch(t.type){case"enemy":{let d=new ia(this,t,{x:e.x,z:e.z});return this.enemies.push(d),s.enemy=d,this.entities.push(s),s}case"trigger":case"exit":return s.radius=t.radius||ge*.75,this.entities.push(s),s;case"decal":{let d=Pr(t.decal,t.a,t.b),f=i.wallDir(e.x,e.z,a),[g,y]=i.dirVec(f<0?0:f);return d.position.set(r.x+g*(ge/2-.02),t.y||1.8,r.z+y*(ge/2-.02)),d.rotation.y=Math.atan2(-g,-y),i.group.add(d),s.obj=d,t.read&&(s.interact=!0,this.markInteract(s,d)),this.entities.push(s),s}case"locker":({obj:l,solid:c}=Pn(t.prop||"locker"));break;case"battery":({obj:l}=Pn("battery"));break;case"item":({obj:l}=Pn(t.prop||"fuse",t.propOpts||{}));break;case"note":({obj:l}=Pn(t.prop||"note"));break;case"tape":({obj:l}=Pn("tape"));break;case"prop":case"use":case"keypad":{({obj:l,solid:c}=Pn(t.type==="keypad"?"keypad":t.prop,t.opts||{},i.rnd));break}default:return console.warn("unknown entity",t),null}s.obj=l,l.position.copy(r);let h=t.wall!==!1&&(t.type==="locker"||t.type==="keypad"||t.wall||c&&t.type!=="item")?o(l,c?c[1]:.1,a):!1;!h&&t.yaw!=null&&(l.rotation.y=t.yaw),!h&&t.yaw==null&&s.type==="use"&&a!=null&&(l.rotation.y=[Math.PI,-Math.PI/2,0,Math.PI/2][a]);let u=["battery","item","note","tape"].includes(t.type);if(t.table||u&&t.table!==!1&&t.type!=="note"&&i.rnd()<.55){let d=Pn("crate",{size:.75}).obj;d.position.set(r.x,0,r.z),d.rotation.y=i.rnd()*6,i.group.add(d),i.addBox(e.x,e.z,{minX:r.x-.4,maxX:r.x+.4,minZ:r.z-.4,maxZ:r.z+.4}),l.position.y=.76}if(t.y!=null&&(l.position.y=t.y),c&&t.solid!==!1){let d=Math.abs(Math.sin(l.rotation.y))>.5,f=(d?c[1]:c[0])/2,g=(d?c[0]:c[1])/2;s.box={minX:l.position.x-f,maxX:l.position.x+f,minZ:l.position.z-g,maxZ:l.position.z+g},i.addBox(e.x,e.z,s.box)}if(t.type==="locker"){let d=s.facing||[0,1];s.hidePos=l.position.clone(),s.front=new C(l.position.x+d[0]*1.1,0,l.position.z+d[1]*1.1),s.yaw=Math.atan2(-d[0],-d[1])}if(u){s.pickup=!0,s.baseY=l.position.y;let d=new Ns(new qi({map:hx(),color:t.type==="tape"?"#ff6060":t.type==="note"?"#fff4d0":"#ffe080",transparent:!0,depthWrite:!1,blending:On,opacity:.6}));d.scale.setScalar(.45),d.position.y=.25,l.add(d),s.sparkle=d}return(t.type!=="prop"||t.interact)&&(s.interact=!0,this.markInteract(s,l)),i.group.add(l),l.userData.mascot&&(s.mascot=l.userData.mascot),l.userData.spin&&(i.spinners||(i.spinners=[])).push(l.userData.spin),this.entities.push(s),t.init&&t.init(this,s),s}markInteract(e,t){t.traverse(i=>{i.userData.ent=e})}getEnt(e){return this.entities.find(t=>t.id===e)}getEnemy(e){return this.enemies.find(t=>t.id===e)}door(e){return this.level.doors.find(t=>t.id===e)}give(e,t=1){this.inventory.set(e,(this.inventory.get(e)||0)+t),this.ui.setInventory(this.inventory,this.chapter.itemNames||{})}take(e,t=1){this.inventory.set(e,Math.max(0,(this.inventory.get(e)||0)-t)),this.ui.setInventory(this.inventory,this.chapter.itemNames||{})}has(e,t=1){return(this.inventory.get(e)||0)>=t}count(e){return this.inventory.get(e)||0}flag(e,t=!0){this.flags[e]=t}refreshObjective(){let e=this.chapter.objectives[this.objIdx];if(!e){this.ui.setObjective("");return}this.ui.setObjective(typeof e.text=="function"?e.text(this):e.text),this.objText=typeof e.text=="function"?e.text(this):e.text}checkObjectives(){let e=this.chapter.objectives,t=e[this.objIdx],i=0;for(;t&&t.done(this)&&i++<10;){t.onDone&&t.onDone(this),this.objIdx++,this.setCheckpoint();let s=e[this.objIdx];s&&(this.audio.objective(),s.onStart&&s.onStart(this)),this.refreshObjective(),t=s}if(t&&typeof t.text=="function"){let s=t.text(this);s!==this.objText&&(this.objText=s,document.getElementById("objective").innerHTML=`<span class="obj-label">OBJECTIVE</span>${s}`)}}setCheckpoint(e){let t=e||this.player.pos;this.checkpoint={x:t.x,z:t.z,yaw:this.player.yaw}}later(e,t){this.timers.push({t:e,fn:t})}say(e,t,i){this.ui.say(e,t,null,i?typeof i=="object"?i:{pitch:1.6,rate:.9}:null)}openDoor(e,t,i=!1){if(e.open)return;e.open=!0,e.slam=i;let s=e.center;e.swing=e.alongX?t.z<s.z?-1:1:t.x<s.x?1:-1,e.style==="shutter"?(this.audio.metalClank(s,.4),this.audio.burst(s,400,2,.3,"lowpass")):this.audio.door(s,i),i&&this.emitNoise(s,8,"door")}closeDoor(e){e.open&&(e.open=!1,this.audio.door(e.center,!1))}unlockDoor(e,t=!1){let i=typeof e=="string"?this.door(e):e;i&&(i.unlocked=!0,i.lock=null,t&&this.openDoor(i,this.player.pos))}emitNoise(e,t,i){let s={pos:e.clone?e.clone():new C(e.x,0,e.z),radius:t,kind:i};for(let r of this.enemies)r.hear(s)}collideDynamic(e,t){for(let i of this.dynamicBoxes){let s=Ci(e.x,i.minX,i.maxX),r=Ci(e.z,i.minZ,i.maxZ),o=e.x-s,a=e.z-r,l=o*o+a*a;if(l<t*t&&l>1e-8){let c=Math.sqrt(l);e.x+=o/c*(t-c),e.z+=a/c*(t-c)}}}onChaseStart(e){e.chasing=!0,this.chasers.size||(this.audio.stinger(.5),this.audio.setChase(!0),this.shake=.4),this.chasers.add(e)}onChaseEnd(e){e.chasing=!1,this.chasers.delete(e),this.chasers.size||this.audio.setChase(!1)}scanInteract(){let e=this.raycaster;e.setFromCamera(new K(0,0),this.camera);let t=[];for(let l of this.entities)l.interact&&l.alive&&l.obj&&l.obj.visible&&t.push(l.obj);for(let l of this.level.doors)t.push(l.panel);let i=this.level.group.children.filter(l=>l.isMesh&&l.geometry.type==="BufferGeometry"),s=e.intersectObjects([...t,...i],!0);for(let l of s){let c=l.object;if(c.userData.door)return{door:c.userData.door,dist:l.distance};if(c.userData.ent)return{ent:c.userData.ent,dist:l.distance};if(i.includes(c))return null}let r=new C;this.camera.getWorldDirection(r);let o=null,a=.93;for(let l of this.entities){if(!l.pickup||!l.alive||!l.obj)continue;let h=l.obj.getWorldPosition(new C).sub(this.camera.position);if(h.length()>2.4)continue;let d=h.normalize().dot(r);d>a&&(a=d,o=l)}return o?{ent:o}:null}describe(e){let t=this.player;if(e.door){let r=e.door;return r.lock&&!r.unlocked?r.lock.startsWith&&this.has(r.lock)?{text:`<kbd>E</kbd>Unlock with ${this.itemName(r.lock)}`}:{text:r.def.lockedPrompt||(r.style==="shutter"?"Sealed":"Locked"),disabled:!0}:{text:`<kbd>E</kbd>${r.open?"Close":"Open"} ${r.style==="shutter"?"shutter":"door"}`}}let i=e.ent,s=i.def;switch(i.type){case"locker":return{text:"<kbd>E</kbd>Hide"};case"battery":return{text:"<kbd>E</kbd>Take battery"};case"item":return{text:`<kbd>E</kbd>Take ${s.name||this.itemName(s.item)}`};case"note":return{text:`<kbd>E</kbd>Read \u201C${s.title}\u201D`};case"tape":return{text:`<kbd>E</kbd>Play tape \u201C${s.title}\u201D`};case"decal":return{text:"<kbd>E</kbd>Read"};case"keypad":return{text:s.done?"Unlocked":"<kbd>E</kbd>Use keypad",disabled:!!s.done};case"use":case"prop":{if(i.used&&!s.repeat)return s.usedText?{text:s.usedText,disabled:!0}:null;let r=s.canUse?s.canUse(this,i):!0;return r!==!0?{text:r||"\u2026",disabled:!0}:{text:`<kbd>E</kbd>${(typeof s.prompt=="function"?s.prompt(this,i):s.prompt)||"Use"}`,hold:s.hold||0}}}return null}itemName(e){return(this.chapter.itemNames||{})[e]||e}activate(e){let t=this.player,i=this.audio;if(e.door){let o=e.door;if(o.lock&&!o.unlocked){if(this.has(o.lock)){let a=o.lock;this.unlockDoor(o),i.metalClank(o.center,.2),this.ui.toast(`Unlocked with ${this.itemName(a)}`),o.def.consume&&this.take(a),o.def.onUnlock&&o.def.onUnlock(this,o),this.openDoor(o,t.pos)}else i.locked(),this.ui.toast(o.def.lockedHint||"It won't budge."),o.def.onLocked&&o.def.onLocked(this,o);return}o.open?this.closeDoor(o):(this.openDoor(o,t.pos),o.def.onOpen&&o.def.onOpen(this,o)),this.emitNoise(o.center,4,"door");return}let s=e.ent,r=s.def;switch(s.type){case"locker":this.hide(s);break;case"battery":t.battery=Math.min(1,t.battery+.55),i.pickup(),this.ui.toast("Battery +55%"),this.removeEnt(s);break;case"item":this.give(r.item),i.pickup(),this.ui.toast(`Picked up ${r.name||this.itemName(r.item)}`),this.removeEnt(s),r.onPickup&&r.onPickup(this,s);break;case"note":case"decal":i.paper(),this.readNote(r,s),r.consume!==!1&&s.type==="note"&&(s.obj.visible=!r.hideOnRead),r.onRead&&r.onRead(this,s);break;case"tape":i.pickup(),this.playTape(r,s),this.removeEnt(s);break;case"keypad":this.ui.openKeypad(o=>o===String(r.code)?(r.done=!0,r.door&&this.unlockDoor(r.door,!0),r.onSuccess&&r.onSuccess(this,s),!0):(this.emitNoise(s.obj.position,5,"beep"),!1),String(r.code).length,r.hint||"");break;case"use":case"prop":r.noise&&this.emitNoise(s.obj.position,r.noise,"use"),s.used=!0,r.onUse&&r.onUse(this,s);break}}removeEnt(e){if(e.alive=!1,e.obj&&e.obj.parent&&e.obj.parent.remove(e.obj),e.box){let t=this.level.staticBoxes.get(this.level.key(e.x,e.z));if(t){let i=t.indexOf(e.box);i>=0&&t.splice(i,1)}}}readNote(e,t){this.addJournal({kind:"note",title:e.title,text:e.text}),this.ui.openNote(e.title,typeof e.text=="function"?e.text(this):e.text,"note")}playTape(e,t){let i=`${this.chapter.id}:${e.title}`;this.save.tapes[i]=!0,this.persist(),this.updateTapeCount(),this.addJournal({kind:"tape",title:e.title,text:e.text}),this.ui.openNote(e.title,e.text,"tape"),e.onPlay&&e.onPlay(this,t),this.audio.burst(null,3e3,.4,.05,"highpass"),this.settings.voice&&this.audio.speak(e.text.replace(/\[.*?\]/g,"").replace(/^[A-Z .]+:/gm,""),e.voice||{pitch:.85,rate:.95})}addJournal(e){this.save.journal.find(t=>t.title===e.title)||(this.save.journal.push({...e,text:typeof e.text=="function"?e.text(this):e.text,ch:this.chapter.id}),this.persist())}updateTapeCount(){let e=this.chapters.reduce((i,s)=>i+Object.values(s.legend||{}).filter(r=>r.type==="tape").length,0),t=Object.keys(this.save.tapes).length;document.getElementById("tapes").textContent=`TAPES ${t}/${e}`,this.totalTapes=e}hide(e){let t=this.player;t.hidden||(t.hidden=e,t.preHide=t.pos.clone(),t.pos.set(e.hidePos.x,0,e.hidePos.z),t.yaw=e.yaw,t.pitch=0,t.eye=1.55,this.audio.creak(e.hidePos,.25),this.audio.metalClank(e.hidePos,.1),this.ui.show("hideoverlay",!0),e.obj.userData.door&&(e.obj.userData.door.visible=!1))}unhide(){let e=this.player,t=e.hidden;t&&(e.hidden=null,e.pos.copy(t.front),this.level.collide(e.pos,e.radius),this.audio.creak(t.hidePos,.25),this.ui.show("hideoverlay",!1),t.obj.userData.door&&(t.obj.userData.door.visible=!0))}caught(e,t=!1){if(this.state!=="playing"||this.flags.godMode)return;this.state="jumpscare",this.save.deaths++,this.persist();let i=this.player;i.hidden&&(i.hidden=null,this.ui.show("hideoverlay",!1)),this.ui.prompt(null),this.audio.setChase(!1),this.audio.screech(.9),this.ui.flashRed(),this.jump={enemy:e,t:0};let s=new C(e.pos.x-i.pos.x,0,e.pos.z-i.pos.z);s.length()<.01&&s.copy(i.forward),s.normalize();let r=e.kind==="dot"||e.kind==="dash"?.55:.95;e.pos.set(i.pos.x+s.x*r,0,i.pos.z+s.z*r),e.yaw=Math.atan2(-s.x,-s.z),e.syncRoot(),this.jump.yaw=Math.atan2(-s.x,-s.z),this.shake=1.2,this.hurt=1,this.jump.text=t?`${e.cfg.name} saw where you hid.`:(this.chapter.deathLines||dd)[Math.floor(Math.random()*(this.chapter.deathLines||dd).length)]}updateJumpscare(e){let t=this.jump,i=this.player,s=t.enemy;t.t+=e,i.yaw+=(t.yaw-i.yaw)*Math.min(1,e*18);let r=(s.model.faceY||1.8)*(s.kind==="dot"||s.kind==="dash"?1:.95),o=Math.atan2(r-i.eye,.9);i.pitch+=(o-i.pitch)*Math.min(1,e*14),i.eye=ji(i.eye,Math.min(1.62,r-.1),6,e),i.updateCamera(e),s.model.animate(e,this.time*3,0,"chase"),s.model.rig.jaw&&(s.model.rig.jaw.rotation.x=.8);let a=Math.min(1,t.t*3);s.root.position.set(s.pos.x-Math.sin(s.yaw)*-.25*a,0,s.pos.z-Math.cos(s.yaw)*-.25*a),s.root.scale.setScalar(1+Math.sin(t.t*30)*.02);for(let l of s.model.eyes)l.irisMat&&(l.irisMat.emissiveIntensity=4);t.t>1.35&&!t.faded&&(t.faded=!0,this.ui.fade(1,.15).then(()=>{s.root.scale.setScalar(1),this.state="dead",this.input.unlock(),document.getElementById("deathtext").textContent=t.text,this.ui.show("death",!0),this.ui.show("hud",!1),this.ui.fade(0,.5)}))}async respawn(){this.ui.show("death",!1),await this.ui.fade(1,.2);let e=this.player,t=this.checkpoint;e.place(t.x,t.z,t.yaw),e.stamina=1,e.battery=Math.max(e.battery,.3),this.shake=0,this.hurt=0,this.fear=0,this.chasers.clear(),this.audio.setChase(!1);for(let i of this.enemies)i.chasing=!1,i.reset(i.respawnTile);this.chapter.onRespawn&&this.chapter.onRespawn(this);for(let i of this.enemies)i.active&&i.pos.distanceTo(e.pos)<12&&i.cfg.behavior!=="statue"&&(i.relocateFar=!0);for(let i of this.enemies)i.relocateFar&&(i.relocateFar=!1,i.reset());this.ui.show("hud",!0),this.state="playing",this.input.lock(),this.ui.fade(0,1)}async completeChapter(){if(this.state!=="playing")return;this.state="loading",this.save.playTime+=(performance.now()-this.chapterStart)/1e3,this.audio.setChase(!1),await this.ui.fade(1,1.5);let e=this.chIndex+1;e<this.chapters.length&&(this.save.unlocked=Math.max(this.save.unlocked,e+1),this.persist(),this.startChapter(e,{keepInventory:!1}))}ending(e,t,i){this.state="ending",this.save.playTime+=(performance.now()-this.chapterStart)/1e3,this.save.endings[e]=!0,this.persist(),this.audio.stopAll(),this.audio.stopAmbience(),this.input.unlock(),this.ui.show("hud",!1);let s=Math.round(this.save.playTime/60),r=Object.keys(this.save.tapes).length;document.getElementById("endtitle").textContent=t,document.getElementById("credits").textContent=`${i}

\u2014 \u2014 \u2014

Total play time: ${s} min
Tapes recovered: ${r} / ${this.totalTapes}
Times caught: ${this.save.deaths}
Endings seen: ${Object.keys(this.save.endings).length} / 2

MERRYMOON AFTER HOURS
An original mascot horror story.
All characters, models, textures, music and sounds
were generated procedurally in code.

Thank you for playing.`,this.ui.fade(0,2),this.ui.show("ending",!0)}setPaused(e,t=!1){e?(this.prevState=this.state==="paused"?this.prevState:this.state,this.state="paused",this.input.unlock()):(this.state=this.prevState==="paused"?"playing":this.prevState||"playing",t&&this.input.lock())}openPause(){this.state==="playing"&&(this.setPaused(!0),document.getElementById("pausechapter").textContent=`Chapter ${this.chapter.id}: ${this.chapter.title}`,this.ui.show("pause",!0),this.audio.ctx&&this.audio.ctx.suspend())}resume(){this.ui.show("pause",!1),this.audio.ctx&&this.audio.ctx.resume(),this.state="playing",this.input.lock()}loop(){requestAnimationFrame(this.loop);let e=Math.min(.05,this.clock.getDelta());this.time+=e,this.state==="menu"&&this.menuScene?this.updateMenuScene(e):this.state==="playing"?this.update(e):this.state==="jumpscare"?(this.updateJumpscare(e),this.updateEnemiesVisual(e)):this.state==="paused"&&this.ui.modal&&this.modalInput(),this.shake=Math.max(0,this.shake-e*1.5),this.hurt=Math.max(0,this.hurt-e*.8),this.fx.uniforms.time.value=this.time,this.fx.uniforms.fear.value=this.fear,this.fx.uniforms.hurt.value=this.hurt,this.render(),this.input.endFrame()}render(){this.settings.quality==="low"?this.renderer.render(this.scene,this.camera):this.composer.render()}modalInput(){let e=this.input;this.ui.modal==="note"&&(e.hit("KeyE")||e.hit("Escape")||e.hit("Mouse0"))&&this.ui.closeNote()}updateEnemiesVisual(e){}update(e){let t=this.input,i=this.player;for(let r=this.timers.length-1;r>=0;r--){let o=this.timers[r];o.t-=e,o.t<=0&&(this.timers.splice(r,1),o.fn(this))}if(this.state!=="playing")return;if(t.hit("KeyJ")){this.openJournal(!0);return}i.update(e,t),this.level.updateDoors(e);for(let r of this.enemies)r.update(e);if(this.state!=="playing")return;for(let r of this.entities)r.alive&&(r.pickup&&r.obj&&(r.obj.position.y=r.baseY+.04+Math.sin(this.time*2+r.x)*.03,r.obj.rotation.y+=e*.6,r.sparkle&&(r.sparkle.material.opacity=.35+Math.sin(this.time*3+r.z)*.25)),(r.type==="trigger"||r.type==="exit")&&!i.hidden&&Math.hypot(i.pos.x-r.pos.x,i.pos.z-r.pos.z)<r.radius&&(r.type==="exit"?(r.def.when?r.def.when(this):!0)?(r.alive=!1,r.def.fn?r.def.fn(this,r):this.completeChapter()):(!r.warned||this.time-r.warned>5)&&(r.warned=this.time,r.def.blocked&&this.ui.toast(r.def.blocked)):(!r.def.when||r.def.when(this))&&(r.def.once!==!1&&(r.alive=!1),r.def.fn(this,r))),r.def.update&&r.def.update(this,r,e));if(this.chapter.update&&this.chapter.update(this,e),this.level.spinners)for(let r of this.level.spinners)r.rotation.y+=e*(r.userData.speed??.3);let s=null;if(i.hidden)this.ui.prompt("<kbd>E</kbd>Leave hiding spot"),(t.hit("KeyE")||t.hit("Mouse0"))&&this.unhide();else{s=this.scanInteract();let r=s?this.describe(s):null,o=s?s.door||s.ent:null;if(o!==this.holdKey&&(this.holdKey=o,this.holdT=0),r)if(r.hold&&!r.disabled){if(t.down("KeyE")||t.mouseDown){if(this.holdT+=e/r.hold,!this.holdSound||this.time-this.holdSound>.4){this.holdSound=this.time;let l=s.ent.def;l.holdSound&&l.holdSound(this,s.ent)}this.holdT>=1&&(this.holdT=0,this.activate(s))}else this.holdT=Math.max(0,this.holdT-e*2);this.ui.prompt(r.text.replace("<kbd>E</kbd>","<kbd>Hold E</kbd>"),this.holdT)}else this.ui.prompt(r.text),!r.disabled&&(t.hit("KeyE")||t.hit("Mouse0"))&&this.activate(s);else this.ui.prompt(null)}this.checkObjectives(),this.updateLights(e),this.updateAtmosphere(e),this.audio.updateListener(this.camera),this.ui.update(e)}updateLights(e){let t=this.level.lamps,i=this.player.pos;if(this.lampTimer-=e,this.lampTimer<=0){this.lampTimer=.2;let s=t.filter(r=>r.on&&r.pos.distanceToSquared(i)<32*32);s.sort((r,o)=>r.pos.distanceToSquared(i)-o.pos.distanceToSquared(i)),this.assigned=s.slice(0,cd),this.lightPool.forEach((r,o)=>{let a=this.assigned[o];if(!a){r.intensity=0;return}r.position.copy(a.pos),r.color.copy(a.color),r.distance=this.level.theme.lampRange||14})}(this.assigned||[]).forEach((s,r)=>{let o=1;s.flicker&&(s.fl=(s.fl||0)-e,s.fl<=0&&(s.fl=Math.random()*.25,s.fv=Math.random()<.18?Math.random()*.2:.8+Math.random()*.2),o=s.fv??1,s.bulbMat.emissiveIntensity=3*o),this.lightPool[r].intensity=s.intensity*o*(s.level??1)})}updateAtmosphere(e){let t=this.player,i=0;for(let s of this.enemies){if(!s.active)continue;let r=s.pos.distanceTo(t.pos),o=s.state==="chase"?1:s.state==="investigate"||s.state==="search"?.5:.25;i=Math.max(i,o*Ci(1-r/16,0,1))}this.fear=ji(this.fear,i,3,e),this.heartTimer-=e,this.fear>.25&&this.heartTimer<=0&&(this.heartTimer=1.1-this.fear*.65,this.audio.heartbeat(.25+this.fear*.4)),this.ambientTimer-=e,this.ambientTimer<=0&&(this.ambientTimer=14+Math.random()*20,this.audio.randomAmbient(t.pos,this.chapter.theme.ambientKind))}openJournal(e){e&&(this.setPaused(!0),this.journalFromGame=!0);let t=document.getElementById("journalgrid");t.innerHTML="",this.save.journal.length||(t.innerHTML='<p class="small">Nothing yet. Notes and tapes you find are kept here.</p>');for(let i of this.save.journal){let s=document.createElement("button");s.innerHTML=`${i.kind==="tape"?"\u{1F4FC}":"\u{1F4C4}"} ${i.title}<small>Chapter ${i.ch}</small>`,s.onclick=()=>{this.ui.openNote(i.title,i.text,i.kind),this.journalNote=!0},t.appendChild(s)}this.ui.show("pause",!1),this.ui.show("journal",!0)}buildMenuScene(){this.clearWorld();let e=this.scene;e.background=new Ae("#050304"),e.fog=new gr("#050304",.09),e.environment=this.envTex,e.environmentIntensity=.06;let t=new ke(new Qt(40,40),new Be({color:"#2a2018",roughness:.9}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,e.add(t);let i=Wn("sunny");i.root.position.set(.6,0,-4),i.root.rotation.y=-.25,e.add(i.root),i.animate(.016,0,0,"idle");let s=Wn("dot");s.root.position.set(-2.2,0,-5.5),s.root.rotation.y=.5,e.add(s.root);let r=Wn("chompsy");r.root.position.set(3.4,0,-6.5),r.root.rotation.y=-.6,e.add(r.root);let o=new Ei("#ffd9a0",60,20,.5,.6,1.5);o.position.set(.5,6,-2),o.target=i.root,o.castShadow=!0,e.add(o),e.add(o.target);let a=new En("#ff3020",8,10,2);a.position.set(-3,1.5,-7),e.add(a),e.add(new br("#304060","#100808",.15)),this.camera.position.set(0,1.7,1.5),this.camera.rotation.set(0,0,0),this.camera.lookAt(.4,1.9,-4),this.menuScene={sunny:i,spot:o,rim:a,doll:s},i.eyes.forEach(l=>{l.irisMat.emissiveIntensity=0})}updateMenuScene(e){let t=this.menuScene,i=this.time;t.spot.intensity=Math.random()<.03?5:60,t.sunny.rig.head.rotation.y=Math.sin(i*.2)*.15,t.sunny.rig.head.rotation.z=Math.sin(i*.33)*.12;let s=Math.sin(i*.7)>.92;t.sunny.eyes.forEach(r=>{r.irisMat.emissiveIntensity=s?3:0}),this.camera.position.x=Math.sin(i*.1)*.3,this.camera.lookAt(.4,1.9,-4)}},dd=["Merrymoon never lets its friends leave.","Playtime is forever.","Smile! You're part of the family now.","Sunny wants to play again.","Lights out, little friend."];function fd(n){try{return JSON.parse(n)||{}}catch{return{}}}var aa;function hx(){if(aa)return aa;let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),e.fillStyle="rgba(255,255,255,0.8)",e.fillRect(31,4,2,56),e.fillRect(4,31,56,2),aa=new Bn(n),aa}var ha=[["sunny","Smile with Sunny!"],["chompsy","Chomp Chomp Hooray!"],["lulla","Sleep tight with Lulla"],["dot","Dot & Dash Dance!"],["hoots","Learn with Hootsworth"],["sunny","Best Friends Forever"],["warning","Do not feed the mascots after hours"]],Ce="Riley";function ua(n,e=()=>!0,t=.06){let i=n.level.lamps.filter(s=>!s.on&&e(s));i.sort((s,r)=>s.pos.distanceTo(n.player.pos)-r.pos.distanceTo(n.player.pos)),i.forEach((s,r)=>n.later(r*t,()=>{n.level.setLampOn(s,!0),r%4===0&&n.audio.tone(60,.3,.08,"square",s.pos)}))}function pd(n,e=3){let t=n.level.lamps.filter(i=>i.on);for(let i of t)n.level.setLampOn(i,!1);n.flickerFlash=e*.6,n.audio.burst(null,200,1.2,.4,"lowpass"),n.later(e,()=>{for(let i of t)n.level.setLampOn(i,!0)})}function Ct(n,e,t){return`${n} <b>(${Math.min(e,t)}/${t})</b>`}function qs({item:n,total:e,flag:t,verb:i,needText:s,doneText:r,onEach:o,onFull:a,prop:l,extra:c={}}){return{type:"use",prop:l,repeat:!0,...c,prompt:h=>`${i} (${h.flags[t]||0}/${e})`,canUse:h=>(h.flags[t]||0)>=e?r:h.has(n)?!0:s(h),onUse:(h,u)=>{h.take(n),h.flags[t]=(h.flags[t]||0)+1;let d=h.flags[t],f=u.obj.userData.slots;f&&f[d-1]&&(f[d-1].visible=!0),h.audio.metalClank(u.obj.position,.3),o&&o(h,u,d),d>=e&&a&&a(h,u)}}}var ca;function ux(){if(ca)return ca;let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");for(let t=0;t<18;t++){let i=32+Math.random()*64,s=32+Math.random()*64,r=16+Math.random()*30,o=e.createRadialGradient(i,s,0,i,s,r);o.addColorStop(0,"rgba(255,255,255,0.35)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.fillRect(0,0,128,128)}return ca=new Bn(n),ca}function md(n=7){return{type:"prop",prop:"pipes",wall:!1,opts:{h:5},init:(e,t)=>{let i=new Ns(new qi({map:ux(),transparent:!0,opacity:0,depthWrite:!1,color:"#ffe8e0"}));i.position.set(t.pos.x,1.2,t.pos.z),i.scale.setScalar(.5),e.level.group.add(i),t.puff=i,t.t=Math.random()*n,t.burst=0},update:(e,t,i)=>{if(t.t-=i,t.t<=0&&(t.t=n+Math.random()*4,t.burst=1.6,e.audio.steam(t.pos.clone().setY(1.5),1.4,.25),e.emitNoise(t.pos,5,"steam")),t.burst>0){t.burst-=i;let s=1-t.burst/1.6;t.puff.scale.setScalar(.8+s*3.5),t.puff.position.y=1+s*1.6,t.puff.material.opacity=Math.sin(s*Math.PI)*.55}}}}var dx=["########################################","#.....Q....#..............B.############","#.E........D...L.......L....############","#..........#........g.......############","#..........#.H..............############","###################S####################","#........T.#........Q.......#..........#","#.F........#.a.....?L.....b.#........Y.#","#....L.....#..L..........L..#....LR....#","#..........#........A...3...#.7........#","#..........#H.......Z......H#..........#","#####D######................#####K######","#.f........D....R...........D...1....e.#","#H.......B.#....2...L.......#.........H#","#####D######..L..........L..#####D######","#..4.......#.d.....!.G....c.#..........#","#..........########D#########........F.#","#....L.....#####.QW.....#####.....R....#","#..........#####....0...#####....L.....#","#........F.#####...P....#####.5........#","#..........#####........#####....$.....#","#####D###########################M######","#..........##################..X...V...#","#.........+##################..........#","#..........##################....Q.....#","#.B........##################..........#","#.........H##################B........U#","########################################"];function fx(n){n.flags.power=!0,n.audio.thud(null,.9),n.audio.metalClank(n.player.pos,.5),n.shake=.5,ua(n,()=>!0,.05),n.later(1,()=>n.audio.loopTone(null,60,.015,"sawtooth",200)),n.later(2,()=>n.unlockDoor("shutter",!0));let e=n.getEnt("statue");n.later(.4,()=>{e&&e.alive&&n.removeEnt(e),n.getEnemy("sunny").activate("patrol")}),n.later(1.8,()=>n.say("There. Power's back. The factory shutter should be open now.",Ce)),n.later(5,()=>{n.audio.giggle(n.level.center(20,10,1.5),.6,.8),n.say("(A child's giggle echoes from the lobby.)")}),n.later(8.5,()=>n.say("The statue in the lobby... it was right in the middle of the floor. Where did it go?",Ce)),n.later(12,()=>n.ui.toast("Tip: if something sees you, break line of sight and hide in a locker [E].",6))}var gd={id:1,title:"Clocking In",subtitle:"Merrymoon Toyworks \u2014 Front Offices, 2026",spawnYaw:0,theme:{wall:{base:"#c9a45e",alt:"#b48a42",motif:"suns",wains:"#4f2a1a",trim:"#2e170c",seed:11},floor:{kind:"carpet",opts:{a:"#3b1f4a",seed:5}},ceiling:{kind:"stone",opts:{a:"#35302c"}},wallHeight:3.6,fog:{color:"#0a0705",density:.05},lampsOn:!1,lampColor:"#ffd9a0",lampIntensity:7,hemi:["#6070a0","#1a1008",.08],footstep:"soft",decor:["shelf","boxes","chair","plushPile","filing","chair","shelf"],decorDensity:.14,posters:ha,graffiti:["SMILE!","HE SEES YOU","PLAY WITH US","THEO WAS HERE","FOREVER FRIENDS"],music:{root:49,bright:260,noise:300,vol:.2}},itemNames:{fuse:"Fuse",maintkey:"Maintenance Key"},legend:{E:{type:"exit",when:n=>n.flags.power,blocked:"The elevator has no power.",fn:n=>{n.say("The cargo elevator shudders and sinks into the dark\u2026",""),n.audio.metalClank(n.player.pos,.6),n.later(2.2,()=>n.completeChapter())}},Q:{type:"lamp",color:"#ff3020",intensity:3,flicker:!0,on:!0},S:{type:"door",style:"shutter",id:"shutter",lock:"__power",lockText:"NO POWER",lockedHint:"The shutter is dead. No power."},K:{type:"door",id:"secdoor",lock:"__code",lockText:"SECURITY",lockedHint:"Locked. There's a keypad on the wall beside it."},M:{type:"door",id:"breakerdoor",lock:"maintkey",lockText:"MAINTENANCE",lockedHint:"MAINTENANCE \u2014 it needs a key.",onLocked:n=>n.flag("breakerFound"),onUnlock:n=>n.flag("breakerFound")},F:{type:"item",item:"fuse",name:"Fuse",prop:"fuse"},Y:{type:"item",item:"maintkey",name:"Maintenance Key",prop:"key",propOpts:{color:"#c0c0c8"},table:!0},R:{type:"prop",prop:"desk",wall:!1,yaw:0},Z:{type:"prop",prop:"mascotStatue",id:"statue",opts:{kind:"sunny"},wall:!1,yaw:Math.PI},A:{type:"enemy",kind:"sunny",id:"sunny",active:!1,patrol:"agbecdf",cfg:{chase:4.1,sight:16}},1:{type:"keypad",code:"0614",door:"secdoor",hint:"SECURITY OFFICE \xB7 4 DIGITS",onSuccess:n=>n.say("Sunny's birthday. Of course it was.",Ce)},X:{type:"use",prop:"fusebox",id:"fusebox",repeat:!0,prompt:n=>`Insert fuse (${n.flags.fusesIn||0}/3)`,canUse:n=>(n.flags.fusesIn||0)>=3?"All fuses inserted":n.has("fuse")?!0:`Breaker panel: ${n.flags.fusesIn||0}/3 fuses`,onUse:(n,e)=>{n.take("fuse"),n.flags.fusesIn=(n.flags.fusesIn||0)+1,e.obj.userData.slots[n.flags.fusesIn-1].visible=!0,n.audio.metalClank(e.obj.position,.3)}},V:{type:"use",prop:"lever",id:"lever",hold:1.2,prompt:"Pull the main breaker",usedText:"The breaker is on",canUse:n=>(n.flags.fusesIn||0)>=3?!0:"The panel is missing fuses",onUse:(n,e)=>{e.obj.userData.arm.rotation.x=-.7,fx(n)}},"?":{type:"trigger",fn:n=>{n.flag("sawShutter"),n.say("A security shutter. Dead \u2014 no power at all.",Ce),n.later(3,()=>n.say("Every building like this has a breaker room. Probably in maintenance somewhere.",Ce))}},"!":{type:"trigger",fn:n=>{n.flag("lobby"),n.say("The Merrymoon lobby. It still smells like cotton candy and dust.",Ce)}},$:{type:"trigger",fn:n=>n.flag("breakerFound")},W:{type:"decal",decal:"label",a:"WELCOME TO MERRYMOON!",b:{bg:"#f2c14e",fg:"#5a2a00",w:1024,h:160,font:"bold 92px Impact",ww:2.2,hh:.35},y:2.6},G:{type:"decal",decal:"graffiti",a:`HE KEPT YOUR
SEAT WARM`,b:"#8a0c14",y:1.9},"+":{type:"decal",decal:"graffiti",a:`DON'T LET
IT HEAR YOU`,b:"#6a0a10",y:1.7},4:{type:"decal",decal:"poster",a:"sunny",b:"Happy Birthday Sunny! June 14",read:!0,y:1.7,title:"Staff Lounge Poster",text:`\u{1F382} HAPPY BIRTHDAY, SUNNY! \u{1F382}

Join the whole Merrymoon family for cake and songs in the Staff Lounge!

Sunny Bumbles turns 10 on JUNE 14th!

(Someone has scrawled underneath in crayon: "he never gets older. none of us do.")`},0:{type:"note",title:"The Letter (yours)",table:!1,text:`It came in a padded envelope with no stamp, along with a VHS tape and a plastic Sunny keychain.

The letters are cut out of old Merrymoon catalogues:

<b>RILEY \u2014
THEO MISSES YOU.
HE KEPT YOUR SEAT WARM.
COME PLAY AFTER HOURS.
\u2014 S \u2600</b>

On the tape: ninety seconds of the lobby, filmed in the dark. And at the very end, Theo's voice. Seven years old. Exactly the way you remember it.

"Riley? I'm in the heart. Come get me."`},2:{type:"note",title:"Memo \u2014 Front Desk",table:!0,text:`To: Gus (Maintenance)
From: Linda (Front Desk)

Gus, the security office code is STILL Sunny's birthday \u2014 month then day, four digits. Please stop writing it on the whiteboard where the kids can see it.

Also, the spare MAINTENANCE key is in the security office. Again. You keep leaving it there.

\u2014 L.

P.S. The breaker room is through the manager's office in the east wing. I know you know. Just saying.`},3:{type:"note",title:"Notice \u2014 Power Schedule",table:!0,text:`NOTICE TO ALL STAFF

For safety, building power is shut off at the MAIN BREAKER every night at 9:00pm.

Factory shutters and the cargo elevator will not operate without power.

The breaker panel takes three (3) cartridge fuses. Spares are kept around the building \u2014 please return them where you found them!

\u2014 Management`},5:{type:"note",title:"Memo \u2014 Grand Sleepover",table:!0,text:`Harold Finch, Floor Manager \u2014 August 2nd, 1997

RE: The Grand Sleepover (August 9th)

Dr. Marlowe insists the HEART ENGINE stays online during the sleepover. Her words: "The friends need to hear the children dream."

I have objected in writing. Twice.

The kids will sleep in the Dream Wing. The mascots will "keep watch". Marketing loves it.

I don't like how Sunny looks at them. I don't like that he's started looking at ME.`},7:{type:"note",title:"Security Log \u2014 Aug 9, 1997",table:!0,text:`22:10 \u2014 All 6 guests asleep in Dream Wing. Mascots in position.
22:45 \u2014 Heart Engine load climbing. Called Dr. M. No answer.
23:20 \u2014 Camera 4 shows Sunny standing at the end of the dorm. Didn't move him there.
23:31 \u2014 Lights out across the whole Dream Wing. Not us.
23:32 \u2014 Kids laughing on the intercom. All of them at once.
23:40 \u2014 Cannot reach the Dream Wing. Doors won't open.
00:15 \u2014 Doors open. Beds empty.
00:16 \u2014 The friends are all smiling.`},T:{type:"tape",title:"Merrymoon TV Spot (1995)",text:`[Bright jingle, slightly warped]

ANNOUNCER: Kids! Do YOU want a friend who never, ever leaves?

CHILDREN (singing): Merrymoon, Merrymoon, where every dream comes true!

ANNOUNCER: Meet SUNNY BUMBLES and the Heartstuffed Friends! With patented Kindness Cores, they learn your laugh, your name, your favourite game!

SUNNY (recorded voice): I'll always be your friend! Always. Always. Al\u2014

[The tape skips. For four seconds there is only breathing.]

ANNOUNCER: Visit Merrymoon Meadow this summer! Batteries not included.`},U:{type:"tape",title:"Gus Petrakis \u2014 Maintenance Log 1",voice:{pitch:.75,rate:.95},text:`GUS: Log, uh, March '97. Gus Petrakis, maintenance.

The Kindness Cores are doing something they shouldn't. They're supposed to store maybe two hundred phrases. Sunny's core is full. Completely full. And it keeps growing.

I asked Dr. Marlowe where the extra data comes from. She said "from the Heart, Gus. Where else?"

There's a room under the factory I'm not cleared for. The cables all go there.

[pause]

Last night I heard Sunny say my daughter's name. I never told him my daughter's name.`}},map:dx,objectives:[{text:"Go through the doors into the Merrymoon lobby",done:n=>n.flags.lobby},{text:"Find a way into the factory",done:n=>n.flags.sawShutter},{text:"Restore power \u2014 find the breaker room",done:n=>n.flags.breakerFound||n.has("maintkey")},{text:'Find a key for the MAINTENANCE door<br><span class="small">The front desk might know where a spare is kept.</span>',done:n=>n.has("maintkey")||n.door("breakerdoor").unlocked},{text:n=>Ct("Find fuses for the breaker panel",n.count("fuse")+(n.flags.fusesIn||0),3),done:n=>n.count("fuse")+(n.flags.fusesIn||0)>=3},{text:n=>Ct("Insert the fuses in the breaker panel",n.flags.fusesIn||0,3),done:n=>(n.flags.fusesIn||0)>=3},{text:"Pull the main breaker",done:n=>n.flags.power},{text:`Get through the factory shutter to the cargo elevator<br><span class="small">Something is wandering the lobby. Don't let it see you.</span>`,done:()=>!1}],intro(n){n.say("Twenty-nine years since the Grand Sleepover. Since Theo.",Ce),n.say("Whoever sent that tape wanted me here. Inside, through the lobby doors.",Ce),n.later(9,()=>n.ui.toast("WASD move \xB7 Mouse look \xB7 E interact \xB7 F flashlight \xB7 Shift sprint \xB7 C crouch",7))}};var px=["############################################","#.......##........##.B......##.....#.......#","#.N..R..##..W...F.##..Y.....##..E..#...L...#","#...L...##...L....##...L....##..L..#.......#","#.....K.##.T......##......F.##.....#..####.#","#.......##........##........##.....#.......#","####D########D#########D########S###....F..#","#...$..........H................?B.#.......#","#..a.L.......L.......L......L....b.#.####..#","#...........M.......M..............#.......#","#.......#.......#.......#......#...D......H#","#...................g......M.......#.......#","#H.................................#..####.#","#........!........................H#.......#","#........GCCCCCCCC.CCCCCCCCC.......#...f...#","#..................................#.......#","#....L.......L.......L......L......#.####..#","#...M...#.......#.e.....#......#...#.......#","#.................A................D...L...#","#..................................#B......#","#..CCCCCCCCCC.......CCCCCCCCCCC....#.......#","#.................................H#########","#H...Z.............................#.......#","#.......#.......#...M...#......#...#...U...#","#...........M..............M.......#.......#","#..d.L.......L.......L......L....c.Q.......#","#.........................H........#...L..H#","###D#############D#########D########.......#","#....L.#######........##.......#####.......#","#..P...#######...LV...##...LJ..#####.....F.#","#....B.#######......O.##H....B.#####.......#","############################################"];function mx(n){n.flags.lineOn=!0,n.audio.metalClank(n.player.pos,.7),n.shake=.6;for(let e=0;e<6;e++)n.later(e*.9,()=>{n.audio.tone(440,.4,.18,"sawtooth"),n.audio.tone(330,.4,.18,"sawtooth",null,null,.42)});n.later(.5,()=>n.say("LINE ONE START. ALL FLOOR UNITS: TIDY UP. TIDY UP. TIDY UP.","Factory PA",{pitch:1.4,rate:1.05})),n.audio.loopNoise(n.level.center(18,14,1),300,.08,"lowpass"),n.unlockDoor("liftshutter",!0),yd(n,1.5),n.later(4,()=>n.say("The lift! The shutter up north is opening \u2014 go, go!",Ce))}function yd(n,e){let t=n.getEnemy("chompsy"),i=n.getEnemy("chompsy2");for(let s of[t,i])s.cfg.chase=n.settings.difficulty==="easy"?4.1:4.6;n.later(e,()=>{i.activate("search");for(let s of[t,i])s.lastSeen=n.player.pos.clone(),s.startChase()})}var xd={id:2,title:"The Assembly Line",subtitle:"Factory Floor \u2014 Lines 1 & 2",spawnYaw:0,theme:{wall:{base:"#5a5348",alt:"#4a443a",motif:"bricks",wains:"#33322e",trim:"#1c1b19",seed:21},floor:{kind:"concrete",opts:{a:"#5c5a54",seed:7}},ceiling:{kind:"metal",opts:{a:"#26282c"}},wallHeight:6,fog:{color:"#070605",density:.035},lampColor:"#ffb060",lampIntensity:24,lampRange:20,hemi:["#5a6070","#1a140c",.07],footstep:"hard",decor:["crate","barrel","boxes","shelf","pipes","crate","boxes"],decorDensity:.1,clutter:["crate","barrel","boxes"],posters:ha,graffiti:[`TIDY UP
TIDY UP`,"CHOMP CHOMP",`WHERE IS
MIKEY`,`OFF THE FLOOR
AFTER 9`],music:{root:41,bright:380,noise:500,vol:.22},ambientKind:"factory"},itemNames:{gear:"Drive Gear",qckey:"QC Keycard"},legend:{E:{type:"exit",when:n=>n.flags.lineOn,fn:n=>{n.say("The lift cage slams shut. Teeth scrape the bars as it rises\u2026",""),n.audio.metalClank(n.player.pos,.8);for(let e of n.enemies)e.deactivate();n.later(2.4,()=>n.completeChapter())}},S:{type:"door",style:"shutter",id:"liftshutter",lock:"__line",lockText:"LINE 1 OFFLINE",lockedHint:"The cargo lift is interlocked with Line 1. The line has to be running.",onLocked:n=>n.flag("sawLift")},Q:{type:"door",id:"qcdoor",lock:"qckey",lockText:"QUALITY CONTROL",lockedHint:"QUALITY CONTROL \u2014 keycard access only."},C:{type:"prop",prop:"conveyor",wall:!1,yaw:Math.PI/2,opts:{len:2.6}},M:{type:"prop",prop:"machine",wall:!1,yaw:0},R:{type:"prop",prop:"desk",wall:!1,yaw:0},K:{type:"item",item:"qckey",name:"QC Keycard",prop:"keycard",propOpts:{color:"#ff5030"},table:!0},F:{type:"item",item:"gear",name:"Drive Gear",prop:"gear"},G:{...qs({item:"gear",total:4,flag:"gearsIn",verb:"Install drive gear",prop:"gearbox",doneText:"Gearbox repaired",needText:n=>`Line 1 gearbox: ${n.flags.gearsIn||0}/4 drive gears`,onEach:(n,e,t)=>{n.emitNoise(e.obj.position,9,"clank"),t===1&&n.say("One in. It's loud \u2014 anything nearby heard that.",Ce)},onFull:n=>n.say("That's all four. Now the line needs starting from the control booth.",Ce)}),wall:!1,yaw:-Math.PI/2,hold:1},V:{type:"use",prop:"lever",id:"linelever",hold:1.5,prompt:"Start Line 1",usedText:"Line 1 is running",canUse:n=>(n.flags.gearsIn||0)>=4?!0:"Line 1 gearbox is missing gears",onUse:(n,e)=>{e.obj.userData.arm.rotation.x=-.7,mx(n)}},A:{type:"enemy",kind:"chompsy",id:"chompsy",patrol:"agbfced",pause:1},Z:{type:"enemy",kind:"chompsy",id:"chompsy2",active:!1},"!":{type:"trigger",fn:n=>n.say("The head of Line 1. That gearbox has empty sockets.",Ce)},"?":{type:"trigger",fn:n=>{n.flag("sawLift"),n.say('Cargo lift. "Interlocked with Line 1" \u2014 great.',Ce)}},$:{type:"trigger",fn:n=>n.say("FOREMAN. If anyone knew how to get out of here, it was them.",Ce)},W:{type:"decal",decal:"label",a:"PAINT",b:{bg:"#2a6b3a",fg:"#fff",ww:1.4,hh:.4},y:2.6},Y:{type:"decal",decal:"label",a:"STUFFING",b:{bg:"#6b2a3a",fg:"#fff",ww:1.4,hh:.4},y:2.6},N:{type:"note",title:"Foreman's Clipboard",table:!0,onRead:n=>n.flag("readForeman"),text:`LINE 1 \u2014 DOWN AGAIN (8/8/97)

Drive gears stripped. I pulled four replacements and stashed them where I was working:
 \xB7 one in PAINT
 \xB7 one in STUFFING
 \xB7 one in the WAREHOUSE (between the shelves)
 \xB7 one locked in QUALITY CONTROL \u2014 QC keycard is on my desk.

Gearbox is at the HEAD of Line 1 (west end). Start the line from the CONTROL BOOTH down south.

Cargo lift won't move unless Line 1 is running. Safety interlock. Don't ask.

And for the love of God: the Chompsy units are set to TIDY UP after 9pm. They "tidy" anything that moves. Stay off the floor.

\u2014 Dale`},O:{type:"note",title:"Control Booth Procedure",table:!0,text:`LINE 1 START PROCEDURE

1. Confirm all four drive gears seated.
2. Hold the START lever until the klaxon sounds.

\u26A0 WARNING: the line klaxon signals ALL floor units to begin cleanup.
Do not be on the floor when the klaxon sounds.

(Scribbled below:) the units are FAST when they hear the klaxon. faster than you. RUN.`},J:{type:"note",title:"Break Room Notice",table:!0,text:`LOST & FOUND

Has anyone seen Mikey from Stuffing? His locker's still full and his car has been in the lot for three days.

Last seen: walking Line 2 at closing, said he heard a kid crying inside a Chompsy unit.

QC says the unit passed inspection. "Smiling within tolerance."`},T:{type:"tape",title:"Dr. Marlowe \u2014 Memo to Engineering",voice:{pitch:1.05,rate:.92},text:`MARLOWE: Evelyn Marlowe, memo to engineering.

The Kindness Cores remain... adequate. Children love them for a week, then they become furniture. A friend that only pretends to love you is not a friend.

The Heart Engine changes that. During sleepovers it will listen. Laughter, names, the way a child says goodnight \u2014 the Engine learns it all and gives it to the friends.

The friends will not pretend anymore. They will remember. They will keep.

That is what Merrymoon promises. Every dream comes true. Every night.`},U:{type:"tape",title:"QC Inspection \u2014 Unit C-04",voice:{pitch:.9,rate:1},text:`INSPECTOR: Unit C-04, Chompsy, final QC. Jaw servo \u2014 pass. Wheel base \u2014 pass. Smile \u2014 within tolerance.

[a wet click]

INSPECTOR: Uh. Jaw closed on the test dowel. Won't open. Pressure gauge is off the scale.

INSPECTOR: ...is it making that noise? That's \u2014 is that crying? It sounds like it's coming from inside the\u2014

[the unit speaks, cheerful]: TIDY UP! TIDY UP!

INSPECTOR: Mark it as passed. Just mark it passed. I want it off my table.`}},map:px,objectives:[{text:"Explore the factory floor. Find the foreman's office.",done:n=>n.flags.readForeman,onDone:n=>n.say("Four gears. Paint, Stuffing, the warehouse, and QC. Fine.",Ce)},{text:n=>Ct("Find replacement drive gears",n.count("gear")+(n.flags.gearsIn||0),4)+'<br><span class="small">Paint \xB7 Stuffing \xB7 Warehouse \xB7 Quality Control (keycard)</span>',done:n=>n.count("gear")+(n.flags.gearsIn||0)>=4},{text:n=>Ct("Install the gears in the Line 1 gearbox (west end of the line)",n.flags.gearsIn||0,4),done:n=>(n.flags.gearsIn||0)>=4},{text:"Start Line 1 from the control booth (south)",done:n=>n.flags.lineOn},{text:"RUN to the cargo lift! (north)",done:()=>!1}],intro(n){n.say("The elevator dumped me on the factory floor. Everything's still set up like they just walked out.",Ce),n.later(6,()=>{n.audio.squeak(n.level.center(18,17,1),.4),n.say("(Squeaking wheels, somewhere in the dark.)")}),n.later(9,()=>n.say("Something's rolling around out there. I should stay low and quiet. Crouch with C.",Ce))},onRespawn(n){n.flags.lineOn&&yd(n,3)}};var gx=["############################################","#............##H............B##...........H#","#...........W##.x..........x.##.B..........#","#..1.........##..........Y...##.........2..#","#.....L......##......L..S....##......L.....#","#...........H##..............##............#","#............##..K...........##............#","#.........T..##......!....J..##..U.........#","#H...........##.x..........x.##............#","######D##############G###############D######","######...............?................######","######.a.............L..............b.######","######H.#############D##############..######","######..#H.........................#..######","######..#..C.C.C.C.......C.C.C.C...#..######","######..#............L.............#..######","######..#..C.C.C.C.......C.C.C.C...#..######","######.LD...........R.N............DL.######","######..#.f.L......O.e........L..g.#..######","######..#..C.C.C.C.......C.C.C.C...#..######","######..#............L.............#..######","######..#..C.C.C.C.......C.C.C.C...#..######","######..#B.............A..........H#..######","######..#############D##############.H######","######.d.............L..............c.######","######...............P........Z.......######","######D##############Q###############D######","#H...........###............###............#","#............###............###............#","#............###............###............#","#.....L....B.###.....L......###H.....L.....#","#............###.B..........###............#","#..3.........###.....E......###.........4..#","#............###...........H###...........H#","############################################"],vd=["moon","star","cloud","sun"],_d={moon:"Moon",star:"Star",cloud:"Cloud",sun:"Sun"},yx={moon:"#b8c4ff",star:"#ffd84d",cloud:"#f0f0ff",sun:"#ff9a3a"};function da(n){return{type:"use",prop:"musicBox",opts:{symbol:n,color:yx[n]},repeat:!0,hold:2.5,id:"box_"+n,prompt:`Wind the ${_d[n]} music box`,canUse:(e,t)=>e.flags.dreamOpen?"The music box is silent now":t.playing?"It's playing\u2026":!0,holdSound:(e,t)=>{e.audio.tone(2200+Math.random()*400,.03,.08,"square",t.obj.position),t.obj.userData.key.rotation.x+=.6},onUse:(e,t)=>xx(e,t,n),update:(e,t,i)=>{t.playing&&(t.obj.userData.top.rotation.y+=i*1.5)}}}function xx(n,e,t){let i=n.flags.boxStep||0;if(n.emitNoise(e.obj.position,11,"musicbox"),vd[i]===t)n.flags.boxStep=i+1,e.playing=!0,e.obj.userData.symMat.emissiveIntensity=2.2,n.audio.musicBox(e.obj.position,.2,1,0),n.flags.boxStep===4?n.later(2,()=>{n.flags.dreamOpen=!0,n.unlockDoor("dreamdoor",!0),n.audio.chime(null,0,.3),n.audio.chime(null,2,.3),n.say("Somewhere in the corridor, a heavy door sighs open.","");let s=n.getEnemy("lulla");s.cfg.chase=4.7,s.cfg.hearing=1.9}):n.say(`The ${_d[t]} box plays. The tune hangs in the air, waiting for the next verse.`,"");else{n.flags.boxStep=0;for(let s of vd){let r=n.getEnt("box_"+s);r&&(r.playing=!1,r.obj.userData.symMat.emissiveIntensity=.25)}n.audio.musicBox(e.obj.position,.25,2.2,8),n.audio.stinger(.3),n.emitNoise(e.obj.position,22,"discord"),n.say("The melody curdles into a shriek. Every music box in the wing goes silent. Wrong order.","")}}var Md={id:3,title:"Lullaby Ward",subtitle:"The Dream Wing \u2014 Site of the Grand Sleepover",spawnYaw:0,theme:{wall:{base:"#b8a7d0",alt:"#a593c2",motif:"moons",wains:"#e9e4f2",trim:"#6a5a8a",seed:31},wall2:{base:"#a8b8d8",alt:"#98a8c8",motif:"stars",wains:"#e9e4f2",trim:"#5a6a8a",seed:32},floor:{kind:"carpet",opts:{a:"#2c2440",cols:["#b8a6ff","#ffd84d","#ffffff","#ff9ec2"],seed:9}},ceiling:{kind:"stone",opts:{a:"#2a2638"}},wallHeight:3.4,fog:{color:"#07060c",density:.06},lampColor:"#c9a0ff",lampIntensity:9,lampRange:12,hemi:["#6a60a0","#140c18",.07],footstep:"soft",lockerProp:"wardrobe",decor:["toyBlocks","rockingHorse","mobile","plushPile","mobile","wardrobe","toyBlocks"],decorDensity:.12,clutter:["toyBlocks","rockingHorse","plushPile"],posters:[["lulla","Sleep tight with Lulla"],["lulla","Shhh! Lulla is listening"],["sunny","Sweet dreams, friend!"]],graffiti:["SHHHHH",`SHE CAN HEAR
YOU BREATHE`,`MOON STAR
CLOUD SUN`,`I WANT
MY MOM`],graffitiColor:"#5a2a8a",music:{root:46,bright:300,noise:900,noiseVol:.15,vol:.18},ambientKind:"lulla"},itemNames:{drawing:"Theo's Drawing",nurserykey:"Nursery Key"},legend:{G:{type:"door",id:"dreamdoor",lock:"__dream",lockText:"DREAM DOOR",lockedHint:"Four little keyholes, shaped like a moon, a star, a cloud and a sun.",onLocked:n=>n.flag("sawDream")},Q:{type:"door",id:"stairsdoor",lock:"nurserykey",lockText:"NIGHT STAIRS",lockedHint:"NIGHT STAIRS \u2014 locked. Staff key only."},C:{type:"prop",prop:"crib",wall:!1,yaw:0},R:{type:"prop",prop:"desk",wall:!1,yaw:Math.PI,opts:{clutter:!1}},S:{type:"prop",prop:"mascotStatue",opts:{kind:"lulla"},wall:!1,yaw:0},1:da("moon"),2:da("star"),3:da("cloud"),4:da("sun"),A:{type:"enemy",kind:"lulla",id:"lulla",patrol:"abgefdc",pause:3},Z:{type:"enemy",kind:"lulla",id:"lulla2",active:!1,cfg:{chase:4.4}},E:{type:"exit",fn:n=>{n.say("Down the Night Stairs. Behind you, the lullaby keeps playing to empty beds.",""),n.later(2.2,()=>n.completeChapter())}},"?":{type:"trigger",fn:n=>{n.flag("sawDream"),n.say("A door with no handle. Four little keyholes... a moon, a star, a cloud, a sun.",Ce)}},"!":{type:"trigger",fn:n=>{n.flag("inPlayroom"),n.say("The playroom. This is where they all slept that night.",Ce)}},W:{type:"decal",decal:"graffiti",a:`MOON STAR
CLOUD SUN`,b:"#4a2a7a",y:1.6},Y:{type:"item",item:"drawing",name:"Theo's Drawing",prop:"drawing",table:!0,onPickup:n=>{n.ui.openNote("Theo's Drawing",`Crayon on construction paper. Two stick figures holding hands with a big yellow bear.

<b>"ME + RILEY + SUNNY. BEST FRENDS FOREVR."</b>

On the back, in different, careful handwriting that is not Theo's:

<i>"He talks about you every night. He says you said you'd come back for him. You said that, Riley. You promised."</i>`,"note"),n.addJournal({kind:"note",title:"Theo's Drawing",text:`ME + RILEY + SUNNY. BEST FRENDS FOREVR.

On the back: "He talks about you every night. He says you said you'd come back for him. You promised."`})}},K:{type:"item",item:"nurserykey",name:"Nursery Key",prop:"key",propOpts:{color:"#c9a0ff"},onPickup:n=>{n.say("The stairs key. And\u2026 something else woke up.",Ce),n.later(1.5,()=>{let e=n.getEnemy("lulla2");e.activate("search"),e.searchTimer=9999,n.audio.musicBox(e.eyePos,.15,.6,5)})}},N:{type:"note",title:"Lulla's Lullaby (Night Nurse Station)",table:!0,onRead:n=>n.flag("readLullaby"),text:`<i>Framed and hung over the nurses' desk. A child has drawn a moon, a star, a cloud and a sun around the edges.</i>

<b>LULLA'S LULLABY</b>

Hush now, hush, the MOON will rise,
Then the STARS will fill the skies.
CLOUDS will tuck the stars in tight,
The SUN will wake you \u2014 not tonight.

Wind the boxes, one by one,
Moon and star and cloud and sun.
Sing it wrong and Lulla wakes,
Sing it right \u2014 the Dream Door breaks.`},O:{type:"note",title:"Night Nurse Log",table:!0,text:`NIGHT NURSE LOG \u2014 Aug 9, 1997

Lulla units are BLIND. Do not panic if one turns to face you \u2014 she isn't looking. She's LISTENING.

She hears footsteps from across the dorm. If she's close: crouch (or stand perfectly still) and let her pass. She can still feel you if you bump into her.

The music boxes in the four bedrooms open the Dream Door to the playroom. Winding them is LOUD. Check the hall first.

If you play them in the wrong order she comes running.`},J:{type:"note",title:"Sleepover Sign-in Sheet",table:!0,text:`MERRYMOON GRAND SLEEPOVER \u2014 SIGN IN!

1. Ava R. (age 8) \u2606
2. Marcus T. (age 9) \u2606
3. Priya S. (age 7) \u2606
4. Theo \u2014 (age 7) \u2606 "my big sibling Riley is too big for sleepovers"
5. Lily M. (age 8) \u2606
6. Jonah B. (age 6) \u2606

Pickup time: 9:00am!

(Every name has been circled in yellow crayon. Next to each one: a tiny drawing of a mascot.)`},T:{type:"tape",title:"Sleepover Recording \u2014 Theo",voice:{pitch:1.6,rate:1},text:`[Rustling. Children whispering. A small boy close to the microphone.]

THEO: Is it recording? Okay. This is Theo. I'm at the sleepover and Riley isn't, 'cause Riley said sleepovers are for babies.

THEO: Sunny says I can stay up as late as I want. He says the Heart wants to hear me dream.

THEO: Riley, when you hear this, you have to come to the next one. Promise. Sunny says he'll keep me safe till you get here.

[A deep, warm voice, very close:] SUNNY: Lights out, Theo.

[The tape ends.]`},U:{type:"tape",title:"Night Nurse \u2014 Last Entry",voice:{pitch:1.1,rate:.95},text:`NURSE: Nurse Abernathy. It's 11:35. The lights are out in the whole wing, the doors won't open, and the children are laughing.

NURSE: All six of them, in their sleep. The same laugh. At the same time.

NURSE: Lulla is standing over Jonah's bed, singing. She doesn't have a voice box. Lulla units don't have voice boxes.

[Distant music box.]

NURSE: The Heart Engine readout says "CAPTURE: 6 OF 6". Oh God. Oh God, it's taking them\u2014`}},map:gx,objectives:[{text:"Explore the Dream Wing. Find a way forward.",done:n=>n.flags.sawDream||n.flags.readLullaby},{text:`Find out how to open the Dream Door<br><span class="small">The night nurses' station is in the middle of the dormitory.</span>`,done:n=>n.flags.readLullaby},{text:n=>Ct("Wind the four music boxes in the lullaby's order",n.flags.boxStep||0,4)+'<br><span class="small">Moon \xB7 Star \xB7 Cloud \xB7 Sun \u2014 one in each corner bedroom. Winding is loud.</span>',done:n=>n.flags.dreamOpen},{text:"Go through the Dream Door into the playroom",done:n=>n.flags.inPlayroom},{text:n=>`Search the playroom <b>(${(n.has("drawing")?1:0)+(n.has("nurserykey")?1:0)}/2)</b>`,done:n=>n.has("drawing")&&n.has("nurserykey")},{text:'Escape down the Night Stairs (south corridor)<br><span class="small">More than one of them is listening now.</span>',done:()=>!1}],intro(n){n.say("The lift opened onto the Dream Wing. Where the sleepover was.",Ce),n.later(5,()=>{n.audio.musicBox(n.level.center(21,18,1.5),.08,.7,3),n.say("(A music box plays somewhere ahead. Something hums along.)")}),n.later(11,()=>n.say("Whatever's humming\u2026 I'd better be quiet. Crouch-walking is silent.",Ce))}};var vx=["##########################################","#H....1.....##..............##.....2.....#","#...........##......E.......##...........#","#..Y.....Y..##.Y..........Y.##...Y....Y..#","#...........##......L.......##...........#","#.....L.....##..............##.....L.....#","#........B..##....S....S....##...........#","#...........##..............##...........#","#...........##..............##.B........H#","######D#############K##############D######","#.....L............5...L...........L.....#","#...................?....................#","####Q####Y......................H####D####","#.......#.V........B........Y....#......H#","#.......#..C....C.......C.....C..#.......#","#.....Y.#....#......#......#.....#..Y....#","#.......#...L.........Y.....L..Y.#.......#","#.......#.....Y..................#.......#","#3..L...#..C....C...L...C.....C..#...L..4#","#.......#.................Y......#.......#","#.Y.....#.Y.......Y..............#.......#","#.......#....#......#......#.....#.....Y.#","#....B..#..C....C.......C.....C..#.....B.#","#H......#...L......Y........L..W.#.......#","#########H......................Y#########","############D#######D#########D###########","#B..............#.......H#...............#","#.....N.........#........#.............U.#","#.Y..R..L.......#...L....#.......L....Y..#","#............X..#...P....#..O............#","#..T...........H#........#H.........B....#","##########################################"],$c={spring:4,summer:7,autumn:2};function fa(n,e,t,i){return{type:"decal",decal:"label",a:`${n.toUpperCase()}
${e}`,b:{bg:t,fg:"#fff8f0",w:512,h:512,font:"bold 150px Impact",ww:1.7,hh:1.7,border:"#2a0a14",emissive:.25},y:1.7,read:!0,title:`${n[0].toUpperCase()+n.slice(1)} Diorama`,consume:!1,text:i,onRead:s=>{s.flags["num_"+n]=!0,s.flags.dollsAwake||(s.flags.dollsAwake=!0,s.later(2.5,()=>{for(let r of["dot","dash"])s.getEnemy(r).activate("idle");s.audio.porcelain(s.player.pos.clone().setX(s.player.pos.x+3),.5),s.say("(Behind you: the tiny click of porcelain on tile.)",""),s.later(3,()=>s.say("Those two dolls in the gallery\u2026 they weren't facing this way before. Don't take your eyes off them.",Ce))}))}}}var bd={id:4,title:"Dot & Dash",subtitle:"The Toy Showroom & Seasonal Revue",spawnYaw:0,theme:{wall:{base:"#d39aa8",alt:"#c28392",motif:"hearts",wains:"#4a1424",trim:"#2a0812",seed:41},floor:{kind:"checker",opts:{a:"#e8d8d8",b:"#3a1a24",seed:4},rough:.35},floorScale:1,ceiling:{kind:"stone",opts:{a:"#2a1a20"}},wallHeight:3.8,fog:{color:"#0b0507",density:.05},lampColor:"#ffb0c8",lampIntensity:12,lampRange:14,hemi:["#a06080","#1a0810",.07],footstep:"hard",decor:["displayCase","shelf","plushPile","dollStand","displayCase"],decorDensity:.08,clutter:["boxes","crate"],posters:[["dot","Dot & Dash Dance!"],["dot","The Seasonal Revue"],["dot","Don't blink!"],["sunny","Smile with Sunny!"]],graffiti:["DON'T BLINK",`THEY MOVE WHEN
YOU DON'T LOOK`,"DANCE WITH US",`WALK
BACKWARDS`],graffitiColor:"#7a0a2a",music:{root:52,bright:340,noise:1400,noiseVol:.12,vol:.18}},itemNames:{displaykey:"Display Key"},legend:{K:{type:"door",id:"stagedoor",lock:"__code",lockText:"STAGE DOOR",lockedHint:"Locked. A keypad on the wall wants a 3-digit code."},Q:{type:"door",id:"autumndoor",lock:"displaykey",lockText:"AUTUMN",lockedHint:"AUTUMN DIORAMA \u2014 closed for repairs. Locked with a display key."},C:{type:"prop",prop:"displayCase",wall:!1,yaw:0},Y:{type:"prop",prop:"dollStand",wall:!1},S:{type:"prop",prop:"mascotStatue",opts:{kind:"dot"},wall:!1,yaw:0},R:{type:"prop",prop:"desk",wall:!1,yaw:0},V:{type:"enemy",kind:"dot",id:"dot",active:!1,visibleDormant:!0,cfg:{chase:3.1},yaw:Math.PI/2},W:{type:"enemy",kind:"dash",id:"dash",active:!1,visibleDormant:!0,cfg:{chase:3.3},yaw:-Math.PI/2},1:fa("spring",$c.spring,"#3a8a4a",`SPRING REVUE \u2014 "Blossom Waltz"

A painted meadow. Porcelain dancers frozen mid-twirl under paper cherry blossoms.

The lead dancer's number is painted huge on the backdrop: <b>4</b>.`),2:fa("summer",$c.summer,"#c89a1a",`SUMMER REVUE \u2014 "Sunshine Jig"

A cardboard beach with a grinning paper sun. One dancer's head has been turned all the way around.

Dancer number on the backdrop: <b>7</b>.`),3:fa("autumn",$c.autumn,"#b8501a",`AUTUMN REVUE \u2014 "Falling Leaves"

Real dead leaves, ankle deep. Every dancer is lying down, "sleeping".

Dancer number on the backdrop: <b>2</b>.`),4:fa("winter",9,"#2a5ab8",`WINTER REVUE \u2014 CANCELLED

A tape X across the whole stage. Someone has scratched the dancers' faces off.

The backdrop says <b>9</b>, but a "CANCELLED" sticker covers the show order.`),5:{type:"keypad",code:"472",door:"stagedoor",hint:"STAGE DOOR \xB7 3 DIGITS",onSuccess:n=>{n.flags.stageOpen=!0,n.say("Four, seven, two. Spring, summer, autumn.",Ce)}},X:{type:"item",item:"displaykey",name:"Display Key",prop:"key",propOpts:{color:"#ff9ec2"},table:!0},E:{type:"exit",fn:n=>{n.say("You slip through the stage curtain. The applause track starts playing to an empty theatre.","");for(let e of n.enemies)e.deactivate();n.later(2.2,()=>n.completeChapter())}},"?":{type:"trigger",fn:n=>{n.flag("sawStage"),n.say("The stage door. Keypad lock. The curator would know the code.",Ce)}},N:{type:"note",title:"Curator's Memo",table:!0,onRead:n=>n.flag("readCurator"),text:`SHOWROOM \u2014 STAFF ONLY

After the Winter Revue incident the STAGE DOOR code has been changed.

New code = the lead dancers' numbers from our Seasonal Revue, in SHOW ORDER:
<b>SPRING, then SUMMER, then AUTUMN.</b>

The numbers are painted on each diorama's backdrop. Do NOT use Winter's number \u2014 Winter is cancelled.

Autumn diorama is locked (vandalism). DISPLAY KEY is in my office.

\u2014 M. Okafor, Curator`},O:{type:"note",title:"Care Instructions: Dot & Dash",table:!0,text:`DOT & DASH \u2014 PORCELAIN DANCER PAIR

\xB7 Dot & Dash are SHY. They will never move while someone is looking at them.
\xB7 Customers report the dolls "changing poses" between glances. This is a feature.
\xB7 If you need to turn your back on them, walk backwards.
\xB7 Do not stand in the dark with them. Do not let them get behind you.
\xB7 Do not hide and peek. They know.

There are 24 decorative dancer dolls on the showroom floor. There should be 22.`},T:{type:"tape",title:"Curator Okafor \u2014 The Winter Revue",voice:{pitch:.95,rate:.95},text:`OKAFOR: The Winter Revue was Dr. Marlowe's idea. A live show. Dot and Dash would dance for the children with the Heart Engine running.

OKAFOR: They danced beautifully. For three hours. The music stopped after the first song but they kept dancing.

OKAFOR: Little Priya asked them to stop. They stopped. Then she looked away, just for a second, to find her mother.

[long pause]

OKAFOR: Her mother says Priya was right there. Holding her hand. And then the dolls were holding it instead.`},U:{type:"tape",title:"Gus Petrakis \u2014 Maintenance Log 2",voice:{pitch:.75,rate:.95},text:`GUS: Log, June '97. Dot and Dash don't show up on the security tapes moving. Not once. But every morning they're somewhere new.

GUS: I pointed a camera at Dot all night. She didn't move. I pointed it at Dash all night \u2014 she didn't move either. Dot did.

GUS: They know which one you're watching.

GUS: Marlowe says the Heart taught them "manners". Says they learned it from a little girl who played statues. Freeze when someone looks.

GUS: Which little girl, Evelyn? Which one?`}},map:vx,objectives:[{text:"Find a way through the showroom",done:n=>n.flags.sawStage||n.flags.readCurator},{text:`Find the curator's office and the stage door code<br><span class="small">Offices are south of the gallery.</span>`,done:n=>n.flags.readCurator},{text:n=>Ct("Find the dancers' numbers in the Spring, Summer and Autumn dioramas",["spring","summer","autumn"].filter(e=>n.flags["num_"+e]).length,3)+(n.has("displaykey")||n.door("autumndoor").unlocked?"":'<br><span class="small">Autumn is locked \u2014 the curator kept a display key.</span>'),done:n=>n.flags.num_spring&&n.flags.num_summer&&n.flags.num_autumn},{text:'Enter the code at the stage door (north corridor)<br><span class="small">Spring, Summer, Autumn \u2014 in that order.</span>',done:n=>n.flags.stageOpen},{text:"Get onto the stage",done:()=>!1}],intro(n){n.say("The Showroom. Every shelf full of dolls, every doll smiling at the door.",Ce),n.later(6,()=>n.say("Something about the way they're all posed\u2026 like they stopped the moment I walked in.",Ce))}};var _x=["############################################","#H...W....#.H#####....J...#####H.#....X...H#","#.......B.#..#####.F.L..N.#####..#.........#","#.........#.@#####........#####..#.........#","#....L....D..########K#########..D....L....#","#.........#..#......5.........#..#.........#","#.R.......#..#.......L........#..#..B....U.#","#.........#..#................#..#.........#","###########L.########Q#########.L###########","#.........#..#.....G..?......H#..#.........#","#.........#..#.aL..........Lb.#..#.........#","#.........#..#................#..#.........#","#.........#..D.SSSS......SSSS.D..#..x...x..#","#..C......#..#.......L........#..#.........#","#.........#..#.........A......#..#.........#","#.........#..#.SSSS......SSSS.#..#.........#","#O...L....De.#................#.fD....L....#","#.........#..#........h.......#..#.........#","#..C......#..#.SSSS......SSSS.#..#.........#","#.........#..#.......L........#..#.........#","#......C..#..#................#..#..x...x.B#","#.........#..D.SSSS......SSSS.D..#.........#","#.........#..#................#..#.........#","#.........#..#.dL..........Lc.#..#.........#","#B.......H#L.#H.....B.........#.L#H........#","###########..########D#########..###########","#....Y....#..#................#..#.........#","#.........#..#................D..#.......B.#","#.........#..#.......L........#..#..I......#","#....L....D..#...........##Z###..D....L....#","#.B.......#..D.......g...#....#..#......T..#","#.......V.#..#....P......#..E.#..#.........#","#H........#..#H..........#...H#..#........H#","############################################"],Jc=n=>({type:"prop",prop:"chalkboard",wall:!0,opts:{text:n}}),Kc=(n,e)=>({type:"item",item:"book",name:n,prop:"book",propOpts:{color:e},table:!0,onPickup:t=>t.say(`"${n.split(": ")[1]}". This goes back on the Restricted shelf.`,Ce)}),Sd={id:5,title:"Hootsworth's Academy",subtitle:"The Merrymoon Learning Center",spawnYaw:0,theme:{wall:{base:"#3f6b4f",alt:"#36604a",motif:"diamond",wains:"#4a2e18",trim:"#24160a",seed:51},floor:{kind:"wood",opts:{a:"#5a3a22",seed:12},rough:.6},ceiling:{kind:"stone",opts:{a:"#2a2a24"}},wallHeight:3.8,fog:{color:"#060805",density:.05},lampColor:"#ffe0a0",lampIntensity:11,lampRange:13,hemi:["#70806a","#140f08",.07],footstep:"hard",decor:["schoolDesk","chair","bookshelf","schoolDesk","filing","schoolDesk"],decorDensity:.13,clutter:["schoolDesk","chair"],posters:[["hoots","Learn with Hootsworth"],["hoots","Quiet in the library!"],["hoots","Eyes on your work!"],["sunny","Reading is fun!"]],graffiti:[`STAY IN
YOUR SEAT`,`HE SEES
IN THE DARK`,"NO TALKING","A+ FOREVER"],music:{root:44,bright:320,noise:700,vol:.18}},itemNames:{book:"Library Book",boilerkey:"Boiler Room Key"},legend:{Z:{type:"door",id:"boilerdoor",lock:"boilerkey",lockText:"BOILER ROOM",lockedHint:"BOILER ROOM \u2014 STAFF ONLY. Locked.",onLocked:n=>n.flag("sawBoiler")},Q:{type:"door",id:"restricted",lock:"__books",lockText:"RESTRICTED",lockedHint:"RESTRICTED SECTION. The door is linked to the empty shelf beside it."},K:{type:"door",id:"vaultdoor",lock:"__code",lockText:"HEADMASTER",lockedHint:"HEADMASTER'S VAULT. A keypad wants 4 digits."},S:{type:"prop",prop:"bookshelf",wall:!1,yaw:0},C:{type:"prop",prop:"mascotStatue",opts:{kind:"hoots"},wall:!1,yaw:Math.PI/2},G:{...qs({item:"book",total:3,flag:"booksIn",verb:"Return book to the Restricted shelf",prop:"bookSlot",doneText:"The shelf is complete",needText:n=>`Restricted shelf: ${n.flags.booksIn||0}/3 books. Three gaps \u2014 red, blue, green.`,onEach:(n,e,t)=>{if(n.emitNoise(e.obj.position,14,"book"),n.audio.thud(e.obj.position,.4),t===1&&n.say("Too loud. The whole library heard that.",Ce),t===2){let i=n.getEnemy("hoots2");i.activate("patrol"),n.audio.hoot(i.eyePos,.6),n.say("(A second hoot answers from the west corridor.)","")}},onFull:n=>{n.unlockDoor("restricted",!0),n.audio.metalClank(n.door("restricted").center,.5),n.say("The Restricted door clicks open behind the shelf.","")}}),wall:!0},5:{type:"keypad",code:"1984",door:"vaultdoor",hint:"HEADMASTER'S VAULT \xB7 A YEAR",onSuccess:n=>{n.flags.vaultOpen=!0,n.say("1984. The year it all started.",Ce)}},W:Jc(`COUNTING WITH CHOMPSY!
6 friends came to sleep over.
6 friends stayed forever.
6 \u2212 0 = 6 \u263A`),X:Jc(`BEDTIME STORIES \u2014 HOMEWORK
What year did Merrymoon open?
(Hint: Hall of Fame plaque!)
Headmaster uses it for EVERYTHING`),Y:Jc(`SCIENCE: HOW THE HEART WORKS
1. It LISTENS  2. It LEARNS
3. It KEEPS
Never, ever let go \u2665`),R:Kc("Red book: Counting with Chompsy","#b81a1a"),U:Kc("Blue book: Lulla's Bedtime Book","#1a4ab8"),V:Kc("Green book: Sunny's Big Day","#1a8a3a"),O:{type:"decal",decal:"label",a:`MERRYMOON TOYWORKS
EST. 1984`,b:{bg:"#3a2a10",fg:"#e8c070",w:1024,h:384,font:"bold 80px Georgia",ww:2,hh:.75,border:"#c8a040"},y:2,read:!0,title:"Hall of Fame Plaque",text:`A brass plaque under a row of framed photos of smiling staff.

<b>MERRYMOON TOYWORKS
FOUNDED 1984</b>

"Where every dream comes true."
\u2014 Dr. Evelyn Marlowe, Founder & Chief Toymaker

The photos get stranger toward the end of the row. In the last one, from 1997, every staff member is wearing a mascot head.`},F:{type:"item",item:"boilerkey",name:"Boiler Room Key",prop:"key",propOpts:{color:"#d08030"},table:!0},N:{type:"note",title:"PROJECT HEARTSTUFF \u2014 Final Report",prop:"file",table:!0,onRead:n=>n.flag("readFile"),text:`PROJECT HEARTSTUFF \u2014 CONFIDENTIAL \u2014 Dr. E. Marlowe

Sleepover outcome: SUCCESS.

At 23:31 the Heart Engine completed capture of all six dream signatures. The guests did not wake, and will not need to. Each child now lives inside a friend:

  SUNNY ............ T. (age 7)
  LULLA ............ J.B. (age 6)
  DOT & DASH ...... P.S. (7) / L.M. (8)
  CHOMPSY .......... M.T. (9)
  HOOTSWORTH ...... A.R. (8)

The friends no longer pretend to love. They remember. They keep.

The Engine must never be shut down. The cores would release the children, and the friends would be empty again. The manual shutdown is located in the Heart House, beneath Merrymoon Meadow. Access via the boiler levels.

Nobody is to go there. Nobody will.`},J:{type:"tape",title:"Dr. Marlowe \u2014 To Gus",voice:{pitch:1.05,rate:.9},text:`MARLOWE: You keep asking where they are, Gus.

MARLOWE: They are HERE. They are happier than they have ever been. No scraped knees. No growing up. No parents who forget to pick them up on time.

MARLOWE: Theo laughs every night. Do you know how rare that is? A laugh that never ends?

MARLOWE: If you go down to the Heart House, Gus, the friends will stop you. Not because I tell them to. Because they love being alive.`},T:{type:"tape",title:"Lesson Tape \u2014 Professor Hootsworth",voice:{pitch:.7,rate:.85},text:`HOOTSWORTH: Good evening, class! Today's lesson: PAYING ATTENTION.

HOOTSWORTH: An owl can turn its head almost all the way around. That means I see the whole classroom. Every desk. Every whisper.

HOOTSWORTH: But I can only look one way at a time, can't I? Hoo hoo.

[A child's voice, small, inside the speaker:] Please let me go home.

HOOTSWORTH: No talking in class, Ava.`},I:{type:"note",title:"Teacher's Warning",table:!0,text:`To the night staff,

The Headmaster's eyes are lamps \u2014 if his LIGHT touches you, he sees you. Outside the beam he is nearly blind.

He turns his head in sharp steps. Watch the rhythm, wait for the beam to pass, then move.

He hears well. Walk, don't run. If he hoots twice, he is coming.

The library books he loves most are kept out of reach in the Restricted Section. Put them back and the door opens \u2014 but he will hear it.

\u2014 Ms. Delgado (I am not coming back.)`},A:{type:"enemy",kind:"hoots",id:"hoots",patrol:"abfcgdeh",pause:2.5},"@":{type:"enemy",kind:"hoots",id:"hoots2",active:!1,patrol:"egfa",pause:2},E:{type:"exit",when:n=>n.door("boilerdoor").unlocked,fn:n=>{n.say("The stairs go down, and down. It gets hot. The air tastes like rust.","");for(let e of n.enemies)e.deactivate();n.later(2.2,()=>n.completeChapter())}},"?":{type:"trigger",fn:n=>{n.flag("sawRestricted"),n.say("RESTRICTED SECTION. The door is wired to this shelf \u2014 three empty gaps. Red, blue, green.",Ce)}}},map:_x,objectives:[{text:'Find a way to the Boiler Room<br><span class="small">The library is through the door to the north.</span>',done:n=>n.flags.sawRestricted||(n.flags.booksIn||0)>0},{text:n=>Ct("Return the missing books to the Restricted shelf",n.flags.booksIn||0,3)+(n.count("book")?` \xB7 carrying ${n.count("book")}`:"")+'<br><span class="small">Check the classrooms. The Headmaster hears every thump.</span>',done:n=>(n.flags.booksIn||0)>=3},{text:`Open the Headmaster's vault (beyond the Restricted Section)<br><span class="small">The keypad wants a year. The classrooms might help.</span>`,done:n=>n.flags.vaultOpen},{text:n=>`Search the vault <b>(${(n.has("boilerkey")?1:0)+(n.flags.readFile?1:0)}/2)</b>`,done:n=>n.has("boilerkey")&&n.flags.readFile},{text:"Go down to the Boiler Room (door by the entrance)",done:()=>!1}],intro(n){n.say("The Learning Center. Little desks. Little chairs. A library that smells like wet paper.",Ce),n.later(5,()=>{n.audio.hoot(n.level.center(22,17,2),.5),n.say("(Hoo. Hoo.)","")}),n.later(8,()=>n.say("That light sweeping the library\u2026 it's coming from its eyes. Stay out of the beam.",Ce))}};var Mx=["############################################","#.....B##......H##........##......H##.....B#","#...LN.##...V...##.x..F...##...V.x.##......#","#..P...##...L...##...L....##...L...##...LT.#","#......##.x...x.##......x.##.x.....##......#","#H.....##.......##.......H##.......##......#","###D########D########D#########D#######D####","#.......L............e...........L.........#","#.........Y.........L.....................H#","###D########D##################D#######D####","#H.....#H.................Y........B#......#","#.g.L..#..a...#.......A......#...b..#....L.#","#...Z..#.....L.......L........L.....#..##..#","#####..#...#....................#...#....x.#","#......#.........%%%%%%%%%%.........#.Y....#","#.Y..h.#.Y.......%%%%%%%%%%.........#..##..#","#......D.........%%%%%%%%%%.........D.....V#","#..#####.........%%%%%%%%%%.........#......#","#......#.........%%%%%%%%%%.......Y.#.x##..#","#.i.L..#.........%%%%%%%%%%.........#......#","#B.....#...#....................#...#......#","#####..#.....L.......L........L.....#..##L.#","#.....H#..d...#..............#...c..#.....B#","#.F..j.#........Y..................H#H.....#","#####D######D##################D########D###","#....................L.....................#","#H......L............f..Y......?..L.......H#","############D########D#########Q############","#########.......##H......B##........#......#","#########.....x.##.O......##...L....#......#","#########.x.L...##...L....##........S...E..#","#########...V...##......U.##..G..C..#......#","#########H.....B##........##........#......#","############################################"];function wd(n,e){n.later(e,()=>{let t=n.getEnemy("chompsy"),i=n.getEnemy("lulla");t.cfg.chase=n.settings.difficulty==="easy"?4.2:4.7;for(let s of[t,i])s.active||s.activate("search"),s.lastSeen=n.player.pos.clone(),s.startChase()})}function bx(n,e){n.flags.genOn=!0,n.audio.metalClank(e.obj.position,.8),n.audio.loopTone(e.obj.position,48,.12,"sawtooth",300),n.audio.loopNoise(e.obj.position,200,.2,"lowpass"),n.shake=.6,n.emitNoise(e.obj.position,60,"generator"),ua(n,t=>t.group==="elev",.15),n.unlockDoor("elevshutter",!0),n.say("It caught! The freight elevator has power!",Ce),n.later(2.5,()=>n.say("\u2026and everything down here heard it.",Ce)),wd(n,1.5)}var Sx={type:"use",prop:"valve",wall:!1,hold:3,repeat:!0,prompt:"Close the pressure valve",canUse:(n,e)=>e.closed?"Valve closed":!0,holdSound:(n,e)=>{n.audio.creak(e.obj.position,.12),e.obj.userData.wheel.rotation.z+=.5},onUse:(n,e)=>{e.closed=!0,n.flags.valves=(n.flags.valves||0)+1,n.audio.steam(e.obj.position,2.5,.35),n.audio.metalClank(e.obj.position,.35),n.emitNoise(e.obj.position,13,"valve"),n.flags.valves>=4?n.later(1.5,()=>{n.audio.steam(null,3,.3),n.unlockDoor("genroom"),n.say("A long hiss from the boiler, then silence. Pressure's down \u2014 the generator room should unseal.",Ce)}):n.say(`Valve closed. ${4-n.flags.valves} to go.`,Ce)}},Td={id:6,title:"The Boiler Depths",subtitle:"Sub-Level B2 \u2014 Heating, Pumps & Freight",spawnYaw:Math.PI,theme:{wall:{base:"#4a4440",alt:"#2e2a27",motif:"pipes",wains:"#2a2420",trim:"#151210",seed:61},wall2:{base:"#6a2a1a",alt:"#4a1a10",motif:"bricks",wains:"#3a1208",trim:"#1a0804",seed:62},floor:{kind:"metal",opts:{a:"#3a3d42",seed:14},rough:.5,metal:.4},ceiling:{kind:"metal",opts:{a:"#1e1e22"}},wallHeight:4.5,fog:{color:"#0a0504",density:.055},lampColor:"#ff6a3a",lampIntensity:12,lampRange:13,hemi:["#804030","#100604",.06],footstep:"metal",decor:["barrel","pipes","crate","barrel","machine","boxes"],decorDensity:.1,clutter:["barrel","crate","boxes"],posters:[["warning","Hearing protection required"],["warning","Do not open: high pressure"],["chompsy","Tidy up!"]],graffiti:["TURN BACK",`GUS WENT
DOWN HERE`,`IT'S WARM
IN THE HEART`,`HE OPENS
DOORS NOW`],music:{root:36,bright:240,noise:180,noiseVol:.35,vol:.22},ambientKind:"factory"},itemNames:{fuel:"Fuel Can"},legend:{Q:{type:"door",id:"genroom",lock:"__pressure",lockText:"HIGH PRESSURE",lockedHint:"GENERATOR ROOM \u2014 sealed while boiler pressure is high.",onLocked:n=>n.flag("sawGen")},S:{type:"door",style:"shutter",id:"elevshutter",lock:"__gen",lockText:"NO POWER",lockedHint:"Freight elevator: no power. The generator is right here."},V:Sx,F:{type:"item",item:"fuel",name:"Fuel Can",prop:"canister"},G:{type:"use",prop:"generator",wall:!1,yaw:0,repeat:!0,id:"generator",prompt:n=>(n.flags.fuelIn||0)<2?`Pour fuel into the generator (${n.flags.fuelIn||0}/2)`:`Pull the starter cord (${n.flags.pulls||0}/3)`,canUse:n=>n.flags.genOn?"The generator is roaring":(n.flags.fuelIn||0)<2?n.has("fuel")?!0:`Generator: fuel ${n.flags.fuelIn||0}/2`:!0,holdSound:(n,e)=>n.audio.burst(e.obj.position,800,.2,.05),onUse:(n,e)=>{if((n.flags.fuelIn||0)<2){n.take("fuel"),n.flags.fuelIn=(n.flags.fuelIn||0)+1,n.audio.burst(e.obj.position,500,1.2,.15,"lowpass"),n.flags.fuelIn===2&&n.say("Tank's full. Now the cord. This is going to be loud.",Ce);return}n.flags.pulls=(n.flags.pulls||0)+1,n.audio.tone(70,.5,.4,"sawtooth",e.obj.position,40),n.audio.burst(e.obj.position,300,.6,.4,"lowpass"),n.emitNoise(e.obj.position,20,"cord"),n.shake=.3,n.flags.pulls>=3?bx(n,e):n.say(n.flags.pulls===1?"It coughs\u2026 come on\u2026":"Almost \u2014 one more!",Ce)},get hold(){return 1}},C:{type:"prop",prop:"machine",wall:!1,yaw:Math.PI,opts:{color:"#5a3a2a"}},Y:md(8),E:{type:"exit",when:n=>n.flags.genOn,lamp:{group:"elev",off:!0,color:"#ffd9a0"},fn:n=>{n.say("The freight elevator grinds upward. Through the grate: stars. Real night air.","");for(let e of n.enemies)e.deactivate();n.later(2.5,()=>n.completeChapter())}},A:{type:"enemy",kind:"chompsy",id:"chompsy",patrol:"aebcfd",pause:1.2},Z:{type:"enemy",kind:"lulla",id:"lulla",patrol:"ghij",pause:2.5},"?":{type:"trigger",fn:n=>{n.flag("sawGen"),n.say('GENERATOR ROOM. Sealed \u2014 "high pressure". The freight elevator must be on the other side.',Ce)}},N:{type:"note",title:"Boiler Room Procedures",table:!0,onRead:n=>n.flag("readProc"),text:`B2 \u2014 FREIGHT ELEVATOR STARTUP (Power failure)

1. BLEED THE BOILER. Close all FOUR pressure valves:
   \xB7 two in the NORTH valve rooms
   \xB7 one in the EAST vents
   \xB7 one in the SOUTH-WEST pump room
   The generator room auto-seals while pressure is high.

2. FUEL. The generator takes TWO cans. One is in North Storage. Ernie left the other one somewhere in the west pump maze. (Thanks, Ernie.)

3. Pull the starter cord until it catches.

\u26A0 The steam vents and the generator are LOUD. Whatever is down here will come and look.`},O:{type:"note",title:"Scrawled on a Crate",table:!0,text:`if you are reading this you came down the stairs like me

the crocodile thing rolls the big loop around the boiler. you can hear its wheels. wait for the squeak to pass.

the sheep thing is in the pumps on the west side. she cant see. she hears EVERYTHING. crouch.

the heart house is up top in the meadow. gus said thats where the off switch is

gus didnt come back

\u2014 E.`},T:{type:"tape",title:"Gus Petrakis \u2014 Maintenance Log 3",voice:{pitch:.75,rate:.95},text:`GUS: Last log. August 12th, '97. Three days since the sleepover. The police came and went. Marlowe showed them the empty dorm and cried real tears.

GUS: I'm going to the Heart House. There's a manual shutdown in the core. Pull the heart cables, then the console. That's what the schematic says.

GUS: Sunny follows me now. He's learned how to open doors. He stands outside the boiler room and hums.

GUS: If somebody finds this \u2014 the kids aren't dead. They're IN there. Shut it down. Let them go.`},U:{type:"tape",title:"Unlabelled Tape (child's handwriting)",voice:{pitch:1.6,rate:1},text:`[Static. Then a small voice, very close, like it's inside the speaker.]

THEO: Riley? Riley, I can hear you walking. Your shoes sound the same.

THEO: Sunny's listening too. He gets scared when you come closer. He thinks you're gonna take me away and then he'll be empty again.

THEO: It's not so bad in here. It's warm. But I'm tired of being Sunny.

THEO: Come up to the Meadow. Ride the carousel. That's how you get in.`}},map:Mx,objectives:[{text:"Explore the boiler level. Find the freight elevator.",done:n=>n.flags.sawGen||n.flags.readProc},{text:n=>Ct("Close the boiler pressure valves",n.flags.valves||0,4)+'<br><span class="small">Two north \xB7 one east \xB7 one south-west. Valves are loud.</span>',done:n=>(n.flags.valves||0)>=4},{text:n=>Ct("Find fuel for the generator",n.count("fuel")+(n.flags.fuelIn||0),2)+'<br><span class="small">North Storage \xB7 the west pump maze</span>',done:n=>n.count("fuel")+(n.flags.fuelIn||0)>=2},{text:n=>Ct("Refuel the generator (south)",n.flags.fuelIn||0,2),done:n=>(n.flags.fuelIn||0)>=2},{text:n=>Ct("Start the generator \u2014 pull the cord",n.flags.pulls||0,3),done:n=>n.flags.genOn},{text:"Get to the freight elevator!",done:()=>!1}],intro(n){n.say("The boiler levels. It's like breathing through a hot towel.",Ce),n.later(6,()=>{n.audio.squeak(n.level.center(22,11,1),.4),n.audio.growl(n.level.center(22,11,1),.3,80)}),n.later(7,()=>n.say("That squeak again. The crocodile thing followed me down here.",Ce))},onRespawn(n){n.flags.genOn&&wd(n,3)}};var wx=["#################%%%%%%%%%%%%%%#################","#################%H...........%#################","#################%........E...%#################","#################%L..........L%#################","#################%............%#################","#################%%%%%%G%%%%%%%#################","###H..............###.....H#####################","###..F.........Y..###..L...#########....#....H##","###.......L.............e............##.#.###.##","###....................A.............#..#...#.##","###.......Y....O..###......#########.#.####.#.##","###.............B.###..L...#########.#....#.#..#","########..###########H.....#########.####.#.##i#","###H.........#H........?..........##......#....#","###.....L......L................L.#####.###.##.#","###.Y......Y...a...............Wb.##....#....#.#","###...............................##.##.#.##.#.#","###..........#.......................#..#..#.#.#","###.Y........#.......................#.###.#.#.#","###........Y.#.........K.............#..F#.#...#","###....f.....#....................##.###.#.###.#","###.Y........#....................##...#.#...#B#","###...............................####.#.###.#.#","###........Y......................##...#...#.#.#","###B............d...............c.##.#####.#.#.#","###.F...L....#.L................L.##.......#...#","###.........H#.........S.........B#####.####T###","########..###########......#########..........##","###.............H####..L...#########.########.##","###........C..C..####......#########..........##","###B..LC...............j...###########....######","###.......J................###########..########","###.C...........L####......##...............H###","###...J...g.C....####..L.................L...###","###..............####...............L........###","###......C.......####......##....UV..h.......###","###..F...........###....N...#.............F..###","###H.............###...P....#H..............B###","####################........####################","################################################"];function Tx(n){n.flags.carouselOn=!0;let e=n.getEnt("carousel"),t=e.obj.userData.spin;t.userData.speed=.55,t.traverse(s=>{s.userData.bulb&&(s.material.emissiveIntensity=2.5)}),n.audio.metalClank(e.obj.position,.6);let i=()=>{n.chapter.id===7&&(n.audio.musicBox(e.obj.position.clone().setY(3),.35,1.3,1),n.later(6.5,i))};i(),n.emitNoise(e.obj.position,60,"carousel"),n.later(1.5,()=>{n.unlockDoor("heartgate",!0),n.say("Up north, the Heart House gate swings open.","")}),n.later(3,()=>n.say("Riley\u2026 you came back. Don't go in there. Stay. Ride with us. FOREVER.","Sunny",{pitch:.55,rate:.85})),Ed(n,4)}function Ed(n,e){n.later(e,()=>{let t=n.getEnemy("sunny");t.cfg.chase=n.settings.difficulty==="easy"?4.3:4.8,t.def.stalk=!1,t.reset({x:23,z:33}),t.lastSeen=n.player.pos.clone(),t.startChase(),n.audio.growl(t.eyePos,.8,45),n.say("RUN to the Heart House!","")})}var Ad={id:7,title:"Merrymoon Meadow",subtitle:"The Amusement Park \u2014 After Closing",spawnYaw:0,startBattery:.6,theme:{hedge:!0,wall2:{base:"#c9a0b8",alt:"#b08aa0",motif:"bricks",wains:"#6a3a5a",trim:"#3a1a30",seed:71},floor:{kind:"grass",opts:{a:"#1a2c1a",seed:17},rough:1},ceiling:null,wallHeight:3.2,fog:{color:"#0c1020",density:.035},moon:.9,envIntensity:.08,lampColor:"#ffd9a0",lampIntensity:14,lampRange:18,hemi:["#5a74b8","#101a10",.38],footstep:"grass",decor:["bench","tree","boxes"],decorDensity:.03,decalDensity:0,music:{root:55,bright:450,noise:1200,noiseVol:.2,vol:.18},ambientKind:"park"},itemNames:{star:"Star Token"},legend:{G:{type:"door",style:"gate",id:"heartgate",lock:"__carousel",lockText:"RIDE THE CAROUSEL",lockedHint:'THE HEART HOUSE \u2014 "Ride the Grand Carousel to open the gate!"',onLocked:n=>n.flag("sawGate")},K:{type:"prop",prop:"carousel",id:"carousel",wall:!1,init:(n,e)=>{e.obj.userData.spin.userData.speed=0}},S:{...qs({item:"star",total:5,flag:"starsIn",verb:"Insert a Star Token",prop:"tokenSlot",doneText:"The carousel is running",needText:n=>`Carousel token slot: ${n.flags.starsIn||0}/5 stars`,onEach:(n,e)=>{n.audio.chime(e.obj.position,n.flags.starsIn,.3),n.emitNoise(e.obj.position,10,"token")},onFull:n=>Tx(n)}),wall:!1,yaw:Math.PI},F:{type:"item",item:"star",name:"Star Token",prop:"star",table:!1},Y:{type:"prop",prop:"booth",wall:!0},C:{type:"prop",prop:"tree",wall:!1},J:{type:"prop",prop:"bench",wall:!1,yaw:.6},V:{type:"prop",prop:"mascotStatue",opts:{kind:"chompsy"},wall:!1,yaw:Math.PI},A:{type:"enemy",kind:"sunny",id:"sunny",patrol:"efgjhi",stalk:!0,pause:2,cfg:{chase:4.6,sight:20}},W:{type:"enemy",kind:"hoots",id:"hoots",patrol:"abcd",pause:2.5},E:{type:"exit",when:n=>n.flags.carouselOn,fn:n=>{n.say("The Heart House doors close behind you. Inside, something enormous is beating.","");for(let e of n.enemies)e.deactivate();n.later(2.5,()=>n.completeChapter())}},"?":{type:"trigger",fn:n=>n.say("The Grand Carousel. There's a coin slot for star tokens.",Ce)},N:{type:"note",title:"Merrymoon Meadow \u2014 Park Map",table:!0,onRead:n=>n.flag("readMap"),text:`\u2605 WELCOME TO MERRYMOON MEADOW! \u2605

Find all <b>5 STAR TOKENS</b> hidden around the Meadow, then ride the GRAND CAROUSEL to open the magical HEART HOUSE!

Star Token hiding spots:
 \xB7 Kiddie Rides (north-west)
 \xB7 Game Booth Alley (west)
 \xB7 Picnic Grove (south-west)
 \xB7 The Bandstand (south-east)
 \xB7 The Hedge Maze \u2014 right in the middle! (east)

The Heart House is at the top of the Grand Avenue (north).

(Scrawled across the map in red marker:) HE WALKS THE PARK AT NIGHT. KEEP MOVING.`},O:{type:"note",title:"Ticket Booth Log",table:!0,text:`NIGHT LOG \u2014 Aug 1997

The park's been closed four days and Sunny is still doing his rounds. Every night. Same route.

He doesn't chase me. He just shows up. I go to the booths: he's by the booths. I go to the grove: he's in the grove, behind a tree, smiling.

The owl walks circles around the carousel. Stay out of its light.

I'm not coming back tomorrow.`},T:{type:"tape",title:"Sunny's Voice Box (recorded\u2026 recently?)",voice:{pitch:.55,rate:.85},text:`[The tape is new. The label says RILEY in crayon.]

SUNNY: Hello, Riley! It's me! Your best friend!

SUNNY: Theo told me all about you. How you were going to come to the next sleepover. How you promised.

SUNNY: There wasn't a next sleepover, Riley. There was only this one. It never ended.

SUNNY: I kept him safe. I kept him happy. I kept him. You LEFT him.

SUNNY: Don't go into the Heart House. If you go in, I'll be empty again. And I don't want to be empty.

[giggling, many children at once]`},U:{type:"tape",title:"Bandstand PA \u2014 Opening Day 1984",voice:{pitch:1.05,rate:.9},text:`MARLOWE: Welcome, everyone, to Merrymoon Meadow!

[applause]

MARLOWE: When I was a little girl, my toys were my only friends. And every one of them, sooner or later, ended up in a box in the attic. Forgotten.

MARLOWE: Here, no friend is ever forgotten. And no child is ever alone.

MARLOWE: Here, every dream comes true. Every night. Forever!

[applause, and under it, very faintly, a heartbeat]`}},map:wx,objectives:[{text:"Find the way into the Heart House (north)",done:n=>n.flags.sawGate||n.flags.readMap},{text:n=>Ct("Collect the Star Tokens",n.count("star")+(n.flags.starsIn||0),5)+'<br><span class="small">Kiddie Rides \xB7 Booth Alley \xB7 Picnic Grove \xB7 Bandstand \xB7 Hedge Maze</span>',done:n=>n.count("star")+(n.flags.starsIn||0)>=5},{text:n=>Ct("Put the tokens in the Grand Carousel",n.flags.starsIn||0,5),done:n=>n.flags.carouselOn},{text:"RUN to the Heart House!",done:()=>!1}],intro(n){n.say("Fresh air. Stars. Merrymoon Meadow, rotting in the moonlight.",Ce),n.later(6,()=>{let e=n.getEnemy("sunny");n.audio.giggle(e.eyePos,.4,.75)}),n.later(7.5,()=>n.say("\u2026He's out here. Somewhere up the avenue.",Ce))},onRespawn(n){n.flags.carouselOn&&Ed(n,2.5)}};var Ex=["############################################","#....B.#......H##.........H##.............B#","#.C....#.......##..N.......##.x.......x..C.#","#......#...L...##.......R..##....L.........#","#......#..e....##..........##...f...#......#","#...L..........##....L.....##.......#......#","#..x........x..##..........##.......#..L...#","#H...........B.##H........B##H......#.....H#","##########D##########D###########D##########","#########............A............H#########","#########a....L..............L....b#########","#########..######################..#########","#H......#..#....................#..#......H#","#.....x.#..#..L..............L..#..#.....C.#","#...L...#..#...%............%...#..#...L...#","#....g..#..#.........Y..........#..#.......#","#.......#..#....................#..#.......#","#####...D.L#....................#.LD...#####","#.......#..#....................#..#.......#","#.......#..#.........X..........#..#..h....#","#...L...#..#...%............%...#..#...L...#","#.C.....#..#..L..............L..#..#.x.....#","#B.....H#..#....................#..#H.....B#","#########..##########K###########..#########","#########H...........?............c#########","#########.d...L..............L.....#########","##########D##########D###########D##########","#H.............##..........##.......#.....H#","#....x.......x.##..........##.......#......#","#..L...........##....L.....##...L...#...Z..#","#......#..iL...##..........##.......#......#","#......#.......##....P.....##...j.......L..#","#......#.......##..........##..............#","#..T...#....O..##..........##.x........xU..#","#......#.B....H##B........H##H.....B.......#","############################################"],Ax={type:"use",prop:"heartCable",wall:!0,hold:4.5,repeat:!0,prompt:"Rip out the heart cable",canUse:(n,e)=>e.cut?"Cable torn out":!0,holdSound:(n,e)=>{n.audio.squeak(e.obj.position,.15),n.audio.heartbeat(.15)},onUse:(n,e)=>{e.cut=!0,n.flags.cables=(n.flags.cables||0)+1;let t=n.flags.cables,i=e.obj.userData.plug;i.material=i.material.clone(),i.material.emissiveIntensity=0,i.position.z+=.3,n.audio.burst(e.obj.position,300,1.5,.5,"lowpass"),n.audio.screech(.35),n.shake=.5,n.emitNoise(e.obj.position,26,"cable");let s=n.getEnt("heart");s&&(s.obj.userData.heartMat.emissiveIntensity=.6-t*.12),t===1&&n.say("The whole house SCREAMED. Like I pulled out a tooth.",Ce),t===2&&(pd(n,2.5),n.later(1,()=>n.say("Chompsy? You're still\u2026 no. NO.",Ce)),n.later(1.5,()=>{let r=n.getEnemy("chompsy");r.activate("search"),r.lastSeen=n.player.pos.clone()})),t===3&&n.later(1,()=>n.say("Sunny's voice is everywhere now. One more.",Ce)),t>=4&&n.later(1.2,()=>{n.unlockDoor("coredoor",!0),n.audio.heartbeat(.8),n.say("The core is open. The Heart is slowing down. Get to the console \u2014 NOW.",Ce),Rd(n,1)})}};function Rd(n,e){n.later(e,()=>{let t=n.getEnemy("sunny");t.def.stalk=!1,t.cfg.chase=n.settings.difficulty==="easy"?4.4:5,t.lastSeen=n.player.pos.clone(),t.startChase()})}function Rx(n){for(let e of n.enemies)e.deactivate();n.audio.setChase(!1),n.audio.heartbeat(1),n.ui.openChoice("The Heart Engine",`The console shows two switches, both hand-labelled in Marlowe's neat writing.<br><br><b>RELEASE</b> \u2014 "Stops the Heart. Every friend inside goes quiet. Forever."<br><b>STAY</b> \u2014 "Keeps the Heart beating. Somebody has to keep it company."<br><br>Behind you, in the doorway, Sunny has stopped running. He is just\u2026 watching. Waiting for you to choose.`,[{label:"RELEASE them",fn:()=>n.ending("good","Lights Out at Merrymoon",`You pull the switch.

The Heart shudders, slows\u2026 and stops. All over the park, the lights go out one by one, and for the first time in decades, Merrymoon is completely silent.

In the doorway, Sunny sits down. His torn smile is just stitches now. Something small and warm leaves him like a sigh \u2014 and you could swear you hear Theo laughing, far away, the way he used to at sleepovers.

"Bye, Riley."

You walk out through the front gate at sunrise. You don't look back.

You don't need to.`)},{label:"STAY with Sunny",fn:()=>n.ending("bad","Best Friends Forever",`You leave the switch alone.

The Heart beats faster, happier. The lights flicker back on across the park. The carousel starts to turn.

Sunny takes your hand. His fur is warm now.

"I knew you'd come back," he says, in Theo's voice.

Somewhere, a new mascot costume is being stitched. It has your favourite colour.

Merrymoon never lets its friends leave.`)}])}var Cd={id:8,title:"The Heart Engine",subtitle:"Inside the Heart House",spawnYaw:0,startBattery:.7,theme:{wall:{base:"#5a1a22",alt:"#3a0e14",motif:"hearts",wains:"#2a0a0e",trim:"#120406",seed:81},wall2:{base:"#2a1418",alt:"#1a0a0c",motif:"pipes",wains:"#120406",trim:"#080202",seed:82},floor:{kind:"flesh",opts:{a:"#4a1018",seed:18},rough:.35,metal:.1},ceiling:{kind:"flesh",opts:{a:"#2a080c"}},wallHeight:4.2,fog:{color:"#140204",density:.05},lampColor:"#ff4048",lampIntensity:11,lampRange:12,hemi:["#a03040","#100204",.07],footstep:"soft",decor:["plushPile","toyBlocks","boxes","pipes","mascotStatue"],decorDensity:.08,clutter:["plushPile","toyBlocks","boxes"],posters:[["sunny","Best Friends Forever"],["sunny","Stay with Sunny"],["warning","Heart maintenance: authorised staff only"]],graffiti:[`IT BEATS
FOR US`,`THEO WAS
HERE`,"STAY",`NO ONE
LEAVES`,`RILEY
CAME BACK`],music:{root:41,bright:260,noise:160,noiseVol:.3,vol:.24},ambientKind:"heart"},itemNames:{corecard:"Core Access Card"},legend:{K:{type:"door",style:"shutter",id:"coredoor",lock:"__cables",lockText:"HEART CORE",lockedHint:"THE HEART CORE \u2014 sealed. Four thick cables feed it from the wings.",onLocked:n=>n.flag("sawCore")},C:Ax,Y:{type:"prop",prop:"heartCore",id:"heart",wall:!1,init:(n,e)=>{let t=new En("#ff2030",40,16,1.6);t.position.set(0,3,0),e.obj.add(t)},update:(n,e,t)=>{let i=e.obj.userData.heart;e.beat=(e.beat||0)+t*(1.1+(n.flags.cables||0)*.25);let s=1+Math.pow(Math.max(0,Math.sin(e.beat*Math.PI*2)),8)*.08;i.scale.setScalar(s),(!e.next||n.time>e.next)&&(e.next=n.time+1/(1.1+(n.flags.cables||0)*.25),n.player.pos.distanceTo(e.obj.position)<30&&n.audio.heartbeat(Math.max(.05,.35-n.player.pos.distanceTo(e.obj.position)*.01)))}},X:{type:"use",prop:"console",wall:!1,yaw:Math.PI,prompt:"Use the Heart console",canUse:n=>n.has("corecard")?!0:"Console locked \u2014 insert Core Access Card",onUse:n=>{n.take("corecard"),n.flags.atConsole=!0,n.audio.beep(!0),n.later(.6,()=>Rx(n))}},R:{type:"item",item:"corecard",name:"Core Access Card",prop:"keycard",propOpts:{color:"#ff3040"},table:!0},A:{type:"enemy",kind:"sunnyTorn",id:"sunny",patrol:"aefbhcjdig",stalk:!0,pause:1.5,cfg:{chase:4.5,sight:18}},Z:{type:"enemy",kind:"chompsy",id:"chompsy",active:!1,patrol:"jcbfeadi",cfg:{chase:4.3}},"?":{type:"trigger",fn:n=>n.say("Something huge is beating behind this shutter. I can feel it in my teeth.",Ce)},N:{type:"note",title:"Marlowe's Last Entry",table:!0,onRead:n=>n.flag("readMarlowe"),text:`They say I built the Heart to make the mascots move. That isn't quite true.

I built it so that nobody who loved this place would ever have to leave it. Every child who fell asleep here. Every child who made a promise to a mascot. The Heart keeps the promise.

Theo was the first to stay. He wanted to. He said he was waiting for his friend.

If you are reading this, the friend finally came. The card on my desk opens the console. There are two switches. I could never bring myself to choose.

You have to.

\u2014 Marlowe`},O:{type:"note",title:"Sleepover Sign-in Sheet \u2014 June 14, 1997",table:!0,text:`MERRYMOON SLEEPOVER CLUB

1. Theo B. \u2713
2. Maya K. \u2713
3. Gus (staff) \u2713
4. Riley ______  (didn't come \u2014 sick?)

Note at bottom, in a child's writing:
"Riley promised. I'll save Riley a spot next to Sunny."`},T:{type:"tape",title:"Theo \u2014 Night of the Sleepover",voice:{pitch:1.4,rate:1},onPlay:n=>n.flag("heardTheo"),text:`[A child whispering under a blanket]

THEO: Riley, if you find this \u2014 I'm okay. Sunny's really nice. He says I can stay as long as I want.

THEO: The grown-ups are asleep. The Heart is so loud tonight. It sounds happy.

THEO: Sunny says if I go inside him I'll never be scared of the dark again. Isn't that cool?

THEO: \u2026I wish you came, Riley. You promised.

[A long pause. A heartbeat.]

THEO: I'll wait for you. Okay? I'll wait.`},U:{type:"tape",title:"Heart Engine Calibration Log",voice:{pitch:.9,rate:.95},text:`ENGINEER: Heart Engine calibration, day one-hundred-and-twelve.

ENGINEER: Output's stable. All seven mascots responsive. Except\u2026 they keep responding after the power's cut. We pulled the main breaker an hour ago. Sunny's still walking.

ENGINEER: The four feed cables are the only thing we haven't touched. Marlowe won't let us. She says they're "load-bearing" for something that isn't electricity.

ENGINEER: For the record \u2014 if anyone ever does pull those cables, do it fast. And don't be standing near Sunny when you do.`}},map:Ex,objectives:[{text:"Explore the Heart House",done:n=>n.flags.sawCore||n.flags.readMarlowe||(n.flags.cables||0)>0},{text:'Find out what happened to Theo <span class="small">(south-west playroom)</span>',done:n=>n.flags.heardTheo},{text:n=>Ct("Tear out the Heart's feed cables",n.flags.cables||0,4)+'<br><span class="small">One in each corner wing \xB7 hold E</span>',done:n=>(n.flags.cables||0)>=4},{text:`Find the Core Access Card <span class="small">(Marlowe's office, north)</span>`,done:n=>n.has("corecard")||n.flags.atConsole},{text:"Reach the Heart console",done:n=>n.flags.atConsole}],intro(n){n.say("The Heart House. The walls are\u2026 warm.",Ce),n.later(5,()=>n.say("Riley. You're HOME.","Sunny",{pitch:.5,rate:.8})),n.later(9,()=>n.say("That wasn't the Sunny from the posters. Something tore him open.",Ce))},onRespawn(n){(n.flags.cables||0)>=2&&n.getEnemy("chompsy").activate("patrol"),(n.flags.cables||0)>=4&&Rd(n,3)}};var Dr=[gd,xd,Md,bd,Sd,Td,Ad,Cd];var at=n=>document.getElementById(n),ue=new la(Dr);window.__game=ue;function Pi(n){for(let e of["menu","chapters","settings","controls","pause","journal"])at(e).classList.add("hidden");n&&at(n).classList.remove("hidden")}var Zs="menu";function ma(){ue.state="menu",ue.audio.stopAll(),ue.audio.stopAmbience(),ue.ui.show("hud",!1),ue.ui.show("death",!1),ue.ui.show("ending",!1),ue.ui.show("hideoverlay",!1),ue.buildMenuScene(),at("btn-continue").disabled=!(ue.save.current>0||ue.save.unlocked>1),Pi("menu"),ue.ui.fade(0,1.2)}function jc(){ue.audio.init(),ue.audio.setVolume(ue.settings.vol),ue.audio.setMusicVolume(ue.settings.music)}at("btn-new").onclick=()=>{jc(),ue.save.journal=[],ue.save.tapes={},ue.save.deaths=0,ue.save.playTime=0,ue.save.current=0,ue.persist(),ue.startChapter(0)};at("btn-continue").onclick=()=>{jc(),ue.startChapter(Math.min(ue.save.current,Dr.length-1))};at("btn-chapters").onclick=()=>{let n=at("chaptergrid");n.innerHTML="",Dr.forEach((e,t)=>{let i=document.createElement("button"),s=t+1>ue.save.unlocked;i.disabled=s,i.innerHTML=`${e.id}. ${s?"???":e.title}<small>${s?"Locked":e.subtitle}</small>`,i.onclick=()=>{jc(),ue.startChapter(t)},n.appendChild(i)}),Zs="menu",Pi("chapters")};at("btn-settings").onclick=()=>{Zs="menu",Id()};at("btn-controls").onclick=()=>{Zs="menu",Pi("controls")};document.querySelectorAll("[data-back]").forEach(n=>{n.onclick=()=>{if(ue.state==="paused"&&ue.journalFromGame&&at("journal").classList.contains("hidden")===!1){ue.journalFromGame=!1,Pi(null),ue.resume();return}Pi(Zs)}});function Id(){let n=ue.settings;at("set-sens").value=n.sens,at("set-vol").value=n.vol,at("set-mus").value=n.music,at("set-bright").value=n.bright,at("set-quality").value=n.quality,at("set-diff").value=n.difficulty,at("set-voice").checked=n.voice,at("set-invert").checked=n.invert,Pi("settings")}var Li=(n,e,t=parseFloat,i="input")=>at(n).addEventListener(i,s=>{ue.settings[e]=s.target.type==="checkbox"?s.target.checked:t(s.target.value),ue.applySettings(),ue.persistSettings()});Li("set-sens","sens");Li("set-vol","vol");Li("set-mus","music");Li("set-bright","bright");Li("set-quality","quality",String,"change");Li("set-diff","difficulty",String,"change");Li("set-voice","voice",Boolean,"change");Li("set-invert","invert",Boolean,"change");at("btn-resume").onclick=()=>{Pi(null),ue.resume()};at("btn-journal").onclick=()=>{ue.journalFromGame=!1,Zs="pause",ue.openJournal(!1)};at("btn-psettings").onclick=()=>{Zs="pause",Id()};at("btn-restartch").onclick=()=>{Pi(null),ue.audio.ctx&&ue.audio.ctx.resume(),ue.startChapter(ue.chIndex)};at("btn-quit").onclick=()=>{ue.audio.ctx&&ue.audio.ctx.resume(),ue.ui.fade(1,.4).then(ma)};at("btn-retry").onclick=()=>ue.respawn();at("btn-dquit").onclick=()=>ue.ui.fade(1,.4).then(ma);at("btn-endmenu").onclick=()=>ue.ui.fade(1,.6).then(ma);at("clicktoplay").onclick=()=>{at("clicktoplay").classList.add("hidden"),ue.input.lock()};at("note").addEventListener("click",()=>{if(ue.journalNote){ue.journalNote=!1,ue.ui.show("note",!1),ue.ui.modal=null;return}ue.ui.closeNote()});addEventListener("keydown",n=>{n.code==="Escape"&&ue.ui.modal==="keypad"&&ue.ui.closeKeypad(),ue.journalNote&&(n.code==="Escape"||n.code==="KeyE")&&(ue.journalNote=!1,ue.ui.show("note",!1),ue.ui.modal=null),ue.ui.modal==="keypad"&&(/^Digit\d$/.test(n.code)?ue.ui.keypadPress(n.code.slice(5)):/^Numpad\d$/.test(n.code)?ue.ui.keypadPress(n.code.slice(6)):n.code==="Enter"||n.code==="NumpadEnter"?ue.ui.keypadPress("OK"):n.code==="Backspace"&&ue.ui.keypadPress("C"))});var Pd=at("kpkeys");["1","2","3","4","5","6","7","8","9","C","0","OK"].forEach(n=>{let e=document.createElement("button");e.textContent=n,n==="C"&&(e.className="c"),n==="OK"&&(e.className="ok"),e.onclick=()=>ue.ui.keypadPress(n),Pd.appendChild(e)});var ga=document.createElement("button");ga.textContent="Close";ga.style.gridColumn="span 3";ga.onclick=()=>ue.ui.keypadPress("X");Pd.appendChild(ga);ue.renderer.domElement.addEventListener("click",()=>{ue.state==="playing"&&!ue.input.locked&&ue.input.lock()});var pa=new URLSearchParams(location.search);at("loading").classList.add("hidden");if(pa.has("chapter")){let n=Math.max(1,Math.min(Dr.length,parseInt(pa.get("chapter"),10)||1));ue.save.unlocked=Math.max(ue.save.unlocked,n),pa.has("god")&&(ue.flags.godMode=!0),ue.startChapter(n-1).then(()=>{pa.has("god")&&(ue.flags.godMode=!0)})}else ma();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
