const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./vrc-import-DidG9_V3.js","./three.module-DOt2UTHH.js","./three-vrm.module-CdIjNLhO.js"])))=>i.map(i=>d[i]);
import{A as e,B as t,D as n,Ft as r,Gt as i,H as a,Ht as o,I as s,It as c,Kt as l,Lt as u,O as d,Ot as f,Pt as p,Qt as m,R as h,S as g,St as _,Tt as v,V as y,Wt as b,Yt as x,Zt as S,_n as C,an as w,bn as T,bt as E,cn as D,d as O,f as k,fn as ee,g as te,gn as A,gt as j,h as M,i as ne,j as N,k as re,ln as ie,nt as P,on as ae,p as F,qt as I,r as L,st as R,t as oe,ut as se,v as ce,vn as le,vt as z,w as ue,wn as B,wt as de,x as V,xn as fe,xt as H,yn as U,yt as W}from"./three.module-DOt2UTHH.js";import{c as pe,l as G,n as me}from"./three-vrm.module-CdIjNLhO.js";import{a as he,f as ge,g as _e,h as ve,l as ye,m as be,n as xe,p as Se,t as Ce,u as we}from"./index-CJcdmR4P.js";import{i as Te,n as Ee,r as K,t as De,worldOf as q}from"./worlds-Caait8SH.js";var J=class e extends W{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new V(8355711):new V(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,l=n.shader||e.ReflectorShader,u=n.multisample===void 0?4:n.multisample,d=new c,f=new T,p=new T,h=new T,g=new z,_=new T(0,0,-1),v=new fe,b=new T,x=new T,S=new fe,C=new z,w=new B(a,o,{samples:u,type:y}),E=new m({name:l.name===void 0?`unspecified`:l.name,uniforms:A.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=w.texture,E.uniforms.color.value=i,E.uniforms.textureMatrix.value=C,this.material=E,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(p.setFromMatrixPosition(r.matrixWorld),h.setFromMatrixPosition(n.matrixWorld),g.extractRotation(r.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),b.subVectors(p,h),b.dot(f)>0&&this.forceUpdate===!1)return;b.reflect(f).negate(),b.add(p),g.extractRotation(n.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(h),x.subVectors(p,_),x.reflect(f).negate(),x.add(p),i.position.copy(b),i.up.set(0,1,0),i.up.applyMatrix4(g),i.up.reflect(f),i.lookAt(x),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),C.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),C.multiply(i.projectionMatrix),C.multiply(i.matrixWorldInverse),C.multiply(r.matrixWorld),d.setFromNormalAndCoplanarPoint(f,p),d.applyMatrix4(i.matrixWorldInverse),v.set(d.normal.x,d.normal.y,d.normal.z,d.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(S.x=(Math.sign(v.x)+a.elements[8])/a.elements[0],S.y=(Math.sign(v.y)+a.elements[9])/a.elements[5],S.z=-n.far,S.w=1):(S.x=(Math.sign(v.x)+a.elements[8])/a.elements[0],S.y=(Math.sign(v.y)+a.elements[9])/a.elements[5],S.z=-1,S.w=(1+a.elements[10])/a.elements[14]),v.multiplyScalar(2/v.dot(S)),a.elements[2]=v.x,a.elements[6]=v.y,i.isOrthographicCamera?(a.elements[10]=v.z-s,a.elements[14]=v.w-1):(a.elements[10]=v.z+1-s,a.elements[14]=v.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(w),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let u=n.viewport;u!==void 0&&e.state.viewport(u),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};J.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Oe(e){return e?JSON.stringify(e):``}var ke=class{parts;deco=null;shown=``;constructor(e,t){this.parts=ge(e),this.hide(t?.hp??[]);try{e.scene.updateMatrixWorld(!0);let t=e.humanoid,n=t.getRawBoneNode(`head`),r=t.getNormalizedBoneNode(`head`);if(n&&r){let t=r.getWorldPosition(new T),i=new T;e.lookAt?e.lookAt.getLookAtWorldPosition(i):i.copy(t).add(new T(0,.06,.03));let a=n.getWorldQuaternion(new o),s=n.getWorldScale(new T).x;this.deco=new Se(e,n,a,s,i.sub(t))}}catch(e){console.warn(`[space] deco`,e)}this.set(t)}set(e){let t=Oe(e??null);t!==this.shown&&(this.shown=t,this.hide(e?.hp??[]),this.deco?.apply(be(e?.dc),!1))}update(e,t){this.deco?.update(e,t)}hide(e){let t=new Set(e);for(let e of this.parts)e.mesh.visible=!t.has(e.key)}},Ae=Math.PI/2,je=(e,t)=>[e,0,-t],Me=(e,t)=>[e,0,t],Ne=e=>[0,-e,0],Pe=e=>[0,e,0],Y=e=>[e,0,0];function Fe(e){let t={};for(let[n,r]of Object.entries(e)){let e=n.startsWith(`left`)?`right`+n.slice(4):n.startsWith(`right`)?`left`+n.slice(5):n;t[e]=[r[0],-r[1],-r[2]]}return t}var Ie={hips:[-Ae,-Ae,0],rightUpperLeg:Y(-.45),rightLowerLeg:Y(.75),leftUpperLeg:[-.85,0,-.1],leftLowerLeg:Y(1.15),leftFoot:Y(.35),rightFoot:Y(.35),rightUpperArm:Me(-1.4,1.2),rightLowerArm:Pe(1.3),leftUpperArm:je(-.6,1.4),leftLowerArm:Ne(.8),spine:Y(.2),chest:Y(.1),neck:[.15,0,.2]},Le={"lie-back":{label:`あおむけ寝`,hips:.12,lie:!0,eye:.15,bones:{hips:[-Ae,0,0],leftUpperLeg:[-.06,0,.07],rightUpperLeg:[-.02,0,-.07],leftLowerLeg:Y(.1),rightLowerLeg:Y(.05),leftFoot:Y(.45),rightFoot:Y(.45),leftUpperArm:je(0,1.3),rightUpperArm:Me(0,1.3),leftLowerArm:Ne(.3),rightLowerArm:Pe(.3),neck:Y(.15)}},"lie-right":{label:`右向き寝`,hips:.17,lie:!0,eye:.2,bones:Ie},"lie-left":{label:`左向き寝`,hips:.17,lie:!0,eye:.2,bones:Fe(Ie)},prone:{label:`うつぶせ寝`,hips:.11,lie:!0,eye:.15,bones:{hips:[Ae,0,0],leftUpperLeg:[0,0,.06],rightUpperLeg:[0,0,-.06],leftLowerLeg:Y(.05),rightLowerLeg:Y(.05),leftFoot:Y(1.1),rightFoot:Y(1.1),leftUpperArm:je(.05,1.35),rightUpperArm:Me(.05,1.35),leftLowerArm:Ne(.2),rightLowerArm:Pe(.2),spine:Y(-.05),neck:[0,1.1,0]}},wariza:{label:`女の子座り`,hips:.15,lie:!1,eye:.55,bones:{leftUpperLeg:[-1.5,-Ae,0],rightUpperLeg:[-1.5,Ae,0],leftLowerLeg:Y(2.6),rightLowerLeg:Y(2.6),leftFoot:Y(1),rightFoot:Y(1),leftUpperArm:je(-.35,1.42),rightUpperArm:Me(-.35,1.42),leftLowerArm:Ne(.15),rightLowerArm:Pe(.15),spine:Y(.1),neck:[.05,0,.12]}},"hug-knees":{label:`体育座り`,hips:.19,lie:!1,eye:.6,bones:{leftUpperLeg:[-2.55,0,.08],rightUpperLeg:[-2.55,0,-.08],leftLowerLeg:Y(2.45),rightLowerLeg:Y(2.45),leftFoot:Y(.1),rightFoot:Y(.1),leftUpperArm:je(-1,1.25),rightUpperArm:Me(-1,1.25),leftLowerArm:Ne(1.6),rightLowerArm:Pe(1.6),spine:Y(.4),chest:Y(.15),neck:Y(-.35)}},seiza:{label:`正座`,hips:.21,lie:!1,eye:.62,bones:{leftUpperLeg:[-1.4,0,.03],rightUpperLeg:[-1.4,0,-.03],leftLowerLeg:Y(2.95),rightLowerLeg:Y(2.95),leftFoot:Y(1.4),rightFoot:Y(1.4),leftUpperArm:je(-.5,1.4),rightUpperArm:Me(-.5,1.4),leftLowerArm:Ne(.9),rightLowerArm:Pe(.9),neck:Y(.08)}}};Ce.map(e=>({id:e,label:Le[e].label}));function Re(e){return Le[e]??null}var ze=[`hips`,`spine`,`chest`,`neck`,`leftUpperLeg`,`rightUpperLeg`,`leftLowerLeg`,`rightLowerLeg`,`leftFoot`,`rightFoot`,`leftUpperArm`,`rightUpperArm`,`leftLowerArm`,`rightLowerArm`],Be=[0,0,0],Ve=4,He={thigh:1,knee:1.8},Ue={idle:{leg:0,knee:0,arm:0,lean:0,bounce:0,crouch:0},walk:{leg:.38,knee:.45,arm:.32,lean:.03,bounce:.015,crouch:0},jog:{leg:.55,knee:.8,arm:.5,lean:.08,bounce:.03,crouch:0},run:{leg:.8,knee:1.25,arm:.75,lean:.2,bounce:.05,crouch:0},crouch:{leg:0,knee:0,arm:0,lean:0,bounce:0,crouch:1},sneak:{leg:.25,knee:.3,arm:.15,lean:0,bounce:.01,crouch:.85}},We={idle:0,walk:.85,jog:.62,run:.45,crouch:0,sneak:1.1},Ge=1.2,X={thigh:1.1,knee:1.9,foot:.8,drop:.38,lean:.35},Ke=[[0,{thighL:-.15,thighR:.2,kneeL:.25,kneeR:.1,footL:.45,footR:.5,armUp:.9,armL:-1.3,armR:-1.1,elbow:.25,spine:-.1,neck:.05}],[.42,{thighL:-1.25,thighR:-.7,kneeL:1.9,kneeR:1.5,footL:.15,footR:.1,armUp:.85,armL:-.35,armR:-.2,elbow:.6,spine:.25,neck:-.2}],[.85,{thighL:-.4,thighR:-.2,kneeL:.45,kneeR:.35,footL:-.05,footR:-.05,armUp:.7,armL:.05,armR:.15,elbow:.35,spine:.12,neck:-.08}]],qe=[[0,{thighL:-.5,thighR:.45,kneeL:.5,kneeR:.35,footL:.3,footR:.55,armUp:.35,armL:.7,armR:-1.2,elbow:.5,spine:-.02,neck:.05}],[.42,{thighL:-1.35,thighR:.6,kneeL:.35,kneeR:1.7,footL:-.1,footR:.4,armUp:.55,armL:.9,armR:-1.3,elbow:.45,spine:.3,neck:-.25}],[.85,{thighL:-.6,thighR:-.1,kneeL:.4,kneeR:.7,footL:-.1,footR:.1,armUp:.6,armL:.3,armR:-.4,elbow:.4,spine:.2,neck:-.1}]],Je={thigh:.6,knee:1.2,down:.06,up:.3};function Ye(e){return e*e*(3-2*e)}function Xe(e,t){let n=t=>{let n=Math.min(1,Math.max(0,e)),r=0;for(;r<t.length-2&&n>t[r+1][0];)r++;let[i,a]=t[r],[o,s]=t[r+1],c=Ye(Math.min(1,Math.max(0,(n-i)/(o-i)))),l={};for(let e of Object.keys(a))l[e]=a[e]+(s[e]-a[e])*c;return l},r=n(Ke);if(t<=0)return r;let i=n(qe);for(let e of Object.keys(r))r[e]+=(i[e]-r[e])*t;return r}function Ze(e){return e<0?0:e<Je.down?Ye(e/Je.down):1-Ye(Math.min(1,(e-Je.down)/Je.up))}var Qe=class{vrm;phase=0;now={leg:0,knee:0,arm:0,lean:0,bounce:0,crouch:0};t=0;blinkAt=2;blinkFrom=-1;mouth=0;wasJump=!1;jumpFrom=0;leap=0;jumpW=0;landAt=-10;lastJump=Xe(1,0);poseW=0;pose=null;poseNow={};poseHips=1;flip;hips0;thighLen;shinLen;constructor(e){this.vrm=e,this.flip=e.meta?.metaVersion===`0`?-1:1,this.hips0=this.bone(`hips`)?.position.y??0,this.thighLen=this.bone(`leftLowerLeg`)?.position.length()||.4,this.shinLen=this.bone(`leftFoot`)?.position.length()||.4}bone(e){return this.vrm.humanoid?.getNormalizedBoneNode(e)??null}set(e,t,n,r,i=0,a=0){let o=this.bone(e);if(!o)return;let s=this.poseW;if(s>.001){let a=this.poseNow[e]??Be;t+=(a[0]+i-t)*s,n+=(a[1]-n)*s,r+=(a[2]-r)*s}o.rotation.set((t+a)*this.flip,n,r*this.flip)}get posing(){return this.poseW}update(e,t,n,r){this.t+=e;let i=t===`jump`;i&&!this.wasJump&&(this.jumpFrom=this.t,this.leap=Math.min(1,Math.max(0,(this.now.leg-Ue.walk.leg)/(Ue.run.leg-Ue.walk.leg)))),!i&&this.wasJump&&(this.landAt=this.t),this.wasJump=i;let a=1-Math.exp(-e*10),o=Re(t);if(o&&(this.poseW<.01&&(this.poseNow={...o.bones},this.poseHips=o.hips),this.pose=o),this.poseW+=(+!!o-this.poseW)*(1-Math.exp(-e*Ve)),this.pose){let t=1-Math.exp(-e*Ve),n={};for(let e of ze){let r=this.poseNow[e]??Be,i=this.pose.bones[e]??Be;n[e]=[r[0]+(i[0]-r[0])*t,r[1]+(i[1]-r[1])*t,r[2]+(i[2]-r[2])*t]}this.poseNow=n,this.poseHips+=(this.pose.hips-this.poseHips)*t}let s=this.pose?.lie?4*this.poseW*(1-this.poseW):0;if(i)this.now.crouch-=this.now.crouch*a;else{let r=o?`idle`:t,i=Ue[r];for(let e of Object.keys(i))this.now[e]+=(i[e]-this.now[e])*a;this.phase+=n*We[r]*Math.PI*2*e}this.jumpW+=(+!!i-this.jumpW)*(1-Math.exp(-e*(i?30:16))),i&&(this.lastJump=Xe((this.t-this.jumpFrom)/De,this.leap));let c=this.lastJump,l=this.jumpW,u=(e,t)=>e+(t-e)*l,d=Ze(this.t-this.landAt),f=this.now,p=Math.sin(this.phase),m=Math.sin(this.t*1.6)*.02,h=Math.max(0,Math.sin(this.phase+Math.PI/2))*f.knee,g=Math.max(0,Math.sin(this.phase-Math.PI/2))*f.knee,_=Je.thigh*d,v=Je.knee*d,y=f.crouch,b=u(-p*f.leg,c.thighL)-_-y*X.thigh,x=u(p*f.leg,c.thighR)-_-y*X.thigh,S=u(h+.05,c.kneeL)+v+y*X.knee,C=u(g+.05,c.kneeR)+v+y*X.knee;this.set(`leftUpperLeg`,b,0,0,0,-s*He.thigh),this.set(`rightUpperLeg`,x,0,0,0,-s*He.thigh),this.set(`leftLowerLeg`,S,0,0,0,s*He.knee),this.set(`rightLowerLeg`,C,0,0,0,s*He.knee),this.set(`leftFoot`,u(0,c.footL)+_-v-y*X.foot,0,0),this.set(`rightFoot`,u(0,c.footR)+_-v-y*X.foot,0,0);let w=Ge-u(0,c.armUp)-d*.35-y*.15;this.set(`leftUpperArm`,u(p*f.arm,c.armL)-d*.25-y*.35,0,-w+m*.5),this.set(`rightUpperArm`,u(-p*f.arm,c.armR)-d*.25-y*.35,0,w-m*.5);let T=u(.18+f.arm*.7,c.elbow)+d*.3+y*.3;this.set(`leftLowerArm`,0,-T,0),this.set(`rightLowerArm`,0,T,0);let E=1-l,D=f.lean+y*X.lean;this.set(`spine`,u(D,c.spine)+m+d*.3,-p*f.arm*.15*E,0,m),this.set(`chest`,m*.5,-p*f.arm*.1*E,0,m*.5),this.set(`neck`,u(-D*.6,c.neck)-d*.2,0,0),this.set(`hips`,0,0,0);let O=this.bone(`hips`);if(O){let e=this.thighLen*(1-Math.cos(_))+this.shinLen*(1-Math.cos(v-_)),t=this.hips0*(1-y*X.drop)+(-Math.abs(Math.cos(this.phase))*f.bounce*2+f.bounce)*(1-l)-e;O.position.y=t+(this.hips0*this.poseHips-t)*this.poseW}let k=this.vrm.expressionManager;if(k){this.t>this.blinkAt&&(this.blinkFrom=this.t,this.blinkAt=this.t+2+Math.random()*3);let t=this.t-this.blinkFrom;k.setValue(`blink`,t<.15?1-Math.abs(t-.075)/.075:0),this.mouth+=((r?.35+.35*Math.abs(Math.sin(this.t*14)):0)-this.mouth)*(1-Math.exp(-e*18)),k.setValue(`aa`,this.mouth)}}},$e=`dcneo-space`,et=`key`,tt=`avatars`,nt=`meta`;function rt(){return new Promise((e,t)=>{let n=indexedDB.open($e,1);n.onupgradeneeded=()=>{let e=n.result;e.objectStoreNames.contains(et)||e.createObjectStore(et),e.objectStoreNames.contains(tt)||e.createObjectStore(tt,{keyPath:`h`}),e.objectStoreNames.contains(nt)||e.createObjectStore(nt,{keyPath:`h`})},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)})}async function Z(e,t,n){let r=await rt();try{return await new Promise((i,a)=>{let o=r.transaction([e],t),s=n(o.objectStore(e));o.oncomplete=()=>i(s?s.result:void 0),o.onerror=()=>a(o.error),o.onabort=()=>a(o.error)})}finally{r.close()}}var it=null;function at(){return it??=(async()=>{let e=await Z(et,`readonly`,e=>e.get(`k`));if(e)return e;let t=await crypto.subtle.generateKey({name:`AES-GCM`,length:256},!1,[`encrypt`,`decrypt`]);await Z(et,`readwrite`,e=>e.add(t,`k`)).catch(()=>{});let n=await Z(et,`readonly`,e=>e.get(`k`));if(!n)throw Error(`no key`);return n})().catch(e=>{throw it=null,e}),it}async function ot(e){try{let t=await Z(tt,`readonly`,t=>t.get(e));if(!t)return null;try{let n=await crypto.subtle.decrypt({name:`AES-GCM`,iv:t.iv},await at(),t.data);return Z(nt,`readwrite`,n=>void n.put({h:e,size:t.data.byteLength,used:Date.now()})).catch(()=>{}),{k:t.k,data:n}}catch{return await st(e).catch(()=>{}),null}}catch{return null}}async function st(e){await Z(tt,`readwrite`,t=>void t.delete(e)),await Z(nt,`readwrite`,t=>void t.delete(e))}var ct=`space-perf`,lt=33.4,ut=6e4,dt=1e3;function ft(){try{return localStorage.getItem(ct)===`legacy`}catch{return!1}}function pt(e=200){return new Promise(t=>{let n=!1,r=()=>{n||(n=!0,clearTimeout(i),t())},i=setTimeout(r,e);requestAnimationFrame(()=>setTimeout(r,0))})}function mt(e,t){return e.length?e[Math.min(e.length-1,Math.floor(t*e.length))]:0}function ht(e){let t=[...e].sort((e,t)=>e-t);return{p50:mt(t,.5),p95:mt(t,.95),p99:mt(t,.99),max:t.length?t[t.length-1]:0}}var gt=1e3;function _t(e){return Math.max(lt,e*2)}var Q=e=>Math.round(e*10)/10,vt=class{mode;gaps=[];work=[];calls=0;tris=0;last=0;since=performance.now();watches=new Set;hitches=0;limits=null;constructor(e){this.mode=e}frame(e,t,n,r,i=0){let a=this.last?e-this.last:0;if(!(a>gt)&&a>0){let e=_t(i);this.limits=this.limits?[Math.min(this.limits[0],e),Math.max(this.limits[1],e)]:[e,e],this.gaps.push(a),a>e&&this.hitches++;for(let t of this.watches)a>t.worst&&(t.worst=a),a>e&&t.hitches++,t.limit=Math.max(t.limit,e)}for(let t of this.watches)t.shownAt!==null&&e-t.shownAt>dt&&this.endWatch(t,e);this.last=e,this.work.push(t),this.calls+=n.calls,this.tris+=n.triangles,e-this.since>=ut&&this.summary(e,n,r)}watch(e){let t={label:e,start:performance.now(),shownAt:null,worst:0,hitches:0,limit:lt,steps:{}};return this.watches.add(t),{steps:t.steps,shown:()=>{t.steps.total=performance.now()-t.start,t.shownAt=performance.now()},failed:()=>this.watches.delete(t)}}endWatch(e,t){this.watches.delete(e);let n=Object.entries(e.steps).map(([e,t])=>`${e} ${Math.round(t)}`).join(` `);console.info(`[space] avatar shown (${e.label}, ${this.mode}): ${n} ms; worst frame ${Q(e.worst)}ms, ${e.hitches} over ${Q(e.limit)}ms, till ${Math.round(t-e.start)}ms`)}summary(e,t,n){let r=Math.max(1,this.work.length),i=ht(this.gaps),a=ht(this.work),o=performance.memory,s=o?`${Math.round(o.usedJSHeapSize/1048576)}MB`:`-`,[c,l]=this.limits??[lt,lt],u=c===l?`${Q(c)}`:`${Q(c)}-${Q(l)}`;console.info(`[space] perf ${Math.round((e-this.since)/1e3)}s (${this.mode}) frames ${this.gaps.length} gap p50/p95/p99/max ${Q(i.p50)}/${Q(i.p95)}/${Q(i.p99)}/${Q(i.max)}ms over${u} ${this.hitches} work p50/p95/max ${Q(a.p50)}/${Q(a.p95)}/${Q(a.max)}ms draw calls ${Math.round(this.calls/r)} tris ${Math.round(this.tris/r)} programs ${t.programs} textures ${t.textures} geometries ${t.geometries} avatars ${n} heap ${s}`),this.gaps=[],this.hitches=0,this.limits=null,this.work=[],this.calls=0,this.tris=0,this.since=e}left(e){let t=performance.memory,n=t?`${Math.round(t.usedJSHeapSize/1048576)}MB`:`-`;console.info(`[space] left (${this.mode}): programs ${e.programs} textures ${e.textures} geometries ${e.geometries} heap ${n}`)}},yt=`spaceFromUnitypackage`;async function bt(e,t,n={},r=!1){let i=performance.now(),a=async e=>{n[e]=(n[e]??0)+performance.now()-i,r||await pt(),i=performance.now()},o;if(e){let{vrmFromUnityPackage:e}=await he(async()=>{let{vrmFromUnityPackage:e}=await import(`./vrc-import-DidG9_V3.js`).then(e=>e.t);return{vrmFromUnityPackage:e}},__vite__mapDeps([0,1,2]),import.meta.url);o=await e(t),o.scene.userData[yt]=!0,await a(`parse`)}else{let e=new _e;e.register(e=>new pe(e,{autoUpdateHumanBones:!0}));let n=await e.parseAsync(t,``),r=n.userData.vrm;if(!r)throw Error(`not a VRM`);await a(`parse`),G.removeUnnecessaryVertices(n.scene),await a(`vertices`),G.combineSkeletons(n.scene),G.rotateVRM0(r),await a(`skeleton`),o=r}return await ye(o.scene).catch(()=>{}),await a(`textures`),ve(o.scene),Ct(o.scene),n.materials=performance.now()-i,o}function xt(e){let t=new Set;if(typeof ImageBitmap<`u`)for(let n of we(e.scene))n.image instanceof ImageBitmap&&t.add(n.image);G.deepDispose(e.scene);for(let e of t)e.close()}var St=1;function Ct(e,t=55){let n=1/Math.tan(j.degToRad(t)/2),r=new Set;return e.traverse(e=>{let t=e;if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material]){let t=e;t.isMToonMaterial&&!r.has(t)&&t.outlineWidthMode===me.ScreenCoordinates&&(r.add(t),t.outlineWidthFactor=t.outlineWidthFactor*St/n,t.outlineWidthMode=me.WorldCoordinates)}}),r.size}var wt=30,Tt={min:.3,max:30},Et={min:.05,max:50},Dt=.008,Ot=class{camera;things=new Map;ray=new l;held=null;at=new T;turned=new o;moved=!1;nudged=!1;constructor(e){this.camera=e,this.ray.far=wt}get holding(){return this.held!==null}get heldThing(){return this.held}add(e,t={}){this.things.set(e,t)}remove(e){this.held===e&&this.drop(),this.things.delete(e)}aimed(e){if(this.things.size===0)return null;this.ray.setFromCamera(new U(e?.x??0,e?.y??0),this.camera);for(let e of this.ray.intersectObjects([...this.things.keys()],!0))for(let t=e.object;t;t=t.parent)if(this.things.has(t))return t;return null}grab(e){let t=e&&this.aimed(e)||this.aimed();if(!t)return!1;this.held=t,this.moved=this.nudged=!1,this.camera.updateMatrixWorld(),t.updateMatrixWorld();let n=t.getWorldPosition(new T);this.at.copy(this.camera.worldToLocal(n));let r=this.camera.getWorldQuaternion(new o);return this.turned.copy(r.invert().multiply(t.getWorldQuaternion(new o))),this.things.get(t)?.onGrab?.(t),!0}drop(){let e=this.held;if(!e)return;this.held=null;let t=this.things.get(e);this.moved&&t?.onChange?.(e,!0),t?.onDrop?.(e)}turn(e,t,n){if(this.held){if(n){let t=this.camera.getWorldQuaternion(new o),n=t.clone().multiply(this.turned);n.premultiply(new o().setFromAxisAngle(new T(0,1,0),e*Dt)),this.turned.copy(t.invert().multiply(n))}else{let n=new o().setFromAxisAngle(new T(0,1,0),e*Dt),r=new o().setFromAxisAngle(new T(1,0,0),t*Dt);this.turned.premultiply(n.multiply(r))}this.nudged=!0}}square(){if(!this.held)return;this.camera.updateMatrixWorld();let e=this.camera.getWorldQuaternion(new o),t=e.clone().multiply(this.turned);this.turned.copy(e.invert().multiply(At(t))),this.nudged=!0}push(e){if(!this.held)return;let t=this.at.length();if(t<1e-6)return;let n=Math.min(Tt.max,Math.max(Tt.min,t*Math.exp(-e*.0015)));this.at.multiplyScalar(n/t),this.nudged=!0}resize(e){let t=this.held;if(!t)return;let n=Math.min(Et.max,Math.max(Et.min,t.scale.x*Math.exp(-e*.0015)));t.scale.setScalar(n),this.nudged=!0}follow(){let e=this.held;if(!e)return;if(!e.parent)return this.drop();this.camera.updateMatrixWorld();let t=this.camera.localToWorld(this.at.clone()),n=this.camera.getWorldQuaternion(new o).multiply(this.turned);e.parent.updateMatrixWorld();let r=e.parent.getWorldQuaternion(new o),i=e.parent.worldToLocal(t),a=r.invert().multiply(n),s=this.nudged||i.distanceToSquared(e.position)>1e-8||a.angleTo(e.quaternion)>1e-4;e.position.copy(i),e.quaternion.copy(a),e.updateMatrixWorld(!0),this.nudged=!1,s&&(this.moved=!0,this.things.get(e)?.onChange?.(e,!1))}dispose(){this.held=null,this.things.clear()}},kt=[new T(1,0,0),new T(0,1,0),new T(0,0,1)];function At(e){let t=new z().makeRotationFromQuaternion(e),n=new T,r=new T;t.extractBasis(n,r,new T);let i=(e,t)=>{let n=-1,r=-1;for(let i=0;i<3;i++){if(i===t)continue;let a=Math.abs(e.dot(kt[i]));a>r&&(r=a,n=i)}return{i:n,v:kt[n].clone().multiplyScalar(e.dot(kt[n])<0?-1:1)}},a=i(n,-1),s=i(r,a.i),c=new T().crossVectors(a.v,s.v);return new o().setFromRotationMatrix(new z().makeBasis(a.v,s.v,c))}var jt={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},Mt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Nt=new p(-1,1,1,-1,0,1),Pt=new class extends F{constructor(){super(),this.setAttribute(`position`,new s([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new s([0,2,0,0,2,0],2))}},Ft=class{constructor(e){this._mesh=new W(Pt,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Nt)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},It=class extends Mt{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof m?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=A.clone(e.uniforms),this.material=new m({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ft(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Lt=class extends Mt{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Rt=class extends Mt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},zt=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new U);this._width=n.width,this._height=n.height,t=new B(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:y}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new It(jt),this.copyPass.material.blending=0,this.timer=new ee}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}Lt!==void 0&&(r instanceof Lt?n=!0:r instanceof Rt&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new U);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Bt=class extends Mt{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new V}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Vt={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:`x`,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new U},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new z},cameraProjectionMatrixInverse:{value:new z},cameraWorldMatrix:{value:new z},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new T(-1,-1,-1)},sceneBoxMax:{value:new T(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Ht={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ut={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Wt(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),r=Gt(t),i=r.length,a=new Uint8Array(i*4);for(let e=0;e<i;++e){let t=r[e],n=2*Math.PI*t/i,o=new T(Math.cos(n),Math.sin(n),0).normalize();a[e*4]=(o.x*.5+.5)*255,a[e*4+1]=(o.y*.5+.5)*255,a[e*4+2]=127,a[e*4+3]=255}let o=new n(a,t,t);return o.wrapS=I,o.wrapT=I,o.needsUpdate=!0,o}function Gt(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var Kt={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:qt(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new U},cameraProjectionMatrixInverse:{value:new z},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function qt(e,t,n){let r=Jt(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function Jt(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new T(Math.cos(a),Math.sin(a),o))}return r}var Yt=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,ee=v-w+2*d,te=g-1+3*d,A=_-1+3*d,j=v-1+3*d,M=c&255,ne=l&255,N=u&255,re=this.perm[M+this.perm[ne+this.perm[N]]]%12,ie=this.perm[M+y+this.perm[ne+b+this.perm[N+x]]]%12,P=this.perm[M+S+this.perm[ne+C+this.perm[N+w]]]%12,ae=this.perm[M+1+this.perm[ne+1+this.perm[N+1]]]%12,F=.6-g*g-_*_-v*v;F<0?r=0:(F*=F,r=F*F*this._dot3(this.grad3[re],g,_,v));let I=.6-T*T-E*E-D*D;I<0?i=0:(I*=I,i=I*I*this._dot3(this.grad3[ie],T,E,D));let L=.6-O*O-k*k-ee*ee;L<0?a=0:(L*=L,a=L*L*this._dot3(this.grad3[P],O,k,ee));let R=.6-te*te-A*A-j*j;return R<0?o=0:(R*=R,o=R*R*this._dot3(this.grad3[ae],te,A,j)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,ee=T>E?8:0,te=w>D?4:0,A=T>D?2:0,j=+(E>D),M=O+k+ee+te+A+j,ne=+(a[M][0]>=3),N=+(a[M][1]>=3),re=+(a[M][2]>=3),ie=+(a[M][3]>=3),P=+(a[M][0]>=2),ae=+(a[M][1]>=2),F=+(a[M][2]>=2),I=+(a[M][3]>=2),L=+(a[M][0]>=1),R=+(a[M][1]>=1),oe=+(a[M][2]>=1),se=+(a[M][3]>=1),ce=w-ne+c,le=T-N+c,z=E-re+c,ue=D-ie+c,B=w-P+2*c,de=T-ae+2*c,V=E-F+2*c,fe=D-I+2*c,H=w-L+3*c,U=T-R+3*c,W=E-oe+3*c,pe=D-se+3*c,G=w-1+4*c,me=T-1+4*c,he=E-1+4*c,ge=D-1+4*c,_e=h&255,ve=g&255,ye=_&255,be=v&255,xe=o[_e+o[ve+o[ye+o[be]]]]%32,Se=o[_e+ne+o[ve+N+o[ye+re+o[be+ie]]]]%32,Ce=o[_e+P+o[ve+ae+o[ye+F+o[be+I]]]]%32,we=o[_e+L+o[ve+R+o[ye+oe+o[be+se]]]]%32,Te=o[_e+1+o[ve+1+o[ye+1+o[be+1]]]]%32,Ee=.6-w*w-T*T-E*E-D*D;Ee<0?l=0:(Ee*=Ee,l=Ee*Ee*this._dot4(i[xe],w,T,E,D));let K=.6-ce*ce-le*le-z*z-ue*ue;K<0?u=0:(K*=K,u=K*K*this._dot4(i[Se],ce,le,z,ue));let De=.6-B*B-de*de-V*V-fe*fe;De<0?d=0:(De*=De,d=De*De*this._dot4(i[Ce],B,de,V,fe));let q=.6-H*H-U*U-W*W-pe*pe;q<0?f=0:(q*=q,f=q*q*this._dot4(i[we],H,U,W,pe));let J=.6-G*G-me*me-he*he-ge*ge;return J<0?p=0:(J*=J,p=J*J*this._dot4(i[Te],G,me,he,ge)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},Xt=class t extends Mt{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Wt(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new B(this.width,this.height,{type:y,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new m({defines:Object.assign({},Vt.defines),uniforms:A.clone(Vt.uniforms),vertexShader:Vt.vertexShader,fragmentShader:Vt.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new _,this.normalMaterial.blending=0,this.pdMaterial=new m({defines:Object.assign({},Kt.defines),uniforms:A.clone(Kt.uniforms),vertexShader:Kt.vertexShader,fragmentShader:Kt.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new m({defines:Object.assign({},Ht.defines),uniforms:A.clone(Ht.uniforms),vertexShader:Ht.vertexShader,fragmentShader:Ht.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new m({uniforms:A.clone(jt.uniforms),vertexShader:jt.vertexShader,fragmentShader:jt.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new m({uniforms:A.clone(Ut.uniforms),vertexShader:Ut.vertexShader,fragmentShader:Ut.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new Ft(null),this._originalClearColor=new V,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,n){t===void 0?(this.depthTexture=new e,this.depthTexture.format=re,this.depthTexture.type=le,this.normalRenderTarget=new B(this.width,this.height,{minFilter:f,magFilter:f,type:y,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0):(this.depthTexture=t,this.normalTexture=n,this._renderGBuffer=!1);let r=+!!this.normalTexture,i=this.depthTexture===this.normalTexture?`w`:`x`;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=r,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=r,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=qt(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case t.OUTPUT.Off:break;case t.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Yt,r=e*e*4,i=new Uint8Array(r);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let a=n,o=r;i[(n*e+r)*4]=(t.noise(a,o)*.5+.5)*255,i[(n*e+r)*4+1]=(t.noise(a+e,o)*.5+.5)*255,i[(n*e+r)*4+2]=(t.noise(a,o+e)*.5+.5)*255,i[(n*e+r)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let a=new n(i,e,e,b,C);return a.wrapS=I,a.wrapT=I,a.needsUpdate=!0,a}};Xt.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Zt={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},Qt=class e extends Mt{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new U(256,256):new U(e.x,e.y),this.clearColor=new V(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new B(i,a,{type:y,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new B(i,a,{type:y,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new B(i,a,{type:y,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Zt;this.highPassUniforms=A.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new m({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new U(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=A.clone(jt.uniforms),this.blendMaterial=new m({uniforms:this.copyUniforms,vertexShader:jt.vertexShader,fragmentShader:jt.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new V,this._oldClearAlpha=1,this._basic=new E,this._fsQuad=new Ft(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new U(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new m({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new U(.5,.5)},direction:{value:new U(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new m({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Qt.BlurDirectionX=new U(1,0),Qt.BlurDirectionY=new U(0,1);var $t={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},en=class extends Mt{constructor(){super(),this.isOutputPass=!0,this.uniforms=A.clone($t.uniforms),this.material=new i({name:$t.name,uniforms:this.uniforms,vertexShader:$t.vertexShader,fragmentShader:$t.fragmentShader}),this._fsQuad=new Ft(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},g.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},tn={map:4096,half:21,bias:-4e-4,normalBias:.025,radius:3},nn={hemi:.15,sun:1.25,env:.25,probe:.5,exposure:.75,fog:1.8},rn={strength:.2,radius:.4,threshold:1.3};function an(e,t,n){let r=new w(10,48,24),i=t.clone(),a=t.clone().lerp(new V(16777215),.25),o=n.clone(),s=r.attributes.position,c=new Float32Array(s.count*3),l=new V;for(let e=0;e<s.count;e++){let t=s.getY(e)/10;t>=0?l.copy(a).lerp(i,Math.min(1,t*1.6)):l.copy(a).lerp(o,Math.min(1,-t*4)),c.set([l.r,l.g,l.b],e*3)}r.setAttribute(`color`,new k(c,3));let u=new E({vertexColors:!0,side:1}),d=new S;d.add(new W(r,u));let f=new w(1.2,16,8),p=new E({color:new V(1.8,1.7,1.5)}),m=new W(f,p);m.position.set(-3,7,5),d.add(m);let h=new oe(e),g=h.fromScene(d,.02);return h.dispose(),r.dispose(),u.dispose(),f.dispose(),p.dispose(),g.texture}var on=class{composer;gtao;bloom;constructor(e,t,n){let r=e.getDrawingBufferSize(new U),i=Math.max(1,r.x),a=Math.max(1,r.y),o=new B(i,a,{type:y,samples:4});this.composer=new zt(e,o),this.composer.addPass(new Bt(t,n)),this.gtao=new Xt(t,n,i,a),this.gtao.updateGtaoMaterial({radius:.35,distanceExponent:1,thickness:1,scale:1,samples:16}),this.gtao.blendIntensity=.45;let s=this.gtao,c=s._overrideVisibility.bind(this.gtao);s._overrideVisibility=()=>{c(),t.traverse(e=>{e.isSprite&&e.visible&&(e.visible=!1,s._visibilityCache.push(e))})},this.composer.addPass(this.gtao),this.bloom=new Qt(new U(i,a),rn.strength,rn.radius,rn.threshold),this.composer.addPass(this.bloom),this.composer.addPass(new en)}setSize(e,t,n){this.composer.setPixelRatio(n),this.composer.setSize(Math.max(1,e),Math.max(1,t))}render(){this.composer.render()}dispose(){this.gtao.dispose(),this.bloom.dispose(),this.composer.dispose()}},sn=class{static fromCubeTexture(e){let t=0,n=new T,r=new T,i=new V,a=[0,0,0,0,0,0,0,0,0],o=new ae,s=o.coefficients;for(let o=0;o<6;o++){let c=e.image[o],l=c.width,u=c.height,d=document.createElement(`canvas`);d.width=l,d.height=u;let f=d.getContext(`2d`);f.drawImage(c,0,0,l,u);let p=f.getImageData(0,0,l,u),m=p.data,h=p.width,g=2/h;for(let c=0,l=m.length;c<l;c+=4){i.setRGB(m[c]/255,m[c+1]/255,m[c+2]/255),cn(i,e.colorSpace);let l=c/4,u=-1+(l%h+.5)*g,d=1-(Math.floor(l/h)+.5)*g;switch(o){case 0:n.set(-1,d,-u);break;case 1:n.set(1,d,u);break;case 2:n.set(-u,1,-d);break;case 3:n.set(-u,-1,d);break;case 4:n.set(-u,d,1);break;case 5:n.set(u,d,-1)}let f=n.lengthSq(),p=4/(Math.sqrt(f)*f);t+=p,r.copy(n).normalize(),ae.getBasisAt(r,a);for(let e=0;e<9;e++)s[e].x+=a[e]*i.r*p,s[e].y+=a[e]*i.g*p,s[e].z+=a[e]*i.b*p}}let c=4*Math.PI/t;for(let e=0;e<9;e++)s[e].x*=c,s[e].y*=c,s[e].z*=c;return new P(o)}static async fromCubeRenderTarget(e,t){let n=e.coordinateSystem===2e3?-1:1,r=0,i=new T,a=new T,o=new V,s=[0,0,0,0,0,0,0,0,0],c=new ae,l=c.coefficients,u=t.texture.type,f=t.width,p;e.isWebGLRenderer&&(p=u===1015?new Float32Array(f*f*4):u===1016?new Uint16Array(f*f*4):new Uint8Array(f*f*4));for(let c=0;c<6;c++){e.isWebGLRenderer?await e.readRenderTargetPixelsAsync(t,0,0,f,f,p,c):p=await e.readRenderTargetPixelsAsync(t,0,0,f,f,0,c);let m=2/f;for(let e=0,h=p.length;e<h;e+=4){let h,g,_;u===1015?(h=p[e],g=p[e+1],_=p[e+2]):u===1016?(h=d.fromHalfFloat(p[e]),g=d.fromHalfFloat(p[e+1]),_=d.fromHalfFloat(p[e+2])):(h=p[e]/255,g=p[e+1]/255,_=p[e+2]/255),o.setRGB(h,g,_),cn(o,t.texture.colorSpace);let v=e/4,y=(1-(v%f+.5)*m)*n,b=1-(Math.floor(v/f)+.5)*m;switch(c){case 0:i.set(-1*n,b,y*n);break;case 1:i.set(1*n,b,-y*n);break;case 2:i.set(y,1,-b);break;case 3:i.set(y,-1,b);break;case 4:i.set(y,b,1);break;case 5:i.set(-y,b,-1)}let x=i.lengthSq(),S=4/(Math.sqrt(x)*x);r+=S,a.copy(i).normalize(),ae.getBasisAt(a,s);for(let e=0;e<9;e++)l[e].x+=s[e]*o.r*S,l[e].y+=s[e]*o.g*S,l[e].z+=s[e]*o.b*S}}let m=4*Math.PI/r;for(let e=0;e<9;e++)l[e].x*=m,l[e].y*=m,l[e].z*=m;return new P(c)}};function cn(e,t){switch(t){case x:e.convertSRGBToLinear();break;case se:case``:break;default:console.warn(`WARNING: LightProbeGenerator convertColorToLinear() encountered an unsupported color space.`)}return e}var ln={texels:112,rays:40,reach:6};function un(e,t,n,r,i,a,o,s){let c=s,l=-1,u=0;for(let s=0;s<e.length;s++){let d=e[s],f=0,p=c,m=0,h=!1;for(let e=0;e<3&&!h;e++){let s=e===0?t-d.x:e===1?n-d.y:r-d.z,c=e===0?i:e===1?a:o,l=e===0?d.hx:e===1?d.hy:d.hz;if(Math.abs(c)<1e-9){(s<-l||s>l)&&(h=!0);continue}let u=(-l-s)/c,g=(l-s)/c;if(u>g){let e=u;u=g,g=e}u>f&&(f=u,m=e),g<p&&(p=g),f>p&&(h=!0)}!h&&f>1e-4&&f<c&&(c=f,l=s,u=m)}return[l,c,u]}var dn=new Map;function fn(e,t,r){let i=JSON.stringify([e,t,r]),a=dn.get(i);if(a)return a;let o=ln.texels,s=ln.rays,c=new Uint8Array(o*o*4),l=new Uint16Array(o*o*4),u=d.toHalfFloat,f=t.map(e=>new V(e.color)),p=[],m=Math.ceil(Math.sqrt(s));for(let e=0;e<m;e++)for(let t=0;t<m;t++){let n=(e+.5)/m,r=(t+.5)/m,i=Math.sqrt(n),a=2*Math.PI*r+.37*e;p.push([i*Math.cos(a),Math.sqrt(Math.max(0,1-n)),i*Math.sin(a)])}for(let n=0;n<o;n++){let i=(n+.5)/o,a=e/2-e*i;for(let i=0;i<o;i++){let s=-e/2+e*((i+.5)/o),d=0,m=0,h=0,g=0;for(let[e,n,r]of p){let[i,,o]=un(t,s,.002,a,e,n,r,ln.reach);if(i<0){d++;continue}let c=o===1?1:.55,l=f[i];m+=l.r*c,h+=l.g*c,g+=l.b*c}let _=d/p.length,v=(n*o+i)*4,y=Math.max(.2,_);c[v]=c[v+1]=c[v+2]=Math.round(y*255),c[v+3]=255;let b=r/p.length/y;l[v]=u(m*b),l[v+1]=u(h*b),l[v+2]=u(g*b),l[v+3]=u(1)}}let h=e=>{let t=new n(e,o,o,b,e instanceof Uint16Array?y:C);return t.magFilter=R,t.minFilter=R,t.colorSpace=``,t.needsUpdate=!0,t},g={ao:h(c),light:h(l)};return dn.set(i,g),g}function pn(e,t,n){let r=e.attributes.position,i=e.attributes.normal,a=new Float32Array(r.count*3),o=new V;for(let e=0;e<r.count;e++){let s=t/2+r.getY(e),c=i.getY(e);if(c>.5)o.setRGB(1,1,1);else if(c<-.5)o.setRGB(.3,.3,.3);else{let e=Math.exp(-s/.22);o.setRGB(1,1,1).lerp(n,e*.25).multiplyScalar(1-.38*e)}a.set([o.r,o.g,o.b],e*3)}e.setAttribute(`color`,new k(a,3))}var $={across:3,half:9,y:1,cube:32},mn=class{probe;sh=[];done=!1;gone=!1;constructor(e){this.probe=e}get ready(){return this.done}async make(e,t,n){let r=new L($.cube,{type:y}),i=new ue(.05,80,r);t.add(i);let a=$.across;try{for(let o=0;o<a;o++)for(let s=0;s<a;s++){if(this.gone)return;i.position.set(-$.half+2*$.half*s/(a-1),$.y,-$.half+2*$.half*o/(a-1)),i.updateMatrixWorld();let c=[];for(let e of t.children)e===i||e.isLight||n.has(e)||!e.visible||(e.visible=!1,c.push(e));let l=this.probe.intensity;this.probe.intensity=0;try{i.update(e,t)}finally{this.probe.intensity=l;for(let e of c)e.visible=!0}let u=await sn.fromCubeRenderTarget(e,r);this.sh.push(u.sh)}this.done=!this.gone}finally{t.remove(i),r.dispose()}}at(e,t,n=1){if(!this.done)return;let r=$.across,i=j.clamp((e+$.half)/(2*$.half)*(r-1),0,r-1),a=j.clamp((t+$.half)/(2*$.half)*(r-1),0,r-1),o=Math.min(r-2,Math.floor(i)),s=Math.min(r-2,Math.floor(a)),c=i-o,l=a-s,u=this.probe.sh.coefficients;for(let e=0;e<9;e++)u[e].set(0,0,0);let d=(e,t,i)=>{let a=this.sh[t*r+e].coefficients;for(let e=0;e<9;e++)u[e].addScaledVector(a[e],i*n)};d(o,s,(1-c)*(1-l)),d(o+1,s,c*(1-l)),d(o,s+1,(1-c)*l),d(o+1,s+1,c*l)}dark(){for(let e of this.probe.sh.coefficients)e.set(0,0,0)}stop(){this.gone=!0,this.dark()}},hn={k:1.3,m:.3},gn=6;function _n(e,t){let n=t||!!e.userData.spaceFromUnitypackage;e.traverse(e=>{let t=e;if(n||!t.isMesh||!t.geometry?.attributes?.position){e.frustumCulled=!1;return}let r=t.geometry;r.boundingSphere||r.computeBoundingSphere();let i=r.boundingSphere;if(!i||!Number.isFinite(i.radius)||i.radius<=0){e.frustumCulled=!1;return}let a=i.clone();a.radius=a.radius*hn.k+hn.m,t.isSkinnedMesh?t.boundingSphere=a:r.boundingSphere=a,e.frustumCulled=!0})}var vn=-13.85,yn=1.8,bn=3.6,xn=2.4,Sn=[{id:`low`,label:`低`,width:512},{id:`mid`,label:`中`,width:1024},{id:`high`,label:`高`,width:2048}],Cn=`space-mirror-quality`;function wn(){let e=localStorage.getItem(Cn);return Sn.some(t=>t.id===e)?e:`mid`}function Tn(e){localStorage.setItem(Cn,e)}function En(e){let t=Sn.find(t=>t.id===e)?.width??1024;return[t,Math.round(t*xn/bn)]}var Dn={start:3.4,min:1.4,max:9},On={start:.22,min:-.35,max:1.2},kn=100,An={right:.6,up:1.4,back:1.6};function jn(e,t=new T){let n=Math.sin(e),r=Math.cos(e);return t.set(-r*An.right-n*An.back,An.up,n*An.right-r*An.back).setLength(10)}var Mn={start:.05,min:-1.35,max:1.35},Nn=.32;function Pn(){return Math.min(window.devicePixelRatio||1,1.5)}var Fn={start:30,min:6,max:48},In={start:.95,min:.2,max:1.52},Ln=.07,Rn=class{camera;yaw=Math.PI;firstPerson=!1;pitch=On.start;dist=Dn.start;wheelPast=0;myScale=1;holder;renderer;scene=new S;sun=new N(16777215,1.6);hemi=new a(16777215,9080729,1.6);probe=new P;probes=null;still=new Set;giBoxes=[];floorReal=null;plainLight=null;worldDef=q(void 0);roomParts=[];other=null;roomLook=null;me=new t;vrm=null;vrmMotion=null;myWear=null;myWearNow=void 0;myFigure=null;mySaid=null;eye=1.35;baseEye=1.35;crouch=0;poseEye=1;figures=new Map;disposables=[];loads=Promise.resolve();disposed=!1;mirror=null;mirrorQuality;light=!1;mirrorSkip=0;god;legacy=ft();perf=new vt(this.legacy?`legacy`:`prepared`);warm=null;look=`plain`;post=null;env=null;dual=[];shadeCount=0;size={w:1,h:1};constructor(e,t,n=`mid`,i={}){this.mirrorQuality=n,this.god=!!i.god,this.god&&(this.pitch=In.start,this.dist=Fn.start,this.yaw=0),this.renderer=new ne({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Pn()),this.renderer.outputColorSpace=x,this.renderer.info.autoReset=!1,this.camera=new r(55,1,.05,200);let a=new V(12572912);this.scene.background=a,this.scene.fog=this.god?new h(a,60,120):new h(a,18,48),this.scene.add(this.hemi),this.scene.add(this.probe),jn(this.yaw,this.sun.position),this.scene.add(this.sun);let o=this.scene.children.length;this.build(),this.roomParts=this.scene.children.slice(o);for(let e of this.roomParts)e!==this.mirror&&this.still.add(e);this.god||this.scene.add(this.me),this.myFigure=new zn(t,null),this.me.add(this.myFigure.group),this.holder=new Ot(this.camera),this.scene.onBeforeRender=(e,t,n)=>{n===this.camera&&this.holder.follow()};let s=this.sun.shadow.camera;s.left=s.bottom=-tn.half,s.right=s.top=tn.half,s.near=-40,s.far=40,s.updateProjectionMatrix(),this.sun.shadow.mapSize.set(tn.map,tn.map),this.sun.shadow.bias=tn.bias,this.sun.shadow.normalBias=tn.normalBias,this.sun.shadow.radius=tn.radius,i.world&&this.setWorld(i.world),i.look&&this.setLook(i.look)}get ground(){return this.worldDef.ground}setWorld(e){let t=q(e);if(t===this.worldDef)return;this.other&&=(this.scene.remove(this.other.group),this.other.dispose(),null),this.balanceLight(!1);let n=this.scene.fog,r=this.scene.background;if(!this.worldDef.look){let e={sky:r.getHex(),fog:{color:n.color.getHex(),near:n.near,far:n.far},hemi:{sky:this.hemi.color.getHex(),ground:this.hemi.groundColor.getHex(),intensity:this.hemi.intensity},sun:{color:this.sun.color.getHex(),intensity:this.sun.intensity}};this.roomLook={look:e,mirror:this.mirror?.position.clone()??null}}this.worldDef=t;let i=t.look?.(this.god)??this.roomLook?.look;i&&(r.setHex(i.sky),n.color.setHex(i.fog.color),n.near=i.fog.near,n.far=i.fog.far,this.hemi.color.setHex(i.hemi.sky),this.hemi.groundColor.setHex(i.hemi.ground),this.hemi.intensity=i.hemi.intensity,this.sun.color.setHex(i.sun.color),this.sun.intensity=i.sun.intensity);let a=!t.build;for(let e of this.roomParts)e.visible=a;if(this.mirror){let e=a?this.roomLook?.mirror:t.mirror;this.mirror.visible=a||!!t.mirror,e&&this.mirror.position.set(e.x,e.y,e.z)}t.build&&(this.other=t.build(this.renderer),this.scene.add(this.other.group)),this.realLight()}realLight(){let e=this.look===`real`&&!this.other;this.sun.castShadow=e,this.scene.environment=e?this.env:null,this.balanceLight(e),e?this.bakeGi():this.probes?.ready?this.probes.dark():(this.probes?.stop(),this.probes=null),this.shade()}build(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);t.fillStyle=`#e9ecef`,t.fillRect(0,0,64,64),t.fillStyle=`#dde2e7`,t.fillRect(0,0,32,32),t.fillRect(32,32,32,32);let n=new M(e);n.wrapS=n.wrapT=I,n.repeat.set(14,14),n.magFilter=f,n.colorSpace=x;let r=this.keep(new W(new u(28,28),new H({map:n})));this.floorReal=new v({map:n,roughness:.32,metalness:0}),this.twin(r,this.floorReal),r.rotation.x=-Math.PI/2,this.scene.add(r);let i=this.keep(new W(new u(200,200),new H({color:13227716})));this.twin(i,new v({color:13227716,roughness:.95,metalness:0})),i.rotation.x=-Math.PI/2,i.position.y=-.01,this.scene.add(i);let a=new H({color:12174028}),o=new v({color:12174028,roughness:.4,metalness:.6});this.disposables.push(o);for(let[e,t,n,r]of[[0,-14,28,.15],[0,14,28,.15],[-14,0,.15,28],[14,0,.15,28]]){let i=this.keep(new W(new O(n,.5,r),a));i.position.set(e,.25,t),this.giBoxes.push({x:e,y:.25,z:t,hx:n/2,hy:.25,hz:r/2,color:12174028}),this.dual.push({mesh:i,plain:a,real:o}),this.scene.add(i)}for(let[e,t,n,r,i]of[[-6,5,1.2,.45,15906976],[7,3,1.6,.3,11063526],[5,-6,1,1,12826088],[-7,-5,2.4,.6,12116144],[0,9,3,.25,15981979]]){let a=new O(n,r,n,1,Math.max(2,Math.ceil(r/.08)),1);pn(a,r,new V(14936043));let o=this.keep(new W(a,new H({color:i})));this.twin(o,new de({color:i,vertexColors:!0,roughness:.25,metalness:0,clearcoat:.6,clearcoatRoughness:.15})),o.position.set(e,r/2,t),this.giBoxes.push({x:e,y:r/2,z:t,hx:n/2,hy:r/2,hz:n/2,color:i}),this.scene.add(o)}let[s,c]=En(this.mirrorQuality),l=new J(new u(bn,xn),{textureWidth:s,textureHeight:c,color:12109004,clipBias:.003});this.mirror=l,l.position.set(0,1.45,vn+.06),this.scene.add(l),this.disposables.push(l);let d=l.onBeforeRender.bind(l);l.onBeforeRender=(...e)=>{if(this.light&&this.mirrorSkip++%2==1||this.scene.overrideMaterial)return;let t=!this.me.visible;this.me.visible=!0;let n=this.sun.position.z;this.sun.position.z=-n;try{d(...e)}finally{t&&(this.me.visible=!1),this.sun.position.z=n,this.sun.updateMatrixWorld()}};let p=this.keep(new W(new O(3.84,2.6399999999999997,.1),new H({color:9075306})));p.position.set(0,1.45,vn),this.giBoxes.push({x:0,y:1.45,z:vn,hx:3.84/2,hy:2.6399999999999997/2,hz:.05,color:9075306}),this.twin(p,new v({color:9075306,roughness:.45,metalness:.15})),this.scene.add(p)}twin(e,t){this.disposables.push(t),this.dual.push({mesh:e,plain:e.material,real:t})}setLook(e){if(e===this.look)return;this.look=e;let t=e===`real`,n=this.renderer;n.shadowMap.enabled=t,n.shadowMap.type=1,n.toneMapping=t?4:0,n.toneMappingExposure=t?nn.exposure:1;let r=this.roomLook?new V(this.roomLook.look.sky):this.scene.background;t&&!this.env&&(this.env=an(n,r,new V(13227716))),this.scene.environmentIntensity=nn.env;for(let e of this.dual)e.mesh.material=t?e.real:e.plain;t?(this.post=new on(n,this.scene,this.camera),this.post.setSize(this.size.w,this.size.h,n.getPixelRatio())):(this.post?.dispose(),this.post=null),this.realLight(),this.scene.traverse(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])e.needsUpdate=!0})}balanceLight(e){let t=this.scene.fog;e&&!this.plainLight?(this.plainLight={hemi:this.hemi.intensity,sun:this.sun.intensity,near:t.near,far:t.far},this.hemi.intensity*=nn.hemi,this.sun.intensity*=nn.sun,t.near*=nn.fog,t.far*=nn.fog):!e&&this.plainLight&&(this.hemi.intensity=this.plainLight.hemi,this.sun.intensity=this.plainLight.sun,t.near=this.plainLight.near,t.far=this.plainLight.far,this.plainLight=null)}bakeGi(){if(this.floorReal&&!this.floorReal.aoMap){let e=performance.now(),{ao:t,light:n}=fn(28,this.giBoxes,yn);this.floorReal.aoMap=t,this.floorReal.lightMap=n,console.info(`[space] T-72: floor GI traced in ${Math.round(performance.now()-e)} ms`)}if(!this.probes){let e=new mn(this.probe);this.probes=e;let t=performance.now();e.make(this.renderer,this.scene,this.still).then(()=>console.info(`[space] T-72: light probes made in ${Math.round(performance.now()-t)} ms`)).catch(e=>console.warn(`[space] T-72: light probes not made`,e))}}probeAt(e,t){this.look===`real`&&!this.other&&this.probes?.at(e,t,nn.probe)}shade(){let e=this.look===`real`&&!this.other;this.scene.traverse(t=>{if(t.userData.fakeShadow){t.visible=!e;return}let n=t;n.isMesh&&t!==this.mirror&&(n.castShadow=e,n.receiveShadow=e)})}keep(e){this.disposables.push(e.geometry);let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t){this.disposables.push(e);let t=e.map;t&&this.disposables.push(t)}return e}setMyWear(e){this.myWearNow=e,this.myWear?.set(e)}setAvatar(e,t=null){if(this.vrm&&(this.me.remove(this.vrm.scene),xt(this.vrm)),this.vrm=e,this.myWear=e?t:null,this.myWear?.set(this.myWearNow),this.vrmMotion=e?new Qe(e):null,this.myFigure&&(this.myFigure.group.visible=!e),!e)return;_n(e.scene,this.legacy),this.me.add(e.scene),e.update(0),e.scene.updateMatrixWorld(!0);let n=e.humanoid?.getNormalizedBoneNode(`head`);n&&(this.me.scale.setScalar(1),this.me.updateMatrixWorld(!0),this.baseEye=Math.max(.6,n.getWorldPosition(new T).y-this.me.position.y+.08),this.me.scale.setScalar(this.myScale),this.eye=this.baseEye*this.myScale)}async prepare(e,t={}){if(this.legacy)return!this.disposed;let n=this.renderer,r=e.scene,i=[];r.traverse(e=>{e.isMesh&&(i.push(e),this.look===`real`&&!this.other&&(e.castShadow=e.receiveShadow=!0)),e.frustumCulled=!1}),r.updateMatrixWorld(!0);let a=performance.now(),o=[],s=this.mirror?.getRenderTarget()??null;for(let e of i){if(this.disposed)return!1;try{s&&(n.setRenderTarget(s),o.push(n.compileAsync(e,this.camera,this.scene))),n.setRenderTarget(null),o.push(n.compileAsync(e,this.camera,this.scene))}finally{n.setRenderTarget(null)}await pt()}await Promise.all(o),t.shaders=performance.now()-a,a=performance.now();let c=performance.now();for(let e of we(r)){if(this.disposed)return!1;n.initTexture(e),performance.now()-c>gn&&(await pt(),c=performance.now())}t.upload=performance.now()-a,a=performance.now();let l=this.warmPlace(),u=i.map(e=>e.visible);l.scene.add(r);try{for(let e=0;e<i.length;e++){if(this.disposed)return!1;if(u[e]){for(let t=0;t<i.length;t++)i[t].visible=t===e;try{n.setRenderTarget(l.target),n.render(l.scene,this.camera)}finally{n.setRenderTarget(null)}await pt()}}}finally{for(let e=0;e<i.length;e++)i[e].visible=u[e];l.scene.remove(r)}return t.warm=performance.now()-a,!this.disposed}warmPlace(){if(this.warm)return this.warm;let e=new S;e.fog=this.scene.fog,e.add(new a(16777215,9080729,1.6)),e.add(new P);let t=new N(16777215,1.6);t.position.set(0,10,0),e.add(t);let n=new B(1,1);return this.warm={scene:e,target:n},this.warm}scaleMe(e){this.myScale=Math.min(xe.max,Math.max(xe.min,this.myScale*Math.exp(-e*.001))),this.me.scale.setScalar(this.myScale),this.eye=this.baseEye*this.myScale}attach(e){this.scene.add(e)}setMirrorQuality(e){if(e===this.mirrorQuality)return;this.mirrorQuality=e;let[t,n]=En(e);this.mirror?.getRenderTarget().setSize(t,n)}setLight(e){this.light=e,this.renderer.setPixelRatio(e?1:Pn()),this.post?.setSize(this.size.w,this.size.h,this.renderer.getPixelRatio())}resize(e,t){this.size={w:e,h:t},this.renderer.setSize(e,t,!1),this.post?.setSize(e,t,this.renderer.getPixelRatio()),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}turn(e,t){this.yaw-=e*.005,this.pitch=this.clampPitch(this.pitch+t*.004)}clampPitch(e){let t=this.god?In:this.firstPerson?Mn:On;return Math.min(t.max,Math.max(t.min,e))}zoom(e){if(Number.isFinite(e)&&e!==0){if(Math.sign(e)!==Math.sign(this.wheelPast)&&(this.wheelPast=0),this.firstPerson){if(e<0)return;this.wheelPast+=e,this.wheelPast>=kn&&(this.wheelPast=0,this.dist=Dn.min,this.toggleView())}else e<0&&this.dist<=Dn.min?(this.wheelPast+=e,this.wheelPast<=-100&&(this.wheelPast=0,this.toggleView())):(this.wheelPast=0,this.dist=Math.min(Dn.max,Math.max(Dn.min,this.dist*Math.exp(e*.001))))}}toggleView(){return this.firstPerson=!this.firstPerson,this.wheelPast=0,this.pitch=this.clampPitch(this.pitch),this.firstPerson}godZoom(e){!Number.isFinite(e)||e<=0||(this.dist=Math.min(Fn.max,Math.max(Fn.min,this.dist*e)))}godFrame(e,t,n=0){let r=performance.now();this.syncPeers(e,t);let i=Math.max(1,this.dist*Ln);for(let e of this.figures.values())e.sizeTag(i);let a=Math.cos(this.pitch)*this.dist;this.camera.position.set(-Math.sin(this.yaw)*a,Math.sin(this.pitch)*this.dist,-Math.cos(this.yaw)*a),this.camera.lookAt(0,0,0),this.probeAt(0,0),this.other?.frame?.(e),this.draw(r,n)}draw(e,t){this.renderer.info.reset(),this.look===`real`&&!this.other&&this.shadeCount++%30==0&&this.shade(),this.post&&!this.light?this.post.render():this.renderer.render(this.scene,this.camera);let n=performance.now(),r=this.renderer.info,i=+!!this.vrm;for(let e of this.figures.values())e.hasVrm&&i++;this.perf.frame(n,n-e,{calls:r.render.calls,triangles:r.render.triangles,programs:r.programs?.length??0,textures:r.memory.textures,geometries:r.memory.geometries},i,t)}setSaid(e){(e||this.mySaid)&&(this.mySaid||(this.mySaid=new Bn,this.me.add(this.mySaid.sprite),this.disposables.push(this.mySaid)),this.mySaid.sprite.position.y=(this.baseEye+.32)*Math.max(.3,this.poseEye),this.mySaid.set(e))}frame(e,t,n,r,i,a=0){let o=performance.now();this.me.position.set(t.x,t.y,t.z),this.me.rotation.y=t.ry;let s=Math.hypot(t.vx,t.vz);this.vrm&&this.vrmMotion?(this.vrmMotion.update(e,n,s,r),this.vrm.update(e),this.myWear?.update(e,r)):this.myFigure?.animate(e,n,r),this.syncPeers(e,i),this.me.visible=!this.firstPerson,this.crouch+=(+!!K(n)-this.crouch)*(1-Math.exp(-e*10));let c=Re(n);this.poseEye+=((c?c.eye:1)-this.poseEye)*(1-Math.exp(-e*4));let l=this.vrm?this.vrmMotion:null,u=new T(t.x,t.y+this.eye*(1-this.crouch*Nn)*(l?1:this.poseEye),t.z),d=l?.posing??0,f=d>.001?this.vrm?.humanoid?.getNormalizedBoneNode(`head`):null;if(f){f.updateWorldMatrix(!0,!1);let e=f.getWorldPosition(new T);e.y+=.08*this.myScale,u.lerp(e,d)}if(jn(this.yaw,this.sun.position),this.probeAt(t.x,t.z),this.other?.frame?.(e),this.firstPerson){this.camera.position.copy(u);let e=Math.cos(this.pitch);this.camera.lookAt(u.x+Math.sin(this.yaw)*e,u.y-Math.sin(this.pitch),u.z+Math.cos(this.yaw)*e),this.draw(o,a);return}let p=Math.cos(this.pitch)*this.dist;this.camera.position.set(u.x-Math.sin(this.yaw)*p,u.y+Math.sin(this.pitch)*this.dist,u.z-Math.cos(this.yaw)*p);let m=this.worldDef.ground.height(this.camera.position.x,this.camera.position.z)+.15;this.camera.position.y<m&&(this.camera.position.y=m),this.camera.lookAt(u),this.draw(o,a)}ears(){let e=this.camera.position;return{x:e.x,y:e.y-this.eye,z:e.z}}syncPeers(e,t){let n=new Set;for(let r of t){n.add(r.id);let t=this.figures.get(r.id);t||(t=new zn(r.color,r.name),t.group.position.set(r.x,r.y,r.z),t.group.rotation.y=r.ry,t.group.scale.setScalar(r.s??1),this.figures.set(r.id,t),this.scene.add(t.group)),r.av&&t.avatar!==r.av.h&&this.loadAvatar(t,r.av),t.setWear(r.wear),t.setSaid(r.said),t.follow(e,r)}for(let[e,t]of this.figures)n.has(e)||(this.scene.remove(t.group),t.dispose(),this.figures.delete(e))}loadAvatar(e,t){e.avatar=t.h;let n=performance.now();this.loads=this.loads.then(async()=>{if(this.disposed||e.avatar!==t.h||e.gone)return;let r=this.perf.watch(`theirs`);r.steps.queue=performance.now()-n;let i=null;try{let n=performance.now(),a=await ot(t.h);if(!a)return r.failed();r.steps.read=performance.now()-n,r.steps.mb=a.data.byteLength/1048576,i=await bt(a.k===`unitypackage`,a.data,r.steps,this.legacy);let o=new ke(i,e.wearNow),s=()=>!this.disposed&&e.avatar===t.h&&!e.gone;if(!s()||!await this.prepare(i,r.steps)||!s()){r.failed(),xt(i);return}n=performance.now(),e.setVrm(i,this.legacy,o),r.steps.show=performance.now()-n,r.shown()}catch(t){r.failed(),i&&!e.has(i)&&xt(i),console.warn(`[space] their avatar`,t)}})}dispose(){this.disposed=!0,this.holder.dispose(),this.setAvatar(null);for(let e of this.figures.values())e.dispose();this.figures.clear(),this.myFigure?.dispose(),this.warm&&=(this.warm.target.dispose(),null),this.post?.dispose(),this.post=null,this.probes?.stop(),this.probes=null,this.env?.dispose(),this.env=null;let e=this.renderer.info;this.perf.left({programs:e.programs?.length??0,textures:e.memory.textures,geometries:e.memory.geometries}),this.other?.dispose(),this.other=null;for(let e of this.disposables)e.dispose();this.renderer.dispose()}},zn=class{group=new t;body=new t;head;owned=[];t=Math.random()*10;moving=0;crouch=0;lie=0;lieTurn=[-Math.PI/2,0];sit=0;poseEye=1;tagBase=1.7;tag=null;said=null;avatar=null;vrm=null;vrmMotion=null;wear=null;wearNow=void 0;gone=!1;constructor(e,t){let n=new H({color:new V(e)}),r=new E({color:2236962}),i=new te(.22,.55,4,12),a=new w(.2,20,14),o=new w(.028,8,6),s=new W(i,n);s.position.y=.6,this.head=new W(a,n),this.head.position.y=1.22;for(let e of[-.07,.07]){let t=new W(o,r);t.position.set(e,.03,.18),this.head.add(t)}this.body.add(s,this.head),this.group.add(this.body);let c=new ce(.32,20),l=new E({color:0,transparent:!0,opacity:.18,depthWrite:!1}),u=new W(c,l);if(u.rotation.x=-Math.PI/2,u.position.y=.005,u.userData.fakeShadow=!0,this.group.add(u),this.owned.push(n,r,i,a,o,c,l),t){let e=Yn(t);e.position.y=1.7,this.group.add(e),this.owned.push(e.material,e.material.map),this.tag=e}}setVrm(e,t=!1,n=null){this.vrm&&(this.group.remove(this.vrm.scene),xt(this.vrm)),this.vrm=e,this.wear=n,n?.set(this.wearNow),this.vrmMotion=new Qe(e),this.body.visible=!1,_n(e.scene,t),this.group.add(e.scene),e.update(0),e.scene.updateMatrixWorld(!0);let r=e.humanoid?.getNormalizedBoneNode(`head`);r&&this.tag&&(this.tagBase=(r.getWorldPosition(new T).y-this.group.position.y)/(this.group.scale.y||1)+.38,this.tag.position.y=this.tagBase*Math.max(.3,this.poseEye)),this.placeSaid()}setWear(e){e!==this.wearNow&&(this.wearNow=e,this.wear?.set(e))}setSaid(e){(e||this.said)&&(this.said||(this.said=new Bn,this.group.add(this.said.sprite),this.owned.push(this.said),this.placeSaid()),this.said.set(e))}placeSaid(){this.said&&(this.said.sprite.position.y=(this.tag?.position.y??1.55*Math.max(.3,this.poseEye))+.16)}sizeTag(e){let t=this.tag;if(!t)return;t.userData.base||(t.userData.base={x:t.scale.x,y:t.scale.y});let n=t.userData.base,r=this.group.scale.x||1;t.scale.set(n.x*e/r,n.y*e/r,1),this.said?.resize(e/r)}follow(e,t){let n=1-Math.exp(-e*10),r=this.group.position;r.x+=(t.x-r.x)*n,r.z+=(t.z-r.z)*n,r.y+=(t.y-r.y)*Math.min(1,n*2),this.group.rotation.y+=Ee(this.group.rotation.y,t.ry)*n;let i=this.group.scale.x;this.group.scale.setScalar(i+((t.s??1)-i)*n),this.animate(e,t.m,t.talk)}animate(e,t,n){let r=Re(t),i=1-Math.exp(-e*4);if(this.poseEye+=((r?r.eye:1)-this.poseEye)*i,this.tag&&(this.tag.position.y=this.tagBase*Math.max(.3,this.poseEye),this.placeSaid()),this.vrm&&this.vrmMotion){this.vrmMotion.update(e,t,Te(t),n),this.vrm.update(e),this.wear?.update(e,n);return}if(this.lie+=(+!!r?.lie-this.lie)*i,this.sit+=((r&&!r.lie?1:0)-this.sit)*i,r?.lie){let e=r.bones.hips??[-Math.PI/2,0,0];this.lieTurn=[e[0],e[1]]}let a=t===`run`?1.6:t===`jog`?1.15:t===`walk`?.7:t===`sneak`?.5:0;this.moving+=(a-this.moving)*(1-Math.exp(-e*8)),this.crouch+=(+!!K(t)-this.crouch)*(1-Math.exp(-e*10)),this.t+=e*(4+this.moving*8),this.body.position.y=Math.abs(Math.sin(this.t))*.05*this.moving+this.lie*.22,this.body.scale.y=(1-this.crouch*.35)*(1-this.sit*.45),this.body.rotation.x=(this.moving*.12+this.crouch*.15)*(1-this.lie)+this.lieTurn[0]*this.lie,this.body.rotation.y=this.lieTurn[1]*this.lie,this.head.scale.setScalar(n?1+Math.abs(Math.sin(this.t*2.2))*.06:1)}has(e){return this.vrm===e}get hasVrm(){return!!this.vrm}dispose(){this.gone=!0,this.vrm&&xt(this.vrm),this.vrm=null,this.vrmMotion=null,this.wear=null;for(let e of this.owned)e.dispose()}},Bn=class{sprite;mat;text=``;base={x:1,y:1};k=1;constructor(){this.mat=new ie({depthWrite:!1,depthTest:!1,transparent:!0}),this.sprite=new D(this.mat),this.sprite.renderOrder=10,this.sprite.center.set(.5,0),this.sprite.visible=!1}set(e){let t=e??``;if(t!==this.text){if(this.text=t,this.mat.map?.dispose(),this.mat.map=null,this.sprite.visible=!!t,t){let{tex:e,w:n,h:r}=Jn(t);this.mat.map=e,this.base={x:n*Vn,y:r*Vn},this.resize(this.k)}this.mat.needsUpdate=!0}}resize(e){this.k=e,this.sprite.scale.set(this.base.x*e,this.base.y*e,1)}dispose(){this.mat.map?.dispose(),this.mat.dispose()}},Vn=.22/56,Hn=`500 34px system-ui, "Yu Gothic UI", sans-serif`,Un=44,Wn=560,Gn=22,Kn=16;function qn(e,t,n,r=3){let i=[],a=``;for(let o of e){if(a&&n(a+o)>t&&(i.push(a),a=``,i.length===r))break;a+=o}if(i.length<r)a&&i.push(a);else{let e=i[r-1];for(;e.length>1&&n(`${e}…`)>t;)e=e.slice(0,-1);i[r-1]=`${e}…`}return i}function Jn(e){let t=document.createElement(`canvas`),n=t.getContext(`2d`);n.font=Hn;let r=qn(e,Wn,e=>n.measureText(e).width),i=Math.max(...r.map(e=>n.measureText(e).width)),a=Math.ceil(Math.min(Wn,i)+44),o=r.length*Un+Gn*1.4,s=Math.ceil(o+Kn);t.width=a,t.height=s,n.font=Hn,n.fillStyle=`rgba(255, 255, 255, 0.96)`,n.strokeStyle=`rgba(40, 48, 60, 0.35)`,n.lineWidth=3,n.beginPath(),n.roundRect(1.5,1.5,a-3,o-3,22),n.fill(),n.stroke(),n.beginPath(),n.moveTo(a/2-14,o-3),n.lineTo(a/2,s-1),n.lineTo(a/2+14,o-3),n.closePath(),n.fill(),n.fillStyle=`#1c2633`,n.textAlign=`center`,n.textBaseline=`middle`,r.forEach((e,t)=>n.fillText(e,a/2,Gn*.7+Un*(t+.5)));let c=new M(t);return c.colorSpace=x,{tex:c,w:a,h:s}}function Yn(e){let t=document.createElement(`canvas`),n=t.getContext(`2d`),r=`600 36px system-ui, "Yu Gothic UI", sans-serif`;n.font=r;let i=Math.min(512,Math.ceil(n.measureText(e).width)+36);t.width=i,t.height=56,n.font=r,n.fillStyle=`rgba(20, 24, 32, 0.62)`,n.beginPath(),n.roundRect(0,0,i,56,28),n.fill(),n.fillStyle=`#fff`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,i/2,29);let a=new M(t);a.colorSpace=x;let o=new D(new ie({map:a,depthWrite:!1}));return o.scale.set(i/56*.22,.22,1),o}export{Sn as MIRROR_QUALITIES,Bn as SaidBubble,Rn as SpaceWorld,jn as keyLightAt,wn as loadMirrorQuality,Tn as saveMirrorQuality,_n as setUpCulling,qn as wrapSaid};