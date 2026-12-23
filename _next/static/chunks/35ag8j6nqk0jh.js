(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,28639,a=>{"use strict";var b=a.i(90072),c=a.i(54741),d=a.i(91316),e=a.i(95599),f=a.i(76740),g=a.i(58378);let h=`
${g.K}
${g.W}
uniform float uSize;
out vec4 outColor;
const vec4 SB[19] = vec4[19](vec4(90,150,143,120),vec4(80,163,153,126),vec4(70,184,170,138),vec4(60,196,180,146),vec4(52,205,188,152),vec4(45,199,180,143),vec4(36,214,196,158),vec4(28,208,188,148),vec4(20,222,203,164),vec4(13,214,192,150),vec4(6,232,215,178),vec4(0,236,220,186),vec4(-6,231,213,176),vec4(-13,212,191,150),vec4(-20,221,202,163),vec4(-30,206,187,149),vec4(-45,198,180,144),vec4(-60,190,174,142),vec4(-90,156,148,126));
vec3 band(float la) {
  vec3 c = C(156., 148., 126.);
  for (int i = 0; i < 18 + uZero; i++) if (la <= SB[i].x && la >= SB[i + 1].x) {
    float t = (SB[i].x - la) / (SB[i].x - SB[i + 1].x); t = t * t * (3.0 - 2.0 * t);
    c = mix(C(SB[i].y, SB[i].z, SB[i].w), C(SB[i + 1].y, SB[i + 1].z, SB[i + 1].w), t);
  }
  return c;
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
void main() {
  vec3 q = normalize(cubeDir(gl_FragCoord.xy / uSize * 2.0 - 1.0));
  for (int i = 0; i < 3 + uZero; i++) q = curlStep(q, vec3(8.0, 8.0, 26.0), 0.0008, 3);
  float la = latDeg(q) + 0.9 * fbm(q * vec3(3.0, 3.0, 40.0), 5, 0.55);
  float f = fbm(q * vec3(3.0, 3.0, 95.0), 5, 0.6);
  outColor = vec4(sqrt(band(la) * (1.0 + 0.10 * f)), 1.0);
}
`,i=`
${g.K}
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
`,j=`
${g.K}
in vec3 vP;
uniform vec3 uCam, uSun;
uniform samplerCube uSurf;
uniform sampler2D uRings;
uniform float uGain;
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
  vec3 a = texture(uSurf, p).rgb; a *= a;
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
`;var k=a.i(47230),l=a.i(30867);let m="66000.0",n="141000.0";class o extends l.B{id="saturn";view=c.f.saturn;mesh;titan;cubes=[];rings;trash=[];spin=0;inverse=new b.nd;sun=new b.cE(...c.f.saturn.sun).normalize();gone=!1;constructor(a){super(a),this.rings=a.surfaces.sheet(a.quality.ring,1,b.W1,b.HN);let c=(0,e.n)(f.h,j,{transparent:!0,blending:b.UM,blendEquation:b.qR,blendSrc:b.Vt,blendDst:b.oL,side:b.tw,defines:{RING_IN:m,RING_OUT:n,RING_TEXELS:`${a.quality.ring}.0`},uniforms:{uCam:{value:new b.cE},uSun:{value:new b.cE},uSurf:{value:null},uRings:{value:this.rings.texture},uGain:{value:this.view.gain}}});this.mesh=new b.kE(new b.kG(4.72,4.72,1.86),c),this.mesh.frustumCulled=!1,this.titan=new k.f(a,{kind:"titan",place:new b.cE(-3.79,.66,-4),radius:.08,sun:this.sun,facing:new b.as,gain:.8}),this.scene.add(this.mesh,this.titan.mesh)}async prepare(){let{surfaces:a,quality:b}=this.maker,c=(0,e.n)(f.K,i,{defines:{RING_IN:m,RING_OUT:n},uniforms:{uSize:{value:b.ring}}}),d=(0,e.n)(f.K,h,{uniforms:{uFace:{value:0},uSize:{value:1}}});if(this.trash.push(c,d),await Promise.all([a.compile(c),a.compile(d)]),this.gone)return;this.queue([{cost:.5,run:()=>a.draw(c,this.rings)}]);let g=(b,c)=>{let e=a.cube(b);this.cubes.push(e);let f=[];for(let c=0;c<6;c++)f.push(...a.tiles(d,e,c,b,b,.8,()=>{d.uniforms.uSize.value=b}));f.push(a.shrinkCopies(e),{cost:.1,run:()=>{for(this.mesh.material.uniforms.uSurf.value=e.texture;this.cubes[0]!==e;)this.cubes.shift().dispose();this.visible=!0,c&&this.clean()}}),this.queue(f)};g(192,!1),g(b.saturn,!0)}clean(){this.trash.forEach(a=>a.dispose()),this.trash=[]}update({camera:a,dt:c,tall:e}){this.spin+=c*d._/(3600*d.z.saturn)*Math.PI*2;let f=this.view;this.mesh.quaternion.copy((0,l.N)(f.lat,f.lon,e?f.tall.roll:f.wide.roll)).multiply(new b.as().setFromAxisAngle(new b.cE(0,0,1),this.spin)),this.mesh.updateMatrixWorld(!0);let g=this.mesh.material.uniforms;g.uCam.value.copy(a.position).applyMatrix4(this.inverse.copy(this.mesh.matrixWorld).invert()),g.uSun.value.copy(this.sun).applyQuaternion(this.mesh.quaternion.clone().invert()),this.titan.update(a,a.position.length())}dispose(){this.gone=!0,this.maker.queue.drop(this.jobs),this.clean(),this.cubes.forEach(a=>a.dispose()),this.rings.dispose(),this.titan.dispose(),this.mesh.material.dispose(),this.mesh.geometry.dispose()}}a.s(["Saturn",0,o],28639)}]);