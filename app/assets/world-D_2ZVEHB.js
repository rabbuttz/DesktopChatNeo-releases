const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./FBXLoader-B4rpQMKy.js","./three.core-Br9r4JrF.js","./vrc-import-1QTe-XNP.js","./three-vrm.module-CujuikV8.js","./three.module-CwFRWAw0.js"])))=>i.map(i=>d[i]);
import{A as e,Ar as t,At as n,C as r,Dt as i,F as a,Fr as o,Ft as s,Gn as c,H as l,Hn as u,J as d,Jt as f,L as p,Lt as m,Mr as h,N as g,P as _,Pt as v,Qn as y,Rt as b,Sr as x,Vn as S,Vt as C,W as w,X as T,Xt as E,Y as D,Yt as O,_ as k,_t as ee,b as A,bt as te,cn as ne,d as j,er as M,fr as N,ft as re,gr as ie,h as ae,j as P,jr as F,jt as I,kt as L,l as R,lr as oe,m as se,p as ce,pr as le,qt as ue,r as de,tn as z,tr as B,u as fe,ur as pe,wr as me,x as he,xr as V}from"./three.core-Br9r4JrF.js";import{i as ge,r as _e,t as ve}from"./three.module-CwFRWAw0.js";import{c as ye,l as H,n as U}from"./three-vrm.module-CujuikV8.js";import{_ as be,b as xe,c as Se,d as Ce,f as we,g as Te,h as Ee,i as De,l as W,m as Oe,p as ke,t as Ae,v as je,y as Me}from"./index-DbNUsnbC.js";import{a as Ne,i as Pe,n as Fe,o as Ie,r as Le,t as Re,worldOf as ze}from"./worlds-DNqGjWHx.js";var Be=class e extends n{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new A(8355711):new A(n.color),a=n.textureWidth||512,s=n.textureHeight||512,c=n.clipBias||0,l=n.shader||e.ReflectorShader,u=n.multisample===void 0?4:n.multisample,d=new O,f=new F,p=new F,m=new F,g=new L,_=new F(0,0,-1),v=new h,y=new F,b=new F,x=new h,S=new L,C=new o(a,s,{samples:u,type:D}),w=new B({name:l.name===void 0?`unspecified`:l.name,uniforms:V.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=C.texture,w.uniforms.color.value=i,w.uniforms.textureMatrix.value=S,this.material=w,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(p.setFromMatrixPosition(r.matrixWorld),m.setFromMatrixPosition(n.matrixWorld),g.extractRotation(r.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),y.subVectors(p,m),y.dot(f)>0&&this.forceUpdate===!1)return;y.reflect(f).negate(),y.add(p),g.extractRotation(n.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(m),b.subVectors(p,_),b.reflect(f).negate(),b.add(p),i.position.copy(y),i.up.set(0,1,0),i.up.applyMatrix4(g),i.up.reflect(f),i.lookAt(b),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(i.projectionMatrix),S.multiply(i.matrixWorldInverse),S.multiply(r.matrixWorld),d.setFromNormalAndCoplanarPoint(f,p),d.applyMatrix4(i.matrixWorldInverse),v.set(d.normal.x,d.normal.y,d.normal.z,d.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(x.x=(Math.sign(v.x)+a.elements[8])/a.elements[0],x.y=(Math.sign(v.y)+a.elements[9])/a.elements[5],x.z=-n.far,x.w=1):(x.x=(Math.sign(v.x)+a.elements[8])/a.elements[0],x.y=(Math.sign(v.y)+a.elements[9])/a.elements[5],x.z=-1,x.w=(1+a.elements[10])/a.elements[14]),v.multiplyScalar(2/v.dot(x)),a.elements[2]=v.x,a.elements[6]=v.y,i.isOrthographicCamera?(a.elements[10]=v.z-c,a.elements[14]=v.w-1):(a.elements[10]=v.z+1-c,a.elements[14]=v.w),r.visible=!1;let o=e.getRenderTarget(),s=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(C),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=s,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let u=n.viewport;u!==void 0&&e.state.viewport(u),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return C},this.dispose=function(){C.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};Be.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Ve=2e3,He={tilt:`？`,nod:`YES`,shake:`NO`,bye:`👋`,yay:`✌️`,clap:`👏`,good:`👍`,boo:`👎`,www:`www`,cry:`😭`,wow:`！`,angry:`💢`,idea:`💡`,unun:`うんうん`,agree:`わかる〜`,cute:`🥰`,kyun:`💘`,heart:`❤️`,party:`🎉`},Ue=e=>e?He[e.k]:void 0,We={www:`happy`,cry:`sad`,wow:`surprised`,angry:`angry`,unun:`relaxed`,agree:`relaxed`,cute:`happy`,kyun:`happy`,heart:`happy`,party:`happy`},Ge=[`happy`,`angry`,`sad`,`relaxed`,`surprised`],Ke=.56,qe=[`left`,`right`],Je=(e,t)=>1-Math.exp(-e*t),Ye=new F,Xe=new F,Ze=new F,Qe=new F,$e=new z,et=new z,tt=new z,nt=new p,rt=new z,it=class{vrm;arms;rootQ=new z;rootInv=new z;rootScale;armScale;half;bones;lastCurl={left:[0,0,0,0,0],right:[0,0,0,0,0]};lastTarget={left:new F,right:new F};lastBasis={left:new z,right:new z};t=0;gesture=null;gp=Te();armW={left:0,right:0};armOn={left:!1,right:!1};headOn=!1;headE={yaw:0,pitch:0,roll:0};spineE={pitch:0,roll:0};held=null;flash=null;flashUntil=0;faceW=new Map;lastMark=``;constructor(e){this.vrm=e,e.scene.updateMatrixWorld(!0),e.scene.getWorldQuaternion(this.rootQ),this.rootInv.copy(this.rootQ).invert(),this.rootScale=e.scene.getWorldScale(Ye).x||1,this.arms={left:new we(e,`left`,this.rootQ),right:new we(e,`right`,this.rootQ)};let t=this.arms.left.upper.getWorldPosition(new F),n=this.arms.right.upper.getWorldPosition(new F);this.armScale=i.clamp((this.arms.left.l1+this.arms.left.l2)/Ke,.4,1.5),this.half=t.distanceTo(n)/2/this.armScale;let r=e.humanoid,a=e=>r.getNormalizedBoneNode(e)??void 0;this.bones={neck:a(`neck`),head:a(`head`),spine:a(`spine`),chest:a(`chest`)};for(let e of Ge)this.faceW.set(e,0)}set(e,t){if(this.held=e&&this.hasFace(e)?e:null,this.held&&!this.faceW.has(this.held)&&this.faceW.set(this.held,0),!t||t.id===this.lastMark)return;this.lastMark=t.id,this.gesture={mark:t.k,start:this.t,from:this.gesture?this.gp.w:0};let n=We[t.k];n&&this.hasFace(n)&&(this.flash=n,this.flashUntil=this.t+Ve/1e3)}hasFace(e){return!!this.vrm.expressionManager?.getExpression(e)}update(e){this.t+=e;let t=this.gesture,n=t?Ee(t.mark,this.t-t.start,this.half,t.from,this.gp):null;n||(this.gesture=null,this.gp.w=0);let r=n?n.w:0;this.updateFace(e);let i=Je(14,e),a=this.headE;a.yaw+=((n?n.head.yaw*r:0)-a.yaw)*i,a.pitch+=((n?n.head.pitch*r:0)-a.pitch)*i,a.roll+=((n?n.head.roll*r:0)-a.roll)*i;let o=this.spineE;o.pitch+=((n?n.spine.pitch*r:0)-o.pitch)*i,o.roll+=((n?n.spine.roll*r:0)-o.roll)*i;let s=Math.abs(a.yaw)+Math.abs(a.pitch)+Math.abs(a.roll)+Math.abs(o.pitch)+Math.abs(o.roll)>1e-4;for(let t of qe)this.armW[t]+=((n?.[t].on?r:0)-this.armW[t])*Je(12,e);let c=this.armW.left>.001||this.armW.right>.001;if(!s&&!c){this.settle();return}let l=this.bones;if(s?(this.headOn=!0,this.addTurn(l.neck,a.pitch*.4,a.yaw*.4,a.roll*.4),l.head&&l.head.quaternion.copy(this.local(a.pitch*.6,a.yaw*.6,a.roll*.6)),this.addTurn(l.spine,o.pitch*.6,0,o.roll*.6),this.addTurn(l.chest,o.pitch*.4,0,o.roll*.4)):this.settleHead(),!c)return this.settleArms();this.vrm.scene.updateWorldMatrix(!0,!0),this.vrm.scene.getWorldQuaternion(et).multiply(this.rootInv);let u=(this.vrm.scene.getWorldScale(Ye).x||1)/this.rootScale;for(let e of qe){let t=this.armW[e];if(t<=.001){this.settleArm(e);continue}let n=this.arms[e],r=this.gp[e],i=e===`left`?1:-1;r.on?(n.upper.getWorldPosition(Ze).add(Ye.set(i*r.pos.x,r.pos.y,r.pos.z).multiplyScalar(this.armScale*u).applyQuaternion(et)),Oe(Ye.set(i*r.dir.x,r.dir.y,r.dir.z),Xe.set(i*r.thumb.x,r.thumb.y,r.thumb.z),tt),tt.premultiply(et),this.armOn[e]=!0,this.lastCurl[e]=r.curl.slice(),this.lastTarget[e].copy(Ze).sub(n.upper.getWorldPosition(Xe)),this.lastBasis[e].copy(tt)):(n.upper.getWorldPosition(Ze).add(this.lastTarget[e]),tt.copy(this.lastBasis[e]));let a=$e.copy(n.upper.quaternion),o=n.lower.quaternion.clone();Qe.set(i*.6,-1,-.4).normalize().applyQuaternion(et),n.scale=u,n.solve(Ze,Qe,tt),n.upper.quaternion.copy(a.slerp(n.upper.quaternion,t)),n.lower.quaternion.copy(o.slerp(n.lower.quaternion,t)),n.hand.quaternion.copy(rt).slerp(n.hand.quaternion,t),n.setCurls(this.curls(this.lastCurl[e],t)),n.upper.updateMatrixWorld(!0)}}curls(e,t){let n={};return ke.forEach((r,i)=>{let a=(e[i]??0)*t;n[r]=[a,a,a]}),n}local(e,t,n){return $e.setFromEuler(nt.set(e,t,n,`YXZ`)),$e.premultiply(this.rootInv).multiply(this.rootQ)}addTurn(e,t,n,r){e&&e.quaternion.multiply(this.local(t,n,r))}settle(){this.settleHead(),this.settleArms()}settleHead(){this.headOn&&(this.headOn=!1,this.bones.head?.quaternion.identity())}settleArms(){for(let e of qe)this.settleArm(e)}settleArm(e){if(!this.armOn[e])return;this.armOn[e]=!1;let t=this.arms[e];t.hand.quaternion.identity(),t.setCurls(this.curls([0,0,0,0,0],0))}updateFace(e){let t=this.vrm.expressionManager;if(!t)return;this.flash&&this.t>=this.flashUntil&&(this.flash=null);let n=this.held??this.flash;n&&!this.faceW.has(n)&&this.faceW.set(n,0);let r=Je(8,e);for(let[e,i]of this.faceW){let a=i+(+(e===n)-i)*r,o=a<.001?0:a;(o!==i||o!==0)&&(this.faceW.set(e,o),t.setValue(e,o))}}};function at(e){return e?JSON.stringify(e):``}var ot=class{parts;deco=null;shown=``;act=null;constructor(e,t){try{this.act=new it(e)}catch(e){console.warn(`[space] act`,e)}this.parts=Ce(e),this.hide(t?.hp??[]);try{e.scene.updateMatrixWorld(!0);let t=e.humanoid,n=t.getRawBoneNode(`head`),r=t.getNormalizedBoneNode(`head`);if(n&&r){let t=r.getWorldPosition(new F),i=new F;e.lookAt?e.lookAt.getLookAtWorldPosition(i):i.copy(t).add(new F(0,.06,.03));let a=n.getWorldQuaternion(new z),o=n.getWorldScale(new F).x;this.deco=new be(e,n,a,o,i.sub(t))}}catch(e){console.warn(`[space] deco`,e)}this.set(t)}set(e){let t=at(e??null);t!==this.shown&&(this.shown=t,this.hide(e?.hp??[]),this.deco?.apply(je(e?.dc),!1))}update(e,t){this.deco?.update(e,t)}hide(e){let t=new Set(e);for(let e of this.parts)e.mesh.visible=!t.has(e.key)}},st=Math.PI/2,ct=[-st,0],lt=[-st,-st],ut=[st,0],G=(e,t,n)=>({label:e,icon:t,body:n,eye:n===`seat`?.62:.5,loop:!0}),dt=(e,t,n)=>({label:e,icon:t,body:`lie`,eye:.18,lieTurn:n,loop:!0}),ft=(e,t)=>({label:e,icon:t,body:`kneel`,eye:.62,loop:!0}),K=(e,t)=>({label:e,icon:t,body:`stand`,eye:1,loop:!1}),q=(e,t)=>({label:e,icon:t,body:`stand`,eye:1,loop:!0}),pt={sit:{"sit-floor":G(`床に座る`,`🧘`,`floor`),"sit-crossleg":G(`あぐら`,`🪷`,`floor`),"sit-reclined":G(`手をついてくつろぐ`,`😌`,`floor`),"sit-chair":G(`いすに座る`,`🪑`,`seat`),"sit-bench-swing":G(`足をぶらぶら`,`🦵`,`seat`),"sit-laugh":G(`座って笑う`,`😆`,`seat`),"sit-clap":G(`座って拍手`,`👏`,`seat`),"sit-thumbsup":G(`座ってグッド`,`👍`,`seat`)},lie:{"lie-back":dt(`あおむけ`,`🛌`,ct),"lie-back-legs-crossed":dt(`あおむけで脚を組む`,`🦶`,ct),"lie-side-head":dt(`横向きでほおづえ`,`🤳`,lt),"lie-prone-elbows":dt(`うつぶせでひじをつく`,`📖`,ut),"sleep-deep":dt(`ぐっすり寝る`,`😴`,lt),"sleep-bed":dt(`横になって寝る`,`💤`,lt)},kneel:{"kneel-idle":ft(`ひざをつく`,`🧎`),"kneel-one-knee":ft(`片ひざ`,`🤴`),"kneel-campfire":ft(`しゃがんで手をあたためる`,`🔥`)},feel:{wave:K(`手をふる`,`👋`),clap:K(`拍手`,`👏`),cheer:K(`よろこぶ`,`🙌`),laugh:K(`笑う`,`😄`),"bow-formal":K(`おじぎ`,`🙇`),"bow-casual":K(`軽いおじぎ`,`🙂`),yawn:K(`あくび`,`🥱`),nod:K(`うなずく`,`😊`),thankful:K(`ありがとう`,`🙏`),excited:K(`大よろこび`,`🤩`),victory:K(`勝利のポーズ`,`✌️`),salute:K(`敬礼`,`🫡`),"stretch-arms":K(`のびをする`,`🙆`),"stretch-neck":K(`首を回す`,`💆`),think:q(`考える`,`🤔`),sad:q(`しょんぼり`,`😞`),"look-around":q(`きょろきょろ`,`👀`),texting:q(`スマホをいじる`,`📱`)},dance:{"dance-step":q(`ステップ`,`💃`),"dance-chicken":q(`チキンダンス`,`🐔`),"dance-shopping-cart":q(`ショッピングカート`,`🛒`),"dance-twist":q(`ツイスト`,`🌀`),"dance-robot":q(`ロボットダンス`,`🤖`),"dance-macarena":q(`マカレナ`,`🎶`),"dance-runningman":q(`ランニングマン`,`🏃`),"dance-wave":q(`ウェーブ`,`🌊`),"dance-ballet":q(`バレエ`,`🩰`)}},mt=[{id:`sit`,label:`すわる`},{id:`lie`,label:`ねる`},{id:`kneel`,label:`ひざ`},{id:`feel`,label:`気持ち`},{id:`dance`,label:`ダンス`}],ht={};for(let{id:e}of mt)for(let[t,n]of Object.entries(pt[e]))ht[t]={...n,id:t,group:e,loop:n.loop??!0};var gt={"lie-back":`lie-back`,"lie-right":`lie-side-head`,"lie-left":`lie-side-head`,prone:`lie-prone-elbows`,wariza:`sit-floor`,"hug-knees":`sit-floor`,seiza:`kneel-idle`,sit:`sit-chair`,"sit-cross":`sit-chair`,"sit-relax":`sit-chair`,"sit-chin":`sit-chair`,"sit-swing":`sit-bench-swing`};function _t(e){return ht[e]??ht[gt[e]]??null}var J={Hips:`hips`,Spine:`spine`,Spine1:`chest`,Spine2:`upperChest`,Neck:`neck`,Head:`head`},vt=[[`Thumb`,`Thumb`,[`Metacarpal`,`Proximal`,`Distal`]],[`Index`,`Index`,[`Proximal`,`Intermediate`,`Distal`]],[`Middle`,`Middle`,[`Proximal`,`Intermediate`,`Distal`]],[`Ring`,`Ring`,[`Proximal`,`Intermediate`,`Distal`]],[`Pinky`,`Little`,[`Proximal`,`Intermediate`,`Distal`]]];for(let[e,t]of[[`Left`,`left`],[`Right`,`right`]]){J[`${e}Shoulder`]=`${t}Shoulder`,J[`${e}Arm`]=`${t}UpperArm`,J[`${e}ForeArm`]=`${t}LowerArm`,J[`${e}Hand`]=`${t}Hand`;for(let[n,r,i]of vt)i.forEach((i,a)=>J[`${e}Hand${n}${a+1}`]=`${t}${r}${i}`);J[`${e}UpLeg`]=`${t}UpperLeg`,J[`${e}Leg`]=`${t}LowerLeg`,J[`${e}Foot`]=`${t}Foot`,J[`${e}ToeBase`]=`${t}Toes`}var yt=[...new Set(Object.values(J))],bt={},xt=new Map,St=Promise.resolve();function Ct(e){let t=xt.get(e);return t===void 0?(Tt(e),null):typeof t==`string`?null:t}function wt(e){return xt.get(e)===`failed`}function Tt(e){let t=Object.entries(bt).find(([t])=>t.endsWith(`/${e}.fbx`))?.[1];t?(xt.set(e,`loading`),St=St.then(async()=>{try{let n=await fetch(await t());if(!n.ok)throw Error(`HTTP ${n.status}`);let r=await n.arrayBuffer(),{FBXLoader:i}=await De(async()=>{let{FBXLoader:e}=await import(`./FBXLoader-B4rpQMKy.js`).then(e=>e.n);return{FBXLoader:e}},__vite__mapDeps([0,1]),import.meta.url);xt.set(e,Ot(new i().parse(r,``)))}catch(t){console.warn(`[space] motion`,e,t),xt.set(e,`failed`)}})):xt.set(e,`failed`)}function Et(e){return J[e.replace(/^mixamorig\d*_?/,``)]}function Dt(e,t,n){let r=n,i=e.length;for(;r<i-2&&e[r+1]<=t;)r++;if(i<2||t<=e[0])return[0,0,0];if(t>=e[i-1])return[i-1,i-1,0];let a=e[r],o=e[r+1];return[r,r+1,o>a?(t-a)/(o-a):0]}function Ot(e){e.updateMatrixWorld(!0);let t=de.findByName(e.animations,`mixamo.com`)??e.animations[0];if(!t)throw Error(`no motion in the file`);let n=null;e.traverse(e=>{!n&&Et(e.name)===`hips`&&(n=e)});let r=n?.position.y??0;if(!(r>0))throw Error(`no hips to measure by`);let i=t.duration,a=Math.max(2,Math.round(i*30)+1),o=new Map,s=null,c=new z,l=new z,u=new z,d=new z,f=[0,0,0,0];for(let n of t.tracks){let t=/^(.+)\.(quaternion|position)$/.exec(n.name);if(!t)continue;let p=Et(t[1]),m=p&&e.getObjectByName(t[1]);if(!p||!m)continue;let h=n.times,g=n.values,_=0;if(t[2]===`quaternion`){m.getWorldQuaternion(c).invert(),m.parent?m.parent.getWorldQuaternion(l):l.identity();let e=new Float32Array(a*4);for(let t=0;t<a;t++){let[n,r,a]=Dt(h,Math.min(i,t/30),_);_=n,z.slerpFlat(f,0,g,n*4,g,r*4,a),u.fromArray(f).premultiply(l).multiply(c),t>0&&u.dot(d)<0&&u.set(-u.x,-u.y,-u.z,-u.w),d.copy(u),u.toArray(e,t*4)}o.set(p,e)}else if(p===`hips`){let e=new Float32Array(a*3);for(let t=0;t<a;t++){let[n,a,o]=Dt(h,Math.min(i,t/30),_);_=n;for(let i=0;i<3;i++)e[t*3+i]=(g[n*3+i]+(g[a*3+i]-g[n*3+i])*o)/r}let t=e[0],n=e[2];for(let r=0;r<a;r++)e[r*3]-=t,e[r*3+2]-=n;s=e}}return{duration:i,frames:a,bones:o,hips:s,hips0:s?s[1]:1}}var kt=[`hips`,`spine`,`chest`,`neck`,`leftUpperLeg`,`rightUpperLeg`,`leftLowerLeg`,`rightLowerLeg`,`leftFoot`,`rightFoot`,`leftUpperArm`,`rightUpperArm`,`leftLowerArm`,`rightLowerArm`],At=yt.filter(e=>!kt.includes(e)),jt=.3,Mt=.6,Nt=.12,Pt=4,Ft={idle:{leg:0,knee:0,arm:0,lean:0,bounce:0,crouch:0},walk:{leg:.38,knee:.45,arm:.32,lean:.03,bounce:.015,crouch:0},jog:{leg:.55,knee:.8,arm:.5,lean:.08,bounce:.03,crouch:0},run:{leg:.8,knee:1.25,arm:.75,lean:.2,bounce:.05,crouch:0},crouch:{leg:0,knee:0,arm:0,lean:0,bounce:0,crouch:1},sneak:{leg:.25,knee:.3,arm:.15,lean:0,bounce:.01,crouch:.85}},It={idle:0,walk:.85,jog:.62,run:.45,crouch:0,sneak:1.1},Lt=1.2,Y={thigh:1.1,knee:1.9,foot:.8,drop:.38,lean:.35},Rt=[[0,{thighL:-.15,thighR:.2,kneeL:.25,kneeR:.1,footL:.45,footR:.5,armUp:.9,armL:-1.3,armR:-1.1,elbow:.25,spine:-.1,neck:.05}],[.42,{thighL:-1.25,thighR:-.7,kneeL:1.9,kneeR:1.5,footL:.15,footR:.1,armUp:.85,armL:-.35,armR:-.2,elbow:.6,spine:.25,neck:-.2}],[.85,{thighL:-.4,thighR:-.2,kneeL:.45,kneeR:.35,footL:-.05,footR:-.05,armUp:.7,armL:.05,armR:.15,elbow:.35,spine:.12,neck:-.08}]],zt=[[0,{thighL:-.5,thighR:.45,kneeL:.5,kneeR:.35,footL:.3,footR:.55,armUp:.35,armL:.7,armR:-1.2,elbow:.5,spine:-.02,neck:.05}],[.42,{thighL:-1.35,thighR:.6,kneeL:.35,kneeR:1.7,footL:-.1,footR:.4,armUp:.55,armL:.9,armR:-1.3,elbow:.45,spine:.3,neck:-.25}],[.85,{thighL:-.6,thighR:-.1,kneeL:.4,kneeR:.7,footL:-.1,footR:.1,armUp:.6,armL:.3,armR:-.4,elbow:.4,spine:.2,neck:-.1}]],Bt={thigh:.6,knee:1.2,down:.06,up:.3};function Vt(e){return e*e*(3-2*e)}var Ht=[0,0,0,1],Ut=new z,Wt=new F;function Gt(e,t){let n=t=>{let n=Math.min(1,Math.max(0,e)),r=0;for(;r<t.length-2&&n>t[r+1][0];)r++;let[i,a]=t[r],[o,s]=t[r+1],c=Vt(Math.min(1,Math.max(0,(n-i)/(o-i)))),l={};for(let e of Object.keys(a))l[e]=a[e]+(s[e]-a[e])*c;return l},r=n(Rt);if(t<=0)return r;let i=n(zt);for(let e of Object.keys(r))r[e]+=(i[e]-r[e])*t;return r}function Kt(e){return e<0?0:e<Bt.down?Vt(e/Bt.down):1-Vt(Math.min(1,(e-Bt.down)/Bt.up))}var qt=class{vrm;phase=0;now={leg:0,knee:0,arm:0,lean:0,bounce:0,crouch:0};t=0;blinkAt=2;blinkFrom=-1;mouth=0;wasJump=!1;jumpFrom=0;leap=0;jumpW=0;landAt=-10;lastJump=Gt(1,0);asked=``;askedDef=null;waiting=!1;playing=null;clip=null;clipT=0;fadeT=0;fadeLen=0;from=new Map;fromHips=new F;downW=0;flip;hips0;hipsRest=new F;thighLen;shinLen;nodes=[];clipOnly=[];constructor(e){this.vrm=e,this.flip=e.meta?.metaVersion===`0`?-1:1;let t=this.bone(`hips`);this.hips0=t?.position.y??0,t&&this.hipsRest.copy(t.position),this.thighLen=this.bone(`leftLowerLeg`)?.position.length()||.4,this.shinLen=this.bone(`leftFoot`)?.position.length()||.4;for(let e of new Set([...kt,...yt])){let t=this.bone(e);t&&(this.nodes.push([e,t]),this.from.set(e,new z),At.includes(e)&&this.clipOnly.push(t))}}bone(e){return this.vrm.humanoid?.getNormalizedBoneNode(e)??null}set(e,t,n,r){let i=this.bone(e);i&&i.rotation.set(t*this.flip,n,r*this.flip)}get posing(){return this.downW}play(e,t){let n=e=>!!e&&e.body!==`stand`;this.fadeLen=n(e)===n(this.playing)?jt:Mt,this.fadeT=0;for(let[e,t]of this.nodes)this.from.get(e).copy(t.quaternion);this.fromHips.copy(this.bone(`hips`)?.position??this.hipsRest),this.playing=e,this.clip=t,this.clipT=0}ask(e,t){let n=_t(e),r=n?`${n.id}@${t??``}`:``;if(r!==this.asked){if(this.asked=r,this.askedDef=n,!n){this.playing&&this.play(null,null);return}this.waiting=!0}if(!this.waiting||!this.askedDef)return;let i=Ct(this.askedDef.id);i?(this.waiting=!1,this.play(this.askedDef,i)):wt(this.askedDef.id)&&(this.waiting=!1,this.playing&&this.play(null,null))}playClip(e){for(let e of this.clipOnly)e.quaternion.identity();let t=this.bone(`hips`);t&&(t.position.x=this.hipsRest.x,t.position.z=this.hipsRest.z);let n=this.playing,r=this.clip;if(n&&r){this.clipT+=e;let i=r.duration,a=n.loop?i>0?this.clipT%i:0:Math.min(this.clipT,i),o=Math.min(r.frames-1,a*30),s=Math.floor(o),c=Math.min(s+1,r.frames-1),l=o-s;for(let[e,t]of r.bones){let n=this.bone(e);if(!n)continue;let r=t;z.slerpFlat(Ht,0,r,s*4,r,c*4,l),n.quaternion.set(Ht[0]*this.flip,Ht[1],Ht[2]*this.flip,Ht[3])}let u=r.hips;if(t&&u){let e=e=>u[s*3+e]+(u[c*3+e]-u[s*3+e])*l,i=this.hips0,a=n.body===`seat`?e(1)-r.hips0+Nt:e(1);t.position.set(this.hipsRest.x+e(0)*i*this.flip,a*i,this.hipsRest.z+e(2)*i*this.flip)}}if(this.fadeT<this.fadeLen){this.fadeT+=e;let n=Vt(Math.min(1,this.fadeT/this.fadeLen));for(let[e,t]of this.nodes)Ut.copy(t.quaternion),t.quaternion.copy(this.from.get(e)).slerp(Ut,n);t&&(Wt.copy(t.position),t.position.lerpVectors(this.fromHips,Wt,n))}}update(e,t,n,r,i){this.t+=e,this.ask(t,i);let a=t===`jump`;a&&!this.wasJump&&(this.jumpFrom=this.t,this.leap=Math.min(1,Math.max(0,(this.now.leg-Ft.walk.leg)/(Ft.run.leg-Ft.walk.leg)))),!a&&this.wasJump&&(this.landAt=this.t),this.wasJump=a;let o=1-Math.exp(-e*10),s=!!this.askedDef||!!this.playing;if(this.downW+=((this.playing&&this.askedDef&&this.playing.body!==`stand`?1:0)-this.downW)*(1-Math.exp(-e*Pt)),a)this.now.crouch-=this.now.crouch*o;else{let r=s||!(t in Ft)?`idle`:t,i=Ft[r];for(let e of Object.keys(i))this.now[e]+=(i[e]-this.now[e])*o;this.phase+=n*It[r]*Math.PI*2*e}this.jumpW+=(+!!a-this.jumpW)*(1-Math.exp(-e*(a?30:16))),a&&(this.lastJump=Gt((this.t-this.jumpFrom)/Le,this.leap));let c=this.lastJump,l=this.jumpW,u=(e,t)=>e+(t-e)*l,d=Kt(this.t-this.landAt),f=this.now,p=Math.sin(this.phase),m=Math.sin(this.t*1.6)*.02,h=Math.max(0,Math.sin(this.phase+Math.PI/2))*f.knee,g=Math.max(0,Math.sin(this.phase-Math.PI/2))*f.knee,_=Bt.thigh*d,v=Bt.knee*d,y=f.crouch,b=u(-p*f.leg,c.thighL)-_-y*Y.thigh,x=u(p*f.leg,c.thighR)-_-y*Y.thigh,S=u(h+.05,c.kneeL)+v+y*Y.knee,C=u(g+.05,c.kneeR)+v+y*Y.knee;this.set(`leftUpperLeg`,b,0,0),this.set(`rightUpperLeg`,x,0,0),this.set(`leftLowerLeg`,S,0,0),this.set(`rightLowerLeg`,C,0,0),this.set(`leftFoot`,u(0,c.footL)+_-v-y*Y.foot,0,0),this.set(`rightFoot`,u(0,c.footR)+_-v-y*Y.foot,0,0);let w=Lt-u(0,c.armUp)-d*.35-y*.15;this.set(`leftUpperArm`,u(p*f.arm,c.armL)-d*.25-y*.35,0,-w+m*.5),this.set(`rightUpperArm`,u(-p*f.arm,c.armR)-d*.25-y*.35,0,w-m*.5);let T=u(.18+f.arm*.7,c.elbow)+d*.3+y*.3;this.set(`leftLowerArm`,0,-T,0),this.set(`rightLowerArm`,0,T,0);let E=1-l,D=f.lean+y*Y.lean;this.set(`spine`,u(D,c.spine)+m+d*.3,-p*f.arm*.15*E,0),this.set(`chest`,m*.5,-p*f.arm*.1*E,0),this.set(`neck`,u(-D*.6,c.neck)-d*.2,0,0),this.set(`hips`,0,0,0);let O=this.bone(`hips`);if(O){let e=this.thighLen*(1-Math.cos(_))+this.shinLen*(1-Math.cos(v-_));O.position.y=this.hips0*(1-y*Y.drop)+(-Math.abs(Math.cos(this.phase))*f.bounce*2+f.bounce)*(1-l)-e}this.playClip(e);let k=this.vrm.expressionManager;if(k){this.t>this.blinkAt&&(this.blinkFrom=this.t,this.blinkAt=this.t+2+Math.random()*3);let t=this.t-this.blinkFrom;k.setValue(`blink`,t<.15?1-Math.abs(t-.075)/.075:0),this.mouth+=((r?.35+.35*Math.abs(Math.sin(this.t*14)):0)-this.mouth)*(1-Math.exp(-e*18)),k.setValue(`aa`,this.mouth)}}},Jt=`dcneo-space`,Yt=`key`,Xt=`avatars`,Zt=`meta`;function Qt(){return new Promise((e,t)=>{let n=indexedDB.open(Jt,1);n.onupgradeneeded=()=>{let e=n.result;e.objectStoreNames.contains(Yt)||e.createObjectStore(Yt),e.objectStoreNames.contains(Xt)||e.createObjectStore(Xt,{keyPath:`h`}),e.objectStoreNames.contains(Zt)||e.createObjectStore(Zt,{keyPath:`h`})},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)})}async function X(e,t,n){let r=await Qt();try{return await new Promise((i,a)=>{let o=r.transaction([e],t),s=n(o.objectStore(e));o.oncomplete=()=>i(s?s.result:void 0),o.onerror=()=>a(o.error),o.onabort=()=>a(o.error)})}finally{r.close()}}var $t=null;function en(){return $t??=(async()=>{let e=await X(Yt,`readonly`,e=>e.get(`k`));if(e)return e;let t=await crypto.subtle.generateKey({name:`AES-GCM`,length:256},!1,[`encrypt`,`decrypt`]);await X(Yt,`readwrite`,e=>e.add(t,`k`)).catch(()=>{});let n=await X(Yt,`readonly`,e=>e.get(`k`));if(!n)throw Error(`no key`);return n})().catch(e=>{throw $t=null,e}),$t}async function tn(e){try{let t=await X(Xt,`readonly`,t=>t.get(e));if(!t)return null;try{let n=await crypto.subtle.decrypt({name:`AES-GCM`,iv:t.iv},await en(),t.data);return X(Zt,`readwrite`,n=>void n.put({h:e,size:t.data.byteLength,used:Date.now()})).catch(()=>{}),{k:t.k,data:n}}catch{return await nn(e).catch(()=>{}),null}}catch{return null}}async function nn(e){await X(Xt,`readwrite`,t=>void t.delete(e)),await X(Zt,`readwrite`,t=>void t.delete(e))}var rn=`space-perf`,an=33.4,on=6e4,sn=1e3;function cn(){try{return localStorage.getItem(rn)===`legacy`}catch{return!1}}function ln(e=200){return new Promise(t=>{let n=!1,r=()=>{n||(n=!0,clearTimeout(i),t())},i=setTimeout(r,e);requestAnimationFrame(()=>setTimeout(r,0))})}function un(e,t){return e.length?e[Math.min(e.length-1,Math.floor(t*e.length))]:0}function dn(e){let t=[...e].sort((e,t)=>e-t);return{p50:un(t,.5),p95:un(t,.95),p99:un(t,.99),max:t.length?t[t.length-1]:0}}var fn=1e3;function pn(e){return Math.max(an,e*2)}var Z=e=>Math.round(e*10)/10,mn=class{mode;gaps=[];work=[];calls=0;tris=0;last=0;since=performance.now();watches=new Set;hitches=0;limits=null;constructor(e){this.mode=e}frame(e,t,n,r,i=0){let a=this.last?e-this.last:0;if(!(a>fn)&&a>0){let e=pn(i);this.limits=this.limits?[Math.min(this.limits[0],e),Math.max(this.limits[1],e)]:[e,e],this.gaps.push(a),a>e&&this.hitches++;for(let t of this.watches)a>t.worst&&(t.worst=a),a>e&&t.hitches++,t.limit=Math.max(t.limit,e)}for(let t of this.watches)t.shownAt!==null&&e-t.shownAt>sn&&this.endWatch(t,e);this.last=e,this.work.push(t),this.calls+=n.calls,this.tris+=n.triangles,e-this.since>=on&&this.summary(e,n,r)}watch(e){let t={label:e,start:performance.now(),shownAt:null,worst:0,hitches:0,limit:an,steps:{}};return this.watches.add(t),{steps:t.steps,shown:()=>{t.steps.total=performance.now()-t.start,t.shownAt=performance.now()},failed:()=>this.watches.delete(t)}}endWatch(e,t){this.watches.delete(e);let n=Object.entries(e.steps).map(([e,t])=>`${e} ${Math.round(t)}`).join(` `);console.info(`[space] avatar shown (${e.label}, ${this.mode}): ${n} ms; worst frame ${Z(e.worst)}ms, ${e.hitches} over ${Z(e.limit)}ms, till ${Math.round(t-e.start)}ms`)}summary(e,t,n){let r=Math.max(1,this.work.length),i=dn(this.gaps),a=dn(this.work),o=performance.memory,s=o?`${Math.round(o.usedJSHeapSize/1048576)}MB`:`-`,[c,l]=this.limits??[an,an],u=c===l?`${Z(c)}`:`${Z(c)}-${Z(l)}`;console.info(`[space] perf ${Math.round((e-this.since)/1e3)}s (${this.mode}) frames ${this.gaps.length} gap p50/p95/p99/max ${Z(i.p50)}/${Z(i.p95)}/${Z(i.p99)}/${Z(i.max)}ms over${u} ${this.hitches} work p50/p95/max ${Z(a.p50)}/${Z(a.p95)}/${Z(a.max)}ms draw calls ${Math.round(this.calls/r)} tris ${Math.round(this.tris/r)} programs ${t.programs} textures ${t.textures} geometries ${t.geometries} avatars ${n} heap ${s}`),this.gaps=[],this.hitches=0,this.limits=null,this.work=[],this.calls=0,this.tris=0,this.since=e}left(e){let t=performance.memory,n=t?`${Math.round(t.usedJSHeapSize/1048576)}MB`:`-`;console.info(`[space] left (${this.mode}): programs ${e.programs} textures ${e.textures} geometries ${e.geometries} heap ${n}`)}},hn=`spaceFromUnitypackage`;async function gn(e,t,n={},r=!1){let i=performance.now(),a=async e=>{n[e]=(n[e]??0)+performance.now()-i,r||await ln(),i=performance.now()},o;if(e){let{vrmFromUnityPackage:e}=await De(async()=>{let{vrmFromUnityPackage:e}=await import(`./vrc-import-1QTe-XNP.js`).then(e=>e.t);return{vrmFromUnityPackage:e}},__vite__mapDeps([2,0,1,3,4]),import.meta.url);o=await e(t),o.scene.userData[hn]=!0,await a(`parse`)}else{let e=new xe;e.register(e=>new ye(e,{autoUpdateHumanBones:!0}));let n=await e.parseAsync(t,``),r=n.userData.vrm;if(!r)throw Error(`not a VRM`);await a(`parse`),H.removeUnnecessaryVertices(n.scene),await a(`vertices`),H.combineSkeletons(n.scene),H.rotateVRM0(r),await a(`skeleton`),o=r}return await Se(o.scene).catch(()=>{}),await a(`textures`),Me(o.scene),yn(o.scene),n.materials=performance.now()-i,o}function _n(e){let t=new Set;if(typeof ImageBitmap<`u`)for(let n of W(e.scene))n.image instanceof ImageBitmap&&t.add(n.image);H.deepDispose(e.scene);for(let e of t)e.close()}var vn=1;function yn(e,t=55){let n=1/Math.tan(i.degToRad(t)/2),r=new Set;return e.traverse(e=>{let t=e;if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material]){let t=e;t.isMToonMaterial&&!r.has(t)&&t.outlineWidthMode===U.ScreenCoordinates&&(r.add(t),t.outlineWidthFactor=t.outlineWidthFactor*vn/n,t.outlineWidthMode=U.WorldCoordinates)}}),r.size}var bn=30,xn={min:.3,max:30},Sn={min:.05,max:50},Cn=.008,wn=class{camera;eye;things=new Map;ray=new u;held=null;at=new F;turned=new z;moved=!1;nudged=!1;onHold=null;constructor(e,t=e){this.camera=e,this.eye=t,this.ray.far=bn}get holding(){return this.held!==null}get heldThing(){return this.held}add(e,t={}){this.things.set(e,t)}remove(e){this.held===e&&this.drop(),this.things.delete(e)}aimed(e){if(this.things.size===0)return null;this.ray.setFromCamera(new t(e?.x??0,e?.y??0),this.camera);for(let e of this.ray.intersectObjects([...this.things.keys()],!0))for(let t=e.object;t;t=t.parent)if(this.things.has(t))return t;return null}grab(e){let t=e&&this.aimed(e)||this.aimed();if(!t)return!1;this.held=t,this.moved=this.nudged=!1,this.onHold?.(!0),this.eye.updateMatrixWorld(),t.updateMatrixWorld();let n=t.getWorldPosition(new F);this.at.copy(this.eye.worldToLocal(n));let r=this.eye.getWorldQuaternion(new z);return this.turned.copy(r.invert().multiply(t.getWorldQuaternion(new z))),this.things.get(t)?.onGrab?.(t),!0}drop(){let e=this.held;if(!e)return;this.held=null;let t=this.things.get(e);this.moved&&t?.onChange?.(e,!0),t?.onDrop?.(e),this.onHold?.(!1)}turn(e,t,n){if(this.held){if(n){let t=this.eye.getWorldQuaternion(new z),n=t.clone().multiply(this.turned);n.premultiply(new z().setFromAxisAngle(new F(0,1,0),e*Cn)),this.turned.copy(t.invert().multiply(n))}else{let n=new z().setFromAxisAngle(new F(0,1,0),e*Cn),r=new z().setFromAxisAngle(new F(1,0,0),t*Cn);this.turned.premultiply(n.multiply(r))}this.nudged=!0}}square(){if(!this.held)return;this.eye.updateMatrixWorld();let e=this.eye.getWorldQuaternion(new z),t=e.clone().multiply(this.turned);this.turned.copy(e.invert().multiply(En(t))),this.nudged=!0}push(e){if(!this.held)return;let t=this.at.length();if(t<1e-6)return;let n=Math.min(xn.max,Math.max(xn.min,t*Math.exp(-e*.0015)));this.at.multiplyScalar(n/t),this.nudged=!0}resize(e){let t=this.held;if(!t)return;let n=Math.min(Sn.max,Math.max(Sn.min,t.scale.x*Math.exp(-e*.0015)));t.scale.setScalar(n),this.nudged=!0}follow(){let e=this.held;if(!e)return;if(!e.parent)return this.drop();this.eye.updateMatrixWorld();let t=this.eye.localToWorld(this.at.clone()),n=this.eye.getWorldQuaternion(new z).multiply(this.turned);e.parent.updateMatrixWorld();let r=e.parent.getWorldQuaternion(new z),i=e.parent.worldToLocal(t),a=r.invert().multiply(n),o=this.nudged||i.distanceToSquared(e.position)>1e-8||a.angleTo(e.quaternion)>1e-4;e.position.copy(i),e.quaternion.copy(a),e.updateMatrixWorld(!0),this.nudged=!1,o&&(this.moved=!0,this.things.get(e)?.onChange?.(e,!1))}dispose(){this.held=null,this.onHold=null,this.things.clear()}},Tn=Math.PI/2;function En(e){let t=new p().setFromQuaternion(e,`YXZ`);return t.y=Math.round(t.y/Tn)*Tn,t.z=Math.round(t.z/Tn)*Tn,new z().setFromEuler(t)}var Dn={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},Q=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},On=new ue(-1,1,1,-1,0,1),kn=new class extends j{constructor(){super(),this.setAttribute(`position`,new l([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new l([0,2,0,0,2,0],2))}},An=class{constructor(e){this._mesh=new n(kn,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,On)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},jn=class extends Q{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof B?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=V.clone(e.uniforms),this.material=new B({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new An(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Mn=class extends Q{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Nn=class extends Q{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Pn=class{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){let r=e.getSize(new t);this._width=r.width,this._height=r.height,n=new o(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:D}),n.texture.name=`EffectComposer.rt1`}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jn(Dn),this.copyPass.material.blending=0,this.timer=new ie}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}Mn!==void 0&&(r instanceof Mn?n=!0:r instanceof Nn&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let n=this.renderer.getSize(new t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Fn=class extends Q{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new A}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},In={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:`x`,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new t},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new L},cameraProjectionMatrixInverse:{value:new L},cameraWorldMatrix:{value:new L},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new F(-1,-1,-1)},sceneBoxMax:{value:new F(1,1,1)}},vertexShader:`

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
		}`},Ln={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Rn={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function zn(t=5){let n=Math.floor(t)%2==0?Math.floor(t)+1:Math.floor(t),r=Bn(n),i=r.length,a=new Uint8Array(i*4);for(let e=0;e<i;++e){let t=r[e],n=2*Math.PI*t/i,o=new F(Math.cos(n),Math.sin(n),0).normalize();a[e*4]=(o.x*.5+.5)*255,a[e*4+1]=(o.y*.5+.5)*255,a[e*4+2]=127,a[e*4+3]=255}let o=new e(a,n,n);return o.wrapS=c,o.wrapT=c,o.needsUpdate=!0,o}function Bn(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var Vn={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:Hn(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new t},cameraProjectionMatrixInverse:{value:new L},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Hn(e,t,n){let r=Un(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function Un(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new F(Math.cos(a),Math.sin(a),o))}return r}var Wn=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,ee=v-w+2*d,A=g-1+3*d,te=_-1+3*d,ne=v-1+3*d,j=c&255,M=l&255,N=u&255,re=this.perm[j+this.perm[M+this.perm[N]]]%12,ie=this.perm[j+y+this.perm[M+b+this.perm[N+x]]]%12,ae=this.perm[j+S+this.perm[M+C+this.perm[N+w]]]%12,P=this.perm[j+1+this.perm[M+1+this.perm[N+1]]]%12,F=.6-g*g-_*_-v*v;F<0?r=0:(F*=F,r=F*F*this._dot3(this.grad3[re],g,_,v));let I=.6-T*T-E*E-D*D;I<0?i=0:(I*=I,i=I*I*this._dot3(this.grad3[ie],T,E,D));let L=.6-O*O-k*k-ee*ee;L<0?a=0:(L*=L,a=L*L*this._dot3(this.grad3[ae],O,k,ee));let R=.6-A*A-te*te-ne*ne;return R<0?o=0:(R*=R,o=R*R*this._dot3(this.grad3[P],A,te,ne)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,ee=T>E?8:0,A=w>D?4:0,te=T>D?2:0,ne=+(E>D),j=O+k+ee+A+te+ne,M=+(a[j][0]>=3),N=+(a[j][1]>=3),re=+(a[j][2]>=3),ie=+(a[j][3]>=3),ae=+(a[j][0]>=2),P=+(a[j][1]>=2),F=+(a[j][2]>=2),I=+(a[j][3]>=2),L=+(a[j][0]>=1),R=+(a[j][1]>=1),oe=+(a[j][2]>=1),se=+(a[j][3]>=1),ce=w-M+c,le=T-N+c,ue=E-re+c,de=D-ie+c,z=w-ae+2*c,B=T-P+2*c,fe=E-F+2*c,pe=D-I+2*c,me=w-L+3*c,he=T-R+3*c,V=E-oe+3*c,ge=D-se+3*c,_e=w-1+4*c,ve=T-1+4*c,ye=E-1+4*c,H=D-1+4*c,U=h&255,be=g&255,xe=_&255,Se=v&255,Ce=o[U+o[be+o[xe+o[Se]]]]%32,we=o[U+M+o[be+N+o[xe+re+o[Se+ie]]]]%32,Te=o[U+ae+o[be+P+o[xe+F+o[Se+I]]]]%32,Ee=o[U+L+o[be+R+o[xe+oe+o[Se+se]]]]%32,De=o[U+1+o[be+1+o[xe+1+o[Se+1]]]]%32,W=.6-w*w-T*T-E*E-D*D;W<0?l=0:(W*=W,l=W*W*this._dot4(i[Ce],w,T,E,D));let Oe=.6-ce*ce-le*le-ue*ue-de*de;Oe<0?u=0:(Oe*=Oe,u=Oe*Oe*this._dot4(i[we],ce,le,ue,de));let ke=.6-z*z-B*B-fe*fe-pe*pe;ke<0?d=0:(ke*=ke,d=ke*ke*this._dot4(i[Te],z,B,fe,pe));let Ae=.6-me*me-he*he-V*V-ge*ge;Ae<0?f=0:(Ae*=Ae,f=Ae*Ae*this._dot4(i[Ee],me,he,V,ge));let je=.6-_e*_e-ve*ve-ye*ye-H*H;return je<0?p=0:(je*=je,p=je*je*this._dot4(i[De],_e,ve,ye,H)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},Gn=class t extends Q{constructor(e,t,n=512,r=512,i,a,c){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=zn(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new o(this.width,this.height,{type:D,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new B({defines:Object.assign({},In.defines),uniforms:V.clone(In.uniforms),vertexShader:In.vertexShader,fragmentShader:In.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new s,this.normalMaterial.blending=0,this.pdMaterial=new B({defines:Object.assign({},Vn.defines),uniforms:V.clone(Vn.uniforms),vertexShader:Vn.vertexShader,fragmentShader:Vn.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new B({defines:Object.assign({},Ln.defines),uniforms:V.clone(Ln.uniforms),vertexShader:Ln.vertexShader,fragmentShader:Ln.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new B({uniforms:V.clone(Dn.uniforms),vertexShader:Dn.vertexShader,fragmentShader:Dn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new B({uniforms:V.clone(Rn.uniforms),vertexShader:Rn.vertexShader,fragmentShader:Rn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new An(null),this._originalClearColor=new A,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),c!==void 0&&this.updatePdMaterial(c)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e===void 0?(this.depthTexture=new _,this.depthTexture.format=g,this.depthTexture.type=me,this.normalRenderTarget=new o(this.width,this.height,{minFilter:C,magFilter:C,type:D,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0):(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1);let n=+!!this.normalTexture,r=this.depthTexture===this.normalTexture?`w`:`x`;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=r,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=r,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Hn(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case t.OUTPUT.Off:break;case t.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(t=64){let n=new Wn,r=t*t*4,i=new Uint8Array(r);for(let e=0;e<t;e++)for(let r=0;r<t;r++){let a=e,o=r;i[(e*t+r)*4]=(n.noise(a,o)*.5+.5)*255,i[(e*t+r)*4+1]=(n.noise(a+t,o)*.5+.5)*255,i[(e*t+r)*4+2]=(n.noise(a,o+t)*.5+.5)*255,i[(e*t+r)*4+3]=(n.noise(a+t,o+t)*.5+.5)*255}let a=new e(i,t,t,ne,x);return a.wrapS=c,a.wrapT=c,a.needsUpdate=!0,a}};Gn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Kn={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new A(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},qn=class e extends Q{constructor(e,n=1,r,i){super(),this.strength=n,this.radius=r,this.threshold=i,this.resolution=e===void 0?new t(256,256):new t(e.x,e.y),this.clearColor=new A(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new o(a,s,{type:D,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new o(a,s,{type:D,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new o(a,s,{type:D,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),a=Math.round(a/2),s=Math.round(s/2)}let c=Kn;this.highPassUniforms=V.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new B({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new t(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=V.clone(Dn.uniforms),this.blendMaterial=new B({uniforms:this.copyUniforms,vertexShader:Dn.vertexShader,fragmentShader:Dn.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new A,this._oldClearAlpha=1,this._basic=new I,this._fsQuad=new An(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let r=Math.round(e/2),i=Math.round(n/2);this.renderTargetBright.setSize(r,i);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(r,i),this.renderTargetsVertical[e].setSize(r,i),this.separableBlurMaterials[e].uniforms.invSize.value=new t(1/r,1/i),r=Math.round(r/2),i=Math.round(i/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let n=[],r=e/3;for(let t=0;t<e;t++)n.push(.39894*Math.exp(-.5*t*t/(r*r))/r);let i=[],a=[];for(let t=1;t<e;t+=2){let r=n[t],o=t+1<e?n[t+1]:0,s=r+o;i.push((t*r+(t+1)*o)/s),a.push(s)}return new B({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new t(.5,.5)},direction:{value:new t(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:i},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new B({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};qn.BlurDirectionX=new t(1,0),qn.BlurDirectionY=new t(0,1);var Jn={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Yn=class extends Q{constructor(){super(),this.isOutputPass=!0,this.uniforms=V.clone(Jn.uniforms),this.material=new S({name:Jn.name,uniforms:this.uniforms,vertexShader:Jn.vertexShader,fragmentShader:Jn.fragmentShader}),this._fsQuad=new An(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},he.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Xn={map:4096,half:21,bias:-4e-4,normalBias:.025,radius:3},Zn={hemi:.15,sun:1.25,env:.25,probe:.5,exposure:.75,fog:1.8},Qn={strength:.2,radius:.4,threshold:1.3},$n={strength:.06,radius:.15,threshold:3};function er(e,t,r){let i=new oe(10,48,24),a=t.clone(),o=t.clone().lerp(new A(16777215),.25),s=r.clone(),c=i.attributes.position,l=new Float32Array(c.count*3),u=new A;for(let e=0;e<c.count;e++){let t=c.getY(e)/10;t>=0?u.copy(o).lerp(a,Math.min(1,t*1.6)):u.copy(o).lerp(s,Math.min(1,-t*4)),l.set([u.r,u.g,u.b],e*3)}i.setAttribute(`color`,new fe(l,3));let d=new I({vertexColors:!0,side:1}),f=new M;f.add(new n(i,d));let p=new oe(1.2,16,8),m=new I({color:new A(1.8,1.7,1.5)}),h=new n(p,m);h.position.set(-3,7,5),f.add(h);let g=new ve(e),_=g.fromScene(f,.02);return g.dispose(),i.dispose(),d.dispose(),p.dispose(),m.dispose(),_.texture}var tr=class{composer;gtao;bloom;constructor(e,n,r){let i=e.getDrawingBufferSize(new t),a=Math.max(1,i.x),s=Math.max(1,i.y),c=new o(a,s,{type:D,samples:4});this.composer=new Pn(e,c),this.composer.addPass(new Fn(n,r)),this.gtao=new Gn(n,r,a,s),this.gtao.updateGtaoMaterial({radius:.35,distanceExponent:1,thickness:1,scale:1,samples:16}),this.gtao.blendIntensity=.45;let l=this.gtao,u=l._overrideVisibility.bind(this.gtao);l._overrideVisibility=()=>{u(),n.traverse(e=>{e.isSprite&&e.visible&&(e.visible=!1,l._visibilityCache.push(e))})},this.composer.addPass(this.gtao),this.bloom=new qn(new t(a,s),Qn.strength,Qn.radius,Qn.threshold),this.composer.addPass(this.bloom),this.composer.addPass(new Yn)}setBloom(e){this.bloom.strength=e.strength,this.bloom.radius=e.radius,this.bloom.threshold=e.threshold}setSize(e,t,n){this.composer.setPixelRatio(n),this.composer.setSize(Math.max(1,e),Math.max(1,t))}render(){this.composer.render()}dispose(){this.gtao.dispose(),this.bloom.dispose(),this.composer.dispose()}},nr=class{static fromCubeTexture(e){let t=0,n=new F,r=new F,i=new A,a=[0,0,0,0,0,0,0,0,0],o=new pe,s=o.coefficients;for(let o=0;o<6;o++){let c=e.image[o],l=c.width,u=c.height,d=document.createElement(`canvas`);d.width=l,d.height=u;let f=d.getContext(`2d`);f.drawImage(c,0,0,l,u);let p=f.getImageData(0,0,l,u),m=p.data,h=p.width,g=2/h;for(let c=0,l=m.length;c<l;c+=4){i.setRGB(m[c]/255,m[c+1]/255,m[c+2]/255),rr(i,e.colorSpace);let l=c/4,u=-1+(l%h+.5)*g,d=1-(Math.floor(l/h)+.5)*g;switch(o){case 0:n.set(-1,d,-u);break;case 1:n.set(1,d,u);break;case 2:n.set(-u,1,-d);break;case 3:n.set(-u,-1,d);break;case 4:n.set(-u,d,1);break;case 5:n.set(u,d,-1)}let f=n.lengthSq(),p=4/(Math.sqrt(f)*f);t+=p,r.copy(n).normalize(),pe.getBasisAt(r,a);for(let e=0;e<9;e++)s[e].x+=a[e]*i.r*p,s[e].y+=a[e]*i.g*p,s[e].z+=a[e]*i.b*p}}let c=4*Math.PI/t;for(let e=0;e<9;e++)s[e].x*=c,s[e].y*=c,s[e].z*=c;return new re(o)}static async fromCubeRenderTarget(e,t){let n=e.coordinateSystem===2e3?-1:1,r=0,i=new F,a=new F,o=new A,s=[0,0,0,0,0,0,0,0,0],c=new pe,l=c.coefficients,u=t.texture.type,d=t.width,f;e.isWebGLRenderer&&(f=u===1015?new Float32Array(d*d*4):u===1016?new Uint16Array(d*d*4):new Uint8Array(d*d*4));for(let c=0;c<6;c++){e.isWebGLRenderer?await e.readRenderTargetPixelsAsync(t,0,0,d,d,f,c):f=await e.readRenderTargetPixelsAsync(t,0,0,d,d,0,c);let p=2/d;for(let e=0,m=f.length;e<m;e+=4){let m,h,g;u===1015?(m=f[e],h=f[e+1],g=f[e+2]):u===1016?(m=P.fromHalfFloat(f[e]),h=P.fromHalfFloat(f[e+1]),g=P.fromHalfFloat(f[e+2])):(m=f[e]/255,h=f[e+1]/255,g=f[e+2]/255),o.setRGB(m,h,g),rr(o,t.texture.colorSpace);let _=e/4,v=(1-(_%d+.5)*p)*n,y=1-(Math.floor(_/d)+.5)*p;switch(c){case 0:i.set(-1*n,y,v*n);break;case 1:i.set(1*n,y,-v*n);break;case 2:i.set(v,1,-y);break;case 3:i.set(v,-1,y);break;case 4:i.set(v,y,1);break;case 5:i.set(-v,y,-1)}let b=i.lengthSq(),x=4/(Math.sqrt(b)*b);r+=x,a.copy(i).normalize(),pe.getBasisAt(a,s);for(let e=0;e<9;e++)l[e].x+=s[e]*o.r*x,l[e].y+=s[e]*o.g*x,l[e].z+=s[e]*o.b*x}}let p=4*Math.PI/r;for(let e=0;e<9;e++)l[e].x*=p,l[e].y*=p,l[e].z*=p;return new re(c)}};function rr(e,t){switch(t){case y:e.convertSRGBToLinear();break;case te:case``:break;default:console.warn(`WARNING: LightProbeGenerator convertColorToLinear() encountered an unsupported color space.`)}return e}var ir={texels:112,rays:40,reach:6};function ar(e,t,n,r,i,a,o,s){let c=s,l=-1,u=0;for(let s=0;s<e.length;s++){let d=e[s],f=0,p=c,m=0,h=!1;for(let e=0;e<3&&!h;e++){let s=e===0?t-d.x:e===1?n-d.y:r-d.z,c=e===0?i:e===1?a:o,l=e===0?d.hx:e===1?d.hy:d.hz;if(Math.abs(c)<1e-9){(s<-l||s>l)&&(h=!0);continue}let u=(-l-s)/c,g=(l-s)/c;if(u>g){let e=u;u=g,g=e}u>f&&(f=u,m=e),g<p&&(p=g),f>p&&(h=!0)}!h&&f>1e-4&&f<c&&(c=f,l=s,u=m)}return[l,c,u]}var or=new Map;function sr(t,n,r){let i=JSON.stringify([t,n,r]),a=or.get(i);if(a)return a;let o=ir.texels,s=ir.rays,c=new Uint8Array(o*o*4),l=new Uint16Array(o*o*4),u=P.toHalfFloat,d=n.map(e=>new A(e.color)),f=[],p=Math.ceil(Math.sqrt(s));for(let e=0;e<p;e++)for(let t=0;t<p;t++){let n=(e+.5)/p,r=(t+.5)/p,i=Math.sqrt(n),a=2*Math.PI*r+.37*e;f.push([i*Math.cos(a),Math.sqrt(Math.max(0,1-n)),i*Math.sin(a)])}for(let e=0;e<o;e++){let i=(e+.5)/o,a=t/2-t*i;for(let i=0;i<o;i++){let s=-t/2+t*((i+.5)/o),p=0,m=0,h=0,g=0;for(let[e,t,r]of f){let[i,,o]=ar(n,s,.002,a,e,t,r,ir.reach);if(i<0){p++;continue}let c=o===1?1:.55,l=d[i];m+=l.r*c,h+=l.g*c,g+=l.b*c}let _=p/f.length,v=(e*o+i)*4,y=Math.max(.2,_);c[v]=c[v+1]=c[v+2]=Math.round(y*255),c[v+3]=255;let b=r/f.length/y;l[v]=u(m*b),l[v+1]=u(h*b),l[v+2]=u(g*b),l[v+3]=u(1)}}let m=t=>{let n=new e(t,o,o,ne,t instanceof Uint16Array?D:x);return n.magFilter=ee,n.minFilter=ee,n.colorSpace=``,n.needsUpdate=!0,n},h={ao:m(c),light:m(l)};return or.set(i,h),h}function cr(e,t,n){let r=e.attributes.position,i=e.attributes.normal,a=new Float32Array(r.count*3),o=new A;for(let e=0;e<r.count;e++){let s=t/2+r.getY(e),c=i.getY(e);if(c>.5)o.setRGB(1,1,1);else if(c<-.5)o.setRGB(.3,.3,.3);else{let e=Math.exp(-s/.22);o.setRGB(1,1,1).lerp(n,e*.25).multiplyScalar(1-.38*e)}a.set([o.r,o.g,o.b],e*3)}e.setAttribute(`color`,new fe(a,3))}var $={across:3,half:9,y:1,cube:32},lr=class{probe;sh=[];done=!1;gone=!1;constructor(e){this.probe=e}get ready(){return this.done}async make(e,t,n){let i=new _e($.cube,{type:D}),a=new r(.05,80,i);t.add(a);let o=$.across;try{for(let r=0;r<o;r++)for(let s=0;s<o;s++){if(this.gone)return;a.position.set(-$.half+2*$.half*s/(o-1),$.y,-$.half+2*$.half*r/(o-1)),a.updateMatrixWorld();let c=[];for(let e of t.children)e===a||e.isLight||n.has(e)||!e.visible||(e.visible=!1,c.push(e));let l=this.probe.intensity;this.probe.intensity=0;try{a.update(e,t)}finally{this.probe.intensity=l;for(let e of c)e.visible=!0}let u=await nr.fromCubeRenderTarget(e,i);this.sh.push(u.sh)}this.done=!this.gone}finally{t.remove(a),i.dispose()}}at(e,t,n=1){if(!this.done)return;let r=$.across,a=i.clamp((e+$.half)/(2*$.half)*(r-1),0,r-1),o=i.clamp((t+$.half)/(2*$.half)*(r-1),0,r-1),s=Math.min(r-2,Math.floor(a)),c=Math.min(r-2,Math.floor(o)),l=a-s,u=o-c,d=this.probe.sh.coefficients;for(let e=0;e<9;e++)d[e].set(0,0,0);let f=(e,t,i)=>{let a=this.sh[t*r+e].coefficients;for(let e=0;e<9;e++)d[e].addScaledVector(a[e],i*n)};f(s,c,(1-l)*(1-u)),f(s+1,c,l*(1-u)),f(s,c+1,(1-l)*u),f(s+1,c+1,l*u)}dark(){for(let e of this.probe.sh.coefficients)e.set(0,0,0)}stop(){this.gone=!0,this.dark()}},ur={k:1.3,m:.3},dr=6;function fr(e,t){let n=t||!!e.userData.spaceFromUnitypackage;e.traverse(e=>{let t=e;if(n||!t.isMesh||!t.geometry?.attributes?.position){e.frustumCulled=!1;return}let r=t.geometry;r.boundingSphere||r.computeBoundingSphere();let i=r.boundingSphere;if(!i||!Number.isFinite(i.radius)||i.radius<=0){e.frustumCulled=!1;return}let a=i.clone();a.radius=a.radius*ur.k+ur.m,t.isSkinnedMesh?t.boundingSphere=a:r.boundingSphere=a,e.frustumCulled=!0})}var pr=-13.85,mr=1.8,hr=3.6,gr=2.4,_r=[{id:`low`,label:`低`,width:512},{id:`mid`,label:`中`,width:1024},{id:`high`,label:`高`,width:2048}],vr=`space-mirror-quality`;function yr(){let e=localStorage.getItem(vr);return _r.some(t=>t.id===e)?e:`mid`}function br(e){localStorage.setItem(vr,e)}function xr(e){let t=_r.find(t=>t.id===e)?.width??1024;return[t,Math.round(t*gr/hr)]}var Sr={start:3.4,min:1.4,max:9},Cr={start:.22,min:-.35,max:1.2},wr=100,Tr={stiff:160,damp:12.6},Er={right:.6,up:1.4,back:1.6};function Dr(e,t=new F){let n=Math.sin(e),r=Math.cos(e);return t.set(-r*Er.right-n*Er.back,Er.up,n*Er.right-r*Er.back).setLength(10)}var Or={start:.05,min:-1.35,max:1.35},kr=.32;function Ar(){return Math.min(window.devicePixelRatio||1,1.5)}var jr={start:30,min:6,max:48},Mr={start:.95,min:.2,max:1.52},Nr=.07,Pr=class{fight=null;camera;yaw=Math.PI;firstPerson=!1;pitch=Cr.start;dist=Sr.start;wheelPast=0;myScale=1;holder;eyeRig=new ce;lastTarget=new F;spring={s:0,v:0,off:new F,turn:new z};heldView=!1;renderer;scene=new M;sun=new a(16777215,1.6);hemi=new T(16777215,9080729,1.6);probe=new re;probes=null;still=new Set;giBoxes=[];floorReal=null;plainLight=null;worldDef=ze(void 0);roomParts=[];other=null;roomLook=null;me=new d;vrm=null;vrmMotion=null;myWear=null;myWearNow=void 0;myFace=void 0;myMark=void 0;myFigure=null;mySaid=null;eye=1.35;baseEye=1.35;crouch=0;poseEye=1;figures=new Map;disposables=[];loads=Promise.resolve();disposed=!1;mirror=null;mirrorQuality;light=!1;mirrorSkip=0;god;legacy=cn();perf=new mn(this.legacy?`legacy`:`prepared`);warm=null;look=`plain`;post=null;env=null;dual=[];shadeCount=0;size={w:1,h:1};eyeTarget=new F;headAt=new F;springTurn=new z;seenPeers=new Set;constructor(e,t,n=`mid`,r={}){this.mirrorQuality=n,this.god=!!r.god,this.god&&(this.pitch=Mr.start,this.dist=jr.start,this.yaw=0),this.renderer=new ge({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Ar()),this.renderer.outputColorSpace=y,this.renderer.info.autoReset=!1,this.camera=new f(55,1,.05,200);let i=new A(12572912);this.scene.background=i,this.scene.fog=this.god?new w(i,60,120):new w(i,18,48),this.scene.add(this.hemi),this.scene.add(this.probe),Dr(this.yaw,this.sun.position),this.scene.add(this.sun);let a=this.scene.children.length;this.build(),this.roomParts=this.scene.children.slice(a);for(let e of this.roomParts)e!==this.mirror&&this.still.add(e);this.god||this.scene.add(this.me),this.myFigure=new Fr(t,null),this.me.add(this.myFigure.group),this.holder=new wn(this.camera,this.eyeRig),this.holder.onHold=e=>this.holdView(e),this.scene.onBeforeRender=(e,t,n)=>{n===this.camera&&this.holder.follow()};let o=this.sun.shadow.camera;o.left=o.bottom=-Xn.half,o.right=o.top=Xn.half,o.near=-40,o.far=40,o.updateProjectionMatrix(),this.sun.shadow.mapSize.set(Xn.map,Xn.map),this.sun.shadow.bias=Xn.bias,this.sun.shadow.normalBias=Xn.normalBias,this.sun.shadow.radius=Xn.radius,r.world&&this.setWorld(r.world),r.look&&this.setLook(r.look)}get ground(){return this.worldDef.ground}setWorld(e){let t=ze(e);if(t===this.worldDef)return;this.other&&=(this.scene.remove(this.other.group),this.other.dispose(),null),this.balanceLight(!1);let n=this.scene.fog,r=this.scene.background;if(!this.worldDef.look){let e={sky:r.getHex(),fog:{color:n.color.getHex(),near:n.near,far:n.far},hemi:{sky:this.hemi.color.getHex(),ground:this.hemi.groundColor.getHex(),intensity:this.hemi.intensity},sun:{color:this.sun.color.getHex(),intensity:this.sun.intensity}};this.roomLook={look:e,mirror:this.mirror?.position.clone()??null}}this.worldDef=t;let i=t.look?.(this.god)??this.roomLook?.look;i&&(r.setHex(i.sky),n.color.setHex(i.fog.color),n.near=i.fog.near,n.far=i.fog.far,this.hemi.color.setHex(i.hemi.sky),this.hemi.groundColor.setHex(i.hemi.ground),this.hemi.intensity=i.hemi.intensity,this.sun.color.setHex(i.sun.color),this.sun.intensity=i.sun.intensity);let a=!t.build;for(let e of this.roomParts)e.visible=a;if(this.mirror){let e=a?this.roomLook?.mirror:t.mirror;this.mirror.visible=a||!!t.mirror,e&&this.mirror.position.set(e.x,e.y,e.z)}t.build&&(this.other=t.build(this.renderer),this.scene.add(this.other.group)),this.realLight()}realLight(){let e=this.look===`real`&&!this.other;this.sun.castShadow=e,this.scene.environment=e?this.env:null,this.balanceLight(e),this.post?.setBloom(this.other?Qn:$n),e?this.bakeGi():this.probes?.ready?this.probes.dark():(this.probes?.stop(),this.probes=null),this.shade()}build(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);t.fillStyle=`#e9ecef`,t.fillRect(0,0,64,64),t.fillStyle=`#dde2e7`,t.fillRect(0,0,32,32),t.fillRect(32,32,32,32);let r=new se(e);r.wrapS=r.wrapT=c,r.repeat.set(14,14),r.magFilter=C,r.colorSpace=y;let i=this.keep(new n(new E(28,28),new v({map:r})));this.floorReal=new b({map:r,roughness:.32,metalness:0}),this.twin(i,this.floorReal),i.rotation.x=-Math.PI/2,this.scene.add(i);let a=this.keep(new n(new E(200,200),new v({color:13227716})));this.twin(a,new b({color:13227716,roughness:.95,metalness:0})),a.rotation.x=-Math.PI/2,a.position.y=-.01,this.scene.add(a);let o=new v({color:12174028}),s=new b({color:12174028,roughness:.4,metalness:.6});this.disposables.push(s);for(let[e,t,r,i]of[[0,-14,28,.15],[0,14,28,.15],[-14,0,.15,28],[14,0,.15,28]]){let a=this.keep(new n(new R(r,.5,i),o));a.position.set(e,.25,t),this.giBoxes.push({x:e,y:.25,z:t,hx:r/2,hy:.25,hz:i/2,color:12174028}),this.dual.push({mesh:a,plain:o,real:s}),this.scene.add(a)}for(let[e,t,r,i,a]of[[-6,5,1.2,.45,15906976],[7,3,1.6,.3,11063526],[5,-6,1,1,12826088],[-7,-5,2.4,.6,12116144],[0,9,3,.25,15981979]]){let o=new R(r,i,r,1,Math.max(2,Math.ceil(i/.08)),1);cr(o,i,new A(14936043));let s=this.keep(new n(o,new v({color:a})));this.twin(s,new m({color:a,vertexColors:!0,roughness:.25,metalness:0,clearcoat:.6,clearcoatRoughness:.15})),s.position.set(e,i/2,t),this.giBoxes.push({x:e,y:i/2,z:t,hx:r/2,hy:i/2,hz:r/2,color:a}),this.scene.add(s)}let l=Fe(Re);this.scene.add(l.group),this.dual.push(...l.parts),this.disposables.push(...l.owned);let[u,d]=xr(this.mirrorQuality),f=new Be(new E(hr,gr),{textureWidth:u,textureHeight:d,color:12109004,clipBias:.003});this.mirror=f,f.position.set(0,1.45,pr+.06),this.scene.add(f),this.disposables.push(f);let p=f.onBeforeRender.bind(f);f.onBeforeRender=(...e)=>{if(this.light&&this.mirrorSkip++%2==1||this.scene.overrideMaterial)return;let t=!this.me.visible;this.me.visible=!0;let n=this.sun.position.z;this.sun.position.z=-n;try{p(...e)}finally{t&&(this.me.visible=!1),this.sun.position.z=n,this.sun.updateMatrixWorld()}};let h=this.keep(new n(new R(3.84,2.6399999999999997,.1),new v({color:9075306})));h.position.set(0,1.45,pr),this.giBoxes.push({x:0,y:1.45,z:pr,hx:3.84/2,hy:2.6399999999999997/2,hz:.05,color:9075306}),this.twin(h,new b({color:9075306,roughness:.45,metalness:.15})),this.scene.add(h)}twin(e,t){this.disposables.push(t),this.dual.push({mesh:e,plain:e.material,real:t})}setLook(e){if(e===this.look)return;this.look=e;let t=e===`real`,n=this.renderer;n.shadowMap.enabled=t,n.shadowMap.type=1,n.toneMapping=t?4:0,n.toneMappingExposure=t?Zn.exposure:1;let r=this.roomLook?new A(this.roomLook.look.sky):this.scene.background;t&&!this.env&&(this.env=er(n,r,new A(13227716))),this.scene.environmentIntensity=Zn.env;for(let e of this.dual)e.mesh.material=t?e.real:e.plain;t?(this.post=new tr(n,this.scene,this.camera),this.post.setSize(this.size.w,this.size.h,n.getPixelRatio())):(this.post?.dispose(),this.post=null),this.realLight(),this.scene.traverse(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])e.needsUpdate=!0})}balanceLight(e){let t=this.scene.fog;e&&!this.plainLight?(this.plainLight={hemi:this.hemi.intensity,sun:this.sun.intensity,near:t.near,far:t.far},this.hemi.intensity*=Zn.hemi,this.sun.intensity*=Zn.sun,t.near*=Zn.fog,t.far*=Zn.fog):!e&&this.plainLight&&(this.hemi.intensity=this.plainLight.hemi,this.sun.intensity=this.plainLight.sun,t.near=this.plainLight.near,t.far=this.plainLight.far,this.plainLight=null)}bakeGi(){if(this.floorReal&&!this.floorReal.aoMap){let e=performance.now(),{ao:t,light:n}=sr(28,this.giBoxes,mr);this.floorReal.aoMap=t,this.floorReal.lightMap=n,console.info(`[space] T-72: floor GI traced in ${Math.round(performance.now()-e)} ms`)}if(!this.probes){let e=new lr(this.probe);this.probes=e;let t=performance.now();e.make(this.renderer,this.scene,this.still).then(()=>console.info(`[space] T-72: light probes made in ${Math.round(performance.now()-t)} ms`)).catch(e=>console.warn(`[space] T-72: light probes not made`,e))}}probeAt(e,t){this.look===`real`&&!this.other&&this.probes?.at(e,t,Zn.probe)}shade(){this.shadeOne(this.scene)}shadeOne(e){let t=this.look===`real`&&!this.other;e.traverse(e=>{if(e.userData.fakeShadow){e.visible=!t;return}let n=e;n.isMesh&&e!==this.mirror&&(n.castShadow=t,n.receiveShadow=t)})}keep(e){this.disposables.push(e.geometry);let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t){this.disposables.push(e);let t=e.map;t&&this.disposables.push(t)}return e}setMyWear(e){this.myWearNow=e,this.myWear?.set(e)}setMyAct(e,t){this.myFace=e,this.myMark=t,this.myWear?.act?.set(e,t)}setAvatar(e,t=null){if(this.vrm&&(this.me.remove(this.vrm.scene),_n(this.vrm)),this.vrm=e,this.myWear=e?t:null,this.myWear?.set(this.myWearNow),this.myWear?.act?.set(this.myFace,this.myMark),this.vrmMotion=e?new qt(e):null,this.myFigure&&(this.myFigure.group.visible=!e),!e)return;fr(e.scene,this.legacy),this.me.add(e.scene),e.update(0),e.scene.updateMatrixWorld(!0);let n=e.humanoid?.getNormalizedBoneNode(`head`);n&&(this.me.scale.setScalar(1),this.me.updateMatrixWorld(!0),this.baseEye=Math.max(.6,n.getWorldPosition(new F).y-this.me.position.y+.08),this.me.scale.setScalar(this.myScale),this.eye=this.baseEye*this.myScale)}async prepare(e,t={}){if(this.legacy)return!this.disposed;let n=this.renderer,r=e.scene,i=[];r.traverse(e=>{e.isMesh&&(i.push(e),this.look===`real`&&!this.other&&(e.castShadow=e.receiveShadow=!0)),e.frustumCulled=!1}),r.updateMatrixWorld(!0);let a=performance.now(),o=[],s=this.mirror?.getRenderTarget()??null;for(let e of i){if(this.disposed)return!1;try{s&&(n.setRenderTarget(s),o.push(n.compileAsync(e,this.camera,this.scene))),n.setRenderTarget(null),o.push(n.compileAsync(e,this.camera,this.scene))}finally{n.setRenderTarget(null)}await ln()}await Promise.all(o),t.shaders=performance.now()-a,a=performance.now();let c=performance.now();for(let e of W(r)){if(this.disposed)return!1;n.initTexture(e),performance.now()-c>dr&&(await ln(),c=performance.now())}t.upload=performance.now()-a,a=performance.now();let l=this.warmPlace(),u=i.map(e=>e.visible);l.scene.add(r);try{for(let e=0;e<i.length;e++){if(this.disposed)return!1;if(u[e]){for(let t=0;t<i.length;t++)i[t].visible=t===e;try{n.setRenderTarget(l.target),n.render(l.scene,this.camera)}finally{n.setRenderTarget(null)}await ln()}}}finally{for(let e=0;e<i.length;e++)i[e].visible=u[e];l.scene.remove(r)}return t.warm=performance.now()-a,!this.disposed}warmPlace(){if(this.warm)return this.warm;let e=new M;e.fog=this.scene.fog,e.add(new T(16777215,9080729,1.6)),e.add(new re);let t=new a(16777215,1.6);t.position.set(0,10,0),e.add(t);let n=new o(1,1);return this.warm={scene:e,target:n},this.warm}scaleMe(e){this.myScale=Math.min(Ae.max,Math.max(Ae.min,this.myScale*Math.exp(-e*.001))),this.me.scale.setScalar(this.myScale),this.eye=this.baseEye*this.myScale}attach(e){this.scene.add(e)}setMirrorQuality(e){if(e===this.mirrorQuality)return;this.mirrorQuality=e;let[t,n]=xr(e);this.mirror?.getRenderTarget().setSize(t,n)}setLight(e){this.light=e,this.renderer.setPixelRatio(e?1:Ar()),this.post?.setSize(this.size.w,this.size.h,this.renderer.getPixelRatio())}resize(e,t){this.size={w:e,h:t},this.renderer.setSize(e,t,!1),this.post?.setSize(e,t,this.renderer.getPixelRatio()),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}turn(e,t){this.yaw-=e*.005,this.pitch=this.clampPitch(this.pitch+t*.004)}clampPitch(e){let t=this.god?Mr:this.firstPerson?Or:Cr;return Math.min(t.max,Math.max(t.min,e))}zoom(e){if(Number.isFinite(e)&&e!==0){if(Math.sign(e)!==Math.sign(this.wheelPast)&&(this.wheelPast=0),this.firstPerson){if(e<0)return;this.wheelPast+=e,this.wheelPast>=wr&&(this.wheelPast=0,this.dist=Sr.min,this.toggleView())}else e<0&&this.dist<=Sr.min?(this.wheelPast+=e,this.wheelPast<=-100&&(this.wheelPast=0,this.toggleView())):(this.wheelPast=0,this.dist=Math.min(Sr.max,Math.max(Sr.min,this.dist*Math.exp(e*.001))))}}toggleView(){return this.heldView=!1,this.firstPerson=!this.firstPerson,this.wheelPast=0,this.pitch=this.clampPitch(this.pitch),this.firstPerson}holdView(e){if(!this.god){if(e){if(this.firstPerson)return;this.springView(),this.heldView=!0}else this.heldView&&(this.heldView=!1,this.firstPerson&&this.springView())}}springView(){let e=this.camera.position.clone(),t=this.camera.quaternion.clone();this.firstPerson=!this.firstPerson,this.wheelPast=0,this.pitch=this.clampPitch(this.pitch),this.placeEye(this.lastTarget);let n=this.spring;n.off.copy(e).sub(this.eyeRig.position),n.turn.copy(this.eyeRig.quaternion).invert().multiply(t),n.s=1,n.v=0}placeEye(e){this.lastTarget.copy(e);let t=this.eyeRig;if(this.firstPerson){t.position.copy(e);let n=Math.cos(this.pitch);t.lookAt(e.x+Math.sin(this.yaw)*n,e.y-Math.sin(this.pitch),e.z+Math.cos(this.yaw)*n)}else{let n=Math.cos(this.pitch)*this.dist;t.position.set(e.x-Math.sin(this.yaw)*n,e.y+Math.sin(this.pitch)*this.dist,e.z-Math.cos(this.yaw)*n);let r=this.worldDef.ground.height(t.position.x,t.position.z)+.15;t.position.y<r&&(t.position.y=r),t.lookAt(e)}t.updateMatrixWorld()}placeCamera(e){let t=this.spring;if(t.s!==0||t.v!==0){for(let n=e;n>0;n-=1/240){let e=Math.min(n,1/240);t.v+=(-Tr.stiff*t.s-Tr.damp*t.v)*e,t.s+=t.v*e}Math.abs(t.s)<.001&&Math.abs(t.v)<.01&&(t.s=t.v=0)}let n=this.eyeRig;this.camera.position.copy(n.position).addScaledVector(t.off,t.s),this.camera.quaternion.copy(n.quaternion),t.s!==0&&this.camera.quaternion.multiply(this.springTurn.identity().slerp(t.turn,t.s))}godZoom(e){!Number.isFinite(e)||e<=0||(this.dist=Math.min(jr.max,Math.max(jr.min,this.dist*e)))}godFrame(e,t,n=0){let r=performance.now();this.syncPeers(e,t);let i=Math.max(1,this.dist*Nr);for(let e of this.figures.values())e.sizeTag(i);let a=Math.cos(this.pitch)*this.dist;this.camera.position.set(-Math.sin(this.yaw)*a,Math.sin(this.pitch)*this.dist,-Math.cos(this.yaw)*a),this.camera.lookAt(0,0,0),this.eyeRig.position.copy(this.camera.position),this.eyeRig.quaternion.copy(this.camera.quaternion),this.eyeRig.updateMatrixWorld(),this.probeAt(0,0),this.other?.frame?.(e),this.draw(r,n)}draw(e,t){this.renderer.info.reset(),this.look===`real`&&!this.other&&this.shadeCount++%30==0&&this.shade(),this.post&&!this.light?this.post.render():this.renderer.render(this.scene,this.camera);let n=performance.now(),r=this.renderer.info,i=+!!this.vrm;for(let e of this.figures.values())e.hasVrm&&i++;this.perf.frame(n,n-e,{calls:r.render.calls,triangles:r.render.triangles,programs:r.programs?.length??0,textures:r.memory.textures,geometries:r.memory.geometries},i,t)}setSaid(e){(e||this.mySaid)&&(this.mySaid||(this.mySaid=new Ir,this.me.add(this.mySaid.sprite),this.disposables.push(this.mySaid)),this.mySaid.sprite.position.y=(this.baseEye+.32)*Math.max(.3,this.poseEye),this.mySaid.set(e))}redraw(){this.post&&!this.light?this.post.render():this.renderer.render(this.scene,this.camera)}frame(e,t,n,r,i,a=0){let o=performance.now();this.me.position.set(t.x,t.y,t.z),this.me.rotation.y=t.ry;let s=Math.hypot(t.vx,t.vz);this.vrm&&this.vrmMotion?(this.vrmMotion.update(e,n,s,r,t.poseAt),this.myWear?.act?.update(e),this.fight?.me(this.vrm,this.me,t),this.vrm.update(e),this.myWear?.update(e,r)):this.myFigure?.animate(e,n,r,t.poseAt),this.syncPeers(e,i),this.me.visible=!this.firstPerson,this.crouch+=(+!!Ne(n)-this.crouch)*(1-Math.exp(-e*10));let c=_t(n);this.poseEye+=((c?c.eye:1)-this.poseEye)*(1-Math.exp(-e*4));let l=this.vrm?this.vrmMotion:null,u=this.eyeTarget.set(t.x,t.y+this.eye*(1-this.crouch*kr)*(l?1:this.poseEye),t.z),d=l?.posing??0,f=d>.001?this.vrm?.humanoid?.getNormalizedBoneNode(`head`):null;if(f){f.updateWorldMatrix(!0,!1);let e=f.getWorldPosition(this.headAt);e.y+=.08*this.myScale,u.lerp(e,d)}Dr(this.yaw,this.sun.position),this.probeAt(t.x,t.z),this.other?.frame?.(e),this.placeEye(u),this.placeCamera(e),this.spring.s!==0&&(this.me.visible=this.camera.position.distanceTo(u)>.5*this.myScale),this.fight?.camera(this.camera,e,55),this.draw(o,a)}ears(){let e=this.camera.position;return{x:e.x,y:e.y-this.eye,z:e.z}}syncPeers(e,t){let n=this.seenPeers;n.clear();for(let r of t){n.add(r.id);let t=this.figures.get(r.id);t||(t=new Fr(r.color,r.name),t.group.position.set(r.x,r.y,r.z),t.group.rotation.y=r.ry,t.group.scale.setScalar(r.s??1),this.figures.set(r.id,t),this.scene.add(t.group),this.shadeOne(t.group)),r.av&&t.avatar!==r.av.h&&this.loadAvatar(t,r.av),t.setWear(r.wear),t.setAct(r.face,r.mk),t.setSaid(r.said??Ue(r.mk));let i=this.fight;t.follow(e,r,i?e=>i.peer(r.id,e,t.group):void 0)}for(let[e,t]of this.figures)n.has(e)||(this.scene.remove(t.group),t.dispose(),this.figures.delete(e))}loadAvatar(e,t){e.avatar=t.h;let n=performance.now();this.loads=this.loads.then(async()=>{if(this.disposed||e.avatar!==t.h||e.gone)return;let r=this.perf.watch(`theirs`);r.steps.queue=performance.now()-n;let i=null;try{let n=performance.now(),a=await tn(t.h);if(!a)return r.failed();r.steps.read=performance.now()-n,r.steps.mb=a.data.byteLength/1048576,i=await gn(a.k===`unitypackage`,a.data,r.steps,this.legacy);let o=new ot(i,e.wearNow),s=()=>!this.disposed&&e.avatar===t.h&&!e.gone;if(!s()||!await this.prepare(i,r.steps)||!s()){r.failed(),_n(i);return}n=performance.now(),e.setVrm(i,this.legacy,o),r.steps.show=performance.now()-n,r.shown()}catch(t){r.failed(),i&&!e.has(i)&&_n(i),console.warn(`[space] their avatar`,t)}})}dispose(){this.disposed=!0,this.holder.dispose(),this.setAvatar(null);for(let e of this.figures.values())e.dispose();this.figures.clear(),this.myFigure?.dispose(),this.warm&&=(this.warm.target.dispose(),null),this.post?.dispose(),this.post=null,this.probes?.stop(),this.probes=null,this.env?.dispose(),this.env=null;let e=this.renderer.info;this.perf.left({programs:e.programs?.length??0,textures:e.memory.textures,geometries:e.memory.geometries}),this.other?.dispose(),this.other=null;for(let e of this.disposables)e.dispose();this.renderer.dispose()}},Fr=class{group=new d;body=new d;head;owned=[];t=Math.random()*10;moving=0;crouch=0;lie=0;lieTurn=[-Math.PI/2,0];sit=0;poseEye=1;tagBase=1.7;tag=null;said=null;avatar=null;vrm=null;vrmMotion=null;wear=null;wearNow=void 0;face=void 0;mark=void 0;gone=!1;constructor(e,t){let r=new v({color:new A(e)}),i=new I({color:2236962}),a=new ae(.22,.55,4,12),o=new oe(.2,20,14),s=new oe(.028,8,6),c=new n(a,r);c.position.y=.6,this.head=new n(o,r),this.head.position.y=1.22;for(let e of[-.07,.07]){let t=new n(s,i);t.position.set(e,.03,.18),this.head.add(t)}this.body.add(c,this.head),this.group.add(this.body);let l=new k(.32,20),u=new I({color:0,transparent:!0,opacity:.18,depthWrite:!1}),d=new n(l,u);if(d.rotation.x=-Math.PI/2,d.position.y=.005,d.userData.fakeShadow=!0,this.group.add(d),this.owned.push(r,i,a,o,s,l,u),t){let e=Gr(t);e.position.y=1.7,this.group.add(e),this.owned.push(e.material,e.material.map),this.tag=e}}setVrm(e,t=!1,n=null){this.vrm&&(this.group.remove(this.vrm.scene),_n(this.vrm)),this.vrm=e,this.wear=n,n?.set(this.wearNow),n?.act?.set(this.face,this.mark),this.vrmMotion=new qt(e),this.body.visible=!1,fr(e.scene,t),this.group.add(e.scene),e.update(0),e.scene.updateMatrixWorld(!0);let r=e.humanoid?.getNormalizedBoneNode(`head`);r&&this.tag&&(this.tagBase=(r.getWorldPosition(new F).y-this.group.position.y)/(this.group.scale.y||1)+.38,this.tag.position.y=this.tagBase*Math.max(.3,this.poseEye)),this.placeSaid()}setWear(e){e!==this.wearNow&&(this.wearNow=e,this.wear?.set(e))}setAct(e,t){(e!==this.face||t?.id!==this.mark?.id)&&(this.face=e,this.mark=t,this.wear?.act?.set(e,t))}setSaid(e){(e||this.said)&&(this.said||(this.said=new Ir,this.group.add(this.said.sprite),this.owned.push(this.said),this.placeSaid()),this.said.set(e))}placeSaid(){this.said&&(this.said.sprite.position.y=(this.tag?.position.y??1.55*Math.max(.3,this.poseEye))+.16)}sizeTag(e){let t=this.tag;if(!t)return;t.userData.base||(t.userData.base={x:t.scale.x,y:t.scale.y});let n=t.userData.base,r=this.group.scale.x||1;t.scale.set(n.x*e/r,n.y*e/r,1),this.said?.resize(e/r)}follow(e,t,n){let r=1-Math.exp(-e*10),i=this.group.position;i.x+=(t.x-i.x)*r,i.z+=(t.z-i.z)*r,i.y+=(t.y-i.y)*Math.min(1,r*2),this.group.rotation.y+=Pe(this.group.rotation.y,t.ry)*r;let a=this.group.scale.x;this.group.scale.setScalar(a+((t.s??1)-a)*r),this.animate(e,t.m,t.talk,t.mt,n)}animate(e,t,n,r,i){let a=_t(t),o=1-Math.exp(-e*4);if(this.poseEye+=((a?a.eye:1)-this.poseEye)*o,this.tag&&(this.tag.position.y=this.tagBase*Math.max(.3,this.poseEye),this.placeSaid()),this.vrm&&this.vrmMotion){this.vrmMotion.update(e,t,Ie(t),n,r),this.wear?.act?.update(e),i?.(this.vrm),this.vrm.update(e),this.wear?.update(e,n);return}let s=a?.body===`lie`;if(this.lie+=(+!!s-this.lie)*o,this.sit+=((a&&!s&&a.body!==`stand`?1:0)-this.sit)*o,s){let e=a?.lieTurn??[-Math.PI/2,0];this.lieTurn=[e[0],e[1]]}let c=t===`run`?1.6:t===`jog`?1.15:t===`walk`?.7:t===`sneak`?.5:0;this.moving+=(c-this.moving)*(1-Math.exp(-e*8)),this.crouch+=(+!!Ne(t)-this.crouch)*(1-Math.exp(-e*10)),this.t+=e*(4+this.moving*8),this.body.position.y=Math.abs(Math.sin(this.t))*.05*this.moving+this.lie*.22,this.body.scale.y=(1-this.crouch*.35)*(1-this.sit*.45),this.body.rotation.x=(this.moving*.12+this.crouch*.15)*(1-this.lie)+this.lieTurn[0]*this.lie,this.body.rotation.y=this.lieTurn[1]*this.lie,this.head.scale.setScalar(n?1+Math.abs(Math.sin(this.t*2.2))*.06:1)}has(e){return this.vrm===e}get hasVrm(){return!!this.vrm}dispose(){this.gone=!0,this.vrm&&_n(this.vrm),this.vrm=null,this.vrmMotion=null,this.wear=null;for(let e of this.owned)e.dispose()}},Ir=class{sprite;mat;text=``;base={x:1,y:1};k=1;constructor(){this.mat=new le({depthWrite:!1,depthTest:!1,transparent:!0}),this.sprite=new N(this.mat),this.sprite.renderOrder=10,this.sprite.center.set(.5,0),this.sprite.visible=!1}set(e){let t=e??``;if(t!==this.text){if(this.text=t,this.mat.map?.dispose(),this.mat.map=null,this.sprite.visible=!!t,t){let{tex:e,w:n,h:r}=Wr(t);this.mat.map=e,this.base={x:n*Lr,y:r*Lr},this.resize(this.k)}this.mat.needsUpdate=!0}}resize(e){this.k=e,this.sprite.scale.set(this.base.x*e,this.base.y*e,1)}dispose(){this.mat.map?.dispose(),this.mat.dispose()}},Lr=.22/56,Rr=`500 34px system-ui, "Yu Gothic UI", sans-serif`,zr=44,Br=560,Vr=22,Hr=16;function Ur(e,t,n,r=3){let i=[],a=``;for(let o of e){if(a&&n(a+o)>t&&(i.push(a),a=``,i.length===r))break;a+=o}if(i.length<r)a&&i.push(a);else{let e=i[r-1];for(;e.length>1&&n(`${e}…`)>t;)e=e.slice(0,-1);i[r-1]=`${e}…`}return i}function Wr(e){let t=document.createElement(`canvas`),n=t.getContext(`2d`);n.font=Rr;let r=Ur(e,Br,e=>n.measureText(e).width),i=Math.max(...r.map(e=>n.measureText(e).width)),a=Math.ceil(Math.min(Br,i)+44),o=r.length*zr+Vr*1.4,s=Math.ceil(o+Hr);t.width=a,t.height=s,n.font=Rr,n.fillStyle=`rgba(255, 255, 255, 0.96)`,n.strokeStyle=`rgba(40, 48, 60, 0.35)`,n.lineWidth=3,n.beginPath(),n.roundRect(1.5,1.5,a-3,o-3,22),n.fill(),n.stroke(),n.beginPath(),n.moveTo(a/2-14,o-3),n.lineTo(a/2,s-1),n.lineTo(a/2+14,o-3),n.closePath(),n.fill(),n.fillStyle=`#1c2633`,n.textAlign=`center`,n.textBaseline=`middle`,r.forEach((e,t)=>n.fillText(e,a/2,Vr*.7+zr*(t+.5)));let c=new se(t);return c.colorSpace=y,{tex:c,w:a,h:s}}function Gr(e){let t=document.createElement(`canvas`),n=t.getContext(`2d`),r=`600 36px system-ui, "Yu Gothic UI", sans-serif`;n.font=r;let i=Math.min(512,Math.ceil(n.measureText(e).width)+36);t.width=i,t.height=56,n.font=r,n.fillStyle=`rgba(20, 24, 32, 0.62)`,n.beginPath(),n.roundRect(0,0,i,56,28),n.fill(),n.fillStyle=`#fff`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,i/2,29);let a=new se(t);a.colorSpace=y;let o=new N(new le({map:a,depthWrite:!1}));return o.scale.set(i/56*.22,.22,1),o}export{_r as MIRROR_QUALITIES,Ir as SaidBubble,Pr as SpaceWorld,Dr as keyLightAt,yr as loadMirrorQuality,br as saveMirrorQuality,fr as setUpCulling,Ur as wrapSaid};