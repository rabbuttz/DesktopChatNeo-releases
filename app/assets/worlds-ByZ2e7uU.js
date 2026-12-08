import{$n as e,A as t,At as n,D as r,Gn as i,H as a,Ir as o,J as s,Kt as c,L as l,Mr as u,Nr as d,Ot as f,Pt as p,Rt as m,S as ee,Sr as te,Xt as ne,Z as re,_ as ie,_t as h,cn as g,d as ae,et as oe,jr as _,jt as se,kt as ce,l as v,m as y,nr as b,nt as le,p as ue,tn as x,tr as S,tt as de,ur as fe,v as C}from"./three.core-Dcms5MNe.js";import{n as pe}from"./three.module-DEZ0iYBz.js";import{S as w,a as me,n as he,r as ge,x as _e}from"./index-DB68UY20.js";var T={x:11.4,z:-1.6,depth:2.2,width:3.8,h:.16};function ve(e,t){return Math.abs(e-T.x)<=T.depth/2&&Math.abs(t-T.z)<=T.width/2?T.h:0}var E={x:0,z:2.5,top:2.9,ring:2.45,h:.45},ye=[`w`,`e`],be=.9;function xe(e){return e===`w`?{x:E.x-be,z:E.z,ry:Math.PI/2}:{x:E.x+be,z:E.z,ry:-Math.PI/2}}function D(e,t){return Math.hypot(e-E.x,t-E.z)<=E.top?E.h:0}var Se={bound(e){e.x=j(e.x,-13.7,13.7),e.z=j(e.z,-13.7,13.7)},height:(e,t)=>Math.max(D(e,t),ve(e,t))},Ce={walk:1.3,jog:2.6,run:5.4,sneak:1},O=8.6/17;function k(e,t){let n=(t-e)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n}function A(e){return e===`walk`||e===`jog`||e===`run`||e===`sneak`?Ce[e]:0}function we(e){return e===`crouch`||e===`sneak`||e===`sumo`}function j(e,t,n){return Math.min(n,Math.max(t,e))}var M=(e,t)=>Math.atan2(0-e,-13-t),Te=[{kind:`sofa`,x:-5.8,z:-9.8,ry:M(-5.8,-9.8)},{kind:`chair`,x:-3.6,z:-11.3,ry:M(-3.6,-11.3)},{kind:`stool`,x:3.6,z:-11.3,ry:M(3.6,-11.3)},{kind:`bench`,x:5.8,z:-9.8,ry:M(5.8,-9.8)}],N={chair:.46,sofa:.42,stool:.76,bench:.44},Ee={chair:{along:[0],back:.05},sofa:{along:[-.38,.38],back:.06},stool:{along:[0],back:0},bench:{along:[-.5,0,.5],back:0}};function De(e){let t=[];for(let n of e){let e=Math.sin(n.ry),r=Math.cos(n.ry),i=Math.cos(n.ry),a=-Math.sin(n.ry),o=Ee[n.kind];for(let s of o.along)t.push({x:n.x+i*s-e*o.back,z:n.z+a*s-r*o.back,y:N[n.kind],ry:n.ry,kind:n.kind})}return t}var Oe=De(Te),P=13214330,ke=10122582,Ae=10272726,F=8825539,je=9213603,Me=15250592;function Ne(e){let t=new s,i=[],a=[],o=new Map,c=(e,t)=>{let n=`${e}:${t}`,r=o.get(n);if(!r){let i=t===`metal`?new m({color:e,roughness:.35,metalness:.7}):new m({color:e,roughness:t===`cloth`?.9:.5,metalness:0});r={plain:new p({color:e}),real:i},o.set(n,r),a.push(r.plain,r.real)}return r},l=new v(1,1,1),u=new r(1,1,1,20);a.push(l,u);let d=(e,t,r,a,o,s,c,l,u)=>{let d=new n(t,r.plain);d.position.set(a,o,s),d.scale.set(c,l,u),e.add(d),i.push({mesh:d,plain:r.plain,real:r.real})};for(let n of e){let e=new s;if(e.position.set(n.x,0,n.z),e.rotation.y=n.ry,t.add(e),n.kind===`chair`){let t=N.chair;d(e,l,c(P,`wood`),0,t-.03,0,.48,.06,.46),d(e,l,c(Me,`cloth`),0,t+.005,.01,.42,.02,.4);for(let[n,r]of[[-.2,-.19],[.2,-.19],[-.2,.19],[.2,.19]])d(e,l,c(ke,`wood`),n,(t-.06)/2,r,.045,t-.06,.045);for(let n of[-.2,.2])d(e,l,c(ke,`wood`),n,t+.24,-.205,.045,.48,.045);d(e,l,c(P,`wood`),0,t+.36,-.21,.46,.2,.035)}else if(n.kind===`sofa`){let t=N.sofa;d(e,l,c(F,`cloth`),0,.14,-.02,1.7,.2,.8);for(let n of[-.38,.38])d(e,l,c(Ae,`cloth`),n,t-.09,.03,.74,.18,.66);d(e,l,c(F,`cloth`),0,t+.2,-.33,1.7,.62,.2);for(let n of[-.8,.8])d(e,l,c(F,`cloth`),n,t+.02,-.02,.16,.38,.8);for(let[t,n]of[[-.75,-.33],[.75,-.33],[-.75,.3],[.75,.3]])d(e,u,c(ke,`wood`),t,.02,n,.03,.04,.03)}else if(n.kind===`stool`){let t=N.stool;d(e,u,c(Me,`cloth`),0,t-.03,0,.2,.06,.2),d(e,u,c(je,`metal`),0,(t-.06)/2,0,.025,t-.06,.025),d(e,u,c(je,`metal`),0,.015,0,.22,.03,.22),d(e,u,c(je,`metal`),0,.3,0,.16,.02,.16)}else{let t=N.bench;d(e,l,c(P,`wood`),0,t-.03,0,1.7,.06,.42);for(let n of[-.72,.72])d(e,l,c(ke,`wood`),n,(t-.06)/2,0,.07,t-.06,.36)}}return{group:t,parts:i,owned:a}}function Pe(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Fe(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function I(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;i=i*i*(3-2*i),a=a*a*(3-2*a);let o=Fe(n,r),s=Fe(n+1,r),c=Fe(n,r+1),l=Fe(n+1,r+1);return o+(s-o)*i+(c-o)*a+(o-s-c+l)*i*a}function Ie(e,t){return I(e,t)*.5+I(e*2.03+11.3,t*2.03+5.7)*.3+I(e*4.1+3.1,t*4.1+17.9)*.2}function L(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function R(e,t,n){return e+(t-e)*n}var z=0,B=-1.2,Le=.12,Re={r:10.9,w:[[.45,3,.6],[.3,5,2.1],[.2,2,4]]};function ze(e){let t=Re.r;for(let[n,r,i]of Re.w)t+=n*Math.sin(r*e+i);return t}function V(e,t){let n=e-z,r=t-B;return ze(Math.atan2(n,r))-Math.hypot(n,r)}var Be=.6,Ve=.2,H={x:-4.6,z:-4.8,h:1.5,s:3},U={x:2.2,z:-.4},W={x:7.3,z:.2},He=[{x:U.x,z:U.z,r0:3,r1:4.5,h:.74},{x:W.x,z:W.z+1.4,r0:2.2,r1:3.6,h:.5}];function G(e,t){let n=V(e,t);if(n<=0)return Math.max(-1.5,Le+n*Ve);let r=Le+.6*(1-Math.exp(-n/2.5)),i=e-H.x,a=t-H.z;r+=H.h*Math.exp(-(i*i+a*a)/(2*H.s*H.s))*L(.5,4,n),r+=(Ie(e*.33+40,t*.33+9)-.5)*.16*L(1,4,n);for(let n of He)r=R(n.h,r,L(n.r0,n.r1,Math.hypot(e-n.x,t-n.z)));return r}var K={half:1.1,z0:8.6,z1:13.6,y:.66,endHalf:2.3,endZ:11.4,ramp:1.3};function Ue(e,t){let n=Math.abs(e);if(t>K.z1||n>(t>=K.endZ?K.endHalf:K.half))return-1/0;if(t>=K.z0)return K.y;let r=K.z0-K.ramp;return t<r?-1/0:R(G(e,r),K.y,(t-r)/K.ramp)}var We={bound(e){for(let t of mt){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r);i>=t.r||(i<1e-4?e.z+=t.r:(e.x=t.x+n/i*t.r,e.z=t.z+r/i*t.r))}let t=.18;if(e.z>=K.z0-K.ramp&&e.z<=K.z1-t&&Math.abs(e.x)<=(e.z>=K.endZ+t?K.endHalf:K.half)-t)return;let n=e.x-z,r=e.z-B,i=Math.hypot(n,r),a=ze(Math.atan2(n,r))+Be;if(i<=a)return;let o=z+n/i*a,s=B+r/i*a,c=Math.hypot(e.x-o,e.z-s);for(let[n,r]of[[K.half-t,K.z0],[K.endHalf-t,K.endZ+t]]){let i=Math.min(n,Math.max(-n,e.x)),a=Math.min(K.z1-t,Math.max(r,e.z)),l=Math.hypot(e.x-i,e.z-a);l<c&&(c=l,o=i,s=a)}e.x=o,e.z=s},height(e,t){return Math.max(0,G(e,t),Ue(e,t))}},Ge={x:0,z:11.6,ry:Math.PI,yaw:Math.PI},Ke=new _(-.42,-.91).normalize(),qe=new u(Ke.x,.14,Ke.y).normalize(),Je=new u(.3,.31,.9).normalize(),Ye=[.1,.118,.25],Xe=[.04,.034,.052],Ze=[.46,.22,.13],Qe=[.08,.1,.16],$e=[1,.6,.27],et=[1,.42,.1];function tt(e){return e<.5?e:.5+(1-Math.exp(-(e-.5)*2))*.5}function nt(e,t,n,r){let i=n.y*.5+.5,a=R(Xe[0],Ye[0],i),o=R(Xe[1],Ye[1],i),s=R(Xe[2],Ye[2],i),c=Math.max(0,n.x*qe.x+n.y*qe.y+n.z*qe.z);a+=Ze[0]*c,o+=Ze[1]*c,s+=Ze[2]*c;let l=Math.max(0,n.x*Je.x+n.y*Je.y+n.z*Je.z);a+=Qe[0]*l,o+=Qe[1]*l,s+=Qe[2]*l;for(let r of e){let e=r.x-t.x,i=r.y-t.y,c=r.z-t.z,l=e*e+i*i+c*c,u=l/(r.range*r.range);if(u>=1)continue;let d=Math.sqrt(l)||1e-4,f=Math.max(0,(n.x*e+n.y*i+n.z*c)/d*.75+.25),p=r.i*f*(1-u)*(1-u)/(1+l*r.k);a+=r.c[0]*p,o+=r.c[1]*p,s+=r.c[2]*p}r[0]=a,r[1]=o,r[2]=s}var rt=class{lamps;pos=[];col=[];sway=[];index=[];v=new u;n=new u;local=new u;localN=new u;nm=new f;light=[0,0,0];tint=[0,0,0];constructor(e){this.lamps=e}get count(){return this.pos.length/3}corner(e,t,n,r,i,a,o=0){return this.pos.push(e,t,n),this.col.push(tt(r),tt(i),tt(a)),this.sway.push(o),this.count-1}lit(e,t,n,r=0,i=1){return nt(this.lamps,e,t,this.light),this.corner(e.x,e.y,e.z,n[0]*this.light[0]*i,n[1]*this.light[1]*i,n[2]*this.light[2]*i,r)}tri(e,t,n){this.index.push(e,t,n)}add(e,t,n){let r=e.getAttribute(`position`),i=e.getAttribute(`normal`),a=this.count;this.nm.getNormalMatrix(t);let{v:o,n:s,local:c,localN:l,tint:u}=this;for(let e=0;e<r.count;e++){c.fromBufferAttribute(r,e),l.fromBufferAttribute(i,e),n.warp?.(c),o.copy(c).applyMatrix4(t),s.copy(l).applyMatrix3(this.nm).normalize(),typeof n.color==`function`?n.color(u,o,s,c,l):(u[0]=n.color[0],u[1]=n.color[1],u[2]=n.color[2]);let a=typeof n.sway==`function`?n.sway(o,c):n.sway??0;n.glow?this.corner(o.x,o.y,o.z,u[0]*n.glow,u[1]*n.glow,u[2]*n.glow,a):this.lit(o,s,u,a,n.shadow?.(o)??1)}let d=e.getIndex();if(d)for(let e=0;e<d.count;e++)this.index.push(a+d.getX(e));else for(let e=0;e<r.count;e++)this.index.push(a+e)}geometry(){let e=new ae;return e.setAttribute(`position`,new a(this.pos,3)),e.setAttribute(`color`,new a(this.col,3)),e.setAttribute(`sway`,new a(this.sway,1)),e.setIndex(this.index),e.computeBoundingSphere(),e}},it=[[[0,7.6],[.5,5.6],[1.3,3.9],[1.9,2.4]],[[-.6,-1.3],[-2.2,-2.6],[-3.4,-3.7]],[[5,.6],[6.2,1.5],[7.2,2.1]]];function at(e,t){let n=1/0;for(let r of it)for(let i=0;i+1<r.length;i++){let[a,o]=r[i],[s,c]=r[i+1],l=s-a,u=c-o,d=Math.min(1,Math.max(0,((e-a)*l+(t-o)*u)/(l*l+u*u)));n=Math.min(n,Math.hypot(e-a-l*d,t-o-u*d))}return n}var ot=[[2.4,-10.1,5.6,`fir`],[4.7,-9.2,7,`fir`],[6.6,-7.9,5.2,`fir`],[8.3,-5.6,6.2,`fir`],[-8.7,-1.9,6.4,`fir`],[-9.3,.9,5,`fir`],[-9,-7,5.8,`fir`],[-7.4,3.9,4.2,`round`],[-5,6.4,3.6,`round`],[4.9,6.5,3.9,`round`],[9.4,-2.6,4.4,`round`]],st=[[-1.3,7.7],[2.1,5.3],[.3,3.4],[-2.9,-1.4],[9.1,2.9],[-1.6,-9.6]],ct=[[-.9,1.9],[5.1,1.6],[5,-2.7],[1.3,-3.9]],lt=[...[.95,3.2,5.25].map(e=>[U.x+Math.sin(e)*2.05,U.z+Math.cos(e)*2.05,e,1.9]),[-.4,-9.4,Math.atan2(.42,.91),1.7]],ut={x:U.x-2.9,z:U.z+1.5},dt=[[-6.6,7,.55],[-7.3,6.4,.3],[6.9,6.6,.5],[7.6,6,.28],[10.2,-1.2,.45],[-10.4,-3.2,.6],[-10,-4.1,.3],[-2.6,-10.9,.5],[5.6,-10.3,.42],[-6.4,-2.9,.4],[4.8,-3.9,.36],[-3.4,9.4,.4],[3.3,9.3,.34],[-.2,-6.6,.3],[-8.2,-5.6,.45],[9.6,4.6,.38]],ft=2.4,pt=1.52,mt=[{x:H.x,z:H.z,r:.95},{x:U.x,z:U.z,r:.85},{x:ut.x,z:ut.z,r:.45},...ot.map(([e,t])=>({x:e,z:t,r:.4})),...st.map(([e,t])=>({x:e,z:t,r:.22})),...ct.map(([e,t])=>({x:e,z:t,r:.2})),...lt.flatMap(([e,t,n,r])=>[-.3,0,.3].map(i=>({x:e+Math.cos(n)*r*i,z:t-Math.sin(n)*r*i,r:.36}))),...[-2,-1,0,1,2].map(e=>({x:W.x+e*.9,z:W.z-.15,r:.5})),...dt.filter(([,,e])=>e>=.4).map(([e,t,n])=>({x:e,z:t,r:n*.95}))],ht=`0.99955`,gt=`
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
`,_t=`
uniform vec2 uSunH;
vec2 glowOf(vec2 h) {
  float s = dot(h, uSunH) * 0.5 + 0.5;
  return vec2(s * s, pow(s, 7.0));
}
vec3 horizonOf(vec2 glow) {
  return mix(mix(vec3(0.115, 0.10, 0.20), vec3(0.80, 0.27, 0.19), glow.x), vec3(1.0, 0.58, 0.21), glow.y);
}
`,vt=2048,yt=512,bt=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
}
`,xt=`
varying vec2 vUv;
uniform vec3 uMoon;
${gt}
${_t}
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
`,St=`
uniform sampler2D uSky;
uniform sampler2D uHills;
uniform vec3 uMoon;
uniform float uTime;
${gt}
${_t}
// d: which way (unit, y >= 0). rgb: the sky's colour there, a: how much cloud
vec4 skyAt(vec3 d, float round_) {
  vec4 t = texture2D(uSky, vec2(round_, sqrt(clamp(d.y, 0.0, 1.0))));
  return vec4(t.rgb * t.rgb, t.a);
}
vec3 hillsOver(vec3 c, vec3 d, float round_, float aa) {
  float el = d.y / max(length(d.xz), 1e-4);
  vec2 ridge = texture2D(uHills, vec2(round_, 0.5)).rg * ${.16.toFixed(2)};
  vec3 hor = horizonOf(glowOf(normalize(d.xz + vec2(1e-5))));
  c = mix(c, mix(hor, vec3(0.07, 0.065, 0.16), 0.62), smoothstep(ridge.x + aa, ridge.x - aa, el));
  return mix(c, mix(hor, vec3(0.022, 0.028, 0.075), 0.86), smoothstep(ridge.y + aa, ridge.y - aa, el));
}
`,Ct=`
varying vec3 vDir;
void main() {
  vDir = position;
  // only which way the camera looks: the sky is never nearer or farther
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}
`,wt=`
varying vec3 vDir;
${St}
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
  float disc = smoothstep(${ht} - edge, ${ht} + edge, md) * (0.35 + 0.65 * clear);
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
`,Tt=6,Et=`
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,Dt=`
varying vec3 vW;
uniform vec2 uMiddle;
uniform vec4 uLamps[${Tt}];
${St}
float shoreR(float t) {
  return ${Re.r.toFixed(3)}${Re.w.map(([e,t,n])=>` + ${e.toFixed(3)} * sin(${t.toFixed(1)} * t + ${n.toFixed(3)})`).join(``)};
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
  vec3 col = mix(body, sky, fres);
  // the moon in the water, and its road
  float md = max(dot(R, uMoon), 0.0);
  col += vec3(1.0, 0.95, 0.86) * (pow(md, 2200.0) * 1.2 + pow(md, 180.0) * 0.5);
  // the lanterns, drawn out long by the waves
  for (int i = 0; i < ${Tt}; i++) {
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
`,Ot=`
attribute float sway;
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
  gl_Position = projectionMatrix * mvPosition;
  vCol = color;
  #include <fog_vertex>
}
`,kt=`
varying vec3 vCol;
#include <common>
#include <fog_pars_fragment>
void main() {
  gl_FragColor = vec4(vCol, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`,At={glow:0,firefly:1,spark:2,petal:3},jt=`
attribute vec3 iPos;
attribute vec4 iPar;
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
  if (iPar.z > 0.5) a *= smoothstep(0.4, 1.6, -mv.z);
  // a little toward the camera, so a lantern's glow is over the lantern
  mv.xyz *= 1.0 - min(0.3, iPar.x * 0.25) / max(length(mv.xyz), 0.5);
  mv.xy += position.xy * iPar.x;
  gl_Position = projectionMatrix * mv;
  vUv = position.xy * 2.0;
  vCol = vec4(iCol, a);
}
`,Mt=`
varying vec2 vUv;
varying vec4 vCol;
void main() {
  float r2 = dot(vUv, vUv);
  float g = exp(-r2 * 5.0) * 0.55 + exp(-r2 * 38.0) * 0.6;
  g *= 1.0 - smoothstep(0.7, 1.0, r2);
  gl_FragColor = vec4(vCol.rgb, g * vCol.a);
}
`,Nt=`
uniform vec3 uAt;
uniform vec2 uSize;
varying vec2 vUv;
void main() {
  vec3 right = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
  vec3 w = uAt + right * position.x * uSize.x + vec3(0.0, (position.y + 0.5) * uSize.y, 0.0);
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}
`,Pt=`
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
`,Ft=new u(0,1,0);function q(e,t,n,r=0,i=1,a=i,o=i,s=0,c=0){return new ce().compose(new u(e,t,n),new x().setFromEuler(new l(s,r,c,`YXZ`)),new u(i,a,o))}function J(e,t,n,i,a,o,s=7){let c=n.clone().sub(t),l=c.length(),d=new ce().compose(t.clone().add(n).multiplyScalar(.5),new x().setFromUnitVectors(Ft,c.divideScalar(l)),new u(1,l,1));e.add(new r(a,i,1,s,1),d,o)}var Y=(e,t,n)=>new u(e,t,n);function X(e,t){return{color:(n,r,i,a,o)=>{let s=Math.abs(o.y)>.9?t:e;n[0]=s[0],n[1]=s[1],n[2]=s[2]}}}var Z=[.105,.07,.05],It=[.27,.19,.125],Q=[.14,.095,.065],$=[.3,.285,.27];function Lt(e){let t=Pe(68),i=[],o=[],l=(e,t,n,r=4.2,a=1.5)=>{i.push({x:e,y:t,z:n,c:$e,i:r,k:.9,range:9.5}),o.push({x:e,y:t,z:n,size:a,kind:At.glow,w:.12,c:[1,.56,.22]})},f=G(U.x,U.z);i.push({x:U.x,y:f+.55,z:U.z,c:et,i:5.5,k:.55,range:11}),o.push({x:U.x,y:f+.5,z:U.z,size:3.2,kind:At.glow,w:.3,c:[1,.4,.1]});for(let e=0;e<14;e++)o.push({x:U.x,y:f+.3,z:U.z,size:.07+t()*.05,kind:At.spark,w:0,c:[1,.55,.15]});let p=st.map(([e,t])=>{let n=G(e,t);return{x:e,z:t,y:n,top:n+2.25}});for(let e of p)l(e.x+.34,e.top-.32,e.z);let m=[[-K.endHalf+.12,K.z1-.12,1.75],[K.endHalf-.12,K.z1-.12,1.75],[-K.half+.06,9.3,1.55],[K.half-.06,10.7,1.55]];for(let[e,t,n]of m)l(e,K.y+n+.1,t,3.4,1.3);let h=G(H.x,H.z),g=[.5,2.6,4.6].map(e=>({x:H.x+Math.sin(e)*2,y:h+2.7,z:H.z+Math.cos(e)*2}));for(let e of g)l(e.x,e.y,e.z,4,1.5);let se=ct.map(([e,t])=>({x:e,z:t,y:G(e,t),top:G(e,t)+3.1})),ce=(e,t,n)=>Y(H.x+Math.sin(e)*n,h+t,H.z+Math.cos(e)*n),y=se.map(e=>Y(e.x,e.top-.05,e.z)),le=[[ce(.9,3.9,1.6),y[0]],[y[0],y[1]],[y[1],y[2]],[y[2],y[3]],[y[3],ce(1.75,4,1.7)],[y[0],y[2]]],ue=(e,t,n)=>{let r=e.clone().lerp(t,n);return r.y-=e.distanceTo(t)*.11*4*n*(1-n),r},x=[];for(let[e,t]of le){let n=Math.max(3,Math.round(e.distanceTo(t)/.5));for(let r=1;r<n;r++)x.push(ue(e,t,r/n))}x.forEach((e,t)=>{o.push({x:e.x,y:e.y-.05,z:e.z,size:.34,kind:At.glow,w:.05,c:[1,.68,.36]}),t%3==0&&i.push({x:e.x,y:e.y-.05,z:e.z,c:$e,i:1.5,k:.8,range:6.5})});let S=ut;l(S.x,G(S.x,S.z)+.62,S.z,2.2,.9);let C=new rt(i),w=new rt(i),me=(e,t,n)=>{let r=V(t,n),i=Ie(t*.9,n*.9),a=I(t*.23+7,n*.23+3),o=L(.5,-.3,r),s=[R(.4,.2,o)+i*.06,R(.34,.17,o)+i*.05,R(.24,.13,o)+i*.03],c=[R(.085,.17,a)+i*.04,R(.23,.29,a)+i*.07,R(.085,.07,a)+i*.02],l=[.23+i*.06,.17+i*.05,.11+i*.03],u=L(.9,2.3,r+(i-.5)*1.2),d=Math.hypot(t-U.x,n-U.z),f=1-L(.3,.85,at(t,n)+(i-.5)*.35);f=Math.max(f,1-L(3,3.7,d+(i-.5)*.5),1-L(.4,1.3,Math.hypot(t-W.x,n-W.z-1.6)-1));for(let t=0;t<3;t++)e[t]=R(R(s[t],c[t],u),l[t],f*u);let p=1-L(.3,.75,d);for(let t=0;t<3;t++)e[t]*=1-p*.75;return{grass:u*(1-f)}},he=[{x:H.x,z:H.z,r:5.2,k:.3}];for(let[e,t,n,r]of ot)he.push({x:e,z:t,r:r===`fir`?n*.3:n*.42,k:.38});let ge=e=>{let t=1;for(let n of he)t*=1-n.k*(1-L(n.r*.35,n.r,Math.hypot(e.x-n.x,e.z-n.z)));return t};{let e=.4,t=new Int32Array(6889).fill(-1),n=new u,r=new u,i=[0,0,0];for(let a=0;a<=82;a++)for(let o=0;o<=82;o++){let s=(o-41)*e+z,c=(a-41)*e+B;if(V(s,c)<-1.7)continue;let l=.15;n.set(s,G(s,c),c),r.set(G(s-l,c)-G(s+l,c),2*l,G(s,c-l)-G(s,c+l)).normalize(),me(i,s,c),t[a*83+o]=C.lit(n,r,i,0,ge(n))}for(let e=0;e<82;e++)for(let n=0;n<82;n++){let r=t[e*83+n],i=t[e*83+n+1],a=t[(e+1)*83+n],o=t[(e+1)*83+n+1];r<0||i<0||a<0||o<0||(C.tri(r,a,i),C.tri(i,a,o))}}let _e=new re(1,1),T=new re(1,2),ve=(e,n,r,i=.35,a=1)=>{let o=t()*100,s=new re(1,1),c=s.getAttribute(`position`),l=new u;for(let e=0;e<c.count;e++)l.fromBufferAttribute(c,e),l.multiplyScalar(.72+.5*I(l.x*1.7+o,l.y*1.7+l.z*1.3+o)),c.setXYZ(e,l.x,l.y,l.z);s.computeVertexNormals();let d=.8+t()*.4;C.add(s,q(e,G(e,n)+r*(.6-i),n,t()*6.3,r*(.9+t()*.5),r*.62,r),{color:[$[0]*d*a,$[1]*d*a,$[2]*d*a*1.04]})};{let e=new r(1,1.08,1,7,1);for(let[n,r]of[[1.25,7],[1.85,10],[2.45,13],[3.05,16]])for(let i=0;i<r;i++){let a=i/r*Math.PI*2+n*1.7+(t()-.5)*.15,o=U.x+Math.sin(a)*(n+(t()-.5)*.1),s=U.z+Math.cos(a)*(n+(t()-.5)*.1),c=.5+t()*.25,l=.25+t()*.07;C.add(e,q(o,G(o,s)+.012,s,t()*6.3,l*(1+t()*.25),.06,l),{color:[$[0]*c,$[1]*c,$[2]*c]})}let n=it[0];for(let r=0;r+1<n.length;r++)for(let i=.1;i<1;i+=.36){let a=R(n[r][0],n[r+1][0],i)+(t()-.5)*.2,o=R(n[r][1],n[r+1][1],i)+(t()-.5)*.1,s=.5+t()*.22;C.add(e,q(a,G(a,o)+.01,o,t()*6.3,.34+t()*.08,.06,.27+t()*.06),{color:[$[0]*s,$[1]*s,$[2]*s]})}for(let e=0;e<9;e++){let n=e/9*Math.PI*2;ve(U.x+Math.sin(n)*.6,U.z+Math.cos(n)*.6,.17+t()*.05,.2,.8)}for(let e=0;e<5;e++){let t=e/5*Math.PI*2+.4;J(C,Y(U.x+Math.sin(t)*.36,f+.03,U.z+Math.cos(t)*.36),Y(U.x-Math.sin(t)*.05,f+.46,U.z-Math.cos(t)*.05),.07,.055,X([.05,.035,.03],[.35,.16,.06]),6)}for(let e=0;e<9;e++){let e=t()*6.3,n=t()*.3;C.add(_e,q(U.x+Math.sin(e)*n,f+.05,U.z+Math.cos(e)*n,t()*6,.07+t()*.05,.04),{color:[1,.36+t()*.2,.06],glow:1})}for(let[e,t,n]of dt)ve(e,t,n)}{let e=new v(1,1,1),n=(n,r,i,a,o=0)=>{let s=.8+t()*.4;C.add(e,q(n+(t()-.5)*.03,r-.025,i,(t()-.5)*.012,a+(t()-.5)*.06,.05,.215,o),{color:[It[0]*s,It[1]*s,It[2]*s]})},r=K.z0-K.ramp,i=G(0,r),a=-Math.atan2(K.y-i,K.ramp);for(let e=r+.12;e<K.z0;e+=.235)n(0,R(i,K.y,(e-r)/K.ramp)+.005,e,K.half*2,a);for(let e=K.z0+.12;e<K.z1;e+=.235)n(0,K.y,e,(e>K.endZ?K.endHalf:K.half)*2);for(let t of[-K.half+.2,K.half-.2])C.add(e,q(t,K.y-.12,(K.z0+K.z1)/2,0,.1,.14,K.z1-K.z0),{color:Q});for(let t of[K.endZ+.15,K.z1-.2])C.add(e,q(0,K.y-.12,t,0,K.endHalf*2-.2,.14,.1),{color:Q});let o=[];for(let e=K.z0+.4;e<K.endZ;e+=1.45)o.push([-K.half+.06,e],[K.half-.06,e]);for(let e of[-K.endHalf+.12,0,K.endHalf-.12])o.push([e,K.z1-.12]);o.push([-K.endHalf+.12,K.endZ+.12],[K.endHalf-.12,K.endZ+.12]);for(let[e,t]of o){let n=m.find(n=>Math.abs(n[0]-e)<.3&&Math.abs(n[1]-t)<.5);J(C,Y(e,-1.2,t),Y(e,K.y+(n?n[2]:.16),t),.085,.07,X(Q,[.3,.22,.14]))}}let E=new r(.115,.095,.27,6,2),ye=new r(.05,.14,.06,6,1),be={color:(e,t,n,r)=>{let i=1-Math.min(1,Math.abs(r.y)/.135);e[0]=1,e[1]=R(.42,.86,i),e[2]=R(.12,.56,i)},glow:1.3},xe=(e,t,n,r=1)=>{C.add(E,q(e,t,n,0,r),be),C.add(ye,q(e,t+.165*r,n,0,r),{color:Q}),C.add(ye,q(e,t-.155*r,n,0,r*.7,r*.6,r*.7,Math.PI),{color:Q})};for(let e of p)J(C,Y(e.x,e.y-.2,e.z),Y(e.x,e.top,e.z),.065,.05,X(Q,[.3,.22,.14])),J(C,Y(e.x-.08,e.top-.1,e.z),Y(e.x+.42,e.top-.02,e.z),.03,.025,{color:Q},5),J(C,Y(e.x+.34,e.top-.03,e.z),Y(e.x+.34,e.top-.16,e.z),.008,.008,{color:Q},4),xe(e.x+.34,e.top-.32,e.z);for(let[e,t,n]of m)xe(e,K.y+n+.1,t,.9);for(let e of g)J(C,Y(e.x,e.y+.17,e.z),Y(e.x,e.y+1.35,e.z),.008,.008,{color:Q},4),xe(e.x,e.y,e.z,1.1);for(let e of se)J(C,Y(e.x,e.y-.2,e.z),Y(e.x,e.top,e.z),.06,.04,X(Q,[.3,.22,.14]));{let e=new c(.035,0);for(let[e,t]of le){let n=Math.max(3,Math.round(e.distanceTo(t)/.5));for(let r=0;r<n;r++)J(C,ue(e,t,r/n),ue(e,t,(r+1)/n),.007,.007,{color:[.03,.03,.035],glow:1},3)}for(let t of x)C.add(e,q(t.x,t.y-.05,t.z),{color:[1,.8,.5],glow:1.3})}{let e=new r(.19,.2,1,9,1),n=new fe(1,12,8),i=[[.5,.14,.09],[.55,.36,.07],[.07,.25,.27],[.62,.55,.45]],a=0;for(let[r,o,s,c]of lt){let l=G(r,o),u=Y(Math.cos(s),0,-Math.sin(s));C.add(e,q(r,l+.36,o,s,1,c,1,0,Math.PI/2),X(Z,[.42,.3,.17]));for(let n of[-1,1]){let i=r+u.x*n*c*.32,a=o+u.z*n*c*.32;C.add(e,q(i,l+.08,a,t()*3,.85,.24,.85),X(Z,[.42,.3,.17]))}let d=i[a++%i.length],f=r+u.x*(t()-.5)*c*.5,p=o+u.z*(t()-.5)*c*.5;C.add(n,q(f,l+.58,p,t()*3,.24,.07,.24),{color:d})}let o=G(S.x,S.z);C.add(e,q(S.x,o+.2,S.z,.4,1.7,.44,1.7),X(Z,[.42,.3,.17])),xe(S.x,o+.62,S.z,.8),C.add(n,q(-.8,K.y+.06,K.z1-.7,.3,.27,.07,.27),{color:i[2]}),C.add(n,q(.5,K.y+.06,K.z1-.6,1.1,.27,.07,.27),{color:i[0]})}{let e=new v(1,1,1),t=G(W.x,W.z)+pt;C.add(e,q(W.x,t,W.z,0,3.84,2.6399999999999997,.1),{color:[.2,.135,.09]});for(let e of[-1,1]){let n=W.x+e*1.82;J(C,Y(n,G(n,W.z)-.2,W.z-.02),Y(n,t+ft/2+.3,W.z-.02),.07,.06,X(Q,[.3,.22,.14])),J(C,Y(n,G(n,W.z-.9)-.1,W.z-.9),Y(n,t+.3,W.z-.05),.05,.04,{color:Q},5)}}let D=(e,n,r,i,a,o,s,c,l)=>{let u=t()*50,d=c[Math.floor(t()*c.length)];e.add(n,q(r,i,a,t()*6.3,o,o*s,o),{warp:e=>void e.multiplyScalar(.8+.42*I(e.x*2.1+u,e.y*2.1+e.z*1.7+u)),color:(e,t,n)=>{let r=(.7+.3*n.y)*(.85+.3*I(t.x*1.1+u,t.z*1.1+t.y*.7));e[0]=d[0]*r,e[1]=d[1]*r,e[2]=d[2]*r},sway:l})},Se=[];{let e=[[.8,.42,.52],[.88,.56,.62],[.72,.36,.5],[.92,.7,.72]],n=Y(H.x,h-.2,H.z),r={color:(e,t)=>{let n=.75+.5*I(Math.atan2(t.x-H.x,t.z-H.z)*4,t.y*.5);e[0]=Z[0]*n*1.15,e[1]=Z[1]*n,e[2]=Z[2]*n}};J(C,n,n.clone().add(Y(0,.7,0)),.82,.56,r,12),J(C,n.clone().add(Y(0,.6,0)),n.clone().add(Y(.12,1.9,.05)),.57,.46,r,12);let i=n.clone().add(Y(.1,3.1,-.05));J(C,n.clone().add(Y(.12,1.85,.05)),i,.46,.38,r,12);for(let n=0;n<7;n++){let a=n/7*Math.PI*2+.35+(t()-.5)*.3,o=2.6+t()*1,s=i.clone().add(Y(Math.sin(a)*o*.5,.9+t()*.3,Math.cos(a)*o*.5)),c=i.clone().add(Y(Math.sin(a)*o,1.5+t()*.9,Math.cos(a)*o));J(C,i.clone().add(Y(0,-.3,0)),s,.22,.14,r,7),J(C,s,c,.14,.05,r,6);let l=s.clone().add(Y(Math.sin(a+1.1)*.9,.9,Math.cos(a+1.1)*.9));J(C,s,l,.07,.03,r,5);for(let n=0;n<6;n++){let r=t()*Math.PI*2,i=n===0?0:.7+t()*.9;D(w,T,c.x+Math.sin(r)*i,c.y+.25+(t()-.35)*1.1,c.z+Math.cos(r)*i,.85+t()*.55,.78,e,.8)}D(w,T,l.x,l.y+.3,l.z,.9+t()*.3,.78,e,.8),D(w,_e,R(s.x,c.x,.5),R(s.y,c.y,.5)+.45,R(s.z,c.z,.5),.7+t()*.3,.75,e,.8),Se.push(c)}for(let[t,n,r,a]of[[0,3.3,0,1.6],[1.1,2.7,.8,1.4],[-1,2.8,-.7,1.4],[.2,2.5,-1.3,1.2],[-.5,2.4,1.2,1.2]])D(w,T,i.x+t,i.y+n,i.z+r,a,.75,e,.8)}for(let e=0;e<46;e++){let n=Se[e%Se.length],r=n.x+(t()-.5)*3.4,i=n.z+(t()-.5)*3.4,a=n.y-.4+t()*.8;o.push({x:r,y:a,z:i,size:.05+t()*.03,kind:At.petal,w:Math.max(1,a-G(r,i)-.15),c:[1,.62,.7]})}{let e=new ee(1,1,9,1),n=[[.03,.085,.07],[.04,.1,.075],[.025,.075,.07]],r=[[.07,.19,.07],[.1,.22,.06],[.055,.16,.075]];for(let[i,a,o,s]of ot){let c=G(i,a)-.15;if(s===`fir`){J(C,Y(i,c,a),Y(i,c+o*.5,a),.17,.09,X(Z,Z),6);let r=n[Math.floor(t()*n.length)];for(let n=0;n<5;n++){let s=n/4,l=R(o*.27,o*.085,s),u=R(o*.34,o*.26,s),d=c+o*R(.2,.74,s)+u/2,f=t()*9;w.add(e,q(i+(t()-.5)*.08,d,a+(t()-.5)*.08,t()*6.3,l,u,l,(t()-.5)*.06),{color:(e,t,n)=>{let i=(.7+.3*n.y)*(.8+.4*I(t.x*3+f,t.y*3+t.z*2));e[0]=r[0]*i,e[1]=r[1]*i,e[2]=r[2]*i},warp:e=>{e.y<0&&e.multiplyScalar(1+(I(Math.atan2(e.x,e.z)*2.2+f,f)-.5)*.35)},sway:e=>(e.y-c)/o*.5})}}else{J(C,Y(i,c,a),Y(i+.08,c+o*.55,a),.15,.09,X([.2,.18,.16],Z),6);let e=c+o*.7;D(w,T,i,e,a,o*.3,.85,r,.6);for(let n=0;n<4;n++){let s=n/4*Math.PI*2+t();D(w,_e,i+Math.sin(s)*o*.2,e+(t()-.6)*o*.2,a+Math.cos(s)*o*.2,o*(.18+t()*.06),.8,r,.6)}}}for(let[e,n,i]of[[-6,7.4,.6],[6.3,7.1,.55],[-9.6,-2.6,.7],[9,4,.6],[-2,-10.2,.6],[6,-9.6,.65],[-7.2,-6.6,.7],[-5.9,-2.2,.5],[8.6,-4,.6],[-3,8.6,.5],[3.9,8.4,.5],[9.6,.4,.5]]){let a=G(e,n);D(w,_e,e,a+i*.45,n,i,.7,r,.3),D(w,_e,e+i*.7,a+i*.3,n+(t()-.5)*i,i*.65,.7,r,.3)}}{let e=new u,n=[0,0,0],a=[0,0,0],o=new u(0,1,0),s=(e,t,n,r,i,a,o,s,c)=>{let l=Math.cos(a)*i,u=Math.sin(a)*i,d=w.corner(e-l,t,n-u,s[0],s[1],s[2],0),f=w.corner(e+l,t,n+u,s[0],s[1],s[2],0),p=w.corner(e-Math.sin(a)*o,t+r,n+Math.cos(a)*o,c[0],c[1],c[2],r*1.6);w.tri(d,f,p)},c=0;for(let r=0;r<6e4&&c<7e3;r++){let r=z+(t()-.5)*26,l=B+(t()-.5)*26;if(V(r,l)<1.1||Ue(r,l)>-1)continue;let{grass:u}=me(a,r,l);if(u<.55||t()>u)continue;let d=G(r,l);e.set(r,d,l),nt(i,e,o,n);let f=ge(e),p=I(r*.5+20,l*.5+31),m=[a[0]*n[0]*f*.8,a[1]*n[1]*f*.8,a[2]*n[2]*f*.8],ee=[(a[0]*1.5+.03)*n[0]*f,(a[1]*1.45+.03)*n[1]*f,a[2]*1.2*n[2]*f];for(let e=0;e<3;e++){let e=(.12+t()*.16)*(.7+p*1.3);s(r+(t()-.5)*.16,d-.01,l+(t()-.5)*.16,e,.022+t()*.014,t()*Math.PI,(t()-.5)*e*.7,m,ee)}if(c++,p>.56&&t()<.07){let e=t()<.5?[.95,.92,.8]:t()<.5?[.95,.8,.4]:[.75,.66,.95],i=d+.2+t()*.14,a=1.25,o=.018+t()*.012,s=e[0]*(n[0]*a+.05),c=e[1]*(n[1]*a+.05),u=e[2]*(n[2]*a+.05),f=[w.corner(r-o,i,l,s,c,u,.3),w.corner(r,i+o*.5,l-o,s,c,u,.3),w.corner(r+o,i,l,s,c,u,.3),w.corner(r,i+o*.5,l+o,s,c,u,.3)];w.tri(f[0],f[1],f[2]),w.tri(f[0],f[2],f[3])}}let l=new r(.022,.022,.16,5,1),d=(r,a)=>{let c=Math.max(G(r,a),-.13);e.set(r,.62,a),nt(i,e,o,n);let u=.9+t()*.7,d=[.06*n[0],.09*n[1],.04*n[2]],f=[.16*n[0],.2*n[1],.07*n[2]],p=(t()-.5)*.3,m=t()*Math.PI;s(r,c,a,u,.014,m,p,d,f),s(r+.04,c,a+.03,u*.8,.016,m+1.3,-p,d,f),t()<.55&&w.add(l,q(r-Math.sin(m)*p*.93,c+u*.93,a+Math.cos(m)*p*.93),{color:[.2,.11,.06],sway:u*1.5})};for(let[e,n,r,i]of[[-3.3,9.6,26,1.5],[3.4,9.5,22,1.4],[-10.6,.6,20,1.5],[9.9,-4.4,16,1.2],[3.6,-11.4,14,1.2]])for(let a=0;a<r;a++){let r=e+(t()-.5)*i*2,a=n+(t()-.5)*i*2,o=V(r,a);o>.5||o<-1.3||Ue(r,a)>-1||d(r,a)}}for(let e=0;e<70;e++){let e=t()*Math.PI*2,n=3+t()*8,r=z+Math.sin(e)*n,i=B+Math.cos(e)*n;V(r,i)<-.5||Math.hypot(r-U.x,i-U.z)<3||o.push({x:r,y:Math.max(G(r,i),Le)+.5+t()*1.4,z:i,size:.13+t()*.07,kind:At.firefly,w:0,c:[.75,1,.35]})}let Ce=new rt(i),O={x:-3.45,z:12.3};{let e=new ae,t=[],n=[];for(let e=0;e<=14;e++){let r=e/14*2-1,i=r>0?.6*(1-r**2.2)**.7:.6*(1-.3*r*r),a=.3+.06*r*r+.14*Math.max(0,r)**2;for(let o=0;o<=8;o++){let s=o/8*2-1;if(t.push(s*i,a-.4*(1-Math.abs(s)**2.4)*(1-.45*Math.max(0,r)**3),r*1.55),e<14&&o<8){let t=e*9+o;n.push(t,t+1,t+8+1,t+1,t+8+2,t+8+1)}}}e.setAttribute(`position`,new a(t,3)),e.setIndex(n),e.computeVertexNormals();let r=q(O.x,.06,O.z,.12),i=e=>({color:e});Ce.add(e,r,i((e,t,n,r)=>{let i=r.y>.16;e[0]=i?.36:.5,e[1]=i?.07:.46,e[2]=i?.06:.38}));let o=new v(1,1,1);for(let e of[-.55,.35])Ce.add(o,r.clone().multiply(q(0,.22,e,0,1.05,.035,.2)),i(It));Ce.add(o,r.clone().multiply(q(0,.2,-1.53,0,.82,.3,.04)),i([.36,.07,.06]))}let k={value:0},A=new s,we=[],j=e=>(we.push(e),e),M=()=>({...te.clone(pe.fog),uTime:k}),Te=j(new b({vertexShader:Ot,fragmentShader:kt,uniforms:M(),vertexColors:!0,fog:!0})),N=j(new b({vertexShader:Ot,fragmentShader:kt,uniforms:M(),vertexColors:!0,fog:!0,side:2})),Ee=new n(j(C.geometry()),Te),De=new n(j(w.geometry()),N);De.geometry.boundingSphere.radius+=.5;let Oe=j(Ce.geometry());Oe.translate(-O.x,-.12,-O.z);let P=new n(Oe,N);P.position.set(O.x,Le,O.z),A.add(Ee,De,P);let ke=j(Rt(e)),Ae={uSunH:{value:Ke},uMoon:{value:Je},uTime:k,uSky:{value:ke.texture},uHills:{value:j(zt())}},F=new n(j(new v(2,2,2)),j(new b({vertexShader:Ct,fragmentShader:wt,uniforms:Ae,side:1,depthTest:!1,depthWrite:!1})));F.frustumCulled=!1,F.renderOrder=-1e3,A.add(F);let je=i.filter(e=>e.c===$e&&e.i>3).map(e=>({l:e,d:-V(e.x,e.z)})).sort((e,t)=>t.d-e.d).slice(0,Tt).map(({l:e})=>new d(e.x,e.y,e.z,.8));for(;je.length<Tt;)je.push(new d(0,-100,0,0));let Me=j(new ie(192,72));Me.rotateX(-Math.PI/2);let Ne=new n(Me,j(new b({vertexShader:Et,fragmentShader:Dt,uniforms:{...Ae,uMiddle:{value:new _(z,B)},uLamps:{value:je}}})));Ne.position.y=Le,A.add(Ne);{let e=new ne(1,1),r=j(new de);r.setIndex(e.getIndex()),r.setAttribute(`position`,e.getAttribute(`position`));let i=new Float32Array(o.length*3),a=new Float32Array(o.length*4),s=new Float32Array(o.length*3);o.forEach((e,n)=>{i.set([e.x,e.y,e.z],n*3),a.set([e.size,t(),e.kind,e.w],n*4),s.set(e.c,n*3)}),r.setAttribute(`iPos`,new oe(i,3)),r.setAttribute(`iPar`,new oe(a,4)),r.setAttribute(`iCol`,new oe(s,3)),r.instanceCount=o.length;let c=j(new b({vertexShader:jt,fragmentShader:Mt,uniforms:{uTime:k},transparent:!0,depthWrite:!1,blending:2})),l=new n(r,c);l.frustumCulled=!1,l.renderOrder=2,A.add(l);let d=new n(j(new ne(1,1)),j(new b({vertexShader:Nt,fragmentShader:Pt,uniforms:{uTime:k,uAt:{value:new u(U.x,f+.08,U.z)},uSize:{value:new _(.95,1.25)}},transparent:!0,depthWrite:!1,blending:2})));d.frustumCulled=!1,d.renderOrder=1,A.add(d)}return{group:A,frame(e){k.value+=e;let t=k.value;P.position.y=Le+Math.sin(t*.9)*.022,P.rotation.set(Math.sin(t*.53)*.012,0,Math.sin(t*.7)*.022)},dispose(){for(let e of we)e.dispose()}}}function Rt(e){let t=new o(vt,yt,{depthBuffer:!1,magFilter:h,minFilter:h,wrapS:i,wrapT:C,generateMipmaps:!1}),r=new b({vertexShader:bt,fragmentShader:xt,uniforms:{uSunH:{value:Ke},uMoon:{value:Je}},depthTest:!1,depthWrite:!1}),a=new ne(1,1),s=new n(a,r);s.frustumCulled=!1;let c=new S;c.add(s);let l=e.getRenderTarget();try{e.setRenderTarget(t),e.render(c,new ue)}finally{e.setRenderTarget(l)}return a.dispose(),r.dispose(),t}function zt(){let e=1024,n=new Uint8Array(e*4);for(let t=0;t<e;t++){let r=(t/e-.5)*Math.PI*2,i=Math.sin(r),a=Math.cos(r),o=.03+.1*Ie(i*2.6+4,a*2.6+4),s=.01+.055*Ie(i*4.3+21,a*4.3+21);n[t*4]=Math.round(o/.16*255),n[t*4+1]=Math.round(s/.16*255),n[t*4+3]=255}let r=new t(n,e,1,g);return r.magFilter=r.minFilter=h,r.wrapS=i,r.needsUpdate=!0,r}var Bt={x:W.x,y:G(W.x,W.z)+pt,z:W.z+.06},Vt=[...lt.flatMap(([e,t,n,r])=>[-.28,0,.28].map(i=>({x:e+Math.cos(n)*r*i,z:t-Math.sin(n)*r*i,y:G(e,t)+.56,ry:n+Math.PI,kind:`log`}))),{x:-.8,z:K.z1-.7,y:K.y+.1,ry:0,kind:`cushion`},{x:.5,z:K.z1-.6,y:K.y+.1,ry:0,kind:`cushion`}];function Ht(e){return{sky:1776186,fog:e?{color:2762312,near:70,far:260}:{color:2762312,near:14,far:150},hemi:{sky:11842286,ground:7232880,intensity:1.25},sun:{color:16765094,intensity:1.1}}}var Ut=e=>typeof e==`number`&&Number.isFinite(e)?Math.min(1,Math.max(0,e)):1;function Wt(e){let t=e&&typeof e==`object`?e:{};return{sfx:Ut(t.spaceSfxVolume),music:Ut(t.spaceMusicVolume),ambient:Ut(t.spaceAmbientVolume)}}function Gt(){try{return Wt(JSON.parse(localStorage.getItem(`dcneo-settings-v1`)??`{}`))}catch{return Wt(null)}}var Kt=null;function qt(){if(!Kt){let e=w(Gt());Kt=e,typeof window<`u`&&window.addEventListener(`storage`,t=>{if(t.key!==`dcneo-settings-v1`)return;let n=Gt(),r=e.peek();(n.sfx!==r.sfx||n.music!==r.music||n.ambient!==r.ambient)&&(e.value=n)})}return Kt}var Jt=.5/3,Yt={x:2.2,z:-.4,near:2.6},Xt=null;function Zt(){try{let e=JSON.parse(localStorage.getItem(`dcneo-settings-v1`)??`{}`).speakerId;return typeof e==`string`?e:``}catch{return``}}function Qt(e,t,n){let r=e.createBuffer(2,Math.floor(t*e.sampleRate),e.sampleRate);for(let t=0;t<2;t++)n(r.getChannelData(t),e.sampleRate,t);return r}function $t(e,t,n){let r=e.createBufferSource();return r.buffer=t,r.loop=!0,r.connect(n),r.start(),r}function en(e,t,n,r,i){t.value=(n+r)/2;let a=e.createOscillator();a.frequency.value=1/i;let o=e.createGain();o.gain.value=(r-n)/2,a.connect(o).connect(t),a.start()}function tn(e,t,n,r){return Qt(e,9,(e,i,a)=>{let o=r,s=()=>((o=o*16807%2147483647)&65535)/65535,c=Math.floor(i*.017);for(let r=.2;r<8.6;r+=n*(.9+s()*.25)){s()<.18&&(r+=n*(2+s()*3));for(let n=0;n<3;n++){let o=Math.floor((r+n*.031)*i);for(let n=0;n<c&&o+n<e.length;n++){let r=Math.sin(Math.PI*n/c);e[o+n]+=Math.sin(2*Math.PI*t*n/i)*r*r*(a?.8:1)}}}})}function nn(){let e;try{e=new AudioContext({latencyHint:`playback`})}catch{return{at(){},stop(){}}}let t=Zt();t&&e.setSinkId?.(t).catch(()=>{});let n=e.createGain();n.gain.value=0,n.connect(e.destination),Xt??=me();let r=Xt,i=qt(),a=-1,o=_e(()=>{let t=i.value.ambient,o=a>=0&&t!==a;a=t,n.gain.setTargetAtTime(r.value?Jt*t:0,e.currentTime,r.value&&!o?1.2:.1)}),s=Qt(e,5,e=>{for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1});{let t=e.createBiquadFilter();t.type=`lowpass`,t.frequency.value=420,t.Q.value=.3;let r=e.createGain();en(e,r.gain,.1,.34,7.3),$t(e,s,t).playbackRate.value=.93,t.connect(r).connect(n);let i=e.createBiquadFilter();i.type=`bandpass`,i.frequency.value=1300,i.Q.value=.8;let a=e.createGain();en(e,a.gain,0,.05,3.1),$t(e,s,i),i.connect(a).connect(n)}for(let[t,r,i,a]of[[4350,.46,-.6,7],[4820,.61,.55,23]]){let o=e.createGain();o.gain.value=.02;let s=e.createStereoPanner();s.pan.value=i,$t(e,tn(e,t,r,a),o),o.connect(s).connect(n)}let c=e.createGain();c.gain.value=0,c.connect(n);{let t=Qt(e,7,(e,t)=>{let n=0;for(let t=0;t<e.length;t++)n+=(Math.random()*2-1-n)*.02,e[t]=n*1.6;for(let n=0;n<60;n++){let n=Math.floor(Math.random()*(e.length-t*.05)),r=Math.floor(t*(.002+Math.random()*.012)),i=.25+Math.random()*.6;for(let t=0;t<r;t++)e[n+t]+=(Math.random()*2-1)*i*Math.exp(-5*t/r)}}),n=e.createBiquadFilter();n.type=`highpass`,n.frequency.value=120,$t(e,t,n),n.connect(c)}let l=()=>void e.resume().catch(()=>{});window.addEventListener(`pointerdown`,l),window.addEventListener(`keydown`,l);let u=!1,d=-1;return{at(t,n){if(u)return;let r=Math.hypot(t-Yt.x,n-Yt.z)/Yt.near,i=.5/(1+r*r);Math.abs(i-d)<.004||(d=i,c.gain.setTargetAtTime(i,e.currentTime,.2))},stop(){u||(u=!0,o(),window.removeEventListener(`pointerdown`,l),window.removeEventListener(`keydown`,l),n.gain.setTargetAtTime(0,e.currentTime,.12),setTimeout(()=>void e.close().catch(()=>{}),600))}}}var rn=13.5,an=13,on={x:0,z:11.6,ry:Math.PI,yaw:Math.PI},sn={x:3.2,z:11},cn={bound(e){let t=Math.hypot(e.x,e.z);t>an&&(e.x*=an/t,e.z*=an/t);let n=e.x-sn.x,r=e.z-sn.z,i=Math.hypot(n,r);i<.6&&i>1e-4&&(e.x=sn.x+n/i*.6,e.z=sn.z+r/i*.6)},height:()=>0};function ln(e){return{sky:2827586,fog:{color:2827586,near:e?50:22,far:e?110:60},hemi:{sky:12893416,ground:4866136,intensity:1.55},sun:{color:16765608,intensity:1.35}}}function un(){let t=1024,n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`);r.fillStyle=`#6f6880`,r.fillRect(0,0,t,t);let i=512/rn,a=7,o=()=>(a=a*16807%2147483647)/2147483647;for(let e=0;e<rn;e+=1.6){let t=Math.min(rn,e+1.6),n=Math.max(6,Math.round(2*Math.PI*(e+.8)/1.8));for(let a=0;a<n;a++){let s=a/n*Math.PI*2+e*.37,c=(a+1)/n*Math.PI*2+e*.37,l=96+Math.floor(o()*26);r.fillStyle=`rgb(${l+6},${l},${l+22})`,r.beginPath(),r.arc(512,512,t*i,s,c),r.arc(512,512,e*i,c,s,!0),r.closePath(),r.fill(),r.strokeStyle=`rgba(30,24,44,0.55)`,r.lineWidth=3,r.stroke()}}r.strokeStyle=`rgba(232,196,120,0.55)`,r.lineWidth=6;for(let e of[3.2,4])r.beginPath(),r.arc(512,512,e*i,0,Math.PI*2),r.stroke();r.lineWidth=4,r.beginPath();for(let e=0;e<=7;e++){let t=e*3*Math.PI*2/7,n=512+Math.sin(t)*3.2*i,a=512+Math.cos(t)*3.2*i;e===0?r.moveTo(n,a):r.lineTo(n,a)}r.stroke();let s=new y(n);return s.colorSpace=e,s.anisotropy=4,s}function dn(){let e=new s,t=[],i=e=>(t.push(e),e),a=i(un()),o=i(new ie(13.8,72));o.rotateX(-Math.PI/2);let c=new n(o,i(new p({map:a})));e.add(c);let l=i(new ne(200,200));l.rotateX(-Math.PI/2);let u=new n(l,i(new p({color:3156540})));u.position.y=-.02,e.add(u);let d=i(new r(13.8,13.8,2.2,72,1,!0)),f=new n(d,i(new p({color:6050932,side:2})));f.position.y=1.1,e.add(f);let m=i(new v(1,6.5,1)),ee=new le(m,i(new p({color:7169162})),12),te=i(new re(.32,1)),h=i(new se({color:16757342})),g=new le(te,h,12),ae=new ce;for(let e=0;e<12;e++){let t=(e+.5)/12*Math.PI*2,n=Math.sin(t)*14.6,r=Math.cos(t)*14.6;ae.makeRotationY(t).setPosition(n,3.25,r),ee.setMatrixAt(e,ae),ae.makeTranslation(n,6.85,r),g.setMatrixAt(e,ae)}e.add(ee,g);let oe=i(new v(.9,1.8,.35)),_=new n(oe,i(new p({color:4867170})));_.position.set(sn.x,.9,sn.z),_.rotation.y=-Math.PI/2-.35;let y=i(new ne(.5,.9)),b=i(new se({color:8380671,transparent:!0,opacity:.9})),ue=new n(y,b);ue.position.set(0,.15,.18),_.add(ue),e.add(_);let x=0;return{group:e,frame(e){x+=e,b.opacity=.6+.35*Math.sin(x*2.4),h.color.setHSL(.08+.015*Math.sin(x*9),1,.62+.05*Math.sin(x*13))},dispose(){ee.dispose(),g.dispose();for(let e of t)e.dispose()}}}var fn=`raid`,pn=[{id:he,label:`いつもの部屋`,spawn:{x:0,z:-8,ry:Math.PI,yaw:Math.PI},ground:Se,seats:Oe},{id:`chill`,label:`たそがれの島`,spawn:Ge,ground:We,seats:Vt,look:Ht,mirror:Bt,build:Lt,sound:nn},{id:fn,label:`レイドの闘技場`,spawn:on,ground:cn,seats:[],look:ln,build:dn}];function mn(e){return pn.find(t=>t.id===e)??pn[0]}var hn=`space-world`;function gn(){try{return mn(ge(localStorage.getItem(hn))).id}catch{return he}}function _n(e){try{localStorage.setItem(hn,e)}catch{}}var vn=`space-world-sound`;function yn(){try{return localStorage.getItem(vn)!==`off`}catch{return!0}}function bn(e){try{localStorage.setItem(vn,e?`on`:`off`)}catch{}}export{fn as RAID_WORLD,pn as WORLDS,we as a,ye as c,k as i,xe as l,gn as loadWorld,yn as loadWorldSound,Ne as n,A as o,O as r,E as s,_n as saveWorld,bn as saveWorldSound,Te as t,mn as worldOf};