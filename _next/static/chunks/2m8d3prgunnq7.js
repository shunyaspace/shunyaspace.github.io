(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,94573,a=>{"use strict";var b=a.i(90072),c=a.i(89970),d=a.i(79291),e=a.i(36163),f=a.i(53954),g=a.i(95599),h=a.i(76740),i=a.i(58378);let j=`
const vec4 SP[12] = vec4[12](vec4(.18,.30,.040,0.),vec4(.25,.265,.022,0.),vec4(.12,.335,.014,0.),vec4(-.34,.27,.028,1.),vec4(-.40,.30,.013,1.),vec4(.42,-.24,.030,2.),vec4(.36,-.21,.014,2.),vec4(-.10,-.28,.017,3.),vec4(.62,.22,.030,4.),vec4(-.55,-.26,.034,5.),vec4(-.48,-.24,.016,5.),vec4(.05,.24,.024,6.));
// the last four sit on the far side
vec3 spotAt(int i) { vec2 q = SP[i].xy; return vec3(q, sqrt(1.0 - dot(q, q)) * (i > 7 ? -1.0 : 1.0)); }
`,k=`
${i.K}
${i.x}
${j}
out vec4 outColor;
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
  outColor = vec4(cl(0.5 + 0.9 * fbm(w * 5.0, 7, 0.6, 5.0)), cl(ridged(w * 9.0, 6, 0.6, 9.0)), ss(0.80, 1.02, ridged(w * 3.2 + vec3(7, 2, 4), 4, 0.5, 3.2)), max(cl(pe) * 0.5, 0.5 * step(0.001, um) + 0.5 * um));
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
uniform vec3 uCam, uSpot; uniform float uTime, uFlash, uWave, uTrue, uShow, uHot;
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
    // from far away the same light is so strong that it looks white; it cools through yellow to orange as we come closer
    warm = mix(warm, vec3(1.75, 1.42, 0.78) * mix(1.0, lum, 0.45), sqrt(uHot)) * (1.0 + 7.0 * uHot * uHot);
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
    air = vec3(1.0, 0.86, 0.68) * I * 0.55 + mix(vec3(1.0, 0.45, 0.16), vec3(1.0, 0.62, 0.55) * 0.7, uTrue) * 1.1 * (1.0 - uHot) * exp(-(r - 1.0) * 70.0);
    air = mix(air, vec3(dot(air, vec3(0.4))) * vec3(1.0, 1.0, 1.04), uTrue * 0.7);
  }
  outColor = vec4(mix(air, c, cover), mix(cl(dot(air, vec3(0.5))), 1.0, cover)) * uShow;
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
  outColor = vec4(mix(vec3(2.1, 0.50, 0.13), vec3(1.7, 0.42, 0.40), uTrue) * loop * str * 0.75 * vGain * box * flare * uShow, 0.0);
}
`;var r=a.i(30867);let s=[[24,.05,.1,.17,0,1],[34.4,-.1,.045,.07,1,.8],[134.6,0,.07,.1,2,.8],[-31.5,.1,.055,.075,3,.8],[-154.7,0,.05,.06,4,.7],[80,-.7,.09,.13,5,.9],[-75,-.6,.07,.12,6,.8],[170,-.8,.1,.15,7,.9],[205,.75,.06,.1,8,.8],[-10,.8,.07,.11,9,.8]],t=[[.18,.3,1],[-.34,.27,1],[.42,-.24,1],[-.1,-.28,1],[.62,.22,-1],[-.55,-.26,-1],[.05,.24,-1]].map(([a,c,d])=>new b.cE(a,c,d*Math.sqrt(1-a*a-c*c)));class u extends r.B{id="sun";mesh;loops;sets=[];trash=[];spin=0;beat=-1;inverse=new b.nd;gone=!1;close=null;wish={white:0};hot=0;show=1;shared={uCam:{value:new b.cE},uSpot:{value:t[0].clone()},uTime:{value:0},uFlash:{value:0},uWave:{value:1},uTrue:{value:0},uShow:{value:1},uHot:{value:0}};constructor(a){super(a),this.mesh=new b.kE(new b.kG(44,44,44),(0,g.n)(h.h,o,{transparent:!0,blending:b.UM,blendEquation:b.qR,blendSrc:b.Vt,blendDst:b.oL,side:b.tw,uniforms:{...this.shared,uField:{value:null},uGrain:{value:null},uStreams:{value:null},uPixel:{value:.001},...a.close.uniforms}}));let c=new b.Kx,d=new Float32Array(4*s.length),e=new Float32Array(4*s.length);c.setAttribute("position",new b.f5(new Float32Array([-1,0,0,1,0,0,-1,1,0,1,1,0]),3)),c.setIndex([0,1,2,2,1,3]),s.forEach(([a,b,...c],f)=>{let g=Math.sqrt(1-b*b),h=a*Math.PI/180;d.set([Math.cos(h)*g,Math.sin(h)*g,b,0],4*f),e.set(c,4*f)}),c.setAttribute("aFoot",new b.VZ(d,4)),c.setAttribute("aShape",new b.VZ(e,4)),c.instanceCount=s.length,this.loops=new b.kE(c,(0,g.n)(p,q,{transparent:!0,blending:b.tq,premultipliedAlpha:!0,side:b.Vs,uniforms:{...this.shared}})),this.loops.renderOrder=1,this.mesh.frustumCulled=this.loops.frustumCulled=!1,this.scene.add(this.mesh,this.loops)}trueColour(a){c.f.to(this.wish,{white:+!!a,duration:1.2,ease:"power2.inOut"})}async prepare(){let{surfaces:a,quality:b}=this.maker,c=[k,l,m].map(a=>(0,g.n)(h.K,a,{uniforms:(0,f.L)()}));if(this.trash.push(...c),await Promise.all(c.map(b=>a.compile(b))),this.gone)return;let d=b=>{let d=b.map(b=>a.cube(b)),e=[];this.sets.push(d),d.forEach((d,f)=>{for(let g=0;g<6;g++)e.push(...a.tiles(c[f],d,g,b[f],b[f],[1.6,4,1][f],()=>{c[f].uniforms.uSize.value=b[f]}));e.push(a.shrinkCopies(d))}),e.push({cost:.1,run:()=>{let a=this.mesh.material.uniforms;for([a.uField.value,a.uGrain.value,a.uStreams.value]=d.map(a=>a.texture);this.sets[0]!==d;)this.sets.shift().forEach(a=>a.dispose());this.visible=!0}}),this.queue(e)};d([192,256,128]),this.close={steps:[{material:c[0],to:"land",cost:1.8},{material:c[1],to:"data",cost:5}],turn:this.mesh.quaternion,oval:1},d([b.saturn,b.rocky,256])}subject(){return this.visible?this.close:null}clean(){this.trash.forEach(a=>a.dispose()),this.trash=[]}update({camera:a,dt:c,near:f,time:g,flash:h,wave:i,pixel:j,tap:k,beat:l}){this.spin+=e.U.turn((0,d.U)("sun").spinHours,c)*(0,r.E)(f),this.mesh.quaternion.setFromAxisAngle(new b.cE(0,1,0),this.spin).premultiply(new b.as().setFromAxisAngle(new b.cE(0,0,1),-.12)),this.loops.quaternion.copy(this.mesh.quaternion),this.scene.updateMatrixWorld(!0);let m=this.shared,n=this.mesh.quaternion.clone().invert();if(m.uCam.value.copy(a.position).applyMatrix4(this.inverse.copy(this.mesh.matrixWorld).invert()),l!==this.beat){this.beat=l;let a=m.uCam.value.clone().normalize(),b=t.filter(b=>b.dot(a)>.1);m.uSpot.value.copy(k?k.clone().applyQuaternion(n):b[Math.floor(Math.random()*b.length)]??t[0])}m.uTrue.value=this.wish.white,m.uHot.value=this.hot,m.uShow.value=this.show,m.uTime.value=g%3600,m.uFlash.value=h,m.uWave.value=i,this.mesh.material.uniforms.uPixel.value=j}dispose(){this.gone=!0,c.f.killTweensOf(this.wish),this.maker.queue.drop(this.jobs),this.clean(),this.sets.flat().forEach(a=>a.dispose()),[this.mesh,this.loops].forEach(a=>{a.material.dispose(),a.geometry.dispose()})}}a.s(["Sun",0,u],94573)}]);