import{$n as e,$t as t,At as n,B as r,Cr as i,Dr as a,Dt as o,G as s,Hr as c,I as l,Jn as u,Jt as d,Lr as f,Lt as p,M as m,Mt as h,Nr as g,Nt as _,Or as v,Pt as y,Q as b,R as x,Rr as S,S as C,U as w,Ut as ee,Vt as T,Xn as te,Xt as ne,Yt as re,Z as ie,Zt as ae,an as oe,at as se,b as ce,bt as le,cr as ue,d as de,en as E,et as fe,f as pe,fn as me,g as he,h as ge,hr as _e,ir as ve,it as ye,jt as be,k as xe,kr as Se,l as Ce,lr as we,nn as Te,or as Ee,p as De,pt as Oe,rn as ke,rt as Ae,sr as je,u as Me,v as Ne,w as Pe,wr as Fe,xr as Ie,y as Le,zr as Re,zt as ze}from"./three.core-DZbSONh3.js";import{n as Be}from"./three.module-BMhU2u3G.js";import{D as Ve,I as He,L as Ue,i as We,n as Ge,o as Ke,r as qe}from"./index-BcwgrnxN.js";var Je=class e extends _{constructor(n,r={}){super(n),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,a=r.color===void 0?new C(8355711):new C(r.color),o=r.textureWidth||512,s=r.textureHeight||512,l=r.clipBias||0,u=r.shader||e.ReflectorShader,d=r.multisample===void 0?4:r.multisample,f=new t,p=new S,m=new S,g=new S,_=new h,y=new S(0,0,-1),x=new Re,w=new S,ee=new S,T=new Re,te=new h,ne=new c(o,s,{samples:d,type:b}),re=new je({name:u.name===void 0?`unspecified`:u.name,uniforms:v.clone(u.uniforms),fragmentShader:u.fragmentShader,vertexShader:u.vertexShader});re.uniforms.tDiffuse.value=ne.texture,re.uniforms.color.value=a,re.uniforms.textureMatrix.value=te,this.material=re,this.onBeforeRender=function(e,t,n){let r=this.getReflectionCamera(n);if(m.setFromMatrixPosition(i.matrixWorld),g.setFromMatrixPosition(n.matrixWorld),_.extractRotation(i.matrixWorld),p.set(0,0,1),p.applyMatrix4(_),w.subVectors(m,g),w.dot(p)>0&&this.forceUpdate===!1)return;w.reflect(p).negate(),w.add(m),_.extractRotation(n.matrixWorld),y.set(0,0,-1),y.applyMatrix4(_),y.add(g),ee.subVectors(m,y),ee.reflect(p).negate(),ee.add(m),r.position.copy(w),r.up.set(0,1,0),r.up.applyMatrix4(_),r.up.reflect(p),r.lookAt(ee),r.far=n.far,r.updateMatrixWorld(),r.projectionMatrix.copy(n.projectionMatrix),te.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),te.multiply(r.projectionMatrix),te.multiply(r.matrixWorldInverse),te.multiply(i.matrixWorld),f.setFromNormalAndCoplanarPoint(p,m),f.applyMatrix4(r.matrixWorldInverse),x.set(f.normal.x,f.normal.y,f.normal.z,f.constant);let a=r.projectionMatrix;r.isOrthographicCamera?(T.x=(Math.sign(x.x)+a.elements[8])/a.elements[0],T.y=(Math.sign(x.y)+a.elements[9])/a.elements[5],T.z=-n.far,T.w=1):(T.x=(Math.sign(x.x)+a.elements[8])/a.elements[0],T.y=(Math.sign(x.y)+a.elements[9])/a.elements[5],T.z=-1,T.w=(1+a.elements[10])/a.elements[14]),x.multiplyScalar(2/x.dot(T)),a.elements[2]=x.x,a.elements[6]=x.y,r.isOrthographicCamera?(a.elements[10]=x.z-l,a.elements[14]=x.w-1):(a.elements[10]=x.z+1-l,a.elements[14]=x.w),i.visible=!1;let o=e.getRenderTarget(),s=e.xr.enabled,c=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(ne),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,r),e.xr.enabled=s,e.shadowMap.autoUpdate=c,e.setRenderTarget(o);let u=n.viewport;u!==void 0&&e.state.viewport(u),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return ne},this.dispose=function(){ne.dispose(),i.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};Je.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Ye={x:11.4,z:-1.6,depth:2.2,width:3.8,h:.16};function Xe(e,t){return Math.abs(e-Ye.x)<=Ye.depth/2&&Math.abs(t-Ye.z)<=Ye.width/2?Ye.h:0}var Ze={x:0,z:2.5,top:2.9,ring:2.45,h:.45},Qe=[`w`,`e`],$e=.9;function et(e){return e===`w`?{x:Ze.x-$e,z:Ze.z,ry:Math.PI/2}:{x:Ze.x+$e,z:Ze.z,ry:-Math.PI/2}}function tt(e,t){return Math.hypot(e-Ze.x,t-Ze.z)<=Ze.top?Ze.h:0}var nt={bound(e){e.x=pt(e.x,-13.7,13.7),e.z=pt(e.z,-13.7,13.7)},height:(e,t)=>Math.max(tt(e,t),Xe(e,t))},rt={walk:1.3,jog:2.6,run:5.4,sneak:1},it=4.3,at=17,ot=2*it/at,st=[5,5.6],ct=1+st.length;function lt(e){return e<=1?ot:2*st[Math.min(e,ct)-2]/at}function ut(e,t){let n=(t-e)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n}function dt(e){return e===`walk`||e===`jog`||e===`run`||e===`sneak`?rt[e]:0}function ft(e){return e===`crouch`||e===`sneak`||e===`sumo`}function pt(e,t,n){return Math.min(n,Math.max(t,e))}var mt=(e,t)=>Math.atan2(0-e,-13-t),ht=[{kind:`sofa`,x:-5.8,z:-9.8,ry:mt(-5.8,-9.8)},{kind:`chair`,x:-3.6,z:-11.3,ry:mt(-3.6,-11.3)},{kind:`stool`,x:3.6,z:-11.3,ry:mt(3.6,-11.3)},{kind:`bench`,x:5.8,z:-9.8,ry:mt(5.8,-9.8)}],gt={chair:.46,sofa:.42,stool:.76,bench:.44},_t={chair:{along:[0],back:.05},sofa:{along:[-.38,.38],back:.06},stool:{along:[0],back:0},bench:{along:[-.5,0,.5],back:0}};function vt(e){let t=[];for(let n of e){let e=Math.sin(n.ry),r=Math.cos(n.ry),i=Math.cos(n.ry),a=-Math.sin(n.ry),o=_t[n.kind];for(let s of o.along)t.push({x:n.x+i*s-e*o.back,z:n.z+a*s-r*o.back,y:gt[n.kind],ry:n.ry,kind:n.kind})}return t}var yt=vt(ht),bt=11496504,xt=6832422,St=4688010,Ct=2579299,wt=11829830,Tt=13134909;function Et(e){let t=new ie,n=[],r=[],i=new Map,a=(e,t)=>{let n=`${e}:${t}`,a=i.get(n);if(!a){let o=t===`metal`?new T({color:e,roughness:.35,metalness:.7}):new T({color:e,roughness:t===`cloth`?.9:.5,metalness:0});a={plain:new p({color:e}),real:o},i.set(n,a),r.push(a.plain,a.real)}return a},o=new de(1,1,1),s=new xe(1,1,1,20);r.push(o,s);let c=new Ve(1,1,1,2,.17);r.push(c);let l=(e,t,r,i,a,o,s,c,l)=>{let u=new _(t,r.plain);u.position.set(i,a,o),u.scale.set(s,c,l),e.add(u),n.push({mesh:u,plain:r.plain,real:r.real})};for(let n of e){let e=new ie;if(e.position.set(n.x,0,n.z),e.rotation.y=n.ry,t.add(e),n.kind===`chair`){let t=gt.chair;l(e,o,a(bt,`wood`),0,t-.03,0,.48,.06,.46),l(e,c,a(Tt,`cloth`),0,t-.018,.01,.46,.075,.44);for(let[n,r]of[[-.2,-.19],[.2,-.19],[-.2,.19],[.2,.19]])l(e,o,a(xt,`wood`),n,(t-.06)/2,r,.045,t-.06,.045);for(let n of[-.2,.2])l(e,o,a(xt,`wood`),n,t+.24,-.205,.045,.48,.045);l(e,c,a(bt,`wood`),0,t+.36,-.21,.49,.22,.055),l(e,c,a(Tt,`cloth`),0,t+.36,-.17,.43,.18,.045)}else if(n.kind===`sofa`){let t=gt.sofa;l(e,o,a(Ct,`cloth`),0,.14,-.02,1.7,.2,.8);for(let n of[-.38,.38])l(e,c,a(St,`cloth`),n,t-.09,.03,.74,.18,.66),l(e,c,a(St,`cloth`),n,t+.204,-.249,.742,.418,.137);l(e,c,a(Ct,`cloth`),0,t+.2,-.36,1.7,.62,.2);for(let n of[-.8,.8])l(e,c,a(Ct,`cloth`),n,t+.02,-.02,.16,.38,.8);for(let[t,n]of[[-.75,-.33],[.75,-.33],[-.75,.3],[.75,.3]])l(e,s,a(xt,`wood`),t,.02,n,.03,.04,.03)}else if(n.kind===`stool`){let t=gt.stool;l(e,s,a(Tt,`cloth`),0,t-.03,0,.2,.06,.2),l(e,s,a(wt,`metal`),0,(t-.06)/2,0,.025,t-.06,.025),l(e,s,a(wt,`metal`),0,.015,0,.22,.03,.22),l(e,s,a(wt,`metal`),0,.3,0,.16,.02,.16)}else{let t=gt.bench;l(e,o,a(bt,`wood`),0,t-.03,0,1.7,.06,.42);for(let n of[-.72,.72])l(e,o,a(xt,`wood`),n,(t-.06)/2,0,.07,t-.06,.36)}}return{group:t,parts:n,owned:r}}var Dt=`gym-wc-m`,Ot=`gym-wc-w`,kt=(e,t,n,r)=>({x0:e-n/2,x1:e+n/2,z0:t-r/2,z1:t+r/2}),At=(e,t,n)=>Math.min(n,Math.max(t,e)),D={x0:-15,x1:15,z0:-11,z1:11,h:9},jt={x0:6.1,x1:8.9,h:2.4},Mt=11.3,O={x0:3,x1:15,z0:Mt,z1:20.3,h:3},k={x0:11.5,x1:15,z0:Mt,z1:14.9,h:2.7,wall:.1,window:{z0:12.1,z1:14.1,y0:1,y1:2.05},door:{x0:13.2,x1:14.5,h:2.1}},Nt=15.3,Pt={x0:-20.3,x1:3,z0:Mt,z1:13.7,h:2.8},Ft={xs:[5.4,9.3,13.1],z:17.3,w:.84,len:3,h:1.9},It=[{x:4.6,z:19.85,w:1.5,d:.4},{x:9.3,z:19.85,w:1.5,d:.4}],Lt={x:3.24,z:15.1,w:.42,d:1.9},Rt={x:10.1,z:11.72,len:1.9},zt={x:13.25,z:11.95,w:1.5,d:.72},Bt={x:14.74,z:12.4,w:.44,d:1.8},A={men:-2.2,women:-5.6,half:.8,z:14.8,doorW:.95,doorH:2.05},j={x0:-21,x1:-15,half:6,z:8.4,y:1,top:4,h:4.8},Vt={x0:-18.1,x1:-16.9,h:2.15},Ht={x0:-19,x1:-16,z0:j.z,z1:11,tread:.3,rise:.2,n:4},Ut={x:-16.7,z:0,w:.62,d:1.3},Wt={x:-17.6,z:-5.2,w:1.5,d:.64},Gt=.5,Kt=[{...D,y0:0,tall:!0},{x0:jt.x0,x1:jt.x1,z0:D.z1-Gt,z1:11.8,y0:0,h:jt.h},{x0:O.x0,x1:k.x0-k.wall,z0:O.z0,z1:O.z1,y0:0,h:O.h},{x0:O.x0,x1:O.x1,z0:k.z1+k.wall,z1:O.z1,y0:0,h:O.h},{x0:k.x0,x1:k.x1,z0:k.z0,z1:k.z1,y0:0,h:k.h},{x0:k.door.x0,x1:k.door.x1,z0:k.z1-Gt,z1:k.z1+Gt,y0:0,h:k.door.h},{x0:k.x0-Gt,x1:k.x0+Gt,z0:k.window.z0,z1:k.window.z1,y0:k.window.y0,h:k.window.y1},{x0:Pt.x0,x1:Pt.x1+Gt,z0:Pt.z0,z1:Pt.z1,y0:0,h:Pt.h},...[A.men,A.women].map(e=>({x0:e-A.half,x1:e+A.half,z0:Pt.z1-Gt,z1:A.z,y0:0,h:2.5})),{x0:Vt.x0,x1:Vt.x1,z0:Ht.z1-Gt,z1:11.8,y0:0,h:Vt.h},{x0:Ht.x0,x1:Ht.x1,z0:Ht.z0-Gt,z1:Ht.z1,y0:0,h:j.h},{x0:j.x0,x1:j.x1-.3,z0:-j.z,z1:j.z,y0:j.y,h:j.h},{x0:j.x1-.8,x1:j.x1+Gt,z0:-j.half,z1:j.half,y0:j.y,h:j.top}];function qt(e,t){return e>=j.x1||t>=Ht.z1?0:t<=j.z?j.y:Math.max(0,j.y-Ht.rise*Math.ceil((t-j.z)/Ht.tread))}var Jt=[...Ft.xs.map(e=>({...kt(e,Ft.z,Ft.w,Ft.len),h:Ft.h})),...It.map(e=>({...kt(e.x,e.z,e.w,e.d),h:.75})),{...kt(Lt.x,Lt.z,Lt.w,Lt.d),h:1.85},{...kt(zt.x,zt.z,zt.w,zt.d),h:.74},{...kt(Bt.x,Bt.z,Bt.w,Bt.d),h:1.8},{...kt(Ut.x,Ut.z,Ut.w,Ut.d),h:j.y+1.05},{...kt(Wt.x,Wt.z,Wt.w,Wt.d),h:j.y+1.2}],Yt=.3,Xt=(e,t,n=t)=>({x0:e.x0+t,x1:e.x1-t,z0:e.z0+n,z1:e.z1-n}),Zt=[Xt(D,Yt),{x0:jt.x0+.25,x1:jt.x1-.25,z0:D.z1-.5,z1:11.8},Xt({x0:O.x0,x1:k.x0-k.wall,z0:O.z0,z1:O.z1},Yt),Xt({x0:O.x0,x1:O.x1,z0:k.z1+k.wall,z1:O.z1},Yt),Xt(k,Yt),{x0:k.door.x0+.25,x1:k.door.x1-.25,z0:k.z1-.5,z1:k.z1+.6},{x0:Pt.x0+Yt,x1:Pt.x1+.5,z0:Pt.z0+Yt,z1:Pt.z1-Yt},...[A.men,A.women].map(e=>({x0:e-A.half+Yt,x1:e+A.half-Yt,z0:Pt.z1-.5,z1:A.z-Yt})),{x0:Vt.x0+.25,x1:Vt.x1-.25,z0:Ht.z1-.5,z1:11.8},{x0:Ht.x0+Yt,x1:Ht.x1-Yt,z0:Ht.z0-.5,z1:Ht.z1-Yt},{x0:j.x0+Yt,x1:j.x1-Yt,z0:-j.z+Yt,z1:j.z-Yt},{x0:j.x1-.5,x1:j.x1+.5,z0:-j.half+.25,z1:j.half-.25}],Qt=(e,t,n)=>t>=e.x0&&t<=e.x1&&n>=e.z0&&n<=e.z1;function $t(e,t){let n=1/0,r=e.x,i=e.z;for(let a of t){let t=At(e.x,a.x0,a.x1),o=At(e.z,a.z0,a.z1),s=(t-e.x)**2+(o-e.z)**2;if(s<n&&(n=s,r=t,i=o,s===0))return}e.x=r,e.z=i}function en(e,t,n){let r=Xt(t,-.22);if(e.x<=r.x0||e.x>=r.x1||e.z<=r.z0||e.z>=r.z1)return;let i=1/0,a=null;for(let t of[{x:r.x0,z:e.z},{x:r.x1,z:e.z},{x:e.x,z:r.z0},{x:e.x,z:r.z1}]){let r=Math.abs(t.x-e.x)+Math.abs(t.z-e.z);r<i&&n.some(e=>Qt(e,t.x,t.z))&&(i=r,a=t)}a&&(e.x=a.x,e.z=a.z)}function tn(e){$t(e,Zt);for(let t of Jt)en(e,t,Zt)}var nn=j.y-.3,rn=(e,t)=>{if(!t)return tn(e);let n=e.x-t.x,r=e.z-t.z,i=Math.min(40,Math.max(1,Math.ceil(Math.hypot(n,r)/.2))),a={x:t.x,z:t.z},o=t.x>=j.x1&&t.y<nn,s=Math.min(j.x1+Yt,t.x+.04);for(let e=0;e<i;e++)a.x+=n/i,a.z+=r/i,o&&Math.abs(a.z)<j.z&&(a.x=Math.max(a.x,s)),tn(a);e.x=a.x,e.z=a.z},an={x:1.75,z:.6,ry:Math.PI+.75,yaw:Math.PI+.75,pitch:.16},on=[{x:A.men,z:A.z-.35,r:.55,to:Dt,arrive:an},{x:A.women,z:A.z-.35,r:.55,to:Ot,arrive:an}],sn=e=>({x:e,z:12.6,ry:Math.PI,yaw:Math.PI+.9}),cn={x:13.1,z:12.95},ln={x:Wt.x,z:Wt.z+.82},un=[...[-.5,.5].map(e=>({x:Rt.x+e,z:Rt.z,y:.46,ry:0,kind:`bench`})),{...cn,y:.47,ry:0,kind:`chair`},{...ln,y:j.y+.48,ry:Math.PI,kind:`stool`}],dn=`volley-club`,fn={hx:9,hz:4.5,attack:3},pn={top:2.43,h:1,hz:5,post:5.6},mn={x:-11.5,z:-7},hn={x:10,z:D.z0,w:1,h:2.1},gn={x:-10,z:D.z0,w:1.6,h:2.3},M={x0:-4,x1:4,z0:-3,z1:3,h:2.7},_n={w:.4,d:.5,h:1.8},vn={x:2.4,z:M.z1,w:.9,h:2},yn=[{x:-.3,z:-1.25,len:4.6},{x:-.3,z:.75,len:4.6}],bn=[{x:-5,z:7.4,len:3},{x:5,z:7.4,len:3}],xn=.22,Sn=(e,t,n)=>Math.min(n,Math.max(t,e)),Cn={bound(e,t){rn(e,t);let n=.28;Math.abs(e.x)<n&&Math.abs(e.z)<pn.post+xn&&(e.x=e.x<0?-.28:n)},height:qt},wn={bound(e){e.x=Sn(e.x,M.x0+_n.d+.25,M.x1-.3),e.z=Sn(e.z,M.z0+_n.d+.25,M.z1-.3)},height:()=>0},Tn={x:2.46,z:M.z1-2.34,ry:Math.PI+.49,yaw:Math.PI+.49,pitch:.157},En={x:-3.14,z:8.14,ry:Math.PI-.42,yaw:Math.PI-.42,pitch:.136},Dn=[{x:hn.x,z:D.z0+.4,r:.6,to:dn,arrive:Tn}],On=[{x:vn.x,z:M.z1-.4,r:.55,to:`gym`,arrive:{x:hn.x,z:D.z0+1.5,ry:0,yaw:0}}],kn={x:-8,z:7.9},An=[{x:kn.x,z:kn.z-.75,r:.65,ry:0,act:`board`,label:`作戦ボードを開く`}],jn=[{x:M.x1-.55,z:-.6,r:.6,ry:Math.PI/2,act:`board`,label:`作戦ボードを開く`}],Mn=(e,t,n)=>e.flatMap((e,r)=>[-.33,0,.33].map(i=>({x:e.x+e.len*i,z:e.z,y:t,ry:n(r),kind:`bench`}))),Nn=Mn(bn,.46,()=>Math.PI),Pn=Mn(yn,.46,e=>e===0?Math.PI:0);function Fn(e){return{sky:2763824,fog:{color:14210250,near:e?70:40,far:e?160:110},hemi:{sky:16775920,ground:10125928,intensity:1.7},sun:{color:16774372,intensity:1.2}}}function In(e){return{sky:2500652,fog:{color:13619919,near:e?40:18,far:e?100:50},hemi:{sky:16054271,ground:8419436,intensity:1.6},sun:{color:16185599,intensity:1.1}}}function Ln(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function Rn(e,t=!0){let n=new he(e);return t&&(n.colorSpace=ve),n.anisotropy=4,n}function N(e){return()=>(e=e*16807%2147483647)/2147483647}function zn(){let e=D.x1-D.x0,t=D.z1-D.z0,[n,r]=Ln(e*64,t*64),i=N(7),a=7.68;for(let e=0;e<n.height;e+=a){let t=-i()*3*64;for(;t<n.width;){let n=(1.6+i()*2.4)*64,o=.92+i()*.14;r.fillStyle=`rgb(${Math.round(206*o)},${Math.round(160*o)},${Math.round(104*o)})`,r.fillRect(t,e,n,a),r.fillStyle=`rgba(80,50,20,0.35)`,r.fillRect(t,e,1,a),t+=n}r.fillStyle=`rgba(80,50,20,0.25)`,r.fillRect(0,e,n.width,1)}let o=r.createLinearGradient(0,0,0,n.height);o.addColorStop(0,`rgba(255,240,215,0)`),o.addColorStop(.5,`rgba(255,240,215,0.16)`),o.addColorStop(1,`rgba(255,240,215,0)`),r.fillStyle=o,r.fillRect(0,0,n.width,n.height);let s=e=>(e-D.x0)*64,c=e=>(e-D.z0)*64;r.lineWidth=3.2,r.strokeStyle=`rgba(214,176,40,0.55)`,r.strokeRect(s(-14),c(-7.5),1792,960),r.beginPath(),r.moveTo(s(0),c(-7.5)),r.lineTo(s(0),c(7.5)),r.stroke(),r.beginPath(),r.arc(s(0),c(0),115.2,0,Math.PI*2),r.stroke(),r.strokeStyle=`rgba(60,140,90,0.5)`;for(let e of[-8.5,8.5])r.strokeRect(s(e-3.05),c(-6.2),390.4,288);r.strokeStyle=`rgba(250,250,246,0.95)`,r.strokeRect(s(-fn.hx),c(-fn.hz),fn.hx*2*64,fn.hz*2*64);for(let e of[0,-fn.attack,fn.attack])r.beginPath(),r.moveTo(s(e),c(-fn.hz)),r.lineTo(s(e),c(fn.hz)),r.stroke();return Rn(n)}function Bn(e,t,n,r){let[i,a]=Ln(Math.round(e*32),Math.round(t*32)),[o,s]=Ln(i.width,i.height);s.fillStyle=`#000`,s.fillRect(0,0,o.width,o.height),a.fillStyle=`#e9e3d4`,a.fillRect(0,0,i.width,i.height);let c=i.height-r*32,l=N(31);for(let e=0;e<i.width;e+=19.2){let t=.9+l()*.15;a.fillStyle=`rgb(${Math.round(176*t)},${Math.round(128*t)},${Math.round(80*t)})`,a.fillRect(e,c,19.2,r*32),a.fillStyle=`rgba(60,36,16,0.4)`,a.fillRect(e,c,1,r*32)}if(a.fillStyle=`#6b4a2c`,a.fillRect(0,c-1.92,i.width,1.92),n){let e=i.height-243.2,t=70.4;for(let n=38.4;n+51.2<i.width;n+=96){let r=a.createLinearGradient(0,e,0,e+t);r.addColorStop(0,`#cfe4f4`),r.addColorStop(1,`#eef5fa`),a.fillStyle=r,a.fillRect(n,e,51.2,t),a.fillStyle=`#7d8790`,a.fillRect(n+24.96,e,1.28,t),a.fillRect(n,e+t/2,51.2,1.28),a.strokeStyle=`#59616a`,a.lineWidth=2.56,a.strokeRect(n,e,51.2,t),s.fillStyle=`#5a6066`,s.fillRect(n,e,51.2,t)}}let u=a.createLinearGradient(0,i.height-9.6,0,i.height);return u.addColorStop(0,`rgba(40,30,20,0)`),u.addColorStop(1,`rgba(40,30,20,0.25)`),a.fillStyle=u,a.fillRect(0,i.height-9.6,i.width,9.6),[Rn(i),Rn(o)]}function Vn(e,t,n,r,i=0){let[a,o]=Ln(t,n);o.fillStyle=e,o.fillRect(0,0,t,n);let s=N(r);for(let e=0;e<t*n/40;e++)o.fillStyle=s()>.5?`rgba(255,255,255,0.06)`:`rgba(0,0,0,0.08)`,o.fillRect(s()*t,s()*n,1.5,1.5);if(i){o.strokeStyle=`rgba(0,0,0,0.16)`,o.lineWidth=1;for(let e=0;e<=t;e+=i)o.strokeRect(e,-1,0,n+2);for(let e=0;e<=n;e+=i)o.strokeRect(-1,e,t+2,0)}return Rn(a)}function Hn(){let[e,t]=Ln(32,32);t.clearRect(0,0,32,32),t.fillStyle=`#16181a`,t.fillRect(0,0,32,3),t.fillRect(0,0,3,32);let n=Rn(e);return n.wrapS=n.wrapT=te,n.repeat.set(pn.hz*20,pn.h*10),n}function Un(){let[e,t]=Ln(256,128);t.fillStyle=`#f4f2ea`,t.fillRect(0,0,256,128);let n=[`#f1c22e`,`#2f5fb0`,`#f1c22e`,`#2f5fb0`,`#f1c22e`,`#2f5fb0`];return n.forEach((e,r)=>{t.fillStyle=e,t.beginPath();let i=r*256/n.length;for(let e=0;e<=128;e+=4)t.lineTo(i+Math.sin(e/128*Math.PI)*18,e);for(let e=128;e>=0;e-=4)t.lineTo(i+26+Math.sin(e/128*Math.PI)*18,e);t.fill()}),Rn(e)}function Wn(e,t,n,r){let[i,a]=Ln(e,t);return a.fillStyle=n,a.fillRect(0,0,e,t),r(a,e,t),Rn(i)}var P=`"Hiragino Sans","Yu Gothic UI","Meiryo",sans-serif`,Gn=[e=>{Kn(e,`#1b1d20`,1.6),e.save(),e.translate(30,92),e.rotate(-.22),e.font=`bold 10px ${P}`,e.fillText(`バレー部`,-22,0),e.font=`bold 13px ${P}`,e.fillText(`最強!!`,-16,16),e.restore()},e=>{Kn(e,`#c8302a`,1.3),e.beginPath(),e.moveTo(32,74),e.lineTo(32,128),e.moveTo(14,90),e.quadraticCurveTo(32,66,50,90),e.stroke(),e.beginPath(),e.moveTo(32,74),e.bezierCurveTo(26,68,28,62,32,66),e.bezierCurveTo(36,62,38,68,32,74),e.fill(),e.font=`9px ${P}`,e.fillText(`たく`,18,106),e.fillText(`みー`,36,116)},e=>{Kn(e,`#2448a8`,1.4),e.save(),e.translate(10,168),e.rotate(.12),e.font=`bold 9px ${P}`,e.fillText(`全国`,4,0),e.fillText(`いくぞ！`,0,12),e.restore(),e.beginPath();for(let t=0;t<5;t++){let n=-Math.PI/2+t*4*Math.PI/5;e.lineTo(30+Math.cos(n)*7,148+Math.sin(n)*7)}e.closePath(),e.stroke()},e=>{Kn(e,`rgba(232,236,238,0.85)`,.8),e.beginPath(),e.arc(26,96,9,0,Math.PI*2),e.moveTo(22,94),e.lineTo(22,95),e.moveTo(30,94),e.lineTo(30,95),e.moveTo(21,99),e.quadraticCurveTo(26,104,31,99),e.stroke(),e.save(),e.translate(14,124),e.rotate(-.08),e.font=`bold 11px ${P}`,e.strokeText(`参上`,0,0),e.restore()},e=>{Kn(e,`#1b1d20`,1.1),e.save(),e.translate(12,178),e.rotate(-.1),e.font=`9px ${P}`,e.fillText(`テスト`,0,0),e.fillText(`やばい`,2,11),e.restore(),e.beginPath(),e.arc(48,176,6,0,Math.PI*2),e.moveTo(44,174),e.lineTo(47,175),e.moveTo(52,174),e.lineTo(49,175),e.moveTo(45,180),e.lineTo(51,180),e.stroke(),e.strokeStyle=`#3a78c8`,e.beginPath(),e.moveTo(45,176),e.lineTo(44,182),e.stroke()},e=>{Kn(e,`#c8302a`,1.4),e.save(),e.translate(12,96),e.rotate(.06),e.font=`bold 14px ${P}`,e.fillText(`必勝`,0,0),e.restore(),Kn(e,`#1b1d20`,1.1),e.font=`9px ${P}`,e.fillText(`正正一`,14,182)}];function Kn(e,t,n){e.fillStyle=t,e.strokeStyle=t,e.lineWidth=n,e.lineCap=`round`,e.lineJoin=`round`}function qn(e){let[t,n]=Ln(128,512);n.scale(2,2),n.fillStyle=`#8e9ca6`,n.fillRect(0,0,64,256);let r=n.createLinearGradient(0,0,64,0);r.addColorStop(0,`rgba(0,0,0,0.18)`),r.addColorStop(.08,`rgba(0,0,0,0)`),r.addColorStop(.92,`rgba(0,0,0,0)`),r.addColorStop(1,`rgba(0,0,0,0.18)`),n.fillStyle=r,n.fillRect(0,0,64,256);for(let e of[14,214])for(let t=0;t<5;t++)n.fillStyle=`#3a4248`,n.fillRect(16,e+t*6,32,3),n.fillStyle=`rgba(255,255,255,0.25)`,n.fillRect(16,e+t*6+3,32,1);return n.fillStyle=`#f2efe6`,n.fillRect(18,52,28,12),n.strokeStyle=`#59636a`,n.strokeRect(18,52,28,12),n.fillStyle=`#2c3236`,n.fillRect(48,112,6,30),n.fillStyle=`#c9ced2`,n.beginPath(),n.arc(51,152,3,0,Math.PI*2),n.fill(),e?.(n),Rn(t)}function Jn(e,t){let[n,r]=Ln(64,128);r.fillStyle=e,r.fillRect(0,0,64,128);let i=N(e.length*97+t.length);for(let e=0;e<900;e++)r.fillStyle=i()>.5?`rgba(255,255,255,0.12)`:`rgba(0,0,0,0.07)`,r.fillRect(i()*64,i()*128,1,2);return r.fillStyle=t,r.fillRect(0,12,64,6),r.fillRect(0,110,64,6),Rn(n)}var Yn=class{group=new ie;owned=[];lists=new Map;box;q=new oe;e=new r;v=new S;s=new S;constructor(){this.box=this.keep(new de(1,1,1))}keep(e){return this.owned.push(e),e}lambert(e){return this.keep(new p(e))}m(e,t,n,r,i,a,o=0,s=0,c=0){return this.e.set(s,o,c,`YXZ`),this.q.setFromEuler(this.e),new h().compose(this.v.set(e,t,n),this.q,this.s.set(r,i,a))}frame(e,t,n,r){return this.m(e,t,n,1,1,1,r)}add(e,t,n){let r=this.lists.get(e);r||this.lists.set(e,r=[]),r.push(n?n.clone().multiply(t):t)}mesh(e,t){let n=new _(e,t);return this.group.add(n),n}room(e,t){let n=this.keep(new de(e.x1-e.x0,e.h,e.z1-e.z0)),r=this.keep(new y({visible:!1}));for(let e of t)e&&(e.side=1);this.mesh(n,[t[0],t[1]??r,t[2],r,t[3]??r,t[4]]).position.set((e.x0+e.x1)/2,e.h/2,(e.z0+e.z1)/2)}holed(e,t,n,r){let[i,a]=t===`+z`?[e.x0,e.x1]:[e.z0,e.z1];for(let[o,s,c,l]of[[i,r.a0,0,e.h],[r.a1,a,0,e.h],[r.a0,r.a1,r.y1,e.h],[r.a0,r.a1,0,r.y0]]){if(s-o<.001||l-c<.001)continue;let r=this.keep(new E(s-o,l-c)),u=r.getAttribute(`uv`);for(let t=0;t<u.count;t++)u.setXY(t,(o+(s-o)*u.getX(t)-i)/(a-i),(c+(l-c)*u.getY(t))/e.h);let d=this.mesh(r,n);t===`+z`?d.position.set((o+s)/2,(c+l)/2,e.z1):(d.rotation.y=-Math.PI/2,d.position.set(e.x0,(c+l)/2,(o+s)/2))}}finish(){for(let[e,t]of this.lists){let n=new se(this.box,e,t.length);t.forEach((e,t)=>n.setMatrixAt(t,e)),n.instanceMatrix.needsUpdate=!0,n.computeBoundingSphere(),this.owned.push(n),this.group.add(n)}this.lists.clear()}dispose(){for(let e of this.owned)e.dispose()}};function Xn(e,t,n,r,i=.006){let[a,o]=Ln(128,128),s=o.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,`rgba(255,255,255,1)`),s.addColorStop(.5,`rgba(255,255,255,0.4)`),s.addColorStop(1,`rgba(255,255,255,0)`),o.fillStyle=s,o.fillRect(0,0,128,128);let c=e.keep(new y({color:r,map:e.keep(Rn(a)),transparent:!0,opacity:.3,depthWrite:!1,blending:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),l=e.keep(new E(1.5,1.1));l.rotateX(-Math.PI/2);let u=e.mesh(l,c);return u.position.set(t,i,n),u.renderOrder=1,c}function Zn(e,t,n,r,i){let a=.07;e.add(i.frame,e.m(-n/2-a/2,r/2,.02,a,r+a,.08),t),e.add(i.frame,e.m(n/2+a/2,r/2,.02,a,r+a,.08),t),e.add(i.frame,e.m(0,r+a/2,.02,n+a*2,a,.08),t),e.add(i.leaf,e.m(0,r/2,.025,n,r,.04),t),e.add(i.knob,e.m(n/2-.12,1,.06,.14,.03,.04),t),e.add(i.sign,e.m(0,r+.32,.02,1,.3,.02),t)}function Qn(e,t){let n=e.keep(new _e(.105,20,14)),i=e.keep(new ze({map:e.keep(Un()),shininess:30,specular:3355443})),a=new se(n,i,t.length),o=new h,s=new oe,c=new r,l=new S,u=new S(1,1,1);t.forEach(([e,t,n],r)=>{c.set(r*1.7,r*2.3,r*.9),a.setMatrixAt(r,o.compose(l.set(e,t,n),s.setFromEuler(c),u))}),a.instanceMatrix.needsUpdate=!0,a.computeBoundingSphere(),e.keep(a),e.group.add(a)}function $n(e,t,n,r){e.add(n,e.m(t.x,.42,t.z,t.len,.05,.32));for(let n of[-.45,0,.45]){let i=t.x+t.len*n;e.add(r,e.m(i,.2,t.z-.11,.04,.4,.04)),e.add(r,e.m(i,.2,t.z+.11,.04,.4,.04)),e.add(r,e.m(i,.08,t.z,.03,.03,.22))}e.add(r,e.m(t.x,.08,t.z,t.len*.9,.03,.03))}function er(e,t,n){let r=.52,i=.28,a=.27,o=.012,s=t=>e.keep(new ze({color:t,shininess:110,specular:9079434})),c=s(1916815),l=e.lambert({color:1382429}),u=e.lambert({color:2764083}),d=e.keep(new ze({color:13225684,shininess:80,specular:16777215})),f=e.lambert({color:2566961}),p=e.keep(new ze({shininess:110,specular:9079434,map:e.keep(Wn(256,64,`#f6f7f8`,(e,t,n)=>{e.fillStyle=`#1d3f8f`,e.font=`bold italic 30px ${P}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`VOLLEYBALL`,t/2,n/2+1)}))}));e.add(c,e.m(0,.01,0,r,.02,a),t);for(let n of[-1,1])e.add(c,e.m(n*(r/2-o/2),i/2,0,o,i,a),t),e.add(c,e.m(0,i/2,n*(a/2-o/2),r,i,o),t),e.add(l,e.m(0,i/2,n*(a/2-o-.002),r-o*2,.26,.004),t),e.add(l,e.m(n*(r/2-o-.002),i/2,0,.004,.26,a-o*2),t);e.add(l,e.m(0,.022,0,r-o*2,.004,a-o*2),t),e.add(p,e.m(0,.13,.137,r*.82,.1,.003),t);let m=.3,h=.22000000000000003/2;for(let n of[-1,1])e.add(c,e.m(n*(r/2-h/2),i,0,h,o,a),t),e.add(u,e.m(n*(r/2-h/2),.28800000000000003,0,h,.004,.014),t);for(let[n,r]of[[1,160*Math.PI/180],[-1,150*Math.PI/180]]){let s=n*a/2,l=Math.sin(r),u=-n*Math.cos(r),f=n*(r-Math.PI),p=e=>[i+l*e,s+u*e],[h,g]=p(a/4);e.add(c,e.m(0,h,g,m,o,a/2,0,f),t);let[_,v]=p(a/2-.007);e.add(d,e.m(0,_,v,m,.016,.01,0,f),t)}e.add(d,e.m(.162,.29400000000000004,0,.026,.012,.02),t),e.add(d,e.m(.18,.268,.03,.012,.04,.006,.3,.9),t),e.add(n,e.m(.07,.22000000000000003,-.03,.17,.1,.15,.3,.2,.1),t),e.add(n,e.m(.12,.265,-.06,.12,.05,.1,-.4,.5),t);let g=new ie,v=e.keep(new ze({color:14478582,shininess:90,specular:16777215})),y=s(13123630),b=e.lambert({color:15921902}),x=(t,n,r)=>{let i=new _(e.keep(t),n);i.position.y=r,g.add(i)};x(new xe(.038,.036,.23,20),v,.115),x(new xe(.039,.039,.012,20),y,.06),x(new xe(.024,.038,.035,20),v,.2475),x(new xe(.027,.027,.04,16),y,.285),x(new xe(.006,.012,.035,10),b,.3225),g.applyMatrix4(t.clone().multiply(e.m(-.08,.024,-.07,1,1,1,0,.42,-.12))),e.group.add(g);let S=[[r/2-.02,.23000000000000004,0],[.32,.004,.05],[.28,.004,.30500000000000005],[.02,.004,.405],[-.52/2+.02,.004,.265],[-.52/2-.05,.004,.04],[-.52/2+.02,.23000000000000004,0]];for(let n=1;n<S.length;n++){let[r,i,a]=S[n-1],[o,s,c]=S[n],l=o-r,u=s-i,d=c-a,p=Math.hypot(l,u,d);e.add(f,e.m((r+o)/2,(i+s)/2,(a+c)/2,.038,.006,p,Math.atan2(l,d),-Math.atan2(u,Math.hypot(l,d))),t)}e.add(f,e.m(-.12,.008,.355,.2,.012,.055,-.45),t);for(let n of[-1,1])e.add(d,e.m(n*.264,.24000000000000002,0,.006,.03,.03),t)}function tr(){let e=new Yn,t=D.x1-D.x0,n=D.z1-D.z0,r=e.keep(new E(t,n));r.rotateX(-Math.PI/2),e.mesh(r,e.keep(new ze({map:e.keep(zn()),shininess:40,specular:2760728}))).position.set((D.x0+D.x1)/2,0,(D.z0+D.z1)/2);let[i]=Bn(t,D.h,!1,2.2),[a]=Bn(n,D.h,!1,2.2),o=e.lambert({map:e.keep(i)}),s=e.lambert({map:e.keep(a)}),c=e.lambert({map:e.keep(Vn(`#8c8f92`,256,256,5))});e.room(D,[s,null,c,null,o]),e.holed(D,`+z`,o,{a0:jt.x0,a1:jt.x1,y0:0,y1:jt.h}),e.holed(D,`-x`,s,{a0:-j.half,a1:j.half,y0:j.y,y1:j.top});let l=e.lambert({color:6055020}),u=e.keep(new y({color:16183778}));for(let t=-12;t<=12;t+=4){e.add(l,e.m(t,D.h-.5,0,.18,.22,n)),e.add(l,e.m(t,D.h-1.3,0,.12,.12,n));for(let n=D.z0+1;n<D.z1;n+=2)e.add(l,e.m(t,D.h-.9,n,.06,.8,.06,0,0,.5));for(let n of[-6,0,6])e.add(l,e.m(t,D.h-1.45,n,.5,.12,.5)),e.add(u,e.m(t,D.h-1.52,n,.4,.02,.4))}let d=e.lambert({color:15921386}),f=e.lambert({color:3951194}),p=e.lambert({color:13123630});for(let t of[-1,1]){e.add(f,e.m(0,1.275,t*pn.post,.1,2.55,.1)),e.add(f,e.m(0,.04,t*pn.post,.4,.08,.5));for(let n=0;n<9;n++)e.add(n%2?d:p,e.m(0,pn.top-pn.h+.05+n*.2,t*fn.hz,.02,.2,.02))}let m=e.keep(new E(pn.hz*2,pn.h));m.rotateY(Math.PI/2),e.mesh(m,e.lambert({map:e.keep(Hn()),transparent:!0,depthWrite:!1,side:2})).position.set(0,pn.top-pn.h/2,0),e.add(d,e.m(0,pn.top-.035,0,.012,.07,pn.hz*2)),e.add(d,e.m(0,pn.top-pn.h+.025,0,.01,.05,pn.hz*2)),e.add(l,e.m(0,pn.top-.035,0,.006,.01,pn.post*2));for(let[t,n]of[[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]])e.add(l,e.m(t,.75,-pn.post-.6+n,.04,1.5,.04));e.add(f,e.m(0,1.5,-pn.post-.6,.62,.06,.62)),e.add(f,e.m(0,1.75,-pn.post-.85,.62,.5,.04));let h=e.lambert({color:12159576}),g=e.lambert({color:4869973});for(let t of bn)$n(e,t,h,g);let _=mn.x,v=mn.z,b=e.lambert({color:10134442});for(let[t,n]of[[-.45,-.3],[.45,-.3],[-.45,.3],[.45,.3]])e.add(b,e.m(_+t,.5,v+n,.03,.9,.03)),e.add(g,e.m(_+t,.04,v+n,.08,.08,.08));for(let t of[.25,.95])e.add(b,e.m(_,t,v-.3,.92,.02,.02)),e.add(b,e.m(_,t,v+.3,.92,.02,.02)),e.add(b,e.m(_-.45,t,v,.02,.02,.62)),e.add(b,e.m(_+.45,t,v,.02,.02,.62));for(let t=0;t<6;t++)e.add(b,e.m(_-.45+t*.18,.6,v-.3,.01,.7,.01));let x=[];for(let e=0;e<3;e++)for(let t=0;t<4;t++)for(let n=0;n<3;n++)x.push([_-.32+t*.21+e%2*.1,.38+e*.19,v-.2+n*.2+e%2*.08]);x.push([3.4,.105,-3.6],[11.2,.105,6.3],[-4.8,.105,7]),Qn(e,x);let S=e.mesh(e.keep(new E(3.2,1.6)),e.keep(new y({map:e.keep(Wn(512,256,`#1d2228`,(e,t,n)=>{e.fillStyle=`#e9ecef`,e.font=`bold 34px ${P}`,e.textAlign=`center`,e.fillText(`HOME`,t*.22,52),e.fillText(`GUEST`,t*.78,52),e.fillText(`SET`,t/2,52),e.font=`bold 120px ${P}`,e.fillStyle=`#f2b13a`,e.fillText(`00`,t*.22,190),e.fillText(`00`,t*.78,190),e.font=`bold 72px ${P}`,e.fillStyle=`#7fd36a`,e.fillText(`1`,t/2,170),e.strokeStyle=`#4b535b`,e.lineWidth=6,e.strokeRect(4,4,t-8,n-8)}))})));S.rotation.y=-Math.PI/2,S.position.set(D.x1-.085,5,0),e.add(f,e.m(D.x1-.05,5,0,.06,1.8,3.4));let C=e.lambert({map:e.keep(Wn(256,80,`#f4f1e8`,(e,t,n)=>{e.fillStyle=`#23303d`,e.font=`bold 30px ${P}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`バレーボール部 部室`,t/2,n/2),e.strokeStyle=`#23303d`,e.lineWidth=4,e.strokeRect(3,3,t-6,n-6)}))});Zn(e,e.frame(hn.x,0,D.z0,0),hn.w,hn.h,{frame:l,leaf:e.lambert({color:5208682}),knob:e.lambert({color:13225682}),sign:C});let w=Xn(e,hn.x,D.z0+.65,16770744),ee=e.lambert({map:e.keep(Wn(256,80,`#f4f1e8`,(e,t,n)=>{e.fillStyle=`#23303d`,e.font=`bold 34px ${P}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`体育倉庫`,t/2,n/2),e.strokeStyle=`#23303d`,e.lineWidth=4,e.strokeRect(3,3,t-6,n-6)}))});Zn(e,e.frame(gn.x,0,D.z0,0),gn.w,gn.h,{frame:l,leaf:e.lambert({color:8226704}),knob:e.lambert({color:3818056}),sign:ee});let T=Xn(e,gn.x,D.z0+.65,16770744);{let t=e.frame(kn.x,0,kn.z,Math.PI);for(let n of[-1,1])e.add(g,e.m(n*.42,.75,0,.04,1.5,.04),t),e.add(g,e.m(n*.42,.02,0,.08,.04,.5),t);e.add(l,e.m(0,1.2,-.012,.98,.72,.02),t),e.mesh(e.keep(new E(.92,.66)),e.lambert({map:e.keep(Wn(256,184,`#f4f5f2`,(e,t,n)=>{e.fillStyle=`#d9874a`,e.fillRect(28,26,t-56,n-52),e.strokeStyle=`#fff`,e.lineWidth=3,e.strokeRect(28,26,t-56,n-52),e.beginPath();for(let r of[t/2-34,t/2+34])e.moveTo(r,26),e.lineTo(r,n-26);e.stroke(),e.strokeStyle=`#222`,e.lineWidth=4,e.beginPath(),e.moveTo(t/2,18),e.lineTo(t/2,n-18),e.stroke();let r=(t,n,r)=>{e.fillStyle=r,e.beginPath(),e.arc(t,n,8,0,Math.PI*2),e.fill()};for(let[e,i]of[[.58,.3],[.58,.7],[.58,.5],[.8,.3],[.8,.7],[.8,.5]])r(t*e,n*i,`#2f6fd6`);for(let[e,i]of[[.42,.3],[.42,.7],[.42,.5],[.2,.3],[.2,.7],[.2,.5]])r(t*e,n*i,`#d6453a`);e.strokeStyle=`#f2c230`,e.lineWidth=3,e.setLineDash([6,4]),e.beginPath(),e.moveTo(t*.86,n*.75),e.quadraticCurveTo(t*.55,n*.1,t*.25,n*.4),e.stroke()}))})).applyMatrix4(t.clone().multiply(e.m(0,1.2,.001,1,1,1)))}e.finish();let te=0;return{group:e.group,frame(e){te+=e,w.opacity=.18+.14*(.5+.5*Math.sin(te*2.2)),T.opacity=w.opacity},dispose:()=>e.dispose()}}function nr(){let e=new Yn,t=M.x1-M.x0,n=M.z1-M.z0,r=e.keep(new E(t,n));r.rotateX(-Math.PI/2);let i=e.keep(Vn(`#8f9a8e`,256,256,13,64));i.wrapS=i.wrapT=te,i.repeat.set(t/1.2,n/1.2),e.mesh(r,e.lambert({map:i})).position.set((M.x0+M.x1)/2,0,(M.z0+M.z1)/2);let a=t=>{let[n]=Bn(t,M.h,!1,.12);return e.lambert({map:e.keep(n)})},o=a(n),s=e.lambert({map:e.keep(Vn(`#d8d6cf`,128,128,3,32))});e.room(M,[o,o,s,a(t),a(t)]);let c=e.keep(new y({color:15988475})),l=e.lambert({color:15132906});for(let t of[-1.6,1.6])e.add(l,e.m(t,M.h-.04,0,1.3,.06,.3)),e.add(c,e.m(t,M.h-.08,0,1.2,.03,.2));let u={steel:e.lambert({color:9346214}),inside:e.lambert({color:5134431}),face:e.lambert({map:e.keep(qn())}),hinge:e.lambert({color:3818056})},d=[e.lambert({color:2772892}),e.lambert({color:14278114}),e.lambert({color:13123630})],f=e.lambert({color:2042422}),p=[e.lambert({map:e.keep(Jn(`#f4f4f0`,`#7fa7d6`))}),e.lambert({map:e.keep(Jn(`#9cc8e6`,`#ffffff`))}),e.lambert({map:e.keep(Jn(`#f2b8c6`,`#ffffff`))}),e.lambert({map:e.keep(Jn(`#f6d77a`,`#e08a3a`))})],m=new Map([[3,{a:1.95,jersey:0,bag:!0,towel:1}],[9,{a:1.2,jersey:1}],[14,{a:2.3,bag:!0,towel:3,jersey:2}]]),h=new Map([[6,{a:1.6,jersey:0,towel:0}]]),g=Gn.map(t=>e.lambert({map:e.keep(qn(t))})),_=new Map([[1,0],[5,1],[7,3],[11,5],[15,4]]),v=new Map([[2,2],[9,0]]),b=(t,n,r)=>{let{w:i,d:a,h:o}=_n,s=u.steel;e.add(u.inside,e.m(0,o/2,.01,i,o,.02),t),e.add(s,e.m(-i/2+.01,o/2,a/2,.02,o,a),t),e.add(s,e.m(i/2-.01,o/2,a/2,.02,o,a),t),e.add(s,e.m(0,o-.01,a/2,i,.02,a),t),e.add(s,e.m(0,.05,a/2,i,.1,a),t),e.add(u.inside,e.m(0,1.5,a/2,i-.04,.015,a-.04),t);let c=o-.12,l=n?.a??0,m=t.clone().multiply(e.frame(-i/2+.005,0,a,-l));if(e.add(s,e.m(i/2-.005,.1+c/2,-.01,i-.01,c,.018),m),e.add(r===void 0?u.face:g[r],e.m(i/2-.005,.1+c/2,5e-4,i-.012,c-.004,.002),m),n&&(e.add(u.hinge,e.m(0,1.42,a/2,i-.06,.012,.012),t),n.jersey!==void 0&&(e.add(d[n.jersey],e.m(0,1.12,a/2,i-.1,.52,.06),t),e.add(d[n.jersey],e.m(0,1.34,a/2,i-.06,.1,.05),t)),n.bag&&e.add(f,e.m(0,.24,a/2+.02,i-.08,.26,a-.12),t),n.towel!==void 0)){let t=p[n.towel],r=i/2+.04;e.add(t,e.m(r,.1+c+.006,-.01,.2,.012,.034),m),e.add(t,e.m(r,.1+c-.17,.01,.2,.34,.008),m),e.add(t,e.m(r,.1+c-.12,-.03,.2,.24,.008),m)}},x=M.x0+_n.d+.02+_n.w/2;for(let t=0;x+t*_n.w+_n.w/2<=M.x1-.75;t++)b(e.frame(x+t*_n.w,0,M.z0,0),m.get(t),_.get(t));let S=M.z0+_n.d+.02+_n.w/2;for(let t=0;S+t*_n.w+_n.w/2<=M.z1-.6;t++)b(e.frame(M.x0,0,S+t*_n.w,Math.PI/2),h.get(t),v.get(t));let C=e.lambert({color:12884582}),w=e.lambert({color:5989226});for(let t of yn)$n(e,t,C,w);{let t=yn[0],n=t.x+.9;e.add(p[0],e.m(n,.451,t.z+.02,.34,.012,.28)),e.add(p[0],e.m(n,.345,t.z+.166,.34,.2,.012,0,.08)),e.add(p[1],e.m(t.x-1.6,.465,t.z,.26,.04,.2,.15)),e.add(p[1],e.m(t.x-1.6,.495,t.z,.25,.03,.19,.18))}{let t=yn[1],n=t.x-.5,r=p[2];e.add(r,e.m(n,.455,t.z,.36,.02,.26,.4)),e.add(r,e.m(n+.05,.48,t.z-.02,.24,.03,.18,-.5,.12)),e.add(r,e.m(n-.06,.495,t.z+.03,.18,.025,.14,1.1,-.1,.15)),e.add(r,e.m(n+.1,.325,t.z-.166,.22,.26,.012,0,-.06))}let ee=e.lambert({color:4015696}),T=M.x1-.45,ne=M.z0+.45;e.add(ee,e.m(T,.03,ne,.6,.04,.6));for(let[t,n,r,i]of[[0,-.3,.6,.02],[0,.3,.6,.02],[-.3,0,.02,.6],[.3,0,.02,.6]])e.add(ee,e.m(T+t,.3,ne+n,r,.5,i));Qn(e,[[T-.14,.16,ne-.14],[T+.12,.16,ne-.13],[T-.13,.16,ne+.12],[T+.13,.16,ne+.13],[T,.36,ne],[T-.1,.42,ne+.13],[T+.12,.43,ne-.06],[1.3,.105,-.25]]),er(e,e.frame(2.9,0,.3,-.35),p[1]);{let t=e.lambert({map:e.keep(Vn(`#f1f1ec`,64,64,29))}),n=e.lambert({color:2772892}),r=e.lambert({color:12172479}),i=e.frame(.85,0,1.55,.55);e.add(t,e.m(-.125,.015,0,.25,.03,.09,0,0,.03),i),e.add(n,e.m(-.2,.019,0,.014,.034,.093,0,0,.03),i),e.add(n,e.m(-.225,.02,0,.014,.034,.093,0,0,.03),i);let a=-1.134;e.add(t,e.m(.042,.013,.091,.2,.026,.084,a),i),e.add(r,e.m(.076,.0135,.164,.04,.027,.086,a),i),e.add(r,e.m(0,.014,.004,.07,.028,.09,-.57),i)}let re=e.mesh(e.keep(new E(1.5,.95)),e.lambert({map:e.keep(Wn(384,244,`#f7f8f6`,(e,t)=>{e.fillStyle=`#2b4e8c`,e.font=`bold 30px ${P}`,e.fillText(`今日の練習`,22,46),e.fillStyle=`#333`,e.font=`24px ${P}`,[`① アップ・パス`,`② サーブ 30本`,`③ スパイク`,`④ ゲーム練`].forEach((t,n)=>e.fillText(t,30,92+n*36)),e.fillStyle=`#c8402e`,e.font=`bold 24px ${P}`,e.fillText(`ファイト!`,t-140,220)}))}));re.rotation.y=-Math.PI/2,re.position.set(M.x1-.06,1.5,-.6),e.add(l,e.m(M.x1-.03,1.5,-.6,.03,1.02,1.58)),e.add(w,e.m(M.x1-.08,1,-.6,.08,.03,1.2));let ie=e.lambert({map:e.keep(Wn(256,80,`#f4f1e8`,(e,t,n)=>{e.fillStyle=`#23303d`,e.font=`bold 34px ${P}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`体育館`,t/2,n/2),e.strokeStyle=`#23303d`,e.lineWidth=4,e.strokeRect(3,3,t-6,n-6)}))});Zn(e,e.frame(vn.x,0,M.z1,Math.PI),vn.w,vn.h,{frame:e.lambert({color:6055020}),leaf:e.lambert({color:5208682}),knob:e.lambert({color:13225682}),sign:ie});let ae=Xn(e,vn.x,M.z1-.6,16770744);e.finish();let oe=0;return{group:e.group,frame(e){oe+=e,ae.opacity=.18+.14*(.5+.5*Math.sin(oe*2.2))},dispose:()=>e.dispose()}}var F=function(e){return e[e.Solid=0]=`Solid`,e[e.Wood=1]=`Wood`,e[e.Tatami=2]=`Tatami`,e[e.Stone=3]=`Stone`,e[e.Ground=4]=`Ground`,e[e.Leaves=5]=`Leaves`,e[e.Print=6]=`Print`,e[e.Rice=7]=`Rice`,e[e.Water=8]=`Water`,e[e.Bark=9]=`Bark`,e[e.Shoji=10]=`Shoji`,e[e.Tea=11]=`Tea`,e[e.Melon=12]=`Melon`,e[e.Court=13]=`Court`,e}({}),I=(e=16777215,t=.16)=>({color:e,surface:1,gloss:t}),rr=(e=16777215)=>({color:e,surface:3}),L=Math.PI*2,R=Math.PI/2,ir=new S(0,1,0),ar=class{kit;positions=[];normals=[];colors=[];finish=[];uvs=[];index=[];grain=N(307);normal=new be;point=new S;dir=new S;tint=new C;cube=new de;ball=new _e(1,12,8);card=new E;cylinder=new xe(1,1,1,12);round=new xe(1,1,1,36);constructor(e){this.kit=e}add(e,t,n,r=0){let{position:i,normal:a,uv:o}=e.attributes,s=this.positions.length/3,{color:c,surface:l=0,gloss:u=0,glow:d=0}=typeof n==`number`?{color:n}:n;this.tint.setHex(c),this.normal.getNormalMatrix(t);let f=l===1,p=this.grain(),m=f?new S().setFromMatrixScale(t):null;for(let n=0;n<i.count;n++){let s=this.point.fromBufferAttribute(i,n),c=this.dir.fromBufferAttribute(a,n),f=o.getX(n),h=o.getY(n);if(m&&e===this.cube){let e=(s.x+.5)*m.x,t=(s.y+.5)*m.y,n=(s.z+.5)*m.z;c.y?[f,h]=m.x>m.z?[e,n]:[n,e]:c.x?[f,h]=m.y>m.z?[t,n]:[n,t]:[f,h]=m.x>m.y?[e,t]:[t,e],f=f/3.5+p,h=h/1.4+p}else if(m){let e=h;h=f+p,f=e*m.y/2.6+p}else(l===5||l===7||l===6)&&(f=(r%2+.012+f*.976)*.5,h=(1-Math.floor(r/2)+.012+h*.976)*.5);s.applyMatrix4(t),c.applyNormalMatrix(this.normal),this.positions.push(s.x,s.y,s.z),this.normals.push(c.x,c.y,c.z),this.colors.push(this.tint.r,this.tint.g,this.tint.b),this.finish.push(l,u,d),this.uvs.push(f,h)}let h=e.index;if(h)for(let e=0;e<h.count;e++)this.index.push(s+h.getX(e));else for(let e=0;e<i.count;e++)this.index.push(s+e)}box(e,t,n,r,i,a,o,s=0,c=0,l=0){this.add(this.cube,this.kit.m(t,n,r,i,a,o,s,c,l),e)}plane(e,t,n,r,i,a,o=0,s=0,c=0,l=0){this.add(this.card,this.kit.m(t,n,r,i,a,1,o,s,c),e,l)}oval(e,t,n,r,i,a=i,o=i,s=0,c=0,l=0){this.add(this.ball,this.kit.m(t,n,r,i,a,o,s,c,l),e)}disc(e,t,n,r,i,a,o=0,s=0){this.add(this.round,this.kit.m(t,n,r,i,a,i,0,o,s),e)}rod(e,t,n,r,i=r){let a=new S(...t),o=new S(...n).sub(a),s=new S(r,o.length(),r),c=new oe().setFromUnitVectors(ir,o.clone().normalize()),l=i===r?this.cylinder:new xe(i/r,1,1,9);this.add(l,new h().compose(a.addScaledVector(o,.5),c,s),e)}ring(e,t,n,r,a,o,s=R,c=0,l=L){this.add(new i(a,o,6,32,l),this.kit.frame(t,n,r,c).multiply(new h().makeRotationX(s)),e)}lathe(e,t,n,r,i,a=36){this.add(new Oe(i.map(([e,t])=>new f(e,t)),a),this.kit.frame(t,n,r,0),e)}build(e,t=this.kit.group){let n=this.kit.keep(new De);n.setIndex(this.index),n.setAttribute(`position`,new s(this.positions,3)),n.setAttribute(`normal`,new s(this.normals,3)),n.setAttribute(`tint`,new s(this.colors,3)),n.setAttribute(`finish`,new s(this.finish,3)),n.setAttribute(`uv`,new s(this.uvs,2));let r=new _(n,e);return t.add(r),r}},or=(e=`false`)=>`
  uniform sampler2D grainMap, contactMap;
  uniform vec2 contactAt;
  uniform float contactSpan;
  uniform vec4 enclosure, sceneFocus;
  uniform vec3 skyFill, bounceFill, lightDir, sunTint;
  uniform float sceneTime, floorY, grainReady;
  varying vec3 scenePos;
  #ifdef DAYLIGHT
    uniform highp sampler2DShadow sunMap;
    uniform mat4 sunMatrix;
    uniform float sunTexel;
    float sunlight(vec3 p,vec3 n) {
      #ifdef OPEN
        vec3 uv=(sunMatrix*vec4(p+n*.05,1.)).xyz*.5+.5;
      #else
        vec3 uv=(sunMatrix*vec4(p+n*.009,1.)).xyz*.5+.5;
      #endif
      if(any(greaterThan(abs(uv.xy-.5),vec2(.497)))) return 1.;
      uv.z-=.00017;
      vec2 d=vec2(.86,.34)*sunTexel;
      return .25*(texture(sunMap,uv+vec3(d,0.))+texture(sunMap,uv-vec3(d,0.))
           +texture(sunMap,uv+vec3(-d.y,d.x,0.))+texture(sunMap,uv+vec3(d.y,-d.x,0.)));
    }
    #ifdef OPEN
      uniform highp sampler2DShadow peopleMap;
      uniform mat4 peopleMatrix;
      uniform vec2 peopleSoft;
      float past(vec3 p,vec3 n) {
        vec3 uv=(peopleMatrix*vec4(p+n*.012,1.)).xyz*.5+.5;
        if(any(greaterThan(abs(uv.xy-.5),vec2(.497)))) return 1.;
        uv.z-=.00012;
        vec2 d=peopleSoft;
        return .2*(texture(peopleMap,uv)+texture(peopleMap,uv+vec3(d.x,d.y*.4,0.))+texture(peopleMap,uv-vec3(d.x,d.y*.4,0.))
             +texture(peopleMap,uv+vec3(-d.x*.4,d.y,0.))+texture(peopleMap,uv+vec3(d.x*.4,-d.y,0.)));
      }
    #endif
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
    if (sceneFocus.w < .5 || (${e})) return false;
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
`,sr=`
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
    if (kind==${F.Wood}) {
      base*=mix(vec3(1.),tile(detailUv,vec2(0.,.5))*vec3(1.21,1.62,2.16),grainReady);
    } else if(kind==${F.Stone}) {
      base*=mix(vec3(1.),clamp(tile(planar*.56,vec2(.5))*4.7,.35,2.1),grainReady*.82);
    } else if(kind==${F.Tatami}) {
      base*=mix(vec3(1.),tile(planar*1.45,vec2(0.))*vec3(1.47,1.64,1.98),grainReady*.84);
    } else if(kind==${F.Ground}) {
      base*=mix(vec3(1.),tile(planar*.35,vec2(.5,0.))*vec3(1.24,1.35,1.57),grainReady);
    }
    #ifdef BOTANY
      if(kind==${F.Leaves}){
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
  float shadow=mix(1.,texture2D(contactMap,(p.xz-contactAt)/contactSpan+.5).r,1.-smoothstep(.03,.95,abs(floorGap)));
  vec3 fill=mix(bounceFill,skyFill,skyFactor);
  vec3 direct=sunTint*(plant?.34+.66*abs(dot(n,lightDir)):diffuse);
  vec3 shine=gloss*(sunTint*spec*.42+skyFill*(.12+.74*rim));
  vec3 addLight=vec3(0.);
  vec3 reflected=reflect(-eye,n);
  float sunVisible=1.;
  #ifdef DAYLIGHT
    sunVisible=sunlight(p,n);
    #ifdef OPEN
      sunVisible=min(sunVisible,past(p,n));
      direct*=sunVisible;
      shine-=gloss*sunTint*spec*.42*(1.-sunVisible);
    #else
      shadow*=.76+.24*sunVisible;
    #endif
  #endif
`,cr=class{kit;spec;map=Ln(1024,1024);params;seen=new Set;images=new Map;drawSun;recast;constructor(e,t){this.kit=e,this.spec=t;let[,n]=this.map;n.fillStyle=`#fff`,n.fillRect(0,0,1024,1024),n.translate(512,512);let r=t.span??36;n.scale(1024/r,-1024/r);let i=t.center??[0,0];n.translate(-i[0],-i[1]);let a={value:0},o={value:0},s=this.image(new URL(new URL(`materials-CkURcvE0.webp`,import.meta.url).href,``+import.meta.url).href,()=>a.value=1),c=t.foliage===`island`?new URL(new URL(`island-plants-BVfLpnR9.webp`,import.meta.url).href,``+import.meta.url).href:new URL(new URL(`botany-D9fpq7hw.webp`,import.meta.url).href,``+import.meta.url).href,l=t.foliage?this.image(c,()=>{o.value=1,this.recast?.()}):null;this.params={grainMap:{value:s},grainReady:a,leavesMap:{value:l},leavesReady:o,contactMap:{value:e.keep(Rn(this.map[0],!1))},contactAt:{value:new f(...i)},contactSpan:{value:r},sceneTime:{value:0},sceneFocus:{value:new Re(0,0,0,0)},floorY:{value:t.floor??0},enclosure:{value:t.room?new Re(...t.room):new Re(0,0,0,0)},skyFill:{value:new C(t.sky).multiplyScalar(t.ambient)},bounceFill:{value:new C(t.bounce).multiplyScalar(t.ambient)},lightDir:{value:new S(...t.direction).normalize()},sunTint:{value:new C(t.key).multiplyScalar(t.sun)}}}image(e,t){let n=this.images.get(e);if(!t&&n)return n;let r=this.kit.keep(new Ie().load(e,t));return r.colorSpace=ve,r.anisotropy=4,t||this.images.set(e,r),r}shade(e,t,n,r,i=.7,a=0){let[,o]=this.map;o.save(),o.translate(e,t),o.rotate(-a),o.scale(n,r);let s=o.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,`rgba(0,0,0,${i})`),s.addColorStop(.48,`rgba(0,0,0,${i*.68})`),s.addColorStop(1,`transparent`),o.fillStyle=s,o.fillRect(-1,-1,2,2),o.restore()}step(e,t){this.drawSun?.(),this.params.sceneTime.value+=e,t?this.params.sceneFocus.value.set(t.x,t.y,t.z,1):this.params.sceneFocus.value.w=0}get clock(){return this.params.sceneTime}get focus(){return this.params.sceneFocus}get enclosure(){return this.params.enclosure}get relief(){let{grainMap:e,grainReady:t,contactMap:n,sceneFocus:r}=this.params;return{grainMap:e,grainReady:t,contactMap:n,sceneFocus:r}}bake(){let{daylight:e,room:t,open:n,foliage:r}=this.spec,i=n?.renderer??e;if(!i||!t&&!n)return;let a=t?Math.hypot(t[0],t[1])*1.08:100,o=n?2560:a>12?1536:1024,s=new l(o,o,g);s.compareFunction=515,s.minFilter=s.magFilter=le;let d=this.kit.keep(new c(o,o,{depthTexture:s,format:u})),f=new ne(-a,a,a,-a,.1,a*4);if(f.position.copy(this.params.lightDir.value).multiplyScalar(a*2),f.lookAt(0,0,0),f.updateMatrixWorld(),n){let e=new Me;for(let t of[n.x0,n.x1])for(let r of[0,n.h])for(let i of[n.z0,n.z1])e.expandByPoint(new S(t,r,i).applyMatrix4(f.matrixWorldInverse));Object.assign(f,{left:e.min.x,right:e.max.x,bottom:e.min.y,top:e.max.y,near:-e.max.z-1,far:1-e.min.z}),f.updateProjectionMatrix(),Object.assign(this.params,n.people.uniforms)}Object.assign(this.params,{sunMap:{value:s},sunMatrix:{value:new h().multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse)},sunTexel:{value:1/o}});let p=this.kit.keep(new je({side:2,colorWrite:!1,defines:{...n&&{OPEN:1},...n&&r&&{BOTANY:1}},uniforms:{edge:this.params.enclosure,low:{value:new S(n?.x0,.008,n?.z0)},high:{value:new S(n?.x1,n?.h,n?.z1)},leavesMap:this.params.leavesMap},vertexShader:`
        varying vec3 p;
        #ifdef BOTANY
          attribute vec3 finish;
          varying vec3 leaf;
        #endif
        void main(){
          vec4 v=vec4(position,1.);
          #ifdef USE_INSTANCING
            v=instanceMatrix*v;
          #endif
          p=(modelMatrix*v).xyz;
          #ifdef BOTANY
            leaf=vec3(uv,finish.x==${F.Leaves}.?1.:0.);
          #endif
          gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        }`,fragmentShader:`
        uniform vec4 edge;
        uniform vec3 low,high;
        varying vec3 p;
        #ifdef BOTANY
          uniform sampler2D leavesMap;
          varying vec3 leaf;
        #endif
        void main(){
          #ifdef OPEN
            if(any(lessThan(p,low))||any(greaterThan(p,high)))discard;
          #else
            if(any(greaterThan(abs(p.xz),edge.xy-edge.w))||p.y<.008||p.y>edge.z-.37)discard;
          #endif
          #ifdef BOTANY
            if(leaf.z>.5&&texture2D(leavesMap,leaf.xy).a<.48)discard;
          #endif
          gl_FragColor=vec4(1.);
        }`})),m=new Ee;this.kit.group.updateMatrixWorld(!0),this.kit.group.traverseVisible(e=>{if(!(e instanceof _)||Array.isArray(e.material)||e.material.transparent)return;let t;if(e instanceof se){let n=this.kit.keep(new se(e.geometry,p,e.count));n.instanceMatrix.copyArray(e.instanceMatrix.array),t=n}else t=new _(e.geometry,p);t.matrix.copy(e.matrixWorld),t.matrixAutoUpdate=!1,t.frustumCulled=!1,m.add(t)});let v=!0,y=()=>{v=!0};this.recast=y,i.domElement.addEventListener(`webglcontextrestored`,y),this.kit.keep({dispose:()=>i.domElement.removeEventListener(`webglcontextrestored`,y)}),this.drawSun=()=>{if(!v)return;let e=i.getRenderTarget();try{i.setRenderTarget(d),i.render(m,f),v=!1}finally{i.setRenderTarget(e)}}}dress(e,t=!1){if(this.seen.has(e)||!e.visible)return;let n=e instanceof p||e instanceof ze,r=e instanceof y&&(this.spec.room||this.spec.cut);if(!n&&!r)return;this.seen.add(e);let i=this.spec,a=i.cut??``,o=(t?`#define CRAFT
`:``)+(i.foliage?`#define BOTANY
`:``)+(n&&(i.daylight&&i.room||i.open)?`#define DAYLIGHT
`:``)+(i.open?`#define OPEN
`:``),s=n?i.illuminate:``;e.customProgramCacheKey=()=>o+a+s+(i.joined??``),e.onBeforeCompile=e=>{Object.assign(e.uniforms,this.params),e.vertexShader=o+`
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
            if (finish.x==${F.Leaves}.) {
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
      `),e.fragmentShader=o+or(i.joined)+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`
        #include <clipping_planes_fragment>
        if (outsideWall(scenePos)) discard;
        ${a}
      `),n&&(e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
        {
          ${sr}
          ${s}
          vec3 graded=base*(fill+direct+addLight)+shine;
          outgoingLight=max(vec3(0.),graded*shadow+base*emission+totalEmissiveRadiance);
        }
        #include <opaque_fragment>
      `))}}},z=e=>({color:e,surface:F.Tatami}),lr=e=>({color:e,surface:F.Ground}),B=(e,t=.42)=>({color:e,gloss:t}),V=(e,t=1.3)=>({color:e,glow:t}),H=B(13998672,.65),U=B(6582650,.53),ur=V(16765834,2.3),dr=(e,t=.05)=>({color:e,surface:F.Leaves,glow:t}),fr=(e,t,n,r=0,i=0)=>[r+t*Math.sin(e),n,i+t*Math.cos(e)],pr=new xe(1,1,1,12),mr=new _e(1,8,5),hr=class extends ar{cushions=new Map;disc(e,t,n,r,i,a,o=0,s=0){if(i>=.1)return super.disc(e,t,n,r,i,a,o,s);this.add(pr,this.kit.m(t,n,r,i,a,i,0,o,s),e)}oval(e,t,n,r,i,a=i,o=i,s=0,c=0,l=0){if(Math.max(i,a,o)>=.114)return super.oval(e,t,n,r,i,a,o,s,c,l);this.add(mr,this.kit.m(t,n,r,i,a,o,s,c,l),e)}ring(e,t,n,r,a,o,s=Math.PI/2,c=0,l=Math.PI*2){if(a>=.35)return super.ring(e,t,n,r,a,o,s,c,l);let u=new i(a,o,5,a<.109?16:24,l);this.add(u,this.kit.frame(t,n,r,c).multiply(new h().makeRotationX(s)),e)}soft(e,t,n,r,i,a,o,s,c=0,l=0,u=0){let d=[i,a,o,s].join(`/`),f=this.cushions.get(d);f||(f=new Ve(i,a,o,1,s),this.cushions.set(d,f)),this.add(f,this.kit.m(t,n,r,1,1,1,c,l,u),e)}arch(t,n,r,i,a,o,s,c=0,l=0,u=Math.PI){let d=new e(a-o/2,a+o/2,40,1,l,u),f=this.kit.frame(n,r,i,c);for(let e of[-1,1]){let n=f.clone().multiply(new h().makeTranslation(0,0,e*s/2));this.add(d,n,t);let r=a+e*o/2,i=new xe(r,r,s,40,1,!0,l,u);i.rotateX(Math.PI/2),i.rotateZ(Math.PI/2),this.add(i,f,t)}}},gr=class{kit=new Yn;group=this.kit.group;pending;get model(){return this.pending??=new hr(this.kit)}light;steps=[];glows=[];solid=this.kit.lambert({vertexColors:!0,side:2});constructor(e){this.light=new cr(this.kit,e),this.light.dress(this.solid,!0)}shade(e,t,n,r,i=.7,a=0){this.light.shade(e,t,n,r,i,a)}animate(e){this.steps.push(e)}part(e){let t=new hr(this.kit);return e(t),this.batch(t)}batch(e){let t=e.build(this.solid);return t.geometry.setAttribute(`color`,t.geometry.getAttribute(`tint`)),t.geometry.deleteAttribute(`tint`),t}gleam(e,t,n,r,i=16756305,a=.5){this.glows.push({p:[e,t,n],c:i,size:r,opacity:a})}dust(e,t,n,r=16773073,i=.65,a=.17,o=.018){let s=N(945),c=Array.from({length:e},()=>({p:t.map((e,t)=>e+(s()-.5)*n[t]),c:r,size:o*(.4+s()),opacity:(.3+.7*s())*i}));this.points(c,a)}points(e,t){let n=this.kit.keep(new De);n.setAttribute(`position`,new s(e.flatMap(({p:e})=>e),3)),n.setAttribute(`tint`,new s(e.flatMap(({c:e})=>new C(e).toArray()),3)),n.setAttribute(`info`,new s(e.flatMap(({size:e,opacity:t})=>[e,t]),2));let r={value:720},i=this.kit.keep(new je({transparent:!0,depthWrite:!1,blending:2,uniforms:{height:r,drift:{value:t},clock:this.light.clock,sceneFocus:this.light.focus,enclosure:this.light.enclosure},vertexShader:`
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
        }`})),a=new Te(n,i),o=new Re;a.onBeforeRender=e=>{r.value=e.getCurrentViewport(o).w},this.group.add(a)}finish(e){e&&this.group.add(e.group),this.batch(this.model),this.pending=void 0,this.kit.finish(),this.light.bake(),this.group.traverse(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])this.light.dress(e)}),this.glows.length&&this.points(this.glows,0);let{light:t,steps:n,group:r,kit:i}=this;return{group:r,frame(r,i){t.step(r,i);for(let e of n)e(t.clock.value,r);return e?.frame?.(r,i)},dispose(){e?.dispose(),i.dispose()}}}};function _r(e,t){let n=t===`sea`,r=t===`stars`,i=r?new URL(new URL(`celestial-u-y7Y4H7.webp`,import.meta.url).href,``+import.meta.url).href:new URL(new URL(`horizons-DVvUQ8Um.webp`,import.meta.url).href,``+import.meta.url).href,a={value:0},o=e.light.image(i,()=>{a.value=1}),s={sky:{value:o},ready:a,clock:e.light.clock,moon:{value:new S(r?0:-.52,r?.207:.215,-1).normalize()},zenith:{value:new C(n?3768795:r?331049:1120059)},bottom:{value:new C(n?3233874:r?1057861:1582389)}},c=e.kit.keep(new je({uniforms:s,side:1,depthWrite:!1,defines:{[n?`DAY`:r?`ASTRAL`:`DUSK`]:1},vertexShader:`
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
      }`})),l=e.kit.mesh(e.kit.keep(new _e(86,48,24)),c);return l.renderOrder=-1050,l.frustumCulled=!1,o}function W(e,t,n,r,i,a,o=512,s=!1){let c=Math.max(2,Math.round(o*r/n)),[l,u]=Ln(o,c);a(u,o,c);let d=e.kit.lambert({map:e.kit.keep(Rn(l)),alphaTest:.34}),f=e.kit.mesh(e.kit.keep(new E(n,r)),d);return f.position.set(...t),f.rotation.set(s?-R:0,i,0,`YXZ`),f}function vr(e,t,n,r,i,a=0){let o=e.model,s=e=>[t+Math.sin(a)*e,n,r+Math.cos(a)*e],c=e.kit.frame(t,n,r,a),l=new xe(i,i,i*.21,48).rotateX(R);o.add(l,c,B(2504256)),W(e,s(.11*i),i*2,i*2,a,(e,t)=>{e.translate(t/2,t/2),e.fillStyle=`#f8edd7`,e.beginPath(),e.arc(0,0,t*.46,0,L),e.fill(),e.fillStyle=`#152837`,e.font=`bold 48px Arial`,e.textAlign=`center`,e.textBaseline=`middle`;for(let n=0;n<60;n++){let r=L*n/60;n%5==0&&e.fillText(String(n===0?12:n/5),Math.sin(r)*t*.35,-Math.cos(r)*t*.35),e.save(),e.rotate(r),e.fillRect(-2,-t*.44,n%5?3:6,n%5?9:18),e.restore()}});let u=[[.47,.06],[.78,.04],[.82,.016]].map(([t,n],r)=>{let o=e.part(e=>e.box(r===2?11155495:1517363,0,i*t*.39,0,n*i,i*t*1.18,.012*i));return o.position.set(...s((.14+r*.023)*i)),o.rotation.y=a,o});o.oval(3356470,...s(.21*i),.058*i);let d=-1;e.animate(()=>{let e=Math.floor(Date.now()/1e3);if(d===e)return;d=e;let t=new Date,n=t.getMinutes()+t.getSeconds()/60;u[0].rotation.z=-L*(t.getHours()+n/60)/12,u[1].rotation.z=-L*n/60,u[2].rotation.z=-L*t.getSeconds()/60})}function yr(e,t,n,r,i=1,a=12940361){let o=e.model,s=N(931+Math.floor(Math.abs(17*t+3*r)));o.lathe(B(a,.18),t,n,r,[[.23*i,0],[.32*i,.54*i],[.33*i,.58*i],[.3*i,.58*i],[.3*i,.51*i]]),o.disc(3483162,t,n+.535*i,r,.3*i,.01);for(let e=0;e<3;e++)o.ring(13741430,t,n+(.41+e*.046)*i,r,(.299+e*.007)*i,.009*i);for(let e=0;e<14;e++){let a=e*2.4,c=.6+s()*.58,l=Math.sin(a)*i,u=Math.cos(a)*i,d=n+(.65+s()*.39)*i;o.rod(I(7825707),[t,n+.5*i,r],[t+l*.19,d,r+u*.19],.014*i,.009*i),o.plane(dr(e%2?11258248:14348218,.012),t+l*.37,d+.26*i*c,r+u*.37,.72*i*c,1.05*i*c,a,.78,-.12,2)}e.shade(t,r,i*.7,i*.63,.86)}function br(e,t,n,r,i,a,o=0){let s=e.model,c=N(Math.floor((n+83)*8887+(i+49)*999)+171),l=t===`pine`,u=t===`maple`,d=I(l?5847338:5321001,.037),f=u?[16772560,16751701,16764081,15629386]:l?[9943686,12702108,8758401,12177044]:[16052155,11131529,12376993,14532726],p=u?0:l?1:3,m=(e,t=0,s=0)=>[n+o*e+t*a,r+e*a,i+s*a],h=m(.291,c()*.12-.06,c()*.12-.06),g=m(.529,c()*.18-.09,c()*.11-.055);s.rod(d,m(-.04),h,a*.05,a*.031),s.rod(d,h,g,a*.034,a*.026);let _=new E(1,1).translate(0,.49,0),v=(e,t,n)=>[Math.sin(e)*t,n,Math.cos(e)*t],y=([e,t,n],[r,i,a])=>[e+r,t+i,n+a],b=(t,n,r)=>{let i=l?5:4;for(let a=0;a<i;a++){let o=n+(a/i-.5)*3.35+c()*.51,d=.39+c()*(l?1.14:1.42),m=r*(.72+c()*.46);s.add(_,e.kit.m(...t,m*1.12,m,1,o,d,c()-.5),dr(f[Math.floor(4*c())],u?.071:.046),p)}},x=l?10:8;for(let e=0;e<x;e++){let t=e*2.4+c()*.56,n=(1-e/x)*(l?.301:.254)+c()*.081,r=e/x*(l?.511:.36)+.477+c()*.091,i=e<2?h:g,o=m(r-.105,Math.sin(t)*n*.69,Math.cos(t)*n*.64),u=m(r,Math.sin(t)*n,Math.cos(t)*n);s.rod(d,i,o,a*(.019-e/x*.011),a*.0089),s.rod(d,o,u,a*.0097,a*.004),b(u,t,a*(l?.182:.253));for(let e of[-1,1]){let n=t+e*(.57+c()*.681),r=y(o,v(n,a*(.098+c()*.064),a*(.015+c()*.107)));s.rod(d,o,r,a*.0068,a*.002),b(r,n,a*(l?.191:.202))}}e.shade(n,i,a*.46,a*.38,.7)}function xr(e,t,n,r,i,a=1){let o=e.model;for(let e=0;e<9;e++){let s=e*2.4,c=i*(.31+.18*Math.cos(s*1.13));o.plane(dr(e%2==0?11447671:10404234,.021),t+Math.sin(s)*c,n+i*(.41+.09*Math.sin(s)),r+Math.cos(s)*c,i*1.092,i*1.104,s,.19+e*.145,.21*Math.cos(s),a)}e.shade(t,r,i*1.74,i*1.36,.82)}function Sr(e,t){let n=new ue,r=[[0,0],[.12,-.02],[.33,.035],[.24,.096],[.64,.341],[.318,.33],[.502,.722],[.2,.542],[.176,.688],[.104,.65],[0,1.064]];n.moveTo(0,0);for(let[e,t]of r)n.lineTo(e,t);for(let[e,t]of r.reverse())n.lineTo(-e,t);n.closePath();let i=e.kit.keep(new we(n).translate(0,-.288,0)),a=N(411029);for(let n=0;n<207;n++){let r=(a()>.5?1:-1)*(.73+a()*12.48),o=-1.16+a()*12.63,s=.037+a()*.079;e.model.add(i,e.kit.m(r,t+.006,o,s,s,s,a()*L,-Math.PI*.5),n%3?14373155:16752185)}let o=e.kit.keep(new y({color:16746564,side:2})),s=e.kit.keep(new se(i,o,52)),c=Array.from({length:s.count},(e,t)=>(s.setColorAt(t,new C(t%3==0?16771778:15429674)),{x:(t%2==0?1:-1)*(3.1+a()*8.93),z:a()*18.56-7.32,a:a(),speed:.084+a()*.049,r:.045+a()*.051}));s.frustumCulled=!1,e.group.add(s);let l=new d;e.animate(e=>{c.forEach(({x:n,z:r,a:i,speed:a,r:o},c)=>{let u=(e*a+i)%1;l.position.set(n+1.37*Math.sin(7.7*u+c),t+6.677*(1-u),r+.963*Math.cos(10*u+c*2.1)),l.rotation.set(c+3*u,c*.71+u*6,c+u*8.3),l.scale.setScalar(o*Math.min(1,u*12,(1-u)*21)),l.updateMatrix(),s.setMatrixAt(c,l.matrix)}),s.instanceMatrix.needsUpdate=!0})}var Cr=I(8406060),wr=I(15183204),Tr=I(11362868),Er=I(6501666),Dr=B(3354679,.18),Or=z(14790252),kr=z(16379609),Ar=V(16759123,2.3),jr=V(16769943,1.97),Mr=rr(7103861),Nr=`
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
`;function Pr(e){let t=new gr({floor:.574,ambient:.34,sun:.6,direction:[-.42,.195,-.91],sky:13027839,bounce:9730210,key:16757888,illuminate:Nr,foliage:`island`,cut:`
      if(sceneFocus.w>.5){
        if(cameraPosition.y>9.&&scenePos.y>2.81&&length(scenePos.xz-vec2(-4.46,2.74))<2.5)discard;
        vec3 delta=scenePos-cameraPosition;
        vec3 axis=sceneFocus.xyz-cameraPosition;
        float t=dot(axis,delta)/max(.01,dot(axis,axis));
        if(t>0. && t<.9 && length(delta-axis*t)<.77 && scenePos.y>.936)discard;
      }
    `});return Rr(t,e),Vr(t,e),Ur(t,e),Wr(t),t}var Fr=new E(1,1).translate(0,.491,0);function Ir(e,t,n,r){let i=N(163+r*11111),a=e.model;for(let r=0;r<7;r++){let o=r*2.4+i()*.34,s=[t.x+Math.sin(o)*.492*n,t.y+(.8*i()-.35)*n,t.z+Math.cos(o)*n*.517];a.rod(Er,[t.x,t.y,t.z],s,.039*n,.012*n);for(let t=0;t<4;t++){let r=(.872+i()*.734)*n,c=t===3?1.683+i()*.71:.29+t*.42+i()*.39,l=[16774138,16762581,16767968,16758715][Math.floor(i()*4)];a.add(Fr,e.kit.m(...s,r*1.14,r,1,o+(i()-.5)*2.45,c,i()*.47-.235),dr(l,.068),0)}}}function Lr(e,t,n,r,i,a=!0){let o=e.model;o.rod(Er,[t,n-.22,r],[t,n+i,r],i*.038,.019);let s=N(Math.floor((t+50)*11631+(r+93)*173)),c=a?9:6;for(let l=0;l<c;l++){let u=l/(c-1),d=(.294-.181*u)*i,f=n+(.32+.576*u)*i,p=a&&l<6?10:7;for(let n=0;n<p;n++){let i=n/p*L+l*.311+s()*.143,c=2.046-.46*u+.161*s(),m=[12243644,10332062,10135711,9418400][Math.floor(s()*4)],h=d*(.83+s()*.391);o.add(Fr,e.kit.m(t,f,r,h*.963,h,1,i,c,s()*.41-.205),dr(m,a?.047:.017),1),a&&o.add(Fr,e.kit.m(t,f,r,h*.87,h*.93,1,i-.075,c-.047,1.166+s()*.23),dr(m,.029),1)}}for(let a=0;a<3;a++)o.add(Fr,e.kit.m(t,n+i*.851,r,i*.118,i*.202,1,a,.086,.035),dr(12693665),1);a&&e.shade(t,r,1.46,1.68,.95)}function Rr(e,{terrain:t,trees:n,pathDist:r,inland:i}){let a=e.model,o=N(7511);for(let[r,i,a,o]of n){let n=t(r,i);o===`fir`?Lr(e,r,n,i,a):br(e,`summer`,r,n-.094,i,a,-r*.086)}for(let[n,r,i]of[[-6,7.4,.61],[6.3,7.1,.74],[-9.6,-2.6,.741],[9,4,.65],[-2,-10.2,.618],[6,-9.6,.65],[-7.2,-6.6,.7],[-5.9,-2.2,.58],[8.6,-4,.682],[-3,8.6,.613],[3.9,8.4,.64],[9.6,.4,.5]])xr(e,n,t(n,r),r,i*1.312,3);for(let n=0;n<371;n++){let s=(o()-.5)*20,c=(o()-.51)*20-1.05;if(i(s,c)<.57||r(s,c)<.64||Math.hypot(s-2.2,c+.4)<3.366||Math.hypot(s-7.3,c-1.596)<2.4||Math.hypot(s+4.617,c-2.74)<2.1||Math.hypot(s+4.6,c+4.8)<1.4)continue;let l=t(s,c),u=.227+.349*o();for(let t=0;t<2;t++)a.add(Fr,e.kit.m(s,l-.033,c,u,u,1,t*1.63+o(),.12*o(),.28*o()-.14),dr(n%3==0?11849090:14867643,.044),2)}let s=new Le(1,5);for(let n=0;n<477;n++){let n=o()*L,r=.75+o()*3.73,i=-4.6+Math.cos(n)*r,c=-4.8+Math.sin(n)*r,l=t(i,c)+.026,u=.014+.033*o();a.add(s,e.kit.m(i,l,c,u*.617,u,1,n,-R+.163*o()),o()<.5?14453160:16765401)}}function zr(e,t,n,r,i){let a=e.model;a.disc(Ar,t,n,r,.087*i,.232*i);for(let e=0;e<4;e++){let o=Math.PI/4+e*R,s=t+.126*i*Math.sin(o),c=r+.126*i*Math.cos(o);a.rod(Dr,[s,n-.13*i,c],[s,n+.14*i,c],.009*i)}for(let e of[-1,1])a.disc(H,t,n+e*.128*i,r,.139*i,.038*i);a.rod(Dr,[t,n+.149*i,r],[t,n+.22*i,r],.166*i,.066*i),a.ring(H,t,n+.237*i,r,.077*i,.009*i,0),e.gleam(t,n,r,1.27*i,16749356,.76)}function Br(e,t,n,r,i=.019,a=Or){let o=t;for(let s=1;s<=12;s++){let c=s/12,l=[t[0]+c*(n[0]-t[0]),t[1]+c*(n[1]-t[1])-r*4*c*(1-c),t[2]+c*(n[2]-t[2])];e.model.rod(a,o,l,i),o=l}}function Vr(e,{pier:t,terrain:n}){let r=e.model,i=t.z0-t.ramp,a=n(0,i),o=-Math.atan2(t.y-a,t.ramp),s=new xe(.017,.017,.007,7),c=N(239);for(let n=-6;n<21;n++){let l=t.z0+(n+.5)*.237,u=n<0?a+(t.y-a)*(l-i)/t.ramp:t.y,d=l>t.endZ?t.endHalf:t.half,f=[wr,I(12286542),I(13277025),I(9987136),I(13078360)][Math.floor(c()*5)];r.box(f,0,u-.034,l,2*d+.04*(c()-.5),.069,.226,0,n<0?o:0);for(let t of[-1,1])r.add(s,e.kit.frame(t*(d-.128),u+.002,l,0),Dr)}for(let n of[-1,1]){let i;for(let a of[8.79,10.327,11.412]){let o=n*1.064,s=t.y+.606;r.rod(Cr,[o,0,a],[o,s,a],.075,.066),r.disc(H,o,s,a,.074,.032);for(let e=0;e<4;e++)r.ring(Or,o,s-.128+e*.023,a,.066,.013);let c=[o,s-.095,a];i&&Br(e,i,c,.162,.024),i=c}let a=(t.endHalf-.12)*n;r.rod(Cr,[a,0,11.563],[a,t.y+.56,11.563],.091,.087),r.disc(H,a,t.y+.568,11.563,.092,.022);for(let e of[11.563,13.476])for(let n=0;n<4;n++)r.ring(Or,a,t.y+.392+n*.024,e,.092,.013);Br(e,[a,1.103,11.563],[a,1.103,13.476],.211,.024),Br(e,[a,1.103,11.563],[n*1.064,1.17,11.412],.176,.024)}for(let e=0;e<6;e++)r.ring(Or,-1.58,t.y+.026,11.961,.114+.033*e,.018);Br(e,[-2.181,1.085,11.56],[-2.978,.386,11.488],.164,.021),r.soft(z(1269864),1.554,.872,12.024,.65,.415,.385,.048),r.soft(z(11853528),1.554,1.075,12.024,.677,.078,.403,.037),r.box(H,1.554,1.052,12.235,.113,.137,.018),zr(e,1.695,1.235,12.031,.808);for(let[e,n]of[[1.742,12.609],[1.358,12.819]]){let i=t.y+.026;r.lathe(B(15593436,.46),e,i,n,[[.069,0],[.074,.137],[.063,.14],[.061,.04]],16),r.disc(6434074,e,i+.116,n,.061,.012),r.ring(Dr,e,i+.14,n,.069,.008),r.ring(B(15593436),e+.087,i+.063,n,.041,.011,0)}}function Hr(e,t){let n=e.part(e=>{let t=(e,t)=>[t*(e>0?.6*(1-e**2.2)**.7:.6*(1-.3*e*e)),.3+.06*e*e+.14*Math.max(0,e)**2,e*1.55];for(let n of[-1,1]){for(let r=0;r<14;r++){let i=t(r/7-1,n),a=t((r+1)/7-1,n);e.rod(wr,i,a,.032)}e.rod(wr,[n*.36,.334,-1.134],[n*.42,.39,.946],.024),e.soft(Tr,n*.43,.419,1.123,.156,.048,.467,.02)}e.rod(H,[-.1,.23,-1.483],[.1,.23,-1.483],.018);for(let t of[0,1,2])e.ring(Or,-.226,.271,-.535,.086+t*.025,.014);for(let t=0;t<6;t++){let n=t*L/6;e.ring(t%2?16776690:12998441,.073,.277,.293,.205,.051,R,-n,L/6)}});n.rotation.y=.12,n.position.y=-.06,t.add(n)}function Ur(e,{terrain:t,mirror:n}){let r=e.model,i=-4.617,a=2.74,o=t(i,a),s=z(14988665),c=z(12010034);for(let e of[-1,1]){let n=-e*Math.atan2(1.081,1.486);r.box(s,i+.743*e,o+2.202,a,1.847,.042,3.055,0,0,n);for(let s of[-1,1])r.box(c,i+.743*e,o+2.204,a+s*1.466,1.86,.059,.064,0,0,n),r.rod(Cr,[i+e*1.347,o-.071,a+s*1.307],[i+e*1.347,o+1.821,a+s*1.307],.047),r.rod(Tr,[i+e*1.347,o+1.706,a+s*1.31],[i,o+2.697,a+s*1.31],.052),r.rod(Or,[i+e*1.406,o+1.751,a+s*1.33],[i+e*2.016,t(i+e*2.016,a+s*1.61),a+s*1.61],.009);r.box(wr,i+e*1.412,o+1.672,a,.104,.086,3.234);for(let t=0;t<9;t++)r.box(t%2?s:c,i+e*1.476,o+1.562,1.3960000000000001+t*.336,.032,.188,.335);r.rod(Cr,[i+e*1.346,o+.443,1.4020000000000001],[i+e*1.346,o+.443,4.078],.034),r.box(z(11296053),i+e*1.321,o+.238,a,.022,.429,2.732)}r.box(Er,i,o+2.667,a,.103,.11,3.476),r.rod(Dr,[i,o+2.014,a],[i,o+2.677,a],.012),zr(e,i,o+1.813,a,1.19),r.soft(z(2253672),i,o+.021,a,2.636,.036,2.72,.016);for(let e of[-1,1])for(let t=0;t<3;t++)r.box(t===1?14248764:15453068,i,o+.043,a+e*(1.058+t*.111),2.6,.007,.067);r.soft(z(12546621),-5.461,o+.127,a,.699,.158,2.287,.078),r.soft(z(14595187),-5.461,o+.216,1.8790000000000002,.53,.151,.353,.074);for(let e=0;e<6;e++)r.soft(z(e%2?3171681:3104343),-5.454,o+.191,2.2760000000000002+e*.267,.701,.159,.295,.077);for(let e of[-1,1])for(let t of[-1,1])r.rod(Cr,[-3.77+e*.226,o+.032,a+.463*t],[-3.77-e*.226,o+.476,a+.463*t],.026);for(let e=0;e<5;e++)r.box(wr,-4.008+e*.119,o+.482,a,.112,.042,1.171);let l=B(11814696,.51);r.lathe(l,-3.8049999999999997,o+.514,2.9690000000000003,[[.094,0],[.154,.029],[.167,.121],[.124,.243],[.095,.267],[.015,.27]],22),r.rod(l,[-3.8369999999999997,o+.588,2.9560000000000004],[-4.014,o+.779,2.9090000000000003],.062,.03),r.ring(Dr,-3.8049999999999997,o+.724,2.9690000000000003,.156,.015,0,0,Math.PI),r.disc(H,-3.8049999999999997,o+.806,2.9690000000000003,.049,.033);for(let e of[-1,1])r.lathe(B(e===1?12801849:15195057,.49),-3.807+e*.122,o+.504,2.5180000000000002,[[.078,0],[.082,.144],[.074,.15],[.066,.015]],14),r.ring(Dr,-3.8040000000000003+e*.122,o+.654,2.5180000000000002,.083,.008),r.disc(4991007,-3.8040000000000003+e*.122,o+.628,2.5180000000000002,.071,.013);e.shade(i,a,2.49,2.8,.68);let u=e.part(e=>{let t=I(15117657);for(let[n,r]of[[.19,.197],[.407,.151]])e.oval(Cr,0,n,0,r,r,.082),e.disc(t,0,n,.054,r,.053,R);e.disc(1774097,0,.335,.083,.062,.016,R),e.ring(Tr,0,.335,.089,.077,.006,0),e.box(Er,0,.16,.085,.151,.026,.027),e.box(Dr,0,.662,.074,.059,.464,.038),e.box(Cr,0,.946,.066,.082,.171,.034,0,-.103);for(let t=0;t<12;t++)e.box(H,0,.49+t*.032,.095,.059,.0025,.003);for(let t=0;t<6;t++){let n=(t-2.5)*.0083;e.rod(15261902,[n,.16,.106],[n,.966,.106],.0011),e.box(H,t%2?.047:-.047,.892+Math.floor(t/2)*.042,.069,.027,.021,.028)}});u.position.set(-3.3899999999999997,o+.068,4.196),u.rotation.set(-.235,.59,-.075,`YXZ`);let d=n.y,f=n.x,p=n.z;for(let n of[-1,1]){let i=f+1.961*n;r.box(Cr,i,d,p,.149,2.843,.18),r.box(H,f+n*1.834,d,p+.045,.031,2.529,.019),r.box(wr,f,d+n*1.259,p+.043,3.749,.106,.113),r.box(H,f,d+n*1.211,p+.06,3.67,.026,.034),zr(e,i,2.323,p+.157,.891),xr(e,i,t(i,p),p+.132,.458,3);for(let e=0;e<8;e++){let t=e*2.4;r.plane(dr(11392173,.032),i+Math.sin(t)*.083,3.467-e*.132,p+.071+Math.cos(t)*.118,.468,.432,t,.411,.316,3)}}r.box(Cr,f,d+1.439,p,4.327,.162,.26),r.box(wr,f,d+1.535,p,4.462,.069,.346)}function Wr(e){let t=e.model,n=N(916),r=new x(1,0),i=-13.826,a=45.521;for(let[i,a,o]of[[-13.826,45.521,5.73],[-13.92,-32.57,5.263],[39.09,-12.836,8.66],[33.19,29.17,7.43],[-51.631,-13.61,6.12]]){for(let s=0;s<22;s++){let c=s*2.4,l=n()*o,u=i+Math.cos(c)*l,d=a+Math.sin(c)*l,f=o*(.161+.24*n())+.371;t.add(r,e.kit.m(u,-.39,d,f*1.27,f*1.051,f,c,.537*n()),Mr)}if(a<42)for(let t=0;t<7;t++)Lr(e,i+o*.711*Math.cos(t*2.4),.14,a+o*.621*Math.sin(t*2.4),o*(.72+.56*n()),!1)}let o=B(15719088,.078),s=B(12534567,.28);t.lathe(o,i,.35,a,[[2.061,0],[1.681,1.98],[1.476,2.11],[.922,8.245],[1.061,8.418]],26),t.rod(s,[i,4.661,a],[i,6.06,a],1.29,1.171);for(let e of[2.266,4.476,6.676,8.767]){let n=e>7?1.589:1.887-e*.099;t.disc(Dr,i,e,a,n,.148)}t.disc(Ar,i,9.485,a,.787,1.29);for(let e=0;e<12;e++){let n=e*L/12;for(let e of[.812,1.496])t.box(Dr,i+Math.sin(n)*e,e>1?9.177:9.51,a+Math.cos(n)*e,.08,e>1?.819:1.428,.08)}t.ring(Dr,i,9.578,a,1.491,.047),t.rod(s,[i,10.2,a],[i,10.964,a],1.204,.096),t.rod(Dr,[i,10.96,a],[i,11.787,a],.059),e.gleam(i,9.447,a,7.65,16756059,.8);for(let e=0;e<3;e++){let n=1.367-e*.162;t.box(jr,-13.415000000000001,3.36+e*1.986,a-n,.291,.578,.13)}let c=e.part(e=>{for(let t of[-1,1])e.box(H,0,0,.826*t,.341,1.29,.46),e.disc(jr,0,0,.995*t,.434,.192,R)});c.position.set(i,9.47,a);let l=e.kit.mesh(e.kit.keep(new Pe(2.106,16,22,1,!0).translate(0,-8,0).rotateX(-R)),e.kit.keep(new je({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying float haze;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        haze=uv.y*uv.y*.26*pow(abs(dot(normalize(normalMatrix*normal),normalize(-eye.xyz))),1.56);
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`varying float haze;void main(){
      gl_FragColor=vec4(1.,.794,.471,haze);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})));c.add(l),e.animate(e=>{c.rotation.y=e*.467+2.321});for(let[t,r,i]of[[12.641,31.76,1.044],[-27.71,-18.4,1.214],[4.78,-32.74,.923]]){let a=e.part(t=>{t.oval(Cr,0,.197,0,1.998,.334,.474),t.box(Tr,0,.339,0,3.156,.166,.752),t.rod(Cr,[0,.351,0],[0,4.806,0],.034);for(let n of[-1,1]){let r=new ue;r.moveTo(.064*n,.73),r.lineTo(n*1.674,1.013),r.quadraticCurveTo(n*.64,2.597,n*.082,n>0?4.64:3.919),r.closePath(),t.add(new we(r),e.kit.frame(0,0,0,0),n>0?kr:z(15383175))}t.oval(jr,-1.26,.448,0,.087)});a.scale.setScalar(i),a.position.set(t,.12,r),a.rotation.y=-.87+n()*1.12,e.animate(e=>{a.position.y=.12+.032*Math.cos(e*.735+t),a.rotation.z=.038*Math.sin(e*.71+t),a.position.x=t+1.23*Math.sin(e*.066+t)})}}function Gr(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Kr(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function qr(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;i=i*i*(3-2*i),a=a*a*(3-2*a);let o=Kr(n,r),s=Kr(n+1,r),c=Kr(n,r+1),l=Kr(n+1,r+1);return o+(s-o)*i+(c-o)*a+(o-s-c+l)*i*a}function Jr(e,t){return qr(e,t)*.5+qr(e*2.03+11.3,t*2.03+5.7)*.3+qr(e*4.1+3.1,t*4.1+17.9)*.2}function Yr(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function Xr(e,t,n){return e+(t-e)*n}var Zr=0,Qr=-1.2,$r=.12,ei={r:10.9,w:[[.45,3,.6],[.3,5,2.1],[.2,2,4]]};function ti(e){let t=ei.r;for(let[n,r,i]of ei.w)t+=n*Math.sin(r*e+i);return t}function ni(e,t){let n=e-Zr,r=t-Qr;return ti(Math.atan2(n,r))-Math.hypot(n,r)}var ri=.6,ii=.2,ai={x:-4.6,z:-4.8,h:1.5,s:3},G={x:2.2,z:-.4},oi={x:7.3,z:.2},si=[{x:-4.617,z:2.74,r0:2.046,r1:2.724,h:.757},{x:G.x,z:G.z,r0:3,r1:4.5,h:.74},{x:oi.x,z:oi.z+1.4,r0:2.2,r1:3.6,h:.5}];function ci(e,t){let n=ni(e,t);if(n<=0)return Math.max(-1.5,$r+n*ii);let r=$r+.6*(1-Math.exp(-n/2.5)),i=e-ai.x,a=t-ai.z;r+=ai.h*Math.exp(-(i*i+a*a)/(2*ai.s*ai.s))*Yr(.5,4,n),r+=(Jr(e*.33+40,t*.33+9)-.5)*.16*Yr(1,4,n);for(let n of si)r=Xr(n.h,r,Yr(n.r0,n.r1,Math.hypot(e-n.x,t-n.z)));return r}var K={half:1.1,z0:8.6,z1:13.6,y:.66,endHalf:2.3,endZ:11.4,ramp:1.3};function li(e,t){let n=Math.abs(e);if(t>K.z1||n>(t>=K.endZ?K.endHalf:K.half))return-1/0;if(t>=K.z0)return K.y;let r=K.z0-K.ramp;return t<r?-1/0:Xr(ci(e,r),K.y,(t-r)/K.ramp)}var ui={bound(e){for(let t of Pi){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r);i>=t.r||(i<1e-4?e.z+=t.r:(e.x=t.x+n/i*t.r,e.z=t.z+r/i*t.r))}let t=.18;if(e.z>=K.z0-K.ramp&&e.z<=K.z1-t&&Math.abs(e.x)<=(e.z>=K.endZ+t?K.endHalf:K.half)-t)return;let n=e.x-Zr,r=e.z-Qr,i=Math.hypot(n,r),a=ti(Math.atan2(n,r))+ri;if(i<=a)return;let o=Zr+n/i*a,s=Qr+r/i*a,c=Math.hypot(e.x-o,e.z-s);for(let[n,r]of[[K.half-t,K.z0],[K.endHalf-t,K.endZ+t]]){let i=Math.min(n,Math.max(-n,e.x)),a=Math.min(K.z1-t,Math.max(r,e.z)),l=Math.hypot(e.x-i,e.z-a);l<c&&(c=l,o=i,s=a)}e.x=o,e.z=s},height(e,t){return Math.max(0,ci(e,t),li(e,t))}},di={x:0,z:11.6,ry:Math.PI,yaw:Math.PI,pitch:.052},fi=new f(-.42,-.91).normalize(),pi=new S(fi.x,.14,fi.y).normalize(),mi=new S(.3,.31,.9).normalize(),hi=[.1,.118,.25],gi=[.04,.034,.052],_i=[.46,.22,.13],vi=[.08,.1,.16],yi=[1,.6,.27],bi=[1,.42,.1];function xi(e){return e<.5?e:.5+(1-Math.exp(-(e-.5)*2))*.5}function Si(e,t,n,r){let i=n.y*.5+.5,a=Xr(gi[0],hi[0],i),o=Xr(gi[1],hi[1],i),s=Xr(gi[2],hi[2],i),c=Math.max(0,n.x*pi.x+n.y*pi.y+n.z*pi.z);a+=_i[0]*c,o+=_i[1]*c,s+=_i[2]*c;let l=Math.max(0,n.x*mi.x+n.y*mi.y+n.z*mi.z);a+=vi[0]*l,o+=vi[1]*l,s+=vi[2]*l;for(let r of e){let e=r.x-t.x,i=r.y-t.y,c=r.z-t.z,l=e*e+i*i+c*c,u=l/(r.range*r.range);if(u>=1)continue;let d=Math.sqrt(l)||1e-4,f=Math.max(0,(n.x*e+n.y*i+n.z*c)/d*.75+.25),p=r.i*f*(1-u)*(1-u)/(1+l*r.k);a+=r.c[0]*p,o+=r.c[1]*p,s+=r.c[2]*p}r[0]=a,r[1]=o,r[2]=s}var Ci=class{lamps;surface=`plain`;finish=[];pos=[];col=[];sway=[];index=[];v=new S;n=new S;local=new S;localN=new S;nm=new be;light=[0,0,0];tint=[0,0,0];constructor(e){this.lamps=e}get count(){return this.pos.length/3}corner(e,t,n,r,i,a,o=0){return this.pos.push(e,t,n),this.col.push(xi(r),xi(i),xi(a)),this.sway.push(o),this.finish.push(this.surface===`ground`?1:this.surface===`rock`?2:this.surface===`wood`?3:0),this.count-1}lit(e,t,n,r=0,i=1){return Si(this.lamps,e,t,this.light),this.corner(e.x,e.y,e.z,n[0]*this.light[0]*i,n[1]*this.light[1]*i,n[2]*this.light[2]*i,r)}tri(e,t,n){this.index.push(e,t,n)}add(e,t,n){let r=e.getAttribute(`position`),i=e.getAttribute(`normal`),a=this.count;this.nm.getNormalMatrix(t);let{v:o,n:s,local:c,localN:l,tint:u}=this;for(let e=0;e<r.count;e++){c.fromBufferAttribute(r,e),l.fromBufferAttribute(i,e),n.warp?.(c),o.copy(c).applyMatrix4(t),s.copy(l).applyMatrix3(this.nm).normalize(),typeof n.color==`function`?n.color(u,o,s,c,l):(u[0]=n.color[0],u[1]=n.color[1],u[2]=n.color[2]);let a=typeof n.sway==`function`?n.sway(o,c):n.sway??0;n.glow?this.corner(o.x,o.y,o.z,u[0]*n.glow,u[1]*n.glow,u[2]*n.glow,a):this.lit(o,s,u,a,n.shadow?.(o)??1)}let d=e.getIndex();if(d)for(let e=0;e<d.count;e++)this.index.push(a+d.getX(e));else for(let e=0;e<r.count;e++)this.index.push(a+e)}geometry(){let e=new De;return e.setAttribute(`position`,new s(this.pos,3)),e.setAttribute(`color`,new s(this.col,3)),e.setAttribute(`sway`,new s(this.sway,1)),e.setAttribute(`finish`,new a(this.finish,1)),e.setIndex(this.index),e.computeBoundingSphere(),e}},wi=[[[0,7.6],[.5,5.6],[1.3,3.9],[1.9,2.4]],[[-.6,-1.3],[-2.2,-2.6],[-3.4,-3.7]],[[5,.6],[6.2,1.5],[7.2,2.1]]];function Ti(e,t){let n=1/0;for(let r of wi)for(let i=0;i+1<r.length;i++){let[a,o]=r[i],[s,c]=r[i+1],l=s-a,u=c-o,d=Math.min(1,Math.max(0,((e-a)*l+(t-o)*u)/(l*l+u*u)));n=Math.min(n,Math.hypot(e-a-l*d,t-o-u*d))}return n}var Ei=[[2.4,-10.1,5.6,`fir`],[4.7,-9.2,7,`fir`],[6.6,-7.9,5.2,`fir`],[8.3,-5.6,6.2,`fir`],[-8.7,-1.9,6.4,`fir`],[-9.3,.9,5,`fir`],[-9,-7,5.8,`fir`],[-7.4,3.9,4.2,`round`],[-5,6.4,3.6,`round`],[4.9,6.5,3.9,`round`],[9.4,-2.6,4.4,`round`]],Di=[[-1.3,7.7],[2.1,5.3],[.3,3.4],[-2.9,-1.4],[9.1,2.9],[-1.6,-9.6]],Oi=[[-.9,1.9],[5.1,1.6],[5,-2.7],[1.3,-3.9]],ki=[...[.95,3.2,5.25].map(e=>[G.x+Math.sin(e)*2.05,G.z+Math.cos(e)*2.05,e,1.9]),[-.4,-9.4,Math.atan2(.42,.91),1.7]],Ai={x:G.x-2.9,z:G.z+1.5},ji=[[-6.6,7,.55],[-7.3,6.4,.3],[6.9,6.6,.5],[7.6,6,.28],[10.2,-1.2,.45],[-10.4,-3.2,.6],[-10,-4.1,.3],[-2.6,-10.9,.5],[5.6,-10.3,.42],[-6.4,-2.9,.4],[4.8,-3.9,.36],[-3.4,9.4,.4],[3.3,9.3,.34],[-.2,-6.6,.3],[-8.2,-5.6,.45],[9.6,4.6,.38]],Mi=2.4,Ni=1.52,Pi=[{x:ai.x,z:ai.z,r:.95},{x:G.x,z:G.z,r:.85},{x:Ai.x,z:Ai.z,r:.45},...Ei.map(([e,t])=>({x:e,z:t,r:.4})),...Di.map(([e,t])=>({x:e,z:t,r:.22})),...Oi.map(([e,t])=>({x:e,z:t,r:.2})),...ki.flatMap(([e,t,n,r])=>[-.3,0,.3].map(i=>({x:e+Math.cos(n)*r*i,z:t-Math.sin(n)*r*i,r:.36}))),...[-2,-1,0,1,2].map(e=>({x:oi.x+e*.9,z:oi.z-.15,r:.5})),...ji.filter(([,,e])=>e>=.4).map(([e,t,n])=>({x:e,z:t,r:n*.95}))],Fi=`0.99955`,Ii=`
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
`,Li=`
uniform vec2 uSunH;
vec2 glowOf(vec2 h) {
  float s = dot(h, uSunH) * 0.5 + 0.5;
  return vec2(s * s, pow(s, 7.0));
}
vec3 horizonOf(vec2 glow) {
  return mix(mix(vec3(0.115, 0.10, 0.20), vec3(0.80, 0.27, 0.19), glow.x), vec3(1.0, 0.58, 0.21), glow.y);
}
`,Ri=2048,zi=512,Bi=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
}
`,Vi=`
varying vec2 vUv;
uniform vec3 uMoon;
${Ii}
${Li}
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
`,Hi=`
uniform sampler2D uSky;
uniform sampler2D uAfterglow;
uniform float uSkyReady;
uniform sampler2D uHills;
uniform vec3 uMoon;
uniform float uTime;
${Ii}
${Li}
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
`,Ui=`
varying vec3 vDir;
void main() {
  vDir = position;
  // only which way the camera looks: the sky is never nearer or farther
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}
`,Wi=`
varying vec3 vDir;
${Hi}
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
  float disc = smoothstep(${Fi} - edge, ${Fi} + edge, md) * (0.35 + 0.65 * clear);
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
`,Gi=6,Ki=`
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,qi=`
varying vec3 vW;
uniform vec2 uMiddle;
uniform vec4 uLamps[${Gi}];
${Hi}
float shoreR(float t) {
  return ${ei.r.toFixed(3)}${ei.w.map(([e,t,n])=>` + ${e.toFixed(3)} * sin(${t.toFixed(1)} * t + ${n.toFixed(3)})`).join(``)};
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
  for (int i = 0; i < ${Gi}; i++) {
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
`,Ji=`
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
`,Yi=`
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
`,Xi={glow:0,firefly:1,spark:2,petal:3},Zi=`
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
`,Qi=`
varying vec2 vUv;
varying vec4 vCol;
void main() {
  float r2 = dot(vUv, vUv);
  float g = exp(-r2 * 5.0) * 0.55 + exp(-r2 * 38.0) * 0.6;
  g *= 1.0 - smoothstep(0.7, 1.0, r2);
  gl_FragColor = vec4(vCol.rgb, g * vCol.a);
}
`,$i=`
uniform vec3 uAt;
uniform vec2 uSize;
varying vec2 vUv;
void main() {
  vec3 right = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
  vec3 w = uAt + right * position.x * uSize.x + vec3(0.0, (position.y + 0.5) * uSize.y, 0.0);
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}
`,ea=`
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
`,ta=new S(0,1,0);function na(e,t,n,i=0,a=1,o=a,s=a,c=0,l=0){return new h().compose(new S(e,t,n),new oe().setFromEuler(new r(c,i,l,`YXZ`)),new S(a,o,s))}function ra(e,t,n,r,i,a,o=7){let s=n.clone().sub(t),c=s.length(),l=new h().compose(t.clone().add(n).multiplyScalar(.5),new oe().setFromUnitVectors(ta,s.divideScalar(c)),new S(1,c,1));e.add(new xe(i,r,1,o,1),l,a)}var q=(e,t,n)=>new S(e,t,n);function ia(e,t){return{color:(n,r,i,a,o)=>{let s=Math.abs(o.y)>.9?t:e;n[0]=s[0],n[1]=s[1],n[2]=s[2]}}}var aa=[.105,.07,.05],oa=[.27,.19,.125],sa=[.14,.095,.065],ca=[.3,.285,.27];function la(e){let t=Pr({terrain:ci,inland:ni,pathDist:Ti,trees:Ei,pier:K,mirror:fa}),n=Gr(68),r=[],i=[],a=(e,t,n,a=4.2,o=1.5)=>{r.push({x:e,y:t,z:n,c:yi,i:a,k:.9,range:9.5}),i.push({x:e,y:t,z:n,size:o,kind:Xi.glow,w:.12,c:[1,.56,.22]})},o=ci(G.x,G.z);r.push({x:G.x,y:o+.55,z:G.z,c:bi,i:5.5,k:.55,range:11}),i.push({x:G.x,y:o+.5,z:G.z,size:3.2,kind:Xi.glow,w:.3,c:[1,.4,.1]});for(let e=0;e<14;e++)i.push({x:G.x,y:o+.3,z:G.z,size:.07+n()*.05,kind:Xi.spark,w:0,c:[1,.55,.15]});let c=Di.map(([e,t])=>{let n=ci(e,t);return{x:e,z:t,y:n,top:n+2.25}});for(let e of c)a(e.x+.34,e.top-.32,e.z);let l=[[-K.endHalf+.12,K.z1-.12,1.75],[K.endHalf-.12,K.z1-.12,1.75],[-K.half+.06,9.3,1.55],[K.half-.06,10.7,1.55]];for(let[e,t,n]of l)a(e,K.y+n+.1,t,3.4,1.3);let u=ci(ai.x,ai.z),d=[.5,2.6,4.6].map(e=>({x:ai.x+Math.sin(e)*2,y:u+2.7,z:ai.z+Math.cos(e)*2}));for(let e of d)a(e.x,e.y,e.z,4,1.5);let p=Oi.map(([e,t])=>({x:e,z:t,y:ci(e,t),top:ci(e,t)+3.1})),m=(e,t,n)=>q(ai.x+Math.sin(e)*n,u+t,ai.z+Math.cos(e)*n),h=p.map(e=>q(e.x,e.top-.05,e.z)),g=[[m(.9,3.9,1.6),h[0]],[h[0],h[1]],[h[1],h[2]],[h[2],h[3]],[h[3],m(1.75,4,1.7)],[h[0],h[2]]],y=(e,t,n)=>{let r=e.clone().lerp(t,n);return r.y-=e.distanceTo(t)*.11*4*n*(1-n),r},b=[];for(let[e,t]of g){let n=Math.max(3,Math.round(e.distanceTo(t)/.5));for(let r=1;r<n;r++)b.push(y(e,t,r/n))}b.forEach((e,t)=>{i.push({x:e.x,y:e.y-.05,z:e.z,size:.34,kind:Xi.glow,w:.05,c:[1,.68,.36]}),t%3==0&&r.push({x:e.x,y:e.y-.05,z:e.z,c:yi,i:1.5,k:.8,range:6.5})});let x=Ai;a(x.x,ci(x.x,x.z)+.62,x.z,2.2,.9);let C=new Ci(r),w=new Ci(r);C.surface=`ground`;for(let[e,n,r,i]of ki)t.shade(e,n,i*.913,.683,.82,r);for(let[e,n]of Di)t.shade(e,n,.356,.346,.779);for(let[e,n,r]of ji)t.shade(e,n,r*1.8,r*1.651,.71);let ee=(e,t,n)=>{let r=ni(t,n),i=Jr(t*.9,n*.9),a=qr(t*.23+7,n*.23+3),o=Yr(.5,-.3,r),s=[Xr(.4,.2,o)+i*.06,Xr(.34,.17,o)+i*.05,Xr(.24,.13,o)+i*.03],c=[Xr(.085,.17,a)+i*.04,Xr(.23,.29,a)+i*.07,Xr(.085,.07,a)+i*.02],l=[.23+i*.06,.17+i*.05,.11+i*.03],u=Yr(.9,2.3,r+(i-.5)*1.2),d=Math.hypot(t-G.x,n-G.z),f=1-Yr(.3,.85,Ti(t,n)+(i-.5)*.35);f=Math.max(f,1-Yr(3,3.7,d+(i-.5)*.5),1-Yr(.4,1.3,Math.hypot(t-oi.x,n-oi.z-1.6)-1)),f=Math.max(f,1-Yr(2.01,2.54,Math.hypot(t+4.617,n-2.74)));for(let t=0;t<3;t++)e[t]=Xr(Xr(s[t],c[t],u),l[t],f*u);let p=1-Yr(.3,.75,d);for(let t=0;t<3;t++)e[t]*=1-p*.75;return{grass:u*(1-f)}},T=[{x:ai.x,z:ai.z,r:5.2,k:.3}];for(let[e,t,n,r]of Ei)T.push({x:e,z:t,r:r===`fir`?n*.3:n*.42,k:.38});let te=e=>{let t=1;for(let n of T)t*=1-n.k*(1-Yr(n.r*.35,n.r,Math.hypot(e.x-n.x,e.z-n.z)));return t};{let e=.4,t=new Int32Array(6889).fill(-1),n=new S,r=new S,i=[0,0,0];for(let a=0;a<=82;a++)for(let o=0;o<=82;o++){let s=(o-41)*e+Zr,c=(a-41)*e+Qr;if(ni(s,c)<-1.7)continue;let l=.15;n.set(s,ci(s,c),c),r.set(ci(s-l,c)-ci(s+l,c),2*l,ci(s,c-l)-ci(s,c+l)).normalize(),ee(i,s,c),t[a*83+o]=C.lit(n,r,i,0,te(n))}for(let e=0;e<82;e++)for(let n=0;n<82;n++){let r=t[e*83+n],i=t[e*83+n+1],a=t[(e+1)*83+n],o=t[(e+1)*83+n+1];r<0||i<0||a<0||o<0||(C.tri(r,a,i),C.tri(i,a,o))}}C.surface=`rock`;let ne=new fe(1,1),ae=(e,t,r,i=.35,a=1)=>{let o=n()*100,s=new fe(1,1),c=s.getAttribute(`position`),l=new S;for(let e=0;e<c.count;e++)l.fromBufferAttribute(c,e),l.multiplyScalar(.72+.5*qr(l.x*1.7+o,l.y*1.7+l.z*1.3+o)),c.setXYZ(e,l.x,l.y,l.z);s.computeVertexNormals();let u=.8+n()*.4;C.add(s,na(e,ci(e,t)+r*(.6-i),t,n()*6.3,r*(.9+n()*.5),r*.62,r),{color:[ca[0]*u*a,ca[1]*u*a,ca[2]*u*a*1.04]})};{let e=new xe(1,1.08,1,7,1);for(let[t,r]of[[1.25,7],[1.85,10],[2.45,13],[3.05,16]])for(let i=0;i<r;i++){let a=i/r*Math.PI*2+t*1.7+(n()-.5)*.15,o=G.x+Math.sin(a)*(t+(n()-.5)*.1),s=G.z+Math.cos(a)*(t+(n()-.5)*.1),c=.5+n()*.25,l=.25+n()*.07;C.add(e,na(o,ci(o,s)+.012,s,n()*6.3,l*(1+n()*.25),.06,l),{color:[ca[0]*c,ca[1]*c,ca[2]*c]})}let t=wi[0];for(let r=0;r+1<t.length;r++)for(let i=.1;i<1;i+=.36){let a=Xr(t[r][0],t[r+1][0],i)+(n()-.5)*.2,o=Xr(t[r][1],t[r+1][1],i)+(n()-.5)*.1,s=.5+n()*.22;C.add(e,na(a,ci(a,o)+.01,o,n()*6.3,.34+n()*.08,.06,.27+n()*.06),{color:[ca[0]*s,ca[1]*s,ca[2]*s]})}for(let e=0;e<9;e++){let t=e/9*Math.PI*2;ae(G.x+Math.sin(t)*.6,G.z+Math.cos(t)*.6,.17+n()*.05,.2,.8)}for(let e=0;e<5;e++){let t=e/5*Math.PI*2+.4;ra(C,q(G.x+Math.sin(t)*.36,o+.03,G.z+Math.cos(t)*.36),q(G.x-Math.sin(t)*.05,o+.46,G.z-Math.cos(t)*.05),.07,.055,ia([.05,.035,.03],[.35,.16,.06]),6)}for(let e=0;e<9;e++){let e=n()*6.3,t=n()*.3;C.add(ne,na(G.x+Math.sin(e)*t,o+.05,G.z+Math.cos(e)*t,n()*6,.07+n()*.05,.04),{color:[1,.36+n()*.2,.06],glow:1})}for(let[e,t,n]of ji)ae(e,t,n)}C.surface=`wood`;{let e=new de(1,1,1);for(let t of[-K.half+.2,K.half-.2])C.add(e,na(t,K.y-.12,(K.z0+K.z1)/2,0,.1,.14,K.z1-K.z0),{color:sa});for(let t of[K.endZ+.15,K.z1-.2])C.add(e,na(0,K.y-.12,t,0,K.endHalf*2-.2,.14,.1),{color:sa});let t=[];for(let e=K.z0+.4;e<K.endZ;e+=1.45)t.push([-K.half+.06,e],[K.half-.06,e]);for(let e of[-K.endHalf+.12,0,K.endHalf-.12])t.push([e,K.z1-.12]);t.push([-K.endHalf+.12,K.endZ+.12],[K.endHalf-.12,K.endZ+.12]);for(let[e,n]of t){let t=l.find(t=>Math.abs(t[0]-e)<.3&&Math.abs(t[1]-n)<.5);ra(C,q(e,-1.2,n),q(e,K.y+(t?t[2]:.16),n),.085,.07,ia(sa,[.3,.22,.14]))}}C.surface=`plain`;let oe=new xe(.115,.095,.27,6,2),se=new xe(.05,.14,.06,6,1),ce={color:(e,t,n,r)=>{let i=1-Math.min(1,Math.abs(r.y)/.135);e[0]=1,e[1]=Xr(.42,.86,i),e[2]=Xr(.12,.56,i)},glow:1.3},le=(e,t,n,r=1)=>{C.add(oe,na(e,t,n,0,r),ce),C.add(se,na(e,t+.165*r,n,0,r),{color:sa}),C.add(se,na(e,t-.155*r,n,0,r*.7,r*.6,r*.7,Math.PI),{color:sa})};for(let e of c)ra(C,q(e.x,e.y-.2,e.z),q(e.x,e.top,e.z),.065,.05,ia(sa,[.3,.22,.14])),ra(C,q(e.x-.08,e.top-.1,e.z),q(e.x+.42,e.top-.02,e.z),.03,.025,{color:sa},5),ra(C,q(e.x+.34,e.top-.03,e.z),q(e.x+.34,e.top-.16,e.z),.008,.008,{color:sa},4),le(e.x+.34,e.top-.32,e.z);for(let[e,t,n]of l)le(e,K.y+n+.1,t,.9);for(let e of d)ra(C,q(e.x,e.y+.17,e.z),q(e.x,e.y+1.35,e.z),.008,.008,{color:sa},4),le(e.x,e.y,e.z,1.1);for(let e of p)ra(C,q(e.x,e.y-.2,e.z),q(e.x,e.top,e.z),.06,.04,ia(sa,[.3,.22,.14]));{let e=new re(.035,0);for(let[e,t]of g){let n=Math.max(3,Math.round(e.distanceTo(t)/.5));for(let r=0;r<n;r++)ra(C,y(e,t,r/n),y(e,t,(r+1)/n),.007,.007,{color:[.03,.03,.035],glow:1},3)}for(let t of b)C.add(e,na(t.x,t.y-.05,t.z),{color:[1,.8,.5],glow:1.3})}C.surface=`wood`;{let e=new xe(.19,.2,1,9,1),t=new _e(1,12,8),r=[[.5,.14,.09],[.55,.36,.07],[.07,.25,.27],[.62,.55,.45]],i=0;for(let[a,o,s,c]of ki){let l=ci(a,o),u=q(Math.cos(s),0,-Math.sin(s));C.add(e,na(a,l+.36,o,s,1,c,1,0,Math.PI/2),ia(aa,[.42,.3,.17]));for(let t of[-1,1]){let r=a+u.x*t*c*.32,i=o+u.z*t*c*.32;C.add(e,na(r,l+.08,i,n()*3,.85,.24,.85),ia(aa,[.42,.3,.17]))}let d=r[i++%r.length],f=a+u.x*(n()-.5)*c*.5,p=o+u.z*(n()-.5)*c*.5;C.add(t,na(f,l+.58,p,n()*3,.24,.07,.24),{color:d})}let a=ci(x.x,x.z);C.add(e,na(x.x,a+.2,x.z,.4,1.7,.44,1.7),ia(aa,[.42,.3,.17])),le(x.x,a+.62,x.z,.8),C.add(t,na(-.8,K.y+.06,K.z1-.7,.3,.27,.07,.27),{color:r[2]}),C.add(t,na(.5,K.y+.06,K.z1-.6,1.1,.27,.07,.27),{color:r[0]})}{let e=new de(1,1,1),t=ci(oi.x,oi.z)+Ni;C.add(e,na(oi.x,t,oi.z,0,3.84,2.6399999999999997,.1),{color:[.2,.135,.09]});for(let e of[-1,1]){let n=oi.x+e*1.82;ra(C,q(n,ci(n,oi.z)-.2,oi.z-.02),q(n,t+Mi/2+.3,oi.z-.02),.07,.06,ia(sa,[.3,.22,.14])),ra(C,q(n,ci(n,oi.z-.9)-.1,oi.z-.9),q(n,t+.3,oi.z-.05),.05,.04,{color:sa},5)}}let ue=[];{let e=q(ai.x,u-.2,ai.z),r={color:(e,t)=>{let n=.75+.5*qr(Math.atan2(t.x-ai.x,t.z-ai.z)*4,t.y*.5);e[0]=aa[0]*n*1.15,e[1]=aa[1]*n,e[2]=aa[2]*n}};ra(C,e,e.clone().add(q(0,.7,0)),.82,.56,r,12),ra(C,e.clone().add(q(0,.6,0)),e.clone().add(q(.12,1.9,.05)),.57,.46,r,12);let i=e.clone().add(q(.1,3.1,-.05));ra(C,e.clone().add(q(.12,1.85,.05)),i,.46,.38,r,12);for(let e=0;e<7;e++){let a=e/7*Math.PI*2+.35+(n()-.5)*.3,o=2.6+n()*1,s=i.clone().add(q(Math.sin(a)*o*.5,.9+n()*.3,Math.cos(a)*o*.5)),c=i.clone().add(q(Math.sin(a)*o,1.5+n()*.9,Math.cos(a)*o));ra(C,i.clone().add(q(0,-.3,0)),s,.22,.14,r,7),ra(C,s,c,.14,.05,r,6);let l=s.clone().add(q(Math.sin(a+1.1)*.9,.9,Math.cos(a+1.1)*.9));ra(C,s,l,.07,.03,r,5),Ir(t,c,1.27,e*3+1),Ir(t,l,1.14,e*3+2),Ir(t,s,.9,e*3+3),ue.push(c)}for(let[e,n,a,o]of[[0,2.33,0,1.37],[1.1,1.96,.8,1.18],[-1.12,1.87,-.7,1.21],[.2,2.5,-1.3,1.12],[-.5,2.4,1.2,1.22]]){let s=i.clone().add(q(e,n,a));ra(C,i,s,.127,.054,r,8),Ir(t,s,o,Math.round(n*34))}}for(let e=0;e<46;e++){let t=ue[e%ue.length],r=t.x+(n()-.5)*3.4,a=t.z+(n()-.5)*3.4,o=t.y-.4+n()*.8;i.push({x:r,y:o,z:a,size:.05+n()*.03,kind:Xi.petal,w:Math.max(1,o-ci(r,a)-.15),c:[1,.62,.7]})}{let e=new S,t=[0,0,0],i=[0,0,0],a=new S(0,1,0),o=(e,t,n,r,i,a,o,s,c)=>{let l=Math.cos(a)*i,u=Math.sin(a)*i,d=w.corner(e-l,t,n-u,s[0],s[1],s[2],0),f=w.corner(e+l,t,n+u,s[0],s[1],s[2],0),p=w.corner(e-Math.sin(a)*o,t+r,n+Math.cos(a)*o,c[0],c[1],c[2],r*1.6);w.tri(d,f,p)},s=0;for(let c=0;c<6e4&&s<7e3;c++){let c=Zr+(n()-.5)*26,l=Qr+(n()-.5)*26;if(ni(c,l)<1.1||li(c,l)>-1)continue;let{grass:u}=ee(i,c,l);if(u<.55||n()>u)continue;let d=ci(c,l);e.set(c,d,l),Si(r,e,a,t);let f=te(e),p=qr(c*.5+20,l*.5+31),m=[i[0]*t[0]*f*.8,i[1]*t[1]*f*.8,i[2]*t[2]*f*.8],h=[(i[0]*1.5+.03)*t[0]*f,(i[1]*1.45+.03)*t[1]*f,i[2]*1.2*t[2]*f];for(let e=0;e<3;e++){let e=(.12+n()*.16)*(.7+p*1.3);o(c+(n()-.5)*.16,d-.01,l+(n()-.5)*.16,e,.022+n()*.014,n()*Math.PI,(n()-.5)*e*.7,m,h)}if(s++,p>.56&&n()<.07){let e=n()<.5?[.95,.92,.8]:n()<.5?[.95,.8,.4]:[.75,.66,.95],r=d+.2+n()*.14,i=1.25,a=.018+n()*.012,o=e[0]*(t[0]*i+.05),s=e[1]*(t[1]*i+.05),u=e[2]*(t[2]*i+.05),f=[w.corner(c-a,r,l,o,s,u,.3),w.corner(c,r+a*.5,l-a,o,s,u,.3),w.corner(c+a,r,l,o,s,u,.3),w.corner(c,r+a*.5,l+a,o,s,u,.3)];w.tri(f[0],f[1],f[2]),w.tri(f[0],f[2],f[3])}}let c=new xe(.022,.022,.16,5,1),l=(i,s)=>{let l=Math.max(ci(i,s),-.13);e.set(i,.62,s),Si(r,e,a,t);let u=.9+n()*.7,d=[.06*t[0],.09*t[1],.04*t[2]],f=[.16*t[0],.2*t[1],.07*t[2]],p=(n()-.5)*.3,m=n()*Math.PI;o(i,l,s,u,.014,m,p,d,f),o(i+.04,l,s+.03,u*.8,.016,m+1.3,-p,d,f),n()<.55&&w.add(c,na(i-Math.sin(m)*p*.93,l+u*.93,s+Math.cos(m)*p*.93),{color:[.2,.11,.06],sway:u*1.5})};for(let[e,t,r,i]of[[-3.3,9.6,26,1.5],[3.4,9.5,22,1.4],[-10.6,.6,20,1.5],[9.9,-4.4,16,1.2],[3.6,-11.4,14,1.2]])for(let a=0;a<r;a++){let r=e+(n()-.5)*i*2,a=t+(n()-.5)*i*2,o=ni(r,a);o>.5||o<-1.3||li(r,a)>-1||l(r,a)}}for(let e=0;e<70;e++){let e=n()*Math.PI*2,t=3+n()*8,r=Zr+Math.sin(e)*t,a=Qr+Math.cos(e)*t;ni(r,a)<-.5||Math.hypot(r-G.x,a-G.z)<3||i.push({x:r,y:Math.max(ci(r,a),$r)+.5+n()*1.4,z:a,size:.13+n()*.07,kind:Xi.firefly,w:0,c:[.75,1,.35]})}let pe=new Ci(r),me={x:-3.45,z:12.3};{let e=new De,t=[],n=[];for(let e=0;e<=14;e++){let r=e/14*2-1,i=r>0?.6*(1-r**2.2)**.7:.6*(1-.3*r*r),a=.3+.06*r*r+.14*Math.max(0,r)**2;for(let o=0;o<=8;o++){let s=o/8*2-1;if(t.push(s*i,a-.4*(1-Math.abs(s)**2.4)*(1-.45*Math.max(0,r)**3),r*1.55),e<14&&o<8){let t=e*9+o;n.push(t,t+1,t+8+1,t+1,t+8+2,t+8+1)}}}e.setAttribute(`position`,new s(t,3)),e.setIndex(n),e.computeVertexNormals();let r=na(me.x,.06,me.z,.12),i=e=>({color:e});pe.add(e,r,i((e,t,n,r)=>{let i=r.y>.16;e[0]=i?.36:.5,e[1]=i?.07:.46,e[2]=i?.06:.38}));let a=new de(1,1,1);for(let e of[-.55,.35])pe.add(a,r.clone().multiply(na(0,.22,e,0,1.05,.035,.2)),i(oa));pe.add(a,r.clone().multiply(na(0,.2,-1.53,0,.82,.3,.04)),i([.36,.07,.06]))}let he={value:0},ge=new ie,ve=[],be=e=>(ve.push(e),e),Se=()=>({...v.clone(Be.fog),...t.light.relief,uTime:he}),Ce=be(new je({vertexShader:Ji,fragmentShader:Yi,uniforms:Se(),vertexColors:!0,fog:!0})),we=be(new je({vertexShader:Ji,fragmentShader:Yi,uniforms:Se(),vertexColors:!0,fog:!0,side:2})),Te=new _(be(C.geometry()),Ce),Ee=new _(be(w.geometry()),we);Ee.geometry.boundingSphere.radius+=.5;let Oe=be(pe.geometry());Oe.translate(-me.x,-.12,-me.z);let ke=new _(Oe,we);ke.position.set(me.x,$r,me.z),Hr(t,ke),ge.add(Te,Ee,ke);let Me=be(ua(e)),Ne={value:0},Pe={uAfterglow:{value:t.light.image(new URL(new URL(`afterglow-kGGzR6_C.webp`,import.meta.url).href,``+import.meta.url).href,()=>{Ne.value=1})},uSkyReady:Ne,uSunH:{value:fi},uMoon:{value:mi},uTime:he,uSky:{value:Me.texture},uHills:{value:be(da())}},Fe=new _(be(new de(2,2,2)),be(new je({vertexShader:Ui,fragmentShader:Wi,uniforms:Pe,side:1,depthTest:!1,depthWrite:!1})));Fe.frustumCulled=!1,Fe.renderOrder=-1e3,ge.add(Fe);let Ie=r.filter(e=>e.c===yi&&e.i>3).map(e=>({l:e,d:-ni(e.x,e.z)})).sort((e,t)=>t.d-e.d).slice(0,Gi).map(({l:e})=>new Re(e.x,e.y,e.z,.8));for(;Ie.length<Gi;)Ie.push(new Re(0,-100,0,0));let ze=be(new Le(192,72));ze.rotateX(-Math.PI/2);let Ve=new _(ze,be(new je({vertexShader:Ki,fragmentShader:qi,uniforms:{...Pe,uMiddle:{value:new f(Zr,Qr)},uLamps:{value:Ie}}})));Ve.position.y=$r,ge.add(Ve);{let e=new E(1,1),r=be(new ye);r.setIndex(e.getIndex()),r.setAttribute(`position`,e.getAttribute(`position`));let a=new Float32Array(i.length*3),s=new Float32Array(i.length*4),c=new Float32Array(i.length*3);i.forEach((e,t)=>{a.set([e.x,e.y,e.z],t*3),s.set([e.size,n(),e.kind,e.w],t*4),c.set(e.c,t*3)}),r.setAttribute(`iPos`,new Ae(a,3)),r.setAttribute(`iPar`,new Ae(s,4)),r.setAttribute(`iCol`,new Ae(c,3)),r.instanceCount=i.length;let l=be(new je({vertexShader:Zi,fragmentShader:Qi,uniforms:{uTime:he,sceneFocus:t.light.focus},transparent:!0,depthWrite:!1,blending:2})),u=new _(r,l);u.frustumCulled=!1,u.renderOrder=2,ge.add(u);let d=new _(be(new E(1,1)),be(new je({vertexShader:$i,fragmentShader:ea,uniforms:{uTime:he,uAt:{value:new S(G.x,o+.08,G.z)},uSize:{value:new f(.95,1.25)}},transparent:!0,depthWrite:!1,blending:2})));d.frustumCulled=!1,d.renderOrder=1,ge.add(d)}return t.finish({group:ge,frame(e){he.value+=e;let t=he.value;ke.position.y=$r+Math.sin(t*.9)*.022,ke.rotation.set(Math.sin(t*.53)*.012,0,Math.sin(t*.7)*.022)},dispose(){for(let e of ve)e.dispose()}})}function ua(e){let t=new c(Ri,zi,{depthBuffer:!1,magFilter:le,minFilter:le,wrapS:te,wrapT:ce,generateMipmaps:!1}),n=new je({vertexShader:Bi,fragmentShader:Vi,uniforms:{uSunH:{value:fi},uMoon:{value:mi}},depthTest:!1,depthWrite:!1}),r=new E(1,1),i=new _(r,n);i.frustumCulled=!1;let a=new Ee;a.add(i);let o=e.getRenderTarget();try{e.setRenderTarget(t),e.render(a,new ge)}finally{e.setRenderTarget(o)}return r.dispose(),n.dispose(),t}function da(){let e=1024,t=new Uint8Array(e*4);for(let n=0;n<e;n++){let r=(n/e-.5)*Math.PI*2,i=Math.sin(r),a=Math.cos(r),o=.03+.1*Jr(i*2.6+4,a*2.6+4),s=.01+.055*Jr(i*4.3+21,a*4.3+21);t[n*4]=Math.round(o/.16*255),t[n*4+1]=Math.round(s/.16*255),t[n*4+3]=255}let n=new m(t,e,1,me);return n.magFilter=n.minFilter=le,n.wrapS=te,n.needsUpdate=!0,n}var fa={x:oi.x,y:ci(oi.x,oi.z)+Ni,z:oi.z+.06},pa=[...ki.flatMap(([e,t,n,r])=>[-.28,0,.28].map(i=>({x:e+Math.cos(n)*r*i,z:t-Math.sin(n)*r*i,y:ci(e,t)+.56,ry:n+Math.PI,kind:`log`}))),{x:-.8,z:K.z1-.7,y:K.y+.1,ry:0,kind:`cushion`},{x:.5,z:K.z1-.6,y:K.y+.1,ry:0,kind:`cushion`}];function ma(e){return{sky:1776186,fog:e?{color:2762312,near:70,far:260}:{color:2762312,near:14,far:150},hemi:{sky:11842286,ground:7232880,intensity:1.25},sun:{color:16765094,intensity:1.1}}}var ha=e=>typeof e==`number`&&Number.isFinite(e)?Math.min(1,Math.max(0,e)):1;function ga(e){let t=e&&typeof e==`object`?e:{};return{sfx:ha(t.spaceSfxVolume),music:ha(t.spaceMusicVolume),ambient:ha(t.spaceAmbientVolume)}}function _a(){try{return ga(JSON.parse(localStorage.getItem(`dcneo-settings-v1`)??`{}`))}catch{return ga(null)}}var va=null;function ya(){if(!va){let e=Ue(_a());va=e,typeof window<`u`&&window.addEventListener(`storage`,t=>{if(t.key!==`dcneo-settings-v1`)return;let n=_a(),r=e.peek();(n.sfx!==r.sfx||n.music!==r.music||n.ambient!==r.ambient)&&(e.value=n)})}return va}function ba(e,t,n,r){let i=ya();return t.value=n*i.peek()[r],He(()=>{let a=n*i.value[r];Math.abs(t.value-a)>1e-6&&t.setTargetAtTime(a,e.currentTime,.05)})}var xa=.5/3,Sa={x:2.2,z:-.4,near:2.6},Ca=null;function wa(){try{let e=JSON.parse(localStorage.getItem(`dcneo-settings-v1`)??`{}`).speakerId;return typeof e==`string`?e:``}catch{return``}}function Ta(e,t,n){let r=e.createBuffer(2,Math.floor(t*e.sampleRate),e.sampleRate);for(let t=0;t<2;t++)n(r.getChannelData(t),e.sampleRate,t);return r}function Ea(e,t,n){let r=e.createBufferSource();return r.buffer=t,r.loop=!0,r.connect(n),r.start(),r}function Da(e,t,n,r,i){t.value=(n+r)/2;let a=e.createOscillator();a.frequency.value=1/i;let o=e.createGain();o.gain.value=(r-n)/2,a.connect(o).connect(t),a.start()}function Oa(e,t,n,r){return Ta(e,9,(e,i,a)=>{let o=r,s=()=>((o=o*16807%2147483647)&65535)/65535,c=Math.floor(i*.017);for(let r=.2;r<8.6;r+=n*(.9+s()*.25)){s()<.18&&(r+=n*(2+s()*3));for(let n=0;n<3;n++){let o=Math.floor((r+n*.031)*i);for(let n=0;n<c&&o+n<e.length;n++){let r=Math.sin(Math.PI*n/c);e[o+n]+=Math.sin(2*Math.PI*t*n/i)*r*r*(a?.8:1)}}}})}function ka(){return Aa(ja)}function Aa(e){let t;try{t=new AudioContext({latencyHint:`playback`})}catch{return{at(){},stop(){}}}let n=wa();n&&t.setSinkId?.(n).catch(()=>{});let r=t.createGain();r.gain.value=0,r.connect(t.destination),Ca??=Ke();let i=Ca,a=ya(),o=-1,s=He(()=>{let e=a.value.ambient,n=o>=0&&e!==o;o=e,r.gain.setTargetAtTime(i.value?xa*e:0,t.currentTime,i.value&&!n?1.2:.1)}),c=e(t,r),l=()=>void t.resume().catch(()=>{});window.addEventListener(`pointerdown`,l),window.addEventListener(`keydown`,l);let u=!1;return{at(e,t){u||c(e,t)},stop(){u||(u=!0,s(),window.removeEventListener(`pointerdown`,l),window.removeEventListener(`keydown`,l),r.gain.setTargetAtTime(0,t.currentTime,.12),setTimeout(()=>void t.close().catch(()=>{}),600))}}}function ja(e,t){let n=Ta(e,5,e=>{for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1});{let r=e.createBiquadFilter();r.type=`lowpass`,r.frequency.value=420,r.Q.value=.3;let i=e.createGain();Da(e,i.gain,.1,.34,7.3),Ea(e,n,r).playbackRate.value=.93,r.connect(i).connect(t);let a=e.createBiquadFilter();a.type=`bandpass`,a.frequency.value=1300,a.Q.value=.8;let o=e.createGain();Da(e,o.gain,0,.05,3.1),Ea(e,n,a),a.connect(o).connect(t)}for(let[n,r,i,a]of[[4350,.46,-.6,7],[4820,.61,.55,23]]){let o=e.createGain();o.gain.value=.02;let s=e.createStereoPanner();s.pan.value=i,Ea(e,Oa(e,n,r,a),o),o.connect(s).connect(t)}let r=e.createGain();r.gain.value=0,r.connect(t);{let t=Ta(e,7,(e,t)=>{let n=0;for(let t=0;t<e.length;t++)n+=(Math.random()*2-1-n)*.02,e[t]=n*1.6;for(let n=0;n<60;n++){let n=Math.floor(Math.random()*(e.length-t*.05)),r=Math.floor(t*(.002+Math.random()*.012)),i=.25+Math.random()*.6;for(let t=0;t<r;t++)e[n+t]+=(Math.random()*2-1)*i*Math.exp(-5*t/r)}}),n=e.createBiquadFilter();n.type=`highpass`,n.frequency.value=120,Ea(e,t,n),n.connect(r)}let i=-1;return(t,n)=>{let a=Math.hypot(t-Sa.x,n-Sa.z)/Sa.near,o=.5/(1+a*a);Math.abs(o-i)<.004||(i=o,r.gain.setTargetAtTime(o,e.currentTime,.2))}}var Ma=e=>()=>Aa((t,n)=>Pa(e,t,n));function Na(e,t,n,r){let i=e.createGain();i.gain.value=0,i.connect(t);let a=-1;return{gate:i,move(t,o){let s=n*r(t,o);Math.abs(s-a)<6e-4||(a=s,i.gain.setTargetAtTime(s,e.currentTime,.33))}}}function Pa(e,t,n){let r=(e,t)=>1/(1+(e/t)**2),i=e===`gym`||e===`club`||e===`store`,a=Ta(t,3.56,e=>{for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}),o=[],s=(e,r)=>{let i=Na(t,n,e,r);return o.push(i),i.gate};function c(e,n,r,i,o,s=1){let c=t.createBiquadFilter();c.type=`bandpass`,c.frequency.value=n,c.Q.value=r,Ea(t,a,c).playbackRate.value=s;let l=t.createOscillator(),u=t.createGain(),d=t.createGain();l.frequency.value=1/i,u.gain.value=o,d.gain.value=1-o,l.connect(u).connect(d.gain),l.start(),c.connect(d).connect(e)}function l(e,n,r,i,a,o,s,c,l=`sine`){let u=t.currentTime+a,d=t.createOscillator(),f=t.createGain(),p=t.createStereoPanner();p.pan.value=c,d.type=l,d.frequency.setValueAtTime(n,u),d.frequency.exponentialRampToValueAtTime(r,u+o),f.gain.setValueAtTime(1e-5,u),f.gain.exponentialRampToValueAtTime(i,u+s),f.gain.exponentialRampToValueAtTime(1e-5,u+o),d.connect(f).connect(p).connect(e),d.onended=()=>{d.disconnect(),f.disconnect(),p.disconnect()},d.start(u),d.stop(u+o+.002)}let u,d=13.9;if(e===`onsen`){let e=s(.168,(e,t)=>.165+.835*r(t+11.93,5.6)),t=s(.117,(e,t)=>r(Math.hypot(e+9.6,t+4.08),3.61));c(e,568,.85,8.51,.166),c(e,1456,1.64,4.36,.304,.613),c(t,2487,1.45,1.54,.33,1.32),u=()=>{let e=610+Math.random()*976,n=Math.random()*.57-.43;for(let r=0;r<4;r++)l(t,e+r*186,e*1.52,.133/(r+1),r*.081,.067,.004,n)},d=1.39}else if(e===`room`){let e=s(.061,(e,t)=>r(14-Math.max(Math.abs(e),Math.abs(t)),4.15));c(e,331,.81,9.87,.38,.759),c(e,1248,1.27,7.97,.43)}else if(i){let t=s(.083,(t,n)=>e===`gym`?r(11-Math.abs(n),4.951):r(e===`club`?4-t:5+t,3.541));c(t,418,1.037,10.95,.347),c(t,922,2.11,8.44,.41,.737),e===`club`&&c(s(.089,(e,t)=>r(Math.hypot(e+3.2,t-1.8),3.27)),192,2.184,4.8,.109,.557),u=()=>{let n=Math.random()*.94-.47,r=2096+Math.random()*616,i=e===`store`?.053:.092;l(t,r*.69,r,i,0,.186,.073,n),l(t,r,r*.77,i*.882,.203,.118,.043,n),l(t,r*1.07,r*.84,i*.73,.348,.136,.047,n)}}else if(e===`yard`){c(s(.07,()=>1),296,.72,11.7,.41,.71),c(s(.052,(e,t)=>.25+.75*r(Math.min(34+e,24-Math.abs(t)),7)),1730,.9,6.9,.46);let e=t.createBiquadFilter();e.type=`bandpass`,e.frequency.value=1180,e.Q.value=1.1;let i=t.createGain();i.gain.value=.11,e.connect(i).connect(n),u=()=>{let t=Math.random()*1.4-.7,n=455+Math.random()*70,r=2+Math.floor(Math.random()*2);for(let i=0;i<r;i++)l(e,n,n*.76,.5-i*.07,i*.62,.4,.05,t,`sawtooth`)},d=17.3}else if(e===`raid`){let e=s(.138,(e,t)=>.18+.82*r(13.5-Math.hypot(e,t),3.159));c(e,148,.963,12.34,.227,.953),c(e,411,3.078,8.73,.397,.753),c(s(.077,(e,t)=>r(Math.hypot(e-3.2,t-11),2.116)),1147,9.21,5.984,.391,.543)}else{let e=s(.054,(e,t)=>r(4.9-Math.abs(e),3.12)*r(t,7.6));c(e,436,1.43,8.83,.391),c(e,1694,2.327,11.97,.412,.837);let t=s(.049,(e,t)=>r(Math.hypot(Math.abs(e)-4.95,t-3.6),3.38));u=()=>{let e=Math.random()-.5;for(let[n,r]of[[1451,.111],[2174,.086],[2989,.043]])l(t,n,n*.999,r,0,1.55,.011,e)},d=21.31}let f=t.currentTime+d*.39;return(e,n)=>{for(let t of o)t.move(e,n);u&&t.state===`running`&&t.currentTime>f&&(f=t.currentTime+d*(.68+.82*Math.random()),u())}}var Fa={x:18.25,halfWidth:2.59,length:6.7,short:1.98,net:1.53,post:3.05},Ia={x:11.95,z:-1.5,width:3},La=24.55,Ra={back:-6.2,sill:-.8,edge:1.72,end:5.4,floor:.48,ceiling:3.45},za={z:-.35,width:1.64,depth:.43},Ba={x:-3.32,z:-.55},Va={x:-1.63,z:.75},Ha={x:.08,z:1.14},Ua={x:3.85,z:.74},Wa={x:1.85,y:3.22,z:-.62},Ga={x:.61,z:-.1},Ka=[{x:5.35,z:2.75,size:1.25},{x:2.25,z:-6.75,size:1.14},{x:1.6,z:8.7,size:1.03},{x:10.1,z:10.35,size:.85},{x:-6.58,z:8.71,size:.96},{x:-8.35,z:-7.1,size:1.1}],qa=[{x:1.45,y:.77,z:-4.99},{x:1.45,y:.77,z:4.99},{x:4.95,y:.36,z:-2.85},{x:8.5,y:.36,z:.8}],Ja=[[-5.4,-3.6],[-.01,.01],[3.6,5.4]],Ya={x:1.25,z:2.02,yaw:2.85,ry:2.85,pitch:.055},{back:Xa,sill:Za,edge:Qa,end:$a,floor:eo}=Ra,to=[...[-3.95,-2.85,-1.8,1.25,2.4,3.55].map(e=>({x:Qa-.15,y:eo,z:e,ry:Math.PI/2,kind:`engawa`})),...[0,1,2,3].map(e=>{let t=e*Math.PI/2;return{x:Ba.x-Math.sin(t)*1.03,z:Ba.z-Math.cos(t)*1.03,y:eo+.085,ry:t,kind:`zabuton`}})],no=[[Ia.x-.55,Ia.x+.55,-12,Ia.z-Ia.width/2+.28],[Ia.x-.55,Ia.x+.55,Ia.z+Ia.width/2-.28,12],[Fa.x-Fa.post-.3,Fa.x+Fa.post+.3,-.55,.55],[Xa-1,Za+.25,$a-.28,25],[Xa-1,Za+.25,-25,-$a+.28],...Ja.map(([e,t])=>[Za-.3,Za+.3,e-.26,t+.26])],ro=[{...Ba,r:.88},{...Va,r:.41},{...Ha,r:.54},{...Ua,r:.88},{...Ga,r:.3},...Ka.map(({x:e,z:t,size:n})=>({x:e,z:t,r:n*.48+.18})),...qa.map(e=>({...e,r:.35}))],io={bound(e){e.x=Math.max(Xa+.9,Math.min(24.1,e.x)),e.z=Math.max(-11.55,Math.min(11.55,e.z));for(let{x:t,z:n,r}of ro){let i=e.x-t,a=e.z-n,o=Math.hypot(i,a);o>=r||(e.x=t+(o?i*r/o:r),e.z=n+(o?a*r/o:0))}for(let[t,n,r,i]of no)e.x<=t||e.x>=n||e.z<=r||e.z>=i||(Math.min(e.x-t,n-e.x)<Math.min(e.z-r,i-e.z)?e.x=e.x-t<n-e.x?t:n:e.z=e.z-r<i-e.z?r:i)},height(e,t){return e>=Xa&&e<=Qa&&Math.abs(t)<=$a?eo:e>Qa&&e<=Qa+za.depth&&Math.abs(t-za.z)<za.width/2?eo/2:0}},ao=(e,t,r)=>n.smoothstep(e,t,r);function oo(e,t=new S){let n=e%180,r=1-ao(n,38,68)+ao(n,153,180),i=ao(n,86,115)-ao(n,148,172);return t.set(r,Math.max(0,1-r-i),i)}function so(e=oo(Date.now()/1e3)){let{x:t,y:n,z:r}=e,i=(e,i,a)=>e*t+i*n+a*r,a=(e,i,a)=>new C(e).multiplyScalar(t).add(new C(i).multiplyScalar(n)).add(new C(a).multiplyScalar(r)).getHex(),o=a(10016767,16755315,1320783);return{sky:o,fog:{color:o,near:35,far:105},hemi:{sky:a(16776434,16768974,12375551),ground:a(10915701,11629661,9727330),intensity:i(1.75,1.4,1.05)},sun:{color:a(16774367,16757353,16767148),intensity:i(1.65,1.8,.95)}}}var co=new S(.88,.94,-.28).normalize(),lo=new S(.68,.22,-.74).normalize(),uo=class{map=Ln(1024,1024);constructor(){let[,e]=this.map;e.fillStyle=`white`,e.fillRect(0,0,1024,1024),e.translate(512,512),e.scale(32,-32)}shade(e,t,n,r,i=.64){let[,a]=this.map;a.save(),a.translate(e,t),a.scale(n,r);let o=a.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,`rgba(0,0,0,${i})`),o.addColorStop(.44,`rgba(0,0,0,${i*.76})`),o.addColorStop(1,`transparent`),a.fillStyle=o,a.fillRect(-1,-1,2,2),a.restore()}texture(){return Rn(this.map[0],!1)}},fo={WOOD:F.Wood,TATAMI:F.Tatami,STONE:F.Stone,GROUND:F.Ground,LEAVES:F.Leaves,PRINT:F.Print,RICE:F.Rice,WATER:F.Water,BARK:F.Bark,SHOJI:F.Shoji,TEA:F.Tea,MELON:F.Melon,COURT:F.Court},po=`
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
`,mo=`
  uniform sampler2D uCedar, uSurfaces, uLeaves, uPrint, uContacts;
  uniform sampler2DShadow uHigh, uLow;
  uniform mat4 uFromHigh, uFromLow;
  uniform vec3 uPhase, uNoon, uEvening;
  uniform vec4 uFocus;
  uniform vec3 uLamp[${qa.length}];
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
      for (int i = 0; i < ${qa.length}; i++) lamp += pool(pos - uLamp[i], 1.65) * 2.;
      lamp += 1.4 * pool(pos - vec3(-3.32,2.35,-.55), .32);
      lamp += .94 * pool(pos - vec3(-2.84,2.52,3.1), .37);
      lamp += .42 * pool(pos - vec3(.23,1.02,1.12), .65);
      lamp += .19 * room;
      if (pos.x > 9.) {
        // Mirrored rows of paper lamps, with a smaller light on each gate post.
        float post = pos.x < ${(La+Ia.x)*.5} ? ${(Ia.x+.15).toFixed(2)} : ${(La-.15).toFixed(2)};
        vec3 local = vec3(pos.x - post, pos.y - 2.08, abs(pos.z));
        lamp += 2.4 * (pool(local - vec3(0.,0.,5.), .72) + pool(local - vec3(0.,0.,9.), .72));
        lamp += 1.8 * pool(vec3(pos.x - ${Ia.x}, pos.y - 1.38, abs(pos.z + ${-Ia.z}) - ${Ia.width/2}), 1.4);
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
      float h = clamp((pos.y - ${Ra.floor+.071}) / .161, 0., 1.);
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
`;function ho(e,t,n){let r=new l(n,n,g);r.compareFunction=515,r.minFilter=r.magFilter=le;let i=e.keep(new c(n,n,{depthTexture:r,format:u})),a=new ne(-13,13,13,-13,.1,54);return a.position.copy(t).multiplyScalar(27),a.lookAt(0,0,0),a.updateMatrixWorld(),{camera:a,target:i,depth:r,matrix:new h().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse)}}function go(e,t,n,r){let i=ho(e,co,1792),a=ho(e,lo,1536),s=new o,c=new Ie(s);function l(t){let n=e.keep(c.load(t));return n.colorSpace=ve,n.anisotropy=4,n}let u=l(new URL(new URL(`cedar-CKzEuVyj.webp`,import.meta.url).href,``+import.meta.url).href);u.wrapS=u.wrapT=ee;let d={uTime:{value:0},uFocus:{value:new Re(0,0,0,0)},uPhase:{value:oo(Date.now()/1e3)},uLoaded:{value:0},uCedar:{value:u},uSurfaces:{value:l(new URL(new URL(`surfaces-l19ju5_B.webp`,import.meta.url).href,``+import.meta.url).href)},uLeaves:{value:l(new URL(new URL(`garden-BrOp8wAg.webp`,import.meta.url).href,``+import.meta.url).href)},uValley:{value:l(new URL(new URL(`valley-BzE48gzv.webp`,import.meta.url).href,``+import.meta.url).href)},uPrint:{value:e.keep(n)},uContacts:{value:e.keep(t.texture())},uHigh:{value:i.depth},uLow:{value:a.depth},uFromHigh:{value:i.matrix},uFromLow:{value:a.matrix},uNoon:{value:co},uEvening:{value:lo},uLamp:{value:qa.map(({x:e,y:t,z:n})=>new S(e,t,n))},uBasin:{value:new f(Ua.x-.12,Ua.z)}},p=t=>e.keep(new je({uniforms:d,defines:t?{...fo,SHELL:1}:fo,side:2,vertexShader:po,fragmentShader:mo})),m=e.keep(new je({uniforms:{uLeaves:d.uLeaves},side:2,colorWrite:!1,vertexShader:`
      attribute vec3 finish;
      varying vec2 st;
      varying float leaf;
      void main(){
        leaf = finish.x == ${F.Leaves}. ? 1. : 0.;
        st = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 st;
      varying float leaf;
      uniform sampler2D uLeaves;
      void main() {
        if (leaf > .5 && texture2D(uLeaves, st).a < .55) discard;
        gl_FragColor = vec4(1.);
      }`})),h=new Ee,g=!0,v=()=>{g=!0};return s.onLoad=()=>{d.uLoaded.value=1,v()},r.domElement.addEventListener(`webglcontextrestored`,v),e.keep({dispose:()=>r.domElement.removeEventListener(`webglcontextrestored`,v)}),{uniforms:d,solid:p(!1),shell:p(!0),cast(e){h.add(new _(e.geometry,m))},update(){if(!g)return;let e=r.getRenderTarget();try{for(let{target:e,camera:t}of[i,a])r.setRenderTarget(e),r.render(h,t);g=!1}finally{r.setRenderTarget(e)}}}}function _o(e,t){let n=N(534),r=[],i=[],a=(e,t,n,a,o)=>{r.push(e,t,n),i.push(a,o)};for(let e=0;e<98;e++)a(Ga.x+.096,Ra.floor+.133,Ga.z,0,e/98);for(let e=0;e<134;e++)a(n()*3.7-1.6,.56+n()*2.5,n()*9.8-4.9,1,n());for(let e=0;e<98;e++)a(2.8+n()*8.6,.46+n()*1.23,n()*21-10.5,2,n());for(let{x:e,y:t,z:r}of qa)a(e,t,r,3,n());for(let e=0;e<19;e++)a(Ua.x-.12,.506,Ua.z,4,n());let{uPhase:o,uTime:c}=t.uniforms,l={value:1},u=e.keep(new De);u.setAttribute(`position`,new s(r,3)),u.setAttribute(`seed`,new s(i,2));let d=e.keep(new je({uniforms:{uPhase:o,uTime:c,uHeight:l},depthWrite:!1,transparent:!0,blending:2,vertexShader:`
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
      }`})),p=new Te(u,d),m=new f;p.onBeforeRender=e=>{l.value=e.getRenderTarget()?.height??e.getDrawingBufferSize(m).y},e.group.add(p)}var vo={color:10131791,gloss:.12},yo=7828289;function bo(e,t){let{x:n,z:r}=Ua,i=new Oe([[.02,0],[.48,.002],[.58,.055],[.64,.28],[.61,.49],[.56,.556],[.49,.569],[.4,.54],[.367,.38],[0,.284]].map(([e,t])=>new f(e,t)),43),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=Math.atan2(a.getX(e),a.getZ(e)),n=1+Math.sin(3*t)*.04+Math.cos(7*t)*.022+Math.sin(e*2.72)*.012;a.setXYZ(e,a.getX(e)*n,a.getY(e)+Math.sin(6*t)*.009,a.getZ(e)*n)}i.computeVertexNormals(),e.add(i,e.kit.frame(n,0,r,0),rr(13094323)),e.disc({color:4548185,surface:F.Water,gloss:1.13},n,.502,r,.406,.005),t.shade(n,r,1.01,.94,.94);for(let t of[.21,.51,.84])e.disc(yo,n+.56,t,r,.065,.018);e.rod(vo,[n+.56,0,r],[n+.56,.98,r],.061),e.rod(vo,[n+.8,1.008,r],[n-.054,.872,r],.064),e.rod(3747104,[n-.055,.872,r],[n-.058,.872,r],.048);for(let t of[.22,.64])e.disc(yo,n+t,.881+t*.16,r,.069,.014,0,R);for(let t=0;t<5;t++)e.disc(5390379,n+.56,.765+t*.015,r,.069,.012);let o={color:11198442,gloss:1,glow:.19},s=[n-.06,.857,r];for(let t=1;t<=9;t++){let i=t/9,a=[n-.06-.06*i,.857-.36*i*i,r];e.rod(o,s,a,.008-.003*i),s=a}for(let t=0;t<9;t++){let i=t*L/9;e.oval(rr(t%2?9346926:14013121),n+.62*Math.cos(i),.034,r+.61*Math.sin(i),.17,.09+t%3*.036,.23,-i)}}function xo(e,t){let n=N(243),i={color:11442306,surface:F.Bark};for(let{x:a,z:o,size:s}of Ka){t.shade(a,o,2*s,1.9*s,.94);let c=[a-.24*s,1.96*s,o+.19*s];e.rod(i,[a,-.11,o],[a+.08*s,.7*s,o],.43*s,.307*s),e.rod(i,[a+.08*s,.56*s,o],c,.319*s,.24*s),e.oval(i,...c,.237*s,.247*s,.234*s);for(let t=0;t<7;t++){let l=t*L/7+.25*n(),u=Math.cos(l),d=Math.sin(l);e.rod(i,[a,.42*s,o],[a+u*.87*s,-.064,o+d*.87*s],.24*s,.065*s);let f=.82+n()*.65,p=[c[0]+u*f*s,c[1]+(.36+1.21*n())*s,c[2]+d*f*s];e.rod(i,[c[0],c[1]-.35*s*n(),c[2]],p,.16*s,.084*s);for(let t=0;t<3;t++){let a=l+.86*(t-1),o=(.73+n())*s,c=[p[0]+Math.cos(a)*o,p[1]+(.07+1.32*n())*s,p[2]+Math.sin(a)*o];e.rod(i,p,c,.079*s,.021*s);for(let t=0;t<5;t++){let i=n()*L,a=(n()-.5)*2.4,o=(n()-.5)*1.8,l=(.96+n()*1.33)*s,u=[12506503,10140037,14806686,12049564][t%4],d=new S(0,l*.44,0).applyEuler(new r(a,i,o,`YXZ`));e.plane({surface:F.Leaves,color:u,glow:.052},c[0]+d.x,c[1]+d.y,c[2]+d.z,l,l*.94,i,a,o)}}}}let{x:a,z:o,size:s}=Ka[0],c=[a+.08,3.71,o-1.24];e.rod(i,[a-.24*s,1.96*s,o+.19*s],c,.157,.091);for(let t of[-1,1]){let r=t<0?[a-.61,4.51,o-3.52]:[a+1.42,3.94,o-2.53];e.rod(i,c,r,.091,.02);for(let t=0;t<9;t++){let i=t*2.4,a=.86+n()*.71;e.plane({surface:F.Leaves,color:t%2?12114316:14806686,glow:.05},r[0]+.65*Math.cos(i),r[1]+.42*n(),r[2]+.72*Math.sin(i),a,a,L*n(),n()*1.4-.7,.86*Math.cos(i))}}}function So(){let e=new _e(1,10,7),{uv:t,position:n}=e.attributes;for(let e=0;e<n.count;e++){t.setXY(e,.5+n.getX(e)*.44,.52+n.getY(e)*.435);let r=1+.056*Math.sin(5*n.getX(e)+3*n.getZ(e));n.setXYZ(e,n.getX(e)*r,n.getY(e)*r,n.getZ(e)*r)}return e}function Co(e,t){let n=N(152),r=So(),i=(t,r,i,a,o,s)=>e.plane({surface:F.Leaves,color:n()>.5?14153415:16777215,glow:.018},t,r+o*.43,i,a,o,L*n(),(n()-.5)*.94,(n()-.5)*.61,s),a=(a,o,s,c)=>{t.shade(a,s,c,c,.81);for(let t=0;t<11;t++){let l=t*2.4,u=c*Math.sqrt(t/11)*.55,d=a+u*Math.sin(l),f=s+u*Math.cos(l),p=c*(.82+n()*.36)-u*.56;if(i(d,o,f,.78*c,p,1),t%2)continue;let m=(.115+n()*.08)*c,h=[16768255,12446719,15325951,16777215][Math.floor(n()*4)];e.add(r,e.kit.m(d,o+p*.91,f,m,m*.87,m,n()*L,.34),{surface:F.Leaves,color:h,glow:.009},2)}};for(let[e,t,n]of[[3.06,-4.32,.83],[3.98,-4.89,1],[2.9,3.92,.98],[3.82,3.57,1.06],[4.8,3.85,1.14],[4.72,1.78,.88],[5.49,1.13,1.11],[6.36,1.42,.96],[6.54,2.38,1.19],[6.02,-5.96,.88],[7,-6.45,1.07],[8.92,-9.87,1.16],[1.54,-7.8,1.27],[1.38,7.23,.95],[7.62,8.4,1.02],[8.81,9.27,1.1]])a(e,0,t,n);for(let[t,n,a]of[[-5.79,1.68,-3.92],[-5.79,.96,.18]]){a<0&&e.oval({color:7315081,gloss:.67},t,n+.15,a,.11,.163,.11);for(let o=0;o<3;o++)e.rod(6780739,[t,n+.12,a],[t+.05,n+.43+o*.042,a+(o-1)*.122],.006),i(t+.035,n+.27,a,.434,.23,1),e.add(r,e.kit.m(t+.05,n+.435+o*.042,a+(o-1)*.122,.102,.093,.102,o),{surface:F.Leaves,color:16772607},2)}for(let e=0;e<216;e++){let t=e<96?11.78+n()*.53:n()*12,r=e<96?(e-48)*.259:(e%2?1:-1)*(11.1+n()*1.37);if(!(e<96&&Math.abs(r-Ia.z)<Ia.width/2+.25))for(let e=0;e<4;e++)i(t+n()-.48,0,r+n()-.5,.53+n()*.54,.3+n()*.5,e%3?3:1)}for(let e=0;e<137;e++){let e=.12+n()*10.95,r=(n()-.5)*22.4;if(e<3.05&&Math.abs(r)<Ra.end+.95||Math.hypot(e-Ua.x,r-Ua.z)<1.67)continue;let a=r+.48+Math.sin((e-2)*.74)*1.23;if(Math.abs(a)<1.35)continue;let o=.21+n()*.52;t.shade(e,r,o*1.5,o,.67);for(let t=0;t<17;t++){let a=t*2.39,s=Math.sqrt(t/17)*o,c=(.84+n()*.64)*o-s*.67;i(e+s*Math.sin(a)*1.4,0,r+s*Math.cos(a),c*1.5,c,t%6?3:1)}}for(let e=0;e<95;e++){let t=n()*L,r=.72+n()*.53;Math.sin(t)<-.71||i(Ua.x+r*Math.cos(t),0,Ua.z+r*Math.sin(t),.42,.28+n()*.39,e%3?3:1)}for(let e of[-1,1]){for(let[t,r]of[[-.95,6.76],[-1.16,7.85],[-.95,9.78],[-3.22,9.05],[-7.72,6.38]])a(t,0,e*r,.87+n()*.41);for(let r=0;r<90;r++){let a=r<30?-1.06:r<60?-(r-30)*.39:-11.61,o=r<30?6.62+r*.18:r<60?11.94:(r-60)*.41,s=.65+n()*.56;t.shade(a,e*o,1,.74,.78);for(let t=0;t<4;t++)i(a+n()-.5,0,e*o+n()-.5,1,s,t%3?1:3)}}}function wo(e,t){let n=N(93),r=La+13;e.plane({surface:F.Ground,color:16777215},r/2-12.48,-.002,0,r,25.4,0,-R);for(let r=0;r<15;r++){let i=2.44+r*.61,a=-.48-Math.sin((i-2)*.74)*1.23+(r%2-.5)*.21;e.oval(rr(15655635),i,-.022,a,.306+n()*.104,.069,.255+n()*.111,n()*Math.PI),t.shade(i,a,.45,.46,.57)}for(let t=0;t<120;t++){let t=2.2+n()*9,r=-.48-Math.sin((t-2)*.74)*1.23+(n()-.5)*1.76,i=.008+n()*.04;e.oval(rr(),t,.001,r,i,.014,i*.73,t)}let i=(t,n,r,i,a)=>{for(let o=0;o<=a;o++){let a=t+r*o,s=n+i*o;e.rod(vo,[a,0,s],[a,.82,s],.05),e.disc(6510646,a,.821,s,.038,.006);for(let t of[.34,.685])e.disc(4667944,a,t,s,.069,.074),o&&e.rod(vo,[a-r,t,s-i],[a,t,s],.031)}};for(let e of[-1,1])i(-11.6,12*e,(La+11.6)/23,0,23);i(Ia.x,-12,0,1.5,6),i(Ia.x,0,0,1.5,8),i(La,-12,0,1.5,16),i(-11.6,-12,0,1.5,16)}function To(e){let t=N(229);for(let n=0;n<15;n++){let r=12.52+n*.42+n*n*.063,i=1.02+n*.167;for(let a=0;a<8*r/i;a++){let o=a*i/2-r*2,s=r+t()*.45,c=.55+t()*.24,l=[14347648,15265966,13294707][n%3];for(let n of[-1,1]){e.plane({surface:F.Rice,color:l,glow:.055},o,c*.39,n*s,i,c,t()*.47,0,0,3);let r=n<0?-s:s+La-Ia.x;e.plane({surface:F.Rice,color:l,glow:.055},r,c*.39,o,i,c,R+t()*.47,0,0,3)}}}}function Eo(e,t,n){wo(e,t),bo(e,t),xo(e,t),Co(e,t);let r=new ar(e.kit);To(r),r.build(n.solid)}function Do(e){let{kit:t}=e,n=I(15386776),{x:r,z:i,width:a}=Ia;for(let t=0;t<3;t++)e.oval(rr(15656148),11.57+t*.58,-.021,i+Math.sin(t*1.3)*.17,.345,.062,.314,t);for(let t of[i-a/2,i+a/2])e.box(n,r,.8,t,.145,1.6,.145),e.box(3490626,r,1.62,t,.19,.065,.19),e.disc({color:16770469,glow:1.6},r,1.38,t,.12,.33),e.disc(4014392,r,1.2,t,.13,.042);let o=i+a/2+1.22;for(let t of[o-.78,o+.78])e.box(n,r,.43,t,.088,.86,.093);e.box(n,r,1.12,o,.108,.71,2.01);let s=t.keep(Wn(800,256,`#144941`,e=>{e.strokeStyle=`#e8cd87`,e.lineWidth=6,e.strokeRect(10,10,780,236),e.fillStyle=`#fff9e6`,e.font=`bold 82px ${P}`,e.fillText(`バドミントン`,162,117),e.fillStyle=`#ffdb79`,e.font=`bold 51px ${P}`,e.fillText(`コートで F を押す`,168,201),e.save(),e.translate(92,91),e.rotate(.44),e.fillStyle=`#fff9e6`,e.beginPath(),e.arc(0,31,18,0,Math.PI),e.fill();for(let t=-2;t<=2;t++)e.beginPath(),e.moveTo(t*6,24),e.lineTo(t*18,-47),e.stroke();e.restore(),e.beginPath(),e.moveTo(55,176),e.lineTo(132,176),e.moveTo(82,151),e.lineTo(55,176),e.lineTo(82,201),e.stroke()})),c=t.mesh(t.keep(new E(1.94,.62)),t.keep(new y({map:s})));c.position.set(r-.057,1.12,o),c.rotation.y=-R}function Oo(e){let{x:t,net:n,post:r}=Fa,{kit:i}=e,a={color:16776161,glow:.48};for(let i of[-1,1]){let o=t+r*i;e.disc(2902861,o,.066,0,.18,.12),e.disc(2179141,o,n/2,0,.048,n),e.disc({color:16756551,glow:.48},o,n-.14,0,.052,.31),e.oval(a,o,n+.02,0,.052),e.box(a,o-i*.057,n-.38,0,.022,.76,.022)}e.box(a,t,n-.024,0,r*2,.048,.028),e.box(2507588,t,n-.76,0,r*2,.017,.017);let[o,s]=Ln(32,32);s.fillStyle=`#16202b`,s.fillRect(0,0,32,3),s.fillRect(0,0,3,32);let c=i.keep(Rn(o));c.wrapS=c.wrapT=te,c.repeat.set(112,13),i.mesh(i.keep(new E(r*2-.12,.72)),i.keep(new y({map:c,transparent:!0,side:2,depthWrite:!1}))).position.set(t,n-.4,0)}function ko(e){let t=N(2173);for(let n of[-1,1]){let r=n>0?La-.15:Ia.x+.15;for(let i of[-9,-5,5,9]){e.box(I(),r,1,i,.09,2,.09),e.oval({color:16759146,glow:1.5},r,2.08,i,.156,.243,.156);for(let t of[1.86,2.3])e.disc(5584427,r,t,i,.092,.043);for(let a=0;a<8;a++){let o=r-n*t()*.69,s=i+t()*2-1,c=.31+.43*t();e.plane({color:14087856,surface:F.Leaves,glow:.03},o,c/2,s,.81,c,L*t(),0,0,1),a%2==0&&e.plane({color:a%4?16759775:11849471,surface:F.Leaves,glow:.025},o,c,s,.37,.36,-n*R,-.63,0,2)}}for(let r=0;r<42;r++){let i=t()*.42+.32;e.plane({color:13491593,surface:F.Leaves,glow:.03},12.9+r*.28,i*.42,n*(11.7+t()*.7),1.25,i,L*t(),0,0,3)}}}function Ao(e){Do(e);let{x:t,halfWidth:n,length:r,short:i}=Fa,a={color:16775644,glow:.53},o=e=>({surface:F.Court,color:e,glow:.25});e.plane(o(13345909),t,.001,0,9.88,18.84,0,-R),e.plane(o(3698789),t,.003,0,9.38,18.32,0,-R),e.plane(o(2656113),t,.005,0,2*n,2*r,0,-R),e.plane(o(3375478),t,.007,0,2*n,2*i,0,-R);for(let o of[-1,1]){e.plane(a,t+o*n,.011,0,.05,r*2+.05,0,-R);for(let s of[i,r])e.plane(a,t,.011,o*s,2*n,.05,0,-R);e.plane(a,t,.011,o*(i+r)/2,.045,r-i,0,-R)}Oo(e),ko(e)}var jo=I(9795429),Mo=I(11704707),No=I(14929076),Po={color:16773072,surface:F.Shoji,glow:.12},Fo=3220519,Io={color:12094287,gloss:.55},{back:Lo,end:Ro,sill:zo,edge:Bo,floor:Vo,ceiling:Ho}=Ra;function Uo(e,t,n,r){let i=(i,a,o,s,c,l)=>e.box(i,t+(r?a:0),Vo+o,n+(r?0:a),s,c,l,r?0:R);i(Po,0,1.32,.87,1.78,.018);for(let e=0;e<6;e++)i(No,-.375+.15*e,.222,.148,.4,.045);for(let e of[-.423,.423])i(Mo,e,1.125,.051,2.25,.08);for(let e of[.045,.42,2.205])i(Mo,0,e,.84,.077,.073);for(let e=-1;e<2;e++)i(Mo,e*.2,1.31,.014,1.714,.048);for(let e=1;e<=8;e++)i(Mo,0,.446+.19*e,.81,.014,.049);i(Fo,.423,.94,.024,.16,.083)}function Wo(e,t){let n=N(882);e.box(jo,(Bo+Lo)/2,Vo-.22,0,Bo-Lo-.08,.37,Ro*2);for(let t=0;t<14;t++){let r=zo+.09+.18*t,i=-Ro;for(;i<Ro;){let t=Math.min(Ro-i,2.7+n()*2.1),a=Vo-.029,o=207+Math.floor(n()*47);if(e.box(I(o*65793,.27),r,a,i+t/2,.177,.058,t-.004),t>.2)for(let n of[i+.043,i+t-.043])e.box(6308651,r,Vo+5e-4,n,.009,.002,.009);if(i+=t,Ro-i<.001)break}}e.box(Mo,Bo-.06,.373,0,.133,.105,Ro*2),e.box(Mo,Bo-.23,.16,0,.14,.32,Ro*2);for(let t=-3;t<4;t++)e.box(jo,Bo-.12,.17,t*1.74,.18,.34,.18);e.box(jo,Bo+za.depth/2,.105,za.z,za.depth-.04,.21,za.width-.1);for(let t=0;t<3;t++)e.box(No,Bo+(t+.5)*za.depth/3,.218,za.z,za.depth/3-.004,.044,za.width);t.shade(Bo+.12,za.z,.71,1.2);for(let e=-5;e<=5;e++)t.shade(Bo-.14,e,.69,1,.61);for(let t=0;t<6;t++)for(let n=0;n<3;n++){let r=(n+t)%2==0;for(let i of[-1,1]){let a=Lo+.9+n*1.8+(r?i*.45:0),o=-Ro+.9+t*1.8+(r?0:i*.45);e.box({surface:F.Tatami,color:r?16775646:15462360},a,Vo-.011,o,.899,.044,1.798,r?0:R);for(let t of[-1,1])e.box(3557177,a+(r?t*.432:0),Vo+.012,o+(r?0:t*.432),.035,.004,1.8,r?0:R)}}e.box(No,zo,Vo+.018,0,.17,.036,Ro*2);for(let t of[-1,1])e.box(jo,zo+t*.038,Vo+.036,0,.014,.004,Ro*2)}function Go(e,t){for(let t of[-1,1]){for(let n=0;n<6;n++)Uo(e,Lo+.45+.9*n,t*Ro,!0);for(let n of[Lo,Lo+1.8,Lo+3.6,zo])e.box(jo,n,1.92,t*Ro,.13,3,.15);for(let n=0;n<2;n++)Uo(e,zo+.04*n,t*(Ro-.45-n*.9),!1);e.box(13612681,-3.5,3.075,t*Ro,5.4,.7,.12),e.box(jo,-3.5,2.795,t*Ro,5.4,.15,.17),e.box(Mo,-3.5,3.28,t*Ro,5.4,.072,.17)}for(let n of[-Ro,-3.6,0,3.6,Ro])e.box(Mo,zo,1.96,n,.176,3,.18),e.box(jo,zo,Vo+.057,n,.19,.104,.19),t.shade(zo,n,.45,.42);for(let t of[2.795,3.338])e.box(Mo,zo,t,0,.22,.145,10.97);e.box(13349260,zo,3.06,0,.04,.42,Ro*2);for(let t=0;t<54;t++){let n=-Ro+.1+.2*t;e.box(jo,zo,3.06,n,.075,.46,.024,0,(t%2?1:-1)*.48)}for(let[t,n,r]of[[-3.92,2.58,.92],[4.92,1.26,.42]]){let i=3.235;for(let a=0;a<r/.026;a++)e.box(a%3?12423249:13805153,1.96,i-.026*a,t,.025,.022,n);for(let a=-3;a<=3;a++)e.box(5715752,1.96,i-r/2,t+n*a/7,.03,r,.009);e.rod(I(16772011),[1.96,i-r,t-n/2],[1.96,i-r,t+n/2],.056)}e.box(Mo,1.95,3.29,0,.14,.135,11.64),e.box(jo,zo,3.85,0,.11,.94,10.8);for(let t=0;t<24;t++)e.box(Mo,-3.51,Ho,(t-11.5)*.45,5.5,.07,.446);for(let t=-3;t<4;t++)e.box(jo,-3.49,3.36,1.78*t,5.57,.18,.175);let n=-2.25,r=.35;for(let t of[-1,1]){let i=n+t*2.36;e.box(No,i,4.24,0,5.08,.1,11.98,0,0,-t*r),e.box(4343632,i,4.36,0,5.16,.145,12.06,0,0,-t*r);for(let a=-21;a<=21;a++)e.rod({color:5593958,gloss:.15},[n,5.29,a*.28],[n+t*4.87,3.526,a*.28],.081),a%2==0&&e.box(Mo,i,4.135,a*.28,5.12,.145,.117,0,0,-t*r);for(let i=0;i<=16;i++)e.box(3488067,n+t*i*.3,5.296-i*.1095,0,.049,.057,12.03,0,0,-t*r);e.box(jo,n+t*4.72,3.31,0,.122,.19,12.05)}e.rod(3356994,[n,5.31,-6.12],[n,5.31,6.12],.151)}function Ko(e,t){e.box(jo,-5.9,1.07,t,.575,1.14,2.16);for(let n of[.55,1.636])e.box(Mo,-5.9,n,t,.65,.065,2.23);for(let n=0;n<4;n++)for(let r of[-1,1]){let i=.7+n*.253,a=t+r*.535;e.box(Mo,-5.585,i,a,.057,.238,1.05),e.box(Fo,-5.55,i,a,.023,.052,.155),e.ring(Io,-5.527,i-.023,a,.042,.007,0,R)}}function qo(e){e.box(13743498,Lo,1.95,0,.12,3,10.8);for(let t of[-Ro,-2.7,0,2.7,Ro])e.box(jo,Lo+.114,1.94,t,.14,3.03,.154);e.box(jo,Lo+.1,2.969,0,.19,.16,10.86);for(let t of[-3.92,3.92])Ko(e,t);e.box(Mo,-5.851,.55,-.55,.67,.152,3.02),e.box(5332295,-6.112,1.996,-.67,.018,1.765,.75),e.plane({surface:F.Print,color:16777215},-6.097,2.04,-.67,.642,1.417,R,0,0,2);for(let t of[1.113,2.874])e.rod(jo,[-6.076,t,-1.137],[-6.076,t,-.203],.026);e.lathe({color:6920334,gloss:.77},-5.79,.632,.18,[[.01,0],[.111,0],[.161,.156],[.15,.286],[.08,.376],[.084,.44],[.097,.454],[.082,.46],[.071,.405]]),e.box(jo,-6.01,2.31,3.86,.23,.914,.425),e.box(Fo,-5.888,2.126,3.86,.026,.402,.346),e.rod(Io,[-5.856,2.383,3.86],[-5.856,2.039,3.86],.009),e.disc(Io,-5.849,2.047,3.86,.081,.018,0,R),e.disc(jo,-5.872,2.538,3.86,.291,.1,0,R),e.plane({surface:F.Print,color:16777215},-5.813,2.538,3.86,.541,.541,R,0,0,3),e.rod(Fo,[-5.804,2.538,3.86],[-5.804,2.61,3.958],.011),e.rod(Fo,[-5.804,2.538,3.86],[-5.804,2.621,3.695],.007);let t=N(99);for(let t of[.594,.974,1.345])e.box(Mo,-5.87,t,1.977,.53,.05,1.47);for(let t of[1.26,2.68])e.box(jo,-5.87,.987,t,.54,.814,.052);let n=[9517870,3556948,7492923,11773816,3428929];for(let r=0;r<17;r++){let i=.622+r%2*.38,a=.173+t()*.131,o=1.37+Math.floor(r/2)*.077;e.box(n[r%n.length],-5.749,i+a/2,o,.239,a,.071),e.box(15193513,-5.626,i+a*.7,o,.01,.012,.066)}}function Jo(e,t){let{x:n,z:r}=Ba,i=I(12419429,.38);e.disc(i,n,Vo+.337,r,.723,.074),e.ring(i,n,Vo+.362,r,.711,.016);for(let i of[-1,1])for(let a of[-1,1])e.box(Mo,n+i*.342,Vo+.15,r+a*.342,.081,.3,.081),t.shade(n+i*.342,r+a*.342,.152,.152);t.shade(n,r,1.17,1.17,.8);for(let n of to)if(n.kind===`zabuton`){let{x:r,z:i}=n;t.shade(r,i,.56,.56),e.box(2574181,r,Vo+.047,i,.624,.058,.624),e.box(4942216,r,Vo+.078,i,.588,.016,.588),e.box(2377054,r,Vo+.087,i,.556,.008,.556);for(let t of[-1,1])for(let n of[-1,1])e.rod(14537126,[r+t*.29,Vo+.07,i+n*.29],[r+t*.36,Vo+.026,i+n*.324],.008,.016)}let a=Vo+.375,o={color:5668454,gloss:.68};e.oval(o,n,a+.081,r,.126,.1,.126),e.disc(o,n,a+.162,r,.073,.024),e.oval(o,n,a+.19,r,.021),e.rod(o,[n+.081,a+.082,r],[n+.196,a+.173,r],.049,.024),e.ring(12751688,n,a+.121,r,.117,.012,0,R,Math.PI);for(let t of[-1,1])e.disc(Mo,n+t*.27,a+.009,r+t*.19,.091,.018),e.disc({color:15921114,gloss:.42},n+t*.27,a+.074,r+t*.19,.058,.112),e.ring(2183312,n+t*.27,a+.108,r+t*.19,.059,.005),e.disc(8549418,n+t*.27,a+.131,r+t*.19,.051,.002)}function Yo(e){let t={color:16769185,glow:2.65};for(let{x:n,y:r,z:i}of qa){let a=.125;e.box(t,n,r,i,.238,.372,.238);for(let t of[-1,1]){e.box(jo,n,r+t*.205,i,.306,.039,.306);for(let o of[-1,1])e.box(jo,n+t*a,r,i+o*a,.022,.39,.022)}e.box(jo,n,r-.256,i,.24,.075,.24),r<Vo&&e.box(jo,n,.04,i,.28,.081,.28);for(let t of[-.115,.115])e.box(Mo,n,r+t,i,.245,.009,.245)}for(let[n,r,i]of[[Ba.x,2.744,Ba.z],[-2.84,2.78,3.1]]){e.rod(Fo,[n,r,i],[n,Ho,i],.011),e.lathe(t,n,r,i,[[.221,-.126],[.354,-.103],[.34,.09],[.187,.161],[0,.164]]);for(let t of[-.11,.09])e.ring(jo,n,r+t,i,.346,.018);for(let t=0;t<12;t++){let a=t*L/12;e.box(Mo,n+.35*Math.cos(a),r,i+.35*Math.sin(a),.018,.213,.018)}}}function Xo(e,t,n){Wo(e,t),Jo(e,t),Yo(e);let r=new ar(e.kit);Go(r,t),qo(r),n.cast(r.build(n.shell))}function Zo(){let[e,t]=Ln(1024,1024),n=N(923);function r(e,n,r,i){t.fillStyle=i,t.beginPath(),t.arc(e,n,r,0,L),t.fill()}function i(e,n,i,a){t.save(),t.translate(e,n),t.rotate(e),t.fillStyle=`#598e64`;for(let e of[-1,1])t.beginPath(),t.ellipse(i,i*.94*e,i*.62,i*.23,.84*e,0,L),t.fill();r(0,0,i,a);for(let e=0;e<5;e++)t.rotate(L/5),t.fillStyle=`#ebf3f4bd`,t.beginPath(),t.moveTo(-.14*i,0),t.lineTo(0,-i*.84),t.lineTo(.14*i,0),t.fill();r(0,0,.17*i,`#ffe791`),t.restore()}t.save(),r(256,256,244,`#be9557`),r(256,256,239,`#fff6dc`),t.clip(),t.strokeStyle=`#cca86587`,t.lineWidth=3;for(let e=-17;e<18;e++)t.beginPath(),t.moveTo(256,518),t.lineTo(256+700*Math.sin(e*.074),518-700*Math.cos(e*.074)),t.stroke();i(173,273,73,`#538acf`),i(271,132,61,`#314f9c`),i(357,259,49,`#5865b9`),t.restore(),t.save(),t.translate(512,0),t.fillStyle=`#fffaed`,t.fillRect(0,0,512,512),t.scale(3,1),t.strokeStyle=`#86a879`,t.lineWidth=3,t.beginPath(),t.moveTo(74,512),t.bezierCurveTo(-70,328,238,288,109,137),t.stroke(),i(42,396,48,`#5e99db`),i(107,282,40,`#345ba0`),i(101,103,34,`#86b8df`),r(85,22,7,`#6b594c`),t.restore(),t.save(),t.translate(0,512),t.fillStyle=`#f8efd7`,t.fillRect(0,0,512,512),t.beginPath(),t.rect(0,0,512,512),t.clip(),t.scale(1,.5),r(340,198,54,`#be5f47`);for(let e=0;e<5;e++){let r=430+e*142,i=t.createLinearGradient(0,r-196,0,r+45);i.addColorStop(0,`rgba(40,58,65,${.34+e*.15})`),i.addColorStop(1,`#f6ecd2`),t.fillStyle=i,t.beginPath(),t.moveTo(0,r+55);for(let i=0;i<518;i+=5)t.lineTo(i,r-150*Math.abs(Math.cos(i*.005+e*2.1))+15*Math.sin(i*.04+e)+n()*14);t.lineTo(512,r+55),t.fill()}t.fillStyle=`#b94839`,t.fillRect(43,109,26,40),t.restore(),t.save(),t.translate(768,768),r(0,0,247,`#fff2d4`),t.fillStyle=`#37281c`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`bold 55px serif`;for(let e=1;e<=60;e++)t.rotate(L/60),t.fillRect(-3,-235,6,e%5?9:18);for(let e=1;e<=12;e++)t.fillText(String(e),Math.sin(e*L/12)*175,-Math.cos(e*L/12)*175);return t.restore(),Rn(e)}var Qo=Ra.floor,$o={color:11713203,gloss:.9},es={color:5725524,gloss:.6},ts={color:15186022,gloss:.55},ns=2180480,rs={color:16774365,gloss:.45};function is(e,t){return e.kit.keep(new je({uniforms:t.uniforms,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}))}function as(e,t,n,r,i){let a=.207,o=(o,s,c)=>{let l=new ue;for(let e=-8;e<=8;e++){let t=e*.067;e===-8?l.moveTo(s*Math.sin(t),-s*Math.cos(t)):l.lineTo(s*Math.sin(t),-s*Math.cos(t))}for(let e=8;e>=-8;e--)l.lineTo(o*Math.sin(e*.067),-o*Math.cos(e*.067));l.closePath();let u=new w(l,{depth:.062,bevelEnabled:!1});u.translate(0,0,-.062/2),e.add(u,e.kit.frame(t,n+a,r,i),{color:c,gloss:.11,surface:o===0?F.Melon:F.Solid})};o(0,.182,16724517),o(.182,.195,16772816),o(.195,.203,12504676),o(.203,a,3699e3);for(let o of[-1,1])for(let[s,c]of[[-.041,.131],[.029,.122],[.017,.081],[-.013,.1],[.052,.15],[-.02,.15]]){let l=o*.032;e.oval(3806738,t+s*Math.cos(i)+l*Math.sin(i),n+a-c,r+l*Math.cos(i)-s*Math.sin(i),.0038,.008,.0018,i,0,s*5)}}function os(e,t,n){let{x:r,z:i}=Ha,a=I(11767153,.51);t.shade(r,i,.535,.535,.96),e.lathe(a,r,Qo,i,[[0,.004],[.316,.004],[.336,.019],[.359,.057],[.36,.075],[.345,.078],[.335,.04],[.316,.032],[0,.032]]),e.ring(ts,r,Qo+.075,i,.353,.004),e.disc(4793883,r,Qo+.034,i,.315,.005);let o=r-.109,s=i-.029;e.lathe(rs,o,Qo+.037,s,[[0,0],[.097,0],[.128,.007],[.179,.039],[.174,.045],[.113,.019],[0,.015]]),e.ring(ns,o,Qo+.079,s,.174,.0032),as(e,o-.078,Qo+.054,s+.037,-.41),as(e,o+.072,Qo+.056,s-.06,.53);let c=r+.167,l=i+.055;e.disc(13539932,c,Qo+.044,l,.096,.012);let u=new ar(e.kit);u.lathe(16777215,c,Qo+.051,l,[[0,0],[.057,0],[.061,.012],[.077,.228],[.075,.231],[.071,.229],[.055,.018],[0,.016]]),e.lathe({color:8663559,surface:F.Tea,gloss:.68},c,Qo+.071,l,[[.001,0],[.055,0],[.069,.161],[0,.161]]),e.ring({color:16623655,gloss:.67},c,Qo+.229,l,.068,.002),e.ring($o,c,Qo+.282,l,.074,.0016),e.ring($o,c,Qo+.063,l,.06,.0017);for(let t=0;t<5;t++){let n=t*L/5,r=c+.035*Math.cos(n),i=Qo+.232+t%2*.006,a=l+.035*Math.sin(n);e.box({color:t%2?16760175:16770239,gloss:.87},r,i,a,.031,.029,.031,n,n*.6,.23),u.box(16777215,r,i,a,.042,.041,.042,n,n*.6,.23)}let d=N(191);for(let e=0;e<43;e++){let e=d()*L,t=d()*.175+.02,n=.0605+t*.076,r=8e-4+.0025*d();u.oval(16777215,c+n*Math.cos(e),Qo+.051+t,l+n*Math.sin(e),r,r*1.38,r)}u.build(n);let f=r+.328,p=i+.402,m=I(16772043);e.rod(m,[f-.263,Qo+.016,p+.282],[f,Qo+.018,p],.011),e.plane({color:16777215,surface:F.Print},f,Qo+.023,p,.355,.332,-.74,-R,0,0);for(let t=-5;t<=5;t++){let n=.74+t*.109;e.rod(14926473,[f-.111,Qo+.024,p+.123],[f-.111+.097*Math.sin(n),Qo+.0245,p+.123-.097*Math.cos(n)],.0016)}t.shade(f,p,.23,.23)}function ss(e,t){let{x:n,z:r}=Ga,i=Qo+.004;e.lathe(rs,n,i,r,[[0,0],[.076,0],[.119,.048],[.121,.089],[.109,.123],[.099,.124],[.097,.113],[.106,.063],[0,.046]]),e.ring(ns,n,i+.119,r,.108,.003),e.ring(ns,n,i+.017,r,.092,.003);for(let t=0;t<18;t++){let a=t*L/18;e.oval(3485478,n+.12*Math.sin(a),i+.071,r+.12*Math.cos(a),.009,.016,.004,a,0,.75)}let a=[];for(let e=0;e<=156;e++){let t=e*L/28,o=.096-e*557e-6;a.push(new S(n+o*Math.cos(t),i+.128,r+o*Math.sin(t)))}e.add(new Fe(new Ne(a),156,.0052,6,!1),new h,2511428),e.oval({color:16735773,glow:3.1},n+.096,i+.128,r,.006),t.shade(n,r,.194,.18)}function cs(e,t,n){let r=new ie;r.position.set(Wa.x,Wa.y,Wa.z),e.kit.group.add(r);let i=new ar(e.kit);i.lathe(16777215,0,-.354,0,[[.087,0],[.105,.033],[.108,.084],[.103,.124],[.084,.154],[.047,.181],[0,.191]],48),i.build(n,r);let a=new ar(e.kit);a.rod(5984837,[0,0,0],[0,-.426,0],.0025),a.oval(5936822,0,-.163,0,.019),a.oval(5206929,0,-.349,0,.016,.039,.016),a.ring($o,0,-.354,0,.087,.0031),a.ring(7320014,0,-.342,0,.093,.0024);for(let e=0;e<4;e++){let t=e*R,n=-.263+e%2*.039,r=e%2?16742954:15280929;a.oval(r,.107*Math.sin(t),n,.107*Math.cos(t),.026,.016,.003,t,0,.16),a.oval(2169370,.111*Math.sin(t+.138),n+.005,.111*Math.cos(t+.138),.003);for(let e of[-1,1])a.oval(r,.104*Math.sin(t-.339),n-.004+e*.008,.104*Math.cos(t-.339),.017,.007,.003,t-.339,0,-e*.63);a.oval(15071999,.103*Math.sin(t+.56),n+.013,.103*Math.cos(t+.56),.0051)}a.build(t.solid,r);let o=new ar(e.kit);o.rod(4802636,[0,0,0],[0,-.085,0],.0015),o.plane({color:16777215,surface:F.Print},0,-.268,0,.127,.397,0,0,0,1);let s=o.build(t.solid,r);return s.position.y=-.396,e=>{let t=.11+.19*(.5+.5*Math.sin(.89*e))**4;r.rotation.z=.055+t*.24*Math.sin(3.11*e),r.rotation.x=.022*Math.cos(2.63*e),s.rotation.z=-.19+t*Math.sin(3.11*e-1.16),s.rotation.y=-.24+.53*Math.sin(e*1.43),s.rotation.x=.15*Math.cos(2.34*e)}}function ls(e,t,n){let{x:r,z:i}=Va,a={color:8634803,gloss:.51},o={color:12379861,gloss:.46},s=Qo+.012;n.shade(r,i,.388,.343),e.lathe(a,r,s,i,[[0,0],[.22,0],[.222,.031],[.19,.062],[.074,.084],[.054,.139],[.041,.423],[.033,.45],[0,.45]]),e.ring($o,r,s+.021,i,.22,.004),e.rod($o,[r,s+.408,i],[r,s+.568,i],.023);for(let t=0;t<4;t++)e.box(t?15130556:15037778,r+.128,s+.075,i-.067+t*.044,.057,.021,.034);let c=new ie;c.position.set(r,s+.583,i),e.kit.group.add(c);let l=new ar(e.kit);l.disc(a,0,0,-.044,.114,.22,R),l.disc(o,0,0,-.159,.083,.017,R),l.disc(15920863,0,.127,-.118,.014,.042);for(let e of[.078,.119])l.ring($o,0,0,e,.304,.008,0);for(let e of[.107,.178,.241,.286])l.ring(es,0,0,.184-e*e*.55,e,.0028,0);for(let e=0;e<44;e++){let t=e*L/44,n=Math.cos(t),r=Math.sin(t);l.rod(es,[.064*n,.064*r,.186],[.259*n,.259*r,.152],.0017),l.rod(es,[.259*n,.259*r,.152],[.304*n,.304*r,.119],.0017),l.rod(es,[.304*n,.304*r,.078],[.082*n,.082*r,.002],.0019)}l.disc($o,0,0,.184,.069,.014,R),l.disc(a,0,0,.194,.057,.009,R),l.disc(ts,0,0,.202,.022,.008,R),l.build(t.solid,c);let u=new ar(e.kit),d=new ue;d.moveTo(.017,0),d.bezierCurveTo(.11,-.182,.337,-.031,.237,.086),d.bezierCurveTo(.159,.177,.156,.045,.017,.022);let f=new we(d,16);for(let t=0;t<4;t++)u.add(f,e.kit.m(0,0,0,1,1,1,0,0,t*R),{color:4627350,gloss:.38});let p=u.build(t.solid,c);return p.position.z=.097,e=>{p.rotation.z=-12.7*e,c.rotation.set(-.094,.89+.62*Math.sin(e*.61),0,`YXZ`)}}function us(e,t,n){let r=is(e,n);os(e,t,r),ss(e,t);let i=ls(e,n,t),a=cs(e,n,r);for(let n of[-1,1]){let r=Ra.edge+.27+n*.079,i=1.02;for(let t of[-.08,.08])e.box(I(),r,.023,i+t,.112,.046,.03);e.box(I(),r,.063,i,.12,.034,.26);for(let t of[-1,1])e.rod(6759715,[r+.049*t,.082,.967],[r,.134,1.082],.012),e.rod(6759715,[r,.134,1.082],[r,.08,1.106],.012);t.shade(r,i,.13,.18)}return e=>{i(e),a(e)}}function ds(e,t){let n=e.keep(new je({uniforms:t.uniforms,side:1,depthWrite:!1,vertexShader:`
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
      }`})),r=e.mesh(e.keep(new _e(1,48,24)),n);r.frustumCulled=!1,r.renderOrder=10}var fs=12.6,ps=[.3,6.9],ms=27;function hs(e,t){ps.forEach((n,r)=>{let i=n;for(let n=0;n<ms;n++){let a=n/26,o=Math.max(0,(a-.6)/.4),s=.168-.034*Math.sin(Math.PI*Math.min(1,a/.7))+.03*o,c=Math.min(1,.22+a*3)*(1-.86*o),l=(r?4130:4260)*(1-.075*o*o),u=Math.floor(i*t),d=Math.floor(s*.94*t),f=0;for(let n=0;n<d&&u+n<e.length;n++){let r=n/d;f+=2*Math.PI*l*(1.035-.075*r)/t;let i=Math.min(1,n/(t*.009))*Math.exp(-2.6*r)*Math.min(1,(1-r)*6),a=.84+.16*Math.sin(2*Math.PI*96*n/t);e[u+n]+=c*i*a*(Math.sin(f)+.1*Math.sin(2*f))}i+=s}})}function gs(e,t){let n=Ta(e,4,e=>{for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1});function r(r,i,a){let o=e.createBiquadFilter();o.type=`bandpass`,o.frequency.value=r,o.Q.value=i;let s=e.createGain();return s.gain.value=0,Ea(e,n,o).playbackRate.value=a,o.connect(s).connect(t),s.gain}let i=r(630,.68,.93),a=r(1740,1.04,.83),o=e.createGain();o.gain.value=0,o.connect(t);for(let[t,r,i]of[[3890,1,89],[5070,1.18,107]]){let a=e.createBiquadFilter();a.type=`bandpass`,a.frequency.value=t,a.Q.value=14;let s=e.createOscillator();s.frequency.value=i;let c=e.createGain();c.gain.value=.35;let l=e.createGain();l.gain.value=.59,s.connect(c).connect(l.gain),s.start(),Ea(e,n,a).playbackRate.value=r,a.connect(l).connect(o)}let s=e.createGain();s.gain.value=0,s.connect(t);let c=e.createDelay(1);c.delayTime.value=.23;let l=e.createGain();l.gain.value=.24,c.connect(l).connect(s);let u=e.createBuffer(1,Math.floor(fs*e.sampleRate),e.sampleRate);hs(u.getChannelData(0),e.sampleRate);for(let[t,n,r,i]of[[1,1,-.35,0],[.94,.5,.7,4.3],[1.06,.36,-.8,8.8]]){let a=e.createGain();a.gain.value=n;let o=e.createStereoPanner();o.pan.value=r;let l=e.createBufferSource();l.buffer=u,l.loop=!0,l.playbackRate.value=t,l.connect(a).connect(o),o.connect(s),o.connect(c),l.start(0,i)}let d=e.createGain();d.gain.value=0,d.connect(t),Ea(e,Oa(e,4060,.54,31),d);let f=e.createGain();f.gain.value=0,f.connect(t);function p(t,n){for(let[r,i,a]of[[1837,.038,1.56],[1841,.016,1.13],[3572,.012,.52],[4920,.005,.23]]){let o=e.createOscillator(),s=e.createGain();o.frequency.value=r,o.connect(s).connect(f),s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(i*n,t+.004),s.gain.exponentialRampToValueAtTime(1e-5,t+a),o.start(t),o.stop(t+a)}}let m=oo(0),h=0,g=4.7;return(t,n)=>{let r=e.currentTime;if(r<h)return;h=r+.1,oo(Date.now()/1e3,m);let c=t<-.8?.48:1,l=(e,r)=>1/(1+((t-e.x)**2+(n-e.z)**2)/(r*r)),u=.69+.16*Math.sin(r*1.48)+.15*Math.cos(r*2.69);i.setTargetAtTime(c*(.031+.012*Math.sin(r*.84)),r,.24),a.setTargetAtTime(l(Ua,1.85)*(.095+.011*Math.sin(3*r)),r,.16),o.gain.setTargetAtTime(c*u*.128*m.x,r,.19),s.gain.setTargetAtTime(c*.034*m.y,r,.19),d.gain.setTargetAtTime(c*(.007*m.y+.021*m.z),r,.34),f.gain.setTargetAtTime(l(Wa,4.2),r,.17),r>=g&&(p(r,.73+Math.random()*.26),Math.random()<.45&&p(r+.24,.36),g=r+8+Math.random()*12)}}var _s={id:qe,label:`おばあちゃんの家（夏）`,hello:`庭の飛び石をたどって竹垣の先へ。コートで F を押すとバドミントン、縁側や座布団で F を押すと座れます。`,spawn:Ya,seats:to,sound:()=>Aa(gs),ground:io,look:()=>so(),build(e){let t=new Yn,n=new uo,r=go(t,n,Zo(),e),i=new ar(t);ds(t,r),Xo(i,n,r),Eo(i,n,r),Ao(i);let a=us(i,n,r);_o(t,r),r.cast(i.build(r.solid));let{uTime:o,uPhase:s,uFocus:c}=r.uniforms,l=-1;return{group:t.group,frame(e,t){let n=Date.now();if(t?c.value.set(t.x,t.y,t.z,1):c.value.w=0,o.value+=e,a(o.value),oo(n/1e3,s.value),r.update(),!(Math.abs(n-l)<100))return l=n,so(s.value)},dispose:()=>t.dispose()}}},vs=13.5,ys=13,bs={x:0,z:11.6,ry:Math.PI,yaw:Math.PI,pitch:.055},xs={x:3.2,z:11},Ss={bound(e){let t=Math.hypot(e.x,e.z);t>ys&&(e.x*=ys/t,e.z*=ys/t);let n=e.x-xs.x,r=e.z-xs.z,i=Math.hypot(n,r);i<.6&&i>1e-4&&(e.x=xs.x+n/i*.6,e.z=xs.z+r/i*.6)},height:()=>0};function Cs(e){return{sky:1652052,fog:{color:1652052,near:e?50:26,far:e?110:91},hemi:{sky:12893416,ground:4866136,intensity:1.55},sun:{color:16765608,intensity:1.35}}}var ws=12,Ts=rr(4411754),Es=rr(8688548),Ds=rr(2765642),Os=B(12748611,.48),ks=V(7533039,1.34),As=V(16758099,1.61),js=`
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
`,Ms=`
  if(sceneFocus.w>.5 && length(scenePos.xz)>13.02 && cameraPosition.y<12.
    && length(cameraPosition.xz)>13.1 && distance(cameraPosition.xz,scenePos.xz)<10.)discard;
`;function Ns(){let e=new gr({sky:11589375,bounce:6845080,key:13036287,direction:[-.46,.79,-.83],ambient:.83,sun:.85,illuminate:js,cut:Ms}),{kit:t,model:n}=e;_r(e,`stars`);let r=e.light.image(new URL(new URL(`astrolabe-OaboYQgX.webp`,import.meta.url).href,``+import.meta.url).href);r.anisotropy=8;let i=t.keep(new Le(13.6,160));i.rotateX(-R),t.mesh(i,t.lambert({map:r})),n.disc(Ds,0,-.63,0,14.17,1.24);for(let[e,t,r]of[[13.41,.005,.032],[13.56,.105,.029],[13.62,.53,.038]])n.ring(Os,0,t,0,e,r);let a=N(871);for(let e=0;e<96;e++){let t=(e+.5)*L/96;n.box(e%3?Ts:Ds,...fr(t,13.94,.259),.908,.534,.74,t),n.box(e%2?Es:Ts,...fr(t,13.94,.568),.903,.095,.76,t),n.box(Os,...fr(t,13.531,.297),.094,.134,.027,t,0,Math.PI/4)}let o=[];for(let t=0;t<ws;t++){let r=L*(t+.5)/ws,[i,,a]=fr(r,14.85,0),s=t%3==1?6.46:6.02;n.lathe(Ts,i,-.6,a,[[1.28,0],[1.28,1.32],[1.12,1.57],[1.12,1.9],[.91,2.2],[.78,s],[1.01,s+.4],[1.07,s+.96],[.73,s+1.08]],12);for(let[e,t,r]of[[.81,1.22,.093],[1.15,1.16,.15],[1.66,.95,.084],[s-.57,.91,.16],[s,.99,.076],[s+.44,1.13,.138]])n.rod(Os,[i,e,a],[i,e+r,a],t);for(let e=0;e<10;e++){let t=e*L/10;n.rod(Es,fr(t,.86,1.81,i,a),fr(t,.76,s-.55,i,a),.095,.057)}n.box(Ts,i,s+.64,a,1.93,.4,1.94,r),n.box(H,i,s+.88,a,1.97,.076,1.98,r),n.rod(Es,[i,s+.89,a],[i,s+3.6,a],.83,.052),n.oval(ks,i,s+3.69,a,.081,.197,.081),e.gleam(i,s+3.69,a,1.76,7597823,.62),e.shade(i,a,2.6,2.6,.93);let[c,,l]=fr(r,13.88,0);n.box(Ds,c,3.47,l,.79,3.06,.142,r);for(let e of[-1,1])n.box(Os,...fr(r+.026*e,13.792,3.47),.051,3.06,.053,r);n.box(Os,...fr(r,13.78,3.38),.53,.53,.045,r,0,Math.PI/4),n.box(ks,...fr(r,13.73,3.38),.269,.269,.068,r,0,Math.PI/4),n.box(Os,...fr(r,13.78,3.38),.045,1.95,.029,r),e.gleam(...fr(r,13.63,3.38),1.28,4974072,.47);let u=r+Math.PI/ws;if((t+1)%6!=0){let[e,,t]=fr(u,14.36,0);n.arch(Es,e,4.66,t,3.79,.71,.86,u),n.arch(Os,e,4.66,t,3.38,.088,.94,u),n.arch(Ts,e,4.66,t,4.18,.16,.93,u);for(let r=-5;r<=5;r++){let i=r*Math.PI/15,a=new S(Math.sin(i)*3.87,Math.cos(i)*3.87,0).applyAxisAngle(new S(0,1,0),u);n.box(r===0?Os:Ds,e+a.x,4.66+a.y,t+a.z,r===0?.43:.074,.87,1.03,u,0,-i)}n.oval(ks,e,8.57,t,.2,.43,.21)}let[d,,f]=fr(L*t/ws,13.73,0);n.lathe(Ds,d,.36,f,[[.52,0],[.48,.43],[.25,.64],[.19,1.02],[.48,1.22],[.56,1.4],[.1,1.43]],16);for(let[e,t]of[[.84,.47],[1.35,.27],[1.68,.55],[1.77,.53]])n.ring(Os,d,e,f,t,.037);n.disc(As,d,1.78,f,.46,.059),o.push([d,1.78,f]),e.gleam(d,2.14,f,4.4,16739621,.71),e.gleam(d,2.04,f,1.83,16748855,.76)}for(let e=0;e<34;e++){let t=e*L/34+.08,[r,,i]=fr(t,30+a()*32,0);if(Math.abs(t-Math.PI)<.27)continue;let o=.9+a()*1.63,s=a()*7.5-3.5;n.rod(Ds,[r,-35,i],[r,s,i],o*.44,o),n.rod(Ts,[r,s,i],[r,s+.31,i],o*1.09);for(let e=0;e<3;e++){let c=fr(t+e*L/3,o*.76,s,r,i),l=s+1.9+a()*3.95;n.rod(Es,c,[c[0],l,c[2]],.43,.31),n.rod(Os,[c[0],l,c[2]],[c[0],l+.23,c[2]],.45)}}return Ps(e),Fs(e,o),Is(e),e.dust(290,[0,4,0],[31,8,31],9759743,.83,.27,.035),e.finish()}function Ps(e){let t=e.model;for(let n of[-1,1]){let r=n*5.34,i=-18.6;t.lathe(Ts,r,-19,i,[[1.45,0],[1.21,18.8],[1.3,19.2],[.93,19.7],[.86,25.8],[1.12,26.24],[1.02,26.74],[.38,28.4],[.001,30.1]],8);for(let e of[1.2,1.36,5.5,6.78,7.2])t.ring(Os,r,e,i,1.01,.065);t.rod(Os,[r,8.1,i],[n*4.4,8.64,i],.11),t.rod(Os,[r,7.6,i],[n*4.7,8.64,i],.078),t.oval(ks,r,11.25,i,.13,.44,.13),e.gleam(r,11.3,i,2.7,9830399,.86)}let n=[0,8.74,-18.6],r=e.part(e=>{for(let[t,n]of[[4.06,.047],[4.37,.073],[4.61,.039]])e.ring(H,0,0,0,t,n,0);for(let t=0;t<96;t++){let n=L*t/96,r=t%4?4.215:4.33;e.box(t%8?H:As,Math.sin(n)*r,Math.cos(n)*r,0,.036,t%4?.14:.48,.044,0,0,-n),t%8==0&&e.box(ks,Math.sin(n)*4.83,Math.cos(n)*4.83,0,.187,.187,.18,0,0,Math.PI/4-n)}});r.position.set(...n);let i=e.part(e=>{e.ring(H,0,0,0,4.94,.061,0),e.ring(ks,0,0,0,5.04,.019,0);for(let t of[0,Math.PI])e.oval(As,4.94*Math.cos(t),4.94*Math.sin(t),0,.16)});i.position.set(...n),i.rotation.order=`ZXY`,i.rotation.x=.92,e.animate(e=>{r.rotation.z=e*.019,i.rotation.z=1.19+e*.064})}function Fs(e,t){let n=e.kit.keep(new ye),r=new E(1,1);n.setIndex(r.index),n.setAttribute(`position`,r.getAttribute(`position`)),n.setAttribute(`uv`,r.getAttribute(`uv`)),n.setAttribute(`root`,new Ae(new Float32Array(t.flat()),3)),n.instanceCount=t.length;let i=e.kit.keep(new je({transparent:!0,depthWrite:!1,blending:2,uniforms:{clock:e.light.clock,sceneFocus:e.light.focus},vertexShader:`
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
      }`})),a=e.kit.mesh(n,i);a.frustumCulled=!1}function Is(e){let t=e.model,{x:n,z:r}=xs;t.lathe(Ds,n,0,r,[[.575,0],[.575,.18],[.467,.24],[.43,.35],[.333,.48],[.42,.68],[.426,.76],[.25,.82],[0,.82]],8);for(let[e,i]of[[.14,.56],[.26,.46],[.45,.359],[.72,.45],[.79,.4]])t.ring(Os,n,e,r,i,.026);t.disc(ks,n,.827,r,.26,.036);for(let e=0;e<4;e++){let i=e*R+.2,a=fr(i,.33,.52,n,r),o=fr(i,.48,1.31,n,r);t.rod(H,a,o,.09,.01),t.oval(ks,...o,.038)}let i=e.part(e=>{e.rod(V(3582654,1.46),[0,0,0],[0,.51,0],.23,.003),e.rod(V(2524833,1.17),[0,0,0],[0,-.39,0],.23,.003);for(let t=0;t<6;t++){let n=fr(t*L/6,.239,0);e.rod(V(11141119,2.1),[0,.51,0],n,.012),e.rod(ks,n,[0,-.39,0],.012)}}),a=e.part(e=>{for(let t of[.53,.56])e.ring(H,0,0,0,t,.012,0);for(let t=0;t<8;t++)e.box(t%2?H:ks,.587*Math.cos(t*L/8),.587*Math.sin(t*L/8),0,.065,.065,.042,0,0,t*L/8+Math.PI/4)});e.animate(e=>{let t=1.48+Math.sin(e*1.19)*.065;i.position.set(n,t,r),i.rotation.y=.63*e,a.position.set(n,t,r),a.rotation.set(0,-1.11+.38*Math.sin(e*.45),e*.27,`YXZ`)}),e.gleam(n,1.5,r,2.7,4780031,.83),e.shade(n,r,1.22,1.01,.95)}var J={x0:-4.2,x1:4.2,z0:-13.6,z1:-8.4,h:.3},Ls={z:-11,x0:-4.2,x1:4.2,h:4.4,t:.24,door:{x:1.9,w:1.5,h:3.1}},Rs={x0:-1.15,x1:1.15,z0:J.z1,z1:5,h:J.h},zs={x:0,z:6.2,r:1.75},Bs={x0:3.35,x1:5.15,z0:-5.4,z1:3.4,h:.35},Vs={x0:2.8,x1:3.8,z0:J.z1,z1:J.z1+.4,h:.15},Hs={x:2.45,z:[-4.6,-3.6,-2.6,-1.6,-.6,.4,1.4,2.4]},Us={x:4.25,z:[-3.9,-1.2,1.5],len:2.2,spots:[-.68,0,.68]},Ws={x0:-7.6,x1:7.6,z0:-13.4,z1:12.6},Gs={x:-Ls.door.x,z:-12.4,r:1.6},Ks={x:0,z:9.12,ry:Math.PI,yaw:Math.PI};function qs(e,t){return e>=J.x0&&e<=J.x1&&t>=J.z0&&t<=J.z1?J.h:e>=Rs.x0&&e<=Rs.x1&&t>=Rs.z0&&t<=Rs.z1||Math.hypot(e-zs.x,t-zs.z)<=zs.r?Rs.h:Math.abs(e)>=Bs.x0&&Math.abs(e)<=Bs.x1&&t>=Bs.z0&&t<=Bs.z1?Bs.h:Math.abs(e)>=Vs.x0&&Math.abs(e)<=Vs.x1&&t>Vs.z0&&t<=Vs.z1?Vs.h:0}function Js(){let e=[];for(let t of[-1,1]){let n=t<0?Math.PI/2:-Math.PI/2;for(let r of Hs.z)e.push({x:t*(Hs.x-.05),z:r,y:.46,ry:n,kind:`chair`});for(let r of Us.z)for(let i of Us.spots)e.push({x:t*(Us.x-.06),z:r+i,y:Bs.h+.43,ry:n,kind:`sofa`})}return e}var Ys=[[Ls.x0,-Ls.door.x-Ls.door.w/2],[-Ls.door.x+Ls.door.w/2,Ls.door.x-Ls.door.w/2],[Ls.door.x+Ls.door.w/2,Ls.x1]];function Xs(e){e.x=Math.min(Ws.x1,Math.max(Ws.x0,e.x)),e.z=Math.min(Ws.z1,Math.max(Ws.z0,e.z));let t=.22,n=Ls.t/2+t;if(!(Math.abs(e.z-Ls.z)>=n))for(let[r,i]of Ys){if(e.x<=r-t||e.x>=i+t)continue;let a=n-Math.abs(e.z-Ls.z),o=e.x-(r-t),s=i+t-e.x;a<=o&&a<=s?e.z=e.z<Ls.z?Ls.z-n:Ls.z+n:e.x=o<s?r-t:i+t;return}}J.z1-.5,zs.x,zs.z-.15,-Ls.door.x,Ls.door.x;var Zs={bound:Xs,height:qs};function Qs(e){return{sky:1314336,fog:{color:2366004,near:e?50:23,far:e?120:68},hemi:{sky:15657462,ground:6970988,intensity:1.5},sun:{color:16773602,intensity:1.5}}}var $s=V(16764282,1.32),ec=V(16772032,2.4),tc=V(16217973,1.18),nc=B(16703688,.92),rc=B(2168355,.15),ic=z(1520455),ac=z(2101544),oc=z(10231365),sc=z(8656179),cc=B(9196078,.42),lc=J.h,uc=`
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
`;function dc(e){let t=e.model;t.box(B(2695729,.13),0,-.081,-.4,Ws.x1*2+1.48,.162,Ws.z1-Ws.z0+1.6);let n=Rs.x1,r=(Rs.z0+Rs.z1)/2,a=Rs.z1-Rs.z0,o=Math.acos(n/zs.r),s=zs.z-Math.sin(o)*zs.r,c=new ue;c.moveTo(-J.x1,-J.z0),c.lineTo(J.x1,-J.z0),c.lineTo(J.x1,-J.z1),c.lineTo(n,-J.z1),c.lineTo(n,-s),c.absarc(0,-zs.z,zs.r,o,-Math.PI-o,!0),c.lineTo(-n,-J.z1),c.lineTo(-J.x1,-J.z1),c.closePath();let l=new w(c,{depth:.055,curveSegments:48,bevelEnabled:!1});t.add(l,e.kit.m(0,lc-.055,0,1,1,1,0,-R),B(16769996,.22)),t.box(rc,0,.112,r,n*2-.085,.253,a),t.box(rc,0,.112,(J.z1+J.z0)/2,J.x1*2-.09,.253,J.z1-J.z0-.09),t.box(ec,0,.192,J.z1-.03,J.x1*2-.2,.032,.028),t.disc(rc,0,.112,zs.z,zs.r-.053,.253);for(let[n,r,a,s]of[[.207,zs.r-.041,.019,ec],[.082,zs.r-.042,.026,H],[.268,zs.r+.001,.016,H]]){let c=new i(r,a,5,72,Math.PI+2*o);t.add(c,e.kit.m(0,n,zs.z,1,1,1,o,R),s)}for(let e of[-1,1]){for(let r of[.072,.188,.266])t.box(r===.188?ec:H,(r>.23?n+.006:n-.029)*e,r,(s+J.z1)/2,.025,.029,s-J.z1);t.box(rc,e*(Vs.x0+Vs.x1)/2,Vs.h/2,(Vs.z0+Vs.z1)/2,Vs.x1-Vs.x0,Vs.h,Vs.z1-Vs.z0),t.box($s,e*3.3,Vs.h-.032,Vs.z1+.001,.973,.018,.01);for(let n of[1.64,1.715,6.39,6.54]){let r=n<2?3.65:12.3;t.plane(H,e*n,.005,(r-7.54)/2,.019,r+7.54,0,-R)}for(let n of[-5.7,-5.95,4.8,5.035])t.plane(H,e*4.54,.005,n,3.6,.014,0,-R)}for(let e of[2.42,2.51])t.ring(H,0,.004,zs.z,e,.012,R,0,Math.PI);e.shade(0,zs.z,2.56,2.56,.96),e.shade(0,r,2.7,10,.98),e.shade(0,-11,7.8,4.52)}function fc(e){let t=e.model;for(let n of[-1,1]){let r=(Bs.z0+Bs.z1)/2,i=Bs.z1-Bs.z0;t.box(rc,n*Us.x,Bs.h/2,r,Bs.x1-Bs.x0,Bs.h,i);for(let e of[.085,.274])t.box(e<.15?cc:$s,n*(Bs.x0-.013),e,r,.022,.024,i);e.shade(n*Us.x,r,2.1,i*.89,.83);for(let r of Hs.z){let i=n*Hs.x;t.soft(oc,i,.402,r,.51,.116,.524,.046),t.soft(H,i,.352,r,.506,.046,.528,.021),t.soft(rc,i,.304,r,.466,.082,.506,.027),t.soft(sc,i+n*.234,.75,r,.11,.636,.535,.047,0,0,-n*.092),t.soft(oc,i+n*.194,.756,r,.106,.54,.474,.05,0,0,-n*.092);for(let e of[-1,1]){t.box(H,i+n*.261,.724,r+e*.266,.038,.613,.028,0,0,-n*.092);for(let n of[-1,1])t.rod(cc,[i+n*.23,0,r+e*.227],[i+n*.155,.314,r+e*.19],.011,.022)}t.box(H,i+n*.262,1.06,r,.093,.023,.49),e.shade(i,r,.69,.54,.93)}for(let e of Us.z){let r=n*Us.x,i=Bs.h;t.soft(rc,r,i+.14,e,.663,.28,Us.len,.073),t.box($s,r-n*.33,i+.133,e,.025,.015,Us.len-.09),t.soft(sc,r+n*.314,i+.636,e,.173,.783,Us.len,.081,0,0,-n*.097);for(let a of Us.spots)t.soft(oc,r-n*.064,i+.35,e+a,.58,.16,.665,.07),t.soft(oc,r+n*.235,i+.684,e+a,.142,.542,.68,.07,0,0,-n*.097);for(let n of[-1,1])t.soft(sc,r,i+.429,e+n*1.063,.705,.4,.11,.053),t.box(H,r,i+.274,e+n*1.115,.686,.039,.015)}}}function pc(e){let t=e.model,n=e.kit,r=n.lambert({map:e.light.image(new URL(new URL(`brocade-DM-TXcCv.webp`,import.meta.url).href,``+import.meta.url).href),color:14730689,side:2}),i=[],a=new de,o=(e,r,o,s,c,l,u)=>{let d=n.frame(e,r,o,s);i.push(d.clone().multiply(n.m(0,0,.016,u?-c:c,l,1)));for(let[e,r,i]of[[.205,-.055,cc],[.154,-.032,rc],[.037,-.008,H]])t.add(a,d.clone().multiply(n.m(0,0,r,c+e,l+e,.035)),i)};t.box(ac,0,4.116,-14.114,16.4,8.26,.13),t.box(ic,0,4.116,13.39,16.4,8.26,.13),t.box(rc,0,8.18,-.37,16.34,.13,27.55);for(let n of[-1,1]){let r=n*8,i=-n*R;t.box(ic,r,4.061,-.38,.125,8.18,27.48);for(let a of[-10.7,-6.7,-2.7,1.3,5.3,9.3]){let s=Math.abs(a)<4?sc:oc,c=n*7.68;if(Math.abs(a)<4||a===9.3){let e=n*7.62;t.box(ic,c,2.38,a,.064,4.76,1.97);for(let n=-6;n<=6;n++){let r=n*.074,i=2.131-.102*Math.abs(n);t.rod(n%2==0?H:cc,[e,1.37,a],[e,1.37+i*Math.cos(r),a+i*Math.sin(r)],.011)}for(let n of[.166,.284,.723])t.ring(H,e,1.37,a,n,.015,0,R);t.oval($s,e,1.37,a,.064,.119,.119);for(let n of[-.94,.94])t.box(H,e,2.299,a+n,.064,4.592,.019)}else o(c,2.527,a,i,1.96,4.28,n>0);for(let[e,n,r]of[[1.08,.122,H],[1.38,.045,$s],[1.569,.146,cc],[1.75,.037,H]]){t.arch(r,c,3.98,a,e,n,.146,i);for(let i of[-1,1])t.box(r,c,1.96,a+e*i,.146,4.04,n)}for(let e=0;e<13;e++){let i=4.86+Math.sin(e/12*Math.PI)*1.91;t.box(e%2==0?cc:H,r-.16*n,(i+5.02)/2,a+(e-6)*.22,.075,Math.max(.04,i-5.02),.056)}for(let e=0;e<16;e++){let r=e/16,i=(e+1)/16,o=e=>[n*7.312,6.51-.85*Math.sin(Math.PI*e),a-2+e*4];t.rod(s,o(r),o(i),.187);let c=o(r);t.rod(H,[c[0],c[1]-.178,c[2]],[c[0],c[1]-.41,c[2]],.009),t.box($s,c[0],c[1]-.431,c[2],.037,.081,.038,0,0,.35)}let l=a+2;t.box(rc,n*7.678,3.42,l,.462,6.84,.392);for(let e of[.213,3.52,5.04,6.67])t.box(H,n*7.665,e,l,.54,.063,.496);for(let e of[-1,1])t.box(H,n*7.445,3.44,l+e*.15,.078,6.84,.04);t.box($s,n*7.356,2.53,l,.102,2.16,.073),t.oval(ec,n*7.284,3.13,l,.153,.465,.153),e.gleam(n*7.15,3.11,l,2.92,16146781,.84),e.gleam(n*7.45,.49,a,2.17,16141634,.6),e.shade(c,a,1.21,3.21,.87)}for(let[e,r,i]of[[.14,.15,cc],[.295,.039,$s],[6.74,.125,H],[6.98,.058,tc],[7.38,.218,cc]])t.box(i,n*7.35,e,-.35,.18,r,27.32);for(let e of[1.91,5.755]){if(e>4)o(n*e,2.894,13.095,Math.PI,2.602,5.55,n>0);else{for(let r=-6;r<=6;r++){let i=4.19+1.37*Math.cos(r*.235);t.box(r%2?ic:rc,n*e+r*.213,i/2,13.146,.208,i,.116),t.box(H,n*e+r*.213,i/2,13.063,.016,i,.068)}t.ring(H,n*e,2.68,13.006,.84,.033,0),t.ring($s,n*e,2.68,13.006,.779,.019,0),t.oval(ec,n*e,2.68,13.006,.13,.389,.101)}for(let r of[-1,1])t.box(H,n*e+r*1.56,3.8,13.06,.043,7.6,.097);t.arch($s,n*e,5.506,13.055,1.57,.047,.103)}for(let r of[0,1,2]){let i=n*r*3.83;if(!(!i&&n<0)){t.box(rc,i,3.643,13.081,.334,7.286,.312),t.box($s,i,2.592,12.869,.078,4.66,.063);for(let e of[-1,1])t.box(H,i+e*.149,3.646,12.898,.058,7.293,.075);e.gleam(i,2.47,12.736,2.43,16742715,.62)}}o(n*5.68,3.016,-13.847,0,2.584,5.688,n<0);for(let e of[1.3,3.28,3.55])t.box(H,n*e,2.391,-13.882,.047,4.78,.137);o(n*3.438,2.364,-10.796,0,1.262,3.68,n<0);for(let e of[-1,1])t.box(H,3.427*n+e*.69,2.501,-10.752,.042,4.43,.074);for(let e=0;e<27;e++){let r=n*(.06+e*.134);t.box(e%2==0?sc:z(5313832),r,2.5,-13.987,.16,5,.084,e%2?.57:-.57)}}let s=n.keep(new se(n.keep(new E),r,i.length));i.forEach((e,t)=>s.setMatrixAt(t,e)),e.group.add(s)}function mc(e){let t=e.model,n=Ls.z,{door:r}=Ls;for(let[e,r]of Ys)t.box(ic,(e+r)/2,lc+2.198,n,r-e,4.396,Ls.t);for(let i of[-1,1]){let a=r.x*i,o=r.h;t.box(ic,a,lc+o+.649,n,r.w,1.298,Ls.t);for(let[e,i,o]of[[0,.147,cc],[.018,.035,ec],[.146,.041,H]]){let s=r.w/2+i/2+e;t.arch(o,a,3.24,n+.196,s,i,.13);for(let e of[-1,1])t.box(o,a+s*e,(lc+3.24)/2,n+.196,i,3.24-lc,.13)}for(let e of[1.011,2.795,4.154]){t.box($s,i*e,2.558,n-.143,.032,4.418,.023),t.box(H,i*e,2.558,n+.196,.051,4.418,.098);for(let r of[.49,2.968,4.661])t.box(cc,i*e,r,n+.193,.154,.127,.192)}e.gleam(a,3.475,n+.25,1.958,16760164,.49);for(let e=0;e<6;e++){let r=i*(4.08-.245*e),a=4.79+e*.286;t.box(ic,r,a/2,n-.032,.249,a,.146),t.box(H,r,a-.043,n+.066,.236,.062,.047),t.box(e%2==0?$s:H,r,(a+4.716)/2,n+.063,.039,a-4.71,.067)}}for(let e of[-.891,-.794,.794,.891])t.box(H,e,2.164,n+.154,.025,3.68,.071);for(let e=-5;e<=5;e++){let r=2.85-Math.abs(e)*.151;t.box(e%2?rc:cc,e*.133,lc+r/2,n+.129,.078,r,.059)}let a=new Le(3.09,64,.476,Math.PI-.952);t.add(a,e.kit.frame(0,3.256,n+.058,0),ic);for(let[e,r,i]of[[3.013,.129,cc],[2.814,.043,ur],[2.693,.035,H],[2.034,.051,H],[1.891,.081,cc]])t.arch(i,0,3.256,n+.19,e,r,.071,0,.144,Math.PI-.288);for(let e=-19;e<=19;e++){let r=e*.0724,i=e=>[Math.sin(r)*e,3.256+Math.cos(r)*e,n+.215];t.rod(e%4==0?$s:H,i(1.067),i(e%2==0?2.576:2.326),e%2==0?.019:.011),e%2==0&&t.box(ec,...i(2.573),.086,.16,.046,0,0,-r)}for(let[e,r,i]of[[1.011,.06,H],[.887,.022,ec],[.688,.025,H]])t.ring(i,0,3.241,n+.257,e,r,0);let o=e.part(e=>{for(let t=0;t<12;t++){let n=t*L/12;e.oval(t%2?$s:tc,.373*Math.sin(n),.373*Math.cos(n),0,.092,.291,.049,.28,0,-n)}e.disc(ec,0,0,.061,.143,.074,R)});o.position.set(0,3.241,n+.279),e.animate(e=>{o.rotation.z=e*.042}),e.gleam(0,3.24,n+.48,2.63,16751689,.61);let s=e.part(t=>{for(let n=0;n<4;n++){let r=new i(.509,.028,6,23,1.42);t.add(r,e.kit.m(0,0,0,1,1,1,R*n,R),ec)}});s.position.set(Gs.x,lc+.024,Gs.z),e.gleam(Gs.x,lc+.11,Gs.z,2.255,16757333,.86),e.animate(e=>{s.rotation.y=.5*e,s.scale.setScalar(.93+.08*Math.sin(2.2*e))})}function hc(e){let t=e.model,n=new re,r=N(2738),i=(i,a,o,s,c,l,u)=>{t.ring(H,i,a,o,s,.036),t.ring(ec,i,a-.066,o,s,.012);for(let d=0;d<l;d++){let f=d/l*L+u,p=c*(.68+.27*Math.sin(f*4)+.118*r()),m=i+s*Math.cos(f),h=o+s*Math.sin(f);t.box(H,m,a-p/2,h,.009,p,.009),t.add(n,e.kit.m(m,a-.062-p,h,.054,.21,.054,f),nc),t.add(n,e.kit.m(m,a-p*.62,h,.056,.087,.056,f),d%5==0?ec:nc),d%6==0&&e.gleam(m,a-p+.027,h,.73,16765091,.41)}};for(let n of[-1,1]){for(let r of[-8.3,-2.7,3.6,8.12]){let a=n*4.95,o=5.336+.444*Math.cos(r*.96);i(a,o,r,.691,.978,32,0),i(a,o-.319,r,.46,1.123,21,.32),t.disc(cc,a,o+.33,r,.066,5.41);for(let e of[-1,1])t.rod(H,[a+e*.69,o,r],[a,7.69,r],.017);t.oval(ec,a,o-.52,r,.198,.362,.198),e.gleam(a,o-.74,r,3.16,16758627,.61)}t.box(rc,n*2.32,6.47,-.56,.144,.186,19.15),t.box(H,n*2.32,6.373,-.56,.139,.026,19.19)}for(let e of[-7.7,-2.1,3.6,9.2])t.arch(rc,0,1.719,e,6.35,.24,.282,0,.542,Math.PI-1.084),t.arch($s,0,1.719,e,6.194,.031,.27,0,.542,Math.PI-1.084);for(let n=0;n<3;n++){let r=-6.6+n*6.24;i(0,7.06,r,1.664,1.286,63,n),i(0,6.65,r,1.34,1.381,49,n),i(0,6.36,r,.91,1.492,36,n),t.disc(rc,0,7.331,r,.175,1.32),t.disc(ec,0,6.993,r,1.668,.026),e.gleam(0,5.312,r,4.27,16757865,.43)}}function gc(e){let t=e.model,n=e.kit,r=n.keep(new xe(.8,.074,1,22,1,!0));r.translate(0,.5,0);let i=n.keep(new je({depthWrite:!1,transparent:!0,blending:2,vertexShader:`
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
      }`})),a=[-8.99,-6.86,-3.24,.38,4,6.29,6.29].map((n,r)=>{let i=r%2==0?2.32:-2.32,a=new S(i,6.022,n-.392);return t.box(rc,i,6.269,n-.392,.273,.48,.332),t.rod(cc,[i,6.158,n-.392],[i,6.053,n-.392],.158),t.disc(ec,i,6.025,n-.392,.149,.052),e.gleam(i,5.957,n-.392,1.62,16765355,.87),{src:a,z:n}}),o=n.keep(new se(r,i,a.length));o.frustumCulled=!1,o.renderOrder=2,e.group.add(o);let s=new S,c=new oe,l=new S(0,1,0),u=new S,d=new h;e.animate(e=>{a.forEach(({src:t,z:n},r)=>{s.set(.276*Math.cos(e*.527+r),lc,n+(r>0&&r<5?.313*Math.cos(e*.7+r):0)).sub(t),u.set(1,s.length(),1),c.setFromUnitVectors(l,s.normalize()),o.setMatrixAt(r,d.compose(t,c,u))}),o.instanceMatrix.needsUpdate=!0})}function _c(){let e=new gr({room:[7.73,12.71,8.07,.53],sky:14016511,bounce:12417424,key:16771798,direction:[-.22,1,.43],sun:.46,ambient:.59,illuminate:uc,cut:`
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
      }`});return dc(e),fc(e),pc(e),mc(e),hc(e),gc(e),e.dust(188,[0,3.68,-1],[12.48,5.83,23.2],16764296,.86,.31,.034),e.finish()}var vc=`gym-store`,Y={x0:-5,x1:5,z0:-4,z1:4,h:3.2},yc={x:3.2,z:Y.z1,w:1.4,h:2.2},bc={l:1.8,w:.9,t:.05},xc={z0:-3.95,z1:-3.95+bc.l},Sc={x0:-4.95,x1:-4.95+bc.w,n:8},Cc={x0:Sc.x1,x1:Sc.x1+.62},wc={x0:Cc.x1,x1:Cc.x1+bc.w,n:7},Tc={x:-1.6,z:.6,l:2.1,w:1.4,t:.12},Ec={x:1.5,z:-.8,w:.84,l:1.06},Dc=[.2,.115,.115,.115,.115,.115,.115,.2],Oc=.013,kc=(e,t,n,r)=>({x0:e-n/2,x1:e+n/2,z0:t-r/2,z1:t+r/2}),Ac=kc(0,-3.55,3.2,.36),jc={x0:2.5,x1:4.95,z0:-3.95,z1:-3.45},Mc=kc(4.35,-2.2,.9,.62),Nc=kc(3.05,-.8,.62,1),Pc=kc(4.55,.7,.5,.9),Fc=kc(4.4,1.72,.5,.55),Ic=kc(-4.35,1.9,1,1),Lc=kc(-.2,3.55,1.1,.5),Rc=kc(-4.4,3.35,.5,.7),zc=[{x0:Sc.x0,x1:Sc.x1,z0:xc.z0,z1:xc.z1},{x0:wc.x0,x1:wc.x1,z0:xc.z0,z1:xc.z1},kc(Ec.x,Ec.z,Ec.w,Ec.l),Ac,jc,Mc,Nc,Pc,Fc,Ic,Lc,Rc],Bc=.22,Vc=(e,t,n)=>Math.min(n,Math.max(t,e));function Hc(e,t){let n=t.x0-Bc,r=t.x1+Bc,i=t.z0-Bc,a=t.z1+Bc;if(e.x<=n||e.x>=r||e.z<=i||e.z>=a)return;let o=[e.x-n,r-e.x,e.z-i,a-e.z],s=o.indexOf(Math.min(...o));s===0?e.x=n:s===1?e.x=r:e.z=s===2?i:a}var Uc=(e,t)=>Math.abs(e-Tc.x)<Tc.w/2&&Math.abs(t-Tc.z)<Tc.l/2,Wc={bound(e){e.x=Vc(e.x,Y.x0+.3,Y.x1-.3),e.z=Vc(e.z,Y.z0+.3,Y.z1-.3);for(let t of zc)Hc(e,t)},height:(e,t)=>Uc(e,t)?Tc.t:0},Gc={x:yc.x-.35,z:Y.z1-2.2,ry:Math.PI+.61,yaw:Math.PI+.61,pitch:.16},Kc=[{x:gn.x,z:gn.z+.4,r:.75,to:vc,arrive:Gc}],qc=[{x:yc.x,z:Y.z1-.4,r:.65,to:`gym`,arrive:{x:gn.x,z:gn.z+1.6,ry:0,yaw:0}}],Jc=[{x:Tc.x-.34,z:Tc.z+.25,y:Tc.t,ry:0,kind:`mat`},{x:Tc.x+.34,z:Tc.z+.25,y:Tc.t,ry:0,kind:`mat`},{x:(Cc.x0+Cc.x1)/2,z:xc.z1-.55,y:0,ry:0,kind:`mat-gap`},{x:Ec.x,z:Ec.z-.05,y:0,ry:0,kind:`tobibako`}];function Yc(e){return{sky:1974050,fog:{color:12169892,near:e?40:14,far:e?100:40},hemi:{sky:16248800,ground:7234130,intensity:1.35},sun:{color:16773336,intensity:.95}}}function Xc(){let e=Y.x1-Y.x0,t=Y.z1-Y.z0,[n,r]=Ln(e*48,t*48),i=N(19),a=5.76;for(let e=0;e<n.height;e+=a){let t=-i()*3*48;for(;t<n.width;){let n=(1.4+i()*2.2)*48,o=.82+i()*.14;r.fillStyle=`rgb(${Math.round(186*o)},${Math.round(148*o)},${Math.round(104*o)})`,r.fillRect(t,e,n,a),r.fillStyle=`rgba(60,40,20,0.4)`,r.fillRect(t,e,1,a),t+=n}r.fillStyle=`rgba(60,40,20,0.3)`,r.fillRect(0,e,n.width,1)}for(let e=0;e<1600;e++)r.fillStyle=i()>.5?`rgba(235,228,214,0.08)`:`rgba(40,30,20,0.08)`,r.fillRect(i()*n.width,i()*n.height,2,2);return Rn(n)}function Zc(){let[e,t]=Ln(256,128);t.fillStyle=`#d4662a`,t.fillRect(0,0,256,128);let n=N(5);for(let e=0;e<1400;e++)t.fillStyle=n()>.5?`rgba(255,200,150,0.12)`:`rgba(60,20,0,0.12)`,t.fillRect(n()*256,n()*128,1.5,1.5);t.strokeStyle=`#1d1410`,t.lineWidth=3,t.beginPath(),t.moveTo(0,64),t.lineTo(256,64);for(let e of[64,192])t.moveTo(e,0),t.lineTo(e,128);t.stroke();for(let e of[0,128,256])t.beginPath(),t.ellipse(e,64,34,64,0,0,Math.PI*2),t.stroke();return Rn(e)}function Qc(e,t,n,i){let a=e.keep(new _e(t,18,12)),o=new se(a,n,i.length),s=new h,c=new oe,l=new r,u=new S,d=new S(1,1,1);i.forEach(([e,t,n],r)=>{l.set(r*1.3,r*2.1,r*.7),o.setMatrixAt(r,s.compose(u.set(e,t,n),c.setFromEuler(l),d))}),o.instanceMatrix.needsUpdate=!0,o.computeBoundingSphere(),e.keep(o),e.group.add(o)}function $c(e,t,n,r,i,a,o,s){let c=e.frame(t,n-bc.t/2,r,i);e.add(a,e.m(0,0,0,bc.w,bc.t,bc.l),c);for(let t of[-1,1])e.add(o,e.m(t*(bc.w/2-.006),bc.t/2-.004,0,.018,.01,bc.l+.006),c),e.add(o,e.m(0,bc.t/2-.004,t*(bc.l/2-.006),bc.w+.006,.01,.018),c);for(let t of[-1,1])for(let n of[-.28,.28])e.add(s,e.m(t*(bc.w/2+.008),-.002,n*bc.l,.012,.03,.16),c)}function el(e,t,n,r,i){let a=N(r),o=(t.x0+t.x1)/2,s=(xc.z0+xc.z1)/2;for(let t=0;t<n;t++){let r=t===n-1?2:1;$c(e,o+(a()-.5)*.04*r,bc.t*(t+1),s+(a()-.5)*.05*r,(a()-.5)*.03*r,i.body[t%i.body.length],i.piping,i.handle)}}function tl(e,t){let n=e.lambert({color:14200954}),r=e.lambert({color:12159573}),i=e.lambert({color:4864554}),a=e.lambert({map:e.keep(Vn(`#f1eee6`,128,128,41))}),o=e.lambert({color:7028004}),s=.022,c=.003,l=(e,t,n,r,i)=>{let a=[];if(!r)a.push([-e/2,e/2,t,n]);else{let o=(t+n)/2-r.h/2,s=o+r.h,c=r.w/2;a.push([-e/2,-c,t,n],[c,e/2,t,n],[-c,c,t,o],[-c,c,s,n]);for(let e of[-1,1])i(e*(c-.012),o+.006,.024,.012,!1),i(e*(c-.012),s-.006,.024,.012,!1)}for(let[e,t,n,r]of a)i((e+t)/2,(n+r)/2,t-e,r-n,!1),i((e+t)/2,(n+r)/2,t-e,r-n,!0)},u=0;Dc.forEach((d,f)=>{let p=Ec.w-f*.04,m=Ec.l-f*.03,h=u+(f?Oc:0),g=f===Dc.length-1,_=u+d-(g?.07:0);for(let a of[-1,1])l(m,h,_,null,(r,o,l,u,d)=>{let f=d?a*(p/2-s-c/2):a*(p/2-s/2);e.add(d?i:n,e.m(f,o,r,d?c:s,u,d?l-s*2:l),t)}),e.add(r,e.m(a*(p/2-s/2),_-.004,0,.024,.008,m+.002),t);let v=f>=3&&f<=6?{w:.17,h:.052}:null;for(let a of[-1,1])l(p-s*2,h,_,v,(r,o,l,u,d)=>{let f=d?a*(m/2-s-c/2):a*(m/2-s/2);e.add(d?i:n,e.m(r,o,f,l,u,d?c:s),t)}),e.add(r,e.m(0,_-.004,a*(m/2-s/2),p,.008,.024),t);g&&(e.add(o,e.m(0,_+.012,0,p+.006,.024,m+.006),t),e.add(a,e.m(0,_+.045,0,p-.01,.05,m-.01),t),e.add(i,e.m(0,_-.002,0,p-s*2,c,m-s*2),t)),u+=d})}function nl(){let e=new Yn,t=Y.x1-Y.x0,n=Y.z1-Y.z0,r=e.keep(new E(t,n));r.rotateX(-Math.PI/2),e.mesh(r,e.lambert({map:e.keep(Xc())})).position.set((Y.x0+Y.x1)/2,0,(Y.z0+Y.z1)/2);let a=t=>{let[n]=Bn(t,Y.h,!1,1);return e.lambert({map:e.keep(n)})},o=a(n),s=e.lambert({map:e.keep(Vn(`#a6a49e`,128,128,23,32))});e.room(Y,[o,o,s,a(t),a(t)]);let c=e.keep(new y({color:15988208})),l=e.lambert({color:14606300});e.add(l,e.m(.5,Y.h-.04,0,1.3,.06,.22)),e.add(c,e.m(.5,Y.h-.08,0,1.2,.03,.06));let u=e.keep(new y({color:15266294})),d=e.lambert({color:7173500}),f=.2;e.add(u,e.m(Y.x0+.02,2.55,f,.02,.5,1)),e.add(d,e.m(Y.x0+.03,2.55,f,.02,.04,1.04)),e.add(d,e.m(Y.x0+.03,2.55,f,.02,.54,.04));let m=e.keep(new y({color:16773590,transparent:!0,opacity:.07,depthWrite:!1,blending:2,side:2})),g=e.keep(new de(.5,3.4,1)),_=e.mesh(g,m);_.position.set(Y.x0+1.2,1.25,f),_.rotation.z=.62,_.renderOrder=2;let v={body:[e.lambert({color:3107946}),e.lambert({color:3496063}),e.lambert({color:3107946}),e.lambert({color:2908784})],piping:e.lambert({color:2046538}),handle:e.lambert({color:1712680})};el(e,Sc,Sc.n,11,v),el(e,wc,wc.n,17,v);{let t=e.lambert({color:2839972}),n=e.lambert({color:15330544}),r=Tc;e.add(t,e.m(r.x,r.t/2,r.z,r.w,r.t,r.l));for(let t of[-1,1])e.add(n,e.m(r.x+t*(r.w/2-.004),r.t-.005,r.z,.016,.012,r.l+.008)),e.add(n,e.m(r.x,r.t-.005,r.z+t*(r.l/2-.004),r.w+.008,.012,.016));e.add(n,e.m(r.x,r.t,r.z,r.w-.03,.004,.015));for(let t of[-1,1])e.add(v.handle,e.m(r.x+t*(r.w/2+.008),r.t*.5,r.z,.012,.04,.22))}tl(e,e.frame(Ec.x,0,Ec.z,0));{let t=e.frame((Nc.x0+Nc.x1)/2,0,(Nc.z0+Nc.z1)/2,0),n=e.lambert({color:13213802}),r=e.lambert({color:3815994}),i=Nc.z1-Nc.z0,a=Nc.x1-Nc.x0,o=Math.atan2(.17,i);e.add(n,e.m(0,.1,0,a,.03,i/Math.cos(o),0,o),t),e.add(r,e.m(0,.118,0,a-.06,.004,i/Math.cos(o)-.06,0,o),t),e.add(n,e.m(0,.09,-i/2+.04,a,.18,.06),t),e.add(n,e.m(0,.012,0,a,.024,i),t)}{let t=e.lambert({color:13147234}),n=e.lambert({color:4869973}),r=(Ac.x0+Ac.x1)/2,i=(Ac.z0+Ac.z1)/2;e.add(t,e.m(r,.31,i,Ac.x1-Ac.x0,.1,.1));for(let t of[-1,1]){let a=r+t*1.2;e.add(n,e.m(a,.13,i,.06,.26,.06)),e.add(n,e.m(a,.02,i,.08,.04,Ac.z1-Ac.z0))}}let b=e.lambert({color:8226704});{let t=jc,n=[.08,.7,1.32,1.9];for(let n of[t.x0+.03,t.x1-.03])for(let r of[t.z0+.03,t.z1-.03])e.add(b,e.m(n,.98,r,.035,1.96,.035));for(let r of n)e.add(b,e.m((t.x0+t.x1)/2,r,(t.z0+t.z1)/2,t.x1-t.x0,.02,t.z1-t.z0));let r=e.lambert({color:11832668}),i=e.lambert({color:14206880}),a=e.lambert({map:e.keep(Wn(128,64,`#efe9da`,(e,t,n)=>{e.fillStyle=`#2a2a2a`,e.font=`bold 30px ${P}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`ビブス`,t/2,n/2)}))});for(let[t,n,a,o]of[[2.85,.09,.5,.36],[3.45,.09,.5,.3],[4.4,.71,.55,.34],[3,1.33,.48,.3]])e.add(r,e.m(t,n+o/2,-3.7,a,o,.4)),e.add(i,e.m(t,n+o+.001,-3.7,a,.003,.06));e.add(a,e.m(2.85,.27,-3.497,.24,.12,.003)),Qn(e,[[3,.83,-3.7],[3.25,.83,-3.62],[3.55,.83,-3.75],[3.95,1.45,-3.7]])}{let t=e.keep(new Pe(.1,.26,16,1,!0)),n=e.keep(new p({color:15231274,side:2})),r=[];for(let e=0;e<5;e++)r.push([4.25,1.33+.14+e*.035,-3.7]);for(let e=0;e<4;e++)r.push([4.62,1.33+.14+e*.035,-3.66]);for(let e=0;e<3;e++)r.push([4.55,.13+e*.035,1.55]);r.push([4.2,.13,1.9]);let i=new se(t,n,r.length),a=new h;r.forEach(([e,t,n],r)=>i.setMatrixAt(r,a.makeTranslation(e,t,n))),i.instanceMatrix.needsUpdate=!0,i.computeBoundingSphere(),e.keep(i),e.group.add(i)}{let t=e.lambert({color:10134442}),n=e.lambert({color:2764081}),r=(Mc.x0+Mc.x1)/2,i=(Mc.z0+Mc.z1)/2;for(let[a,o]of[[-.42,-.28],[.42,-.28],[-.42,.28],[.42,.28]])e.add(t,e.m(r+a,.5,i+o,.025,.86,.025)),e.add(n,e.m(r+a,.04,i+o,.07,.07,.07));for(let n of[.22,.92])e.add(t,e.m(r,n,i-.28,.86,.02,.02)),e.add(t,e.m(r,n,i+.28,.86,.02,.02)),e.add(t,e.m(r-.42,n,i,.02,.02,.58)),e.add(t,e.m(r+.42,n,i,.02,.02,.58));for(let n=0;n<6;n++)e.add(t,e.m(r-.42+n*.168,.57,i+.28,.01,.7,.01));let a=e.keep(new ze({map:e.keep(Zc()),shininess:12,specular:2236962})),o=[];for(let e=0;e<3;e++)for(let t=0;t<3;t++)for(let n=0;n<2;n++)o.push([r-.26+t*.25+e%2*.08,.36+e*.22,i-.13+n*.25+e%2*.05]);o.push([.3,.12,1.7]),Qc(e,.12,a,o)}{let t=e.lambert({color:15921386}),n=e.lambert({color:2237480}),r=(Pc.x0+Pc.x1)/2,i=(Pc.z0+Pc.z1)/2;for(let a=0;a<3;a++){let o=r-.12+a*.12;for(let t of[-1,1])e.add(b,e.m(o,.38,i+t*.4,.025,.76,.025)),e.add(b,e.m(o-.15,.015,i+t*.4,.4,.03,.03));for(let r=0;r<4;r++)e.add(r%2?n:t,e.m(o,.72,i-.3+r*.2,.02,.08,.2))}}{let t=e.lambert({color:13086851}),n=(Ic.x0+Ic.x1)/2,r=(Ic.z0+Ic.z1)/2;for(let a=0;a<5;a++){let o=.42-a%2*.05-Math.floor(a/2)*.03,s=e.mesh(e.keep(new i(o,.032,8,40)),t);s.rotation.x=Math.PI/2,s.position.set(n+a%2*.02,.032+a*.055,r-a%3*.015)}e.add(t,e.m(n+.5,.032,r+.32,.064,.064,.5,.9))}{let t=(Rc.x0+Rc.x1)/2,n=(Rc.z0+Rc.z1)/2,r=e.lambert({color:4164170}),i=e.lambert({color:2764081});e.add(r,e.m(t,.28,n,.3,.3,.36)),e.add(e.lambert({color:16053488}),e.m(t,.431,n,.26,.004,.32));for(let r of[-1,1]){let a=e.mesh(e.keep(new xe(.1,.1,.03,18)),i);a.rotation.z=Math.PI/2,a.position.set(t+r*.17,.1,n-.08)}e.add(b,e.m(t,.62,n+.32,.02,.02,.62,0,-.75)),e.add(i,e.m(t,.82,n+.55,.3,.03,.03));let a=e.keep(new y({color:16185074,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),o=e.keep(new Le(.22,20));o.rotateX(-Math.PI/2);let s=e.mesh(o,a);s.position.set(t+.05,.004,n-.3),s.scale.set(1,1,1.6)}{let t=(Lc.x0+Lc.x1)/2,n=(Lc.z0+Lc.z1)/2;for(let r of[-1,1])e.add(b,e.m(t+r*.5,.55,n,.03,1.1,.03));e.add(b,e.m(t,1.08,n,1.04,.03,.03));let r=e.mesh(e.keep(new E(.96,.6)),e.lambert({map:e.keep(Wn(256,160,`#f4f2ec`,(e,t,n)=>{e.fillStyle=`#c8402e`,e.fillRect(0,0,t/2-2,26),e.fillStyle=`#2a4f9c`,e.fillRect(t/2+2,0,t/2-2,26),e.fillStyle=`#ffffff`,e.font=`bold 18px ${P}`,e.textAlign=`center`,e.fillText(`赤`,t/4,20),e.fillText(`白`,t*3/4,20),e.fillStyle=`#1f2328`,e.font=`bold 92px ${P}`,e.fillText(`12`,t/4,n-26),e.fillText(`09`,t*3/4,n-26),e.fillStyle=`#9a9a96`,e.fillRect(t/2-2,0,4,n)}))}));r.position.set(t,.76,n-.02),r.rotation.y=Math.PI,e.add(b,e.m(t,.76,n+.002,1,.64,.01))}let x=e.lambert({map:e.keep(Wn(256,80,`#f4f1e8`,(e,t,n)=>{e.fillStyle=`#23303d`,e.font=`bold 34px ${P}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`体育館`,t/2,n/2),e.strokeStyle=`#23303d`,e.lineWidth=4,e.strokeRect(3,3,t-6,n-6)}))});Zn(e,e.frame(yc.x,0,Y.z1,Math.PI),yc.w,yc.h,{frame:e.lambert({color:6055020}),leaf:e.lambert({color:8226704}),knob:e.lambert({color:3818056}),sign:x});let S=Xn(e,yc.x,Y.z1-.6,16770744),C=N(77),w=new Float32Array(270),ee=new Float32Array(90);for(let e=0;e<90;e++)w[e*3]=Y.x0+.4+C()*2.2,w[e*3+1]=.3+C()*2.4,w[e*3+2]=-.39999999999999997+C()*1.2,ee[e]=C()*Math.PI*2;let T=e.keep(new De);T.setAttribute(`position`,new pe(w,3));let te=new Te(T,e.keep(new ke({color:16774364,size:.012,transparent:!0,opacity:.6,depthWrite:!1})));e.group.add(te),e.finish();let ne=0;return{group:e.group,frame(e){ne+=e,S.opacity=.18+.14*(.5+.5*Math.sin(ne*2.2));for(let t=0;t<90;t++){let n=ee[t]+ne*.15;w[t*3]+=Math.cos(n)*.012*e,w[t*3+1]+=(Math.sin(n*1.3)*.01-.006)*e,w[t*3+1]<.2&&(w[t*3+1]=2.7)}T.attributes.position.needsUpdate=!0},dispose:()=>e.dispose()}}var rl=B(5857639),il=16768427,al=I(10577728),ol=B(16775647,.15),sl=new URL(new URL(`campus-C42XtqN0.webp`,import.meta.url).href,``+import.meta.url).href;function cl(e,t,n,r,i,a,o,s=0,c=1){let{kit:l,model:u}=e,d=e.light.image(sl),f=Math.cos(n),p=Math.sin(n),m=(e,n,r)=>[t[0]+f*e+p*r,t[1]+n,t[2]-p*e+f*r],h=l.keep(new y({map:d,color:new C(1.53,1.35,1.12)}));for(let e=0;e<r;e++){let t=(e-(r-1)/2)*(i+o),d=l.keep(new E(i,a)),f=d.getAttribute(`uv`),p=Math.min(1,3*a*c/(i*r));for(let t=0;t<f.count;t++)f.setXY(t,s+c*(e+f.getX(t))/r,.53+(f.getY(t)-.5)*p);let g=l.mesh(d,h);g.position.set(...m(t,0,.083)),g.rotation.y=n;for(let e of[-1,1])u.box(rl,...m(t+e*i*.5,0,.08),.065,a+.08,.14,n),u.box(rl,...m(t,e*a*.5,.08),i+.1,.055,.13,n);u.box(rl,...m(t,0,.107),.036,a,.033,n),u.box(rl,...m(t,.1*a,.106),i,.035,.04,n),u.box(al,...m(t,-a/2-.045,.12),i+.18,.065,.24,n),u.box(ol,...m(t,.1*a-.02,.127),i,.012,.013,n)}}var ll=`
  vec2 edge=enclosure.xy-abs(p.xz);
  float wall=min(edge.x,edge.y);
  float seam=max(0.,min(enclosure.z-p.y,p.y));
  float corner=min(wall,seam);
  float ao=mix(.61,1.,smoothstep(0.,.65,up>.8?wall:seam));
  if(abs(n.y)<.25)ao*=mix(.7,1.,smoothstep(0.,.58,abs(n.x)>.75?edge.y:edge.x));
  fill*=ao;
  base*=.91+.12*tile(planar*.86,vec2(.5,0.)).r;
  if(p.y<.025) base*=mix(vec3(1.),tile(p.xz*vec2(.44,1.6),vec2(0.,.5))*vec3(1.35,1.66,1.9),grainReady*.34);
`,ul=ll+`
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
`;function dl(e,t,n,r,i){for(let[a,o]of r?[[e,n[0]],[n[1],t]]:[[e,t]])i((a+o)/2,o-a)}function fl(e){let t=new gr({daylight:e,room:[D.x1,D.z1,D.h,1.56],sky:16774890,bounce:11313814,key:16769185,direction:[.37,.49,-1],ambient:.89,sun:.87,illuminate:ul,cut:`if(sceneFocus.w>.5 && cameraPosition.y>9. && scenePos.y>7.14)discard;`,joined:`cameraPosition.y<4.8 && (cameraPosition.z>10.9 || cameraPosition.x<-14.9)`}),n=t.model;for(let e of[-1,1]){cl(t,[0,6.38,e*11],e<0?0:Math.PI,10,2.34,2.84,.66);let r=e*10.88;for(let t of[.09,2.18,2.27,4.77,7.97])dl(-15,15,[jt.x0,jt.x1],e>0&&t<jt.h,(e,i)=>n.box(t>3?rl:al,e,t,r,i,.09,.18));for(let t=0;t<=10;t++){let i=-15+t*3;n.box(al,i,1.09,r,.098,2.18,.14),n.box(rl,i,5.61,r,.16,6.75,.21),n.box(ol,i,5.61,r-e*.11,.03,6.72,.022)}n.box(rl,0,3.46,e*10.54,30,.17,.92),n.box(al,0,3.42,e*10.02,30,.25,.13);for(let t of[3.74,4.06,4.43])n.box(t>4.4?al:rl,0,t,e*10.08,30,.055,.05);for(let t=0;t<=75;t++)n.box(rl,t*.4-15,3.95,e*10.08,.024,.97,.024);for(let t=-4;t<=4;t++){let i=t*3;n.rod(rl,[i,2.83,r],[i,3.36,e*10.13],.046),t%2==0&&!(e>0&&i===6)&&n.box(B(2376800),i,1.02,e*10.76,.63,1.98,.12)}let i=e*pn.post;n.soft(B(1861523,.25),0,.91,i,.19,1.7,.21,.047);for(let e of[.25,1.5,1.69])n.box(ol,0,e,i,.193,.044,.213);t.shade(0,i,.78,.72),t.shade(5*e,7.4,2.33,.65);for(let n of[-1.25,1.25])t.shade(5*e+n,7.4,.35,.42)}for(let[e,n]of[[3.4,-3.6],[11.2,6.3],[-4.8,7]])t.shade(e,n,.18,.18,.95);return t.shade(-11.5,-7,1.27,.79,.84),t.shade(-8,7.9,1.2,.48),t.shade(0,-6.2,1,1),vl(t),t.dust(130,[0,3.9,-2],[23,6.8,12],16768941,.54,.16,.027),t.finish(tr())}var pl=ll+`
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
`;function ml(e){let t=new gr({daylight:e,room:[M.x1,M.z1,M.h,.57],sky:16773603,bounce:9732212,key:16770493,direction:[1,.41,.41],ambient:.68,sun:1.36,illuminate:pl});cl(t,[4,1.58,1.63],-R,2,.97,1.52,.04,.58,.4);for(let e of[-1.25,.75]){t.shade(-.3,e,3.14,.49,.69);for(let n of[-2.38,1.78])t.shade(n,e,.26,.49,.74)}for(let e=0;e<8;e++)t.shade(e-3.5,-2.49,1,.53,.65),t.shade(-3.53,e-3.5,.6,1,.65);for(let[e,n,r,i]of[[3.55,-2.55,.8,.8],[1.3,-.25,.18,.16],[.72,1.55,.41,.15],[2.9,.3,.59,.45]])t.shade(e,n,r,i);return bl(t),t.dust(50,[2,1.5,1.4],[3.8,2.35,2.4],il,.55,.21,.01),t.finish(nr())}var hl=ll+`
  vec2 q=vec2(p.z-.2-.21*(p.x+5.),p.y+.45*(p.x+5.)-2.53);
  float stripe=sunVisible*boxMask(q,vec2(1.54,.49),.067)*smoothstep(0.,.066,repeatGap(q.x,.77))*smoothstep(0.,.075,abs(q.y-.1));
  float band=halo(vec3(p.x+5.,p.y-2.5,p.z-.2),2.65);
  addLight=vec3(1.,.62,.28)*(stripe*.8+band*.74);
  addLight+=vec3(.75,.83,.96)*halo(vec3(p.x-.5,3.-p.y,p.z),2.)*.49;
  direct*=.21+stripe;
  if(p.y<.01)shine+=vec3(.17,.11,.07)*beam(q.x,1.25)*(.16+rim);
  if(wall<.12&&p.y>1.)base*=tile(planar*.55,vec2(.5,0.))*vec3(1.18,1.24,1.45);
`;function gl(e){let t=new gr({daylight:e,room:[Y.x1,Y.z1,Y.h,.36],sky:16774370,bounce:9534307,key:16768150,direction:[-1,.45,-.21],ambient:.63,sun:1.75,illuminate:hl});cl(t,[-5,2.53,.2],R,2,1.5,.98,.04,.04,.72);for(let[e,n,r,i]of[[-1.6,.6,1.22,1.7],[1.5,-.8,.84,.91],[4.36,-.46,.93,1.6],[3.2,-3.6,2.8,.86],[-4.25,-3,1,1.7],[-3,-3,.87,1.46],[-.5,-3.1,2.1,.47],[-4.1,3,.99,.98]])t.shade(e,n,r,i,.81);return xl(t),t.finish(nl())}function _l(e,t,n,r,i,a,o=0){W(e,t,n,r,o,(e,t,n)=>{e.beginPath(),e.moveTo(0,0),e.lineTo(t,0),e.lineTo(t,n*.88),e.lineTo(t/2,n),e.lineTo(0,n*.88),e.closePath(),e.fillStyle=a,e.fill(),e.lineWidth=t*.07,e.strokeStyle=`#edc482`,e.stroke(),e.fillStyle=`#fff8e3`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`bold ${t*.55}px "Yu Mincho",serif`,Array.from(i).forEach((r,a)=>e.fillText(r,t*.5,n*(.19+.6*a/(i.length-1))))},256)}function vl(e){let t=e.model,n=1783890;for(let r of[-1,1]){let i=r*14.87;for(let e of[-9.25,-5.5,5.5,9.25])if(r<0&&Math.abs(e)<j.half)t.box(U,i,6.65,e,.16,4.7,.17);else{t.box(U,i,5.6,e,.16,6.8,.17),t.box(al,i,1.1,e,.13,2.2,.13),t.box(B(n),i-r*.12,1.02,e,.12,2,.76),t.box(B(5658958),i-r*.02,.68,e+1.18,.09,.44,1.27);for(let n=0;n<6;n++)t.box(rl,i-r*.08,.49+n*.069,e+1.18,.056,.027,1.3)}t.box(U,i,7.13,0,.2,.22,22);for(let e of[-7.28,7.28]){for(let n=-6;n<=6;n++){let a=.08+.065*Math.cos(n*.9);t.box(z(n%2?1595222:1262659),i-r*(.16+a),4.85,e+n*.21,.21,4.45,.29,Math.sin(n)*.45)}t.box(H,i-r*.41,2.8,e,.034,.044,2.9)}dl(-11,11,[-j.half,j.half],r<0,(e,n)=>t.box(al,i,2.18,e,.14,.12,n));for(let e of[-3.56,3.56]){let a=r*13.38;for(let o of[-1,1])t.rod(U,[i,5.2,e+o*.56],[a,3.71,e+o*.45],.043),t.rod(U,[i,r<0?4.36:3.54,e+o*.56],[a,3.54,e+o*.45],.043),t.box(n,a-r*.045,3.46,e+o*.3,.026,.47,.04);t.box(ol,a,3.49,e,.071,1.16,1.81);for(let i of[3.23,3.69])t.box(n,a-r*.045,i,e,.026,.041,.64);t.box(n,a,2.92,e,.12,.096,1.85),t.box(B(12338479),a-r*.08,3.05,e,.16,.064,.17);let o=a-r*.38;t.ring(12600621,o,3.05,e,.23,.019);for(let n=0;n<12;n++){let r=L*n/12;for(let n of[-1,1])t.rod(ol,[o+Math.sin(r)*.23,3.05,e+Math.cos(r)*.23],[o+Math.sin(r+n*.84)*.13,2.66,e+Math.cos(r+n*.84)*.13],.004)}}for(let e=-2;e<=2;e++)t.rod(U,[r*14.6,6.94,e*3.55-1.77],[r*14.6,8.88,e*3.55+1.77],.055),t.rod(U,[r*14.6,6.94,e*3.55+1.77],[r*14.6,8.88,e*3.55-1.77],.055);let a=r*6.78;t.soft(B(n,.17),a,.18,7.46,.43,.33,.32,.04),t.soft(ol,a,.364,7.46,.45,.06,.33,.026);for(let t=0;t<3;t++)yl(e,[a+(t-1)*.12,.393,7.46],t===1?3250609:n);e.shade(a,7.46,.42,.33,.81);for(let e=0;e<6;e++)t.rod(ol,[.066,1.47+e*.18,r*5],[.066,1.53+e*.18,r*5.6],.008);if(r!==1)for(let t=0;t<2;t++)e.gleam(10.12+2.83*t,6.5,r*10.66,6.2,16764536,.64)}{let{x0:n,x1:r,h:i}=jt,a=B(9414038,.3),o=(r-n)/2;t.box(U,(n+r)/2,i+.07,10.73,o*4+.2,.1,.1);for(let s of[-1,1]){let c=s<0?n-o/2+.06:r+o/2-.06;t.box(a,c,i/2+.005,10.72,o,i-.03,.045);for(let e of[-1,1])t.box(rl,c+e*(o/2-.03),i/2,10.715,.06,i-.02,.06);for(let e of[.06,.98,i-.06])t.box(rl,c,e,10.715,o,.07,.06);t.box(B(12375e3,.8),c,1.62,10.69,.62,.66,.012);for(let e of[-.34,.34])t.box(rl,c,1.62+e,10.685,.7,.04,.03);for(let e of[-.33,.33])t.box(rl,c+e,1.62,10.685,.04,.7,.03);t.box(B(2896952),c-s*(o/2-.16),1.1,10.694,.06,.24,.012);for(let e of[-.4,.4])t.disc(U,c+e,i+.02,10.72,.05,.03,R);e.shade(c,10.75,.8,.22,.6),t.box(U,s<0?n-.02:r+.02,i/2,11.12,.06,i,.42)}t.box(U,(n+r)/2,i+.01,11.12,o*2+.1,.06,.42),t.box(U,(n+r)/2,.002,10.98,o*2,.012,.1),W(e,[(n+r)/2,i+.36,10.78],1.3,.32,Math.PI,(e,t,n)=>{e.fillStyle=`#f4f1e8`,e.fillRect(0,0,t,n),e.strokeStyle=`#23303d`,e.lineWidth=6,e.strokeRect(5,5,t-10,n-10),e.fillStyle=`#23303d`,e.font=`bold 66px ${P}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`玄関ホール`,t/2,n/2+3)})}vr(e,0,4.04,-9.98,.59);for(let t of[-6,-2.4,2.4,6]){let n=t<0?Math.abs(t)>4?0:1:t<4?2:3;_l(e,[t,3.98,-9.89],.96,2.41,[`挑戦`,`団結`,`集中`,`飛躍`][n],n%2?`#933526`:`#153950`)}t.box(I(6505259),-14.86,5.23,0,.17,1.85,5.5),W(e,[-14.76,5.23,0],5.32,1.7,R,(e,t,n)=>{e.fillStyle=`#15344a`,e.fillRect(0,0,t,n),e.strokeStyle=`#d4aa58`,e.lineWidth=5,e.strokeRect(10,10,t-20,n-20),e.fillStyle=`#f8eed9`,e.textAlign=`center`,e.font=`bold 70px "Yu Mincho",serif`,e.fillText(`一 球 入 魂`,t/2,n*.62),e.fillStyle=`#e5bb78`,e.font=`bold 19px ${P}`,e.fillText(`バレーボール部`,t/2,n*.86)});for(let n of[-10,10]){t.box(B(689757),n,2.89,-10.74,.79,.28,.13);for(let e of[-1,0,1])t.box(V(14352370),n+e*.22,2.89,-10.661,.14,.115,.012,0,0,e*.62);e.gleam(n,2.89,-10.65,.55,5827765,.2)}for(let n=-12;n<=12;n+=4)for(let r of[-6,0,6])t.disc(rl,n,7.48,r,.36,.08),t.disc(V(16774110),n,7.43,r,.31,.025),e.gleam(n,7.38,r,1.5,16773066,.21)}function yl(e,[t,n,r],i){let a=e.model;a.lathe(B(i,.35),t,n,r,[[.039,0],[.046,.009],[.046,.17],[.041,.19],[.03,.2],[.03,.24]],14),a.disc(ol,t,n+.226,r,.034,.034),a.disc(15130830,t,n+.075,r,.0468,.02),a.disc(rl,t,n+.247,r,.025,.012)}function bl(e){let t=e.model,n=N(971),r=2116203,i=[r,13190706,4951175,15709004,14933965],a=I(9463110),o=e=>-3.28+e*.4;for(let e of[-3.9,-1.95,0,1.95,3.9])t.box(B(10196352),e,2.695,0,.019,.019,6);for(let e of[-2.7,-1.34,0,1.34,2.7])t.box(B(10196352),0,2.695,e,8,.019,.02);for(let n of[-1.6,1.6]){e.gleam(n,2.55,0,.95,16773087,.18);for(let e of[-1,1])t.rod(V(16776177,1.52),[n-.56,2.58,.06*e],[n+.56,2.58,.06*e],.024)}for(let e of[-2.94,2.94])t.box(a,0,2.62,e,8,.13,.09);for(let e of[-1,1])t.box(a,e*3.94,2.62,0,.09,.13,6),t.box(a,e*3.97,1.91,0,.05,.075,6);t.box(a,-.24,1.828,-2.735,6.59,.053,.54),t.box(a,-3.74,1.828,.03,.54,.053,5.03),t.box(al,-.22,2.58,-2.92,6.6,.05,.07);for(let a=0;a<16;a++){let s=o(a);if([3,9,14].includes(a)||(t.box(U,s+.136,.81,-2.488,.018,.104,.017),t.oval(H,s+.136,.735,-2.482,.015,.016,.008),a%3==1&&(t.ring(U,s+.136,.716,-2.46,.024,.004,0),t.soft(B(i[a%5]),s+.136,.677,-2.46,.045,.054,.018,.008))),a===3||a===9){let n=a===3?r:16183268;t.soft(z(n),s,1.095,-2.646,.285,.48,.061,.024);for(let e of[-1,1])t.box(z(n),s+e*.144,1.303,-2.662,.064,.125,.065,0,0,e*.32);t.box(z(15644226),s,1.297,-2.608,.277,.015,.014),W(e,[s,1.15,-2.604],.16,.2,0,(e,t,n)=>{e.fillStyle=a===3?`#f6f1e5`:`#1e426e`,e.textAlign=`center`,e.font=`bold 410px Arial`,e.fillText(a===3?`7`:`11`,t/2,n*.73)})}if(!(a>=5&&a<11)){if(a%3==0){let e=z(i[a%5]);t.soft(e,s,1.97,-2.71,.364,.226,.293,.046,0,0,.04);for(let e of[-1,1])t.box(z(16116172),s+.12*e,1.97,-2.56,.025,.2,.013);t.ring(e,s,2.06,-2.67,.094,.017,0,0,Math.PI)}else{let e=2+Math.floor(n()*5);for(let r=0;r<e;r++)t.soft(z(r%2?14735816:i[a%5]),s+n()*.027,1.875+.049*r,-2.712,.292,.052,.315,.022,n()*.22)}}}for(let e=-2;e<=2;e++){let n=-.28+e*.37,i=.92-Math.abs(e)*.105,a=-2.73,o=B(e%2?13027530:14986310,.96);t.soft(B(4796451),n,1.909,a,.21,.105,.21,.012),t.box(H,n,1.9100000000000001,-2.6229999999999998,.137,.049,.008),t.lathe(o,n,1.9600000000000002,a,[[.09,0],[.09,.03],[.032,.06],[.021,.16],[.06,.2],[.11,.26],[.133,.37],[.125,.37],[.1,.26],[0,.22]].map(([e,t])=>[e*i,t*i]),20),t.ring(ur,n,1.9600000000000002+.36*i,a,.13*i,.005);for(let e of[-1,1])t.ring(o,n+e*.118*i,1.9600000000000002+.3*i,a,.066*i,.01,0),t.box(z(e>0?13519152:r),n+e*.135*i,1.9600000000000002+.21*i,-2.687,.024,.19*i,.012,0,-.21,e*.21)}W(e,[-.28,2.412,-2.924],2.72,.292,0,(e,t,n)=>{e.fillStyle=`#11344c`,e.fillRect(0,0,t,n),e.strokeStyle=`#e7b962`,e.lineWidth=5,e.strokeRect(9,9,t-18,n-18),e.fillStyle=`#fff2d7`,e.font=`bold 72px "Yu Mincho",serif`,e.textAlign=`center`,e.fillText(`つ な ぐ 力`,t/2,n*.72)},1024),vr(e,2.38,2.242,-2.863,.307),t.box(a,-1.09,1.57,2.943,2.67,1.44,.074),W(e,[-1.09,1.57,2.898],2.57,1.34,Math.PI,(e,t,r)=>{e.fillStyle=`#b58252`,e.fillRect(0,0,t,r);for(let t=0;t<15;t++){e.save(),e.translate(101+t%5*203,96+Math.floor(t/5)*169),e.rotate(n()*.24-.12),e.fillStyle=[`#f9f3df`,`#fff5bd`,`#d4efeb`,`#f0d6cd`][t%4],e.fillRect(-76,-65,152,126),e.fillStyle=`#405673`,e.font=`bold 21px ${P}`,e.fillText([`練習試合`,`朝練`,`当番表`,`合宿`,`大会日程`][t%5],-57,-23);for(let t=0;t<4;t++)e.fillRect(-57,-8+t*13,55+n()*55,2);e.fillStyle=t%2?`#224464`:`#c9442b`,e.beginPath(),e.arc(0,-53,6,0,L),e.fill(),e.restore()}},1024);for(let t=0;t<4;t++)_l(e,[-3.944,2.21,t*.95-1.4],.31,.68,[`挑戦`,`団結`,`集中`,`飛躍`][t],t%2?`#963624`:`#17364f`,R);for(let t of[-2.42,-2.05,-1.68])yl(e,[t,.447,.72],i[Math.round(n()*3)]);let s=3.75,c=2.21,l=-2.09;t.rod(U,[3.96,1.88,l],[s,c,l],.048);for(let e=1;e<=6;e++)t.ring(rl,3.654,c,l,.048*e,.0055,0,R);for(let e=0;e<18;e++){let n=e*L/18;t.rod(rl,[3.64,c,l],[3.659,c+Math.cos(n)*.29,l+Math.sin(n)*.29],.004)}t.oval(ol,3.633,c,l,.04,.063,.063);let u=e.part(e=>{for(let t=0;t<4;t++){let n=t*R;e.oval(B(6331810),0,.132*Math.cos(n),.132*Math.sin(n),.016,.135,.067,0,n)}});u.position.set(s,c,l),e.animate(e=>{u.rotation.x=-e*5})}function xl(e){let t=e.model,n=N(664),r=B(4413787,.22),i=I(12162403),a=z(2639721);for(let e=-2;e<=2;e++)t.box(r,e*2.18,3.093,0,.105,.213,8);for(let e of[-1,1]){t.box(al,0,1.006,e*3.948,10,.075,.086),t.box(al,e*4.954,1.006,0,.078,.075,8),t.box(r,0,2.97,e*3.91,10,.23,.157);for(let n=0;n<=4;n++)t.box(I(8934453),n*2.45-4.9,1.447,e*3.936,.095,2.91,.09);for(let n=0;n<4;n++)t.box(r,e*4.88,2.91+n*.047,0,.036,.035,8)}for(let e=0;e<3;e++)t.rod(U,[-4.91,2.98+e*.057,-2.92],[4.96,2.98+e*.057,-2.92],.021);for(let[e,n,i]of[[-4.95,2.94,-3.67],[4.89,2.94,-3.72]])t.rod(r,[e,n-1,i],[e-Math.sign(e)*.98,n,i],.046);for(let e of[-.74,.74]){t.box(al,e,1.515,-3.86,.098,2.79,.19);for(let n of[.33,1.51,2.77])t.oval(H,e,n,-3.75,.026,.026,.013)}for(let e=0;e<12;e++)t.rod(I(13934691),[-.74,.25+e*.224,-3.832],[.74,.25+e*.224,-3.832],.023);let o=[3370106,15170354,12863286,14527040];for(let e of[-3.67,-2.49,1.58]){t.rod(U,[e,2.33,-3.95],[e,2.33,-3.59],.023);for(let r=0;r<5;r++){let i=B(o[r%4],.25);t.ring(i,e+n()*.08,1.91,-3.82+r*.031,.435,.015,0,n()*.07)}}for(let e=0;e<4;e++){let n=2.84+.55*e,r=2.052,o=z(e%2?4616580:13611654);t.rod(o,[n,r,-3.9],[n,r,-3.495],.138);for(let e=0;e<4;e++)t.ring(e%2?a:i,n,r,-3.49,.026+.031*e,.01,0);t.ring(7096112,n,r,-3.65,.14,.015,0),t.soft(z(e%2?6702391:4943969),n,2.354,-3.707,.483,.26,.36,.04),t.box(14077352,n,2.354,-3.518,.13,.088,.007)}for(let e of[.12,.73,1.354,1.936]){t.box(r,3.712,e,-3.445,2.52,.047,.03);for(let n=0;n<13;n++)t.box(2569268,2.59+n*.185,e,-3.429,.032,.017,.004)}for(let e of[1.19,1.96,2.74])t.rod(U,[2.5,e,-3.937],[4.93,e,-3.937],.02);for(let e=0;e<9;e++){let r=-4.73+e*.158,a=.83+n()*.34;t.rod(U,[r,2.43,-3.99],[r,2.43,-3.76],.013),t.ring(e%2?14539457:5798025,r,2.39,-3.748,.041,.009,0);for(let e of[-1,1])t.rod(i,[r+e*.038,2.39,-3.76],[r+e*.022,2.4-a,-3.76],.009),t.rod(2373967,[r+e*.022,2.41-a,-3.76],[r+e*.022,2.262-a,-3.76],.02)}for(let[e,n]of[[-4.5,8],[-2.98,7]])for(let r=0;r<n;r++){let n=.027+r*.05;t.box(r%2?6392961:4747887,e,n,-2.142,.88,.008,.01),t.box(12630167,e,n,-2.126,.13,.021,.023)}for(let e of[-2.215,-.985])t.box(8565467,e,.121,.6,.009,.004,1.96);for(let e of[-.385,1.585])t.box(8565467,-1.6,.121,e,1.23,.003,.011);for(let e of[.05,1.12])for(let n of[-2.34,-.86])t.box(14011051,n,.071,e,.118,.018,.129);W(e,[-1.473,1.94,-3.932],.78,1.12,0,(e,t,n)=>{e.fillStyle=`#f7eed5`,e.fillRect(0,0,t,n),e.fillStyle=`#244448`,e.fillRect(0,0,t,126),e.font=`bold 63px ${P}`,e.fillStyle=`#fff5df`,e.fillText(`用具点検表`,84,84);for(let n=0;n<7;n++){let r=204+n*76;e.fillStyle=`#294850`,e.font=`37px ${P}`,e.fillText([`マット`,`跳び箱`,`平均台`,`ボール`,`なわとび`,`ハードル`,`ライン引き`][n],45,r),e.fillRect(32,r+16,t-64,3),e.strokeStyle=`#a93e2e`,e.lineWidth=5,e.beginPath(),e.ellipse(408,r-10,29,23,-.35,0,L),e.stroke()}}),e.gleam(-4.79,2.47,.41,1.88,16767650,.51),e.shade(.3,1.7,.23,.19,.93),e.dust(75,[-1.85,1.35,.68],[5.7,2.23,2.68],il,.7,.23,.014);for(let[t,n]of[[-4.36,1.93],[4.35,-2.23],[3.05,-.8],[4.55,.7],[-.2,3.55],[4.4,1.72]])e.shade(t,n,.81,.62,.76)}function Sl(e,t,n,r=`#ece6d6`,i=1.05){let[a,o]=Ln(8,512),s=e=>512*(1-e/t);return o.fillStyle=r,o.fillRect(0,0,8,512),o.fillStyle=n,o.fillRect(0,s(i),8,512),o.fillStyle=`#8d8069`,o.fillRect(0,s(i+.03),8,.035/t*512),o.fillStyle=`#5a5348`,o.fillRect(0,s(.1),8,512),e.kit.lambert({map:e.kit.keep(Rn(a))})}function Cl(e,t,n,r,i){let a=e.kit.keep(Vn(t,256,256,i)),o=a.image.getContext(`2d`);o.strokeStyle=n,o.lineWidth=3;for(let e=0;e<=256;e+=64)o.beginPath(),o.moveTo(e,0),o.lineTo(e,256),o.moveTo(0,e),o.lineTo(256,e),o.stroke();return a.wrapS=a.wrapT=te,a.repeat.set(.25/r,.25/r),a}var wl=class{s;geo;lists=new Map;constructor(e){this.s=e,this.geo=e.kit.keep(new E(1,1))}wall(e,t,n,r,i,a,o){let s=this.lists.get(e);s||this.lists.set(e,s=[]),s.push(this.s.kit.m(t,(a+o)/2,n,i,o-a,1,r))}alongX(e,t,n,r,i,a,o){this.wall(e,(r+i)/2,t,n,i-r,a,o)}alongZ(e,t,n,r,i,a,o){this.wall(e,t,(r+i)/2,n*R,i-r,a,o)}slab(e,t,n,r=!1){let i=this.s.kit.keep(new E(t.x1-t.x0,t.z1-t.z0)),a=i.getAttribute(`uv`);for(let e=0;e<a.count;e++)a.setXY(e,a.getX(e)*(t.x1-t.x0),a.getY(e)*(t.z1-t.z0));i.rotateX(r?R:-R),this.s.kit.mesh(i,e).position.set((t.x0+t.x1)/2,n,(t.z0+t.z1)/2)}finish(){for(let[e,t]of this.lists){let n=this.s.kit.keep(new se(this.geo,e,t.length));t.forEach((e,t)=>n.setMatrixAt(t,e)),n.instanceMatrix.needsUpdate=!0,n.computeBoundingSphere(),this.s.group.add(n)}this.lists.clear()}},Tl=B(9147546,.6),El=I(10577728),Dl=I(13804908),Ol=B(15987176,.2),kl=B(2106924,.3),Al=`
  float tall=abs(n.y)<.25?1.:0.;
  float ao=mix(1.,mix(.68,1.,smoothstep(0.,.7,p.y)),tall);
  fill*=ao;
  base*=.93+.1*tile(planar*.86,vec2(.5,0.)).r;
  if(p.z>20.36){
    // outside, in the sun
    fill*=1.25;
    direct*=2.1;
  }else if(p.z>11.){
    // the day through the glass front, and (fainter) along the corridor's windows
    float hall=smoothstep(2.4,3.6,p.x);
    float front=hall*beam(20.3-p.z,4.6);
    addLight+=vec3(1.,.87,.64)*front*(.5+.35*up);
    addLight+=vec3(.9,.92,1.)*(1.-hall)*beam(13.7-p.z,1.9)*.22;
    direct*=.35+.65*front;
    // the ceiling's tubes in the polished floor
    if(up>.8&&p.y<.02){
      shine+=vec3(.9,.93,1.)*beam(repeatGap(p.x+.5,4.),.5)*(.03+rim*.35);
      shine+=vec3(1.,.9,.7)*front*(.05+rim*.5);
    }
  }else if(p.x<-15.){
    // the stage: dim, a warm pool of light in its middle
    fill*=.62;
    direct*=.3;
    addLight+=vec3(1.,.8,.52)*(.62*halo(vec3(p.x+17.4,(p.y-1.4)*.8,p.z*.62),2.5));
    addLight+=vec3(.7,.78,1.)*beam(p.z-10.6,1.5)*.2;
  }
`,jl=(e,t,n=`#f4f1e8`,r=`#23303d`)=>(i,a,o)=>{i.fillStyle=n,i.fillRect(0,0,a,o),i.strokeStyle=r,i.lineWidth=a*.012,i.strokeRect(a*.014,a*.014,a*.972,o-a*.028),i.fillStyle=r,i.font=`bold ${t}px ${P}`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(e,a/2,o/2+t*.04)},Ml=e=>(t,n,r)=>{t.fillStyle=e?`#c8384a`:`#2460a8`,t.fillRect(0,0,n,r),t.fillStyle=`#fff`;let i=r/100;t.beginPath(),t.arc(n/2,20*i,9*i,0,Math.PI*2),t.fill(),t.beginPath(),e?(t.moveTo(n/2-7*i,32*i),t.lineTo(n/2+7*i,32*i),t.lineTo(n/2+21*i,68*i),t.lineTo(n/2-21*i,68*i)):(t.moveTo(n/2-18*i,32*i),t.lineTo(n/2+18*i,32*i),t.lineTo(n/2+9*i,68*i),t.lineTo(n/2-9*i,68*i)),t.closePath(),t.fill();for(let e of[-1,1])t.fillRect(n/2+e*5*i-3*i,66*i,6*i,25*i)};function Nl(e,t,n,r,i,a,o,s=.17){let c=new C(t).multiplyScalar(.72).getHex(),l=Math.round(i/s);for(let s=0;s<l;s++)e.model.box(z(s%2?t:c),n+(s%2?.03:-.02),(a+o)/2,r-i/2+(s+.5)*(i/l),.1,o-a,i/l+.03,(s%2?1:-1)*.3)}function Pl(e,t,n,r,i,a){let[o,s]=a===`x`?[i,.24]:[.24,i];e.model.box(Ol,t,n-.03,r,o,.06,s),e.model.box(V(16775920,1.25),t,n-.066,r,o-.06,.02,s-.1)}function Fl(e){let t=new wl(e),{kit:n}=e,r=O.h,i=Pt.h,a=`#b9c7ae`,o=Sl(e,r,a),s=Sl(e,i,a),c=Sl(e,k.h,`#d9cfb9`),l=n.lambert({color:15525590}),u=n.lambert({color:12175278}),d=n.keep(Vn(`#e3e0d6`,128,128,3,64));d.wrapS=d.wrapT=te,d.repeat.set(.8,.8);let f=n.lambert({map:d}),p=n.keep(new ze({map:Cl(e,`#c9bf9f`,`rgba(90,80,60,0.12)`,.6,13),shininess:60,specular:2236440})),m=n.keep(new ze({map:Cl(e,`#a59a8d`,`rgba(60,52,46,0.5)`,.3,29),shininess:30,specular:1841688})),h=k,g=h.x0-h.wall,_=h.z1+h.wall;t.slab(p,{x0:O.x0,x1:O.x1,z0:11,z1:Nt},0),t.slab(m,{x0:O.x0,x1:O.x1,z0:Nt,z1:O.z1},0),e.model.box(El,9,.003,Nt,12,.02,.12),t.slab(f,O,r,!0),t.alongX(o,O.z0,0,O.x0,jt.x0,0,r),t.alongX(o,O.z0,0,jt.x1,g,0,r),t.alongX(l,O.z0,0,jt.x0,jt.x1,jt.h,r),t.alongZ(o,O.x0,1,Pt.z1,O.z1,0,r),t.alongZ(l,O.x0,1,Pt.z0,Pt.z1,i,r),t.alongZ(o,O.x1,-1,_,O.z1,0,r);let v=h.window;for(let[e,n,i,a,s,d]of[[o,g,-1,r,O.z0,_],[c,h.x0,1,h.h,h.z0,h.z1]])t.alongZ(e,n,i,s,v.z0,0,a),t.alongZ(e,n,i,v.z1,d,0,a),t.alongZ(i<0?u:l,n,i,v.z0,v.z1,0,v.y0),t.alongZ(l,n,i,v.z0,v.z1,v.y1,a);for(let[e,n,i,a,s]of[[o,_,0,r,g],[c,h.z1,Math.PI,h.h,h.x0]])t.alongX(e,n,i,s,h.door.x0,0,a),t.alongX(e,n,i,h.door.x1,h.x1,0,a),t.alongX(l,n,i,h.door.x0,h.door.x1,h.door.h,a);t.alongX(c,h.z0,0,h.x0,h.x1,0,h.h),t.alongZ(c,h.x1,-1,h.z0,h.z1,0,h.h),t.slab(f,{...h},h.h,!0);let y=Pt;t.slab(p,{...y,z0:11},0),t.slab(f,y,i,!0),t.alongX(s,y.z0,0,y.x0,Vt.x0,0,i),t.alongX(s,y.z0,0,Vt.x1,y.x1,0,i),t.alongX(l,y.z0,0,Vt.x0,Vt.x1,Vt.h,i),t.alongZ(s,y.x0,1,y.z0,y.z1,0,i);let b=Sl(e,2.5,a),x=[A.women,A.men],S=y.x0;for(let e of x){let[n,r]=[e-A.half,e+A.half];t.alongX(s,y.z1,Math.PI,S,n,0,i),t.alongX(l,y.z1,Math.PI,n,r,2.5,i),t.alongZ(b,n,1,y.z1,A.z,0,2.5),t.alongZ(b,r,-1,y.z1,A.z,0,2.5),t.alongX(b,A.z,Math.PI,n,r,0,2.5),t.slab(p,{x0:n,x1:r,z0:y.z1,z1:A.z},0),t.slab(f,{x0:n,x1:r,z0:y.z1,z1:A.z},2.5,!0),S=r}t.alongX(s,y.z1,Math.PI,S,y.x1,0,i);let C=j,w=n.lambert({color:9273970}),ee=n.lambert({color:4867133}),T=Ht;t.alongZ(w,C.x0,1,-C.z,C.z,C.y,C.h),t.alongX(w,-C.z,0,C.x0,C.x1-.3,C.y,C.h),t.alongX(w,C.z,Math.PI,C.x0,T.x0,C.y,C.h),t.alongX(w,C.z,Math.PI,T.x1,C.x1-.3,C.y,C.h);for(let e of[-1,1])t.alongZ(ee,C.x1-.3,-1,e<0?-C.z:C.half,e<0?-C.half:C.z,C.y,C.h);t.alongZ(ee,C.x1-.3,-1,-C.half,C.half,C.top,C.h),t.slab(ee,{x0:C.x0,x1:C.x1-.3,z0:-C.z,z1:C.z},C.h,!0);let ne=Sl(e,C.h,a);t.slab(p,{x0:T.x0,x1:T.x1,z0:T.z0,z1:T.z1},0),t.slab(f,{x0:T.x0,x1:T.x1,z0:T.z0,z1:T.z1},C.h,!0),t.alongZ(ne,T.x0,1,T.z0,T.z1,0,C.h),t.alongZ(ne,T.x1,-1,T.z0,T.z1,0,C.h),t.alongX(ne,T.z1,Math.PI,T.x0,Vt.x0,0,C.h),t.alongX(ne,T.z1,Math.PI,Vt.x1,T.x1,0,C.h),t.alongX(l,T.z1,Math.PI,Vt.x0,Vt.x1,Vt.h,C.h),t.finish()}function Il(e){let t=e.model,n=N(402),{xs:r,z:i,w:a,len:o,h:s}=Ft,c=.12,l=o/10,u=(s-c-.05)/5,d=[13190706,2777e3,4033116];r.forEach((r,f)=>{t.box(El,r,c/2,i,a-.06,c,o-.04),t.box(I(12159573),r,s/2+c/2,i,.03,s-c,o);for(let e=0;e<=5;e++)t.box(Dl,r,c+e*u,i,a,.024,o);for(let e=0;e<=10;e++)t.box(Dl,r,(s+c)/2-.02,i-o/2+e*l,a-.01,s-c-.04,.02);t.box(El,r,s,i,a+.06,.045,o+.06);for(let n of[-1,1])t.box(Dl,r,s/2,i+n*(o/2+.012),a,s,.024),W(e,[r,1.5,i+n*(o/2+.028)],.46,.3,n>0?0:Math.PI,jl(`${f+1}年`,190,`#f7f4ea`,[`#a83226`,`#1f4d8c`,`#2c6e48`][f]));for(let e of[-1,1])for(let a=0;a<10;a++)for(let s=0;s<5;s++){if(n()<.3)continue;let p=c+s*u+.012,m=i-o/2+(a+.5)*l,h=n()<.2,g=h?14276303:d[f],_=h?[2829875,5978664,3494010][Math.floor(n()*3)]:15921386,v=(n()-.5)*.24;for(let i of[-1,1]){let a=m+i*.052,o=r+e*(.19+n()*.03);t.box(g,o,p+.012,a,.25,.024,.082,v),t.box(_,o-e*.055,p+.045,a,.13,.045,.076,v),t.box(_,o+e*.06,p+.06,a,.1,.075,.074,v)}}for(let e of[-1,1]){let n=r+e*(a/2+.36);for(let e=0;e<5;e++)t.box(Dl,n+(e-2)*.12,.02,i,.085,.016,o-.1);for(let e=0;e<5;e++)t.box(El,n,.007,i+(e-2)*.68,.56,.012,.06)}e.shade(r,i,.85,1.95,.8)})}function Ll(e){let t=e.model,n=N(77);for(let r of It){let i=e=>r.x-r.w/2+e*r.w/10,a=e=>r.z-r.d/2+e*r.d/3;for(let e of[0,10])for(let n of[0,3])t.box(Tl,i(e),.3,a(n),.028,.6,.028);t.box(B(5200480),r.x,.05,r.z,r.w,.05,r.d);for(let e of[.34,.58]){for(let n=0;n<=10;n++)t.box(Tl,i(n),e,r.z,.012,.014,r.d);for(let n=0;n<=3;n++)t.box(Tl,r.x,e,a(n),r.w,.014,.012)}for(let e=0;e<10;e++)for(let o=0;o<3;o++){if(n()>.34)continue;let s=i(e)+r.w/10/2,c=a(o)+r.d/3/2,l=(n()-.5)*.07,u=[2504271,10235706,15263455,3895146,14266442,2040358][Math.floor(n()*6)];t.rod(Tl,[s,.075,c],[s+l*.12,.16,c],.006),t.rod(z(u),[s+l*.12,.15,c],[s+l,.74,c],.018,.04),t.rod(Tl,[s+l,.74,c],[s+l*1.1,.83,c],.007),t.ring(5978660,s+l*1.1+.032,.83,c,.032,.0085,0,0,Math.PI),t.rod(5978660,[s+l*1.1+.064,.79,c],[s+l*1.1+.064,.832,c],.0085)}e.shade(r.x,r.z,r.w*.68,.42,.7)}}function Rl(e){let t=e.model,{kit:n}=e,r=O.z1,i=O.h,a=2.25;for(let e of[3.04,4.8,6.6,8.4,10.2,12,13.5,14.96])t.box(Tl,e,i/2,r,.08,i,.12);for(let e of[.05,a,i-.05])t.box(Tl,9,e,r,12,e===a?.09:.1,.11);for(let i of[7.5,11.1]){for(let e of[-1,1]){let n=i+e*.43;for(let e of[-.4,.4])t.box(Tl,n+e,a/2,r-.005,.055,a,.065);t.box(Tl,n,.17,r-.005,.8,.2,.06),t.box(Tl,n,2.17,r-.005,.8,.09,.06),t.rod(U,[i+e*.11,.78,r-.1],[i+e*.11,1.42,r-.1],.015);for(let n of[.82,1.38])t.rod(U,[i+e*.11,n,r-.1],[i+e*.07,n,r-.02],.009)}t.box(z(4938320),i,.006,r-1,1.9,.014,1),t.box(V(3525002,.75),i,2.51,r-.09,.62,.21,.05),W(e,[i,2.51,r-.118],.58,.18,Math.PI,jl(`出口  EXIT`,84,`#17845a`,`#f2fff8`)),W(e,[i,1.62,r-.05],.5,.17,Math.PI,jl(`校庭`,120));let o=Xn(n,i,r-.75,16767392,.02);e.animate(e=>{o.opacity=.18+.14*(.5+.5*Math.sin(e*2.2))})}let[o,s]=Ln(512,128);s.fillStyle=`rgba(214,232,240,0.1)`,s.fillRect(0,0,512,128);let c=N(19);for(let e=0;e<15;e++){let e=c()*560,t=5+c()*20;s.fillStyle=`rgba(255,255,255,${.05+c()*.1})`,s.beginPath(),s.moveTo(e,0),s.lineTo(e+t,0),s.lineTo(e+t-60,128),s.lineTo(e-60,128),s.fill()}let l=n.mesh(n.keep(new E(12,i)),n.keep(new y({map:n.keep(Rn(o)),transparent:!0,depthWrite:!1,side:2})));l.position.set(9,i/2,r),l.renderOrder=2;let u=(e,n,r,i,a,o)=>t.box(e,n,o-.05,r,i,.1,a);u(lr(8362581),9,29,60,17.2,-.05),u(lr(13222062),9,21.7,18,2.7,0),u(lr(11774619),9.3,27.5,5.6,9.4,-.02);for(let e=0;e<8;e++)t.box(9340793,9.3,-.015,23.4+e*1.1,5.6,.012,.03);t.box(Ol,9,3.2,21.75,15,.22,2.7);for(let e of[3.3,14.7])t.box(Ol,e,1.55,22.8,.26,3.1,.26);let d=N(8);for(let e of[-1,1])for(let n=0;n<11;n++){let r=9.3+e*(3.7+n*.95);t.soft(lr(n%2?5208631:6064703),r,.42,23.9+d()*.12,1.06,.9+d()*.14,.75,.22,d()*.2)}for(let e of[-1,1]){for(let n=0;n<4;n++)t.soft(lr(n%2?5669435:4747059),9.3+e*3.4,.36,25.6+n*1.35,.8,.78,1.36,.2);t.box(lr(11901574),9.3+e*3.4,.95,31.4,.62,1.9,.62),t.box(Ol,9.3+e*3.4,1.94,31.4,.74,.1,.74),t.box(lr(12757912),9.3+e*13.4,.62,31.4,19.4,1.24,.26),t.box(Ol,9.3+e*13.4,1.27,31.4,19.4,.08,.36)}for(let e of[.16,1.22])t.box(kl,7.9,e,31.1,2.9,.07,.06);for(let e=0;e<=14;e++)t.box(kl,6.5+e*.2,.68,31.1,.028,1.1,.028);let f=n.keep(new y({map:e.light.image(new URL(new URL(`campus-C42XtqN0.webp`,import.meta.url).href,``+import.meta.url).href),color:new C(1.35,1.24,1.08),fog:!1})),p={x:6,z:37.4,w:60,h:20,y:7.4},m=n.mesh(n.keep(new E(p.w,p.h)),f);m.rotation.y=Math.PI,m.position.set(p.x,p.y,p.z);let h=p.z-20.5;for(let e of[-1,1]){let t=n.keep(new E(h,p.h)),r=t.getAttribute(`uv`);for(let t=0;t<r.count;t++)r.setX(t,e<0?1-r.getX(t)*(h/p.w):(1-r.getX(t))*(h/p.w));let i=n.mesh(t,f);i.rotation.y=-e*R,i.position.set(p.x+e*p.w/2,p.y,p.z-h/2)}}function zl(e){let t=e.model,n=N(21);for(let t of[4.4,7.5,10.2])Pl(e,t,O.h,13.4,1.4,`x`);for(let t of[3.9,7.4,11.2,14.2])for(let n of[16.2,18.9])Pl(e,t,O.h,n,1.4,`z`);W(e,[(jt.x0+jt.x1)/2,2.7,O.z0+.03],1.2,.34,0,jl(`体 育 館`,96));let r=Rt;t.box(Dl,r.x,.42,r.z,r.len,.05,.34);for(let e of[-.42,.42])t.box(U,r.x+r.len*e,.2,r.z,.05,.4,.28);e.shade(r.x,r.z,1.15,.36,.6),t.box(El,r.x,1.58,O.z0+.025,2.06,1.06,.05),W(e,[r.x,1.58,O.z0+.056],1.96,.96,0,(e,t,r)=>{e.fillStyle=`#b58252`,e.fillRect(0,0,t,r),[`部活動予定表`,`保健だより`,`大会のお知らせ`,`体育館使用表`,`あいさつ運動`,`落とし物`].forEach((i,a)=>{e.save(),e.translate(t*(.18+a%3*.32),r*(.27+.47*Math.floor(a/3))),e.rotate((n()-.5)*.06),e.fillStyle=[`#fffdf3`,`#fff3b8`,`#dff0f4`,`#f7ddd6`][a%4],e.fillRect(-130,-92,260,184),e.fillStyle=`#2b4560`,e.font=`bold 30px ${P}`,e.textAlign=`center`,e.fillText(i,0,-52);for(let t=0;t<6;t++)e.fillRect(-104,-26+t*18,120+n()*88,4);e.fillStyle=`#c9442b`,e.beginPath(),e.arc(0,-82,7,0,Math.PI*2),e.fill(),e.restore()})},1024),vr(e,r.x,2.5,O.z0+.05,.24);{let r=Lt;t.box(El,r.x,.35,r.z,r.w,.7,r.d),t.box(El,r.x,1.83,r.z,r.w,.06,r.d),t.box(I(7227952),r.x-r.w/2+.015,1.25,r.z,.03,1.1,r.d);for(let e of[-1,1])for(let n of[-1,1])t.box(El,r.x+n*(r.w/2-.02),1.25,r.z+e*(r.d/2-.02),.04,1.14,.04);t.box(B(13622752,.6),r.x,1.27,r.z,r.w-.06,.012,r.d-.06);for(let e=0;e<7;e++){let i=r.z-r.d/2+.2+e*.25,a=.72+n()*.3;for(let o of[.71,1.28]){if(o>1&&e%3==1){t.oval(15843886,r.x,o+.12,i,.1);continue}let s=B(n()<.6?14986310:13225424,.95);t.box(3811099,r.x,o+.03,i,.12,.06,.12),t.lathe(s,r.x,o+.06,i,[[.045*a,0],[.014,.05*a],[.014,.14*a],[.06*a,.2*a],[.085*a,.33*a],[.078*a,.33*a],[0,.2*a]],16);for(let e of[-1,1])t.ring(s,r.x,o+.06+.27*a,i+e*.085*a,.04*a,.006,0,R)}}e.shade(r.x,r.z,.55,1.2,.75)}for(let n=0;n<3;n++){let r=16.9+n*1.05;t.box(El,O.x0+.02,1.62,r,.04,.62,.84),W(e,[O.x0+.046,1.62,r],.76,.54,R,(e,t,r)=>{let i=e.createLinearGradient(0,0,0,r);i.addColorStop(0,[`#9cc5e6`,`#e9d7ae`,`#b9cfe0`][n]),i.addColorStop(.55,[`#d8e8ef`,`#d7a56a`,`#dfe6dc`][n]),i.addColorStop(1,[`#8aa35a`,`#b07a45`,`#7d9a5a`][n]),e.fillStyle=i,e.fillRect(0,0,t,r);for(let i=0;i<2;i++)for(let a=0;a<9-i;a++){let o=t*(.12+i*.045+a*.095),s=r*(.5+i*.2);e.fillStyle=i?`#f3f1ea`:[`#24508f`,`#b23a2e`,`#2d7050`][n],e.fillRect(o-17,s+12,34,66),e.fillStyle=`#e2b48f`,e.beginPath(),e.arc(o,s,14,0,Math.PI*2),e.fill(),e.fillStyle=`#2a211c`,e.beginPath(),e.arc(o,s-3,15,Math.PI,0),e.fill()}})}}function Bl(e){let t=e.model,n=k,r=n.window,i=(r.z0+r.z1)/2,a=r.z1-r.z0,o=n.x0-n.wall/2;Pl(e,13.2,n.h,12.9,1.3,`x`);for(let e of[r.y0,r.y1])t.box(Tl,o,e,i,.16,.05,a+.05);for(let e of[r.z0,r.z1])t.box(Tl,o,(r.y0+r.y1)/2,e,.16,r.y1-r.y0,.05);t.box(Dl,o,r.y0+.035,i,.56,.04,a+.16);for(let e of[r.z0+.2,r.z1-.2])t.box(U,n.x0-n.wall-.1,r.y0-.08,e,.2,.2,.03);W(e,[n.x0-n.wall-.04,r.y1+.3,i],1.5,.36,-R,jl(`受付・事務室`,72)),W(e,[(n.door.x0+n.door.x1)/2,n.door.h+.28,n.z1+n.wall+.025],1,.28,0,jl(`事務室`,92)),t.oval(H,o-.12,r.y0+.07,i+.55,.045,.035,.045),t.disc(kl,o-.12,r.y0+.062,i+.55,.05,.015),t.oval(kl,o-.12,r.y0+.108,i+.55,.008),t.disc(3828364,o+.12,r.y0+.11,i+.3,.035,.1);for(let e=0;e<3;e++)t.rod([13190187,2236962,2777e3][e],[o+.12,r.y0+.1,i+.3],[o+.1+e*.03,r.y0+.25,i+.28+e*.02],.004);W(e,[o-.08,r.y0+.06,i-.3],.42,.3,-R,(e,t,n)=>{e.fillStyle=`#fbf8ee`,e.fillRect(0,0,t,n),e.fillStyle=`#23303d`,e.font=`bold 44px ${P}`,e.textAlign=`center`,e.fillText(`来校者名簿`,t/2,62);for(let n=0;n<6;n++)e.fillRect(30,104+n*42,t-60,3)},512,!0);let s=n.z1+n.wall/2;for(let e of[n.door.x0,n.door.x1])t.box(El,e,n.door.h/2,s,.06,n.door.h,.18);t.box(El,(n.door.x0+n.door.x1)/2,n.door.h,s,n.door.x1-n.door.x0+.06,.07,.18);let c=zt;t.box(B(13225161,.2),c.x,.72,c.z,c.w,.035,c.d);for(let e of[-1,1])t.box(B(10133666,.2),c.x+e*(c.w/2-.2),.35,c.z,.38,.7,c.d-.06);for(let e=0;e<3;e++)t.box(U,c.x+c.w/2-.2,.2+e*.2,c.z+c.d/2-.02,.14,.02,.02);t.box(kl,c.x-.1,1.04,c.z-.16,.56,.35,.03),t.box(V(7317199,.7),c.x-.1,1.045,c.z-.143,.52,.3,.004),t.box(kl,c.x-.1,.8,c.z-.18,.05,.14,.04),t.box(kl,c.x-.1,.745,c.z-.17,.22,.012,.16),t.box(Ol,c.x-.1,.75,c.z+.12,.42,.018,.14),t.soft(15263196,c.x+.45,.775,c.z-.1,.2,.06,.2,.02),t.soft(15263196,c.x+.39,.815,c.z-.1,.055,.04,.2,.015);for(let e=0;e<5;e++)t.box(e%2?16250090:14674158,c.x-.55,.745+e*.006,c.z+.02,.21,.005,.297,e*.06);e.shade(c.x,c.z,1,.62,.75);let{x:l,z:u}=cn;t.soft(z(3493995),l,.44,u,.46,.08,.44,.03),t.soft(z(3493995),l,.78,u-.23,.42,.46,.06,.03,0,-.08),t.rod(U,[l,.1,u],[l,.42,u],.025),t.rod(U,[l,.42,u-.15],[l,.62,u-.26],.018);for(let e=0;e<5;e++){let n=e*Math.PI*2/5;t.rod(U,[l,.1,u],[l+Math.sin(n)*.27,.06,u+Math.cos(n)*.27],.016),t.oval(kl,l+Math.sin(n)*.27,.03,u+Math.cos(n)*.27,.028)}e.shade(l,u,.4,.4,.6);let d=Bt;t.box(B(12173248,.2),d.x+d.w/2-.02,.9,d.z,.04,1.8,d.d);for(let e of[-1,1])t.box(B(11120818,.2),d.x,.9,d.z+e*(d.d/2-.015),d.w,1.8,.03);let f=N(55);for(let e=0;e<=4;e++){let n=.06+e*.43;if(t.box(B(12173248,.2),d.x,n,d.z,d.w,.03,d.d),e!==4){for(let e=d.z-d.d/2+.07;e<d.z+d.d/2-.08;e+=.075)if(f()<.84){let r=[2777e3,11680302,2911816,14266442,15328988][Math.floor(f()*5)];t.box(r,d.x-.03,n+.17,e,.26,.31,.06),t.box(Ol,d.x-.162,n+.2,e,.004,.12,.034)}}}e.shade(d.x,d.z,.5,1.1,.8),t.box(B(8161424,.3),12.2,1.6,n.z0+.04,.5,.6,.08);for(let e=0;e<12;e++){let r=12.04+e%4*.107,i=1.78-Math.floor(e/4)*.18;t.ring(H,r,i,n.z0+.092,.013,.003,0),t.box([13190187,2777e3,14266442][e%3],r,i-.055,n.z0+.09,.03,.06,.008)}t.box(Tl,13.5,1.72,n.z0+.02,1.36,.82,.03),W(e,[13.5,1.72,n.z0+.04],1.3,.76,0,(e,t,n)=>{e.fillStyle=`#f8f9f6`,e.fillRect(0,0,t,n),e.fillStyle=`#23456b`,e.font=`bold 40px ${P}`,e.fillText(`本日の予定`,26,56),e.font=`30px ${P}`,e.fillStyle=`#333`,[`体育館  バレーボール部`,`舞台    合唱コンクール練習`,`来校者の方は名簿にご記入ください`].forEach((n,r)=>e.fillText(n,34,122+r*58,t-68))})}function Vl(e){let t=e.model,n=Pt,r=n.z0,i=n.z1;for(let t=-18.5;t<3;t+=4)Pl(e,t,n.h,(r+i)/2,1.3,`x`);cl(e,[-13.3,1.72,i],Math.PI,6,1.5,1.25,.5,.1,.8),cl(e,[.75,1.72,i],Math.PI,2,1.5,1.25,.2,.55,.34),t.box(El,n.x1,n.h+.01,(r+i)/2,.14,.05,i-r),t.rod(Dl,[-16.6,.86,r+.08],[2.7,.86,r+.08],.022);for(let e=-16.2;e<2.8;e+=1.7)t.rod(U,[e,.86,r+.08],[e,.8,r],.01);[[`ろうかは
歩こう`,`#f5d35c`,`#2b3a4a`],[`文化祭`,`#d95f4b`,`#fff6e0`],[`あいさつで
つながる輪`,`#8fc3b5`,`#173a38`],[`目標
全国大会`,`#1f4d8c`,`#ffe9a8`]].forEach(([t,n,i],a)=>W(e,[-12.6+a*3.6,1.62,r+.02],.6,.85,0,(e,r,a)=>{e.fillStyle=n,e.fillRect(0,0,r,a),e.strokeStyle=i,e.lineWidth=8,e.strokeRect(20,20,r-40,a-40),e.fillStyle=i,e.textAlign=`center`,e.textBaseline=`middle`;let o=t.split(`
`);e.font=`bold ${o.length>1?78:120}px ${P}`,o.forEach((t,n)=>e.fillText(t,r/2,a*.4+(n-(o.length-1)/2)*110,r-70)),e.globalAlpha=.5,e.beginPath(),e.arc(r/2,a*.77,62,0,Math.PI*2),e.fill()})),t.disc(B(12725026,.6),2.5,.3,i-.2,.085,.46),t.oval(B(12725026,.6),2.5,.53,i-.2,.085,.06,.085),t.box(kl,2.5,.62,i-.2,.05,.06,.12),t.rod(kl,[2.56,.6,i-.2],[2.6,.3,i-.2],.012),e.shade(2.5,i-.2,.2,.2,.7);{let{x0:n,x1:i,h:a}=Vt,o=(r+Ht.z1)/2;for(let e of[n,i])t.box(U,e,a/2,o,.07,a,.38);t.box(U,(n+i)/2,a+.01,o,i-n+.07,.07,.38);let s=i-n-.06,c=B(7311236,.3);t.box(c,n-.03,a/2,Ht.z1-s/2-.03,.045,a-.04,s),t.box(Tl,n+.02,1,Ht.z1-s+.06,.05,.03,.13),W(e,[(n+i)/2,a+.33,r+.025],1.2,.34,0,jl(`舞台 入口`,92))}for(let[n,r]of[[A.men,!1],[A.women,!0]]){let a=A.z,{doorW:o,doorH:s}=A,c=r?14257044:8365001;for(let e of[-1,1])t.box(U,n+e*(o/2+.03),s/2,a-.03,.06,s+.06,.1);t.box(U,n,s+.03,a-.03,o+.12,.06,.1),t.box(B(c,.25),n,s/2,a-.03,o,s,.05),t.box(B(14674154,.7),n,1.55,a-.058,.22,.6,.01),t.box(Tl,n+o/2-.1,1,a-.075,.12,.03,.04),t.box(Tl,n,.16,a-.058,o-.06,.24,.01),W(e,[n,s+.25,a-.02],1,.26,Math.PI,jl(r?`女子トイレ`:`男子トイレ`,84,`#f7f5ee`,r?`#b02c3e`:`#1d4f90`));let l=n+A.half+.02;t.box(Ol,l,2.1,i-.2,.035,.36,.36);for(let t of[-1,1])W(e,[l+t*.02,2.1,i-.2],.33,.33,t*R,Ml(r),256)}}function Hl(e){let t=e.model,n=j,r=n.x1-.3,i=(n.x1-n.x0)/24;for(let e=0;e<24;e++)t.box(I(e%3?12618325:11894603,.3),n.x0+(e+.5)*i,n.y-.02,0,i-.004,.04,e*i+n.x0>r-.06?n.half*2:n.z*2);t.box(El,n.x1+.03,n.y-.045,0,.12,.09,n.half*2+.3);for(let e of[-1,1])t.box(El,(n.x1+r)/2+.03,(n.y+n.top)/2+.06,e*(n.half+.09),.42,n.top-n.y+.12,.2),t.box(H,n.x1+.065,(n.y+n.top)/2,e*(n.half-.005),.02,n.top-n.y,.025);t.box(El,(n.x1+r)/2+.03,n.top+.09,0,.42,.2,n.half*2+.38),t.box(H,n.x1+.065,n.top-.005,0,.02,.025,n.half*2);for(let e=0;e<6;e++){let r=-n.half+1+e*2;t.box(I(11565640),n.x1+.02,.47,r,.05,.78,1.94),t.box(El,n.x1+.05,.47,r,.02,.62,1.74);for(let e of[-1,1])t.box(kl,n.x1+.068,.62,r+e*.5,.016,.05,.22)}let a=9184307;Nl(e,a,r+.08,0,n.half*2,n.top-.62,n.top-.02,.2),t.box(H,r+.08,n.top-.64,0,.13,.07,n.half*2);for(let i of[-1,1]){Nl(e,a,r-.14,i*(n.half-.42),1.1,n.y+.02,n.top+.3,.13),t.box(H,r-.14,n.y+.07,i*(n.half-.42),.14,.06,1.12);for(let t of[-15.95,-19.3])Nl(e,2764605,t,i*6.3,1.5,n.y+.02,n.h-.1,.15)}Nl(e,3360607,n.x0+.16,0,14.6,n.y+.02,n.h-.1,.24),t.rod(U,[n.x0+.16,n.h-.08,-7.5],[n.x0+.16,n.h-.08,7.5],.025);let o=n.x0+.27;t.disc(H,o,3.2,0,.62,.02,0,R),t.disc(1783890,o+.012,3.2,0,.55,.02,0,R),W(e,[o+.026,3.2,0],.78,.78,R,(e,t,n)=>{e.clearRect(0,0,t,n),e.fillStyle=`#e8c26c`,e.font=`bold 400px "Yu Mincho",serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`学`,t/2,n/2+20)});for(let e of[-16.4,-18.6]){t.rod(kl,[e,n.h-.35,-6],[e,n.h-.35,6],.022);for(let r=-5;r<=5;r++)t.disc(kl,e,n.h-.48,r*1.05,.1,.2),t.disc(V([16769709,16765088,14149375][(r+6)%3],1.5),e,n.h-.585,r*1.05,.085,.012)}{let{x:e,z:r,w:i,d:a}=Ut;t.box(I(9067060,.4),e,n.y+.48,r,i-.1,.96,a-.1),t.box(I(10185280,.4),e,n.y+1,r,i,.06,a),t.box(El,e,n.y+.04,r,i,.08,a),t.disc(H,e+i/2-.04,n.y+.58,r,.15,.016,0,R),t.disc(kl,e+.05,n.y+1.04,r-.28,.06,.02),t.rod(kl,[e+.05,n.y+1.04,r-.28],[e-.04,n.y+1.36,r-.06],.008),t.rod(kl,[e-.04,n.y+1.36,r-.06],[e-.065,n.y+1.38,r-.02],.018),t.lathe(B(6262684,.7),e+.04,n.y+1.03,r+.42,[[.05,0],[.075,.07],[.04,.17],[.05,.2]],14);for(let i=0;i<9;i++)t.oval([15848410,16183780,14247546][i%3],e+.04+Math.sin(i*2.4)*.07,n.y+1.3+i%3*.035,r+.42+Math.cos(i*2.4)*.07,.045)}{let{x:e,z:r,w:i}=Wt,a=B(1316378,1);t.box(a,e,n.y+.62,r-.14,i,1.16,.34),t.box(a,e,n.y+1.21,r-.12,i+.05,.035,.42),t.box(a,e,n.y+.66,r+.15,i,.1,.32);for(let o of[-1,1])t.box(a,e+o*(i/2-.035),n.y+.76,r+.14,.07,.14,.3),t.box(a,e+o*(i/2-.05),n.y+.32,r+.24,.07,.6,.07);t.box(16052710,e,n.y+.722,r+.19,i-.16,.022,.15);for(let a=0;a<52;a++){let o=e-(i-.16)/2+(a+1)*((i-.16)/52);t.box(10196876,o,n.y+.7345,r+.19,.0016,.001,.15),[2,6].includes(a%7)||t.box(1513499,o,n.y+.739,r+.155,.013,.014,.085)}t.box(8003370,e,n.y+.755,r+.06,i-.16,.03,.02),t.box(a,e,n.y+.94,r+.05,.9,.02,.06),t.box(16184036,e,n.y+1.06,r+.055,.44,.24,.008,0,-.14);for(let i of[-1,0,1])t.box(H,e+i*.1,n.y+.07,r+.07,.05,.015,.12);let{x:o,z:s}=ln;t.soft(z(1776672),o,n.y+.45,s,.56,.08,.34,.03);for(let e of[-1,1])for(let r of[-1,1])t.box(a,o+e*.24,n.y+.21,s+r*.13,.04,.42,.04)}let s=Ht,c=(s.x0+s.x1)/2;for(let e=0;e<s.n;e++){let r=n.y-s.rise*(e+1),i=s.z0+(e+.5)*s.tread;t.box(I(11894603,.25),c,r/2,i,s.x1-s.x0,r,s.tread),t.box(B(4869970,.2),c,r+.003,i+s.tread/2-.03,s.x1-s.x0,.008,.05)}t.box(I(11894603,.25),c,n.y/2-.02,s.z0-.02,s.x1-s.x0,n.y-.04,.04);for(let e of[-1,1]){let r=e<0?s.x0+.08:s.x1-.08;t.rod(Dl,[r,.9,s.z0+s.n*s.tread+.2],[r,n.y+.9,s.z0-.1],.022)}Pl(e,c,n.h,10,1.2,`x`)}function Ul(){let e=new gr({sky:16775406,bounce:11774359,key:16770749,direction:[.28,.8,.55],ambient:.86,sun:.55,illuminate:Al,center:[-3,4.5],cut:`if(sceneFocus.w>.5){
      if(cameraPosition.y>4.9&&(scenePos.z>20.45||(scenePos.z>11.35&&scenePos.y>2.4)||(scenePos.x<-15.35&&scenePos.y>4.2)))discard;
      if(cameraPosition.y<4.&&scenePos.y>.1&&scenePos.y<2.&&abs(scenePos.z-17.3)<1.6&&scenePos.x>4.8){
        vec3 v=sceneFocus.xyz-cameraPosition,a=scenePos-cameraPosition;
        float t=dot(v,a)/max(.01,dot(v,v));
        if(t>0.&&t<.93&&length(a-t*v)<.75)discard;
      }
    }`});return Fl(e),Il(e),Ll(e),Rl(e),zl(e),Bl(e),Vl(e),Hl(e),e.finish()}function Wl(e){let t=[fl(e),Ul()],n=new ie;for(let e of t)n.add(e.group);return{group:n,frame(e,n){for(let r of t)r.frame?.(e,n)},dispose(){for(let e of t)e.dispose()}}}var Gl=`gym-yard`,Kl=(e,t,n,r)=>({x0:e-n/2,x1:e+n/2,z0:t-r/2,z1:t+r/2}),ql={x:-.978,y:.245,z:-.208},Jl={x0:-33.4,x1:33.4,z0:-24,z1:24},Yl={x:33.4,z0:-14,z1:0,door:-7,h:3.7,back:38,backZ0:-23,backZ1:9,eaves:9.2,ridge:12},Xl={x0:-27,x1:17,z0:-34.5,z1:-24.6,floor:3.5,floors:3,entry:{x0:-8,x1:1}},Zl={x0:1,x1:25,z0:24.6,z1:36.6,deck:1.05,water:{x0:3.4,x1:22.6,z0:26.8,z1:34.6},house:{x0:25.4,x1:32.4,h:3}},Ql={x:-33.5,z0:9,z1:15},$l={x:-2,z:2.4,half:11,lines:[10.6,9.5,8.4,7.3]},eu=[{x:-28.4,z:$l.z,face:1},{x:24.2,z:$l.z,face:-1}],tu={w:5,h:2.1,d:1.5},nu={...Kl(-2,-13.6,2.4,1.5),h:.88,steps:3,tread:.3,w:1.1},ru={xs:[8.4,10.6,12.8],z:-18.6,h:8.6,base:Kl(10.6,-18.6,6.2,1.2)},iu=Kl(-24.6,19.2,7,4.6),au={z:19.4,xs:[-18.6,-16.8,-15,-13.2],hs:[.95,1.2,1.5]},ou={x:-9.4,z:19.2,n:4,cell:.58},su={z:19.2,w:.72,low:-4.9,top:-1.6,steps0:-.7,tread:.3,n:5,h:1.5,end:.24},cu={x0:4.4,x1:8.4,z:19.3,w:.8,h:2.15},lu={x:14.4,z:20.2,w:4.4,h:2.5,d:1.5,seats:[13.4,15.4],y:.46},uu={x:-30.6,zs:[-3,-1.9,-.8,.3,1.4],r:.46,w:.22},X={x0:26,x1:32.4,z0:16,z1:21,h:2.6,wall:.16,door:{z0:17.4,z1:19.6,h:2.15}},du={...Kl(30.8,10.6,1.6,1.5),h:1.7,chimney:4.6},fu=[{x:-31.4,z:-20.6,h:5.6},{x:-31.8,z:5.2,h:5.2},{x:-31.6,z:20.8,h:5.8},{x:20.6,z:-21.6,h:5.4},{x:26.6,z:-20.4,h:6}],pu={x0:27,x1:30.6,z0:20.45,z1:21},mu={x0:31.5,x1:32.4,z0:18.6,z1:20.8},hu=Kl(31.6,17,1,.75),gu=Kl(29.6,16.45,.7,.7),_u=X.door,vu=X.wall,yu=.3,bu={x0:Jl.x0+yu,x1:Jl.x1-yu,z0:Jl.z0+yu,z1:Jl.z1-yu},xu=[{...bu,x1:X.x0-vu-yu},{...bu,z1:X.z0-vu-yu},{...bu,z0:X.z1+vu+yu},{x0:X.x0-vu-.6,x1:X.x0+.6,z0:_u.z0+.25,z1:_u.z1-.25},{x0:X.x0+yu,x1:X.x1-yu,z0:X.z0+yu,z1:X.z1-yu}],Su=.08,Cu=[...eu.flatMap(({x:e,z:t,face:n})=>{let r=e-n*tu.d;return[Kl(r,t,Su,tu.w),...[-1,1].map(n=>Kl((e+r)/2,t+n*tu.w/2,tu.d,Su))]}),ru.base,{x0:au.xs[0],x1:au.xs[au.xs.length-1],z0:au.z-.04,z1:au.z+.04},Kl(ou.x,ou.z,ou.n*ou.cell,ou.n*ou.cell),...[cu.x0,cu.x1].map(e=>Kl(e,cu.z,.1,cu.w)),...[-1,1].map(e=>Kl(lu.x+e*lu.w/2,lu.z,.1,lu.d)),{x0:uu.x-uu.w/2,x1:uu.x+uu.w/2,z0:uu.zs[0]-uu.r,z1:uu.zs[uu.zs.length-1]+uu.r},du,...fu.map(e=>Kl(e.x,e.z,.3,.3)),pu,mu,hu,gu],wu=(e,t,n)=>t>=e.x0&&t<=e.x1&&n>=e.z0&&n<=e.z1,Tu=su.steps0+su.n*su.tread;function Eu(e,t){if(wu(nu,e,t))return nu.h;let n=nu.z0-t;if(n>0&&n<nu.steps*nu.tread&&Math.abs(e-(nu.x0+nu.x1)/2)<=nu.w/2){let e=nu.h/(nu.steps+1);return nu.h-e*Math.ceil(n/nu.tread)}return Math.abs(t-su.z)<=su.w/2&&e>su.low&&e<Tu?e<su.top?su.end+(e-su.low)/(su.top-su.low)*(su.h-su.end):e<=su.steps0?su.h:su.h-su.h/(su.n+1)*Math.ceil((e-su.steps0)/su.tread):wu(Zl,e,t)?Zl.deck:0}var Du=.36;function Ou(e){$t(e,xu);for(let t of Cu)en(e,t,xu)}var ku={bound(e,t){if(!t)return Ou(e);let n=e.x-t.x,r=e.z-t.z,i=Math.min(40,Math.max(1,Math.ceil(Math.hypot(n,r)/.15))),a={x:t.x,z:t.z},o=(e,n)=>Eu(e,n)-Math.max(t.y,Eu(a.x,a.z))<=Du;for(let e=0;e<i;e++){let e=a.x+n/i,t=a.z+r/i;o(e,t)?(a.x=e,a.z=t):o(e,a.z)?a.x=e:o(a.x,t)&&(a.z=t),Ou(a)}e.x=a.x,e.z=a.z},height:Eu},Au={x:29.6,z:Yl.door,ry:-Math.PI/2,yaw:-Math.PI/2-.08,pitch:.11},ju={xs:[7.5,11.1],z:O.z1},Mu=ju.xs.map(e=>({x:e,z:ju.z-.2,r:.6,to:Gl,arrive:Au})),Nu=[{x:Yl.x-.2,z:Yl.door,r:.95,to:`gym`,arrive:{x:ju.xs[0],z:18.4,ry:Math.PI,yaw:Math.PI,pitch:.12}}],Pu=lu.seats.map(e=>({x:e,z:lu.z,y:lu.y,ry:Math.PI,kind:`swing`})),Fu={x0:-52,x1:Jl.x1,z0:Xl.z1,z1:46,y0:0,h:60,tall:!0},Iu=[{...Fu,x1:X.x0-vu},{...Fu,z1:X.z0-vu},{...Fu,z0:X.z1+vu,z1:Zl.z0},{x0:X.x0-vu-.5,x1:X.x0+.5,z0:_u.z0,z1:_u.z1,y0:0,h:_u.h},{x0:X.x0,x1:X.x1,z0:X.z0,z1:X.z1,y0:0,h:X.h}],Lu=8,Ru=1024,zu=.014,Bu=class{renderer;camera=new ne(-1,1,1,-1,1,240);target;material=new y({side:2,colorWrite:!1});at=new S;size=new S;box=new Ce;point=new f;uniforms;constructor(e,t){this.renderer=e;let n=new l(Ru,Ru,g);n.compareFunction=515,n.minFilter=n.magFilter=le,this.target=new c(Ru,Ru,{depthTexture:n,format:u}),this.camera.position.copy(t).setLength(120),this.camera.lookAt(0,0,0),this.camera.updateMatrixWorld(),this.camera.layers.set(Lu),this.uniforms={peopleMap:{value:n},peopleMatrix:{value:new h},peopleSoft:{value:new f}}}cast(e,t){let{camera:n,box:r,renderer:i}=this;r.makeEmpty();for(let e of t){e.updateWorldMatrix(!0,!1);let t=e.getWorldScale(this.size).y,i=e.getWorldPosition(this.at).applyMatrix4(n.matrixWorldInverse);r.expandByPoint(this.point.set(i.x-1.3*t,i.y-.9*t)),r.expandByPoint(this.point.set(i.x+1.3*t,i.y+2.3*t)),e.traverse(e=>{e.isMesh&&!e.userData.fakeShadow&&!e.userData.noShade&&e.layers.enable(Lu)})}r.isEmpty()&&r.set(this.point.set(-1,-1).clone(),new f(1,1)),n.left=r.min.x,n.right=r.max.x,n.bottom=r.min.y,n.top=r.max.y,n.updateProjectionMatrix(),this.uniforms.peopleMatrix.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this.uniforms.peopleSoft.value.set(zu/(n.right-n.left),zu/(n.top-n.bottom));let a=i.getRenderTarget(),o=e.overrideMaterial,s=e.background;e.overrideMaterial=this.material,e.background=null;try{i.setRenderTarget(this.target),i.render(e,n)}finally{i.setRenderTarget(a),e.overrideMaterial=o,e.background=s}}dispose(){this.target.dispose(),this.material.dispose()}},Vu=B(15854818,.25),Hu=B(10134182,.6),Uu=B(2764340,.3),Wu=lr(14077375),Gu=B(6714255,1.1),Ku=V(16766353,.95),qu=B(12600111,.45),Ju=B(3106472,.45),Yu=B(14723890,.45),Xu=B(4161624,.4),Zu=I(12158290);function Qu(e){return{sky:7166598,fog:{color:14257260,near:e?130:60,far:e?420:250},hemi:{sky:16768200,ground:9333864,intensity:1.3},sun:{color:16758400,intensity:1.45}}}var $u=e=>e<0?`(${e.toFixed(3)})`:e.toFixed(3),ed=e=>`(p.x>${$u(e.x0)}&&p.x<${$u(e.x1)}&&p.z>${$u(e.z0)}&&p.z<${$u(e.z1)})`,td=`
  // so low a sun barely lights what lies flat: a little more than that, for the dirt to glow as the eye sees it
  direct=sunTint*sunVisible*(plant?.45+.55*abs(dot(n,lightDir)):pow(diffuse,.56));
  float tall=abs(n.y)<.3?1.:0.;
  fill*=mix(1.,mix(.66,1.,smoothstep(0.,1.2,p.y)),tall);
  // the sunlit dirt lights what faces it
  addLight+=vec3(.2,.1,.045)*(1.-up)*(1.-smoothstep(1.,9.,p.y));
  bool shed=${ed({x0:X.x0-.02,x1:X.x1+.02,z0:X.z0-.02,z1:X.z1+.02})}&&p.y<${$u(X.h+.03)};
  if(shed){
    fill*=.5;
    addLight=vec3(1.,.6,.3)*(.34*halo(vec3(p.x-${$u(X.x0)},p.y-1.,p.z-${$u((X.door.z0+X.door.z1)/2)}),2.4)+.5*halo(vec3(p.x-29.2,p.y-2.4,p.z-18.5),1.5));
  }
  // the track: how far from the middle of the oval
  vec2 q=p.xz-vec2(${$u($l.x)},${$u($l.z)});
  float r=length(vec2(max(abs(q.x)-${$u($l.half)},0.),q.y));
  float soft=.008+fwidth(r)*.8;
  float across=.008+fwidth(q.x)*.8;
  float middle=length(q);
  float ring=.034+fwidth(middle)*.8;
  if(!shed&&up>.9&&abs(p.y)<.004&&abs(p.x)<33.5&&abs(p.z)<24.2){
    vec3 grit=tile(p.xz*.46,vec2(.5,0.));
    vec3 broad=tile(p.xz*.067+.31,vec2(.5,0.));
    float stones=tile(p.xz*.83,vec2(.5)).r;
    base*=mix(vec3(1.),grit*vec3(1.17,1.28,1.5)*(.56+.56*broad.r)*(.9+.5*stones),grainReady);
    // trodden paler where they run
    float lane=smoothstep(${$u($l.lines[3]-.5)},${$u($l.lines[3])},r)*(1.-smoothstep(${$u($l.lines[0])},${$u($l.lines[0]+.5)},r));
    base*=1.+.09*lane;
    // each line 5 cm of lime, worn thin here and there
    float chalk=0.;
    ${$l.lines.map(e=>`chalk=max(chalk,1.-smoothstep(.026,.026+soft,abs(r-${$u(e)})));`).join(`
    `)}
    float lanes=step(${$u($l.lines[3])},r)*step(r,${$u($l.lines[0])});
    for(int i=0;i<3;i++) chalk=max(chalk,lanes*(1.-smoothstep(.026,.026+across,abs(q.x-(-7.+float(i)*7.))))*step(0.,i==0?q.y:-q.y));
    chalk=max(chalk,.6*(1.-smoothstep(.026,ring,abs(middle-2.6))));
    chalk*=.5+.5*smoothstep(.3,.62,tile(p.xz*.21+.17,vec2(.5)).g*2.2);
    base=mix(base,vec3(.86,.83,.77),chalk*.88);
  }
  if(abs(p.y-.82)<.004&&${ed(Zl.water)}){
    // the pool's water: ripples, the sky and the sun in it
    vec3 wave=normalize(vec3(.05*sin(p.x*5.1+clock*1.3+sin(p.z*3.))+.03*sin(p.z*9.-clock*1.9),1.,.05*sin(p.z*6.3-clock*1.1+sin(p.x*2.3))));
    vec3 ray=reflect(-eye,wave);
    float lines=1.-smoothstep(.07,.12,repeatGap(p.z+wave.x*2.,1.3));
    base=mix(vec3(.05,.3,.38),vec3(.02,.08,.16),lines);
    float bright=.1+.9*pow(1.-max(0.,dot(eye,wave)),3.);
    shine=mix(vec3(.3,.26,.45),vec3(1.1,.48,.2),pow(max(0.,dot(normalize(ray.xz),normalize(lightDir.xz)))*.5+.5,3.))*bright;
    shine+=vec3(2.6,1.4,.6)*pow(max(0.,dot(ray,lightDir)),90.)*sunVisible;
  }
`;function nd(e,t){let n={value:0},r=e.kit.keep(new je({side:1,depthWrite:!1,uniforms:{sky:{value:e.light.image(new URL(new URL(`afterglow-kGGzR6_C.webp`,import.meta.url).href,``+import.meta.url).href,()=>n.value=1)},ready:n,sun:{value:t}},vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w;
      }`,fragmentShader:`
      varying vec3 direction;
      uniform sampler2D sky;
      uniform vec3 sun;
      uniform float ready;
      void main(){
        vec3 d=normalize(direction);
        float turn=atan(d.x,d.z)-atan(sun.x,sun.z);
        float a=fract(turn/6.283185+.5)*2.-1.;
        float altitude=asin(clamp(d.y,-1.,1.));
        float v=clamp(.015+altitude*.37,.006,.6);
        // the two ends of the picture meet opposite the sun
        vec3 there=textureLod(sky,vec2(.5+.494*a,v),0.).rgb;
        vec3 back=textureLod(sky,vec2(.5-.494*a,v),0.).rgb;
        vec3 color=mix(there,back,.5*smoothstep(.72,1.,abs(a)));
        vec3 plain=mix(vec3(.9,.36,.16),vec3(.16,.14,.34),smoothstep(0.,.8,altitude));
        color=mix(plain,color,ready);
        // the sun still up: lighter than the picture's dusk
        color=color*1.22+mix(vec3(.2,.09,.05),vec3(.08,.1,.2),smoothstep(.05,.7,altitude));
        float away=acos(clamp(dot(d,sun),-1.,1.));
        color+=vec3(1.,.5,.17)*(.62*exp(-away*3.4)+.8*exp(-away*13.));
        color=mix(color,vec3(2.2,1.75,1.1),1.-smoothstep(.04,.0445,away));
        float ridge=.052+.02*sin(a*9.+1.)+.011*sin(a*23.)+.005*sin(a*61.+2.);
        float hill=1.-smoothstep(ridge-.0016,ridge+.0016,altitude);
        color=mix(color,mix(vec3(.3,.15,.2),vec3(.8,.34,.16),exp(-away*1.9)),hill);
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),i=e.kit.mesh(e.kit.keep(new _e(86,48,24)),r);i.renderOrder=-1050,i.frustumCulled=!1}var rd=(e,t,n,r)=>(i,a,o)=>{i.fillStyle=n,i.fillRect(0,0,a,o),i.fillStyle=r,i.font=`bold ${t}px ${P}`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(e,a/2,o/2+t*.04)},id=(e,t,n)=>new ue([new f(-e,0),new f(e,0),new f(e,t),new f(0,n),new f(-e,t)]);function ad(e){let t=(t,n,r,i,a,o)=>{let s=e.kit.keep(new E(r-n,a-i).rotateX(-R));e.kit.mesh(s,e.kit.lambert({color:t})).position.set((n+r)/2,o,(i+a)/2)};t(14268035,Jl.x0-.1,Jl.x1+.1,Jl.z0-.7,Jl.z1+.7,0),t(9211234,-160,160,-130,130,-.06),t(7828090,-41.5,-35.2,-130,130,-.045);for(let t=-60;t<60;t+=5)e.model.box(Vu,-38.4,-.04,t,.14,.008,2.6)}function od(e){let t=e.model,{x0:n,x1:r,z0:i,z1:a,floor:o,floors:s,entry:c}=Xl,l=r-n,u=(n+r)/2,d=o*s,f=lr(15326406);t.box(f,u,d/2,(i+a)/2-.12,l,d,a-i-.24),t.box(Wu,u,d+.3,(i+a)/2,l+.5,.6,a-i+.5);let p=l/11;for(let e=0;e<=11;e++)t.box(f,n+e*p+(e?e===11?-.2:0:.2),d/2,a-.06,.4,d,.42);for(let e=0;e<s;e++){let r=e*o;t.box(Wu,u,r+o-.16,a-.02,l,.32,.5);for(let i=0;i<11;i++){let o=n+(i+.5)*p;if(!e&&o>c.x0&&o<c.x1)continue;let s=e===0&&i>7||e===2&&i===2;t.box(s?Ku:Gu,o,r+1.86,a-.2,p-.4,1.9,.06);for(let e=0;e<=4;e++)t.box(Hu,o+(e/4-.5)*(p-.44),r+1.86,a-.15,.06,1.9,.07);for(let e of[-.93,.36,.93])t.box(Hu,o,r+1.86+e,a-.15,p-.4,.06,.07);!s&&(i*5+e*3)%4<2&&t.box(z(14930876),o-p/2+.55,r+1.86,a-.185,.55,1.84,.04),e&&t.box(Hu,o,r+1.12,a+.08,p-.42,.045,.045)}}let m=(c.x0+c.x1)/2,h=c.x1-c.x0;t.box(Uu,m,1.5,a-.2,h-.6,3,.05);for(let e=0;e<=8;e++)t.box(Hu,m+(e/8-.5)*(h-.7),1.4,a-.14,.07,2.8,.08);for(let e of[.06,2.25,2.8])t.box(Hu,m,e,a-.14,h-.7,.08,.08);t.box(Ku,m,2.52,a-.165,h-.8,.42,.02),t.box(Wu,m,3.12,a+.3,h+.4,.24,1.2),t.box(Wu,m,.05,a+.3,h,.1,.6),t.disc(B(14198600,.8),m,8.9,a+.17,.72,.06,R),W(e,[m,8.9,a+.21],1.1,1.1,0,(e,t,n)=>sd(e,t,n,`#6b2433`,`#f6dfa6`)),t.box(f,r-5,d+1.8,-30.5,6,2.6,5),t.box(Wu,r-5,d+3.15,-30.5,6.4,.2,5.4),t.box(B(9412771,.3),n+7,d+2,-31,3,1.7,2.2);for(let e of[-1.2,1.2])for(let r of[-.8,.8])t.box(U,n+7+e,d+.9,-31+r,.1,.7,.1);for(let e=n;e<=r+.1;e+=2)t.box(Xu,e,d+1.15,a-.3,.06,1.2,.06);for(let e of[.85,1.25,1.7])t.box(Xu,u,d+e,a-.3,l,.045,.045);for(let e of[n+p*2+.1,r-p*2-.1])t.rod(Hu,[e,.1,a+.22],[e,d,a+.22],.05);let g=N(88);for(let[e,i]of[[n+.5,c.x0-1],[c.x1+1,r-.5]]){t.box(lr(10785147),(e+i)/2,.06,a+.35,i-e,.22,.5);for(let n=e+.3;n<i-.2;n+=.42)t.soft(lr(5075008),n,.3,a+.35,.44,.3,.4,.1,g()*3),t.oval([15233162,15910734,15854818][Math.floor(g()*3)],n+g()*.16,.49,a+.4+g()*.12,.055)}}function sd(e,t,n,r,i){e.clearRect(0,0,t,n);let a=Math.min(t,n);e.save(),e.translate(t/2,n/2),e.fillStyle=r;for(let t=0;t<5;t++)e.rotate(L/5),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(-a*.3,-a*.16,-a*.2,-a*.46,-a*.05,-a*.47),e.lineTo(0,-a*.41),e.lineTo(a*.05,-a*.47),e.bezierCurveTo(a*.2,-a*.46,a*.3,-a*.16,0,0),e.fill();e.restore(),e.fillStyle=i,e.font=`bold ${a*.36}px "Yu Mincho",serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`学`,t/2,n/2+a*.02)}function cd(e){let t=e.model,n=Yl,r=lr(14995374),i=B(5010544,.35),a=(n.backZ0+n.backZ1)/2,o=(n.backZ1-n.backZ0)/2,s=new w(id(o,n.eaves,n.ridge),{depth:22,bevelEnabled:!1});t.add(s,new h().makeTranslation(n.back,0,a).multiply(new h().makeRotationY(R)),r);let c=Math.atan2(n.ridge-n.eaves,o),l=Math.hypot(o,n.ridge-n.eaves)+.7;for(let e of[-1,1])t.box(i,n.back+10.6,(n.eaves+n.ridge)/2+.08,a+e*(o/2+.2),23.4,.22,l,0,e*c);for(let e=n.backZ0+.2;e<=n.backZ1;e+=3.16)t.box(Wu,n.back-.08,4.5,e,.24,9,.36);t.box(Wu,n.back-.06,4.15,a,.2,.3,o*2);for(let e of[-1,1])for(let r=0;r<4;r++){let i=a+e*3.16*(r+1.5);t.box(Gu,n.back-.03,6.1,i,.08,2,2.3);for(let e of[-1.15,0,1.15])t.box(Hu,n.back-.08,6.1,i+e,.09,2.06,.08);for(let e of[-1,.2,1])t.box(Hu,n.back-.08,6.1+e,i,.09,.08,2.36)}t.disc(Wu,n.back-.08,7.3,n.door,1.78,.2,0,R),t.disc(B(2504256,.5),n.back-.2,7.3,n.door,1.62,.12,0,R),vr(e,n.back-.36,7.3,n.door,1.5,-R);let u=(n.z0+n.z1)/2,d=n.z1-n.z0;t.box(r,(n.x+n.back)/2+.15,n.h/2,u,n.back-n.x-.3,n.h,d),t.box(Wu,(n.x+n.back)/2,n.h+.12,u,n.back-n.x+.5,.3,d+.5),t.box(Ku,n.x+.27,1.45,u,.04,2.8,d-1.2);let f=B(15323054,.8);for(let e=0;e<=8;e++)t.box(Hu,n.x+.16,1.5,u+(e/8-.5)*(d-1),.12,3,.09);for(let e of[.05,2.3,2.96])t.box(Hu,n.x+.16,e,u,.12,.1,d-1);for(let e of[-1,1])t.box(r,n.x+.15,n.h/2,u+e*(d/2-.25),.3,n.h,.5);t.box(r,n.x+.15,3.35,u,.3,.7,d);for(let e of[-1,1]){let r=n.door+e*.46;t.box(f,n.x+.1,1.14,r,.03,2.2,.8);for(let e of[-.42,.42])t.box(U,n.x+.08,1.14,r+e,.07,2.26,.06);for(let e of[.14,2.22])t.box(U,n.x+.08,e,r,.07,e<1?.22:.08,.86);t.rod(Hu,[n.x,.8,n.door+e*.12],[n.x,1.4,n.door+e*.12],.016);for(let r of[2.6,5])t.box(I(10120001),n.x+.235,1,n.door+e*r,.03,1.9,1.3)}t.box(Wu,n.x-.75,3.02,n.door,1.6,.22,5),t.box(Wu,n.x-.7,.006,n.door,1.5,.02,5),W(e,[n.x-1.57,3.02,n.door],.9,.2,-R,rd(`体育館`,96,`#d6cdbf`,`#33302c`),432),t.box(z(5596250),n.x-.75,.02,n.door,.9,.016,2);for(let e of[-1,1]){t.soft(lr(11035978),n.x-.4,.22,n.door+e*3.2,.5,.44,1.1,.06);for(let r of[-.28,.02,.3])t.oval(lr(5207877),n.x-.4,.56,n.door+e*3.2+r,.25,.22,.24)}e.shade(n.x,n.door,1.5,7,.6)}function ld(e){let t=e.model,n=Zl,r=n.water,i=lr(13619400),a=lr(12570572);for(let[e,o,s,c]of[[n.x0,n.x1,n.z0,r.z0],[n.x0,n.x1,r.z1,n.z1],[n.x0,r.x0,r.z0,r.z1],[r.x1,n.x1,r.z0,r.z1]])t.box(i,(e+o)/2,n.deck/2-.03,(s+c)/2,o-e,n.deck-.06,c-s),t.box(a,(e+o)/2,n.deck-.03,(s+c)/2,o-e,.06,c-s);let o=(r.x0+r.x1)/2,s=(r.z0+r.z1)/2;t.box(B(4955568,.9),o,.41,s,r.x1-r.x0,.82,r.z1-r.z0);for(let e of[r.z0,r.z1])t.box(Vu,o,n.deck+.01,e,r.x1-r.x0+.4,.05,.3);for(let e of[r.x0,r.x1])t.box(Vu,e,n.deck+.01,s,.3,.05,r.z1-r.z0);for(let e=1;e<6;e++){let n=r.z0+e*(r.z1-r.z0)/6;for(let e=0;e<24;e++)t.box(e%2?qu:Vu,r.x0+(e+.5)*(r.x1-r.x0)/24,.845,n,(r.x1-r.x0)/24,.06,.06)}for(let e=0;e<6;e++){let i=r.z0+(e+.5)*(r.z1-r.z0)/6;t.box(Vu,r.x0-.5,n.deck+.2,i,.55,.4,.5),t.box(Ju,r.x0-.5,n.deck+.42,i,.6,.04,.55)}for(let e of[r.z0-.15,r.z1+.15])for(let i of[r.x0+2,r.x1-2])for(let r of[-.24,.24])t.ring(Hu,i+r,n.deck,e,.28,.02,0,R,Math.PI);let c=(e,r)=>{let i=Math.hypot(r[0]-e[0],r[2]-e[2]);for(let i of[.1,.75,1.35])t.rod(Vu,[e[0],n.deck+i,e[2]],[r[0],n.deck+i,r[2]],.018);let a=Math.round(i/.32);for(let i=0;i<=a;i++){let o=i/a;t.box(Vu,e[0]+(r[0]-e[0])*o,n.deck+.68,e[2]+(r[2]-e[2])*o,i%6?.016:.05,1.36,i%6?.016:.05)}},[l,u,d,f]=[[n.x0+.1,0,n.z0+.1],[n.x1-.1,0,n.z0+.1],[n.x1-.1,0,n.z1-.1],[n.x0+.1,0,n.z1-.1]];c(l,u),c(d,f),c(f,l);let p=n.house,m=(p.x0+p.x1)/2;t.box(lr(14472388),m,p.h/2,30.6,p.x1-p.x0,p.h,11.2),t.box(B(6262172,.3),m,p.h+.1,30.6,p.x1-p.x0+.5,.2,11.7);for(let n of[m-1.7,m+1.7])t.box(B(n<m?7312308:13208207,.25),n,1.05,24.97,.95,2.05,.05),W(e,[n,2.4,24.97],.8,.24,Math.PI,rd(n<m?`男子更衣室`:`女子更衣室`,84,`#f4f1e8`,`#33424c`));for(let e=0;e<3;e++)t.box(Gu,m-1.2+e*1.2,2.45,24.98,.9,.4,.04);W(e,[n.x1-2.2,.62,n.z0-.02],1.5,.5,Math.PI,rd(`プール`,130,`#f4f1e8`,`#1f5a86`))}function ud(e){let t=e.model;for(let{x:n,z:r,face:i}of eu){let a=n-i*tu.d,o=n-i*.6,[s,c]=[tu.w/2,tu.h];for(let l of[-1,1]){let u=r+l*s;t.rod(Vu,[n,0,u],[n,c,u],.055),t.rod(Vu,[n,c,u],[o,c,u],.03),t.rod(Vu,[o,c,u],[a,.04,u],.03),t.rod(Vu,[n,.04,u],[a,.04,u],.03);for(let e=1;e<8;e++){let r=e/8;t.rod(Vu,[n-i*.6*r,c,u],[n-i*tu.d*r,.04,u],.005);let s=c*r;t.rod(Vu,[n,s,u],[a+(o-a)*r,s,u],.005)}e.shade(n,u,.3,.3,.6)}t.rod(Vu,[n,c,r-s],[n,c,r+s],.055),t.rod(Vu,[o,c,r-s],[o,c,r+s],.03),t.rod(Vu,[a,.04,r-s],[a,.04,r+s],.03);for(let e=1;e<20;e++){let i=r-s+e*tu.w/20;t.rod(Vu,[a,.04,i],[o,c,i],.005),t.rod(Vu,[o,c,i],[n,c,i],.005)}for(let e=1;e<9;e++){let n=e/9;t.rod(Vu,[a+(o-a)*n,c*n,r-s],[a+(o-a)*n,c*n,r+s],.005)}}t.oval(15854818,-23.4,.11,5.6,.11);for(let e=0;e<6;e++)t.oval(2303531,-23.4+Math.sin(e*2.4)*.075,.11+Math.cos(e*1.7)*.075,5.6+Math.cos(e*2.4)*.06,.034);e.shade(-23.4,5.6,.2,.2,.8)}function dd(e){let t=e.model,n=nu,r=(n.x0+n.x1)/2,i=(n.z0+n.z1)/2,a=n.x1-n.x0,o=n.z1-n.z0;t.box(B(11186868,.5),r,n.h-.04,i,a,.08,o);for(let e=0;e<9;e++)t.box(B(9410715,.4),r,n.h+.002,n.z0+.1+e*((o-.2)/8),a-.1,.008,.03);for(let e of[-1,1])for(let s of[-1,1])t.box(U,r+e*(a/2-.06),n.h/2-.04,i+s*(o/2-.06),.07,n.h-.08,.07),t.rod(U,[r+e*(a/2-.06),.1,i+s*(o/2-.06)],[r+e*(a/2-.06),n.h-.1,i-s*(o/2-.06)],.018);for(let e of[-1,1])t.rod(U,[r-a/2+.06,.1,i+e*(o/2-.06)],[r+a/2-.06,n.h-.1,i+e*(o/2-.06)],.018);let s=n.h/(n.steps+1);for(let e=0;e<n.steps;e++)t.box(B(11186868,.5),r,n.h-s*(e+1)-.025,n.z0-(e+.5)*n.tread,n.w,.05,n.tread);for(let e of[-1,1]){let i=r+e*(n.w/2+.02),a=n.z0-n.steps*n.tread-.1;t.rod(U,[i,.03,a],[i,n.h-.05,n.z0],.03),t.rod(Hu,[i,.05,a],[i,.9,a],.02),t.rod(Hu,[i,.9,a],[i,n.h+.85,n.z0],.02),t.rod(Hu,[i,n.h,n.z0+.02],[i,n.h+.85,n.z0+.02],.02)}e.shade(r,i-.3,1.7,1.6,.75);let c=ru,l=c.base;t.box(Wu,(l.x0+l.x1)/2,.14,c.z,l.x1-l.x0,.28,l.z1-l.z0),e.shade((l.x0+l.x1)/2,c.z,3.8,1.1,.65),c.xs.forEach((e,n)=>{let r=c.h+(n===1?.7:0);t.rod(Hu,[e,.2,c.z],[e,r,c.z],.065,.035),t.oval(B(14725973,.9),e,r+.08,c.z,.1),t.box(U,e,1.2,c.z+.08,.05,.22,.05);for(let n of[-1,1])t.rod(15262420,[e+n*.05,1.2,c.z+.07],[e+n*.03,r-.05,c.z+.06],.006)}),fd(e,c.xs[1],c.h+.6,c.z,(e,t,n)=>{e.fillStyle=`#fbf8f2`,e.fillRect(0,0,t,n),e.fillStyle=`#c2112f`,e.beginPath(),e.arc(t/2,n/2,n*.3,0,L),e.fill()}),fd(e,c.xs[0],c.h-.1,c.z,(e,t,n)=>{sd(e,t,n,`#f3c9d2`,`#5c1830`),e.globalCompositeOperation=`destination-over`,e.fillStyle=`#47276b`,e.fillRect(0,0,t,n),e.globalCompositeOperation=`source-over`,e.strokeStyle=`#e3bb62`,e.lineWidth=n*.05,e.strokeRect(0,0,t,n)})}function fd(e,t,n,r,i){let[a,o]=[1.95,1.3],s=W(e,[t,n-o/2,r],a,o,0,i,600);s.material.side=2;let c=e.kit.keep(new E(a,o,18,6).translate(a/2+.04,0,0));s.geometry=c;let l=c.getAttribute(`position`),u=Float32Array.from(l.array),d=e=>{for(let n=0;n<l.count;n++){let r=u[n*3]/a,i=r*6.2-e*3.1+t+u[n*3+1]*.7;l.setXYZ(n,u[n*3]*(.965-.02*Math.sin(e*.7+t)),u[n*3+1]-r*r*(.2+.1*Math.sin(e*.9+t)),Math.sin(i)*.17*Math.sqrt(r))}l.needsUpdate=!0,c.computeVertexNormals()};d(0),c.computeBoundingSphere(),c.boundingSphere.radius+=.5,e.animate(d)}function pd(e){let t=e.model,n=N(12);{let e=iu,[r,i,a,o]=[(e.x0+e.x1)/2,(e.z0+e.z1)/2,e.x1-e.x0,e.z1-e.z0];t.box(lr(15783588),r,.012,i,a,.03,o);for(let e of[-1,1])t.box(Zu,r,.06,i+e*o/2,a+.2,.14,.16),t.box(Zu,r+e*a/2,.06,i,.16,.14,o);let s=lr(14926990);for(let r=0;r<26;r++)t.oval(s,e.x0+.5+n()*(a-1),.02,e.z0+.5+n()*(o-1),.3+n()*.35,.03+n()*.04,.25+n()*.3);t.oval(s,r+1.3,.02,i-.6,.62,.42,.55),t.oval(Uu,r+1.3,.1,i-.2,.1,.1,.18),t.lathe(qu,r-.4,.04,i+.5,[[.075,0],[.11,.2],[.1,.2],[.07,.03],[0,.03]],16),t.ring(Yu,r-.4,.24,i+.5,.105,.006,0,.5,Math.PI),t.rod(Yu,[r-.9,.05,i+.1],[r-.68,.3,i+.16],.012),t.oval(Ju,r-.93,.06,i+.09,.05,.09,.015,1.2,.4)}au.xs.forEach((n,r)=>{let i=Math.max(au.hs[r-1]??0,au.hs[r]??0);t.rod(Ju,[n,0,au.z],[n,i+.07,au.z],.045),r<au.hs.length&&t.rod(B(12038568,.9),[n,au.hs[r],au.z],[au.xs[r+1],au.hs[r],au.z],.016),e.shade(n,au.z,.25,.25,.6)});{let{x:n,z:r,n:i,cell:a}=ou,o=i*a/2,s=[qu,Yu,Ju,Xu];for(let e=0;e<=i;e++)for(let c=0;c<=i;c++){let[l,u]=[e*a-o,c*a-o],d=e>0&&e<i&&c>0&&c<i,f=(d?i:i-1)*a;t.rod(s[(e+c)%4],[n+l,0,r+u],[n+l,f,r+u],.021);for(let o=1;o<=i;o++)(o!==i||d)&&(e<i&&(o<i||e<i-1)&&t.rod(s[o%4],[n+l,o*a,r+u],[n+l+a,o*a,r+u],.021),c<i&&(o<i||c<i-1)&&t.rod(s[(o+1)%4],[n+l,o*a,r+u],[n+l,o*a,r+u+a],.021))}e.shade(n,r,1.9,1.9,.5)}{let n=su,r=B(13225680,.9),i=n.top-n.low,a=Math.atan2(n.h-n.end,i),o=Math.hypot(n.h-n.end,i),[s,c]=[(n.low+n.top)/2,(n.h+n.end)/2];t.box(r,s,c-.02,n.z,o,.04,n.w,0,0,a);for(let e of[-1,1]){let r=n.z+e*(n.w/2+.025);t.box(qu,s,c+.08,r,o,.26,.05,0,0,a),t.box(qu,(n.top+n.steps0)/2,n.h+.08,r,n.steps0-n.top,.26,.05);for(let e of[n.top+.05,n.steps0-.05])t.rod(Yu,[e,0,r],[e,n.h+.75,r],.03);t.rod(Yu,[n.top+.05,n.h+.75,r],[n.steps0-.05,n.h+.75,r],.025);let i=n.steps0+n.n*n.tread;t.rod(Yu,[n.steps0-.05,n.h+.75,r],[i,.85,r],.022),t.rod(Yu,[i,0,r],[i,.85,r],.025),t.rod(U,[n.steps0,n.h-.1,r],[i,.04,r],.035),t.rod(U,[n.low+.5,0,r],[n.low+.5,n.end+.22,r],.025)}t.box(r,(n.top+n.steps0)/2,n.h-.02,n.z,n.steps0-n.top,.04,n.w);for(let e=0;e<n.n;e++)t.box(U,n.steps0+(e+.5)*n.tread,n.h-n.h/(n.n+1)*(e+1)-.02,n.z,n.tread-.02,.04,n.w);e.shade((n.top+n.steps0)/2+.5,n.z,1.7,.7,.5),e.shade(n.low+.4,n.z,.8,.6,.5)}{let e=cu;for(let n of[-1,1]){let r=e.z+n*e.w/2;t.rod(Xu,[e.x0,e.h,r],[e.x1,e.h,r],.032);for(let n of[e.x0,e.x1])t.rod(Xu,[n,0,r],[n,e.h,r],.04)}for(let n=0;n<=12;n++){let r=e.x0+(e.x1-e.x0)*n/12;t.rod(Yu,[r,e.h,e.z-e.w/2],[r,e.h,e.z+e.w/2],.018)}for(let n of[e.x0,e.x1])for(let r of[.45,.9,1.35])t.rod(Yu,[n,r,e.z-e.w/2],[n,r,e.z+e.w/2],.018)}{let n=lu;for(let r of[-1,1]){let i=n.x+r*n.w/2;for(let r of[-1,1])t.rod(Ju,[i,0,n.z+r*n.d/2],[i,n.h,n.z],.045),e.shade(i,n.z+r*n.d/2,.25,.25,.6);t.rod(Ju,[i,1,n.z-n.d*.3],[i,1,n.z+n.d*.3],.025)}t.rod(Ju,[n.x-n.w/2,n.h,n.z],[n.x+n.w/2,n.h,n.z],.05);for(let r of n.seats){t.box(Zu,r,n.y-.02,n.z,.52,.035,.2);for(let e of[-1,1])t.rod(Hu,[r+e*.25,n.y,n.z],[r+e*.25,n.h,n.z],.009);e.shade(r,n.z,.5,.4,.55)}}uu.zs.forEach((n,r)=>{t.ring([13783100,15316541,4028598,5020264,15656662][r],uu.x,.05,n,uu.r-.11,.11,0,R),e.shade(uu.x,n,.35,.55,.6)})}function md(e){let t=e.model,n=X,[r,i,a]=[n.wall,n.h,n.door],o=B(12169884,.2),s=(n.x0+n.x1)/2,c=(n.z0+n.z1)/2,l=n.x1-n.x0,u=n.z1-n.z0;t.box(lr(11906208),s,-.005,c,l+r*2,.024,u+r*2);let d=(e,i,a,s)=>{if(t.box(o,n.x0-r/2,(a+s)/2,(e+i)/2,r,s-a,i-e),a<1)for(let c=e+.15;c<i;c+=.3)t.box(o,n.x0-r-.01,(a+s)/2,c,.04,s-a,.07)};d(n.z0-r,a.z0,0,i),d(a.z1,n.z1+r,0,i),d(a.z0,a.z1,a.h,i),t.box(o,n.x1+r/2,i/2,c,r,i,u+r*2);for(let e of[-1,1]){let a=e<0?n.z0-r/2:n.z1+r/2;t.box(o,s,i/2,a,l,i,r);for(let s=n.x0+.15;s<n.x1;s+=.3)t.box(o,s,i/2,a+e*(r/2+.01),.07,i,.04)}let f=B(10112828,.15);t.box(f,s,i+.1,c,l+.9,.12,u+.9);for(let e=n.z0-.4;e<n.z1+.45;e+=.36)t.box(f,s,i+.18,e,l+.92,.06,.08);let p=B(7309958,.35),m=(a.z1-a.z0)/2+.06;t.box(U,n.x0-r-.09,a.h+.07,(a.z0+a.z1)/2,.09,.09,m*4);for(let e of[a.z0-m/2+.04,a.z1+m/2-.04]){t.box(p,n.x0-r-.09,a.h/2+.02,e,.05,a.h,m);for(let i of[-m/2+.04,m/2-.04])t.box(U,n.x0-r-.125,a.h/2+.02,e+i,.02,a.h,.06);for(let i of[.1,1.1,a.h-.06])t.box(U,n.x0-r-.125,i,e,.02,.06,m)}for(let e of[a.z0,a.z1])t.box(U,n.x0-r/2,a.h/2,e,r+.04,a.h,.05);W(e,[n.x0-r-.06,a.h+.3,(a.z0+a.z1)/2],1.3,.28,-R,rd(`体育器具庫`,92,`#f4f1e8`,`#23303d`)),t.rod(Uu,[29.2,i,18.5],[29.2,2.38,18.5],.008),t.oval(V(16768926,2.4),29.2,2.33,18.5,.05),e.gleam(29.2,2.33,18.5,.7,16758629,.4);{let n=pu,r=(n.x0+n.x1)/2,i=(n.z0+n.z1)/2;for(let e of[.12,.8,1.45])t.box(Zu,r,e,i,n.x1-n.x0,.035,n.z1-n.z0-.04);for(let e of[n.x0+.03,r,n.x1-.03])for(let r of[n.z0+.03,n.z1-.05])t.box(U,e,.95,r,.04,1.9,.04);for(let e=0;e<4;e++)for(let r=0;r<3+e%2;r++)t.lathe(e%2?qu:Yu,n.x0+.3+e*.34,.82+r*.05,i,[[.13,0],[.13,.02],[.09,.02],[.02,.3],[0,.3]],14);for(let e=0;e<6;e++)t.oval(e%2?13919786:15327180,n.x0+.25+e*.27,.26,i,.12);for(let[r,a]of[[2.1,`なわとび`],[2.9,`ビブス`]])t.box(lr(13081705),n.x0+r,1,i,.6,.36,.42),W(e,[n.x0+r,1.02,n.z0+.052],.4,.16,Math.PI,rd(a,92,`#f5eeda`,`#2b2b2b`));for(let e=0;e<9;e++)t.oval(e%2?qu:Vu,n.x0+.3+e*.32,1.52,i+e%3*.06-.06,.055);e.shade(r,i,2,.5,.7)}for(let e=0;e<4;e++){let n=mu.x0+.2+e*.17,r=(mu.z0+mu.z1)/2;for(let e of[-.45,.45])t.box(U,n,.35,r+e,.03,.7,.03),t.box(U,n-.12,.03,r+e,.34,.03,.03);for(let e=0;e<5;e++)t.box(e%2?Uu:Vu,n,.7,r+(e-2)*.2,.025,.09,.2)}{let n=hu,r=(n.x0+n.x1)/2,i=(n.z0+n.z1)/2;for(let e of[.16,.5,.82])for(let a of[-1,1])t.rod(Hu,[n.x0,e,i+a*(n.z1-n.z0)/2],[n.x1,e,i+a*(n.z1-n.z0)/2],.012),t.rod(Hu,[r+a*(n.x1-n.x0)/2,e,n.z0],[r+a*(n.x1-n.x0)/2,e,n.z1],.012);for(let e of[n.x0,n.x1])for(let r of[n.z0,n.z1])t.rod(Hu,[e,.03,r],[e,.84,r],.015);let a=N(5);for(let e=0;e<24;e++)t.oval([15854818,15319370,3962030][e%3],n.x0+.14+e%4*.24,.28+Math.floor(e/8)*.21+a()*.02,n.z0+.16+Math.floor(e/4)%2*.4,.116);e.shade(r,i,.8,.6,.7)}{let e=(gu.x0+gu.x1)/2,n=(gu.z0+gu.z1)/2;t.disc(qu,e,.04,n,.3,.08),t.rod(qu,[e,.05,n],[e,1.9,n],.025),t.lathe(Zu,e,1.85,n,[[.16,0],[.26,.42],[.24,.42],[.14,.02],[0,.02]],16);for(let e=0;e<3;e++){let n=27.1+e*.5;t.rod(Zu,[n,.08,16.5],[n+.1,1.75,16.08],.018),t.box(Zu,n,.07,16.5,.46,.1,.05)}t.ring(Uu,28.75,.26,16.18,.23,.025,0,0),t.disc(Hu,28.75,.26,16.18,.04,.08,R);for(let e=0;e<8;e++)t.rod(Hu,[28.75,.26,16.18],[28.75+Math.sin(e*.785)*.22,.26+Math.cos(e*.785)*.22,16.18],.003);t.rod(Ju,[28.75,.3,16.22],[28.75,.8,16.15],.016),t.soft(Uu,28.75,.83,16.16,.3,.07,.14,.03)}{let[e,n]=[26.55,20.35];t.box(Xu,e,.3,n,.32,.3,.36),t.box(Vu,e,.455,n,.28,.01,.32);for(let r of[-1,1])t.disc(Uu,e+r*.19,.12,n,.12,.04,0,R);t.rod(U,[e,.4,n-.16],[e,.95,n-.5],.016),t.rod(U,[e-.18,.95,n-.5],[e+.18,.95,n-.5],.018),t.oval(Vu,e,.02,n+.05,.24,.012,.3)}e.shade(s,n.z0,l*.7,.7,.6),e.shade(s,n.z1,l*.7,.7,.6),e.shade(n.x1,c,.7,u*.7,.6)}function hd(e){let t=e.model,n=du,r=(n.x0+n.x1)/2,i=(n.z0+n.z1)/2,a=n.x1-n.x0,o=N(64),s=n.h/15;for(let e=0;e<15;e++){let c=lr([9390905,10245697,8667951][Math.floor(o()*3)]);t.box(c,r,(e+.5)*s,i,a-e%2*.02,s-.012,n.z1-n.z0-e%2*.02)}t.box(lr(5982788),r,n.h/2,i,a-.05,n.h,n.z1-n.z0-.05),t.box(Wu,r,n.h+.05,i,a+.16,.12,n.z1-n.z0+.16);let c=B(4865336,.3);for(let[e,r]of[[1.05,.56],[.28,.3]])t.box(c,n.x0-.03,e,i,.07,r,.66),t.box(B(7161398,.2),n.x0-.075,e,i,.03,r-.1,.56),t.box(U,n.x0-.11,e,i-.2,.05,.04,.16);t.box(lr(3813421),n.x0-.005,1.5,i,.02,.3,.7),t.rod(B(8153695,.2),[r+.2,n.h,i],[r+.2,n.chimney,i],.17,.14);for(let e of[n.h+.2,3,4.2])t.ring(c,r+.2,e,i,.17,.02);t.lathe(c,r+.2,n.chimney+.1,i,[[.3,0],[0,.18]],14);for(let e of[.5,2.6,4.7])t.rod(c,[r+.2+Math.sin(e)*.14,n.chimney-.05,i+Math.cos(e)*.14],[r+.2+Math.sin(e)*.2,n.chimney+.13,i+Math.cos(e)*.2],.01);e.shade(r,i,1.4,1.3,.85)}function gd(e){let t=e.model,n=lr(13089192),r=Jl.x0-.15;for(let[e,i]of[[Jl.z0-1,Ql.z0-.3],[Ql.z1+.3,Jl.z1+.6]]){t.box(n,r,.55,(e+i)/2,.18,1.1,i-e),t.box(Wu,r,1.13,(e+i)/2,.26,.07,i-e);for(let n=e;n<i;n+=1.6)t.box(Xu,r,1.75,n,.05,1.3,.05);for(let n of[1.3,1.65,2,2.38])t.box(Xu,r,n,(e+i)/2,.025,.025,i-e)}let i=(e,n,r,i=!1)=>{let[a,o]=[n-e,(e+n)/2],s=(e,n,a,o,s)=>i?t.box(Xu,r,n,e,s,o,a):t.box(Xu,e,n,r,a,o,s),c=Math.max(1,Math.round(a/2));for(let t=0;t<=c;t++)s(e+t*a/c,.9,.06,1.8,.06);for(let t=e;t<=n;t+=.25)s(t,.9,.012,1.7,.012);for(let e=.1;e<1.85;e+=.28)s(o,e,a,e>1.7?.04:.012,.014)};i(Jl.x0,Zl.x0,Jl.z1+.35),i(Zl.house.x1,Jl.x1+.05,Jl.z1+.35),i(Jl.x0,Xl.x0,Jl.z0-.45),i(Xl.x1,Jl.x1+.05,Jl.z0-.45),i(Jl.z0-.45,Yl.z0,Jl.x1+.05,!0),i(Yl.z1,Jl.z1+.35,Jl.x1+.05,!0);let a=Ql.x-.12;for(let n of[Ql.z0-.35,Ql.z1+.35])t.box(lr(11901574),a,1.05,n,.7,2.1,.7),t.box(Wu,a,2.15,n,.84,.12,.84),t.oval(Ku,a,2.36,n,.15),e.shade(a,n,.8,.8,.7);let o=(Ql.z0+Ql.z1)/2,s=Ql.z1-Ql.z0;for(let e of[.14,.8,1.5])t.box(Uu,a+.1,e,o,.06,.08,s);for(let e=0;e<=40;e++)t.box(Uu,a+.1,.82,Ql.z0+e*s/40,.03,1.4,.03);t.box(U,a+.1,.02,o,.07,.05,s+2),W(e,[a+.17,1.12,o],1.3,.36,R,rd(`下校時刻を守りましょう`,60,`#f5f0e2`,`#9c2f26`),720);for(let t of fu)br(e,`summer`,t.x,0,t.z,t.h,t.z%2*.1);for(let t=0;t<6;t++)xr(e,19.4+t*2.1,0,Jl.z0-.15,.55,3);let c=[-46,-26,-6,20,42];c.forEach((e,n)=>{t.rod(lr(9275008),[-35,0,e],[-35,9.2,e],.16,.11);for(let n of[8.7,7.9])t.box(U,-35,n,e,1.7,.09,.09);if(t.box(B(8357513,.3),-34.75,6.9,e,.5,.8,.5),!n)return;let r=c[n-1];for(let[n,i]of[[-.75,8.8],[0,8.8],[.75,8.8],[-.4,6.4]]){let a=t=>[-35+n,i-.7*(1-(2*t-1)**2),r+(e-r)*t];for(let e=0;e<8;e++)t.rod(Uu,a(e/8),a((e+1)/8),.014)}});let l=N(2026),u=(n,r,i)=>{let[a,o,s]=[7+l()*3,6+l()*2,2.6+l()*.8],c=lr([14272692,13221289,14866118,12167314][Math.floor(l()*4)]),u=B([6113868,5331050,8014654][Math.floor(l()*3)],.2),d=e.kit.frame(n,0,r,i);t.add(new w(id(o/2,s,s+1.5),{depth:a,bevelEnabled:!1}).translate(0,0,-a/2),d,c);let f=Math.atan2(1.5,o/2);for(let e of[-1,1])t.add(new de(o/2/Math.cos(f)+.5,.16,a+.8).rotateZ(-e*f).translate(e*o/4+e*.16,s+.7,0),d,u);for(let e of[-a/4,a/4])t.add(new de(.06,1,1.5).translate(o/2+.02,1.5,e),d,l()<.5?Ku:Gu)};for(let e=0;e<12;e++)u(-56-e%2*9-l()*3,-56+e*10.5,l()*.1);for(let e=0;e<9;e++)u(-34+e*11,56+e%2*8,R+l()*.1);for(let[t,n,r]of[[-30,29,6],[-19,30.5,7],[-8,29.5,6.4],[-34,-33,6.5],[23,-31,7.4],[30,-33,7]])br(e,`summer`,t,0,n,r)}function _d(e){let t=new S(ql.x,ql.y,ql.z).normalize(),n=new Bu(e,t),r=new gr({sky:12035791,bounce:9267806,key:16758899,direction:[t.x,t.y,t.z],ambient:.62,sun:1.5,illuminate:td,foliage:!0,span:74,open:{renderer:e,x0:-38,x1:40,z0:-37,z1:38,h:15,people:n},cut:`if(sceneFocus.w>.5){
      if(cameraPosition.y>2.6&&scenePos.y>2.6&&scenePos.y<3.2&&scenePos.x<${$u(Yl.x-.01)}&&scenePos.x>${$u(Yl.x-1.8)}&&abs(scenePos.z-${$u(Yl.door)})<2.6)discard;
      if(cameraPosition.y>14.&&scenePos.y>${$u(X.h-.1)}&&scenePos.y<3.&&scenePos.x>${$u(X.x0-.7)}&&scenePos.x<${$u(X.x1+.7)}&&scenePos.z>${$u(X.z0-.7)}&&scenePos.z<${$u(X.z1+.7)})discard;
    }`});r.kit.keep(n),nd(r,t),ad(r),od(r),cd(r),ld(r),ud(r),dd(r),pd(r),md(r),hd(r),gd(r);let i=Xn(r.kit,Yl.x-.8,Yl.door,16770744,.034);return r.animate(e=>{i.opacity=.2+.14*(.5+.5*Math.sin(e*2.2))}),r.dust(150,[-2,1.6,1],[58,3,42],16763274,.5,.15,.02),{...r.finish(),people:(e,t)=>n.cast(e,t)}}var Z={x0:-3,x1:3,z0:-2.5,z1:2.5,h:2.6},vd={x:an.x,w:.95,h:2.05},Q={x:-1.5,w:1.05,h:2.05,doorW:.66},yd={x0:2.46,x1:3,z0:-1.5,z1:1.3},bd={men:{n:3,open:[1],basins:[-.75,.55],urinals:[-.75,.15,1.05,1.95]},women:{n:4,open:[1,3],basins:[-1.05,-.1,.85],urinals:[]}},xd=e=>Z.z0+(e+.5)*Q.w;function Sd(e){let{open:t,urinals:n}=bd[e],r=[{x0:Q.x+.3,x1:Z.x1-.3,z0:Z.z0+(n.length?.62:.3),z1:Z.z1-.3},...t.map(e=>({x0:-2,x1:-1,z0:xd(e)-.14,z1:xd(e)+.14}))];return{bound(e){$t(e,r),en(e,yd,r)},height:()=>0}}var Cd=e=>[{...Z,x0:Q.x,y0:0,tall:!0},...bd[e].open.map(e=>({x0:Z.x0,x1:Q.x+.5,z0:xd(e)-Q.w/2,z1:xd(e)+Q.w/2,y0:0,h:Z.h,tall:!0}))],wd=Cd(`men`),Td=Cd(`women`),Ed=Sd(`men`),Dd=Sd(`women`),Od=e=>[{x:vd.x,z:Z.z1-.4,r:.55,to:`gym`,arrive:sn(e)}],kd=Od(A.men),Ad=Od(A.women);function jd(e){return{sky:2303787,fog:{color:13884123,near:e?40:16,far:e?100:46},hemi:{sky:16185855,ground:9210502,intensity:1.65},sun:{color:16317183,intensity:1.05}}}var Md=B(16251126,.85),Nd=B(12831439,1);function Pd(e,t){let n=e.model;n.soft(Md,-2.87,.62,t,.2,.38,.42,.04),n.soft(Md,-2.87,.825,t,.23,.04,.45,.015),n.oval(Md,-2.5,.28,t,.29,.19,.2),n.soft(Md,-2.55,.14,t,.4,.28,.24,.05),n.disc(Md,-2.48,.42,t,.205,.035),n.box(Md,-2.66,.42,t,.2,.035,.36),n.disc(B(12175050,.9),-2.47,.4395,t,.135,.006),n.disc(B(8364204,1),-2.47,.443,t,.085,.004),n.soft(Md,-2.735,.62,t,.035,.4,.37,.015,0,0,-.12),n.rod(Nd,[-2.79,.72,t-.22],[-2.72,.71,t-.22],.012),n.rod(Nd,[-2.3,.78,t-Q.w/2+.03],[-2.3,.78,t-Q.w/2+.13],.01),n.add(new xe(.052,.052,.11,18),e.kit.m(-2.3,.75,t-Q.w/2+.1,1,1,1,0,R),16447729),n.box(16447729,-2.249,.69,t-Q.w/2+.1,.002,.13,.1),e.shade(-2.55,t,.5,.36,.6)}function Fd(e,t){let n=e===`women`,r=bd[e],i=n?14923188:10337746,a=new gr({daylight:t,room:[Z.x1,Z.z1,Z.h,.5],sky:16251647,bounce:10986911,key:16774108,direction:[.3,1,.36],ambient:.86,sun:.42,illuminate:ll+`
      addLight=vec3(.92,.96,1.)*(.34*beam(p.x-.6,1.7)*(.4+.6*up));
      addLight+=vec3(1.,.93,.76)*.3*halo(vec3(p.x-.4,p.y-2.1,p.z+2.5),1.5);
      if(p.y<.012)shine+=vec3(.9,.94,1.)*beam(p.x-.6,.34)*(.05+rim*.5);
    `}),o=a.model,{kit:s}=a,c=new wl(a),l=s.keep(new ze({map:Cl(a,n?`#c9b8b1`:`#a9b4b8`,`rgba(70,70,70,0.42)`,.2,41),shininess:50,specular:2500650}));c.slab(l,Z,0);let u=Cl(a,`#eef0ec`,`rgba(120,130,130,0.4)`,1,7);u.repeat.set(1,1);let d=e=>{let t=s.keep(u.clone());return t.repeat.set(e/.6,2.1/.6),s.lambert({map:t})},[f,p]=[d(6),d(5)],m=s.lambert({color:15855074});for(let[e,t,n]of[[null,0,2.1],[m,2.1,Z.h]])for(let r of[-1,1])c.alongX(e??f,r*Z.z1,r<0?0:Math.PI,Z.x0,Z.x1,t,n),c.alongZ(e??p,r*Z.x1,r<0?1:-1,Z.z0,Z.z1,t,n);c.slab(s.lambert({color:15000282}),Z,Z.h,!0),c.finish();for(let e of[-1,1])o.box(B(i,.6),0,2.1,e*2.485,6,.06,.03),o.box(B(i,.6),e*2.985,2.1,0,.03,.06,5);for(let e of[-1.2,1.2])o.box(Md,.6,Z.h-.03,e,.24,.06,1.3),o.box(V(16317439,1.3),.6,Z.h-.066,e,.16,.02,1.2);o.box(V(15332334,1.02),.4,2.2,-2.47,1.5,.42,.03);for(let e of[-.75,0,.75])o.box(U,.4+e,2.2,-2.45,.035,.46,.05);for(let e of[-.22,.22])o.box(U,.4,2.2+e,-2.45,1.54,.035,.05);let h=B(i,.35),g=B(11187126,.6),_=Q.x-Z.x0,v=(Q.h+.1)/2,y=Q.h-.1,b=Z.z0+r.n*Q.w,x=(e,t)=>{t>.01&&o.box(h,Q.x,v,e,.035,y,t)};for(let e=0;e<r.n;e++){let t=xd(e),n=r.open.includes(e),i=(Q.w-Q.doorW)/2;Pd(a,t),o.box(h,Z.x0+_/2,v,Z.z0+(e+1)*Q.w,_,y,.035);for(let e of[-1,1])x(t+e*(Q.w/2-i/2),i),o.box(U,Q.x,.05,t+e*(Q.w/2-.06),.03,.1,.03);let s=Q.doorW-.02;n?(o.box(B(15921126,.35),Q.x-s/2-.02,v,t+Q.doorW/2+.02,s,y-.04,.03),o.box(Nd,Q.x-s+.06,1,t+Q.doorW/2-.004,.05,.09,.02)):(o.box(B(15921126,.35),Q.x+.004,v,t,.03,y-.04,s),o.box(Nd,Q.x+.028,1.02,t-s/2+.07,.02,.1,.06),o.box(13120058,Q.x+.039,1.02,t-s/2+.07,.004,.03,.035)),a.shade(Q.x,t+Q.w/2,.2,.4,.4)}o.box(g,Q.x,Q.h+.02,(Z.z0+Z.z1)/2,.06,.05,5),o.box(h,Q.x,Q.h/2,(b+Z.z1)/2,.035,Q.h,Z.z1-b),o.box(B(15921126,.35),Q.x+.02,Q.h/2,b+.4,.012,Q.h-.14,.66),o.box(Nd,Q.x+.034,1,b+.14,.02,.1,.04),W(a,[Q.x+.03,1.55,b+.4],.4,.12,R,(e,t,n)=>{e.fillStyle=`#f4f1e8`,e.fillRect(0,0,t,n),e.fillStyle=`#3a4650`,e.font=`bold 88px ${P}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`掃除用具`,t/2,n/2+4)}),r.urinals.forEach((e,t)=>{o.soft(Md,e,.82,-2.36,.38,.86,.24,.07),o.soft(B(14147296,.9),e,.86,-2.245,.26,.6,.03,.014),o.soft(Md,e,.47,-2.27,.38,.17,.4,.07),o.oval(B(12832209,.9),e,.55,-2.2,.13,.015,.11),o.disc(Nd,e,.565,-2.2,.028,.006),o.rod(Nd,[e,1.24,-2.42],[e,1.42,-2.46],.014),o.box(Nd,e,1.46,-2.48,.12,.12,.03),o.box(2238508,e,1.46,-2.462,.04,.025,.004),t<r.urinals.length-1&&o.soft(h,e+.45,1,-2.3,.025,.72,.4,.01),a.shade(e,-2.28,.3,.36,.6)});let S=(yd.z0+yd.z1)/2,C=yd.z1-yd.z0;o.box(B(n?15326418:14277850,.6),2.73,.8,S,.54,.06,C),o.box(B(i,.3),2.5,.69,S,.03,.18,C);for(let e of[-1,1])o.box(B(i,.3),2.74,.39,S+e*(C-.03)/2,.5,.78,.03);a.shade(2.72,S,.5,C*.62,.8);for(let e of r.basins)o.oval(Md,2.7,.826,e,.2,.03,.25),o.oval(B(13226966,1),2.69,.845,e,.165,.014,.21),o.disc(Nd,2.69,.86,e,.022,.004),o.rod(Nd,[2.91,.83,e],[2.91,1.03,e],.016),o.rod(Nd,[2.91,1.03,e],[2.77,1,e],.013),o.box(Nd,2.91,1.055,e,.03,.02,.09),o.soft(Md,2.93,.9,e+.3,.07,.15,.07,.015),o.rod(Nd,[2.93,.97,e+.3],[2.87,.99,e+.3],.007),o.box(Nd,2.985,1.53,e,.02,.84,.72),W(a,[2.972,1.53,e],.68,.8,-R,(e,t,n)=>{let r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,`#dfeaee`),r.addColorStop(.45,`#b4c8d0`),r.addColorStop(.55,`#cfdde2`),r.addColorStop(1,`#93abb5`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`rgba(255,255,255,0.28)`;for(let[t,r]of[[90,70],[200,24]])e.beginPath(),e.moveTo(t+190,0),e.lineTo(t+190+r,0),e.lineTo(t-80+r,n),e.lineTo(t-80,n),e.fill()});o.soft(Md,2.9,1.3,1.7,.16,.3,.28,.03),o.box(16645108,2.86,1.12,1.7,.07,.09,.2),o.lathe(B(9411230,.5),2.78,0,1.75,[[.12,0],[.16,.48],[.15,.48],[.11,.03]],20),a.shade(2.78,1.75,.25,.25,.7),W(a,[.1,1.62,2.48],.52,.36,Math.PI,(e,t,r)=>{e.fillStyle=n?`#fbe9e7`:`#e3eff7`,e.fillRect(0,0,t,r),e.fillStyle=`#30455a`,e.textAlign=`center`,e.font=`bold 46px ${P}`,e.fillText(`いつもきれいに`,t/2,r*.42),e.fillText(`使ってくれてありがとう`,t/2,r*.66,t-40)}),o.box(U,-.75,1.75,2.488,.4,.4,.015),W(a,[-.75,1.75,2.478],.36,.36,Math.PI,Ml(n),256);let w=s.lambert({map:s.keep(Wn(256,80,`#f4f1e8`,(e,t,n)=>{e.fillStyle=`#23303d`,e.font=`bold 36px ${P}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`廊下`,t/2,n/2),e.strokeStyle=`#23303d`,e.lineWidth=4,e.strokeRect(3,3,t-6,n-6)}))});Zn(s,s.frame(vd.x,0,Z.z1,Math.PI),vd.w,vd.h,{frame:s.lambert({color:6055020}),leaf:s.lambert({color:i}),knob:s.lambert({color:13225682}),sign:w});let ee=Xn(s,vd.x,Z.z1-.6,16770744);return a.animate(e=>{ee.opacity=.18+.14*(.5+.5*Math.sin(e*2.2))}),a.finish()}var Id=e=>Fd(`men`,e),Ld=e=>Fd(`women`,e),Rd=new Set,zd=`onsen`,Bd=`sauna`,Vd=.6,Hd={x0:-13.3,x1:13.3,z0:-12.4,z1:11.6},Ud={x0:-13.6,z0:-12.8,s:.8,nx:34,nz:31},$={x0:-6.4,x1:6.4,z0:-12.8,z1:-5.6},Wd=.52,Gd=.12,Kd={x0:7.2,x1:12.8,z0:-6.4,z1:-1.6},qd={x0:-5.6,x1:3.2,z0:-4,z1:-1.6,floor:.48},Jd=[{x:-11.6,z:-4.4},{x:-9.6,z:-4.4},{x:-7.6,z:-4.4}],Yd=.55,Xd=1.05,Zd={x:.389,z:.228},Qd={x0:8,x1:13.2,z0:-12.6,z1:-8.4,h:3},$d={x:9.3,w:.9,h:2},ef=[-12.7,-11.6,-10.5,-9.4,-8.3,-7.2],tf=-10.4,nf=1.02,rf={x0:-4,x1:4,z0:-3,z1:3,h:3.2},af=[{z:.9,y:.42},{z:1.6,y:.84},{z:2.3,y:1.26}],of={x:3.1,z:-2.15,w:.72,d:.72,h:.85},sf={x0:2.5,x1:4,z0:-3,z1:-1.55},cf={z:-1.7,w:.85,h:2},lf={x:-1.55,y:1.5,z:rf.z0+.06},uf={x:1.55,y:1.95,w:1.3,h:.74},df=[`UCuTAXTexrhetbOe3zgskJBQ`,`UC6AG81pAkf6Lbi_1VC5NmPA`,`UCGCZAYq5Xxojl_tSXcVJhiQ`,`UCNsidkYpIAQ4QaufptQBPHQ`],ff=.6,pf=`world:sauna-tv`,mf=.22,hf=(e,t,n)=>Math.min(n,Math.max(t,e)),gf=(e,t,n,r=0)=>e>n.x0-r&&e<n.x1+r&&t>n.z0-r&&t<n.z1+r;function _f(e,t){let n=t.x0-mf,r=t.x1+mf,i=t.z0-mf,a=t.z1+mf;if(e.x<=n||e.x>=r||e.z<=i||e.z>=a)return;let o=[e.x-n,r-e.x,e.z-i,a-e.z],s=o.indexOf(Math.min(...o));s===0?e.x=n:s===1?e.x=r:e.z=s===2?i:a}var vf={bound(e){e.x=hf(e.x,Hd.x0,Hd.x1),e.z=hf(e.z,Hd.z0,Hd.z1),_f(e,Qd);for(let t of Jd){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r),a=.89;if(i<a){let o=i>1e-6?a/i:0;e.x=t.x+(i>1e-6?n*o:a),e.z=t.z+r*o}}},height(e,t){return gf(e,t,$)||gf(e,t,Kd)?0:gf(e,t,qd)?qd.floor:Vd}};function yf(e){let t=0;for(let n of af)e>=n.z&&(t=n.y);return t}var bf={bound(e){e.x=hf(e.x,rf.x0+.3,rf.x1-.3),e.z=hf(e.z,rf.z0+.3,rf.z1-.25),_f(e,sf)},height:(e,t)=>yf(t)},xf={x:0,z:8.5,ry:Math.PI,yaw:Math.PI,pitch:.16},Sf={x:rf.x0+2.92,z:cf.z+.56,ry:1.18,yaw:1.18,pitch:.105},Cf=[{x:$d.x,z:Qd.z1+.4,r:.55,to:Bd,arrive:Sf}],wf=[{x:rf.x0+.4,z:cf.z,r:.55,to:zd,arrive:{x:$d.x,z:Qd.z1+1.3,ry:0,yaw:0}}],Tf=[...[-4.5,-2.7,-.9,.9,2.7,4.5].map(e=>({x:e,z:$.z1-.45,y:Gd,ry:Math.PI,kind:`bath`})),...[-8.4,-10.4].flatMap(e=>[{x:$.x0+.45,z:e,y:Gd,ry:Math.PI/2,kind:`bath`},{x:$.x1-.45,z:e,y:Gd,ry:-Math.PI/2,kind:`bath`}]),...[8.5,10,11.5].map(e=>({x:e,z:Kd.z1-.45,y:Gd,ry:Math.PI,kind:`bath`})),...[9.2,10.8].map(e=>({x:e,z:Kd.z0+.45,y:Gd,ry:0,kind:`bath`})),...Jd.map(e=>({x:e.x,z:e.z,y:.5,ry:Math.PI,kind:`pot`})),...[-4.4,-2.2,0,2.2].map(e=>({x:e,z:-2.75,y:qd.floor,ry:Math.PI,kind:`nerayu`})),...ef.map(e=>({x:e,z:tf,y:nf,ry:Math.PI,kind:`lounger`}))],Ef=af.flatMap(e=>[-3.1,-1.9,-.7,.5,1.7,2.9].map(t=>({x:t,z:e.z+.3,y:e.y,ry:Math.PI,kind:`bench`}))),Df=[{x:sf.x0-.35,z:-1.75,r:.9,ry:Math.atan2(of.x-(sf.x0-.35),of.z+1.75),act:`loyly`,label:`ロウリュする（ストーブの石に水をかける）`},{x:-.6,z:.05,r:.75,ry:0,act:`neppa`,label:`熱波師になる（タオルであおぐ）`},{x:.95,z:-2.5,r:.5,ry:Math.PI,act:`tv`,label:`テレビに YouTube を流す・消す`,onLabel:`テレビをつける・YouTube を流す`,screen:pf}],Of=[{name:`ゆずの湯`,color:15779130,good:`冷え性・肌荒れに`},{name:`ラベンダーの湯`,color:10125014,good:`ぐっすり安眠・リラックス`},{name:`にごり湯`,color:15131606,good:`美肌・疲労回復`},{name:`ローズの湯`,color:14709132,good:`美肌・気分すっきり`},{name:`緑茶の湯`,color:7975008,good:`リフレッシュ・さっぱり`},{name:`海の湯`,color:4167896,good:`疲労回復・ぽかぽか保温`},{name:`しょうがの湯`,color:14916148,good:`体の芯からぽかぽか`}];function kf(e){return Of[(Math.floor(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5)%Of.length+Of.length)%Of.length]}var Af=0;function jf(){Af++}var Mf=()=>Af;function Nf(e){return{sky:2831186,fog:{color:9080750,near:e?120:70,far:e?700:520},hemi:{sky:14212340,ground:6968904,intensity:1.45},sun:{color:16765088,intensity:1.15}}}function Pf(e){return{sky:1971728,fog:{color:6967872,near:e?40:14,far:e?100:40},hemi:{sky:16767144,ground:6964264,intensity:1.35},sun:{color:16763024,intensity:.95}}}function Ff(e,t,n,r,i,a){let[o,s]=Ln(e,t),c=N(a),l=Math.ceil((i?t:e)/n);for(let a=0;a<l;a++){let o=.88+c()*.2;s.fillStyle=`rgb(${Math.round(r[0]*o)},${Math.round(r[1]*o)},${Math.round(r[2]*o)})`,i?s.fillRect(0,a*n,e,n):s.fillRect(a*n,0,n,t),s.strokeStyle=`rgba(70,40,15,0.12)`,s.lineWidth=1;for(let r=0;r<3;r++){s.beginPath();let r=a*n+c()*n;i?(s.moveTo(0,r),s.bezierCurveTo(e*.3,r+2,e*.6,r-2,e,r+1)):(s.moveTo(r,0),s.bezierCurveTo(r+2,t*.3,r-2,t*.6,r+1,t)),s.stroke()}s.fillStyle=`rgba(50,28,10,0.45)`,i?s.fillRect(0,a*n,e,1.5):s.fillRect(a*n,0,1.5,t)}return Rn(o)}function If(){let[e,t]=Ln(64,64),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.4,`rgba(255,255,255,0.55)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),Rn(e)}function Lf(e,t){let[n,r]=Ln(128,128);r.fillStyle=e,r.fillRect(0,0,128,128);let i=N(t);for(let e=0;e<1400;e++)r.fillStyle=i()>.5?`rgba(255,255,255,0.07)`:`rgba(0,0,0,0.1)`,r.fillRect(i()*128,i()*128,1+i()*2,1+i()*2);return Rn(n)}function Rf(e,t,n,r){let i=e.createLinearGradient(0,0,0,n);i.addColorStop(0,`#d9b98a`),i.addColorStop(1,`#c49b68`),e.fillStyle=i,e.fillRect(0,0,t,n),e.strokeStyle=`#6b4a2c`,e.lineWidth=10,e.strokeRect(5,5,t-10,n-10),e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#3a2412`,e.font=`bold 34px ${P}`,e.fillText(`本日の湯`,t/2,52),e.fillStyle=`#${r.color.toString(16).padStart(6,`0`)}`,e.beginPath(),e.ellipse(t/2,128,t*.4,46,0,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(60,36,18,0.6)`,e.lineWidth=3,e.stroke(),e.fillStyle=`#2a170a`,e.font=`bold 50px ${P}`,e.fillText(r.name,t/2,130),e.font=`bold 26px ${P}`,e.fillStyle=`#3a2412`,e.fillText(`効能`,t/2,200),e.font=`26px ${P}`,e.fillText(r.good,t/2,236),e.font=`20px ${P}`,e.fillStyle=`#5a3a20`,e.fillText(`※ お湯は毎日かわります`,t/2,282)}function zf(e,t,n,r){if(!r.length)return null;let i=new se(t,n,r.length);return r.forEach((e,t)=>{i.setMatrixAt(t,e.m),e.c&&i.setColorAt(t,e.c)}),i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),i.computeBoundingSphere(),e.keep(i),e.group.add(i),i}function Bf(e,t,n,r){let i=e.keep(new E(t.x1-t.x0,t.z1-t.z0));i.rotateX(-Math.PI/2);let a=e.mesh(i,r);return a.position.set((t.x0+t.x1)/2,n,(t.z0+t.z1)/2),a.renderOrder=2,a}var Vf=class{points;pos;seeds;t=0;areas;constructor(e,t,n,r){this.areas=t,this.pos=new Float32Array(n*3),this.seeds=new Float32Array(n*4);let i=N(5);for(let e=0;e<n;e++)for(let t=0;t<4;t++)this.seeds[e*4+t]=i();let a=e.keep(new De);a.setAttribute(`position`,new pe(this.pos,3));let o=e.keep(new ke({map:r,color:16777215,size:1.4,transparent:!0,opacity:.16,depthWrite:!1,sizeAttenuation:!0}));this.points=new Te(a,o),this.points.frustumCulled=!1,e.group.add(this.points),this.frame(0)}frame(e){this.t+=e;let t=this.pos.length/3;for(let e=0;e<t;e++){let t=this.seeds.subarray(e*4,e*4+4),n=this.areas[e%this.areas.length],r=5+t[3]*3,i=(this.t+t[2]*r)%r/r;this.pos[e*3]=n.x0+(n.x1-n.x0)*t[0]+Math.sin(this.t*.4+t[1]*9)*.3*i,this.pos[e*3+1]=n.y+i*1.6,this.pos[e*3+2]=n.z0+(n.z1-n.z0)*t[1]+i*.4}this.points.geometry.getAttribute(`position`).needsUpdate=!0}};function Hf(t){let n=new Yn,r=n.keep(If()),a=n.keep(new de(1,1,1)),o=n.lambert({map:n.keep(Lf(`#9a948a`,3))}),s=[],c=N(23);for(let e=0;e<Ud.nx;e++)for(let t=0;t<Ud.nz;t++){let r=Ud.x0+(e+.5)*Ud.s,i=Ud.z0+(t+.5)*Ud.s;if(gf(r,i,$)||gf(r,i,Kd)||gf(r,i,qd)||Jd.some(e=>Math.hypot(r-e.x,i-e.z)<.9))continue;let a=.82+c()*.3;s.push({m:n.m(r,Vd/2,i,Ud.s-.025,Vd,Ud.s-.025),c:new C(a,a*.98,a*.94)})}zf(n,a,o,s);let l=n.keep(new E(Ud.nx*Ud.s,Ud.nz*Ud.s));l.rotateX(-Math.PI/2),n.mesh(l,n.lambert({color:3025704})).position.set(Ud.x0+Ud.nx*Ud.s/2,-.02,Ud.z0+Ud.nz*Ud.s/2);let u=n.lambert({map:n.keep(Lf(`#4c4a48`,9))});for(let e of[$,Kd,qd]){let t=n.keep(new E(e.x1-e.x0,e.z1-e.z0));t.rotateX(-Math.PI/2),n.mesh(t,u).position.set((e.x0+e.x1)/2,e===qd?qd.floor:.002,(e.z0+e.z1)/2)}let d=t(new C(5679270),.68);Bf(n,{...$,z0:$.z0+.05},Wd,d);let f=kf(new Date),p=new C(f.color);Bf(n,Kd,Wd,t(p,.86)),Bf(n,qd,qd.floor+.07,t(new C(10275008),.5));let m=n.lambert({color:6973024});n.add(m,n.m(0,Gd/2,$.z1-.35,$.x1-$.x0,Gd,.7));for(let e of[$.x0+.35,$.x1-.35])n.add(m,n.m(e,Gd/2,($.z0+$.z1)/2,.7,Gd,$.z1-$.z0));for(let e of[Kd.z0+.35,Kd.z1-.35])n.add(m,n.m((Kd.x0+Kd.x1)/2,Gd/2,e,Kd.x1-Kd.x0,Gd,.7));let h=n.lambert({color:2895412});n.add(h,n.m(0,.49,$.z0+.03,$.x1-$.x0,.06,.06)),n.add(h,n.m(0,Vd/2-.3,$.z0-.25,$.x1-$.x0+.4,Vd,.5));let g=n.keep(new E($.x1-$.x0,.62)),_=n.keep(new ze({color:11064528,transparent:!0,opacity:.4,shininess:90,depthWrite:!1,side:2})),v=n.mesh(g,_);v.position.set(0,.21000000000000002,$.z0-.005),v.renderOrder=2;let y=n.keep(new x(.5,0)),b=n.lambert({color:9077882}),S=[],w=(e,t,r)=>{let i=(r===`x`?.75:.5)+c()*.2,a=(r===`z`?.75:.5)+c()*.2,o=.8+c()*.35;S.push({m:n.m(e,.48+c()*.05,t,i,.42,a,c()*6,c()*.2,c()*.2),c:new C(o,o*.97,o*.92)})};for(let e=$.x0+.2;e<$.x1;e+=.62)w(e,$.z1+.2,`x`);for(let e=$.z0+.3;e<$.z1;e+=.62)w($.x0-.2,e,`z`),w($.x1+.2,e,`z`);zf(n,y,b,S);let ee=n.lambert({map:n.keep(Ff(64,256,16,[214,178,128],!1,4))});for(let e of[Kd.z0+.1,Kd.z1-.1])n.add(ee,n.m((Kd.x0+Kd.x1)/2,.63,e,Kd.x1-Kd.x0,.12,.22));for(let e of[Kd.x0+.1,Kd.x1-.1])n.add(ee,n.m(e,.63,(Kd.z0+Kd.z1)/2,.22,.12,Kd.z1-Kd.z0));for(let e of[qd.z0+.06,qd.z1-.06])n.add(ee,n.m((qd.x0+qd.x1)/2,.62,e,qd.x1-qd.x0,.08,.12));for(let e of[qd.x0+.06,qd.x1-.06])n.add(ee,n.m(e,.62,(qd.z0+qd.z1)/2,.12,.08,qd.z1-qd.z0));for(let e of[-4.4,-2.2,0,2.2])n.add(ee,n.m(e,qd.floor+.06,qd.z1-.38,.5,.12,.26,0,-.35)),e>-4&&n.add(ee,n.m(e-1.1,qd.floor+.05,(qd.z0+qd.z1)/2,.06,.1,qd.z1-qd.z0-.3));let T=n.keep(new xe(.63,.53,1.07,28,1,!0)),te=n.keep(new ze({color:6962986,shininess:60,specular:4469538,side:2})),ne=n.keep(new i(.6000000000000001,.06,8,28));ne.rotateX(Math.PI/2);let re=new ue,ie=Jd[0].x-1.2,oe=$.x0,se=-$.z1,ce=se-3*Ud.s;re.moveTo(ie,ce).lineTo(ie,se).lineTo(oe,se).lineTo(oe,ce).closePath();for(let{x:e,z:t}of Jd){let n=new ae;n.absarc(e,-t,Yd,0,2*Math.PI,!1),re.holes.push(n)}let le=n.mesh(n.keep(new we(re,14)),o);le.rotation.x=-Math.PI/2,le.position.y=.594;let fe=n.keep(new e(.5750000000000001,.966,28));fe.rotateX(-Math.PI/2);let pe=n.lambert({color:8025194}),me=n.keep(new Le(Yd,28));me.rotateX(-Math.PI/2);let he=t(new C(8829357),.7);for(let e of Jd){n.mesh(T,te).position.set(e.x,(1.65-.62)/2,e.z),n.mesh(ne,te).position.set(e.x,Xd,e.z),n.mesh(fe,pe).position.set(e.x,.604,e.z);let t=n.mesh(me,he);t.position.set(e.x,.99,e.z),t.renderOrder=2}let ge=n.lambert({color:2895667}),_e=n.lambert({color:5991032}),ve=n.lambert({color:15262420}),ye=(e,t,r,i,a,o,s,c=.04)=>{let[l,u]=a,d=u<0?[u,-l]:[-u,l],f=i[0]+l*o*.5+d[0]*s,p=i[1]+u*o*.5+d[1]*s;n.add(e,n.m(0,f,p,r,c,o,0,Math.atan2(-l,u)),t)},be=.95,Se=[Math.cos(be),-Math.sin(be)],Ce=[.37,.93],Te=[-.15,.99],Ee=[.11,0],De=[Ee[0]+Ce[0]*.45,Ee[1]+Ce[1]*.45];for(let e of ef){let t=n.frame(e,nf,tf,Math.PI);ye(_e,t,.56,Ee,Se,.95,.12),ye(_e,t,.56,Ee,Ce,.47,.12),ye(_e,t,.5,De,Te,.5,.11),ye(ve,t,.34,[Ee[0]+Se[0]*.66,Ee[1]+Se[1]*.66],Se,.22,.04,.09);for(let e of[-.31,.31]){let r=t.clone().multiply(n.m(e,0,0,1,1,1));ye(ge,r,.035,Ee,Se,.9,.12,.035),ye(ge,r,.035,Ee,Ce,.47,.12,.035),ye(ge,r,.035,De,Te,.5,.11,.035);for(let[r,i]of[[-.35,.3],[.45,-.3]])n.add(ge,n.m(e,-.42000000000000004/2,r,.04,.47000000000000003,.04,0,i),t)}}let Oe=n.lambert({color:5913638}),ke=n.lambert({color:3816e3}),Ae=n.lambert({map:n.keep(Ff(256,64,10,[176,168,112],!1,8))});for(let e of[Ud.x0+.05,Ud.x0+Ud.nx*Ud.s-.05])n.add(Ae,n.m(e,1.7000000000000002,-.4,.08,2.2,24.4));let je=n.lambert({map:n.keep(Ff(512,128,14,[120,86,58],!1,12))});n.add(je,n.m(0,2.6,12.05,27.2,4,.2)),n.add(ke,n.m(0,4.699999999999999,11.6,27.6,.12,1.4,0,-.25));let Me=n.mesh(n.keep(new E(1.8,1)),n.lambert({map:n.keep(Wn(256,144,`#2d3e6a`,(e,t,n)=>{e.fillStyle=`rgba(0,0,0,0.25)`;for(let r of[t/3,t*2/3])e.fillRect(r-1,20,2,n);e.fillStyle=`#f4efe2`,e.font=`bold 84px ${P}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`ゆ`,t/2,n/2+8)})),side:2}));Me.position.set(0,2.5,11.9),Me.rotation.y=Math.PI,n.add(Oe,n.m(0,1.85,11.93,2.2,2.5,.05));let Ne=n.keep(new ze({color:13624558,transparent:!0,opacity:.18,shininess:100,depthWrite:!1}));for(let[e,t]of[[Ud.x0,$.x0-.5],[$.x1+.5,Qd.x0]])n.add(Ne,n.m((e+t)/2,1.1,Hd.z0-.15,t-e,1,.03)),n.add(ge,n.m((e+t)/2,1.6,Hd.z0-.15,t-e,.04,.05));let Pe=n.lambert({map:n.keep(Ff(256,256,22,[150,104,64],!0,6))}),Fe=(Qd.x0+Qd.x1)/2,Ie=(Qd.z0+Qd.z1)/2;n.add(Pe,n.m(Fe,Vd+Qd.h/2,Ie,Qd.x1-Qd.x0,Qd.h,Qd.z1-Qd.z0)),n.add(ke,n.m(Fe,Vd+Qd.h+.25,Ie+.15,Qd.x1-Qd.x0+.6,.14,Qd.z1-Qd.z0+.9,0,-.1)),n.add(ge,n.m(Qd.x1-1,Vd+Qd.h+.8,Ie-.6,.25,1.2,.25));let Re=n.lambert({map:n.keep(Wn(256,80,`#3a2414`,(e,t,n)=>{e.fillStyle=`#f2dcb4`,e.font=`bold 40px ${P}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`サウナ`,t/2,n/2+2),e.strokeStyle=`#c9a070`,e.lineWidth=4,e.strokeRect(4,4,t-8,n-8)}))});Zn(n,n.frame($d.x,Vd,Qd.z1+.005,0),$d.w,$d.h,{frame:Oe,leaf:n.lambert({color:9067060}),knob:n.lambert({color:14207136}),sign:Re});let Be=Xn(n,$d.x,Qd.z1+.6,16767136);n.group.children[n.group.children.length-1].position.y=.606;let Ve=n.keep(Rn(Ln(384,300)[0])),He=e=>{let t=Ve.image;Rf(t.getContext(`2d`),t.width,t.height,e),Ve.needsUpdate=!0};He(f);let Ue=n.mesh(n.keep(new E(1.5,1.17)),n.lambert({map:Ve}));Ue.position.set(Kd.x0-.15,2.05,Kd.z1+.35),Ue.rotation.y=-.5;for(let e of[-.66,.66]){let t=Ue.position.x+Math.cos(-.5)*e,r=Ue.position.z-Math.sin(-.5)*e;n.add(Oe,n.m(t,1.6,r-.04,.08,2,.08))}let We=(e,t,r,i)=>{let a=n.mesh(n.keep(new E(1,.34)),n.lambert({map:n.keep(Wn(240,80,`#e8d6b4`,(t,n,r)=>{t.fillStyle=`#3a2412`,t.font=`bold 38px ${P}`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,n/2,r/2+2)}))}));a.position.set(t,1.5499999999999998,r),a.rotation.y=i,n.add(Oe,n.m(t,1,r-Math.cos(i)*.03,.06,.8,.06))};We(`露天風呂`,-6.9,-4.6,0),We(`寝湯`,3.7,-1.2,0),We(`壺湯`,-6.9,-3,0);let Ge=new Vf(n,[{...$,z0:$.z0+.4,y:Wd},{...Kd,y:Wd},...Jd.map(e=>({x0:e.x-.3,x1:e.x+.3,z0:e.z-.3,z1:e.z+.3,y:.99}))],90,r),Ke=new Vf(n,[{x0:Qd.x1-1.05,x1:Qd.x1-.95,z0:Ie-.65,z1:Ie-.55,y:Vd+Qd.h+1.4}],14,r);Ke.points.material.opacity=.12,n.finish();let qe=0,Je=0,Ye=f;return{group:n.group,frame(e){if(qe+=e,Be.opacity=.18+.14*(.5+.5*Math.sin(qe*2.2)),Ge.frame(e),Ke.frame(e),Je+=e,Je>20){Je=0;let e=kf(new Date);e!==Ye&&(Ye=e,He(e),p.setHex(e.color))}},dispose:()=>n.dispose()}}var Uf=class{points;n;pos;vel;age;alpha;next=0;constructor(e,t){this.n=t,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.age=new Float32Array(t).fill(99),this.alpha=new Float32Array(t);let n=e.keep(new De);n.setAttribute(`position`,new pe(this.pos,3)),n.setAttribute(`alpha`,new pe(this.alpha,1));let r=e.keep(new je({uniforms:{map:{value:e.keep(If())},scale:{value:420}},vertexShader:`attribute float alpha; varying float vA; uniform float scale;
          void main() { vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = scale * (0.5 + (1.0 - alpha) * 1.6) / -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map; varying float vA;
          void main() { vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vec3(0.97, 0.95, 0.93), t.a * vA * 0.55); }`,transparent:!0,depthWrite:!1}));this.points=new Te(n,r),this.points.frustumCulled=!1,e.group.add(this.points)}burst(){for(let e=0;e<46;e++){let t=this.next;this.next=(this.next+1)%this.n,this.pos.set([of.x+(Math.random()-.5)*.4,of.h+.15,of.z+(Math.random()-.5)*.4],t*3),this.vel.set([(Math.random()-.7)*.5,1.6+Math.random()*1.4,(Math.random()-.2)*.5],t*3),this.age[t]=-e*.03}}frame(e){for(let t=0;t<this.n;t++){this.age[t]+=e;let n=this.age[t];if(n<0||n>8){this.alpha[t]=0;continue}let r=t*3;this.pos[r+1]>rf.h-.35&&(this.vel[r+1]*=.5,this.vel[r]-=.25*e,this.vel[r+2]+=.35*e);let i=Math.exp(-e*.6);for(let t=0;t<3;t++)this.vel[r+t]*=i,this.pos[r+t]+=this.vel[r+t]*e;this.pos[r]=hf(this.pos[r],rf.x0+.2,rf.x1-.2),this.pos[r+1]=Math.min(this.pos[r+1],rf.h-.2),this.pos[r+2]=hf(this.pos[r+2],rf.z0+.2,rf.z1-.2),this.alpha[t]=Math.min(1,n*3)*Math.max(0,1-n/8)}let t=this.points.geometry;t.getAttribute(`position`).needsUpdate=!0,t.getAttribute(`alpha`).needsUpdate=!0}};function Wf(e,t,n,r){let i=e.createLinearGradient(0,0,0,n*.62);i.addColorStop(0,`#30406e`),i.addColorStop(1,`#f2a878`),e.fillStyle=i,e.fillRect(0,0,t,n*.62),e.fillStyle=`rgba(255,240,230,0.55)`;for(let n=0;n<4;n++){let i=(n*97+r*6)%(t+120)-60;e.beginPath(),e.ellipse(i,22+n*13,34,7,0,0,Math.PI*2),e.fill()}e.fillStyle=`#3a3a5e`,e.beginPath(),e.moveTo(0,n*.62);for(let r=0;r<=t;r+=8)e.lineTo(r,n*.62-18-Math.sin(r*.03)*10-Math.sin(r*.011+1)*14);e.lineTo(t,n*.62),e.fill();let a=e.createLinearGradient(0,n*.62,0,n);a.addColorStop(0,`#d88e70`),a.addColorStop(1,`#2c3a5c`),e.fillStyle=a,e.fillRect(0,n*.62,t,n*.38),e.fillStyle=`rgba(255,220,180,0.5)`;for(let i=0;i<6;i++)e.fillRect(t*.45+Math.sin(r*1.5+i)*6-10+i*2,n*.66+i*7,26-i*3,2);let o=new Date;e.fillStyle=`rgba(0,0,0,0.35)`,e.fillRect(t-78,6,72,26),e.fillStyle=`#fff`,e.font=`bold 18px ${P}`,e.textAlign=`right`,e.textBaseline=`middle`,e.fillText(`${o.getHours()}:${String(o.getMinutes()).padStart(2,`0`)}`,t-12,20);let s=`水分補給をわすれずに ・ ストーブの前で F を押すとロウリュ ・ 前の丸で F を押すと熱波師になれます ・ 熱くなったら無理せず外気浴でととのいましょう ・ `;e.fillStyle=`rgba(10,20,40,0.75)`,e.fillRect(0,n-26,t,26),e.fillStyle=`#ffe9b0`,e.font=`16px ${P}`,e.textAlign=`left`;let c=e.measureText(s).width,l=t-r*40%(c+t);e.fillText(s,l,n-13),e.fillText(s,l+c,n-13)}function Gf(){let t=new Yn,n=t.lambert({color:2829616});t.add(n,t.m(of.x,of.h/2,of.z,of.w,of.h,of.d));let r=t.keep(new x(.075,0)),i=t.lambert({color:5920854}),a=[],o=N(61);for(let e=0;e<70;e++){let e=o()*Math.PI*2,n=Math.sqrt(o())*(of.w/2-.05),r=of.h+.04+(1-n/(of.w/2))*.18*o(),i=.7+o()*.5;a.push({m:t.m(of.x+Math.cos(e)*n,r,of.z+Math.sin(e)*n,1+o()*.6,.8+o()*.4,1+o()*.5,o()*6,o(),o()),c:new C(i,i*.95,i*.9)})}zf(t,r,i,a),t.add(t.keep(new y({color:16742960})),t.m(of.x-of.w/2-.002,.2,of.z,.004,.08,.3));let s=t.lambert({color:11567700});for(let e of[.45,.9])t.add(s,t.m((sf.x0+sf.x1)/2,e,sf.z1,sf.x1-sf.x0,.06,.05)),t.add(s,t.m(sf.x0,e,(sf.z0+sf.z1)/2,.05,.06,sf.z1-sf.z0));for(let[e,n]of[[sf.x0,sf.z1],[sf.x0,sf.z0+.05],[sf.x1-.05,sf.z1]])t.add(s,t.m(e,.47,n,.06,.94,.06));let c=t.lambert({color:6964264}),l=lf.y;for(let e of[-2.4/2-.06,1.26])t.add(c,t.m(lf.x,l+e,rf.z0+.04,3.84,.12,.08));for(let e of[-3.6/2-.06,1.86])t.add(c,t.m(lf.x+e,l,rf.z0+.04,.12,2.6399999999999997,.08));let[u,d]=Ln(320,182),f=t.keep(Rn(u));Wf(d,u.width,u.height,0);let p=t.mesh(t.keep(new E(1,1)),t.keep(new y({map:f})));p.position.set(uf.x,uf.y,rf.z0+.07),p.scale.set(uf.w,uf.h,1);let m={key:pf,channels:df,mesh:p,group:t.group,loud:ff};Rd.add(m),t.add(n,t.m(uf.x,uf.y,rf.z0+.04,uf.w+.08,uf.h+.08,.05));let h=t.mesh(t.keep(new Le(.3,32)),t.lambert({map:t.keep(Wn(256,256,`#f4efe4`,e=>{e.fillStyle=`#1e1e1e`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`bold 30px ${P}`;for(let t=1;t<=12;t++){let n=t/12*Math.PI*2;e.fillText(String(t),128+Math.sin(n)*96,128-Math.cos(n)*96)}e.lineWidth=6,e.strokeStyle=`#1e1e1e`,e.beginPath(),e.arc(128,128,122,0,Math.PI*2),e.stroke()}))})),g=new S(rf.x0+.03,2.25,.2);h.position.copy(g),h.rotation.y=Math.PI/2;let _=t.keep(new E(.02,.24));_.translate(0,.1,0);let v=t.mesh(_,t.keep(new y({color:1973790}))),b=t.mesh(_,t.keep(new y({color:13642272})));for(let[e,t]of[[v,.004],[b,.007]])e.position.set(g.x+t,g.y,g.z),e.rotation.order=`YXZ`,e.rotation.y=Math.PI/2;let w=t.mesh(t.keep(new E(.34,.5)),t.lambert({map:t.keep(Wn(128,188,`#e8d2a8`,(e,t)=>{e.fillStyle=`#c0281e`,e.fillRect(t/2-4,30,8,110),e.beginPath(),e.arc(t/2,148,14,0,Math.PI*2),e.fill(),e.fillStyle=`#3a2412`,e.font=`bold 30px ${P}`,e.textAlign=`center`,e.fillText(`95℃`,t/2,24)}))}));w.position.set(rf.x0+.03,1.7,1),w.rotation.y=Math.PI/2;let ee=t.lambert({map:t.keep(Wn(256,80,`#3a2414`,(e,t,n)=>{e.fillStyle=`#f2dcb4`,e.font=`bold 34px ${P}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`露天風呂へ`,t/2,n/2+2)}))});Zn(t,t.frame(rf.x0,0,cf.z,Math.PI/2),cf.w,cf.h,{frame:c,leaf:t.lambert({color:9067060}),knob:t.lambert({color:14207136}),sign:ee});let T=Xn(t,rf.x0+.6,cf.z,16767136),te=t.keep(new e(.42,.5,40));te.rotateX(-Math.PI/2);let ne=t.keep(new y({color:16769200,transparent:!0,opacity:.35,depthWrite:!1}));t.mesh(te,ne).position.set(Df[1].x,.006,Df[1].z);let re=new Uf(t,180),ie=new Vf(t,[{x0:rf.x0+.5,x1:rf.x1-.5,z0:rf.z0+.5,z1:rf.z1-.5,y:2.2}],24,t.keep(If()));ie.points.material.opacity=.06,ie.points.material.size=2.2,t.finish();let ae=Af,oe=0,se=0;return{group:t.group,frame(e){for(oe+=e,T.opacity=.18+.14*(.5+.5*Math.sin(oe*2.2)),ne.opacity=.2+.15*(.5+.5*Math.sin(oe*2.2));ae<Af;)ae++,re.burst();re.frame(e),ie.frame(e),se+=e,se>.1&&(se=0,Wf(d,u.width,u.height,oe),f.needsUpdate=!0);let t=Date.now()/1e3;b.rotation.z=-(t%60/60)*Math.PI*2,v.rotation.z=-(t%720/720)*Math.PI*2},dispose:()=>{Rd.delete(m),t.dispose()}}}function Kf(e,t){let n=e.kit,r=n.keep(new E(26,12).translate(0,7,0)),i=t.domElement.clientWidth>0&&t.domElement.clientWidth<800,a=n.keep(new Je(r,{textureWidth:i?384:640,textureHeight:i?224:360,clipBias:.001,multisample:0})),o=a.material;o.colorWrite=!1,o.depthWrite=!1,a.position.y=.52,a.rotation.x=-R,a.renderOrder=1;let s=a.getRenderTarget();s.texture.type=Se,e.group.add(a);let c=[],l=a.onBeforeRender.bind(a),u=new h,d={value:0},p=new f(Jd[0].x+Zd.x,Jd[0].z+Zd.z),m=-1;return a.onBeforeRender=(...t)=>{if(t[1].overrideMaterial)return;let n=t[2],r=e.light.clock.value;if(n.position.y<.56||n.position.y>12)d.value=0;else if(!(u.equals(n.matrixWorld)&&r-m<.095&&d.value===1)){m=r,u.copy(n.matrixWorld);for(let e of c)e.visible=!1;try{l(...t),d.value=1}finally{for(let e of c)e.visible=!0}}},(t,r)=>{let i=n.keep(new je({transparent:!0,depthWrite:!1,uniforms:{clock:e.light.clock,spout:{value:p},tint:{value:t},coverage:{value:r},projected:o.uniforms.textureMatrix,image:{value:s.texture},activeMirror:d},vertexShader:`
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
        }`}));return c.push(i),i}}var qf=I(5779754),Jf=I(9589557),Yf=I(14394981),Xf=B(3556178,.17),Zf=rr(6185833),Qf=rr(10262922),$f=V(16756824,1.89),ep=V(16743986,1.26),tp=[[-7.18,-6.26],[8.452,-.154],[-12.48,.51],[12.61,1.53],[-4.49,5.57],[4.49,5.57],[-9.65,9.36],[9.65,9.36],[5.99,2.14],[-5.99,2.14]],np=`
  float x=abs(p.x);
  vec3 warm=vec3(1.,.411,.107);
  vec3 orange=vec3(1.,.18,.021);
  float eaves=boxMask(p.xz-vec2(0.,-7.1),vec2(7.4,2.56),.22)*step(p.y,3.86);
  float shadeTrees=boxMask(vec2(x-10.,p.z-4.14),vec2(4.8,4.9),.72);
  float stoneLight=0.;
  float wet=0.;
  ${tp.map(([e,t])=>`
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
`;function rp(e){let t=new gr({floor:Vd,sky:11386866,bounce:10716808,key:16765118,direction:[-.45,.52,-1],ambient:.58,sun:.59,foliage:!0,illuminate:np,cut:`
      if(sceneFocus.w>.5){
        if(cameraPosition.z>11.49&&scenePos.z>10.88&&scenePos.y>.61)discard;
        if(abs(cameraPosition.x)>13.16&&sign(cameraPosition.x)*scenePos.x>12.9&&scenePos.y>.67)discard;
        if(cameraPosition.y>4.86&&scenePos.y>3.32&&abs(scenePos.x)<7.86&&scenePos.z< -4.35)discard;
        if(scenePos.y>.76&&distance(cameraPosition,scenePos)<1.15)discard;
        if(cameraPosition.x>7.95&&cameraPosition.z< -8.22&&scenePos.x>7.78&&scenePos.z< -8.1&&scenePos.y>.68&&
          (sceneFocus.x<8.08||sceneFocus.z> -8.53))discard;
      }
    `});_r(t,`mountain`);let n=Hf(Kf(t,e));return lp(t),cp(t),op(t),ap(t),t.finish(n)}function ip(e,t,n,r,i,a,o){let s=e.model;s.rod(qf,[t,n+a*.5,r],[t,n+a*.5+o,r],.013),s.lathe($f,t,n,r,[[i*.59,-a*.47],[i*.88,-a*.394],[i,-a*.28],[i,a*.28],[i*.88,a*.394],[i*.59,a*.47]],16);for(let e=-3;e<=3;e++)s.ring(ep,t,n+e*a*.086,r,i*1.009,.008);for(let e of[-1,1])s.disc(qf,t,n+e*a*.478,r,i*.67,.066);e.gleam(t,n,r,i*10.75,16743212,.78)}function ap(e){let t=e.model;for(let[n,r]of tp){t.lathe(Qf,n,Vd,r,[[.392,0],[.356,.071],[.335,.094],[.256,.132],[.264,.186],[.167,.213],[.126,.298],[.112,.633],[.16,.673],[.17,.706],[.28,.814],[.283,.874],[.19,.88]],8),t.disc(ur,n,1.658,r,.186,.374);for(let e=0;e<6;e++){let i=e*L/6;t.box(Zf,n+Math.sin(i)*.207,1.669,r+Math.cos(i)*.207,.064,.391,.054,-i)}t.lathe(Zf,n,1.822,r,[[.139,0],[.31,.014],[.46,.052],[.47,.079],[.311,.106],[.18,.171],[.079,.256],[.117,.36],[.039,.414],[.007,.493]],6),t.disc(Qf,n,1.818,r,.29,.067),e.gleam(n,1.656,r,2.17,16746284,.98),e.shade(n,r,.932,1.047,.92)}for(let n of[-1,1])for(let r=0;r<6;r++){let i=.158+r*1.92,a=n*1.689;t.box(Jf,a,.666,i,.212,.132,.212),t.box($f,a,.761,i,.18,.15,.18),t.box(qf,a,.85,i,.248,.04,.248);for(let e of[-1,1])for(let n of[-1,1])t.box(qf,a+.09*e,.756,i+.09*n,.022,.143,.022);e.shade(a,i,.394,.353,.64),e.gleam(a,.772,i,.993,16748598,.92)}}function op(e){let t=e.model,n=-7.075;for(let r of[-1,1]){for(let i of[-1,1]){let a=6.6*i,o=n+1.726*r;t.box(Jf,a,2.109,o,.274,3.12,.274),t.box(qf,a,.793,o,.343,.384,.343);for(let e of[.983,2.985,3.299])t.box(H,a,e,o,.301,.07,.304);t.rod(Jf,[a,2.773,o],[a-i*.789,3.623,o],.097),t.rod(Jf,[a,2.773,o],[a,3.623,o-.793*r],.097),t.box(qf,a,3.373,o,.577,.156,.486),t.box(Jf,a,3.515,o,.963,.13,.682),t.box(Yf,a,3.611,o,1.292,.069,.819),e.shade(a,o,.849,.787,.93)}t.box(qf,0,3.688,n+r*1.726,14.79,.24,.264),t.box(Jf,0,3.591,n+r*1.726,14.718,.059,.318),t.box(ep,0,3.705,n+r*1.895,14.54,.019,.029);let i=.362;t.box(Jf,0,4.137,n+r*1.294,15.27,.128,2.885,0,r*i),t.box(Xf,0,4.244,n+r*1.294,15.464,.136,2.91,0,r*i),t.box(qf,0,3.627,n+r*2.588,15.38,.177,.125),t.box(Yf,0,3.55,n+r*2.61,15.31,.039,.168);for(let e=-23;e<=23;e++){let a=e*.326;t.box(Yf,a,4.021999999999999,n+r*1.312,.092,.104,2.852,0,r*i);let o=[a,4.746,n],s=[a,3.742,n+r*2.695];t.rod(Xf,o,s,.079),t.disc(Zf,a,3.744,n+r*2.712,.081,.052,R),t.disc(sp,a,3.744,n+r*2.748,.041,.018,R)}for(let e=1;e<=5;e++)t.box(Xf,0,4.762-e*.172,n+e*.457*r,15.372,.028,.123,0,r*i);for(let t=-1;t<=1;t++){let i=t*4.66;(r===1||t!==0)&&ip(e,i,t===0?2.977:3.029,n+r*1.953,t===0?.244:.211,t===0?.662:.55,.521)}t.box(qf,6.6*r,3.732,n,.236,.19,4.401),t.box(Jf,6.6*r,4.208,n,.241,.798,.216)}t.rod(Xf,[-7.838,4.774,n],[7.838,4.774,n],.136),t.rod(Zf,[-7.627,4.87,n],[7.627,4.87,n],.069)}var sp=B(7955023,.23);function cp(e){let t=e.model,n=N(853),r=new x(1,0),i=(i,a,o)=>{for(let s=0;s<10;s++){let c=s*2.4,l=o*n()*.93,u=(.23+n()*.63)*o,d=i+Math.cos(c)*l,f=a+Math.sin(c)*l;t.add(r,e.kit.m(d,Vd+.116,f,u,u*(.7+n()*.63),u*.8,c,n()*.64,n()*.43),s%3==0?Qf:Zf)}for(let t=0;t<8;t++){let r=t*2.4;xr(e,i+Math.sin(r)*o,Vd+.013,a+Math.cos(r)*o,o*(.37+.46*n()),t%3==0?3:1)}e.shade(i,a,o*2.37,o*2.1,.88)};for(let a of[-1,1]){for(let[t,n,r,o]of[[6.75,4.56,6.373,-2.55],[11.716,7.67,5.334,-.71],[13.126,-.087,6.54,-1.365]])i(a*t,n,1.023),br(e,n>6?`pine`:`maple`,t*a,Vd,n,r+a*.31,o*a);for(let[e,t]of[[4.921,8.236],[7.831,2.361],[9.147,4.624],[11.619,3.014]])i(a*e,t,.548+n()*.3);for(let t of[-13.14,-7.83,2.1,8.14])br(e,t===-7.83?`maple`:`pine`,a*(14.773+n()),-.532,t,7+n()*3,-2.41*a);for(let r=0;r<16;r++){let i=13.44*a,o=-12.04+r*1.55;t.rod(qf,[i,Vd,o],[i,2.887,o],.063),xr(e,i,Vd,o,.367+n()*.315),r%3==1&&ip(e,i-a*.151,2.25,o,.148,.477,.32)}for(let e of[1.02,2.287,2.86])t.box(Jf,a*13.43,e,-.426,.16,.077,24.46);for(let i=0;i<14;i++){let o=i/13,s=a*(1.955+9.438*o),c=3.42-4.61*o+.397*Math.sin(L*o);t.add(r,e.kit.m(s,.596,c,.397+n()*.085,.032,.327+n()*.096,n()*L),i%2==0?Zf:Qf)}for(let e=0;e<17;e++){let n=.352+e*.673,r=1.279+.033*Math.cos(e*1.63);t.soft(Zf,a*r,.611,n,.163,.043,.622,.021),t.soft(qf,a*1.428,.618,n,.064,.036,.667,.013)}}for(let e=0;e<14;e++){let n=.48+.823*e;for(let r=0;r<3;r++){let i=(r-1)*.786;t.soft(e%3==0?rr(11180935):rr(8550247),i,.586,n,.773,.032,.798,.011)}}for(let[t,n,r]of[[-10.64,-6.276,4.95],[-6.97,-12.957,4.283],[7.07,-13.445,5.841]])br(e,t<-9?`maple`:`pine`,t,Vd-.39,n,r,t<0?.98:-.946),i(t,n,.668);Sr(e,Vd+.018)}function lp(e){let t=e.model,n=(e,n,r,i,a,o,s)=>{let c=V(16757092,.69);t.box(qf,e,n,r,i+.181,a+.214,.071),t.box(c,e,n,r+o*.048,i,a,.029);for(let c=0;c<=s;c++){let l=e-i/2+c*i/s;t.box(Jf,l,n,r+o*.078,c%4==0?.062:.024,a+.083,.046)}for(let s=-3;s<=3;s++)t.box(Jf,e,n+s*a/6,r+o*.092,i+.058,s===-2?.072:.029,.029);t.box(qf,e,n-a/2-.068,r+o*.033,i+.329,.091,.191)};for(let r of[-1,1]){for(let i=0;i<3;i++){let a=(3.438+i*3.97)*r;n(a,2.291,11.844,3.392,1.896,-1,12),t.box(qf,a-r*1.99,2.512,11.771,.223,3.851,.226),ip(e,a-r*1.856,3.235,11.335,.237,.713,.905)}t.box(qf,r*1.05,1.914,11.812,.149,2.683,.138);for(let e of[0,1,2])t.box(Jf,r*(.303+e*.239),1.234,11.885,.044,1.27,.038)}t.box(qf,0,3.44,11.761,27.24,.187,.238),t.box(Yf,0,3.531,11.618,27.35,.059,.057),t.box(qf,0,4.312,11.112,27.419,.131,.218);for(let e=-36;e<=36;e++)t.box(Jf,e*.374,4.49,11.623,.109,.164,1.51,0,-.255);n(11.612,2.118,-8.296,2.171,1.177,1,8),t.box(qf,10.621,3.355,-8.262,5.384,.151,.155),t.box(qf,10.621,4.019,-7.827,5.861,.138,.149);for(let e=0;e<15;e++)t.box(Jf,8.09+e*.364,3.798,-8.133,.094,.101,.999,0,-.099);for(let e of[8.094,10.148,13.017])t.box(Jf,e,2.093,-8.316,.166,2.982,.136);for(let t of[8.346,10.293])ip(e,t,2.798,-8.019,.157,.53,.596);let r=e.kit.keep(new y({color:14217471,transparent:!0,opacity:.45,depthWrite:!1}));for(let{x:n,z:i}of Jd){e.shade(n,i,1.35,1.197,.92),t.ring(H,n,.908,i,.625,.023),t.ring(B(3623501,.341),n,.752,i,.612,.046);let a=n+.54,o=i+.732,s=n+Zd.x,c=i+Zd.z;for(let e of[.794,1.237,1.542])t.ring(qf,a,e,o,.052,.011);t.rod(Yf,[a,1.717,o+.028],[s,1.637,c],.055),t.rod(qf,[s,1.637,c+.001],[s-.002,1.636,c-.004],.039),t.rod(B(9080890,.21),[a,Vd,o],[a,1.746,o],.053),e.kit.add(r,e.kit.m(s,1.29,c,.033,.66,.033));for(let e=0;e<3;e++)t.ring(qf,a,1.579+e*.018,o,.055,.009);for(let e=0;e<10;e++){let r=e*L/10;t.oval(B(3887955),n+.59*Math.sin(r),.832,i+.59*Math.cos(r),.038,.053,.038)}}for(let t=0;t<6;t++)e.shade(-12.7+t*1.1,-10.4,.761,1.37,.87);for(let[n,r]of[[-10.56,-2.355],[-8.497,-2.231],[11.831,-.553],[-11.327,1.39]]){t.soft(Yf,n,.918,r,.479,.075,.295,.034);for(let e of[-1,1])t.box(Jf,n+.177*e,.756,r,.051,.314,.268,0,0,e*.117);t.lathe(Yf,n-.499,Vd,r,[[.158,.01],[.207,.218],[.196,.233],[.18,.228],[.137,.016],[.001,.016]],16);for(let e of[.661,.778])t.ring(H,n-.499,e,r,e>.7?.202:.177,.008);e.shade(n-.221,r,.946,.5,.81)}}var up=I(15119222),dp=I(6960928),fp=I(12684118),pp=I(9787445),mp=V(16751936,1.63),hp=V(16764537,1.48),gp=B(3748148,.21),_p=rr(4998723),vp=`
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
`;function yp(){let e=new gr({room:[rf.x1,rf.z1,rf.h,.225],sky:16766369,bounce:15311210,key:16768949,direction:[.26,.72,.57],sun:.27,ambient:.43,foliage:!0,illuminate:vp,cut:`
      if(sceneFocus.w>.5&&cameraPosition.y>3.18&&scenePos.y>2.386)discard;
    `});return bp(e),Cp(e),Sp(e),wp(e),e.dust(52,[.11,2.51,-.31],[7.32,.93,4.376],16764018,.36,.102,.014),e.finish(Gf())}function bp(e){let t=e.model,n=N(532),r=[I(12617297),I(13998689),I(12354119),I(11827270)],i=()=>r[Math.floor(n()*r.length)];t.box(2823696,0,-.083,0,8.05,.073,6.1),t.box(3743251,0,3.281,0,8.052,.141,6.124);for(let e of[-1,1])t.box(2757648,4.047*e,1.584,0,.077,3.299,6.108),t.box(2823953,0,1.584,3.051*e,8.136,3.302,.078);for(let e=0;e<50;e++){let n=-3.92+.16*e;t.box(i(),n,-.027,-.977,.154,.054,4.051);for(let e of[-2.658,.535])t.disc(4796704,n,-.001,e,.012,.005);t.box(e%2?dp:pp,n,3.185,0,.134,.062,6);for(let r of[-1,1])t.box(e%3?fp:i(),n,1.6,r*3.012,.156,3.204,.051)}for(let e=0;e<40;e++){let n=(e+.5)*.15-3;for(let e of[-1,1])t.box(i(),e*4.008,1.6,n,.038,3.2,.145)}for(let e of[-1,1]){t.box(dp,0,3.078,e*2.897,7.996,.144,.162),t.box(dp,e*3.898,3.078,0,.161,.144,6),t.box(mp,0,3.003,e*2.931,7.839,.018,.02),t.box(mp,e*3.936,3.003,0,.021,.018,5.85),t.box(dp,e*3.966,.067,0,.049,.134,5.986),t.box(dp,0,.067,e*2.955,7.942,.134,.052);for(let n of[-1,1])t.box(dp,e*3.912,1.51,n*2.925,.142,3.108,.126);t.box(pp,0,3.103,e*1.257,7.857,.119,.108)}for(let r=0;r<76;r++){let i=(n()-.5)*7.717,a=(n()-.5)*5.48;t.disc(hp,i,3.153,a,.009+n()*.011,.017),r%4==0&&e.gleam(i,3.111,a,.475,16759394,.58)}for(let e of[-1,1]){let n=lf.x+e*1.813,r=lf.y;t.box(H,n,r,-2.906,.018,2.454,.025),t.box(mp,n+.086*e,r,-2.895,.015,2.55,.021),t.box(H,lf.x,r+e*1.216,-2.911,3.635,.019,.026),t.box(pp,1.557,1.953+e*.436,-2.923,1.51,.073,.066),t.box(pp,1.557+e*.744,1.954,-2.923,.079,.921,.069)}t.box(dp,1.466,1.344,-2.822,1.664,.066,.291),t.box(mp,1.466,1.299,-2.827,1.295,.017,.027);for(let e=0;e<3;e++)t.soft(z(e%2==0?15058062:15855848),1.16,1.412+e*.067,-2.828,.448,.076,.236,.035);t.ring(H,-3.971,2.25,.2,.314,.018,0,R),t.ring(dp,-3.986,2.25,.2,.343,.034,0,R),t.box(xp,-3.978,1.702,1,.011,.552,.391);for(let e of[-1,1])t.box(H,-3.943,1.222,-1.7+e*.326,.027,.934,.023),t.box(H,-3.943,1.222+e*.462,-1.7,.027,.018,.656),t.box(mp,-3.953,1.006,-1.7+e*.433,.016,1.981,.016);t.box(xp,-3.946,1.222,-1.7,.014,.884,.631);for(let e=-2;e<=2;e++)t.box(dp,-3.94,1.226,-1.7+.123*e,.02,.914,.021)}var xp=B(4406837,.29);function Sp(e){let t=e.model,n=N(2984);t.box(dp,3.945,1.487,.217,.102,2.942,3.094);for(let e=0;e<13;e++){let r=e%2==0?7:8,i=-1.289;for(let a=0;a<r;a++){let o=e%2&&(a===0||a===r-1)?.216:.432,s=V([15434308,15570778,13923140,13664086,12804674][Math.floor(n()*5)],n()*.44+.14);t.soft(s,3.866+n()*.012,.14+e*.221,i+o/2,.08,.212,o-.012,.018),i+=o}}for(let e of[-1,1])t.box(up,3.841,1.479,.222+1.542*e,.133,2.931,.062);for(let[e,n,r,i]of[[3.784,1.058,.064,dp],[3.765,1.117,.017,H],[3.784,1.013,.026,hp],[3.713,.957,.047,dp],[3.674,.958,.012,H]])t.ring(i,e,1.756,.18,n,r,0,-R);let r=e.kit.mesh(e.kit.keep(new Le(.949,80)),e.kit.lambert({map:e.light.image(new URL(new URL(`marquetry-0m6_z0sm.webp`,import.meta.url).href,``+import.meta.url).href)}));r.rotation.y=-R,r.position.set(3.739,1.756,.18);for(let n of[-1.35,1.779])e.gleam(3.725,1.76,n,1.198,16746809,.15),t.box(mp,3.802,1.501,n,.028,2.832,.024)}function Cp(e){let t=e.model;for(let{z:e,y:n}of af){t.box(4268560,0,n-.213,e+.354,7.96,.314,.681);for(let r=0;r<6;r++)t.soft(r%3==0?fp:up,0,n-.029,e+.052+r*.117,7.932,.058,.112,.009);for(let r=0;r<3;r++)t.box(r%2==0?pp:fp,0,n-.344+r*.087,e+.011,7.907,.078,.036);t.box(mp,0,n-.092,e+.024,7.811,.037,.019),t.box(dp,0,n-.054,e-.023,7.954,.081,.056),t.box(up,0,n-.031,e-.062,7.954,.054,.033);for(let r=0;r<13;r++)t.box(dp,(r-6)*.64,n-.249,e-.016,.04,.336,.024)}for(let e=0;e<4;e++)t.soft(up,0,1.526+e*.144,2.824,7.38,.13,.087,.016);t.box(mp,0,2.073,2.92,7.307,.038,.038);for(let n of[-1,1]){for(let e of[.49,1.883,3.241])t.box(dp,e*n,1.781,2.901,.094,.661,.104);let r=3.53*n;for(let e of[1.973,2.658])t.disc(dp,r,e,2.695,.164,.056);t.disc(ur,r,2.316,2.695,.125,.672);for(let e=0;e<10;e++){let n=L*e/10;t.box(pp,r+Math.sin(n)*.146,2.316,2.695+Math.cos(n)*.146,.026,.701,.026,n)}for(let e of[2.143,2.496])t.ring(H,r,e,2.695,.156,.011);e.gleam(r,2.316,2.55,1.442,16756062,.583)}for(let[e,n,r]of[[3.589,.84,1.937],[-3.652,.42,1.272],[-3.651,1.26,2.628]]){t.soft(z(15525332),e,n+.032,r,.377,.063,.435,.03);for(let i of[-1,1])t.disc(z(16770998),e+i*.096,n+.158,r,.091,.422,R),t.ring(z(15189681),e+i*.096,n+.158,r-.213,.056,.006,0),t.ring(z(12096372),e+i*.096,n+.158,r-.213,.032,.004,0)}for(let e=0;e<11;e++)t.box(pp,0,2.157+e*.077,2.948,7.673,.036,.065)}function wp(e){let t=e.model,n=N(2842);t.box(gp,3.953,1.51,-2.19,.059,2.97,1.566),t.box(gp,3.105,1.51,-2.964,1.668,2.97,.061);for(let e=0;e<13;e++)for(let r=0;r<4;r++)t.box(e%3?_p:rr(8812146),2.474+r*.377,.159+.222*e,-2.942,.372,.216,.119+.038*n()),t.box(_p,3.934,.159+.222*e,-2.804+r*.375,.127+n()*.019,.215,.369);t.disc(gp,3.116,2.066,-2.633,.108,2.162),t.box(gp,3.116,.911,-2.481,.204,.139,.337);for(let e of[1.155,2.633,2.919])t.disc(H,3.116,e,-2.633,.124,.042);for(let e of[-1,1])t.box(V(16730891,1.411),3.1+e*.365,.625,-2.15,.027,.329,.665),t.box(V(16730891,1.411),3.1,.624,-2.15+e*.365,.655,.328,.026);for(let e=0;e<9;e++){let n=e*.086-.344;for(let e of[-1,1])t.box(gp,3.1+n,.467,-2.15+e*.39,.056,.803,.043),t.box(gp,3.1+e*.39,.467,-2.15+n,.043,.803,.056)}for(let e of[.291,.52,.717,.832])for(let n of[-1,1])t.box(gp,3.1,e,-2.15+n*.39,.824,.031,.031),t.box(gp,3.1+n*.39,e,-2.15,.031,.031,.824);for(let n=0;n<16;n++){let r=n*L/16,i=3.1+.297*Math.sin(r),a=-2.15+.297*Math.cos(r);t.oval(V(16735512,1.59),i,.866,a,.061,.066,.073),n%3==0&&e.gleam(i,.897,a,.877,16738321,.41)}for(let e of[.46,.947])t.soft(up,3.225,e,-1.55,1.528,.071,.107,.026),t.soft(up,2.5,e,-2.217,.106,.074,1.43,.026);let r=2.15,i=-1.748;t.lathe(up,r,0,i,[[.144,0],[.174,.272],[.15,.281],[.13,.037],[.015,.038]],20),t.disc(B(6652286,.422),r,.179,i,.144,.026);for(let e of[.06,.224])t.ring(H,r,e,i,.146+e*.124,.009);t.rod(dp,[2.134,.141,-1.678],[2.377,.542,-1.428],.019),t.oval(pp,2.129,.196,-1.684,.112,.052,.077),e.shade(r,i,.442,.387,.95),e.shade(3.1,-2.09,1.022,.995,.98);for(let e of[.731,1.113]){t.rod(H,[e,1.251,-2.934],[e,1.25,-2.718],.022),t.box(fp,e,1.111,-2.789,.047,.272,.051);for(let n=0;n<6;n++)t.plane(dr(10329686,.006),e+.094*Math.sin(n*2.6),.856,-2.757+.054*Math.cos(n*2.4),.44,.527,n*.45,.074,Math.PI-.392+n*.094,3)}}function Tp(){let e=null,t=null,n=null,r=null,i=Mf(),a=!1,o=()=>{if(!e)try{e=new AudioContext,t=e.createGain(),n=ba(e,t.gain,.22,`sfx`),t.connect(e.destination),r=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let i=r.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1}catch{return null}return e.state===`suspended`&&e.resume().catch(()=>{}),e},s=(e,n,i,a,o,s,c)=>{if(!r||!t)return;let l=e.currentTime+a,u=e.createBufferSource();u.buffer=r;let d=e.createBiquadFilter();d.type=`bandpass`,d.frequency.setValueAtTime(n,l),d.frequency.exponentialRampToValueAtTime(n*.6,l+s),d.Q.value=i;let f=e.createGain();f.gain.setValueAtTime(1e-4,l),f.gain.exponentialRampToValueAtTime(c,l+o),f.gain.exponentialRampToValueAtTime(1e-4,l+s),u.connect(d).connect(f).connect(t),u.start(l,Math.random()*1.5),u.stop(l+s+.05)};return{at(){if(a)return;let e=Mf();if(e===i)return;i=e;let t=o();t&&(s(t,5200,1.2,0,.01,.35,.9),s(t,2400,.7,.05,.25,2.8,.7))},stop(){a||(a=!0,n?.(),e?.close().catch(()=>{}),e=null)}}}var Ep=`raid`,Dp=`runway`,Op=[{id:Ge,label:`いつもの部屋`,overview:[14,14],spawn:{x:0,z:-8,ry:Math.PI,yaw:Math.PI,pitch:.105},ground:nt,seats:yt,sound:Ma(`room`)},{id:`chill`,label:`たそがれの島`,spawn:di,ground:ui,overview:[10,11],seats:pa,look:ma,mirror:fa,build:la,sound:ka},_s,{id:Ep,label:`レイドの闘技場`,spawn:bs,ground:Ss,overview:[vs,vs],seats:[],look:Cs,build:Ns,sound:Ma(`raid`)},{id:Dp,label:`ランウェイ`,interior:{...Ws,x0:-7.24,x1:7.24,h:8.07},spawn:{...Ks,pitch:.095},ground:Zs,seats:Js(),look:Qs,build:_c,sound:Ma(`runway`)},{id:`gym`,label:`体育館`,interior:D,rooms:Kt,spawn:En,ground:Cn,seats:[...Nn,...un],look:Fn,build:Wl,sound:Ma(`gym`),doors:[...Dn,...Kc,...on,...Mu],spots:An,hello:`「体育館」に来ました。ベンチの後ろの開いた引き戸から玄関ホールへ、その先の廊下からトイレと舞台へ行けます。玄関のガラスの扉に歩いて入ると、夕焼けの校庭に出られます。ボールのそばで F を押すと持てます（もう一度 F で投げる、R で真上にトス）。飛んでいるボールには F でアタックやレシーブ。奥の壁の「バレーボール部 部室」のドアに歩いて入ると部室に、「体育倉庫」のドアに歩いて入ると体育倉庫に行けます。ベンチの横の作戦ボードの前で F を押すと、作戦ボードが開きます`},{id:dn,label:`バレーボール部の部室`,interior:{...M,x0:M.x0+.55,z0:M.z0+.55},spawn:Tn,ground:wn,seats:Pn,look:In,build:ml,sound:Ma(`club`),doors:On,inside:`gym`,spots:jn,hello:`バレーボール部の部室に来ました。ベンチには F で座れます。ホワイトボードの前で F を押すと、作戦ボードが開きます。ドアに歩いて入ると、体育館に戻れます`},{id:vc,label:`体育倉庫`,interior:Y,spawn:Gc,ground:Wc,seats:Jc,look:Yc,build:gl,sound:Ma(`store`),doors:qc,inside:`gym`,hello:`体育倉庫に来ました。マットのそばで F を押すと寝ころべます（2人まで並べます）。積んだマットのすき間にも入れます。跳び箱のそばで F を押すと中に入って、すき間から外をのぞけます。ドアに歩いて入ると、体育館に戻れます`},{id:Gl,label:`校庭`,overview:[34,25],rooms:Iu,spawn:Au,ground:ku,seats:Pu,look:Qu,build:_d,sound:Ma(`yard`),doors:Nu,inside:`gym`,hello:`夕焼けの校庭に出ました。体育器具庫は戸が開いていて、歩いて中に入れます。朝礼台とすべり台は階段からのぼれます。ブランコには F で座れます。体育館の玄関のガラスの扉に歩いて入ると、体育館に戻れます`},{id:Dt,label:`男子トイレ`,interior:Z,rooms:wd,spawn:an,ground:Ed,seats:[],look:jd,build:Id,sound:Ma(`store`),doors:kd,inside:`gym`,hello:`男子トイレに来ました。「廊下」のドアに歩いて入ると、体育館の廊下に戻れます`},{id:Ot,label:`女子トイレ`,interior:Z,rooms:Td,spawn:an,ground:Dd,seats:[],look:jd,build:Ld,sound:Ma(`store`),doors:Ad,inside:`gym`,hello:`女子トイレに来ました。「廊下」のドアに歩いて入ると、体育館の廊下に戻れます`},{id:zd,overview:[13.6,12.8],label:`温泉`,spawn:xf,ground:vf,seats:Tf,look:Nf,build:rp,sound:Ma(`onsen`),doors:Cf,get hello(){return`「温泉」に来ました。お湯やチェアのそばで F を押すと入れます。今日の日替わりの湯は「${kf(new Date).name}」。露天風呂の奥、「サウナ」のドアに歩いて入るとサウナに行けます`}},{id:Bd,label:`サウナ`,interior:{...rf,z1:rf.z1-.19},spawn:Sf,ground:bf,seats:Ef,look:Pf,mirror:lf,build:yp,sound:Tp,doors:wf,spots:Df,inside:zd,hello:`サウナに来ました。段には F で座れます。ストーブの前で F でロウリュ、前の光る丸で F で熱波師になれます。ドアに歩いて入ると露天風呂に戻れます`}];function kp(e){return Op.find(t=>t.id===e)??Op[0]}var Ap=`space-world`;function jp(){try{return kp(We(localStorage.getItem(Ap))).id}catch{return Ge}}function Mp(e){try{localStorage.setItem(Ap,e)}catch{}}var Np=`space-world-sound`;function Pp(){try{return localStorage.getItem(Np)!==`off`}catch{return!0}}function Fp(e){try{localStorage.setItem(Np,e?`on`:`off`)}catch{}}export{Ze as C,Je as E,Ep as RAID_WORLD,Dp as RUNWAY_WORLD,dt as S,Bd as SAUNA_WORLD,et as T,Op as WORLDS,ht as _,H as a,ft as b,V as c,lr as d,R as f,N as g,I as h,gr as i,ur as l,jp as loadWorld,Pp as loadWorldSound,jf as loylySteam,rr as m,W as n,B as o,L as p,_r as r,z as s,Mp as saveWorld,Fp as saveWorldSound,yr as t,dr as u,Et as v,Qe as w,kp as worldOf,lt as x,ut as y};