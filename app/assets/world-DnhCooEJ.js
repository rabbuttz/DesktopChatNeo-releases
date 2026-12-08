const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./FBXLoader-Dy2Rx7Wt.js","./three.core-Dcms5MNe.js","./vrc-import-CF0yhUNM.js","./three-vrm.module-DiTZPyeq.js","./three.module-DEZ0iYBz.js"])))=>i.map(i=>d[i]);
import{$n as e,A as t,At as n,C as r,Cr as i,D as a,Dt as o,F as s,Ft as c,G as l,Gn as u,H as d,Hn as f,Ir as p,J as m,Jn as h,Jt as g,L as _,Lt as v,Mr as y,N as b,Nr as x,P as S,Pt as C,Rt as w,Sr as T,Tr as E,Vn as D,Vt as O,W as ee,X as te,Xt as k,Y as A,Yt as ne,_ as j,_r as M,_t as N,b as P,bt as re,c as ie,cn as ae,d as F,dr as I,ft as L,gt as R,h as oe,j as se,jr as z,jt as B,kt as V,l as ce,m as le,mr as ue,mt as de,nr as H,p as fe,pr as pe,pt as me,qt as he,r as ge,tn as U,tr as _e,u as ve,ur as W,vr as ye,x as be}from"./three.core-Dcms5MNe.js";import{i as xe,r as Se,t as Ce}from"./three.module-DEZ0iYBz.js";import{c as we,l as Te,n as Ee}from"./three-vrm.module-DiTZPyeq.js";import{_ as De,b as Oe,c as ke,d as Ae,f as je,g as Me,h as Ne,i as Pe,l as Fe,m as Ie,p as Le,t as Re,v as ze,y as Be}from"./index-DhG2HPJA.js";import{a as Ve,c as He,i as Ue,l as We,n as Ge,o as Ke,r as qe,s as G,t as Je,worldOf as Ye}from"./worlds-ByDnAkRD.js";var Xe=class e extends n{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new P(8355711):new P(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new ne,d=new y,f=new y,m=new y,h=new V,g=new y(0,0,-1),_=new x,v=new y,b=new y,S=new x,C=new V,w=new p(a,o,{samples:l,type:A}),E=new H({name:c.name===void 0?`unspecified`:c.name,uniforms:T.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});E.uniforms.tDiffuse.value=w.texture,E.uniforms.color.value=i,E.uniforms.textureMatrix.value=C,this.material=E,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),m.setFromMatrixPosition(n.matrixWorld),h.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(h),v.subVectors(f,m),v.dot(d)>0&&this.forceUpdate===!1)return;v.reflect(d).negate(),v.add(f),h.extractRotation(n.matrixWorld),g.set(0,0,-1),g.applyMatrix4(h),g.add(m),b.subVectors(f,g),b.reflect(d).negate(),b.add(f),i.position.copy(v),i.up.set(0,1,0),i.up.applyMatrix4(h),i.up.reflect(d),i.lookAt(b),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),C.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),C.multiply(i.projectionMatrix),C.multiply(i.matrixWorldInverse),C.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),_.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(S.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],S.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],S.z=-n.far,S.w=1):(S.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],S.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],S.z=-1,S.w=(1+a.elements[10])/a.elements[14]),_.multiplyScalar(2/_.dot(S)),a.elements[2]=_.x,a.elements[6]=_.y,i.isOrthographicCamera?(a.elements[10]=_.z-s,a.elements[14]=_.w-1):(a.elements[10]=_.z+1-s,a.elements[14]=_.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(w),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let p=n.viewport;p!==void 0&&e.state.viewport(p),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};Xe.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Ze=2e3,Qe={tilt:`？`,nod:`YES`,shake:`NO`,bye:`👋`,yay:`✌️`,clap:`👏`,good:`👍`,boo:`👎`,www:`www`,cry:`😭`,wow:`！`,angry:`💢`,idea:`💡`,unun:`うんうん`,agree:`わかる〜`,cute:`🥰`,kyun:`💘`,heart:`❤️`,party:`🎉`},$e=e=>e?Qe[e.k]:void 0,et={www:`happy`,cry:`sad`,wow:`surprised`,angry:`angry`,unun:`relaxed`,agree:`relaxed`,cute:`happy`,kyun:`happy`,heart:`happy`,party:`happy`},tt=[`happy`,`angry`,`sad`,`relaxed`,`surprised`],nt=.56,rt=[`left`,`right`],it=(e,t)=>1-Math.exp(-e*t),at=new y,ot=new y,st=new y,ct=new y,lt=new U,ut=new U,dt=new U,ft=new _,pt=new U,mt=class{vrm;arms;rootQ=new U;rootInv=new U;rootScale;armScale;half;bones;lastCurl={left:[0,0,0,0,0],right:[0,0,0,0,0]};lastTarget={left:new y,right:new y};lastBasis={left:new U,right:new U};t=0;gesture=null;gp=Me();armW={left:0,right:0};armOn={left:!1,right:!1};headOn=!1;headE={yaw:0,pitch:0,roll:0};spineE={pitch:0,roll:0};held=null;flash=null;flashUntil=0;faceW=new Map;lastMark=``;constructor(e){this.vrm=e,e.scene.updateMatrixWorld(!0),e.scene.getWorldQuaternion(this.rootQ),this.rootInv.copy(this.rootQ).invert(),this.rootScale=e.scene.getWorldScale(at).x||1,this.arms={left:new je(e,`left`,this.rootQ),right:new je(e,`right`,this.rootQ)};let t=this.arms.left.upper.getWorldPosition(new y),n=this.arms.right.upper.getWorldPosition(new y);this.armScale=o.clamp((this.arms.left.l1+this.arms.left.l2)/nt,.4,1.5),this.half=t.distanceTo(n)/2/this.armScale;let r=e.humanoid,i=e=>r.getNormalizedBoneNode(e)??void 0;this.bones={neck:i(`neck`),head:i(`head`),spine:i(`spine`),chest:i(`chest`)};for(let e of tt)this.faceW.set(e,0)}set(e,t){if(this.held=e&&this.hasFace(e)?e:null,this.held&&!this.faceW.has(this.held)&&this.faceW.set(this.held,0),!t||t.id===this.lastMark)return;this.lastMark=t.id,this.gesture={mark:t.k,start:this.t,from:this.gesture?this.gp.w:0};let n=et[t.k];n&&this.hasFace(n)&&(this.flash=n,this.flashUntil=this.t+Ze/1e3)}hasFace(e){return!!this.vrm.expressionManager?.getExpression(e)}update(e){this.t+=e;let t=this.gesture,n=t?Ne(t.mark,this.t-t.start,this.half,t.from,this.gp):null;n||(this.gesture=null,this.gp.w=0);let r=n?n.w:0;this.updateFace(e);let i=it(14,e),a=this.headE;a.yaw+=((n?n.head.yaw*r:0)-a.yaw)*i,a.pitch+=((n?n.head.pitch*r:0)-a.pitch)*i,a.roll+=((n?n.head.roll*r:0)-a.roll)*i;let o=this.spineE;o.pitch+=((n?n.spine.pitch*r:0)-o.pitch)*i,o.roll+=((n?n.spine.roll*r:0)-o.roll)*i;let s=Math.abs(a.yaw)+Math.abs(a.pitch)+Math.abs(a.roll)+Math.abs(o.pitch)+Math.abs(o.roll)>1e-4;for(let t of rt)this.armW[t]+=((n?.[t].on?r:0)-this.armW[t])*it(12,e);let c=this.armW.left>.001||this.armW.right>.001;if(!s&&!c){this.settle();return}let l=this.bones;if(s?(this.headOn=!0,this.addTurn(l.neck,a.pitch*.4,a.yaw*.4,a.roll*.4),l.head&&l.head.quaternion.copy(this.local(a.pitch*.6,a.yaw*.6,a.roll*.6)),this.addTurn(l.spine,o.pitch*.6,0,o.roll*.6),this.addTurn(l.chest,o.pitch*.4,0,o.roll*.4)):this.settleHead(),!c)return this.settleArms();this.vrm.scene.updateWorldMatrix(!0,!0),this.vrm.scene.getWorldQuaternion(ut).multiply(this.rootInv);let u=(this.vrm.scene.getWorldScale(at).x||1)/this.rootScale;for(let e of rt){let t=this.armW[e];if(t<=.001){this.settleArm(e);continue}let n=this.arms[e],r=this.gp[e],i=e===`left`?1:-1;r.on?(n.upper.getWorldPosition(st).add(at.set(i*r.pos.x,r.pos.y,r.pos.z).multiplyScalar(this.armScale*u).applyQuaternion(ut)),Ie(at.set(i*r.dir.x,r.dir.y,r.dir.z),ot.set(i*r.thumb.x,r.thumb.y,r.thumb.z),dt),dt.premultiply(ut),this.armOn[e]=!0,this.lastCurl[e]=r.curl.slice(),this.lastTarget[e].copy(st).sub(n.upper.getWorldPosition(ot)),this.lastBasis[e].copy(dt)):(n.upper.getWorldPosition(st).add(this.lastTarget[e]),dt.copy(this.lastBasis[e]));let a=lt.copy(n.upper.quaternion),o=n.lower.quaternion.clone();ct.set(i*.6,-1,-.4).normalize().applyQuaternion(ut),n.scale=u,n.solve(st,ct,dt),n.upper.quaternion.copy(a.slerp(n.upper.quaternion,t)),n.lower.quaternion.copy(o.slerp(n.lower.quaternion,t)),n.hand.quaternion.copy(pt).slerp(n.hand.quaternion,t),n.setCurls(this.curls(this.lastCurl[e],t)),n.upper.updateMatrixWorld(!0)}}curls(e,t){let n={};return Le.forEach((r,i)=>{let a=(e[i]??0)*t;n[r]=[a,a,a]}),n}local(e,t,n){return lt.setFromEuler(ft.set(e,t,n,`YXZ`)),lt.premultiply(this.rootInv).multiply(this.rootQ)}addTurn(e,t,n,r){e&&e.quaternion.multiply(this.local(t,n,r))}settle(){this.settleHead(),this.settleArms()}settleHead(){this.headOn&&(this.headOn=!1,this.bones.head?.quaternion.identity())}settleArms(){for(let e of rt)this.settleArm(e)}settleArm(e){if(!this.armOn[e])return;this.armOn[e]=!1;let t=this.arms[e];t.hand.quaternion.identity(),t.setCurls(this.curls([0,0,0,0,0],0))}updateFace(e){let t=this.vrm.expressionManager;if(!t)return;this.flash&&this.t>=this.flashUntil&&(this.flash=null);let n=this.held??this.flash;n&&!this.faceW.has(n)&&this.faceW.set(n,0);let r=it(8,e);for(let[e,i]of this.faceW){let a=i+(+(e===n)-i)*r,o=a<.001?0:a;(o!==i||o!==0)&&(this.faceW.set(e,o),t.setValue(e,o))}}};function ht(e){return e?JSON.stringify(e):``}var gt=class{parts;deco=null;shown=``;act=null;constructor(e,t){try{this.act=new mt(e)}catch(e){console.warn(`[space] act`,e)}this.parts=Ae(e),this.hide(t?.hp??[]);try{e.scene.updateMatrixWorld(!0);let t=e.humanoid,n=t.getRawBoneNode(`head`),r=t.getNormalizedBoneNode(`head`);if(n&&r){let t=r.getWorldPosition(new y),i=new y;e.lookAt?e.lookAt.getLookAtWorldPosition(i):i.copy(t).add(new y(0,.06,.03));let a=n.getWorldQuaternion(new U),o=n.getWorldScale(new y).x;this.deco=new De(e,n,a,o,i.sub(t))}}catch(e){console.warn(`[space] deco`,e)}this.set(t)}set(e){let t=ht(e??null);t!==this.shown&&(this.shown=t,this.hide(e?.hp??[]),this.deco?.apply(ze(e?.dc),!1))}update(e,t){this.deco?.update(e,t)}hide(e){let t=new Set(e);for(let e of this.parts)e.mesh.visible=!t.has(e.key)}},_t=Math.PI/2,vt=[-_t,0],yt=[-_t,-_t],bt=[_t,0],xt=(e,t,n)=>({label:e,icon:t,body:n,eye:n===`seat`?.62:.5,loop:!0}),St=(e,t,n)=>({label:e,icon:t,body:`lie`,eye:.18,lieTurn:n,loop:!0}),Ct=(e,t)=>({label:e,icon:t,body:`kneel`,eye:.62,loop:!0}),K=(e,t)=>({label:e,icon:t,body:`stand`,eye:1,loop:!1}),q=(e,t)=>({label:e,icon:t,body:`stand`,eye:1,loop:!0}),wt=(e,t,n)=>({label:e,icon:t,body:`stand`,eye:1,loop:!0,src:n,hold:!0}),Tt={sit:{"sit-floor":xt(`床に座る`,`🧘`,`floor`),"sit-crossleg":xt(`あぐら`,`🪷`,`floor`),"sit-reclined":xt(`手をついてくつろぐ`,`😌`,`floor`),"sit-chair":xt(`いすに座る`,`🪑`,`seat`),"sit-bench-swing":xt(`足をぶらぶら`,`🦵`,`seat`),"sit-laugh":xt(`座って笑う`,`😆`,`seat`),"sit-clap":xt(`座って拍手`,`👏`,`seat`),"sit-thumbsup":xt(`座ってグッド`,`👍`,`seat`)},lie:{"lie-back":St(`あおむけ`,`🛌`,vt),"lie-back-legs-crossed":St(`あおむけで脚を組む`,`🦶`,vt),"lie-side-head":St(`横向きでほおづえ`,`🤳`,yt),"lie-prone-elbows":St(`うつぶせでひじをつく`,`📖`,bt),"sleep-deep":St(`ぐっすり寝る`,`😴`,yt),"sleep-bed":St(`横になって寝る`,`💤`,yt)},kneel:{"kneel-idle":Ct(`ひざをつく`,`🧎`),"kneel-one-knee":Ct(`片ひざ`,`🤴`),"kneel-campfire":Ct(`しゃがんで手をあたためる`,`🔥`)},feel:{wave:K(`手をふる`,`👋`),clap:K(`拍手`,`👏`),cheer:K(`よろこぶ`,`🙌`),laugh:K(`笑う`,`😄`),"bow-formal":K(`おじぎ`,`🙇`),"bow-casual":K(`軽いおじぎ`,`🙂`),yawn:K(`あくび`,`🥱`),nod:K(`うなずく`,`😊`),thankful:K(`ありがとう`,`🙏`),excited:K(`大よろこび`,`🤩`),victory:K(`勝利のポーズ`,`✌️`),salute:K(`敬礼`,`🫡`),"stretch-arms":K(`のびをする`,`🙆`),"stretch-neck":K(`首を回す`,`💆`),think:q(`考える`,`🤔`),sad:q(`しょんぼり`,`😞`),"look-around":q(`きょろきょろ`,`👀`),texting:q(`スマホをいじる`,`📱`)},dance:{"dance-step":q(`ステップ`,`💃`),"dance-chicken":q(`チキンダンス`,`🐔`),"dance-shopping-cart":q(`ショッピングカート`,`🛒`),"dance-twist":q(`ツイスト`,`🌀`),"dance-robot":q(`ロボットダンス`,`🤖`),"dance-macarena":q(`マカレナ`,`🎶`),"dance-runningman":q(`ランニングマン`,`🏃`),"dance-wave":q(`ウェーブ`,`🌊`),"dance-ballet":q(`バレエ`,`🩰`)},photo:{"photo-wave":wt(`手をふる`,`👋`,`wave`),"photo-cheer":wt(`よろこぶ`,`🙌`,`cheer`),"photo-victory":wt(`勝利のポーズ`,`✌️`,`victory`),"photo-excited":wt(`大よろこび`,`🤩`,`excited`),"photo-salute":wt(`敬礼`,`🫡`,`salute`),"photo-thanks":wt(`ありがとう`,`🙏`,`thankful`),"photo-clap":wt(`拍手`,`👏`,`clap`),"photo-bow":wt(`おじぎ`,`🙇`,`bow-casual`)}},Et=[{id:`sit`,label:`すわる`},{id:`lie`,label:`ねる`},{id:`kneel`,label:`ひざ`},{id:`feel`,label:`気持ち`},{id:`dance`,label:`ダンス`},{id:`photo`,label:`撮影ポーズ`}],Dt={};for(let{id:e}of Et)for(let[t,n]of Object.entries(Tt[e]))Dt[t]={...n,id:t,group:e,loop:n.loop??!0};var Ot={"lie-back":`lie-back`,"lie-right":`lie-side-head`,"lie-left":`lie-side-head`,prone:`lie-prone-elbows`,wariza:`sit-floor`,"hug-knees":`sit-floor`,seiza:`kneel-idle`,sit:`sit-chair`,"sit-cross":`sit-chair`,"sit-relax":`sit-chair`,"sit-chin":`sit-chair`,"sit-swing":`sit-bench-swing`};function kt(e){return Dt[e]??Dt[Ot[e]]??null}function At(e,t,n,r,i,a){return e.hold?Math.max(0,Math.min(t,a??n,n)):e.loop?n>0?((e.group===`dance`&&r>0?(i-r)/1e3:t)%n+n)%n:0:Math.min(t,n)}var jt=new WeakMap;function Mt(e){return/Arm|Hand|Shoulder/.test(e)?1:/spine|chest|Chest|neck|head/.test(e)?.6:.3}function Nt(e){let t=jt.get(e);if(t!==void 0)return t;let n=Math.floor(e.frames),r=0;if(n>=2&&e.duration>0){let t=Math.max(1,Math.floor(n*.9)),i=new Float64Array(t);for(let[r,a]of e.bones){if(a.length<n*4)continue;let e=Mt(r);for(let n=1;n<t;n++){let t=Math.abs(a[0]*a[n*4]+a[1]*a[n*4+1]+a[2]*a[n*4+2]+a[3]*a[n*4+3]);i[n]+=e*2*Math.acos(Math.min(1,t))}}let a=0;for(let e=1;e<t;e++)i[e]>a&&(a=i[e]);if(a>0){let o=1;for(;o<t&&i[o]<a*.92;)o++;r=o/(n-1)*e.duration}}return jt.set(e,r),r}var J={Hips:`hips`,Spine:`spine`,Spine1:`chest`,Spine2:`upperChest`,Neck:`neck`,Head:`head`},Pt=[[`Thumb`,`Thumb`,[`Metacarpal`,`Proximal`,`Distal`]],[`Index`,`Index`,[`Proximal`,`Intermediate`,`Distal`]],[`Middle`,`Middle`,[`Proximal`,`Intermediate`,`Distal`]],[`Ring`,`Ring`,[`Proximal`,`Intermediate`,`Distal`]],[`Pinky`,`Little`,[`Proximal`,`Intermediate`,`Distal`]]];for(let[e,t]of[[`Left`,`left`],[`Right`,`right`]]){J[`${e}Shoulder`]=`${t}Shoulder`,J[`${e}Arm`]=`${t}UpperArm`,J[`${e}ForeArm`]=`${t}LowerArm`,J[`${e}Hand`]=`${t}Hand`;for(let[n,r,i]of Pt)i.forEach((i,a)=>J[`${e}Hand${n}${a+1}`]=`${t}${r}${i}`);J[`${e}UpLeg`]=`${t}UpperLeg`,J[`${e}Leg`]=`${t}LowerLeg`,J[`${e}Foot`]=`${t}Foot`,J[`${e}ToeBase`]=`${t}Toes`}var Ft=[...new Set(Object.values(J))];function It(e){return J[e.replace(/^mixamorig\d*_?/,``)]}function Lt(e,t,n){let r=n,i=e.length;for(;r<i-2&&e[r+1]<=t;)r++;if(i<2||t<=e[0])return[0,0,0];if(t>=e[i-1])return[i-1,i-1,0];let a=e[r],o=e[r+1];return[r,r+1,o>a?(t-a)/(o-a):0]}function Rt(e){e.updateMatrixWorld(!0);let t=ge.findByName(e.animations,`mixamo.com`)??e.animations[0];if(!t)throw Error(`no motion in the file`);let n=null;e.traverse(e=>{!n&&It(e.name)===`hips`&&(n=e)});let r=n?.position.y??0;if(!(r>0))throw Error(`no hips to measure by`);let i=t.duration,a=Math.max(2,Math.round(i*30)+1),o=new Map,s=null,c=new U,l=new U,u=new U,d=new U,f=[0,0,0,0];for(let n of t.tracks){let t=/^(.+)\.(quaternion|position)$/.exec(n.name);if(!t)continue;let p=It(t[1]),m=p&&e.getObjectByName(t[1]);if(!p||!m)continue;let h=n.times,g=n.values,_=0;if(t[2]===`quaternion`){m.getWorldQuaternion(c).invert(),m.parent?m.parent.getWorldQuaternion(l):l.identity();let e=new Float32Array(a*4);for(let t=0;t<a;t++){let[n,r,a]=Lt(h,Math.min(i,t/30),_);_=n,U.slerpFlat(f,0,g,n*4,g,r*4,a),u.fromArray(f).premultiply(l).multiply(c),t>0&&u.dot(d)<0&&u.set(-u.x,-u.y,-u.z,-u.w),d.copy(u),u.toArray(e,t*4)}o.set(p,e)}else if(p===`hips`){let e=new Float32Array(a*3);for(let t=0;t<a;t++){let[n,a,o]=Lt(h,Math.min(i,t/30),_);_=n;for(let i=0;i<3;i++)e[t*3+i]=(g[n*3+i]+(g[a*3+i]-g[n*3+i])*o)/r}let t=e[0],n=e[2];for(let r=0;r<a;r++)e[r*3]-=t,e[r*3+2]-=n;s=e}}return{duration:i,frames:a,bones:o,hips:s,hips0:s?s[1]:1}}var zt={},Bt=new Map,Vt=Promise.resolve();function Ht(e){e=Dt[e]?.src??e;let t=Bt.get(e);return t===void 0?(Wt(e),null):typeof t==`string`?null:t}function Ut(e){return Bt.get(Dt[e]?.src??e)===`failed`}function Wt(e){let t=Object.entries(zt).find(([t])=>t.endsWith(`/${e}.fbx`))?.[1];t?(Bt.set(e,`loading`),Vt=Vt.then(async()=>{try{let n=await fetch(await t());if(!n.ok)throw Error(`HTTP ${n.status}`);Bt.set(e,await Zt(await n.arrayBuffer()))}catch(t){console.warn(`[space] motion`,e,t),Bt.set(e,`failed`)}})):Bt.set(e,`failed`)}var Gt=null,Kt=!1,qt=1,Jt=new Map;function Yt(){if(Gt||Kt)return Gt;try{let e=new Worker(new URL(new URL(`mixamo-worker-B5WGBwb5.js`,import.meta.url).href,``+import.meta.url),{type:`module`});e.onmessage=e=>{let t=e.data,n=Jt.get(t.id);n&&(Jt.delete(t.id),t.ok?n.resolve({duration:t.duration,frames:t.frames,bones:new Map(t.bones),hips:t.hips,hips0:t.hips0}):(console.warn(`[space] motion worker`,t.message),Xt(n.data).then(n.resolve,n.reject)))},e.onerror=t=>{console.warn(`[space] motion worker`,t.message),Kt=!0,Gt=null,e.terminate();let n=[...Jt.values()];Jt.clear();for(let e of n)Xt(e.data).then(e.resolve,e.reject)},Gt=e}catch(e){console.warn(`[space] motion worker`,e),Kt=!0}return Gt}async function Xt(e){let{FBXLoader:t}=await Pe(async()=>{let{FBXLoader:e}=await import(`./FBXLoader-Dy2Rx7Wt.js`).then(e=>e.n);return{FBXLoader:e}},__vite__mapDeps([0,1]),import.meta.url);return Rt(new t().parse(e,``))}function Zt(e){let t=typeof Worker>`u`?null:Yt();return t?new Promise((n,r)=>{let i=qt++;Jt.set(i,{resolve:n,reject:r,data:e}),t.postMessage({id:i,data:e})}):Xt(e)}var Qt=[`hips`,`spine`,`chest`,`neck`,`leftUpperLeg`,`rightUpperLeg`,`leftLowerLeg`,`rightLowerLeg`,`leftFoot`,`rightFoot`,`leftUpperArm`,`rightUpperArm`,`leftLowerArm`,`rightLowerArm`],$t=Ft.filter(e=>!Qt.includes(e)),en=.3,tn=.6,nn=.12,rn=4,an={idle:{leg:0,knee:0,arm:0,lean:0,bounce:0,crouch:0,sumo:0},walk:{leg:.38,knee:.45,arm:.32,lean:.03,bounce:.015,crouch:0,sumo:0},jog:{leg:.55,knee:.8,arm:.5,lean:.08,bounce:.03,crouch:0,sumo:0},run:{leg:.8,knee:1.25,arm:.75,lean:.2,bounce:.05,crouch:0,sumo:0},crouch:{leg:0,knee:0,arm:0,lean:0,bounce:0,crouch:1,sumo:0},sneak:{leg:.25,knee:.3,arm:.15,lean:0,bounce:.01,crouch:.85,sumo:0},sumo:{leg:.12,knee:0,arm:0,lean:0,bounce:0,crouch:0,sumo:1}},on={idle:0,walk:.85,jog:.62,run:.45,crouch:0,sneak:1.1,sumo:1.6},Y={thigh:.5,spread:.62,knee:1.15,lean:.42,neck:.38,armFwd:.75,armDown:.55,elbow:.95},X={arm:.75,raise:.3,elbow:.85,other:.35,lean:.22,hips:.035},sn={lean:.32,neck:.25,arm:.35},cn={spine:.07,rate:2.2},Z={wind:.05,out:.06};function ln(e){if(e<0)return 0;if(e<Z.wind)return-.3*gn(e/Z.wind);let t=e-Z.wind;if(t<Z.out)return-.3+1.3*(1-(1-t/Z.out)**3);let n=t-Z.out;return n>.7?0:Math.exp(-n*8)*Math.cos(n*12)}function un(e){return e<0||e>.6?0:e<.05?gn(e/.05):1-gn((e-.05)/.55)}var dn=1.2,fn={thigh:1.1,knee:1.9,foot:.8,drop:.38,lean:.35},pn=[[0,{thighL:-.15,thighR:.2,kneeL:.25,kneeR:.1,footL:.45,footR:.5,armUp:.9,armL:-1.3,armR:-1.1,elbow:.25,spine:-.1,neck:.05}],[.42,{thighL:-1.25,thighR:-.7,kneeL:1.9,kneeR:1.5,footL:.15,footR:.1,armUp:.85,armL:-.35,armR:-.2,elbow:.6,spine:.25,neck:-.2}],[.85,{thighL:-.4,thighR:-.2,kneeL:.45,kneeR:.35,footL:-.05,footR:-.05,armUp:.7,armL:.05,armR:.15,elbow:.35,spine:.12,neck:-.08}]],mn=[[0,{thighL:-.5,thighR:.45,kneeL:.5,kneeR:.35,footL:.3,footR:.55,armUp:.35,armL:.7,armR:-1.2,elbow:.5,spine:-.02,neck:.05}],[.42,{thighL:-1.35,thighR:.6,kneeL:.35,kneeR:1.7,footL:-.1,footR:.4,armUp:.55,armL:.9,armR:-1.3,elbow:.45,spine:.3,neck:-.25}],[.85,{thighL:-.6,thighR:-.1,kneeL:.4,kneeR:.7,footL:-.1,footR:.1,armUp:.6,armL:.3,armR:-.4,elbow:.4,spine:.2,neck:-.1}]],hn={thigh:.6,knee:1.2,down:.06,up:.3};function gn(e){return e*e*(3-2*e)}var _n=[0,0,0,1],vn=new U,yn=new y;function bn(e,t){let n=t=>{let n=Math.min(1,Math.max(0,e)),r=0;for(;r<t.length-2&&n>t[r+1][0];)r++;let[i,a]=t[r],[o,s]=t[r+1],c=gn(Math.min(1,Math.max(0,(n-i)/(o-i)))),l={};for(let e of Object.keys(a))l[e]=a[e]+(s[e]-a[e])*c;return l},r=n(pn);if(t<=0)return r;let i=n(mn);for(let e of Object.keys(r))r[e]+=(i[e]-r[e])*t;return r}function xn(e){return e<0?0:e<hn.down?gn(e/hn.down):1-gn(Math.min(1,(e-hn.down)/hn.up))}var Sn=class{vrm;phase=0;now={leg:0,knee:0,arm:0,lean:0,bounce:0,crouch:0,sumo:0};t=0;blinkAt=2;blinkFrom=-1;mouth=0;wasJump=!1;jumpFrom=0;leap=0;jumpW=0;landAt=-10;lastJump=bn(1,0);asked=``;askedDef=null;askedAt=0;waiting=!1;playing=null;clip=null;clipT=0;fadeT=0;fadeLen=0;from=new Map;fromHips=new y;downW=0;thrustAt=-10;thrustHand=1;th=0;recoilAt=-10;recoilK=1;flip;hips0;hipsRest=new y;thighLen;shinLen;nodes=[];clipOnly=[];constructor(e){this.vrm=e,this.flip=e.meta?.metaVersion===`0`?-1:1;let t=this.bone(`hips`);this.hips0=t?.position.y??0,t&&this.hipsRest.copy(t.position),this.thighLen=this.bone(`leftLowerLeg`)?.position.length()||.4,this.shinLen=this.bone(`leftFoot`)?.position.length()||.4;for(let e of new Set([...Qt,...Ft])){let t=this.bone(e);t&&(this.nodes.push([e,t]),this.from.set(e,new U),$t.includes(e)&&this.clipOnly.push(t))}}bone(e){return this.vrm.humanoid?.getNormalizedBoneNode(e)??null}set(e,t,n,r){let i=this.bone(e);i&&i.rotation.set(t*this.flip,n,r*this.flip)}get posing(){return this.downW}thrust(){let e=this.t-this.thrustAt;this.thrustAt=e<Z.wind+Z.out+.25?this.t-Z.wind*.6:this.t,this.thrustHand=-this.thrustHand}recoil(e=1){this.recoilAt=this.t,this.recoilK=e}play(e,t){let n=e=>!!e&&e.body!==`stand`;this.fadeLen=n(e)===n(this.playing)?en:tn,this.fadeT=0;for(let[e,t]of this.nodes)this.from.get(e).copy(t.quaternion);this.fromHips.copy(this.bone(`hips`)?.position??this.hipsRest),this.playing=e,this.clip=t,this.clipT=0}ask(e,t){let n=kt(e),r=n?`${n.id}@${t??``}`:``;if(r!==this.asked){if(this.asked=r,this.askedDef=n,this.askedAt=t??0,!n){this.playing&&this.play(null,null);return}this.waiting=!0}if(!this.waiting||!this.askedDef)return;let i=Ht(this.askedDef.id);i?(this.waiting=!1,this.play(this.askedDef,i)):Ut(this.askedDef.id)&&(this.waiting=!1,this.playing&&this.play(null,null))}playClip(e){for(let e of this.clipOnly)e.quaternion.identity();let t=this.bone(`hips`);t&&(t.position.x=this.hipsRest.x,t.position.z=this.hipsRest.z);let n=this.playing,r=this.clip;if(n&&r){this.clipT+=e;let i=r.duration,a=At(n,this.clipT,i,this.askedAt,Date.now(),n.hold?Nt(r):void 0),o=Math.min(r.frames-1,a*30),s=Math.floor(o),c=Math.min(s+1,r.frames-1),l=o-s;for(let[e,t]of r.bones){let n=this.bone(e);if(!n)continue;let r=t;U.slerpFlat(_n,0,r,s*4,r,c*4,l),n.quaternion.set(_n[0]*this.flip,_n[1],_n[2]*this.flip,_n[3])}let u=r.hips;if(t&&u){let e=e=>u[s*3+e]+(u[c*3+e]-u[s*3+e])*l,i=this.hips0,a=n.body===`seat`?e(1)-r.hips0+nn:e(1);t.position.set(this.hipsRest.x+e(0)*i*this.flip,a*i,this.hipsRest.z+e(2)*i*this.flip)}}if(this.fadeT<this.fadeLen){this.fadeT+=e;let n=gn(Math.min(1,this.fadeT/this.fadeLen));for(let[e,t]of this.nodes)vn.copy(t.quaternion),t.quaternion.copy(this.from.get(e)).slerp(vn,n);t&&(yn.copy(t.position),t.position.lerpVectors(this.fromHips,yn,n))}}update(e,t,n,r,i){this.t+=e,this.ask(t,i);let a=t===`jump`;a&&!this.wasJump&&(this.jumpFrom=this.t,this.leap=Math.min(1,Math.max(0,(this.now.leg-an.walk.leg)/(an.run.leg-an.walk.leg)))),!a&&this.wasJump&&(this.landAt=this.t),this.wasJump=a;let o=1-Math.exp(-e*10),s=!!this.askedDef||!!this.playing;if(this.downW+=((this.playing&&this.askedDef&&this.playing.body!==`stand`?1:0)-this.downW)*(1-Math.exp(-e*rn)),a)this.now.crouch-=this.now.crouch*o;else{let r=s||!(t in an)?`idle`:t,i=an[r];for(let e of Object.keys(i))this.now[e]+=(i[e]-this.now[e])*o;this.phase+=n*on[r]*Math.PI*2*e}this.jumpW+=(+!!a-this.jumpW)*(1-Math.exp(-e*(a?30:16))),a&&(this.lastJump=bn((this.t-this.jumpFrom)/qe,this.leap));let c=this.lastJump,l=this.jumpW,u=(e,t)=>e+(t-e)*l,d=xn(this.t-this.landAt),f=this.now,p=Math.sin(this.phase),m=Math.sin(this.t*1.6)*.02,h=Math.max(0,Math.sin(this.phase+Math.PI/2))*f.knee,g=Math.max(0,Math.sin(this.phase-Math.PI/2))*f.knee,_=hn.thigh*d,v=hn.knee*d,y=f.crouch,b=f.sumo;this.th+=(ln(this.t-this.thrustAt)-this.th)*(1-Math.exp(-e*40));let x=this.th*b,S=un(this.t-this.recoilAt)*this.recoilK*b,C=Math.sin(this.t*cn.rate)*b*(1-Math.min(1,Math.abs(x))),w=this.thrustHand>0?x:-x*X.other,T=this.thrustHand>0?-x*X.other:x,E=u(-p*f.leg,c.thighL)-_-y*fn.thigh-b*Y.thigh,D=u(p*f.leg,c.thighR)-_-y*fn.thigh-b*Y.thigh,O=u(h+.05,c.kneeL)+v+y*fn.knee+b*Y.knee,ee=u(g+.05,c.kneeR)+v+y*fn.knee+b*Y.knee;this.set(`leftUpperLeg`,E,0,b*Y.spread),this.set(`rightUpperLeg`,D,0,-b*Y.spread),this.set(`leftLowerLeg`,O,0,0),this.set(`rightLowerLeg`,ee,0,0);let te=b*(Y.thigh-Y.knee);this.set(`leftFoot`,u(0,c.footL)+_-v-y*fn.foot+te,0,-b*Y.spread),this.set(`rightFoot`,u(0,c.footR)+_-v-y*fn.foot+te,0,b*Y.spread);let k=dn-u(0,c.armUp)-d*.35-y*.15-b*(dn-Y.armDown)-S*sn.arm,A=k-Math.max(0,w)*X.raise,ne=k-Math.max(0,T)*X.raise;this.set(`leftUpperArm`,u(p*f.arm,c.armL)-d*.25-y*.35-b*Y.armFwd-w*X.arm,0,-A+m*.5),this.set(`rightUpperArm`,u(-p*f.arm,c.armR)-d*.25-y*.35-b*Y.armFwd-T*X.arm,0,ne-m*.5);let j=u(.18+f.arm*.7,c.elbow)+d*.3+y*.3+b*Y.elbow;this.set(`leftLowerArm`,0,-Math.max(.05,j-Math.max(0,w)*X.elbow),0),this.set(`rightLowerArm`,0,Math.max(.05,j-Math.max(0,T)*X.elbow),0);let M=1-l,N=f.lean+y*fn.lean+b*Y.lean+x*X.lean-S*sn.lean,P=-(w-T)*.12;this.set(`spine`,u(N,c.spine)+m+d*.3,-p*f.arm*.15*M+P,-C*cn.spine),this.set(`chest`,m*.5,-p*f.arm*.1*M+P*.6,0),this.set(`neck`,u(-N*.6,c.neck)-d*.2-b*(Y.neck-Y.lean*.6)-S*sn.neck,0,0),this.set(`hips`,0,0,0);let re=this.bone(`hips`);if(re){let e=this.thighLen*(1-Math.cos(_))+this.shinLen*(1-Math.cos(v-_)),t=b*(this.thighLen+this.shinLen-Math.cos(Y.spread)*(this.thighLen*Math.cos(Y.thigh)+this.shinLen*Math.cos(Y.knee-Y.thigh)));re.position.y=this.hips0*(1-y*fn.drop)+(-Math.abs(Math.cos(this.phase))*f.bounce*2+f.bounce)*(1-l)-e-t+x*X.hips}this.playClip(e);let ie=this.vrm.expressionManager;if(ie){this.t>this.blinkAt&&(this.blinkFrom=this.t,this.blinkAt=this.t+2+Math.random()*3);let t=this.t-this.blinkFrom;ie.setValue(`blink`,t<.15?1-Math.abs(t-.075)/.075:0),this.mouth+=((r?.35+.35*Math.abs(Math.sin(this.t*14)):0)-this.mouth)*(1-Math.exp(-e*18)),ie.setValue(`aa`,this.mouth)}}},Cn=14269582,wn=12886387,Tn=13481340,En=16250351;function Dn(){let e=new m;e.position.set(G.x,0,G.z);let t=[],r=[],i=(i,a,o,s,c,l)=>{let u=new C({color:a}),d=new w({color:a,roughness:o,metalness:0});r.push(i,u,d);let f=new n(i,u);return f.position.set(s,c,l),e.add(f),t.push({mesh:f,plain:u,real:d}),f};i(new a(G.top,G.top+.35,G.h,48),wn,.95,0,G.h/2,0);let o=new j(G.top,48);o.rotateX(-Math.PI/2),i(o,Cn,.9,0,G.h+.002,0);let s=new ye(G.ring+.07,.07,8,64);s.rotateX(-Math.PI/2),i(s,Tn,.85,0,G.h+.03,0);for(let t of He){let a=We(t),o=a.x-G.x,s=new k(.07,.8);s.rotateX(-Math.PI/2),i(s,En,.6,o*.55,G.h+.004,0);let c=new h(.34,.42,32);c.rotateX(-Math.PI/2);let l=new n(c,new B({color:16769162,transparent:!0,opacity:.55,depthWrite:!1}));r.push(c,l.material),l.position.set(o,G.h+.006,a.z-G.z),e.add(l)}return{group:e,parts:t,owned:r}}var On=`dcneo-space`,kn=`key`,An=`avatars`,jn=`meta`;function Mn(){return new Promise((e,t)=>{let n=indexedDB.open(On,1);n.onupgradeneeded=()=>{let e=n.result;e.objectStoreNames.contains(kn)||e.createObjectStore(kn),e.objectStoreNames.contains(An)||e.createObjectStore(An,{keyPath:`h`}),e.objectStoreNames.contains(jn)||e.createObjectStore(jn,{keyPath:`h`})},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)})}async function Nn(e,t,n){let r=await Mn();try{return await new Promise((i,a)=>{let o=r.transaction([e],t),s=n(o.objectStore(e));o.oncomplete=()=>i(s?s.result:void 0),o.onerror=()=>a(o.error),o.onabort=()=>a(o.error)})}finally{r.close()}}var Pn=null;function Fn(){return Pn??=(async()=>{let e=await Nn(kn,`readonly`,e=>e.get(`k`));if(e)return e;let t=await crypto.subtle.generateKey({name:`AES-GCM`,length:256},!1,[`encrypt`,`decrypt`]);await Nn(kn,`readwrite`,e=>e.add(t,`k`)).catch(()=>{});let n=await Nn(kn,`readonly`,e=>e.get(`k`));if(!n)throw Error(`no key`);return n})().catch(e=>{throw Pn=null,e}),Pn}async function In(e){try{let t=await Nn(An,`readonly`,t=>t.get(e));if(!t)return null;try{let n=await crypto.subtle.decrypt({name:`AES-GCM`,iv:t.iv},await Fn(),t.data);return Nn(jn,`readwrite`,n=>void n.put({h:e,size:t.data.byteLength,used:Date.now()})).catch(()=>{}),{k:t.k,data:n}}catch{return await Ln(e).catch(()=>{}),null}}catch{return null}}async function Ln(e){await Nn(An,`readwrite`,t=>void t.delete(e)),await Nn(jn,`readwrite`,t=>void t.delete(e))}var Rn=`space-perf`,zn=33.4,Bn=6e4,Vn=1e3;function Hn(){try{return localStorage.getItem(Rn)===`legacy`}catch{return!1}}function Un(e=200){return new Promise(t=>{let n=!1,r=()=>{n||(n=!0,clearTimeout(i),t())},i=setTimeout(r,e);requestAnimationFrame(()=>setTimeout(r,0))})}function Wn(e,t){return e.length?e[Math.min(e.length-1,Math.floor(t*e.length))]:0}function Gn(e){let t=[...e].sort((e,t)=>e-t);return{p50:Wn(t,.5),p95:Wn(t,.95),p99:Wn(t,.99),max:t.length?t[t.length-1]:0}}var Kn=1e3;function qn(e){return Math.max(zn,e*2)}var Q=e=>Math.round(e*10)/10,Jn=class{mode;gaps=[];work=[];calls=0;tris=0;last=0;since=performance.now();watches=new Set;hitches=0;limits=null;constructor(e){this.mode=e}frame(e,t,n,r,i=0){let a=this.last?e-this.last:0;if(!(a>Kn)&&a>0){let e=qn(i);this.limits=this.limits?[Math.min(this.limits[0],e),Math.max(this.limits[1],e)]:[e,e],this.gaps.push(a),a>e&&this.hitches++;for(let t of this.watches)a>t.worst&&(t.worst=a),a>e&&t.hitches++,t.limit=Math.max(t.limit,e)}for(let t of this.watches)t.shownAt!==null&&e-t.shownAt>Vn&&this.endWatch(t,e);this.last=e,this.work.push(t),this.calls+=n.calls,this.tris+=n.triangles,e-this.since>=Bn&&this.summary(e,n,r)}watch(e){let t={label:e,start:performance.now(),shownAt:null,worst:0,hitches:0,limit:zn,steps:{}};return this.watches.add(t),{steps:t.steps,shown:()=>{t.steps.total=performance.now()-t.start,t.shownAt=performance.now()},failed:()=>this.watches.delete(t)}}endWatch(e,t){this.watches.delete(e);let n=Object.entries(e.steps).map(([e,t])=>`${e} ${Math.round(t)}`).join(` `);console.info(`[space] avatar shown (${e.label}, ${this.mode}): ${n} ms; worst frame ${Q(e.worst)}ms, ${e.hitches} over ${Q(e.limit)}ms, till ${Math.round(t-e.start)}ms`)}summary(e,t,n){let r=Math.max(1,this.work.length),i=Gn(this.gaps),a=Gn(this.work),o=performance.memory,s=o?`${Math.round(o.usedJSHeapSize/1048576)}MB`:`-`,[c,l]=this.limits??[zn,zn],u=c===l?`${Q(c)}`:`${Q(c)}-${Q(l)}`;console.info(`[space] perf ${Math.round((e-this.since)/1e3)}s (${this.mode}) frames ${this.gaps.length} gap p50/p95/p99/max ${Q(i.p50)}/${Q(i.p95)}/${Q(i.p99)}/${Q(i.max)}ms over${u} ${this.hitches} work p50/p95/max ${Q(a.p50)}/${Q(a.p95)}/${Q(a.max)}ms draw calls ${Math.round(this.calls/r)} tris ${Math.round(this.tris/r)} programs ${t.programs} textures ${t.textures} geometries ${t.geometries} avatars ${n} heap ${s}`),this.gaps=[],this.hitches=0,this.limits=null,this.work=[],this.calls=0,this.tris=0,this.since=e}left(e){let t=performance.memory,n=t?`${Math.round(t.usedJSHeapSize/1048576)}MB`:`-`;console.info(`[space] left (${this.mode}): programs ${e.programs} textures ${e.textures} geometries ${e.geometries} heap ${n}`)}},Yn=`spaceFromUnitypackage`;async function Xn(e,t,n={},r=!1){let i=performance.now(),a=async e=>{n[e]=(n[e]??0)+performance.now()-i,r||await Un(),i=performance.now()},o;if(e){let{vrmFromUnityPackage:e}=await Pe(async()=>{let{vrmFromUnityPackage:e}=await import(`./vrc-import-CF0yhUNM.js`).then(e=>e.t);return{vrmFromUnityPackage:e}},__vite__mapDeps([2,0,1,3,4]),import.meta.url);o=await e(t),o.scene.userData[Yn]=!0,await a(`parse`)}else{let e=new Oe;e.register(e=>new we(e,{autoUpdateHumanBones:!0}));let n=await e.parseAsync(t,``),r=n.userData.vrm;if(!r)throw Error(`not a VRM`);await a(`parse`),Te.removeUnnecessaryVertices(n.scene),await a(`vertices`),Te.combineSkeletons(n.scene),Te.rotateVRM0(r),await a(`skeleton`),o=r}return await ke(o.scene).catch(()=>{}),await a(`textures`),Be(o.scene),$n(o.scene),n.materials=performance.now()-i,o}function Zn(e){let t=new Set;if(typeof ImageBitmap<`u`)for(let n of Fe(e.scene))n.image instanceof ImageBitmap&&t.add(n.image);Te.deepDispose(e.scene);for(let e of t)e.close()}var Qn=1;function $n(e,t=55){let n=1/Math.tan(o.degToRad(t)/2),r=new Set;return e.traverse(e=>{let t=e;if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material]){let t=e;t.isMToonMaterial&&!r.has(t)&&t.outlineWidthMode===Ee.ScreenCoordinates&&(r.add(t),t.outlineWidthFactor=t.outlineWidthFactor*Qn/n,t.outlineWidthMode=Ee.WorldCoordinates)}}),r.size}var er=30,tr={min:.3,max:30},nr={min:.05,max:50},rr=.008,ir=class{camera;eye;things=new Map;ray=new f;held=null;at=new y;turned=new U;moved=!1;nudged=!1;onHold=null;constructor(e,t=e){this.camera=e,this.eye=t,this.ray.far=er}get holding(){return this.held!==null}get heldThing(){return this.held}add(e,t={}){this.things.set(e,t)}remove(e){this.held===e&&this.drop(),this.things.delete(e)}aimed(e){if(this.things.size===0)return null;this.ray.setFromCamera(new z(e?.x??0,e?.y??0),this.camera);for(let e of this.ray.intersectObjects([...this.things.keys()],!0))for(let t=e.object;t;t=t.parent)if(this.things.has(t))return t;return null}grab(e){let t=e&&this.aimed(e)||this.aimed();if(!t)return!1;this.held=t,this.moved=this.nudged=!1,this.onHold?.(!0),this.eye.updateMatrixWorld(),t.updateMatrixWorld();let n=t.getWorldPosition(new y);this.at.copy(this.eye.worldToLocal(n));let r=this.eye.getWorldQuaternion(new U);return this.turned.copy(r.invert().multiply(t.getWorldQuaternion(new U))),this.things.get(t)?.onGrab?.(t),!0}drop(){let e=this.held;if(!e)return;this.held=null;let t=this.things.get(e);this.moved&&t?.onChange?.(e,!0),t?.onDrop?.(e),this.onHold?.(!1)}turn(e,t,n){if(this.held){if(n){let t=this.eye.getWorldQuaternion(new U),n=t.clone().multiply(this.turned);n.premultiply(new U().setFromAxisAngle(new y(0,1,0),e*rr)),this.turned.copy(t.invert().multiply(n))}else{let n=new U().setFromAxisAngle(new y(0,1,0),e*rr),r=new U().setFromAxisAngle(new y(1,0,0),t*rr);this.turned.premultiply(n.multiply(r))}this.nudged=!0}}square(){if(!this.held)return;this.eye.updateMatrixWorld();let e=this.eye.getWorldQuaternion(new U),t=e.clone().multiply(this.turned);this.turned.copy(e.invert().multiply(or(t))),this.nudged=!0}push(e){if(!this.held)return;let t=this.at.length();if(t<1e-6)return;let n=Math.min(tr.max,Math.max(tr.min,t*Math.exp(-e*.0015)));this.at.multiplyScalar(n/t),this.nudged=!0}resize(e){let t=this.held;if(!t)return;let n=Math.min(nr.max,Math.max(nr.min,t.scale.x*Math.exp(-e*.0015)));t.scale.setScalar(n),this.nudged=!0}follow(){let e=this.held;if(!e)return;if(!e.parent)return this.drop();this.eye.updateMatrixWorld();let t=this.eye.localToWorld(this.at.clone()),n=this.eye.getWorldQuaternion(new U).multiply(this.turned);e.parent.updateMatrixWorld();let r=e.parent.getWorldQuaternion(new U),i=e.parent.worldToLocal(t),a=r.invert().multiply(n),o=this.nudged||i.distanceToSquared(e.position)>1e-8||a.angleTo(e.quaternion)>1e-4;e.position.copy(i),e.quaternion.copy(a),e.updateMatrixWorld(!0),this.nudged=!1,o&&(this.moved=!0,this.things.get(e)?.onChange?.(e,!1))}dispose(){this.held=null,this.onHold=null,this.things.clear()}},ar=Math.PI/2;function or(e){let t=new _().setFromQuaternion(e,`YXZ`);return t.y=Math.round(t.y/ar)*ar,t.z=Math.round(t.z/ar)*ar,new U().setFromEuler(t)}var sr={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},cr=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},lr=new he(-1,1,1,-1,0,1),ur=new class extends F{constructor(){super(),this.setAttribute(`position`,new d([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new d([0,2,0,0,2,0],2))}},dr=class{constructor(e){this._mesh=new n(ur,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,lr)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},fr=class extends cr{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof H?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=T.clone(e.uniforms),this.material=new H({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new dr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},pr=class extends cr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},mr=class extends cr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},hr=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new z);this._width=n.width,this._height=n.height,t=new p(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:A}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fr(sr),this.copyPass.material.blending=0,this.timer=new M}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}pr!==void 0&&(r instanceof pr?n=!0:r instanceof mr&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},gr=class extends cr{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new P}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},_r={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:`x`,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new z},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new V},cameraProjectionMatrixInverse:{value:new V},cameraWorldMatrix:{value:new V},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new y(-1,-1,-1)},sceneBoxMax:{value:new y(1,1,1)}},vertexShader:`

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
		}`},vr={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},yr={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function br(e=5){let n=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),r=xr(n),i=r.length,a=new Uint8Array(i*4);for(let e=0;e<i;++e){let t=r[e],n=2*Math.PI*t/i,o=new y(Math.cos(n),Math.sin(n),0).normalize();a[e*4]=(o.x*.5+.5)*255,a[e*4+1]=(o.y*.5+.5)*255,a[e*4+2]=127,a[e*4+3]=255}let o=new t(a,n,n);return o.wrapS=u,o.wrapT=u,o.needsUpdate=!0,o}function xr(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var Sr={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:Cr(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new z},cameraProjectionMatrixInverse:{value:new V},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Cr(e,t,n){let r=wr(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function wr(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new y(Math.cos(a),Math.sin(a),o))}return r}var Tr=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,ee=_-C+2*d,te=v-w+2*d,k=g-1+3*d,A=_-1+3*d,ne=v-1+3*d,j=c&255,M=l&255,N=u&255,P=this.perm[j+this.perm[M+this.perm[N]]]%12,re=this.perm[j+y+this.perm[M+b+this.perm[N+x]]]%12,ie=this.perm[j+S+this.perm[M+C+this.perm[N+w]]]%12,ae=this.perm[j+1+this.perm[M+1+this.perm[N+1]]]%12,F=.6-g*g-_*_-v*v;F<0?r=0:(F*=F,r=F*F*this._dot3(this.grad3[P],g,_,v));let I=.6-T*T-E*E-D*D;I<0?i=0:(I*=I,i=I*I*this._dot3(this.grad3[re],T,E,D));let L=.6-O*O-ee*ee-te*te;L<0?a=0:(L*=L,a=L*L*this._dot3(this.grad3[ie],O,ee,te));let R=.6-k*k-A*A-ne*ne;return R<0?o=0:(R*=R,o=R*R*this._dot3(this.grad3[ae],k,A,ne)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,ee=w>E?16:0,te=T>E?8:0,k=w>D?4:0,A=T>D?2:0,ne=+(E>D),j=O+ee+te+k+A+ne,M=+(a[j][0]>=3),N=+(a[j][1]>=3),P=+(a[j][2]>=3),re=+(a[j][3]>=3),ie=+(a[j][0]>=2),ae=+(a[j][1]>=2),F=+(a[j][2]>=2),I=+(a[j][3]>=2),L=+(a[j][0]>=1),R=+(a[j][1]>=1),oe=+(a[j][2]>=1),se=+(a[j][3]>=1),z=w-M+c,B=T-N+c,V=E-P+c,ce=D-re+c,le=w-ie+2*c,ue=T-ae+2*c,de=E-F+2*c,H=D-I+2*c,fe=w-L+3*c,pe=T-R+3*c,me=E-oe+3*c,he=D-se+3*c,ge=w-1+4*c,U=T-1+4*c,_e=E-1+4*c,ve=D-1+4*c,W=h&255,ye=g&255,be=_&255,xe=v&255,Se=o[W+o[ye+o[be+o[xe]]]]%32,Ce=o[W+M+o[ye+N+o[be+P+o[xe+re]]]]%32,we=o[W+ie+o[ye+ae+o[be+F+o[xe+I]]]]%32,Te=o[W+L+o[ye+R+o[be+oe+o[xe+se]]]]%32,Ee=o[W+1+o[ye+1+o[be+1+o[xe+1]]]]%32,De=.6-w*w-T*T-E*E-D*D;De<0?l=0:(De*=De,l=De*De*this._dot4(i[Se],w,T,E,D));let Oe=.6-z*z-B*B-V*V-ce*ce;Oe<0?u=0:(Oe*=Oe,u=Oe*Oe*this._dot4(i[Ce],z,B,V,ce));let ke=.6-le*le-ue*ue-de*de-H*H;ke<0?d=0:(ke*=ke,d=ke*ke*this._dot4(i[we],le,ue,de,H));let Ae=.6-fe*fe-pe*pe-me*me-he*he;Ae<0?f=0:(Ae*=Ae,f=Ae*Ae*this._dot4(i[Te],fe,pe,me,he));let je=.6-ge*ge-U*U-_e*_e-ve*ve;return je<0?p=0:(je*=je,p=je*je*this._dot4(i[Ee],ge,U,_e,ve)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},Er=class e extends cr{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=br(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new p(this.width,this.height,{type:A,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new H({defines:Object.assign({},_r.defines),uniforms:T.clone(_r.uniforms),vertexShader:_r.vertexShader,fragmentShader:_r.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new c,this.normalMaterial.blending=0,this.pdMaterial=new H({defines:Object.assign({},Sr.defines),uniforms:T.clone(Sr.uniforms),vertexShader:Sr.vertexShader,fragmentShader:Sr.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new H({defines:Object.assign({},vr.defines),uniforms:T.clone(vr.uniforms),vertexShader:vr.vertexShader,fragmentShader:vr.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new H({uniforms:T.clone(sr.uniforms),vertexShader:sr.vertexShader,fragmentShader:sr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new H({uniforms:T.clone(yr.uniforms),vertexShader:yr.vertexShader,fragmentShader:yr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new dr(null),this._originalClearColor=new P,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e===void 0?(this.depthTexture=new S,this.depthTexture.format=b,this.depthTexture.type=E,this.normalRenderTarget=new p(this.width,this.height,{minFilter:O,magFilter:O,type:A,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0):(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1);let n=+!!this.normalTexture,r=this.depthTexture===this.normalTexture?`w`:`x`;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=r,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=r,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Cr(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let n=new Tr,r=e*e*4,a=new Uint8Array(r);for(let t=0;t<e;t++)for(let r=0;r<e;r++){let i=t,o=r;a[(t*e+r)*4]=(n.noise(i,o)*.5+.5)*255,a[(t*e+r)*4+1]=(n.noise(i+e,o)*.5+.5)*255,a[(t*e+r)*4+2]=(n.noise(i,o+e)*.5+.5)*255,a[(t*e+r)*4+3]=(n.noise(i+e,o+e)*.5+.5)*255}let o=new t(a,e,e,ae,i);return o.wrapS=u,o.wrapT=u,o.needsUpdate=!0,o}};Er.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Dr={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new P(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},Or=class e extends cr{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new z(256,256):new z(e.x,e.y),this.clearColor=new P(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new p(i,a,{type:A,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new p(i,a,{type:A,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new p(i,a,{type:A,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Dr;this.highPassUniforms=T.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new H({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new z(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new y(1,1,1),new y(1,1,1),new y(1,1,1),new y(1,1,1),new y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=T.clone(sr.uniforms),this.blendMaterial=new H({uniforms:this.copyUniforms,vertexShader:sr.vertexShader,fragmentShader:sr.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new P,this._oldClearAlpha=1,this._basic=new B,this._fsQuad=new dr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new z(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new H({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new z(.5,.5)},direction:{value:new z(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new H({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Or.BlurDirectionX=new z(1,0),Or.BlurDirectionY=new z(0,1);var kr={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Ar=class extends cr{constructor(){super(),this.isOutputPass=!0,this.uniforms=T.clone(kr.uniforms),this.material=new D({name:kr.name,uniforms:this.uniforms,vertexShader:kr.vertexShader,fragmentShader:kr.fragmentShader}),this._fsQuad=new dr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},be.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},jr={map:4096,half:21,bias:-4e-4,normalBias:.025,radius:3},Mr={hemi:.15,sun:1.25,env:.25,probe:.5,exposure:.75,fog:1.8},Nr={strength:.2,radius:.4,threshold:1.3},Pr={strength:.06,radius:.15,threshold:3};function Fr(e,t,r){let i=new W(10,48,24),a=t.clone(),o=t.clone().lerp(new P(16777215),.25),s=r.clone(),c=i.attributes.position,l=new Float32Array(c.count*3),u=new P;for(let e=0;e<c.count;e++){let t=c.getY(e)/10;t>=0?u.copy(o).lerp(a,Math.min(1,t*1.6)):u.copy(o).lerp(s,Math.min(1,-t*4)),l.set([u.r,u.g,u.b],e*3)}i.setAttribute(`color`,new ve(l,3));let d=new B({vertexColors:!0,side:1}),f=new _e;f.add(new n(i,d));let p=new W(1.2,16,8),m=new B({color:new P(1.8,1.7,1.5)}),h=new n(p,m);h.position.set(-3,7,5),f.add(h);let g=new Ce(e),_=g.fromScene(f,.02);return g.dispose(),i.dispose(),d.dispose(),p.dispose(),m.dispose(),_.texture}var Ir=class{composer;gtao;bloom;constructor(e,t,n){let r=e.getDrawingBufferSize(new z),i=Math.max(1,r.x),a=Math.max(1,r.y),o=new p(i,a,{type:A,samples:4});this.composer=new hr(e,o),this.composer.addPass(new gr(t,n)),this.gtao=new Er(t,n,i,a),this.gtao.updateGtaoMaterial({radius:.35,distanceExponent:1,thickness:1,scale:1,samples:16}),this.gtao.blendIntensity=.45;let s=this.gtao,c=s._overrideVisibility.bind(this.gtao);s._overrideVisibility=()=>{c(),t.traverse(e=>{e.isSprite&&e.visible&&(e.visible=!1,s._visibilityCache.push(e))})},this.composer.addPass(this.gtao),this.bloom=new Or(new z(i,a),Nr.strength,Nr.radius,Nr.threshold),this.composer.addPass(this.bloom),this.composer.addPass(new Ar)}setBloom(e){this.bloom.strength=e.strength,this.bloom.radius=e.radius,this.bloom.threshold=e.threshold}setSize(e,t,n){this.composer.setPixelRatio(n),this.composer.setSize(Math.max(1,e),Math.max(1,t))}render(){this.composer.render()}dispose(){this.gtao.dispose(),this.bloom.dispose(),this.composer.dispose()}},Lr=class{static fromCubeTexture(e){let t=0,n=new y,r=new y,i=new P,a=[0,0,0,0,0,0,0,0,0],o=new I,s=o.coefficients;for(let o=0;o<6;o++){let c=e.image[o],l=c.width,u=c.height,d=document.createElement(`canvas`);d.width=l,d.height=u;let f=d.getContext(`2d`);f.drawImage(c,0,0,l,u);let p=f.getImageData(0,0,l,u),m=p.data,h=p.width,g=2/h;for(let c=0,l=m.length;c<l;c+=4){i.setRGB(m[c]/255,m[c+1]/255,m[c+2]/255),Rr(i,e.colorSpace);let l=c/4,u=-1+(l%h+.5)*g,d=1-(Math.floor(l/h)+.5)*g;switch(o){case 0:n.set(-1,d,-u);break;case 1:n.set(1,d,u);break;case 2:n.set(-u,1,-d);break;case 3:n.set(-u,-1,d);break;case 4:n.set(-u,d,1);break;case 5:n.set(u,d,-1)}let f=n.lengthSq(),p=4/(Math.sqrt(f)*f);t+=p,r.copy(n).normalize(),I.getBasisAt(r,a);for(let e=0;e<9;e++)s[e].x+=a[e]*i.r*p,s[e].y+=a[e]*i.g*p,s[e].z+=a[e]*i.b*p}}let c=4*Math.PI/t;for(let e=0;e<9;e++)s[e].x*=c,s[e].y*=c,s[e].z*=c;return new L(o)}static async fromCubeRenderTarget(e,t){let n=e.coordinateSystem===2e3?-1:1,r=0,i=new y,a=new y,o=new P,s=[0,0,0,0,0,0,0,0,0],c=new I,l=c.coefficients,u=t.texture.type,d=t.width,f;e.isWebGLRenderer&&(f=u===1015?new Float32Array(d*d*4):u===1016?new Uint16Array(d*d*4):new Uint8Array(d*d*4));for(let c=0;c<6;c++){e.isWebGLRenderer?await e.readRenderTargetPixelsAsync(t,0,0,d,d,f,c):f=await e.readRenderTargetPixelsAsync(t,0,0,d,d,0,c);let p=2/d;for(let e=0,m=f.length;e<m;e+=4){let m,h,g;u===1015?(m=f[e],h=f[e+1],g=f[e+2]):u===1016?(m=se.fromHalfFloat(f[e]),h=se.fromHalfFloat(f[e+1]),g=se.fromHalfFloat(f[e+2])):(m=f[e]/255,h=f[e+1]/255,g=f[e+2]/255),o.setRGB(m,h,g),Rr(o,t.texture.colorSpace);let _=e/4,v=(1-(_%d+.5)*p)*n,y=1-(Math.floor(_/d)+.5)*p;switch(c){case 0:i.set(-1*n,y,v*n);break;case 1:i.set(1*n,y,-v*n);break;case 2:i.set(v,1,-y);break;case 3:i.set(v,-1,y);break;case 4:i.set(v,y,1);break;case 5:i.set(-v,y,-1)}let b=i.lengthSq(),x=4/(Math.sqrt(b)*b);r+=x,a.copy(i).normalize(),I.getBasisAt(a,s);for(let e=0;e<9;e++)l[e].x+=s[e]*o.r*x,l[e].y+=s[e]*o.g*x,l[e].z+=s[e]*o.b*x}}let p=4*Math.PI/r;for(let e=0;e<9;e++)l[e].x*=p,l[e].y*=p,l[e].z*=p;return new L(c)}};function Rr(t,n){switch(n){case e:t.convertSRGBToLinear();break;case re:case``:break;default:console.warn(`WARNING: LightProbeGenerator convertColorToLinear() encountered an unsupported color space.`)}return t}var zr={texels:112,rays:40,reach:6};function Br(e,t,n,r,i,a,o,s){let c=s,l=-1,u=0;for(let s=0;s<e.length;s++){let d=e[s],f=0,p=c,m=0,h=!1;for(let e=0;e<3&&!h;e++){let s=e===0?t-d.x:e===1?n-d.y:r-d.z,c=e===0?i:e===1?a:o,l=e===0?d.hx:e===1?d.hy:d.hz;if(Math.abs(c)<1e-9){(s<-l||s>l)&&(h=!0);continue}let u=(-l-s)/c,g=(l-s)/c;if(u>g){let e=u;u=g,g=e}u>f&&(f=u,m=e),g<p&&(p=g),f>p&&(h=!0)}!h&&f>1e-4&&f<c&&(c=f,l=s,u=m)}return[l,c,u]}var Vr=new Map;function Hr(e,n,r){let a=JSON.stringify([e,n,r]),o=Vr.get(a);if(o)return o;let s=zr.texels,c=zr.rays,l=new Uint8Array(s*s*4),u=new Uint16Array(s*s*4),d=se.toHalfFloat,f=n.map(e=>new P(e.color)),p=[],m=Math.ceil(Math.sqrt(c));for(let e=0;e<m;e++)for(let t=0;t<m;t++){let n=(e+.5)/m,r=(t+.5)/m,i=Math.sqrt(n),a=2*Math.PI*r+.37*e;p.push([i*Math.cos(a),Math.sqrt(Math.max(0,1-n)),i*Math.sin(a)])}for(let t=0;t<s;t++){let i=(t+.5)/s,a=e/2-e*i;for(let i=0;i<s;i++){let o=-e/2+e*((i+.5)/s),c=0,m=0,h=0,g=0;for(let[e,t,r]of p){let[i,,s]=Br(n,o,.002,a,e,t,r,zr.reach);if(i<0){c++;continue}let l=s===1?1:.55,u=f[i];m+=u.r*l,h+=u.g*l,g+=u.b*l}let _=c/p.length,v=(t*s+i)*4,y=Math.max(.2,_);l[v]=l[v+1]=l[v+2]=Math.round(y*255),l[v+3]=255;let b=r/p.length/y;u[v]=d(m*b),u[v+1]=d(h*b),u[v+2]=d(g*b),u[v+3]=d(1)}}let h=e=>{let n=new t(e,s,s,ae,e instanceof Uint16Array?A:i);return n.magFilter=N,n.minFilter=N,n.colorSpace=``,n.needsUpdate=!0,n},g={ao:h(l),light:h(u)};return Vr.set(a,g),g}function Ur(e,t,n){let r=e.attributes.position,i=e.attributes.normal,a=new Float32Array(r.count*3),o=new P;for(let e=0;e<r.count;e++){let s=t/2+r.getY(e),c=i.getY(e);if(c>.5)o.setRGB(1,1,1);else if(c<-.5)o.setRGB(.3,.3,.3);else{let e=Math.exp(-s/.22);o.setRGB(1,1,1).lerp(n,e*.25).multiplyScalar(1-.38*e)}a.set([o.r,o.g,o.b],e*3)}e.setAttribute(`color`,new ve(a,3))}var $={across:3,half:9,y:1,cube:32},Wr=class{probe;sh=[];done=!1;gone=!1;constructor(e){this.probe=e}get ready(){return this.done}async make(e,t,n){let i=new Se($.cube,{type:A}),a=new r(.05,80,i);t.add(a);let o=$.across;try{for(let r=0;r<o;r++)for(let s=0;s<o;s++){if(this.gone)return;a.position.set(-$.half+2*$.half*s/(o-1),$.y,-$.half+2*$.half*r/(o-1)),a.updateMatrixWorld();let c=[];for(let e of t.children)e===a||e.isLight||n.has(e)||!e.visible||(e.visible=!1,c.push(e));let l=this.probe.intensity;this.probe.intensity=0;try{a.update(e,t)}finally{this.probe.intensity=l;for(let e of c)e.visible=!0}let u=await Lr.fromCubeRenderTarget(e,i);this.sh.push(u.sh)}this.done=!this.gone}finally{t.remove(a),i.dispose()}}at(e,t,n=1){if(!this.done)return;let r=$.across,i=o.clamp((e+$.half)/(2*$.half)*(r-1),0,r-1),a=o.clamp((t+$.half)/(2*$.half)*(r-1),0,r-1),s=Math.min(r-2,Math.floor(i)),c=Math.min(r-2,Math.floor(a)),l=i-s,u=a-c,d=this.probe.sh.coefficients;for(let e=0;e<9;e++)d[e].set(0,0,0);let f=(e,t,i)=>{let a=this.sh[t*r+e].coefficients;for(let e=0;e<9;e++)d[e].addScaledVector(a[e],i*n)};f(s,c,(1-l)*(1-u)),f(s+1,c,l*(1-u)),f(s,c+1,(1-l)*u),f(s+1,c+1,l*u)}dark(){for(let e of this.probe.sh.coefficients)e.set(0,0,0)}stop(){this.gone=!0,this.dark()}},Gr={min:15,max:100},Kr=1.45,qr=2.2,Jr=.08;function Yr(e,t,n,r,i,a){return{x:e,y:t,z:n,yaw:r,pitch:$r(i,-1.45,Kr),roll:0,fov:$r(a,Gr.min,Gr.max),vx:0,vy:0,vz:0}}function Xr(e){let t=Math.cos(e.pitch);return{x:Math.sin(e.yaw)*t,y:-Math.sin(e.pitch),z:Math.cos(e.yaw)*t}}function Zr(e,t,n,r=1){Number.isFinite(t)&&Number.isFinite(n)&&(e.yaw-=t*.005*r,e.pitch=$r(e.pitch+n*.004*r,-1.45,Kr))}function Qr(e,t,n,r,i){if(!(n>0))return;let a=Math.min(n,.1),o=qr*(t.fast?3:1),s=$r(t.f,-1,1),c=$r(t.r,-1,1),l=$r(t.u,-1,1),u=Math.sin(e.yaw),d=Math.cos(e.yaw),f=-d,p=u,m=u*s+f*c,h=d*s+p*c,g=Math.hypot(m,h);g>1&&(m/=g,h/=g);let _=1-Math.exp(-a*10);e.vx+=(m*o-e.vx)*_,e.vz+=(h*o-e.vz)*_,e.vy+=(l*o-e.vy)*_,e.x+=e.vx*a,e.y+=e.vy*a,e.z+=e.vz*a;let v=e.x-r.x,y=e.z-r.z,b=Math.hypot(v,y);b>22&&(e.x=r.x+v/b*22,e.z=r.z+y/b*22);let x=i(e.x,e.z)+Jr,S=r.y+14;e.y<x?(e.y=x,e.vy<0&&(e.vy=0)):e.y>S&&(e.y=S,e.vy>0&&(e.vy=0))}function $r(e,t,n){return Math.min(n,Math.max(t,e))}function ei(e){return Math.atan2(Math.sin(e),Math.cos(e))}function ti(e,t,n){if(!(n>0))return!1;let r=1-Math.exp(-Math.min(n,.1)*7);e.x+=(t.x-e.x)*r,e.y+=(t.y-e.y)*r,e.z+=(t.z-e.z)*r,e.yaw=ei(e.yaw+ei(t.yaw-e.yaw)*r);let i=Math.min(Kr,Math.max(-Kr,t.pitch));e.pitch+=(i-e.pitch)*r,e.roll+=(0-e.roll)*r,e.vx=e.vy=e.vz=0;let a=Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z)<.01&&Math.abs(ei(t.yaw-e.yaw))<.002&&Math.abs(i-e.pitch)<.002;return a&&(e.x=t.x,e.y=t.y,e.z=t.z,e.yaw=ei(t.yaw),e.pitch=i,e.roll=0),a}var ni=.9,ri=16/9,ii=1.45,ai=new ce(.17,.11,.09),oi=new a(.035,.04,.06,16).rotateX(Math.PI/2).translate(0,0,.075),si=new ce(.175,.025,.095).translate(0,.045,0),ci=new W(.012,8,6).translate(.06,.035,.047),li=class{group=new m;mats=[];frustum;face;tether;rec;fovShown=-1;at;t=0;constructor(e,t){this.at={...t};let r=new P(e),i=e=>(this.mats.push(e),e),a=i(new B({color:2303533})),o=i(new B({color:855828})),s=i(new B({color:r})),c=i(new B({color:16726843})),l=i(new de({color:r,transparent:!0,opacity:.85,depthWrite:!1})),u=i(new B({color:r,transparent:!0,opacity:.12,side:2,depthWrite:!1})),f=i(new de({color:r,transparent:!0,opacity:.35,depthWrite:!1})),p=new m;p.add(new n(ai,a),new n(oi,o),new n(si,s)),this.rec=new n(ci,c),p.add(this.rec),this.frustum=new R(new F,l),this.frustum.geometry.setAttribute(`position`,new d(new Float32Array(48),3)),this.face=new n(new k(1,1),u),p.add(this.frustum,this.face),this.group.add(p),this.tether=new me(new F,f),this.tether.geometry.setAttribute(`position`,new d(new Float32Array(6),3)),this.tether.frustumCulled=!1,this.group.add(this.tether),this.group.userData.photoHide=!0,this.place()}shapeFrustum(e){if(Math.abs(e-this.fovShown)<.2)return;this.fovShown=e;let t=Math.tan(e*Math.PI/360)*ni,n=t*ri,r=[0,0,.1],i=[[n,t,ni],[-n,t,ni],[-n,-t,ni],[n,-t,ni]],a=[];for(let e=0;e<4;e++){let t=i[e],n=i[(e+1)%4];a.push(...r,...t,...t,...n)}let o=this.frustum.geometry.getAttribute(`position`);o.set(a),o.needsUpdate=!0,this.frustum.geometry.computeBoundingSphere(),this.face.position.set(0,0,ni),this.face.scale.set(n*2,t*2,1)}follow(e,t,n){let r=1-Math.exp(-e*12),i=this.at;if(i.x+=(t.x-i.x)*r,i.y+=(t.y-i.y)*r,i.z+=(t.z-i.z)*r,i.yaw+=ui(i.yaw,t.yaw)*r,i.pitch+=(t.pitch-i.pitch)*r,i.roll=(i.roll??0)+((t.roll??0)-(i.roll??0))*r,i.fov+=(t.fov-i.fov)*r,this.place(),this.t+=e,this.rec.visible=this.t%1.2<.8,this.tether.visible=!!n,n){let e=this.tether.geometry.getAttribute(`position`);e.setXYZ(0,i.x,i.y,i.z),e.setXYZ(1,n.x,n.y,n.z),e.needsUpdate=!0}}place(){let e=this.at,t=this.group.children[0],n=Xr({...e,roll:e.roll??0,vx:0,vy:0,vz:0});t.position.set(e.x,e.y,e.z),t.up.set(0,1,0),t.lookAt(e.x+n.x,e.y+n.y,e.z+n.z),e.roll&&t.rotateZ(e.roll),this.shapeFrustum(e.fov)}dispose(){this.frustum.geometry.dispose(),this.face.geometry.dispose(),this.tether.geometry.dispose();for(let e of this.mats)e.dispose()}};function ui(e,t){let n=(t-e)%(Math.PI*2);return n>Math.PI?n-=Math.PI*2:n<-Math.PI&&(n+=Math.PI*2),n}var di=class{scene;cams=new Map;head=new y;constructor(e){this.scene=e}sync(e,t,n){let r=null;for(let i of t){if(!i.cam)continue;(r??=new Set).add(i.id);let t=this.cams.get(i.id);t||(t=new li(i.color,i.cam),this.cams.set(i.id,t),this.scene.add(t.group));let a=n(i.id);t.follow(e,i.cam,a?this.head.set(a.at.x,a.at.y+ii*a.s,a.at.z):null)}if(this.cams.size!==(r?.size??0))for(let[e,t]of this.cams)r?.has(e)||(this.scene.remove(t.group),t.dispose(),this.cams.delete(e))}dispose(){for(let e of this.cams.values())this.scene.remove(e.group),e.dispose();this.cams.clear()}},fi={k:1.3,m:.3},pi=6;function mi(e,t){let n=t||!!e.userData.spaceFromUnitypackage;e.traverse(e=>{let t=e;if(n||!t.isMesh||!t.geometry?.attributes?.position){e.frustumCulled=!1;return}let r=t.geometry;r.boundingSphere||r.computeBoundingSphere();let i=r.boundingSphere;if(!i||!Number.isFinite(i.radius)||i.radius<=0){e.frustumCulled=!1;return}let a=i.clone();a.radius=a.radius*fi.k+fi.m,t.isSkinnedMesh?t.boundingSphere=a:r.boundingSphere=a,e.frustumCulled=!0})}var hi=-13.85,gi=1.8,_i=3.6,vi=2.4,yi=[{id:`low`,label:`低`,width:512},{id:`mid`,label:`中`,width:1024},{id:`high`,label:`高`,width:2048}],bi=`space-mirror-quality`;function xi(){let e=localStorage.getItem(bi);return yi.some(t=>t.id===e)?e:`mid`}function Si(e){localStorage.setItem(bi,e)}function Ci(e){let t=yi.find(t=>t.id===e)?.width??1024;return[t,Math.round(t*vi/_i)]}var wi={start:3.4,min:1.4,max:9},Ti={start:.22,min:-.35,max:1.2},Ei=100,Di={stiff:160,damp:12.6},Oi={right:.6,up:1.4,back:1.6};function ki(e,t=new y){let n=Math.sin(e),r=Math.cos(e);return t.set(-r*Oi.right-n*Oi.back,Oi.up,n*Oi.right-r*Oi.back).setLength(10)}var Ai={start:.05,min:-1.35,max:1.35},ji=.32;function Mi(){return Math.min(window.devicePixelRatio||1,1.5)}var Ni={start:30,min:6,max:48},Pi={start:.95,min:.2,max:1.52},Fi=.07,Ii=new P(`#ff7a1f`),Li=class{fight=null;camera;yaw=Math.PI;firstPerson=!1;lookSpeed=1;pitch=Ti.start;dist=wi.start;wheelPast=0;myScale=1;holder;eyeRig=new fe;lastTarget=new y;spring={s:0,v:0,off:new y,turn:new U};heldView=!1;renderer;scene=new _e;sun=new s(16777215,1.6);hemi=new te(16777215,9080729,1.6);probe=new L;probes=null;still=new Set;giBoxes=[];floorReal=null;plainLight=null;worldDef=Ye(void 0);roomParts=[];other=null;roomLook=null;me=new m;vrm=null;vrmMotion=null;myWear=null;myWearNow=void 0;myFace=void 0;myMark=void 0;myFigure=null;mySaid=null;eye=1.35;baseEye=1.35;crouch=0;poseEye=1;figures=new Map;disposables=[];loads=Promise.resolve();disposed=!1;mirror=null;mirrorQuality;light=!1;mirrorSkip=0;god;legacy=Hn();perf=new Jn(this.legacy?`legacy`:`prepared`);warm=null;look=`plain`;post=null;env=null;dual=[];shadeCount=0;size={w:1,h:1};eyeTarget=new y;headAt=new y;springTurn=new U;seenPeers=new Set;free=null;freeGoal=null;photoGaze=!1;photoHost=null;peerCams=new di(this.scene);feetAt={at:new y,s:1};constructor(t,n,r=`mid`,i={}){this.mirrorQuality=r,this.god=!!i.god,this.god&&(this.pitch=Pi.start,this.dist=Ni.start,this.yaw=0),this.renderer=new xe({canvas:t,antialias:!0,powerPreference:`high-performance`,alpha:!0}),this.renderer.setClearColor(0,1),this.renderer.setPixelRatio(Mi()),this.renderer.outputColorSpace=e,this.renderer.info.autoReset=!1,this.camera=new g(55,1,.05,200);let a=new P(12572912);this.scene.background=a,this.scene.fog=this.god?new ee(a,60,120):new ee(a,18,48),this.scene.add(this.hemi),this.scene.add(this.probe),ki(this.yaw,this.sun.position),this.scene.add(this.sun);let o=this.scene.children.length;this.build(),this.roomParts=this.scene.children.slice(o);for(let e of this.roomParts)e!==this.mirror&&this.still.add(e);this.god||this.scene.add(this.me),this.myFigure=new Ri(n,null),this.me.add(this.myFigure.group),this.holder=new ir(this.camera,this.eyeRig),this.holder.onHold=e=>this.holdView(e),this.scene.onBeforeRender=(e,t,n)=>{n===this.camera&&this.holder.follow()};let s=this.sun.shadow.camera;s.left=s.bottom=-jr.half,s.right=s.top=jr.half,s.near=-40,s.far=40,s.updateProjectionMatrix(),this.sun.shadow.mapSize.set(jr.map,jr.map),this.sun.shadow.bias=jr.bias,this.sun.shadow.normalBias=jr.normalBias,this.sun.shadow.radius=jr.radius,i.world&&this.setWorld(i.world),i.look&&this.setLook(i.look)}get ground(){return this.worldDef.ground}setWorld(e){let t=Ye(e);if(t===this.worldDef)return;this.other&&=(this.scene.remove(this.other.group),this.other.dispose(),null),this.balanceLight(!1);let n=this.scene.fog,r=this.scene.background;if(!this.worldDef.look){let e={sky:r.getHex(),fog:{color:n.color.getHex(),near:n.near,far:n.far},hemi:{sky:this.hemi.color.getHex(),ground:this.hemi.groundColor.getHex(),intensity:this.hemi.intensity},sun:{color:this.sun.color.getHex(),intensity:this.sun.intensity}};this.roomLook={look:e,mirror:this.mirror?.position.clone()??null}}this.worldDef=t;let i=t.look?.(this.god)??this.roomLook?.look;i&&(r.setHex(i.sky),n.color.setHex(i.fog.color),n.near=i.fog.near,n.far=i.fog.far,this.hemi.color.setHex(i.hemi.sky),this.hemi.groundColor.setHex(i.hemi.ground),this.hemi.intensity=i.hemi.intensity,this.sun.color.setHex(i.sun.color),this.sun.intensity=i.sun.intensity);let a=!t.build;for(let e of this.roomParts)e.visible=a;if(this.mirror){let e=a?this.roomLook?.mirror:t.mirror;this.mirror.visible=a||!!t.mirror,e&&this.mirror.position.set(e.x,e.y,e.z)}t.build&&(this.other=t.build(this.renderer),this.scene.add(this.other.group)),this.realLight()}realLight(){let e=this.look===`real`&&!this.other;this.sun.castShadow=e,this.scene.environment=e?this.env:null,this.balanceLight(e),this.post?.setBloom(this.other?Nr:Pr),e?this.bakeGi():this.probes?.ready?this.probes.dark():(this.probes?.stop(),this.probes=null),this.shade()}build(){let t=document.createElement(`canvas`);t.width=t.height=64;let r=t.getContext(`2d`);r.fillStyle=`#e9ecef`,r.fillRect(0,0,64,64),r.fillStyle=`#dde2e7`,r.fillRect(0,0,32,32),r.fillRect(32,32,32,32);let i=new le(t);i.wrapS=i.wrapT=u,i.repeat.set(14,14),i.magFilter=O,i.colorSpace=e;let a=this.keep(new n(new k(28,28),new C({map:i})));this.floorReal=new w({map:i,roughness:.32,metalness:0}),this.twin(a,this.floorReal),a.rotation.x=-Math.PI/2,this.scene.add(a);let o=this.keep(new n(new k(200,200),new C({color:13227716})));this.twin(o,new w({color:13227716,roughness:.95,metalness:0})),o.rotation.x=-Math.PI/2,o.position.y=-.01,this.scene.add(o);let s=new C({color:12174028}),c=new w({color:12174028,roughness:.4,metalness:.6});this.disposables.push(c);for(let[e,t,r,i]of[[0,-14,28,.15],[0,14,28,.15],[-14,0,.15,28],[14,0,.15,28]]){let a=this.keep(new n(new ce(r,.5,i),s));a.position.set(e,.25,t),this.giBoxes.push({x:e,y:.25,z:t,hx:r/2,hy:.25,hz:i/2,color:12174028}),this.dual.push({mesh:a,plain:s,real:c}),this.scene.add(a)}for(let[e,t,r,i,a]of[[-6,5,1.2,.45,15906976],[7,3,1.6,.3,11063526],[5,-6,1,1,12826088],[-7,-5,2.4,.6,12116144],[0,9,3,.25,15981979]]){let o=new ce(r,i,r,1,Math.max(2,Math.ceil(i/.08)),1);Ur(o,i,new P(14936043));let s=this.keep(new n(o,new C({color:a})));this.twin(s,new v({color:a,vertexColors:!0,roughness:.25,metalness:0,clearcoat:.6,clearcoatRoughness:.15})),s.position.set(e,i/2,t),this.giBoxes.push({x:e,y:i/2,z:t,hx:r/2,hy:i/2,hz:r/2,color:a}),this.scene.add(s)}let l=Ge(Je);this.scene.add(l.group),this.dual.push(...l.parts),this.disposables.push(...l.owned);let d=Dn();this.scene.add(d.group),this.dual.push(...d.parts),this.disposables.push(...d.owned),this.giBoxes.push({x:G.x,y:G.h/2,z:G.z,hx:G.top*.9,hy:G.h/2,hz:G.top*.9,color:12886387});let[f,p]=Ci(this.mirrorQuality),m=new Xe(new k(_i,vi),{textureWidth:f,textureHeight:p,color:12109004,clipBias:.003});this.mirror=m,m.position.set(0,1.45,hi+.06),this.scene.add(m),this.disposables.push(m);let h=m.onBeforeRender.bind(m);m.onBeforeRender=(...e)=>{if(this.light&&this.mirrorSkip++%2==1||this.scene.overrideMaterial)return;let t=!this.me.visible;this.me.visible=!0;let n=this.sun.position.z;this.sun.position.z=-n;try{h(...e)}finally{t&&(this.me.visible=!1),this.sun.position.z=n,this.sun.updateMatrixWorld()}};let g=this.keep(new n(new ce(3.84,2.6399999999999997,.1),new C({color:9075306})));g.position.set(0,1.45,hi),this.giBoxes.push({x:0,y:1.45,z:hi,hx:3.84/2,hy:2.6399999999999997/2,hz:.05,color:9075306}),this.twin(g,new w({color:9075306,roughness:.45,metalness:.15})),this.scene.add(g)}twin(e,t){this.disposables.push(t),this.dual.push({mesh:e,plain:e.material,real:t})}setLook(e){if(e===this.look)return;this.look=e;let t=e===`real`,n=this.renderer;n.shadowMap.enabled=t,n.shadowMap.type=1,n.toneMapping=t?4:0,n.toneMappingExposure=t?Mr.exposure:1;let r=this.roomLook?new P(this.roomLook.look.sky):this.scene.background;t&&!this.env&&(this.env=Fr(n,r,new P(13227716))),this.scene.environmentIntensity=Mr.env;for(let e of this.dual)e.mesh.material=t?e.real:e.plain;t?(this.post=new Ir(n,this.scene,this.camera),this.post.setSize(this.size.w,this.size.h,n.getPixelRatio())):(this.post?.dispose(),this.post=null),this.realLight(),this.scene.traverse(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])e.needsUpdate=!0})}balanceLight(e){let t=this.scene.fog;e&&!this.plainLight?(this.plainLight={hemi:this.hemi.intensity,sun:this.sun.intensity,near:t.near,far:t.far},this.hemi.intensity*=Mr.hemi,this.sun.intensity*=Mr.sun,t.near*=Mr.fog,t.far*=Mr.fog):!e&&this.plainLight&&(this.hemi.intensity=this.plainLight.hemi,this.sun.intensity=this.plainLight.sun,t.near=this.plainLight.near,t.far=this.plainLight.far,this.plainLight=null)}bakeGi(){if(this.floorReal&&!this.floorReal.aoMap){let e=performance.now(),{ao:t,light:n}=Hr(28,this.giBoxes,gi);this.floorReal.aoMap=t,this.floorReal.lightMap=n,console.info(`[space] T-72: floor GI traced in ${Math.round(performance.now()-e)} ms`)}if(!this.probes){let e=new Wr(this.probe);this.probes=e;let t=performance.now();e.make(this.renderer,this.scene,this.still).then(()=>console.info(`[space] T-72: light probes made in ${Math.round(performance.now()-t)} ms`)).catch(e=>console.warn(`[space] T-72: light probes not made`,e))}}probeAt(e,t){this.look===`real`&&!this.other&&this.probes?.at(e,t,Mr.probe)}shade(){this.shadeOne(this.scene)}shadeOne(e){let t=this.look===`real`&&!this.other;e.traverse(e=>{if(e.userData.fakeShadow){e.visible=!t;return}let n=e;n.isMesh&&e!==this.mirror&&(n.castShadow=t,n.receiveShadow=t)})}keep(e){this.disposables.push(e.geometry);let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t){this.disposables.push(e);let t=e.map;t&&this.disposables.push(t)}return e}setMyWear(e){this.myWearNow=e,this.myWear?.set(e)}setMyAct(e,t){this.myFace=e,this.myMark=t,this.myWear?.act?.set(e,t)}setAvatar(e,t=null){if(this.vrm&&(this.me.remove(this.vrm.scene),Zn(this.vrm)),this.vrm=e,this.myWear=e?t:null,this.myWear?.set(this.myWearNow),this.myWear?.act?.set(this.myFace,this.myMark),this.vrmMotion=e?new Sn(e):null,this.myFigure&&(this.myFigure.group.visible=!e),!e)return;mi(e.scene,this.legacy),this.me.add(e.scene),e.update(0),e.scene.updateMatrixWorld(!0);let n=e.humanoid?.getNormalizedBoneNode(`head`);n&&(this.me.scale.setScalar(1),this.me.updateMatrixWorld(!0),this.baseEye=Math.max(.6,n.getWorldPosition(new y).y-this.me.position.y+.08),this.me.scale.setScalar(this.myScale),this.eye=this.baseEye*this.myScale)}async prepare(e,t={}){return this.prepareObject(e.scene,t)}async prepareObject(e,t={}){if(this.legacy)return!this.disposed;let n=this.renderer,r=[];e.traverse(e=>{e.isMesh&&(r.push(e),this.look===`real`&&!this.other&&(e.castShadow=e.receiveShadow=!0)),e.frustumCulled=!1}),e.updateMatrixWorld(!0);let i=performance.now(),a=[],o=this.mirror?.getRenderTarget()??null;for(let e of r){if(this.disposed)return!1;try{o&&(n.setRenderTarget(o),a.push(n.compileAsync(e,this.camera,this.scene))),n.setRenderTarget(null),a.push(n.compileAsync(e,this.camera,this.scene))}finally{n.setRenderTarget(null)}await Un()}await Promise.all(a),t.shaders=performance.now()-i,i=performance.now();let s=performance.now();for(let t of Fe(e)){if(this.disposed)return!1;n.initTexture(t),performance.now()-s>pi&&(await Un(),s=performance.now())}t.upload=performance.now()-i,i=performance.now();let c=this.warmPlace(),l=r.map(e=>e.visible);c.scene.add(e);try{for(let e=0;e<r.length;e++){if(this.disposed)return!1;if(l[e]){for(let t=0;t<r.length;t++)r[t].visible=t===e;try{n.setRenderTarget(c.target),n.render(c.scene,this.camera)}finally{n.setRenderTarget(null)}await Un()}}}finally{for(let e=0;e<r.length;e++)r[e].visible=l[e];c.scene.remove(e)}return t.warm=performance.now()-i,!this.disposed}warmPlace(){if(this.warm)return this.warm;let e=new _e;e.fog=this.scene.fog,e.add(new te(16777215,9080729,1.6)),e.add(new L);let t=new s(16777215,1.6);t.position.set(0,10,0),e.add(t);let n=new p(1,1);return this.warm={scene:e,target:n},this.warm}scaleMe(e){this.myScale=Math.min(Re.max,Math.max(Re.min,this.myScale*Math.exp(-e*.001))),this.me.scale.setScalar(this.myScale),this.eye=this.baseEye*this.myScale}seeFrustum=new l;seeMat=new V;sees(e){let t=this.seeFrustum.setFromProjectionMatrix(this.seeMat.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse));return t.intersectsSphere(e)?!0:!!this.mirror?.visible&&t.intersectsObject(this.mirror)}attach(e){this.scene.add(e)}setMirrorQuality(e){if(e===this.mirrorQuality)return;this.mirrorQuality=e;let[t,n]=Ci(e);this.mirror?.getRenderTarget().setSize(t,n)}setLight(e){this.light=e,this.renderer.setPixelRatio(e?1:Mi()),this.post?.setSize(this.size.w,this.size.h,this.renderer.getPixelRatio())}resize(e,t){this.size={w:e,h:t},this.renderer.setSize(e,t,!1),this.post?.setSize(e,t,this.renderer.getPixelRatio()),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}turn(e,t){if(this.free)return Math.abs(e)+Math.abs(t)>2&&(this.freeGoal=null),Zr(this.free,e,t,this.lookSpeed);this.yaw-=e*.005*this.lookSpeed,this.pitch=this.clampPitch(this.pitch+t*.004*this.lookSpeed)}clampPitch(e){let t=this.god?Pi:this.firstPerson?Ai:Ti;return Math.min(t.max,Math.max(t.min,e))}zoom(e){if(Number.isFinite(e)&&e!==0){if(Math.sign(e)!==Math.sign(this.wheelPast)&&(this.wheelPast=0),this.firstPerson){if(e<0)return;this.wheelPast+=e,this.wheelPast>=Ei&&(this.wheelPast=0,this.dist=wi.min,this.toggleView())}else e<0&&this.dist<=wi.min?(this.wheelPast+=e,this.wheelPast<=-100&&(this.wheelPast=0,this.toggleView())):(this.wheelPast=0,this.dist=Math.min(wi.max,Math.max(wi.min,this.dist*Math.exp(e*.001))))}}toggleView(){return this.heldView=!1,this.firstPerson=!this.firstPerson,this.wheelPast=0,this.pitch=this.clampPitch(this.pitch),this.firstPerson}holdView(e){if(!this.god){if(e){if(this.firstPerson)return;this.springView(),this.heldView=!0}else this.heldView&&(this.heldView=!1,this.firstPerson&&this.springView())}}springView(){let e=this.camera.position.clone(),t=this.camera.quaternion.clone();this.firstPerson=!this.firstPerson,this.wheelPast=0,this.pitch=this.clampPitch(this.pitch),this.placeEye(this.lastTarget);let n=this.spring;n.off.copy(e).sub(this.eyeRig.position),n.turn.copy(this.eyeRig.quaternion).invert().multiply(t),n.s=1,n.v=0}placeEye(e){this.lastTarget.copy(e);let t=this.eyeRig;if(this.firstPerson){t.position.copy(e);let n=Math.cos(this.pitch);t.lookAt(e.x+Math.sin(this.yaw)*n,e.y-Math.sin(this.pitch),e.z+Math.cos(this.yaw)*n)}else{let n=Math.cos(this.pitch)*this.dist;t.position.set(e.x-Math.sin(this.yaw)*n,e.y+Math.sin(this.pitch)*this.dist,e.z-Math.cos(this.yaw)*n);let r=this.worldDef.ground.height(t.position.x,t.position.z)+.15;t.position.y<r&&(t.position.y=r),t.lookAt(e)}t.updateMatrixWorld()}placeCamera(e){let t=this.spring;if(t.s!==0||t.v!==0){for(let n=e;n>0;n-=1/240){let e=Math.min(n,1/240);t.v+=(-Di.stiff*t.s-Di.damp*t.v)*e,t.s+=t.v*e}Math.abs(t.s)<.001&&Math.abs(t.v)<.01&&(t.s=t.v=0)}let n=this.eyeRig;this.camera.position.copy(n.position).addScaledVector(t.off,t.s),this.camera.quaternion.copy(n.quaternion),t.s!==0&&this.camera.quaternion.multiply(this.springTurn.identity().slerp(t.turn,t.s))}godZoom(e){!Number.isFinite(e)||e<=0||(this.dist=Math.min(Ni.max,Math.max(Ni.min,this.dist*e)))}godFrame(e,t,n=0){let r=performance.now();this.syncPeers(e,t);let i=Math.max(1,this.dist*Fi);for(let e of this.figures.values())e.sizeTag(i);let a=Math.cos(this.pitch)*this.dist;this.camera.position.set(-Math.sin(this.yaw)*a,Math.sin(this.pitch)*this.dist,-Math.cos(this.yaw)*a),this.camera.lookAt(0,0,0),this.eyeRig.position.copy(this.camera.position),this.eyeRig.quaternion.copy(this.camera.quaternion),this.eyeRig.updateMatrixWorld(),this.probeAt(0,0),this.other?.frame?.(e),this.draw(r,n)}draw(e,t){this.renderer.info.reset(),this.look===`real`&&!this.other&&this.shadeCount++%30==0&&this.shade(),this.post&&!this.light?this.post.render():this.renderer.render(this.scene,this.camera),this.drawCutIn(),this.warmCutIn();let n=performance.now(),r=this.renderer.info,i=+!!this.vrm;for(let e of this.figures.values())e.hasVrm&&i++;this.perf.frame(n,n-e,{calls:r.render.calls,triangles:r.render.triangles,programs:r.programs?.length??0,textures:r.memory.textures,geometries:r.memory.geometries},i,t)}cutCam=null;cutV={head:new y,fwd:new y,side:new y,q:new U,size:new z};cutWarm=null;cutCamera(){return this.cutCam??=new g(24,1,.05,2.2)}warmCutIn(){if(!this.fight?.armed?.())return;this.cutWarm?.look!==this.look&&(this.cutWarm={look:this.look,scene:!1,vrms:new WeakSet});let e=this.cutWarm,t=null;if(!e.scene){e.scene=!0,t=this.scene,this.vrm&&e.vrms.add(this.vrm);for(let t of this.figures.values())t.vrmModel&&e.vrms.add(t.vrmModel)}else if(this.vrm&&!e.vrms.has(this.vrm))e.vrms.add(this.vrm),t=this.vrm.scene;else for(let n of this.figures.values()){let r=n.vrmModel;if(r&&!e.vrms.has(r)){e.vrms.add(r),t=r.scene;break}}if(!t)return;let n=this.renderer;n.setRenderTarget(null),n.compileAsync(t,this.cutCamera(),this.scene).catch(()=>{})}drawCutIn(){let e=this.fight?.cutin?.();if(!e)return;let t=e.vrm.humanoid?.getRawBoneNode(`head`);if(!t)return;let n=this.renderer,r=this.cutV;n.getSize(r.size);let i=Math.max(0,Math.round(e.x)),a=Math.min(r.size.x,Math.round(e.x+e.w))-i;if(a<2||e.h<2)return;let o=Math.round(r.size.y-(e.y+e.h)),s=this.cutCamera();s.aspect=e.w/e.h,s.setViewOffset(e.w,e.h,e.w*.22,0,e.w,e.h),t.getWorldPosition(r.head),e.vrm.scene.getWorldQuaternion(r.q),r.fwd.set(0,0,1).applyQuaternion(r.q),r.fwd.y=0,r.fwd.lengthSq()<1e-6&&r.fwd.set(0,0,1),r.fwd.normalize(),r.side.set(r.fwd.z,0,-r.fwd.x);let c=e.vrm.scene.getWorldScale(new y).y||1,l=(.95-.25*Math.min(1,e.t/.9))*c;s.position.copy(r.head).addScaledVector(r.fwd,l).addScaledVector(r.side,l*.22),s.position.y+=.03*c,s.lookAt(r.head.x,r.head.y-.02*c,r.head.z),s.updateMatrixWorld();let u=e.vrm===this.vrm&&!this.me.visible;u&&(this.me.visible=!0);let d=this.scene.background,f=n.shadowMap.autoUpdate,p=n.autoClear;this.scene.background=Ii,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setRenderTarget(null),n.setScissorTest(!0),n.setScissor(i,o,a,e.h),n.setViewport(Math.round(e.x),o,e.w,e.h);try{n.render(this.scene,s)}finally{n.setScissorTest(!1),n.setViewport(0,0,r.size.x,r.size.y),n.autoClear=p,n.shadowMap.autoUpdate=f,this.scene.background=d,u&&(this.me.visible=!1)}}setSaid(e){(e||this.mySaid)&&(this.mySaid||(this.mySaid=new zi,this.me.add(this.mySaid.sprite),this.disposables.push(this.mySaid)),this.mySaid.sprite.position.y=(this.baseEye+.32)*Math.max(.3,this.poseEye),this.mySaid.set(e))}redraw(){this.post&&!this.light?this.post.render():this.renderer.render(this.scene,this.camera)}get freeCam(){return this.free}get viewSize(){return this.size}get photoMax(){return Math.min(8192,this.renderer.capabilities.maxTextureSize||4096)}startFreeCam(){if(this.free||this.god)return;let e=this.camera.getWorldPosition(new y),t=this.camera.getWorldDirection(new y),n=Math.atan2(t.x,t.z),r=-Math.asin(Math.max(-1,Math.min(1,t.y)));this.firstPerson&&(e.x-=Math.sin(n)*1.2,e.z-=Math.cos(n)*1.2,e.y+=.15),this.free=Yr(e.x,e.y,e.z,n,r,this.camera.fov),this.spring.s=this.spring.v=0}stopFreeCam(){this.free&&(this.free=null,this.freeGoal=null,this.restGaze(),this.camera.fov=55,this.camera.up.set(0,1,0),this.camera.updateProjectionMatrix())}moveFreeCam(e,t,n){if(!this.free)return;let r=this.worldDef.ground;this.freeGoal&&(e.f||e.r||e.u)&&(this.freeGoal=null),this.freeGoal&&(this.freeGoal.left-=t,(ti(this.free,this.freeGoal.goal,t)||this.freeGoal.left<=0)&&(this.freeGoal=null)),Qr(this.free,e,t,n,(e,t)=>r.height(e,t))}glideFreeCamTo(e){this.free&&(this.freeGoal={goal:e,left:1.6})}boxOf(e){e.updateWorldMatrix(!0,!0);let t=new ie,n=new ie;e.traverseVisible(e=>{let r=e;if(!r.isMesh||e.isSprite||!r.geometry)return;r.geometry.boundingBox||r.geometry.computeBoundingBox();let i=r.geometry.boundingBox;i&&!i.isEmpty()&&t.union(n.copy(i).applyMatrix4(r.matrixWorld))});let r=e.getWorldPosition(new y),i=t.getSize(new y);if(t.isEmpty()||i.x>5||i.y>5||i.z>5||i.y<.2){let t=e.scale.y>0?e.scale.y:1;return{min:{x:r.x-.3*t,y:r.y,z:r.z-.3*t},max:{x:r.x+.3*t,y:r.y+1.6*t,z:r.z+.3*t}}}return{min:{x:t.min.x,y:t.min.y,z:t.min.z},max:{x:t.max.x,y:t.max.y,z:t.max.z}}}myBox(){if(this.god)return null;let e=this.me.visible;this.me.visible=!0;try{return this.boxOf(this.me)}finally{this.me.visible=e}}peerBoxes(e){let t=[],n=this.me.position;for(let r of this.figures.values()){let i=r.group;if(!i.visible||Math.hypot(i.position.x-n.x,i.position.z-n.z)>e)continue;let a=this.boxOf(i);a&&t.push(a)}return t}restGaze(){let e=this.vrm?.lookAt;e&&(e.target=null,e.yaw=0,e.pitch=0)}placeFree(e){let t=this.camera,n=Xr(e);t.position.set(e.x,e.y,e.z),t.up.set(0,1,0),t.lookAt(e.x+n.x,e.y+n.y,e.z+n.z),e.roll!==0&&t.rotateZ(-e.roll),t.fov!==e.fov&&(t.fov=e.fov,t.updateProjectionMatrix())}snapshot(e,t,n){let r=this.renderer,i=this.camera,a={...this.size},o=r.getPixelRatio(),s=document.createElement(`canvas`);s.width=e,s.height=t;let c=s.getContext(`2d`);if(!c)return null;let l=[];this.scene.traverse(e=>{(e.isSprite&&!e.userData.photoKeep||e.userData.photoHide)&&e.visible&&(e.visible=!1,l.push(e))});try{return i.setViewOffset(a.w,a.h,n.x,n.y,n.w,n.h),r.setPixelRatio(1),r.setSize(e,t,!1),this.post?.setSize(e,t,1),r.info.reset(),this.post&&!this.light?this.post.render():r.render(this.scene,i),c.fillStyle=`#000`,c.fillRect(0,0,e,t),c.drawImage(r.domElement,0,0,e,t),s}finally{i.clearViewOffset(),r.setPixelRatio(o),r.setSize(a.w,a.h,!1),this.post?.setSize(a.w,a.h,o);for(let e of l)e.visible=!0;this.redraw()}}frame(e,t,n,r,i,a=0){let o=performance.now();this.me.position.set(t.x,t.y,t.z),this.me.rotation.y=t.ry;let s=Math.hypot(t.vx,t.vz);if(this.vrm&&this.vrmMotion){this.vrmMotion.update(e,n,s,r,t.poseAt),this.myWear?.act?.update(e),this.fight?.me(this.vrm,this.me,t);let i=this.vrm.lookAt;i&&(this.free&&this.photoGaze?i.target=this.camera:i.target===this.camera&&this.restGaze()),this.vrm.update(e),this.myWear?.update(e,r)}else this.myFigure?.animate(e,n,r,t.poseAt);this.syncPeers(e,i),this.me.visible=!this.firstPerson,this.crouch+=(+!!Ve(n)-this.crouch)*(1-Math.exp(-e*10));let c=kt(n);this.poseEye+=((c?c.eye:1)-this.poseEye)*(1-Math.exp(-e*4));let l=this.vrm?this.vrmMotion:null,u=this.eyeTarget.set(t.x,t.y+this.eye*(1-this.crouch*ji)*(l?1:this.poseEye),t.z),d=l?.posing??0,f=d>.001?this.vrm?.humanoid?.getNormalizedBoneNode(`head`):null;if(f){f.updateWorldMatrix(!0,!1);let e=f.getWorldPosition(this.headAt);e.y+=.08*this.myScale,u.lerp(e,d)}ki(this.free?this.free.yaw:this.yaw,this.sun.position),this.probeAt(t.x,t.z),this.other?.frame?.(e),this.placeEye(u),this.free?(this.placeFree(this.free),this.me.visible=!0):(this.placeCamera(e),this.spring.s!==0&&(this.me.visible=this.camera.position.distanceTo(u)>.5*this.myScale),this.fight?.camera(this.camera,e,55)),this.draw(o,a)}ears(){let e=this.free?this.eyeRig.position:this.camera.position;return{x:e.x,y:e.y-this.eye,z:e.z}}sumoAct(e,t,n=1){let r=e===null?this.vrm?this.vrmMotion:null:this.figures.get(e)?.motion??null;r&&(t===`thrust`?r.thrust():r.recoil(n))}syncPeers(e,t){let n=this.seenPeers;n.clear();for(let r of t){n.add(r.id);let t=this.figures.get(r.id);t||(t=new Ri(r.color,r.name),t.group.position.set(r.x,r.y,r.z),t.group.rotation.y=r.ry,t.group.scale.setScalar(r.s??1),this.figures.set(r.id,t),this.scene.add(t.group),this.shadeOne(t.group)),r.av&&t.avatar!==r.av.h&&this.loadAvatar(t,r.av),t.gaze(this.free&&this.photoGaze&&this.photoHost&&r.pj?.to===this.photoHost?this.camera:null),t.setWear(r.wear),t.setAct(r.face,r.mk),t.setSaid(r.said??$e(r.mk));let i=this.fight;t.follow(e,r,i?e=>i.peer(r.id,e,t.group):void 0)}this.peerCams.sync(e,t,e=>{let t=this.figures.get(e)?.group;return t?(this.feetAt.at.copy(t.position),this.feetAt.s=t.scale.x,this.feetAt):null});for(let[e,t]of this.figures)n.has(e)||(this.scene.remove(t.group),t.dispose(),this.figures.delete(e))}loadAvatar(e,t){e.avatar=t.h;let n=performance.now();this.loads=this.loads.then(async()=>{if(this.disposed||e.avatar!==t.h||e.gone)return;let r=this.perf.watch(`theirs`);r.steps.queue=performance.now()-n;let i=null;try{let n=performance.now(),a=await In(t.h);if(!a)return r.failed();r.steps.read=performance.now()-n,r.steps.mb=a.data.byteLength/1048576,i=await Xn(a.k===`unitypackage`,a.data,r.steps,this.legacy);let o=new gt(i,e.wearNow),s=()=>!this.disposed&&e.avatar===t.h&&!e.gone;if(!s()||!await this.prepare(i,r.steps)||!s()){r.failed(),Zn(i);return}n=performance.now(),e.setVrm(i,this.legacy,o),r.steps.show=performance.now()-n,r.shown()}catch(t){r.failed(),i&&!e.has(i)&&Zn(i),console.warn(`[space] their avatar`,t)}})}dispose(){this.disposed=!0,this.holder.dispose(),this.setAvatar(null);for(let e of this.figures.values())e.dispose();this.figures.clear(),this.peerCams.dispose(),this.myFigure?.dispose(),this.warm&&=(this.warm.target.dispose(),null),this.post?.dispose(),this.post=null,this.probes?.stop(),this.probes=null,this.env?.dispose(),this.env=null;let e=this.renderer.info;this.perf.left({programs:e.programs?.length??0,textures:e.memory.textures,geometries:e.memory.geometries}),this.other?.dispose(),this.other=null;for(let e of this.disposables)e.dispose();this.renderer.dispose()}},Ri=class{group=new m;body=new m;head;owned=[];t=Math.random()*10;moving=0;crouch=0;lie=0;lieTurn=[-Math.PI/2,0];sit=0;poseEye=1;tagBase=1.7;tag=null;said=null;avatar=null;vrm=null;vrmMotion=null;wear=null;wearNow=void 0;face=void 0;mark=void 0;gone=!1;constructor(e,t){let r=new C({color:new P(e)}),i=new B({color:2236962}),a=new oe(.22,.55,4,12),o=new W(.2,20,14),s=new W(.028,8,6),c=new n(a,r);c.position.y=.6,this.head=new n(o,r),this.head.position.y=1.22;for(let e of[-.07,.07]){let t=new n(s,i);t.position.set(e,.03,.18),this.head.add(t)}this.body.add(c,this.head),this.group.add(this.body);let l=new j(.32,20),u=new B({color:0,transparent:!0,opacity:.18,depthWrite:!1}),d=new n(l,u);if(d.rotation.x=-Math.PI/2,d.position.y=.005,d.userData.fakeShadow=!0,this.group.add(d),this.owned.push(r,i,a,o,s,l,u),t){let e=Ji(t);e.position.y=1.7,this.group.add(e),this.owned.push(e.material,e.material.map),this.tag=e}}setVrm(e,t=!1,n=null){this.vrm&&(this.group.remove(this.vrm.scene),Zn(this.vrm)),this.vrm=e,this.wear=n,n?.set(this.wearNow),n?.act?.set(this.face,this.mark),this.vrmMotion=new Sn(e),this.body.visible=!1,mi(e.scene,t),this.group.add(e.scene),e.update(0),e.scene.updateMatrixWorld(!0);let r=e.humanoid?.getNormalizedBoneNode(`head`);r&&this.tag&&(this.tagBase=(r.getWorldPosition(new y).y-this.group.position.y)/(this.group.scale.y||1)+.38,this.tag.position.y=this.tagBase*Math.max(.3,this.poseEye)),this.placeSaid()}setWear(e){e!==this.wearNow&&(this.wearNow=e,this.wear?.set(e))}setAct(e,t){(e!==this.face||t?.id!==this.mark?.id)&&(this.face=e,this.mark=t,this.wear?.act?.set(e,t))}setSaid(e){(e||this.said)&&(this.said||(this.said=new zi,this.group.add(this.said.sprite),this.owned.push(this.said),this.placeSaid()),this.said.set(e))}placeSaid(){this.said&&(this.said.sprite.position.y=(this.tag?.position.y??1.55*Math.max(.3,this.poseEye))+.16)}sizeTag(e){let t=this.tag;if(!t)return;t.userData.base||(t.userData.base={x:t.scale.x,y:t.scale.y});let n=t.userData.base,r=this.group.scale.x||1;t.scale.set(n.x*e/r,n.y*e/r,1),this.said?.resize(e/r)}gaze(e){let t=this.vrm?.lookAt;t&&t.target!==e&&(t.target=e,e||(t.yaw=0,t.pitch=0))}follow(e,t,n){let r=1-Math.exp(-e*10),i=this.group.position;i.x+=(t.x-i.x)*r,i.z+=(t.z-i.z)*r,i.y+=(t.y-i.y)*Math.min(1,r*2),this.group.rotation.y+=Ue(this.group.rotation.y,t.ry)*r;let a=this.group.scale.x;this.group.scale.setScalar(a+((t.s??1)-a)*r),this.animate(e,t.m,t.talk,t.mt,n)}animate(e,t,n,r,i){let a=kt(t),o=1-Math.exp(-e*4);if(this.poseEye+=((a?a.eye:1)-this.poseEye)*o,this.tag&&(this.tag.position.y=this.tagBase*Math.max(.3,this.poseEye),this.placeSaid()),this.vrm&&this.vrmMotion){this.vrmMotion.update(e,t,Ke(t),n,r),this.wear?.act?.update(e),i?.(this.vrm),this.vrm.update(e),this.wear?.update(e,n);return}let s=a?.body===`lie`;if(this.lie+=(+!!s-this.lie)*o,this.sit+=((a&&!s&&a.body!==`stand`?1:0)-this.sit)*o,s){let e=a?.lieTurn??[-Math.PI/2,0];this.lieTurn=[e[0],e[1]]}let c=t===`run`?1.6:t===`jog`?1.15:t===`walk`?.7:t===`sneak`?.5:0;this.moving+=(c-this.moving)*(1-Math.exp(-e*8)),this.crouch+=(+!!Ve(t)-this.crouch)*(1-Math.exp(-e*10)),this.t+=e*(4+this.moving*8),this.body.position.y=Math.abs(Math.sin(this.t))*.05*this.moving+this.lie*.22,this.body.scale.y=(1-this.crouch*.35)*(1-this.sit*.45),this.body.rotation.x=(this.moving*.12+this.crouch*.15)*(1-this.lie)+this.lieTurn[0]*this.lie,this.body.rotation.y=this.lieTurn[1]*this.lie,this.head.scale.setScalar(n?1+Math.abs(Math.sin(this.t*2.2))*.06:1)}has(e){return this.vrm===e}get motion(){return this.vrm?this.vrmMotion:null}get vrmModel(){return this.vrm}get hasVrm(){return!!this.vrm}dispose(){this.gone=!0,this.vrm&&Zn(this.vrm),this.vrm=null,this.vrmMotion=null,this.wear=null;for(let e of this.owned)e.dispose()}},zi=class{sprite;mat;text=``;base={x:1,y:1};k=1;constructor(){this.mat=new ue({depthWrite:!1,depthTest:!1,transparent:!0}),this.sprite=new pe(this.mat),this.sprite.renderOrder=10,this.sprite.center.set(.5,0),this.sprite.visible=!1}set(e){let t=e??``;if(t!==this.text){if(this.text=t,this.mat.map?.dispose(),this.mat.map=null,this.sprite.visible=!!t,t){let{tex:e,w:n,h:r}=qi(t);this.mat.map=e,this.base={x:n*Bi,y:r*Bi},this.resize(this.k)}this.mat.needsUpdate=!0}}resize(e){this.k=e,this.sprite.scale.set(this.base.x*e,this.base.y*e,1)}dispose(){this.mat.map?.dispose(),this.mat.dispose()}},Bi=.22/56,Vi=`500 34px system-ui, "Yu Gothic UI", sans-serif`,Hi=44,Ui=560,Wi=22,Gi=16;function Ki(e,t,n,r=3){let i=[],a=``;for(let o of e){if(a&&n(a+o)>t&&(i.push(a),a=``,i.length===r))break;a+=o}if(i.length<r)a&&i.push(a);else{let e=i[r-1];for(;e.length>1&&n(`${e}…`)>t;)e=e.slice(0,-1);i[r-1]=`${e}…`}return i}function qi(t){let n=document.createElement(`canvas`),r=n.getContext(`2d`);r.font=Vi;let i=Ki(t,Ui,e=>r.measureText(e).width),a=Math.max(...i.map(e=>r.measureText(e).width)),o=Math.ceil(Math.min(Ui,a)+44),s=i.length*Hi+Wi*1.4,c=Math.ceil(s+Gi);n.width=o,n.height=c,r.font=Vi,r.fillStyle=`rgba(255, 255, 255, 0.96)`,r.strokeStyle=`rgba(40, 48, 60, 0.35)`,r.lineWidth=3,r.beginPath(),r.roundRect(1.5,1.5,o-3,s-3,22),r.fill(),r.stroke(),r.beginPath(),r.moveTo(o/2-14,s-3),r.lineTo(o/2,c-1),r.lineTo(o/2+14,s-3),r.closePath(),r.fill(),r.fillStyle=`#1c2633`,r.textAlign=`center`,r.textBaseline=`middle`,i.forEach((e,t)=>r.fillText(e,o/2,Wi*.7+Hi*(t+.5)));let l=new le(n);return l.colorSpace=e,{tex:l,w:o,h:c}}function Ji(t){let n=document.createElement(`canvas`),r=n.getContext(`2d`),i=`600 36px system-ui, "Yu Gothic UI", sans-serif`;r.font=i;let a=Math.min(512,Math.ceil(r.measureText(t).width)+36);n.width=a,n.height=56,r.font=i,r.fillStyle=`rgba(20, 24, 32, 0.62)`,r.beginPath(),r.roundRect(0,0,a,56,28),r.fill(),r.fillStyle=`#fff`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(t,a/2,29);let o=new le(n);o.colorSpace=e;let s=new pe(new ue({map:o,depthWrite:!1}));return s.scale.set(a/56*.22,.22,1),s}export{yi as MIRROR_QUALITIES,zi as SaidBubble,Li as SpaceWorld,ki as keyLightAt,xi as loadMirrorQuality,Si as saveMirrorQuality,mi as setUpCulling,Ki as wrapSaid};