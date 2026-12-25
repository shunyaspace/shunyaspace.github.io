(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,79291,a=>{let b=["factSheet","moonTable","elements"],c=[{id:"sun",name:"Sun",kind:"Star",diameterKm:1391400,distanceMkm:null,nearestMkm:null,farthestMkm:null,yearDays:null,spinHours:609.12,dayHours:null,tiltDeg:7.25,meanTempC:null,pressureBar:null,moons:null,rings:!1,orbit:null,sources:["sunSheet"]},{id:"mercury",name:"Mercury",kind:"Rocky planet",diameterKm:4879,distanceMkm:57.9,nearestMkm:46,farthestMkm:69.8,yearDays:88,spinHours:1407.6,dayHours:4222.6,tiltDeg:.034,meanTempC:167,pressureBar:0,moons:0,rings:!1,orbit:{a:.38709927,e:.20563593,i:7.00497902,L:252.2503235,peri:77.45779628,node:48.33076593,rate:149472.67411175},sources:b},{id:"venus",name:"Venus",kind:"Rocky planet",diameterKm:12104,distanceMkm:108.2,nearestMkm:107.5,farthestMkm:108.9,yearDays:224.7,spinHours:-5832.5,dayHours:2802,tiltDeg:177.4,meanTempC:464,pressureBar:92,moons:0,rings:!1,orbit:{a:.72333566,e:.00677672,i:3.39467605,L:181.9790995,peri:131.60246718,node:76.67984255,rate:58517.81538729},sources:b},{id:"earth",name:"Earth",kind:"Rocky planet",diameterKm:12756,distanceMkm:149.6,nearestMkm:147.1,farthestMkm:152.1,yearDays:365.256,spinHours:23.9345,dayHours:24,tiltDeg:23.4,meanTempC:15,pressureBar:1,moons:1,rings:!1,orbit:{a:1.00000261,e:.01671123,i:-1531e-8,L:100.46457166,peri:102.93768193,node:0,rate:35999.37244981},sources:b},{id:"moon",name:"Moon",kind:"Moon of Earth",diameterKm:3475,distanceMkm:.384,nearestMkm:.363,farthestMkm:.406,yearDays:27.3,spinHours:655.7,dayHours:708.7,tiltDeg:6.7,meanTempC:-20,pressureBar:0,moons:0,rings:!1,orbit:null,sources:["factSheet"]},{id:"mars",name:"Mars",kind:"Rocky planet",diameterKm:6792,distanceMkm:228,nearestMkm:206.7,farthestMkm:249.3,yearDays:687,spinHours:24.6229,dayHours:24.6597,tiltDeg:25.2,meanTempC:-65,pressureBar:.01,moons:2,rings:!1,orbit:{a:1.52371034,e:.0933941,i:1.84969142,L:-4.55343205,peri:-23.94362959,node:49.55953891,rate:19140.30268499},sources:b},{id:"ceres",name:"Ceres",kind:"Dwarf planet",diameterKm:939,distanceMkm:413.7,nearestMkm:380.8,farthestMkm:446.7,yearDays:1679.9,spinHours:9.074,dayHours:null,tiltDeg:4,meanTempC:null,pressureBar:0,moons:0,rings:!1,orbit:{a:2.765553,e:.079692,i:10.588028,L:158.745417,peri:153.542842,node:80.248627,rate:7827.470618},sources:["asteroidData","ceresFacts"]},{id:"jupiter",name:"Jupiter",kind:"Gas giant",diameterKm:142984,distanceMkm:778.5,nearestMkm:740.6,farthestMkm:816.4,yearDays:4331,spinHours:9.925,dayHours:9.9259,tiltDeg:3.1,meanTempC:-110,pressureBar:null,moons:115,rings:!0,orbit:{a:5.202887,e:.04838624,i:1.30439695,L:34.39644051,peri:14.72847983,node:100.47390909,rate:3034.74612775},sources:b},{id:"saturn",name:"Saturn",kind:"Gas giant",diameterKm:120536,distanceMkm:1432,nearestMkm:1357.6,farthestMkm:1506.5,yearDays:10747,spinHours:10.656,dayHours:10.656,tiltDeg:26.7,meanTempC:-140,pressureBar:null,moons:293,rings:!0,orbit:{a:9.53667594,e:.05386179,i:2.48599187,L:49.95424423,peri:92.59887831,node:113.66242448,rate:1222.49362201},sources:b},{id:"uranus",name:"Uranus",kind:"Ice giant",diameterKm:51118,distanceMkm:2867,nearestMkm:2732.7,farthestMkm:3001.4,yearDays:30589,spinHours:-17.24,dayHours:17.24,tiltDeg:97.8,meanTempC:-195,pressureBar:null,moons:29,rings:!0,orbit:{a:19.18916464,e:.04725744,i:.77263783,L:313.23810451,peri:170.9542763,node:74.01692503,rate:428.48202785},sources:b},{id:"neptune",name:"Neptune",kind:"Ice giant",diameterKm:49528,distanceMkm:4515,nearestMkm:4471.1,farthestMkm:4558.9,yearDays:59800,spinHours:16.11,dayHours:16.11,tiltDeg:28.3,meanTempC:-200,pressureBar:null,moons:16,rings:!0,orbit:{a:30.06992276,e:.00859048,i:1.77004347,L:-55.12002969,peri:44.96476227,node:131.78422574,rate:218.45945325},sources:b},{id:"pluto",name:"Pluto",kind:"Dwarf planet",diameterKm:2376,distanceMkm:5906.4,nearestMkm:4436.8,farthestMkm:7375.9,yearDays:90560,spinHours:-153.2928,dayHours:153.282,tiltDeg:119.5,meanTempC:-225,pressureBar:1e-5,moons:5,rings:!1,orbit:{a:39.48211675,e:.2488273,i:17.14001206,L:238.92903833,peri:224.06891629,node:110.30393684,rate:145.20780515},sources:["factSheet","moonTable","plutoElements"]},{id:"haumea",name:"Haumea",kind:"Dwarf planet",diameterKm:1740,distanceMkm:6441.7,nearestMkm:5189.2,farthestMkm:7694.3,yearDays:103208,spinHours:3.92,dayHours:null,tiltDeg:null,meanTempC:null,pressureBar:0,moons:2,rings:!0,orbit:{a:43.06029,e:.194443,i:28.208474,L:-167.992318,peri:2.476603,node:121.786056,rate:127.402791},sources:["asteroidData","haumeaFacts"]},{id:"makemake",name:"Makemake",kind:"Dwarf planet",diameterKm:1430,distanceMkm:6817.3,nearestMkm:5734.1,farthestMkm:7900.5,yearDays:112365,spinHours:22.83,dayHours:null,tiltDeg:null,meanTempC:null,pressureBar:0,moons:1,rings:!1,orbit:{a:45.570933,e:.158889,i:29.027856,L:155.390326,peri:16.387107,node:79.294834,rate:117.020633},sources:["asteroidData"]},{id:"eris",name:"Eris",kind:"Dwarf planet",diameterKm:2326,distanceMkm:10162.8,nearestMkm:5709,farthestMkm:14616.5,yearDays:204517,spinHours:378.9,dayHours:null,tiltDeg:null,meanTempC:null,pressureBar:0,moons:1,rings:!1,orbit:{a:67.933947,e:.438239,i:43.925828,L:21.578059,peri:186.799694,node:36.00477,rate:64.293038},sources:["asteroidData","erisSpin"]}];a.s(["U",0,a=>c.find(b=>b.id===a),"f",0,c])},92320,33150,a=>{var b=a.i(90072);let c=`
out vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,d=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,e=`
in vec2 vUv; uniform sampler2D uTex; uniform vec2 uTexel; out vec4 outColor;
void main() {
  outColor = vec4(0.25 * (texture(uTex, vUv + uTexel * vec2(-1, -1)).rgb + texture(uTex, vUv + uTexel * vec2(1, -1)).rgb
    + texture(uTex, vUv + uTexel * vec2(-1, 1)).rgb + texture(uTex, vUv + uTexel * vec2(1, 1)).rgb), 1.0);
  outColor.rgb = min(outColor.rgb, vec3(24.0));
}
`,f=`
in vec2 vUv; uniform sampler2D uTex; uniform vec2 uStep; out vec4 outColor;
void main() {
  vec3 c = texture(uTex, vUv).rgb * 0.2270270;
  c += (texture(uTex, vUv + uStep * 1.3846154).rgb + texture(uTex, vUv - uStep * 1.3846154).rgb) * 0.3162162;
  c += (texture(uTex, vUv + uStep * 3.2307692).rgb + texture(uTex, vUv - uStep * 3.2307692).rgb) * 0.0702703;
  outColor = vec4(c, 1.0);
}
`,g=`
in vec2 vUv; uniform sampler2D uTex, uG1, uG2, uG3; uniform vec2 uS0, uS1, uS2, uS3; uniform float uBlend; uniform float uGlow, uFade, uTime; out vec4 outColor;
vec3 smoothRead(sampler2D t, vec2 uv, vec2 size) {
  vec2 q = uv * size - 0.5, f = fract(q), i = q - f;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0, w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0;
  vec2 w3 = f * f * f / 6.0, w2 = 1.0 - w0 - w1 - w3, s0 = w0 + w1, s1 = w2 + w3;
  vec2 a = (i - 0.5 + w1 / s0) / size, b = (i + 1.5 + w3 / s1) / size;
  return (texture(t, a).rgb * s0.x + texture(t, vec2(b.x, a.y)).rgb * s1.x) * s0.y + (texture(t, vec2(a.x, b.y)).rgb * s0.x + texture(t, b).rgb * s1.x) * s1.y;
}
vec3 neutral(vec3 c) {
  float x = min(c.r, min(c.g, c.b)), off = x < 0.08 ? x - 6.25 * x * x : 0.04; c -= off;
  float pk = max(c.r, max(c.g, c.b)); if (pk < 0.76) return c;
  float d = 0.24, np = 1.0 - d * d / (pk + d - 0.76), g = 1.0 - 1.0 / (0.15 * (pk - np) + 1.0);
  return mix(c * np / pk, vec3(np), g);
}
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  vec3 c = texture(uTex, vUv).rgb;
  if (uBlend > 0.0) c = mix(c, smoothRead(uTex, vUv, uS0), uBlend); // enlarged pictures: no visible blocks
  c += (texture(uG1, vUv).rgb + smoothRead(uG2, vUv, uS2) + smoothRead(uG3, vUv, uS3)) * uGlow / 3.0;
  c = clamp(neutral(max(c * uFade, 0.0)), 0.0, 1.0);
  c = mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  float n = hash(gl_FragCoord.xy + uTime * 61.7), m = hash(gl_FragCoord.yx + uTime * 37.1);
  c += (n + m - 1.0) * (0.010 * (0.35 + dot(c, vec3(0.3333)))) * step(0.002, c.r + c.g + c.b) + (n - 0.5) / 255.0;
  outColor = vec4(c, 1.0);
}
`,h=`
in vec3 aDir; in vec3 aColor; in vec2 aStar;
uniform mat3 uTurn; uniform vec2 uHalf; uniform float uSize, uGain, uTime, uTwinkle; out vec3 vC; out vec2 vQ;
void main() {
  int corner = gl_VertexID % 3;
  float own = fract(float(gl_InstanceID) * 0.61803399), beat = sin(uTime * (1.3 + 2.9 * own) + own * 190.0) * sin(uTime * (0.7 + 1.7 * fract(own * 7.3)) + own * 71.0);
  vC = aColor * aStar.x * uGain * (1.0 + uTwinkle * beat);
  vQ = (corner == 0 ? vec2(0.0, 2.0) : corner == 1 ? vec2(-1.7320508, -1.0) : vec2(1.7320508, -1.0)) * 2.6;
  gl_Position = projectionMatrix * vec4(mat3(modelViewMatrix) * (uTurn * aDir) * 100.0, 1.0);
  gl_Position.xy += vQ * uSize * aStar.y / uHalf * gl_Position.w;
  gl_Position.z = 0.0; // endlessly far away, never cut off
}
`,i=`
in vec3 vC; in vec2 vQ; out vec4 outColor;
void main() { outColor = vec4(vC * exp(-dot(vQ, vQ) * 0.5), 0.0); }
`;a.s(["E",0,c,"H",0,e,"K",0,d,"U",0,g,"g",0,f,"j",0,h,"k",0,i],33150);var j=a.i(95599);function k(a){let b=a>>>0;return()=>{let a=Math.imul((b=b+0x6d2b79f5>>>0)^b>>>15,1|b);return(((a=a+Math.imul(a^a>>>7,61|a)^a)^a>>>14)>>>0)/0x100000000}}function l(a){let b=a/100,c=b<=66?99.47*Math.log(b)-161.12:288.12*(b-60)**-.0755,d=b>=66?255:b<=19?0:138.52*Math.log(b-10)-305.04;return[b<=66?255:329.7*(b-60)**-.1332,c,d].map(a=>{let b=Math.min(255,Math.max(0,a))/255;return b<=.04045?b/12.92:((b+.055)/1.055)**2.4})}let m=[3600,4500,5600,6500,8500,11e3],n=[.16,.38,.6,.78,.91,1];function o(a){let b=1023&a;return((b=((b=((b=(b|b<<8)&0xff00ff)|b<<4)&0xf0f0f0f)|b<<2)&0x33333333)|b<<1)&0x55555555}a.s(["A",0,l,"I",0,k,"h",0,function(a,c){let d=k(c),e=new Float32Array(3*a),f=new Float32Array(3*a),g=new Float32Array(2*a);for(let b=0;b<a;){let a=2*d()-1,c=d()*Math.PI*2,h=Math.sqrt(1-a*a),i=h*Math.cos(c),j=h*Math.sin(c),k=.35*i+.62*j-.7*a;if(d()>.62+.38*Math.exp(-k*k*9))continue;let o=Math.min(1.9,((1-d())**(-1/1.75)-1+.25)*.035),p=d(),q=l(m[n.findIndex(a=>p<=a)]*(.94+.12*d()));e.set([i,j,a],3*b),f.set(q,3*b),g.set([o,1+.3*Math.min(2,Math.max(0,Math.log10(o/.1+1)))],2*b),b++}let p=[...Array(a).keys()],q=new Uint32Array(a);for(let b=0;b<a;b++){let[a,c,d]=e.subarray(3*b),f=Math.atan2(c,a)/Math.PI/2+.5,g=d/2+.5;q[b]=o(1023*f)|o(1023*g)<<1}p.sort((a,b)=>q[a]-q[b]);let r=(a,c)=>{let d=new Float32Array(a.length);return p.forEach((b,e)=>{for(let f=0;f<c;f++)d[e*c+f]=a[b*c+f]}),new b.VZ(d,c)},s=new b.Kx;s.instanceCount=a,s.setAttribute("position",new b.f5(new Float32Array(9),3)),s.setAttribute("aDir",r(e,3)),s.setAttribute("aColor",r(f,3)),s.setAttribute("aStar",r(g,2));let t=(0,j.n)(h,i,{transparent:!0,blending:b.tq,premultipliedAlpha:!0,side:2,uniforms:{uSize:{value:.62},uGain:{value:2.7},uTurn:{value:new b.hm},uHalf:{value:new b.wq(1,1)},uTime:{value:0},uTwinkle:{value:0}}}),u=new b.kE(s,t);return u.frustumCulled=!1,u.renderOrder=-10,u}],92320)},36163,a=>{let b={week:{label:"7 days",seconds:604800},hour:{label:"1 hour",seconds:3600},minute:{label:"1 minute",seconds:60}},c=new class{pace="week";date;constructor(a){this.date=a}get speed(){return 31558118.4/b[this.pace].seconds}get spinSpeed(){return Math.min(this.speed,1782)}get spinIsLimited(){return this.speed>1782}advance(a){this.date+=a*this.speed*1e3}turn(a,b){return b*this.spinSpeed/(3600*a)*Math.PI*2}}(Date.now());a.s(["U",0,c,"y",0,b])},58378,a=>{let b=`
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