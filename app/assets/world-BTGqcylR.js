const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./vrc-import-Cv9Ku1qa.js","./three.module-OeGzIBbe.js","./three-vrm.module-ChWUvRA1.js"])))=>i.map(i=>d[i]);
import{At as e,Bt as t,Ct as n,D as r,E as i,Ht as a,I as o,Kt as s,L as c,Lt as l,Mt as u,N as d,O as f,P as p,R as m,T as h,Vt as g,Wt as _,_ as v,_n as y,_t as b,b as x,bt as S,d as C,dn as w,dt as T,en as E,f as D,fn as O,gt as k,h as ee,hn as te,ht as A,jt as ne,kt as j,m as M,mn as N,mt as P,nn as re,on as ie,pn as F,pt as I,qt as L,r as R,rn as z,t as ae,u as oe,un as B,x as se,yt as ce,zt as le}from"./three.module-OeGzIBbe.js";import{c as ue,l as V,n as de}from"./three-vrm.module-ChWUvRA1.js";import{c as fe,d as pe,f as me,i as he,l as ge,t as _e}from"./index-DdnF9syk.js";import{i as ve,n as ye,r as be,t as xe,worldOf as H}from"./worlds-fBINdIo0.js";var U=class e extends P{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new x(8355711):new x(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,l=n.shader||e.ReflectorShader,u=n.multisample===void 0?4:n.multisample,d=new ne,f=new N,p=new N,m=new N,h=new I,g=new N(0,0,-1),_=new te,v=new N,b=new N,S=new te,C=new I,w=new y(a,o,{samples:u,type:c}),T=new L({name:l.name===void 0?`unspecified`:l.name,uniforms:B.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=w.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=C,this.material=T,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(p.setFromMatrixPosition(r.matrixWorld),m.setFromMatrixPosition(n.matrixWorld),h.extractRotation(r.matrixWorld),f.set(0,0,1),f.applyMatrix4(h),v.subVectors(p,m),v.dot(f)>0&&this.forceUpdate===!1)return;v.reflect(f).negate(),v.add(p),h.extractRotation(n.matrixWorld),g.set(0,0,-1),g.applyMatrix4(h),g.add(m),b.subVectors(p,g),b.reflect(f).negate(),b.add(p),i.position.copy(v),i.up.set(0,1,0),i.up.applyMatrix4(h),i.up.reflect(f),i.lookAt(b),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),C.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),C.multiply(i.projectionMatrix),C.multiply(i.matrixWorldInverse),C.multiply(r.matrixWorld),d.setFromNormalAndCoplanarPoint(f,p),d.applyMatrix4(i.matrixWorldInverse),_.set(d.normal.x,d.normal.y,d.normal.z,d.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(S.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],S.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],S.z=-n.far,S.w=1):(S.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],S.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],S.z=-1,S.w=(1+a.elements[10])/a.elements[14]),_.multiplyScalar(2/_.dot(S)),a.elements[2]=_.x,a.elements[6]=_.y,i.isOrthographicCamera?(a.elements[10]=_.z-s,a.elements[14]=_.w-1):(a.elements[10]=_.z+1-s,a.elements[14]=_.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(w),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let u=n.viewport;u!==void 0&&e.state.viewport(u),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};U.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var W={idle:{leg:0,knee:0,arm:0,lean:0,bounce:0,crouch:0},walk:{leg:.38,knee:.45,arm:.32,lean:.03,bounce:.015,crouch:0},jog:{leg:.55,knee:.8,arm:.5,lean:.08,bounce:.03,crouch:0},run:{leg:.8,knee:1.25,arm:.75,lean:.2,bounce:.05,crouch:0},crouch:{leg:0,knee:0,arm:0,lean:0,bounce:0,crouch:1},sneak:{leg:.25,knee:.3,arm:.15,lean:0,bounce:.01,crouch:.85}},Se={idle:0,walk:.85,jog:.62,run:.45,crouch:0,sneak:1.1},Ce=1.2,G={thigh:1.1,knee:1.9,foot:.8,drop:.38,lean:.35},we=[[0,{thighL:-.15,thighR:.2,kneeL:.25,kneeR:.1,footL:.45,footR:.5,armUp:.9,armL:-1.3,armR:-1.1,elbow:.25,spine:-.1,neck:.05}],[.42,{thighL:-1.25,thighR:-.7,kneeL:1.9,kneeR:1.5,footL:.15,footR:.1,armUp:.85,armL:-.35,armR:-.2,elbow:.6,spine:.25,neck:-.2}],[.85,{thighL:-.4,thighR:-.2,kneeL:.45,kneeR:.35,footL:-.05,footR:-.05,armUp:.7,armL:.05,armR:.15,elbow:.35,spine:.12,neck:-.08}]],Te=[[0,{thighL:-.5,thighR:.45,kneeL:.5,kneeR:.35,footL:.3,footR:.55,armUp:.35,armL:.7,armR:-1.2,elbow:.5,spine:-.02,neck:.05}],[.42,{thighL:-1.35,thighR:.6,kneeL:.35,kneeR:1.7,footL:-.1,footR:.4,armUp:.55,armL:.9,armR:-1.3,elbow:.45,spine:.3,neck:-.25}],[.85,{thighL:-.6,thighR:-.1,kneeL:.4,kneeR:.7,footL:-.1,footR:.1,armUp:.6,armL:.3,armR:-.4,elbow:.4,spine:.2,neck:-.1}]],K={thigh:.6,knee:1.2,down:.06,up:.3};function q(e){return e*e*(3-2*e)}function J(e,t){let n=t=>{let n=Math.min(1,Math.max(0,e)),r=0;for(;r<t.length-2&&n>t[r+1][0];)r++;let[i,a]=t[r],[o,s]=t[r+1],c=q(Math.min(1,Math.max(0,(n-i)/(o-i)))),l={};for(let e of Object.keys(a))l[e]=a[e]+(s[e]-a[e])*c;return l},r=n(we);if(t<=0)return r;let i=n(Te);for(let e of Object.keys(r))r[e]+=(i[e]-r[e])*t;return r}function Ee(e){return e<0?0:e<K.down?q(e/K.down):1-q(Math.min(1,(e-K.down)/K.up))}var Y=class{vrm;phase=0;now={leg:0,knee:0,arm:0,lean:0,bounce:0,crouch:0};t=0;blinkAt=2;blinkFrom=-1;mouth=0;wasJump=!1;jumpFrom=0;leap=0;jumpW=0;landAt=-10;lastJump=J(1,0);flip;hips0;thighLen;shinLen;constructor(e){this.vrm=e,this.flip=e.meta?.metaVersion===`0`?-1:1,this.hips0=this.bone(`hips`)?.position.y??0,this.thighLen=this.bone(`leftLowerLeg`)?.position.length()||.4,this.shinLen=this.bone(`leftFoot`)?.position.length()||.4}bone(e){return this.vrm.humanoid?.getNormalizedBoneNode(e)??null}set(e,t,n,r){let i=this.bone(e);i&&i.rotation.set(t*this.flip,n,r*this.flip)}update(e,t,n,r){this.t+=e;let i=t===`jump`;i&&!this.wasJump&&(this.jumpFrom=this.t,this.leap=Math.min(1,Math.max(0,(this.now.leg-W.walk.leg)/(W.run.leg-W.walk.leg)))),!i&&this.wasJump&&(this.landAt=this.t),this.wasJump=i;let a=1-Math.exp(-e*10);if(i)this.now.crouch-=this.now.crouch*a;else{let r=W[t];for(let e of Object.keys(r))this.now[e]+=(r[e]-this.now[e])*a;this.phase+=n*Se[t]*Math.PI*2*e}this.jumpW+=(+!!i-this.jumpW)*(1-Math.exp(-e*(i?30:16))),i&&(this.lastJump=J((this.t-this.jumpFrom)/xe,this.leap));let o=this.lastJump,s=this.jumpW,c=(e,t)=>e+(t-e)*s,l=Ee(this.t-this.landAt),u=this.now,d=Math.sin(this.phase),f=Math.sin(this.t*1.6)*.02,p=Math.max(0,Math.sin(this.phase+Math.PI/2))*u.knee,m=Math.max(0,Math.sin(this.phase-Math.PI/2))*u.knee,h=K.thigh*l,g=K.knee*l,_=u.crouch,v=c(-d*u.leg,o.thighL)-h-_*G.thigh,y=c(d*u.leg,o.thighR)-h-_*G.thigh,b=c(p+.05,o.kneeL)+g+_*G.knee,x=c(m+.05,o.kneeR)+g+_*G.knee;this.set(`leftUpperLeg`,v,0,0),this.set(`rightUpperLeg`,y,0,0),this.set(`leftLowerLeg`,b,0,0),this.set(`rightLowerLeg`,x,0,0),this.set(`leftFoot`,c(0,o.footL)+h-g-_*G.foot,0,0),this.set(`rightFoot`,c(0,o.footR)+h-g-_*G.foot,0,0);let S=Ce-c(0,o.armUp)-l*.35-_*.15;this.set(`leftUpperArm`,c(d*u.arm,o.armL)-l*.25-_*.35,0,-S+f*.5),this.set(`rightUpperArm`,c(-d*u.arm,o.armR)-l*.25-_*.35,0,S-f*.5);let C=c(.18+u.arm*.7,o.elbow)+l*.3+_*.3;this.set(`leftLowerArm`,0,-C,0),this.set(`rightLowerArm`,0,C,0);let w=1-s,T=u.lean+_*G.lean;this.set(`spine`,c(T,o.spine)+f+l*.3,-d*u.arm*.15*w,0),this.set(`chest`,f*.5,-d*u.arm*.1*w,0),this.set(`neck`,c(-T*.6,o.neck)-l*.2,0,0);let E=this.bone(`hips`);if(E){let e=this.thighLen*(1-Math.cos(h))+this.shinLen*(1-Math.cos(g-h));E.position.y=this.hips0*(1-_*G.drop)+(-Math.abs(Math.cos(this.phase))*u.bounce*2+u.bounce)*(1-s)-e}let D=this.vrm.expressionManager;if(D){this.t>this.blinkAt&&(this.blinkFrom=this.t,this.blinkAt=this.t+2+Math.random()*3);let t=this.t-this.blinkFrom;D.setValue(`blink`,t<.15?1-Math.abs(t-.075)/.075:0),this.mouth+=((r?.35+.35*Math.abs(Math.sin(this.t*14)):0)-this.mouth)*(1-Math.exp(-e*18)),D.setValue(`aa`,this.mouth)}}},De=`dcneo-space`,Oe=`key`,ke=`avatars`,Ae=`meta`;function je(){return new Promise((e,t)=>{let n=indexedDB.open(De,1);n.onupgradeneeded=()=>{let e=n.result;e.objectStoreNames.contains(Oe)||e.createObjectStore(Oe),e.objectStoreNames.contains(ke)||e.createObjectStore(ke,{keyPath:`h`}),e.objectStoreNames.contains(Ae)||e.createObjectStore(Ae,{keyPath:`h`})},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)})}async function X(e,t,n){let r=await je();try{return await new Promise((i,a)=>{let o=r.transaction([e],t),s=n(o.objectStore(e));o.oncomplete=()=>i(s?s.result:void 0),o.onerror=()=>a(o.error),o.onabort=()=>a(o.error)})}finally{r.close()}}var Me=null;function Ne(){return Me??=(async()=>{let e=await X(Oe,`readonly`,e=>e.get(`k`));if(e)return e;let t=await crypto.subtle.generateKey({name:`AES-GCM`,length:256},!1,[`encrypt`,`decrypt`]);await X(Oe,`readwrite`,e=>e.add(t,`k`)).catch(()=>{});let n=await X(Oe,`readonly`,e=>e.get(`k`));if(!n)throw Error(`no key`);return n})().catch(e=>{throw Me=null,e}),Me}async function Pe(e){try{let t=await X(ke,`readonly`,t=>t.get(e));if(!t)return null;try{let n=await crypto.subtle.decrypt({name:`AES-GCM`,iv:t.iv},await Ne(),t.data);return X(Ae,`readwrite`,n=>void n.put({h:e,size:t.data.byteLength,used:Date.now()})).catch(()=>{}),{k:t.k,data:n}}catch{return await Fe(e).catch(()=>{}),null}}catch{return null}}async function Fe(e){await X(ke,`readwrite`,t=>void t.delete(e)),await X(Ae,`readwrite`,t=>void t.delete(e))}var Ie=`space-perf`,Le=33.4,Re=6e4,ze=1e3;function Be(){try{return localStorage.getItem(Ie)===`legacy`}catch{return!1}}function Ve(e=200){return new Promise(t=>{let n=!1,r=()=>{n||(n=!0,clearTimeout(i),t())},i=setTimeout(r,e);requestAnimationFrame(()=>setTimeout(r,0))})}function He(e,t){return e.length?e[Math.min(e.length-1,Math.floor(t*e.length))]:0}function Ue(e){let t=[...e].sort((e,t)=>e-t);return{p50:He(t,.5),p95:He(t,.95),p99:He(t,.99),max:t.length?t[t.length-1]:0}}var We=1e3;function Ge(e){return Math.max(Le,e*2)}var Z=e=>Math.round(e*10)/10,Ke=class{mode;gaps=[];work=[];calls=0;tris=0;last=0;since=performance.now();watches=new Set;hitches=0;limits=null;constructor(e){this.mode=e}frame(e,t,n,r,i=0){let a=this.last?e-this.last:0;if(!(a>We)&&a>0){let e=Ge(i);this.limits=this.limits?[Math.min(this.limits[0],e),Math.max(this.limits[1],e)]:[e,e],this.gaps.push(a),a>e&&this.hitches++;for(let t of this.watches)a>t.worst&&(t.worst=a),a>e&&t.hitches++,t.limit=Math.max(t.limit,e)}for(let t of this.watches)t.shownAt!==null&&e-t.shownAt>ze&&this.endWatch(t,e);this.last=e,this.work.push(t),this.calls+=n.calls,this.tris+=n.triangles,e-this.since>=Re&&this.summary(e,n,r)}watch(e){let t={label:e,start:performance.now(),shownAt:null,worst:0,hitches:0,limit:Le,steps:{}};return this.watches.add(t),{steps:t.steps,shown:()=>{t.steps.total=performance.now()-t.start,t.shownAt=performance.now()},failed:()=>this.watches.delete(t)}}endWatch(e,t){this.watches.delete(e);let n=Object.entries(e.steps).map(([e,t])=>`${e} ${Math.round(t)}`).join(` `);console.info(`[space] avatar shown (${e.label}, ${this.mode}): ${n} ms; worst frame ${Z(e.worst)}ms, ${e.hitches} over ${Z(e.limit)}ms, till ${Math.round(t-e.start)}ms`)}summary(e,t,n){let r=Math.max(1,this.work.length),i=Ue(this.gaps),a=Ue(this.work),o=performance.memory,s=o?`${Math.round(o.usedJSHeapSize/1048576)}MB`:`-`,[c,l]=this.limits??[Le,Le],u=c===l?`${Z(c)}`:`${Z(c)}-${Z(l)}`;console.info(`[space] perf ${Math.round((e-this.since)/1e3)}s (${this.mode}) frames ${this.gaps.length} gap p50/p95/p99/max ${Z(i.p50)}/${Z(i.p95)}/${Z(i.p99)}/${Z(i.max)}ms over${u} ${this.hitches} work p50/p95/max ${Z(a.p50)}/${Z(a.p95)}/${Z(a.max)}ms draw calls ${Math.round(this.calls/r)} tris ${Math.round(this.tris/r)} programs ${t.programs} textures ${t.textures} geometries ${t.geometries} avatars ${n} heap ${s}`),this.gaps=[],this.hitches=0,this.limits=null,this.work=[],this.calls=0,this.tris=0,this.since=e}left(e){let t=performance.memory,n=t?`${Math.round(t.usedJSHeapSize/1048576)}MB`:`-`;console.info(`[space] left (${this.mode}): programs ${e.programs} textures ${e.textures} geometries ${e.geometries} heap ${n}`)}},qe=`spaceFromUnitypackage`;async function Je(e,t,n={},r=!1){let i=performance.now(),a=async e=>{n[e]=(n[e]??0)+performance.now()-i,r||await Ve(),i=performance.now()},o;if(e){let{vrmFromUnityPackage:e}=await he(async()=>{let{vrmFromUnityPackage:e}=await import(`./vrc-import-Cv9Ku1qa.js`).then(e=>e.t);return{vrmFromUnityPackage:e}},__vite__mapDeps([0,1,2]),import.meta.url);o=await e(t),o.scene.userData[qe]=!0,await a(`parse`)}else{let e=new me;e.register(e=>new ue(e,{autoUpdateHumanBones:!0}));let n=await e.parseAsync(t,``),r=n.userData.vrm;if(!r)throw Error(`not a VRM`);await a(`parse`),V.removeUnnecessaryVertices(n.scene),await a(`vertices`),V.combineSkeletons(n.scene),V.rotateVRM0(r),await a(`skeleton`),o=r}return await fe(o.scene).catch(()=>{}),await a(`textures`),pe(o.scene),Ze(o.scene),n.materials=performance.now()-i,o}function Ye(e){let t=new Set;if(typeof ImageBitmap<`u`)for(let n of ge(e.scene))n.image instanceof ImageBitmap&&t.add(n.image);V.deepDispose(e.scene);for(let e of t)e.close()}var Xe=1;function Ze(e,t=55){let n=1/Math.tan(T.degToRad(t)/2),r=new Set;return e.traverse(e=>{let t=e;if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material]){let t=e;t.isMToonMaterial&&!r.has(t)&&t.outlineWidthMode===de.ScreenCoordinates&&(r.add(t),t.outlineWidthFactor=t.outlineWidthFactor*Xe/n,t.outlineWidthMode=de.WorldCoordinates)}}),r.size}var Qe=30,$e={min:.3,max:30},et={min:.05,max:50},tt=.008,nt=class{camera;things=new Map;ray=new g;held=null;at=new N;turned=new l;moved=!1;nudged=!1;constructor(e){this.camera=e,this.ray.far=Qe}get holding(){return this.held!==null}get heldThing(){return this.held}add(e,t={}){this.things.set(e,t)}remove(e){this.held===e&&this.drop(),this.things.delete(e)}aimed(e){if(this.things.size===0)return null;this.ray.setFromCamera(new F(e?.x??0,e?.y??0),this.camera);for(let e of this.ray.intersectObjects([...this.things.keys()],!0))for(let t=e.object;t;t=t.parent)if(this.things.has(t))return t;return null}grab(e){let t=e&&this.aimed(e)||this.aimed();if(!t)return!1;this.held=t,this.moved=this.nudged=!1,this.camera.updateMatrixWorld(),t.updateMatrixWorld();let n=t.getWorldPosition(new N);this.at.copy(this.camera.worldToLocal(n));let r=this.camera.getWorldQuaternion(new l);return this.turned.copy(r.invert().multiply(t.getWorldQuaternion(new l))),this.things.get(t)?.onGrab?.(t),!0}drop(){let e=this.held;if(!e)return;this.held=null;let t=this.things.get(e);this.moved&&t?.onChange?.(e,!0),t?.onDrop?.(e)}turn(e,t,n){if(this.held){if(n){let t=this.camera.getWorldQuaternion(new l),n=t.clone().multiply(this.turned);n.premultiply(new l().setFromAxisAngle(new N(0,1,0),e*tt)),this.turned.copy(t.invert().multiply(n))}else{let n=new l().setFromAxisAngle(new N(0,1,0),e*tt),r=new l().setFromAxisAngle(new N(1,0,0),t*tt);this.turned.premultiply(n.multiply(r))}this.nudged=!0}}square(){if(!this.held)return;this.camera.updateMatrixWorld();let e=this.camera.getWorldQuaternion(new l),t=e.clone().multiply(this.turned);this.turned.copy(e.invert().multiply(it(t))),this.nudged=!0}push(e){if(!this.held)return;let t=this.at.length();if(t<1e-6)return;let n=Math.min($e.max,Math.max($e.min,t*Math.exp(-e*.0015)));this.at.multiplyScalar(n/t),this.nudged=!0}resize(e){let t=this.held;if(!t)return;let n=Math.min(et.max,Math.max(et.min,t.scale.x*Math.exp(-e*.0015)));t.scale.setScalar(n),this.nudged=!0}follow(){let e=this.held;if(!e)return;if(!e.parent)return this.drop();this.camera.updateMatrixWorld();let t=this.camera.localToWorld(this.at.clone()),n=this.camera.getWorldQuaternion(new l).multiply(this.turned);e.parent.updateMatrixWorld();let r=e.parent.getWorldQuaternion(new l),i=e.parent.worldToLocal(t),a=r.invert().multiply(n),o=this.nudged||i.distanceToSquared(e.position)>1e-8||a.angleTo(e.quaternion)>1e-4;e.position.copy(i),e.quaternion.copy(a),e.updateMatrixWorld(!0),this.nudged=!1,o&&(this.moved=!0,this.things.get(e)?.onChange?.(e,!1))}dispose(){this.held=null,this.things.clear()}},rt=[new N(1,0,0),new N(0,1,0),new N(0,0,1)];function it(e){let t=new I().makeRotationFromQuaternion(e),n=new N,r=new N;t.extractBasis(n,r,new N);let i=(e,t)=>{let n=-1,r=-1;for(let i=0;i<3;i++){if(i===t)continue;let a=Math.abs(e.dot(rt[i]));a>r&&(r=a,n=i)}return{i:n,v:rt[n].clone().multiplyScalar(e.dot(rt[n])<0?-1:1)}},a=i(n,-1),o=i(r,a.i),s=new N().crossVectors(a.v,o.v);return new l().setFromRotationMatrix(new I().makeBasis(a.v,o.v,s))}var Q={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},$=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},at=new j(-1,1,1,-1,0,1),ot=new class extends D{constructor(){super(),this.setAttribute(`position`,new d([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new d([0,2,0,0,2,0],2))}},st=class{constructor(e){this._mesh=new P(ot,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,at)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ct=class extends ${constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof L?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=B.clone(e.uniforms),this.material=new L({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new st(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},lt=class extends ${constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},ut=class extends ${constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},dt=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new F);this._width=n.width,this._height=n.height,t=new y(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:c}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ct(Q),this.copyPass.material.blending=0,this.timer=new ie}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}lt!==void 0&&(r instanceof lt?n=!0:r instanceof ut&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new F);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},ft=class extends ${constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new x}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},pt={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:`x`,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new F},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new I},cameraProjectionMatrixInverse:{value:new I},cameraWorldMatrix:{value:new I},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new N(-1,-1,-1)},sceneBoxMax:{value:new N(1,1,1)}},vertexShader:`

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
		}`},mt={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},ht={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function gt(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=_t(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new N(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let o=new h(i,t,t);return o.wrapS=a,o.wrapT=a,o.needsUpdate=!0,o}function _t(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var vt={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:yt(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new F},cameraProjectionMatrixInverse:{value:new I},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function yt(e,t,n){let r=bt(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function bt(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new N(Math.cos(a),Math.sin(a),o))}return r}var xt=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,ee=v-w+2*d,te=g-1+3*d,A=_-1+3*d,ne=v-1+3*d,j=c&255,M=l&255,N=u&255,P=this.perm[j+this.perm[M+this.perm[N]]]%12,re=this.perm[j+y+this.perm[M+b+this.perm[N+x]]]%12,ie=this.perm[j+S+this.perm[M+C+this.perm[N+w]]]%12,F=this.perm[j+1+this.perm[M+1+this.perm[N+1]]]%12,I=.6-g*g-_*_-v*v;I<0?r=0:(I*=I,r=I*I*this._dot3(this.grad3[P],g,_,v));let L=.6-T*T-E*E-D*D;L<0?i=0:(L*=L,i=L*L*this._dot3(this.grad3[re],T,E,D));let R=.6-O*O-k*k-ee*ee;R<0?a=0:(R*=R,a=R*R*this._dot3(this.grad3[ie],O,k,ee));let z=.6-te*te-A*A-ne*ne;return z<0?o=0:(z*=z,o=z*z*this._dot3(this.grad3[F],te,A,ne)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,ee=T>E?8:0,te=w>D?4:0,A=T>D?2:0,ne=+(E>D),j=O+k+ee+te+A+ne,M=+(a[j][0]>=3),N=+(a[j][1]>=3),P=+(a[j][2]>=3),re=+(a[j][3]>=3),ie=+(a[j][0]>=2),F=+(a[j][1]>=2),I=+(a[j][2]>=2),L=+(a[j][3]>=2),R=+(a[j][0]>=1),z=+(a[j][1]>=1),ae=+(a[j][2]>=1),oe=+(a[j][3]>=1),B=w-M+c,se=T-N+c,ce=E-P+c,le=D-re+c,ue=w-ie+2*c,V=T-F+2*c,de=E-I+2*c,fe=D-L+2*c,pe=w-R+3*c,me=T-z+3*c,he=E-ae+3*c,ge=D-oe+3*c,_e=w-1+4*c,ve=T-1+4*c,ye=E-1+4*c,be=D-1+4*c,xe=h&255,H=g&255,U=_&255,W=v&255,Se=o[xe+o[H+o[U+o[W]]]]%32,Ce=o[xe+M+o[H+N+o[U+P+o[W+re]]]]%32,G=o[xe+ie+o[H+F+o[U+I+o[W+L]]]]%32,we=o[xe+R+o[H+z+o[U+ae+o[W+oe]]]]%32,Te=o[xe+1+o[H+1+o[U+1+o[W+1]]]]%32,K=.6-w*w-T*T-E*E-D*D;K<0?l=0:(K*=K,l=K*K*this._dot4(i[Se],w,T,E,D));let q=.6-B*B-se*se-ce*ce-le*le;q<0?u=0:(q*=q,u=q*q*this._dot4(i[Ce],B,se,ce,le));let J=.6-ue*ue-V*V-de*de-fe*fe;J<0?d=0:(J*=J,d=J*J*this._dot4(i[G],ue,V,de,fe));let Ee=.6-pe*pe-me*me-he*he-ge*ge;Ee<0?f=0:(Ee*=Ee,f=Ee*Ee*this._dot4(i[we],pe,me,he,ge));let Y=.6-_e*_e-ve*ve-ye*ye-be*be;return Y<0?p=0:(Y*=Y,p=Y*Y*this._dot4(i[Te],_e,ve,ye,be)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},St=class e extends ${constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=gt(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new y(this.width,this.height,{type:c,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new L({defines:Object.assign({},pt.defines),uniforms:B.clone(pt.uniforms),vertexShader:pt.vertexShader,fragmentShader:pt.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new b,this.normalMaterial.blending=0,this.pdMaterial=new L({defines:Object.assign({},vt.defines),uniforms:B.clone(vt.uniforms),vertexShader:vt.vertexShader,fragmentShader:vt.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new L({defines:Object.assign({},mt.defines),uniforms:B.clone(mt.uniforms),vertexShader:mt.vertexShader,fragmentShader:mt.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new L({uniforms:B.clone(Q.uniforms),vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new L({uniforms:B.clone(ht.uniforms),vertexShader:ht.vertexShader,fragmentShader:ht.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new st(null),this._originalClearColor=new x,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e===void 0?(this.depthTexture=new r,this.depthTexture.format=i,this.depthTexture.type=O,this.normalRenderTarget=new y(this.width,this.height,{minFilter:n,magFilter:n,type:c,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0):(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1);let a=+!!this.normalTexture,o=this.depthTexture===this.normalTexture?`w`:`x`;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=a,this.gtaoMaterial.defines.DEPTH_SWIZZLING=o,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=a,this.pdMaterial.defines.DEPTH_SWIZZLING=o,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=yt(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new xt,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new h(r,e,e,le,w);return i.wrapS=a,i.wrapT=a,i.needsUpdate=!0,i}};St.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Ct={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new x(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},wt=class e extends ${constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new F(256,256):new F(e.x,e.y),this.clearColor=new x(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new y(i,a,{type:c,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new y(i,a,{type:c,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new y(i,a,{type:c,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Ct;this.highPassUniforms=B.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new L({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new F(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=B.clone(Q.uniforms),this.blendMaterial=new L({uniforms:this.copyUniforms,vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new x,this._oldClearAlpha=1,this._basic=new A,this._fsQuad=new st(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new F(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new L({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new F(.5,.5)},direction:{value:new F(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new L({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};wt.BlurDirectionX=new F(1,0),wt.BlurDirectionY=new F(0,1);var Tt={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Et=class extends ${constructor(){super(),this.isOutputPass=!0,this.uniforms=B.clone(Tt.uniforms),this.material=new t({name:Tt.name,uniforms:this.uniforms,vertexShader:Tt.vertexShader,fragmentShader:Tt.fragmentShader}),this._fsQuad=new st(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Dt={map:4096,half:21,bias:-4e-4,normalBias:.025,radius:3};function Ot(e,t,n){let r=new E(10,48,24),i=t.clone(),a=t.clone().lerp(new x(16777215),.6),o=n.clone(),c=r.attributes.position,l=new Float32Array(c.count*3),u=new x;for(let e=0;e<c.count;e++){let t=c.getY(e)/10;t>=0?u.copy(a).lerp(i,Math.min(1,t*1.6)):u.copy(a).lerp(o,Math.min(1,-t*4)),l.set([u.r,u.g,u.b],e*3)}r.setAttribute(`color`,new C(l,3));let d=new A({vertexColors:!0,side:1}),f=new s;f.add(new P(r,d));let p=new E(1.2,16,8),m=new A({color:new x(4,3.8,3.4)}),h=new P(p,m);h.position.set(-3,7,5),f.add(h);let g=new ae(e),_=g.fromScene(f,.02);return g.dispose(),r.dispose(),d.dispose(),p.dispose(),m.dispose(),_.texture}var kt=class{composer;gtao;bloom;constructor(e,t,n){let r=e.getDrawingBufferSize(new F),i=Math.max(1,r.x),a=Math.max(1,r.y),o=new y(i,a,{type:c,samples:4});this.composer=new dt(e,o),this.composer.addPass(new ft(t,n)),this.gtao=new St(t,n,i,a),this.gtao.updateGtaoMaterial({radius:.35,distanceExponent:1,thickness:1,scale:1,samples:16}),this.gtao.blendIntensity=.75;let s=this.gtao,l=s._overrideVisibility.bind(this.gtao);s._overrideVisibility=()=>{l(),t.traverse(e=>{e.isSprite&&e.visible&&(e.visible=!1,s._visibilityCache.push(e))})},this.composer.addPass(this.gtao),this.bloom=new wt(new F(i,a),.28,.5,.9),this.composer.addPass(this.bloom),this.composer.addPass(new Et)}setSize(e,t,n){this.composer.setPixelRatio(n),this.composer.setSize(Math.max(1,e),Math.max(1,t))}render(){this.composer.render()}dispose(){this.gtao.dispose(),this.bloom.dispose(),this.composer.dispose()}},At={k:1.3,m:.3},jt=6;function Mt(e,t){let n=t||!!e.userData.spaceFromUnitypackage;e.traverse(e=>{let t=e;if(n||!t.isMesh||!t.geometry?.attributes?.position){e.frustumCulled=!1;return}let r=t.geometry;r.boundingSphere||r.computeBoundingSphere();let i=r.boundingSphere;if(!i||!Number.isFinite(i.radius)||i.radius<=0){e.frustumCulled=!1;return}let a=i.clone();a.radius=a.radius*At.k+At.m,t.isSkinnedMesh?t.boundingSphere=a:r.boundingSphere=a,e.frustumCulled=!0})}var Nt=-13.85,Pt=3.6,Ft=2.4,It=[{id:`low`,label:`低`,width:512},{id:`mid`,label:`中`,width:1024},{id:`high`,label:`高`,width:2048}],Lt=`space-mirror-quality`;function Rt(){let e=localStorage.getItem(Lt);return It.some(t=>t.id===e)?e:`mid`}function zt(e){localStorage.setItem(Lt,e)}function Bt(e){let t=It.find(t=>t.id===e)?.width??1024;return[t,Math.round(t*Ft/Pt)]}var Vt={start:3.4,min:1.4,max:9},Ht={start:.22,min:-.35,max:1.2},Ut={right:.6,up:1.4,back:1.6};function Wt(e,t=new N){let n=Math.sin(e),r=Math.cos(e);return t.set(-r*Ut.right-n*Ut.back,Ut.up,n*Ut.right-r*Ut.back).setLength(10)}var Gt={start:.05,min:-1.35,max:1.35},Kt=.32;function qt(){return Math.min(window.devicePixelRatio||1,1.5)}var Jt={start:30,min:6,max:48},Yt={start:.95,min:.2,max:1.52},Xt=.07,Zt=class{camera;yaw=Math.PI;firstPerson=!1;pitch=Ht.start;dist=Vt.start;myScale=1;holder;renderer;scene=new s;sun=new f(16777215,1.6);hemi=new m(16777215,9080729,1.6);worldDef=H(void 0);roomParts=[];other=null;roomLook=null;me=new o;vrm=null;vrmMotion=null;myFigure=null;mySaid=null;eye=1.35;baseEye=1.35;crouch=0;figures=new Map;disposables=[];loads=Promise.resolve();disposed=!1;mirror=null;mirrorQuality;light=!1;mirrorSkip=0;god;legacy=Be();perf=new Ke(this.legacy?`legacy`:`prepared`);warm=null;look=`plain`;post=null;env=null;dual=[];shadeCount=0;size={w:1,h:1};constructor(t,n,r=`mid`,i={}){this.mirrorQuality=r,this.god=!!i.god,this.god&&(this.pitch=Yt.start,this.dist=Jt.start,this.yaw=0),this.renderer=new R({canvas:t,antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(qt()),this.renderer.outputColorSpace=_,this.renderer.info.autoReset=!1,this.camera=new e(55,1,.05,200);let a=new x(12572912);this.scene.background=a,this.scene.fog=this.god?new p(a,60,120):new p(a,18,48),this.scene.add(this.hemi),Wt(this.yaw,this.sun.position),this.scene.add(this.sun);let o=this.scene.children.length;this.build(),this.roomParts=this.scene.children.slice(o),this.god||this.scene.add(this.me),this.myFigure=new Qt(n,null),this.me.add(this.myFigure.group),this.holder=new nt(this.camera),this.scene.onBeforeRender=(e,t,n)=>{n===this.camera&&this.holder.follow()};let s=this.sun.shadow.camera;s.left=s.bottom=-Dt.half,s.right=s.top=Dt.half,s.near=-40,s.far=40,s.updateProjectionMatrix(),this.sun.shadow.mapSize.set(Dt.map,Dt.map),this.sun.shadow.bias=Dt.bias,this.sun.shadow.normalBias=Dt.normalBias,this.sun.shadow.radius=Dt.radius,i.world&&this.setWorld(i.world),i.look&&this.setLook(i.look)}get ground(){return this.worldDef.ground}setWorld(e){let t=H(e);if(t===this.worldDef)return;this.other&&=(this.scene.remove(this.other.group),this.other.dispose(),null);let n=this.scene.fog,r=this.scene.background;if(!this.worldDef.look){let e={sky:r.getHex(),fog:{color:n.color.getHex(),near:n.near,far:n.far},hemi:{sky:this.hemi.color.getHex(),ground:this.hemi.groundColor.getHex(),intensity:this.hemi.intensity},sun:{color:this.sun.color.getHex(),intensity:this.sun.intensity}};this.roomLook={look:e,mirror:this.mirror?.position.clone()??null}}this.worldDef=t;let i=t.look?.(this.god)??this.roomLook?.look;i&&(r.setHex(i.sky),n.color.setHex(i.fog.color),n.near=i.fog.near,n.far=i.fog.far,this.hemi.color.setHex(i.hemi.sky),this.hemi.groundColor.setHex(i.hemi.ground),this.hemi.intensity=i.hemi.intensity,this.sun.color.setHex(i.sun.color),this.sun.intensity=i.sun.intensity);let a=!t.build;for(let e of this.roomParts)e.visible=a;if(this.mirror){let e=a?this.roomLook?.mirror:t.mirror;this.mirror.visible=a||!!t.mirror,e&&this.mirror.position.set(e.x,e.y,e.z)}t.build&&(this.other=t.build(this.renderer),this.scene.add(this.other.group)),this.realLight()}realLight(){let e=this.look===`real`&&!this.other;this.sun.castShadow=e,this.scene.environment=e?this.env:null,this.shade()}build(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);t.fillStyle=`#e9ecef`,t.fillRect(0,0,64,64),t.fillStyle=`#dde2e7`,t.fillRect(0,0,32,32),t.fillRect(32,32,32,32);let r=new M(e);r.wrapS=r.wrapT=a,r.repeat.set(14,14),r.magFilter=n,r.colorSpace=_;let i=this.keep(new P(new u(28,28),new k({map:r})));this.twin(i,new S({map:r,roughness:.32,metalness:0})),i.rotation.x=-Math.PI/2,this.scene.add(i);let o=this.keep(new P(new u(200,200),new k({color:13227716})));this.twin(o,new S({color:13227716,roughness:.95,metalness:0})),o.rotation.x=-Math.PI/2,o.position.y=-.01,this.scene.add(o);let s=new k({color:12174028}),c=new S({color:12174028,roughness:.4,metalness:.6});this.disposables.push(c);for(let[e,t,n,r]of[[0,-14,28,.15],[0,14,28,.15],[-14,0,.15,28],[14,0,.15,28]]){let i=this.keep(new P(new oe(n,.5,r),s));i.position.set(e,.25,t),this.dual.push({mesh:i,plain:s,real:c}),this.scene.add(i)}for(let[e,t,n,r,i]of[[-6,5,1.2,.45,15906976],[7,3,1.6,.3,11063526],[5,-6,1,1,12826088],[-7,-5,2.4,.6,12116144],[0,9,3,.25,15981979]]){let a=this.keep(new P(new oe(n,r,n),new k({color:i})));this.twin(a,new ce({color:i,roughness:.25,metalness:0,clearcoat:.6,clearcoatRoughness:.15})),a.position.set(e,r/2,t),this.scene.add(a)}let[l,d]=Bt(this.mirrorQuality),f=new U(new u(Pt,Ft),{textureWidth:l,textureHeight:d,color:12109004,clipBias:.003});this.mirror=f,f.position.set(0,1.45,Nt+.06),this.scene.add(f),this.disposables.push(f);let p=f.onBeforeRender.bind(f);f.onBeforeRender=(...e)=>{if(this.light&&this.mirrorSkip++%2==1||this.scene.overrideMaterial)return;let t=!this.me.visible;this.me.visible=!0;let n=this.sun.position.z;this.sun.position.z=-n;try{p(...e)}finally{t&&(this.me.visible=!1),this.sun.position.z=n,this.sun.updateMatrixWorld()}};let m=this.keep(new P(new oe(3.84,2.6399999999999997,.1),new k({color:9075306})));m.position.set(0,1.45,Nt),this.twin(m,new S({color:9075306,roughness:.45,metalness:.15})),this.scene.add(m)}twin(e,t){this.disposables.push(t),this.dual.push({mesh:e,plain:e.material,real:t})}setLook(e){if(e===this.look)return;this.look=e;let t=e===`real`,n=this.renderer;n.shadowMap.enabled=t,n.shadowMap.type=1,n.toneMapping=t?7:0,n.toneMappingExposure=1;let r=this.roomLook?new x(this.roomLook.look.sky):this.scene.background;t&&!this.env&&(this.env=Ot(n,r,new x(13227716)));for(let e of this.dual)e.mesh.material=t?e.real:e.plain;t?(this.post=new kt(n,this.scene,this.camera),this.post.setSize(this.size.w,this.size.h,n.getPixelRatio())):(this.post?.dispose(),this.post=null),this.realLight(),this.scene.traverse(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])e.needsUpdate=!0})}shade(){let e=this.look===`real`&&!this.other;this.scene.traverse(t=>{if(t.userData.fakeShadow){t.visible=!e;return}let n=t;n.isMesh&&t!==this.mirror&&(n.castShadow=e,n.receiveShadow=e)})}keep(e){this.disposables.push(e.geometry);let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t){this.disposables.push(e);let t=e.map;t&&this.disposables.push(t)}return e}setAvatar(e){if(this.vrm&&(this.me.remove(this.vrm.scene),Ye(this.vrm)),this.vrm=e,this.vrmMotion=e?new Y(e):null,this.myFigure&&(this.myFigure.group.visible=!e),!e)return;Mt(e.scene,this.legacy),this.me.add(e.scene),e.update(0),e.scene.updateMatrixWorld(!0);let t=e.humanoid?.getNormalizedBoneNode(`head`);t&&(this.me.scale.setScalar(1),this.me.updateMatrixWorld(!0),this.baseEye=Math.max(.6,t.getWorldPosition(new N).y-this.me.position.y+.08),this.me.scale.setScalar(this.myScale),this.eye=this.baseEye*this.myScale)}async prepare(e,t={}){if(this.legacy)return!this.disposed;let n=this.renderer,r=e.scene,i=[];r.traverse(e=>{e.isMesh&&(i.push(e),this.look===`real`&&!this.other&&(e.castShadow=e.receiveShadow=!0)),e.frustumCulled=!1}),r.updateMatrixWorld(!0);let a=performance.now(),o=[],s=this.mirror?.getRenderTarget()??null;for(let e of i){if(this.disposed)return!1;try{s&&(n.setRenderTarget(s),o.push(n.compileAsync(e,this.camera,this.scene))),n.setRenderTarget(null),o.push(n.compileAsync(e,this.camera,this.scene))}finally{n.setRenderTarget(null)}await Ve()}await Promise.all(o),t.shaders=performance.now()-a,a=performance.now();let c=performance.now();for(let e of ge(r)){if(this.disposed)return!1;n.initTexture(e),performance.now()-c>jt&&(await Ve(),c=performance.now())}t.upload=performance.now()-a,a=performance.now();let l=this.warmPlace(),u=i.map(e=>e.visible);l.scene.add(r);try{for(let e=0;e<i.length;e++){if(this.disposed)return!1;if(u[e]){for(let t=0;t<i.length;t++)i[t].visible=t===e;try{n.setRenderTarget(l.target),n.render(l.scene,this.camera)}finally{n.setRenderTarget(null)}await Ve()}}}finally{for(let e=0;e<i.length;e++)i[e].visible=u[e];l.scene.remove(r)}return t.warm=performance.now()-a,!this.disposed}warmPlace(){if(this.warm)return this.warm;let e=new s;e.fog=this.scene.fog,e.add(new m(16777215,9080729,1.6));let t=new f(16777215,1.6);t.position.set(0,10,0),e.add(t);let n=new y(1,1);return this.warm={scene:e,target:n},this.warm}scaleMe(e){this.myScale=Math.min(_e.max,Math.max(_e.min,this.myScale*Math.exp(-e*.001))),this.me.scale.setScalar(this.myScale),this.eye=this.baseEye*this.myScale}attach(e){this.scene.add(e)}setMirrorQuality(e){if(e===this.mirrorQuality)return;this.mirrorQuality=e;let[t,n]=Bt(e);this.mirror?.getRenderTarget().setSize(t,n)}setLight(e){this.light=e,this.renderer.setPixelRatio(e?1:qt()),this.post?.setSize(this.size.w,this.size.h,this.renderer.getPixelRatio())}resize(e,t){this.size={w:e,h:t},this.renderer.setSize(e,t,!1),this.post?.setSize(e,t,this.renderer.getPixelRatio()),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}turn(e,t){this.yaw-=e*.005,this.pitch=this.clampPitch(this.pitch+t*.004)}clampPitch(e){let t=this.god?Yt:this.firstPerson?Gt:Ht;return Math.min(t.max,Math.max(t.min,e))}zoom(e){this.firstPerson||(this.dist=Math.min(Vt.max,Math.max(Vt.min,this.dist*Math.exp(e*.001))))}toggleView(){return this.firstPerson=!this.firstPerson,this.pitch=this.clampPitch(this.pitch),this.firstPerson}godZoom(e){!Number.isFinite(e)||e<=0||(this.dist=Math.min(Jt.max,Math.max(Jt.min,this.dist*e)))}godFrame(e,t,n=0){let r=performance.now();this.syncPeers(e,t);let i=Math.max(1,this.dist*Xt);for(let e of this.figures.values())e.sizeTag(i);let a=Math.cos(this.pitch)*this.dist;this.camera.position.set(-Math.sin(this.yaw)*a,Math.sin(this.pitch)*this.dist,-Math.cos(this.yaw)*a),this.camera.lookAt(0,0,0),this.other?.frame?.(e),this.draw(r,n)}draw(e,t){this.renderer.info.reset(),this.look===`real`&&!this.other&&this.shadeCount++%30==0&&this.shade(),this.post&&!this.light?this.post.render():this.renderer.render(this.scene,this.camera);let n=performance.now(),r=this.renderer.info,i=+!!this.vrm;for(let e of this.figures.values())e.hasVrm&&i++;this.perf.frame(n,n-e,{calls:r.render.calls,triangles:r.render.triangles,programs:r.programs?.length??0,textures:r.memory.textures,geometries:r.memory.geometries},i,t)}setSaid(e){(e||this.mySaid)&&(this.mySaid||(this.mySaid=new $t,this.me.add(this.mySaid.sprite),this.disposables.push(this.mySaid)),this.mySaid.sprite.position.y=this.baseEye+.32,this.mySaid.set(e))}frame(e,t,n,r,i,a=0){let o=performance.now();this.me.position.set(t.x,t.y,t.z),this.me.rotation.y=t.ry;let s=Math.hypot(t.vx,t.vz);this.vrm&&this.vrmMotion?(this.vrmMotion.update(e,n,s,r),this.vrm.update(e)):this.myFigure?.animate(e,n,r),this.syncPeers(e,i),this.me.visible=!this.firstPerson,this.crouch+=(+!!be(n)-this.crouch)*(1-Math.exp(-e*10));let c=new N(t.x,t.y+this.eye*(1-this.crouch*Kt),t.z);if(Wt(this.yaw,this.sun.position),this.other?.frame?.(e),this.firstPerson){this.camera.position.copy(c);let e=Math.cos(this.pitch);this.camera.lookAt(c.x+Math.sin(this.yaw)*e,c.y-Math.sin(this.pitch),c.z+Math.cos(this.yaw)*e),this.draw(o,a);return}let l=Math.cos(this.pitch)*this.dist;this.camera.position.set(c.x-Math.sin(this.yaw)*l,c.y+Math.sin(this.pitch)*this.dist,c.z-Math.cos(this.yaw)*l);let u=this.worldDef.ground.height(this.camera.position.x,this.camera.position.z)+.15;this.camera.position.y<u&&(this.camera.position.y=u),this.camera.lookAt(c),this.draw(o,a)}ears(){let e=this.camera.position;return{x:e.x,y:e.y-this.eye,z:e.z}}syncPeers(e,t){let n=new Set;for(let r of t){n.add(r.id);let t=this.figures.get(r.id);t||(t=new Qt(r.color,r.name),t.group.position.set(r.x,r.y,r.z),t.group.rotation.y=r.ry,t.group.scale.setScalar(r.s??1),this.figures.set(r.id,t),this.scene.add(t.group)),r.av&&t.avatar!==r.av.h&&this.loadAvatar(t,r.av),t.setSaid(r.said),t.follow(e,r)}for(let[e,t]of this.figures)n.has(e)||(this.scene.remove(t.group),t.dispose(),this.figures.delete(e))}loadAvatar(e,t){e.avatar=t.h;let n=performance.now();this.loads=this.loads.then(async()=>{if(this.disposed||e.avatar!==t.h||e.gone)return;let r=this.perf.watch(`theirs`);r.steps.queue=performance.now()-n;let i=null;try{let n=performance.now(),a=await Pe(t.h);if(!a)return r.failed();r.steps.read=performance.now()-n,r.steps.mb=a.data.byteLength/1048576,i=await Je(a.k===`unitypackage`,a.data,r.steps,this.legacy);let o=()=>!this.disposed&&e.avatar===t.h&&!e.gone;if(!o()||!await this.prepare(i,r.steps)||!o()){r.failed(),Ye(i);return}n=performance.now(),e.setVrm(i,this.legacy),r.steps.show=performance.now()-n,r.shown()}catch(t){r.failed(),i&&!e.has(i)&&Ye(i),console.warn(`[space] their avatar`,t)}})}dispose(){this.disposed=!0,this.holder.dispose(),this.setAvatar(null);for(let e of this.figures.values())e.dispose();this.figures.clear(),this.myFigure?.dispose(),this.warm&&=(this.warm.target.dispose(),null),this.post?.dispose(),this.post=null,this.env?.dispose(),this.env=null;let e=this.renderer.info;this.perf.left({programs:e.programs?.length??0,textures:e.memory.textures,geometries:e.memory.geometries}),this.other?.dispose(),this.other=null;for(let e of this.disposables)e.dispose();this.renderer.dispose()}},Qt=class{group=new o;body=new o;head;owned=[];t=Math.random()*10;moving=0;crouch=0;tag=null;said=null;avatar=null;vrm=null;vrmMotion=null;gone=!1;constructor(e,t){let n=new k({color:new x(e)}),r=new A({color:2236962}),i=new ee(.22,.55,4,12),a=new E(.2,20,14),o=new E(.028,8,6),s=new P(i,n);s.position.y=.6,this.head=new P(a,n),this.head.position.y=1.22;for(let e of[-.07,.07]){let t=new P(o,r);t.position.set(e,.03,.18),this.head.add(t)}this.body.add(s,this.head),this.group.add(this.body);let c=new v(.32,20),l=new A({color:0,transparent:!0,opacity:.18,depthWrite:!1}),u=new P(c,l);if(u.rotation.x=-Math.PI/2,u.position.y=.005,u.userData.fakeShadow=!0,this.group.add(u),this.owned.push(n,r,i,a,o,c,l),t){let e=ln(t);e.position.y=1.7,this.group.add(e),this.owned.push(e.material,e.material.map),this.tag=e}}setVrm(e,t=!1){this.vrm&&(this.group.remove(this.vrm.scene),Ye(this.vrm)),this.vrm=e,this.vrmMotion=new Y(e),this.body.visible=!1,Mt(e.scene,t),this.group.add(e.scene),e.update(0),e.scene.updateMatrixWorld(!0);let n=e.humanoid?.getNormalizedBoneNode(`head`);n&&this.tag&&(this.tag.position.y=(n.getWorldPosition(new N).y-this.group.position.y)/(this.group.scale.y||1)+.38),this.placeSaid()}setSaid(e){(e||this.said)&&(this.said||(this.said=new $t,this.group.add(this.said.sprite),this.owned.push(this.said),this.placeSaid()),this.said.set(e))}placeSaid(){this.said&&(this.said.sprite.position.y=(this.tag?.position.y??1.55)+.16)}sizeTag(e){let t=this.tag;if(!t)return;t.userData.base||(t.userData.base={x:t.scale.x,y:t.scale.y});let n=t.userData.base,r=this.group.scale.x||1;t.scale.set(n.x*e/r,n.y*e/r,1),this.said?.resize(e/r)}follow(e,t){let n=1-Math.exp(-e*10),r=this.group.position;r.x+=(t.x-r.x)*n,r.z+=(t.z-r.z)*n,r.y+=(t.y-r.y)*Math.min(1,n*2),this.group.rotation.y+=ye(this.group.rotation.y,t.ry)*n;let i=this.group.scale.x;this.group.scale.setScalar(i+((t.s??1)-i)*n),this.animate(e,t.m,t.talk)}animate(e,t,n){if(this.vrm&&this.vrmMotion){this.vrmMotion.update(e,t,ve(t),n),this.vrm.update(e);return}let r=t===`run`?1.6:t===`jog`?1.15:t===`walk`?.7:t===`sneak`?.5:0;this.moving+=(r-this.moving)*(1-Math.exp(-e*8)),this.crouch+=(+!!be(t)-this.crouch)*(1-Math.exp(-e*10)),this.t+=e*(4+this.moving*8),this.body.position.y=Math.abs(Math.sin(this.t))*.05*this.moving,this.body.scale.y=1-this.crouch*.35,this.body.rotation.x=this.moving*.12+this.crouch*.15,this.head.scale.setScalar(n?1+Math.abs(Math.sin(this.t*2.2))*.06:1)}has(e){return this.vrm===e}get hasVrm(){return!!this.vrm}dispose(){this.gone=!0,this.vrm&&Ye(this.vrm),this.vrm=null,this.vrmMotion=null;for(let e of this.owned)e.dispose()}},$t=class{sprite;mat;text=``;base={x:1,y:1};k=1;constructor(){this.mat=new z({depthWrite:!1,depthTest:!1,transparent:!0}),this.sprite=new re(this.mat),this.sprite.renderOrder=10,this.sprite.center.set(.5,0),this.sprite.visible=!1}set(e){let t=e??``;if(t!==this.text){if(this.text=t,this.mat.map?.dispose(),this.mat.map=null,this.sprite.visible=!!t,t){let{tex:e,w:n,h:r}=cn(t);this.mat.map=e,this.base={x:n*en,y:r*en},this.resize(this.k)}this.mat.needsUpdate=!0}}resize(e){this.k=e,this.sprite.scale.set(this.base.x*e,this.base.y*e,1)}dispose(){this.mat.map?.dispose(),this.mat.dispose()}},en=.22/56,tn=`500 34px system-ui, "Yu Gothic UI", sans-serif`,nn=44,rn=560,an=22,on=16;function sn(e,t,n,r=3){let i=[],a=``;for(let o of e){if(a&&n(a+o)>t&&(i.push(a),a=``,i.length===r))break;a+=o}if(i.length<r)a&&i.push(a);else{let e=i[r-1];for(;e.length>1&&n(`${e}…`)>t;)e=e.slice(0,-1);i[r-1]=`${e}…`}return i}function cn(e){let t=document.createElement(`canvas`),n=t.getContext(`2d`);n.font=tn;let r=sn(e,rn,e=>n.measureText(e).width),i=Math.max(...r.map(e=>n.measureText(e).width)),a=Math.ceil(Math.min(rn,i)+44),o=r.length*nn+an*1.4,s=Math.ceil(o+on);t.width=a,t.height=s,n.font=tn,n.fillStyle=`rgba(255, 255, 255, 0.96)`,n.strokeStyle=`rgba(40, 48, 60, 0.35)`,n.lineWidth=3,n.beginPath(),n.roundRect(1.5,1.5,a-3,o-3,22),n.fill(),n.stroke(),n.beginPath(),n.moveTo(a/2-14,o-3),n.lineTo(a/2,s-1),n.lineTo(a/2+14,o-3),n.closePath(),n.fill(),n.fillStyle=`#1c2633`,n.textAlign=`center`,n.textBaseline=`middle`,r.forEach((e,t)=>n.fillText(e,a/2,an*.7+nn*(t+.5)));let c=new M(t);return c.colorSpace=_,{tex:c,w:a,h:s}}function ln(e){let t=document.createElement(`canvas`),n=t.getContext(`2d`),r=`600 36px system-ui, "Yu Gothic UI", sans-serif`;n.font=r;let i=Math.min(512,Math.ceil(n.measureText(e).width)+36);t.width=i,t.height=56,n.font=r,n.fillStyle=`rgba(20, 24, 32, 0.62)`,n.beginPath(),n.roundRect(0,0,i,56,28),n.fill(),n.fillStyle=`#fff`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,i/2,29);let a=new M(t);a.colorSpace=_;let o=new re(new z({map:a,depthWrite:!1}));return o.scale.set(i/56*.22,.22,1),o}export{It as MIRROR_QUALITIES,$t as SaidBubble,Zt as SpaceWorld,Wt as keyLightAt,Rt as loadMirrorQuality,zt as saveMirrorQuality,Mt as setUpCulling,sn as wrapSaid};