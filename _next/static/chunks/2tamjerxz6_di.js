(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,29584,a=>{var b=a.i(90072),c=a.i(54741),d=a.i(53954),e=a.i(95599),f=a.i(72454),g=a.i(76740),h=a.i(36530),i=a.i(30867);let j={venus:{VENUS:1,FLAT:"1.0",HAZE:"0.012",AIR:"C(250., 240., 215.)"},jupiter:{JUPITER:1,FLAT:"1.0694",HAZE:"0.006",AIR:"C(210., 200., 180.)",MAG:"vec3(-0.156, 0.054, 0.986)",AURORA:"15.0",POLAR:"vec3(0.26, 0.32, 0.60)"},uranus:{URANUS:1,RINGS:1,FLAT:"1.0234",HAZE:"0.008",AIR:"C(190., 225., 230.)",MAG:"vec3(0.857, 0.0, 0.515)",AURORA:"14.0",POLAR:"vec3(0.25, 0.75, 0.65)"},neptune:{NEPTUNE:1,FLAT:"1.0174",HAZE:"0.008",AIR:"C(170., 210., 225.)",MAG:"vec3(0.731, 0.0, 0.682)",AURORA:"16.0",POLAR:"vec3(0.25, 0.55, 0.95)"}},k={venus:.12,jupiter:.098,uranus:.048,neptune:.087};class l extends i.B{id;mesh;cubes=[];trash=[];companions=[];spin=0;beat=-1;spot=new b.cE(0,0,1);inverse=new b.nd;sun;gone=!1;close=null;wind=13;constructor(a,d){super(a),this.id=d,this.sun=new b.cE(...c.f[d].sun).normalize();let k=(0,e.n)(g.h,f.T,{transparent:!0,blending:b.UM,blendEquation:b.qR,blendSrc:b.Vt,blendDst:b.oL,side:b.tw,defines:{...j[d],SOFT:1},uniforms:{uCam:{value:new b.cE},uSun:{value:new b.cE},uSpot:{value:this.spot},uMoon:{value:new b.cE},uMoonSize:{value:0},uSurf:{value:null},uGain:{value:c.f[d].gain},uTime:{value:0},uFlash:{value:0},uWave:{value:1},...a.close.uniforms}}),l="uranus"===d?4.2:2.16;this.mesh=new b.kE(new b.kG(l,l,2.16),k),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),"jupiter"===d&&(this.companions.push(new h.f(a,{kind:"io",place:new b.cE(.57,.27,1.55),radius:.058,facing:(0,i.N)(0,20,0),gain:.95},this.sun)),this.companions.push(new h.f(a,{kind:"europa",place:new b.cE(1.47,.72,-1.6),radius:.064,facing:(0,i.N)(0,0,0),gain:.95},this.sun))),this.companions.forEach(a=>this.scene.add(a.mesh))}async prepare(){let{surfaces:a,quality:b}=this.maker,c=(0,e.n)(g.K,(0,f.i)(this.id),{uniforms:(0,d.L)()}),h="jupiter"===this.id?3.4:2;if(this.trash.push(c),await a.compile(c),this.gone)return;let i=b=>{let d=a.cube(b),e=[];this.cubes.push(d);for(let f=0;f<6;f++)e.push(...a.tiles(c,d,f,b,b,h,()=>{c.uniforms.uSize.value=b}));e.push(a.shrinkCopies(d),{cost:.1,run:()=>{for(this.mesh.material.uniforms.uSurf.value=d.texture;this.cubes[0]!==d;)this.cubes.shift().dispose();this.visible=!0}}),this.queue(e)};for(let a of(i(192),this.close={steps:[{material:c,to:"land",cost:1.3*h}],turn:this.mesh.quaternion,oval:Number(j[this.id].FLAT),shift:k[this.id]},this.companions))await a.prepare(a=>this.queue(a));this.gone||i("jupiter"===this.id?b.rocky:b.saturn)}subject(){return this.visible?this.close:null}clean(){this.trash.forEach(a=>a.dispose()),this.trash=[]}update({camera:a,dt:d,tall:e,near:f,flash:g,wave:h,tap:j,beat:k,pose:l,alone:m,dim:n=1}){let o=c.f[this.id],p=this.mesh.material.uniforms;this.spin+=(0,i.K)(this.id,d)*(0,i.E)(f),this.wind=(this.wind+d*(1-.7*f))%3588,l?this.mesh.quaternion.copy(l):this.mesh.quaternion.copy((0,i.N)(o.lat,o.lon,e?o.tall.roll:o.wide.roll)).multiply(new b.as().setFromAxisAngle(new b.cE(0,0,1),this.spin)),this.mesh.updateMatrixWorld(!0);let q=this.mesh.quaternion.clone().invert();p.uCam.value.copy(a.position).applyMatrix4(this.inverse.copy(this.mesh.matrixWorld).invert()),p.uSun.value.copy(this.sun).applyQuaternion(q),p.uGain.value=c.f[this.id].gain*n,k!==this.beat&&(this.beat=k,(0,i.C)(this.spot,j&&j.clone().applyQuaternion(q),p.uCam.value,p.uSun.value));let r=this.companions[0];r&&(p.uMoon.value.copy(r.options.place).applyQuaternion(q),p.uMoonSize.value=r.mesh.visible&&!m?r.options.radius:0),p.uTime.value=this.wind,p.uFlash.value=g,p.uWave.value=h,this.companions.forEach(b=>b.update(a,g,e,m))}dispose(){this.gone=!0,this.maker.queue.drop(this.jobs),this.clean(),this.cubes.forEach(a=>a.dispose()),this.companions.forEach(a=>a.dispose()),this.mesh.material.dispose(),this.mesh.geometry.dispose()}}a.s(["Cloudy",0,l])},36530,72454,a=>{var b=a.i(90072),c=a.i(95599),d=a.i(53954),e=a.i(58378);let f={jupiter:`
// colours of the bands by latitude, after views from the Cassini and Juno spacecraft
const vec4 JB[39] = vec4[39](vec4(90,118,112,112),vec4(70,138,128,120),vec4(58,162,149,135),vec4(50,178,164,147),vec4(45,158,141,124),vec4(41,186,171,153),vec4(37,176,155,134),vec4(33,196,180,160),vec4(30.5,176,134,104),vec4(28,172,134,106),vec4(26,214,200,180),vec4(22,228,216,199),vec4(19,218,198,174),vec4(17,176,130,98),vec4(13,152,106,78),vec4(9.5,146,104,80),vec4(7.4,150,122,104),vec4(5.5,226,214,196),vec4(2,230,218,198),vec4(-1,218,198,168),vec4(-4,232,221,204),vec4(-6.8,206,182,156),vec4(-8.5,160,116,90),vec4(-11,178,136,108),vec4(-14,192,154,126),vec4(-17,162,116,90),vec4(-19.5,156,112,88),vec4(-21.5,222,208,190),vec4(-26,226,213,196),vec4(-29.5,206,188,166),vec4(-32,164,136,114),vec4(-34.5,196,180,160),vec4(-39,190,174,155),vec4(-43,164,147,130),vec4(-48,184,168,150),vec4(-54,160,146,132),vec4(-62,146,135,125),vec4(-74,130,123,119),vec4(-90,114,109,109));
vec3 band(float la) {
  vec3 c = C(114., 109., 109.);
  for (int i = 0; i < 38 + uZero; i++) if (la <= JB[i].x && la >= JB[i + 1].x) {
    float t = (JB[i].x - la) / (JB[i].x - JB[i + 1].x); t = t * t * (3.0 - 2.0 * t);
    c = mix(C(JB[i].y, JB[i].z, JB[i].w), C(JB[i + 1].y, JB[i + 1].z, JB[i + 1].w), t);
  }
  return c;
}
vec4 clouds(vec3 p) {
  float la0 = latDeg(p), lo0 = lonDeg(p), dl = lo0;
  float ex = dl * cos(la0 * PI / 180.0) / 8.6, ey = (la0 + 22.3) / 5.7, er = length(vec2(ex, ey)); vec3 q = p;
  // the Great Red Spot winds up everything around it
  if (er < 3.2) {
    float sw = 2.4 * exp(-er * er * 0.55), c = cos(sw), s = sin(sw), nx = c * ex - s * ey, ny = s * ex + c * ey, t = ss(3.2, 1.0, er);
    q = LL(mix(la0, -22.3 + ny * 5.7, t), mix(dl, nx * 8.6 / cos(la0 * PI / 180.0), t));
  }
  float turb = 0.35 + 0.9 * g1(la0 - 8.0, 4.0) + g1(la0 + 15.0, 7.0) + 0.7 * g1(la0 - 29.0, 3.0) + 0.6 * g1(la0 + 33.0, 5.0) + 0.5 * ss(38.0, 60.0, abs(la0));
  turb += 0.75 * g1(la0 + 16.0, 5.0) * ss(0.0, -12.0, dl) * ss(-75.0, -20.0, dl); // the churning wake beside the spot
  for (int i = 0; i < 11 + uZero; i++) q = curlStep(q, i < 5 ? vec3(9.0, 9.0, 22.0) : vec3(20.0, 20.0, 40.0), (i < 5 ? 0.0013 : 0.00052) * turb, i < 5 ? 3 : 2);
  // smaller eddies ride on the larger ones, down to what the grid can hold
  float stir = 0.55 + 0.45 * turb;
  EDDY[0] = vec4(62.0, 96.0, 0.175, 4.0); EDDY[1] = vec4(150.0, 230.0, 0.175, 4.0); EDDY[2] = vec4(360.0, 540.0, 0.175, 3.0); EDDY[3] = vec4(860.0, 1250.0, 0.16, 3.0);
  q = churn(q, 4, stir);
  squeezed(q);
  const vec3 O = vec3(0.0);
  ask(0, 3.2, 34.0, O, 4.0, 0.46); ask(1, 12.0, 130.0, O, 5.5, 0.58); ask(2, 2.2, 170.0, O, 4.5, 0.55); ask(3, 26.0, 420.0, vec3(4.0), 3.5, 0.60); ask(4, 240.0, 240.0, O, 4.5, 0.58); ask(5, 9.0, 30.0, vec3(2.0), 3.0, 0.50);
  answer(q, 6);
  float str = GOT[0], fine = GOT[1];
  float la = latDeg(q) + 1.35 * str * (0.5 + 0.5 * turb) + 0.25 * fine, lo = atan(q.y, q.x);
  // folded finer than one cell, neighbouring bands blend into their average instead of turning into dust
  float fold = min(0.75 * max(abs(dFdx(la)), abs(dFdy(la))), 9.0); vec3 a = vec3(0.0);
  for (int i = 0; i < 5 + uZero; i++) a += band(clamp(la + fold * (float(i) - 2.0) * 0.5, -90.0, 90.0)) * 0.2;
  // bluish holes along the northern edge of the equator
  a = mix(a, C(112., 112., 122.), 0.62 * g1(la0 - 6.6, 2.3) * ss(0.02, 0.32, fbm(vec3(cos(lo) * 7.0, sin(lo) * 7.0, q.z * 20.0 + 3.0), 4, 0.5, 20.0)));
  float sk = GOT[2];
  a = mix(a, vec3(0.62, 0.55, 0.47), cl(0.10 + 0.75 * sk) * 0.55) * (1.0 + 0.34 * fine + 0.16 * str + 0.30 * sk);
  // thin threads of cloud, and small bright storm heads in the restless belts
  float thread = GOT[3], puff = GOT[4];
  a *= 1.0 + 0.30 * thread * room(300.0) + 0.16 * puff * stir;
  a = mix(a, C(244., 238., 228.), 0.55 * ss(0.16, 0.34, puff + 0.25 * thread) * ss(0.12, 0.30, GOT[5]) * cl(stir - 0.55));
  // the string of white ovals in the south
  for (int i = 0; i < 8 + uZero; i++) {
    float f = float(i), d = lo0 + 60.0 - f * 34.0 - 11.0 * sin(f * 2.3); d -= 360.0 * floor(d / 360.0 + 0.5);
    float r = length(vec2(d * 0.84 / 2.5, (la0 + 33.6 + 0.6 * sin(f * 1.7)) / 1.7));
    a = mix(a, C(240., 232., 220.), 0.8 * ss(1.1, 0.55, r)); a = mix(a, C(150., 122., 102.), 0.45 * exp(-(r - 1.25) * (r - 1.25) * 18.0));
  }
  if (er < 2.2) {
    // the storm turns fastest near its edge: its clouds are drawn out into long lanes that wind around the middle
    vec2 m = vec2(ex, ey) + 0.07 * vec2(noise(p * 34.0), noise(p * 34.0 + 9.0));
    float ex2 = length(m), an = atan(m.y, m.x) + 2.6 * ex2;
    float sp = 0.0; for (int i = 0; i < 2 + uZero; i++) sp += (i == 0 ? 1.1 : 0.5) * fbm(i == 0 ? vec3(ex2 * 7.0, cos(an) * 1.7, sin(an) * 1.7) : vec3(ex2 * 30.0, cos(an) * 5.0, sin(an) * 5.0), i == 0 ? 6 : 4, 0.60, i == 0 ? 48.0 : 200.0);
    a = mix(a, C(232., 220., 203.), 0.75 * exp(-(er - 1.22) * (er - 1.22) * 22.0) * cl(1.0 + 0.9 * sp));
    a = mix(a, mix(C(204., 142., 112.), C(188., 116., 88.), ss(0.9, 0.1, er)) * (1.0 + 0.42 * sp), ss(1.08, 0.9, er + 0.10 * sp));
  }
  return vec4(a, 0.5 + 0.8 * str);
}
`,venus:`
vec4 clouds(vec3 p) {
  float la = asin(clamp(p.z, -1.0, 1.0)), al = abs(la), lo = atan(p.y, p.x);
  vec3 q = p;
  for (int i = 0; i < 4 + uZero; i++) q = curlStep(q, vec3(3.0, 3.0, 6.0), 0.012, 3);
  // winds circle the planet in four days, fastest at the equator: streaks trail behind like a V lying on its side
  float sh = lo + 1.9 * pow(al, 1.35) + 0.25 * fbm(q * 2.0, 4, 0.5, 2.0);
  vec3 r = vec3(cos(sh), sin(sh), 0.0);
  float broad = fbm(r * 1.15 + vec3(0.0, 0.0, la * 1.5) + q * 0.45, 5, 0.50, 1.5), streak = fbm(vec3(r.xy * 2.4, la * 11.0) + q * 0.9, 6, 0.55, 11.0), fine = fbm(vec3(r.xy * 6.0, la * 34.0) + q * 2.0, 5, 0.55, 34.0);
  // small rising cells where the Sun stands high
  float cells = fbm(q * 17.0, 4, 0.55, 17.0) * ss(0.75, 0.2, al);
  EDDY[0] = vec4(40.0, 90.0, 0.20, 3.0); EDDY[1] = vec4(110.0, 230.0, 0.20, 3.0); vec3 z = churn(q, 2, 1.0);
  squeezed(z);
  float wisp = fbm(z * vec3(14.0, 14.0, 130.0), 5, 0.58, 130.0);
  float y = g1(la * 57.3 - 24.0 * sin(sh), 13.0) * 0.5 + g1(la * 57.3 + 24.0 * sin(sh), 13.0) * 0.5;
  float b = 0.95 * broad + 0.60 * streak + 0.26 * fine + 0.20 * cells + 0.16 * wisp - 0.17 * y;
  vec3 a = mix(C(214., 188., 142.), C(246., 235., 210.), ss(-0.55, 0.36, b));
  a = mix(a, C(244., 236., 216.), 0.55 * ss(0.80, 1.05, al)); a = mix(a, C(226., 208., 172.), 0.45 * ss(1.18, 1.32, al + 0.10 * streak));
  return vec4(a, 0.5 + 0.8 * streak);
}
`,uranus:`
vec4 clouds(vec3 p) {
  vec3 q = curlStep(p, vec3(5.0, 5.0, 16.0), 0.0015, 3);
  float la = latDeg(p), n = fbm(q * vec3(2.0, 2.0, 15.0), 5, 0.52, 15.0), fine = fbm(q * vec3(5.0, 5.0, 60.0), 4, 0.55, 60.0);
  EDDY[0] = vec4(50.0, 120.0, 0.18, 3.0); EDDY[1] = vec4(140.0, 300.0, 0.18, 3.0); vec3 z = churn(q, 2, 1.0);
  squeezed(z);
  fine += 0.75 * fbm(z * vec3(16.0, 16.0, 210.0), 4, 0.56, 210.0);
  // the pole that faces the Sun wears a bright cap of haze with a soft edge near 45 degrees
  vec3 a = mix(C(158., 206., 212.), C(204., 231., 229.), ss(24.0, 66.0, la + 3.0 * n));
  a = mix(a, C(150., 200., 209.), 0.35 * g1(la - 24.0, 9.0)) * (1.0 + 0.055 * n + 0.030 * fine);
  a = mix(a, C(216., 238., 236.), 0.16 * g1(la - 46.0, 4.0));
  // a few small storms of methane ice
  float s = 0.0;
  s = max(s, blob(q, 33.0, 28.0, 1.6, 4.5)); s = max(s, 0.8 * blob(q, 35.5, -36.0, 1.2, 3.4)); s = max(s, 0.7 * blob(q, 28.0, -74.0, 1.2, 3.0)); s = max(s, 0.6 * blob(q, -24.0, 70.0, 1.4, 3.6)); s = max(s, 0.7 * blob(q, 30.0, 150.0, 1.4, 4.0));
  s = ss(0.35, 0.95, s + 0.5 * fine);
  return vec4(mix(a, C(238., 248., 248.), 0.40 * s), s);
}
`,neptune:`
vec4 clouds(vec3 p) {
  vec3 q = p; for (int i = 0; i < 3 + uZero; i++) q = curlStep(q, vec3(5.0, 5.0, 17.0), 0.0012, 3);
  float la = latDeg(p), lo = lonDeg(p), n = fbm(q * vec3(1.8, 1.8, 10.0), 5, 0.52, 10.0), fine = fbm(q * vec3(4.0, 4.0, 52.0), 4, 0.55, 52.0);
  EDDY[0] = vec4(44.0, 90.0, 0.20, 4.0); EDDY[1] = vec4(120.0, 230.0, 0.20, 4.0); EDDY[2] = vec4(330.0, 560.0, 0.18, 3.0); vec3 z = churn(q, 3, 1.0);
  squeezed(z);
  fine += 0.9 * fbm(z * vec3(12.0, 12.0, 170.0), 5, 0.58, 170.0);
  vec3 a = mix(C(140., 190., 206.), C(158., 203., 214.), ss(-0.42, 0.42, n));
  a *= (1.0 - 0.09 * g1(la + 56.0, 16.0)) * (1.0 - 0.05 * g1(la - 8.0, 10.0)) * (1.0 + 0.035 * fine);
  a = mix(a, C(172., 214., 221.), 0.35 * ss(-66.0, -78.0, la));
  float dx = (lo - 12.0) * cos(la * PI / 180.0) / 9.0, dy = (la + 20.0) / 4.4, r = length(vec2(dx, dy));
  a = mix(a, C(104., 150., 178.), 0.60 * ss(1.25, 0.45, r + 0.12 * n));
  // thin white clouds of frozen methane: a companion below the dark spot, and long streaks in two belts
  float s = fbm(vec3(z.xy * 6.0 + 3.0, z.z * 34.0) + 0.5 * n, 6, 0.60, 34.0), w = ss(-0.10, 0.34, s) * 1.2 * g1(la + 26.4 - 1.2 * dx * dx, 1.1) * ss(1.5, 0.2, abs(dx));
  w += ss(0.06, 0.40, s) * (0.65 * g1(la + 43.0, 3.2) * ss(-0.05, 0.25, noise(p * 3.0)) + 0.60 * g1(la - 27.0, 3.0) * ss(0.0, 0.3, noise(p * 3.0 + vec3(4.0, 0.0, 0.0))) + 0.4 * blob(p, -70.0, 60.0, 2.0, 8.0));
  return vec4(mix(a, vec3(0.86, 0.90, 0.93), 0.85 * cl(w)), cl(w * 1.6));
}
`},g=`
${e.K}
${d.W}
in vec3 vP;
uniform vec3 uCam, uSun, uSpot, uMoon; uniform float uMoonSize;
uniform samplerCube uSurf;
uniform float uGain, uTime, uFlash, uWave;
out vec4 outColor;
const vec3 SUN = vec3(3.1, 3.03, 2.95), OVAL = vec3(1.0, 1.0, FLAT);

#ifdef JUPITER
// winds in degrees per second on screen: the real pattern of eastward and westward jets, sped up
float wind(float la) { return 0.42 * g1(la, 6.5) + 0.62 * g1(la - 23.5, 2.2) - 0.22 * g1(la - 17.0, 3.5) - 0.32 * g1(la + 19.5, 2.6) + 0.26 * g1(la + 27.0, 3.0) + 0.16 * g1(la + 36.0, 2.5) + 0.12 * g1(la - 40.0, 4.0); }
#elif defined(VENUS)
float wind(float la) { return -0.75 * cos(la * PI / 180.0); }
#elif defined(NEPTUNE)
float wind(float la) { return -0.55 * g1(la, 34.0) + 0.45 * ss(48.0, 72.0, abs(la)); }
#else
float wind(float la) { return -0.18 * g1(la, 22.0) + 0.30 * g1(abs(la) - 58.0, 18.0); }
#endif
const float SPAN = 26.0;
vec4 skin(vec3 p, float phase) {
  float t = (phase - 0.5) * SPAN, la = latDeg(p), turn = -wind(la) * t * PI / 180.0;
#ifdef JUPITER
  // the Great Red Spot turns against the clock, once in six days; here in about two minutes
  float dl = lonDeg(p), ex = dl * cos(la * PI / 180.0) / 8.6, ey = (la + 22.3) / 5.7, er = length(vec2(ex, ey)), spot = ss(2.1, 1.0, er);
  if (spot > 0.0) {
    float a = -t * 0.055 * ss(1.9, 0.75, er) * (0.55 + 0.45 * ss(0.0, 0.8, er)), c = cos(a), s = sin(a); vec2 e = vec2(c * ex - s * ey, s * ex + c * ey);
    vec3 q = LL(-22.3 + e.y * 5.7, e.x * 8.6 / cos(la * PI / 180.0)); turn *= 1.0 - spot; p = normalize(mix(p, q, ss(2.1, 1.7, er)));
  }
#endif
  float c = cos(turn), s = sin(turn); vec3 q = vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z);
  // the stored surface is only read where no close-up lies over it
  vec3 P = q / OVAL, N = normalize(q * OVAL), dx = dFdx(q), dy = dFdy(q); vec4 S = vec4(0.0), none = vec4(0.0);
  if (closeUp(P, N, S, none) < 1.0) { S = textureGrad(uSurf, q, dx, dy); closeUp(P, N, S, none); }
  return S;
}

#ifdef RINGS
const float KM = 25559.0;
const vec3 R_[9] = vec3[9](vec3(41837., 6., .30), vec3(42234., 7., .30), vec3(42571., 6., .30), vec3(44718., 12., .42), vec3(45661., 12., .42), vec3(47176., 6., .24), vec3(47627., 9., .34), vec3(48300., 12., .40), vec3(51149., 70., .85));
// nine narrow rings; far away each one is thinner than a pixel, so its light is spread out evenly
float ringAt(float r, float w) {
  float k = r * KM, s = w * KM * 0.55, a = 0.0;
  if (k < 41000.0 - 3.0 * s || k > 52000.0 + 3.0 * s) return 0.0;
  for (int i = 0; i < 9; i++) { float q = sqrt(R_[i].y * R_[i].y * 9.0 + s * s), x = (k - R_[i].x) / q; a += R_[i].z * (R_[i].y * 3.0 / q) * exp(-x * x); }
  return cl(a);
}
#endif

void main() {
  vec3 o = uCam, d = normalize(vP - uCam), s = uSun, os = o * OVAL, ds = d * OVAL;
  float A = dot(ds, ds), B = dot(os, ds); vec3 near = os - ds * (B / A); float rc = length(near), px = max(fwidth(rc), 1e-6), cover = cl((1.0 - rc) / px + 0.5);
  float tS = (-B - sqrt(max(B * B - A * (dot(os, os) - 1.0), 0.0))) / A;
  vec3 p = normalize(os + ds * tS), N = normalize(p * OVAL), c = vec3(0.0);
  float mu = max(dot(N, -d), 0.0), g0 = dot(N, s), day = ss(-0.02, 0.12, g0);
  if (cover > 0.0) {
    float f1 = fract(uTime / SPAN), f2 = fract(uTime / SPAN + 0.5);
    // two copies take turns, so the stretched one can start afresh unseen; most of the time only one is on screen
    float turn1 = ss(0.30, 0.70, 1.0 - abs(2.0 * f1 - 1.0)); vec4 S = vec4(0.0);
    if (turn1 < 1.0) S += skin(p, f2) * (1.0 - turn1);
    if (turn1 > 0.0) S += skin(p, f1) * turn1;
    vec3 a = S.rgb * S.rgb;
    float far = acos(clamp(dot(p, uSpot), -1.0, 1.0)), x = (far - 3.3 * uWave) / (0.04 + 0.20 * uWave), wave = exp(-x * x) * (1.0 - uWave) * (1.0 - uWave);
    c = a * SUN * pow(cl(g0), 0.92) * pow(mu + 0.02, 0.24) * day * 0.42;
    // a moon in front of the Sun throws a small round shadow on the clouds
    if (uMoonSize > 0.0) c *= 1.0 - 0.95 * ss(uMoonSize * 1.15, uMoonSize * 0.85, length(cross(p - uMoon, s))) * step(0.0, dot(uMoon - p, s));
#ifdef VENUS
    c *= 0.92 * (1.0 + 0.16 * wave * (0.6 + S.a));
    // the night side glows very faintly by itself, as Venus probes have seen
    c += vec3(0.10, 0.17, 0.12) * (0.035 + 0.04 * uFlash + 0.20 * wave) * ss(0.12, -0.25, g0) * (0.35 + 0.65 * pow(1.0 - mu, 2.0)) * (0.4 + 1.2 * S.a);
#elif defined(JUPITER)
    c *= 1.0 + 0.30 * wave * (0.3 + S.a);
#elif defined(NEPTUNE)
    c *= 1.0 + 0.22 * wave;
    c += vec3(0.86, 0.90, 0.93) * SUN * 0.16 * S.a * (1.6 * uFlash + 2.4 * wave) * day * cl(g0);
#else
    c *= 1.0 + 0.20 * wave;
    c += vec3(0.86, 0.92, 0.93) * SUN * 0.14 * S.a * (1.2 * uFlash + 2.0 * wave) * day * cl(g0);
#endif
#ifndef VENUS
    // polar lights: a bright ring around each magnetic pole, strongest on the night side
    for (int i = 0; i < 2; i++) {
      vec3 pole = normalize(i == 0 ? MAG : -MAG); float x1 = acos(clamp(dot(p, pole), -1.0, 1.0)) * 180.0 / PI;
      if (abs(x1 - AURORA) < 9.0) {
        float cur = noise(p * 7.0 + vec3(0.0, 0.0, uTime * 0.10)) + 0.4 * noise(p * 19.0 + vec3(0.0, uTime * 0.2, 0.0)), y = (x1 - AURORA - 1.6 * cur) / 2.6;
        c += POLAR * exp(-y * y) * (0.55 + 0.45 * cl(0.5 + cur)) * (0.03 + 0.34 * uFlash) * ss(0.20, -0.12, g0) * (0.35 + 0.9 * pow(1.0 - mu, 2.0)) * ss(0.0, 0.30, mu);
      }
    }
#endif
  }
  // the hazy edge
  float lit = ss(-0.35, 0.5, dot(normalize(near), s)), halo = cl(exp(-max(rc - 1.0, 0.0) / HAZE * 2.2) * lit);
  c = mix(c, AIR * 0.55 * lit, exp(-max(1.0 - rc, 0.0) / HAZE * 0.55) * 0.35);
  vec4 col = vec4(mix(AIR * halo * 0.42, c, cover), mix(halo, 1.0, cover));
#ifdef RINGS
  float tr = abs(d.z) > 1e-6 ? -o.z / d.z : -1.0; vec3 q = o + d * tr; float rr = length(q.xy), w = length(vec2(dFdx(rr), dFdy(rr)));
  if (tr > 0.0 && rr < 2.2) {
    float a = ringAt(rr, w), op = cl(1.0 - pow(max(1.0 - a, 0.0), 1.0 / (abs(d.z) * 2.2 + 0.35)));
    vec3 qs = q * OVAL, st = s * OVAL; float B2 = dot(qs, st), D2 = B2 * B2 - dot(st, st) * (dot(qs, qs) - 1.0), sh = B2 < 0.0 && D2 > 0.0 ? ss(0.10, 0.0, sqrt(D2)) : 1.0;
    float y = (rr - 1.5 - 0.7 * uWave) / (0.05 + 0.06 * uWave), an = atan(q.y, q.x), ice = pow(cl(0.5 + 0.5 * sin(an * 3.0 - uTime * 0.23)), 8.0);
    vec3 lc = C(158., 158., 160.) * SUN * (0.085 + 0.04 * a) * sh * (1.0 + 0.9 * ice + (1.0 - uWave) * 3.0 * exp(-y * y) + 0.5 * uFlash);
    vec4 ring = vec4(lc * op, op);
    if (tr < tS || cover <= 0.0) col = col * (1.0 - op) + ring; else col = ring * (1.0 - cover) + col;
  }
#endif
  outColor = vec4(min(col.rgb, vec3(30.0)) * uGain, col.a);
}
`,h=`
${e.K}
${e.W}
uniform float uSize;
out vec4 outColor;
void main() {
  vec3 p = normalize(cubeDir(gl_FragCoord.xy / uSize * 2.0 - 1.0)), a = vec3(0.0);
#ifdef IO
  float n = fbm(p * 3.0, 7, 0.6), n2 = fbm(p * 9.0, 6, 0.6), la = abs(latDeg(p)); uint s = 77u;
  a = mix(C(222., 196., 112.), C(236., 222., 164.), ss(-0.25, 0.25, n)); a = mix(a, C(232., 228., 206.), ss(0.05, 0.35, n2) * 0.6); a = mix(a, C(150., 104., 66.), ss(48.0, 70.0, la + 20.0 * n) * 0.75);
  for (int i = 0; i < 46 + uZero; i++) {
    vec3 c = normalize(vec3(rnd(s) - 0.5, rnd(s) - 0.5, (rnd(s) - 0.5) * 0.8)); float r = 0.018 + 0.05 * rnd(s) * rnd(s), x = length(p - c) / r + n2 * 0.8;
    a = mix(a, C(46., 34., 28.), 0.85 * ss(1.1, 0.6, x)); if (i % 7 == 0) a = mix(a, C(206., 104., 58.), 0.6 * exp(-(x - 2.6) * (x - 2.6) * 1.4));
  }
#elif defined(EUROPA)
  float n = fbm(p * 3.0, 7, 0.6), l = 0.0; a = mix(C(214., 202., 184.), C(236., 230., 220.), ss(-0.2, 0.25, n));
  for (int i = 0; i < 3 + uZero; i++) {
    vec3 q = p * (2.2 + float(i) * 2.1) + vec3(float(i) * 7.0, 3.0, 1.0); q += vec3(noise(p * 3.0), noise(p * 4.0), noise(p * 3.5)) * 0.35;
    l += ss(0.035, 0.0, abs(noise(q))) * (1.0 - 0.25 * float(i));
  }
  a = mix(a, C(140., 92., 66.), 0.62 * cl(l)); a = mix(a, C(168., 128., 98.), 0.35 * ss(0.0, 0.35, n));
#else
  // Charon: grey ice, a dark red cap at its north pole, a belt of canyons
  float n = fbm(p * 4.0, 7, 0.6), la = latDeg(p); a = mix(C(140., 134., 128.), C(172., 167., 160.), ss(-0.3, 0.3, n));
  a = mix(a, C(112., 84., 70.), 0.75 * ss(52.0, 74.0, la + 14.0 * n)); a *= 1.0 + 0.22 * fbm(p * 14.0, 5, 0.6) - 0.16 * g1(la - 6.0 + 9.0 * n, 7.0);
#endif
  outColor = vec4(sqrt(clamp(a, 0.0, 1.0)), 1.0);
}
`,i=`
${e.K}
in vec3 vP;
uniform vec3 uCam, uSun; uniform samplerCube uSurf; uniform float uGain, uFlash;
out vec4 outColor;
void main() {
  vec3 o = uCam, d = normalize(vP - uCam); float b = dot(o, d); vec3 near = o - d * b; float rc = length(near), px = max(fwidth(rc), 1e-6), cover = cl((1.0 - rc) / px + 0.5);
  vec3 N = normalize(o + d * (-b - sqrt(max(1.0 - rc * rc, 0.0)))), a = texture(uSurf, N).rgb; a *= a; float g0 = dot(N, uSun);
  vec3 c = a * vec3(3.1, 3.03, 2.95) * max(g0, 0.0) * ss(-0.03, 0.05, g0) * 0.36;
#ifdef IO
  // Io's volcanoes glow on the night side
  c += vec3(1.0, 0.32, 0.08) * pow(cl(1.0 - 3.2 * a.r), 3.0) * (0.35 + 1.4 * uFlash) * ss(0.08, -0.05, g0);
#endif
  outColor = vec4(c * uGain * cover, cover);
}
`;a.s(["O",0,i,"T",0,g,"i",0,a=>`
${e.K}
${e.x}
out vec4 outColor;
${f[a]}
void main() {
  vec4 c = clouds(begin(gl_FragCoord.xy));
  outColor = vec4(sqrt(clamp(c.rgb, 0.0, 1.0)), cl(c.a));
}
`,"r",0,h],72454);var j=a.i(76740);a.s(["f",0,class{maker;options;mesh;surface;inverse;constructor(a,d,e){this.maker=a,this.options=d,this.inverse=new b.nd;let f=(0,c.n)(j.h,i,{transparent:!0,blending:b.UM,blendEquation:b.qR,blendSrc:b.Vt,blendDst:b.oL,side:b.tw,defines:{[d.kind.toUpperCase()]:1},uniforms:{uCam:{value:new b.cE},uSun:{value:e.clone().applyQuaternion(d.facing.clone().invert())},uSurf:{value:null},uGain:{value:d.gain},uFlash:{value:0}}});this.mesh=new b.kE(new b.Pg(1.1,3),f),this.mesh.position.copy(d.place),this.mesh.scale.setScalar(d.radius),this.mesh.quaternion.copy(d.facing),this.mesh.frustumCulled=this.mesh.visible=!1}async prepare(a){let b=this.maker.surfaces,d=(0,c.n)(j.K,h,{defines:{[this.options.kind.toUpperCase()]:1},uniforms:{uFace:{value:0},uSize:{value:256}}});await b.compile(d);let e=this.surface=b.cube(256),f=[];for(let a=0;a<6;a++)f.push(...b.tiles(d,e,a,256,256,1));f.push(b.shrinkCopies(e),{cost:.1,run:()=>{this.mesh.material.uniforms.uSurf.value=e.texture,this.mesh.visible=!0,d.dispose()}}),a(f)}update(a,b,c,d=!1){this.mesh.visible=!!this.mesh.material.uniforms.uSurf.value&&!d,this.mesh.position.copy(c&&this.options.tall||this.options.place),this.mesh.updateMatrixWorld(!0),this.mesh.renderOrder=a.position.distanceTo(this.mesh.position)>a.position.length()?-1:1,this.mesh.material.uniforms.uCam.value.copy(a.position).applyMatrix4(this.inverse.copy(this.mesh.matrixWorld).invert()),this.mesh.material.uniforms.uFlash.value=b}dispose(){this.surface?.dispose(),this.mesh.material.dispose(),this.mesh.geometry.dispose()}}],36530)}]);})()