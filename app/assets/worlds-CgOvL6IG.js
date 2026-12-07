import{A as e,Ar as t,At as n,D as r,Fr as i,Gn as a,H as o,J as s,Kt as c,L as l,Mr as u,Ot as d,Pt as f,Rt as p,S as m,Xt as ee,Z as te,_ as ne,_t as h,cn as re,d as ie,er as ae,et as oe,jr as g,kt as se,l as ce,lr as le,p as ue,tn as _,tr as v,tt as de,v as fe,xr as pe}from"./three.core-Br9r4JrF.js";import{n as me}from"./three.module-CwFRWAw0.js";import{a as he,n as ge,r as y,x as b}from"./index-CKmDR5Ka.js";var x={bound(e){e.x=xe(e.x,-13.7,13.7),e.z=xe(e.z,-13.7,13.7)},height:()=>0},_e={walk:1.3,jog:2.6,run:5.4,sneak:1},ve=8.6/17;function ye(e,t){let n=(t-e)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n}function S(e){return e===`walk`||e===`jog`||e===`run`||e===`sneak`?_e[e]:0}function be(e){return e===`crouch`||e===`sneak`}function xe(e,t,n){return Math.min(n,Math.max(t,e))}var Se=(e,t)=>Math.atan2(0-e,-13-t),Ce=[{kind:`sofa`,x:-5.8,z:-9.8,ry:Se(-5.8,-9.8)},{kind:`chair`,x:-3.6,z:-11.3,ry:Se(-3.6,-11.3)},{kind:`stool`,x:3.6,z:-11.3,ry:Se(3.6,-11.3)},{kind:`bench`,x:5.8,z:-9.8,ry:Se(5.8,-9.8)}],C={chair:.46,sofa:.42,stool:.76,bench:.44},w={chair:{along:[0],back:.05},sofa:{along:[-.38,.38],back:.06},stool:{along:[0],back:0},bench:{along:[-.5,0,.5],back:0}};function T(e){let t=[];for(let n of e){let e=Math.sin(n.ry),r=Math.cos(n.ry),i=Math.cos(n.ry),a=-Math.sin(n.ry),o=w[n.kind];for(let s of o.along)t.push({x:n.x+i*s-e*o.back,z:n.z+a*s-r*o.back,y:C[n.kind],ry:n.ry,kind:n.kind})}return t}var we=T(Ce),E=13214330,D=10122582,O=10272726,k=8825539,Te=9213603,A=15250592;function Ee(e){let t=new s,i=[],a=[],o=new Map,c=(e,t)=>{let n=`${e}:${t}`,r=o.get(n);if(!r){let i=t===`metal`?new p({color:e,roughness:.35,metalness:.7}):new p({color:e,roughness:t===`cloth`?.9:.5,metalness:0});r={plain:new f({color:e}),real:i},o.set(n,r),a.push(r.plain,r.real)}return r},l=new ce(1,1,1),u=new r(1,1,1,20);a.push(l,u);let d=(e,t,r,a,o,s,c,l,u)=>{let d=new n(t,r.plain);d.position.set(a,o,s),d.scale.set(c,l,u),e.add(d),i.push({mesh:d,plain:r.plain,real:r.real})};for(let n of e){let e=new s;if(e.position.set(n.x,0,n.z),e.rotation.y=n.ry,t.add(e),n.kind===`chair`){let t=C.chair;d(e,l,c(E,`wood`),0,t-.03,0,.48,.06,.46),d(e,l,c(A,`cloth`),0,t+.005,.01,.42,.02,.4);for(let[n,r]of[[-.2,-.19],[.2,-.19],[-.2,.19],[.2,.19]])d(e,l,c(D,`wood`),n,(t-.06)/2,r,.045,t-.06,.045);for(let n of[-.2,.2])d(e,l,c(D,`wood`),n,t+.24,-.205,.045,.48,.045);d(e,l,c(E,`wood`),0,t+.36,-.21,.46,.2,.035)}else if(n.kind===`sofa`){let t=C.sofa;d(e,l,c(k,`cloth`),0,.14,-.02,1.7,.2,.8);for(let n of[-.38,.38])d(e,l,c(O,`cloth`),n,t-.09,.03,.74,.18,.66);d(e,l,c(k,`cloth`),0,t+.2,-.33,1.7,.62,.2);for(let n of[-.8,.8])d(e,l,c(k,`cloth`),n,t+.02,-.02,.16,.38,.8);for(let[t,n]of[[-.75,-.33],[.75,-.33],[-.75,.3],[.75,.3]])d(e,u,c(D,`wood`),t,.02,n,.03,.04,.03)}else if(n.kind===`stool`){let t=C.stool;d(e,u,c(A,`cloth`),0,t-.03,0,.2,.06,.2),d(e,u,c(Te,`metal`),0,(t-.06)/2,0,.025,t-.06,.025),d(e,u,c(Te,`metal`),0,.015,0,.22,.03,.22),d(e,u,c(Te,`metal`),0,.3,0,.16,.02,.16)}else{let t=C.bench;d(e,l,c(E,`wood`),0,t-.03,0,1.7,.06,.42);for(let n of[-.72,.72])d(e,l,c(D,`wood`),n,(t-.06)/2,0,.07,t-.06,.36)}}return{group:t,parts:i,owned:a}}function De(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Oe(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function j(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;i=i*i*(3-2*i),a=a*a*(3-2*a);let o=Oe(n,r),s=Oe(n+1,r),c=Oe(n,r+1),l=Oe(n+1,r+1);return o+(s-o)*i+(c-o)*a+(o-s-c+l)*i*a}function ke(e,t){return j(e,t)*.5+j(e*2.03+11.3,t*2.03+5.7)*.3+j(e*4.1+3.1,t*4.1+17.9)*.2}function M(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function N(e,t,n){return e+(t-e)*n}var P=0,F=-1.2,I=.12,L={r:10.9,w:[[.45,3,.6],[.3,5,2.1],[.2,2,4]]};function Ae(e){let t=L.r;for(let[n,r,i]of L.w)t+=n*Math.sin(r*e+i);return t}function R(e,t){let n=e-P,r=t-F;return Ae(Math.atan2(n,r))-Math.hypot(n,r)}var je=.6,Me=.2,z={x:-4.6,z:-4.8,h:1.5,s:3},B={x:2.2,z:-.4},V={x:7.3,z:.2},Ne=[{x:B.x,z:B.z,r0:3,r1:4.5,h:.74},{x:V.x,z:V.z+1.4,r0:2.2,r1:3.6,h:.5}];function H(e,t){let n=R(e,t);if(n<=0)return Math.max(-1.5,I+n*Me);let r=I+.6*(1-Math.exp(-n/2.5)),i=e-z.x,a=t-z.z;r+=z.h*Math.exp(-(i*i+a*a)/(2*z.s*z.s))*M(.5,4,n),r+=(ke(e*.33+40,t*.33+9)-.5)*.16*M(1,4,n);for(let n of Ne)r=N(n.h,r,M(n.r0,n.r1,Math.hypot(e-n.x,t-n.z)));return r}var U={half:1.1,z0:8.6,z1:13.6,y:.66,endHalf:2.3,endZ:11.4,ramp:1.3};function Pe(e,t){let n=Math.abs(e);if(t>U.z1||n>(t>=U.endZ?U.endHalf:U.half))return-1/0;if(t>=U.z0)return U.y;let r=U.z0-U.ramp;return t<r?-1/0:N(H(e,r),U.y,(t-r)/U.ramp)}var Fe={bound(e){for(let t of rt){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r);i>=t.r||(i<1e-4?e.z+=t.r:(e.x=t.x+n/i*t.r,e.z=t.z+r/i*t.r))}let t=.18;if(e.z>=U.z0-U.ramp&&e.z<=U.z1-t&&Math.abs(e.x)<=(e.z>=U.endZ+t?U.endHalf:U.half)-t)return;let n=e.x-P,r=e.z-F,i=Math.hypot(n,r),a=Ae(Math.atan2(n,r))+je;if(i<=a)return;let o=P+n/i*a,s=F+r/i*a,c=Math.hypot(e.x-o,e.z-s);for(let[n,r]of[[U.half-t,U.z0],[U.endHalf-t,U.endZ+t]]){let i=Math.min(n,Math.max(-n,e.x)),a=Math.min(U.z1-t,Math.max(r,e.z)),l=Math.hypot(e.x-i,e.z-a);l<c&&(c=l,o=i,s=a)}e.x=o,e.z=s},height(e,t){return Math.max(0,H(e,t),Pe(e,t))}},Ie={x:0,z:11.6,ry:Math.PI,yaw:Math.PI},Le=new t(-.42,-.91).normalize(),W=new g(Le.x,.14,Le.y).normalize(),Re=new g(.3,.31,.9).normalize(),G=[.1,.118,.25],ze=[.04,.034,.052],Be=[.46,.22,.13],Ve=[.08,.1,.16],He=[1,.6,.27],Ue=[1,.42,.1];function We(e){return e<.5?e:.5+(1-Math.exp(-(e-.5)*2))*.5}function Ge(e,t,n,r){let i=n.y*.5+.5,a=N(ze[0],G[0],i),o=N(ze[1],G[1],i),s=N(ze[2],G[2],i),c=Math.max(0,n.x*W.x+n.y*W.y+n.z*W.z);a+=Be[0]*c,o+=Be[1]*c,s+=Be[2]*c;let l=Math.max(0,n.x*Re.x+n.y*Re.y+n.z*Re.z);a+=Ve[0]*l,o+=Ve[1]*l,s+=Ve[2]*l;for(let r of e){let e=r.x-t.x,i=r.y-t.y,c=r.z-t.z,l=e*e+i*i+c*c,u=l/(r.range*r.range);if(u>=1)continue;let d=Math.sqrt(l)||1e-4,f=Math.max(0,(n.x*e+n.y*i+n.z*c)/d*.75+.25),p=r.i*f*(1-u)*(1-u)/(1+l*r.k);a+=r.c[0]*p,o+=r.c[1]*p,s+=r.c[2]*p}r[0]=a,r[1]=o,r[2]=s}var Ke=class{lamps;pos=[];col=[];sway=[];index=[];v=new g;n=new g;local=new g;localN=new g;nm=new d;light=[0,0,0];tint=[0,0,0];constructor(e){this.lamps=e}get count(){return this.pos.length/3}corner(e,t,n,r,i,a,o=0){return this.pos.push(e,t,n),this.col.push(We(r),We(i),We(a)),this.sway.push(o),this.count-1}lit(e,t,n,r=0,i=1){return Ge(this.lamps,e,t,this.light),this.corner(e.x,e.y,e.z,n[0]*this.light[0]*i,n[1]*this.light[1]*i,n[2]*this.light[2]*i,r)}tri(e,t,n){this.index.push(e,t,n)}add(e,t,n){let r=e.getAttribute(`position`),i=e.getAttribute(`normal`),a=this.count;this.nm.getNormalMatrix(t);let{v:o,n:s,local:c,localN:l,tint:u}=this;for(let e=0;e<r.count;e++){c.fromBufferAttribute(r,e),l.fromBufferAttribute(i,e),n.warp?.(c),o.copy(c).applyMatrix4(t),s.copy(l).applyMatrix3(this.nm).normalize(),typeof n.color==`function`?n.color(u,o,s,c,l):(u[0]=n.color[0],u[1]=n.color[1],u[2]=n.color[2]);let a=typeof n.sway==`function`?n.sway(o,c):n.sway??0;n.glow?this.corner(o.x,o.y,o.z,u[0]*n.glow,u[1]*n.glow,u[2]*n.glow,a):this.lit(o,s,u,a,n.shadow?.(o)??1)}let d=e.getIndex();if(d)for(let e=0;e<d.count;e++)this.index.push(a+d.getX(e));else for(let e=0;e<r.count;e++)this.index.push(a+e)}geometry(){let e=new ie;return e.setAttribute(`position`,new o(this.pos,3)),e.setAttribute(`color`,new o(this.col,3)),e.setAttribute(`sway`,new o(this.sway,1)),e.setIndex(this.index),e.computeBoundingSphere(),e}},qe=[[[0,7.6],[.5,5.6],[1.3,3.9],[1.9,2.4]],[[-.6,-1.3],[-2.2,-2.6],[-3.4,-3.7]],[[5,.6],[6.2,1.5],[7.2,2.1]]];function Je(e,t){let n=1/0;for(let r of qe)for(let i=0;i+1<r.length;i++){let[a,o]=r[i],[s,c]=r[i+1],l=s-a,u=c-o,d=Math.min(1,Math.max(0,((e-a)*l+(t-o)*u)/(l*l+u*u)));n=Math.min(n,Math.hypot(e-a-l*d,t-o-u*d))}return n}var Ye=[[2.4,-10.1,5.6,`fir`],[4.7,-9.2,7,`fir`],[6.6,-7.9,5.2,`fir`],[8.3,-5.6,6.2,`fir`],[-8.7,-1.9,6.4,`fir`],[-9.3,.9,5,`fir`],[-9,-7,5.8,`fir`],[-7.4,3.9,4.2,`round`],[-5,6.4,3.6,`round`],[4.9,6.5,3.9,`round`],[9.4,-2.6,4.4,`round`]],Xe=[[-1.3,7.7],[2.1,5.3],[.3,3.4],[-2.9,-1.4],[9.1,2.9],[-1.6,-9.6]],Ze=[[-.9,1.9],[5.1,1.6],[5,-2.7],[1.3,-3.9]],Qe=[...[.95,3.2,5.25].map(e=>[B.x+Math.sin(e)*2.05,B.z+Math.cos(e)*2.05,e,1.9]),[-.4,-9.4,Math.atan2(.42,.91),1.7]],$e={x:B.x-2.9,z:B.z+1.5},et=[[-6.6,7,.55],[-7.3,6.4,.3],[6.9,6.6,.5],[7.6,6,.28],[10.2,-1.2,.45],[-10.4,-3.2,.6],[-10,-4.1,.3],[-2.6,-10.9,.5],[5.6,-10.3,.42],[-6.4,-2.9,.4],[4.8,-3.9,.36],[-3.4,9.4,.4],[3.3,9.3,.34],[-.2,-6.6,.3],[-8.2,-5.6,.45],[9.6,4.6,.38]],tt=2.4,nt=1.52,rt=[{x:z.x,z:z.z,r:.95},{x:B.x,z:B.z,r:.85},{x:$e.x,z:$e.z,r:.45},...Ye.map(([e,t])=>({x:e,z:t,r:.4})),...Xe.map(([e,t])=>({x:e,z:t,r:.22})),...Ze.map(([e,t])=>({x:e,z:t,r:.2})),...Qe.flatMap(([e,t,n,r])=>[-.3,0,.3].map(i=>({x:e+Math.cos(n)*r*i,z:t-Math.sin(n)*r*i,r:.36}))),...[-2,-1,0,1,2].map(e=>({x:V.x+e*.9,z:V.z-.15,r:.5})),...et.filter(([,,e])=>e>=.4).map(([e,t,n])=>({x:e,z:t,r:n*.95}))],it=`0.99955`,at=`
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
`,ot=`
uniform vec2 uSunH;
vec2 glowOf(vec2 h) {
  float s = dot(h, uSunH) * 0.5 + 0.5;
  return vec2(s * s, pow(s, 7.0));
}
vec3 horizonOf(vec2 glow) {
  return mix(mix(vec3(0.115, 0.10, 0.20), vec3(0.80, 0.27, 0.19), glow.x), vec3(1.0, 0.58, 0.21), glow.y);
}
`,st=2048,ct=512,lt=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
}
`,ut=`
varying vec2 vUv;
uniform vec3 uMoon;
${at}
${ot}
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
`,dt=`
uniform sampler2D uSky;
uniform sampler2D uHills;
uniform vec3 uMoon;
uniform float uTime;
${at}
${ot}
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
`,ft=`
varying vec3 vDir;
void main() {
  vDir = position;
  // only which way the camera looks: the sky is never nearer or farther
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}
`,pt=`
varying vec3 vDir;
${dt}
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
  float disc = smoothstep(${it} - edge, ${it} + edge, md) * (0.35 + 0.65 * clear);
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
`,mt=6,ht=`
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,gt=`
varying vec3 vW;
uniform vec2 uMiddle;
uniform vec4 uLamps[${mt}];
${dt}
float shoreR(float t) {
  return ${L.r.toFixed(3)}${L.w.map(([e,t,n])=>` + ${e.toFixed(3)} * sin(${t.toFixed(1)} * t + ${n.toFixed(3)})`).join(``)};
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
  for (int i = 0; i < ${mt}; i++) {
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
`,_t=`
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
`,vt=`
varying vec3 vCol;
#include <common>
#include <fog_pars_fragment>
void main() {
  gl_FragColor = vec4(vCol, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`,K={glow:0,firefly:1,spark:2,petal:3},yt=`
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
`,bt=`
varying vec2 vUv;
varying vec4 vCol;
void main() {
  float r2 = dot(vUv, vUv);
  float g = exp(-r2 * 5.0) * 0.55 + exp(-r2 * 38.0) * 0.6;
  g *= 1.0 - smoothstep(0.7, 1.0, r2);
  gl_FragColor = vec4(vCol.rgb, g * vCol.a);
}
`,xt=`
uniform vec3 uAt;
uniform vec2 uSize;
varying vec2 vUv;
void main() {
  vec3 right = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
  vec3 w = uAt + right * position.x * uSize.x + vec3(0.0, (position.y + 0.5) * uSize.y, 0.0);
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}
`,St=`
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
`,Ct=new g(0,1,0);function q(e,t,n,r=0,i=1,a=i,o=i,s=0,c=0){return new se().compose(new g(e,t,n),new _().setFromEuler(new l(s,r,c,`YXZ`)),new g(i,a,o))}function J(e,t,n,i,a,o,s=7){let c=n.clone().sub(t),l=c.length(),u=new se().compose(t.clone().add(n).multiplyScalar(.5),new _().setFromUnitVectors(Ct,c.divideScalar(l)),new g(1,l,1));e.add(new r(a,i,1,s,1),u,o)}var Y=(e,t,n)=>new g(e,t,n);function X(e,t){return{color:(n,r,i,a,o)=>{let s=Math.abs(o.y)>.9?t:e;n[0]=s[0],n[1]=s[1],n[2]=s[2]}}}var Z=[.105,.07,.05],wt=[.27,.19,.125],Q=[.14,.095,.065],$=[.3,.285,.27];function Tt(e){let i=De(68),a=[],l=[],d=(e,t,n,r=4.2,i=1.5)=>{a.push({x:e,y:t,z:n,c:He,i:r,k:.9,range:9.5}),l.push({x:e,y:t,z:n,size:i,kind:K.glow,w:.12,c:[1,.56,.22]})},f=H(B.x,B.z);a.push({x:B.x,y:f+.55,z:B.z,c:Ue,i:5.5,k:.55,range:11}),l.push({x:B.x,y:f+.5,z:B.z,size:3.2,kind:K.glow,w:.3,c:[1,.4,.1]});for(let e=0;e<14;e++)l.push({x:B.x,y:f+.3,z:B.z,size:.07+i()*.05,kind:K.spark,w:0,c:[1,.55,.15]});let p=Xe.map(([e,t])=>{let n=H(e,t);return{x:e,z:t,y:n,top:n+2.25}});for(let e of p)d(e.x+.34,e.top-.32,e.z);let h=[[-U.endHalf+.12,U.z1-.12,1.75],[U.endHalf-.12,U.z1-.12,1.75],[-U.half+.06,9.3,1.55],[U.half-.06,10.7,1.55]];for(let[e,t,n]of h)d(e,U.y+n+.1,t,3.4,1.3);let re=H(z.x,z.z),ae=[.5,2.6,4.6].map(e=>({x:z.x+Math.sin(e)*2,y:re+2.7,z:z.z+Math.cos(e)*2}));for(let e of ae)d(e.x,e.y,e.z,4,1.5);let se=Ze.map(([e,t])=>({x:e,z:t,y:H(e,t),top:H(e,t)+3.1})),ue=(e,t,n)=>Y(z.x+Math.sin(e)*n,re+t,z.z+Math.cos(e)*n),_=se.map(e=>Y(e.x,e.top-.05,e.z)),fe=[[ue(.9,3.9,1.6),_[0]],[_[0],_[1]],[_[1],_[2]],[_[2],_[3]],[_[3],ue(1.75,4,1.7)],[_[0],_[2]]],he=(e,t,n)=>{let r=e.clone().lerp(t,n);return r.y-=e.distanceTo(t)*.11*4*n*(1-n),r},ge=[];for(let[e,t]of fe){let n=Math.max(3,Math.round(e.distanceTo(t)/.5));for(let r=1;r<n;r++)ge.push(he(e,t,r/n))}ge.forEach((e,t)=>{l.push({x:e.x,y:e.y-.05,z:e.z,size:.34,kind:K.glow,w:.05,c:[1,.68,.36]}),t%3==0&&a.push({x:e.x,y:e.y-.05,z:e.z,c:He,i:1.5,k:.8,range:6.5})});let y=$e;d(y.x,H(y.x,y.z)+.62,y.z,2.2,.9);let b=new Ke(a),x=new Ke(a),_e=(e,t,n)=>{let r=R(t,n),i=ke(t*.9,n*.9),a=j(t*.23+7,n*.23+3),o=M(.5,-.3,r),s=[N(.4,.2,o)+i*.06,N(.34,.17,o)+i*.05,N(.24,.13,o)+i*.03],c=[N(.085,.17,a)+i*.04,N(.23,.29,a)+i*.07,N(.085,.07,a)+i*.02],l=[.23+i*.06,.17+i*.05,.11+i*.03],u=M(.9,2.3,r+(i-.5)*1.2),d=Math.hypot(t-B.x,n-B.z),f=1-M(.3,.85,Je(t,n)+(i-.5)*.35);f=Math.max(f,1-M(3,3.7,d+(i-.5)*.5),1-M(.4,1.3,Math.hypot(t-V.x,n-V.z-1.6)-1));for(let t=0;t<3;t++)e[t]=N(N(s[t],c[t],u),l[t],f*u);let p=1-M(.3,.75,d);for(let t=0;t<3;t++)e[t]*=1-p*.75;return{grass:u*(1-f)}},ve=[{x:z.x,z:z.z,r:5.2,k:.3}];for(let[e,t,n,r]of Ye)ve.push({x:e,z:t,r:r===`fir`?n*.3:n*.42,k:.38});let ye=e=>{let t=1;for(let n of ve)t*=1-n.k*(1-M(n.r*.35,n.r,Math.hypot(e.x-n.x,e.z-n.z)));return t};{let e=.4,t=new Int32Array(6889).fill(-1),n=new g,r=new g,i=[0,0,0];for(let a=0;a<=82;a++)for(let o=0;o<=82;o++){let s=(o-41)*e+P,c=(a-41)*e+F;if(R(s,c)<-1.7)continue;let l=.15;n.set(s,H(s,c),c),r.set(H(s-l,c)-H(s+l,c),2*l,H(s,c-l)-H(s,c+l)).normalize(),_e(i,s,c),t[a*83+o]=b.lit(n,r,i,0,ye(n))}for(let e=0;e<82;e++)for(let n=0;n<82;n++){let r=t[e*83+n],i=t[e*83+n+1],a=t[(e+1)*83+n],o=t[(e+1)*83+n+1];r<0||i<0||a<0||o<0||(b.tri(r,a,i),b.tri(i,a,o))}}let S=new te(1,1),be=new te(1,2),xe=(e,t,n,r=.35,a=1)=>{let o=i()*100,s=new te(1,1),c=s.getAttribute(`position`),l=new g;for(let e=0;e<c.count;e++)l.fromBufferAttribute(c,e),l.multiplyScalar(.72+.5*j(l.x*1.7+o,l.y*1.7+l.z*1.3+o)),c.setXYZ(e,l.x,l.y,l.z);s.computeVertexNormals();let u=.8+i()*.4;b.add(s,q(e,H(e,t)+n*(.6-r),t,i()*6.3,n*(.9+i()*.5),n*.62,n),{color:[$[0]*u*a,$[1]*u*a,$[2]*u*a*1.04]})};{let e=new r(1,1.08,1,7,1);for(let[t,n]of[[1.25,7],[1.85,10],[2.45,13],[3.05,16]])for(let r=0;r<n;r++){let a=r/n*Math.PI*2+t*1.7+(i()-.5)*.15,o=B.x+Math.sin(a)*(t+(i()-.5)*.1),s=B.z+Math.cos(a)*(t+(i()-.5)*.1),c=.5+i()*.25,l=.25+i()*.07;b.add(e,q(o,H(o,s)+.012,s,i()*6.3,l*(1+i()*.25),.06,l),{color:[$[0]*c,$[1]*c,$[2]*c]})}let t=qe[0];for(let n=0;n+1<t.length;n++)for(let r=.1;r<1;r+=.36){let a=N(t[n][0],t[n+1][0],r)+(i()-.5)*.2,o=N(t[n][1],t[n+1][1],r)+(i()-.5)*.1,s=.5+i()*.22;b.add(e,q(a,H(a,o)+.01,o,i()*6.3,.34+i()*.08,.06,.27+i()*.06),{color:[$[0]*s,$[1]*s,$[2]*s]})}for(let e=0;e<9;e++){let t=e/9*Math.PI*2;xe(B.x+Math.sin(t)*.6,B.z+Math.cos(t)*.6,.17+i()*.05,.2,.8)}for(let e=0;e<5;e++){let t=e/5*Math.PI*2+.4;J(b,Y(B.x+Math.sin(t)*.36,f+.03,B.z+Math.cos(t)*.36),Y(B.x-Math.sin(t)*.05,f+.46,B.z-Math.cos(t)*.05),.07,.055,X([.05,.035,.03],[.35,.16,.06]),6)}for(let e=0;e<9;e++){let e=i()*6.3,t=i()*.3;b.add(S,q(B.x+Math.sin(e)*t,f+.05,B.z+Math.cos(e)*t,i()*6,.07+i()*.05,.04),{color:[1,.36+i()*.2,.06],glow:1})}for(let[e,t,n]of et)xe(e,t,n)}{let e=new ce(1,1,1),t=(t,n,r,a,o=0)=>{let s=.8+i()*.4;b.add(e,q(t+(i()-.5)*.03,n-.025,r,(i()-.5)*.012,a+(i()-.5)*.06,.05,.215,o),{color:[wt[0]*s,wt[1]*s,wt[2]*s]})},n=U.z0-U.ramp,r=H(0,n),a=-Math.atan2(U.y-r,U.ramp);for(let e=n+.12;e<U.z0;e+=.235)t(0,N(r,U.y,(e-n)/U.ramp)+.005,e,U.half*2,a);for(let e=U.z0+.12;e<U.z1;e+=.235)t(0,U.y,e,(e>U.endZ?U.endHalf:U.half)*2);for(let t of[-U.half+.2,U.half-.2])b.add(e,q(t,U.y-.12,(U.z0+U.z1)/2,0,.1,.14,U.z1-U.z0),{color:Q});for(let t of[U.endZ+.15,U.z1-.2])b.add(e,q(0,U.y-.12,t,0,U.endHalf*2-.2,.14,.1),{color:Q});let o=[];for(let e=U.z0+.4;e<U.endZ;e+=1.45)o.push([-U.half+.06,e],[U.half-.06,e]);for(let e of[-U.endHalf+.12,0,U.endHalf-.12])o.push([e,U.z1-.12]);o.push([-U.endHalf+.12,U.endZ+.12],[U.endHalf-.12,U.endZ+.12]);for(let[e,t]of o){let n=h.find(n=>Math.abs(n[0]-e)<.3&&Math.abs(n[1]-t)<.5);J(b,Y(e,-1.2,t),Y(e,U.y+(n?n[2]:.16),t),.085,.07,X(Q,[.3,.22,.14]))}}let Se=new r(.115,.095,.27,6,2),Ce=new r(.05,.14,.06,6,1),C={color:(e,t,n,r)=>{let i=1-Math.min(1,Math.abs(r.y)/.135);e[0]=1,e[1]=N(.42,.86,i),e[2]=N(.12,.56,i)},glow:1.3},w=(e,t,n,r=1)=>{b.add(Se,q(e,t,n,0,r),C),b.add(Ce,q(e,t+.165*r,n,0,r),{color:Q}),b.add(Ce,q(e,t-.155*r,n,0,r*.7,r*.6,r*.7,Math.PI),{color:Q})};for(let e of p)J(b,Y(e.x,e.y-.2,e.z),Y(e.x,e.top,e.z),.065,.05,X(Q,[.3,.22,.14])),J(b,Y(e.x-.08,e.top-.1,e.z),Y(e.x+.42,e.top-.02,e.z),.03,.025,{color:Q},5),J(b,Y(e.x+.34,e.top-.03,e.z),Y(e.x+.34,e.top-.16,e.z),.008,.008,{color:Q},4),w(e.x+.34,e.top-.32,e.z);for(let[e,t,n]of h)w(e,U.y+n+.1,t,.9);for(let e of ae)J(b,Y(e.x,e.y+.17,e.z),Y(e.x,e.y+1.35,e.z),.008,.008,{color:Q},4),w(e.x,e.y,e.z,1.1);for(let e of se)J(b,Y(e.x,e.y-.2,e.z),Y(e.x,e.top,e.z),.06,.04,X(Q,[.3,.22,.14]));{let e=new c(.035,0);for(let[e,t]of fe){let n=Math.max(3,Math.round(e.distanceTo(t)/.5));for(let r=0;r<n;r++)J(b,he(e,t,r/n),he(e,t,(r+1)/n),.007,.007,{color:[.03,.03,.035],glow:1},3)}for(let t of ge)b.add(e,q(t.x,t.y-.05,t.z),{color:[1,.8,.5],glow:1.3})}{let e=new r(.19,.2,1,9,1),t=new le(1,12,8),n=[[.5,.14,.09],[.55,.36,.07],[.07,.25,.27],[.62,.55,.45]],a=0;for(let[r,o,s,c]of Qe){let l=H(r,o),u=Y(Math.cos(s),0,-Math.sin(s));b.add(e,q(r,l+.36,o,s,1,c,1,0,Math.PI/2),X(Z,[.42,.3,.17]));for(let t of[-1,1]){let n=r+u.x*t*c*.32,a=o+u.z*t*c*.32;b.add(e,q(n,l+.08,a,i()*3,.85,.24,.85),X(Z,[.42,.3,.17]))}let d=n[a++%n.length],f=r+u.x*(i()-.5)*c*.5,p=o+u.z*(i()-.5)*c*.5;b.add(t,q(f,l+.58,p,i()*3,.24,.07,.24),{color:d})}let o=H(y.x,y.z);b.add(e,q(y.x,o+.2,y.z,.4,1.7,.44,1.7),X(Z,[.42,.3,.17])),w(y.x,o+.62,y.z,.8),b.add(t,q(-.8,U.y+.06,U.z1-.7,.3,.27,.07,.27),{color:n[2]}),b.add(t,q(.5,U.y+.06,U.z1-.6,1.1,.27,.07,.27),{color:n[0]})}{let e=new ce(1,1,1),t=H(V.x,V.z)+nt;b.add(e,q(V.x,t,V.z,0,3.84,2.6399999999999997,.1),{color:[.2,.135,.09]});for(let e of[-1,1]){let n=V.x+e*1.82;J(b,Y(n,H(n,V.z)-.2,V.z-.02),Y(n,t+tt/2+.3,V.z-.02),.07,.06,X(Q,[.3,.22,.14])),J(b,Y(n,H(n,V.z-.9)-.1,V.z-.9),Y(n,t+.3,V.z-.05),.05,.04,{color:Q},5)}}let T=(e,t,n,r,a,o,s,c,l)=>{let u=i()*50,d=c[Math.floor(i()*c.length)];e.add(t,q(n,r,a,i()*6.3,o,o*s,o),{warp:e=>void e.multiplyScalar(.8+.42*j(e.x*2.1+u,e.y*2.1+e.z*1.7+u)),color:(e,t,n)=>{let r=(.7+.3*n.y)*(.85+.3*j(t.x*1.1+u,t.z*1.1+t.y*.7));e[0]=d[0]*r,e[1]=d[1]*r,e[2]=d[2]*r},sway:l})},we=[];{let e=[[.8,.42,.52],[.88,.56,.62],[.72,.36,.5],[.92,.7,.72]],t=Y(z.x,re-.2,z.z),n={color:(e,t)=>{let n=.75+.5*j(Math.atan2(t.x-z.x,t.z-z.z)*4,t.y*.5);e[0]=Z[0]*n*1.15,e[1]=Z[1]*n,e[2]=Z[2]*n}};J(b,t,t.clone().add(Y(0,.7,0)),.82,.56,n,12),J(b,t.clone().add(Y(0,.6,0)),t.clone().add(Y(.12,1.9,.05)),.57,.46,n,12);let r=t.clone().add(Y(.1,3.1,-.05));J(b,t.clone().add(Y(.12,1.85,.05)),r,.46,.38,n,12);for(let t=0;t<7;t++){let a=t/7*Math.PI*2+.35+(i()-.5)*.3,o=2.6+i()*1,s=r.clone().add(Y(Math.sin(a)*o*.5,.9+i()*.3,Math.cos(a)*o*.5)),c=r.clone().add(Y(Math.sin(a)*o,1.5+i()*.9,Math.cos(a)*o));J(b,r.clone().add(Y(0,-.3,0)),s,.22,.14,n,7),J(b,s,c,.14,.05,n,6);let l=s.clone().add(Y(Math.sin(a+1.1)*.9,.9,Math.cos(a+1.1)*.9));J(b,s,l,.07,.03,n,5);for(let t=0;t<6;t++){let n=i()*Math.PI*2,r=t===0?0:.7+i()*.9;T(x,be,c.x+Math.sin(n)*r,c.y+.25+(i()-.35)*1.1,c.z+Math.cos(n)*r,.85+i()*.55,.78,e,.8)}T(x,be,l.x,l.y+.3,l.z,.9+i()*.3,.78,e,.8),T(x,S,N(s.x,c.x,.5),N(s.y,c.y,.5)+.45,N(s.z,c.z,.5),.7+i()*.3,.75,e,.8),we.push(c)}for(let[t,n,i,a]of[[0,3.3,0,1.6],[1.1,2.7,.8,1.4],[-1,2.8,-.7,1.4],[.2,2.5,-1.3,1.2],[-.5,2.4,1.2,1.2]])T(x,be,r.x+t,r.y+n,r.z+i,a,.75,e,.8)}for(let e=0;e<46;e++){let t=we[e%we.length],n=t.x+(i()-.5)*3.4,r=t.z+(i()-.5)*3.4,a=t.y-.4+i()*.8;l.push({x:n,y:a,z:r,size:.05+i()*.03,kind:K.petal,w:Math.max(1,a-H(n,r)-.15),c:[1,.62,.7]})}{let e=new m(1,1,9,1),t=[[.03,.085,.07],[.04,.1,.075],[.025,.075,.07]],n=[[.07,.19,.07],[.1,.22,.06],[.055,.16,.075]];for(let[r,a,o,s]of Ye){let c=H(r,a)-.15;if(s===`fir`){J(b,Y(r,c,a),Y(r,c+o*.5,a),.17,.09,X(Z,Z),6);let n=t[Math.floor(i()*t.length)];for(let t=0;t<5;t++){let s=t/4,l=N(o*.27,o*.085,s),u=N(o*.34,o*.26,s),d=c+o*N(.2,.74,s)+u/2,f=i()*9;x.add(e,q(r+(i()-.5)*.08,d,a+(i()-.5)*.08,i()*6.3,l,u,l,(i()-.5)*.06),{color:(e,t,r)=>{let i=(.7+.3*r.y)*(.8+.4*j(t.x*3+f,t.y*3+t.z*2));e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i},warp:e=>{e.y<0&&e.multiplyScalar(1+(j(Math.atan2(e.x,e.z)*2.2+f,f)-.5)*.35)},sway:e=>(e.y-c)/o*.5})}}else{J(b,Y(r,c,a),Y(r+.08,c+o*.55,a),.15,.09,X([.2,.18,.16],Z),6);let e=c+o*.7;T(x,be,r,e,a,o*.3,.85,n,.6);for(let t=0;t<4;t++){let s=t/4*Math.PI*2+i();T(x,S,r+Math.sin(s)*o*.2,e+(i()-.6)*o*.2,a+Math.cos(s)*o*.2,o*(.18+i()*.06),.8,n,.6)}}}for(let[e,t,r]of[[-6,7.4,.6],[6.3,7.1,.55],[-9.6,-2.6,.7],[9,4,.6],[-2,-10.2,.6],[6,-9.6,.65],[-7.2,-6.6,.7],[-5.9,-2.2,.5],[8.6,-4,.6],[-3,8.6,.5],[3.9,8.4,.5],[9.6,.4,.5]]){let a=H(e,t);T(x,S,e,a+r*.45,t,r,.7,n,.3),T(x,S,e+r*.7,a+r*.3,t+(i()-.5)*r,r*.65,.7,n,.3)}}{let e=new g,t=[0,0,0],n=[0,0,0],o=new g(0,1,0),s=(e,t,n,r,i,a,o,s,c)=>{let l=Math.cos(a)*i,u=Math.sin(a)*i,d=x.corner(e-l,t,n-u,s[0],s[1],s[2],0),f=x.corner(e+l,t,n+u,s[0],s[1],s[2],0),p=x.corner(e-Math.sin(a)*o,t+r,n+Math.cos(a)*o,c[0],c[1],c[2],r*1.6);x.tri(d,f,p)},c=0;for(let r=0;r<6e4&&c<7e3;r++){let r=P+(i()-.5)*26,l=F+(i()-.5)*26;if(R(r,l)<1.1||Pe(r,l)>-1)continue;let{grass:u}=_e(n,r,l);if(u<.55||i()>u)continue;let d=H(r,l);e.set(r,d,l),Ge(a,e,o,t);let f=ye(e),p=j(r*.5+20,l*.5+31),m=[n[0]*t[0]*f*.8,n[1]*t[1]*f*.8,n[2]*t[2]*f*.8],ee=[(n[0]*1.5+.03)*t[0]*f,(n[1]*1.45+.03)*t[1]*f,n[2]*1.2*t[2]*f];for(let e=0;e<3;e++){let e=(.12+i()*.16)*(.7+p*1.3);s(r+(i()-.5)*.16,d-.01,l+(i()-.5)*.16,e,.022+i()*.014,i()*Math.PI,(i()-.5)*e*.7,m,ee)}if(c++,p>.56&&i()<.07){let e=i()<.5?[.95,.92,.8]:i()<.5?[.95,.8,.4]:[.75,.66,.95],n=d+.2+i()*.14,a=1.25,o=.018+i()*.012,s=e[0]*(t[0]*a+.05),c=e[1]*(t[1]*a+.05),u=e[2]*(t[2]*a+.05),f=[x.corner(r-o,n,l,s,c,u,.3),x.corner(r,n+o*.5,l-o,s,c,u,.3),x.corner(r+o,n,l,s,c,u,.3),x.corner(r,n+o*.5,l+o,s,c,u,.3)];x.tri(f[0],f[1],f[2]),x.tri(f[0],f[2],f[3])}}let l=new r(.022,.022,.16,5,1),u=(n,r)=>{let c=Math.max(H(n,r),-.13);e.set(n,.62,r),Ge(a,e,o,t);let u=.9+i()*.7,d=[.06*t[0],.09*t[1],.04*t[2]],f=[.16*t[0],.2*t[1],.07*t[2]],p=(i()-.5)*.3,m=i()*Math.PI;s(n,c,r,u,.014,m,p,d,f),s(n+.04,c,r+.03,u*.8,.016,m+1.3,-p,d,f),i()<.55&&x.add(l,q(n-Math.sin(m)*p*.93,c+u*.93,r+Math.cos(m)*p*.93),{color:[.2,.11,.06],sway:u*1.5})};for(let[e,t,n,r]of[[-3.3,9.6,26,1.5],[3.4,9.5,22,1.4],[-10.6,.6,20,1.5],[9.9,-4.4,16,1.2],[3.6,-11.4,14,1.2]])for(let a=0;a<n;a++){let n=e+(i()-.5)*r*2,a=t+(i()-.5)*r*2,o=R(n,a);o>.5||o<-1.3||Pe(n,a)>-1||u(n,a)}}for(let e=0;e<70;e++){let e=i()*Math.PI*2,t=3+i()*8,n=P+Math.sin(e)*t,r=F+Math.cos(e)*t;R(n,r)<-.5||Math.hypot(n-B.x,r-B.z)<3||l.push({x:n,y:Math.max(H(n,r),I)+.5+i()*1.4,z:r,size:.13+i()*.07,kind:K.firefly,w:0,c:[.75,1,.35]})}let E=new Ke(a),D={x:-3.45,z:12.3};{let e=new ie,t=[],n=[];for(let e=0;e<=14;e++){let r=e/14*2-1,i=r>0?.6*(1-r**2.2)**.7:.6*(1-.3*r*r),a=.3+.06*r*r+.14*Math.max(0,r)**2;for(let o=0;o<=8;o++){let s=o/8*2-1;if(t.push(s*i,a-.4*(1-Math.abs(s)**2.4)*(1-.45*Math.max(0,r)**3),r*1.55),e<14&&o<8){let t=e*9+o;n.push(t,t+1,t+8+1,t+1,t+8+2,t+8+1)}}}e.setAttribute(`position`,new o(t,3)),e.setIndex(n),e.computeVertexNormals();let r=q(D.x,.06,D.z,.12),i=e=>({color:e});E.add(e,r,i((e,t,n,r)=>{let i=r.y>.16;e[0]=i?.36:.5,e[1]=i?.07:.46,e[2]=i?.06:.38}));let a=new ce(1,1,1);for(let e of[-.55,.35])E.add(a,r.clone().multiply(q(0,.22,e,0,1.05,.035,.2)),i(wt));E.add(a,r.clone().multiply(q(0,.2,-1.53,0,.82,.3,.04)),i([.36,.07,.06]))}let O={value:0},k=new s,Te=[],A=e=>(Te.push(e),e),Ee=()=>({...pe.clone(me.fog),uTime:O}),Oe=A(new v({vertexShader:_t,fragmentShader:vt,uniforms:Ee(),vertexColors:!0,fog:!0})),L=A(new v({vertexShader:_t,fragmentShader:vt,uniforms:Ee(),vertexColors:!0,fog:!0,side:2})),Ae=new n(A(b.geometry()),Oe),je=new n(A(x.geometry()),L);je.geometry.boundingSphere.radius+=.5;let Me=A(E.geometry());Me.translate(-D.x,-.12,-D.z);let Ne=new n(Me,L);Ne.position.set(D.x,I,D.z),k.add(Ae,je,Ne);let Fe=A(Et(e)),Ie={uSunH:{value:Le},uMoon:{value:Re},uTime:O,uSky:{value:Fe.texture},uHills:{value:A(Dt())}},W=new n(A(new ce(2,2,2)),A(new v({vertexShader:ft,fragmentShader:pt,uniforms:Ie,side:1,depthTest:!1,depthWrite:!1})));W.frustumCulled=!1,W.renderOrder=-1e3,k.add(W);let G=a.filter(e=>e.c===He&&e.i>3).map(e=>({l:e,d:-R(e.x,e.z)})).sort((e,t)=>t.d-e.d).slice(0,mt).map(({l:e})=>new u(e.x,e.y,e.z,.8));for(;G.length<mt;)G.push(new u(0,-100,0,0));let ze=A(new ne(192,72));ze.rotateX(-Math.PI/2);let Be=new n(ze,A(new v({vertexShader:ht,fragmentShader:gt,uniforms:{...Ie,uMiddle:{value:new t(P,F)},uLamps:{value:G}}})));Be.position.y=I,k.add(Be);{let e=new ee(1,1),r=A(new de);r.setIndex(e.getIndex()),r.setAttribute(`position`,e.getAttribute(`position`));let a=new Float32Array(l.length*3),o=new Float32Array(l.length*4),s=new Float32Array(l.length*3);l.forEach((e,t)=>{a.set([e.x,e.y,e.z],t*3),o.set([e.size,i(),e.kind,e.w],t*4),s.set(e.c,t*3)}),r.setAttribute(`iPos`,new oe(a,3)),r.setAttribute(`iPar`,new oe(o,4)),r.setAttribute(`iCol`,new oe(s,3)),r.instanceCount=l.length;let c=A(new v({vertexShader:yt,fragmentShader:bt,uniforms:{uTime:O},transparent:!0,depthWrite:!1,blending:2})),u=new n(r,c);u.frustumCulled=!1,u.renderOrder=2,k.add(u);let d=new n(A(new ee(1,1)),A(new v({vertexShader:xt,fragmentShader:St,uniforms:{uTime:O,uAt:{value:new g(B.x,f+.08,B.z)},uSize:{value:new t(.95,1.25)}},transparent:!0,depthWrite:!1,blending:2})));d.frustumCulled=!1,d.renderOrder=1,k.add(d)}return{group:k,frame(e){O.value+=e;let t=O.value;Ne.position.y=I+Math.sin(t*.9)*.022,Ne.rotation.set(Math.sin(t*.53)*.012,0,Math.sin(t*.7)*.022)},dispose(){for(let e of Te)e.dispose()}}}function Et(e){let t=new i(st,ct,{depthBuffer:!1,magFilter:h,minFilter:h,wrapS:a,wrapT:fe,generateMipmaps:!1}),r=new v({vertexShader:lt,fragmentShader:ut,uniforms:{uSunH:{value:Le},uMoon:{value:Re}},depthTest:!1,depthWrite:!1}),o=new ee(1,1),s=new n(o,r);s.frustumCulled=!1;let c=new ae;c.add(s);let l=e.getRenderTarget();try{e.setRenderTarget(t),e.render(c,new ue)}finally{e.setRenderTarget(l)}return o.dispose(),r.dispose(),t}function Dt(){let t=1024,n=new Uint8Array(t*4);for(let e=0;e<t;e++){let r=(e/t-.5)*Math.PI*2,i=Math.sin(r),a=Math.cos(r),o=.03+.1*ke(i*2.6+4,a*2.6+4),s=.01+.055*ke(i*4.3+21,a*4.3+21);n[e*4]=Math.round(o/.16*255),n[e*4+1]=Math.round(s/.16*255),n[e*4+3]=255}let r=new e(n,t,1,re);return r.magFilter=r.minFilter=h,r.wrapS=a,r.needsUpdate=!0,r}var Ot={x:V.x,y:H(V.x,V.z)+nt,z:V.z+.06},kt=[...Qe.flatMap(([e,t,n,r])=>[-.28,0,.28].map(i=>({x:e+Math.cos(n)*r*i,z:t-Math.sin(n)*r*i,y:H(e,t)+.56,ry:n+Math.PI,kind:`log`}))),{x:-.8,z:U.z1-.7,y:U.y+.1,ry:0,kind:`cushion`},{x:.5,z:U.z1-.6,y:U.y+.1,ry:0,kind:`cushion`}];function At(e){return{sky:1776186,fog:e?{color:2762312,near:70,far:260}:{color:2762312,near:14,far:150},hemi:{sky:11842286,ground:7232880,intensity:1.25},sun:{color:16765094,intensity:1.1}}}var jt=.5,Mt={x:2.2,z:-.4,near:2.6},Nt=null;function Pt(){try{let e=JSON.parse(localStorage.getItem(`dcneo-settings-v1`)??`{}`).speakerId;return typeof e==`string`?e:``}catch{return``}}function Ft(e,t,n){let r=e.createBuffer(2,Math.floor(t*e.sampleRate),e.sampleRate);for(let t=0;t<2;t++)n(r.getChannelData(t),e.sampleRate,t);return r}function It(e,t,n){let r=e.createBufferSource();return r.buffer=t,r.loop=!0,r.connect(n),r.start(),r}function Lt(e,t,n,r,i){t.value=(n+r)/2;let a=e.createOscillator();a.frequency.value=1/i;let o=e.createGain();o.gain.value=(r-n)/2,a.connect(o).connect(t),a.start()}function Rt(e,t,n,r){return Ft(e,9,(e,i,a)=>{let o=r,s=()=>((o=o*16807%2147483647)&65535)/65535,c=Math.floor(i*.017);for(let r=.2;r<8.6;r+=n*(.9+s()*.25)){s()<.18&&(r+=n*(2+s()*3));for(let n=0;n<3;n++){let o=Math.floor((r+n*.031)*i);for(let n=0;n<c&&o+n<e.length;n++){let r=Math.sin(Math.PI*n/c);e[o+n]+=Math.sin(2*Math.PI*t*n/i)*r*r*(a?.8:1)}}}})}function zt(){let e;try{e=new AudioContext({latencyHint:`playback`})}catch{return{at(){},stop(){}}}let t=Pt();t&&e.setSinkId?.(t).catch(()=>{});let n=e.createGain();n.gain.value=0,n.connect(e.destination),Nt??=he();let r=Nt,i=b(()=>{n.gain.setTargetAtTime(r.value?jt:0,e.currentTime,r.value?1.2:.1)}),a=Ft(e,5,e=>{for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1});{let t=e.createBiquadFilter();t.type=`lowpass`,t.frequency.value=420,t.Q.value=.3;let r=e.createGain();Lt(e,r.gain,.1,.34,7.3),It(e,a,t).playbackRate.value=.93,t.connect(r).connect(n);let i=e.createBiquadFilter();i.type=`bandpass`,i.frequency.value=1300,i.Q.value=.8;let o=e.createGain();Lt(e,o.gain,0,.05,3.1),It(e,a,i),i.connect(o).connect(n)}for(let[t,r,i,a]of[[4350,.46,-.6,7],[4820,.61,.55,23]]){let o=e.createGain();o.gain.value=.02;let s=e.createStereoPanner();s.pan.value=i,It(e,Rt(e,t,r,a),o),o.connect(s).connect(n)}let o=e.createGain();o.gain.value=0,o.connect(n);{let t=Ft(e,7,(e,t)=>{let n=0;for(let t=0;t<e.length;t++)n+=(Math.random()*2-1-n)*.02,e[t]=n*1.6;for(let n=0;n<60;n++){let n=Math.floor(Math.random()*(e.length-t*.05)),r=Math.floor(t*(.002+Math.random()*.012)),i=.25+Math.random()*.6;for(let t=0;t<r;t++)e[n+t]+=(Math.random()*2-1)*i*Math.exp(-5*t/r)}}),n=e.createBiquadFilter();n.type=`highpass`,n.frequency.value=120,It(e,t,n),n.connect(o)}let s=()=>void e.resume().catch(()=>{});window.addEventListener(`pointerdown`,s),window.addEventListener(`keydown`,s);let c=!1,l=-1;return{at(t,n){if(c)return;let r=Math.hypot(t-Mt.x,n-Mt.z)/Mt.near,i=.5/(1+r*r);Math.abs(i-l)<.004||(l=i,o.gain.setTargetAtTime(i,e.currentTime,.2))},stop(){c||(c=!0,i(),window.removeEventListener(`pointerdown`,s),window.removeEventListener(`keydown`,s),n.gain.setTargetAtTime(0,e.currentTime,.12),setTimeout(()=>void e.close().catch(()=>{}),600))}}}var Bt=[{id:ge,label:`いつもの部屋`,spawn:{x:0,z:-8,ry:Math.PI,yaw:Math.PI},ground:x,seats:we},{id:`chill`,label:`たそがれの島`,spawn:Ie,ground:Fe,seats:kt,look:At,mirror:Ot,build:Tt,sound:zt}];function Vt(e){return Bt.find(t=>t.id===e)??Bt[0]}var Ht=`space-world`;function Ut(){try{return Vt(y(localStorage.getItem(Ht))).id}catch{return ge}}function Wt(e){try{localStorage.setItem(Ht,e)}catch{}}var Gt=`space-world-sound`;function Kt(){try{return localStorage.getItem(Gt)!==`off`}catch{return!0}}function qt(e){try{localStorage.setItem(Gt,e?`on`:`off`)}catch{}}export{Bt as WORLDS,be as a,ye as i,Ut as loadWorld,Kt as loadWorldSound,Ee as n,S as o,ve as r,Wt as saveWorld,qt as saveWorldSound,Ce as t,Vt as worldOf};