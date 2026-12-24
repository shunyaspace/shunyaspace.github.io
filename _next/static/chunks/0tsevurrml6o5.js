(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,79291,a=>{let b=["factSheet","moonTable","elements"],c=[{id:"sun",name:"Sun",kind:"Star",diameterKm:1391400,distanceMkm:null,nearestMkm:null,farthestMkm:null,yearDays:null,spinHours:609.12,dayHours:null,tiltDeg:7.25,meanTempC:null,pressureBar:null,moons:null,rings:!1,orbit:null,sources:["sunSheet"]},{id:"mercury",name:"Mercury",kind:"Rocky planet",diameterKm:4879,distanceMkm:57.9,nearestMkm:46,farthestMkm:69.8,yearDays:88,spinHours:1407.6,dayHours:4222.6,tiltDeg:.034,meanTempC:167,pressureBar:0,moons:0,rings:!1,orbit:{a:.38709927,e:.20563593,i:7.00497902,L:252.2503235,peri:77.45779628,node:48.33076593,rate:149472.67411175},sources:b},{id:"venus",name:"Venus",kind:"Rocky planet",diameterKm:12104,distanceMkm:108.2,nearestMkm:107.5,farthestMkm:108.9,yearDays:224.7,spinHours:-5832.5,dayHours:2802,tiltDeg:177.4,meanTempC:464,pressureBar:92,moons:0,rings:!1,orbit:{a:.72333566,e:.00677672,i:3.39467605,L:181.9790995,peri:131.60246718,node:76.67984255,rate:58517.81538729},sources:b},{id:"earth",name:"Earth",kind:"Rocky planet",diameterKm:12756,distanceMkm:149.6,nearestMkm:147.1,farthestMkm:152.1,yearDays:365.256,spinHours:23.9345,dayHours:24,tiltDeg:23.4,meanTempC:15,pressureBar:1,moons:1,rings:!1,orbit:{a:1.00000261,e:.01671123,i:-1531e-8,L:100.46457166,peri:102.93768193,node:0,rate:35999.37244981},sources:b},{id:"moon",name:"Moon",kind:"Moon of Earth",diameterKm:3475,distanceMkm:.384,nearestMkm:.363,farthestMkm:.406,yearDays:27.3,spinHours:655.7,dayHours:708.7,tiltDeg:6.7,meanTempC:-20,pressureBar:0,moons:0,rings:!1,orbit:null,sources:["factSheet"]},{id:"mars",name:"Mars",kind:"Rocky planet",diameterKm:6792,distanceMkm:228,nearestMkm:206.7,farthestMkm:249.3,yearDays:687,spinHours:24.6,dayHours:24.7,tiltDeg:25.2,meanTempC:-65,pressureBar:.01,moons:2,rings:!1,orbit:{a:1.52371034,e:.0933941,i:1.84969142,L:-4.55343205,peri:-23.94362959,node:49.55953891,rate:19140.30268499},sources:b},{id:"jupiter",name:"Jupiter",kind:"Gas giant",diameterKm:142984,distanceMkm:778.5,nearestMkm:740.6,farthestMkm:816.4,yearDays:4331,spinHours:9.9,dayHours:9.9,tiltDeg:3.1,meanTempC:-110,pressureBar:null,moons:115,rings:!0,orbit:{a:5.202887,e:.04838624,i:1.30439695,L:34.39644051,peri:14.72847983,node:100.47390909,rate:3034.74612775},sources:b},{id:"saturn",name:"Saturn",kind:"Gas giant",diameterKm:120536,distanceMkm:1432,nearestMkm:1357.6,farthestMkm:1506.5,yearDays:10747,spinHours:10.7,dayHours:10.7,tiltDeg:26.7,meanTempC:-140,pressureBar:null,moons:293,rings:!0,orbit:{a:9.53667594,e:.05386179,i:2.48599187,L:49.95424423,peri:92.59887831,node:113.66242448,rate:1222.49362201},sources:b},{id:"uranus",name:"Uranus",kind:"Ice giant",diameterKm:51118,distanceMkm:2867,nearestMkm:2732.7,farthestMkm:3001.4,yearDays:30589,spinHours:-17.2,dayHours:17.2,tiltDeg:97.8,meanTempC:-195,pressureBar:null,moons:29,rings:!0,orbit:{a:19.18916464,e:.04725744,i:.77263783,L:313.23810451,peri:170.9542763,node:74.01692503,rate:428.48202785},sources:b},{id:"neptune",name:"Neptune",kind:"Ice giant",diameterKm:49528,distanceMkm:4515,nearestMkm:4471.1,farthestMkm:4558.9,yearDays:59800,spinHours:16.1,dayHours:16.1,tiltDeg:28.3,meanTempC:-200,pressureBar:null,moons:16,rings:!0,orbit:{a:30.06992276,e:.00859048,i:1.77004347,L:-55.12002969,peri:44.96476227,node:131.78422574,rate:218.45945325},sources:b},{id:"pluto",name:"Pluto",kind:"Dwarf planet",diameterKm:2376,distanceMkm:5906.4,nearestMkm:4436.8,farthestMkm:7375.9,yearDays:90560,spinHours:-153.3,dayHours:153.3,tiltDeg:119.5,meanTempC:-225,pressureBar:1e-5,moons:5,rings:!1,orbit:{a:39.48211675,e:.2488273,i:17.14001206,L:238.92903833,peri:224.06891629,node:110.30393684,rate:145.20780515},sources:["factSheet","moonTable","plutoElements"]}];a.s(["U",0,a=>c.find(b=>b.id===a),"f",0,c])},28639,a=>{var b=a.i(90072),c=a.i(54741),d=a.i(79291),e=a.i(36163),f=a.i(53954),g=a.i(95599),h=a.i(76740),i=a.i(58378);let j=`
${i.K}
${i.x}
layout(location = 0) out vec4 outLand;
layout(location = 1) out vec4 outHigh;
const vec4 SB[19] = vec4[19](vec4(90,150,143,120),vec4(80,163,153,126),vec4(70,184,170,138),vec4(60,196,180,146),vec4(52,205,188,152),vec4(45,199,180,143),vec4(36,214,196,158),vec4(28,208,188,148),vec4(20,222,203,164),vec4(13,214,192,150),vec4(6,232,215,178),vec4(0,236,220,186),vec4(-6,231,213,176),vec4(-13,212,191,150),vec4(-20,221,202,163),vec4(-30,206,187,149),vec4(-45,198,180,144),vec4(-60,190,174,142),vec4(-90,156,148,126));
vec3 band(float la) {
  vec3 c = C(156., 148., 126.);
  for (int i = 0; i < 18 + uZero; i++) if (la <= SB[i].x && la >= SB[i + 1].x) {
    float t = (SB[i].x - la) / (SB[i].x - SB[i + 1].x); t = t * t * (3.0 - 2.0 * t);
    c = mix(C(SB[i].y, SB[i].z, SB[i].w), C(SB[i + 1].y, SB[i + 1].z, SB[i + 1].w), t);
  }
  return c;
}
void main() {
  vec3 q = begin(gl_FragCoord.xy);
  for (int i = 0; i < 3 + uZero; i++) q = curlStep(q, vec3(8.0, 8.0, 26.0), 0.0008, 3);
  EDDY[0] = vec4(34.0, 90.0, 0.20, 4.0); EDDY[1] = vec4(95.0, 230.0, 0.20, 4.0); EDDY[2] = vec4(270.0, 560.0, 0.18, 3.0); q = churn(q, 3, 1.0);
  squeezed(q);
  float la = latDeg(q) + 0.9 * fbm(q * vec3(3.0, 3.0, 40.0), 5, 0.55, 40.0);
  float f = fbm(q * vec3(3.0, 3.0, 95.0), 5, 0.6, 95.0), wisp = fbm(q * vec3(14.0, 14.0, 260.0) + 5.0, 4, 0.58, 260.0);
  outLand = vec4(sqrt(clamp(band(la) * (1.0 + 0.10 * f + 0.09 * wisp), 0.0, 1.0)), 1.0);
  outHigh = vec4(0.0);
}
`,k=`
${i.K}
uniform float uSize;
out vec4 outColor;
float n1(float x, float s) { return noise(vec3(x, s, 0.37)); }
void main() {
  float k = mix(RING_IN, RING_OUT, gl_FragCoord.x / uSize), a = 0.0;
  float f = 0.5 * n1(k * 0.0011, 1.0) + 0.35 * n1(k * 0.0042, 2.0) + 0.28 * n1(k * 0.013, 3.0) + 0.2 * n1(k * 0.035, 4.0);
  vec3 col = C(196., 180., 152.);
  if (k < 66900.0 || k > 140600.0) a = 0.0;
  else if (k < 74600.0) a = 0.012;                                                     // D ring
  else if (k < 92000.0) {                                                              // C ring
    float t = (k - 74658.0) / 17342.0;
    a = 0.07 + 0.13 * t + 0.09 * f + 0.10 * ss(0.35, 0.6, n1(k * 0.0024, 9.0)); col = C(142., 130., 114.);
  } else if (k < 117580.0) {                                                           // B ring
    float t = (k - 92000.0) / 25580.0;
    a = 0.74 + 0.20 * ss(0.1, 0.5, t) + 0.30 * f * (1.0 - 0.4 * t); col = mix(C(192., 174., 142.), C(226., 210., 180.), cl(0.55 + 0.9 * f));
  } else if (k < 122170.0) {                                                           // Cassini Division
    a = 0.07 + 0.08 * (f + 0.4) + 0.10 * g1(k - 120100.0, 500.0); col = C(150., 140., 124.);
    if (k < 117900.0) a = 0.01;
  } else if (k < 136775.0) {                                                           // A ring, Encke and Keeler gaps
    float t = (k - 122170.0) / 14605.0;
    a = 0.60 - 0.10 * t + 0.16 * f; col = mix(C(190., 176., 152.), C(206., 194., 170.), cl(0.5 + f));
    if (abs(k - 133589.0) < 190.0) a = 0.004;
    if (abs(k - 136505.0) < 45.0) a = 0.02;
  } else if (abs(k - 140180.0) < 110.0) a = 0.16;                                      // F ring
  a = cl(a);
  outColor = vec4(col * a, a);
}
`,l=`
${i.K}
${f.W}
in vec3 vP;
uniform vec3 uCam, uSun;
uniform samplerCube uSurf;
uniform sampler2D uRings;
uniform float uGain, uTime, uFlash, uWave;
out vec4 outColor;
const float FLAT = 1.0 / (1.0 - 0.098), RADIUS = 60268.0;
const vec3 SUN = vec3(3.1, 3.03, 2.95);

vec4 ringAt(float r, float blur) {
  float u = (r * RADIUS - RING_IN) / (RING_OUT - RING_IN);
  if (u <= 0.0 || u >= 1.0) return vec4(0.0);
  return textureLod(uRings, vec2(u, 0.5), max(log2(blur * RADIUS / (RING_OUT - RING_IN) * RING_TEXELS) - 0.4, 0.0));
}
float planetShadow(vec3 q) {
  vec3 a = q * vec3(1.0, 1.0, FLAT), t = uSun * vec3(1.0, 1.0, FLAT);
  float B = dot(a, t), D = B * B - dot(t, t) * (dot(a, a) - 1.0);
  return B < 0.0 && D > 0.0 ? ss(0.10, 0.0, sqrt(D)) : 1.0;
}
vec4 ringLight(vec3 q, float r, float w, vec3 d) {
  vec4 R = ringAt(r, w);
  if (R.a <= 0.0005) return vec4(0.0);
  vec3 rc = R.rgb / R.a; float a = R.a;
  float op = cl(1.0 - pow(max(1.0 - a, 0.0), 1.0 / (abs(d.z) * 2.2 + 0.35)));
  float grain = 1.0 + 0.10 * noise(vec3(q.xy * 40.0, 0.0)) * ss(0.02, 0.005, w);
  float bright = 0.30 + 0.10 * a;
  // seen from the unlit side only the light that leaks through is left: thin rings glow, thick ones go dark
  if (-d.z * uSun.z < 0.0) bright = 0.42 * a * (1.0 - a) + 0.030;
  // a wave of light runs outwards through the rings after every flash
  float x = (r - 1.05 - 1.45 * uWave) / (0.06 + 0.08 * uWave);
  bright *= 1.0 + (1.0 - uWave) * (2.8 * exp(-x * x) - 0.5 * exp(-pow(x + 1.9, 2.0))) + 0.12 * uFlash;
  // countless pieces of ice: now and then one catches the Sun
  float turn = uTime * 0.05 / (r * sqrt(r)), cs = cos(turn), sn = sin(turn); vec2 ice = vec2(cs * q.x + sn * q.y, cs * q.y - sn * q.x) * 42.0, cell = floor(ice);
  uint n = hsh(ivec3(ivec2(cell), 3), 21u); float own = rnd(n); vec2 at = ice - cell - 0.25 - 0.5 * vec2(rnd(n), rnd(n));
  float glint = pow(max(sin(uTime * (0.7 + 1.3 * own) + own * 90.0), 0.0), 40.0) * step(own, 0.22) * exp(-dot(at, at) * 60.0) * ss(0.03, 0.008, w);
  bright += glint * a * (1.7 + 3.0 * uFlash);
  return vec4(rc * SUN * bright * planetShadow(q) * grain * op, op);
}

void main() {
  vec3 o = uCam, d = normalize(vP - uCam), s = uSun;
  vec3 os = o * vec3(1.0, 1.0, FLAT), ds = d * vec3(1.0, 1.0, FLAT);
  float A = dot(ds, ds), B = dot(os, ds), rc = length(os - ds * (B / A)), px = max(fwidth(rc), 1e-6);
  float cover = cl((1.0 - rc) / px + 0.5);
  float tS = (-B - sqrt(max(B * B - A * (dot(os, os) - 1.0), 0.0))) / A;

  float tr = abs(d.z) > 1e-6 ? -o.z / d.z : -1.0;
  vec3 q = o + d * tr; float rr = length(q.xy), w = length(vec2(dFdx(rr), dFdy(rr)));
  vec4 ring = tr > 0.0 && rr < 2.4 ? ringLight(q, rr, w, d) : vec4(0.0);

  vec3 cs = vec3(0.0), p = normalize(os + ds * tS), pp = p / vec3(1.0, 1.0, FLAT);
  // where sunlight on its way to this point passes the ring plane
  float hr = length((pp + s * (-pp.z / (abs(s.z) < 1e-4 ? 1e-4 : s.z))).xy), hw = min(fwidth(hr), 0.05);
  vec4 S = vec4(0.0), none = vec4(0.0); vec3 dx = dFdx(p), dy = dFdy(p), up = normalize(p * vec3(1.0, 1.0, FLAT));
  if (cover > 0.0 && closeUp(pp, up, S, none) < 1.0) { S = textureGrad(uSurf, p, dx, dy); closeUp(pp, up, S, none); }
  vec3 a = S.rgb * S.rgb;
  if (cover > 0.0) {
    vec3 N = normalize(p * vec3(1.0, 1.0, FLAT));
    float mu = max(dot(N, -d), 0.0), g0 = dot(N, s);
    float f = pow(cl(g0), 0.92) * pow(mu + 0.02, 0.24) * ss(-0.02, 0.12, g0);
    cs = a * SUN * f * 0.42;
    if (s.z * pp.z < 0.0) cs *= 1.0 - 0.93 * ringAt(hr, 0.004 + hw).a;
    // faint light the rings throw back onto the night side
    cs += a * vec3(0.0085, 0.0078, 0.0066) * ss(0.25, -0.05, g0) * ss(0.02, 0.5, pp.z * sign(s.z)) * mu;
    float lit = ss(-0.35, 0.5, g0);
    cs = mix(cs, C(210., 200., 180.) * 0.55 * lit, exp(-(1.0 - min(rc, 1.0)) / 0.006 * 0.55) * 0.35);
  }
  bool front = tr > 0.0 && tr < tS;
  vec4 col = front ? vec4(0.0) : ring;
  col = col * (1.0 - cover) + vec4(cs, 1.0) * cover;
  if (front) col = col * (1.0 - ring.a) + ring;
  outColor = vec4(min(col.rgb, vec3(30.0)) * uGain, col.a);
}
`;var m=a.i(47230),n=a.i(30867);let o="66000.0",p="141000.0";class q extends n.B{id="saturn";view=c.f.saturn;mesh;titan;cubes=[];rings;trash=[];spin=0;inverse=new b.nd;sun=new b.cE(...c.f.saturn.sun).normalize();gone=!1;close=null;constructor(a){super(a),this.rings=a.surfaces.sheet(a.quality.ring,1,b.W1,b.HN);let c=(0,g.n)(h.h,l,{transparent:!0,blending:b.UM,blendEquation:b.qR,blendSrc:b.Vt,blendDst:b.oL,side:b.tw,defines:{RING_IN:o,RING_OUT:p,RING_TEXELS:`${a.quality.ring}.0`,SOFT:1},uniforms:{uCam:{value:new b.cE},uSun:{value:new b.cE},uSurf:{value:null},uRings:{value:this.rings.texture},uGain:{value:this.view.gain},uTime:{value:0},uFlash:{value:0},uWave:{value:1},...a.close.uniforms}});this.mesh=new b.kE(new b.kG(4.72,4.72,1.86),c),this.mesh.frustumCulled=!1,this.titan=new m.f(a,{kind:"titan",place:new b.cE(-3.79,.66,-4),radius:.08,sun:this.sun,facing:new b.as,gain:.8}),this.scene.add(this.mesh,this.titan.mesh)}async prepare(){let{surfaces:a,quality:b}=this.maker,c=(0,g.n)(h.K,k,{defines:{RING_IN:o,RING_OUT:p},uniforms:{uSize:{value:b.ring}}}),d=(0,g.n)(h.K,j,{uniforms:(0,f.L)()});if(this.trash.push(c,d),await Promise.all([a.compile(c),a.compile(d)]),this.gone)return;this.queue([{cost:.5,run:()=>a.draw(c,this.rings)}]);let e=b=>{let c=a.cube(b);this.cubes.push(c);let e=[];for(let f=0;f<6;f++)e.push(...a.tiles(d,c,f,b,b,1.6,()=>{d.uniforms.uSize.value=b}));e.push(a.shrinkCopies(c),{cost:.1,run:()=>{for(this.mesh.material.uniforms.uSurf.value=c.texture;this.cubes[0]!==c;)this.cubes.shift().dispose();this.visible=!0}}),this.queue(e)};e(192),this.close={steps:[{material:d,to:"land",cost:2.2}],turn:this.mesh.quaternion,oval:1/.902},e(b.saturn)}subject(){return this.visible?this.close:null}clean(){this.trash.forEach(a=>a.dispose()),this.trash=[]}update({camera:a,dt:c,tall:f,near:g,time:h,flash:i,wave:j}){this.spin+=e.U.turn((0,d.U)("saturn").spinHours,c)*(0,n.E)(g);let k=this.view;this.mesh.quaternion.copy((0,n.N)(k.lat,k.lon,f?k.tall.roll:k.wide.roll)).multiply(new b.as().setFromAxisAngle(new b.cE(0,0,1),this.spin)),this.mesh.updateMatrixWorld(!0);let l=this.mesh.material.uniforms;l.uCam.value.copy(a.position).applyMatrix4(this.inverse.copy(this.mesh.matrixWorld).invert()),l.uSun.value.copy(this.sun).applyQuaternion(this.mesh.quaternion.clone().invert()),l.uTime.value=h%3600,l.uFlash.value=i,l.uWave.value=j,this.titan.update(a,a.position.length())}dispose(){this.gone=!0,this.maker.queue.drop(this.jobs),this.clean(),this.cubes.forEach(a=>a.dispose()),this.rings.dispose(),this.titan.dispose(),this.mesh.material.dispose(),this.mesh.geometry.dispose()}}a.s(["Saturn",0,q],28639)},47230,a=>{var b=a.i(90072),c=a.i(95599),d=a.i(76740),e=a.i(58378);let f=`
${e.K}
${e.r}
${e.W}
uniform float uSize;
out vec4 outColor;
const vec4 MA[14] = vec4[14](vec4(33,-16,17,18),vec4(28,17,10,11),vec4(8,31,11,13),vec4(17,59,6.5,8),vec4(-8,51,11,7),vec4(-15,35,5.5,5.5),vec4(-24,-39,6.5,6.5),vec4(-21,-17,10,12),vec4(18,-57,22,15),vec4(-3,-45,10,14),vec4(56,1,4,28),vec4(7,-31,7,9),vec4(13,3,4,5),vec4(-10,-23,6,7));
const float MB[14] = float[14](1.,1.,1.,1.,.95,.9,1.,.95,.95,.9,.75,.7,.8,.85);
const vec4 RA[6] = vec4[6](vec4(-43,-11,.62,3),vec4(10,-20,.20,5),vec4(8,-38,.15,7),vec4(23.7,-47.5,.10,9),vec4(-9,61,.13,2),vec4(16,30,.05,4));
const float RB[6] = float[6](.85,.6,.6,.9,.6,.4);
float rays(vec3 p, vec4 R) {
  vec3 c = LL(R.x, R.y); float d = acos(clamp(dot(p, c), -1.0, 1.0));
  if (d > R.z * 4.0) return 0.0;
  vec3 t = normalize(cross(vec3(0, 0, 1), c)), b = cross(c, t); float an = atan(dot(p, b), dot(p, t));
  vec2 k = vec2(cos(an), sin(an));
  float n = noise(vec3(k.x * 4.5 + R.w, k.y * 4.5, R.w * 1.7)) + 0.6 * noise(vec3(k.x * 13.0 + R.w, k.y * 13.0, 4.0)) + 0.35 * noise(vec3(k.x * 30.0, k.y * 30.0 + R.w, d * 9.0));
  return ss(-0.05, 0.75, n) * exp(-d / R.z) * (1.0 + 0.5 * fbm(p * 30.0, 3, 0.6)) + exp(-d * d / (R.z * R.z * 0.05)) * 0.7;
}
void main() {
  vec3 p = normalize(cubeDir((gl_FragCoord.xy - 1.0) / uSize * 2.0 - 1.0));
  vec3 w = normalize(p + warp3(p * 4.0, vec3(9, 1, 4), vec3(3, 8, 2), 5, 0.5) * 0.16);
  float m = 0.0, fr = 0.0, no = 0.0, h = 0.0;
  for (int i = 0; i < 14 + uZero; i++) m = max(m, ss(0.30, 0.52, blob(w, MA[i].x, MA[i].y, MA[i].z, MA[i].w)) * MB[i]);
  float k = 1.0 - 0.86 * m;
  h += craters(p, 3.2, 11u, 0.55 * k + 0.03, no) * 0.55 * (1.0 - 0.7 * m);
  h += craters(p, 7.0, 12u, 0.7 * k + 0.05, no) * 0.8;
  h += craters(p, 16.0, 13u, 0.75 * k + 0.1, fr) * 0.9;
  h += craters(p, 38.0, 14u, 0.7 * k + 0.16, fr);
  h += fbm(p * 24.0, 6, 0.55) * 0.0035 * (1.0 - 0.75 * m) - m * 0.004;
  float n = fbm(p * 9.0, 7, 0.6), n2 = fbm(p * 3.0, 4, 0.5);
  float a = mix(0.150 * (1.0 + 0.55 * n + 0.2 * n2), 0.060 * (1.0 + 0.5 * n), m), r = 0.0;
  for (int i = 0; i < 6 + uZero; i++) r += rays(p, RA[i]) * RB[i];
  outColor = vec4(a + 0.115 * cl(r) + 0.05 * cl(fr), 0.0, 0.0, h);
}
`,g=`
${e.K}
${e.W}
uniform float uSize;
uniform sampler2D uLand;
out vec4 outColor;
vec3 at(ivec2 q) { return normalize(cubeDir((vec2(q) + 0.5) / uSize * 2.0 - 1.0)); }
void main() {
  ivec2 q = ivec2(gl_FragCoord.xy);
  vec3 n = at(q), tx = at(q + ivec2(1, 0)) - at(q - ivec2(1, 0)), ty = at(q + ivec2(0, 1)) - at(q - ivec2(0, 1));
  float hx = texelFetch(uLand, q + ivec2(2, 1), 0).a - texelFetch(uLand, q + ivec2(0, 1), 0).a;
  float hy = texelFetch(uLand, q + ivec2(1, 2), 0).a - texelFetch(uLand, q + ivec2(1, 0), 0).a;
  vec3 g = (hx * cross(ty, n) + hy * cross(n, tx)) / dot(n, cross(tx, ty));
  vec3 T = normalize(cross(abs(n.z) < 0.9999 ? vec3(0, 0, 1) : vec3(1, 0, 0), n));
  outColor = vec4(sqrt(cl(texelFetch(uLand, q + 1, 0).r)), clamp(vec2(dot(g, T), dot(g, cross(n, T))) * 0.4, -0.5, 0.5) + 0.5, 1.0);
}
`,h=`
${e.K}
in vec3 vP;
uniform vec3 uCam, uSun;
uniform samplerCube uSurf;
uniform float uGain;
out vec4 outColor;
void main() {
  vec3 o = uCam, d = normalize(vP - uCam), s = uSun;
  float b = dot(o, d); vec3 near = o - d * b; float rc = length(near), px = max(fwidth(rc), 1e-6);
  float cover = cl((1.0 - rc) / px + 0.5);
  vec3 N = normalize(o + d * (-b - sqrt(max(1.0 - rc * rc, 0.0))));
  float mu = max(dot(N, -d), 0.0), g0 = dot(N, s);
  const vec3 SUN = vec3(3.1, 3.03, 2.95);
#ifdef MOON
  vec4 M = texture(uSurf, N);
  vec3 T = normalize(cross(vec3(0.0, 0.0, 1.0), N) + vec3(1e-5, 0.0, 0.0)); vec2 sl = (M.gb - 0.5) / 0.4 * 0.72;
  float nl = max(dot(normalize(N - T * sl.x - cross(N, T) * sl.y), s), 0.0) * ss(-0.03, 0.05, g0);
  float f = (1.24 * nl / (nl + mu + 0.02) + 0.38 * nl) * ss(0.0, 0.08, g0);
  vec3 c = M.r * M.r * vec3(1.0, 0.955, 0.89) * SUN * f * 1.9;
  outColor = vec4(c * uGain * cover, cover);
#else
  float la = asin(clamp(N.z, -1.0, 1.0));
  vec3 a = mix(C(214., 160., 82.), C(226., 178., 102.), ss(-0.4, 0.6, la));
  vec3 c = a * SUN * pow(cl(g0), 0.92) * pow(mu + 0.02, 0.24) * ss(-0.02, 0.12, g0) * 0.42;
  // Titan's high blue haze
  float lit = ss(-0.35, 0.5, dot(normalize(near), s)), halo = exp(-max(rc - 1.0, 0.0) / 0.045 * 2.2) * lit * 0.42;
  outColor = vec4(mix(C(190., 150., 200.) * halo, c, cover) * uGain, mix(halo, 1.0, cover));
#endif
}
`;a.s(["f",0,class{maker;options;mesh;surface;inverse;constructor(a,e){this.maker=a,this.options=e,this.inverse=new b.nd;let f=(0,c.n)(d.h,h,{transparent:!0,blending:b.UM,blendEquation:b.qR,blendSrc:b.Vt,blendDst:b.oL,side:b.tw,defines:"moon"===e.kind?{MOON:1}:{},uniforms:{uCam:{value:new b.cE},uSun:{value:new b.cE},uSurf:{value:null},uGain:{value:e.gain}}});this.mesh=new b.kE(new b.Pg(1.2,3),f),this.mesh.position.copy(e.place),this.mesh.scale.setScalar(e.radius),this.mesh.quaternion.copy(e.facing),this.mesh.frustumCulled=!1,this.mesh.visible="moon"!==e.kind,this.mesh.updateMatrixWorld(!0),this.inverse.copy(this.mesh.matrixWorld).invert(),f.uniforms.uSun.value.copy(e.sun).normalize().applyQuaternion(e.facing.clone().invert())}async prepare(a){if("moon"!==this.options.kind)return;let b=this.maker.surfaces,e=(0,c.n)(d.K,f,{uniforms:{uFace:{value:0},uSize:{value:256}}}),h=(0,c.n)(d.K,g,{uniforms:{uFace:{value:0},uSize:{value:256},uLand:{value:null}}});await Promise.all([b.compile(e),b.compile(h)]);let i=b.flat(258,258),j=b.cube(256);this.surface=j,h.uniforms.uLand.value=i.texture;let k=[];for(let a=0;a<6;a++)k.push(...b.tiles(e,i,0,258,258,2,()=>{e.uniforms.uFace.value=a})),k.push(...b.tiles(h,j,a,256,256,.05));k.push(b.shrinkCopies(j),{cost:.1,run:()=>{this.mesh.material.uniforms.uSurf.value=j.texture,this.mesh.visible=!0,[e,h,i].forEach(a=>a.dispose())}}),a(k)}update(a,b){this.mesh.renderOrder=a.position.distanceTo(this.mesh.position)>b?-1:1,this.mesh.material.uniforms.uCam.value.copy(a.position).applyMatrix4(this.inverse)}dispose(){this.surface?.dispose(),this.mesh.material.dispose(),this.mesh.geometry.dispose()}}],47230)},30867,a=>{var b=a.i(90072);a.s(["B",0,class{maker;scene;jobs;total;left;visible;constructor(a){this.maker=a,this.scene=new b.P6,this.jobs=new Set,this.total=0,this.left=0,this.visible=!1}subject(){return null}get progress(){return this.total?1-this.left/this.total:0}get finished(){return this.total>0&&0===this.left}queue(a){let b=a.map(a=>{let b={cost:a.cost,run:()=>{a.run(),this.jobs.delete(b),this.left-=a.cost,this.jobs.size||(this.left=0)}};return this.jobs.add(b),this.total+=a.cost,this.left+=a.cost,b});this.maker.queue.add(b)}},"C",0,function(a,b,c,d){if(b)return a.copy(b);let e=c.clone().normalize();for(let b=0;b<40&&(a.set(2*Math.random()-1,2*Math.random()-1,2*Math.random()-1).normalize(),!(a.dot(e)>.25&&a.dot(d)>.15));b++);return a},"E",0,a=>1-.92*a,"N",0,function(a,c,d){let e,f,g=(e=a*Math.PI/180,f=c*Math.PI/180,new b.cE(Math.cos(e)*Math.cos(f),Math.cos(e)*Math.sin(f),Math.sin(e))),h=new b.cE(0,0,1).cross(g).normalize(),i=g.clone().cross(h),j=d*Math.PI/180,k=Math.cos(j),l=Math.sin(j),m=h.clone().multiplyScalar(k).addScaledVector(i,l),n=h.clone().multiplyScalar(-l).addScaledVector(i,k);return new b.as().setFromRotationMatrix(new b.nd().makeBasis(m,n,g).transpose())}])}]);})()