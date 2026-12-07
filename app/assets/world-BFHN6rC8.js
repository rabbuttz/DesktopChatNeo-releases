const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./vrc-import-DidG9_V3.js","./three.module-DOt2UTHH.js","./three-vrm.module-CdIjNLhO.js"])))=>i.map(i=>d[i]);
import{A as e,B as t,D as n,Ft as r,Gt as i,H as a,Ht as o,I as s,It as c,Kt as l,Lt as u,N as d,O as f,Ot as p,Pt as m,Qt as h,R as g,S as _,St as v,Tt as y,V as b,Wt as x,Yt as S,Zt as C,_n as w,an as T,bn as E,bt as D,cn as O,d as k,f as A,fn as ee,g as te,gn as j,gt as M,h as N,i as P,j as ne,k as re,ln as ie,m as ae,nt as F,on as I,p as L,qt as R,r as oe,st as se,t as ce,ut as le,v as ue,vn as de,vt as z,w as fe,wn as B,wt as pe,x as V,xn as me,xt as H,yn as U,yt as W}from"./three.module-DOt2UTHH.js";import{c as he,l as ge,n as _e}from"./three-vrm.module-CdIjNLhO.js";import{_ as ve,a as ye,b as be,f as xe,g as Se,h as Ce,l as we,m as Te,n as Ee,p as De,t as Oe,u as ke,v as Ae,x as je,y as Me}from"./index-BWVQwGG0.js";import{a as Ne,i as Pe,n as Fe,o as Ie,r as Le,t as Re,worldOf as ze}from"./worlds-CVHP9GTR.js";var Be=class e extends W{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new V(8355711):new V(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,l=n.shader||e.ReflectorShader,u=n.multisample===void 0?4:n.multisample,d=new c,f=new E,p=new E,m=new E,g=new z,_=new E(0,0,-1),v=new me,y=new E,x=new E,S=new me,C=new z,w=new B(a,o,{samples:u,type:b}),T=new h({name:l.name===void 0?`unspecified`:l.name,uniforms:j.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=w.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=C,this.material=T,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(p.setFromMatrixPosition(r.matrixWorld),m.setFromMatrixPosition(n.matrixWorld),g.extractRotation(r.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),y.subVectors(p,m),y.dot(f)>0&&this.forceUpdate===!1)return;y.reflect(f).negate(),y.add(p),g.extractRotation(n.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(m),x.subVectors(p,_),x.reflect(f).negate(),x.add(p),i.position.copy(y),i.up.set(0,1,0),i.up.applyMatrix4(g),i.up.reflect(f),i.lookAt(x),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),C.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),C.multiply(i.projectionMatrix),C.multiply(i.matrixWorldInverse),C.multiply(r.matrixWorld),d.setFromNormalAndCoplanarPoint(f,p),d.applyMatrix4(i.matrixWorldInverse),v.set(d.normal.x,d.normal.y,d.normal.z,d.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(S.x=(Math.sign(v.x)+a.elements[8])/a.elements[0],S.y=(Math.sign(v.y)+a.elements[9])/a.elements[5],S.z=-n.far,S.w=1):(S.x=(Math.sign(v.x)+a.elements[8])/a.elements[0],S.y=(Math.sign(v.y)+a.elements[9])/a.elements[5],S.z=-1,S.w=(1+a.elements[10])/a.elements[14]),v.multiplyScalar(2/v.dot(S)),a.elements[2]=v.x,a.elements[6]=v.y,i.isOrthographicCamera?(a.elements[10]=v.z-s,a.elements[14]=v.w-1):(a.elements[10]=v.z+1-s,a.elements[14]=v.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(w),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let u=n.viewport;u!==void 0&&e.state.viewport(u),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};Be.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Ve=2e3,He={tilt:`？`,nod:`YES`,shake:`NO`,bye:`👋`,yay:`✌️`,clap:`👏`,good:`👍`,boo:`👎`,www:`www`,cry:`😭`,wow:`！`,angry:`💢`,idea:`💡`,unun:`うんうん`,agree:`わかる〜`,cute:`🥰`,kyun:`💘`,heart:`❤️`,party:`🎉`},Ue=e=>e?He[e.k]:void 0,We={www:`happy`,cry:`sad`,wow:`surprised`,angry:`angry`,unun:`relaxed`,agree:`relaxed`,cute:`happy`,kyun:`happy`,heart:`happy`,party:`happy`},Ge=[`happy`,`angry`,`sad`,`relaxed`,`surprised`],Ke=.56,qe=[`left`,`right`],Je=(e,t)=>1-Math.exp(-e*t),Ye=new E,Xe=new E,Ze=new E,Qe=new E,$e=new o,et=new o,tt=new o,nt=new d,rt=new o,it=class{vrm;arms;rootQ=new o;rootInv=new o;rootScale;armScale;half;bones;lastCurl={left:[0,0,0,0,0],right:[0,0,0,0,0]};lastTarget={left:new E,right:new E};lastBasis={left:new o,right:new o};t=0;gesture=null;gp=ve();armW={left:0,right:0};armOn={left:!1,right:!1};headOn=!1;headE={yaw:0,pitch:0,roll:0};spineE={pitch:0,roll:0};held=null;flash=null;flashUntil=0;faceW=new Map;lastMark=``;constructor(e){this.vrm=e,e.scene.updateMatrixWorld(!0),e.scene.getWorldQuaternion(this.rootQ),this.rootInv.copy(this.rootQ).invert(),this.rootScale=e.scene.getWorldScale(Ye).x||1,this.arms={left:new De(e,`left`,this.rootQ),right:new De(e,`right`,this.rootQ)};let t=this.arms.left.upper.getWorldPosition(new E),n=this.arms.right.upper.getWorldPosition(new E);this.armScale=M.clamp((this.arms.left.l1+this.arms.left.l2)/Ke,.4,1.5),this.half=t.distanceTo(n)/2/this.armScale;let r=e.humanoid,i=e=>r.getNormalizedBoneNode(e)??void 0;this.bones={neck:i(`neck`),head:i(`head`),spine:i(`spine`),chest:i(`chest`)};for(let e of Ge)this.faceW.set(e,0)}set(e,t){if(this.held=e&&this.hasFace(e)?e:null,this.held&&!this.faceW.has(this.held)&&this.faceW.set(this.held,0),!t||t.id===this.lastMark)return;this.lastMark=t.id,this.gesture={mark:t.k,start:this.t,from:this.gesture?this.gp.w:0};let n=We[t.k];n&&this.hasFace(n)&&(this.flash=n,this.flashUntil=this.t+Ve/1e3)}hasFace(e){return!!this.vrm.expressionManager?.getExpression(e)}update(e){this.t+=e;let t=this.gesture,n=t?Se(t.mark,this.t-t.start,this.half,t.from,this.gp):null;n||(this.gesture=null,this.gp.w=0);let r=n?n.w:0;this.updateFace(e);let i=Je(14,e),a=this.headE;a.yaw+=((n?n.head.yaw*r:0)-a.yaw)*i,a.pitch+=((n?n.head.pitch*r:0)-a.pitch)*i,a.roll+=((n?n.head.roll*r:0)-a.roll)*i;let o=this.spineE;o.pitch+=((n?n.spine.pitch*r:0)-o.pitch)*i,o.roll+=((n?n.spine.roll*r:0)-o.roll)*i;let s=Math.abs(a.yaw)+Math.abs(a.pitch)+Math.abs(a.roll)+Math.abs(o.pitch)+Math.abs(o.roll)>1e-4;for(let t of qe)this.armW[t]+=((n?.[t].on?r:0)-this.armW[t])*Je(12,e);let c=this.armW.left>.001||this.armW.right>.001;if(!s&&!c){this.settle();return}let l=this.bones;if(s?(this.headOn=!0,this.addTurn(l.neck,a.pitch*.4,a.yaw*.4,a.roll*.4),l.head&&l.head.quaternion.copy(this.local(a.pitch*.6,a.yaw*.6,a.roll*.6)),this.addTurn(l.spine,o.pitch*.6,0,o.roll*.6),this.addTurn(l.chest,o.pitch*.4,0,o.roll*.4)):this.settleHead(),!c)return this.settleArms();this.vrm.scene.updateWorldMatrix(!0,!0),this.vrm.scene.getWorldQuaternion(et).multiply(this.rootInv);let u=(this.vrm.scene.getWorldScale(Ye).x||1)/this.rootScale;for(let e of qe){let t=this.armW[e];if(t<=.001){this.settleArm(e);continue}let n=this.arms[e],r=this.gp[e],i=e===`left`?1:-1;r.on?(n.upper.getWorldPosition(Ze).add(Ye.set(i*r.pos.x,r.pos.y,r.pos.z).multiplyScalar(this.armScale*u).applyQuaternion(et)),Ce(Ye.set(i*r.dir.x,r.dir.y,r.dir.z),Xe.set(i*r.thumb.x,r.thumb.y,r.thumb.z),tt),tt.premultiply(et),this.armOn[e]=!0,this.lastCurl[e]=r.curl.slice(),this.lastTarget[e].copy(Ze).sub(n.upper.getWorldPosition(Xe)),this.lastBasis[e].copy(tt)):(n.upper.getWorldPosition(Ze).add(this.lastTarget[e]),tt.copy(this.lastBasis[e]));let a=$e.copy(n.upper.quaternion),o=n.lower.quaternion.clone();Qe.set(i*.6,-1,-.4).normalize().applyQuaternion(et),n.scale=u,n.solve(Ze,Qe,tt),n.upper.quaternion.copy(a.slerp(n.upper.quaternion,t)),n.lower.quaternion.copy(o.slerp(n.lower.quaternion,t)),n.hand.quaternion.copy(rt).slerp(n.hand.quaternion,t),n.setCurls(this.curls(this.lastCurl[e],t)),n.upper.updateMatrixWorld(!0)}}curls(e,t){let n={};return Te.forEach((r,i)=>{let a=(e[i]??0)*t;n[r]=[a,a,a]}),n}local(e,t,n){return $e.setFromEuler(nt.set(e,t,n,`YXZ`)),$e.premultiply(this.rootInv).multiply(this.rootQ)}addTurn(e,t,n,r){e&&e.quaternion.multiply(this.local(t,n,r))}settle(){this.settleHead(),this.settleArms()}settleHead(){this.headOn&&(this.headOn=!1,this.bones.head?.quaternion.identity())}settleArms(){for(let e of qe)this.settleArm(e)}settleArm(e){if(!this.armOn[e])return;this.armOn[e]=!1;let t=this.arms[e];t.hand.quaternion.identity(),t.setCurls(this.curls([0,0,0,0,0],0))}updateFace(e){let t=this.vrm.expressionManager;if(!t)return;this.flash&&this.t>=this.flashUntil&&(this.flash=null);let n=this.held??this.flash;n&&!this.faceW.has(n)&&this.faceW.set(n,0);let r=Je(8,e);for(let[e,i]of this.faceW){let a=i+(+(e===n)-i)*r,o=a<.001?0:a;(o!==i||o!==0)&&(this.faceW.set(e,o),t.setValue(e,o))}}};function at(e){return e?JSON.stringify(e):``}var ot=class{parts;deco=null;shown=``;act=null;constructor(e,t){try{this.act=new it(e)}catch(e){console.warn(`[space] act`,e)}this.parts=xe(e),this.hide(t?.hp??[]);try{e.scene.updateMatrixWorld(!0);let t=e.humanoid,n=t.getRawBoneNode(`head`),r=t.getNormalizedBoneNode(`head`);if(n&&r){let t=r.getWorldPosition(new E),i=new E;e.lookAt?e.lookAt.getLookAtWorldPosition(i):i.copy(t).add(new E(0,.06,.03));let a=n.getWorldQuaternion(new o),s=n.getWorldScale(new E).x;this.deco=new Ae(e,n,a,s,i.sub(t))}}catch(e){console.warn(`[space] deco`,e)}this.set(t)}set(e){let t=at(e??null);t!==this.shown&&(this.shown=t,this.hide(e?.hp??[]),this.deco?.apply(Me(e?.dc),!1))}update(e,t){this.deco?.update(e,t)}hide(e){let t=new Set(e);for(let e of this.parts)e.mesh.visible=!t.has(e.key)}},st=Math.PI/2,G=(e,t)=>[e,0,-t],K=(e,t)=>[e,0,t],q=e=>[0,-e,0],J=e=>[0,e,0],Y=e=>[e,0,0];function ct(e){let t={};for(let[n,r]of Object.entries(e)){let e=n.startsWith(`left`)?`right`+n.slice(4):n.startsWith(`right`)?`left`+n.slice(5):n;t[e]=[r[0],-r[1],-r[2]]}return t}var lt={hips:[-st,-st,0],rightUpperLeg:Y(-.45),rightLowerLeg:Y(.75),leftUpperLeg:[-.85,0,-.1],leftLowerLeg:Y(1.15),leftFoot:Y(.35),rightFoot:Y(.35),rightUpperArm:K(-1.4,1.2),rightLowerArm:J(1.3),leftUpperArm:G(-.6,1.4),leftLowerArm:q(.8),spine:Y(.2),chest:Y(.1),neck:[.15,0,.2]},ut={"lie-back":{label:`あおむけ寝`,hips:.12,lie:!0,eye:.15,bones:{hips:[-st,0,0],leftUpperLeg:[-.06,0,.07],rightUpperLeg:[-.02,0,-.07],leftLowerLeg:Y(.1),rightLowerLeg:Y(.05),leftFoot:Y(.45),rightFoot:Y(.45),leftUpperArm:G(0,1.3),rightUpperArm:K(0,1.3),leftLowerArm:q(.3),rightLowerArm:J(.3),neck:Y(.15)}},"lie-right":{label:`右向き寝`,hips:.17,lie:!0,eye:.2,bones:lt},"lie-left":{label:`左向き寝`,hips:.17,lie:!0,eye:.2,bones:ct(lt)},prone:{label:`うつぶせ寝`,hips:.11,lie:!0,eye:.15,bones:{hips:[st,0,0],leftUpperLeg:[0,0,.06],rightUpperLeg:[0,0,-.06],leftLowerLeg:Y(.05),rightLowerLeg:Y(.05),leftFoot:Y(1.1),rightFoot:Y(1.1),leftUpperArm:G(.05,1.35),rightUpperArm:K(.05,1.35),leftLowerArm:q(.2),rightLowerArm:J(.2),spine:Y(-.05),neck:[0,1.1,0]}},wariza:{label:`女の子座り`,hips:.15,lie:!1,eye:.55,bones:{leftUpperLeg:[-1.5,-st,0],rightUpperLeg:[-1.5,st,0],leftLowerLeg:Y(2.6),rightLowerLeg:Y(2.6),leftFoot:Y(1),rightFoot:Y(1),leftUpperArm:G(-.35,1.42),rightUpperArm:K(-.35,1.42),leftLowerArm:q(.15),rightLowerArm:J(.15),spine:Y(.1),neck:[.05,0,.12]}},"hug-knees":{label:`体育座り`,hips:.19,lie:!1,eye:.6,bones:{leftUpperLeg:[-2.55,0,.08],rightUpperLeg:[-2.55,0,-.08],leftLowerLeg:Y(2.45),rightLowerLeg:Y(2.45),leftFoot:Y(.1),rightFoot:Y(.1),leftUpperArm:G(-1,1.25),rightUpperArm:K(-1,1.25),leftLowerArm:q(1.6),rightLowerArm:J(1.6),spine:Y(.4),chest:Y(.15),neck:Y(-.35)}},seiza:{label:`正座`,hips:.21,lie:!1,eye:.62,bones:{leftUpperLeg:[-1.4,0,.03],rightUpperLeg:[-1.4,0,-.03],leftLowerLeg:Y(2.95),rightLowerLeg:Y(2.95),leftFoot:Y(1.4),rightFoot:Y(1.4),leftUpperArm:G(-.5,1.4),rightUpperArm:K(-.5,1.4),leftLowerArm:q(.9),rightLowerArm:J(.9),neck:Y(.08)}}},dt={leftUpperArm:G(-.45,1.3),rightUpperArm:K(-.45,1.3),leftLowerArm:q(.9),rightLowerArm:J(.9)},ft={sit:{label:`ふつうに座る`,hips:.12,lie:!1,eye:.62,bones:{leftUpperLeg:[-1.5,0,.06],rightUpperLeg:[-1.5,0,-.06],leftLowerLeg:Y(1.4),rightLowerLeg:Y(1.4),leftFoot:Y(.1),rightFoot:Y(.1),...dt,neck:Y(.05)}},"sit-cross":{label:`脚を組む`,hips:.12,lie:!1,eye:.62,bones:{leftUpperLeg:[-1.5,0,.04],leftLowerLeg:Y(1.45),leftFoot:Y(.05),rightUpperLeg:[-1.85,.15,.38],rightLowerLeg:Y(1.15),rightFoot:Y(.45),leftUpperArm:G(-.85,1.05),rightUpperArm:K(-.75,1.15),leftLowerArm:q(1.15),rightLowerArm:J(1.05),spine:Y(-.06),neck:Y(.08)}},"sit-relax":{label:`もたれてくつろぐ`,hips:.11,lie:!1,eye:.55,bones:{hips:Y(-.24),leftUpperLeg:[-1.2,0,.12],rightUpperLeg:[-1.2,0,-.12],leftLowerLeg:Y(.65),rightLowerLeg:Y(.65),leftFoot:Y(.2),rightFoot:Y(.2),leftUpperArm:G(.2,1.35),rightUpperArm:K(.2,1.35),leftLowerArm:q(.35),rightLowerArm:J(.35),chest:Y(.04),neck:Y(.2)}},"sit-chin":{label:`ほおづえ`,hips:.12,lie:!1,eye:.5,bones:{leftUpperLeg:[-1.45,0,.1],rightUpperLeg:[-1.45,0,-.1],leftLowerLeg:Y(1.35),rightLowerLeg:Y(1.35),leftFoot:Y(.1),rightFoot:Y(.1),leftUpperArm:G(-.35,1.25),leftLowerArm:q(.7),rightUpperArm:K(-.55,1.2),rightLowerArm:J(2.2),spine:Y(.42),chest:Y(.12),neck:[-.35,0,-.1]}},"sit-swing":{label:`足をぶらぶら`,hips:.12,lie:!1,eye:.62,swing:.38,bones:{leftUpperLeg:[-1.45,0,.05],rightUpperLeg:[-1.45,0,-.05],leftLowerLeg:Y(1.05),rightLowerLeg:Y(1.05),leftFoot:Y(.35),rightFoot:Y(.35),leftUpperArm:G(.12,1.45),rightUpperArm:K(.12,1.45),leftLowerArm:q(.1),rightLowerArm:J(.1),spine:Y(.08),neck:[.08,0,.1]}}};Oe.map(e=>({id:e,label:ut[e].label}));function pt(e){return ut[e]??ft[e]??null}var mt=6.5,ht=[`hips`,`spine`,`chest`,`neck`,`leftUpperLeg`,`rightUpperLeg`,`leftLowerLeg`,`rightLowerLeg`,`leftFoot`,`rightFoot`,`leftUpperArm`,`rightUpperArm`,`leftLowerArm`,`rightLowerArm`],gt=[0,0,0],_t=4,vt={thigh:1,knee:1.8},yt={idle:{leg:0,knee:0,arm:0,lean:0,bounce:0,crouch:0},walk:{leg:.38,knee:.45,arm:.32,lean:.03,bounce:.015,crouch:0},jog:{leg:.55,knee:.8,arm:.5,lean:.08,bounce:.03,crouch:0},run:{leg:.8,knee:1.25,arm:.75,lean:.2,bounce:.05,crouch:0},crouch:{leg:0,knee:0,arm:0,lean:0,bounce:0,crouch:1},sneak:{leg:.25,knee:.3,arm:.15,lean:0,bounce:.01,crouch:.85}},bt={idle:0,walk:.85,jog:.62,run:.45,crouch:0,sneak:1.1},xt=1.2,X={thigh:1.1,knee:1.9,foot:.8,drop:.38,lean:.35},St=[[0,{thighL:-.15,thighR:.2,kneeL:.25,kneeR:.1,footL:.45,footR:.5,armUp:.9,armL:-1.3,armR:-1.1,elbow:.25,spine:-.1,neck:.05}],[.42,{thighL:-1.25,thighR:-.7,kneeL:1.9,kneeR:1.5,footL:.15,footR:.1,armUp:.85,armL:-.35,armR:-.2,elbow:.6,spine:.25,neck:-.2}],[.85,{thighL:-.4,thighR:-.2,kneeL:.45,kneeR:.35,footL:-.05,footR:-.05,armUp:.7,armL:.05,armR:.15,elbow:.35,spine:.12,neck:-.08}]],Ct=[[0,{thighL:-.5,thighR:.45,kneeL:.5,kneeR:.35,footL:.3,footR:.55,armUp:.35,armL:.7,armR:-1.2,elbow:.5,spine:-.02,neck:.05}],[.42,{thighL:-1.35,thighR:.6,kneeL:.35,kneeR:1.7,footL:-.1,footR:.4,armUp:.55,armL:.9,armR:-1.3,elbow:.45,spine:.3,neck:-.25}],[.85,{thighL:-.6,thighR:-.1,kneeL:.4,kneeR:.7,footL:-.1,footR:.1,armUp:.6,armL:.3,armR:-.4,elbow:.4,spine:.2,neck:-.1}]],wt={thigh:.6,knee:1.2,down:.06,up:.3};function Tt(e){return e*e*(3-2*e)}function Et(e,t){let n=t=>{let n=Math.min(1,Math.max(0,e)),r=0;for(;r<t.length-2&&n>t[r+1][0];)r++;let[i,a]=t[r],[o,s]=t[r+1],c=Tt(Math.min(1,Math.max(0,(n-i)/(o-i)))),l={};for(let e of Object.keys(a))l[e]=a[e]+(s[e]-a[e])*c;return l},r=n(St);if(t<=0)return r;let i=n(Ct);for(let e of Object.keys(r))r[e]+=(i[e]-r[e])*t;return r}function Dt(e){return e<0?0:e<wt.down?Tt(e/wt.down):1-Tt(Math.min(1,(e-wt.down)/wt.up))}var Ot=class{vrm;phase=0;now={leg:0,knee:0,arm:0,lean:0,bounce:0,crouch:0};t=0;blinkAt=2;blinkFrom=-1;mouth=0;wasJump=!1;jumpFrom=0;leap=0;jumpW=0;landAt=-10;lastJump=Et(1,0);poseW=0;pose=null;poseNow={};poseHips=1;swingW=0;flip;hips0;thighLen;shinLen;constructor(e){this.vrm=e,this.flip=e.meta?.metaVersion===`0`?-1:1,this.hips0=this.bone(`hips`)?.position.y??0,this.thighLen=this.bone(`leftLowerLeg`)?.position.length()||.4,this.shinLen=this.bone(`leftFoot`)?.position.length()||.4}bone(e){return this.vrm.humanoid?.getNormalizedBoneNode(e)??null}set(e,t,n,r,i=0,a=0){let o=this.bone(e);if(!o)return;let s=this.poseW;if(s>.001){let a=this.poseNow[e]??gt;t+=(a[0]+i-t)*s,n+=(a[1]-n)*s,r+=(a[2]-r)*s}o.rotation.set((t+a)*this.flip,n,r*this.flip)}get posing(){return this.poseW}update(e,t,n,r){this.t+=e;let i=t===`jump`;i&&!this.wasJump&&(this.jumpFrom=this.t,this.leap=Math.min(1,Math.max(0,(this.now.leg-yt.walk.leg)/(yt.run.leg-yt.walk.leg)))),!i&&this.wasJump&&(this.landAt=this.t),this.wasJump=i;let a=1-Math.exp(-e*10),o=pt(t);if(o&&(this.poseW<.01&&(this.poseNow={...o.bones},this.poseHips=o.hips),this.pose=o),this.poseW+=(+!!o-this.poseW)*(1-Math.exp(-e*_t)),this.pose){let t=1-Math.exp(-e*_t),n={};for(let e of ht){let r=this.poseNow[e]??gt,i=this.pose.bones[e]??gt;n[e]=[r[0]+(i[0]-r[0])*t,r[1]+(i[1]-r[1])*t,r[2]+(i[2]-r[2])*t]}this.poseNow=n,this.poseHips+=(this.pose.hips-this.poseHips)*t}let s=this.pose?.lie?4*this.poseW*(1-this.poseW):0;if(i)this.now.crouch-=this.now.crouch*a;else{let r=o?`idle`:t,i=yt[r];for(let e of Object.keys(i))this.now[e]+=(i[e]-this.now[e])*a;this.phase+=n*bt[r]*Math.PI*2*e}this.jumpW+=(+!!i-this.jumpW)*(1-Math.exp(-e*(i?30:16))),i&&(this.lastJump=Et((this.t-this.jumpFrom)/Le,this.leap));let c=this.lastJump,l=this.jumpW,u=(e,t)=>e+(t-e)*l,d=Dt(this.t-this.landAt),f=this.now,p=Math.sin(this.phase),m=Math.sin(this.t*1.6)*.02,h=Math.max(0,Math.sin(this.phase+Math.PI/2))*f.knee,g=Math.max(0,Math.sin(this.phase-Math.PI/2))*f.knee,_=wt.thigh*d,v=wt.knee*d,y=f.crouch,b=u(-p*f.leg,c.thighL)-_-y*X.thigh,x=u(p*f.leg,c.thighR)-_-y*X.thigh,S=u(h+.05,c.kneeL)+v+y*X.knee,C=u(g+.05,c.kneeR)+v+y*X.knee;this.set(`leftUpperLeg`,b,0,0,0,-s*vt.thigh),this.set(`rightUpperLeg`,x,0,0,0,-s*vt.thigh),this.swingW+=((o?.swing??0)-this.swingW)*(1-Math.exp(-e*_t));let w=Math.sin(this.t*mt)*this.swingW;this.set(`leftLowerLeg`,S,0,0,0,s*vt.knee+w),this.set(`rightLowerLeg`,C,0,0,0,s*vt.knee-w),this.set(`leftFoot`,u(0,c.footL)+_-v-y*X.foot,0,0),this.set(`rightFoot`,u(0,c.footR)+_-v-y*X.foot,0,0);let T=xt-u(0,c.armUp)-d*.35-y*.15;this.set(`leftUpperArm`,u(p*f.arm,c.armL)-d*.25-y*.35,0,-T+m*.5),this.set(`rightUpperArm`,u(-p*f.arm,c.armR)-d*.25-y*.35,0,T-m*.5);let E=u(.18+f.arm*.7,c.elbow)+d*.3+y*.3;this.set(`leftLowerArm`,0,-E,0),this.set(`rightLowerArm`,0,E,0);let D=1-l,O=f.lean+y*X.lean;this.set(`spine`,u(O,c.spine)+m+d*.3,-p*f.arm*.15*D,0,m),this.set(`chest`,m*.5,-p*f.arm*.1*D,0,m*.5),this.set(`neck`,u(-O*.6,c.neck)-d*.2,0,0),this.set(`hips`,0,0,0);let k=this.bone(`hips`);if(k){let e=this.thighLen*(1-Math.cos(_))+this.shinLen*(1-Math.cos(v-_)),t=this.hips0*(1-y*X.drop)+(-Math.abs(Math.cos(this.phase))*f.bounce*2+f.bounce)*(1-l)-e;k.position.y=t+(this.hips0*this.poseHips-t)*this.poseW}let A=this.vrm.expressionManager;if(A){this.t>this.blinkAt&&(this.blinkFrom=this.t,this.blinkAt=this.t+2+Math.random()*3);let t=this.t-this.blinkFrom;A.setValue(`blink`,t<.15?1-Math.abs(t-.075)/.075:0),this.mouth+=((r?.35+.35*Math.abs(Math.sin(this.t*14)):0)-this.mouth)*(1-Math.exp(-e*18)),A.setValue(`aa`,this.mouth)}}},kt=`dcneo-space`,At=`key`,jt=`avatars`,Mt=`meta`;function Nt(){return new Promise((e,t)=>{let n=indexedDB.open(kt,1);n.onupgradeneeded=()=>{let e=n.result;e.objectStoreNames.contains(At)||e.createObjectStore(At),e.objectStoreNames.contains(jt)||e.createObjectStore(jt,{keyPath:`h`}),e.objectStoreNames.contains(Mt)||e.createObjectStore(Mt,{keyPath:`h`})},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)})}async function Pt(e,t,n){let r=await Nt();try{return await new Promise((i,a)=>{let o=r.transaction([e],t),s=n(o.objectStore(e));o.oncomplete=()=>i(s?s.result:void 0),o.onerror=()=>a(o.error),o.onabort=()=>a(o.error)})}finally{r.close()}}var Ft=null;function It(){return Ft??=(async()=>{let e=await Pt(At,`readonly`,e=>e.get(`k`));if(e)return e;let t=await crypto.subtle.generateKey({name:`AES-GCM`,length:256},!1,[`encrypt`,`decrypt`]);await Pt(At,`readwrite`,e=>e.add(t,`k`)).catch(()=>{});let n=await Pt(At,`readonly`,e=>e.get(`k`));if(!n)throw Error(`no key`);return n})().catch(e=>{throw Ft=null,e}),Ft}async function Lt(e){try{let t=await Pt(jt,`readonly`,t=>t.get(e));if(!t)return null;try{let n=await crypto.subtle.decrypt({name:`AES-GCM`,iv:t.iv},await It(),t.data);return Pt(Mt,`readwrite`,n=>void n.put({h:e,size:t.data.byteLength,used:Date.now()})).catch(()=>{}),{k:t.k,data:n}}catch{return await Rt(e).catch(()=>{}),null}}catch{return null}}async function Rt(e){await Pt(jt,`readwrite`,t=>void t.delete(e)),await Pt(Mt,`readwrite`,t=>void t.delete(e))}var zt=`space-perf`,Bt=33.4,Vt=6e4,Ht=1e3;function Ut(){try{return localStorage.getItem(zt)===`legacy`}catch{return!1}}function Wt(e=200){return new Promise(t=>{let n=!1,r=()=>{n||(n=!0,clearTimeout(i),t())},i=setTimeout(r,e);requestAnimationFrame(()=>setTimeout(r,0))})}function Gt(e,t){return e.length?e[Math.min(e.length-1,Math.floor(t*e.length))]:0}function Kt(e){let t=[...e].sort((e,t)=>e-t);return{p50:Gt(t,.5),p95:Gt(t,.95),p99:Gt(t,.99),max:t.length?t[t.length-1]:0}}var qt=1e3;function Jt(e){return Math.max(Bt,e*2)}var Z=e=>Math.round(e*10)/10,Yt=class{mode;gaps=[];work=[];calls=0;tris=0;last=0;since=performance.now();watches=new Set;hitches=0;limits=null;constructor(e){this.mode=e}frame(e,t,n,r,i=0){let a=this.last?e-this.last:0;if(!(a>qt)&&a>0){let e=Jt(i);this.limits=this.limits?[Math.min(this.limits[0],e),Math.max(this.limits[1],e)]:[e,e],this.gaps.push(a),a>e&&this.hitches++;for(let t of this.watches)a>t.worst&&(t.worst=a),a>e&&t.hitches++,t.limit=Math.max(t.limit,e)}for(let t of this.watches)t.shownAt!==null&&e-t.shownAt>Ht&&this.endWatch(t,e);this.last=e,this.work.push(t),this.calls+=n.calls,this.tris+=n.triangles,e-this.since>=Vt&&this.summary(e,n,r)}watch(e){let t={label:e,start:performance.now(),shownAt:null,worst:0,hitches:0,limit:Bt,steps:{}};return this.watches.add(t),{steps:t.steps,shown:()=>{t.steps.total=performance.now()-t.start,t.shownAt=performance.now()},failed:()=>this.watches.delete(t)}}endWatch(e,t){this.watches.delete(e);let n=Object.entries(e.steps).map(([e,t])=>`${e} ${Math.round(t)}`).join(` `);console.info(`[space] avatar shown (${e.label}, ${this.mode}): ${n} ms; worst frame ${Z(e.worst)}ms, ${e.hitches} over ${Z(e.limit)}ms, till ${Math.round(t-e.start)}ms`)}summary(e,t,n){let r=Math.max(1,this.work.length),i=Kt(this.gaps),a=Kt(this.work),o=performance.memory,s=o?`${Math.round(o.usedJSHeapSize/1048576)}MB`:`-`,[c,l]=this.limits??[Bt,Bt],u=c===l?`${Z(c)}`:`${Z(c)}-${Z(l)}`;console.info(`[space] perf ${Math.round((e-this.since)/1e3)}s (${this.mode}) frames ${this.gaps.length} gap p50/p95/p99/max ${Z(i.p50)}/${Z(i.p95)}/${Z(i.p99)}/${Z(i.max)}ms over${u} ${this.hitches} work p50/p95/max ${Z(a.p50)}/${Z(a.p95)}/${Z(a.max)}ms draw calls ${Math.round(this.calls/r)} tris ${Math.round(this.tris/r)} programs ${t.programs} textures ${t.textures} geometries ${t.geometries} avatars ${n} heap ${s}`),this.gaps=[],this.hitches=0,this.limits=null,this.work=[],this.calls=0,this.tris=0,this.since=e}left(e){let t=performance.memory,n=t?`${Math.round(t.usedJSHeapSize/1048576)}MB`:`-`;console.info(`[space] left (${this.mode}): programs ${e.programs} textures ${e.textures} geometries ${e.geometries} heap ${n}`)}},Xt=`spaceFromUnitypackage`;async function Zt(e,t,n={},r=!1){let i=performance.now(),a=async e=>{n[e]=(n[e]??0)+performance.now()-i,r||await Wt(),i=performance.now()},o;if(e){let{vrmFromUnityPackage:e}=await ye(async()=>{let{vrmFromUnityPackage:e}=await import(`./vrc-import-DidG9_V3.js`).then(e=>e.t);return{vrmFromUnityPackage:e}},__vite__mapDeps([0,1,2]),import.meta.url);o=await e(t),o.scene.userData[Xt]=!0,await a(`parse`)}else{let e=new je;e.register(e=>new he(e,{autoUpdateHumanBones:!0}));let n=await e.parseAsync(t,``),r=n.userData.vrm;if(!r)throw Error(`not a VRM`);await a(`parse`),ge.removeUnnecessaryVertices(n.scene),await a(`vertices`),ge.combineSkeletons(n.scene),ge.rotateVRM0(r),await a(`skeleton`),o=r}return await we(o.scene).catch(()=>{}),await a(`textures`),be(o.scene),en(o.scene),n.materials=performance.now()-i,o}function Qt(e){let t=new Set;if(typeof ImageBitmap<`u`)for(let n of ke(e.scene))n.image instanceof ImageBitmap&&t.add(n.image);ge.deepDispose(e.scene);for(let e of t)e.close()}var $t=1;function en(e,t=55){let n=1/Math.tan(M.degToRad(t)/2),r=new Set;return e.traverse(e=>{let t=e;if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material]){let t=e;t.isMToonMaterial&&!r.has(t)&&t.outlineWidthMode===_e.ScreenCoordinates&&(r.add(t),t.outlineWidthFactor=t.outlineWidthFactor*$t/n,t.outlineWidthMode=_e.WorldCoordinates)}}),r.size}var tn=30,nn={min:.3,max:30},rn={min:.05,max:50},an=.008,on=class{camera;eye;things=new Map;ray=new l;held=null;at=new E;turned=new o;moved=!1;nudged=!1;onHold=null;constructor(e,t=e){this.camera=e,this.eye=t,this.ray.far=tn}get holding(){return this.held!==null}get heldThing(){return this.held}add(e,t={}){this.things.set(e,t)}remove(e){this.held===e&&this.drop(),this.things.delete(e)}aimed(e){if(this.things.size===0)return null;this.ray.setFromCamera(new U(e?.x??0,e?.y??0),this.camera);for(let e of this.ray.intersectObjects([...this.things.keys()],!0))for(let t=e.object;t;t=t.parent)if(this.things.has(t))return t;return null}grab(e){let t=e&&this.aimed(e)||this.aimed();if(!t)return!1;this.held=t,this.moved=this.nudged=!1,this.onHold?.(!0),this.eye.updateMatrixWorld(),t.updateMatrixWorld();let n=t.getWorldPosition(new E);this.at.copy(this.eye.worldToLocal(n));let r=this.eye.getWorldQuaternion(new o);return this.turned.copy(r.invert().multiply(t.getWorldQuaternion(new o))),this.things.get(t)?.onGrab?.(t),!0}drop(){let e=this.held;if(!e)return;this.held=null;let t=this.things.get(e);this.moved&&t?.onChange?.(e,!0),t?.onDrop?.(e),this.onHold?.(!1)}turn(e,t,n){if(this.held){if(n){let t=this.eye.getWorldQuaternion(new o),n=t.clone().multiply(this.turned);n.premultiply(new o().setFromAxisAngle(new E(0,1,0),e*an)),this.turned.copy(t.invert().multiply(n))}else{let n=new o().setFromAxisAngle(new E(0,1,0),e*an),r=new o().setFromAxisAngle(new E(1,0,0),t*an);this.turned.premultiply(n.multiply(r))}this.nudged=!0}}square(){if(!this.held)return;this.eye.updateMatrixWorld();let e=this.eye.getWorldQuaternion(new o),t=e.clone().multiply(this.turned);this.turned.copy(e.invert().multiply(cn(t))),this.nudged=!0}push(e){if(!this.held)return;let t=this.at.length();if(t<1e-6)return;let n=Math.min(nn.max,Math.max(nn.min,t*Math.exp(-e*.0015)));this.at.multiplyScalar(n/t),this.nudged=!0}resize(e){let t=this.held;if(!t)return;let n=Math.min(rn.max,Math.max(rn.min,t.scale.x*Math.exp(-e*.0015)));t.scale.setScalar(n),this.nudged=!0}follow(){let e=this.held;if(!e)return;if(!e.parent)return this.drop();this.eye.updateMatrixWorld();let t=this.eye.localToWorld(this.at.clone()),n=this.eye.getWorldQuaternion(new o).multiply(this.turned);e.parent.updateMatrixWorld();let r=e.parent.getWorldQuaternion(new o),i=e.parent.worldToLocal(t),a=r.invert().multiply(n),s=this.nudged||i.distanceToSquared(e.position)>1e-8||a.angleTo(e.quaternion)>1e-4;e.position.copy(i),e.quaternion.copy(a),e.updateMatrixWorld(!0),this.nudged=!1,s&&(this.moved=!0,this.things.get(e)?.onChange?.(e,!1))}dispose(){this.held=null,this.onHold=null,this.things.clear()}},sn=Math.PI/2;function cn(e){let t=new d().setFromQuaternion(e,`YXZ`);return t.y=Math.round(t.y/sn)*sn,t.z=Math.round(t.z/sn)*sn,new o().setFromEuler(t)}var Q={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},ln=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},un=new m(-1,1,1,-1,0,1),dn=new class extends L{constructor(){super(),this.setAttribute(`position`,new s([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new s([0,2,0,0,2,0],2))}},fn=class{constructor(e){this._mesh=new W(dn,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,un)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},pn=class extends ln{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof h?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=j.clone(e.uniforms),this.material=new h({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new fn(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},mn=class extends ln{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},hn=class extends ln{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},gn=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new U);this._width=n.width,this._height=n.height,t=new B(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:b}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new pn(Q),this.copyPass.material.blending=0,this.timer=new ee}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}mn!==void 0&&(r instanceof mn?n=!0:r instanceof hn&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new U);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},_n=class extends ln{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new V}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},vn={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:`x`,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new U},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new z},cameraProjectionMatrixInverse:{value:new z},cameraWorldMatrix:{value:new z},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new E(-1,-1,-1)},sceneBoxMax:{value:new E(1,1,1)}},vertexShader:`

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
		}`},yn={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},bn={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function xn(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),r=Sn(t),i=r.length,a=new Uint8Array(i*4);for(let e=0;e<i;++e){let t=r[e],n=2*Math.PI*t/i,o=new E(Math.cos(n),Math.sin(n),0).normalize();a[e*4]=(o.x*.5+.5)*255,a[e*4+1]=(o.y*.5+.5)*255,a[e*4+2]=127,a[e*4+3]=255}let o=new n(a,t,t);return o.wrapS=R,o.wrapT=R,o.needsUpdate=!0,o}function Sn(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var Cn={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:wn(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new U},cameraProjectionMatrixInverse:{value:new z},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function wn(e,t,n){let r=Tn(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function Tn(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new E(Math.cos(a),Math.sin(a),o))}return r}var En=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,ee=g-1+3*d,te=_-1+3*d,j=v-1+3*d,M=c&255,N=l&255,P=u&255,ne=this.perm[M+this.perm[N+this.perm[P]]]%12,re=this.perm[M+y+this.perm[N+b+this.perm[P+x]]]%12,ie=this.perm[M+S+this.perm[N+C+this.perm[P+w]]]%12,ae=this.perm[M+1+this.perm[N+1+this.perm[P+1]]]%12,F=.6-g*g-_*_-v*v;F<0?r=0:(F*=F,r=F*F*this._dot3(this.grad3[ne],g,_,v));let I=.6-T*T-E*E-D*D;I<0?i=0:(I*=I,i=I*I*this._dot3(this.grad3[re],T,E,D));let L=.6-O*O-k*k-A*A;L<0?a=0:(L*=L,a=L*L*this._dot3(this.grad3[ie],O,k,A));let R=.6-ee*ee-te*te-j*j;return R<0?o=0:(R*=R,o=R*R*this._dot3(this.grad3[ae],ee,te,j)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,ee=w>D?4:0,te=T>D?2:0,j=+(E>D),M=O+k+A+ee+te+j,N=+(a[M][0]>=3),P=+(a[M][1]>=3),ne=+(a[M][2]>=3),re=+(a[M][3]>=3),ie=+(a[M][0]>=2),ae=+(a[M][1]>=2),F=+(a[M][2]>=2),I=+(a[M][3]>=2),L=+(a[M][0]>=1),R=+(a[M][1]>=1),oe=+(a[M][2]>=1),se=+(a[M][3]>=1),ce=w-N+c,le=T-P+c,ue=E-ne+c,de=D-re+c,z=w-ie+2*c,fe=T-ae+2*c,B=E-F+2*c,pe=D-I+2*c,V=w-L+3*c,me=T-R+3*c,H=E-oe+3*c,U=D-se+3*c,W=w-1+4*c,he=T-1+4*c,ge=E-1+4*c,_e=D-1+4*c,ve=h&255,ye=g&255,be=_&255,xe=v&255,Se=o[ve+o[ye+o[be+o[xe]]]]%32,Ce=o[ve+N+o[ye+P+o[be+ne+o[xe+re]]]]%32,we=o[ve+ie+o[ye+ae+o[be+F+o[xe+I]]]]%32,Te=o[ve+L+o[ye+R+o[be+oe+o[xe+se]]]]%32,Ee=o[ve+1+o[ye+1+o[be+1+o[xe+1]]]]%32,De=.6-w*w-T*T-E*E-D*D;De<0?l=0:(De*=De,l=De*De*this._dot4(i[Se],w,T,E,D));let Oe=.6-ce*ce-le*le-ue*ue-de*de;Oe<0?u=0:(Oe*=Oe,u=Oe*Oe*this._dot4(i[Ce],ce,le,ue,de));let ke=.6-z*z-fe*fe-B*B-pe*pe;ke<0?d=0:(ke*=ke,d=ke*ke*this._dot4(i[we],z,fe,B,pe));let Ae=.6-V*V-me*me-H*H-U*U;Ae<0?f=0:(Ae*=Ae,f=Ae*Ae*this._dot4(i[Te],V,me,H,U));let je=.6-W*W-he*he-ge*ge-_e*_e;return je<0?p=0:(je*=je,p=je*je*this._dot4(i[Ee],W,he,ge,_e)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},Dn=class t extends ln{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=xn(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new B(this.width,this.height,{type:b,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new h({defines:Object.assign({},vn.defines),uniforms:j.clone(vn.uniforms),vertexShader:vn.vertexShader,fragmentShader:vn.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new v,this.normalMaterial.blending=0,this.pdMaterial=new h({defines:Object.assign({},Cn.defines),uniforms:j.clone(Cn.uniforms),vertexShader:Cn.vertexShader,fragmentShader:Cn.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new h({defines:Object.assign({},yn.defines),uniforms:j.clone(yn.uniforms),vertexShader:yn.vertexShader,fragmentShader:yn.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new h({uniforms:j.clone(Q.uniforms),vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new h({uniforms:j.clone(bn.uniforms),vertexShader:bn.vertexShader,fragmentShader:bn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new fn(null),this._originalClearColor=new V,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,n){t===void 0?(this.depthTexture=new e,this.depthTexture.format=re,this.depthTexture.type=de,this.normalRenderTarget=new B(this.width,this.height,{minFilter:p,magFilter:p,type:b,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0):(this.depthTexture=t,this.normalTexture=n,this._renderGBuffer=!1);let r=+!!this.normalTexture,i=this.depthTexture===this.normalTexture?`w`:`x`;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=r,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=r,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=wn(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case t.OUTPUT.Off:break;case t.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new En,r=e*e*4,i=new Uint8Array(r);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let a=n,o=r;i[(n*e+r)*4]=(t.noise(a,o)*.5+.5)*255,i[(n*e+r)*4+1]=(t.noise(a+e,o)*.5+.5)*255,i[(n*e+r)*4+2]=(t.noise(a,o+e)*.5+.5)*255,i[(n*e+r)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let a=new n(i,e,e,x,w);return a.wrapS=R,a.wrapT=R,a.needsUpdate=!0,a}};Dn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var On={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},kn=class e extends ln{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new U(256,256):new U(e.x,e.y),this.clearColor=new V(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new B(i,a,{type:b,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new B(i,a,{type:b,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new B(i,a,{type:b,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=On;this.highPassUniforms=j.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new h({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new U(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=j.clone(Q.uniforms),this.blendMaterial=new h({uniforms:this.copyUniforms,vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new V,this._oldClearAlpha=1,this._basic=new D,this._fsQuad=new fn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new U(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new h({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new U(.5,.5)},direction:{value:new U(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new h({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};kn.BlurDirectionX=new U(1,0),kn.BlurDirectionY=new U(0,1);var An={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},jn=class extends ln{constructor(){super(),this.isOutputPass=!0,this.uniforms=j.clone(An.uniforms),this.material=new i({name:An.name,uniforms:this.uniforms,vertexShader:An.vertexShader,fragmentShader:An.fragmentShader}),this._fsQuad=new fn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},_.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Mn={map:4096,half:21,bias:-4e-4,normalBias:.025,radius:3},Nn={hemi:.15,sun:1.25,env:.25,probe:.5,exposure:.75,fog:1.8},Pn={strength:.2,radius:.4,threshold:1.3},Fn={strength:.06,radius:.15,threshold:3};function In(e,t,n){let r=new T(10,48,24),i=t.clone(),a=t.clone().lerp(new V(16777215),.25),o=n.clone(),s=r.attributes.position,c=new Float32Array(s.count*3),l=new V;for(let e=0;e<s.count;e++){let t=s.getY(e)/10;t>=0?l.copy(a).lerp(i,Math.min(1,t*1.6)):l.copy(a).lerp(o,Math.min(1,-t*4)),c.set([l.r,l.g,l.b],e*3)}r.setAttribute(`color`,new A(c,3));let u=new D({vertexColors:!0,side:1}),d=new C;d.add(new W(r,u));let f=new T(1.2,16,8),p=new D({color:new V(1.8,1.7,1.5)}),m=new W(f,p);m.position.set(-3,7,5),d.add(m);let h=new ce(e),g=h.fromScene(d,.02);return h.dispose(),r.dispose(),u.dispose(),f.dispose(),p.dispose(),g.texture}var Ln=class{composer;gtao;bloom;constructor(e,t,n){let r=e.getDrawingBufferSize(new U),i=Math.max(1,r.x),a=Math.max(1,r.y),o=new B(i,a,{type:b,samples:4});this.composer=new gn(e,o),this.composer.addPass(new _n(t,n)),this.gtao=new Dn(t,n,i,a),this.gtao.updateGtaoMaterial({radius:.35,distanceExponent:1,thickness:1,scale:1,samples:16}),this.gtao.blendIntensity=.45;let s=this.gtao,c=s._overrideVisibility.bind(this.gtao);s._overrideVisibility=()=>{c(),t.traverse(e=>{e.isSprite&&e.visible&&(e.visible=!1,s._visibilityCache.push(e))})},this.composer.addPass(this.gtao),this.bloom=new kn(new U(i,a),Pn.strength,Pn.radius,Pn.threshold),this.composer.addPass(this.bloom),this.composer.addPass(new jn)}setBloom(e){this.bloom.strength=e.strength,this.bloom.radius=e.radius,this.bloom.threshold=e.threshold}setSize(e,t,n){this.composer.setPixelRatio(n),this.composer.setSize(Math.max(1,e),Math.max(1,t))}render(){this.composer.render()}dispose(){this.gtao.dispose(),this.bloom.dispose(),this.composer.dispose()}},Rn=class{static fromCubeTexture(e){let t=0,n=new E,r=new E,i=new V,a=[0,0,0,0,0,0,0,0,0],o=new I,s=o.coefficients;for(let o=0;o<6;o++){let c=e.image[o],l=c.width,u=c.height,d=document.createElement(`canvas`);d.width=l,d.height=u;let f=d.getContext(`2d`);f.drawImage(c,0,0,l,u);let p=f.getImageData(0,0,l,u),m=p.data,h=p.width,g=2/h;for(let c=0,l=m.length;c<l;c+=4){i.setRGB(m[c]/255,m[c+1]/255,m[c+2]/255),zn(i,e.colorSpace);let l=c/4,u=-1+(l%h+.5)*g,d=1-(Math.floor(l/h)+.5)*g;switch(o){case 0:n.set(-1,d,-u);break;case 1:n.set(1,d,u);break;case 2:n.set(-u,1,-d);break;case 3:n.set(-u,-1,d);break;case 4:n.set(-u,d,1);break;case 5:n.set(u,d,-1)}let f=n.lengthSq(),p=4/(Math.sqrt(f)*f);t+=p,r.copy(n).normalize(),I.getBasisAt(r,a);for(let e=0;e<9;e++)s[e].x+=a[e]*i.r*p,s[e].y+=a[e]*i.g*p,s[e].z+=a[e]*i.b*p}}let c=4*Math.PI/t;for(let e=0;e<9;e++)s[e].x*=c,s[e].y*=c,s[e].z*=c;return new F(o)}static async fromCubeRenderTarget(e,t){let n=e.coordinateSystem===2e3?-1:1,r=0,i=new E,a=new E,o=new V,s=[0,0,0,0,0,0,0,0,0],c=new I,l=c.coefficients,u=t.texture.type,d=t.width,p;e.isWebGLRenderer&&(p=u===1015?new Float32Array(d*d*4):u===1016?new Uint16Array(d*d*4):new Uint8Array(d*d*4));for(let c=0;c<6;c++){e.isWebGLRenderer?await e.readRenderTargetPixelsAsync(t,0,0,d,d,p,c):p=await e.readRenderTargetPixelsAsync(t,0,0,d,d,0,c);let m=2/d;for(let e=0,h=p.length;e<h;e+=4){let h,g,_;u===1015?(h=p[e],g=p[e+1],_=p[e+2]):u===1016?(h=f.fromHalfFloat(p[e]),g=f.fromHalfFloat(p[e+1]),_=f.fromHalfFloat(p[e+2])):(h=p[e]/255,g=p[e+1]/255,_=p[e+2]/255),o.setRGB(h,g,_),zn(o,t.texture.colorSpace);let v=e/4,y=(1-(v%d+.5)*m)*n,b=1-(Math.floor(v/d)+.5)*m;switch(c){case 0:i.set(-1*n,b,y*n);break;case 1:i.set(1*n,b,-y*n);break;case 2:i.set(y,1,-b);break;case 3:i.set(y,-1,b);break;case 4:i.set(y,b,1);break;case 5:i.set(-y,b,-1)}let x=i.lengthSq(),S=4/(Math.sqrt(x)*x);r+=S,a.copy(i).normalize(),I.getBasisAt(a,s);for(let e=0;e<9;e++)l[e].x+=s[e]*o.r*S,l[e].y+=s[e]*o.g*S,l[e].z+=s[e]*o.b*S}}let m=4*Math.PI/r;for(let e=0;e<9;e++)l[e].x*=m,l[e].y*=m,l[e].z*=m;return new F(c)}};function zn(e,t){switch(t){case S:e.convertSRGBToLinear();break;case le:case``:break;default:console.warn(`WARNING: LightProbeGenerator convertColorToLinear() encountered an unsupported color space.`)}return e}var Bn={texels:112,rays:40,reach:6};function Vn(e,t,n,r,i,a,o,s){let c=s,l=-1,u=0;for(let s=0;s<e.length;s++){let d=e[s],f=0,p=c,m=0,h=!1;for(let e=0;e<3&&!h;e++){let s=e===0?t-d.x:e===1?n-d.y:r-d.z,c=e===0?i:e===1?a:o,l=e===0?d.hx:e===1?d.hy:d.hz;if(Math.abs(c)<1e-9){(s<-l||s>l)&&(h=!0);continue}let u=(-l-s)/c,g=(l-s)/c;if(u>g){let e=u;u=g,g=e}u>f&&(f=u,m=e),g<p&&(p=g),f>p&&(h=!0)}!h&&f>1e-4&&f<c&&(c=f,l=s,u=m)}return[l,c,u]}var Hn=new Map;function Un(e,t,r){let i=JSON.stringify([e,t,r]),a=Hn.get(i);if(a)return a;let o=Bn.texels,s=Bn.rays,c=new Uint8Array(o*o*4),l=new Uint16Array(o*o*4),u=f.toHalfFloat,d=t.map(e=>new V(e.color)),p=[],m=Math.ceil(Math.sqrt(s));for(let e=0;e<m;e++)for(let t=0;t<m;t++){let n=(e+.5)/m,r=(t+.5)/m,i=Math.sqrt(n),a=2*Math.PI*r+.37*e;p.push([i*Math.cos(a),Math.sqrt(Math.max(0,1-n)),i*Math.sin(a)])}for(let n=0;n<o;n++){let i=(n+.5)/o,a=e/2-e*i;for(let i=0;i<o;i++){let s=-e/2+e*((i+.5)/o),f=0,m=0,h=0,g=0;for(let[e,n,r]of p){let[i,,o]=Vn(t,s,.002,a,e,n,r,Bn.reach);if(i<0){f++;continue}let c=o===1?1:.55,l=d[i];m+=l.r*c,h+=l.g*c,g+=l.b*c}let _=f/p.length,v=(n*o+i)*4,y=Math.max(.2,_);c[v]=c[v+1]=c[v+2]=Math.round(y*255),c[v+3]=255;let b=r/p.length/y;l[v]=u(m*b),l[v+1]=u(h*b),l[v+2]=u(g*b),l[v+3]=u(1)}}let h=e=>{let t=new n(e,o,o,x,e instanceof Uint16Array?b:w);return t.magFilter=se,t.minFilter=se,t.colorSpace=``,t.needsUpdate=!0,t},g={ao:h(c),light:h(l)};return Hn.set(i,g),g}function Wn(e,t,n){let r=e.attributes.position,i=e.attributes.normal,a=new Float32Array(r.count*3),o=new V;for(let e=0;e<r.count;e++){let s=t/2+r.getY(e),c=i.getY(e);if(c>.5)o.setRGB(1,1,1);else if(c<-.5)o.setRGB(.3,.3,.3);else{let e=Math.exp(-s/.22);o.setRGB(1,1,1).lerp(n,e*.25).multiplyScalar(1-.38*e)}a.set([o.r,o.g,o.b],e*3)}e.setAttribute(`color`,new A(a,3))}var $={across:3,half:9,y:1,cube:32},Gn=class{probe;sh=[];done=!1;gone=!1;constructor(e){this.probe=e}get ready(){return this.done}async make(e,t,n){let r=new oe($.cube,{type:b}),i=new fe(.05,80,r);t.add(i);let a=$.across;try{for(let o=0;o<a;o++)for(let s=0;s<a;s++){if(this.gone)return;i.position.set(-$.half+2*$.half*s/(a-1),$.y,-$.half+2*$.half*o/(a-1)),i.updateMatrixWorld();let c=[];for(let e of t.children)e===i||e.isLight||n.has(e)||!e.visible||(e.visible=!1,c.push(e));let l=this.probe.intensity;this.probe.intensity=0;try{i.update(e,t)}finally{this.probe.intensity=l;for(let e of c)e.visible=!0}let u=await Rn.fromCubeRenderTarget(e,r);this.sh.push(u.sh)}this.done=!this.gone}finally{t.remove(i),r.dispose()}}at(e,t,n=1){if(!this.done)return;let r=$.across,i=M.clamp((e+$.half)/(2*$.half)*(r-1),0,r-1),a=M.clamp((t+$.half)/(2*$.half)*(r-1),0,r-1),o=Math.min(r-2,Math.floor(i)),s=Math.min(r-2,Math.floor(a)),c=i-o,l=a-s,u=this.probe.sh.coefficients;for(let e=0;e<9;e++)u[e].set(0,0,0);let d=(e,t,i)=>{let a=this.sh[t*r+e].coefficients;for(let e=0;e<9;e++)u[e].addScaledVector(a[e],i*n)};d(o,s,(1-c)*(1-l)),d(o+1,s,c*(1-l)),d(o,s+1,(1-c)*l),d(o+1,s+1,c*l)}dark(){for(let e of this.probe.sh.coefficients)e.set(0,0,0)}stop(){this.gone=!0,this.dark()}},Kn={k:1.3,m:.3},qn=6;function Jn(e,t){let n=t||!!e.userData.spaceFromUnitypackage;e.traverse(e=>{let t=e;if(n||!t.isMesh||!t.geometry?.attributes?.position){e.frustumCulled=!1;return}let r=t.geometry;r.boundingSphere||r.computeBoundingSphere();let i=r.boundingSphere;if(!i||!Number.isFinite(i.radius)||i.radius<=0){e.frustumCulled=!1;return}let a=i.clone();a.radius=a.radius*Kn.k+Kn.m,t.isSkinnedMesh?t.boundingSphere=a:r.boundingSphere=a,e.frustumCulled=!0})}var Yn=-13.85,Xn=1.8,Zn=3.6,Qn=2.4,$n=[{id:`low`,label:`低`,width:512},{id:`mid`,label:`中`,width:1024},{id:`high`,label:`高`,width:2048}],er=`space-mirror-quality`;function tr(){let e=localStorage.getItem(er);return $n.some(t=>t.id===e)?e:`mid`}function nr(e){localStorage.setItem(er,e)}function rr(e){let t=$n.find(t=>t.id===e)?.width??1024;return[t,Math.round(t*Qn/Zn)]}var ir={start:3.4,min:1.4,max:9},ar={start:.22,min:-.35,max:1.2},or=100,sr={stiff:160,damp:12.6},cr={right:.6,up:1.4,back:1.6};function lr(e,t=new E){let n=Math.sin(e),r=Math.cos(e);return t.set(-r*cr.right-n*cr.back,cr.up,n*cr.right-r*cr.back).setLength(10)}var ur={start:.05,min:-1.35,max:1.35},dr=.32;function fr(){return Math.min(window.devicePixelRatio||1,1.5)}var pr={start:30,min:6,max:48},mr={start:.95,min:.2,max:1.52},hr=.07,gr=class{camera;yaw=Math.PI;firstPerson=!1;pitch=ar.start;dist=ir.start;wheelPast=0;myScale=1;holder;eyeRig=new ae;lastTarget=new E;spring={s:0,v:0,off:new E,turn:new o};heldView=!1;renderer;scene=new C;sun=new ne(16777215,1.6);hemi=new a(16777215,9080729,1.6);probe=new F;probes=null;still=new Set;giBoxes=[];floorReal=null;plainLight=null;worldDef=ze(void 0);roomParts=[];other=null;roomLook=null;me=new t;vrm=null;vrmMotion=null;myWear=null;myWearNow=void 0;myFace=void 0;myMark=void 0;myFigure=null;mySaid=null;eye=1.35;baseEye=1.35;crouch=0;poseEye=1;figures=new Map;disposables=[];loads=Promise.resolve();disposed=!1;mirror=null;mirrorQuality;light=!1;mirrorSkip=0;god;legacy=Ut();perf=new Yt(this.legacy?`legacy`:`prepared`);warm=null;look=`plain`;post=null;env=null;dual=[];shadeCount=0;size={w:1,h:1};constructor(e,t,n=`mid`,i={}){this.mirrorQuality=n,this.god=!!i.god,this.god&&(this.pitch=mr.start,this.dist=pr.start,this.yaw=0),this.renderer=new P({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(fr()),this.renderer.outputColorSpace=S,this.renderer.info.autoReset=!1,this.camera=new r(55,1,.05,200);let a=new V(12572912);this.scene.background=a,this.scene.fog=this.god?new g(a,60,120):new g(a,18,48),this.scene.add(this.hemi),this.scene.add(this.probe),lr(this.yaw,this.sun.position),this.scene.add(this.sun);let o=this.scene.children.length;this.build(),this.roomParts=this.scene.children.slice(o);for(let e of this.roomParts)e!==this.mirror&&this.still.add(e);this.god||this.scene.add(this.me),this.myFigure=new _r(t,null),this.me.add(this.myFigure.group),this.holder=new on(this.camera,this.eyeRig),this.holder.onHold=e=>this.holdView(e),this.scene.onBeforeRender=(e,t,n)=>{n===this.camera&&this.holder.follow()};let s=this.sun.shadow.camera;s.left=s.bottom=-Mn.half,s.right=s.top=Mn.half,s.near=-40,s.far=40,s.updateProjectionMatrix(),this.sun.shadow.mapSize.set(Mn.map,Mn.map),this.sun.shadow.bias=Mn.bias,this.sun.shadow.normalBias=Mn.normalBias,this.sun.shadow.radius=Mn.radius,i.world&&this.setWorld(i.world),i.look&&this.setLook(i.look)}get ground(){return this.worldDef.ground}setWorld(e){let t=ze(e);if(t===this.worldDef)return;this.other&&=(this.scene.remove(this.other.group),this.other.dispose(),null),this.balanceLight(!1);let n=this.scene.fog,r=this.scene.background;if(!this.worldDef.look){let e={sky:r.getHex(),fog:{color:n.color.getHex(),near:n.near,far:n.far},hemi:{sky:this.hemi.color.getHex(),ground:this.hemi.groundColor.getHex(),intensity:this.hemi.intensity},sun:{color:this.sun.color.getHex(),intensity:this.sun.intensity}};this.roomLook={look:e,mirror:this.mirror?.position.clone()??null}}this.worldDef=t;let i=t.look?.(this.god)??this.roomLook?.look;i&&(r.setHex(i.sky),n.color.setHex(i.fog.color),n.near=i.fog.near,n.far=i.fog.far,this.hemi.color.setHex(i.hemi.sky),this.hemi.groundColor.setHex(i.hemi.ground),this.hemi.intensity=i.hemi.intensity,this.sun.color.setHex(i.sun.color),this.sun.intensity=i.sun.intensity);let a=!t.build;for(let e of this.roomParts)e.visible=a;if(this.mirror){let e=a?this.roomLook?.mirror:t.mirror;this.mirror.visible=a||!!t.mirror,e&&this.mirror.position.set(e.x,e.y,e.z)}t.build&&(this.other=t.build(this.renderer),this.scene.add(this.other.group)),this.realLight()}realLight(){let e=this.look===`real`&&!this.other;this.sun.castShadow=e,this.scene.environment=e?this.env:null,this.balanceLight(e),this.post?.setBloom(this.other?Pn:Fn),e?this.bakeGi():this.probes?.ready?this.probes.dark():(this.probes?.stop(),this.probes=null),this.shade()}build(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);t.fillStyle=`#e9ecef`,t.fillRect(0,0,64,64),t.fillStyle=`#dde2e7`,t.fillRect(0,0,32,32),t.fillRect(32,32,32,32);let n=new N(e);n.wrapS=n.wrapT=R,n.repeat.set(14,14),n.magFilter=p,n.colorSpace=S;let r=this.keep(new W(new u(28,28),new H({map:n})));this.floorReal=new y({map:n,roughness:.32,metalness:0}),this.twin(r,this.floorReal),r.rotation.x=-Math.PI/2,this.scene.add(r);let i=this.keep(new W(new u(200,200),new H({color:13227716})));this.twin(i,new y({color:13227716,roughness:.95,metalness:0})),i.rotation.x=-Math.PI/2,i.position.y=-.01,this.scene.add(i);let a=new H({color:12174028}),o=new y({color:12174028,roughness:.4,metalness:.6});this.disposables.push(o);for(let[e,t,n,r]of[[0,-14,28,.15],[0,14,28,.15],[-14,0,.15,28],[14,0,.15,28]]){let i=this.keep(new W(new k(n,.5,r),a));i.position.set(e,.25,t),this.giBoxes.push({x:e,y:.25,z:t,hx:n/2,hy:.25,hz:r/2,color:12174028}),this.dual.push({mesh:i,plain:a,real:o}),this.scene.add(i)}for(let[e,t,n,r,i]of[[-6,5,1.2,.45,15906976],[7,3,1.6,.3,11063526],[5,-6,1,1,12826088],[-7,-5,2.4,.6,12116144],[0,9,3,.25,15981979]]){let a=new k(n,r,n,1,Math.max(2,Math.ceil(r/.08)),1);Wn(a,r,new V(14936043));let o=this.keep(new W(a,new H({color:i})));this.twin(o,new pe({color:i,vertexColors:!0,roughness:.25,metalness:0,clearcoat:.6,clearcoatRoughness:.15})),o.position.set(e,r/2,t),this.giBoxes.push({x:e,y:r/2,z:t,hx:n/2,hy:r/2,hz:n/2,color:i}),this.scene.add(o)}let s=Fe(Re);this.scene.add(s.group),this.dual.push(...s.parts),this.disposables.push(...s.owned);let[c,l]=rr(this.mirrorQuality),d=new Be(new u(Zn,Qn),{textureWidth:c,textureHeight:l,color:12109004,clipBias:.003});this.mirror=d,d.position.set(0,1.45,Yn+.06),this.scene.add(d),this.disposables.push(d);let f=d.onBeforeRender.bind(d);d.onBeforeRender=(...e)=>{if(this.light&&this.mirrorSkip++%2==1||this.scene.overrideMaterial)return;let t=!this.me.visible;this.me.visible=!0;let n=this.sun.position.z;this.sun.position.z=-n;try{f(...e)}finally{t&&(this.me.visible=!1),this.sun.position.z=n,this.sun.updateMatrixWorld()}};let m=this.keep(new W(new k(3.84,2.6399999999999997,.1),new H({color:9075306})));m.position.set(0,1.45,Yn),this.giBoxes.push({x:0,y:1.45,z:Yn,hx:3.84/2,hy:2.6399999999999997/2,hz:.05,color:9075306}),this.twin(m,new y({color:9075306,roughness:.45,metalness:.15})),this.scene.add(m)}twin(e,t){this.disposables.push(t),this.dual.push({mesh:e,plain:e.material,real:t})}setLook(e){if(e===this.look)return;this.look=e;let t=e===`real`,n=this.renderer;n.shadowMap.enabled=t,n.shadowMap.type=1,n.toneMapping=t?4:0,n.toneMappingExposure=t?Nn.exposure:1;let r=this.roomLook?new V(this.roomLook.look.sky):this.scene.background;t&&!this.env&&(this.env=In(n,r,new V(13227716))),this.scene.environmentIntensity=Nn.env;for(let e of this.dual)e.mesh.material=t?e.real:e.plain;t?(this.post=new Ln(n,this.scene,this.camera),this.post.setSize(this.size.w,this.size.h,n.getPixelRatio())):(this.post?.dispose(),this.post=null),this.realLight(),this.scene.traverse(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])e.needsUpdate=!0})}balanceLight(e){let t=this.scene.fog;e&&!this.plainLight?(this.plainLight={hemi:this.hemi.intensity,sun:this.sun.intensity,near:t.near,far:t.far},this.hemi.intensity*=Nn.hemi,this.sun.intensity*=Nn.sun,t.near*=Nn.fog,t.far*=Nn.fog):!e&&this.plainLight&&(this.hemi.intensity=this.plainLight.hemi,this.sun.intensity=this.plainLight.sun,t.near=this.plainLight.near,t.far=this.plainLight.far,this.plainLight=null)}bakeGi(){if(this.floorReal&&!this.floorReal.aoMap){let e=performance.now(),{ao:t,light:n}=Un(28,this.giBoxes,Xn);this.floorReal.aoMap=t,this.floorReal.lightMap=n,console.info(`[space] T-72: floor GI traced in ${Math.round(performance.now()-e)} ms`)}if(!this.probes){let e=new Gn(this.probe);this.probes=e;let t=performance.now();e.make(this.renderer,this.scene,this.still).then(()=>console.info(`[space] T-72: light probes made in ${Math.round(performance.now()-t)} ms`)).catch(e=>console.warn(`[space] T-72: light probes not made`,e))}}probeAt(e,t){this.look===`real`&&!this.other&&this.probes?.at(e,t,Nn.probe)}shade(){let e=this.look===`real`&&!this.other;this.scene.traverse(t=>{if(t.userData.fakeShadow){t.visible=!e;return}let n=t;n.isMesh&&t!==this.mirror&&(n.castShadow=e,n.receiveShadow=e)})}keep(e){this.disposables.push(e.geometry);let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t){this.disposables.push(e);let t=e.map;t&&this.disposables.push(t)}return e}setMyWear(e){this.myWearNow=e,this.myWear?.set(e)}setMyAct(e,t){this.myFace=e,this.myMark=t,this.myWear?.act?.set(e,t)}setAvatar(e,t=null){if(this.vrm&&(this.me.remove(this.vrm.scene),Qt(this.vrm)),this.vrm=e,this.myWear=e?t:null,this.myWear?.set(this.myWearNow),this.myWear?.act?.set(this.myFace,this.myMark),this.vrmMotion=e?new Ot(e):null,this.myFigure&&(this.myFigure.group.visible=!e),!e)return;Jn(e.scene,this.legacy),this.me.add(e.scene),e.update(0),e.scene.updateMatrixWorld(!0);let n=e.humanoid?.getNormalizedBoneNode(`head`);n&&(this.me.scale.setScalar(1),this.me.updateMatrixWorld(!0),this.baseEye=Math.max(.6,n.getWorldPosition(new E).y-this.me.position.y+.08),this.me.scale.setScalar(this.myScale),this.eye=this.baseEye*this.myScale)}async prepare(e,t={}){if(this.legacy)return!this.disposed;let n=this.renderer,r=e.scene,i=[];r.traverse(e=>{e.isMesh&&(i.push(e),this.look===`real`&&!this.other&&(e.castShadow=e.receiveShadow=!0)),e.frustumCulled=!1}),r.updateMatrixWorld(!0);let a=performance.now(),o=[],s=this.mirror?.getRenderTarget()??null;for(let e of i){if(this.disposed)return!1;try{s&&(n.setRenderTarget(s),o.push(n.compileAsync(e,this.camera,this.scene))),n.setRenderTarget(null),o.push(n.compileAsync(e,this.camera,this.scene))}finally{n.setRenderTarget(null)}await Wt()}await Promise.all(o),t.shaders=performance.now()-a,a=performance.now();let c=performance.now();for(let e of ke(r)){if(this.disposed)return!1;n.initTexture(e),performance.now()-c>qn&&(await Wt(),c=performance.now())}t.upload=performance.now()-a,a=performance.now();let l=this.warmPlace(),u=i.map(e=>e.visible);l.scene.add(r);try{for(let e=0;e<i.length;e++){if(this.disposed)return!1;if(u[e]){for(let t=0;t<i.length;t++)i[t].visible=t===e;try{n.setRenderTarget(l.target),n.render(l.scene,this.camera)}finally{n.setRenderTarget(null)}await Wt()}}}finally{for(let e=0;e<i.length;e++)i[e].visible=u[e];l.scene.remove(r)}return t.warm=performance.now()-a,!this.disposed}warmPlace(){if(this.warm)return this.warm;let e=new C;e.fog=this.scene.fog,e.add(new a(16777215,9080729,1.6)),e.add(new F);let t=new ne(16777215,1.6);t.position.set(0,10,0),e.add(t);let n=new B(1,1);return this.warm={scene:e,target:n},this.warm}scaleMe(e){this.myScale=Math.min(Ee.max,Math.max(Ee.min,this.myScale*Math.exp(-e*.001))),this.me.scale.setScalar(this.myScale),this.eye=this.baseEye*this.myScale}attach(e){this.scene.add(e)}setMirrorQuality(e){if(e===this.mirrorQuality)return;this.mirrorQuality=e;let[t,n]=rr(e);this.mirror?.getRenderTarget().setSize(t,n)}setLight(e){this.light=e,this.renderer.setPixelRatio(e?1:fr()),this.post?.setSize(this.size.w,this.size.h,this.renderer.getPixelRatio())}resize(e,t){this.size={w:e,h:t},this.renderer.setSize(e,t,!1),this.post?.setSize(e,t,this.renderer.getPixelRatio()),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}turn(e,t){this.yaw-=e*.005,this.pitch=this.clampPitch(this.pitch+t*.004)}clampPitch(e){let t=this.god?mr:this.firstPerson?ur:ar;return Math.min(t.max,Math.max(t.min,e))}zoom(e){if(Number.isFinite(e)&&e!==0){if(Math.sign(e)!==Math.sign(this.wheelPast)&&(this.wheelPast=0),this.firstPerson){if(e<0)return;this.wheelPast+=e,this.wheelPast>=or&&(this.wheelPast=0,this.dist=ir.min,this.toggleView())}else e<0&&this.dist<=ir.min?(this.wheelPast+=e,this.wheelPast<=-100&&(this.wheelPast=0,this.toggleView())):(this.wheelPast=0,this.dist=Math.min(ir.max,Math.max(ir.min,this.dist*Math.exp(e*.001))))}}toggleView(){return this.heldView=!1,this.firstPerson=!this.firstPerson,this.wheelPast=0,this.pitch=this.clampPitch(this.pitch),this.firstPerson}holdView(e){if(!this.god){if(e){if(this.firstPerson)return;this.springView(),this.heldView=!0}else this.heldView&&(this.heldView=!1,this.firstPerson&&this.springView())}}springView(){let e=this.camera.position.clone(),t=this.camera.quaternion.clone();this.firstPerson=!this.firstPerson,this.wheelPast=0,this.pitch=this.clampPitch(this.pitch),this.placeEye(this.lastTarget);let n=this.spring;n.off.copy(e).sub(this.eyeRig.position),n.turn.copy(this.eyeRig.quaternion).invert().multiply(t),n.s=1,n.v=0}placeEye(e){this.lastTarget.copy(e);let t=this.eyeRig;if(this.firstPerson){t.position.copy(e);let n=Math.cos(this.pitch);t.lookAt(e.x+Math.sin(this.yaw)*n,e.y-Math.sin(this.pitch),e.z+Math.cos(this.yaw)*n)}else{let n=Math.cos(this.pitch)*this.dist;t.position.set(e.x-Math.sin(this.yaw)*n,e.y+Math.sin(this.pitch)*this.dist,e.z-Math.cos(this.yaw)*n);let r=this.worldDef.ground.height(t.position.x,t.position.z)+.15;t.position.y<r&&(t.position.y=r),t.lookAt(e)}t.updateMatrixWorld()}placeCamera(e){let t=this.spring;if(t.s!==0||t.v!==0){for(let n=e;n>0;n-=1/240){let e=Math.min(n,1/240);t.v+=(-sr.stiff*t.s-sr.damp*t.v)*e,t.s+=t.v*e}Math.abs(t.s)<.001&&Math.abs(t.v)<.01&&(t.s=t.v=0)}let n=this.eyeRig;this.camera.position.copy(n.position).addScaledVector(t.off,t.s),this.camera.quaternion.copy(n.quaternion),t.s!==0&&this.camera.quaternion.multiply(new o().slerp(t.turn,t.s))}godZoom(e){!Number.isFinite(e)||e<=0||(this.dist=Math.min(pr.max,Math.max(pr.min,this.dist*e)))}godFrame(e,t,n=0){let r=performance.now();this.syncPeers(e,t);let i=Math.max(1,this.dist*hr);for(let e of this.figures.values())e.sizeTag(i);let a=Math.cos(this.pitch)*this.dist;this.camera.position.set(-Math.sin(this.yaw)*a,Math.sin(this.pitch)*this.dist,-Math.cos(this.yaw)*a),this.camera.lookAt(0,0,0),this.eyeRig.position.copy(this.camera.position),this.eyeRig.quaternion.copy(this.camera.quaternion),this.eyeRig.updateMatrixWorld(),this.probeAt(0,0),this.other?.frame?.(e),this.draw(r,n)}draw(e,t){this.renderer.info.reset(),this.look===`real`&&!this.other&&this.shadeCount++%30==0&&this.shade(),this.post&&!this.light?this.post.render():this.renderer.render(this.scene,this.camera);let n=performance.now(),r=this.renderer.info,i=+!!this.vrm;for(let e of this.figures.values())e.hasVrm&&i++;this.perf.frame(n,n-e,{calls:r.render.calls,triangles:r.render.triangles,programs:r.programs?.length??0,textures:r.memory.textures,geometries:r.memory.geometries},i,t)}setSaid(e){(e||this.mySaid)&&(this.mySaid||(this.mySaid=new vr,this.me.add(this.mySaid.sprite),this.disposables.push(this.mySaid)),this.mySaid.sprite.position.y=(this.baseEye+.32)*Math.max(.3,this.poseEye),this.mySaid.set(e))}redraw(){this.post&&!this.light?this.post.render():this.renderer.render(this.scene,this.camera)}frame(e,t,n,r,i,a=0){let o=performance.now();this.me.position.set(t.x,t.y,t.z),this.me.rotation.y=t.ry;let s=Math.hypot(t.vx,t.vz);this.vrm&&this.vrmMotion?(this.vrmMotion.update(e,n,s,r),this.myWear?.act?.update(e),this.vrm.update(e),this.myWear?.update(e,r)):this.myFigure?.animate(e,n,r),this.syncPeers(e,i),this.me.visible=!this.firstPerson,this.crouch+=(+!!Ne(n)-this.crouch)*(1-Math.exp(-e*10));let c=pt(n);this.poseEye+=((c?c.eye:1)-this.poseEye)*(1-Math.exp(-e*4));let l=this.vrm?this.vrmMotion:null,u=new E(t.x,t.y+this.eye*(1-this.crouch*dr)*(l?1:this.poseEye),t.z),d=l?.posing??0,f=d>.001?this.vrm?.humanoid?.getNormalizedBoneNode(`head`):null;if(f){f.updateWorldMatrix(!0,!1);let e=f.getWorldPosition(new E);e.y+=.08*this.myScale,u.lerp(e,d)}lr(this.yaw,this.sun.position),this.probeAt(t.x,t.z),this.other?.frame?.(e),this.placeEye(u),this.placeCamera(e),this.spring.s!==0&&(this.me.visible=this.camera.position.distanceTo(u)>.5*this.myScale),this.draw(o,a)}ears(){let e=this.camera.position;return{x:e.x,y:e.y-this.eye,z:e.z}}syncPeers(e,t){let n=new Set;for(let r of t){n.add(r.id);let t=this.figures.get(r.id);t||(t=new _r(r.color,r.name),t.group.position.set(r.x,r.y,r.z),t.group.rotation.y=r.ry,t.group.scale.setScalar(r.s??1),this.figures.set(r.id,t),this.scene.add(t.group)),r.av&&t.avatar!==r.av.h&&this.loadAvatar(t,r.av),t.setWear(r.wear),t.setAct(r.face,r.mk),t.setSaid(r.said??Ue(r.mk)),t.follow(e,r)}for(let[e,t]of this.figures)n.has(e)||(this.scene.remove(t.group),t.dispose(),this.figures.delete(e))}loadAvatar(e,t){e.avatar=t.h;let n=performance.now();this.loads=this.loads.then(async()=>{if(this.disposed||e.avatar!==t.h||e.gone)return;let r=this.perf.watch(`theirs`);r.steps.queue=performance.now()-n;let i=null;try{let n=performance.now(),a=await Lt(t.h);if(!a)return r.failed();r.steps.read=performance.now()-n,r.steps.mb=a.data.byteLength/1048576,i=await Zt(a.k===`unitypackage`,a.data,r.steps,this.legacy);let o=new ot(i,e.wearNow),s=()=>!this.disposed&&e.avatar===t.h&&!e.gone;if(!s()||!await this.prepare(i,r.steps)||!s()){r.failed(),Qt(i);return}n=performance.now(),e.setVrm(i,this.legacy,o),r.steps.show=performance.now()-n,r.shown()}catch(t){r.failed(),i&&!e.has(i)&&Qt(i),console.warn(`[space] their avatar`,t)}})}dispose(){this.disposed=!0,this.holder.dispose(),this.setAvatar(null);for(let e of this.figures.values())e.dispose();this.figures.clear(),this.myFigure?.dispose(),this.warm&&=(this.warm.target.dispose(),null),this.post?.dispose(),this.post=null,this.probes?.stop(),this.probes=null,this.env?.dispose(),this.env=null;let e=this.renderer.info;this.perf.left({programs:e.programs?.length??0,textures:e.memory.textures,geometries:e.memory.geometries}),this.other?.dispose(),this.other=null;for(let e of this.disposables)e.dispose();this.renderer.dispose()}},_r=class{group=new t;body=new t;head;owned=[];t=Math.random()*10;moving=0;crouch=0;lie=0;lieTurn=[-Math.PI/2,0];sit=0;poseEye=1;tagBase=1.7;tag=null;said=null;avatar=null;vrm=null;vrmMotion=null;wear=null;wearNow=void 0;face=void 0;mark=void 0;gone=!1;constructor(e,t){let n=new H({color:new V(e)}),r=new D({color:2236962}),i=new te(.22,.55,4,12),a=new T(.2,20,14),o=new T(.028,8,6),s=new W(i,n);s.position.y=.6,this.head=new W(a,n),this.head.position.y=1.22;for(let e of[-.07,.07]){let t=new W(o,r);t.position.set(e,.03,.18),this.head.add(t)}this.body.add(s,this.head),this.group.add(this.body);let c=new ue(.32,20),l=new D({color:0,transparent:!0,opacity:.18,depthWrite:!1}),u=new W(c,l);if(u.rotation.x=-Math.PI/2,u.position.y=.005,u.userData.fakeShadow=!0,this.group.add(u),this.owned.push(n,r,i,a,o,c,l),t){let e=Dr(t);e.position.y=1.7,this.group.add(e),this.owned.push(e.material,e.material.map),this.tag=e}}setVrm(e,t=!1,n=null){this.vrm&&(this.group.remove(this.vrm.scene),Qt(this.vrm)),this.vrm=e,this.wear=n,n?.set(this.wearNow),n?.act?.set(this.face,this.mark),this.vrmMotion=new Ot(e),this.body.visible=!1,Jn(e.scene,t),this.group.add(e.scene),e.update(0),e.scene.updateMatrixWorld(!0);let r=e.humanoid?.getNormalizedBoneNode(`head`);r&&this.tag&&(this.tagBase=(r.getWorldPosition(new E).y-this.group.position.y)/(this.group.scale.y||1)+.38,this.tag.position.y=this.tagBase*Math.max(.3,this.poseEye)),this.placeSaid()}setWear(e){e!==this.wearNow&&(this.wearNow=e,this.wear?.set(e))}setAct(e,t){(e!==this.face||t?.id!==this.mark?.id)&&(this.face=e,this.mark=t,this.wear?.act?.set(e,t))}setSaid(e){(e||this.said)&&(this.said||(this.said=new vr,this.group.add(this.said.sprite),this.owned.push(this.said),this.placeSaid()),this.said.set(e))}placeSaid(){this.said&&(this.said.sprite.position.y=(this.tag?.position.y??1.55*Math.max(.3,this.poseEye))+.16)}sizeTag(e){let t=this.tag;if(!t)return;t.userData.base||(t.userData.base={x:t.scale.x,y:t.scale.y});let n=t.userData.base,r=this.group.scale.x||1;t.scale.set(n.x*e/r,n.y*e/r,1),this.said?.resize(e/r)}follow(e,t){let n=1-Math.exp(-e*10),r=this.group.position;r.x+=(t.x-r.x)*n,r.z+=(t.z-r.z)*n,r.y+=(t.y-r.y)*Math.min(1,n*2),this.group.rotation.y+=Pe(this.group.rotation.y,t.ry)*n;let i=this.group.scale.x;this.group.scale.setScalar(i+((t.s??1)-i)*n),this.animate(e,t.m,t.talk)}animate(e,t,n){let r=pt(t),i=1-Math.exp(-e*4);if(this.poseEye+=((r?r.eye:1)-this.poseEye)*i,this.tag&&(this.tag.position.y=this.tagBase*Math.max(.3,this.poseEye),this.placeSaid()),this.vrm&&this.vrmMotion){this.vrmMotion.update(e,t,Ie(t),n),this.wear?.act?.update(e),this.vrm.update(e),this.wear?.update(e,n);return}if(this.lie+=(+!!r?.lie-this.lie)*i,this.sit+=((r&&!r.lie?1:0)-this.sit)*i,r?.lie){let e=r.bones.hips??[-Math.PI/2,0,0];this.lieTurn=[e[0],e[1]]}let a=t===`run`?1.6:t===`jog`?1.15:t===`walk`?.7:t===`sneak`?.5:0;this.moving+=(a-this.moving)*(1-Math.exp(-e*8)),this.crouch+=(+!!Ne(t)-this.crouch)*(1-Math.exp(-e*10)),this.t+=e*(4+this.moving*8),this.body.position.y=Math.abs(Math.sin(this.t))*.05*this.moving+this.lie*.22,this.body.scale.y=(1-this.crouch*.35)*(1-this.sit*.45),this.body.rotation.x=(this.moving*.12+this.crouch*.15)*(1-this.lie)+this.lieTurn[0]*this.lie,this.body.rotation.y=this.lieTurn[1]*this.lie,this.head.scale.setScalar(n?1+Math.abs(Math.sin(this.t*2.2))*.06:1)}has(e){return this.vrm===e}get hasVrm(){return!!this.vrm}dispose(){this.gone=!0,this.vrm&&Qt(this.vrm),this.vrm=null,this.vrmMotion=null,this.wear=null;for(let e of this.owned)e.dispose()}},vr=class{sprite;mat;text=``;base={x:1,y:1};k=1;constructor(){this.mat=new ie({depthWrite:!1,depthTest:!1,transparent:!0}),this.sprite=new O(this.mat),this.sprite.renderOrder=10,this.sprite.center.set(.5,0),this.sprite.visible=!1}set(e){let t=e??``;if(t!==this.text){if(this.text=t,this.mat.map?.dispose(),this.mat.map=null,this.sprite.visible=!!t,t){let{tex:e,w:n,h:r}=Er(t);this.mat.map=e,this.base={x:n*yr,y:r*yr},this.resize(this.k)}this.mat.needsUpdate=!0}}resize(e){this.k=e,this.sprite.scale.set(this.base.x*e,this.base.y*e,1)}dispose(){this.mat.map?.dispose(),this.mat.dispose()}},yr=.22/56,br=`500 34px system-ui, "Yu Gothic UI", sans-serif`,xr=44,Sr=560,Cr=22,wr=16;function Tr(e,t,n,r=3){let i=[],a=``;for(let o of e){if(a&&n(a+o)>t&&(i.push(a),a=``,i.length===r))break;a+=o}if(i.length<r)a&&i.push(a);else{let e=i[r-1];for(;e.length>1&&n(`${e}…`)>t;)e=e.slice(0,-1);i[r-1]=`${e}…`}return i}function Er(e){let t=document.createElement(`canvas`),n=t.getContext(`2d`);n.font=br;let r=Tr(e,Sr,e=>n.measureText(e).width),i=Math.max(...r.map(e=>n.measureText(e).width)),a=Math.ceil(Math.min(Sr,i)+44),o=r.length*xr+Cr*1.4,s=Math.ceil(o+wr);t.width=a,t.height=s,n.font=br,n.fillStyle=`rgba(255, 255, 255, 0.96)`,n.strokeStyle=`rgba(40, 48, 60, 0.35)`,n.lineWidth=3,n.beginPath(),n.roundRect(1.5,1.5,a-3,o-3,22),n.fill(),n.stroke(),n.beginPath(),n.moveTo(a/2-14,o-3),n.lineTo(a/2,s-1),n.lineTo(a/2+14,o-3),n.closePath(),n.fill(),n.fillStyle=`#1c2633`,n.textAlign=`center`,n.textBaseline=`middle`,r.forEach((e,t)=>n.fillText(e,a/2,Cr*.7+xr*(t+.5)));let c=new N(t);return c.colorSpace=S,{tex:c,w:a,h:s}}function Dr(e){let t=document.createElement(`canvas`),n=t.getContext(`2d`),r=`600 36px system-ui, "Yu Gothic UI", sans-serif`;n.font=r;let i=Math.min(512,Math.ceil(n.measureText(e).width)+36);t.width=i,t.height=56,n.font=r,n.fillStyle=`rgba(20, 24, 32, 0.62)`,n.beginPath(),n.roundRect(0,0,i,56,28),n.fill(),n.fillStyle=`#fff`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,i/2,29);let a=new N(t);a.colorSpace=S;let o=new O(new ie({map:a,depthWrite:!1}));return o.scale.set(i/56*.22,.22,1),o}export{$n as MIRROR_QUALITIES,vr as SaidBubble,gr as SpaceWorld,lr as keyLightAt,tr as loadMirrorQuality,nr as saveMirrorQuality,Jn as setUpCulling,Tr as wrapSaid};