(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,59004,a=>{"use strict";let b;var c=a.i(90072),d=a.i(89970),e=a.i(5636),f=a.i(90783),g=a.i(9609),h=a.i(28515),i=a.i(95599),j=a.i(58378);let k=`
in vec3 aDir; in vec3 aColor; in vec2 aLight;
uniform mat3 uTurn; uniform vec2 uLens; uniform vec2 uHalf; uniform vec2 uCentre;
uniform float uPull, uTrail, uSize, uGain, uTime, uTwinkle;
out vec2 vQ; out vec3 vC; flat out float vLong;
float gone(float t) { t = clamp(t, 0.0, 1.0); return 1.0 - t * (0.42 + 0.58 * t * t); }
void main() {
  vec3 d = uTurn * aDir;
  if (d.z > -0.05) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec2 at = d.xy / -d.z * uLens;                                  // pixels from the centre
  float far = length(at) / uHalf.y, t = uPull * 1.18 - 0.14 * aLight.y - 0.03 * far;
  vec2 head = at * gone(t), tail = at * gone(t - uTrail);
  vec2 along = tail - head; float len = length(along); vec2 dir = len > 0.01 ? along / len : vec2(1.0, 0.0), side = vec2(-dir.y, dir.x);
  float s = uSize * aLight.x;
  vec2 q = vec2(float(gl_VertexID % 2) * 2.0 - 1.0, float(gl_VertexID / 2));
  vec2 p = head + dir * mix(-3.0 * s, len + 3.0 * s, q.y) + side * q.x * 3.0 * s;
  vQ = vec2(q.x * 3.0, mix(-3.0 * s, len + 3.0 * s, q.y) / s); vLong = len / s;
  // a longer line spreads the same light, but keeps a bright head
  float merge = smoothstep(0.0, 0.10, gone(t));
  // stars twinkle, each in its own rhythm; bright ones a little less
  float own = fract(float(gl_InstanceID) * 0.61803399), beat = sin(uTime * (1.3 + 2.9 * own) + own * 190.0) * sin(uTime * (0.7 + 1.7 * fract(own * 7.3)) + own * 71.0);
  vC = aColor * uGain * merge / (1.0 + 0.10 * vLong) * (1.0 + uTwinkle * beat);
  gl_Position = vec4((p + uCentre) / uHalf, 0.0, 1.0);
}
`,l=`
in vec2 vQ; in vec3 vC; flat in float vLong; out vec4 outColor;
void main() {
  float past = max(vQ.y - vLong, 0.0) + max(-vQ.y, 0.0);
  float fade = vLong > 0.5 ? pow(clamp(1.0 - vQ.y / (vLong + 0.001), 0.0, 1.0), 1.4) : 1.0;
  outColor = vec4(vC * exp(-0.5 * (vQ.x * vQ.x + past * past)) * mix(1.0, fade, clamp(vLong * 0.5, 0.0, 1.0)), 0.0);
}
`,m=`
precision highp sampler3D;
uniform sampler3D uCloud, uFine; uniform sampler2D uShade;
uniform mat3 uOrbit; uniform vec4 uStage; uniform vec2 uHalf, uCentre;
uniform float uEven, uScale, uCam, uLens, uWeight, uSteps, uWave, uFlash, uFineOn;
out vec4 outColor;
float jitter(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
void main() {
  // everything is measured in ball radii; z is the distance along the view
  vec3 d = uOrbit * vec3((gl_FragCoord.xy - uHalf - uCentre) / uLens, -1.0) / uScale, o = uOrbit * vec3(0.0, 0.0, uCam / uScale);
  outColor = vec4(0.0);
  float A = dot(d, d), B = dot(o, d), D = B * B - A * (dot(o, o) - 1.0);
  if (D <= 0.0) return;
  D = sqrt(D);
  float mid = -B / A, z0 = max((-B - D) / A, 0.05), z1 = (-B + D) / A;
  if (z1 <= z0) return;
  // steps crowd together where the view passes closest to the middle: that is where the detail is
  // a view through the thin edge of the ball needs fewer steps than one through its middle
  float len = sqrt(A), steps = floor(uSteps * mix(0.42, 1.0, clamp((z1 - z0) * len * 0.62, 0.0, 1.0)));
  float a = max(length(o + d * mid), 0.10) / len, s0 = asinh((z0 - mid) / a), ds = (asinh((z1 - mid) / a) - s0) / steps;
  float up = exp(s0 + ds * jitter(gl_FragCoord.xy)), more = exp(ds);
  vec3 c = vec3(0.0);
  int n = int(steps);
  for (int i = 0; i < n; i++) {
    float down = 1.0 / up, z = mid + a * 0.5 * (up - down), dz = a * 0.5 * (up + down); up *= more;
    vec3 p = o + d * z;
    float r2 = max(dot(p, p), 9e-6), k = exp2(-0.177419 * log2(r2)); // the ball is squeezed towards its middle: k undoes that
    vec3 at = p * (k * 0.5) + 0.5; vec4 thick = textureLod(uCloud, at, 0.0);
    if (uFineOn > 0.0) thick = mix(thick, textureLod(uFine, at, 0.0), uFineOn); // for a moment, while the fine threads replace the soft ones
    float v = dot(thick, uStage) + uEven, zz = z * z;
    // a wave of light runs outwards through the threads after every flash
    float r = sqrt(r2), w = (r - 1.15 * uWave) / (0.05 + 0.10 * uWave), pulse = 1.0 + 1.9 * (1.0 - uWave) * exp(-w * w) + 0.35 * uFlash * exp(-r * 7.0);
    c += textureLod(uShade, vec2(r, 0.5), 0.0).rgb * (pulse * v * v * v * k * k * k * dz * zz * min(1.0 / (zz + 0.02), 17.0) * clamp((z - 0.05) * 4.0, 0.0, 1.0));
  }
  outColor = vec4(c * (ds * uWeight), 0.0);
}
`,n=`
${j.K}
uniform float uSize;
out vec4 outColor;
float arm(float R, float th, float off, float w) {
  const float pit = 0.222;
  float ph = mod(th - log(R / 3.2) / tan(pit) - off, 2.0 * PI); if (ph > PI) ph -= 2.0 * PI;
  float d = ph * R * sin(pit); return exp(-d * d / (w * w));
}
void main() {
  vec3 p = vec3((gl_FragCoord.x / uSize - 0.5) * 36.0, 0.0, (gl_FragCoord.y / uSize - 0.5) * 36.0);
  float R = length(p.xz) + 1e-4, th = atan(p.z, p.x);
  if (R > 17.6) { outColor = vec4(0.0); return; }
  vec3 q = p * 0.55; float w1 = fbm(q, 5, 0.55), w2 = fbm(q + vec3(9, 3, 1), 5, 0.55);
  float Rw = max(R + 1.5 * w1, 0.1), tw = th + 0.20 * w2;
  float ar = arm(Rw, tw, 0.05, 0.78) + arm(Rw, tw, 0.05 + PI, 0.78) + 0.55 * (arm(Rw, tw, 0.05 + PI / 2.0, 0.52) + arm(Rw, tw, 0.05 + 1.5 * PI, 0.52));
  ar *= ss(2.6, 4.4, R);
  float cloud = ss(-0.30, 0.50, fbm(p * 2.3 + vec3(w1, w2, w1) * 0.9, 7, 0.66)), ex = exp(-R / 5.4) * ss(17.0, 11.5, R);
  float hii = ss(0.30, 0.52, fbm(p * 2.3 + 5.0, 4, 0.6)) * ar;
  // a few tight knots of new stars along the arms
  float knots = ss(0.34, 0.62, fbm(p * 5.5 + 11.0, 4, 0.55)) * ar;
  float d1 = arm(Rw, tw, -0.15, 0.40) + arm(Rw, tw, PI - 0.15, 0.40) + 0.6 * (arm(Rw, tw, PI / 2.0 - 0.15, 0.32) + arm(Rw, tw, 1.5 * PI - 0.15, 0.32));
  float fil = ridged(p * 1.25 + vec3(w1, w2, w1) * 1.2, 7, 0.62);
  float ba = 27.0 * PI / 180.0, bx = p.x * cos(ba) + p.z * sin(ba), bz = -p.x * sin(ba) + p.z * cos(ba);
  float bd = exp(-pow((bz - 0.45 * sign(bx)) / 0.22, 2.0)) * ss(4.2, 3.0, abs(bx)) * ss(0.5, 1.1, abs(bx));
  float dust = (d1 * ss(2.2, 3.6, R) * ss(0.25, 0.75, fil) * 2.4 + 0.55 * ss(0.42, 0.85, fil) * ss(1.5, 3.5, R) + 1.1 * bd) * ss(17.0, 10.0, R) * (0.35 + 0.9 * exp(-R / 9.0));
  outColor = vec4((1.5 + 0.8 * cloud) * ex, ex * ar * (0.44 + 1.12 * cloud * cloud) + 0.45 * ex * knots, hii * ex, dust);
}
`,o=`
uniform sampler2D uMap;
vec4 plane(vec2 p, float lod) { return textureLod(uMap, p / 36.0 + 0.5, lod); }
vec3 bulge(vec3 p) {
  const float ba = 0.4712389;
  float bx = p.x * cos(ba) + p.z * sin(ba), bz = -p.x * sin(ba) + p.z * cos(ba);
  float bar = exp(-sqrt(bx * bx / 6.25 + bz * bz / 0.64 + p.y * p.y / 0.2704) * 1.75), bu = exp(-sqrt(dot(p.xz, p.xz) / 1.5625 + p.y * p.y / 0.7225) * 2.1);
  return vec3(1.0, 0.80, 0.56) * (3.1 * bar + 4.4 * bu);
}
`,p=`
${j.K}
uniform vec2 uSize; out vec4 outColor;
void main() {
  vec2 q = gl_FragCoord.xy / uSize; float a = (q.x - 0.5) * 2.0 * PI, y = (q.y - 0.5) * 2.0;
  vec3 s = vec3(sqrt(max(1.0 - y * y, 0.0)) * vec2(sin(a), cos(a)), y).xzy * vec3(5.5, 9.0, 5.5);
  outColor = vec4(ss(0.42, 0.80, ridged(s + 3.0, 5, 0.6)), fbm(s * 1.7 + 8.0, 5, 0.6) * 0.5 + 0.5, 0.0, 1.0);
}
`,q=`
#define PI 3.14159265359
in vec3 vRay;
${o}
uniform vec3 uCam; uniform mat3 uView; uniform float uGain, uPixel, uTexels, uInside, uSteps, uWave; uniform sampler2D uRift;
out vec4 outColor;
float jitter(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
void main() {
  vec3 d = normalize(uView * vRay), o = uCam;
  float dy = abs(d.y) < 1e-4 ? 1e-4 : d.y, a = (1.5 - o.y) / dy, b = (-1.5 - o.y) / dy;
  float t0 = max(min(a, b), 0.0), t1 = max(a, b);
  // stay inside the disc's outer edge
  float A = dot(d.xz, d.xz), B = dot(o.xz, d.xz), D = B * B - A * (dot(o.xz, o.xz) - 306.0);
  if (t1 <= t0 || D <= 0.0) { outColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  D = sqrt(D); t0 = max(t0, (-B - D) / A); t1 = min(t1, (-B + D) / A);
  if (t1 <= t0) { outColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  float tm = clamp(-o.y / dy, t0, t1), ju = jitter(gl_FragCoord.xy), prev = t0;
  // clouds thinner than their height would smear along the view; most of that slant is taken out
  vec2 slant = d.xz / (sign(dy) * max(abs(dy), 0.25)) * 0.62;
  vec3 T = vec3(1.0), c = vec3(0.0); float puff = 1.0 + 2.2 * uInside, along = 1.0 - smoothstep(0.03, 0.16, abs(d.y));
  int n = int(uSteps);
  for (int i = 0; i < n; i++) {
    // steps crowd together near the middle plane, where the arms and the dust are
    float u = (float(i) + ju) / uSteps * 2.0 - 1.0, w = u * u * u * 0.8 + u * 0.2;
    float t = w < 0.0 ? tm + (tm - t0) * w : tm + (t1 - tm) * w, v = u * 0.5 + 0.5;
    // along the disc instead of through it there is no middle to crowd around: spread the steps out from the camera
    t = mix(t, t0 + (t1 - t0) * v * v, along);
    float dt = t - prev; prev = t;
    if (dt <= 0.0) continue;
    // seen from inside, the disc is drawn a little thicker, or it would shrink to a hard line
    vec3 p = o + d * t; float z = abs(p.y) / puff;
    // a ripple of light runs out from the core along the arms
    float x = (length(p.xz) - 17.5 * uWave) / (0.7 + 1.6 * uWave), pulse = 1.0 + 0.95 * (1.0 - uWave) * exp(-x * x);
    vec3 e = bulge(p); float du = 0.0;
    if (z < 0.8) {
      vec4 m = plane(p.xz - slant * p.y, max(log2(t * uPixel * uTexels / 36.0) + 3.0 * along, 0.0));
      e += vec3(1.0, 0.90, 0.78) * 1.35 * m.r * exp(-z / 0.24) + (vec3(0.62, 0.76, 1.0) * 6.3 * m.g + vec3(1.0, 0.34, 0.42) * 6.5 * m.b) * exp(-z / 0.16) / sqrt(puff);
      e *= pulse;
      du = m.a * exp(-z / 0.10);
    }
    c += T * e * dt; T *= exp(-du * dt * 3.4 * vec3(0.75, 1.0, 1.35));
  }
  if (uInside > 0.0) {
    // from here the dark rifts between nearby dust clouds become visible
    // reading the seam of the map with a fixed mip level keeps it invisible
    vec2 m = textureLod(uRift, vec2(atan(d.x, d.z) / (2.0 * PI) + 0.5, d.y * 0.5 + 0.5), 0.0).rg;
    float rift = m.r * exp(-pow(d.y / 0.115, 2.0)), cloud = m.g * 2.0 - 1.0;
    c *= mix(vec3(1.0), exp(-rift * vec3(1.5, 2.0, 2.7)) * (1.0 + 1.1 * cloud) * (0.06 + 0.94 * exp(-pow(d.y / 0.30, 2.0))), uInside);
  }
  c *= uGain; float l = dot(c, vec3(0.3333));
  c *= pow(max(l, 1e-5) / 0.22, 0.28);
  outColor = vec4(c, dot(T, vec3(0.3333)));
}
`,r=`
uint mixUp(uint h) { h ^= h >> 16; h *= 0x7feb352du; h ^= h >> 15; h *= 0x846ca68bu; return h ^ (h >> 16); }
float next(inout uint h) { h = mixUp(h + 0x9e3779b9u); return float(h >> 8) / 16777216.0; }
uint every2nd(uint x) { x &= 0x55555555u; x = (x | (x >> 1)) & 0x33333333u; x = (x | (x >> 2)) & 0x0f0f0f0fu; x = (x | (x >> 4)) & 0x00ff00ffu; return (x | (x >> 8)) & 0xffffu; }
`,s=`
${o}
${r}
uniform int uWide; out vec4 outColor;
void main() {
  int i = int(gl_FragCoord.y) * uWide + int(gl_FragCoord.x);
  uint h = uint(i) * 2654435761u + 4242u, area = uint(float(i) / float(uWide * uWide) * 1048576.0);
  float R = 16.5 * sqrt((float(every2nd(area)) + next(h)) / 1024.0), th = 6.2831853 * (float(every2nd(area >> 1)) + next(h)) / 1024.0;
  float z = 0.13 * -log(next(h) + 1e-6) * (next(h) < 0.5 ? -1.0 : 1.0);
  vec3 p = vec3(R * cos(th), z, R * sin(th)); vec4 m = plane(p.xz, 1.0);
  bool room = next(h) < (m.r * exp(-abs(z) / 0.24) * 0.6 + m.g * 5.0 * exp(-abs(z) / 0.16)) * 1.9;
  outColor = vec4(p, room ? (0.34 + pow(next(h), 7.0) * 1.5) * exp(-m.a * 0.7) : 0.0);
}
`,t=`
${r}
uniform highp sampler2D uPicked; uniform float uGain, uSize, uTime, uTwinkle; uniform vec2 uHalf;
out vec3 vC; out vec2 vQ;
void main() {
  int i = gl_VertexID / 3, corner = gl_VertexID % 3, wide = textureSize(uPicked, 0).x;
  vec4 mine = texelFetch(uPicked, ivec2(i % wide, i / wide), 0);
  vC = vec3(0.0); vQ = vec2(0.0); gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  if (mine.a <= 0.0) return;
  vec4 v = modelViewMatrix * vec4(mine.xyz, 1.0); float dz = -v.z;
  if (dz < 0.02) return;
  uint h = uint(i) * 2654435761u + 977u; float b = mine.a, hot = next(h), k = next(h);
  vec3 tint = hot < 0.6 ? mix(vec3(0.74, 0.84, 1.0), vec3(0.56, 0.70, 1.0), k) : mix(vec3(1.0, 0.72, 0.42), vec3(1.0, 0.88, 0.70), k);
  float bright = b * uGain * min(740.0 / (dz * dz), 90.0);
  // very faint stars are drawn at a size that still covers a pixel
  float s = uSize * (1.0 + 0.45 * clamp(log2(1.0 + bright * 2.0), 0.0, 2.2));
  float own = fract(float(i) * 0.61803399), beat = sin(uTime * (1.1 + 2.7 * own) + own * 190.0) * sin(uTime * (0.6 + 1.9 * fract(own * 7.3)) + own * 71.0);
  vC = tint * min(bright, 2.6) * (1.0 + uTwinkle * beat);
  vQ = (corner == 0 ? vec2(0.0, 2.0) : corner == 1 ? vec2(-1.7320508, -1.0) : vec2(1.7320508, -1.0)) * 2.6;
  gl_Position = projectionMatrix * v;
  gl_Position.xy += vQ * s / uHalf * gl_Position.w;
}
`,u=`
in vec3 vC; in vec2 vQ; out vec4 outColor;
void main() { outColor = vec4(vC * exp(-dot(vQ, vQ) * 0.5), 0.0); }
`,v=`
in vec2 vUv; uniform sampler2D uTex; uniform vec2 uStep; out vec4 outColor;
void main() {
  vec2 h = uStep * 0.5;
  outColor = vec4((textureLod(uTex, vUv - h, 0.0).rgb + textureLod(uTex, vUv + h, 0.0).rgb + textureLod(uTex, vUv + vec2(h.x, -h.y), 0.0).rgb + textureLod(uTex, vUv + vec2(-h.x, h.y), 0.0).rgb) * 0.25, 1.0);
}
`,w=`
in vec2 vUv; uniform sampler2D uTex, uMist; uniform vec2 uSizes; uniform float uAmount, uSoften, uEvened;
uniform vec2 uAt; uniform float uUnit, uCore, uGlow, uWide, uReach; uniform vec3 uTint, uFlood; uniform float uRays, uFlash, uRing, uTime; out vec4 outColor;
/** One hair-thin ray through the star, in both directions, like in a telescope picture. */
float ray(vec2 q, float a, float wide, float reach) {
  vec2 d = vec2(cos(a), sin(a)); float x = abs(q.x * d.y - q.y * d.x), y = abs(dot(q, d));
  return exp(-x / (wide * (0.35 + 0.65 * exp(-y / reach)))) * exp(-y / reach);
}
void main() {
  vec3 c = vec3(0.0);
  if (uEvened > 0.0) {
    // the evened threads, enlarged with a slightly sharpening curve (Catmull-Rom), which gives back the crispness the evening took
    vec2 q = vUv * uSizes, i = floor(q - 0.5) + 0.5, f = q - i;
    vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f), w = w1 + w2;
    vec2 a = (i - 1.0) / uSizes, m = (i + w2 / w) / uSizes, b = (i + 2.0) / uSizes;
    vec4 k = vec4(w.x * w0.y, w0.x * w.y, w3.x * w.y, w.x * w3.y);
    c = textureLod(uMist, m, 0.0).rgb * (w.x * w.y) + textureLod(uMist, vec2(m.x, a.y), 0.0).rgb * k.x + textureLod(uMist, vec2(a.x, m.y), 0.0).rgb * k.y + textureLod(uMist, vec2(b.x, m.y), 0.0).rgb * k.z + textureLod(uMist, vec2(m.x, b.y), 0.0).rgb * k.w;
    c = max(c / (w.x * w.y + k.x + k.y + k.z + k.w), 0.0) * uAmount;
  } else if (uAmount > 0.0) {
    vec2 q = vUv * uSizes - 0.5, f = fract(q), i = q - f;
    vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0, w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0;
    vec2 w3 = f * f * f / 6.0, w2 = 1.0 - w0 - w1 - w3, s0 = w0 + w1, s1 = w2 + w3;
    vec2 a = (i - 0.5 + w1 / s0) / uSizes, b = (i + 1.5 + w3 / s1) / uSizes;
    c = (textureLod(uTex, a, 0.0).rgb * s0.x + textureLod(uTex, vec2(b.x, a.y), 0.0).rgb * s1.x) * s0.y + (textureLod(uTex, vec2(a.x, b.y), 0.0).rgb * s0.x + textureLod(uTex, b, 0.0).rgb * s1.x) * s1.y;
    if (uSoften > 0.0) c = mix(c, textureLod(uMist, vUv, 0.0).rgb, uSoften);
    c *= uAmount;
  }
  if (uGlow > 0.0 || uFlood.r > 0.0) {
    float r = length(gl_FragCoord.xy - uAt) / uUnit, e = r / uCore, w = r * r / (uReach * uReach);
    c += uTint * uGlow * (exp(-e * e) * 9.0 + exp(-e / 2.9) * 0.55 + exp(-r / uWide) * 0.05) + uFlood * mix(vec3(0.55, 0.22, 0.07), vec3(1.0), exp(-w / 0.16)) * exp(-w);
    if (uRays > 0.0 && r < uCore * (24.0 + 66.0 * min(uFlash + step(0.001, uRing), 1.0))) {
      vec2 q = (gl_FragCoord.xy - uAt) / uUnit; float a = atan(q.y, q.x), big = uCore * (3.2 + 11.0 * uFlash), thin = max(uCore * 0.13, 0.8 / uUnit), slow = 0.10 * sin(uTime * 0.13);
      float shine = ray(q, 1.32 + slow, thin, big) + ray(q, 1.32 + slow + 1.5708, thin, big * 0.9) + 0.55 * (ray(q, 0.52 - slow, thin, big * 0.45) + ray(q, 0.52 - slow + 1.5708, thin, big * 0.4));
      // the glow itself is not perfectly round: soft streamers that wander and flicker
      float stream = 0.5 + 0.25 * sin(a * 5.0 + uTime * 0.31) * sin(a * 8.0 - uTime * 0.23 + 1.0) + 0.25 * sin(a * 17.0 + uTime * 0.67) * sin(a * 11.0 - uTime * 0.9);
      c += uTint * uGlow * uRays * (shine * (0.55 + 1.3 * uFlash) + stream * stream * exp(-r / (uCore * (2.2 + 3.4 * uFlash))) * (0.10 + 0.75 * uFlash)) * (1.0 - exp(-e * e));
      // a flash also sends out one faint ring of light
      float x = (r - uCore * (3.0 + 62.0 * uRing)) / (uCore * (0.5 + 3.0 * uRing));
      c += uTint * uGlow * uRays * exp(-x * x) * 0.024 * (1.0 - uRing) * (1.0 - uRing) * step(0.001, uRing);
    }
  }
  outColor = vec4(c, 1.0);
}
`,x=`
out vec3 vRay; uniform mat4 uUnproject;
void main() { vRay = (uUnproject * vec4(position.xy, 0.0, 1.0)).xyz; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,y=`
uniform vec2 uHead, uTail, uHalf; uniform float uWidth; out vec2 vQ;
void main() {
  vec2 q = vec2(float(gl_VertexID % 2) * 2.0 - 1.0, float(gl_VertexID / 2)), d = normalize(uTail - uHead + 1e-4);
  vQ = q; gl_Position = vec4((mix(uHead, uTail, q.y) + vec2(-d.y, d.x) * q.x * uWidth * 3.0) / uHalf, 0.0, 1.0);
}
`,z=`
in vec2 vQ; uniform float uLight; out vec4 outColor;
void main() { float w = mix(1.0, 0.35, vQ.y); outColor = vec4(mix(vec3(1.0, 0.98, 0.92), vec3(0.62, 0.82, 1.0), vQ.y) * uLight * exp(-0.5 * pow(vQ.x * 3.0 / w, 2.0)) * pow(1.0 - vQ.y, 1.7) * smoothstep(0.0, 0.03, vQ.y), 0.0); }
`;var A=a.i(33150),B=a.i(43631),C=a.i(23178),D=a.i(50624);let E=(0,C.X)(),F=Math.PI/180,G=[.265,.625],H=[.57,2],I=Math.PI/6*0x19bf000*36,J=new c.cE(-8.2,0,0),K=new c.hm().set(0,0,-1,0,1,0,1,0,0).multiply(new c.hm().fromArray((0,C.T)(E.ra,E.de,E.roll)));class L extends f.f{host;target;p;pin;intro;flare;coreAt;lit;rush;round;pointer;graph;softGraph;soft;mist;smoothGraph;smoother;blur;evener;parts;turn;waits;fade;at;behind;clouds;done;stars;web;galaxy;suns;map;rift;picked;list;shade;back;meteor;nextMeteor;meteorPath;triangle;jobs;midnight;constructor(a,b,d,f=0){super(a,b,d),this.host=b,this.target=0,this.p=0,this.pin=null,this.intro={light:0},this.flare=new g.f,this.coreAt={x:0,y:0,light:0},this.lit=0,this.rush=0,this.round={sky:0,web:0,galaxy:0,sun:0},this.pointer=new h.f(()=>this.flash()),this.graph=new c.P6,this.softGraph=new c.P6,this.smoothGraph=new c.P6,this.blur=(0,i.n)(A.E,A.g,{uniforms:{uTex:{value:null},uStep:{value:new c.wq}}}),this.evener=(0,i.n)(A.E,v,{uniforms:{uTex:{value:null},uStep:{value:new c.wq}}}),this.parts=0,this.turn=0,this.waits={web:!0,galaxy:!0},this.fade={web:1,galaxy:1,fine:0},this.at=0,this.behind=!1,this.clouds=[],this.done=0,this.shade=new c.U7(new Uint16Array(1024),256,1,c.W1,c.HN),this.nextMeteor=0,this.meteorPath={at:0,x:0,y:0,dx:0,dy:0},this.triangle=(0,i.q)(),this.jobs=new Set,this.midnight=(0,C.d)(Date.now()),this.p=this.target=f,this.at=f>G[0]&&f<G[1]?.235:f,this.behind=this.at!==f,this.soft=(0,e.g)(this.renderer),this.mist=[(0,e.g)(this.renderer),(0,e.g)(this.renderer)],this.shade.minFilter=this.shade.magFilter=c.VV,this.smoother=this.full(this.blur),this.smoother.visible=!0,this.smoothGraph.add(this.smoother);let j={transparent:!0,blending:c.tq,premultipliedAlpha:!0};this.back=this.full((0,i.n)(A.E,w,{uniforms:{uTex:{value:this.soft.texture},uMist:{value:this.mist[0].texture},uSizes:{value:new c.wq},uAmount:{value:0},uSoften:{value:0},uEvened:{value:0},uAt:{value:new c.wq},uUnit:{value:1},uCore:{value:5.5},uGlow:{value:0},uWide:{value:90},uTint:{value:new c.cE(1,.86,.66)},uRays:{value:0},uFlash:{value:0},uRing:{value:0},uTime:{value:0},uFlood:{value:new c.cE},uReach:{value:100}}})),this.back.visible=!0;let k=new c.ld;k.setAttribute("position",new c.f5(new Float32Array(12),3)),k.setIndex([0,1,2,2,1,3]),this.meteor=new c.kE(k,(0,i.n)(y,z,{...j,side:2,uniforms:{uHead:{value:new c.wq},uTail:{value:new c.wq},uHalf:{value:new c.wq},uWidth:{value:1},uLight:{value:0}}})),this.meteor.frustumCulled=this.meteor.visible=!1,this.graph.add(this.back,this.meteor),this.start(),this.load()}flash(a=1){this.calm||this.flare.flash(this.time,a)}full(a){let b=new c.kE(this.triangle,a);return b.frustumCulled=!1,b.visible=!1,b}load(){let a=++this.turn,b=(b,c)=>{this.parts++,c&&(this.waits[c]=!0),b().then(()=>{a===this.turn&&this.done++,this.report(!0)},b=>{this.stopped||a!==this.turn||(c&&(this.waits[c]=!1),this.events.error(b instanceof Error?b.message:String(b)))})};b(()=>this.loadSky()),b(()=>this.loadWeb(a),"web"),b(()=>this.loadGalaxy(),"galaxy")}async file(a){let b=await fetch(`/data/${a}`);if(!b.ok)throw Error(`Could not load ${a}`);return b.arrayBuffer()}async ready(a,b){this.renderer.setRenderTarget(b);let d=new c.P6,e=a.parent;d.add(a);let f=this.renderer.compileAsync(d,this.camera);this.renderer.setRenderTarget(null),await f,e?.add(a)}async loadSky(){if(this.stars)return;let{n:a,dir:b,colour:e,light:f}=(0,C.c)(await this.file("stars.bin"));if(this.stopped)return;let g=new c.Kx;g.setAttribute("position",new c.f5(new Float32Array(12),3)),g.setIndex([0,1,2,2,1,3]),g.setAttribute("aDir",new c.VZ(b,3)),g.setAttribute("aColor",new c.VZ(e,3)),g.setAttribute("aLight",new c.VZ(f,2)),g.instanceCount=a;let h=(0,i.n)(k,l,{transparent:!0,blending:c.tq,premultipliedAlpha:!0,side:2,uniforms:{uTurn:{value:new c.hm},uLens:{value:new c.wq},uHalf:{value:new c.wq},uCentre:{value:new c.wq},uPull:{value:0},uTime:{value:0},uTwinkle:{value:0},uTrail:{value:0},uSize:{value:1},uGain:{value:1}}}),j=new c.kE(g,h);j.frustumCulled=!1,await this.ready(j,this.post.picture),this.stopped||(this.stars=j,this.graph.add(j),d.f.timeline().to(this.intro,{light:1,duration:this.calm?.3:1.8,ease:"power2.out"}))}async loadWeb(e){let f=this.quality.web,g=function(c,d){if(b?.cells===c)return b;let e=b?.quickDone?b.quick:void 0;b?.stop();let f=d(),g=[],h=[],i=[];D.O.forEach((b,d)=>{let j=[],k=[],l=()=>new Promise((a,b)=>{j.push(a),k.push(b)});e||h.push(l()),i.push(l()),f.then(b=>{let f=a.r(22712)(Worker,{type:"module"});g.push(f),f.onmessage=a=>{j.shift()?.(a.data),j.length||f.terminate()},f.onerror=a=>{k.forEach(b=>b(Error(a.message||"The cosmic web could not be prepared."))),f.terminate()};let h=(a,c)=>f.postMessage({file:b,field:a,cells:c,points:Math.round(1.125*c),stage:d});e||h(48,96),h(96,c)}).catch(a=>k.forEach(b=>b(a)))});let j=b={cells:c,quick:e??Promise.all(h),fine:Promise.all(i),quickDone:!!e,fineDone:!1,stop:()=>g.forEach(a=>a.terminate())},k=()=>{b===j&&(b=void 0)};return j.quick.then(()=>{j.quickDone=!0},k),j.fine.then(()=>{j.fineDone=!0},k),j}(f,()=>this.file("cosmic-web.bin")),h=()=>this.stopped||e!==this.turn,j=this.full((0,i.n)(A.K,m,{transparent:!0,blending:c.tq,premultipliedAlpha:!0,uniforms:{uCloud:{value:null},uFine:{value:null},uFineOn:{value:0},uShade:{value:this.shade},uOrbit:{value:new c.hm},uStage:{value:new c.$h},uEven:{value:0},uSteps:{value:48},uWave:{value:1},uFlash:{value:0},uScale:{value:1},uCam:{value:1.12},uLens:{value:1},uWeight:{value:1},uHalf:{value:new c.wq},uCentre:{value:new c.wq}}})),k=this.ready(j,this.soft),l=j.material.uniforms,n=async(a,b)=>{let c=await this.fill(await a,b,h);return(await k,h())?c?.dispose():c};if(!g.fineDone){let a=await n(g.quick,96);if(!a)return;l.uCloud.value=l.uFine.value=a,this.clouds.push(a),this.even(),this.appear("web"),this.web=j,this.softGraph.add(j),this.report(!0)}let o=await n(g.fine,f);o&&(this.clouds.push(o),l.uFine.value=o,!(this.web&&this.at>G[0]&&this.at<G[1]&&(await d.f.fromTo(this.fade,{fine:0},{fine:1,duration:1.4,ease:"none"}),h()))&&(l.uCloud.value=o,this.fade.fine=0,this.clouds.splice(0,this.clouds.length-1).forEach(a=>a.dispose()),this.web||(this.appear("web"),this.web=j,this.softGraph.add(j))))}async fill(a,b,d){if(d())return;let e=this.renderer.getContext(),f=new c.HY(null,b,b,b);f.format=c.W1,f.type=c.Zi,f.minFilter=f.magFilter=c.VV,f.source.dataReady=!1,f.needsUpdate=!0,this.renderer.initTexture(f);let g=new Uint8Array(b*b*16);return(await this.work(Array.from({length:b/4},(c,d)=>()=>{let c=4*d*b*b;for(let b=0,d=0;d<g.length;b++,d+=4)for(let e=0;e<4;e++)g[d+e]=a[e][c+b];let h=this.renderer.properties.get(f);if(h.__webglTexture){for(let[a,b]of(this.renderer.state.bindTexture(e.TEXTURE_3D,h.__webglTexture),[[e.UNPACK_FLIP_Y_WEBGL,!1],[e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1],[e.UNPACK_ALIGNMENT,4]]))e.pixelStorei(a,b);e.texSubImage3D(e.TEXTURE_3D,0,0,0,4*d,b,b,4,e.RGBA,e.UNSIGNED_BYTE,g),this.renderer.state.unbindTexture()}}),.5*(b/256)**2,96===b),d())?f.dispose():f}appear(a){this.waits[a]=!1;let[b,c]="web"===a?G:H;this.fade[a]=this.at>b&&this.at<c?0:1,d.f.to(this.fade,{[a]:1,duration:this.calm?.3:.9,ease:"power1.out"})}work(a,b,c=!1){return new Promise(d=>{let e=a.map((c,e)=>{let f={cost:b,run:()=>{c(),this.jobs.delete(f),e===a.length-1&&d()}};return this.jobs.add(f),f});this.queue.add(e,c)})}async loadGalaxy(){var a;let b=this.surfaces,d=this.quality.galaxy,e=this.quality,f=Math.ceil(Math.sqrt(e.galaxyStars)),g=(0,i.n)(A.K,n,{uniforms:{uSize:{value:d}}}),h=new c.wq(d,d/2),j=(0,i.n)(A.K,p,{uniforms:{uSize:{value:h}}}),k=this.map=b.sheet(d,d,c.W1,c.HN),l=this.rift=b.sheet(h.x,h.y,c.W1,c.Zi),m=this.picked=b.flat(f,f);k.texture.generateMipmaps=l.texture.generateMipmaps=!1,l.texture.minFilter=c.VV;let o={uMap:{value:k.texture}},r=(0,i.n)(A.K,s,{uniforms:{...o,uWide:{value:f}}});for(let a of[g,j,r])if(await b.compile(a),this.stopped||this.map!==k)return;let v=this.full((0,i.n)(x,q,{uniforms:{...o,uRift:{value:l.texture},uSteps:{value:e.galaxySteps},uUnproject:{value:new c.nd},uCam:{value:new c.cE},uView:{value:new c.hm},uGain:{value:.357},uPixel:{value:.001},uTexels:{value:d},uInside:{value:0},uWave:{value:1}}})),w=new c.ld;w.setAttribute("position",(a=f*f*3,new c.f5(new Uint8Array(a),1))),w.boundingSphere=new c.L0(new c.cE,1);let y=new c.kE(w,(0,i.n)(t,u,{transparent:!0,blending:c.tq,premultipliedAlpha:!0,uniforms:{uPicked:{value:m.texture},uGain:{value:0},uSize:{value:.6},uHalf:{value:new c.wq(1,1)},uTime:{value:0},uTwinkle:{value:0}}}));if(y.frustumCulled=!1,await Promise.all([this.ready(v,this.soft),this.ready(y,this.post.picture)]),this.stopped||this.map!==k)return;let z=[...b.tiles(g,k,0,d,d,.9),...b.tiles(j,l,0,h.x,h.y,.6)],B=Math.ceil(d/256)**2-1;await this.work([...z.map((a,b)=>()=>{b===B&&(k.texture.generateMipmaps=!0),a.run()}),()=>b.draw(r,m)],.9),[g,j,r].forEach(a=>a.dispose()),this.stopped||this.map!==k||(await this.keepVisible(y,m),this.stopped||this.map!==k||(this.appear("galaxy"),this.galaxy=v,this.suns=y,this.softGraph.add(v),this.graph.add(y)))}async keepVisible(a,b){let d=new Uint16Array(b.width*b.height*4);try{await this.renderer.readRenderTargetPixelsAsync(b,0,0,b.width,b.height,d)}catch{return}let e=0;for(let a=3;a<d.length;a+=4)d[a]>0&&e++;if(!e||this.stopped)return;let f=new Uint16Array(512*Math.ceil(e/512)*4);for(let a=0,b=0;a<d.length;a+=4)d[a+3]&&(f[b++]=d[a],f[b++]=d[a+1],f[b++]=d[a+2],f[b++]=d[a+3]);this.list?.dispose(),this.list=new c.U7(f,512,Math.ceil(e/512),c.W1,c.HN),this.list.needsUpdate=!0,a.material.uniforms.uPicked.value=this.list,a.geometry.setDrawRange(0,3*e),b.dispose()}dropHeavy(){for(let a of(this.queue.drop(this.jobs),this.jobs.clear(),[this.web,this.galaxy,this.suns]))a&&(a.removeFromParent(),a.geometry!==this.triangle&&a.geometry.dispose(),a.material.dispose());for(let a of(this.web=this.galaxy=this.suns=void 0,this.clouds.splice(0).forEach(a=>a.dispose()),[this.map,this.rift,this.picked]))a?.dispose();this.list?.dispose(),this.map=this.rift=this.picked=this.list=void 0}rebuild(){d.f.killTweensOf(this.fade),this.dropHeavy(),this.parts=this.done=0,this.load()}describe(a){return a}progress(){return(+!!this.stars+ +!!this.web+ +!!this.galaxy)/3}showing(){return!!this.stars}settled(){return this.parts>0&&this.done===this.parts}draw(a){let b=this.pin??this.target;this.p=this.calm?b:this.p+(b-this.p)*(1-Math.exp(-(5.5*a))),1e-5>Math.abs(b-this.p)&&(this.p=b);let d=this.hold(this.p,a),{w:e,h:f}=this.css,g=e/f<1,h=this.post.picture,i=h.height/f,j=g?Math.max(e/1150,f/1500):Math.max(e/1920,f/1200),k=g?.4:.5,l=new c.wq(h.width/2,h.height/2),m=new c.wq(0,(.5-k)*h.height);this.host.moved(this.p);let n=this.quality.soft*(0,B.y)(1.45,1,(0,B.Y)((this.sharpness-.5)*2)),o=Math.max(2,Math.round(h.width*n)),p=Math.max(2,Math.round(h.height*n));(this.soft.width!==o||this.soft.height!==p)&&(this.soft.setSize(o,p),this.mist.forEach(a=>a.setSize(o,p))),this.circle(a,d);let{round:q,flare:r}=this,s=this.pointer.lean,t=+!this.calm,u=(0,B.y)(.7,1,(0,B.Y)((this.sharpness-.5)*2)),v=(0,B.Y)((d-.002)/.238)**1.25*.95,w=this.intro.light*(1-(0,B.k)(.24,.275,d)),x=this.galaxy?Math.max((0,B.k)(.93,.985,d),.3*(0,B.k)(.62,.72,d)):0,y=d>.6;if(this.stars){let a=this.stars.material.uniforms,b=y?x:w;this.stars.visible=b>.001;let c=600/Math.tan((g?36:31)*F)*j*i;y||a.uTurn.value.fromArray((0,C.T)(this.midnight+.05*s.x,4*F-.04*s.y,q.sky)),a.uLens.value.set(c,c),a.uHalf.value.copy(l),a.uCentre.value.copy(m),a.uPull.value=y?0:v,a.uTrail.value=y||this.calm?0:(0,B.y)(.15,.062,(0,B.k)(.12,.6,v))*(0,B.k)(0,.12,v),a.uSize.value=Math.max(.66,.88*j*i),a.uGain.value=b*(y?1.5:1.75+v),a.uTime.value=this.time%3600,a.uTwinkle.value=.5*t*(y?.5:1-(0,B.k)(.02,.2,v))}this.shoot(a,l,j*i,y?(0,B.k)(.93,.985,d):w*(1-(0,B.k)(.1,.3,v)));{let a=this.back.material.uniforms,b=(0,B.k)(.02,.24,v),c=(0,B.k)(.262,.33,d),g=(0,B.k)(.235,.262,d)*(1-(0,B.k)(.288,.362,d)),h=(0,B.k)(.278,.34,d);a.uAt.value.copy(l).add(m),a.uUnit.value=j*i;let n=t*this.pointer.near(e/2,f*k,Math.max(120,.16*e)),o=this.coreAt,p=1+t*(.07*Math.sin(1.7*this.time)+.05*Math.sin(4.3*this.time+1))+.9*Math.max(r.now,.6*this.rush)+.35*n;a.uTime.value=this.time%3600;let q=this.lit=Math.min(1.5,Math.max(r.now,.6*this.rush)+.35*n);if(a.uFlash.value=q,a.uRing.value=r.ring<1?r.ring:0,a.uRays.value=(y?.9:1-(0,B.k)(.2,.26,d))*(t?1:.6),y){a.uCore.value=(0,B.y)(1.6,8.5,(0,B.k)(.93,1,d)),a.uGlow.value=1.15*(0,B.k)(.9,.99,d)*(1+.5*(p-1)),a.uWide.value=120,a.uTint.value.set(1,.93,.8);let b=o.light*(.16+.75*q);b>.002&&a.uGlow.value<.01&&(a.uAt.value.set(o.x*i,(f-o.y)*i),a.uCore.value=6,a.uGlow.value=b,a.uWide.value=150,a.uTint.value.set(1,.86,.66))}else a.uCore.value=(0,B.y)((0,B.y)(7,8.5,b)*(1+.1*(p-1)),18.7,c),a.uGlow.value=this.intro.light*(0,B.y)(1.25*p,1.9*(1+.4*(p-1)),b)*(1-(0,B.k)(.5,.6,d))*(0,B.y)(1,.2*p,c)*(0,B.y)(1,.35,(0,B.k)(.36,.44,d)),a.uWide.value=(0,B.y)(90,130,b),a.uTint.value.set(1,(0,B.y)(.86,.93,b),(0,B.y)(.66,.84,b));a.uFlood.value.set(.95,(0,B.y)(.84,.46,h),(0,B.y)(.7,.18,h)).multiplyScalar(g*(0,B.y)(1.5,.55,h)),a.uReach.value=(0,B.U)(45,2300,(0,B.k)(.238,.3,d))}let z=(d-.265)/.335,A=(B.i[1].stop-.265)/.335,D=!!this.web&&d>G[0]&&d<G[1];if(this.web&&(this.web.visible=D,D)){let a=this.web.material.uniforms,b=(0,B.Y)(z/A),c=(0,B.Y)((z-A)/(1-A)),e=p/f,g=a.uScale.value=z<A?(0,B.U)(.5,1,1-(1-b)**1.6):(0,B.U)(1,2.1,c*c);this.grow(a.uStage.value,a.uEven,z<A?(0,B.y)(.04,1,(0,B.k)(.05,1,b)):(0,B.y)(1,1.18,c)),this.shadeWeb((0,B.y)(7e3,0,(0,B.k)(0,1,b))-700*c);let h=.5+(z-A)*.55+q.web+.22*s.x,i=.1*Math.sin(1.7*q.web)+.14*s.y,l=Math.cos(h),m=Math.sin(h),n=Math.cos(i),v=Math.sin(i);a.uOrbit.value.set(l,-(m*v),m*n,0,n,v,-m,-(l*v),l*n),a.uCam.value=(0,B.y)(1.12,.92,c)+.03*t*(1-Math.cos(2.3*q.web))*(1-c),a.uLens.value=1040*j*e,a.uSteps.value=Math.round(this.quality.webSteps*u);let w=this.fade.web*(0,B.y)(.3,1,(0,B.k)(.15,1,b))*(0,B.k)(.275,.32,d)*(1-(0,B.k)(.545,.62,d));a.uWave.value=r.ring,a.uFlash.value=this.lit,a.uFineOn.value=this.fade.fine,a.uWeight.value=w*I/(4/3*Math.PI*1081600*1.55*g**3),a.uHalf.value.set(o/2,p/2),a.uCentre.value.set(0,(.5-k)*p)}let E=!!this.galaxy&&!!this.suns&&d>H[0];if(this.galaxy&&this.suns&&(this.galaxy.visible=this.suns.visible=E,E)){var L,M,N;let a=B.i[2].stop,b=(0,B.Y)((d-.57)/(a-.57)),h=(0,B.Y)((d-.835)/(.99-.835)),m=1-(1-b)**2.1,n=0===h?(0,B.U)(900,27.75,m):(0,B.U)(27.75,.05,h*h*(1.6-.6*h)),o=(0,B.k)(.12,.92,h),v=Math.atan2(4.6,-19)+q.galaxy,w=v+(d-a)*2.1+.16*s.x,x=1.5*Math.PI+2*Math.PI*Math.round((v-1.5*Math.PI)/(2*Math.PI))+q.sun+.1*s.x,y=(0,B.y)((0,B.y)(68,45.2,m)+5*Math.sin(1.3*q.galaxy)+7*s.y,1.2+3*Math.sin(1.1*q.sun)+4*s.y,o)*F,z=(0,B.y)(w,x,o),A=new c.cE(.4,-1.2,0).lerp(J,(0,B.k)(0,.55,h)),C=this.camera,D=600/Math.tan((g?36:31)*F),E=(0,B.y)(1720*(g?.6:1),D,o)*j;C.position.set(Math.cos(y)*Math.sin(z),Math.sin(y),Math.cos(y)*Math.cos(z)).multiplyScalar(n).add(A),C.up.set(0,1,0),C.lookAt(A),C.rotateZ((0,B.y)(15,0,(0,B.k)(0,.8,h))*F),C.near=.01,C.far=3e3,C.fov=360*Math.atan(f/2/E)/Math.PI,C.aspect=e/f,C.setViewOffset(e,f,0,f*(.5-k),e,f),C.updateMatrixWorld(!0);let G=this.galaxy.material.uniforms,H=this.fade.galaxy*(0,B.k)(.575,.65,d)*(0,B.U)(1,.24,(0,B.k)(.35,.97,h));G.uUnproject.value.copy(C.projectionMatrixInverse),G.uCam.value.copy(C.position),G.uView.value.setFromMatrix4(new c.nd().extractRotation(C.matrixWorld)),G.uPixel.value=1/(p/f*E),G.uGain.value=.357*H,G.uInside.value=(0,B.k)(.35,.9,h),G.uSteps.value=Math.round(this.quality.galaxySteps*u),G.uWave.value=r.ring,this.stars&&this.stars.material.uniforms.uTurn.value.setFromMatrix4(C.matrixWorldInverse).multiply(K);let I=this.suns.material.uniforms;I.uGain.value=.15*this.fade.galaxy*(0,B.k)(.62,.72,d)*(1-(0,B.k)(.88,.945,d)),I.uSize.value=Math.max(.42,.44*j*i),I.uHalf.value.copy(l),I.uTime.value=this.time%3600,I.uTwinkle.value=.55*t,this.suns.visible=I.uGain.value>.001;let O=new c.cE().project(C);this.coreAt={x:(O.x+1)/2*e,y:(1-O.y)/2*f,light:(0,B.k)(.66,.72,d)*(1-(0,B.k)(.84,.88,d))};let P=J.clone().project(C);this.host.sun((P.x+1)/2*e,(1-P.y)/2*f,P.z<1?(0,B.k)(.7,.735,d)*(1-(0,B.k)(.9,.94,d))*(L=P.x,M=P.y,N=g,1-(0,B.k)(N?-.05:-.18,N?-.2:-.34,M)*(N?1:1-(0,B.k)(-.1,.1,L))):0)}E||(this.host.sun(0,0,0),this.coreAt.light=0),this.renderer.setClearColor(0,0);let O=D||E,P=this.back.material.uniforms,Q=E?(0,B.k)(.89,.93,d):0;P.uAmount.value=+!!O,O||(P.uEvened.value=0),O&&(this.renderer.setRenderTarget(this.soft),this.renderer.clear(!0,!1,!1),this.renderer.render(this.softGraph,this.camera),P.uSizes.value.set(o,p),P.uEvened.value=+!!D,P.uSoften.value=Q,D?this.even():Q>0&&this.smooth(1.1)),this.renderer.setRenderTarget(h),this.renderer.render(this.graph,this.camera);let R=(0,B.y)((0,B.y)(.1,.35,(0,B.k)(.27,.36,d)),.12,(0,B.k)(.56,.66,d));this.post.finish(R,1,this.time,j*i)}hold(a,b){let c=a;if(this.waits.web&&this.at<=G[0]&&c>.235?c=.235:this.waits.web&&this.at>=G[1]&&c<G[1]&&(c=G[1]),this.waits.galaxy&&this.at<=H[0]&&c>.565&&(c=.565),c!==a&&(this.behind=!0),!this.behind||this.calm)return this.at=c;let d=.24*b;return this.at+=Math.min(d,Math.max(-d,(c-this.at)*(1-Math.exp(-(5.5*b))))),c===a&&.004>Math.abs(a-this.at)&&(this.behind=!1),this.at}circle(a,b){if(this.calm)return;let c=this.round,d=2*Math.PI;c.sky=b<.28?c.sky+.011*a*this.intro.light:0,c.web=b>.28&&b<.625?c.web+.075*a*(0,B.k)(.3,.4,b)*(1-(0,B.k)(.52,.6,b)):0,c.galaxy=b>.57?c.galaxy+.05*a*(0,B.k)(.64,.72,b)*(1-(0,B.k)(.835,.855,b)):0,c.sun=b>.86?c.sun+.03*a*(0,B.k)(.985,.999,b):0,c.sun>Math.PI&&b>.999&&(c.sun-=d),this.flare.update(a,this.time,!this.testing),this.rush+=(Math.min(1,9*Math.abs(this.target-b))-this.rush)*(1-Math.exp(-(4*a))),this.pointer.follow(a)}grow(a,b,c){let d=[0,...D.O],e=[0,0,0,0,0],f=Math.max(0,Math.min(3,d.findIndex(a=>a>c)-1)),g=(0,B.Y)((c-d[f])/(d[f+1]-d[f]));e[f]=1-g,e[f+1]=g,b.value=e[0]/Math.cbrt(D.l),a.set(e[1],e[2],e[3],e[4])}shadeWeb(a){if(this.shade.userData.heat===a)return;this.shade.userData.heat=a;let b=this.shade.image.data,d=D.l;for(let e=0;e<256;e++){let f=e/255,g=.0032*d*Math.exp(-2.3*f)*(1-(0,B.Y)((f-.55)/.45))**1.2,h=function(a){let b=a/100;return[b<=66?255:329.7*(b-60)**-.1332,b<=66?99.47*Math.log(b)-161.12:288.12*(b-60)**-.0755,b>=66?255:138.52*Math.log(Math.max(b-10,1))-305.04].map(a=>(0,B.Y)(a/255)**2.2)}(Math.min(12e3,Math.max(1800,2500+6500*Math.exp(-2.6*f)+a)));for(let a=0;a<3;a++)b[4*e+a]=c.km.toHalfFloat(h[a]*g)}this.shade.needsUpdate=!0}even(){let a=this.evener.uniforms;a.uTex.value=this.soft.texture,a.uStep.value.set(1/this.soft.width,1/this.soft.height),this.smoother.material=this.evener,this.renderer.setRenderTarget(this.mist[0]),this.renderer.render(this.smoothGraph,this.camera),this.smoother.material=this.blur}smooth(a){let[b,c]=this.mist,d=this.blur.uniforms;for(let[e,f,g,h]of[[this.soft,c,1,0],[c,b,0,1]])d.uTex.value=e.texture,d.uStep.value.set(g*a/e.width,h*a/e.height),this.renderer.setRenderTarget(f),this.renderer.render(this.smoothGraph,this.camera)}shoot(a,b,c,d){if(this.calm)return;this.nextMeteor||(this.nextMeteor=this.time+60+60*Math.random());let e=this.meteorPath,f=this.meteor.material.uniforms;if(this.time>this.nextMeteor&&d>.6&&!this.testing){let a=(200+140*Math.random())*F,c=(.35+.35*Math.random())*b.x;Object.assign(e,{at:this.time,x:(1.4*Math.random()-.7)*b.x,y:(.25+.6*Math.random())*b.y,dx:Math.cos(a)*c,dy:Math.sin(a)*c}),this.nextMeteor=this.time+60+60*Math.random()}let g=(this.time-e.at)/.85;if(this.meteor.visible=e.at>0&&g<1&&d>0,!this.meteor.visible)return;let h=1-(1-g)**1.6,i=Math.max(0,h-.42*Math.sin(Math.PI*Math.min(1,1.15*g)));f.uHead.value.set(e.x+e.dx*h,e.y+e.dy*h),f.uTail.value.set(e.x+e.dx*i,e.y+e.dy*i),f.uHalf.value.copy(b),f.uWidth.value=Math.max(.8,1.15*c),f.uLight.value=2.4*Math.sin(Math.PI*g)**.7*d}spots(){let a=["Tonight’s sky","Expansion","Milky Way","Arrival"];return B.i.map((b,c)=>({name:a[c],go:()=>{this.pin=b.stop},ready:()=>this.settled(),move:a=>{let e={p:b.stop},f=d.f.to(e,{p:b.stop+(3===c?-.09:.09),duration:a,ease:"sine.inOut",onUpdate:()=>{this.pin=e.p}});return()=>void f.kill()}}))}afterTest(){this.pin=null}dispose(){for(let a of(d.f.killTweensOf(this.intro),d.f.killTweensOf(this.fade),this.stopped=!0,this.dropHeavy(),this.pointer.dispose(),this.shade.dispose(),[this.stars,this.back,this.meteor]))a?.material.dispose(),a?.geometry.dispose();this.soft.dispose(),this.mist.forEach(a=>a.dispose()),this.blur.dispose(),this.evener.dispose(),super.dispose()}}a.s(["Journey",0,L],59004)},10914,a=>{"use strict";a.s(["f",0,function(b,c){return(d,e)=>(function(b,c,d,e){let f="SharedWorker"===b.name,g=a.b,h=[d.map(b=>a.h("string"==typeof b?b:b.path,g)).reverse(),a.X,g],i=["NEXT_DEPLOYMENT_ID","NEXT_CLIENT_ASSET_SUFFIX"];for(let a=0;a<i.length;a++)h.push(globalThis[i[a]]);let j=new URL(a.h(c,g),location.origin),k=JSON.stringify(h);return f?j.searchParams.set("params",k):j.hash="#params="+encodeURIComponent(k),new b(j,e?{...e,type:void 0}:void 0)})(d,b,c,e)}])},22712,a=>{a.v(a.r(10914).f("static/chunks/turbopack-worker-1hrsqshz0gfey.js",["static/chunks/3n1r4ekj7mwgg.js","static/chunks/turbopack-10boegdzj96f-.js","static/chunks/turbopack-2lihmh2pdnr2x.js"]))}]);