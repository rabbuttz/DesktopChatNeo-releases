import{A as e,H as t,Ht as n,I as r,Kt as i,Lt as a,Mt as o,N as s,Ot as c,S as l,T as u,U as d,_ as f,_n as p,en as m,f as ee,ft as te,hn as ne,mn as h,mt as g,n as re,nt as _,p as ie,pn as ae,pt as oe,qt as v,u as se,un as ce,v as le,w as y,z as ue,zt as de}from"./three.module-OeGzIBbe.js";import{a as b,n as fe,p as pe,r as me}from"./index-DdnF9syk.js";var x={bound(e){e.x=w(e.x,-13.7,13.7),e.z=w(e.z,-13.7,13.7)},height:()=>0},S={walk:1.3,jog:2.6,run:5.4,sneak:1},C=8.6/17;function he(e,t){let n=(t-e)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n}function ge(e){return e===`jump`||e===`idle`||e===`crouch`?0:S[e]}function _e(e){return e===`crouch`||e===`sneak`}function w(e,t,n){return Math.min(n,Math.max(t,e))}function ve(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function T(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function E(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;i=i*i*(3-2*i),a=a*a*(3-2*a);let o=T(n,r),s=T(n+1,r),c=T(n,r+1),l=T(n+1,r+1);return o+(s-o)*i+(c-o)*a+(o-s-c+l)*i*a}function ye(e,t){return E(e,t)*.5+E(e*2.03+11.3,t*2.03+5.7)*.3+E(e*4.1+3.1,t*4.1+17.9)*.2}function D(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function O(e,t,n){return e+(t-e)*n}var k=0,A=-1.2,j=.12,M={r:10.9,w:[[.45,3,.6],[.3,5,2.1],[.2,2,4]]};function be(e){let t=M.r;for(let[n,r,i]of M.w)t+=n*Math.sin(r*e+i);return t}function N(e,t){let n=e-k,r=t-A;return be(Math.atan2(n,r))-Math.hypot(n,r)}var xe=.6,Se=.2,P={x:-4.6,z:-4.8,h:1.5,s:3},F={x:2.2,z:-.4},I={x:7.3,z:.2},L=[{x:F.x,z:F.z,r0:3,r1:4.5,h:.74},{x:I.x,z:I.z+1.4,r0:2.2,r1:3.6,h:.5}];function R(e,t){let n=N(e,t);if(n<=0)return Math.max(-1.5,j+n*Se);let r=j+.6*(1-Math.exp(-n/2.5)),i=e-P.x,a=t-P.z;r+=P.h*Math.exp(-(i*i+a*a)/(2*P.s*P.s))*D(.5,4,n),r+=(ye(e*.33+40,t*.33+9)-.5)*.16*D(1,4,n);for(let n of L)r=O(n.h,r,D(n.r0,n.r1,Math.hypot(e-n.x,t-n.z)));return r}var z={half:1.1,z0:8.6,z1:13.6,y:.66,endHalf:2.3,endZ:11.4,ramp:1.3};function Ce(e,t){let n=Math.abs(e);if(t>z.z1||n>(t>=z.endZ?z.endHalf:z.half))return-1/0;if(t>=z.z0)return z.y;let r=z.z0-z.ramp;return t<r?-1/0:O(R(e,r),z.y,(t-r)/z.ramp)}var B={bound(e){for(let t of He){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r);i>=t.r||(i<1e-4?e.z+=t.r:(e.x=t.x+n/i*t.r,e.z=t.z+r/i*t.r))}let t=.18;if(e.z>=z.z0-z.ramp&&e.z<=z.z1-t&&Math.abs(e.x)<=(e.z>=z.endZ+t?z.endHalf:z.half)-t)return;let n=e.x-k,r=e.z-A,i=Math.hypot(n,r),a=be(Math.atan2(n,r))+xe;if(i<=a)return;let o=k+n/i*a,s=A+r/i*a,c=Math.hypot(e.x-o,e.z-s);for(let[n,r]of[[z.half-t,z.z0],[z.endHalf-t,z.endZ+t]]){let i=Math.min(n,Math.max(-n,e.x)),a=Math.min(z.z1-t,Math.max(r,e.z)),l=Math.hypot(e.x-i,e.z-a);l<c&&(c=l,o=i,s=a)}e.x=o,e.z=s},height(e,t){return Math.max(0,R(e,t),Ce(e,t))}},we={x:0,z:11.6,ry:Math.PI,yaw:Math.PI},Te=new ae(-.42,-.91).normalize(),V=new h(Te.x,.14,Te.y).normalize(),Ee=new h(.3,.31,.9).normalize(),H=[.1,.118,.25],U=[.04,.034,.052],W=[.46,.22,.13],De=[.08,.1,.16],Oe=[1,.6,.27],ke=[1,.42,.1];function G(e){return e<.5?e:.5+(1-Math.exp(-(e-.5)*2))*.5}function Ae(e,t,n,r){let i=n.y*.5+.5,a=O(U[0],H[0],i),o=O(U[1],H[1],i),s=O(U[2],H[2],i),c=Math.max(0,n.x*V.x+n.y*V.y+n.z*V.z);a+=W[0]*c,o+=W[1]*c,s+=W[2]*c;let l=Math.max(0,n.x*Ee.x+n.y*Ee.y+n.z*Ee.z);a+=De[0]*l,o+=De[1]*l,s+=De[2]*l;for(let r of e){let e=r.x-t.x,i=r.y-t.y,c=r.z-t.z,l=e*e+i*i+c*c,u=l/(r.range*r.range);if(u>=1)continue;let d=Math.sqrt(l)||1e-4,f=Math.max(0,(n.x*e+n.y*i+n.z*c)/d*.75+.25),p=r.i*f*(1-u)*(1-u)/(1+l*r.k);a+=r.c[0]*p,o+=r.c[1]*p,s+=r.c[2]*p}r[0]=a,r[1]=o,r[2]=s}var je=class{lamps;pos=[];col=[];sway=[];index=[];v=new h;n=new h;local=new h;localN=new h;nm=new te;light=[0,0,0];tint=[0,0,0];constructor(e){this.lamps=e}get count(){return this.pos.length/3}corner(e,t,n,r,i,a,o=0){return this.pos.push(e,t,n),this.col.push(G(r),G(i),G(a)),this.sway.push(o),this.count-1}lit(e,t,n,r=0,i=1){return Ae(this.lamps,e,t,this.light),this.corner(e.x,e.y,e.z,n[0]*this.light[0]*i,n[1]*this.light[1]*i,n[2]*this.light[2]*i,r)}tri(e,t,n){this.index.push(e,t,n)}add(e,t,n){let r=e.getAttribute(`position`),i=e.getAttribute(`normal`),a=this.count;this.nm.getNormalMatrix(t);let{v:o,n:s,local:c,localN:l,tint:u}=this;for(let e=0;e<r.count;e++){c.fromBufferAttribute(r,e),l.fromBufferAttribute(i,e),n.warp?.(c),o.copy(c).applyMatrix4(t),s.copy(l).applyMatrix3(this.nm).normalize(),typeof n.color==`function`?n.color(u,o,s,c,l):(u[0]=n.color[0],u[1]=n.color[1],u[2]=n.color[2]);let a=typeof n.sway==`function`?n.sway(o,c):n.sway??0;n.glow?this.corner(o.x,o.y,o.z,u[0]*n.glow,u[1]*n.glow,u[2]*n.glow,a):this.lit(o,s,u,a,n.shadow?.(o)??1)}let d=e.getIndex();if(d)for(let e=0;e<d.count;e++)this.index.push(a+d.getX(e));else for(let e=0;e<r.count;e++)this.index.push(a+e)}geometry(){let e=new ee;return e.setAttribute(`position`,new s(this.pos,3)),e.setAttribute(`color`,new s(this.col,3)),e.setAttribute(`sway`,new s(this.sway,1)),e.setIndex(this.index),e.computeBoundingSphere(),e}},Me=[[[0,7.6],[.5,5.6],[1.3,3.9],[1.9,2.4]],[[-.6,-1.3],[-2.2,-2.6],[-3.4,-3.7]],[[5,.6],[6.2,1.5],[7.2,2.1]]];function Ne(e,t){let n=1/0;for(let r of Me)for(let i=0;i+1<r.length;i++){let[a,o]=r[i],[s,c]=r[i+1],l=s-a,u=c-o,d=Math.min(1,Math.max(0,((e-a)*l+(t-o)*u)/(l*l+u*u)));n=Math.min(n,Math.hypot(e-a-l*d,t-o-u*d))}return n}var Pe=[[2.4,-10.1,5.6,`fir`],[4.7,-9.2,7,`fir`],[6.6,-7.9,5.2,`fir`],[8.3,-5.6,6.2,`fir`],[-8.7,-1.9,6.4,`fir`],[-9.3,.9,5,`fir`],[-9,-7,5.8,`fir`],[-7.4,3.9,4.2,`round`],[-5,6.4,3.6,`round`],[4.9,6.5,3.9,`round`],[9.4,-2.6,4.4,`round`]],Fe=[[-1.3,7.7],[2.1,5.3],[.3,3.4],[-2.9,-1.4],[9.1,2.9],[-1.6,-9.6]],Ie=[[-.9,1.9],[5.1,1.6],[5,-2.7],[1.3,-3.9]],Le=[...[.95,3.2,5.25].map(e=>[F.x+Math.sin(e)*2.05,F.z+Math.cos(e)*2.05,e,1.9]),[-.4,-9.4,Math.atan2(.42,.91),1.7]],Re={x:F.x-2.9,z:F.z+1.5},ze=[[-6.6,7,.55],[-7.3,6.4,.3],[6.9,6.6,.5],[7.6,6,.28],[10.2,-1.2,.45],[-10.4,-3.2,.6],[-10,-4.1,.3],[-2.6,-10.9,.5],[5.6,-10.3,.42],[-6.4,-2.9,.4],[4.8,-3.9,.36],[-3.4,9.4,.4],[3.3,9.3,.34],[-.2,-6.6,.3],[-8.2,-5.6,.45],[9.6,4.6,.38]],Be=2.4,Ve=1.52,He=[{x:P.x,z:P.z,r:.95},{x:F.x,z:F.z,r:.85},{x:Re.x,z:Re.z,r:.45},...Pe.map(([e,t])=>({x:e,z:t,r:.4})),...Fe.map(([e,t])=>({x:e,z:t,r:.22})),...Ie.map(([e,t])=>({x:e,z:t,r:.2})),...Le.flatMap(([e,t,n,r])=>[-.3,0,.3].map(i=>({x:e+Math.cos(n)*r*i,z:t-Math.sin(n)*r*i,r:.36}))),...[-2,-1,0,1,2].map(e=>({x:I.x+e*.9,z:I.z-.15,r:.5})),...ze.filter(([,,e])=>e>=.4).map(([e,t,n])=>({x:e,z:t,r:n*.95}))],Ue=`0.99955`,We=`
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
`,Ge=`
uniform vec2 uSunH;
vec2 glowOf(vec2 h) {
  float s = dot(h, uSunH) * 0.5 + 0.5;
  return vec2(s * s, pow(s, 7.0));
}
vec3 horizonOf(vec2 glow) {
  return mix(mix(vec3(0.115, 0.10, 0.20), vec3(0.80, 0.27, 0.19), glow.x), vec3(1.0, 0.58, 0.21), glow.y);
}
`,Ke=2048,qe=512,Je=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
}
`,Ye=`
varying vec2 vUv;
uniform vec3 uMoon;
${We}
${Ge}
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
`,Xe=`
uniform sampler2D uSky;
uniform sampler2D uHills;
uniform vec3 uMoon;
uniform float uTime;
${We}
${Ge}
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
`,Ze=`
varying vec3 vDir;
void main() {
  vDir = position;
  // only which way the camera looks: the sky is never nearer or farther
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}
`,Qe=`
varying vec3 vDir;
${Xe}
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
  float disc = smoothstep(${Ue} - edge, ${Ue} + edge, md) * (0.35 + 0.65 * clear);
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
`,$e=6,et=`
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,tt=`
varying vec3 vW;
uniform vec2 uMiddle;
uniform vec4 uLamps[${$e}];
${Xe}
float shoreR(float t) {
  return ${M.r.toFixed(3)}${M.w.map(([e,t,n])=>` + ${e.toFixed(3)} * sin(${t.toFixed(1)} * t + ${n.toFixed(3)})`).join(``)};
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
  for (int i = 0; i < ${$e}; i++) {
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
`,nt=`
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
`,rt=`
varying vec3 vCol;
#include <common>
#include <fog_pars_fragment>
void main() {
  gl_FragColor = vec4(vCol, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`,K={glow:0,firefly:1,spark:2,petal:3},it=`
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
`,at=`
varying vec2 vUv;
varying vec4 vCol;
void main() {
  float r2 = dot(vUv, vUv);
  float g = exp(-r2 * 5.0) * 0.55 + exp(-r2 * 38.0) * 0.6;
  g *= 1.0 - smoothstep(0.7, 1.0, r2);
  gl_FragColor = vec4(vCol.rgb, g * vCol.a);
}
`,ot=`
uniform vec3 uAt;
uniform vec2 uSize;
varying vec2 vUv;
void main() {
  vec3 right = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
  vec3 w = uAt + right * position.x * uSize.x + vec3(0.0, (position.y + 0.5) * uSize.y, 0.0);
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}
`,st=`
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
`,ct=new h(0,1,0);function q(t,n,r,i=0,o=1,s=o,c=o,l=0,u=0){return new oe().compose(new h(t,n,r),new a().setFromEuler(new e(l,i,u,`YXZ`)),new h(o,s,c))}function J(e,t,n,r,i,o,s=7){let c=n.clone().sub(t),l=c.length(),u=new oe().compose(t.clone().add(n).multiplyScalar(.5),new a().setFromUnitVectors(ct,c.divideScalar(l)),new h(1,l,1));e.add(new y(i,r,1,s,1),u,o)}var Y=(e,t,n)=>new h(e,t,n);function X(e,t){return{color:(n,r,i,a,o)=>{let s=Math.abs(o.y)>.9?t:e;n[0]=s[0],n[1]=s[1],n[2]=s[2]}}}var Z=[.105,.07,.05],lt=[.27,.19,.125],Q=[.14,.095,.065],$=[.3,.285,.27];function ut(e){let n=ve(68),i=[],a=[],u=(e,t,n,r=4.2,o=1.5)=>{i.push({x:e,y:t,z:n,c:Oe,i:r,k:.9,range:9.5}),a.push({x:e,y:t,z:n,size:o,kind:K.glow,w:.12,c:[1,.56,.22]})},p=R(F.x,F.z);i.push({x:F.x,y:p+.55,z:F.z,c:ke,i:5.5,k:.55,range:11}),a.push({x:F.x,y:p+.5,z:F.z,size:3.2,kind:K.glow,w:.3,c:[1,.4,.1]});for(let e=0;e<14;e++)a.push({x:F.x,y:p+.3,z:F.z,size:.07+n()*.05,kind:K.spark,w:0,c:[1,.55,.15]});let te=Fe.map(([e,t])=>{let n=R(e,t);return{x:e,z:t,y:n,top:n+2.25}});for(let e of te)u(e.x+.34,e.top-.32,e.z);let _=[[-z.endHalf+.12,z.z1-.12,1.75],[z.endHalf-.12,z.z1-.12,1.75],[-z.half+.06,9.3,1.55],[z.half-.06,10.7,1.55]];for(let[e,t,n]of _)u(e,z.y+n+.1,t,3.4,1.3);let ie=R(P.x,P.z),oe=[.5,2.6,4.6].map(e=>({x:P.x+Math.sin(e)*2,y:ie+2.7,z:P.z+Math.cos(e)*2}));for(let e of oe)u(e.x,e.y,e.z,4,1.5);let le=Ie.map(([e,t])=>({x:e,z:t,y:R(e,t),top:R(e,t)+3.1})),de=(e,t,n)=>Y(P.x+Math.sin(e)*n,ie+t,P.z+Math.cos(e)*n),b=le.map(e=>Y(e.x,e.top-.05,e.z)),fe=[[de(.9,3.9,1.6),b[0]],[b[0],b[1]],[b[1],b[2]],[b[2],b[3]],[b[3],de(1.75,4,1.7)],[b[0],b[2]]],pe=(e,t,n)=>{let r=e.clone().lerp(t,n);return r.y-=e.distanceTo(t)*.11*4*n*(1-n),r},me=[];for(let[e,t]of fe){let n=Math.max(3,Math.round(e.distanceTo(t)/.5));for(let r=1;r<n;r++)me.push(pe(e,t,r/n))}me.forEach((e,t)=>{a.push({x:e.x,y:e.y-.05,z:e.z,size:.34,kind:K.glow,w:.05,c:[1,.68,.36]}),t%3==0&&i.push({x:e.x,y:e.y-.05,z:e.z,c:Oe,i:1.5,k:.8,range:6.5})});let x=Re;u(x.x,R(x.x,x.z)+.62,x.z,2.2,.9);let S=new je(i),C=new je(i),he=(e,t,n)=>{let r=N(t,n),i=ye(t*.9,n*.9),a=E(t*.23+7,n*.23+3),o=D(.5,-.3,r),s=[O(.4,.2,o)+i*.06,O(.34,.17,o)+i*.05,O(.24,.13,o)+i*.03],c=[O(.085,.17,a)+i*.04,O(.23,.29,a)+i*.07,O(.085,.07,a)+i*.02],l=[.23+i*.06,.17+i*.05,.11+i*.03],u=D(.9,2.3,r+(i-.5)*1.2),d=Math.hypot(t-F.x,n-F.z),f=1-D(.3,.85,Ne(t,n)+(i-.5)*.35);f=Math.max(f,1-D(3,3.7,d+(i-.5)*.5),1-D(.4,1.3,Math.hypot(t-I.x,n-I.z-1.6)-1));for(let t=0;t<3;t++)e[t]=O(O(s[t],c[t],u),l[t],f*u);let p=1-D(.3,.75,d);for(let t=0;t<3;t++)e[t]*=1-p*.75;return{grass:u*(1-f)}},ge=[{x:P.x,z:P.z,r:5.2,k:.3}];for(let[e,t,n,r]of Pe)ge.push({x:e,z:t,r:r===`fir`?n*.3:n*.42,k:.38});let _e=e=>{let t=1;for(let n of ge)t*=1-n.k*(1-D(n.r*.35,n.r,Math.hypot(e.x-n.x,e.z-n.z)));return t};{let e=.4,t=new Int32Array(6889).fill(-1),n=new h,r=new h,i=[0,0,0];for(let a=0;a<=82;a++)for(let o=0;o<=82;o++){let s=(o-41)*e+k,c=(a-41)*e+A;if(N(s,c)<-1.7)continue;let l=.15;n.set(s,R(s,c),c),r.set(R(s-l,c)-R(s+l,c),2*l,R(s,c-l)-R(s,c+l)).normalize(),he(i,s,c),t[a*83+o]=S.lit(n,r,i,0,_e(n))}for(let e=0;e<82;e++)for(let n=0;n<82;n++){let r=t[e*83+n],i=t[e*83+n+1],a=t[(e+1)*83+n],o=t[(e+1)*83+n+1];r<0||i<0||a<0||o<0||(S.tri(r,a,i),S.tri(i,a,o))}}let w=new ue(1,1),T=new ue(1,2),M=(e,t,r,i=.35,a=1)=>{let o=n()*100,s=new ue(1,1),c=s.getAttribute(`position`),l=new h;for(let e=0;e<c.count;e++)l.fromBufferAttribute(c,e),l.multiplyScalar(.72+.5*E(l.x*1.7+o,l.y*1.7+l.z*1.3+o)),c.setXYZ(e,l.x,l.y,l.z);s.computeVertexNormals();let u=.8+n()*.4;S.add(s,q(e,R(e,t)+r*(.6-i),t,n()*6.3,r*(.9+n()*.5),r*.62,r),{color:[$[0]*u*a,$[1]*u*a,$[2]*u*a*1.04]})};{let e=new y(1,1.08,1,7,1);for(let[t,r]of[[1.25,7],[1.85,10],[2.45,13],[3.05,16]])for(let i=0;i<r;i++){let a=i/r*Math.PI*2+t*1.7+(n()-.5)*.15,o=F.x+Math.sin(a)*(t+(n()-.5)*.1),s=F.z+Math.cos(a)*(t+(n()-.5)*.1),c=.5+n()*.25,l=.25+n()*.07;S.add(e,q(o,R(o,s)+.012,s,n()*6.3,l*(1+n()*.25),.06,l),{color:[$[0]*c,$[1]*c,$[2]*c]})}let t=Me[0];for(let r=0;r+1<t.length;r++)for(let i=.1;i<1;i+=.36){let a=O(t[r][0],t[r+1][0],i)+(n()-.5)*.2,o=O(t[r][1],t[r+1][1],i)+(n()-.5)*.1,s=.5+n()*.22;S.add(e,q(a,R(a,o)+.01,o,n()*6.3,.34+n()*.08,.06,.27+n()*.06),{color:[$[0]*s,$[1]*s,$[2]*s]})}for(let e=0;e<9;e++){let t=e/9*Math.PI*2;M(F.x+Math.sin(t)*.6,F.z+Math.cos(t)*.6,.17+n()*.05,.2,.8)}for(let e=0;e<5;e++){let t=e/5*Math.PI*2+.4;J(S,Y(F.x+Math.sin(t)*.36,p+.03,F.z+Math.cos(t)*.36),Y(F.x-Math.sin(t)*.05,p+.46,F.z-Math.cos(t)*.05),.07,.055,X([.05,.035,.03],[.35,.16,.06]),6)}for(let e=0;e<9;e++){let e=n()*6.3,t=n()*.3;S.add(w,q(F.x+Math.sin(e)*t,p+.05,F.z+Math.cos(e)*t,n()*6,.07+n()*.05,.04),{color:[1,.36+n()*.2,.06],glow:1})}for(let[e,t,n]of ze)M(e,t,n)}{let e=new se(1,1,1),t=(t,r,i,a,o=0)=>{let s=.8+n()*.4;S.add(e,q(t+(n()-.5)*.03,r-.025,i,(n()-.5)*.012,a+(n()-.5)*.06,.05,.215,o),{color:[lt[0]*s,lt[1]*s,lt[2]*s]})},r=z.z0-z.ramp,i=R(0,r),a=-Math.atan2(z.y-i,z.ramp);for(let e=r+.12;e<z.z0;e+=.235)t(0,O(i,z.y,(e-r)/z.ramp)+.005,e,z.half*2,a);for(let e=z.z0+.12;e<z.z1;e+=.235)t(0,z.y,e,(e>z.endZ?z.endHalf:z.half)*2);for(let t of[-z.half+.2,z.half-.2])S.add(e,q(t,z.y-.12,(z.z0+z.z1)/2,0,.1,.14,z.z1-z.z0),{color:Q});for(let t of[z.endZ+.15,z.z1-.2])S.add(e,q(0,z.y-.12,t,0,z.endHalf*2-.2,.14,.1),{color:Q});let o=[];for(let e=z.z0+.4;e<z.endZ;e+=1.45)o.push([-z.half+.06,e],[z.half-.06,e]);for(let e of[-z.endHalf+.12,0,z.endHalf-.12])o.push([e,z.z1-.12]);o.push([-z.endHalf+.12,z.endZ+.12],[z.endHalf-.12,z.endZ+.12]);for(let[e,t]of o){let n=_.find(n=>Math.abs(n[0]-e)<.3&&Math.abs(n[1]-t)<.5);J(S,Y(e,-1.2,t),Y(e,z.y+(n?n[2]:.16),t),.085,.07,X(Q,[.3,.22,.14]))}}let be=new y(.115,.095,.27,6,2),xe=new y(.05,.14,.06,6,1),Se={color:(e,t,n,r)=>{let i=1-Math.min(1,Math.abs(r.y)/.135);e[0]=1,e[1]=O(.42,.86,i),e[2]=O(.12,.56,i)},glow:1.3},L=(e,t,n,r=1)=>{S.add(be,q(e,t,n,0,r),Se),S.add(xe,q(e,t+.165*r,n,0,r),{color:Q}),S.add(xe,q(e,t-.155*r,n,0,r*.7,r*.6,r*.7,Math.PI),{color:Q})};for(let e of te)J(S,Y(e.x,e.y-.2,e.z),Y(e.x,e.top,e.z),.065,.05,X(Q,[.3,.22,.14])),J(S,Y(e.x-.08,e.top-.1,e.z),Y(e.x+.42,e.top-.02,e.z),.03,.025,{color:Q},5),J(S,Y(e.x+.34,e.top-.03,e.z),Y(e.x+.34,e.top-.16,e.z),.008,.008,{color:Q},4),L(e.x+.34,e.top-.32,e.z);for(let[e,t,n]of _)L(e,z.y+n+.1,t,.9);for(let e of oe)J(S,Y(e.x,e.y+.17,e.z),Y(e.x,e.y+1.35,e.z),.008,.008,{color:Q},4),L(e.x,e.y,e.z,1.1);for(let e of le)J(S,Y(e.x,e.y-.2,e.z),Y(e.x,e.top,e.z),.06,.04,X(Q,[.3,.22,.14]));{let e=new c(.035,0);for(let[e,t]of fe){let n=Math.max(3,Math.round(e.distanceTo(t)/.5));for(let r=0;r<n;r++)J(S,pe(e,t,r/n),pe(e,t,(r+1)/n),.007,.007,{color:[.03,.03,.035],glow:1},3)}for(let t of me)S.add(e,q(t.x,t.y-.05,t.z),{color:[1,.8,.5],glow:1.3})}{let e=new y(.19,.2,1,9,1),t=new m(1,12,8),r=[[.5,.14,.09],[.55,.36,.07],[.07,.25,.27],[.62,.55,.45]],i=0;for(let[a,o,s,c]of Le){let l=R(a,o),u=Y(Math.cos(s),0,-Math.sin(s));S.add(e,q(a,l+.36,o,s,1,c,1,0,Math.PI/2),X(Z,[.42,.3,.17]));for(let t of[-1,1]){let r=a+u.x*t*c*.32,i=o+u.z*t*c*.32;S.add(e,q(r,l+.08,i,n()*3,.85,.24,.85),X(Z,[.42,.3,.17]))}let d=r[i++%r.length],f=a+u.x*(n()-.5)*c*.5,p=o+u.z*(n()-.5)*c*.5;S.add(t,q(f,l+.58,p,n()*3,.24,.07,.24),{color:d})}let a=R(x.x,x.z);S.add(e,q(x.x,a+.2,x.z,.4,1.7,.44,1.7),X(Z,[.42,.3,.17])),L(x.x,a+.62,x.z,.8),S.add(t,q(-.8,z.y+.06,z.z1-.7,.3,.27,.07,.27),{color:r[2]}),S.add(t,q(.5,z.y+.06,z.z1-.6,1.1,.27,.07,.27),{color:r[0]})}{let e=new se(1,1,1),t=R(I.x,I.z)+Ve;S.add(e,q(I.x,t,I.z,0,3.84,2.6399999999999997,.1),{color:[.2,.135,.09]});for(let e of[-1,1]){let n=I.x+e*1.82;J(S,Y(n,R(n,I.z)-.2,I.z-.02),Y(n,t+Be/2+.3,I.z-.02),.07,.06,X(Q,[.3,.22,.14])),J(S,Y(n,R(n,I.z-.9)-.1,I.z-.9),Y(n,t+.3,I.z-.05),.05,.04,{color:Q},5)}}let B=(e,t,r,i,a,o,s,c,l)=>{let u=n()*50,d=c[Math.floor(n()*c.length)];e.add(t,q(r,i,a,n()*6.3,o,o*s,o),{warp:e=>void e.multiplyScalar(.8+.42*E(e.x*2.1+u,e.y*2.1+e.z*1.7+u)),color:(e,t,n)=>{let r=(.7+.3*n.y)*(.85+.3*E(t.x*1.1+u,t.z*1.1+t.y*.7));e[0]=d[0]*r,e[1]=d[1]*r,e[2]=d[2]*r},sway:l})},we=[];{let e=[[.8,.42,.52],[.88,.56,.62],[.72,.36,.5],[.92,.7,.72]],t=Y(P.x,ie-.2,P.z),r={color:(e,t)=>{let n=.75+.5*E(Math.atan2(t.x-P.x,t.z-P.z)*4,t.y*.5);e[0]=Z[0]*n*1.15,e[1]=Z[1]*n,e[2]=Z[2]*n}};J(S,t,t.clone().add(Y(0,.7,0)),.82,.56,r,12),J(S,t.clone().add(Y(0,.6,0)),t.clone().add(Y(.12,1.9,.05)),.57,.46,r,12);let i=t.clone().add(Y(.1,3.1,-.05));J(S,t.clone().add(Y(.12,1.85,.05)),i,.46,.38,r,12);for(let t=0;t<7;t++){let a=t/7*Math.PI*2+.35+(n()-.5)*.3,o=2.6+n()*1,s=i.clone().add(Y(Math.sin(a)*o*.5,.9+n()*.3,Math.cos(a)*o*.5)),c=i.clone().add(Y(Math.sin(a)*o,1.5+n()*.9,Math.cos(a)*o));J(S,i.clone().add(Y(0,-.3,0)),s,.22,.14,r,7),J(S,s,c,.14,.05,r,6);let l=s.clone().add(Y(Math.sin(a+1.1)*.9,.9,Math.cos(a+1.1)*.9));J(S,s,l,.07,.03,r,5);for(let t=0;t<6;t++){let r=n()*Math.PI*2,i=t===0?0:.7+n()*.9;B(C,T,c.x+Math.sin(r)*i,c.y+.25+(n()-.35)*1.1,c.z+Math.cos(r)*i,.85+n()*.55,.78,e,.8)}B(C,T,l.x,l.y+.3,l.z,.9+n()*.3,.78,e,.8),B(C,w,O(s.x,c.x,.5),O(s.y,c.y,.5)+.45,O(s.z,c.z,.5),.7+n()*.3,.75,e,.8),we.push(c)}for(let[t,n,r,a]of[[0,3.3,0,1.6],[1.1,2.7,.8,1.4],[-1,2.8,-.7,1.4],[.2,2.5,-1.3,1.2],[-.5,2.4,1.2,1.2]])B(C,T,i.x+t,i.y+n,i.z+r,a,.75,e,.8)}for(let e=0;e<46;e++){let t=we[e%we.length],r=t.x+(n()-.5)*3.4,i=t.z+(n()-.5)*3.4,o=t.y-.4+n()*.8;a.push({x:r,y:o,z:i,size:.05+n()*.03,kind:K.petal,w:Math.max(1,o-R(r,i)-.15),c:[1,.62,.7]})}{let e=new l(1,1,9,1),t=[[.03,.085,.07],[.04,.1,.075],[.025,.075,.07]],r=[[.07,.19,.07],[.1,.22,.06],[.055,.16,.075]];for(let[i,a,o,s]of Pe){let c=R(i,a)-.15;if(s===`fir`){J(S,Y(i,c,a),Y(i,c+o*.5,a),.17,.09,X(Z,Z),6);let r=t[Math.floor(n()*t.length)];for(let t=0;t<5;t++){let s=t/4,l=O(o*.27,o*.085,s),u=O(o*.34,o*.26,s),d=c+o*O(.2,.74,s)+u/2,f=n()*9;C.add(e,q(i+(n()-.5)*.08,d,a+(n()-.5)*.08,n()*6.3,l,u,l,(n()-.5)*.06),{color:(e,t,n)=>{let i=(.7+.3*n.y)*(.8+.4*E(t.x*3+f,t.y*3+t.z*2));e[0]=r[0]*i,e[1]=r[1]*i,e[2]=r[2]*i},warp:e=>{e.y<0&&e.multiplyScalar(1+(E(Math.atan2(e.x,e.z)*2.2+f,f)-.5)*.35)},sway:e=>(e.y-c)/o*.5})}}else{J(S,Y(i,c,a),Y(i+.08,c+o*.55,a),.15,.09,X([.2,.18,.16],Z),6);let e=c+o*.7;B(C,T,i,e,a,o*.3,.85,r,.6);for(let t=0;t<4;t++){let s=t/4*Math.PI*2+n();B(C,w,i+Math.sin(s)*o*.2,e+(n()-.6)*o*.2,a+Math.cos(s)*o*.2,o*(.18+n()*.06),.8,r,.6)}}}for(let[e,t,i]of[[-6,7.4,.6],[6.3,7.1,.55],[-9.6,-2.6,.7],[9,4,.6],[-2,-10.2,.6],[6,-9.6,.65],[-7.2,-6.6,.7],[-5.9,-2.2,.5],[8.6,-4,.6],[-3,8.6,.5],[3.9,8.4,.5],[9.6,.4,.5]]){let a=R(e,t);B(C,w,e,a+i*.45,t,i,.7,r,.3),B(C,w,e+i*.7,a+i*.3,t+(n()-.5)*i,i*.65,.7,r,.3)}}{let e=new h,t=[0,0,0],r=[0,0,0],a=new h(0,1,0),o=(e,t,n,r,i,a,o,s,c)=>{let l=Math.cos(a)*i,u=Math.sin(a)*i,d=C.corner(e-l,t,n-u,s[0],s[1],s[2],0),f=C.corner(e+l,t,n+u,s[0],s[1],s[2],0),p=C.corner(e-Math.sin(a)*o,t+r,n+Math.cos(a)*o,c[0],c[1],c[2],r*1.6);C.tri(d,f,p)},s=0;for(let c=0;c<6e4&&s<7e3;c++){let c=k+(n()-.5)*26,l=A+(n()-.5)*26;if(N(c,l)<1.1||Ce(c,l)>-1)continue;let{grass:u}=he(r,c,l);if(u<.55||n()>u)continue;let d=R(c,l);e.set(c,d,l),Ae(i,e,a,t);let f=_e(e),p=E(c*.5+20,l*.5+31),m=[r[0]*t[0]*f*.8,r[1]*t[1]*f*.8,r[2]*t[2]*f*.8],ee=[(r[0]*1.5+.03)*t[0]*f,(r[1]*1.45+.03)*t[1]*f,r[2]*1.2*t[2]*f];for(let e=0;e<3;e++){let e=(.12+n()*.16)*(.7+p*1.3);o(c+(n()-.5)*.16,d-.01,l+(n()-.5)*.16,e,.022+n()*.014,n()*Math.PI,(n()-.5)*e*.7,m,ee)}if(s++,p>.56&&n()<.07){let e=n()<.5?[.95,.92,.8]:n()<.5?[.95,.8,.4]:[.75,.66,.95],r=d+.2+n()*.14,i=1.25,a=.018+n()*.012,o=e[0]*(t[0]*i+.05),s=e[1]*(t[1]*i+.05),u=e[2]*(t[2]*i+.05),f=[C.corner(c-a,r,l,o,s,u,.3),C.corner(c,r+a*.5,l-a,o,s,u,.3),C.corner(c+a,r,l,o,s,u,.3),C.corner(c,r+a*.5,l+a,o,s,u,.3)];C.tri(f[0],f[1],f[2]),C.tri(f[0],f[2],f[3])}}let c=new y(.022,.022,.16,5,1),l=(r,s)=>{let l=Math.max(R(r,s),-.13);e.set(r,.62,s),Ae(i,e,a,t);let u=.9+n()*.7,d=[.06*t[0],.09*t[1],.04*t[2]],f=[.16*t[0],.2*t[1],.07*t[2]],p=(n()-.5)*.3,m=n()*Math.PI;o(r,l,s,u,.014,m,p,d,f),o(r+.04,l,s+.03,u*.8,.016,m+1.3,-p,d,f),n()<.55&&C.add(c,q(r-Math.sin(m)*p*.93,l+u*.93,s+Math.cos(m)*p*.93),{color:[.2,.11,.06],sway:u*1.5})};for(let[e,t,r,i]of[[-3.3,9.6,26,1.5],[3.4,9.5,22,1.4],[-10.6,.6,20,1.5],[9.9,-4.4,16,1.2],[3.6,-11.4,14,1.2]])for(let a=0;a<r;a++){let r=e+(n()-.5)*i*2,a=t+(n()-.5)*i*2,o=N(r,a);o>.5||o<-1.3||Ce(r,a)>-1||l(r,a)}}for(let e=0;e<70;e++){let e=n()*Math.PI*2,t=3+n()*8,r=k+Math.sin(e)*t,i=A+Math.cos(e)*t;N(r,i)<-.5||Math.hypot(r-F.x,i-F.z)<3||a.push({x:r,y:Math.max(R(r,i),j)+.5+n()*1.4,z:i,size:.13+n()*.07,kind:K.firefly,w:0,c:[.75,1,.35]})}let V=new je(i),H={x:-3.45,z:12.3};{let e=new ee,t=[],n=[];for(let e=0;e<=14;e++){let r=e/14*2-1,i=r>0?.6*(1-r**2.2)**.7:.6*(1-.3*r*r),a=.3+.06*r*r+.14*Math.max(0,r)**2;for(let o=0;o<=8;o++){let s=o/8*2-1;if(t.push(s*i,a-.4*(1-Math.abs(s)**2.4)*(1-.45*Math.max(0,r)**3),r*1.55),e<14&&o<8){let t=e*9+o;n.push(t,t+1,t+8+1,t+1,t+8+2,t+8+1)}}}e.setAttribute(`position`,new s(t,3)),e.setIndex(n),e.computeVertexNormals();let r=q(H.x,.06,H.z,.12),i=e=>({color:e});V.add(e,r,i((e,t,n,r)=>{let i=r.y>.16;e[0]=i?.36:.5,e[1]=i?.07:.46,e[2]=i?.06:.38}));let a=new se(1,1,1);for(let e of[-.55,.35])V.add(a,r.clone().multiply(q(0,.22,e,0,1.05,.035,.2)),i(lt));V.add(a,r.clone().multiply(q(0,.2,-1.53,0,.82,.3,.04)),i([.36,.07,.06]))}let U={value:0},W=new r,De=[],G=e=>(De.push(e),e),He=()=>({...ce.clone(re.fog),uTime:U}),Ue=G(new v({vertexShader:nt,fragmentShader:rt,uniforms:He(),vertexColors:!0,fog:!0})),We=G(new v({vertexShader:nt,fragmentShader:rt,uniforms:He(),vertexColors:!0,fog:!0,side:2})),Ge=new g(G(S.geometry()),Ue),Ke=new g(G(C.geometry()),We);Ke.geometry.boundingSphere.radius+=.5;let qe=G(V.geometry());qe.translate(-H.x,-.12,-H.z);let Je=new g(qe,We);Je.position.set(H.x,j,H.z),W.add(Ge,Ke,Je);let Ye=G(dt(e)),Xe={uSunH:{value:Te},uMoon:{value:Ee},uTime:U,uSky:{value:Ye.texture},uHills:{value:G(ft())}},ct=new g(G(new se(2,2,2)),G(new v({vertexShader:Ze,fragmentShader:Qe,uniforms:Xe,side:1,depthTest:!1,depthWrite:!1})));ct.frustumCulled=!1,ct.renderOrder=-1e3,W.add(ct);let ut=i.filter(e=>e.c===Oe&&e.i>3).map(e=>({l:e,d:-N(e.x,e.z)})).sort((e,t)=>t.d-e.d).slice(0,$e).map(({l:e})=>new ne(e.x,e.y,e.z,.8));for(;ut.length<$e;)ut.push(new ne(0,-100,0,0));let pt=G(new f(192,72));pt.rotateX(-Math.PI/2);let mt=new g(pt,G(new v({vertexShader:et,fragmentShader:tt,uniforms:{...Xe,uMiddle:{value:new ae(k,A)},uLamps:{value:ut}}})));mt.position.y=j,W.add(mt);{let e=new o(1,1),r=G(new d);r.setIndex(e.getIndex()),r.setAttribute(`position`,e.getAttribute(`position`));let i=new Float32Array(a.length*3),s=new Float32Array(a.length*4),c=new Float32Array(a.length*3);a.forEach((e,t)=>{i.set([e.x,e.y,e.z],t*3),s.set([e.size,n(),e.kind,e.w],t*4),c.set(e.c,t*3)}),r.setAttribute(`iPos`,new t(i,3)),r.setAttribute(`iPar`,new t(s,4)),r.setAttribute(`iCol`,new t(c,3)),r.instanceCount=a.length;let l=G(new v({vertexShader:it,fragmentShader:at,uniforms:{uTime:U},transparent:!0,depthWrite:!1,blending:2})),u=new g(r,l);u.frustumCulled=!1,u.renderOrder=2,W.add(u);let f=new g(G(new o(1,1)),G(new v({vertexShader:ot,fragmentShader:st,uniforms:{uTime:U,uAt:{value:new h(F.x,p+.08,F.z)},uSize:{value:new ae(.95,1.25)}},transparent:!0,depthWrite:!1,blending:2})));f.frustumCulled=!1,f.renderOrder=1,W.add(f)}return{group:W,frame(e){U.value+=e;let t=U.value;Je.position.y=j+Math.sin(t*.9)*.022,Je.rotation.set(Math.sin(t*.53)*.012,0,Math.sin(t*.7)*.022)},dispose(){for(let e of De)e.dispose()}}}function dt(e){let t=new p(Ke,qe,{depthBuffer:!1,magFilter:_,minFilter:_,wrapS:n,wrapT:le,generateMipmaps:!1}),r=new v({vertexShader:Je,fragmentShader:Ye,uniforms:{uSunH:{value:Te},uMoon:{value:Ee}},depthTest:!1,depthWrite:!1}),a=new o(1,1),s=new g(a,r);s.frustumCulled=!1;let c=new i;c.add(s);let l=e.getRenderTarget();try{e.setRenderTarget(t),e.render(c,new ie)}finally{e.setRenderTarget(l)}return a.dispose(),r.dispose(),t}function ft(){let e=1024,t=new Uint8Array(e*4);for(let n=0;n<e;n++){let r=(n/e-.5)*Math.PI*2,i=Math.sin(r),a=Math.cos(r),o=.03+.1*ye(i*2.6+4,a*2.6+4),s=.01+.055*ye(i*4.3+21,a*4.3+21);t[n*4]=Math.round(o/.16*255),t[n*4+1]=Math.round(s/.16*255),t[n*4+3]=255}let r=new u(t,e,1,de);return r.magFilter=r.minFilter=_,r.wrapS=n,r.needsUpdate=!0,r}var pt={x:I.x,y:R(I.x,I.z)+Ve,z:I.z+.06};function mt(e){return{sky:1776186,fog:e?{color:2762312,near:70,far:260}:{color:2762312,near:14,far:150},hemi:{sky:11842286,ground:7232880,intensity:1.25},sun:{color:16765094,intensity:1.1}}}var ht=.5,gt={x:2.2,z:-.4,near:2.6},_t=null;function vt(){try{let e=JSON.parse(localStorage.getItem(`dcneo-settings-v1`)??`{}`).speakerId;return typeof e==`string`?e:``}catch{return``}}function yt(e,t,n){let r=e.createBuffer(2,Math.floor(t*e.sampleRate),e.sampleRate);for(let t=0;t<2;t++)n(r.getChannelData(t),e.sampleRate,t);return r}function bt(e,t,n){let r=e.createBufferSource();return r.buffer=t,r.loop=!0,r.connect(n),r.start(),r}function xt(e,t,n,r,i){t.value=(n+r)/2;let a=e.createOscillator();a.frequency.value=1/i;let o=e.createGain();o.gain.value=(r-n)/2,a.connect(o).connect(t),a.start()}function St(e,t,n,r){return yt(e,9,(e,i,a)=>{let o=r,s=()=>((o=o*16807%2147483647)&65535)/65535,c=Math.floor(i*.017);for(let r=.2;r<8.6;r+=n*(.9+s()*.25)){s()<.18&&(r+=n*(2+s()*3));for(let n=0;n<3;n++){let o=Math.floor((r+n*.031)*i);for(let n=0;n<c&&o+n<e.length;n++){let r=Math.sin(Math.PI*n/c);e[o+n]+=Math.sin(2*Math.PI*t*n/i)*r*r*(a?.8:1)}}}})}function Ct(){let e;try{e=new AudioContext({latencyHint:`playback`})}catch{return{at(){},stop(){}}}let t=vt();t&&e.setSinkId?.(t).catch(()=>{});let n=e.createGain();n.gain.value=0,n.connect(e.destination),_t??=b();let r=_t,i=pe(()=>{n.gain.setTargetAtTime(r.value?ht:0,e.currentTime,r.value?1.2:.1)}),a=yt(e,5,e=>{for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1});{let t=e.createBiquadFilter();t.type=`lowpass`,t.frequency.value=420,t.Q.value=.3;let r=e.createGain();xt(e,r.gain,.1,.34,7.3),bt(e,a,t).playbackRate.value=.93,t.connect(r).connect(n);let i=e.createBiquadFilter();i.type=`bandpass`,i.frequency.value=1300,i.Q.value=.8;let o=e.createGain();xt(e,o.gain,0,.05,3.1),bt(e,a,i),i.connect(o).connect(n)}for(let[t,r,i,a]of[[4350,.46,-.6,7],[4820,.61,.55,23]]){let o=e.createGain();o.gain.value=.02;let s=e.createStereoPanner();s.pan.value=i,bt(e,St(e,t,r,a),o),o.connect(s).connect(n)}let o=e.createGain();o.gain.value=0,o.connect(n);{let t=yt(e,7,(e,t)=>{let n=0;for(let t=0;t<e.length;t++)n+=(Math.random()*2-1-n)*.02,e[t]=n*1.6;for(let n=0;n<60;n++){let n=Math.floor(Math.random()*(e.length-t*.05)),r=Math.floor(t*(.002+Math.random()*.012)),i=.25+Math.random()*.6;for(let t=0;t<r;t++)e[n+t]+=(Math.random()*2-1)*i*Math.exp(-5*t/r)}}),n=e.createBiquadFilter();n.type=`highpass`,n.frequency.value=120,bt(e,t,n),n.connect(o)}let s=()=>void e.resume().catch(()=>{});window.addEventListener(`pointerdown`,s),window.addEventListener(`keydown`,s);let c=!1,l=-1;return{at(t,n){if(c)return;let r=Math.hypot(t-gt.x,n-gt.z)/gt.near,i=.5/(1+r*r);Math.abs(i-l)<.004||(l=i,o.gain.setTargetAtTime(i,e.currentTime,.2))},stop(){c||(c=!0,i(),window.removeEventListener(`pointerdown`,s),window.removeEventListener(`keydown`,s),n.gain.setTargetAtTime(0,e.currentTime,.12),setTimeout(()=>void e.close().catch(()=>{}),600))}}}var wt=[{id:fe,label:`いつもの部屋`,spawn:{x:0,z:-8,ry:Math.PI,yaw:Math.PI},ground:x},{id:`chill`,label:`たそがれの島`,spawn:we,ground:B,look:mt,mirror:pt,build:ut,sound:Ct}];function Tt(e){return wt.find(t=>t.id===e)??wt[0]}var Et=`space-world`;function Dt(){try{return Tt(me(localStorage.getItem(Et))).id}catch{return fe}}function Ot(e){try{localStorage.setItem(Et,e)}catch{}}var kt=`space-world-sound`;function At(){try{return localStorage.getItem(kt)!==`off`}catch{return!0}}function jt(e){try{localStorage.setItem(kt,e?`on`:`off`)}catch{}}export{wt as WORLDS,ge as i,Dt as loadWorld,At as loadWorldSound,he as n,_e as r,Ot as saveWorld,jt as saveWorldSound,C as t,Tt as worldOf};