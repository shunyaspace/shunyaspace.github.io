(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,53954,a=>{var b=a.i(90072);let c=`
uniform sampler2D uLand0, uLand1, uData0, uData1;
uniform vec3 uEye0, uRight0, uUp0, uAhead0, uEye1, uRight1, uUp1, uAhead1;
uniform vec4 uRect0, uRect1; uniform vec2 uUsed0, uUsed1; uniform float uShow0, uShow1;
float closeAt(vec3 P, vec3 N, vec3 E, vec3 R, vec3 U, vec3 A, vec4 q, vec2 used, out vec2 uv) {
  vec3 v = P - E; float z = dot(v, A); uv = (vec2(dot(v, R), dot(v, U)) / z - q.xy) * q.zw;
  vec2 m = min(uv, used - uv) / used; float low = min(m.x, m.y);
  return low <= 0.0 ? 0.0 : ss(0.0, 0.035, low) * ss(0.07, 0.17, dot(normalize(-v), N));
}
vec4 landAt(sampler2D t, vec2 uv) {
#ifdef SOFT
  // clouds have borders thinner than a cell: find out which way a border runs, then average along it. That takes the steps out and keeps it crisp
  vec2 c = 1.0 / vec2(textureSize(t, 0)); vec4 n[4]; float g[4];
  for (int i = 0; i < 4; i++) { n[i] = textureLod(t, uv + c * 0.75 * vec2((i & 1) * 2 - 1, (i >> 1) * 2 - 1), 0.0); g[i] = dot(n[i].rgb, vec3(0.3, 0.6, 0.1)); }
  vec2 d = vec2(g[2] + g[3] - g[0] - g[1], g[0] + g[2] - g[1] - g[3]); float many = length(d);
  vec4 soft = 0.25 * (n[0] + n[1] + n[2] + n[3]); if (many < 0.004) return mix(textureLod(t, uv, 0.0), soft, 0.35);
  d *= c * min(3.2, 24.0 * many) / many;
  vec4 a = 0.5 * (textureLod(t, uv + d * 0.17, 0.0) + textureLod(t, uv - d * 0.17, 0.0)), b = 0.5 * (textureLod(t, uv + d * 0.5, 0.0) + textureLod(t, uv - d * 0.5, 0.0));
  return 0.42 * a + 0.38 * b + 0.20 * soft;
#else
  return textureLod(t, uv, 0.0);
#endif
}
float closeUp(vec3 P, vec3 N, inout vec4 land, inout vec4 data) {
  vec2 uv; float all = 0.0;
  if (uShow0 > 0.0) { float w = uShow0 * closeAt(P, N, uEye0, uRight0, uUp0, uAhead0, uRect0, uUsed0, uv); if (w > 0.0) { land = mix(land, landAt(uLand0, uv), w); data = mix(data, textureLod(uData0, uv, 0.0), w); all = w; } }
  if (uShow1 > 0.0) { float w = uShow1 * closeAt(P, N, uEye1, uRight1, uUp1, uAhead1, uRect1, uUsed1, uv); if (w > 0.0) { land = mix(land, landAt(uLand1, uv), w); data = mix(data, textureLod(uData1, uv, 0.0), w); all = max(all, w); } }
  return all;
}
`;a.s(["A",0,class{surfaces;queue;limit;uniforms;slots;older;newer;making;jobs;owner;room;last;made;constructor(a,c,d){for(let e of(this.surfaces=a,this.queue=c,this.limit=d,this.uniforms={},this.slots=[],this.older=null,this.newer=null,this.making=null,this.jobs=new Set,this.owner=null,this.room={w:0,h:0},this.last={eye:new b.cE,at:0,still:0},this.made=0,[0,1])){for(let a of["uLand","uData"])this.uniforms[a+e]={value:null};for(let a of["uEye","uRight","uUp","uAhead"])this.uniforms[a+e]={value:new b.cE};this.uniforms["uRect"+e]={value:new b.$h},this.uniforms["uUsed"+e]={value:new b.wq(1,1)},this.uniforms["uShow"+e]={value:0}}}get busy(){return null!==this.making}get sharp(){return!!this.newer&&!this.newer.rough&&this.newer.show>=1&&!this.making}get order(){return[this.older?.index??-1,this.newer?.index??-1]}cancel(){this.jobs.size&&this.queue.drop(this.jobs),this.queue.eager=!1,this.jobs.clear(),this.making=null}clear(){this.cancel(),this.older=this.newer=null,this.owner=null,this.uniforms.uShow0.value=this.uniforms.uShow1.value=0}again(a){a===this.owner&&(this.cancel(),this.newer&&(this.newer.rough=!0))}fit(a){let c=this.surfaces.largest,d=1.12*a.scale*1.24,e=a.w*d,f=a.h*d,g=Math.min(1,Math.sqrt(this.limit/(e*f)),c/e,c/f);e=64*Math.ceil(e*g/64),f=64*Math.ceil(f*g/64),(e!==this.room.w||f!==this.room.h)&&(this.clear(),this.free(),this.room={w:e,h:f},this.slots=[0,1].map(a=>({land:this.surfaces.pair(e,f,!0),data:new b.qL(e,f,{format:b.W1,type:b.Zi,depthBuffer:!1,minFilter:b.VV,magFilter:b.VV,generateMipmaps:!1}),eye:new b.cE,right:new b.cE,up:new b.cE,ahead:new b.cE,rect:new b.$h,used:new b.wq,rough:!0,ready:!1,show:0,index:a})))}frame(a,b,c){let d=a.eye.length(),e=1.004/Math.sqrt(Math.max(d*d-1,.05)),f=a.w*b,g=a.h*b,h=a.focal;return[Math.max(-e,(-f-a.cx)/h-c[0]),Math.max(-e,(a.cy-a.h-g)/h-c[1]),Math.min(e,(a.w+f-a.cx)/h+c[0]),Math.min(e,(a.cy+g)/h+c[1])]}judge(a,c,d,e){let[f,g,h,i]=this.frame(c,0,[0,0]),j=0,k=0,l=0,m=0,n=new b.cE(1,1,d),o=c.eye.clone().multiply(n),p=new b.cE,q=new b.cE,r=new b.cE,s=new b.cE;for(let b=0;b<9;b++)for(let d=0;d<7;d++){let t=f+(h-f)*(b+.5)/9,u=g+(i-g)*(d+.5)/7;p.copy(c.ahead).addScaledVector(c.right,t).addScaledVector(c.up,u);let v=p.clone().multiply(n),w=v.dot(v),x=o.dot(v),y=x*x-w*(o.dot(o)-1);if(y<=0)continue;let z=(-x-Math.sqrt(y))/w;if(q.copy(c.eye).addScaledVector(p,z),r.copy(q).multiply(n).multiply(n).normalize(),-r.dot(p)/p.length()<.24)continue;j++,s.copy(q).sub(a.eye);let A=s.dot(a.ahead),B=(s.dot(a.right)/A-a.rect.x)/(a.rect.z*a.used.x),C=(s.dot(a.up)/A-a.rect.y)/(a.rect.w*a.used.y);!(B<.02||B>.98||C<.02||C>.98||-s.dot(r)/s.length()<.15)&&(k++,l+=a.rect.z*A/(z*e),m++)}return{cover:j?k/j:1,blur:m?l/m:9}}update(a,b,c,d,e){a!==this.owner&&(this.clear(),this.owner=a),this.fit(c),this.newer&&this.newer.show<1&&(this.newer.show=Math.min(1,this.newer.show+d/(this.newer.rough?.2:.4)),this.newer.show>=1&&(this.older=null)),b&&this.plan(b,c,e),this.queue.eager=null!==this.making&&this.last.still>.1&&!c.calm;let f=this.uniforms;[this.older,this.newer].forEach((a,b)=>{if(f["uShow"+b].value=a?a.show*a.show*(3-2*a.show):0,a){for(let[c,d]of(f["uLand"+b].value=a.land.land.texture,f["uData"+b].value=a.data.texture,[["uEye",a.eye],["uRight",a.right],["uUp",a.up],["uAhead",a.ahead]]))f[c+b].value.copy(d);f["uRect"+b].value.set(a.rect.x,a.rect.y,1/(a.rect.z*this.room.w),1/(a.rect.w*this.room.h)),f["uUsed"+b].value.set(a.used.x/this.room.w,a.used.y/this.room.h)}})}grid(a,c){let d=new b.cE(-c.eye.y,c.eye.x,0).normalize(),e=(a.shift??0)/Math.max(.3,c.eye.length()-1),f=this.frame(c,.1,[Math.abs(d.dot(c.right))*e,Math.abs(d.dot(c.up))*e]),[g,h,i,j]=f;return{box:f,step:Math.max(1/(c.focal*c.scale*1.12),(i-g)/this.room.w,(j-h)/this.room.h)}}plan(a,b,c){let d=performance.now(),e=Math.max(1,d-this.last.at)/1e3,f=Math.max(.05,b.eye.length()-1),g=b.eye.distanceTo(this.last.eye)/f*b.focal*f/Math.max(f,.3)/e;this.last.at&&(this.last.still=g<170?this.last.still+e:0),this.last.eye.copy(b.eye),this.last.at=d;let{box:h,step:i}=this.grid(a,b);if(this.making){let c=this.judge(this.making,b,a.oval,i),d=this.making.rough?3.4:1.7;if(c.cover>.86&&c.blur<d&&c.blur>.3)return;this.cancel()}if(!c||this.newer&&this.newer.show<1)return;let j=this.newer?this.judge(this.newer,b,a.oval,i):{cover:0,blur:9};if(j.cover>.95&&j.blur<1.28&&j.blur>.42&&!this.newer.rough)return;let k=j.cover<.8||j.blur>2.3;!k&&this.last.still<.16||k&&this.last.still<.05&&g>1500||this.make(a,b,k,h,k?2*i:i)}make(a,b,c,[d,e,f,g],h){let i=this.slots.find(a=>a!==this.newer),{w:j,h:k}=this.room;this.older===i&&(this.older=null);let l=Math.max(2,Math.min(j,Math.ceil((f-d)/h))),m=Math.max(2,Math.min(k,Math.ceil((g-e)/h)));i.eye.copy(b.eye),i.right.copy(b.right),i.up.copy(b.up),i.ahead.copy(b.ahead),i.rect.set(d,e,h,h),i.used.set(l,m),i.rough=c,i.ready=!1,i.show=0,this.making=i,a.begin?.(i.index);let n=(.5*b.w-b.cx)/b.focal,o=(b.cy-.5*b.h)/b.focal,p=(n-d)/h,q=(o-e)/h,r=[];for(let a=0;a<m;a+=128)for(let b=0;b<l;b+=128)r.push([b,a,Math.min(128,l-b),Math.min(128,m-a)]);r.sort((a,b)=>Math.hypot(a[0]+a[2]/2-p,a[1]+a[3]/2-q)-Math.hypot(b[0]+b[2]/2-p,b[1]+b[3]/2-q));let s=[],t=(a,b)=>{let c={cost:a,run:()=>{this.jobs.delete(c),b()}};this.jobs.add(c),s.push(c)};for(let{material:b,to:c,cost:d}of a.steps)for(let e of r)t(d*e[2]*e[3]/65536,()=>{let d=b.uniforms;d.uFace.value=6,d.uEdge.value=0,d.uMore.value=5,d.uSize.value=1,d.uEye.value.copy(i.eye),d.uRight.value.copy(i.right),d.uUp.value.copy(i.up),d.uAhead.value.copy(i.ahead),d.uOval.value.set(1,1,a.oval),d.uRect.value.copy(i.rect),d.uCells.value.copy(i.used),"data"===c&&(d.uHeight.value=i.land.high.texture),this.surfaces.draw(b,"land"===c?i.land:i.data,0,e)});t(.05,()=>{this.making=null,i.ready=!0,this.made++,this.older=this.newer,this.older&&(this.older.show=1),this.newer=i}),this.queue.add(s,!0)}free(){for(let a of this.slots)a.land.dispose(),a.data.dispose();this.slots=[]}dispose(){this.clear(),this.free()}},"L",0,()=>({uFace:{value:0},uSize:{value:1},uMore:{value:0},uEdge:{value:0},uEye:{value:new b.cE},uRight:{value:new b.cE},uUp:{value:new b.cE},uAhead:{value:new b.cE},uOval:{value:new b.cE(1,1,1)},uRect:{value:new b.$h},uHeight:{value:null},uCells:{value:new b.wq}}),"W",0,c])},76740,a=>{var b=a.i(53954),c=a.i(58378);let d=`
${c.b}
in vec3 aPivot; in vec3 aFrom; in vec3 aTo;
void main() { gl_Position = cubeClip(gl_VertexID == 0 ? aPivot : (gl_VertexID == 1 ? aFrom : aTo)); }
`,e=`
out vec4 outColor;
void main() { outColor = vec4(1.0); }
`,f=`
${c.b}
in vec3 aFrom; in vec3 aTo;
uniform float uReach;
out vec3 vP; flat out vec3 vA; flat out vec3 vB;
void main() {
  vec3 side = normalize(cross(aFrom, aTo)), along = normalize(aTo - aFrom);
  float u = gl_VertexID % 2 == 0 ? -1.0 : 1.0, v = gl_VertexID < 2 ? 0.0 : 1.0;
  vec3 p = mix(aFrom, aTo, v) + (side * u + along * (v * 2.0 - 1.0)) * uReach * 1.05;
  vP = p; vA = aFrom; vB = aTo;
  gl_Position = cubeClip(p);
}
`,g=`
in vec3 vP; flat in vec3 vA; flat in vec3 vB;
uniform float uReach;
out vec4 outColor;
void main() {
  vec3 p = normalize(vP), ab = vB - vA, ap = p - vA;
  float d = length(ap - ab * clamp(dot(ap, ab) / dot(ab, ab), 0.0, 1.0));
  outColor = vec4(min(d / uReach, 1.0));
}
`,h=`
${c.b}
in vec3 aFrom; in vec2 aLight;
out vec2 vQ; flat out float vI;
void main() {
  vec2 q = vec2(gl_VertexID % 2 == 0 ? -1.0 : 1.0, gl_VertexID < 2 ? -1.0 : 1.0);
  vec3 e = normalize(cross(vec3(0.0, 0.0, 1.0), aFrom)), n = cross(aFrom, e);
  vQ = q * 2.6; vI = aLight.x;
  gl_Position = cubeClip(aFrom + (e * q.x + n * q.y) * aLight.y * 2.6);
}
`,i=`
in vec2 vQ; flat in float vI;
out vec4 outColor;
void main() { outColor = vec4(vI * max(exp(-dot(vQ, vQ)) - 0.0012, 0.0)); }
`,j=`
${c.K}
${c.x}
uniform float uEdge;
${c.Q}
const vec4 A[14] = vec4[14](vec4(23,10,9,30),vec4(22,48,9,11),vec4(30,60,6,11),vec4(27,71,4,4.5),vec4(39,83,3.4,8),vec4(43,104,4.5,12),vec4(43,62,6,11),vec4(-25,132,8,15),vec4(-24,18,7,6),vec4(-23,-69,9,2.5),vec4(-44,-69,7,4),vec4(32,-110,6,8),vec4(6,47,6,5),vec4(33,88,4.5,10));
const float AW[14] = float[14](1.,1.,.9,.85,1.,.8,.75,.85,.8,.95,.7,.75,.8,.7);
const vec4 F[14] = vec4[14](vec4(-4,-62,11,14),vec4(0,21,6,11),vec4(3,112,14,18),vec4(24,95,6,6),vec4(12,75.5,6,1.8),vec4(58,40,8,40),vec4(60,100,7,45),vec4(57,-95,8,40),vec4(35,-83,7,8),vec4(48,15,7,15),vec4(27,112,7,8),vec4(7,81,2,2),vec4(38,138,6,6),vec4(20,84,4,4));
const float FW[14] = float[14](1.,1.,1.,.9,.8,.6,.6,.6,.6,.5,.6,.8,.8,.4);
const vec4 M[16] = vec4[16](vec4(35.5,73,31.5,78.5),vec4(31.5,78.5,28.3,84),vec4(28.3,84,27.7,89),vec4(27.7,89,29,96),vec4(36,72,39,72),vec4(41.5,72,43,84),vec4(37,76,36,92),vec4(33,48,28,54),vec4(42.5,42,41,48),vec4(46,7,47,13),vec4(8,-73,-16,-70),vec4(-16,-70,-40,-71),vec4(38,-106,50,-117),vec4(60,-140,62,-150),vec4(10,38,6,38),vec4(49,88,52,100));
const float MW[16] = float[16](1.,1.,1.,1.,.8,.7,.8,.45,.6,.6,.8,.8,.6,.7,.3,.45);
void main() {
  vec3 p = begin(gl_FragCoord.xy + uFrom - uEdge);
  float la = latDeg(p);
  vec3 w = normalize(p + warp3(p * 9.0, vec3(4, 4, 1), vec3(1, 7, 9), 6, 0.6, 9.0) * 0.09);
  float a = 0.0, f = 0.0, m = 0.0;
  for (int i = 0; i < 14 + uZero; i++) {
    a += AW[i] * blob(w, A[i].x, A[i].y, A[i].z, A[i].w);
    f += FW[i] * blob(w, F[i].x, F[i].y, F[i].z, F[i].w);
  }
  for (int i = 0; i < 16 + uZero; i++) m += MW[i] * g1(seg(p, M[i].x, M[i].y, M[i].z, M[i].w), 1.9);
  a = cl(a); f = cl(f); m = cl(m);
  float n = fbm(p * 30.0, 7, 0.62, 30.0), n2 = fbm(p * 6.0, 5, 0.55, 6.0);
  vec3 grass = mix(C(104., 102., 62.), C(132., 120., 78.), ss(-0.3, 0.3, n + n2));
  vec3 des = mix(C(184., 152., 108.), C(212., 184., 140.), ss(-0.3, 0.3, n2 + 0.6 * n));
  des = mix(des, C(158., 122., 86.), ss(0.05, 0.3, n) * 0.45);
  vec3 fo = mix(C(38., 56., 28.), C(58., 74., 38.), ss(-0.3, 0.3, n));
  vec3 c = mix(grass, fo, ss(0.18, 0.62, f + 0.35 * n2));
  c = mix(c, des, ss(0.25, 0.62, a + 0.35 * n2 + 0.25 * n));
  float rg = ridged(p * 46.0, 3, 0.5, 46.0), rf = ridged(p * 118.0 + 3.0, 4, 0.55, 118.0);
  float h = 0.0010 * n + m * (0.0015 * rg + 0.0014 * rf);
  c = mix(c, C(128., 108., 88.), 0.6 * ss(0.2, 0.7, m));
  float snow = ss(66.0, 74.0, abs(la) + 7.0 * n2)
    + 0.90 * ss(0.52, 0.88, m * (0.30 + 0.62 * rg + 0.42 * rf) + 0.55 * fbm(p * 70.0, 5, 0.6, 70.0)) * ss(8.0, 26.0, abs(la))
    + 0.55 * ss(50.0, 62.0, la + 8.0 * n2) * ss(-0.1, 0.2, n);
  if (la < -62.0) snow = 1.0;
  snow = max(snow, ss(0.27, 0.36, blob(p, 72.0, -40.0, 11.0, 14.0) + 0.10 * n));
  c = mix(c, vec3(0.80, 0.83, 0.86), cl(snow));
  // valleys, fields and bare ground, seen from close by
  float patchy = fbm(p * 260.0, 4, 0.60, 260.0);
  c *= 1.0 + (0.22 * patchy + 0.20 * (rf - 0.62) * m) * (1.0 - 0.6 * cl(snow));
  h += 0.00011 * patchy * (1.0 - 0.7 * cl(snow));
  store(vec4(sqrt(clamp(c * (1.0 + 0.28 * n), 0.0, 1.0)), ss(74.0, 80.0, abs(la) + 5.0 * fbm(p * 7.0, 5, 0.6, 7.0))), h);
}
`,k=`
uniform highp sampler2D uHeight; uniform float uEdge; uniform vec2 uCells;
float hi(ivec2 q) { return texelFetch(uHeight, clamp(q, ivec2(0), ivec2(uCells) - 1), 0).r; }
vec2 slopes(vec2 cell) {
  ivec2 o = ivec2(cell) + int(uEdge); vec3 n = dirAt(cell), tx = dirAt(cell + vec2(1, 0)) - dirAt(cell - vec2(1, 0)), ty = dirAt(cell + vec2(0, 1)) - dirAt(cell - vec2(0, 1));
  float hx = hi(o + ivec2(1, 0)) - hi(o - ivec2(1, 0)), hy = hi(o + ivec2(0, 1)) - hi(o - ivec2(0, 1)), D = dot(n, cross(tx, ty));
  vec3 g = abs(D) < 1e-14 ? vec3(0.0) : (hx * cross(ty, n) + hy * cross(n, tx)) / D, T = normalize(cross(abs(n.z) < 0.9999 ? vec3(0, 0, 1) : vec3(1, 0, 0), n));
  return clamp(vec2(dot(g, T), dot(g, cross(n, T))) * 0.6, -0.5, 0.5) + 0.5;
}
`,l=`
${c.K}
${c.x}
${k}
uniform sampler2D uLand, uFill, uDist, uCity;
out vec4 outColor;
void main() {
  ivec2 q = ivec2(gl_FragCoord.xy);
#ifdef PACK_COLOR
  outColor = texelFetch(uLand, q + 1, 0);
#else
  float sd = texelFetch(uDist, q, 0).r * (texelFetch(uFill, q, 0).r > 0.5 ? 1.0 : -1.0), c = texelFetch(uCity, q, 0).r;
  outColor = vec4(sd * 0.5 + 0.5, slopes(gl_FragCoord.xy), sqrt(c / (1.0 + c)));
#endif
}
`,m=`
const vec4 CY[12] = vec4[12](vec4(-19,66,9,3.2),vec4(44,152,13,-2.6),vec4(-47,95,14,3),vec4(-50,40,14,3),vec4(51,20,12,-2.4),vec4(12,134,7,-3.2),vec4(47,75,11,-2),vec4(-44,140,13,2.6),vec4(38,-150,13,-2.5),vec4(50,-35,13,-2.6),vec4(-48,-30,14,3),vec4(22,-60,8,-2.6));
float clouds(vec3 p) {
  vec3 q = p;
  float la = latDeg(p), cb = 0.0;
  for (int i = 0; i < 12 + uZero; i++) {
    vec3 c = LL(CY[i].x, CY[i].y);
    float d = acos(clamp(dot(p, c), -1.0, 1.0)) * 180.0 / PI / CY[i].z;
    if (d < 3.0) {
      float a = CY[i].w * exp(-d * 1.15) * ss(3.0, 1.4, d), cs = cos(a), sn = sin(a);
      q = normalize(q * cs + cross(c, q) * sn + c * (dot(c, q) * (1.0 - cs)));
      // only tropical storms have a clear eye; the large ones further from the equator are looser
      bool storm = abs(CY[i].x) < 30.0;
      cb += ((storm ? 0.24 : 0.13) * exp(-d * d * 1.1) - (storm ? 0.35 : 0.0) * exp(-d * d * 260.0)) * ss(3.0, 2.0, d);
    }
  }
  vec3 w = warp3(q * 2.6, vec3(3, 1, 7), vec3(8, 2, 2), 5, 0.55, 2.6), r = q + w * 0.30;
  float n = fbm(r * vec3(3.1, 3.1, 4.6), 9, 0.60, 4.6), n2 = fbm(r * vec3(15.0, 15.0, 20.0), 6, 0.62, 20.0);
  float b = 0.11 * g1(la - 2.0, 7.0) + 0.17 * g1(la - 52.0, 14.0) + 0.19 * g1(la + 52.0, 14.0) - 0.12 * g1(la - 22.0, 11.0) - 0.10 * g1(la + 22.0, 9.0) + 0.08 * ss(66.0, 80.0, abs(la));
  b -= 0.22 * blob(p, 21.0, 76.0, 13.0, 17.0) + 0.16 * blob(p, 24.0, 45.0, 13.0, 22.0) + 0.14 * blob(p, 22.0, 12.0, 12.0, 30.0);
  return n + 0.24 * n2 + b + cb;
}
`,n=`
${c.K}
${c.x}
${m}
out vec4 outColor;
void main() { outColor = vec4(clouds(begin(gl_FragCoord.xy)), 0.0, 0.0, 1.0); }
`,o=`
${c.K}
${c.x}
${k}
${m}
uniform vec2 uDriftAt;
out vec4 outColor;
void main() {
  vec3 p = begin(gl_FragCoord.xy);
  outColor = vec4(slopes(gl_FragCoord.xy), cl((clouds(vec3(uDriftAt.x * p.x - uDriftAt.y * p.y, uDriftAt.y * p.x + uDriftAt.x * p.y, p.z)) + 0.1) / 0.7), 1.0);
}
`,p=`
out vec3 vP;
void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,q=`
${c.K}
${b.W}
${c.c}
in vec3 vP;
uniform vec3 uCam, uSun;
uniform samplerCube uSurf, uData, uCloud;
uniform sampler2D uDepthTable;
uniform vec2 uDrift;
uniform vec4 uSlip; // how far the clouds have moved since each close-up was made
uniform float uGain, uTime, uFlash;
out vec4 outColor;
const vec3 BR = vec3(36.9, 86.0, 210.9);
const float BM = 9.0, HR = 0.00126, HM = 0.00019, TOP = 1.0157, G = 0.76;
const float SD = 10.0;

vec3 toCloud(vec3 p) { return vec3(uDrift.x * p.x - uDrift.y * p.y, uDrift.y * p.x + uDrift.x * p.y, p.z); }
float cloudAt(vec3 p, float lod) {
  float c = textureLod(uCloud, toCloud(p), lod).r; vec2 uv;
  if (uShow0 > 0.0) { vec3 q = vec3(uSlip.x * p.x - uSlip.y * p.y, uSlip.y * p.x + uSlip.x * p.y, p.z); float w = uShow0 * closeAt(q, q, uEye0, uRight0, uUp0, uAhead0, uRect0, uUsed0, uv); if (w > 0.0) c = mix(c, textureLod(uData0, uv, 0.0).b * 0.7 - 0.1, w); }
  if (uShow1 > 0.0) { vec3 q = vec3(uSlip.z * p.x - uSlip.w * p.y, uSlip.w * p.x + uSlip.z * p.y, p.z); float w = uShow1 * closeAt(q, q, uEye1, uRight1, uUp1, uAhead1, uRect1, uUsed1, uv); if (w > 0.0) c = mix(c, textureLod(uData1, uv, 0.0).b * 0.7 - 0.1, w); }
  return c;
}

// how much air lies between a point and the Sun (x: gas, y: haze), from a table made once
vec2 airToSun(float r, float mu) {
  return textureLod(uDepthTable, vec2(0.5 + 0.5 * sign(mu) * sqrt(abs(mu)), cl((r - 1.0) / (TOP - 1.0))), 0.0).rg;
}
vec3 fade(vec2 od) { return exp(-(BR * od.x + BM * 1.1 * od.y)); }

vec3 air(vec3 o, vec3 d, float tmax, out vec3 T) {
  T = vec3(1.0);
  float b = dot(o, d), D = b * b - dot(o, o) + TOP * TOP;
  if (D <= 0.0) return vec3(0.0);
  D = sqrt(D);
  float t0 = max(-b - D, 0.0), t1 = min(-b + D, tmax);
  if (t1 <= t0) return vec3(0.0);
  float mu = dot(d, uSun), L = t1 - t0;
  // looking at the ground, the thick air lies at the very end: the steps crowd together there and six are enough. Only the edge needs them all.
  bool down = tmax < 1e8; int n = down ? 6 : AIR_STEPS;
  vec2 od = vec2(0.0); vec3 sR = vec3(0.0), sM = vec3(0.0);
  float pR = 3.0 / (16.0 * PI) * (1.0 + mu * mu);
  float pM = 3.0 / (8.0 * PI) * ((1.0 - G * G) * (1.0 + mu * mu)) / ((2.0 + G * G) * pow(1.0 + G * G - 2.0 * G * mu, 1.5));
  for (int i = 0; i < n + uZero; i++) {
    float x = 1.0 - (float(i) + 0.5) / float(n), t = t1 - L * (down ? x * x : x), dt = L / float(n) * (down ? 2.0 * x : 1.0);
    vec3 p = o + d * t;
    float r = length(p), h = max(r - 1.0, 0.0), ms = dot(p, uSun) / r;
    vec2 dn = vec2(exp(-h / HR), exp(-h / HM)) * dt;
    // light from the middle of a step crosses only half of it: that makes short sums as good as long ones
    vec2 mid = od + dn * 0.5; od += dn;
    // inside the planet's shadow no sunlight arrives; soften the edge by half a degree
    float lit = ms > 0.0 ? 1.0 : ss(0.9975, 1.0005, r * sqrt(max(1.0 - ms * ms, 0.0)));
    if (lit > 0.0) { vec3 e = fade(mid + airToSun(r, ms)) * lit; sR += e * dn.x; sM += e * dn.y; }
  }
  T = fade(od);
  return sR * BR * pR + sM * (BM * pM);
}

/**
 * Lightning as astronauts see it: small, quick flickers deep inside storm clouds, in clusters and mostly in warm regions.
 * q is a place in the turning cloud layer, thick how much cloud covers it, foot the size of one pixel.
 */
float storms(vec3 q, float thick, float foot) {
  if (thick < 0.05) return 0.0;
  // the sphere is divided into patches of about 250 km; each holds one possible storm
  const float N = 50.0; vec3 a = abs(q); int f; vec2 st;
  if (a.x >= a.y && a.x >= a.z) { f = q.x > 0.0 ? 0 : 1; st = q.yz / a.x; }
  else if (a.y >= a.z) { f = q.y > 0.0 ? 2 : 3; st = q.xz / a.y; }
  else { f = q.z > 0.0 ? 4 : 5; st = q.xy / a.z; }
  vec2 g = (st * 0.5 + 0.5) * N, c = floor(g); uint s = hsh(ivec3(ivec2(c), f), 7u);
  vec2 at = ((c + 0.32 + 0.36 * vec2(rnd(s), rnd(s))) / N * 2.0 - 1.0); float side = f % 2 == 0 ? 1.0 : -1.0;
  vec3 m = normalize(f < 2 ? vec3(side, at) : f < 4 ? vec3(at.x, side, at.y) : vec3(at, side));
  // storms gather in groups, need thick cloud above them, and are rare near the poles
  if (quick(m * 5.0 + 3.0) < -0.05 || rnd(s) > 1.15 - 1.1 * abs(m.z)) return 0.0;
  float deep = ss(0.18, 0.42, textureLod(uCloud, m, 2.0).r);
  if (deep <= 0.0) return 0.0;
  float beat = uTime * (0.5 + 0.6 * rnd(s)) + rnd(s) * 40.0, part = fract(beat);
  uint n = hsh(ivec3(ivec2(c), f * 1000 + int(floor(beat))), 8u);
  if (rnd(n) > 0.42 + 0.25 * uFlash) return 0.0;
  // two or three quick strokes, each a little beside the last
  float strike = exp(-part * 22.0) + 0.8 * exp(-abs(part - 0.12) * 60.0) + 0.5 * exp(-abs(part - 0.19) * 70.0);
  // the light shows the lumps of the cloud, not a round spot, and has faded before the edge of its patch
  vec3 k = q * 240.0, e = q - m + 0.0024 * vec3(quickAt(k, foot * 240.0), quickAt(k + 9.0, foot * 240.0), quickAt(k + 17.0, foot * 240.0));
  float d2 = dot(e, e), core = max(0.0014, foot * 0.7), glow = 0.0042 + 0.0026 * rnd(n), lumps = 0.25 + 0.75 * ss(-0.35, 0.45, quickAt(q * 330.0, foot * 330.0) + 0.5 * quickAt(q * 720.0, foot * 720.0));
  vec2 b = abs(g - c - 0.5); float inside = ss(0.5, 0.34, max(b.x, b.y));
  return strike * (0.35 + 0.65 * rnd(n)) * deep * thick * inside * (0.55 * exp(-d2 / (core * core)) + 0.50 * lumps * exp(-d2 / (glow * glow)));
}
/** Aurora: a thin ring of curtains around each pole, green below and a trace of red above. */
vec3 aurora(vec3 p) {
  // the ring lies around the magnetic pole, a little off the real one
  float m = abs(dot(p, normalize(vec3(0.03, -0.16, 0.986))));
  if (abs(m - 0.935) > 0.075) return vec3(0.0); // nothing to work out away from the ring
  float wave = 0.016 * quick(vec3(p.xy * 5.0, uTime * 0.05));
  float ring = exp(-pow((m - 0.925 - wave) / 0.013, 2.0)), veil = exp(-pow((m - 0.945 - wave) / 0.018, 2.0));
  if (ring + veil < 0.01) return vec3(0.0);
  float a = atan(p.y, p.x), rays = 0.5 + 0.5 * quick(vec3(cos(a) * 26.0, sin(a) * 26.0, uTime * 0.35)), far = 0.5 + 0.5 * quick(vec3(cos(a) * 3.0, sin(a) * 3.0, uTime * 0.08 + 5.0));
  return (vec3(0.10, 1.0, 0.42) * ring * (0.35 + rays) + vec3(0.55, 0.12, 0.35) * veil * 0.35) * far * far;
}

void main() {
  vec3 o = uCam, d = normalize(vP - uCam), s = uSun;
  float b = dot(o, d), rc = length(o - d * b), px = max(fwidth(rc), 1e-6);
  if (rc > TOP + px) { outColor = vec4(0.0); return; }
  float cover = cl((1.0 - rc) / px + 0.5);
  float tS = -b - sqrt(max(1.0 - rc * rc, 0.0));
  vec3 p = normalize(o + d * tS), N = p, v = -d;
  vec3 dpx = dFdx(p), dpy = dFdy(p);
  float foot = sqrt(max(dot(dpx, dpx), dot(dpy, dpy)));
  vec3 cs = vec3(0.0);
  float g0 = dot(N, s), night = 0.0;
  if (cover > 0.0) {
    vec4 S = vec4(0.0), K = textureGrad(uData, p, dpx, dpy);
    vec4 H = vec4(0.0); if (closeUp(p, p, S, H) < 1.0) { S = textureGrad(uSurf, p, dpx, dpy); H = vec4(K.gb, 0.0, 0.0); closeUp(p, p, S, H); }
    // the coast is known to about five kilometres; from close by it gets the small bays and points every coast has
    float dk = ss(0.0014, 0.0004, foot), sd = (K.r * 2.0 - 1.0) * SD;
    if (dk > 0.0) sd += dk * (0.9 * quickAt(p * 420.0, foot * 420.0) + 0.55 * quickAt(p * 1050.0, foot * 1050.0) + 0.3 * quickAt(p * 2500.0, foot * 2500.0));
    // the coast is a distance, not a picture, so it stays sharp when you zoom in
    float soft = max(0.35, foot * 1304.0 * 0.6);
    float land = ss(-soft, soft, sd), ice = S.a;
    vec3 T = normalize(cross(vec3(0.0, 0.0, 1.0), N) + vec3(1e-5, 0.0, 0.0)), B = cross(N, T);
    vec2 sl = (H.xy - 0.5) / 0.6;
    vec3 n = normalize(N - (T * sl.x + B * sl.y) * 0.8 * land);
    vec3 landC = S.rgb * S.rgb;
    vec3 sea = mix(vec3(0.0045, 0.0125, 0.035), vec3(0.010, 0.040, 0.062), ss(-9.0, -0.3, sd) * 0.62);
    sea = mix(sea, vec3(0.72, 0.77, 0.80), ice);
    vec3 su = mix(sea, landC, land);
    float nl = max(dot(n, s), 0.0) * ss(-0.02, 0.16, g0);

    float lod = max(log2(foot * CLOUD_SIZE * 0.5), 0.0);
    float cd = cloudAt(p, lod);
    float ca = ss(0.05, 0.40, cd); ca *= 0.55 + 0.45 * ca;
    vec3 side = s - N * g0;
    float shade = ss(0.05, 0.40, cloudAt(normalize(p + side * 0.0065), lod + 1.0));

    vec3 L = vec3(3.1, 3.03, 2.95) * 0.54 * mix(fade(airToSun(1.0003, g0)), vec3(1.0), 0.42);
    cs = su * L * nl * (1.0 - 0.62 * shade * ss(0.0, 0.3, g0));
    if (g0 > 0.0) {
      // sunlight glinting on open water
      vec3 H = normalize(s + v); float nh = dot(N, H), a2 = 0.0256;
      float dd = a2 / (PI * pow(nh * nh * (a2 - 1.0) + 1.0, 2.0)), fr = 0.02 + 0.98 * pow(1.0 - cl(dot(v, H)), 5.0);
      cs += L * dd * fr * 0.25 * (1.0 - land) * (1.0 - ice) * g0 * (1.0 - 0.7 * shade);
    }
    // cloud tops: lit from the Sun's side, darker where thicker cloud stands in the way
    float cg = cloudAt(normalize(p + normalize(side + 1e-5) * 0.006), lod) - cd;
    vec3 cc = L * 0.80 * cl(g0) * cl(1.0 - 1.5 * cg) * ss(-0.06, 0.12, g0 + 0.04);
    cs = mix(cs, cc, ca * 0.93);

    night = ss(0.06, -0.10, g0);
    if (night > 0.0) {
      float c = K.a * K.a; c = c / max(1.0 - c, 0.02);
      if (dk > 0.0) c *= mix(1.0, 0.25 + 2.2 * cl(0.25 + quickAt(p * 620.0, foot * 620.0) + 0.7 * quickAt(p * 1700.0, foot * 1700.0)), dk); c = c / (1.0 + 0.55 * c) * 0.8 * mix(0.12, 1.0, land);
      cs += mix(vec3(1.0, 0.66, 0.36), vec3(1.0, 0.84, 0.62), cl(c)) * c * 2.7 * night * (1.0 - 0.80 * ca);
      cs += vec3(0.0010, 0.0016, 0.0030) * night * (1.0 + 3.0 * ca);
      cs += vec3(0.62, 0.74, 1.0) * storms(toCloud(p), ca, foot) * 2.3 * night;
      cs += aurora(p) * night * (0.17 + 0.30 * uFlash);
    }
  }
  vec3 T, sky = air(o, d, rc < 1.0 ? tS : 1e9, T) * 5.0;
  sky *= mix(1.0, ss(-0.12, 0.30, g0), cover);
  vec3 col = cs * cover * mix(T, vec3(1.0), 0.40) + sky;
  // airglow: a hair-thin shell of faintly shining air about 90 km up, all round the night side
  float glowR = (rc - 1.0135) / max(0.0016, px);
  col += vec3(0.0024, 0.0031, 0.0027) * exp(-glowR * glowR) * (1.0 - cover) * ss(0.25, -0.15, dot(normalize(o - d * b), s));
  float haze = cl(1.0 - (T.x + T.y + T.z) / 3.0);
  outColor = vec4(min(col, vec3(30.0)) * uGain, mix(haze, 1.0, cover));
}
`,r=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`;a.s(["B",0,i,"K",0,r,"M",0,j,"N",0,h,"O",0,e,"S",0,g,"W",0,q,"Z",0,o,"h",0,p,"k",0,d,"n",0,f,"t",0,l,"w",0,n])},58378,a=>{let b=`
uniform int uZero;
const float PI = 3.14159265;
float cl(float x) { return clamp(x, 0.0, 1.0); }
float ss(float a, float b, float x) { float t = cl((x - a) / (b - a)); return t * t * (3.0 - 2.0 * t); }
float lin1(float c) { c /= 255.0; return c <= 0.04045 ? c / 12.92 : pow((c + 0.055) / 1.055, 2.4); }
vec3 C(float r, float g, float b) { return vec3(lin1(r), lin1(g), lin1(b)); }
vec3 LL(float la, float lo) { la *= PI / 180.0; lo *= PI / 180.0; return vec3(cos(la) * cos(lo), cos(la) * sin(lo), sin(la)); }
float latDeg(vec3 p) { return asin(clamp(p.z, -1.0, 1.0)) * 180.0 / PI; }
float lonDeg(vec3 p) { return atan(p.y, p.x) * 180.0 / PI; }
float g1(float d, float w) { return exp(-d * d / (w * w)); }

uint hsh(ivec3 c, uint s) {
  uint h = s * 374761393u + uint(c.x) * 668265263u + uint(c.y) * 2246822519u + uint(c.z) * 3266489917u;
  h = (h ^ (h >> 15)) * 2246822519u;
  h = (h ^ (h >> 13)) * 3266489917u;
  return h ^ (h >> 16);
}
float rnd(inout uint h) {
  h = h * 1664525u + 1013904223u;
  uint t = h; t ^= t >> 16; t *= 2246822519u; t ^= t >> 13;
  return float(t >> 8) * (1.0 / 16777216.0);
}
float gr(uint h, vec3 p) {
  h &= 15u;
  float u = h < 8u ? p.x : p.y;
  float v = h < 4u ? p.y : (h == 12u || h == 14u ? p.x : p.z);
  return ((h & 1u) != 0u ? -u : u) + ((h & 2u) != 0u ? -v : v);
}
float noise(vec3 p) {
  vec3 fl = floor(p); ivec3 I = ivec3(fl); vec3 f = p - fl;
  vec3 w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = mix(mix(gr(hsh(I, 7u), f), gr(hsh(I + ivec3(1, 0, 0), 7u), f - vec3(1, 0, 0)), w.x),
                mix(gr(hsh(I + ivec3(0, 1, 0), 7u), f - vec3(0, 1, 0)), gr(hsh(I + ivec3(1, 1, 0), 7u), f - vec3(1, 1, 0)), w.x), w.y);
  float b = mix(mix(gr(hsh(I + ivec3(0, 0, 1), 7u), f - vec3(0, 0, 1)), gr(hsh(I + ivec3(1, 0, 1), 7u), f - vec3(1, 0, 1)), w.x),
                mix(gr(hsh(I + ivec3(0, 1, 1), 7u), f - vec3(0, 1, 1)), gr(hsh(I + ivec3(1, 1, 1), 7u), f - vec3(1, 1, 1)), w.x), w.y);
  return mix(a, b, w.z);
}
float fbm(vec3 p, int o, float g) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < o + uZero; i++) { s += a * noise(p); p = p * 2.03 + vec3(17.1, -9.3, 5.7); a *= g; }
  return s;
}
float ridged(vec3 p, int o, float g) {
  float s = 0.0, a = 0.5, pr = 1.0;
  for (int i = 0; i < o + uZero; i++) {
    float n = 1.0 - abs(noise(p)); n *= n; s += a * n * pr; pr = n;
    p = p * 2.07 + vec3(-7.1, 19.3, 3.7); a *= g;
  }
  return s;
}
// three fractal noises at once, used to bend a pattern out of shape
vec3 warp3(vec3 p, vec3 o1, vec3 o2, int oct, float g) {
  vec3 w = vec3(0.0);
  for (int j = 0; j < 3 + uZero; j++) {
    vec3 off = j == 0 ? vec3(0.0) : (j == 1 ? o1 : o2);
    float n = fbm(p + off, oct, g);
    w += n * vec3(j == 0 ? 1.0 : 0.0, j == 1 ? 1.0 : 0.0, j == 2 ? 1.0 : 0.0);
  }
  return w;
}
// soft oval patch around a latitude and longitude; radii in degrees
float blob(vec3 p, float la, float lo, float ra, float ro) {
  float pla = latDeg(p), d = lonDeg(p) - lo;
  if (d > 180.0) d -= 360.0;
  if (d < -180.0) d += 360.0;
  d *= cos(pla * PI / 180.0);
  float a = (pla - la) / ra, b = d / ro;
  return exp(-(a * a + b * b));
}
// distance in degrees to a line between two places
float seg(vec3 p, float la0, float lo0, float la1, float lo1) {
  vec3 a = LL(la0, lo0), ab = LL(la1, lo1) - a, ap = p - a;
  return length(ap - ab * cl(dot(ap, ab) / dot(ab, ab))) * 180.0 / PI;
}
`,c=`
uniform highp sampler3D uGrainBlock;
float quick(vec3 p) { return textureLod(uGrainBlock, p * 0.0625, 0.0).r * 2.0 - 1.0; }
float quickAt(vec3 p, float far) { return textureLod(uGrainBlock, p * 0.0625, log2(max(far * 4.0, 1.0))).r * 2.0 - 1.0; }
// the noise (x) and how it changes along the three axes (yzw)
vec4 slopeAt(vec3 p, float far) { return (textureLod(uGrainBlock, p * 0.0625, log2(max(far * 4.0, 1.0))) * 2.0 - 1.0) * vec4(1.0, 4.0, 4.0, 4.0); }
`,d=`
float craters(vec3 p, float f, uint seed, float dens, inout float fresh) {
  vec3 q = p * f; ivec3 I = ivec3(floor(q)); float h = 0.0;
  for (int n = 0; n < 27 + uZero; n++) {
    ivec3 c0 = I + ivec3(n / 9 - 1, (n / 3) % 3 - 1, n % 3 - 1);
    uint s = hsh(c0, seed);
    if (rnd(s) > dens) continue;
    vec3 c = vec3(c0); c.x += rnd(s); c.y += rnd(s); c.z += rnd(s);
    float u = rnd(s), r = 0.09 + 0.33 * u * u * u;
    vec3 d = q - c; float d2 = dot(d, d);
    if (d2 > r * r * 4.6) continue;
    float x = sqrt(d2) / r, a = rnd(s), dep = 0.42 + 0.25 * a, b = 0.0;
    if (x < 1.0) { float e = x * x; b = max(-dep * (1.0 - e * e * (1.6 - 0.6 * e)), -dep * 0.8); }
    float rim = 0.16 * exp(-(x - 1.0) * (x - 1.0) * (x < 1.0 ? 40.0 : 7.0)) * ss(2.14, 1.5, x);
    h += r * (b + rim);
    if (a > 0.86) fresh += exp(-x * x * 1.1) * (0.5 + 0.5 * u);
  }
  return h / f;
}
`,e=`
uniform int uFace;
vec3 cubeDir(vec2 st) {
  if (uFace == 0) return vec3(1.0, -st.y, -st.x);
  if (uFace == 1) return vec3(-1.0, -st.y, st.x);
  if (uFace == 2) return vec3(st.x, 1.0, st.y);
  if (uFace == 3) return vec3(st.x, -1.0, -st.y);
  if (uFace == 4) return vec3(st.x, -st.y, 1.0);
  return vec3(-st.x, -st.y, -1.0);
}
`,f=`
uniform int uFace;
vec4 cubeClip(vec3 d) {
  if (uFace == 0) return vec4(-d.z, -d.y, 0.0, d.x);
  if (uFace == 1) return vec4(d.z, -d.y, 0.0, -d.x);
  if (uFace == 2) return vec4(d.x, d.z, 0.0, d.y);
  if (uFace == 3) return vec4(d.x, -d.z, 0.0, -d.y);
  if (uFace == 4) return vec4(d.x, -d.y, 0.0, d.z);
  return vec4(-d.x, -d.y, 0.0, -d.z);
}
`,g=`
#define SHAPE
uniform highp samplerCube uForm;
// where a ray meets the ground, or -1; miss = how closely it passed by
float hit(vec3 o, vec3 d, out float miss) {
  float b = dot(o, d), D = b * b - dot(o, o) + 1.0; miss = 9.0; if (D <= 0.0) { vec3 P = o - d * b; miss = length(P) - textureLod(uForm, P, 0.0).a; return -1.0; }
  float s = sqrt(D), t = max(-b - s, 0.0), end = -b + s, last = 0.0, was = 1.0;
  for (int i = 0; i < 64 + uZero; i++) {
    vec3 P = o + d * t; float g = length(P) - textureLod(uForm, P, 0.0).a; miss = min(miss, g);
    if (g < 0.0004) { return mix(last, t, clamp(was / max(was - g, 1e-6), 0.0, 1.0)); }
    last = t; was = g; t += max(g * 0.70, 0.0022); if (t > end) break;
  }
  return -1.0;
}
`,h=`
uniform vec2 uFrom; out uvec4 outPair;
void store(vec4 land, float high) {
  uvec4 b = uvec4(clamp(land, 0.0, 1.0) * 255.0 + 0.5);
  outPair = uvec4(b.r | (b.g << 8) | (b.b << 16) | (b.a << 24), floatBitsToUint(high), 0u, 1u);
}
`,i=`
uniform int uFace, uMore; uniform float uSize;
uniform vec3 uEye, uRight, uUp, uAhead, uOval; uniform vec4 uRect;
float FP = 0.001; int EXTRA = 0; // EXTRA: octaves added from close by
vec3 cubeDir(vec2 st) {
  if (uFace == 0) return vec3(1.0, -st.y, -st.x);
  if (uFace == 1) return vec3(-1.0, -st.y, st.x);
  if (uFace == 2) return vec3(st.x, 1.0, st.y);
  if (uFace == 3) return vec3(st.x, -1.0, -st.y);
  if (uFace == 4) return vec3(st.x, -st.y, 1.0);
  return vec3(-st.x, -st.y, -1.0);
}
vec3 dirAt(vec2 cell) {
  if (uFace < 6) return normalize(cubeDir(cell / uSize * 2.0 - 1.0));
#ifdef SHAPE
  vec3 e = normalize(uAhead + uRight * (uRect.x + uRect.z * cell.x) + uUp * (uRect.y + uRect.w * cell.y)); float miss, far = hit(uEye, e, miss);
  return normalize(uEye + e * (far < 0.0 ? max(-dot(uEye, e), 0.0) : far));
#endif
  vec3 d = (uAhead + uRight * (uRect.x + uRect.z * cell.x) + uUp * (uRect.y + uRect.w * cell.y)) * uOval, o = uEye * uOval;
  float A = dot(d, d), B = dot(o, d), D = B * B - A * (dot(o, o) - 1.0);
  return normalize(o + d * ((-B - sqrt(max(D, 0.0))) / A)); // beside the world: the nearest point on its edge
}
/** Direction of a cell, and sets the cell size. */
vec3 begin(vec2 cell) {
  vec3 p = dirAt(cell);
  if (uFace < 6) { vec2 st = cell / uSize * 2.0 - 1.0; FP = 2.0 / uSize / pow(1.0 + dot(st, st), 0.75); }
#ifdef SHAPE
  else { EXTRA = uMore; vec4 F = textureLod(uForm, p, 0.0); vec3 v = p * F.a - uEye; FP = dot(v, uAhead) * uRect.z / F.a / sqrt(clamp(dot(normalize(-v), normalize(F.rgb)), 0.10, 1.0)); }
  return p;
#endif
  if (uFace == 6) { EXTRA = uMore; vec3 v = p / uOval - uEye; FP = dot(v, uAhead) * uRect.z / sqrt(clamp(dot(normalize(-v), normalize(p * uOval)), 0.06, 1.0)); }
  return p;
}
float room(float f) { return ss(0.95, 0.45, f * FP); }
/** Where eddies press a pattern together, neighbouring cells lie further apart in it: finer noise would turn into dots there. */
void squeezed(vec3 q) { FP = max(FP, 0.62 * max(length(dFdx(q)), length(dFdy(q)))); }

// f is the highest frequency in the first argument
float fbm(vec3 p, int o, float g, float f) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < o + EXTRA; i++) {
    float k = room(f); if (k <= 0.0) break;
    s += a * k * noise(p); p = p * 2.03 + vec3(17.1, -9.3, 5.7); f *= 2.03; a *= i < o - 1 ? g : min(g, 0.52);
  }
  return s;
}
float ridged(vec3 p, int o, float g, float f) {
  float s = 0.0, a = 0.5, pr = 1.0;
  for (int i = 0; i < o + EXTRA; i++) {
    float k = room(f), n = 0.66;
    if (k <= 0.0 && i >= o) break;
    if (k > 0.0) { n = 1.0 - abs(noise(p)); n = mix(0.66, n * n, k); }
    s += a * (i < o ? n : n - 0.66) * pr; pr = n;
    p = p * 2.07 + vec3(-7.1, 19.3, 3.7); f *= 2.07; a *= i < o - 1 ? g : min(g, 0.5);
  }
  return s;
}
// Many fractal noises of the same point in one loop (short programs, see churn). Each entry of WANT: frequency sideways, frequency up and down, octaves (and a half when it should get finer from close by), gain; SHIFT moves it; GOT holds the answers.
vec4 WANT[16]; vec3 SHIFT[16]; float GOT[16];
void ask(int i, float fx, float fz, vec3 shift, float octaves, float g) { WANT[i] = vec4(fx, fz, octaves, g); SHIFT[i] = shift; }
void answer(vec3 p, int n) {
  int more = EXTRA;
  for (int i = 0; i < n + uZero; i++) { EXTRA = fract(WANT[i].z) > 0.2 ? more : 0; GOT[i] = fbm(p * WANT[i].xxy + SHIFT[i], int(WANT[i].z), WANT[i].w, max(WANT[i].x, WANT[i].y)); }
  EXTRA = more;
}
vec3 warp3(vec3 p, vec3 o1, vec3 o2, int oct, float g, float f) {
  vec3 w = vec3(0.0);
  for (int j = 0; j < 3 + uZero; j++) {
    vec3 off = j == 0 ? vec3(0.0) : (j == 1 ? o1 : o2);
    float n = fbm(p + off, oct, g, f);
    w += n * vec3(j == 0 ? 1.0 : 0.0, j == 1 ? 1.0 : 0.0, j == 2 ? 1.0 : 0.0);
  }
  return w;
}
// moves a point along the eddies of a noise field, so bands curl instead of just wobbling
vec3 curlStep(vec3 p, vec3 f, float amt, int o) {
  float e = 0.02, c = 0.0; vec3 g = vec3(0.0);
  for (int j = 0; j < 4 + uZero; j++) {
    vec3 k = vec3(j == 1 ? 1.0 : 0.0, j == 2 ? 1.0 : 0.0, j == 3 ? 1.0 : 0.0);
    float v = fbm((p + k * e) * f, o, 0.5);
    if (j == 0) c = v; else g += k * (v - c) / e;
  }
  return normalize(p + cross(p, g) * amt);
}
// Smaller and smaller eddies. Each entry of EDDY: frequency sideways, frequency up and down, how far a point moves (measured in eddies), how many times.
// One loop for all of them: written out one after another they would take Windows most of a minute to prepare.
vec4 EDDY[4];
vec3 churn(vec3 p, int n, float power) {
  for (int l = 0; l < n + uZero; l++) {
    vec3 f = EDDY[l].xxy; float top = max(f.x, f.z), k = room(top * 0.7); if (k <= 0.0) break;
    float e = 0.12 / top;
    for (int i = 0; i < int(EDDY[l].w); i++) {
      float c = 0.0; vec3 g = vec3(0.0);
      for (int j = 0; j < 4 + uZero; j++) {
        vec3 o = vec3(j == 1 ? 1.0 : 0.0, j == 2 ? 1.0 : 0.0, j == 3 ? 1.0 : 0.0);
        float v = noise((p + o * e) * f + float(l) * 9.0 + float(i) * 0.33);
        if (j == 0) c = v; else g += o * (v - c);
      }
      p = normalize(p + cross(p, g / e) * (EDDY[l].z * power * k / (top * top)));
    }
  }
  return p;
}
`,j=`
vec4 PITS[14];
// how many of the craters in a layer are large ones: 0 few, 1 many
float CROWD = 0.0;
float craters(vec3 p, int layers, uint seed, inout float fresh) {
  float all = 0.0;
  for (int l = 0; l < layers + uZero; l++) {
    // cells are a fifth wider and craters a little smaller inside them: fewer neighbours can reach a place
    float f = PITS[l].x * 0.8, dens = min(PITS[l].y * 1.35, 1.0), cell = f * FP; if (0.32 < cell || dens <= 0.0) continue;
    vec3 q = p * f, at = fract(q); ivec3 I = ivec3(floor(q)); float h = 0.0;
    for (int n = 0; n < 27 + uZero; n++) {
      ivec3 o = ivec3(n / 9 - 1, (n / 3) % 3 - 1, n % 3 - 1); vec3 away = max(max(vec3(o) - at, at - vec3(o) - 1.0), 0.0); float gap = dot(away, away);
      if (gap > 0.47) continue;
      ivec3 c0 = I + o; uint s = hsh(c0, seed + uint(l));
      // where craters get rarer the last ones grow shallow; cut off at once, they would leave cracks
      float pick = dens * 1.08 - rnd(s); if (pick <= 0.0) continue;
      float u = rnd(s), r = 0.078 + 0.222 * mix(u * u * u, u * sqrt(u), CROWD), k = ss(1.0, 3.0, r / cell) * ss(0.0, 0.12, pick);
      if (k <= 0.0 || gap > r * r * 5.2) continue;
      vec3 c = vec3(c0); c.x += rnd(s); c.y += rnd(s); c.z += rnd(s);
      vec3 d = q - c; float d2 = dot(d, d);
      if (d2 > r * r * 5.2) continue;
      float a = rnd(s), age = rnd(s), own = rnd(s) * 40.0, size = r / f, wide = ss(0.008, 0.035, size), rough = 0.0, fine = 0.0;
      // no real rim is a perfect circle, and the largest ones are the most ragged
      for (int j = 0; j < 2 + uZero; j++) { float v = noise(d / r * (j == 0 ? 1.9 : 6.0) + own); if (j == 0) rough = v; else fine = v; }
      float x = sqrt(d2) / r * (1.0 + (0.055 + 0.05 * wide) * rough + 0.030 * fine * ss(3.0, 9.0, r / cell));
      if (x > 2.14) continue;
      // old craters are worn down and filled; young ones are deep and crisp. Large ones have a flat floor, steps in the wall and a peak in the middle
      float worn = 1.0 - (1.0 - age) * (1.0 - age), dep = (0.46 + 0.22 * a) * mix(1.0, 0.50, worn) * mix(1.0, 0.60, wide), b = 0.0;
      if (x < 1.0) {
        float e = x * x; b = max(-dep * (1.0 - e * mix(1.0, e, 0.35 + 0.5 * wide)), -dep * mix(0.90, 0.72, wide));
        b += wide * (1.0 - worn) * (0.050 * exp(-e * 46.0) * (1.0 + 1.4 * fine) + 0.022 * sin(x * 34.0 + 5.0 * rough) * ss(0.62, 0.74, x) * ss(1.0, 0.90, x) * cl(0.5 + 2.0 * fine));
      }
      float rim = mix(0.17, 0.09, worn) * mix(1.0, 0.55, wide) * (1.0 + wide * 1.3 * rough) * exp(-(x - 1.0) * (x - 1.0) * (x < 1.0 ? mix(60.0, 26.0, worn) : 7.0)) * ss(2.14, 1.5, x);
      rim *= 1.0 + 0.55 * fine * ss(0.95, 1.25, x);
      h += k * r * (b + rim);
      if (a > 0.86) fresh += PITS[l].w * k * exp(-x * x * 1.1) * (0.5 + 0.5 * u) * (1.0 - 0.6 * worn);
    }
    all += h / f * PITS[l].z;
  }
  return all;
}
`;a.s(["I",0,j,"K",0,b,"Q",0,h,"W",0,e,"b",0,f,"c",0,c,"m",0,g,"r",0,d,"x",0,i])}]);})()