import{At as e,C as t,Cr as n,Ft as r,Kn as i,Lr as a,Lt as o,Mr as s,Mt as c,Nr as l,O as u,Pr as d,Q as f,R as p,U as m,Y as ee,Yn as te,Zt as ne,dr as re,er as h,f as ie,h as ae,j as oe,jt as g,kt as se,ln as _,m as ce,nn as le,nr as ue,nt as de,qt as fe,rr as pe,rt as v,tt as me,u as he,v as ge,vt as y,y as b,yr as _e,zt as ve}from"./three.core-DiyaituU.js";import{n as ye}from"./three.module-B5OdAc6q.js";import{S as x,a as S,n as be,r as xe,x as Se}from"./index-DE-GdL-y.js";var C={x:11.4,z:-1.6,depth:2.2,width:3.8,h:.16};function Ce(e,t){return Math.abs(e-C.x)<=C.depth/2&&Math.abs(t-C.z)<=C.width/2?C.h:0}var w={x:0,z:2.5,top:2.9,ring:2.45,h:.45},T=[`w`,`e`],E=.9;function we(e){return e===`w`?{x:w.x-E,z:w.z,ry:Math.PI/2}:{x:w.x+E,z:w.z,ry:-Math.PI/2}}function D(e,t){return Math.hypot(e-w.x,t-w.z)<=w.top?w.h:0}var Te={bound(e){e.x=Ae(e.x,-13.7,13.7),e.z=Ae(e.z,-13.7,13.7)},height:(e,t)=>Math.max(D(e,t),Ce(e,t))},Ee={walk:1.3,jog:2.6,run:5.4,sneak:1},De=8.6/17;function O(e,t){let n=(t-e)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n}function Oe(e){return e===`walk`||e===`jog`||e===`run`||e===`sneak`?Ee[e]:0}function ke(e){return e===`crouch`||e===`sneak`||e===`sumo`}function Ae(e,t,n){return Math.min(n,Math.max(t,e))}var je=(e,t)=>Math.atan2(0-e,-13-t),k=[{kind:`sofa`,x:-5.8,z:-9.8,ry:je(-5.8,-9.8)},{kind:`chair`,x:-3.6,z:-11.3,ry:je(-3.6,-11.3)},{kind:`stool`,x:3.6,z:-11.3,ry:je(3.6,-11.3)},{kind:`bench`,x:5.8,z:-9.8,ry:je(5.8,-9.8)}],A={chair:.46,sofa:.42,stool:.76,bench:.44},Me={chair:{along:[0],back:.05},sofa:{along:[-.38,.38],back:.06},stool:{along:[0],back:0},bench:{along:[-.5,0,.5],back:0}};function Ne(e){let t=[];for(let n of e){let e=Math.sin(n.ry),r=Math.cos(n.ry),i=Math.cos(n.ry),a=-Math.sin(n.ry),o=Me[n.kind];for(let s of o.along)t.push({x:n.x+i*s-e*o.back,z:n.z+a*s-r*o.back,y:A[n.kind],ry:n.ry,kind:n.kind})}return t}var Pe=Ne(k),Fe=13214330,j=10122582,Ie=10272726,Le=8825539,Re=9213603,ze=15250592;function Be(e){let t=new ee,n=[],i=[],a=new Map,o=(e,t)=>{let n=`${e}:${t}`,o=a.get(n);if(!o){let s=t===`metal`?new ve({color:e,roughness:.35,metalness:.7}):new ve({color:e,roughness:t===`cloth`?.9:.5,metalness:0});o={plain:new r({color:e}),real:s},a.set(n,o),i.push(o.plain,o.real)}return o},s=new he(1,1,1),c=new u(1,1,1,20);i.push(s,c);let l=(e,t,r,i,a,o,s,c,l)=>{let u=new g(t,r.plain);u.position.set(i,a,o),u.scale.set(s,c,l),e.add(u),n.push({mesh:u,plain:r.plain,real:r.real})};for(let n of e){let e=new ee;if(e.position.set(n.x,0,n.z),e.rotation.y=n.ry,t.add(e),n.kind===`chair`){let t=A.chair;l(e,s,o(Fe,`wood`),0,t-.03,0,.48,.06,.46),l(e,s,o(ze,`cloth`),0,t+.005,.01,.42,.02,.4);for(let[n,r]of[[-.2,-.19],[.2,-.19],[-.2,.19],[.2,.19]])l(e,s,o(j,`wood`),n,(t-.06)/2,r,.045,t-.06,.045);for(let n of[-.2,.2])l(e,s,o(j,`wood`),n,t+.24,-.205,.045,.48,.045);l(e,s,o(Fe,`wood`),0,t+.36,-.21,.46,.2,.035)}else if(n.kind===`sofa`){let t=A.sofa;l(e,s,o(Le,`cloth`),0,.14,-.02,1.7,.2,.8);for(let n of[-.38,.38])l(e,s,o(Ie,`cloth`),n,t-.09,.03,.74,.18,.66);l(e,s,o(Le,`cloth`),0,t+.2,-.33,1.7,.62,.2);for(let n of[-.8,.8])l(e,s,o(Le,`cloth`),n,t+.02,-.02,.16,.38,.8);for(let[t,n]of[[-.75,-.33],[.75,-.33],[-.75,.3],[.75,.3]])l(e,c,o(j,`wood`),t,.02,n,.03,.04,.03)}else if(n.kind===`stool`){let t=A.stool;l(e,c,o(ze,`cloth`),0,t-.03,0,.2,.06,.2),l(e,c,o(Re,`metal`),0,(t-.06)/2,0,.025,t-.06,.025),l(e,c,o(Re,`metal`),0,.015,0,.22,.03,.22),l(e,c,o(Re,`metal`),0,.3,0,.16,.02,.16)}else{let t=A.bench;l(e,s,o(Fe,`wood`),0,t-.03,0,1.7,.06,.42);for(let n of[-.72,.72])l(e,s,o(j,`wood`),n,(t-.06)/2,0,.07,t-.06,.36)}}return{group:t,parts:n,owned:i}}function Ve(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function He(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function M(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;i=i*i*(3-2*i),a=a*a*(3-2*a);let o=He(n,r),s=He(n+1,r),c=He(n,r+1),l=He(n+1,r+1);return o+(s-o)*i+(c-o)*a+(o-s-c+l)*i*a}function Ue(e,t){return M(e,t)*.5+M(e*2.03+11.3,t*2.03+5.7)*.3+M(e*4.1+3.1,t*4.1+17.9)*.2}function N(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function P(e,t,n){return e+(t-e)*n}var We=0,Ge=-1.2,F=.12,Ke={r:10.9,w:[[.45,3,.6],[.3,5,2.1],[.2,2,4]]};function qe(e){let t=Ke.r;for(let[n,r,i]of Ke.w)t+=n*Math.sin(r*e+i);return t}function Je(e,t){let n=e-We,r=t-Ge;return qe(Math.atan2(n,r))-Math.hypot(n,r)}var Ye=.6,Xe=.2,I={x:-4.6,z:-4.8,h:1.5,s:3},L={x:2.2,z:-.4},R={x:7.3,z:.2},Ze=[{x:L.x,z:L.z,r0:3,r1:4.5,h:.74},{x:R.x,z:R.z+1.4,r0:2.2,r1:3.6,h:.5}];function z(e,t){let n=Je(e,t);if(n<=0)return Math.max(-1.5,F+n*Xe);let r=F+.6*(1-Math.exp(-n/2.5)),i=e-I.x,a=t-I.z;r+=I.h*Math.exp(-(i*i+a*a)/(2*I.s*I.s))*N(.5,4,n),r+=(Ue(e*.33+40,t*.33+9)-.5)*.16*N(1,4,n);for(let n of Ze)r=P(n.h,r,N(n.r0,n.r1,Math.hypot(e-n.x,t-n.z)));return r}var B={half:1.1,z0:8.6,z1:13.6,y:.66,endHalf:2.3,endZ:11.4,ramp:1.3};function Qe(e,t){let n=Math.abs(e);if(t>B.z1||n>(t>=B.endZ?B.endHalf:B.half))return-1/0;if(t>=B.z0)return B.y;let r=B.z0-B.ramp;return t<r?-1/0:P(z(e,r),B.y,(t-r)/B.ramp)}var $e={bound(e){for(let t of Ct){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r);i>=t.r||(i<1e-4?e.z+=t.r:(e.x=t.x+n/i*t.r,e.z=t.z+r/i*t.r))}let t=.18;if(e.z>=B.z0-B.ramp&&e.z<=B.z1-t&&Math.abs(e.x)<=(e.z>=B.endZ+t?B.endHalf:B.half)-t)return;let n=e.x-We,r=e.z-Ge,i=Math.hypot(n,r),a=qe(Math.atan2(n,r))+Ye;if(i<=a)return;let o=We+n/i*a,s=Ge+r/i*a,c=Math.hypot(e.x-o,e.z-s);for(let[n,r]of[[B.half-t,B.z0],[B.endHalf-t,B.endZ+t]]){let i=Math.min(n,Math.max(-n,e.x)),a=Math.min(B.z1-t,Math.max(r,e.z)),l=Math.hypot(e.x-i,e.z-a);l<c&&(c=l,o=i,s=a)}e.x=o,e.z=s},height(e,t){return Math.max(0,z(e,t),Qe(e,t))}},et={x:0,z:11.6,ry:Math.PI,yaw:Math.PI},tt=new s(-.42,-.91).normalize(),nt=new l(tt.x,.14,tt.y).normalize(),rt=new l(.3,.31,.9).normalize(),it=[.1,.118,.25],at=[.04,.034,.052],ot=[.46,.22,.13],st=[.08,.1,.16],ct=[1,.6,.27],lt=[1,.42,.1];function ut(e){return e<.5?e:.5+(1-Math.exp(-(e-.5)*2))*.5}function dt(e,t,n,r){let i=n.y*.5+.5,a=P(at[0],it[0],i),o=P(at[1],it[1],i),s=P(at[2],it[2],i),c=Math.max(0,n.x*nt.x+n.y*nt.y+n.z*nt.z);a+=ot[0]*c,o+=ot[1]*c,s+=ot[2]*c;let l=Math.max(0,n.x*rt.x+n.y*rt.y+n.z*rt.z);a+=st[0]*l,o+=st[1]*l,s+=st[2]*l;for(let r of e){let e=r.x-t.x,i=r.y-t.y,c=r.z-t.z,l=e*e+i*i+c*c,u=l/(r.range*r.range);if(u>=1)continue;let d=Math.sqrt(l)||1e-4,f=Math.max(0,(n.x*e+n.y*i+n.z*c)/d*.75+.25),p=r.i*f*(1-u)*(1-u)/(1+l*r.k);a+=r.c[0]*p,o+=r.c[1]*p,s+=r.c[2]*p}r[0]=a,r[1]=o,r[2]=s}var ft=class{lamps;pos=[];col=[];sway=[];index=[];v=new l;n=new l;local=new l;localN=new l;nm=new se;light=[0,0,0];tint=[0,0,0];constructor(e){this.lamps=e}get count(){return this.pos.length/3}corner(e,t,n,r,i,a,o=0){return this.pos.push(e,t,n),this.col.push(ut(r),ut(i),ut(a)),this.sway.push(o),this.count-1}lit(e,t,n,r=0,i=1){return dt(this.lamps,e,t,this.light),this.corner(e.x,e.y,e.z,n[0]*this.light[0]*i,n[1]*this.light[1]*i,n[2]*this.light[2]*i,r)}tri(e,t,n){this.index.push(e,t,n)}add(e,t,n){let r=e.getAttribute(`position`),i=e.getAttribute(`normal`),a=this.count;this.nm.getNormalMatrix(t);let{v:o,n:s,local:c,localN:l,tint:u}=this;for(let e=0;e<r.count;e++){c.fromBufferAttribute(r,e),l.fromBufferAttribute(i,e),n.warp?.(c),o.copy(c).applyMatrix4(t),s.copy(l).applyMatrix3(this.nm).normalize(),typeof n.color==`function`?n.color(u,o,s,c,l):(u[0]=n.color[0],u[1]=n.color[1],u[2]=n.color[2]);let a=typeof n.sway==`function`?n.sway(o,c):n.sway??0;n.glow?this.corner(o.x,o.y,o.z,u[0]*n.glow,u[1]*n.glow,u[2]*n.glow,a):this.lit(o,s,u,a,n.shadow?.(o)??1)}let d=e.getIndex();if(d)for(let e=0;e<d.count;e++)this.index.push(a+d.getX(e));else for(let e=0;e<r.count;e++)this.index.push(a+e)}geometry(){let e=new ie;return e.setAttribute(`position`,new m(this.pos,3)),e.setAttribute(`color`,new m(this.col,3)),e.setAttribute(`sway`,new m(this.sway,1)),e.setIndex(this.index),e.computeBoundingSphere(),e}},pt=[[[0,7.6],[.5,5.6],[1.3,3.9],[1.9,2.4]],[[-.6,-1.3],[-2.2,-2.6],[-3.4,-3.7]],[[5,.6],[6.2,1.5],[7.2,2.1]]];function mt(e,t){let n=1/0;for(let r of pt)for(let i=0;i+1<r.length;i++){let[a,o]=r[i],[s,c]=r[i+1],l=s-a,u=c-o,d=Math.min(1,Math.max(0,((e-a)*l+(t-o)*u)/(l*l+u*u)));n=Math.min(n,Math.hypot(e-a-l*d,t-o-u*d))}return n}var ht=[[2.4,-10.1,5.6,`fir`],[4.7,-9.2,7,`fir`],[6.6,-7.9,5.2,`fir`],[8.3,-5.6,6.2,`fir`],[-8.7,-1.9,6.4,`fir`],[-9.3,.9,5,`fir`],[-9,-7,5.8,`fir`],[-7.4,3.9,4.2,`round`],[-5,6.4,3.6,`round`],[4.9,6.5,3.9,`round`],[9.4,-2.6,4.4,`round`]],gt=[[-1.3,7.7],[2.1,5.3],[.3,3.4],[-2.9,-1.4],[9.1,2.9],[-1.6,-9.6]],_t=[[-.9,1.9],[5.1,1.6],[5,-2.7],[1.3,-3.9]],vt=[...[.95,3.2,5.25].map(e=>[L.x+Math.sin(e)*2.05,L.z+Math.cos(e)*2.05,e,1.9]),[-.4,-9.4,Math.atan2(.42,.91),1.7]],yt={x:L.x-2.9,z:L.z+1.5},bt=[[-6.6,7,.55],[-7.3,6.4,.3],[6.9,6.6,.5],[7.6,6,.28],[10.2,-1.2,.45],[-10.4,-3.2,.6],[-10,-4.1,.3],[-2.6,-10.9,.5],[5.6,-10.3,.42],[-6.4,-2.9,.4],[4.8,-3.9,.36],[-3.4,9.4,.4],[3.3,9.3,.34],[-.2,-6.6,.3],[-8.2,-5.6,.45],[9.6,4.6,.38]],xt=2.4,St=1.52,Ct=[{x:I.x,z:I.z,r:.95},{x:L.x,z:L.z,r:.85},{x:yt.x,z:yt.z,r:.45},...ht.map(([e,t])=>({x:e,z:t,r:.4})),...gt.map(([e,t])=>({x:e,z:t,r:.22})),..._t.map(([e,t])=>({x:e,z:t,r:.2})),...vt.flatMap(([e,t,n,r])=>[-.3,0,.3].map(i=>({x:e+Math.cos(n)*r*i,z:t-Math.sin(n)*r*i,r:.36}))),...[-2,-1,0,1,2].map(e=>({x:R.x+e*.9,z:R.z-.15,r:.5})),...bt.filter(([,,e])=>e>=.4).map(([e,t,n])=>({x:e,z:t,r:n*.95}))],wt=`0.99955`,Tt=`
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
`,Et=`
uniform vec2 uSunH;
vec2 glowOf(vec2 h) {
  float s = dot(h, uSunH) * 0.5 + 0.5;
  return vec2(s * s, pow(s, 7.0));
}
vec3 horizonOf(vec2 glow) {
  return mix(mix(vec3(0.115, 0.10, 0.20), vec3(0.80, 0.27, 0.19), glow.x), vec3(1.0, 0.58, 0.21), glow.y);
}
`,Dt=2048,Ot=512,kt=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
}
`,At=`
varying vec2 vUv;
uniform vec3 uMoon;
${Tt}
${Et}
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
`,jt=`
uniform sampler2D uSky;
uniform sampler2D uHills;
uniform vec3 uMoon;
uniform float uTime;
${Tt}
${Et}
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
`,Mt=`
varying vec3 vDir;
void main() {
  vDir = position;
  // only which way the camera looks: the sky is never nearer or farther
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}
`,Nt=`
varying vec3 vDir;
${jt}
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
  float disc = smoothstep(${wt} - edge, ${wt} + edge, md) * (0.35 + 0.65 * clear);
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
`,Pt=6,Ft=`
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,It=`
varying vec3 vW;
uniform vec2 uMiddle;
uniform vec4 uLamps[${Pt}];
${jt}
float shoreR(float t) {
  return ${Ke.r.toFixed(3)}${Ke.w.map(([e,t,n])=>` + ${e.toFixed(3)} * sin(${t.toFixed(1)} * t + ${n.toFixed(3)})`).join(``)};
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
  for (int i = 0; i < ${Pt}; i++) {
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
`,Lt=`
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
`,Rt=`
varying vec3 vCol;
#include <common>
#include <fog_pars_fragment>
void main() {
  gl_FragColor = vec4(vCol, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`,zt={glow:0,firefly:1,spark:2,petal:3},Bt=`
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
`,Vt=`
varying vec2 vUv;
varying vec4 vCol;
void main() {
  float r2 = dot(vUv, vUv);
  float g = exp(-r2 * 5.0) * 0.55 + exp(-r2 * 38.0) * 0.6;
  g *= 1.0 - smoothstep(0.7, 1.0, r2);
  gl_FragColor = vec4(vCol.rgb, g * vCol.a);
}
`,Ht=`
uniform vec3 uAt;
uniform vec2 uSize;
varying vec2 vUv;
void main() {
  vec3 right = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
  vec3 w = uAt + right * position.x * uSize.x + vec3(0.0, (position.y + 0.5) * uSize.y, 0.0);
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}
`,Ut=`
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
`,Wt=new l(0,1,0);function V(t,n,r,i=0,a=1,o=a,s=a,c=0,u=0){return new e().compose(new l(t,n,r),new le().setFromEuler(new p(c,i,u,`YXZ`)),new l(a,o,s))}function H(t,n,r,i,a,o,s=7){let c=r.clone().sub(n),d=c.length(),f=new e().compose(n.clone().add(r).multiplyScalar(.5),new le().setFromUnitVectors(Wt,c.divideScalar(d)),new l(1,d,1));t.add(new u(a,i,1,s,1),f,o)}var U=(e,t,n)=>new l(e,t,n);function W(e,t){return{color:(n,r,i,a,o)=>{let s=Math.abs(o.y)>.9?t:e;n[0]=s[0],n[1]=s[1],n[2]=s[2]}}}var G=[.105,.07,.05],Gt=[.27,.19,.125],K=[.14,.095,.065],Kt=[.3,.285,.27];function qt(e){let r=Ve(68),i=[],a=[],o=(e,t,n,r=4.2,o=1.5)=>{i.push({x:e,y:t,z:n,c:ct,i:r,k:.9,range:9.5}),a.push({x:e,y:t,z:n,size:o,kind:zt.glow,w:.12,c:[1,.56,.22]})},c=z(L.x,L.z);i.push({x:L.x,y:c+.55,z:L.z,c:lt,i:5.5,k:.55,range:11}),a.push({x:L.x,y:c+.5,z:L.z,size:3.2,kind:zt.glow,w:.3,c:[1,.4,.1]});for(let e=0;e<14;e++)a.push({x:L.x,y:c+.3,z:L.z,size:.07+r()*.05,kind:zt.spark,w:0,c:[1,.55,.15]});let p=gt.map(([e,t])=>{let n=z(e,t);return{x:e,z:t,y:n,top:n+2.25}});for(let e of p)o(e.x+.34,e.top-.32,e.z);let te=[[-B.endHalf+.12,B.z1-.12,1.75],[B.endHalf-.12,B.z1-.12,1.75],[-B.half+.06,9.3,1.55],[B.half-.06,10.7,1.55]];for(let[e,t,n]of te)o(e,B.y+n+.1,t,3.4,1.3);let h=z(I.x,I.z),ae=[.5,2.6,4.6].map(e=>({x:I.x+Math.sin(e)*2,y:h+2.7,z:I.z+Math.cos(e)*2}));for(let e of ae)o(e.x,e.y,e.z,4,1.5);let oe=_t.map(([e,t])=>({x:e,z:t,y:z(e,t),top:z(e,t)+3.1})),se=(e,t,n)=>U(I.x+Math.sin(e)*n,h+t,I.z+Math.cos(e)*n),_=oe.map(e=>U(e.x,e.top-.05,e.z)),ce=[[se(.9,3.9,1.6),_[0]],[_[0],_[1]],[_[1],_[2]],[_[2],_[3]],[_[3],se(1.75,4,1.7)],[_[0],_[2]]],le=(e,t,n)=>{let r=e.clone().lerp(t,n);return r.y-=e.distanceTo(t)*.11*4*n*(1-n),r},ue=[];for(let[e,t]of ce){let n=Math.max(3,Math.round(e.distanceTo(t)/.5));for(let r=1;r<n;r++)ue.push(le(e,t,r/n))}ue.forEach((e,t)=>{a.push({x:e.x,y:e.y-.05,z:e.z,size:.34,kind:zt.glow,w:.05,c:[1,.68,.36]}),t%3==0&&i.push({x:e.x,y:e.y-.05,z:e.z,c:ct,i:1.5,k:.8,range:6.5})});let v=yt;o(v.x,z(v.x,v.z)+.62,v.z,2.2,.9);let y=new ft(i),b=new ft(i),_e=(e,t,n)=>{let r=Je(t,n),i=Ue(t*.9,n*.9),a=M(t*.23+7,n*.23+3),o=N(.5,-.3,r),s=[P(.4,.2,o)+i*.06,P(.34,.17,o)+i*.05,P(.24,.13,o)+i*.03],c=[P(.085,.17,a)+i*.04,P(.23,.29,a)+i*.07,P(.085,.07,a)+i*.02],l=[.23+i*.06,.17+i*.05,.11+i*.03],u=N(.9,2.3,r+(i-.5)*1.2),d=Math.hypot(t-L.x,n-L.z),f=1-N(.3,.85,mt(t,n)+(i-.5)*.35);f=Math.max(f,1-N(3,3.7,d+(i-.5)*.5),1-N(.4,1.3,Math.hypot(t-R.x,n-R.z-1.6)-1));for(let t=0;t<3;t++)e[t]=P(P(s[t],c[t],u),l[t],f*u);let p=1-N(.3,.75,d);for(let t=0;t<3;t++)e[t]*=1-p*.75;return{grass:u*(1-f)}},ve=[{x:I.x,z:I.z,r:5.2,k:.3}];for(let[e,t,n,r]of ht)ve.push({x:e,z:t,r:r===`fir`?n*.3:n*.42,k:.38});let x=e=>{let t=1;for(let n of ve)t*=1-n.k*(1-N(n.r*.35,n.r,Math.hypot(e.x-n.x,e.z-n.z)));return t};{let e=.4,t=new Int32Array(6889).fill(-1),n=new l,r=new l,i=[0,0,0];for(let a=0;a<=82;a++)for(let o=0;o<=82;o++){let s=(o-41)*e+We,c=(a-41)*e+Ge;if(Je(s,c)<-1.7)continue;let l=.15;n.set(s,z(s,c),c),r.set(z(s-l,c)-z(s+l,c),2*l,z(s,c-l)-z(s,c+l)).normalize(),_e(i,s,c),t[a*83+o]=y.lit(n,r,i,0,x(n))}for(let e=0;e<82;e++)for(let n=0;n<82;n++){let r=t[e*83+n],i=t[e*83+n+1],a=t[(e+1)*83+n],o=t[(e+1)*83+n+1];r<0||i<0||a<0||o<0||(y.tri(r,a,i),y.tri(i,a,o))}}let S=new f(1,1),be=new f(1,2),xe=(e,t,n,i=.35,a=1)=>{let o=r()*100,s=new f(1,1),c=s.getAttribute(`position`),u=new l;for(let e=0;e<c.count;e++)u.fromBufferAttribute(c,e),u.multiplyScalar(.72+.5*M(u.x*1.7+o,u.y*1.7+u.z*1.3+o)),c.setXYZ(e,u.x,u.y,u.z);s.computeVertexNormals();let d=.8+r()*.4;y.add(s,V(e,z(e,t)+n*(.6-i),t,r()*6.3,n*(.9+r()*.5),n*.62,n),{color:[Kt[0]*d*a,Kt[1]*d*a,Kt[2]*d*a*1.04]})};{let e=new u(1,1.08,1,7,1);for(let[t,n]of[[1.25,7],[1.85,10],[2.45,13],[3.05,16]])for(let i=0;i<n;i++){let a=i/n*Math.PI*2+t*1.7+(r()-.5)*.15,o=L.x+Math.sin(a)*(t+(r()-.5)*.1),s=L.z+Math.cos(a)*(t+(r()-.5)*.1),c=.5+r()*.25,l=.25+r()*.07;y.add(e,V(o,z(o,s)+.012,s,r()*6.3,l*(1+r()*.25),.06,l),{color:[Kt[0]*c,Kt[1]*c,Kt[2]*c]})}let t=pt[0];for(let n=0;n+1<t.length;n++)for(let i=.1;i<1;i+=.36){let a=P(t[n][0],t[n+1][0],i)+(r()-.5)*.2,o=P(t[n][1],t[n+1][1],i)+(r()-.5)*.1,s=.5+r()*.22;y.add(e,V(a,z(a,o)+.01,o,r()*6.3,.34+r()*.08,.06,.27+r()*.06),{color:[Kt[0]*s,Kt[1]*s,Kt[2]*s]})}for(let e=0;e<9;e++){let t=e/9*Math.PI*2;xe(L.x+Math.sin(t)*.6,L.z+Math.cos(t)*.6,.17+r()*.05,.2,.8)}for(let e=0;e<5;e++){let t=e/5*Math.PI*2+.4;H(y,U(L.x+Math.sin(t)*.36,c+.03,L.z+Math.cos(t)*.36),U(L.x-Math.sin(t)*.05,c+.46,L.z-Math.cos(t)*.05),.07,.055,W([.05,.035,.03],[.35,.16,.06]),6)}for(let e=0;e<9;e++){let e=r()*6.3,t=r()*.3;y.add(S,V(L.x+Math.sin(e)*t,c+.05,L.z+Math.cos(e)*t,r()*6,.07+r()*.05,.04),{color:[1,.36+r()*.2,.06],glow:1})}for(let[e,t,n]of bt)xe(e,t,n)}{let e=new he(1,1,1),t=(t,n,i,a,o=0)=>{let s=.8+r()*.4;y.add(e,V(t+(r()-.5)*.03,n-.025,i,(r()-.5)*.012,a+(r()-.5)*.06,.05,.215,o),{color:[Gt[0]*s,Gt[1]*s,Gt[2]*s]})},n=B.z0-B.ramp,i=z(0,n),a=-Math.atan2(B.y-i,B.ramp);for(let e=n+.12;e<B.z0;e+=.235)t(0,P(i,B.y,(e-n)/B.ramp)+.005,e,B.half*2,a);for(let e=B.z0+.12;e<B.z1;e+=.235)t(0,B.y,e,(e>B.endZ?B.endHalf:B.half)*2);for(let t of[-B.half+.2,B.half-.2])y.add(e,V(t,B.y-.12,(B.z0+B.z1)/2,0,.1,.14,B.z1-B.z0),{color:K});for(let t of[B.endZ+.15,B.z1-.2])y.add(e,V(0,B.y-.12,t,0,B.endHalf*2-.2,.14,.1),{color:K});let o=[];for(let e=B.z0+.4;e<B.endZ;e+=1.45)o.push([-B.half+.06,e],[B.half-.06,e]);for(let e of[-B.endHalf+.12,0,B.endHalf-.12])o.push([e,B.z1-.12]);o.push([-B.endHalf+.12,B.endZ+.12],[B.endHalf-.12,B.endZ+.12]);for(let[e,t]of o){let n=te.find(n=>Math.abs(n[0]-e)<.3&&Math.abs(n[1]-t)<.5);H(y,U(e,-1.2,t),U(e,B.y+(n?n[2]:.16),t),.085,.07,W(K,[.3,.22,.14]))}}let Se=new u(.115,.095,.27,6,2),C=new u(.05,.14,.06,6,1),Ce={color:(e,t,n,r)=>{let i=1-Math.min(1,Math.abs(r.y)/.135);e[0]=1,e[1]=P(.42,.86,i),e[2]=P(.12,.56,i)},glow:1.3},w=(e,t,n,r=1)=>{y.add(Se,V(e,t,n,0,r),Ce),y.add(C,V(e,t+.165*r,n,0,r),{color:K}),y.add(C,V(e,t-.155*r,n,0,r*.7,r*.6,r*.7,Math.PI),{color:K})};for(let e of p)H(y,U(e.x,e.y-.2,e.z),U(e.x,e.top,e.z),.065,.05,W(K,[.3,.22,.14])),H(y,U(e.x-.08,e.top-.1,e.z),U(e.x+.42,e.top-.02,e.z),.03,.025,{color:K},5),H(y,U(e.x+.34,e.top-.03,e.z),U(e.x+.34,e.top-.16,e.z),.008,.008,{color:K},4),w(e.x+.34,e.top-.32,e.z);for(let[e,t,n]of te)w(e,B.y+n+.1,t,.9);for(let e of ae)H(y,U(e.x,e.y+.17,e.z),U(e.x,e.y+1.35,e.z),.008,.008,{color:K},4),w(e.x,e.y,e.z,1.1);for(let e of oe)H(y,U(e.x,e.y-.2,e.z),U(e.x,e.top,e.z),.06,.04,W(K,[.3,.22,.14]));{let e=new fe(.035,0);for(let[e,t]of ce){let n=Math.max(3,Math.round(e.distanceTo(t)/.5));for(let r=0;r<n;r++)H(y,le(e,t,r/n),le(e,t,(r+1)/n),.007,.007,{color:[.03,.03,.035],glow:1},3)}for(let t of ue)y.add(e,V(t.x,t.y-.05,t.z),{color:[1,.8,.5],glow:1.3})}{let e=new u(.19,.2,1,9,1),t=new re(1,12,8),n=[[.5,.14,.09],[.55,.36,.07],[.07,.25,.27],[.62,.55,.45]],i=0;for(let[a,o,s,c]of vt){let l=z(a,o),u=U(Math.cos(s),0,-Math.sin(s));y.add(e,V(a,l+.36,o,s,1,c,1,0,Math.PI/2),W(G,[.42,.3,.17]));for(let t of[-1,1]){let n=a+u.x*t*c*.32,i=o+u.z*t*c*.32;y.add(e,V(n,l+.08,i,r()*3,.85,.24,.85),W(G,[.42,.3,.17]))}let d=n[i++%n.length],f=a+u.x*(r()-.5)*c*.5,p=o+u.z*(r()-.5)*c*.5;y.add(t,V(f,l+.58,p,r()*3,.24,.07,.24),{color:d})}let a=z(v.x,v.z);y.add(e,V(v.x,a+.2,v.z,.4,1.7,.44,1.7),W(G,[.42,.3,.17])),w(v.x,a+.62,v.z,.8),y.add(t,V(-.8,B.y+.06,B.z1-.7,.3,.27,.07,.27),{color:n[2]}),y.add(t,V(.5,B.y+.06,B.z1-.6,1.1,.27,.07,.27),{color:n[0]})}{let e=new he(1,1,1),t=z(R.x,R.z)+St;y.add(e,V(R.x,t,R.z,0,3.84,2.6399999999999997,.1),{color:[.2,.135,.09]});for(let e of[-1,1]){let n=R.x+e*1.82;H(y,U(n,z(n,R.z)-.2,R.z-.02),U(n,t+xt/2+.3,R.z-.02),.07,.06,W(K,[.3,.22,.14])),H(y,U(n,z(n,R.z-.9)-.1,R.z-.9),U(n,t+.3,R.z-.05),.05,.04,{color:K},5)}}let T=(e,t,n,i,a,o,s,c,l)=>{let u=r()*50,d=c[Math.floor(r()*c.length)];e.add(t,V(n,i,a,r()*6.3,o,o*s,o),{warp:e=>void e.multiplyScalar(.8+.42*M(e.x*2.1+u,e.y*2.1+e.z*1.7+u)),color:(e,t,n)=>{let r=(.7+.3*n.y)*(.85+.3*M(t.x*1.1+u,t.z*1.1+t.y*.7));e[0]=d[0]*r,e[1]=d[1]*r,e[2]=d[2]*r},sway:l})},E=[];{let e=[[.8,.42,.52],[.88,.56,.62],[.72,.36,.5],[.92,.7,.72]],t=U(I.x,h-.2,I.z),n={color:(e,t)=>{let n=.75+.5*M(Math.atan2(t.x-I.x,t.z-I.z)*4,t.y*.5);e[0]=G[0]*n*1.15,e[1]=G[1]*n,e[2]=G[2]*n}};H(y,t,t.clone().add(U(0,.7,0)),.82,.56,n,12),H(y,t.clone().add(U(0,.6,0)),t.clone().add(U(.12,1.9,.05)),.57,.46,n,12);let i=t.clone().add(U(.1,3.1,-.05));H(y,t.clone().add(U(.12,1.85,.05)),i,.46,.38,n,12);for(let t=0;t<7;t++){let a=t/7*Math.PI*2+.35+(r()-.5)*.3,o=2.6+r()*1,s=i.clone().add(U(Math.sin(a)*o*.5,.9+r()*.3,Math.cos(a)*o*.5)),c=i.clone().add(U(Math.sin(a)*o,1.5+r()*.9,Math.cos(a)*o));H(y,i.clone().add(U(0,-.3,0)),s,.22,.14,n,7),H(y,s,c,.14,.05,n,6);let l=s.clone().add(U(Math.sin(a+1.1)*.9,.9,Math.cos(a+1.1)*.9));H(y,s,l,.07,.03,n,5);for(let t=0;t<6;t++){let n=r()*Math.PI*2,i=t===0?0:.7+r()*.9;T(b,be,c.x+Math.sin(n)*i,c.y+.25+(r()-.35)*1.1,c.z+Math.cos(n)*i,.85+r()*.55,.78,e,.8)}T(b,be,l.x,l.y+.3,l.z,.9+r()*.3,.78,e,.8),T(b,S,P(s.x,c.x,.5),P(s.y,c.y,.5)+.45,P(s.z,c.z,.5),.7+r()*.3,.75,e,.8),E.push(c)}for(let[t,n,r,a]of[[0,3.3,0,1.6],[1.1,2.7,.8,1.4],[-1,2.8,-.7,1.4],[.2,2.5,-1.3,1.2],[-.5,2.4,1.2,1.2]])T(b,be,i.x+t,i.y+n,i.z+r,a,.75,e,.8)}for(let e=0;e<46;e++){let t=E[e%E.length],n=t.x+(r()-.5)*3.4,i=t.z+(r()-.5)*3.4,o=t.y-.4+r()*.8;a.push({x:n,y:o,z:i,size:.05+r()*.03,kind:zt.petal,w:Math.max(1,o-z(n,i)-.15),c:[1,.62,.7]})}{let e=new t(1,1,9,1),n=[[.03,.085,.07],[.04,.1,.075],[.025,.075,.07]],i=[[.07,.19,.07],[.1,.22,.06],[.055,.16,.075]];for(let[t,a,o,s]of ht){let c=z(t,a)-.15;if(s===`fir`){H(y,U(t,c,a),U(t,c+o*.5,a),.17,.09,W(G,G),6);let i=n[Math.floor(r()*n.length)];for(let n=0;n<5;n++){let s=n/4,l=P(o*.27,o*.085,s),u=P(o*.34,o*.26,s),d=c+o*P(.2,.74,s)+u/2,f=r()*9;b.add(e,V(t+(r()-.5)*.08,d,a+(r()-.5)*.08,r()*6.3,l,u,l,(r()-.5)*.06),{color:(e,t,n)=>{let r=(.7+.3*n.y)*(.8+.4*M(t.x*3+f,t.y*3+t.z*2));e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r},warp:e=>{e.y<0&&e.multiplyScalar(1+(M(Math.atan2(e.x,e.z)*2.2+f,f)-.5)*.35)},sway:e=>(e.y-c)/o*.5})}}else{H(y,U(t,c,a),U(t+.08,c+o*.55,a),.15,.09,W([.2,.18,.16],G),6);let e=c+o*.7;T(b,be,t,e,a,o*.3,.85,i,.6);for(let n=0;n<4;n++){let s=n/4*Math.PI*2+r();T(b,S,t+Math.sin(s)*o*.2,e+(r()-.6)*o*.2,a+Math.cos(s)*o*.2,o*(.18+r()*.06),.8,i,.6)}}}for(let[e,t,n]of[[-6,7.4,.6],[6.3,7.1,.55],[-9.6,-2.6,.7],[9,4,.6],[-2,-10.2,.6],[6,-9.6,.65],[-7.2,-6.6,.7],[-5.9,-2.2,.5],[8.6,-4,.6],[-3,8.6,.5],[3.9,8.4,.5],[9.6,.4,.5]]){let a=z(e,t);T(b,S,e,a+n*.45,t,n,.7,i,.3),T(b,S,e+n*.7,a+n*.3,t+(r()-.5)*n,n*.65,.7,i,.3)}}{let e=new l,t=[0,0,0],n=[0,0,0],a=new l(0,1,0),o=(e,t,n,r,i,a,o,s,c)=>{let l=Math.cos(a)*i,u=Math.sin(a)*i,d=b.corner(e-l,t,n-u,s[0],s[1],s[2],0),f=b.corner(e+l,t,n+u,s[0],s[1],s[2],0),p=b.corner(e-Math.sin(a)*o,t+r,n+Math.cos(a)*o,c[0],c[1],c[2],r*1.6);b.tri(d,f,p)},s=0;for(let c=0;c<6e4&&s<7e3;c++){let c=We+(r()-.5)*26,l=Ge+(r()-.5)*26;if(Je(c,l)<1.1||Qe(c,l)>-1)continue;let{grass:u}=_e(n,c,l);if(u<.55||r()>u)continue;let d=z(c,l);e.set(c,d,l),dt(i,e,a,t);let f=x(e),p=M(c*.5+20,l*.5+31),m=[n[0]*t[0]*f*.8,n[1]*t[1]*f*.8,n[2]*t[2]*f*.8],ee=[(n[0]*1.5+.03)*t[0]*f,(n[1]*1.45+.03)*t[1]*f,n[2]*1.2*t[2]*f];for(let e=0;e<3;e++){let e=(.12+r()*.16)*(.7+p*1.3);o(c+(r()-.5)*.16,d-.01,l+(r()-.5)*.16,e,.022+r()*.014,r()*Math.PI,(r()-.5)*e*.7,m,ee)}if(s++,p>.56&&r()<.07){let e=r()<.5?[.95,.92,.8]:r()<.5?[.95,.8,.4]:[.75,.66,.95],n=d+.2+r()*.14,i=1.25,a=.018+r()*.012,o=e[0]*(t[0]*i+.05),s=e[1]*(t[1]*i+.05),u=e[2]*(t[2]*i+.05),f=[b.corner(c-a,n,l,o,s,u,.3),b.corner(c,n+a*.5,l-a,o,s,u,.3),b.corner(c+a,n,l,o,s,u,.3),b.corner(c,n+a*.5,l+a,o,s,u,.3)];b.tri(f[0],f[1],f[2]),b.tri(f[0],f[2],f[3])}}let c=new u(.022,.022,.16,5,1),d=(n,s)=>{let l=Math.max(z(n,s),-.13);e.set(n,.62,s),dt(i,e,a,t);let u=.9+r()*.7,d=[.06*t[0],.09*t[1],.04*t[2]],f=[.16*t[0],.2*t[1],.07*t[2]],p=(r()-.5)*.3,m=r()*Math.PI;o(n,l,s,u,.014,m,p,d,f),o(n+.04,l,s+.03,u*.8,.016,m+1.3,-p,d,f),r()<.55&&b.add(c,V(n-Math.sin(m)*p*.93,l+u*.93,s+Math.cos(m)*p*.93),{color:[.2,.11,.06],sway:u*1.5})};for(let[e,t,n,i]of[[-3.3,9.6,26,1.5],[3.4,9.5,22,1.4],[-10.6,.6,20,1.5],[9.9,-4.4,16,1.2],[3.6,-11.4,14,1.2]])for(let a=0;a<n;a++){let n=e+(r()-.5)*i*2,a=t+(r()-.5)*i*2,o=Je(n,a);o>.5||o<-1.3||Qe(n,a)>-1||d(n,a)}}for(let e=0;e<70;e++){let e=r()*Math.PI*2,t=3+r()*8,n=We+Math.sin(e)*t,i=Ge+Math.cos(e)*t;Je(n,i)<-.5||Math.hypot(n-L.x,i-L.z)<3||a.push({x:n,y:Math.max(z(n,i),F)+.5+r()*1.4,z:i,size:.13+r()*.07,kind:zt.firefly,w:0,c:[.75,1,.35]})}let we=new ft(i),D={x:-3.45,z:12.3};{let e=new ie,t=[],n=[];for(let e=0;e<=14;e++){let r=e/14*2-1,i=r>0?.6*(1-r**2.2)**.7:.6*(1-.3*r*r),a=.3+.06*r*r+.14*Math.max(0,r)**2;for(let o=0;o<=8;o++){let s=o/8*2-1;if(t.push(s*i,a-.4*(1-Math.abs(s)**2.4)*(1-.45*Math.max(0,r)**3),r*1.55),e<14&&o<8){let t=e*9+o;n.push(t,t+1,t+8+1,t+1,t+8+2,t+8+1)}}}e.setAttribute(`position`,new m(t,3)),e.setIndex(n),e.computeVertexNormals();let r=V(D.x,.06,D.z,.12),i=e=>({color:e});we.add(e,r,i((e,t,n,r)=>{let i=r.y>.16;e[0]=i?.36:.5,e[1]=i?.07:.46,e[2]=i?.06:.38}));let a=new he(1,1,1);for(let e of[-.55,.35])we.add(a,r.clone().multiply(V(0,.22,e,0,1.05,.035,.2)),i(Gt));we.add(a,r.clone().multiply(V(0,.2,-1.53,0,.82,.3,.04)),i([.36,.07,.06]))}let Te={value:0},Ee=new ee,De=[],O=e=>(De.push(e),e),Oe=()=>({...n.clone(ye.fog),uTime:Te}),ke=O(new pe({vertexShader:Lt,fragmentShader:Rt,uniforms:Oe(),vertexColors:!0,fog:!0})),Ae=O(new pe({vertexShader:Lt,fragmentShader:Rt,uniforms:Oe(),vertexColors:!0,fog:!0,side:2})),je=new g(O(y.geometry()),ke),k=new g(O(b.geometry()),Ae);k.geometry.boundingSphere.radius+=.5;let A=O(we.geometry());A.translate(-D.x,-.12,-D.z);let Me=new g(A,Ae);Me.position.set(D.x,F,D.z),Ee.add(je,k,Me);let Ne=O(Jt(e)),Pe={uSunH:{value:tt},uMoon:{value:rt},uTime:Te,uSky:{value:Ne.texture},uHills:{value:O(Yt())}},Fe=new g(O(new he(2,2,2)),O(new pe({vertexShader:Mt,fragmentShader:Nt,uniforms:Pe,side:1,depthTest:!1,depthWrite:!1})));Fe.frustumCulled=!1,Fe.renderOrder=-1e3,Ee.add(Fe);let j=i.filter(e=>e.c===ct&&e.i>3).map(e=>({l:e,d:-Je(e.x,e.z)})).sort((e,t)=>t.d-e.d).slice(0,Pt).map(({l:e})=>new d(e.x,e.y,e.z,.8));for(;j.length<Pt;)j.push(new d(0,-100,0,0));let Ie=O(new ge(192,72));Ie.rotateX(-Math.PI/2);let Le=new g(Ie,O(new pe({vertexShader:Ft,fragmentShader:It,uniforms:{...Pe,uMiddle:{value:new s(We,Ge)},uLamps:{value:j}}})));Le.position.y=F,Ee.add(Le);{let e=new ne(1,1),t=O(new de);t.setIndex(e.getIndex()),t.setAttribute(`position`,e.getAttribute(`position`));let n=new Float32Array(a.length*3),i=new Float32Array(a.length*4),o=new Float32Array(a.length*3);a.forEach((e,t)=>{n.set([e.x,e.y,e.z],t*3),i.set([e.size,r(),e.kind,e.w],t*4),o.set(e.c,t*3)}),t.setAttribute(`iPos`,new me(n,3)),t.setAttribute(`iPar`,new me(i,4)),t.setAttribute(`iCol`,new me(o,3)),t.instanceCount=a.length;let u=O(new pe({vertexShader:Bt,fragmentShader:Vt,uniforms:{uTime:Te},transparent:!0,depthWrite:!1,blending:2})),d=new g(t,u);d.frustumCulled=!1,d.renderOrder=2,Ee.add(d);let f=new g(O(new ne(1,1)),O(new pe({vertexShader:Ht,fragmentShader:Ut,uniforms:{uTime:Te,uAt:{value:new l(L.x,c+.08,L.z)},uSize:{value:new s(.95,1.25)}},transparent:!0,depthWrite:!1,blending:2})));f.frustumCulled=!1,f.renderOrder=1,Ee.add(f)}return{group:Ee,frame(e){Te.value+=e;let t=Te.value;Me.position.y=F+Math.sin(t*.9)*.022,Me.rotation.set(Math.sin(t*.53)*.012,0,Math.sin(t*.7)*.022)},dispose(){for(let e of De)e.dispose()}}}function Jt(e){let t=new a(Dt,Ot,{depthBuffer:!1,magFilter:y,minFilter:y,wrapS:i,wrapT:b,generateMipmaps:!1}),n=new pe({vertexShader:kt,fragmentShader:At,uniforms:{uSunH:{value:tt},uMoon:{value:rt}},depthTest:!1,depthWrite:!1}),r=new ne(1,1),o=new g(r,n);o.frustumCulled=!1;let s=new ue;s.add(o);let c=e.getRenderTarget();try{e.setRenderTarget(t),e.render(s,new ce)}finally{e.setRenderTarget(c)}return r.dispose(),n.dispose(),t}function Yt(){let e=1024,t=new Uint8Array(e*4);for(let n=0;n<e;n++){let r=(n/e-.5)*Math.PI*2,i=Math.sin(r),a=Math.cos(r),o=.03+.1*Ue(i*2.6+4,a*2.6+4),s=.01+.055*Ue(i*4.3+21,a*4.3+21);t[n*4]=Math.round(o/.16*255),t[n*4+1]=Math.round(s/.16*255),t[n*4+3]=255}let n=new oe(t,e,1,_);return n.magFilter=n.minFilter=y,n.wrapS=i,n.needsUpdate=!0,n}var Xt={x:R.x,y:z(R.x,R.z)+St,z:R.z+.06},Zt=[...vt.flatMap(([e,t,n,r])=>[-.28,0,.28].map(i=>({x:e+Math.cos(n)*r*i,z:t-Math.sin(n)*r*i,y:z(e,t)+.56,ry:n+Math.PI,kind:`log`}))),{x:-.8,z:B.z1-.7,y:B.y+.1,ry:0,kind:`cushion`},{x:.5,z:B.z1-.6,y:B.y+.1,ry:0,kind:`cushion`}];function Qt(e){return{sky:1776186,fog:e?{color:2762312,near:70,far:260}:{color:2762312,near:14,far:150},hemi:{sky:11842286,ground:7232880,intensity:1.25},sun:{color:16765094,intensity:1.1}}}var $t=e=>typeof e==`number`&&Number.isFinite(e)?Math.min(1,Math.max(0,e)):1;function en(e){let t=e&&typeof e==`object`?e:{};return{sfx:$t(t.spaceSfxVolume),music:$t(t.spaceMusicVolume),ambient:$t(t.spaceAmbientVolume)}}function tn(){try{return en(JSON.parse(localStorage.getItem(`dcneo-settings-v1`)??`{}`))}catch{return en(null)}}var nn=null;function rn(){if(!nn){let e=x(tn());nn=e,typeof window<`u`&&window.addEventListener(`storage`,t=>{if(t.key!==`dcneo-settings-v1`)return;let n=tn(),r=e.peek();(n.sfx!==r.sfx||n.music!==r.music||n.ambient!==r.ambient)&&(e.value=n)})}return nn}var an=.5/3,on={x:2.2,z:-.4,near:2.6},sn=null;function cn(){try{let e=JSON.parse(localStorage.getItem(`dcneo-settings-v1`)??`{}`).speakerId;return typeof e==`string`?e:``}catch{return``}}function ln(e,t,n){let r=e.createBuffer(2,Math.floor(t*e.sampleRate),e.sampleRate);for(let t=0;t<2;t++)n(r.getChannelData(t),e.sampleRate,t);return r}function un(e,t,n){let r=e.createBufferSource();return r.buffer=t,r.loop=!0,r.connect(n),r.start(),r}function dn(e,t,n,r,i){t.value=(n+r)/2;let a=e.createOscillator();a.frequency.value=1/i;let o=e.createGain();o.gain.value=(r-n)/2,a.connect(o).connect(t),a.start()}function fn(e,t,n,r){return ln(e,9,(e,i,a)=>{let o=r,s=()=>((o=o*16807%2147483647)&65535)/65535,c=Math.floor(i*.017);for(let r=.2;r<8.6;r+=n*(.9+s()*.25)){s()<.18&&(r+=n*(2+s()*3));for(let n=0;n<3;n++){let o=Math.floor((r+n*.031)*i);for(let n=0;n<c&&o+n<e.length;n++){let r=Math.sin(Math.PI*n/c);e[o+n]+=Math.sin(2*Math.PI*t*n/i)*r*r*(a?.8:1)}}}})}function pn(){let e;try{e=new AudioContext({latencyHint:`playback`})}catch{return{at(){},stop(){}}}let t=cn();t&&e.setSinkId?.(t).catch(()=>{});let n=e.createGain();n.gain.value=0,n.connect(e.destination),sn??=S();let r=sn,i=rn(),a=-1,o=Se(()=>{let t=i.value.ambient,o=a>=0&&t!==a;a=t,n.gain.setTargetAtTime(r.value?an*t:0,e.currentTime,r.value&&!o?1.2:.1)}),s=ln(e,5,e=>{for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1});{let t=e.createBiquadFilter();t.type=`lowpass`,t.frequency.value=420,t.Q.value=.3;let r=e.createGain();dn(e,r.gain,.1,.34,7.3),un(e,s,t).playbackRate.value=.93,t.connect(r).connect(n);let i=e.createBiquadFilter();i.type=`bandpass`,i.frequency.value=1300,i.Q.value=.8;let a=e.createGain();dn(e,a.gain,0,.05,3.1),un(e,s,i),i.connect(a).connect(n)}for(let[t,r,i,a]of[[4350,.46,-.6,7],[4820,.61,.55,23]]){let o=e.createGain();o.gain.value=.02;let s=e.createStereoPanner();s.pan.value=i,un(e,fn(e,t,r,a),o),o.connect(s).connect(n)}let c=e.createGain();c.gain.value=0,c.connect(n);{let t=ln(e,7,(e,t)=>{let n=0;for(let t=0;t<e.length;t++)n+=(Math.random()*2-1-n)*.02,e[t]=n*1.6;for(let n=0;n<60;n++){let n=Math.floor(Math.random()*(e.length-t*.05)),r=Math.floor(t*(.002+Math.random()*.012)),i=.25+Math.random()*.6;for(let t=0;t<r;t++)e[n+t]+=(Math.random()*2-1)*i*Math.exp(-5*t/r)}}),n=e.createBiquadFilter();n.type=`highpass`,n.frequency.value=120,un(e,t,n),n.connect(c)}let l=()=>void e.resume().catch(()=>{});window.addEventListener(`pointerdown`,l),window.addEventListener(`keydown`,l);let u=!1,d=-1;return{at(t,n){if(u)return;let r=Math.hypot(t-on.x,n-on.z)/on.near,i=.5/(1+r*r);Math.abs(i-d)<.004||(d=i,c.gain.setTargetAtTime(i,e.currentTime,.2))},stop(){u||(u=!0,o(),window.removeEventListener(`pointerdown`,l),window.removeEventListener(`keydown`,l),n.gain.setTargetAtTime(0,e.currentTime,.12),setTimeout(()=>void e.close().catch(()=>{}),600))}}}var mn=13.5,hn=13,gn={x:0,z:11.6,ry:Math.PI,yaw:Math.PI},_n={x:3.2,z:11},vn={bound(e){let t=Math.hypot(e.x,e.z);t>hn&&(e.x*=hn/t,e.z*=hn/t);let n=e.x-_n.x,r=e.z-_n.z,i=Math.hypot(n,r);i<.6&&i>1e-4&&(e.x=_n.x+n/i*.6,e.z=_n.z+r/i*.6)},height:()=>0};function yn(e){return{sky:2827586,fog:{color:2827586,near:e?50:22,far:e?110:60},hemi:{sky:12893416,ground:4866136,intensity:1.55},sun:{color:16765608,intensity:1.35}}}function bn(){let e=1024,t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`);n.fillStyle=`#6f6880`,n.fillRect(0,0,e,e);let r=512/mn,i=7,a=()=>(i=i*16807%2147483647)/2147483647;for(let e=0;e<mn;e+=1.6){let t=Math.min(mn,e+1.6),i=Math.max(6,Math.round(2*Math.PI*(e+.8)/1.8));for(let o=0;o<i;o++){let s=o/i*Math.PI*2+e*.37,c=(o+1)/i*Math.PI*2+e*.37,l=96+Math.floor(a()*26);n.fillStyle=`rgb(${l+6},${l},${l+22})`,n.beginPath(),n.arc(512,512,t*r,s,c),n.arc(512,512,e*r,c,s,!0),n.closePath(),n.fill(),n.strokeStyle=`rgba(30,24,44,0.55)`,n.lineWidth=3,n.stroke()}}n.strokeStyle=`rgba(232,196,120,0.55)`,n.lineWidth=6;for(let e of[3.2,4])n.beginPath(),n.arc(512,512,e*r,0,Math.PI*2),n.stroke();n.lineWidth=4,n.beginPath();for(let e=0;e<=7;e++){let t=e*3*Math.PI*2/7,i=512+Math.sin(t)*3.2*r,a=512+Math.cos(t)*3.2*r;e===0?n.moveTo(i,a):n.lineTo(i,a)}n.stroke();let o=new ae(t);return o.colorSpace=h,o.anisotropy=4,o}function xn(){let t=new ee,n=[],i=e=>(n.push(e),e),a=i(bn()),o=i(new ge(13.8,72));o.rotateX(-Math.PI/2);let s=new g(o,i(new r({map:a})));t.add(s);let l=i(new ne(200,200));l.rotateX(-Math.PI/2);let d=new g(l,i(new r({color:3156540})));d.position.y=-.02,t.add(d);let p=i(new u(13.8,13.8,2.2,72,1,!0)),m=new g(p,i(new r({color:6050932,side:2})));m.position.y=1.1,t.add(m);let te=i(new he(1,6.5,1)),re=new v(te,i(new r({color:7169162})),12),h=i(new f(.32,1)),ie=i(new c({color:16757342})),ae=new v(h,ie,12),oe=new e;for(let e=0;e<12;e++){let t=(e+.5)/12*Math.PI*2,n=Math.sin(t)*14.6,r=Math.cos(t)*14.6;oe.makeRotationY(t).setPosition(n,3.25,r),re.setMatrixAt(e,oe),oe.makeTranslation(n,6.85,r),ae.setMatrixAt(e,oe)}t.add(re,ae);let se=i(new he(.9,1.8,.35)),_=new g(se,i(new r({color:4867170})));_.position.set(_n.x,.9,_n.z),_.rotation.y=-Math.PI/2-.35;let ce=i(new ne(.5,.9)),le=i(new c({color:8380671,transparent:!0,opacity:.9})),ue=new g(ce,le);ue.position.set(0,.15,.18),_.add(ue),t.add(_);let de=0;return{group:t,frame(e){de+=e,le.opacity=.6+.35*Math.sin(de*2.4),ie.color.setHSL(.08+.015*Math.sin(de*9),1,.62+.05*Math.sin(de*13))},dispose(){re.dispose(),ae.dispose();for(let e of n)e.dispose()}}}var q={x0:-4.2,x1:4.2,z0:-13.6,z1:-8.4,h:.3},J={z:-11,x0:-4.2,x1:4.2,h:4.4,t:.24,door:{x:1.9,w:1.5,h:3.1}},Y={x0:-1.15,x1:1.15,z0:q.z1,z1:5,h:q.h},X={x:0,z:6.2,r:1.75},Z={x0:3.35,x1:5.15,z0:-5.4,z1:3.4,h:.35},Q={x0:2.8,x1:3.8,z0:q.z1,z1:q.z1+.4,h:.15},Sn={x:2.45,z:[-4.6,-3.6,-2.6,-1.6,-.6,.4,1.4,2.4]},Cn={x:4.25,z:[-3.9,-1.2,1.5],len:2.2,spots:[-.68,0,.68]},$={x0:-7.6,x1:7.6,z0:-13.4,z1:12.6},wn={x:-J.door.x,z:-12.4,r:1.6},Tn={x:0,z:10.6,ry:Math.PI,yaw:Math.PI};function En(e,t){return e>=q.x0&&e<=q.x1&&t>=q.z0&&t<=q.z1?q.h:e>=Y.x0&&e<=Y.x1&&t>=Y.z0&&t<=Y.z1||Math.hypot(e-X.x,t-X.z)<=X.r?Y.h:Math.abs(e)>=Z.x0&&Math.abs(e)<=Z.x1&&t>=Z.z0&&t<=Z.z1?Z.h:Math.abs(e)>=Q.x0&&Math.abs(e)<=Q.x1&&t>Q.z0&&t<=Q.z1?Q.h:0}function Dn(){let e=[];for(let t of[-1,1]){let n=t<0?Math.PI/2:-Math.PI/2;for(let r of Sn.z)e.push({x:t*(Sn.x-.05),z:r,y:.46,ry:n,kind:`chair`});for(let r of Cn.z)for(let i of Cn.spots)e.push({x:t*(Cn.x-.06),z:r+i,y:Z.h+.43,ry:n,kind:`sofa`})}return e}var On=[[J.x0,-J.door.x-J.door.w/2],[-J.door.x+J.door.w/2,J.door.x-J.door.w/2],[J.door.x+J.door.w/2,J.x1]];function kn(e){e.x=Math.min($.x1,Math.max($.x0,e.x)),e.z=Math.min($.z1,Math.max($.z0,e.z));let t=.22,n=J.t/2+t;if(!(Math.abs(e.z-J.z)>=n))for(let[r,i]of On){if(e.x<=r-t||e.x>=i+t)continue;let a=n-Math.abs(e.z-J.z),o=e.x-(r-t),s=i+t-e.x;a<=o&&a<=s?e.z=e.z<J.z?J.z-n:J.z+n:e.x=o<s?r-t:i+t;return}}q.z1-.5,X.x,X.z-.15,-J.door.x,J.door.x;var An={bound:kn,height:En};function jn(e){return{sky:1512476,fog:{color:1512476,near:e?50:22,far:e?120:64},hemi:{sky:15657462,ground:6970988,intensity:1.5},sun:{color:16773602,intensity:1.5}}}var Mn=15788513,Nn=2827824,Pn=13149292,Fn=9058896,In=3811878,Ln=3420218,Rn=16773336,zn={polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2};function Bn(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function Vn(e,t=!0){let n=new ae(e);return t&&(n.colorSpace=h),n.anisotropy=4,n}function Hn(){let e=$.x1-$.x0,t=$.z1-$.z0,n=512/e,r=Math.round(t*n),[i,a]=Bn(512,r);a.fillStyle=`#25212b`,a.fillRect(0,0,512,r);let o=(0-$.x0)*n,s=e=>(e-$.z0)*n;a.save(),a.translate(o,s((q.z1+X.z)/2)),a.scale(1,3.2);let c=a.createRadialGradient(0,0,0,0,0,170);c.addColorStop(0,`rgba(120,104,118,0.55)`),c.addColorStop(1,`rgba(120,104,118,0)`),a.fillStyle=c,a.beginPath(),a.arc(0,0,170,0,Math.PI*2),a.fill(),a.restore();let l=11,u=()=>(l=l*16807%2147483647)/2147483647;for(let e=0;e<9e3;e++)a.fillStyle=u()>.5?`rgba(255,240,230,0.05)`:`rgba(0,0,0,0.12)`,a.fillRect(u()*512,u()*r,1.4,1.4);a.strokeStyle=`rgba(200,164,108,0.35)`,a.lineWidth=2;let d=Y.x1+.55,f=X.r+.55,p=Math.sqrt(f*f-d*d),m=Math.atan2(-p,d);return a.beginPath(),a.moveTo(o-d*n,s(q.z1)),a.lineTo(o-d*n,s(X.z-p)),a.arc(o,s(X.z),f*n,Math.PI-m,m,!0),a.lineTo(o+d*n,s(q.z1)),a.stroke(),Vn(i)}function Un(){let e=J.x1-J.x0,t=J.h,[n,r]=Bn(1024,Math.round(1024*t/e)),i=n.height,a=1024/e,o=i/t,s=r.createLinearGradient(0,0,0,i);s.addColorStop(0,`#1d1a33`),s.addColorStop(.55,`#3a2640`),s.addColorStop(1,`#4a2c45`),r.fillStyle=s,r.fillRect(0,0,1024,i);for(let e=0;e<1024;e+=.3*a){let t=r.createLinearGradient(e,0,e+.3*a,0);t.addColorStop(0,`rgba(0,0,0,0.22)`),t.addColorStop(.5,`rgba(255,230,240,0.06)`),t.addColorStop(1,`rgba(0,0,0,0.22)`),r.fillStyle=t,r.fillRect(e,0,.3*a,i)}let c=r.createRadialGradient(512,i*.62,0,512,i*.62,i*.62);c.addColorStop(0,`rgba(255,214,196,0.5)`),c.addColorStop(.45,`rgba(220,150,170,0.18)`),c.addColorStop(1,`rgba(220,150,170,0)`),r.fillStyle=c,r.fillRect(0,0,1024,i),r.strokeStyle=`rgba(214,180,120,0.75)`,r.lineWidth=3;let l=1.5*a;r.beginPath(),r.moveTo(512-l,i),r.lineTo(512-l,i-2.4*o),r.arc(512,i-2.4*o,l,Math.PI,0),r.lineTo(512+l,i),r.stroke(),r.lineWidth=1.5,r.beginPath(),r.moveTo(512-l-10,i),r.lineTo(512-l-10,i-2.4*o),r.arc(512,i-2.4*o,l+10,Math.PI,0),r.lineTo(512+l+10,i),r.stroke(),r.globalCompositeOperation=`destination-out`;for(let e of[-J.door.x,J.door.x]){let t=(e-J.door.w/2-J.x0)*a;r.fillRect(t,i-J.door.h*o,J.door.w*a,J.door.h*o)}return r.globalCompositeOperation=`source-over`,Vn(n)}function Wn(){let[e,t]=Bn(128,128),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.5,`rgba(255,255,255,0.45)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),Vn(e)}function Gn(){let[e,t]=Bn(64,256),n=t.createLinearGradient(0,0,0,256);return n.addColorStop(0,`rgba(255,255,255,0.9)`),n.addColorStop(.6,`rgba(255,255,255,0.25)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,256),Vn(e)}function Kn(){let[e,t]=Bn(256,64);t.fillStyle=`#211c27`,t.fillRect(0,0,256,64);for(let e=0;e<256;e+=32){let n=t.createLinearGradient(e,0,e+32,0);n.addColorStop(0,`rgba(0,0,0,0.35)`),n.addColorStop(.5,`rgba(255,220,235,0.05)`),n.addColorStop(1,`rgba(0,0,0,0.35)`),t.fillStyle=n,t.fillRect(e,0,32,64)}let n=Vn(e);return n.wrapS=i,n}function qn(){let t=new ee,n=[],i=e=>(n.push(e),e),a=i(new he(1,1,1)),s=new e,d=new le,f=new p,m=new l,re=new l,h=(e,r)=>{let i=new v(a,e,r.length);return r.forEach(([e,t,n,r,a,o,c=0,l=0],u)=>{f.set(l,c,0,`YXZ`),d.setFromEuler(f),i.setMatrixAt(u,s.compose(m.set(e,t,n),d,re.set(r,a,o)))}),i.instanceMatrix.needsUpdate=!0,i.computeBoundingSphere(),n.push(i),t.add(i),i},ie=$.x1-$.x0+1.2,ae=$.z1-$.z0+1.2,oe=i(new ne($.x1-$.x0,$.z1-$.z0));oe.rotateX(-Math.PI/2);let se=new g(oe,i(new r({map:i(Hn())})));se.position.set(($.x0+$.x1)/2,0,($.z0+$.z1)/2),t.add(se);let _=i(new ne(200,200));_.rotateX(-Math.PI/2);let ce=new g(_,i(new r({color:1775648,depthWrite:!1})));ce.position.y=-.02,ce.renderOrder=-1,t.add(ce);let ue=i(Kn()),de=i(new r({map:ue,side:1})),fe=($.x0+$.x1)/2,pe=($.z0+$.z1)/2,me=i(new he(ie,6.5,ae));ue.repeat.set(ie/1.6,1);let ge=new g(me,de);ge.position.set(fe,3.25,pe),me.clearGroups(),me.addGroup(0,12,0),me.addGroup(24,12,0),t.add(ge);let y=i(new o({color:Mn,specular:4867136,shininess:70})),b=i(new r({color:Nn})),ve=i(new c({color:Rn})),ye=i(new r({color:Pn})),x=.07,S=q.h,be=q.x1-q.x0,xe=q.z1-q.z0,Se=Y.x1-Y.x0,C=Y.z1-Y.z0,Ce=(q.x0+q.x1)/2,w=(q.z0+q.z1)/2,T=(Y.z0+Y.z1)/2;h(y,[[Ce,S-x/2,w,be,x,xe],[0,S-x/2,T,Se,x,C],...[-1,1].map(e=>[e*(Q.x0+Q.x1)/2,Q.h/2,(Q.z0+Q.z1)/2,Q.x1-Q.x0,Q.h,Q.z1-Q.z0])]);let E=.06;h(b,[[Ce,(S-x)/2,w,be-E*2,S-x,xe-E*2],[0,(S-x)/2,T+E,Se-E*2,S-x,C]]);let we=S-x-.012,D=.015;h(ve,[[Ce,we,q.z1-E+D,be-E*2,.02,.02],...[-1,1].map(e=>[e*(Se/2-E+D),we,T+E,.02,.02,C]),...[-1,1].map(e=>[e*(Z.x0-.012),Z.h-.03,(Z.z0+Z.z1)/2,.02,.02,Z.z1-Z.z0])]);let Te=i(new u(X.r,X.r,x,64)),Ee=new g(Te,i(Object.assign(y.clone(),zn)));Ee.position.set(X.x,S-x/2,X.z);let De=i(new u(X.r-E,X.r-E,S-x,64,1,!0)),O=new g(De,b);O.position.set(X.x,(S-x)/2,X.z);let Oe=i(new _e(X.r-E+D,.012,6,96));Oe.rotateX(Math.PI/2);let ke=new g(Oe,ve);ke.position.set(X.x,we,X.z);let Ae=i(new _e(X.r,.018,6,96));Ae.rotateX(Math.PI/2);let je=new g(Ae,ye);je.position.set(X.x,S,X.z),t.add(Ee,O,ke,je),h(b,[-1,1].map(e=>[e*(Z.x0+Z.x1)/2,Z.h/2,(Z.z0+Z.z1)/2,Z.x1-Z.x0,Z.h,Z.z1-Z.z0]));let k=J.z,A=J.t,Me=[],Ne=[[J.x0,-J.door.x-J.door.w/2],[-J.door.x+J.door.w/2,J.door.x-J.door.w/2],[J.door.x+J.door.w/2,J.x1]];for(let[e,t]of Ne)Me.push([(e+t)/2,S+J.h/2,k,t-e,J.h,A]);for(let e of[-J.door.x,J.door.x]){let t=J.h-J.door.h;Me.push([e,S+J.door.h+t/2,k,J.door.w,t,A])}h(i(new r({color:1972772})),Me);let Pe=i(new ne(J.x1-J.x0,J.h)),Fe=new g(Pe,i(new r({map:i(Un()),alphaTest:.5,...zn})));Fe.position.set(0,S+J.h/2,k+A/2+.004),t.add(Fe);let j=.06,Ie=[];for(let e of[-J.door.x,J.door.x]){let t=J.door.w,n=J.door.h;Ie.push([e-t/2-j/2,S+n/2,k,j,n,A+.04],[e+t/2+j/2,S+n/2,k,j,n,A+.04],[e,S+n+j/2,k,t+j*2,j,A+.04])}Ie.push([0,S+J.h+.02,k,J.x1-J.x0+.04,.04,A+.04]),h(ye,Ie),h(ve,[[0,S+J.h+.07,k+A/2,J.x1-J.x0-.4,.03,.03]]);let Le=i(new r({color:Fn})),Re=i(new r({color:Ln})),ze=i(new r({color:In})),Be=[],Ve=[],He=[];for(let e of[-1,1]){let t=e<0?Math.PI/2:-Math.PI/2,n=-e;for(let r of Sn.z){let i=e*Sn.x;Be.push([i,.415,r,.5,.09,.48,t]),Be.push([i-n*.23,.78,r,.5,.56,.07,t,-.12]),Ve.push([i,.355,r,.48,.04,.46,t]);for(let[e,a]of[[-.21,-.19],[.21,-.19],[-.21,.19],[.21,.19]])Ve.push([i+n*a,.17,r+e,.03,.34,.03,t])}for(let r of Cn.z){let i=e*Cn.x,a=Z.h;He.push([i,a+.15,r,Cn.len,.3,.6,t]),Be.push([i,a+.36,r,Cn.len-.1,.12,.56,t]),Be.push([i-n*.3,a+.68,r,Cn.len,.52,.12,t,-.1])}}h(Le,Be),h(Re,Ve),h(ze,He);let M=5.4,Ue=[];for(let e of[-1,1])Ue.push([e*2.1,M,(q.z1+X.z)/2-.6,.12,.12,X.z-q.z1+2.2]);for(let e of[q.z1-.4,-3,2,X.z])Ue.push([0,M,e,4.4,.1,.1]);h(Re,Ue);let N=[];for(let e of[q.z1-.5,-4.5,-.5,3])N.push({x:0,z:e,from:e<-6?1:e<0?-1:1});N.push({x:0,z:X.z-.2,from:-1},{x:0,z:X.z-.2,from:1});let P=[],We=i(new u(.07,.75,1,24,1,!0));We.translate(0,-.5,0);let Ge=i(new c({color:16770767,map:i(Gn()),transparent:!0,opacity:.075,depthWrite:!1,blending:2,side:2,fog:!1})),F=new v(We,Ge,N.length);n.push(F);let Ke=new l(0,1,0),qe=new l;N.forEach((e,t)=>{let n=e.from*2.1,r=e.z-.3;P.push([n,5.24,r,.16,.24,.16]),qe.set(e.x-n,S-5.15,e.z-r);let i=qe.length();d.setFromUnitVectors(Ke,qe.normalize().negate()),F.setMatrixAt(t,s.compose(m.set(n,5.15,r),d,re.set(1,i,1)))}),F.instanceMatrix.needsUpdate=!0,F.computeBoundingSphere(),F.renderOrder=2,h(Re,P),t.add(F);let Je=i(Wn()),Ye=i(new c({color:16773600,map:Je,transparent:!0,opacity:.16,depthWrite:!1,blending:2,fog:!1,...zn})),Xe=i(new ne(1,1));Xe.rotateX(-Math.PI/2);let I=[...new Set(N.map(e=>e.z))],L=new v(Xe,Ye,I.length);n.push(L),I.forEach((e,t)=>{let n=e>X.z-1?3:2.3;L.setMatrixAt(t,s.compose(m.set(0,S+.004,e),d.identity(),re.set(n,1,n)))}),L.instanceMatrix.needsUpdate=!0,L.computeBoundingSphere(),L.renderOrder=1,t.add(L);let R=[];for(let e of[$.x0+.5,$.x1-.5])for(let t of[-9.5,-2.5,4.5,11.5])R.push([e,1.6,t,.08,3.2,.08]);h(i(new c({color:16177604})),R);let Ze=i(new c({color:16766664,transparent:!0,opacity:.8,depthWrite:!1,blending:2,...zn})),z=i(new te(.42,.5,48));z.rotateX(-Math.PI/2);let B=new g(z,Ze);B.position.set(wn.x,S+.006,wn.z);let Qe=i(new c({color:16763064,map:Je,transparent:!0,opacity:.35,depthWrite:!1,blending:2,...zn})),$e=new g(Xe,Qe);$e.scale.set(1.4,1,1.4),$e.position.set(wn.x,S+.005,wn.z),t.add(B,$e);let et=0;return{group:t,frame(e){et+=e;let t=.5+.5*Math.sin(et*2.2);Ze.opacity=.45+.4*t,Qe.opacity=.18+.2*t},dispose(){for(let e of n)e.dispose()}}}var Jn=`raid`,Yn=`runway`,Xn=[{id:be,label:`いつもの部屋`,spawn:{x:0,z:-8,ry:Math.PI,yaw:Math.PI},ground:Te,seats:Pe},{id:`chill`,label:`たそがれの島`,spawn:et,ground:$e,seats:Zt,look:Qt,mirror:Xt,build:qt,sound:pn},{id:Jn,label:`レイドの闘技場`,spawn:gn,ground:vn,seats:[],look:yn,build:xn},{id:Yn,label:`ランウェイ`,spawn:Tn,ground:An,seats:Dn(),look:jn,build:qn}];function Zn(e){return Xn.find(t=>t.id===e)??Xn[0]}var Qn=`space-world`;function $n(){try{return Zn(xe(localStorage.getItem(Qn))).id}catch{return be}}function er(e){try{localStorage.setItem(Qn,e)}catch{}}var tr=`space-world-sound`;function nr(){try{return localStorage.getItem(tr)!==`off`}catch{return!0}}function rr(e){try{localStorage.setItem(tr,e?`on`:`off`)}catch{}}export{Jn as RAID_WORLD,Yn as RUNWAY_WORLD,Xn as WORLDS,ke as a,T as c,O as i,we as l,$n as loadWorld,nr as loadWorldSound,Be as n,Oe as o,De as r,w as s,er as saveWorld,rr as saveWorldSound,k as t,Zn as worldOf};