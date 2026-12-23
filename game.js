(()=>{var Cg=Object.defineProperty;var ge=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Ig=(n,t)=>{for(var e in t)Cg(n,e,{get:t[e],enumerable:!0})};function Pg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ng(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Co(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mp(){let n=Co("canvas");return n.style.display="block",n}function yh(...n){let t="THREE."+n.shift();Pr?Pr("log",t,...n):console.log(t,...n)}function vp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Vt(...n){n=vp(n);let t="THREE."+n.shift();if(Pr)Pr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function zt(...n){n=vp(n);let t="THREE."+n.shift();if(Pr)Pr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ai(...n){let t=n.join(" ");t in pd||(pd[t]=!0,Vt(...n))}function yp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Qo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function Dg(n,t){return(n%t+t)%t}function _f(n,t,e){return(1-e)*n+e*t}function wl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Sh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Og(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ug(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function Fg(){let n={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ce&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?Ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qs]:{primaries:t,whitePoint:i,transfer:Ao,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),n}function ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Cr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function yf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}function Tf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function Df(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Gs.fromArray(n,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),c=t.dot(Gs),l=e.dot(Gs),f=i.dot(Gs);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}function t1(n,t,e,i,s,r,o,a){let c;if(t.side===dn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===bs,a),c===null)return null;ec.copy(a),ec.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ec);return l<e.near||l>e.far?null:{distance:l,point:ec.clone(),object:n}}function nc(n,t,e,i,s,r,o,a,c,l){n.getVertexAttribute("position",a,Za),n.getVertexAttribute("position",c,Ja),n.getVertexAttribute("position",l,Ka);let f=t1(n,t,e,i,Za,Ja,Ka,Pd);if(f){let h=new X;No.getBarycoord(Pd,Za,Ja,Ka,h),s&&(n.getVertexAttribute("uv",a,$a),n.getVertexAttribute("uv",c,ja),n.getVertexAttribute("uv",l,Qa),f.uv=new se().addScaledVector($a,h.x).addScaledVector(ja,h.y).addScaledVector(Qa,h.z)),r&&(n.getVertexAttribute("uv1",a,$a),n.getVertexAttribute("uv1",c,ja),n.getVertexAttribute("uv1",l,Qa),f.uv1=new se().addScaledVector($a,h.x).addScaledVector(ja,h.y).addScaledVector(Qa,h.z)),o&&(n.getVertexAttribute("normal",a,Rd),n.getVertexAttribute("normal",c,Cd),n.getVertexAttribute("normal",l,Id),f.normal=new X().addScaledVector(Rd,h.x).addScaledVector(Cd,h.y).addScaledVector(Id,h.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new X,materialIndex:0};No.getNormal(Za,Ja,Ka,u.normal),f.face=u,f.barycoord=h}return f}function Dd(n,t,e,i,s,r,o){let a=Wf.distanceSqToPoint(n);if(a<e){let c=new X;Wf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function Qs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Od(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Od(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function on(n){let t={};for(let e=0;e<n.length;e++){let i=Qs(n[e]);for(let s in i)t[s]=i[s]}return t}function Od(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function n1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function bh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}function Tr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function oc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Ep(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function r1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function o1(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Ep(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=r1(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}function Ud(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Fd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function Th(n,t,e,i){let s=m1(i);switch(e){case dh:return n*t;case mh:return n*t/s.components*s.byteLength;case Xc:return n*t/s.components*s.byteLength;case Es:return n*t*2/s.components*s.byteLength;case qc:return n*t*2/s.components*s.byteLength;case ph:return n*t*3/s.components*s.byteLength;case Pn:return n*t*4/s.components*s.byteLength;case Yc:return n*t*4/s.components*s.byteLength;case Yo:case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jo:case Ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jc:case $c:return Math.max(n,16)*Math.max(t,8)/4;case Zc:case Kc:return Math.max(n,8)*Math.max(t,8)/2;case jc:case Qc:case el:case nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case tl:case $o:case il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ol:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case al:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ll:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case hl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ul:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case dl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case pl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case gl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case xl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _l:case Ml:case vl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case yl:case Sl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case jo:case bl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function m1(n){switch(n){case In:case lh:return{byteLength:1,components:1};case Gr:case fh:case di:return{byteLength:2,components:1};case Vc:case Wc:return{byteLength:2,components:4};case ui:case Gc:case Yn:return{byteLength:4,components:1};case hh:case uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Hd,Yf,zd,Wo,Gd,Hr,bs,dn,qn,Js,zr,Zf,Jf,Kf,Vd,Ks,Wd,Xd,qd,Yd,Zd,Jd,Kd,$d,$f,jf,jd,Qd,tp,ep,np,ip,sp,rp,op,uc,dc,pc,Ir,mc,gc,xc,_c,Qf,ap,cp,Li,th,eh,nh,ih,sh,rh,oh,ah,ts,ws,Xo,qo,Mc,Ti,vc,Me,zc,ch,un,lp,$s,In,lh,fh,Gr,Gc,ui,Yn,di,Vc,Wc,js,hh,uh,dh,ph,Pn,Ri,Ni,mh,Xc,Es,qc,Yc,Yo,Zo,Jo,Ko,Zc,Jc,Kc,$c,jc,Qc,tl,el,nl,$o,il,sl,rl,ol,al,cl,ll,fl,hl,ul,dl,pl,ml,gl,xl,_l,Ml,vl,yl,Sl,jo,bl,To,yc,fc,Hf,zf,Gf,Vf,fp,gh,hp,es,En,qs,Ao,ce,hc,up,dp,pp,mp,xh,gp,xp,_h,Mh,_p,vh,Vn,Ro,Lg,pd,Pr,Sp,Ci,sn,xf,Sc,se,Ii,X,Mf,md,Xt,vf,gd,xd,jt,gr,bc,Bg,Lr,kg,Sf,xn,ve,wc,Rn,Io,Ec,Ae,xr,oi,Hg,zg,ds,Fa,bn,_d,Md,xs,Po,Gg,vd,_r,Yi,Ba,So,Vg,Wg,yd,Sd,bd,wd,Xg,Mr,bf,wf,Ef,hi,Xs,qg,Nr,bp,ai,Hs,re,rn,Lo,ci,Zi,Af,Ji,vr,yr,Ed,Rf,Cf,If,Pf,Lf,Nf,No,_s,Ki,li,ka,Sr,br,wr,ps,ms,zs,bo,Ha,za,Gs,Yg,Ue,Ga,Zg,An,Do,Oo,hn,Jg,wo,Of,Ys,Kg,Gn,Uf,Er,wn,Eo,wi,Va,Wa,Wn,Ff,$g,jg,fi,Qg,Ms,$i,Bf,Xa,qa,Uo,Dr,Td,Vs,Ya,Ad,Za,Ja,Ka,Rd,Cd,Id,$a,ja,Qa,kf,tc,Pd,ec,Xn,Or,Ws,e1,ic,Zs,Ld,Tc,Ur,Nd,Wf,sc,rc,Fo,Bo,Qi,ko,Ho,Fr,zo,wp,i1,s1,Pi,Ac,Rc,Cc,vs,Ic,Pc,Lc,Nc,Cn,ys,Dc,Oc,Uc,Go,Ss,Fc,Bc,Tp,kc,ac,cc,Ei,Vo,gs,Bd,kd,Tn,Br,Ar,Rr,kr,Hc,wh,a1,Eh,c1,l1,f1,h1,u1,d1,p1,lc,Xf,_e,eS,qf,Ah=ge(()=>{Hd=0,Yf=1,zd=2,Wo=1,Gd=2,Hr=3,bs=0,dn=1,qn=2,Js=0,zr=1,Zf=2,Jf=3,Kf=4,Vd=5,Ks=100,Wd=101,Xd=102,qd=103,Yd=104,Zd=200,Jd=201,Kd=202,$d=203,$f=204,jf=205,jd=206,Qd=207,tp=208,ep=209,np=210,ip=211,sp=212,rp=213,op=214,uc=0,dc=1,pc=2,Ir=3,mc=4,gc=5,xc=6,_c=7,Qf=0,ap=1,cp=2,Li=0,th=1,eh=2,nh=3,ih=4,sh=5,rh=6,oh=7,ah=300,ts=301,ws=302,Xo=303,qo=304,Mc=1e3,Ti=1001,vc=1002,Me=1003,zc=1004,ch=1005,un=1006,lp=1007,$s=1008,In=1009,lh=1010,fh=1011,Gr=1012,Gc=1013,ui=1014,Yn=1015,di=1016,Vc=1017,Wc=1018,js=1020,hh=35902,uh=35899,dh=1021,ph=1022,Pn=1023,Ri=1026,Ni=1027,mh=1028,Xc=1029,Es=1030,qc=1031,Yc=1033,Yo=33776,Zo=33777,Jo=33778,Ko=33779,Zc=35840,Jc=35841,Kc=35842,$c=35843,jc=36196,Qc=37492,tl=37496,el=37488,nl=37489,$o=37490,il=37491,sl=37808,rl=37809,ol=37810,al=37811,cl=37812,ll=37813,fl=37814,hl=37815,ul=37816,dl=37817,pl=37818,ml=37819,gl=37820,xl=37821,_l=36492,Ml=36494,vl=36495,yl=36283,Sl=36284,jo=36285,bl=36286,To=2300,yc=2301,fc=2302,Hf=2303,zf=2400,Gf=2401,Vf=2402,fp=3200,gh=0,hp=1,es="",En="srgb",qs="srgb-linear",Ao="linear",ce="srgb",hc=7680,up=519,dp=512,pp=513,mp=514,xh=515,gp=516,xp=517,_h=518,Mh=519,_p=35044,vh="300 es",Vn=2e3,Ro=2001;Lg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lg.Float16Array=Float16Array);pd={},Pr=null;Sp={[uc]:uc,[pc]:xc,[mc]:mc,[Ir]:gc,[dc]:dc,[xc]:pc,[_c]:_c,[gc]:Ir},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xf=Math.PI/180,Sc=180/Math.PI;se=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ii=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],f=i[s+2],h=i[s+3],u=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(h!==x||c!==u||l!==d||f!==m){let p=c*u+l*d+f*m+h*x;p<0&&(u=-u,d=-d,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let M=Math.acos(p),w=Math.sin(M);g=Math.sin(g*M)/w,a=Math.sin(a*M)/w,c=c*g+u*a,l=l*g+d*a,f=f*g+m*a,h=h*g+x*a}else{c=c*g+u*a,l=l*g+d*a,f=f*g+m*a,h=h*g+x*a;let M=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=M,l*=M,f*=M,h*=M}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],f=i[s+3],h=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+f*h+c*d-l*u,t[e+1]=c*m+f*u+l*h-a*d,t[e+2]=l*m+f*d+a*u-c*h,t[e+3]=f*m-a*h-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(s/2),h=a(r/2),u=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*f*h+l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h-u*d*m;break;case"YXZ":this._x=u*f*h+l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h+u*d*m;break;case"ZXY":this._x=u*f*h-l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h-u*d*m;break;case"ZYX":this._x=u*f*h-l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h+u*d*m;break;case"YZX":this._x=u*f*h+l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h-u*d*m;break;case"XZY":this._x=u*f*h-l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h+u*d*m;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],h=e[10],u=i+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(f-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-i*l,this._z=r*f+o*l+i*c-s*a,this._w=o*f-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),f=Math.sin(l);c=Math.sin(c*l)/f,e=Math.sin(e*l)/f,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),f=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*f,this.y=i+c*f+a*l-r*h,this.z=s+c*h+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Mf.copy(this).projectOnVector(t),this.sub(Mf)}reflect(t){return this.sub(Mf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mf=new X,md=new Ii,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],h=i[7],u=i[2],d=i[5],m=i[8],x=s[0],p=s[3],g=s[6],M=s[1],w=s[4],A=s[7],E=s[2],b=s[5],_=s[8];return r[0]=o*x+a*M+c*E,r[3]=o*p+a*w+c*b,r[6]=o*g+a*A+c*_,r[1]=l*x+f*M+h*E,r[4]=l*p+f*w+h*b,r[7]=l*g+f*A+h*_,r[2]=u*x+d*M+m*E,r[5]=u*p+d*w+m*b,r[8]=u*g+d*A+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-i*r*f+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=f*o-a*l,u=a*c-f*r,d=l*r-o*c,m=e*h+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=h*x,t[1]=(s*l-f*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(f*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vf.makeScale(t,e)),this}rotate(t){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vf.makeRotation(-t)),this}translate(t,e){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vf=new Xt,gd=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt=Fg();bc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gr===void 0&&(gr=Co("canvas")),gr.width=t.width,gr.height=t.height;let s=gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Co("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ji(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ji(e[i]/255)*255):e[i]=ji(e[i]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bg=0,Lr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Qo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yf(s[o].image)):r.push(yf(s[o]))}else r=yf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};kg=0,Sf=new X,xn=class n extends Ci{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ti,s=Ti,r=un,o=$s,a=Pn,c=In,l=n.DEFAULT_ANISOTROPY,f=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Qo(),this.name="",this.source=new Lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sf).x}get height(){return this.source.getSize(Sf).y}get depth(){return this.source.getSize(Sf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mc:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mc:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=ah;xn.DEFAULT_ANISOTROPY=1;ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],f=c[4],h=c[8],u=c[1],d=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,A=(d+1)/2,E=(g+1)/2,b=(f+u)/4,_=(h+x)/4,T=(m+p)/4;return w>A&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=b/i,r=_/i):A>E?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=b/s,r=T/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=_/r,s=T/r),this.set(i,s,r,e),this}let M=Math.sqrt((p-m)*(p-m)+(h-x)*(h-x)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(h-x)/M,this.z=(u-f)/M,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wc=class extends Ci{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Lr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends wc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Io=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ec=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Ae=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,l,f,h,u,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,f,h,u,d,m,x,p)}set(t,e,i,s,r,o,a,c,l,f,h,u,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=f,g[10]=h,g[14]=u,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*f,d=o*h,m=a*f,x=a*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=d+m*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*f,d=c*h,m=l*f,x=l*h;e[0]=u+x*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=d*a-m,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*f,d=c*h,m=l*f,x=l*h;e[0]=u-x*a,e[4]=-o*h,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*f,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*f,d=o*h,m=a*f,x=a*h;e[0]=c*f,e[4]=m*l-d,e[8]=u*l+x,e[1]=c*h,e[5]=x*l+u,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*f,e[4]=x-u*h,e[8]=m*h+d,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=d*h+m,e[10]=u-x*h}else if(t.order==="XZY"){let u=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=u*h+x,e[5]=o*f,e[9]=d*h-m,e[2]=m*h-d,e[6]=a*f,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hg,t,zg)}lookAt(t,e,i){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),ds.crossVectors(i,bn),ds.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),ds.crossVectors(i,bn)),ds.normalize(),Fa.crossVectors(bn,ds),s[0]=ds.x,s[4]=Fa.x,s[8]=bn.x,s[1]=ds.y,s[5]=Fa.y,s[9]=bn.y,s[2]=ds.z,s[6]=Fa.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],h=i[5],u=i[9],d=i[13],m=i[2],x=i[6],p=i[10],g=i[14],M=i[3],w=i[7],A=i[11],E=i[15],b=s[0],_=s[4],T=s[8],P=s[12],C=s[1],D=s[5],F=s[9],L=s[13],U=s[2],B=s[6],J=s[10],z=s[14],j=s[3],q=s[7],V=s[11],et=s[15];return r[0]=o*b+a*C+c*U+l*j,r[4]=o*_+a*D+c*B+l*q,r[8]=o*T+a*F+c*J+l*V,r[12]=o*P+a*L+c*z+l*et,r[1]=f*b+h*C+u*U+d*j,r[5]=f*_+h*D+u*B+d*q,r[9]=f*T+h*F+u*J+d*V,r[13]=f*P+h*L+u*z+d*et,r[2]=m*b+x*C+p*U+g*j,r[6]=m*_+x*D+p*B+g*q,r[10]=m*T+x*F+p*J+g*V,r[14]=m*P+x*L+p*z+g*et,r[3]=M*b+w*C+A*U+E*j,r[7]=M*_+w*D+A*B+E*q,r[11]=M*T+w*F+A*J+E*V,r[15]=M*P+w*L+A*z+E*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],h=t[6],u=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15],M=c*d-l*u,w=a*d-l*h,A=a*u-c*h,E=o*d-l*f,b=o*u-c*f,_=o*h-a*f;return e*(x*M-p*w+g*A)-i*(m*M-p*E+g*b)+s*(m*w-x*E+g*_)-r*(m*A-x*b+p*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],f=t[10];return e*(o*f-a*l)-i*(r*f-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=t[9],u=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],M=e*a-i*o,w=e*c-s*o,A=e*l-r*o,E=i*c-s*a,b=i*l-r*a,_=s*l-r*c,T=f*x-h*m,P=f*p-u*m,C=f*g-d*m,D=h*p-u*x,F=h*g-d*x,L=u*g-d*p,U=M*L-w*F+A*D+E*C-b*P+_*T;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return t[0]=(a*L-c*F+l*D)*B,t[1]=(s*F-i*L-r*D)*B,t[2]=(x*_-p*b+g*E)*B,t[3]=(u*b-h*_-d*E)*B,t[4]=(c*C-o*L-l*P)*B,t[5]=(e*L-s*C+r*P)*B,t[6]=(p*A-m*_-g*w)*B,t[7]=(f*_-u*A+d*w)*B,t[8]=(o*F-a*C+l*T)*B,t[9]=(i*C-e*F-r*T)*B,t[10]=(m*b-x*A+g*M)*B,t[11]=(h*A-f*b-d*M)*B,t[12]=(a*P-o*D-c*T)*B,t[13]=(e*D-i*P+s*T)*B,t[14]=(x*w-m*E-p*M)*B,t[15]=(f*E-h*w+u*M)*B,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+i,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,h=a+a,u=r*l,d=r*f,m=r*h,x=o*f,p=o*h,g=a*h,M=c*l,w=c*f,A=c*h,E=i.x,b=i.y,_=i.z;return s[0]=(1-(x+g))*E,s[1]=(d+A)*E,s[2]=(m-w)*E,s[3]=0,s[4]=(d-A)*b,s[5]=(1-(u+g))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(m+w)*_,s[9]=(p-M)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=xr.set(s[0],s[1],s[2]).length(),a=xr.set(s[4],s[5],s[6]).length(),c=xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),oi.copy(this);let l=1/o,f=1/a,h=1/c;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=f,oi.elements[5]*=f,oi.elements[6]*=f,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,e.setFromRotationMatrix(oi),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=Vn,c=!1){let l=this.elements,f=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Vn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ro)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Vn,c=!1){let l=this.elements,f=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Vn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ro)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},xr=new X,oi=new Ae,Hg=new X(0,0,0),zg=new X(1,1,1),ds=new X,Fa=new X,bn=new X,_d=new Ae,Md=new Ii,xs=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return _d.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_d,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Md.setFromEuler(this),this.setFromQuaternion(Md,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xs.DEFAULT_ORDER="XYZ";Po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gg=0,vd=new X,_r=new Ii,Yi=new Ae,Ba=new X,So=new X,Vg=new X,Wg=new Ii,yd=new X(1,0,0),Sd=new X(0,1,0),bd=new X(0,0,1),wd={type:"added"},Xg={type:"removed"},Mr={type:"childadded",child:null},bf={type:"childremoved",child:null},wf=!0,Ef=!0,hi=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Qo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new X,e=new xs,i=new Ii,s=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Xt}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=wf,this.matrixWorldAutoUpdate=Ef,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(yd,t)}rotateY(t){return this.rotateOnAxis(Sd,t)}rotateZ(t){return this.rotateOnAxis(bd,t)}translateOnAxis(t,e){return vd.copy(t).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yd,t)}translateY(t){return this.translateOnAxis(Sd,t)}translateZ(t){return this.translateOnAxis(bd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ba.copy(t):Ba.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(So,Ba,this.up):Yi.lookAt(Ba,So,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Yi),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wd),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xg),bf.child=t,this.dispatchEvent(bf),bf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wd),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,t,Vg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,Wg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),h=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ef}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ef=t}};hi.DEFAULT_UP=new X(0,1,0);Xs=class extends hi{constructor(){super(),this.isGroup=!0,this.type="Group"}},qg={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Xs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},bp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Hs={h:0,s:0,l:0};re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=jt.workingColorSpace){if(t=Dg(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Tf(o,r,t+1/3),this.g=Tf(o,r,t),this.b=Tf(o,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=En){function i(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){let i=bp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return jt.workingToColorSpace(rn.copy(this),t),Math.round(ie(rn.r*255,0,255))*65536+Math.round(ie(rn.g*255,0,255))*256+Math.round(ie(rn.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(rn.copy(this),e);let i=rn.r,s=rn.g,r=rn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=En){jt.workingToColorSpace(rn.copy(this),t);let e=rn.r,i=rn.g,s=rn.b;return t!==En?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(Hs),ai.s===0&&(ai.h=Hs.h),Hs.s===0&&(Hs.h=ai.h);let i=_f(ai.h,Hs.h,e),s=_f(ai.s,Hs.s,e),r=_f(ai.l,Hs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new re;re.NAMES=bp;Lo=class extends hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xs,this.environmentIntensity=1,this.environmentRotation=new xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=new X,Zi=new X,Af=new X,Ji=new X,vr=new X,yr=new X,Ed=new X,Rf=new X,Cf=new X,If=new X,Pf=new ve,Lf=new ve,Nf=new ve,No=class n{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ci.subVectors(s,e),Zi.subVectors(i,e),Af.subVectors(t,e);let o=ci.dot(ci),a=ci.dot(Zi),c=ci.dot(Af),l=Zi.dot(Zi),f=Zi.dot(Af),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(l*c-a*f)*u,m=(o*f-a*c)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ji.x),c.addScaledVector(o,Ji.y),c.addScaledVector(a,Ji.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Pf.setScalar(0),Lf.setScalar(0),Nf.setScalar(0),Pf.fromBufferAttribute(t,e),Lf.fromBufferAttribute(t,i),Nf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pf,r.x),o.addScaledVector(Lf,r.y),o.addScaledVector(Nf,r.z),o}static isFrontFacing(t,e,i,s){return ci.subVectors(i,e),Zi.subVectors(t,e),ci.cross(Zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),ci.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;vr.subVectors(s,i),yr.subVectors(r,i),Rf.subVectors(t,i);let c=vr.dot(Rf),l=yr.dot(Rf);if(c<=0&&l<=0)return e.copy(i);Cf.subVectors(t,s);let f=vr.dot(Cf),h=yr.dot(Cf);if(f>=0&&h<=f)return e.copy(s);let u=c*h-f*l;if(u<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),e.copy(i).addScaledVector(vr,o);If.subVectors(t,r);let d=vr.dot(If),m=yr.dot(If);if(m>=0&&d<=m)return e.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(yr,a);let p=f*m-d*h;if(p<=0&&h-f>=0&&d-m>=0)return Ed.subVectors(r,s),a=(h-f)/(h-f+(d-m)),e.copy(s).addScaledVector(Ed,a);let g=1/(p+x+u);return o=x*g,a=u*g,e.copy(i).addScaledVector(vr,o).addScaledVector(yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_s=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ka.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ka.copy(i.boundingBox)),ka.applyMatrix4(t.matrixWorld),this.union(ka)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(bo),Ha.subVectors(this.max,bo),Sr.subVectors(t.a,bo),br.subVectors(t.b,bo),wr.subVectors(t.c,bo),!Df(Yg,Sr,br,wr,Ha)))return!1;ps.subVectors(br,Sr),ms.subVectors(wr,br),zs.subVectors(Sr,wr);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-zs.z,zs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,zs.z,0,-zs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-zs.y,zs.x,0];return Df(e,Sr,br,wr,Ha)?(za.crossVectors(ps,ms),e=[za.x,za.y,za.z],Df(e,Sr,br,wr,Ha)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ki=[new X,new X,new X,new X,new X,new X,new X,new X],li=new X,ka=new _s,Sr=new X,br=new X,wr=new X,ps=new X,ms=new X,zs=new X,bo=new X,Ha=new X,za=new X,Gs=new X,Yg=[1,0,0,0,1,0,0,0,1];Ue=new X,Ga=new se,Zg=0,An=class extends Ci{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_p,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=t!==void 0?Sh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ga.fromBufferAttribute(this,e),Ga.applyMatrix3(t),this.setXY(e,Ga.x,Ga.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Og(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ug(t,this.array)}},Do=class extends An{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Oo=class extends An{constructor(t,e,i){super(new Uint32Array(t),e,i)}},hn=class extends An{constructor(t,e,i){super(new Float32Array(t),e,i)}},Jg=new _s,wo=new X,Of=new X,Ys=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Jg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wo.subVectors(t,this.center);let e=wo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(wo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Of.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wo.copy(t.center).add(Of)),this.expandByPoint(wo.copy(t.center).sub(Of))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Kg=0,Gn=new Ae,Uf=new hi,Er=new X,wn=new _s,Eo=new _s,wi=new X,Va=new X,Wa=new X,Wn=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Qo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pg(t)?Oo:Do)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,i){return Gn.makeTranslation(t,e,i),this.applyMatrix4(Gn),this}scale(t,e,i){return Gn.makeScale(t,e,i),this.applyMatrix4(Gn),this}lookAt(t){return Uf.lookAt(t),Uf.updateMatrix(),this.applyMatrix4(Uf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new hn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Va.addVectors(this.boundingBox.min,wn.min),Wa.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Va),this.boundingBox.expandByPoint(Wa)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(Va.addVectors(wn.min,Eo.min),Wa.addVectors(wn.max,Eo.max),wn.expandByPoint(Va),wn.expandByPoint(Wa)):(wn.expandByPoint(Eo.min),wn.expandByPoint(Eo.max))}wn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)wi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(wi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)wi.fromBufferAttribute(a,l),c&&(Er.fromBufferAttribute(t,l),wi.add(Er)),s=Math.max(s,i.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new An(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new X,c[P]=new X;let f=new X,h=new X,u=new X,d=new se,m=new se,x=new se,p=new X,g=new X;function M(P,C,D){l[P]=l[C]=l[D]=1,f.fromBufferAttribute(i,P),h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,D),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,D),h.sub(f),u.sub(f),m.sub(d),x.sub(d);let F=1/(m.x*x.y-x.x*m.y);isFinite(F)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(F),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(F),a[P].add(p),a[C].add(p),a[D].add(p),c[P].add(g),c[C].add(g),c[D].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,C=w.length;P<C;++P){let D=w[P],F=D.start,L=D.count;for(let U=F,B=Math.min(t.count,F+L);U<B;U+=3)M(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let A=new X,E=new X,b=new X,_=new X;function T(P){b.fromBufferAttribute(s,P),_.copy(b);let C=a[P];A.copy(C),A.sub(b.multiplyScalar(b.dot(C))).normalize(),A.lengthSq()===0&&(Math.abs(_.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(_,A).normalize()),E.crossVectors(_,C);let F=E.dot(c[P])<0?-1:1;o.setXYZW(P,A.x,A.y,A.z,F)}for(let P=0,C=i.count;P<C;++P)l[P]&&T(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new X,r=new X,o=new X,a=new X,c=new X,l=new X,f=new X,h=new X;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(f),c.add(f),l.add(f),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)wi.fromBufferAttribute(t,e),wi.normalize(),t.setXYZ(e,wi.x,wi.y,wi.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f),d=0,m=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*f;for(let g=0;g<f;g++)u[m++]=l[d++]}return new An(u,f,h)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){let u=l[f],d=t(u,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],h=r[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ff=new X,$g=new X,jg=new Xt,fi=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ff.subVectors(i,e).cross($g.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ff),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||jg.getNormalMatrix(t),s=this.coplanarPoint(Ff).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qg=0,Ms=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Qo(),this.name="",this.type="Material",this.blending=zr,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$f,this.blendDst=jf,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hc,this.stencilZFail=hc,this.stencilZPass=hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new fi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new se().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$i=new X,Bf=new X,Xa=new X,qa=new X,Uo=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Bf.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),qa.copy(this.origin).sub(Bf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Xa),a=qa.dot(this.direction),c=-qa.dot(Xa),l=qa.lengthSq(),f=Math.abs(1-o*o),h,u,d,m;if(f>0)if(h=o*c-a,u=o*a-c,m=r*f,h>=0)if(u>=-m)if(u<=m){let x=1/f;h*=x,u*=x,d=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u<=-m?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l):u<=m?(h=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Bf).addScaledVector(Xa,u),d}intersectSphere(t,e){if(t.radius<0)return null;$i.subVectors(t.center,this.origin);let i=$i.dot(this.direction),s=$i.dot($i)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),f>=0?(r=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,f=a.z,h=t.x-o.x,u=t.y-o.y,d=t.z-o.z,m=e.x-o.x,x=e.y-o.y,p=e.z-o.z,g=i.x-o.x,M=i.y-o.y,w=i.z-o.z,A=Math.abs(c),E=Math.abs(l),b=Math.abs(f),_,T,P,C,D,F,L,U,B,J,z,j;if(A>=E&&A>=b?(P=c,F=h,B=m,j=g,c>=0?(_=l,T=f,C=u,D=d,L=x,U=p,J=M,z=w):(_=f,T=l,C=d,D=u,L=p,U=x,J=w,z=M)):E>=b?(P=l,F=u,B=x,j=M,l>=0?(_=f,T=c,C=d,D=h,L=p,U=m,J=w,z=g):(_=c,T=f,C=h,D=d,L=m,U=p,J=g,z=w)):(P=f,F=d,B=p,j=w,f>=0?(_=c,T=l,C=h,D=u,L=m,U=x,J=g,z=M):(_=l,T=c,C=u,D=h,L=x,U=m,J=M,z=g)),P===0)return null;let q=_/P,V=T/P,et=1/P,pt=C-q*F,Nt=D-V*F,Y=L-q*B,at=U-V*B,ft=J-q*j,Lt=z-V*j,ht=ft*at-Lt*Y,Ft=pt*Lt-Nt*ft,Te=Y*Nt-at*pt;if(s){if(ht<0||Ft<0||Te<0)return null}else if((ht<0||Ft<0||Te<0)&&(ht>0||Ft>0||Te>0))return null;let Bt=ht+Ft+Te;if(Bt===0)return null;let fe=et*(ht*F+Ft*B+Te*j);return(Bt>0?fe<0:fe>0)?null:this.at(fe/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dr=class extends Ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=Qf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Td=new Ae,Vs=new Uo,Ya=new Ys,Ad=new X,Za=new X,Ja=new X,Ka=new X,Rd=new X,Cd=new X,Id=new X,$a=new se,ja=new se,Qa=new se,kf=new ve,tc=new ve,Pd=new X,ec=new X,Xn=class extends hi{constructor(t=new Wn,e=new Dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){tc.setScalar(0);for(let l=0,f=o.length;l<f;l++){let h=c[l];h!==0&&(kf.fromBufferAttribute(o[l],e),a?tc.addScaledVector(kf,h):tc.addScaledVector(kf.sub(i),h))}i.add(tc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ya.copy(i.boundingSphere),Ya.applyMatrix4(r),Vs.copy(t.ray).recast(t.near),!(Ya.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Ya,Ad)===null||Vs.origin.distanceToSquared(Ad)>(t.far-t.near)**2))&&(Td.copy(r).invert(),Vs.copy(t.ray).applyMatrix4(Td),!(i.boundingBox!==null&&Vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],M=Math.max(p.start,d.start),w=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let A=M,E=w;A<E;A+=3){let b=a.getX(A),_=a.getX(A+1),T=a.getX(A+2);s=nc(this,g,t,i,l,f,h,b,_,T),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let M=a.getX(p),w=a.getX(p+1),A=a.getX(p+2);s=nc(this,o,t,i,l,f,h,M,w,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],M=Math.max(p.start,d.start),w=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let A=M,E=w;A<E;A+=3){let b=A,_=A+1,T=A+2;s=nc(this,g,t,i,l,f,h,b,_,T),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let M=p,w=p+1,A=p+2;s=nc(this,o,t,i,l,f,h,M,w,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};Or=class extends xn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Me,f=Me,h,u){super(null,o,a,c,l,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ws=new Ys,e1=new se(.5,.5),ic=new X,Zs=class{constructor(t=new fi,e=new fi,i=new fi,s=new fi,r=new fi,o=new fi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Vn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],h=r[5],u=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],M=r[12],w=r[13],A=r[14],E=r[15];if(s[0].setComponents(l-o,d-f,g-m,E-M).normalize(),s[1].setComponents(l+o,d+f,g+m,E+M).normalize(),s[2].setComponents(l+a,d+h,g+x,E+w).normalize(),s[3].setComponents(l-a,d-h,g-x,E-w).normalize(),i)s[4].setComponents(c,u,p,A).normalize(),s[5].setComponents(l-c,d-u,g-p,E-A).normalize();else if(s[4].setComponents(l-c,d-u,g-p,E-A).normalize(),e===Vn)s[5].setComponents(l+c,d+u,g+p,E+A).normalize();else if(e===Ro)s[5].setComponents(c,u,p,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(t){Ws.center.set(0,0,0);let e=e1.distanceTo(t.center);return Ws.radius=.7071067811865476+e,Ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ic.x=s.normal.x>0?t.max.x:t.min.x,ic.y=s.normal.y>0?t.max.y:t.min.y,ic.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ic)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ld=new Ae,Tc=class n{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Zs),i[s].setFromProjectionMatrix(Ld,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}},Ur=class extends Ms{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nd=new Ae,Wf=new Uo,sc=new Ys,rc=new X,Fo=class extends hi{constructor(t=new Wn,e=new Ur){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sc.copy(i.boundingSphere),sc.applyMatrix4(s),sc.radius+=r,t.ray.intersectsSphere(sc)===!1)return;Nd.copy(s).invert(),Wf.copy(t.ray).applyMatrix4(Nd);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=u,x=d;m<x;m++){let p=l.getX(m);rc.fromBufferAttribute(h,p),Dd(rc,p,c,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=u,x=d;m<x;m++)rc.fromBufferAttribute(h,m),Dd(rc,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Bo=class extends xn{constructor(t=[],e=ts,i,s,r,o,a,c,l,f){super(t,e,i,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qi=class extends xn{constructor(t,e,i=ui,s,r,o,a=Me,c=Me,l,f=Ri,h=1){if(f!==Ri&&f!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,o,a,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ko=class extends Qi{constructor(t,e=ui,i=ts,s,r,o=Me,a=Me,c,l=Ri){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,i,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ho=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fr=class n extends Wn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],h=[],u=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new hn(l,3)),this.setAttribute("normal",new hn(f,3)),this.setAttribute("uv",new hn(h,2));function m(x,p,g,M,w,A,E,b,_,T,P){let C=A/_,D=E/T,F=A/2,L=E/2,U=b/2,B=_+1,J=T+1,z=0,j=0,q=new X;for(let V=0;V<J;V++){let et=V*D-L;for(let pt=0;pt<B;pt++){let Nt=pt*C-F;q[x]=Nt*M,q[p]=et*w,q[g]=U,l.push(q.x,q.y,q.z),q[x]=0,q[p]=0,q[g]=b>0?1:-1,f.push(q.x,q.y,q.z),h.push(pt/_),h.push(1-V/T),z+=1}}for(let V=0;V<T;V++)for(let et=0;et<_;et++){let pt=u+et+B*V,Nt=u+et+B*(V+1),Y=u+(et+1)+B*(V+1),at=u+(et+1)+B*V;c.push(pt,Nt,at),c.push(Nt,Y,at),j+=6}a.addGroup(d,j,P),d+=j,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},zo=class n extends Wn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,f=c+1,h=t/a,u=e/c,d=[],m=[],x=[],p=[];for(let g=0;g<f;g++){let M=g*u-o;for(let w=0;w<l;w++){let A=w*h-r;m.push(A,-M,0),x.push(0,0,1),p.push(w/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let M=0;M<a;M++){let w=M+l*g,A=M+l*(g+1),E=M+1+l*(g+1),b=M+1+l*g;d.push(w,A,b),d.push(A,E,b)}this.setIndex(d),this.setAttribute("position",new hn(m,3)),this.setAttribute("normal",new hn(x,3)),this.setAttribute("uv",new hn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};wp={clone:Qs,merge:on},i1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pi=class extends Ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i1,this.fragmentShader=s1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=n1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new re().setHex(s.value);break;case"v2":this.uniforms[i].value=new se().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ae().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ac=class extends Pi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rc=class extends Ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cc=class extends Ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};vs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ic=class extends vs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zf,endingEnd:zf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gf:r=t,a=2*e-i;break;case Vf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Gf:o=t,c=2*i-e;break;case Vf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),x=m*m,p=x*m,g=-u*p+2*u*x-u*m,M=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*m+1,w=(-1-d)*p+(1.5+d)*x+.5*m,A=d*p-d*x;for(let E=0;E!==a;++E)r[E]=g*o[f+E]+M*o[l+E]+w*o[c+E]+A*o[h+E];return r}},Pc=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(i-e)/(s-e),h=1-f;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*f;return r}},Lc=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nc=class extends vs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this.inTangents,h=this.outTangents;if(!f||!h){let m=(i-e)/(s-e),x=1-m;for(let p=0;p!==a;++p)r[p]=o[l+p]*x+o[c+p]*m;return r}let u=a*2,d=t-1;for(let m=0;m!==a;++m){let x=o[l+m],p=o[c+m],g=d*u+m*2,M=h[g],w=h[g+1],A=t*u+m*2,E=f[A],b=f[A+1],_=o1(i,e,M,E,s);r[m]=Ep(_,x,w,b,p)}return r}};Cn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tr(e,this.TimeBufferType),this.values=Tr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Tr(t.times,Array),values:Tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),oc(t.settings)&&(i.settings={inTangents:Tr(t.settings.inTangents,Array),outTangents:Tr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Nc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case To:e=this.InterpolantFactoryMethodDiscrete;break;case yc:e=this.InterpolantFactoryMethodLinear;break;case fc:e=this.InterpolantFactoryMethodSmooth;break;case Hf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return yc;case this.InterpolantFactoryMethodSmooth:return fc;case this.InterpolantFactoryMethodBezier:return Hf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;oc(this.settings)&&(Ud(this.settings.inTangents,t),Ud(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;oc(this.settings)&&(Fd(this.settings.inTangents,t),Fd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){zt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){zt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ng(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){zt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,u=h-i,d=h+i;for(let m=0;m!==i;++m){let x=e[h+m];if(x!==e[u+m]||x!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,oc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=yc;ys=class extends Cn{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=To;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;Dc=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}};Dc.prototype.ValueTypeName="color";Oc=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}};Oc.prototype.ValueTypeName="number";Uc=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)Ii.slerpFlat(r,0,o,l-a,o,l,c);return r}},Go=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Uc(this.times,this.values,this.getValueSize(),t)}};Go.prototype.ValueTypeName="quaternion";Go.prototype.InterpolantFactoryMethodSmooth=void 0;Ss=class extends Cn{constructor(t,e,i){super(t,e,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=To;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;Fc=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}};Fc.prototype.ValueTypeName="vector";Bc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tp=new Bc,kc=class{constructor(t){this.manager=t!==void 0?t:Tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};kc.DEFAULT_MATERIAL_NAME="__DEFAULT";ac=new X,cc=new Ii,Ei=new X,Vo=class extends hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ac,cc,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,cc,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ac,cc,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,cc,Ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},gs=new X,Bd=new se,kd=new se,Tn=class extends Vo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sc*2*Math.atan(Math.tan(xf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,Bd,kd),e.subVectors(kd,Bd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xf*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Br=class extends Vo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ar=-90,Rr=1,kr=class extends hi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Ar,Rr,t,e);s.layers=this.layers,this.add(s);let r=new Tn(Ar,Rr,t,e);r.layers=this.layers,this.add(r);let o=new Tn(Ar,Rr,t,e);o.layers=this.layers,this.add(o);let a=new Tn(Ar,Rr,t,e);a.layers=this.layers,this.add(a);let c=new Tn(Ar,Rr,t,e);c.layers=this.layers,this.add(c);let l=new Tn(Ar,Rr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Hc=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},wh="\\[\\]\\.:\\/",a1=new RegExp("["+wh+"]","g"),Eh="[^"+wh+"]",c1="[^"+wh.replace("\\.","")+"]",l1=/((?:WC+[\/:])*)/.source.replace("WC",Eh),f1=/(WCOD+)?/.source.replace("WCOD",c1),h1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),u1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),d1=new RegExp("^"+l1+f1+h1+u1+"$"),p1=["material","materials","bones","map"],lc=["__proto__","constructor","prototype"],Xf=class{constructor(t,e,i){let s=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(a1,"")}static parseTrackName(t){let e=d1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);p1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(lc.includes(i)||lc.includes(e.objectIndex)||lc.includes(s)||lc.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Xf;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];eS=new Float32Array(1),qf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Zp(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function x1(n){let t=new WeakMap;function e(c,l){let f=c.array,h=c.usage,u=f.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,f,h),c.onUploadCallback();let m;if(f instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=n.HALF_FLOAT;else if(f instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=n.SHORT;else if(f instanceof Uint32Array)m=n.UNSIGNED_INT;else if(f instanceof Int32Array)m=n.INT;else if(f instanceof Int8Array)m=n.BYTE;else if(f instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,l,f){let h=l.array,u=l.updateRanges;if(n.bindBuffer(f,c),u.length===0)n.bufferSubData(f,0,h);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let x=u[d],p=u[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,x=u.length;m<x;m++){let p=u[m];n.bufferSubData(f,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,l));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,c,l),f.version=c.version}}return{get:r,remove:o,update:a}}function Rl(n,t,e){return new na(n,{minFilter:$s,generateMipmaps:t,type:di,colorSpace:qs,depthBuffer:e})}function Wr(n,t,e){return new Pi({name:n,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:dn,blending:Js,depthTest:!1,depthWrite:!1})}function Ap(n){return Wr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rp(n){return Wr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Q_(){return Wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function eM(n,t,e,i,s,r){let o=new re(0),a=s===!0?0:1,c,l,f=null,h=0,u=null,d=new WeakMap,m=null;function x(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let _=b.mapping;(_===ts||_===ws||_===Xo||_===qo)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(E):b=t.get(b)}return b}function p(E){let b=E.background,_=d.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(E,_));let T=E.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==T){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Ih(n)),_.renderTarget=m.fromTexture(b,T,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function g(E){let b=!1,_=x(E);_===null?w(o,a):_&&_.isColor&&(w(_,1),b=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(E,b){let _=x(b);_&&_.isCubeTexture?(l===void 0&&(l=new Xn(new Fr(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:Qs(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tM.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Jp),l.material.toneMapped=jt.getTransfer(_.colorSpace)!==ce,(f!==_||h!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=_,h=_.version,u=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Xn(new zo(2,2),new Pi({name:"BackgroundMaterial",uniforms:Qs(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=jt.getTransfer(_.colorSpace)!==ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||h!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=_,h=_.version,u=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function w(E,b){E.getRGB(El,bh(n)),e.buffers.color.setClear(El.r,El.g,El.b,b,r)}function A(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(E,b=1){o.set(E),a=b,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,w(o,a)},render:g,addToRenderList:M,dispose:A}}function nM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(D,F,L,U,B){let J=!1,z=h(D,U,L,F);r!==z&&(r=z,l(r.object)),J=d(D,U,L,B),J&&m(D,U,L,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,A(D,F,L,U),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function f(D){return n.deleteVertexArray(D)}function h(D,F,L,U){let B=U.wireframe===!0,J=i[F.id];J===void 0&&(J={},i[F.id]=J);let z=D.isInstancedMesh===!0?D.id:0,j=J[z];j===void 0&&(j={},J[z]=j);let q=j[L.id];q===void 0&&(q={},j[L.id]=q);let V=q[B];return V===void 0&&(V=u(c()),q[B]=V),V}function u(D){let F=[],L=[],U=[];for(let B=0;B<e;B++)F[B]=0,L[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:U,object:D,attributes:{},index:null}}function d(D,F,L,U){let B=r.attributes,J=F.attributes,z=0,j=L.getAttributes();for(let q in j)if(j[q].location>=0){let et=B[q],pt=J[q];if(pt===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(pt=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(pt=D.instanceColor)),et===void 0||et.attribute!==pt||pt&&et.data!==pt.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function m(D,F,L,U){let B={},J=F.attributes,z=0,j=L.getAttributes();for(let q in j)if(j[q].location>=0){let et=J[q];et===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(et=D.instanceColor));let pt={};pt.attribute=et,et&&et.data&&(pt.data=et.data),B[q]=pt,z++}r.attributes=B,r.attributesNum=z,r.index=U}function x(){let D=r.newAttributes;for(let F=0,L=D.length;F<L;F++)D[F]=0}function p(D){g(D,0)}function g(D,F){let L=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;L[D]=1,U[D]===0&&(n.enableVertexAttribArray(D),U[D]=1),B[D]!==F&&(n.vertexAttribDivisor(D,F),B[D]=F)}function M(){let D=r.newAttributes,F=r.enabledAttributes;for(let L=0,U=F.length;L<U;L++)F[L]!==D[L]&&(n.disableVertexAttribArray(L),F[L]=0)}function w(D,F,L,U,B,J,z){z===!0?n.vertexAttribIPointer(D,F,L,B,J):n.vertexAttribPointer(D,F,L,U,B,J)}function A(D,F,L,U){x();let B=U.attributes,J=L.getAttributes(),z=F.defaultAttributeValues;for(let j in J){let q=J[j];if(q.location>=0){let V=B[j];if(V===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(V=D.instanceColor)),V!==void 0){let et=V.normalized,pt=V.itemSize,Nt=t.get(V);if(Nt===void 0)continue;let Y=Nt.buffer,at=Nt.type,ft=Nt.bytesPerElement,Lt=at===n.INT||at===n.UNSIGNED_INT||V.gpuType===Gc;if(V.isInterleavedBufferAttribute){let ht=V.data,Ft=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Te=V.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Bt=0;Bt<q.locationSize;Bt++)g(q.location+Bt,ht.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Bt=0;Bt<q.locationSize;Bt++)p(q.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Bt=0;Bt<q.locationSize;Bt++)w(q.location+Bt,pt/q.locationSize,at,et,Ft*ft,(Te+pt/q.locationSize*Bt)*ft,Lt)}else{if(V.isInstancedBufferAttribute){for(let ht=0;ht<q.locationSize;ht++)g(q.location+ht,V.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ht=0;ht<q.locationSize;ht++)p(q.location+ht);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ht=0;ht<q.locationSize;ht++)w(q.location+ht,pt/q.locationSize,at,et,pt*ft,pt/q.locationSize*ht*ft,Lt)}}else if(z!==void 0){let et=z[j];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(q.location,et);break;case 3:n.vertexAttrib3fv(q.location,et);break;case 4:n.vertexAttrib4fv(q.location,et);break;default:n.vertexAttrib1fv(q.location,et)}}}}M()}function E(){P();for(let D in i){let F=i[D];for(let L in F){let U=F[L];for(let B in U){let J=U[B];for(let z in J)f(J[z].object),delete J[z];delete U[B]}}delete i[D]}}function b(D){if(i[D.id]===void 0)return;let F=i[D.id];for(let L in F){let U=F[L];for(let B in U){let J=U[B];for(let z in J)f(J[z].object),delete J[z];delete U[B]}}delete i[D.id]}function _(D){for(let F in i){let L=i[F];for(let U in L){let B=L[U];if(B[D.id]===void 0)continue;let J=B[D.id];for(let z in J)f(J[z].object),delete J[z];delete B[D.id]}}}function T(D){for(let F in i){let L=i[F],U=D.isInstancedMesh===!0?D.id:0,B=L[U];if(B!==void 0){for(let J in B){let z=B[J];for(let j in z)f(z[j].object),delete z[j];delete B[J]}delete L[U],Object.keys(L).length===0&&delete i[F]}}}function P(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function iM(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,f){f!==0&&(n.drawArraysInstanced(i,c,l,f),e.update(l,i,f))}function a(c,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let u=0;for(let d=0;d<f;d++)u+=l[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function sM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Pn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==In&&_!==Yn&&!T&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(Vt("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:A,maxSamples:E,samples:b}}function rM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new fi,a=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let m=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,g=n.get(h);if(!s||m===null||m.length===0||r&&!p)r?f(null):l();else{let M=r?0:i,w=M*4,A=g.clippingState||null;c.value=A,A=f(m,u,w,d);for(let E=0;E!==w;++E)A[E]=e[E];g.clippingState=A,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,u,d,m){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=c.value,m!==!0||p===null){let g=d+x*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,A=d;w!==x;++w,A+=4)o.copy(h[w]).applyMatrix4(M,a),o.normal.toArray(p,A),p[A+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function hM(){return Wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kp}u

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
	`)}function uM(){return Wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$p}},`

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
	`)}function dM(){return Wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${aM}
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
	`)}function pM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Xo||d===qo)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new na(m.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Xo||d===qo,x=d===ts||d===ws;if(m||x){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Cl(n)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let M=u.image;return m&&M&&M.height>0||x&&M&&c(M)?(i===null&&(i=new Cl(n)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",f),p.texture):null}}}return u}function a(u,d){return d===Xo?u.mapping=ts:d===qo&&(u.mapping=ws),u}function c(u){let d=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&d++;return d===m}function l(u){let d=u.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function mM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ai("WebGLRenderer: "+i+" extension not supported."),s}}}function gM(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function f(m){let x=m.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function h(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let M=x!==null?x.count:p.count-1,w=p.count>=65535?Oo:Do,A=new w(Math.ceil(M/3)*6,1),E=A.array;if(x!==null){let _=x.array;g=x.version;for(let T=0,P=0;T<M;T+=3){let C=_[T+0],D=_[T+1],F=_[T+2];E[P++]=C,E[P++]=D,E[P++]=D,E[P++]=F,E[P++]=F,E[P++]=C}}else{g=p.version;for(let _=0,T=0;_<M;_+=3){let P=_+0,C=_+1,D=_+2;E[T++]=P,E[T++]=C,E[T++]=C,E[T++]=D,E[T++]=D,E[T++]=P}}A.version=g;let b=r.get(m);b&&t.remove(b),r.set(m,A)}function u(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:f,getWireframeAttribute:u,dispose:d}}function xM(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,u){n.drawElements(i,u,r,h*o),e.update(u,i,1)}function l(h,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,h*o,d),e.update(u,i,d))}function f(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,d);let x=0;for(let p=0;p<d;p++)x+=u[p];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function _M(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function MM(n,t,e){let i=new WeakMap,s=new ve;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(a);if(u===void 0||u.count!==h){let P=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let A=a.attributes.position.count*w,E=1;A>t.maxTextureSize&&(E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let b=new Float32Array(A*E*4*h),_=new Io(b,A,E,h);_.type=Yn,_.needsUpdate=!0;let T=w*4;for(let C=0;C<h;C++){let D=p[C],F=g[C],L=M[C],U=A*E*4*C;for(let B=0;B<D.count;B++){let J=B*T;d===!0&&(s.fromBufferAttribute(D,B),b[U+J+0]=s.x,b[U+J+1]=s.y,b[U+J+2]=s.z,b[U+J+3]=0),m===!0&&(s.fromBufferAttribute(F,B),b[U+J+4]=s.x,b[U+J+5]=s.y,b[U+J+6]=s.z,b[U+J+7]=0),x===!0&&(s.fromBufferAttribute(L,B),b[U+J+8]=s.x,b[U+J+9]=s.y,b[U+J+10]=s.z,b[U+J+11]=L.itemSize===4?s.w:1)}}u={count:h,texture:_,size:new se(A,E)},i.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function vM(n,t,e,i,s){let r=new WeakMap;function o(l){let f=s.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function a(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}function SM(n,t,e,i,s,r){let o=new Rn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,f=new Wn;f.setAttribute("position",new hn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new hn([0,2,0,0,2,0],2));let h=new Ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xn(f,h),d=new Br(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,M=null,w=[],A=!1,E=performance.now();this.setSize=function(b,_){o.setSize(b,_),a!==null&&a.setSize(b,_),c!==null&&c.setSize(b,_);for(let T=0;T<w.length;T++){let P=w[T];P.setSize&&P.setSize(b,_)}},this.setEffects=function(b){w=b,A=w.length>0&&w[0].isRenderPass===!0;let _=o.width,T=o.height;w.length>0&&a===null&&(a=new Rn(_,T,{type:di,depthBuffer:!1,stencilBuffer:!1}),c=new Rn(_,T,{type:di,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(C=>C.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&l===null&&(l=new Qi(_,T),r===!0&&(l.format=Ni,l.type=js)),o.dispose(),o.depthTexture=P?l:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let C=0;C<w.length;C++){let D=w[C];D.setSize&&D.setSize(_,T),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(b,_){if(p||b.toneMapping===Li&&w.length===0)return!1;if(M=_,_!==null){let T=_.width,P=_.height;(o.width!==T||o.height!==P)&&this.setSize(T,P)}return A===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Li,!0},this.hasRenderPass=function(){return A},this.end=function(b){b.toneMapping=g,p=!0;let _=performance.now(),T=(_-E)/1e3;E=_;let P=o,C=a;for(let D=0;D<w.length;D++){let F=w[D];F.enabled!==!1&&(F.render(b,C,P,T),F.needsSwap!==!1&&(P=C,C=C===a?c:a))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,h.defines={},jt.getTransfer(m)===ce&&(h.defines.SRGB_TRANSFER="");let D=yM[x];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(M),b.render(u,d),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),f.dispose(),h.dispose()}}function Xr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Pp[s];if(r===void 0&&(r=new Float32Array(s),Pp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ge(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Pl(n,t){let e=Lp[t];e===void 0&&(e=new Int32Array(t),Lp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function bM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function wM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),Ge(e,t)}}function EM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),Ge(e,t)}}function TM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),Ge(e,t)}}function AM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(ze(e,i))return;Op.set(i),n.uniformMatrix2fv(this.addr,!1,Op),Ge(e,i)}}function RM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(ze(e,i))return;Dp.set(i),n.uniformMatrix3fv(this.addr,!1,Dp),Ge(e,i)}}function CM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(ze(e,i))return;Np.set(i),n.uniformMatrix4fv(this.addr,!1,Np),Ge(e,i)}}function IM(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function PM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),Ge(e,t)}}function LM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),Ge(e,t)}}function NM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),Ge(e,t)}}function DM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function OM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),Ge(e,t)}}function UM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),Ge(e,t)}}function FM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),Ge(e,t)}}function Ll(n){return n.version===0&&(n.compareFunction=Mh,n.needsUpdate=!0),n}function BM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ll(Qp):r=jp,e.setTexture2D(t||r,s)}function kM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||n0,s)}function HM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ll(t0):r=i0,e.setTextureCube(t||r,s)}function zM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||e0,s)}function GM(n){switch(n){case 5126:return bM;case 35664:return wM;case 35665:return EM;case 35666:return TM;case 35674:return AM;case 35675:return RM;case 35676:return CM;case 5124:case 35670:return IM;case 35667:case 35671:return PM;case 35668:case 35672:return LM;case 35669:case 35673:return NM;case 5125:return DM;case 36294:return OM;case 36295:return UM;case 36296:return FM;case 35678:case 36198:case 36298:case 36306:case 35682:return BM;case 35679:case 36299:case 36307:return kM;case 35680:case 36300:case 36308:case 36293:return HM;case 36289:case 36303:case 36311:case 36292:return zM}}function VM(n,t){n.uniform1fv(this.addr,t)}function WM(n,t){let e=Xr(t,this.size,2);n.uniform2fv(this.addr,e)}function XM(n,t){let e=Xr(t,this.size,3);n.uniform3fv(this.addr,e)}function qM(n,t){let e=Xr(t,this.size,4);n.uniform4fv(this.addr,e)}function YM(n,t){let e=Xr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ZM(n,t){let e=Xr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function JM(n,t){let e=Xr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function KM(n,t){n.uniform1iv(this.addr,t)}function $M(n,t){n.uniform2iv(this.addr,t)}function jM(n,t){n.uniform3iv(this.addr,t)}function QM(n,t){n.uniform4iv(this.addr,t)}function tv(n,t){n.uniform1uiv(this.addr,t)}function ev(n,t){n.uniform2uiv(this.addr,t)}function nv(n,t){n.uniform3uiv(this.addr,t)}function iv(n,t){n.uniform4uiv(this.addr,t)}function sv(n,t,e){let i=this.cache,s=t.length,r=Pl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ll(Qp):o=jp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function rv(n,t,e){let i=this.cache,s=t.length,r=Pl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||n0,r[o])}function ov(n,t,e){let i=this.cache,s=t.length,r=Pl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ll(t0):o=i0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function av(n,t,e){let i=this.cache,s=t.length,r=Pl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||e0,r[o])}function cv(n){switch(n){case 5126:return VM;case 35664:return WM;case 35665:return XM;case 35666:return qM;case 35674:return YM;case 35675:return ZM;case 35676:return JM;case 5124:case 35670:return KM;case 35667:case 35671:return $M;case 35668:case 35672:return jM;case 35669:case 35673:return QM;case 5125:return tv;case 36294:return ev;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return av}}function Up(n,t){n.seq.push(t),n.map[t.id]=t}function lv(n,t,e){let i=n.name,s=i.length;for(Rh.lastIndex=0;;){let r=Rh.exec(i),o=Rh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Up(e,l===void 0?new Ph(a,n,t):new Lh(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Nh(a),Up(e,h)),e=h}}}function Fp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function uv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function dv(n){jt._getMatrix(Bp,jt.workingColorSpace,n);let t=`mat3( ${Bp.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(n)){case Ao:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function kp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+uv(n.getShaderSource(t),a)}else return r}function pv(n,t){let e=dv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function gv(n,t){let e=mv[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function xv(){jt.getLuminanceCoefficients(Tl);let n=Tl.x.toFixed(4),t=Tl.y.toFixed(4),e=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function Mv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function vv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ea(n){return n!==""}function Hp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Dh(n){return n.replace(yv,Sv)}function Sv(n,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Dh(e)}function Gp(n){return n.replace(bv,wv)}function wv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vp(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Tv(n){return Ev[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Rv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Av[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Iv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Cv[n.combine]||"ENVMAP_BLENDING_NONE"}function Pv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Tv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Rv(e),h=Iv(e),u=_v(e),d=Mv(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ea).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ea).join(`
`),p.length>0&&(p+=`
`)):(x=[Vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),p=[Vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Li?gv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,pv("linearToOutputTexel",e.outputColorSpace),xv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ea).join(`
`)),o=Dh(o),o=Hp(o,e),o=zp(o,e),a=Dh(a),a=Hp(a,e),a=zp(a,e),o=Gp(o),a=Gp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=g+x+o,w=g+p+a,A=Fp(s,s.VERTEX_SHADER,M),E=Fp(s,s.FRAGMENT_SHADER,w);s.attachShader(m,A),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(A)||"",L=s.getShaderInfoLog(E)||"",U=D.trim(),B=F.trim(),J=L.trim(),z=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,A,E);else{let q=kp(s,A,"vertex"),V=kp(s,E,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+q+`
`+V)}else U!==""?Vt("WebGLProgram: Program Info Log:",U):(B===""||J==="")&&(j=!1);j&&(C.diagnostics={runnable:z,programLog:U,vertexShader:{log:B,prefix:x},fragmentShader:{log:J,prefix:p}})}s.deleteShader(A),s.deleteShader(E),_=new Vr(s,m),T=vv(s,m)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,fv)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=E,this}function Nv(n){return n===Es||n===$o||n===jo}function Dv(n,t,e,i,s,r){let o=new Po,a=new Oh,c=new Set,l=[],f=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,T,P,C,D,F){let L=C.fog,U=D.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||B,J),j=u[_.type],q=i.precision;_.precision!==null&&(q=i.getMaxPrecision(_.precision),q!==_.precision&&Vt("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let V=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,et=V!==void 0?V.length:0,pt=0;U.morphAttributes.position!==void 0&&(pt=1),U.morphAttributes.normal!==void 0&&(pt=2),U.morphAttributes.color!==void 0&&(pt=3);let Nt,Y,at,ft;if(j){let yt=Oi[j];Nt=yt.vertexShader,Y=yt.fragmentShader}else{Nt=_.vertexShader,Y=_.fragmentShader;let yt=a.getVertexShaderStage(_),Jt=a.getFragmentShaderStage(_);a.update(_,yt,Jt),at=yt.id,ft=Jt.id}let Lt=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),Ft=D.isInstancedMesh===!0,Te=D.isBatchedMesh===!0,Bt=!!_.map,fe=!!_.matcap,Se=!!z,ee=Se&&z.isPMREMTexture===!0,Je=!!_.aoMap,Ce=!!_.lightMap,Bn=!!_.bumpMap&&_.wireframe===!1,be=!!_.normalMap,ii=!!_.displacementMap,Ke=!!_.emissiveMap,Sn=!!_.metalnessMap,kn=!!_.roughnessMap,Hn=_.anisotropy>0,O=_.clearcoat>0,zn=_.diffuseRoughness>0,we=_.dispersion>0,Ee=_.retroreflectivity>0,mt=_.iridescence>0,ke=_.sheen>0,kt=_.transmission>0,qt=Hn&&!!_.anisotropyMap,R=O&&!!_.clearcoatMap,v=O&&!!_.clearcoatNormalMap,k=O&&!!_.clearcoatRoughnessMap,nt=zn&&!!_.diffuseRoughnessMap,Q=mt&&!!_.iridescenceMap,ut=mt&&!!_.iridescenceThicknessMap,gt=ke&&!!_.sheenColorMap,K=ke&&!!_.sheenRoughnessMap,$=!!_.specularMap,dt=!!_.specularColorMap,Tt=!!_.specularIntensityMap,I=kt&&!!_.transmissionMap,Z=kt&&!!_.thicknessMap,it=!!_.gradientMap,lt=!!_.alphaMap,Mt=_.alphaTest>0,vt=!!_.alphaHash,Ht=!!_.extensions,st=Li;_.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(st=n.toneMapping);let Zt=ee?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Pt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:Nt,fragmentShader:Y,defines:_.defines,customVertexShaderID:at,customFragmentShaderID:ft,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:Te,batchingColor:Te&&D._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&D.instanceColor!==null,instancingMorph:Ft&&D.morphTexture!==null,outputColorSpace:Lt===null?n.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Bt,matcap:fe,envMap:Se,envMapMode:Se&&z.mapping,envMapPMREM:ee,envMapMaxLod:ee?Zt.length-1:null,envMapSize:ee?Zt[0].width:null,aoMap:Je,lightMap:Ce,bumpMap:Bn,normalMap:be,displacementMap:ii,emissiveMap:Ke,normalMapObjectSpace:be&&_.normalMapType===hp,normalMapTangentSpace:be&&_.normalMapType===gh,packedNormalMap:be&&_.normalMapType===gh&&Nv(_.normalMap.format),metalnessMap:Sn,roughnessMap:kn,anisotropy:Hn,anisotropyMap:qt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:zn,diffuseRoughnessMap:nt,dispersion:we,retroreflection:Ee,iridescence:mt,iridescenceMap:Q,iridescenceThicknessMap:ut,sheen:ke,sheenColorMap:gt,sheenRoughnessMap:K,specularMap:$,specularColorMap:dt,specularIntensityMap:Tt,transmission:kt,transmissionMap:I,thicknessMap:Z,gradientMap:it,opaque:_.transparent===!1&&_.blending===zr&&_.alphaToCoverage===!1,alphaMap:lt,alphaTest:Mt,alphaHash:vt,combine:_.combine,mapUv:Bt&&d(_.map.channel),aoMapUv:Je&&d(_.aoMap.channel),lightMapUv:Ce&&d(_.lightMap.channel),bumpMapUv:Bn&&d(_.bumpMap.channel),normalMapUv:be&&d(_.normalMap.channel),displacementMapUv:ii&&d(_.displacementMap.channel),emissiveMapUv:Ke&&d(_.emissiveMap.channel),metalnessMapUv:Sn&&d(_.metalnessMap.channel),roughnessMapUv:kn&&d(_.roughnessMap.channel),anisotropyMapUv:qt&&d(_.anisotropyMap.channel),clearcoatMapUv:R&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(_.sheenRoughnessMap.channel),specularMapUv:$&&d(_.specularMap.channel),specularColorMapUv:dt&&d(_.specularColorMap.channel),specularIntensityMapUv:Tt&&d(_.specularIntensityMap.channel),transmissionMapUv:I&&d(_.transmissionMap.channel),thicknessMapUv:Z&&d(_.thicknessMap.channel),alphaMapUv:lt&&d(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(be||Hn),vertexNormals:!!U.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Bt||lt),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||U.attributes.normal===void 0&&be===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ht,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:pt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:Bt&&_.map.isVideoTexture===!0&&jt.getTransfer(_.map.colorSpace)===ce,decodeVideoTextureEmissive:Ke&&_.emissiveMap.isVideoTexture===!0&&jt.getTransfer(_.emissiveMap.colorSpace)===ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qn,flipSided:_.side===dn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ht&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&_.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)T.push(P),T.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(T,_),g(T,_)),T.push(_.customProgramCacheKey),T.join()}function p(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function g(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let T=u[_.type],P;if(T){let C=Oi[T];P=wp.clone(C.uniforms)}else P=_.uniforms;return P}function w(_,T){let P=f.get(T);return P!==void 0?++P.usedTimes:(P=new Pv(n,T,_,s),l.push(P),f.set(T,P)),P}function A(_){if(--_.usedTimes===0){let T=l.indexOf(_);l[T]=l[l.length-1],l.pop(),f.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:M,acquireProgram:w,releaseProgram:A,releaseShaderCache:E,programs:l,dispose:b}}function Ov(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Uv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Wp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,x,p,g){let M=n[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},n[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=m,M.materialVariant=o(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=p,M.group=g),t++,M}function c(u,d,m,x,p,g,M){M.reversedDepth===!0&&(p=-p);let w=a(u,d,m,x,p,g);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):e.push(w)}function l(u,d,m,x,p,g){let M=a(u,d,m,x,p,g);m.transmission>0?i.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function f(u,d){e.length>1&&e.sort(u||Uv),i.length>1&&i.sort(d||Wp),s.length>1&&s.sort(d||Wp)}function h(){for(let u=t,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:f}}function Fv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Xp,n.set(i,[o])):s>=r.length?(o=new Xp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Bv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new re};break;case"SpotLight":e={position:new X,direction:new X,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function kv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function zv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Gv(n){let t=new Bv,e=kv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new Ae,o=new Ae;function a(l){let f=0,h=0,u=0,d=0,m=0,x=0,p=0,g=0,M=0,w=0,A=0,E=0,b=0,_=0,T=0,P=0;l.sort(zv);for(let D=0,F=l.length;D<F;D++){let L=l[D],U=L.color,B=L.intensity,J=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Es?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=U.r*B,h+=U.g*B,u+=U.b*B;else if(L.isSunLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,V=e.get(L);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[m]=V,i.sunShadowMap[m]=z;let et=q.getViewportCount();for(let pt=0;pt<et;pt++)i.sunShadowMatrix[x+pt]=q.getMatrix(pt),i.sunShadowCascade[x+pt]=q._cascadeData[pt];x+=et,m++}i.sun[d]=j,d++}else if(L.isDirectionalLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,V=e.get(L);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=L.shadow.matrix,E++}i.directional[p]=j,p++}else if(L.isSpotLight){let j=t.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(U).multiplyScalar(B),j.distance=J,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,i.spot[M]=j;let q=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,q.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[M]=q.matrix,L.castShadow){let V=e.get(L);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,i.spotShadow[M]=V,i.spotShadowMap[M]=z,_++}M++}else if(L.isRectAreaLight){let j=t.get(L);j.color.copy(U).multiplyScalar(B),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),i.rectArea[w]=j,w++}else if(L.isPointLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let q=L.shadow,V=e.get(L);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,V.shadowCameraNear=q.camera.near,V.shadowCameraFar=q.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=L.shadow.matrix,b++}i.point[g]=j,g++}else if(L.isHemisphereLight){let j=t.get(L);j.skyColor.copy(L.color).multiplyScalar(B),j.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[A]=j,A++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let C=i.hash;(C.sunLength!==d||C.directionalLength!==p||C.pointLength!==g||C.spotLength!==M||C.rectAreaLength!==w||C.hemiLength!==A||C.numSunShadows!==m||C.numDirectionalShadows!==E||C.numPointShadows!==b||C.numSpotShadows!==_||C.numSpotMaps!==T)&&(i.sun.length=d,i.directional.length=p,i.spot.length=M,i.rectArea.length=w,i.point.length=g,i.hemi.length=A,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-P,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=P,C.sunLength=d,C.directionalLength=p,C.pointLength=g,C.spotLength=M,C.rectAreaLength=w,C.hemiLength=A,C.numSunShadows=m,C.numDirectionalShadows=E,C.numPointShadows=b,C.numSpotShadows=_,C.numSpotMaps=T,i.version=Hv++)}function c(l,f){let h=0,u=0,d=0,m=0,x=0,p=0,g=f.matrixWorldInverse;for(let M=0,w=l.length;M<w;M++){let A=l[M];if(A.isSunLight){let E=i.sun[h];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(g),h++}else if(A.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(A.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(A.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(A.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(A.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(g),d++}else if(A.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:i}}function qp(n){let t=new Gv(n),e=[],i=[],s=[];function r(h){f.camera=h,e.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){i.push(h)}function c(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Vv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qp(n),t.set(s,[a])):r>=o.length?(a=new qp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}function Zv(n,t,e){let i=new Zs,s=new se,r=new se,o=new ve,a=new Rc,c=new Cc,l={},f=e.maxTextureSize,h={[bs]:dn,[dn]:bs,[qn]:qn},u=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Wv,fragmentShader:Xv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Wn;m.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xn(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wo;let g=this.type;this.render=function(b,_,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Gd&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wo);let P=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Js),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=g!==this.type;L&&_.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=b.length;U<B;U++){let J=b[U],z=J.shadow;if(z===void 0){Vt("WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let j=z.getFrameExtents();s.multiply(j),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/j.x),s.x=r.x*j.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/j.y),s.y=r.y*j.y,z.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Hr){if(J.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Rn(s.x,s.y,{format:Es,type:di,minFilter:un,magFilter:un,generateMipmaps:!1}),z.map.texture.name=J.name+".shadowMap",z.map.depthTexture=new Qi(s.x,s.y,Yn),z.map.depthTexture.name=J.name+".shadowMapDepth",z.map.depthTexture.format=Ri,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Me,z.map.depthTexture.magFilter=Me}else J.isPointLight?(z.map=new na(s.x),z.map.depthTexture=new ko(s.x,ui)):(z.map=new Rn(s.x,s.y),z.map.depthTexture=new Qi(s.x,s.y,ui)),z.map.depthTexture.name=J.name+".shadowMap",z.map.depthTexture.format=Ri,this.type===Wo?(z.map.depthTexture.compareFunction=q?_h:xh,z.map.depthTexture.minFilter=un,z.map.depthTexture.magFilter=un):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Me,z.map.depthTexture.magFilter=Me);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let V=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();J.isPointLight!==!0&&z.updateMatrices(J,T);let et=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:T.layers;for(let pt=0;pt<V;pt++){let Nt=z.getCamera(pt);if(J.isPointLight){let Y=z.camera,at=z.matrix,ft=J.distance||Y.far;ft!==Y.far&&(Y.far=ft,Y.updateProjectionMatrix()),ta.setFromMatrixPosition(J.matrixWorld),Y.position.copy(ta),Ch.copy(Y.position),Ch.add(qv[pt]),Y.up.copy(Yv[pt]),Y.lookAt(Ch),Y.updateMatrixWorld(),at.makeTranslation(-ta.x,-ta.y,-ta.z),Yp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Yp,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,pt),n.clear();else{pt===0&&(n.setRenderTarget(z.map),n.clear());let Y=z.getViewport(pt);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),F.viewport(o)}i=z.getFrustum(pt),A(_,T,Nt,J,et,this.type)}z.isPointLightShadow!==!0&&this.type===Hr&&M(z,T),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(P,C,D)};function M(b,_){let T=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Rn(s.x,s.y,{format:Es,type:di}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(_,null,T,u,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(_,null,T,d,x,null)}function w(b,_,T,P){let C=null,D=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)C=D;else if(C=T.isPointLight===!0?c:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=C.uuid,L=_.uuid,U=l[F];U===void 0&&(U={},l[F]=U);let B=U[L];B===void 0&&(B=C.clone(),U[L]=B,_.addEventListener("dispose",E)),C=B}if(C.visible=_.visible,C.wireframe=_.wireframe,P===Hr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:h[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=n.properties.get(C);F.light=T}return C}function A(b,_,T,P,C,D){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===Hr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let U=t.update(b),B=b.material;if(Array.isArray(B)){let J=U.groups;for(let z=0,j=J.length;z<j;z++){let q=J[z],V=B[q.materialIndex];if(V&&V.visible){let et=w(b,V,P,D);b.onBeforeShadow(n,b,_,T,U,et,q),n.renderBufferDirect(T,null,U,et,b,q),b.onAfterShadow(n,b,_,T,U,et,q)}}}else if(B.visible){let J=w(b,B,P,D);b.onBeforeShadow(n,b,_,T,U,J,null),n.renderBufferDirect(T,null,U,J,b,null),b.onAfterShadow(n,b,_,T,U,J,null)}}let L=b.children;for(let U=0,B=L.length;U<B;U++)A(L[U],_,T,P,C,D)}function E(b){b.target.removeEventListener("dispose",E);for(let T in l){let P=l[T],C=b.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function Jv(n,t){function e(){let I=!1,Z=new ve,it=null,lt=new ve(0,0,0,0);return{setMask:function(Mt){it!==Mt&&!I&&(n.colorMask(Mt,Mt,Mt,Mt),it=Mt)},setLocked:function(Mt){I=Mt},setClear:function(Mt,vt,Ht,st,Zt){Zt===!0&&(Mt*=st,vt*=st,Ht*=st),Z.set(Mt,vt,Ht,st),lt.equals(Z)===!1&&(n.clearColor(Mt,vt,Ht,st),lt.copy(Z))},reset:function(){I=!1,it=null,lt.set(-1,0,0,0)}}}function i(){let I=!1,Z=!1,it=null,lt=null,Mt=null;return{setReversed:function(vt){if(Z!==vt){let Ht=t.get("EXT_clip_control");vt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),Z=vt;let st=Mt;Mt=null,this.setClear(st)}},getReversed:function(){return Z},setTest:function(vt){vt?ht(n.DEPTH_TEST):Ft(n.DEPTH_TEST)},setMask:function(vt){it!==vt&&!I&&(n.depthMask(vt),it=vt)},setFunc:function(vt){if(Z&&(vt=Sp[vt]),lt!==vt){switch(vt){case uc:n.depthFunc(n.NEVER);break;case dc:n.depthFunc(n.ALWAYS);break;case pc:n.depthFunc(n.LESS);break;case Ir:n.depthFunc(n.LEQUAL);break;case mc:n.depthFunc(n.EQUAL);break;case gc:n.depthFunc(n.GEQUAL);break;case xc:n.depthFunc(n.GREATER);break;case _c:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=vt}},setLocked:function(vt){I=vt},setClear:function(vt){Mt!==vt&&(Mt=vt,Z&&(vt=1-vt),n.clearDepth(vt))},reset:function(){I=!1,it=null,lt=null,Mt=null,Z=!1}}}function s(){let I=!1,Z=null,it=null,lt=null,Mt=null,vt=null,Ht=null,st=null,Zt=null;return{setTest:function(Pt){I||(Pt?ht(n.STENCIL_TEST):Ft(n.STENCIL_TEST))},setMask:function(Pt){Z!==Pt&&!I&&(n.stencilMask(Pt),Z=Pt)},setFunc:function(Pt,yt,Jt){(it!==Pt||lt!==yt||Mt!==Jt)&&(n.stencilFunc(Pt,yt,Jt),it=Pt,lt=yt,Mt=Jt)},setOp:function(Pt,yt,Jt){(vt!==Pt||Ht!==yt||st!==Jt)&&(n.stencilOp(Pt,yt,Jt),vt=Pt,Ht=yt,st=Jt)},setLocked:function(Pt){I=Pt},setClear:function(Pt){Zt!==Pt&&(n.clearStencil(Pt),Zt=Pt)},reset:function(){I=!1,Z=null,it=null,lt=null,Mt=null,vt=null,Ht=null,st=null,Zt=null}}}let r=new e,o=new i,a=new s,c={},l=new WeakMap,f={},h={},u={},d=new WeakMap,m=[],x=null,p=!1,g=null,M=null,w=null,A=null,E=null,b=null,_=null,T=new re(0,0,0),P=0,C=!1,D=null,F=null,L=null,U=null,B=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=j>=2);let V=null,et={},pt=n.getParameter(n.SCISSOR_BOX),Nt=n.getParameter(n.VIEWPORT),Y=new ve().fromArray(pt),at=new ve().fromArray(Nt);function ft(I,Z,it,lt){let Mt=new Uint8Array(4),vt=n.createTexture();n.bindTexture(I,vt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<it;Ht++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(Z+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return vt}let Lt={};Lt[n.TEXTURE_2D]=ft(n.TEXTURE_2D,n.TEXTURE_2D,1),Lt[n.TEXTURE_CUBE_MAP]=ft(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[n.TEXTURE_2D_ARRAY]=ft(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Lt[n.TEXTURE_3D]=ft(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(n.DEPTH_TEST),o.setFunc(Ir),be(!1),ii(Yf),ht(n.CULL_FACE),Ce(Js);function ht(I){f[I]!==!0&&(n.enable(I),f[I]=!0)}function Ft(I){f[I]!==!1&&(n.disable(I),f[I]=!1)}function Te(I,Z){return I===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Z&&u[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),u[n.DRAW_FRAMEBUFFER]=Z,u[n.READ_FRAMEBUFFER]=Z,!0):u[I]===Z?!1:(n.bindFramebuffer(I,Z),u[I]=Z,!0)}function Bt(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),u[I]||null}function fe(I,Z){let it=m,lt=!1;if(I){it=d.get(Z),it===void 0&&(it=[],d.set(Z,it));let Mt=I.textures;if(it.length!==Mt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,Ht=Mt.length;vt<Ht;vt++)it[vt]=n.COLOR_ATTACHMENT0+vt;it.length=Mt.length,lt=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,lt=!0);lt&&n.drawBuffers(it)}function Se(I){return x!==I?(n.useProgram(I),x=I,!0):!1}let ee={[Ks]:n.FUNC_ADD,[Wd]:n.FUNC_SUBTRACT,[Xd]:n.FUNC_REVERSE_SUBTRACT};ee[qd]=n.MIN,ee[Yd]=n.MAX;let Je={[Zd]:n.ZERO,[Jd]:n.ONE,[Kd]:n.SRC_COLOR,[$f]:n.SRC_ALPHA,[np]:n.SRC_ALPHA_SATURATE,[tp]:n.DST_COLOR,[jd]:n.DST_ALPHA,[$d]:n.ONE_MINUS_SRC_COLOR,[jf]:n.ONE_MINUS_SRC_ALPHA,[ep]:n.ONE_MINUS_DST_COLOR,[Qd]:n.ONE_MINUS_DST_ALPHA,[ip]:n.CONSTANT_COLOR,[sp]:n.ONE_MINUS_CONSTANT_COLOR,[rp]:n.CONSTANT_ALPHA,[op]:n.ONE_MINUS_CONSTANT_ALPHA};function Ce(I,Z,it,lt,Mt,vt,Ht,st,Zt,Pt){if(I===Js){p===!0&&(Ft(n.BLEND),p=!1);return}if(p===!1&&(ht(n.BLEND),p=!0),I!==Vd){if(I!==g||Pt!==C){if((M!==Ks||E!==Ks)&&(n.blendEquation(n.FUNC_ADD),M=Ks,E=Ks),Pt)switch(I){case zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zf:n.blendFunc(n.ONE,n.ONE);break;case Jf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:zt("WebGLState: Invalid blending: ",I);break}else switch(I){case zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Jf:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kf:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",I);break}w=null,A=null,b=null,_=null,T.set(0,0,0),P=0,g=I,C=Pt}return}Mt=Mt||Z,vt=vt||it,Ht=Ht||lt,(Z!==M||Mt!==E)&&(n.blendEquationSeparate(ee[Z],ee[Mt]),M=Z,E=Mt),(it!==w||lt!==A||vt!==b||Ht!==_)&&(n.blendFuncSeparate(Je[it],Je[lt],Je[vt],Je[Ht]),w=it,A=lt,b=vt,_=Ht),(st.equals(T)===!1||Zt!==P)&&(n.blendColor(st.r,st.g,st.b,Zt),T.copy(st),P=Zt),g=I,C=!1}function Bn(I,Z){I.side===qn?Ft(n.CULL_FACE):ht(n.CULL_FACE);let it=I.side===dn;Z&&(it=!it),be(it),I.blending===zr&&I.transparent===!1?Ce(Js):Ce(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let lt=I.stencilWrite;a.setTest(lt),lt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Sn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):Ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(I){D!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),D=I)}function ii(I){I!==Hd?(ht(n.CULL_FACE),I!==F&&(I===Yf?n.cullFace(n.BACK):I===zd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ft(n.CULL_FACE),F=I}function Ke(I){I!==L&&(z&&n.lineWidth(I),L=I)}function Sn(I,Z,it){I?(ht(n.POLYGON_OFFSET_FILL),(U!==Z||B!==it)&&(U=Z,B=it,o.getReversed()&&(Z=-Z,it=-it),n.polygonOffset(Z,it))):Ft(n.POLYGON_OFFSET_FILL)}function kn(I){I?ht(n.SCISSOR_TEST):Ft(n.SCISSOR_TEST)}function Hn(I){I===void 0&&(I=n.TEXTURE0+J-1),V!==I&&(n.activeTexture(I),V=I)}function O(I,Z,it){it===void 0&&(V===null?it=n.TEXTURE0+J-1:it=V);let lt=et[it];lt===void 0&&(lt={type:void 0,texture:void 0},et[it]=lt),(lt.type!==I||lt.texture!==Z)&&(V!==it&&(n.activeTexture(it),V=it),n.bindTexture(I,Z||Lt[I]),lt.type=I,lt.texture=Z)}function zn(){let I=et[V];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function we(){try{n.compressedTexImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function Ee(){try{n.compressedTexImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function mt(){try{n.texSubImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function ke(){try{n.texSubImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function kt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function qt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function R(){try{n.texStorage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function v(){try{n.texStorage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function k(){try{n.texImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function nt(){try{n.texImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function Q(I){return h[I]!==void 0?h[I]:n.getParameter(I)}function ut(I,Z){h[I]!==Z&&(n.pixelStorei(I,Z),h[I]=Z)}function gt(I){Y.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function K(I){at.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),at.copy(I))}function $(I,Z){let it=l.get(Z);it===void 0&&(it=new WeakMap,l.set(Z,it));let lt=it.get(I);lt===void 0&&(lt=n.getUniformBlockIndex(Z,I.name),n.uniformBlockBinding(Z,lt,lt),it.set(I,lt))}function dt(I,Z,it){let Mt=l.get(Z).get(I);c[Mt]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,Mt,it),c[Mt]=it)}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},h={},V=null,et={},u={},c={},d=new WeakMap,m=[],x=null,p=!1,g=null,M=null,w=null,A=null,E=null,b=null,_=null,T=new re(0,0,0),P=0,C=!1,D=null,F=null,L=null,U=null,B=null,Y.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Ft,bindFramebuffer:Te,getBoundFramebuffer:Bt,drawBuffers:fe,useProgram:Se,setBlending:Ce,setMaterial:Bn,setFlipSided:be,setCullFace:ii,setLineWidth:Ke,setPolygonOffset:Sn,setScissorTest:kn,activeTexture:Hn,bindTexture:O,unbindTexture:zn,compressedTexImage2D:we,compressedTexImage3D:Ee,texImage2D:k,texImage3D:nt,pixelStorei:ut,getParameter:Q,updateUBOMapping:$,uniformBlockBinding:dt,texStorage2D:R,texStorage3D:v,texSubImage2D:mt,texSubImage3D:ke,compressedTexSubImage2D:kt,compressedTexSubImage3D:qt,scissor:gt,viewport:K,reset:Tt}}function Kv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new se,f=new WeakMap,h=new Set,u,d=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,v){return p?new OffscreenCanvas(R,v):Co("canvas")}function M(R,v,k){let nt=1,Q=qt(R);if((Q.width>k||Q.height>k)&&(nt=k/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ut=Math.floor(nt*Q.width),gt=Math.floor(nt*Q.height);u===void 0&&(u=g(ut,gt));let K=v?g(ut,gt):u;return K.width=ut,K.height=gt,K.getContext("2d").drawImage(R,0,0,ut,gt),Vt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ut+"x"+gt+")."),K}else return"data"in R&&Vt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function w(R){return R.type===Yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function A(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,v,k,nt,Q,ut=!1){if(R!==null){if(n[R]!==void 0)return n[R];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;nt&&(gt=t.get("EXT_texture_norm16"),gt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=v;if(v===n.RED&&(k===n.FLOAT&&(K=n.R32F),k===n.HALF_FLOAT&&(K=n.R16F),k===n.UNSIGNED_BYTE&&(K=n.R8),k===n.UNSIGNED_SHORT&&gt&&(K=gt.R16_EXT),k===n.SHORT&&gt&&(K=gt.R16_SNORM_EXT)),v===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.R8UI),k===n.UNSIGNED_SHORT&&(K=n.R16UI),k===n.UNSIGNED_INT&&(K=n.R32UI),k===n.BYTE&&(K=n.R8I),k===n.SHORT&&(K=n.R16I),k===n.INT&&(K=n.R32I)),v===n.RG&&(k===n.FLOAT&&(K=n.RG32F),k===n.HALF_FLOAT&&(K=n.RG16F),k===n.UNSIGNED_BYTE&&(K=n.RG8),k===n.UNSIGNED_SHORT&&gt&&(K=gt.RG16_EXT),k===n.SHORT&&gt&&(K=gt.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RG8UI),k===n.UNSIGNED_SHORT&&(K=n.RG16UI),k===n.UNSIGNED_INT&&(K=n.RG32UI),k===n.BYTE&&(K=n.RG8I),k===n.SHORT&&(K=n.RG16I),k===n.INT&&(K=n.RG32I)),v===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGB8UI),k===n.UNSIGNED_SHORT&&(K=n.RGB16UI),k===n.UNSIGNED_INT&&(K=n.RGB32UI),k===n.BYTE&&(K=n.RGB8I),k===n.SHORT&&(K=n.RGB16I),k===n.INT&&(K=n.RGB32I)),v===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),k===n.UNSIGNED_INT&&(K=n.RGBA32UI),k===n.BYTE&&(K=n.RGBA8I),k===n.SHORT&&(K=n.RGBA16I),k===n.INT&&(K=n.RGBA32I)),v===n.RGB&&(k===n.UNSIGNED_SHORT&&gt&&(K=gt.RGB16_EXT),k===n.SHORT&&gt&&(K=gt.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),v===n.RGBA){let $=ut?Ao:jt.getTransfer(Q);k===n.FLOAT&&(K=n.RGBA32F),k===n.HALF_FLOAT&&(K=n.RGBA16F),k===n.UNSIGNED_BYTE&&(K=$===ce?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&gt&&(K=gt.RGBA16_EXT),k===n.SHORT&&gt&&(K=gt.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(R,v){let k;return R?v===null||v===ui||v===js?k=n.DEPTH24_STENCIL8:v===Yn?k=n.DEPTH32F_STENCIL8:v===Gr&&(k=n.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ui||v===js?k=n.DEPTH_COMPONENT24:v===Yn?k=n.DEPTH_COMPONENT32F:v===Gr&&(k=n.DEPTH_COMPONENT16),k}function T(R,v){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Me&&R.minFilter!==un?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function P(R){let v=new WeakRef(R);i.get(R).__ref=v,m.add(v),x.register(R,v,v)}function C(R){let v=i.get(R).__ref;v!==void 0&&(m.delete(v),x.unregister(v))}function D(R){L(R.target)}function F(R){U(R.target)}function L(R){R.removeEventListener("dispose",D),C(R),J(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&h.delete(R)}function U(R){R.removeEventListener("dispose",F),C(R),j(R)}function B(){for(let R of m){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?U(v):L(v))}m.clear(),h.clear()}function J(R){let v=i.get(R);if(v.__webglInit===void 0)return;let k=R.source,nt=d.get(k);if(nt){let Q=nt[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(R),Object.keys(nt).length===0&&d.delete(k)}i.remove(R)}function z(R){let v=i.get(R);n.deleteTexture(v.__webglTexture);let k=R.source,nt=d.get(k);delete nt[v.__cacheKey],o.memory.textures--}function j(R){let v=i.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&L(k),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let ut=0;ut<v.__webglFramebuffer[Q].length;ut++)n.deleteFramebuffer(v.__webglFramebuffer[Q][ut]);else n.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)n.deleteFramebuffer(v.__webglFramebuffer[Q]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let nt=R.textures;for(let Q=0,ut=nt.length;Q<ut;Q++){let gt=i.get(nt[Q]);gt.__webglTexture&&(n.deleteTexture(gt.__webglTexture),o.memory.textures--),i.remove(nt[Q])}i.remove(R)}let q=0;function V(){q=0}function et(){return q}function pt(R){q=R}function Nt(){let R=q;return R>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function Y(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function at(R,v){let k=i.get(R);if(R.isVideoTexture&&ke(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let nt=R.image;if(nt===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(k,R,v);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+v)}function ft(R,v){let k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Ce(k,R,v);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+v)}function Lt(R,v){let k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Ce(k,R,v);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+v)}function ht(R,v){let k=i.get(R);if(R.version>0&&k.__version!==R.version){Bn(k,R,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+v)}let Ft={[Mc]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[vc]:n.MIRRORED_REPEAT},Te={[Me]:n.NEAREST,[zc]:n.NEAREST_MIPMAP_NEAREST,[ch]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[lp]:n.LINEAR_MIPMAP_NEAREST,[$s]:n.LINEAR_MIPMAP_LINEAR},Bt={[dp]:n.NEVER,[Mh]:n.ALWAYS,[pp]:n.LESS,[xh]:n.LEQUAL,[mp]:n.EQUAL,[_h]:n.GEQUAL,[gp]:n.GREATER,[xp]:n.NOTEQUAL};function fe(R,v){let k=v.magFilter,nt=v.minFilter;if(v.type===Yn&&v.format!==Ri&&v.format!==Ni&&t.has("OES_texture_float_linear")===!1&&((k!==Me||nt!==Me&&nt!==zc)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Me,nt=nt!==Me&&nt!==un&&v.mipmaps.length>0?zc:Me),n.texParameteri(R,n.TEXTURE_WRAP_S,Ft[v.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ft[v.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ft[v.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Te[k]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Te[nt]),v.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Bt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Me||v.minFilter!==ch&&v.minFilter!==$s||v.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Se(R,v){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",D),P(v));let nt=v.source,Q=d.get(nt);Q===void 0&&(Q={},d.set(nt,Q));let ut=Y(v);if(ut!==R.__cacheKey){Q[ut]===void 0&&(Q[ut]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Q[ut].usedTimes++;let gt=Q[R.__cacheKey];gt!==void 0&&(Q[R.__cacheKey].usedTimes--,gt.usedTimes===0&&z(v)),R.__cacheKey=ut,R.__webglTexture=Q[ut].texture}return k}function ee(R,v,k){return Math.floor(Math.floor(R/k)/v)}function Je(R,v,k,nt){let ut=R.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,k,nt,v.data);else{ut.sort((Tt,I)=>Tt.start-I.start);let gt=0;for(let Tt=1;Tt<ut.length;Tt++){let I=ut[gt],Z=ut[Tt],it=I.start+I.count,lt=ee(Z.start,v.width,4),Mt=ee(I.start,v.width,4);Z.start<=it+1&&lt===Mt&&ee(Z.start+Z.count-1,v.width,4)===lt?I.count=Math.max(I.count,Z.start+Z.count-I.start):(++gt,ut[gt]=Z)}ut.length=gt+1;let K=e.getParameter(n.UNPACK_ROW_LENGTH),$=e.getParameter(n.UNPACK_SKIP_PIXELS),dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Tt=0,I=ut.length;Tt<I;Tt++){let Z=ut[Tt],it=Math.floor(Z.start/4),lt=Math.ceil(Z.count/4),Mt=it%v.width,vt=Math.floor(it/v.width),Ht=lt,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(n.TEXTURE_2D,0,Mt,vt,Ht,st,k,nt,v.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,K),e.pixelStorei(n.UNPACK_SKIP_PIXELS,$),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt)}}function Ce(R,v,k){let nt=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(nt=n.TEXTURE_3D);let Q=Se(R,v),ut=v.source;e.bindTexture(nt,R.__webglTexture,n.TEXTURE0+k);let gt=i.get(ut);if(ut.version!==gt.__version||Q===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let st=jt.getPrimaries(jt.workingColorSpace),Zt=v.colorSpace===es?null:jt.getPrimaries(v.colorSpace),Pt=v.colorSpace===es||st===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let $=M(v.image,!1,s.maxTextureSize);$=kt(v,$);let dt=r.convert(v.format,v.colorSpace),Tt=r.convert(v.type),I=b(v.internalFormat,dt,Tt,v.normalized,v.colorSpace,v.isVideoTexture);fe(nt,v);let Z,it=v.mipmaps,lt=v.isVideoTexture!==!0,Mt=gt.__version===void 0||Q===!0,vt=ut.dataReady,Ht=T(v,$);if(v.isDepthTexture)I=_(v.format===Ni,v.type),Mt&&(lt?e.texStorage2D(n.TEXTURE_2D,1,I,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,I,$.width,$.height,0,dt,Tt,null));else if(v.isDataTexture)if(it.length>0){lt&&Mt&&e.texStorage2D(n.TEXTURE_2D,Ht,I,it[0].width,it[0].height);for(let st=0,Zt=it.length;st<Zt;st++)Z=it[st],lt?vt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Z.width,Z.height,dt,Tt,Z.data):e.texImage2D(n.TEXTURE_2D,st,I,Z.width,Z.height,0,dt,Tt,Z.data);v.generateMipmaps=!1}else lt?(Mt&&e.texStorage2D(n.TEXTURE_2D,Ht,I,$.width,$.height),vt&&Je(v,$,dt,Tt)):e.texImage2D(n.TEXTURE_2D,0,I,$.width,$.height,0,dt,Tt,$.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){lt&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ht,I,it[0].width,it[0].height,$.depth);for(let st=0,Zt=it.length;st<Zt;st++)if(Z=it[st],v.format!==Pn)if(dt!==null)if(lt){if(vt)if(v.layerUpdates.size>0){let Pt=Th(Z.width,Z.height,v.format,v.type);for(let yt of v.layerUpdates){let Jt=Z.data.subarray(yt*Pt/Z.data.BYTES_PER_ELEMENT,(yt+1)*Pt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,yt,Z.width,Z.height,1,dt,Jt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,$.depth,dt,Z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,I,Z.width,Z.height,$.depth,0,Z.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,$.depth,dt,Tt,Z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,I,Z.width,Z.height,$.depth,0,dt,Tt,Z.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{lt&&Mt&&e.texStorage2D(n.TEXTURE_2D,Ht,I,it[0].width,it[0].height);for(let st=0,Zt=it.length;st<Zt;st++)Z=it[st],v.format!==Pn?dt!==null?lt?vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,Z.width,Z.height,dt,Z.data):e.compressedTexImage2D(n.TEXTURE_2D,st,I,Z.width,Z.height,0,Z.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?vt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Z.width,Z.height,dt,Tt,Z.data):e.texImage2D(n.TEXTURE_2D,st,I,Z.width,Z.height,0,dt,Tt,Z.data)}else if(v.isDataArrayTexture)if(lt){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ht,I,$.width,$.height,$.depth),vt)if(v.layerUpdates.size>0){let st=Th($.width,$.height,v.format,v.type);for(let Zt of v.layerUpdates){let Pt=$.data.subarray(Zt*st/$.data.BYTES_PER_ELEMENT,(Zt+1)*st/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Zt,$.width,$.height,1,dt,Tt,Pt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,dt,Tt,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,$.width,$.height,$.depth,0,dt,Tt,$.data);else if(v.isData3DTexture)lt?(Mt&&e.texStorage3D(n.TEXTURE_3D,Ht,I,$.width,$.height,$.depth),vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,dt,Tt,$.data)):e.texImage3D(n.TEXTURE_3D,0,I,$.width,$.height,$.depth,0,dt,Tt,$.data);else if(v.isFramebufferTexture){if(Mt)if(lt)e.texStorage2D(n.TEXTURE_2D,Ht,I,$.width,$.height);else{let st=$.width,Zt=$.height;for(let Pt=0;Pt<Ht;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,I,st,Zt,0,dt,Tt,null),st>>=1,Zt>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let st=n.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==st){st.appendChild($),h.add(v),st.onpaint=Jt=>{let Oe=Jt.changedElements;for(let si of h)Oe.includes(si.image)&&(si.needsUpdate=!0)},st.requestPaint();return}let Zt;try{Zt=st.getElementImageDefaultSize($)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;st.requestPaint();return}let Pt=Math.ceil(Zt.width),yt=Math.ceil(Zt.height);if(Pt===0||yt===0)return;(Mt||R.__width!==Pt||R.__height!==yt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pt,yt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Pt,R.__height=yt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:Pt,height:yt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(lt&&Mt){let st=qt(it[0]);e.texStorage2D(n.TEXTURE_2D,Ht,I,st.width,st.height)}for(let st=0,Zt=it.length;st<Zt;st++)Z=it[st],lt?vt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,dt,Tt,Z):e.texImage2D(n.TEXTURE_2D,st,I,dt,Tt,Z);v.generateMipmaps=!1}else if(lt){if(Mt){let st=qt($);e.texStorage2D(n.TEXTURE_2D,Ht,I,st.width,st.height)}vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Tt,$)}else e.texImage2D(n.TEXTURE_2D,0,I,dt,Tt,$);w(v)&&v.mipmapsAutoUpdate===!0&&A(nt),gt.__version=ut.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Bn(R,v,k){if(v.image.length!==6)return;let nt=Se(R,v),Q=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+k);let ut=i.get(Q);if(Q.version!==ut.__version||nt===!0){e.activeTexture(n.TEXTURE0+k);let gt=jt.getPrimaries(jt.workingColorSpace),K=v.colorSpace===es?null:jt.getPrimaries(v.colorSpace),$=v.colorSpace===es||gt===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let dt=v.isCompressedTexture||v.image[0].isCompressedTexture,Tt=v.image[0]&&v.image[0].isDataTexture,I=[];for(let yt=0;yt<6;yt++)!dt&&!Tt?I[yt]=M(v.image[yt],!0,s.maxCubemapSize):I[yt]=Tt?v.image[yt].image:v.image[yt],I[yt]=kt(v,I[yt]);let Z=I[0],it=r.convert(v.format,v.colorSpace),lt=r.convert(v.type),Mt=b(v.internalFormat,it,lt,v.normalized,v.colorSpace),vt=v.isVideoTexture!==!0,Ht=ut.__version===void 0||nt===!0,st=Q.dataReady,Zt=T(v,Z);fe(n.TEXTURE_CUBE_MAP,v);let Pt;if(v.isDepthTexture){if(Mt=_(v.format===Ni,v.type),Ht)if(vt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Mt,Z.width,Z.height);else for(let yt=0;yt<6;yt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Mt,Z.width,Z.height,0,it,lt,null)}else if(dt){vt&&Ht&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,Mt,Z.width,Z.height);for(let yt=0;yt<6;yt++){Pt=I[yt].mipmaps;for(let Jt=0;Jt<Pt.length;Jt++){let Oe=Pt[Jt];v.format!==Pn?it!==null?vt?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt,0,0,Oe.width,Oe.height,it,Oe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt,Mt,Oe.width,Oe.height,0,Oe.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt,0,0,Oe.width,Oe.height,it,lt,Oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt,Mt,Oe.width,Oe.height,0,it,lt,Oe.data)}}}else{if(Pt=v.mipmaps,vt&&Ht){Pt.length>0&&Zt++;let yt=qt(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,Mt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Tt){vt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,I[yt].width,I[yt].height,it,lt,I[yt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Mt,I[yt].width,I[yt].height,0,it,lt,I[yt].data);for(let Jt=0;Jt<Pt.length;Jt++){let si=Pt[Jt].image[yt].image;vt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt+1,0,0,si.width,si.height,it,lt,si.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt+1,Mt,si.width,si.height,0,it,lt,si.data)}}else{vt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,it,lt,I[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Mt,it,lt,I[yt]);for(let Jt=0;Jt<Pt.length;Jt++){let Oe=Pt[Jt];vt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt+1,0,0,it,lt,Oe.image[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt+1,Mt,it,lt,Oe.image[yt])}}}w(v)&&v.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),ut.__version=Q.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function be(R,v,k,nt,Q,ut){let gt=r.convert(k.format,k.colorSpace),K=r.convert(k.type),$=b(k.internalFormat,gt,K,k.normalized,k.colorSpace),dt=i.get(v),Tt=i.get(k);if(Tt.__renderTarget=v,!dt.__hasExternalTextures){let I=Math.max(1,v.width>>ut),Z=Math.max(1,v.height>>ut);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,ut,$,I,Z,v.depth,0,gt,K,null):e.texImage2D(Q,ut,$,I,Z,0,gt,K,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),mt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,Q,Tt.__webglTexture,0,Ee(v)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,Q,Tt.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ii(R,v,k){if(n.bindRenderbuffer(n.RENDERBUFFER,R),v.depthBuffer){let nt=v.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,ut=_(v.stencilBuffer,Q),gt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;mt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(v),ut,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(v),ut,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ut,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,R)}else{let nt=v.textures;for(let Q=0;Q<nt.length;Q++){let ut=nt[Q],gt=r.convert(ut.format,ut.colorSpace),K=r.convert(ut.type),$=b(ut.internalFormat,gt,K,ut.normalized,ut.colorSpace);mt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(v),$,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(v),$,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,$,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ke(R,v,k){let nt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(v.depthTexture);Q.__renderTarget=v;let ut=nt?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||ut.width!==v.width||ut.height!==v.height)&&(ut.width=v.width,ut.height=v.height,v.depthTexture.needsUpdate=!0),nt?ht(v.depthTexture,0):at(v.depthTexture,0);let gt=Q.__webglTexture,K=Ee(v),$=nt?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,dt=v.depthTexture.format===Ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ri)mt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,$,gt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,dt,$,gt,0);else if(v.depthTexture.format===Ni)mt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,$,gt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,dt,$,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Sn(R){let v=i.get(R),k=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let nt=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),nt){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=nt}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let nt=0;nt<6;nt++)Ke(v.__webglFramebuffer[nt],R,nt);else R.texture.mipmaps.length>0?Ke(v.__webglFramebuffer[0],R,0):Ke(v.__webglFramebuffer,R,0);else if(k){v.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[nt]),v.__webglDepthbuffer[nt]===void 0)v.__webglDepthbuffer[nt]=n.createRenderbuffer(),ii(v.__webglDepthbuffer[nt],R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=v.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ut)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ii(v.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function kn(R,v,k){let nt=i.get(R);v!==void 0&&be(nt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Sn(R)}function Hn(R){let v=R.texture,k=i.get(R),nt=i.get(v);R.addEventListener("dispose",F),P(R);let Q=R.textures,ut=R.isWebGLCubeRenderTarget===!0,gt=Q.length>1;if(gt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=v.version,o.memory.textures++),ut){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(v.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let $=0;$<v.mipmaps.length;$++)k.__webglFramebuffer[K][$]=n.createFramebuffer()}else k.__webglFramebuffer[K]=n.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<v.mipmaps.length;K++)k.__webglFramebuffer[K]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(gt)for(let K=0,$=Q.length;K<$;K++){let dt=i.get(Q[K]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&mt(R)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let $=Q[K];k.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let dt=r.convert($.format,$.colorSpace),Tt=r.convert($.type),I=b($.internalFormat,dt,Tt,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),Z=Ee(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,I,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,k.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ii(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),fe(n.TEXTURE_CUBE_MAP,v);for(let K=0;K<6;K++)if(v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)be(k.__webglFramebuffer[K][$],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else be(k.__webglFramebuffer[K],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);w(v)?A(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let K=0,$=Q.length;K<$;K++){let dt=Q[K],Tt=i.get(dt),I=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,Tt.__webglTexture),fe(I,dt),be(k.__webglFramebuffer,R,dt,n.COLOR_ATTACHMENT0+K,I,0),w(dt)&&A(I)}e.unbindTexture()}else{let K=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,nt.__webglTexture),fe(K,v),v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)be(k.__webglFramebuffer[$],R,v,n.COLOR_ATTACHMENT0,K,$);else be(k.__webglFramebuffer,R,v,n.COLOR_ATTACHMENT0,K,0);w(v)?A(K):v.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Sn(R)}function O(R){let v=R.textures;for(let k=0,nt=v.length;k<nt;k++){let Q=v[k];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let ut=E(R),gt=i.get(Q).__webglTexture;e.bindTexture(ut,gt),A(ut),e.unbindTexture()}}}let zn=[];function we(R){if(R.samples>0){if(mt(R)===!1){let v=R.textures,k=R.width,nt=R.height,Q=n.COLOR_BUFFER_BIT,ut=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(R),K=v.length>1;if(K)for(let dt=0;dt<v.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let dt=0;dt<v.length;dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let Tt=i.get(v[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,k,nt,0,0,k,nt,Q,n.NEAREST),c===!0&&(zn.length=0,zn.push(n.COLOR_ATTACHMENT0+dt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&zn.push(ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let dt=0;dt<v.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let Tt=i.get(v[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let v=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Ee(R){return Math.min(s.maxSamples,R.samples)}function mt(R){let v=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ke(R){let v=o.render.frame;f.get(R)!==v&&(f.set(R,v),R.update())}function kt(R,v){let k=R.colorSpace,nt=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==qs&&k!==es&&(jt.getTransfer(k)===ce?(nt!==Pn||Q!==In)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",k)),v}function qt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Nt,this.resetTextureUnits=V,this.getTextureUnits=et,this.setTextureUnits=pt,this.setTexture2D=at,this.setTexture2DArray=ft,this.setTexture3D=Lt,this.setTextureCube=ht,this.rebindTextures=kn,this.setupRenderTarget=Hn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Sn,this.setupFrameBufferTexture=be,this.useMultisampledRTT=mt,this.dispose=B}function $v(n,t){function e(i,s=es){let r,o=jt.getTransfer(s);if(i===In)return n.UNSIGNED_BYTE;if(i===Vc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lh)return n.BYTE;if(i===fh)return n.SHORT;if(i===Gr)return n.UNSIGNED_SHORT;if(i===Gc)return n.INT;if(i===ui)return n.UNSIGNED_INT;if(i===Yn)return n.FLOAT;if(i===di)return n.HALF_FLOAT;if(i===dh)return n.ALPHA;if(i===ph)return n.RGB;if(i===Pn)return n.RGBA;if(i===Ri)return n.DEPTH_COMPONENT;if(i===Ni)return n.DEPTH_STENCIL;if(i===mh)return n.RED;if(i===Xc)return n.RED_INTEGER;if(i===Es)return n.RG;if(i===qc)return n.RG_INTEGER;if(i===Yc)return n.RGBA_INTEGER;if(i===Yo||i===Zo||i===Jo||i===Ko)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zc||i===Jc||i===Kc||i===$c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jc||i===Qc||i===tl||i===el||i===nl||i===$o||i===il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jc||i===Qc)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===el)return r.COMPRESSED_R11_EAC;if(i===nl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$o)return r.COMPRESSED_RG11_EAC;if(i===il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sl||i===rl||i===ol||i===al||i===cl||i===ll||i===fl||i===hl||i===ul||i===dl||i===pl||i===ml||i===gl||i===xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ol)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===al)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ll)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ul)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ml)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_l||i===Ml||i===vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_l)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yl||i===Sl||i===jo||i===bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function ey(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,bh(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,M,w,A){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),f(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,A)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,M,w):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===dn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===dn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let M=t.get(g),w=M.envMap,A=M.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(A)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(s0),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,M,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=w*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function f(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,M){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===dn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let M=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ny(n,t,e,i){let s={},r={};function o(M,w){let A=w.program;i.uniformBlockBinding(M,A,s[M.id])}function a(M,w){let A=s[M.id];A===void 0&&(m(M),A=c(M),s[M.id]=A,M.addEventListener("dispose",p));let E=w.program;i.updateUBOMapping(M,E);let b=t.render.frame;r[M.id]!==b&&(l(M),r[M.id]=b)}function c(M){let w=n.createBuffer(),A=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,A,E),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(M){let w=s[M.id],A=M.uniforms,E=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,_=A.length;b<_;b++){let T=A[b];if(Array.isArray(T))for(let P=0,C=T.length;P<C;P++)f(T[P],b,P,E);else f(T,b,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,w,A,E){if(u(M,w,A,E)===!0){let b=M.__offset,_=M.value;if(Array.isArray(_)){let T=0;for(let P=0;P<_.length;P++){let C=_[P],D=x(C,!0);h(C,M.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,M.__data)}}function h(M,w,A){typeof M=="number"||typeof M=="boolean"?w[A]=M:M.isMatrix3?(w[A]=M.elements[0],w[A+1]=M.elements[1],w[A+2]=M.elements[2],w[A+3]=0,w[A+4]=M.elements[3],w[A+5]=M.elements[4],w[A+6]=M.elements[5],w[A+7]=0,w[A+8]=M.elements[6],w[A+9]=M.elements[7],w[A+10]=M.elements[8],w[A+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-A),A):M.toArray(w,A)}function u(M,w,A,E){let b=M.value,_=w+"_"+A;if(Array.isArray(b)){E[_]===void 0&&(E[_]=[]);let T=E[_],P=!1;for(let C=0;C<b.length;C++)d(b[C],T,C)===!0&&(P=!0);return P}return d(b,E,_)}function d(M,w,A){if(w[A]===void 0)return typeof M=="number"||typeof M=="boolean"?w[A]=M:ArrayBuffer.isView(M)?w[A]=M.slice():w[A]=M.clone(),!0;{let E=w[A];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return w[A]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function m(M){let w=M.uniforms,A=0,E=16;for(let _=0,T=w.length;_<T;_++){let P=Array.isArray(w[_])?w[_]:[w[_]];for(let C=0,D=P.length;C<D;C++){let F=P[C],L=Array.isArray(F.value)?F.value:[F.value],U=Array.isArray(w[_])||Array.isArray(F.value),B=A;for(let z=0,j=L.length;z<j;z++){let q=L[z],V=x(q,U),et=A%E,pt=et%V.boundary,Nt=et+pt;A+=pt,Nt!==0&&E-Nt<V.storage&&(A+=E-Nt),z===0&&(B=A),A+=V.storage}let J=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new J((A-B)/Float32Array.BYTES_PER_ELEMENT),F.__offset=B}}let b=A%E;return b>0&&(A+=E-b),M.__size=A,M.__cache={},this}function x(M,w){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=16,A.storage=48):M.isMatrix4?(A.boundary=16,A.storage=64):M.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function p(M){let w=M.target;w.removeEventListener("dispose",p),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}function sy(){return Di===null&&(Di=new Or(iy,16,16,Es,di),Di.name="DFG_LUT",Di.minFilter=un,Di.magFilter=un,Di.wrapS=Ti,Di.wrapT=Ti,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var _1,M1,v1,y1,S1,b1,w1,E1,T1,A1,R1,C1,I1,P1,L1,N1,D1,O1,U1,F1,B1,k1,H1,z1,G1,V1,W1,X1,q1,Y1,Z1,J1,K1,$1,j1,Q1,tx,ex,nx,ix,sx,rx,ox,ax,cx,lx,fx,hx,ux,dx,px,mx,gx,xx,_x,Mx,vx,yx,Sx,bx,wx,Ex,Tx,Ax,Rx,Cx,Ix,Px,Lx,Nx,Dx,Ox,Ux,Fx,Bx,kx,Hx,zx,Gx,Vx,Wx,Xx,qx,Yx,Zx,Jx,Kx,$x,jx,Qx,t_,e_,n_,i_,s_,r_,o_,a_,c_,l_,f_,h_,u_,d_,p_,m_,g_,x_,__,M_,v_,y_,S_,b_,w_,E_,T_,A_,R_,C_,I_,P_,L_,N_,D_,O_,U_,F_,B_,k_,H_,z_,G_,V_,W_,X_,q_,Y_,Z_,J_,K_,Kt,na,Al,$_,Cp,j_,Ih,St,Oi,El,tM,Jp,Ip,oM,aM,Kp,$p,cM,lM,fM,Cl,yM,jp,Qp,t0,e0,n0,i0,Pp,Lp,Np,Dp,Op,Ph,Lh,Nh,Rh,Vr,fv,hv,Bp,mv,Tl,yv,bv,Ev,Av,Cv,Lv,Oh,Uh,Hv,Wv,Xv,qv,Yv,Yp,ta,Ch,jv,Qv,Fh,Bh,ty,s0,iy,Di,Il,kh=ge(()=>{Ah();Ah();_1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M1=`#ifdef USE_ALPHAHASH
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
#endif`,v1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,E1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T1=`#ifdef USE_BATCHING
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
#endif`,A1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P1=`#ifdef USE_IRIDESCENCE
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
#endif`,L1=`#ifdef USE_BUMPMAP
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
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,B1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,k1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,z1=`#define PI 3.141592653589793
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
} // validated`,G1=`vec3 transformedNormal = objectNormal;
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
#endif`,V1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$1=`#ifdef USE_ENVMAP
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
#endif`,j1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q1=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,px=`PhysicalMaterial material;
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
#endif`,mx=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,gx=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,_x=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ax=`#if defined( USE_POINTS_UV )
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
#endif`,Rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ix=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Px=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`#ifdef USE_MORPHTARGETS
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
#endif`,Dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hx=`#ifdef USE_NORMALMAP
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
#endif`,zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n_=`float getShadowMask() {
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
}`,i_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,r_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o_=`#ifdef USE_SKINNING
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
#endif`,a_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,__=`uniform sampler2D t2D;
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`#include <common>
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
}`,w_=`#if DEPTH_PACKING == 3200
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
}`,E_=`#define DISTANCE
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
}`,T_=`#define DISTANCE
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`uniform float scale;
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
}`,I_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,L_=`uniform vec3 diffuse;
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
}`,N_=`#define LAMBERT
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
}`,D_=`#define LAMBERT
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
}`,O_=`#define MATCAP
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
}`,U_=`#define MATCAP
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
}`,F_=`#define NORMAL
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
}`,B_=`#define NORMAL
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
}`,k_=`#define PHONG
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
}`,H_=`#define PHONG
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
}`,z_=`#define STANDARD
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
}`,G_=`#define STANDARD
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
}`,V_=`#define TOON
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
}`,W_=`#define TOON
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
}`,X_=`uniform float size;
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
}`,q_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,Z_=`uniform vec3 color;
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
}`,J_=`uniform float rotation;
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
}`,K_=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:_1,alphahash_pars_fragment:M1,alphamap_fragment:v1,alphamap_pars_fragment:y1,alphatest_fragment:S1,alphatest_pars_fragment:b1,aomap_fragment:w1,aomap_pars_fragment:E1,batching_pars_vertex:T1,batching_vertex:A1,begin_vertex:R1,beginnormal_vertex:C1,bsdfs:I1,iridescence_fragment:P1,bumpmap_pars_fragment:L1,clipping_planes_fragment:N1,clipping_planes_pars_fragment:D1,clipping_planes_pars_vertex:O1,clipping_planes_vertex:U1,color_fragment:F1,color_pars_fragment:B1,color_pars_vertex:k1,color_vertex:H1,common:z1,defaultnormal_vertex:G1,displacementmap_pars_vertex:V1,displacementmap_vertex:W1,emissivemap_fragment:X1,emissivemap_pars_fragment:q1,colorspace_fragment:Y1,colorspace_pars_fragment:Z1,envmap_fragment:J1,envmap_common_pars_fragment:K1,envmap_pars_fragment:$1,envmap_pars_vertex:j1,envmap_physical_pars_fragment:lx,envmap_vertex:Q1,fog_vertex:tx,fog_pars_vertex:ex,fog_fragment:nx,fog_pars_fragment:ix,gradientmap_pars_fragment:sx,lightmap_pars_fragment:rx,lights_lambert_fragment:ox,lights_lambert_pars_fragment:ax,lights_pars_begin:cx,lights_toon_fragment:fx,lights_toon_pars_fragment:hx,lights_phong_fragment:ux,lights_phong_pars_fragment:dx,lights_physical_fragment:px,lights_physical_pars_fragment:mx,lights_fragment_begin:gx,lights_fragment_maps:xx,lights_fragment_end:_x,lightprobes_pars_fragment:Mx,logdepthbuf_fragment:vx,logdepthbuf_pars_fragment:yx,logdepthbuf_pars_vertex:Sx,logdepthbuf_vertex:bx,map_fragment:wx,map_pars_fragment:Ex,map_particle_fragment:Tx,map_particle_pars_fragment:Ax,metalnessmap_fragment:Rx,metalnessmap_pars_fragment:Cx,morphinstance_vertex:Ix,morphcolor_vertex:Px,morphnormal_vertex:Lx,morphtarget_pars_vertex:Nx,morphtarget_vertex:Dx,normal_fragment_begin:Ox,normal_fragment_maps:Ux,normal_pars_fragment:Fx,normal_pars_vertex:Bx,normal_vertex:kx,normalmap_pars_fragment:Hx,clearcoat_normal_fragment_begin:zx,clearcoat_normal_fragment_maps:Gx,clearcoat_pars_fragment:Vx,iridescence_pars_fragment:Wx,opaque_fragment:Xx,packing:qx,premultiplied_alpha_fragment:Yx,project_vertex:Zx,dithering_fragment:Jx,dithering_pars_fragment:Kx,roughnessmap_fragment:$x,roughnessmap_pars_fragment:jx,shadowmap_pars_fragment:Qx,shadowmap_pars_vertex:t_,shadowmap_vertex:e_,shadowmask_pars_fragment:n_,skinbase_vertex:i_,skinning_pars_vertex:s_,skinning_vertex:r_,skinnormal_vertex:o_,specularmap_fragment:a_,specularmap_pars_fragment:c_,tonemapping_fragment:l_,tonemapping_pars_fragment:f_,transmission_fragment:h_,transmission_pars_fragment:u_,uv_pars_fragment:d_,uv_pars_vertex:p_,uv_vertex:m_,worldpos_vertex:g_,background_vert:x_,background_frag:__,backgroundCube_vert:M_,backgroundCube_frag:v_,cube_vert:y_,cube_frag:S_,depth_vert:b_,depth_frag:w_,distance_vert:E_,distance_frag:T_,equirect_vert:A_,equirect_frag:R_,linedashed_vert:C_,linedashed_frag:I_,meshbasic_vert:P_,meshbasic_frag:L_,meshlambert_vert:N_,meshlambert_frag:D_,meshmatcap_vert:O_,meshmatcap_frag:U_,meshnormal_vert:F_,meshnormal_frag:B_,meshphong_vert:k_,meshphong_frag:H_,meshphysical_vert:z_,meshphysical_frag:G_,meshtoon_vert:V_,meshtoon_frag:W_,points_vert:X_,points_frag:q_,shadow_vert:Y_,shadow_frag:Z_,sprite_vert:J_,sprite_frag:K_},na=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Bo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fr(5,5,5),r=new Pi({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:Js});r.uniforms.tEquirect.value=e;let o=new Xn(s,r),a=e.minFilter;return e.minFilter===$s&&(e.minFilter=un),new kr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Al=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new kr(1,10,null),this._boxMesh=new Xn(new Fr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ts||t.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ap(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ap(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};$_=256,Cp=256,j_=512,Ih=class{constructor(t){this._cubeMapGenerator=new Al(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(wl(6/r),16),$_),a=Math.min(2*o,Cp),c=2/a,l=2/o,f=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Rl(o,!1,!1),i.texture.minFilter=un);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Q_());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ts||t.mapping===ws?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(wl(s),Cp),j_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};St={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Oi={basic:{uniforms:on([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:on([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:on([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:on([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:on([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new re(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:on([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:on([St.points,St.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:on([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:on([St.common,St.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:on([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:on([St.sprite,St.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:on([St.common,St.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:on([St.lights,St.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Oi.physical={uniforms:on([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};El={r:0,b:0,g:0},tM=new Ae,Jp=new Xt;Jp.set(-1,0,0,0,1,0,0,0,1);Ip=256,oM=3,aM=20,Kp=256,$p=16,cM=3,lM=new X,fM=new re,Cl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Al(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=lM}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(fM));let p=new kr(i,s,f);return p.position.copy(a),p.update(c,t),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=m,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ip,wl(t))}_fromTexture(t,e){t.mapping===ts||t.mapping===ws?this._setSize(t.image.length===0?Ip:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Rl(t,!1,!1),i=Math.log2(t)-oM;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hM(),this._integrationMaterial=uM());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$p);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-cM)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Kp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};yM={[th]:"LINEAR_TONE_MAPPING",[eh]:"REINHARD_TONE_MAPPING",[nh]:"CINEON_TONE_MAPPING",[ih]:"ACES_FILMIC_TONE_MAPPING",[rh]:"AGX_TONE_MAPPING",[oh]:"NEUTRAL_TONE_MAPPING",[sh]:"CUSTOM_TONE_MAPPING"};jp=new xn,Qp=new Qi(1,1),t0=new ko(1),e0=new Io,n0=new Ec,i0=new Bo,Pp=[],Lp=[],Np=new Float32Array(16),Dp=new Float32Array(9),Op=new Float32Array(4);Ph=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=GM(e.type)}},Lh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cv(e.type)}},Nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Rh=/(\w+)(\])?(\[|\.)?/g;Vr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);lv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};fv=37297,hv=0;Bp=new Xt;mv={[th]:"Linear",[eh]:"Reinhard",[nh]:"Cineon",[ih]:"ACESFilmic",[rh]:"AgX",[oh]:"Neutral",[sh]:"Custom"};Tl=new X;yv=/^[ \t]*#include +<([\w\d./]+)>/gm;bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Ev={[Wo]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};Av={[ws]:"ENVMAP_MODE_REFRACTION"};Cv={[Qf]:"ENVMAP_BLENDING_MULTIPLY",[ap]:"ENVMAP_BLENDING_MIX",[cp]:"ENVMAP_BLENDING_ADD"};Lv=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Uh(t),e.set(t,i)),i}},Uh=class{constructor(t){this.id=Lv++,this.code=t,this.usedTimes=0}};Hv=0;Wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,qv=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Yv=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Yp=new Ae,ta=new X,Ch=new X;jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qv=`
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

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Pi({vertexShader:jv,fragmentShader:Qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xn(new zo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends Ci{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,u=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new Fh,g={},M=e.getContextAttributes(),w=null,A=null,E=[],b=[],_=new se,T=null,P=null,C=new Tn;C.viewport=new ve;let D=new Tn;D.viewport=new ve;let F=[C,D],L=new Hc,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let at=E[Y];return at===void 0&&(at=new Nr,E[Y]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Y){let at=E[Y];return at===void 0&&(at=new Nr,E[Y]=at),at.getGripSpace()},this.getHand=function(Y){let at=E[Y];return at===void 0&&(at=new Nr,E[Y]=at),at.getHandSpace()};function J(Y){let at=b.indexOf(Y.inputSource);if(at===-1)return;let ft=E[at];ft!==void 0&&(ft.update(Y.inputSource,Y.frame,l||o),ft.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let Y=0;Y<E.length;Y++){let at=b[Y];at!==null&&(b[Y]=null,E[Y].disconnect(at))}U=null,B=null,p.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(w),d=null,u=null,h=null,s=null,A=null,Nt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Lt=null,ht=null;M.depth&&(ht=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=M.stencil?Ni:Ri,Lt=M.stencil?js:ui);let Ft={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new Rn(u.textureWidth,u.textureHeight,{format:Pn,type:In,depthTexture:new Qi(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ft={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new Rn(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Nt.setContext(s),Nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(Y){for(let at=0;at<Y.removed.length;at++){let ft=Y.removed[at],Lt=b.indexOf(ft);Lt>=0&&(b[Lt]=null,E[Lt].disconnect(ft))}for(let at=0;at<Y.added.length;at++){let ft=Y.added[at],Lt=b.indexOf(ft);if(Lt===-1){for(let Ft=0;Ft<E.length;Ft++)if(Ft>=b.length){b.push(ft),Lt=Ft;break}else if(b[Ft]===null){b[Ft]=ft,Lt=Ft;break}if(Lt===-1)break}let ht=E[Lt];ht&&ht.connect(ft)}}function q(Y,at){at===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(at.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let at=Y.near,ft=Y.far;p.texture!==null&&(p.depthNear>0&&(at=p.depthNear),p.depthFar>0&&(ft=p.depthFar)),L.near=D.near=C.near=at,L.far=D.far=C.far=ft,(U!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,B=L.far),L.layers.mask=Y.layers.mask|6,C.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let Lt=Y.parent,ht=L.cameras;q(L,Lt);for(let Ft=0;Ft<ht.length;Ft++)q(ht[Ft],Lt);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),V(Y,L,Lt)};function V(Y,at,ft){ft===null?Y.matrix.copy(at.matrixWorld):(Y.matrix.copy(ft.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(at.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Sc*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(Y){return g[Y]};let et=null;function pt(Y,at){if(f=at.getViewerPose(l||o),m=at,f!==null){let ft=f.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let Lt=!1;ft.length!==L.cameras.length&&(L.cameras.length=0,Lt=!0);for(let Bt=0;Bt<ft.length;Bt++){let fe=ft[Bt],Se=null;if(d!==null)Se=d.getViewport(fe);else{let Je=h.getViewSubImage(u,fe);Se=Je.viewport,Bt===0&&(t.setRenderTargetTextures(A,Je.colorTexture,Je.depthStencilTexture),t.setRenderTarget(A))}let ee=F[Bt];ee===void 0&&(ee=new Tn,ee.layers.enable(Bt),ee.viewport=new ve,F[Bt]=ee),ee.matrix.fromArray(fe.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(fe.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Se.x,Se.y,Se.width,Se.height),Bt===0&&(L.matrix.copy(ee.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Lt===!0&&L.cameras.push(ee)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let Bt=h.getDepthInformation(ft[0]);Bt&&Bt.isValid&&Bt.texture&&p.init(Bt,s.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let Bt=0;Bt<ft.length;Bt++){let fe=ft[Bt].camera;if(fe){let Se=g[fe];Se||(Se=new Ho,g[fe]=Se);let ee=h.getCameraImage(fe);Se.sourceTexture=ee}}}}for(let ft=0;ft<E.length;ft++){let Lt=b[ft],ht=E[ft];Lt!==null&&ht!==void 0&&ht.update(Lt,at,l||o)}et&&et(Y,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),m=null}let Nt=new Zp;Nt.setAnimationLoop(pt),this.setAnimationLoop=function(Y){et=Y},this.dispose=function(){}}},ty=new Ae,s0=new Xt;s0.set(-1,0,0,0,1,0,0,0,1);iy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;Il=class{constructor(t={}){let{canvas:e=Mp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=In}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let x=d,p=new Set([Yc,qc,Xc]),g=new Set([In,ui,Gr,js,Vc,Wc]),M=new Uint32Array(4),w=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,_=[],T=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,F=null,L=null,U=null,B=null;this._outputColorSpace=En;let J=0,z=0,j=null,q=-1,V=null,et=new ve,pt=new ve,Nt=null,Y=new re(0),at=0,ft=e.width,Lt=e.height,ht=1,Ft=null,Te=null,Bt=new ve(0,0,ft,Lt),fe=new ve(0,0,ft,Lt),Se=!1,ee=new Zs,Je=new Tc,Ce=!1,Bn=!1,be=new Ae,ii=new X,Ke=new ve,Sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kn=!1;function Hn(){return j===null?ht:1}let O=i;function zn(y,N){return e.getContext(y,N)}let we,Ee,mt,ke,kt,qt,R,v,k,nt,Q,ut,gt,K,$,dt,Tt,I,Z,it,lt,Mt,vt;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),O===null){let N="webgl2";if(O=zn(N,y),O===null)throw zn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(y){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),zt("WebGLRenderer: "+y.message),y}function Ht(){we=new mM(O),we.init(),lt=new $v(O,we),Ee=new sM(O,we,t,lt),mt=new Jv(O,we),Ee.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),L=O.createFramebuffer(),U=O.createFramebuffer(),B=O.createFramebuffer(),ke=new _M(O),kt=new Ov,qt=new Kv(O,we,mt,kt,Ee,lt,ke),R=new pM(C),v=new x1(O),Mt=new nM(O,v),k=new gM(O,v,ke,Mt),nt=new vM(O,k,v,Mt,ke),I=new MM(O,Ee,qt),$=new rM(kt),Q=new Dv(C,R,we,Ee,Mt,$),ut=new ey(C,kt),gt=new Fv,K=new Vv(we),Tt=new eM(C,R,mt,nt,m,c),dt=new Zv(C,nt,Ee),vt=new ny(O,ke,Ee,mt),Z=new iM(O,we,ke),it=new xM(O,we,ke),ke.programs=Q.programs,C.capabilities=Ee,C.extensions=we,C.properties=kt,C.renderLists=gt,C.shadowMap=dt,C.state=mt,C.info=ke}x!==In&&(P=new SM(x,e.width,e.height,a,s,r));let st=new Bh(C,O);this.xr=st,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let y=we.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=we.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(y){y===void 0||y===ht||(ht=y,this.setSize(ft,Lt,!1))},this.getSize=function(y){return y.set(ft,Lt)},this.setSize=function(y,N,W=!0){if(st.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=y,Lt=N,e.width=Math.floor(y*ht),e.height=Math.floor(N*ht),W===!0&&(e.style.width=y+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(ft*ht,Lt*ht).floor()},this.setDrawingBufferSize=function(y,N,W){ft=y,Lt=N,ht=W,e.width=Math.floor(y*W),e.height=Math.floor(N*W),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,y,N)},this.setEffects=function(y){if(x===In){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(et)},this.getViewport=function(y){return y.copy(Bt)},this.setViewport=function(y,N,W,H){y.isVector4?Bt.set(y.x,y.y,y.z,y.w):Bt.set(y,N,W,H),mt.viewport(et.copy(Bt).multiplyScalar(Hn()).round())},this.getScissor=function(y){return y.copy(fe)},this.setScissor=function(y,N,W,H){y.isVector4?fe.set(y.x,y.y,y.z,y.w):fe.set(y,N,W,H),mt.scissor(pt.copy(fe).multiplyScalar(Hn()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(y){mt.setScissorTest(Se=y)},this.setOpaqueSort=function(y){Ft=y},this.setTransparentSort=function(y){Te=y},this.getClearColor=function(y){return y.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,W=!0){let H=0;if(y){let G=!1;if(j!==null){let xt=j.texture.format;G=p.has(xt)}if(G){let xt=j.texture.type,At=g.has(xt),_t=Tt.getClearColor(),wt=Tt.getClearAlpha(),Dt=_t.r,Gt=_t.g,ne=_t.b;At?(M[0]=Dt,M[1]=Gt,M[2]=ne,M[3]=wt,O.clearBufferuiv(O.COLOR,0,M)):(w[0]=Dt,w[1]=Gt,w[2]=ne,w[3]=wt,O.clearBufferiv(O.COLOR,0,w))}else H|=O.COLOR_BUFFER_BIT}N&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),P!==null&&P.dispose(),Tt.dispose(),gt.dispose(),K.dispose(),qt.dispose(),kt.dispose(),R.dispose(),nt.dispose(),k.dispose(),Mt.dispose(),vt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",sd),st.removeEventListener("sessionend",rd),Fs.stop()};function Zt(y){y.preventDefault(),yh("WebGLRenderer: Context Lost."),D=!0}function Pt(){yh("WebGLRenderer: Context Restored."),D=!1;let y=ke.autoReset,N=dt.enabled,W=dt.autoUpdate,H=dt.needsUpdate,G=dt.type;Ht(),ke.autoReset=y,dt.enabled=N,dt.autoUpdate=W,dt.needsUpdate=H,dt.type=G}function yt(y){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Jt(y){let N=y.target;N.removeEventListener("dispose",Jt),Oe(N)}function Oe(y){si(y),kt.remove(y)}function si(y){let N=kt.get(y).programs;N!==void 0&&(N.forEach(function(W){Q.releaseProgram(W)}),(y.isShaderMaterial||y.isNodeMaterial)&&Q.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,W,H,G,xt){N===null&&(N=Sn);let At=G.isMesh&&G.matrixWorld.determinantAffine()<0,_t=Tg(y,N,W,H,G);mt.setMaterial(H,At);let wt=W.index,Dt=1;if(H.wireframe===!0){if(wt=k.getWireframeAttribute(W),wt===void 0)return;Dt=2}let Gt=W.drawRange,ne=W.attributes.position,It=Gt.start*Dt,$t=(Gt.start+Gt.count)*Dt;xt!==null&&(It=Math.max(It,xt.start*Dt),$t=Math.min($t,(xt.start+xt.count)*Dt)),wt!==null?(It=Math.max(It,0),$t=Math.min($t,wt.count)):ne!=null&&(It=Math.max(It,0),$t=Math.min($t,ne.count));let Ie=$t-It;if(Ie<0||Ie===1/0)return;Mt.setup(G,H,_t,W,wt);let me,he=Z;if(wt!==null&&(me=v.get(wt),he=it,he.setIndex(me)),G.isMesh)H.wireframe===!0?(mt.setLineWidth(H.wireframeLinewidth*Hn()),he.setMode(O.LINES)):he.setMode(O.TRIANGLES);else if(G.isLine){let en=H.linewidth;en===void 0&&(en=1),mt.setLineWidth(en*Hn()),G.isLineSegments?he.setMode(O.LINES):G.isLineLoop?he.setMode(O.LINE_LOOP):he.setMode(O.LINE_STRIP)}else G.isPoints?he.setMode(O.POINTS):G.isSprite&&he.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(we.get("WEBGL_multi_draw"))he.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let en=G._multiDrawStarts,Rt=G._multiDrawCounts,fn=G._multiDrawCount,ae=wt?v.get(wt).bytesPerElement:1,Bs=kt.get(H).currentProgram.getUniforms();for(let nn=0;nn<fn;nn++)Bs.setValue(O,"_gl_DrawID",nn),he.render(en[nn]/ae,Rt[nn])}else if(G.isInstancedMesh)he.renderInstances(It,Ie,G.count);else if(W.isInstancedBufferGeometry){let en=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Rt=Math.min(W.instanceCount,en);he.renderInstances(It,Ie,Rt)}else he.render(It,Ie)};function id(y,N,W,H){F!==null&&y.isNodeMaterial&&F.setObject(H,y),Ce===!0&&$.setState(y,W,!1),y.transparent===!0&&y.side===qn&&y.forceSinglePass===!1?(y.side=dn,y.needsUpdate=!0,yo(y,N,H),y.side=bs,y.needsUpdate=!0,yo(y,N,H),y.side=qn):yo(y,N,H)}this.compile=function(y,N,W=null){W===null&&(W=y),F!==null&&F.renderStart(y,N,W),b=K.get(W),b.init(N),T.push(b),W.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),y!==W&&y.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Bn=this.localClippingEnabled,Ce=$.init(this.clippingPlanes,Bn),Ce===!0&&$.setGlobalState(this.clippingPlanes,N),F!==null&&dt.render(b.state.shadowsArray,W,N);let H=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let xt=G.material;if(xt)if(Array.isArray(xt))for(let At=0;At<xt.length;At++){let _t=xt[At];id(_t,W,N,G),H.add(_t)}else id(xt,W,N,G),H.add(xt)}),b=T.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(y,N,W=null){let H=this.compile(y,N,W);return new Promise(G=>{function xt(){if(H.forEach(function(At){let wt=kt.get(At).currentProgram;(wt===void 0||wt.isReady())&&H.delete(At)}),H.size===0){G(y);return}setTimeout(xt,10)}we.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let mf=null;function wg(y){mf&&mf(y)}function sd(){Fs.stop()}function rd(){Fs.start()}let Fs=new Zp;Fs.setAnimationLoop(wg),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(y){mf=y,st.setAnimationLoop(y),y===null?Fs.stop():Fs.start()},st.addEventListener("sessionstart",sd),st.addEventListener("sessionend",rd),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(y,N);let W=st.enabled===!0&&st.isPresenting===!0,H=P!==null&&(j===null||W)&&P.begin(C,j);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,N,j),b=K.get(y,T.length),b.init(N),b.state.textureUnits=qt.getTextureUnits(),T.push(b),be.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Je.setFromArrayCamera(N):ee.setFromProjectionMatrix(be,Vn,N.reversedDepth),Bn=this.localClippingEnabled,Ce=$.init(this.clippingPlanes,Bn),E=gt.get(y,_.length),E.init(),_.push(E),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let At=C.xr.getDepthSensingMesh();At!==null&&gf(At,N,-1/0,C.sortObjects)}gf(y,N,0,C.sortObjects),E.finish(),F!==null&&F.updateLights(b.state.lightsArray),C.sortObjects===!0&&E.sort(Ft,Te),kn=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,kn&&Tt.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&$.beginShadows();let G=b.state.shadowsArray;if(dt.render(G,y,N),Ce===!0&&$.endShadows(),(H&&P.hasRenderPass())===!1){let At=E.opaque,_t=E.transmissive;if(b.setupLights(),N.isArrayCamera){let wt=N.cameras;if(_t.length>0)for(let Dt=0,Gt=wt.length;Dt<Gt;Dt++){let ne=wt[Dt];ad(At,_t,y,ne)}kn&&Tt.render(y);for(let Dt=0,Gt=wt.length;Dt<Gt;Dt++){let ne=wt[Dt];od(E,y,ne,ne.viewport)}}else _t.length>0&&ad(At,_t,y,N),kn&&Tt.render(y),od(E,y,N)}j!==null&&z===0&&(qt.updateMultisampleRenderTarget(j),qt.updateRenderTargetMipmap(j)),H&&P.end(C),y.isScene===!0&&y.onAfterRender(C,y,N),Mt.resetDefaultState(),q=-1,V=null,T.pop(),T.length>0?(b=T[T.length-1],qt.setTextureUnits(b.state.textureUnits),Ce===!0&&$.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,F!==null&&F.renderEnd()};function gf(y,N,W,H){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){let At=N.isArrayCamera?Je:ee;if(!y.frustumCulled||y.intersectsFrustum(At)){H&&Ke.setFromMatrixPosition(y.matrixWorld).applyMatrix4(be);let _t=nt.update(y),wt=y.material;wt.visible&&E.push(y,_t,wt,W,Ke.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){let At=N.isArrayCamera?Je:ee;if(!y.frustumCulled||y.intersectsFrustum(At)){let _t=nt.update(y),wt=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ke.copy(y.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ke.copy(_t.boundingSphere.center)),Ke.applyMatrix4(y.matrixWorld).applyMatrix4(be)),Array.isArray(wt)){let Dt=_t.groups;for(let Gt=0,ne=Dt.length;Gt<ne;Gt++){let It=Dt[Gt],$t=wt[It.materialIndex];$t&&$t.visible&&E.push(y,_t,$t,W,Ke.z,It,N)}}else wt.visible&&E.push(y,_t,wt,W,Ke.z,null,N)}}}let xt=y.children;for(let At=0,_t=xt.length;At<_t;At++)gf(xt[At],N,W,H)}function od(y,N,W,H){let{opaque:G,transmissive:xt,transparent:At}=y;b.setupLightsView(W),Ce===!0&&$.setGlobalState(C.clippingPlanes,W),H&&mt.viewport(et.copy(H)),G.length>0&&Oa(G,N,W),xt.length>0&&Oa(xt,N,W),At.length>0&&Oa(At,N,W),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function ad(y,N,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let It=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new Rn(1,1,{generateMipmaps:!0,type:It?di:In,minFilter:$s,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let xt=b.state.transmissionRenderTarget[H.id],At=H.viewport||et;xt.setSize(At.z*C.transmissionResolutionScale,At.w*C.transmissionResolutionScale);let _t=C.getRenderTarget(),wt=C.getActiveCubeFace(),Dt=C.getActiveMipmapLevel();C.setRenderTarget(xt),C.getClearColor(Y),at=C.getClearAlpha(),at<1&&C.setClearColor(16777215,.5),C.clear(),kn&&Tt.render(W);let Gt=C.toneMapping;C.toneMapping=Li;let ne=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),Ce===!0&&$.setGlobalState(C.clippingPlanes,H),Oa(y,W,H),qt.updateMultisampleRenderTarget(xt),qt.updateRenderTargetMipmap(xt),we.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let $t=0,Ie=N.length;$t<Ie;$t++){let me=N[$t],{object:he,geometry:en,material:Rt,group:fn}=me;if(Rt.side===qn&&he.layers.test(H.layers)){let ae=Rt.side;Rt.side=dn,Rt.needsUpdate=!0,cd(he,W,H,en,Rt,fn),Rt.side=ae,Rt.needsUpdate=!0,It=!0}}It===!0&&(qt.updateMultisampleRenderTarget(xt),qt.updateRenderTargetMipmap(xt))}C.setRenderTarget(_t,wt,Dt),C.setClearColor(Y,at),ne!==void 0&&(H.viewport=ne),C.toneMapping=Gt}function Oa(y,N,W){let H=N.isScene===!0?N.overrideMaterial:null;for(let G=0,xt=y.length;G<xt;G++){let At=y[G],{object:_t,geometry:wt,group:Dt}=At,Gt=At.material;Gt.allowOverride===!0&&H!==null&&(Gt=H),_t.layers.test(W.layers)&&cd(_t,N,W,wt,Gt,Dt)}}function cd(y,N,W,H,G,xt){F!==null&&G.isNodeMaterial&&F.setObject(y,G),y.onBeforeRender(C,N,W,H,G,xt),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(C,N,W,H,y,xt),G.transparent===!0&&G.side===qn&&G.forceSinglePass===!1?(G.side=dn,G.needsUpdate=!0,C.renderBufferDirect(W,N,H,G,y,xt),G.side=bs,G.needsUpdate=!0,C.renderBufferDirect(W,N,H,G,y,xt),G.side=qn):C.renderBufferDirect(W,N,H,G,y,xt),y.onAfterRender(C,N,W,H,G,xt)}function ld(y){let N=0;for(let W of y)W.texture!==null&&N++;return N}function yo(y,N,W){N.isScene!==!0&&(N=Sn);let H=kt.get(y),G=b.state.lights,xt=b.state.shadowsArray,At=G.state.version,_t=Q.getParameters(y,G.state,xt,N,W,b.state.lightProbeGridArray),wt=Q.getProgramCacheKey(_t),Dt=H.programs;H.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Gt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;H.envMap=R.get(y.envMap||H.environment,Gt),H.envMapRotation=H.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Dt===void 0&&(y.addEventListener("dispose",Jt),Dt=new Map,H.programs=Dt,H.programVariants=new Map);let ne=Dt.get(wt);if(ne!==void 0){if(H.currentProgram===ne&&H.lightsStateVersion===At)return hd(y,_t),ne}else _t.uniforms=Q.getUniforms(y),F!==null&&y.isNodeMaterial&&F.build(y,W,_t),y.onBeforeCompile(_t,C),ne=Q.acquireProgram(_t,wt),Dt.set(wt,ne),H.uniforms=_t.uniforms;let It=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(It.clippingPlanes=$.uniform),hd(y,_t),H.needsLights=Rg(y),H.lightsStateVersion=At,H.needsLights&&(It.ambientLightColor.value=G.state.ambient,It.sunLights.value=G.state.sun,It.sunLightShadows.value=G.state.sunShadow,It.directionalLights.value=G.state.directional,It.directionalLightShadows.value=G.state.directionalShadow,It.spotLights.value=G.state.spot,It.spotLightShadows.value=G.state.spotShadow,It.rectAreaLights.value=G.state.rectArea,It.ltc_1.value=G.state.rectAreaLTC1,It.ltc_2.value=G.state.rectAreaLTC2,It.pointLights.value=G.state.point,It.pointLightShadows.value=G.state.pointShadow,It.hemisphereLights.value=G.state.hemi,It.sunShadowMatrix.value=G.state.sunShadowMatrix,It.sunShadowCascade.value=G.state.sunShadowCascade,It.directionalShadowMatrix.value=G.state.directionalShadowMatrix,It.spotLightMatrix.value=G.state.spotLightMatrix,It.spotLightMap.value=G.state.spotLightMap,It.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=ld(b.state.lightProbeGridArray),H.currentProgram=ne,H.uniformsList=null,ne}function Eg(y,N,W,H,G){let xt=kt.get(y),At=xt.currentProgram.id+","+H+","+G,_t=xt.programVariants.get(At);return _t===void 0?(_t=yo(y,N,W),xt.programVariants.set(At,_t)):(xt.currentProgram=_t,xt.uniformsList=null,xt.outputColorSpace=H,xt.toneMapping=G),_t}function fd(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=Vr.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function hd(y,N){let W=kt.get(y);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Tg(y,N,W,H,G){N.isScene!==!0&&(N=Sn),qt.resetTextureUnits();let xt=N.fog,At=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,_t=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:jt.workingColorSpace,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Dt=R.get(H.envMap||At,wt),Gt=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ne=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),It=!!W.morphAttributes.position,$t=!!W.morphAttributes.normal,Ie=!!W.morphAttributes.color,me=Li;H.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(me=C.toneMapping);let he=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,en=he!==void 0?he.length:0,Rt=kt.get(H),fn=b.state.lights;if(Ce===!0&&(Bn===!0||y!==V)){let xe=y===V&&H.id===q;$.setState(H,y,xe)}let ae=!1,Bs=!1;H.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==fn.state.version||G.isBatchedMesh&&Rt.batching===!1||!G.isBatchedMesh&&Rt.batching===!0||G.isBatchedMesh&&Rt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Rt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Rt.instancing===!1||!G.isInstancedMesh&&Rt.instancing===!0||G.isSkinnedMesh&&Rt.skinning===!1||!G.isSkinnedMesh&&Rt.skinning===!0||G.isInstancedMesh&&Rt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Rt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Rt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Rt.instancingMorph===!1&&G.morphTexture!==null||Rt.envMap!==Dt||H.fog===!0&&Rt.fog!==xt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==$.numPlanes||Rt.numIntersection!==$.numIntersection)||Rt.vertexAlphas!==Gt||Rt.vertexTangents!==ne||Rt.morphTargets!==It||Rt.morphNormals!==$t||Rt.morphColors!==Ie||Rt.morphTargetsCount!==en||Rt.numLightProbeGrids!==ld(b.state.lightProbeGridArray)?ae=!0:(Rt.outputColorSpace!==_t||Rt.toneMapping!==me)&&(Bs=!0):(ae=!0,Rt.__version=H.version);let nn=Rt.currentProgram;(ae===!0||Bs===!0)&&(nn=Bs===!0?Eg(H,N,G,_t,me):yo(H,N,G),F&&H.isNodeMaterial&&F.onUpdateProgram(H,nn,Rt));let Ua=!1,us=!1,ks=!1,oe=nn.getUniforms(),qe=Rt.uniforms;if(mt.useProgram(nn.program)&&(Ua=!0,us=!0,ks=!0),H.id!==q&&(q=H.id,us=!0),Ua||V!==y){mt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),oe.setValue(O,"projectionMatrix",y.projectionMatrix),oe.setValue(O,"viewMatrix",y.matrixWorldInverse);let He=oe.map.cameraPosition;He!==void 0&&He.setValue(O,ii.setFromMatrixPosition(y.matrixWorld)),Ee.logarithmicDepthBuffer&&oe.setValue(O,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&oe.setValue(O,"isOrthographic",y.isOrthographicCamera===!0),V!==y&&(V=y,us=!0,ks=!0)}if(Rt.needsLights&&(fn.state.sunShadowMap.length>0&&oe.setValue(O,"sunShadowMap",fn.state.sunShadowMap,qt),fn.state.directionalShadowMap.length>0&&oe.setValue(O,"directionalShadowMap",fn.state.directionalShadowMap,qt),fn.state.spotShadowMap.length>0&&oe.setValue(O,"spotShadowMap",fn.state.spotShadowMap,qt),fn.state.pointShadowMap.length>0&&oe.setValue(O,"pointShadowMap",fn.state.pointShadowMap,qt)),G.isSkinnedMesh){oe.setOptional(O,G,"bindMatrix"),oe.setOptional(O,G,"bindMatrixInverse");let xe=G.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),oe.setValue(O,"boneTexture",xe.boneTexture,qt))}G.isBatchedMesh&&(oe.setOptional(O,G,"batchingTexture"),oe.setValue(O,"batchingTexture",G._matricesTexture,qt),oe.setOptional(O,G,"batchingIdTexture"),oe.setValue(O,"batchingIdTexture",G._indirectTexture,qt),oe.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&oe.setValue(O,"batchingColorTexture",G._colorsTexture,qt));let ri=W.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&I.update(G,W,nn),(us||Rt.receiveShadow!==G.receiveShadow)&&(Rt.receiveShadow=G.receiveShadow,oe.setValue(O,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(qe.envMapIntensity.value=N.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=sy()),us){if(oe.setValue(O,"toneMappingExposure",C.toneMappingExposure),Rt.needsLights&&Ag(qe,ks),xt&&H.fog===!0&&ut.refreshFogUniforms(qe,xt),ut.refreshMaterialUniforms(qe,H,ht,Lt,b.state.transmissionRenderTarget[y.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let xe=A,He=0;for(let bi of b.state.lightProbeGridArray)bi.texture!==null&&(xe.textures[He]=bi.texture,xe.min[He]=bi.boundingBox.min,xe.max[He]=bi.boundingBox.max,xe.resolution[He]=bi.resolution,xe.intensity[He]=bi.intensity,He++);for(let bi in xe)xe[bi].length=He;qe.probesSH.value=xe.textures,qe.probesMin.value=xe.min,qe.probesMax.value=xe.max,qe.probesResolution.value=xe.resolution,qe.probesIntensity.value=xe.intensity}Vr.upload(O,fd(Rt),qe,qt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Vr.upload(O,fd(Rt),qe,qt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&oe.setValue(O,"center",G.center),oe.setValue(O,"modelViewMatrix",G.modelViewMatrix),oe.setValue(O,"normalMatrix",G.normalMatrix),oe.setValue(O,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let xe=H.uniformsGroups;for(let He=0,bi=xe.length;He<bi;He++){let dd=xe[He];vt.update(dd,nn),vt.bind(dd,nn)}}return nn}function Ag(y,N){y.ambientLightColor.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function Rg(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(y,N,W){let H=kt.get(y);H.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),kt.get(y.texture).__webglTexture=N,kt.get(y.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let W=kt.get(y);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,W=0){j=y,J=N,z=W;let H=null,G=!1,xt=!1;if(y){let _t=kt.get(y);if(_t.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(O.FRAMEBUFFER,_t.__webglFramebuffer),et.copy(y.viewport),pt.copy(y.scissor),Nt=y.scissorTest,mt.viewport(et),mt.scissor(pt),mt.setScissorTest(Nt),q=-1;return}else if(_t.__webglFramebuffer===void 0)qt.setupRenderTarget(y);else if(_t.__hasExternalTextures)qt.rebindTextures(y,kt.get(y.texture).__webglTexture,kt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Gt=y.depthTexture;if(_t.__boundDepthTexture!==Gt){if(Gt!==null&&kt.has(Gt)&&(y.width!==Gt.image.width||y.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(y)}}let wt=y.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(xt=!0);let Dt=kt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Dt[N])?H=Dt[N][W]:H=Dt[N],G=!0):y.samples>0&&qt.useMultisampledRTT(y)===!1?H=kt.get(y).__webglMultisampledFramebuffer:Array.isArray(Dt)?H=Dt[W]:H=Dt,et.copy(y.viewport),pt.copy(y.scissor),Nt=y.scissorTest}else et.copy(Bt).multiplyScalar(ht).round(),pt.copy(fe).multiplyScalar(ht).round(),Nt=Se;if(W!==0&&(H=L),mt.bindFramebuffer(O.FRAMEBUFFER,H)&&mt.drawBuffers(y,H),mt.viewport(et),mt.scissor(pt),mt.setScissorTest(Nt),G){let _t=kt.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,_t.__webglTexture,W)}else if(xt){let _t=N;for(let wt=0;wt<y.textures.length;wt++){let Dt=kt.get(y.textures[wt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+wt,Dt.__webglTexture,W,_t)}}else if(y!==null&&W!==0){let _t=kt.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_t.__webglTexture,W)}q=-1};function ud(y){let N=kt.get(y);return(N.__readFormat!==y.format||N.__readType!==y.type)&&(N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=Ee.textureFormatReadable(y.format),N.__typeReadable=Ee.textureTypeReadable(y.type)),N}this.readRenderTargetPixels=function(y,N,W,H,G,xt,At,_t=0){if(!(y&&y.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=kt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&At!==void 0&&(wt=wt[At]),Array.isArray(wt)&&(wt=wt[0]),wt){let Dt=mt.getBoundFramebuffer(O.READ_FRAMEBUFFER);mt.bindFramebuffer(O.READ_FRAMEBUFFER,wt);try{let Gt=y.textures[_t],ne=Gt.format,It=Gt.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_t);let $t=ud(Gt);if($t.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-H&&W>=0&&W<=y.height-G&&O.readPixels(N,W,H,G,lt.convert(ne),lt.convert(It),xt)}finally{mt.bindFramebuffer(O.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(y,N,W,H,G,xt,At,_t=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=kt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&At!==void 0&&(wt=wt[At]),Array.isArray(wt)&&(wt=wt[0]),wt)if(N>=0&&N<=y.width-H&&W>=0&&W<=y.height-G){let Dt=mt.getBoundFramebuffer(O.READ_FRAMEBUFFER);mt.bindFramebuffer(O.READ_FRAMEBUFFER,wt);let Gt=y.textures[_t],ne=Gt.format,It=Gt.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_t);let $t=ud(Gt);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ie),O.bufferData(O.PIXEL_PACK_BUFFER,xt.byteLength,O.STREAM_READ),O.readPixels(N,W,H,G,lt.convert(ne),lt.convert(It),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(O.READ_FRAMEBUFFER,Dt);let me=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await yp(O,me,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ie),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ie),O.deleteSync(me),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,W=0){let H=Math.pow(2,-W),G=Math.floor(y.image.width*H),xt=Math.floor(y.image.height*H),At=N!==null?N.x:0,_t=N!==null?N.y:0;qt.setTexture2D(y,0),mt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,At,_t,G,xt),mt.unbindTexture()},this.copyTextureToTexture=function(y,N,W=null,H=null,G=0,xt=0){let At,_t,wt,Dt,Gt,ne,It,$t,Ie,me=y.isCompressedTexture?y.mipmaps[xt]:y.image;if(W!==null)At=W.max.x-W.min.x,_t=W.max.y-W.min.y,wt=W.isBox3?W.max.z-W.min.z:1,Dt=W.min.x,Gt=W.min.y,ne=W.isBox3?W.min.z:0;else{let oe=Math.pow(2,-G);At=Math.floor(y.width*oe),_t=Math.floor(y.height*oe),y.isDataArrayTexture?wt=me.depth:y.isData3DTexture?wt=Math.floor(me.depth*oe):wt=1,Dt=0,Gt=0,ne=0}H!==null?(It=H.x,$t=H.y,Ie=H.z):(It=0,$t=0,Ie=0);let he=lt.convert(N.format),en=lt.convert(N.type),Rt;N.isData3DTexture?(qt.setTexture3D(N,0),Rt=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(qt.setTexture2DArray(N,0),Rt=O.TEXTURE_2D_ARRAY):(qt.setTexture2D(N,0),Rt=O.TEXTURE_2D),mt.activeTexture(O.TEXTURE0),mt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),mt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),mt.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let fn=mt.getParameter(O.UNPACK_ROW_LENGTH),ae=mt.getParameter(O.UNPACK_IMAGE_HEIGHT),Bs=mt.getParameter(O.UNPACK_SKIP_PIXELS),nn=mt.getParameter(O.UNPACK_SKIP_ROWS),Ua=mt.getParameter(O.UNPACK_SKIP_IMAGES);mt.pixelStorei(O.UNPACK_ROW_LENGTH,me.width),mt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,me.height),mt.pixelStorei(O.UNPACK_SKIP_PIXELS,Dt),mt.pixelStorei(O.UNPACK_SKIP_ROWS,Gt),mt.pixelStorei(O.UNPACK_SKIP_IMAGES,ne);let us=y.isDataArrayTexture||y.isData3DTexture,ks=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let oe=kt.get(y),qe=kt.get(N),ri=kt.get(oe.__renderTarget),xe=kt.get(qe.__renderTarget);mt.bindFramebuffer(O.READ_FRAMEBUFFER,ri.__webglFramebuffer),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let He=0;He<wt;He++)us&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.get(y).__webglTexture,G,ne+He),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.get(N).__webglTexture,xt,Ie+He)),O.blitFramebuffer(Dt,Gt,Dt+At,Gt+_t,It,$t,It+At,$t+_t,O.DEPTH_BUFFER_BIT,O.NEAREST);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||kt.has(y)){let oe=kt.get(y),qe=kt.get(N);mt.bindFramebuffer(O.READ_FRAMEBUFFER,U),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let ri=0;ri<wt;ri++)us?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,oe.__webglTexture,G,ne+ri):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,oe.__webglTexture,G),ks?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.__webglTexture,xt,Ie+ri):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,qe.__webglTexture,xt),G!==0?O.blitFramebuffer(Dt,Gt,Dt+At,Gt+_t,It,$t,It+At,$t+_t,O.COLOR_BUFFER_BIT,O.NEAREST):ks?O.copyTexSubImage3D(Rt,xt,It,$t,Ie+ri,Dt,Gt,At,_t):O.copyTexSubImage2D(Rt,xt,It,$t,Dt,Gt,At,_t);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ks?y.isDataTexture||y.isData3DTexture?O.texSubImage3D(Rt,xt,It,$t,Ie,At,_t,wt,he,en,me.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Rt,xt,It,$t,Ie,me.width,me.height,wt,he,me.data):O.texSubImage3D(Rt,xt,It,$t,Ie,At,_t,wt,he,en,me):y.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,xt,It,$t,At,_t,he,en,me.data):y.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,xt,It,$t,me.width,me.height,he,me.data):O.texSubImage2D(O.TEXTURE_2D,xt,It,$t,At,_t,he,en,me);mt.pixelStorei(O.UNPACK_ROW_LENGTH,fn),mt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ae),mt.pixelStorei(O.UNPACK_SKIP_PIXELS,Bs),mt.pixelStorei(O.UNPACK_SKIP_ROWS,nn),mt.pixelStorei(O.UNPACK_SKIP_IMAGES,Ua),xt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Rt),mt.unbindTexture()},this.initRenderTarget=function(y){kt.get(y).__webglFramebuffer===void 0&&qt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?qt.setTextureCube(y,0):y.isData3DTexture?qt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?qt.setTexture2DArray(y,0):qt.setTexture2D(y,0),mt.unbindTexture()},this.resetState=function(){J=0,z=0,j=null,mt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}});function ns(n){let t=o0.get(n);if(t===void 0){let e=parseInt(n.slice(1),16);t=(255<<24|(e&255)<<16|e&65280|e>>16)>>>0,o0.set(n,t)}return t}function Re(n){return()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var o0,ry,ct,ot,Ve=ge(()=>{kh();o0=new Map;ry=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],ct=(n,t,e)=>e>(ry[(t&3)*4+(n&3)]+.5)/16,ot=class{constructor(t,e){this.w=t,this.h=e,this.d=new Uint32Array(t*e)}clear(){this.d.fill(0)}get(t,e){return t<0||e<0||t>=this.w||e>=this.h?0:this.d[e*this.w+t]}px(t,e,i){t=Math.round(t),e=Math.round(e),t>=0&&e>=0&&t<this.w&&e<this.h&&(this.d[e*this.w+t]=ns(i))}rect(t,e,i,s,r){for(let o=0;o<s;o++)for(let a=0;a<i;a++)this.px(t+a,e+o,r)}disc(t,e,i,s){for(let r=-Math.ceil(i);r<=i;r++)for(let o=-Math.ceil(i);o<=i;o++)o*o+r*r<=i*i&&this.px(t+o,e+r,s)}line(t,e,i,s,r,o=1){let a=Math.max(1,Math.ceil(Math.max(Math.abs(i-t),Math.abs(s-e)))),c=(o-1)/2;for(let l=0;l<=a;l++){let f=Math.round(t+(i-t)*l/a-c),h=Math.round(e+(s-e)*l/a-c);this.rect(f,h,o,o,r)}}map(t,e,i=0,s=0,r=!1){return t.forEach((o,a)=>{for(let c=0;c<o.length;c++){let l=e[o[r?o.length-1-c:c]];l&&this.px(i+c,s+a,l)}}),this}outline(t){let e=this.d.slice(),{w:i,h:s}=this,r=ns(t);for(let o=0;o<s;o++)for(let a=0;a<i;a++){let c=o*i+a;e[c]||(a>0&&e[c-1]||a<i-1&&e[c+1]||o>0&&e[c-i]||o<s-1&&e[c+i])&&(this.d[c]=r)}return this}texture(){let t=new Or(new Uint8Array(this.d.buffer),this.w,this.h,Pn);return t.magFilter=t.minFilter=Me,t.needsUpdate=!0,t}}});var qh={};Ig(qh,{ARROW_SIZE:()=>tr,ARROW_STEPS:()=>er,CLOUD_W:()=>sa,GROUND:()=>qr,HEARTS:()=>Hh,HEART_H:()=>Dl,HEART_W:()=>ia,VIEW_H:()=>bt,VIEW_W:()=>tt,WORLD_W:()=>oy,arrowFrames:()=>Gh,color3:()=>Xh,crosshair:()=>Vh,heartFrames:()=>zh,heartIcon:()=>Ts,onionIcon:()=>Wh});function c0(n,t,e,i){n.map(a0,Hh[t],e,i),t==="rainbow"&&a0.forEach((s,r)=>{for(let o=0;o<s.length;o++)(s[o]==="R"||s[o]==="r")&&n.px(e+o,i+r,cy[Math.min(5,Math.floor((o+r*.7)/2.9))])})}function Ts(n){let t=new ot(15,13);return c0(t,n,1,1),t.outline(Nl)}function ly(n,t,e){n.line(t,e-6,t-1,e-10,"#c9a25a",2),n.line(t+1,e-6,t+3,e-9,"#9fb255");for(let i=-6;i<=6;i++){let s=i<-4?2+(i+6)*2:i>4?6-(i-4)*2:7;for(let r=-s;r<=s;r++){let o=r/(s+.5),a=Math.abs((o*3.2+10)%1-.5);n.px(t+r,e+i,o>.72?"#5e1741":a<.13?"#dd8ab4":o<-.35?"#b03a78":"#8e2560")}}n.rect(t-5,e-3,1,3,"#ffe3f0"),n.px(t-4,e-4,"#ffe3f0");for(let i of[-2,0,2])n.line(t+i,e+6,t+i*1.4,e+7,"#e8d3a8");n.line(t-4,e-2,t-2,e-1,"#1b0a1a"),n.line(t+4,e-2,t+2,e-1,"#1b0a1a"),n.rect(t-3,e,2,2,"#fff6c8"),n.rect(t+2,e,2,2,"#fff6c8"),n.px(t-2,e+1,"#1b0a1a"),n.px(t+2,e+1,"#1b0a1a"),n.rect(t-1,e+4,3,1,"#1b0a1a")}function zh(n){let t=Hh[n];return ay.map(e=>{let i=new ot(ia,Dl);return i.map(e,t,3,4).map(e,t,ia-11,4,!0),n==="onion"?ly(i,16,11):c0(i,n,10,4),i.outline(Nl).texture()})}function Gh(){return Array.from({length:er},(n,t)=>{let e=t/er*Math.PI*2,i=Math.cos(e),s=Math.sin(e),r=(tr-1)/2,o=new ot(tr,tr);return o.line(r-i*9,r-s*9,r+i*9,r+s*9,"#fff1c9"),o.line(r-i*10,r-s*10,r-i*6,r-s*6,"#ff5d86",2),o.line(r+i*7,r+s*7,r+i*10,r+s*10,"#8af5ff",2),o.outline(Nl).texture()})}function Vh(){let n=new ot(15,15);for(let[t,e,i,s]of[[7,1,1,4],[7,10,1,4],[1,7,4,1],[10,7,4,1],[7,7,1,1]])n.rect(t,e,i,s,"#ffffff");return n.outline(Nl).texture()}function Wh(n,t,e,i){let s=["...g...","..oo...",".oOoOd.","oOoOodd","oOoOodd",".oOodd.","..odd.."];n.map(s,i?{g:"#9fb255",o:"#b03a78",O:"#ee9cc4",d:"#6d1c4b"}:{g:"#5a5468",o:"#5a5468",O:"#6e687c",d:"#48425a"},t,e)}var tt,bt,oy,qr,sa,Nl,a0,ay,ia,Dl,Hh,cy,tr,er,Xh,Ln=ge(()=>{Ve();tt=384,bt=216,oy=480,qr=186,sa=512,Nl="#170d26",a0=["..RRR...RRR..",".RWWRR.RRRRR.","RWWRRRRRRRRRr","RWRRRRRRRRRRr","RRRRRRRRRRRrr",".RRRRRRRRRRr.","..RRRRRRRRr..","...RRRRRrr...","....RRRrr....",".....Rrr.....","......r......"],ay=[[".ww.....","wwww....",".wwwww..","..wwwwww","....wwvv","......v."],["........","wwww....","wwwwwww.",".wwwwwww","...vvvv.","........"],["........","......w.","...wwwww",".wwwwwww","wwwwwvv.","www....."]],ia=33,Dl=19,Hh={pink:{R:"#ff4f86",r:"#c21f63",W:"#ffe3ee",w:"#ffffff",v:"#c9cdf2"},blue:{R:"#4fc3ff",r:"#2169c9",W:"#e6fbff",w:"#ffffff",v:"#c9cdf2"},gold:{R:"#ffd23f",r:"#d9792b",W:"#fffbe0",w:"#ffffff",v:"#ffe6a6"},rainbow:{R:"#ff4f86",r:"#7a3fd0",W:"#ffffff",w:"#ffffff",v:"#d9c9ff"},onion:{w:"#f0d8e6",v:"#c79ab4"}},cy=["#ff4f6e","#ff8a3c","#ffd23f","#5fdc6a","#3fb4ff","#8a5cf0"];tr=27,er=64;Xh=n=>{let t=ns(n);return[(t&255)/255,(t>>8&255)/255,(t>>16&255)/255]}});function l0(){let n=new ot(ss,Kr),t=ss>>1;return n.line(t,3,t,6,"#dfe3ee"),n.line(t,0,t+2,1,"#dfe3ee"),n.px(t+2,2,"#dfe3ee"),n.line(t,6,t-9,11,"#b9783f",2),n.line(t,6,t+9,11,"#d99a55",2),n.outline(Ot)}function f0(n){let t=Jr[n],e=new ot(ss,Kr),i=ss>>1,s=n==="bomber"?2:0,r=13+s,o=i-(r>>1);return t.sleeve(e,[i-7-s,12],[i-11-s,25+s*2],!1),t.sleeve(e,[i+7+s,12],[i+11+s,25+s*2],!0),t.body(e,o,9,r,!0),t.collar(e,o+2,7,r-5),e.outline(Ot)}var Ot,ra,Yr,is,Zr,Zn,Ol,pi,oa,Ul,Jr,mi,ss,Kr,Jn=ge(()=>{Ve();Ot="#0e0b1c",ra="#ffdcbc",Yr="#eba888",is=["#cfdcb8","#a9bd93","#8aa07a","#667a5e"],Zr=["#94705a","#694636","#472e28","#2e1d1e"],Zn=["#7b808b","#585c67","#434650","#2f313a"],Ol="#f4f4f8",pi=(n,t,e,i,s)=>n.line(t[0],t[1],e[0],e[1],i,s),oa=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Ul=(n,t)=>{let e=Math.hypot(t[0]-n[0],t[1]-n[1])||1;return{len:e,ux:(t[0]-n[0])/e,uy:(t[1]-n[1])/e}},Jr={tank:{reach:12,cuff:Yr,body(n,t,e){n.rect(t+1,e,7,3,ra),n.rect(t+1,e,2,3,Yr),n.rect(t+1,e+2,7,8,"#ffffff"),n.rect(t+1,e+2,2,8,"#cfcbe0"),n.rect(t+2,e,1,3,"#cfcbe0"),n.rect(t+7,e,1,3,"#ffffff"),n.rect(t+4,e+2,2,1,ra),n.rect(t+3,e+7,4,1,"#e4e1ee")},collar(){},sleeve(n,t,e,i){pi(n,t,e,i?ra:Yr,3)}},summer:{reach:12,cuff:Yr,bare:!0,legs:{front:"#8fb6dc",back:"#6a90bd",fold:"#c4dcf2"},shoes:["#ffffff","#d3d0e0"],body(n,t,e){n.rect(t+1,e,7,4,ra),n.rect(t+1,e,2,4,Yr);for(let i=3;i<10;i++)for(let s=1;s<8;s++){let r=(i+Math.abs(s%4-2))%4;n.px(t+s,e+i,r===0?"#fff6ea":s<3?"#d9503f":r===2&&s>3?"#ff9a6a":"#ff7358")}n.rect(t+1,e+3,7,1,"#fff6ea");for(let i of[2,7])n.rect(t+i,e+1,1,2,"#ff7358");n.rect(t+1,e+10,7,1,"#4f6f9c"),n.px(t+6,e+10,"#ffd75e"),n.px(t+4,e+12,"#c4dcf2")},collar(n,t,e){n.px(t+4,e+1,"#ffd75e"),n.px(t+5,e+2,"#fff3b0"),n.px(t+6,e+1,"#ffd75e")},sleeve(n,t,e,i){pi(n,t,e,i?ra:Yr,3)}},pajamas:{reach:11,cuff:"#a81f30",legs:{front:"#d5303c",back:"#a81f30",fold:"#f0646a"},shoes:["#fff4ea","#d8c8c8"],body(n,t,e){for(let i=0;i<12;i++)for(let s=-1;s<10;s++)n.px(t+s,e+i,s<1?"#a81f30":(s+i*2)%7===0&&s>1?"#f0646a":"#d5303c");n.rect(t-1,e+11,11,1,"#ffe9e4"),n.rect(t+6,e+1,1,10,"#ffe9e4");for(let i of[4,7])n.px(t+7,e+i,"#ffe9e4")},collar(n,t,e){n.rect(t+1,e,8,2,"#d5303c"),n.rect(t+1,e+2,8,1,"#ffe9e4")},sleeve(n,t,e,i){let{len:s,ux:r,uy:o}=Ul(t,e);pi(n,t,e,i?"#d5303c":"#a81f30",5),i&&pi(n,[t[0]+o,t[1]-r],[e[0]+o,e[1]-r],"#f0646a",1);let[a,c]=[t[0]+r*s,t[1]+o*s];pi(n,[a-o*2,c+r*2],[a+o*2,c-r*2],"#ffe9e4",2)}},puffer:{label:"The green Uniqlo jacket that looks so much better in green than it would have in beige",reach:11,cuff:is[2],spark:["#cfdcb8","#a9bd93","#ffffff"],body(n,t,e,i=9,s){for(let r=0;r<(s?16:10);r++){let o=r%3,a=o===2||!s&&r===9?0:1;for(let c=-a;c<i+a;c++)n.px(t+c,e+r,is[o===2?3:c<2?2:o===0&&c>2?0:1])}n.rect(t+(s?i>>1:6),e+1,1,s?15:9,is[3])},collar(n,t,e,i=9){n.rect(t+1,e,i-1,2,is[1]),n.rect(t+3,e,i-3,1,is[0]),n.rect(t+1,e+2,i-1,1,is[3])},sleeve(n,t,e,i){let{len:s,ux:r,uy:o}=Ul(t,e);pi(n,t,e,is[i?1:2],5),i&&pi(n,[t[0]+o,t[1]-r],[e[0]+o,e[1]-r],is[0],1);for(let a=3;a<s+2;a+=4){let c=t[0]+r*a,l=t[1]+o*a;pi(n,[c-o*2,l+r*2],[c+o*2,l-r*2],is[3])}}},fur:{label:"Abrigo de pelo de tonta",reach:11,cuff:Zr[2],spark:["#94705a","#c9a587","#694636"],body(n,t,e,i=9,s){let r=s?19:12;for(let o=0;o<r;o++)for(let a=-2;a<i+2;a++){let c=a<-1||a>i||o===r-1,l=oa(a,o);if(c&&l<.5)continue;let f=(oa(a,o>>1)+a/i)/2;n.px(t+a,e+o,Zr[f>.72?0:f>.42?1:l>.25?2:3])}s&&n.rect(t+(i>>1),e+3,1,r-5,Zr[3])},collar(n,t,e,i=9){for(let s=0;s<4;s++)for(let r=-1;r<i+2;r++)s===3&&oa(r,s+9)<.45||n.px(t+r,e+s,Zr[oa(r,s+20)>.55?0:1])},sleeve(n,t,e,i){let{len:s,ux:r,uy:o}=Ul(t,e);pi(n,t,e,Zr[i?1:2],5);for(let a=0;a<s+2;a++)for(let c=-3;c<=3;c++){let l=oa(a,c+(i?40:70));(Math.abs(c)===3?l<.55:l<.5)||n.px(t[0]+r*a-o*c,t[1]+o*a+r*c,Zr[l>.8?i?0:1:i?2:3])}}},bomber:{label:"Chaqueta de inventorio demasiada grande",reach:15,cuff:Zn[2],spark:["#7b808b","#f4f4f8","#585c67"],body(n,t,e,i=9,s){let r=s?23:15;for(let a=0;a<r;a++){let c=a<2||a>r-4?1:2;for(let l=-c;l<i+c;l++){let f=Zn[l<1?2:1];(l+a)%9===0&&l>1&&(f=Zn[2]),l===i+c-1&&(f=Zn[0]),a>=r-3&&(f=(l+9)%2?Zn[3]:Zn[0]),n.px(t+l,e+a,f)}}let o=t+(s?i>>1:6);n.rect(o,e+1,1,r-1,Ol),n.rect(o+2,e+5,2,1,Ol),n.rect(o+2,e+6,1,1,Ol)},collar(n,t,e,i=9){for(let s=0;s<i+1;s++)n.rect(t+s,e,1,2,s%2?Zn[3]:Zn[0]);n.rect(t,e+2,i+1,1,Zn[3])},sleeve(n,t,e,i){let{len:s,ux:r,uy:o}=Ul(t,e);pi(n,t,e,Zn[i?1:2],7);for(let a of[-2,0,2])for(let c=1;c<s-1;c+=.5)n.px(t[0]+r*c-o*a,t[1]+o*c+r*a,i?Ol:"#b9bcc8");for(let a=-3;a<=3;a++)pi(n,[t[0]+r*(s-1)-o*a,t[1]+o*(s-1)+r*a],[e[0]+r*2-o*a,e[1]+o*2+r*a],a%2?Zn[3]:Zn[0])}}},mi=["puffer","fur","bomber"],ss=45,Kr=40});function h0(n,t){let e=Re(n),i=Math.ceil(tt/t)+2,s=Array.from({length:i*40},()=>e());return(r,o)=>{let[a,c]=[Math.floor(r/t),Math.floor(o/t)],[l,f]=[r/t-a,o/t-c],h=(u,d)=>s[d%40*i+u];return(h(a,c)*(1-l)+h(a+1,c)*l)*(1-f)+(h(a,c+1)*(1-l)+h(a+1,c+1)*l)*f}}function Yh(n,t,e,i,s,r){n.rect(t+2,e+2,i,s,"#4b433f"),n.rect(t,e,i,s,"#1f1c20"),n.rect(t,e,i,1,"#4a444a");for(let o=2;o<s-2;o++)for(let a=2;a<i-2;a++)n.px(t+a,e+o,r(a-2,o-2,i-4,s-4))}function fy(n){Yh(n,122,8,41,64,(t,e,i,s)=>t===1||e===1||t===i-2||e===s-2?"#e8f3f4":e>s-14&&e<s-5&&t>14&&t<i-5?(e+1)%4<2&&(t*5+e)%7?"#f3fafa":"#9fc6d0":e>8&&e<21&&t>4&&t<18?e===9||e===20||t===5||t===17?"#5f9cb8":"#7fb3c8":e>24&&e<46&&e%3===0&&t>16+e*7%9&&t<i-5?"#c4dfe4":ct(t,e,e/s/2)?"#a9cdd5":"#9fc6d0"),Yh(n,199,5,45,71,(t,e,i,s)=>{if(e>s-9)return e>s-6&&e<s-3&&t>8&&t<i-9&&t%5?"#8a7f78":"#e6dccb";let r=24+Math.round(Math.sin(e*.12)*2);return e>4&&e<8&&Math.abs(t-23)<5?"#3a2c33":e>=8&&e<13&&Math.abs(t-23)<2?"#ead9a8":e===11&&t>17&&t<22?"#3a2c33":e>=13&&e<32&&Math.abs(t-r)<4||e>=14&&e<26&&t===r+4+Math.round(5-Math.abs(e-20)*.8)?"#e3d3a0":e>=32&&(Math.abs(t-r+(e-32)*.14)<2||Math.abs(t-r-(e-32)*.2)<2)?"#efe2b8":t>8&&t<20&&e>7+Math.abs(t-14)&&e<42?ct(t,e,.3)?"#a8322f":"#c8443a":t<8&&e>16?ct(t,e,.4)?"#3f7a4a":"#5c9a58":e>42?["#d9a24a","#c9674a","#8fb7a0","#e0c27a"][(Math.floor((t+e*.6)/7)+Math.floor(e/9))%4]:t>32&&e>26?"#9ec4b4":ct(t,e,.4)?"#2c5f73":"#3b7c8c"}),Yh(n,283,3,59,74,(t,e,i,s)=>{let r=52-t*.42;if(e>r+3){if(t>28&&e>34+(54-t)*.6&&(e-t*.2)%9<6){let a=Math.floor((e-t*.2)/9)%4;return(e-t*.2)%9<2?"#2c3a48":["#e9e3d6","#c23b34","#8fb3a4","#d98a4a"][(a+4)%4]}return(t+e*2)%13<3?"#d98d68":"#efc49c"}if(e>r)return"#f6dfba";if(Math.hypot(t-47,e-32)<6&&e<r)return"#b98a78";let o=Math.hypot(t+16,e-16);return o<38?o>36?"#bcd0e0":ct(t,e,(Math.sin(e*.5+t*.1)+1)/2.6)?"#c9774a":"#e9a06a":Math.abs(Math.sin(t*12.99+e*78.23)*43758.5)%1>.965?"#ffffff":"#3b3540"});for(let t of[299,303])n.rect(t,54,2,6,"#3a3038"),n.rect(t,52,2,2,"#d9a07a")}function hy(n){let t=["#4d4850","#322e36","#221f27","#151319"],[e,i]=[134,316];n.rect(e+8,99,i-e-16,50,t[1]);for(let a=0;a<3;a++){let c=e+10+a*55;n.rect(c,97,53,40,t[1]),n.rect(c+1,96,51,1,t[0]),n.rect(c+2,98,49,2,t[0]),n.rect(c+52,98,1,39,t[3]);for(let l=0;l<5;l++)n.line(c+8+l*9,102+l%2*5,c+5+l*9,118+l*2,l%2?t[2]:t[0])}for(let a=134;a<176;a++)for(let c=e+8;c<i-8;c++){let l=a<151,f=(c+Math.abs(a*2%8-4))%4===0;n.px(c,a,f?l?"#8b909c":"#6f7480":l?"#c3c6ce":"#a0a4b0")}n.rect(e+8,151,i-e-16,1,"#dcdfe6");for(let a=e+9;a<i-9;a+=2)n.rect(a,176,1,3,"#d6d8de");n.rect(e+8,179,i-e-16,3,t[3]);for(let a of[e,i-13])n.rect(a,116,13,66,t[2]),n.rect(a,114,13,3,t[0]),n.rect(a+(a===e?10:0),117,3,65,t[1]),n.rect(a,117,1,65,t[3]);let s=(a,c,l,f,[h,u,d])=>{let m=new ot(n.w,n.h);for(let x=-l-4;x<=l+4;x++)for(let p=-l-4;p<=l+4;p++){let g=p*Math.cos(f)+x*Math.sin(f),M=-p*Math.sin(f)+x*Math.cos(f),w=l-2+2.5*((g*g+M*M)/(l*l))*.7;Math.abs(g)<w&&Math.abs(M)<w&&m.px(a+p,c+x,ct(a+p,c+x,(p+x)/(l*1.6)-.1)?d:ct(a+p,c+x,-(p+x)/(l*1.6)+.1)?h:u)}m.outline("#2a2028"),m.d.forEach((x,p)=>x&&(n.d[p]=x))},r=["#a7bfcf","#7c97ab","#5f7a90"],o=["#ea7350","#cc4a32","#9c3228"];s(188,127,14,.1,o),s(166,126,16,-.03,r),s(262,127,14,-.1,r),s(285,126,16,.03,o),n.rect(210,92,31,47,"#2f2f18");for(let a=93;a<138;a++)for(let c=211;c<240;c++){let l=c===220||c===230,f=Math.sin(c*2.3+a*1.1)+Math.sin(a*2.9-c*.7);n.px(c,a,l?"#4a4a20":f>.9?"#a09d4c":f<-.9?"#56562a":"#7a7836")}n.rect(211,93,29,2,"#a09d4c");for(let a=211;a<240;a+=2)n.rect(a,138,1,3,"#a09d4c")}function uy(n){let t=Re(24);n.rect(Nn-2,nr-6,4,18,"#4a3428");for(let i of[-13,0,13])n.line(Nn,nr+6,Nn+i,nr+13,"#1c2a2a",2);for(let i=aa;i<nr;i++){let s=Zh(i)-2;for(let r=-s;r<=s;r++)n.px(Nn+r,i,ct(Math.round(r+90),i,.5)?"#173a2c":"#1f4a34")}for(let i=0;i<1500;i++){let s=nr-i/1500*(nr-aa)+t()*5,r=Zh(s),o=(t()*2-1)*1.02,a=Nn+o*r,c=3+t()*4,l=["#2a5f40","#357549","#4b8f58","#1f4a34","#6aa86c"][Math.floor(t()*(o>0?5:4))];n.line(a,s,a+(o+(t()-.5)*.7)*c,s+1+t()*3,l)}for(let i of[34,41,48])n.rect(Nn-5,i,4,4,"#cfd4de"),n.rect(Nn+2,i,4,4,"#f6f8fc"),n.rect(Nn-1,i+1,3,3,"#ffffff"),n.line(Nn,i+4,Nn-3,i+7,"#e6e9f0",1),n.line(Nn+1,i+4,Nn+4,i+7,"#aeb4c2",1);let e=(i,s,r,o=3)=>{n.disc(i,s,o+.8,"#12201c"),n.disc(i,s,o,r),n.px(i-1,s-1,"#ffffff")};for(let[i,s,r]of[[98,66,"#d8322f"],[90,77,"#26364f"],[114,86,"#e0a93a"],[122,87,"#f1efe8"],[98,91,"#b9bec9"],[109,108,"#26364f"],[94,116,"#e0a93a"],[82,118,"#f1efe8"],[124,122,"#f1efe8"],[110,133,"#c98a4a"],[95,140,"#b9bec9"],[80,146,"#e0a93a"],[119,148,"#d8322f"],[103,156,"#e0a93a"]])e(i,s,r)}function Jh(n){let t=new ot(tt,bt),e=["#fff3b8","#ffd86a","#ff8f7a","#a8f0ff"],i=0;for(let s=aa+14;s<nr-3;s+=11){let r=Zh(s)-1;for(let o=-r;o<=r;o+=6,i++){let[a,c]=[Math.round(Nn+o),Math.round(s+(1-(o/r)**2)*5)];if(i%2===n){t.px(a,c,"#ffffff");for(let[l,f]of[[1,0],[-1,0],[0,1],[0,-1]])t.px(a+l,c+f,e[i%4])}else t.px(a,c,"#b98f4a")}}return t}function u0(){let n=new ot(tt,bt),[t,e]=[h0(3,17),h0(9,6)];for(let o=0;o<gi;o++)for(let a=0;a<tt;a++){let c=Math.max(0,1-Math.hypot((a-215)/150,(o-88)/52)),l=t(a,o)*.55+e(a,o)*.35+c*.55-.06;n.px(a,o,ct(a,o,(l-.62)*4)?"#a18f81":ct(a,o,(l-.38)*4)?"#85766c":ct(a,o,(l-.16)*4)?"#70635c":"#5e5350")}let i=Re(12),s=Array.from({length:14},()=>i()*90);for(let o=gi;o<bt;o++)for(let a=0;a<tt;a++){let c=Math.floor((o-gi)/7),l=(o-gi)%7===0||Math.floor(a+s[c])%88===0,f=Math.floor((a+s[c])/88),h=Math.sin(a*.11+o*2.1+f*9)*.5+e(a,o)*.8;n.px(a,o,l?"#6a6668":ct(a,o,h)?"#a5a09e":(f+c)%3?"#938e8e":"#878284")}n.rect(0,gi-4,tt,5,"#eceaea"),n.rect(0,gi,tt,1,"#8b8688"),n.rect(0,0,14,gi+4,"#dcdadc"),n.rect(12,0,2,gi+4,"#b9b5ba"),n.rect(2,40,6,11,"#f7f7f8"),n.rect(3,42,4,3,"#a9b4ba"),n.rect(14,2,50,gi+1,"#0f0e12"),n.rect(18,5,41,gi-2,"#1e1c22"),n.rect(18,5,1,gi-2,"#38343e");for(let o of[30,62,88,118])n.rect(15,o,2,9,"#d6a63e");n.rect(48,44,9,3,"#d6a63e"),n.rect(52,41,3,10,"#f0cf6a"),n.rect(53,74,3,14,"#d6a63e"),n.rect(47,78,8,2,"#f0cf6a"),n.rect(34,40,2,2,"#f0cf6a"),n.rect(48,20,3,6,"#f1f1f4"),n.rect(79,10,16,20,"#4b433f"),n.rect(77,8,16,20,"#7a5a24"),n.rect(78,8,14,19,"#d9b257"),n.rect(80,10,10,13,"#a98a45"),n.line(85,16,85,12,"#2a2020"),n.line(85,16,88,19,"#2a2020"),n.rect(82,24,6,1,"#7a5a24"),fy(n);for(let[o,a,c,l]of[[66,160,74,92],[72,126,82,160],[66,160,84,160],[74,92,88,92]])n.line(o,a,c,l,"#17161b",2);n.rect(74,91,15,5,"#2a2830"),n.rect(62,124,24,3,"#2a2830"),hy(n);let r=["#f0592a","#7d4f9e","#2b3560","#f5a623","#5f9e6e","#e23f5a","#3f8fc0","#b48ad0"];for(let o=183;o<bt;o++){let a=o-183,c=126-a,l=338+Math.round(a*.4);for(let f=c;f<l;f++){let h=f+a*.6,u=Math.floor(h/26),d=Math.abs((h%26+26)%26-13),m=Math.floor((a+2)/17),x=Math.abs((a+2)%17-8.5),p=d/13+x/8.5,g="#efe7da";p<.32?g=r[(u*3+m*5+3)%8]:p>.5&&p<.92?g=r[(u*5+m*3+40)%8]:p>1.14&&p<1.5&&(g=r[(u+m*2+(x>6?5:1)+40)%8]),(a===0||f===c||f===l-1)&&(g="#cfc4b4");let M=Math.sin(f*12.9+o*78.2)*43758.5,w=M-Math.floor(M);n.px(f,o,g),w>.86&&n.px(f,o,g==="#efe7da"?"#d9cebd":"#efe7da")}o%2&&(n.rect(l,o,4,1,"#efe7da"),n.rect(c-4,o,4,1,"#efe7da"))}return uy(n),n}function d0(){let n=new ot(tt,34),[t,e,i]=[214,366,15];n.rect(t+3,i+8,3,14,"#1b1a20"),n.rect(e-6,i+8,3,14,"#1b1a20"),n.rect(t+62,i+8,3,14,"#1b1a20");for(let s=0;s<8;s++)for(let r=t;r<e;r++)n.px(r,i+s,s>5?"#7d5330":Math.sin(r*.09+s*3)+Math.sin(r*.31)*.4>.5?"#b27f4c":"#c9955c");n.rect(t,i,e-t,1,"#e6b87c"),n.rect(t+10,i-9,9,11,"#6f9a72"),n.rect(t+10,i-9,3,11,"#8fb88c"),n.rect(t+11,i-9,7,1,"#3f5a44"),n.line(t+12,i-9,t+9,i-13,"#d8a85c");for(let s=0;s<3.15;s+=.1)n.rect(Math.round(t+45-Math.cos(s)*9),Math.round(i+1-Math.sin(s)*8),2,2,"#1d1c22");n.rect(t+34,i-2,5,6,"#2e2c35"),n.rect(t+52,i-2,5,6,"#2e2c35"),n.rect(t+70,i-7,6,9,"#f2e6c4"),n.rect(t+72,i-10,2,3,"#ffc64a"),n.rect(t+88,i+2,17,3,"#1d1c22");for(let s=0;s<5;s++)n.px(t+90+s*3,i+3,s%2?"#e8e8ee":"#4aa0e0");n.disc(t+128,i+1,7,"#2f6b45"),n.rect(t+124,i-7,8,9,"#d8282f"),n.rect(t+124,i-7,2,9,"#ff7a6a"),n.rect(t+127,i-9,2,2,"#ffe08a");for(let[s,r]of[[121,2],[135,1],[128,5],[133,5]])n.rect(t+s,i+r,2,2,"#ff3b3b");return n.outline(Ot)}function ca(n=!1){let t=new ot($r,jr);for(let e=12;e<32;e++)for(let i=3;i<31;i++)t.px(i,e,i%4===0?"#e9f3df":i>25?"#2c6b48":"#3f8f5e");if(n)return t.rect(14,12,6,20,"#e2333f"),t.rect(14,12,2,20,"#ff7a78"),t.rect(3,9,28,5,"#fff3b8"),t.rect(5,8,24,3,"#ffffff"),t.rect(3,13,28,1,"#ffd23f"),t.outline(Ot);t.rect(2,10,30,5,"#4fa56e");for(let e=4;e<32;e+=4)t.rect(e,10,1,5,"#f4faee");t.rect(2,14,30,1,"#2c6b48"),t.rect(14,10,6,22,"#e2333f"),t.rect(14,10,2,22,"#ff7a78");for(let e of[-1,1])t.disc(17+e*6,6,4,"#e2333f"),t.disc(17+e*6,6,1.5,"#8f1d30"),t.rect(17+e*6-2,3,2,1,"#ff9a94");return t.rect(15,5,4,5,"#ff5a5f"),t.outline(Ot)}var gi,Nn,aa,nr,Zh,$r,jr,Kh=ge(()=>{Ve();Ln();Jn();gi=150;Nn=104,aa=42,nr=172,Zh=n=>3+(n-aa)*.245+Math.sin((n-aa)*.42)*2.4;$r=34,jr=34});var p0,m0,$h,jh=ge(()=>{p0=Date.parse("2026-12-24T20:00:00+01:00"),m0="Anito's regalito",$h=["ANITO'S","REGALITO"]});function rt(n,t,e,i,s,{scale:r=1,align:o="left",shadow:a="#15112b"}={}){t=String(t).toUpperCase(),o==="center"&&(e-=Math.floor(to(t,r)/2)),o==="right"&&(e-=to(t,r));let c=(l,f,h)=>{for(let u=0;u<t.length;u++){let d=gy[t.charCodeAt(u)-32];if(d)for(let m=0;m<5;m++)for(let x=0;x<7;x++)d[m]>>x&1&&n.rect(e+l+(u*6+m)*r,i+f+x*r,r,r,Array.isArray(h)?h[x]:h)}};if(a)for(let[l,f]of[[-1,0],[1,0],[0,-1],[0,1],[1,1],[0,2],[1,2]])c(l,f,a);c(0,0,s)}var my,gy,to,Dn=ge(()=>{my="0000000000 00005F0000 0007000700 147F147F14 242A7F2A12 2313086462 3649552250 0005030000 001C224100 0041221C00 14083E0814 08083E0808 0050300000 0808080808 0060600000 2010080402 3E5149453E 00427F4000 4261514946 2141454B31 1814127F10 2745454539 3C4A494930 0171090503 3649494936 064949291E 0036360000 0056360000 0814224100 1414141414 0041221408 0201510906 324979413E 7E1111117E 7F49494936 3E41414122 7F4141221C 7F49494941 7F09090901 3E4149497A 7F0808087F 00417F4100 2040413F01 7F08142241 7F40404040 7F020C027F 7F0408107F 3E4141413E 7F09090906 3E4151215E 7F09192946 4649494931 01017F0101 3F4040403F 1F2040201F 3F4038403F 6314081463 0708700807 6151494543",gy=my.split(" ").map(n=>n.match(/../g).map(t=>parseInt(t,16))),to=(n,t=1)=>(n.length*6-1)*t});function xi(n,t){let{t:e,aim:i,pull:s,run:r,phase:o,air:a,vy:c,blink:l}=t,f=Jr[t.outfit],h=f.legs??xy,u=f.shoes??["#f4efe6","#c9c2c4"];n.clear();let d=a?0:Math.round(r?Math.abs(Math.sin(o))*2:Math.sin(e*2.6)*.5+.5),m=r||t.kiss?1:0,x=Pe-44-d,p=rs-10+m+(t.kiss?1:0),g=t.arms&&t.hold?[.75,t.arms[1]]:t.arms;for(let V=0;V<16;V++){let et=V/15,pt=Math.sin(e*(r?9:2.4)-et*3)*et*(r?1.6:.9),Nt=(r?5:.5)*et*et,Y=a?Math.max(-2,Math.min(5,c*.03))*et*et:0,at=p+5-Nt+pt,ft=et>.93?6:et>.8?8:10,Lt=Math.round(x+11+V-Y);for(let ht=0;ht<ft;ht++){let Ft=Math.round(at-ft/2+ht),Te=ht===ft-1?pn.d:(ht===2||ht===5)&&V>3?pn.h:pn.H;n.px(Ft,Lt,Te),a&&n.px(Ft,Lt+1,Te)}}let M=Pe-14-d,w=(V,et)=>{let pt,Nt,Y,at,ft=rs+(et?3:-2);if(a){let ht=c<0?1:.4;pt=ft+(et?4:0),Nt=M+5,Y=ft+(et?2:-5)*ht,at=Pe-(et?3:2)}else if(r){let ht=Math.sin(o+V),Ft=Math.max(0,Math.cos(o+V));pt=ft+ht*4+1,Nt=M+6-Ft*2,Y=ft+ht*7,at=Pe-1-Ft*5}else pt=ft,Nt=M+6,Y=ft+(et?1:-2),at=Pe-1;let Lt=et?h.front:h.back;if(n.rect(Math.round(Y)-2,Math.round(at)-1,6,2,u[et?0:1]),n.rect(Math.round(Y)-2,Math.round(at),6,1,"#a39ca6"),f.bare){vy(n,ft,M,pt,Nt,Y,at,Lt,h.fold,et?pn.S:pn.s,et);return}n.line(ft,M,pt,Nt,Lt,5),n.line(pt,Nt,Y,at-4,Lt,5),et&&n.line(ft+1,M+3,pt+1,Nt,h.fold),et&&n.line(pt+1,Nt,Y+1,at-3,h.fold)};w(Math.PI,!1),w(0,!0);let A=x+17,E=rs-4+m,b=(V,et,pt,Nt)=>n.line(V[0],V[1],et[0],et[1],pt,Nt),_=Pe-Bl-d+1,T=(V,et,pt)=>{let Nt=[V,_+1],Y=ft=>[Nt[0]+Math.cos(et)*ft,Nt[1]+Math.sin(et)*ft],at=new ot(n.w,n.h);f.reach<13&&at.line(...Y(9),...Y(13),pt?pn.S:pn.s,3),f.sleeve(at,Nt,Y(Math.min(f.reach,13)),pt),pt&&at.outline(Ot);for(let ft=0;ft<at.d.length;ft++)at.d[ft]&&(n.d[ft]=at.d[ft])};if(g&&T(rs-3,g[1],!1),n.rect(E,A+8,9,f.bare?5:6,h.front),n.rect(E,A+8,2,f.bare?5:6,h.back),f.bare&&!r&&!a&&n.rect(E+4,A+12,1,4,"#3f5a86"),f.body(n,E,A),n.map(t.kiss?My:_y,pn,p,x),l&&!t.kiss)for(let V of[10,15])n.rect(p+V,x+11,2,4,pn.S),n.rect(p+V,x+13,2,1,pn.K);t.sweat&&(n.rect(p+8,x+15,4,1,"#ff7a78"),n.rect(p+9,x+14,1,1,"#ff9c90"),n.rect(p+15,x+15,3,1,"#ff7a78"),n.rect(p+11,x+10,1,1,"#9fe4ff")),t.shades&&yy(n,p,x),f.collar(n,E,A);for(let V=0;V<9;V++){let et=Math.round(Math.sin(e*(r?9:2.4)-V*.3)*(V/9)*.8);n.rect(E-1+et,A-1+V,V>6?2:3,1,pn.H),n.px(E+et,A-1+V,pn.h)}if(g){n.outline(Ot),t.sweat&&Sy(n,p,x,e);let V=Math.max(0,-Math.sin(g[0]));T(rs+3+Math.round(V*5),Math.max(-1,g[0]),!0);return}let P=Math.cos(i),C=Math.sin(i),D=rs+eu(i),F=(V,et)=>[D+P*V-C*et,_+C*V+P*et],L=ir-3-s*11,U=F(L,0),B=V=>F(ir+2-V*V*(6+s*3),V*(12-s)),J=[Math.min(U[0],rs)-6,(_+U[1])/2+3];f.sleeve(n,[rs-1,_+1],J,!1),b(J,U,f.cuff,3),b(F(L-2,0),U,pn.s,2),b(F(10,0),F(ir,0),pn.S,2),f.sleeve(n,[rs+1+m,_+1],F(f.reach,0),!0),n.outline(Ot);let z=new ot(n.w,n.h),j=B(-1);for(let V=-7;V<=8;V++){let et=B(V/8);z.line(j[0],j[1],et[0],et[1],Math.abs(V)<2?"#ffd75e":Math.abs(V)>6?"#ffe9a8":"#d9803a",2),j=et}s>0&&(z.line(...U,...F(L+19,0),"#fff1c9"),z.line(...F(L+16,0),...F(L+19,0),"#8af5ff",2),z.line(...U,...F(L+3,0),"#ff5d86",2)),z.outline(Ot);for(let V=0;V<z.d.length;V++)z.d[V]&&(n.d[V]=z.d[V]);b(B(-1),U,"#f4f1ff"),b(B(1),U,"#f4f1ff");let q=F(ir,0);n.rect(Math.round(q[0])-1,Math.round(q[1])-1,3,3,pn.S)}function vy(n,t,e,i,s,r,o,a,c,l,f,h=.3){n.line(i,s,r,o-2,l,3),n.line(t,e,i,s,l,3),f&&n.line(i-1,s+1,r-1,o-3,"#f4c09c");let[u,d]=[t+(i-t)*h,e+(s-e)*h];n.line(t,e,u,d,a,5),n.rect(Math.round(u)-2,Math.round(d)+2,5,1,c)}function yy(n,t,e){n.rect(t+5,e+5,14,1,"#1a1626");for(let i of[8,14])n.rect(t+i,e+4,5,3,"#1a1626"),n.rect(t+i+1,e+4,3,2,"#5a3f86"),n.px(t+i+1,e+4,"#ffffff"),n.px(t+i+2,e+5,"#ff9ac6")}function Sy(n,t,e,i){for(let[s,r]of[[21,0],[-3,.5],[23,.7]]){let o=(i*1.1+r)%1,a=Math.round(e+3+o*13);n.rect(t+s,a+1,2,2,"#7fd4ff"),n.px(t+s,a,"#7fd4ff"),n.px(t+s,a+1,"#ffffff")}}var $e,Ye,Pe,Bl,rs,ir,eu,pn,xy,_y,My,sr=ge(()=>{Ve();Jn();$e=73,Ye=76,Pe=70,Bl=25,rs=36,ir=17,eu=n=>2+Math.round(Math.max(0,-Math.sin(n))*6),pn={H:"#4a2c22",h:"#7d4f38",d:"#331c18",S:"#ffdcbc",s:"#eba888",P:"#ff9c9c",K:"#1b1430",W:"#ffffff",E:"#7a4a2c",M:"#c2485a"},xy={front:"#302e3a",back:"#211f2a",fold:"#4d4a5a"},_y=["......HHHHHHH.......","....HHHHHHHHHHH.....","...HHhhhHHHHHHHH....","..HHhhhhHHHHHHHHH...",".HHHhhHHHHHHHHHHHH..",".HHHHHHHHHHHHHHhHH..","HHHHHHHHHHHHHHHhhHH.","HHHHHHHHHHHHHHHHhHH.","HHHHHHHHHHHHHHHHHHH.","HHHHHHHHHHHSHHHSHHH.","HHHHHdSHHHSSSHSSSHH.","HHHHdSSHHSKKSSSKKSH.","HHHHdsSHSSWKSSSWKS..","HHHHHdSSSSWESSSWES..","HHHHHHsSSSWESSSWES..","HHHHHHsSPPSSSSSSPP..",".HHHHHdsSSSSMMSSS...","..HHHHHdssSSSSSs...."],My=["......HHHHHHH.......","....HHHHHHHHHHH.....","...HHhhhHHHHHHHH....","..HHhhhhHHHHHHHHH...",".HHHhhHHHHHHHHHHH...",".HHHHHHHHHHHHHhHHH..","HHHHHHHHHHHHHHHhHH..","HHHHHHHHHHHHHHHSHH..","HHHHHHHHHHHHHHSSSH..","HHHHHHHHHHHHHSSSSH..","HHHHHdSHHHHSSSSSSS..","HHHHdSSHHHSSSSSSSS..","HHHHdsSHHSSSKSSSKS..","HHHHHdSSHSSSSKKKSSS.","HHHHHHsSSSPPPSSSSSS.","HHHHHHsSSPPPPPSSSS..",".HHHHHdsSSPPPSSSMM..","..HHHHHdssSSSSSSs..."]});function $n(n,t,e){let i=parseInt(n.slice(1),16),s=parseInt(t.slice(1),16),r=o=>Math.round(no(i>>o&255,s>>o&255,e))<<o;return"#"+(r(16)|r(8)|r(0)).toString(16).padStart(6,"0")}function kl(){let n=new ot(tt,bt),t=["#46577c","#64728f","#8e8c9f","#bd9c98","#e6a878","#f9a04a","#ffb63c","#ffce58"];for(let e=0;e<bt;e++){let i=Math.min(.9999,e/130)*(t.length-1),s=Math.floor(i);for(let r=0;r<tt;r++){let o=ct(r,e,i-s)?t[s+1]:t[s],a=Math.hypot((r-eo.x)*.55,e-eo.y);ct(r,e,.95-a/34)&&(o="#ffdf74"),ct(r,e,1.1-a/17)&&(o="#fff0a8"),n.px(r,e,o)}}return n.disc(eo.x,eo.y,10,"#fff6c8"),n.disc(eo.x,eo.y,8,"#ffffff"),n}function b0(n){let t=new ot(n,90),e=Re(33);for(let i=0;i<34;i++){let s=2+e()*78,r=e()*n,o=60+e()*150,a=1.5+e()*3.5*(1-s/130),c=(e()-.6)*.05,l=s/80,f=l>.62?"#c98a7c":l>.35?"#a3a0b2":"#8b98b4",h=l>.62?"#ffc27a":l>.35?"#edc3a6":"#c3c6d4";for(let u=0;u<o;u++){let d=Math.sin(u/o*Math.PI),m=a*d*(.7+.3*Math.sin(u*.13+i)),x=s+u*c+Math.sin(u*.045+i)*1.6;for(let p=-m;p<=m;p++){let g=Math.floor(r+u)%n,M=Math.round(x+p);ct(g,M,.25+d*.6-Math.abs(p)/(m+1.5)*.4)&&t.px(g,M,p>m*.1?h:f)}}}return t}function by(n,t,e){let i="#f3cfa0",s="#c79a86",r="#8d6b78",o="#5b4660";for(let c=88;c<=e;c++){let l=c>e-14?3:2;for(let f=-l;f<=l;f++)n.px(t+f,c,f>0?i:f===0?s:r)}let a=(c,l,f)=>{for(let h=-l;h<=l;h++)n.px(t+h,c,f??(h>l*.35?i:h>-l*.3?s:r))};for(let c=40;c<60;c++)n.rect(t,c,c>48?2:1,1,Math.floor((c-40)/4)%2?"#fff0e0":"#d8402f");for(let[c,l,f]of[[60,2],[61,2,o],[62,2],[63,3],[64,3,o],[65,3],[66,4],[67,4,o],[68,3],[69,5],[70,5,o],[71,4],[72,6],[73,6,o],[74,5],[75,8],[76,10],[77,11,o],[78,11],[79,11,"#ffd98a"],[80,11,o],[81,10],[82,8,r],[83,6,r],[84,5,r],[85,4,r],[86,3,r],[87,3,r]])a(c,l,f);n.px(t-6,71,"#fff0e0"),n.px(t+6,68,"#fff0e0")}function wy(n,t,e){let i="#b98084",s="#e3ac8c",r=(o,a,c,l)=>{for(let f=0;f<a;f++){let h=l(f/(a-1));for(let u=Math.round(e-c+h);u<e;u++)n.px(o+f,u,f>a/2?s:i)}};r(t,7,40,()=>0),n.rect(t+2,e-38,3,4,"#f7b45c"),n.rect(t+1,e-26,5,1,"#7f5a6c"),n.rect(t+1,e-14,5,1,"#7f5a6c"),r(t+11,7,38,o=>Math.abs(o-.5)*6),r(t+22,7,41,o=>o*8),r(t+33,6,36,o=>(1-o)*5)}function Hl(n){let t=new ot(n,bt),e=Re(8);for(let i=0;i<n;i++){let s=Math.round(119-Math.sin(i*.021+1)*5-Math.sin(i*.055)*2.5-Math.sin(i*.17)*.8);for(let r=s;r<140;r++)t.px(i,r,ct(i,r,(r-s)/14)?"#eda35f":"#b98390")}wy(t,300,131);for(let i=0;i<17;i++){let s=Math.floor((17-i)*.32);t.rect(270+s,113+i,5,1,"#a8727c"),t.rect(286-s,113+i,5,1,"#d99d84")}for(let i=0;i<n;){let s=4+Math.floor(e()*9),r=4+Math.floor(e()*9),o=["#a9707a","#bb7f7c","#c98c7c","#96657a"][Math.floor(e()*4)];t.rect(i,132-r,s,r+12,o),t.rect(i+s-1,132-r,1,r+12,$n(o,"#ffcf8c",.5));for(let a=0;a<3;a++)e()<.5&&t.px(i+1+e()*(s-2),134-r+e()*r,"#ffdc8a");i+=s}return by(t,86,136),t}function Ey(n,t,e,i,s,r,o,a){let c=Object.fromEntries(Object.entries(ha).map(([u,d])=>[u,$n(d,As,r)])),l=e-s;n.rect(t,l,i,bt-l,c.mid);for(let u=l;u<e;u++)for(let d=0;d<i;d++)u%3===0&&ct(t+d,u,.3)&&n.px(t+d,u,c.shade);if(a==="gable"){let u=Math.floor(i/2);for(let p=0;p<=u;p++){let g=l-Math.floor(p*.55);n.rect(t+p,g,i-p*2,1,c.mid),n.px(t+p,g-1,c.trim),n.px(t+i-1-p,g-1,c.trim)}let d=Math.max(5,Math.floor(i*.36))|1,m=t+u,x=l+Math.floor(s*.12);for(let p=0;p<s*.75;p++){let g=(d-1)/2,M=p<g?Math.round(Math.sqrt(g*g-(g-p)**2)):g;n.rect(m-M,x+p,M*2+1,1,p%5===4?c.shade:c.dark)}}else n.rect(t,l-1,i,1,c.trim),n.rect(t+2,l-4,4,3,c.roof),i>14&&(n.line(t+i-5,l-7,t+i-5,l-2,c.dark),n.line(t+i-7,l-6,t+i-3,l-6,c.dark));n.rect(t,l,1,e-l,c.shade),n.rect(t+i-1,l,1,e-l,c.lit);let f=s>20?6:4,h=u=>a==="gable"&&Math.abs(u+1-(t+i/2))<i*.26+1;for(let u=l+3;u<e-2;u+=f)for(let d=t+2;d<t+i-3;d+=f-1){if(h(d))continue;let m=o();n.rect(d,u,2,f>4?3:2,m<.16?"#ffd878":c.dark),f>4&&m>.72?n.rect(d-1,u-1,4,2,$n("#3f7a52",As,r)):f>4&&m>.4&&n.rect(d,u,2,1,c.trim)}}function w0(n){let t=new ot(n,bt),e=Re(61);[[134,7,9,.62],[140,10,12,.46],[148,13,17,.32],[158,16,22,.17],[174,23,31,.03]].forEach(([c,l,f,h],u)=>{for(let d=-Math.floor(e()*f);d<n;){let m=Math.round(f*(.8+e()*.5));Ey(t,d,c,m,Math.round(l*(.85+e()*.35)),h,e,u>1&&e()<.55?"gable":"flat"),d+=m+(e()<.25?1:0)}for(let d=0;d<13;d++){let m=e()*n,x=1.5+u*.6;t.disc(m,c,x,$n("#3d4f35",As,h)),t.disc(m+1,c-1,x-1,$n("#6d7d3f",As,h))}});let[s,r,o,a]=[250,131,306,178];for(let c=r;c<a;c++){let l=(c-r)/(a-r),f=Math.round(no(s,o,l)),h=Math.round(2+l*30);for(let u=0;u<h;u++){let d=u<h*.16||u>h*.84;t.px(f-u,c,d?$n("#c79a86",As,.4-l*.3):$n("#6b5566",As,.55-l*.5))}c%5<2&&t.rect(f-Math.round(h/2),c,l>.5?2:1,1,"#ffe2b0")}for(let c=s;c<=o+26;c++){let l=S0((c-s)/(o-s)),f=Math.round(no(124,128,l)-Math.floor((c-s)/14)%2*(1+l*2)),h=Math.round(no(r,a,l)),u=.5-l*.45;for(let d=f;d<h;d++){let m=(d-f)/Math.max(1,h-f)*6,x=Math.floor((c-s)/2)%3,p=ha.lit;m%1<.2?p=ha.trim:x===1&&m%1>.35&&l>.12&&(p=(c*7+Math.floor(m)*5)%11<2?"#ffd878":ha.dark),t.px(c,d,$n(p,As,u))}t.px(c,f-1,$n(ha.roof,As,u))}for(let[c,l,f]of[[.35,.3,"#e8e0dc"],[.55,.7,"#c23b3b"],[.78,.28,"#f3efe8"]]){let h=Math.round(no(r,a,c)),u=Math.round(no(s,o,c)-(2+c*30)*l),d=Math.round(2+c*3);t.rect(u-d/2,h-d/2,d+1,Math.ceil(d/2)+1,f),t.rect(u-d/2,h+1,d+1,1,"#3a2a3a")}return t.rect(112,149,57,30,"#d9b48e"),t.rect(112,148,57,1,"#fbe0b4"),t.rect(168,149,1,30,"#fbe0b4"),rt(t,"VALLEKAS",117,151,["#c8283c","#c8283c","#c8283c","#a02244","#a02244","#7a1f48","#7a1f48"],{shadow:null}),t}function Ty(n,t,e,i){n.rect(t,e-3,2,3,i),n.rect(t,e-5,2,2,"#3a2430")}function E0(n){let t=new ot(n,bt),e=n/442,i=[[221,169,60],[84,150,40],[350,150,40],[134,160,38],[303,161,36],[30,143,42],[408,143,42]];for(let[s,r,o]of i){let a=s*e;for(let c=Math.max(0,Math.floor(a-o*1.7));c<Math.min(n,a+o*1.7);c++){let l=(c-a)/o,f=Math.round(r+30*l*l);for(let h=f;h<bt;h++){let u=h-f,d=S0(.55-l*Math.sign(a-n/2||1)*-.45-u/34),m=ct(c,h,d)?Kn.lit:Kn.mid;d<.2&&ct(c,h,.5-d*2)&&(m=Kn.low),u===0&&(m=Kn.rim);let x=Math.round(a+Math.sin(u*.22)*5+u*.5);u>0&&Math.abs(c-x)<1+u*.05&&(m="#c9ab6c"),t.px(c,h,m)}}for(let[c,l]of[[-7,"#c95a4a"],[-4,"#e8dccb"],[9,"#4c6a94"]])Ty(t,Math.round(a+c),Math.round(r+30*(c/o)**2)+1,l)}return t}function T0(n,t,e,{top:i,hair:s,long:r,legs:o="#3d5275",s:a=1}){let c=new ot(n.w,60),l=50,f=(h,u,d,m,x)=>c.rect(Math.round(t+h*a),Math.round(l+u*a),Math.round(d*a),Math.round(m*a),x);f(-6,-3,12,3,o),f(-5,-10,10,8,i),f(-4,-11,8,2,i),f(3,-10,2,7,$n(i,"#ffd27a",.35)),f(-5,-10,2,8,$n(i,"#1c1630",.35)),f(-1,-12,2,2,"#e0a184"),f(-3,-17,6,5,s),f(-2,-18,4,1,s),r&&f(-3,-13,6,7,s),f(2,-17,1,r?9:4,$n(s,"#ffb85c",.5)),c.outline("#241a2c");for(let h=0;h<60;h++)for(let u=Math.max(0,Math.round(t-12*a));u<Math.min(n.w,t+12*a);u++){let d=c.d[h*c.w+u],m=Math.round(e)-l+h;d&&m>=0&&m<n.h&&(n.d[m*n.w+u]=d)}}function Ay(n,t,e,i,s,r){for(let o=0;o<4;o++)for(let a=0;a<i;a++)n.px(t+a-o,e+o,Math.floor((a+40)/3)%2?s:r);n.rect(t-3,e+4,i,1,"#33402c")}function R0(n){let t=new ot(n,bt),e=Re(99);for(let s=0;s<n;s++){let r=175+Math.round(Math.sin(s*.03)*1.4+Math.sin(s*.4)*.6);for(let o=r;o<bt;o++){let a=(o-r)/40,c=ct(s,o,.75-a*1.7)?Kn.lit:ct(s,o,1.45-a*1.5)?Kn.mid:ct(s,o,2.1-a*1.6)?Kn.low:Kn.dark;o===r&&(c=Kn.rim),t.px(s,o,c)}}for(let s=0;s<9;s++){let[r,o,a]=[e()*n,190+e()*22,8+e()*14];for(let c=-3;c<=3;c++)for(let l=-a;l<a;l++)(l/a)**2+(c/3)**2<1&&ct(Math.round(r+l),Math.round(o+c),.4)&&t.px(r+l,o+c,"#94834a")}for(let s=0;s<420;s++){let r=e()*n,o=178+e()*38;t.line(r,o,r+(e()<.5?1:-1),o-2-e()*2,o<192?e()<.4?Kn.rim:Kn.low:e()<.4?Kn.mid:"#38502f")}let i=[[22,181,[1,0],"#d9d0e4","#7d6aa8"],[92,180,[3,2,6],"#f0e6d2","#c25a5a"],[158,181,[7],"#d8e4e8","#4f86a8"],[312,181,[5,0],"#f0e6d2","#4a7a6c"],[382,180,[4,1,3],"#f2dcc0","#c97a3c"],[452,181,[2,6],"#d9d0e4","#a84a6a"]];for(let[s,r,o,a,c]of i){let l=o.length;Ay(t,s-l*7,r-2,l*14+2,a,c),o.forEach((f,h)=>T0(t,Math.round(s+(h-(l-1)/2)*13),r,A0[f]))}return t}function C0(n){let t=new ot(n,30);for(let[e,i]of[[70,[6,2,4]],[452,[5,7]]])i.forEach((s,r)=>T0(t,e+r*19,34,{...A0[s],s:1.5}));return t}var no,S0,As,eo,ha,Kn,A0,nu=ge(()=>{Ve();Dn();Ln();no=(n,t,e)=>n+(t-n)*e,S0=n=>Math.max(0,Math.min(1,n));As="#e89a62",eo={x:216,y:115};ha={lit:"#cf6c49",mid:"#ad4f3b",shade:"#7c3837",dark:"#4a2733",roof:"#8d4238",trim:"#e9a878"};Kn={rim:"#e2cb62",lit:"#a5ab48",mid:"#7a8f3e",low:"#5c7638",dark:"#445c33"};A0=[{top:"#e8943a",hair:"#2c1c22",legs:"#4a4a58"},{top:"#e9e0cc",hair:"#8a7a70"},{top:"#4f6f9e",hair:"#5a3524",long:!0,legs:"#7f9cc4"},{top:"#f0ece4",hair:"#7a4a2c",long:!0},{top:"#a83e44",hair:"#33201f",long:!0,legs:"#2c2836"},{top:"#d99ab8",hair:"#4a2c22",long:!0},{top:"#2f3a5c",hair:"#1f1820"},{top:"#b0702f",hair:"#3a2620"}]});var ua,Cy,Iy,iu,I0,P0,Py,zl,Ct,io,rr=ge(()=>{kh();Ln();jt.enabled=!1;ua=matchMedia("(hover: none) and (pointer: coarse)").matches,Cy=navigator.standalone===!0||matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches,Iy=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,iu=ua&&Iy&&!Cy&&location.protocol!=="file:";document.documentElement.classList.toggle("can-install",iu);I0=n=>{let t=new Wn;t.setAttribute("position",new hn([0,0,0,1,0,0,1,1,0,0,1,0],3));let[e,i]=n?[1,0]:[0,1];return t.setAttribute("uv",new hn([e,0,i,0,i,1,e,1],2)),t.setIndex([0,1,2,0,2,3]),t},P0=I0(!1),Py=I0(!0),zl=class{constructor(t){this.canvas=t,this.renderer=new Il({canvas:t,antialias:!1}),this.renderer.outputColorSpace=qs,this.renderer.setPixelRatio(1),this.renderer.setSize(tt,bt,!1),this.scene=new Lo,this.camera=new Br(0,tt,0,bt,-10,10),window.addEventListener("resize",()=>this.fit()),window.addEventListener("orientationchange",()=>[50,300,700].forEach(e=>setTimeout(()=>this.fit(),e))),this.fit()}fit(){let t=window.devicePixelRatio||1,[e,i]=[innerWidth,innerHeight];this.turned=ua&&i>e&&e<600;let[s,r]=this.turned?[i,e]:[e,i],o=Math.min(s*t/tt,r*t/bt),a=(o>=1&&!(ua&&t>=2)?Math.floor(o):o)/t,c=this.canvas.style;c.width=tt*a+"px",c.height=bt*a+"px",c.left=Math.round((e-tt*a)/2*t)/t+"px",c.top=Math.round((i-bt*a)/2*t)/t+"px",c.transform=this.turned?"rotate(90deg)":"",document.body.classList.toggle("turned",this.turned)}locate(t){let e=this.canvas.getBoundingClientRect(),[i,s]=this.turned?[(t.clientY-e.top)/e.height,(e.right-t.clientX)/e.width]:[(t.clientX-e.left)/e.width,(t.clientY-e.top)/e.height];return[Math.max(0,Math.min(1,i))*tt,Math.max(0,Math.min(1,s))*bt]}view(t,e,i){let[s,r]=[tt/i,bt/i],o=(f,h)=>Math.round(Math.max(0,Math.min(h,f))*i)/i,[a,c]=[o(t-s/2,tt-s),o(e-r/2,bt-r)],l=this.camera;l.left===a&&l.top===c&&l.right===a+s||(Object.assign(l,{left:a,right:a+s,top:c,bottom:c+r}),l.updateProjectionMatrix(),this.overlay&&(this.overlay.position.set(a,c,0),this.overlay.scale.set(s,r,1)))}sprite(t,e,i,s){let r=new Xn(P0,new Dr({map:t,transparent:!0,depthTest:!1,depthWrite:!1,side:qn}));return r.scale.set(e,i,1),r.renderOrder=s,r.frustumCulled=!1,this.scene.add(r),r}remove(t){this.scene.remove(t),t.material.dispose()}points(t,e,i){let s=new Wn;s.setAttribute("position",new An(new Float32Array(t*3),3)),s.setAttribute("color",new An(new Float32Array(t*3),3));let r=new Fo(s,new Ur({size:e,sizeAttenuation:!1,vertexColors:!0,depthTest:!1,transparent:!0}));return r.renderOrder=i,r.frustumCulled=!1,this.scene.add(r),r}render(){this.renderer.render(this.scene,this.camera)}},Ct=(n,t,e)=>n.position.set(Math.round(t),Math.round(e),0),io=(n,t)=>n.geometry=t?Py:P0});function Ui(n,{t,talk:e=!1,cheer:i=!1,ill:s=0,face:r=null,look:o=null,shades:a="on"}){n.clear();let c=u=>Math.sin(t*(i?14:3)+u*1.3)*(i?2.2:.9),l=s*5,f=[[4,16],[5,7],[12,3],[20,3],[28,11]];f.forEach(([u,d],m)=>n.line(On,14,u,d+l+c(m),"#4f7434",4)),f.forEach(([u,d],m)=>{n.line(On,13,u,d+l+c(m),s>.5?"#8a9440":"#73994a",3),n.line(On,12,u,d-1+l+c(m),s>.5?"#b3b75a":"#9dbd66",1)});for(let u=13;u<41;u++){let d=(u-13)/27,m=u<15?4+(u-13):u>38?3-(u-38):6.4-d*2.6,x=On+Math.sin(d*2.4)*.8;for(let p=Math.round(x-m);p<=Math.round(x+m);p++){let g=(p-x)/m,M=ct(p,u,s*2.2-(1-d)*1.1),[w,A,E]=M?["#6b8a34","#c3d873","#94b548"]:["#cf5a1c","#ffa04e","#f27a26"];n.px(p,u,ct(p,u,g*1.1-.15)?w:ct(p,u,-g*.9-.1)?A:E)}}if(o==="summer")return Ny(n,t,e,i,a),void n.outline(Ot);for(let[u,d]of[[27,-3],[33,-3],[38,-2]])for(let m=-5;m<=5;m++){let x=On+m,p=Math.round(u+m/5*d*.5);n.get(x,p)&&n.px(x,p,"#8f6a2c")}if(Ly.forEach(([u,d,m],x)=>{let p=(Math.floor(t*3)+x)%3!==0;n.px(u,d-1,"#2a2530"),n.rect(u,d,2,2,p?m:"#8a6a72"),p&&n.px(u,d,"#ffffff")}),r)return Dy(n,t,r),void n.outline(Ot);let h=t%2.7<.1;for(let u of[12,18])n.rect(u,h?19:18,2,h?1:2,"#17121c"),h||n.px(u,18,"#ffffff");n.rect(10,20,2,2,"#ff6fb5"),n.rect(20,20,2,2,"#ff6fb5"),i||e&&Math.floor(t*9)%2?(n.rect(13,21,6,1,"#2a1420"),n.rect(14,22,4,2,"#4a1626"),n.rect(15,23,2,1,"#ff7a8a")):(n.px(13,21,"#2a1420"),n.rect(14,22,4,1,"#2a1420"),n.px(18,21,"#2a1420")),n.outline(Ot)}function Ny(n,t,e,i,s){let[r,o,a]=["#2f86e0","#1d5aae","#6ab8ff"],c=Math.sin(t*(i?14:3))*(i?2.5:.7);for(let h of[-1,1]){let u=i?22:31;n.line(On+h*8,28,On+h*12,u+c*h,"#73994a",2),n.px(On+h*12,u+c*h,"#9dbd66"),n.line(On+h*6,26,On+h*9,26+(u-26)*.5+c*h*.4,h<0?r:o,4)}for(let h=24;h<37;h++){let u=(h-13)/27,d=7.8-u*2.3,m=On+Math.sin(u*2.4)*.8,x=h<27?2:h>33?1.6:.9;for(let p=Math.round(m-d);p<=Math.round(m+d);p++)Math.abs(p-m)<x||n.px(p,h,p>m+d*.55?o:p<m-d*.7?a:r)}let l=(h,u,d,m)=>{for(let[x,p]of[[0,-1],[-1,0],[1,0],[0,1]])n.px(h+x,u+p,d);n.px(h,u,m)};l(11,28,"#ffffff","#ffd23f"),l(21,29,"#ffe36b","#ff7a4a"),l(12,34,"#ff8fc0","#ffffff"),l(20,34,"#ffffff","#ff6fb5");for(let[h,u]of[[9,31],[13,31],[19,31],[22,26]])n.px(h,u,"#8fe08a");for(let h of[-1,1])n.rect(On+(h<0?-5:2),24,4,2,a),n.px(On+h*2+(h<0,0),26,a);if(n.rect(9,20,2,2,"#ff6fb5"),n.rect(21,20,2,2,"#ff6fb5"),s==="up"){for(let h of[11,17])n.rect(h,17,4,4,"#ffffff"),n.rect(h+1,18,2,2,"#17121c");n.rect(15,21,3,3,"#4a1626"),n.px(16,23,"#ff7a8a")}else i||e&&Math.floor(t*9)%2?(n.rect(13,21,6,1,"#2a1420"),n.rect(14,22,4,2,"#4a1626"),n.rect(15,23,2,1,"#ff7a8a")):(n.px(13,21,"#2a1420"),n.rect(14,22,4,1,"#2a1420"),n.px(18,21,"#2a1420"));let f=s==="up"?13:17;n.rect(9,f,14,1,"#0b0912");for(let h of[10,17])n.rect(h,f,5,3,"#0b0912"),n.rect(h+1,f+1,1,1,"#ffffff"),n.px(h+2,f,"#8f9ad8")}function Dy(n,t,e){let i="#17121c";if(e==="strain"||e==="blast")for(let[s,r]of[[11,1],[19,-1]])n.px(s,17,i),n.px(s+r,18,i),n.px(s+r*2,18,i),n.px(s,19,i);else for(let s of[12,18])n.rect(s-1,17,3,1,"#4f6a28"),n.rect(s,18,2,1,i),n.rect(s-1,20,3,1,"#7a5a86");if(e==="strain"){n.rect(8,20,3,3,"#e86f8a"),n.rect(21,20,3,3,"#e86f8a"),n.rect(12,21,8,3,i);for(let s=13;s<19;s+=2)n.rect(s,22,1,1,"#ffffff")}else if(e==="blast")n.rect(13,21,6,5,i),n.rect(14,24,4,1,"#ff7a8a");else if(e==="relief")n.px(13,21,i),n.rect(14,22,4,1,i),n.px(18,21,i),n.rect(10,20,2,2,"#ff6fb5"),n.rect(20,20,2,2,"#ff6fb5");else for(let s=0;s<7;s++)n.px(12+s,22+Math.round(Math.sin(s*1.9+t*8)*.8),i);if(e!=="relief"){let s=15+t*9%7;n.rect(23,s,2,2,"#9fe4ff"),n.rect(7,15+(t*9+3.5)%7,2,2,"#9fe4ff")}}function N0(){let n=new ot(13,20);n.line(6,0,6,4,"#d8b27a");for(let[t,e]of[[2,7],[3,3],[9,3],[11,6]])n.line(6,7,t,e,"#86ab54",1);return n.rect(4,7,5,6,"#f27a26"),n.rect(5,13,4,3,"#f27a26"),n.rect(5,16,2,2,"#cf5a1c"),n.rect(4,7,1,6,"#ffa04e"),n.px(5,9,"#17121c"),n.px(7,9,"#17121c"),n.rect(5,11,3,1,"#4a1626"),n.px(8,14,"#ff4fc0"),n.px(5,13,"#ffffff"),n.outline(Ot)}function _i(n,{x:t,y:e,w:i,lines:s,shown:r=1/0,t:o,carrot:a=!1,cheer:c=!1,more:l=!1,compact:f=!1,ill:h=0,face:u=null,look:d=null,shades:m="on"}){let x=f?29:Math.max(a?44:0,14+s.length*13),[p,g,M,w]=a?["#ffa04e","#24472f","#2f5f3e","#3b7a4e"]:["#ffd23f","#7c1f33","#8d2438","#a82c42"];for(let P=0;P<x;P++)for(let C=0;C<i;C++){let D=Math.min(C,P,i-1-C,x-1-P);n.px(t+C,e+P,D===0?Ot:D===1?p:D===2?g:ct(C,P,P/x)?M:w)}let A=s.join("").length,E=r,b=a?Fe+4:0;if(a){Ui(L0,{t:o,talk:r<A,cheer:c,ill:h===!0?.55:h,face:h===!0&&r>=A?"ill":u,look:d,shades:m});let P=f?-11:1;for(let C=0;C<Math.min(Ze,x-P-2);C++)for(let D=0;D<Fe;D++){let F=L0.d[C*Fe+D],L=e+C+P;F&&L>=0&&L<n.h&&(n.d[L*n.w+t+5+D]=F)}}let _=t+b+(i-b)/2,T=e+Math.round((x-s.length*(f?11:13)+(f?3:6))/2);if(s.forEach((P,C)=>{rt(n,P.slice(0,Math.max(0,E)),Math.round(_-to(P)/2),T+C*(f?11:13),f&&C===0?"#ffe36b":"#fff8ec"),E-=P.length}),l&&E>=0&&Math.floor(o*3)%2)for(let P=0;P<4;P++)n.rect(t+i-14+P,e+x-9+P,7-P*2,1,"#ffe36b")}var Fe,Ze,On,Ly,L0,da=ge(()=>{Ve();Dn();Jn();Fe=32,Ze=42,On=16,Ly=[[9,25,"#5fe06a"],[15,29,"#f4f6ff"],[22,22,"#ff5a6a"],[18,34,"#ff4fc0"],[11,33,"#5fe06a"],[15,38,"#f4f6ff"]];L0=new ot(Fe,Ze)});function pa(n,t,e,i,s,r,o){if(o<=0)return;let[a,c]=[Math.max(1,i*o),Math.max(1,s*o)];for(let l=-Math.ceil(c)-2;l<=c+2;l++)for(let f=-Math.ceil(a)-2;f<=a+2;f++){let h=Math.hypot(f/a,l/c);if(h>1.12)continue;let u=Math.round(t+f),d=Math.round(e+l);if(h>1){ct(u,d,.55)&&n.px(u,d,"#ffffff");continue}let x=(Math.atan2(l/c,f/a)/Math.PI*1.5+Math.log(h+.06)*2.1+r*1.9)%1,p=(x<0?x+1:x)*.55+(1-h)*.5,g=Math.min(4.999,p*5);n.px(u,d,ct(u,d,g%1)?D0[Math.floor(g)+1]:D0[Math.floor(g)])}}var D0,su=ge(()=>{Ve();D0=["#2a1a6a","#5a3ad0","#b14fe8","#ff6ac0","#ffd23f","#ffffff"]});function mn(n,t,e=Ot){if(!(t<=0))for(let i=0;i<bt;i++)for(let s=0;s<tt;s++)ct(s,i,t)&&n.px(s,i,e)}var os,jn,ru,Oy,Uy,Fy,so,ro,as,By,Qn,Gl,ma=ge(()=>{Ve();Dn();da();sr();Jn();Ln();Kh();rr();su();os=197,jn={x:132,y:200},ru=318,Oy=178,Uy=[{act:"wake",time:1.4},{say:["HEY, IT'S CHRISTMAS!","AND YOU GET A PRESENT!"],pose:"happy"},{act:"party",time:2.6},{act:"run",time:1.9},{act:"reach",time:1.7},{act:"poof",time:1.1},{act:"search",time:2},{say:["WHAT?! WHERE DID IT GO?"],pose:"shock"},{act:"carrot",time:1.9},{say:["PSST! ANA! OVER HERE!","I SAW THE WHOLE THING!"],pose:"think",carrot:!0},{say:["YOU NEED TO GO","ON AN ADVENTURE TO FIND OUT","WHAT THE PRESENT IS!"],pose:"think",carrot:!0},{say:["DO MY QUESTS","AND I'LL HELP YOU!"],pose:"happy",carrot:!0},{say:["JUST DON'T HIT THE RED ONIONS.","THEY DO NOT AGREE WITH ME..."],pose:"think",carrot:!0,ill:!0},{act:"ready",time:1.5}],Fy=n=>[{act:"arrive",time:1.3},{say:["YOU DID IT, ANA!","BEST ARCHER IN VALLEKAS,","FASTEST FEET ON GRAN VIA!"],pose:"happy",carrot:!0},n>0?{say:["SORRY ABOUT THE SMELL.","LET'S NEVER SPEAK OF IT."],pose:"think",carrot:!0}:{say:["AND NOT ONE SINGLE ONION!","MY TUMMY THANKS YOU."],pose:"happy",carrot:!0},{say:["NOW, LOOK WHAT I FOUND..."],pose:"think",carrot:!0},{act:"deliver",time:1.5},{act:"open",time:2.4},{say:["WOW... WHAT IS IT?"],pose:"think"},{act:"suck",time:3.9}],so={x:97,y:92},ro=32,as=n=>Math.max(0,Math.min(1,n)),By=n=>n*n*(3-2*n),Qn=(n,t,e)=>n+(t-n)*e,Gl=class{constructor(t,{burst:e,sfx:i}){this.burst=e,this.sfx=i;let s=(r,o)=>t.sprite(r.texture(),r.w,r.h,o);this.room=s(u0(),43),this.lights=[s(Jh(0),44),s(Jh(1),44)],this.gift=s(ca(),47),this.closedTex=this.gift.material.map,this.openTex=ca(!0).texture(),this.ornament=s(N0(),45),this.carrotPix=new ot(Fe,Ze),this.carrotTex=this.carrotPix.texture(),this.carrot=t.sprite(this.carrotTex,Fe*2,Ze*2,46),this.pix=new ot($e,Ye),this.tex=this.pix.texture(),this.girl=t.sprite(this.tex,$e*2,Ye*2,46),this.table=s(d0(),47),Ct(this.table,0,bt-34),this.reset(),this.show(!1)}show(t){for(let e of[this.room,...this.lights,this.gift,this.ornament,this.carrot,this.girl,this.table])e.visible=t}reset(t="intro",{outfit:e="pajamas",farts:i=0}={}){let s=t==="ending";this.kind=t,this.outfit=e,this.script=s?Fy(i):Uy,this.opened=!1,this.giftAt={...jn},this.t=0,this.i=0,this.s=0,this.x=s?236:ru,this.face=-1,this.gone=s,this.landed=s,this.done=!1,this.beat=0}get step(){return this.script[Math.min(this.i,this.script.length-1)]}next(){if(this.i++,this.s=0,this.beat=0,this.i>=this.script.length){this.done=!0;return}let{act:t,pose:e}=this.step;t==="party"&&this.sfx.xmas(),t==="poof"&&(this.gone=!0,this.burst(jn.x,jn.y-14,["#ffffff","#fff3b8","#c9cdf2"],46,120),this.burst(jn.x,jn.y-14,["#4fa56e","#e2333f"],18,80),this.sfx.vanish()),t==="ready"&&this.sfx.level(),t==="suck"&&this.sfx.portal(3.4),t==="deliver"&&(this.gone=!1,this.sfx.whoosh()),e==="shock"&&this.sfx.bad()}press(t,e){if(e<18&&t>tt-44)this.done=!0;else if(this.step.say){let i=this.step.say.join("").length;this.s*ro<i?this.s=i/ro:this.next()}}key(t){t==="Escape"&&(this.done=!0),(t==="Enter"||t==="Space")&&this.press(0,99)}update(t){if(this.done)return;this.t+=t;let e=this.s;this.s+=t;let{act:i,say:s,time:r}=this.step;if(s){let c=Math.floor(this.s*ro);c>Math.floor(e*ro)&&c%3===0&&c<s.join("").length&&this.sfx.type();return}let o=as(this.s/r),a={party:6,run:5}[i];if(a&&Math.floor(o*a)>this.beat&&(this.beat=Math.floor(o*a),this.sfx.jump(),this.burst(this.x,os-78,["#ff4f86","#ffe36b","#ffffff"],9,90)),i==="party"&&(this.x=ru+Math.sin(o*Math.PI*3)*22),i==="run"&&(this.x=Qn(ru,214,o)),i==="reach"&&(this.x=Qn(214,Oy,By(o))),i==="deliver"){let c=as(o/.6),l=o>.6?Math.abs(Math.sin((o-.6)/.4*Math.PI*2))*12*(1-o)*2:0;this.giftAt={x:180,y:Qn(-10,202,c*c)-l},e<r*.6&&this.s>=r*.6&&(this.sfx.thud(),this.burst(180,200,["#ffffff","#efe7da","#ffe36b"],24,100))}if(i==="open"&&e<1.1&&this.s>=1.1&&(this.opened=!0,this.sfx.gold(),this.sfx.level(),this.burst(180,178,["#ffffff","#ffe36b","#ffd23f"],70,190)),i==="suck"&&this.s<3.3){let c=Math.random()*Math.PI*2,[l,f]=[180+Math.cos(c)*110,168+Math.sin(c)*70];this.burst(l,f,["#ffffff","#ff6ac0","#ffd23f","#b14fe8"],1,20),e<2.45&&this.s>=2.45&&this.sfx.whoosh()}i==="open"&&this.opened&&Math.random()<.5&&this.burst(Math.random()*tt,6,["#ff4f86","#ffe36b","#5fe06a","#4fc3ff","#ffffff"],1,30),i==="carrot"&&(e<.75&&this.s>=.75&&(this.sfx.whoosh(),this.burst(so.x,so.y+8,["#6aa86c","#4b8f58","#ffd86a"],16,70)),e<1.45&&this.s>=1.45&&(this.landed=!0,this.sfx.poof(),this.burst(jn.x,os-4,["#ffa04e","#ffe36b","#ffffff"],26,110))),this.s>=r&&this.next()}render(){let{act:t,pose:e}=this.step,{t:i,s}=this,r=t?as(s/this.step.time):0,o={arms:[1.3,1.85],hop:0,run:!1,phase:0,blink:i%3.1<.12,shake:0};if(this.face=-1,t==="wake"){let u=Math.sin(as(r*1.2)*Math.PI);o.arms=[Qn(1.3,-1.1,u),Qn(1.85,4.2,u)],o.blink=r<.8}else e==="happy"?(o.hop=Math.abs(Math.sin(s*9))*4,o.arms=[-.4+Math.sin(s*18)*.25,3.5-Math.sin(s*18)*.25]):t==="deliver"?o.arms=[-.9,4.1]:t==="open"?(o.arms=this.opened?[-1,4.1]:[.5,.8],o.hop=this.opened?Math.abs(Math.sin(s*8))*12:0):t==="suck"?(o.arms=[-1,4.1],o.hop=s>.5?9:0):t==="finale"?(o.hop=Math.abs(Math.sin(s*7))*20,o.arms=[-.9+Math.sin(s*20)*.3,4-Math.sin(s*20)*.3],this.face=Math.floor(s*7/Math.PI)%2?1:-1,o.blink=!0):t==="party"?(o.hop=Math.abs(Math.sin(r*Math.PI*6))*22,o.arms=[-.9+Math.sin(s*20)*.3,4-Math.sin(s*20)*.3],this.face=Math.floor(r*6)%2?1:-1,r>.9&&(this.face=-1),o.blink=!0):t==="run"?(o.run=!0,o.phase=s*12,o.hop=Math.abs(Math.sin(r*Math.PI*5))*9,o.arms=[-.5+Math.sin(s*12)*.5,3.6+Math.sin(s*12)*.5]):t==="reach"?(o.run=r<.85,o.phase=s*6,o.arms=[Qn(.9,.35,r),Qn(1.2,.6,r)]):t==="poof"?(o.arms=[.35,.6],o.hop=r<.25?Math.sin(r*4*Math.PI)*8:0):t==="search"?(this.face=[-1,1,-1,1,-1][Math.floor(r*4.99)],o.arms=[1,2.1]):e==="shock"?(o.arms=[-1.15,4.3],o.shake=s<.5?Math.floor(s*30)%2:0):e==="think"?(o.arms=[-.95,1.85],o.hop=0):t==="carrot"?(o.arms=this.landed?[-.9,4.1]:[1,2.1],o.hop=this.landed?Math.max(0,Math.sin((s-1.45)*9))*8:0):t==="ready"&&(o.hop=Math.abs(Math.sin(r*Math.PI*2))*14,o.arms=[-1,2]);xi(this.pix,{t:i,outfit:this.outfit,arms:o.arms,aim:0,pull:0,run:o.run&&o.hop<5,phase:o.phase,air:o.hop>=5,vy:60,blink:o.blink}),this.tex.needsUpdate=!0;let a=$e*2;if(this.girl.scale.x=this.face<0?-a:a,Ct(this.girl,this.x+(this.face<0?a/2:-a/2)+o.shake,os-Pe*2-o.hop),this.renderCarrot(t,s),t==="suck"){let u=(d,m,x,p,g,M)=>{let w=as((s-p)/1.5);if(w<=0)return;let A=w*w,E=1-A*.97,b=m*E*(Math.cos((s-p)*(5+w*14))||.1),_=x*E,T=Math.sin((s-p)*9)*26*(1-w);d.scale.set(Math.abs(b)<2?2:b,_,1),Ct(d,Qn(g,180,A)+T-d.scale.x/2,Qn(M,172,A)-Math.sin(w*Math.PI)*42-_/2),d.visible=w<1};u(this.girl,a,Ye*2,.5,this.x,os-60),u(this.carrot,Fe*2,Ze*2,2.1,jn.x-8,os-40)}else this.girl.visible=!0,this.girl.scale.y=Ye*2;let c=Math.floor(i*1.6)%2;this.lights[0].visible=!c,this.lights[1].visible=!!c,this.gift.visible=!this.gone,this.gift.material.map=this.opened?this.openTex:this.closedTex;let f=(t==="reach"||t==="open"&&!this.opened?.6:0)&&(t==="open"||r>.5)?Math.round(Math.sin(s*40)*1.5):0,h=this.kind==="ending"?0:Math.round(Math.abs(Math.sin(i*3))*2);Ct(this.gift,this.giftAt.x-$r/2+f,this.giftAt.y-jr-h)}renderCarrot(t,e){let{t:i,step:s}=this,r=this.landed||t==="carrot"&&e>.75;this.ornament.visible=!r;let o=t==="carrot"||t==="search"&&e>1?Math.round(Math.sin(i*38)*1.6):0;if(Ct(this.ornament,so.x-6+o,so.y),this.carrot.visible=r,!r)return;let a=!!s.carrot&&e*ro<s.say.join("").length;Ui(this.carrotPix,{t:i,talk:a,cheer:["carrot","ready","open","finale"].includes(t),ill:s.ill?.55:0,face:s.ill&&!a?"ill":null}),this.carrotTex.needsUpdate=!0;let[c,l,f,h]=[jn.x-8,os+3,2,1];if(this.landed){let m=t==="carrot"?e-1.45:9,x=t==="ready"||t==="finale"||this.opened?Math.abs(Math.sin(i*8))*12:a?Math.abs(Math.sin(i*10))*4:0;h=m<.3?.75+m*.83:1+Math.sin(i*4)*.02,l-=x}else{let m=as((e-.75)/.7);c=Qn(so.x,jn.x-8,m),l=Qn(so.y+18,os+3,m*m)-Math.sin(m*Math.PI)*30,f=Qn(.5,2,m),h=1.12}let[u,d]=[Math.round(Fe*f/h),Math.round(Ze*f*h)];this.carrot.scale.set(u,d,1),Ct(this.carrot,c-u/2,l-d)}hud(t,e){let{step:i,s,t:r}=this;if(this.opened){let a=i.act==="open"?as((s-1.1)/.5):1,c=Math.round(172-150*a);for(let l=c;l<174;l++){let f=(174-l)/150,h=12+f*34;for(let u=-Math.round(h);u<=h;u++){let d=.5+.5*Math.sin(u/h*9+r*2);ct(180+u+400,l,(.5-f*.45)*(.45+d*.55))&&t.px(180+u,l,"#fff3b8")}}}if(i.act==="suck"&&(pa(t,180,166,46,24,r,as(s/.5)*(1-as((s-3.5)/.2))),s>2&&s<3&&rt(t,"WAIT FOR ME!",jn.x+14,os-122,"#ffffff",{align:"center"})),!this.gone&&this.kind==="intro")for(let a=0;a<4;a++){let c=(r*.7+a/4)%1;if(c>.6)continue;let[l,f]=[jn.x+[-20,19,-13,14][a],jn.y-[14,22,38,40][a]],h=c<.15||c>.45?1:2;t.rect(l-h,f,h*2+1,1,"#fff3b8"),t.rect(l,f-h,1,h*2+1,"#fff3b8")}if(i.pose==="shock"||i.act==="search"||i.act==="poof"||i.act==="carrot"&&this.landed){let a=i.act==="poof"||i.act==="carrot"?"!":"?",c=Math.round(Math.sin(r*9)*2);rt(t,a,this.x-5,os-110+c,a==="!"?"#ffe36b":"#ffffff",{scale:2})}i.act&&i.act!=="poof"&&(t.rect(0,0,tt,8,Ot),t.rect(0,bt-8,tt,8,Ot)),i.say&&_i(t,{x:58,y:5,w:268,lines:i.say,shown:Math.floor(s*ro),t:r,carrot:i.carrot,more:!0,ill:i.ill}),rt(t,e?"SKIP":"ESC SKIP",tt-6,6,"#d9d3dc",{align:"right"});let o=1-r/.8;(i.act==="ready"||i.act==="finale")&&(o=(s-i.time+.5)/.5),mn(t,o),i.act==="suck"&&mn(t,(s-3.3)/.45,"#ffffff")}}});function Hy(n,t){let e=[""];for(let i of n.split(" ")){let s=e[e.length-1];s&&s.length+1+i.length>t?e.push(i):e[e.length-1]=s?s+" "+i:i}return e}function zy(){let n=new ot(tt,bt);for(let a=0;a<bt;a++)for(let c=0;c<tt;c++){let l;if(a<gn-14)l=Math.floor(c/12)%2?"#e8c9a8":"#e2bf9c",ct(c,a,(a-90)/200)&&(l="#d3a88a");else if(a<gn-8)l=a===gn-14?"#fff3dd":a===gn-9?"#8a5a4a":"#f2dcc0";else{let f=Math.floor((a-gn+8)/8);l=(a-gn+8)%8===0||(c+f*37)%64===0?"#7a4a38":ct(c,a,.25+(c*3+f*50)%90/300)?"#a86f4c":"#b87f58"}n.px(c,a,l)}let[t,e,i,s]=[14,32,88,84];n.rect(t-4,e-4,i+8,s+8,Ot),n.rect(t-3,e-3,i+6,s+6,"#fff3dd");let r=kl(),o=Hl(400);for(let a=0;a<s;a++)for(let c=0;c<i;c++){let l=o.get(c+64,a+48)||r.get(c+152,a+48);n.d[(e+a)*n.w+t+c]=l}n.rect(t+(i>>1)-1,e,3,s,"#fff3dd"),n.rect(t+(i>>1)+1,e,1,s,"#c9a88e"),n.rect(t-7,e+s+3,i+14,4,"#fff3dd"),n.rect(t-7,e+s+7,i+14,1,"#8a5a4a");for(let a=-9;a<=9;a++)for(let c=-52;c<=52;c++){let l=(c/52)**2+(a/9)**2;l<1&&n.px(ao+c,gn+4+a,l>.82?"#8d2f4e":l>.62?"#ffd9c2":ct(c+60,a+60,.4)?"#c94f72":"#d9668a")}for(let a of[119,376])n.rect(a-1,ti,5,gn-ti+6,Ot),n.rect(a,ti,3,gn-ti+5,"#8f94a6"),n.rect(a+1,ti,1,gn-ti+5,"#e3e7f2");return n.rect(116,ti-2,266,5,Ot),n.rect(117,ti-1,264,3,"#8f94a6"),n.rect(117,ti-1,264,1,"#f4f6ff"),n}var gn,ao,oo,ti,O0,le,ky,ou,Vl,Wl,U0=ge(()=>{Ve();Dn();sr();Jn();Ln();nu();rr();ma();gn=184,ao=58,oo=[161,248,335],ti=32,O0={x:188,y:197,w:120,h:15},le={off:.35,fly:.9,spin:1.5,pose:2.2},ky=n=>Math.max(0,Math.min(1,n)),ou=n=>n*n*(3-2*n),Vl=(n,t,e)=>n+(t-n)*e;Wl=class{constructor(t,{burst:e,sfx:i}){this.burst=e,this.sfx=i;let s=zy();this.room=t.sprite(s.texture(),tt,bt,43);let r=l0().texture();this.hangers=mi.map(()=>t.sprite(r,ss*2,Kr*2,44)),this.pix=new ot($e,Ye),this.tex=this.pix.texture(),this.girl=t.sprite(this.tex,$e*2,Ye*2,45),this.jackets=mi.map(o=>t.sprite(f0(o).texture(),ss*2,Kr*2,46)),this.tags=mi.map(o=>Hy(Jr[o].label,13)),this.reset(),this.show(!1)}show(t){for(let e of[this.room,this.girl,...this.hangers,...this.jackets])e.visible=t}reset(){this.t=0,this.worn=null,this.focus=0,this.anim=null}get ready(){return this.worn!==null&&!this.anim}tryOn(t){this.anim||t===this.worn||(this.focus=t,this.anim={t:this.worn===null?le.off:0,from:this.worn,to:t},this.worn=null,this.sfx.whoosh())}press(t,e,i){let s=O0,r=i?6:0;return this.ready&&t>=s.x-r&&t<s.x+s.w+r&&e>=s.y-r&&e<s.y+s.h+r?!0:(t>118&&e>24&&e<194&&this.tryOn(this.column(t)),!1)}column(t){return Math.max(0,Math.min(2,Math.floor((t-118)/87)))}hover(t,e){!this.anim&&t>118&&e>24&&e<194&&(this.focus=this.column(t))}key(t){if(this.anim)return!1;if((t==="ArrowLeft"||t==="KeyA")&&(this.focus=(this.focus+2)%3),(t==="ArrowRight"||t==="KeyD")&&(this.focus=(this.focus+1)%3),t==="Enter"||t==="Space"){if(this.ready&&this.focus===this.worn)return!0;this.tryOn(this.focus)}return!1}update(t){this.t+=t;let e=this.anim;if(!e)return;let i=e.t;e.t+=t;let s=o=>i<o&&e.t>=o,r=Jr[mi[e.to]].spark;if(s(le.off)&&this.sfx.whoosh(),e.t>le.off&&e.t<le.fly){let[o,a]=this.flight(e.to,(e.t-le.off)/(le.fly-le.off));this.burst(o,a,r,1,20)}s(le.fly)&&(this.burst(ao,gn-48,r,34,130),this.burst(ao,gn-48,["#ffffff","#ffe36b"],16,170),this.sfx.poof()),s(le.spin)&&(this.burst(ao,gn-70,["#ff4f86","#ffa9c6","#ffe3ee"],26,120),this.sfx.level()),e.t>=le.pose&&(this.worn=e.to,this.anim=null)}flight(t,e){let i=ou(ky(e));return[Vl(oo[t],ao,i),Vl(ti+40,gn-40,i)-Math.sin(i*Math.PI)*34]}render(){let t=this.anim,e=t?t.t:0,i=this.worn===null?"tank":mi[this.worn],s=[1.3+Math.sin(this.t*2.6)*.05,1.85-Math.sin(this.t*2.6)*.05],r=0,o=1,a=this.t%3.4<.12,c=0;if(!t&&this.worn===null&&this.t%4>3.2&&(c=Math.floor(this.t*24)%2,s=[.5,2.6],a=!0),!t&&mi[this.worn]==="bomber"&&(s=[1+Math.sin(this.t*5)*.35,2.1+Math.sin(this.t*5)*.35]),t)if(e<le.off)i="tank",s=[.2,2.9];else if(e<le.fly){let f=ou((e-le.off)/(le.fly-le.off));s=[Vl(1.3,-.7,f),Vl(1.85,3.85,f)]}else if(i=mi[t.to],e<le.spin){let f=(e-le.fly)/(le.spin-le.fly);o=Math.cos(ou(f)*Math.PI*4),s=[.25,2.9]}else{let f=(e-le.spin)/(le.pose-le.spin);r=Math.abs(Math.sin(f*Math.PI*2))*14*(1-f*.5),s=[-.75,3.9],a=!0}xi(this.pix,{t:this.t,outfit:i,arms:s,aim:0,pull:0,run:!1,phase:0,air:r>1,vy:r>1?60:0,blink:a}),this.tex.needsUpdate=!0;let l=Math.max(6,Math.round($e*2*Math.abs(o)));this.girl.scale.x=o<0?-l:l,Ct(this.girl,ao+(o<0?l/2:-l/2)+c,gn-Pe*2-r),mi.forEach((f,h)=>{let u=!t&&this.focus===h&&this.worn!==h,d=u?Math.round(Math.sin(this.t*7)*2):0,[m,x]=[oo[h],ti+40],p=this.worn!==h,g=1;t&&(t.to===h&&e>le.off?([m,x]=this.flight(h,(e-le.off)/(le.fly-le.off)),p=e<le.fly,g=Math.cos((e-le.off)*14)*.25+.75):t.from===h&&e<le.off&&([m,x]=this.flight(h,1-e/le.off)));let M=Math.round(ss*2*g),w=this.jackets[h];w.visible=p,w.scale.x=M,Ct(w,m-M/2+d,x-Kr+(u?1:0)),Ct(this.hangers[h],oo[h]-ss+d,ti)})}hud(t,e){this.labels(t,e),mn(t,this.anim?0:1-(this.t-.05)/.45)}labels(t,e){let i=["#fff4f8","#ffd3e2","#ffa9c6","#ff7fa9","#ff5a90","#ec3b7c","#c4256a"];rt(t,"PICK YOUR OUTFIT",tt/2,8,i,{align:"center",scale:2}),this.tags.forEach((o,a)=>{let c=this.focus===a,l=this.worn===a||this.anim?.to===a,f=83,h=o.length*9+5,u=oo[a]-41,d=121-(c?2:0);t.rect(u-1,d-1,f+2,h+2,Ot),t.rect(u,d,f,h,l?"#ff8fb4":c?"#ffe36b":"#fff3dd"),t.rect(u,d+h-1,f,1,l?"#c4256a":c?"#d9792b":"#d3a88a"),t.rect(oo[a]-1,d-4,2,4,Ot),o.forEach((m,x)=>rt(t,m,oo[a]+1,d+4+x*9,"#2a1a30",{align:"center",shadow:null}))});let s=O0,r=s.x+s.w/2;if(this.ready){let o=Math.floor(this.t*3)%2;t.rect(s.x-1,s.y-1-o,s.w+2,s.h+2+o,Ot),t.rect(s.x,s.y-o,s.w,s.h-2,"#3fd765"),t.rect(s.x,s.y-o,s.w,2,"#a5fb9f"),t.rect(s.x,s.y+s.h-2-o,s.w,2,"#168a48"),rt(t,"VAMOS! LET'S GO",r,s.y+4-o,"#0d3a22",{align:"center",shadow:null})}else this.anim||rt(t,e?"TAP A JACKET":"CLICK A JACKET TO TRY IT ON",r,s.y+4,"#ffffff",{align:"center"})}}});var Mi,au,Gy,Vy,Xl,F0,B0,k0=ge(()=>{Mi=[{goal:200,time:40,onions:1},{goal:500,time:45,onions:2},{goal:900,time:55,onions:3}],au=3,Gy=10,Vy=30,Xl=(n,t)=>Mi[n].time+Math.min(Vy,t*Gy),F0=(n,t)=>Math.max(1,Mi[n].onions-t),B0=(n,t)=>["QUEST "+(n+1)+" OF "+Mi.length,"SCORE "+Mi[n].goal+" IN "+Xl(n,t)+" SECONDS! NO RED ONIONS!"]});var Rs,ql,Fi,cu,lu,H0,Yl,z0=ge(()=>{Ve();Dn();Ln();rr();Rs=n=>Math.max(0,Math.min(1,n)),ql=n=>n*n*(3-2*n),Fi=(n,t)=>n+Math.random()*(t-n),cu=220,lu=130,H0=[{toot:1.1,length:.38,pitch:1.9,volume:.8},{title:"ANOTHER ONION?!",groan:"OH DEAR...",sorry:"EXCUSE ME!",zoom:2,lift:15,gas:.6,letters:3,scale:3,shake:.9,pitch:1.3,volume:1.1,length:.95,ill:.7,hold:1.15,fart:1.4},{title:"OH NO! THE THIRD ONION!",groan:"UGH... MY TUMMY...",sorry:"OOPS. SORRY.",zoom:3,lift:40,gas:2,letters:5,scale:5,shake:2.2,pitch:1,volume:1.5,length:2.45,ill:1,hold:2.1,fart:2.6,grand:!0}],Yl=class{constructor(t,{sfx:e,burst:i}){this.stage=t,this.sfx=e,this.burst=i,this.active=!1,this.ill=0,this.toot=0,this.puffs=[],this.pix=new ot(cu,lu),this.tex=this.pix.texture(),this.gas=t.sprite(this.tex,cu,lu,21),this.gas.visible=!1}start(t,e){this.carrot=t;let i=this.stageOf=H0[Math.min(e,H0.length)-1];if(this.sfx.splat(),i.toot){this.toot=i.toot,this.sfx.fart(i.length,i.pitch,i.volume);for(let s=0;s<7;s++)this.puff(.55);return}this.toot=0,this.active=!0,this.t=0,this.length=i.length,this.at={zoom:i.ill-.45,ill:i.ill,hold:i.hold,fart:i.fart,out:i.fart+i.length,end:i.fart+i.length+.6},this.sfx.duck(this.at.end)}puff(t=1){this.puffs.push({x:this.carrot.x+Fi(-4,4),y:this.carrot.y+this.lift()-2,vx:Fi(-62,62)*t,vy:Fi(-30,14)*t,r:Fi(2,5)*t,grow:Fi(7,13)*t,life:Fi(1.3,2.8)*t,max:2.8})}reset(){this.active=!1,this.toot=0,this.ill=0,this.puffs=[],this.gas.visible=!1}get farting(){return this.active&&this.t>=this.at.fart&&this.t<this.at.out}update(t){if(this.updateGas(t),!this.active){this.toot=Math.max(0,this.toot-t),this.ill=this.toot>0?Math.min(.5,this.ill+t*2):Math.max(0,this.ill-t*.5);return}let{at:e}=this,i=this.t;this.t+=t;let s=o=>i<o&&this.t>=o;this.ill=Math.max(this.ill,Rs((this.t-e.zoom)/.8));let r=this.stageOf;if(s(e.zoom)&&r.grand&&this.sfx.sting(),s(e.ill)&&this.sfx.gurgle(),s(e.fart)&&(this.sfx.fart(this.length,r.pitch,r.volume),this.burst(this.carrot.x,qr-4,["#b9d94f","#8fb33a","#e6f59a"],r.grand?40:18,r.grand?150:90)),this.farting){for(let o=0;o<2;o++)Math.random()<r.gas/2&&this.puff(r.grand?1:.75);Math.random()<.5&&this.burst(this.carrot.x,this.carrot.y+this.lift(),["#b9d94f","#7a8f3e","#e2cb62"],2,120)}this.t>=e.end&&(this.active=!1)}updateGas(t){this.puffs=this.puffs.filter(e=>(e.life-=t,e.x+=e.vx*t,e.y+=e.vy*t,e.vx*=.965,e.vy=e.vy*.97-5*t,e.r+=e.grow*t*Rs(e.life),e.y>qr-2&&(e.y=qr-2),e.life>0))}lift(){if(!this.farting)return 0;let t=(this.t-this.at.fart)/this.length;return-(Math.max(0,Math.sin(Rs(t*1.06)*Math.PI))**.7)*this.stageOf.lift+Math.sin(this.t*60)*1.5}pose(){if(!this.active)return this.toot>.7?[Math.round(Math.sin(this.toot*80)),-2,1.1,.95]:[0,0,1,1];let{t,at:e}=this;if(t<e.zoom)return[0,0,1,1];if(t<e.hold)return[Math.round(Math.sin(t*7)*2),0,1+Math.sin(t*9)*.06,1-Math.sin(t*9)*.05];if(t<e.fart){let i=(t-e.hold)/(e.fart-e.hold);return[Math.round(Math.sin(t*90)*1.4),0,1+i*.4,1-i*.16]}return t<e.out?[Math.round(Math.sin(t*70)*2),this.lift(),.88+Math.sin(t*45)*.08,1.12-Math.sin(t*45)*.08]:[0,0,1.08,.94]}get face(){if(!this.active)return this.toot>.7?"strain":this.toot>0?"relief":this.ill>.45?"ill":null;let{t,at:e}=this;return t<e.zoom?null:t<e.hold?"ill":t<e.fart?"strain":t<e.out?"blast":"relief"}view(t){if(!this.active)return this.stage.view(tt/2,bt/2,1);let{t:e,at:i}=this,s=ql(Rs((e-i.zoom)/.4))*(1-ql(Rs((e-i.out-.15)/.45))),r=1+(this.stageOf.zoom-1)*s,o=this.farting?this.stageOf.shake*s:0,a=tt/2+(this.carrot.x+8-t-tt/2)*s+Fi(-o,o),c=bt/2+(this.carrot.y-24+this.lift()*.6-bt/2)*s+Fi(-o,o);this.stage.view(a,c,r)}render(t){if(this.gas.visible=this.puffs.length>0,!this.gas.visible)return;let e=this.pix;e.clear();let i=Math.round(this.carrot.x)-cu/2,s=qr-lu+14;["#5f7f28","#8fb33a","#c3e05c"].forEach((o,a)=>{for(let c of this.puffs){let l=c.r*(1-a*.27),[f,h]=[Math.round(c.x-i-a),Math.round(c.y-s-a*1.5)],u=Rs(c.life/1.1)*.62;for(let d=-Math.ceil(l);d<=l;d++)for(let m=-Math.ceil(l);m<=l;m++)m*m+d*d<l*l&&ct(f+m,h+d,u)&&e.px(f+m,h+d,o)}}),this.tex.needsUpdate=!0,Ct(this.gas,i-t,s)}hud(t,e){if(this.toot>.35&&rt(t,"PFFT!",Math.round(this.carrot.x-e),Math.round(this.carrot.y-56+this.toot*8),"#d3f06a",{align:"center"}),!this.active)return;let i=this.stageOf,{t:s,at:r}=this,o=tt/2,a=Math.round((i.grand?24:18)*ql(Rs(s/.4))*(1-ql(Rs((s-r.out-.2)/.4))));t.rect(0,0,tt,a,"#0e0b1c"),t.rect(0,bt-a,tt,a,"#0e0b1c");let c=(h,u,d,m)=>rt(t,h,o,u,d,{align:"center",scale:m}),l=["#ffe9f4","#ffc4de","#f79ac4","#e36fa6","#c94b8a","#a8326f","#8e2a5e"],f=["#fbffd6","#ecffa0","#d3f06a","#b4db48","#93bd36","#729a2a","#557a20"];if(s<r.zoom+.3)c(i.title,40,l,2);else if(s<r.hold){let h=i.groan;c(h.slice(0,Math.floor((s-r.ill+.1)*26)),bt-13,"#ffffff",1)}else if(s<r.fart)c("...",bt-13,"#ffffff",1);else if(s<r.out){let h=(s-r.fart)/this.length,u="PFFF"+"R".repeat(1+Math.floor(h*i.letters))+"T!",{scale:d}=i,m=o-u.length*6*d/2;for(let x=0;x<u.length;x++)rt(t,u[x],Math.round(m+x*6*d+Fi(-2,2)),Math.round(148+Math.sin(s*22+x)*5+Fi(-2,2)),f,{scale:d})}else c(i.sorry,bt-13,"#ffffff",1)}}});function fu(n,t){let{t:e,run:i=!1,phase:s=0,air:r=!1,vy:o=0,kiss:a=!1,hold:c=!1}=t;n.clear();let l=r?0:Math.round(i?Math.abs(Math.sin(s))*2:Math.sin(e*2.3+1)*.5+.5),f=i?1:a?2:0,h=Pe-48-l,u=ga-10+f+(a?1:0),d=h+(a?4:0),m=Pe-16-l,x=(P,C)=>{let D=ga+(C?3:-2),F,L,U,B;if(r){let j=o<0?1:.4;[F,L,U,B]=[D+(C?4:0),m+6,D+(C?2:-5)*j,Pe-(C?3:2)]}else if(i){let j=Math.sin(s+P),q=Math.max(0,Math.cos(s+P));[F,L,U,B]=[D+j*4+1,m+7-q*2,D+j*7,Pe-1-q*5]}else[F,L,U,B]=[D,m+7,D+(C?1:-2),Pe-1];n.rect(Math.round(U)-2,Math.round(B)-1,6,2,C?"#ffffff":"#d3d0e0"),n.rect(Math.round(U)-2,Math.round(B),6,1,"#a39ca6");let J=C?Cs.front:Cs.back,z=Math.round(B)-3;n.line(D,m,F,L,J,5),n.line(F,L,U,z,J,4),C&&n.line(D+1,m+1,F+1,L,Cs.lit,1),n.rect(Math.round(U)-2,z,4,1,C?Cs.hem:Cs.front),n.rect(Math.round(U)-1,z+1,3,1,C?or.S:or.s)};x(Math.PI,!1),x(0,!0);let p=h+17,g=ga-5+f,[M,w]=t.arms??[1.3,1.85];c==="back"?w=Math.PI-1:c&&(M=.75);let A=p+5,E=(P,C,D)=>{let F=B=>[P+Math.cos(C)*B,A+Math.sin(C)*B],L=new ot(n.w,n.h);if(L.line(...F(3),...F(13),D?or.S:or.s,3),D){let[B,J]=F(10);L.rect(Math.round(B)-1,Math.round(J),3,1,"#c9d6e4")}let U=new ot(n.w,n.h);U.line(...F(0),...F(6),Jl.k,5);for(let B=0;B<L.h;B++)for(let J=0;J<L.w;J++)U.get(J,B)&&L.px(J,B,D?G0(Xy,J-P+3,B-A+2):Jl.k);D&&L.outline(Ot);for(let B=0;B<L.d.length;B++)L.d[B]&&(n.d[B]=L.d[B])};E(ga-4+f,w,!1),n.rect(g,p+11,10,5,Cs.front),n.rect(g,p+11,2,5,Cs.back),n.rect(g+6,p+13,1,2,Cs.back),!i&&!r&&n.rect(g+5,p+14,1,4,"#7d6244");for(let P=0;P<13;P++)for(let C=0;C<11;C++)n.px(g+C,p+P,C<2&&P%3?Jl.k:G0(Wy,C,P));n.rect(g+6,p+3,1,9,"#14121f"),n.rect(g+3,p-1,6,3,or.s),n.rect(g+5,p,3,3,or.S),n.map(a?Yy:qy,or,u,d);let b=u+(a?1:0),_=d+(a?3:11);n.rect(b+6,_,12,1,"#15121c");for(let[P,C]of[[8,5],[14,4]])n.rect(b+P,_,C,3,"#1d2b26"),n.rect(b+P,_,C,1,"#15121c"),n.rect(b+P+1,_+3,C-2,1,"#c9a052"),n.px(b+P+1,_+1,"#8fc3a0");n.px(b+13,_+1,"#e0b445"),a?n.rect(g+2,p+2,5,2,Zl):(n.rect(g+2,p+1,3,2,Zl),n.rect(g+7,p+1,3,2,Zl),n.px(g+5,p+2,Zl)),n.outline(Ot);let T=Math.max(0,-Math.sin(M));E(ga+3+f+Math.round(T*5),Math.max(-1,M),!0)}var ga,or,Cs,Zl,Jl,Wy,Xy,G0,qy,Yy,V0=ge(()=>{Ve();sr();Jn();ga=36,or={B:"#a87b48",b:"#cfa468",H:"#f0d293",D:"#74522f",d:"#94754f",f:"#c39a72",R:"#f5bd9c",r:"#c97f66",S:"#ffe0c4",s:"#eeb08e",P:"#ffa8a0",K:"#1b1430",W:"#ffffff",E:"#3f86c8",M:"#c2585a",N:"#f2b896"},Cs={front:"#d9bf8c",lit:"#eed9ac",back:"#a98c61",hem:"#f6e8c8"},Zl="#b9b4cf",Jl={k:"#262338",c:"#f6ecd4",g:"#cfc6a4",t:"#62a7ad",l:"#a88ad6",o:"#f0b48c"},Wy=["kkcckkkttkk","kcccckkkttk","kkkkkkkkkkk","ttkkkkkccck","tttkkkcccgg","kkkkllkkkkk","ccklookkkkk","cccklokkttk","gckkllktttk","kkkkkkkkkkk","kttkkcccckk","tttkcccggck","kkkkkkkkkkk"],Xy=["kkccckt","kcccktt","kkkkkkk","llkktcc","olkttgc","kkkkkkk","kccktkk","cccgkkl"],G0=(n,t,e)=>{let i=n[(e%n.length+n.length)%n.length];return Jl[i[(t%i.length+i.length)%i.length]]},qy=["....................","..........bH.bHb....",".......bHbbHHbbHHb..",".....BbbHHbbHHbbHHb.","....BBbbHBbbHHbbHHb.","...DBBbbbDBbbHBbbHb.","...DBBBBbbDBbbBDbbB.","..ddDBBDBbbDBbbBDBB.","..dddDDBDBBSDBBSDB..","..ddddDfSSDSSSDSSS..","..dddddfSSSSSSSSSS..","...ddRRfSSSSSSSSSS..","...fRrRSSSSSSSSSSS..","....RrRSSSSSSSSSSS..","....sRsSSSSSSSNSSS..",".....shPPSMSSSMPPh..","......hhSSSMMMSSh...",".......hhhhhhhhh...."],Yy=["....................","..........bH.bHb....",".......bHbbHHbbHHb..",".....BbbHHbbHHbbHHb.","....BBbbHBbbHHbbHHb.","...DBBbbbDBbbHBbbHb.","...DBBBBbbDBbbBDbbB.","..ddDBBDBbbDBbbBDBB.","..dddDDBDBBSDBBSDB..","..ddddDfSSDBSSSSSS..","..dddddfSSSSSSSSSS..","...ddRRfSSSSBBBSSS..","...fRrRSSSSSSSSSSS..","....RrRSSSSSKSSSKS..","....sRsSSSSSSKKKSSS.",".....sSSSPPPPSSSSSS.","......hhSPPPSShMMS..",".......hhhhhhhhh...."]});function Qt(n,t,e,i,s){t=Math.round(t),e=Math.round(e);let r=q0(s)*(i.length-1),o=Math.floor(r);n.px(t,e,ct(t,e,r-o)?i[o+1]:i[o])}function Y0(n,t,e=0,i=0){for(let s=0;s<t.h;s++)for(let r=0;r<t.w;r++){let o=t.d[s*t.w+r],[a,c]=[r+e,s+i];o&&a>=0&&c>=0&&a<n.w&&c<n.h&&(n.d[c*n.w+a]=o)}}function je(n,t){let[e,i]=[Math.floor(n),Math.floor(t)],s=a=>a*a*(3-2*a),[r,o]=[s(n-e),s(t-i)];return lr(lr(Kl(e,i),Kl(e+1,i),r),lr(Kl(e,i+1),Kl(e+1,i+1),r),o)}function $l(n,t,e,i,s){for(let[r,o,a]of t)for(let c=-Math.ceil(a);c<=a+90;c++){let l=c<0?Math.sqrt(Math.max(0,a*a-c*c)):a;for(let f=-Math.ceil(l);f<=l;f++){let h=o+c;if(h>=n.h)break;let u=1-(h-e)/(i-e),m=(c<0?Math.hypot(f,c)/a:Math.abs(f)/a)>.9&&c<a*.2?.22:0,x=c<0?-(c/a)*.12-f/a*.05:c/a*-.06;Qt(n,r+f,h,s,u*.86+m+x)}}}function Z0(){let n=new ot(tt,bt),t=["#12468f","#125ba6","#0a70b2","#1184b8","#3f9dbf","#7fb4c6","#b7c4ce","#e6c8cf","#f8cfca","#ffe0cc"];for(let s=0;s<n.h;s++)for(let r=0;r<n.w;r++){let[o,a]=[r-jl,s-Un-4],c=Math.atan2(a,o),l=Math.hypot(o*.72,a),f=Math.abs(Is(c/Math.PI*17)-.5)<.25?1:0,h=Math.max(0,1-l/150);Qt(n,r,s,t,(Math.min(s,Un)/Un)**1.25*.72+h*h*.32+f*(.028+h*.09))}let e=["#8fb0cf","#b3c3d4","#d8d3d2","#f0e0cc","#fbeed6"],i=["#8fa9d0","#b0bfd8","#d8d0d0","#f3e2c4","#fff0d0","#fffaea"];$l(n,[[14,92,17],[44,84,20],[74,97,16],[98,108,14],[120,118,11],[139,125,8]],62,140,e),$l(n,[[4,112,20],[32,106,21],[62,116,18],[88,124,13],[108,130,10],[156,133,7]],84,146,i),$l(n,[[384,88,17],[358,99,17],[334,113,13],[314,123,10]],70,140,e),$l(n,[[388,112,18],[362,119,16],[338,127,11],[320,132,7]],92,146,i);for(let[s,r,o]of[[176,34,30],[292,52,24],[330,26,18]])for(let a=-o;a<=o;a++){let c=Math.cos(a/o*1.57)*(2.6+je(a*.2,r)*3);for(let l=-c;l<c*.5;l++)ct(s+a,Math.round(r+l),.62-Math.abs(a/o)*.4)&&n.px(s+a,r+l,l<0?"#e8f0f0":"#8fc0d4")}for(let[s,r]of[[318,66],[328,62],[336,69]])n.line(s-3,r-1,s,r+1,"#ffffff"),n.line(s,r+1,s+3,r-1,"#ffffff");return n}function J0(){let n=new ot(tt,bt);for(let i=0;i<n.w;i++){let s=4+je(i*.028,3)*8+je(i*.09,8)*2;for(let o=Math.round(Un-s);o<=Un+2;o++)Qt(n,i,o,["#b07a5c","#d09a68","#e8bd80","#f8dda4"],.35+je(i*.08,o*.3)*.5+(1-Math.abs(i-jl)/300)*.25);let r=je(i*.16,20)*5+je(i*.5,9)*2-1.6;for(let o=0;o<r;o++)Qt(n,i,Un+1-o,["#3f6a58","#5f8a5c","#92ac66"],o/5+.1)}let t=["#1f5a48","#2f7a4c","#4b9a4c","#74b84e","#a6d458","#dcec7c","#fff6b0"];for(let i=Un+2;i<n.h;i++){let s=30/(i-Un+3),r=(i-Un)/80;for(let o=0;o<n.w;o++){let a=(o-192)*s,c=.66-r*.2;c+=(je(a*.09+40,s*9)-.5)*.3,c+=(je(o*.35,i*(1.1-r*.4))-.5)*.2,c+=Math.max(0,1-Math.hypot((o-jl)/120,(i-Un)/46))*.26;let l=(o-jl)/(i-Un+10),f=je(l*3.1+7,2.5);f>.56&&(c-=Math.min(.2,(f-.56)*1.1)*q0(r*3)),Qt(n,o,i,t,c)}}let e=Re(17);for(let i=0;i<1500;i++){let s=e()**.7,r=Un+5+s*76,o=e()*n.w,a=1+s*5,c=e();n.line(o,r,o+(e()-.5)*a*.8,r-a,c<.4?"#2f7a4c":c<.75?"#74b84e":"#dcec7c")}for(let i=0;i<90;i++){let s=e(),[r,o]=[Math.floor(e()*n.w),Math.floor(Un+10+s*68)],a=["#ffffff","#fff0f4","#ffd84f","#ff9ab4"][Math.floor(e()*4)];if(s<.4)n.px(r,o,a);else{n.rect(r,o+1,1,3,"#2f7a4c");for(let[c,l]of[[0,-1],[-1,0],[1,0],[0,1]])n.px(r+c,o+l,a);n.px(r,o,a==="#ffd84f"?"#f08a2e":"#ffc93a")}}return n}function $y(n,t,e,i,s){let r=i?mu:va,o=i?Ky:Jy;t=Math.round(t),e=Math.round(e);for(let a=0;a<4;a++){let c=4+a*1.4;for(let l=-Math.round(c);l<=c;l++)Qt(n,t+l,e-1+a,a===3?pu:r,a===3?.35+l/c*.25:.48+l/c*.34-a*.04)}for(let a of[-5,5])n.rect(t+a,e+3,1,5,a<0?"#33549a":"#92b2e4");i&&n.rect(t-4,e+3,9,5,s);for(let a=0;a<9;a++){let c=7-a*.32;for(let l=-Math.round(c);l<=c;l++){let f=l>0,h=a<1?.2:a===4?-.18:0;Qt(n,t+l,e+8+a,f?o:r,f?.85-a*.06-l/c*.2+h:.44-a*.03+l/c*.12+h)}}}function K0(n,t){let e=new ot(150,150),i=75,s=["#ffe36b","#ff5f8a","#6af0ff","#8dffb0"],r=(a,c,l,f)=>{for(let h=0;h<Math.PI*2;h+=.5/a)for(let u=0;u<l;u++)f(i+c+Math.cos(h)*(a-u),i+Math.sin(h)*(a-u),h,u)},o=t?["#141a48","#26337a","#4457a8","#7f8fe0"]:pu;for(let a=0;a<cr;a++){let c=ar(a+.5,n);e.line(i-3,i,i-4+Math.cos(c)*55,i+Math.sin(c)*55,t?"#1c2558":"#2a477f")}r(Bi,-4,2,(a,c,l)=>Qt(e,a,c,o,.15+Math.max(0,-Math.sin(l))*.2));for(let a=0;a<cr*2;a++){let c=ar(a/2,n),[l,f]=[Math.cos(c)*Bi,Math.sin(c)*Bi];e.line(i-4+l,i+f,i+2+l,i+f,t?"#4457a8":"#5c80c4")}for(let a=0;a<cr;a++){let c=ar(a,n),l=54;for(let h=6;h<l;h++){let[u,d]=[i+2+Math.cos(c)*h,i+Math.sin(c)*h];Qt(e,u,d,o,.55+Math.cos(c-.8)*.3)}let f=ar(a+1,n);e.line(i+2+Math.cos(c)*34,i+Math.sin(c)*34,i+2+Math.cos(f)*Bi,i+Math.sin(f)*Bi,t?"#33408c":"#5c80c4")}if(r(34,2,1,(a,c,l)=>Qt(e,a,c,o,.55-Math.sin(l)*.25)),r(Bi,2,3,(a,c,l,f)=>Qt(e,a,c,o,.62-Math.sin(l+.6)*.3-f*.12)),t){for(let a=0;a<cr*8;a++){let c=ar(a/8,n),l=s[(a+n)%4],[f,h]=[i+2+Math.cos(c)*(Bi-1),i+Math.sin(c)*(Bi-1)];e.rect(Math.round(f),Math.round(h),2,2,l),e.px(f,h,"#ffffff")}for(let a=0;a<cr;a++){let c=ar(a,n);for(let l=12;l<54;l+=6){let f=(l/6+n)%4<2;e.px(i+2+Math.cos(c)*l,i+Math.sin(c)*l,f?"#ffffff":s[l/6%4]),f&&e.px(i+3+Math.cos(c)*l,i+Math.sin(c)*l,s[l/6%4])}}}for(let a=-10;a<=10;a++)for(let c=-10;c<=10;c++){let l=Math.hypot(c,a);l<10&&Qt(e,i+2+c,i+a,t?mu:va,l<3?.9:l>7.5&&l<8.6?.2:.5+(c-a)/34)}for(let a=0;a<cr;a++){let c=ar(a,n),[l,f]=[i+Math.cos(c)*Bi,i+Math.sin(c)*Bi];$y(e,l+1,f,t,"#ffd98a")}return e}function gu(n=!1){let t=n?mu:Zy,e=new ot(150,170),i=(s,r,o,a,c,l)=>{for(let f=r;f<=a;f++){let h=(f-r)/(a-r),u=lr(s,o,h),d=c/2+h*.8;for(let m=-d;m<=d;m++)Qt(e,u+m,f,t,.42+m/d*.42-l+(f%12<1?-.18:0))}};i(75,75,45,169,4,.28),i(75,75,107,169,4,.28);for(let s of[108,138]){let r=(s-75)/94;for(let o=lr(77,34,r);o<lr(77,118,r);o++)for(let a=0;a<3;a++)Qt(e,o,s+a,t,.62-a*.16)}e.line(54,138,95,108,"#d23a50",1),e.line(98,138,57,108,"#9c2444",1),i(77,72,32,169,6,0),i(77,72,120,169,6,0);for(let s of[32,120])for(let r=0;r<5;r++)for(let o=-8;o<=8;o++)Qt(e,s+o,165+r,pu,.7-r*.12+o/40);return e}function xu(n){let t=new ot(80,124),e=n?1.6:-.6,[i,s]=[43+e,40],r=["#8a2644","#c23a54","#e8606a","#f79a8c","#ffd2b4"],o={blue:["#243a78","#3c5aa6","#6a86ce","#a4bcea","#dbe8fb"],pink:["#a23a5c","#d8607a","#f2978c","#ffc7a4","#fff0d2"],dusk:["#1d2c5c","#3a4888","#7868a4","#c0869c","#f2b49c"]},a=(c,l,f,h,u)=>{let m=p=>[i+Math.cos(c)*l*p,s+Math.sin(c)*l*p+f*p*p+e*p*.6],x=Math.cos(c)>=0?1:-1;for(let p=0;p<=90;p++){let g=p/90,[M,w]=m(g),[A,E]=m(g+.02),b=Math.hypot(A-M,E-w)||1,[_,T]=[(A-M)/b,(E-w)/b],P=Is(g*7),C=Math.sin(Math.min(1,g*.9+.12)*Math.PI)*l*.36+1.5,D=P>.8?.22:1.1-P*.7,F=C*D,L=C*.3*D;for(let U=-L;U<F;U+=.5){let B=Math.abs(U),J=M+_*B*.75+(U<0?T*x*B:-T*x*B)*.8,z=w+T*B*.4+(U<0?-B:B)*(.45+Math.abs(_)*.5);Qt(t,J,z,h,u+(U<0?.22:.06-B/C*.34)-P*.16)}}for(let p=0;p<=90;p++){let[g,M]=m(p/90);Qt(t,g,M,h,.98-p/90*.2)}};a(-1.15,33,5,o.blue,.42),a(-2.05,27,3,o.blue,.34),a(.75,26,22,o.dusk,.3),a(2.3,26,24,o.dusk,.36),a(1.5,15,16,o.dusk,.42);for(let c=40;c<124;c++){let l=(c-40)/84,f=lr(i,38,l)+Math.sin(l*Math.PI)*-4+(1-l)**2*e*.4,h=2.2+l*3.4;for(let u=-h;u<=h;u++){let d=Is((c+u/h*2)/9)<.36?-.22:0;Qt(t,f+u,c,r,.55+u/h*.36+d)}}a(-.35,34,14,o.pink,.66),a(-2.85,33,13,o.pink,.6),a(-.72,35,6,o.blue,.6),a(-2.5,32,5,o.blue,.52);for(let[c,l]of[[-3,3],[2,4],[0,6]])t.disc(i+c,s+l,2,"#8a2644"),t.px(i+c+1,s+l-1,"#f79a8c");return t.outline("#1d2450")}function xa(n,t){let e=i=>n[Math.max(0,Math.min(n.length-1,i))];for(let i=0;i<n.length-1;i++){let[s,r,o,a]=[e(i-1),e(i),e(i+1),e(i+2)];for(let c=0;c<=1;c+=.025){let l=[0,1,2].map(f=>.5*(2*r[f]+(o[f]-s[f])*c+(2*s[f]-5*r[f]+4*o[f]-a[f])*c*c+(3*r[f]-s[f]-3*o[f]+a[f])*c**3));t(l[0],l[1],Math.max(.8,l[2]))}}}function hu(n,t,e,i,s,r){for(let o=0;o<s;o++)for(let a=0;a<i;a++){let c=a%4,l=a<2||a>i-3||o<2||o>s-3;r(t+a,e+o,l?o<2||a<2?.2:-.25:c===0?-.16:c===2?.12:0,a/i,o/s,l)}}function Q0(){let n=new ot(tt,112),t=["#2e3448","#565f78","#858fa6","#b4bccb","#e0e4ea","#fffaf0"],e=(c,l,f,h,u)=>Qt(n,c,l,t,.42+h*.24-u*.1+f);for(let c of[16,30,45])n.rect(90,c,206,1,"#6a748c");for(let c=90;c<290;c+=14)n.rect(c,12+c%3*3,1,38,"#6a748c"),n.line(c,30,c+14,45,"#8c96ac");let i=new ot(n.w,50);for(let c of Ma)xa(c,(l,f,h)=>i.disc(l+1,f+2,h+1.5,"#0e0c18"));for(let c of Ma)xa(c,(l,f,h)=>i.disc(l,f+1,h+1.1,"#0e0c18"));for(let c of Ma)xa(c,(l,f,h)=>{for(let u=-h;u<=h;u++)for(let d=-h;d<=h;d++)d*d+u*u<=h*h&&Qt(i,l+d,f+1+u,["#a9b2c8","#dfe4ee","#ffffff","#ffffff"],.95-Math.round(f+u)/50*.55)});for(let c of Ma)xa(c,(l,f,h)=>h>2.2&&Math.round(l*1.3+f)%7===0&&Math.round(f)%3===0&&i.px(l,f+1,"#b9c2d6"));Y0(n,i);for(let[c,l]of[[-12,34],[82,50],[252,50],[362,34]]){hu(n,c,70,l,21,e),hu(n,c-2,91,l+4,21,e),n.rect(c-2,90,l+4,1,"#2e3448");for(let f=6;f<l-4;f+=14)n.rect(c+f,95,1,14,"#565f78")}let s=Re(9),r=[["#3a1654","#7a2a8c","#c94aa8","#ff8fc4","#ffe0ec"],["#0d3f5c","#0f7f94","#28bfae","#8cf0c4","#e6fff0"],["#7a2414","#d8482a","#ff8a3a","#ffcf5c","#fff6c0"],["#142a6a","#2f5cc4","#5fa0f4","#a8dcff","#f0faff"],["#2f4a14","#5f9a2c","#a8d444","#e4f47c","#fffde0"]],o=Array.from({length:64},()=>[s()*384,48+s()*24,7+s()*17,Math.floor(s()*5)]),a=(c,l,f,h,u,d)=>{let[m,x,p]=[9,0,0];for(let[M,w,A,E]of o){let b=Math.hypot(c-M,(l-w)*1.25)/(A*(.7+je(c*.16+M,l*.2)*.7));b<m&&([m,x,p]=[b,E,b])}let g=je(c*.5,5)>.72?.12:0;Qt(n,c,l,r[x],.72-p*.4+f*.8+g-u*.12+(d?-.1:0))};for(let[c,l]of[[-20,102],[84,96],[182,88],[272,132]])hu(n,c,49,l,21,a);for(let c of[82,180,270])n.rect(c,49,2,21,"#1a1426");xa([[196,52,1],[214,60,2.2],[232,56,1.6],[262,66,1]],(c,l,f)=>n.disc(c,l,f,"#f6f4fa"));for(let c of[36,176,316]){n.rect(c-1,55,38,14,"#0a0c12"),n.rect(c,56,36,12,"#14301e");for(let l=0;l<3;l++){let f=c+4+l*11;n.rect(f+2,57,3,5,"#3dff7a");for(let h=0;h<4;h++)n.rect(f+h,62+h,7-h*2,1,"#3dff7a");n.px(f+3,58,"#d8ffe4")}}for(let c=0;c<n.w;c++)n.get(c,72)&&ct(c,72,.7)&&n.px(c,72,"#2e3448"),n.get(c,71)&&n.px(c,71,"#2e3448"),n.px(c,48,c%9?"#fff0d0":"#c9a890");for(let[c,l]of[[24,40],[66,80],[134,150],[236,250],[304,320],[346,360]])for(let f=c;f<l;f++)n.px(f,100,"#c4ccd8"),n.px(f,109,"#7a849a"),f%3===0&&n.rect(f,100,1,12,"#7a849a");return n}function tm(){let n=new ot(tt,50),t=["#7f8fb4","#a9b6cf","#d3d8e2","#f4efe6","#fffaf0"],e=(s,r,o,a)=>{let c=49-o,l=13;for(let f=c;f<50-l;f++){let h=(f-c)/(o-l),u=r/2*h**1.55+.6;for(let d=-u;d<=u;d++){let m=d/u,x=Math.abs(Is(m*2.5+.5)-.5)<.05?-.2:0;Qt(n,s+d,f,t,.6+m*.34+x-h*.05)}}for(let f=50-l;f<50;f++)for(let h=-r/2;h<r/2;h++){let u=Math.abs(h)<r*.17*(1-(f-50)/60),d=f<53-l&&Math.abs(Is(h/6)-.5)<.42;u?Qt(n,s+h,f,["#3a3460","#6a4a70","#c98468","#ffd08a"],.35+je(h*.4,f)*.5):Qt(n,s+h,f,t,d?.95:.42+h/r*.6+(Math.round(h)%7===0?-.14:0))}n.rect(s,c-7,1,8,"#5c6c94");for(let f=0;f<9;f++)for(let h=0;h<4-f*.35;h++)n.px(s+1+f,c-7+h+Math.round(Math.sin(f*.9)*.8),a)},i=(s,r,o,a,c)=>{for(let l=24;l<45;l++)for(let f=0;f<r;f++)Qt(n,s+f,l,o,.5+f/r*.3-(l-24)/60+(l===24?.3:0));n.rect(s+5,31,r-16,8,"#3a2a44");for(let l=7;l<r-14;l+=4)n.rect(s+l,34,2,4,l%8<4?"#ffcf74":"#ff8a5a");for(let l=2;l<r-8;l++)for(let f=0;f<4;f++)n.px(s+l,28+f,Math.floor(l/3)%2?"#fffaf0":a);n.rect(s+4,39,r-14,1,"#fff0d0"),n.rect(s+r-8,28,6,7,"#9fd4ec"),n.rect(s+r-8,28,6,1,"#ffffff");for(let l of[s+8,s+r-9])n.disc(l,46,3.4,"#231f33"),n.disc(l,46,1.3,"#c4ccd8");rt(n,c,s+(r>>1),16,"#fff6d0",{align:"center",shadow:"#5e2440"})};e(6,60,40,"#e2435a"),e(118,46,34,"#ffb93a"),e(214,66,44,"#2f8fd0"),e(284,60,38,"#e2435a"),e(378,56,36,"#ffb93a"),i(43,38,va,"#e2435a","TACOS"),i(144,36,["#0d4a5c","#167f8c","#3fb8ae","#a4ecd0"],"#167f8c","ICE");for(let s=28;s<50;s++)for(let r=310;r<358;r++)Qt(n,r,s,["#3c3560","#5a5088","#8a7cb8"],.7-(s-28)/30);for(let s=308;s<360;s++)for(let r=0;r<5;r++)n.px(s,26+r,Math.floor(s/5)%2?"#fffaf0":"#f08a2e");rt(n,"MERCH",334,16,"#fffaf0",{align:"center",shadow:"#3c3560"});for(let s=0;s<5;s++){let[r,o]=[314+s*9,["#ffffff","#e2435a","#ffcf5c","#28bfae"][s%4]];n.rect(r,34,5,6,o),n.rect(r-1,34,7,2,o)}n.rect(308,43,52,2,"#e8c49a");for(let s=0;s<n.w;s++){if(s>42&&s<80||s>150&&s<174||s>316&&s<352)continue;let r=12+Math.round((1-(Is(s/64)*2-1)**2)*6);if(n.px(s,r,"#5c6c94"),s%6<3)for(let o=1;o<4-Math.abs(s%6-1);o++)n.px(s,r+o,["#e2435a","#ffcf5c","#fffaf0","#2f8fd0"][Math.floor(s/6)%4])}return n}function em(n){let t=new ot(tt,34),e=Re(52),i=["#f6c9a2","#e2a578","#b97850","#8a5638","#5f3a2a"],s=[["#e2435a","#a82a48"],["#ffc93a","#d8902a"],["#ffffff","#c4cce0"],["#28bfae","#16847e"],["#3f7fd8","#2a559c"],["#f08a5a","#bc5a3c"],["#7a4a9c","#563072"],["#2c2a40","#1a1828"],["#8cc84a","#5a9434"]],r=[["#3c5a94","#28406e"],["#d8bc8c","#a88a5c"],["#2c2a40","#1a1828"],["#f4efe6","#c0bccc"],["#7a5a4c","#543c34"]],o=["#2a1c22","#5a3524","#c98a4a","#8a4a2c","#1a1620","#e8c47a"],a=8,c=0;for(;a<t.w-6;){let l=_=>_[Math.floor(e()*_.length)],f=l(i),h=l(s),u=l(r),d=l(o),m=22+Math.floor(e()*6),x=32-Math.floor(e()*2),p=e(),g=e()<.45,M=e()<.55&&n===1,w=(n+c)%2,A=p<.22,E=new ot(t.w,34),b=x-m;if(t.rect(a-5,x,11,1,"#2f7a4c"),E.rect(a-2,x-8,2,8-w,f),E.rect(a+1,x-8,2,7+w,f),E.rect(a-2,x-1-w,2,1,"#fffaf0"),E.rect(a+1,x-2+w,2,1,"#fffaf0"),A)for(let _=0;_<8;_++)E.rect(a-2-Math.floor(_/3),x-13+_,5+Math.floor(_/3)*2,1,_%3===2?h[1]:h[0]);else E.rect(a-2,x-12,5,6,u[0]),E.rect(a-2,x-12,2,6,u[1]),E.px(a,x-7,u[1]);if(E.rect(a-3,b+6,7,m-18,h[0]),E.rect(a-3,b+6,2,m-18,h[1]),p>.8&&(E.rect(a-2,b+7,5,7,"#e8763a"),E.rect(a-1,b+10,3,3,"#b8502a")),p>.5&&p<.6)for(let _=0;_<3;_++)E.rect(a-3,b+7+_*3,7,1,"#ffffff");M?(E.line(a-3,b+7,a-6,b+1,f,2),E.line(a+4,b+7,a+6,b,f,2)):(E.line(a-4,b+7,a-5,b+13,f,2),E.line(a+4,b+7,a+5,b+13,f,2),p>.6&&p<.68&&E.rect(a+5,b+11,3,4,"#ffd23f")),E.rect(a-1,b+5,3,2,f),E.rect(a-2,b,5,5,d),E.rect(a-1,b-1,3,1,d),E.px(a+2,b+1,"#ffd9a0"),g&&E.rect(a-2,b+4,5,6,d),p>.28&&p<.46?(E.rect(a-5,b+1,11,1,"#f3dca4"),E.rect(a-2,b-2,5,3,"#f3dca4"),E.rect(a-2,b,5,1,"#c2583a")):p>.68&&p<.8&&(E.rect(a-2,b-1,5,3,h[1]),E.px(a,b+2,f)),Y0(t,E.outline(Ot)),c++,a+=e()<.55?11+Math.floor(e()*3):19+Math.floor(e()*20)}return t}function W0(n){if(!uu.has(n)){let t=new ot(8,9);rt(t,n,1,1,"#ffffff",{shadow:null});let[e,i]=[9,0];for(let s=0;s<8;s++)for(let r=0;r<9;r++)t.get(s,r)&&([e,i]=[Math.min(e,s),Math.max(i,s)]);uu.set(n,[e-1,i-e+1])}return uu.get(n)}function _a(n,t,e,i,s,{scale:r=1,shadow:o=null,dot:a="#ffffff",gap:c=3}={}){let l=u=>(u===" "?c:u==="*"?3:W0(u)[1]+1)*r,f=[...t].reduce((u,d)=>u+l(d),0)-r,h=(u,d,m,x)=>{let p=Math.round(e-f/2)+u;for(let g of t)g==="*"?x&&n.rect(p,i+d+2*r+(r>1?1:0),2*r,2*r,x):g!==" "&&rt(n,g,p-W0(g)[0]*r,i+d,m,{scale:r,shadow:null}),p+=l(g)};if(o)for(let[u,d]of[[1,1],[-1,0],[1,0],[0,1],[0,2],[1,2]])h(u,d,o,o);return h(0,0,s,a),f}function nm(){let n=new ot(260,176),t=["#f58ec0","#fb94ae","#ff9f98","#ffb088","#ffc07a","#ffb04e","#ffd36a","#ffeb9c"];for(let r=0;r<n.h;r++)for(let o=0;o<n.w;o++){let a=r/n.h*.62+o/n.w*.2+(je(o*.018+3,r*.07)-.5)*.3,c=Math.max(0,1-Math.hypot((o-130)/120,(r-182)/56));Qt(n,o,r,t,a+c*.55)}for(let[r,o,a,c]of[[210,18,60,"#ffcaa0"],[36,34,50,"#ffb6c8"],[226,98,48,"#ffdca0"],[22,128,44,"#ff8f86"],[120,158,90,"#ffe9a8"]])for(let l=-a;l<=a;l++){let f=Math.cos(l/a*1.57)*(1.5+je(l*.09,o)*5);for(let h=-f;h<f;h++)ct(r+l,Math.round(o+h),.5-Math.abs(h/f)*.25)&&n.px(r+l,o+h,c)}for(let[r,o,a,c]of[[12,176,34,1],[28,176,24,1],[246,176,36,-1],[231,176,25,-1]]){n.line(r,o,r+c*4,o-a,"#7a2f58",2);for(let l of[-.3,-.9,-1.6,-2.3,-2.9])for(let f=0;f<13;f++)n.rect(Math.round(r+c*4+Math.cos(l)*f),Math.round(o-a+Math.sin(l)*f+f*f*.07),2,2+(f%3===0?2:0),"#7a2f58")}n.rect(100,6,61,14,"#2f86f0"),n.rect(100,6,61,1,"#8cc4ff"),n.rect(100,19,61,1,"#1c5cb8"),_a(n,"10TH",117,10,"#fff8a0"),_a(n,"SAT",145,10,"#ffffff");let e={scale:2,shadow:"#c2506a",dot:"#fff8a0"};_a(n,"THE STROKES * THE XX",130,27,"#fff8a0",e),_a(n,"JACK JOHNSON * TOM MISCH",130,48,"#fff8a0",{...e,gap:2});let i="#2c1a34",s=[["EZRA COLLECTIVE  *  CHRISTINE AND THE QUEENS",71],["BIFFY CLYRO  *  SLOWDIVE",84],["THE AVALANCHES LIVE  *  BALU BRIGADA",100],["FLORENCE ROAD  *  KEO  *  RIKAS",112],["THE ROYSTON CLUB  *  THE LATHUMS",124],["THE NORTH  *  BRIGITTE CALLS ME BABY",136],["GARAGE FLOWER",148]];for(let[r,o]of s)_a(n,r,130,o,i,{dot:"#e2435a"});for(let r=0;r<n.w;r++)for(let o of[0,1,n.h-2,n.h-1])n.px(r,o,o===0||o===n.h-1?Ot:"#fff6df");for(let r=0;r<n.h;r++)for(let o of[0,1,n.w-2,n.w-1])n.px(o,r,o===0||o===n.w-1?Ot:r===0||r===n.h-1?Ot:"#fff6df");return n}function im(){let n=new ot(tt,bt),t=["#0a0c30","#13154a","#221f68","#3b2b86","#63389a","#9a4a9e","#d8648e","#ff9474","#ffc47a"];for(let i=0;i<n.h;i++)for(let s=0;s<n.w;s++)Qt(n,s,i,t,(i/170)**1.5*.86+(je(s*.02,i*.08)-.5)*.07);let e=Re(77);for(let i=0;i<190;i++){let[s,r]=[Math.floor(e()*n.w),Math.floor(e()**1.5*118)];if(n.px(s,r,e()<.35?"#ffffff":e()<.5?"#a4a0f0":"#ffd0e4"),e()<.06)for(let[o,a]of[[1,0],[-1,0],[0,1],[0,-1]])n.px(s+o,r+a,"#7f7ad8")}for(let[i,s,r]of[[70,112,70],[310,98,60],[210,128,90]])for(let o=-r;o<=r;o++){let a=Math.cos(o/r*1.57)*(1.4+je(o*.08,s)*5);for(let c=-a;c<a;c++)ct(Math.round(i+o),Math.round(s+c),.55)&&n.px(i+o,s+c,c>a*.2?"#ff8f94":"#52308a")}return n}function du(n,t,e,i=0){for(let s=0;s<n.h;s++)for(let r=0;r<n.w;r++)for(let[o,a,c,l,f,h]of t){let[u,d]=[r-o,s-i-a],m=Math.hypot(u,d);if(m<2||m>f)continue;let x=Math.atan2(d,u)-c;x=Math.abs(Math.atan2(Math.sin(x),Math.cos(x)))/l,!(x>1)&&ct(r,s,(1-m/f)*e*(1-x*x*.6))&&n.px(r,s,cs[h][m<14?3:x>.6?1:2])}}function sm(n){let t=[];for(let e=0;e<9;e++)t.push([104+e*22,38,-Math.PI/2+(e-4)*.17+Math.sin(n+e*.9)*.2,.075,130,e%4]);for(let[e,i]of[[46,1],[338,-1]])for(let s=0;s<2;s++)t.push([e,42,-Math.PI/2+i*(s*.6-.3)+Math.sin(n+s*2)*.22,.085,130,(s+(i>0?1:2))%4]);return t}function rm(n){let t=new ot(tt,X0);return du(t,sm(n/4*Math.PI*2),.8,X0),t}function om(n){let t=new ot(tt,150),e=n/4*Math.PI*2,[i,s]=[96,288],r=34;du(t,sm(e),.8);for(let f=70;f<150;f++)for(let h=0;h<t.w;h++){let u=je(h*.03+Math.sin(e)*.4,f*.07)*.75-Math.abs(h-192)/420-(120-f)/160;ct(h,f,u*.55)&&t.px(h,f,h<192?"#8a3aa8":"#3a5ac0")}for(let f=r+8;f<118;f++)for(let h=i+6;h<s-6;h++){let[u,d]=[h-192,f-98],m=Math.hypot(u,d*1.1),x=Is(Math.atan2(d,u)/Math.PI*11+n/4)<.5;m<24?Qt(t,h,f,["#ff9a3a","#ffd25a","#fff8d0","#ffffff"],1-m/34):Qt(t,h,f,x?["#3a1060","#a02a98","#ff6aa8","#ffc48a"]:["#160c40","#3c1c78","#7a2f9a","#d8609a"],.95-m/100)}du(t,[0,2,4,6,8].map(f=>[i+8+f*22,r+7,Math.PI/2-(f-4)*.12+Math.sin(e+f)*.22,.13,105,(f>>1)%4]),.62);let o=(f,h,u,d)=>{for(let m=h;m<d;m++)for(let x=f;x<u;x++){let p=u-f>d-h,[g,M,w]=p?[x-f,m-h,d-h]:[m-h,x-f,u-f],A=M<2||M>w-3,E=Math.abs(g%(w*2)-w)-M;A||Math.abs(E)<1.2?Qt(t,x,m,["#1a1838","#3a3a6c","#7478b0","#c4c8f0"],A?.62-M/(w*2):.4):t.px(x,m,"#100e28")}};o(i-6,r,i+6,130),o(s-6,r,s+6,130),o(i-10,r-4,s+10,r+7);for(let f=0;f<11;f++)for(let h=i-10+f*5;h<s+10-f*5;h++)Qt(t,h,r-5-f,["#1c1840","#3a2f6c","#6a55a4","#b48ae0"],.3+f/16+(h%16===0?-.2:0));for(let f=0;f<9;f++){let h=i+8+f*22;t.rect(h-2,r+5,5,5,"#0a0918"),t.disc(h,r+8,2.2,cs[f%4][2]),t.rect(h-1,r+7,2,2,"#ffffff")}for(let[f,h,u]of[[14,0,1],[304,1,-1]]){o(f-4,40,f,132),o(f+66,40,f+70,132),t.rect(f-2,44,70,48,"#0a0918");for(let m=46;m<90;m++)for(let x=f;x<f+66;x++){let p=(x-f)/66,g=(m-46)/44,M=Math.sin(p*7*u+g*4+e)*.25+Math.sin(g*9-e)*.12,w=(p-.5)/.17,A=(g-.42)/.3,E=g>.7&&Math.abs(p-.5)<.16+(g-.7)*1.1,b=Math.abs(p-.5-u*.17)<.035&&g>.5;w*w+A*A<1||E||b?Qt(t,x,m,cs[(h+1)%4],.12+(p-.4)*u*.6):Qt(t,x,m,cs[h],.55+M),m%3===0&&ct(x,m,.4)&&t.px(x,m,cs[h][0])}let d=u>0?f+71:f-11;for(let m=0;m<9;m++)for(let x=0;x<6;x++)for(let p=0;p<7;p++)Qt(t,d+p-(m>5?u*(m-5):0),44+m*6+x,["#0c0a1c","#24223f","#5a5890"],x===0?.8:.35-x/20)}for(let f=116;f<150;f++)for(let h=80;h<304;h++)f<121?Qt(t,h,f,["#4a2f78","#a05aa8","#ffb09a","#fff0c4"],.9-Math.abs(h-192)/130-(f-116)/14):Qt(t,h,f,["#0b0920","#1c1840","#342c68"],.6-(f-121)/50+(h%14===0?.25:0));for(let f=84;f<300;f+=6)t.rect(f,123,3,2,cs[(Math.floor(f/6)+n)%4][2]);t.rect(132,128,120,15,"#0a0918");for(let f=133;f<251;f++)for(let h of[128,142])t.px(f,h,cs[(Math.floor(f/5)+n)%4][2]);rt(t,"MAD COOL",192,132,cs[n%4][3],{align:"center",shadow:cs[n%4][1]});let a="#0a0718",c="#ffd8a0",l=(f,h,u,d)=>{let m=new ot(t.w,150),x=(n+f)%2;m.line(f-1,h-9,f-4,h,a,2),m.line(f+1,h-9,f+4,h,a,2),m.rect(f-3,h-18+x,6,10,a),m.disc(f+u,h-21+x,2.6,a),f%4?m.rect(f+u-3,h-22+x,6,5,a):m.rect(f+u-1,h-24+x,4,2,a),d==="guitar"&&(m.line(f-8,h-8+x,f+9,h-16+x,a,2),m.disc(f-5,h-9+x,3,a),m.line(f+3,h-16,f+6,h-14,a,2)),d==="sing"&&(m.rect(f-6,h-20,1,20,a),m.line(f-2,h-16+x,f-6,h-19,a,2),m.line(f+2,h-16+x,f+8,h-24+x*3,a,2));for(let p=0;p<m.d.length;p++)if(m.d[p]){let[g,M]=[p%t.w,Math.floor(p/t.w)];t.px(g,M,!m.get(g,M-1)||!m.get(g+(g<192?1:-1),M)?c:a)}};t.rect(176,108,34,9,"#1a1034"),t.rect(176,108,34,1,"#ff9ac0"),t.disc(193,101,7,a),t.disc(193,101,5,"#3a1c5c");for(let[f,h]of[[180,97],[206,97]])t.rect(f-4,h,9,5,a),t.rect(f-4,h,9,1,c),t.line(f+(f<193?-4:4),h-8,f+(f<193?3:-3),h-6,c);return t.rect(190,86,7,9,a),t.disc(193,83,2.8,a),t.line(190,88,183,92-n%2*6,a,2),t.line(196,88,203,86+n%2*6,a,2),l(128,118,1,"guitar"),l(160,119,-1,"guitar"),l(222,119,0,"sing"),l(254,118,-1,"guitar"),t}function am(n){let t=new ot(tt,60),e=Re(31),i=["#ff8ac8","#8ad8ff","#ffd08a","#c49aff"];return[{y:15,n:40,s:.9,ink:"#4a2c80",rim:.9},{y:28,n:27,s:1.25,ink:"#2a1a56",rim:.85},{y:43,n:18,s:1.8,ink:"#120c2a",rim:.8}].forEach((r,o)=>{let a=new ot(t.w,60),c=[];for(let l=0;l<=r.n;l++){let f=Math.round(l/r.n*t.w+(e()-.5)*6),h=(l+n)%2,u=r.y+Math.round(e()*5)-h,d=r.s,m=e(),x=r.ink,p=(M,w)=>{a.disc(M,w,3.2*d,x),e()<.4&&a.rect(Math.round(M-3*d),Math.round(w),Math.round(6*d)+1,Math.round(6*d),x),a.rect(Math.round(M-d),Math.round(w),Math.round(2*d)+1,Math.round(6*d),x),a.disc(M-2.6*d,w+8*d,3*d,x),a.disc(M+2.6*d,w+8*d,3*d,x),a.rect(Math.round(M-5.4*d),Math.round(w+8*d),Math.round(10.8*d),60,x)};a.rect(0,r.y+Math.round(15*r.s),t.w,60,x),p(f,u);let g=n?0:2;if(m<.3)for(let M of[-1,1])a.line(f+M*4*d,u+8*d,f+M*6*d,u-6*d+g,x,Math.round(2*d));else if(m<.5)a.line(f+4*d,u+6*d,f+6*d,u-9*d+(n?2:0),x,Math.round(2*d));else if(m<.6)a.line(f+4*d,u+6*d,f+4*d,u-6*d,x,Math.round(2*d)),c.push([Math.round(f+4*d),Math.round(u-8*d)]);else if(m<.645&&o){let M=u-14*d;a.disc(f,M,3*d,x),a.rect(Math.round(f-3*d),Math.round(M+2),Math.round(6*d),Math.round(12*d),x);for(let w of[-1,1])a.line(f+w*3*d,M+5*d,f+w*7*d,M-4*d+g,x,Math.round(2*d))}}for(let l=0;l<60;l++)for(let f=0;f<t.w;f++){if(!a.get(f,l))continue;let h=i[Math.floor(f/96+o+n)%4];a.get(f,l-1)?!a.get(f,l-2)&&ct(f,l,r.rim*.4)?t.px(f,l,h):t.px(f,l,r.ink):t.px(f,l,ct(f,l,r.rim)?h:r.ink)}for(let[l,f]of c)if(t.rect(l-2,f-2,4,6,"#0a0918"),t.rect(l-1,f-1,2,4,"#dff4ff"),n)for(let[h,u]of[[-3,1],[3,1],[0,-4]])t.px(l+h,f+u,"#8ad8ff")}),t}function cm(n){let t=new ot(14,20),e=[va,["#0e4a8c","#1f7fd0","#5cb8f4","#c0eaff"],["#a85a10","#f0a02a","#ffd35a","#fff8d0"],["#7a2a7c","#c84ab0","#ff94d4","#ffe6f6"]][n%4];for(let i=0;i<13;i++)for(let s=0;s<14;s++){let r=(s-6.5)/5.6,o=(6-i)/5.6+.1;(r*r+o*o-1)**3-r*r*o**3<0&&Qt(t,s,i,e,.5-r*.22+o*.22)}t.rect(3,3,2,2,"#ffffff");for(let i=13;i<19;i++)t.px(6+Math.round(Math.sin(i*1.1)),i,"#f4f6ff");return t.outline(Ot)}var Un,jl,q0,Is,lr,Kl,va,Zy,Jy,pu,cr,Bi,ar,mu,Ky,$0,j0,Ma,uu,cs,X0,lm=ge(()=>{Ve();Dn();Ln();Jn();Un=136,jl=236,q0=(n,t=0,e=.9999)=>Math.max(t,Math.min(e,n)),Is=n=>n-Math.floor(n),lr=(n,t,e)=>n+(t-n)*e,Kl=(n,t)=>Is(Math.sin(n*127.1+t*311.7)*43758.5453);va=["#5e1834","#9c2444","#d23a50","#ee6a66","#f9a588","#ffe2ba"],Zy=va,Jy=["#b8485a","#e0765f","#f5a982","#ffd8ae","#fff3d6"],pu=["#1b2f63","#33549a","#5c80c4","#92b2e4","#d3e4fa"];cr=10,Bi=57,ar=(n,t)=>(n+t/8)/cr*Math.PI*2,mu=["#1a0e34","#3c1a50","#7a2c66","#b84a6c","#ee7a80","#ffc09a"],Ky=["#4a2458","#8a4070","#c8687a","#f4a284","#ffd8a4"];$0=n=>K0(n,!1),j0=n=>K0(n,!0);Ma=[[[93,45,1.2],[96,30,3],[102,14,3.4]],[[102,14,3.4],[106,25,3.2],[111,31,2.4]],[[111,31,2.4],[114,22,2.8],[118,16,3.2]],[[118,16,3.2],[121,29,3.4],[130,38,1.1]],[[131,42,1.2],[134,27,3],[140,7,3.4]],[[140,7,3.4],[145,25,3.6],[156,38,1.2]],[[133,30,1.6],[141,28,2.2],[150,30,1.4]],[[158,5,2.4],[160,20,3],[161,36,3]],[[158,5,2.4],[172,13,3.6],[180,27,3.8],[174,36,3.2],[161,37,2.6]],[[216,8,1.4],[205,8,3.2],[193,18,4],[188,31,4.2],[196,39,3.8],[209,37,2.8],[220,28,1.1]],[[230,12,3.2],[220,19,3.8],[220,32,3.8],[230,37,3.6],[240,30,3.8],[240,18,3.6],[230,12,3.2]],[[256,9,3.2],[246,16,3.8],[246,29,3.8],[256,34,3.6],[266,27,3.8],[266,15,3.6],[256,9,3.2]],[[280,1,1.4],[275,13,3.4],[273,27,4],[279,34,3.6],[290,33,2.4],[300,28,1]]];for(let[n,t]of Ma.entries())for(let e of t)e[0]+=n<9?-7:5;uu=new Map;cs=[["#5a1470","#c030b0","#ff7ad8","#ffe0f6"],["#0e3c7c","#1f8fe0","#6ae0ff","#e4fbff"],["#7a3410","#f08a2a","#ffd25a","#fff8d0"],["#0d5a4c","#22c08c","#8affc4","#ecfff6"]];X0=60});function fo(){if(Ut){Ut.state!=="running"&&Ut.resume().catch(()=>{});return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;navigator.audioSession&&(navigator.audioSession.type="playback"),Ut=new n,ls=Ut.createGain(),ls.gain.value=fs?0:.5,ls.connect(Ut.destination),Qe=Ut.createGain(),Qe.gain.value=.35,Qe.connect(ls),_u=Ut.createBuffer(1,Ut.sampleRate/2,Ut.sampleRate);let t=_u.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;setInterval(c2,60)}function fm(n){Ut&&((n?Ut.suspend():Ut.resume()).catch(()=>{}),vi&&tf&&(n?vi.pause():vi.play().catch(()=>{})))}function vu(){fs=!fs,vi&&(vi.muted=fs),ls&&(ls.gain.value=fs?0:.5)}function Yt({f:n,to:t=n,t:e=0,dur:i=.12,type:s="square",vol:r=.15,bus:o=ls,at:a}){if(!Ut)return;let c=a??Ut.currentTime+e,l=Ut.createOscillator(),f=Ut.createGain();l.type=s,l.frequency.setValueAtTime(n,c),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),c+i),f.gain.setValueAtTime(r,c),f.gain.exponentialRampToValueAtTime(.001,c+i),l.connect(f).connect(o),l.start(c),l.stop(c+i+.02)}function Ne({dur:n=.08,vol:t=.12,freq:e=4e3,at:i,bus:s=ls}){if(!Ut)return;let r=i??Ut.currentTime,o=Ut.createBufferSource();o.buffer=_u;let a=Ut.createBiquadFilter();a.type="highpass",a.frequency.value=e;let c=Ut.createGain();c.gain.setValueAtTime(t,r),c.gain.exponentialRampToValueAtTime(.001,r+n),o.connect(a).connect(c).connect(s),o.start(r),o.stop(r+n)}function Qy(n,t,e=1,i=Math.random){let s=new Float32Array(Math.floor(n*t)),r=0,o=0,a=1,c=1,l=0,f=0;for(let h=0;h<s.length;h++){let u=h/s.length;h%900===0&&(o=o*.7+(i()-.5)*34,a=.65+i()*.35,u>.35&&u<.75&&i()<.12&&(a=.12)),c+=(a-c)*.004;let d=Math.max(0,(u-.78)/.22),m=74+34*Math.exp(-u*9)+o+Math.sin(u*21)*9+d*d*210;r+=m*e/n;let x=r%1,p=Math.exp(-x*6)-.35*Math.exp(-Math.abs(x-.45)*14),g=(i()*2-1)*Math.exp(-x*4)*(.5-d*.3),M=Math.tanh((p*1.9-.35+g)*1.7);l+=(M-l)*.11,f+=(M-f)*.32;let w=Math.min(1,h/(n*.012))*Math.min(1,(1-u)*14)*c;s[h]=(l*.95+(f-l)*.75)*w}return s}function dm(n){n&&!Mu&&Ut&&(ei=Ut.currentTime+.05),Mu=n}function pm(n){n!==Sa&&(Sa=n,co=0,Ut&&(ei=Ut.currentTime+.05),n!=="festival"&&a2())}function ya({notes:n,at:t,dur:e,vol:i,type:s="sawtooth",cut:r=1800,to:o=r,detune:a=7,attack:c=.005,glide:l}){let f=Ut.createBiquadFilter();f.type="lowpass",f.Q.value=3,f.frequency.setValueAtTime(r,t),f.frequency.exponentialRampToValueAtTime(o,t+e);let h=Ut.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(i,t+c),h.gain.setValueAtTime(i,t+Math.max(c,e*.6)),h.gain.exponentialRampToValueAtTime(8e-4,t+e),f.connect(h).connect(Qe);for(let u of n)for(let d of[-a,a]){let m=Ut.createOscillator();m.type=s,m.detune.value=d,l?(m.frequency.setValueAtTime(Le(l),t),m.frequency.exponentialRampToValueAtTime(Le(u),t+.06)):m.frequency.value=Le(u),m.connect(f),m.start(t),m.stop(t+e+.03)}}function o2(n,t,e){let i=Math.floor(n/16)%8,s=n%16,r=i%4,o=i2[r];if(s===0&&ya({notes:o,at:t,dur:e*15.5,vol:.085,cut:500+lo*350,to:900+lo*700,detune:11,attack:.12}),lo>=1&&s%2===0){let a=[...o,o[0]+12];ya({notes:[a[r2[s/2]]+12],at:t,dur:e*1.7,vol:.075,type:"square",cut:3200,to:700,detune:4})}if(lo>=2&&(s%4===0&&(Yt({f:150,to:42,dur:.16,type:"sine",vol:.95,bus:Qe,at:t}),Ne({dur:.015,vol:.12,freq:3e3,at:t,bus:Qe})),(s===4||s===12)&&(Ne({dur:.16,vol:.34,freq:1300,at:t,bus:Qe}),Yt({f:210,to:130,dur:.09,type:"triangle",vol:.3,bus:Qe,at:t})),s%4===2?Ne({dur:.07,vol:.13,freq:8e3,at:t,bus:Qe}):s%2===1&&Ne({dur:.02,vol:.05,freq:9e3,at:t,bus:Qe}),s%2===0&&ya({notes:[s2[r]+(s%8===6?12:0)],at:t,dur:e*1.8,vol:.26,cut:900,to:220,detune:5}),i%4===3&&s>11&&Ne({dur:.06,vol:.08+(s-11)*.05,freq:1500,at:t,bus:Qe})),lo>=3&&s%2===0){let a=i*8+s/2,c=Ql[a];if(c>0){let l=1;for(;Ql[a+l]===-1;)l++;let f=0;for(let h=a-1;h>=0&&!f;h--)Ql[h]>0&&(f=Ql[h]);ya({notes:[c],at:t,dur:e*2*l*.95,vol:.13,cut:2600,to:1500,detune:9,attack:.015,glide:f||c}),ya({notes:[c-12],at:t,dur:e*2*l*.95,vol:.05,type:"square",cut:1400,detune:6,attack:.015})}}}function mm(){if(vi){vi.currentTime=0,vi.play().catch(()=>{});return}let n=t=>{if(!t.length)return;let e=new Audio(t[0]);e.loop=!0,e.volume=.7,e.muted=fs,e.addEventListener("playing",()=>tf=Sa==="festival"),e.addEventListener("error",()=>n(t.slice(1)),{once:!0}),e.play().then(()=>{vi=e,Sa!=="festival"&&e.pause()}).catch(()=>{})};n(["music/festival.mp3","music/festival.m4a"])}function a2(){tf=!1,vi&&vi.pause()}function c2(){if(!Mu||!Ut||Ut.state!=="running")return;if(Sa==="festival"){if(tf)return;let t=60/112/4;for(ei<Ut.currentTime&&(ei=Ut.currentTime+.02);ei<Ut.currentTime+.2;)o2(co++,ei,t),ei+=t;return}let n=60/hm/4;for(ei<Ut.currentTime&&(ei=Ut.currentTime+.02);ei<Ut.currentTime+.18;){let t=Math.floor(co/16)%8,e=co%16,i=t2[t],s=ei;if((e%4===0||e===6||e===14)&&Yt({f:Le(i-(e%8?0:12)),dur:n*2.4,type:"triangle",vol:.5,bus:Qe,at:s}),e%2===0){let o=[0,e2[t]?3:4,7,12];Yt({f:Le(i+12+o[e/2%4]),dur:n*1.6,vol:.09,bus:Qe,at:s})}let r=n2[co%128];r&&Yt({f:Le(r),dur:n*3.2,vol:.17,bus:Qe,at:s}),e%8===4?Ne({dur:.09,vol:.2,freq:1500,at:s,bus:Qe}):e%2===0&&Ne({dur:.03,vol:.1,freq:7e3,at:s,bus:Qe}),co++,ei+=n}}var Ut,ls,Qe,_u,co,ei,Mu,fs,Le,_n,t2,e2,n2,hm,um,Sa,lo,ho,i2,s2,r2,Ql,vi,tf,yu=ge(()=>{Ut=null,co=0,ei=0,Mu=!1,fs=!1;Le=n=>440*2**((n-69)/12),_n={shoot(n){Ne({dur:.12,vol:.14,freq:1800}),Yt({f:500+n*500,to:140,dur:.12,type:"triangle",vol:.3})},hit(n){let t=72+[0,2,4,7,9,12,14,16,19][Math.min(n-1,8)];Yt({f:Le(t),dur:.09}),Yt({f:Le(t+7),t:.06,dur:.16})},gold(){[76,79,83,88].forEach((n,t)=>Yt({f:Le(n),t:t*.055,dur:.16,vol:.13}))},bad(){Yt({f:190,to:50,dur:.4,type:"sawtooth",vol:.2}),Ne({dur:.2,vol:.12,freq:500})},thud(){Yt({f:130,to:50,dur:.07,type:"triangle",vol:.25})},whoosh(){Ne({dur:.22,vol:.1,freq:900}),Yt({f:240,to:700,dur:.2,type:"triangle",vol:.12})},type(){Yt({f:620,dur:.03,vol:.05})},vanish(){Ne({dur:.3,vol:.16,freq:1500}),Yt({f:1400,to:160,dur:.55,type:"triangle",vol:.2})},xmas(){[[76,0],[76,1],[76,2],[76,4],[76,5],[76,6],[76,8],[79,9],[72,10],[74,11.5],[76,12]].forEach(([t,e])=>{Yt({f:Le(t),t:e*.15,dur:.17,vol:.12}),Yt({f:Le(t+12),t:e*.15,dur:.1,type:"triangle",vol:.12})})},duck(n){if(!Ut)return;let t=Qe.gain;t.cancelScheduledValues(Ut.currentTime),t.setTargetAtTime(1e-4,Ut.currentTime,.05),t.setTargetAtTime(.35,Ut.currentTime+n,.3)},splat(){Ne({dur:.25,vol:.3,freq:300}),Yt({f:320,to:40,dur:.3,type:"sawtooth",vol:.2})},sting(){[[50,0,.12],[50,.15,.12],[44,.32,.7]].forEach(([n,t,e])=>{Yt({f:Le(n),t,dur:e,type:"sawtooth",vol:.16}),Yt({f:Le(n+6),t,dur:e,vol:.08})})},gurgle(){for(let n=0;n<9;n++){let t=90+Math.random()*150;Yt({f:t,to:t*(1.5+Math.random()),t:n*.11+Math.random()*.04,dur:.1,type:"sine",vol:.3})}},fart(n,t=1,e=1.5){if(!Ut)return;let i=Qy(Ut.sampleRate,n,t),s=Ut.createBuffer(1,i.length,Ut.sampleRate);s.copyToChannel(i,0);let r=Ut.createBufferSource();r.buffer=s;let o=Ut.createGain();o.gain.value=e,r.connect(o).connect(ls),r.start()},jump2(){Yt({f:420,to:980,dur:.14,vol:.09})},crumb(n){let t=74+n%5*2;Yt({f:Le(t),dur:.06,vol:.13}),Yt({f:Le(t+5),t:.05,dur:.12,vol:.13})},bump(n){if(Ne({dur:.12,vol:.2,freq:500}),n==="dog")for(let t of[.05,.22])Yt({f:520,to:210,t,dur:.1,type:"sawtooth",vol:.16});else if(n==="gorilla")for(let t=0;t<4;t++)Yt({f:150+t%2*90,to:110,t:t*.12,dur:.11,type:"sawtooth",vol:.18});else Yt(n==="blue"?{f:300,to:900,dur:.25,vol:.12}:{f:260,to:90,dur:.2,vol:.14})},portal(n=2.5){for(let t=0;t<26;t++)Yt({f:160+t*34,to:260+t*60,t:t*n/26,dur:.16,type:t%2?"triangle":"sine",vol:.12});Ne({dur:n,vol:.12,freq:700})},magic(){[74,78,81,86,90,93].forEach((n,t)=>{Yt({f:Le(n),t:t*.06,dur:.3,type:"triangle",vol:.16}),Yt({f:Le(n+12),t:t*.06+.03,dur:.2,vol:.05})})},boom(){Yt({f:120,to:34,dur:.5,type:"sine",vol:.8}),Ne({dur:.3,vol:.25,freq:200})},flap(){for(let n=0;n<7;n++)Ne({dur:.04,vol:.2-n*.02,freq:1400+n%2*700,at:Ut?Ut.currentTime+n*.06:0})},slip(){Yt({f:420,to:1250,dur:.45,type:"sine",vol:.16}),Ne({dur:.35,vol:.08,freq:6e3})},meet(){[62,66,69,74].forEach((n,t)=>Yt({f:Le(n),t:t*.08,dur:t===3?.35:.09,vol:.13}))},shutter(){Ne({dur:.03,vol:.4,freq:4e3}),Ne({dur:.05,vol:.3,freq:2200,at:Ut?Ut.currentTime+.07:0}),Yt({f:2400,to:900,dur:.25,type:"sine",vol:.06})},kiss(){Yt({f:900,to:1900,dur:.07,type:"sine",vol:.25}),[86,90,93,98].forEach((n,t)=>Yt({f:Le(n),t:.12+t*.09,dur:.35,type:"triangle",vol:.12}))},firework(){Yt({f:500,to:1500,dur:.35,type:"sine",vol:.05}),setTimeout(()=>{Ne({dur:.5,vol:.14,freq:900}),Yt({f:110,to:40,dur:.3,type:"sine",vol:.3})},380)},poof(){Ne({dur:.18,vol:.18,freq:1200}),[84,88,91,96].forEach((n,t)=>Yt({f:Le(n),t:.05+t*.045,dur:.12,vol:.09}))},jump(){Yt({f:260,to:620,dur:.13,vol:.08})},level(){[67,72,76,79,84].forEach((n,t)=>Yt({f:Le(n),t:t*.08,dur:.2,vol:.12}))},tick(){Yt({f:880,dur:.05,vol:.08})},over(){[79,76,72,67,72].forEach((n,t)=>Yt({f:Le(n),t:t*.15,dur:.28,vol:.13}))}},t2=[45,41,48,43,45,41,43,48],e2=[1,0,0,0,1,0,0,0],n2=[76,0,0,72,0,0,69,0,72,0,74,0,76,0,0,0,77,0,0,76,0,0,72,0,69,0,0,0,72,0,0,0,79,0,0,76,0,0,72,0,76,0,77,0,79,0,0,0,74,0,0,0,71,0,74,0,79,0,0,0,0,0,0,0,81,0,0,79,0,0,76,0,72,0,74,0,76,0,0,0,81,0,79,0,77,0,76,0,77,0,0,0,72,0,0,0,74,0,0,76,0,0,77,0,79,0,77,0,74,0,71,0,72,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],hm=132,um=n=>hm=n;Sa="main",lo=3;ho=n=>lo=n;i2=[[59,62,66],[55,59,62],[57,62,66],[57,61,64]],s2=[35,31,38,33],r2=[0,2,1,2,0,2,1,3],Ql=[0,78,-1,76,74,-1,76,-1,71,-1,-1,0,74,-1,76,78,-1,81,-1,78,-1,76,74,-1,76,-1,-1,-1,73,-1,69,0,0,78,-1,76,74,-1,76,-1,79,-1,78,76,-1,74,-1,71,74,-1,-1,76,78,-1,83,-1,81,-1,78,-1,76,-1,-1,0];vi=null,tf=!1});var Mn,ki,ef,ba,l2,fr,gm,an,Su,Hi,Ps,bu,xm,wa,cn,nf,_m=ge(()=>{Ve();Dn();sr();V0();da();Ln();lm();rr();ma();su();yu();Mn=198,ki=176,ef=262,ba=46,l2=44,fr=34,gm=10,an=n=>Math.max(0,Math.min(1,n)),Su=n=>n*n*(3-2*n),Hi=(n,t,e)=>n+(t-n)*e,Ps=(n,t)=>n+Math.random()*(t-n),bu=n=>n<=0?0:n>=1?1:1+2.4*(n-1)**3+1.4*(n-1)**2,xm=[{act:"fall",time:2.6},{say:["OW... WHERE AM I?","AND WHY IS IT SO HOT?!"],her:"hot"},{act:"carrot",time:1.7},{say:["TA-DAAA! LOVELY WEATHER, ANA!","BUT THAT JACKET HAS TO GO."],carrot:!0,her:"hot"},{say:["YOU NEED A CHANGE OF CLOTHES.","ALLOW ME!"],carrot:!0,her:"hot"},{act:"magic",time:2.6},{say:["BUT... IT'S SUMMER!","WHERE ARE WE?"],her:"ask"},{say:["WATCH THIS."],carrot:!0,her:"stand"},{act:"reveal",time:8.4},{say:["OH MY GOD!","THAT'S THE MAD COOL FESTIVAL!"],her:"happy"},{act:"lineup",time:gm},{act:"boy",time:2.3},{act:"kiss",time:3.4},{say:["OH! THAT'S TOO MUCH","PUBLIC AFFECTION FOR ME."],carrot:!0,her:"love",shades:"up"},{act:"vanish",time:1.5},{act:"walk",time:4.6},{act:"night",time:1e9}],wa=xm.length-1,cn={palms:.4,wheel:1.5,tents:2.7,gate:3.9,people:5.3,balloons:6.3},nf=class{constructor(t,{sfx:e,burst:i}){Object.assign(this,{stage:t,sfx:e,burst:i}),this.built=!1,this.outfit="puffer"}build(){if(this.built)return;this.built=!0;let{stage:t}=this,e=(r,o)=>t.sprite(r.texture(),r.w,r.h,o),i=(r,o,a)=>{let c=Array.from({length:r},(f,h)=>o(h)),l=t.sprite(c[0].texture(),c[0].w,c[0].h,a);return l.frames=c.map(f=>f.texture()),l.size=[c[0].w,c[0].h],l};this.day={sky:e(Z0(),41),legs:e(gu(),41.05),wheel:i(8,$0,41.1),field:e(J0(),41.2),tents:e(tm(),41.3),gate:e(Q0(),41.4),people:i(2,em,41.5),palmL:i(2,xu,42),palmR:i(2,xu,42)},this.balloons=[0,1,2,3,0,1,2,3].map(r=>e(cm(r),42.5)),this.nite={sky:e(im(),41),legs:e(gu(!0),41.05),wheel:i(8,j0,41.1),beams:i(4,rm,41.2),stage:i(4,om,41.3),surfer:t.sprite(null,Fe,Ze,41.5),crowd:i(2,am,41.6)},this.poster=e(nm(),47),this.heart=Ts("pink");let s=(r,o,a)=>{let c=new ot(r,o),l=c.texture();return{pix:c,tex:l,w:r,h:o,m:t.sprite(l,r*2,o*2,a)}};this.boy=s($e,Ye,45.8),this.girl=s($e,Ye,46),this.carrot=s(Fe,Ze,45.9),this.nite.surfer.material.map=this.carrot.tex,this.reset(),this.show(!1)}show(t){if(this.shown=t,!this.built)return;let e=this.i===wa;for(let i of[...Object.values(this.day),...this.balloons])i.visible=t&&!e;for(let i of Object.values(this.nite))i.visible=t&&e;for(let i of[this.girl,this.boy,this.carrot])i.m.visible=t;this.poster.visible=!1}reset(t){t&&(this.outfit=t),Object.assign(this,{t:0,i:0,s:0,wear:this.outfit,done:!1,gone:!1,landed:!1,revealed:-1,shake:0,boyX:-60,fw:0}),ho(0),this.built&&this.show(this.shown)}get step(){return xm[this.i]}next(){this.i++,this.s=0;let{act:t,carrot:e}=this.step;t==="carrot"&&this.sfx.portal(.9),t==="magic"&&this.sfx.magic(),t==="reveal"&&ho(1),t==="lineup"&&this.sfx.whoosh(),t==="boy"&&this.sfx.whoosh(),t==="vanish"&&(this.gone=!0,this.sfx.vanish(),this.burst(ef,Mn-40,["#ffffff","#4fc3ff","#ffa04e","#ffe36b"],50,130)),t==="night"&&(ho(3),this.show(this.shown)),e&&this.step.shades&&this.sfx.bump("blue")}press(t,e){if(e<18&&t>tt-44&&this.i<wa)return this.skip();let{say:i,act:s}=this.step;if(i){let r=i.join("").length;this.s*fr<r?this.s=r/fr:this.next()}else s==="lineup"&&this.s>.8?this.next():s==="night"&&this.s>5&&(this.done=!0)}skip(){this.wear="summer",this.gone=!0,this.i=wa-1,this.next()}key(t){t==="Escape"&&this.i<wa&&this.skip(),(t==="Enter"||t==="Space")&&this.press(0,99)}update(t){this.t+=t;let e=this.s;this.s+=t;let{act:i,say:s,time:r}=this.step,o=a=>e<a&&this.s>=a;if(this.shake=Math.max(0,this.shake-t),s){let a=Math.floor(this.s*fr);a>Math.floor(e*fr)&&a%3===0&&a<s.join("").length&&this.sfx.type()}if(i==="fall"&&o(1.5)&&(this.shake=.35,this.sfx.boom(),this.burst(ki,Mn,["#7fc04a","#c9e86a","#4f8f3c","#ffffff"],44,130)),i==="carrot"&&o(1.05)&&(this.landed=!0,this.sfx.poof(),this.burst(ef,Mn,["#4fc3ff","#ffe36b","#ff8fb4","#ffffff"],34,120)),i==="magic"){let a=this.s*12,c=an(this.s/1.4);this.burst(ki+Math.cos(a)*26,Mn-c*92,["#ffe36b","#ffffff","#ff8fb4","#7af0ff"],2,26),o(1.4)&&(this.wear="summer",this.sfx.poof(),this.burst(ki,Mn-50,["#ffffff","#ffe36b","#ff8fb4","#7af0ff"],60,170)),o(1.9)&&this.sfx.level()}if(i==="reveal"){let a=(c,l,f=26)=>this.burst(c,l,["#ffffff","#ffe36b","#ff8fb4","#7af0ff"],f,130);if(o(cn.palms)&&(this.sfx.poof(),a(24,170),a(356,170)),o(cn.wheel)&&(this.sfx.poof(),a(56,120,40),ho(2)),o(cn.tents)&&(this.sfx.poof(),a(90,146),a(200,146)),o(cn.gate+.42)){this.shake=.5,this.sfx.boom();for(let c=20;c<tt;c+=58)this.burst(c,152,["#e6d8a8","#c9e86a","#ffffff"],9,90);ho(3)}o(cn.people)&&(this.sfx.poof(),a(120,150),a(260,150)),o(cn.balloons)&&this.sfx.gold(),this.s>cn.balloons&&Math.random()<.5&&this.confetti(),this.revealed=this.s}i==="boy"&&(this.boyX=Hi(-50,ki-ba,Su(an(this.s/1.9)))),i==="kiss"&&(o(.35)&&this.sfx.kiss(),this.s>.35&&Math.random()<.12&&this.burst(ki-ba/2+Ps(-10,10),Mn-76,["#ff4f86","#ff8fb4","#ffe3ee"],2,40)),i==="night"&&(this.fw-=t,this.fw<=0&&(this.fw=Ps(.5,1.2),this.sfx.firework(),this.rocket={x:Ps(30,354),y:Ps(18,64),t:.38,c:[["#ff4f86","#ffd3e2"],["#ffe36b","#fff6c8"],["#7af0ff","#ffffff"],["#5fe06a","#eaffd0"],["#c08aff","#ffffff"]][Math.floor(Ps(0,5))]}),this.rocket&&(this.rocket.t-=t)<=0&&(this.burst(this.rocket.x,this.rocket.y,this.rocket.c,46,110),this.rocket=null),Math.random()<.3&&this.confetti()),r&&this.s>=r&&this.next()}confetti(){this.burst(Ps(0,tt),4,["#ff4f86","#ffe36b","#5fe06a","#4fc3ff","#ffffff"],1,30)}put(t,e,i,s=2,r=!1,o=1){t.tex.needsUpdate=!0;let a=t.w*s*o,c=t.h*s,l=t.h===Ye?Pe*s:c-1;t.m.scale.set(r?-a:a,c,1),Ct(t.m,e+(r?a/2:-a/2),i-l)}render(){if(!this.shown||!this.built)return;if(this.shake>0&&this.stage.view(tt/2+Ps(-4,4),bt/2+Ps(-4,4),1.05),this.i===wa)return this.renderNight();this.renderField();let{act:t,her:e,carrot:i,say:s}=this.step,{s:r,t:o}=this,a=s&&r*fr<s.join("").length,c={arms:[1.3,1.85],hop:0,blink:o%3.1<.12,run:!1,turn:1},l=o*9,[f,h,u]=[ki,Mn,2],d=1,m=this.wear!=="summer";if(t==="fall"){let g=an((r-.6)/.9);h=Hi(20,Mn,g*g),u=Hi(.2,2,Math.min(1,g*1.6)),c.arms=g<1?[-1,4.1]:[.6,2.5],c.hop=g<1?9:0,c.turn=g<1?Math.cos(r*13):1,c.blink=!0,this.girl.m.visible=g>0}else if(e==="hot")c.arms=a||!i?[-.75+Math.sin(o*16)*.25,1.9]:[1.2,1.9],i||(d=Math.floor(o*1.3)%2?1:-1);else if(t==="magic")c.turn=r<1.9?Math.cos(r*11):1,c.arms=r<1.9?[.2,2.9]:[-.9,4],c.hop=r>1.9?Math.abs(Math.sin((r-1.9)*9))*14:4+Math.sin(r*6)*3,c.blink=r>1.9;else if(e==="ask")c.arms=[.35,2.8],d=Math.floor(o*1.2)%2?1:-1;else if(t==="reveal"){let g=r>cn.gate;d=r>cn.wheel&&r<cn.tents?1:r>cn.tents&&r<cn.gate?-1:1,c.arms=g?[-.95,4.1]:[1.1,2],c.hop=g?Math.abs(Math.sin(r*7))*12:0}else if(e==="happy")c.hop=Math.abs(Math.sin(r*9))*16,c.arms=[-.9+Math.sin(r*20)*.25,4-Math.sin(r*20)*.25];else if(t==="boy")d=r>.7?-1:1,c.arms=r>.7?[-.6,3.7]:[1.3,1.85],c.hop=r>.8?Math.abs(Math.sin(r*9))*9:0;else if(t==="kiss"||e==="love")d=-1,c.kiss=t==="kiss"&&r>.3&&r<2.8,c.arms=c.kiss?[.15,1.9]:[.9,1.9];else if(t==="vanish")d=r<.8?1:-1;else if(t==="walk"){let g=Su(an((r-.9)/3.4));f=Hi(ki,206,g),h=Hi(Mn,158,g),u=Hi(2,.62,g),c.run=r>.9,c.hold=r>.7,c.arms=[1,1.9+Math.sin(l)*.4]}xi(this.girl.pix,{t:o,outfit:this.wear,arms:c.arms,aim:0,pull:0,run:c.run&&c.hop<5,phase:l,air:c.hop>=5,vy:60,blink:c.blink,kiss:c.kiss,hold:c.hold,sweat:m&&t!=="fall",shades:!m}),this.put(this.girl,f,h-c.hop,u,d<0,Math.abs(c.turn)<.12?.12:c.turn);let x=t==="boy"||t==="kiss"||e==="love"||t==="vanish"||t==="walk";if(this.boy.m.visible=x,x){let g={arms:[1.3,1.85],run:!1,kiss:!1,hold:!1,hop:0},[M,w,A]=[this.boyX,Mn,2];if(t==="boy")g.run=r<1.8,g.arms=g.run?[.9+Math.sin(l)*.8,2.2+Math.sin(l)*.8]:[.3,2];else if(t==="kiss")g.kiss=c.kiss,g.arms=g.kiss?[.5,1.9]:[1.1,1.9];else if(t==="walk"){let E=Su(an(r/.7));M=f+Hi(-ba,l2,E)*(u/2),w=h,A=u,g.run=!0,g.hold=r>.7?"back":!1,g.arms=[1.3,1.8]}fu(this.boy.pix,{t:o,arms:g.arms,run:g.run,phase:l+.6,air:!1,vy:0,kiss:g.kiss,hold:g.hold}),this.put(this.boy,M,w,A)}let p=t==="carrot"&&r>.5||this.landed&&!this.gone;if(this.carrot.m.visible=p,p){let[g,M,w]=[ef,Mn+2,2];if(t==="carrot"&&!this.landed){let _=an((r-.5)/.55);M=Hi(40,Mn+2,_*_),w=Hi(.4,2,_)}let A=t==="reveal"||t==="magic"||t==="carrot"&&this.landed||e==="happy",E=t==="reveal"||e==="happy"?Math.abs(Math.sin(o*5.9))*14:i&&a?Math.abs(Math.sin(o*10))*4:Math.abs(Math.sin(o*3))*2,b=t==="kiss"||this.step.shades;Ui(this.carrot.pix,{t:o,talk:!!(i&&a),cheer:A&&!b,look:"summer",shades:b?"up":void 0}),this.put(this.carrot,g+(t==="kiss"?Math.sin(o*24):0),M-E,w)}}renderField(){let{day:t,t:e}=this,{act:i}=this.step,s=i==="reveal"?this.s:this.revealed>=0?99:-1,r=(m,x=.7)=>bu(an((s-cn[m])/x)),o=(m,x)=>m.visible=x;Ct(t.sky,0,0),Ct(t.field,0,0);let a=r("palms");for(let[m,x]of[[t.palmL,6],[t.palmR,378]])o(m,a>0),m.material.map=m.frames[Math.floor(e*1.4+x)%2],m.scale.set(80,Math.max(1,124*a),1),Ct(m,x-40,210-124*a);let c=r("wheel",1),l=-20+(1-c)*170;o(t.wheel,c>0),o(t.legs,c>0),t.wheel.material.map=t.wheel.frames[Math.floor(e*5)%8],Ct(t.wheel,-22,l),Ct(t.legs,-22,l);let f=r("tents");o(t.tents,f>0),t.tents.scale.y=Math.max(1,50*f),Ct(t.tents,0,145-50*f);let h=an((s-cn.gate)/.42);o(t.gate,h>0),Ct(t.gate,0,Hi(-130,36,h*h));let u=r("people",.5);o(t.people,u>0),t.people.material.map=t.people.frames[Math.floor(e*3)%2],t.people.scale.y=Math.max(1,34*u),Ct(t.people,0,156-34*u),this.balloons.forEach((m,x)=>{let p=s===99?this.t*1.1+x*3.7:Math.max(0,s-cn.balloons-x*.12),g=s===99?200-p*14%240:190-p*34;o(m,s>cn.balloons),Ct(m,26+x*47+Math.sin(p*1.6+x)*7,g)});let d=i==="lineup"?bu(an(this.s/.6)):0;this.poster.visible=d>0,Ct(this.poster,62,bt-(bt-20)*d)}renderNight(){let{nite:t,t:e}=this;Ct(t.sky,0,0),Ct(t.wheel,282,-22),Ct(t.legs,282,-22),t.beams.material.map=t.beams.frames[Math.floor(e*3.73)%4],Ct(t.beams,0,-40),t.wheel.material.map=t.wheel.frames[Math.floor(e*5)%8],t.stage.material.map=t.stage.frames[Math.floor(e*3.73)%4],Ct(t.stage,0,20),t.crowd.material.map=t.crowd.frames[Math.floor(e*3.73)%2],Ct(t.crowd,0,156),Ui(this.carrot.pix,{t:e,cheer:!0,look:"summer"}),this.carrot.tex.needsUpdate=!0,this.carrot.m.visible=!1;let i=e*26%(tt+160)-80;t.surfer.rotation.z=Math.PI/2+Math.sin(e*4)*.12,Ct(t.surfer,i,142+Math.sin(e*3.7)*4);let s=Math.abs(Math.sin(e*5.86)),r=Math.sin(e*5.86),o=Math.floor(e/4)%2;fu(this.boy.pix,{t:e,arms:o?[.4,2]:[-.9+r*.3,3.9],run:!1,phase:0,air:s>.6,vy:60,kiss:!1,hold:!1}),xi(this.girl.pix,{t:e,outfit:"summer",arms:o?[.4,2]:[-.9-r*.3,4],aim:0,pull:0,run:!1,phase:0,air:s>.6,vy:60,blink:!0,shades:!0});let a=o?ba+4:66;this.boy.m.visible=this.girl.m.visible=!0,this.put(this.boy,192-a/2,214-s*12),this.put(this.girl,192+a/2,214-Math.abs(Math.sin(e*5.86+.6))*12,2,!0)}button(t,e,i,s=0){let r=e.length*6+17,o=Math.round((tt-r)/2);i-=Math.round(Math.abs(Math.sin(this.t*4))*2),t.rect(o-1,i,r+2,17,"#0e0b1c"),t.rect(o,i-1,r,19,"#0e0b1c"),t.rect(o,i,r,17,"#ffffff"),t.rect(o+1,i+1,r-2,15,"#ffd23f"),t.rect(o+1,i+1,Math.round((r-2)*an(s)),15,"#ff9d3c"),t.rect(o+1,i+14,r-2,2,"#d9822b"),rt(t,e,o+6,i+5,"#1b1030",{shadow:null});for(let a=0;a<4;a++)t.rect(o+r-8+a,i+5+a,1,7-a*2,"#1b1030")}hud(t,e){let{act:i,say:s,carrot:r}=this.step,{s:o,t:a}=this;if(i==="fall"&&(pa(t,ki,34,44,20,a,an(o/.35)*(1-an((o-1.3)/.35))),mn(t,1-o/.5,"#ffffff")),i==="carrot"&&pa(t,ef,40,34,16,a,an(o/.3)*(1-an((o-.9)/.3))),i==="fall"&&o>1.5||i==="carrot")for(let l=0;l<4;l++){let f=a*6+l*Math.PI/2,[h,u]=[Math.round(ki+Math.cos(f)*26),Math.round(Mn-96+Math.sin(f)*6)];t.rect(h-2,u,5,1,"#ffe36b"),t.rect(h,u-2,1,5,"#ffe36b")}if(i==="kiss"&&o>.35)for(let l=0;l<7;l++){let f=(o-.35)*.55-l*.16;if(f<0||f>1)continue;let h=Math.round(ki-ba/2-7+Math.sin(f*7+l*2)*(10+l*3)),u=Math.round(Mn-96-f*70);for(let d=0;d<this.heart.h;d++)for(let m=0;m<this.heart.w;m++){let x=this.heart.d[d*this.heart.w+m];x&&u+d>=0&&(t.d[(u+d)*tt+h+m]=x)}}s&&_i(t,{x:58,y:4,w:268,lines:s,shown:Math.floor(o*fr),t:a,carrot:r,look:"summer",more:!0});let c=e?"TAP":"CLICK";if(i==="lineup"&&o>1.2&&this.button(t,`${c}: LET'S GO IN!`,197,(o-1.2)/(gm-1.2)),s&&o>s.join("").length/fr+2.5&&this.button(t,`${c} TO CONTINUE`,50),i==="walk"&&mn(t,(o-3.8)/.7),i==="night"){mn(t,1-o/.9);let l=(f,h,u,d,m)=>{let x=an((o-f)/.35);x>0&&rt(t,h,tt/2,Math.round(u-(1-bu(x))*40),d,{align:"center",scale:m})};if(!this.done){let f=an((o-1.3)/.6);for(let h=0;h<82;h++)for(let u=0;u<tt;u++)ct(u,h,f*Math.min(.72,(82-h)/20))&&t.px(u,h,"#1a1240");l(1.6,"MERRY CHRISTMAS, ANA!",14,["#fff4f8","#ffd3e2","#ffa9c6","#ff7fa9","#ff5a90","#ec3b7c","#c4256a"],3),l(2.8,"WE'RE GOING TO MAD COOL!",44,["#fffbe0","#fff0b0","#ffe48a","#ffdc6e","#ffc84a","#f0a83a","#d98a2e"],2),l(3.8,"SATURDAY, JULY 10TH",66,"#ffffff",1),o>8&&this.button(t,`${e?"TAP":"CLICK"} FOR ONE LAST THING`,84)}}else rt(t,e?"SKIP":"ESC SKIP",tt-6,6,"#ffffff",{align:"right"})}}});function h2(n,t){let e=["#3a3a78","#5b4b8c","#8a5f9c","#c27a9c","#f09a8c","#ffc08a","#ffe0a8"];for(let s=0;s<n.h;s++){let r=Math.min(.9999,s/t)*(e.length-1),o=Math.floor(r);for(let a=0;a<n.w;a++)n.px(a,s,ct(a,s,r-o)?e[o+1]:e[o])}let i=Re(14);for(let s=0;s<16;s++){let[r,o,a]=[i()*n.w,t*(.25+i()*.65),40+i()*110];for(let c=0;c<a;c++){let l=Math.sin(c/a*Math.PI)*2.4;for(let f=-l;f<=l;f++)ct(Math.round(r+c),Math.round(o+f),.55)&&n.px(r+c,o+f,f>0?"#ffb69a":"#7f5f98")}}}function u2(n,t,e){let i="#2b2a3c",s="#6d6a80";for(let r of[-1,1])for(let o=0;o<17;o++){let a=e+9-Math.sin(o/17*2.4)*9;n.rect(t+r*(3+o),a,1,Math.max(2,9-o*.42),o%3===0?s:i)}n.rect(t-2,e+6,5,9,i),n.rect(t-1,e+1,3,4,i),n.rect(t-3,e+15,7,9,i),n.rect(t-4,e+21,9,5,i),n.line(t+2,e+7,t+7,e-3,i,2),n.rect(t,e+7,1,15,s)}function Mm(){let n=new ot(tt,bt);return h2(n,165),n}function vm(){let n=new ot(Ea,bt),t=Re(71);for(let e=0;e<Ea;){let i=Math.min(Ea-e,18+Math.floor(t()*26)),s=44+t()*46,r=Math.round(172-s),o=["#8a5f8e","#7a568a","#96688f"][Math.floor(t()*3)];if(n.rect(e,r,i,bt-r,o),n.rect(e,r,i,1,"#d890a0"),i>28&&t()<.6){let a=e+(i>>1);for(let c=0;c<12;c++){let l=Math.round(9*Math.sqrt(1-((12-c)/12)**2));n.rect(a-l,r-12+c,l*2+1,1,"#6a4c80")}n.rect(a,r-20,1,9,"#6a4c80")}for(let a=r+5;a<170;a+=7)for(let c=3;c<i-3;c+=5)t()<.4&&n.rect(e+c,a,2,3,t()<.5?"#ffc88a":"#5f4678");e+=i}return n}function hs(n,t,e,i,s,r,{shop:o,awning:a="#c23b4a",roof:c="balustrade",iron:l=!0}){let[f,h,u,d]=d2[s],m=ln-i;for(let M=m;M<ln;M++)for(let w=0;w<e;w++)n.px(t+w,M,w<2?f:w>e-4?u:ct(t+w,M,.65-w/e*.4)?f:h);let x=Math.floor((e-8)/13),p=(e-x*13+5)/2;for(let M=m+7,w=0;M<ln-yi-16;M+=21,w++){n.rect(t,M-5,e,1,d),n.rect(t,M-4,e,1,u);for(let A=0;A<x;A++){let E=Math.round(t+p+A*13),b=r()<.42;if(n.rect(E-1,M-1,10,15,d),n.rect(E,M,8,14,b?wu:f2),n.rect(E+4,M,1,14,b?"#c98f5a":"#5f628f"),n.rect(E,M+5,8,1,b?"#c98f5a":"#5f628f"),l)for(let _=-2;_<10;_++)n.rect(E+_,M+9,1,_%2?5:1,"#2a2440")}}let g=ln-yi;n.rect(t,g,e,yi,"#3c2c48"),n.rect(t,g-2,e,2,d);for(let M=4;M<e-14;M+=20)n.rect(t+M,g+12,16,yi-13,"#ffcf80"),n.rect(t+M,g+12,16,3,"#fff0c0"),n.rect(t+M+3,g+19,3,7,["#c94f72","#5f9e6e","#6a6fc0"][M%3]),n.rect(t+M+10,g+17,3,9,["#e8943a","#c23b4a","#4f86a8"][M%3]);if(a)for(let M=2;M<e-2;M++)n.rect(t+M,g+10,1,4+(M%6<3?1:0),Math.floor(M/5)%2?"#f4e6d8":a);if(o&&rt(n,o,t+(e>>1),g+2,"#fff0c0",{align:"center",shadow:null}),n.rect(t-1,m-3,e+2,4,d),c==="balustrade")for(let M=0;M<e;M+=4)n.rect(t+M,m-8,2,5,d);if(c==="balustrade"&&n.rect(t,m-9,e,1,d),c==="slate")for(let M=0;M<14;M++)n.rect(t+M*.5,m-4-M,e-M,1,M%4?"#4a4568":"#5f5a80");if(c==="dome"){let M=t+(e>>1);n.rect(M-14,m-14,29,12,f);for(let w=-10;w<=10;w+=5)n.rect(M+w,m-12,2,9,u);for(let w=0;w<19;w++){let A=Math.round(14*Math.sqrt(1-((19-w)/19)**2));n.rect(M-A,m-33+w,A*2+1,1,"#3f6a78"),n.rect(M-A+2,m-33+w,Math.max(0,A-3),1,"#5c929a")}n.rect(M,m-43,1,11,"#d9b257")}return m}function p2(n,t,e,i,s){n.rect(t-2,e-2,9,i.length*9+3,"#1c1a30"),[...i].forEach((r,o)=>rt(n,r,t,e+o*9,s,{shadow:null}))}function ym(){let n=new ot(Ta,bt),t=Re(20),e=0;{let i=hs(n,e,116,96,"cream",t,{shop:"METROPOLIS",awning:null,roof:"slate"}),s=e+58;for(let r=i-16;r<ln-yi;r++)for(let o=-20;o<=20;o++)(Math.abs(o)>6||r<i)&&n.px(s+o,r,ct(s+o,r,.8-Math.abs(o+5)/22)?"#f3dcc0":"#c9a896");for(let r of[-17,-9,8,16])n.rect(s+r,i-12,3,74,"#fff0d6");for(let r=0;r<26;r++){let o=Math.round(20*Math.sqrt(1-((26-r)/26)**2));n.rect(s-o,i-42+r,o*2+1,1,r%6===5?"#d9b257":"#2c2a42")}n.rect(s-4,i-46,9,5,"#d9b257"),u2(n,s,i-72),e+=116}hs(n,e,96,104,"rose",t,{shop:"TURRONES",awning:"#c23b4a",roof:"balustrade"}),e+=96,hs(n,e,104,112,"cream",t,{shop:"TEATRO",awning:null,roof:"dome"}),e+=104;{let s=ln-122;for(let a=s;a<ln-yi;a++)for(let c=0;c<132;c++){let l=(a-s)%12,f=c/132,h=l<5?Math.floor(c/7)%3===1?wu:"#34365c":ct(e+c,a,.75-Math.abs(f-.3)*1.3)?"#cdbcc0":"#94849c";c>14-Math.sqrt(Math.max(0,196-Math.min(196,(a-s)**2)))&&n.px(e+c,a,h)}let r=e+26;n.rect(r,s-34,54,36,"#8f7f98"),n.rect(r,s-34,54,2,"#d8c8cc");let o=["#ff4f6e","#ff9a3c","#ffe23f","#4fdc7a","#3fb4ff","#8a5cf0"];for(let a=0;a<58;a++)n.rect(r-2+a,s-28,1,22,o[Math.floor(a/4)%6]);rt(n,"SCHWEPPES",r+27,s-21,"#ffffff",{align:"center",shadow:"#1c1a30"}),rt(n,"CAPITOL",r+27,s-44,"#ff6a7a",{align:"center",shadow:"#3a1a30"}),n.rect(e,ln-yi-3,132,3,"#d8c8cc"),n.rect(e,ln-yi,132,yi,"#2c2440");for(let a=4;a<124;a+=4)n.rect(e+a,ln-yi+1,2,2,a%8?"#ffe36b":"#ff8a5a");rt(n,"CINE CAPITOL",e+66,ln-yi+6,"#8af0ff",{align:"center",shadow:"#1a3a5a"});for(let a=8;a<112;a+=26)n.rect(e+a,ln-14,18,13,"#ffcf80"),n.rect(e+a+3,ln-12,5,8,["#c94f72","#4f86a8","#5f9e6e"][a%3]),n.rect(e+a+11,ln-12,4,8,["#6a6fc0","#e8943a","#8a5cf0"][a%3]);e+=132}hs(n,e,92,100,"grey",t,{shop:"CHURROS",awning:"#e8943a",roof:"slate"}),e+=92;{let i=hs(n,e,112,118,"brick",t,{shop:"TELEFONICA",awning:null,roof:"balustrade",iron:!1}),s=e+56;n.rect(s-24,i-26,48,24,"#a85a56"),n.rect(s-24,i-27,48,2,"#f0d8c4"),n.rect(s-14,i-40,28,14,"#a85a56"),n.rect(s-14,i-41,28,2,"#f0d8c4"),n.disc(s,i-33,5,"#ff5a4a"),n.disc(s,i-33,3.4,"#fff0d6"),n.rect(s,i-36,1,4,"#3a2030");for(let r=-20;r<22;r+=9)n.rect(s+r,i-20,4,12,wu);e+=112}{let i=hs(n,e,100,108,"cream",t,{shop:"HOTEL",awning:"#3f5a9e",roof:"dome"});p2(n,e+90,i+6,"ATLANTICO","#6ad8ff"),e+=100}hs(n,e,84,92,"rose",t,{shop:"LIBROS",awning:"#5f9e6e",roof:"balustrade"}),e+=84,hs(n,e,100,114,"teal",t,{shop:"MODA",awning:null,roof:"dome"}),e+=100,hs(n,e,Ta-e,98,"grey",t,{shop:"ZAPATOS",awning:"#8a5cf0",roof:"slate"});for(let i=0;i<n.d.length;i++){let s=n.d[i];if(!s)continue;let r=Math.floor(i/n.w),o=.5+Math.max(0,(r-110)/66)*.16,a=(c,l)=>Math.round((s>>c&255)*(1-o)+l*o)<<c;n.d[i]=(4278190080|a(0,70)|a(8,54)|a(16,114))>>>0}for(let i=ln;i<bt;i++)for(let s=0;s<Ta;s++)n.px(s,i,i===ln?"#8f8298":ct(s,i,.3)?"#4a4460":"#3f3a56");return n}function Sm(){let n=new ot(sf,bt-Ls);for(let t=0;t<n.h;t++)for(let e=0;e<sf;e++){let i=Math.floor((t-3)/8),s=(t-3)%8===0||(e+i*15+480)%30===0,r=s?"#8b7d90":ct(e,t,.55-t/60)?"#c4b4b6":"#ab9ba6";(Math.floor((e+i*15)/30)*7+i*3)%5===0&&!s&&(r=ct(e,t,.5)?"#b3a3ae":"#9f8fa0"),t===0&&(r="#ece0d8"),(t===1||t===2)&&(r="#b8a9ae"),n.px(e,t,r)}return n}function Eu(n){let t=new ot(rf,bt);for(let i of[60,300]){t.rect(i,62,3,Ls-60,"#2a2540"),t.rect(i,62,1,Ls-60,"#5f5880"),t.rect(i-2,Ls-8,7,8,"#2a2540"),t.line(i+1,64,i-11,60,"#2a2540",2),t.line(i+1,64,i+13,60,"#2a2540",2);for(let s of[-13,12])t.rect(i+s-2,61,7,8,"#2a2540"),t.rect(i+s-1,62,5,6,"#fff0c0")}let e=["#ff5a6a","#ffe36b","#5fe0a0","#6ac8ff","#ff9ae0"];for(let i=0;i<4;i++)for(let s=0;s<=120;s++){let r=(i*120+s)%rf,o=Math.round(50+(1-((s-60)/60)**2)*14);if(t.px(r,o,"#2a2540"),s%8===4){let a=(Math.floor(s/8)+n)%2===0,c=e[(Math.floor(s/8)+i)%5];t.rect(r-1,o+1,2,3,a?c:"#6a5a80"),a&&t.px(r-1,o+1,"#ffffff")}}for(let i of[180,420]){let s=n===0;for(let r=0;r<8;r++){let o=r%2?5:9;t.line(i,76,i+Math.cos(r*Math.PI/4)*o,76+Math.sin(r*Math.PI/4)*o,s?"#ffe36b":"#d9a84a")}t.disc(i,76,2,"#ffffff"),t.rect(i,64,1,4,"#2a2540")}return t}function uo(n,t){for(let e=0;e<n.d.length;e++){let i=n.d[e];if(!i)continue;let s=(r,o)=>Math.round((i>>r&255)*(1-t)+o*t)<<r;n.d[e]=(4278190080|s(0,70)|s(8,54)|s(16,114))>>>0}return n}function Tu(){let n=new ot(50,20);n.rect(2,8,45,8,"#f4f2f4"),n.rect(11,2,24,7,"#f4f2f4"),n.rect(13,3,9,5,"#5f6f9e"),n.rect(24,3,9,5,"#5f6f9e"),n.rect(20,0,6,2,"#6ff07d");for(let t=0;t<7;t++)n.rect(23+t*.8,9+t,4,1,"#d8322f");n.rect(2,10,2,3,"#ff5a4a"),n.rect(45,10,2,3,"#fff3b8");for(let t of[11,37])n.disc(t,16,3.2,"#1c1a28"),n.disc(t,16,1.2,"#a8a4b8");return n.outline(Ot)}var f2,wu,Ea,Ta,ln,yi,d2,sf,Ls,rf,Au=ge(()=>{Ve();Dn();Ln();Jn();f2="#2e2f55",wu="#ffd98a";Ea=512;Ta=1024,ln=176,yi=28,d2={cream:["#d9bba6","#bb978f","#8f7082","#f3dcc0"],rose:["#c99a90","#a87a84","#7c5b76","#ecc4ae"],grey:["#a79aa8","#85798f","#61587a","#cfc2c8"],brick:["#b0645a","#8f4c54","#663a4e","#f0d8c4"],teal:["#7fa8ac","#5f868f","#47627a","#b8d8d0"]};sf=480,Ls=184;rf=480});function ye(n,t,e,i,s){let r=bm(s)*(i.length-1),o=Math.floor(r);n.px(t,e,ct(t,e,r-o)?i[o+1]:i[o])}function wm(){let n=new ot(tt,Ns),t=["#0f1036","#1c1c56","#34307e","#5f4598","#9c5a9e","#dc7a8c","#ff9f74","#ffd083"];for(let o=0;o<n.h;o++)for(let a=0;a<n.w;a++)ye(n,a,o,t,o/330);let e=Re(5);for(let o=0;o<120;o++){let[a,c]=[Math.floor(e()*n.w),Math.floor(e()*e()*200)];if(n.px(a,c,e()<.3?"#ffffff":"#9a98e0"),e()<.07)for(let[l,f]of[[1,0],[-1,0],[0,1],[0,-1]])n.px(a+l,c+f,"#8f8cd8")}let[i,s]=[ue,46];for(let o=-70;o<=70;o++)for(let a=-70;a<=70;a++){let c=Math.hypot(a,o);if(c<36){let l=Math.sin(a*.21+1)*Math.cos(o*.17)+Math.sin(a*.09-o*.12);n.px(i+a,s+o,ct(i+a,s+o,l*.4)?"#e8d6b8":c>34?"#ffeccc":"#fff8e2")}else ct(i+a,s+o,(1-(c-36)/34)*.5)&&n.px(i+a,s+o,"#6f62b4")}let r=(o,a,c,l)=>{let f=Array.from({length:l},()=>[o+(e()-.5)*c*4.4,a-e()*c*.7,c*(.35+e()*.5)]);for(let[u,d,m,x]of[[0,0,1,"#4a3a80"],[-1,-2,.86,"#75559a"],[-2,-4,.62,"#a873ae"]])for(let[p,g,M]of f)n.disc(p+u,g+d,M*m,x);let h=new Set(["#4a3a80","#75559a","#a873ae","#ffa98a","#ff8f94"].map(ns));for(let[u,d,m]of f)for(let x=.5;x<2.7;x+=.03){let p=Math.round(u+Math.cos(x)*m*.97),g=Math.round(d+Math.sin(x)*m*.97);h.has(n.get(p,g+3))||(n.px(p,g,"#ffa98a"),ct(p,g,.6)&&n.px(p,g-1,"#ff8f94"),ct(p,g,.3)&&n.px(p,g-2,"#ff8f94"))}};return r(48,128,24,13),r(346,104,22,12),r(96,210,17,11),r(330,226,15,10),n}function Em(){let n=new ot(tt,Ns),t=Re(12),e=(r,o,a,c,l)=>{for(let f=a;f<ni;f++)for(let h=0;h<o;h++)n.px(r+h,f,ct(r+h,f,(f-a)/260)?l:c);n.rect(r,a,o,2,"#b8708e");for(let f=a+6;f<ni-6;f+=9)for(let h=3;h<o-3;h+=6)n.rect(r+h,f,3,5,t()<.5?"#ffc870":"#2a2352")};e(292,22,250,"#4a3670","#7a4c7e"),e(308,18,268,"#5a3f7a","#8f5a80");let i=349,s=29;for(let r=214;r<ni;r++)for(let o=-s;o<=s;o++){let a=Math.asin(o/(s+.01)),c=We((r-214)/24),l=Math.abs(We(a/Math.PI*5.2+.5)-.5);c>.93?ye(n,i+o,r,tn,.95-Math.abs(a)*.25):l<.2&&c>.2&&c<.82?n.px(i+o,r,(Math.floor(r/24)*3+Math.round(a/Math.PI*5.2))%3?"#ffd27a":"#28225a"):ye(n,i+o,r,tn,.22+.42*Math.cos(a+.6)+c*.22)}for(let[r,o,a]of[[212,24,22],[184,19,20]]){for(let c=-o-2;c<=o+2;c++)for(let l=0;l<4;l++)ye(n,i+c,r-l,tn,.85-Math.abs(c)/70);n.rect(i-o+2,r-a+2,o*2-3,a-5,"#ffb35c");for(let c=-o;c<=o;c+=6)for(let l=4;l<a;l++)for(let f=0;f<3;f++)ye(n,i+c+f-1,r-l,tn,.95-f*.3-l/60);for(let c=-o-2;c<=o+2;c++)for(let l=0;l<4;l++)ye(n,i+c,r-a-l,tn,.7-Math.abs(c)/60)}for(let r=0;r<17;r++){let o=Math.round(17*Math.sqrt(1-(1-r/17)**2));for(let a=-o;a<=o;a++)ye(n,i+a,143+r,Cu,.75-a/17*.5)}return n.rect(i,130,1,14,"#e0a63c"),n}function g2(n,t,e,i,s,r){let o=We(i),a=Math.abs(o-.5),c=Math.floor(i);if(s<.055)return ye(n,t,e,tn,s<.02?1:We(i*5)<.5?r+.25:r-.2);let l=s<.31?[.055,.31,0]:s<.62?[.31,.62,1]:[.62,1,2],f=(s-l[0])/(l[1]-l[0]),h=.12+f*f*.38;if(f>.94&&l[2]<2)return ye(n,t,e,tn,r+.45);if(f>.9&&l[2]<2)return ye(n,t,e,tn,r-.28);if(l[2]<2){let[d,m]=l[2]?[.17,.84]:[.22,.8];if(f>d-.1&&f<d-.04&&a<.31)return ye(n,t,e,tn,r+.4);if(f>d&&f<m&&a<.17){let x=(c*7+l[2]*3)%5<3;return l[2]&&f>.62?n.px(t,e,We(i*14)<.45||f>.8||f<.65?"#1a1630":x?"#ffcf74":"#2a2658"):a<.018||Math.abs(f-.42)<.02?n.px(t,e,x?"#b8703c":"#5a5494"):n.px(t,e,x?f>.5?"#ffe9a4":"#ffcf74":f<.35?"#5a5494":"#2a2658")}return f>d-.03&&f<m+.03&&a<.235?ye(n,t,e,tn,o<.5?r+.34:r-.05):a>.41?ye(n,t,e,tn,r+h+(o>.5?.18:-.12)):ye(n,t,e,tn,r-.1+h*.9)}let u=f<.38?Math.sqrt(Math.max(0,1-((.38-f)/.24)**2))*.3:.3;if(f>.14&&a<u)return a>u-.045?n.px(t,e,"#3a2244"):a<.015||Math.abs(f-.42)<.018?n.px(t,e,"#8a4a34"):n.px(t,e,f>.72?"#fff0b0":f>.42?"#ffd578":"#ffb65a");ye(n,t,e,tn,We(f*8)<.14?r-.12:r+.08+(1-f)*.1)}function x2(n,t,e){for(let i of[-1,1])for(let s=0;s<31;s++){let r=Math.sin(s/31*2.2)*17,o=e+19-r,a=13-s*.3+(s%4===0?3:s%4);for(let c=0;c<a;c++)ye(n,t+i*(4+s),Math.round(o+c),mo,(s%4===0?.15:.45)+(i<0?.22:0)-c*.02)}for(let i=0;i<31;i++){let s=i<6?3:i<14?4:4+(i-14)*.32;for(let r=-s;r<=s;r++)ye(n,Math.round(t+r),e+10+i,mo,.55-r/s*.4+(Math.round(r+i*.3)%3===0?-.2:0))}n.disc(t,e+6,3.4,mo[1]),n.px(t-1,e+5,mo[3]),n.line(t+3,e+13,t+10,e-2,mo[1],3),n.line(t+2,e+13,t+9,e-1,mo[2],1),n.disc(t+11,e-4,2.4,"#e0a63c"),n.px(t+10,e-5,"#fffbd0")}function Tm(){let n=new ot(tt,Ns),t=346,e=(c,l,f,h)=>{let u=t-158*l,d=t+(ni-t)*l,m=f*(1/l-1),x=26*l;for(let p=Math.round(u-x);p<u;p++){let g=(u-p)/x,M=Math.abs(We(m)-.5);g>.94?n.px(c,p,"#e0a63c"):M<.17&&g>.12&&g<.72?n.px(c,p,M<.1&&g<.58?"#ffd578":"#f3bd72"):ye(n,c,p,Cu,.5-g*.3+(We(g*6)<.2?-.15:0))}for(let p=Math.round(u);p<d;p++)g2(n,c,p,m,(p-u)/(d-u),h)};for(let c=0;c<ue-54;c++)e(c,.62+.38*(c/(ue-54)),13,.4+c/150*.12);for(let c=ue+54;c<302;c++)e(c,1-.3*((c-ue-54)/42),5.5,.12);let i=(c,l,f)=>{for(let h of[-83,-72,-31,-20,20,31,72,83]){let u=(l-h)/4.6;if(Math.abs(u)<1)return f<.09?.72-u*.35+(c%2?.2:-.1):f>.95?.95:.5-u*.5+f*.4+(Math.abs(We(u*1.5)-.5)<.12?-.12:0);if(u>=1&&u<1.8)return-.25}return null},s=(c,l,f,h)=>{for(let u=c;u<l;u++)for(let d=-f;d<=f;d++){let m=Math.asin(d/(f+.01))*180/Math.PI,x=.16+.5*Math.max(0,Math.cos((m+34)*Math.PI/190)),p=h(m,(u-c)/(l-c),x,ue+d,u);typeof p=="string"?n.px(ue+d,u,p):m>80?n.px(ue+d,u,ct(ue+d,u,.6)?"#7a74d0":"#54366a"):ye(n,ue+d,u,tn,p)}},r=(c,l)=>{s(c,c+3,l+6,(f,h,u)=>u+.42),s(c+3,c+6,l+4,(f,h,u)=>We(f/5)<.5?u+.3:u-.3),s(c+6,c+8,l+3,(f,h,u)=>u+.15),s(c+8,c+11,l+1,(f,h,u)=>u-.32)},o=(c,l,f,h,u)=>{let d=u&&l<.3?f*Math.sqrt(Math.max(0,1-((.3-l)/.3)**2)):f;return Math.abs(c)>d?null:Math.abs(c)<f*.09||Math.abs(l-.34)<.025||Math.abs(l-.66)<.02?h?"#a8643a":"#5a5494":h?l>.6?"#fff3bc":l>.3?"#ffe08c":"#ffc464":l<.4?"#6a64a8":"#2a2658"};s(286,ni,59,(c,l,f)=>{for(let h of[-56,0,56]){let u=c-h;if(l>.1){let d=o(u,(l-.1)/.9,17,!0,!0);if(d)return d;if(o(u,(l-.05)/.95,21.5,!0,!0))return f+.34}if(Math.abs(u)<4&&l<.13)return f+.45}return We(l*9)<.13||(We(l*4.5)<.5?We(c/14):We(c/14+.5))<.05?f-.16:f+.1+(1-l)*.12}),s(188,280,57,(c,l,f,h,u)=>{let d=i(u,c,l);if(d!==null)return d<0?f+d:f*.55+d*.62;for(let m of[-51,0,51]){let x=c-m;if(l>.05&&l<.42){let p=o(x,(l-.05)/.37,11,m!==51,!0);if(p)return p;if(Math.abs(x)<14.5)return x<0?f+.35:f}if(l>.55&&l<.95){if(l>.8&&Math.abs(x)<15)return l<.825||l>.93||We(c/3)<.45?"#141026":"#ffd578";let p=o(x,(l-.55)/.4,11,m!==0,!1);if(p)return p;if(Math.abs(x)<14.5)return x<0?f+.35:f}if(l>.45&&l<.53&&Math.abs(x)<13)return We(c/5+l*9)<.5?f+.4:f-.1}return f+.02+(l>.5?l-.5:l)*.5}),r(277,58),s(172,184,56,(c,l,f)=>l<.22||l>.85?f+.4:We(c/6.4)<.5?f+.25:"#33244a"),r(182,58),s(126,173,45,(c,l,f,h,u)=>{if(l>.42){let d=(l-.42)/.58,m=i(u,c*.98,d);if(m!==null)return m<0?f+m:f*.5+m*.65;for(let x of[-51,0,51]){let p=o(c-x,d,12,!0,!0);if(p)return p;if(Math.abs(c-x)<15)return f+.3}return f+d*.35}return f+.2});for(let[c,l]of[[-39,1],[39,-1]]){let[f,h]=[ue+c,150],u=l>0?.85:.4;for(let d=0;d<22;d++)for(let m=-5;m<=5;m++)Math.abs(m)<2.4+d*.17&&ye(n,f+m,h+d,tn,u-(m*l<0?0:.25)+(d%5===0?-.15:0));n.disc(f,h-3,3,tn[l>0?5:3]),n.line(f,h+4,f+l*7,h-2,tn[l>0?5:3],2)}r(118,46);let a=to("METROPOLIS");n.rect(ue-(a>>1)-7,128,a+14,15,"#0b0918");for(let c of[127,143])n.rect(ue-(a>>1)-7,c,a+14,1,"#ffdc6e");rt(n,"METROPOLIS",ue-(a>>1),132,["#fffbe0","#fffbe0","#fff0b0","#ffe48a","#ffdc6e","#ffc84a","#f0a83a"],{shadow:null});for(let c=62;c<119;c++){let l=(119-c)/58,f=45*Math.sqrt(Math.max(0,1-l**2.3));for(let h=-Math.round(f);h<=f;h++){let u=h/Math.max(1,f),d=Math.asin(bm(u,-.999,.999))/Math.PI,m=Math.abs(We(d*8+.5)-.5),x=101+Math.abs(Math.sin(d*8*Math.PI))*7,p=.72-u*.62;if(m<.055||Math.abs(c-x)<1.7||c>116)ye(n,ue+h,c,Ru,p+.12);else{let g=Math.max(0,1-Math.abs(u+.42)*5)*.45;ye(n,ue+h,c,Cu,.3-u*.28+g+(We(c/4)<.25?-.1:0)+(u>.93?.6:0))}}}for(let[c,l]of[[-28,5.5],[0,7],[28,5.5]]){for(let f=-9;f<=9;f++)for(let h=-9;h<=9;h++){let u=Math.hypot(h*(c?1.2:1),f);u<l-2?n.px(ue+c+h,92+f,f<0?"#ffd578":"#fff3bc"):u<l+1&&ye(n,ue+c+h,92+f,Ru,.7-(h+f)/16)}n.rect(ue+c-2,92-Math.round(l)-3,4,3,"#ffdc6e")}for(let[c,l,f]of[[60,5,14],[55,5,10],[48,7,8],[45,3,11]])for(let h=0;h<l;h++)for(let u=-f;u<=f;u++)ye(n,ue+u,c+h,Ru,.8-u/f*.55+(u%4===0?-.2:0));return x2(n,ue,6),n}function Am(n,t){let e=new ot(tt,Ns-ni);for(let i=0;i<e.h;i++)for(let s=0;s<tt;s++){let r=ni+i,o=r>=po,a=ni-2-Math.round(i*2.6),c=s+Math.round(Math.sin(i*1.7+s*.05)*1.5),l=n.get(c,a)||t.get(c,a),f=l?((l&255)+(l>>8&255))/510:.2,h=o&&((r-po)%7===0||(s+Math.floor((r-po)/7)*17)%34===0),u=o?h?"#4c3f68":ct(s,i,.35)?"#857298":"#75648c":ct(s,i,.4)?"#262244":"#1d1a38";ct(s,i,(f-.42)*(o?.9:1.5)*(1-i/46))&&(u=o?"#d99a7a":"#e08a54"),(r===po||r===po+1)&&(u=r===po?"#cbb6cc":"#5a4a74"),!o&&i>4&&i<11&&s>118&&s<262&&(s+i)%18<10&&(u=ct(s,i,.75)?"#d8cfe0":"#8a80a4"),e.px(s,i,u)}return e}function Iu(n){let t=new ot(tt,Ns),e=(i,s,r)=>{let o=r%2===n,a=["#ffe36b","#ff6a7a","#7af0b0","#7ad0ff"][r%4];if(t.px(i,s,o?"#ffffff":a),o)for(let[c,l]of[[1,0],[-1,0],[0,1],[0,-1]])t.px(i+c,s+l,a)};for(let[i,s]of[[277,63],[182,63],[118,51]])for(let r=-80,o=0;r<=80;r+=9,o++)e(Math.round(ue+Math.sin(r*Math.PI/180)*s),i+1,o);for(let i=4,s=0;i<ue-58;i+=7,s++){let r=.62+.38*(i/(ue-54));e(i,Math.round(346-158*r)-1,s),e(i,Math.round(346-158*r+180*r*.62),s+1)}for(let[i,s]of[[262,250],[292,284]])for(let r=0,o=0;r<=84;r++){let a=300+r,c=Math.round(i+(s-i)*r/84+Math.sin(r/84*Math.PI)*13);t.px(a,c,"#1a1630"),r%7===3&&e(a,c+2,o++)}if(n)for(let[i,s]of[[ue-26,84],[ue+9,50],[ue-12,62]])for(let r=-3;r<=3;r++)t.px(i+r,s,"#ffffff"),t.px(i,s+r,"#ffffff");return t}function Rm(){let n=new ot(54,74),t=Re(31);for(let e=0;e<62;e++){let i=5+Math.sin(Math.min(1,e/62)*2.3)*20;for(let s=-i;s<=i;s++){let r=.6-s/i*.45+(t()-.5)*.5;ye(n,27+s,2+e,["#0f1a26","#1c3a34","#2f5f42","#5a8f4c","#9cc25e"],r)}}for(let e=0;e<190;e++){let i=t()*60,s=4+Math.sin(Math.min(1,i/62)*2.3)*19,r=27+(t()*2-1)*s,o=["#ffffff","#b89cff","#ff9ac6","#ffe9a8","#8f6cf0"][Math.floor(t()*5)];n.rect(r,2+i,2,2,o)}return n.rect(9,63,36,9,"#2a2244"),n.rect(9,63,36,2,"#6a5a94"),n.outline("#0e0b1c")}function Pu(n){let t=new ot(11,7);for(let e of[-1,1])t.line(5,4,5+e*4,n?1:6,"#17142c",1);return t.rect(4,3,3,2,"#17142c"),t}var Ns,ni,po,ue,bm,We,tn,Cu,Ru,mo,Cm=ge(()=>{Ve();Dn();Ln();Ns=400,ni=368,po=382,ue=206,bm=(n,t=0,e=.9999)=>Math.max(t,Math.min(e,n)),We=n=>n-Math.floor(n),tn=["#2a1f48","#54366a","#94586c","#cf8a5e","#f3bd72","#ffe3a0","#fffbe0"],Cu=["#141226","#211e3c","#353158","#565283","#8a86bd"],Ru=["#5a3318","#a8682a","#e0a63c","#ffdc6e","#fffbd0"],mo=["#0d0b1a","#1b1830","#353050","#6a6390"]});function Ds(n,t,e,i,s=0){let{skin:r="#f0c09a",hair:o="#3a2620",top:a="#4f6f9e",legs:c="#34344c",shoes:l="#2a2030",hat:f,long:h,bag:u,scarf:d,arm:m}=i,x=Math.sin(s*Math.PI/2),p=e-13;n.line(t+1,p,t+1+x*5,e-2,i.legs2??"#26263a",4),n.rect(Math.round(t-2+x*5),e-2,5,2,l),n.line(t-1,p,t-1-x*5,e-2,c,4),n.rect(Math.round(t-4-x*5),e-2,5,2,l),n.rect(t-5,e-27,10,16,a),n.rect(t+2,e-27,3,16,i.topShade),n.rect(t-5,e-12,10,1,i.topShade),n.rect(t-3,e-24,1,10,i.topShade),d&&(n.rect(t-5,e-28,10,3,d),n.rect(t+1,e-26,2,7,d)),u&&(n.rect(t+3,e-17,7,9,u),n.rect(t+5,e-20,3,3,Ot)),n.rect(t-6,e-38,11,10,r),n.rect(t-5,e-39,9,12,r),n.rect(t-5,e-41,10,4,o),n.rect(t+1,e-39,5,8,o),h&&n.rect(t+1,e-34,5,11,o),n.rect(t-5,e-34,1,3,"#1b1430"),n.rect(t-1,e-34,1,3,"#1b1430"),n.rect(t-5,e-30,2,1,"#b8524e"),f&&(n.rect(t-6,e-42,12,4,f),n.rect(t-5,e-44,10,2,f),i.brim&&n.rect(t-9,e-39,18,2,i.brim),i.pom&&n.rect(t-1,e-46,3,2,i.pom)),m==="up"?(n.line(t-3,e-23,t-9,e-33,a,3),n.rect(t-11,e-36,3,3,r)):(n.line(t-1,e-23,t-1+x*5,e-15,i.topShade,3),n.rect(Math.round(t-2+x*5),e-15,3,3,r))}function Im(n,t,e,i,s,r,o){let a=o?17:12,c=r%2;for(let l of[1,a-3])n.rect(t+l+c,e-5,2,5,s),n.rect(t+l+2-c,e-5,2,5,i);n.rect(t,e-10,a,6,i),n.rect(t,e-5,a,1,s),n.rect(t-6,e-15,8,7,i),n.rect(t-8,e-12,3,3,i),n.px(t-8,e-12,"#1b1430"),n.rect(t-4,e-13,1,2,"#1b1430"),n.rect(t,e-16,2,6,s),n.rect(t+1,e-9,2,3,"#d8322f"),n.line(t+a-1,e-9,t+a+3,e-14+c*2,i,2)}function km(n){let t=new ot(Ou,50),e=[...Du,...Lu];for(let i=0;i<27;i++)Ds(t,9+i*19+i*7%5,48-i*5%3,e[i*3%e.length],n*2+i*1.3);return uo(t,.75)}function Hm(){let n=new ot(72,9);for(let t=0;t<9;t++)for(let e=0;e<72;e++){let i=((e-35.5)/36)**2+((t-4)/4.6)**2;i<1&&n.px(e,t,i>.78?"#ffffff":ct(e,t,t/9)?"#8ad4ff":"#c4efff")}for(let[t,e,i]of[[14,3,12],[34,5,16],[50,2,7]])n.rect(t,e,i,1,"#ffffff");return n}function Uu(n=af){let t=new ot(20,20);for(let e=0;e<8;e++){let i=Math.round(7*Math.sqrt(1-((8-e)/8.6)**2));t.rect(9-i,1+e,i*2+1,1,e<3?"#e8a24a":"#c47a34")}for(let[e,i,s]of[[6,5,"#7a2f3a"],[10,3,"#5fae6a"],[12,6,"#ff7a5a"],[8,7,"#ffd23f"]])t.rect(e,i,2,2,s);t.rect(6,2,3,1,"#ffe0a0"),t.rect(3,9,13,8,"#d8322f"),t.rect(12,9,4,8,"#a3222e");for(let e=3;e<16;e+=3)t.rect(e,9,1,8,"#f07a6a");return t.rect(3,12,13,2,"#ffd978"),t.outline(Ot).outline(n)}function Fu(n,t=!0){let e=n==="sign",{w:i,h:s,paint:r}=go[n],o=new ot(i+2,s+2),a=new ot(i,s);r(a),t&&uo(a,.34);for(let c=0;c<s;c++)for(let l=0;l<i;l++)o.d[(c+1)*o.w+l+1]=a.d[c*i+l];if(o.outline(Ot),t){if(o.rect(0,0,i+2,1,"#ffffff"),o.rect(0,1,i+2,2,of),e)for(let c=6;c<i;c+=10)o.rect(c,1,4,2,"#ffb04a");o.rect(0,3,i+2,1,"#1d8f68");for(let c=3;c<i;c+=8)o.rect(c,1,4,1,"#d8fff0")}return o}var hr,of,af,zi,Lu,Nu,Pm,Lm,Nm,Dm,Du,Om,Um,Fm,Bm,Ou,go,zm=ge(()=>{Ve();Jn();Dn();Au();hr="#ff5964",of="#4dffb0",af="#ffe98a",zi=(n,t,e,i,s=hr)=>Array.from({length:e},(r,o)=>{let a=new ot(n,t);return i(a,o),a.outline(Ot),s&&a.outline(s).outline(s),a.texture()}),Lu=[{top:"#c9a24a",topShade:"#97743a",hair:"#5a3524",long:!0,scarf:"#8d2f4e",bag:"#e2ddd8"},{top:"#4a5a88",topShade:"#34406a",skin:"#a8704e",hair:"#1f1820",hat:"#c23b4a",pom:"#ffffff"},{top:"#6a4a3c",topShade:"#4a322c",skin:"#f4cba8",hair:"#c9c4cc",scarf:"#4f86a8",hat:"#4a4454"},{top:"#b8527a",topShade:"#8a3a60",skin:"#dba27c",hair:"#2a1c22",long:!0,bag:"#5f9e6e"}],Nu=n=>Lu.map(t=>zi(32,50,4,(e,i)=>Ds(e,15,47,t,i),n));Pm=()=>[zi(66,50,4,(n,t)=>{Ds(n,50,48,{top:"#4f7a5c",topShade:"#365a44",hair:"#6a4a34",scarf:"#e8943a"},t),n.line(47,32,15,40,"#d8322f"),Im(n,11,48,"#c98a4a","#94602f",t,!0)}),zi(66,50,4,(n,t)=>{Ds(n,50,48,{top:"#8a6fb8",topShade:"#64508c",skin:"#c98e68",hair:"#2a1c22",long:!0,hat:"#f0e6d8",pom:"#8a6fb8"},t),n.line(47,32,15,40,"#3fb4ff"),Im(n,13,48,"#f4efe8","#b8b0b8",t,!1)})],Lm=()=>zi(92,80,2,(n,t)=>{let e=[{x:80,top:"#e8943a",topShade:"#b06a28",hat:"#ffffff",brim:"#e8e0dc",hair:"#2a1c22",arm:"up"},{x:64,top:"#5fa8a0",topShade:"#417a78",hair:"#2a1c22",long:!0,hat:"#ff8fb4"},{x:48,top:"#e2566a",topShade:"#a83a54",hair:"#33201f",hat:"#f4e2b0",brim:"#e0c88a",bag:"#4a4a68"},{x:33,top:"#4f7fc8",topShade:"#385a98",hair:"#2a1c22",arm:"up"}];for(let i of e)Ds(n,i.x,78,i,t*.4);if(n.line(70,45,70,6,"#d8d0dc"),n.rect(71,6,12,7,"#ffe36b"),n.line(23,44,9,12,"#c9c4d4"),n.rect(3,5,7,11,"#1b1830"),n.rect(4,6,5,9,t?"#ffffff":"#8af0ff"),t)for(let[i,s]of[[0,2],[12,2],[0,18],[12,18]])n.rect(i,s,2,2,"#ffffff")}),Nm=()=>zi(68,62,2,(n,t)=>{let[s,r,o]=["#4a86d8","#2f5aa8","#a9d4f4"];n.rect(22,54,10,6,s),n.rect(37,54,10,6,r);for(let c=0;c<24;c++){let l=11+Math.round(Math.sin(c/24*Math.PI)*6);for(let f=-l;f<=l;f++)n.px(34+f,32+c,ct(34+f,32+c,f/l-.2)?"#a3222e":"#dc3a42")}n.rect(21,53,27,4,"#fff4f0"),n.rect(32,32,4,22,"#fff4f0"),n.rect(18,43,33,4,"#2a2030"),n.rect(31,42,7,6,"#ffd23f");let a=t*2;n.line(22,18,7,10+a,r,8),n.line(22,18,8,11+a,"#e08ab0",4),n.line(46,18,61,14-a,r,8),n.line(46,18,60,15-a,"#e08ab0",4);for(let c=-11;c<=11;c++)for(let l=-15;l<=15;l++)(l/15.5)**2+(c/11.5)**2<1&&n.px(34+l,22+c,ct(34+l,c+40,l/15-.25)?r:s);for(let c of[-1,1])n.disc(32+c*7,22,4.6,o),n.disc(31+c*7,22,3.2,"#14121f"),n.rect(29+c*7,20,2,2,"#ffffff");n.rect(29,25,6,4,"#2a3f7a"),n.line(25,30,39,30,"#14121f"),n.rect(27,30,2,2,"#ffffff"),n.rect(36,30,2,2,"#ffffff");for(let c=0;c<11;c++)n.rect(23+c,10-c,22-c*1.7,1,"#dc3a42");n.rect(21,9,26,4,"#fff4f0"),n.disc(40,1+t,2.6,"#ffffff"),n.line(20,36,11,29-t*4,"#dc3a42",6),n.disc(10,27-t*4,3.6,s),n.line(48,36,54,45,"#a3222e",6),n.rect(50,47,11,10,"#ffd23f"),n.rect(50,47,11,2,"#fff0a8")}),Dm=()=>zi(68,104,2,(n,t)=>{for(let[l,f,h,u]of[[42,14,"#4fc3ff","#c4efff"],[54,9,"#ff5a90","#ffd3e2"],[61,20,"#ffd23f","#fff6c8"],[50,23,"#5fe06a","#d8ffd0"]])n.line(l,f+8,55,76,"#e8e4f0"),n.disc(l+(t?1:0),f,6.4,h),n.rect(l-3+(t?1:0),f-4,2,3,u);let[s,r,o,a]=["#4c4a5c","#2e2c3c","#726f86","#a59aa4"],c=(l,f,h,u)=>{for(let d=-u;d<=u;d++)for(let m=-h;m<=h;m++)(m/(h+.4))**2+(d/(u+.4))**2<1&&n.px(l+m,f+d,ct(l+m,f+d,(m/h+d/u)*.5+.1)?r:ct(l+m,f+d,-(m/h+d/u)*.5-.35)?o:s)};c(24,95,8,7),c(44,95,8,7),c(34,77,19,17);for(let l=-11;l<=11;l++)for(let f=-11;f<=11;f++)(f/11.5)**2+(l/11.5)**2<1&&n.px(32+f,78+l,ct(34+f,l+40,f/14+.1)?"#857a88":a);n.line(32,68,32,77,"#6a6070"),n.line(24,76,40,76,"#6a6070"),c(54,80,7,14),c(55,94,5,5),t?(c(13,68,7,9),c(11,56,6,6)):(c(14,76,7,10),c(23,78,6,5)),c(33,54,13,12),c(33,45,8,6);for(let l=-7;l<=7;l++)for(let f=-10;f<=8;f++)((f+1)/9.5)**2+(l/7.5)**2<1&&n.px(32+f,57+l,a);n.rect(23,51,17,2,r);for(let l of[-9,1])n.rect(34+l,53,4,3,"#ffffff"),n.rect(34+l,54,2,2,"#14121f");n.rect(28,58,2,1,r),n.rect(32,58,2,1,r),n.rect(25,61,13,3,"#3a2030"),n.rect(27,61,3,1,"#ffffff"),n.rect(33,61,3,1,"#ffffff")}),Du=[{top:"#c23b4a",topShade:"#8f2a3c",hair:"#2a1c22",hat:"#d8322f",pom:"#ffffff",bag:"#ffd978"},{top:"#5f9e6e",topShade:"#417a52",skin:"#c98e68",hair:"#1f1820",long:!0,bag:"#e2ddd8"},{top:"#e8943a",topShade:"#b06a28",hair:"#c9c4cc",scarf:"#4f86a8"},{top:"#4a5a88",topShade:"#34406a",skin:"#a8704e",hair:"#1f1820",bag:"#ff8fb4"},{top:"#8a6fb8",topShade:"#64508c",hair:"#8a5a30",long:!0,scarf:"#ffe36b"},{top:"#3f8a8c",topShade:"#2c6668",skin:"#f4cba8",hair:"#5a3524",hat:"#4a4454",bag:"#d8322f"}],Om=()=>zi(122,52,4,(n,t)=>Du.forEach((e,i)=>Ds(n,14+i*18,49,e,t+i*1.7))),Um=()=>zi(144,74,4,(n,t)=>{let e=t%2,i=106;for(let o=0;o<34;o++){let a=Math.round(2+o%12/12*5+o/7);for(let c=-a;c<=a;c++)n.px(i+c,6+e+o,ct(i+c,o,.35+c/a/3)?"#2c6b48":"#3f8f5e")}for(let[o,a,c]of[[-3,10,"#ff5a6a"],[4,16,"#ffe36b"],[-5,22,"#6ac8ff"],[2,28,"#ff8fb4"]])n.rect(i+o,6+e+a,2,2,c);n.rect(i-2,3+e,5,3,"#ffe36b"),[...Du,Lu[0]].forEach((o,a)=>Ds(n,14+a*18,71,o,t+a*1.7));let[s,r]=[32,9+e];n.rect(s-4,r+10,8,11,"#ffd23f"),n.rect(s+2,r+10,2,11,"#d9a02e"),n.rect(s-5,r+19,3,8,"#34406a"),n.rect(s-4,r+2,8,8,"#f4cba8"),n.rect(s-5,r,10,4,"#d8322f"),n.rect(s-1,r-2,3,2,"#ffffff"),n.rect(s-3,r+5,1,2,"#1b1430"),n.rect(s,r+5,1,2,"#1b1430"),n.line(s-3,r+12,s-9,r+5+e*2,"#ffd23f",2)}),Fm=()=>zi(44,54,4,(n,t)=>{Ds(n,29,51,{top:"#b8527a",topShade:"#8a3a60",hair:"#3a2620",scarf:"#5fe0a0"},t);let e=51-t%2;for(let[i,s,r,o,a,c]of[[9,24,16,10,"#d8322f","#ffe36b"],[11,34,13,9,"#3f8f5e","#ffffff"],[12,42,10,7,"#4f7fc8","#ffd3e2"]])n.rect(i,e-s,r,o,a),n.rect(i+(r>>1)-1,e-s,2,o,c),n.rect(i,e-s,r,1,c);n.line(28,30,18,32,"#8a3a60",3)}),Bm=()=>zi(84,32,4,(n,t)=>{for(let[e,[i,s]]of[[10,9],[26,17],[41,7],[56,18],[72,10]].entries()){let[r,o]=e%2?["#b9b4c8","#7f7a98"]:["#8f8bb0","#5f5a80"];if(t<2){let a=(e+t)%2;n.rect(i-4,23,9,5,r),n.rect(i+3,22,4,3,o),n.rect(i-7,19+a*5,4,4,"#5a8a8c"),n.px(i-8,21+a*5,"#ffb04a"),n.rect(i-1,28,1,2,"#ff8f94"),n.rect(i+2,28,1,2,"#ff8f94")}else{let a=(e+t)%2;n.rect(i-4,s,9,4,r),n.rect(i-7,s-1,4,4,"#5a8a8c"),n.px(i-8,s+1,"#ffb04a"),n.rect(i+5,s+1,4,2,o);for(let c=0;c<7;c++)n.rect(i-2+(c>>1),a?s-c:s+3+c,5-(c>>1),1,c>4?o:"#e8e4f0")}}}),Ou=512;go={kiosk:{w:62,h:44,paint:n=>{n.rect(3,9,56,34,"#2f6a54"),n.rect(6,14,50,18,"#ffcf80");for(let t=0;t<9;t++)n.rect(8+t*5,16+t%2*7,4,6,["#e2566a","#4f7fc8","#ffe36b","#f4f2f4"][t%4]);n.rect(3,33,56,3,"#1f4a3c"),rt(n,"PRENSA",31,36,"#ffe9b8",{align:"center",shadow:null}),n.rect(0,0,62,5,"#3f8a6c"),n.rect(0,0,62,1,"#8fd8b0");for(let t=0;t<62;t++)n.rect(t,5,1,4+(t%8<4?1:0),Math.floor(t/8)%2?"#f4e6d8":"#2f6a54")}},shelter:{w:74,h:46,paint:n=>{n.rect(0,0,74,4,"#4a5a88"),n.rect(0,0,74,1,"#a9b8e0"),n.rect(3,4,2,42,"#3a3f60"),n.rect(69,4,2,42,"#3a3f60");for(let t=8;t<34;t++)for(let e=6;e<48;e++)ct(e,t,.28)&&n.px(e,t,"#c9e0f4");n.rect(50,8,17,28,"#1c1a30"),n.rect(51,9,15,26,"#e2566a"),rt(n,"BUS",59,18,"#ffffff",{align:"center",shadow:null}),n.rect(8,35,38,3,"#8a6a4c"),n.rect(12,38,2,8,"#3a3f60"),n.rect(40,38,2,8,"#3a3f60")}},parasol:{w:56,h:48,paint:n=>{for(let t=0;t<9;t++)for(let e=4-Math.min(4,t);e<52+Math.min(4,t);e++)n.px(e,t,t===0?"#fff0a8":Math.floor(e/8)%2?"#ffc02e":"#e8a020");n.rect(27,9,2,38,"#e8e0dc"),n.rect(12,30,32,3,"#c9c4d4"),n.rect(14,26,4,4,"#f4efe8"),n.rect(36,25,3,5,"#e8a24a"),n.rect(15,33,2,14,"#8a8498"),n.rect(39,33,2,14,"#8a8498")}},bus:{w:134,h:62,paint:n=>{n.rect(1,1,132,53,"#2f6fc0"),n.rect(1,1,132,3,"#8fc4f4"),n.rect(1,36,132,4,"#f4f2f4");for(let t=0;t<6;t++)n.rect(8+t*20,11,17,20,t===2?"#1c2f58":"#ffdf9a"),t!==2&&n.disc(16+t*20,23,3.4,["#5a3524","#2a1c22","","#c98a4a","#3a2620","#6a4a34"][t]),t!==2&&n.rect(12+t*20,26,9,5,["#c23b4a","#5f9e6e","","#8a6fb8","#e8943a","#4f7a5c"][t]);rt(n,"EMT 001",66,42,"#ffffff",{align:"center",shadow:null}),n.rect(1,44,3,5,"#fff3b8");for(let t of[26,108])n.disc(t,54,7,"#1c1a28"),n.disc(t,54,3,"#a8a4b8")}},scaffold:{w:168,h:58,paint:n=>{n.rect(0,0,168,5,"#c98a4a"),n.rect(0,0,168,1,"#f0c08a");for(let t=0;t<168;t+=24)n.rect(t,0,1,5,"#7a4f2a");for(let t=0;t<168;t++)n.rect(t,5,1,4,Math.floor((t+2)/6)%2?"#f4f2f4":"#d8322f");for(let t of[3,57,109,163])n.rect(t,5,2,53,"#a8a4b8"),n.rect(t-2,56,6,2,"#6a6680")}},sign:{w:54,h:13,hang:58,paint:n=>{n.rect(0,0,54,13,"#8a3a60"),n.rect(1,1,52,11,"#b8527a"),rt(n,"REBAJAS",27,4,"#ffe36b",{align:"center",shadow:null})}},lights:{w:52,h:10,hang:92,paint:n=>{n.rect(0,0,52,5,"#d9b257"),n.rect(0,0,52,1,"#fff3b8");for(let t=2;t<51;t+=5)n.rect(t,5,3,3,["#ff5a6a","#5fe0a0","#6ac8ff","#ffe36b"][t/5&3])}}}});function A2(n,t,e,i){let s=n.tex[n.frame??0].image,r=(n.pixels??=new Map).get(s)??new Uint32Array(s.data.buffer);n.pixels.set(s,r);let o=Math.round(e-(n.x-t.w/2)),a=Math.round(i-(Be-t.h+2-(n.lift??0)));for(let c=Math.max(0,a-40);c<Math.min(t.h,a-2);c++)for(let l=Math.max(0,o-4);l<=Math.min(t.w-1,o+4);l++){let f=r[c*t.w+l];if(f&&f!==Gm[0]&&f!==Gm[1])return!0}return!1}var Vi,Bu,v2,y2,S2,b2,Gi,w2,ku,Be,E2,Wm,Hu,xo,ur,zu,dr,Aa,_o,T2,Gm,Vm,cf,lf,Xm=ge(()=>{Ve();Dn();sr();da();Ln();Au();Cm();zm();Jn();rr();ma();Vi=40,Bu=5,v2=700,y2=298,S2=222,b2=1.08,Gi=[{from:0,name:"METROPOLIS",pace:96,gap:92,meet:["walker"]},{from:6,name:"TELEFONICA",pace:104,gap:78,meet:["dog","pack"]},{from:14,name:"CALLAO",pace:112,gap:68,meet:["tourists","pigeons"],flash:250},{from:23,name:"SANTO DOMINGO",pace:120,gap:58,meet:["blue","late"],flash:240},{from:32,name:"PLAZA DE ESPANA",pace:128,gap:48,meet:["gorilla"],flash:230}],w2=.65,ku=.6,Be=198,E2=207,Wm=24,Hu=Ns+Wm-bt,xo=36,ur=(n,t)=>n+Math.random()*(t-n),zu=n=>n[Math.floor(Math.random()*n.length)],dr=(n,t,e)=>Math.max(t,Math.min(e,n)),Aa=[["WELCOME TO GRAN VIA, ANA!","THAT'S THE METROPOLIS BUILDING.","FANCY, RIGHT?"],["CHALLENGE 2: COLLECT "+Vi+" PANETTONES!","IT IS CHRISTMAS, AFTER ALL."],["BUT THE STREET IS PACKED.","DON'T BUMP INTO ANYBODY!","NOT EVEN THE GORILLA."],["JUMP TO DODGE. JUMP AGAIN","IN THE AIR FOR A DOUBLE JUMP.","READY? VAMOS, ANA!"]],_o={walker:{w:32,h:50,walk:22,fps:7,says:["OYE!","CUIDADO!","PERDONA?!"]},dog:{w:66,h:50,walk:18,fps:7,says:["WOOF!","GUAU GUAU!"]},queue:{w:122,h:52,walk:10,fps:5,says:["OYE, LA COLA!","SIN EMPUJAR!"]},pack:{w:144,h:74,walk:10,fps:5,says:["OYE, LA COLA!","SIN EMPUJAR!"]},tourists:{w:92,h:80,walk:0,fps:1.6,says:["CHEESE!","PATATA!"]},pigeons:{w:84,h:32,walk:0,fps:8,says:["PRRRU?!","CRUUU!"]},blue:{w:68,h:62,walk:8,fps:3,says:["FELIZ NAVIDAD!","TIPS?"]},late:{w:44,h:54,walk:92,fps:12,says:["LLEGO TARDE!","MIS REGALOS!"]},gorilla:{w:68,h:104,walk:6,fps:2.4,says:["UH UH AH AH!","TIPS?"]}},T2=60,Gm=[ns(hr),ns(Ot)];Vm={walker:["LOCALS IN A HURRY","THEY WILL NOT MOVE FOR YOU.","HOP OVER THEM!"],dog:["THE DOG WALKER","LONG LEAD, SHORT LEGS.","DOUBLE JUMP THE WHOLE TEAM!"],pack:["THE CHRISTMAS SHOPPERS","FAR TOO MANY TO JUMP!","GET ON A ROOF FIRST."],tourists:["THE SELFIE SQUAD","THAT STICK! GET ON A ROOF FIRST,","AND MIND THE FLASH..."],pigeons:["THE PIGEONS","THEY FLY UP WHEN YOU COME CLOSE.","SO FOR ONCE: DO NOT JUMP!"],blue:["A VERY REAL SANTA","NOBODY TELL THE CHILDREN.","DOUBLE JUMP, MIND THE EARS!"],late:["LATE FOR DINNER","CANNOT SEE OVER THE PRESENTS.","QUICK, JUMP!"],gorilla:["THE GORILLA","WHY IS HE HERE? NOBODY KNOWS.","TOO TALL TO JUMP. GO UP!"]},cf=3.4,lf=class{constructor(t,{sfx:e,burst:i,popup:s}){Object.assign(this,{stage:t,sfx:e,burst:i,popup:s});let r=(p,g)=>t.sprite(p.texture(),p.w,p.h,g),o=Tm(),a=Em(),c=[Iu(0),Iu(1)].map(p=>p.texture());this.cine={sky:r(wm(),41),city:r(a,41.1),building:r(o,41.2),lights:t.sprite(c[0],tt,Ns,41.3),street:r(Am(o,a),41.4),planters:[12,330].map(()=>r(Rm(),47))},this.litTex=c;let l=[Pu(!0).texture(),Pu(!1).texture()];this.birdTex=l,this.birds=Array.from({length:9},()=>t.sprite(l[0],11,7,41.35));let f=Nu(null);for(let p of f.flat())uo({d:new Uint32Array(p.image.data.buffer)},.42);this.strollers=[{tex:f[0],x:330,v:-24},{tex:f[1],x:40,v:27},{tex:f[3],x:90,v:-19},{tex:f[2],x:-60,v:22}].map(p=>({...p,m:t.sprite(p.tex[0],32,50,45)}));let h=Tu().texture(),u=Fu("bus",!1);this.traffic=[{x:-80,v:118,m:t.sprite(h,50,20,44),y:19},{x:460,v:-96,m:t.sprite(h,50,20,43.8),y:25},{x:-330,v:104,m:t.sprite(h,50,20,44),y:19},{x:720,v:-120,m:t.sprite(u.texture(),u.w,u.h,43.9),y:60,bus:!0}],this.sky=r(Mm(),41);let d=(p,g,M,w,A,E)=>({texs:p,w:g,y:w,factor:A,m:[0,1].map(()=>t.sprite(p[0],g,M,E))});this.loops=[d([vm().texture()],Ea,bt,0,.1,42),d([ym().texture()],Ta,bt,0,.45,43),d([Sm().texture()],sf,bt-Ls,Ls,1,44.2),d([0,1].map(p=>km(p).texture()),Ou,50,Ls-44,.84,44.1),d([Eu(0).texture(),Eu(1).texture()],rf,bt,0,.8,44.1)],this.taxis=[0,1,2].map(p=>({x:p*190,v:60+p*25,m:r(this.taxiPix??(this.taxiPix=uo(Tu(),.55)),44)})),this.tex={walker:Nu(),dog:Pm(),tourists:[Lm()],pack:[Um()],queue:[Om()],pigeons:[Bm()],late:[Fm()],blue:[Nm()],gorilla:[Dm()]};let m=Hm();this.ice={tex:m.texture(),w:m.w,h:m.h},this.breadPix=Uu(),this.breadTex=this.breadPix.texture(),this.breadHot=Uu("#ffffff").texture(),this.platTex=Object.fromEntries(Object.keys(go).map(p=>[p,Fu(p).texture()])),this.lifeOn=Ts("pink"),this.lifeOff=Ts("blue"),this.lifeOff.d.forEach((p,g)=>p&&(this.lifeOff.d[g]=4283449418)),this.girlPix=new ot($e,Ye),this.girlTex=this.girlPix.texture(),this.girl=t.sprite(this.girlTex,$e,Ye,46.8),this.carrotPix=new ot(Fe,Ze),this.carrotTex=this.carrotPix.texture(),this.carrot=t.sprite(this.carrotTex,Fe,Ze,46.7);let x=new ot(24,5);for(let p=0;p<5;p++)for(let g=0;g<24;g++)((g-11.5)/12)**2+((p-2)/2.5)**2<1&&x.px(g,p,"#3a2c50");this.shadow=r(x,45.5),this.things=[],this.tries=0,this.taught=!1,this.hints=0,this.met=new Set,this.outfit="puffer",this.scene=null,this.resetRun(),this.show(!1)}show(t){this.shown=t;let e=t&&!!this.scene,{planters:i,...s}=this.cine;for(let r of[...Object.values(s),...i,...this.birds,...this.strollers.map(o=>o.m),...this.traffic.map(o=>o.m)])r.visible=e;this.shadow.visible=t&&!e;for(let r of[this.sky,...this.loops.flatMap(o=>o.m),...this.taxis.map(o=>o.m),...this.things.map(o=>o.m)])r.visible=t&&!e;this.girl.visible=this.carrot.visible=t}beginScene(t){this.resetRun(),this.tries=0,this.met.clear(),this.hints=0,this.outfit=t,this.tries=0,this.scene={t:0,s:0,line:-1,x:-24,act:"tilt"}}sceneNext(){let t=this.scene;t.s=0,t.line++,t.line>=Aa.length&&(t.act="leave")}updateScene(t){let e=this.scene;e.t+=t;let i=e.s;e.s+=t,e.act==="tilt"&&e.s>5&&(e.act="enter");for(let s of this.traffic)s.x+=s.v*t,s.v>0&&s.x>tt+60&&(s.x=-ur(80,420)),s.v<0&&s.x<-150&&(s.x=tt+ur(s.bus?700:60,s.bus?1100:420));for(let s of this.strollers)s.x+=s.v*t,s.x>tt+40&&(s.x=-40),s.x<-40&&(s.x=tt+40);if(e.act==="enter"&&(e.x+=66*t,e.x>=206&&(e.act="talk",this.sceneNext())),e.act==="talk"){let s=Math.floor(e.s*xo);s>Math.floor(i*xo)&&s%3===0&&s<Aa[e.line].join("").length&&this.sfx.type()}e.act==="leave"&&(e.x+=105*t,e.x>tt+60&&(e.done=!0))}press(){let t=this.scene;if(!t&&this.card){this.card=!1,this.taught=!0;return}if(!t&&this.meet){this.meet.t>.7&&(this.meet.t=Math.max(this.meet.t,cf-.35));return}if(!t)return this.jump();if(t.act==="tilt")t.s=Math.max(t.s,5);else if(t.act==="talk"){let e=Aa[t.line].join("").length;t.s*xo<e?t.s=e/xo:this.sceneNext()}}beginRun(t){t&&(this.outfit=t),this.scene=null;let e=this.tries?Math.floor(this.got/2):0;this.resetRun(),this.got=e,this.calm=1-Math.min(.2,this.tries*.05),this.level=this.levelFor(e),this.pace=Gi[this.level].pace*this.calm,this.due=[...Gi[this.level].meet],this.sign=2.6,this.lives=this.maxLives=Bu+Math.min(6,this.tries*2),this.card=!this.taught,this.tags=this.tries?{}:{bread:"GRAB!",ice:"SLIPPERY!"}}resetRun(){for(let t of this.things)this.stage.remove(t.m);Object.assign(this,{t:0,d:0,gx:96,y:Be,vy:0,jumps:0,ground:!0,coyote:0,held:!1,phase:0,face:1,got:0,lives:Bu,maxLives:Bu,hurt:0,slow:0,over:0,won:0,squash:0,things:[],nextX:330,trail:[],last:"",level:0,pace:Gi[0].pace,due:[],meet:null,slide:0,sign:0,flash:0,healed:0,tags:{},card:!1,freeze:0,ouch:0,bubble:null})}add(t,e,i={}){let s=t==="bread"?this.stage.sprite(this.breadTex,this.breadPix.w,this.breadPix.h,46):t==="ice"?this.stage.sprite(this.ice.tex,this.ice.w,this.ice.h,44.9):t==="plat"?this.stage.sprite(this.platTex[i.kind],go[i.kind].w+2,go[i.kind].h+2,45):this.stage.sprite((i.tex=zu(this.tex[i.kind]))[0],_o[i.kind].w,_o[i.kind].h,46.6),r=this.tags[t];delete this.tags[t],this.things.push({type:t,x:e,m:s,tag:r,seed:Math.random()*9,...i})}bread(t,e){this.add("bread",t,{y:Be-e})}folk(t,e){let i=(e-this.d-this.gx)/this.pace,s=!!Vm[t]&&!this.met.has(t);this.met.add(t),this.add("folk",e+_o[t].walk*i,{kind:t,first:s})}slip(t){this.add("ice",t,{w:this.ice.w})}roof(t,e){this.plat(t,e,this.tries||this.hints++>3?void 0:"UP HERE!")}plat(t,e,i){let s=go[t];this.add("plat",e,{kind:t,w:s.w,top:Be-(s.hang??s.h),...i&&{tag:i}})}levelFor(t){return Gi.findLastIndex(e=>t>=e.from)}chunks(t){let{bread:e,folk:i,plat:s,roof:r,slip:o}=Object.fromEntries(["bread","folk","plat","roof","slip"].map(a=>[a,this[a].bind(this)]));return[{walker:()=>(i("walker",t+90),e(t+90,64),170),duo:()=>(i("walker",t+90),i("walker",t+116),e(t+103,78),200),kiosk:()=>(s("kiosk",t),e(t+20,64),e(t+44,64),i("walker",t+92),i("walker",t+210),270)},{dog:()=>(i("dog",t+100),e(t+102,78),200),pack:()=>(r("kiosk",t),i("pack",t+142),e(t+138,100),i("walker",t+340),380),works:()=>(s("kiosk",t),s("scaffold",t+84),i("walker",t+118),i("walker",t+150),i("dog",t+200),e(t+130,76),e(t+200,76),i("walker",t+340),380),icy:()=>(o(t+20),e(t+80,20),i("walker",t+200),260)},{tourists:()=>(r("shelter",t),i("tourists",t+138),e(t+132,100),260),pigeons:()=>(i("pigeons",t+150),e(t+120,20),i("walker",t+330),370),roofs:()=>(r("parasol",t),i("pack",t+134),r("shelter",t+212),i("pack",t+364),e(t+128,102),e(t+358,102),470),mixed:()=>(i("walker",t+60),i("dog",t+220),e(t+222,78),o(t+280),i("walker",t+440),i("walker",t+466),510)},{blue:()=>(r("kiosk",t),i("blue",t+112),e(t+112,96),i("walker",t+250),290),late:()=>(i("late",t+130),e(t+60,20),i("walker",t+260),310),wobbly:()=>(r("kiosk",t),s("sign",t+92),s("sign",t+176),i("queue",t+130),i("queue",t+236),e(t+118,84),e(t+202,84),370),bus:()=>(r("parasol",t),s("bus",t+80),i("walker",t+68),i("tourists",t+276),e(t+120,84),e(t+170,84),380)},{gorilla:()=>(r("shelter",t),i("gorilla",t+118),e(t+122,128),i("walker",t+262),300),rush:()=>(o(t),r("kiosk",t+130),i("pack",t+274),i("late",t+440),e(t+268,102),i("dog",t+540),600),finale:()=>(r("parasol",t),i("gorilla",t+104),r("bus",t+160),i("queue",t+220),i("tourists",t+352),e(t+106,128),e(t+226,84),440),birds:()=>(i("walker",t+50),i("pigeons",t+230),o(t+190),e(t+220,20),i("late",t+390),i("walker",t+500),550)}]}spawn(){let t=this.chunks(this.nextX),[e,i]=[this.level,this.due.shift()];t[e][i]||(e=Math.random()<.62?this.level:Math.floor(Math.random()*(this.level+1)),i=zu(Object.keys(t[e]).filter(s=>s!==this.last))),this.last=i,this.nextX+=t[e][i]()+Gi[this.level].gap*ur(.8,1.25)}jump(){if(!(this.over||this.won)){if(this.held=!0,this.ground||this.coyote>0)this.vy=-y2,this.jumps=1,this.sfx.jump(),this.burst(this.gx,this.y,["#ece0d8","#b8a9ae"],6,40);else if(this.jumps<2)this.vy=-S2,this.jumps=2,this.sfx.jump2(),this.burst(this.gx,this.y-4,["#ffffff","#ffe36b","#ff9ac6"],12,70);else return;this.ground=!1,this.coyote=0}}release(){this.held=!1}updateRun(t,e){if(this.card)return;if(this.meet){this.t+=t,this.meet.t+=t,this.meet.t>cf&&(this.meet=null);return}if(this.ouch=Math.max(0,this.ouch-t),this.bubble&&(this.bubble.t-=t)<=0&&(this.bubble=null),this.freeze>0){this.freeze-=t;return}if(this.t+=t,this.phase+=t*13,this.hurt=Math.max(0,this.hurt-t),this.slow=Math.max(0,this.slow-t),this.coyote=Math.max(0,this.coyote-t),this.sign=Math.max(0,this.sign-t),this.flash=Math.max(0,this.flash-t),this.healed=Math.max(0,this.healed-t),this.slide=Math.max(0,this.slide-t),this.pace+=(Gi[this.level].pace*this.calm-this.pace)*Math.min(1,t*.8),this.v=this.over?0:this.pace*(this.slow>0?.45:1)*(1+.55*Math.min(1,this.slide*2.5)),this.won?(this.won+=t,this.won>1.6&&(this.gx+=130*t)):this.over||(this.gx=dr(this.gx+((e.right?1:0)-(e.left?1:0))*95*t,34,250)),this.d+=this.v*t,this.ground){if(this.on){let s=this.d+this.gx;this.on.kind==="sign"&&(this.on.strain=(this.on.strain??0)+t)>.6&&(this.on.drop=.01,this.sfx.thud()),(this.on.drop||s<this.on.x-6||s>this.on.x+this.on.w+6)&&(this.on=null,this.ground=!1,this.jumps=1,this.coyote=.1)}}else{this.vy+=v2*(this.vy<0&&!this.held&&this.jumps<2?b2:1)*t;let s=this.y;if(this.y+=this.vy*t,this.vy>=0){let r=this.d+this.gx,o=this.things.find(a=>a.type==="plat"&&!a.drop&&s<=a.top+.5&&this.y>=a.top&&r>a.x-5&&r<a.x+a.w+5);(o||this.y>=Be)&&(this.on=o??null,this.y=o?o.top:Be,this.vy=0,this.ground=!0,this.jumps=0)}}if(this.trail.unshift(this.y),this.trail.length>40&&this.trail.pop(),!this.won)for(;this.nextX<this.d+tt+120;)this.spawn();let i=this.d+this.gx;this.things=this.things.filter(s=>{if(s.type==="folk"){let o=_o[s.kind];this.over||(s.x-=o.walk*t),s.first&&!this.over&&!this.won&&s.x-this.d<tt-o.w/2-6&&(s.first=!1,s.tag=null,this.meet={o:s,kind:s.kind,t:0},this.sfx.meet()),s.kind==="pigeons"&&!this.over&&(!s.fly&&s.x-i<165&&(s.fly=.01,this.sfx.flap()),s.fly&&(s.fly+=t,s.lift=T2*Math.min(1,s.fly/.4)+Math.max(0,s.fly-1.8)*60,s.x-=26*t)),s.kind==="tourists"&&s.hit===void 0&&!this.over&&!this.won&&this.selfie(s,t),s.hit!==void 0?(s.hit+=t,s.x+=(150-s.hit*90)*t):!this.over&&!this.won&&this.hurt<=0&&(s.frame=this.frameOf(s,o),Math.abs(s.x-i)<o.w/2+6&&A2(s,o,i,this.y)&&this.bump(s,o))}else s.type==="ice"?this.ground&&!this.on&&!this.over&&!s.used&&i>s.x+4&&i<s.x+s.w&&(s.used=!0,s.tag=null,this.slide=1,this.sfx.slip(),this.popup(this.gx,this.y-50,"WHOOOA!","#c4efff")):s.type==="plat"?s.drop&&(s.drop+=t):s.type==="bread"&&!this.over&&!s.taken&&Math.abs(s.x-i)<14&&s.y>this.y-52&&s.y<this.y+8&&(s.taken=!0,this.won||this.collect(s));let r=s.taken||s.hit>1.1||s.x<this.d-160;return r&&this.stage.remove(s.m),!r});for(let s of this.taxis)s.x+=(s.v-this.v*.6)*t,s.x<-70&&(s.x=tt+ur(10,160)),s.x>tt+180&&(s.x=-60);this.over&&(this.over+=t)}frameOf(t,e){if(t.kind==="tourists")return t.snap>0?Math.floor(t.snap*9)%2:0;let i=Math.floor(this.t*e.fps+t.seed);return t.kind==="pigeons"?t.fly?2+i%2:(i>>2)%2:i%t.tex.length}selfie(t,e){t.snap===void 0?t.x-this.d-this.gx<(Gi[this.level].flash??250)&&(t.snap=w2):t.snap>0&&(t.snap-=e)<=0&&(this.flash=ku,this.sfx.shutter())}collect(t){this.got++;let e=this.levelFor(this.got);if(e>this.level&&this.got<Vi&&(this.level=e,this.due=[...Gi[e].meet],this.sign=2.6,this.sfx.level(),this.lives<this.maxLives&&(this.lives++,this.healed=1.6)),this.sfx.crumb(this.got),this.burst(t.x-this.d,t.y,["#e8a24a","#ffd978","#fff0c0"],10,60),this.popup(t.x-this.d,t.y-6,"+1","#ffe36b"),this.got>=Vi){this.won=.01,this.sfx.level();for(let i=0;i<4;i++)this.burst(60+i*90,50,["#ff4f86","#ffe36b","#5fe06a","#4fc3ff"],16,120)}}bump(t,e){this.lives--,this.hurt=1.8,this.freeze=.22,this.ouch=1.2,t.hit=0,t.tag=null,this.bubble={o:t,k:e,s:zu(e.says),t:1.7},this.slow=.6,this.vy=-150,this.ground=!1,this.on=null,this.jumps=1,this.sfx.bump(t.kind),this.burst(this.gx+8,this.y-24,["#ffffff","#ffe36b","#ff5a6a"],20,110),this.lives<=0&&(this.over=.01,this.tries++)}update(t,e){this.scene?this.updateScene(t):this.updateRun(t,e)}render(){if(!this.shown)return;if(this.scene)return this.renderScene();let t=Math.floor(this.d);for(let o of this.loops){let a=t*o.factor%o.w;o.m.forEach((c,l)=>{c.material.map=o.texs[Math.floor(this.t*2.5)%o.texs.length],Ct(c,l*o.w-a,o.y)})}for(let o of this.taxis)Ct(o.m,o.x,168);if(this.meet){let{o,t:a}=this.meet,c=dr(Math.min(a/.45,(cf-a)/.35),0,1),l=c*c*(3-2*c),f=o.x-this.d;this.stage.view(tt/2+(f-tt/2)*l,bt/2+(Be-34-bt/2)*l,1+.9*l)}(this.freeze>0||this.ouch>1)&&this.stage.view(tt/2+ur(-3,3),bt/2+ur(-3,3),1.04);for(let o of this.things){let a=o.x-t;if(o.type==="bread")o.m.material.map=Math.floor(this.t*6+o.seed)%4?this.breadTex:this.breadHot,Ct(o.m,a-10,o.y-10+Math.sin(this.t*5+o.seed)*2);else if(o.type==="ice")Ct(o.m,a,Be-4);else if(o.type==="plat")Ct(o.m,a-1+(o.strain&&!o.drop?Math.sin(this.t*60)*1.5:0),o.top-1+(o.drop?420*o.drop**2:0));else{let c=_o[o.kind];o.m.material.map=o.tex[this.frameOf(o,c)];let l=o.kind==="blue"||o.kind==="gorilla"?Math.round(Math.sin(this.t*7+o.seed)*2):0;o.m.scale.set(c.w-l,c.h+l,1);let f=o.hit===void 0?0:Math.sin(Math.min(1,o.hit/.7)*Math.PI)*26;o.m.visible=this.shown&&(o.hit===void 0||o.hit<.5||Math.floor(o.hit*16)%2===0),Ct(o.m,a-c.w/2+l/2,Be-c.h+2-l-f-(o.lift??0))}}let e=this.over>0;this.paint(this.gx,this.y,{t:this.t,run:this.ground&&!e,air:!this.ground,vy:this.vy,phase:this.phase,arms:e?[1.2,2]:this.won?[-.9,4]:this.slide>0&&this.ground?[-.7+Math.sin(this.t*22)*.5,3.8-Math.sin(this.t*22)*.5]:this.ground?[1.2+Math.sin(this.phase)*.8,1.9+Math.sin(this.phase)*.8]:[-.4,3.6],blink:e||this.hurt>1.2}),this.girl.visible=this.hurt<=0||e||this.hurt>1.4||Math.floor(this.hurt*14)%2===0;let i=this.d+this.gx,s=this.things.filter(o=>o.type==="plat"&&o.top>=this.y-1&&i>o.x-5&&i<o.x+o.w+5).sort((o,a)=>o.top-a.top)[0];Ct(this.shadow,this.gx-12,(s?s.top:Be)-1);let r=this.trail[13]??Be;this.paintCarrot(this.gx-30,r-(r>=Be&&!e?Math.abs(Math.sin(this.t*9))*5:0),{t:this.t,cheer:this.won>0})}paint(t,e,i,s=!1){xi(this.girlPix,{outfit:this.outfit,aim:0,pull:0,phase:0,vy:0,...i}),this.scene||this.girlPix.outline("#fff6df"),this.girlTex.needsUpdate=!0,io(this.girl,s),Ct(this.girl,t-36,e-Pe)}paintCarrot(t,e,i){Ui(this.carrotPix,i),this.carrotTex.needsUpdate=!0,Ct(this.carrot,t-Fe/2,e-Ze+1)}renderScene(){let t=this.scene,e=(p,g)=>{let M=t.act==="tilt"?dr((t.s-p)/(g-p),0,1):1;return M*M*(3-2*M)},i=Math.round(Hu*e(2.5,4.9));this.stage.view(204,58+50*e(1.4,3.1),2.3-1.3*e(1.3,3.1)+(t.act==="tilt"?Math.min(0,t.s-1.3)*.06:0));let{sky:s,city:r,building:o,lights:a,street:c,planters:l}=this.cine,f=Wm-i;Ct(s,0,-i*.6),Ct(r,0,f),Ct(o,0,f),Ct(a,0,f),a.material.map=this.litTex[Math.floor(t.t*2)%2],Ct(c,0,f+ni),l.forEach((p,g)=>Ct(p,[-10,336][g],bt-72+(Hu-i)*1.5)),this.birds.forEach((p,g)=>{let M=Math.max(0,t.t-.7-g*.07),w=g%2?1:-1;p.visible=M>0&&M<6,p.material.map=this.birdTex[Math.floor(t.t*9+g)%2],Ct(p,200+w*(8+g*3+M*(26+g*5)),f+66-M*(15+g%3*7)+Math.sin(M*3+g)*4)});for(let p of this.traffic)io(p.m,!p.bus&&p.v<0),Ct(p.m,p.x,f+ni+13-p.y+(p.v<0?0:4));for(let p of this.strollers)p.m.material.map=p.tex[Math.floor(t.t*7+p.x*0)%4],io(p.m,p.v>0),Ct(p.m,p.x-16,f+ni-28);let h=E2+Hu-i,u=t.act==="enter"||t.act==="leave",d=Math.sin(t.t*11),m=t.act==="talk"&&t.line===0;this.paint(t.x,h,{t:t.t,run:u,air:!1,phase:t.t*11,blink:t.t%3.2<.12,arms:u?[1.3+d*.5,1.85+d*.5]:m?[-.9,1.9]:[1.3,1.85]},t.act==="talk");let x=t.act==="talk"&&t.s*xo<Aa[t.line].join("").length;this.paintCarrot(t.x-34,h-Math.abs(Math.sin(t.t*(u?10:4)))*(u?7:2),{t:t.t,talk:x})}hud(t,e){if(this.scene){let s=this.scene;if(s.act!=="talk"&&(t.rect(0,0,tt,10,"#0e0b1c"),t.rect(0,bt-6,tt,6,"#0e0b1c")),s.act==="tilt"&&s.s>.4&&s.s<3.4){let r=Math.round(Math.max(0,.9-s.s)*200+Math.max(0,s.s-3)*500);rt(t,"GRAN VIA",14-r,bt-46,["#fffbe0","#fff0b0","#ffe48a","#ffdc6e","#ffc84a","#f0a83a","#d98a2e"],{scale:3}),rt(t,"MADRID, CHRISTMAS NIGHT",15-r,bt-19,"#ffffff")}s.act==="talk"&&_i(t,{x:58,y:5,w:268,lines:Aa[s.line],shown:Math.floor(s.s*xo),t:s.t,carrot:!0,more:!0}),rt(t,e?"SKIP":"ESC SKIP",tt-6,6,"#d9d3dc",{align:"right"}),mn(t,s.act==="leave"?(s.x-tt-5)/50:1-s.t/.8);return}let i=(s,r,o)=>{for(let a=0;a<s.h;a++)for(let c=0;c<s.w;c++)s.d[a*s.w+c]&&(t.d[(o+a)*tt+r+c]=s.d[a*s.w+c])};if(this.meet)return this.entrance(t,e);if(this.signs(t),this.flash>0){let s=this.flash>ku-.16?1:(this.flash/(ku-.16))**.8;for(let r=0;r<bt;r++)for(let o=0;o<tt;o++)(s>=1||ct(o,r,s))&&t.px(o,r,"#ffffff")}i(this.breadPix,5,4),rt(t,this.got+"/"+Vi,28,7,"#ffffff"),t.rect(27,17,62,5,"#15112b"),t.rect(28,18,60,3,"#4a4a78"),t.rect(28,18,Math.round(60*this.got/Vi),3,"#ffd23f");for(let s of Gi.slice(1))t.rect(28+Math.round(60*s.from/Vi),17,1,5,"#15112b");for(let s=0;s<this.maxLives;s++){let r=s===this.lives&&this.ouch>0;this.healed>0&&s===this.lives-1&&Math.floor(this.healed*8)%2||i(s<this.lives||r&&Math.floor(this.ouch*12)%2?this.lifeOn:this.lifeOff,tt-21-s*17+(r?Math.round(ur(-2,2)):0),6)}if(this.sign>0&&!this.card&&!this.won){let{name:s}=Gi[this.level],r=s.length*12+20,o=Math.round((tt-r)/2),a=Math.round(34-Math.max(0,1-(2.6-this.sign)*4,1-this.sign*4)*70);a>-26&&(t.rect(o-1,a-1,r+2,26,Ot),t.rect(o,a,r,24,"#f4f8ff"),t.rect(o+2,a+2,r-4,20,"#2856ac"),rt(t,s,tt/2,a+5,"#ffffff",{align:"center",scale:2,shadow:null}))}this.t<5&&!this.won&&!this.card&&rt(t,e?"TAP TO JUMP, TAP AGAIN IN THE AIR":"SPACE: JUMP, AND AGAIN IN THE AIR!",tt/2,204,"#ffffff",{align:"center"}),this.won?(rt(t,"CHALLENGE 2",tt/2,62,["#fff4f8","#ffd3e2","#ffa9c6","#ff7fa9","#ff5a90","#ec3b7c","#c4256a"],{align:"center",scale:3}),rt(t,"COMPLETE!",tt/2,88,["#f3fff0","#d2ffc9","#a5fb9f","#6ff07d","#3fd765","#22b455","#168a48"],{align:"center",scale:3}),mn(t,(this.won-3.6)/.7)):this.card||mn(t,1-this.t/.5),this.card&&this.howTo(t,e,i)}entrance(t,e){let{kind:i,t:s}=this.meet,[r,...o]=Vm[i],a=dr(Math.min(s/.3,(cf-s)/.3),0,1),c=Math.round(16*a);t.rect(0,0,tt,c,"#0e0b1c"),t.rect(0,bt-c,tt,c,"#0e0b1c"),s>.3&&rt(t,r,tt/2+Math.round((1-dr((s-.3)/.25,0,1))*260),24,["#fffbe0","#fff0b0","#ffe48a","#ffdc6e","#ffc84a","#f0a83a","#d98a2e"],{align:"center",scale:2}),a===1&&_i(t,{x:58,y:bt-32,w:268,compact:!0,lines:o,shown:Math.floor((s-.5)*45),t:this.t,carrot:!0})}signs(t){let e=(s,r,o,a)=>{let c=s.length*6+5;r=Math.round(dr(r-c/2,2,tt-c-2)),o=Math.round(o),t.rect(r-1,o-1,c+2,13,Ot),t.rect(r,o,c,11,a);for(let l=0;l<4;l++)t.rect(r+(c>>1)-3+l,o+11+l,7-l*2,1,a);rt(t,s,r+3,o+2,"#1b1030",{shadow:null})},i=Math.sin(this.t*7)*2;for(let s of this.things){let r=s.x-this.d;s.type==="folk"&&s.hit===void 0&&r>tt&&r<tt+95&&Math.floor(this.t*8)%2===0&&(t.rect(tt-13,Be-34,11,15,Ot),t.rect(tt-12,Be-33,9,13,hr),rt(t,"!",tt-10,Be-30,"#ffffff",{shadow:null})),s.snap>0&&e("SAY CHEESE!",r,Be-92+i,"#ffffff"),!(!s.tag||r>tt-10||r<-30)&&(s.type==="bread"&&e(s.tag,r,s.y-30+i,af),s.type==="ice"&&e(s.tag,r+s.w/2,Be-26+i,"#c4efff"),s.type==="plat"&&e(s.tag,r+s.w/2,s.top-42+i,of),s.type==="folk"&&e(s.tag,r,Be-_o[s.kind].h-18+i,"#ff8a90"))}if(this.ouch>0){let s=this.ouch/1.2;if(s>.55)for(let a=0;a<bt;a++)for(let c=0;c<tt;c++){let l=Math.min(c,a,tt-1-c,bt-1-a);l<14&&(c+a)%2&&l<14*(s-.4)*2&&t.px(c,a,hr)}for(let a=0;a<3;a++){let c=this.ouch*9+a*Math.PI*2/3,[l,f]=[Math.round(this.gx+Math.cos(c)*14),Math.round(this.y-47+Math.sin(c)*4)];t.rect(l-2,f,5,1,"#ffe36b"),t.rect(l,f-2,1,5,"#ffe36b")}let r=Math.round((1-s)*14),o=(this.bubble?Be-this.bubble.k.h-60:Math.round(this.y)-66)-r;rt(t,"-1",Math.round(this.gx)-24,o,hr,{scale:2});for(let a=0;a<this.lifeOn.h;a++)for(let c=0;c<this.lifeOn.w;c++){let l=this.lifeOn.d[a*this.lifeOn.w+c],[f,h]=[Math.round(this.gx)+3+c,o+a];l&&h>=0&&(t.d[h*tt+f]=l)}}if(this.bubble){let{o:s,k:r,s:o}=this.bubble,a=o.length*6+9,c=dr(s.x-this.d,a/2+3,tt-a/2-3),[l,f]=[Math.round(c-a/2),Be-r.h-38];t.rect(l-1,f+1,a+2,15,Ot),t.rect(l+1,f-1,a-2,19,Ot),t.rect(l,f+1,a,15,"#ffffff"),t.rect(l+1,f,a-2,17,"#ffffff");for(let h=0;h<6;h++)t.rect(Math.round(c)-1,f+17+h,8-h,1,Ot),t.rect(Math.round(c),f+17+h,6-h,1,"#ffffff");rt(t,o,l+5,f+5,"#b3202e",{shadow:null})}}howTo(t,e,i){let[s,r,o,a]=[22,34,340,142];for(let f=0;f<a;f++)for(let h=0;h<o;h++){let u=Math.min(h,f,o-1-h,a-1-f);t.px(s+h,r+f,u===0?Ot:u===1?"#fff6df":"#241d46")}rt(t,"HOW TO SURVIVE GRAN VIA",tt/2,r+9,"#ffe36b",{align:"center"});let c=f=>({w:f.image.width,h:f.image.height,d:new Uint32Array(f.image.data.buffer)});[[af,"GRAB","GOLD EDGE",this.breadPix],[of,"JUMP ON","GREEN TOP",c(this.platTex.shelter)],[hr,"AVOID","RED EDGE",c(this.tex.walker[0][1])]].forEach(([f,h,u,d],m)=>{let x=s+60+m*110;t.rect(x-49,r+23,98,82,f),t.rect(x-48,r+24,96,80,"#4b3f78"),t.rect(x-48,r+24,96,13,f),rt(t,h,x,r+27,"#1b1030",{align:"center",shadow:null}),i(d,Math.round(x-d.w/2),Math.round(r+65-d.h/2)),rt(t,u,x,r+94,f,{align:"center"})}),rt(t,e?"TAP: JUMP   TAP AGAIN IN THE AIR: DOUBLE JUMP":"SPACE: JUMP   AGAIN IN THE AIR: DOUBLE JUMP",tt/2,r+112,"#ffffff",{align:"center"}),Math.floor(performance.now()/450)%2&&rt(t,e?"TAP TO START":"PRESS SPACE OR CLICK TO START",tt/2,r+127,"#7af0b0",{align:"center"})}}});var Q2={};function yn(n){S.mode=n,S.modeT=0,dm(n!=="pause"&&n!=="over"&&n!=="intro"&&n!=="ending"),Xi.show(n==="intro"||n==="ending"),qi.show(n==="dress"),De.show(La()),Si.show(n==="summer"||n==="win"),pm(n==="summer"||n==="win"?"festival":"main"),um(n==="run"?152:132),uf.renderOrder=La()||n==="summer"||n==="win"||n==="dress"||n==="intro"||n==="ending"?48:30}function og(){Si.build(),Si.reset(S.outfit),S.particles=[],yn("summer"),mm()}function ag(){Si.build(),Xi.reset("ending",{outfit:S.outfit,farts:S.farts}),S.particles=[],yn("ending")}function lg(){for(let n of S.hearts)pe.remove(n.m);for(let n of S.arrows)pe.remove(n.m);Object.assign(S,{hearts:[],arrows:[],popups:[]})}function N2(){lg(),de.reset(),Object.assign(S,{fresh:!1,brief:0,cheer:0,clear:0,warn:0,camX:0,scene:{line:-1,s:0}}),Object.assign(S.girl,{x:-20,y:Os,vy:0,air:!1,face:1,charging:!1,charge:0}),S.carrot.x=-50,yn("arrive")}function Ju(){return S.scene.s*cg>=Zu[S.scene.line].join("").length}function fg(){if(Wt.touch&&Wt.mx>Xe-44&&Wt.my<18)return Us();S.scene.line<0||(Ju()?++S.scene.line>=Zu.length?Us():S.scene.s=0:S.scene.s=99)}function D2(){let n=S.girl,t=S.scene;t.s+=te,n.face=1,n.run=S.mode==="leave"||t.line<0,n.run&&(n.x+=(S.mode==="leave"?105:72)*te,n.phase+=te*11),S.mode==="arrive"&&t.line<0&&n.x>=vn/2&&Object.assign(t,{line:0,s:0}),S.mode==="arrive"&&t.line>=0&&!Ju()&&Math.floor(t.s*12)>Math.floor((t.s-te)*12)&&_n.type(),S.mode==="leave"&&n.x>vn+60&&Ku()}function Ku(){S.part=2,S.particles=[],De.beginScene(S.outfit),yn("metro")}function Da(){S.particles=[],S.popups=[],De.beginRun(S.outfit),yn("run")}function O2(){S.total+=Vi*20,ag()}function $u(){Object.assign(S,{part:1,fresh:!0,q:0,tries:0,total:0,farts:0,popped:0,shots:0,goodShots:0,maxCombo:0})}function U2(){$u(),Xi.reset(),S.particles=[],yn("intro")}function pf(){qi.reset(),S.particles=[],yn("dress")}function hg(){S.outfit=mi[qi.worn],S.fresh?N2():Us()}function dg(){ug()&&(S.hold=!1,S.warn=.2)}function Us(){if(S.part===2)return Da();S.fresh=!1;for(let n of S.hearts)pe.remove(n.m);for(let n of S.arrows)pe.remove(n.m);Object.assign(S,{score:0,onions:0,combo:0,clear:0,warn:0,sinceGold:4,sinceRainbow:0,spawnT:0,time:Xl(S.q,S.tries),hearts:[],arrows:[],popups:[],brief:qu,cheer:0,hold:!1}),de.reset(),Object.assign(S.girl,{x:vn/2,y:Os,vy:0,air:!1,charging:!1,charge:0}),yn("play")}function ju(n,t){let e=Ia[n],i=Math.random()<.5?1:-1,s={kind:n,k:e,dir:i,x:t??(i>0?-20:vn+20),base:Wi(34,128),y:80,phase:Wi(0,6),speed:e.speed*Wi(.8,1.2)*(1+.12*S.q),flap:Wi(0,3),m:pe.sprite($m[n][0],ia,Dl,15)};S.hearts.push(s)}function F2(){let n=Math.random();return S.hearts.filter(e=>e.kind==="onion").length<F0(S.q,S.tries)&&n<.3?"onion":(S.sinceGold++,S.sinceRainbow++,S.sinceRainbow>12&&Math.random()<.12?(S.sinceRainbow=0,"rainbow"):Math.random()<.09||S.sinceGold>9?(S.sinceGold=0,"gold"):Math.random()<.3+S.q*.1?"blue":"pink")}function B2(){let n=S.mode==="play";S.spawnT-=te;let t=n?8+S.q*2:6;S.spawnT<=0&&S.hearts.length<t&&(ju(n?F2():"pink"),S.spawnT=n?.55-S.q*.08:.9),S.hearts=S.hearts.filter(e=>{e.phase+=e.k.rate*te,e.x+=e.dir*e.speed*te,e.y=e.base+Math.sin(e.phase)*e.k.sway,e.flap+=te*(e.kind==="gold"||e.kind==="rainbow"?16:9),(e.kind==="gold"||e.kind==="rainbow")&&Math.random()<.25&&Fn(e.x,e.y,e.k.colors,1,12);let i=e.dead||e.x<-45||e.x>vn+45;return i&&pe.remove(e.m),!i})}function k2(){let n=S.girl;if(!n.charging)return;n.charging=!1;let t=mg(),e=pg();S.arrows.push({...e,vx:Math.cos(n.aim)*t*n.face,vy:Math.sin(n.aim)*t,hits:0,stuck:0,m:pe.sprite(jm[0],tr,tr,18)}),S.shots++,n.recoil=1,_n.shoot(n.charge),n.charge=0}function H2(n){let t=n.kind==="onion"?9:2;return n.x>S.camX+t&&n.x<S.camX+Xe-t}function z2(n,t,e,i,s,r){let o=s-e,a=r-i,c=Na(((n-e)*o+(t-i)*a)/(o*o+a*a||1),0,1);return Math.hypot(n-e-o*c,t-i-a*c)}function G2(){S.arrows=S.arrows.filter(n=>{if(n.stuck)return n.stuck-=te,n.stuck<=0&&pe.remove(n.m),n.stuck>0;n.vy+=mr.arrowGravity*te,n.x+=n.vx*te,n.y+=n.vy*te,n.angle=Math.atan2(n.vy,n.vx);let t=Math.cos(n.angle),e=Math.sin(n.angle);for(let r of S.hearts)r.dead||S.mode!=="play"||!H2(r)||z2(r.x,r.y,n.x-n.vx*te,n.y-n.vy*te,n.x+t*10,n.y+e*10)<9&&V2(r,n);Math.random()<.4&&Fn(n.x-t*9,n.y-e*9,["#ffffff","#bff8ff"],1,6);let i=n.y+e*8>Os+2,s=n.x<-40||n.x>vn+40;return i||s?(n.hits===0&&S.mode==="play"&&(S.combo=0),i?(n.stuck=1.6,_n.thud(),Fn(n.x+t*8,Os,["#a5ab48","#7a8f3e"],5,40),!0):(pe.remove(n.m),!1)):!0})}function V2(n,t){n.dead=!0;let{k:e}=n;if(e.time&&(S.time=Na(S.time+e.time,0,99)),n.kind==="onion"){if(t.hits++,Fn(n.x,n.y,e.colors,40,130),S.clear>0||de.active||t.oniony)return;t.oniony=!0,S.combo=0,S.onions++,S.farts++,S.brief=0,S.shake=S.onions===1?.15:.4,S.onions===1?(S.warn=df,S.hold=!0,Object.assign(S.girl,{charging:!1,charge:0})):(S.warn=0,Object.assign(S.girl,{charging:!1,charge:0})),de.start(S.carrot,S.onions);return}t.good||(t.good=!0,S.goodShots++),t.hits++,S.combo++,S.maxCombo=Math.max(S.maxCombo,S.combo);let i=Math.min(8,1+Math.floor(S.combo/3))*(t.hits>1?2:1),s=e.points*i;S.score+=s,S.popped++,Fn(n.x,n.y,e.colors,18,80),Ca(n.x,n.y,"+"+s,{pink:"#ffb3cc",blue:"#8fdcff",gold:"#ffe36b",rainbow:"#ffffff"}[n.kind]),e.time?Ca(n.x,n.y-10,"+5 SEC","#ffe36b"):t.hits>1&&Ca(n.x,n.y-10,"PIERCE X2","#8af5ff"),n.kind==="rainbow"&&(Ca(n.x,n.y-10,"RAINBOW!","#5fdc6a"),Fn(n.x,n.y,e.colors,30,140)),n.kind==="gold"||n.kind==="rainbow"?_n.gold():_n.hit(S.combo),S.score>=Mi[S.q].goal&&S.clear<=0&&W2()}function W2(){S.clear=3,S.warn=0,S.cheer=3,S.brief=0,_n.level(),Fn(S.carrot.x,S.carrot.y-22,["#5fe06a","#ff4fc0","#ffe36b","#ffffff"],40,150);for(let n of S.hearts)n.kind==="onion"&&!n.dead&&(n.dead=!0,Fn(n.x,n.y,[...n.k.colors,"#ffe36b"],14,80))}function X2(){if(S.total+=S.score,S.tries=0,S.q===Mi.length-1)return lg(),S.scene={line:-1,s:0},yn("leave");S.q++,Us()}function Vu(n){S.why=n,S.tries++,Object.assign(S.girl,{charging:!1,charge:0}),yn("over"),_n.over()}function q2(){let n=S.carrot,t=Na(S.girl.x-S.girl.face*27,14,vn-14);n.x+=(t-n.x)*.07,n.y=Os-3-Math.abs(Math.sin(S.t*(S.cheer>0?9:3)))*(S.cheer>0?16:4),S.brief=Math.max(0,S.brief-te),S.warn=Math.max(S.hold?.2:0,S.warn-te),S.cheer=Math.max(0,S.cheer-te)}function Fn(n,t,e,i,s){for(let r=0;r<i&&S.particles.length<rg;r++){let o=Wi(0,Math.PI*2),a=Wi(.3,1)*s;S.particles.push({x:n,y:t,vx:Math.cos(o)*a,vy:Math.sin(o)*a-s*.3,life:Wi(.25,.7),c:Xh(e[Math.floor(Math.random()*e.length)])})}}function Y2(){let n=S.girl;n.run=!1;let e=Wt.mx+S.camX-n.x;de.active?n.face=S.carrot.x>n.x?1:-1:S.mode!=="over"&&Math.abs(e)>4&&(n.face=e>0?1:-1),n.aim=Na(Math.atan2(Wt.my-(n.y-Bl),Math.abs(e)),-1.5,.6),S.mode==="over"&&(n.aim=.5),n.charging&&(n.charge=Math.min(1,n.charge+te/mr.chargeTime)),n.recoil=Math.max(0,n.recoil-te*6)}function gg(){if(S.t+=te,S.modeT+=te,S.mode==="pause")return;S.mode==="dress"&&qi.update(te),(S.mode==="intro"||S.mode==="ending")&&(Xi.update(te),Xi.done&&(S.mode==="intro"?pf():og())),(S.mode==="metro"||S.mode==="run")&&(De.update(te,Wt),De.scene?.done?Da():De.over>1.1?Vu("street"):De.won>4.4&&O2()),(S.mode==="summer"||S.mode==="win")&&(Si.update(te),Si.done&&S.mode==="summer"&&yn("win"));let n=S.mode==="arrive"||S.mode==="leave";n?D2():Y2();let t=de.active;de.update(te),La()||S.mode==="summer"||S.mode==="win"||t||(!n&&!S.hold&&B2(),S.hold||G2(),q2()),S.particles=S.particles.filter(s=>(s.life-=te,s.vy+=130*te,s.x+=s.vx*te,s.y+=s.vy*te,s.life>0)),S.popups=S.popups.filter(s=>(s.y-=22*te,(s.t-=te)>0)),S.shake=Math.max(0,S.shake-te);let e=Na(S.girl.x-Xe/2,0,vn-Xe);if(S.camX+=(e-S.camX)*.08,S.mode!=="play")return;if(t){!de.active&&S.onions>=au&&Vu("onions");return}if(S.clear>0){S.clear-=te,S.clear<=0&&X2();return}if(S.hold)return;let i=Math.ceil(S.time);S.brief<1.5&&(S.time-=te),Math.ceil(S.time)<i&&S.time<10&&S.time>0&&_n.tick(),S.time<=0&&(S.time=0,Vu("time"))}function Xu(n,t,e,i){for(let s=0;s<i;s++)for(let r=0;r<e;r++){let o=r===0||s===0||r===e-1||s===i-1,a=r===1||s===1||r===e-2||s===i-2;Et.px(n+r,t+s,o?"#15112b":a?"#f7efe0":ct(r,s,s/i)?"#2a2560":"#3d3a86")}}function Z2(){for(let[n,[t,e,i,s]]of Object.entries(Qu)){for(let c=0;c<s;c++)for(let l=0;l<i;l++){let f=Math.min(l,i-1-l)+Math.min(c,s-1-c);if(f<3)continue;l===0||c===0||l===i-1||c===s-1||f===3?Et.px(t+l,e+c,"#ffffff"):(l+c)%2&&Et.px(t+l,e+c,"#1a1433")}let[r,o]=[t+(i>>1),e+(s>>1)],a="#ffffff";if(n==="pause")Et.rect(r-4,o-4,3,9,a),Et.rect(r+2,o-4,3,9,a);else{Et.rect(r-6,o-2,3,5,a);for(let c=0;c<4;c++)Et.rect(r-3+c,o-2-c,1,5+c*2,a);if(fs)for(let c=0;c<5;c++)Et.px(r+3+c,o-2+c,"#ff5a5a"),Et.px(r+7-c,o-2+c,"#ff5a5a");else Et.rect(r+3,o-1,1,3,a),Et.rect(r+5,o-3,1,7,a)}}}function J2(){Et.clear();let n=Xe/2;for(let i of S.popups)rt(Et,i.s,Math.round(i.x-S.camX),Math.round(i.y-12),i.c,{align:"center"});if((S.mode==="play"||S.mode==="pause"&&S.part===1)&&!de.active){rt(Et,"SCORE",8,7,"#ffd23f");let{goal:i}=Mi[S.q];rt(Et,S.score+"/"+i,8,17,"#ffffff"),Et.rect(7,28,82,6,"#15112b"),Et.rect(8,29,80,4,"#4a4a78"),Et.rect(8,29,Math.round(80*Math.min(1,S.score/i)),4,S.score>=i?"#ffd23f":"#6ff07d"),rt(Et,"ONIONS",Xe-8,7,"#f79ac4",{align:"right"});for(let o=0;o<au;o++)Wh(Et,Xe-36+o*10,18,o<S.onions);let s=S.time<10&&Math.floor(S.t*4)%2;rt(Et,String(Math.ceil(S.time)),n,6,s?"#ff5a5a":"#ffffff",{align:"center",scale:2}),rt(Et,"QUEST "+(S.q+1)+" OF "+Mi.length,n,25,"#a5fb9f",{align:"center"}),S.combo>1&&rt(Et,S.combo+" COMBO X"+Math.min(8,1+Math.floor(S.combo/3)),8,39,"#8af5ff");let r=S.girl;if(r.charging){let o=pg(),a=mg();for(let f=2;f<15;f++){let h=f*.045,u=o.x+Math.cos(r.aim)*a*r.face*h-S.camX,d=o.y+Math.sin(r.aim)*a*h+mr.arrowGravity*h*h/2;Et.rect(Math.round(u),Math.round(d),2,2,f%2?"#ffffff":"#8af5ff")}let c=Math.round(r.x-S.camX)-13,l=Math.round(r.y)-58;Et.rect(c,l,26,5,"#15112b"),Et.rect(c+1,l+1,24,3,"#4a4a78"),Et.rect(c+1,l+1,Math.round(24*r.charge),3,r.charge>=1?"#ffd23f":"#6ff07d")}}if(S.mode==="play"&&S.brief>0){let i=Math.min(1,(qu-S.brief)*5,S.brief*5);_i(Et,{x:36,y:Math.round(pr+12-i*41),w:312,compact:!0,lines:B0(S.q,S.tries),shown:Math.floor((qu-S.brief)*40),t:S.t,carrot:!0}),i>=1&&P2.forEach(([s,r],o)=>{let a=67+o*66;for(let c=0;c<s.h;c++)for(let l=0;l<s.w;l++){let f=s.d[c*s.w+l];f&&(Et.d[(50+c)*Xe+a+l]=f)}rt(Et,Ia[r].points,a+19,53,"#ffffff"),Ia[r].time&&rt(Et,"+"+Ia[r].time+" SEC",a+7,66,"#ffe36b",{align:"center"})})}if(S.mode==="play"&&S.warn>0&&!de.active){if(S.hold)for(let s=0;s<pr;s+=2)for(let r=s/2%2;r<Xe;r+=2)Et.px(r,s,"#1a1433");ug()&&Math.floor(S.t*2.5)%3&&rt(Et,(Wt.touch?"TAP":"CLICK")+" TO CONTINUE",n,56,"#ffe36b",{align:"center"});let i=Math.min(1,(df-S.warn)*6,S.warn*6);_i(Et,{x:36,y:Math.round(pr+12-i*41),w:312,compact:!0,lines:["OOPS! THAT WAS AN ONION...","TWO MORE AND I AM NOT RESPONSIBLE!"],shown:Math.floor((df-S.warn)*55),t:S.t,carrot:!0,ill:de.ill,face:de.face})}S.mode==="play"&&S.clear>0&&(rt(Et,"QUEST "+(S.q+1),n,62,Ra,{align:"center",scale:3}),rt(Et,"COMPLETE!",n,88,Wu,{align:"center",scale:3})),de.hud(Et,Math.round(S.camX));let t=Math.floor(S.t*2)%2===0,e=(i,s,r,o="#ffffff")=>{rt(Et,i,n-84,r,"#c9cdf2"),rt(Et,s,n+84,r,o,{align:"right"})};if(S.mode==="title"){let i=34+Math.round(Math.sin(S.t*2)*2);rt(Et,$h[0],n,i,Ra,{align:"center",scale:4}),rt(Et,$h[1],n,i+34,Wu,{align:"center",scale:4}),t&&rt(Et,Wt.touch?"TAP TO START":"CLICK TO START",n,112,"#ffffff",{align:"center"}),rt(Et,Wt.touch?"HOLD AND DRAG TO AIM, LET GO TO SHOOT":"HOLD TO DRAW, RELEASE TO SHOOT",n,194,"#ffffff",{align:"center"}),iu&&rt(Et,"FULL SCREEN: SHARE, THEN ADD TO HOME SCREEN",n,205,"#d2f58a",{align:"center"}),Wt.touch||rt(Et,"P PAUSE  M MUTE",n,205,"#d2f58a",{align:"center"})}if(La()&&De.hud(Et,Wt.touch),S.mode==="summer"&&Si.hud(Et,Wt.touch),S.mode==="arrive"&&(S.scene.line<0?(Et.rect(0,0,Xe,10,"#0e0b1c"),Et.rect(0,pr-6,Xe,6,"#0e0b1c")):_i(Et,{x:58,y:5,w:268,lines:Zu[S.scene.line],shown:Math.floor(S.scene.s*cg),t:S.t,carrot:!0,more:!0}),rt(Et,Wt.touch?"SKIP":"ESC SKIP",Xe-6,6,"#d9d3dc",{align:"right"}),mn(Et,1-S.modeT/.8)),S.mode==="leave"&&(rt(Et,"CHALLENGE 1",n,62,Ra,{align:"center",scale:3}),rt(Et,"COMPLETE!",n,88,Wu,{align:"center",scale:3}),mn(Et,(S.girl.x-vn-5)/50)),S.mode==="dress"&&qi.hud(Et,Wt.touch),(S.mode==="intro"||S.mode==="ending")&&Xi.hud(Et,Wt.touch),S.mode==="pause"&&(Xu(n-70,80,140,46),rt(Et,"PAUSED",n,88,"#ffffff",{align:"center",scale:2}),rt(Et,Wt.touch?"TAP TO RESUME":"CLICK TO RESUME",n,110,"#d2f58a",{align:"center"})),S.mode==="over"){let i=S.why==="onions",s=S.part===2;Xu(n-100,22,200,119),rt(Et,s?"WHAT A CROWD!":i?"TOO MANY ONIONS!":"TIME'S UP!",n,31,Ra,{align:"center",scale:2}),s?e("PANETTONES",De.got+" OF "+Vi,56,"#ffd23f"):(e("SCORE",S.score+" OF "+Mi[S.q].goal,56,"#ffd23f"),e("ONIONS HIT",S.onions,68)),rt(Et,s?"GRAN VIA IN DECEMBER, EH?":i?"HIS TUMMY NEEDS A MOMENT.":"SO CLOSE! TRY AGAIN!",n,84,"#ffffff",{align:"center"}),rt(Et,s?"KEEP "+Math.floor(De.got/2)+", AND TWO EXTRA LIVES":"NEXT TRY: "+Xl(S.q,S.tries)+" SEC"+(S.q>0&&S.tries<=S.q?", FEWER ONIONS":""),n,96,"#8af5ff",{align:"center"}),S.modeT>1&&t&&rt(Et,(Wt.touch?"TAP":"CLICK")+(s?" TO TRY AGAIN":" TO RETRY QUEST "+(S.q+1)),n,114,"#d2f58a",{align:"center"}),S.modeT>1&&rt(Et,Wt.touch?"CHANGE OUTFIT":"CHANGE OUTFIT: O",n,128,xg()?"#ffe36b":"#ffa9c6",{align:"center"})}if(S.mode==="win"){Xu(n-100,22,200,119),rt(Et,"THIS CHRISTMAS",n,31,Ra,{align:"center",scale:2});let i=(s,r,o,a)=>{rt(Et,s,n-72,o,a,{align:"right"}),rt(Et,r,n-64,o,"#ffffff")};i(Vi,"PANETTONES",53,"#ffd23f"),i(1,"BOYFRIEND WHO LOVES YOU",67,"#ff8fb4"),i(1,"FESTIVAL TO DANCE AT",81,"#8af5ff"),i(S.farts,S.farts===1?"CARROT FART":"CARROT FARTS",95,"#c3e05c"),rt(Et,S.farts?"NOBODY IS PERFECT.":"A TRUE CHRISTMAS MIRACLE!",n,109,"#c9cdf2",{align:"center"}),S.modeT>2&&t&&rt(Et,(Wt.touch?"TAP":"CLICK")+" TO LIVE IT AGAIN",n,125,"#d2f58a",{align:"center"})}_g()?Z2():fs&&rt(Et,"MUTE",Xe-8,31,"#c9cdf2",{align:"right"}),sg.needsUpdate=!0}function Mg(){let n=S.girl,t=Math.round(S.camX)+(S.shake>0?Math.round(Wi(-2,2)):0),e=S.shake>0?Math.round(Wi(-2,2)):0;for(let d of I2)Ct(d.m,-t*d.factor,d.y);let i=(S.t*5+t*.08)%sa;Ct(R2,-i,0),Ct(C2,sa-i,0);for(let d of S.hearts)d.m.material.map=$m[d.kind][[0,1,2,1][Math.floor(d.flap)%4]],Ct(d.m,d.x-t-16,d.y-e-9);for(let d of S.arrows){let m=Math.round((d.angle??0)/(Math.PI*2)*er);d.m.material.map=jm[(m+er)%er],d.m.visible=d.stuck===0||d.stuck>.5||Math.floor(d.stuck*16)%2===0,Ct(d.m,d.x-t-13,d.y-e-13)}let s=null;if(de.active&&de.t>de.at.zoom&&(s=de.farting?[-.95,3.9]:[.9,2.1]),S.mode==="arrive"||S.mode==="leave"){let d=n.run?Math.sin(n.phase)*.5:0;s=[1.3+d,1.85+d]}xi(tg,{arms:s,t:S.t,aim:n.aim,pull:n.charging?.25+n.charge*.75:0,run:n.run&&!n.air,phase:n.phase,air:n.air,vy:n.vy,outfit:S.outfit,blink:S.t%3.4<.12||S.mode==="over"||de.farting}),eg.needsUpdate=!0,io(qm,n.face<0),Ct(qm,n.x-t-36-n.face*Math.round(n.recoil*2),n.y-e-Pe),Gu.visible=S.mode!=="title",Ui(ng,{t:S.t,talk:S.brief>.5||S.mode==="arrive"&&S.scene.line>=0&&!Ju(),cheer:S.cheer>0,ill:de.ill,face:de.face}),ig.needsUpdate=!0;let[r,o,a,c]=de.pose(),[l,f]=[Math.round(Fe*a),Math.round(Ze*c)];Gu.scale.set(l,f,1),Ct(Gu,S.carrot.x-t-l/2+r,S.carrot.y-e-f+1+o),de.render(t),de.view(t),Ct(L2,n.x-t-13,Os-2);let h=uf.geometry.attributes.position,u=uf.geometry.attributes.color;S.particles.forEach((d,m)=>{h.setXYZ(m,Math.round(d.x-t),Math.round(d.y-e),0),u.setXYZ(m,...d.c)}),h.needsUpdate=u.needsUpdate=!0,uf.geometry.setDrawRange(0,S.particles.length),S.mode==="dress"&&qi.render(),La()&&De.render(),(S.mode==="summer"||S.mode==="win")&&Si.render(),(S.mode==="intro"||S.mode==="ending")&&Xi.render(),Ym.visible=!Wt.touch&&!de.active,Ct(Ym,Wt.mx-7,Wt.my-7),J2(),pe.render()}function td(n){[Wt.mx,Wt.my]=pe.locate(n),Wt.touch=n.pointerType!=="mouse"}function $2(n){if(n.pointerType==="mouse"||(Wt.touch=!0,!_g()))return!1;let[t,e]=pe.locate(n),i=K2(t,e,Object.keys(Qu));return i&&(i==="pause"?nd():vu()),!!i}function j2(n){n.pointerType==="mouse"||!/Android/.test(navigator.userAgent)||document.fullscreenElement||document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>screen.orientation.lock("landscape")).catch(()=>{})}function Yu(n=location.hash.slice(-1)){if(!["2","3","4"].includes(n))return U2();$u(),{2:Ku,3:ag,4:og}[n]()}function vg(){$u(),pf()}function nd(){S.girl.charging=!1,S.girl.charge=0,S.resume=S.mode,yn("pause")}function yg(){Wt.left=Wt.right=Wt.jump=!1,(S.mode==="play"||S.mode==="run")&&nd()}function Sg(n){for(hf=Math.min(.1,hf+(n-Zm)/1e3),Zm=n,requestAnimationFrame(Sg);hf>=te;)hf-=te,Jm(gg);Jm(Mg)}function Jm(n){try{n()}catch(t){console.error(t)}}var Xe,pr,vn,Os,te,df,qu,mr,Ia,pe,Wi,Na,ff,Mo,Pa,Km,R2,C2,I2,$m,P2,jm,Qm,L2,tg,eg,qm,ng,ig,Gu,Et,sg,Ym,rg,uf,S,Wt,La,qi,Xi,de,Si,De,Zu,cg,ug,pg,mg,Ca,Ra,Wu,xg,Qu,_g,ed,K2,vo,Zm,hf,bg=ge(()=>{Ve();Dn();sr();Ln();nu();U0();ma();da();k0();z0();Jn();jh();_m();Xm();rr();yu();({VIEW_W:Xe,VIEW_H:pr,WORLD_W:vn,GROUND:Os}=qh),te=1/60,df=3.2,qu=5,mr={arrowGravity:170,arrowMin:170,arrowMax:430,chargeTime:.55},Ia={pink:{points:10,speed:34,sway:14,rate:1.7,colors:["#ff4f86","#ffe3ee","#ff8fb4"]},blue:{points:25,speed:58,sway:24,rate:3.2,colors:["#4fc3ff","#e6fbff","#2f86e0"]},gold:{points:50,speed:92,sway:10,rate:5,time:5,colors:["#ffd23f","#fffbe0","#ff9d3a"]},rainbow:{points:100,speed:74,sway:30,rate:3.6,colors:["#ff4f6e","#ffd23f","#5fdc6a","#3fb4ff","#8a5cf0"]},onion:{points:0,speed:38,sway:18,rate:1.3,colors:["#8e2560","#dd8ab4","#ffe3f0"]}},pe=new zl(document.getElementById("game")),Wi=(n,t)=>n+Math.random()*(t-n),Na=(n,t,e)=>Math.max(t,Math.min(e,n)),ff=n=>Xe+Math.ceil((vn-Xe)*n),Mo=(n,t,e,i=0)=>({m:pe.sprite(n.texture(),n.w,n.h,t),factor:e,y:i});Mo(kl(),0,0);Pa=b0(sa),Km=Pa.texture(),R2=pe.sprite(Km,Pa.w,Pa.h,1),C2=pe.sprite(Km,Pa.w,Pa.h,1),I2=[Mo(Hl(ff(.12)),2,.12),Mo(w0(ff(.35)),3,.35),Mo(E0(ff(.6)),4,.6),Mo(R0(vn),5,1),Mo(C0(ff(1.4)),40,1.4,pr-30)],$m=Object.fromEntries(Object.keys(Ia).map(n=>[n,zh(n)])),P2=["pink","blue","gold","rainbow"].map(n=>[Ts(n),n]),jm=Gh(),Qm=new ot(26,5);for(let n=0;n<5;n++)for(let t=0;t<26;t++)((t-12.5)/13)**2+((n-2)/2.5)**2<1&&ct(t,n,.6)&&Qm.px(t,n,"#3a4a2a");L2=pe.sprite(Qm.texture(),26,5,9),tg=new ot($e,Ye),eg=tg.texture(),qm=pe.sprite(eg,$e,Ye,20),ng=new ot(Fe,Ze),ig=ng.texture(),Gu=pe.sprite(ig,Fe,Ze,19),Et=new ot(Xe,pr),sg=Et.texture();pe.overlay=pe.sprite(sg,Xe,pr,50);Ym=pe.sprite(Vh(),15,15,60),rg=400,uf=pe.points(rg,2,30),S={mode:"title",t:0,modeT:0,outfit:"puffer",part:1,fresh:!0,resume:"play",scene:{line:-1,s:0},q:0,tries:0,score:0,total:0,time:Mi[0].time,onions:0,farts:0,why:"time",clear:0,warn:0,sinceGold:0,sinceRainbow:0,popped:0,shots:0,goodShots:0,combo:0,maxCombo:0,spawnT:0,shake:0,brief:0,cheer:0,carrot:{x:vn/2-30,y:Os-6},camX:48,girl:{x:vn/2,y:Os,vy:0,face:1,aim:-.4,charge:0,charging:!1,phase:0,run:!1,air:!1,recoil:0},hearts:[],arrows:[],particles:[],popups:[]},Wt={left:!1,right:!1,jump:!1,mx:270,my:70,touch:ua},La=()=>["metro","run"].includes(S.mode)||S.part===2&&["over","pause"].includes(S.mode);qi=new Wl(pe,{sfx:_n,burst:(n,t,...e)=>Fn(n+S.camX,t,...e)}),Xi=new Gl(pe,{sfx:_n,burst:(n,t,...e)=>Fn(n+S.camX,t,...e)}),de=new Yl(pe,{sfx:_n,burst:(...n)=>Fn(...n)}),Si=new nf(pe,{sfx:_n,burst:(n,t,...e)=>Fn(n+S.camX,t,...e)});De=new lf(pe,{sfx:_n,burst:(n,t,...e)=>Fn(n+S.camX,t,...e),popup:(n,t,...e)=>Ca(n+S.camX,t,...e)}),Zu=[["ANA, THIS IS THE CERRO DEL TIO PIO.","BEST SUNSET IN MADRID!"],["CHALLENGE 1: SHOOT THE HEARTS!","REACH THE SCORE BEFORE","THE TIME RUNS OUT."],["AND WATCH OUT FOR RED ONIONS.","MY TUMMY IS IN YOUR HANDS."]],cg=36;ug=()=>S.hold&&df-S.warn>1.3;pg=()=>{let n=S.girl;return{x:n.x+n.face*(eu(n.aim)+Math.cos(n.aim)*ir),y:n.y-Bl+Math.sin(n.aim)*ir}},mg=()=>mr.arrowMin+(mr.arrowMax-mr.arrowMin)*S.girl.charge;Ca=(n,t,e,i)=>S.popups.push({x:n,y:t,s:e,c:i,t:.9});Ra=["#fff4f8","#ffd3e2","#ffa9c6","#ff7fa9","#ff5a90","#ec3b7c","#c4256a"],Wu=["#f3fff0","#d2ffc9","#a5fb9f","#6ff07d","#3fd765","#22b455","#168a48"],xg=()=>Math.abs(Wt.mx-Xe/2)<62&&Wt.my>=124&&Wt.my<141;Qu={pause:[98,4,24,20],sound:[128,4,24,20]},_g=()=>Wt.touch&&!de.active&&(S.mode==="play"||S.mode==="run"&&!De.card&&!De.meet&&!De.won&&!De.over);ed=null,K2=(n,t,e)=>e.find(i=>{let[s,r,o,a]=Qu[i];return n>s-4&&n<s+o+4&&t>r-4&&t<r+a+6});window.addEventListener("pointermove",n=>{n.pointerType!=="mouse"&&S.girl.charging&&n.pointerId!==ed||(td(n),S.mode==="dress"&&qi.hover(Wt.mx,Wt.my))});window.addEventListener("pointerdown",n=>{n.button>0||(fo(),!$2(n)&&(n.pointerType!=="mouse"&&S.mode==="play"&&S.girl.charging||(td(n),S.mode==="title"?Yu():S.mode==="intro"||S.mode==="ending"?Xi.press(Wt.mx,Wt.my):S.mode==="summer"?Si.press(Wt.mx,Wt.my):S.mode==="dress"?qi.press(Wt.mx,Wt.my,Wt.touch)&&hg():S.mode==="arrive"?fg():S.mode==="metro"&&Wt.touch&&Wt.mx>Xe-44&&Wt.my<18?Da():S.mode==="metro"||S.mode==="run"?De.press():S.mode==="pause"?yn(S.resume):S.mode==="over"?S.modeT>1&&(xg()?pf():Us()):S.mode==="win"?S.modeT>1&&vg():S.mode==="play"&&S.hold?dg():S.mode==="play"&&!de.active&&(S.girl.charging=!0,S.girl.charge=0,ed=n.pointerId))))});window.addEventListener("pointerup",n=>{n.button>0||(fo(),j2(n),!(n.pointerType!=="mouse"&&S.girl.charging&&n.pointerId!==ed)&&(td(n),S.mode==="play"&&k2(),S.mode==="run"&&De.release()))});window.addEventListener("pointercancel",n=>{S.girl.charging=!1,De.release()});for(let n of["gesturestart","touchmove"])document.addEventListener(n,t=>t.preventDefault(),{passive:!1});document.getElementById("turn")?.addEventListener("pointerdown",n=>{n.stopPropagation(),n.currentTarget.remove()});document.addEventListener("visibilitychange",()=>{document.hidden&&yg(),fm(document.hidden)});window.addEventListener("contextmenu",n=>n.preventDefault());vo={KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyW:"jump",ArrowUp:"jump",Space:"jump"};window.addEventListener("keydown",n=>{if(!(n.metaKey||n.ctrlKey||n.altKey)&&(vo[n.code]&&(Wt[vo[n.code]]=!0,n.preventDefault()),!n.repeat)){if(n.code==="KeyM"&&vu(),/^Digit[234]$/.test(n.code)&&S.mode==="title")return fo(),Yu(n.code[5]);if(n.code==="KeyP"||n.code==="Escape"){if(S.mode==="play"||S.mode==="run")return nd();if(S.mode==="pause")return yn(S.resume);if(n.code==="Escape"&&S.mode==="arrive")return Us();if(n.code==="Escape"&&S.mode==="metro")return Da()}if(n.code==="Enter"||vo[n.code]==="jump"){if(S.mode==="play"&&S.hold)return dg();if(S.mode==="arrive")return fg();if(S.mode==="metro"||S.mode==="run")return De.press()}if(S.mode==="intro"||S.mode==="ending")return Xi.key(n.code);if(S.mode==="summer")return Si.key(n.code);if(S.mode==="dress"){fo(),qi.key(n.code)&&hg();return}n.code==="KeyO"&&S.mode==="over"&&S.modeT>1&&pf(),(n.code==="Enter"||n.code==="Space")&&(S.mode==="title"||S.mode==="over"&&S.modeT>1)?(fo(),S.mode==="title"?Yu():Us()):(n.code==="Enter"||n.code==="Space")&&S.mode==="win"&&S.modeT>1&&vg()}});window.addEventListener("keyup",n=>{vo[n.code]&&(Wt[vo[n.code]]=!1),vo[n.code]==="jump"&&De.release()});window.addEventListener("blur",yg);for(let n=0;n<5;n++)ju("pink",Wi(40,vn-40));Zm=performance.now(),hf=0;requestAnimationFrame(Sg);window.heartArcher={G:S,input:Wt,TUNE:mr,update:gg,render:Mg,spawnHeart:ju,dress:qi,intro:Xi,fart:de,start:Us,street:De,openStreet:Ku,startRun:Da,summer:Si}});Kh();jh();var tu=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,Qh=tu||/Android/.test(navigator.userAgent),g0=navigator.standalone===!0||matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches,dy=["localhost","127.0.0.1",""].includes(location.hostname),x0=location.hash.slice(1),fa=null;addEventListener("beforeinstallprompt",n=>{n.preventDefault(),fa=n,dispatchEvent(new Event("can-install"))});var v0=0;async function _0(){try{let n=await fetch("./?t="+Math.random().toString(36).slice(2),{method:"HEAD",cache:"no-store"}),t=Date.parse(n.headers.get("date"));n.ok&&t&&(v0=Math.abs(t-Date.now())>9e4?t-Date.now():0)}catch{}}var Fl=()=>p0-(Date.now()+v0),py=`
#gate { position: fixed; inset: 0; z-index: 5; overflow-y: auto; touch-action: pan-y; background: linear-gradient(#120e2a, #2b1d5a 60%, #5a2f7e); color: #fff4f8; font: 500 17px/1.45 ui-rounded, 'SF Pro Rounded', system-ui, sans-serif; text-align: center; }
#gate main { position: relative; isolation: isolate; min-height: 100%; box-sizing: border-box; max-width: 440px; margin: auto; display: grid; align-content: center; justify-items: center; gap: 14px; padding: calc(16px + env(safe-area-inset-top)) 22px calc(28px + env(safe-area-inset-bottom)); }
#gate canvas { position: static; width: 96px; height: auto; cursor: auto; transform-origin: 50% 100%; animation: wiggle 3.4s ease-in-out infinite; }
#gate h1 { margin: 0; font-size: 28px; line-height: 1.2; font-weight: 800; text-wrap: balance; }
#gate p { margin: 0; color: #dcd8f5; text-wrap: balance; }
#gate .clock { display: flex; gap: 8px; }
#gate .clock div { min-width: 64px; padding: 10px 4px 8px; border-radius: 14px; background: #1a1338; }
#gate .clock b { display: block; font-size: 28px; line-height: 1.1; font-weight: 800; color: #ffe36b; font-variant-numeric: tabular-nums; }
#gate .clock span { font-size: 13px; color: #c9cdf2; }
#gate ol { margin: 0; padding: 0; list-style: none; display: grid; gap: 10px; width: 100%; text-align: left; counter-reset: s; }
#gate li { counter-increment: s; display: grid; grid-template-columns: 32px 1fr; gap: 12px; align-items: start; padding: 12px 14px; border-radius: 14px; background: #1a1338; }
#gate li::before { content: counter(s); display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: #ff7fa9; color: #2a0f24; font-weight: 800; }
#gate li small { display: block; font-size: 14px; color: #c9cdf2; }
#gate h2 { margin: 6px 0 0; font-size: 19px; line-height: 1.3; }
#gate .ok { padding: 14px 16px; border-radius: 14px; background: #1f5a43; color: #e9fff4; }
#gate li > div { grid-column: 1 / -1; }
#gate li u { text-decoration: none; color: #2a1c05; background: #ffd23f; box-shadow: 0 0 0 4px #ffd23f55; animation: press 1.6s ease-in-out infinite; }
#gate .bar { display: flex; gap: 6px; font-size: 13px; color: #fff4f8; }
#gate .bar em { display: grid; place-items: center; width: 38px; height: 38px; flex: none; border-radius: 19px; background: #3b3266; font-style: normal; }
#gate .bar .wide { flex: 1; grid-template-columns: 38px 1fr 24px; min-width: 0; overflow: visible; }
#gate .bar u { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 17px; }
#gate .menu { padding: 6px; border-radius: 14px; background: #3b3266; font-size: 15px; }
#gate .menu > * { display: flex; align-items: center; gap: 10px; margin: 0; padding: 8px 10px; border-radius: 10px; }
#gate .menu u { font-weight: 700; }
#gate .app { display: grid; justify-items: center; gap: 5px; font-size: 13px; color: #fff4f8; }
#gate .app img { width: 60px; height: 60px; border-radius: 14px; box-shadow: 0 0 0 4px #ffd23f; }
@keyframes press { 50% { box-shadow: 0 0 0 8px #ffd23f22; } }
#gate svg { width: 18px; height: 20px; vertical-align: -3px; }
#gate button, #gate a { box-sizing: border-box; width: 100%; padding: 15px 18px; border: 0; border-radius: 16px; background: #ffd23f; color: #2a1c05; font: inherit; font-weight: 800; text-decoration: none; cursor: pointer; }
#gate a { background: #3a2c78; color: #fff4f8; }
#gate :focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
#gate i { position: absolute; top: -8px; width: 5px; height: 5px; background: #fff; opacity: .7; pointer-events: none; z-index: -1; animation: snow linear infinite; }
@keyframes snow { to { transform: translate(24px, 105vh); } }
@keyframes wiggle { 0%, 78%, 100% { transform: none; } 82%, 90% { transform: rotate(-5deg); } 86%, 94% { transform: rotate(5deg); } }
@media (prefers-reduced-motion: reduce) { #gate canvas, #gate i, #gate li u { animation: none; } }
@media (orientation: landscape) and (max-height: 500px) { #gate main { align-content: start; } }
`,la=n=>`<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${n}"/></svg>`,Qr={back:la("M12 4 6 10l6 6"),menu:la("M3 5h14M3 10h14M3 15h9"),tabs:la("M7 7h10v10H7zM4 13H3V3h10v1"),mark:la("M5 3h10v14l-5-4-5 4z"),plus:la("M3 3h14v14H3zM10 7v6M7 10h6")},M0='<svg viewBox="0 0 18 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12V2M5.5 5 9 1.6 12.5 5M5 8H3v10.5h12V8h-2"/></svg>';async function y0(){if(x0.startsWith("peek")||dy&&x0!=="gate"||((Fl()>0||Math.abs(Fl())<864e5)&&await Promise.race([_0(),new Promise(f=>setTimeout(f,2500))]),Fl()<=0))return;let n=document.createElement("div");n.id="gate",n.innerHTML=`<style>${py}</style><main><canvas width="${$r}" height="${jr}" aria-hidden="true"></canvas>
    <h1>Ana, there's a present here for you</h1><p>It opens on Christmas Eve at 20:00. No peeking!</p>
    <div class="clock" role="timer" aria-live="off"></div><section style="display:grid;gap:12px;width:100%"></section></main>`,document.body.append(n);let t=n.querySelector("canvas").getContext("2d"),e=ca();t.putImageData(new ImageData(new Uint8ClampedArray(e.d.buffer.slice(0)),$r,jr),0,0);for(let f=0;f<26;f++){let h=document.createElement("i");h.style.cssText=`left:${f*37%100}%;animation-duration:${9+f*7%9}s;animation-delay:-${f*5%17}s;scale:${.5+f*3%5/5}`,n.querySelector("main").append(h)}let i=n.querySelector("section"),s='<a href="gift.ics">Add a reminder to my calendar</a>',r=()=>{i.innerHTML=`<h2>${Qh?"Do this now, so it is ready:":"On your iPhone, do this now:"}</h2><ol>
      <li><span>Tap the <b>menu</b> next to the web address<small>See ${M0} instead? Tap that and go to step 3.</small></span>
        <div class="bar"><em>${Qr.back}</em><em class="wide"><u>${Qr.menu}</u>${location.hostname}<s></s></em><em>${Qr.tabs}</em></div></li>
      <li><span>Tap <b>Share</b></span>
        <div class="menu"><u>${M0} Share</u><p>${Qr.mark} Add to Bookmarks</p></div></li>
      <li><span>Scroll down and tap <b>Add to Home Screen</b><small>Not there? Tap More first. Then tap Add.</small></span>
        <div class="menu"><p>${Qr.mark} Add to Bookmarks</p><u>${Qr.plus} Add to Home Screen</u></div></li>
      <li><span>Open it from your home screen<small>Everything will be waiting for you there on Christmas Eve.</small></span>
        <div class="app"><img src="icon-180.png" alt="">${m0}</div></li></ol>${s}`},o=()=>{i.innerHTML=`${fa?"<button>Add it to my home screen</button>":""}${s}`,i.querySelector("button")?.addEventListener("click",async()=>{fa.prompt(),await fa.userChoice,fa=null,o()})};g0?i.innerHTML=`<p class="ok">All set, Ana! Come back here on Christmas Eve.</p>${s}`:Qh&&!tu?o():r(),addEventListener("can-install",()=>Qh&&!tu&&!g0&&o());let c=n.querySelector(".clock");if(await new Promise(f=>{let h=0,u=0;n.querySelector("canvas").addEventListener("pointerdown",()=>{let x=performance.now();h=x-u<700?h+1:1,u=x,h>=20&&(clearInterval(m),f(!0))});let d=()=>{let x=Math.ceil(Fl()/1e3);if(x<=0)return clearInterval(m),f();let p=[[Math.floor(x/86400),"days"],[Math.floor(x/3600)%24,"hours"],[Math.floor(x/60)%60,"min"],[x%60,"sec"]];c.innerHTML=p.filter(([g],M)=>M||g).map(([g,M])=>`<div><b>${String(g).padStart(2,"0")}</b><span>${M}</span></div>`).join("")},m=setInterval(d,500);document.addEventListener("visibilitychange",()=>document.hidden||_0()),d()}))return n.querySelector("h1").textContent="Shh... opening!",await new Promise(f=>setTimeout(f,1200)),n.remove();n.querySelector("h1").textContent="Ana, your present is ready!",n.querySelector("main > p").textContent="Merry Christmas!",c.remove(),i.innerHTML="<button>Open it</button>",await new Promise(f=>i.querySelector("button").addEventListener("click",f,{once:!0})),n.remove()}y0().then(()=>Promise.resolve().then(()=>(bg(),Q2)));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
