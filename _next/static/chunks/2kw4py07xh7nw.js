(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,79291,a=>{let b=["factSheet","moonTable","elements"],c=[{id:"sun",name:"Sun",kind:"Star",diameterKm:1391400,distanceMkm:null,nearestMkm:null,farthestMkm:null,yearDays:null,spinHours:609.12,dayHours:null,tiltDeg:7.25,meanTempC:null,pressureBar:null,moons:null,rings:!1,orbit:null,sources:["sunSheet"]},{id:"mercury",name:"Mercury",kind:"Rocky planet",diameterKm:4879,distanceMkm:57.9,nearestMkm:46,farthestMkm:69.8,yearDays:88,spinHours:1407.6,dayHours:4222.6,tiltDeg:.034,meanTempC:167,pressureBar:0,moons:0,rings:!1,orbit:{a:.38709927,e:.20563593,i:7.00497902,L:252.2503235,peri:77.45779628,node:48.33076593,rate:149472.67411175},sources:b},{id:"venus",name:"Venus",kind:"Rocky planet",diameterKm:12104,distanceMkm:108.2,nearestMkm:107.5,farthestMkm:108.9,yearDays:224.7,spinHours:-5832.5,dayHours:2802,tiltDeg:177.4,meanTempC:464,pressureBar:92,moons:0,rings:!1,orbit:{a:.72333566,e:.00677672,i:3.39467605,L:181.9790995,peri:131.60246718,node:76.67984255,rate:58517.81538729},sources:b},{id:"earth",name:"Earth",kind:"Rocky planet",diameterKm:12756,distanceMkm:149.6,nearestMkm:147.1,farthestMkm:152.1,yearDays:365.256,spinHours:23.9345,dayHours:24,tiltDeg:23.4,meanTempC:15,pressureBar:1,moons:1,rings:!1,orbit:{a:1.00000261,e:.01671123,i:-1531e-8,L:100.46457166,peri:102.93768193,node:0,rate:35999.37244981},sources:b},{id:"moon",name:"Moon",kind:"Moon of Earth",diameterKm:3475,distanceMkm:.384,nearestMkm:.363,farthestMkm:.406,yearDays:27.3,spinHours:655.7,dayHours:708.7,tiltDeg:6.7,meanTempC:-20,pressureBar:0,moons:0,rings:!1,orbit:null,sources:["factSheet"]},{id:"mars",name:"Mars",kind:"Rocky planet",diameterKm:6792,distanceMkm:228,nearestMkm:206.7,farthestMkm:249.3,yearDays:687,spinHours:24.6,dayHours:24.7,tiltDeg:25.2,meanTempC:-65,pressureBar:.01,moons:2,rings:!1,orbit:{a:1.52371034,e:.0933941,i:1.84969142,L:-4.55343205,peri:-23.94362959,node:49.55953891,rate:19140.30268499},sources:b},{id:"jupiter",name:"Jupiter",kind:"Gas giant",diameterKm:142984,distanceMkm:778.5,nearestMkm:740.6,farthestMkm:816.4,yearDays:4331,spinHours:9.9,dayHours:9.9,tiltDeg:3.1,meanTempC:-110,pressureBar:null,moons:115,rings:!0,orbit:{a:5.202887,e:.04838624,i:1.30439695,L:34.39644051,peri:14.72847983,node:100.47390909,rate:3034.74612775},sources:b},{id:"saturn",name:"Saturn",kind:"Gas giant",diameterKm:120536,distanceMkm:1432,nearestMkm:1357.6,farthestMkm:1506.5,yearDays:10747,spinHours:10.7,dayHours:10.7,tiltDeg:26.7,meanTempC:-140,pressureBar:null,moons:293,rings:!0,orbit:{a:9.53667594,e:.05386179,i:2.48599187,L:49.95424423,peri:92.59887831,node:113.66242448,rate:1222.49362201},sources:b},{id:"uranus",name:"Uranus",kind:"Ice giant",diameterKm:51118,distanceMkm:2867,nearestMkm:2732.7,farthestMkm:3001.4,yearDays:30589,spinHours:-17.2,dayHours:17.2,tiltDeg:97.8,meanTempC:-195,pressureBar:null,moons:29,rings:!0,orbit:{a:19.18916464,e:.04725744,i:.77263783,L:313.23810451,peri:170.9542763,node:74.01692503,rate:428.48202785},sources:b},{id:"neptune",name:"Neptune",kind:"Ice giant",diameterKm:49528,distanceMkm:4515,nearestMkm:4471.1,farthestMkm:4558.9,yearDays:59800,spinHours:16.1,dayHours:16.1,tiltDeg:28.3,meanTempC:-200,pressureBar:null,moons:16,rings:!0,orbit:{a:30.06992276,e:.00859048,i:1.77004347,L:-55.12002969,peri:44.96476227,node:131.78422574,rate:218.45945325},sources:b},{id:"pluto",name:"Pluto",kind:"Dwarf planet",diameterKm:2376,distanceMkm:5906.4,nearestMkm:4436.8,farthestMkm:7375.9,yearDays:90560,spinHours:-153.3,dayHours:153.3,tiltDeg:119.5,meanTempC:-225,pressureBar:1e-5,moons:5,rings:!1,orbit:{a:39.48211675,e:.2488273,i:17.14001206,L:238.92903833,peri:224.06891629,node:110.30393684,rate:145.20780515},sources:["factSheet","moonTable","plutoElements"]}];a.s(["U",0,a=>c.find(b=>b.id===a),"f",0,c])},94573,a=>{var b=a.i(90072),c=a.i(89970),d=a.i(79291),e=a.i(36163),f=a.i(53954),g=a.i(95599),h=a.i(76740),i=a.i(58378);let j=`
const vec4 SP[12] = vec4[12](vec4(.18,.30,.040,0.),vec4(.25,.265,.022,0.),vec4(.12,.335,.014,0.),vec4(-.34,.27,.028,1.),vec4(-.40,.30,.013,1.),vec4(.42,-.24,.030,2.),vec4(.36,-.21,.014,2.),vec4(-.10,-.28,.017,3.),vec4(.62,.22,.030,4.),vec4(-.55,-.26,.034,5.),vec4(-.48,-.24,.016,5.),vec4(.05,.24,.024,6.));
// the last four sit on the far side
vec3 spotAt(int i) { vec2 q = SP[i].xy; return vec3(q, sqrt(1.0 - dot(q, q)) * (i > 7 ? -1.0 : 1.0)); }
`,k=`
${i.K}
${i.x}
${j}
layout(location = 0) out vec4 outLand;
layout(location = 1) out vec4 outHigh;
void main() {
  vec3 p = begin(gl_FragCoord.xy), w = p + warp3(p * 7.0, vec3(3, 3, 1), vec3(8, 1, 4), 5, 0.6, 7.0) * 0.05;
  float um = 0.0, pe = 0.0, edge = 0.7 * fbm(p * 40.0, 4, 0.6, 40.0);
  for (int i = 0; i < 12 + uZero; i++) {
    vec3 c = spotAt(i), e = p - c; float d = length(e) / SP[i].z;
    if (d > 3.0) continue;
    // thin fibres point away from the middle of each spot
    vec3 t = normalize(cross(vec3(0, 1, 0), c)), b = cross(c, t); float an = atan(dot(e, b), dot(e, t)), fibre = noise(vec3(cos(an) * 9.0, sin(an) * 9.0, float(i))) + 0.55 * noise(vec3(cos(an) * 26.0, sin(an) * 26.0, float(i) + d * 1.5)) * room(26.0 / SP[i].z);
    d *= 1.0 + edge;
    um = max(um, ss(0.62, 0.40, d)); pe = max(pe, ss(1.18, 0.88, d + 0.22 * fibre) * (0.80 + 0.4 * fibre));
  }
  outHigh = vec4(0.0);
  outLand = vec4(cl(0.5 + 0.9 * fbm(w * 5.0, 7, 0.6, 5.0)), cl(ridged(w * 9.0, 6, 0.6, 9.0)), ss(0.80, 1.02, ridged(w * 3.2 + vec3(7, 2, 4), 4, 0.5, 3.2)), max(cl(pe) * 0.5, 0.5 * step(0.001, um) + 0.5 * um));
}
`,l=`
${i.K}
${i.x}
out vec4 outColor;
float cell(vec3 p, uint sd) {
  ivec3 I = ivec3(floor(p)); float a = 9.0, b = 9.0;
  for (int n = 0; n < 27 + uZero; n++) {
    ivec3 o = I + ivec3(n / 9 - 1, (n / 3) % 3 - 1, n % 3 - 1); uint s = hsh(o, sd); vec3 d = p - vec3(o) - vec3(rnd(s), rnd(s), rnd(s)); float q = dot(d, d);
    if (q < a) { b = a; a = q; } else if (q < b) b = q;
  }
  return sqrt(b) - sqrt(a);
}
void main() {
  vec3 p = begin(gl_FragCoord.xy), w = p + warp3(p * 7.0, vec3(3, 3, 1), vec3(8, 1, 4), 5, 0.6, 7.0) * 0.05;
  vec4 g = vec4(0.0);
  float broad = ss(0.0, 0.5, cell(w * 31.0, 6u)) * 0.20 + 0.25, k = room(330.0);
  for (int i = 0; i < 4 + uZero; i++) {
    float o = float(i) * 3.7; vec3 q = w, z = w;
    for (int j = 0; j < 6 + uZero; j++) { int m = j % 3; float v = noise(p * (j < 3 ? 90.0 : 420.0) + float(m) * 8.5 + o); vec3 e = vec3(m == 0 ? 1.0 : 0.0, m == 1 ? 1.0 : 0.0, m == 2 ? 1.0 : 0.0) * v; if (j < 3) { q += 0.004 * e; z += 0.004 * e; } else z += 0.0011 * e; }
    float v = ss(0.0, 0.42, cell(q * 96.0 + o, uint(5 + i * 2)));
    // from close by every cell turns out to be made of smaller ones, with thin dark lanes between them
    if (k > 0.0) {
      float c = cell(z * 330.0 + o, uint(25 + i * 2)); v = mix(v, 0.42 * v + 0.62 * ss(0.0, 0.30, c) * (0.80 + 0.35 * ss(0.1, 0.8, c)) + 0.10 * noise(p * 1500.0 + o) * room(1500.0), k);
    }
    g[i] = v * 0.55 + broad;
  }
  outColor = g;
}
`,m=`
${i.K}
${i.W}
uniform float uSize;
out vec4 outColor;
void main() {
  vec3 p = normalize(cubeDir(gl_FragCoord.xy / uSize * 2.0 - 1.0)); vec4 s;
  for (int i = 0; i < 4 + uZero; i++) { vec3 o = vec3(0.0, 0.0, float(i) * 0.55); s[i] = ss(-0.35, 0.55, fbm(p * 2.2 + o, 5, 0.55) + 0.35 * fbm(p * 9.0 + o * 2.0, 4, 0.55)); }
  outColor = s;
}
`,n=`
uniform vec3 uCam, uSpot; uniform float uTime, uFlash, uWave, uTrue;
float apart(vec3 a, vec3 b) { return acos(clamp(dot(a, b), -1.0, 1.0)); }
`,o=`
${i.K}
${f.W}
${j}
${n}
in vec3 vP;
uniform samplerCube uField, uGrain, uStreams;
uniform float uPixel;
out vec4 outColor;
void main() {
  vec3 o = uCam, d = normalize(vP - uCam); float b = dot(o, d); vec3 near = o - d * b; float r = length(near), px = max(fwidth(r), 1e-6), cover = cl((1.0 - r) / px + 0.5);
  vec3 c = vec3(0.0), air = vec3(0.0);
  float ahead = step(b, 0.0);
  if (cover > 0.0) {
    vec3 p = normalize(o + d * (-b - sqrt(max(1.0 - r * r, 0.0)))); float mu = max(dot(p, -d), 0.0);
    vec3 dx = dFdx(p), dy = dFdy(p); vec4 F = vec4(0.0), G = vec4(0.0);
    if (closeUp(p, p, F, G) < 1.0) { F = textureGrad(uField, p, dx, dy); G = textureGrad(uGrain, p, dx, dy); closeUp(p, p, F, G); }
    // each pattern lives for about eleven seconds; neighbouring regions are at different ages
    float age = uTime / 11.0 + F.r * 2.2 + F.g * 1.4; vec4 w = max(1.0 - 2.0 * abs(fract(vec4(age, age + 0.25, age + 0.5, age + 0.75)) - 0.5), 0.0); w *= w * w; w /= dot(w, vec4(1.0));
    float grain = dot(G, w), fil = F.g, far = apart(p, uSpot);
    grain = mix(0.62, 0.62 + (grain - 0.62) * 1.35, ss(0.020, 0.004, uPixel * 12.0));
    float glow = 0.0;
    for (int i = 0; i < 12; i++) { vec3 e = p - spotAt(i); glow += exp(-dot(e, e) / (SP[i].z * SP[i].z) * 0.05); }
    float lum = 0.64 + 0.55 * (grain - 0.55) + 0.60 * (F.r - 0.5) / 0.9;
    lum += 0.42 * glow * ss(0.3, 0.75, fil) * (0.6 + 0.8 * (1.0 - mu)) + 0.40 * ss(0.55, 0.95, fil) * (1.0 - mu);
    lum *= 1.0 - 0.45 * F.b * ss(0.2, 0.6, mu) * (1.0 - uTrue);
    // a shock wave from the flare races over the surface, as solar telescopes really see
    float x = (far - 3.2 * uWave) / (0.02 + 0.10 * uWave), left = (1.0 - uWave) * (1.0 - uWave); lum *= 1.0 + left * (0.75 * exp(-x * x) - 0.22 * exp(-(x + 2.0) * (x + 2.0)));
    lum = max(lum, 0.05) * (1.0 - 0.56 * cl(F.a * 2.0)) * (1.0 - 0.62 * cl(F.a * 2.0 - 1.0));
    vec3 ld = 1.0 - vec3(0.55, 0.80, 0.95) * (1.0 - mu);
    vec3 warm = vec3(1.75, 0.92, 0.27) * ld * vec3(lum, pow(lum, 1.45), pow(lum, 2.1));
    vec3 white = vec3(1.55, 1.50, 1.42) * (1.0 - vec3(0.42, 0.50, 0.58) * (1.0 - mu)) * mix(0.93, lum * 1.35, 0.30) * (1.0 - 0.35 * cl(F.a * 2.0)) * (1.0 - 0.5 * cl(F.a * 2.0 - 1.0));
    c = mix(warm, white, uTrue);
    // the flare itself: two ribbons of white light that drift apart
    vec3 t = normalize(cross(vec3(0.0, 1.0, 0.0), uSpot) + vec3(1e-4, 0.0, 0.0)), up = cross(uSpot, t); vec2 q = vec2(dot(p, t), dot(p, up)) + 0.012 * vec2(noise(p * 40.0), noise(p * 40.0 + 5.0));
    float gap = 0.012 + 0.05 * uWave, y1 = (q.y - gap - 0.35 * q.x) / 0.0075, y2 = (q.y + gap - 0.35 * q.x) / 0.0075, lie = exp(-q.x * q.x * 420.0) * step(0.0, dot(p, uSpot));
    c += vec3(2.6, 2.1, 1.4) * uFlash * (lie * (exp(-y1 * y1) + exp(-y2 * y2)) * (0.6 + 0.8 * fil) + 0.16 * exp(-far * far * 60.0));
  }
  if (cover < 1.0 && ahead > 0.0) {
    vec3 n = near / max(r, 1e-5); float shift = r * 0.62 - uTime * 0.030; vec4 S = texture(uStreams, n), w = max(1.0 - 4.0 * abs(fract(vec4(shift, shift + 0.25, shift + 0.5, shift + 0.75)) - 0.5), 0.0);
    float st = dot(S, w) / max(dot(w, vec4(1.0)), 1e-4), eq = 0.75 + 0.35 * sqrt(max(1.0 - n.y * n.y, 0.0)), side = apart(n, normalize(uSpot - d * dot(uSpot, d)));
    float I = (0.55 * pow(r, -9.0) + 0.17 * pow(r, -3.6) * (0.25 + 1.5 * st)) * eq * (1.0 + 0.9 * uFlash * exp(-side * side * 5.0));
    // now and then the flare throws a bubble of gas into space
    float limb = ss(0.75, 0.25, abs(dot(uSpot, d))), front = (r - 1.0 - 2.1 * uWave - 0.10 * noise(n * 9.0)) / (0.05 + 0.16 * uWave);
    I += limb * (1.0 - uWave) * step(0.004, uWave) * 0.20 * exp(-side * side * clamp(7.0 + 3.0 * front, 3.0, 20.0)) * (exp(-front * front) + 0.35 * ss(0.5, -2.5, front) * (0.6 + 0.8 * st));
    air = vec3(1.0, 0.86, 0.68) * I * 0.55 + mix(vec3(1.0, 0.45, 0.16), vec3(1.0, 0.62, 0.55) * 0.7, uTrue) * 1.1 * exp(-(r - 1.0) * 70.0);
    air = mix(air, vec3(dot(air, vec3(0.4))) * vec3(1.0, 1.0, 1.04), uTrue * 0.7);
  }
  outColor = vec4(mix(air, c, cover), mix(cl(dot(air, vec3(0.5))), 1.0, cover));
}
`,p=`
in vec4 aFoot, aShape;
uniform vec3 uCam;
out vec2 vQ; out vec3 vP; out float vSeed, vGain;
void main() {
  vec3 c = normalize(aFoot.xyz), v = normalize(uCam - c), t = normalize(cross(c, v) + vec3(1e-5, 0.0, 0.0));
  vQ = vec2(position.x * 2.0, position.y * 1.8 - 0.12); vSeed = aShape.z; vP = c + t * vQ.x * aShape.x + c * vQ.y * aShape.y;
  vGain = aShape.w * (1.0 - smoothstep(0.30, 0.72, dot(c, normalize(uCam))));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 1.0);
}
`,q=`
${i.K}
${n}
in vec2 vQ; in vec3 vP; in float vSeed, vGain;
out vec4 outColor;
void main() {
  vec3 d = normalize(vP - uCam); float b = dot(uCam, d), r2 = dot(uCam, uCam) - b * b, hit = -b - sqrt(max(1.0 - r2, 0.0));
  if (vGain <= 0.001 || (r2 < 1.0 && length(vP - uCam) > hit + 0.004)) discard;
  float T = uTime * 0.05; vec3 s = vec3(vQ * 1.6 + vec2(vSeed * 9.0, -T * 0.7), vSeed * 3.0 + T * 0.35);
  float wx = vQ.x + 0.35 * fbm(s * 1.6, 5, 0.6), wy = vQ.y + 0.30 * fbm(s * 1.6 + vec3(4, 1, 0), 5, 0.6), rr = length(vec2(wx, wy));
  float loop = exp(-(rr - 0.86) * (rr - 0.86) * 170.0) + 0.5 * exp(-(rr - 0.66) * (rr - 0.66) * 260.0) + 0.06 * ss(0.9, 0.3, rr);
  // gas streams along the loop
  float along = atan(wy, wx), str = 0.35 + 1.3 * ridged(vec3(along * 3.2 - uTime * 0.10, rr * 7.0, vSeed * 2.0), 5, 0.6);
  float box = ss(2.0, 1.6, abs(vQ.x)) * ss(1.66, 1.35, vQ.y), away = apart(normalize(vP), uSpot), flare = 1.0 + 1.8 * uFlash * exp(-away * away * 3.0);
  outColor = vec4(mix(vec3(2.1, 0.50, 0.13), vec3(1.7, 0.42, 0.40), uTrue) * loop * str * 0.75 * vGain * box * flare, 0.0);
}
`;var r=a.i(30867);let s=[[24,.05,.1,.17,0,1],[34.4,-.1,.045,.07,1,.8],[134.6,0,.07,.1,2,.8],[-31.5,.1,.055,.075,3,.8],[-154.7,0,.05,.06,4,.7],[80,-.7,.09,.13,5,.9],[-75,-.6,.07,.12,6,.8],[170,-.8,.1,.15,7,.9],[205,.75,.06,.1,8,.8],[-10,.8,.07,.11,9,.8]],t=[[.18,.3,1],[-.34,.27,1],[.42,-.24,1],[-.1,-.28,1],[.62,.22,-1],[-.55,-.26,-1],[.05,.24,-1]].map(([a,c,d])=>new b.cE(a,c,d*Math.sqrt(1-a*a-c*c)));class u extends r.B{id="sun";mesh;loops;sets=[];trash=[];spin=0;beat=-1;inverse=new b.nd;gone=!1;close=null;shared={uCam:{value:new b.cE},uSpot:{value:t[0].clone()},uTime:{value:0},uFlash:{value:0},uWave:{value:1},uTrue:{value:0}};constructor(a){super(a),this.mesh=new b.kE(new b.kG(44,44,44),(0,g.n)(h.h,o,{transparent:!0,blending:b.UM,blendEquation:b.qR,blendSrc:b.Vt,blendDst:b.oL,side:b.tw,uniforms:{...this.shared,uField:{value:null},uGrain:{value:null},uStreams:{value:null},uPixel:{value:.001},...a.close.uniforms}}));let c=new b.Kx,d=new Float32Array(4*s.length),e=new Float32Array(4*s.length);c.setAttribute("position",new b.f5(new Float32Array([-1,0,0,1,0,0,-1,1,0,1,1,0]),3)),c.setIndex([0,1,2,2,1,3]),s.forEach(([a,b,...c],f)=>{let g=Math.sqrt(1-b*b),h=a*Math.PI/180;d.set([Math.cos(h)*g,Math.sin(h)*g,b,0],4*f),e.set(c,4*f)}),c.setAttribute("aFoot",new b.VZ(d,4)),c.setAttribute("aShape",new b.VZ(e,4)),c.instanceCount=s.length,this.loops=new b.kE(c,(0,g.n)(p,q,{transparent:!0,blending:b.tq,premultipliedAlpha:!0,side:b.Vs,uniforms:{...this.shared}})),this.loops.renderOrder=1,this.mesh.frustumCulled=this.loops.frustumCulled=!1,this.scene.add(this.mesh,this.loops)}trueColour(a){c.f.to(this.shared.uTrue,{value:+!!a,duration:1.2,ease:"power2.inOut"})}async prepare(){let{surfaces:a,quality:b}=this.maker,c=[k,l,m].map(a=>(0,g.n)(h.K,a,{uniforms:(0,f.L)()}));if(this.trash.push(...c),await Promise.all(c.map(b=>a.compile(b))),this.gone)return;let d=b=>{let d=b.map(b=>a.cube(b)),e=[];this.sets.push(d),d.forEach((d,f)=>{for(let g=0;g<6;g++)e.push(...a.tiles(c[f],d,g,b[f],b[f],[1.6,4,1][f],()=>{c[f].uniforms.uSize.value=b[f]}));e.push(a.shrinkCopies(d))}),e.push({cost:.1,run:()=>{let a=this.mesh.material.uniforms;for([a.uField.value,a.uGrain.value,a.uStreams.value]=d.map(a=>a.texture);this.sets[0]!==d;)this.sets.shift().forEach(a=>a.dispose());this.visible=!0}}),this.queue(e)};d([192,256,128]),this.close={steps:[{material:c[0],to:"land",cost:1.8},{material:c[1],to:"data",cost:5}],turn:this.mesh.quaternion,oval:1},d([b.saturn,b.rocky,256])}subject(){return this.visible?this.close:null}clean(){this.trash.forEach(a=>a.dispose()),this.trash=[]}update({camera:a,dt:c,near:f,time:g,flash:h,wave:i,pixel:j,tap:k,beat:l}){this.spin+=e.U.turn((0,d.U)("sun").spinHours,c)*(0,r.E)(f),this.mesh.quaternion.setFromAxisAngle(new b.cE(0,1,0),this.spin).premultiply(new b.as().setFromAxisAngle(new b.cE(0,0,1),-.12)),this.loops.quaternion.copy(this.mesh.quaternion),this.scene.updateMatrixWorld(!0);let m=this.shared,n=this.mesh.quaternion.clone().invert();if(m.uCam.value.copy(a.position).applyMatrix4(this.inverse.copy(this.mesh.matrixWorld).invert()),l!==this.beat){this.beat=l;let a=m.uCam.value.clone().normalize(),b=t.filter(b=>b.dot(a)>.1);m.uSpot.value.copy(k?k.clone().applyQuaternion(n):b[Math.floor(Math.random()*b.length)]??t[0])}m.uTime.value=g%3600,m.uFlash.value=h,m.uWave.value=i,this.mesh.material.uniforms.uPixel.value=j}dispose(){this.gone=!0,c.f.killTweensOf(this.shared.uTrue),this.maker.queue.drop(this.jobs),this.clean(),this.sets.flat().forEach(a=>a.dispose()),[this.mesh,this.loops].forEach(a=>{a.material.dispose(),a.geometry.dispose()})}}a.s(["Sun",0,u],94573)},30867,a=>{var b=a.i(90072);a.s(["B",0,class{maker;scene;jobs;total;left;visible;constructor(a){this.maker=a,this.scene=new b.P6,this.jobs=new Set,this.total=0,this.left=0,this.visible=!1}subject(){return null}get progress(){return this.total?1-this.left/this.total:0}get finished(){return this.total>0&&0===this.left}queue(a){let b=a.map(a=>{let b={cost:a.cost,run:()=>{a.run(),this.jobs.delete(b),this.left-=a.cost,this.jobs.size||(this.left=0)}};return this.jobs.add(b),this.total+=a.cost,this.left+=a.cost,b});this.maker.queue.add(b)}},"C",0,function(a,b,c,d){if(b)return a.copy(b);let e=c.clone().normalize();for(let b=0;b<40&&(a.set(2*Math.random()-1,2*Math.random()-1,2*Math.random()-1).normalize(),!(a.dot(e)>.25&&a.dot(d)>.15));b++);return a},"E",0,a=>1-.92*a,"N",0,function(a,c,d){let e,f,g=(e=a*Math.PI/180,f=c*Math.PI/180,new b.cE(Math.cos(e)*Math.cos(f),Math.cos(e)*Math.sin(f),Math.sin(e))),h=new b.cE(0,0,1).cross(g).normalize(),i=g.clone().cross(h),j=d*Math.PI/180,k=Math.cos(j),l=Math.sin(j),m=h.clone().multiplyScalar(k).addScaledVector(i,l),n=h.clone().multiplyScalar(-l).addScaledVector(i,k);return new b.as().setFromRotationMatrix(new b.nd().makeBasis(m,n,g).transpose())}])}]);})()