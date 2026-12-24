(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,28043,a=>{"use strict";var b=a.i(90072),c=a.i(79291),d=a.i(54741),e=a.i(36163),f=a.i(95599),g=a.i(53954),h=a.i(76740),i=a.i(58378);let j=`
uniform highp sampler2D uHigh, uWide;
vec2 mapAt(vec3 p) { return vec2(atan(p.y, p.x) / (2.0 * PI) + 0.5, atan(length(p.xy), p.z) / PI); }
ivec2 MAP;
float cellAt(ivec2 i) {
  if (i.y < 0) { i.y = -1 - i.y; i.x += MAP.x / 2; }
  if (i.y >= MAP.y) { i.y = 2 * MAP.y - 1 - i.y; i.x += MAP.x / 2; }
  return texelFetch(uHigh, ivec2(i.x & (MAP.x - 1), i.y), 0).r;
}
float high(vec3 p) {
  MAP = textureSize(uHigh, 0);
  vec2 q = mapAt(p) * vec2(MAP) - 0.5, f = fract(q); ivec2 i = ivec2(floor(q));
  vec4 x = vec4(f.x * (-0.5 + f.x * (1.0 - 0.5 * f.x)), 1.0 + f.x * f.x * (-2.5 + 1.5 * f.x), f.x * (0.5 + f.x * (2.0 - 1.5 * f.x)), f.x * f.x * (-0.5 + 0.5 * f.x));
  vec4 y = vec4(f.y * (-0.5 + f.y * (1.0 - 0.5 * f.y)), 1.0 + f.y * f.y * (-2.5 + 1.5 * f.y), f.y * (0.5 + f.y * (2.0 - 1.5 * f.y)), f.y * f.y * (-0.5 + 0.5 * f.y));
  float s = 0.0;
  for (int k = 0; k < 4 + uZero; k++) s += y[k] * dot(x, vec4(cellAt(i + ivec2(-1, k - 1)), cellAt(i + ivec2(0, k - 1)), cellAt(i + ivec2(1, k - 1)), cellAt(i + ivec2(2, k - 1))));
  return s;
}
`,k=`
// bright rays around a young crater; R = latitude, longitude, length, a number that makes each one different; rip = a ragged pattern
float rays(vec3 p, vec4 R, float rip) {
  vec3 c = LL(R.x, R.y); float d = acos(clamp(dot(p, c), -1.0, 1.0));
  if (d > R.z * 4.0) return 0.0;
  vec3 t = normalize(cross(vec3(0, 0, 1), c)), b = cross(c, t); float an = atan(dot(p, b), dot(p, t)), n = 0.0, torn = 0.0;
  vec2 k = vec2(cos(an), sin(an));
  for (int i = 0; i < 4 + uZero; i++) {
    vec3 q = i == 0 ? vec3(k.x * 4.5 + R.w, k.y * 4.5, R.w * 1.7) : i == 1 ? vec3(k.x * 13.0 + R.w, k.y * 13.0, 4.0) : i == 2 ? vec3(k.x * 30.0, k.y * 30.0 + R.w, d * 9.0) : vec3(k * 6.0 + R.w, d / R.z * 3.1);
    float v = noise(q); if (i == 3) torn = v; else n += v * (i == 0 ? 1.0 : i == 1 ? 0.6 : 0.35);
  }
  // real rays are broken up into streaks and splashes, not drawn with a ruler
  return ss(-0.05, 0.85, n) * ss(-0.42, 0.40, torn + 0.9 * rip) * exp(-d / R.z) * 0.95 * ss(4.0, 3.0, d / R.z) + exp(-d * d / (R.z * R.z * 0.03)) * 0.6;
}
`,l={moon:`
// broad areas where the dark seas lie: latitude, longitude, half height, half width, highest ground in km
const vec4 SEA[23] = vec4[23](vec4(34,-17,22,24),vec4(27,18,13,15),vec4(8,30,16,17),vec4(17,59,9,12),vec4(-5,52,15,11),vec4(-15,35,8,8),vec4(-24,-39,9,9),vec4(-20,-16,13,14),vec4(18,-57,34,26),vec4(-6,-40,18,22),vec4(56,2,8,46),vec4(7,-26,14,18),vec4(13,4,7,8),vec4(-9,-20,11,12),vec4(57,81,6,9),vec4(-1,87,7,7),vec4(13,86,7,8),vec4(-20,-95,5,6),vec4(27,147,6,7),vec4(-20,129,3.2,3.2),vec4(4,-4,9,9),vec4(38,29,6,7),vec4(-46,-40,8,14));
const float TOP[23] = float[23](-1.,-1.6,-.35,-2.6,-1.,-1.,-1.6,-1.3,-.9,-1.,-1.6,-.6,-.75,-1.1,-2.8,-2.2,-1.6,-1.7,-2.4,-.4,-.6,-1.6,-1.7);
const vec4 RA[8] = vec4[8](vec4(-43.3,-11.4,.62,3),vec4(9.6,-20.1,.20,5),vec4(8.1,-38,.15,7),vec4(23.7,-47.5,.10,9),vec4(-8.9,61,.13,2),vec4(16.1,46.8,.10,4),vec4(-35.7,157.6,.24,6),vec4(5.7,102.7,.22,8));
const float RB[8] = float[8](.85,.6,.6,.95,.6,.55,.5,.6);
void surface(vec3 p, out vec3 a, out float h) {
  const vec3 O = vec3(0.0);
  ask(0, 70.0, 70.0, O, 4.0, 0.52); ask(1, 70.0, 70.0, vec3(5, 2, 8), 4.0, 0.52); ask(2, 70.0, 70.0, vec3(9, 4, 1), 4.0, 0.52);
  ask(3, 9.0, 9.0, O, 7.0, 0.60); ask(4, 3.0, 3.0, O, 4.0, 0.50); ask(5, 26.0, 26.0, vec3(4.0), 5.0, 0.60); ask(6, 60.0, 60.0, O, 6.5, 0.52); ask(7, 320.0, 320.0, O, 4.5, 0.60);
  answer(p, 8);
  vec3 torn = vec3(GOT[0], GOT[1], GOT[2]);
  float e = high(normalize(p + 0.0016 * torn)), la = latDeg(p), lo = lonDeg(p), sea = 0.0, close = 0.0, fr = 0.0;
  vec2 w = textureLod(uWide, mapAt(p), 0.0).rg;
  float n = GOT[3], n2 = GOT[4], n3 = GOT[5];
  for (int i = 0; i < 23 + uZero; i++) {
    float d = lo - SEA[i].y; d -= 360.0 * floor(d / 360.0 + 0.5); d *= cos(la * PI / 180.0);
    vec2 q = vec2((la - SEA[i].x) / SEA[i].z, d / SEA[i].w); q *= q; q *= q;
    float g = mix(w.r, e, 0.6) + 0.35 * n3, in_ = ss(0.08, 0.55, exp(-q.x - q.y) + 0.5 * n);
    close = max(close, in_); sea = max(sea, in_ * ss(TOP[i] + 0.25, TOP[i] - 0.10, g));
  }
  sea *= ss(0.78, 0.22, w.g + 0.30 * n3 + 0.12 * n);
  // measured mountains and craters, and below 10 km the usual crowd of small ones
  float k = 1.0 - 0.80 * sea;
  // the measurements smooth the rims of craters a little; this gives them their edge back
  float edge = e - textureLod(uWide, mapAt(p), 0.0).r;
  h = (e + 0.45 * edge) / 1737.4 * 1.9;
  PITS[0] = vec4(90.0, 0.50 * k + 0.10, 0.62, 1.0); PITS[1] = vec4(210.0, 0.6 * k + 0.13, 0.66, 1.0); PITS[2] = vec4(480.0, 0.62 * k + 0.16, 0.70, 1.0);
  PITS[3] = vec4(1150.0, 0.60 * k + 0.20, 0.70, 0.9); PITS[4] = vec4(2700.0, 0.74, 0.68, 0.0); PITS[5] = vec4(6300.0, 0.74, 0.62, 0.0);
  h += craters(p, 6, 15u, fr);
  h += GOT[6] * 0.0012 * (1.0 - 0.72 * sea) * (1.0 + 1.3 * ss(0.15, 0.9, abs(edge)));
  n3 += 0.8 * GOT[7];
  vec3 hi = vec3(0.150, 0.143, 0.133) * (1.0 + 0.50 * n + 0.25 * n2 + 0.10 * n3);
  // the seas are not one grey: Tranquillitatis is bluish and darker, others are browner
  float blue = ss(0.15, 0.7, blob(p, 9.0, 30.0, 13.0, 16.0) + 0.5 * blob(p, -8.0, -45.0, 14.0, 12.0) + 0.6 * n2);
  vec3 lo_ = mix(vec3(0.060, 0.056, 0.050), vec3(0.047, 0.046, 0.046), blue) * (1.0 + 0.45 * n + 0.35 * n2);
  // hills between the seas are dusted with dark material
  a = mix(hi * (1.0 - 0.42 * close), lo_, sea);
  a *= 1.0 + 0.10 * clamp(e / 5.0, -1.0, 1.0) * (1.0 - sea);
  // steep walls shed their dark dust and show bright rock
  a *= 1.0 + 0.30 * ss(0.10, 0.80, edge) - 0.12 * ss(-0.10, -0.8, edge);
  // the floor of the old basin near the south pole, on the far side, is a little darker
  a *= 1.0 - 0.22 * blob(p, -53.0, -169.0, 24.0, 30.0) * (1.0 - sea);
  float r = 0.0;
  for (int i = 0; i < 8 + uZero; i++) r += rays(p, RA[i], n3) * RB[i];
  a += vec3(0.115, 0.112, 0.106) * cl(r) * (1.0 - 0.25 * sea) + vec3(0.037, 0.036, 0.034) * cl(fr);
}
`,mars:`
// dark regions as astronomers know them: latitude, longitude, half height, half width
const vec4 D[34] = vec4[34](vec4(11,70,13,6),vec4(17,71,8,4.5),vec4(1,67,8,8),vec4(-9,18,4,20),vec4(-6,36,4,10),vec4(-4,-3,5,7),vec4(-13,-24,11,9),vec4(-25,-35,10,18),vec4(-14,-50,6,9),vec4(-27,-88,4.5,6.5),vec4(-28,-160,5,16),vec4(-34,-140,5,13),vec4(-15,138,5,12),vec4(-23,153,6,13),vec4(-32,170,6,14),vec4(-20,104,8,16),vec4(-26,87,8,11),vec4(-20,63,8,9),vec4(-40,0,9,20),vec4(-33,28,6,14),vec4(45,-30,13,15),vec4(36,-22,5,8),vec4(50,105,7,22),vec4(44,86,5,10),vec4(38,65,4,10),vec4(-58,130,5,40),vec4(-62,45,6,45),vec4(-60,-60,5,45),vec4(37,180,3.5,9),vec4(9,157,3,8),vec4(31,-57,4,6),vec4(20,-66,4,6),vec4(-45,-95,5,24),vec4(-12,-70,5,16));
const float DW[34] = float[34](1.,1.,.9,.95,.8,1.,.85,.85,.75,.7,.85,.8,.85,.95,.85,.85,.85,.75,.55,.6,1.,.7,.55,.6,.5,.5,.55,.5,.5,.6,.45,.35,.4,.45);
void surface(vec3 p, out vec3 a, out float h) {
  // the measurements end at about 15 km; a ragged edge at every size keeps cliffs from looking poured
  const vec3 O = vec3(0.0);
  ask(0, 48.0, 48.0, O, 5.0, 0.50); ask(1, 48.0, 48.0, vec3(5, 2, 8), 5.0, 0.50); ask(2, 48.0, 48.0, vec3(9, 4, 1), 5.0, 0.50);
  ask(3, 5.0, 5.0, O, 5.0, 0.55); ask(4, 5.0, 5.0, vec3(4, 4, 1), 5.0, 0.55); ask(5, 5.0, 5.0, vec3(1, 7, 9), 5.0, 0.55);
  ask(6, 17.0, 17.0, O, 4.0, 0.60); ask(7, 17.0, 17.0, vec3(2, 9, 1), 4.0, 0.60); ask(8, 17.0, 17.0, vec3(6, 1, 3), 4.0, 0.60);
  ask(9, 8.0, 8.0, O, 7.0, 0.60); ask(10, 2.4, 2.4, O, 5.0, 0.50); ask(11, 30.0, 44.0, O, 5.5, 0.60);
  ask(12, 70.0, 70.0, O, 6.5, 0.54); ask(13, 40.0, 40.0, vec3(8.0), 4.0, 0.55); ask(14, 210.0, 210.0, O, 3.0, 0.36);
  answer(p, 15);
  vec3 torn = vec3(GOT[0], GOT[1], GOT[2]), at = normalize(p + 0.0036 * torn);
  float e = high(at), la = latDeg(p);
  // steepness of the measured ground, km in height for each km along it
  vec3 T1 = normalize(cross(vec3(0.0, 0.02, 1.0), p)), T2 = cross(p, T1); vec2 rise = vec2(0.0);
  for (int i = 0; i < 2 + uZero; i++) { float v = high(normalize(at + (i == 0 ? T1 : T2) * 0.0022)) - e; if (i == 0) rise.x = v; else rise.y = v; }
  float steep = length(rise) / (0.0022 * 3389.5), cliff = ss(0.05, 0.22, steep);
  vec2 g = textureLod(uWide, mapAt(p), 0.0).rg;
  vec3 w = normalize(p + vec3(GOT[3], GOT[4], GOT[5]) * 0.13 + 0.05 * vec3(GOT[6], GOT[7], GOT[8]));
  float n = GOT[9], n2 = GOT[10], n3 = GOT[11], m = 0.0;
  for (int i = 0; i < 34 + uZero; i++) m = 1.0 - (1.0 - m) * (1.0 - ss(0.16, 0.72, blob(w, D[i].x, D[i].y, D[i].z, D[i].w)) * DW[i]);
  // measured heights; only details finer than 15 km are filled in
  float old = ss(-1.5, 1.0, g.r) * ss(0.06, 0.25, g.g);
  float tiny = 0.0, calm = 1.0 - 0.8 * cliff, few = 0.45 * old + 0.10;
  PITS[0] = vec4(85.0, (0.42 * old + 0.05) * calm, 0.46, 0.0); PITS[1] = vec4(200.0, (0.45 * old + 0.06) * calm, 0.50, 0.0); PITS[2] = vec4(460.0, few * calm, 0.55, 0.0);
  PITS[3] = vec4(1100.0, few * calm, 0.55, 1.0); PITS[4] = vec4(2600.0, (few + 0.06) * calm, 0.52, 1.0); PITS[5] = vec4(6100.0, (few + 0.10) * calm, 0.50, 0.0);
  h = e / 3389.5 * 2.2 + craters(p, 6, 54u, tiny);
  h += GOT[12] * 0.0010 * (0.40 + 0.8 * old) * (1.0 + 1.2 * cliff);
  // walls are cut by gullies and show their layers; sheltered plains are covered with dunes
  float cut = ridged(p * 105.0 + 1.6 * torn, 5, 0.44, 105.0), wind = GOT[13];
  h += (cut - 0.62) * 0.0034 * cliff;
  vec3 dw = normalize(T2 + 0.8 * T1); float dune = dot(p, dw) * 5200.0 + 56.0 * GOT[14], sand = ss(0.02, 0.20, wind) * (1.0 - cliff) * ss(0.30, 0.10, g.g) * room(1650.0);
  h += sand * 0.000055 * (1.0 - abs(sin(dune)));
  vec3 dust = mix(C(166., 112., 80.), C(200., 154., 118.), ss(-0.32, 0.34, n2 + 0.45 * n));
  // the high volcano country and Arabia lie under the brightest dust, the southern highlands are a little greyer
  dust = mix(dust, C(208., 164., 126.), 0.45 * ss(2.5, 7.0, g.r + 2.0 * n));
  dust = mix(dust, C(176., 126., 94.), 0.35 * ss(-0.5, 2.0, g.r) * ss(5.0, -20.0, la));
  vec3 rock = mix(C(78., 60., 52.), C(106., 80., 64.), ss(-0.3, 0.3, n + 0.5 * n3));
  a = mix(dust, rock, cl(m * (1.0 + 0.95 * n + 0.45 * n3)));
  a *= 1.0 + 0.24 * n + 0.12 * n3;
  // Hellas and Argyre collect bright dust
  a = mix(a, C(212., 168., 128.), 0.60 * ss(-4.2, -6.0, g.r + 0.8 * n) * ss(-28.0, -36.0, la));
  a = mix(a, C(204., 160., 122.), 0.40 * blob(p, -50.0, -42.0, 7.0, 10.0));
  // canyon walls and floors: darker, redder
  float deep = ss(0.5, 2.6, textureLod(uWide, mapAt(normalize(p + vec3(0.0, 0.0, 0.10))), 0.0).r * 0.5 + textureLod(uWide, mapAt(normalize(p - vec3(0.0, 0.0, 0.10))), 0.0).r * 0.5 - e) * blob(p, -9.0, -66.0, 11.0, 34.0);
  a = mix(a, C(104., 66., 48.) * (1.0 + 0.6 * n3), 0.62 * cl(deep));
  float layer = fbm(vec3(e * 7.0 + 1.5 * n, 0.3, 2.0), 2, 0.6, 1.0);
  layer *= 2.0;
  a *= 1.0 + cliff * (0.55 * layer + 0.35 * (cut - 0.62)) + 0.10 * sand * (0.5 - abs(sin(dune)));
  a = mix(a, C(96., 68., 56.), 0.30 * sand);
  a *= 1.0 + 0.25 * cl(tiny);
  // ice: the northern cap stands three km above the plain, with its spiral valleys; the southern one is small and off centre
  float north = ss(77.5, 80.5, la + 3.0 * n3) * ss(-4.55, -3.9, e + 0.4 * n3), south = ss(5.4, 3.2, acos(clamp(dot(p, LL(-86.8, -40.0)), -1.0, 1.0)) * 180.0 / PI + 6.0 * n3);
  float frost = ss(-70.0, -82.0, la + 9.0 * n) * 0.32 + ss(70.0, 77.0, la + 8.0 * n) * 0.16;
  a = mix(a, vec3(0.70, 0.66, 0.61), frost);
  a = mix(a, vec3(0.80, 0.78, 0.75) * (1.0 + 0.25 * n3), cl(north + south) * 0.95);
}
`,mercury:`
const vec4 RA[9] = vec4[9](vec4(57.8,16.7,.55,6),vec4(-33.9,12.5,.42,8),vec4(-11.3,-31.3,.20,11),vec4(37.1,-127.4,.26,12),vec4(-29.6,-135.4,.22,4),vec4(-20.,115.,.40,8),vec4(58.,100.,.42,6),vec4(-45.,160.,.30,11),vec4(8.,60.,.26,12));
const float RB[9] = float[9](1.,.95,.8,.7,.7,.75,.6,.6,.5);
// large basins with a flat, filled floor and a rim: latitude, longitude, radius in degrees
const vec3 BA[6] = vec3[6](vec3(31., 162., 18.5), vec3(-33., 88., 8.5), vec3(-16.2, -164., 5.), vec3(-20.8, -123.6, 7.5), vec3(27.7, 57.4, 3.6), vec3(27., 119., 3.2));
float basins(vec3 p, out float inside) {
  float h = 0.0, wobble = 0.10 * fbm(p * 9.0 + 3.0, 4, 0.6, 9.0), lumps = 0.7 + 1.6 * noise(p * 12.0); inside = 0.0;
  for (int i = 0; i < 6 + uZero; i++) {
    float x = acos(clamp(dot(p, LL(BA[i].x, BA[i].y)), -1.0, 1.0)) * 180.0 / PI / BA[i].z + wobble;
    inside = max(inside, ss(1.02, 0.86, x));
    h += BA[i].z * (0.00013 * exp(-(x - 1.0) * (x - 1.0) * (x < 1.0 ? 60.0 : 9.0)) * lumps - 0.00007 * ss(1.05, 0.75, x));
  }
  return h;
}
void surface(vec3 p, out vec3 a, out float h) {
  const vec3 O = vec3(0.0);
  ask(0, 7.0, 7.0, O, 7.0, 0.60); ask(1, 2.3, 2.3, O, 4.0, 0.50); ask(2, 28.0, 28.0, O, 5.5, 0.60); ask(3, 20.0, 20.0, O, 7.5, 0.54); ask(4, 4.3, 4.3, vec3(9.0), 5.0, 0.55);
  answer(p, 5);
  float n = GOT[0], n2 = GOT[1], n3 = GOT[2], fr = 0.0, flat_;
  float b = basins(p, flat_);
  // smooth lava plains, mostly in the north and around Caloris
  float plain = max(flat_, ss(0.10, 0.42, ss(48.0, 72.0, latDeg(p)) * 0.55 + 0.42 * blob(p, 33.0, 160.0, 34.0, 40.0) + 0.7 * n2 + 0.25 * n - 0.16)), k = 1.0 - 0.60 * plain, own = 0.0;
  CROWD = 0.35 + 0.65 * k;
  PITS[0] = vec4(2.6, 0.62 * k, 0.34, 0.0); PITS[1] = vec4(4.4, 0.85 * k, 0.42, 0.0); PITS[2] = vec4(7.0, 0.95 * k, 0.56, 0.0); PITS[3] = vec4(11.0, 0.95 * k + 0.03, 0.64, 1.0); PITS[4] = vec4(17.5, 0.98 * k + 0.05, 0.72, 1.0);
  PITS[5] = vec4(28.0, 0.95 * k + 0.08, 0.76, 1.0); PITS[6] = vec4(47.0, 0.90 * k + 0.12, 0.80, 1.0); PITS[7] = vec4(85.0, 0.75 * k + 0.14, 0.84, 1.0); PITS[8] = vec4(190.0, 0.65 * k + 0.15, 0.80, 1.0);
  PITS[9] = vec4(440.0, 0.55 * k + 0.20, 0.78, 0.7); PITS[10] = vec4(1050.0, 0.55 * k + 0.22, 0.74, 0.7); PITS[11] = vec4(2500.0, 0.62, 0.68, 0.0); PITS[12] = vec4(5900.0, 0.62, 0.60, 0.0);
  own = craters(p, 13, 31u, fr); h = b + own + GOT[3] * 0.0038 * (0.35 + 0.65 * k);
  // long cliffs, from the time the planet cooled and shrank
  float s = noise(p * 2.7 + 0.35 * n + 3.0) ; h += 0.0016 * ss(-0.045, 0.020, s) * ss(0.10, 0.35, noise(p * 1.9 + 7.0) + 0.2);
  a = mix(vec3(0.084, 0.077, 0.070), vec3(0.118, 0.107, 0.095), ss(-0.30, 0.30, n2 + 0.6 * n)) * (1.0 + 0.24 * n + 0.26 * n3 + 0.16 * GOT[3]);
  // rims show brighter rock, floors collect darker dust
  a *= 1.0 + 0.30 * cl(own * 600.0) - 0.09 * cl(-own * 300.0);
  a = mix(a, vec3(0.128, 0.112, 0.095) * (1.0 + 0.3 * n), 0.42 * plain);
  // dark bluish material dug up by large impacts
  a = mix(a, vec3(0.062, 0.062, 0.066), 0.55 * ss(0.12, 0.42, GOT[4] + 0.25 * n) * k);
  float r = 0.0;
  for (int i = 0; i < 9 + uZero; i++) r += rays(p, RA[i], n3) * RB[i];
  a += vec3(0.082, 0.078, 0.073) * cl(r) + vec3(0.058, 0.056, 0.054) * cl(fr);
}
`,pluto:`
void surface(vec3 p, out vec3 a, out float h) {
  float n = fbm(p * 7.0, 8, 0.6, 7.0), n2 = fbm(p * 2.2, 5, 0.5, 2.2), n3 = fbm(p * 32.0, 5, 0.6, 32.0), la = latDeg(p), lo = lonDeg(p), fr = 0.0;
  if (lo < 0.0) lo += 360.0;
  vec3 w = normalize(p + warp3(p * 6.0, vec3(4, 4, 1), vec3(1, 7, 9), 6, 0.58, 6.0) * 0.075);
  // the heart: left half a smooth glacier of nitrogen ice, right half bright rough highland
  float wla = latDeg(w), wlo = lonDeg(w); if (wlo < 0.0) wlo += 360.0;
  float cx = (wlo - 177.0) * cos(wla * PI / 180.0), up = (wla - 22.0) / 30.0;
  vec2 oval = abs(vec2((cx + 1.0) / (18.0 + 2.5 * up - 4.0 * ss(0.1, -1.0, up)), up)); float glacier = ss(1.05, 0.95, pow(pow(oval.x, 2.5) + pow(oval.y, 2.5), 0.4));
  float right_ = ss(0.30, 0.55, blob(w, 9.0, 203.0, 21.0, 16.0) + 0.95 * blob(w, 29.0, 200.0, 15.0, 14.0) + 0.16 * n) * (1.0 - glacier);
  // dark plains along the equator, reddish from frozen tar-like dust
  float dark = 0.0;
  dark = max(dark, blob(w, -5.0, 118.0, 12.0, 38.0)); dark = max(dark, blob(w, -3.0, 86.0, 10.0, 22.0)); dark = max(dark, 0.9 * blob(w, -9.0, 146.0, 9.0, 12.0));
  dark = max(dark, 0.85 * blob(w, -11.0, 232.0, 7.0, 10.0)); dark = max(dark, 0.85 * blob(w, -9.0, 262.0, 7.0, 10.0)); dark = max(dark, 0.85 * blob(w, -10.0, 293.0, 7.0, 10.0)); dark = max(dark, 0.8 * blob(w, -8.0, 325.0, 7.0, 11.0)); dark = max(dark, 0.7 * blob(w, -6.0, 20.0, 8.0, 26.0));
  dark = ss(0.24, 0.52, dark + 0.35 * n) * (1.0 - glacier) * (1.0 - 0.9 * right_);
  float k = 1.0 - glacier;
  PITS[0] = vec4(8.0, 0.42 * k * (1.0 - 0.7 * right_), 0.42, 0.0); PITS[1] = vec4(20.0, 0.55 * k * (1.0 - 0.6 * right_), 0.60, 0.0); PITS[2] = vec4(50.0, 0.55 * k * (1.0 - 0.5 * right_), 0.70, 1.0); PITS[3] = vec4(120.0, 0.5 * k, 0.60, 0.0);
  PITS[4] = vec4(280.0, 0.42 * k + 0.02, 0.62, 1.0); PITS[5] = vec4(650.0, 0.42 * k, 0.60, 0.0); PITS[6] = vec4(1500.0, 0.45 * k, 0.58, 0.0); PITS[7] = vec4(3600.0, 0.45 * k, 0.55, 0.0);
  // the last one: sunlight eats small pits into the nitrogen ice, in swarms
  PITS[8] = vec4(900.0, 0.75 * glacier * ss(0.0, 0.25, noise(p * 18.0 + 5.0)), 0.20, 0.0);
  h = craters(p, 9, 71u, fr);
  h += fbm(p * 14.0, 7, 0.55, 14.0) * 0.010 * (0.05 + 0.95 * k) - 0.0085 * glacier;
  // ice mountains along the western shore, blades of methane ice in the far east
  float shore = ss(0.0, 0.5, glacier * (1.0 - glacier) * 4.0) * ss(172.0, 160.0, wlo) * ss(36.0, 20.0, wla);
  h += ridged(p * 26.0, 5, 0.55, 26.0) * 0.011 * cl(shore + 0.45 * right_ * ss(0.45, 0.75, ridged(p * 9.0, 3, 0.5, 9.0))) + ridged(p * vec3(38.0, 38.0, 12.0), 4, 0.5, 38.0) * 0.008 * blob(p, 12.0, -135.0, 14.0, 12.0);
  // slow convection splits the glacier into cells about 30 km wide
  float a1 = 9.0, a2 = 9.0; vec3 c = p * 34.0 + 0.6 * n + 0.42 * warp3(p * 60.0, vec3(5, 2, 8), vec3(9, 4, 1), 3, 0.5, 60.0); ivec3 I = ivec3(floor(c));
  if (glacier > 0.0) for (int i = 0; i < 27 + uZero; i++) {
    ivec3 o = I + ivec3(i / 9 - 1, (i / 3) % 3 - 1, i % 3 - 1); uint s = hsh(o, 5u); vec3 d = c - vec3(o) - vec3(rnd(s), rnd(s), rnd(s)); float q = dot(d, d);
    if (q < a1) { a2 = a1; a1 = q; } else if (q < a2) a2 = q;
  }
  float seam = ss(0.16, 0.0, sqrt(a2) - sqrt(a1)) * glacier * ss(-8.0, 6.0, wla);
  h -= 0.00055 * seam; h += 0.00042 * glacier * exp(-a1 * 3.2) + 0.00016 * glacier * fbm(p * 150.0, 5, 0.55, 150.0);
  a = mix(C(158., 128., 102.), C(192., 166., 138.), ss(-0.3, 0.3, n2 + 0.5 * n));
  a = mix(a, C(214., 194., 160.), 0.72 * ss(38.0, 62.0, la + 22.0 * n2)) * (1.0 + 0.36 * n + 0.14 * n3);
  a = mix(a, mix(C(66., 40., 32.), C(96., 62., 48.), ss(-0.2, 0.3, n)), 0.93 * dark);
  a = mix(a, C(226., 212., 190.) * (1.0 + 0.40 * n + 0.18 * n3), 0.92 * right_);
  a = mix(a, mix(C(224., 208., 184.), C(238., 227., 210.), ss(-0.25, 0.25, n2 + 0.4 * n)) * (1.0 + 0.10 * n + 0.10 * n3) * (1.0 - (0.05 + 0.22 * ss(-0.1, 0.3, noise(p * 5.0 + 3.0))) * seam), 0.96 * glacier);
  a += 0.10 * cl(fr) * k * (1.0 - dark);
}
`},m=`
const float STEEP = 1.6;
vec2 packSlope(vec2 s) { return sign(s) * sqrt(clamp(abs(s) / STEEP, 0.0, 1.0)) * 0.5 + 0.5; }
vec2 readSlope(vec2 e) { e = e * 2.0 - 1.0; return e * abs(e) * STEEP; }
vec3 across(vec3 n) { return normalize(cross(abs(n.z) < 0.9999 ? vec3(0, 0, 1) : vec3(1, 0, 0), n)); }
`,n=`
${i.K}
${i.x}
uniform sampler2D uLand;
out vec4 outColor;
void main() {
  vec3 p = begin(gl_FragCoord.xy);
  outColor = vec4(texelFetch(uLand, ivec2(gl_FragCoord.xy) + 1, 0).rgb, 0.5 + 0.9 * fbm(p * vec3(4.0, 4.0, 7.0) + 0.8 * fbm(p * 5.0, 5, 0.6, 5.0), 7, 0.62, 7.0));
}
`,o=`
${i.K}
${i.x}
${m}
uniform float uEdge;
uniform highp sampler2D uHeight;
uniform vec3 uSunAt; uniform vec2 uCells;
out vec4 outColor;
float hi(ivec2 q) { return texelFetch(uHeight, clamp(q, ivec2(0), ivec2(uCells) - 1), 0).r; }
float lay(vec2 c) {
  c -= 0.5; vec2 f = fract(c); ivec2 q = ivec2(floor(c));
  return mix(mix(hi(q), hi(q + ivec2(1, 0)), f.x), mix(hi(q + ivec2(0, 1)), hi(q + ivec2(1, 1)), f.x), f.y);
}
vec2 cellOf(vec3 p) { vec3 v = p - uEye; float z = dot(v, uAhead); return (vec2(dot(v, uRight), dot(v, uUp)) / z - uRect.xy) / uRect.zw; }
void main() {
  vec2 cell = gl_FragCoord.xy; ivec2 q = ivec2(cell), o = q + int(uEdge); vec3 n = begin(cell);
  vec3 tx = dirAt(cell + vec2(1, 0)) - dirAt(cell - vec2(1, 0)), ty = dirAt(cell + vec2(0, 1)) - dirAt(cell - vec2(0, 1));
  float hx = hi(o + ivec2(1, 0)) - hi(o - ivec2(1, 0)), hy = hi(o + ivec2(0, 1)) - hi(o - ivec2(0, 1)), D = dot(n, cross(tx, ty));
  vec3 g = abs(D) < 1e-14 ? vec3(0.0) : (hx * cross(ty, n) + hy * cross(n, tx)) / D, T = across(n);
  float shade = 1.0, sky = 1.0;
  if (uFace == 6) {
    float h0 = hi(o), up = dot(n, uSunAt), c = sqrt(max(1.0 - up * up, 1e-6)); vec3 along = (uSunAt - n * up) / c;
    if (up > -0.05) {
      // walk towards the Sun: anything that rises above the ray of light throws a shadow
      float tn = up / c, L = FP * 1.6, least = 1.0;
      // the light treats steep ground as less steep than it is (STRENGTH and the softening in ROCKY_FRAG); shadows have to agree with it
      float K = 1.0 / (STRENGTH * (1.0 - 0.45 * clamp(tn, 0.0, 2.0)));
      for (int i = 0; i < 34 + uZero && tn < 2.0; i++) {
        vec2 at = cellOf(normalize(n + along * L));
        if (min(at.x, at.y) < 1.0 || at.x > uCells.x - 1.0 || at.y > uCells.y - 1.0) break;
        least = min(least, (h0 + L * (tn + 0.5 * L) * K - lay(at)) / (L * 0.045 + FP * 0.45));
        L *= 1.17; if (L > 0.16) break;
      }
      shade = ss(-1.0, 1.0, least);
    }
    // hollows see less of the sky than hilltops
    float dark = 0.0;
    for (int i = 0; i < 12 + uZero; i++) {
      float an = float(i) * 2.39996, R = 2.0 + 1.9 * float(i); vec2 at = vec2(cos(an), sin(an)) * R;
      dark += max(lay(cell + at) - h0, 0.0) / (R * FP);
    }
    sky = 1.0 / (1.0 + dark * 0.32);
  }
  outColor = vec4(packSlope(vec2(dot(g, T), dot(g, cross(n, T)))), shade, sky);
}
`,p=`
uniform vec3 uCam, uAway; out vec2 vQ; out vec3 vT;
void main() {
  vec3 side = normalize(cross(uAway, uCam)); vQ = vec2(position.x * 0.5 + 0.5, position.y);
  vT = uAway * (vQ.x * 15.0 - 1.0) + side * vQ.y * (1.25 + 1.5 * vQ.x);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vT, 1.0);
}
`,q=`
${i.K}
in vec2 vQ; in vec3 vT; uniform vec3 uCam; uniform float uTime, uFlash, uWave; out vec4 outColor;
void main() {
  // nothing to work out behind the planet
  vec3 d = vT - uCam; float far = length(d); d /= far; float b = dot(uCam, d), D = b * b - dot(uCam, uCam) + 1.0;
  if (D > 0.0 && b < 0.0 && -b - sqrt(D) < far) discard;
  float x = vQ.x * 15.0, w = 0.34 + 0.16 * vQ.x, s = fbm(vec3(x * 0.55 - uTime * 0.16, vQ.y * 5.0, 3.0), 4, 0.55), y = (x - 1.0 - 13.0 * uWave) / (0.5 + 2.2 * uWave);
  float body_ = exp(-vQ.y * vQ.y / (w * w)) * (0.75 + 0.9 * s) * ss(0.4, 2.2, x) * exp(-vQ.x * 2.6) * ss(1.0, 0.7, vQ.x) * ss(1.0, 0.8, abs(vQ.y));
  outColor = vec4(vec3(1.0, 0.56, 0.16) * max(body_, 0.0) * (0.075 + 0.10 * uFlash + 0.22 * exp(-y * y) * (1.0 - uWave) * step(0.001, uWave)), 0.0);
}
`,r=`
${i.K}
${g.W}
${m}
in vec3 vP;
uniform vec3 uCam, uSun, uSpot;
uniform samplerCube uSurf, uSlope;
uniform float uGain, uTime, uFlash, uWave, uPixel;
uniform vec2 uDrift;
out vec4 outColor;
const vec3 SUN = vec3(3.1, 3.03, 2.95);

void main() {
  vec3 o = uCam, d = normalize(vP - uCam), s = uSun;
  float b = dot(o, d); vec3 near = o - d * b; float rc = length(near), px = max(fwidth(rc), 1e-6);
  float cover = cl((1.0 - rc) / px + 0.5), t = -b - sqrt(max(1.0 - rc * rc, 0.0));
  vec3 N = normalize(o + d * t); float mu = max(dot(N, -d), 0.0), g0 = dot(N, s);
  // the wave of light that runs over the ground after every flash, and the place where the flash itself happens
  float far = acos(clamp(dot(N, uSpot), -1.0, 1.0)), x = (far - 3.3 * uWave) / (0.03 + 0.16 * uWave), wave = exp(-x * x) * (1.0 - uWave) * (1.0 - uWave);
  vec3 c = vec3(0.0);
  if (cover > 0.0) {
    // the stored surface is only read where no close-up lies over it
    vec3 dx = dFdx(N), dy = dFdy(N); vec4 A = vec4(0.0), H = vec4(0.5, 0.5, 1.0, 1.0);
    if (closeUp(N, N, A, H) < 1.0) { A = textureGrad(uSurf, N, dx, dy); H = vec4(textureGrad(uSlope, N, dx, dy).rg, 1.0, 1.0); closeUp(N, N, A, H); }
    vec3 a = A.rgb * A.rgb, T = across(N), B = cross(N, T);
    vec2 sl = readSlope(H.rg) * STRENGTH;
    sl /= 1.0 + 0.45 * length(sl); // very steep places are softened, or they would turn black
    vec3 n = normalize(N - T * sl.x - B * sl.y);
    float nl = max(dot(n, s), 0.0) * ss(-0.03, 0.05, g0) * H.b, open = H.a;
#ifdef AIRLESS
    float f = (1.24 * nl / (nl + mu + 0.02) + 0.38 * nl) * ss(0.0, 0.08, g0);
    c = a * SUN * (f * 1.9 + 0.034 * ss(0.0, 0.4, g0) * open) * (0.75 + 0.25 * open) * (1.0 + 0.55 * wave * ss(0.0, 0.3, g0));
    // light from Earth or from the glowing sky keeps the night from being empty
    c += a * vec3(0.0050, 0.0060, 0.0078) * mu * ss(0.1, -0.2, g0) * NIGHT;
#elif defined(MARS)
    // the dusty sky lends a little light to slopes the Sun does not reach
    c = a * SUN * (nl * 0.36 + 0.034 * ss(-0.05, 0.5, g0) * open) * (0.80 + 0.20 * open);
    // thin ice clouds: around the great volcanoes, over the poles, and drifting bands
    vec3 v = vec3(uDrift.x * N.x + uDrift.y * N.y, uDrift.x * N.y - uDrift.y * N.x, N.z);
    float veil = texture(uSurf, v).a, la = latDeg(N);
    float where = 0.62 * exp(-dot(N - vec3(-0.21, -0.88, 0.05), N - vec3(-0.21, -0.88, 0.05)) * 9.0) + 0.62 * exp(-dot(N - vec3(-0.66, -0.68, 0.32), N - vec3(-0.66, -0.68, 0.32)) * 14.0) + 0.55 * ss(56.0, 72.0, la) + 0.40 * ss(-58.0, -74.0, la) + 0.16 * g1(la - 8.0, 14.0);
    float ice = ss(0.66, 1.20, veil * 0.85 + 0.55 * where) * (0.30 + where);
    c = mix(c, vec3(0.88, 0.86, 0.83) * SUN * 0.24 * ss(-0.02, 0.5, g0), cl(ice * 0.50));
    // a front of dust runs ahead of the flash
    float y = (far + 0.9 * (veil - 0.5) - 3.0 * uWave) / (0.10 + 0.42 * uWave), storm = exp(-y * y) * ss(0.03, 0.14, uWave) * (1.0 - uWave) * ss(0.30, 0.72, veil + 0.10);
    c = mix(c, C(222., 172., 126.) * SUN * 0.30 * ss(0.0, 0.6, g0), cl(storm * 0.70));
#else
    c = a * SUN * (nl * 0.36 + 0.016 * ss(-0.05, 0.5, g0) * open) * (0.80 + 0.20 * open) * (1.0 + 0.30 * wave);
#endif
  }
#ifdef AIRLESS
  outColor = vec4(c * uGain * cover, cover);
#else
  // a thin shell of air: bright at the edge, blue around the place where the Sun sets
  float lit = ss(-0.35, 0.5, dot(normalize(near), s)), edge = rc - 1.0;
#ifdef MARS
  vec3 air = mix(C(150., 170., 200.), C(214., 178., 150.), ss(0.05, 0.6, dot(normalize(near), s))); float w = 0.008, h1 = 0.42, h2 = 0.35;
#else
  // Pluto's haze is blue and lies in thin layers; a flash lights them one after another
  vec3 air = C(110., 150., 200.); float w = 0.026, h1 = 0.10 + 0.30 * uFlash, h2 = 0.16;
  float layer = 0.72 + 0.28 * sin(max(edge, 0.0) * 620.0) * ss(0.0, 0.01, edge), y = (max(edge, 0.0) - 0.075 * uWave) / 0.007;
  lit = mix(lit, 1.0, 0.18) * (layer + 2.2 * exp(-y * y) * (1.0 - uWave) * step(0.001, uWave));
#endif
  float halo = cl(exp(-max(edge, 0.0) / w * 2.2) * lit);
  c = mix(c, air * 0.55 * lit, exp(-max(-edge, 0.0) / w * 0.55) * h2);
  outColor = vec4(mix(air * halo * h1, c, cover) * uGain, mix(halo, 1.0, cover));
#endif
}
`;var s=a.i(36530),t=a.i(30867);let u=new Map,v={mercury:{AIRLESS:1,STRENGTH:"0.95",NIGHT:"0.35"},moon:{AIRLESS:1,STRENGTH:"1.0",NIGHT:"1.0"},mars:{MARS:1,STRENGTH:"1.15"},pluto:{PLUTO:1,STRENGTH:"0.80"}};class w extends t.B{id;mesh;sets=[];works=[];trash=[];companions=[];tail;spin=0;drift=0;beat=-1;spot=new b.cE(0,0,1);inverse=new b.nd;sun;gone=!1;close=null;constructor(a,c){super(a),this.id=c,this.sun=new b.cE(...d.f[c].sun).normalize();let e=(0,f.n)(h.h,r,{transparent:!0,blending:b.UM,blendEquation:b.qR,blendSrc:b.Vt,blendDst:b.oL,side:b.tw,defines:v[c],uniforms:{uCam:{value:new b.cE},uSun:{value:new b.cE},uSpot:{value:this.spot},uSurf:{value:null},uSlope:{value:null},uGain:{value:d.f[c].gain},uTime:{value:0},uFlash:{value:0},uWave:{value:1},uDrift:{value:new b.wq(1,0)},...a.close.uniforms}});if(this.mesh=new b.kE(new b.Pg("pluto"===c?1.2:1.06,4),e),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),"mercury"===c){let a=new b.ld;a.setAttribute("position",new b.f5(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),a.setIndex([0,1,2,2,1,3]),this.tail=new b.kE(a,(0,f.n)(p,q,{transparent:!0,blending:b.tq,premultipliedAlpha:!0,side:2,uniforms:{uCam:{value:new b.cE},uAway:{value:this.sun.clone().negate()},uTime:{value:0},uFlash:{value:0},uWave:{value:1}}})),this.tail.frustumCulled=!1,this.scene.add(this.tail)}"pluto"===c&&this.companions.push(new s.f(a,{kind:"charon",place:new b.cE(3.15,.95,-6),tall:new b.cE(1.22,1.95,-6),radius:.46,facing:(0,t.N)(20,0,20),gain:1},this.sun)),this.companions.forEach(a=>this.scene.add(a.mesh))}async prepare(){let{surfaces:c,quality:d}=this.maker,e=this.id,m="mars"===e||"moon"===e,p={uHigh:{value:null},uWide:{value:null}},q=(0,f.n)(h.K,`
${i.K}
${i.x}
${i.I}
${"moon"===e||"mars"===e?j:""}
${"moon"===e||"mercury"===e?k:""}
uniform float uEdge;
layout(location = 0) out vec4 outLand;
layout(location = 1) out vec4 outHigh;
${l[e]}
void main() {
  vec3 p = begin(gl_FragCoord.xy - uEdge), a; float h;
  surface(p, a, h);
  outLand = vec4(sqrt(clamp(a, 0.0, 1.0)), 1.0);
  outHigh = vec4(h, 0.0, 0.0, 1.0);
}
`,{uniforms:{...(0,g.L)(),...m?p:{}}}),r=(0,f.n)(h.K,n,{uniforms:{...(0,g.L)(),uLand:{value:null}}}),s=(0,f.n)(h.K,o,{defines:{STRENGTH:v[e].STRENGTH},uniforms:{...(0,g.L)(),uSunAt:{value:new b.cE(0,0,1)}}});this.trash.push(q,r,s);let t=async c=>{let d,f;if(!m)return;let g=await (d=`${e} ${c}`,!(f=u.get(d))&&((f=(async()=>{let b=await fetch(`/data/${e}-heights.bin`);if(!b.ok)throw Error(`Could not load ${e}-heights.bin`);let d=await b.arrayBuffer();return new Promise((b,f)=>{let g=a.r(15136)(Worker,{type:"module"});g.onmessage=a=>{b(a.data),g.terminate()},g.onerror=a=>{f(Error(a.message||"The heights could not be prepared.")),g.terminate()},g.postMessage({file:d,width:c,faint:"moon"===e?.05:.03},[d])})})()).catch(()=>u.delete(d)),u.set(d,f)),f);if(this.gone)return;let h=[p.uHigh.value,p.uWide.value],i=new b.U7(g.high,g.width,g.width/2,b.Tr,b.h5),j=new Uint16Array(g.wide.length);i.minFilter=i.magFilter=b.r8;for(let a=0;a<j.length;a++)j[a]=b.km.toHalfFloat(g.wide[a]);let k=new b.U7(j,1024,512,b.V9,b.HN);k.minFilter=k.magFilter=b.VV,k.wrapS=b.FP,i.needsUpdate=k.needsUpdate=!0,p.uHigh.value=i,p.uWide.value=k,this.trash.push(i,k),h.forEach(a=>a?.dispose())};if(await Promise.all([t(2048),c.compile(q),c.compile(r),c.compile(s)]),this.gone)return;let w=a=>{let b={colour:c.cube(a),slope:c.cube(a)},d=c.pair(a+2,a+2),e=[];this.sets.push(b),this.works.push(d);let f=()=>{for(let b of[q,r,s])b.uniforms.uSize.value=a;q.uniforms.uEdge.value=s.uniforms.uEdge.value=1,s.uniforms.uCells.value.set(a+2,a+2),r.uniforms.uLand.value=d.textures[0],s.uniforms.uHeight.value=d.textures[1]};for(let g=0;g<6;g++)e.push(...c.tiles(q,d,0,a+2,a+2,2.2,()=>{f(),q.uniforms.uFace.value=g})),e.push(...c.tiles(r,b.colour,g,a,a,.3,f),...c.tiles(s,b.slope,g,a,a,.08,f));e.push(c.shrinkCopies(b.colour),c.shrinkCopies(b.slope),{cost:.1,run:()=>{let a=this.mesh.material.uniforms;for(a.uSurf.value=b.colour.texture,a.uSlope.value=b.slope.texture,d.dispose();this.sets[0]!==b;)x(this.sets.shift());this.visible=!0}}),this.queue(e)};for(let a of(w(192),this.close={steps:[{material:q,to:"land",cost:3.4},{material:s,to:"data",cost:.7}],turn:this.mesh.quaternion,oval:1,begin:()=>s.uniforms.uSunAt.value.copy(this.mesh.material.uniforms.uSun.value)},this.companions))await a.prepare(a=>this.queue(a));"moon"===e&&"full"===d.name&&(await t(4096),this.maker.close.again(this)),this.gone||w(d.rocky)}subject(){return this.visible?this.close:null}clean(){this.trash.forEach(a=>a.dispose()),this.trash=[]}update({camera:a,dt:f,tall:g,near:h,time:i,flash:j,wave:k,tap:l,beat:m}){let n=d.f[this.id],o=this.mesh.material.uniforms;this.spin+=e.U.turn((0,c.U)(this.id).spinHours,f)*(0,t.E)(h),this.drift+=.004*f,this.mesh.quaternion.copy((0,t.N)(n.lat,n.lon,g?n.tall.roll:n.wide.roll)).multiply(new b.as().setFromAxisAngle(new b.cE(0,0,1),this.spin)),this.mesh.updateMatrixWorld(!0);let p=this.mesh.quaternion.clone().invert();if(o.uCam.value.copy(a.position).applyMatrix4(this.inverse.copy(this.mesh.matrixWorld).invert()),o.uSun.value.copy(this.sun).applyQuaternion(p),m!==this.beat&&(this.beat=m,(0,t.C)(this.spot,l&&l.clone().applyQuaternion(p),o.uCam.value,o.uSun.value)),o.uTime.value=i%3600,o.uFlash.value=j,o.uWave.value=k,o.uDrift.value.set(Math.cos(this.drift),Math.sin(this.drift)),this.companions.forEach(b=>b.update(a,j,g)),this.tail){let b=this.tail.material.uniforms;b.uCam.value.copy(a.position),b.uTime.value=i%3600,b.uFlash.value=j,b.uWave.value=k,this.tail.renderOrder=0>a.position.dot(this.sun)?1:-1}}dispose(){this.gone=!0,this.maker.queue.drop(this.jobs),this.clean(),this.sets.forEach(x),this.works.forEach(a=>a.dispose()),this.companions.forEach(a=>a.dispose()),[this.mesh,this.tail].forEach(a=>{a?.material.dispose(),a?.geometry.dispose()})}}function x(a){a.colour.dispose(),a.slope.dispose()}a.s(["Rocky",0,w],28043)},15136,a=>{a.v(a.r(10914).f("static/chunks/turbopack-worker-1hrsqshz0gfey.js",["static/chunks/3nbqym9jirjwf.js","static/chunks/turbopack-2096i0n840_mr.js","static/chunks/turbopack-2lihmh2pdnr2x.js"]))}]);