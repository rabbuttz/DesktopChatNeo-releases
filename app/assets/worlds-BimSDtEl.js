import{$ as e,$t as t,At as n,Bt as r,C as i,Cr as a,Dr as o,Er as s,Et as c,F as l,H as u,Ht as d,Ir as f,It as p,Jt as m,L as h,Lr as g,Mr as _,Mt as v,Nt as y,O as b,Or as x,Qn as S,Qt as ee,Rr as te,Rt as ne,Sr as C,Vr as w,W as T,X as re,Xt as ie,Yn as ae,Yt as oe,Z as se,_ as ce,ar as le,br as ue,cr as de,d as fe,dn as pe,f as me,ft as he,h as ge,in as _e,it as ve,j as ye,jt as E,kt as be,m as xe,mr as Se,nn as Ce,nt as we,or as D,qn as Te,qt as Ee,rr as De,rt as Oe,sr as ke,tn as Ae,u as je,v as Me,x as Ne,y as Pe,yt as Fe,z as Ie}from"./three.core-CBh-lvca.js";import{n as Le}from"./three.module-D_Ep2JCO.js";import{M as Re,S as ze,i as Be,j as Ve,n as He,o as Ue,r as We}from"./index-DjcCEFqZ.js";var Ge=class e extends v{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new Ne(8355711):new Ne(n.color),a=n.textureWidth||512,s=n.textureHeight||512,c=n.clipBias||0,l=n.shader||e.ReflectorShader,u=n.multisample===void 0?4:n.multisample,d=new ee,f=new g,p=new g,m=new g,h=new E,_=new g(0,0,-1),v=new te,y=new g,b=new g,x=new te,S=new E,ne=new w(a,s,{samples:u,type:se}),C=new D({name:l.name===void 0?`unspecified`:l.name,uniforms:o.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});C.uniforms.tDiffuse.value=ne.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=S,this.material=C,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(p.setFromMatrixPosition(r.matrixWorld),m.setFromMatrixPosition(n.matrixWorld),h.extractRotation(r.matrixWorld),f.set(0,0,1),f.applyMatrix4(h),y.subVectors(p,m),y.dot(f)>0&&this.forceUpdate===!1)return;y.reflect(f).negate(),y.add(p),h.extractRotation(n.matrixWorld),_.set(0,0,-1),_.applyMatrix4(h),_.add(m),b.subVectors(p,_),b.reflect(f).negate(),b.add(p),i.position.copy(y),i.up.set(0,1,0),i.up.applyMatrix4(h),i.up.reflect(f),i.lookAt(b),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(i.projectionMatrix),S.multiply(i.matrixWorldInverse),S.multiply(r.matrixWorld),d.setFromNormalAndCoplanarPoint(f,p),d.applyMatrix4(i.matrixWorldInverse),v.set(d.normal.x,d.normal.y,d.normal.z,d.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(x.x=(Math.sign(v.x)+a.elements[8])/a.elements[0],x.y=(Math.sign(v.y)+a.elements[9])/a.elements[5],x.z=-n.far,x.w=1):(x.x=(Math.sign(v.x)+a.elements[8])/a.elements[0],x.y=(Math.sign(v.y)+a.elements[9])/a.elements[5],x.z=-1,x.w=(1+a.elements[10])/a.elements[14]),v.multiplyScalar(2/v.dot(x)),a.elements[2]=v.x,a.elements[6]=v.y,i.isOrthographicCamera?(a.elements[10]=v.z-c,a.elements[14]=v.w-1):(a.elements[10]=v.z+1-c,a.elements[14]=v.w),r.visible=!1;let o=e.getRenderTarget(),s=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(ne),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=s,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let u=n.viewport;u!==void 0&&e.state.viewport(u),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return ne},this.dispose=function(){ne.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};Ge.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Ke={x:11.4,z:-1.6,depth:2.2,width:3.8,h:.16};function qe(e,t){return Math.abs(e-Ke.x)<=Ke.depth/2&&Math.abs(t-Ke.z)<=Ke.width/2?Ke.h:0}var Je={x:0,z:2.5,top:2.9,ring:2.45,h:.45},Ye=[`w`,`e`],Xe=.9;function Ze(e){return e===`w`?{x:Je.x-Xe,z:Je.z,ry:Math.PI/2}:{x:Je.x+Xe,z:Je.z,ry:-Math.PI/2}}function Qe(e,t){return Math.hypot(e-Je.x,t-Je.z)<=Je.top?Je.h:0}var $e={bound(e){e.x=ut(e.x,-13.7,13.7),e.z=ut(e.z,-13.7,13.7)},height:(e,t)=>Math.max(Qe(e,t),qe(e,t))},et={walk:1.3,jog:2.6,run:5.4,sneak:1},tt=4.3,nt=17,rt=2*tt/nt,it=[5,5.6],at=1+it.length;function ot(e){return e<=1?rt:2*it[Math.min(e,at)-2]/nt}function st(e,t){let n=(t-e)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n}function ct(e){return e===`walk`||e===`jog`||e===`run`||e===`sneak`?et[e]:0}function lt(e){return e===`crouch`||e===`sneak`||e===`sumo`}function ut(e,t,n){return Math.min(n,Math.max(t,e))}var dt=(e,t)=>Math.atan2(0-e,-13-t),ft=[{kind:`sofa`,x:-5.8,z:-9.8,ry:dt(-5.8,-9.8)},{kind:`chair`,x:-3.6,z:-11.3,ry:dt(-3.6,-11.3)},{kind:`stool`,x:3.6,z:-11.3,ry:dt(3.6,-11.3)},{kind:`bench`,x:5.8,z:-9.8,ry:dt(5.8,-9.8)}],pt={chair:.46,sofa:.42,stool:.76,bench:.44},mt={chair:{along:[0],back:.05},sofa:{along:[-.38,.38],back:.06},stool:{along:[0],back:0},bench:{along:[-.5,0,.5],back:0}};function ht(e){let t=[];for(let n of e){let e=Math.sin(n.ry),r=Math.cos(n.ry),i=Math.cos(n.ry),a=-Math.sin(n.ry),o=mt[n.kind];for(let s of o.along)t.push({x:n.x+i*s-e*o.back,z:n.z+a*s-r*o.back,y:pt[n.kind],ry:n.ry,kind:n.kind})}return t}var gt=ht(ft),_t=11496504,vt=6832422,yt=4688010,bt=2579299,xt=11829830,St=13134909;function Ct(e){let t=new re,n=[],i=[],a=new Map,o=(e,t)=>{let n=`${e}:${t}`,o=a.get(n);if(!o){let s=t===`metal`?new r({color:e,roughness:.35,metalness:.7}):new r({color:e,roughness:t===`cloth`?.9:.5,metalness:0});o={plain:new p({color:e}),real:s},a.set(n,o),i.push(o.plain,o.real)}return o},s=new je(1,1,1),c=new b(1,1,1,20);i.push(s,c);let l=new ze(1,1,1,2,.17);i.push(l);let u=(e,t,r,i,a,o,s,c,l)=>{let u=new v(t,r.plain);u.position.set(i,a,o),u.scale.set(s,c,l),e.add(u),n.push({mesh:u,plain:r.plain,real:r.real})};for(let n of e){let e=new re;if(e.position.set(n.x,0,n.z),e.rotation.y=n.ry,t.add(e),n.kind===`chair`){let t=pt.chair;u(e,s,o(_t,`wood`),0,t-.03,0,.48,.06,.46),u(e,l,o(St,`cloth`),0,t-.018,.01,.46,.075,.44);for(let[n,r]of[[-.2,-.19],[.2,-.19],[-.2,.19],[.2,.19]])u(e,s,o(vt,`wood`),n,(t-.06)/2,r,.045,t-.06,.045);for(let n of[-.2,.2])u(e,s,o(vt,`wood`),n,t+.24,-.205,.045,.48,.045);u(e,l,o(_t,`wood`),0,t+.36,-.21,.49,.22,.055),u(e,l,o(St,`cloth`),0,t+.36,-.17,.43,.18,.045)}else if(n.kind===`sofa`){let t=pt.sofa;u(e,s,o(bt,`cloth`),0,.14,-.02,1.7,.2,.8);for(let n of[-.38,.38])u(e,l,o(yt,`cloth`),n,t-.09,.03,.74,.18,.66),u(e,l,o(yt,`cloth`),n,t+.204,-.249,.742,.418,.137);u(e,l,o(bt,`cloth`),0,t+.2,-.36,1.7,.62,.2);for(let n of[-.8,.8])u(e,l,o(bt,`cloth`),n,t+.02,-.02,.16,.38,.8);for(let[t,n]of[[-.75,-.33],[.75,-.33],[-.75,.3],[.75,.3]])u(e,c,o(vt,`wood`),t,.02,n,.03,.04,.03)}else if(n.kind===`stool`){let t=pt.stool;u(e,c,o(St,`cloth`),0,t-.03,0,.2,.06,.2),u(e,c,o(xt,`metal`),0,(t-.06)/2,0,.025,t-.06,.025),u(e,c,o(xt,`metal`),0,.015,0,.22,.03,.22),u(e,c,o(xt,`metal`),0,.3,0,.16,.02,.16)}else{let t=pt.bench;u(e,s,o(_t,`wood`),0,t-.03,0,1.7,.06,.42);for(let n of[-.72,.72])u(e,s,o(vt,`wood`),n,(t-.06)/2,0,.07,t-.06,.36)}}return{group:t,parts:n,owned:i}}var wt=`volley-club`,O={x0:-15,x1:15,z0:-11,z1:11,h:9},Tt={hx:9,hz:4.5,attack:3},Et={top:2.43,h:1,hz:5,post:5.6},Dt={x:-11.5,z:-7},Ot={x:10,z:O.z0,w:1,h:2.1},kt={x:-10,z:O.z0,w:1.6,h:2.3},k={x0:-4,x1:4,z0:-3,z1:3,h:2.7},At={w:.4,d:.5,h:1.8},jt={x:2.4,z:k.z1,w:.9,h:2},Mt=[{x:-.3,z:-1.25,len:4.6},{x:-.3,z:.75,len:4.6}],Nt=[{x:-5,z:7.4,len:3},{x:5,z:7.4,len:3}],Pt=.22,Ft=(e,t,n)=>Math.min(n,Math.max(t,e)),It={bound(e){e.x=Ft(e.x,O.x0+.3,O.x1-.3),e.z=Ft(e.z,O.z0+.3,O.z1-.3);let t=.28;Math.abs(e.x)<t&&Math.abs(e.z)<Et.post+Pt&&(e.x=e.x<0?-.28:t)},height:()=>0},Lt={bound(e){e.x=Ft(e.x,k.x0+At.d+.25,k.x1-.3),e.z=Ft(e.z,k.z0+At.d+.25,k.z1-.3)},height:()=>0},Rt={x:2.46,z:k.z1-2.34,ry:Math.PI+.49,yaw:Math.PI+.49,pitch:.157},zt={x:-3.14,z:8.14,ry:Math.PI-.42,yaw:Math.PI-.42,pitch:.136},Bt=[{x:Ot.x,z:O.z0+.4,r:.6,to:wt,arrive:Rt}],Vt=[{x:jt.x,z:k.z1-.4,r:.55,to:`gym`,arrive:{x:Ot.x,z:O.z0+1.5,ry:0,yaw:0}}],Ht={x:-8,z:7.9},Ut=[{x:Ht.x,z:Ht.z-.75,r:.65,ry:0,act:`board`,label:`作戦ボードを開く`}],Wt=[{x:k.x1-.55,z:-.6,r:.6,ry:Math.PI/2,act:`board`,label:`作戦ボードを開く`}],Gt=(e,t,n)=>e.flatMap((e,r)=>[-.33,0,.33].map(i=>({x:e.x+e.len*i,z:e.z,y:t,ry:n(r),kind:`bench`}))),Kt=Gt(Nt,.46,()=>Math.PI),qt=Gt(Mt,.46,e=>e===0?Math.PI:0);function Jt(e){return{sky:2763824,fog:{color:14210250,near:e?70:40,far:e?160:110},hemi:{sky:16775920,ground:10125928,intensity:1.7},sun:{color:16774372,intensity:1.2}}}function Yt(e){return{sky:2500652,fog:{color:13619919,near:e?40:18,far:e?100:50},hemi:{sky:16054271,ground:8419436,intensity:1.6},sun:{color:16185599,intensity:1.1}}}function Xt(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function Zt(e,t=!0){let n=new ge(e);return t&&(n.colorSpace=De),n.anisotropy=4,n}function A(e){return()=>(e=e*16807%2147483647)/2147483647}function Qt(){let e=O.x1-O.x0,t=O.z1-O.z0,[n,r]=Xt(e*64,t*64),i=A(7),a=7.68;for(let e=0;e<n.height;e+=a){let t=-i()*3*64;for(;t<n.width;){let n=(1.6+i()*2.4)*64,o=.92+i()*.14;r.fillStyle=`rgb(${Math.round(206*o)},${Math.round(160*o)},${Math.round(104*o)})`,r.fillRect(t,e,n,a),r.fillStyle=`rgba(80,50,20,0.35)`,r.fillRect(t,e,1,a),t+=n}r.fillStyle=`rgba(80,50,20,0.25)`,r.fillRect(0,e,n.width,1)}let o=r.createLinearGradient(0,0,0,n.height);o.addColorStop(0,`rgba(255,240,215,0)`),o.addColorStop(.5,`rgba(255,240,215,0.16)`),o.addColorStop(1,`rgba(255,240,215,0)`),r.fillStyle=o,r.fillRect(0,0,n.width,n.height);let s=e=>(e-O.x0)*64,c=e=>(e-O.z0)*64;r.lineWidth=3.2,r.strokeStyle=`rgba(214,176,40,0.55)`,r.strokeRect(s(-14),c(-7.5),1792,960),r.beginPath(),r.moveTo(s(0),c(-7.5)),r.lineTo(s(0),c(7.5)),r.stroke(),r.beginPath(),r.arc(s(0),c(0),115.2,0,Math.PI*2),r.stroke(),r.strokeStyle=`rgba(60,140,90,0.5)`;for(let e of[-8.5,8.5])r.strokeRect(s(e-3.05),c(-6.2),390.4,288);r.strokeStyle=`rgba(250,250,246,0.95)`,r.strokeRect(s(-Tt.hx),c(-Tt.hz),Tt.hx*2*64,Tt.hz*2*64);for(let e of[0,-Tt.attack,Tt.attack])r.beginPath(),r.moveTo(s(e),c(-Tt.hz)),r.lineTo(s(e),c(Tt.hz)),r.stroke();return Zt(n)}function $t(e,t,n,r){let[i,a]=Xt(Math.round(e*32),Math.round(t*32)),[o,s]=Xt(i.width,i.height);s.fillStyle=`#000`,s.fillRect(0,0,o.width,o.height),a.fillStyle=`#e9e3d4`,a.fillRect(0,0,i.width,i.height);let c=i.height-r*32,l=A(31);for(let e=0;e<i.width;e+=19.2){let t=.9+l()*.15;a.fillStyle=`rgb(${Math.round(176*t)},${Math.round(128*t)},${Math.round(80*t)})`,a.fillRect(e,c,19.2,r*32),a.fillStyle=`rgba(60,36,16,0.4)`,a.fillRect(e,c,1,r*32)}if(a.fillStyle=`#6b4a2c`,a.fillRect(0,c-1.92,i.width,1.92),n){let e=i.height-243.2,t=70.4;for(let n=38.4;n+51.2<i.width;n+=96){let r=a.createLinearGradient(0,e,0,e+t);r.addColorStop(0,`#cfe4f4`),r.addColorStop(1,`#eef5fa`),a.fillStyle=r,a.fillRect(n,e,51.2,t),a.fillStyle=`#7d8790`,a.fillRect(n+24.96,e,1.28,t),a.fillRect(n,e+t/2,51.2,1.28),a.strokeStyle=`#59616a`,a.lineWidth=2.56,a.strokeRect(n,e,51.2,t),s.fillStyle=`#5a6066`,s.fillRect(n,e,51.2,t)}}let u=a.createLinearGradient(0,i.height-9.6,0,i.height);return u.addColorStop(0,`rgba(40,30,20,0)`),u.addColorStop(1,`rgba(40,30,20,0.25)`),a.fillStyle=u,a.fillRect(0,i.height-9.6,i.width,9.6),[Zt(i),Zt(o)]}function en(e,t,n,r,i=0){let[a,o]=Xt(t,n);o.fillStyle=e,o.fillRect(0,0,t,n);let s=A(r);for(let e=0;e<t*n/40;e++)o.fillStyle=s()>.5?`rgba(255,255,255,0.06)`:`rgba(0,0,0,0.08)`,o.fillRect(s()*t,s()*n,1.5,1.5);if(i){o.strokeStyle=`rgba(0,0,0,0.16)`,o.lineWidth=1;for(let e=0;e<=t;e+=i)o.strokeRect(e,-1,0,n+2);for(let e=0;e<=n;e+=i)o.strokeRect(-1,e,t+2,0)}return Zt(a)}function tn(){let[e,t]=Xt(32,32);t.clearRect(0,0,32,32),t.fillStyle=`#16181a`,t.fillRect(0,0,32,3),t.fillRect(0,0,3,32);let n=Zt(e);return n.wrapS=n.wrapT=ae,n.repeat.set(Et.hz*20,Et.h*10),n}function nn(){let[e,t]=Xt(256,128);t.fillStyle=`#f4f2ea`,t.fillRect(0,0,256,128);let n=[`#f1c22e`,`#2f5fb0`,`#f1c22e`,`#2f5fb0`,`#f1c22e`,`#2f5fb0`];return n.forEach((e,r)=>{t.fillStyle=e,t.beginPath();let i=r*256/n.length;for(let e=0;e<=128;e+=4)t.lineTo(i+Math.sin(e/128*Math.PI)*18,e);for(let e=128;e>=0;e-=4)t.lineTo(i+26+Math.sin(e/128*Math.PI)*18,e);t.fill()}),Zt(e)}function rn(e,t,n,r){let[i,a]=Xt(e,t);return a.fillStyle=n,a.fillRect(0,0,e,t),r(a,e,t),Zt(i)}var j=`"Hiragino Sans","Yu Gothic UI","Meiryo",sans-serif`,an=[e=>{on(e,`#1b1d20`,1.6),e.save(),e.translate(30,92),e.rotate(-.22),e.font=`bold 10px ${j}`,e.fillText(`バレー部`,-22,0),e.font=`bold 13px ${j}`,e.fillText(`最強!!`,-16,16),e.restore()},e=>{on(e,`#c8302a`,1.3),e.beginPath(),e.moveTo(32,74),e.lineTo(32,128),e.moveTo(14,90),e.quadraticCurveTo(32,66,50,90),e.stroke(),e.beginPath(),e.moveTo(32,74),e.bezierCurveTo(26,68,28,62,32,66),e.bezierCurveTo(36,62,38,68,32,74),e.fill(),e.font=`9px ${j}`,e.fillText(`たく`,18,106),e.fillText(`みー`,36,116)},e=>{on(e,`#2448a8`,1.4),e.save(),e.translate(10,168),e.rotate(.12),e.font=`bold 9px ${j}`,e.fillText(`全国`,4,0),e.fillText(`いくぞ！`,0,12),e.restore(),e.beginPath();for(let t=0;t<5;t++){let n=-Math.PI/2+t*4*Math.PI/5;e.lineTo(30+Math.cos(n)*7,148+Math.sin(n)*7)}e.closePath(),e.stroke()},e=>{on(e,`rgba(232,236,238,0.85)`,.8),e.beginPath(),e.arc(26,96,9,0,Math.PI*2),e.moveTo(22,94),e.lineTo(22,95),e.moveTo(30,94),e.lineTo(30,95),e.moveTo(21,99),e.quadraticCurveTo(26,104,31,99),e.stroke(),e.save(),e.translate(14,124),e.rotate(-.08),e.font=`bold 11px ${j}`,e.strokeText(`参上`,0,0),e.restore()},e=>{on(e,`#1b1d20`,1.1),e.save(),e.translate(12,178),e.rotate(-.1),e.font=`9px ${j}`,e.fillText(`テスト`,0,0),e.fillText(`やばい`,2,11),e.restore(),e.beginPath(),e.arc(48,176,6,0,Math.PI*2),e.moveTo(44,174),e.lineTo(47,175),e.moveTo(52,174),e.lineTo(49,175),e.moveTo(45,180),e.lineTo(51,180),e.stroke(),e.strokeStyle=`#3a78c8`,e.beginPath(),e.moveTo(45,176),e.lineTo(44,182),e.stroke()},e=>{on(e,`#c8302a`,1.4),e.save(),e.translate(12,96),e.rotate(.06),e.font=`bold 14px ${j}`,e.fillText(`必勝`,0,0),e.restore(),on(e,`#1b1d20`,1.1),e.font=`9px ${j}`,e.fillText(`正正一`,14,182)}];function on(e,t,n){e.fillStyle=t,e.strokeStyle=t,e.lineWidth=n,e.lineCap=`round`,e.lineJoin=`round`}function sn(e){let[t,n]=Xt(128,512);n.scale(2,2),n.fillStyle=`#8e9ca6`,n.fillRect(0,0,64,256);let r=n.createLinearGradient(0,0,64,0);r.addColorStop(0,`rgba(0,0,0,0.18)`),r.addColorStop(.08,`rgba(0,0,0,0)`),r.addColorStop(.92,`rgba(0,0,0,0)`),r.addColorStop(1,`rgba(0,0,0,0.18)`),n.fillStyle=r,n.fillRect(0,0,64,256);for(let e of[14,214])for(let t=0;t<5;t++)n.fillStyle=`#3a4248`,n.fillRect(16,e+t*6,32,3),n.fillStyle=`rgba(255,255,255,0.25)`,n.fillRect(16,e+t*6+3,32,1);return n.fillStyle=`#f2efe6`,n.fillRect(18,52,28,12),n.strokeStyle=`#59636a`,n.strokeRect(18,52,28,12),n.fillStyle=`#2c3236`,n.fillRect(48,112,6,30),n.fillStyle=`#c9ced2`,n.beginPath(),n.arc(51,152,3,0,Math.PI*2),n.fill(),e?.(n),Zt(t)}function cn(e,t){let[n,r]=Xt(64,128);r.fillStyle=e,r.fillRect(0,0,64,128);let i=A(e.length*97+t.length);for(let e=0;e<900;e++)r.fillStyle=i()>.5?`rgba(255,255,255,0.12)`:`rgba(0,0,0,0.07)`,r.fillRect(i()*64,i()*128,1,2);return r.fillStyle=t,r.fillRect(0,12,64,6),r.fillRect(0,110,64,6),Zt(n)}var ln=class{group=new re;owned=[];lists=new Map;box;q=new _e;e=new Ie;v=new g;s=new g;constructor(){this.box=this.keep(new je(1,1,1))}keep(e){return this.owned.push(e),e}lambert(e){return this.keep(new p(e))}m(e,t,n,r,i,a,o=0,s=0,c=0){return this.e.set(s,o,c,`YXZ`),this.q.setFromEuler(this.e),new E().compose(this.v.set(e,t,n),this.q,this.s.set(r,i,a))}frame(e,t,n,r){return this.m(e,t,n,1,1,1,r)}add(e,t,n){let r=this.lists.get(e);r||this.lists.set(e,r=[]),r.push(n?n.clone().multiply(t):t)}mesh(e,t){let n=new v(e,t);return this.group.add(n),n}room(e,t){let n=this.keep(new je(e.x1-e.x0,e.h,e.z1-e.z0)),r=this.keep(new y({visible:!1}));for(let e of t)e.side=1;this.mesh(n,[t[0],t[1],t[2],r,t[3],t[4]]).position.set((e.x0+e.x1)/2,e.h/2,(e.z0+e.z1)/2)}finish(){for(let[e,t]of this.lists){let n=new ve(this.box,e,t.length);t.forEach((e,t)=>n.setMatrixAt(t,e)),n.instanceMatrix.needsUpdate=!0,n.computeBoundingSphere(),this.owned.push(n),this.group.add(n)}this.lists.clear()}dispose(){for(let e of this.owned)e.dispose()}};function un(e,n,r,i){let[a,o]=Xt(128,128),s=o.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,`rgba(255,255,255,1)`),s.addColorStop(.5,`rgba(255,255,255,0.4)`),s.addColorStop(1,`rgba(255,255,255,0)`),o.fillStyle=s,o.fillRect(0,0,128,128);let c=e.keep(new y({color:i,map:e.keep(Zt(a)),transparent:!0,opacity:.3,depthWrite:!1,blending:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),l=e.keep(new t(1.5,1.1));l.rotateX(-Math.PI/2);let u=e.mesh(l,c);return u.position.set(n,.006,r),u.renderOrder=1,c}function dn(e,t,n,r,i){let a=.07;e.add(i.frame,e.m(-n/2-a/2,r/2,.02,a,r+a,.08),t),e.add(i.frame,e.m(n/2+a/2,r/2,.02,a,r+a,.08),t),e.add(i.frame,e.m(0,r+a/2,.02,n+a*2,a,.08),t),e.add(i.leaf,e.m(0,r/2,.025,n,r,.04),t),e.add(i.knob,e.m(n/2-.12,1,.06,.14,.03,.04),t),e.add(i.sign,e.m(0,r+.32,.02,1,.3,.02),t)}function fn(e,t){let n=e.keep(new Se(.105,20,14)),r=e.keep(new ne({map:e.keep(nn()),shininess:30,specular:3355443})),i=new ve(n,r,t.length),a=new E,o=new _e,s=new Ie,c=new g,l=new g(1,1,1);t.forEach(([e,t,n],r)=>{s.set(r*1.7,r*2.3,r*.9),i.setMatrixAt(r,a.compose(c.set(e,t,n),o.setFromEuler(s),l))}),i.instanceMatrix.needsUpdate=!0,i.computeBoundingSphere(),e.keep(i),e.group.add(i)}function pn(e,t,n,r){e.add(n,e.m(t.x,.42,t.z,t.len,.05,.32));for(let n of[-.45,0,.45]){let i=t.x+t.len*n;e.add(r,e.m(i,.2,t.z-.11,.04,.4,.04)),e.add(r,e.m(i,.2,t.z+.11,.04,.4,.04)),e.add(r,e.m(i,.08,t.z,.03,.03,.22))}e.add(r,e.m(t.x,.08,t.z,t.len*.9,.03,.03))}function mn(e,t,n){let r=.52,i=.28,a=.27,o=.012,s=t=>e.keep(new ne({color:t,shininess:110,specular:9079434})),c=s(1916815),l=e.lambert({color:1382429}),u=e.lambert({color:2764083}),d=e.keep(new ne({color:13225684,shininess:80,specular:16777215})),f=e.lambert({color:2566961}),p=e.keep(new ne({shininess:110,specular:9079434,map:e.keep(rn(256,64,`#f6f7f8`,(e,t,n)=>{e.fillStyle=`#1d3f8f`,e.font=`bold italic 30px ${j}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`VOLLEYBALL`,t/2,n/2+1)}))}));e.add(c,e.m(0,.01,0,r,.02,a),t);for(let n of[-1,1])e.add(c,e.m(n*(r/2-o/2),i/2,0,o,i,a),t),e.add(c,e.m(0,i/2,n*(a/2-o/2),r,i,o),t),e.add(l,e.m(0,i/2,n*(a/2-o-.002),r-o*2,.26,.004),t),e.add(l,e.m(n*(r/2-o-.002),i/2,0,.004,.26,a-o*2),t);e.add(l,e.m(0,.022,0,r-o*2,.004,a-o*2),t),e.add(p,e.m(0,.13,.137,r*.82,.1,.003),t);let m=.3,h=.22000000000000003/2;for(let n of[-1,1])e.add(c,e.m(n*(r/2-h/2),i,0,h,o,a),t),e.add(u,e.m(n*(r/2-h/2),.28800000000000003,0,h,.004,.014),t);for(let[n,r]of[[1,160*Math.PI/180],[-1,150*Math.PI/180]]){let s=n*a/2,l=Math.sin(r),u=-n*Math.cos(r),f=n*(r-Math.PI),p=e=>[i+l*e,s+u*e],[h,g]=p(a/4);e.add(c,e.m(0,h,g,m,o,a/2,0,f),t);let[_,v]=p(a/2-.007);e.add(d,e.m(0,_,v,m,.016,.01,0,f),t)}e.add(d,e.m(.162,.29400000000000004,0,.026,.012,.02),t),e.add(d,e.m(.18,.268,.03,.012,.04,.006,.3,.9),t),e.add(n,e.m(.07,.22000000000000003,-.03,.17,.1,.15,.3,.2,.1),t),e.add(n,e.m(.12,.265,-.06,.12,.05,.1,-.4,.5),t);let g=new re,_=e.keep(new ne({color:14478582,shininess:90,specular:16777215})),y=s(13123630),x=e.lambert({color:15921902}),S=(t,n,r)=>{let i=new v(e.keep(t),n);i.position.y=r,g.add(i)};S(new b(.038,.036,.23,20),_,.115),S(new b(.039,.039,.012,20),y,.06),S(new b(.024,.038,.035,20),_,.2475),S(new b(.027,.027,.04,16),y,.285),S(new b(.006,.012,.035,10),x,.3225),g.applyMatrix4(t.clone().multiply(e.m(-.08,.024,-.07,1,1,1,0,.42,-.12))),e.group.add(g);let ee=[[r/2-.02,.23000000000000004,0],[.32,.004,.05],[.28,.004,.30500000000000005],[.02,.004,.405],[-.52/2+.02,.004,.265],[-.52/2-.05,.004,.04],[-.52/2+.02,.23000000000000004,0]];for(let n=1;n<ee.length;n++){let[r,i,a]=ee[n-1],[o,s,c]=ee[n],l=o-r,u=s-i,d=c-a,p=Math.hypot(l,u,d);e.add(f,e.m((r+o)/2,(i+s)/2,(a+c)/2,.038,.006,p,Math.atan2(l,d),-Math.atan2(u,Math.hypot(l,d))),t)}e.add(f,e.m(-.12,.008,.355,.2,.012,.055,-.45),t);for(let n of[-1,1])e.add(d,e.m(n*.264,.24000000000000002,0,.006,.03,.03),t)}function hn(){let e=new ln,n=O.x1-O.x0,r=O.z1-O.z0,i=e.keep(new t(n,r));i.rotateX(-Math.PI/2),e.mesh(i,e.keep(new ne({map:e.keep(Qt()),shininess:40,specular:2760728}))).position.set((O.x0+O.x1)/2,0,(O.z0+O.z1)/2);let[a]=$t(n,O.h,!1,2.2),[o]=$t(r,O.h,!1,2.2),s=e.lambert({map:e.keep(a)}),c=e.lambert({map:e.keep(o)}),l=e.lambert({map:e.keep(en(`#8c8f92`,256,256,5))});e.room(O,[c,c,l,s,s]);let u=e.lambert({color:6055020}),d=e.keep(new y({color:16183778}));for(let t=-12;t<=12;t+=4){e.add(u,e.m(t,O.h-.5,0,.18,.22,r)),e.add(u,e.m(t,O.h-1.3,0,.12,.12,r));for(let n=O.z0+1;n<O.z1;n+=2)e.add(u,e.m(t,O.h-.9,n,.06,.8,.06,0,0,.5));for(let n of[-6,0,6])e.add(u,e.m(t,O.h-1.45,n,.5,.12,.5)),e.add(d,e.m(t,O.h-1.52,n,.4,.02,.4))}let f=e.lambert({color:15921386}),p=e.lambert({color:3951194}),m=e.lambert({color:13123630});for(let t of[-1,1]){e.add(p,e.m(0,1.275,t*Et.post,.1,2.55,.1)),e.add(p,e.m(0,.04,t*Et.post,.4,.08,.5));for(let n=0;n<9;n++)e.add(n%2?f:m,e.m(0,Et.top-Et.h+.05+n*.2,t*Tt.hz,.02,.2,.02))}let h=e.keep(new t(Et.hz*2,Et.h));h.rotateY(Math.PI/2),e.mesh(h,e.lambert({map:e.keep(tn()),transparent:!0,depthWrite:!1,side:2})).position.set(0,Et.top-Et.h/2,0),e.add(f,e.m(0,Et.top-.035,0,.012,.07,Et.hz*2)),e.add(f,e.m(0,Et.top-Et.h+.025,0,.01,.05,Et.hz*2)),e.add(u,e.m(0,Et.top-.035,0,.006,.01,Et.post*2));for(let[t,n]of[[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]])e.add(u,e.m(t,.75,-Et.post-.6+n,.04,1.5,.04));e.add(p,e.m(0,1.5,-Et.post-.6,.62,.06,.62)),e.add(p,e.m(0,1.75,-Et.post-.85,.62,.5,.04));let g=e.lambert({color:12159576}),_=e.lambert({color:4869973});for(let t of Nt)pn(e,t,g,_);let v=Dt.x,b=Dt.z,x=e.lambert({color:10134442});for(let[t,n]of[[-.45,-.3],[.45,-.3],[-.45,.3],[.45,.3]])e.add(x,e.m(v+t,.5,b+n,.03,.9,.03)),e.add(_,e.m(v+t,.04,b+n,.08,.08,.08));for(let t of[.25,.95])e.add(x,e.m(v,t,b-.3,.92,.02,.02)),e.add(x,e.m(v,t,b+.3,.92,.02,.02)),e.add(x,e.m(v-.45,t,b,.02,.02,.62)),e.add(x,e.m(v+.45,t,b,.02,.02,.62));for(let t=0;t<6;t++)e.add(x,e.m(v-.45+t*.18,.6,b-.3,.01,.7,.01));let S=[];for(let e=0;e<3;e++)for(let t=0;t<4;t++)for(let n=0;n<3;n++)S.push([v-.32+t*.21+e%2*.1,.38+e*.19,b-.2+n*.2+e%2*.08]);S.push([3.4,.105,-3.6],[11.2,.105,6.3],[-4.8,.105,7]),fn(e,S);let ee=e.mesh(e.keep(new t(3.2,1.6)),e.keep(new y({map:e.keep(rn(512,256,`#1d2228`,(e,t,n)=>{e.fillStyle=`#e9ecef`,e.font=`bold 34px ${j}`,e.textAlign=`center`,e.fillText(`HOME`,t*.22,52),e.fillText(`GUEST`,t*.78,52),e.fillText(`SET`,t/2,52),e.font=`bold 120px ${j}`,e.fillStyle=`#f2b13a`,e.fillText(`00`,t*.22,190),e.fillText(`00`,t*.78,190),e.font=`bold 72px ${j}`,e.fillStyle=`#7fd36a`,e.fillText(`1`,t/2,170),e.strokeStyle=`#4b535b`,e.lineWidth=6,e.strokeRect(4,4,t-8,n-8)}))})));ee.rotation.y=-Math.PI/2,ee.position.set(O.x1-.085,5,0),e.add(p,e.m(O.x1-.05,5,0,.06,1.8,3.4));let te=e.lambert({map:e.keep(rn(256,80,`#f4f1e8`,(e,t,n)=>{e.fillStyle=`#23303d`,e.font=`bold 30px ${j}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`バレーボール部 部室`,t/2,n/2),e.strokeStyle=`#23303d`,e.lineWidth=4,e.strokeRect(3,3,t-6,n-6)}))});dn(e,e.frame(Ot.x,0,O.z0,0),Ot.w,Ot.h,{frame:u,leaf:e.lambert({color:5208682}),knob:e.lambert({color:13225682}),sign:te});let C=un(e,Ot.x,O.z0+.65,16770744),w=e.lambert({map:e.keep(rn(256,80,`#f4f1e8`,(e,t,n)=>{e.fillStyle=`#23303d`,e.font=`bold 34px ${j}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`体育倉庫`,t/2,n/2),e.strokeStyle=`#23303d`,e.lineWidth=4,e.strokeRect(3,3,t-6,n-6)}))});dn(e,e.frame(kt.x,0,O.z0,0),kt.w,kt.h,{frame:u,leaf:e.lambert({color:8226704}),knob:e.lambert({color:3818056}),sign:w});let T=un(e,kt.x,O.z0+.65,16770744);{let n=e.frame(Ht.x,0,Ht.z,Math.PI);for(let t of[-1,1])e.add(_,e.m(t*.42,.75,0,.04,1.5,.04),n),e.add(_,e.m(t*.42,.02,0,.08,.04,.5),n);e.add(u,e.m(0,1.2,-.012,.98,.72,.02),n),e.mesh(e.keep(new t(.92,.66)),e.lambert({map:e.keep(rn(256,184,`#f4f5f2`,(e,t,n)=>{e.fillStyle=`#d9874a`,e.fillRect(28,26,t-56,n-52),e.strokeStyle=`#fff`,e.lineWidth=3,e.strokeRect(28,26,t-56,n-52),e.beginPath();for(let r of[t/2-34,t/2+34])e.moveTo(r,26),e.lineTo(r,n-26);e.stroke(),e.strokeStyle=`#222`,e.lineWidth=4,e.beginPath(),e.moveTo(t/2,18),e.lineTo(t/2,n-18),e.stroke();let r=(t,n,r)=>{e.fillStyle=r,e.beginPath(),e.arc(t,n,8,0,Math.PI*2),e.fill()};for(let[e,i]of[[.58,.3],[.58,.7],[.58,.5],[.8,.3],[.8,.7],[.8,.5]])r(t*e,n*i,`#2f6fd6`);for(let[e,i]of[[.42,.3],[.42,.7],[.42,.5],[.2,.3],[.2,.7],[.2,.5]])r(t*e,n*i,`#d6453a`);e.strokeStyle=`#f2c230`,e.lineWidth=3,e.setLineDash([6,4]),e.beginPath(),e.moveTo(t*.86,n*.75),e.quadraticCurveTo(t*.55,n*.1,t*.25,n*.4),e.stroke()}))})).applyMatrix4(n.clone().multiply(e.m(0,1.2,.001,1,1,1)))}e.finish();let re=0;return{group:e.group,frame(e){re+=e,C.opacity=.18+.14*(.5+.5*Math.sin(re*2.2)),T.opacity=C.opacity},dispose:()=>e.dispose()}}function gn(){let e=new ln,n=k.x1-k.x0,r=k.z1-k.z0,i=e.keep(new t(n,r));i.rotateX(-Math.PI/2);let a=e.keep(en(`#8f9a8e`,256,256,13,64));a.wrapS=a.wrapT=ae,a.repeat.set(n/1.2,r/1.2),e.mesh(i,e.lambert({map:a})).position.set((k.x0+k.x1)/2,0,(k.z0+k.z1)/2);let o=t=>{let[n]=$t(t,k.h,!1,.12);return e.lambert({map:e.keep(n)})},s=o(r),c=e.lambert({map:e.keep(en(`#d8d6cf`,128,128,3,32))});e.room(k,[s,s,c,o(n),o(n)]);let l=e.keep(new y({color:15988475})),u=e.lambert({color:15132906});for(let t of[-1.6,1.6])e.add(u,e.m(t,k.h-.04,0,1.3,.06,.3)),e.add(l,e.m(t,k.h-.08,0,1.2,.03,.2));let d={steel:e.lambert({color:9346214}),inside:e.lambert({color:5134431}),face:e.lambert({map:e.keep(sn())}),hinge:e.lambert({color:3818056})},f=[e.lambert({color:2772892}),e.lambert({color:14278114}),e.lambert({color:13123630})],p=e.lambert({color:2042422}),m=[e.lambert({map:e.keep(cn(`#f4f4f0`,`#7fa7d6`))}),e.lambert({map:e.keep(cn(`#9cc8e6`,`#ffffff`))}),e.lambert({map:e.keep(cn(`#f2b8c6`,`#ffffff`))}),e.lambert({map:e.keep(cn(`#f6d77a`,`#e08a3a`))})],h=new Map([[3,{a:1.95,jersey:0,bag:!0,towel:1}],[9,{a:1.2,jersey:1}],[14,{a:2.3,bag:!0,towel:3,jersey:2}]]),g=new Map([[6,{a:1.6,jersey:0,towel:0}]]),_=an.map(t=>e.lambert({map:e.keep(sn(t))})),v=new Map([[1,0],[5,1],[7,3],[11,5],[15,4]]),b=new Map([[2,2],[9,0]]),x=(t,n,r)=>{let{w:i,d:a,h:o}=At,s=d.steel;e.add(d.inside,e.m(0,o/2,.01,i,o,.02),t),e.add(s,e.m(-i/2+.01,o/2,a/2,.02,o,a),t),e.add(s,e.m(i/2-.01,o/2,a/2,.02,o,a),t),e.add(s,e.m(0,o-.01,a/2,i,.02,a),t),e.add(s,e.m(0,.05,a/2,i,.1,a),t),e.add(d.inside,e.m(0,1.5,a/2,i-.04,.015,a-.04),t);let c=o-.12,l=n?.a??0,u=t.clone().multiply(e.frame(-i/2+.005,0,a,-l));if(e.add(s,e.m(i/2-.005,.1+c/2,-.01,i-.01,c,.018),u),e.add(r===void 0?d.face:_[r],e.m(i/2-.005,.1+c/2,5e-4,i-.012,c-.004,.002),u),n&&(e.add(d.hinge,e.m(0,1.42,a/2,i-.06,.012,.012),t),n.jersey!==void 0&&(e.add(f[n.jersey],e.m(0,1.12,a/2,i-.1,.52,.06),t),e.add(f[n.jersey],e.m(0,1.34,a/2,i-.06,.1,.05),t)),n.bag&&e.add(p,e.m(0,.24,a/2+.02,i-.08,.26,a-.12),t),n.towel!==void 0)){let t=m[n.towel],r=i/2+.04;e.add(t,e.m(r,.1+c+.006,-.01,.2,.012,.034),u),e.add(t,e.m(r,.1+c-.17,.01,.2,.34,.008),u),e.add(t,e.m(r,.1+c-.12,-.03,.2,.24,.008),u)}},S=k.x0+At.d+.02+At.w/2;for(let t=0;S+t*At.w+At.w/2<=k.x1-.75;t++)x(e.frame(S+t*At.w,0,k.z0,0),h.get(t),v.get(t));let ee=k.z0+At.d+.02+At.w/2;for(let t=0;ee+t*At.w+At.w/2<=k.z1-.6;t++)x(e.frame(k.x0,0,ee+t*At.w,Math.PI/2),g.get(t),b.get(t));let te=e.lambert({color:12884582}),ne=e.lambert({color:5989226});for(let t of Mt)pn(e,t,te,ne);{let t=Mt[0],n=t.x+.9;e.add(m[0],e.m(n,.451,t.z+.02,.34,.012,.28)),e.add(m[0],e.m(n,.345,t.z+.166,.34,.2,.012,0,.08)),e.add(m[1],e.m(t.x-1.6,.465,t.z,.26,.04,.2,.15)),e.add(m[1],e.m(t.x-1.6,.495,t.z,.25,.03,.19,.18))}{let t=Mt[1],n=t.x-.5,r=m[2];e.add(r,e.m(n,.455,t.z,.36,.02,.26,.4)),e.add(r,e.m(n+.05,.48,t.z-.02,.24,.03,.18,-.5,.12)),e.add(r,e.m(n-.06,.495,t.z+.03,.18,.025,.14,1.1,-.1,.15)),e.add(r,e.m(n+.1,.325,t.z-.166,.22,.26,.012,0,-.06))}let C=e.lambert({color:4015696}),w=k.x1-.45,T=k.z0+.45;e.add(C,e.m(w,.03,T,.6,.04,.6));for(let[t,n,r,i]of[[0,-.3,.6,.02],[0,.3,.6,.02],[-.3,0,.02,.6],[.3,0,.02,.6]])e.add(C,e.m(w+t,.3,T+n,r,.5,i));fn(e,[[w-.14,.16,T-.14],[w+.12,.16,T-.13],[w-.13,.16,T+.12],[w+.13,.16,T+.13],[w,.36,T],[w-.1,.42,T+.13],[w+.12,.43,T-.06],[1.3,.105,-.25]]),mn(e,e.frame(2.9,0,.3,-.35),m[1]);{let t=e.lambert({map:e.keep(en(`#f1f1ec`,64,64,29))}),n=e.lambert({color:2772892}),r=e.lambert({color:12172479}),i=e.frame(.85,0,1.55,.55);e.add(t,e.m(-.125,.015,0,.25,.03,.09,0,0,.03),i),e.add(n,e.m(-.2,.019,0,.014,.034,.093,0,0,.03),i),e.add(n,e.m(-.225,.02,0,.014,.034,.093,0,0,.03),i);let a=-1.134;e.add(t,e.m(.042,.013,.091,.2,.026,.084,a),i),e.add(r,e.m(.076,.0135,.164,.04,.027,.086,a),i),e.add(r,e.m(0,.014,.004,.07,.028,.09,-.57),i)}let re=e.mesh(e.keep(new t(1.5,.95)),e.lambert({map:e.keep(rn(384,244,`#f7f8f6`,(e,t)=>{e.fillStyle=`#2b4e8c`,e.font=`bold 30px ${j}`,e.fillText(`今日の練習`,22,46),e.fillStyle=`#333`,e.font=`24px ${j}`,[`① アップ・パス`,`② サーブ 30本`,`③ スパイク`,`④ ゲーム練`].forEach((t,n)=>e.fillText(t,30,92+n*36)),e.fillStyle=`#c8402e`,e.font=`bold 24px ${j}`,e.fillText(`ファイト!`,t-140,220)}))}));re.rotation.y=-Math.PI/2,re.position.set(k.x1-.06,1.5,-.6),e.add(u,e.m(k.x1-.03,1.5,-.6,.03,1.02,1.58)),e.add(ne,e.m(k.x1-.08,1,-.6,.08,.03,1.2));let ie=e.lambert({map:e.keep(rn(256,80,`#f4f1e8`,(e,t,n)=>{e.fillStyle=`#23303d`,e.font=`bold 34px ${j}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`体育館`,t/2,n/2),e.strokeStyle=`#23303d`,e.lineWidth=4,e.strokeRect(3,3,t-6,n-6)}))});dn(e,e.frame(jt.x,0,k.z1,Math.PI),jt.w,jt.h,{frame:e.lambert({color:6055020}),leaf:e.lambert({color:5208682}),knob:e.lambert({color:13225682}),sign:ie});let oe=un(e,jt.x,k.z1-.6,16770744);e.finish();let se=0;return{group:e.group,frame(e){se+=e,oe.opacity=.18+.14*(.5+.5*Math.sin(se*2.2))},dispose:()=>e.dispose()}}var M=function(e){return e[e.Solid=0]=`Solid`,e[e.Wood=1]=`Wood`,e[e.Tatami=2]=`Tatami`,e[e.Stone=3]=`Stone`,e[e.Ground=4]=`Ground`,e[e.Leaves=5]=`Leaves`,e[e.Print=6]=`Print`,e[e.Rice=7]=`Rice`,e[e.Water=8]=`Water`,e[e.Bark=9]=`Bark`,e[e.Shoji=10]=`Shoji`,e[e.Tea=11]=`Tea`,e[e.Melon=12]=`Melon`,e[e.Court=13]=`Court`,e}({}),N=(e=16777215,t=.16)=>({color:e,surface:1,gloss:t}),_n=(e=16777215)=>({color:e,surface:3}),P=Math.PI*2,F=Math.PI/2,vn=new g(0,1,0),yn=class{kit;positions=[];normals=[];colors=[];finish=[];uvs=[];index=[];grain=A(307);normal=new n;point=new g;dir=new g;tint=new Ne;cube=new je;ball=new Se(1,12,8);card=new t;cylinder=new b(1,1,1,12);round=new b(1,1,1,36);constructor(e){this.kit=e}add(e,t,n,r=0){let{position:i,normal:a,uv:o}=e.attributes,s=this.positions.length/3,{color:c,surface:l=0,gloss:u=0,glow:d=0}=typeof n==`number`?{color:n}:n;this.tint.setHex(c),this.normal.getNormalMatrix(t);let f=l===1,p=this.grain(),m=f?new g().setFromMatrixScale(t):null;for(let n=0;n<i.count;n++){let s=this.point.fromBufferAttribute(i,n),c=this.dir.fromBufferAttribute(a,n),f=o.getX(n),h=o.getY(n);if(m&&e===this.cube){let e=(s.x+.5)*m.x,t=(s.y+.5)*m.y,n=(s.z+.5)*m.z;c.y?[f,h]=m.x>m.z?[e,n]:[n,e]:c.x?[f,h]=m.y>m.z?[t,n]:[n,t]:[f,h]=m.x>m.y?[e,t]:[t,e],f=f/3.5+p,h=h/1.4+p}else if(m){let e=h;h=f+p,f=e*m.y/2.6+p}else(l===5||l===7||l===6)&&(f=(r%2+.012+f*.976)*.5,h=(1-Math.floor(r/2)+.012+h*.976)*.5);s.applyMatrix4(t),c.applyNormalMatrix(this.normal),this.positions.push(s.x,s.y,s.z),this.normals.push(c.x,c.y,c.z),this.colors.push(this.tint.r,this.tint.g,this.tint.b),this.finish.push(l,u,d),this.uvs.push(f,h)}let h=e.index;if(h)for(let e=0;e<h.count;e++)this.index.push(s+h.getX(e));else for(let e=0;e<i.count;e++)this.index.push(s+e)}box(e,t,n,r,i,a,o,s=0,c=0,l=0){this.add(this.cube,this.kit.m(t,n,r,i,a,o,s,c,l),e)}plane(e,t,n,r,i,a,o=0,s=0,c=0,l=0){this.add(this.card,this.kit.m(t,n,r,i,a,1,o,s,c),e,l)}oval(e,t,n,r,i,a=i,o=i,s=0,c=0,l=0){this.add(this.ball,this.kit.m(t,n,r,i,a,o,s,c,l),e)}disc(e,t,n,r,i,a,o=0,s=0){this.add(this.round,this.kit.m(t,n,r,i,a,i,0,o,s),e)}rod(e,t,n,r,i=r){let a=new g(...t),o=new g(...n).sub(a),s=new g(r,o.length(),r),c=new _e().setFromUnitVectors(vn,o.clone().normalize()),l=i===r?this.cylinder:new b(i/r,1,1,9);this.add(l,new E().compose(a.addScaledVector(o,.5),c,s),e)}ring(e,t,n,r,i,a,o=F,s=0,c=P){this.add(new C(i,a,6,32,c),this.kit.frame(t,n,r,s).multiply(new E().makeRotationX(o)),e)}lathe(e,t,n,r,i,a=36){this.add(new he(i.map(([e,t])=>new f(e,t)),a),this.kit.frame(t,n,r,0),e)}build(e,t=this.kit.group){let n=this.kit.keep(new me);n.setIndex(this.index),n.setAttribute(`position`,new T(this.positions,3)),n.setAttribute(`normal`,new T(this.normals,3)),n.setAttribute(`tint`,new T(this.colors,3)),n.setAttribute(`finish`,new T(this.finish,3)),n.setAttribute(`uv`,new T(this.uvs,2));let r=new v(n,e);return t.add(r),r}},bn=`
  uniform sampler2D grainMap, contactMap;
  uniform vec4 enclosure, sceneFocus;
  uniform vec3 skyFill, bounceFill, lightDir, sunTint;
  uniform float sceneTime, floorY, grainReady;
  varying vec3 scenePos;
  #ifdef DAYLIGHT
    uniform highp sampler2DShadow sunMap;
    uniform mat4 sunMatrix;
    uniform float sunTexel;
    float sunlight(vec3 p,vec3 n) {
      vec3 uv=(sunMatrix*vec4(p+n*.009,1.)).xyz*.5+.5;
      if(any(greaterThan(abs(uv.xy-.5),vec2(.497)))) return 1.;
      uv.z-=.00017;
      vec2 d=vec2(.86,.34)*sunTexel;
      return .25*(texture(sunMap,uv+vec3(d,0.))+texture(sunMap,uv-vec3(d,0.))
           +texture(sunMap,uv+vec3(-d.y,d.x,0.))+texture(sunMap,uv+vec3(d.y,-d.x,0.)));
    }
  #endif
  #ifdef CRAFT
    varying vec3 paint;
    varying vec2 detailUv;
    #ifdef BOTANY
      uniform sampler2D leavesMap;
      uniform float leavesReady;
    #endif
  #endif
  // The avatar is the target only in orbit and overhead views. The camera's position
  // comes from the draw itself, so a mirror uses its own side of the room.
  bool outsideWall(vec3 p) {
    if (sceneFocus.w < .5) return false;
    if (enclosure.x > 0.) {
      vec2 edge = enclosure.xy;
      vec2 same = sign(cameraPosition.xz) * p.xz;
      if (cameraPosition.y > enclosure.z && p.y > enclosure.z - enclosure.w) return true;
      if (p.y > floorY + .015 &&
        ((abs(cameraPosition.x) > edge.x - .06 && same.x > edge.x - enclosure.w) ||
         (abs(cameraPosition.z) > edge.y - .06 && same.y > edge.y - enclosure.w))) return true;
    }
    return false;
  }
  float sq(float x) { return x*x; }
  float beam(float distanceToAxis, float radius) { return exp2(-sq(distanceToAxis/radius)); }
  float halo(vec3 delta, float radius) {
    float r = dot(delta,delta) / (radius*radius);
    return 1. / (1. + r * (1. + .35*r));
  }
  float boxMask(vec2 p, vec2 r, float edge) {
    vec2 d=abs(p)-r;
    return 1. - smoothstep(-edge, edge, max(d.x,d.y));
  }
  float repeatGap(float x, float spacing) {
    return abs(fract(x/spacing+.5)-.5)*spacing;
  }
  // Sample one quadrant without fetching its neighbour even at a mirrored join.
  vec3 tile(vec2 uv,vec2 offset) {
    vec2 t=1.-abs(fract(uv*.5)*2.-1.);
    return texture2D(grainMap,offset+.006+.488*t).rgb;
  }
  vec2 projectSurface(vec3 p, vec3 n) {
    vec3 a=abs(n);
    return a.y>max(a.x,a.z)?p.xz:a.z>a.x?p.xy:p.zy;
  }
`,xn=`
  vec3 p=scenePos;
  vec3 n=transformNormalByInverseViewMatrix(normal, viewMatrix);
  vec3 eye=normalize(cameraPosition-p);
  float facing=max(0.,dot(n,eye));
  float rim=pow(1.-min(facing,1.),4.);
  vec2 planar=projectSurface(p,n);
  float clock=sceneTime;
  vec3 base=diffuseColor.rgb;
  float gloss=.035;
  float emission=0.;
  bool plant=false;
  #ifdef CRAFT
    gloss=paint.y;
    emission=paint.z;
    int kind=int(paint.x+.5);
    if (kind==${M.Wood}) {
      base*=mix(vec3(1.),tile(detailUv,vec2(0.,.5))*vec3(1.21,1.62,2.16),grainReady);
    } else if(kind==${M.Stone}) {
      base*=mix(vec3(1.),clamp(tile(planar*.56,vec2(.5))*4.7,.35,2.1),grainReady*.82);
    } else if(kind==${M.Tatami}) {
      base*=mix(vec3(1.),tile(planar*1.45,vec2(0.))*vec3(1.47,1.64,1.98),grainReady*.84);
    } else if(kind==${M.Ground}) {
      base*=mix(vec3(1.),tile(planar*.35,vec2(.5,0.))*vec3(1.24,1.35,1.57),grainReady);
    }
    #ifdef BOTANY
      if(kind==${M.Leaves}){
        if(leavesReady<.5)discard;
        vec4 leaf=texture2D(leavesMap,detailUv);
        if(leaf.a<.48)discard;
        base*=leaf.rgb;
        plant=true;
        emission=0.;
        if(sceneFocus.w>.5) {
          vec3 v=sceneFocus.xyz-cameraPosition;
          vec3 a=p-cameraPosition;
          float t=dot(v,a)/max(.01,dot(v,v));
          if(t>0. && t<1. && length(a-t*v)<.82)discard;
        }
      }
    #endif
  #endif
  float floorGap=p.y-floorY;
  float up=max(n.y,0.);
  float skyFactor=clamp(n.y*.42+.58,0.,1.);
  float diffuse=max(0.,dot(n,lightDir));
  float spec=pow(max(dot(n,normalize(eye+lightDir)),0.),32.);
  float shadow=mix(1.,texture2D(contactMap,p.xz/36.+.5).r,1.-smoothstep(.03,.95,abs(floorGap)));
  vec3 fill=mix(bounceFill,skyFill,skyFactor);
  vec3 direct=sunTint*(plant?.34+.66*abs(dot(n,lightDir)):diffuse);
  vec3 shine=gloss*(sunTint*spec*.42+skyFill*(.12+.74*rim));
  vec3 addLight=vec3(0.);
  vec3 reflected=reflect(-eye,n);
  float sunVisible=1.;
  #ifdef DAYLIGHT
    sunVisible=sunlight(p,n);
    shadow*=.76+.24*sunVisible;
  #endif
`,Sn=class{kit;spec;map=Xt(1024,1024);params;seen=new Set;images=new Map;drawSun;constructor(e,t){this.kit=e,this.spec=t;let[,n]=this.map;n.fillStyle=`#fff`,n.fillRect(0,0,1024,1024),n.translate(512,512),n.scale(1024/36,-1024/36);let r={value:0},i={value:0},a=this.image(new URL(new URL(`materials-CkURcvE0.webp`,import.meta.url).href,``+import.meta.url).href,()=>r.value=1),o=t.foliage===`island`?new URL(new URL(`island-plants-BVfLpnR9.webp`,import.meta.url).href,``+import.meta.url).href:new URL(new URL(`botany-D9fpq7hw.webp`,import.meta.url).href,``+import.meta.url).href,s=t.foliage?this.image(o,()=>i.value=1):null;this.params={grainMap:{value:a},grainReady:r,leavesMap:{value:s},leavesReady:i,contactMap:{value:e.keep(Zt(this.map[0],!1))},sceneTime:{value:0},sceneFocus:{value:new te(0,0,0,0)},floorY:{value:t.floor??0},enclosure:{value:t.room?new te(...t.room):new te(0,0,0,0)},skyFill:{value:new Ne(t.sky).multiplyScalar(t.ambient)},bounceFill:{value:new Ne(t.bounce).multiplyScalar(t.ambient)},lightDir:{value:new g(...t.direction).normalize()},sunTint:{value:new Ne(t.key).multiplyScalar(t.sun)}}}image(e,t){let n=this.images.get(e);if(!t&&n)return n;let r=this.kit.keep(new ue().load(e,t));return r.colorSpace=De,r.anisotropy=4,t||this.images.set(e,r),r}shade(e,t,n,r,i=.7,a=0){let[,o]=this.map;o.save(),o.translate(e,t),o.rotate(-a),o.scale(n,r);let s=o.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,`rgba(0,0,0,${i})`),s.addColorStop(.48,`rgba(0,0,0,${i*.68})`),s.addColorStop(1,`transparent`),o.fillStyle=s,o.fillRect(-1,-1,2,2),o.restore()}step(e,t){this.drawSun?.(),this.params.sceneTime.value+=e,t?this.params.sceneFocus.value.set(t.x,t.y,t.z,1):this.params.sceneFocus.value.w=0}get clock(){return this.params.sceneTime}get focus(){return this.params.sceneFocus}get enclosure(){return this.params.enclosure}get relief(){let{grainMap:e,grainReady:t,contactMap:n,sceneFocus:r}=this.params;return{grainMap:e,grainReady:t,contactMap:n,sceneFocus:r}}bake(){let{daylight:e,room:t}=this.spec;if(!e||!t)return;let n=Math.hypot(t[0],t[1])*1.08,r=n>12?1536:1024,i=new l(r,r,_);i.compareFunction=515,i.minFilter=i.magFilter=Fe;let a=this.kit.keep(new w(r,r,{depthTexture:i,format:Te})),o=new oe(-n,n,n,-n,.1,n*4);o.position.copy(this.params.lightDir.value).multiplyScalar(n*2),o.lookAt(0,0,0),o.updateMatrixWorld(),Object.assign(this.params,{sunMap:{value:i},sunMatrix:{value:new E().multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)},sunTexel:{value:1/r}});let s=this.kit.keep(new D({side:2,colorWrite:!1,uniforms:{edge:this.params.enclosure},vertexShader:`
        varying vec3 p;
        void main(){
          vec4 v=vec4(position,1.);
          #ifdef USE_INSTANCING
            v=instanceMatrix*v;
          #endif
          p=(modelMatrix*v).xyz;
          gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        }`,fragmentShader:`
        uniform vec4 edge;
        varying vec3 p;
        void main(){
          if(any(greaterThan(abs(p.xz),edge.xy-edge.w))||p.y<.008||p.y>edge.z-.37)discard;
          gl_FragColor=vec4(1.);
        }`})),c=new le;this.kit.group.updateMatrixWorld(!0),this.kit.group.traverseVisible(e=>{if(!(e instanceof v)||Array.isArray(e.material)||e.material.transparent)return;let t;if(e instanceof ve){let n=this.kit.keep(new ve(e.geometry,s,e.count));n.instanceMatrix.copyArray(e.instanceMatrix.array),t=n}else t=new v(e.geometry,s);t.matrix.copy(e.matrixWorld),t.matrixAutoUpdate=!1,t.frustumCulled=!1,c.add(t)});let u=!0,d=()=>{u=!0};e.domElement.addEventListener(`webglcontextrestored`,d),this.kit.keep({dispose:()=>e.domElement.removeEventListener(`webglcontextrestored`,d)}),this.drawSun=()=>{if(!u)return;let t=e.getRenderTarget();try{e.setRenderTarget(a),e.render(c,o),u=!1}finally{e.setRenderTarget(t)}}}dress(e,t=!1){if(this.seen.has(e)||!e.visible)return;let n=e instanceof p||e instanceof ne,r=e instanceof y&&(this.spec.room||this.spec.cut);if(!n&&!r)return;this.seen.add(e);let i=this.spec,a=i.cut??``,o=(t?`#define CRAFT
`:``)+(i.foliage?`#define BOTANY
`:``)+(n&&i.daylight&&i.room?`#define DAYLIGHT
`:``),s=n?i.illuminate:``;e.customProgramCacheKey=()=>o+a+s,e.onBeforeCompile=e=>{Object.assign(e.uniforms,this.params),e.vertexShader=o+`
        varying vec3 scenePos;
        #ifdef CRAFT
          attribute vec3 finish;
          varying vec3 paint;
          varying vec2 detailUv;
          uniform float sceneTime;
        #endif
      `+e.vertexShader.replace(`#include <project_vertex>`,`
        #ifdef CRAFT
          paint=finish;
          detailUv=uv;
          #ifdef BOTANY
            if (finish.x==${M.Leaves}.) {
              float tip=smoothstep(0.,1.,fract(uv.y*2.));
              float wind=sin(sceneTime*1.43+position.z*1.81+position.x)+.35*sin(sceneTime*2.5+position.y*3.7);
              transformed.xz+=vec2(.95,.62)*wind*finish.z*tip;
            }
          #endif
        #endif
        vec4 at=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          at=instanceMatrix*at;
        #endif
        scenePos=(modelMatrix*at).xyz;
        #include <project_vertex>
      `),e.fragmentShader=o+bn+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`
        #include <clipping_planes_fragment>
        if (outsideWall(scenePos)) discard;
        ${a}
      `),n&&(e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
        {
          ${xn}
          ${s}
          vec3 graded=base*(fill+direct+addLight)+shine;
          outgoingLight=max(vec3(0.),graded*shadow+base*emission+totalEmissiveRadiance);
        }
        #include <opaque_fragment>
      `))}}},I=e=>({color:e,surface:M.Tatami}),Cn=e=>({color:e,surface:M.Ground}),L=(e,t=.42)=>({color:e,gloss:t}),R=(e,t=1.3)=>({color:e,glow:t}),z=L(13998672,.65),wn=L(6582650,.53),Tn=R(16765834,2.3),En=(e,t=.05)=>({color:e,surface:M.Leaves,glow:t}),Dn=(e,t,n,r=0,i=0)=>[r+t*Math.sin(e),n,i+t*Math.cos(e)],On=new b(1,1,1,12),kn=new Se(1,8,5),An=class extends yn{cushions=new Map;disc(e,t,n,r,i,a,o=0,s=0){if(i>=.1)return super.disc(e,t,n,r,i,a,o,s);this.add(On,this.kit.m(t,n,r,i,a,i,0,o,s),e)}oval(e,t,n,r,i,a=i,o=i,s=0,c=0,l=0){if(Math.max(i,a,o)>=.114)return super.oval(e,t,n,r,i,a,o,s,c,l);this.add(kn,this.kit.m(t,n,r,i,a,o,s,c,l),e)}ring(e,t,n,r,i,a,o=Math.PI/2,s=0,c=Math.PI*2){if(i>=.35)return super.ring(e,t,n,r,i,a,o,s,c);let l=new C(i,a,5,i<.109?16:24,c);this.add(l,this.kit.frame(t,n,r,s).multiply(new E().makeRotationX(o)),e)}soft(e,t,n,r,i,a,o,s,c=0,l=0,u=0){let d=[i,a,o,s].join(`/`),f=this.cushions.get(d);f||(f=new ze(i,a,o,1,s),this.cushions.set(d,f)),this.add(f,this.kit.m(t,n,r,1,1,1,c,l,u),e)}arch(e,t,n,r,i,a,o,s=0,c=0,l=Math.PI){let u=new S(i-a/2,i+a/2,40,1,c,l),d=this.kit.frame(t,n,r,s);for(let t of[-1,1]){let n=d.clone().multiply(new E().makeTranslation(0,0,t*o/2));this.add(u,n,e);let r=i+t*a/2,s=new b(r,r,o,40,1,!0,c,l);s.rotateX(Math.PI/2),s.rotateZ(Math.PI/2),this.add(s,d,e)}}},jn=class{kit=new ln;group=this.kit.group;pending;get model(){return this.pending??=new An(this.kit)}light;steps=[];glows=[];solid=this.kit.lambert({vertexColors:!0,side:2});constructor(e){this.light=new Sn(this.kit,e),this.light.dress(this.solid,!0)}shade(e,t,n,r,i=.7,a=0){this.light.shade(e,t,n,r,i,a)}animate(e){this.steps.push(e)}part(e){let t=new An(this.kit);return e(t),this.batch(t)}batch(e){let t=e.build(this.solid);return t.geometry.setAttribute(`color`,t.geometry.getAttribute(`tint`)),t.geometry.deleteAttribute(`tint`),t}gleam(e,t,n,r,i=16756305,a=.5){this.glows.push({p:[e,t,n],c:i,size:r,opacity:a})}dust(e,t,n,r=16773073,i=.65,a=.17,o=.018){let s=A(945),c=Array.from({length:e},()=>({p:t.map((e,t)=>e+(s()-.5)*n[t]),c:r,size:o*(.4+s()),opacity:(.3+.7*s())*i}));this.points(c,a)}points(e,t){let n=this.kit.keep(new me);n.setAttribute(`position`,new T(e.flatMap(({p:e})=>e),3)),n.setAttribute(`tint`,new T(e.flatMap(({c:e})=>new Ne(e).toArray()),3)),n.setAttribute(`info`,new T(e.flatMap(({size:e,opacity:t})=>[e,t]),2));let r={value:720},i=this.kit.keep(new D({transparent:!0,depthWrite:!1,blending:2,uniforms:{height:r,drift:{value:t},clock:this.light.clock,sceneFocus:this.light.focus,enclosure:this.light.enclosure},vertexShader:`
        attribute vec3 tint;
        attribute vec2 info;
        varying vec4 vLight;
        uniform float clock, height, drift;
        uniform vec4 sceneFocus, enclosure;
        void main(){
          vec3 p=position;
          float t=dot(p,vec3(17.,.7,3.))+clock*drift;
          if(drift!=0.)p+=vec3(.25*cos(t),.38*sin(t*1.3),.14*sin(t*2.));
          vec4 vp=modelViewMatrix*vec4(p,1.);
          float size=info.x*height*.5*projectionMatrix[1][1]/max(.1,-vp.z);
          gl_PointSize=clamp(size,1.4,380.);
          if(drift==0.)vp.z+=min(.19,info.x*.14);
          gl_Position=projectionMatrix*vp;
          vLight=vec4(tint,info.y*smoothstep(.12,.8,-vp.z)*(drift==0.?1.:.62+.38*sin(t*3.)));
          if(drift==0. && sceneFocus.w>.5 && length(p-cameraPosition)<1.8) vLight.a=0.;
          // No floating lamp halos after an interior's roof is cut away.
          if(enclosure.z>0. && sceneFocus.w>.5 && cameraPosition.y>enclosure.z) vLight.a=0.;
        }`,fragmentShader:`
        uniform float drift;
        varying vec4 vLight;
        void main(){
          vec2 d=gl_PointCoord*2.-1.;
          float r=dot(d,d);
          float a=drift==0.?exp(-4.*sqrt(r))*(1.-smoothstep(.5,1.,r)):1.-smoothstep(.06,.87,r);
          gl_FragColor=vec4(vLight.rgb,vLight.a*a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),a=new Ae(n,i),o=new te;a.onBeforeRender=e=>{r.value=e.getCurrentViewport(o).w},this.group.add(a)}finish(e){e&&this.group.add(e.group),this.batch(this.model),this.pending=void 0,this.kit.finish(),this.light.bake(),this.group.traverse(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])this.light.dress(e)}),this.glows.length&&this.points(this.glows,0);let{light:t,steps:n,group:r,kit:i}=this;return{group:r,frame(r,i){t.step(r,i);for(let e of n)e(t.clock.value,r);return e?.frame?.(r,i)},dispose(){e?.dispose(),i.dispose()}}}};function Mn(e,t){let n=t===`sea`,r=t===`stars`,i=r?new URL(new URL(`celestial-u-y7Y4H7.webp`,import.meta.url).href,``+import.meta.url).href:new URL(new URL(`horizons-DVvUQ8Um.webp`,import.meta.url).href,``+import.meta.url).href,a={value:0},o=e.light.image(i,()=>{a.value=1}),s={sky:{value:o},ready:a,clock:e.light.clock,moon:{value:new g(r?0:-.52,r?.207:.215,-1).normalize()},zenith:{value:new Ne(n?3768795:r?331049:1120059)},bottom:{value:new Ne(n?3233874:r?1057861:1582389)}},c=e.kit.keep(new D({uniforms:s,side:1,depthWrite:!1,defines:{[n?`DAY`:r?`ASTRAL`:`DUSK`]:1},vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w;
      }`,fragmentShader:`
      varying vec3 direction;
      uniform sampler2D sky;
      uniform vec3 moon,zenith,bottom;
      uniform float clock,ready;
      float hash(vec2 v){return fract(sin(dot(v,vec2(121.59,318.63)))*17532.28);}
      float noise(vec2 v){
        vec2 f=fract(v),i=floor(v);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec3 d=normalize(direction);
        float a=atan(d.x,-d.z)/3.141593;
        float u=1.-abs(fract((a+.5)*.5)*2.-1.);
        float altitude=asin(clamp(d.y,-1.,1.));
        #ifdef ASTRAL
          float v=.29+altitude*1.02;
          vec2 uv=vec2(u,clamp(v,.005,.995));
        #else
          float v=.47+altitude*1.14;
          vec2 uv=vec2(u,clamp(v,.013,.987)*.5);
          #ifdef DAY
            uv.y+=.5;
          #endif
        #endif
        vec3 color=texture2D(sky,uv).rgb;
        color=mix(bottom*(.72+.28*(1.+d.y)),color,ready*smoothstep(.012,.183,v));
        color=mix(color,zenith,smoothstep(.8,.995,v));
        #ifndef DAY
          float dist=length(moon-d);
          #ifdef ASTRAL
            float r=.108;
            vec3 tint=vec3(.54,.9,1.);
            color+=tint*(.15*exp(-5.*dist)+.32*exp(-22.*abs(dist-r)));
          #else
            float r=.033;
            vec3 tint=vec3(1.,.88,.67);
            color+=tint*.2*exp(-20.*dist);
          #endif
          if(dist<r+.002){
            vec2 q=(d.xy-moon.xy)/r;
            float clouds=noise(q*3.)*.34+noise(q*10.)*.29+noise(q*26.)*.18+noise(q*91.)*.12;
            vec3 face=tint*(.58+.98*clouds);
            #ifdef ASTRAL
              face*=.76+.28*q.y;
              face+=vec3(.47,.69,.72)*smoothstep(.83,.99,dist/r);
            #endif
            color=mix(color,face,1.-smoothstep(r-.001,r+.001,dist));
          }
          if(d.y>.1&&dist>r*1.06){
            vec2 cell=vec2(a*248.,altitude*79.);
            float star=hash(floor(cell));
            vec2 offset=fract(cell)-.5;
            color+=smoothstep(.956,.997,star)*exp(-dot(offset,offset)*157.)*(.48+.31*sin(clock*1.16+star*632.))*smoothstep(.1,.5,d.y);
          }
        #endif
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),l=e.kit.mesh(e.kit.keep(new Se(86,48,24)),c);return l.renderOrder=-1050,l.frustumCulled=!1,o}function Nn(e,n,r,i,a,o,s=512,c=!1){let l=Math.max(2,Math.round(s*i/r)),[u,d]=Xt(s,l);o(d,s,l);let f=e.kit.lambert({map:e.kit.keep(Zt(u)),alphaTest:.34}),p=e.kit.mesh(e.kit.keep(new t(r,i)),f);return p.position.set(...n),p.rotation.set(c?-F:0,a,0,`YXZ`),p}function Pn(e,t,n,r,i,a=0){let o=e.model,s=e=>[t+Math.sin(a)*e,n,r+Math.cos(a)*e],c=e.kit.frame(t,n,r,a),l=new b(i,i,i*.21,48).rotateX(F);o.add(l,c,L(2504256)),Nn(e,s(.11*i),i*2,i*2,a,(e,t)=>{e.translate(t/2,t/2),e.fillStyle=`#f8edd7`,e.beginPath(),e.arc(0,0,t*.46,0,P),e.fill(),e.fillStyle=`#152837`,e.font=`bold 48px Arial`,e.textAlign=`center`,e.textBaseline=`middle`;for(let n=0;n<60;n++){let r=P*n/60;n%5==0&&e.fillText(String(n===0?12:n/5),Math.sin(r)*t*.35,-Math.cos(r)*t*.35),e.save(),e.rotate(r),e.fillRect(-2,-t*.44,n%5?3:6,n%5?9:18),e.restore()}});let u=[[.47,.06],[.78,.04],[.82,.016]].map(([t,n],r)=>{let o=e.part(e=>e.box(r===2?11155495:1517363,0,i*t*.39,0,n*i,i*t*1.18,.012*i));return o.position.set(...s((.14+r*.023)*i)),o.rotation.y=a,o});o.oval(3356470,...s(.21*i),.058*i);let d=-1;e.animate(()=>{let e=Math.floor(Date.now()/1e3);if(d===e)return;d=e;let t=new Date,n=t.getMinutes()+t.getSeconds()/60;u[0].rotation.z=-P*(t.getHours()+n/60)/12,u[1].rotation.z=-P*n/60,u[2].rotation.z=-P*t.getSeconds()/60})}function Fn(e,t,n,r,i=1,a=12940361){let o=e.model,s=A(931+Math.floor(Math.abs(17*t+3*r)));o.lathe(L(a,.18),t,n,r,[[.23*i,0],[.32*i,.54*i],[.33*i,.58*i],[.3*i,.58*i],[.3*i,.51*i]]),o.disc(3483162,t,n+.535*i,r,.3*i,.01);for(let e=0;e<3;e++)o.ring(13741430,t,n+(.41+e*.046)*i,r,(.299+e*.007)*i,.009*i);for(let e=0;e<14;e++){let a=e*2.4,c=.6+s()*.58,l=Math.sin(a)*i,u=Math.cos(a)*i,d=n+(.65+s()*.39)*i;o.rod(N(7825707),[t,n+.5*i,r],[t+l*.19,d,r+u*.19],.014*i,.009*i),o.plane(En(e%2?11258248:14348218,.012),t+l*.37,d+.26*i*c,r+u*.37,.72*i*c,1.05*i*c,a,.78,-.12,2)}e.shade(t,r,i*.7,i*.63,.86)}function In(e,n,r,i,a,o,s=0){let c=e.model,l=A(Math.floor((r+83)*8887+(a+49)*999)+171),u=n===`pine`,d=n===`maple`,f=N(u?5847338:5321001,.037),p=d?[16772560,16751701,16764081,15629386]:u?[9943686,12702108,8758401,12177044]:[16052155,11131529,12376993,14532726],m=d?0:u?1:3,h=(e,t=0,n=0)=>[r+s*e+t*o,i+e*o,a+n*o],g=h(.291,l()*.12-.06,l()*.12-.06),_=h(.529,l()*.18-.09,l()*.11-.055);c.rod(f,h(-.04),g,o*.05,o*.031),c.rod(f,g,_,o*.034,o*.026);let v=new t(1,1).translate(0,.49,0),y=(e,t,n)=>[Math.sin(e)*t,n,Math.cos(e)*t],b=([e,t,n],[r,i,a])=>[e+r,t+i,n+a],x=(t,n,r)=>{let i=u?5:4;for(let a=0;a<i;a++){let o=n+(a/i-.5)*3.35+l()*.51,s=.39+l()*(u?1.14:1.42),f=r*(.72+l()*.46);c.add(v,e.kit.m(...t,f*1.12,f,1,o,s,l()-.5),En(p[Math.floor(4*l())],d?.071:.046),m)}},S=u?10:8;for(let e=0;e<S;e++){let t=e*2.4+l()*.56,n=(1-e/S)*(u?.301:.254)+l()*.081,r=e/S*(u?.511:.36)+.477+l()*.091,i=e<2?g:_,a=h(r-.105,Math.sin(t)*n*.69,Math.cos(t)*n*.64),s=h(r,Math.sin(t)*n,Math.cos(t)*n);c.rod(f,i,a,o*(.019-e/S*.011),o*.0089),c.rod(f,a,s,o*.0097,o*.004),x(s,t,o*(u?.182:.253));for(let e of[-1,1]){let n=t+e*(.57+l()*.681),r=b(a,y(n,o*(.098+l()*.064),o*(.015+l()*.107)));c.rod(f,a,r,o*.0068,o*.002),x(r,n,o*(u?.191:.202))}}e.shade(r,a,o*.46,o*.38,.7)}function Ln(e,t,n,r,i,a=1){let o=e.model;for(let e=0;e<9;e++){let s=e*2.4,c=i*(.31+.18*Math.cos(s*1.13));o.plane(En(e%2==0?11447671:10404234,.021),t+Math.sin(s)*c,n+i*(.41+.09*Math.sin(s)),r+Math.cos(s)*c,i*1.092,i*1.104,s,.19+e*.145,.21*Math.cos(s),a)}e.shade(t,r,i*1.74,i*1.36,.82)}function Rn(e,t){let n=new ke,r=[[0,0],[.12,-.02],[.33,.035],[.24,.096],[.64,.341],[.318,.33],[.502,.722],[.2,.542],[.176,.688],[.104,.65],[0,1.064]];n.moveTo(0,0);for(let[e,t]of r)n.lineTo(e,t);for(let[e,t]of r.reverse())n.lineTo(-e,t);n.closePath();let i=e.kit.keep(new de(n).translate(0,-.288,0)),a=A(411029);for(let n=0;n<207;n++){let r=(a()>.5?1:-1)*(.73+a()*12.48),o=-1.16+a()*12.63,s=.037+a()*.079;e.model.add(i,e.kit.m(r,t+.006,o,s,s,s,a()*P,-Math.PI*.5),n%3?14373155:16752185)}let o=e.kit.keep(new y({color:16746564,side:2})),s=e.kit.keep(new ve(i,o,52)),c=Array.from({length:s.count},(e,t)=>(s.setColorAt(t,new Ne(t%3==0?16771778:15429674)),{x:(t%2==0?1:-1)*(3.1+a()*8.93),z:a()*18.56-7.32,a:a(),speed:.084+a()*.049,r:.045+a()*.051}));s.frustumCulled=!1,e.group.add(s);let l=new Ee;e.animate(e=>{c.forEach(({x:n,z:r,a:i,speed:a,r:o},c)=>{let u=(e*a+i)%1;l.position.set(n+1.37*Math.sin(7.7*u+c),t+6.677*(1-u),r+.963*Math.cos(10*u+c*2.1)),l.rotation.set(c+3*u,c*.71+u*6,c+u*8.3),l.scale.setScalar(o*Math.min(1,u*12,(1-u)*21)),l.updateMatrix(),s.setMatrixAt(c,l.matrix)}),s.instanceMatrix.needsUpdate=!0})}var zn=N(8406060),Bn=N(15183204),Vn=N(11362868),Hn=N(6501666),Un=L(3354679,.18),Wn=I(14790252),Gn=I(16379609),Kn=R(16759123,2.3),qn=R(16769943,1.97),Jn=_n(7103861),Yn=`
  vec3 apricot=vec3(1.,.588,.275);
  vec3 red=vec3(1.,.24,.045);
  float fire=halo(p-vec3(2.2,1.43,-.4),1.88)*(.953+.085*sin(clock*6.)+.042*cos(clock*11.2));
  float blossom=halo(p-vec3(-4.53,6.5,-4.8),4.72);
  float pierLight=halo(vec3(abs(p.x)-2.1,p.y-2.448,p.z-13.46),1.52)+halo(vec3(p.x-1.02,p.y-2.19,p.z-10.7),1.53)
    +halo(vec3(p.x+1.,p.y-2.19,p.z-9.3),1.53);
  float night=halo(p-vec3(-4.71,1.92,2.877),1.43);
  float mirror=halo(vec3(abs(p.x-7.3)-1.96,p.y-2.23,p.z-.343),1.194);
  float border=halo(p-vec3(-.92,2.7,7.51),2.03)+halo(p-vec3(2.44,2.56,5.3),1.67)+halo(p-vec3(.58,2.67,3.4),1.43);
  float foggy=smoothstep(13.,54.,length(p.xz));
  fill+=vec3(.117,.152,.302)*foggy;
  addLight+=apricot*(1.57*pierLight+1.86*mirror+1.24*border+1.21*night)+red*(2.16*fire+.93*night);
  if(plant){
    float sunKissed=.5+.5*sin(.88*p.x-.59*p.z+1.92*p.y);
    vec3 shade=vec3(.31,.23,.39)+vec3(.053,.095,.156)*p.y*.12;
    fill+=shade*(.61+.42*sunKissed);
    addLight+=blossom*mix(vec3(.41,.114,.165),vec3(1.,.411,.283),sunKissed);
    direct*=.62;
    shine=vec3(.007,.006,.012);
    shadow*=.42+.58*smoothstep(.06,.73,p.y-.323);
  }else{
    shine*=.49;
    if(p.z>8.35 && up>.68) {
      addLight+=vec3(.11,.127,.21);
      shine+=apricot*beam(abs(p.x)-1.027,.21)*.07;
    }
  }
`;function Xn(e){let t=new jn({floor:.574,ambient:.34,sun:.6,direction:[-.42,.195,-.91],sky:13027839,bounce:9730210,key:16757888,illuminate:Yn,foliage:`island`,cut:`
      if(sceneFocus.w>.5){
        if(cameraPosition.y>9.&&scenePos.y>2.81&&length(scenePos.xz-vec2(-4.46,2.74))<2.5)discard;
        vec3 delta=scenePos-cameraPosition;
        vec3 axis=sceneFocus.xyz-cameraPosition;
        float t=dot(axis,delta)/max(.01,dot(axis,axis));
        if(t>0. && t<.9 && length(delta-axis*t)<.77 && scenePos.y>.936)discard;
      }
    `});return er(t,e),rr(t,e),ar(t,e),or(t),t}var Zn=new t(1,1).translate(0,.491,0);function Qn(e,t,n,r){let i=A(163+r*11111),a=e.model;for(let r=0;r<7;r++){let o=r*2.4+i()*.34,s=[t.x+Math.sin(o)*.492*n,t.y+(.8*i()-.35)*n,t.z+Math.cos(o)*n*.517];a.rod(Hn,[t.x,t.y,t.z],s,.039*n,.012*n);for(let t=0;t<4;t++){let r=(.872+i()*.734)*n,c=t===3?1.683+i()*.71:.29+t*.42+i()*.39,l=[16774138,16762581,16767968,16758715][Math.floor(i()*4)];a.add(Zn,e.kit.m(...s,r*1.14,r,1,o+(i()-.5)*2.45,c,i()*.47-.235),En(l,.068),0)}}}function $n(e,t,n,r,i,a=!0){let o=e.model;o.rod(Hn,[t,n-.22,r],[t,n+i,r],i*.038,.019);let s=A(Math.floor((t+50)*11631+(r+93)*173)),c=a?9:6;for(let l=0;l<c;l++){let u=l/(c-1),d=(.294-.181*u)*i,f=n+(.32+.576*u)*i,p=a&&l<6?10:7;for(let n=0;n<p;n++){let i=n/p*P+l*.311+s()*.143,c=2.046-.46*u+.161*s(),m=[12243644,10332062,10135711,9418400][Math.floor(s()*4)],h=d*(.83+s()*.391);o.add(Zn,e.kit.m(t,f,r,h*.963,h,1,i,c,s()*.41-.205),En(m,a?.047:.017),1),a&&o.add(Zn,e.kit.m(t,f,r,h*.87,h*.93,1,i-.075,c-.047,1.166+s()*.23),En(m,.029),1)}}for(let a=0;a<3;a++)o.add(Zn,e.kit.m(t,n+i*.851,r,i*.118,i*.202,1,a,.086,.035),En(12693665),1);a&&e.shade(t,r,1.46,1.68,.95)}function er(e,{terrain:t,trees:n,pathDist:r,inland:i}){let a=e.model,o=A(7511);for(let[r,i,a,o]of n){let n=t(r,i);o===`fir`?$n(e,r,n,i,a):In(e,`summer`,r,n-.094,i,a,-r*.086)}for(let[n,r,i]of[[-6,7.4,.61],[6.3,7.1,.74],[-9.6,-2.6,.741],[9,4,.65],[-2,-10.2,.618],[6,-9.6,.65],[-7.2,-6.6,.7],[-5.9,-2.2,.58],[8.6,-4,.682],[-3,8.6,.613],[3.9,8.4,.64],[9.6,.4,.5]])Ln(e,n,t(n,r),r,i*1.312,3);for(let n=0;n<371;n++){let s=(o()-.5)*20,c=(o()-.51)*20-1.05;if(i(s,c)<.57||r(s,c)<.64||Math.hypot(s-2.2,c+.4)<3.366||Math.hypot(s-7.3,c-1.596)<2.4||Math.hypot(s+4.617,c-2.74)<2.1||Math.hypot(s+4.6,c+4.8)<1.4)continue;let l=t(s,c),u=.227+.349*o();for(let t=0;t<2;t++)a.add(Zn,e.kit.m(s,l-.033,c,u,u,1,t*1.63+o(),.12*o(),.28*o()-.14),En(n%3==0?11849090:14867643,.044),2)}let s=new Me(1,5);for(let n=0;n<477;n++){let n=o()*P,r=.75+o()*3.73,i=-4.6+Math.cos(n)*r,c=-4.8+Math.sin(n)*r,l=t(i,c)+.026,u=.014+.033*o();a.add(s,e.kit.m(i,l,c,u*.617,u,1,n,-F+.163*o()),o()<.5?14453160:16765401)}}function tr(e,t,n,r,i){let a=e.model;a.disc(Kn,t,n,r,.087*i,.232*i);for(let e=0;e<4;e++){let o=Math.PI/4+e*F,s=t+.126*i*Math.sin(o),c=r+.126*i*Math.cos(o);a.rod(Un,[s,n-.13*i,c],[s,n+.14*i,c],.009*i)}for(let e of[-1,1])a.disc(z,t,n+e*.128*i,r,.139*i,.038*i);a.rod(Un,[t,n+.149*i,r],[t,n+.22*i,r],.166*i,.066*i),a.ring(z,t,n+.237*i,r,.077*i,.009*i,0),e.gleam(t,n,r,1.27*i,16749356,.76)}function nr(e,t,n,r,i=.019,a=Wn){let o=t;for(let s=1;s<=12;s++){let c=s/12,l=[t[0]+c*(n[0]-t[0]),t[1]+c*(n[1]-t[1])-r*4*c*(1-c),t[2]+c*(n[2]-t[2])];e.model.rod(a,o,l,i),o=l}}function rr(e,{pier:t,terrain:n}){let r=e.model,i=t.z0-t.ramp,a=n(0,i),o=-Math.atan2(t.y-a,t.ramp),s=new b(.017,.017,.007,7),c=A(239);for(let n=-6;n<21;n++){let l=t.z0+(n+.5)*.237,u=n<0?a+(t.y-a)*(l-i)/t.ramp:t.y,d=l>t.endZ?t.endHalf:t.half,f=[Bn,N(12286542),N(13277025),N(9987136),N(13078360)][Math.floor(c()*5)];r.box(f,0,u-.034,l,2*d+.04*(c()-.5),.069,.226,0,n<0?o:0);for(let t of[-1,1])r.add(s,e.kit.frame(t*(d-.128),u+.002,l,0),Un)}for(let n of[-1,1]){let i;for(let a of[8.79,10.327,11.412]){let o=n*1.064,s=t.y+.606;r.rod(zn,[o,0,a],[o,s,a],.075,.066),r.disc(z,o,s,a,.074,.032);for(let e=0;e<4;e++)r.ring(Wn,o,s-.128+e*.023,a,.066,.013);let c=[o,s-.095,a];i&&nr(e,i,c,.162,.024),i=c}let a=(t.endHalf-.12)*n;r.rod(zn,[a,0,11.563],[a,t.y+.56,11.563],.091,.087),r.disc(z,a,t.y+.568,11.563,.092,.022);for(let e of[11.563,13.476])for(let n=0;n<4;n++)r.ring(Wn,a,t.y+.392+n*.024,e,.092,.013);nr(e,[a,1.103,11.563],[a,1.103,13.476],.211,.024),nr(e,[a,1.103,11.563],[n*1.064,1.17,11.412],.176,.024)}for(let e=0;e<6;e++)r.ring(Wn,-1.58,t.y+.026,11.961,.114+.033*e,.018);nr(e,[-2.181,1.085,11.56],[-2.978,.386,11.488],.164,.021),r.soft(I(1269864),1.554,.872,12.024,.65,.415,.385,.048),r.soft(I(11853528),1.554,1.075,12.024,.677,.078,.403,.037),r.box(z,1.554,1.052,12.235,.113,.137,.018),tr(e,1.695,1.235,12.031,.808);for(let[e,n]of[[1.742,12.609],[1.358,12.819]]){let i=t.y+.026;r.lathe(L(15593436,.46),e,i,n,[[.069,0],[.074,.137],[.063,.14],[.061,.04]],16),r.disc(6434074,e,i+.116,n,.061,.012),r.ring(Un,e,i+.14,n,.069,.008),r.ring(L(15593436),e+.087,i+.063,n,.041,.011,0)}}function ir(e,t){let n=e.part(e=>{let t=(e,t)=>[t*(e>0?.6*(1-e**2.2)**.7:.6*(1-.3*e*e)),.3+.06*e*e+.14*Math.max(0,e)**2,e*1.55];for(let n of[-1,1]){for(let r=0;r<14;r++){let i=t(r/7-1,n),a=t((r+1)/7-1,n);e.rod(Bn,i,a,.032)}e.rod(Bn,[n*.36,.334,-1.134],[n*.42,.39,.946],.024),e.soft(Vn,n*.43,.419,1.123,.156,.048,.467,.02)}e.rod(z,[-.1,.23,-1.483],[.1,.23,-1.483],.018);for(let t of[0,1,2])e.ring(Wn,-.226,.271,-.535,.086+t*.025,.014);for(let t=0;t<6;t++){let n=t*P/6;e.ring(t%2?16776690:12998441,.073,.277,.293,.205,.051,F,-n,P/6)}});n.rotation.y=.12,n.position.y=-.06,t.add(n)}function ar(e,{terrain:t,mirror:n}){let r=e.model,i=-4.617,a=2.74,o=t(i,a),s=I(14988665),c=I(12010034);for(let e of[-1,1]){let n=-e*Math.atan2(1.081,1.486);r.box(s,i+.743*e,o+2.202,a,1.847,.042,3.055,0,0,n);for(let s of[-1,1])r.box(c,i+.743*e,o+2.204,a+s*1.466,1.86,.059,.064,0,0,n),r.rod(zn,[i+e*1.347,o-.071,a+s*1.307],[i+e*1.347,o+1.821,a+s*1.307],.047),r.rod(Vn,[i+e*1.347,o+1.706,a+s*1.31],[i,o+2.697,a+s*1.31],.052),r.rod(Wn,[i+e*1.406,o+1.751,a+s*1.33],[i+e*2.016,t(i+e*2.016,a+s*1.61),a+s*1.61],.009);r.box(Bn,i+e*1.412,o+1.672,a,.104,.086,3.234);for(let t=0;t<9;t++)r.box(t%2?s:c,i+e*1.476,o+1.562,1.3960000000000001+t*.336,.032,.188,.335);r.rod(zn,[i+e*1.346,o+.443,1.4020000000000001],[i+e*1.346,o+.443,4.078],.034),r.box(I(11296053),i+e*1.321,o+.238,a,.022,.429,2.732)}r.box(Hn,i,o+2.667,a,.103,.11,3.476),r.rod(Un,[i,o+2.014,a],[i,o+2.677,a],.012),tr(e,i,o+1.813,a,1.19),r.soft(I(2253672),i,o+.021,a,2.636,.036,2.72,.016);for(let e of[-1,1])for(let t=0;t<3;t++)r.box(t===1?14248764:15453068,i,o+.043,a+e*(1.058+t*.111),2.6,.007,.067);r.soft(I(12546621),-5.461,o+.127,a,.699,.158,2.287,.078),r.soft(I(14595187),-5.461,o+.216,1.8790000000000002,.53,.151,.353,.074);for(let e=0;e<6;e++)r.soft(I(e%2?3171681:3104343),-5.454,o+.191,2.2760000000000002+e*.267,.701,.159,.295,.077);for(let e of[-1,1])for(let t of[-1,1])r.rod(zn,[-3.77+e*.226,o+.032,a+.463*t],[-3.77-e*.226,o+.476,a+.463*t],.026);for(let e=0;e<5;e++)r.box(Bn,-4.008+e*.119,o+.482,a,.112,.042,1.171);let l=L(11814696,.51);r.lathe(l,-3.8049999999999997,o+.514,2.9690000000000003,[[.094,0],[.154,.029],[.167,.121],[.124,.243],[.095,.267],[.015,.27]],22),r.rod(l,[-3.8369999999999997,o+.588,2.9560000000000004],[-4.014,o+.779,2.9090000000000003],.062,.03),r.ring(Un,-3.8049999999999997,o+.724,2.9690000000000003,.156,.015,0,0,Math.PI),r.disc(z,-3.8049999999999997,o+.806,2.9690000000000003,.049,.033);for(let e of[-1,1])r.lathe(L(e===1?12801849:15195057,.49),-3.807+e*.122,o+.504,2.5180000000000002,[[.078,0],[.082,.144],[.074,.15],[.066,.015]],14),r.ring(Un,-3.8040000000000003+e*.122,o+.654,2.5180000000000002,.083,.008),r.disc(4991007,-3.8040000000000003+e*.122,o+.628,2.5180000000000002,.071,.013);e.shade(i,a,2.49,2.8,.68);let u=e.part(e=>{let t=N(15117657);for(let[n,r]of[[.19,.197],[.407,.151]])e.oval(zn,0,n,0,r,r,.082),e.disc(t,0,n,.054,r,.053,F);e.disc(1774097,0,.335,.083,.062,.016,F),e.ring(Vn,0,.335,.089,.077,.006,0),e.box(Hn,0,.16,.085,.151,.026,.027),e.box(Un,0,.662,.074,.059,.464,.038),e.box(zn,0,.946,.066,.082,.171,.034,0,-.103);for(let t=0;t<12;t++)e.box(z,0,.49+t*.032,.095,.059,.0025,.003);for(let t=0;t<6;t++){let n=(t-2.5)*.0083;e.rod(15261902,[n,.16,.106],[n,.966,.106],.0011),e.box(z,t%2?.047:-.047,.892+Math.floor(t/2)*.042,.069,.027,.021,.028)}});u.position.set(-3.3899999999999997,o+.068,4.196),u.rotation.set(-.235,.59,-.075,`YXZ`);let d=n.y,f=n.x,p=n.z;for(let n of[-1,1]){let i=f+1.961*n;r.box(zn,i,d,p,.149,2.843,.18),r.box(z,f+n*1.834,d,p+.045,.031,2.529,.019),r.box(Bn,f,d+n*1.259,p+.043,3.749,.106,.113),r.box(z,f,d+n*1.211,p+.06,3.67,.026,.034),tr(e,i,2.323,p+.157,.891),Ln(e,i,t(i,p),p+.132,.458,3);for(let e=0;e<8;e++){let t=e*2.4;r.plane(En(11392173,.032),i+Math.sin(t)*.083,3.467-e*.132,p+.071+Math.cos(t)*.118,.468,.432,t,.411,.316,3)}}r.box(zn,f,d+1.439,p,4.327,.162,.26),r.box(Bn,f,d+1.535,p,4.462,.069,.346)}function or(e){let t=e.model,n=A(916),r=new h(1,0),a=-13.826,o=45.521;for(let[i,a,o]of[[-13.826,45.521,5.73],[-13.92,-32.57,5.263],[39.09,-12.836,8.66],[33.19,29.17,7.43],[-51.631,-13.61,6.12]]){for(let s=0;s<22;s++){let c=s*2.4,l=n()*o,u=i+Math.cos(c)*l,d=a+Math.sin(c)*l,f=o*(.161+.24*n())+.371;t.add(r,e.kit.m(u,-.39,d,f*1.27,f*1.051,f,c,.537*n()),Jn)}if(a<42)for(let t=0;t<7;t++)$n(e,i+o*.711*Math.cos(t*2.4),.14,a+o*.621*Math.sin(t*2.4),o*(.72+.56*n()),!1)}let s=L(15719088,.078),c=L(12534567,.28);t.lathe(s,a,.35,o,[[2.061,0],[1.681,1.98],[1.476,2.11],[.922,8.245],[1.061,8.418]],26),t.rod(c,[a,4.661,o],[a,6.06,o],1.29,1.171);for(let e of[2.266,4.476,6.676,8.767]){let n=e>7?1.589:1.887-e*.099;t.disc(Un,a,e,o,n,.148)}t.disc(Kn,a,9.485,o,.787,1.29);for(let e=0;e<12;e++){let n=e*P/12;for(let e of[.812,1.496])t.box(Un,a+Math.sin(n)*e,e>1?9.177:9.51,o+Math.cos(n)*e,.08,e>1?.819:1.428,.08)}t.ring(Un,a,9.578,o,1.491,.047),t.rod(c,[a,10.2,o],[a,10.964,o],1.204,.096),t.rod(Un,[a,10.96,o],[a,11.787,o],.059),e.gleam(a,9.447,o,7.65,16756059,.8);for(let e=0;e<3;e++){let n=1.367-e*.162;t.box(qn,-13.415000000000001,3.36+e*1.986,o-n,.291,.578,.13)}let l=e.part(e=>{for(let t of[-1,1])e.box(z,0,0,.826*t,.341,1.29,.46),e.disc(qn,0,0,.995*t,.434,.192,F)});l.position.set(a,9.47,o);let u=e.kit.mesh(e.kit.keep(new i(2.106,16,22,1,!0).translate(0,-8,0).rotateX(-F)),e.kit.keep(new D({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying float haze;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        haze=uv.y*uv.y*.26*pow(abs(dot(normalize(normalMatrix*normal),normalize(-eye.xyz))),1.56);
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`varying float haze;void main(){
      gl_FragColor=vec4(1.,.794,.471,haze);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})));l.add(u),e.animate(e=>{l.rotation.y=e*.467+2.321});for(let[t,r,i]of[[12.641,31.76,1.044],[-27.71,-18.4,1.214],[4.78,-32.74,.923]]){let a=e.part(t=>{t.oval(zn,0,.197,0,1.998,.334,.474),t.box(Vn,0,.339,0,3.156,.166,.752),t.rod(zn,[0,.351,0],[0,4.806,0],.034);for(let n of[-1,1]){let r=new ke;r.moveTo(.064*n,.73),r.lineTo(n*1.674,1.013),r.quadraticCurveTo(n*.64,2.597,n*.082,n>0?4.64:3.919),r.closePath(),t.add(new de(r),e.kit.frame(0,0,0,0),n>0?Gn:I(15383175))}t.oval(qn,-1.26,.448,0,.087)});a.scale.setScalar(i),a.position.set(t,.12,r),a.rotation.y=-.87+n()*1.12,e.animate(e=>{a.position.y=.12+.032*Math.cos(e*.735+t),a.rotation.z=.038*Math.sin(e*.71+t),a.position.x=t+1.23*Math.sin(e*.066+t)})}}function sr(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function cr(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function lr(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;i=i*i*(3-2*i),a=a*a*(3-2*a);let o=cr(n,r),s=cr(n+1,r),c=cr(n,r+1),l=cr(n+1,r+1);return o+(s-o)*i+(c-o)*a+(o-s-c+l)*i*a}function ur(e,t){return lr(e,t)*.5+lr(e*2.03+11.3,t*2.03+5.7)*.3+lr(e*4.1+3.1,t*4.1+17.9)*.2}function dr(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function fr(e,t,n){return e+(t-e)*n}var pr=0,mr=-1.2,hr=.12,gr={r:10.9,w:[[.45,3,.6],[.3,5,2.1],[.2,2,4]]};function _r(e){let t=gr.r;for(let[n,r,i]of gr.w)t+=n*Math.sin(r*e+i);return t}function vr(e,t){let n=e-pr,r=t-mr;return _r(Math.atan2(n,r))-Math.hypot(n,r)}var yr=.6,br=.2,xr={x:-4.6,z:-4.8,h:1.5,s:3},B={x:2.2,z:-.4},Sr={x:7.3,z:.2},Cr=[{x:-4.617,z:2.74,r0:2.046,r1:2.724,h:.757},{x:B.x,z:B.z,r0:3,r1:4.5,h:.74},{x:Sr.x,z:Sr.z+1.4,r0:2.2,r1:3.6,h:.5}];function V(e,t){let n=vr(e,t);if(n<=0)return Math.max(-1.5,hr+n*br);let r=hr+.6*(1-Math.exp(-n/2.5)),i=e-xr.x,a=t-xr.z;r+=xr.h*Math.exp(-(i*i+a*a)/(2*xr.s*xr.s))*dr(.5,4,n),r+=(ur(e*.33+40,t*.33+9)-.5)*.16*dr(1,4,n);for(let n of Cr)r=fr(n.h,r,dr(n.r0,n.r1,Math.hypot(e-n.x,t-n.z)));return r}var H={half:1.1,z0:8.6,z1:13.6,y:.66,endHalf:2.3,endZ:11.4,ramp:1.3};function wr(e,t){let n=Math.abs(e);if(t>H.z1||n>(t>=H.endZ?H.endHalf:H.half))return-1/0;if(t>=H.z0)return H.y;let r=H.z0-H.ramp;return t<r?-1/0:fr(V(e,r),H.y,(t-r)/H.ramp)}var Tr={bound(e){for(let t of Yr){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r);i>=t.r||(i<1e-4?e.z+=t.r:(e.x=t.x+n/i*t.r,e.z=t.z+r/i*t.r))}let t=.18;if(e.z>=H.z0-H.ramp&&e.z<=H.z1-t&&Math.abs(e.x)<=(e.z>=H.endZ+t?H.endHalf:H.half)-t)return;let n=e.x-pr,r=e.z-mr,i=Math.hypot(n,r),a=_r(Math.atan2(n,r))+yr;if(i<=a)return;let o=pr+n/i*a,s=mr+r/i*a,c=Math.hypot(e.x-o,e.z-s);for(let[n,r]of[[H.half-t,H.z0],[H.endHalf-t,H.endZ+t]]){let i=Math.min(n,Math.max(-n,e.x)),a=Math.min(H.z1-t,Math.max(r,e.z)),l=Math.hypot(e.x-i,e.z-a);l<c&&(c=l,o=i,s=a)}e.x=o,e.z=s},height(e,t){return Math.max(0,V(e,t),wr(e,t))}},Er={x:0,z:11.6,ry:Math.PI,yaw:Math.PI,pitch:.052},Dr=new f(-.42,-.91).normalize(),Or=new g(Dr.x,.14,Dr.y).normalize(),kr=new g(.3,.31,.9).normalize(),Ar=[.1,.118,.25],jr=[.04,.034,.052],Mr=[.46,.22,.13],Nr=[.08,.1,.16],Pr=[1,.6,.27],Fr=[1,.42,.1];function Ir(e){return e<.5?e:.5+(1-Math.exp(-(e-.5)*2))*.5}function Lr(e,t,n,r){let i=n.y*.5+.5,a=fr(jr[0],Ar[0],i),o=fr(jr[1],Ar[1],i),s=fr(jr[2],Ar[2],i),c=Math.max(0,n.x*Or.x+n.y*Or.y+n.z*Or.z);a+=Mr[0]*c,o+=Mr[1]*c,s+=Mr[2]*c;let l=Math.max(0,n.x*kr.x+n.y*kr.y+n.z*kr.z);a+=Nr[0]*l,o+=Nr[1]*l,s+=Nr[2]*l;for(let r of e){let e=r.x-t.x,i=r.y-t.y,c=r.z-t.z,l=e*e+i*i+c*c,u=l/(r.range*r.range);if(u>=1)continue;let d=Math.sqrt(l)||1e-4,f=Math.max(0,(n.x*e+n.y*i+n.z*c)/d*.75+.25),p=r.i*f*(1-u)*(1-u)/(1+l*r.k);a+=r.c[0]*p,o+=r.c[1]*p,s+=r.c[2]*p}r[0]=a,r[1]=o,r[2]=s}var Rr=class{lamps;surface=`plain`;finish=[];pos=[];col=[];sway=[];index=[];v=new g;n=new g;local=new g;localN=new g;nm=new n;light=[0,0,0];tint=[0,0,0];constructor(e){this.lamps=e}get count(){return this.pos.length/3}corner(e,t,n,r,i,a,o=0){return this.pos.push(e,t,n),this.col.push(Ir(r),Ir(i),Ir(a)),this.sway.push(o),this.finish.push(this.surface===`ground`?1:this.surface===`rock`?2:this.surface===`wood`?3:0),this.count-1}lit(e,t,n,r=0,i=1){return Lr(this.lamps,e,t,this.light),this.corner(e.x,e.y,e.z,n[0]*this.light[0]*i,n[1]*this.light[1]*i,n[2]*this.light[2]*i,r)}tri(e,t,n){this.index.push(e,t,n)}add(e,t,n){let r=e.getAttribute(`position`),i=e.getAttribute(`normal`),a=this.count;this.nm.getNormalMatrix(t);let{v:o,n:s,local:c,localN:l,tint:u}=this;for(let e=0;e<r.count;e++){c.fromBufferAttribute(r,e),l.fromBufferAttribute(i,e),n.warp?.(c),o.copy(c).applyMatrix4(t),s.copy(l).applyMatrix3(this.nm).normalize(),typeof n.color==`function`?n.color(u,o,s,c,l):(u[0]=n.color[0],u[1]=n.color[1],u[2]=n.color[2]);let a=typeof n.sway==`function`?n.sway(o,c):n.sway??0;n.glow?this.corner(o.x,o.y,o.z,u[0]*n.glow,u[1]*n.glow,u[2]*n.glow,a):this.lit(o,s,u,a,n.shadow?.(o)??1)}let d=e.getIndex();if(d)for(let e=0;e<d.count;e++)this.index.push(a+d.getX(e));else for(let e=0;e<r.count;e++)this.index.push(a+e)}geometry(){let e=new me;return e.setAttribute(`position`,new T(this.pos,3)),e.setAttribute(`color`,new T(this.col,3)),e.setAttribute(`sway`,new T(this.sway,1)),e.setAttribute(`finish`,new s(this.finish,1)),e.setIndex(this.index),e.computeBoundingSphere(),e}},zr=[[[0,7.6],[.5,5.6],[1.3,3.9],[1.9,2.4]],[[-.6,-1.3],[-2.2,-2.6],[-3.4,-3.7]],[[5,.6],[6.2,1.5],[7.2,2.1]]];function Br(e,t){let n=1/0;for(let r of zr)for(let i=0;i+1<r.length;i++){let[a,o]=r[i],[s,c]=r[i+1],l=s-a,u=c-o,d=Math.min(1,Math.max(0,((e-a)*l+(t-o)*u)/(l*l+u*u)));n=Math.min(n,Math.hypot(e-a-l*d,t-o-u*d))}return n}var Vr=[[2.4,-10.1,5.6,`fir`],[4.7,-9.2,7,`fir`],[6.6,-7.9,5.2,`fir`],[8.3,-5.6,6.2,`fir`],[-8.7,-1.9,6.4,`fir`],[-9.3,.9,5,`fir`],[-9,-7,5.8,`fir`],[-7.4,3.9,4.2,`round`],[-5,6.4,3.6,`round`],[4.9,6.5,3.9,`round`],[9.4,-2.6,4.4,`round`]],Hr=[[-1.3,7.7],[2.1,5.3],[.3,3.4],[-2.9,-1.4],[9.1,2.9],[-1.6,-9.6]],Ur=[[-.9,1.9],[5.1,1.6],[5,-2.7],[1.3,-3.9]],Wr=[...[.95,3.2,5.25].map(e=>[B.x+Math.sin(e)*2.05,B.z+Math.cos(e)*2.05,e,1.9]),[-.4,-9.4,Math.atan2(.42,.91),1.7]],Gr={x:B.x-2.9,z:B.z+1.5},Kr=[[-6.6,7,.55],[-7.3,6.4,.3],[6.9,6.6,.5],[7.6,6,.28],[10.2,-1.2,.45],[-10.4,-3.2,.6],[-10,-4.1,.3],[-2.6,-10.9,.5],[5.6,-10.3,.42],[-6.4,-2.9,.4],[4.8,-3.9,.36],[-3.4,9.4,.4],[3.3,9.3,.34],[-.2,-6.6,.3],[-8.2,-5.6,.45],[9.6,4.6,.38]],qr=2.4,Jr=1.52,Yr=[{x:xr.x,z:xr.z,r:.95},{x:B.x,z:B.z,r:.85},{x:Gr.x,z:Gr.z,r:.45},...Vr.map(([e,t])=>({x:e,z:t,r:.4})),...Hr.map(([e,t])=>({x:e,z:t,r:.22})),...Ur.map(([e,t])=>({x:e,z:t,r:.2})),...Wr.flatMap(([e,t,n,r])=>[-.3,0,.3].map(i=>({x:e+Math.cos(n)*r*i,z:t-Math.sin(n)*r*i,r:.36}))),...[-2,-1,0,1,2].map(e=>({x:Sr.x+e*.9,z:Sr.z-.15,r:.5})),...Kr.filter(([,,e])=>e>=.4).map(([e,t,n])=>({x:e,z:t,r:n*.95}))],Xr=`0.99955`,Zr=`
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float hash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
}
`,Qr=`
uniform vec2 uSunH;
vec2 glowOf(vec2 h) {
  float s = dot(h, uSunH) * 0.5 + 0.5;
  return vec2(s * s, pow(s, 7.0));
}
vec3 horizonOf(vec2 glow) {
  return mix(mix(vec3(0.115, 0.10, 0.20), vec3(0.80, 0.27, 0.19), glow.x), vec3(1.0, 0.58, 0.21), glow.y);
}
`,$r=2048,ei=512,ti=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
}
`,ni=`
varying vec2 vUv;
uniform vec3 uMoon;
${Zr}
${Qr}
float fbm5(vec2 p) {
  return vnoise(p) * 0.44 + vnoise(p * 2.07 + 13.1) * 0.24 + vnoise(p * 4.3 + 71.7) * 0.15 + vnoise(p * 8.9 + 5.3) * 0.10 + vnoise(p * 18.1 + 29.0) * 0.07;
}
void main() {
  float az = (vUv.x - 0.5) * 6.28318530718;
  float e = vUv.y * vUv.y;
  float flat_ = sqrt(max(1.0 - e * e, 0.0));
  vec3 d = vec3(sin(az) * flat_, e, cos(az) * flat_);
  vec2 glow = glowOf(vec2(sin(az), cos(az)));
  // the afterglow along the hills, rose over it, violet higher, the night at the top
  vec3 low = mix(vec3(0.085, 0.075, 0.19), vec3(0.52, 0.15, 0.22), glow.x);
  vec3 mid = mix(vec3(0.035, 0.035, 0.13), vec3(0.11, 0.05, 0.17), glow.x);
  vec3 top = vec3(0.010, 0.014, 0.062);
  vec3 c = mix(horizonOf(glow), low, smoothstep(0.05, 0.24, e));
  c = mix(c, mid, smoothstep(0.14, 0.42, e));
  c = mix(c, top, smoothstep(0.30, 0.90, e));
  // long thin clouds lying across the way to the glow, lit from under on that side
  vec2 cuv = d.xz / (e + 0.14);
  vec2 q = vec2(dot(cuv, uSunH), dot(cuv, vec2(-uSunH.y, uSunH.x))) * vec2(0.42, 0.15) + vec2(1.3, 2.7);
  float n = fbm5(q);
  float cloud = smoothstep(0.44, 0.66, n) * smoothstep(0.03, 0.12, e) * (1.0 - smoothstep(0.42, 0.80, e));
  float under = (1.0 - smoothstep(0.46, 0.64, n)) * 0.75 + glow.y * 0.25;
  vec3 cc = mix(mix(vec3(0.030, 0.030, 0.085), vec3(0.13, 0.05, 0.11), glow.x), mix(vec3(0.11, 0.10, 0.21), vec3(1.0, 0.38, 0.19), glow.x), under);
  c = mix(c, cc, cloud * 0.9);
  // the haze round the moon (the moon itself is drawn sharp, by the sky)
  float md = max(dot(d, uMoon), 0.0);
  c += vec3(0.50, 0.58, 0.78) * (pow(md, 48.0) * 0.10 + pow(md, 700.0) * 0.40) * (1.0 - cloud * 0.6);
  gl_FragColor = vec4(sqrt(c), cloud);
}
`,ri=`
uniform sampler2D uSky;
uniform sampler2D uAfterglow;
uniform float uSkyReady;
uniform sampler2D uHills;
uniform vec3 uMoon;
uniform float uTime;
${Zr}
${Qr}
// d: which way (unit, y >= 0). rgb: the sky's colour there, a: how much cloud
vec4 skyAt(vec3 d, float round_) {
  vec4 t = texture2D(uSky, vec2(round_, sqrt(clamp(d.y, 0.0, 1.0))));
  // The warm part of the panorama faces the setting sun. Blend it away at its ends
  // into the violet night, leaving the moon and stars visible over the jetty.
  float a=atan(dot(d.xz,vec2(-uSunH.y,uSunH.x)),dot(d.xz,uSunH));
  float v=asin(clamp(d.y,0.,1.)) * 1.35;
  vec2 uv=vec2(.5+a*.168,clamp(v-.065,0.,1.));
  vec3 clouds=texture2D(uAfterglow,uv).rgb;
  float factor=uSkyReady*(1.-smoothstep(1.77,2.962,abs(a)))*(1.-smoothstep(.945,1.148,v));
  return vec4(mix(t.rgb*t.rgb,clouds,.92*factor),t.a);
}
vec3 hillsOver(vec3 c, vec3 d, float round_, float aa) {
  float el = d.y / max(length(d.xz), 1e-4);
  vec2 ridge = texture2D(uHills, vec2(round_, 0.5)).rg * ${.16.toFixed(2)};
  vec3 hor = horizonOf(glowOf(normalize(d.xz + vec2(1e-5))));
  c = mix(c, mix(hor, vec3(0.07, 0.065, 0.16), 0.62), smoothstep(ridge.x + aa, ridge.x - aa, el));
  return mix(c, mix(hor, vec3(0.022, 0.028, 0.075), 0.86), smoothstep(ridge.y + aa, ridge.y - aa, el));
}
`,ii=`
varying vec3 vDir;
void main() {
  vDir = position;
  // only which way the camera looks: the sky is never nearer or farther
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}
`,ai=`
varying vec3 vDir;
${ri}
void main() {
  vec3 d = normalize(vDir);
  float aa = max(fwidth(d.y / max(length(d.xz), 1e-4)), 1e-4);
  d.y = max(d.y, 0.0);
  d = normalize(d);
  float round_ = atan(d.x, d.z) / 6.28318530718 + 0.5;
  vec4 sky = skyAt(d, round_);
  vec3 c = sky.rgb;
  float clear = 1.0 - sky.a;
  // the full moon
  float md = dot(d, uMoon);
  float edge = max(fwidth(md), 1e-6);
  float disc = smoothstep(${Xr} - edge, ${Xr} + edge, md) * (0.35 + 0.65 * clear);
  c = mix(c, vec3(1.0, 0.95, 0.86) * (0.88 + 0.12 * sin(d.x * 83.0 + 1.0) * sin(d.y * 71.0)), disc);
  // the stars, where the sky is dark enough for them
  vec3 sp = d * 150.0;
  vec3 si = floor(sp);
  float sh = hash31(si);
  vec3 so = vec3(hash31(si + 1.7), hash31(si + 5.3), hash31(si + 9.1)) - 0.5;
  float star = smoothstep(0.17, 0.0, length(fract(sp) - 0.5 - so * 0.6)) * step(0.965, sh);
  float twinkle = 0.65 + 0.35 * sin(uTime * (1.5 + sh * 60.0 - 57.0) + sh * 90.0);
  float dark = 1.0 - smoothstep(0.03, 0.16, dot(c, vec3(0.3, 0.5, 0.2)));
  c += vec3(0.85, 0.90, 1.0) * star * twinkle * clear * dark * smoothstep(0.08, 0.30, d.y) * (1.0 - disc);
  c = hillsOver(c, d, round_, aa);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  // a grain finer than a step of colour, so the dark sky has no bands
  gl_FragColor.rgb += (hash21(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) / 160.0;
}
`,oi=6,si=`
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,ci=`
varying vec3 vW;
uniform vec2 uMiddle;
uniform vec4 uLamps[${oi}];
${ri}
float shoreR(float t) {
  return ${gr.r.toFixed(3)}${gr.w.map(([e,t,n])=>` + ${e.toFixed(3)} * sin(${t.toFixed(1)} * t + ${n.toFixed(3)})`).join(``)};
}
// one small wave: its slope added to g. Short ones die away sooner with distance (and so never shimmer far off)
void wave(inout vec2 g, vec2 q, vec2 dir, float k, float speed, float slope, float dist) {
  g += dir * cos(dot(dir, q) * k + uTime * speed) * slope * exp(-dist * k * 0.006);
}
void main() {
  vec3 V = cameraPosition - vW;
  float dist = length(V);
  V /= dist;
  vec2 p = vW.xz;
  // a few ways at once, bent by a slow drift so they never line up
  vec2 drift = vec2(vnoise(p * 0.16 + uTime * 0.02), vnoise(p * 0.16 + 7.1 - uTime * 0.017));
  vec2 q = p + 2.2 * drift;
  vec2 g = (drift - 0.5) * 0.05;
  wave(g, q, vec2(0.86, 0.51), 0.9, 0.8, 0.050, dist);
  wave(g, q, vec2(-0.42, 0.91), 1.7, 1.2, 0.040, dist);
  wave(g, q, vec2(0.24, -0.97), 2.9, 1.7, 0.028, dist);
  wave(g, q, vec2(-0.93, -0.36), 4.6, 2.3, 0.020, dist);
  wave(g, q, vec2(0.60, 0.80), 7.3, 3.0, 0.013, dist);
  wave(g, q, vec2(-0.15, 0.99), 11.0, 3.8, 0.008, dist);
  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 R = reflect(-V, n);
  R.y = abs(R.y) + 0.002;
  R = normalize(R);
  float round_ = atan(R.x, R.z) / 6.28318530718 + 0.5;
  vec3 sky = hillsOver(skyAt(R, round_).rgb, R, round_, 0.006);
  float fres = 0.05 + 0.95 * pow(1.0 - max(dot(n, V), 0.0), 5.0);
  // the water itself: dark and deep, paler over the sand by the shore
  vec2 c = p - uMiddle;
  float th = atan(c.x, c.y);
  float off = length(c) - shoreR(th);
  vec3 body = mix(vec3(0.050, 0.095, 0.105), vec3(0.006, 0.016, 0.040), 1.0 - exp(-max(off, 0.0) * 0.55));
  // Reflections of the lighthouse and the little islands. Intersect the reflected
  // ray with each distant silhouette, so the lights stay anchored as the eye moves.
  vec2 tower=vec2(-13.826,45.521)-p;
  vec2 flatRay=normalize(R.xz+vec2(1e-5));
  float along=dot(tower,flatRay);
  float side=abs(dot(tower,vec2(-flatRay.y,flatRay.x)));
  float level=along*R.y/max(.015,length(R.xz));
  if(along>0.){
    float towerWidth=1.56-.073*level;
    float shape=(1.-smoothstep(towerWidth-.23,towerWidth+.5,side))*(1.-smoothstep(10.,11.,level));
    sky=mix(sky,vec3(.21,.153,.139),shape*.62);
    sky+=vec3(.974,.584,.192)*(1.-smoothstep(.2,1.75,side))*(1.-smoothstep(.24,1.56,abs(level-9.42)));
    sky=mix(sky,vec3(.035,.037,.074),(1.-smoothstep(1.,2.41,level))*(1.-smoothstep(4.,7.22,side)));
  }
  vec3 col = mix(body, sky, fres);
  vec2 lake=vec2(-13.92,-32.57)-p;
  float shore=dot(lake,flatRay);
  float distToShore=abs(dot(lake,vec2(-flatRay.y,flatRay.x)));
  float island=step(0.,shore)*(1.-smoothstep(4.12,6.32,distToShore))*(1.-smoothstep(.75,4.6,shore*R.y));
  col=mix(col,vec3(.046,.067,.116),island*.7);
  float shade=length((p-vec2(-3.45,12.3))*vec2(1.06,.489));
  col*=.51+.49*smoothstep(.346,1.434,shade);
  // the moon in the water, and its road
  float md = max(dot(R, uMoon), 0.0);
  col += vec3(1.0, 0.95, 0.86) * (pow(md, 2200.0) * 1.2 + pow(md, 180.0) * 0.5);
  // the lanterns, drawn out long by the waves
  for (int i = 0; i < ${oi}; i++) {
    vec3 L = uLamps[i].xyz - vW;
    float ld = length(L);
    col += vec3(1.0, 0.60, 0.26) * pow(max(dot(R, L / ld), 0.0), 150.0) * uLamps[i].w / (1.0 + ld * ld * 0.04);
  }
  // a thin line of foam where it meets the sand, coming and going
  float lap = off - 0.10 - 0.10 * sin(uTime * 0.7 + th * 11.0);
  float foam = smoothstep(0.45, 0.0, abs(lap)) * (0.35 + 0.65 * vnoise(p * 3.5 + uTime * 0.15)) * step(-0.3, off);
  col = mix(col, vec3(0.42, 0.45, 0.58), foam * 0.5);
  // far off it goes into the foot of the hills
  vec3 foot = mix(horizonOf(glowOf(normalize(-V.xz + vec2(1e-5)))), vec3(0.022, 0.028, 0.075), 0.86);
  col = mix(col, foot, smoothstep(70.0, 185.0, dist));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,li=`
attribute float sway;
attribute float finish;
varying vec4 surface;
uniform float uTime;
varying vec3 vCol;
#include <common>
#include <fog_pars_vertex>
void main() {
  vec3 p = position;
  if (sway > 0.0) {
    float ph = p.x * 0.35 + p.z * 0.27;
    p.x += sway * (sin(uTime * 1.3 + ph) * 0.060 + sin(uTime * 2.9 + ph * 2.3) * 0.018);
    p.z += sway * (cos(uTime * 1.1 + ph * 1.3) * 0.050 + cos(uTime * 3.3 + ph * 1.9) * 0.014);
  }
  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  surface=vec4((modelMatrix*vec4(p,1.)).xyz,finish);
  gl_Position = projectionMatrix * mvPosition;
  vCol = color;
  #include <fog_vertex>
}
`,ui=`
varying vec3 vCol;
varying vec4 surface;
uniform vec4 sceneFocus;
uniform sampler2D grainMap,contactMap;
uniform float grainReady,uTime;
#include <common>
#include <fog_pars_fragment>
void main() {
  vec3 p=surface.xyz;
  if(sceneFocus.w>.5 && p.y>.94){
    vec3 axis=sceneFocus.xyz-cameraPosition;
    vec3 offset=p-cameraPosition;
    float t=dot(offset,axis)/max(.01,dot(axis,axis));
    if(t>0. && t<.83 && length(offset-axis*t)<.736)discard;
  }
  vec3 color=vCol;
  if(surface.w>.5){
    bool timber=surface.w>2.5;
    vec2 uv=timber?vec2(p.x+p.z*.43,p.y*.43):p.xz*1.497+p.y*.52;
    uv=1.-abs(fract(uv*.5)*2.-1.);
    vec3 grain=texture2D(grainMap,vec2(timber?.008:.508,.508)+.484*uv).rgb;
    color*=mix(vec3(1.),clamp(grain*(timber?vec3(1.41,1.69,2.07):vec3(4.64)),.44,1.656),grainReady*.716);
    if(surface.w<1.5)color*=texture2D(contactMap,p.xz/36.+.5).r;
  }
  float nearFire=1.-smoothstep(.8,4.6,length(p.xz-vec2(2.2,-.4)));
  color*=1.+nearFire*(.06*sin(uTime*6.3)+.04*cos(uTime*11.2));
  gl_FragColor = vec4(color, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`,di={glow:0,firefly:1,spark:2,petal:3},fi=`
attribute vec3 iPos;
attribute vec4 iPar;
uniform vec4 sceneFocus;
attribute vec3 iCol;
uniform float uTime;
varying vec2 vUv;
varying vec4 vCol;
void main() {
  vec3 c = iPos;
  float a = 1.0;
  float ph = iPar.y;
  if (iPar.z > 2.5) {
    // a petal: down from the tree, drifting, gone before the grass
    float t = fract(uTime * 0.045 + ph);
    c += vec3(sin(t * 9.0 + ph * 40.0) * 0.5 + t * 1.2, -t * iPar.w, cos(t * 7.0 + ph * 23.0) * 0.5 + t * 0.5);
    a = smoothstep(0.0, 0.08, t) * (1.0 - smoothstep(0.85, 1.0, t)) * 0.4;
  } else if (iPar.z > 1.5) {
    // a spark: up from the fire, and out
    float t = fract(uTime * 0.33 + ph);
    c += vec3(sin(ph * 40.0 + t * 6.0) * 0.28 * t, t * 2.4, cos(ph * 31.0 + t * 5.0) * 0.28 * t);
    a = (1.0 - t) * smoothstep(0.0, 0.1, t);
  } else if (iPar.z > 0.5) {
    // a firefly: wandering, its light coming and going
    c += vec3(sin(uTime * 0.31 + ph * 6.3) * 1.3 + sin(uTime * 0.83 + ph * 2.0) * 0.3, sin(uTime * 0.47 + ph * 11.0) * 0.35, cos(uTime * 0.27 + ph * 9.1) * 1.3);
    a = smoothstep(0.25, 0.9, sin(uTime * 1.1 + ph * 17.0) * 0.5 + 0.5);
  } else {
    a = 1.0 - iPar.w * (0.5 + 0.5 * sin(uTime * 7.0 + ph * 30.0) * sin(uTime * 2.3 + ph * 10.0));
  }
  vec4 mv = viewMatrix * vec4(c, 1.0);
  // a small one right before the camera would fill the view: it fades out there
  a *= smoothstep(0.4, 1.6, -mv.z);
  if(iPar.z<.5&&sceneFocus.w>.5){
    vec3 axis=sceneFocus.xyz-cameraPosition;
    vec3 delta=c-cameraPosition;
    float t=dot(delta,axis)/max(.01,dot(axis,axis));
    if(t>0.&&t<.84)a*=smoothstep(.58,.92,length(delta-t*axis));
  }
  // a little toward the camera, so a lantern's glow is over the lantern
  mv.xyz *= 1.0 - min(0.3, iPar.x * 0.25) / max(length(mv.xyz), 0.5);
  mv.xy += position.xy * iPar.x;
  gl_Position = projectionMatrix * mv;
  vUv = position.xy * 2.0;
  vCol = vec4(iCol, a);
}
`,pi=`
varying vec2 vUv;
varying vec4 vCol;
void main() {
  float r2 = dot(vUv, vUv);
  float g = exp(-r2 * 5.0) * 0.55 + exp(-r2 * 38.0) * 0.6;
  g *= 1.0 - smoothstep(0.7, 1.0, r2);
  gl_FragColor = vec4(vCol.rgb, g * vCol.a);
}
`,mi=`
uniform vec3 uAt;
uniform vec2 uSize;
varying vec2 vUv;
void main() {
  vec3 right = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
  vec3 w = uAt + right * position.x * uSize.x + vec3(0.0, (position.y + 0.5) * uSize.y, 0.0);
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}
`,hi=`
varying vec2 vUv;
uniform float uTime;
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  float y = vUv.y;
  float n1 = vnoise(vec2(vUv.x * 3.2, y * 2.4 - uTime * 1.7));
  float n2 = vnoise(vec2(vUv.x * 7.0 + 4.0, y * 5.0 - uTime * 3.1));
  float x = (vUv.x - 0.5) * 2.0 + (n1 - 0.5) * 0.7 * y;
  float w = (1.0 - y) * 0.62 + 0.05;
  float f = smoothstep(w, w * 0.25, abs(x)) * smoothstep(1.0, 0.2, y + (n2 - 0.5) * 0.5) * smoothstep(0.0, 0.06, y);
  vec3 col = mix(vec3(1.0, 0.22, 0.03), vec3(1.0, 0.70, 0.22), smoothstep(0.2, 0.75, f));
  col = mix(col, vec3(1.0, 0.93, 0.70), smoothstep(0.8, 1.0, f) * (1.0 - y));
  gl_FragColor = vec4(col, f);
}
`,gi=new g(0,1,0);function _i(e,t,n,r=0,i=1,a=i,o=i,s=0,c=0){return new E().compose(new g(e,t,n),new _e().setFromEuler(new Ie(s,r,c,`YXZ`)),new g(i,a,o))}function vi(e,t,n,r,i,a,o=7){let s=n.clone().sub(t),c=s.length(),l=new E().compose(t.clone().add(n).multiplyScalar(.5),new _e().setFromUnitVectors(gi,s.divideScalar(c)),new g(1,c,1));e.add(new b(i,r,1,o,1),l,a)}var U=(e,t,n)=>new g(e,t,n);function yi(e,t){return{color:(n,r,i,a,o)=>{let s=Math.abs(o.y)>.9?t:e;n[0]=s[0],n[1]=s[1],n[2]=s[2]}}}var bi=[.105,.07,.05],xi=[.27,.19,.125],Si=[.14,.095,.065],Ci=[.3,.285,.27];function wi(n){let r=Xn({terrain:V,inland:vr,pathDist:Br,trees:Vr,pier:H,mirror:Di}),i=sr(68),a=[],s=[],c=(e,t,n,r=4.2,i=1.5)=>{a.push({x:e,y:t,z:n,c:Pr,i:r,k:.9,range:9.5}),s.push({x:e,y:t,z:n,size:i,kind:di.glow,w:.12,c:[1,.56,.22]})},l=V(B.x,B.z);a.push({x:B.x,y:l+.55,z:B.z,c:Fr,i:5.5,k:.55,range:11}),s.push({x:B.x,y:l+.5,z:B.z,size:3.2,kind:di.glow,w:.3,c:[1,.4,.1]});for(let e=0;e<14;e++)s.push({x:B.x,y:l+.3,z:B.z,size:.07+i()*.05,kind:di.spark,w:0,c:[1,.55,.15]});let u=Hr.map(([e,t])=>{let n=V(e,t);return{x:e,z:t,y:n,top:n+2.25}});for(let e of u)c(e.x+.34,e.top-.32,e.z);let d=[[-H.endHalf+.12,H.z1-.12,1.75],[H.endHalf-.12,H.z1-.12,1.75],[-H.half+.06,9.3,1.55],[H.half-.06,10.7,1.55]];for(let[e,t,n]of d)c(e,H.y+n+.1,t,3.4,1.3);let p=V(xr.x,xr.z),h=[.5,2.6,4.6].map(e=>({x:xr.x+Math.sin(e)*2,y:p+2.7,z:xr.z+Math.cos(e)*2}));for(let e of h)c(e.x,e.y,e.z,4,1.5);let _=Ur.map(([e,t])=>({x:e,z:t,y:V(e,t),top:V(e,t)+3.1})),y=(e,t,n)=>U(xr.x+Math.sin(e)*n,p+t,xr.z+Math.cos(e)*n),x=_.map(e=>U(e.x,e.top-.05,e.z)),S=[[y(.9,3.9,1.6),x[0]],[x[0],x[1]],[x[1],x[2]],[x[2],x[3]],[x[3],y(1.75,4,1.7)],[x[0],x[2]]],ee=(e,t,n)=>{let r=e.clone().lerp(t,n);return r.y-=e.distanceTo(t)*.11*4*n*(1-n),r},ne=[];for(let[e,t]of S){let n=Math.max(3,Math.round(e.distanceTo(t)/.5));for(let r=1;r<n;r++)ne.push(ee(e,t,r/n))}ne.forEach((e,t)=>{s.push({x:e.x,y:e.y-.05,z:e.z,size:.34,kind:di.glow,w:.05,c:[1,.68,.36]}),t%3==0&&a.push({x:e.x,y:e.y-.05,z:e.z,c:Pr,i:1.5,k:.8,range:6.5})});let C=Gr;c(C.x,V(C.x,C.z)+.62,C.z,2.2,.9);let w=new Rr(a),ie=new Rr(a);w.surface=`ground`;for(let[e,t,n,i]of Wr)r.shade(e,t,i*.913,.683,.82,n);for(let[e,t]of Hr)r.shade(e,t,.356,.346,.779);for(let[e,t,n]of Kr)r.shade(e,t,n*1.8,n*1.651,.71);let ae=(e,t,n)=>{let r=vr(t,n),i=ur(t*.9,n*.9),a=lr(t*.23+7,n*.23+3),o=dr(.5,-.3,r),s=[fr(.4,.2,o)+i*.06,fr(.34,.17,o)+i*.05,fr(.24,.13,o)+i*.03],c=[fr(.085,.17,a)+i*.04,fr(.23,.29,a)+i*.07,fr(.085,.07,a)+i*.02],l=[.23+i*.06,.17+i*.05,.11+i*.03],u=dr(.9,2.3,r+(i-.5)*1.2),d=Math.hypot(t-B.x,n-B.z),f=1-dr(.3,.85,Br(t,n)+(i-.5)*.35);f=Math.max(f,1-dr(3,3.7,d+(i-.5)*.5),1-dr(.4,1.3,Math.hypot(t-Sr.x,n-Sr.z-1.6)-1)),f=Math.max(f,1-dr(2.01,2.54,Math.hypot(t+4.617,n-2.74)));for(let t=0;t<3;t++)e[t]=fr(fr(s[t],c[t],u),l[t],f*u);let p=1-dr(.3,.75,d);for(let t=0;t<3;t++)e[t]*=1-p*.75;return{grass:u*(1-f)}},oe=[{x:xr.x,z:xr.z,r:5.2,k:.3}];for(let[e,t,n,r]of Vr)oe.push({x:e,z:t,r:r===`fir`?n*.3:n*.42,k:.38});let se=e=>{let t=1;for(let n of oe)t*=1-n.k*(1-dr(n.r*.35,n.r,Math.hypot(e.x-n.x,e.z-n.z)));return t};{let e=.4,t=new Int32Array(6889).fill(-1),n=new g,r=new g,i=[0,0,0];for(let a=0;a<=82;a++)for(let o=0;o<=82;o++){let s=(o-41)*e+pr,c=(a-41)*e+mr;if(vr(s,c)<-1.7)continue;let l=.15;n.set(s,V(s,c),c),r.set(V(s-l,c)-V(s+l,c),2*l,V(s,c-l)-V(s,c+l)).normalize(),ae(i,s,c),t[a*83+o]=w.lit(n,r,i,0,se(n))}for(let e=0;e<82;e++)for(let n=0;n<82;n++){let r=t[e*83+n],i=t[e*83+n+1],a=t[(e+1)*83+n],o=t[(e+1)*83+n+1];r<0||i<0||a<0||o<0||(w.tri(r,a,i),w.tri(i,a,o))}}w.surface=`rock`;let ce=new e(1,1),le=(t,n,r,a=.35,o=1)=>{let s=i()*100,c=new e(1,1),l=c.getAttribute(`position`),u=new g;for(let e=0;e<l.count;e++)u.fromBufferAttribute(l,e),u.multiplyScalar(.72+.5*lr(u.x*1.7+s,u.y*1.7+u.z*1.3+s)),l.setXYZ(e,u.x,u.y,u.z);c.computeVertexNormals();let d=.8+i()*.4;w.add(c,_i(t,V(t,n)+r*(.6-a),n,i()*6.3,r*(.9+i()*.5),r*.62,r),{color:[Ci[0]*d*o,Ci[1]*d*o,Ci[2]*d*o*1.04]})};{let e=new b(1,1.08,1,7,1);for(let[t,n]of[[1.25,7],[1.85,10],[2.45,13],[3.05,16]])for(let r=0;r<n;r++){let a=r/n*Math.PI*2+t*1.7+(i()-.5)*.15,o=B.x+Math.sin(a)*(t+(i()-.5)*.1),s=B.z+Math.cos(a)*(t+(i()-.5)*.1),c=.5+i()*.25,l=.25+i()*.07;w.add(e,_i(o,V(o,s)+.012,s,i()*6.3,l*(1+i()*.25),.06,l),{color:[Ci[0]*c,Ci[1]*c,Ci[2]*c]})}let t=zr[0];for(let n=0;n+1<t.length;n++)for(let r=.1;r<1;r+=.36){let a=fr(t[n][0],t[n+1][0],r)+(i()-.5)*.2,o=fr(t[n][1],t[n+1][1],r)+(i()-.5)*.1,s=.5+i()*.22;w.add(e,_i(a,V(a,o)+.01,o,i()*6.3,.34+i()*.08,.06,.27+i()*.06),{color:[Ci[0]*s,Ci[1]*s,Ci[2]*s]})}for(let e=0;e<9;e++){let t=e/9*Math.PI*2;le(B.x+Math.sin(t)*.6,B.z+Math.cos(t)*.6,.17+i()*.05,.2,.8)}for(let e=0;e<5;e++){let t=e/5*Math.PI*2+.4;vi(w,U(B.x+Math.sin(t)*.36,l+.03,B.z+Math.cos(t)*.36),U(B.x-Math.sin(t)*.05,l+.46,B.z-Math.cos(t)*.05),.07,.055,yi([.05,.035,.03],[.35,.16,.06]),6)}for(let e=0;e<9;e++){let e=i()*6.3,t=i()*.3;w.add(ce,_i(B.x+Math.sin(e)*t,l+.05,B.z+Math.cos(e)*t,i()*6,.07+i()*.05,.04),{color:[1,.36+i()*.2,.06],glow:1})}for(let[e,t,n]of Kr)le(e,t,n)}w.surface=`wood`;{let e=new je(1,1,1);for(let t of[-H.half+.2,H.half-.2])w.add(e,_i(t,H.y-.12,(H.z0+H.z1)/2,0,.1,.14,H.z1-H.z0),{color:Si});for(let t of[H.endZ+.15,H.z1-.2])w.add(e,_i(0,H.y-.12,t,0,H.endHalf*2-.2,.14,.1),{color:Si});let t=[];for(let e=H.z0+.4;e<H.endZ;e+=1.45)t.push([-H.half+.06,e],[H.half-.06,e]);for(let e of[-H.endHalf+.12,0,H.endHalf-.12])t.push([e,H.z1-.12]);t.push([-H.endHalf+.12,H.endZ+.12],[H.endHalf-.12,H.endZ+.12]);for(let[e,n]of t){let t=d.find(t=>Math.abs(t[0]-e)<.3&&Math.abs(t[1]-n)<.5);vi(w,U(e,-1.2,n),U(e,H.y+(t?t[2]:.16),n),.085,.07,yi(Si,[.3,.22,.14]))}}w.surface=`plain`;let ue=new b(.115,.095,.27,6,2),de=new b(.05,.14,.06,6,1),fe={color:(e,t,n,r)=>{let i=1-Math.min(1,Math.abs(r.y)/.135);e[0]=1,e[1]=fr(.42,.86,i),e[2]=fr(.12,.56,i)},glow:1.3},pe=(e,t,n,r=1)=>{w.add(ue,_i(e,t,n,0,r),fe),w.add(de,_i(e,t+.165*r,n,0,r),{color:Si}),w.add(de,_i(e,t-.155*r,n,0,r*.7,r*.6,r*.7,Math.PI),{color:Si})};for(let e of u)vi(w,U(e.x,e.y-.2,e.z),U(e.x,e.top,e.z),.065,.05,yi(Si,[.3,.22,.14])),vi(w,U(e.x-.08,e.top-.1,e.z),U(e.x+.42,e.top-.02,e.z),.03,.025,{color:Si},5),vi(w,U(e.x+.34,e.top-.03,e.z),U(e.x+.34,e.top-.16,e.z),.008,.008,{color:Si},4),pe(e.x+.34,e.top-.32,e.z);for(let[e,t,n]of d)pe(e,H.y+n+.1,t,.9);for(let e of h)vi(w,U(e.x,e.y+.17,e.z),U(e.x,e.y+1.35,e.z),.008,.008,{color:Si},4),pe(e.x,e.y,e.z,1.1);for(let e of _)vi(w,U(e.x,e.y-.2,e.z),U(e.x,e.top,e.z),.06,.04,yi(Si,[.3,.22,.14]));{let e=new m(.035,0);for(let[e,t]of S){let n=Math.max(3,Math.round(e.distanceTo(t)/.5));for(let r=0;r<n;r++)vi(w,ee(e,t,r/n),ee(e,t,(r+1)/n),.007,.007,{color:[.03,.03,.035],glow:1},3)}for(let t of ne)w.add(e,_i(t.x,t.y-.05,t.z),{color:[1,.8,.5],glow:1.3})}w.surface=`wood`;{let e=new b(.19,.2,1,9,1),t=new Se(1,12,8),n=[[.5,.14,.09],[.55,.36,.07],[.07,.25,.27],[.62,.55,.45]],r=0;for(let[a,o,s,c]of Wr){let l=V(a,o),u=U(Math.cos(s),0,-Math.sin(s));w.add(e,_i(a,l+.36,o,s,1,c,1,0,Math.PI/2),yi(bi,[.42,.3,.17]));for(let t of[-1,1]){let n=a+u.x*t*c*.32,r=o+u.z*t*c*.32;w.add(e,_i(n,l+.08,r,i()*3,.85,.24,.85),yi(bi,[.42,.3,.17]))}let d=n[r++%n.length],f=a+u.x*(i()-.5)*c*.5,p=o+u.z*(i()-.5)*c*.5;w.add(t,_i(f,l+.58,p,i()*3,.24,.07,.24),{color:d})}let a=V(C.x,C.z);w.add(e,_i(C.x,a+.2,C.z,.4,1.7,.44,1.7),yi(bi,[.42,.3,.17])),pe(C.x,a+.62,C.z,.8),w.add(t,_i(-.8,H.y+.06,H.z1-.7,.3,.27,.07,.27),{color:n[2]}),w.add(t,_i(.5,H.y+.06,H.z1-.6,1.1,.27,.07,.27),{color:n[0]})}{let e=new je(1,1,1),t=V(Sr.x,Sr.z)+Jr;w.add(e,_i(Sr.x,t,Sr.z,0,3.84,2.6399999999999997,.1),{color:[.2,.135,.09]});for(let e of[-1,1]){let n=Sr.x+e*1.82;vi(w,U(n,V(n,Sr.z)-.2,Sr.z-.02),U(n,t+qr/2+.3,Sr.z-.02),.07,.06,yi(Si,[.3,.22,.14])),vi(w,U(n,V(n,Sr.z-.9)-.1,Sr.z-.9),U(n,t+.3,Sr.z-.05),.05,.04,{color:Si},5)}}let he=[];{let e=U(xr.x,p-.2,xr.z),t={color:(e,t)=>{let n=.75+.5*lr(Math.atan2(t.x-xr.x,t.z-xr.z)*4,t.y*.5);e[0]=bi[0]*n*1.15,e[1]=bi[1]*n,e[2]=bi[2]*n}};vi(w,e,e.clone().add(U(0,.7,0)),.82,.56,t,12),vi(w,e.clone().add(U(0,.6,0)),e.clone().add(U(.12,1.9,.05)),.57,.46,t,12);let n=e.clone().add(U(.1,3.1,-.05));vi(w,e.clone().add(U(.12,1.85,.05)),n,.46,.38,t,12);for(let e=0;e<7;e++){let a=e/7*Math.PI*2+.35+(i()-.5)*.3,o=2.6+i()*1,s=n.clone().add(U(Math.sin(a)*o*.5,.9+i()*.3,Math.cos(a)*o*.5)),c=n.clone().add(U(Math.sin(a)*o,1.5+i()*.9,Math.cos(a)*o));vi(w,n.clone().add(U(0,-.3,0)),s,.22,.14,t,7),vi(w,s,c,.14,.05,t,6);let l=s.clone().add(U(Math.sin(a+1.1)*.9,.9,Math.cos(a+1.1)*.9));vi(w,s,l,.07,.03,t,5),Qn(r,c,1.27,e*3+1),Qn(r,l,1.14,e*3+2),Qn(r,s,.9,e*3+3),he.push(c)}for(let[e,i,a,o]of[[0,2.33,0,1.37],[1.1,1.96,.8,1.18],[-1.12,1.87,-.7,1.21],[.2,2.5,-1.3,1.12],[-.5,2.4,1.2,1.22]]){let s=n.clone().add(U(e,i,a));vi(w,n,s,.127,.054,t,8),Qn(r,s,o,Math.round(i*34))}}for(let e=0;e<46;e++){let t=he[e%he.length],n=t.x+(i()-.5)*3.4,r=t.z+(i()-.5)*3.4,a=t.y-.4+i()*.8;s.push({x:n,y:a,z:r,size:.05+i()*.03,kind:di.petal,w:Math.max(1,a-V(n,r)-.15),c:[1,.62,.7]})}{let e=new g,t=[0,0,0],n=[0,0,0],r=new g(0,1,0),o=(e,t,n,r,i,a,o,s,c)=>{let l=Math.cos(a)*i,u=Math.sin(a)*i,d=ie.corner(e-l,t,n-u,s[0],s[1],s[2],0),f=ie.corner(e+l,t,n+u,s[0],s[1],s[2],0),p=ie.corner(e-Math.sin(a)*o,t+r,n+Math.cos(a)*o,c[0],c[1],c[2],r*1.6);ie.tri(d,f,p)},s=0;for(let c=0;c<6e4&&s<7e3;c++){let c=pr+(i()-.5)*26,l=mr+(i()-.5)*26;if(vr(c,l)<1.1||wr(c,l)>-1)continue;let{grass:u}=ae(n,c,l);if(u<.55||i()>u)continue;let d=V(c,l);e.set(c,d,l),Lr(a,e,r,t);let f=se(e),p=lr(c*.5+20,l*.5+31),m=[n[0]*t[0]*f*.8,n[1]*t[1]*f*.8,n[2]*t[2]*f*.8],h=[(n[0]*1.5+.03)*t[0]*f,(n[1]*1.45+.03)*t[1]*f,n[2]*1.2*t[2]*f];for(let e=0;e<3;e++){let e=(.12+i()*.16)*(.7+p*1.3);o(c+(i()-.5)*.16,d-.01,l+(i()-.5)*.16,e,.022+i()*.014,i()*Math.PI,(i()-.5)*e*.7,m,h)}if(s++,p>.56&&i()<.07){let e=i()<.5?[.95,.92,.8]:i()<.5?[.95,.8,.4]:[.75,.66,.95],n=d+.2+i()*.14,r=1.25,a=.018+i()*.012,o=e[0]*(t[0]*r+.05),s=e[1]*(t[1]*r+.05),u=e[2]*(t[2]*r+.05),f=[ie.corner(c-a,n,l,o,s,u,.3),ie.corner(c,n+a*.5,l-a,o,s,u,.3),ie.corner(c+a,n,l,o,s,u,.3),ie.corner(c,n+a*.5,l+a,o,s,u,.3)];ie.tri(f[0],f[1],f[2]),ie.tri(f[0],f[2],f[3])}}let c=new b(.022,.022,.16,5,1),l=(n,s)=>{let l=Math.max(V(n,s),-.13);e.set(n,.62,s),Lr(a,e,r,t);let u=.9+i()*.7,d=[.06*t[0],.09*t[1],.04*t[2]],f=[.16*t[0],.2*t[1],.07*t[2]],p=(i()-.5)*.3,m=i()*Math.PI;o(n,l,s,u,.014,m,p,d,f),o(n+.04,l,s+.03,u*.8,.016,m+1.3,-p,d,f),i()<.55&&ie.add(c,_i(n-Math.sin(m)*p*.93,l+u*.93,s+Math.cos(m)*p*.93),{color:[.2,.11,.06],sway:u*1.5})};for(let[e,t,n,r]of[[-3.3,9.6,26,1.5],[3.4,9.5,22,1.4],[-10.6,.6,20,1.5],[9.9,-4.4,16,1.2],[3.6,-11.4,14,1.2]])for(let a=0;a<n;a++){let n=e+(i()-.5)*r*2,a=t+(i()-.5)*r*2,o=vr(n,a);o>.5||o<-1.3||wr(n,a)>-1||l(n,a)}}for(let e=0;e<70;e++){let e=i()*Math.PI*2,t=3+i()*8,n=pr+Math.sin(e)*t,r=mr+Math.cos(e)*t;vr(n,r)<-.5||Math.hypot(n-B.x,r-B.z)<3||s.push({x:n,y:Math.max(V(n,r),hr)+.5+i()*1.4,z:r,size:.13+i()*.07,kind:di.firefly,w:0,c:[.75,1,.35]})}let ge=new Rr(a),_e={x:-3.45,z:12.3};{let e=new me,t=[],n=[];for(let e=0;e<=14;e++){let r=e/14*2-1,i=r>0?.6*(1-r**2.2)**.7:.6*(1-.3*r*r),a=.3+.06*r*r+.14*Math.max(0,r)**2;for(let o=0;o<=8;o++){let s=o/8*2-1;if(t.push(s*i,a-.4*(1-Math.abs(s)**2.4)*(1-.45*Math.max(0,r)**3),r*1.55),e<14&&o<8){let t=e*9+o;n.push(t,t+1,t+8+1,t+1,t+8+2,t+8+1)}}}e.setAttribute(`position`,new T(t,3)),e.setIndex(n),e.computeVertexNormals();let r=_i(_e.x,.06,_e.z,.12),i=e=>({color:e});ge.add(e,r,i((e,t,n,r)=>{let i=r.y>.16;e[0]=i?.36:.5,e[1]=i?.07:.46,e[2]=i?.06:.38}));let a=new je(1,1,1);for(let e of[-.55,.35])ge.add(a,r.clone().multiply(_i(0,.22,e,0,1.05,.035,.2)),i(xi));ge.add(a,r.clone().multiply(_i(0,.2,-1.53,0,.82,.3,.04)),i([.36,.07,.06]))}let ve={value:0},ye=new re,E=[],be=e=>(E.push(e),e),xe=()=>({...o.clone(Le.fog),...r.light.relief,uTime:ve}),Ce=be(new D({vertexShader:li,fragmentShader:ui,uniforms:xe(),vertexColors:!0,fog:!0})),Te=be(new D({vertexShader:li,fragmentShader:ui,uniforms:xe(),vertexColors:!0,fog:!0,side:2})),Ee=new v(be(w.geometry()),Ce),De=new v(be(ie.geometry()),Te);De.geometry.boundingSphere.radius+=.5;let ke=be(ge.geometry());ke.translate(-_e.x,-.12,-_e.z);let Ae=new v(ke,Te);Ae.position.set(_e.x,hr,_e.z),ir(r,Ae),ye.add(Ee,De,Ae);let Ne=be(Ti(n)),Pe={value:0},Fe={uAfterglow:{value:r.light.image(new URL(new URL(`afterglow-kGGzR6_C.webp`,import.meta.url).href,``+import.meta.url).href,()=>{Pe.value=1})},uSkyReady:Pe,uSunH:{value:Dr},uMoon:{value:kr},uTime:ve,uSky:{value:Ne.texture},uHills:{value:be(Ei())}},Ie=new v(be(new je(2,2,2)),be(new D({vertexShader:ii,fragmentShader:ai,uniforms:Fe,side:1,depthTest:!1,depthWrite:!1})));Ie.frustumCulled=!1,Ie.renderOrder=-1e3,ye.add(Ie);let Re=a.filter(e=>e.c===Pr&&e.i>3).map(e=>({l:e,d:-vr(e.x,e.z)})).sort((e,t)=>t.d-e.d).slice(0,oi).map(({l:e})=>new te(e.x,e.y,e.z,.8));for(;Re.length<oi;)Re.push(new te(0,-100,0,0));let ze=be(new Me(192,72));ze.rotateX(-Math.PI/2);let Be=new v(ze,be(new D({vertexShader:si,fragmentShader:ci,uniforms:{...Fe,uMiddle:{value:new f(pr,mr)},uLamps:{value:Re}}})));Be.position.y=hr,ye.add(Be);{let e=new t(1,1),n=be(new Oe);n.setIndex(e.getIndex()),n.setAttribute(`position`,e.getAttribute(`position`));let a=new Float32Array(s.length*3),o=new Float32Array(s.length*4),c=new Float32Array(s.length*3);s.forEach((e,t)=>{a.set([e.x,e.y,e.z],t*3),o.set([e.size,i(),e.kind,e.w],t*4),c.set(e.c,t*3)}),n.setAttribute(`iPos`,new we(a,3)),n.setAttribute(`iPar`,new we(o,4)),n.setAttribute(`iCol`,new we(c,3)),n.instanceCount=s.length;let u=be(new D({vertexShader:fi,fragmentShader:pi,uniforms:{uTime:ve,sceneFocus:r.light.focus},transparent:!0,depthWrite:!1,blending:2})),d=new v(n,u);d.frustumCulled=!1,d.renderOrder=2,ye.add(d);let p=new v(be(new t(1,1)),be(new D({vertexShader:mi,fragmentShader:hi,uniforms:{uTime:ve,uAt:{value:new g(B.x,l+.08,B.z)},uSize:{value:new f(.95,1.25)}},transparent:!0,depthWrite:!1,blending:2})));p.frustumCulled=!1,p.renderOrder=1,ye.add(p)}return r.finish({group:ye,frame(e){ve.value+=e;let t=ve.value;Ae.position.y=hr+Math.sin(t*.9)*.022,Ae.rotation.set(Math.sin(t*.53)*.012,0,Math.sin(t*.7)*.022)},dispose(){for(let e of E)e.dispose()}})}function Ti(e){let n=new w($r,ei,{depthBuffer:!1,magFilter:Fe,minFilter:Fe,wrapS:ae,wrapT:Pe,generateMipmaps:!1}),r=new D({vertexShader:ti,fragmentShader:ni,uniforms:{uSunH:{value:Dr},uMoon:{value:kr}},depthTest:!1,depthWrite:!1}),i=new t(1,1),a=new v(i,r);a.frustumCulled=!1;let o=new le;o.add(a);let s=e.getRenderTarget();try{e.setRenderTarget(n),e.render(o,new xe)}finally{e.setRenderTarget(s)}return i.dispose(),r.dispose(),n}function Ei(){let e=1024,t=new Uint8Array(e*4);for(let n=0;n<e;n++){let r=(n/e-.5)*Math.PI*2,i=Math.sin(r),a=Math.cos(r),o=.03+.1*ur(i*2.6+4,a*2.6+4),s=.01+.055*ur(i*4.3+21,a*4.3+21);t[n*4]=Math.round(o/.16*255),t[n*4+1]=Math.round(s/.16*255),t[n*4+3]=255}let n=new ye(t,e,1,pe);return n.magFilter=n.minFilter=Fe,n.wrapS=ae,n.needsUpdate=!0,n}var Di={x:Sr.x,y:V(Sr.x,Sr.z)+Jr,z:Sr.z+.06},Oi=[...Wr.flatMap(([e,t,n,r])=>[-.28,0,.28].map(i=>({x:e+Math.cos(n)*r*i,z:t-Math.sin(n)*r*i,y:V(e,t)+.56,ry:n+Math.PI,kind:`log`}))),{x:-.8,z:H.z1-.7,y:H.y+.1,ry:0,kind:`cushion`},{x:.5,z:H.z1-.6,y:H.y+.1,ry:0,kind:`cushion`}];function ki(e){return{sky:1776186,fog:e?{color:2762312,near:70,far:260}:{color:2762312,near:14,far:150},hemi:{sky:11842286,ground:7232880,intensity:1.25},sun:{color:16765094,intensity:1.1}}}var Ai=e=>typeof e==`number`&&Number.isFinite(e)?Math.min(1,Math.max(0,e)):1;function ji(e){let t=e&&typeof e==`object`?e:{};return{sfx:Ai(t.spaceSfxVolume),music:Ai(t.spaceMusicVolume),ambient:Ai(t.spaceAmbientVolume)}}function Mi(){try{return ji(JSON.parse(localStorage.getItem(`dcneo-settings-v1`)??`{}`))}catch{return ji(null)}}var Ni=null;function Pi(){if(!Ni){let e=Re(Mi());Ni=e,typeof window<`u`&&window.addEventListener(`storage`,t=>{if(t.key!==`dcneo-settings-v1`)return;let n=Mi(),r=e.peek();(n.sfx!==r.sfx||n.music!==r.music||n.ambient!==r.ambient)&&(e.value=n)})}return Ni}function Fi(e,t,n,r){let i=Pi();return t.value=n*i.peek()[r],Ve(()=>{let a=n*i.value[r];Math.abs(t.value-a)>1e-6&&t.setTargetAtTime(a,e.currentTime,.05)})}var Ii=.5/3,Li={x:2.2,z:-.4,near:2.6},Ri=null;function zi(){try{let e=JSON.parse(localStorage.getItem(`dcneo-settings-v1`)??`{}`).speakerId;return typeof e==`string`?e:``}catch{return``}}function Bi(e,t,n){let r=e.createBuffer(2,Math.floor(t*e.sampleRate),e.sampleRate);for(let t=0;t<2;t++)n(r.getChannelData(t),e.sampleRate,t);return r}function Vi(e,t,n){let r=e.createBufferSource();return r.buffer=t,r.loop=!0,r.connect(n),r.start(),r}function Hi(e,t,n,r,i){t.value=(n+r)/2;let a=e.createOscillator();a.frequency.value=1/i;let o=e.createGain();o.gain.value=(r-n)/2,a.connect(o).connect(t),a.start()}function Ui(e,t,n,r){return Bi(e,9,(e,i,a)=>{let o=r,s=()=>((o=o*16807%2147483647)&65535)/65535,c=Math.floor(i*.017);for(let r=.2;r<8.6;r+=n*(.9+s()*.25)){s()<.18&&(r+=n*(2+s()*3));for(let n=0;n<3;n++){let o=Math.floor((r+n*.031)*i);for(let n=0;n<c&&o+n<e.length;n++){let r=Math.sin(Math.PI*n/c);e[o+n]+=Math.sin(2*Math.PI*t*n/i)*r*r*(a?.8:1)}}}})}function Wi(){return Gi(Ki)}function Gi(e){let t;try{t=new AudioContext({latencyHint:`playback`})}catch{return{at(){},stop(){}}}let n=zi();n&&t.setSinkId?.(n).catch(()=>{});let r=t.createGain();r.gain.value=0,r.connect(t.destination),Ri??=Ue();let i=Ri,a=Pi(),o=-1,s=Ve(()=>{let e=a.value.ambient,n=o>=0&&e!==o;o=e,r.gain.setTargetAtTime(i.value?Ii*e:0,t.currentTime,i.value&&!n?1.2:.1)}),c=e(t,r),l=()=>void t.resume().catch(()=>{});window.addEventListener(`pointerdown`,l),window.addEventListener(`keydown`,l);let u=!1;return{at(e,t){u||c(e,t)},stop(){u||(u=!0,s(),window.removeEventListener(`pointerdown`,l),window.removeEventListener(`keydown`,l),r.gain.setTargetAtTime(0,t.currentTime,.12),setTimeout(()=>void t.close().catch(()=>{}),600))}}}function Ki(e,t){let n=Bi(e,5,e=>{for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1});{let r=e.createBiquadFilter();r.type=`lowpass`,r.frequency.value=420,r.Q.value=.3;let i=e.createGain();Hi(e,i.gain,.1,.34,7.3),Vi(e,n,r).playbackRate.value=.93,r.connect(i).connect(t);let a=e.createBiquadFilter();a.type=`bandpass`,a.frequency.value=1300,a.Q.value=.8;let o=e.createGain();Hi(e,o.gain,0,.05,3.1),Vi(e,n,a),a.connect(o).connect(t)}for(let[n,r,i,a]of[[4350,.46,-.6,7],[4820,.61,.55,23]]){let o=e.createGain();o.gain.value=.02;let s=e.createStereoPanner();s.pan.value=i,Vi(e,Ui(e,n,r,a),o),o.connect(s).connect(t)}let r=e.createGain();r.gain.value=0,r.connect(t);{let t=Bi(e,7,(e,t)=>{let n=0;for(let t=0;t<e.length;t++)n+=(Math.random()*2-1-n)*.02,e[t]=n*1.6;for(let n=0;n<60;n++){let n=Math.floor(Math.random()*(e.length-t*.05)),r=Math.floor(t*(.002+Math.random()*.012)),i=.25+Math.random()*.6;for(let t=0;t<r;t++)e[n+t]+=(Math.random()*2-1)*i*Math.exp(-5*t/r)}}),n=e.createBiquadFilter();n.type=`highpass`,n.frequency.value=120,Vi(e,t,n),n.connect(r)}let i=-1;return(t,n)=>{let a=Math.hypot(t-Li.x,n-Li.z)/Li.near,o=.5/(1+a*a);Math.abs(o-i)<.004||(i=o,r.gain.setTargetAtTime(o,e.currentTime,.2))}}var qi=e=>()=>Gi((t,n)=>Yi(e,t,n));function Ji(e,t,n,r){let i=e.createGain();i.gain.value=0,i.connect(t);let a=-1;return{gate:i,move(t,o){let s=n*r(t,o);Math.abs(s-a)<6e-4||(a=s,i.gain.setTargetAtTime(s,e.currentTime,.33))}}}function Yi(e,t,n){let r=(e,t)=>1/(1+(e/t)**2),i=e===`gym`||e===`club`||e===`store`,a=Bi(t,3.56,e=>{for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}),o=[],s=(e,r)=>{let i=Ji(t,n,e,r);return o.push(i),i.gate};function c(e,n,r,i,o,s=1){let c=t.createBiquadFilter();c.type=`bandpass`,c.frequency.value=n,c.Q.value=r,Vi(t,a,c).playbackRate.value=s;let l=t.createOscillator(),u=t.createGain(),d=t.createGain();l.frequency.value=1/i,u.gain.value=o,d.gain.value=1-o,l.connect(u).connect(d.gain),l.start(),c.connect(d).connect(e)}function l(e,n,r,i,a,o,s,c){let l=t.currentTime+a,u=t.createOscillator(),d=t.createGain(),f=t.createStereoPanner();f.pan.value=c,u.frequency.setValueAtTime(n,l),u.frequency.exponentialRampToValueAtTime(r,l+o),d.gain.setValueAtTime(1e-5,l),d.gain.exponentialRampToValueAtTime(i,l+s),d.gain.exponentialRampToValueAtTime(1e-5,l+o),u.connect(d).connect(f).connect(e),u.onended=()=>{u.disconnect(),d.disconnect(),f.disconnect()},u.start(l),u.stop(l+o+.002)}let u,d=13.9;if(e===`onsen`){let e=s(.168,(e,t)=>.165+.835*r(t+11.93,5.6)),t=s(.117,(e,t)=>r(Math.hypot(e+9.6,t+4.08),3.61));c(e,568,.85,8.51,.166),c(e,1456,1.64,4.36,.304,.613),c(t,2487,1.45,1.54,.33,1.32),u=()=>{let e=610+Math.random()*976,n=Math.random()*.57-.43;for(let r=0;r<4;r++)l(t,e+r*186,e*1.52,.133/(r+1),r*.081,.067,.004,n)},d=1.39}else if(e===`room`){let e=s(.061,(e,t)=>r(14-Math.max(Math.abs(e),Math.abs(t)),4.15));c(e,331,.81,9.87,.38,.759),c(e,1248,1.27,7.97,.43)}else if(i){let t=s(.083,(t,n)=>e===`gym`?r(11-Math.abs(n),4.951):r(e===`club`?4-t:5+t,3.541));c(t,418,1.037,10.95,.347),c(t,922,2.11,8.44,.41,.737),e===`club`&&c(s(.089,(e,t)=>r(Math.hypot(e+3.2,t-1.8),3.27)),192,2.184,4.8,.109,.557),u=()=>{let n=Math.random()*.94-.47,r=2096+Math.random()*616,i=e===`store`?.053:.092;l(t,r*.69,r,i,0,.186,.073,n),l(t,r,r*.77,i*.882,.203,.118,.043,n),l(t,r*1.07,r*.84,i*.73,.348,.136,.047,n)}}else if(e===`raid`){let e=s(.138,(e,t)=>.18+.82*r(13.5-Math.hypot(e,t),3.159));c(e,148,.963,12.34,.227,.953),c(e,411,3.078,8.73,.397,.753),c(s(.077,(e,t)=>r(Math.hypot(e-3.2,t-11),2.116)),1147,9.21,5.984,.391,.543)}else{let e=s(.054,(e,t)=>r(4.9-Math.abs(e),3.12)*r(t,7.6));c(e,436,1.43,8.83,.391),c(e,1694,2.327,11.97,.412,.837);let t=s(.049,(e,t)=>r(Math.hypot(Math.abs(e)-4.95,t-3.6),3.38));u=()=>{let e=Math.random()-.5;for(let[n,r]of[[1451,.111],[2174,.086],[2989,.043]])l(t,n,n*.999,r,0,1.55,.011,e)},d=21.31}let f=t.currentTime+d*.39;return(e,n)=>{for(let t of o)t.move(e,n);u&&t.state===`running`&&t.currentTime>f&&(f=t.currentTime+d*(.68+.82*Math.random()),u())}}var Xi={x:18.25,halfWidth:2.59,length:6.7,short:1.98,net:1.53,post:3.05},Zi={x:11.95,z:-1.5,width:3},Qi=24.55,$i={back:-6.2,sill:-.8,edge:1.72,end:5.4,floor:.48,ceiling:3.45},ea={z:-.35,width:1.64,depth:.43},ta={x:-3.32,z:-.55},na={x:-1.63,z:.75},ra={x:.08,z:1.14},ia={x:3.85,z:.74},aa={x:1.85,y:3.22,z:-.62},oa={x:.61,z:-.1},sa=[{x:5.35,z:2.75,size:1.25},{x:2.25,z:-6.75,size:1.14},{x:1.6,z:8.7,size:1.03},{x:10.1,z:10.35,size:.85},{x:-6.58,z:8.71,size:.96},{x:-8.35,z:-7.1,size:1.1}],ca=[{x:1.45,y:.77,z:-4.99},{x:1.45,y:.77,z:4.99},{x:4.95,y:.36,z:-2.85},{x:8.5,y:.36,z:.8}],la=[[-5.4,-3.6],[-.01,.01],[3.6,5.4]],ua={x:1.25,z:2.02,yaw:2.85,ry:2.85,pitch:.055},{back:da,sill:fa,edge:pa,end:ma,floor:ha}=$i,ga=[...[-3.95,-2.85,-1.8,1.25,2.4,3.55].map(e=>({x:pa-.15,y:ha,z:e,ry:Math.PI/2,kind:`engawa`})),...[0,1,2,3].map(e=>{let t=e*Math.PI/2;return{x:ta.x-Math.sin(t)*1.03,z:ta.z-Math.cos(t)*1.03,y:ha+.085,ry:t,kind:`zabuton`}})],_a=[[Zi.x-.55,Zi.x+.55,-12,Zi.z-Zi.width/2+.28],[Zi.x-.55,Zi.x+.55,Zi.z+Zi.width/2-.28,12],[Xi.x-Xi.post-.3,Xi.x+Xi.post+.3,-.55,.55],[da-1,fa+.25,ma-.28,25],[da-1,fa+.25,-25,-ma+.28],...la.map(([e,t])=>[fa-.3,fa+.3,e-.26,t+.26])],va=[{...ta,r:.88},{...na,r:.41},{...ra,r:.54},{...ia,r:.88},{...oa,r:.3},...sa.map(({x:e,z:t,size:n})=>({x:e,z:t,r:n*.48+.18})),...ca.map(e=>({...e,r:.35}))],ya={bound(e){e.x=Math.max(da+.9,Math.min(24.1,e.x)),e.z=Math.max(-11.55,Math.min(11.55,e.z));for(let{x:t,z:n,r}of va){let i=e.x-t,a=e.z-n,o=Math.hypot(i,a);o>=r||(e.x=t+(o?i*r/o:r),e.z=n+(o?a*r/o:0))}for(let[t,n,r,i]of _a)e.x<=t||e.x>=n||e.z<=r||e.z>=i||(Math.min(e.x-t,n-e.x)<Math.min(e.z-r,i-e.z)?e.x=e.x-t<n-e.x?t:n:e.z=e.z-r<i-e.z?r:i)},height(e,t){return e>=da&&e<=pa&&Math.abs(t)<=ma?ha:e>pa&&e<=pa+ea.depth&&Math.abs(t-ea.z)<ea.width/2?ha/2:0}},ba=(e,t,n)=>be.smoothstep(e,t,n);function xa(e,t=new g){let n=e%180,r=1-ba(n,38,68)+ba(n,153,180),i=ba(n,86,115)-ba(n,148,172);return t.set(r,Math.max(0,1-r-i),i)}function Sa(e=xa(Date.now()/1e3)){let{x:t,y:n,z:r}=e,i=(e,i,a)=>e*t+i*n+a*r,a=(e,i,a)=>new Ne(e).multiplyScalar(t).add(new Ne(i).multiplyScalar(n)).add(new Ne(a).multiplyScalar(r)).getHex(),o=a(10016767,16755315,1320783);return{sky:o,fog:{color:o,near:35,far:105},hemi:{sky:a(16776434,16768974,12375551),ground:a(10915701,11629661,9727330),intensity:i(1.75,1.4,1.05)},sun:{color:a(16774367,16757353,16767148),intensity:i(1.65,1.8,.95)}}}var Ca=new g(.88,.94,-.28).normalize(),wa=new g(.68,.22,-.74).normalize(),Ta=class{map=Xt(1024,1024);constructor(){let[,e]=this.map;e.fillStyle=`white`,e.fillRect(0,0,1024,1024),e.translate(512,512),e.scale(32,-32)}shade(e,t,n,r,i=.64){let[,a]=this.map;a.save(),a.translate(e,t),a.scale(n,r);let o=a.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,`rgba(0,0,0,${i})`),o.addColorStop(.44,`rgba(0,0,0,${i*.76})`),o.addColorStop(1,`transparent`),a.fillStyle=o,a.fillRect(-1,-1,2,2),a.restore()}texture(){return Zt(this.map[0],!1)}},Ea={WOOD:M.Wood,TATAMI:M.Tatami,STONE:M.Stone,GROUND:M.Ground,LEAVES:M.Leaves,PRINT:M.Print,RICE:M.Rice,WATER:M.Water,BARK:M.Bark,SHOJI:M.Shoji,TEA:M.Tea,MELON:M.Melon,COURT:M.Court},Da=`
  attribute vec3 tint, finish;
  uniform float uTime;
  varying vec3 pos, norm, color, paint;
  varying vec2 st;
  void main(){
    pos = (modelMatrix * vec4(position, 1.)).xyz;
    norm = mat3(modelMatrix) * normal;
    color = tint;
    paint = finish;
    st = uv;
    if (finish.x == float(LEAVES) || finish.x == float(RICE)) {
      float wind = sin(uTime * 1.8 + pos.x * 1.73 + pos.z * .8) + .46 * sin(pos.z * 3.1 - uTime * 2.35);
      float tip = smoothstep(0., 1., fract(uv.y * 2.));
      pos.xz += vec2(.82, .45) * wind * tip * finish.z;
      color *= .57 + .52 * tip;
    }
    gl_Position = projectionMatrix * viewMatrix * vec4(pos, 1.);
  }
`,Oa=`
  uniform sampler2D uCedar, uSurfaces, uLeaves, uPrint, uContacts;
  uniform sampler2DShadow uHigh, uLow;
  uniform mat4 uFromHigh, uFromLow;
  uniform vec3 uPhase, uNoon, uEvening;
  uniform vec4 uFocus;
  uniform vec3 uLamp[${ca.length}];
  uniform vec2 uBasin;
  uniform float uTime, uLoaded;
  varying vec3 pos, norm, color, paint;
  varying vec2 st;

  float lightAt(sampler2DShadow map, vec4 clip, float spread) {
    vec3 uvw = clip.xyz * .5 + .5;
    if (max(abs(clip.x), abs(clip.y)) > .998) return 1.;
    uvw.z -= .00026;
    vec2 d = vec2(.7, .3) * spread;
    return .25 * (texture(map, uvw + vec3( d, 0.)) + texture(map, uvw - vec3( d, 0.))
                + texture(map, uvw + vec3(-d.y, d.x, 0.)) + texture(map, uvw + vec3( d.y, -d.x, 0.)));
  }

  // The same set of atlas coordinates on opposite edges, without a hard border between repeats.
  vec3 tile(vec2 xy, vec2 origin) {
    vec2 t = 1. - abs(fract(xy * .5) * 2. - 1.);
    return texture2D(uSurfaces, origin + .006 + .488 * t).rgb;
  }

  float pool(vec3 from, float falloff) {
    float d = dot(from,from) * falloff;
    return 1. / (1. + d * (1. + .2 * d));
  }

  void main(){
    int surface = int(paint.x + .5);
    bool bio = surface == LEAVES || surface == RICE;
    // Cut away the near wall only when following someone behind it. Keep the exterior intact
    // on walks around the house, in first person and when composing a photograph.
    if (uFocus.w > .5) {
      // Include the flower arrangements on the cabinets in the back-wall cutaway.
      if (cameraPosition.x < -5.34 && pos.x < -5.32 && abs(pos.z) < 5.25 && pos.y > .52 && pos.y < 3.3) discard;
      #ifdef SHELL
      bool overhead = cameraPosition.y > 7.;
      if (cameraPosition.y > 3.27 && pos.y > 3.01 && (overhead ||
          (uFocus.x < 2.9 && abs(uFocus.z) < 6.5))) discard;
      if (cameraPosition.x < -5.34 && pos.x < -5.32) discard;
      if ((overhead || uFocus.x < -.6) && abs(cameraPosition.z) > 5.27 && abs(pos.z) > 5.25 &&
          pos.z * cameraPosition.z > 0. && pos.x < -.62) discard;
      // Where the line of sight crosses the sliding doors, open just that bay or hide the centre post.
      if (abs(pos.x + .8) < .12 && pos.y < 2.74 && (cameraPosition.x + .8)*(uFocus.x + .8) < 0.) {
        float z = mix(cameraPosition.z, uFocus.z, (-.8 - cameraPosition.x)/(uFocus.x - cameraPosition.x));
        if (abs(z) < .45 && abs(pos.z) < .15) discard;
        if (abs(z) > 3.2 && pos.z*z > 0. && abs(pos.z) > 3.48) discard;
      }
      #endif
      if (surface == BARK || surface == LEAVES) {
        // A soft, stippled opening if a branch is between the player and their camera.
        vec3 ray = uFocus.xyz - cameraPosition;
        vec3 offset = pos - cameraPosition;
        float t = dot(offset,ray) / max(.001,dot(ray,ray));
        if (t < .99 && length(ray) < 8.) {
          float r = length(offset - ray*t) / (.56 + .32*t);
          float noise = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
          if (smoothstep(.48,1.,r) < noise) discard;
        }
      }
    }
    vec3 albedo = color;
    vec3 n = normalize(norm);
    vec3 eye = normalize(cameraPosition - pos);
    if(dot(n, eye) < 0.) n = -n;
    float day = uPhase.x, dusk = uPhase.y, night = uPhase.z;
    float warm = night + .48 * dusk;
    float gloss = paint.y;

    if (bio) {
      vec4 leaf = texture2D(uLeaves, st);
      if (leaf.a < .34 || uLoaded < .5) discard;
      albedo *= leaf.rgb;
    } else if (surface == PRINT) {
      vec4 printColor = texture2D(uPrint, st);
      if (printColor.a < .45) discard;
      albedo *= printColor.rgb;
    } else if (surface == WOOD) {
      vec3 grain = texture2D(uCedar, st).rgb;
      albedo *= mix(vec3(.34,.15,.055), grain, uLoaded);
      gloss *= .4 + 2. * grain.r;
    } else if (surface == BARK) {
      vec3 rough = tile(vec2(st.x * 1.6, st.y * .58), vec2(.5));
      vec3 ridges = texture2D(uCedar,vec2(st.y, st.x * 2.2)).rgb;
      albedo *= mix(vec3(.18), rough * (.44 + ridges.r*1.34), uLoaded);
    } else if (surface == SHOJI) {
      albedo *= .94 + .2 * tile(st*.65, vec2(.5)).r;
    } else if (surface == MELON) {
      albedo *= .89 + .64 * tile(pos.xy*3.5, vec2(.5)).r;
    } else if (surface == TATAMI) {
      albedo *= mix(vec3(.65,.54,.29), tile(st * vec2(1.,2.), vec2(0.,.5)), uLoaded);
    } else if (surface == STONE) {
      vec2 xy = abs(n.y) > .62 ? pos.xz : (abs(n.x) > abs(n.z) ? pos.zy : pos.xy);
      albedo *= mix(vec3(.24), tile(xy * .65, vec2(.5)), uLoaded);
    } else if (surface == COURT) {
      albedo *= .86 + .49 * tile(pos.xz * .84, vec2(.5)).g * uLoaded;
    } else if (surface == GROUND) {
      vec2 p = pos.xz;
      float path = abs(p.y + .48 + sin((p.x - 2.) * .74) * 1.23);
      float moss = smoothstep(.32, 1.34, min(path, abs(p.x - 2.3)) + .21 * sin(4.8 * p.y + 2.6 * p.x));
      vec3 a = tile(p * .62, vec2(0.));
      vec3 b = tile(p * .55, vec2(.5,0.));
      albedo *= mix(vec3(.24,.24,.055), mix(a, b, moss) * (.72 + .28 * b.g), uLoaded);
    } else if (surface == WATER) {
      vec2 p = pos.xz - uBasin;
      float r = length(p);
      float wave = sin(91. * r - 14. * uTime) * exp(-r * 6.);
      n.xz += (p / max(.01,r)) * wave * .25 + .025 * sin(p.yx * 56. - uTime * 2.);
      n = normalize(n);
      albedo += vec3(.12,.16,.17) * max(0., wave);
    }

    // The roof keeps the room in cool shade, with some light returned from the paper doors.
    float room = (1. - smoothstep(-1.8, 1.85, pos.x)) * (1. - smoothstep(5., 5.95, abs(pos.z))) * (1. - smoothstep(3.3, 4., pos.y));
    float ao = 1.;
    if (pos.y < .75 && pos.y > -.1) {
      vec2 at = pos.xz / 32. + .5;
      float above = pos.x < 1.72 && abs(pos.z) < 5.4 ? pos.y - .48 : pos.y;
      ao = mix(texture2D(uContacts, at).r, 1., smoothstep(.009, .098, above));
    }
    vec3 ambient = mix(vec3(.22,.28,.40), vec3(.48,.55,.69), .5 + .5*n.y) * day
                 + mix(vec3(.19,.12,.13), vec3(.36,.26,.37), .5 + .5*n.y) * dusk
                 + mix(vec3(.024,.028,.063), vec3(.056,.094,.225), .5 + .5*n.y) * night;
    float corner = min(5.4 - abs(pos.z), pos.x + 6.2);
    float bounce = .5 + .5*smoothstep(0., 1.7, corner);
    ambient *= mix(vec3(1.), vec3(.67,.55,.41) * bounce, room);
    vec3 sampleAt = pos + n * .014;
    if (pos.y < .6 && pos.x > -1.) sampleAt.z += .012 * sin(1.64 * uTime + pos.x + pos.z);
    float noon = day > .001 ? lightAt(uHigh, uFromHigh * vec4(sampleAt, 1.), .00085) : 0.;
    float evening = dusk + night > .001 ? lightAt(uLow, uFromLow * vec4(sampleAt, 1.), .00095) : 0.;
    float nd = max(0., dot(n,uNoon)), ne = max(0., dot(n,uEvening));
    if (bio) {
      nd = .62 + .38 * abs(dot(n,uNoon));
      ne = .5 + .5 * abs(dot(n,uEvening));
    }
    vec3 sun = vec3(1.58,1.34,.93) * day * noon;
    vec3 low = (vec3(1.92,.65,.205) * dusk + vec3(.068,.13,.31) * night) * evening;
    float lamp = 0.;
    if (warm > .001) {
      for (int i = 0; i < ${ca.length}; i++) lamp += pool(pos - uLamp[i], 1.65) * 2.;
      lamp += 1.4 * pool(pos - vec3(-3.32,2.35,-.55), .32);
      lamp += .94 * pool(pos - vec3(-2.84,2.52,3.1), .37);
      lamp += .42 * pool(pos - vec3(.23,1.02,1.12), .65);
      lamp += .19 * room;
      if (pos.x > 9.) {
        // Mirrored rows of paper lamps, with a smaller light on each gate post.
        float post = pos.x < ${(Qi+Zi.x)*.5} ? ${(Zi.x+.15).toFixed(2)} : ${(Qi-.15).toFixed(2)};
        vec3 local = vec3(pos.x - post, pos.y - 2.08, abs(pos.z));
        lamp += 2.4 * (pool(local - vec3(0.,0.,5.), .72) + pool(local - vec3(0.,0.,9.), .72));
        lamp += 1.8 * pool(vec3(pos.x - ${Zi.x}, pos.y - 1.38, abs(pos.z + ${-Zi.z}) - ${Zi.width/2}), 1.4);
      }
    }
    vec3 light = ambient + sun * nd + low * ne + vec3(1.25,.61,.205) * warm * lamp * (.77 + .23*n.y);
    vec3 lit = albedo * light * ao;
    if (surface == SHOJI) {
      float leafShade = texture2D(uLeaves, vec2(.24,.75)+vec2(pos.x+pos.z,pos.y)*.067).a;
      lit += albedo * (day + .42*dusk) * (.12 + .15 * smoothstep(.5,2.7,pos.y)) * (1. - .56*leafShade);
    } else if (surface == MELON) {
      lit += albedo * (.46*day + .21*dusk);
    } else if (surface == TEA) {
      // The thin edges of the tea and the refracted band near the base transmit more sunlight.
      float h = clamp((pos.y - ${$i.floor+.071}) / .161, 0., 1.);
      float amber = .061 + .83*pow(1.-min(1.,abs(dot(eye,n))),1.4);
      amber += .41*exp(-abs(h-.09)*22.) + .32*smoothstep(.68,1.,h);
      lit = lit * (.47 + .41*h) + vec3(1.,.225,.004) * amber * (.31 + .65*day + .29*dusk);
    }
    if (!bio) lit += paint.z * warm * albedo * vec3(1.65,1.12,.62);
    if (gloss > .001) {
      float rim = pow(1. - max(0.,dot(n,eye)), 4.);
      vec3 reflected = reflect(-eye,n);
      lit += gloss * (sun * pow(max(0.,dot(reflected,uNoon)), 40.) + low * pow(max(0.,dot(reflected,uEvening)), 48.));
      lit += (ambient + vec3(.8,.41,.17) * lamp * warm) * gloss * (.045 + rim * .56);
      if (surface == WATER) {
        float glint = pow(max(0., dot(reflected, uEvening)), 96.);
        lit = min(lit,vec3(.43,.54,.61)) + (dusk + night*.4) * vec3(1.6,.97,.48) * glint * .68;
      }
    }
    // Light scattered by the distant fields.
    float far = smoothstep(12., 52., max(abs(pos.x), abs(pos.z))) * smoothstep(6., 26., distance(pos, cameraPosition));
    vec3 haze = day * vec3(.36,.64,.033) + dusk * vec3(.41,.23,.048) + night * vec3(.014,.036,.018);
    lit = mix(lit, haze, far * .75);
    gl_FragColor = vec4(lit,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function ka(e,t,n){let r=new l(n,n,_);r.compareFunction=515,r.minFilter=r.magFilter=Fe;let i=e.keep(new w(n,n,{depthTexture:r,format:Te})),a=new oe(-13,13,13,-13,.1,54);return a.position.copy(t).multiplyScalar(27),a.lookAt(0,0,0),a.updateMatrixWorld(),{camera:a,target:i,depth:r,matrix:new E().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse)}}function Aa(e,t,n,r){let i=ka(e,Ca,1792),a=ka(e,wa,1536),o=new c,s=new ue(o);function l(t){let n=e.keep(s.load(t));return n.colorSpace=De,n.anisotropy=4,n}let u=l(new URL(new URL(`cedar-CKzEuVyj.webp`,import.meta.url).href,``+import.meta.url).href);u.wrapS=u.wrapT=d;let p={uTime:{value:0},uFocus:{value:new te(0,0,0,0)},uPhase:{value:xa(Date.now()/1e3)},uLoaded:{value:0},uCedar:{value:u},uSurfaces:{value:l(new URL(new URL(`surfaces-l19ju5_B.webp`,import.meta.url).href,``+import.meta.url).href)},uLeaves:{value:l(new URL(new URL(`garden-BrOp8wAg.webp`,import.meta.url).href,``+import.meta.url).href)},uValley:{value:l(new URL(new URL(`valley-BzE48gzv.webp`,import.meta.url).href,``+import.meta.url).href)},uPrint:{value:e.keep(n)},uContacts:{value:e.keep(t.texture())},uHigh:{value:i.depth},uLow:{value:a.depth},uFromHigh:{value:i.matrix},uFromLow:{value:a.matrix},uNoon:{value:Ca},uEvening:{value:wa},uLamp:{value:ca.map(({x:e,y:t,z:n})=>new g(e,t,n))},uBasin:{value:new f(ia.x-.12,ia.z)}},m=t=>e.keep(new D({uniforms:p,defines:t?{...Ea,SHELL:1}:Ea,side:2,vertexShader:Da,fragmentShader:Oa})),h=e.keep(new D({uniforms:{uLeaves:p.uLeaves},side:2,colorWrite:!1,vertexShader:`
      attribute vec3 finish;
      varying vec2 st;
      varying float leaf;
      void main(){
        leaf = finish.x == ${M.Leaves}. ? 1. : 0.;
        st = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 st;
      varying float leaf;
      uniform sampler2D uLeaves;
      void main() {
        if (leaf > .5 && texture2D(uLeaves, st).a < .55) discard;
        gl_FragColor = vec4(1.);
      }`})),_=new le,y=!0,b=()=>{y=!0};return o.onLoad=()=>{p.uLoaded.value=1,b()},r.domElement.addEventListener(`webglcontextrestored`,b),e.keep({dispose:()=>r.domElement.removeEventListener(`webglcontextrestored`,b)}),{uniforms:p,solid:m(!1),shell:m(!0),cast(e){_.add(new v(e.geometry,h))},update(){if(!y)return;let e=r.getRenderTarget();try{for(let{target:e,camera:t}of[i,a])r.setRenderTarget(e),r.render(_,t);y=!1}finally{r.setRenderTarget(e)}}}}function ja(e,t){let n=A(534),r=[],i=[],a=(e,t,n,a,o)=>{r.push(e,t,n),i.push(a,o)};for(let e=0;e<98;e++)a(oa.x+.096,$i.floor+.133,oa.z,0,e/98);for(let e=0;e<134;e++)a(n()*3.7-1.6,.56+n()*2.5,n()*9.8-4.9,1,n());for(let e=0;e<98;e++)a(2.8+n()*8.6,.46+n()*1.23,n()*21-10.5,2,n());for(let{x:e,y:t,z:r}of ca)a(e,t,r,3,n());for(let e=0;e<19;e++)a(ia.x-.12,.506,ia.z,4,n());let{uPhase:o,uTime:s}=t.uniforms,c={value:1},l=e.keep(new me);l.setAttribute(`position`,new T(r,3)),l.setAttribute(`seed`,new T(i,2));let u=e.keep(new D({uniforms:{uPhase:o,uTime:s,uHeight:c},depthWrite:!1,transparent:!0,blending:2,vertexShader:`
      attribute vec2 seed;
      uniform float uHeight, uTime;
      uniform vec3 uPhase;
      varying vec4 ink;
      varying float core;
      void main() {
        vec3 p = position;
        float k = seed.x, s = seed.y, t = uTime;
        float diameter = .01;
        core = 0.;
        if (k < .5) {
          float f = fract(s+t*.195);
          float a = f*11.-t*1.4;
          p.x += f*(.13*sin(a)+.05*sin(2.67*a)-.17);
          p.y += f*.863;
          p.z += f*(.095*cos(a*.85)+.12);
          diameter = .019+.125*f*f;
          ink = vec4(.83,.88,1., .164 * (1.-f)*(1.-f));
        } else if (k < 1.5) {
          p.x += .22*cos(t*.42 + s*84.);
          p.y += .16*sin(t*.51 + s*13.);
          p.z += .18*sin(t*.48 + s*57.);
          diameter = .011 + .009*s;
          ink = vec4(1.,.88,.55,(uPhase.x*.31 + uPhase.y*.52)*(.54+.46*sin(43.*s+t*1.7)));
        } else if (k < 2.5) {
          p += vec3(.48*sin(t*.42+s*79.),.26*sin(t*.87+s*21.),.51*cos(t*.6+s*58.));
          float pulse = pow(.5+.5*sin(s*117.+t*(1.21+s*.93)),3.);
          float light = uPhase.z+.22*uPhase.y;
          diameter = .195+.102*s;
          core = 1.;
          ink = vec4(.77,1.,.20,pulse*light);
        } else if (k < 3.5) {
          diameter = 1.54;
          ink = vec4(1.,.56,.17,.34*(uPhase.z+.38*uPhase.y));
        } else {
          float f = fract(t*2.7+s);
          p.y += .048*sin(f*3.14159);
          p.xz += vec2(cos(s*44.),sin(s*44.))*f*.086;
          diameter = .009;
          ink = vec4(.73,.87,1.,(1.-f)*.92);
        }
        vec4 eye = modelViewMatrix * vec4(p,1.);
        if (k == 3.) eye.z += .205;
        gl_Position = projectionMatrix * eye;
        gl_PointSize = clamp(.5 * uHeight * projectionMatrix[1][1] * diameter / max(.01,-eye.z), 1., 300.);
      }`,fragmentShader:`
      varying vec4 ink;
      varying float core;
      void main(){
        vec2 d = gl_PointCoord*2. - 1.;
        float r = dot(d,d);
        float glow = exp(-6.*r);
        if (core > .5) glow = glow * .41 + 1.52*exp(-146.*r);
        gl_FragColor = vec4(ink.rgb, ink.a*glow);
        #include <colorspace_fragment>
      }`})),d=new Ae(l,u),p=new f;d.onBeforeRender=e=>{c.value=e.getRenderTarget()?.height??e.getDrawingBufferSize(p).y},e.group.add(d)}var Ma={color:10131791,gloss:.12},Na=7828289;function Pa(e,t){let{x:n,z:r}=ia,i=new he([[.02,0],[.48,.002],[.58,.055],[.64,.28],[.61,.49],[.56,.556],[.49,.569],[.4,.54],[.367,.38],[0,.284]].map(([e,t])=>new f(e,t)),43),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=Math.atan2(a.getX(e),a.getZ(e)),n=1+Math.sin(3*t)*.04+Math.cos(7*t)*.022+Math.sin(e*2.72)*.012;a.setXYZ(e,a.getX(e)*n,a.getY(e)+Math.sin(6*t)*.009,a.getZ(e)*n)}i.computeVertexNormals(),e.add(i,e.kit.frame(n,0,r,0),_n(13094323)),e.disc({color:4548185,surface:M.Water,gloss:1.13},n,.502,r,.406,.005),t.shade(n,r,1.01,.94,.94);for(let t of[.21,.51,.84])e.disc(Na,n+.56,t,r,.065,.018);e.rod(Ma,[n+.56,0,r],[n+.56,.98,r],.061),e.rod(Ma,[n+.8,1.008,r],[n-.054,.872,r],.064),e.rod(3747104,[n-.055,.872,r],[n-.058,.872,r],.048);for(let t of[.22,.64])e.disc(Na,n+t,.881+t*.16,r,.069,.014,0,F);for(let t=0;t<5;t++)e.disc(5390379,n+.56,.765+t*.015,r,.069,.012);let o={color:11198442,gloss:1,glow:.19},s=[n-.06,.857,r];for(let t=1;t<=9;t++){let i=t/9,a=[n-.06-.06*i,.857-.36*i*i,r];e.rod(o,s,a,.008-.003*i),s=a}for(let t=0;t<9;t++){let i=t*P/9;e.oval(_n(t%2?9346926:14013121),n+.62*Math.cos(i),.034,r+.61*Math.sin(i),.17,.09+t%3*.036,.23,-i)}}function Fa(e,t){let n=A(243),r={color:11442306,surface:M.Bark};for(let{x:i,z:a,size:o}of sa){t.shade(i,a,2*o,1.9*o,.94);let s=[i-.24*o,1.96*o,a+.19*o];e.rod(r,[i,-.11,a],[i+.08*o,.7*o,a],.43*o,.307*o),e.rod(r,[i+.08*o,.56*o,a],s,.319*o,.24*o),e.oval(r,...s,.237*o,.247*o,.234*o);for(let t=0;t<7;t++){let c=t*P/7+.25*n(),l=Math.cos(c),u=Math.sin(c);e.rod(r,[i,.42*o,a],[i+l*.87*o,-.064,a+u*.87*o],.24*o,.065*o);let d=.82+n()*.65,f=[s[0]+l*d*o,s[1]+(.36+1.21*n())*o,s[2]+u*d*o];e.rod(r,[s[0],s[1]-.35*o*n(),s[2]],f,.16*o,.084*o);for(let t=0;t<3;t++){let i=c+.86*(t-1),a=(.73+n())*o,s=[f[0]+Math.cos(i)*a,f[1]+(.07+1.32*n())*o,f[2]+Math.sin(i)*a];e.rod(r,f,s,.079*o,.021*o);for(let t=0;t<5;t++){let r=n()*P,i=(n()-.5)*2.4,a=(n()-.5)*1.8,c=(.96+n()*1.33)*o,l=[12506503,10140037,14806686,12049564][t%4],u=new g(0,c*.44,0).applyEuler(new Ie(i,r,a,`YXZ`));e.plane({surface:M.Leaves,color:l,glow:.052},s[0]+u.x,s[1]+u.y,s[2]+u.z,c,c*.94,r,i,a)}}}}let{x:i,z:a,size:o}=sa[0],s=[i+.08,3.71,a-1.24];e.rod(r,[i-.24*o,1.96*o,a+.19*o],s,.157,.091);for(let t of[-1,1]){let o=t<0?[i-.61,4.51,a-3.52]:[i+1.42,3.94,a-2.53];e.rod(r,s,o,.091,.02);for(let t=0;t<9;t++){let r=t*2.4,i=.86+n()*.71;e.plane({surface:M.Leaves,color:t%2?12114316:14806686,glow:.05},o[0]+.65*Math.cos(r),o[1]+.42*n(),o[2]+.72*Math.sin(r),i,i,P*n(),n()*1.4-.7,.86*Math.cos(r))}}}function Ia(){let e=new Se(1,10,7),{uv:t,position:n}=e.attributes;for(let e=0;e<n.count;e++){t.setXY(e,.5+n.getX(e)*.44,.52+n.getY(e)*.435);let r=1+.056*Math.sin(5*n.getX(e)+3*n.getZ(e));n.setXYZ(e,n.getX(e)*r,n.getY(e)*r,n.getZ(e)*r)}return e}function La(e,t){let n=A(152),r=Ia(),i=(t,r,i,a,o,s)=>e.plane({surface:M.Leaves,color:n()>.5?14153415:16777215,glow:.018},t,r+o*.43,i,a,o,P*n(),(n()-.5)*.94,(n()-.5)*.61,s),a=(a,o,s,c)=>{t.shade(a,s,c,c,.81);for(let t=0;t<11;t++){let l=t*2.4,u=c*Math.sqrt(t/11)*.55,d=a+u*Math.sin(l),f=s+u*Math.cos(l),p=c*(.82+n()*.36)-u*.56;if(i(d,o,f,.78*c,p,1),t%2)continue;let m=(.115+n()*.08)*c,h=[16768255,12446719,15325951,16777215][Math.floor(n()*4)];e.add(r,e.kit.m(d,o+p*.91,f,m,m*.87,m,n()*P,.34),{surface:M.Leaves,color:h,glow:.009},2)}};for(let[e,t,n]of[[3.06,-4.32,.83],[3.98,-4.89,1],[2.9,3.92,.98],[3.82,3.57,1.06],[4.8,3.85,1.14],[4.72,1.78,.88],[5.49,1.13,1.11],[6.36,1.42,.96],[6.54,2.38,1.19],[6.02,-5.96,.88],[7,-6.45,1.07],[8.92,-9.87,1.16],[1.54,-7.8,1.27],[1.38,7.23,.95],[7.62,8.4,1.02],[8.81,9.27,1.1]])a(e,0,t,n);for(let[t,n,a]of[[-5.79,1.68,-3.92],[-5.79,.96,.18]]){a<0&&e.oval({color:7315081,gloss:.67},t,n+.15,a,.11,.163,.11);for(let o=0;o<3;o++)e.rod(6780739,[t,n+.12,a],[t+.05,n+.43+o*.042,a+(o-1)*.122],.006),i(t+.035,n+.27,a,.434,.23,1),e.add(r,e.kit.m(t+.05,n+.435+o*.042,a+(o-1)*.122,.102,.093,.102,o),{surface:M.Leaves,color:16772607},2)}for(let e=0;e<216;e++){let t=e<96?11.78+n()*.53:n()*12,r=e<96?(e-48)*.259:(e%2?1:-1)*(11.1+n()*1.37);if(!(e<96&&Math.abs(r-Zi.z)<Zi.width/2+.25))for(let e=0;e<4;e++)i(t+n()-.48,0,r+n()-.5,.53+n()*.54,.3+n()*.5,e%3?3:1)}for(let e=0;e<137;e++){let e=.12+n()*10.95,r=(n()-.5)*22.4;if(e<3.05&&Math.abs(r)<$i.end+.95||Math.hypot(e-ia.x,r-ia.z)<1.67)continue;let a=r+.48+Math.sin((e-2)*.74)*1.23;if(Math.abs(a)<1.35)continue;let o=.21+n()*.52;t.shade(e,r,o*1.5,o,.67);for(let t=0;t<17;t++){let a=t*2.39,s=Math.sqrt(t/17)*o,c=(.84+n()*.64)*o-s*.67;i(e+s*Math.sin(a)*1.4,0,r+s*Math.cos(a),c*1.5,c,t%6?3:1)}}for(let e=0;e<95;e++){let t=n()*P,r=.72+n()*.53;Math.sin(t)<-.71||i(ia.x+r*Math.cos(t),0,ia.z+r*Math.sin(t),.42,.28+n()*.39,e%3?3:1)}for(let e of[-1,1]){for(let[t,r]of[[-.95,6.76],[-1.16,7.85],[-.95,9.78],[-3.22,9.05],[-7.72,6.38]])a(t,0,e*r,.87+n()*.41);for(let r=0;r<90;r++){let a=r<30?-1.06:r<60?-(r-30)*.39:-11.61,o=r<30?6.62+r*.18:r<60?11.94:(r-60)*.41,s=.65+n()*.56;t.shade(a,e*o,1,.74,.78);for(let t=0;t<4;t++)i(a+n()-.5,0,e*o+n()-.5,1,s,t%3?1:3)}}}function Ra(e,t){let n=A(93),r=Qi+13;e.plane({surface:M.Ground,color:16777215},r/2-12.48,-.002,0,r,25.4,0,-F);for(let r=0;r<15;r++){let i=2.44+r*.61,a=-.48-Math.sin((i-2)*.74)*1.23+(r%2-.5)*.21;e.oval(_n(15655635),i,-.022,a,.306+n()*.104,.069,.255+n()*.111,n()*Math.PI),t.shade(i,a,.45,.46,.57)}for(let t=0;t<120;t++){let t=2.2+n()*9,r=-.48-Math.sin((t-2)*.74)*1.23+(n()-.5)*1.76,i=.008+n()*.04;e.oval(_n(),t,.001,r,i,.014,i*.73,t)}let i=(t,n,r,i,a)=>{for(let o=0;o<=a;o++){let a=t+r*o,s=n+i*o;e.rod(Ma,[a,0,s],[a,.82,s],.05),e.disc(6510646,a,.821,s,.038,.006);for(let t of[.34,.685])e.disc(4667944,a,t,s,.069,.074),o&&e.rod(Ma,[a-r,t,s-i],[a,t,s],.031)}};for(let e of[-1,1])i(-11.6,12*e,(Qi+11.6)/23,0,23);i(Zi.x,-12,0,1.5,6),i(Zi.x,0,0,1.5,8),i(Qi,-12,0,1.5,16),i(-11.6,-12,0,1.5,16)}function za(e){let t=A(229);for(let n=0;n<15;n++){let r=12.52+n*.42+n*n*.063,i=1.02+n*.167;for(let a=0;a<8*r/i;a++){let o=a*i/2-r*2,s=r+t()*.45,c=.55+t()*.24,l=[14347648,15265966,13294707][n%3];for(let n of[-1,1]){e.plane({surface:M.Rice,color:l,glow:.055},o,c*.39,n*s,i,c,t()*.47,0,0,3);let r=n<0?-s:s+Qi-Zi.x;e.plane({surface:M.Rice,color:l,glow:.055},r,c*.39,o,i,c,F+t()*.47,0,0,3)}}}}function Ba(e,t,n){Ra(e,t),Pa(e,t),Fa(e,t),La(e,t);let r=new yn(e.kit);za(r),r.build(n.solid)}function Va(e){let{kit:n}=e,r=N(15386776),{x:i,z:a,width:o}=Zi;for(let t=0;t<3;t++)e.oval(_n(15656148),11.57+t*.58,-.021,a+Math.sin(t*1.3)*.17,.345,.062,.314,t);for(let t of[a-o/2,a+o/2])e.box(r,i,.8,t,.145,1.6,.145),e.box(3490626,i,1.62,t,.19,.065,.19),e.disc({color:16770469,glow:1.6},i,1.38,t,.12,.33),e.disc(4014392,i,1.2,t,.13,.042);let s=a+o/2+1.22;for(let t of[s-.78,s+.78])e.box(r,i,.43,t,.088,.86,.093);e.box(r,i,1.12,s,.108,.71,2.01);let c=n.keep(rn(800,256,`#144941`,e=>{e.strokeStyle=`#e8cd87`,e.lineWidth=6,e.strokeRect(10,10,780,236),e.fillStyle=`#fff9e6`,e.font=`bold 82px ${j}`,e.fillText(`バドミントン`,162,117),e.fillStyle=`#ffdb79`,e.font=`bold 51px ${j}`,e.fillText(`コートで F を押す`,168,201),e.save(),e.translate(92,91),e.rotate(.44),e.fillStyle=`#fff9e6`,e.beginPath(),e.arc(0,31,18,0,Math.PI),e.fill();for(let t=-2;t<=2;t++)e.beginPath(),e.moveTo(t*6,24),e.lineTo(t*18,-47),e.stroke();e.restore(),e.beginPath(),e.moveTo(55,176),e.lineTo(132,176),e.moveTo(82,151),e.lineTo(55,176),e.lineTo(82,201),e.stroke()})),l=n.mesh(n.keep(new t(1.94,.62)),n.keep(new y({map:c})));l.position.set(i-.057,1.12,s),l.rotation.y=-F}function Ha(e){let{x:n,net:r,post:i}=Xi,{kit:a}=e,o={color:16776161,glow:.48};for(let t of[-1,1]){let a=n+i*t;e.disc(2902861,a,.066,0,.18,.12),e.disc(2179141,a,r/2,0,.048,r),e.disc({color:16756551,glow:.48},a,r-.14,0,.052,.31),e.oval(o,a,r+.02,0,.052),e.box(o,a-t*.057,r-.38,0,.022,.76,.022)}e.box(o,n,r-.024,0,i*2,.048,.028),e.box(2507588,n,r-.76,0,i*2,.017,.017);let[s,c]=Xt(32,32);c.fillStyle=`#16202b`,c.fillRect(0,0,32,3),c.fillRect(0,0,3,32);let l=a.keep(Zt(s));l.wrapS=l.wrapT=ae,l.repeat.set(112,13),a.mesh(a.keep(new t(i*2-.12,.72)),a.keep(new y({map:l,transparent:!0,side:2,depthWrite:!1}))).position.set(n,r-.4,0)}function Ua(e){let t=A(2173);for(let n of[-1,1]){let r=n>0?Qi-.15:Zi.x+.15;for(let i of[-9,-5,5,9]){e.box(N(),r,1,i,.09,2,.09),e.oval({color:16759146,glow:1.5},r,2.08,i,.156,.243,.156);for(let t of[1.86,2.3])e.disc(5584427,r,t,i,.092,.043);for(let a=0;a<8;a++){let o=r-n*t()*.69,s=i+t()*2-1,c=.31+.43*t();e.plane({color:14087856,surface:M.Leaves,glow:.03},o,c/2,s,.81,c,P*t(),0,0,1),a%2==0&&e.plane({color:a%4?16759775:11849471,surface:M.Leaves,glow:.025},o,c,s,.37,.36,-n*F,-.63,0,2)}}for(let r=0;r<42;r++){let i=t()*.42+.32;e.plane({color:13491593,surface:M.Leaves,glow:.03},12.9+r*.28,i*.42,n*(11.7+t()*.7),1.25,i,P*t(),0,0,3)}}}function Wa(e){Va(e);let{x:t,halfWidth:n,length:r,short:i}=Xi,a={color:16775644,glow:.53},o=e=>({surface:M.Court,color:e,glow:.25});e.plane(o(13345909),t,.001,0,9.88,18.84,0,-F),e.plane(o(3698789),t,.003,0,9.38,18.32,0,-F),e.plane(o(2656113),t,.005,0,2*n,2*r,0,-F),e.plane(o(3375478),t,.007,0,2*n,2*i,0,-F);for(let o of[-1,1]){e.plane(a,t+o*n,.011,0,.05,r*2+.05,0,-F);for(let s of[i,r])e.plane(a,t,.011,o*s,2*n,.05,0,-F);e.plane(a,t,.011,o*(i+r)/2,.045,r-i,0,-F)}Ha(e),Ua(e)}var W=N(9795429),Ga=N(11704707),Ka=N(14929076),qa={color:16773072,surface:M.Shoji,glow:.12},Ja=3220519,Ya={color:12094287,gloss:.55},{back:Xa,end:Za,sill:Qa,edge:$a,floor:eo,ceiling:to}=$i;function no(e,t,n,r){let i=(i,a,o,s,c,l)=>e.box(i,t+(r?a:0),eo+o,n+(r?0:a),s,c,l,r?0:F);i(qa,0,1.32,.87,1.78,.018);for(let e=0;e<6;e++)i(Ka,-.375+.15*e,.222,.148,.4,.045);for(let e of[-.423,.423])i(Ga,e,1.125,.051,2.25,.08);for(let e of[.045,.42,2.205])i(Ga,0,e,.84,.077,.073);for(let e=-1;e<2;e++)i(Ga,e*.2,1.31,.014,1.714,.048);for(let e=1;e<=8;e++)i(Ga,0,.446+.19*e,.81,.014,.049);i(Ja,.423,.94,.024,.16,.083)}function ro(e,t){let n=A(882);e.box(W,($a+Xa)/2,eo-.22,0,$a-Xa-.08,.37,Za*2);for(let t=0;t<14;t++){let r=Qa+.09+.18*t,i=-Za;for(;i<Za;){let t=Math.min(Za-i,2.7+n()*2.1),a=eo-.029,o=207+Math.floor(n()*47);if(e.box(N(o*65793,.27),r,a,i+t/2,.177,.058,t-.004),t>.2)for(let n of[i+.043,i+t-.043])e.box(6308651,r,eo+5e-4,n,.009,.002,.009);if(i+=t,Za-i<.001)break}}e.box(Ga,$a-.06,.373,0,.133,.105,Za*2),e.box(Ga,$a-.23,.16,0,.14,.32,Za*2);for(let t=-3;t<4;t++)e.box(W,$a-.12,.17,t*1.74,.18,.34,.18);e.box(W,$a+ea.depth/2,.105,ea.z,ea.depth-.04,.21,ea.width-.1);for(let t=0;t<3;t++)e.box(Ka,$a+(t+.5)*ea.depth/3,.218,ea.z,ea.depth/3-.004,.044,ea.width);t.shade($a+.12,ea.z,.71,1.2);for(let e=-5;e<=5;e++)t.shade($a-.14,e,.69,1,.61);for(let t=0;t<6;t++)for(let n=0;n<3;n++){let r=(n+t)%2==0;for(let i of[-1,1]){let a=Xa+.9+n*1.8+(r?i*.45:0),o=-Za+.9+t*1.8+(r?0:i*.45);e.box({surface:M.Tatami,color:r?16775646:15462360},a,eo-.011,o,.899,.044,1.798,r?0:F);for(let t of[-1,1])e.box(3557177,a+(r?t*.432:0),eo+.012,o+(r?0:t*.432),.035,.004,1.8,r?0:F)}}e.box(Ka,Qa,eo+.018,0,.17,.036,Za*2);for(let t of[-1,1])e.box(W,Qa+t*.038,eo+.036,0,.014,.004,Za*2)}function io(e,t){for(let t of[-1,1]){for(let n=0;n<6;n++)no(e,Xa+.45+.9*n,t*Za,!0);for(let n of[Xa,Xa+1.8,Xa+3.6,Qa])e.box(W,n,1.92,t*Za,.13,3,.15);for(let n=0;n<2;n++)no(e,Qa+.04*n,t*(Za-.45-n*.9),!1);e.box(13612681,-3.5,3.075,t*Za,5.4,.7,.12),e.box(W,-3.5,2.795,t*Za,5.4,.15,.17),e.box(Ga,-3.5,3.28,t*Za,5.4,.072,.17)}for(let n of[-Za,-3.6,0,3.6,Za])e.box(Ga,Qa,1.96,n,.176,3,.18),e.box(W,Qa,eo+.057,n,.19,.104,.19),t.shade(Qa,n,.45,.42);for(let t of[2.795,3.338])e.box(Ga,Qa,t,0,.22,.145,10.97);e.box(13349260,Qa,3.06,0,.04,.42,Za*2);for(let t=0;t<54;t++){let n=-Za+.1+.2*t;e.box(W,Qa,3.06,n,.075,.46,.024,0,(t%2?1:-1)*.48)}for(let[t,n,r]of[[-3.92,2.58,.92],[4.92,1.26,.42]]){let i=3.235;for(let a=0;a<r/.026;a++)e.box(a%3?12423249:13805153,1.96,i-.026*a,t,.025,.022,n);for(let a=-3;a<=3;a++)e.box(5715752,1.96,i-r/2,t+n*a/7,.03,r,.009);e.rod(N(16772011),[1.96,i-r,t-n/2],[1.96,i-r,t+n/2],.056)}e.box(Ga,1.95,3.29,0,.14,.135,11.64),e.box(W,Qa,3.85,0,.11,.94,10.8);for(let t=0;t<24;t++)e.box(Ga,-3.51,to,(t-11.5)*.45,5.5,.07,.446);for(let t=-3;t<4;t++)e.box(W,-3.49,3.36,1.78*t,5.57,.18,.175);let n=-2.25,r=.35;for(let t of[-1,1]){let i=n+t*2.36;e.box(Ka,i,4.24,0,5.08,.1,11.98,0,0,-t*r),e.box(4343632,i,4.36,0,5.16,.145,12.06,0,0,-t*r);for(let a=-21;a<=21;a++)e.rod({color:5593958,gloss:.15},[n,5.29,a*.28],[n+t*4.87,3.526,a*.28],.081),a%2==0&&e.box(Ga,i,4.135,a*.28,5.12,.145,.117,0,0,-t*r);for(let i=0;i<=16;i++)e.box(3488067,n+t*i*.3,5.296-i*.1095,0,.049,.057,12.03,0,0,-t*r);e.box(W,n+t*4.72,3.31,0,.122,.19,12.05)}e.rod(3356994,[n,5.31,-6.12],[n,5.31,6.12],.151)}function ao(e,t){e.box(W,-5.9,1.07,t,.575,1.14,2.16);for(let n of[.55,1.636])e.box(Ga,-5.9,n,t,.65,.065,2.23);for(let n=0;n<4;n++)for(let r of[-1,1]){let i=.7+n*.253,a=t+r*.535;e.box(Ga,-5.585,i,a,.057,.238,1.05),e.box(Ja,-5.55,i,a,.023,.052,.155),e.ring(Ya,-5.527,i-.023,a,.042,.007,0,F)}}function oo(e){e.box(13743498,Xa,1.95,0,.12,3,10.8);for(let t of[-Za,-2.7,0,2.7,Za])e.box(W,Xa+.114,1.94,t,.14,3.03,.154);e.box(W,Xa+.1,2.969,0,.19,.16,10.86);for(let t of[-3.92,3.92])ao(e,t);e.box(Ga,-5.851,.55,-.55,.67,.152,3.02),e.box(5332295,-6.112,1.996,-.67,.018,1.765,.75),e.plane({surface:M.Print,color:16777215},-6.097,2.04,-.67,.642,1.417,F,0,0,2);for(let t of[1.113,2.874])e.rod(W,[-6.076,t,-1.137],[-6.076,t,-.203],.026);e.lathe({color:6920334,gloss:.77},-5.79,.632,.18,[[.01,0],[.111,0],[.161,.156],[.15,.286],[.08,.376],[.084,.44],[.097,.454],[.082,.46],[.071,.405]]),e.box(W,-6.01,2.31,3.86,.23,.914,.425),e.box(Ja,-5.888,2.126,3.86,.026,.402,.346),e.rod(Ya,[-5.856,2.383,3.86],[-5.856,2.039,3.86],.009),e.disc(Ya,-5.849,2.047,3.86,.081,.018,0,F),e.disc(W,-5.872,2.538,3.86,.291,.1,0,F),e.plane({surface:M.Print,color:16777215},-5.813,2.538,3.86,.541,.541,F,0,0,3),e.rod(Ja,[-5.804,2.538,3.86],[-5.804,2.61,3.958],.011),e.rod(Ja,[-5.804,2.538,3.86],[-5.804,2.621,3.695],.007);let t=A(99);for(let t of[.594,.974,1.345])e.box(Ga,-5.87,t,1.977,.53,.05,1.47);for(let t of[1.26,2.68])e.box(W,-5.87,.987,t,.54,.814,.052);let n=[9517870,3556948,7492923,11773816,3428929];for(let r=0;r<17;r++){let i=.622+r%2*.38,a=.173+t()*.131,o=1.37+Math.floor(r/2)*.077;e.box(n[r%n.length],-5.749,i+a/2,o,.239,a,.071),e.box(15193513,-5.626,i+a*.7,o,.01,.012,.066)}}function so(e,t){let{x:n,z:r}=ta,i=N(12419429,.38);e.disc(i,n,eo+.337,r,.723,.074),e.ring(i,n,eo+.362,r,.711,.016);for(let i of[-1,1])for(let a of[-1,1])e.box(Ga,n+i*.342,eo+.15,r+a*.342,.081,.3,.081),t.shade(n+i*.342,r+a*.342,.152,.152);t.shade(n,r,1.17,1.17,.8);for(let n of ga)if(n.kind===`zabuton`){let{x:r,z:i}=n;t.shade(r,i,.56,.56),e.box(2574181,r,eo+.047,i,.624,.058,.624),e.box(4942216,r,eo+.078,i,.588,.016,.588),e.box(2377054,r,eo+.087,i,.556,.008,.556);for(let t of[-1,1])for(let n of[-1,1])e.rod(14537126,[r+t*.29,eo+.07,i+n*.29],[r+t*.36,eo+.026,i+n*.324],.008,.016)}let a=eo+.375,o={color:5668454,gloss:.68};e.oval(o,n,a+.081,r,.126,.1,.126),e.disc(o,n,a+.162,r,.073,.024),e.oval(o,n,a+.19,r,.021),e.rod(o,[n+.081,a+.082,r],[n+.196,a+.173,r],.049,.024),e.ring(12751688,n,a+.121,r,.117,.012,0,F,Math.PI);for(let t of[-1,1])e.disc(Ga,n+t*.27,a+.009,r+t*.19,.091,.018),e.disc({color:15921114,gloss:.42},n+t*.27,a+.074,r+t*.19,.058,.112),e.ring(2183312,n+t*.27,a+.108,r+t*.19,.059,.005),e.disc(8549418,n+t*.27,a+.131,r+t*.19,.051,.002)}function co(e){let t={color:16769185,glow:2.65};for(let{x:n,y:r,z:i}of ca){let a=.125;e.box(t,n,r,i,.238,.372,.238);for(let t of[-1,1]){e.box(W,n,r+t*.205,i,.306,.039,.306);for(let o of[-1,1])e.box(W,n+t*a,r,i+o*a,.022,.39,.022)}e.box(W,n,r-.256,i,.24,.075,.24),r<eo&&e.box(W,n,.04,i,.28,.081,.28);for(let t of[-.115,.115])e.box(Ga,n,r+t,i,.245,.009,.245)}for(let[n,r,i]of[[ta.x,2.744,ta.z],[-2.84,2.78,3.1]]){e.rod(Ja,[n,r,i],[n,to,i],.011),e.lathe(t,n,r,i,[[.221,-.126],[.354,-.103],[.34,.09],[.187,.161],[0,.164]]);for(let t of[-.11,.09])e.ring(W,n,r+t,i,.346,.018);for(let t=0;t<12;t++){let a=t*P/12;e.box(Ga,n+.35*Math.cos(a),r,i+.35*Math.sin(a),.018,.213,.018)}}}function lo(e,t,n){ro(e,t),so(e,t),co(e);let r=new yn(e.kit);io(r,t),oo(r),n.cast(r.build(n.shell))}function uo(){let[e,t]=Xt(1024,1024),n=A(923);function r(e,n,r,i){t.fillStyle=i,t.beginPath(),t.arc(e,n,r,0,P),t.fill()}function i(e,n,i,a){t.save(),t.translate(e,n),t.rotate(e),t.fillStyle=`#598e64`;for(let e of[-1,1])t.beginPath(),t.ellipse(i,i*.94*e,i*.62,i*.23,.84*e,0,P),t.fill();r(0,0,i,a);for(let e=0;e<5;e++)t.rotate(P/5),t.fillStyle=`#ebf3f4bd`,t.beginPath(),t.moveTo(-.14*i,0),t.lineTo(0,-i*.84),t.lineTo(.14*i,0),t.fill();r(0,0,.17*i,`#ffe791`),t.restore()}t.save(),r(256,256,244,`#be9557`),r(256,256,239,`#fff6dc`),t.clip(),t.strokeStyle=`#cca86587`,t.lineWidth=3;for(let e=-17;e<18;e++)t.beginPath(),t.moveTo(256,518),t.lineTo(256+700*Math.sin(e*.074),518-700*Math.cos(e*.074)),t.stroke();i(173,273,73,`#538acf`),i(271,132,61,`#314f9c`),i(357,259,49,`#5865b9`),t.restore(),t.save(),t.translate(512,0),t.fillStyle=`#fffaed`,t.fillRect(0,0,512,512),t.scale(3,1),t.strokeStyle=`#86a879`,t.lineWidth=3,t.beginPath(),t.moveTo(74,512),t.bezierCurveTo(-70,328,238,288,109,137),t.stroke(),i(42,396,48,`#5e99db`),i(107,282,40,`#345ba0`),i(101,103,34,`#86b8df`),r(85,22,7,`#6b594c`),t.restore(),t.save(),t.translate(0,512),t.fillStyle=`#f8efd7`,t.fillRect(0,0,512,512),t.beginPath(),t.rect(0,0,512,512),t.clip(),t.scale(1,.5),r(340,198,54,`#be5f47`);for(let e=0;e<5;e++){let r=430+e*142,i=t.createLinearGradient(0,r-196,0,r+45);i.addColorStop(0,`rgba(40,58,65,${.34+e*.15})`),i.addColorStop(1,`#f6ecd2`),t.fillStyle=i,t.beginPath(),t.moveTo(0,r+55);for(let i=0;i<518;i+=5)t.lineTo(i,r-150*Math.abs(Math.cos(i*.005+e*2.1))+15*Math.sin(i*.04+e)+n()*14);t.lineTo(512,r+55),t.fill()}t.fillStyle=`#b94839`,t.fillRect(43,109,26,40),t.restore(),t.save(),t.translate(768,768),r(0,0,247,`#fff2d4`),t.fillStyle=`#37281c`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`bold 55px serif`;for(let e=1;e<=60;e++)t.rotate(P/60),t.fillRect(-3,-235,6,e%5?9:18);for(let e=1;e<=12;e++)t.fillText(String(e),Math.sin(e*P/12)*175,-Math.cos(e*P/12)*175);return t.restore(),Zt(e)}var fo=$i.floor,po={color:11713203,gloss:.9},mo={color:5725524,gloss:.6},ho={color:15186022,gloss:.55},go=2180480,_o={color:16774365,gloss:.45};function vo(e,t){return e.kit.keep(new D({uniforms:t.uniforms,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 n, v;
      void main(){
        n = mat3(modelMatrix) * normal;
        v = cameraPosition - (modelMatrix * vec4(position,1.)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 n,v;
      uniform vec3 uPhase;
      void main(){
        vec3 normal = normalize(n);
        vec3 eye = normalize(v);
        vec3 r = reflect(-eye,normal);
        float edge = pow(1. - abs(dot(eye,normal)), 2.);
        float sky = smoothstep(-.26,.18,r.y);
        float white = smoothstep(.93,.998, dot(r,normalize(vec3(1.,.8,-.4)))) +
                      smoothstep(.94,.997, abs(r.x)) * .5;
        vec3 glass = mix(vec3(.47,.42,.35),vec3(.36,.86,1.15), sky);
        glass *= uPhase.x + vec3(1.,.67,.36)*uPhase.y + vec3(.44,.52,.7)*uPhase.z;
        gl_FragColor = vec4(glass + white,clamp(.05 + .78 * edge + .8 * white + sky * .08,0.,.94));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}))}function yo(e,t,n,r,i){let a=.207,o=(o,s,c)=>{let l=new ke;for(let e=-8;e<=8;e++){let t=e*.067;e===-8?l.moveTo(s*Math.sin(t),-s*Math.cos(t)):l.lineTo(s*Math.sin(t),-s*Math.cos(t))}for(let e=8;e>=-8;e--)l.lineTo(o*Math.sin(e*.067),-o*Math.cos(e*.067));l.closePath();let d=new u(l,{depth:.062,bevelEnabled:!1});d.translate(0,0,-.062/2),e.add(d,e.kit.frame(t,n+a,r,i),{color:c,gloss:.11,surface:o===0?M.Melon:M.Solid})};o(0,.182,16724517),o(.182,.195,16772816),o(.195,.203,12504676),o(.203,a,3699e3);for(let o of[-1,1])for(let[s,c]of[[-.041,.131],[.029,.122],[.017,.081],[-.013,.1],[.052,.15],[-.02,.15]]){let l=o*.032;e.oval(3806738,t+s*Math.cos(i)+l*Math.sin(i),n+a-c,r+l*Math.cos(i)-s*Math.sin(i),.0038,.008,.0018,i,0,s*5)}}function bo(e,t,n){let{x:r,z:i}=ra,a=N(11767153,.51);t.shade(r,i,.535,.535,.96),e.lathe(a,r,fo,i,[[0,.004],[.316,.004],[.336,.019],[.359,.057],[.36,.075],[.345,.078],[.335,.04],[.316,.032],[0,.032]]),e.ring(ho,r,fo+.075,i,.353,.004),e.disc(4793883,r,fo+.034,i,.315,.005);let o=r-.109,s=i-.029;e.lathe(_o,o,fo+.037,s,[[0,0],[.097,0],[.128,.007],[.179,.039],[.174,.045],[.113,.019],[0,.015]]),e.ring(go,o,fo+.079,s,.174,.0032),yo(e,o-.078,fo+.054,s+.037,-.41),yo(e,o+.072,fo+.056,s-.06,.53);let c=r+.167,l=i+.055;e.disc(13539932,c,fo+.044,l,.096,.012);let u=new yn(e.kit);u.lathe(16777215,c,fo+.051,l,[[0,0],[.057,0],[.061,.012],[.077,.228],[.075,.231],[.071,.229],[.055,.018],[0,.016]]),e.lathe({color:8663559,surface:M.Tea,gloss:.68},c,fo+.071,l,[[.001,0],[.055,0],[.069,.161],[0,.161]]),e.ring({color:16623655,gloss:.67},c,fo+.229,l,.068,.002),e.ring(po,c,fo+.282,l,.074,.0016),e.ring(po,c,fo+.063,l,.06,.0017);for(let t=0;t<5;t++){let n=t*P/5,r=c+.035*Math.cos(n),i=fo+.232+t%2*.006,a=l+.035*Math.sin(n);e.box({color:t%2?16760175:16770239,gloss:.87},r,i,a,.031,.029,.031,n,n*.6,.23),u.box(16777215,r,i,a,.042,.041,.042,n,n*.6,.23)}let d=A(191);for(let e=0;e<43;e++){let e=d()*P,t=d()*.175+.02,n=.0605+t*.076,r=8e-4+.0025*d();u.oval(16777215,c+n*Math.cos(e),fo+.051+t,l+n*Math.sin(e),r,r*1.38,r)}u.build(n);let f=r+.328,p=i+.402,m=N(16772043);e.rod(m,[f-.263,fo+.016,p+.282],[f,fo+.018,p],.011),e.plane({color:16777215,surface:M.Print},f,fo+.023,p,.355,.332,-.74,-F,0,0);for(let t=-5;t<=5;t++){let n=.74+t*.109;e.rod(14926473,[f-.111,fo+.024,p+.123],[f-.111+.097*Math.sin(n),fo+.0245,p+.123-.097*Math.cos(n)],.0016)}t.shade(f,p,.23,.23)}function xo(e,t){let{x:n,z:r}=oa,i=fo+.004;e.lathe(_o,n,i,r,[[0,0],[.076,0],[.119,.048],[.121,.089],[.109,.123],[.099,.124],[.097,.113],[.106,.063],[0,.046]]),e.ring(go,n,i+.119,r,.108,.003),e.ring(go,n,i+.017,r,.092,.003);for(let t=0;t<18;t++){let a=t*P/18;e.oval(3485478,n+.12*Math.sin(a),i+.071,r+.12*Math.cos(a),.009,.016,.004,a,0,.75)}let o=[];for(let e=0;e<=156;e++){let t=e*P/28,a=.096-e*557e-6;o.push(new g(n+a*Math.cos(t),i+.128,r+a*Math.sin(t)))}e.add(new a(new ce(o),156,.0052,6,!1),new E,2511428),e.oval({color:16735773,glow:3.1},n+.096,i+.128,r,.006),t.shade(n,r,.194,.18)}function So(e,t,n){let r=new re;r.position.set(aa.x,aa.y,aa.z),e.kit.group.add(r);let i=new yn(e.kit);i.lathe(16777215,0,-.354,0,[[.087,0],[.105,.033],[.108,.084],[.103,.124],[.084,.154],[.047,.181],[0,.191]],48),i.build(n,r);let a=new yn(e.kit);a.rod(5984837,[0,0,0],[0,-.426,0],.0025),a.oval(5936822,0,-.163,0,.019),a.oval(5206929,0,-.349,0,.016,.039,.016),a.ring(po,0,-.354,0,.087,.0031),a.ring(7320014,0,-.342,0,.093,.0024);for(let e=0;e<4;e++){let t=e*F,n=-.263+e%2*.039,r=e%2?16742954:15280929;a.oval(r,.107*Math.sin(t),n,.107*Math.cos(t),.026,.016,.003,t,0,.16),a.oval(2169370,.111*Math.sin(t+.138),n+.005,.111*Math.cos(t+.138),.003);for(let e of[-1,1])a.oval(r,.104*Math.sin(t-.339),n-.004+e*.008,.104*Math.cos(t-.339),.017,.007,.003,t-.339,0,-e*.63);a.oval(15071999,.103*Math.sin(t+.56),n+.013,.103*Math.cos(t+.56),.0051)}a.build(t.solid,r);let o=new yn(e.kit);o.rod(4802636,[0,0,0],[0,-.085,0],.0015),o.plane({color:16777215,surface:M.Print},0,-.268,0,.127,.397,0,0,0,1);let s=o.build(t.solid,r);return s.position.y=-.396,e=>{let t=.11+.19*(.5+.5*Math.sin(.89*e))**4;r.rotation.z=.055+t*.24*Math.sin(3.11*e),r.rotation.x=.022*Math.cos(2.63*e),s.rotation.z=-.19+t*Math.sin(3.11*e-1.16),s.rotation.y=-.24+.53*Math.sin(e*1.43),s.rotation.x=.15*Math.cos(2.34*e)}}function Co(e,t,n){let{x:r,z:i}=na,a={color:8634803,gloss:.51},o={color:12379861,gloss:.46},s=fo+.012;n.shade(r,i,.388,.343),e.lathe(a,r,s,i,[[0,0],[.22,0],[.222,.031],[.19,.062],[.074,.084],[.054,.139],[.041,.423],[.033,.45],[0,.45]]),e.ring(po,r,s+.021,i,.22,.004),e.rod(po,[r,s+.408,i],[r,s+.568,i],.023);for(let t=0;t<4;t++)e.box(t?15130556:15037778,r+.128,s+.075,i-.067+t*.044,.057,.021,.034);let c=new re;c.position.set(r,s+.583,i),e.kit.group.add(c);let l=new yn(e.kit);l.disc(a,0,0,-.044,.114,.22,F),l.disc(o,0,0,-.159,.083,.017,F),l.disc(15920863,0,.127,-.118,.014,.042);for(let e of[.078,.119])l.ring(po,0,0,e,.304,.008,0);for(let e of[.107,.178,.241,.286])l.ring(mo,0,0,.184-e*e*.55,e,.0028,0);for(let e=0;e<44;e++){let t=e*P/44,n=Math.cos(t),r=Math.sin(t);l.rod(mo,[.064*n,.064*r,.186],[.259*n,.259*r,.152],.0017),l.rod(mo,[.259*n,.259*r,.152],[.304*n,.304*r,.119],.0017),l.rod(mo,[.304*n,.304*r,.078],[.082*n,.082*r,.002],.0019)}l.disc(po,0,0,.184,.069,.014,F),l.disc(a,0,0,.194,.057,.009,F),l.disc(ho,0,0,.202,.022,.008,F),l.build(t.solid,c);let u=new yn(e.kit),d=new ke;d.moveTo(.017,0),d.bezierCurveTo(.11,-.182,.337,-.031,.237,.086),d.bezierCurveTo(.159,.177,.156,.045,.017,.022);let f=new de(d,16);for(let t=0;t<4;t++)u.add(f,e.kit.m(0,0,0,1,1,1,0,0,t*F),{color:4627350,gloss:.38});let p=u.build(t.solid,c);return p.position.z=.097,e=>{p.rotation.z=-12.7*e,c.rotation.set(-.094,.89+.62*Math.sin(e*.61),0,`YXZ`)}}function wo(e,t,n){let r=vo(e,n);bo(e,t,r),xo(e,t);let i=Co(e,n,t),a=So(e,n,r);for(let n of[-1,1]){let r=$i.edge+.27+n*.079,i=1.02;for(let t of[-.08,.08])e.box(N(),r,.023,i+t,.112,.046,.03);e.box(N(),r,.063,i,.12,.034,.26);for(let t of[-1,1])e.rod(6759715,[r+.049*t,.082,.967],[r,.134,1.082],.012),e.rod(6759715,[r,.134,1.082],[r,.08,1.106],.012);t.shade(r,i,.13,.18)}return e=>{i(e),a(e)}}function To(e,t){let n=e.keep(new D({uniforms:t.uniforms,side:1,depthWrite:!1,vertexShader:`
      varying vec3 dir;
      void main() {
        dir = position;
        gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * position, 1.)).xyww;
      }`,fragmentShader:`
      uniform sampler2D uValley;
      uniform float uTime, uLoaded;
      uniform vec3 uPhase, uEvening;
      varying vec3 dir;

      float hash(vec2 p){
        vec3 a = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        a += dot(a, a.yzx+33.33);
        return fract((a.x + a.y) * a.z);
      }
      float clouds(vec2 p){
        vec2 k = floor(p), f = fract(p);
        f = f*f*(3.-2.*f);
        return mix(mix(hash(k), hash(k+vec2(1,0)), f.x),
                   mix(hash(k+vec2(0,1)),hash(k+1.),f.x), f.y);
      }
      float stars(vec2 p){
        vec2 k = floor(p);
        float s = hash(k);
        float d = length(fract(p) - .22 - .56 * vec2(hash(k+8.),hash(k+12.)));
        return smoothstep(.90, 1., s) * (1. - smoothstep(.005, .066, d)) * (.78 + .22*sin(uTime*1.6+270.*s));
      }
      void main() {
        vec3 d = normalize(dir);
        float h = asin(clamp(d.y,-1.,1.));
        float u = acos(cos(2.*atan(d.z,d.x) + 3.19)) / 3.141593;
        vec2 uv = vec2(u, .21 + h * 1.69);
        // Below the horizon, project the rice paddies onto the ground. They stay still when the camera
        // moves, even from the bird's-eye view, where the spaces between rows are visible.
        uv.y = max(.016,uv.y);
        vec3 land = texture2D(uValley, uv).rgb;
        if (d.y < -.025) {
          vec2 p = cameraPosition.xz - d.xz * ((cameraPosition.y + .1) / d.y);
          vec2 field = p / vec2(30.,14.);
          vec2 fieldUV = 1. - abs(fract(field * .5)*2.-1.);
          vec3 fieldColor = texture2D(uValley, vec2(fieldUV.x,.028 + .11*fieldUV.y)).rgb;
          float edge = min(min(fieldUV.y,1.-fieldUV.y), 2.*min(fieldUV.x,1.-fieldUV.x));
          fieldColor *= .83 + .25*hash(floor(field));
          fieldColor *= .58 + .42*smoothstep(.02,.045,edge);
          land = mix(land, fieldColor, smoothstep(.025,.14,-d.y));
        }
        float fade = smoothstep(.88,1.015,uv.y);
        float sky = smoothstep(.32,.49,land.g) * smoothstep(.59,.86,land.b) * smoothstep(.415,.45,uv.y) + smoothstep(.54,.56,uv.y);
        sky = mix(1., min(1.,sky), uLoaded);
        float cloud = smoothstep(.13,.86,land.r) * (1.-fade);
        vec3 day = mix(land, mix(vec3(.01,.28,.84),vec3(.014,.10,.40),smoothstep(.44,1.2,h)), fade);
        day = mix(vec3(.43,.72,.96), day, uLoaded);
        vec3 dusk = land * vec3(.82,.29,.17) + vec3(.13,.042,.067) * smoothstep(.23,.54,uv.y);
        vec3 night = land * vec3(.075,.084,.17) + vec3(.004,.008,.023);
        if (sky > .001) {
          // Orange light catches the billows from below. The last sliver of sun sinks behind the same mountain.
          vec3 sun = normalize(uEvening + vec3(0., uPhase.x * .7 - uPhase.z * .22, 0.));
          float ds = distance(d,sun);
          vec3 sunset = mix(vec3(1.33,.32,.075),vec3(.39,.077,.21),smoothstep(.115,.35,h));
          sunset = mix(sunset, vec3(.036,.049,.163), smoothstep(.27,.53,h));
          sunset = mix(sunset, mix(vec3(1.3,.56,.20),vec3(.32,.082,.21),smoothstep(.16,.51,h)), cloud);
          sunset += vec3(1.,.58,.18) * (.6 * exp(-ds*3.8) + 1.4 * exp(-ds*20.));
          sunset += vec3(2.,1.82,.84) * (1. - smoothstep(.023,.025,ds));
          dusk = mix(dusk,sunset,sky);

          vec3 dark = mix(vec3(.026,.064,.17),vec3(.002,.004,.024),smoothstep(.09,.5,h));
          dark += vec3(.013,.018,.043) * cloud;
          if (uPhase.z > .001) {
            vec2 p = d.xz / max(.4, .92 + d.y);
            float dust = clouds(p*13.) * .65 + clouds(p*42.) * .35;
            float band = abs(d.x*.55 + d.z*.81 + d.y*.21);
            dark += vec3(.038,.031,.074) * dust * exp(-band*band*22.);
            dark += vec3(.82,.91,1.) * (stars(p*72.) + .7*stars(p*124.)) * (1. - cloud*.65);
            // The moon clears the ridge only after the sun has gone down.
            float moonrise = smoothstep(.32,.94,uPhase.z);
            vec3 moon = normalize(vec3(.627,.034+.19*moonrise,-.779));
            float dm = distance(d, moon);
            dark += vec3(.325,.51,.82) * (.34 * exp(-dm*9.) + .72 * exp(-dm*44.));
            float marble = .87 + .32 * clouds(p * 177.);
            dark += vec3(1.6,1.72,1.81) * marble * (1. - smoothstep(.029,.031,dm));
          }
          night = mix(night, dark, sky);
        }
        // A few warm village windows between the trees at the foot of the hills.
        vec2 row = uv * vec2(270.,132.);
        float windows = step(.23,land.r) * step(.218,uv.y) * step(uv.y,.236) * step(.62,hash(floor(row)));
        night += vec3(1.4,.58,.13) * windows * (1. - smoothstep(.02,.34,length(fract(row)-.5)));
        gl_FragColor = vec4(day*uPhase.x + dusk*uPhase.y + night*uPhase.z, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),r=e.mesh(e.keep(new Se(1,48,24)),n);r.frustumCulled=!1,r.renderOrder=10}var Eo=12.6,Do=[.3,6.9],Oo=27;function ko(e,t){Do.forEach((n,r)=>{let i=n;for(let n=0;n<Oo;n++){let a=n/26,o=Math.max(0,(a-.6)/.4),s=.168-.034*Math.sin(Math.PI*Math.min(1,a/.7))+.03*o,c=Math.min(1,.22+a*3)*(1-.86*o),l=(r?4130:4260)*(1-.075*o*o),u=Math.floor(i*t),d=Math.floor(s*.94*t),f=0;for(let n=0;n<d&&u+n<e.length;n++){let r=n/d;f+=2*Math.PI*l*(1.035-.075*r)/t;let i=Math.min(1,n/(t*.009))*Math.exp(-2.6*r)*Math.min(1,(1-r)*6),a=.84+.16*Math.sin(2*Math.PI*96*n/t);e[u+n]+=c*i*a*(Math.sin(f)+.1*Math.sin(2*f))}i+=s}})}function Ao(e,t){let n=Bi(e,4,e=>{for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1});function r(r,i,a){let o=e.createBiquadFilter();o.type=`bandpass`,o.frequency.value=r,o.Q.value=i;let s=e.createGain();return s.gain.value=0,Vi(e,n,o).playbackRate.value=a,o.connect(s).connect(t),s.gain}let i=r(630,.68,.93),a=r(1740,1.04,.83),o=e.createGain();o.gain.value=0,o.connect(t);for(let[t,r,i]of[[3890,1,89],[5070,1.18,107]]){let a=e.createBiquadFilter();a.type=`bandpass`,a.frequency.value=t,a.Q.value=14;let s=e.createOscillator();s.frequency.value=i;let c=e.createGain();c.gain.value=.35;let l=e.createGain();l.gain.value=.59,s.connect(c).connect(l.gain),s.start(),Vi(e,n,a).playbackRate.value=r,a.connect(l).connect(o)}let s=e.createGain();s.gain.value=0,s.connect(t);let c=e.createDelay(1);c.delayTime.value=.23;let l=e.createGain();l.gain.value=.24,c.connect(l).connect(s);let u=e.createBuffer(1,Math.floor(Eo*e.sampleRate),e.sampleRate);ko(u.getChannelData(0),e.sampleRate);for(let[t,n,r,i]of[[1,1,-.35,0],[.94,.5,.7,4.3],[1.06,.36,-.8,8.8]]){let a=e.createGain();a.gain.value=n;let o=e.createStereoPanner();o.pan.value=r;let l=e.createBufferSource();l.buffer=u,l.loop=!0,l.playbackRate.value=t,l.connect(a).connect(o),o.connect(s),o.connect(c),l.start(0,i)}let d=e.createGain();d.gain.value=0,d.connect(t),Vi(e,Ui(e,4060,.54,31),d);let f=e.createGain();f.gain.value=0,f.connect(t);function p(t,n){for(let[r,i,a]of[[1837,.038,1.56],[1841,.016,1.13],[3572,.012,.52],[4920,.005,.23]]){let o=e.createOscillator(),s=e.createGain();o.frequency.value=r,o.connect(s).connect(f),s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(i*n,t+.004),s.gain.exponentialRampToValueAtTime(1e-5,t+a),o.start(t),o.stop(t+a)}}let m=xa(0),h=0,g=4.7;return(t,n)=>{let r=e.currentTime;if(r<h)return;h=r+.1,xa(Date.now()/1e3,m);let c=t<-.8?.48:1,l=(e,r)=>1/(1+((t-e.x)**2+(n-e.z)**2)/(r*r)),u=.69+.16*Math.sin(r*1.48)+.15*Math.cos(r*2.69);i.setTargetAtTime(c*(.031+.012*Math.sin(r*.84)),r,.24),a.setTargetAtTime(l(ia,1.85)*(.095+.011*Math.sin(3*r)),r,.16),o.gain.setTargetAtTime(c*u*.128*m.x,r,.19),s.gain.setTargetAtTime(c*.034*m.y,r,.19),d.gain.setTargetAtTime(c*(.007*m.y+.021*m.z),r,.34),f.gain.setTargetAtTime(l(aa,4.2),r,.17),r>=g&&(p(r,.73+Math.random()*.26),Math.random()<.45&&p(r+.24,.36),g=r+8+Math.random()*12)}}var jo={id:We,label:`おばあちゃんの家（夏）`,hello:`庭の飛び石をたどって竹垣の先へ。コートで F を押すとバドミントン、縁側や座布団で F を押すと座れます。`,spawn:ua,seats:ga,sound:()=>Gi(Ao),ground:ya,look:()=>Sa(),build(e){let t=new ln,n=new Ta,r=Aa(t,n,uo(),e),i=new yn(t);To(t,r),lo(i,n,r),Ba(i,n,r),Wa(i);let a=wo(i,n,r);ja(t,r),r.cast(i.build(r.solid));let{uTime:o,uPhase:s,uFocus:c}=r.uniforms,l=-1;return{group:t.group,frame(e,t){let n=Date.now();if(t?c.value.set(t.x,t.y,t.z,1):c.value.w=0,o.value+=e,a(o.value),xa(n/1e3,s.value),r.update(),!(Math.abs(n-l)<100))return l=n,Sa(s.value)},dispose:()=>t.dispose()}}},Mo=13.5,No=13,Po={x:0,z:11.6,ry:Math.PI,yaw:Math.PI,pitch:.055},Fo={x:3.2,z:11},Io={bound(e){let t=Math.hypot(e.x,e.z);t>No&&(e.x*=No/t,e.z*=No/t);let n=e.x-Fo.x,r=e.z-Fo.z,i=Math.hypot(n,r);i<.6&&i>1e-4&&(e.x=Fo.x+n/i*.6,e.z=Fo.z+r/i*.6)},height:()=>0};function Lo(e){return{sky:1652052,fog:{color:1652052,near:e?50:26,far:e?110:91},hemi:{sky:12893416,ground:4866136,intensity:1.55},sun:{color:16765608,intensity:1.35}}}var Ro=12,zo=_n(4411754),Bo=_n(8688548),Vo=_n(2765642),Ho=L(12748611,.48),Uo=R(7533039,1.34),Wo=R(16758099,1.61),Go=`
  float radius=length(p.xz);
  float a=atan(p.x,p.z);
  float azimuth=a*12.;
  float torch=length(vec2(sin(azimuth*.5)*2.25,p.y-1.96));
  float rhythm=.96+.075*sin(clock*11.+a*6.)+.045*cos(clock*17.+a*8.);
  vec3 fire=vec3(1.,.31,.058)*rhythm;
  float fromTorch=length(vec2(radius-13.53,torch));
  addLight+=fire*3.15/(.8+sq(fromTorch)*1.24);
  addLight+=vec3(.12,.9,1.6)*halo(p-vec3(3.2,1.36,11.),1.24);
  float horizon=beam(p.y-1.4,6.);
  fill*=.84+.23*horizon;
  if(floorGap<.01&&up>.72&&radius<13.75){
    vec3 grain=tile(p.xz*.41,vec2(.5));
    base*=.72+.92*grain;
    float inlay=smoothstep(.045,.18,base.r-base.b);
    float patina=smoothstep(.017,.08,base.g-base.r);
    base*=1.22;
    shine+=vec3(.72,.43,.14)*inlay*(.53+rim*.24);
    shine+=vec3(.08,.42,.61)*patina*.63;
    // Moonlight in the worn slabs; let the view direction break it up between stones.
    float lobe=pow(max(0.,dot(reflected,normalize(vec3(0.,.21,-1.)))),47.);
    shine+=vec3(.26,.59,1.0)*lobe*(.09+.42*grain.r)*(.42+rim);
    shine+=vec3(.36,.65,.86)*rim*.072;
    shadow*=1.-.63*smoothstep(12.1,13.74,radius);
    // Torchlight stretches along the line from the eye to each brazier.
    vec3 q=p+reflected*(1.96/max(.06,reflected.y));
    float glint=length(q.xz)-13.73;
    float streak=sin(atan(q.x,q.z)*6.)*2.28;
    shine+=fire*beam(radius-13.25,.72)*.11;
    shine+=fire*(.035+grain.r*.25)*beam(glint,3.9)*beam(streak,.21+grain.r*.35);
    shine+=fire*.11*beam(radius-13.2,2.8)*beam(torch,2.5);
    shine+=vec3(.01,.28,.47)*halo(p-vec3(3.2,.44,11.),.96);
  }
  if(gloss>.32){
    float band=.36+.32*sin(9.*reflected.y+1.7)+.21*cos(15.*reflected.y);
    base*=vec3(.96,.74,.56)*(.49+.75*band);
    shine+=vec3(.23,.14,.07)*pow(max(band,0.),3.);
  }
  if(radius>13.2){
    float side=.5+.5*cos(azimuth);
    fill*=.61+.39*side;
    shine+=vec3(.27,.67,.97)*.16*rim;
    addLight+=vec3(.11,.61,.91)*.54*beam(6.3-p.y,1.32)*(1.-side);
  }
`,Ko=`
  if(sceneFocus.w>.5 && length(scenePos.xz)>13.02 && cameraPosition.y<12.
    && length(cameraPosition.xz)>13.1 && distance(cameraPosition.xz,scenePos.xz)<10.)discard;
`;function qo(){let e=new jn({sky:11589375,bounce:6845080,key:13036287,direction:[-.46,.79,-.83],ambient:.83,sun:.85,illuminate:Go,cut:Ko}),{kit:t,model:n}=e;Mn(e,`stars`);let r=e.light.image(new URL(new URL(`astrolabe-OaboYQgX.webp`,import.meta.url).href,``+import.meta.url).href);r.anisotropy=8;let i=t.keep(new Me(13.6,160));i.rotateX(-F),t.mesh(i,t.lambert({map:r})),n.disc(Vo,0,-.63,0,14.17,1.24);for(let[e,t,r]of[[13.41,.005,.032],[13.56,.105,.029],[13.62,.53,.038]])n.ring(Ho,0,t,0,e,r);let a=A(871);for(let e=0;e<96;e++){let t=(e+.5)*P/96;n.box(e%3?zo:Vo,...Dn(t,13.94,.259),.908,.534,.74,t),n.box(e%2?Bo:zo,...Dn(t,13.94,.568),.903,.095,.76,t),n.box(Ho,...Dn(t,13.531,.297),.094,.134,.027,t,0,Math.PI/4)}let o=[];for(let t=0;t<Ro;t++){let r=P*(t+.5)/Ro,[i,,a]=Dn(r,14.85,0),s=t%3==1?6.46:6.02;n.lathe(zo,i,-.6,a,[[1.28,0],[1.28,1.32],[1.12,1.57],[1.12,1.9],[.91,2.2],[.78,s],[1.01,s+.4],[1.07,s+.96],[.73,s+1.08]],12);for(let[e,t,r]of[[.81,1.22,.093],[1.15,1.16,.15],[1.66,.95,.084],[s-.57,.91,.16],[s,.99,.076],[s+.44,1.13,.138]])n.rod(Ho,[i,e,a],[i,e+r,a],t);for(let e=0;e<10;e++){let t=e*P/10;n.rod(Bo,Dn(t,.86,1.81,i,a),Dn(t,.76,s-.55,i,a),.095,.057)}n.box(zo,i,s+.64,a,1.93,.4,1.94,r),n.box(z,i,s+.88,a,1.97,.076,1.98,r),n.rod(Bo,[i,s+.89,a],[i,s+3.6,a],.83,.052),n.oval(Uo,i,s+3.69,a,.081,.197,.081),e.gleam(i,s+3.69,a,1.76,7597823,.62),e.shade(i,a,2.6,2.6,.93);let[c,,l]=Dn(r,13.88,0);n.box(Vo,c,3.47,l,.79,3.06,.142,r);for(let e of[-1,1])n.box(Ho,...Dn(r+.026*e,13.792,3.47),.051,3.06,.053,r);n.box(Ho,...Dn(r,13.78,3.38),.53,.53,.045,r,0,Math.PI/4),n.box(Uo,...Dn(r,13.73,3.38),.269,.269,.068,r,0,Math.PI/4),n.box(Ho,...Dn(r,13.78,3.38),.045,1.95,.029,r),e.gleam(...Dn(r,13.63,3.38),1.28,4974072,.47);let u=r+Math.PI/Ro;if((t+1)%6!=0){let[e,,t]=Dn(u,14.36,0);n.arch(Bo,e,4.66,t,3.79,.71,.86,u),n.arch(Ho,e,4.66,t,3.38,.088,.94,u),n.arch(zo,e,4.66,t,4.18,.16,.93,u);for(let r=-5;r<=5;r++){let i=r*Math.PI/15,a=new g(Math.sin(i)*3.87,Math.cos(i)*3.87,0).applyAxisAngle(new g(0,1,0),u);n.box(r===0?Ho:Vo,e+a.x,4.66+a.y,t+a.z,r===0?.43:.074,.87,1.03,u,0,-i)}n.oval(Uo,e,8.57,t,.2,.43,.21)}let[d,,f]=Dn(P*t/Ro,13.73,0);n.lathe(Vo,d,.36,f,[[.52,0],[.48,.43],[.25,.64],[.19,1.02],[.48,1.22],[.56,1.4],[.1,1.43]],16);for(let[e,t]of[[.84,.47],[1.35,.27],[1.68,.55],[1.77,.53]])n.ring(Ho,d,e,f,t,.037);n.disc(Wo,d,1.78,f,.46,.059),o.push([d,1.78,f]),e.gleam(d,2.14,f,4.4,16739621,.71),e.gleam(d,2.04,f,1.83,16748855,.76)}for(let e=0;e<34;e++){let t=e*P/34+.08,[r,,i]=Dn(t,30+a()*32,0);if(Math.abs(t-Math.PI)<.27)continue;let o=.9+a()*1.63,s=a()*7.5-3.5;n.rod(Vo,[r,-35,i],[r,s,i],o*.44,o),n.rod(zo,[r,s,i],[r,s+.31,i],o*1.09);for(let e=0;e<3;e++){let c=Dn(t+e*P/3,o*.76,s,r,i),l=s+1.9+a()*3.95;n.rod(Bo,c,[c[0],l,c[2]],.43,.31),n.rod(Ho,[c[0],l,c[2]],[c[0],l+.23,c[2]],.45)}}return Jo(e),Yo(e,o),Xo(e),e.dust(290,[0,4,0],[31,8,31],9759743,.83,.27,.035),e.finish()}function Jo(e){let t=e.model;for(let n of[-1,1]){let r=n*5.34,i=-18.6;t.lathe(zo,r,-19,i,[[1.45,0],[1.21,18.8],[1.3,19.2],[.93,19.7],[.86,25.8],[1.12,26.24],[1.02,26.74],[.38,28.4],[.001,30.1]],8);for(let e of[1.2,1.36,5.5,6.78,7.2])t.ring(Ho,r,e,i,1.01,.065);t.rod(Ho,[r,8.1,i],[n*4.4,8.64,i],.11),t.rod(Ho,[r,7.6,i],[n*4.7,8.64,i],.078),t.oval(Uo,r,11.25,i,.13,.44,.13),e.gleam(r,11.3,i,2.7,9830399,.86)}let n=[0,8.74,-18.6],r=e.part(e=>{for(let[t,n]of[[4.06,.047],[4.37,.073],[4.61,.039]])e.ring(z,0,0,0,t,n,0);for(let t=0;t<96;t++){let n=P*t/96,r=t%4?4.215:4.33;e.box(t%8?z:Wo,Math.sin(n)*r,Math.cos(n)*r,0,.036,t%4?.14:.48,.044,0,0,-n),t%8==0&&e.box(Uo,Math.sin(n)*4.83,Math.cos(n)*4.83,0,.187,.187,.18,0,0,Math.PI/4-n)}});r.position.set(...n);let i=e.part(e=>{e.ring(z,0,0,0,4.94,.061,0),e.ring(Uo,0,0,0,5.04,.019,0);for(let t of[0,Math.PI])e.oval(Wo,4.94*Math.cos(t),4.94*Math.sin(t),0,.16)});i.position.set(...n),i.rotation.order=`ZXY`,i.rotation.x=.92,e.animate(e=>{r.rotation.z=e*.019,i.rotation.z=1.19+e*.064})}function Yo(e,n){let r=e.kit.keep(new Oe),i=new t(1,1);r.setIndex(i.index),r.setAttribute(`position`,i.getAttribute(`position`)),r.setAttribute(`uv`,i.getAttribute(`uv`)),r.setAttribute(`root`,new we(new Float32Array(n.flat()),3)),r.instanceCount=n.length;let a=e.kit.keep(new D({transparent:!0,depthWrite:!1,blending:2,uniforms:{clock:e.light.clock,sceneFocus:e.light.focus},vertexShader:`
      uniform vec4 sceneFocus;
      attribute vec3 root;
      varying vec2 st;
      varying float seed;
      void main(){
        vec3 scenePos=root;
        st=uv;
        seed=root.x+root.z*8.;
        vec3 right=vec3(viewMatrix[0][0],0.,viewMatrix[2][0]);
        vec3 p=root+right*position.x*1.28+vec3(0.,uv.y*1.49-.07,0.);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        if(sceneFocus.w>.5 && cameraPosition.y<12. && length(cameraPosition.xz)>13.1
          && distance(cameraPosition.xz,scenePos.xz)<10.)gl_Position=vec4(2.,2.,2.,1.);
      }`,fragmentShader:`
      uniform float clock;
      varying vec2 st;
      varying float seed;
      void main(){
        float t=clock*4.4+seed;
        float y=st.y;
        float x=st.x-.5+.08*y*sin(t+y*7.)-.043*y*cos(t*1.72-y*6.);
        float f=0.;
        for(int i=0;i<6;i++){
          float k=float(i)*1.17;
          float l=.56+.26*sin(k*2.6+t)+.1*sin(t*1.37-k);
          float mid=.24*cos(k)*(1.-.84*y)+y*.062*sin(t*1.33-6.*y+k);
          float width=.157*(1.-min(y/l,1.))+.007;
          f+=exp(-pow(abs((x-mid)/width),1.45))*(1.-smoothstep(l-.3,l,y));
        }
        vec3 flame=mix(vec3(1.42,.058,.005),vec3(1.8,.86,.21),smoothstep(.33,1.9,f));
        gl_FragColor=vec4(flame,min(1.,f*1.44)*smoothstep(.01,.09,y));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),o=e.kit.mesh(r,a);o.frustumCulled=!1}function Xo(e){let t=e.model,{x:n,z:r}=Fo;t.lathe(Vo,n,0,r,[[.575,0],[.575,.18],[.467,.24],[.43,.35],[.333,.48],[.42,.68],[.426,.76],[.25,.82],[0,.82]],8);for(let[e,i]of[[.14,.56],[.26,.46],[.45,.359],[.72,.45],[.79,.4]])t.ring(Ho,n,e,r,i,.026);t.disc(Uo,n,.827,r,.26,.036);for(let e=0;e<4;e++){let i=e*F+.2,a=Dn(i,.33,.52,n,r),o=Dn(i,.48,1.31,n,r);t.rod(z,a,o,.09,.01),t.oval(Uo,...o,.038)}let i=e.part(e=>{e.rod(R(3582654,1.46),[0,0,0],[0,.51,0],.23,.003),e.rod(R(2524833,1.17),[0,0,0],[0,-.39,0],.23,.003);for(let t=0;t<6;t++){let n=Dn(t*P/6,.239,0);e.rod(R(11141119,2.1),[0,.51,0],n,.012),e.rod(Uo,n,[0,-.39,0],.012)}}),a=e.part(e=>{for(let t of[.53,.56])e.ring(z,0,0,0,t,.012,0);for(let t=0;t<8;t++)e.box(t%2?z:Uo,.587*Math.cos(t*P/8),.587*Math.sin(t*P/8),0,.065,.065,.042,0,0,t*P/8+Math.PI/4)});e.animate(e=>{let t=1.48+Math.sin(e*1.19)*.065;i.position.set(n,t,r),i.rotation.y=.63*e,a.position.set(n,t,r),a.rotation.set(0,-1.11+.38*Math.sin(e*.45),e*.27,`YXZ`)}),e.gleam(n,1.5,r,2.7,4780031,.83),e.shade(n,r,1.22,1.01,.95)}var G={x0:-4.2,x1:4.2,z0:-13.6,z1:-8.4,h:.3},K={z:-11,x0:-4.2,x1:4.2,h:4.4,t:.24,door:{x:1.9,w:1.5,h:3.1}},Zo={x0:-1.15,x1:1.15,z0:G.z1,z1:5,h:G.h},Qo={x:0,z:6.2,r:1.75},$o={x0:3.35,x1:5.15,z0:-5.4,z1:3.4,h:.35},es={x0:2.8,x1:3.8,z0:G.z1,z1:G.z1+.4,h:.15},ts={x:2.45,z:[-4.6,-3.6,-2.6,-1.6,-.6,.4,1.4,2.4]},ns={x:4.25,z:[-3.9,-1.2,1.5],len:2.2,spots:[-.68,0,.68]},rs={x0:-7.6,x1:7.6,z0:-13.4,z1:12.6},is={x:-K.door.x,z:-12.4,r:1.6},as={x:0,z:9.12,ry:Math.PI,yaw:Math.PI};function os(e,t){return e>=G.x0&&e<=G.x1&&t>=G.z0&&t<=G.z1?G.h:e>=Zo.x0&&e<=Zo.x1&&t>=Zo.z0&&t<=Zo.z1||Math.hypot(e-Qo.x,t-Qo.z)<=Qo.r?Zo.h:Math.abs(e)>=$o.x0&&Math.abs(e)<=$o.x1&&t>=$o.z0&&t<=$o.z1?$o.h:Math.abs(e)>=es.x0&&Math.abs(e)<=es.x1&&t>es.z0&&t<=es.z1?es.h:0}function ss(){let e=[];for(let t of[-1,1]){let n=t<0?Math.PI/2:-Math.PI/2;for(let r of ts.z)e.push({x:t*(ts.x-.05),z:r,y:.46,ry:n,kind:`chair`});for(let r of ns.z)for(let i of ns.spots)e.push({x:t*(ns.x-.06),z:r+i,y:$o.h+.43,ry:n,kind:`sofa`})}return e}var cs=[[K.x0,-K.door.x-K.door.w/2],[-K.door.x+K.door.w/2,K.door.x-K.door.w/2],[K.door.x+K.door.w/2,K.x1]];function ls(e){e.x=Math.min(rs.x1,Math.max(rs.x0,e.x)),e.z=Math.min(rs.z1,Math.max(rs.z0,e.z));let t=.22,n=K.t/2+t;if(!(Math.abs(e.z-K.z)>=n))for(let[r,i]of cs){if(e.x<=r-t||e.x>=i+t)continue;let a=n-Math.abs(e.z-K.z),o=e.x-(r-t),s=i+t-e.x;a<=o&&a<=s?e.z=e.z<K.z?K.z-n:K.z+n:e.x=o<s?r-t:i+t;return}}G.z1-.5,Qo.x,Qo.z-.15,-K.door.x,K.door.x;var us={bound:ls,height:os};function ds(e){return{sky:1314336,fog:{color:2366004,near:e?50:23,far:e?120:68},hemi:{sky:15657462,ground:6970988,intensity:1.5},sun:{color:16773602,intensity:1.5}}}var fs=R(16764282,1.32),ps=R(16772032,2.4),ms=R(16217973,1.18),hs=L(16703688,.92),gs=L(2168355,.15),_s=I(1520455),vs=I(2101544),ys=I(10231365),bs=I(8656179),xs=L(9196078,.42),Ss=G.h,Cs=`
  vec3 gold=vec3(1.,.51,.16), rose=vec3(1.,.053,.094),azure=vec3(.19,.38,1.);
  float x=abs(p.x);
  float rx=repeatGap(p.z-1.3,4.);
  float stageLight=beam(abs(p.z+10.4),2.7);
  float aisle=beam(x-2.94,1.53);
  float under=beam(x-1.13,.36)*boxMask(vec2(0.,p.z+1.6),vec2(1.,6.9),.45);
  float endRing=beam(length(p.xz-vec2(0.,6.2))-1.75,.29);
  float spot=beam(repeatGap(p.z-.38,3.62),.97)*beam(p.x,.81);
  float gobo=smoothstep(-.75,.3,cos(3.*p.z+clock*.28)+sin(5.*p.x-clock*.37));
  float wallBeam=beam(7.27-x,1.27)*(.42+1.94*beam(rx,.48))*beam(p.y-2.3,2.43);
  float front=beam(p.z+10.53,.74)*beam(p.y-2.13,3.18);
  float back=beam(p.z-12.7,1.1);
  fill*=.44+.31*smoothstep(.0,1.1,p.y);
  direct*=.27+.62*stageLight+.25*aisle;
  addLight+=vec3(1.,.73,.58)*(.37*aisle+.67*front+.6*back+.37*wallBeam);
  addLight+=rose*(wallBeam*.78+front*.24+back*.47)+azure*(.38*stageLight+.49*wallBeam);
  addLight+=gold*2.7*halo(vec3(x-1.96,p.y-3.4,p.z+10.6),.76);
  if(gloss>.35) {
    float band=.75*pow(abs(sin(reflected.y*6.8+reflected.x*1.8)),8.);
    shine=gloss*gold*(.036+.55*band+.21*rim+.06*gobo);
    if(gloss>.89)shine+=vec3(.78,.84,1.)*pow(abs(cos(21.*n.y+clock*.63+7.*p.z)),6.);
  } else shine*=.19;
  if(up>.8 && p.y<.325) {
    float pathLight=1.-smoothstep(.08,.32,x-1.);
    float lead=beam(p.z-(.53+6.67*sin(clock*.23)),1.35);
    if(p.y>.1) {
      if(x<1.18||p.z< -8.36||length(p.xz-vec2(0.,6.2))<1.79) {
        vec3 pearl=vec3(1.,.89,.822);
        vec3 light=vec3(.44,.413,.49)+.36*spot+.21*lead;
        light+=vec3(.12,.077,.04)*beam(x-1.09,.12);
        base=pearl;
        fill=light+vec3(.085,.1,.12)*pathLight;
        direct*=.25;
        addLight*=.12;
        shine=vec3(.14,.08,.036)*rim+.075*vec3(.59,.65,1.)*sin(reflected.x*9.+p.z*.52);
        if(p.z< -11.14)fill*=.32;
      }
    }else {
      vec2 mirror=p.zy+reflected.zy*((7.34-x)/max(.12,abs(reflected.x)));
      float side=beam(repeatGap(mirror.x-1.3,4.),.082+.05*mirror.y)*beam(mirror.y-2.4,1.57);
      float edge=beam(min(repeatGap(x,.85),repeatGap(p.z,.85)),.007);
      base*=1.-.55*edge;
      shine=gold*(under+endRing)*.21+vec3(.23,.29,.58)*.014*gobo;
      shine+=(gold*.36+rose*.32)*side*(.1+rim);
      shine+=rose*.18*(1.-smoothstep(.0,1.8,length(vec2(x-3.76,p.z-4.))));
      shine+=gold*.17*beam(x-4.96,.3)*beam(p.z+8.,4.);
    }
  }
`;function ws(e){let t=e.model;t.box(L(2695729,.13),0,-.081,-.4,rs.x1*2+1.48,.162,rs.z1-rs.z0+1.6);let n=Zo.x1,r=(Zo.z0+Zo.z1)/2,i=Zo.z1-Zo.z0,a=Math.acos(n/Qo.r),o=Qo.z-Math.sin(a)*Qo.r,s=new ke;s.moveTo(-G.x1,-G.z0),s.lineTo(G.x1,-G.z0),s.lineTo(G.x1,-G.z1),s.lineTo(n,-G.z1),s.lineTo(n,-o),s.absarc(0,-Qo.z,Qo.r,a,-Math.PI-a,!0),s.lineTo(-n,-G.z1),s.lineTo(-G.x1,-G.z1),s.closePath();let c=new u(s,{depth:.055,curveSegments:48,bevelEnabled:!1});t.add(c,e.kit.m(0,Ss-.055,0,1,1,1,0,-F),L(16769996,.22)),t.box(gs,0,.112,r,n*2-.085,.253,i),t.box(gs,0,.112,(G.z1+G.z0)/2,G.x1*2-.09,.253,G.z1-G.z0-.09),t.box(ps,0,.192,G.z1-.03,G.x1*2-.2,.032,.028),t.disc(gs,0,.112,Qo.z,Qo.r-.053,.253);for(let[n,r,i,o]of[[.207,Qo.r-.041,.019,ps],[.082,Qo.r-.042,.026,z],[.268,Qo.r+.001,.016,z]]){let s=new C(r,i,5,72,Math.PI+2*a);t.add(s,e.kit.m(0,n,Qo.z,1,1,1,a,F),o)}for(let e of[-1,1]){for(let r of[.072,.188,.266])t.box(r===.188?ps:z,(r>.23?n+.006:n-.029)*e,r,(o+G.z1)/2,.025,.029,o-G.z1);t.box(gs,e*(es.x0+es.x1)/2,es.h/2,(es.z0+es.z1)/2,es.x1-es.x0,es.h,es.z1-es.z0),t.box(fs,e*3.3,es.h-.032,es.z1+.001,.973,.018,.01);for(let n of[1.64,1.715,6.39,6.54]){let r=n<2?3.65:12.3;t.plane(z,e*n,.005,(r-7.54)/2,.019,r+7.54,0,-F)}for(let n of[-5.7,-5.95,4.8,5.035])t.plane(z,e*4.54,.005,n,3.6,.014,0,-F)}for(let e of[2.42,2.51])t.ring(z,0,.004,Qo.z,e,.012,F,0,Math.PI);e.shade(0,Qo.z,2.56,2.56,.96),e.shade(0,r,2.7,10,.98),e.shade(0,-11,7.8,4.52)}function Ts(e){let t=e.model;for(let n of[-1,1]){let r=($o.z0+$o.z1)/2,i=$o.z1-$o.z0;t.box(gs,n*ns.x,$o.h/2,r,$o.x1-$o.x0,$o.h,i);for(let e of[.085,.274])t.box(e<.15?xs:fs,n*($o.x0-.013),e,r,.022,.024,i);e.shade(n*ns.x,r,2.1,i*.89,.83);for(let r of ts.z){let i=n*ts.x;t.soft(ys,i,.402,r,.51,.116,.524,.046),t.soft(z,i,.352,r,.506,.046,.528,.021),t.soft(gs,i,.304,r,.466,.082,.506,.027),t.soft(bs,i+n*.234,.75,r,.11,.636,.535,.047,0,0,-n*.092),t.soft(ys,i+n*.194,.756,r,.106,.54,.474,.05,0,0,-n*.092);for(let e of[-1,1]){t.box(z,i+n*.261,.724,r+e*.266,.038,.613,.028,0,0,-n*.092);for(let n of[-1,1])t.rod(xs,[i+n*.23,0,r+e*.227],[i+n*.155,.314,r+e*.19],.011,.022)}t.box(z,i+n*.262,1.06,r,.093,.023,.49),e.shade(i,r,.69,.54,.93)}for(let e of ns.z){let r=n*ns.x,i=$o.h;t.soft(gs,r,i+.14,e,.663,.28,ns.len,.073),t.box(fs,r-n*.33,i+.133,e,.025,.015,ns.len-.09),t.soft(bs,r+n*.314,i+.636,e,.173,.783,ns.len,.081,0,0,-n*.097);for(let a of ns.spots)t.soft(ys,r-n*.064,i+.35,e+a,.58,.16,.665,.07),t.soft(ys,r+n*.235,i+.684,e+a,.142,.542,.68,.07,0,0,-n*.097);for(let n of[-1,1])t.soft(bs,r,i+.429,e+n*1.063,.705,.4,.11,.053),t.box(z,r,i+.274,e+n*1.115,.686,.039,.015)}}}function Es(e){let n=e.model,r=e.kit,i=r.lambert({map:e.light.image(new URL(new URL(`brocade-DM-TXcCv.webp`,import.meta.url).href,``+import.meta.url).href),color:14730689,side:2}),a=[],o=new je,s=(e,t,i,s,c,l,u)=>{let d=r.frame(e,t,i,s);a.push(d.clone().multiply(r.m(0,0,.016,u?-c:c,l,1)));for(let[e,t,i]of[[.205,-.055,xs],[.154,-.032,gs],[.037,-.008,z]])n.add(o,d.clone().multiply(r.m(0,0,t,c+e,l+e,.035)),i)};n.box(vs,0,4.116,-14.114,16.4,8.26,.13),n.box(_s,0,4.116,13.39,16.4,8.26,.13),n.box(gs,0,8.18,-.37,16.34,.13,27.55);for(let t of[-1,1]){let r=t*8,i=-t*F;n.box(_s,r,4.061,-.38,.125,8.18,27.48);for(let a of[-10.7,-6.7,-2.7,1.3,5.3,9.3]){let o=Math.abs(a)<4?bs:ys,c=t*7.68;if(Math.abs(a)<4||a===9.3){let e=t*7.62;n.box(_s,c,2.38,a,.064,4.76,1.97);for(let t=-6;t<=6;t++){let r=t*.074,i=2.131-.102*Math.abs(t);n.rod(t%2==0?z:xs,[e,1.37,a],[e,1.37+i*Math.cos(r),a+i*Math.sin(r)],.011)}for(let t of[.166,.284,.723])n.ring(z,e,1.37,a,t,.015,0,F);n.oval(fs,e,1.37,a,.064,.119,.119);for(let t of[-.94,.94])n.box(z,e,2.299,a+t,.064,4.592,.019)}else s(c,2.527,a,i,1.96,4.28,t>0);for(let[e,t,r]of[[1.08,.122,z],[1.38,.045,fs],[1.569,.146,xs],[1.75,.037,z]]){n.arch(r,c,3.98,a,e,t,.146,i);for(let i of[-1,1])n.box(r,c,1.96,a+e*i,.146,4.04,t)}for(let e=0;e<13;e++){let i=4.86+Math.sin(e/12*Math.PI)*1.91;n.box(e%2==0?xs:z,r-.16*t,(i+5.02)/2,a+(e-6)*.22,.075,Math.max(.04,i-5.02),.056)}for(let e=0;e<16;e++){let r=e/16,i=(e+1)/16,s=e=>[t*7.312,6.51-.85*Math.sin(Math.PI*e),a-2+e*4];n.rod(o,s(r),s(i),.187);let c=s(r);n.rod(z,[c[0],c[1]-.178,c[2]],[c[0],c[1]-.41,c[2]],.009),n.box(fs,c[0],c[1]-.431,c[2],.037,.081,.038,0,0,.35)}let l=a+2;n.box(gs,t*7.678,3.42,l,.462,6.84,.392);for(let e of[.213,3.52,5.04,6.67])n.box(z,t*7.665,e,l,.54,.063,.496);for(let e of[-1,1])n.box(z,t*7.445,3.44,l+e*.15,.078,6.84,.04);n.box(fs,t*7.356,2.53,l,.102,2.16,.073),n.oval(ps,t*7.284,3.13,l,.153,.465,.153),e.gleam(t*7.15,3.11,l,2.92,16146781,.84),e.gleam(t*7.45,.49,a,2.17,16141634,.6),e.shade(c,a,1.21,3.21,.87)}for(let[e,r,i]of[[.14,.15,xs],[.295,.039,fs],[6.74,.125,z],[6.98,.058,ms],[7.38,.218,xs]])n.box(i,t*7.35,e,-.35,.18,r,27.32);for(let e of[1.91,5.755]){if(e>4)s(t*e,2.894,13.095,Math.PI,2.602,5.55,t>0);else{for(let r=-6;r<=6;r++){let i=4.19+1.37*Math.cos(r*.235);n.box(r%2?_s:gs,t*e+r*.213,i/2,13.146,.208,i,.116),n.box(z,t*e+r*.213,i/2,13.063,.016,i,.068)}n.ring(z,t*e,2.68,13.006,.84,.033,0),n.ring(fs,t*e,2.68,13.006,.779,.019,0),n.oval(ps,t*e,2.68,13.006,.13,.389,.101)}for(let r of[-1,1])n.box(z,t*e+r*1.56,3.8,13.06,.043,7.6,.097);n.arch(fs,t*e,5.506,13.055,1.57,.047,.103)}for(let r of[0,1,2]){let i=t*r*3.83;if(!(!i&&t<0)){n.box(gs,i,3.643,13.081,.334,7.286,.312),n.box(fs,i,2.592,12.869,.078,4.66,.063);for(let e of[-1,1])n.box(z,i+e*.149,3.646,12.898,.058,7.293,.075);e.gleam(i,2.47,12.736,2.43,16742715,.62)}}s(t*5.68,3.016,-13.847,0,2.584,5.688,t<0);for(let e of[1.3,3.28,3.55])n.box(z,t*e,2.391,-13.882,.047,4.78,.137);s(t*3.438,2.364,-10.796,0,1.262,3.68,t<0);for(let e of[-1,1])n.box(z,3.427*t+e*.69,2.501,-10.752,.042,4.43,.074);for(let e=0;e<27;e++){let r=t*(.06+e*.134);n.box(e%2==0?bs:I(5313832),r,2.5,-13.987,.16,5,.084,e%2?.57:-.57)}}let c=r.keep(new ve(r.keep(new t),i,a.length));a.forEach((e,t)=>c.setMatrixAt(t,e)),e.group.add(c)}function Ds(e){let t=e.model,n=K.z,{door:r}=K;for(let[e,r]of cs)t.box(_s,(e+r)/2,Ss+2.198,n,r-e,4.396,K.t);for(let i of[-1,1]){let a=r.x*i,o=r.h;t.box(_s,a,Ss+o+.649,n,r.w,1.298,K.t);for(let[e,i,o]of[[0,.147,xs],[.018,.035,ps],[.146,.041,z]]){let s=r.w/2+i/2+e;t.arch(o,a,3.24,n+.196,s,i,.13);for(let e of[-1,1])t.box(o,a+s*e,(Ss+3.24)/2,n+.196,i,3.24-Ss,.13)}for(let e of[1.011,2.795,4.154]){t.box(fs,i*e,2.558,n-.143,.032,4.418,.023),t.box(z,i*e,2.558,n+.196,.051,4.418,.098);for(let r of[.49,2.968,4.661])t.box(xs,i*e,r,n+.193,.154,.127,.192)}e.gleam(a,3.475,n+.25,1.958,16760164,.49);for(let e=0;e<6;e++){let r=i*(4.08-.245*e),a=4.79+e*.286;t.box(_s,r,a/2,n-.032,.249,a,.146),t.box(z,r,a-.043,n+.066,.236,.062,.047),t.box(e%2==0?fs:z,r,(a+4.716)/2,n+.063,.039,a-4.71,.067)}}for(let e of[-.891,-.794,.794,.891])t.box(z,e,2.164,n+.154,.025,3.68,.071);for(let e=-5;e<=5;e++){let r=2.85-Math.abs(e)*.151;t.box(e%2?gs:xs,e*.133,Ss+r/2,n+.129,.078,r,.059)}let i=new Me(3.09,64,.476,Math.PI-.952);t.add(i,e.kit.frame(0,3.256,n+.058,0),_s);for(let[e,r,i]of[[3.013,.129,xs],[2.814,.043,Tn],[2.693,.035,z],[2.034,.051,z],[1.891,.081,xs]])t.arch(i,0,3.256,n+.19,e,r,.071,0,.144,Math.PI-.288);for(let e=-19;e<=19;e++){let r=e*.0724,i=e=>[Math.sin(r)*e,3.256+Math.cos(r)*e,n+.215];t.rod(e%4==0?fs:z,i(1.067),i(e%2==0?2.576:2.326),e%2==0?.019:.011),e%2==0&&t.box(ps,...i(2.573),.086,.16,.046,0,0,-r)}for(let[e,r,i]of[[1.011,.06,z],[.887,.022,ps],[.688,.025,z]])t.ring(i,0,3.241,n+.257,e,r,0);let a=e.part(e=>{for(let t=0;t<12;t++){let n=t*P/12;e.oval(t%2?fs:ms,.373*Math.sin(n),.373*Math.cos(n),0,.092,.291,.049,.28,0,-n)}e.disc(ps,0,0,.061,.143,.074,F)});a.position.set(0,3.241,n+.279),e.animate(e=>{a.rotation.z=e*.042}),e.gleam(0,3.24,n+.48,2.63,16751689,.61);let o=e.part(t=>{for(let n=0;n<4;n++){let r=new C(.509,.028,6,23,1.42);t.add(r,e.kit.m(0,0,0,1,1,1,F*n,F),ps)}});o.position.set(is.x,Ss+.024,is.z),e.gleam(is.x,Ss+.11,is.z,2.255,16757333,.86),e.animate(e=>{o.rotation.y=.5*e,o.scale.setScalar(.93+.08*Math.sin(2.2*e))})}function Os(e){let t=e.model,n=new m,r=A(2738),i=(i,a,o,s,c,l,u)=>{t.ring(z,i,a,o,s,.036),t.ring(ps,i,a-.066,o,s,.012);for(let d=0;d<l;d++){let f=d/l*P+u,p=c*(.68+.27*Math.sin(f*4)+.118*r()),m=i+s*Math.cos(f),h=o+s*Math.sin(f);t.box(z,m,a-p/2,h,.009,p,.009),t.add(n,e.kit.m(m,a-.062-p,h,.054,.21,.054,f),hs),t.add(n,e.kit.m(m,a-p*.62,h,.056,.087,.056,f),d%5==0?ps:hs),d%6==0&&e.gleam(m,a-p+.027,h,.73,16765091,.41)}};for(let n of[-1,1]){for(let r of[-8.3,-2.7,3.6,8.12]){let a=n*4.95,o=5.336+.444*Math.cos(r*.96);i(a,o,r,.691,.978,32,0),i(a,o-.319,r,.46,1.123,21,.32),t.disc(xs,a,o+.33,r,.066,5.41);for(let e of[-1,1])t.rod(z,[a+e*.69,o,r],[a,7.69,r],.017);t.oval(ps,a,o-.52,r,.198,.362,.198),e.gleam(a,o-.74,r,3.16,16758627,.61)}t.box(gs,n*2.32,6.47,-.56,.144,.186,19.15),t.box(z,n*2.32,6.373,-.56,.139,.026,19.19)}for(let e of[-7.7,-2.1,3.6,9.2])t.arch(gs,0,1.719,e,6.35,.24,.282,0,.542,Math.PI-1.084),t.arch(fs,0,1.719,e,6.194,.031,.27,0,.542,Math.PI-1.084);for(let n=0;n<3;n++){let r=-6.6+n*6.24;i(0,7.06,r,1.664,1.286,63,n),i(0,6.65,r,1.34,1.381,49,n),i(0,6.36,r,.91,1.492,36,n),t.disc(gs,0,7.331,r,.175,1.32),t.disc(ps,0,6.993,r,1.668,.026),e.gleam(0,5.312,r,4.27,16757865,.43)}}function ks(e){let t=e.model,n=e.kit,r=n.keep(new b(.8,.074,1,22,1,!0));r.translate(0,.5,0);let i=n.keep(new D({depthWrite:!1,transparent:!0,blending:2,vertexShader:`
      varying float strength;
      void main(){
        vec4 eye=modelViewMatrix*instanceMatrix*vec4(position,1.);
        vec3 n=mat3(modelViewMatrix*instanceMatrix)*vec3(normal.x,0.,normal.z);
        strength=pow(abs(dot(normalize(n),normalize(-eye.xyz))),2.4)
           *(.056+.29*pow(max(0.,1.-uv.y),6.))*smoothstep(.82,2.6,-eye.z);
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying float strength;
      void main(){
        gl_FragColor=vec4(1.,.794,.567,strength);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),a=[-8.99,-6.86,-3.24,.38,4,6.29,6.29].map((n,r)=>{let i=r%2==0?2.32:-2.32,a=new g(i,6.022,n-.392);return t.box(gs,i,6.269,n-.392,.273,.48,.332),t.rod(xs,[i,6.158,n-.392],[i,6.053,n-.392],.158),t.disc(ps,i,6.025,n-.392,.149,.052),e.gleam(i,5.957,n-.392,1.62,16765355,.87),{src:a,z:n}}),o=n.keep(new ve(r,i,a.length));o.frustumCulled=!1,o.renderOrder=2,e.group.add(o);let s=new g,c=new _e,l=new g(0,1,0),u=new g,d=new E;e.animate(e=>{a.forEach(({src:t,z:n},r)=>{s.set(.276*Math.cos(e*.527+r),Ss,n+(r>0&&r<5?.313*Math.cos(e*.7+r):0)).sub(t),u.set(1,s.length(),1),c.setFromUnitVectors(l,s.normalize()),o.setMatrixAt(r,d.compose(t,c,u))}),o.instanceMatrix.needsUpdate=!0})}function As(){let e=new jn({room:[7.73,12.71,8.07,.53],sky:14016511,bounce:12417424,key:16771798,direction:[-.22,1,.43],sun:.46,ambient:.59,illuminate:Cs,cut:`
      if(sceneFocus.w>.5){
        if(cameraPosition.y>7.1&&scenePos.y>3.73)discard;
        if(scenePos.y>.38&&scenePos.y<1.5&&abs(scenePos.x)>1.96&&abs(scenePos.x)<4.88&&abs(scenePos.z+1.)<4.34) {
          vec3 axis=sceneFocus.xyz-cameraPosition;
          vec3 delta=scenePos-cameraPosition;
          float t=dot(delta,axis)/max(.01,dot(axis,axis));
          if(t>0.&&t<.76&&length(delta-axis*t)<1.36)discard;
        }
        if(cameraPosition.z>12.72&&scenePos.z>12.66&&scenePos.y>.06)discard;
        if(cameraPosition.z< -13.41&&scenePos.z< -13.76&&scenePos.y>.31)discard;
        if(abs(scenePos.z+11.)<.57&&scenePos.y>.334&&abs(scenePos.x)<4.36
          &&(cameraPosition.z+11.)*(sceneFocus.z+11.)<.0)discard;
      }`});return ws(e),Ts(e),Es(e),Ds(e),Os(e),ks(e),e.dust(188,[0,3.68,-1],[12.48,5.83,23.2],16764296,.86,.31,.034),e.finish()}var js=`gym-store`,q={x0:-5,x1:5,z0:-4,z1:4,h:3.2},Ms={x:3.2,z:q.z1,w:1.4,h:2.2},Ns={l:1.8,w:.9,t:.05},Ps={z0:-3.95,z1:-3.95+Ns.l},Fs={x0:-4.95,x1:-4.95+Ns.w,n:8},Is={x0:Fs.x1,x1:Fs.x1+.62},Ls={x0:Is.x1,x1:Is.x1+Ns.w,n:7},Rs={x:-1.6,z:.6,l:2.1,w:1.4,t:.12},zs={x:1.5,z:-.8,w:.84,l:1.06},Bs=[.2,.115,.115,.115,.115,.115,.115,.2],Vs=.013,Hs=(e,t,n,r)=>({x0:e-n/2,x1:e+n/2,z0:t-r/2,z1:t+r/2}),Us=Hs(0,-3.55,3.2,.36),Ws={x0:2.5,x1:4.95,z0:-3.95,z1:-3.45},Gs=Hs(4.35,-2.2,.9,.62),Ks=Hs(3.05,-.8,.62,1),qs=Hs(4.55,.7,.5,.9),Js=Hs(4.4,1.72,.5,.55),Ys=Hs(-4.35,1.9,1,1),Xs=Hs(-.2,3.55,1.1,.5),Zs=Hs(-4.4,3.35,.5,.7),Qs=[{x0:Fs.x0,x1:Fs.x1,z0:Ps.z0,z1:Ps.z1},{x0:Ls.x0,x1:Ls.x1,z0:Ps.z0,z1:Ps.z1},Hs(zs.x,zs.z,zs.w,zs.l),Us,Ws,Gs,Ks,qs,Js,Ys,Xs,Zs],$s=.22,ec=(e,t,n)=>Math.min(n,Math.max(t,e));function tc(e,t){let n=t.x0-$s,r=t.x1+$s,i=t.z0-$s,a=t.z1+$s;if(e.x<=n||e.x>=r||e.z<=i||e.z>=a)return;let o=[e.x-n,r-e.x,e.z-i,a-e.z],s=o.indexOf(Math.min(...o));s===0?e.x=n:s===1?e.x=r:e.z=s===2?i:a}var nc=(e,t)=>Math.abs(e-Rs.x)<Rs.w/2&&Math.abs(t-Rs.z)<Rs.l/2,rc={bound(e){e.x=ec(e.x,q.x0+.3,q.x1-.3),e.z=ec(e.z,q.z0+.3,q.z1-.3);for(let t of Qs)tc(e,t)},height:(e,t)=>nc(e,t)?Rs.t:0},ic={x:Ms.x-.35,z:q.z1-2.2,ry:Math.PI+.61,yaw:Math.PI+.61,pitch:.16},ac=[{x:kt.x,z:kt.z+.4,r:.75,to:js,arrive:ic}],oc=[{x:Ms.x,z:q.z1-.4,r:.65,to:`gym`,arrive:{x:kt.x,z:kt.z+1.6,ry:0,yaw:0}}],sc=[{x:Rs.x-.34,z:Rs.z+.25,y:Rs.t,ry:0,kind:`mat`},{x:Rs.x+.34,z:Rs.z+.25,y:Rs.t,ry:0,kind:`mat`},{x:(Is.x0+Is.x1)/2,z:Ps.z1-.55,y:0,ry:0,kind:`mat-gap`},{x:zs.x,z:zs.z-.05,y:0,ry:0,kind:`tobibako`}];function cc(e){return{sky:1974050,fog:{color:12169892,near:e?40:14,far:e?100:40},hemi:{sky:16248800,ground:7234130,intensity:1.35},sun:{color:16773336,intensity:.95}}}function lc(){let e=q.x1-q.x0,t=q.z1-q.z0,[n,r]=Xt(e*48,t*48),i=A(19),a=5.76;for(let e=0;e<n.height;e+=a){let t=-i()*3*48;for(;t<n.width;){let n=(1.4+i()*2.2)*48,o=.82+i()*.14;r.fillStyle=`rgb(${Math.round(186*o)},${Math.round(148*o)},${Math.round(104*o)})`,r.fillRect(t,e,n,a),r.fillStyle=`rgba(60,40,20,0.4)`,r.fillRect(t,e,1,a),t+=n}r.fillStyle=`rgba(60,40,20,0.3)`,r.fillRect(0,e,n.width,1)}for(let e=0;e<1600;e++)r.fillStyle=i()>.5?`rgba(235,228,214,0.08)`:`rgba(40,30,20,0.08)`,r.fillRect(i()*n.width,i()*n.height,2,2);return Zt(n)}function uc(){let[e,t]=Xt(256,128);t.fillStyle=`#d4662a`,t.fillRect(0,0,256,128);let n=A(5);for(let e=0;e<1400;e++)t.fillStyle=n()>.5?`rgba(255,200,150,0.12)`:`rgba(60,20,0,0.12)`,t.fillRect(n()*256,n()*128,1.5,1.5);t.strokeStyle=`#1d1410`,t.lineWidth=3,t.beginPath(),t.moveTo(0,64),t.lineTo(256,64);for(let e of[64,192])t.moveTo(e,0),t.lineTo(e,128);t.stroke();for(let e of[0,128,256])t.beginPath(),t.ellipse(e,64,34,64,0,0,Math.PI*2),t.stroke();return Zt(e)}function dc(e,t,n,r){let i=e.keep(new Se(t,18,12)),a=new ve(i,n,r.length),o=new E,s=new _e,c=new Ie,l=new g,u=new g(1,1,1);r.forEach(([e,t,n],r)=>{c.set(r*1.3,r*2.1,r*.7),a.setMatrixAt(r,o.compose(l.set(e,t,n),s.setFromEuler(c),u))}),a.instanceMatrix.needsUpdate=!0,a.computeBoundingSphere(),e.keep(a),e.group.add(a)}function fc(e,t,n,r,i,a,o,s){let c=e.frame(t,n-Ns.t/2,r,i);e.add(a,e.m(0,0,0,Ns.w,Ns.t,Ns.l),c);for(let t of[-1,1])e.add(o,e.m(t*(Ns.w/2-.006),Ns.t/2-.004,0,.018,.01,Ns.l+.006),c),e.add(o,e.m(0,Ns.t/2-.004,t*(Ns.l/2-.006),Ns.w+.006,.01,.018),c);for(let t of[-1,1])for(let n of[-.28,.28])e.add(s,e.m(t*(Ns.w/2+.008),-.002,n*Ns.l,.012,.03,.16),c)}function pc(e,t,n,r,i){let a=A(r),o=(t.x0+t.x1)/2,s=(Ps.z0+Ps.z1)/2;for(let t=0;t<n;t++){let r=t===n-1?2:1;fc(e,o+(a()-.5)*.04*r,Ns.t*(t+1),s+(a()-.5)*.05*r,(a()-.5)*.03*r,i.body[t%i.body.length],i.piping,i.handle)}}function mc(e,t){let n=e.lambert({color:14200954}),r=e.lambert({color:12159573}),i=e.lambert({color:4864554}),a=e.lambert({map:e.keep(en(`#f1eee6`,128,128,41))}),o=e.lambert({color:7028004}),s=.022,c=.003,l=(e,t,n,r,i)=>{let a=[];if(!r)a.push([-e/2,e/2,t,n]);else{let o=(t+n)/2-r.h/2,s=o+r.h,c=r.w/2;a.push([-e/2,-c,t,n],[c,e/2,t,n],[-c,c,t,o],[-c,c,s,n]);for(let e of[-1,1])i(e*(c-.012),o+.006,.024,.012,!1),i(e*(c-.012),s-.006,.024,.012,!1)}for(let[e,t,n,r]of a)i((e+t)/2,(n+r)/2,t-e,r-n,!1),i((e+t)/2,(n+r)/2,t-e,r-n,!0)},u=0;Bs.forEach((d,f)=>{let p=zs.w-f*.04,m=zs.l-f*.03,h=u+(f?Vs:0),g=f===Bs.length-1,_=u+d-(g?.07:0);for(let a of[-1,1])l(m,h,_,null,(r,o,l,u,d)=>{let f=d?a*(p/2-s-c/2):a*(p/2-s/2);e.add(d?i:n,e.m(f,o,r,d?c:s,u,d?l-s*2:l),t)}),e.add(r,e.m(a*(p/2-s/2),_-.004,0,.024,.008,m+.002),t);let v=f>=3&&f<=6?{w:.17,h:.052}:null;for(let a of[-1,1])l(p-s*2,h,_,v,(r,o,l,u,d)=>{let f=d?a*(m/2-s-c/2):a*(m/2-s/2);e.add(d?i:n,e.m(r,o,f,l,u,d?c:s),t)}),e.add(r,e.m(0,_-.004,a*(m/2-s/2),p,.008,.024),t);g&&(e.add(o,e.m(0,_+.012,0,p+.006,.024,m+.006),t),e.add(a,e.m(0,_+.045,0,p-.01,.05,m-.01),t),e.add(i,e.m(0,_-.002,0,p-s*2,c,m-s*2),t)),u+=d})}function hc(){let e=new ln,n=q.x1-q.x0,r=q.z1-q.z0,a=e.keep(new t(n,r));a.rotateX(-Math.PI/2),e.mesh(a,e.lambert({map:e.keep(lc())})).position.set((q.x0+q.x1)/2,0,(q.z0+q.z1)/2);let o=t=>{let[n]=$t(t,q.h,!1,1);return e.lambert({map:e.keep(n)})},s=o(r),c=e.lambert({map:e.keep(en(`#a6a49e`,128,128,23,32))});e.room(q,[s,s,c,o(n),o(n)]);let l=e.keep(new y({color:15988208})),u=e.lambert({color:14606300});e.add(u,e.m(.5,q.h-.04,0,1.3,.06,.22)),e.add(l,e.m(.5,q.h-.08,0,1.2,.03,.06));let d=e.keep(new y({color:15266294})),f=e.lambert({color:7173500}),m=.2;e.add(d,e.m(q.x0+.02,2.55,m,.02,.5,1)),e.add(f,e.m(q.x0+.03,2.55,m,.02,.04,1.04)),e.add(f,e.m(q.x0+.03,2.55,m,.02,.54,.04));let h=e.keep(new y({color:16773590,transparent:!0,opacity:.07,depthWrite:!1,blending:2,side:2})),g=e.keep(new je(.5,3.4,1)),_=e.mesh(g,h);_.position.set(q.x0+1.2,1.25,m),_.rotation.z=.62,_.renderOrder=2;let v={body:[e.lambert({color:3107946}),e.lambert({color:3496063}),e.lambert({color:3107946}),e.lambert({color:2908784})],piping:e.lambert({color:2046538}),handle:e.lambert({color:1712680})};pc(e,Fs,Fs.n,11,v),pc(e,Ls,Ls.n,17,v);{let t=e.lambert({color:2839972}),n=e.lambert({color:15330544}),r=Rs;e.add(t,e.m(r.x,r.t/2,r.z,r.w,r.t,r.l));for(let t of[-1,1])e.add(n,e.m(r.x+t*(r.w/2-.004),r.t-.005,r.z,.016,.012,r.l+.008)),e.add(n,e.m(r.x,r.t-.005,r.z+t*(r.l/2-.004),r.w+.008,.012,.016));e.add(n,e.m(r.x,r.t,r.z,r.w-.03,.004,.015));for(let t of[-1,1])e.add(v.handle,e.m(r.x+t*(r.w/2+.008),r.t*.5,r.z,.012,.04,.22))}mc(e,e.frame(zs.x,0,zs.z,0));{let t=e.frame((Ks.x0+Ks.x1)/2,0,(Ks.z0+Ks.z1)/2,0),n=e.lambert({color:13213802}),r=e.lambert({color:3815994}),i=Ks.z1-Ks.z0,a=Ks.x1-Ks.x0,o=Math.atan2(.17,i);e.add(n,e.m(0,.1,0,a,.03,i/Math.cos(o),0,o),t),e.add(r,e.m(0,.118,0,a-.06,.004,i/Math.cos(o)-.06,0,o),t),e.add(n,e.m(0,.09,-i/2+.04,a,.18,.06),t),e.add(n,e.m(0,.012,0,a,.024,i),t)}{let t=e.lambert({color:13147234}),n=e.lambert({color:4869973}),r=(Us.x0+Us.x1)/2,i=(Us.z0+Us.z1)/2;e.add(t,e.m(r,.31,i,Us.x1-Us.x0,.1,.1));for(let t of[-1,1]){let a=r+t*1.2;e.add(n,e.m(a,.13,i,.06,.26,.06)),e.add(n,e.m(a,.02,i,.08,.04,Us.z1-Us.z0))}}let x=e.lambert({color:8226704});{let t=Ws,n=[.08,.7,1.32,1.9];for(let n of[t.x0+.03,t.x1-.03])for(let r of[t.z0+.03,t.z1-.03])e.add(x,e.m(n,.98,r,.035,1.96,.035));for(let r of n)e.add(x,e.m((t.x0+t.x1)/2,r,(t.z0+t.z1)/2,t.x1-t.x0,.02,t.z1-t.z0));let r=e.lambert({color:11832668}),i=e.lambert({color:14206880}),a=e.lambert({map:e.keep(rn(128,64,`#efe9da`,(e,t,n)=>{e.fillStyle=`#2a2a2a`,e.font=`bold 30px ${j}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`ビブス`,t/2,n/2)}))});for(let[t,n,a,o]of[[2.85,.09,.5,.36],[3.45,.09,.5,.3],[4.4,.71,.55,.34],[3,1.33,.48,.3]])e.add(r,e.m(t,n+o/2,-3.7,a,o,.4)),e.add(i,e.m(t,n+o+.001,-3.7,a,.003,.06));e.add(a,e.m(2.85,.27,-3.497,.24,.12,.003)),fn(e,[[3,.83,-3.7],[3.25,.83,-3.62],[3.55,.83,-3.75],[3.95,1.45,-3.7]])}{let t=e.keep(new i(.1,.26,16,1,!0)),n=e.keep(new p({color:15231274,side:2})),r=[];for(let e=0;e<5;e++)r.push([4.25,1.33+.14+e*.035,-3.7]);for(let e=0;e<4;e++)r.push([4.62,1.33+.14+e*.035,-3.66]);for(let e=0;e<3;e++)r.push([4.55,.13+e*.035,1.55]);r.push([4.2,.13,1.9]);let a=new ve(t,n,r.length),o=new E;r.forEach(([e,t,n],r)=>a.setMatrixAt(r,o.makeTranslation(e,t,n))),a.instanceMatrix.needsUpdate=!0,a.computeBoundingSphere(),e.keep(a),e.group.add(a)}{let t=e.lambert({color:10134442}),n=e.lambert({color:2764081}),r=(Gs.x0+Gs.x1)/2,i=(Gs.z0+Gs.z1)/2;for(let[a,o]of[[-.42,-.28],[.42,-.28],[-.42,.28],[.42,.28]])e.add(t,e.m(r+a,.5,i+o,.025,.86,.025)),e.add(n,e.m(r+a,.04,i+o,.07,.07,.07));for(let n of[.22,.92])e.add(t,e.m(r,n,i-.28,.86,.02,.02)),e.add(t,e.m(r,n,i+.28,.86,.02,.02)),e.add(t,e.m(r-.42,n,i,.02,.02,.58)),e.add(t,e.m(r+.42,n,i,.02,.02,.58));for(let n=0;n<6;n++)e.add(t,e.m(r-.42+n*.168,.57,i+.28,.01,.7,.01));let a=e.keep(new ne({map:e.keep(uc()),shininess:12,specular:2236962})),o=[];for(let e=0;e<3;e++)for(let t=0;t<3;t++)for(let n=0;n<2;n++)o.push([r-.26+t*.25+e%2*.08,.36+e*.22,i-.13+n*.25+e%2*.05]);o.push([.3,.12,1.7]),dc(e,.12,a,o)}{let t=e.lambert({color:15921386}),n=e.lambert({color:2237480}),r=(qs.x0+qs.x1)/2,i=(qs.z0+qs.z1)/2;for(let a=0;a<3;a++){let o=r-.12+a*.12;for(let t of[-1,1])e.add(x,e.m(o,.38,i+t*.4,.025,.76,.025)),e.add(x,e.m(o-.15,.015,i+t*.4,.4,.03,.03));for(let r=0;r<4;r++)e.add(r%2?n:t,e.m(o,.72,i-.3+r*.2,.02,.08,.2))}}{let t=e.lambert({color:13086851}),n=(Ys.x0+Ys.x1)/2,r=(Ys.z0+Ys.z1)/2;for(let i=0;i<5;i++){let a=.42-i%2*.05-Math.floor(i/2)*.03,o=e.mesh(e.keep(new C(a,.032,8,40)),t);o.rotation.x=Math.PI/2,o.position.set(n+i%2*.02,.032+i*.055,r-i%3*.015)}e.add(t,e.m(n+.5,.032,r+.32,.064,.064,.5,.9))}{let t=(Zs.x0+Zs.x1)/2,n=(Zs.z0+Zs.z1)/2,r=e.lambert({color:4164170}),i=e.lambert({color:2764081});e.add(r,e.m(t,.28,n,.3,.3,.36)),e.add(e.lambert({color:16053488}),e.m(t,.431,n,.26,.004,.32));for(let r of[-1,1]){let a=e.mesh(e.keep(new b(.1,.1,.03,18)),i);a.rotation.z=Math.PI/2,a.position.set(t+r*.17,.1,n-.08)}e.add(x,e.m(t,.62,n+.32,.02,.02,.62,0,-.75)),e.add(i,e.m(t,.82,n+.55,.3,.03,.03));let a=e.keep(new y({color:16185074,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),o=e.keep(new Me(.22,20));o.rotateX(-Math.PI/2);let s=e.mesh(o,a);s.position.set(t+.05,.004,n-.3),s.scale.set(1,1,1.6)}{let n=(Xs.x0+Xs.x1)/2,r=(Xs.z0+Xs.z1)/2;for(let t of[-1,1])e.add(x,e.m(n+t*.5,.55,r,.03,1.1,.03));e.add(x,e.m(n,1.08,r,1.04,.03,.03));let i=e.mesh(e.keep(new t(.96,.6)),e.lambert({map:e.keep(rn(256,160,`#f4f2ec`,(e,t,n)=>{e.fillStyle=`#c8402e`,e.fillRect(0,0,t/2-2,26),e.fillStyle=`#2a4f9c`,e.fillRect(t/2+2,0,t/2-2,26),e.fillStyle=`#ffffff`,e.font=`bold 18px ${j}`,e.textAlign=`center`,e.fillText(`赤`,t/4,20),e.fillText(`白`,t*3/4,20),e.fillStyle=`#1f2328`,e.font=`bold 92px ${j}`,e.fillText(`12`,t/4,n-26),e.fillText(`09`,t*3/4,n-26),e.fillStyle=`#9a9a96`,e.fillRect(t/2-2,0,4,n)}))}));i.position.set(n,.76,r-.02),i.rotation.y=Math.PI,e.add(x,e.m(n,.76,r+.002,1,.64,.01))}let S=e.lambert({map:e.keep(rn(256,80,`#f4f1e8`,(e,t,n)=>{e.fillStyle=`#23303d`,e.font=`bold 34px ${j}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`体育館`,t/2,n/2),e.strokeStyle=`#23303d`,e.lineWidth=4,e.strokeRect(3,3,t-6,n-6)}))});dn(e,e.frame(Ms.x,0,q.z1,Math.PI),Ms.w,Ms.h,{frame:e.lambert({color:6055020}),leaf:e.lambert({color:8226704}),knob:e.lambert({color:3818056}),sign:S});let ee=un(e,Ms.x,q.z1-.6,16770744),te=A(77),w=new Float32Array(270),T=new Float32Array(90);for(let e=0;e<90;e++)w[e*3]=q.x0+.4+te()*2.2,w[e*3+1]=.3+te()*2.4,w[e*3+2]=-.39999999999999997+te()*1.2,T[e]=te()*Math.PI*2;let re=e.keep(new me);re.setAttribute(`position`,new fe(w,3));let ie=new Ae(re,e.keep(new Ce({color:16774364,size:.012,transparent:!0,opacity:.6,depthWrite:!1})));e.group.add(ie),e.finish();let ae=0;return{group:e.group,frame(e){ae+=e,ee.opacity=.18+.14*(.5+.5*Math.sin(ae*2.2));for(let t=0;t<90;t++){let n=T[t]+ae*.15;w[t*3]+=Math.cos(n)*.012*e,w[t*3+1]+=(Math.sin(n*1.3)*.01-.006)*e,w[t*3+1]<.2&&(w[t*3+1]=2.7)}re.attributes.position.needsUpdate=!0},dispose:()=>e.dispose()}}var gc=L(5857639),_c=16768427,vc=N(10577728),yc=L(16775647,.15),bc=new URL(new URL(`campus-C42XtqN0.webp`,import.meta.url).href,``+import.meta.url).href;function xc(e,n,r,i,a,o,s,c=0,l=1){let{kit:u,model:d}=e,f=e.light.image(bc),p=Math.cos(r),m=Math.sin(r),h=(e,t,r)=>[n[0]+p*e+m*r,n[1]+t,n[2]-m*e+p*r],g=u.keep(new y({map:f,color:new Ne(1.53,1.35,1.12)}));for(let e=0;e<i;e++){let n=(e-(i-1)/2)*(a+s),f=u.keep(new t(a,o)),p=f.getAttribute(`uv`),m=Math.min(1,3*o*l/(a*i));for(let t=0;t<p.count;t++)p.setXY(t,c+l*(e+p.getX(t))/i,.53+(p.getY(t)-.5)*m);let _=u.mesh(f,g);_.position.set(...h(n,0,.083)),_.rotation.y=r;for(let e of[-1,1])d.box(gc,...h(n+e*a*.5,0,.08),.065,o+.08,.14,r),d.box(gc,...h(n,e*o*.5,.08),a+.1,.055,.13,r);d.box(gc,...h(n,0,.107),.036,o,.033,r),d.box(gc,...h(n,.1*o,.106),a,.035,.04,r),d.box(vc,...h(n,-o/2-.045,.12),a+.18,.065,.24,r),d.box(yc,...h(n,.1*o-.02,.127),a,.012,.013,r)}}var Sc=`
  vec2 edge=enclosure.xy-abs(p.xz);
  float wall=min(edge.x,edge.y);
  float seam=max(0.,min(enclosure.z-p.y,p.y));
  float corner=min(wall,seam);
  float ao=mix(.61,1.,smoothstep(0.,.65,up>.8?wall:seam));
  if(abs(n.y)<.25)ao*=mix(.7,1.,smoothstep(0.,.58,abs(n.x)>.75?edge.y:edge.x));
  fill*=ao;
  base*=.91+.12*tile(planar*.86,vec2(.5,0.)).r;
  if(p.y<.025) base*=mix(vec3(1.),tile(p.xz*vec2(.44,1.6),vec2(0.,.5))*vec3(1.35,1.66,1.9),grainReady*.34);
`,Cc=Sc+`
  // Project the south clerestory through its mullions onto the boards, with a
  // broader second projection in the polished finish, seen only at glancing angles.
  float x=p.x+.38*(p.z+11.);
  float pane=repeatGap(x,3.);
  float y=p.y+(p.z+11.)*.48;
  float sunbeam=sunVisible*boxMask(vec2(pane,y-6.38),vec2(1.17,1.42),.14);
  sunbeam*=smoothstep(0.,.13,pane)*smoothstep(0.,.13,abs(y-6.66));
  float daylight=beam(6.38-p.y,2.3)*beam(edge.y,3.7);
  direct*=.32+.68*sunbeam;
  addLight=vec3(1.,.68,.32)*sunbeam*.75 + vec3(.86,.85,1.)*daylight*.8;
  fill*=.83+.18*beam(p.y-4.,3.);
  if(p.y<.03){
    vec3 ray=reflected;
    float d=(sign(ray.z)*11.-p.z)/max(.03,abs(ray.z))*sign(ray.z);
    vec2 q=p.xy+d*ray.xy;
    float shineWindow=boxMask(vec2(repeatGap(q.x,3.),q.y-6.38),vec2(1.02,1.53),.64);
    float glint=beam(q.y-6.3,1.65)*(.42+.6*shineWindow);
    shine+=vec3(.92,.84,.65)*glint*(.105+rim*.46)*(.6+.55*base.r);
    shine+=vec3(.72,.61,.5)*beam(repeatGap(p.x-2.1,4.),.38)*rim*.22;
    shadow*=1.-.36*beam(p.x,.12)*(1.-smoothstep(5.35,5.7,abs(p.z)));
    shadow*=1.-.19*beam(p.z+4.6,.08)*boxMask(vec2(p.x+.7,0.),vec2(.87,1.),.05);
  } else if(abs(n.y)<.25 && p.y>2.18){
    fill*=.79+.28*beam(p.y-5.9,1.8);
  }
  if(wall<.09&&p.y<2.24)base*=mix(vec3(1.),tile(planar.yx*.7,vec2(0.,.5))*vec3(1.14,1.27,1.4),grainReady*.65);
`;function wc(e){let t=new jn({daylight:e,room:[O.x1,O.z1,O.h,1.56],sky:16774890,bounce:11313814,key:16769185,direction:[.37,.49,-1],ambient:.89,sun:.87,illuminate:Cc,cut:`if(sceneFocus.w>.5 && cameraPosition.y>9. && scenePos.y>7.14)discard;`}),n=t.model;for(let e of[-1,1]){xc(t,[0,6.38,e*11],e<0?0:Math.PI,10,2.34,2.84,.66);let r=e*10.88;for(let e of[.09,2.18,2.27,4.77,7.97])n.box(e>3?gc:vc,0,e,r,30,.09,.18);for(let t=0;t<=10;t++){let i=-15+t*3;n.box(vc,i,1.09,r,.098,2.18,.14),n.box(gc,i,5.61,r,.16,6.75,.21),n.box(yc,i,5.61,r-e*.11,.03,6.72,.022)}n.box(gc,0,3.46,e*10.54,30,.17,.92),n.box(vc,0,3.42,e*10.02,30,.25,.13);for(let t of[3.74,4.06,4.43])n.box(t>4.4?vc:gc,0,t,e*10.08,30,.055,.05);for(let t=0;t<=75;t++)n.box(gc,t*.4-15,3.95,e*10.08,.024,.97,.024);for(let t=-4;t<=4;t++){let i=t*3;n.rod(gc,[i,2.83,r],[i,3.36,e*10.13],.046),t%2==0&&n.box(L(2376800),i,1.02,e*10.76,.63,1.98,.12)}let i=e*Et.post;n.soft(L(1861523,.25),0,.91,i,.19,1.7,.21,.047);for(let e of[.25,1.5,1.69])n.box(yc,0,e,i,.193,.044,.213);t.shade(0,i,.78,.72),t.shade(5*e,7.4,2.33,.65);for(let n of[-1.25,1.25])t.shade(5*e+n,7.4,.35,.42)}for(let[e,n]of[[3.4,-3.6],[11.2,6.3],[-4.8,7]])t.shade(e,n,.18,.18,.95);return t.shade(-11.5,-7,1.27,.79,.84),t.shade(-8,7.9,1.2,.48),t.shade(0,-6.2,1,1),Ac(t),t.dust(130,[0,3.9,-2],[23,6.8,12],16768941,.54,.16,.027),t.finish(hn())}var Tc=Sc+`
  float h=(4.-p.x);
  float litZ=p.z+.41*h;
  float litY=p.y+.41*h;
  vec2 q=vec2(litZ-1.63,litY-1.58);
  float sunbeam=sunVisible*boxMask(q,vec2(.96,.76),.07)*smoothstep(.005,.092,repeatGap(q.x,.49))*smoothstep(0.,.075,abs(q.y-.12));
  direct*=.3+sunbeam;
  addLight=vec3(1.,.69,.33)*(sunbeam*.73+.62*halo(vec3(h,p.y-1.68,p.z-1.65),1.8));
  addLight+=vec3(.8,.89,1.)*.38*beam(repeatGap(p.x+1.6,3.2),1.18)*beam(p.z,2.2);
  if(p.z<-2.46||p.x<-3.46){
    shine+=vec3(.23,.21,.17)*beam(p.y-1.25,.61)*(.04+pow(abs(dot(eye,vec3(.0,0.,1.))),4.));
    fill*=.65+.3*beam(p.y-1.,.96);
  }
  if(p.y<.012)shine+=vec3(.19,.153,.093)*rim*beam(litZ-1.3,1.5);
`;function Ec(e){let t=new jn({daylight:e,room:[k.x1,k.z1,k.h,.57],sky:16773603,bounce:9732212,key:16770493,direction:[1,.41,.41],ambient:.68,sun:1.36,illuminate:Tc});xc(t,[4,1.58,1.63],-F,2,.97,1.52,.04,.58,.4);for(let e of[-1.25,.75]){t.shade(-.3,e,3.14,.49,.69);for(let n of[-2.38,1.78])t.shade(n,e,.26,.49,.74)}for(let e=0;e<8;e++)t.shade(e-3.5,-2.49,1,.53,.65),t.shade(-3.53,e-3.5,.6,1,.65);for(let[e,n,r,i]of[[3.55,-2.55,.8,.8],[1.3,-.25,.18,.16],[.72,1.55,.41,.15],[2.9,.3,.59,.45]])t.shade(e,n,r,i);return Mc(t),t.dust(50,[2,1.5,1.4],[3.8,2.35,2.4],_c,.55,.21,.01),t.finish(gn())}var Dc=Sc+`
  vec2 q=vec2(p.z-.2-.21*(p.x+5.),p.y+.45*(p.x+5.)-2.53);
  float stripe=sunVisible*boxMask(q,vec2(1.54,.49),.067)*smoothstep(0.,.066,repeatGap(q.x,.77))*smoothstep(0.,.075,abs(q.y-.1));
  float band=halo(vec3(p.x+5.,p.y-2.5,p.z-.2),2.65);
  addLight=vec3(1.,.62,.28)*(stripe*.8+band*.74);
  addLight+=vec3(.75,.83,.96)*halo(vec3(p.x-.5,3.-p.y,p.z),2.)*.49;
  direct*=.21+stripe;
  if(p.y<.01)shine+=vec3(.17,.11,.07)*beam(q.x,1.25)*(.16+rim);
  if(wall<.12&&p.y>1.)base*=tile(planar*.55,vec2(.5,0.))*vec3(1.18,1.24,1.45);
`;function Oc(e){let t=new jn({daylight:e,room:[q.x1,q.z1,q.h,.36],sky:16774370,bounce:9534307,key:16768150,direction:[-1,.45,-.21],ambient:.63,sun:1.75,illuminate:Dc});xc(t,[-5,2.53,.2],F,2,1.5,.98,.04,.04,.72);for(let[e,n,r,i]of[[-1.6,.6,1.22,1.7],[1.5,-.8,.84,.91],[4.36,-.46,.93,1.6],[3.2,-3.6,2.8,.86],[-4.25,-3,1,1.7],[-3,-3,.87,1.46],[-.5,-3.1,2.1,.47],[-4.1,3,.99,.98]])t.shade(e,n,r,i,.81);return Nc(t),t.finish(hc())}function kc(e,t,n,r,i,a,o=0){Nn(e,t,n,r,o,(e,t,n)=>{e.beginPath(),e.moveTo(0,0),e.lineTo(t,0),e.lineTo(t,n*.88),e.lineTo(t/2,n),e.lineTo(0,n*.88),e.closePath(),e.fillStyle=a,e.fill(),e.lineWidth=t*.07,e.strokeStyle=`#edc482`,e.stroke(),e.fillStyle=`#fff8e3`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`bold ${t*.55}px "Yu Mincho",serif`,Array.from(i).forEach((r,a)=>e.fillText(r,t*.5,n*(.19+.6*a/(i.length-1))))},256)}function Ac(e){let t=e.model,n=1783890;for(let r of[-1,1]){let i=r*14.87;for(let e of[-9.25,-5.5,5.5,9.25]){t.box(wn,i,5.6,e,.16,6.8,.17),t.box(vc,i,1.1,e,.13,2.2,.13),t.box(L(n),i-r*.12,1.02,e,.12,2,.76),t.box(L(5658958),i-r*.02,.68,e+1.18,.09,.44,1.27);for(let n=0;n<6;n++)t.box(gc,i-r*.08,.49+n*.069,e+1.18,.056,.027,1.3)}t.box(wn,i,7.13,0,.2,.22,22);for(let e of[-7.28,7.28]){for(let n=-6;n<=6;n++){let a=.08+.065*Math.cos(n*.9);t.box(I(n%2?1595222:1262659),i-r*(.16+a),4.85,e+n*.21,.21,4.45,.29,Math.sin(n)*.45)}t.box(z,i-r*.41,2.8,e,.034,.044,2.9)}t.box(vc,i,2.18,0,.14,.12,22);for(let e of[-3.56,3.56]){let a=r*13.38;for(let o of[-1,1])t.rod(wn,[i,5.2,e+o*.56],[a,3.71,e+o*.45],.043),t.rod(wn,[i,3.54,e+o*.56],[a,3.54,e+o*.45],.043),t.box(n,a-r*.045,3.46,e+o*.3,.026,.47,.04);t.box(yc,a,3.49,e,.071,1.16,1.81);for(let i of[3.23,3.69])t.box(n,a-r*.045,i,e,.026,.041,.64);t.box(n,a,2.92,e,.12,.096,1.85),t.box(L(12338479),a-r*.08,3.05,e,.16,.064,.17);let o=a-r*.38;t.ring(12600621,o,3.05,e,.23,.019);for(let n=0;n<12;n++){let r=P*n/12;for(let n of[-1,1])t.rod(yc,[o+Math.sin(r)*.23,3.05,e+Math.cos(r)*.23],[o+Math.sin(r+n*.84)*.13,2.66,e+Math.cos(r+n*.84)*.13],.004)}}for(let e=-2;e<=2;e++)t.rod(wn,[r*14.6,6.94,e*3.55-1.77],[r*14.6,8.88,e*3.55+1.77],.055),t.rod(wn,[r*14.6,6.94,e*3.55+1.77],[r*14.6,8.88,e*3.55-1.77],.055);let a=r*6.78;t.soft(L(n,.17),a,.18,7.46,.43,.33,.32,.04),t.soft(yc,a,.364,7.46,.45,.06,.33,.026);for(let t=0;t<3;t++)jc(e,[a+(t-1)*.12,.393,7.46],t===1?3250609:n);e.shade(a,7.46,.42,.33,.81);for(let e=0;e<6;e++)t.rod(yc,[.066,1.47+e*.18,r*5],[.066,1.53+e*.18,r*5.6],.008);if(r!==1)for(let t=0;t<2;t++)e.gleam(10.12+2.83*t,6.5,r*10.66,6.2,16764536,.64)}Pn(e,0,4.04,-9.98,.59);for(let t of[-6,-2.4,2.4,6]){let n=t<0?Math.abs(t)>4?0:1:t<4?2:3;kc(e,[t,3.98,-9.89],.96,2.41,[`挑戦`,`団結`,`集中`,`飛躍`][n],n%2?`#933526`:`#153950`)}t.box(N(6505259),-14.86,5.23,0,.17,1.85,5.5),Nn(e,[-14.76,5.23,0],5.32,1.7,F,(e,t,n)=>{e.fillStyle=`#15344a`,e.fillRect(0,0,t,n),e.strokeStyle=`#d4aa58`,e.lineWidth=5,e.strokeRect(10,10,t-20,n-20),e.fillStyle=`#f8eed9`,e.textAlign=`center`,e.font=`bold 70px "Yu Mincho",serif`,e.fillText(`一 球 入 魂`,t/2,n*.62),e.fillStyle=`#e5bb78`,e.font=`bold 19px ${j}`,e.fillText(`バレーボール部`,t/2,n*.86)});for(let n of[-10,10]){t.box(L(689757),n,2.89,-10.74,.79,.28,.13);for(let e of[-1,0,1])t.box(R(14352370),n+e*.22,2.89,-10.661,.14,.115,.012,0,0,e*.62);e.gleam(n,2.89,-10.65,.55,5827765,.2)}for(let n=-12;n<=12;n+=4)for(let r of[-6,0,6])t.disc(gc,n,7.48,r,.36,.08),t.disc(R(16774110),n,7.43,r,.31,.025),e.gleam(n,7.38,r,1.5,16773066,.21)}function jc(e,[t,n,r],i){let a=e.model;a.lathe(L(i,.35),t,n,r,[[.039,0],[.046,.009],[.046,.17],[.041,.19],[.03,.2],[.03,.24]],14),a.disc(yc,t,n+.226,r,.034,.034),a.disc(15130830,t,n+.075,r,.0468,.02),a.disc(gc,t,n+.247,r,.025,.012)}function Mc(e){let t=e.model,n=A(971),r=2116203,i=[r,13190706,4951175,15709004,14933965],a=N(9463110),o=e=>-3.28+e*.4;for(let e of[-3.9,-1.95,0,1.95,3.9])t.box(L(10196352),e,2.695,0,.019,.019,6);for(let e of[-2.7,-1.34,0,1.34,2.7])t.box(L(10196352),0,2.695,e,8,.019,.02);for(let n of[-1.6,1.6]){e.gleam(n,2.55,0,.95,16773087,.18);for(let e of[-1,1])t.rod(R(16776177,1.52),[n-.56,2.58,.06*e],[n+.56,2.58,.06*e],.024)}for(let e of[-2.94,2.94])t.box(a,0,2.62,e,8,.13,.09);for(let e of[-1,1])t.box(a,e*3.94,2.62,0,.09,.13,6),t.box(a,e*3.97,1.91,0,.05,.075,6);t.box(a,-.24,1.828,-2.735,6.59,.053,.54),t.box(a,-3.74,1.828,.03,.54,.053,5.03),t.box(vc,-.22,2.58,-2.92,6.6,.05,.07);for(let a=0;a<16;a++){let s=o(a);if([3,9,14].includes(a)||(t.box(wn,s+.136,.81,-2.488,.018,.104,.017),t.oval(z,s+.136,.735,-2.482,.015,.016,.008),a%3==1&&(t.ring(wn,s+.136,.716,-2.46,.024,.004,0),t.soft(L(i[a%5]),s+.136,.677,-2.46,.045,.054,.018,.008))),a===3||a===9){let n=a===3?r:16183268;t.soft(I(n),s,1.095,-2.646,.285,.48,.061,.024);for(let e of[-1,1])t.box(I(n),s+e*.144,1.303,-2.662,.064,.125,.065,0,0,e*.32);t.box(I(15644226),s,1.297,-2.608,.277,.015,.014),Nn(e,[s,1.15,-2.604],.16,.2,0,(e,t,n)=>{e.fillStyle=a===3?`#f6f1e5`:`#1e426e`,e.textAlign=`center`,e.font=`bold 410px Arial`,e.fillText(a===3?`7`:`11`,t/2,n*.73)})}if(!(a>=5&&a<11)){if(a%3==0){let e=I(i[a%5]);t.soft(e,s,1.97,-2.71,.364,.226,.293,.046,0,0,.04);for(let e of[-1,1])t.box(I(16116172),s+.12*e,1.97,-2.56,.025,.2,.013);t.ring(e,s,2.06,-2.67,.094,.017,0,0,Math.PI)}else{let e=2+Math.floor(n()*5);for(let r=0;r<e;r++)t.soft(I(r%2?14735816:i[a%5]),s+n()*.027,1.875+.049*r,-2.712,.292,.052,.315,.022,n()*.22)}}}for(let e=-2;e<=2;e++){let n=-.28+e*.37,i=.92-Math.abs(e)*.105,a=-2.73,o=L(e%2?13027530:14986310,.96);t.soft(L(4796451),n,1.909,a,.21,.105,.21,.012),t.box(z,n,1.9100000000000001,-2.6229999999999998,.137,.049,.008),t.lathe(o,n,1.9600000000000002,a,[[.09,0],[.09,.03],[.032,.06],[.021,.16],[.06,.2],[.11,.26],[.133,.37],[.125,.37],[.1,.26],[0,.22]].map(([e,t])=>[e*i,t*i]),20),t.ring(Tn,n,1.9600000000000002+.36*i,a,.13*i,.005);for(let e of[-1,1])t.ring(o,n+e*.118*i,1.9600000000000002+.3*i,a,.066*i,.01,0),t.box(I(e>0?13519152:r),n+e*.135*i,1.9600000000000002+.21*i,-2.687,.024,.19*i,.012,0,-.21,e*.21)}Nn(e,[-.28,2.412,-2.924],2.72,.292,0,(e,t,n)=>{e.fillStyle=`#11344c`,e.fillRect(0,0,t,n),e.strokeStyle=`#e7b962`,e.lineWidth=5,e.strokeRect(9,9,t-18,n-18),e.fillStyle=`#fff2d7`,e.font=`bold 72px "Yu Mincho",serif`,e.textAlign=`center`,e.fillText(`つ な ぐ 力`,t/2,n*.72)},1024),Pn(e,2.38,2.242,-2.863,.307),t.box(a,-1.09,1.57,2.943,2.67,1.44,.074),Nn(e,[-1.09,1.57,2.898],2.57,1.34,Math.PI,(e,t,r)=>{e.fillStyle=`#b58252`,e.fillRect(0,0,t,r);for(let t=0;t<15;t++){e.save(),e.translate(101+t%5*203,96+Math.floor(t/5)*169),e.rotate(n()*.24-.12),e.fillStyle=[`#f9f3df`,`#fff5bd`,`#d4efeb`,`#f0d6cd`][t%4],e.fillRect(-76,-65,152,126),e.fillStyle=`#405673`,e.font=`bold 21px ${j}`,e.fillText([`練習試合`,`朝練`,`当番表`,`合宿`,`大会日程`][t%5],-57,-23);for(let t=0;t<4;t++)e.fillRect(-57,-8+t*13,55+n()*55,2);e.fillStyle=t%2?`#224464`:`#c9442b`,e.beginPath(),e.arc(0,-53,6,0,P),e.fill(),e.restore()}},1024);for(let t=0;t<4;t++)kc(e,[-3.944,2.21,t*.95-1.4],.31,.68,[`挑戦`,`団結`,`集中`,`飛躍`][t],t%2?`#963624`:`#17364f`,F);for(let t of[-2.42,-2.05,-1.68])jc(e,[t,.447,.72],i[Math.round(n()*3)]);let s=3.75,c=2.21,l=-2.09;t.rod(wn,[3.96,1.88,l],[s,c,l],.048);for(let e=1;e<=6;e++)t.ring(gc,3.654,c,l,.048*e,.0055,0,F);for(let e=0;e<18;e++){let n=e*P/18;t.rod(gc,[3.64,c,l],[3.659,c+Math.cos(n)*.29,l+Math.sin(n)*.29],.004)}t.oval(yc,3.633,c,l,.04,.063,.063);let u=e.part(e=>{for(let t=0;t<4;t++){let n=t*F;e.oval(L(6331810),0,.132*Math.cos(n),.132*Math.sin(n),.016,.135,.067,0,n)}});u.position.set(s,c,l),e.animate(e=>{u.rotation.x=-e*5})}function Nc(e){let t=e.model,n=A(664),r=L(4413787,.22),i=N(12162403),a=I(2639721);for(let e=-2;e<=2;e++)t.box(r,e*2.18,3.093,0,.105,.213,8);for(let e of[-1,1]){t.box(vc,0,1.006,e*3.948,10,.075,.086),t.box(vc,e*4.954,1.006,0,.078,.075,8),t.box(r,0,2.97,e*3.91,10,.23,.157);for(let n=0;n<=4;n++)t.box(N(8934453),n*2.45-4.9,1.447,e*3.936,.095,2.91,.09);for(let n=0;n<4;n++)t.box(r,e*4.88,2.91+n*.047,0,.036,.035,8)}for(let e=0;e<3;e++)t.rod(wn,[-4.91,2.98+e*.057,-2.92],[4.96,2.98+e*.057,-2.92],.021);for(let[e,n,i]of[[-4.95,2.94,-3.67],[4.89,2.94,-3.72]])t.rod(r,[e,n-1,i],[e-Math.sign(e)*.98,n,i],.046);for(let e of[-.74,.74]){t.box(vc,e,1.515,-3.86,.098,2.79,.19);for(let n of[.33,1.51,2.77])t.oval(z,e,n,-3.75,.026,.026,.013)}for(let e=0;e<12;e++)t.rod(N(13934691),[-.74,.25+e*.224,-3.832],[.74,.25+e*.224,-3.832],.023);let o=[3370106,15170354,12863286,14527040];for(let e of[-3.67,-2.49,1.58]){t.rod(wn,[e,2.33,-3.95],[e,2.33,-3.59],.023);for(let r=0;r<5;r++){let i=L(o[r%4],.25);t.ring(i,e+n()*.08,1.91,-3.82+r*.031,.435,.015,0,n()*.07)}}for(let e=0;e<4;e++){let n=2.84+.55*e,r=2.052,o=I(e%2?4616580:13611654);t.rod(o,[n,r,-3.9],[n,r,-3.495],.138);for(let e=0;e<4;e++)t.ring(e%2?a:i,n,r,-3.49,.026+.031*e,.01,0);t.ring(7096112,n,r,-3.65,.14,.015,0),t.soft(I(e%2?6702391:4943969),n,2.354,-3.707,.483,.26,.36,.04),t.box(14077352,n,2.354,-3.518,.13,.088,.007)}for(let e of[.12,.73,1.354,1.936]){t.box(r,3.712,e,-3.445,2.52,.047,.03);for(let n=0;n<13;n++)t.box(2569268,2.59+n*.185,e,-3.429,.032,.017,.004)}for(let e of[1.19,1.96,2.74])t.rod(wn,[2.5,e,-3.937],[4.93,e,-3.937],.02);for(let e=0;e<9;e++){let r=-4.73+e*.158,a=.83+n()*.34;t.rod(wn,[r,2.43,-3.99],[r,2.43,-3.76],.013),t.ring(e%2?14539457:5798025,r,2.39,-3.748,.041,.009,0);for(let e of[-1,1])t.rod(i,[r+e*.038,2.39,-3.76],[r+e*.022,2.4-a,-3.76],.009),t.rod(2373967,[r+e*.022,2.41-a,-3.76],[r+e*.022,2.262-a,-3.76],.02)}for(let[e,n]of[[-4.5,8],[-2.98,7]])for(let r=0;r<n;r++){let n=.027+r*.05;t.box(r%2?6392961:4747887,e,n,-2.142,.88,.008,.01),t.box(12630167,e,n,-2.126,.13,.021,.023)}for(let e of[-2.215,-.985])t.box(8565467,e,.121,.6,.009,.004,1.96);for(let e of[-.385,1.585])t.box(8565467,-1.6,.121,e,1.23,.003,.011);for(let e of[.05,1.12])for(let n of[-2.34,-.86])t.box(14011051,n,.071,e,.118,.018,.129);Nn(e,[-1.473,1.94,-3.932],.78,1.12,0,(e,t,n)=>{e.fillStyle=`#f7eed5`,e.fillRect(0,0,t,n),e.fillStyle=`#244448`,e.fillRect(0,0,t,126),e.font=`bold 63px ${j}`,e.fillStyle=`#fff5df`,e.fillText(`用具点検表`,84,84);for(let n=0;n<7;n++){let r=204+n*76;e.fillStyle=`#294850`,e.font=`37px ${j}`,e.fillText([`マット`,`跳び箱`,`平均台`,`ボール`,`なわとび`,`ハードル`,`ライン引き`][n],45,r),e.fillRect(32,r+16,t-64,3),e.strokeStyle=`#a93e2e`,e.lineWidth=5,e.beginPath(),e.ellipse(408,r-10,29,23,-.35,0,P),e.stroke()}}),e.gleam(-4.79,2.47,.41,1.88,16767650,.51),e.shade(.3,1.7,.23,.19,.93),e.dust(75,[-1.85,1.35,.68],[5.7,2.23,2.68],_c,.7,.23,.014);for(let[t,n]of[[-4.36,1.93],[4.35,-2.23],[3.05,-.8],[4.55,.7],[-.2,3.55],[4.4,1.72]])e.shade(t,n,.81,.62,.76)}var Pc=new Set,Fc=`onsen`,Ic=`sauna`,Lc=.6,Rc={x0:-13.3,x1:13.3,z0:-12.4,z1:11.6},J={x0:-13.6,z0:-12.8,s:.8,nx:34,nz:31},Y={x0:-6.4,x1:6.4,z0:-12.8,z1:-5.6},zc=.52,Bc=.12,X={x0:7.2,x1:12.8,z0:-6.4,z1:-1.6},Z={x0:-5.6,x1:3.2,z0:-4,z1:-1.6,floor:.48},Vc=[{x:-11.6,z:-4.4},{x:-9.6,z:-4.4},{x:-7.6,z:-4.4}],Hc=.55,Uc=1.05,Wc={x:.389,z:.228},Q={x0:8,x1:13.2,z0:-12.6,z1:-8.4,h:3},Gc={x:9.3,w:.9,h:2},Kc=[-12.7,-11.6,-10.5,-9.4,-8.3,-7.2],qc=-10.4,Jc=1.02,$={x0:-4,x1:4,z0:-3,z1:3,h:3.2},Yc=[{z:.9,y:.42},{z:1.6,y:.84},{z:2.3,y:1.26}],Xc={x:3.1,z:-2.15,w:.72,d:.72,h:.85},Zc={x0:2.5,x1:4,z0:-3,z1:-1.55},Qc={z:-1.7,w:.85,h:2},$c={x:-1.55,y:1.5,z:$.z0+.06},el={x:1.55,y:1.95,w:1.3,h:.74},tl=[`UCuTAXTexrhetbOe3zgskJBQ`,`UC6AG81pAkf6Lbi_1VC5NmPA`,`UCGCZAYq5Xxojl_tSXcVJhiQ`,`UCNsidkYpIAQ4QaufptQBPHQ`],nl=.6,rl=`world:sauna-tv`,il=.22,al=(e,t,n)=>Math.min(n,Math.max(t,e)),ol=(e,t,n,r=0)=>e>n.x0-r&&e<n.x1+r&&t>n.z0-r&&t<n.z1+r;function sl(e,t){let n=t.x0-il,r=t.x1+il,i=t.z0-il,a=t.z1+il;if(e.x<=n||e.x>=r||e.z<=i||e.z>=a)return;let o=[e.x-n,r-e.x,e.z-i,a-e.z],s=o.indexOf(Math.min(...o));s===0?e.x=n:s===1?e.x=r:e.z=s===2?i:a}var cl={bound(e){e.x=al(e.x,Rc.x0,Rc.x1),e.z=al(e.z,Rc.z0,Rc.z1),sl(e,Q);for(let t of Vc){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r),a=.89;if(i<a){let o=i>1e-6?a/i:0;e.x=t.x+(i>1e-6?n*o:a),e.z=t.z+r*o}}},height(e,t){return ol(e,t,Y)||ol(e,t,X)?0:ol(e,t,Z)?Z.floor:Lc}};function ll(e){let t=0;for(let n of Yc)e>=n.z&&(t=n.y);return t}var ul={bound(e){e.x=al(e.x,$.x0+.3,$.x1-.3),e.z=al(e.z,$.z0+.3,$.z1-.25),sl(e,Zc)},height:(e,t)=>ll(t)},dl={x:0,z:8.5,ry:Math.PI,yaw:Math.PI,pitch:.16},fl={x:$.x0+2.92,z:Qc.z+.56,ry:1.18,yaw:1.18,pitch:.105},pl=[{x:Gc.x,z:Q.z1+.4,r:.55,to:Ic,arrive:fl}],ml=[{x:$.x0+.4,z:Qc.z,r:.55,to:Fc,arrive:{x:Gc.x,z:Q.z1+1.3,ry:0,yaw:0}}],hl=[...[-4.5,-2.7,-.9,.9,2.7,4.5].map(e=>({x:e,z:Y.z1-.45,y:Bc,ry:Math.PI,kind:`bath`})),...[-8.4,-10.4].flatMap(e=>[{x:Y.x0+.45,z:e,y:Bc,ry:Math.PI/2,kind:`bath`},{x:Y.x1-.45,z:e,y:Bc,ry:-Math.PI/2,kind:`bath`}]),...[8.5,10,11.5].map(e=>({x:e,z:X.z1-.45,y:Bc,ry:Math.PI,kind:`bath`})),...[9.2,10.8].map(e=>({x:e,z:X.z0+.45,y:Bc,ry:0,kind:`bath`})),...Vc.map(e=>({x:e.x,z:e.z,y:.5,ry:Math.PI,kind:`pot`})),...[-4.4,-2.2,0,2.2].map(e=>({x:e,z:-2.75,y:Z.floor,ry:Math.PI,kind:`nerayu`})),...Kc.map(e=>({x:e,z:qc,y:Jc,ry:Math.PI,kind:`lounger`}))],gl=Yc.flatMap(e=>[-3.1,-1.9,-.7,.5,1.7,2.9].map(t=>({x:t,z:e.z+.3,y:e.y,ry:Math.PI,kind:`bench`}))),_l=[{x:Zc.x0-.35,z:-1.75,r:.9,ry:Math.atan2(Xc.x-(Zc.x0-.35),Xc.z+1.75),act:`loyly`,label:`ロウリュする（ストーブの石に水をかける）`},{x:-.6,z:.05,r:.75,ry:0,act:`neppa`,label:`熱波師になる（タオルであおぐ）`},{x:.95,z:-2.5,r:.5,ry:Math.PI,act:`tv`,label:`テレビに YouTube を流す・消す`,onLabel:`テレビをつける・YouTube を流す`,screen:rl}],vl=[{name:`ゆずの湯`,color:15779130,good:`冷え性・肌荒れに`},{name:`ラベンダーの湯`,color:10125014,good:`ぐっすり安眠・リラックス`},{name:`にごり湯`,color:15131606,good:`美肌・疲労回復`},{name:`ローズの湯`,color:14709132,good:`美肌・気分すっきり`},{name:`緑茶の湯`,color:7975008,good:`リフレッシュ・さっぱり`},{name:`海の湯`,color:4167896,good:`疲労回復・ぽかぽか保温`},{name:`しょうがの湯`,color:14916148,good:`体の芯からぽかぽか`}];function yl(e){return vl[(Math.floor(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5)%vl.length+vl.length)%vl.length]}var bl=0;function xl(){bl++}var Sl=()=>bl;function Cl(e){return{sky:2831186,fog:{color:9080750,near:e?120:70,far:e?700:520},hemi:{sky:14212340,ground:6968904,intensity:1.45},sun:{color:16765088,intensity:1.15}}}function wl(e){return{sky:1971728,fog:{color:6967872,near:e?40:14,far:e?100:40},hemi:{sky:16767144,ground:6964264,intensity:1.35},sun:{color:16763024,intensity:.95}}}function Tl(e,t,n,r,i,a){let[o,s]=Xt(e,t),c=A(a),l=Math.ceil((i?t:e)/n);for(let a=0;a<l;a++){let o=.88+c()*.2;s.fillStyle=`rgb(${Math.round(r[0]*o)},${Math.round(r[1]*o)},${Math.round(r[2]*o)})`,i?s.fillRect(0,a*n,e,n):s.fillRect(a*n,0,n,t),s.strokeStyle=`rgba(70,40,15,0.12)`,s.lineWidth=1;for(let r=0;r<3;r++){s.beginPath();let r=a*n+c()*n;i?(s.moveTo(0,r),s.bezierCurveTo(e*.3,r+2,e*.6,r-2,e,r+1)):(s.moveTo(r,0),s.bezierCurveTo(r+2,t*.3,r-2,t*.6,r+1,t)),s.stroke()}s.fillStyle=`rgba(50,28,10,0.45)`,i?s.fillRect(0,a*n,e,1.5):s.fillRect(a*n,0,1.5,t)}return Zt(o)}function El(){let[e,t]=Xt(64,64),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.4,`rgba(255,255,255,0.55)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),Zt(e)}function Dl(e,t){let[n,r]=Xt(128,128);r.fillStyle=e,r.fillRect(0,0,128,128);let i=A(t);for(let e=0;e<1400;e++)r.fillStyle=i()>.5?`rgba(255,255,255,0.07)`:`rgba(0,0,0,0.1)`,r.fillRect(i()*128,i()*128,1+i()*2,1+i()*2);return Zt(n)}function Ol(e,t,n,r){let i=e.createLinearGradient(0,0,0,n);i.addColorStop(0,`#d9b98a`),i.addColorStop(1,`#c49b68`),e.fillStyle=i,e.fillRect(0,0,t,n),e.strokeStyle=`#6b4a2c`,e.lineWidth=10,e.strokeRect(5,5,t-10,n-10),e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#3a2412`,e.font=`bold 34px ${j}`,e.fillText(`本日の湯`,t/2,52),e.fillStyle=`#${r.color.toString(16).padStart(6,`0`)}`,e.beginPath(),e.ellipse(t/2,128,t*.4,46,0,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(60,36,18,0.6)`,e.lineWidth=3,e.stroke(),e.fillStyle=`#2a170a`,e.font=`bold 50px ${j}`,e.fillText(r.name,t/2,130),e.font=`bold 26px ${j}`,e.fillStyle=`#3a2412`,e.fillText(`効能`,t/2,200),e.font=`26px ${j}`,e.fillText(r.good,t/2,236),e.font=`20px ${j}`,e.fillStyle=`#5a3a20`,e.fillText(`※ お湯は毎日かわります`,t/2,282)}function kl(e,t,n,r){if(!r.length)return null;let i=new ve(t,n,r.length);return r.forEach((e,t)=>{i.setMatrixAt(t,e.m),e.c&&i.setColorAt(t,e.c)}),i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),i.computeBoundingSphere(),e.keep(i),e.group.add(i),i}function Al(e,n,r,i){let a=e.keep(new t(n.x1-n.x0,n.z1-n.z0));a.rotateX(-Math.PI/2);let o=e.mesh(a,i);return o.position.set((n.x0+n.x1)/2,r,(n.z0+n.z1)/2),o.renderOrder=2,o}var jl=class{points;pos;seeds;t=0;areas;constructor(e,t,n,r){this.areas=t,this.pos=new Float32Array(n*3),this.seeds=new Float32Array(n*4);let i=A(5);for(let e=0;e<n;e++)for(let t=0;t<4;t++)this.seeds[e*4+t]=i();let a=e.keep(new me);a.setAttribute(`position`,new fe(this.pos,3));let o=e.keep(new Ce({map:r,color:16777215,size:1.4,transparent:!0,opacity:.16,depthWrite:!1,sizeAttenuation:!0}));this.points=new Ae(a,o),this.points.frustumCulled=!1,e.group.add(this.points),this.frame(0)}frame(e){this.t+=e;let t=this.pos.length/3;for(let e=0;e<t;e++){let t=this.seeds.subarray(e*4,e*4+4),n=this.areas[e%this.areas.length],r=5+t[3]*3,i=(this.t+t[2]*r)%r/r;this.pos[e*3]=n.x0+(n.x1-n.x0)*t[0]+Math.sin(this.t*.4+t[1]*9)*.3*i,this.pos[e*3+1]=n.y+i*1.6,this.pos[e*3+2]=n.z0+(n.z1-n.z0)*t[1]+i*.4}this.points.geometry.getAttribute(`position`).needsUpdate=!0}};function Ml(e){let n=new ln,r=n.keep(El()),i=n.keep(new je(1,1,1)),a=n.lambert({map:n.keep(Dl(`#9a948a`,3))}),o=[],s=A(23);for(let e=0;e<J.nx;e++)for(let t=0;t<J.nz;t++){let r=J.x0+(e+.5)*J.s,i=J.z0+(t+.5)*J.s;if(ol(r,i,Y)||ol(r,i,X)||ol(r,i,Z)||Vc.some(e=>Math.hypot(r-e.x,i-e.z)<.9))continue;let a=.82+s()*.3;o.push({m:n.m(r,Lc/2,i,J.s-.025,Lc,J.s-.025),c:new Ne(a,a*.98,a*.94)})}kl(n,i,a,o);let c=n.keep(new t(J.nx*J.s,J.nz*J.s));c.rotateX(-Math.PI/2),n.mesh(c,n.lambert({color:3025704})).position.set(J.x0+J.nx*J.s/2,-.02,J.z0+J.nz*J.s/2);let l=n.lambert({map:n.keep(Dl(`#4c4a48`,9))});for(let e of[Y,X,Z]){let r=n.keep(new t(e.x1-e.x0,e.z1-e.z0));r.rotateX(-Math.PI/2),n.mesh(r,l).position.set((e.x0+e.x1)/2,e===Z?Z.floor:.002,(e.z0+e.z1)/2)}let u=e(new Ne(5679270),.68);Al(n,{...Y,z0:Y.z0+.05},zc,u);let d=yl(new Date),f=new Ne(d.color);Al(n,X,zc,e(f,.86)),Al(n,Z,Z.floor+.07,e(new Ne(10275008),.5));let p=n.lambert({color:6973024});n.add(p,n.m(0,Bc/2,Y.z1-.35,Y.x1-Y.x0,Bc,.7));for(let e of[Y.x0+.35,Y.x1-.35])n.add(p,n.m(e,Bc/2,(Y.z0+Y.z1)/2,.7,Bc,Y.z1-Y.z0));for(let e of[X.z0+.35,X.z1-.35])n.add(p,n.m((X.x0+X.x1)/2,Bc/2,e,X.x1-X.x0,Bc,.7));let m=n.lambert({color:2895412});n.add(m,n.m(0,.49,Y.z0+.03,Y.x1-Y.x0,.06,.06)),n.add(m,n.m(0,Lc/2-.3,Y.z0-.25,Y.x1-Y.x0+.4,Lc,.5));let g=n.keep(new t(Y.x1-Y.x0,.62)),_=n.keep(new ne({color:11064528,transparent:!0,opacity:.4,shininess:90,depthWrite:!1,side:2})),v=n.mesh(g,_);v.position.set(0,.21000000000000002,Y.z0-.005),v.renderOrder=2;let y=n.keep(new h(.5,0)),x=n.lambert({color:9077882}),ee=[],te=(e,t,r)=>{let i=(r===`x`?.75:.5)+s()*.2,a=(r===`z`?.75:.5)+s()*.2,o=.8+s()*.35;ee.push({m:n.m(e,.48+s()*.05,t,i,.42,a,s()*6,s()*.2,s()*.2),c:new Ne(o,o*.97,o*.92)})};for(let e=Y.x0+.2;e<Y.x1;e+=.62)te(e,Y.z1+.2,`x`);for(let e=Y.z0+.3;e<Y.z1;e+=.62)te(Y.x0-.2,e,`z`),te(Y.x1+.2,e,`z`);kl(n,y,x,ee);let w=n.lambert({map:n.keep(Tl(64,256,16,[214,178,128],!1,4))});for(let e of[X.z0+.1,X.z1-.1])n.add(w,n.m((X.x0+X.x1)/2,.63,e,X.x1-X.x0,.12,.22));for(let e of[X.x0+.1,X.x1-.1])n.add(w,n.m(e,.63,(X.z0+X.z1)/2,.22,.12,X.z1-X.z0));for(let e of[Z.z0+.06,Z.z1-.06])n.add(w,n.m((Z.x0+Z.x1)/2,.62,e,Z.x1-Z.x0,.08,.12));for(let e of[Z.x0+.06,Z.x1-.06])n.add(w,n.m(e,.62,(Z.z0+Z.z1)/2,.12,.08,Z.z1-Z.z0));for(let e of[-4.4,-2.2,0,2.2])n.add(w,n.m(e,Z.floor+.06,Z.z1-.38,.5,.12,.26,0,-.35)),e>-4&&n.add(w,n.m(e-1.1,Z.floor+.05,(Z.z0+Z.z1)/2,.06,.1,Z.z1-Z.z0-.3));let T=n.keep(new b(.63,.53,1.07,28,1,!0)),re=n.keep(new ne({color:6962986,shininess:60,specular:4469538,side:2})),ae=n.keep(new C(.6000000000000001,.06,8,28));ae.rotateX(Math.PI/2);let oe=new ke,se=Vc[0].x-1.2,ce=Y.x0,le=-Y.z1,ue=le-3*J.s;oe.moveTo(se,ue).lineTo(se,le).lineTo(ce,le).lineTo(ce,ue).closePath();for(let{x:e,z:t}of Vc){let n=new ie;n.absarc(e,-t,Hc,0,2*Math.PI,!1),oe.holes.push(n)}let fe=n.mesh(n.keep(new de(oe,14)),a);fe.rotation.x=-Math.PI/2,fe.position.y=.594;let pe=n.keep(new S(.5750000000000001,.966,28));pe.rotateX(-Math.PI/2);let me=n.lambert({color:8025194}),he=n.keep(new Me(Hc,28));he.rotateX(-Math.PI/2);let ge=e(new Ne(8829357),.7);for(let e of Vc){n.mesh(T,re).position.set(e.x,(1.65-.62)/2,e.z),n.mesh(ae,re).position.set(e.x,Uc,e.z),n.mesh(pe,me).position.set(e.x,.604,e.z);let t=n.mesh(he,ge);t.position.set(e.x,.99,e.z),t.renderOrder=2}let _e=n.lambert({color:2895667}),ve=n.lambert({color:5991032}),ye=n.lambert({color:15262420}),E=(e,t,r,i,a,o,s,c=.04)=>{let[l,u]=a,d=u<0?[u,-l]:[-u,l],f=i[0]+l*o*.5+d[0]*s,p=i[1]+u*o*.5+d[1]*s;n.add(e,n.m(0,f,p,r,c,o,0,Math.atan2(-l,u)),t)},be=.95,xe=[Math.cos(be),-Math.sin(be)],Se=[.37,.93],Ce=[-.15,.99],we=[.11,0],D=[we[0]+Se[0]*.45,we[1]+Se[1]*.45];for(let e of Kc){let t=n.frame(e,Jc,qc,Math.PI);E(ve,t,.56,we,xe,.95,.12),E(ve,t,.56,we,Se,.47,.12),E(ve,t,.5,D,Ce,.5,.11),E(ye,t,.34,[we[0]+xe[0]*.66,we[1]+xe[1]*.66],xe,.22,.04,.09);for(let e of[-.31,.31]){let r=t.clone().multiply(n.m(e,0,0,1,1,1));E(_e,r,.035,we,xe,.9,.12,.035),E(_e,r,.035,we,Se,.47,.12,.035),E(_e,r,.035,D,Ce,.5,.11,.035);for(let[r,i]of[[-.35,.3],[.45,-.3]])n.add(_e,n.m(e,-.42000000000000004/2,r,.04,.47000000000000003,.04,0,i),t)}}let Te=n.lambert({color:5913638}),Ee=n.lambert({color:3816e3}),De=n.lambert({map:n.keep(Tl(256,64,10,[176,168,112],!1,8))});for(let e of[J.x0+.05,J.x0+J.nx*J.s-.05])n.add(De,n.m(e,1.7000000000000002,-.4,.08,2.2,24.4));let Oe=n.lambert({map:n.keep(Tl(512,128,14,[120,86,58],!1,12))});n.add(Oe,n.m(0,2.6,12.05,27.2,4,.2)),n.add(Ee,n.m(0,4.699999999999999,11.6,27.6,.12,1.4,0,-.25));let Ae=n.mesh(n.keep(new t(1.8,1)),n.lambert({map:n.keep(rn(256,144,`#2d3e6a`,(e,t,n)=>{e.fillStyle=`rgba(0,0,0,0.25)`;for(let r of[t/3,t*2/3])e.fillRect(r-1,20,2,n);e.fillStyle=`#f4efe2`,e.font=`bold 84px ${j}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`ゆ`,t/2,n/2+8)})),side:2}));Ae.position.set(0,2.5,11.9),Ae.rotation.y=Math.PI,n.add(Te,n.m(0,1.85,11.93,2.2,2.5,.05));let Pe=n.keep(new ne({color:13624558,transparent:!0,opacity:.18,shininess:100,depthWrite:!1}));for(let[e,t]of[[J.x0,Y.x0-.5],[Y.x1+.5,Q.x0]])n.add(Pe,n.m((e+t)/2,1.1,Rc.z0-.15,t-e,1,.03)),n.add(_e,n.m((e+t)/2,1.6,Rc.z0-.15,t-e,.04,.05));let Fe=n.lambert({map:n.keep(Tl(256,256,22,[150,104,64],!0,6))}),Ie=(Q.x0+Q.x1)/2,Le=(Q.z0+Q.z1)/2;n.add(Fe,n.m(Ie,Lc+Q.h/2,Le,Q.x1-Q.x0,Q.h,Q.z1-Q.z0)),n.add(Ee,n.m(Ie,Lc+Q.h+.25,Le+.15,Q.x1-Q.x0+.6,.14,Q.z1-Q.z0+.9,0,-.1)),n.add(_e,n.m(Q.x1-1,Lc+Q.h+.8,Le-.6,.25,1.2,.25));let Re=n.lambert({map:n.keep(rn(256,80,`#3a2414`,(e,t,n)=>{e.fillStyle=`#f2dcb4`,e.font=`bold 40px ${j}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`サウナ`,t/2,n/2+2),e.strokeStyle=`#c9a070`,e.lineWidth=4,e.strokeRect(4,4,t-8,n-8)}))});dn(n,n.frame(Gc.x,Lc,Q.z1+.005,0),Gc.w,Gc.h,{frame:Te,leaf:n.lambert({color:9067060}),knob:n.lambert({color:14207136}),sign:Re});let ze=un(n,Gc.x,Q.z1+.6,16767136);n.group.children[n.group.children.length-1].position.y=.606;let Be=n.keep(Zt(Xt(384,300)[0])),Ve=e=>{let t=Be.image;Ol(t.getContext(`2d`),t.width,t.height,e),Be.needsUpdate=!0};Ve(d);let He=n.mesh(n.keep(new t(1.5,1.17)),n.lambert({map:Be}));He.position.set(X.x0-.15,2.05,X.z1+.35),He.rotation.y=-.5;for(let e of[-.66,.66]){let t=He.position.x+Math.cos(-.5)*e,r=He.position.z-Math.sin(-.5)*e;n.add(Te,n.m(t,1.6,r-.04,.08,2,.08))}let Ue=(e,r,i,a)=>{let o=n.mesh(n.keep(new t(1,.34)),n.lambert({map:n.keep(rn(240,80,`#e8d6b4`,(t,n,r)=>{t.fillStyle=`#3a2412`,t.font=`bold 38px ${j}`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,n/2,r/2+2)}))}));o.position.set(r,1.5499999999999998,i),o.rotation.y=a,n.add(Te,n.m(r,1,i-Math.cos(a)*.03,.06,.8,.06))};Ue(`露天風呂`,-6.9,-4.6,0),Ue(`寝湯`,3.7,-1.2,0),Ue(`壺湯`,-6.9,-3,0);let We=new jl(n,[{...Y,z0:Y.z0+.4,y:zc},{...X,y:zc},...Vc.map(e=>({x0:e.x-.3,x1:e.x+.3,z0:e.z-.3,z1:e.z+.3,y:.99}))],90,r),Ge=new jl(n,[{x0:Q.x1-1.05,x1:Q.x1-.95,z0:Le-.65,z1:Le-.55,y:Lc+Q.h+1.4}],14,r);Ge.points.material.opacity=.12,n.finish();let Ke=0,qe=0,Je=d;return{group:n.group,frame(e){if(Ke+=e,ze.opacity=.18+.14*(.5+.5*Math.sin(Ke*2.2)),We.frame(e),Ge.frame(e),qe+=e,qe>20){qe=0;let e=yl(new Date);e!==Je&&(Je=e,Ve(e),f.setHex(e.color))}},dispose:()=>n.dispose()}}var Nl=class{points;n;pos;vel;age;alpha;next=0;constructor(e,t){this.n=t,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.age=new Float32Array(t).fill(99),this.alpha=new Float32Array(t);let n=e.keep(new me);n.setAttribute(`position`,new fe(this.pos,3)),n.setAttribute(`alpha`,new fe(this.alpha,1));let r=e.keep(new D({uniforms:{map:{value:e.keep(El())},scale:{value:420}},vertexShader:`attribute float alpha; varying float vA; uniform float scale;
          void main() { vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = scale * (0.5 + (1.0 - alpha) * 1.6) / -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map; varying float vA;
          void main() { vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vec3(0.97, 0.95, 0.93), t.a * vA * 0.55); }`,transparent:!0,depthWrite:!1}));this.points=new Ae(n,r),this.points.frustumCulled=!1,e.group.add(this.points)}burst(){for(let e=0;e<46;e++){let t=this.next;this.next=(this.next+1)%this.n,this.pos.set([Xc.x+(Math.random()-.5)*.4,Xc.h+.15,Xc.z+(Math.random()-.5)*.4],t*3),this.vel.set([(Math.random()-.7)*.5,1.6+Math.random()*1.4,(Math.random()-.2)*.5],t*3),this.age[t]=-e*.03}}frame(e){for(let t=0;t<this.n;t++){this.age[t]+=e;let n=this.age[t];if(n<0||n>8){this.alpha[t]=0;continue}let r=t*3;this.pos[r+1]>$.h-.35&&(this.vel[r+1]*=.5,this.vel[r]-=.25*e,this.vel[r+2]+=.35*e);let i=Math.exp(-e*.6);for(let t=0;t<3;t++)this.vel[r+t]*=i,this.pos[r+t]+=this.vel[r+t]*e;this.pos[r]=al(this.pos[r],$.x0+.2,$.x1-.2),this.pos[r+1]=Math.min(this.pos[r+1],$.h-.2),this.pos[r+2]=al(this.pos[r+2],$.z0+.2,$.z1-.2),this.alpha[t]=Math.min(1,n*3)*Math.max(0,1-n/8)}let t=this.points.geometry;t.getAttribute(`position`).needsUpdate=!0,t.getAttribute(`alpha`).needsUpdate=!0}};function Pl(e,t,n,r){let i=e.createLinearGradient(0,0,0,n*.62);i.addColorStop(0,`#30406e`),i.addColorStop(1,`#f2a878`),e.fillStyle=i,e.fillRect(0,0,t,n*.62),e.fillStyle=`rgba(255,240,230,0.55)`;for(let n=0;n<4;n++){let i=(n*97+r*6)%(t+120)-60;e.beginPath(),e.ellipse(i,22+n*13,34,7,0,0,Math.PI*2),e.fill()}e.fillStyle=`#3a3a5e`,e.beginPath(),e.moveTo(0,n*.62);for(let r=0;r<=t;r+=8)e.lineTo(r,n*.62-18-Math.sin(r*.03)*10-Math.sin(r*.011+1)*14);e.lineTo(t,n*.62),e.fill();let a=e.createLinearGradient(0,n*.62,0,n);a.addColorStop(0,`#d88e70`),a.addColorStop(1,`#2c3a5c`),e.fillStyle=a,e.fillRect(0,n*.62,t,n*.38),e.fillStyle=`rgba(255,220,180,0.5)`;for(let i=0;i<6;i++)e.fillRect(t*.45+Math.sin(r*1.5+i)*6-10+i*2,n*.66+i*7,26-i*3,2);let o=new Date;e.fillStyle=`rgba(0,0,0,0.35)`,e.fillRect(t-78,6,72,26),e.fillStyle=`#fff`,e.font=`bold 18px ${j}`,e.textAlign=`right`,e.textBaseline=`middle`,e.fillText(`${o.getHours()}:${String(o.getMinutes()).padStart(2,`0`)}`,t-12,20);let s=`水分補給をわすれずに ・ ストーブの前で F を押すとロウリュ ・ 前の丸で F を押すと熱波師になれます ・ 熱くなったら無理せず外気浴でととのいましょう ・ `;e.fillStyle=`rgba(10,20,40,0.75)`,e.fillRect(0,n-26,t,26),e.fillStyle=`#ffe9b0`,e.font=`16px ${j}`,e.textAlign=`left`;let c=e.measureText(s).width,l=t-r*40%(c+t);e.fillText(s,l,n-13),e.fillText(s,l+c,n-13)}function Fl(){let e=new ln,n=e.lambert({color:2829616});e.add(n,e.m(Xc.x,Xc.h/2,Xc.z,Xc.w,Xc.h,Xc.d));let r=e.keep(new h(.075,0)),i=e.lambert({color:5920854}),a=[],o=A(61);for(let t=0;t<70;t++){let t=o()*Math.PI*2,n=Math.sqrt(o())*(Xc.w/2-.05),r=Xc.h+.04+(1-n/(Xc.w/2))*.18*o(),i=.7+o()*.5;a.push({m:e.m(Xc.x+Math.cos(t)*n,r,Xc.z+Math.sin(t)*n,1+o()*.6,.8+o()*.4,1+o()*.5,o()*6,o(),o()),c:new Ne(i,i*.95,i*.9)})}kl(e,r,i,a),e.add(e.keep(new y({color:16742960})),e.m(Xc.x-Xc.w/2-.002,.2,Xc.z,.004,.08,.3));let s=e.lambert({color:11567700});for(let t of[.45,.9])e.add(s,e.m((Zc.x0+Zc.x1)/2,t,Zc.z1,Zc.x1-Zc.x0,.06,.05)),e.add(s,e.m(Zc.x0,t,(Zc.z0+Zc.z1)/2,.05,.06,Zc.z1-Zc.z0));for(let[t,n]of[[Zc.x0,Zc.z1],[Zc.x0,Zc.z0+.05],[Zc.x1-.05,Zc.z1]])e.add(s,e.m(t,.47,n,.06,.94,.06));let c=e.lambert({color:6964264}),l=$c.y;for(let t of[-2.4/2-.06,1.26])e.add(c,e.m($c.x,l+t,$.z0+.04,3.84,.12,.08));for(let t of[-3.6/2-.06,1.86])e.add(c,e.m($c.x+t,l,$.z0+.04,.12,2.6399999999999997,.08));let[u,d]=Xt(320,182),f=e.keep(Zt(u));Pl(d,u.width,u.height,0);let p=e.mesh(e.keep(new t(1,1)),e.keep(new y({map:f})));p.position.set(el.x,el.y,$.z0+.07),p.scale.set(el.w,el.h,1);let m={key:rl,channels:tl,mesh:p,group:e.group,loud:nl};Pc.add(m),e.add(n,e.m(el.x,el.y,$.z0+.04,el.w+.08,el.h+.08,.05));let _=e.mesh(e.keep(new Me(.3,32)),e.lambert({map:e.keep(rn(256,256,`#f4efe4`,e=>{e.fillStyle=`#1e1e1e`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`bold 30px ${j}`;for(let t=1;t<=12;t++){let n=t/12*Math.PI*2;e.fillText(String(t),128+Math.sin(n)*96,128-Math.cos(n)*96)}e.lineWidth=6,e.strokeStyle=`#1e1e1e`,e.beginPath(),e.arc(128,128,122,0,Math.PI*2),e.stroke()}))})),v=new g($.x0+.03,2.25,.2);_.position.copy(v),_.rotation.y=Math.PI/2;let b=e.keep(new t(.02,.24));b.translate(0,.1,0);let x=e.mesh(b,e.keep(new y({color:1973790}))),ee=e.mesh(b,e.keep(new y({color:13642272})));for(let[e,t]of[[x,.004],[ee,.007]])e.position.set(v.x+t,v.y,v.z),e.rotation.order=`YXZ`,e.rotation.y=Math.PI/2;let te=e.mesh(e.keep(new t(.34,.5)),e.lambert({map:e.keep(rn(128,188,`#e8d2a8`,(e,t)=>{e.fillStyle=`#c0281e`,e.fillRect(t/2-4,30,8,110),e.beginPath(),e.arc(t/2,148,14,0,Math.PI*2),e.fill(),e.fillStyle=`#3a2412`,e.font=`bold 30px ${j}`,e.textAlign=`center`,e.fillText(`95℃`,t/2,24)}))}));te.position.set($.x0+.03,1.7,1),te.rotation.y=Math.PI/2;let ne=e.lambert({map:e.keep(rn(256,80,`#3a2414`,(e,t,n)=>{e.fillStyle=`#f2dcb4`,e.font=`bold 34px ${j}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`露天風呂へ`,t/2,n/2+2)}))});dn(e,e.frame($.x0,0,Qc.z,Math.PI/2),Qc.w,Qc.h,{frame:c,leaf:e.lambert({color:9067060}),knob:e.lambert({color:14207136}),sign:ne});let C=un(e,$.x0+.6,Qc.z,16767136),w=e.keep(new S(.42,.5,40));w.rotateX(-Math.PI/2);let T=e.keep(new y({color:16769200,transparent:!0,opacity:.35,depthWrite:!1}));e.mesh(w,T).position.set(_l[1].x,.006,_l[1].z);let re=new Nl(e,180),ie=new jl(e,[{x0:$.x0+.5,x1:$.x1-.5,z0:$.z0+.5,z1:$.z1-.5,y:2.2}],24,e.keep(El()));ie.points.material.opacity=.06,ie.points.material.size=2.2,e.finish();let ae=bl,oe=0,se=0;return{group:e.group,frame(e){for(oe+=e,C.opacity=.18+.14*(.5+.5*Math.sin(oe*2.2)),T.opacity=.2+.15*(.5+.5*Math.sin(oe*2.2));ae<bl;)ae++,re.burst();re.frame(e),ie.frame(e),se+=e,se>.1&&(se=0,Pl(d,u.width,u.height,oe),f.needsUpdate=!0);let t=Date.now()/1e3;ee.rotation.z=-(t%60/60)*Math.PI*2,x.rotation.z=-(t%720/720)*Math.PI*2},dispose:()=>{Pc.delete(m),e.dispose()}}}function Il(e,n){let r=e.kit,i=r.keep(new t(26,12).translate(0,7,0)),a=n.domElement.clientWidth>0&&n.domElement.clientWidth<800,o=r.keep(new Ge(i,{textureWidth:a?384:640,textureHeight:a?224:360,clipBias:.001,multisample:0})),s=o.material;s.colorWrite=!1,s.depthWrite=!1,o.position.y=.52,o.rotation.x=-F,o.renderOrder=1;let c=o.getRenderTarget();c.texture.type=x,e.group.add(o);let l=[],u=o.onBeforeRender.bind(o),d=new E,p={value:0},m=new f(Vc[0].x+Wc.x,Vc[0].z+Wc.z),h=-1;return o.onBeforeRender=(...t)=>{if(t[1].overrideMaterial)return;let n=t[2],r=e.light.clock.value;if(n.position.y<.56||n.position.y>12)p.value=0;else if(!(d.equals(n.matrixWorld)&&r-h<.095&&p.value===1)){h=r,d.copy(n.matrixWorld);for(let e of l)e.visible=!1;try{u(...t),p.value=1}finally{for(let e of l)e.visible=!0}}},(t,n)=>{let i=r.keep(new D({transparent:!0,depthWrite:!1,uniforms:{clock:e.light.clock,spout:{value:m},tint:{value:t},coverage:{value:n},projected:s.uniforms.textureMatrix,image:{value:c.texture},activeMirror:p},vertexShader:`
        varying vec3 point;
        varying vec4 mirrorUV;
        uniform mat4 projected;
        void main(){
          vec4 p=modelMatrix*vec4(position,1.);
          point=p.xyz;
          mirrorUV=projected*vec4(p.x,-p.z,0.,1.);
          gl_Position=projectionMatrix*viewMatrix*p;
        }`,fragmentShader:`
        uniform float clock,coverage,activeMirror;
        uniform vec2 spout;
        uniform vec3 tint;
        uniform sampler2D image;
        varying vec3 point;
        varying vec4 mirrorUV;
        float lobe(float a,float r) {return exp2(-a*a/(r*r));}
        void main(){
          vec2 p=point.xz;
          float t=clock;
          vec2 uv=p*vec2(1.3,1.);
          float h=cos(8.4*uv.y-1.3*t+1.9*uv.x)+.5*sin(11.3*uv.x+2.*t+1.08*uv.y);
          vec2 slope=.032*vec2(sin(dot(uv,vec2(6.6,4.3))+1.5*t+h),sin(dot(uv,vec2(-2.4,11.8))-.91*t+h));
          slope+=.019*vec2(sin(dot(uv,vec2(17.2,-12.6))+2.5*t),cos(21.4*uv.y+6.85*uv.x+t));
          slope+=.008*vec2(sin(26.*uv.y+26.*uv.x-t),sin(38.*uv.y-27.11*uv.x+3.*t));
          float splash=0.;
          if(point.y>.8){
            vec2 delta=vec2(mod(p.x-spout.x+1.,2.)-1.,p.y-spout.y);
            float r=length(delta);
            splash=lobe(r,.14);
            slope+=.13*delta/max(.01,r)*cos(r*52.-clock*8.)*lobe(r,.43);
          }
          vec3 v=normalize(cameraPosition-point);
          vec3 n=normalize(vec3(slope.x,1.,slope.y));
          vec3 R=reflect(-v,n);
          float edge=pow(1.-clamp(dot(v,n),0.,1.),3.);
          vec2 st=mirrorUV.xy/max(.01,mirrorUV.w)+slope*vec2(.148,.32);
          vec3 valley=vec3(.29,.349,.514);
          vec3 sky=mix(valley,texture2D(image,clamp(st,.003,.997)).rgb,activeMirror);
          float warm=lobe(abs(p.x)-4.58,.83)*lobe(p.y+6.84,2.5)+lobe(p.x-10.13,1.06)*lobe(p.y+5.83,1.42);
          float glint=pow(max(0.,dot(R,normalize(vec3(-.52,.215,-1.)))),480.);
          float caustic=pow(.5+.5*sin((slope.x+slope.y)*20.+h*2.),6.);
          float film=clamp(.197+.73*edge+.66*length(slope),.145,.93);
          vec3 body=tint*(.51+.088*h+.097*caustic)+vec3(.06,.12,.173)*.55;
          vec3 hot=vec3(1.,.536,.204);
          vec3 water=mix(body,sky*1.17,film)+hot*warm*(.062+.14*caustic);
          water+=vec3(.51,.63,.76)*splash*(.5+.46*sin(h*8.));
          water+=vec3(.91,.82,.69)*glint*.53;
          gl_FragColor=vec4(water,mix(coverage,1.,film));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));return l.push(i),i}}var Ll=N(5779754),Rl=N(9589557),zl=N(14394981),Bl=L(3556178,.17),Vl=_n(6185833),Hl=_n(10262922),Ul=R(16756824,1.89),Wl=R(16743986,1.26),Gl=[[-7.18,-6.26],[8.452,-.154],[-12.48,.51],[12.61,1.53],[-4.49,5.57],[4.49,5.57],[-9.65,9.36],[9.65,9.36],[5.99,2.14],[-5.99,2.14]],Kl=`
  float x=abs(p.x);
  vec3 warm=vec3(1.,.411,.107);
  vec3 orange=vec3(1.,.18,.021);
  float eaves=boxMask(p.xz-vec2(0.,-7.1),vec2(7.4,2.56),.22)*step(p.y,3.86);
  float shadeTrees=boxMask(vec2(x-10.,p.z-4.14),vec2(4.8,4.9),.72);
  float stoneLight=0.;
  float wet=0.;
  ${Gl.map(([e,t])=>`
    {
      vec3 v=p-vec3(${e},1.625,${t});
      stoneLight+=halo(v,1.23);
      vec2 ref=v.xz+reflected.xz*max(0.,-v.y)/max(.14,reflected.y);
      wet+=beam(length(ref),.57);
    }`).join(``)}
  float pendant=halo(vec3(repeatGap(p.x,4.66),p.y-3.06,p.z+5.17),1.41)*step(x,5.99);
  float room=beam(p.z-11.65,1.92)*(1.11-.66*beam(repeatGap(x,3.95),.42));
  float hut=halo(p-vec3(9.39,2.5,-8.),1.77)+halo(p-vec3(11.83,2.1,-8.3),1.21);
  float fence=beam(x-13.25,1.21)*beam(repeatGap(p.z,3.4),1.69);
  float rocks=beam(p.z+5.5,.66)+beam(x-6.47,.55)*beam(p.z+9.3,4.);
  float path=beam(x-1.65,.64)*smoothstep(-.5,.43,p.z);
  float flicker=.961+.039*sin(4.36*clock+p.z)+.026*cos(2.62*clock-p.x);
  direct*=1.-.82*eaves-.26*shadeTrees;
  fill*=1.-.41*eaves;
  addLight+=warm*(1.97*stoneLight+1.43*pendant+1.13*room+1.1*hut+.42*fence+.28*path)*flicker;
  addLight+=orange*(shadeTrees*.273+.46*rocks)*flicker;
  if(p.y<.78){
    base*=mix(vec3(1.),clamp(tile(planar*.65,vec2(.5))*4.19,.35,1.72),.74*grainReady);
    if(up>.75){
      vec2 q=p.xz+reflected.xz*2.24/max(.087,reflected.y);
      float pools=.42*beam(repeatGap(q.x,4.66),.363)*beam(q.y+5.17,.5)*step(abs(q.x),6.);
      float smoothRock=tile(p.xz*.68,vec2(.5)).r;
      shine+=warm*(.315*wet+pools)*(.26+3.2*smoothRock);
      shine+=vec3(.061,.105,.191)*(.16+.63*rim+smoothRock);
    }
  }else{
    if(emission<.1 && gloss<.06) base*=mix(vec3(1.),tile(planar*.58,vec2(.5,.0))*1.38,grainReady*.49);
    if(plant){
      float led=beam(p.y-3.9,2.27)*(.67+.19*sin(p.x*2.7+p.z*3.1));
      addLight+=vec3(.72,.46,.125)*led;
      fill+=vec3(.285,.247,.232);
      float redLeaf=smoothstep(.06,.38,base.r-base.g);
      float lightness=smoothstep(.5,.916,sin(.7*p.x+1.76*p.y+.68*p.z)*.5+.5);
      base*=mix(vec3(1.),vec3(.246+.264*lightness,.586+.242*lightness,.83),redLeaf);
      base+=redLeaf*vec3(.014,.004,.006);
      shine=vec3(.008,.004,.002);
    }
  }
`;function ql(e){let t=new jn({floor:Lc,sky:11386866,bounce:10716808,key:16765118,direction:[-.45,.52,-1],ambient:.58,sun:.59,foliage:!0,illuminate:Kl,cut:`
      if(sceneFocus.w>.5){
        if(cameraPosition.z>11.49&&scenePos.z>10.88&&scenePos.y>.61)discard;
        if(abs(cameraPosition.x)>13.16&&sign(cameraPosition.x)*scenePos.x>12.9&&scenePos.y>.67)discard;
        if(cameraPosition.y>4.86&&scenePos.y>3.32&&abs(scenePos.x)<7.86&&scenePos.z< -4.35)discard;
        if(scenePos.y>.76&&distance(cameraPosition,scenePos)<1.15)discard;
        if(cameraPosition.x>7.95&&cameraPosition.z< -8.22&&scenePos.x>7.78&&scenePos.z< -8.1&&scenePos.y>.68&&
          (sceneFocus.x<8.08||sceneFocus.z> -8.53))discard;
      }
    `});Mn(t,`mountain`);let n=Ml(Il(t,e));return $l(t),Ql(t),Xl(t),Yl(t),t.finish(n)}function Jl(e,t,n,r,i,a,o){let s=e.model;s.rod(Ll,[t,n+a*.5,r],[t,n+a*.5+o,r],.013),s.lathe(Ul,t,n,r,[[i*.59,-a*.47],[i*.88,-a*.394],[i,-a*.28],[i,a*.28],[i*.88,a*.394],[i*.59,a*.47]],16);for(let e=-3;e<=3;e++)s.ring(Wl,t,n+e*a*.086,r,i*1.009,.008);for(let e of[-1,1])s.disc(Ll,t,n+e*a*.478,r,i*.67,.066);e.gleam(t,n,r,i*10.75,16743212,.78)}function Yl(e){let t=e.model;for(let[n,r]of Gl){t.lathe(Hl,n,Lc,r,[[.392,0],[.356,.071],[.335,.094],[.256,.132],[.264,.186],[.167,.213],[.126,.298],[.112,.633],[.16,.673],[.17,.706],[.28,.814],[.283,.874],[.19,.88]],8),t.disc(Tn,n,1.658,r,.186,.374);for(let e=0;e<6;e++){let i=e*P/6;t.box(Vl,n+Math.sin(i)*.207,1.669,r+Math.cos(i)*.207,.064,.391,.054,-i)}t.lathe(Vl,n,1.822,r,[[.139,0],[.31,.014],[.46,.052],[.47,.079],[.311,.106],[.18,.171],[.079,.256],[.117,.36],[.039,.414],[.007,.493]],6),t.disc(Hl,n,1.818,r,.29,.067),e.gleam(n,1.656,r,2.17,16746284,.98),e.shade(n,r,.932,1.047,.92)}for(let n of[-1,1])for(let r=0;r<6;r++){let i=.158+r*1.92,a=n*1.689;t.box(Rl,a,.666,i,.212,.132,.212),t.box(Ul,a,.761,i,.18,.15,.18),t.box(Ll,a,.85,i,.248,.04,.248);for(let e of[-1,1])for(let n of[-1,1])t.box(Ll,a+.09*e,.756,i+.09*n,.022,.143,.022);e.shade(a,i,.394,.353,.64),e.gleam(a,.772,i,.993,16748598,.92)}}function Xl(e){let t=e.model,n=-7.075;for(let r of[-1,1]){for(let i of[-1,1]){let a=6.6*i,o=n+1.726*r;t.box(Rl,a,2.109,o,.274,3.12,.274),t.box(Ll,a,.793,o,.343,.384,.343);for(let e of[.983,2.985,3.299])t.box(z,a,e,o,.301,.07,.304);t.rod(Rl,[a,2.773,o],[a-i*.789,3.623,o],.097),t.rod(Rl,[a,2.773,o],[a,3.623,o-.793*r],.097),t.box(Ll,a,3.373,o,.577,.156,.486),t.box(Rl,a,3.515,o,.963,.13,.682),t.box(zl,a,3.611,o,1.292,.069,.819),e.shade(a,o,.849,.787,.93)}t.box(Ll,0,3.688,n+r*1.726,14.79,.24,.264),t.box(Rl,0,3.591,n+r*1.726,14.718,.059,.318),t.box(Wl,0,3.705,n+r*1.895,14.54,.019,.029);let i=.362;t.box(Rl,0,4.137,n+r*1.294,15.27,.128,2.885,0,r*i),t.box(Bl,0,4.244,n+r*1.294,15.464,.136,2.91,0,r*i),t.box(Ll,0,3.627,n+r*2.588,15.38,.177,.125),t.box(zl,0,3.55,n+r*2.61,15.31,.039,.168);for(let e=-23;e<=23;e++){let a=e*.326;t.box(zl,a,4.021999999999999,n+r*1.312,.092,.104,2.852,0,r*i);let o=[a,4.746,n],s=[a,3.742,n+r*2.695];t.rod(Bl,o,s,.079),t.disc(Vl,a,3.744,n+r*2.712,.081,.052,F),t.disc(Zl,a,3.744,n+r*2.748,.041,.018,F)}for(let e=1;e<=5;e++)t.box(Bl,0,4.762-e*.172,n+e*.457*r,15.372,.028,.123,0,r*i);for(let t=-1;t<=1;t++){let i=t*4.66;(r===1||t!==0)&&Jl(e,i,t===0?2.977:3.029,n+r*1.953,t===0?.244:.211,t===0?.662:.55,.521)}t.box(Ll,6.6*r,3.732,n,.236,.19,4.401),t.box(Rl,6.6*r,4.208,n,.241,.798,.216)}t.rod(Bl,[-7.838,4.774,n],[7.838,4.774,n],.136),t.rod(Vl,[-7.627,4.87,n],[7.627,4.87,n],.069)}var Zl=L(7955023,.23);function Ql(e){let t=e.model,n=A(853),r=new h(1,0),i=(i,a,o)=>{for(let s=0;s<10;s++){let c=s*2.4,l=o*n()*.93,u=(.23+n()*.63)*o,d=i+Math.cos(c)*l,f=a+Math.sin(c)*l;t.add(r,e.kit.m(d,Lc+.116,f,u,u*(.7+n()*.63),u*.8,c,n()*.64,n()*.43),s%3==0?Hl:Vl)}for(let t=0;t<8;t++){let r=t*2.4;Ln(e,i+Math.sin(r)*o,Lc+.013,a+Math.cos(r)*o,o*(.37+.46*n()),t%3==0?3:1)}e.shade(i,a,o*2.37,o*2.1,.88)};for(let a of[-1,1]){for(let[t,n,r,o]of[[6.75,4.56,6.373,-2.55],[11.716,7.67,5.334,-.71],[13.126,-.087,6.54,-1.365]])i(a*t,n,1.023),In(e,n>6?`pine`:`maple`,t*a,Lc,n,r+a*.31,o*a);for(let[e,t]of[[4.921,8.236],[7.831,2.361],[9.147,4.624],[11.619,3.014]])i(a*e,t,.548+n()*.3);for(let t of[-13.14,-7.83,2.1,8.14])In(e,t===-7.83?`maple`:`pine`,a*(14.773+n()),-.532,t,7+n()*3,-2.41*a);for(let r=0;r<16;r++){let i=13.44*a,o=-12.04+r*1.55;t.rod(Ll,[i,Lc,o],[i,2.887,o],.063),Ln(e,i,Lc,o,.367+n()*.315),r%3==1&&Jl(e,i-a*.151,2.25,o,.148,.477,.32)}for(let e of[1.02,2.287,2.86])t.box(Rl,a*13.43,e,-.426,.16,.077,24.46);for(let i=0;i<14;i++){let o=i/13,s=a*(1.955+9.438*o),c=3.42-4.61*o+.397*Math.sin(P*o);t.add(r,e.kit.m(s,.596,c,.397+n()*.085,.032,.327+n()*.096,n()*P),i%2==0?Vl:Hl)}for(let e=0;e<17;e++){let n=.352+e*.673,r=1.279+.033*Math.cos(e*1.63);t.soft(Vl,a*r,.611,n,.163,.043,.622,.021),t.soft(Ll,a*1.428,.618,n,.064,.036,.667,.013)}}for(let e=0;e<14;e++){let n=.48+.823*e;for(let r=0;r<3;r++){let i=(r-1)*.786;t.soft(e%3==0?_n(11180935):_n(8550247),i,.586,n,.773,.032,.798,.011)}}for(let[t,n,r]of[[-10.64,-6.276,4.95],[-6.97,-12.957,4.283],[7.07,-13.445,5.841]])In(e,t<-9?`maple`:`pine`,t,Lc-.39,n,r,t<0?.98:-.946),i(t,n,.668);Rn(e,Lc+.018)}function $l(e){let t=e.model,n=(e,n,r,i,a,o,s)=>{let c=R(16757092,.69);t.box(Ll,e,n,r,i+.181,a+.214,.071),t.box(c,e,n,r+o*.048,i,a,.029);for(let c=0;c<=s;c++){let l=e-i/2+c*i/s;t.box(Rl,l,n,r+o*.078,c%4==0?.062:.024,a+.083,.046)}for(let s=-3;s<=3;s++)t.box(Rl,e,n+s*a/6,r+o*.092,i+.058,s===-2?.072:.029,.029);t.box(Ll,e,n-a/2-.068,r+o*.033,i+.329,.091,.191)};for(let r of[-1,1]){for(let i=0;i<3;i++){let a=(3.438+i*3.97)*r;n(a,2.291,11.844,3.392,1.896,-1,12),t.box(Ll,a-r*1.99,2.512,11.771,.223,3.851,.226),Jl(e,a-r*1.856,3.235,11.335,.237,.713,.905)}t.box(Ll,r*1.05,1.914,11.812,.149,2.683,.138);for(let e of[0,1,2])t.box(Rl,r*(.303+e*.239),1.234,11.885,.044,1.27,.038)}t.box(Ll,0,3.44,11.761,27.24,.187,.238),t.box(zl,0,3.531,11.618,27.35,.059,.057),t.box(Ll,0,4.312,11.112,27.419,.131,.218);for(let e=-36;e<=36;e++)t.box(Rl,e*.374,4.49,11.623,.109,.164,1.51,0,-.255);n(11.612,2.118,-8.296,2.171,1.177,1,8),t.box(Ll,10.621,3.355,-8.262,5.384,.151,.155),t.box(Ll,10.621,4.019,-7.827,5.861,.138,.149);for(let e=0;e<15;e++)t.box(Rl,8.09+e*.364,3.798,-8.133,.094,.101,.999,0,-.099);for(let e of[8.094,10.148,13.017])t.box(Rl,e,2.093,-8.316,.166,2.982,.136);for(let t of[8.346,10.293])Jl(e,t,2.798,-8.019,.157,.53,.596);let r=e.kit.keep(new y({color:14217471,transparent:!0,opacity:.45,depthWrite:!1}));for(let{x:n,z:i}of Vc){e.shade(n,i,1.35,1.197,.92),t.ring(z,n,.908,i,.625,.023),t.ring(L(3623501,.341),n,.752,i,.612,.046);let a=n+.54,o=i+.732,s=n+Wc.x,c=i+Wc.z;for(let e of[.794,1.237,1.542])t.ring(Ll,a,e,o,.052,.011);t.rod(zl,[a,1.717,o+.028],[s,1.637,c],.055),t.rod(Ll,[s,1.637,c+.001],[s-.002,1.636,c-.004],.039),t.rod(L(9080890,.21),[a,Lc,o],[a,1.746,o],.053),e.kit.add(r,e.kit.m(s,1.29,c,.033,.66,.033));for(let e=0;e<3;e++)t.ring(Ll,a,1.579+e*.018,o,.055,.009);for(let e=0;e<10;e++){let r=e*P/10;t.oval(L(3887955),n+.59*Math.sin(r),.832,i+.59*Math.cos(r),.038,.053,.038)}}for(let t=0;t<6;t++)e.shade(-12.7+t*1.1,-10.4,.761,1.37,.87);for(let[n,r]of[[-10.56,-2.355],[-8.497,-2.231],[11.831,-.553],[-11.327,1.39]]){t.soft(zl,n,.918,r,.479,.075,.295,.034);for(let e of[-1,1])t.box(Rl,n+.177*e,.756,r,.051,.314,.268,0,0,e*.117);t.lathe(zl,n-.499,Lc,r,[[.158,.01],[.207,.218],[.196,.233],[.18,.228],[.137,.016],[.001,.016]],16);for(let e of[.661,.778])t.ring(z,n-.499,e,r,e>.7?.202:.177,.008);e.shade(n-.221,r,.946,.5,.81)}}var eu=N(15119222),tu=N(6960928),nu=N(12684118),ru=N(9787445),iu=R(16751936,1.63),au=R(16764537,1.48),ou=L(3748148,.21),su=_n(4998723),cu=`
  vec3 amber=vec3(1.,.462,.148), fire=vec3(1.,.166,.031);
  vec2 wall=vec2(4.,3.)-abs(p.xz);
  float corner=min(wall.x,wall.y);
  float medallion=length(p.yz-vec2(1.756,.18));
  float backlight=beam(medallion-1.022,.138)*beam(p.x-3.85,.4);
  float salt=beam(p.x-3.78,1.26)*beam(p.y-1.57,1.68)*beam(p.z-.31,2.3);
  float twinkle=.952+.038*sin(clock*4.3)+.019*cos(clock*7.6);
  float stove=twinkle*halo(p-vec3(3.08,.943,-2.09),.67);
  float flue=beam(p.z+2.815,.31)*beam(p.x-3.07,.716);
  float wallWash=beam(p.y-2.88,.39)*beam(corner,.465);
  float lamp=halo(vec3(abs(p.x)-3.55,p.y-2.19,p.z-2.72),.739);
  float tier=0.;
  float lip=0.;
  for(int i=0;i<3;i++){
    vec2 delta=p.yz-vec2(.322+.42*float(i),.889+.7*float(i));
    tier+=beam(length(delta),.27)*(1.-smoothstep(.012,.11,delta.y));
    lip+=beam(delta.y+.073,.079)*beam(delta.x,.11);
  }
  float slats=beam(p.z-2.846,.394)*beam(p.y-2.092,.182);
  float cornerLamp=halo(p-vec3(-3.64,1.996,-2.57),.97);
  float glossBand=smoothstep(.06,.38,gloss);
  shadow*=.55+.45*smoothstep(.0,.48,corner+min(p.y,3.2-p.y)*.177);
  fill*=.6+.36*smoothstep(.0,1.4,p.y);
  shine*=.28;
  addLight+=amber*(salt*.72+wallWash*1.49+slats*1.372+lamp*2.17+tier*1.5+lip*1.17+cornerLamp*1.48);
  addLight+=fire*stove*2.39+amber*flue*.46;
  if(p.x>3.6){
    addLight+=vec3(1.,.612,.267)*(.18+backlight*1.49);
    if(medallion<.968){
      addLight+=vec3(.32,.39,.505);
      shine+=vec3(.032,.014,.002)*rim;
    }
  }
  if(p.z< -2.6){
    addLight+=vec3(.27,.296,.345)*beam(p.x-1.46,1.24)*beam(p.y-1.95,1.2);
    addLight+=amber*.73*beam(p.y-1.36,1.98)*beam(abs(p.x+1.55)-1.82,.18);
  }
  if(p.x< -3.8)addLight+=vec3(.64,.44,.31)*beam(p.y-1.877,.729);
  if(up>.84){
    shine+=vec3(.068,.026,.009)*rim*beam(p.z-.04,1.197)+amber*glossBand*.174;
    if(p.y<.011){
      addLight+=amber*(.48*beam(p.z-.69,.429)+.72*beam(p.x-3.74,1.11)*beam(p.z,2.));
      shine+=fire*.083*beam(p.x-3.09,.592)*beam(p.z+1.68,.862);
    }
  }
  if(plant){shine=vec3(0.);fill+=vec3(.32,.41,.21);}
`;function lu(){let e=new jn({room:[$.x1,$.z1,$.h,.225],sky:16766369,bounce:15311210,key:16768949,direction:[.26,.72,.57],sun:.27,ambient:.43,foliage:!0,illuminate:cu,cut:`
      if(sceneFocus.w>.5&&cameraPosition.y>3.18&&scenePos.y>2.386)discard;
    `});return uu(e),pu(e),fu(e),mu(e),e.dust(52,[.11,2.51,-.31],[7.32,.93,4.376],16764018,.36,.102,.014),e.finish(Fl())}function uu(e){let t=e.model,n=A(532),r=[N(12617297),N(13998689),N(12354119),N(11827270)],i=()=>r[Math.floor(n()*r.length)];t.box(2823696,0,-.083,0,8.05,.073,6.1),t.box(3743251,0,3.281,0,8.052,.141,6.124);for(let e of[-1,1])t.box(2757648,4.047*e,1.584,0,.077,3.299,6.108),t.box(2823953,0,1.584,3.051*e,8.136,3.302,.078);for(let e=0;e<50;e++){let n=-3.92+.16*e;t.box(i(),n,-.027,-.977,.154,.054,4.051);for(let e of[-2.658,.535])t.disc(4796704,n,-.001,e,.012,.005);t.box(e%2?tu:ru,n,3.185,0,.134,.062,6);for(let r of[-1,1])t.box(e%3?nu:i(),n,1.6,r*3.012,.156,3.204,.051)}for(let e=0;e<40;e++){let n=(e+.5)*.15-3;for(let e of[-1,1])t.box(i(),e*4.008,1.6,n,.038,3.2,.145)}for(let e of[-1,1]){t.box(tu,0,3.078,e*2.897,7.996,.144,.162),t.box(tu,e*3.898,3.078,0,.161,.144,6),t.box(iu,0,3.003,e*2.931,7.839,.018,.02),t.box(iu,e*3.936,3.003,0,.021,.018,5.85),t.box(tu,e*3.966,.067,0,.049,.134,5.986),t.box(tu,0,.067,e*2.955,7.942,.134,.052);for(let n of[-1,1])t.box(tu,e*3.912,1.51,n*2.925,.142,3.108,.126);t.box(ru,0,3.103,e*1.257,7.857,.119,.108)}for(let r=0;r<76;r++){let i=(n()-.5)*7.717,a=(n()-.5)*5.48;t.disc(au,i,3.153,a,.009+n()*.011,.017),r%4==0&&e.gleam(i,3.111,a,.475,16759394,.58)}for(let e of[-1,1]){let n=$c.x+e*1.813,r=$c.y;t.box(z,n,r,-2.906,.018,2.454,.025),t.box(iu,n+.086*e,r,-2.895,.015,2.55,.021),t.box(z,$c.x,r+e*1.216,-2.911,3.635,.019,.026),t.box(ru,1.557,1.953+e*.436,-2.923,1.51,.073,.066),t.box(ru,1.557+e*.744,1.954,-2.923,.079,.921,.069)}t.box(tu,1.466,1.344,-2.822,1.664,.066,.291),t.box(iu,1.466,1.299,-2.827,1.295,.017,.027);for(let e=0;e<3;e++)t.soft(I(e%2==0?15058062:15855848),1.16,1.412+e*.067,-2.828,.448,.076,.236,.035);t.ring(z,-3.971,2.25,.2,.314,.018,0,F),t.ring(tu,-3.986,2.25,.2,.343,.034,0,F),t.box(du,-3.978,1.702,1,.011,.552,.391);for(let e of[-1,1])t.box(z,-3.943,1.222,-1.7+e*.326,.027,.934,.023),t.box(z,-3.943,1.222+e*.462,-1.7,.027,.018,.656),t.box(iu,-3.953,1.006,-1.7+e*.433,.016,1.981,.016);t.box(du,-3.946,1.222,-1.7,.014,.884,.631);for(let e=-2;e<=2;e++)t.box(tu,-3.94,1.226,-1.7+.123*e,.02,.914,.021)}var du=L(4406837,.29);function fu(e){let t=e.model,n=A(2984);t.box(tu,3.945,1.487,.217,.102,2.942,3.094);for(let e=0;e<13;e++){let r=e%2==0?7:8,i=-1.289;for(let a=0;a<r;a++){let o=e%2&&(a===0||a===r-1)?.216:.432,s=R([15434308,15570778,13923140,13664086,12804674][Math.floor(n()*5)],n()*.44+.14);t.soft(s,3.866+n()*.012,.14+e*.221,i+o/2,.08,.212,o-.012,.018),i+=o}}for(let e of[-1,1])t.box(eu,3.841,1.479,.222+1.542*e,.133,2.931,.062);for(let[e,n,r,i]of[[3.784,1.058,.064,tu],[3.765,1.117,.017,z],[3.784,1.013,.026,au],[3.713,.957,.047,tu],[3.674,.958,.012,z]])t.ring(i,e,1.756,.18,n,r,0,-F);let r=e.kit.mesh(e.kit.keep(new Me(.949,80)),e.kit.lambert({map:e.light.image(new URL(new URL(`marquetry-0m6_z0sm.webp`,import.meta.url).href,``+import.meta.url).href)}));r.rotation.y=-F,r.position.set(3.739,1.756,.18);for(let n of[-1.35,1.779])e.gleam(3.725,1.76,n,1.198,16746809,.15),t.box(iu,3.802,1.501,n,.028,2.832,.024)}function pu(e){let t=e.model;for(let{z:e,y:n}of Yc){t.box(4268560,0,n-.213,e+.354,7.96,.314,.681);for(let r=0;r<6;r++)t.soft(r%3==0?nu:eu,0,n-.029,e+.052+r*.117,7.932,.058,.112,.009);for(let r=0;r<3;r++)t.box(r%2==0?ru:nu,0,n-.344+r*.087,e+.011,7.907,.078,.036);t.box(iu,0,n-.092,e+.024,7.811,.037,.019),t.box(tu,0,n-.054,e-.023,7.954,.081,.056),t.box(eu,0,n-.031,e-.062,7.954,.054,.033);for(let r=0;r<13;r++)t.box(tu,(r-6)*.64,n-.249,e-.016,.04,.336,.024)}for(let e=0;e<4;e++)t.soft(eu,0,1.526+e*.144,2.824,7.38,.13,.087,.016);t.box(iu,0,2.073,2.92,7.307,.038,.038);for(let n of[-1,1]){for(let e of[.49,1.883,3.241])t.box(tu,e*n,1.781,2.901,.094,.661,.104);let r=3.53*n;for(let e of[1.973,2.658])t.disc(tu,r,e,2.695,.164,.056);t.disc(Tn,r,2.316,2.695,.125,.672);for(let e=0;e<10;e++){let n=P*e/10;t.box(ru,r+Math.sin(n)*.146,2.316,2.695+Math.cos(n)*.146,.026,.701,.026,n)}for(let e of[2.143,2.496])t.ring(z,r,e,2.695,.156,.011);e.gleam(r,2.316,2.55,1.442,16756062,.583)}for(let[e,n,r]of[[3.589,.84,1.937],[-3.652,.42,1.272],[-3.651,1.26,2.628]]){t.soft(I(15525332),e,n+.032,r,.377,.063,.435,.03);for(let i of[-1,1])t.disc(I(16770998),e+i*.096,n+.158,r,.091,.422,F),t.ring(I(15189681),e+i*.096,n+.158,r-.213,.056,.006,0),t.ring(I(12096372),e+i*.096,n+.158,r-.213,.032,.004,0)}for(let e=0;e<11;e++)t.box(ru,0,2.157+e*.077,2.948,7.673,.036,.065)}function mu(e){let t=e.model,n=A(2842);t.box(ou,3.953,1.51,-2.19,.059,2.97,1.566),t.box(ou,3.105,1.51,-2.964,1.668,2.97,.061);for(let e=0;e<13;e++)for(let r=0;r<4;r++)t.box(e%3?su:_n(8812146),2.474+r*.377,.159+.222*e,-2.942,.372,.216,.119+.038*n()),t.box(su,3.934,.159+.222*e,-2.804+r*.375,.127+n()*.019,.215,.369);t.disc(ou,3.116,2.066,-2.633,.108,2.162),t.box(ou,3.116,.911,-2.481,.204,.139,.337);for(let e of[1.155,2.633,2.919])t.disc(z,3.116,e,-2.633,.124,.042);for(let e of[-1,1])t.box(R(16730891,1.411),3.1+e*.365,.625,-2.15,.027,.329,.665),t.box(R(16730891,1.411),3.1,.624,-2.15+e*.365,.655,.328,.026);for(let e=0;e<9;e++){let n=e*.086-.344;for(let e of[-1,1])t.box(ou,3.1+n,.467,-2.15+e*.39,.056,.803,.043),t.box(ou,3.1+e*.39,.467,-2.15+n,.043,.803,.056)}for(let e of[.291,.52,.717,.832])for(let n of[-1,1])t.box(ou,3.1,e,-2.15+n*.39,.824,.031,.031),t.box(ou,3.1+n*.39,e,-2.15,.031,.031,.824);for(let n=0;n<16;n++){let r=n*P/16,i=3.1+.297*Math.sin(r),a=-2.15+.297*Math.cos(r);t.oval(R(16735512,1.59),i,.866,a,.061,.066,.073),n%3==0&&e.gleam(i,.897,a,.877,16738321,.41)}for(let e of[.46,.947])t.soft(eu,3.225,e,-1.55,1.528,.071,.107,.026),t.soft(eu,2.5,e,-2.217,.106,.074,1.43,.026);let r=2.15,i=-1.748;t.lathe(eu,r,0,i,[[.144,0],[.174,.272],[.15,.281],[.13,.037],[.015,.038]],20),t.disc(L(6652286,.422),r,.179,i,.144,.026);for(let e of[.06,.224])t.ring(z,r,e,i,.146+e*.124,.009);t.rod(tu,[2.134,.141,-1.678],[2.377,.542,-1.428],.019),t.oval(ru,2.129,.196,-1.684,.112,.052,.077),e.shade(r,i,.442,.387,.95),e.shade(3.1,-2.09,1.022,.995,.98);for(let e of[.731,1.113]){t.rod(z,[e,1.251,-2.934],[e,1.25,-2.718],.022),t.box(nu,e,1.111,-2.789,.047,.272,.051);for(let n=0;n<6;n++)t.plane(En(10329686,.006),e+.094*Math.sin(n*2.6),.856,-2.757+.054*Math.cos(n*2.4),.44,.527,n*.45,.074,Math.PI-.392+n*.094,3)}}function hu(){let e=null,t=null,n=null,r=null,i=Sl(),a=!1,o=()=>{if(!e)try{e=new AudioContext,t=e.createGain(),n=Fi(e,t.gain,.22,`sfx`),t.connect(e.destination),r=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let i=r.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1}catch{return null}return e.state===`suspended`&&e.resume().catch(()=>{}),e},s=(e,n,i,a,o,s,c)=>{if(!r||!t)return;let l=e.currentTime+a,u=e.createBufferSource();u.buffer=r;let d=e.createBiquadFilter();d.type=`bandpass`,d.frequency.setValueAtTime(n,l),d.frequency.exponentialRampToValueAtTime(n*.6,l+s),d.Q.value=i;let f=e.createGain();f.gain.setValueAtTime(1e-4,l),f.gain.exponentialRampToValueAtTime(c,l+o),f.gain.exponentialRampToValueAtTime(1e-4,l+s),u.connect(d).connect(f).connect(t),u.start(l,Math.random()*1.5),u.stop(l+s+.05)};return{at(){if(a)return;let e=Sl();if(e===i)return;i=e;let t=o();t&&(s(t,5200,1.2,0,.01,.35,.9),s(t,2400,.7,.05,.25,2.8,.7))},stop(){a||(a=!0,n?.(),e?.close().catch(()=>{}),e=null)}}}var gu=`raid`,_u=`runway`,vu=[{id:He,label:`いつもの部屋`,overview:[14,14],spawn:{x:0,z:-8,ry:Math.PI,yaw:Math.PI,pitch:.105},ground:$e,seats:gt,sound:qi(`room`)},{id:`chill`,label:`たそがれの島`,spawn:Er,ground:Tr,overview:[10,11],seats:Oi,look:ki,mirror:Di,build:wi,sound:Wi},jo,{id:gu,label:`レイドの闘技場`,spawn:Po,ground:Io,overview:[Mo,Mo],seats:[],look:Lo,build:qo,sound:qi(`raid`)},{id:_u,label:`ランウェイ`,interior:{...rs,x0:-7.24,x1:7.24,h:8.07},spawn:{...as,pitch:.095},ground:us,seats:ss(),look:ds,build:As,sound:qi(`runway`)},{id:`gym`,label:`体育館`,interior:O,spawn:zt,ground:It,seats:Kt,look:Jt,build:wc,sound:qi(`gym`),doors:[...Bt,...ac],spots:Ut,hello:`「体育館」に来ました。ボールのそばで F を押すと持てます（もう一度 F で投げる、R で真上にトス）。飛んでいるボールには F でアタックやレシーブ。奥の壁の「バレーボール部 部室」のドアに歩いて入ると部室に、「体育倉庫」のドアに歩いて入ると体育倉庫に行けます。ベンチの横の作戦ボードの前で F を押すと、作戦ボードが開きます`},{id:wt,label:`バレーボール部の部室`,interior:{...k,x0:k.x0+.55,z0:k.z0+.55},spawn:Rt,ground:Lt,seats:qt,look:Yt,build:Ec,sound:qi(`club`),doors:Vt,inside:`gym`,spots:Wt,hello:`バレーボール部の部室に来ました。ベンチには F で座れます。ホワイトボードの前で F を押すと、作戦ボードが開きます。ドアに歩いて入ると、体育館に戻れます`},{id:js,label:`体育倉庫`,interior:q,spawn:ic,ground:rc,seats:sc,look:cc,build:Oc,sound:qi(`store`),doors:oc,inside:`gym`,hello:`体育倉庫に来ました。マットのそばで F を押すと寝ころべます（2人まで並べます）。積んだマットのすき間にも入れます。跳び箱のそばで F を押すと中に入って、すき間から外をのぞけます。ドアに歩いて入ると、体育館に戻れます`},{id:Fc,overview:[13.6,12.8],label:`温泉`,spawn:dl,ground:cl,seats:hl,look:Cl,build:ql,sound:qi(`onsen`),doors:pl,get hello(){return`「温泉」に来ました。お湯やチェアのそばで F を押すと入れます。今日の日替わりの湯は「${yl(new Date).name}」。露天風呂の奥、「サウナ」のドアに歩いて入るとサウナに行けます`}},{id:Ic,label:`サウナ`,interior:{...$,z1:$.z1-.19},spawn:fl,ground:ul,seats:gl,look:wl,mirror:$c,build:lu,sound:hu,doors:ml,spots:_l,inside:Fc,hello:`サウナに来ました。段には F で座れます。ストーブの前で F でロウリュ、前の光る丸で F で熱波師になれます。ドアに歩いて入ると露天風呂に戻れます`}];function yu(e){return vu.find(t=>t.id===e)??vu[0]}var bu=`space-world`;function xu(){try{return yu(Be(localStorage.getItem(bu))).id}catch{return He}}function Su(e){try{localStorage.setItem(bu,e)}catch{}}var Cu=`space-world-sound`;function wu(){try{return localStorage.getItem(Cu)!==`off`}catch{return!0}}function Tu(e){try{localStorage.setItem(Cu,e?`on`:`off`)}catch{}}export{Je as C,Ge as E,gu as RAID_WORLD,_u as RUNWAY_WORLD,ct as S,Ic as SAUNA_WORLD,Ze as T,vu as WORLDS,ft as _,z as a,lt as b,R as c,Cn as d,F as f,A as g,N as h,jn as i,Tn as l,xu as loadWorld,wu as loadWorldSound,xl as loylySteam,_n as m,Nn as n,L as o,P as p,Mn as r,I as s,Su as saveWorld,Tu as saveWorldSound,Fn as t,En as u,Ct as v,Ye as w,yu as worldOf,ot as x,st as y};