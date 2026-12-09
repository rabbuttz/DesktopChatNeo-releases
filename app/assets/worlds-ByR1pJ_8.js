import{$n as e,A as t,At as n,D as r,Gn as i,H as a,Ir as o,It as s,J as c,Jn as l,Kt as u,L as d,Mr as f,Nr as p,Ot as m,Pt as h,Rt as ee,S as g,Sr as te,Xt as ne,Z as re,_ as ie,_t as _,cn as ae,d as oe,et as se,jr as ce,jt as v,kt as le,l as ue,m as de,nr as y,nt as fe,p as b,tn as x,tr as S,tt as pe,ur as me,v as he,vr as ge}from"./three.core-Dcms5MNe.js";import{n as _e}from"./three.module-DEZ0iYBz.js";import{S as C,a as w,n as ve,r as ye,x as be}from"./index-Cl6vD4H9.js";var xe={x:11.4,z:-1.6,depth:2.2,width:3.8,h:.16};function Se(e,t){return Math.abs(e-xe.x)<=xe.depth/2&&Math.abs(t-xe.z)<=xe.width/2?xe.h:0}var T={x:0,z:2.5,top:2.9,ring:2.45,h:.45},E=[`w`,`e`],D=.9;function Ce(e){return e===`w`?{x:T.x-D,z:T.z,ry:Math.PI/2}:{x:T.x+D,z:T.z,ry:-Math.PI/2}}function O(e,t){return Math.hypot(e-T.x,t-T.z)<=T.top?T.h:0}var we={bound(e){e.x=ke(e.x,-13.7,13.7),e.z=ke(e.z,-13.7,13.7)},height:(e,t)=>Math.max(O(e,t),Se(e,t))},Te={walk:1.3,jog:2.6,run:5.4,sneak:1},Ee=8.6/17;function k(e,t){let n=(t-e)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n}function De(e){return e===`walk`||e===`jog`||e===`run`||e===`sneak`?Te[e]:0}function Oe(e){return e===`crouch`||e===`sneak`||e===`sumo`}function ke(e,t,n){return Math.min(n,Math.max(t,e))}var Ae=(e,t)=>Math.atan2(0-e,-13-t),A=[{kind:`sofa`,x:-5.8,z:-9.8,ry:Ae(-5.8,-9.8)},{kind:`chair`,x:-3.6,z:-11.3,ry:Ae(-3.6,-11.3)},{kind:`stool`,x:3.6,z:-11.3,ry:Ae(3.6,-11.3)},{kind:`bench`,x:5.8,z:-9.8,ry:Ae(5.8,-9.8)}],j={chair:.46,sofa:.42,stool:.76,bench:.44},je={chair:{along:[0],back:.05},sofa:{along:[-.38,.38],back:.06},stool:{along:[0],back:0},bench:{along:[-.5,0,.5],back:0}};function Me(e){let t=[];for(let n of e){let e=Math.sin(n.ry),r=Math.cos(n.ry),i=Math.cos(n.ry),a=-Math.sin(n.ry),o=je[n.kind];for(let s of o.along)t.push({x:n.x+i*s-e*o.back,z:n.z+a*s-r*o.back,y:j[n.kind],ry:n.ry,kind:n.kind})}return t}var Ne=Me(A),Pe=13214330,M=10122582,Fe=10272726,Ie=8825539,Le=9213603,Re=15250592;function ze(e){let t=new c,i=[],a=[],o=new Map,s=(e,t)=>{let n=`${e}:${t}`,r=o.get(n);if(!r){let i=t===`metal`?new ee({color:e,roughness:.35,metalness:.7}):new ee({color:e,roughness:t===`cloth`?.9:.5,metalness:0});r={plain:new h({color:e}),real:i},o.set(n,r),a.push(r.plain,r.real)}return r},l=new ue(1,1,1),u=new r(1,1,1,20);a.push(l,u);let d=(e,t,r,a,o,s,c,l,u)=>{let d=new n(t,r.plain);d.position.set(a,o,s),d.scale.set(c,l,u),e.add(d),i.push({mesh:d,plain:r.plain,real:r.real})};for(let n of e){let e=new c;if(e.position.set(n.x,0,n.z),e.rotation.y=n.ry,t.add(e),n.kind===`chair`){let t=j.chair;d(e,l,s(Pe,`wood`),0,t-.03,0,.48,.06,.46),d(e,l,s(Re,`cloth`),0,t+.005,.01,.42,.02,.4);for(let[n,r]of[[-.2,-.19],[.2,-.19],[-.2,.19],[.2,.19]])d(e,l,s(M,`wood`),n,(t-.06)/2,r,.045,t-.06,.045);for(let n of[-.2,.2])d(e,l,s(M,`wood`),n,t+.24,-.205,.045,.48,.045);d(e,l,s(Pe,`wood`),0,t+.36,-.21,.46,.2,.035)}else if(n.kind===`sofa`){let t=j.sofa;d(e,l,s(Ie,`cloth`),0,.14,-.02,1.7,.2,.8);for(let n of[-.38,.38])d(e,l,s(Fe,`cloth`),n,t-.09,.03,.74,.18,.66);d(e,l,s(Ie,`cloth`),0,t+.2,-.33,1.7,.62,.2);for(let n of[-.8,.8])d(e,l,s(Ie,`cloth`),n,t+.02,-.02,.16,.38,.8);for(let[t,n]of[[-.75,-.33],[.75,-.33],[-.75,.3],[.75,.3]])d(e,u,s(M,`wood`),t,.02,n,.03,.04,.03)}else if(n.kind===`stool`){let t=j.stool;d(e,u,s(Re,`cloth`),0,t-.03,0,.2,.06,.2),d(e,u,s(Le,`metal`),0,(t-.06)/2,0,.025,t-.06,.025),d(e,u,s(Le,`metal`),0,.015,0,.22,.03,.22),d(e,u,s(Le,`metal`),0,.3,0,.16,.02,.16)}else{let t=j.bench;d(e,l,s(Pe,`wood`),0,t-.03,0,1.7,.06,.42);for(let n of[-.72,.72])d(e,l,s(M,`wood`),n,(t-.06)/2,0,.07,t-.06,.36)}}return{group:t,parts:i,owned:a}}function Be(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ve(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function N(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;i=i*i*(3-2*i),a=a*a*(3-2*a);let o=Ve(n,r),s=Ve(n+1,r),c=Ve(n,r+1),l=Ve(n+1,r+1);return o+(s-o)*i+(c-o)*a+(o-s-c+l)*i*a}function He(e,t){return N(e,t)*.5+N(e*2.03+11.3,t*2.03+5.7)*.3+N(e*4.1+3.1,t*4.1+17.9)*.2}function P(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function F(e,t,n){return e+(t-e)*n}var Ue=0,We=-1.2,I=.12,Ge={r:10.9,w:[[.45,3,.6],[.3,5,2.1],[.2,2,4]]};function Ke(e){let t=Ge.r;for(let[n,r,i]of Ge.w)t+=n*Math.sin(r*e+i);return t}function qe(e,t){let n=e-Ue,r=t-We;return Ke(Math.atan2(n,r))-Math.hypot(n,r)}var Je=.6,Ye=.2,L={x:-4.6,z:-4.8,h:1.5,s:3},R={x:2.2,z:-.4},z={x:7.3,z:.2},Xe=[{x:R.x,z:R.z,r0:3,r1:4.5,h:.74},{x:z.x,z:z.z+1.4,r0:2.2,r1:3.6,h:.5}];function B(e,t){let n=qe(e,t);if(n<=0)return Math.max(-1.5,I+n*Ye);let r=I+.6*(1-Math.exp(-n/2.5)),i=e-L.x,a=t-L.z;r+=L.h*Math.exp(-(i*i+a*a)/(2*L.s*L.s))*P(.5,4,n),r+=(He(e*.33+40,t*.33+9)-.5)*.16*P(1,4,n);for(let n of Xe)r=F(n.h,r,P(n.r0,n.r1,Math.hypot(e-n.x,t-n.z)));return r}var V={half:1.1,z0:8.6,z1:13.6,y:.66,endHalf:2.3,endZ:11.4,ramp:1.3};function Ze(e,t){let n=Math.abs(e);if(t>V.z1||n>(t>=V.endZ?V.endHalf:V.half))return-1/0;if(t>=V.z0)return V.y;let r=V.z0-V.ramp;return t<r?-1/0:F(B(e,r),V.y,(t-r)/V.ramp)}var Qe={bound(e){for(let t of St){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r);i>=t.r||(i<1e-4?e.z+=t.r:(e.x=t.x+n/i*t.r,e.z=t.z+r/i*t.r))}let t=.18;if(e.z>=V.z0-V.ramp&&e.z<=V.z1-t&&Math.abs(e.x)<=(e.z>=V.endZ+t?V.endHalf:V.half)-t)return;let n=e.x-Ue,r=e.z-We,i=Math.hypot(n,r),a=Ke(Math.atan2(n,r))+Je;if(i<=a)return;let o=Ue+n/i*a,s=We+r/i*a,c=Math.hypot(e.x-o,e.z-s);for(let[n,r]of[[V.half-t,V.z0],[V.endHalf-t,V.endZ+t]]){let i=Math.min(n,Math.max(-n,e.x)),a=Math.min(V.z1-t,Math.max(r,e.z)),l=Math.hypot(e.x-i,e.z-a);l<c&&(c=l,o=i,s=a)}e.x=o,e.z=s},height(e,t){return Math.max(0,B(e,t),Ze(e,t))}},$e={x:0,z:11.6,ry:Math.PI,yaw:Math.PI},et=new ce(-.42,-.91).normalize(),tt=new f(et.x,.14,et.y).normalize(),nt=new f(.3,.31,.9).normalize(),rt=[.1,.118,.25],it=[.04,.034,.052],at=[.46,.22,.13],ot=[.08,.1,.16],st=[1,.6,.27],ct=[1,.42,.1];function lt(e){return e<.5?e:.5+(1-Math.exp(-(e-.5)*2))*.5}function ut(e,t,n,r){let i=n.y*.5+.5,a=F(it[0],rt[0],i),o=F(it[1],rt[1],i),s=F(it[2],rt[2],i),c=Math.max(0,n.x*tt.x+n.y*tt.y+n.z*tt.z);a+=at[0]*c,o+=at[1]*c,s+=at[2]*c;let l=Math.max(0,n.x*nt.x+n.y*nt.y+n.z*nt.z);a+=ot[0]*l,o+=ot[1]*l,s+=ot[2]*l;for(let r of e){let e=r.x-t.x,i=r.y-t.y,c=r.z-t.z,l=e*e+i*i+c*c,u=l/(r.range*r.range);if(u>=1)continue;let d=Math.sqrt(l)||1e-4,f=Math.max(0,(n.x*e+n.y*i+n.z*c)/d*.75+.25),p=r.i*f*(1-u)*(1-u)/(1+l*r.k);a+=r.c[0]*p,o+=r.c[1]*p,s+=r.c[2]*p}r[0]=a,r[1]=o,r[2]=s}var dt=class{lamps;pos=[];col=[];sway=[];index=[];v=new f;n=new f;local=new f;localN=new f;nm=new m;light=[0,0,0];tint=[0,0,0];constructor(e){this.lamps=e}get count(){return this.pos.length/3}corner(e,t,n,r,i,a,o=0){return this.pos.push(e,t,n),this.col.push(lt(r),lt(i),lt(a)),this.sway.push(o),this.count-1}lit(e,t,n,r=0,i=1){return ut(this.lamps,e,t,this.light),this.corner(e.x,e.y,e.z,n[0]*this.light[0]*i,n[1]*this.light[1]*i,n[2]*this.light[2]*i,r)}tri(e,t,n){this.index.push(e,t,n)}add(e,t,n){let r=e.getAttribute(`position`),i=e.getAttribute(`normal`),a=this.count;this.nm.getNormalMatrix(t);let{v:o,n:s,local:c,localN:l,tint:u}=this;for(let e=0;e<r.count;e++){c.fromBufferAttribute(r,e),l.fromBufferAttribute(i,e),n.warp?.(c),o.copy(c).applyMatrix4(t),s.copy(l).applyMatrix3(this.nm).normalize(),typeof n.color==`function`?n.color(u,o,s,c,l):(u[0]=n.color[0],u[1]=n.color[1],u[2]=n.color[2]);let a=typeof n.sway==`function`?n.sway(o,c):n.sway??0;n.glow?this.corner(o.x,o.y,o.z,u[0]*n.glow,u[1]*n.glow,u[2]*n.glow,a):this.lit(o,s,u,a,n.shadow?.(o)??1)}let d=e.getIndex();if(d)for(let e=0;e<d.count;e++)this.index.push(a+d.getX(e));else for(let e=0;e<r.count;e++)this.index.push(a+e)}geometry(){let e=new oe;return e.setAttribute(`position`,new a(this.pos,3)),e.setAttribute(`color`,new a(this.col,3)),e.setAttribute(`sway`,new a(this.sway,1)),e.setIndex(this.index),e.computeBoundingSphere(),e}},ft=[[[0,7.6],[.5,5.6],[1.3,3.9],[1.9,2.4]],[[-.6,-1.3],[-2.2,-2.6],[-3.4,-3.7]],[[5,.6],[6.2,1.5],[7.2,2.1]]];function pt(e,t){let n=1/0;for(let r of ft)for(let i=0;i+1<r.length;i++){let[a,o]=r[i],[s,c]=r[i+1],l=s-a,u=c-o,d=Math.min(1,Math.max(0,((e-a)*l+(t-o)*u)/(l*l+u*u)));n=Math.min(n,Math.hypot(e-a-l*d,t-o-u*d))}return n}var mt=[[2.4,-10.1,5.6,`fir`],[4.7,-9.2,7,`fir`],[6.6,-7.9,5.2,`fir`],[8.3,-5.6,6.2,`fir`],[-8.7,-1.9,6.4,`fir`],[-9.3,.9,5,`fir`],[-9,-7,5.8,`fir`],[-7.4,3.9,4.2,`round`],[-5,6.4,3.6,`round`],[4.9,6.5,3.9,`round`],[9.4,-2.6,4.4,`round`]],ht=[[-1.3,7.7],[2.1,5.3],[.3,3.4],[-2.9,-1.4],[9.1,2.9],[-1.6,-9.6]],gt=[[-.9,1.9],[5.1,1.6],[5,-2.7],[1.3,-3.9]],_t=[...[.95,3.2,5.25].map(e=>[R.x+Math.sin(e)*2.05,R.z+Math.cos(e)*2.05,e,1.9]),[-.4,-9.4,Math.atan2(.42,.91),1.7]],vt={x:R.x-2.9,z:R.z+1.5},yt=[[-6.6,7,.55],[-7.3,6.4,.3],[6.9,6.6,.5],[7.6,6,.28],[10.2,-1.2,.45],[-10.4,-3.2,.6],[-10,-4.1,.3],[-2.6,-10.9,.5],[5.6,-10.3,.42],[-6.4,-2.9,.4],[4.8,-3.9,.36],[-3.4,9.4,.4],[3.3,9.3,.34],[-.2,-6.6,.3],[-8.2,-5.6,.45],[9.6,4.6,.38]],bt=2.4,xt=1.52,St=[{x:L.x,z:L.z,r:.95},{x:R.x,z:R.z,r:.85},{x:vt.x,z:vt.z,r:.45},...mt.map(([e,t])=>({x:e,z:t,r:.4})),...ht.map(([e,t])=>({x:e,z:t,r:.22})),...gt.map(([e,t])=>({x:e,z:t,r:.2})),..._t.flatMap(([e,t,n,r])=>[-.3,0,.3].map(i=>({x:e+Math.cos(n)*r*i,z:t-Math.sin(n)*r*i,r:.36}))),...[-2,-1,0,1,2].map(e=>({x:z.x+e*.9,z:z.z-.15,r:.5})),...yt.filter(([,,e])=>e>=.4).map(([e,t,n])=>({x:e,z:t,r:n*.95}))],Ct=`0.99955`,wt=`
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
`,Tt=`
uniform vec2 uSunH;
vec2 glowOf(vec2 h) {
  float s = dot(h, uSunH) * 0.5 + 0.5;
  return vec2(s * s, pow(s, 7.0));
}
vec3 horizonOf(vec2 glow) {
  return mix(mix(vec3(0.115, 0.10, 0.20), vec3(0.80, 0.27, 0.19), glow.x), vec3(1.0, 0.58, 0.21), glow.y);
}
`,Et=2048,Dt=512,Ot=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
}
`,kt=`
varying vec2 vUv;
uniform vec3 uMoon;
${wt}
${Tt}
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
`,At=`
uniform sampler2D uSky;
uniform sampler2D uHills;
uniform vec3 uMoon;
uniform float uTime;
${wt}
${Tt}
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
`,jt=`
varying vec3 vDir;
void main() {
  vDir = position;
  // only which way the camera looks: the sky is never nearer or farther
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}
`,Mt=`
varying vec3 vDir;
${At}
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
  float disc = smoothstep(${Ct} - edge, ${Ct} + edge, md) * (0.35 + 0.65 * clear);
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
`,Nt=6,Pt=`
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,Ft=`
varying vec3 vW;
uniform vec2 uMiddle;
uniform vec4 uLamps[${Nt}];
${At}
float shoreR(float t) {
  return ${Ge.r.toFixed(3)}${Ge.w.map(([e,t,n])=>` + ${e.toFixed(3)} * sin(${t.toFixed(1)} * t + ${n.toFixed(3)})`).join(``)};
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
  for (int i = 0; i < ${Nt}; i++) {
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
`,It=`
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
`,Lt=`
varying vec3 vCol;
#include <common>
#include <fog_pars_fragment>
void main() {
  gl_FragColor = vec4(vCol, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`,Rt={glow:0,firefly:1,spark:2,petal:3},zt=`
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
`,Bt=`
varying vec2 vUv;
varying vec4 vCol;
void main() {
  float r2 = dot(vUv, vUv);
  float g = exp(-r2 * 5.0) * 0.55 + exp(-r2 * 38.0) * 0.6;
  g *= 1.0 - smoothstep(0.7, 1.0, r2);
  gl_FragColor = vec4(vCol.rgb, g * vCol.a);
}
`,Vt=`
uniform vec3 uAt;
uniform vec2 uSize;
varying vec2 vUv;
void main() {
  vec3 right = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
  vec3 w = uAt + right * position.x * uSize.x + vec3(0.0, (position.y + 0.5) * uSize.y, 0.0);
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}
`,Ht=`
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
`,Ut=new f(0,1,0);function H(e,t,n,r=0,i=1,a=i,o=i,s=0,c=0){return new le().compose(new f(e,t,n),new x().setFromEuler(new d(s,r,c,`YXZ`)),new f(i,a,o))}function U(e,t,n,i,a,o,s=7){let c=n.clone().sub(t),l=c.length(),u=new le().compose(t.clone().add(n).multiplyScalar(.5),new x().setFromUnitVectors(Ut,c.divideScalar(l)),new f(1,l,1));e.add(new r(a,i,1,s,1),u,o)}var W=(e,t,n)=>new f(e,t,n);function G(e,t){return{color:(n,r,i,a,o)=>{let s=Math.abs(o.y)>.9?t:e;n[0]=s[0],n[1]=s[1],n[2]=s[2]}}}var Wt=[.105,.07,.05],Gt=[.27,.19,.125],K=[.14,.095,.065],Kt=[.3,.285,.27];function qt(e){let t=Be(68),i=[],o=[],s=(e,t,n,r=4.2,a=1.5)=>{i.push({x:e,y:t,z:n,c:st,i:r,k:.9,range:9.5}),o.push({x:e,y:t,z:n,size:a,kind:Rt.glow,w:.12,c:[1,.56,.22]})},l=B(R.x,R.z);i.push({x:R.x,y:l+.55,z:R.z,c:ct,i:5.5,k:.55,range:11}),o.push({x:R.x,y:l+.5,z:R.z,size:3.2,kind:Rt.glow,w:.3,c:[1,.4,.1]});for(let e=0;e<14;e++)o.push({x:R.x,y:l+.3,z:R.z,size:.07+t()*.05,kind:Rt.spark,w:0,c:[1,.55,.15]});let d=ht.map(([e,t])=>{let n=B(e,t);return{x:e,z:t,y:n,top:n+2.25}});for(let e of d)s(e.x+.34,e.top-.32,e.z);let m=[[-V.endHalf+.12,V.z1-.12,1.75],[V.endHalf-.12,V.z1-.12,1.75],[-V.half+.06,9.3,1.55],[V.half-.06,10.7,1.55]];for(let[e,t,n]of m)s(e,V.y+n+.1,t,3.4,1.3);let h=B(L.x,L.z),ee=[.5,2.6,4.6].map(e=>({x:L.x+Math.sin(e)*2,y:h+2.7,z:L.z+Math.cos(e)*2}));for(let e of ee)s(e.x,e.y,e.z,4,1.5);let _=gt.map(([e,t])=>({x:e,z:t,y:B(e,t),top:B(e,t)+3.1})),ae=(e,t,n)=>W(L.x+Math.sin(e)*n,h+t,L.z+Math.cos(e)*n),v=_.map(e=>W(e.x,e.top-.05,e.z)),le=[[ae(.9,3.9,1.6),v[0]],[v[0],v[1]],[v[1],v[2]],[v[2],v[3]],[v[3],ae(1.75,4,1.7)],[v[0],v[2]]],de=(e,t,n)=>{let r=e.clone().lerp(t,n);return r.y-=e.distanceTo(t)*.11*4*n*(1-n),r},fe=[];for(let[e,t]of le){let n=Math.max(3,Math.round(e.distanceTo(t)/.5));for(let r=1;r<n;r++)fe.push(de(e,t,r/n))}fe.forEach((e,t)=>{o.push({x:e.x,y:e.y-.05,z:e.z,size:.34,kind:Rt.glow,w:.05,c:[1,.68,.36]}),t%3==0&&i.push({x:e.x,y:e.y-.05,z:e.z,c:st,i:1.5,k:.8,range:6.5})});let b=vt;s(b.x,B(b.x,b.z)+.62,b.z,2.2,.9);let x=new dt(i),S=new dt(i),he=(e,t,n)=>{let r=qe(t,n),i=He(t*.9,n*.9),a=N(t*.23+7,n*.23+3),o=P(.5,-.3,r),s=[F(.4,.2,o)+i*.06,F(.34,.17,o)+i*.05,F(.24,.13,o)+i*.03],c=[F(.085,.17,a)+i*.04,F(.23,.29,a)+i*.07,F(.085,.07,a)+i*.02],l=[.23+i*.06,.17+i*.05,.11+i*.03],u=P(.9,2.3,r+(i-.5)*1.2),d=Math.hypot(t-R.x,n-R.z),f=1-P(.3,.85,pt(t,n)+(i-.5)*.35);f=Math.max(f,1-P(3,3.7,d+(i-.5)*.5),1-P(.4,1.3,Math.hypot(t-z.x,n-z.z-1.6)-1));for(let t=0;t<3;t++)e[t]=F(F(s[t],c[t],u),l[t],f*u);let p=1-P(.3,.75,d);for(let t=0;t<3;t++)e[t]*=1-p*.75;return{grass:u*(1-f)}},ge=[{x:L.x,z:L.z,r:5.2,k:.3}];for(let[e,t,n,r]of mt)ge.push({x:e,z:t,r:r===`fir`?n*.3:n*.42,k:.38});let C=e=>{let t=1;for(let n of ge)t*=1-n.k*(1-P(n.r*.35,n.r,Math.hypot(e.x-n.x,e.z-n.z)));return t};{let e=.4,t=new Int32Array(6889).fill(-1),n=new f,r=new f,i=[0,0,0];for(let a=0;a<=82;a++)for(let o=0;o<=82;o++){let s=(o-41)*e+Ue,c=(a-41)*e+We;if(qe(s,c)<-1.7)continue;let l=.15;n.set(s,B(s,c),c),r.set(B(s-l,c)-B(s+l,c),2*l,B(s,c-l)-B(s,c+l)).normalize(),he(i,s,c),t[a*83+o]=x.lit(n,r,i,0,C(n))}for(let e=0;e<82;e++)for(let n=0;n<82;n++){let r=t[e*83+n],i=t[e*83+n+1],a=t[(e+1)*83+n],o=t[(e+1)*83+n+1];r<0||i<0||a<0||o<0||(x.tri(r,a,i),x.tri(i,a,o))}}let w=new re(1,1),ve=new re(1,2),ye=(e,n,r,i=.35,a=1)=>{let o=t()*100,s=new re(1,1),c=s.getAttribute(`position`),l=new f;for(let e=0;e<c.count;e++)l.fromBufferAttribute(c,e),l.multiplyScalar(.72+.5*N(l.x*1.7+o,l.y*1.7+l.z*1.3+o)),c.setXYZ(e,l.x,l.y,l.z);s.computeVertexNormals();let u=.8+t()*.4;x.add(s,H(e,B(e,n)+r*(.6-i),n,t()*6.3,r*(.9+t()*.5),r*.62,r),{color:[Kt[0]*u*a,Kt[1]*u*a,Kt[2]*u*a*1.04]})};{let e=new r(1,1.08,1,7,1);for(let[n,r]of[[1.25,7],[1.85,10],[2.45,13],[3.05,16]])for(let i=0;i<r;i++){let a=i/r*Math.PI*2+n*1.7+(t()-.5)*.15,o=R.x+Math.sin(a)*(n+(t()-.5)*.1),s=R.z+Math.cos(a)*(n+(t()-.5)*.1),c=.5+t()*.25,l=.25+t()*.07;x.add(e,H(o,B(o,s)+.012,s,t()*6.3,l*(1+t()*.25),.06,l),{color:[Kt[0]*c,Kt[1]*c,Kt[2]*c]})}let n=ft[0];for(let r=0;r+1<n.length;r++)for(let i=.1;i<1;i+=.36){let a=F(n[r][0],n[r+1][0],i)+(t()-.5)*.2,o=F(n[r][1],n[r+1][1],i)+(t()-.5)*.1,s=.5+t()*.22;x.add(e,H(a,B(a,o)+.01,o,t()*6.3,.34+t()*.08,.06,.27+t()*.06),{color:[Kt[0]*s,Kt[1]*s,Kt[2]*s]})}for(let e=0;e<9;e++){let n=e/9*Math.PI*2;ye(R.x+Math.sin(n)*.6,R.z+Math.cos(n)*.6,.17+t()*.05,.2,.8)}for(let e=0;e<5;e++){let t=e/5*Math.PI*2+.4;U(x,W(R.x+Math.sin(t)*.36,l+.03,R.z+Math.cos(t)*.36),W(R.x-Math.sin(t)*.05,l+.46,R.z-Math.cos(t)*.05),.07,.055,G([.05,.035,.03],[.35,.16,.06]),6)}for(let e=0;e<9;e++){let e=t()*6.3,n=t()*.3;x.add(w,H(R.x+Math.sin(e)*n,l+.05,R.z+Math.cos(e)*n,t()*6,.07+t()*.05,.04),{color:[1,.36+t()*.2,.06],glow:1})}for(let[e,t,n]of yt)ye(e,t,n)}{let e=new ue(1,1,1),n=(n,r,i,a,o=0)=>{let s=.8+t()*.4;x.add(e,H(n+(t()-.5)*.03,r-.025,i,(t()-.5)*.012,a+(t()-.5)*.06,.05,.215,o),{color:[Gt[0]*s,Gt[1]*s,Gt[2]*s]})},r=V.z0-V.ramp,i=B(0,r),a=-Math.atan2(V.y-i,V.ramp);for(let e=r+.12;e<V.z0;e+=.235)n(0,F(i,V.y,(e-r)/V.ramp)+.005,e,V.half*2,a);for(let e=V.z0+.12;e<V.z1;e+=.235)n(0,V.y,e,(e>V.endZ?V.endHalf:V.half)*2);for(let t of[-V.half+.2,V.half-.2])x.add(e,H(t,V.y-.12,(V.z0+V.z1)/2,0,.1,.14,V.z1-V.z0),{color:K});for(let t of[V.endZ+.15,V.z1-.2])x.add(e,H(0,V.y-.12,t,0,V.endHalf*2-.2,.14,.1),{color:K});let o=[];for(let e=V.z0+.4;e<V.endZ;e+=1.45)o.push([-V.half+.06,e],[V.half-.06,e]);for(let e of[-V.endHalf+.12,0,V.endHalf-.12])o.push([e,V.z1-.12]);o.push([-V.endHalf+.12,V.endZ+.12],[V.endHalf-.12,V.endZ+.12]);for(let[e,t]of o){let n=m.find(n=>Math.abs(n[0]-e)<.3&&Math.abs(n[1]-t)<.5);U(x,W(e,-1.2,t),W(e,V.y+(n?n[2]:.16),t),.085,.07,G(K,[.3,.22,.14]))}}let be=new r(.115,.095,.27,6,2),xe=new r(.05,.14,.06,6,1),Se={color:(e,t,n,r)=>{let i=1-Math.min(1,Math.abs(r.y)/.135);e[0]=1,e[1]=F(.42,.86,i),e[2]=F(.12,.56,i)},glow:1.3},T=(e,t,n,r=1)=>{x.add(be,H(e,t,n,0,r),Se),x.add(xe,H(e,t+.165*r,n,0,r),{color:K}),x.add(xe,H(e,t-.155*r,n,0,r*.7,r*.6,r*.7,Math.PI),{color:K})};for(let e of d)U(x,W(e.x,e.y-.2,e.z),W(e.x,e.top,e.z),.065,.05,G(K,[.3,.22,.14])),U(x,W(e.x-.08,e.top-.1,e.z),W(e.x+.42,e.top-.02,e.z),.03,.025,{color:K},5),U(x,W(e.x+.34,e.top-.03,e.z),W(e.x+.34,e.top-.16,e.z),.008,.008,{color:K},4),T(e.x+.34,e.top-.32,e.z);for(let[e,t,n]of m)T(e,V.y+n+.1,t,.9);for(let e of ee)U(x,W(e.x,e.y+.17,e.z),W(e.x,e.y+1.35,e.z),.008,.008,{color:K},4),T(e.x,e.y,e.z,1.1);for(let e of _)U(x,W(e.x,e.y-.2,e.z),W(e.x,e.top,e.z),.06,.04,G(K,[.3,.22,.14]));{let e=new u(.035,0);for(let[e,t]of le){let n=Math.max(3,Math.round(e.distanceTo(t)/.5));for(let r=0;r<n;r++)U(x,de(e,t,r/n),de(e,t,(r+1)/n),.007,.007,{color:[.03,.03,.035],glow:1},3)}for(let t of fe)x.add(e,H(t.x,t.y-.05,t.z),{color:[1,.8,.5],glow:1.3})}{let e=new r(.19,.2,1,9,1),n=new me(1,12,8),i=[[.5,.14,.09],[.55,.36,.07],[.07,.25,.27],[.62,.55,.45]],a=0;for(let[r,o,s,c]of _t){let l=B(r,o),u=W(Math.cos(s),0,-Math.sin(s));x.add(e,H(r,l+.36,o,s,1,c,1,0,Math.PI/2),G(Wt,[.42,.3,.17]));for(let n of[-1,1]){let i=r+u.x*n*c*.32,a=o+u.z*n*c*.32;x.add(e,H(i,l+.08,a,t()*3,.85,.24,.85),G(Wt,[.42,.3,.17]))}let d=i[a++%i.length],f=r+u.x*(t()-.5)*c*.5,p=o+u.z*(t()-.5)*c*.5;x.add(n,H(f,l+.58,p,t()*3,.24,.07,.24),{color:d})}let o=B(b.x,b.z);x.add(e,H(b.x,o+.2,b.z,.4,1.7,.44,1.7),G(Wt,[.42,.3,.17])),T(b.x,o+.62,b.z,.8),x.add(n,H(-.8,V.y+.06,V.z1-.7,.3,.27,.07,.27),{color:i[2]}),x.add(n,H(.5,V.y+.06,V.z1-.6,1.1,.27,.07,.27),{color:i[0]})}{let e=new ue(1,1,1),t=B(z.x,z.z)+xt;x.add(e,H(z.x,t,z.z,0,3.84,2.6399999999999997,.1),{color:[.2,.135,.09]});for(let e of[-1,1]){let n=z.x+e*1.82;U(x,W(n,B(n,z.z)-.2,z.z-.02),W(n,t+bt/2+.3,z.z-.02),.07,.06,G(K,[.3,.22,.14])),U(x,W(n,B(n,z.z-.9)-.1,z.z-.9),W(n,t+.3,z.z-.05),.05,.04,{color:K},5)}}let E=(e,n,r,i,a,o,s,c,l)=>{let u=t()*50,d=c[Math.floor(t()*c.length)];e.add(n,H(r,i,a,t()*6.3,o,o*s,o),{warp:e=>void e.multiplyScalar(.8+.42*N(e.x*2.1+u,e.y*2.1+e.z*1.7+u)),color:(e,t,n)=>{let r=(.7+.3*n.y)*(.85+.3*N(t.x*1.1+u,t.z*1.1+t.y*.7));e[0]=d[0]*r,e[1]=d[1]*r,e[2]=d[2]*r},sway:l})},D=[];{let e=[[.8,.42,.52],[.88,.56,.62],[.72,.36,.5],[.92,.7,.72]],n=W(L.x,h-.2,L.z),r={color:(e,t)=>{let n=.75+.5*N(Math.atan2(t.x-L.x,t.z-L.z)*4,t.y*.5);e[0]=Wt[0]*n*1.15,e[1]=Wt[1]*n,e[2]=Wt[2]*n}};U(x,n,n.clone().add(W(0,.7,0)),.82,.56,r,12),U(x,n.clone().add(W(0,.6,0)),n.clone().add(W(.12,1.9,.05)),.57,.46,r,12);let i=n.clone().add(W(.1,3.1,-.05));U(x,n.clone().add(W(.12,1.85,.05)),i,.46,.38,r,12);for(let n=0;n<7;n++){let a=n/7*Math.PI*2+.35+(t()-.5)*.3,o=2.6+t()*1,s=i.clone().add(W(Math.sin(a)*o*.5,.9+t()*.3,Math.cos(a)*o*.5)),c=i.clone().add(W(Math.sin(a)*o,1.5+t()*.9,Math.cos(a)*o));U(x,i.clone().add(W(0,-.3,0)),s,.22,.14,r,7),U(x,s,c,.14,.05,r,6);let l=s.clone().add(W(Math.sin(a+1.1)*.9,.9,Math.cos(a+1.1)*.9));U(x,s,l,.07,.03,r,5);for(let n=0;n<6;n++){let r=t()*Math.PI*2,i=n===0?0:.7+t()*.9;E(S,ve,c.x+Math.sin(r)*i,c.y+.25+(t()-.35)*1.1,c.z+Math.cos(r)*i,.85+t()*.55,.78,e,.8)}E(S,ve,l.x,l.y+.3,l.z,.9+t()*.3,.78,e,.8),E(S,w,F(s.x,c.x,.5),F(s.y,c.y,.5)+.45,F(s.z,c.z,.5),.7+t()*.3,.75,e,.8),D.push(c)}for(let[t,n,r,a]of[[0,3.3,0,1.6],[1.1,2.7,.8,1.4],[-1,2.8,-.7,1.4],[.2,2.5,-1.3,1.2],[-.5,2.4,1.2,1.2]])E(S,ve,i.x+t,i.y+n,i.z+r,a,.75,e,.8)}for(let e=0;e<46;e++){let n=D[e%D.length],r=n.x+(t()-.5)*3.4,i=n.z+(t()-.5)*3.4,a=n.y-.4+t()*.8;o.push({x:r,y:a,z:i,size:.05+t()*.03,kind:Rt.petal,w:Math.max(1,a-B(r,i)-.15),c:[1,.62,.7]})}{let e=new g(1,1,9,1),n=[[.03,.085,.07],[.04,.1,.075],[.025,.075,.07]],r=[[.07,.19,.07],[.1,.22,.06],[.055,.16,.075]];for(let[i,a,o,s]of mt){let c=B(i,a)-.15;if(s===`fir`){U(x,W(i,c,a),W(i,c+o*.5,a),.17,.09,G(Wt,Wt),6);let r=n[Math.floor(t()*n.length)];for(let n=0;n<5;n++){let s=n/4,l=F(o*.27,o*.085,s),u=F(o*.34,o*.26,s),d=c+o*F(.2,.74,s)+u/2,f=t()*9;S.add(e,H(i+(t()-.5)*.08,d,a+(t()-.5)*.08,t()*6.3,l,u,l,(t()-.5)*.06),{color:(e,t,n)=>{let i=(.7+.3*n.y)*(.8+.4*N(t.x*3+f,t.y*3+t.z*2));e[0]=r[0]*i,e[1]=r[1]*i,e[2]=r[2]*i},warp:e=>{e.y<0&&e.multiplyScalar(1+(N(Math.atan2(e.x,e.z)*2.2+f,f)-.5)*.35)},sway:e=>(e.y-c)/o*.5})}}else{U(x,W(i,c,a),W(i+.08,c+o*.55,a),.15,.09,G([.2,.18,.16],Wt),6);let e=c+o*.7;E(S,ve,i,e,a,o*.3,.85,r,.6);for(let n=0;n<4;n++){let s=n/4*Math.PI*2+t();E(S,w,i+Math.sin(s)*o*.2,e+(t()-.6)*o*.2,a+Math.cos(s)*o*.2,o*(.18+t()*.06),.8,r,.6)}}}for(let[e,n,i]of[[-6,7.4,.6],[6.3,7.1,.55],[-9.6,-2.6,.7],[9,4,.6],[-2,-10.2,.6],[6,-9.6,.65],[-7.2,-6.6,.7],[-5.9,-2.2,.5],[8.6,-4,.6],[-3,8.6,.5],[3.9,8.4,.5],[9.6,.4,.5]]){let a=B(e,n);E(S,w,e,a+i*.45,n,i,.7,r,.3),E(S,w,e+i*.7,a+i*.3,n+(t()-.5)*i,i*.65,.7,r,.3)}}{let e=new f,n=[0,0,0],a=[0,0,0],o=new f(0,1,0),s=(e,t,n,r,i,a,o,s,c)=>{let l=Math.cos(a)*i,u=Math.sin(a)*i,d=S.corner(e-l,t,n-u,s[0],s[1],s[2],0),f=S.corner(e+l,t,n+u,s[0],s[1],s[2],0),p=S.corner(e-Math.sin(a)*o,t+r,n+Math.cos(a)*o,c[0],c[1],c[2],r*1.6);S.tri(d,f,p)},c=0;for(let r=0;r<6e4&&c<7e3;r++){let r=Ue+(t()-.5)*26,l=We+(t()-.5)*26;if(qe(r,l)<1.1||Ze(r,l)>-1)continue;let{grass:u}=he(a,r,l);if(u<.55||t()>u)continue;let d=B(r,l);e.set(r,d,l),ut(i,e,o,n);let f=C(e),p=N(r*.5+20,l*.5+31),m=[a[0]*n[0]*f*.8,a[1]*n[1]*f*.8,a[2]*n[2]*f*.8],h=[(a[0]*1.5+.03)*n[0]*f,(a[1]*1.45+.03)*n[1]*f,a[2]*1.2*n[2]*f];for(let e=0;e<3;e++){let e=(.12+t()*.16)*(.7+p*1.3);s(r+(t()-.5)*.16,d-.01,l+(t()-.5)*.16,e,.022+t()*.014,t()*Math.PI,(t()-.5)*e*.7,m,h)}if(c++,p>.56&&t()<.07){let e=t()<.5?[.95,.92,.8]:t()<.5?[.95,.8,.4]:[.75,.66,.95],i=d+.2+t()*.14,a=1.25,o=.018+t()*.012,s=e[0]*(n[0]*a+.05),c=e[1]*(n[1]*a+.05),u=e[2]*(n[2]*a+.05),f=[S.corner(r-o,i,l,s,c,u,.3),S.corner(r,i+o*.5,l-o,s,c,u,.3),S.corner(r+o,i,l,s,c,u,.3),S.corner(r,i+o*.5,l+o,s,c,u,.3)];S.tri(f[0],f[1],f[2]),S.tri(f[0],f[2],f[3])}}let l=new r(.022,.022,.16,5,1),u=(r,a)=>{let c=Math.max(B(r,a),-.13);e.set(r,.62,a),ut(i,e,o,n);let u=.9+t()*.7,d=[.06*n[0],.09*n[1],.04*n[2]],f=[.16*n[0],.2*n[1],.07*n[2]],p=(t()-.5)*.3,m=t()*Math.PI;s(r,c,a,u,.014,m,p,d,f),s(r+.04,c,a+.03,u*.8,.016,m+1.3,-p,d,f),t()<.55&&S.add(l,H(r-Math.sin(m)*p*.93,c+u*.93,a+Math.cos(m)*p*.93),{color:[.2,.11,.06],sway:u*1.5})};for(let[e,n,r,i]of[[-3.3,9.6,26,1.5],[3.4,9.5,22,1.4],[-10.6,.6,20,1.5],[9.9,-4.4,16,1.2],[3.6,-11.4,14,1.2]])for(let a=0;a<r;a++){let r=e+(t()-.5)*i*2,a=n+(t()-.5)*i*2,o=qe(r,a);o>.5||o<-1.3||Ze(r,a)>-1||u(r,a)}}for(let e=0;e<70;e++){let e=t()*Math.PI*2,n=3+t()*8,r=Ue+Math.sin(e)*n,i=We+Math.cos(e)*n;qe(r,i)<-.5||Math.hypot(r-R.x,i-R.z)<3||o.push({x:r,y:Math.max(B(r,i),I)+.5+t()*1.4,z:i,size:.13+t()*.07,kind:Rt.firefly,w:0,c:[.75,1,.35]})}let Ce=new dt(i),O={x:-3.45,z:12.3};{let e=new oe,t=[],n=[];for(let e=0;e<=14;e++){let r=e/14*2-1,i=r>0?.6*(1-r**2.2)**.7:.6*(1-.3*r*r),a=.3+.06*r*r+.14*Math.max(0,r)**2;for(let o=0;o<=8;o++){let s=o/8*2-1;if(t.push(s*i,a-.4*(1-Math.abs(s)**2.4)*(1-.45*Math.max(0,r)**3),r*1.55),e<14&&o<8){let t=e*9+o;n.push(t,t+1,t+8+1,t+1,t+8+2,t+8+1)}}}e.setAttribute(`position`,new a(t,3)),e.setIndex(n),e.computeVertexNormals();let r=H(O.x,.06,O.z,.12),i=e=>({color:e});Ce.add(e,r,i((e,t,n,r)=>{let i=r.y>.16;e[0]=i?.36:.5,e[1]=i?.07:.46,e[2]=i?.06:.38}));let o=new ue(1,1,1);for(let e of[-.55,.35])Ce.add(o,r.clone().multiply(H(0,.22,e,0,1.05,.035,.2)),i(Gt));Ce.add(o,r.clone().multiply(H(0,.2,-1.53,0,.82,.3,.04)),i([.36,.07,.06]))}let we={value:0},Te=new c,Ee=[],k=e=>(Ee.push(e),e),De=()=>({...te.clone(_e.fog),uTime:we}),Oe=k(new y({vertexShader:It,fragmentShader:Lt,uniforms:De(),vertexColors:!0,fog:!0})),ke=k(new y({vertexShader:It,fragmentShader:Lt,uniforms:De(),vertexColors:!0,fog:!0,side:2})),Ae=new n(k(x.geometry()),Oe),A=new n(k(S.geometry()),ke);A.geometry.boundingSphere.radius+=.5;let j=k(Ce.geometry());j.translate(-O.x,-.12,-O.z);let je=new n(j,ke);je.position.set(O.x,I,O.z),Te.add(Ae,A,je);let Me=k(Jt(e)),Ne={uSunH:{value:et},uMoon:{value:nt},uTime:we,uSky:{value:Me.texture},uHills:{value:k(Yt())}},Pe=new n(k(new ue(2,2,2)),k(new y({vertexShader:jt,fragmentShader:Mt,uniforms:Ne,side:1,depthTest:!1,depthWrite:!1})));Pe.frustumCulled=!1,Pe.renderOrder=-1e3,Te.add(Pe);let M=i.filter(e=>e.c===st&&e.i>3).map(e=>({l:e,d:-qe(e.x,e.z)})).sort((e,t)=>t.d-e.d).slice(0,Nt).map(({l:e})=>new p(e.x,e.y,e.z,.8));for(;M.length<Nt;)M.push(new p(0,-100,0,0));let Fe=k(new ie(192,72));Fe.rotateX(-Math.PI/2);let Ie=new n(Fe,k(new y({vertexShader:Pt,fragmentShader:Ft,uniforms:{...Ne,uMiddle:{value:new ce(Ue,We)},uLamps:{value:M}}})));Ie.position.y=I,Te.add(Ie);{let e=new ne(1,1),r=k(new pe);r.setIndex(e.getIndex()),r.setAttribute(`position`,e.getAttribute(`position`));let i=new Float32Array(o.length*3),a=new Float32Array(o.length*4),s=new Float32Array(o.length*3);o.forEach((e,n)=>{i.set([e.x,e.y,e.z],n*3),a.set([e.size,t(),e.kind,e.w],n*4),s.set(e.c,n*3)}),r.setAttribute(`iPos`,new se(i,3)),r.setAttribute(`iPar`,new se(a,4)),r.setAttribute(`iCol`,new se(s,3)),r.instanceCount=o.length;let c=k(new y({vertexShader:zt,fragmentShader:Bt,uniforms:{uTime:we},transparent:!0,depthWrite:!1,blending:2})),u=new n(r,c);u.frustumCulled=!1,u.renderOrder=2,Te.add(u);let d=new n(k(new ne(1,1)),k(new y({vertexShader:Vt,fragmentShader:Ht,uniforms:{uTime:we,uAt:{value:new f(R.x,l+.08,R.z)},uSize:{value:new ce(.95,1.25)}},transparent:!0,depthWrite:!1,blending:2})));d.frustumCulled=!1,d.renderOrder=1,Te.add(d)}return{group:Te,frame(e){we.value+=e;let t=we.value;je.position.y=I+Math.sin(t*.9)*.022,je.rotation.set(Math.sin(t*.53)*.012,0,Math.sin(t*.7)*.022)},dispose(){for(let e of Ee)e.dispose()}}}function Jt(e){let t=new o(Et,Dt,{depthBuffer:!1,magFilter:_,minFilter:_,wrapS:i,wrapT:he,generateMipmaps:!1}),r=new y({vertexShader:Ot,fragmentShader:kt,uniforms:{uSunH:{value:et},uMoon:{value:nt}},depthTest:!1,depthWrite:!1}),a=new ne(1,1),s=new n(a,r);s.frustumCulled=!1;let c=new S;c.add(s);let l=e.getRenderTarget();try{e.setRenderTarget(t),e.render(c,new b)}finally{e.setRenderTarget(l)}return a.dispose(),r.dispose(),t}function Yt(){let e=1024,n=new Uint8Array(e*4);for(let t=0;t<e;t++){let r=(t/e-.5)*Math.PI*2,i=Math.sin(r),a=Math.cos(r),o=.03+.1*He(i*2.6+4,a*2.6+4),s=.01+.055*He(i*4.3+21,a*4.3+21);n[t*4]=Math.round(o/.16*255),n[t*4+1]=Math.round(s/.16*255),n[t*4+3]=255}let r=new t(n,e,1,ae);return r.magFilter=r.minFilter=_,r.wrapS=i,r.needsUpdate=!0,r}var Xt={x:z.x,y:B(z.x,z.z)+xt,z:z.z+.06},Zt=[..._t.flatMap(([e,t,n,r])=>[-.28,0,.28].map(i=>({x:e+Math.cos(n)*r*i,z:t-Math.sin(n)*r*i,y:B(e,t)+.56,ry:n+Math.PI,kind:`log`}))),{x:-.8,z:V.z1-.7,y:V.y+.1,ry:0,kind:`cushion`},{x:.5,z:V.z1-.6,y:V.y+.1,ry:0,kind:`cushion`}];function Qt(e){return{sky:1776186,fog:e?{color:2762312,near:70,far:260}:{color:2762312,near:14,far:150},hemi:{sky:11842286,ground:7232880,intensity:1.25},sun:{color:16765094,intensity:1.1}}}var $t=e=>typeof e==`number`&&Number.isFinite(e)?Math.min(1,Math.max(0,e)):1;function en(e){let t=e&&typeof e==`object`?e:{};return{sfx:$t(t.spaceSfxVolume),music:$t(t.spaceMusicVolume),ambient:$t(t.spaceAmbientVolume)}}function tn(){try{return en(JSON.parse(localStorage.getItem(`dcneo-settings-v1`)??`{}`))}catch{return en(null)}}var nn=null;function rn(){if(!nn){let e=C(tn());nn=e,typeof window<`u`&&window.addEventListener(`storage`,t=>{if(t.key!==`dcneo-settings-v1`)return;let n=tn(),r=e.peek();(n.sfx!==r.sfx||n.music!==r.music||n.ambient!==r.ambient)&&(e.value=n)})}return nn}var an=.5/3,on={x:2.2,z:-.4,near:2.6},sn=null;function cn(){try{let e=JSON.parse(localStorage.getItem(`dcneo-settings-v1`)??`{}`).speakerId;return typeof e==`string`?e:``}catch{return``}}function ln(e,t,n){let r=e.createBuffer(2,Math.floor(t*e.sampleRate),e.sampleRate);for(let t=0;t<2;t++)n(r.getChannelData(t),e.sampleRate,t);return r}function un(e,t,n){let r=e.createBufferSource();return r.buffer=t,r.loop=!0,r.connect(n),r.start(),r}function dn(e,t,n,r,i){t.value=(n+r)/2;let a=e.createOscillator();a.frequency.value=1/i;let o=e.createGain();o.gain.value=(r-n)/2,a.connect(o).connect(t),a.start()}function fn(e,t,n,r){return ln(e,9,(e,i,a)=>{let o=r,s=()=>((o=o*16807%2147483647)&65535)/65535,c=Math.floor(i*.017);for(let r=.2;r<8.6;r+=n*(.9+s()*.25)){s()<.18&&(r+=n*(2+s()*3));for(let n=0;n<3;n++){let o=Math.floor((r+n*.031)*i);for(let n=0;n<c&&o+n<e.length;n++){let r=Math.sin(Math.PI*n/c);e[o+n]+=Math.sin(2*Math.PI*t*n/i)*r*r*(a?.8:1)}}}})}function pn(){let e;try{e=new AudioContext({latencyHint:`playback`})}catch{return{at(){},stop(){}}}let t=cn();t&&e.setSinkId?.(t).catch(()=>{});let n=e.createGain();n.gain.value=0,n.connect(e.destination),sn??=w();let r=sn,i=rn(),a=-1,o=be(()=>{let t=i.value.ambient,o=a>=0&&t!==a;a=t,n.gain.setTargetAtTime(r.value?an*t:0,e.currentTime,r.value&&!o?1.2:.1)}),s=ln(e,5,e=>{for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1});{let t=e.createBiquadFilter();t.type=`lowpass`,t.frequency.value=420,t.Q.value=.3;let r=e.createGain();dn(e,r.gain,.1,.34,7.3),un(e,s,t).playbackRate.value=.93,t.connect(r).connect(n);let i=e.createBiquadFilter();i.type=`bandpass`,i.frequency.value=1300,i.Q.value=.8;let a=e.createGain();dn(e,a.gain,0,.05,3.1),un(e,s,i),i.connect(a).connect(n)}for(let[t,r,i,a]of[[4350,.46,-.6,7],[4820,.61,.55,23]]){let o=e.createGain();o.gain.value=.02;let s=e.createStereoPanner();s.pan.value=i,un(e,fn(e,t,r,a),o),o.connect(s).connect(n)}let c=e.createGain();c.gain.value=0,c.connect(n);{let t=ln(e,7,(e,t)=>{let n=0;for(let t=0;t<e.length;t++)n+=(Math.random()*2-1-n)*.02,e[t]=n*1.6;for(let n=0;n<60;n++){let n=Math.floor(Math.random()*(e.length-t*.05)),r=Math.floor(t*(.002+Math.random()*.012)),i=.25+Math.random()*.6;for(let t=0;t<r;t++)e[n+t]+=(Math.random()*2-1)*i*Math.exp(-5*t/r)}}),n=e.createBiquadFilter();n.type=`highpass`,n.frequency.value=120,un(e,t,n),n.connect(c)}let l=()=>void e.resume().catch(()=>{});window.addEventListener(`pointerdown`,l),window.addEventListener(`keydown`,l);let u=!1,d=-1;return{at(t,n){if(u)return;let r=Math.hypot(t-on.x,n-on.z)/on.near,i=.5/(1+r*r);Math.abs(i-d)<.004||(d=i,c.gain.setTargetAtTime(i,e.currentTime,.2))},stop(){u||(u=!0,o(),window.removeEventListener(`pointerdown`,l),window.removeEventListener(`keydown`,l),n.gain.setTargetAtTime(0,e.currentTime,.12),setTimeout(()=>void e.close().catch(()=>{}),600))}}}var mn=13.5,hn=13,gn={x:0,z:11.6,ry:Math.PI,yaw:Math.PI},_n={x:3.2,z:11},vn={bound(e){let t=Math.hypot(e.x,e.z);t>hn&&(e.x*=hn/t,e.z*=hn/t);let n=e.x-_n.x,r=e.z-_n.z,i=Math.hypot(n,r);i<.6&&i>1e-4&&(e.x=_n.x+n/i*.6,e.z=_n.z+r/i*.6)},height:()=>0};function yn(e){return{sky:2827586,fog:{color:2827586,near:e?50:22,far:e?110:60},hemi:{sky:12893416,ground:4866136,intensity:1.55},sun:{color:16765608,intensity:1.35}}}function bn(){let t=1024,n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`);r.fillStyle=`#6f6880`,r.fillRect(0,0,t,t);let i=512/mn,a=7,o=()=>(a=a*16807%2147483647)/2147483647;for(let e=0;e<mn;e+=1.6){let t=Math.min(mn,e+1.6),n=Math.max(6,Math.round(2*Math.PI*(e+.8)/1.8));for(let a=0;a<n;a++){let s=a/n*Math.PI*2+e*.37,c=(a+1)/n*Math.PI*2+e*.37,l=96+Math.floor(o()*26);r.fillStyle=`rgb(${l+6},${l},${l+22})`,r.beginPath(),r.arc(512,512,t*i,s,c),r.arc(512,512,e*i,c,s,!0),r.closePath(),r.fill(),r.strokeStyle=`rgba(30,24,44,0.55)`,r.lineWidth=3,r.stroke()}}r.strokeStyle=`rgba(232,196,120,0.55)`,r.lineWidth=6;for(let e of[3.2,4])r.beginPath(),r.arc(512,512,e*i,0,Math.PI*2),r.stroke();r.lineWidth=4,r.beginPath();for(let e=0;e<=7;e++){let t=e*3*Math.PI*2/7,n=512+Math.sin(t)*3.2*i,a=512+Math.cos(t)*3.2*i;e===0?r.moveTo(n,a):r.lineTo(n,a)}r.stroke();let s=new de(n);return s.colorSpace=e,s.anisotropy=4,s}function xn(){let e=new c,t=[],i=e=>(t.push(e),e),a=i(bn()),o=i(new ie(13.8,72));o.rotateX(-Math.PI/2);let s=new n(o,i(new h({map:a})));e.add(s);let l=i(new ne(200,200));l.rotateX(-Math.PI/2);let u=new n(l,i(new h({color:3156540})));u.position.y=-.02,e.add(u);let d=i(new r(13.8,13.8,2.2,72,1,!0)),f=new n(d,i(new h({color:6050932,side:2})));f.position.y=1.1,e.add(f);let p=i(new ue(1,6.5,1)),m=new fe(p,i(new h({color:7169162})),12),ee=i(new re(.32,1)),g=i(new v({color:16757342})),te=new fe(ee,g,12),_=new le;for(let e=0;e<12;e++){let t=(e+.5)/12*Math.PI*2,n=Math.sin(t)*14.6,r=Math.cos(t)*14.6;_.makeRotationY(t).setPosition(n,3.25,r),m.setMatrixAt(e,_),_.makeTranslation(n,6.85,r),te.setMatrixAt(e,_)}e.add(m,te);let ae=i(new ue(.9,1.8,.35)),oe=new n(ae,i(new h({color:4867170})));oe.position.set(_n.x,.9,_n.z),oe.rotation.y=-Math.PI/2-.35;let se=i(new ne(.5,.9)),ce=i(new v({color:8380671,transparent:!0,opacity:.9})),de=new n(se,ce);de.position.set(0,.15,.18),oe.add(de),e.add(oe);let y=0;return{group:e,frame(e){y+=e,ce.opacity=.6+.35*Math.sin(y*2.4),g.color.setHSL(.08+.015*Math.sin(y*9),1,.62+.05*Math.sin(y*13))},dispose(){m.dispose(),te.dispose();for(let e of t)e.dispose()}}}var q={x0:-4.2,x1:4.2,z0:-13.6,z1:-8.4,h:.3},J={z:-11,x0:-4.2,x1:4.2,h:4.4,t:.24,door:{x:1.9,w:1.5,h:3.1}},Y={x0:-1.15,x1:1.15,z0:q.z1,z1:5,h:q.h},X={x:0,z:6.2,r:1.75},Z={x0:3.35,x1:5.15,z0:-5.4,z1:3.4,h:.35},Q={x0:2.8,x1:3.8,z0:q.z1,z1:q.z1+.4,h:.15},Sn={x:2.45,z:[-4.6,-3.6,-2.6,-1.6,-.6,.4,1.4,2.4]},Cn={x:4.25,z:[-3.9,-1.2,1.5],len:2.2,spots:[-.68,0,.68]},$={x0:-7.6,x1:7.6,z0:-13.4,z1:12.6},wn={x:-J.door.x,z:-12.4,r:1.6},Tn={x:0,z:10.6,ry:Math.PI,yaw:Math.PI};function En(e,t){return e>=q.x0&&e<=q.x1&&t>=q.z0&&t<=q.z1?q.h:e>=Y.x0&&e<=Y.x1&&t>=Y.z0&&t<=Y.z1||Math.hypot(e-X.x,t-X.z)<=X.r?Y.h:Math.abs(e)>=Z.x0&&Math.abs(e)<=Z.x1&&t>=Z.z0&&t<=Z.z1?Z.h:Math.abs(e)>=Q.x0&&Math.abs(e)<=Q.x1&&t>Q.z0&&t<=Q.z1?Q.h:0}function Dn(){let e=[];for(let t of[-1,1]){let n=t<0?Math.PI/2:-Math.PI/2;for(let r of Sn.z)e.push({x:t*(Sn.x-.05),z:r,y:.46,ry:n,kind:`chair`});for(let r of Cn.z)for(let i of Cn.spots)e.push({x:t*(Cn.x-.06),z:r+i,y:Z.h+.43,ry:n,kind:`sofa`})}return e}var On=[[J.x0,-J.door.x-J.door.w/2],[-J.door.x+J.door.w/2,J.door.x-J.door.w/2],[J.door.x+J.door.w/2,J.x1]];function kn(e){e.x=Math.min($.x1,Math.max($.x0,e.x)),e.z=Math.min($.z1,Math.max($.z0,e.z));let t=.22,n=J.t/2+t;if(!(Math.abs(e.z-J.z)>=n))for(let[r,i]of On){if(e.x<=r-t||e.x>=i+t)continue;let a=n-Math.abs(e.z-J.z),o=e.x-(r-t),s=i+t-e.x;a<=o&&a<=s?e.z=e.z<J.z?J.z-n:J.z+n:e.x=o<s?r-t:i+t;return}}q.z1-.5,X.x,X.z-.15,-J.door.x,J.door.x;var An={bound:kn,height:En};function jn(e){return{sky:1512476,fog:{color:1512476,near:e?50:22,far:e?120:64},hemi:{sky:15657462,ground:6970988,intensity:1.5},sun:{color:16773602,intensity:1.5}}}var Mn=15788513,Nn=2827824,Pn=13149292,Fn=9058896,In=3811878,Ln=3420218,Rn=16773336,zn={polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2};function Bn(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function Vn(t,n=!0){let r=new de(t);return n&&(r.colorSpace=e),r.anisotropy=4,r}function Hn(){let e=$.x1-$.x0,t=$.z1-$.z0,n=512/e,r=Math.round(t*n),[i,a]=Bn(512,r);a.fillStyle=`#25212b`,a.fillRect(0,0,512,r);let o=(0-$.x0)*n,s=e=>(e-$.z0)*n;a.save(),a.translate(o,s((q.z1+X.z)/2)),a.scale(1,3.2);let c=a.createRadialGradient(0,0,0,0,0,170);c.addColorStop(0,`rgba(120,104,118,0.55)`),c.addColorStop(1,`rgba(120,104,118,0)`),a.fillStyle=c,a.beginPath(),a.arc(0,0,170,0,Math.PI*2),a.fill(),a.restore();let l=11,u=()=>(l=l*16807%2147483647)/2147483647;for(let e=0;e<9e3;e++)a.fillStyle=u()>.5?`rgba(255,240,230,0.05)`:`rgba(0,0,0,0.12)`,a.fillRect(u()*512,u()*r,1.4,1.4);a.strokeStyle=`rgba(200,164,108,0.35)`,a.lineWidth=2;let d=Y.x1+.55,f=X.r+.55,p=Math.sqrt(f*f-d*d),m=Math.atan2(-p,d);return a.beginPath(),a.moveTo(o-d*n,s(q.z1)),a.lineTo(o-d*n,s(X.z-p)),a.arc(o,s(X.z),f*n,Math.PI-m,m,!0),a.lineTo(o+d*n,s(q.z1)),a.stroke(),Vn(i)}function Un(){let e=J.x1-J.x0,t=J.h,[n,r]=Bn(1024,Math.round(1024*t/e)),i=n.height,a=1024/e,o=i/t,s=r.createLinearGradient(0,0,0,i);s.addColorStop(0,`#1d1a33`),s.addColorStop(.55,`#3a2640`),s.addColorStop(1,`#4a2c45`),r.fillStyle=s,r.fillRect(0,0,1024,i);for(let e=0;e<1024;e+=.3*a){let t=r.createLinearGradient(e,0,e+.3*a,0);t.addColorStop(0,`rgba(0,0,0,0.22)`),t.addColorStop(.5,`rgba(255,230,240,0.06)`),t.addColorStop(1,`rgba(0,0,0,0.22)`),r.fillStyle=t,r.fillRect(e,0,.3*a,i)}let c=r.createRadialGradient(512,i*.62,0,512,i*.62,i*.62);c.addColorStop(0,`rgba(255,214,196,0.5)`),c.addColorStop(.45,`rgba(220,150,170,0.18)`),c.addColorStop(1,`rgba(220,150,170,0)`),r.fillStyle=c,r.fillRect(0,0,1024,i),r.strokeStyle=`rgba(214,180,120,0.75)`,r.lineWidth=3;let l=1.5*a;r.beginPath(),r.moveTo(512-l,i),r.lineTo(512-l,i-2.4*o),r.arc(512,i-2.4*o,l,Math.PI,0),r.lineTo(512+l,i),r.stroke(),r.lineWidth=1.5,r.beginPath(),r.moveTo(512-l-10,i),r.lineTo(512-l-10,i-2.4*o),r.arc(512,i-2.4*o,l+10,Math.PI,0),r.lineTo(512+l+10,i),r.stroke(),r.globalCompositeOperation=`destination-out`;for(let e of[-J.door.x,J.door.x]){let t=(e-J.door.w/2-J.x0)*a;r.fillRect(t,i-J.door.h*o,J.door.w*a,J.door.h*o)}return r.globalCompositeOperation=`source-over`,Vn(n)}function Wn(){let[e,t]=Bn(128,128),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.5,`rgba(255,255,255,0.45)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),Vn(e)}function Gn(){let[e,t]=Bn(64,256),n=t.createLinearGradient(0,0,0,256);return n.addColorStop(0,`rgba(255,255,255,0.9)`),n.addColorStop(.6,`rgba(255,255,255,0.25)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,256),Vn(e)}function Kn(){let[e,t]=Bn(256,64);t.fillStyle=`#211c27`,t.fillRect(0,0,256,64);for(let e=0;e<256;e+=32){let n=t.createLinearGradient(e,0,e+32,0);n.addColorStop(0,`rgba(0,0,0,0.35)`),n.addColorStop(.5,`rgba(255,220,235,0.05)`),n.addColorStop(1,`rgba(0,0,0,0.35)`),t.fillStyle=n,t.fillRect(e,0,32,64)}let n=Vn(e);return n.wrapS=i,n}function qn(){let e=new c,t=[],i=e=>(t.push(e),e),a=i(new ue(1,1,1)),o=new le,u=new x,p=new d,m=new f,ee=new f,g=(n,r)=>{let i=new fe(a,n,r.length);return r.forEach(([e,t,n,r,a,s,c=0,l=0],d)=>{p.set(l,c,0,`YXZ`),u.setFromEuler(p),i.setMatrixAt(d,o.compose(m.set(e,t,n),u,ee.set(r,a,s)))}),i.instanceMatrix.needsUpdate=!0,i.computeBoundingSphere(),t.push(i),e.add(i),i},te=$.x1-$.x0+1.2,re=$.z1-$.z0+1.2,ie=i(new ne($.x1-$.x0,$.z1-$.z0));ie.rotateX(-Math.PI/2);let _=new n(ie,i(new h({map:i(Hn())})));_.position.set(($.x0+$.x1)/2,0,($.z0+$.z1)/2),e.add(_);let ae=i(new ne(200,200));ae.rotateX(-Math.PI/2);let oe=new n(ae,i(new h({color:1775648,depthWrite:!1})));oe.position.y=-.02,oe.renderOrder=-1,e.add(oe);let se=i(Kn()),ce=i(new h({map:se,side:1})),de=($.x0+$.x1)/2,y=($.z0+$.z1)/2,b=i(new ue(te,6.5,re));se.repeat.set(te/1.6,1);let S=new n(b,ce);S.position.set(de,3.25,y),b.clearGroups(),b.addGroup(0,12,0),b.addGroup(24,12,0),e.add(S);let pe=i(new s({color:Mn,specular:4867136,shininess:70})),me=i(new h({color:Nn})),he=i(new v({color:Rn})),_e=i(new h({color:Pn})),C=.07,w=q.h,ve=q.x1-q.x0,ye=q.z1-q.z0,be=Y.x1-Y.x0,xe=Y.z1-Y.z0,Se=(q.x0+q.x1)/2,T=(q.z0+q.z1)/2,E=(Y.z0+Y.z1)/2;g(pe,[[Se,w-C/2,T,ve,C,ye],[0,w-C/2,E,be,C,xe],...[-1,1].map(e=>[e*(Q.x0+Q.x1)/2,Q.h/2,(Q.z0+Q.z1)/2,Q.x1-Q.x0,Q.h,Q.z1-Q.z0])]);let D=.06;g(me,[[Se,(w-C)/2,T,ve-D*2,w-C,ye-D*2],[0,(w-C)/2,E+D,be-D*2,w-C,xe]]);let Ce=w-C-.012,O=.015;g(he,[[Se,Ce,q.z1-D+O,ve-D*2,.02,.02],...[-1,1].map(e=>[e*(be/2-D+O),Ce,E+D,.02,.02,xe]),...[-1,1].map(e=>[e*(Z.x0-.012),Z.h-.03,(Z.z0+Z.z1)/2,.02,.02,Z.z1-Z.z0])]);let we=i(new r(X.r,X.r,C,64)),Te=new n(we,i(Object.assign(pe.clone(),zn)));Te.position.set(X.x,w-C/2,X.z);let Ee=i(new r(X.r-D,X.r-D,w-C,64,1,!0)),k=new n(Ee,me);k.position.set(X.x,(w-C)/2,X.z);let De=i(new ge(X.r-D+O,.012,6,96));De.rotateX(Math.PI/2);let Oe=new n(De,he);Oe.position.set(X.x,Ce,X.z);let ke=i(new ge(X.r,.018,6,96));ke.rotateX(Math.PI/2);let Ae=new n(ke,_e);Ae.position.set(X.x,w,X.z),e.add(Te,k,Oe,Ae),g(me,[-1,1].map(e=>[e*(Z.x0+Z.x1)/2,Z.h/2,(Z.z0+Z.z1)/2,Z.x1-Z.x0,Z.h,Z.z1-Z.z0]));let A=J.z,j=J.t,je=[],Me=[[J.x0,-J.door.x-J.door.w/2],[-J.door.x+J.door.w/2,J.door.x-J.door.w/2],[J.door.x+J.door.w/2,J.x1]];for(let[e,t]of Me)je.push([(e+t)/2,w+J.h/2,A,t-e,J.h,j]);for(let e of[-J.door.x,J.door.x]){let t=J.h-J.door.h;je.push([e,w+J.door.h+t/2,A,J.door.w,t,j])}g(i(new h({color:1972772})),je);let Ne=i(new ne(J.x1-J.x0,J.h)),Pe=new n(Ne,i(new h({map:i(Un()),alphaTest:.5,...zn})));Pe.position.set(0,w+J.h/2,A+j/2+.004),e.add(Pe);let M=.06,Fe=[];for(let e of[-J.door.x,J.door.x]){let t=J.door.w,n=J.door.h;Fe.push([e-t/2-M/2,w+n/2,A,M,n,j+.04],[e+t/2+M/2,w+n/2,A,M,n,j+.04],[e,w+n+M/2,A,t+M*2,M,j+.04])}Fe.push([0,w+J.h+.02,A,J.x1-J.x0+.04,.04,j+.04]),g(_e,Fe),g(he,[[0,w+J.h+.07,A+j/2,J.x1-J.x0-.4,.03,.03]]);let Ie=i(new h({color:Fn})),Le=i(new h({color:Ln})),Re=i(new h({color:In})),ze=[],Be=[],Ve=[];for(let e of[-1,1]){let t=e<0?Math.PI/2:-Math.PI/2,n=-e;for(let r of Sn.z){let i=e*Sn.x;ze.push([i,.415,r,.5,.09,.48,t]),ze.push([i-n*.23,.78,r,.5,.56,.07,t,-.12]),Be.push([i,.355,r,.48,.04,.46,t]);for(let[e,a]of[[-.21,-.19],[.21,-.19],[-.21,.19],[.21,.19]])Be.push([i+n*a,.17,r+e,.03,.34,.03,t])}for(let r of Cn.z){let i=e*Cn.x,a=Z.h;Ve.push([i,a+.15,r,Cn.len,.3,.6,t]),ze.push([i,a+.36,r,Cn.len-.1,.12,.56,t]),ze.push([i-n*.3,a+.68,r,Cn.len,.52,.12,t,-.1])}}g(Ie,ze),g(Le,Be),g(Re,Ve);let N=5.4,He=[];for(let e of[-1,1])He.push([e*2.1,N,(q.z1+X.z)/2-.6,.12,.12,X.z-q.z1+2.2]);for(let e of[q.z1-.4,-3,2,X.z])He.push([0,N,e,4.4,.1,.1]);g(Le,He);let P=[];for(let e of[q.z1-.5,-4.5,-.5,3])P.push({x:0,z:e,from:e<-6?1:e<0?-1:1});P.push({x:0,z:X.z-.2,from:-1},{x:0,z:X.z-.2,from:1});let F=[],Ue=i(new r(.07,.75,1,24,1,!0));Ue.translate(0,-.5,0);let We=i(new v({color:16770767,map:i(Gn()),transparent:!0,opacity:.075,depthWrite:!1,blending:2,side:2,fog:!1})),I=new fe(Ue,We,P.length);t.push(I);let Ge=new f(0,1,0),Ke=new f;P.forEach((e,t)=>{let n=e.from*2.1,r=e.z-.3;F.push([n,5.24,r,.16,.24,.16]),Ke.set(e.x-n,w-5.15,e.z-r);let i=Ke.length();u.setFromUnitVectors(Ge,Ke.normalize().negate()),I.setMatrixAt(t,o.compose(m.set(n,5.15,r),u,ee.set(1,i,1)))}),I.instanceMatrix.needsUpdate=!0,I.computeBoundingSphere(),I.renderOrder=2,g(Le,F),e.add(I);let qe=i(Wn()),Je=i(new v({color:16773600,map:qe,transparent:!0,opacity:.16,depthWrite:!1,blending:2,fog:!1,...zn})),Ye=i(new ne(1,1));Ye.rotateX(-Math.PI/2);let L=[...new Set(P.map(e=>e.z))],R=new fe(Ye,Je,L.length);t.push(R),L.forEach((e,t)=>{let n=e>X.z-1?3:2.3;R.setMatrixAt(t,o.compose(m.set(0,w+.004,e),u.identity(),ee.set(n,1,n)))}),R.instanceMatrix.needsUpdate=!0,R.computeBoundingSphere(),R.renderOrder=1,e.add(R);let z=[];for(let e of[$.x0+.5,$.x1-.5])for(let t of[-9.5,-2.5,4.5,11.5])z.push([e,1.6,t,.08,3.2,.08]);g(i(new v({color:16177604})),z);let Xe=i(new v({color:16766664,transparent:!0,opacity:.8,depthWrite:!1,blending:2,...zn})),B=i(new l(.42,.5,48));B.rotateX(-Math.PI/2);let V=new n(B,Xe);V.position.set(wn.x,w+.006,wn.z);let Ze=i(new v({color:16763064,map:qe,transparent:!0,opacity:.35,depthWrite:!1,blending:2,...zn})),Qe=new n(Ye,Ze);Qe.scale.set(1.4,1,1.4),Qe.position.set(wn.x,w+.005,wn.z),e.add(V,Qe);let $e=0;return{group:e,frame(e){$e+=e;let t=.5+.5*Math.sin($e*2.2);Xe.opacity=.45+.4*t,Ze.opacity=.18+.2*t},dispose(){for(let e of t)e.dispose()}}}var Jn=`raid`,Yn=`runway`,Xn=[{id:ve,label:`いつもの部屋`,spawn:{x:0,z:-8,ry:Math.PI,yaw:Math.PI},ground:we,seats:Ne},{id:`chill`,label:`たそがれの島`,spawn:$e,ground:Qe,seats:Zt,look:Qt,mirror:Xt,build:qt,sound:pn},{id:Jn,label:`レイドの闘技場`,spawn:gn,ground:vn,seats:[],look:yn,build:xn},{id:Yn,label:`ランウェイ`,spawn:Tn,ground:An,seats:Dn(),look:jn,build:qn}];function Zn(e){return Xn.find(t=>t.id===e)??Xn[0]}var Qn=`space-world`;function $n(){try{return Zn(ye(localStorage.getItem(Qn))).id}catch{return ve}}function er(e){try{localStorage.setItem(Qn,e)}catch{}}var tr=`space-world-sound`;function nr(){try{return localStorage.getItem(tr)!==`off`}catch{return!0}}function rr(e){try{localStorage.setItem(tr,e?`on`:`off`)}catch{}}export{Jn as RAID_WORLD,Yn as RUNWAY_WORLD,Xn as WORLDS,Oe as a,E as c,k as i,Ce as l,$n as loadWorld,nr as loadWorldSound,ze as n,De as o,Ee as r,T as s,er as saveWorld,rr as saveWorldSound,A as t,Zn as worldOf};