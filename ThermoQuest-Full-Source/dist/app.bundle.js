(()=>{var Du=Object.defineProperty;var Nu=(e,t)=>()=>(e&&(t=e(e=0)),t);var Uu=(e,t)=>{for(var i in t)Du(e,i,{get:t[i],enumerable:!0})};var ou={};Uu(ou,{createFactoryScene:()=>o1});function _d(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function xd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Bn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Sd(){let e=Bn("canvas");return e.style.display="block",e}function Hn(...e){let t="THREE."+e.shift();Yr?Yr("log",t,...e):console.log(t,...e)}function ah(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ie(...e){e=ah(e);let t="THREE."+e.shift();if(Yr)Yr("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Ue(...e){e=ah(e);let t="THREE."+e.shift();if(Yr)Yr("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function jr(...e){let t=e.join(" ");t in Ll||(Ll[t]=!0,Ie(...e))}function yd(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}function Ji(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(kt[e&255]+kt[e>>8&255]+kt[e>>16&255]+kt[e>>24&255]+"-"+kt[t&255]+kt[t>>8&255]+"-"+kt[t>>16&15|64]+kt[t>>24&255]+"-"+kt[i&63|128]+kt[i>>8&255]+"-"+kt[i>>16&255]+kt[i>>24&255]+kt[r&255]+kt[r>>8&255]+kt[r>>16&255]+kt[r>>24&255]).toLowerCase()}function Xe(e,t,i){return Math.max(t,Math.min(i,e))}function Oo(e,t){return(e%t+t)%t}function bd(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function Ed(e,t,i){return e!==t?(i-e)/(t-e):0}function ya(e,t,i){return(1-i)*e+i*t}function Td(e,t,i,r){return ya(e,t,1-Math.exp(-i*r))}function wd(e,t=1){return t-Math.abs(Oo(e,t*2)-t)}function Ad(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function Rd(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function Cd(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Pd(e,t){return e+Math.random()*(t-e)}function Id(e){return e*(.5-Math.random())}function Ld(e){e!==void 0&&(Dl=e);let t=Dl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dd(e){return e*Sa}function Nd(e){return e*wa}function Ud(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Od(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function nh(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Fd(e,t,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),c=n((t+r)/2),h=s((t+r)/2),d=n((t-r)/2),u=s((t-r)/2),f=n((r-t)/2),v=s((r-t)/2);switch(a){case"XYX":e.set(o*h,l*d,l*u,o*c);break;case"YZY":e.set(l*u,o*h,l*d,o*c);break;case"ZXZ":e.set(l*d,l*u,o*h,o*c);break;case"XZX":e.set(o*h,l*v,l*f,o*c);break;case"YXY":e.set(l*f,o*h,l*v,o*c);break;case"ZYZ":e.set(l*v,l*f,o*h,o*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Gn(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fo(e,t){if(t.constructor===Float32Array)return e;let i=Gn(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function ko(e,t){if(t.constructor===Float32Array)return e;let i=Gn(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}function Bd(){let e={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===at&&(a.r=Di(a.r),a.g=Di(a.g),a.b=Di(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===at&&(a.r=Xr(a.r),a.g=Xr(a.g),a.b=Xr(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===qi?kn:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Fn]:{primaries:t,whitePoint:r,transfer:kn,toXYZ:Ul,fromXYZ:Ol,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:t,whitePoint:r,transfer:at,toXYZ:Ul,fromXYZ:Ol,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),e}function Di(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Xr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function ps(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Hd.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}function vs(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}function Ts(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){hr.fromArray(e,n);let o=a.x*Math.abs(hr.x)+a.y*Math.abs(hr.y)+a.z*Math.abs(hr.z),l=t.dot(hr),c=i.dot(hr),h=r.dot(hr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function jl(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Ji()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}function sn(e,t,i,r,a,n){Or.subVectors(e,i).addScalar(.5).multiply(r),a!==void 0?(ua.x=n*Or.x-a*Or.y,ua.y=a*Or.x+n*Or.y):ua.copy(Or),e.copy(t),e.x+=ua.x,e.y+=ua.y,e.applyMatrix4(yh)}function op(e,t,i,r,a,n,s,o){let l;if(t.side===Qt?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===pr,o),l===null)return null;fn.copy(o),fn.applyMatrix4(e.matrixWorld);let c=i.ray.origin.distanceTo(fn);return c<i.near||c>i.far?null:{distance:c,point:fn.clone(),object:e}}function mn(e,t,i,r,a,n,s,o,l,c){e.getVertexPosition(o,hn),e.getVertexPosition(l,un),e.getVertexPosition(c,dn);let h=op(e,t,i,r,hn,un,dn,Zl);if(h){let d=new B;zr.getBarycoord(Zl,hn,un,dn,d),a&&(h.uv=zr.getInterpolatedAttribute(a,o,l,c,d,new Oe)),n&&(h.uv1=zr.getInterpolatedAttribute(n,o,l,c,d,new Oe)),s&&(h.normal=zr.getInterpolatedAttribute(s,o,l,c,d,new B),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};zr.getNormal(hn,un,dn,u.normal),h.face=u,h.barycoord=d}return h}function _n(e,t,i,r,a,n,s){let o=e.geometry.attributes.position;if(zn.fromBufferAttribute(o,a),Vn.fromBufferAttribute(o,n),i.distanceSqToSegment(zn,Vn,Ls,ec)>r)return;Ls.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(Ls);if(!(l<t.near||l>t.far))return{distance:l,point:ec.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}function Jr(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(rc(a))a.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(rc(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function $t(e){let t={};for(let i=0;i<e.length;i++){let r=Jr(e[i]);for(let a in r)t[a]=r[a]}return t}function rc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gp(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Vh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$e.workingColorSpace}function Fr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function xn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Wh(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function Ap(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function Rp(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=Wh(n,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=Ap(n,t,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}function ac(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function nc(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}function hc(e,t,i,r){let a=Jp(r);switch(i){case Zc:return e*t;case Qc:return e*t/a.components*a.byteLength;case Do:return e*t/a.components*a.byteLength;case fr:return e*t*2/a.components*a.byteLength;case No:return e*t*2/a.components*a.byteLength;case Jc:return e*t*3/a.components*a.byteLength;case _i:return e*t*4/a.components*a.byteLength;case Uo:return e*t*4/a.components*a.byteLength;case wn:case An:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Rn:case Cn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case qs:case Ys:return Math.max(e,16)*Math.max(t,8)/4;case Xs:case $s:return Math.max(e,8)*Math.max(t,8)/2;case Ks:case Zs:case Qs:case eo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Js:case Nn:case to:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case io:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ro:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ao:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case no:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case so:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case oo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case lo:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case co:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ho:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case uo:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case po:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case fo:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case mo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case go:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case vo:case _o:case xo:return Math.ceil(e/4)*Math.ceil(t/4)*16;case So:case yo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Un:case Mo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Jp(e){switch(e){case ri:case qc:return{byteLength:1,components:1};case Ea:case $c:case yi:return{byteLength:2,components:1};case Io:case Lo:return{byteLength:2,components:4};case Si:case Po:case vi:return{byteLength:4,components:1};case Yc:case Kc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}function Yh(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Qp(e){let t=new WeakMap;function i(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=e.SHORT;else if(c instanceof Uint32Array)f=e.UNSIGNED_INT;else if(c instanceof Int32Array)f=e.INT;else if(c instanceof Int8Array)f=e.BYTE;else if(c instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,l,c){let h=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,h);else{d.sort((f,v)=>f.start-v.start);let u=0;for(let f=1;f<d.length;f++){let v=d[u],_=d[f];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,v=d.length;f<v;f++){let _=d[f];e.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,i(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,l),c.version=o.version}}return{get:a,remove:n,update:s}}function U0(e,t,i,r,a,n){let s=new ke(0),o=a===!0?0:1,l,c,h=null,d=0,u=null;function f(x){let E=x.isScene===!0?x.background:null;if(E&&E.isTexture){let y=x.backgroundBlurriness>0;E=t.get(E,y)}return E}function v(x){let E=!1,y=f(x);y===null?m(s,o):y&&y.isColor&&(m(y,1),E=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,n):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function _(x,E){let y=f(E);y&&y.isCubeTexture?(c===void 0&&(c=new Ct(new Tt(1,1,1),new gr({name:"BackgroundCubeMaterial",uniforms:Jr(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(N0.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kh),c.material.toneMapped=$e.getTransfer(y.colorSpace)!==at,(h!==y||d!==y.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=e.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ct(new Go(2,2),new gr({name:"BackgroundMaterial",uniforms:Jr(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:pr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=$e.getTransfer(y.colorSpace)!==at,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=e.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,E){x.getRGB(Mn,Vh(e)),i.buffers.color.setClear(Mn.r,Mn.g,Mn.b,E,n)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(x,E=1){s.set(x),o=E,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(s,o)},render:v,addToRenderList:_,dispose:p}}function O0(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=u(null),n=a,s=!1;function o(P,F,Y,I,q){let ee=!1,O=d(P,I,Y,F);n!==O&&(n=O,c(n.object)),ee=f(P,I,Y,q),ee&&v(P,I,Y,q),q!==null&&t.update(q,e.ELEMENT_ARRAY_BUFFER),(ee||s)&&(s=!1,y(P,F,Y,I),q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return e.createVertexArray()}function c(P){return e.bindVertexArray(P)}function h(P){return e.deleteVertexArray(P)}function d(P,F,Y,I){let q=I.wireframe===!0,ee=r[F.id];ee===void 0&&(ee={},r[F.id]=ee);let O=P.isInstancedMesh===!0?P.id:0,oe=ee[O];oe===void 0&&(oe={},ee[O]=oe);let D=oe[Y.id];D===void 0&&(D={},oe[Y.id]=D);let V=D[q];return V===void 0&&(V=u(l()),D[q]=V),V}function u(P){let F=[],Y=[],I=[];for(let q=0;q<i;q++)F[q]=0,Y[q]=0,I[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Y,attributeDivisors:I,object:P,attributes:{},index:null}}function f(P,F,Y,I){let q=n.attributes,ee=F.attributes,O=0,oe=Y.getAttributes();for(let D in oe)if(oe[D].location>=0){let V=q[D],J=ee[D];if(J===void 0&&(D==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),D==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),V===void 0||V.attribute!==J||J&&V.data!==J.data)return!0;O++}return n.attributesNum!==O||n.index!==I}function v(P,F,Y,I){let q={},ee=F.attributes,O=0,oe=Y.getAttributes();for(let D in oe)if(oe[D].location>=0){let V=ee[D];V===void 0&&(D==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),D==="instanceColor"&&P.instanceColor&&(V=P.instanceColor));let J={};J.attribute=V,V&&V.data&&(J.data=V.data),q[D]=J,O++}n.attributes=q,n.attributesNum=O,n.index=I}function _(){let P=n.newAttributes;for(let F=0,Y=P.length;F<Y;F++)P[F]=0}function m(P){p(P,0)}function p(P,F){let Y=n.newAttributes,I=n.enabledAttributes,q=n.attributeDivisors;Y[P]=1,I[P]===0&&(e.enableVertexAttribArray(P),I[P]=1),q[P]!==F&&(e.vertexAttribDivisor(P,F),q[P]=F)}function x(){let P=n.newAttributes,F=n.enabledAttributes;for(let Y=0,I=F.length;Y<I;Y++)F[Y]!==P[Y]&&(e.disableVertexAttribArray(Y),F[Y]=0)}function E(P,F,Y,I,q,ee,O){O===!0?e.vertexAttribIPointer(P,F,Y,q,ee):e.vertexAttribPointer(P,F,Y,I,q,ee)}function y(P,F,Y,I){_();let q=I.attributes,ee=Y.getAttributes(),O=F.defaultAttributeValues;for(let oe in ee){let D=ee[oe];if(D.location>=0){let V=q[oe];if(V===void 0&&(oe==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),oe==="instanceColor"&&P.instanceColor&&(V=P.instanceColor)),V!==void 0){let J=V.normalized,G=V.itemSize,C=t.get(V);if(C===void 0)continue;let z=C.buffer,te=C.type,xe=C.bytesPerElement,Me=te===e.INT||te===e.UNSIGNED_INT||V.gpuType===Po;if(V.isInterleavedBufferAttribute){let ue=V.data,Ae=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,He=V.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Re=0;Re<D.locationSize;Re++)p(D.location+Re,ue.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Re=0;Re<D.locationSize;Re++)m(D.location+Re);e.bindBuffer(e.ARRAY_BUFFER,z);for(let Re=0;Re<D.locationSize;Re++)E(D.location+Re,G/D.locationSize,te,J,Ae*xe,(He+G/D.locationSize*Re)*xe,Me)}else{if(V.isInstancedBufferAttribute){for(let ue=0;ue<D.locationSize;ue++)p(D.location+ue,V.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ue=0;ue<D.locationSize;ue++)m(D.location+ue);e.bindBuffer(e.ARRAY_BUFFER,z);for(let ue=0;ue<D.locationSize;ue++)E(D.location+ue,G/D.locationSize,te,J,G*xe,G/D.locationSize*ue*xe,Me)}}else if(O!==void 0){let J=O[oe];if(J!==void 0)switch(J.length){case 2:e.vertexAttrib2fv(D.location,J);break;case 3:e.vertexAttrib3fv(D.location,J);break;case 4:e.vertexAttrib4fv(D.location,J);break;default:e.vertexAttrib1fv(D.location,J)}}}}x()}function T(){R();for(let P in r){let F=r[P];for(let Y in F){let I=F[Y];for(let q in I){let ee=I[q];for(let O in ee)h(ee[O].object),delete ee[O];delete I[q]}}delete r[P]}}function A(P){if(r[P.id]===void 0)return;let F=r[P.id];for(let Y in F){let I=F[Y];for(let q in I){let ee=I[q];for(let O in ee)h(ee[O].object),delete ee[O];delete I[q]}}delete r[P.id]}function g(P){for(let F in r){let Y=r[F];for(let I in Y){let q=Y[I];if(q[P.id]===void 0)continue;let ee=q[P.id];for(let O in ee)h(ee[O].object),delete ee[O];delete q[P.id]}}}function b(P){for(let F in r){let Y=r[F],I=P.isInstancedMesh===!0?P.id:0,q=Y[I];if(q!==void 0){for(let ee in q){let O=q[ee];for(let oe in O)h(O[oe].object),delete O[oe];delete q[ee]}delete Y[I],Object.keys(Y).length===0&&delete r[F]}}}function R(){k(),s=!0,n!==a&&(n=a,c(n.object))}function k(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:R,resetDefaultState:k,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function F0(e,t,i){let r;function a(l){r=l}function n(l,c){e.drawArrays(r,l,c),i.update(c,r,1)}function s(l,c,h){h!==0&&(e.drawArraysInstanced(r,l,c,h),i.update(c,r,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function k0(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(g){return!(g!==_i&&r.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==ri&&g!==vi&&!b&&r.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",h=l(c);h!==c&&(Ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.logarithmicDepthBuffer===!0&&d===!1;i.reversedDepthBuffer===!0&&d===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&d===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:y,maxSamples:T,samples:A}}function B0(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Xi,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||r!==0||a;return a=u,r=d.length,f},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,u){i=h(d,u,0)},this.setState=function(d,u,f){let v=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=e.get(d);if(!a||v===null||v.length===0||n&&!m)n?h(null):c();else{let x=n?0:r,E=x*4,y=p.clippingState||null;l.value=y,y=h(v,u,E,f);for(let T=0;T!==E;++T)y[T]=i[T];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function h(d,u,f,v){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,v!==!0||m===null){let p=f+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,y=f;E!==_;++E,y+=4)s.copy(d[E]).applyMatrix4(x,o),s.normal.toArray(m,y),m[y+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function pc(e,t,i){return new Xo(e,{minFilter:$i,generateMipmaps:t,type:yi,colorSpace:Fn,depthBuffer:i})}function La(e,t,i){return new gr({name:e,uniforms:t,vertexShader:Ge.cube_vert,fragmentShader:i,side:Qt,blending:Wr,depthTest:!1,depthWrite:!1})}function j0(){return La("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zh}u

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
	`)}function X0(){return La("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jh}},`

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
	`)}function q0(){return La("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z0}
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
	`)}function fc(){return La("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mc(){return La("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $0(e){let t=new WeakMap,i=new WeakMap,r=null;function a(u,f=!1){return u==null?null:f?s(u):n(u)}function n(u){if(u&&u.isTexture){let f=u.mapping;if(f===ss||f===os)if(t.has(u)){let v=t.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let _=new Xo(v.height);return _.fromEquirectangularTexture(e,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,v=f===ss||f===os,_=f===qr||f===ba;if(v||_){let m=i.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return r===null&&(r=new dc(e)),m=v?r.fromEquirectangular(u,m):r.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,i.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return v&&x&&x.height>0||_&&x&&l(x)?(r===null&&(r=new dc(e)),m=v?r.fromEquirectangular(u):r.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,i.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===ss?u.mapping=qr:f===os&&(u.mapping=ba),u}function l(u){let f=0,v=6;for(let _=0;_<v;_++)u[_]!==void 0&&f++;return f===v}function c(u){let f=u.target;f.removeEventListener("dispose",c);let v=t.get(f);v!==void 0&&(t.delete(f),v.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let v=i.get(f);v!==void 0&&(i.delete(f),v.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function Y0(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&jr("WebGLRenderer: "+r+" extension not supported."),a}}}function K0(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(v=>delete a[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let m in v.attributes)t.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete a[v.id],s.unregister(v);let _=n.get(v);_&&(t.remove(_),n.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function c(v,_){return a[_.id]!==void 0||(_.addEventListener("dispose",o),a[_.id]=new WeakRef(_),s.register(_,_.id,_),i.memory.geometries++),_}function h(v){let _=v.attributes;for(let m in _)t.update(_[m],e.ARRAY_BUFFER)}function d(v){let _=v.index,m=v.attributes.position,p=0;if(m===void 0)return;let x=_!==null?_.array.length:m.array.length/3-1,E=m.count>=65535?_h:vh,y=new E(Math.ceil(x/3)*6,1),T=y.array;if(_!==null){let g=_.array;p=_.version;for(let b=0,R=0;b<x;b+=3){let k=g[b+0],P=g[b+1],F=g[b+2];T[R++]=k,T[R++]=P,T[R++]=P,T[R++]=F,T[R++]=F,T[R++]=k}}else{p=m.version;for(let g=0,b=0;g<x;g+=3){let R=g+0,k=g+1,P=g+2;T[b++]=R,T[b++]=k,T[b++]=k,T[b++]=P,T[b++]=P,T[b++]=R}}y.version=p;let A=n.get(v);A&&t.remove(A),n.set(v,y)}function u(v){let _=n.get(v);if(_){let m=v.index;m!==null&&_.version<m.version&&d(v)}else d(v);return n.get(v)}function f(){for(let v in a){let _=a[v].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Z0(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,u){e.drawElements(r,u,n,d*s),i.update(u,r,1)}function c(d,u,f){f!==0&&(e.drawElementsInstanced(r,u,n,d*s,f),i.update(u,r,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,n,d,0,f);let v=0;for(let _=0;_<f;_++)v+=u[_];i.update(v,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function J0(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:Ue("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Q0(e,t,i){let r=new WeakMap,a=new yt;function n(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=r.get(o);if(u===void 0||u.count!==d){let f=function(){b.dispose(),r.delete(o),o.removeEventListener("dispose",f)};u!==void 0&&u.texture.dispose();let v=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],y=0;v===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let T=o.attributes.position.count*y,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let g=new Float32Array(T*A*4*d),b=new hh(g,T,A,d);b.type=vi,b.needsUpdate=!0;let R=y*4;for(let k=0;k<d;k++){let P=p[k],F=x[k],Y=E[k],I=T*A*4*k;for(let q=0;q<P.count;q++){let ee=q*R;v===!0&&(a.fromBufferAttribute(P,q),g[I+ee+0]=a.x,g[I+ee+1]=a.y,g[I+ee+2]=a.z,g[I+ee+3]=0),_===!0&&(a.fromBufferAttribute(F,q),g[I+ee+4]=a.x,g[I+ee+5]=a.y,g[I+ee+6]=a.z,g[I+ee+7]=0),m===!0&&(a.fromBufferAttribute(Y,q),g[I+ee+8]=a.x,g[I+ee+9]=a.y,g[I+ee+10]=a.z,g[I+ee+11]=Y.itemSize===4?a.w:1)}}u={count:d,texture:b,size:new Oe(T,A)},r.set(o,u),o.addEventListener("dispose",f)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let v=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:n}}function eg(e,t,i,r,a){let n=new WeakMap;function s(c){let h=a.render.frame,d=c.geometry,u=t.get(c,d);if(n.get(u)!==h&&(t.update(u),n.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),n.get(c)!==h&&(i.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&i.update(c.instanceColor,e.ARRAY_BUFFER),n.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;n.get(f)!==h&&(f.update(),n.set(f,h))}return u}function o(){n=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),r.releaseStatesOfObject(h),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:s,dispose:o}}function ig(e,t,i,r,a,n){let s=new xi(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new zt;h.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let d=new Sp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ct(h,d),f=new $h(-1,1,1,-1,0,1),v=null,_=null,m=!1,p,x=null,E=[],y=!1;this.setSize=function(T,A){s.setSize(T,A),o!==null&&o.setSize(T,A),l!==null&&l.setSize(T,A);for(let g=0;g<E.length;g++){let b=E[g];b.setSize&&b.setSize(T,A)}},this.setEffects=function(T){E=T,y=E.length>0&&E[0].isRenderPass===!0;let A=s.width,g=s.height;E.length>0&&o===null&&(o=new xi(A,g,{type:yi,depthBuffer:!1,stencilBuffer:!1}),l=new xi(A,g,{type:yi,depthBuffer:!1,stencilBuffer:!1}));let b=a===!0&&E.some(R=>R.needsDepthTexture===!0);b!==(s.depthTexture!==null)&&(b===!0&&c===null&&(c=new Zr(A,g),n===!0&&(c.format=Yi,c.type=$r)),s.dispose(),s.depthTexture=b?c:null,s.resolveDepthBuffer=b,s.storeMultisampledDepthBuffer=b);for(let R=0;R<E.length;R++){let k=E[R];k.setSize&&k.setSize(A,g),b&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(T,A){if(m||T.toneMapping===Li&&E.length===0)return!1;if(x=A,A!==null){let g=A.width,b=A.height;(s.width!==g||s.height!==b)&&this.setSize(g,b)}return y===!1&&T.setRenderTarget(s),p=T.toneMapping,T.toneMapping=Li,!0},this.hasRenderPass=function(){return y},this.end=function(T,A){T.toneMapping=p,m=!0;let g=s,b=o;for(let R=0;R<E.length;R++){let k=E[R];k.enabled!==!1&&(k.render(T,b,g,A),k.needsSwap!==!1&&(g=b,b=b===o?l:o))}if(v!==T.outputColorSpace||_!==T.toneMapping){v=T.outputColorSpace,_=T.toneMapping,d.defines={},$e.getTransfer(v)===at&&(d.defines.SRGB_TRANSFER="");let R=tg[_];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,T.setRenderTarget(x),T.render(u,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}function Qr(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=gc[a];if(n===void 0&&(n=new Float32Array(a),gc[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Pt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function It(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function jn(e,t){let i=vc[t];i===void 0&&(i=new Int32Array(t),vc[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function rg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function ag(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Pt(i,t))return;e.uniform2fv(this.addr,t),It(i,t)}}function ng(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Pt(i,t))return;e.uniform3fv(this.addr,t),It(i,t)}}function sg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Pt(i,t))return;e.uniform4fv(this.addr,t),It(i,t)}}function og(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Pt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),It(i,t)}else{if(Pt(i,r))return;Sc.set(r),e.uniformMatrix2fv(this.addr,!1,Sc),It(i,r)}}function lg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Pt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),It(i,t)}else{if(Pt(i,r))return;xc.set(r),e.uniformMatrix3fv(this.addr,!1,xc),It(i,r)}}function cg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Pt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),It(i,t)}else{if(Pt(i,r))return;_c.set(r),e.uniformMatrix4fv(this.addr,!1,_c),It(i,r)}}function hg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function ug(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Pt(i,t))return;e.uniform2iv(this.addr,t),It(i,t)}}function dg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Pt(i,t))return;e.uniform3iv(this.addr,t),It(i,t)}}function pg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Pt(i,t))return;e.uniform4iv(this.addr,t),It(i,t)}}function fg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function mg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Pt(i,t))return;e.uniform2uiv(this.addr,t),It(i,t)}}function gg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Pt(i,t))return;e.uniform3uiv(this.addr,t),It(i,t)}}function vg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Pt(i,t))return;e.uniform4uiv(this.addr,t),It(i,t)}}function Xn(e){return e.version===0&&(e.compareFunction=ih,e.needsUpdate=!0),e}function _g(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=Xn(tu):n=eu,i.setTexture2D(t||n,a)}function xg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||au,a)}function Sg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=Xn(iu):n=nu,i.setTextureCube(t||n,a)}function yg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||ru,a)}function Mg(e){switch(e){case 5126:return rg;case 35664:return ag;case 35665:return ng;case 35666:return sg;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return pg;case 5125:return fg;case 36294:return mg;case 36295:return gg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return yg}}function bg(e,t){e.uniform1fv(this.addr,t)}function Eg(e,t){let i=Qr(t,this.size,2);e.uniform2fv(this.addr,i)}function Tg(e,t){let i=Qr(t,this.size,3);e.uniform3fv(this.addr,i)}function wg(e,t){let i=Qr(t,this.size,4);e.uniform4fv(this.addr,i)}function Ag(e,t){let i=Qr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Rg(e,t){let i=Qr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function Cg(e,t){let i=Qr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Pg(e,t){e.uniform1iv(this.addr,t)}function Ig(e,t){e.uniform2iv(this.addr,t)}function Lg(e,t){e.uniform3iv(this.addr,t)}function Dg(e,t){e.uniform4iv(this.addr,t)}function Ng(e,t){e.uniform1uiv(this.addr,t)}function Ug(e,t){e.uniform2uiv(this.addr,t)}function Og(e,t){e.uniform3uiv(this.addr,t)}function Fg(e,t){e.uniform4uiv(this.addr,t)}function kg(e,t,i){let r=this.cache,a=t.length,n=jn(i,a);Pt(r,n)||(e.uniform1iv(this.addr,n),It(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=Xn(tu):s=eu;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function Bg(e,t,i){let r=this.cache,a=t.length,n=jn(i,a);Pt(r,n)||(e.uniform1iv(this.addr,n),It(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||au,n[s])}function Hg(e,t,i){let r=this.cache,a=t.length,n=jn(i,a);Pt(r,n)||(e.uniform1iv(this.addr,n),It(r,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Xn(iu):s=nu;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||s,n[o])}function zg(e,t,i){let r=this.cache,a=t.length,n=jn(i,a);Pt(r,n)||(e.uniform1iv(this.addr,n),It(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||ru,n[s])}function Vg(e){switch(e){case 5126:return bg;case 35664:return Eg;case 35665:return Tg;case 35666:return wg;case 35674:return Ag;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Pg;case 35667:case 35671:return Ig;case 35668:case 35672:return Lg;case 35669:case 35673:return Dg;case 5125:return Ng;case 36294:return Ug;case 36295:return Og;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return zg}}function yc(e,t){e.seq.push(t),e.map[t.id]=t}function Xg(e,t,i){let r=e.name,a=r.length;for(Ns.lastIndex=0;;){let n=Ns.exec(r),s=Ns.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){yc(i,c===void 0?new Gg(o,e,t):new Wg(o,e,t));break}else{let h=i.map[o];h===void 0&&(h=new jg(o),yc(i,h)),i=h}}}function Mc(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}function Yg(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}function Kg(e){$e._getMatrix(bc,$e.workingColorSpace,e);let t=`mat3( ${bc.elements.map(i=>i.toFixed(4))} )`;switch($e.getTransfer(e)){case kn:return[t,"LinearTransferOETF"];case at:return[t,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ec(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+Yg(e.getShaderSource(t),s)}else return a}function Zg(e,t){let i=Kg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Qg(e,t){let i=Jg[t];return i===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function ev(){$e.getLuminanceCoefficients(bn);let e=bn.x.toFixed(4),t=bn.y.toFixed(4),i=bn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function iv(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function rv(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function _a(e){return e!==""}function Tc(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function wo(e){return e.replace(av,nv)}function nv(e,t){let i=Ge[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wo(i)}function Ac(e){return e.replace(sv,ov)}function ov(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Rc(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function cv(e){return lv[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function uv(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":hv[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}function pv(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":dv[e.combine]||"ENVMAP_BLENDING_NONE"}function fv(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=cv(i),c=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=uv(i),d=pv(i),u=tv(i),f=iv(n),v=a.createProgram(),_,m,p=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(_a).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(_a).join(`
`),m.length>0&&(m+=`
`)):(_=[Rc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),m=[Rc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Li?"#define TONE_MAPPING":"",i.toneMapping!==Li?Ge.tonemapping_pars_fragment:"",i.toneMapping!==Li?Qg("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,Zg("linearToOutputTexel",i.outputColorSpace),ev(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(_a).join(`
`)),s=wo(s),s=Tc(s,i),s=wc(s,i),o=wo(o),o=Tc(o,i),o=wc(o,i),s=Ac(s),o=Ac(o),i.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",i.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+_+s,E=p+m+o,y=Mc(a,a.VERTEX_SHADER,x),T=Mc(a,a.FRAGMENT_SHADER,E);a.attachShader(v,y),a.attachShader(v,T),i.index0AttributeName!==void 0?a.bindAttribLocation(v,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function A(k){if(e.debug.checkShaderErrors){let P=a.getProgramInfoLog(v)||"",F=a.getShaderInfoLog(y)||"",Y=a.getShaderInfoLog(T)||"",I=P.trim(),q=F.trim(),ee=Y.trim(),O=!0,oe=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(O=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,y,T);else{let D=Ec(a,y,"vertex"),V=Ec(a,T,"fragment");Ue("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+I+`
`+D+`
`+V)}else I!==""?Ie("WebGLProgram: Program Info Log:",I):(q===""||ee==="")&&(oe=!1);oe&&(k.diagnostics={runnable:O,programLog:I,vertexShader:{log:q,prefix:_},fragmentShader:{log:ee,prefix:m}})}a.deleteShader(y),a.deleteShader(T),g=new Ln(a,v),b=rv(a,v)}let g;this.getUniforms=function(){return g===void 0&&A(this),g};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=a.getProgramParameter(v,qg)),R},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=$g++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=T,this}function _v(e){return e===fr||e===Nn||e===Un}function xv(e,t,i,r,a,n){let s=new fh,o=new gv,l=new Set,c=[],h=new Map,d=r.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,b,R,k,P,F){let Y=k.fog,I=P.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?k.environment:null,ee=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,O=t.get(g.envMap||q,ee),oe=u[g.type],D=r.precision;g.precision!==null&&(D=r.getMaxPrecision(g.precision),D!==g.precision&&Ie("WebGLProgram.getParameters:",g.precision,"not supported, using",D,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,J=V!==void 0?V.length:0,G=0;I.morphAttributes.position!==void 0&&(G=1),I.morphAttributes.normal!==void 0&&(G=2),I.morphAttributes.color!==void 0&&(G=3);let C,z,te,xe;if(oe){let Ee=gi[oe];C=Ee.vertexShader,z=Ee.fragmentShader}else{C=g.vertexShader,z=g.fragmentShader;let Ee=o.getVertexShaderStage(g),ft=o.getFragmentShaderStage(g);o.update(g,Ee,ft),te=Ee.id,xe=ft.id}let Me=e.getRenderTarget(),ue=e.state.buffers.depth.getReversed(),Ae=P.isInstancedMesh===!0,He=P.isBatchedMesh===!0,Re=!!g.map,et=!!g.matcap,At=!!O,St=At&&O.isPMREMTexture===!0,rt=!!g.aoMap,dt=!!g.lightMap,vt=!!g.bumpMap&&g.wireframe===!1,We=!!g.normalMap,Ye=!!g.displacementMap,nt=!!g.emissiveMap,Rt=!!g.metalnessMap,Kt=!!g.roughnessMap,H=g.anisotropy>0,Gt=g.clearcoat>0,tt=g.diffuseRoughness>0,Mt=g.dispersion>0,me=g.retroreflectivity>0,ie=g.iridescence>0,$=g.sheen>0,le=g.transmission>0,Ve=H&&!!g.anisotropyMap,w=Gt&&!!g.clearcoatMap,S=Gt&&!!g.clearcoatNormalMap,W=Gt&&!!g.clearcoatRoughnessMap,ae=tt&&!!g.diffuseRoughnessMap,Q=ie&&!!g.iridescenceMap,pe=ie&&!!g.iridescenceThicknessMap,he=$&&!!g.sheenColorMap,N=$&&!!g.sheenRoughnessMap,re=!!g.specularMap,fe=!!g.specularColorMap,L=!!g.specularIntensityMap,K=le&&!!g.transmissionMap,ne=le&&!!g.thicknessMap,ce=!!g.gradientMap,_e=!!g.alphaMap,ge=g.alphaTest>0,Ce=!!g.alphaHash,se=!!g.extensions,Fe=Li;g.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let De=St?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,qe={shaderID:oe,shaderType:g.type,shaderName:g.name,vertexShader:C,fragmentShader:z,defines:g.defines,customVertexShaderID:te,customFragmentShaderID:xe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:D,batching:He,batchingColor:He&&P._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&P.instanceColor!==null,instancingMorph:Ae&&P.morphTexture!==null,outputColorSpace:Me===null?e.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Re,matcap:et,envMap:At,envMapMode:At&&O.mapping,envMapPMREM:St,envMapMaxLod:St?De.length-1:null,envMapSize:St?De[0].width:null,aoMap:rt,lightMap:dt,bumpMap:vt,normalMap:We,displacementMap:Ye,emissiveMap:nt,normalMapObjectSpace:We&&g.normalMapType===ud,normalMapTangentSpace:We&&g.normalMapType===Eo,packedNormalMap:We&&g.normalMapType===Eo&&_v(g.normalMap.format),metalnessMap:Rt,roughnessMap:Kt,anisotropy:H,anisotropyMap:Ve,clearcoat:Gt,clearcoatMap:w,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:tt,diffuseRoughnessMap:ae,dispersion:Mt,retroreflection:me,iridescence:ie,iridescenceMap:Q,iridescenceThicknessMap:pe,sheen:$,sheenColorMap:he,sheenRoughnessMap:N,specularMap:re,specularColorMap:fe,specularIntensityMap:L,transmission:le,transmissionMap:K,thicknessMap:ne,gradientMap:ce,opaque:g.transparent===!1&&g.blending===xa&&g.alphaToCoverage===!1,alphaMap:_e,alphaTest:ge,alphaHash:Ce,combine:g.combine,mapUv:Re&&f(g.map.channel),aoMapUv:rt&&f(g.aoMap.channel),lightMapUv:dt&&f(g.lightMap.channel),bumpMapUv:vt&&f(g.bumpMap.channel),normalMapUv:We&&f(g.normalMap.channel),displacementMapUv:Ye&&f(g.displacementMap.channel),emissiveMapUv:nt&&f(g.emissiveMap.channel),metalnessMapUv:Rt&&f(g.metalnessMap.channel),roughnessMapUv:Kt&&f(g.roughnessMap.channel),anisotropyMapUv:Ve&&f(g.anisotropyMap.channel),clearcoatMapUv:w&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:N&&f(g.sheenRoughnessMap.channel),specularMapUv:re&&f(g.specularMap.channel),specularColorMapUv:fe&&f(g.specularColorMap.channel),specularIntensityMapUv:L&&f(g.specularIntensityMap.channel),transmissionMapUv:K&&f(g.transmissionMap.channel),thicknessMapUv:ne&&f(g.thicknessMap.channel),alphaMapUv:_e&&f(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(We||H),vertexNormals:!!I.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Re||_e),fog:!!Y,useFog:g.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||I.attributes.normal===void 0&&We===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ue,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:G,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Re&&g.map.isVideoTexture===!0&&$e.getTransfer(g.map.colorSpace)===at,decodeVideoTextureEmissive:nt&&g.emissiveMap.isVideoTexture===!0&&$e.getTransfer(g.emissiveMap.colorSpace)===at,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Pi,flipSided:g.side===Qt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:se&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&g.extensions.multiDraw===!0||He)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function _(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)b.push(R),b.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(m(b,g),p(b,g),b.push(e.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function p(g,b){s.disableAll(),b.instancing&&s.enable(0),b.instancingColor&&s.enable(1),b.instancingMorph&&s.enable(2),b.matcap&&s.enable(3),b.envMap&&s.enable(4),b.normalMapObjectSpace&&s.enable(5),b.normalMapTangentSpace&&s.enable(6),b.clearcoat&&s.enable(7),b.iridescence&&s.enable(8),b.alphaTest&&s.enable(9),b.vertexColors&&s.enable(10),b.vertexAlphas&&s.enable(11),b.vertexUv1s&&s.enable(12),b.vertexUv2s&&s.enable(13),b.vertexUv3s&&s.enable(14),b.vertexTangents&&s.enable(15),b.anisotropy&&s.enable(16),b.alphaHash&&s.enable(17),b.batching&&s.enable(18),b.dispersion&&s.enable(19),b.retroreflection&&s.enable(24),b.diffuseRoughness&&s.enable(25),b.batchingColor&&s.enable(20),b.gradientMap&&s.enable(21),b.packedNormalMap&&s.enable(22),b.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),b.fog&&s.enable(0),b.useFog&&s.enable(1),b.flatShading&&s.enable(2),b.logarithmicDepthBuffer&&s.enable(3),b.reversedDepthBuffer&&s.enable(4),b.skinning&&s.enable(5),b.morphTargets&&s.enable(6),b.morphNormals&&s.enable(7),b.morphColors&&s.enable(8),b.premultipliedAlpha&&s.enable(9),b.shadowMapEnabled&&s.enable(10),b.doubleSided&&s.enable(11),b.flipSided&&s.enable(12),b.useDepthPacking&&s.enable(13),b.dithering&&s.enable(14),b.transmission&&s.enable(15),b.sheen&&s.enable(16),b.opaque&&s.enable(17),b.pointsUvs&&s.enable(18),b.decodeVideoTexture&&s.enable(19),b.decodeVideoTextureEmissive&&s.enable(20),b.alphaToCoverage&&s.enable(21),b.numLightProbeGrids>0&&s.enable(22),b.hasPositionAttribute&&s.enable(23),g.push(s.mask)}function x(g){let b=u[g.type],R;if(b){let k=gi[b];R=vp.clone(k.uniforms)}else R=g.uniforms;return R}function E(g,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new fv(e,b,g,a),c.push(R),h.set(b,R)),R}function y(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:x,acquireProgram:E,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:A}}function Sv(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function yv(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Cc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Pc(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,v,_,m,p){let x=e[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:v,materialVariant:s(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:p},e[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=v,x.materialVariant=s(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=m,x.group=p),t++,x}function l(u,f,v,_,m,p,x){x.reversedDepth===!0&&(m=-m);let E=o(u,f,v,_,m,p);v.transmission>0?r.push(E):v.transparent===!0?a.push(E):i.push(E)}function c(u,f,v,_,m,p){let x=o(u,f,v,_,m,p);v.transmission>0?r.unshift(x):v.transparent===!0?a.unshift(x):i.unshift(x)}function h(u,f){i.length>1&&i.sort(u||yv),r.length>1&&r.sort(f||Cc),a.length>1&&a.sort(f||Cc)}function d(){for(let u=t,f=e.length;u<f;u++){let v=e[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:c,finish:d,sort:h}}function Mv(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Pc,e.set(r,[s])):a>=n.length?(s=new Pc,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function bv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new B,color:new ke};break;case"SpotLight":i={position:new B,direction:new B,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new B,color:new ke,distance:0,decay:0};break;case"HemisphereLight":i={direction:new B,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":i={color:new ke,position:new B,halfWidth:new B,halfHeight:new B};break}return e[t.id]=i,i}}}function Ev(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}function wv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Av(e){let t=new bv,i=Ev(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new B);let a=new B,n=new gt,s=new gt;function o(c){let h=0,d=0,u=0;for(let F=0;F<9;F++)r.probe[F].set(0,0,0);let f=0,v=0,_=0,m=0,p=0,x=0,E=0,y=0,T=0,A=0,g=0,b=0,R=0,k=0;c.sort(wv);for(let F=0,Y=c.length;F<Y;F++){let I=c[F],q=I.color,ee=I.intensity,O=I.distance,oe=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===fr?oe=I.shadow.map.texture:oe=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=q.r*ee,d+=q.g*ee,u+=q.b*ee;else if(I.isLightProbe){for(let D=0;D<9;D++)r.probe[D].addScaledVector(I.sh.coefficients[D],ee);k++}else if(I.isSunLight){let D=t.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,J=i.get(I);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),r.sunShadow[v]=J,r.sunShadowMap[v]=oe;let G=V.getViewportCount();for(let C=0;C<G;C++)r.sunShadowMatrix[_+C]=V.getMatrix(C),r.sunShadowCascade[_+C]=V._cascadeData[C];_+=G,v++}r.sun[f]=D,f++}else if(I.isDirectionalLight){let D=t.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,J=i.get(I);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,r.directionalShadow[m]=J,r.directionalShadowMap[m]=oe,r.directionalShadowMatrix[m]=I.shadow.matrix,T++}r.directional[m]=D,m++}else if(I.isSpotLight){let D=t.get(I);D.position.setFromMatrixPosition(I.matrixWorld),D.color.copy(q).multiplyScalar(ee),D.distance=O,D.coneCos=Math.cos(I.angle),D.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),D.decay=I.decay,r.spot[x]=D;let V=I.shadow;if(I.map&&(r.spotLightMap[b]=I.map,b++,V.updateMatrices(I),I.castShadow&&R++),r.spotLightMatrix[x]=V.matrix,I.castShadow){let J=i.get(I);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,r.spotShadow[x]=J,r.spotShadowMap[x]=oe,g++}x++}else if(I.isRectAreaLight){let D=t.get(I);D.color.copy(q).multiplyScalar(ee),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),r.rectArea[E]=D,E++}else if(I.isPointLight){let D=t.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),D.distance=I.distance,D.decay=I.decay,I.castShadow){let V=I.shadow,J=i.get(I);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,r.pointShadow[p]=J,r.pointShadowMap[p]=oe,r.pointShadowMatrix[p]=I.shadow.matrix,A++}r.point[p]=D,p++}else if(I.isHemisphereLight){let D=t.get(I);D.skyColor.copy(I.color).multiplyScalar(ee),D.groundColor.copy(I.groundColor).multiplyScalar(ee),r.hemi[y]=D,y++}}E>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ye.LTC_FLOAT_1,r.rectAreaLTC2=ye.LTC_FLOAT_2):(r.rectAreaLTC1=ye.LTC_HALF_1,r.rectAreaLTC2=ye.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=d,r.ambient[2]=u;let P=r.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==x||P.rectAreaLength!==E||P.hemiLength!==y||P.numSunShadows!==v||P.numDirectionalShadows!==T||P.numPointShadows!==A||P.numSpotShadows!==g||P.numSpotMaps!==b||P.numLightProbes!==k)&&(r.sun.length=f,r.directional.length=m,r.spot.length=x,r.rectArea.length=E,r.point.length=p,r.hemi.length=y,r.sunShadow.length=v,r.sunShadowMap.length=v,r.sunShadowMatrix.length=_,r.sunShadowCascade.length=_,r.directionalShadow.length=T,r.directionalShadowMap.length=T,r.directionalShadowMatrix.length=T,r.pointShadow.length=A,r.pointShadowMap.length=A,r.pointShadowMatrix.length=A,r.spotShadow.length=g,r.spotShadowMap.length=g,r.spotLightMatrix.length=g+b-R,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=R,r.numLightProbes=k,P.sunLength=f,P.directionalLength=m,P.pointLength=p,P.spotLength=x,P.rectAreaLength=E,P.hemiLength=y,P.numSunShadows=v,P.numDirectionalShadows=T,P.numPointShadows=A,P.numSpotShadows=g,P.numSpotMaps=b,P.numLightProbes=k,r.version=Tv++)}function l(c,h){let d=0,u=0,f=0,v=0,_=0,m=0,p=h.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let y=c[x];if(y.isSunLight){let T=r.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(p),d++}else if(y.isDirectionalLight){let T=r.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(p),u++}else if(y.isSpotLight){let T=r.spot[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(p),v++}else if(y.isRectAreaLight){let T=r.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),s.identity(),n.copy(y.matrixWorld),n.premultiply(p),s.extractRotation(n),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(s),T.halfHeight.applyMatrix4(s),_++}else if(y.isPointLight){let T=r.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let T=r.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:r}}function Ic(e){let t=new Av(e),i=[],r=[],a=[];function n(d){h.camera=d,i.length=0,r.length=0,a.length=0}function s(d){d.isLightProbeGrid?a.push(d):i.push(d)}function o(d){r.push(d)}function l(){t.setup(i),a.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(i,d)}let h={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:h,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function Rv(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Ic(e),t.set(a,[o])):n>=s.length?(o=new Ic(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}function Dv(e,t,i){let r=new Aa,a=new Oe,n=new Oe,s=new yt,o=new yp,l=new Mp,c={},h=i.maxTextureSize,d={[pr]:Qt,[Qt]:pr,[Pi]:Pi},u=new gr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:Cv,fragmentShader:Pv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let v=new zt;v.setAttribute("position",new Ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ct(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tn;let p=this.type;this.render=function(A,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Oc&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tn);let R=e.getRenderTarget(),k=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),F=e.state;F.setBlending(Wr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let Y=p!==this.type;Y&&g.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(q=>q.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,q=A.length;I<q;I++){let ee=A[I],O=ee.shadow;if(O===void 0){Ie("WebGLShadowMap:",ee,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;a.copy(O.mapSize);let oe=O.getFrameExtents();a.multiply(oe),n.copy(O.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(n.x=Math.floor(h/oe.x),a.x=n.x*oe.x,O.mapSize.x=n.x),a.y>h&&(n.y=Math.floor(h/oe.y),a.y=n.y*oe.y,O.mapSize.y=n.y));let D=e.state.buffers.depth.getReversed();if(O.camera._reversedDepth=D,O.map===null||Y===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===va){if(ee.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new xi(a.x,a.y,{format:fr,type:yi,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),O.map.texture.name=ee.name+".shadowMap",O.map.depthTexture=new Zr(a.x,a.y,vi),O.map.depthTexture.name=ee.name+".shadowMapDepth",O.map.depthTexture.format=Ki,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Nt,O.map.depthTexture.magFilter=Nt}else ee.isPointLight?(O.map=new Xo(a.x),O.map.depthTexture=new Rh(a.x,Si)):(O.map=new xi(a.x,a.y),O.map.depthTexture=new Zr(a.x,a.y,Si)),O.map.depthTexture.name=ee.name+".shadowMap",O.map.depthTexture.format=Ki,this.type===Tn?(O.map.depthTexture.compareFunction=D?th:eh,O.map.depthTexture.minFilter=Jt,O.map.depthTexture.magFilter=Jt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Nt,O.map.depthTexture.magFilter=Nt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==a.x||O.map.height!==a.y)&&O.map.setSize(a.x,a.y);let V=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();ee.isPointLight!==!0&&O.updateMatrices(ee,b);let J=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let G=0;G<V;G++){let C=O.getCamera(G);if(ee.isPointLight){let z=O.camera,te=O.matrix,xe=ee.distance||z.far;xe!==z.far&&(z.far=xe,z.updateProjectionMatrix()),ma.setFromMatrixPosition(ee.matrixWorld),z.position.copy(ma),Us.copy(z.position),Us.add(Iv[G]),z.up.copy(Lv[G]),z.lookAt(Us),z.updateMatrixWorld(),te.makeTranslation(-ma.x,-ma.y,-ma.z),Lc.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Lc,z.coordinateSystem,z.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)e.setRenderTarget(O.map,G),e.clear();else{G===0&&(e.setRenderTarget(O.map),e.clear());let z=O.getViewport(G);s.set(n.x*z.x,n.y*z.y,n.x*z.z,n.y*z.w),F.viewport(s)}r=O.getFrustum(G),y(g,b,C,ee,J,this.type)}O.isPointLightShadow!==!0&&this.type===va&&x(O,b),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(R,k,P)};function x(A,g){let b=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new xi(a.x,a.y,{format:fr,type:yi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(g,null,b,u,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(g,null,b,f,_,null)}function E(A,g,b,R){let k=null,P=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)k=P;else if(k=b.isPointLight===!0?l:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=k.uuid,Y=g.uuid,I=c[F];I===void 0&&(I={},c[F]=I);let q=I[Y];q===void 0&&(q=k.clone(),I[Y]=q,g.addEventListener("dispose",T)),k=q}if(k.visible=g.visible,k.wireframe=g.wireframe,R===va?k.side=g.shadowSide!==null?g.shadowSide:g.side:k.side=g.shadowSide!==null?g.shadowSide:d[g.side],k.alphaMap=g.alphaMap,k.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,k.map=g.map,k.clipShadows=g.clipShadows,k.clippingPlanes=g.clippingPlanes,k.clipIntersection=g.clipIntersection,k.displacementMap=g.displacementMap,k.displacementScale=g.displacementScale,k.displacementBias=g.displacementBias,k.wireframeLinewidth=g.wireframeLinewidth,k.linewidth=g.linewidth,b.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let F=e.properties.get(k);F.light=b}return k}function y(A,g,b,R,k,P){if(A.visible===!1)return;if(A.layers.test(k)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===va)&&(!A.frustumCulled||A.intersectsFrustum(r))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let Y=t.update(A),I=A.material;if(Array.isArray(I)){let q=Y.groups;for(let ee=0,O=q.length;ee<O;ee++){let oe=q[ee],D=I[oe.materialIndex];if(D&&D.visible){let V=E(A,D,R,P);A.onBeforeShadow(e,A,g,b,Y,V,oe),e.renderBufferDirect(b,null,Y,V,A,oe),A.onAfterShadow(e,A,g,b,Y,V,oe)}}}else if(I.visible){let q=E(A,I,R,P);A.onBeforeShadow(e,A,g,b,Y,q,null),e.renderBufferDirect(b,null,Y,q,A,null),A.onAfterShadow(e,A,g,b,Y,q,null)}}let F=A.children;for(let Y=0,I=F.length;Y<I;Y++)y(F[Y],g,b,R,k,P)}function T(A){A.target.removeEventListener("dispose",T);for(let g in c){let b=c[g],R=A.target.uuid;R in b&&(b[R].dispose(),delete b[R])}}}function Nv(e,t){function i(){let L=!1,K=new yt,ne=null,ce=new yt(0,0,0,0);return{setMask:function(_e){ne!==_e&&!L&&(e.colorMask(_e,_e,_e,_e),ne=_e)},setLocked:function(_e){L=_e},setClear:function(_e,ge,Ce,se,Fe){Fe===!0&&(_e*=se,ge*=se,Ce*=se),K.set(_e,ge,Ce,se),ce.equals(K)===!1&&(e.clearColor(_e,ge,Ce,se),ce.copy(K))},reset:function(){L=!1,ne=null,ce.set(-1,0,0,0)}}}function r(){let L=!1,K=!1,ne=null,ce=null,_e=null;return{setReversed:function(ge){if(K!==ge){let Ce=t.get("EXT_clip_control");ge?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),K=ge;let se=_e;_e=null,this.setClear(se)}},getReversed:function(){return K},setTest:function(ge){ge?ue(e.DEPTH_TEST):Ae(e.DEPTH_TEST)},setMask:function(ge){ne!==ge&&!L&&(e.depthMask(ge),ne=ge)},setFunc:function(ge){if(K&&(ge=Md[ge]),ce!==ge){switch(ge){case ks:e.depthFunc(e.NEVER);break;case Bs:e.depthFunc(e.ALWAYS);break;case Hs:e.depthFunc(e.LESS);break;case Ma:e.depthFunc(e.LEQUAL);break;case zs:e.depthFunc(e.EQUAL);break;case Vs:e.depthFunc(e.GEQUAL);break;case Gs:e.depthFunc(e.GREATER);break;case Ws:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ce=ge}},setLocked:function(ge){L=ge},setClear:function(ge){_e!==ge&&(_e=ge,K&&(ge=1-ge),e.clearDepth(ge))},reset:function(){L=!1,ne=null,ce=null,_e=null,K=!1}}}function a(){let L=!1,K=null,ne=null,ce=null,_e=null,ge=null,Ce=null,se=null,Fe=null;return{setTest:function(De){L||(De?ue(e.STENCIL_TEST):Ae(e.STENCIL_TEST))},setMask:function(De){K!==De&&!L&&(e.stencilMask(De),K=De)},setFunc:function(De,qe,Ee){(ne!==De||ce!==qe||_e!==Ee)&&(e.stencilFunc(De,qe,Ee),ne=De,ce=qe,_e=Ee)},setOp:function(De,qe,Ee){(ge!==De||Ce!==qe||se!==Ee)&&(e.stencilOp(De,qe,Ee),ge=De,Ce=qe,se=Ee)},setLocked:function(De){L=De},setClear:function(De){Fe!==De&&(e.clearStencil(De),Fe=De)},reset:function(){L=!1,K=null,ne=null,ce=null,_e=null,ge=null,Ce=null,se=null,Fe=null}}}let n=new i,s=new r,o=new a,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,v=[],_=null,m=!1,p=null,x=null,E=null,y=null,T=null,A=null,g=null,b=new ke(0,0,0),R=0,k=!1,P=null,F=null,Y=null,I=null,q=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,oe=0,D=e.getParameter(e.VERSION);D.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(D)[1]),O=oe>=1):D.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),O=oe>=2);let V=null,J={},G=e.getParameter(e.SCISSOR_BOX),C=e.getParameter(e.VIEWPORT),z=new yt().fromArray(G),te=new yt().fromArray(C);function xe(L,K,ne,ce){let _e=new Uint8Array(4),ge=e.createTexture();e.bindTexture(L,ge),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ce=0;Ce<ne;Ce++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(K,0,e.RGBA,1,1,ce,0,e.RGBA,e.UNSIGNED_BYTE,_e):e.texImage2D(K+Ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,_e);return ge}let Me={};Me[e.TEXTURE_2D]=xe(e.TEXTURE_2D,e.TEXTURE_2D,1),Me[e.TEXTURE_CUBE_MAP]=xe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[e.TEXTURE_2D_ARRAY]=xe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Me[e.TEXTURE_3D]=xe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ue(e.DEPTH_TEST),s.setFunc(Ma),vt(!1),We(bl),ue(e.CULL_FACE),rt(Wr);function ue(L){h[L]!==!0&&(e.enable(L),h[L]=!0)}function Ae(L){h[L]!==!1&&(e.disable(L),h[L]=!1)}function He(L,K){return u[L]!==K?(e.bindFramebuffer(L,K),u[L]=K,L===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=K),L===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=K),!0):!1}function Re(L,K){let ne=v,ce=!1;if(L){ne=f.get(K),ne===void 0&&(ne=[],f.set(K,ne));let _e=L.textures;if(ne.length!==_e.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let ge=0,Ce=_e.length;ge<Ce;ge++)ne[ge]=e.COLOR_ATTACHMENT0+ge;ne.length=_e.length,ce=!0}}else ne[0]!==e.BACK&&(ne[0]=e.BACK,ce=!0);ce&&e.drawBuffers(ne)}function et(L){return _!==L?(e.useProgram(L),_=L,!0):!1}let At={[Hr]:e.FUNC_ADD,[Wu]:e.FUNC_SUBTRACT,[ju]:e.FUNC_REVERSE_SUBTRACT};At[Xu]=e.MIN,At[qu]=e.MAX;let St={[$u]:e.ZERO,[Yu]:e.ONE,[Ku]:e.SRC_COLOR,[Fc]:e.SRC_ALPHA,[id]:e.SRC_ALPHA_SATURATE,[ed]:e.DST_COLOR,[Ju]:e.DST_ALPHA,[Zu]:e.ONE_MINUS_SRC_COLOR,[kc]:e.ONE_MINUS_SRC_ALPHA,[td]:e.ONE_MINUS_DST_COLOR,[Qu]:e.ONE_MINUS_DST_ALPHA,[rd]:e.CONSTANT_COLOR,[ad]:e.ONE_MINUS_CONSTANT_COLOR,[nd]:e.CONSTANT_ALPHA,[sd]:e.ONE_MINUS_CONSTANT_ALPHA};function rt(L,K,ne,ce,_e,ge,Ce,se,Fe,De){if(L===Wr){m===!0&&(Ae(e.BLEND),m=!1);return}if(m===!1&&(ue(e.BLEND),m=!0),L!==Gu){if(L!==p||De!==k){if((x!==Hr||T!==Hr)&&(e.blendEquation(e.FUNC_ADD),x=Hr,T=Hr),De)switch(L){case xa:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case El:e.blendFunc(e.ONE,e.ONE);break;case Tl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case wl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ue("WebGLState: Invalid blending: ",L);break}else switch(L){case xa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case El:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Tl:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wl:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",L);break}E=null,y=null,A=null,g=null,b.set(0,0,0),R=0,p=L,k=De}return}_e=_e||K,ge=ge||ne,Ce=Ce||ce,(K!==x||_e!==T)&&(e.blendEquationSeparate(At[K],At[_e]),x=K,T=_e),(ne!==E||ce!==y||ge!==A||Ce!==g)&&(e.blendFuncSeparate(St[ne],St[ce],St[ge],St[Ce]),E=ne,y=ce,A=ge,g=Ce),(se.equals(b)===!1||Fe!==R)&&(e.blendColor(se.r,se.g,se.b,Fe),b.copy(se),R=Fe),p=L,k=!1}function dt(L,K){L.side===Pi?Ae(e.CULL_FACE):ue(e.CULL_FACE);let ne=L.side===Qt;K&&(ne=!ne),vt(ne),L.blending===xa&&L.transparent===!1?rt(Wr):rt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),s.setFunc(L.depthFunc),s.setTest(L.depthTest),s.setMask(L.depthWrite),n.setMask(L.colorWrite);let ce=L.stencilWrite;o.setTest(ce),ce&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),nt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):Ae(e.SAMPLE_ALPHA_TO_COVERAGE)}function vt(L){P!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),P=L)}function We(L){L!==zu?(ue(e.CULL_FACE),L!==F&&(L===bl?e.cullFace(e.BACK):L===Vu?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ae(e.CULL_FACE),F=L}function Ye(L){L!==Y&&(O&&e.lineWidth(L),Y=L)}function nt(L,K,ne){L?(ue(e.POLYGON_OFFSET_FILL),(I!==K||q!==ne)&&(I=K,q=ne,s.getReversed()&&(K=-K,ne=-ne),e.polygonOffset(K,ne))):Ae(e.POLYGON_OFFSET_FILL)}function Rt(L){L?ue(e.SCISSOR_TEST):Ae(e.SCISSOR_TEST)}function Kt(L){L===void 0&&(L=e.TEXTURE0+ee-1),V!==L&&(e.activeTexture(L),V=L)}function H(L,K,ne){ne===void 0&&(V===null?ne=e.TEXTURE0+ee-1:ne=V);let ce=J[ne];ce===void 0&&(ce={type:void 0,texture:void 0},J[ne]=ce),(ce.type!==L||ce.texture!==K)&&(V!==ne&&(e.activeTexture(ne),V=ne),e.bindTexture(L,K||Me[L]),ce.type=L,ce.texture=K)}function Gt(){let L=J[V];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function tt(){try{e.compressedTexImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function Mt(){try{e.compressedTexImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function me(){try{e.texSubImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function ie(){try{e.texSubImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function $(){try{e.compressedTexSubImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function le(){try{e.compressedTexSubImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function Ve(){try{e.texStorage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function w(){try{e.texStorage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function S(){try{e.texImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function W(){try{e.texImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function ae(L){return d[L]!==void 0?d[L]:e.getParameter(L)}function Q(L,K){d[L]!==K&&(e.pixelStorei(L,K),d[L]=K)}function pe(L){z.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),z.copy(L))}function he(L){te.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),te.copy(L))}function N(L,K){let ne=c.get(K);ne===void 0&&(ne=new WeakMap,c.set(K,ne));let ce=ne.get(L);ce===void 0&&(ce=e.getUniformBlockIndex(K,L.name),e.uniformBlockBinding(K,ce,ce),ne.set(L,ce))}function re(L,K,ne){let ce=c.get(K).get(L);l[ce]!==ne&&(e.bindBufferBase(e.UNIFORM_BUFFER,ce,ne),l[ce]=ne)}function fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},V=null,J={},u={},l={},f=new WeakMap,v=[],_=null,m=!1,p=null,x=null,E=null,y=null,T=null,A=null,g=null,b=new ke(0,0,0),R=0,k=!1,P=null,F=null,Y=null,I=null,q=null,z.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:ue,disable:Ae,bindFramebuffer:He,drawBuffers:Re,useProgram:et,setBlending:rt,setMaterial:dt,setFlipSided:vt,setCullFace:We,setLineWidth:Ye,setPolygonOffset:nt,setScissorTest:Rt,activeTexture:Kt,bindTexture:H,unbindTexture:Gt,compressedTexImage2D:tt,compressedTexImage3D:Mt,texImage2D:S,texImage3D:W,pixelStorei:Q,getParameter:ae,updateUBOMapping:N,uniformBlockBinding:re,texStorage2D:Ve,texStorage3D:w,texSubImage2D:me,texSubImage3D:ie,compressedTexSubImage2D:$,compressedTexSubImage3D:le,scissor:pe,viewport:he,reset:fe}}function Uv(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,h=new WeakMap,d=new Set,u,f=new WeakMap,v=new Set,_=new FinalizationRegistry(w=>v.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,S){return m?new OffscreenCanvas(w,S):Bn("canvas")}function x(w,S,W){let ae=1,Q=Ve(w);if((Q.width>W||Q.height>W)&&(ae=W/Math.max(Q.width,Q.height)),ae<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let pe=Math.floor(ae*Q.width),he=Math.floor(ae*Q.height);u===void 0&&(u=p(pe,he));let N=S?p(pe,he):u;return N.width=pe,N.height=he,N.getContext("2d").drawImage(w,0,0,pe,he),Ie("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+pe+"x"+he+")."),N}else return"data"in w&&Ie("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function E(w){return w.generateMipmaps}function y(w){e.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(w,S,W,ae,Q,pe=!1){if(w!==null){if(e[w]!==void 0)return e[w];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let he;ae&&(he=t.get("EXT_texture_norm16"),he||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=S;if(S===e.RED&&(W===e.FLOAT&&(N=e.R32F),W===e.HALF_FLOAT&&(N=e.R16F),W===e.UNSIGNED_BYTE&&(N=e.R8),W===e.UNSIGNED_SHORT&&he&&(N=he.R16_EXT),W===e.SHORT&&he&&(N=he.R16_SNORM_EXT)),S===e.RED_INTEGER&&(W===e.UNSIGNED_BYTE&&(N=e.R8UI),W===e.UNSIGNED_SHORT&&(N=e.R16UI),W===e.UNSIGNED_INT&&(N=e.R32UI),W===e.BYTE&&(N=e.R8I),W===e.SHORT&&(N=e.R16I),W===e.INT&&(N=e.R32I)),S===e.RG&&(W===e.FLOAT&&(N=e.RG32F),W===e.HALF_FLOAT&&(N=e.RG16F),W===e.UNSIGNED_BYTE&&(N=e.RG8),W===e.UNSIGNED_SHORT&&he&&(N=he.RG16_EXT),W===e.SHORT&&he&&(N=he.RG16_SNORM_EXT)),S===e.RG_INTEGER&&(W===e.UNSIGNED_BYTE&&(N=e.RG8UI),W===e.UNSIGNED_SHORT&&(N=e.RG16UI),W===e.UNSIGNED_INT&&(N=e.RG32UI),W===e.BYTE&&(N=e.RG8I),W===e.SHORT&&(N=e.RG16I),W===e.INT&&(N=e.RG32I)),S===e.RGB_INTEGER&&(W===e.UNSIGNED_BYTE&&(N=e.RGB8UI),W===e.UNSIGNED_SHORT&&(N=e.RGB16UI),W===e.UNSIGNED_INT&&(N=e.RGB32UI),W===e.BYTE&&(N=e.RGB8I),W===e.SHORT&&(N=e.RGB16I),W===e.INT&&(N=e.RGB32I)),S===e.RGBA_INTEGER&&(W===e.UNSIGNED_BYTE&&(N=e.RGBA8UI),W===e.UNSIGNED_SHORT&&(N=e.RGBA16UI),W===e.UNSIGNED_INT&&(N=e.RGBA32UI),W===e.BYTE&&(N=e.RGBA8I),W===e.SHORT&&(N=e.RGBA16I),W===e.INT&&(N=e.RGBA32I)),S===e.RGB&&(W===e.UNSIGNED_SHORT&&he&&(N=he.RGB16_EXT),W===e.SHORT&&he&&(N=he.RGB16_SNORM_EXT),W===e.UNSIGNED_INT_5_9_9_9_REV&&(N=e.RGB9_E5),W===e.UNSIGNED_INT_10F_11F_11F_REV&&(N=e.R11F_G11F_B10F)),S===e.RGBA){let re=pe?kn:$e.getTransfer(Q);W===e.FLOAT&&(N=e.RGBA32F),W===e.HALF_FLOAT&&(N=e.RGBA16F),W===e.UNSIGNED_BYTE&&(N=re===at?e.SRGB8_ALPHA8:e.RGBA8),W===e.UNSIGNED_SHORT&&he&&(N=he.RGBA16_EXT),W===e.SHORT&&he&&(N=he.RGBA16_SNORM_EXT),W===e.UNSIGNED_SHORT_4_4_4_4&&(N=e.RGBA4),W===e.UNSIGNED_SHORT_5_5_5_1&&(N=e.RGB5_A1)}return(N===e.R16F||N===e.R32F||N===e.RG16F||N===e.RG32F||N===e.RGBA16F||N===e.RGBA32F)&&t.get("EXT_color_buffer_float"),N}function g(w,S){let W;return w?S===null||S===Si||S===$r?W=e.DEPTH24_STENCIL8:S===vi?W=e.DEPTH32F_STENCIL8:S===Ea&&(W=e.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Si||S===$r?W=e.DEPTH_COMPONENT24:S===vi?W=e.DEPTH_COMPONENT32F:S===Ea&&(W=e.DEPTH_COMPONENT16),W}function b(w,S){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==Nt&&w.minFilter!==Jt?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function R(w){let S=new WeakRef(w);r.get(w).__ref=S,v.add(S),_.register(w,S,S)}function k(w){let S=r.get(w).__ref;S!==void 0&&(v.delete(S),_.unregister(S))}function P(w){Y(w.target)}function F(w){I(w.target)}function Y(w){w.removeEventListener("dispose",P),k(w),ee(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&d.delete(w)}function I(w){w.removeEventListener("dispose",F),k(w),oe(w)}function q(){for(let w of v){let S=w.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):Y(S))}v.clear(),d.clear()}function ee(w){let S=r.get(w);if(S.__webglInit===void 0)return;let W=w.source,ae=f.get(W);if(ae){let Q=ae[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&O(w),Object.keys(ae).length===0&&f.delete(W)}r.remove(w)}function O(w){let S=r.get(w);e.deleteTexture(S.__webglTexture);let W=w.source,ae=f.get(W);delete ae[S.__cacheKey],s.memory.textures--}function oe(w){let S=r.get(w);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=w.depthTexture;if(W&&W.renderTarget===w&&Y(W),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let pe=0;pe<S.__webglFramebuffer[Q].length;pe++)e.deleteFramebuffer(S.__webglFramebuffer[Q][pe]);else e.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)e.deleteFramebuffer(S.__webglFramebuffer[Q]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&e.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ae=w.textures;for(let Q=0,pe=ae.length;Q<pe;Q++){let he=r.get(ae[Q]);he.__webglTexture&&(e.deleteTexture(he.__webglTexture),s.memory.textures--),r.remove(ae[Q])}r.remove(w)}let D=0;function V(){D=0}function J(){return D}function G(w){D=w}function C(){let w=D;return w>=a.maxTextures&&Ie("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+a.maxTextures),D+=1,w}function z(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.mipmapsAutoUpdate),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function te(w,S){let W=r.get(w);if(w.isVideoTexture&&$(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&W.__version!==w.version){let ae=w.image;if(ae===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(W,w,S);return}}else w.isExternalTexture&&(W.__webglTexture=w.sourceTexture?w.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+S)}function xe(w,S){let W=r.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&W.__version!==w.version){dt(W,w,S);return}else w.isExternalTexture&&(W.__webglTexture=w.sourceTexture?w.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+S)}function Me(w,S){let W=r.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&W.__version!==w.version){dt(W,w,S);return}i.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+S)}function ue(w,S){let W=r.get(w);if(w.version>0&&W.__version!==w.version){vt(W,w,S);return}i.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+S)}let Ae={[Dn]:e.REPEAT,[Ii]:e.CLAMP_TO_EDGE,[js]:e.MIRRORED_REPEAT},He={[Nt]:e.NEAREST,[cd]:e.NEAREST_MIPMAP_NEAREST,[Ya]:e.NEAREST_MIPMAP_LINEAR,[Jt]:e.LINEAR,[ls]:e.LINEAR_MIPMAP_NEAREST,[$i]:e.LINEAR_MIPMAP_LINEAR},Re={[pd]:e.NEVER,[ih]:e.ALWAYS,[fd]:e.LESS,[eh]:e.LEQUAL,[md]:e.EQUAL,[th]:e.GEQUAL,[gd]:e.GREATER,[vd]:e.NOTEQUAL};function et(w,S){if(S.type===vi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Jt||S.magFilter===ls||S.magFilter===Ya||S.magFilter===$i||S.minFilter===Jt||S.minFilter===ls||S.minFilter===Ya||S.minFilter===$i)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(w,e.TEXTURE_WRAP_S,Ae[S.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,Ae[S.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,Ae[S.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,He[S.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,He[S.minFilter]),S.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,Re[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Nt||S.minFilter!==Ya&&S.minFilter!==$i||S.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||r.get(S).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,a.getMaxAnisotropy())),r.get(S).__currentAnisotropy=S.anisotropy}}}function At(w,S){let W=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",P),R(S));let ae=S.source,Q=f.get(ae);Q===void 0&&(Q={},f.set(ae,Q));let pe=z(S);if(pe!==w.__cacheKey){Q[pe]===void 0&&(Q[pe]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,W=!0),Q[pe].usedTimes++;let he=Q[w.__cacheKey];he!==void 0&&(Q[w.__cacheKey].usedTimes--,he.usedTimes===0&&O(S)),w.__cacheKey=pe,w.__webglTexture=Q[pe].texture}return W}function St(w,S,W){return Math.floor(Math.floor(w/W)/S)}function rt(w,S,W,ae){let Q=w.updateRanges;if(Q.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,W,ae,S.data);else{Q.sort((fe,L)=>fe.start-L.start);let pe=0;for(let fe=1;fe<Q.length;fe++){let L=Q[pe],K=Q[fe],ne=L.start+L.count,ce=St(K.start,S.width,4),_e=St(L.start,S.width,4);K.start<=ne+1&&ce===_e&&St(K.start+K.count-1,S.width,4)===ce?L.count=Math.max(L.count,K.start+K.count-L.start):(++pe,Q[pe]=K)}Q.length=pe+1;let he=i.getParameter(e.UNPACK_ROW_LENGTH),N=i.getParameter(e.UNPACK_SKIP_PIXELS),re=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let fe=0,L=Q.length;fe<L;fe++){let K=Q[fe],ne=Math.floor(K.start/4),ce=Math.ceil(K.count/4),_e=ne%S.width,ge=Math.floor(ne/S.width),Ce=ce;i.pixelStorei(e.UNPACK_SKIP_PIXELS,_e),i.pixelStorei(e.UNPACK_SKIP_ROWS,ge),i.texSubImage2D(e.TEXTURE_2D,0,_e,ge,Ce,1,W,ae,S.data)}w.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,he),i.pixelStorei(e.UNPACK_SKIP_PIXELS,N),i.pixelStorei(e.UNPACK_SKIP_ROWS,re)}}function dt(w,S,W){let ae=e.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ae=e.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ae=e.TEXTURE_3D);let Q=At(w,S),pe=S.source;i.bindTexture(ae,w.__webglTexture,e.TEXTURE0+W);let he=r.get(pe);if(pe.version!==he.__version||Q===!0){if(i.activeTexture(e.TEXTURE0+W),!(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)){let se=$e.getPrimaries($e.workingColorSpace),Fe=S.colorSpace===qi?null:$e.getPrimaries(S.colorSpace),De=S.colorSpace===qi||se===Fe?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}i.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let N=x(S.image,!1,a.maxTextureSize);N=le(S,N);let re=n.convert(S.format,S.colorSpace),fe=n.convert(S.type),L=A(S.internalFormat,re,fe,S.normalized,S.colorSpace,S.isVideoTexture);et(ae,S);let K,ne=S.mipmaps,ce=S.isVideoTexture!==!0,_e=he.__version===void 0||Q===!0,ge=pe.dataReady,Ce=b(S,N);if(S.isDepthTexture)L=g(S.format===Yi,S.type),_e&&(ce?i.texStorage2D(e.TEXTURE_2D,1,L,N.width,N.height):i.texImage2D(e.TEXTURE_2D,0,L,N.width,N.height,0,re,fe,null));else if(S.isDataTexture)if(ne.length>0){ce&&_e&&i.texStorage2D(e.TEXTURE_2D,Ce,L,ne[0].width,ne[0].height);for(let se=0,Fe=ne.length;se<Fe;se++)K=ne[se],ce?ge&&i.texSubImage2D(e.TEXTURE_2D,se,0,0,K.width,K.height,re,fe,K.data):i.texImage2D(e.TEXTURE_2D,se,L,K.width,K.height,0,re,fe,K.data);S.generateMipmaps=!1}else ce?(_e&&i.texStorage2D(e.TEXTURE_2D,Ce,L,N.width,N.height),ge&&rt(S,N,re,fe)):i.texImage2D(e.TEXTURE_2D,0,L,N.width,N.height,0,re,fe,N.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ce&&_e&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ce,L,ne[0].width,ne[0].height,N.depth);for(let se=0,Fe=ne.length;se<Fe;se++)if(K=ne[se],S.format!==_i)if(re!==null)if(ce){if(ge)if(S.layerUpdates.size>0){let De=hc(K.width,K.height,S.format,S.type);for(let qe of S.layerUpdates){let Ee=K.data.subarray(qe*De/K.data.BYTES_PER_ELEMENT,(qe+1)*De/K.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,qe,K.width,K.height,1,re,Ee)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,N.depth,re,K.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,se,L,K.width,K.height,N.depth,0,K.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?ge&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,N.depth,re,fe,K.data):i.texImage3D(e.TEXTURE_2D_ARRAY,se,L,K.width,K.height,N.depth,0,re,fe,K.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ce&&_e&&i.texStorage2D(e.TEXTURE_2D,Ce,L,ne[0].width,ne[0].height);for(let se=0,Fe=ne.length;se<Fe;se++)K=ne[se],S.format!==_i?re!==null?ce?ge&&i.compressedTexSubImage2D(e.TEXTURE_2D,se,0,0,K.width,K.height,re,K.data):i.compressedTexImage2D(e.TEXTURE_2D,se,L,K.width,K.height,0,K.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?ge&&i.texSubImage2D(e.TEXTURE_2D,se,0,0,K.width,K.height,re,fe,K.data):i.texImage2D(e.TEXTURE_2D,se,L,K.width,K.height,0,re,fe,K.data)}else if(S.isDataArrayTexture)if(ce){if(_e&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ce,L,N.width,N.height,N.depth),ge)if(S.layerUpdates.size>0){let se=hc(N.width,N.height,S.format,S.type);for(let Fe of S.layerUpdates){let De=N.data.subarray(Fe*se/N.data.BYTES_PER_ELEMENT,(Fe+1)*se/N.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Fe,N.width,N.height,1,re,fe,De)}S.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,re,fe,N.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,L,N.width,N.height,N.depth,0,re,fe,N.data);else if(S.isData3DTexture)ce?(_e&&i.texStorage3D(e.TEXTURE_3D,Ce,L,N.width,N.height,N.depth),ge&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,re,fe,N.data)):i.texImage3D(e.TEXTURE_3D,0,L,N.width,N.height,N.depth,0,re,fe,N.data);else if(S.isFramebufferTexture){if(_e)if(ce)i.texStorage2D(e.TEXTURE_2D,Ce,L,N.width,N.height);else{let se=N.width,Fe=N.height;for(let De=0;De<Ce;De++)i.texImage2D(e.TEXTURE_2D,De,L,se,Fe,0,re,fe,null),se>>=1,Fe>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in e){let se=e.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),N.parentNode!==se){se.appendChild(N),d.add(S),se.onpaint=Fe=>{let De=Fe.changedElements;for(let qe of d)De.includes(qe.image)&&(qe.needsUpdate=!0)},se.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,N);else{let Fe=e.RGBA,De=e.RGBA,qe=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Fe,De,qe,N)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ce&&_e){let se=Ve(ne[0]);i.texStorage2D(e.TEXTURE_2D,Ce,L,se.width,se.height)}for(let se=0,Fe=ne.length;se<Fe;se++)K=ne[se],ce?ge&&i.texSubImage2D(e.TEXTURE_2D,se,0,0,re,fe,K):i.texImage2D(e.TEXTURE_2D,se,L,re,fe,K);S.generateMipmaps=!1}else if(ce){if(_e){let se=Ve(N);i.texStorage2D(e.TEXTURE_2D,Ce,L,se.width,se.height)}ge&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,re,fe,N)}else i.texImage2D(e.TEXTURE_2D,0,L,re,fe,N);E(S)&&S.mipmapsAutoUpdate===!0&&y(ae),he.__version=pe.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function vt(w,S,W){if(S.image.length!==6)return;let ae=At(w,S),Q=S.source;i.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+W);let pe=r.get(Q);if(Q.version!==pe.__version||ae===!0){i.activeTexture(e.TEXTURE0+W);let he=$e.getPrimaries($e.workingColorSpace),N=S.colorSpace===qi?null:$e.getPrimaries(S.colorSpace),re=S.colorSpace===qi||he===N?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let fe=S.isCompressedTexture||S.image[0].isCompressedTexture,L=S.image[0]&&S.image[0].isDataTexture,K=[];for(let Ee=0;Ee<6;Ee++)!fe&&!L?K[Ee]=x(S.image[Ee],!0,a.maxCubemapSize):K[Ee]=L?S.image[Ee].image:S.image[Ee],K[Ee]=le(S,K[Ee]);let ne=K[0],ce=n.convert(S.format,S.colorSpace),_e=n.convert(S.type),ge=A(S.internalFormat,ce,_e,S.normalized,S.colorSpace),Ce=S.isVideoTexture!==!0,se=pe.__version===void 0||ae===!0,Fe=Q.dataReady,De=b(S,ne);et(e.TEXTURE_CUBE_MAP,S);let qe;if(S.isDepthTexture){if(ge=g(S.format===Yi,S.type),se)if(Ce)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,ge,ne.width,ne.height);else for(let Ee=0;Ee<6;Ee++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ge,ne.width,ne.height,0,ce,_e,null)}else if(fe){Ce&&se&&i.texStorage2D(e.TEXTURE_CUBE_MAP,De,ge,ne.width,ne.height);for(let Ee=0;Ee<6;Ee++){qe=K[Ee].mipmaps;for(let ft=0;ft<qe.length;ft++){let mt=qe[ft];S.format!==_i?ce!==null?Ce?Fe&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft,0,0,mt.width,mt.height,ce,mt.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft,ge,mt.width,mt.height,0,mt.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?Fe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft,0,0,mt.width,mt.height,ce,_e,mt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft,ge,mt.width,mt.height,0,ce,_e,mt.data)}}}else{if(qe=S.mipmaps,Ce&&se){qe.length>0&&De++;let Ee=Ve(K[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,De,ge,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(L){Ce?Fe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,K[Ee].width,K[Ee].height,ce,_e,K[Ee].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ge,K[Ee].width,K[Ee].height,0,ce,_e,K[Ee].data);for(let ft=0;ft<qe.length;ft++){let mt=qe[ft].image[Ee].image;Ce?Fe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft+1,0,0,mt.width,mt.height,ce,_e,mt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft+1,ge,mt.width,mt.height,0,ce,_e,mt.data)}}else{Ce?Fe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ce,_e,K[Ee]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ge,ce,_e,K[Ee]);for(let ft=0;ft<qe.length;ft++){let mt=qe[ft];Ce?Fe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft+1,0,0,ce,_e,mt.image[Ee]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft+1,ge,ce,_e,mt.image[Ee])}}}E(S)&&S.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),pe.__version=Q.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function We(w,S,W,ae,Q,pe){let he=n.convert(W.format,W.colorSpace),N=n.convert(W.type),re=A(W.internalFormat,he,N,W.normalized,W.colorSpace),fe=r.get(S),L=r.get(W);if(L.__renderTarget=S,!fe.__hasExternalTextures){let K=Math.max(1,S.width>>pe),ne=Math.max(1,S.height>>pe);Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY?i.texImage3D(Q,pe,re,K,ne,S.depth,0,he,N,null):i.texImage2D(Q,pe,re,K,ne,0,he,N,null)}i.bindFramebuffer(e.FRAMEBUFFER,w),ie(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ae,Q,L.__webglTexture,0,me(S)):(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ae,Q,L.__webglTexture,pe),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Ye(w,S,W){if(e.bindRenderbuffer(e.RENDERBUFFER,w),S.depthBuffer){let ae=S.depthTexture,Q=ae&&ae.isDepthTexture?ae.type:null,pe=g(S.stencilBuffer,Q),he=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ie(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(S),pe,S.width,S.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(S),pe,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,pe,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,he,e.RENDERBUFFER,w)}else{let ae=S.textures;for(let Q=0;Q<ae.length;Q++){let pe=ae[Q],he=n.convert(pe.format,pe.colorSpace),N=n.convert(pe.type),re=A(pe.internalFormat,he,N,pe.normalized,pe.colorSpace);ie(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(S),re,S.width,S.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(S),re,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,re,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function nt(w,S,W){let ae=S.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=r.get(S.depthTexture);Q.__renderTarget=S;let pe=ae?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||pe.width!==S.width||pe.height!==S.height)&&(pe.width=S.width,pe.height=S.height,S.depthTexture.needsUpdate=!0),ae?ue(S.depthTexture,0):te(S.depthTexture,0);let he=Q.__webglTexture,N=me(S),re=ae?e.TEXTURE_CUBE_MAP_POSITIVE_X+W:e.TEXTURE_2D,fe=S.depthTexture.format===Yi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ki)ie(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,re,he,0,N):e.framebufferTexture2D(e.FRAMEBUFFER,fe,re,he,0);else if(S.depthTexture.format===Yi)ie(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,re,he,0,N):e.framebufferTexture2D(e.FRAMEBUFFER,fe,re,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(w){let S=r.get(w),W=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let ae=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ae){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ae.removeEventListener("dispose",Q)};ae.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=ae}if(w.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let ae=0;ae<6;ae++)nt(S.__webglFramebuffer[ae],w,ae);else w.texture.mipmaps.length>0?nt(S.__webglFramebuffer[0],w,0):nt(S.__webglFramebuffer,w,0);else if(W){S.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[ae]),S.__webglDepthbuffer[ae]===void 0)S.__webglDepthbuffer[ae]=e.createRenderbuffer(),Ye(S.__webglDepthbuffer[ae],w,!1);else{let Q=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=S.__webglDepthbuffer[ae];e.bindRenderbuffer(e.RENDERBUFFER,pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,pe)}}else if(w.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),Ye(S.__webglDepthbuffer,w,!1);else{let ae=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Q),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,Q)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function Kt(w,S,W){let ae=r.get(w);S!==void 0&&We(ae.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),W!==void 0&&Rt(w)}function H(w){let S=w.texture,W=r.get(w),ae=r.get(S);w.addEventListener("dispose",F),R(w);let Q=w.textures,pe=w.isWebGLCubeRenderTarget===!0,he=Q.length>1;if(he||(ae.__webglTexture===void 0&&(ae.__webglTexture=e.createTexture()),ae.__version=S.version,s.memory.textures++),pe){W.__webglFramebuffer=[];for(let N=0;N<6;N++)if(S.mipmaps.length>0){W.__webglFramebuffer[N]=[];for(let re=0;re<S.mipmaps.length;re++)W.__webglFramebuffer[N][re]=e.createFramebuffer()}else W.__webglFramebuffer[N]=e.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let N=0;N<S.mipmaps.length;N++)W.__webglFramebuffer[N]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(he)for(let N=0,re=Q.length;N<re;N++){let fe=r.get(Q[N]);fe.__webglTexture===void 0&&(fe.__webglTexture=e.createTexture(),s.memory.textures++)}if(w.samples>0&&ie(w)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let N=0;N<Q.length;N++){let re=Q[N];W.__webglColorRenderbuffer[N]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[N]);let fe=n.convert(re.format,re.colorSpace),L=n.convert(re.type),K=A(re.internalFormat,fe,L,re.normalized,re.colorSpace,w.isXRRenderTarget===!0),ne=me(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,K,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+N,e.RENDERBUFFER,W.__webglColorRenderbuffer[N])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(W.__webglDepthRenderbuffer=e.createRenderbuffer(),Ye(W.__webglDepthRenderbuffer,w,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(pe){i.bindTexture(e.TEXTURE_CUBE_MAP,ae.__webglTexture),et(e.TEXTURE_CUBE_MAP,S);for(let N=0;N<6;N++)if(S.mipmaps.length>0)for(let re=0;re<S.mipmaps.length;re++)We(W.__webglFramebuffer[N][re],w,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+N,re);else We(W.__webglFramebuffer[N],w,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);E(S)?y(e.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),i.unbindTexture()}else if(he){for(let N=0,re=Q.length;N<re;N++){let fe=Q[N],L=r.get(fe),K=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(K=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(K,L.__webglTexture),et(K,fe),We(W.__webglFramebuffer,w,fe,e.COLOR_ATTACHMENT0+N,K,0),E(fe)&&y(K)}i.unbindTexture()}else{let N=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(N=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(N,ae.__webglTexture),et(N,S),S.mipmaps.length>0)for(let re=0;re<S.mipmaps.length;re++)We(W.__webglFramebuffer[re],w,S,e.COLOR_ATTACHMENT0,N,re);else We(W.__webglFramebuffer,w,S,e.COLOR_ATTACHMENT0,N,0);E(S)?y(N):S.mipmaps.length>0&&e.texParameteri(N,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),i.unbindTexture()}w.depthBuffer&&Rt(w)}function Gt(w){let S=w.textures;for(let W=0,ae=S.length;W<ae;W++){let Q=S[W];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let pe=T(w),he=r.get(Q).__webglTexture;i.bindTexture(pe,he),y(pe),i.unbindTexture()}}}let tt=[];function Mt(w){if(w.samples>0){if(ie(w)===!1){let S=w.textures,W=w.width,ae=w.height,Q=e.COLOR_BUFFER_BIT,pe=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=r.get(w),N=S.length>1;if(N)for(let re=0;re<S.length;re++)i.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let re=0;re<S.length;re++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=e.STENCIL_BUFFER_BIT)),N){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,he.__webglColorRenderbuffer[re]);let fe=r.get(S[re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,fe,0)}e.blitFramebuffer(0,0,W,ae,0,0,W,ae,Q,e.NEAREST),l===!0&&(tt.length=0,tt.push(e.COLOR_ATTACHMENT0+re),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&tt.push(pe),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,tt))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),N)for(let re=0;re<S.length;re++){i.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,he.__webglColorRenderbuffer[re]);let fe=r.get(S[re]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,fe,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let S=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function me(w){return Math.min(a.maxSamples,w.samples)}function ie(w){let S=r.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function $(w){let S=s.render.frame;h.get(w)!==S&&(h.set(w,S),w.update())}function le(w,S){let W=w.colorSpace,ae=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||W!==Fn&&W!==qi&&($e.getTransfer(W)===at?(ae!==_i||Q!==ri)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",W)),S}function Ve(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=V,this.getTextureUnits=J,this.setTextureUnits=G,this.setTexture2D=te,this.setTexture2DArray=xe,this.setTexture3D=Me,this.setTextureCube=ue,this.rebindTextures=Kt,this.setupRenderTarget=H,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=We,this.useMultisampledRTT=ie,this.dispose=q}function Ov(e,t){function i(r,a=qi){let n,s=$e.getTransfer(a);if(r===ri)return e.UNSIGNED_BYTE;if(r===Io)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Lo)return e.UNSIGNED_SHORT_5_5_5_1;if(r===Yc)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===Kc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===qc)return e.BYTE;if(r===$c)return e.SHORT;if(r===Ea)return e.UNSIGNED_SHORT;if(r===Po)return e.INT;if(r===Si)return e.UNSIGNED_INT;if(r===vi)return e.FLOAT;if(r===yi)return e.HALF_FLOAT;if(r===Zc)return e.ALPHA;if(r===Jc)return e.RGB;if(r===_i)return e.RGBA;if(r===Ki)return e.DEPTH_COMPONENT;if(r===Yi)return e.DEPTH_STENCIL;if(r===Qc)return e.RED;if(r===Do)return e.RED_INTEGER;if(r===fr)return e.RG;if(r===No)return e.RG_INTEGER;if(r===Uo)return e.RGBA_INTEGER;if(r===wn||r===An||r===Rn||r===Cn)if(s===at)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===wn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===An)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Rn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Cn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===wn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===An)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Rn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Cn)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Xs||r===qs||r===$s||r===Ys)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Xs)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===qs)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===$s)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ys)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ks||r===Zs||r===Js||r===Qs||r===eo||r===Nn||r===to)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Ks||r===Zs)return s===at?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Js)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===Qs)return n.COMPRESSED_R11_EAC;if(r===eo)return n.COMPRESSED_SIGNED_R11_EAC;if(r===Nn)return n.COMPRESSED_RG11_EAC;if(r===to)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===io||r===ro||r===ao||r===no||r===so||r===oo||r===lo||r===co||r===ho||r===uo||r===po||r===fo||r===mo||r===go)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===io)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ro)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ao)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===no)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===so)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===oo)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===lo)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===co)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ho)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===uo)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===po)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===fo)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===mo)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===go)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===vo||r===_o||r===xo)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===vo)return s===at?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===_o)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===xo)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===So||r===yo||r===Un||r===Mo)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===So)return n.COMPRESSED_RED_RGTC1_EXT;if(r===yo)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Un)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Mo)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===$r?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}function Vv(e,t){function i(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function r(m,p){p.color.getRGB(m.fogColor.value,Vh(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function a(m,p,x,E,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?n(m,p):p.isMeshLambertMaterial?(n(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(n(m,p),d(m,p)):p.isMeshPhongMaterial?(n(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(n(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(n(m,p),v(m,p)):p.isMeshDepthMaterial?n(m,p):p.isMeshDistanceMaterial?(n(m,p),_(m,p)):p.isMeshNormalMaterial?n(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,i(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,i(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,i(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,i(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,i(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,i(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),E=x.envMap,y=x.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(zv.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(su),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,i(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,i(p.aoMap,m.aoMapTransform))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,i(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=E*.5,p.map&&(m.map.value=p.map,i(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,i(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,i(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,i(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,i(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,i(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,i(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,i(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,i(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,i(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,i(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,i(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,i(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,i(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,i(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,i(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,i(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Gv(e,t,i,r){let a={},n={};function s(x,E){let y=E.program;r.uniformBlockBinding(x,y,a[x.id])}function o(x,E){let y=a[x.id];y===void 0&&(v(x),y=l(x),a[x.id]=y,x.addEventListener("dispose",m));let T=E.program;r.updateUBOMapping(x,T);let A=t.render.frame;n[x.id]!==A&&(c(x),n[x.id]=A)}function l(x){let E=e.createBuffer(),y=x.__size,T=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,y,T),e.bindBuffer(e.UNIFORM_BUFFER,null),E}function c(x){let E=a[x.id],y=x.uniforms,T=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let A=0,g=y.length;A<g;A++){let b=y[A];if(Array.isArray(b))for(let R=0,k=b.length;R<k;R++)h(b[R],A,R,T);else h(b,A,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(x,E,y,T){if(u(x,E,y,T)===!0){let A=x.__offset,g=x.value;if(Array.isArray(g)){let b=0;for(let R=0;R<g.length;R++){let k=g[R],P=_(k,!0);d(k,x.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,x.__data)}}function d(x,E,y){typeof x=="number"||typeof x=="boolean"?E[y]=x:x.isMatrix3?(E[y]=x.elements[0],E[y+1]=x.elements[1],E[y+2]=x.elements[2],E[y+3]=0,E[y+4]=x.elements[3],E[y+5]=x.elements[4],E[y+6]=x.elements[5],E[y+7]=0,E[y+8]=x.elements[6],E[y+9]=x.elements[7],E[y+10]=x.elements[8],E[y+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-y),y):x.toArray(E,y)}function u(x,E,y,T){let A=x.value,g=E+"_"+y;if(Array.isArray(A)){T[g]===void 0&&(T[g]=[]);let b=T[g],R=!1;for(let k=0;k<A.length;k++)f(A[k],b,k)===!0&&(R=!0);return R}return f(A,T,g)}function f(x,E,y){if(E[y]===void 0)return typeof x=="number"||typeof x=="boolean"?E[y]=x:ArrayBuffer.isView(x)?E[y]=x.slice():E[y]=x.clone(),!0;{let T=E[y];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return E[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function v(x){let E=x.uniforms,y=0,T=16;for(let g=0,b=E.length;g<b;g++){let R=Array.isArray(E[g])?E[g]:[E[g]];for(let k=0,P=R.length;k<P;k++){let F=R[k],Y=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(E[g])||Array.isArray(F.value),q=y;for(let O=0,oe=Y.length;O<oe;O++){let D=Y[O],V=_(D,I),J=y%T,G=J%V.boundary,C=J+G;y+=G,C!==0&&T-C<V.storage&&(y+=T-C),O===0&&(q=y),y+=V.storage}let ee=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new ee((y-q)/Float32Array.BYTES_PER_ELEMENT),F.__offset=q}}let A=y%T;return A>0&&(y+=T-A),x.__size=y,x.__cache={},this}function _(x,E){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let E=x.target;E.removeEventListener("dispose",m),e.deleteBuffer(a[E.id]),delete a[E.id],delete n[E.id]}function p(){for(let x in a)e.deleteBuffer(a[x]);a={},n={}}return{bind:s,update:o,dispose:p}}function jv(){return mi===null&&(mi=new lp(Wv,16,16,fr,yi),mi.name="DFG_LUT",mi.minFilter=Jt,mi.magFilter=Jt,mi.wrapS=Ii,mi.wrapT=Ii,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}function qv(e,t=!1){let i=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),n={},s={},o=e[0].morphTargetsRelative,l=new zt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<e.length;++h){let d=e[h],u=0,f=0;if(i!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let v in d.attributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;n[v]===void 0&&(n[v]=[]),n[v].push(d.attributes[v]),u++}if(u!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let v in d.morphAttributes){if(!a.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[v].length!==e[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(d.morphAttributes[v]),f++}if(f!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let v;if(i)v=d.index.count;else if(d.attributes.position!==void 0)v=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,v,h),c+=v}}if(i){let h=0,d=[];for(let u=0;u<e.length;++u){let f=e[u].index;for(let v=0;v<f.count;++v)d.push(f.getX(v)+h);h+=e[u].attributes.position.count}l.setIndex(d)}for(let h in n){let d=Dc(n[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in s){let d=s[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<s[h].length;++_)f.push(s[h][_][u]);let v=Dc(f);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}}return l}function Dc(e){let t,i,r,a=-1,n=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=h.itemSize),i!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=h.normalized),r!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=h.gpuType),a!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=h.count*i}let s=new t(n),o=new Ni(s,i,r),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let d=l/i;for(let u=0,f=h.count;u<f;u++)for(let v=0;v<i;v++){let _=h.getComponent(u,v);o.setComponent(u+d,v,_)}}else s.set(h.array,l);l+=h.count*i}return a!==void 0&&(o.gpuType=a),o}function $v(e,t=[]){let i=new Set(t),r=new Map,a=[];e.updateMatrixWorld(!0);let n=l=>{if(!i.has(l)){if(l.isMesh&&!Array.isArray(l.material)&&!l.isSkinnedMesh&&!l.morphTargetInfluences){let c=l.geometry,h=Object.keys(c.attributes).sort().map(u=>u+":"+c.attributes[u].itemSize+":"+c.attributes[u].normalized).join(","),d=l.material.uuid+"|"+l.castShadow+"|"+l.receiveShadow+"|"+!!c.index+"|"+h;r.has(d)||r.set(d,[]),r.get(d).push(l)}for(let c of l.children)n(c)}};n(e);let s=0,o=0;for(let l of r.values()){if(s+=l.length,l.length<3){o+=l.length;continue}let c=l.map(u=>u.geometry.clone().applyMatrix4(u.matrixWorld)),h=qv(c,!1);if(c.forEach(u=>u.dispose()),!h){o+=l.length;continue}h.computeBoundingSphere();let d=new Ct(h,l[0].material);d.name="Static material batch",d.castShadow=l[0].castShadow,d.receiveShadow=l[0].receiveShadow,e.add(d);for(let u of l)u.removeFromParent(),a.push(u.geometry);o++}return{before:s,after:o,retired:a}}function Yv(e,t,i,r=14){let a=Math.atan2(Math.sin(t-e),Math.cos(t-e));return e+a*(1-Math.exp(-r*i))}function ga(e,t,i=1){let r=document.createElement("canvas");r.width=r.height=e;let a=r.getContext("2d");t(a,e);let n=new zo(r);return n.wrapS=n.wrapT=Dn,n.repeat.set(i,i),n.colorSpace=Ht,n.anisotropy=4,n}function En(e,t,i,r=.12){for(let a=0;a<i;a++){let n=Math.floor(70+Math.random()*150);e.fillStyle=`rgba(${n},${n},${n},${Math.random()*r})`;let s=Math.random()*2+.3;e.fillRect(Math.random()*t,Math.random()*t,s,s)}}function Kv(){let e=ga(256,(n,s)=>{n.fillStyle="#858b89",n.fillRect(0,0,s,s),En(n,s,7e3,.17),n.strokeStyle="rgba(40,48,48,.24)",n.lineWidth=1;for(let o=0;o<9;o++)n.beginPath(),n.moveTo(Math.random()*s,Math.random()*s),n.lineTo(Math.random()*s,Math.random()*s),n.stroke()},12),t=ga(256,(n,s)=>{n.fillStyle="#666e70",n.fillRect(0,0,s,s),En(n,s,5e3,.14),n.strokeStyle="rgba(28,35,38,.5)",n.lineWidth=2,n.strokeRect(1,1,s-2,s-2),n.strokeStyle="rgba(220,225,220,.08)",n.lineWidth=1,n.strokeRect(4,4,s-8,s-8)},18),i=ga(256,(n,s)=>{let o=n.createLinearGradient(0,0,s,0);o.addColorStop(0,"#89979e"),o.addColorStop(.45,"#d2d9da"),o.addColorStop(.7,"#8b999e"),o.addColorStop(1,"#bac4c6"),n.fillStyle=o,n.fillRect(0,0,s,s);for(let l=0;l<s;l+=2)n.fillStyle=`rgba(255,255,255,${Math.random()*.09})`,n.fillRect(0,l,s,1);En(n,s,1600,.06)},2),r=ga(128,(n,s)=>{n.fillStyle="#d5d9d4",n.fillRect(0,0,s,s),En(n,s,2800,.16);for(let o=0;o<18;o++)n.fillStyle="rgba(40,48,48,.08)",n.fillRect(Math.random()*s,Math.random()*s,Math.random()*8,1)},3),a=ga(128,(n,s)=>{n.fillStyle="#e5b62f",n.fillRect(0,0,s,s),n.strokeStyle="#20272b",n.lineWidth=22;for(let o=-s;o<s*2;o+=44)n.beginPath(),n.moveTo(o,s),n.lineTo(o+s,0),n.stroke()},3);return{concrete:new ot({map:e,bumpMap:e,bumpScale:.055,roughness:.94,metalness:.02,color:"#b7b9b4"}),floor:new ot({map:t,bumpMap:t,bumpScale:.035,roughness:.88,metalness:.08,color:"#a3aaab"}),steel:new ot({map:i,roughness:.31,metalness:.86,color:"#c3cccf"}),darkSteel:new ot({map:i,roughness:.42,metalness:.78,color:"#46545b"}),teal:new ot({map:r,roughness:.43,metalness:.48,color:"#168b92"}),navy:new ot({map:r,roughness:.48,metalness:.4,color:"#17354a"}),yellow:new ot({map:r,roughness:.48,metalness:.35,color:"#e5ad25"}),copper:new ot({roughness:.35,metalness:.82,color:"#b66b3c"}),rubber:new ot({roughness:.92,metalness:.03,color:"#161c20"}),white:new ot({map:r,roughness:.48,metalness:.25,color:"#d8dedd"}),hazard:new ot({map:a,roughness:.62,metalness:.2}),glass:new Gh({color:"#87cbd0",roughness:.14,metalness:.1,transmission:.25,transparent:!0,opacity:.72}),red:new ot({roughness:.42,metalness:.4,color:"#a93832"}),lamp:new ot({color:"#ffd890",emissive:"#ffb13b",emissiveIntensity:1.4,roughness:.35}),screen:new ot({color:"#123c43",emissive:"#20c8c4",emissiveIntensity:.72,roughness:.28,metalness:.15})}}function Zv(e,t,i="#37d7d1"){let r=document.createElement("canvas");r.width=512,r.height=144;let a=r.getContext("2d");a.fillStyle="rgba(7,20,30,.94)",a.beginPath(),a.roundRect(4,4,504,136,18),a.fill(),a.strokeStyle=i,a.lineWidth=3,a.stroke(),a.fillStyle=i,a.fillRect(20,20,5,102),a.fillStyle="#f3f7f5",a.font="600 34px Arial",a.fillText(e,42,61),a.fillStyle="#9fb6bd",a.font="22px Arial",a.fillText(t,42,103);let n=new zo(r);n.colorSpace=Ht;let s=new Mh(new Ho({map:n,transparent:!0,depthTest:!0}));return s.scale.set(3.6,1.01,1),s}function Ut(e,t,i,r=0,a=0,n=0){let s=new Ct(t,i);return s.position.set(r,a,n),s.castShadow=!0,s.receiveShadow=!0,e.add(s),s}function lt(e,t,i,r){return Ut(e,new Tt(...i),t,...r)}function Ui(e,t,i,r,a,n=20){return Ut(e,new mr(i,i,r,n),t,...a)}function Zi(e,t,i,r,a=.09){let n=new B().subVectors(r,i),s=n.length(),o=Ut(e,new mr(a,a,s,12),t);return o.position.copy(i).add(r).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new B(0,1,0),n.normalize()),o}function Jv(e,t,i,r=[Math.PI/2,0,0],a=.2){let n=new ht;n.position.set(...i),n.rotation.set(...r),e.add(n),Ui(n,t.darkSteel,a,.08,[0,0,0],16);for(let s=0;s<6;s++){let o=s/6*Math.PI*2;Ui(n,t.steel,.025,.11,[Math.cos(o)*a*.72,0,Math.sin(o)*a*.72],6)}return n}function qn(e,t,i,r,a){let n=new ht;n.position.set(i,r,a),e.add(n);let s=Ut(n,new si(.17,.035,8,20),t.steel);s.position.z=.015,Ut(n,new Lh(.15,24),t.white,0,0,0);for(let l=0;l<7;l++){let c=-.8+l*.27,h=lt(n,t.darkSteel,[.008,.038,.008],[Math.sin(c)*.115,Math.cos(c)*.115,.012]);h.rotation.z=-c}let o=lt(n,t.red,[.012,.115,.012],[.03,.035,.025]);return o.rotation.z=-.6,n}function Os(e,t,i,r,a,n=1){let s=new ht;s.position.set(i,r,a),s.scale.setScalar(n),e.add(s),Ui(s,t.darkSteel,.045,.35,[0,0,0]);let o=Ut(s,new si(.24,.035,8,20),t.red,0,.2,0);o.rotation.x=Math.PI/2;for(let l=0;l<4;l++){let c=lt(s,t.red,[.035,.035,.43],[0,.2,0]);c.rotation.y=l*Math.PI/4}return s}function Qv(e,t,i,r,a,n){let s=new ht;s.position.set(i,r,a),e.add(s);let o=Ui(s,t.teal,.42,1.25,[0,0,0]);o.rotation.z=Math.PI/2;for(let c=-4;c<=4;c++){let h=Ut(s,new si(.43,.025,5,18),t.darkSteel,c*.12,0,0);h.rotation.y=Math.PI/2}let l=Ui(s,t.steel,.1,.48,[.84,0,0]);return l.rotation.z=Math.PI/2,n.push(l),lt(s,t.darkSteel,[.75,.12,.65],[0,-.46,0]),lt(s,t.navy,[.35,.24,.35],[0,.42,0]),s}function Fs(e,t,i,r=!1){lt(e,t.white,[r?2.5:1.8,1.75,1.05],[0,1.15,0]),lt(e,t.darkSteel,[r?2.25:1.55,.85,.04],[0,1.35,.55]);let a=r?2:1;for(let n=0;n<a;n++){let s=r?n===0?-.58:.58:0,o=new ht;o.position.set(s,1.38,.61),e.add(o),Ut(o,new si(.39,.035,8,24),t.steel);for(let l=0;l<6;l++){let c=lt(o,t.darkSteel,[.1,.34,.035],[0,.17,0]);c.rotation.z=l*Math.PI/3,c.position.set(Math.sin(l*Math.PI/3)*.17,Math.cos(l*Math.PI/3)*.17,0)}Ut(o,new ii(.09,12,8),t.steel,0,0,.04),i.push(o)}for(let n=0;n<10;n++)lt(e,t.steel,[r?2.25:1.5,.025,.06],[0,.55+n*.065,.57]);for(let n of[-.65,.65])lt(e,t.darkSteel,[.12,.35,.7],[n,.2,0])}function Ao(e,t,i=3.1,r=.85){Ui(e,t.steel,r,i,[0,i/2+.35,0],28);let a=Ut(e,new ii(r,24,12,0,Math.PI*2,0,Math.PI/2),t.steel,0,i+.35,0);a.scale.y=.45;let n=Ut(e,new ii(r,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),t.steel,0,.35,0);n.scale.y=.45;for(let s of[.65,i*.55,i]){let o=Ut(e,new si(r+.025,.045,8,28),t.darkSteel,0,s,0);o.rotation.x=Math.PI/2}for(let s of[-.55,.55])lt(e,t.darkSteel,[.14,.45,.14],[s,.2,0]);Zi(e,t.copper,new B(r,1,0),new B(r+.65,1,0),.12),Jv(e,t,[r+.48,1,0],[0,0,Math.PI/2],.22),qn(e,t,0,i*.65,r+.02)}function Nc(e,t,i,r=!1){let a=r?3.3:2.6,n=Ui(e,r?t.navy:t.steel,r?.72:.62,a,[0,1.25,0],28);n.rotation.z=Math.PI/2;for(let l=-2;l<=2;l++){let c=Ut(e,new si((r?.72:.62)+.035,.055,8,24),t.darkSteel,l*a/5,1.25,0);c.rotation.y=Math.PI/2}let s=Ut(e,new Vo(r?.7:.6,.8,24),t.steel,a/2+.38,1.25,0);s.rotation.z=-Math.PI/2;let o=new ht;o.position.set(-a/2-.05,1.25,0),o.rotation.z=Math.PI/2,e.add(o);for(let l=0;l<10;l++){let c=lt(o,t.steel,[.07,.55,.16],[0,.28,0]);c.rotation.y=l*Math.PI/5,c.position.set(Math.cos(l*Math.PI/5)*.27,0,Math.sin(l*Math.PI/5)*.27)}i.push(o);for(let l of[-.8,.8])lt(e,t.darkSteel,[.3,.65,1.1],[l,.55,0]);lt(e,t.hazard,[a+.7,.15,1.55],[0,.17,0]),qn(e,t,.4,2.05,.45)}function e1(e,t,i,r){lt(e,i?t.yellow:t.red,[2.6,1.05,1.25],[0,.95,0]),lt(e,t.darkSteel,[2.85,.22,1.5],[0,.3,0]);for(let n=0;n<6;n++){let s=-1.05+n*.42;Ui(e,t.steel,.16,.45,[s,1.67,0],12),lt(e,t.darkSteel,[.3,.12,.65],[s,1.92,0]),Zi(e,t.copper,new B(s,1.7,-.25),new B(s,1.45,-.8),.055)}Zi(e,t.copper,new B(-1.2,1.45,-.8),new B(1.35,1.45,-.8),.11);let a=Ut(e,new si(.55,.13,10,24),t.darkSteel,1.5,.95,0);a.rotation.y=Math.PI/2,r.push(a);for(let n=0;n<4;n++)lt(e,t.steel,[.04,.8,.04],[-1.32,.95,-.4+n*.27]);qn(e,t,-.7,1.25,.65)}function Uc(e,t){let i=new ht;i.name=e.equipment;let r=[];if(lt(i,t.concrete,[4.2,.24,3.3],[0,.12,0]),lt(i,t.hazard,[4.25,.07,.18],[0,.26,1.56]),e.id===1||e.id===8)Qv(i,t,-.65,.92,0,r),Nc(i,t,r,e.id===8),i.children[i.children.length-1].position.x+=0;else if(e.id===2||e.id===4)Fs(i,t,r,e.id===4);else if(e.id===3)Fs(i,t,r,!0),Ao(i,t,1.8,.43);else if(e.id===5)Ao(i,t,3.4,.92),Ui(i,t.darkSteel,.22,2.3,[.45,4.35,0]),lt(i,t.navy,[1.2,.8,.65],[0,.7,.85]),Os(i,t,1.35,1.35,.25);else if(e.id===6||e.id===9)Nc(i,t,r,e.id===9);else if(e.id===7)Fs(i,t,r,!0),Zi(i,t.teal,new B(-1.4,.5,-.8),new B(-1.4,2.4,-.8),.14),Os(i,t,-1.4,2.6,-.8);else if(e.id===10||e.id===11)e1(i,t,e.id===11,r);else{lt(i,t.navy,[3.4,1.05,1.15],[0,.75,0]);let h=lt(i,t.darkSteel,[3.5,.16,1.35],[0,1.38,0]);h.rotation.x=-.16;for(let d of[-1.05,0,1.05]){let u=lt(i,t.screen,[.86,.56,.06],[d,1.78,-.25]);u.rotation.x=-.18}for(let d=0;d<9;d++)Ut(i,new ii(.035,8,6),d%3===0?t.red:t.lamp,-1.25+d*.31,1.5,.45)}[3,5,12].includes(e.id)||(qn(i,t,-1.35,1.15,1),Os(i,t,1.4,.8,.85,.8));let a=new ht;a.position.set(0,0,2),i.add(a),lt(a,t.darkSteel,[.15,1.05,.15],[0,.65,0]);let n=lt(a,t.navy,[.82,.62,.18],[0,1.2,0]);n.rotation.x=-.15;let s=t.screen.clone();s.emissive=new ke(e.color),s.emissiveIntensity=.7,lt(a,s,[.66,.39,.025],[0,1.22,.105]);let o=new Eh({color:e.color,transparent:!0,opacity:.55,depthWrite:!1}),l=Ut(i,new mp(2.15,2.23,48),o,0,.28,0);l.rotation.x=-Math.PI/2,l.castShadow=!1;let c=Zv(`${String(e.id).padStart(2,"0")}  ${e.equipment}`,e.title,e.color);return c.position.set(0,3.65,0),i.add(c),i.userData={missionId:e.id,rotors:r,ring:l,screenMaterial:s,label:c},i}function t1(e,t=1){let i=new ht;Ao(i,e,4.5,1.45),i.scale.setScalar(t);for(let r=0;r<11;r++)lt(i,e.darkSteel,[.55,.055,.07],[-1.52,.5+r*.4,0]);return Zi(i,e.darkSteel,new B(-1.52,.3,-.3),new B(-1.52,4.9,-.3),.035),Zi(i,e.darkSteel,new B(-1.52,.3,.3),new B(-1.52,4.9,.3),.035),i}function i1(e){let t=new ht;t.name=e.name;let i=new ot({color:e.skin,roughness:.72}),r=new ot({color:e.hair,roughness:.88}),a=new ot({color:e.id==="ibrahim"?"#263d52":"#184f63",roughness:.75}),n=new ot({color:e.id==="amjad"?"#e9a928":"#d7b638",roughness:.67}),s=new ot({color:"#15232c",roughness:.7,metalness:.12}),o=new ot({color:"#dce5e3",roughness:.65}),l=new Gh({color:"#9dd8df",transparent:!0,opacity:.45,roughness:.08,metalness:.15}),c=e.build==="rectangular"?.62:e.build==="muscular"?.53:.38,h=e.build==="muscular"?.39:c*.64,d=new ht;d.position.y=.86,t.add(d),st(new Tt(c*.86,.22,.29),a,d,[0,0,0]);let u=e.build==="rectangular"?new Tt(c,.69,.35):new fa(c*.48,.43,5,12),f=st(u,a,t,[0,1.22,0]);f.scale.z=.72;let v=st(new Tt(c*.91,.48,.035),n,t,[0,1.26,.22]);st(new Tt(c*.2,.48,.042),a,t,[0,1.26,.245]),st(new Tt(c*.82,.035,.045),o,t,[0,1.11,.25]),st(new Tt(.11,.15,.025),o,t,[c*.25,1.36,.255]),v.castShadow=!0;let _=[];for(let E of[-1,1]){let y=new ht;y.position.set(E*c*.25,.86,0),t.add(y),_.push(y),st(new fa(e.build==="muscular"?.12:.095,.5,4,8),a,y,[0,-.33,0]),st(new fa(.09,.38,4,8),s,y,[0,-.76,0]);let T=st(new Tt(.22,.15,.36),s,y,[0,-1.01,.07]);T.rotation.x=-.05,st(new Tt(.225,.035,.37),o,y,[0,-1.075,.07])}let m=[];for(let E of[-1,1]){let y=new ht;y.position.set(E*(h+.06),1.47,0),t.add(y),m.push(y),st(new ii(e.build==="muscular"?.17:.125,12,8),a,y,[0,0,0]),st(new fa(e.build==="muscular"?.115:.085,.35,4,8),a,y,[0,-.25,0]),st(new fa(.075,.29,4,8),i,y,[0,-.58,0]),st(new ii(.095,10,8),i,y,[0,-.81,0]),y.rotation.z=E*-.06}st(new mr(.105,.12,.16,12),i,t,[0,1.66,0]);let p=new ht;p.position.set(0,1.82,0),t.add(p),st(new ii(.22,20,16),i,p,[0,0,0]).scale.set(.86,1.08,.9),st(new ii(.035,8,6),i,p,[0,-.015,.205]);for(let E of[-1,1])st(new ii(.045,8,6),i,p,[E*.195,0,0]);for(let E of[-1,1]){let y=st(new ii(.018,8,6),s,p,[E*.075,.035,.193]);y.scale.y=.65}if(st(new ii(.225,18,10,0,Math.PI*2,0,Math.PI*.52),r,p,[0,.055,-.01]).scale.set(.9,1.05,.93),e.hairUp)for(let E=-2;E<=2;E++){let y=st(new Vo(.055,.18+Math.abs(E)*.015,7),r,p,[E*.065,.26,-.015]);y.rotation.z=-E*.09}else for(let E=-2;E<=2;E++){let y=st(new Tt(.075,.06,.07),r,p,[E*.065,.18-Math.abs(E)*.008,.13]);y.rotation.z=E*.08}if(e.glasses){for(let E of[-1,1]){let y=st(new si(.071,.009,6,18),s,p,[E*.079,.035,.213]);y.scale.y=.72;let T=st(new Lh(.063,18),l,p,[E*.079,.035,.211]);T.scale.y=.72}st(new Tt(.045,.012,.012),s,p,[0,.04,.215])}e.beard?(st(new ii(.207,16,10,0,Math.PI*2,Math.PI*.48,Math.PI*.48),r,p,[0,-.01,.008]).scale.set(.87,1.12,.93),st(new Tt(.13,.025,.025),r,p,[0,-.075,.203])):st(new Tt(.09,.014,.014),s,p,[0,-.09,.199]);let x=e.height/2.02;return t.scale.setScalar(x),t.userData={arms:m,legs:_,head:p,baseY:0,characterId:e.id},t}function r1(e,t,i=!1){let{arms:r,legs:a,head:n}=e.userData,s=i?Math.sin(t*8)*.52:Math.sin(t*1.7)*.025;r[0].rotation.x=s,r[1].rotation.x=-s,a[0].rotation.x=-s,a[1].rotation.x=s,n.rotation.y=Math.sin(t*.7)*.08}function n1(e){let t=Ro[e];if(!t)throw Error("Unknown robot type");let i=new ht;i.name=t.name;let r=new ot({color:13162204,metalness:.65,roughness:.3}),a=new ot({color:1321528,metalness:.5,roughness:.4}),n=new ot({color:t.color,metalness:.35,roughness:.3}),s=new ot({color:t.color,emissive:t.color,emissiveIntensity:1.4}),o=new ot({color:1056810,roughness:.85}),l=[],c=(f,v,_=0,m=0,p=0,x=i)=>{let E=new Ct(f,v);return E.position.set(_,m,p),E.castShadow=!0,E.receiveShadow=!0,x.add(E),E},h=(f,v,_,m,p,x,E,y)=>c(new Tt(f,v,_),m,p,x,E,y),d=(f,v,_,m,p)=>c(new ii(f,24,16),v,_,m,p),u=(f,v,_,m,p,x)=>c(new mr(f,f,v,20),_,m,p,x);if(e==="reflex"){d(.65,r,0,.78,0);let f=c(new si(.66,.065,10,40),n,0,.78,0);f.rotation.x=Math.PI/2,d(.27,a,0,.87,.57),d(.16,s,0,.88,.78),u(.045,.27,a,0,1.51,0),d(.085,s,0,1.69,0),l.push({mesh:f,type:"roll"})}else if(e==="model"){h(1.3,.45,1.15,a,0,.43,0);for(let _ of[-.66,.66]){let m=h(.24,.45,1.5,o,_,.3,0);for(let p of[-.48,0,.48]){let x=u(.22,.26,r,_,.32,p);x.rotation.z=Math.PI/2,l.push({mesh:x,type:"wheel"})}}h(.85,.66,.75,n,0,.96,0),h(.68,.6,.34,a,0,1.08,-.55);for(let _=0;_<3;_++)h(.5,.06,.04,s,0,.95+_*.13,-.74);let f=new ht;i.add(f),f.position.y=1.6,h(.95,.42,.6,r,0,0,0,f),h(.72,.16,.04,a,0,.02,.32,f);for(let _ of[-.22,.22])h(.15,.08,.05,s,_,.02,.35,f);let v=u(.035,.44,a,.4,1.98,-.2);d(.07,s,.4,2.23,-.2),l.push({mesh:f,type:"scan"})}else{let f=e==="utility",v=new ht;i.add(v),v.position.y=1.55,h(f?1.12:.92,.85,.62,f?r:n,0,0,0,v),h(.64,.4,.08,a,0,.04,.36,v);for(let _=0;_<(f?3:1);_++)h(.42-_*.08,.055,.025,s,0,-.08+_*.12,.415,v);for(let _ of[-1,1]){let m=new ht;m.position.set(_*.32,.91,0),i.add(m),h(.32,.63,.38,a,0,-.28,0,m),h(.36,.25,.44,n,0,-.62,.02,m),h(.42,.2,.7,o,0,-.84,.13,m),l.push({mesh:m,type:"leg",phase:_});let p=new ht;p.position.set(_*(f?.78:.65),1.83,0),i.add(p),d(.22,n,_*(f?.78:.65),1.83,0),h(.27,.63,.3,r,0,-.4,0,p),h(.32,.23,.38,a,0,-.81,.04,p),l.push({mesh:p,type:"arm",phase:_})}h(.72,.47,.6,r,0,2.27,0),h(.6,.18,.06,a,0,2.3,.33);for(let _ of[-.16,.16])h(.13,.08,.035,s,_,2.3,.375);if(h(.44,.09,.04,n,0,2.08,.33),f){for(let p of[-.45,.45])u(.19,.8,a,p,1.55,-.5),u(.14,.57,s,p,1.55,-.51),h(.51,.24,.72,n,p*1.7,1.98,0);let _=c(new si(.36,.035,8,28),s,0,2.82,-.15);_.rotation.x=-.5,l.push({mesh:_,type:"radar"}),u(.035,.4,r,0,2.6,-.15);let m=c(new si(.95,.018,6,48),s,0,.04,0);m.rotation.x=Math.PI/2,i.userData.utilityHalo=m}else{let _=c(new Vo(.16,.5,16),s,.67,1.05,.14);_.rotation.x=-Math.PI/2}}return i.userData={...i.userData,kind:e,tier:t.tier,anim:l},i}function s1(e,t,i=!0){for(let r of e.userData.anim)r.type==="roll"&&(r.mesh.rotation.z=t*2),r.type==="wheel"&&(r.mesh.rotation.x=t*3),r.type==="scan"&&(r.mesh.rotation.y=Math.sin(t*1.2)*.5),r.type==="radar"&&(r.mesh.rotation.y=t),(r.type==="leg"||r.type==="arm")&&(r.mesh.rotation.x=i?Math.sin(t*5)*.28*r.phase*(r.type==="arm"?-1:1):0)}function o1(e,t,i=2){let r=new Xv({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"});r.setPixelRatio(Math.min(window.devicePixelRatio||1,1)),r.shadowMap.enabled=!1,r.shadowMap.type=Oc,r.outputColorSpace=Ht,r.toneMapping=Co,r.toneMappingExposure=1.25;let a=new Qd;a.background=new ke("#a5c5d2"),a.fog=new Jd("#a5c5d2",65,135);let n=new di(70,1,.08,180);a.add(new Op(14284031,6781809,2.2));let s=new Bp(16773325,3.1);s.position.set(18,45,30),s.castShadow=!1,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:1,far:120}),s.shadow.camera.updateProjectionMatrix(),s.shadow.bias=-4e-4,a.add(s),a.add(s.target),s.target.position.set(30,0,30);let o=Kv();o.steel.color.set("#9aadb5"),o.darkSteel.color.set("#344b59"),o.teal.color.set("#218b9f");let l=(G,C=.15)=>new ot({color:G,roughness:.65,metalness:C}),c=l("#1c3546",.65),h=l("#f7c83d"),d=l("#597d8c"),u=l("#d8e8e9"),f=new ht;a.add(f);let v=(G,C,z,te,xe,Me,ue,Ae=f)=>{let He=new Ct(new Tt(G,C,z),ue);return He.position.set(te,xe,Me),He.castShadow=!0,He.receiveShadow=!0,Ae.add(He),He},_=new Ct(new Go(82,82),o.concrete);_.rotation.x=-Math.PI/2,_.position.set(31,-.02,31),_.receiveShadow=!0,a.add(_);let m=new Zp(70,20,6782080,7703692);m.position.set(31,.007,31),a.add(m);for(let G of t.walls){let C=(G%18+.5)*qt,z=(Math.floor(G/18)+.5)*qt;if(G%18===0||G%18===17||Math.floor(G/18)===0||Math.floor(G/18)===17)v(qt,.5,qt,C,.25,z,c),G%2===0&&(v(.1,2.2,.1,C,1.4,z,c),v(qt,.07,.07,C,2.3,z,c));else{v(3.35,2.7,3.35,C,1.35,z,d),v(3.5,.16,3.5,C,2.78,z,c);for(let te=-2;te<=2;te++)v(.08,2.4,.08,C+te*.52,1.35,z+1.69,o.steel)}}for(let G of[7.4,28,50]){v(56,.065,.1,31,.025,G,h);for(let C=5;C<59;C+=3)v(.75,.04,.12,C,.03,G+1,h)}for(let G of[18.8,43.5])for(let C of[9,23,37,51])if(v(.22,6.8,.22,G,3.4,C,c),v(6.8,.2,.22,G+3.2,6.7,C,c),C===9)for(let z=0;z<3;z++)Zi(f,z===1?o.copper:o.darkSteel,new B(G+.8+z*.7,6.25,7),new B(G+.8+z*.7,6.25,55),.13);for(let G of[8,55])for(let C of[9,24,40,55]){v(.13,5.8,.13,G,2.9,C,c),v(1.25,.12,.38,G+.5,5.75,C,u);let z=new Ct(new Tt(1,.05,.25),o.lamp);z.position.set(G+.5,5.68,C),f.add(z)}for(let G=0;G<5;G++){let C=t1(o,1.4);C.position.set(-6,0,5+G*12),a.add(C)}let p=new Ct(new mr(2.2,3.4,10,32,1,!0),l("#afb5ac"));p.position.set(67,5,18),a.add(p);let x=new Ct(new si(2.3,.16,8,32),c);x.rotation.x=Math.PI/2,x.position.set(67,10,18),a.add(x);let E=["#2ecfdd","#ffac4e","#a89bff","#f5cf42"],y=[1,3,5,8],T=["Compressor C-101","Heat pump HP-201","Boiler B-301","Gas turbine GT-401"],A=[],g=[];t.stations.forEach((G,C)=>{let z=new ht,te=Uc({id:y[C],equipment:T[C],title:["Cooling station","Heating station","Steam power station","Gas turbine station"][C],color:E[C]},o);te.rotation.y=-.35,z.add(te),z.position.set((G%18+.5)*qt,0,(Math.floor(G/18)+.5)*qt),a.add(z),A.push(te);let xe=new Ct(new fp(.25),new ot({color:E[C],emissive:E[C],emissiveIntensity:1.5}));xe.position.set(z.position.x,4.8,z.position.z),a.add(xe),g.push(xe);let Me=Uc({id:C===0?2:C===1?4:C===2?6:9,equipment:C===0?"Condenser E-102":C===1?"Water heater WH-202":C===2?"Steam turbine T-302":"Generator G-402",title:"Supporting equipment",color:E[C]},o);Me.scale.setScalar(.85),Me.position.set(z.position.x+5.3,0,z.position.z-1.5),a.add(Me),Zi(f,o.teal,new B(z.position.x+1,1,z.position.z-.6),new B(z.position.x+4.2,1,z.position.z-.6),.12)});let b=t.crushers.map(G=>{let C=new ht;C.position.set((G%18+.5)*qt,0,(Math.floor(G/18)+.5)*qt),a.add(C);for(let z of[-1.65,1.65])v(.3,5,.3,z,2.5,0,c,C);return v(3.7,.35,.6,0,5,0,c,C),v(3.1,2.7,.7,0,1.6,0,o.hazard,C)}),R=new ht;R.position.set((t.charger%18+.5)*qt,0,(Math.floor(t.charger/18)+.5)*qt),a.add(R);let k=new Ct(new mr(1.4,1.5,.13,32),l("#39c894"));k.position.y=.07,R.add(k);let P=new Ct(new Tt(.9,.025,.22),u);P.position.y=.15,R.add(P);let F=P.clone();F.rotation.y=Math.PI/2,R.add(F);let Y=v(.25,1.5,.3,1.1,.75,-.8,c,R);v(.8,.55,.25,1.1,1.7,-.8,o.screen,R);let I=i1(a1[[1,2,0,3][i]||0]);a.add(I);let q=!1;I.visible=!1;let ee=["reflex","model","goal","utility"].map(G=>{let C=n1(G);a.add(C);let z=l1(Ro[G].name,"#"+Ro[G].color.toString(16).padStart(6,"0"));return z.position.set(0,G==="reflex"?2.2:3.3,0),C.add(z),C}),O=()=>{let G=Math.max(1,e.clientWidth),C=Math.max(1,e.clientHeight);r.setSize(G,C,!1),n.aspect=G/C,n.updateProjectionMatrix()},oe=new ResizeObserver(O);oe.observe(e),O();let D=$v(a,[I,...ee,...g,...b,...A.flatMap(G=>G.userData.rotors)]),V="smooth",J=G=>{V=G;let C=G==="balanced";r.setPixelRatio(Math.min(window.devicePixelRatio||1,C?1.25:1)),r.shadowMap.enabled=C,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=C,s.castShadow=C,ee.forEach(z=>z.traverse(te=>{te.isMesh&&(te.castShadow=!1)})),O()};return J("smooth"),{setQuality:J,setView(G){q=G},render(G){let{dt:C=1/60,px:z,py:te,angle:xe,pitch:Me=0,jump:ue=0,time:Ae,bots:He,solved:Re,disrupted:et,paused:At,victory:St}=G,rt=z*qt,dt=te*qt,vt=1.75+ue;if(I.position.set(rt,ue,dt),I.rotation.y=Math.PI/2-xe,I.visible=q,r1(I,Ae,G.moving),q){let We=new B(rt-Math.cos(xe)*5,vt+2,dt-Math.sin(xe)*5);n.position.copy(We),n.lookAt(rt+Math.cos(xe)*2,vt+.1+Me*3,dt+Math.sin(xe)*2)}else n.position.set(rt,vt,dt),n.lookAt(rt+Math.cos(xe)*8,vt+Math.tan(Me)*8,dt+Math.sin(xe)*8);He.forEach((We,Ye)=>{let nt=ee[Ye];nt.position.set(We.x*qt,0,We.y*qt),We.heading!=null&&(nt.rotation.y=Yv(nt.rotation.y,We.heading,C)),s1(nt,Ae,We.moving&&!At&&!St),nt.userData.utilityHalo&&(nt.userData.utilityHalo.material.opacity=.45+We.energy*.5)}),A.forEach((We,Ye)=>{let nt=Re.has(Ye)&&!et.has(Ye);We.userData.screenMaterial.emissive.set(et.has(Ye)?"#ff504c":nt?"#44e2a3":E[Ye]),We.userData.ring.material.color.set(et.has(Ye)?"#ff504c":nt?"#44e2a3":E[Ye]),We.userData.ring.material.opacity=.4+Math.sin(Ae*2)*.12;for(let Rt of We.userData.rotors)Rt.rotation.x=Ae*(nt?3:.45);g[Ye].position.y=4.8+Math.sin(Ae*2+Ye)*.15,g[Ye].rotation.y=Ae,g[Ye].visible=!nt}),b.forEach(We=>{let Ye=Math.floor(Ae/4)%2===0;We.position.y=kd.lerp(We.position.y,Ye?1.6:4.4,1-Math.exp(-5*C))}),r.render(a,n)},dispose(){oe.disconnect(),r.dispose();let G=new Set,C=new Set,z=new Set;a.traverse(te=>{if(te.geometry&&G.add(te.geometry),te.material)for(let xe of Array.isArray(te.material)?te.material:[te.material]){C.add(xe);for(let Me of["map","normalMap","roughnessMap"])xe[Me]&&z.add(xe[Me])}}),D.retired.forEach(te=>G.add(te)),G.forEach(te=>te.dispose()),C.forEach(te=>te.dispose()),z.forEach(te=>te.dispose())}}}function l1(e,t){let i=document.createElement("canvas");i.width=512,i.height=90;let r=i.getContext("2d");r.fillStyle="#0e2334e8",r.fillRect(3,3,506,84),r.strokeStyle=t,r.lineWidth=4,r.strokeRect(3,3,506,84),r.fillStyle="white",r.font="bold 23px Arial",r.textAlign="center",r.fillText(e,256,54);let a=new zo(i);a.colorSpace=Ht;let n=new Mh(new Ho({map:a,transparent:!0,depthWrite:!1}));return n.scale.set(3.7,.65,1),n}var zu,bl,Vu,Tn,Oc,va,pr,Qt,Pi,Wr,xa,El,Tl,wl,Gu,Hr,Wu,ju,Xu,qu,$u,Yu,Ku,Zu,Fc,kc,Ju,Qu,ed,td,id,rd,ad,nd,sd,ks,Bs,Hs,Ma,zs,Vs,Gs,Ws,Bc,od,ld,Li,Hc,zc,Vc,Co,Gc,Wc,jc,Xc,qr,ba,ss,os,Dn,Ii,js,Nt,cd,Ya,Jt,ls,$i,ri,qc,$c,Ea,Po,Si,vi,yi,Io,Lo,$r,Yc,Kc,Zc,Jc,_i,Ki,Yi,Qc,Do,fr,No,Uo,wn,An,Rn,Cn,Xs,qs,$s,Ys,Ks,Zs,Js,Qs,eo,Nn,to,io,ro,ao,no,so,oo,lo,co,ho,uo,po,fo,mo,go,vo,_o,xo,So,yo,Un,Mo,On,bo,cs,Al,Rl,Cl,Pl,hd,Eo,ud,qi,Ht,Fn,kn,at,hs,dd,pd,fd,md,eh,gd,vd,th,ih,rh,Il,pi,Ta,Ll,Yr,Md,vr,kt,Dl,Sa,wa,kd,sh,Oe,_r,oh,B,us,Nl,lh,ze,ds,Ul,Ol,$e,br,Hd,zd,Bo,Vd,fs,oi,ch,yt,Gd,xi,hh,Wd,uh,gt,Er,ci,jd,Xd,zi,Ka,ei,Fl,kl,Kr,fh,qd,Bl,Tr,Ti,Za,sa,$d,Yd,Hl,zl,Vl,Gl,Kd,wr,ms,Yt,ht,Zd,gs,mh,Vi,Ja,ke,Bt,Jd,Qd,hi,wi,_s,Ai,Ar,Rr,Wl,xs,Ss,ys,Ms,bs,Es,zr,Ra,Ri,ui,Qa,Cr,Pr,Ir,Gi,Wi,cr,oa,en,tn,hr,Et,rn,ep,Ni,vh,_h,Ke,tp,la,ws,Wn,ip,ni,As,Lr,ti,ca,Lt,zt,rp,Xt,Xl,Rs,ap,np,Xi,sp,xr,Ho,Dr,ha,Nr,Ur,Or,ua,yh,an,da,nn,ql,Cs,$l,Mh,Ci,Ps,on,ln,bh,Eh,Yl,ur,cn,Kl,hn,un,dn,Is,pn,Zl,fn,Ct,lp,dr,cp,gn,Aa,Jl,hp,wh,zn,Vn,Ql,pa,vn,Ls,ec,up,tc,ic,dp,Ah,zo,Zr,Rh,Ch,Tt,fa,Lh,mr,Vo,pp,fp,Go,mp,ii,si,vp,_p,xp,gr,Sp,ot,Gh,yp,Mp,Ca,bp,Ep,Tp,wp,Mi,Pa,Cp,Pp,Ip,jh,Ia,Lp,Dp,Np,Up,Xh,Op,Ds,sc,oc,Fp,Sn,yn,fi,qh,ji,lc,cc,di,$h,kp,Bp,kr,Br,To,Hp,Wo,zp,jo,Vp,Gp,Wp,jp,Xp,qp,$p,Yp,xt,q1,Kp,Zp,ef,tf,rf,af,nf,sf,of,lf,cf,hf,uf,df,pf,ff,mf,gf,vf,_f,xf,Sf,yf,Mf,bf,Ef,Tf,wf,Af,Rf,Cf,Pf,If,Lf,Df,Nf,Uf,Of,Ff,kf,Bf,Hf,zf,Vf,Gf,Wf,jf,Xf,qf,$f,Yf,Kf,Zf,Jf,Qf,em,tm,im,rm,am,nm,sm,om,lm,cm,hm,um,dm,pm,fm,mm,gm,vm,_m,xm,Sm,ym,Mm,bm,Em,Tm,wm,Am,Rm,Cm,Pm,Im,Lm,Dm,Nm,Um,Om,Fm,km,Bm,Hm,zm,Vm,Gm,Wm,jm,Xm,qm,$m,Ym,Km,Zm,Jm,Qm,e0,t0,i0,r0,a0,n0,s0,o0,l0,c0,h0,u0,d0,p0,f0,m0,g0,v0,_0,x0,S0,y0,M0,b0,E0,T0,w0,A0,R0,C0,P0,I0,L0,D0,Ge,ye,gi,Mn,N0,Kh,Xo,uc,H0,z0,Zh,Jh,V0,G0,W0,dc,tg,eu,tu,iu,ru,au,nu,gc,vc,_c,xc,Sc,Gg,Wg,jg,Ns,Ln,qg,$g,bc,Jg,bn,av,sv,lv,hv,dv,mv,gv,vv,Tv,Cv,Pv,Iv,Lv,Lc,ma,Us,Fv,kv,Bv,Hv,zv,su,Wv,mi,Xv,st,a1,Ro,qt,lu=Nu(()=>{zu=0,bl=1,Vu=2,Tn=1,Oc=2,va=3,pr=0,Qt=1,Pi=2,Wr=0,xa=1,El=2,Tl=3,wl=4,Gu=5,Hr=100,Wu=101,ju=102,Xu=103,qu=104,$u=200,Yu=201,Ku=202,Zu=203,Fc=204,kc=205,Ju=206,Qu=207,ed=208,td=209,id=210,rd=211,ad=212,nd=213,sd=214,ks=0,Bs=1,Hs=2,Ma=3,zs=4,Vs=5,Gs=6,Ws=7,Bc=0,od=1,ld=2,Li=0,Hc=1,zc=2,Vc=3,Co=4,Gc=5,Wc=6,jc=7,Xc=300,qr=301,ba=302,ss=303,os=304,Dn=1e3,Ii=1001,js=1002,Nt=1003,cd=1004,Ya=1005,Jt=1006,ls=1007,$i=1008,ri=1009,qc=1010,$c=1011,Ea=1012,Po=1013,Si=1014,vi=1015,yi=1016,Io=1017,Lo=1018,$r=1020,Yc=35902,Kc=35899,Zc=1021,Jc=1022,_i=1023,Ki=1026,Yi=1027,Qc=1028,Do=1029,fr=1030,No=1031,Uo=1033,wn=33776,An=33777,Rn=33778,Cn=33779,Xs=35840,qs=35841,$s=35842,Ys=35843,Ks=36196,Zs=37492,Js=37496,Qs=37488,eo=37489,Nn=37490,to=37491,io=37808,ro=37809,ao=37810,no=37811,so=37812,oo=37813,lo=37814,co=37815,ho=37816,uo=37817,po=37818,fo=37819,mo=37820,go=37821,vo=36492,_o=36494,xo=36495,So=36283,yo=36284,Un=36285,Mo=36286,On=2300,bo=2301,cs=2302,Al=2303,Rl=2400,Cl=2401,Pl=2402,hd=3200,Eo=0,ud=1,qi="",Ht="srgb",Fn="srgb-linear",kn="linear",at="srgb",hs=7680,dd=519,pd=512,fd=513,md=514,eh=515,gd=516,vd=517,th=518,ih=519,rh=35044,Il="300 es",pi=2e3,Ta=2001;Ll={},Yr=null;Md={[ks]:ks,[Hs]:Gs,[zs]:zs,[Ma]:Vs,[Bs]:Bs,[Gs]:Hs,[Ws]:Ws,[Vs]:Ma},vr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dl=1234567,Sa=Math.PI/180,wa=180/Math.PI;kd={DEG2RAD:Sa,RAD2DEG:wa,generateUUID:Ji,clamp:Xe,euclideanModulo:Oo,mapLinear:bd,inverseLerp:Ed,lerp:ya,damp:Td,pingpong:wd,smoothstep:Ad,smootherstep:Rd,randInt:Cd,randFloat:Pd,randFloatSpread:Id,seededRandom:Ld,degToRad:Dd,radToDeg:Nd,isPowerOfTwo:Ud,ceilPowerOfTwo:Od,floorPowerOfTwo:nh,setQuaternionFromProperEuler:Fd,normalize:ko,denormalize:Fo},sh=class{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Xe(this.x,t.x,i.x),this.y=Xe(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Xe(this.x,t,i),this.y=Xe(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Xe(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Xe(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sh.prototype.isVector2=!0;Oe=sh,_r=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3],d=a[n+0],u=a[n+1],f=a[n+2],v=a[n+3];if(h!==v||o!==d||l!==u||c!==f){let _=o*d+l*u+c*f+h*v;_<0&&(d=-d,u=-u,f=-f,v=-v,_=-_);let m=1-s;if(_<.9995){let p=Math.acos(_),x=Math.sin(p);m=Math.sin(m*p)/x,s=Math.sin(s*p)/x,o=o*m+d*s,l=l*m+u*s,c=c*m+f*s,h=h*m+v*s}else{o=o*m+d*s,l=l*m+u*s,c=c*m+f*s,h=h*m+v*s;let p=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=p,l*=p,c*=p,h*=p}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],c=i[r+3],h=a[n],d=a[n+1],u=a[n+2],f=a[n+3];return e[t]=s*f+c*h+o*u-l*d,e[t+1]=o*f+c*d+l*h-s*u,e[t+2]=l*f+c*u+s*d-o*h,e[t+3]=c*f-s*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),c=s(r/2),h=s(a/2),d=o(i/2),u=o(r/2),f=o(a/2);switch(n){case"XYZ":this._x=d*c*h+l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h-d*u*f;break;case"YXZ":this._x=d*c*h+l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h+d*u*f;break;case"ZXY":this._x=d*c*h-l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h-d*u*f;break;case"ZYX":this._x=d*c*h-l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h+d*u*f;break;case"YZX":this._x=d*c*h+l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h-d*u*f;break;case"XZY":this._x=d*c*h-l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h+d*u*f;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=i+s+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-o)*u,this._y=(a-l)*u,this._z=(n-r)*u}else if(i>s&&i>h){let u=2*Math.sqrt(1+i-s-h);this._w=(c-o)/u,this._x=.25*u,this._y=(r+n)/u,this._z=(a+l)/u}else if(s>h){let u=2*Math.sqrt(1+s-i-h);this._w=(a-l)/u,this._x=(r+n)/u,this._y=.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-i-s);this._w=(n-r)/u,this._x=(a+l)/u,this._y=(o+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=i*c+n*s+r*l-a*o,this._y=r*c+n*o+a*s-i*l,this._z=a*c+n*l+i*o-r*s,this._w=n*c-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oh=class{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Nl.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Nl.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*a-o*r),h=2*(o*i-n*a),d=2*(n*r-s*i);return this.x=i+l*c+s*d-o*h,this.y=r+l*h+o*c-n*d,this.z=a+l*d+n*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Xe(this.x,t.x,i.x),this.y=Xe(this.y,t.y,i.y),this.z=Xe(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Xe(this.x,t,i),this.y=Xe(this.y,t,i),this.z=Xe(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Xe(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return us.copy(this).projectOnVector(t),this.sub(us)}reflect(t){return this.sub(us.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Xe(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};oh.prototype.isVector3=!0;B=oh,us=new B,Nl=new _r,lh=class{constructor(t,i,r,a,n,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,c)}set(t,i,r,a,n,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=a,h[2]=o,h[3]=i,h[4]=n,h[5]=l,h[6]=r,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],c=r[1],h=r[4],d=r[7],u=r[2],f=r[5],v=r[8],_=a[0],m=a[3],p=a[6],x=a[1],E=a[4],y=a[7],T=a[2],A=a[5],g=a[8];return n[0]=s*_+o*x+l*T,n[3]=s*m+o*E+l*A,n[6]=s*p+o*y+l*g,n[1]=c*_+h*x+d*T,n[4]=c*m+h*E+d*A,n[7]=c*p+h*y+d*g,n[2]=u*_+f*x+v*T,n[5]=u*m+f*E+v*A,n[8]=u*p+f*y+v*g,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return i*s*h-i*o*c-r*n*h+r*o*l+a*n*c-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*s-o*c,u=o*l-h*n,f=c*n-s*l,v=i*d+r*u+a*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return t[0]=d*_,t[1]=(a*c-h*r)*_,t[2]=(o*r-a*s)*_,t[3]=u*_,t[4]=(h*i-a*l)*_,t[5]=(a*n-o*i)*_,t[6]=f*_,t[7]=(r*l-c*i)*_,t[8]=(s*i-r*n)*_,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),c=Math.sin(n);return this.set(r*l,r*c,-r*(l*s+c*o)+s+t,-a*c,a*l,-a*(-c*s+l*o)+o+i,0,0,1),this}scale(t,i){return jr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ds.makeScale(t,i)),this}rotate(t){return jr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ds.makeRotation(-t)),this}translate(t,i){return jr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ds.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};lh.prototype.isMatrix3=!0;ze=lh,ds=new ze,Ul=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ol=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$e=Bd();Hd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{br===void 0&&(br=Bn("canvas")),br.width=e.width,br.height=e.height;let r=br.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Di(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Di(t[i]/255)*255):t[i]=Di(t[i]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zd=0,Bo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(ps(r[n].image)):a.push(ps(r[n]))}else a=ps(r);i.url=a}return t||(e.images[this.uuid]=i),i}};Vd=0,fs=new B,oi=class Pn extends vr{constructor(t=Pn.DEFAULT_IMAGE,i=Pn.DEFAULT_MAPPING,r=Ii,a=Ii,n=Jt,s=$i,o=_i,l=ri,c=Pn.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Ji(),this.name="",this.source=new Bo(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fs).x}get height(){return this.source.getSize(fs).y}get depth(){return this.source.getSize(fs).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Ie(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){Ie(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dn:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case js:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dn:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case js:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=Xc;oi.DEFAULT_ANISOTROPY=1;ch=class{constructor(t=0,i=0,r=0,a=1){this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],c=s[8],h=s[1],d=s[5],u=s[9],f=s[2],v=s[6],_=s[10];if(Math.abs(l-h)<.01&&Math.abs(c-f)<.01&&Math.abs(u-v)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+f)<.1&&Math.abs(u+v)<.1&&Math.abs(o+d+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let p=(o+1)/2,x=(d+1)/2,E=(_+1)/2,y=(l+h)/4,T=(c+f)/4,A=(u+v)/4;return p>x&&p>E?p<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(p),a=y/r,n=T/r):x>E?x<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(x),r=y/a,n=A/a):E<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(E),r=T/n,a=A/n),this.set(r,a,n,i),this}let m=Math.sqrt((v-u)*(v-u)+(c-f)*(c-f)+(h-l)*(h-l));return Math.abs(m)<.001&&(m=1),this.x=(v-u)/m,this.y=(c-f)/m,this.z=(h-l)/m,this.w=Math.acos((o+d+_-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Xe(this.x,t.x,i.x),this.y=Xe(this.y,t.y,i.y),this.z=Xe(this.z,t.z,i.z),this.w=Xe(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Xe(this.x,t,i),this.y=Xe(this.y,t,i),this.z=Xe(this.z,t,i),this.w=Xe(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Xe(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ch.prototype.isVector4=!0;yt=ch,Gd=class extends vr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new oi({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Bo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends Gd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},hh=class extends oi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Wd=class extends oi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},uh=class dh{constructor(t,i,r,a,n,s,o,l,c,h,d,u,f,v,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,c,h,d,u,f,v,_,m)}set(t,i,r,a,n,s,o,l,c,h,d,u,f,v,_,m){let p=this.elements;return p[0]=t,p[4]=i,p[8]=r,p[12]=a,p[1]=n,p[5]=s,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=v,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dh().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/Er.setFromMatrixColumn(t,0).length(),n=1/Er.setFromMatrixColumn(t,1).length(),s=1/Er.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),c=Math.sin(a),h=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let u=s*h,f=s*d,v=o*h,_=o*d;i[0]=l*h,i[4]=-l*d,i[8]=c,i[1]=f+v*c,i[5]=u-_*c,i[9]=-o*l,i[2]=_-u*c,i[6]=v+f*c,i[10]=s*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,v=c*h,_=c*d;i[0]=u+_*o,i[4]=v*o-f,i[8]=s*c,i[1]=s*d,i[5]=s*h,i[9]=-o,i[2]=f*o-v,i[6]=_+u*o,i[10]=s*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,v=c*h,_=c*d;i[0]=u-_*o,i[4]=-s*d,i[8]=v+f*o,i[1]=f+v*o,i[5]=s*h,i[9]=_-u*o,i[2]=-s*c,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let u=s*h,f=s*d,v=o*h,_=o*d;i[0]=l*h,i[4]=v*c-f,i[8]=u*c+_,i[1]=l*d,i[5]=_*c+u,i[9]=f*c-v,i[2]=-c,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let u=s*l,f=s*c,v=o*l,_=o*c;i[0]=l*h,i[4]=_-u*d,i[8]=v*d+f,i[1]=d,i[5]=s*h,i[9]=-o*h,i[2]=-c*h,i[6]=f*d+v,i[10]=u-_*d}else if(t.order==="XZY"){let u=s*l,f=s*c,v=o*l,_=o*c;i[0]=l*h,i[4]=-d,i[8]=c*h,i[1]=u*d+_,i[5]=s*h,i[9]=f*d-v,i[2]=v*d-f,i[6]=o*h,i[10]=_*d+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jd,t,Xd)}lookAt(t,i,r){let a=this.elements;return ei.subVectors(t,i),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),zi.crossVectors(r,ei),zi.lengthSq()===0&&(Math.abs(r.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),zi.crossVectors(r,ei)),zi.normalize(),Ka.crossVectors(ei,zi),a[0]=zi.x,a[4]=Ka.x,a[8]=ei.x,a[1]=zi.y,a[5]=Ka.y,a[9]=ei.y,a[2]=zi.z,a[6]=Ka.z,a[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],h=r[1],d=r[5],u=r[9],f=r[13],v=r[2],_=r[6],m=r[10],p=r[14],x=r[3],E=r[7],y=r[11],T=r[15],A=a[0],g=a[4],b=a[8],R=a[12],k=a[1],P=a[5],F=a[9],Y=a[13],I=a[2],q=a[6],ee=a[10],O=a[14],oe=a[3],D=a[7],V=a[11],J=a[15];return n[0]=s*A+o*k+l*I+c*oe,n[4]=s*g+o*P+l*q+c*D,n[8]=s*b+o*F+l*ee+c*V,n[12]=s*R+o*Y+l*O+c*J,n[1]=h*A+d*k+u*I+f*oe,n[5]=h*g+d*P+u*q+f*D,n[9]=h*b+d*F+u*ee+f*V,n[13]=h*R+d*Y+u*O+f*J,n[2]=v*A+_*k+m*I+p*oe,n[6]=v*g+_*P+m*q+p*D,n[10]=v*b+_*F+m*ee+p*V,n[14]=v*R+_*Y+m*O+p*J,n[3]=x*A+E*k+y*I+T*oe,n[7]=x*g+E*P+y*q+T*D,n[11]=x*b+E*F+y*ee+T*V,n[15]=x*R+E*Y+y*O+T*J,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],v=t[3],_=t[7],m=t[11],p=t[15],x=l*f-c*u,E=o*f-c*d,y=o*u-l*d,T=s*f-c*h,A=s*u-l*h,g=s*d-o*h;return i*(_*x-m*E+p*y)-r*(v*x-m*T+p*A)+a*(v*E-_*T+p*g)-n*(v*y-_*A+m*g)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return i*(s*h-o*c)-r*(n*h-o*l)+a*(n*c-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],v=t[12],_=t[13],m=t[14],p=t[15],x=i*o-r*s,E=i*l-a*s,y=i*c-n*s,T=r*l-a*o,A=r*c-n*o,g=a*c-n*l,b=h*_-d*v,R=h*m-u*v,k=h*p-f*v,P=d*m-u*_,F=d*p-f*_,Y=u*p-f*m,I=x*Y-E*F+y*P+T*k-A*R+g*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/I;return t[0]=(o*Y-l*F+c*P)*q,t[1]=(a*F-r*Y-n*P)*q,t[2]=(_*g-m*A+p*T)*q,t[3]=(u*A-d*g-f*T)*q,t[4]=(l*k-s*Y-c*R)*q,t[5]=(i*Y-a*k+n*R)*q,t[6]=(m*y-v*g-p*E)*q,t[7]=(h*g-u*y+f*E)*q,t[8]=(s*F-o*k+c*b)*q,t[9]=(r*k-i*F-n*b)*q,t[10]=(v*A-_*y+p*x)*q,t[11]=(d*y-h*A-f*x)*q,t[12]=(o*R-s*P-l*b)*q,t[13]=(i*P-r*R+a*b)*q,t[14]=(_*E-v*T-m*x)*q,t[15]=(h*T-d*E+u*x)*q,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,c=n*s,h=n*o;return this.set(c*s+r,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+r,h*l-a*s,0,c*l-a*o,h*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,c=n+n,h=s+s,d=o+o,u=n*c,f=n*h,v=n*d,_=s*h,m=s*d,p=o*d,x=l*c,E=l*h,y=l*d,T=r.x,A=r.y,g=r.z;return a[0]=(1-(_+p))*T,a[1]=(f+y)*T,a[2]=(v-E)*T,a[3]=0,a[4]=(f-y)*A,a[5]=(1-(u+p))*A,a[6]=(m+x)*A,a[7]=0,a[8]=(v+E)*g,a[9]=(m-x)*g,a[10]=(1-(u+_))*g,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=Er.set(a[0],a[1],a[2]).length(),o=Er.set(a[4],a[5],a[6]).length(),l=Er.set(a[8],a[9],a[10]).length();n<0&&(s=-s),ci.copy(this);let c=1/s,h=1/o,d=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,i.setFromRotationMatrix(ci),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=pi,l=!1){let c=this.elements,h=2*n/(i-t),d=2*n/(r-a),u=(i+t)/(i-t),f=(r+a)/(r-a),v,_;if(l)v=n/(s-n),_=s*n/(s-n);else if(o===pi)v=-(s+n)/(s-n),_=-2*s*n/(s-n);else if(o===Ta)v=-s/(s-n),_=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=pi,l=!1){let c=this.elements,h=2/(i-t),d=2/(r-a),u=-(i+t)/(i-t),f=-(r+a)/(r-a),v,_;if(l)v=1/(s-n),_=s/(s-n);else if(o===pi)v=-2/(s-n),_=-(s+n)/(s-n);else if(o===Ta)v=-1/(s-n),_=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};uh.prototype.isMatrix4=!0;gt=uh,Er=new B,ci=new gt,jd=new B(0,0,0),Xd=new B(1,1,1),zi=new B,Ka=new B,ei=new B,Fl=new gt,kl=new _r,Kr=class ph{constructor(t=0,i=0,r=0,a=ph.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],c=a[5],h=a[9],d=a[2],u=a[6],f=a[10];switch(i){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fl,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return kl.setFromEuler(this),this.setFromQuaternion(kl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kr.DEFAULT_ORDER="XYZ";fh=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qd=0,Bl=new B,Tr=new _r,Ti=new gt,Za=new B,sa=new B,$d=new B,Yd=new _r,Hl=new B(1,0,0),zl=new B(0,1,0),Vl=new B(0,0,1),Gl={type:"added"},Kd={type:"removed"},wr={type:"childadded",child:null},ms={type:"childremoved",child:null},Yt=class In extends vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();let t=new B,i=new Kr,r=new _r,a=new B(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new gt},normalMatrix:{value:new ze}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=In.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Tr.setFromAxisAngle(t,i),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,i){return Tr.setFromAxisAngle(t,i),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(Hl,t)}rotateY(t){return this.rotateOnAxis(zl,t)}rotateZ(t){return this.rotateOnAxis(Vl,t)}translateOnAxis(t,i){return Bl.copy(t).applyQuaternion(this.quaternion),this.position.add(Bl.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Hl,t)}translateY(t){return this.translateOnAxis(zl,t)}translateZ(t){return this.translateOnAxis(Vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Za.copy(t):Za.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(sa,Za,this.up):Ti.lookAt(Za,sa,this.up),this.quaternion.setFromRotationMatrix(Ti),a&&(Ti.extractRotation(a.matrixWorld),Tr.setFromRotationMatrix(Ti),this.quaternion.premultiply(Tr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gl),wr.child=t,this.dispatchEvent(wr),wr.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Kd),ms.child=t,this.dispatchEvent(ms),ms.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gl),wr.child=t,this.dispatchEvent(wr),wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,$d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,Yd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),d=s(t.shapes),u=s(t.skeletons),f=s(t.animations),v=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),f.length>0&&(r.animations=f),v.length>0&&(r.nodes=v)}return r.object=a,r;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new B(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ht=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zd={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let v of e.hand.values()){let _=t.getJointPose(v,i),m=this._getHandJoint(l,v);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=.02,f=.005;l.inputState.pinching&&d>u+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Zd)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Ja={h:0,s:0,l:0};ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=$e.workingColorSpace){if(e=Oo(e,1),t=Xe(t,0,1),i=Xe(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=vs(n,a,e+1/3),this.g=vs(n,a,e),this.b=vs(n,a,e-1/3)}return $e.colorSpaceToWorking(this,r),this}setStyle(e,t=Ht){function i(a){a!==void 0&&parseFloat(a)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let i=mh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return $e.workingToColorSpace(Bt.copy(this),e),Math.round(Xe(Bt.r*255,0,255))*65536+Math.round(Xe(Bt.g*255,0,255))*256+Math.round(Xe(Bt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Bt.copy(this),t);let i=Bt.r,r=Bt.g,a=Bt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,c=(s+n)/2;if(s===n)o=0,l=0;else{let h=n-s;switch(l=c<=.5?h/(n+s):h/(2-n-s),n){case i:o=(r-a)/h+(r<a?6:0);break;case r:o=(a-i)/h+2;break;case a:o=(i-r)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Ht){$e.workingToColorSpace(Bt.copy(this),e);let t=Bt.r,i=Bt.g,r=Bt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(Ja);let i=ya(Vi.h,Ja.h,t),r=ya(Vi.s,Ja.s,t),a=ya(Vi.l,Ja.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new ke;ke.NAMES=mh;Jd=class gh{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new ke(t),this.near=i,this.far=r}clone(){return new gh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qd=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kr,this.environmentIntensity=1,this.environmentRotation=new Kr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new B,wi=new B,_s=new B,Ai=new B,Ar=new B,Rr=new B,Wl=new B,xs=new B,Ss=new B,ys=new B,Ms=new yt,bs=new yt,Es=new yt,zr=class Vr{constructor(t=new B,i=new B,r=new B){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),hi.subVectors(t,i),a.cross(hi);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){hi.subVectors(a,i),wi.subVectors(r,i),_s.subVectors(t,i);let s=hi.dot(hi),o=hi.dot(wi),l=hi.dot(_s),c=wi.dot(wi),h=wi.dot(_s),d=s*c-o*o;if(d===0)return n.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,v=(s*h-o*l)*u;return n.set(1-f-v,v,f)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Ai.x),l.addScaledVector(s,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return Ms.setScalar(0),bs.setScalar(0),Es.setScalar(0),Ms.fromBufferAttribute(t,i),bs.fromBufferAttribute(t,r),Es.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Ms,n.x),s.addScaledVector(bs,n.y),s.addScaledVector(Es,n.z),s}static isFrontFacing(t,i,r,a){return hi.subVectors(r,i),wi.subVectors(t,i),hi.cross(wi).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),hi.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Vr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Vr.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return Vr.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return Vr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Vr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;Ar.subVectors(a,r),Rr.subVectors(n,r),xs.subVectors(t,r);let l=Ar.dot(xs),c=Rr.dot(xs);if(l<=0&&c<=0)return i.copy(r);Ss.subVectors(t,a);let h=Ar.dot(Ss),d=Rr.dot(Ss);if(h>=0&&d<=h)return i.copy(a);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return s=l/(l-h),i.copy(r).addScaledVector(Ar,s);ys.subVectors(t,n);let f=Ar.dot(ys),v=Rr.dot(ys);if(v>=0&&f<=v)return i.copy(n);let _=f*c-l*v;if(_<=0&&c>=0&&v<=0)return o=c/(c-v),i.copy(r).addScaledVector(Rr,o);let m=h*v-f*d;if(m<=0&&d-h>=0&&f-v>=0)return Wl.subVectors(n,a),o=(d-h)/(d-h+(f-v)),i.copy(a).addScaledVector(Wl,o);let p=1/(m+_+u);return s=_*p,o=u*p,i.copy(r).addScaledVector(Ar,s).addScaledVector(Rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ra=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,ui):ui.fromBufferAttribute(a,n),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qa.copy(i.boundingBox)),Qa.applyMatrix4(e.matrixWorld),this.union(Qa)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oa),en.subVectors(this.max,oa),Cr.subVectors(e.a,oa),Pr.subVectors(e.b,oa),Ir.subVectors(e.c,oa),Gi.subVectors(Pr,Cr),Wi.subVectors(Ir,Pr),cr.subVectors(Cr,Ir);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-cr.z,cr.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,cr.z,0,-cr.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-cr.y,cr.x,0];return!Ts(t,Cr,Pr,Ir,en)||(t=[1,0,0,0,1,0,0,0,1],!Ts(t,Cr,Pr,Ir,en))?!1:(tn.crossVectors(Gi,Wi),t=[tn.x,tn.y,tn.z],Ts(t,Cr,Pr,Ir,en))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new B,new B,new B,new B,new B,new B,new B,new B],ui=new B,Qa=new Ra,Cr=new B,Pr=new B,Ir=new B,Gi=new B,Wi=new B,cr=new B,oa=new B,en=new B,tn=new B,hr=new B;Et=new B,rn=new Oe,ep=0,Ni=class extends vr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ep++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rh,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=e!==void 0?Gn(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXY(t,rn.x,rn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fo(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ko(e,this.array)}},vh=class extends Ni{constructor(e,t,i){super(new Uint16Array(e),t,i)}},_h=class extends Ni{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ke=class extends Ni{constructor(e,t,i){super(new Float32Array(e),t,i)}},tp=new Ra,la=new B,ws=new B,Wn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):tp.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);let t=la.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(la,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ws.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(ws)),this.expandByPoint(la.copy(e.center).sub(ws))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ip=0,ni=new gt,As=new Yt,Lr=new B,ti=new Ra,ca=new Ra,Lt=new B,zt=class xh extends vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_d(t)?_h:vh)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new ze().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,i,r){return ni.makeTranslation(t,i,r),this.applyMatrix4(ni),this}scale(t,i,r){return ni.makeScale(t,i,r),this.applyMatrix4(ni),this}lookAt(t){return As.lookAt(t),As.updateMatrix(),this.applyMatrix4(As.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ke(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ra);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];ti.setFromBufferAttribute(n),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let r=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];ca.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(ti.min,ca.min),ti.expandByPoint(Lt),Lt.addVectors(ti.max,ca.max),ti.expandByPoint(Lt)):(ti.expandByPoint(ca.min),ti.expandByPoint(ca.max))}ti.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)Lt.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(Lt));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Lt.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(t,c),Lt.add(Lr)),a=Math.max(a,r.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new Ni(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(r.count);for(let R=0;R<r.count;R++)o[R]=new B,l[R]=new B;let h=new B,d=new B,u=new B,f=new Oe,v=new Oe,_=new Oe,m=new B,p=new B;function x(R,k,P){c[R]=c[k]=c[P]=1,h.fromBufferAttribute(r,R),d.fromBufferAttribute(r,k),u.fromBufferAttribute(r,P),f.fromBufferAttribute(n,R),v.fromBufferAttribute(n,k),_.fromBufferAttribute(n,P),d.sub(h),u.sub(h),v.sub(f),_.sub(f);let F=1/(v.x*_.y-_.x*v.y);isFinite(F)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-v.y).multiplyScalar(F),p.copy(u).multiplyScalar(v.x).addScaledVector(d,-_.x).multiplyScalar(F),o[R].add(m),o[k].add(m),o[P].add(m),l[R].add(p),l[k].add(p),l[P].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let R=0,k=E.length;R<k;++R){let P=E[R],F=P.start,Y=P.count;for(let I=F,q=F+Y;I<q;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new B,T=new B,A=new B,g=new B;function b(R){A.fromBufferAttribute(a,R),g.copy(A);let k=o[R];y.copy(k),y.sub(A.multiplyScalar(A.dot(k))).normalize(),T.crossVectors(g,k);let P=T.dot(l[R])<0?-1:1;s.setXYZW(R,y.x,y.y,y.z,P)}for(let R=0,k=r.count;R<k;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Ni(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,f=r.count;u<f;u++)r.setXYZ(u,0,0,0);let a=new B,n=new B,s=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let u=0,f=t.count;u<f;u+=3){let v=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);a.fromBufferAttribute(i,v),n.fromBufferAttribute(i,_),s.fromBufferAttribute(i,m),h.subVectors(s,n),d.subVectors(a,n),h.cross(d),o.fromBufferAttribute(r,v),l.fromBufferAttribute(r,_),c.fromBufferAttribute(r,m),o.add(h),l.add(h),c.add(h),r.setXYZ(v,o.x,o.y,o.z),r.setXYZ(_,l.x,l.y,l.z),r.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=i.count;u<f;u+=3)a.fromBufferAttribute(i,u+0),n.fromBufferAttribute(i,u+1),s.fromBufferAttribute(i,u+2),h.subVectors(s,n),d.subVectors(a,n),h.cross(d),r.setXYZ(u+0,h.x,h.y,h.z),r.setXYZ(u+1,h.x,h.y,h.z),r.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Lt.fromBufferAttribute(t,i),Lt.normalize(),t.setXYZ(i,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,v=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[v++]=c[f++]}return new Ni(u,h,d)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new xh,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=t(l,r);i.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,r);l.push(f)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];t.data.attributes[l]=c.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(a[l]=h,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(i))}let n=t.morphAttributes;for(let c in n){let h=[],d=n[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(i));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},rp=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rh,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};Xt=new B,Xl=class Sh{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a,this._normalizationScale=t!==void 0?Gn(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)Xt.fromBufferAttribute(this,i),Xt.applyMatrix4(t),this.setXYZ(i,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Xt.fromBufferAttribute(this,i),Xt.applyNormalMatrix(t),this.setXYZ(i,Xt.x,Xt.y,Xt.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Xt.fromBufferAttribute(this,i),Xt.transformDirection(t),this.setXYZ(i,Xt.x,Xt.y,Xt.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(t,i,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),a=this._normalize(a),n=this._normalize(n)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){Hn("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new Ni(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Sh(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Hn("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):Fo(t,this.data.array)}_normalize(t){let i=this._normalizationScale;return i!==void 0?Math.round(t*i):ko(t,this.data.array)}},Rs=new B,ap=new B,np=new ze,Xi=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Rs.subVectors(i,t).cross(ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Rs),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||np.getNormalMatrix(e),r=this.coplanarPoint(Rs).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sp=0,xr=class extends vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=xa,this.side=pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=kc,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Ma,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Xi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ho=class extends xr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ha=new B,Nr=new B,Ur=new B,Or=new Oe,ua=new Oe,yh=new gt,an=new B,da=new B,nn=new B,ql=new Oe,Cs=new Oe,$l=new Oe,Mh=class extends Yt{constructor(e=new Ho){if(super(),this.isSprite=!0,this.type="Sprite",Dr===void 0){Dr=new zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new rp(t,5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute("position",new Xl(i,3,0,!1)),Dr.setAttribute("uv",new Xl(i,2,3,!1))}this.geometry=Dr,this.material=e,this.center=new Oe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),yh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ur.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-Ur.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let n=this.center;sn(an.set(-.5,-.5,0),Ur,n,Nr,r,a),sn(da.set(.5,-.5,0),Ur,n,Nr,r,a),sn(nn.set(.5,.5,0),Ur,n,Nr,r,a),ql.set(0,0),Cs.set(1,0),$l.set(1,1);let s=e.ray.intersectTriangle(an,da,nn,!1,ha);if(s===null&&(sn(da.set(-.5,.5,0),Ur,n,Nr,r,a),Cs.set(0,1),s=e.ray.intersectTriangle(an,nn,da,!1,ha),s===null))return;let o=e.ray.origin.distanceTo(ha);o<e.near||o>e.far||t.push({distance:o,point:ha.clone(),uv:zr.getInterpolation(ha,an,da,nn,ql,Cs,$l,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};Ci=new B,Ps=new B,on=new B,ln=new B,bh=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ps.copy(e).add(t).multiplyScalar(.5),on.copy(t).sub(e).normalize(),ln.copy(this.origin).sub(Ps);let a=e.distanceTo(t)*.5,n=-this.direction.dot(on),s=ln.dot(this.direction),o=-ln.dot(on),l=ln.lengthSq(),c=Math.abs(1-n*n),h,d,u,f;if(c>0)if(h=n*o-s,d=n*s-o,f=a*c,h>=0)if(d>=-f)if(d<=f){let v=1/c;h*=v,d*=v,u=h*(h+n*d+2*s)+d*(n*h+d+2*o)+l}else d=a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;else d=-a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;else d<=-f?(h=Math.max(0,-(-n*a+s)),d=h>0?-a:Math.min(Math.max(-a,-o),a),u=-h*h+d*(d+2*o)+l):d<=f?(h=0,d=Math.min(Math.max(-a,-o),a),u=d*(d+2*o)+l):(h=Math.max(0,-(n*a+s)),d=h>0?a:Math.min(Math.max(-a,-o),a),u=-h*h+d*(d+2*o)+l);else d=n>0?-a:a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ps).addScaledVector(on,d),u}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let i=Ci.dot(this.direction),r=Ci.dot(Ci)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),c>=0?(a=(e.min.y-d.y)*c,n=(e.max.y-d.y)*c):(a=(e.max.y-d.y)*c,n=(e.min.y-d.y)*c),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),h>=0?(s=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(s=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,c=s.z,h=e.x-n.x,d=e.y-n.y,u=e.z-n.z,f=t.x-n.x,v=t.y-n.y,_=t.z-n.z,m=i.x-n.x,p=i.y-n.y,x=i.z-n.z,E=Math.abs(o),y=Math.abs(l),T=Math.abs(c),A,g,b,R,k,P,F,Y,I,q,ee,O;if(E>=y&&E>=T?(b=o,P=h,I=f,O=m,o>=0?(A=l,g=c,R=d,k=u,F=v,Y=_,q=p,ee=x):(A=c,g=l,R=u,k=d,F=_,Y=v,q=x,ee=p)):y>=T?(b=l,P=d,I=v,O=p,l>=0?(A=c,g=o,R=u,k=h,F=_,Y=f,q=x,ee=m):(A=o,g=c,R=h,k=u,F=f,Y=_,q=m,ee=x)):(b=c,P=u,I=_,O=x,c>=0?(A=o,g=l,R=h,k=d,F=f,Y=v,q=m,ee=p):(A=l,g=o,R=d,k=h,F=v,Y=f,q=p,ee=m)),b===0)return null;let oe=A/b,D=g/b,V=1/b,J=R-oe*P,G=k-D*P,C=F-oe*I,z=Y-D*I,te=q-oe*O,xe=ee-D*O,Me=te*z-xe*C,ue=J*xe-G*te,Ae=C*G-z*J;if(r){if(Me<0||ue<0||Ae<0)return null}else if((Me<0||ue<0||Ae<0)&&(Me>0||ue>0||Ae>0))return null;let He=Me+ue+Ae;if(He===0)return null;let Re=V*(Me*P+ue*I+Ae*O);return(He>0?Re<0:Re>0)?null:this.at(Re/He,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Eh=class extends xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kr,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yl=new gt,ur=new bh,cn=new Wn,Kl=new B,hn=new B,un=new B,dn=new B,Is=new B,pn=new B,Zl=new B,fn=new B,Ct=class extends Yt{constructor(e=new zt,t=new Eh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){pn.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let c=s[o],h=a[o];c!==0&&(Is.fromBufferAttribute(h,e),n?pn.addScaledVector(Is,c):pn.addScaledVector(Is.sub(t),c))}t.add(pn)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cn.copy(i.boundingSphere),cn.applyMatrix4(a),ur.copy(e.ray).recast(e.near),!(cn.containsPoint(ur.origin)===!1&&(ur.intersectSphere(cn,Kl)===null||ur.origin.distanceToSquared(Kl)>(e.far-e.near)**2))&&(Yl.copy(a).invert(),ur.copy(e.ray).applyMatrix4(Yl),!(i.boundingBox!==null&&ur.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ur)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,h=a.attributes.normal,d=a.groups,u=a.drawRange;if(s!==null)if(Array.isArray(n))for(let f=0,v=d.length;f<v;f++){let _=d[f],m=n[_.materialIndex],p=Math.max(_.start,u.start),x=Math.min(s.count,Math.min(_.start+_.count,u.start+u.count));for(let E=p,y=x;E<y;E+=3){let T=s.getX(E),A=s.getX(E+1),g=s.getX(E+2);r=mn(this,m,e,i,l,c,h,T,A,g),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let f=Math.max(0,u.start),v=Math.min(s.count,u.start+u.count);for(let _=f,m=v;_<m;_+=3){let p=s.getX(_),x=s.getX(_+1),E=s.getX(_+2);r=mn(this,n,e,i,l,c,h,p,x,E),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let f=0,v=d.length;f<v;f++){let _=d[f],m=n[_.materialIndex],p=Math.max(_.start,u.start),x=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let E=p,y=x;E<y;E+=3){let T=E,A=E+1,g=E+2;r=mn(this,m,e,i,l,c,h,T,A,g),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let f=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let _=f,m=v;_<m;_+=3){let p=_,x=_+1,E=_+2;r=mn(this,n,e,i,l,c,h,p,x,E),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};lp=class extends oi{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Nt,c=Nt,h,d){super(null,n,s,o,l,c,r,a,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dr=new Wn,cp=new Oe(.5,.5),gn=new B,Aa=class{constructor(e=new Xi,t=new Xi,i=new Xi,r=new Xi,a=new Xi,n=new Xi){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=pi,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],c=a[4],h=a[5],d=a[6],u=a[7],f=a[8],v=a[9],_=a[10],m=a[11],p=a[12],x=a[13],E=a[14],y=a[15];if(r[0].setComponents(l-n,u-c,m-f,y-p).normalize(),r[1].setComponents(l+n,u+c,m+f,y+p).normalize(),r[2].setComponents(l+s,u+h,m+v,y+x).normalize(),r[3].setComponents(l-s,u-h,m-v,y-x).normalize(),i)r[4].setComponents(o,d,_,E).normalize(),r[5].setComponents(l-o,u-d,m-_,y-E).normalize();else if(r[4].setComponents(l-o,u-d,m-_,y-E).normalize(),t===pi)r[5].setComponents(l+o,u+d,m+_,y+E).normalize();else if(t===Ta)r[5].setComponents(o,d,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){dr.center.set(0,0,0);let t=cp.distanceTo(e.center);return dr.radius=.7071067811865476+t,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(gn.x=r.normal.x>0?e.max.x:e.min.x,gn.y=r.normal.y>0?e.max.y:e.min.y,gn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jl=new gt,hp=class Th{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];Jl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new Aa),r[a].setFromProjectionMatrix(Jl,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new Aa),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Th().copy(this)}},wh=class extends xr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},zn=new B,Vn=new B,Ql=new gt,pa=new bh,vn=new Wn,Ls=new B,ec=new B,up=class extends Yt{constructor(e=new zt,t=new wh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)zn.fromBufferAttribute(t,r-1),Vn.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=zn.distanceTo(Vn);e.setAttribute("lineDistance",new Ke(i,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vn.copy(i.boundingSphere),vn.applyMatrix4(r),vn.radius+=a,e.ray.intersectsSphere(vn)===!1)return;Ql.copy(r).invert(),pa.copy(e.ray).applyMatrix4(Ql);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,n.start),u=Math.min(c.count,n.start+n.count);for(let f=d,v=u-1;f<v;f+=l){let _=c.getX(f),m=c.getX(f+1),p=_n(this,e,pa,o,_,m,f);p&&t.push(p)}if(this.isLineLoop){let f=c.getX(u-1),v=c.getX(d),_=_n(this,e,pa,o,f,v,u-1);_&&t.push(_)}}else{let d=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let f=d,v=u-1;f<v;f+=l){let _=_n(this,e,pa,o,f,f+1,f);_&&t.push(_)}if(this.isLineLoop){let f=_n(this,e,pa,o,u-1,d,u-1);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};tc=new B,ic=new B,dp=class extends up{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)tc.fromBufferAttribute(t,r),ic.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+tc.distanceTo(ic);e.setAttribute("lineDistance",new Ke(i,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ah=class extends oi{constructor(e=[],t=qr,i,r,a,n,s,o,l,c){super(e,t,i,r,a,n,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zo=class extends oi{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zr=class extends oi{constructor(e,t,i=Si,r,a,n,s=Nt,o=Nt,l,c=Ki,h=1){if(c!==Ki&&c!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,a,n,s,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rh=class extends Zr{constructor(e,t=Si,i=qr,r,a,n=Nt,s=Nt,o,l=Ki){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,a,n,s,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ch=class extends oi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tt=class Ph extends zt{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=0,f=0;v("z","y","x",-1,-1,r,i,t,s,n,0),v("z","y","x",1,-1,r,i,-t,s,n,1),v("x","z","y",1,1,t,r,i,a,s,2),v("x","z","y",1,-1,t,r,-i,a,s,3),v("x","y","z",1,-1,t,i,r,a,n,4),v("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2));function v(_,m,p,x,E,y,T,A,g,b,R){let k=y/g,P=T/b,F=y/2,Y=T/2,I=A/2,q=g+1,ee=b+1,O=0,oe=0,D=new B;for(let V=0;V<ee;V++){let J=V*P-Y;for(let G=0;G<q;G++){let C=G*k-F;D[_]=C*x,D[m]=J*E,D[p]=I,c.push(D.x,D.y,D.z),D[_]=0,D[m]=0,D[p]=A>0?1:-1,h.push(D.x,D.y,D.z),d.push(G/g),d.push(1-V/b),O+=1}}for(let V=0;V<b;V++)for(let J=0;J<g;J++){let G=u+J+q*V,C=u+J+q*(V+1),z=u+(J+1)+q*(V+1),te=u+(J+1)+q*V;l.push(G,C,te),l.push(C,z,te),oe+=6}o.addGroup(f,oe,R),f+=oe,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ph(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fa=class Ih extends zt{constructor(t=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],l=[],c=[],h=i/2,d=Math.PI/2*t,u=i,f=2*d+u,v=r*2+n,_=a+1,m=new B,p=new B;for(let x=0;x<=v;x++){let E=0,y=0,T=0,A=0;if(x<=r){let R=x/r,k=R*Math.PI/2;y=-h-t*Math.cos(k),T=t*Math.sin(k),A=-t*Math.cos(k),E=R*d}else if(x<=r+n){let R=(x-r)/n;y=-h+R*i,T=t,A=0,E=d+R*u}else{let R=(x-r-n)/r,k=R*Math.PI/2;y=h+t*Math.sin(k),T=t*Math.cos(k),A=t*Math.sin(k),E=d+u+R*d}let g=Math.max(0,Math.min(1,E/f)),b=0;x===0?b=.5/a:x===v&&(b=-.5/a);for(let R=0;R<=a;R++){let k=R/a,P=k*Math.PI*2,F=Math.sin(P),Y=Math.cos(P);p.x=-T*Y,p.y=y,p.z=T*F,o.push(p.x,p.y,p.z),m.set(-T*Y,A,T*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(k+b,g)}if(x>0){let R=(x-1)*_;for(let k=0;k<a;k++){let P=R+k,F=R+k+1,Y=x*_+k,I=x*_+k+1;s.push(P,F,Y),s.push(F,I,Y)}}}this.setIndex(s),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ih(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Lh=class Dh extends zt{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],c=new B,h=new Oe;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=i;d++,u+=3){let f=r+d/i*a;c.x=t*Math.cos(f),c.y=t*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[u]/t+1)/2,h.y=(s[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=i;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dh(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mr=class Nh extends zt{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),n=Math.floor(n);let h=[],d=[],u=[],f=[],v=0,_=[],m=r/2,p=0;x(),s===!1&&(t>0&&E(!0),i>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(f,2));function x(){let y=new B,T=new B,A=0,g=(i-t)/r;for(let b=0;b<=n;b++){let R=[],k=b/n,P=k*(i-t)+t;for(let F=0;F<=a;F++){let Y=F/a,I=Y*l+o,q=Math.sin(I),ee=Math.cos(I);T.x=P*q,T.y=-k*r+m,T.z=P*ee,d.push(T.x,T.y,T.z),y.set(q,g,ee).normalize(),u.push(y.x,y.y,y.z),f.push(Y,1-k),R.push(v++)}_.push(R)}for(let b=0;b<a;b++)for(let R=0;R<n;R++){let k=_[R][b],P=_[R+1][b],F=_[R+1][b+1],Y=_[R][b+1];(t>0||R!==0)&&(h.push(k,P,Y),A+=3),(i>0||R!==n-1)&&(h.push(P,F,Y),A+=3)}c.addGroup(p,A,0),p+=A}function E(y){let T=v,A=new Oe,g=new B,b=0,R=y===!0?t:i,k=y===!0?1:-1;for(let F=1;F<=a;F++)d.push(0,m*k,0),u.push(0,k,0),f.push(.5,.5),v++;let P=v;for(let F=0;F<=a;F++){let Y=F/a*l+o,I=Math.cos(Y),q=Math.sin(Y);g.x=R*q,g.y=m*k,g.z=R*I,d.push(g.x,g.y,g.z),u.push(0,k,0),A.x=I*.5+.5,A.y=q*.5*k+.5,f.push(A.x,A.y),v++}for(let F=0;F<a;F++){let Y=T+F,I=P+F;y===!0?h.push(I,I+1,Y):h.push(I+1,I,Y),b+=3}c.addGroup(p,b,y===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nh(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vo=class Uh extends mr{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new Uh(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pp=class Oh extends zt{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),c(r),h(),this.setAttribute("position",new Ke(n,3)),this.setAttribute("normal",new Ke(n.slice(),3)),this.setAttribute("uv",new Ke(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let E=new B,y=new B,T=new B;for(let A=0;A<i.length;A+=3)f(i[A+0],E),f(i[A+1],y),f(i[A+2],T),l(E,y,T,x)}function l(x,E,y,T){let A=T+1,g=[];for(let b=0;b<=A;b++){g[b]=[];let R=x.clone().lerp(y,b/A),k=E.clone().lerp(y,b/A),P=A-b;for(let F=0;F<=P;F++)F===0&&b===A?g[b][F]=R:g[b][F]=R.clone().lerp(k,F/P)}for(let b=0;b<A;b++)for(let R=0;R<2*(A-b)-1;R++){let k=Math.floor(R/2);R%2===0?(u(g[b][k+1]),u(g[b+1][k]),u(g[b][k])):(u(g[b][k+1]),u(g[b+1][k+1]),u(g[b+1][k]))}}function c(x){let E=new B;for(let y=0;y<n.length;y+=3)E.x=n[y+0],E.y=n[y+1],E.z=n[y+2],E.normalize().multiplyScalar(x),n[y+0]=E.x,n[y+1]=E.y,n[y+2]=E.z}function h(){let x=new B;for(let E=0;E<n.length;E+=3){x.x=n[E+0],x.y=n[E+1],x.z=n[E+2];let y=m(x)/2/Math.PI+.5,T=p(x)/Math.PI+.5;s.push(y,1-T)}v(),d()}function d(){for(let x=0;x<s.length;x+=6){let E=s[x+0],y=s[x+2],T=s[x+4],A=Math.max(E,y,T),g=Math.min(E,y,T);A>.9&&g<.1&&(E<.2&&(s[x+0]+=1),y<.2&&(s[x+2]+=1),T<.2&&(s[x+4]+=1))}}function u(x){n.push(x.x,x.y,x.z)}function f(x,E){let y=x*3;E.x=t[y+0],E.y=t[y+1],E.z=t[y+2]}function v(){let x=new B,E=new B,y=new B,T=new B,A=new Oe,g=new Oe,b=new Oe;for(let R=0,k=0;R<n.length;R+=9,k+=6){x.set(n[R+0],n[R+1],n[R+2]),E.set(n[R+3],n[R+4],n[R+5]),y.set(n[R+6],n[R+7],n[R+8]),A.set(s[k+0],s[k+1]),g.set(s[k+2],s[k+3]),b.set(s[k+4],s[k+5]),T.copy(x).add(E).add(y).divideScalar(3);let P=m(T);_(A,k+0,x,P),_(g,k+2,E,P),_(b,k+4,y,P)}}function _(x,E,y,T){T<0&&x.x===1&&(s[E]=x.x-1),y.x===0&&y.z===0&&(s[E]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oh(t.vertices,t.indices,t.radius,t.detail)}},fp=class Fh extends pp{constructor(t=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Fh(t.radius,t.detail)}},Go=class kh extends zt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),c=o+1,h=l+1,d=t/o,u=i/l,f=[],v=[],_=[],m=[];for(let p=0;p<h;p++){let x=p*u-s;for(let E=0;E<c;E++){let y=E*d-n;v.push(y,-x,0),_.push(0,0,1),m.push(E/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let E=x+c*p,y=x+c*(p+1),T=x+1+c*(p+1),A=x+1+c*p;f.push(E,y,A),f.push(y,T,A)}this.setIndex(f),this.setAttribute("position",new Ke(v,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kh(t.width,t.height,t.widthSegments,t.heightSegments)}},mp=class Bh extends zt{constructor(t=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],c=[],h=[],d=t,u=(i-t)/a,f=new B,v=new Oe;for(let _=0;_<=a;_++){for(let m=0;m<=r;m++){let p=n+m/r*s;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),v.x=(f.x/i+1)/2,v.y=(f.y/i+1)/2,h.push(v.x,v.y)}d+=u}for(let _=0;_<a;_++){let m=_*(r+1);for(let p=0;p<r;p++){let x=p+m,E=x,y=x+r+1,T=x+r+2,A=x+1;o.push(E,y,A),o.push(y,T,A)}}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ii=class Hh extends zt{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),c=0,h=[],d=new B,u=new B,f=[],v=[],_=[],m=[];for(let p=0;p<=r;p++){let x=[],E=p/r,y=s+E*o,T=t*Math.cos(y),A=Math.sqrt(t*t-T*T),g=0;p===0&&s===0?g=.5/i:p===r&&l===Math.PI&&(g=-.5/i);for(let b=0;b<=i;b++){let R=b/i,k=a+R*n;d.x=-A*Math.cos(k),d.y=T,d.z=A*Math.sin(k),v.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(R+g,1-E),x.push(c++)}h.push(x)}for(let p=0;p<r;p++)for(let x=0;x<i;x++){let E=h[p][x+1],y=h[p][x],T=h[p+1][x],A=h[p+1][x+1];(p!==0||s>0)&&f.push(E,y,A),(p!==r-1||l<Math.PI)&&f.push(y,T,A)}this.setIndex(f),this.setAttribute("position",new Ke(v,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hh(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},si=class zh extends zt{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=new B,f=new B,v=new B;for(let _=0;_<=r;_++){let m=s+_/r*o;for(let p=0;p<=a;p++){let x=p/a*n;f.x=(t+i*Math.cos(m))*Math.cos(x),f.y=(t+i*Math.cos(m))*Math.sin(x),f.z=i*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),v.subVectors(f,u).normalize(),h.push(v.x,v.y,v.z),d.push(p/a),d.push(_/r)}}for(let _=1;_<=r;_++)for(let m=1;m<=a;m++){let p=(a+1)*_+m-1,x=(a+1)*(_-1)+m-1,E=(a+1)*(_-1)+m,y=(a+1)*_+m;l.push(p,x,y),l.push(x,E,y)}this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zh(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};vp={clone:Jr,merge:$t},_p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gr=class extends xr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jr(e.uniforms),this.uniformsGroups=gp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new ke().setHex(r.value);break;case"v2":this.uniforms[i].value=new Oe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new B().fromArray(r.value);break;case"v4":this.uniforms[i].value=new yt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(r.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sp=class extends gr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ot=class extends xr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gh=class extends ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return jr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){jr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},yp=class extends xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Mp=class extends xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ca=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bp=class extends Ca{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rl,endingEnd:Rl}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Cl:a=e,s=2*t-i;break;case Pl:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Cl:n=e,o=2*i-t;break;case Pl:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*c,this._offsetNext=n*c}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(i-t)/(r-t),v=f*f,_=v*f,m=-d*_+2*d*v-d*f,p=(1+d)*_+(-1.5-2*d)*v+(-.5+d)*f+1,x=(-1-u)*_+(1.5+u)*v+.5*f,E=u*_-u*v;for(let y=0;y!==s;++y)a[y]=m*n[c+y]+p*n[l+y]+x*n[o+y]+E*n[h+y];return a}},Ep=class extends Ca{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(i-t)/(r-t),h=1-c;for(let d=0;d!==s;++d)a[d]=n[l+d]*h+n[o+d]*c;return a}},Tp=class extends Ca{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wp=class extends Ca{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this.inTangents,h=this.outTangents;if(!c||!h){let f=(i-t)/(r-t),v=1-f;for(let _=0;_!==s;++_)a[_]=n[l+_]*v+n[o+_]*f;return a}let d=s*2,u=e-1;for(let f=0;f!==s;++f){let v=n[l+f],_=n[o+f],m=u*d+f*2,p=h[m],x=h[m+1],E=e*d+f*2,y=c[E],T=c[E+1],A=Rp(i,t,p,y,r);a[f]=Wh(A,v,x,T,_)}return a}};Mi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fr(t,this.TimeBufferType),this.values=Fr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Fr(e.times,Array),values:Fr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),xn(e.settings)&&(i.settings={inTangents:Fr(e.settings.inTangents,Array),outTangents:Fr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Tp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case On:t=this.InterpolantFactoryMethodDiscrete;break;case bo:t=this.InterpolantFactoryMethodLinear;break;case cs:t=this.InterpolantFactoryMethodSmooth;break;case Al:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ie("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return On;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return cs;case this.InterpolantFactoryMethodBezier:return Al}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;xn(this.settings)&&(ac(this.settings.inTangents,e),ac(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;xn(this.settings)&&(nc(this.settings.inTangents,e),nc(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){Ue("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Ue("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&xd(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){Ue("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===cs,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],c=e[s+1];if(l!==c&&(s!==1||l!==e[0]))if(r)o=!0;else{let h=s*i,d=h-i,u=h+i;for(let f=0;f!==i;++f){let v=t[h+f];if(v!==t[d+f]||v!==t[u+f]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let h=s*i,d=n*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,xn(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=bo;Pa=class extends Mi{constructor(e,t,i){super(e,t,i)}};Pa.prototype.ValueTypeName="bool";Pa.prototype.ValueBufferType=Array;Pa.prototype.DefaultInterpolation=On;Pa.prototype.InterpolantFactoryMethodLinear=void 0;Pa.prototype.InterpolantFactoryMethodSmooth=void 0;Cp=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}};Cp.prototype.ValueTypeName="color";Pp=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}};Pp.prototype.ValueTypeName="number";Ip=class extends Ca{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let c=l+s;l!==c;l+=4)_r.slerpFlat(a,0,n,l-s,n,l,o);return a}},jh=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ip(this.times,this.values,this.getValueSize(),e)}};jh.prototype.ValueTypeName="quaternion";jh.prototype.InterpolantFactoryMethodSmooth=void 0;Ia=class extends Mi{constructor(e,t,i){super(e,t,i)}};Ia.prototype.ValueTypeName="string";Ia.prototype.ValueBufferType=Array;Ia.prototype.DefaultInterpolation=On;Ia.prototype.InterpolantFactoryMethodLinear=void 0;Ia.prototype.InterpolantFactoryMethodSmooth=void 0;Lp=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}};Lp.prototype.ValueTypeName="vector";Dp=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){s++,a===!1&&r.onStart!==void 0&&r.onStart(c,n,s),a=!0},this.itemEnd=function(c){n++,r.onProgress!==void 0&&r.onProgress(c,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],f=l[h+1];if(u.global&&(u.lastIndex=0),u.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Np=new Dp,Up=class{constructor(e){this.manager=e!==void 0?e:Np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Up.DEFAULT_MATERIAL_NAME="__DEFAULT";Xh=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Op=class extends Xh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ds=new gt,sc=new B,oc=new B,Fp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Aa,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sc.setFromMatrixPosition(e.matrixWorld),t.position.copy(sc),oc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(oc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Ds.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ds,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=r?r.z/a.x:1,s=r?r.w/a.y:1,o=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===Ta||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(Ds)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sn=new B,yn=new _r,fi=new B,qh=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sn,yn,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sn,yn,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Sn,yn,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sn,yn,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ji=new B,lc=new Oe,cc=new Oe,di=class extends qh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,lc,cc),t.subVectors(cc,lc)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$h=class extends qh{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kp=class extends Fp{constructor(){super(new $h(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bp=class extends Xh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new kp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},kr=-90,Br=1,To=class extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new di(kr,Br,e,t);r.layers=this.layers,this.add(r);let a=new di(kr,Br,e,t);a.layers=this.layers,this.add(a);let n=new di(kr,Br,e,t);n.layers=this.layers,this.add(n);let s=new di(kr,Br,e,t);s.layers=this.layers,this.add(s);let o=new di(kr,Br,e,t);o.layers=this.layers,this.add(o);let l=new di(kr,Br,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===pi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Hp=class extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Wo="\\[\\]\\.:\\/",zp=new RegExp("["+Wo+"]","g"),jo="[^"+Wo+"]",Vp="[^"+Wo.replace("\\.","")+"]",Gp=/((?:WC+[\/:])*)/.source.replace("WC",jo),Wp=/(WCOD+)?/.source.replace("WCOD",Vp),jp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jo),Xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jo),qp=new RegExp("^"+Gp+Wp+jp+Xp+"$"),$p=["material","materials","bones","map"],Yp=class{constructor(e,t,i){let r=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class Gr{constructor(t,i,r){this.path=i,this.parsedPath=r||Gr.parseTrackName(i),this.node=Gr.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Gr.Composite(t,i,r):new Gr(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(t){let i=qp.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);$p.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=Gr.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[a];if(s===void 0){let c=i.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Yp;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];q1=new Float32Array(1),Kp=class{constructor(t,i,r,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let n=this.elements;return n[0]=t,n[2]=i,n[1]=r,n[3]=a,this}};Kp.prototype.isMatrix2=!0;Zp=class extends dp{constructor(e=10,t=10,i=4473924,r=8947848){i=new ke(i),r=new ke(r);let a=t/2,n=e/t,s=e/2,o=[],l=[];for(let d=0,u=0,f=-s;d<=t;d++,f+=n){o.push(-s,0,f,s,0,f),o.push(f,0,-s,f,0,s);let v=d===a?i:r;v.toArray(l,u),u+=3,v.toArray(l,u),u+=3,v.toArray(l,u),u+=3,v.toArray(l,u),u+=3}let c=new zt;c.setAttribute("position",new Ke(o,3)),c.setAttribute("color",new Ke(l,3));let h=new wh({vertexColors:!0,toneMapped:!1});super(c,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tf=`#ifdef USE_ALPHAHASH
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
#endif`,rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,of=`#ifdef USE_AOMAP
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
#endif`,lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cf=`#ifdef USE_BATCHING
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
#endif`,hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ff=`#ifdef USE_IRIDESCENCE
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
#endif`,mf=`#ifdef USE_BUMPMAP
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ef=`#define PI 3.141592653589793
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
} // validated`,Tf=`vec3 transformedNormal = objectNormal;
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
#endif`,wf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",If=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zf=`#ifdef USE_GRADIENTMAP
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
}`,Vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zf=`PhysicalMaterial material;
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
#endif`,Jf=`uniform sampler2D dfgLUT;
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
}`,Qf=`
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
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
#endif`,tm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,im=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hm=`#if defined( USE_POINTS_UV )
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
#endif`,um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fm=`#if defined( USE_MORPHCOLORS )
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
#endif`,mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bm=`#ifdef USE_NORMALMAP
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
#endif`,Em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bm=`float getShadowMask() {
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
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t0=`uniform sampler2D t2D;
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`uniform float backgroundBlurriness;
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`#include <common>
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
}`,o0=`#if DEPTH_PACKING == 3200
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
}`,l0=`#define DISTANCE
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
}`,c0=`#define DISTANCE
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`uniform float scale;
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
}`,p0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#define LAMBERT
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
}`,v0=`#define LAMBERT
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
}`,_0=`#define MATCAP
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
}`,x0=`#define MATCAP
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
}`,S0=`#define NORMAL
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
}`,y0=`#define NORMAL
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
}`,M0=`#define PHONG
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
}`,b0=`#define PHONG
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
}`,E0=`#define STANDARD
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
}`,T0=`#define STANDARD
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
}`,w0=`#define TOON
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
}`,A0=`#define TOON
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
}`,R0=`uniform float size;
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
}`,C0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,I0=`uniform vec3 color;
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
}`,L0=`uniform float rotation;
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
}`,D0=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:ef,alphahash_pars_fragment:tf,alphamap_fragment:rf,alphamap_pars_fragment:af,alphatest_fragment:nf,alphatest_pars_fragment:sf,aomap_fragment:of,aomap_pars_fragment:lf,batching_pars_vertex:cf,batching_vertex:hf,begin_vertex:uf,beginnormal_vertex:df,bsdfs:pf,iridescence_fragment:ff,bumpmap_pars_fragment:mf,clipping_planes_fragment:gf,clipping_planes_pars_fragment:vf,clipping_planes_pars_vertex:_f,clipping_planes_vertex:xf,color_fragment:Sf,color_pars_fragment:yf,color_pars_vertex:Mf,color_vertex:bf,common:Ef,defaultnormal_vertex:Tf,displacementmap_pars_vertex:wf,displacementmap_vertex:Af,emissivemap_fragment:Rf,emissivemap_pars_fragment:Cf,colorspace_fragment:Pf,colorspace_pars_fragment:If,envmap_fragment:Lf,envmap_common_pars_fragment:Df,envmap_pars_fragment:Nf,envmap_pars_vertex:Uf,envmap_physical_pars_fragment:Xf,envmap_vertex:Of,fog_vertex:Ff,fog_pars_vertex:kf,fog_fragment:Bf,fog_pars_fragment:Hf,gradientmap_pars_fragment:zf,lightmap_pars_fragment:Vf,lights_lambert_fragment:Gf,lights_lambert_pars_fragment:Wf,lights_pars_begin:jf,lights_toon_fragment:qf,lights_toon_pars_fragment:$f,lights_phong_fragment:Yf,lights_phong_pars_fragment:Kf,lights_physical_fragment:Zf,lights_physical_pars_fragment:Jf,lights_fragment_begin:Qf,lights_fragment_maps:em,lights_fragment_end:tm,lightprobes_pars_fragment:im,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:sm,map_fragment:om,map_pars_fragment:lm,map_particle_fragment:cm,map_particle_pars_fragment:hm,metalnessmap_fragment:um,metalnessmap_pars_fragment:dm,morphinstance_vertex:pm,morphcolor_vertex:fm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:vm,normal_fragment_begin:_m,normal_fragment_maps:xm,normal_pars_fragment:Sm,normal_pars_vertex:ym,normal_vertex:Mm,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:wm,iridescence_pars_fragment:Am,opaque_fragment:Rm,packing:Cm,premultiplied_alpha_fragment:Pm,project_vertex:Im,dithering_fragment:Lm,dithering_pars_fragment:Dm,roughnessmap_fragment:Nm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Fm,shadowmap_vertex:km,shadowmask_pars_fragment:Bm,skinbase_vertex:Hm,skinning_pars_vertex:zm,skinning_vertex:Vm,skinnormal_vertex:Gm,specularmap_fragment:Wm,specularmap_pars_fragment:jm,tonemapping_fragment:Xm,tonemapping_pars_fragment:qm,transmission_fragment:$m,transmission_pars_fragment:Ym,uv_pars_fragment:Km,uv_pars_vertex:Zm,uv_vertex:Jm,worldpos_vertex:Qm,background_vert:e0,background_frag:t0,backgroundCube_vert:i0,backgroundCube_frag:r0,cube_vert:a0,cube_frag:n0,depth_vert:s0,depth_frag:o0,distance_vert:l0,distance_frag:c0,equirect_vert:h0,equirect_frag:u0,linedashed_vert:d0,linedashed_frag:p0,meshbasic_vert:f0,meshbasic_frag:m0,meshlambert_vert:g0,meshlambert_frag:v0,meshmatcap_vert:_0,meshmatcap_frag:x0,meshnormal_vert:S0,meshnormal_frag:y0,meshphong_vert:M0,meshphong_frag:b0,meshphysical_vert:E0,meshphysical_frag:T0,meshtoon_vert:w0,meshtoon_frag:A0,points_vert:R0,points_frag:C0,shadow_vert:P0,shadow_frag:I0,sprite_vert:L0,sprite_frag:D0},ye={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},gi={basic:{uniforms:$t([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:$t([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:$t([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:$t([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:$t([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:$t([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:$t([ye.points,ye.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:$t([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:$t([ye.common,ye.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:$t([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:$t([ye.sprite,ye.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:$t([ye.common,ye.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:$t([ye.lights,ye.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};gi.physical={uniforms:$t([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};Mn={r:0,b:0,g:0},N0=new gt,Kh=new ze;Kh.set(-1,0,0,0,1,0,0,0,1);Xo=class extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ah(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Tt(5,5,5),a=new gr({name:"CubemapFromEquirect",uniforms:Jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qt,blending:Wr});a.uniforms.tEquirect.value=t;let n=new Ct(r,a),s=t.minFilter;return t.minFilter===$i&&(t.minFilter=Jt),new To(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},uc=256,H0=3,z0=20,Zh=256,Jh=16,V0=3,G0=new B,W0=new ke,dc=class Qh{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new To(1,10,null),this._boxMesh=new Ct(new Tt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:o=G0}=n,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),h=this._getSourceTarget(!0);i>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,v=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(W0));let m=new To(r,a,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=v,t.background=_,i>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,i)),this._applyPMREM(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(uc,nh(t))}_fromTexture(t,i){t.mapping===qr||t.mapping===ba?this._setSize(t.image.length===0?uc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=pc(t,!1,!1),r=Math.log2(t)-H0;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=pc(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,r){let a=this._boxMesh,n=this._cubeCamera;a.material=r,n.renderTarget=t,n.activeMipmapLevel=i;let s=t.width>>i;t.viewport.set(0,0,s,s),n.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===qr||t.mapping===ba?(this._cubemapMaterial===null&&(this._cubemapMaterial=mc()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fc()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=j0(),this._integrationMaterial=X0());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/Jh);for(let s=0;s<=r;s++){let o=Qh.lodToRoughness(s,r);if(s>r-V0)n.roughness.value=o,this._renderCube(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(Zh*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=q0());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._renderCube(t,0,r),a.envMap.value=t.texture,this._renderCube(n,0,r)}};tg={[Hc]:"LINEAR_TONE_MAPPING",[zc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[Co]:"ACES_FILMIC_TONE_MAPPING",[Wc]:"AGX_TONE_MAPPING",[jc]:"NEUTRAL_TONE_MAPPING",[Gc]:"CUSTOM_TONE_MAPPING"};eu=new oi,tu=new Zr(1,1),iu=new Rh(1),ru=new hh,au=new Wd,nu=new Ah,gc=[],vc=[],_c=new Float32Array(16),xc=new Float32Array(9),Sc=new Float32Array(4);Gg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Mg(t.type)}},Wg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vg(t.type)}},jg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Ns=/(\w+)(\])?(\[|\.)?/g;Ln=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);Xg(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};qg=37297,$g=0;bc=new ze;Jg={[Hc]:"Linear",[zc]:"Reinhard",[Vc]:"Cineon",[Co]:"ACESFilmic",[Wc]:"AgX",[jc]:"Neutral",[Gc]:"Custom"};bn=new B;av=/^[ \t]*#include +<([\w\d./]+)>/gm;sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;lv={[Tn]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};hv={[ba]:"ENVMAP_MODE_REFRACTION"};dv={[Bc]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[ld]:"ENVMAP_BLENDING_ADD"};mv=0,gv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new vv(e),t.set(e,i)),i}},vv=class{constructor(e){this.id=mv++,this.code=e,this.usedTimes=0}};Tv=0;Cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pv=`uniform sampler2D shadow_pass;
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
}`,Iv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Lv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Lc=new gt,ma=new B,Us=new B;Fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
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

}`,Bv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ch(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new gr({vertexShader:Fv,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Go(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hv=class extends vr{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,f=null,v=typeof XRWebGLBinding<"u",_=new Bv,m={},p=t.getContextAttributes(),x=null,E=null,y=[],T=[],A=new Oe,g=null,b=null,R=new di;R.viewport=new yt;let k=new di;k.viewport=new yt;let P=[R,k],F=new Hp,Y=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let z=y[C];return z===void 0&&(z=new gs,y[C]=z),z.getTargetRaySpace()},this.getControllerGrip=function(C){let z=y[C];return z===void 0&&(z=new gs,y[C]=z),z.getGripSpace()},this.getHand=function(C){let z=y[C];return z===void 0&&(z=new gs,y[C]=z),z.getHandSpace()};function q(C){let z=T.indexOf(C.inputSource);if(z===-1)return;let te=y[z];te!==void 0&&(te.update(C.inputSource,C.frame,l||n),te.dispatchEvent({type:C.type,data:C.inputSource}))}function ee(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",ee),r.removeEventListener("inputsourceschange",O);for(let C=0;C<y.length;C++){let z=T[C];z!==null&&(T[C]=null,y[C].disconnect(z))}Y=null,I=null,_.reset();for(let C in m)delete m[C];if(e.setRenderTarget(x),u=null,d=null,h=null,r=null,E=null,G.stop(),i.isPresenting=!1,e.setPixelRatio(g),e.setSize(A.width,A.height,!1),b!==null){let C=b.camera;C.fov=b.fov,C.zoom=b.zoom,C.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){a=C,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){s=C,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(C){l=C},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(C){if(r=C,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",ee),r.addEventListener("inputsourceschange",O),p.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,te=null,xe=null;p.depth&&(xe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=p.stencil?Yi:Ki,te=p.stencil?$r:Si);let Me={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:a};h=this.getBinding(),d=h.createProjectionLayer(Me),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new xi(d.textureWidth,d.textureHeight,{format:_i,type:ri,depthTexture:new Zr(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let z={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,z),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new xi(u.framebufferWidth,u.framebufferHeight,{format:_i,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),G.setContext(r),G.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O(C){for(let z=0;z<C.removed.length;z++){let te=C.removed[z],xe=T.indexOf(te);xe>=0&&(T[xe]=null,y[xe].disconnect(te))}for(let z=0;z<C.added.length;z++){let te=C.added[z],xe=T.indexOf(te);if(xe===-1){for(let ue=0;ue<y.length;ue++)if(ue>=T.length){T.push(te),xe=ue;break}else if(T[ue]===null){T[ue]=te,xe=ue;break}if(xe===-1)break}let Me=y[xe];Me&&Me.connect(te)}}function oe(C,z){z===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(z.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(r===null)return;let z=C.near,te=C.far;_.texture!==null&&(_.depthNear>0&&(z=_.depthNear),_.depthFar>0&&(te=_.depthFar)),F.near=k.near=R.near=z,F.far=k.far=R.far=te,(Y!==F.near||I!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),Y=F.near,I=F.far),F.layers.mask=C.layers.mask|6,R.layers.mask=F.layers.mask&-5,k.layers.mask=F.layers.mask&-3;let xe=C.parent,Me=F.cameras;oe(F,xe);for(let ue=0;ue<Me.length;ue++)oe(Me[ue],xe);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),b===null&&C.isPerspectiveCamera&&(b={camera:C,fov:C.fov,zoom:C.zoom}),D(C,F,xe)};function D(C,z,te){te===null?C.matrix.copy(z.matrixWorld):(C.matrix.copy(te.matrixWorld),C.matrix.invert(),C.matrix.multiply(z.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(z.projectionMatrix),C.projectionMatrixInverse.copy(z.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=wa*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&u===null))return o},this.setFoveation=function(C){o=C,d!==null&&(d.fixedFoveation=C),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=C)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(F)},this.getCameraTexture=function(C){return m[C]};let V=null;function J(C,z){if(c=z.getViewerPose(l||n),f=z,c!==null){let te=c.views;u!==null&&(e.setRenderTargetFramebuffer(E,u.framebuffer),e.setRenderTarget(E));let xe=!1;te.length!==F.cameras.length&&(F.cameras.length=0,xe=!0);for(let ue=0;ue<te.length;ue++){let Ae=te[ue],He=null;if(u!==null)He=u.getViewport(Ae);else{let et=h.getViewSubImage(d,Ae);He=et.viewport,ue===0&&(e.setRenderTargetTextures(E,et.colorTexture,et.depthStencilTexture),e.setRenderTarget(E))}let Re=P[ue];Re===void 0&&(Re=new di,Re.layers.enable(ue),Re.viewport=new yt,P[ue]=Re),Re.matrix.fromArray(Ae.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ae.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(He.x,He.y,He.width,He.height),ue===0&&(F.matrix.copy(Re.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),xe===!0&&F.cameras.push(Re)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let ue=h.getDepthInformation(te[0]);ue&&ue.isValid&&ue.texture&&_.init(ue,r.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let ue=0;ue<te.length;ue++){let Ae=te[ue].camera;if(Ae){let He=m[Ae];He||(He=new Ch,m[Ae]=He);let Re=h.getCameraImage(Ae);He.sourceTexture=Re}}}}for(let te=0;te<y.length;te++){let xe=T[te],Me=y[te];xe!==null&&Me!==void 0&&Me.update(xe,z,l||n)}V&&V(C,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),f=null}let G=new Yh;G.setAnimationLoop(J),this.setAnimationLoop=function(C){V=C},this.dispose=function(){}}},zv=new gt,su=new ze;su.set(-1,0,0,0,1,0,0,0,1);Wv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;Xv=class{constructor(e={}){let{canvas:t=Sd(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ri}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=n;let v=u,_=new Set([Uo,No,Do]),m=new Set([ri,Si,Ea,$r,Io,Lo]),p=new Uint32Array(4),x=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},y=null,T=null,A=[],g=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,k=!1,P=null,F=null,Y=null,I=null;this._outputColorSpace=Ht;let q=0,ee=0,O=null,oe=-1,D=null,V=new yt,J=new yt,G=null,C=new ke(0),z=0,te=t.width,xe=t.height,Me=1,ue=null,Ae=null,He=new yt(0,0,te,xe),Re=new yt(0,0,te,xe),et=!1,At=new Aa,St=new hp,rt=!1,dt=!1,vt=new gt,We=new B,Ye=new yt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function Kt(){return O===null?Me:1}let H=i;function Gt(M,U){return t.getContext(M,U)}let tt,Mt,me,ie,$,le,Ve,w,S,W,ae,Q,pe,he,N,re,fe,L,K,ne,ce,_e,ge;try{let M={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",qe,!1),H===null){let U="webgl2";if(H=Gt(U,M),H===null)throw Gt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(M){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),Ue("WebGLRenderer: "+M.message),M}function Ce(){tt=new Y0(H),tt.init(),ce=new Ov(H,tt),Mt=new k0(H,tt,e,ce),me=new Nv(H,tt),Mt.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),F=H.createFramebuffer(),Y=H.createFramebuffer(),I=H.createFramebuffer(),ie=new J0(H),$=new Sv,le=new Uv(H,tt,me,$,Mt,ce,ie),Ve=new $0(R),w=new Qp(H),_e=new O0(H,w),S=new K0(H,w,ie,_e),W=new eg(H,S,w,_e,ie),L=new Q0(H,Mt,le),N=new B0($),ae=new xv(R,Ve,tt,Mt,_e,N),Q=new Vv(R,$),pe=new Mv,he=new Rv(tt),fe=new U0(R,Ve,me,W,f,o),re=new Dv(R,W,Mt),ge=new Gv(H,ie,Mt,me),K=new F0(H,tt,ie),ne=new Z0(H,tt,ie),ie.programs=ae.programs,R.capabilities=Mt,R.extensions=tt,R.properties=$,R.renderLists=pe,R.shadowMap=re,R.state=me,R.info=ie}v!==ri&&(b=new ig(v,t.width,t.height,s,r,a));let se=new Hv(R,H);this.xr=se,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let M=tt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=tt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(M){M!==void 0&&(Me=M,this.setSize(te,xe,!1))},this.getSize=function(M){return M.set(te,xe)},this.setSize=function(M,U,Z=!0){if(se.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}te=M,xe=U,t.width=Math.floor(M*Me),t.height=Math.floor(U*Me),Z===!0&&(t.style.width=M+"px",t.style.height=U+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(te*Me,xe*Me).floor()},this.setDrawingBufferSize=function(M,U,Z){te=M,xe=U,Me=Z,t.width=Math.floor(M*Z),t.height=Math.floor(U*Z),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(v===ri){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(V)},this.getViewport=function(M){return M.copy(He)},this.setViewport=function(M,U,Z,X){M.isVector4?He.set(M.x,M.y,M.z,M.w):He.set(M,U,Z,X),me.viewport(V.copy(He).multiplyScalar(Kt()).round())},this.getScissor=function(M){return M.copy(Re)},this.setScissor=function(M,U,Z,X){M.isVector4?Re.set(M.x,M.y,M.z,M.w):Re.set(M,U,Z,X),me.scissor(J.copy(Re).multiplyScalar(Kt()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(M){me.setScissorTest(et=M)},this.setOpaqueSort=function(M){ue=M},this.setTransparentSort=function(M){Ae=M},this.getClearColor=function(M){return M.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,Z=!0){let X=0;if(M){let j=!1;if(O!==null){let de=O.texture.format;j=_.has(de)}if(j){let de=O.texture.type,Se=m.has(de),ve=fe.getClearColor(),be=fe.getClearAlpha(),Pe=ve.r,je=ve.g,Ze=ve.b;Se?(p[0]=Pe,p[1]=je,p[2]=Ze,p[3]=be,H.clearBufferuiv(H.COLOR,0,p)):(x[0]=Pe,x[1]=je,x[2]=Ze,x[3]=be,H.clearBufferiv(H.COLOR,0,x))}else X|=H.COLOR_BUFFER_BIT}U&&(X|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&H.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),P=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),fe.dispose(),pe.dispose(),he.dispose(),le.dispose(),$.dispose(),Ve.dispose(),W.dispose(),S.dispose(),_e.dispose(),ge.dispose(),ae.dispose(),se.dispose(),se.removeEventListener("sessionstart",sl),se.removeEventListener("sessionend",ol),rr.stop()};function Fe(M){M.preventDefault(),Hn("WebGLRenderer: Context Lost."),k=!0}function De(){Hn("WebGLRenderer: Context Restored."),k=!1;let M=ie.autoReset,U=re.enabled,Z=re.autoUpdate,X=re.needsUpdate,j=re.type;Ce(),ie.autoReset=M,re.enabled=U,re.autoUpdate=Z,re.needsUpdate=X,re.type=j}function qe(M){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ee(M){let U=M.target;U.removeEventListener("dispose",Ee),ft(U)}function ft(M){mt(M),$.remove(M)}function mt(M){let U=$.get(M).programs;U!==void 0&&(U.forEach(function(Z){ae.releaseProgram(Z)}),M.isShaderMaterial&&ae.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,Z,X,j,de){U===null&&(U=nt);let Se=j.isMesh&&j.matrixWorld.determinantAffine()<0,ve=Pu(M,U,Z,X,j);me.setMaterial(X,Se);let be=Z.index,Pe=1;if(X.wireframe===!0){if(be=S.getWireframeAttribute(Z),be===void 0)return;Pe=2}let je=Z.drawRange,Ze=Z.attributes.position,Te=je.start*Pe,it=(je.start+je.count)*Pe;de!==null&&(Te=Math.max(Te,de.start*Pe),it=Math.min(it,(de.start+de.count)*Pe)),be!==null?(Te=Math.max(Te,0),it=Math.min(it,be.count)):Ze!=null&&(Te=Math.max(Te,0),it=Math.min(it,Ze.count));let bt=it-Te;if(bt<0||bt===1/0)return;_e.setup(j,X,ve,Z,be);let ct,ut=K;if(be!==null&&(ct=w.get(be),ut=ne,ut.setIndex(ct)),j.isMesh)X.wireframe===!0?(me.setLineWidth(X.wireframeLinewidth*Kt()),ut.setMode(H.LINES)):ut.setMode(H.TRIANGLES);else if(j.isLine){let _t=X.linewidth;_t===void 0&&(_t=1),me.setLineWidth(_t*Kt()),j.isLineSegments?ut.setMode(H.LINES):j.isLineLoop?ut.setMode(H.LINE_LOOP):ut.setMode(H.LINE_STRIP)}else j.isPoints?ut.setMode(H.POINTS):j.isSprite&&ut.setMode(H.TRIANGLES);if(j.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))ut.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let _t=j._multiDrawStarts,we=j._multiDrawCounts,Wt=j._multiDrawCount,ar=be?w.get(be).bytesPerElement:1,nr=$.get(X).currentProgram.getUniforms();for(let Ot=0;Ot<Wt;Ot++)nr.setValue(H,"_gl_DrawID",Ot),ut.render(_t[Ot]/ar,we[Ot])}else if(j.isInstancedMesh)ut.renderInstances(Te,bt,j.count);else if(Z.isInstancedBufferGeometry){let _t=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,we=Math.min(Z.instanceCount,_t);ut.renderInstances(Te,bt,we)}else ut.render(Te,bt)};function nl(M,U,Z,X){P!==null&&M.isNodeMaterial&&P.setObject(X,M),rt===!0&&N.setState(M,Z,!1),M.transparent===!0&&M.side===Pi&&M.forceSinglePass===!1?(M.side=Qt,M.needsUpdate=!0,ia(M,U,X),M.side=pr,M.needsUpdate=!0,ia(M,U,X),M.side=Pi):ia(M,U,X)}this.compile=function(M,U,Z=null){Z===null&&(Z=M),P!==null&&P.renderStart(M,U,Z),T=he.get(Z),T.init(U),g.push(T),Z.traverseVisible(function(j){j.isLight&&j.layers.test(U.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),M!==Z&&M.traverseVisible(function(j){j.isLight&&j.layers.test(U.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),dt=this.localClippingEnabled,rt=N.init(this.clippingPlanes,dt),rt===!0&&N.setGlobalState(this.clippingPlanes,U),P!==null&&re.render(T.state.shadowsArray,Z,U);let X=new Set;return M.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let de=j.material;if(de)if(Array.isArray(de))for(let Se=0;Se<de.length;Se++){let ve=de[Se];nl(ve,Z,U,j),X.add(ve)}else nl(de,Z,U,j),X.add(de)}),T=g.pop(),P!==null&&P.renderEnd(),X},this.compileAsync=function(M,U,Z=null){let X=this.compile(M,U,Z);return new Promise(j=>{function de(){if(X.forEach(function(Se){let ve=$.get(Se).currentProgram;(ve===void 0||ve.isReady())&&X.delete(Se)}),X.size===0){j(M);return}setTimeout(de,10)}tt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Kn=null;function Ru(M){Kn&&Kn(M)}function sl(){rr.stop()}function ol(){rr.start()}let rr=new Yh;rr.setAnimationLoop(Ru),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(M){Kn=M,se.setAnimationLoop(M),M===null?rr.stop():rr.start()},se.addEventListener("sessionstart",sl),se.addEventListener("sessionend",ol),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;P!==null&&P.renderStart(M,U);let Z=se.enabled===!0&&se.isPresenting===!0,X=b!==null&&(O===null||Z)&&b.begin(R,O);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(U),U=se.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,U,O),T=he.get(M,g.length),T.init(U),T.state.textureUnits=le.getTextureUnits(),g.push(T),vt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?St.setFromArrayCamera(U):At.setFromProjectionMatrix(vt,pi,U.reversedDepth),dt=this.localClippingEnabled,rt=N.init(this.clippingPlanes,dt),y=pe.get(M,A.length),y.init(),A.push(y),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let de=R.xr.getDepthSensingMesh();de!==null&&Zn(de,U,-1/0,R.sortObjects)}Zn(M,U,0,R.sortObjects),y.finish(),P!==null&&P.updateLights(T.state.lightsArray),R.sortObjects===!0&&y.sort(ue,Ae),Rt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Rt&&fe.addToRenderList(y,M),this.info.autoReset===!0&&this.info.reset(),rt===!0&&N.beginShadows();let j=T.state.shadowsArray;if(re.render(j,M,U),rt===!0&&N.endShadows(),(X&&b.hasRenderPass())===!1){let de=y.opaque,Se=y.transmissive;if(T.setupLights(),U.isArrayCamera){let ve=U.cameras;if(Se.length>0)for(let be=0,Pe=ve.length;be<Pe;be++){let je=ve[be];cl(de,Se,M,je)}Rt&&fe.render(M);for(let be=0,Pe=ve.length;be<Pe;be++){let je=ve[be];ll(y,M,je,je.viewport)}}else Se.length>0&&cl(de,Se,M,U),Rt&&fe.render(M),ll(y,M,U)}O!==null&&ee===0&&(le.updateMultisampleRenderTarget(O),le.updateRenderTargetMipmap(O)),X&&b.end(R),M.isScene===!0&&M.onAfterRender(R,M,U),_e.resetDefaultState(),oe=-1,D=null,g.pop(),g.length>0?(T=g[g.length-1],le.setTextureUnits(T.state.textureUnits),rt===!0&&N.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,A.pop(),A.length>0?y=A[A.length-1]:y=null,P!==null&&P.renderEnd()};function Zn(M,U,Z,X){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)Z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let de=U.isArrayCamera?St:At;if(!M.frustumCulled||M.intersectsFrustum(de)){X&&Ye.setFromMatrixPosition(M.matrixWorld).applyMatrix4(vt);let Se=W.update(M),ve=M.material;ve.visible&&y.push(M,Se,ve,Z,Ye.z,null,U)}}else if(M.isMesh||M.isLine||M.isPoints){let de=U.isArrayCamera?St:At;if(!M.frustumCulled||M.intersectsFrustum(de)){let Se=W.update(M),ve=M.material;if(X&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ye.copy(M.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ye.copy(Se.boundingSphere.center)),Ye.applyMatrix4(M.matrixWorld).applyMatrix4(vt)),Array.isArray(ve)){let be=Se.groups;for(let Pe=0,je=be.length;Pe<je;Pe++){let Ze=be[Pe],Te=ve[Ze.materialIndex];Te&&Te.visible&&y.push(M,Se,Te,Z,Ye.z,Ze,U)}}else ve.visible&&y.push(M,Se,ve,Z,Ye.z,null,U)}}}let j=M.children;for(let de=0,Se=j.length;de<Se;de++)Zn(j[de],U,Z,X)}function ll(M,U,Z,X){let{opaque:j,transmissive:de,transparent:Se}=M;T.setupLightsView(Z),rt===!0&&N.setGlobalState(R.clippingPlanes,Z),X&&me.viewport(V.copy(X)),j.length>0&&Wa(j,U,Z),de.length>0&&Wa(de,U,Z),Se.length>0&&Wa(Se,U,Z),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function cl(M,U,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[X.id]===void 0){let Ze=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[X.id]=new xi(1,1,{generateMipmaps:!0,type:Ze?yi:ri,minFilter:$i,samples:Math.max(4,Mt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let j=T.state.transmissionRenderTarget[X.id],de=X.viewport||V;j.setSize(de.z*R.transmissionResolutionScale,de.w*R.transmissionResolutionScale);let Se=R.getRenderTarget(),ve=R.getActiveCubeFace(),be=R.getActiveMipmapLevel();R.setRenderTarget(j),R.getClearColor(C),z=R.getClearAlpha(),z<1&&R.setClearColor(16777215,.5),R.clear(),Rt&&fe.render(Z);let Pe=R.toneMapping;R.toneMapping=Li;let je=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),T.setupLightsView(X),rt===!0&&N.setGlobalState(R.clippingPlanes,X),Wa(M,Z,X),le.updateMultisampleRenderTarget(j),le.updateRenderTargetMipmap(j),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Te=0,it=U.length;Te<it;Te++){let bt=U[Te],{object:ct,geometry:ut,material:_t,group:we}=bt;if(_t.side===Pi&&ct.layers.test(X.layers)){let Wt=_t.side;_t.side=Qt,_t.needsUpdate=!0,hl(ct,Z,X,ut,_t,we),_t.side=Wt,_t.needsUpdate=!0,Ze=!0}}Ze===!0&&(le.updateMultisampleRenderTarget(j),le.updateRenderTargetMipmap(j))}R.setRenderTarget(Se,ve,be),R.setClearColor(C,z),je!==void 0&&(X.viewport=je),R.toneMapping=Pe}function Wa(M,U,Z){let X=U.isScene===!0?U.overrideMaterial:null;for(let j=0,de=M.length;j<de;j++){let Se=M[j],{object:ve,geometry:be,group:Pe}=Se,je=Se.material;je.allowOverride===!0&&X!==null&&(je=X),ve.layers.test(Z.layers)&&hl(ve,U,Z,be,je,Pe)}}function hl(M,U,Z,X,j,de){P!==null&&j.isNodeMaterial&&P.setObject(M,j),M.onBeforeRender(R,U,Z,X,j,de),M.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),j.onBeforeRender(R,U,Z,X,M,de),j.transparent===!0&&j.side===Pi&&j.forceSinglePass===!1?(j.side=Qt,j.needsUpdate=!0,R.renderBufferDirect(Z,U,X,j,M,de),j.side=pr,j.needsUpdate=!0,R.renderBufferDirect(Z,U,X,j,M,de),j.side=Pi):R.renderBufferDirect(Z,U,X,j,M,de),M.onAfterRender(R,U,Z,X,j,de)}function ul(M){let U=0;for(let Z of M)Z.texture!==null&&U++;return U}function ia(M,U,Z){U.isScene!==!0&&(U=nt);let X=$.get(M),j=T.state.lights,de=T.state.shadowsArray,Se=j.state.version,ve=ae.getParameters(M,j.state,de,U,Z,T.state.lightProbeGridArray),be=ae.getProgramCacheKey(ve),Pe=X.programs;X.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,X.fog=U.fog;let je=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;X.envMap=Ve.get(M.envMap||X.environment,je),X.envMapRotation=X.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Pe===void 0&&(M.addEventListener("dispose",Ee),Pe=new Map,X.programs=Pe,X.programVariants=new Map);let Ze=Pe.get(be);if(Ze!==void 0){if(X.currentProgram===Ze&&X.lightsStateVersion===Se)return pl(M,ve),Ze}else ve.uniforms=ae.getUniforms(M),P!==null&&M.isNodeMaterial&&P.build(M,Z,ve),M.onBeforeCompile(ve,R),Ze=ae.acquireProgram(ve,be),Pe.set(be,Ze),X.uniforms=ve.uniforms;let Te=X.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Te.clippingPlanes=N.uniform),pl(M,ve),X.needsLights=Lu(M),X.lightsStateVersion=Se,X.needsLights&&(Te.ambientLightColor.value=j.state.ambient,Te.lightProbe.value=j.state.probe,Te.sunLights.value=j.state.sun,Te.sunLightShadows.value=j.state.sunShadow,Te.directionalLights.value=j.state.directional,Te.directionalLightShadows.value=j.state.directionalShadow,Te.spotLights.value=j.state.spot,Te.spotLightShadows.value=j.state.spotShadow,Te.rectAreaLights.value=j.state.rectArea,Te.ltc_1.value=j.state.rectAreaLTC1,Te.ltc_2.value=j.state.rectAreaLTC2,Te.pointLights.value=j.state.point,Te.pointLightShadows.value=j.state.pointShadow,Te.hemisphereLights.value=j.state.hemi,Te.sunShadowMatrix.value=j.state.sunShadowMatrix,Te.sunShadowCascade.value=j.state.sunShadowCascade,Te.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Te.spotLightMatrix.value=j.state.spotLightMatrix,Te.spotLightMap.value=j.state.spotLightMap,Te.pointShadowMatrix.value=j.state.pointShadowMatrix),X.numLightProbeGrids=ul(T.state.lightProbeGridArray),X.currentProgram=Ze,X.uniformsList=null,Ze}function Cu(M,U,Z,X,j){let de=$.get(M),Se=de.currentProgram.id+","+X+","+j,ve=de.programVariants.get(Se);return ve===void 0?(ve=ia(M,U,Z),de.programVariants.set(Se,ve)):(de.currentProgram=ve,de.uniformsList=null,de.outputColorSpace=X,de.toneMapping=j),ve}function dl(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=Ln.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function pl(M,U){let Z=$.get(M);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function Pu(M,U,Z,X,j){U.isScene!==!0&&(U=nt),le.resetTextureUnits();let de=U.fog,Se=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?U.environment:null,ve=O===null?R.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:$e.workingColorSpace,be=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Pe=Ve.get(X.envMap||Se,be),je=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ze=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Te=!!Z.morphAttributes.position,it=!!Z.morphAttributes.normal,bt=!!Z.morphAttributes.color,ct=Li;X.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ct=R.toneMapping);let ut=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,_t=ut!==void 0?ut.length:0,we=$.get(X),Wt=T.state.lights;if(rt===!0&&(dt===!0||M!==D)){let pt=M===D&&X.id===oe;N.setState(X,M,pt)}let ar=!1,nr=!1;X.version===we.__version?we.needsLights&&we.lightsStateVersion!==Wt.state.version||j.isBatchedMesh&&we.batching===!1||!j.isBatchedMesh&&we.batching===!0||j.isBatchedMesh&&we.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&we.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&we.instancing===!1||!j.isInstancedMesh&&we.instancing===!0||j.isSkinnedMesh&&we.skinning===!1||!j.isSkinnedMesh&&we.skinning===!0||j.isInstancedMesh&&we.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&we.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&we.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&we.instancingMorph===!1&&j.morphTexture!==null||we.envMap!==Pe||X.fog===!0&&we.fog!==de||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==N.numPlanes||we.numIntersection!==N.numIntersection)||we.vertexAlphas!==je||we.vertexTangents!==Ze||we.morphTargets!==Te||we.morphNormals!==it||we.morphColors!==bt||we.morphTargetsCount!==_t||we.numLightProbeGrids!==ul(T.state.lightProbeGridArray)?ar=!0:(we.outputColorSpace!==ve||we.toneMapping!==ct)&&(nr=!0):(ar=!0,we.__version=X.version);let Ot=we.currentProgram;(ar===!0||nr===!0)&&(Ot=nr===!0?Cu(X,U,j,ve,ct):ia(X,U,j),P&&X.isNodeMaterial&&P.onUpdateProgram(X,Ot,we));let ja=!1,Bi=!1,sr=!1,Je=Ot.getUniforms(),Dt=we.uniforms;if(me.useProgram(Ot.program)&&(ja=!0,Bi=!0,sr=!0),X.id!==oe&&(oe=X.id,Bi=!0),ja||D!==M){me.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Je.setValue(H,"projectionMatrix",M.projectionMatrix),Je.setValue(H,"viewMatrix",M.matrixWorldInverse);let pt=Je.map.cameraPosition;pt!==void 0&&pt.setValue(H,We.setFromMatrixPosition(M.matrixWorld)),Mt.logarithmicDepthBuffer&&Je.setValue(H,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Je.setValue(H,"isOrthographic",M.isOrthographicCamera===!0),D!==M&&(D=M,Bi=!0,sr=!0)}if(we.needsLights&&(Wt.state.sunShadowMap.length>0&&Je.setValue(H,"sunShadowMap",Wt.state.sunShadowMap,le),Wt.state.directionalShadowMap.length>0&&Je.setValue(H,"directionalShadowMap",Wt.state.directionalShadowMap,le),Wt.state.spotShadowMap.length>0&&Je.setValue(H,"spotShadowMap",Wt.state.spotShadowMap,le),Wt.state.pointShadowMap.length>0&&Je.setValue(H,"pointShadowMap",Wt.state.pointShadowMap,le)),j.isSkinnedMesh){Je.setOptional(H,j,"bindMatrix"),Je.setOptional(H,j,"bindMatrixInverse");let pt=j.skeleton;pt&&(pt.boneTexture===null&&pt.computeBoneTexture(),Je.setValue(H,"boneTexture",pt.boneTexture,le))}j.isBatchedMesh&&(Je.setOptional(H,j,"batchingTexture"),Je.setValue(H,"batchingTexture",j._matricesTexture,le),Je.setOptional(H,j,"batchingIdTexture"),Je.setValue(H,"batchingIdTexture",j._indirectTexture,le),Je.setOptional(H,j,"batchingColorTexture"),j._colorsTexture!==null&&Je.setValue(H,"batchingColorTexture",j._colorsTexture,le));let li=Z.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&L.update(j,Z,Ot),(Bi||we.receiveShadow!==j.receiveShadow)&&(we.receiveShadow=j.receiveShadow,Je.setValue(H,"receiveShadow",j.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&U.environment!==null&&(Dt.envMapIntensity.value=U.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=jv()),Bi){if(Je.setValue(H,"toneMappingExposure",R.toneMappingExposure),we.needsLights&&Iu(Dt,sr),de&&X.fog===!0&&Q.refreshFogUniforms(Dt,de),Q.refreshMaterialUniforms(Dt,X,Me,xe,T.state.transmissionRenderTarget[M.id]),we.needsLights&&we.numLightProbeGrids>0){let pt=E,jt=0;for(let Ei of T.state.lightProbeGridArray)Ei.texture!==null&&(pt.textures[jt]=Ei.texture,pt.min[jt]=Ei.boundingBox.min,pt.max[jt]=Ei.boundingBox.max,pt.resolution[jt]=Ei.resolution,jt++);for(let Ei in pt)pt[Ei].length=jt;Dt.probesSH.value=pt.textures,Dt.probesMin.value=pt.min,Dt.probesMax.value=pt.max,Dt.probesResolution.value=pt.resolution}Ln.upload(H,dl(we),Dt,le)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ln.upload(H,dl(we),Dt,le),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Je.setValue(H,"center",j.center),Je.setValue(H,"modelViewMatrix",j.modelViewMatrix),Je.setValue(H,"normalMatrix",j.normalMatrix),Je.setValue(H,"modelMatrix",j.matrixWorld),X.uniformsGroups!==void 0){let pt=X.uniformsGroups;for(let jt=0,Ei=pt.length;jt<Ei;jt++){let ml=pt[jt];ge.update(ml,Ot),ge.bind(ml,Ot)}}return Ot}function Iu(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.sunLights.needsUpdate=U,M.sunLightShadows.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Lu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(M,U,Z){let X=$.get(M);X.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),$.get(M.texture).__webglTexture=U,$.get(M.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let Z=$.get(M);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,Z=0){O=M,q=U,ee=Z;let X=null,j=!1,de=!1;if(M){let Se=$.get(M);if(Se.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(H.FRAMEBUFFER,Se.__webglFramebuffer),V.copy(M.viewport),J.copy(M.scissor),G=M.scissorTest,me.viewport(V),me.scissor(J),me.setScissorTest(G),oe=-1;return}else if(Se.__webglFramebuffer===void 0)le.setupRenderTarget(M);else if(Se.__hasExternalTextures)le.rebindTextures(M,$.get(M.texture).__webglTexture,$.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Pe=M.depthTexture;if(Se.__boundDepthTexture!==Pe){if(Pe!==null&&$.has(Pe)&&(M.width!==Pe.image.width||M.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(M)}}let ve=M.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(de=!0);let be=$.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(be[U])?X=be[U][Z]:X=be[U],j=!0):M.samples>0&&le.useMultisampledRTT(M)===!1?X=$.get(M).__webglMultisampledFramebuffer:Array.isArray(be)?X=be[Z]:X=be,V.copy(M.viewport),J.copy(M.scissor),G=M.scissorTest}else V.copy(He).multiplyScalar(Me).floor(),J.copy(Re).multiplyScalar(Me).floor(),G=et;if(Z!==0&&(X=F),me.bindFramebuffer(H.FRAMEBUFFER,X)&&me.drawBuffers(M,X),me.viewport(V),me.scissor(J),me.setScissorTest(G),j){let Se=$.get(M.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+U,Se.__webglTexture,Z)}else if(de){let Se=U;for(let ve=0;ve<M.textures.length;ve++){let be=$.get(M.textures[ve]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ve,be.__webglTexture,Z,Se)}}else if(M!==null&&Z!==0){let Se=$.get(M.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Se.__webglTexture,Z)}oe=-1};function fl(M){let U=$.get(M);return(U.__readFormat!==M.format||U.__readType!==M.type)&&(U.__readFormat=M.format,U.__readType=M.type,U.__formatReadable=Mt.textureFormatReadable(M.format),U.__typeReadable=Mt.textureTypeReadable(M.type)),U}this.readRenderTargetPixels=function(M,U,Z,X,j,de,Se,ve=0){if(!(M&&M.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=$.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Se!==void 0&&(be=be[Se],Array.isArray(be)&&(be=be[0])),be){me.bindFramebuffer(H.FRAMEBUFFER,be);try{let Pe=M.textures[ve],je=Pe.format,Ze=Pe.type;M.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ve);let Te=fl(Pe);if(Te.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-X&&Z>=0&&Z<=M.height-j&&H.readPixels(U,Z,X,j,ce.convert(je),ce.convert(Ze),de)}finally{let Pe=O!==null?$.get(O).__webglFramebuffer:null;me.bindFramebuffer(H.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(M,U,Z,X,j,de,Se,ve=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=$.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Se!==void 0&&(be=be[Se],Array.isArray(be)&&(be=be[0])),be)if(U>=0&&U<=M.width-X&&Z>=0&&Z<=M.height-j){me.bindFramebuffer(H.FRAMEBUFFER,be);let Pe=M.textures[ve],je=Pe.format,Ze=Pe.type;M.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ve);let Te=fl(Pe);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,it),H.bufferData(H.PIXEL_PACK_BUFFER,de.byteLength,H.STREAM_READ),H.readPixels(U,Z,X,j,ce.convert(je),ce.convert(Ze),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let bt=O!==null?$.get(O).__webglFramebuffer:null;me.bindFramebuffer(H.FRAMEBUFFER,bt);let ct=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await yd(H,ct,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,it),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,de),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(it),H.deleteSync(ct),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,Z=0){let X=Math.pow(2,-Z),j=Math.floor(M.image.width*X),de=Math.floor(M.image.height*X),Se=U!==null?U.x:0,ve=U!==null?U.y:0;le.setTexture2D(M,0),H.copyTexSubImage2D(H.TEXTURE_2D,Z,0,0,Se,ve,j,de),me.unbindTexture()},this.copyTextureToTexture=function(M,U,Z=null,X=null,j=0,de=0){let Se,ve,be,Pe,je,Ze,Te,it,bt,ct=M.isCompressedTexture?M.mipmaps[de]:M.image;if(Z!==null)Se=Z.max.x-Z.min.x,ve=Z.max.y-Z.min.y,be=Z.isBox3?Z.max.z-Z.min.z:1,Pe=Z.min.x,je=Z.min.y,Ze=Z.isBox3?Z.min.z:0;else{let Je=Math.pow(2,-j);Se=Math.floor(ct.width*Je),ve=Math.floor(ct.height*Je),M.isDataArrayTexture?be=ct.depth:M.isData3DTexture?be=Math.floor(ct.depth*Je):be=1,Pe=0,je=0,Ze=0}X!==null?(Te=X.x,it=X.y,bt=X.z):(Te=0,it=0,bt=0);let ut=ce.convert(U.format),_t=ce.convert(U.type),we;U.isData3DTexture?(le.setTexture3D(U,0),we=H.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(le.setTexture2DArray(U,0),we=H.TEXTURE_2D_ARRAY):(le.setTexture2D(U,0),we=H.TEXTURE_2D),me.activeTexture(H.TEXTURE0),me.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,U.flipY),me.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),me.pixelStorei(H.UNPACK_ALIGNMENT,U.unpackAlignment);let Wt=me.getParameter(H.UNPACK_ROW_LENGTH),ar=me.getParameter(H.UNPACK_IMAGE_HEIGHT),nr=me.getParameter(H.UNPACK_SKIP_PIXELS),Ot=me.getParameter(H.UNPACK_SKIP_ROWS),ja=me.getParameter(H.UNPACK_SKIP_IMAGES);me.pixelStorei(H.UNPACK_ROW_LENGTH,ct.width),me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ct.height),me.pixelStorei(H.UNPACK_SKIP_PIXELS,Pe),me.pixelStorei(H.UNPACK_SKIP_ROWS,je),me.pixelStorei(H.UNPACK_SKIP_IMAGES,Ze);let Bi=M.isDataArrayTexture||M.isData3DTexture,sr=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let Je=$.get(M),Dt=$.get(U),li=$.get(Je.__renderTarget),pt=$.get(Dt.__renderTarget);me.bindFramebuffer(H.READ_FRAMEBUFFER,li.__webglFramebuffer),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let jt=0;jt<be;jt++)Bi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$.get(M).__webglTexture,j,Ze+jt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$.get(U).__webglTexture,de,bt+jt)),H.blitFramebuffer(Pe,je,Pe+Se,je+ve,Te,it,Te+Se,it+ve,H.DEPTH_BUFFER_BIT,H.NEAREST);me.bindFramebuffer(H.READ_FRAMEBUFFER,null),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(j!==0||M.isRenderTargetTexture||$.has(M)){let Je=$.get(M),Dt=$.get(U);me.bindFramebuffer(H.READ_FRAMEBUFFER,Y),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,I);for(let li=0;li<be;li++)Bi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Je.__webglTexture,j,Ze+li):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Je.__webglTexture,j),sr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Dt.__webglTexture,de,bt+li):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Dt.__webglTexture,de),j!==0?H.blitFramebuffer(Pe,je,Pe+Se,je+ve,Te,it,Te+Se,it+ve,H.COLOR_BUFFER_BIT,H.NEAREST):sr?H.copyTexSubImage3D(we,de,Te,it,bt+li,Pe,je,Se,ve):H.copyTexSubImage2D(we,de,Te,it,Pe,je,Se,ve);me.bindFramebuffer(H.READ_FRAMEBUFFER,null),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else sr?M.isDataTexture||M.isData3DTexture?H.texSubImage3D(we,de,Te,it,bt,Se,ve,be,ut,_t,ct.data):U.isCompressedArrayTexture?H.compressedTexSubImage3D(we,de,Te,it,bt,Se,ve,be,ut,ct.data):H.texSubImage3D(we,de,Te,it,bt,Se,ve,be,ut,_t,ct):M.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,de,Te,it,Se,ve,ut,_t,ct.data):M.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,de,Te,it,ct.width,ct.height,ut,ct.data):H.texSubImage2D(H.TEXTURE_2D,de,Te,it,Se,ve,ut,_t,ct);me.pixelStorei(H.UNPACK_ROW_LENGTH,Wt),me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ar),me.pixelStorei(H.UNPACK_SKIP_PIXELS,nr),me.pixelStorei(H.UNPACK_SKIP_ROWS,Ot),me.pixelStorei(H.UNPACK_SKIP_IMAGES,ja),de===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&H.generateMipmap(we),me.unbindTexture()},this.initRenderTarget=function(M){$.get(M).__webglFramebuffer===void 0&&le.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?le.setTextureCube(M,0):M.isData3DTexture?le.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?le.setTexture2DArray(M,0):le.setTexture2D(M,0),me.unbindTexture()},this.resetState=function(){q=0,ee=0,O=null,me.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};st=(e,t,i,r)=>{let a=new Ct(e,t);return a.position.set(...r),a.castShadow=!0,a.receiveShadow=!0,i.add(a),a};a1=[{id:"al-shehri",name:"AL-SHEHRI",nameAr:"\u0627\u0644\u0634\u0647\u0631\u064A",price:0,height:2.08,build:"thin",skin:"#d7a67e",hair:"#111419",glasses:!0,description:"Extremely tall, brilliantly curious, and never without his glasses.",descriptionAr:"\u0637\u0648\u064A\u0644 \u062C\u062F\u0627\u064B\u060C \u0641\u0636\u0648\u0644\u064A \u0648\u0630\u0643\u064A\u060C \u0648\u0644\u0627 \u064A\u0641\u0627\u0631\u0642 \u0646\u0638\u0627\u0631\u062A\u0647 \u0623\u0628\u062F\u0627\u064B.",ability:"Balanced engineer \xB7 standard movement",abilityAr:"\u0645\u0647\u0646\u062F\u0633 \u0645\u062A\u0648\u0627\u0632\u0646 \xB7 \u062D\u0631\u0643\u0629 \u0642\u064A\u0627\u0633\u064A\u0629"},{id:"amjad",name:"ENG. AMJAD",nameAr:"\u0645. \u0623\u0645\u062C\u062F",price:500,height:1.58,build:"thin",skin:"#a96f45",hair:"#111214",hairUp:!0,description:"Compact, quick, and precise. Black upward-styled hair and a sharp field suit.",descriptionAr:"\u0633\u0631\u064A\u0639 \u0648\u062F\u0642\u064A\u0642\u060C \u0628\u0634\u0639\u0631 \u0623\u0633\u0648\u062F \u0645\u0631\u0641\u0648\u0639 \u0648\u0628\u062F\u0644\u0629 \u0645\u064A\u062F\u0627\u0646\u064A\u0629 \u0623\u0646\u064A\u0642\u0629.",ability:"Standard abilities \xB7 agile step animation",abilityAr:"\u0642\u062F\u0631\u0627\u062A \u0642\u064A\u0627\u0633\u064A\u0629 \xB7 \u062D\u0631\u0643\u0629 \u062E\u0641\u064A\u0641\u0629"},{id:"hashim",name:"ENG. HASHIM",nameAr:"\u0645. \u0647\u0627\u0634\u0645",price:500,height:1.9,build:"muscular",skin:"#efc5a4",hair:"#6b3e25",description:"Tall and athletic with fair skin and swept brown hair.",descriptionAr:"\u0637\u0648\u064A\u0644 \u0648\u0631\u064A\u0627\u0636\u064A\u060C \u0628\u0628\u0634\u0631\u0629 \u0641\u0627\u062A\u062D\u0629 \u0648\u0634\u0639\u0631 \u0628\u0646\u064A.",ability:"Standard abilities \xB7 steady sprint",abilityAr:"\u0642\u062F\u0631\u0627\u062A \u0642\u064A\u0627\u0633\u064A\u0629 \xB7 \u0639\u062F\u0648 \u062B\u0627\u0628\u062A"},{id:"ibrahim",name:"ENG. IBRAHIM",nameAr:"\u0645. \u0625\u0628\u0631\u0627\u0647\u064A\u0645",price:700,height:1.78,build:"rectangular",skin:"#c58d65",hair:"#141414",beard:!0,description:"A broad, rectangular silhouette, black hair, and his signature beard.",descriptionAr:"\u062C\u0633\u0645 \u0645\u0633\u062A\u0637\u064A\u0644 \u0639\u0631\u064A\u0636\u060C \u0634\u0639\u0631 \u0623\u0633\u0648\u062F \u0648\u0644\u062D\u064A\u0629 \u0645\u0645\u064A\u0632\u0629.",ability:"Golden insight: one free mastery-safe hint per mission attempt",abilityAr:"\u0628\u0635\u064A\u0631\u0629 \u0630\u0647\u0628\u064A\u0629: \u062A\u0644\u0645\u064A\u062D \u0645\u062C\u0627\u0646\u064A \u0648\u0627\u062D\u062F \u0644\u0643\u0644 \u0645\u062D\u0627\u0648\u0644\u0629 \u062F\u0648\u0646 \u0641\u0642\u062F\u0627\u0646 \u0646\u062C\u0645\u0629 \u0627\u0644\u0625\u062A\u0642\u0627\u0646"}],Ro={reflex:{tier:1,name:"REACTOR \xB7 Simple Reflex",color:16737380,description:"A reactive rolling sphere with one optical sensor."},model:{tier:2,name:"RECALL \xB7 Model-Based",color:10852607,description:"A tracked robot with a memory pack and scanning head."},goal:{tier:3,name:"PATHFINDER \xB7 Goal-Based",color:16761934,description:"A biped with a route projector and articulated arms."},utility:{tier:4,name:"OPTIMUS \xB7 Utility-Based",color:5563070,description:"An armored decision robot with battery modules, radar and utility display."}};qt=3.5;});var gl={seed:301,models:{refrigeration:{power:!1,ranges:[[20,60],[5,20],[0,0]],bounds:[[20,5],[60,20]],estimators:[{name:"Polynomial Regression",mae:.4124739719563858,kind:"polynomial",mean:[40,12.5],scale:[13.693063937629153,5.863019699779287],coef:[1.5220683786144804,-2.3015368797989897,.07070364187463352,-.8314487465675612,1.0671502155754558],intercept:3.162001278750518},{name:"Linear Regression",mae:1.0750127032520327,kind:"linear",mean:[40,12.5],scale:[13.693063937629153,5.863019699779287],coef:[1.3745247870318293,-2.375893399681901],intercept:4.364583333333334},{name:"Decision Tree",mae:1.0208333333333335,kind:"tree",left:[1,2,3,-1,-1,6,-1,-1,9,10,-1,-1,13,-1,-1],right:[8,5,4,-1,-1,7,-1,-1,12,11,-1,-1,14,-1,-1],feature:[1,0,0,-2,-2,0,-2,-2,0,0,-2,-2,1,-2,-2],threshold:[7.5,35,25,-2,-2,45,-2,-2,35,25,-2,-2,12.5,-2,-2],value:[4.364583333333334,8,5,4,6,10,8,11,2.712121212121212,1.4583333333333333,1.1666666666666665,1.75,3.4285714285714284,4.5,3]}],checks:[{point:[20,5],predictions:[4.226617499735017,5.396214430894308,4]},{point:[20,10],predictions:[1.7472929125081618,3.370045731707317,1.1666666666666665]},{point:[20,15],predictions:[.8201868206637863,1.3438770325203255,1.1666666666666665]},{point:[20,20],predictions:[1.4452992242018914,-.6822916666666661,1.1666666666666665]},{point:[30,5],predictions:[6.001791618371612,6.400025406504065,6]},{point:[30,10],predictions:[3.0046414540829414,4.373856707317073,1.75]},{point:[30,15],predictions:[1.5597097851767516,2.3476880081300817,1.75]},{point:[30,20],predictions:[1.6669966116530428,.3215193089430901,1.75]},{point:[40,5],predictions:[7.852382955007815,7.403836382113822,8]},{point:[40,10],predictions:[4.33740721365733,5.3776676829268295,4.5]},{point:[40,15],predictions:[2.374649967689326,3.3514989837398383,3]},{point:[40,20],predictions:[1.9641112171038027,1.3253302845528467,3]},{point:[50,5],predictions:[9.778391509643626,8.407647357723578,11]},{point:[50,10],predictions:[5.745590191231328,6.381478658536587,4.5]},{point:[50,15],predictions:[3.2650073682015095,4.3553099593495945,3]},{point:[50,20],predictions:[2.336643040554172,2.329141260162603,3]},{point:[60,5],predictions:[11.779817282279048,9.411458333333334,11]},{point:[60,10],predictions:[7.229190386804935,7.385289634146343,4.5]},{point:[60,15],predictions:[4.230781986713302,5.359120934959351,3]},{point:[60,20],predictions:[2.78459208200415,3.3329522357723596,3]},{point:[35,12],predictions:[2.793793179199448,4.065294715447155,1.75]}]},heat_pump:{power:!1,ranges:[[20,60],[5,20],[0,0]],bounds:[[20,5],[60,20]],estimators:[{name:"Polynomial Regression",mae:.4124739719563858,kind:"polynomial",mean:[40,12.5],scale:[13.693063937629153,5.863019699779287],coef:[1.5220683786144804,-2.3015368797989897,.07070364187463352,-.8314487465675612,1.0671502155754558],intercept:3.162001278750518},{name:"Linear Regression",mae:1.0750127032520327,kind:"linear",mean:[40,12.5],scale:[13.693063937629153,5.863019699779287],coef:[1.3745247870318293,-2.375893399681901],intercept:4.364583333333334},{name:"Decision Tree",mae:1.0208333333333335,kind:"tree",left:[1,2,3,-1,-1,6,-1,-1,9,10,-1,-1,13,-1,-1],right:[8,5,4,-1,-1,7,-1,-1,12,11,-1,-1,14,-1,-1],feature:[1,0,0,-2,-2,0,-2,-2,0,0,-2,-2,1,-2,-2],threshold:[7.5,35,25,-2,-2,45,-2,-2,35,25,-2,-2,12.5,-2,-2],value:[4.364583333333334,8,5,4,6,10,8,11,2.712121212121212,1.4583333333333333,1.1666666666666665,1.75,3.4285714285714284,4.5,3]}],checks:[{point:[20,5],predictions:[4.226617499735017,5.396214430894308,4]},{point:[20,10],predictions:[1.7472929125081618,3.370045731707317,1.1666666666666665]},{point:[20,15],predictions:[.8201868206637863,1.3438770325203255,1.1666666666666665]},{point:[20,20],predictions:[1.4452992242018914,-.6822916666666661,1.1666666666666665]},{point:[30,5],predictions:[6.001791618371612,6.400025406504065,6]},{point:[30,10],predictions:[3.0046414540829414,4.373856707317073,1.75]},{point:[30,15],predictions:[1.5597097851767516,2.3476880081300817,1.75]},{point:[30,20],predictions:[1.6669966116530428,.3215193089430901,1.75]},{point:[40,5],predictions:[7.852382955007815,7.403836382113822,8]},{point:[40,10],predictions:[4.33740721365733,5.3776676829268295,4.5]},{point:[40,15],predictions:[2.374649967689326,3.3514989837398383,3]},{point:[40,20],predictions:[1.9641112171038027,1.3253302845528467,3]},{point:[50,5],predictions:[9.778391509643626,8.407647357723578,11]},{point:[50,10],predictions:[5.745590191231328,6.381478658536587,4.5]},{point:[50,15],predictions:[3.2650073682015095,4.3553099593495945,3]},{point:[50,20],predictions:[2.336643040554172,2.329141260162603,3]},{point:[60,5],predictions:[11.779817282279048,9.411458333333334,11]},{point:[60,10],predictions:[7.229190386804935,7.385289634146343,4.5]},{point:[60,15],predictions:[4.230781986713302,5.359120934959351,3]},{point:[60,20],predictions:[2.78459208200415,3.3329522357723596,3]},{point:[35,12],predictions:[2.793793179199448,4.065294715447155,1.75]}]},rankine:{power:!0,ranges:[[100,300],[5,20],[40,100]],bounds:[[100,20],[300,95]],estimators:[{name:"Polynomial Regression",mae:.018736244679860153,kind:"polynomial",mean:[200,56.25],scale:[68.46531968814577,22.465250944514285],coef:[-.12412790233524706,.12218463574552413,.04687555914565027,-.04929642361790979,-.0035496516880759916],intercept:.28120945879925097},{name:"Linear Regression",mae:.05421609876030198,kind:"linear",mean:[200,56.25],scale:[68.46531968814577,22.465250944514285],coef:[-.127307845569579,.13338266262184317],intercept:.3285416666666667},{name:"Decision Tree",mae:.09562499999999999,kind:"tree",left:[1,2,-1,4,-1,-1,7,8,-1,-1,11,-1,-1],right:[6,3,-1,5,-1,-1,10,9,-1,-1,12,-1,-1],feature:[1,0,-2,1,-2,-2,0,0,-2,-2,0,-2,-2],threshold:[62.5,125,-2,37.5,-2,-2,175,125,-2,-2,250,-2,-2],value:[.3285416666666666,.18312499999999998,.35,.15928571428571425,.12374999999999997,.20666666666666667,.47395833333333337,.6208333333333333,.7250000000000001,.5166666666666666,.3270833333333333,.4125,.24166666666666659]}],checks:[{point:[100,35],predictions:[.37565285131232035,.38831930881640003,.35]},{point:[100,50],predictions:[.5082121394505101,.47737862732876246,.35]},{point:[100,65],predictions:[.6376064130804466,.5664379458411248,.7250000000000001]},{point:[100,80],predictions:[.7638356722021296,.6554972643534872,.7250000000000001]},{point:[150,20],predictions:[.1323688071424536,.2062874852829143,.12374999999999997]},{point:[150,55],predictions:[.38804728501131347,.41409256181175985,.20666666666666667]},{point:[150,70],predictions:[.4923487513461166,.5031518803241223,.5166666666666666]},{point:[150,85],predictions:[.5934852031726663,.5922111988364847,.5166666666666666]},{point:[200,25],predictions:[.10437756289586739,.1430014197659117,.12374999999999997]},{point:[200,40],predictions:[.19097125578812885,.2320607382782741,.20666666666666667]},{point:[200,75],predictions:[.380714816115753,.43986581480711967,.4125]},{point:[200,90],predictions:[.4567584606471693,.528925133319482,.4125]},{point:[250,30],predictions:[.11001004515324744,.0797153542489091,.12374999999999997]},{point:[250,45],predictions:[.17151093075037566,.1687746727612715,.20666666666666667]},{point:[250,60],predictions:[.22984680183925033,.2578339912736339,.20666666666666667]},{point:[250,95],predictions:[.3536554446256387,.46563906780247943,.4125]},{point:[300,35],predictions:[.14926625391459383,.01642928873190652,.12374999999999997]},{point:[300,50],predictions:[.18567433221658877,.10548860724426892,.20666666666666667]},{point:[300,65],predictions:[.2189173960103302,.19454792575663132,.24166666666666659]},{point:[300,80],predictions:[.24899544529581813,.2836072442689937,.24166666666666659]},{point:[175,45],predictions:[.26169348357531175,.3082334302929566,.20666666666666667]}]},brayton:{power:!0,ranges:[[100,300],[5,20],[40,100]],bounds:[[100,20],[300,95]],estimators:[{name:"Polynomial Regression",mae:.018736244679860153,kind:"polynomial",mean:[200,56.25],scale:[68.46531968814577,22.465250944514285],coef:[-.12412790233524706,.12218463574552413,.04687555914565027,-.04929642361790979,-.0035496516880759916],intercept:.28120945879925097},{name:"Linear Regression",mae:.05421609876030198,kind:"linear",mean:[200,56.25],scale:[68.46531968814577,22.465250944514285],coef:[-.127307845569579,.13338266262184317],intercept:.3285416666666667},{name:"Decision Tree",mae:.09562499999999999,kind:"tree",left:[1,2,-1,4,-1,-1,7,8,-1,-1,11,-1,-1],right:[6,3,-1,5,-1,-1,10,9,-1,-1,12,-1,-1],feature:[1,0,-2,1,-2,-2,0,0,-2,-2,0,-2,-2],threshold:[62.5,125,-2,37.5,-2,-2,175,125,-2,-2,250,-2,-2],value:[.3285416666666666,.18312499999999998,.35,.15928571428571425,.12374999999999997,.20666666666666667,.47395833333333337,.6208333333333333,.7250000000000001,.5166666666666666,.3270833333333333,.4125,.24166666666666659]}],checks:[{point:[100,35],predictions:[.37565285131232035,.38831930881640003,.35]},{point:[100,50],predictions:[.5082121394505101,.47737862732876246,.35]},{point:[100,65],predictions:[.6376064130804466,.5664379458411248,.7250000000000001]},{point:[100,80],predictions:[.7638356722021296,.6554972643534872,.7250000000000001]},{point:[150,20],predictions:[.1323688071424536,.2062874852829143,.12374999999999997]},{point:[150,55],predictions:[.38804728501131347,.41409256181175985,.20666666666666667]},{point:[150,70],predictions:[.4923487513461166,.5031518803241223,.5166666666666666]},{point:[150,85],predictions:[.5934852031726663,.5922111988364847,.5166666666666666]},{point:[200,25],predictions:[.10437756289586739,.1430014197659117,.12374999999999997]},{point:[200,40],predictions:[.19097125578812885,.2320607382782741,.20666666666666667]},{point:[200,75],predictions:[.380714816115753,.43986581480711967,.4125]},{point:[200,90],predictions:[.4567584606471693,.528925133319482,.4125]},{point:[250,30],predictions:[.11001004515324744,.0797153542489091,.12374999999999997]},{point:[250,45],predictions:[.17151093075037566,.1687746727612715,.20666666666666667]},{point:[250,60],predictions:[.22984680183925033,.2578339912736339,.20666666666666667]},{point:[250,95],predictions:[.3536554446256387,.46563906780247943,.4125]},{point:[300,35],predictions:[.14926625391459383,.01642928873190652,.12374999999999997]},{point:[300,50],predictions:[.18567433221658877,.10548860724426892,.20666666666666667]},{point:[300,65],predictions:[.2189173960103302,.19454792575663132,.24166666666666659]},{point:[300,80],predictions:[.24899544529581813,.2836072442689937,.24166666666666659]},{point:[175,45],predictions:[.26169348357531175,.3082334302929566,.20666666666666667]}]},otto:{power:!0,ranges:[[100,300],[5,20],[40,100]],bounds:[[100,20],[300,95]],estimators:[{name:"Polynomial Regression",mae:.018736244679860153,kind:"polynomial",mean:[200,56.25],scale:[68.46531968814577,22.465250944514285],coef:[-.12412790233524706,.12218463574552413,.04687555914565027,-.04929642361790979,-.0035496516880759916],intercept:.28120945879925097},{name:"Linear Regression",mae:.05421609876030198,kind:"linear",mean:[200,56.25],scale:[68.46531968814577,22.465250944514285],coef:[-.127307845569579,.13338266262184317],intercept:.3285416666666667},{name:"Decision Tree",mae:.09562499999999999,kind:"tree",left:[1,2,-1,4,-1,-1,7,8,-1,-1,11,-1,-1],right:[6,3,-1,5,-1,-1,10,9,-1,-1,12,-1,-1],feature:[1,0,-2,1,-2,-2,0,0,-2,-2,0,-2,-2],threshold:[62.5,125,-2,37.5,-2,-2,175,125,-2,-2,250,-2,-2],value:[.3285416666666666,.18312499999999998,.35,.15928571428571425,.12374999999999997,.20666666666666667,.47395833333333337,.6208333333333333,.7250000000000001,.5166666666666666,.3270833333333333,.4125,.24166666666666659]}],checks:[{point:[100,35],predictions:[.37565285131232035,.38831930881640003,.35]},{point:[100,50],predictions:[.5082121394505101,.47737862732876246,.35]},{point:[100,65],predictions:[.6376064130804466,.5664379458411248,.7250000000000001]},{point:[100,80],predictions:[.7638356722021296,.6554972643534872,.7250000000000001]},{point:[150,20],predictions:[.1323688071424536,.2062874852829143,.12374999999999997]},{point:[150,55],predictions:[.38804728501131347,.41409256181175985,.20666666666666667]},{point:[150,70],predictions:[.4923487513461166,.5031518803241223,.5166666666666666]},{point:[150,85],predictions:[.5934852031726663,.5922111988364847,.5166666666666666]},{point:[200,25],predictions:[.10437756289586739,.1430014197659117,.12374999999999997]},{point:[200,40],predictions:[.19097125578812885,.2320607382782741,.20666666666666667]},{point:[200,75],predictions:[.380714816115753,.43986581480711967,.4125]},{point:[200,90],predictions:[.4567584606471693,.528925133319482,.4125]},{point:[250,30],predictions:[.11001004515324744,.0797153542489091,.12374999999999997]},{point:[250,45],predictions:[.17151093075037566,.1687746727612715,.20666666666666667]},{point:[250,60],predictions:[.22984680183925033,.2578339912736339,.20666666666666667]},{point:[250,95],predictions:[.3536554446256387,.46563906780247943,.4125]},{point:[300,35],predictions:[.14926625391459383,.01642928873190652,.12374999999999997]},{point:[300,50],predictions:[.18567433221658877,.10548860724426892,.20666666666666667]},{point:[300,65],predictions:[.2189173960103302,.19454792575663132,.24166666666666659]},{point:[300,80],predictions:[.24899544529581813,.2836072442689937,.24166666666666659]},{point:[175,45],predictions:[.26169348357531175,.3082334302929566,.20666666666666667]}]},diesel:{power:!0,ranges:[[100,300],[5,20],[40,100]],bounds:[[100,20],[300,95]],estimators:[{name:"Polynomial Regression",mae:.018736244679860153,kind:"polynomial",mean:[200,56.25],scale:[68.46531968814577,22.465250944514285],coef:[-.12412790233524706,.12218463574552413,.04687555914565027,-.04929642361790979,-.0035496516880759916],intercept:.28120945879925097},{name:"Linear Regression",mae:.05421609876030198,kind:"linear",mean:[200,56.25],scale:[68.46531968814577,22.465250944514285],coef:[-.127307845569579,.13338266262184317],intercept:.3285416666666667},{name:"Decision Tree",mae:.09562499999999999,kind:"tree",left:[1,2,-1,4,-1,-1,7,8,-1,-1,11,-1,-1],right:[6,3,-1,5,-1,-1,10,9,-1,-1,12,-1,-1],feature:[1,0,-2,1,-2,-2,0,0,-2,-2,0,-2,-2],threshold:[62.5,125,-2,37.5,-2,-2,175,125,-2,-2,250,-2,-2],value:[.3285416666666666,.18312499999999998,.35,.15928571428571425,.12374999999999997,.20666666666666667,.47395833333333337,.6208333333333333,.7250000000000001,.5166666666666666,.3270833333333333,.4125,.24166666666666659]}],checks:[{point:[100,35],predictions:[.37565285131232035,.38831930881640003,.35]},{point:[100,50],predictions:[.5082121394505101,.47737862732876246,.35]},{point:[100,65],predictions:[.6376064130804466,.5664379458411248,.7250000000000001]},{point:[100,80],predictions:[.7638356722021296,.6554972643534872,.7250000000000001]},{point:[150,20],predictions:[.1323688071424536,.2062874852829143,.12374999999999997]},{point:[150,55],predictions:[.38804728501131347,.41409256181175985,.20666666666666667]},{point:[150,70],predictions:[.4923487513461166,.5031518803241223,.5166666666666666]},{point:[150,85],predictions:[.5934852031726663,.5922111988364847,.5166666666666666]},{point:[200,25],predictions:[.10437756289586739,.1430014197659117,.12374999999999997]},{point:[200,40],predictions:[.19097125578812885,.2320607382782741,.20666666666666667]},{point:[200,75],predictions:[.380714816115753,.43986581480711967,.4125]},{point:[200,90],predictions:[.4567584606471693,.528925133319482,.4125]},{point:[250,30],predictions:[.11001004515324744,.0797153542489091,.12374999999999997]},{point:[250,45],predictions:[.17151093075037566,.1687746727612715,.20666666666666667]},{point:[250,60],predictions:[.22984680183925033,.2578339912736339,.20666666666666667]},{point:[250,95],predictions:[.3536554446256387,.46563906780247943,.4125]},{point:[300,35],predictions:[.14926625391459383,.01642928873190652,.12374999999999997]},{point:[300,50],predictions:[.18567433221658877,.10548860724426892,.20666666666666667]},{point:[300,65],predictions:[.2189173960103302,.19454792575663132,.24166666666666659]},{point:[300,80],predictions:[.24899544529581813,.2836072442689937,.24166666666666659]},{point:[175,45],predictions:[.26169348357531175,.3082334302929566,.20666666666666667]}]}}};var vl="https://colab.research.google.com/drive/1LRsSCTlzT7kSg3sop93it0ViWWMBxk6x?usp=sharing",_l=e=>({cooling:"refrigeration",heating:"heat_pump"})[e]||e,Jn=e=>gl.models[_l(e)];function Fu(e,t){if(e.kind==="tree"){let n=0;for(;e.left[n]!==-1;)n=Math.fround(t[e.feature[n]])<=e.threshold[n]?e.left[n]:e.right[n];return e.value[n]}let[i,r]=t.map((n,s)=>(n-e.mean[s])/e.scale[s]),a=e.kind==="polynomial"?[i,r,i*i,i*r,r*r]:[i,r];return e.intercept+a.reduce((n,s,o)=>n+s*e.coef[o],0)}function xl(e,t){let i=Jn(e),{heat:r,workIn:a,workOut:n}=t;if(!i)throw Error("Select a cycle.");if(![r,a,n].every((h,d)=>Number.isFinite(h)&&h>=i.ranges[d][0]&&h<=i.ranges[d][1]))throw Error("Keep the sliders within the dataset limits.");let s=i.power?n-a:a-n;if(s<=0||r<=0||i.power&&s>=r||_l(e)==="heat_pump"&&r<s)throw Error("Choose a valid heat and work balance.");let o=[r,s],l=i.power?s/r:r/s,c=o.every((h,d)=>h>=i.bounds[0][d]&&h<=i.bounds[1][d]);return{power:i.power,reference:l,inside:c,results:c?i.estimators.map(h=>{let d=Fu(h,o);return{name:h.name,prediction:d,error:Math.abs(d-l),mae:h.mae}}):[]}}var Qn={},Xa=e=>Number(e).toFixed(3);function Sl(e){let t=Jn(e),i=t.power,r=Qn[e]||{heat:i?200:30,workIn:i?10:12,workOut:i?80:0};return`<section class="ml-card card" id="ml-advisor"><div class="eyebrow">AI & MACHINE LEARNING</div><h2>Predict ${i?"efficiency":"COP"}</h2><p class="muted">Adjust the sliders. Same dataset, models and test split as the Colab core.</p><div class="ml-grid"><form id="ml-form">${[["heat",i?"Heat input Qin":e==="cooling"?"Cooling heat QL":"Heating output QH"],["workIn","Work input Win"],["workOut","Work output Wout"]].map(([n,s],o)=>{let[l,c]=t.ranges[o];return`<div class="field"><label for="ml-${n}">${s} \xB7 <output id="ml-${n}-value">${r[n]}</output> kW</label><input id="ml-${n}" type="range" min="${l}" max="${c}" step="1" value="${r[n]}" ${l===c?"disabled":""}><div class="limits"><span>${l} kW</span><span>${c} kW</span></div></div>`}).join("")}<button type="submit" class="gold">Predict</button></form><div id="ml-result" aria-live="polite"><p class="muted">Press Predict to compare the three models.</p></div></div><div class="row ml-downloads"><a class="secondary ml-link" href="${vl}" target="_blank" rel="noopener noreferrer">Open Colab Core</a><a class="secondary ml-link" href="./data/ThermoQuest-Cycles-120-Numeric.csv" download>Download Dataset</a></div></section>`}function yl(e,t){let i=a=>e.querySelector(a),r=()=>Object.fromEntries(["heat","workIn","workOut"].map(a=>[a,Number(i("#ml-"+a).value)]));for(let a of["heat","workIn","workOut"])i("#ml-"+a).oninput=()=>{Qn[t]=r(),i("#ml-"+a+"-value").textContent=i("#ml-"+a).value,i("#ml-result").innerHTML='<p class="muted">Press Predict to update the results.</p>'};i("#ml-form").onsubmit=a=>{a.preventDefault();try{let n=r();Qn[t]=n;let s=xl(t,n),o=s.power?100:1,l=s.power?"%":"COP",c=s.power?"pp":"COP";i("#ml-result").innerHTML=`<div class="big-metric"><span>Engineering value</span><strong>${Xa(s.reference*o)} ${l}</strong></div>${s.inside?`<div class="ml-table-scroll"><table><thead><tr><th>Model</th><th>Prediction (${l})</th><th>Error (${c})</th><th>Test MAE (${c})</th></tr></thead><tbody>${s.results.map(h=>`<tr><td>${h.name}</td><td>${Xa(h.prediction*o)}</td><td>${Xa(h.error*o)}</td><td>${Xa(h.mae*o)}</td></tr>`).join("")}</tbody></table></div><p class="note">Error: difference from the engineering value. Test MAE: average error on the small held-out test set. Predictions are approximate.${s.power?" pp = percentage points.":""}</p>`:'<p class="note">Outside the training range. Engineering value only.</p>'}`}catch(n){i("#ml-result").innerHTML=`<div class="status bad">${n.message}</div>`}}}var ku=0;function Bu(e){let t=e.toLowerCase();return t.includes("valve")?"valve":t.includes("compressor")?"compressor":t==="pump"?"pump":t.includes("turbine")?"turbine":t.includes("condenser")||t.includes("cooler")?"condenser":t.includes("evaporator")?"evaporator":t.includes("boiler")?"boiler":t.includes("heater")?"heater":"piston"}function or(e){let t="equipment-metal-"+ku++,i=Bu(e),r=`url(#${t})`,a="",n=`<rect x="12" y="14" width="72" height="48" rx="8" fill="${r}" stroke="#496e89" stroke-width="2"/><path d="M23 25H73V34H24V43H73V52H23" fill="none" stroke="${i==="evaporator"?"#25b694":"#28a7c8"}" stroke-width="5"/><path d="M3 38H12M84 38H94" stroke="#436981" stroke-width="6"/>`;return i==="condenser"||i==="evaporator"?a=n+`<path d="${i==="evaporator"?"M35 73V63M48 73V63M61 73V63":"M35 64V74M48 64V74M61 64V74"}" stroke="${i==="evaporator"?"#25a280":"#e89630"}" stroke-width="2"/><path d="${i==="evaporator"?"M32 66L35 62L38 66M45 66L48 62L51 66M58 66L61 62L64 66":"M32 70L35 74L38 70M45 70L48 74L51 70M58 70L61 74L64 70"}" fill="none" stroke="${i==="evaporator"?"#25a280":"#e89630"}" stroke-width="2"/>`:i==="valve"?a='<path d="M3 41H24M72 41H93" stroke="#587b94" stroke-width="7"/><path d="M24 23L48 41L24 59ZM72 23L48 41L72 59Z" fill="#ffd15a" stroke="#a57c28" stroke-width="2"/><path d="M48 14V41M33 14H63" stroke="#49667c" stroke-width="4"/><ellipse cx="48" cy="12" rx="18" ry="5" fill="#f07c62" stroke="#9d4c3b" stroke-width="2"/>':i==="compressor"?a=`<path d="M27 16H67L83 28V58H25Z" fill="${r}" stroke="#4b718e" stroke-width="2"/><circle cx="30" cy="39" r="24" fill="#486d8a" stroke="#294a65" stroke-width="2"/><g class="rotor"><circle cx="30" cy="39" r="18" fill="#d8edf3"/><path d="M30 21L34 35L47 27L37 40L46 52L32 45L24 57L25 42L12 35L26 34Z" fill="#628ba2"/></g><circle cx="30" cy="39" r="5" fill="#f5fbff"/><path d="M83 39H94M15 66H82" stroke="#385e79" stroke-width="5"/>`:i==="pump"?a=`<rect x="53" y="30" width="32" height="26" rx="5" fill="${r}" stroke="#4b718e" stroke-width="2"/><path d="M62 34V52M69 34V52M76 34V52" stroke="#63899e" stroke-width="2"/><circle cx="34" cy="43" r="21" fill="#42acb8" stroke="#376d87" stroke-width="3"/><path d="M34 22V10H55M13 43H3" stroke="#5d8da4" stroke-width="8" fill="none"/><circle cx="34" cy="43" r="10" fill="#d7ecf4"/><path d="M12 66H84" stroke="#385e79" stroke-width="5"/>`:i==="turbine"?a=`<path d="M30 12L80 26V54L30 68Z" fill="${r}" stroke="#4b718e" stroke-width="2"/><ellipse cx="29" cy="40" rx="22" ry="29" fill="#365f7e" stroke="#28485f" stroke-width="2"/><g class="turbine-rotor"><path d="M29 16L34 33L44 25L36 42L45 54L32 48L26 64L24 46L13 51L21 38L14 25L25 33Z" fill="#e6ad43"/></g><circle cx="29" cy="40" r="6" fill="#e7f5fb"/><path d="M80 40H94M27 72H81" stroke="#385e79" stroke-width="5"/>`:i==="boiler"?a=`<rect x="22" y="8" width="52" height="57" rx="15" fill="${r}" stroke="#4b718e" stroke-width="2"/><path d="M59 9V2H73M74 25H92M5 49H22" stroke="#6489a0" stroke-width="6" fill="none"/><rect x="32" y="31" width="31" height="26" rx="5" fill="#294d6a"/><path d="M48 33C50 43 61 46 54 53C42 60 34 51 42 41C41 49 49 48 48 33" fill="#ffc23c"/><path d="M24 70H73" stroke="#385e79" stroke-width="5"/>`:i==="heater"?a=`<rect x="12" y="16" width="72" height="45" rx="7" fill="${r}" stroke="#4b718e" stroke-width="2"/><path d="M3 37H12M84 37H94" stroke="#6489a0" stroke-width="6"/><path d="M23 26H72V37H24V49H72" stroke="#eb8b3b" stroke-width="5" fill="none"/><path d="M30 70L35 63M48 70V63M66 70L61 63" stroke="#e99e33" stroke-width="3"/>`:a=`<rect x="24" y="8" width="48" height="50" rx="5" fill="${r}" stroke="#52738e" stroke-width="2"/><path d="M30 18H66V35H30Z" fill="#bce5ef"/><path d="M30 35H66V44H30ZM47 44V65H61" fill="#6c859c" stroke="#385c78" stroke-width="3"/>`,`<svg class="equipment-svg" viewBox="0 0 96 80" preserveAspectRatio="xMidYMid meet" aria-hidden="true" data-equipment="${i}"><defs><linearGradient id="${t}" x1="0" y1="0" x2="0.3" y2="1"><stop stop-color="#f9ffff"/><stop offset=".5" stop-color="#c5dce9"/><stop offset="1" stop-color="#7b9bb3"/></linearGradient></defs><ellipse cx="48" cy="74" rx="36" ry="4" fill="#2b516622"/>${a}</svg>`}var es=[["Amjad Al Faidi","451400483"],["Hashim Al Saidalani","451400324"],["Mohammed Alshehri","451400125"],["Ebrahim Fawaz Alrohaili","451401251"]],Ft={cooling:{name:"Vapor-compression refrigeration",short:"Refrigeration",icon:"\u2744",parts:["Compressor","Condenser","Expansion valve","Evaporator"],description:"Remove heat from a cold space using work.",equation:"COP = QL / Win; QH = QL + Win"},heating:{name:"Heat pump",short:"Heat pump",icon:"\u2600",parts:["Compressor","Condenser","Expansion valve","Evaporator"],description:"Deliver useful heat to a warm space.",equation:"COP = QH / Win; QL = QH \u2212 Win"},rankine:{name:"Rankine cycle",short:"Rankine",icon:"\u2668",parts:["Pump","Boiler","Turbine","Condenser"],description:"Convert heat supplied to water and steam into net work.",equation:"Wnet = Wt \u2212 Wp; \u03B7 = Wnet / Qin"},brayton:{name:"Brayton cycle",short:"Brayton",icon:"\u2726",parts:["Compressor","Heater","Turbine","Cooler"],description:"A closed air-standard model of gas-turbine power.",equation:"Wnet = Wt \u2212 Wc; \u03B7 = Wnet / Qin"},otto:{name:"Otto cycle",short:"Otto",icon:"\u2699",parts:["Compression","Heat addition (V constant)","Expansion","Heat rejection (V constant)"],description:"Ideal spark-ignition cycle; heat addition at constant volume.",equation:"\u03B7 = 1 \u2212 1 / r^(\u03B3\u22121)"},diesel:{name:"Diesel cycle",short:"Diesel",icon:"\u2692",parts:["Compression","Heat addition (P constant)","Expansion","Heat rejection (V constant)"],description:"Ideal compression-ignition cycle; heat addition at constant pressure.",equation:"\u03B7 = 1 \u2212 (\u03C1^\u03B3\u22121) / [r^(\u03B3\u22121) \u03B3 (\u03C1\u22121)]"}},Zt=[{id:0,title:"The cold-store rescue",cycle:"cooling",place:"Frost Harbor",goal:"Deliver at least 30 kW of cooling with COP \u2265 3.5.",fields:[["q","Cooling load QL","kW",10,60,1,24],["w","Compressor input Win","kW",5,20,.5,10]],reference:{q:30,w:8},target:30,eff:3.5},{id:1,title:"Warm up the village",cycle:"heating",place:"Sunrise Village",goal:"Deliver at least 60 kW of heating with COP \u2265 4.5.",fields:[["q","Heating load QH","kW",20,100,1,45],["w","Compressor input Win","kW",5,25,.5,15]],reference:{q:60,w:12},target:60,eff:4.5},{id:2,title:"Bring the steam plant online",cycle:"rankine",place:"Steamworks",goal:"Produce at least 50 kW net power with thermal efficiency \u2265 30%.",fields:[["q","Heat supplied Qin","kW",100,300,5,200],["out","Turbine output Wt","kW",30,150,5,60],["w","Pump input Wp","kW",5,30,1,15]],reference:{q:200,out:80,w:10},target:50,eff:.3},{id:3,title:"Power the energy island",cycle:"brayton",place:"Turbine Summit",goal:"Produce at least 65 kW net power with thermal efficiency \u2265 33%.",fields:[["q","Heat supplied Qin","kW",100,400,5,250],["out","Turbine output Wt","kW",60,250,5,120],["w","Compressor input Wc","kW",10,100,5,60]],reference:{q:200,out:120,w:50},target:65,eff:.33}];function ts(e){return Object.fromEntries(e.fields.map(t=>[t[0],t[6]]))}function lr(e,t){if(e==="cooling")return{useful:t.q,cop:t.q/t.w,qin:t.q,qout:t.q+t.w,win:t.w,wout:0,net:-t.w};if(e==="heating")return{useful:t.q,cop:t.q/t.w,qin:t.q-t.w,qout:t.q,win:t.w,wout:0,net:-t.w};let i=t.out-t.w;return{useful:i,eta:i/t.q,qin:t.q,qout:t.q-i,win:t.w,wout:t.out,net:i}}function ra(e,t,i=!0){for(let[n,s,,o,l]of e.fields)if(!Number.isFinite(t[n])||t[n]<o||t[n]>l)return{ok:!1,message:`${s} must be between ${o} and ${l}.`};let r=lr(e.cycle,t);if(r.qin<0||r.qout<0||r.eta>=1)return{ok:!1,message:"Invalid energy balance: heat rejection must be nonnegative and thermal efficiency below 100%."};if(!i)return{ok:!1,message:"Complete one closed, unbranched loop in the correct component order."};let a=r.cop??r.eta;return{ok:r.useful>=e.target-1e-9&&a>=e.eff-1e-9,message:r.useful<e.target?"Increase the useful cooling, heating or net power.":a<e.eff?"Useful output is sufficient. Improve COP or efficiency.":"Target achieved. Your station is ready!",metrics:r}}function is(e,t){if(e==="cooling")return{cycle:"cooling",rule:"R1: IF goal = cooling THEN recommend refrigeration."};if(e==="heating")return{cycle:"heating",rule:"R2: IF goal = heating THEN recommend a heat pump."};let i={steam:"rankine",gas:"brayton",spark:"otto",diesel:"diesel"};if(!i[t])throw Error("Choose a supported power source.");return{cycle:i[t],rule:`R3: IF goal = power AND source = ${t} THEN recommend ${Ft[i[t]].short}.`}}var qa=[{name:"Case A \xB7 baseline",h:[200,210,3e3,2200],note:"Given states: h1=200, h2=210, h3=3000, h4=2200 kJ/kg."},{name:"Case B \xB7 higher turbine inlet enthalpy",h:[200,210,3200,2300],note:"Given states: h1=200, h2=210, h3=3200, h4=2300 kJ/kg."},{name:"Case C \xB7 larger turbine enthalpy drop",h:[200,210,3200,2100],note:"Given states: h1=200, h2=210, h3=3200, h4=2100 kJ/kg."}];function $a(e,t){if(e==="rankine"){let[s,o,l,c]=qa[t.caseIndex??0].h;return{...lr(e,{q:t.flow*(l-o),out:t.flow*(l-c),w:t.flow*(o-s)}),basis:qa[t.caseIndex??0].note}}if(e==="heating"&&t.q<t.w||t.w<=0)throw Error("Heating output must be at least work input, and work input must be positive.");if(e==="cooling"||e==="heating")return{...lr(e,{q:t.q,w:t.w}),basis:"Specified heat/work energy-accounting model. Temperature and refrigerant properties are not calculated."};let i=1.4,r=1.005,a=(i-1)/i;if(e==="brayton"){let s=t.t1*t.r**a,o=t.t3/t.r**a;if(t.t3<=s)throw Error("Turbine inlet temperature must exceed compressor outlet temperature.");return{...lr(e,{q:r*(t.t3-s),out:r*(t.t3-o),w:r*(s-t.t1)}),t2:s,t4:o,basis:"Ideal air-standard Brayton: \u03B3=1.4, cp=1.005 kJ/(kg\xB7K), isentropic compressor/turbine. Energies in kJ/kg."}}let n=e==="otto"?1-1/t.r**(i-1):1-(t.rho**i-1)/(t.r**(i-1)*i*(t.rho-1));return{eta:n,qin:t.q,qout:t.q*(1-n),net:t.q*n,basis:"Ideal air-standard closed cycle, \u03B3=1.4. Energies in kJ/kg. Gross compression/expansion work is not resolved."}}function Hi(e,t,i){let r=e%t,a=Math.floor(e/t);return[[r-1,a],[r+1,a],[r,a-1],[r,a+1]].filter(([n,s])=>n>=0&&n<t&&s>=0&&s<i).map(([n,s])=>s*t+n)}function Mr(e,t,i,r,a=new Set,n="bfs"){if(a.has(t))return[];let s=[e],o=new Map,l=new Map([[e,0]]),c=new Set,h=d=>Math.abs(d%i-t%i)+Math.abs(Math.floor(d/i)-Math.floor(t/i));for(;s.length;){n==="astar"&&s.sort((u,f)=>l.get(u)+h(u)-(l.get(f)+h(f)));let d=s.shift();if(d===t){let u=[d];for(;o.has(d);)d=o.get(d),u.unshift(d);return u}if(!c.has(d)){c.add(d);for(let u of Hi(d,i,r)){if(a.has(u)||c.has(u))continue;let f=l.get(d)+1;(!l.has(u)||f<l.get(u))&&(l.set(u,f),o.set(u,d),s.push(u))}}}return[]}function aa(e,t=7,i=5){let r=Object.keys(e).map(Number),a=r.filter(l=>e[l].kind==="part");if(a.length!==4)return{ok:!1,message:"Place all four components."};if(new Set(a.map(l=>e[l].order)).size!==4)return{ok:!1,message:"Use each component once."};let n=l=>Hi(l,t,i).filter(c=>e[c]);if(r.some(l=>n(l).length!==2))return{ok:!1,message:"Every component and pipe needs exactly two neighbors. Remove branches and close open ends."};let s=a.find(l=>e[l].order===0),o=n(s);for(let l of o){let c=s,h=l,d=new Set([s]),u=[0];for(;h!==s&&!d.has(h);){d.add(h),e[h].kind==="part"&&u.push(e[h].order);let v=n(h).find(_=>_!==c);c=h,h=v}if(h===s&&d.size===r.length&&u.join(",")==="0,1,2,3")return{ok:!0,message:"Closed loop, correct component order."}}return{ok:!1,message:"The loop must visit the four components in cycle order, without extra disconnected loops."}}function rs({energy:e,playerDistance:t,stationDistance:i,stationValue:r}){let a={recharge:(1-e)*12-2,sabotage:r*5-i*.6,chase:5-t*.7};return{action:Object.keys(a).reduce((s,o)=>a[s]>=a[o]?s:o),scores:a}}function na(e,t,i={}){if(e==="reflex")return{action:t.visible?"chase":"patrol",target:t.visible?t.player:t.patrol,state:{},reason:t.visible?"IF player visible THEN chase.":"IF no player visible THEN patrol. No memory."};if(e==="model"){let a=t.visible?t.player:i.lastSeen;return{action:t.visible?"chase":a!=null?"search":"patrol",target:a??t.patrol,state:{lastSeen:a===t.self&&!t.visible?null:a},reason:t.visible?"Update internal state: last known player position.":a!=null?"Player hidden. Search stored last-seen position.":"No stored player position. Patrol."}}if(e==="goal")return{action:"sabotage",target:t.station,state:{},reason:"Goal: disable the next station. Plan a shortest path using BFS."};let r=rs(t);return{...r,target:r.action==="recharge"?t.charger:r.action==="chase"?t.player:t.station,state:{},reason:`Choose maximum utility: ${Object.entries(r.scores).map(([a,n])=>a+" "+n.toFixed(1)).join(" \xB7 ")}`}}function as(e){return e==="cooling"||e==="heating"?["workin","heatout",null,"heatin"]:["workin","heatin","workout","heatout"]}function ns(e,t){let i=as(t),r={workin:"work input",workout:"work output",heatin:"heat input",heatout:"heat output"};for(let a=0;a<4;a++){let n=Object.values(e).find(s=>s.kind==="part"&&s.order===a);if(!n)return{ok:!1,message:"Place all components before connecting energy."};if((n.energy||null)!==i[a])return{ok:!1,message:i[a]?`Attach ${r[i[a]]} to ${Ft[t].parts[a]}. Choose its energy tool, then tap the component.`:`Remove the energy connection from ${Ft[t].parts[a]}; this ideal component has no heat or work transfer.`}}return{ok:!0,message:"Energy connections correct."}}var Hu={reflex:2.1,model:2.25,goal:2.4,utility:2.6};function Ml(e,t){if(e.moving=!1,!e.target||t<=0)return 0;let i=e.target.x-e.x,r=e.target.y-e.y,a=Math.hypot(i,r),n=(Hu[e.kind]??2.2)*(e.action==="chase"?1.15:1),s=Math.min(a,n*t);return a>1e-8&&(e.x+=i/a*s,e.y+=r/a*s,e.heading=Math.atan2(i,r),e.moving=s>0,e.energy=Math.max(0,e.energy-.035*s)),a-s<1e-7&&(e.x=e.target.x,e.y=e.target.y,e.target=null),s}var Ne=18,Da=18,c1=["#74d5dc","#ffbc73","#c5a6f2","#f0d06f"];function cu(e){return{KeyW:"w",KeyA:"a",KeyS:"s",KeyD:"d",KeyE:"e",KeyV:"v",Space:" ",ShiftLeft:"shift",ShiftRight:"shift",ArrowUp:"arrowup",ArrowDown:"arrowdown",ArrowLeft:"arrowleft",ArrowRight:"arrowright"}[e.code]??(e.key||"").toLowerCase()}function h1(){let e=new Set;for(let t=0;t<Ne;t++)e.add(t),e.add((Da-1)*Ne+t);for(let t=0;t<Da;t++)e.add(t*Ne),e.add(t*Ne+Ne-1);for(let t=5;t<=12;t++)t!==8&&t!==9&&e.add(t*Ne+5),t!==7&&t!==10&&e.add(t*Ne+12);for(let t=7;t<=10;t++)e.add(5*Ne+t),e.add(12*Ne+t);return{walls:e,crushers:[6*Ne+8,11*Ne+9],stations:[3*Ne+3,3*Ne+14,14*Ne+3,14*Ne+14],charger:9*Ne+9}}function hu({canvas:e,mapCanvas:t,character:i,completed:r=[],onInteract:a,onComplete:n,onAgent:s,onStatus:o,loadScene:l=()=>Promise.resolve().then(()=>(lu(),ou))}){let c=t.getContext("2d"),h=h1(),d=null,u=!1,f=0,v=0,_=0,m=!1,p=2.5,x=2.5,E=.3,y=100,T=new Set,A=!1,g=!1,b=!1,R=0,k=performance.now(),P=0,F=-1,Y=-1,I=-9,q=!1,ee=null,O=new Set(r),oe=new Set,D="Find a colored station. Green pads restore integrity.",V=4,J=[["reflex","#f27777",10.5,3.5],["model","#b6a0e9",14.5,9.5],["goal","#edc167",8.5,14.5],["utility","#78cda8",8.5,8.5]];l().then(({createFactoryScene:ie})=>{if(!b)try{d=ie(e,h,i)}catch($){G($)}}).catch(G);function G(ie){if(b)return;u=!0;let $=document.createElement("div");$.className="webgl-error",$.setAttribute("role","alert"),$.innerHTML="<strong>3D graphics could not start</strong><p>This edition uses real 3D WebGL graphics. Try a browser with hardware acceleration enabled. The 2D Workshop and Cycle Advisor remain available from Home.</p>",e.parentElement.append($),console.error("ThermoQuest WebGL initialization:",ie)}let C=J.map(([ie,$,le,Ve],w)=>({kind:ie,color:$,x:le,y:Ve,state:{},energy:1,patrol:w,action:"patrol",reason:"Initializing sensors.",next:0,target:null,heading:0,moving:!1,lastDamage:-20})),z=(ie,$)=>Math.floor($)*Ne+Math.floor(ie),te=ie=>({x:ie%Ne+.5,y:Math.floor(ie/Ne)+.5}),xe=-1,Me=h.walls,ue=()=>{let ie=Math.floor(P/4)%2;return ie!==xe&&(xe=ie,Me=new Set([...h.walls,...ie===0?h.crushers:[]])),Me},Ae=(ie,$)=>ie<.2||$<.2||ie>Ne-.2||$>Da-.2||ue().has(z(ie,$))||h.stations.some(le=>{let Ve=te(le);return Math.abs(ie-Ve.x)<.48&&Math.abs($-Ve.y)<.38});function He(ie,$){!Ae(p+ie+Math.sign(ie)*.19,x)&&!Ae(p+ie+Math.sign(ie)*.19,x-.19)&&!Ae(p+ie+Math.sign(ie)*.19,x+.19)&&(p+=ie),!Ae(p,x+$+Math.sign($)*.19)&&!Ae(p-.19,x+$+Math.sign($)*.19)&&!Ae(p+.19,x+$+Math.sign($)*.19)&&(x+=$)}function Re(ie,$,le,Ve){let w=Math.hypot(le-ie,Ve-$);for(let S=0;S<w;S+=.12)if(Ae(ie+(le-ie)*S/w,$+(Ve-$)*S/w))return!1;return!0}function et(ie){D=ie,V=P+6}function At(ie){return h.stations.map((le,Ve)=>({cell:le,id:Ve,d:Math.hypot(le%Ne+.5-ie.x,Math.floor(le/Ne)+.5-ie.y)})).filter(le=>!oe.has(le.id)).sort((le,Ve)=>(O.has(Ve.id)?2:0)-(O.has(le.id)?2:0)||le.d-Ve.d)[0]||{cell:h.stations[0],id:0}}function St(){let ie=ue();for(let $ of C){if($.target||P<$.next)continue;$.next=P+.12;let le=z($.x,$.y),Ve=z(p,x),w=At($),S=Math.hypot(p-$.x,x-$.y),W=S<=5&&Re($.x,$.y,p,x),ae=[3*Ne+9,9*Ne+14,14*Ne+9,9*Ne+3];le===ae[$.patrol]&&($.patrol=($.patrol+1)%4);let Q={visible:W,player:Ve,self:le,patrol:ae[$.patrol],station:w.cell,charger:h.charger,energy:$.energy,playerDistance:S,stationDistance:w.d,stationValue:O.has(w.id)?1.5:1},pe=performance.now(),he=na($.kind,Q,$.state);$.state=he.state,$.action=he.action,$.reason=he.reason;let N;if($.kind==="reflex"||$.kind==="model"){let fe=Hi(le,Ne,Da).filter(L=>!ie.has(L));if($.kind==="reflex"&&!W){let L=fe[Math.floor(Math.random()*fe.length)];N=L==null?[le]:[le,L]}else{let L=he.target;fe.sort((K,ne)=>Math.abs(K%Ne-L%Ne)+Math.abs(Math.floor(K/Ne)-Math.floor(L/Ne))-Math.abs(ne%Ne-L%Ne)-Math.abs(Math.floor(ne/Ne)-Math.floor(L/Ne))),N=le===L||!fe.length?[le]:[le,fe[0]]}}else N=Mr(le,he.target,Ne,Da,ie,"bfs");$.path=N;let re=performance.now()-pe;s($.kind,`${he.action.toUpperCase()} \xB7 ${N.length?N.length-1:0} steps \xB7 ${re.toFixed(2)} ms. ${he.reason}`),N.length>1&&!(he.action==="sabotage"&&N.length===2)&&($.origin={x:$.x,y:$.y},$.target=te(N[1])),$.kind==="utility"&&$.action==="recharge"&&z($.x,$.y)===h.charger&&($.energy=Math.min(1,$.energy+.25)),["goal","utility"].includes($.kind)&&$.action==="sabotage"&&Math.hypot($.x-(w.cell%Ne+.5),$.y-(Math.floor(w.cell/Ne)+.5))<1.3&&P-$.lastDamage>15&&(oe.add(w.id),$.lastDamage=P,et(`${Ft[Zt[w.id].cycle].short} station disrupted. Interact there to repair it.`))}}function rt(){if(g||A||!d)return;let ie=h.stations.map(($,le)=>({id:le,d:Math.hypot(p-($%Ne+.5),x-(Math.floor($/Ne)+.5))})).sort(($,le)=>$.d-le.d)[0];if(ie.d<1.9){if(oe.has(ie.id)){oe.delete(ie.id),et("Disruption cleared. "+(O.has(ie.id)?"Station restored.":"Interact again to solve its engineering task."));return}if(O.has(ie.id)){et("This station is running. Find the next colored station.");return}g=!0,T.clear(),a(ie.id,$=>{g=!1,$&&(O.add(ie.id),n(ie.id),et("Station restored! Continue to the next station.")),e.focus()})}else et("Move closer to a colored station, then interact.")}let dt="smooth",vt=document.querySelector("#quality");vt&&(vt.onclick=()=>{dt=dt==="smooth"?"balanced":"smooth",d?.setQuality(dt),vt.textContent="Quality: "+(dt==="smooth"?"Smooth":"Balanced")}),document.querySelector("#view-toggle").onclick=()=>{m=!m,d?.setView(m),document.querySelector("#view-toggle").textContent=m?"First-person":"Third-person"},document.querySelector("#jump").onclick=()=>{v===0&&(_=4.5)};let We=document.querySelector("#interact"),Ye=document.querySelector("#pause"),nt=document.querySelector("#toggle-map");We.onclick=rt,Ye.onclick=()=>{A=!A,T.clear(),Ye.textContent=A?"Resume":"Pause"},nt.onclick=()=>{t.hidden=!t.hidden};let Rt=ie=>{if(document.querySelector(".modal-backdrop"))return;let $=cu(ie);["w","a","s","d","arrowleft","arrowright","arrowup","arrowdown","e"," ","shift","v"].includes($)&&(ie.preventDefault(),T.add($),$==="e"&&!ie.repeat&&rt(),$===" "&&!ie.repeat&&v===0&&(_=4.5),$==="v"&&!ie.repeat&&(m=!m,d?.setView(m)))},Kt=ie=>T.delete(cu(ie)),H=()=>T.clear();window.addEventListener("keydown",Rt),window.addEventListener("keyup",Kt),window.addEventListener("blur",H),document.querySelectorAll("[data-key]").forEach(ie=>{ie.onpointerdown=$=>{$.preventDefault(),ie.setPointerCapture($.pointerId),T.add(ie.dataset.key)},ie.onpointerup=ie.onpointercancel=()=>T.delete(ie.dataset.key)});let Gt=null;e.onpointerdown=ie=>{e.focus(),ee=ie.clientX,Gt=ie.clientY,e.setPointerCapture(ie.pointerId)},e.onpointermove=ie=>{ee!=null&&!g&&(E+=(ie.clientX-ee)*.006,f=Math.max(-1.1,Math.min(1.1,f-(ie.clientY-Gt)*.005)),ee=ie.clientX,Gt=ie.clientY)},e.onpointerup=e.onpointercancel=()=>ee=null;function tt(ie){d&&d.render({dt:ie,px:p,py:x,angle:E,pitch:f,jump:v,time:P,bots:C,solved:O,disrupted:oe,paused:A||g||!!document.querySelector(".modal-backdrop"),victory:q,moving:[...T].some($=>["w","a","s","d","arrowup","arrowdown"].includes($))}),!t.hidden&&t.offsetParent!==null&&P-Y>=.1&&(Mt(),Y=P)}function Mt(){let ie=t.width/Ne;c.fillStyle="#b4c8ac",c.fillRect(0,0,t.width,t.height);for(let le of h.walls)c.fillStyle="#385763",c.fillRect(le%Ne*ie,Math.floor(le/Ne)*ie,ie,ie);for(let le of h.crushers)c.fillStyle=ue().has(le)?"#d89045":"#e5d7aa",c.fillRect(le%Ne*ie,Math.floor(le/Ne)*ie,ie,ie);h.stations.forEach((le,Ve)=>{c.fillStyle=oe.has(Ve)?"#ed5d5d":O.has(Ve)?"#238164":c1[Ve],c.fillRect(le%Ne*ie+1,Math.floor(le/Ne)*ie+1,ie-2,ie-2),c.fillStyle="#142d43",c.font="bold 10px monospace",c.fillText(Ve+1,le%Ne*ie+4,Math.floor(le/Ne)*ie+11)});let $=te(h.charger);c.fillStyle="#daf4cb",c.fillRect($.x*ie-5,$.y*ie-5,10,10);for(let le of C)c.fillStyle=le.color,c.fillRect(le.x*ie-4,le.y*ie-4,8,8);c.save(),c.translate(p*ie,x*ie),c.rotate(E),c.fillStyle="#132b40",c.beginPath(),c.moveTo(7,0),c.lineTo(-5,-5),c.lineTo(-5,5),c.closePath(),c.fill(),c.restore()}function me(ie){if(b)return;let $=Math.min(.1,(ie-k)/1e3);k=ie;let le=g||!!document.querySelector(".modal-backdrop");if(d&&!A&&!le&&!q){P+=$,_-=$*10,v=Math.max(0,v+_*$),v===0&&(_=0);let ae=(T.has("arrowright")?1:0)-(T.has("arrowleft")?1:0);E+=ae*$*1.9;let Q=(T.has("w")||T.has("arrowup")?1:0)-(T.has("s")||T.has("arrowdown")?1:0),pe=(T.has("d")?1:0)-(T.has("a")?1:0),he=Math.max(1,Math.hypot(Q,pe));He((Math.cos(E)*Q-Math.sin(E)*pe)*$*(T.has("shift")?3.4:2.2)/he,(Math.sin(E)*Q+Math.cos(E)*pe)*$*(T.has("shift")?3.4:2.2)/he);for(let re of C)re.target&&ue().has(z(re.target.x,re.target.y))&&(re.target=re.origin?{...re.origin}:null),Ml(re,$);St();for(let re of C)Math.hypot(re.x-p,re.y-x)<.65&&P-I>2&&(y-=15,I=P,et("Robot contact: integrity \u221215. Move away or use the green repair pad."));let N=te(h.charger);Math.hypot(p-N.x,x-N.y)<1&&(y=Math.min(100,y+$*20));for(let re of h.crushers){let fe=te(re);ue().has(re)&&Math.hypot(p-fe.x,x-fe.y)<.6&&P-I>2&&(y-=20,I=P,He(Math.cos(E+Math.PI)*.5,Math.sin(E+Math.PI)*.5),et("Crusher contact: integrity \u221220. Watch the moving barrier."))}y<=0&&(y=100,p=2.5,x=2.5,et("Returned to the entrance. Your solved stations are saved.")),O.size===4&&oe.size===0&&(q=!0,et("All four stations restored. Mission complete!"))}let Ve=h.stations.findIndex(ae=>{let Q=te(ae);return Math.hypot(p-Q.x,x-Q.y)<1.9}),w=V>P?D:Ve>=0?`${Ft[Zt[Ve].cycle].name} \xB7 ${oe.has(Ve)?"Disrupted: press E to repair":O.has(Ve)?"Operational":"Press E to open the engineering desk"}`:"Explore the factory. Four colored stations need your help.",S=h.stations.findIndex((ae,Q)=>!O.has(Q)||oe.has(Q)),W=S>=0?te(h.stations[S]):null;ie-F>=100&&(F=ie,o({health:y,completed:[...O].filter(ae=>!oe.has(ae)).length,activeMission:S>=0?S:null,distance:W?Math.round(Math.hypot(p-W.x,x-W.y)*3.5):0,message:u?"3D graphics unavailable in this browser.":d?w:"Loading the 3D factory\u2026"})),tt($),R=requestAnimationFrame(me)}return e.focus(),R=requestAnimationFrame(me),()=>{b=!0,d?.dispose(),cancelAnimationFrame(R),window.removeEventListener("keydown",Rt),window.removeEventListener("keyup",Kt),window.removeEventListener("blur",H)}}var Oi={player:3,reflex:3.09,model:2.94,goal:1.8,utilitySlow:1.8,utilityChase:2.94},Yo=[{id:0,name:"Cold-store compressor",short:"COOLING",art:"Compressor",color:"#52ddeb",cycle:"cooling",formula:"COP = QL / Win",fields:[["q","Cooling heat QL",[20,30,40,60]],["w","Work input Win",[5,10,15,20]]],initial:{q:40,w:10},hint:"Divide cooling heat by compressor work input."},{id:1,name:"Village heat pump",short:"HEATING",art:"Condenser",color:"#ffb35f",cycle:"heating",formula:"COP = QH / Win",fields:[["q","Heating heat QH",[20,40,60,80]],["w","Work input Win",[5,10,15,20]]],initial:{q:60,w:15},hint:"Divide the heat delivered to the village by work input."},{id:2,name:"Purple steam boiler",short:"STEAM POWER",art:"Boiler",color:"#c4a3ff",cycle:"rankine",formula:"Wnet = Wt \u2212 Wp",fields:[["q","Boiler heat Qin",[100,150,200,250]],["out","Turbine work output Wt",[40,60,80,100]],["w","Pump work input Wp",[5,10,15,20]]],initial:{q:200,out:80,w:10},hint:"Subtract the pump work input from turbine work output."},{id:3,name:"Gas turbine generator",short:"GAS POWER",art:"Turbine",color:"#ffdc66",cycle:"brayton",formula:"\u03B7 = (Wt \u2212 Wc) / Qin \xD7 100%",fields:[["q","Heat input Qin",[150,200,250,300]],["out","Turbine work output Wt",[60,80,100,120]],["w","Compressor work input Wc",[5,10,15,20]]],initial:{q:200,out:80,w:20},hint:"Subtract compressor work from turbine work, divide by heat input, then multiply by 100."}];function Ko(e,t){let i=e.cycle==="cooling",r=e.cycle==="heating",a=!i&&!r,n=a?t.out-t.w:-t.w;return{qin:i?t.q:r?t.q-t.w:t.q,qout:i?t.q+t.w:r?t.q:t.q-n,win:t.w,wout:a?t.out:0,net:n,answer:a?e.cycle==="rankine"?n:100*n/t.q:t.q/t.w,unit:e.cycle==="rankine"?"kW":e.cycle==="brayton"?"%":"COP"}}var qo=e=>Math.round(e*100)/100;function pu(e,t){for(let[l,,c]of e.fields)if(!c.includes(t[l]))throw Error("Use one of the four presets.");let i=Ko(e,t),r=qo(i.answer),a=i.unit==="COP"?1:i.unit==="%"?5:10,n=[r+a,Math.max(0,r-a),r+2*a],s=[...new Set([r,...n].map(qo))];for(;s.length<4;)s.push(qo(s.at(-1)+a));let o=Object.values(t).reduce((l,c)=>l+c,0)%4;return{...i,answer:r,options:s.slice(o).concat(s.slice(0,o)),prompt:e.cycle==="rankine"?"What is the net work output?":e.cycle==="brayton"?"What is the thermal efficiency?":"What is the coefficient of performance (COP)?"}}function u1(e=29,t=23){let i=new Set;for(let r=0;r<t;r++)for(let a=0;a<e;a++)a>0&&a<e-1&&r>0&&r<t-1&&(a%4===1||r%4===1||a===e-2||r===t-2)||i.add(r*e+a);return{w:e,h:t,blocked:i}}var Qi=(e,t,i)=>Math.round(i)*e.w+Math.round(t),uu=(e,t)=>({x:t%e.w,y:Math.floor(t/e.w)});function Sr(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}function d1(e,t,i){let r=Sr(t,i),a=Math.ceil(r*16);for(let n=1;n<=a;n++){let s=t.x+(i.x-t.x)*n/a,o=t.y+(i.y-t.y)*n/a;if(e.blocked.has(Qi(e,s,o)))return!1}return!0}function fu(e,t,i){if(Sr(t,i)>6)return!1;let r=Math.atan2(i.y-t.y,i.x-t.x),a=Math.atan2(Math.sin(r-t.heading),Math.cos(r-t.heading));return Math.abs(a)<=Math.PI/3&&d1(e,t,i)}function p1(e,t=()=>!0){return e.stations.filter(t).sort((i,r)=>(r.repairOrder||0)-(i.repairOrder||0)||r.repairedAt-i.repairedAt||i.id-r.id)[0]}function $o(e,t,i){return i==null?[]:Mr(Qi(e.map,t.x,t.y),i,e.map.w,e.map.h,e.map.blocked,"bfs")}function Zo(){let e=u1(),t=[[5,5],[21,5],[5,17],[21,17]];return{map:e,time:0,hearts:3,invulnerable:0,paused:!1,ended:!1,won:!1,repairs:0,message:"Restore all four stations. The cooling station is already working.",player:{x:1,y:21,heading:-Math.PI/2,target:null},stations:Yo.map((i,r)=>({...i,x:t[r][0],y:t[r][1],working:r===0,repairedAt:r===0?0:-1,protectedUntil:0})),bots:[["reflex",13,1,Math.PI/2],["model",27,13,Math.PI],["goal",13,21,-Math.PI/2],["utility",27,21,Math.PI]].map(([i,r,a,n])=>({kind:i,x:r,y:a,heading:n,target:null,lastSeen:null,action:"patrol",reason:"Scanning the corridors.",stationId:null,dwell:0,speed:i==="reflex"?Oi.reflex:i==="model"?Oi.model:Oi.goal}))}}function f1(e,t){let i=fu(e.map,t,e.player),r=Qi(e.map,t.x,t.y),a=Qi(e.map,e.player.x,e.player.y),n=null,s="scan";if(t.speed=t.kind==="reflex"?Oi.reflex:t.kind==="model"?Oi.model:Oi.goal,t.stationId=null,t.kind==="reflex")s=i?"chase":"scan",n=i?a:null,t.reason=i?"Player visible: react now.":"No current sight: stop and scan. No memory.";else if(t.kind==="model")i?t.lastSeen=a:t.lastSeen===r&&(t.lastSeen=null),n=t.lastSeen,s=i?"chase":n!=null?"search":"scan",t.reason=i?"Store the current player position.":n!=null?"Search the last-seen position.":"Memory cleared: stop and scan.";else if(t.kind==="goal"){let o=p1(e,l=>l.working);o?(n=Qi(e.map,o.x,o.y),t.stationId=o.id,s="sabotage",t.reason="Goal: disable "+o.name+"."):t.reason="No working station: wait for a repair."}else{let o=[];for(let c of e.stations.filter(h=>h.working)){let h=$o(e,t,Qi(e.map,c.x,c.y));h.length&&o.push({action:"sabotage",target:h.at(-1),stationId:c.id,score:-(h.length-1)})}if(i){let c=$o(e,t,a);c.length&&o.push({action:"chase",target:a,stationId:null,score:-(c.length-1)})}o.sort((c,h)=>h.score-c.score);let l=o[0];l?({target:n,action:s}=l,t.stationId=l.stationId,t.speed=s==="chase"?Oi.utilityChase:Oi.utilitySlow,t.reason="Compare route distances: "+o.map(c=>c.action+" "+c.score.toFixed(0)).join(" / ")+"."):t.reason="No visible player or working target: scan."}if(t.action=s,t.path=[],n!=null)if(t.kind==="reflex"||t.kind==="model"){let o=c=>Math.abs(c%e.map.w-n%e.map.w)+Math.abs(Math.floor(c/e.map.w)-Math.floor(n/e.map.w)),l=Hi(r,e.map.w,e.map.h).filter(c=>!e.map.blocked.has(c)).sort((c,h)=>o(c)-o(h));t.target=l.length&&o(l[0])<o(r)?uu(e.map,l[0]):null,!t.target&&t.kind==="model"&&!i&&(t.lastSeen=null,t.action="scan",t.reason="Search finished: clear last-seen memory.")}else{let o=$o(e,t,n);t.path=o,t.target=o.length>1?uu(e.map,o[1]):null}else t.target=null;return(s!=="sabotage"||t.stationId==null)&&(t.dwell=0),{action:s,sees:i,target:n,speed:t.speed}}function du(e,t,i){if(!e.target)return;let r=e.target.x-e.x,a=e.target.y-e.y,n=Math.hypot(r,a);if(n<1e-8){e.target=null;return}e.heading=Math.atan2(a,r),n<=t*i+1e-8?(e.x=e.target.x,e.y=e.target.y,e.target=null):(e.x+=r/n*t*i,e.y+=a/n*t*i)}function Jo(e){return e.stations.filter(t=>Sr(t,e.player)<1.65).sort((t,i)=>Sr(t,e.player)-Sr(i,e.player))[0]}function mu(e,t){let i=e.stations.find(r=>r.id===t);return!i||e.ended||!e.paused?!1:(i.working=!0,i.repairOrder=e.repairs+1,i.repairedAt=e.time,i.protectedUntil=e.time+6,e.repairs++,e.message=i.name+" repaired! Six seconds of protection.",e.invulnerable=Math.max(e.invulnerable,2),e.stations.every(r=>r.working)&&(e.won=!0,e.ended=!0,e.message="Plant restored! All four stations are operational."),!0)}function gu(e,t,i={}){if(e.paused||e.ended||!Number.isFinite(t)||t<=0)return;e.time+=t,e.invulnerable=Math.max(0,e.invulnerable-t);let r=e.player;if(!r.target){let a=i.direction;if(a){let n=Math.round(r.x)+a[0],s=Math.round(r.y)+a[1];r.heading=Math.atan2(a[1],a[0]),n>=0&&n<e.map.w&&s>=0&&s<e.map.h&&!e.map.blocked.has(s*e.map.w+n)&&(r.target={x:n,y:s})}}du(r,Oi.player,t);for(let a of e.bots){if(!a.target&&e.time>=(a.nextDecision||0)&&(f1(e,a),a.nextDecision=a.target?0:e.time+.15),a.kind==="reflex"&&a.action==="chase"&&!fu(e.map,a,r)){a.action="scan",a.reason="Lost current sight: stop.";let s={x:Math.round(a.x),y:Math.round(a.y)};a.target=e.map.blocked.has(Qi(e.map,s.x,s.y))?a.target:s}du(a,a.speed,t),!a.target&&["scan","patrol"].includes(a.action)&&(a.heading+=t*.65);let n=e.stations[a.stationId];a.action==="sabotage"&&n?.working&&Sr(a,n)<.15?(e.time>=n.protectedUntil&&(a.dwell+=t),a.dwell>=3&&(n.working=!1,a.dwell=0,e.message=a.kind+" robot disabled "+n.name+". Return and repair it.")):a.dwell=0,Sr(a,r)<.58&&e.invulnerable<=0&&(e.hearts--,e.invulnerable=2.5,e.message="Robot contact! "+e.hearts+" hearts remaining.",e.hearts||(e.ended=!0,e.message="Shift ended. Restart and try another route."))}}function vu(e,t){let i=[];for(let r=-Math.PI/3;r<=Math.PI/3+.001;r+=Math.PI/90){let a=t.heading+r,n={x:t.x,y:t.y};for(let s=.05;s<=6;s+=.06){let o={x:t.x+Math.cos(a)*s,y:t.y+Math.sin(a)*s};if(o.x<-.5||o.y<-.5||o.x>e.w-.5||o.y>e.h-.5||e.blocked.has(Qi(e,o.x,o.y)))break;n=o}i.push(n)}return i}var er={reflex:"#ff6373",model:"#ffb154",goal:"#ffda66",utility:"#53e4c7"},m1={reflex:"Simple Reflex",model:"Model-Based Reflex",goal:"Goal-Based",utility:"Utility-Based"},wt=(e,t)=>e.querySelector(t),Na=e=>Number(e.toFixed(2)).toString();function xu(){return`<main class="project-shell"><div class="project-heading"><div><div class="eyebrow">ENGINEERING \xB7 REPAIR \xB7 OUTSMART</div><h1>Project game</h1><p>Restore the plant. Learn the machines. Keep your three hearts.</p></div><div class="project-actions"><button class="secondary" id="project-help">How to play</button><button class="secondary" id="project-pause">Pause</button><button class="gold" id="project-restart">Restart</button></div></div><div class="project-hud"><span id="project-hearts" aria-label="Three hearts">\u2665 \u2665 \u2665</span><b id="project-count">1 / 4 stations working</b><span id="project-time">00:00</span><button class="small secondary" id="project-zoom">Zoom map</button></div><div class="project-layout"><section class="project-map-frame"><div class="project-scroll"><canvas id="project-canvas" width="1450" height="1150" tabindex="0" aria-label="Industrial grid map. Move with W A S D or arrow keys. E repairs a nearby station."></canvas></div><div id="project-outcome" class="project-outcome" hidden></div><div class="project-touch"><div class="project-dpad"><span></span><button data-project-dir="up" aria-label="Move up">\u25B2</button><span></span><button data-project-dir="left" aria-label="Move left">\u25C0</button><button data-project-dir="down" aria-label="Move down">\u25BC</button><button data-project-dir="right" aria-label="Move right">\u25B6</button></div><div><strong id="project-nearby">Find a station</strong><button class="gold" id="project-repair">Repair \xB7 E</button></div></div></section><aside class="project-sidebar"><div class="project-objective"><div class="eyebrow">SHIFT OBJECTIVE</div><h2>Four stations.<br>One working plant.</h2><p id="project-message" aria-live="polite">Cooling is already working. Reach the other stations and solve their questions.</p><div id="project-stations"></div></div><h3>Meet the agents</h3>${Object.entries(m1).map(([e,t])=>`<article class="project-agent" style="--agent:${er[e]}"><div class="project-agent-title"><svg viewBox="0 0 80 80" class="robot-preview" data-robot="${e}" aria-label="${t} robot"></svg><div><b>${t}</b><small>${e==="reflex"?"103% \xB7 Current sight":e==="model"?"98% \xB7 Last-seen memory":e==="goal"?"60% \xB7 Latest repair":"60% sabotage / 98% chase"}</small></div></div><p id="project-agent-${e}">Scanning the corridors.</p></article>`).join("")}<div class="project-note">Player speed: 100%. Vision sectors stop at walls. All agents and damage pause during a question.</div></aside></div><div class="project-advisor"><img src="./assets/thermo.png" alt="Thermo advisor"><div><b>THERMO \xB7 YOUR ENGINEERING PARTNER</b><p id="project-tip">Use the loops to break line of sight. Each setting has four choices; every repair takes one short calculation.</p></div><button class="teal" id="project-open-guide">Agent guide</button></div><p class="project-keyboard">WASD / arrows to move \xB7 E to repair \xB7 P to pause \xB7 Touch controls available \xB7 Zoom for a closer look</p></main>`}function _u(e){let t=er[e];return`<defs><linearGradient id="metal-${e}" x2="0" y2="1"><stop stop-color="#f2fcff"/><stop offset="1" stop-color="${t}"/></linearGradient></defs>${e==="reflex"?`<ellipse cx="40" cy="69" rx="24" ry="6" fill="#0004"/><circle cx="40" cy="37" r="27" fill="url(#metal-${e})" stroke="#183747" stroke-width="3"/><circle cx="40" cy="37" r="16" fill="#162f46"/><circle cx="40" cy="37" r="9" fill="${t}"/><circle cx="37" cy="34" r="3" fill="white"/>`:`<ellipse cx="40" cy="72" rx="29" ry="5" fill="#0004"/>${e==="model"?`<rect x="10" y="58" width="60" height="13" rx="6" fill="#193449"/><path d="M18 63h44" stroke="#72879b" stroke-width="4" stroke-dasharray="5 3"/><rect x="17" y="18" width="12" height="38" rx="3" fill="${t}"/><path d="M20 23h6m-6 6h6m-6 6h6" stroke="#664222" stroke-width="2"/>`:'<rect x="22" y="57" width="13" height="15" rx="4" fill="#344c65"/><rect x="47" y="57" width="13" height="15" rx="4" fill="#344c65"/>'}<rect x="24" y="44" width="34" height="20" rx="7" fill="url(#metal-${e})" stroke="#173a4e" stroke-width="2"/><rect x="21" y="16" width="39" height="32" rx="13" fill="url(#metal-${e})" stroke="#173a4e" stroke-width="2"/><rect x="25" y="23" width="31" height="23" rx="10" fill="#112d46"/><path d="M31 33q3-6 6 0m7 0q3-6 6 0" fill="none" stroke="#8af9ff" stroke-width="3" stroke-linecap="round"/><path d="M20 49L13 60m48-11 7 11" stroke="${t}" stroke-width="9" stroke-linecap="round"/>${e==="utility"?'<path d="M18 17l-5 26m52-26 4 26" stroke="#215663" stroke-width="8"/><path d="M41 47l-7 10h8l-2 8 9-13h-8z" fill="#fff5a5"/><path d="M30 20l10-6 12 6" fill="#ffdb6e"/>':e==="goal"?`<circle cx="41" cy="53" r="7" fill="#fff1bc"/><path d="M37 53h8m-4-4v8" stroke="#896122" stroke-width="2"/><path d="M40 16V9" stroke="${t}" stroke-width="3"/><circle cx="40" cy="7" r="4" fill="${t}"/>`:`<rect x="33" y="49" width="17" height="9" rx="2" fill="#173b50"/><path d="M36 53h11" stroke="${t}" stroke-width="2"/>`}`}`}function Su({root:e,onFinish:t=()=>{}}){let i=Zo(),r=!1,a=0,n=0,s=0,o=0,l=!1,c=null,h=!1,d=wt(e,"#project-canvas"),u=d.getContext("2d"),f=new Map,v=null,_={},m=[],p=(D,V)=>{let J=new Image,G=URL.createObjectURL(new Blob([V],{type:"image/svg+xml"}));m.push(G),J.onload=()=>{_[D]=J},J.src=G};for(let D of Yo)p("station"+D.id,(D.id===2?or(D.art).replace("#c5dce9","#c6a4f4").replace("#7b9bb3","#8059b8"):or(D.art)).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="96" height="80" '));for(let D of Object.keys(er))p(D,`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80">${_u(D)}</svg>`),wt(e,`[data-robot="${D}"]`).innerHTML=_u(D);let x=(D,V,J,G)=>(D.addEventListener(V,J,G),()=>D.removeEventListener(V,J,G)),E=[],y=()=>{if(v)return v;let D=[...f.values()].at(-1);return{KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]}[D]||null},T=()=>{i.paused=l||!!c,wt(e,"#project-pause").textContent=l?"Resume":"Pause"};function A(){c?.remove(),c=null,f.clear(),v=null,T(),d.focus({preventScroll:!0})}function g(D,V){return c?!1:(c=document.createElement("div"),c.className="modal-backdrop project-dialog",c.innerHTML=`<section class="modal" role="dialog" aria-modal="true" aria-label="${D}"><div class="row spread"><h2>${D}</h2><button id="project-dialog-close" class="secondary small" aria-label="Close dialog">\u2715</button></div>${V}</section>`,document.body.append(c),T(),f.clear(),v=null,c.querySelector("#project-dialog-close").onclick=A,c.querySelector("#project-dialog-close").focus(),!0)}let b=()=>g("How to play","<p>Walk along the straight corridors to an offline station and press <b>E</b> or <b>Repair</b>. Choose from four values per setting, calculate the answer and select it. A correct answer repairs the station; a wrong answer gives a hint and lets you try again.</p><p>All robots, the timer and damage stop while this window or a repair question is open. You have three hearts and 2.5 seconds of protection after contact. A repaired station has six seconds of sabotage protection.</p><table><tr><th>Robot</th><th>Decision</th></tr><tr><td>Red \xB7 Simple Reflex</td><td>Chases only a currently visible player. No memory. Speed 103%.</td></tr><tr><td>Orange \xB7 Model-Based Reflex</td><td>Searches its remembered last-seen player location. Speed 98%.</td></tr><tr><td>Gold \xB7 Goal-Based</td><td>Targets the most recently repaired working station. Travels at 60%; sabotages after three seconds.</td></tr><tr><td>Teal \xB7 Utility-Based</td><td>Compares route distances: both scores = \u2212route distance; choose the closer reachable target. Only considers a player it can see. Chase 98%, sabotage 60%.</td></tr></table><p>Colored vision sectors are blocked by walls. Goal and utility robots plan with BFS; reflex robots use local movement rules. Operational stations glow; failed stations have an alert badge. Restore all four at once to win.</p>");function R(){if(i.paused||i.ended)return;let D=Jo(i);if(!D){i.message="Move closer to a station, then press E.";return}if(D.working){i.message=D.name+" is already working. Protect it from sabotage.";return}let V={...D.initial};if(!g("Repair \xB7 "+D.name,`<div class="repair-banner"><div class="repair-art">${or(D.art)}</div><div><span class="eyebrow">WORLD PAUSED \xB7 NO DAMAGE</span><p>One short question. Four choices for every setting.</p><strong>${D.formula}</strong></div></div><div class="repair-settings">${D.fields.map(([G,C,z])=>`<fieldset><legend>${C} \xB7 kW</legend><div class="preset-values">${z.map(te=>`<button class="secondary" data-preset="${G}" data-number="${te}" aria-pressed="${V[G]===te}">${te}</button>`).join("")}</div></fieldset>`).join("")}</div><div class="repair-energy" id="repair-energy"></div><h3 id="repair-question"></h3><div class="repair-answers" id="repair-answers"></div><p class="status" id="repair-result" aria-live="polite">Choose your values, then calculate the answer.</p><p class="project-note">Heat and work rates in kW. Round your answer to two decimals when needed. Other outputs follow the energy balance.</p>`))return;let J=()=>{let G=pu(D,V);c.querySelectorAll("[data-preset]").forEach(z=>z.setAttribute("aria-pressed",String(V[z.dataset.preset]===Number(z.dataset.number)))),c.querySelector("#repair-question").textContent=G.prompt;let C=Ko(D,V);c.querySelector("#repair-energy").innerHTML=`<span>Qin <b>${Na(C.qin)} kW</b></span><span>Qout <b>${Na(C.qout)} kW</b></span><span>Win <b>${Na(C.win)} kW</b></span><span>Wout <b>${Na(C.wout)} kW</b></span>`,c.querySelector("#repair-answers").innerHTML=G.options.map(z=>`<button class="teal" data-answer="${z}">${Na(z)} ${G.unit}</button>`).join(""),c.querySelectorAll("[data-answer]").forEach(z=>z.onclick=()=>{if(Number(z.dataset.answer)!==G.answer){let te=c.querySelector("#repair-result");te.className="status bad",te.textContent="Try again. "+D.hint;return}mu(i,D.id),A(),P()})};c.querySelectorAll("[data-preset]").forEach(G=>G.onclick=()=>{V[G.dataset.preset]=Number(G.dataset.number),c.querySelector("#repair-result").textContent="Settings changed. Calculate the new answer.",J()}),J()}let k=()=>{l=!l,f.clear(),v=null,T()};E.push(x(window,"keydown",D=>{if(c){if(D.code==="Escape")D.preventDefault(),A();else if(D.code==="Tab"){let V=[...c.querySelectorAll("button")],J=V[0],G=V.at(-1);D.shiftKey&&document.activeElement===J?(D.preventDefault(),G.focus()):!D.shiftKey&&document.activeElement===G&&(D.preventDefault(),J.focus())}return}["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight"].includes(D.code)&&(D.preventDefault(),D.repeat||f.set(D.code,D.code)),D.code==="KeyE"&&!D.repeat&&(D.preventDefault(),R()),D.code==="KeyP"&&!D.repeat&&k()})),E.push(x(window,"keyup",D=>f.delete(D.code))),E.push(x(window,"blur",()=>{f.clear(),v=null,l=!0,T()})),E.push(x(document,"visibilitychange",()=>{document.hidden&&(f.clear(),v=null,l=!0,T())}));for(let D of e.querySelectorAll("[data-project-dir]")){E.push(x(D,"pointerdown",V=>{V.preventDefault(),!i.paused&&(D.setPointerCapture?.(V.pointerId),v={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[D.dataset.projectDir])}));for(let V of["pointerup","pointercancel","lostpointercapture"])E.push(x(D,V,()=>v=null))}wt(e,"#project-repair").onclick=R,wt(e,"#project-pause").onclick=k,wt(e,"#project-help").onclick=b,wt(e,"#project-open-guide").onclick=b,wt(e,"#project-restart").onclick=()=>{A(),i=Zo(),l=!1,h=!1,s=0,T(),P()},wt(e,"#project-zoom").onclick=()=>{let D=wt(e,".project-scroll");D.classList.toggle("zoomed"),wt(e,"#project-zoom").textContent=D.classList.contains("zoomed")?"Fit map":"Zoom map"};function P(){let D=i.stations.filter(G=>G.working).length;wt(e,"#project-hearts").textContent="\u2665 ".repeat(i.hearts)+"\u2661 ".repeat(3-i.hearts),wt(e,"#project-count").textContent=D+" / 4 stations working",wt(e,"#project-time").textContent=String(Math.floor(i.time/60)).padStart(2,"0")+":"+String(Math.floor(i.time%60)).padStart(2,"0"),wt(e,"#project-message").textContent=i.message,wt(e,"#project-stations").innerHTML=i.stations.map(G=>`<div class="project-station-line" style="--station:${G.color}"><span>${G.working?"\u2713":"!"}</span><div><b>${G.short}</b><small>${G.working?"Working":"Needs repair"}</small></div></div>`).join("");for(let G of i.bots)wt(e,"#project-agent-"+G.kind).textContent=G.reason;let V=Jo(i);wt(e,"#project-nearby").textContent=V?V.name:"Find a station",wt(e,"#project-repair").disabled=!V||V.working||i.ended;let J=wt(e,"#project-outcome");J.hidden=!i.ended&&!l,J.hidden||(J.innerHTML=`<div><span class="eyebrow">${i.ended?i.won?"SHIFT COMPLETE":"TRY ANOTHER ROUTE":"WORLD PAUSED"}</span><h2>${i.ended?i.won?"Plant restored!":"Out of hearts":"Take a breather"}</h2><p>${i.ended?i.won?"All four stations are working. Great engineering!":"Use Restart to begin a new shift.":"Press Resume when you are ready."}</p></div>`),i.won&&!h&&(h=!0,t({seconds:i.time,hearts:i.hearts,repairs:i.repairs}))}let F=50,Y=D=>(D+.5)*F;function I(D,V,J,G,C,z,te){u.beginPath(),u.roundRect(D,V,J,G,C),u.fillStyle=z,u.fill(),te&&(u.strokeStyle=te,u.lineWidth=2,u.stroke())}function q(){let{map:D}=i;u.fillStyle="#0b2132",u.fillRect(0,0,d.width,d.height),u.drawImage(ee,0,0);for(let C of i.bots.filter(z=>["reflex","model","utility"].includes(z.kind))){let z=vu(D,C);u.beginPath(),u.moveTo(Y(C.x),Y(C.y)),z.forEach(te=>u.lineTo(Y(te.x),Y(te.y))),u.closePath(),u.fillStyle=er[C.kind]+(C.kind==="utility"?"15":"26"),u.fill(),u.strokeStyle=er[C.kind]+"55",u.lineWidth=1,u.stroke()}for(let C of i.bots.filter(z=>z.action==="sabotage"&&z.path?.length>1))u.beginPath(),u.moveTo(Y(C.x),Y(C.y)),C.path.slice(1).forEach(z=>u.lineTo(Y(z%D.w),Y(Math.floor(z/D.w)))),u.strokeStyle=er[C.kind]+"80",u.setLineDash([5,8]),u.lineWidth=3,u.stroke(),u.setLineDash([]);for(let C of i.stations){let z=Y(C.x),te=Y(C.y);u.shadowColor=C.color,u.shadowBlur=C.working?18:0,I(z-43,te-43,86,82,14,C.working?C.color+"44":"#183547",C.color),u.shadowBlur=0,_["station"+C.id]&&(u.save(),u.drawImage(_["station"+C.id],z-38,te-39,76,65),u.restore()),u.fillStyle="#0a1d2c",u.fillRect(z-58,te+35,116,25),u.fillStyle=C.color,u.font="bold 13px Arial",u.textAlign="center",u.fillText(C.short,z,te+52),u.beginPath(),u.arc(z+35,te-35,11,0,Math.PI*2),u.fillStyle=C.working?"#5de6b8":"#ff697c",u.fill(),u.fillStyle="#102a3c",u.font="bold 16px Arial",u.fillText(C.working?"\u2713":"!",z+35,te-29);let xe=i.bots.find(Me=>Me.stationId===C.id&&Me.dwell>0);xe&&(I(z-35,te-55,70,6,3,"#132c40"),I(z-35,te-55,70*xe.dwell/3,6,3,"#ff6373"))}for(let C of i.bots){let z=Y(C.x),te=Y(C.y);u.fillStyle="#0004",u.beginPath(),u.ellipse(z,te+22,24,8,0,0,Math.PI*2),u.fill(),_[C.kind]?u.drawImage(_[C.kind],z-35,te-37,70,70):(u.fillStyle=er[C.kind],u.beginPath(),u.arc(z,te,20,0,Math.PI*2),u.fill()),u.fillStyle=er[C.kind],u.beginPath(),u.arc(z+Math.cos(C.heading)*29,te+Math.sin(C.heading)*29,4,0,Math.PI*2),u.fill()}let V=i.player,J=Y(V.x),G=Y(V.y);(i.invulnerable<=0||Math.floor(i.time*10)%2===0)&&(u.fillStyle="#0005",u.beginPath(),u.ellipse(J,G+22,19,7,0,0,Math.PI*2),u.fill(),I(J-14,G-2,28,29,7,"#52b4c0","#a0f8ff"),I(J-14,G+19,10,12,3,"#183349"),I(J+4,G+19,10,12,3,"#183349"),u.fillStyle="#efbc8f",u.beginPath(),u.arc(J,G-12,13,0,Math.PI*2),u.fill(),u.fillStyle="#ffda5d",u.beginPath(),u.arc(J,G-18,15,Math.PI,Math.PI*2),u.fill(),I(J-18,G-19,36,5,2,"#ffda5d"),u.fillStyle="#122e42",u.fillRect(J-8,G-12,6,4),u.fillRect(J+3,G-12,6,4),u.strokeStyle="#112a3f",u.lineWidth=2,u.beginPath(),u.moveTo(J-5,G-4),u.lineTo(J+5,G-4),u.stroke()),u.fillStyle="#fff",u.font="bold 12px Arial",u.fillText("YOU",J,G-39)}let ee=document.createElement("canvas");ee.width=d.width,ee.height=d.height;let O=ee.getContext("2d");O.fillStyle="#153343",O.fillRect(0,0,ee.width,ee.height);for(let D=0;D<i.map.h;D++)for(let V=0;V<i.map.w;V++){let J=i.map.blocked.has(D*i.map.w+V),G=V*F,C=D*F;J?(O.fillStyle="#102735",O.fillRect(G,C,F,F),O.fillStyle="#284b60",O.fillRect(G+2,C+2,F-4,F-6),O.fillStyle="#31566b",O.fillRect(G+2,C+2,F-4,4),O.strokeStyle="#183748",O.strokeRect(G+6,C+9,F-12,F-17)):(O.fillStyle=(V+D)%2?"#244857":"#254b5a",O.fillRect(G,C,F,F),O.strokeStyle="#355968",O.strokeRect(G,C,F,F),O.fillStyle="#8ba49455",O.fillRect(G+23,C+23,4,4))}for(let D=3;D<i.map.h-1;D+=4)for(let V=3;V<i.map.w-1;V+=4){let J=V*F,G=D*F;O.strokeStyle="#6896a3",O.lineWidth=8,O.beginPath(),O.moveTo(J-38,G-22),O.lineTo(J+17,G-22),O.lineTo(J+17,G+28),O.stroke(),O.strokeStyle="#8eb5bb",O.lineWidth=3,O.stroke(),O.fillStyle="#183b4c",O.fillRect(J-35,G+2,35,27),O.strokeStyle="#517989",O.lineWidth=2;for(let C=0;C<4;C++)O.beginPath(),O.moveTo(J-30,G+7+C*5),O.lineTo(J-5,G+7+C*5),O.stroke()}function oe(D){if(r)return;let V=n?Math.min(.15,(D-n)/1e3):0;if(n=D,!i.paused&&!i.ended)for(s+=V;s>=1/120;)gu(i,1/120,{direction:y()}),s-=1/120;else s=0;q(),D-o>100&&(o=D,P()),a=requestAnimationFrame(oe)}return P(),a=requestAnimationFrame(oe),d.focus({preventScroll:!0}),()=>{r=!0,cancelAnimationFrame(a),E.forEach(D=>D()),c?.remove(),m.forEach(D=>URL.revokeObjectURL(D))}}var ki=document.querySelector("#app"),tr="intro",Fi=0,Vt="pipe",bi=null,Be={},Fa={},Ua=!1,Mu=0,ka=null,el=0,$n=null,Qe;try{Qe=JSON.parse(localStorage.getItem("thermoquest.final.v1"))||{}}catch{Qe={}}Qe={stars:[0,0,0,0],character:2,completed3D:[],...Qe};(!Array.isArray(Qe.stars)||Qe.stars.length!==4)&&(Qe.stars=[0,0,0,0]);Array.isArray(Qe.completed3D)||(Qe.completed3D=[]);(!Number.isInteger(Qe.character)||Qe.character<0||Qe.character>3)&&(Qe.character=2);var za=()=>{try{localStorage.setItem("thermoquest.final.v1",JSON.stringify(Qe))}catch{}},Le=e=>document.querySelector(e),ai=e=>[...document.querySelectorAll(e)],Va=(e,t=1)=>Number.isFinite(e)?e.toFixed(t):"\u2014";var bu=["Amjad","Hashim","Mohammed","Ebrahim"],ir={q:30,w:8,flow:1,caseIndex:0,r:8,rho:2,t1:300,t3:1200},yr="power",Oa="steam";function ta(e=""){return`<header class="topbar"><div class="row"><div class="logo">\u2697 Thermo<span>Quest</span></div>${e?`<span class="mode-label">${e}</span>`:""}</div><nav class="top-actions"><button class="secondary small" data-nav="home">Home</button><button class="secondary small" data-action="guide">Field guide</button><button class="secondary small" data-action="about">About</button></nav></header>`}function g1(e,t=45){return`<canvas class="avatar" data-avatar="${e}" width="24" height="30" style="width:${t}px;height:${t*1.25}px" aria-label="${bu[e]} character portrait"></canvas>`}function Yn(){return'<footer class="footer"><span>CSE301 \xB7 Final Course Project \xB7 Section 2</span><span>Yanbu Industrial College \xB7 Team ThermoQuest</span></footer>'}function ea(){$n?.disconnect(),$n=null,ka&&(ka(),ka=null),cancelAnimationFrame(el),tr==="intro"?v1():tr==="home"?_1():tr==="map"?x1():tr==="workshop"?S1():tr==="advisor"?M1():tr==="adventure"?b1():tr==="project"&&D1(),A1(),P1(),I1()}function Eu(e){tr=e,ea(),window.scrollTo(0,0)}function v1(){ki.innerHTML=`<main class="intro"><section class="intro-art" aria-label="Illustrated energy island"><img class="intro-world" src="./assets/world.png" alt="ThermoQuest illustrated energy island"><div class="art-copy"><div class="art-tag">BUILD \xB7 EXPLORE \xB7 DISCOVER</div><h2>A little curiosity.<br>A world of energy.</h2></div></section><section class="intro-panel" dir="ltr"><div class="college"><div class="college-mark">YIC</div><div>Yanbu Industrial College</div></div><div class="eyebrow">Final Course Project \xB7 Section 2</div><h1>Thermo<span>Quest</span></h1><p class="subtitle">An AI-Powered Thermodynamics Adventure</p><div class="course"><strong>CSE301</strong><strong>Introduction to Artificial Intelligence</strong></div><div class="eyebrow">Prepared by</div><table class="team"><tbody>${es.map(([e,t])=>`<tr><td>${e}</td><td>${t}</td></tr>`).join("")}</tbody></table><div class="supervisor"><span class="muted">Supervised by</span><strong>Dr. Bander Ayed M Allogmany</strong></div><div class="intro-actions"><a class="gold intro-action" href="https://colab.research.google.com/drive/1LRsSCTlzT7kSg3sop93it0ViWWMBxk6x?usp=sharing" target="_blank" rel="noopener noreferrer">AI &amp; Machine Learning Core</a><button class="secondary intro-action" data-nav="home">Start the Game</button></div><div class="intro-footer">Four engineers. One energy adventure.</div></section></main>`}function _1(){ki.innerHTML=ta()+`<main class="shell"><section class="hero"><div><div class="eyebrow">Your energy adventure starts here</div><h1>Small machines.<br>Big discoveries.</h1><p class="muted">Build a working cycle, rescue the factory and discover how intelligent agents make decisions.</p><div class="row"><span class="badge">${Qe.stars.reduce((e,t)=>e+t,0)} / 12 workshop stars</span><span class="badge">${Qe.completed3D.length} / 4 factory stations</span></div></div><div class="hero-art"><img class="home-world" src="./assets/world.png" alt="Illustrated energy island"></div></section><section class="mode-grid"><article class="card mode-card"><div class="mode-icon">\u25A6</div><h2>2D Workshop</h2><p>Pick your parts, connect the loop and bring four thermal stations to life.</p><button class="teal" data-nav="map">Open workshop</button></article><article class="card mode-card"><div class="mode-icon">\u25C8</div><h2>3D Adventure</h2><p>Explore a real 3D engineering plant. Restore four stations while four distinct robots challenge you.</p><button class="gold" data-nav="adventure">Enter the factory</button></article><article class="card mode-card"><div class="mode-icon">\u2727</div><h2>Cycle Advisor</h2><p>Describe your goal. See a cycle recommendation, its rule and the engineering behind it.</p><button class="teal" data-nav="advisor">Find your cycle</button></article><article class="card mode-card"><div class="mode-icon">\u2699</div><h2>Project game</h2><p>Three hearts, four robots and an industrial grid. Solve simple questions to repair your plant.</p><button class="gold" data-nav="project">Play Project game</button></article></section><div class="row spread" style="margin-top:30px"><div><div class="eyebrow">Choose your engineer</div><p class="muted" style="margin:7px 0 0">Same abilities. Your own character.</p></div><button class="secondary small" data-action="checks">Run project checks</button></div><div class="character-row">${bu.map((e,t)=>`<button class="character ${Qe.character===t?"selected":""}" data-character="${t}">${g1(t)}<span>${e}<small>${["Yellow hard hat","Tall engineer","Safety glasses","Bearded engineer"][t]}</small></span></button>`).join("")}</div>${Yn()}</main>`}function x1(){ki.innerHTML=ta("2D Workshop")+`<main class="shell"><div class="row spread"><div><div class="eyebrow">Adventure map</div><h1 style="font-size:3rem;margin:10px 0">Four stations. One island.</h1></div><span class="badge">${Qe.stars.reduce((e,t)=>e+t,0)} / 12 stars</span></div><p class="muted">Start at Frost Harbor. Complete a station to unlock the next one.</p><div class="map illustrated-map"><img class="world-map" src="./assets/world.png" alt="An island with cold storage, village homes and a power plant"><div class="map-stations">${Zt.map((e,t)=>`<button class="station-pin" data-mission="${t}" ${t>0&&!Qe.stars[t-1]?"disabled":""}><span class="pin-icon">${Ft[e.cycle].icon}</span><b>${e.place}</b><span class="stars">${"\u2605".repeat(Qe.stars[t])}${"\u2606".repeat(3-Qe.stars[t])}</span></button>`).join("")}</div></div><div class="advisor-bar"><img class="thermo-advisor" src="./assets/thermo.png" alt="Thermo AI Advisor"><div class="bubble"><strong>Your engineering partner</strong><p>Each workshop has one specific goal. Build the cycle first, then tune its energy inputs.</p></div><button class="secondary" data-nav="advisor">Ask Cycle Advisor</button></div>${Yn()}</main>`}function Tu(e){Fi=e,Fa=ts(Zt[e]),Be={},Ua=!1,Mu=0,Vt="part:0",bi=null,Eu("workshop")}function wu(e){return`<div class="goal-strip"><span class="goal-icon">\u25CE</span><div><span class="eyebrow">Mission ${e.id+1} \xB7 ${Ft[e.cycle].short}</span><strong>${e.goal}</strong></div></div>`}function il(e,t){return e.fields.map(([i,r,a,n,s,o])=>`<div class="field"><label for="input-${i}">${r} <span class="muted">(${a})</span></label><div class="numeric"><button data-step="${i}" data-delta="-${o}" aria-label="Decrease ${r}">\u2212</button><input id="input-${i}" data-value="${i}" type="number" min="${n}" max="${s}" step="${o}" value="${t[i]}"><button data-step="${i}" data-delta="${o}" aria-label="Increase ${r}">+</button></div><input type="range" aria-label="${r}" data-range="${i}" min="${n}" max="${s}" step="${o}" value="${t[i]}"><div class="limits"><span>${n} ${a}</span><span>${s} ${a}</span></div></div>`).join("")}function rl(e,t,i="kW"){let r=t.cop!=null;return`<div class="big-metric"><span>${r?"COP":"Thermal efficiency \u03B7"}</span><strong>${Va(r?t.cop:t.eta*100,2)}${r?"":"%"}</strong></div><div class="metric-grid">${[["Heat absorbed",t.qin],["Heat rejected",t.qout],["Work input",t.win],["Work output",t.wout],["Net work",t.net]].filter(([,a])=>a!=null).map(([a,n])=>`<div class="metric"><small>${a}</small><strong>${Va(n)} <small style="display:inline">${i}</small></strong></div>`).join("")}</div>`}function S1(){let e=Zt[Fi],t=Ft[e.cycle];ki.innerHTML=ta("2D Workshop")+`<main class="shell"><div class="row spread"><div><div class="eyebrow">${e.place}</div><h2 style="margin:7px 0">${e.title}</h2></div><button class="secondary small" data-nav="map">Adventure map</button></div>${wu(e)}<div class="workshop"><div><div class="board-wrap"><div class="board-toolbar"><button class="small ${Vt==="pipe"?"active":"secondary"}" data-tool="pipe">Pipe</button><button class="small ${Vt==="move"?"active":"secondary"}" data-tool="move">Move</button><button class="small ${Vt==="erase"?"active":"secondary"}" data-tool="erase">Remove</button><button class="small secondary" data-tool="energy:workin">\u26A1 Work in</button><button class="small secondary" data-tool="energy:workout">\u26A1 Work out</button><button class="small secondary" data-tool="energy:heatin">\u{1F525} Heat in</button><button class="small secondary" data-tool="energy:heatout">\u2744 Heat out</button><button class="small secondary" id="clear-board">Clear</button><button class="small secondary" id="example-board">Guided layout</button></div><div class="energy-frame" id="energy-frame"><svg id="energy-wires" class="energy-wires" viewBox="0 0 1000 740" preserveAspectRatio="none" aria-hidden="true"></svg><button class="boundary-port port-top" data-port="heatin" title="Connect heat input to a component"><span>\u2193 Heat IN \xB7 Qin</span><strong id="port-qin">0 kW</strong></button><button class="boundary-port port-left" data-port="workin" title="Connect work input to a component"><span>Win \u2192</span><strong id="port-win">0 kW</strong></button><div class="board" id="board" role="group" aria-label="Cycle assembly grid"></div><button class="boundary-port port-right" data-port="workout" title="Connect work output to a component"><span>Wout \u2192</span><strong id="port-wout">0 kW</strong></button><button class="boundary-port port-bottom" data-port="heatout" title="Connect heat output to a component"><span>\u2193 Heat OUT \xB7 Qout</span><strong id="port-qout">0 kW</strong></button></div><div class="inventory">${t.parts.map((i,r)=>`<button data-tool="part:${r}" class="${Vt==="part:"+r?"active":""}" draggable="true" data-part="${r}">${or(i)}<span>${i}</span></button>`).join("")}</div><div class="port-legend"><span>\u2501 Fluid: teal</span><span>\u2501 Work: blue</span><span>\u2501 Heat: amber</span></div><div id="connection" class="status">Place a component or draw pipes by tapping cells.</div></div><div class="advisor-bar"><img class="thermo-advisor" src="./assets/thermo.png" alt="Thermo AI Advisor"><div class="bubble"><strong>Engineering partner</strong><p id="hint-text">Place components and pipes. Then choose each heat/work connection and tap the matching component.</p></div><button class="secondary small" id="hint">Hint</button></div></div><aside class="card panel"><div class="eyebrow">Live energy desk</div><h3 style="margin-top:8px">Tune your station</h3>${il(e,Fa)}<div id="metrics"></div><button class="gold" id="run" style="width:100%">Run station \u25B6</button><div id="run-result" class="status" aria-live="polite">Build the loop, then test your settings.</div></aside></div>${Yn()}</main>`,Ba(),yu(),$n=new ResizeObserver(()=>Au()),$n.observe(Le("#energy-frame")),ai("[data-port]").forEach(i=>i.onclick=()=>{Vt="energy:"+i.dataset.port,bi=null,ai("[data-tool]").forEach(r=>r.classList.toggle("active",r.dataset.tool===Vt)),ai("[data-port]").forEach(r=>r.classList.toggle("active",r===i)),Le("#hint-text").textContent="Energy cable selected. Tap the equipment that exchanges "+i.dataset.port.replace("in"," input").replace("out"," output")+"."}),al(e,Fa,yu),Le("#clear-board").onclick=()=>{Be={},Ba()},Le("#example-board").onclick=()=>{Ua=!0,Be={},[8,12,26,22].forEach((i,r)=>Be[i]={kind:"part",order:r,energy:as(e.cycle)[r]}),[9,10,11,19,25,24,23,15].forEach(i=>Be[i]={kind:"pipe"}),Ba(),Le("#hint-text").textContent="Guided layout is ready. Follow 1 \u2192 2 \u2192 3 \u2192 4 around the loop. Now tune the energy values."},ai("[data-tool]").forEach(i=>i.onclick=()=>{Vt=i.dataset.tool,bi=null,ai("[data-tool]").forEach(r=>r.classList.toggle("active",r.dataset.tool===Vt))}),ai("[data-part]").forEach(i=>i.ondragstart=r=>r.dataTransfer.setData("text/plain",i.dataset.part)),Le("#hint").onclick=()=>{Ua=!0,Le("#hint-text").textContent=`Attach work input to compressor/pump, work output to turbine, heat input to evaporator/boiler/heater, and heat output to condenser/cooler. Cycle order: ${t.parts.join(" \u2192 ")} \u2192 ${t.parts[0]}. ${t.equation}. Try ${Object.entries(e.reference).map(([i,r])=>`${i}=${r}`).join(", ")}.`},Le("#run").onclick=()=>{Mu++;let i=aa(Be),r=ns(Be,e.cycle),a=ra(e,Fa,i.ok&&r.ok),n=Le("#run-result");if(n.className="status "+(a.ok?"good":"bad"),n.textContent=a.ok?`Station complete! ${Ua?"\u2605\u2605":"\u2605\u2605\u2605"} ${a.message}`:i.ok?r.ok?a.message:r.message:i.message,a.ok){Le("#energy-frame").classList.add("running");let s=Ua?2:3;if(Qe.stars[Fi]=Math.max(Qe.stars[Fi],s),za(),Fi<3){let o=document.createElement("button");o.className="teal small",o.textContent="Next station",o.style.marginTop="10px",o.onclick=()=>Tu(Fi+1),n.append(document.createElement("br"),o)}}}}function Ba(){let e=Ft[Zt[Fi].cycle],t=Le("#board");if(!t)return;t.innerHTML=Array.from({length:35},(a,n)=>{let s=Be[n],o=Hi(n,7,5).filter(c=>Be[c]),l="\xB7";if(s?.kind==="pipe"){let c=o.reduce((h,d)=>h|(d===n-7?1:d===n+1?2:d===n+7?4:8),0);l={3:"\u2514",6:"\u250C",12:"\u2510",9:"\u2518",5:"\u2502",10:"\u2500",7:"\u251C",11:"\u2534",13:"\u2524",14:"\u252C",15:"\u253C"}[c]||"\u25AA"}return`<button class="cell ${s?.kind||""} ${bi===n?"selected":""}" data-cell="${n}" aria-label="Grid ${n%7+1},${Math.floor(n/7)+1}${s?", "+(s.kind==="part"?e.parts[s.order]:"pipe"):""}" draggable="${s?.kind==="part"}">${s?.kind==="part"?`<span class="equipment-art">${or(e.parts[s.order])}</span><span class="part-name">${s.order+1}. ${e.parts[s.order]}</span><span class="flow">${{workin:"\u26A1 IN",workout:"\u26A1 OUT",heatin:"\u{1F525} IN",heatout:"\u2744 OUT"}[s.energy]||""}</span>`:s?`${L1(n)}`:""}</button>`}).join(""),ai("[data-cell]").forEach(a=>{let n=+a.dataset.cell;a.onclick=()=>{if(Vt==="erase")delete Be[n];else if(Vt==="pipe")Be[n]?Be[n].kind==="pipe"&&delete Be[n]:Be[n]={kind:"pipe"};else if(Vt.startsWith("energy:")){if(Be[n]?.kind==="part"){let s=Vt.slice(7);Be[n].energy=Be[n].energy===s?null:s}}else if(Vt==="move")bi==null&&Be[n]?bi=n:bi!=null&&(Be[n]||(Be[n]=Be[bi],delete Be[bi]),bi=null);else if(Vt.startsWith("part:")){let s=+Vt.split(":")[1];Object.keys(Be).forEach(o=>{Be[o].kind==="part"&&Be[o].order===s&&delete Be[o]}),Be[n]={kind:"part",order:s}}Ba()},a.ondragover=s=>s.preventDefault(),a.ondrop=s=>{s.preventDefault();let o=s.dataTransfer.getData("text/plain");if(o.startsWith("move:")){let l=+o.slice(5);!Be[n]&&Be[l]&&(Be[n]=Be[l],delete Be[l])}else if(/^[0-3]$/.test(o)){let l=+o;Object.keys(Be).forEach(c=>{Be[c].kind==="part"&&Be[c].order===l&&delete Be[c]}),Be[n]={kind:"part",order:l}}Ba()},a.ondragstart=s=>s.dataTransfer.setData("text/plain","move:"+n)}),Le("#energy-frame").classList.remove("running"),Au();let i=aa(Be),r=ns(Be,Zt[Fi].cycle);Le("#connection").className="status "+(i.ok&&r.ok?"good":""),Le("#connection").textContent=i.ok?r.ok?"Closed loop and energy connections verified. Ready to run.":r.message:"Assembly check: "+i.message}function al(e,t,i,r=document){let a=(n,s)=>{let o=e.fields.find(l=>l[0]===n);Number.isFinite(s)&&(t[n]=Math.max(o[3],Math.min(o[4],Math.round(s/o[5])*o[5])),r.querySelector(`[data-value="${n}"]`).value=t[n],r.querySelector(`[data-range="${n}"]`).value=t[n],i())};r.querySelectorAll("[data-value]").forEach(n=>{n.oninput=()=>{t[n.dataset.value]=n.value===""?NaN:Number(n.value),i()},n.onchange=()=>a(n.dataset.value,Number(n.value))}),r.querySelectorAll("[data-range]").forEach(n=>n.oninput=()=>a(n.dataset.range,Number(n.value))),r.querySelectorAll("[data-step]").forEach(n=>n.onclick=()=>a(n.dataset.step,t[n.dataset.step]+Number(n.dataset.delta)))}function yu(){let e=Zt[Fi],t=lr(e.cycle,Fa);Le("#metrics").innerHTML=rl(e.cycle,t);for(let[i,r]of[["qin",t.qin],["qout",t.qout],["win",t.win],["wout",t.wout]]){let a=Le("#port-"+i);a&&(a.textContent=Va(r,2)+" kW")}Le("#energy-frame")?.classList.remove("running")}function y1(e){return e==="rankine"?[["flow","Steam flow","kg/s",.5,5,.5]]:e==="cooling"||e==="heating"?[["q",e==="cooling"?"Cooling load QL":"Heating load QH","kW",10,100,1],["w","Work input","kW",5,25,.5]]:e==="brayton"?[["r","Pressure ratio","\u2014",2,16,1],["t1","Compressor inlet T1","K",280,330,5],["t3","Turbine inlet T3","K",900,1500,25]]:e==="otto"?[["r","Compression ratio","\u2014",6,12,1],["q","Heat added","kJ/kg",100,1e3,25]]:[["r","Compression ratio","\u2014",14,22,1],["rho","Cutoff ratio","\u2014",1.5,2.5,.1],["q","Heat added","kJ/kg",100,1e3,25]]}function M1(){let e=is(yr,Oa),t=Ft[e.cycle],i=y1(e.cycle);ki.innerHTML=ta("Cycle Advisor")+`<main class="shell"><div class="eyebrow">Explainable engineering AI</div><h1 style="font-size:3rem;margin:12px 0">The right cycle starts<br>with the right question.</h1><p class="muted">Rule-based cycle selection, transparent engineering calculations, and a trained ML energy estimator below.</p><div class="advisor-layout"><aside class="card"><h3>What do you need?</h3><div class="field"><label for="goal">Engineering goal</label><select id="goal"><option value="power" ${yr==="power"?"selected":""}>Generate useful power</option><option value="cooling" ${yr==="cooling"?"selected":""}>Cool a space</option><option value="heating" ${yr==="heating"?"selected":""}>Heat a space</option></select></div>${yr==="power"?`<div class="field"><label for="source">Available source / application</label><select id="source">${[["steam","Water and steam"],["gas","Gas turbine"],["spark","Spark-ignition engine"],["diesel","Compression-ignition engine"]].map(([r,a])=>`<option value="${r}" ${Oa===r?"selected":""}>${a}</option>`).join("")}</select></div>`:""}<div class="status good">${e.rule}</div><p class="note">Agent type: Simple Reflex. It applies explicit rules to your current selections. It does not learn from past users.</p><hr style="border:0;border-top:1px solid var(--line)"><h3>Operating inputs</h3>${e.cycle==="rankine"?`<div class="field"><label for="steam-case">Given steam-state case</label><select id="steam-case">${qa.map((r,a)=>`<option value="${a}" ${a===ir.caseIndex?"selected":""}>${r.name}</option>`).join("")}</select></div>`:""}${il({fields:i},ir)}</aside><section class="card"><div class="row spread"><span class="badge">${t.icon} Recommended cycle</span><button class="secondary small" id="advisor-export">Export this case</button></div><h2 style="margin:20px 0 8px">${t.name}</h2><p class="muted">${t.description}</p><div class="cycle-flow">${[0,1,3,2].map(r=>`<div class="cycle-node"><b>State / step ${r+1}</b>${t.parts[r]}</div>`).join("")}</div><p class="note" style="padding-top:0">Flow sequence: 1 \u2192 2 \u2192 3 \u2192 4 \u2192 1. The lower row is read from right to left.</p><div class="formula">${t.equation}</div><div id="advisor-results" aria-live="polite"></div></section></div>${Sl(e.cycle)}${Yn()}</main>`,Le("#goal").onchange=r=>{yr=r.target.value,ea()},Le("#source")&&(Le("#source").onchange=r=>{Oa=r.target.value,ir.r=Oa==="diesel"?18:8,ea()}),Le("#steam-case")&&(Le("#steam-case").onchange=r=>{ir.caseIndex=+r.target.value,Qo()}),al({fields:i},ir,Qo),Qo(),yl(ki,e.cycle),Le("#advisor-export").onclick=()=>{let r={cycle:t.name,rule:e.rule,inputs:ir,results:$a(e.cycle,ir),date:new Date().toISOString()};R1("ThermoQuest-advisor-case.json",JSON.stringify(r,null,2),"application/json")}}function Qo(){let e=is(yr,Oa).cycle;try{let t=$a(e,ir),i=["brayton","otto","diesel"].includes(e)?"kJ/kg":"kW";Le("#advisor-results").innerHTML=rl(e,t,i)+`<p class="note">${t.basis}</p>${e==="rankine"?'<div class="formula">Wp = \u1E41(h2 \u2212 h1)<br>Wt = \u1E41(h3 \u2212 h4)<br>Qin = \u1E41(h3 \u2212 h2)<br>Qout = \u1E41(h4 \u2212 h1)</div>':""}${t.t2?`<p class="note">Compressor outlet T2 = ${Va(t.t2)} K \xB7 Turbine outlet T4 = ${Va(t.t4)} K</p>`:""}<div class="status">Change an input to compare results. ${e==="rankine"?"Flow scales power and heat together; it does not change this case\u2019s efficiency.":e==="otto"||e==="diesel"?"Heat input scales specific work; cycle ratios determine ideal efficiency.":""}</div>`}catch(t){Le("#advisor-results").innerHTML=`<div class="status bad">${t.message}</div>`}}function b1(){ki.innerHTML=ta("3D Adventure")+`<main class="adventure full-3d"><div class="adventure-layout"><section><div class="row spread" style="margin:0 0 14px"><div><span class="mode-label">Industrial plant \xB7 real 3D</span><h2 style="margin:5px 0">Commission your engineering plant</h2></div><div class="row"><span class="view3d-tag">3D \xB7 WEBGL</span><button class="secondary small" id="toggle-observatory">Robots & map</button><button class="secondary small" id="factory-help">Help</button></div></div><div class="viewport-wrap"><canvas class="viewport" id="factory" width="480" height="270" tabindex="0" aria-label="3D industrial factory. W A S D move, arrows turn, drag to look up or down, E interact, Space jump."></canvas><div class="hud"><span class="hud-pill" id="health">Integrity 100%</span><span class="hud-pill" id="factory-progress">Stations 0 / 4</span></div><div class="work-order-overlay"><span>ACTIVE WORK ORDER</span><strong id="active-order">Cooling station</strong><small id="active-distance">Find a station and press E</small></div><div class="crosshair"></div></div><div class="controls-row"><div class="touch-pad"><span></span><button data-key="w" aria-label="Move forward">\u25B2</button><span></span><button data-key="arrowleft" aria-label="Turn left">\u25C0</button><button data-key="s" aria-label="Move backward">\u25BC</button><button data-key="arrowright" aria-label="Turn right">\u25B6</button></div><div><button class="gold" id="interact">Interact \xB7 E</button> <button class="secondary" id="pause">Pause</button><button class="secondary" id="view-toggle">Third-person</button><button class="secondary" id="jump">Jump</button><button class="secondary" id="quality">Quality: Smooth</button></div><span class="mode-label">WASD move \xB7 drag to look \xB7 E interact \xB7 Shift run \xB7 Space jump</span></div><div id="factory-message" class="factory-message" aria-live="polite">Find a glowing station. Open the minimap to plan your route.</div><div class="legend-chips"><span style="color:#70ddd9">\u2744 Cooling</span><span style="color:#ffc680">\u2600 Heating</span><span style="color:#d0b3ff">\u2668 Steam</span><span style="color:#ffe18e">\u2726 Gas turbine</span><span>Green: repair / recharge</span></div></section><aside class="card agents-panel"><div class="row spread"><h3 style="margin:0">Robot observatory</h3><button class="secondary small" id="toggle-map">Map</button></div><p class="muted" style="font-size:.9rem;margin:10px 0">Watch four decision mechanisms in the same factory.</p><canvas id="minimap" width="252" height="252" style="width:100%;max-width:252px;image-rendering:pixelated;border-radius:8px" aria-label="Factory minimap"></canvas>${[["reflex","Simple Reflex","#ff8585"],["model","Model-Based Reflex","#bdadff"],["goal","Goal-Based \xB7 BFS","#ffcf76"],["utility","Utility-Based","#88e2ba"]].map(([i,r,a])=>`<div class="agent-card"><strong style="color:${a}">\u25CF ${r}</strong><span id="agent-${i}">Initializing\u2026</span></div>`).join("")}<button class="secondary small" id="reset-factory" style="margin-top:12px">Restart factory run</button></aside></div></main>`;let e=Object.fromEntries(["health","factory-progress","factory-message","active-order","active-distance"].map(i=>[i,Le("#"+i)])),t=(i,r)=>{e[i].textContent!==r&&(e[i].textContent=r)};ka=hu({canvas:Le("#factory"),mapCanvas:Le("#minimap"),character:Qe.character,completed:Qe.completed3D,onInteract:(i,r)=>E1(i,r),onComplete:i=>{Qe.completed3D.includes(i)||(Qe.completed3D.push(i),za())},onAgent:(i,r)=>{let a=Le("#agent-"+i);a&&(a.textContent=r)},onStatus:({health:i,completed:r,message:a,activeMission:n,distance:s})=>{t("health",`Integrity ${Math.round(i)}%`),t("factory-progress",`Stations ${r} / 4`),t("factory-message",a),n!=null?(t("active-order",Zt[n].title),t("active-distance",s+" m \xB7 E to interact")):(t("active-order","All stations operational"),t("active-distance","Energy island restored"))}}),Le("#toggle-observatory").onclick=()=>Le(".agents-panel").classList.toggle("open"),Le("#factory-help").onclick=()=>Ga("Factory briefing","<p>Restore four colored stations. Walk close and press <b>E</b> or tap Interact to solve each energy challenge. Calculations pause the factory so you can concentrate.</p><p>Robots reduce your integrity on contact. Goal and utility agents can temporarily disrupt a station; revisit it and interact to repair it. Green pads restore your integrity.</p><p>The minimap shows walls, stations, your character and four robots. The observatory explains their live decisions. Your repaired stations persist, while each new run starts with full integrity.</p><p>Rendering uses Three.js and true 3D industrial equipment, lighting, shadows and modeled robots. Drag to look in any direction. Use Third-person to see your selected engineer. Desktop: Shift runs, Space jumps and V changes camera. WebGL hardware acceleration is required.</p>"),Le("#reset-factory").onclick=()=>{Qe.completed3D=[],za(),ea()}}function E1(e,t){let i=Zt[e],r=ts(i);Ga(i.title,`${wu(i)}<p class="muted">Cycle: ${Ft[i.cycle].name}. Use the energy balance to meet the goal.</p><div id="station-fields">${il(i,r)}</div><div id="station-metrics"></div><div class="formula">${Ft[i.cycle].equation}</div><div class="row" style="margin-top:15px"><button class="gold" id="station-run">Restore station</button><button class="secondary" id="station-hint">Show worked example</button></div><div class="status" id="station-result" aria-live="polite">Enter your settings, then restore the station.</div>`,()=>t(!1));let a=()=>Le("#station-metrics").innerHTML=rl(i.cycle,lr(i.cycle,r));al(i,r,a,Le(".modal")),a(),Le("#station-hint").onclick=()=>{Le("#station-result").textContent=`Given example: ${Object.entries(i.reference).map(([n,s])=>n+"="+s).join(", ")}. ${Ft[i.cycle].equation}`},Le("#station-run").onclick=()=>{let n=ra(i,r);Le("#station-result").className="status "+(n.ok?"good":"bad"),Le("#station-result").textContent=n.message,n.ok&&(Ha(!1),t(!0))}}var tl=null;function Ga(e,t,i=null){Le(".modal-backdrop")&&Ha();let r=document.createElement("div");r.className="modal-backdrop",r.innerHTML=`<section class="modal" role="dialog" aria-modal="true" aria-label="${e}"><div class="row spread"><h2 style="margin:0">${e}</h2><button class="secondary small" id="close-modal" aria-label="Close dialog">\u2715</button></div><div style="margin-top:20px">${t}</div></section>`,document.body.append(r),tl=i,Le("#close-modal").onclick=()=>Ha(),r.onclick=a=>{a.target===r&&Ha()},Le("#close-modal").focus()}function Ha(e=!0){Le(".modal-backdrop")?.remove();let t=tl;tl=null,e&&t?.(),Le("#factory")?.focus()}function T1(){Ga("Field guide",'<p>ThermoQuest connects transparent engineering calculations with explicit AI decision mechanisms.</p><table><thead><tr><th>Module</th><th>What it demonstrates</th></tr></thead><tbody><tr><td>Cycle Advisor</td><td>Knowledge represented as IF\u2013THEN rules. Current goal and application determine the recommendation.</td></tr><tr><td>2D Workshop</td><td>Graph connectivity, component order, explicit heat/work connections and an energy-balance goal. The player designs the loop.</td></tr><tr><td>Reflex robot</td><td>Current line of sight \u2192 chase or patrol.</td></tr><tr><td>Model-based robot</td><td>Partial observation plus remembered last-seen location.</td></tr><tr><td>Goal-based robot</td><td>Explicit sabotage goal, BFS route planning, dynamic obstacle avoidance.</td></tr><tr><td>Utility robot</td><td>Evaluate chase, sabotage and recharge; choose maximum utility.</td></tr></tbody></table><h3 style="margin-top:25px">Engineering boundaries</h3><p>Workshop challenges use specified heat and work. The advisor adds ideal air-standard cycles and three illustrative Rankine enthalpy cases. It does not calculate real steam properties from temperature and pressure. The ML prediction panel uses Python-trained Polynomial, Linear and Decision Tree regressors on 120 synthetic energy cases. It estimates COP or efficiency; the recommendation itself remains rule-based.</p><h3>Energy convention</h3><p>Heat and work magnitudes are positive. Wnet = Wout \u2212 Win. A refrigerator or heat pump consumes net work. Thermal efficiency applies to power cycles; COP applies to cooling or heating.</p><h3>Stars</h3><p>Three stars for completing a workshop independently; two stars when using a hint or guided layout. Replays keep your best score. Factory progress is separate.</p><h3>PEAS \xB7 factory robots</h3><p>Performance: reach goals, avoid walls, manage energy. Environment: factory map, stations, player, robots and moving barriers. Actuators: movement, chase, disruption, recharge. Sensors: position, line of sight, station status and battery. The model-based robot stores past observations.</p><p class="note">Your progress is stored in this browser. Clear browser data to remove it. Export advisor cases before submitting your results.</p>')}function w1(){Ga("About the project",`<div class="eyebrow">Yanbu Industrial College</div><h2 style="margin-top:12px">ThermoQuest</h2><p>CSE301 \u2014 Introduction to Artificial Intelligence<br><b>Final Course Project \xB7 Section 2</b></p><table class="team">${es.map(([e,t])=>`<tr><td>${e}</td><td>${t}</td></tr>`).join("")}</table><p>Supervised by<br><b>Dr. Bander Ayed M Allogmany</b></p><p class="note">This edition uses HTML/CSS/JavaScript and Three.js. Industrial equipment and character geometry are adapted from the teammate edition; island and assistant artwork come from the original team project. Character names and project identity follow the team project. Four agent mechanisms and a KNN energy estimator are implemented explicitly; no external AI account is required.</p>`)}function A1(){ai("[data-nav]").forEach(e=>e.onclick=()=>Eu(e.dataset.nav)),ai("[data-mission]").forEach(e=>e.onclick=()=>Tu(+e.dataset.mission)),ai("[data-character]").forEach(e=>e.onclick=()=>{Qe.character=+e.dataset.character,za(),ea()}),ai("[data-action]").forEach(e=>e.onclick=()=>({guide:T1,about:w1,checks:C1})[e.dataset.action]())}function R1(e,t,i){let r=URL.createObjectURL(new Blob([t],{type:i})),a=document.createElement("a");a.href=r,a.download=e,a.click(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}function C1(){let e=[],t=(r,a)=>e.push([r,!!a]);for(let r of Zt)t(`${Ft[r.cycle].short}: reference solution`,ra(r,r.reference).ok);t("Input range enforced in calculation engine",!ra(Zt[0],{q:1e6,w:1}).ok),t("Simple Reflex: hidden player \u2192 patrol",na("reflex",{visible:!1,patrol:1}).action==="patrol"),t("Model-Based Reflex remembers hidden player",na("model",{visible:!1,self:1,patrol:2},{lastSeen:8}).target===8),t("Utility selection changes with battery",rs({energy:0,playerDistance:10,stationDistance:10,stationValue:1}).action==="recharge"),t("BFS finds an obstacle-avoiding route",Mr(0,8,3,3,new Set([1,4])).length===5);let i={};[8,12,26,22].forEach((r,a)=>i[r]={kind:"part",order:a}),[9,10,11,19,25,24,23,15].forEach(r=>i[r]={kind:"pipe"}),t("Correct circuit accepted",aa(i).ok),i[17]={kind:"pipe"},t("Extra branch rejected",!aa(i).ok),t("Rankine case A: reference efficiency",Math.abs($a("rankine",{flow:1,caseIndex:0}).eta-790/2790)<1e-10),Ga("Project checks",`<p><b>${e.filter(r=>r[1]).length} / ${e.length} checks passed.</b> These smoke checks cover core behavior; they are not a user study or independent experimental evaluation.</p><div class="result-list">${e.map(([r,a])=>`<div class="${a?"pass":""}">${a?"\u2713":"\u2715"} ${r}</div>`).join("")}</div>`)}function P1(){ai("[data-avatar]").forEach(e=>{let t=e.getContext("2d"),i=+e.dataset.avatar;t.clearRect(0,0,24,30),t.fillStyle=["#e2a92c","#336877","#448998","#cf6a39"][i],t.fillRect(5,18,14,10),t.fillStyle="#183749",t.fillRect(6,27,4,3),t.fillRect(14,27,4,3),t.fillStyle="#e9ad7b",t.fillRect(7,7,11,12),t.fillRect(2,19,3,7),t.fillRect(19,19,3,7),t.fillStyle="#383129",t.fillRect(6,5,13,5),i===0&&(t.fillStyle="#ffd35f",t.fillRect(5,4,15,5),t.fillRect(3,8,19,2)),t.fillStyle="#142d43",t.fillRect(9,11,2,2),t.fillRect(15,11,2,2),i===2&&(t.strokeStyle="#193342",t.strokeRect(7,10,6,4),t.strokeRect(13,10,6,4)),i===3&&(t.fillStyle="#52392f",t.fillRect(8,15,10,5)),t.fillStyle="#f7f5dc",t.fillRect(10,16,4,1)})}function I1(){let e=ai("[data-art]");if(!e.length)return;let t=performance.now(),i=matchMedia("(prefers-reduced-motion: reduce)").matches;function r(a){for(let n of e){n.width=384,n.height=n.dataset.art==="intro"?480:180;let s=n.getContext("2d"),o=n.width,l=n.height,c=(a-t)/1e3;s.fillStyle="#b9dbd3",s.fillRect(0,0,o,l),s.fillStyle="#dcebe0",[[20,30],[160,48],[290,20]].forEach(([h,d])=>{s.fillRect(h,d,55,12),s.fillRect(h+12,d-8,30,8)}),s.fillStyle="#86b9b1";for(let h=0;h<8;h++){let d=h*65,u=l*.43+Math.sin(h)*17;s.fillRect(d,u,60,l-u),s.fillRect(d+15,u-12,30,15)}s.fillStyle="#71a984",s.fillRect(0,l*.62,o,l*.38),s.fillStyle="#91c096",s.fillRect(0,l*.7,o,l*.3),s.strokeStyle="#e6d9ad",s.lineWidth=23,s.beginPath(),s.moveTo(-20,l*.88),s.bezierCurveTo(o*.3,l*.53,o*.7,l*1.1,o+20,l*.72),s.stroke();for(let h=0;h<4;h++){let d=30+h*90,u=l*.62+h%2*25;s.fillStyle=["#f0e9d2","#e5b16c","#d4d8d2","#e7cf89"][h],s.fillRect(d,u-40,60,45),s.fillStyle="#23485b",s.fillRect(d+7,u-25,13,18),s.fillRect(d+27,u-25,24,18),s.fillStyle="#647f81",s.fillRect(d+10,u-55,9,15);for(let f=0;f<3;f++){let v=(c*8+f*11)%38;s.fillStyle="#ffffff88",s.fillRect(d+6+f*4,u-60-v,12+f*2,9+f*2)}}for(let h=0;h<9;h++){let d=(h*59+13)%o,u=l*.68+h%3*25;s.fillStyle="#447851",s.fillRect(d,u,5,23),s.fillStyle="#387457",s.fillRect(d-10,u-15,25,20),s.fillStyle="#539967",s.fillRect(d-6,u-22,18,14)}n.dataset.art==="intro"&&(s.fillStyle="#2e644f",s.fillRect(0,l*.86,o,l*.14))}i||(el=requestAnimationFrame(r))}el=requestAnimationFrame(r)}document.addEventListener("keydown",e=>{if(e.key==="Escape"&&Le(".modal-backdrop")&&Ha(),e.key==="Tab"&&Le(".modal-backdrop")){let t=[...Le(".modal").querySelectorAll('button,input,select,[tabindex="0"]')];if(!t.length)return;let i=t[0],r=t.at(-1);e.shiftKey&&document.activeElement===i?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),i.focus())}});ea();function L1(e){let t=e%7,i=Math.floor(e/7),r=[];t>0&&Be[e-1]&&r.push([0,50]),t<6&&Be[e+1]&&r.push([100,50]),i>0&&Be[e-7]&&r.push([50,0]),i<4&&Be[e+7]&&r.push([50,100]);let a=r.length?r.map(([n,s])=>`M50 50L${n} ${s}`).join(" "):"M10 50H90";return`<svg class="tile-pipe-art" viewBox="0 0 100 100" aria-hidden="true"><path d="${a}" stroke="#4e8198" stroke-width="17" fill="none" stroke-linecap="round"/><path d="${a}" stroke="#9ee9ed" stroke-width="9" fill="none" stroke-linecap="round"/><path class="fluid-motion" d="${a}" stroke="#219cae" stroke-width="3" fill="none" stroke-dasharray="8 10"/></svg>`}function Au(){let e=Le("#energy-wires"),t=Le("#energy-frame"),i=Le("#board");if(!e||!t||!i)return;let r=t.getBoundingClientRect();if(!r.width||!r.height)return;let a=1e3/r.width,n=740/r.height,s=(u,f)=>[(u-r.left)*a,(f-r.top)*n],o=i.getBoundingClientRect(),l=(o.left-r.left)*a-14,c=(o.right-r.left)*a+14,h={workin:"#3e9de0",workout:"#3e9de0",heatin:"#efac36",heatout:"#efac36"},d="";for(let[u,f]of Object.entries(Be)){if(f.kind!=="part"||!h[f.energy])continue;let v=f.energy,_=i.querySelector(`[data-cell="${u}"]`),m=t.querySelector(`[data-port="${v}"]`);if(!_||!m)continue;let p=_.getBoundingClientRect(),x=m.getBoundingClientRect(),E=s(p.left+p.width/2,p.top+p.height/2),y,T,A;if(v==="heatin")y=s(x.left+x.width/2,x.bottom),T=s(p.left+p.width/2,p.top),A=`M${y} V${T[1]-16} H${T[0]} V${T[1]}`;else if(v==="heatout"){let g=E[0]>500,b=g?c:l;y=s(g?p.right:p.left,p.top+p.height/2),T=s(x.left+x.width/2,x.top),A=`M${y} H${b} V${T[1]-16} H${T[0]} V${T[1]}`}else v==="workin"?(y=s(x.right,x.top+x.height/2),T=s(p.left,p.top+p.height/2),A=`M${y} H${T[0]-16} V${T[1]} H${T[0]}`):(y=s(p.right,p.top+p.height/2),T=s(x.left,x.top+x.height/2),A=`M${y} H${T[0]-16} V${T[1]} H${T[0]}`);d+=`<path d="${A}" fill="none" stroke="#ffffffdd" stroke-width="9"/><path d="${A}" fill="none" stroke="${h[v]}" stroke-width="4" marker-end="url(#arrow-${v})"/><path class="energy-motion" d="${A}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 12"/>`}e.innerHTML="<defs>"+Object.entries(h).map(([u,f])=>`<marker id="arrow-${u}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${f}"/></marker>`).join("")+"</defs>"+d}function D1(){ki.innerHTML=ta("Project game")+xu(),ka=Su({root:ki,onFinish:e=>{Qe.projectBest=Qe.projectBest==null?e.seconds:Math.min(Qe.projectBest,e.seconds),za()}})}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
