(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,76740,58378,30867,a=>{let b=`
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
`,d=`
uniform int uFace;
vec3 cubeDir(vec2 st) {
  if (uFace == 0) return vec3(1.0, -st.y, -st.x);
  if (uFace == 1) return vec3(-1.0, -st.y, st.x);
  if (uFace == 2) return vec3(st.x, 1.0, st.y);
  if (uFace == 3) return vec3(st.x, -1.0, -st.y);
  if (uFace == 4) return vec3(st.x, -st.y, 1.0);
  return vec3(-st.x, -st.y, -1.0);
}
`,e=`
uniform int uFace;
vec4 cubeClip(vec3 d) {
  if (uFace == 0) return vec4(-d.z, -d.y, 0.0, d.x);
  if (uFace == 1) return vec4(d.z, -d.y, 0.0, -d.x);
  if (uFace == 2) return vec4(d.x, d.z, 0.0, d.y);
  if (uFace == 3) return vec4(d.x, -d.z, 0.0, -d.y);
  if (uFace == 4) return vec4(d.x, -d.y, 0.0, d.z);
  return vec4(-d.x, -d.y, 0.0, -d.z);
}
`;a.s(["K",0,b,"W",0,d,"b",0,e,"r",0,c],58378);let f=`
${e}
in vec3 aPivot; in vec3 aFrom; in vec3 aTo;
void main() { gl_Position = cubeClip(gl_VertexID == 0 ? aPivot : (gl_VertexID == 1 ? aFrom : aTo)); }
`,g=`
out vec4 outColor;
void main() { outColor = vec4(1.0); }
`,h=`
${e}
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
`,i=`
in vec3 vP; flat in vec3 vA; flat in vec3 vB;
uniform float uReach;
out vec4 outColor;
void main() {
  vec3 p = normalize(vP), ab = vB - vA, ap = p - vA;
  float d = length(ap - ab * clamp(dot(ap, ab) / dot(ab, ab), 0.0, 1.0));
  outColor = vec4(min(d / uReach, 1.0));
}
`,j=`
${e}
in vec3 aFrom; in vec2 aLight;
out vec2 vQ; flat out float vI;
void main() {
  vec2 q = vec2(gl_VertexID % 2 == 0 ? -1.0 : 1.0, gl_VertexID < 2 ? -1.0 : 1.0);
  vec3 e = normalize(cross(vec3(0.0, 0.0, 1.0), aFrom)), n = cross(aFrom, e);
  vQ = q * 2.6; vI = aLight.x;
  gl_Position = cubeClip(aFrom + (e * q.x + n * q.y) * aLight.y * 2.6);
}
`,k=`
in vec2 vQ; flat in float vI;
out vec4 outColor;
void main() { outColor = vec4(vI * max(exp(-dot(vQ, vQ)) - 0.0012, 0.0)); }
`,l=`
${b}
${d}
uniform float uSize;
out vec4 outColor;
const vec4 A[14] = vec4[14](vec4(23,10,9,30),vec4(22,48,9,11),vec4(30,60,6,11),vec4(27,71,4,4.5),vec4(39,83,3.4,8),vec4(43,104,4.5,12),vec4(43,62,6,11),vec4(-25,132,8,15),vec4(-24,18,7,6),vec4(-23,-69,9,2.5),vec4(-44,-69,7,4),vec4(32,-110,6,8),vec4(6,47,6,5),vec4(33,88,4.5,10));
const float AW[14] = float[14](1.,1.,.9,.85,1.,.8,.75,.85,.8,.95,.7,.75,.8,.7);
const vec4 F[14] = vec4[14](vec4(-4,-62,11,14),vec4(0,21,6,11),vec4(3,112,14,18),vec4(24,95,6,6),vec4(12,75.5,6,1.8),vec4(58,40,8,40),vec4(60,100,7,45),vec4(57,-95,8,40),vec4(35,-83,7,8),vec4(48,15,7,15),vec4(27,112,7,8),vec4(7,81,2,2),vec4(38,138,6,6),vec4(20,84,4,4));
const float FW[14] = float[14](1.,1.,1.,.9,.8,.6,.6,.6,.6,.5,.6,.8,.8,.4);
const vec4 M[16] = vec4[16](vec4(35.5,73,31.5,78.5),vec4(31.5,78.5,28.3,84),vec4(28.3,84,27.7,89),vec4(27.7,89,29,96),vec4(36,72,39,72),vec4(41.5,72,43,84),vec4(37,76,36,92),vec4(33,48,28,54),vec4(42.5,42,41,48),vec4(46,7,47,13),vec4(8,-73,-16,-70),vec4(-16,-70,-40,-71),vec4(38,-106,50,-117),vec4(60,-140,62,-150),vec4(10,38,6,38),vec4(49,88,52,100));
const float MW[16] = float[16](1.,1.,1.,1.,.8,.7,.8,.45,.6,.6,.8,.8,.6,.7,.3,.45);
void main() {
  vec3 p = normalize(cubeDir((gl_FragCoord.xy - 1.0) / uSize * 2.0 - 1.0));
  float la = latDeg(p);
  vec3 w = normalize(p + warp3(p * 9.0, vec3(4, 4, 1), vec3(1, 7, 9), 6, 0.6) * 0.09);
  float a = 0.0, f = 0.0, m = 0.0;
  for (int i = 0; i < 14 + uZero; i++) {
    a += AW[i] * blob(w, A[i].x, A[i].y, A[i].z, A[i].w);
    f += FW[i] * blob(w, F[i].x, F[i].y, F[i].z, F[i].w);
  }
  for (int i = 0; i < 16 + uZero; i++) m += MW[i] * g1(seg(p, M[i].x, M[i].y, M[i].z, M[i].w), 1.9);
  a = cl(a); f = cl(f); m = cl(m);
  float n = fbm(p * 30.0, 7, 0.62), n2 = fbm(p * 6.0, 5, 0.55);
  vec3 grass = mix(C(104., 102., 62.), C(132., 120., 78.), ss(-0.3, 0.3, n + n2));
  vec3 des = mix(C(184., 152., 108.), C(212., 184., 140.), ss(-0.3, 0.3, n2 + 0.6 * n));
  des = mix(des, C(158., 122., 86.), ss(0.05, 0.3, n) * 0.45);
  vec3 fo = mix(C(38., 56., 28.), C(58., 74., 38.), ss(-0.3, 0.3, n));
  vec3 c = mix(grass, fo, ss(0.18, 0.62, f + 0.35 * n2));
  c = mix(c, des, ss(0.25, 0.62, a + 0.35 * n2 + 0.25 * n));
  float rg = ridged(p * 46.0, 3, 0.5), rf = ridged(p * 118.0 + 3.0, 4, 0.55);
  float h = 0.0010 * n + m * (0.0015 * rg + 0.0014 * rf);
  c = mix(c, C(128., 108., 88.), 0.6 * ss(0.2, 0.7, m));
  float snow = ss(66.0, 74.0, abs(la) + 7.0 * n2)
    + 0.90 * ss(0.52, 0.88, m * (0.30 + 0.62 * rg + 0.42 * rf) + 0.55 * fbm(p * 70.0, 5, 0.6)) * ss(8.0, 26.0, abs(la))
    + 0.55 * ss(50.0, 62.0, la + 8.0 * n2) * ss(-0.1, 0.2, n);
  if (la < -62.0) snow = 1.0;
  snow = max(snow, ss(0.27, 0.36, blob(p, 72.0, -40.0, 11.0, 14.0) + 0.10 * n));
  c = mix(c, vec3(0.80, 0.83, 0.86), cl(snow));
  outColor = vec4(c * (1.0 + 0.28 * n), h);
}
`,m=`
${b}
${d}
uniform float uSize;
uniform sampler2D uLand, uFill, uDist, uCity;
out vec4 outColor;
vec3 at(ivec2 q) { return normalize(cubeDir((vec2(q) + 0.5) / uSize * 2.0 - 1.0)); }
void main() {
  ivec2 q = ivec2(gl_FragCoord.xy);
#ifdef PACK_COLOR
  vec3 p = at(q);
  float ice = ss(74.0, 80.0, abs(latDeg(p)) + 5.0 * fbm(p * 7.0, 5, 0.6));
  outColor = vec4(sqrt(clamp(texelFetch(uLand, q + 1, 0).rgb, 0.0, 1.0)), ice);
#else
  float sd = texelFetch(uDist, q, 0).r * (texelFetch(uFill, q, 0).r > 0.5 ? 1.0 : -1.0);
  vec3 n = at(q), tx = at(q + ivec2(1, 0)) - at(q - ivec2(1, 0)), ty = at(q + ivec2(0, 1)) - at(q - ivec2(0, 1));
  float hx = texelFetch(uLand, q + ivec2(2, 1), 0).a - texelFetch(uLand, q + ivec2(0, 1), 0).a;
  float hy = texelFetch(uLand, q + ivec2(1, 2), 0).a - texelFetch(uLand, q + ivec2(1, 0), 0).a;
  vec3 g = (hx * cross(ty, n) + hy * cross(n, tx)) / dot(n, cross(tx, ty));
  vec3 T = normalize(cross(abs(n.z) < 0.9999 ? vec3(0, 0, 1) : vec3(1, 0, 0), n));
  float c = texelFetch(uCity, q, 0).r;
  outColor = vec4(sd * 0.5 + 0.5, clamp(vec2(dot(g, T), dot(g, cross(n, T))) * 0.6, -0.5, 0.5) + 0.5, sqrt(c / (1.0 + c)));
#endif
}
`,n=`
${b}
${d}
uniform float uSize;
out vec4 outColor;
const vec4 CY[12] = vec4[12](vec4(-19,66,9,3.2),vec4(44,152,13,-2.6),vec4(-47,95,14,3),vec4(-50,40,14,3),vec4(51,20,12,-2.4),vec4(12,134,7,-3.2),vec4(47,75,11,-2),vec4(-44,140,13,2.6),vec4(38,-150,13,-2.5),vec4(50,-35,13,-2.6),vec4(-48,-30,14,3),vec4(22,-60,8,-2.6));
void main() {
  vec3 p = normalize(cubeDir(gl_FragCoord.xy / uSize * 2.0 - 1.0)), q = p;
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
  vec3 w = warp3(q * 2.6, vec3(3, 1, 7), vec3(8, 2, 2), 5, 0.55), r = q + w * 0.30;
  float n = fbm(r * vec3(3.1, 3.1, 4.6), 9, 0.60), n2 = fbm(r * vec3(15.0, 15.0, 20.0), 6, 0.62);
  float b = 0.11 * g1(la - 2.0, 7.0) + 0.17 * g1(la - 52.0, 14.0) + 0.19 * g1(la + 52.0, 14.0) - 0.12 * g1(la - 22.0, 11.0) - 0.10 * g1(la + 22.0, 9.0) + 0.08 * ss(66.0, 80.0, abs(la));
  b -= 0.22 * blob(p, 21.0, 76.0, 13.0, 17.0) + 0.16 * blob(p, 24.0, 45.0, 13.0, 22.0) + 0.14 * blob(p, 22.0, 12.0, 12.0, 30.0);
  outColor = vec4(n + 0.24 * n2 + b + cb, 0.0, 0.0, 1.0);
}
`,o=`
out vec3 vP;
void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,p=`
${b}
in vec3 vP;
uniform vec3 uCam, uSun;
uniform samplerCube uSurf, uData, uCloud;
uniform sampler2D uDepthTable;
uniform vec2 uDrift;
uniform float uGain;
out vec4 outColor;
const vec3 BR = vec3(36.9, 86.0, 210.9);
const float BM = 9.0, HR = 0.00126, HM = 0.00019, TOP = 1.0157, G = 0.76;
const float SD = 10.0;

vec3 toCloud(vec3 p) { return vec3(uDrift.x * p.x - uDrift.y * p.y, uDrift.y * p.x + uDrift.x * p.y, p.z); }
float cloudAt(vec3 p, float lod) { return textureLod(uCloud, toCloud(p), lod).r; }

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
  float dt = (t1 - t0) / float(AIR_STEPS), mu = dot(d, uSun);
  vec2 od = vec2(0.0); vec3 sR = vec3(0.0), sM = vec3(0.0);
  float pR = 3.0 / (16.0 * PI) * (1.0 + mu * mu);
  float pM = 3.0 / (8.0 * PI) * ((1.0 - G * G) * (1.0 + mu * mu)) / ((2.0 + G * G) * pow(1.0 + G * G - 2.0 * G * mu, 1.5));
  for (int i = 0; i < AIR_STEPS + uZero; i++) {
    vec3 p = o + d * (t0 + dt * (float(i) + 0.5));
    float r = length(p), h = max(r - 1.0, 0.0), ms = dot(p, uSun) / r;
    vec2 dn = vec2(exp(-h / HR), exp(-h / HM)) * dt;
    od += dn;
    // inside the planet's shadow no sunlight arrives; soften the edge by half a degree
    float lit = ms > 0.0 ? 1.0 : ss(0.9975, 1.0005, r * sqrt(max(1.0 - ms * ms, 0.0)));
    if (lit > 0.0) { vec3 e = fade(od + airToSun(r, ms)) * lit; sR += e * dn.x; sM += e * dn.y; }
  }
  T = fade(od);
  return sR * BR * pR + sM * (BM * pM);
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
    vec4 S = textureGrad(uSurf, p, dpx, dpy), K = textureGrad(uData, p, dpx, dpy);
    float sd = (K.r * 2.0 - 1.0) * SD;
    // the coast is a distance, not a picture, so it stays sharp when you zoom in
    float soft = max(0.35, foot * 1304.0 * 0.6);
    float land = ss(-soft, soft, sd), ice = S.a;
    vec3 T = normalize(cross(vec3(0.0, 0.0, 1.0), N) + vec3(1e-5, 0.0, 0.0)), B = cross(N, T);
    vec2 sl = (K.gb - 0.5) / 0.6;
    vec3 n = normalize(N - (T * sl.x + B * sl.y) * 0.8 * land);
    vec3 landC = S.rgb * S.rgb;
    float fine = 0.0;
#ifdef DETAIL
    float dk = ss(0.0022, 0.0006, foot);
    if (dk > 0.0) {
      fine = dk * (noise(p * 190.0) + 0.55 * noise(p * 430.0) * ss(0.0010, 0.0005, foot));
      landC *= 1.0 + 0.26 * fine;
    }
#endif
    vec3 sea = mix(vec3(0.0045, 0.0125, 0.035), vec3(0.010, 0.040, 0.062), ss(-9.0, -0.3, sd) * 0.62);
    sea = mix(sea, vec3(0.72, 0.77, 0.80), ice);
    vec3 su = mix(sea, landC, land);
    float nl = max(dot(n, s), 0.0) * ss(-0.02, 0.16, g0);

    float lod = max(log2(foot * CLOUD_SIZE * 0.5), 0.0);
    float cd = cloudAt(p, lod) + 0.05 * fine;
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
    float cg = cloudAt(normalize(p + normalize(side + 1e-5) * 0.006), lod) + 0.05 * fine - cd;
    vec3 cc = L * 0.80 * cl(g0) * cl(1.0 - 1.5 * cg) * ss(-0.06, 0.12, g0 + 0.04);
    cs = mix(cs, cc, ca * 0.93);

    night = ss(0.06, -0.10, g0);
    if (night > 0.0) {
      float c = K.a * K.a; c = c / max(1.0 - c, 0.02); c = c / (1.0 + 0.55 * c) * 0.8 * mix(0.12, 1.0, land);
      cs += mix(vec3(1.0, 0.66, 0.36), vec3(1.0, 0.84, 0.62), cl(c)) * c * 2.7 * night * (1.0 - 0.80 * ca);
      cs += vec3(0.0010, 0.0016, 0.0030) * night * (1.0 + 3.0 * ca);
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
`,q=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`;a.s(["B",0,k,"K",0,q,"M",0,l,"N",0,j,"O",0,g,"S",0,i,"W",0,p,"h",0,o,"k",0,f,"n",0,h,"t",0,m,"w",0,n],76740);var r=a.i(90072);a.s(["B",0,class{maker;scene;jobs;total;left;visible;constructor(a){this.maker=a,this.scene=new r.P6,this.jobs=new Set,this.total=0,this.left=0,this.visible=!1}get progress(){return this.total?1-this.left/this.total:0}get finished(){return this.total>0&&0===this.left}queue(a){let b=a.map(a=>{let b={cost:a.cost,run:()=>{a.run(),this.jobs.delete(b),this.left-=a.cost,this.jobs.size||(this.left=0)}};return this.jobs.add(b),this.total+=a.cost,this.left+=a.cost,b});this.maker.queue.add(b)}},"N",0,function(a,b,c){let d,e,f=(d=a*Math.PI/180,e=b*Math.PI/180,new r.cE(Math.cos(d)*Math.cos(e),Math.cos(d)*Math.sin(e),Math.sin(d))),g=new r.cE(0,0,1).cross(f).normalize(),h=f.clone().cross(g),i=c*Math.PI/180,j=Math.cos(i),k=Math.sin(i),l=g.clone().multiplyScalar(j).addScaledVector(h,k),m=g.clone().multiplyScalar(-k).addScaledVector(h,j);return new r.as().setFromRotationMatrix(new r.nd().makeBasis(l,m,f).transpose())}],30867)},47370,a=>{var b=a.i(90072),c=a.i(54741),d=a.i(95599),e=a.i(92320),f=a.i(58378);let g=`
${f.K}
uniform vec2 uSizes;
out vec4 outColor;
void main() {
  vec2 u = gl_FragCoord.xy / uSizes;
  float r = 3.0 + u.x * 12.5, a = u.y * 2.0 * PI; vec2 k = vec2(cos(a), sin(a));
  float n0 = fbm(vec3(r * 2.1, k * 1.95), 6, 0.62), n2 = fbm(vec3(r * 7.5, k.x * 3.4, k.y * 3.4 + 4.0), 5, 0.62);
  outColor = vec4(cl((n0 * 0.9 + 0.6 * n2) * 0.8 + 0.5));
}
`,h=`
${f.K}
${f.W}
uniform float uSize;
out vec4 outColor;
void main() {
  vec3 d = normalize(cubeDir(gl_FragCoord.xy / uSize * 2.0 - 1.0));
  float b = dot(d, normalize(vec3(0.35, 0.62, -0.70)));
  float n = fbm(d * 4.0, 7, 0.58), du = ridged(d * 5.0 + vec3(2, 5, 1), 6, 0.55);
  float m = exp(-b * b * 17.0) * (0.6 + 1.5 * n) * (1.0 - 0.85 * ss(0.35, 0.75, du) * exp(-b * b * 70.0));
  outColor = vec4(sqrt(cl(max(m, 0.0) * 0.5)));
}
`,i=`
out vec3 vRay;
uniform mat4 uUnproject;
void main() { vRay = (uUnproject * vec4(position.xy, 0.0, 1.0)).xyz; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,j=`
${f.K}
in vec3 vRay;
uniform vec3 uCam;
uniform mat3 uView;
uniform sampler2D uPath, uEscape, uDisc, uGlow;
uniform samplerCube uBand;
uniform float uCritical, uPixel, uGain;
uniform vec4 uClock;      // two disc times and their weights, so the streaks never wind up too tightly
out vec4 outColor;

float col(float al) {
  float d = al - uCritical;
  return 0.5 + 0.5 * (d < 0.0 ? -pow(-d / uCritical, 1.0 / 3.0) : pow(cl(d / RIGHT), 1.0 / 3.0));
}
vec2 path(float al, float ph) { return textureLod(uPath, vec2(col(al), ph / PHI_MAX), 0.0).rg; }
vec3 glow(float T) { return textureLod(uGlow, vec2((clamp(T, 1500.0, 12500.0) - 1500.0) / 11000.0, 0.5), 0.0).rgb; }

float streaks(float r, float ph, float w) {
  float om = sqrt(0.5 / (r * r * r)), u = (r - 3.0) / 12.5, lod = max(log2(max(w, 1e-5) / 12.5 * DISC_TEXELS) - 0.7, 0.0);
  float a = textureLod(uDisc, vec2(u, (ph - om * uClock.x) / (2.0 * PI)), lod).r;
  float b = textureLod(uDisc, vec2(u, (ph - om * uClock.y) / (2.0 * PI)), lod).r;
  float m = (a - 0.5) * uClock.z + (b - 0.5) * uClock.w;
  return ss(-0.45, 0.40, m / 0.8);
}

// light and thickness of the disc where a path crosses it
vec4 gas(float al, float ph, vec3 e1, vec3 e2, float w) {
  vec2 U = path(al, ph);
  if (U.x <= 0.064 || U.x >= 0.3334) return vec4(0.0);
  float r = 1.0 / U.x, dr = -U.y / (U.x * U.x);
  vec3 er = cos(ph) * e1 + sin(ph) * e2, ea = -sin(ph) * e1 + cos(ph) * e2;
  vec3 dir = normalize(er * dr + ea * r), tv = vec3(-er.z, 0.0, er.x);
  float vel = sqrt(0.5 / (r - 1.0)), cv = -dot(tv, dir);
  // the Doppler effect and the pull of gravity change both colour and brightness
  float gg = sqrt(1.0 - vel * vel) / (1.0 - vel * cv) * sqrt(1.0 - 1.0 / r);
  float de = streaks(r, atan(er.z, er.x), w);
  float prof = pow(r / 3.0, -2.1) * pow(max(0.0, 1.0 - sqrt(3.0 / r)), 0.55) * 3.6;
  float a = cl((0.22 + 0.95 * de) * ss(15.5, 9.5, r) * ss(3.0, 3.35, r) * 1.15);
  vec3 c = glow(6600.0 * pow(r / 4.2, -0.62) * gg) * prof * pow(gg, 3.4) * (0.25 + 1.25 * de) * 3.1;
  return vec4(c * a, a * 0.93);
}

// one star at most in each small patch of sky, so only one patch has to be looked at
vec3 starLayer(vec2 st, int face, float N, float prob, float top, uint seed, float sg, float dim, vec3 d) {
  vec2 q = (st * 0.5 + 0.5) * N, c = floor(q);
  uint s = hsh(ivec3(ivec2(c), face), seed);
  if (rnd(s) > prob) return vec3(0.0);
  vec2 e = c + 0.15 + 0.7 * vec2(rnd(s), rnd(s));
  vec2 g = (q - e) * 2.0 / N / (1.0 + dot(st, st) * 0.4);
  float q2 = dot(g, g) / (sg * sg);
  if (q2 > 9.0) return vec3(0.0);
  float m = pow(rnd(s), 9.0) * top + 0.012;
  return glow(3800.0 + 6500.0 * rnd(s)) * m * dim * exp(-q2 * 0.9);
}
vec3 stars(vec3 d, float sg, float dim) {
  vec3 a = abs(d); int f; vec2 st;
  if (a.x >= a.y && a.x >= a.z) { f = d.x > 0.0 ? 0 : 1; st = d.yz / a.x; }
  else if (a.y >= a.z) { f = d.y > 0.0 ? 2 : 3; st = d.xz / a.y; }
  else { f = d.z > 0.0 ? 4 : 5; st = d.xy / a.z; }
  return starLayer(st, f, 38.0, 0.34, 2.6, 99u, sg, dim, d) + starLayer(st, f, 90.0, 0.58, 0.7, 100u, sg, dim, d) + starLayer(st, f, 190.0, 0.55, 0.28, 101u, sg, dim, d);
}

void main() {
  vec3 v = normalize(uView * vRay), e1 = normalize(uCam);
  float cz = -dot(v, e1); vec3 side = v + e1 * cz; float sn = length(side);
  float al = atan(sn, cz);
  vec3 e2 = side / max(sn, 1e-6);
  float first = atan(-e1.y, e2.y); if (first < 0.0) first += PI;
  vec3 c = vec3(0.0); float tr = 1.0;

  float r0 = 1.0 / max(path(al, first).x, 0.02), w0 = length(vec2(dFdx(r0), dFdy(r0)));
  vec4 g = gas(al, first, e1, e2, w0 > 2.0 ? 0.1 : w0);
  c += g.rgb; tr *= 1.0 - g.a;
  // the bent images are squeezed very thin, so take several samples inside each pixel
  for (int k = 1; k < 3 + uZero; k++) {
    float ph = first + float(k) * PI; vec4 acc = vec4(0.0);
    float ua = path(al - uPixel * 0.5, ph).x, ub = path(al + uPixel * 0.5, ph).x;
    if (max(ua, ub) <= 0.064 || min(ua, ub) >= 0.3334) continue;
    float w = abs(1.0 / clamp(ua, 0.06, 0.34) - 1.0 / clamp(ub, 0.06, 0.34)) / float(SUBS);
    for (int j = 0; j < SUBS + uZero; j++) acc += gas(al + uPixel * ((float(j) + 0.5) / float(SUBS) - 0.5), ph, e1, e2, w);
    acc /= float(SUBS);
    c += acc.rgb * tr; tr *= 1.0 - acc.a;
  }
  // the sky behind, seen in the direction in which this path finally leaves
  float leave = textureLod(uEscape, vec2(col(al), 0.5), 0.0).r;
  vec3 d = normalize(cos(leave) * e1 + sin(leave) * e2);
  float stretch = max(length(dFdx(d)), length(dFdy(d)));
  if (al > uCritical && tr > 0.003) {
    float sg = uPixel * 1.15;
    float dim = min(1.0, pow(sg * 2.2 / max(stretch, 1e-6), 2.0));
    float m = textureLod(uBand, d, 0.0).r;
    c += tr * (stars(d, sg, dim) + m * m * 2.0 * vec3(0.050, 0.043, 0.037)) * ss(uCritical, uCritical + uPixel * 1.5, al);
  }
  outColor = vec4(min(c, vec3(60.0)) * uGain, 1.0);
}
`;var k=a.i(76740);let l={width:512,height:320,phiMax:9.6,right:1.25};function m(a){let b=1/a;return Math.asin(Math.min(1,b/Math.sqrt(4/27+b*b*b)))}var n=a.i(30867);class o extends n.B{id="black-hole";mesh;paths=new Float32Array(l.width*l.height*2);escape=new Float32Array(l.width);escapeRG=new Float32Array(2*l.width);pathMap;escapeMap;glowMap;disc;band;solvedAt=0;float;trash=[];toDisc=new b.as;gone=!1;constructor(a,f){super(a),this.float=f;let g=(a,c)=>{let d=new b.U7(f?new Float32Array(a*c*2):new Uint16Array(a*c*2),a,c,b.V9,f?b.h5:b.HN);return d.minFilter=d.magFilter=b.VV,d};this.pathMap=g(l.width,l.height),this.escapeMap=g(l.width,1);let h=new Uint16Array(1024);for(let a=0;a<256;a++){let c=(0,e.A)(1500+(a+.5)/256*11e3);h.set([...c.map(a=>b.km.toHalfFloat(a)),b.km.toHalfFloat(1)],4*a)}this.glowMap=new b.U7(h,256,1,b.W1,b.HN),this.glowMap.minFilter=this.glowMap.magFilter=b.VV,this.glowMap.needsUpdate=!0;let[k,m]=a.quality.disc;this.disc=a.surfaces.sheet(k,m,b.Tr,b.Zi,!0),this.band=a.surfaces.cube(256,b.Tr,b.Zi);let n=(0,d.n)(i,j,{defines:{SUBS:a.quality.ringSamples,PHI_MAX:l.phiMax.toFixed(4),RIGHT:l.right.toFixed(4),DISC_TEXELS:`${k}.0`},uniforms:{uUnproject:{value:new b.nd},uCam:{value:new b.cE},uView:{value:new b.hm},uPath:{value:this.pathMap},uEscape:{value:this.escapeMap},uDisc:{value:this.disc.texture},uGlow:{value:this.glowMap},uBand:{value:this.band.texture},uCritical:{value:0},uPixel:{value:.001},uGain:{value:c.f["black-hole"].gain},uClock:{value:new b.$h(0,0,1,0)}}});this.mesh=new b.kE((0,d.q)(),n),this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}async prepare(){let a=this.maker.surfaces,[c,e]=this.maker.quality.disc,f=(0,d.n)(k.K,g,{uniforms:{uSizes:{value:new b.wq(c,e)}}}),i=(0,d.n)(k.K,h,{uniforms:{uFace:{value:0},uSize:{value:256}}});if(this.trash.push(f,i),await Promise.all([a.compile(f),a.compile(i)]),this.gone)return;let j=[];this.disc.texture.generateMipmaps=!1;let l=a.tiles(f,this.disc,0,c,e,.4),m=l[l.length-1];l[l.length-1]={cost:m.cost,run:()=>{this.disc.texture.generateMipmaps=!0,m.run()}},j.push(...l);for(let b=0;b<6;b++)j.push(...a.tiles(i,this.band,b,256,256,.5));j.push(a.shrinkCopies(this.band),{cost:.1,run:()=>{this.visible=!0,this.trash.forEach(a=>a.dispose()),this.trash=[]}}),this.queue(j)}solve(a){if(!(Math.abs(a-this.solvedAt)<2e-4*a)){this.solvedAt=a,function(a,b,c){let{width:d,height:e,phiMax:f,right:g}=l,h=m(a),i=f/e,j=1/a;for(let a=0;a<d;a++){let f=(a+.5)/d*2-1,k=j,l=j/Math.tan(Math.max(1e-5,h+(f<0?h:g)*f*f*f)),m=-1,n=!1,o=a=>{let b=l,c=1.5*k*k-k,d=k+a/2*b,e=l+a/2*c,f=1.5*d*d-d,g=k+a/2*e,h=l+a/2*f,i=1.5*g*g-g,j=k+a*h,m=l+a*i,n=1.5*j*j-j;k+=a/6*(b+2*e+2*h+m),l+=a/6*(c+2*f+2*i+n)};for(let c=0;c<e;c++){let e=k,f=l;if(!n){if(o(0===c?i/2:i),m<0&&k<=0){let a=0===c?i/2:i;m=(0===c?0:(c-.5)*i)+e/(e-k)*a}k>1.4&&(n=!0,k=1.4,l=f)}m>=0&&(n=!0,k=Math.max(-.4,e+Math.min(l,-.02)*i));let g=(c*d+a)*2;b[g]=k,b[g+1]=l}c[a]=m}let k=f;for(let a=d-1;a>=0;a--)c[a]>0?k=c[a]:c[a]=k}(a,this.paths,this.escape);for(let a=0;a<l.width;a++)this.escapeRG[2*a]=this.escape[a];if(this.float)this.pathMap.image.data.set(this.paths),this.escapeMap.image.data.set(this.escapeRG);else{let a=this.pathMap.image.data,c=this.escapeMap.image.data;for(let c=0;c<a.length;c++)a[c]=b.km.toHalfFloat(this.paths[c]);for(let a=0;a<c.length;a++)c[a]=b.km.toHalfFloat(this.escapeRG[a])}this.pathMap.needsUpdate=this.escapeMap.needsUpdate=!0}}update({camera:a,time:d,pixel:e,tall:f}){let g=c.f["black-hole"],h=this.mesh.material.uniforms;this.solve(a.position.length());let i=g.lat*Math.PI/180,j=(f?g.tall.roll:g.wide.roll)*Math.PI/180;this.toDisc.setFromAxisAngle(new b.cE(1,0,0),-i).multiply(new b.as().setFromAxisAngle(new b.cE(0,0,1),j)),h.uCam.value.copy(a.position).applyQuaternion(this.toDisc),h.uView.value.setFromMatrix4(new b.nd().makeRotationFromQuaternion(this.toDisc).multiply(new b.nd().extractRotation(a.matrixWorld))),h.uUnproject.value.copy(a.projectionMatrixInverse),h.uCritical.value=m(a.position.length()),h.uPixel.value=e;let k=d/26%1,l=(k+.5)%1,n=Math.sin(Math.PI*k),o=Math.sin(Math.PI*l);h.uClock.value.set((k-.5)*26*2.2,(l-.5)*26*2.2+211,n,o)}dispose(){this.gone=!0,this.maker.queue.drop(this.jobs),[...this.trash,this.pathMap,this.escapeMap,this.glowMap,this.disc,this.band,this.mesh.material,this.mesh.geometry].forEach(a=>a.dispose())}}a.s(["BlackHole",0,o],47370)}]);})()