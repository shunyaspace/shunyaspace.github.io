(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,28043,a=>{"use strict";var b=a.i(63045),c=a.i(90072),d=a.i(54741),e=a.i(95599),f=a.i(53954),g=a.i(76740);let h=`
// craters with a name: latitude, longitude, radius in degrees, depth measured in their own radius
vec4 NAMED[12];
float named(vec3 p, int n, float rip, out float bed) {
  float h = 0.0; bed = 0.0;
  for (int i = 0; i < n + uZero; i++) {
    float R = NAMED[i].z * PI / 180.0, d = acos(clamp(dot(p, LL(NAMED[i].x, NAMED[i].y)), -1.0, 1.0)) / R;
    if (d > 2.4) continue;
    d *= 1.0 + 0.13 * rip; float dep = NAMED[i].w, b = d < 1.0 ? -dep * min(1.0 - d * d * d * d, 0.80) : 0.0;
    // steps in the wall, a rim, and a mountain in the middle
    if (d < 1.0) b += dep * 0.07 * sin(d * 36.0) * ss(0.70, 0.78, d) * ss(1.0, 0.92, d);
    b += dep * (0.30 * exp(-(d - 1.0) * (d - 1.0) * (d < 1.0 ? 70.0 : 8.0)) + 0.42 * exp(-d * d * 46.0) * (1.0 + 0.8 * rip)) * ss(2.4, 1.6, d);
    h += b * R; bed = max(bed, ss(0.98, 0.74, d));
  }
  return h;
}
// 1 on a thin line, 0 beside it; d is the distance and w the half width, both in radians. A line finer than a cell gets paler instead of dotted
float thin(float d, float w) { float v = max(w, FP * 0.9); return exp(-d * d / (v * v)) * min(1.0, w / v); }
// long cracks: the zero lines of a noise field, w is their half width in radians
float cracks(vec3 p, float f, float w) { float n = noise(p * f); return thin(n / (f * 1.15), w); }
// stones laid side by side: how far the nearest joint is, and a number for each stone
float stones(vec3 q, out vec3 own) {
  ivec3 I = ivec3(floor(q)); float a1 = 9.0, a2 = 9.0; own = vec3(0.0);
  for (int i = 0; i < 27 + uZero; i++) {
    ivec3 o = I + ivec3(i / 9 - 1, (i / 3) % 3 - 1, i % 3 - 1); uint s = hsh(o, 5u); vec3 d = q - vec3(o) - vec3(rnd(s), rnd(s), rnd(s)); float v = dot(d, d);
    if (v < a1) { a2 = a1; a1 = v; own = vec3(rnd(s), rnd(s), rnd(s)); } else if (v < a2) a2 = v;
  }
  return sqrt(a2) - sqrt(a1);
}
// distance in degrees from the shortest way over the ball between two places
float arc(vec3 p, float la0, float lo0, float la1, float lo1) {
  vec3 a = LL(la0, lo0), b = LL(la1, lo1), n = normalize(cross(a, b)); float side = min(dot(cross(n, a), p), dot(cross(b, n), p));
  return (side > 0.0 ? asin(min(abs(dot(p, n)), 1.0)) : acos(clamp(max(dot(p, a), dot(p, b)), -1.0, 1.0))) * 180.0 / PI;
}
// the same, and how far the place lies from the ends of the way (0 at an end, 1 well inside)
float way(vec3 p, vec4 v, out float inside) {
  vec3 a = LL(v.x, v.y), b = LL(v.z, v.w), n = normalize(cross(a, b)); float side = min(dot(cross(n, a), p), dot(cross(b, n), p)); inside = ss(-0.02, 0.16, side);
  return (side > 0.0 ? asin(min(abs(dot(p, n)), 1.0)) : acos(clamp(max(dot(p, a), dot(p, b)), -1.0, 1.0))) * 180.0 / PI;
}
// a valley with a flat floor: d from its middle and w half width in degrees; returns how deep, 0 to 1
float trench(float d, float w) { return ss(w * 1.25, w * 0.70, d); }
// craters of every size; k = how crowded the ground is, deep = how deep they are
float pits(vec3 p, float k, float deep, uint seed, inout float fr) {
  CROWD = 0.35 + 0.65 * k;
  PITS[0] = vec4(2.6, 0.55 * k, 0.34 * deep, 0.0); PITS[1] = vec4(4.4, 0.80 * k, 0.42 * deep, 0.0); PITS[2] = vec4(7.0, 0.92 * k, 0.56 * deep, 0.0); PITS[3] = vec4(11.0, 0.94 * k, 0.66 * deep, 1.0); PITS[4] = vec4(17.5, 0.96 * k, 0.74 * deep, 1.0);
  PITS[5] = vec4(28.0, 0.94 * k, 0.78 * deep, 1.0); PITS[6] = vec4(47.0, 0.90 * k, 0.82 * deep, 1.0); PITS[7] = vec4(85.0, 0.80 * k, 0.84 * deep, 1.0); PITS[8] = vec4(190.0, 0.70 * k, 0.80 * deep, 1.0);
  PITS[9] = vec4(440.0, 0.66 * k, 0.78 * deep, 0.7); PITS[10] = vec4(1050.0, 0.64 * k, 0.74 * deep, 0.6); PITS[11] = vec4(2500.0, 0.60 * k, 0.66 * deep, 0.0); PITS[12] = vec4(5900.0, 0.60 * k, 0.60 * deep, 0.0);
  return craters(p, 13, seed, fr);
}
const vec3 NO = vec3(0.0);
`,i=({named:a,lo:b,hi:c,deep:d,seed:e,before:f="",after:g="",rough:h=.004})=>`
void surface(vec3 p, out vec3 a, out float h) {
  ask(0, 6.0, 6.0, NO, 7.0, 0.60); ask(1, 1.9, 1.9, NO, 4.0, 0.50); ask(2, 26.0, 26.0, NO, 5.5, 0.60); ask(3, 17.0, 17.0, vec3(4.0), 7.5, 0.55); answer(p, 4);
  float n = GOT[0], n2 = GOT[1], n3 = GOT[2], n4 = GOT[3], la = latDeg(p), k = 1.0, fr = 0.0, bed = 0.0, own = 0.0; h = 0.0;
  a = mix(${b}, ${c}, ss(-0.30, 0.30, n2 + 0.6 * n)) * (1.0 + 0.16 * n + 0.16 * n3 + 0.10 * n4);
  ${f}
  ${a.map((a,b)=>`NAMED[${b}] = vec4(${a.map(a=>a.toFixed(3)).join(", ")});`).join(" ")}
  own = pits(p, k, ${d.toFixed(2)}, ${e}u, fr); float big = named(p, ${a.length}, n + 0.5 * n3, bed);
  h += own + big + n4 * ${h.toFixed(4)} * (0.35 + 0.65 * k);
  a *= 1.0 + 0.16 * cl(own * 600.0) - 0.07 * cl(-own * 300.0); a += a * 0.22 * cl(fr);
  ${g}
}
`,j=i({named:[[1.4,-111.8,20.1,.3],[-35.4,170,9.3,.26],[-29,-45,7,.24],[48,110,7.4,.26],[22,-20,6,.26],[-60,30,8,.24]],lo:"vec3(0.40, 0.395, 0.385)",hi:"vec3(0.50, 0.495, 0.485)",deep:1.12,seed:41,rough:.006}),k=i({named:[[20,60,4,.1],[42,20,5,.12],[55,-150,4,.12]],lo:"vec3(0.80, 0.83, 0.86)",hi:"vec3(0.88, 0.895, 0.905)",deep:.62,seed:47,rough:.0016,before:`
  // old cratered ground in the north and on two sides; young, folded ground elsewhere; the youngest around the south pole
  float south = ss(-50.0, -59.0, la + 7.0 * n), young = max(south, max(ss(0.30, 0.55, dot(p, LL(0.0, -95.0)) + 0.4 * n), ss(0.35, 0.6, dot(p, LL(0.0, 85.0)) + 0.4 * n))); k = 1.0 - 0.97 * young;
  vec3 w = p + 0.05 * vec3(n, n2, n3); float fold = ridged(w * vec3(15.0, 15.0, 44.0), 5, 0.52, 44.0) - 0.62; h += 0.0042 * young * (1.0 - 0.4 * south) * fold;
  // cracks in three sizes; blue, because fresh coarse ice swallows red light
  float c1 = cracks(w + 3.0, 3.1, 0.0032), c2 = cracks(w - 5.0, 7.0, 0.0018), c3 = cracks(p + 9.0, 17.0, 0.0010), blue = 0.75 * c1 + 0.45 * c2 + 0.30 * c3; h -= 0.0026 * c1 + 0.0014 * c2 + 0.0007 * c3;
  // the four "tiger stripes": 130 km long, 35 km apart
  float x = dot(p, LL(0.0, 60.0)), y = dot(p, LL(0.0, 150.0)), tiger = 0.0, bank = 0.0;
  if (la < -58.0) for (int i = 0; i < 4 + uZero; i++) {
    // they bend a little, get thinner towards their ends and fork there
    float k_ = float(i), t = y + 0.05 * float(i % 2), e = x - (k_ - 1.5) * 0.138 - 0.030 * noise(vec3(y * 6.0, k_ * 7.0, 2.0)) - 0.010 * noise(vec3(y * 26.0, k_ * 3.0, 5.0)) - 0.003 * noise(vec3(y * 90.0, k_ * 5.0, 1.0)) - 0.28 * t * t * (k_ - 1.5) * 0.4, on = ss(0.40, 0.10, abs(t));
    e = abs(abs(e) - 0.16 * max(abs(t) - 0.18, 0.0));
    tiger = max(tiger, on * thin(e, 0.0014 + 0.0026 * on)); bank = max(bank, on * exp(-e * e / 0.00040)); h += on * on * 0.0028 * exp(-(e - 0.010) * (e - 0.010) / 0.00002);
  }
  h -= 0.0046 * tiger; blue += 1.0 * tiger + 0.55 * bank; h += south * 0.0016 * (ridged(p * 70.0, 4, 0.5, 70.0) - 0.6);
  a = mix(a, vec3(0.40, 0.60, 0.69), 0.62 * cl(blue));`}),l=i({named:[[32.8,-128.9,24,.13],[-10.8,110.8,11.2,.2],[12,20,6,.22],[-45,-60,8,.2],[-30,60,6,.22]],lo:"vec3(0.56, 0.555, 0.54)",hi:"vec3(0.66, 0.655, 0.64)",deep:.9,seed:53,before:`
  // Ithaca Chasma: a canyon on the great circle around Odysseus, open for three quarters of the way
  float ring = asin(clamp(dot(p, LL(32.8, -128.9)), -1.0, 1.0)) * 180.0 / PI + 9.0 * n2 + 2.5 * n, on = ss(-0.80, -0.45, dot(p, LL(-20.0, -60.0)) + 0.2 * n); ring -= 4.0;
  float deepest = trench(abs(ring), 3.4) * on, step_ = trench(abs(ring + 3.2), 2.0) * on; h -= 0.0062 * deepest + 0.0030 * step_; k -= 0.75 * max(deepest, step_); a *= 1.0 + 0.10 * deepest;
  // a slightly darker belt on the side that flies ahead
  a *= 1.0 - 0.13 * g1(la + 6.0 * n, 13.0) * ss(0.0, 0.5, dot(p, LL(0.0, -90.0)));`}),m=a=>`
  // cliffs of clean ice, crowded on the side that looks back along the orbit
  float back = ss(-0.10, 0.55, dot(p, LL(5.0, 82.0)) + 0.35 * n2); vec3 w = p + 0.10 * vec3(n2, GOT[0], n3) + 0.03 * vec3(n3, n, n2);
  // they run side by side in two directions, for hundreds of kilometres: the noise is stretched along each of them
  const vec3 A = vec3(0.17, 0.51, 0.843), B = vec3(-0.40, 0.76, -0.51); vec3 q = w - 0.84 * dot(w, A) * A, r = w - 0.82 * dot(w, B) * B;
  float web = 0.8 * cracks(w + 2.0, 2.3, 0.0065) + 0.85 * cracks(q + 7.0, 5.0, 0.0044) + 0.65 * cracks(r - 3.0, 8.5, 0.0028) + 0.5 * cracks(q - 6.0, 17.0, 0.0019);
  a *= 1.0 - ${(.28*a).toFixed(3)} * back; a += vec3(0.40, 0.41, 0.42) * ${a.toFixed(2)} * back * cl(web) * (0.75 + 0.8 * n3); h -= 0.0036 * back * cl(web) * ${a.toFixed(2)};`,n=i({named:[[-57,-145,17.9,.14],[26,-47,8.9,.22],[-24,-19,6.3,.22],[25,60,5,.2],[2.8,-30,4.5,.24]],lo:"vec3(0.42, 0.415, 0.405)",hi:"vec3(0.54, 0.535, 0.525)",deep:.86,seed:59,before:m(1)}),o=i({named:[[34.2,-151.7,13.5,.14],[14,180,18,.1],[-14,-112,1.9,.3],[-30,-60,7,.18],[10,60,5,.2]],lo:"vec3(0.39, 0.38, 0.36)",hi:"vec3(0.58, 0.57, 0.55)",deep:1,seed:61,before:m(.55),after:"a += vec3(0.30, 0.305, 0.31) * cl(rays(p, vec4(-14.0, -112.0, 0.34, 5.0), n3)) + vec3(0.14) * cl(rays(p, vec4(24.0, -100.0, 0.16, 9.0), n3));"}),p=i({named:[[16.9,28.4,22.6,.07],[-40.5,95,19.7,.07],[-45.6,127,17.4,.08],[33.6,-82,16.5,.08],[40,160,8,.2],[-10,150,7,.2]],lo:"vec3(0.50, 0.49, 0.47)",hi:"vec3(0.62, 0.61, 0.59)",deep:1,seed:67,rough:.0055,before:`
  // dark dust from the far moon Phoebe covers the side that flies ahead; the poles stay bright
  float ahead = dot(p, LL(2.0, -90.0)), z = p.z * p.z, dark = ss(-0.04, 0.17, ahead - 0.62 * z + 0.20 * n + 0.10 * n2 + 0.10 * n3); 
  // the ridge along the equator, broken into single mountains
  float e = la + 0.9 * n2 + 0.5 * n, wall = exp(-e * e / 1.3) * ss(-0.35, 0.10, ahead) + 0.6 * exp(-(e - 2.6) * (e - 2.6) / 0.5) * ss(0.1, 0.4, ahead) * ss(-0.1, 0.3, n2); h += 0.0175 * wall * (0.75 + 1.1 * n4 + 0.8 * n3);`,after:`
  // old snow survives on some slopes; the change from white to black is sharp and spotted
  a = mix(a, vec3(0.050, 0.040, 0.031) * (1.0 + 0.45 * n + 0.35 * n3), cl(dark * (1.0 - 0.18 * cl(own * 500.0))));`}),q=i({named:[[-10,220,6,.24],[-32,330,4,.24],[-8,20,5,.24],[-46,200,6,.2]],lo:"vec3(0.24, 0.24, 0.238)",hi:"vec3(0.31, 0.31, 0.305)",deep:.92,seed:71,rough:.006,before:`
  // three "crowns": patches of ridges and grooves with corners. Arden, Elsinore, and Inverness with its white tick
  const vec4 CR[3] = vec4[3](vec4(-29.0, 74.0, 34.0, 0.35), vec4(-25.0, 257.0, 30.0, 1.1), vec4(-66.0, 326.0, 25.0, 0.2)); float in_ = 0.0;
  for (int i = 0; i < 3 + uZero; i++) {
    vec3 c = LL(CR[i].x, CR[i].y), t = normalize(cross(vec3(0.0, 0.0, 1.0), c)), b = cross(c, t); if (dot(p, c) < 0.2) continue;
    vec2 q = vec2(dot(p, t), dot(p, b)); float cs = cos(CR[i].w), sn = sin(CR[i].w); q = vec2(cs * q.x - sn * q.y, sn * q.x + cs * q.y); q += vec2(0.050 * n + 0.016 * n3, 0.050 * n2 - 0.014 * n3); q.y *= 1.15;
    vec2 e = abs(q); float R = sin(CR[i].z * PI / 180.0), box = pow(pow(e.x, 5.0) + pow(e.y, 5.0), 0.2), on = ss(R, R * 0.95, box), f = i == 1 ? 150.0 : 105.0, s = box * f;
    if (i == 2) s = (q.x > q.y ? q.x : q.y) * 120.0;
    s += 3.4 * n + 2.2 * n3 + 1.6 * sin(s * 0.13 + 2.0 * n2); // ridges come in uneven groups
    float g = sin(s) + 0.5 * sin(s * 2.3 + 1.0) * room(f * 0.4) + 0.60 * sin(s * 0.37); g *= room(f * 0.16) * (0.22 + 1.15 * ss(-0.30, 0.30, 0.8 * n4 + n + 0.6 * n3));
    h += on * (0.0052 * g - 0.010) - 0.012 * exp(-(box - R) * (box - R) / 0.0005) * step(0.0, dot(p, c)); a *= 1.0 + on * (0.20 * g - 0.10); in_ = max(in_, on);
    if (i == 2) a = mix(a, vec3(0.44), 0.8 * on * thin(min(abs(q.x - 0.10), abs(q.y - 0.10)), 0.028) * step(-0.10, min(q.x, q.y)));
  }
  k = 1.0 - 0.93 * in_;
  // faults that run far around the moon; the wall of one of them is the highest known cliff
  float f1 = dot(p, normalize(vec3(0.62, 0.58, 0.53))) + 0.10 + 0.05 * n2, f2 = dot(p, normalize(vec3(-0.45, 0.80, 0.38))) - 0.05 + 0.05 * n, f3 = dot(p, normalize(vec3(0.75, -0.55, 0.36))) + 0.18 + 0.04 * n;
  h -= (1.0 - 0.7 * in_) * (0.017 * ss(-0.050, -0.026, f1 + 0.03 * n3) * ss(0.070, 0.0, f1) * ss(-0.3, 0.1, n + 0.5 * p.x) + 0.012 * ss(-0.03, -0.014, f2 + 0.02 * n3) * ss(0.05, 0.0, f2) + 0.014 * ss(-0.04, -0.018, f3 + 0.02 * n3) * ss(0.05, 0.0, f3));`}),r=(a,b,c)=>`
  float cut = 0.0; { const vec4 V[${a.length}] = vec4[${a.length}](${a.map(a=>`vec4(${a.slice(0,4).map(a=>a.toFixed(1)).join(",")})`).join(",")}); const float VW[${a.length}] = float[${a.length}](${a.map(a=>a[4].toFixed(2)).join(",")});
  // no two places of a valley are equally wide; a terrace runs along its walls, and small cracks beside it
  vec3 w = normalize(p + 0.060 * vec3(n2, n, noise(p * 2.7 + 4.0)) + 0.014 * vec3(n4, n3, n)); float wide = 0.62 + 0.85 * ss(-0.35, 0.40, noise(p * 3.3 + 8.0) + 0.5 * n3);
  for (int i = 0; i < ${a.length} + uZero; i++) { float mid, d = way(w, V[i], mid) * (1.0 + 0.22 * n3 + 0.16 * n4), W = VW[i] * wide * (0.35 + 0.65 * mid); cut = max(cut, (0.35 + 0.65 * mid) * (0.62 * trench(d, W) + 0.38 * trench(d, W * 0.58))); cut = max(cut, 0.22 * mid * exp(-pow((d - W * 2.3 - 0.8 * n4) / 0.32, 2.0)) * ss(-0.1, 0.2, n)); } }
  h -= ${b.toFixed(4)} * cut; k -= 0.80 * cut; a *= 1.0 + ${c.toFixed(2)} * cut;`,s=i({named:[[-68.7,279.7,3.9,.24],[-22,340,4,.2],[-38,30,4.5,.22]],lo:"vec3(0.33, 0.325, 0.315)",hi:"vec3(0.42, 0.415, 0.405)",deep:.8,seed:73,before:r([[-10,-80,-20,-20,2.8],[-20,-20,-36,35,3],[-36,35,-33,85,2.4],[-44,-62,-52,10,2.1],[-52,10,-66,70,1.7],[6,-42,2,25,2.3],[2,25,-10,78,2.5],[25,-62,31,10,1.9],[31,10,22,62,1.7],[-20,-20,4,-11,1.5],[-37,30,-8,62,1.7],[-50,-2,-34,20,1.4]],.0092,.12)}),t=i({named:[[-7.9,-86.4,6.4,.2],[-4.7,-48.4,9.6,.18],[-37,-20,7,.18],[-28,40,10,.14],[30,-100,9,.16],[-55,-110,8,.16],[-23,-120,5,.2]],lo:"vec3(0.155, 0.155, 0.158)",hi:"vec3(0.195, 0.195, 0.198)",deep:.92,seed:79,after:"float d = acos(clamp(dot(p, LL(-7.9, -86.4)), -1.0, 1.0)) * 180.0 / PI / 6.4; a = mix(a, vec3(0.44, 0.44, 0.43), 0.9 * exp(-(d - 0.66) * (d - 0.66) * 60.0) * ss(-0.10, 0.20, n3 + 0.6 * n4 + 0.12)); a = mix(a, vec3(0.36), 0.8 * exp(-pow(acos(clamp(dot(p, LL(-4.7, -48.4)), -1.0, 1.0)) * 40.0, 2.0)));"}),u=i({named:[[-15.8,-72.9,11.8,.14],[-12,-45,4.9,.2],[-50,10,7,.16],[-30,-100,6,.18],[20,-20,6,.18]],lo:"vec3(0.25, 0.24, 0.232)",hi:"vec3(0.33, 0.318, 0.306)",deep:.82,seed:83,before:r([[-2,-80,-20,-25,1.7],[-20,-25,-50,15,1.6],[6,-62,-12,-30,1.1],[-34,-80,-24,-46,1.2],[-20,-25,-14,10,1],[20,-100,6,-62,1.4]],.0066,.16)}),v=i({named:[[-46.1,44.4,7.7,.18],[-66,42.9,4.3,.2],[-22.1,19,4.7,.2],[-27,-55,8,.16],[-10,60,9,.14],[-60,-30,7,.16],[5,0,10,.12]],lo:"vec3(0.205, 0.188, 0.176)",hi:"vec3(0.275, 0.252, 0.235)",deep:.9,seed:89,after:"a = mix(a, vec3(0.060, 0.048, 0.042), 0.85 * bed * ss(-0.10, 0.25, n3 + 0.6 * n + 0.10)); a += vec3(0.05) * cl(fr);"}),w=i({named:[[58,38,11.3,.12],[30,-20,5,.2],[-10,45,4,.2],[18,60,5,.2],[-22,-5,3.4,.2]],lo:"vec3(0.34, 0.325, 0.31)",hi:"vec3(0.44, 0.42, 0.40)",deep:.8,seed:97,rough:.006,before:r([[8,-70,16,-30,2.6],[16,-30,6,10,3],[6,10,14,50,2.6],[14,50,4,90,2.4],[24,-10,40,25,1.8],[30,40,52,75,1.8]],.015,.08)+`
  // a smooth plain in the south, where water ice once flowed out and froze
  float plain = ss(6.0, -6.0, la + 10.0 * n2); k *= 1.0 - 0.62 * plain; h += 0.004 * (1.0 - plain) * (ridged(p * 11.0, 4, 0.5, 11.0) - 0.6);`,after:"a = mix(a, vec3(0.150, 0.088, 0.062) * (1.0 + 0.3 * n), 0.86 * ss(50.0, 76.0, la + 16.0 * n2 + 6.0 * n3));"}),x=a=>`
void surface(vec3 p, out vec3 a, out float h) {
  ask(0, 5.0, 5.0, NO, 7.0, 0.60); ask(1, 1.8, 1.8, NO, 4.0, 0.50); ask(2, 26.0, 26.0, NO, 6.5, 0.60); ask(3, 60.0, 60.0, vec3(4.0), 6.5, 0.55); answer(p, 4);
  float n = GOT[0], n2 = GOT[1], n3 = GOT[2], n4 = GOT[3], fr = 0.0, own = 0.0; h = 0.0; CROWD = 0.5;
  // lower than the ground around it? pits collect dust
  float hollow = clamp((textureLod(uForm, p, 4.5).a - textureLod(uForm, p, 0.5).a) * 26.0, -1.0, 1.0);
  ${a}
}
`,y=(a,b)=>`PITS[0] = vec4(34.0, ${(.55*a).toFixed(2)}, ${(.6*b).toFixed(2)}, 1.0); PITS[1] = vec4(58.0, ${(.62*a).toFixed(2)}, ${(.7*b).toFixed(2)}, 1.0); PITS[2] = vec4(110.0, ${(.66*a).toFixed(2)}, ${(.76*b).toFixed(2)}, 1.0); PITS[3] = vec4(230.0, ${(.66*a).toFixed(2)}, ${(.76*b).toFixed(2)}, 1.0); PITS[4] = vec4(520.0, ${(.64*a).toFixed(2)}, ${(.74*b).toFixed(2)}, 0.7); PITS[5] = vec4(1200.0, ${(.62*a).toFixed(2)}, ${(.7*b).toFixed(2)}, 0.0); PITS[6] = vec4(2800.0, ${(.6*a).toFixed(2)}, ${(.64*b).toFixed(2)}, 0.0);`,z={io:`
// volcanoes: latitude, longitude, half width of the dark lake, radius of the ring its fountain has painted, all in degrees
const vec4 VO[17] = vec4[17](vec4(13., 51., 3.2, 0.), vec4(-18.7, 104.7, 0.9, 19.), vec4(-1.5, -153.9, 0.9, 4.6), vec4(62., -123.5, 1.9, 9.), vec4(24.5, -114.7, 1.2, 4.), vec4(-8.7, 35., 1.1, 6.), vec4(-27., 152.5, 1.0, 6.5), vec4(-20., -160., 1.2, 5.), vec4(38., -74.5, 1.6, 0.),
  vec4(-12., 118., 1.8, 7.), vec4(45., 24., 1.4, 10.), vec4(-39.5, 88., 1.6, 5.), vec4(-44., -55., 1.0, 5.), vec4(22., -177., 0.8, 3.), vec4(17.7, -173., 0.8, 4.), vec4(39., -134., 0.9, 5.), vec4(29.8, 154., 1.3, 0.));
void surface(vec3 p, out vec3 a, out float h) {
  ask(0, 4.0, 4.0, NO, 7.0, 0.60); ask(1, 1.7, 1.7, NO, 4.0, 0.52); ask(2, 21.0, 21.0, NO, 6.5, 0.58); ask(3, 11.0, 11.0, vec3(5.0), 6.0, 0.56); ask(4, 60.0, 60.0, NO, 5.5, 0.55); answer(p, 5);
  float n = GOT[0], n2 = GOT[1], n3 = GOT[2], n4 = GOT[3], n5 = GOT[4], la = latDeg(p), lava = 0.0, flow = 0.0; h = 0.0;
  // sulphur in all its colours: yellow plains, white frost near the equator, brown towards the poles
  a = mix(C(212., 188., 112.), C(236., 222., 158.), ss(-0.28, 0.28, n + 0.4 * n3)); a = mix(a, C(240., 236., 214.), 0.75 * ss(0.02, 0.34, n2 + 0.45 * n4 + 0.30 * g1(la, 24.0) - 0.10)); a = mix(a, C(186., 178., 96.), 0.45 * ss(0.10, 0.36, n4 - 0.3 * n)); a = mix(a, C(166., 112., 66.), 0.80 * ss(44.0, 72.0, abs(la) + 26.0 * n2 + 10.0 * n));
  a = mix(a, C(206., 128., 62.), 0.45 * ss(0.14, 0.40, n + 0.5 * n3 - 0.6 * n2)); a *= 1.0 + 0.12 * n3 + 0.10 * n5;
  for (int i = 0; i < 17 + uZero; i++) {
    vec3 c = LL(VO[i].x, VO[i].y); float d = acos(clamp(dot(p, c), -1.0, 1.0)) * 180.0 / PI; if (d > 30.0) continue;
    float e = d / VO[i].z * (1.0 + 0.30 * n3 + 0.35 * n4), r = VO[i].w;
    // Loki is a horseshoe: a lake with an island in it
    float in_ = ss(1.05, 0.90, e); if (i == 0) in_ *= ss(0.46, 0.58, length(p - LL(13.8, 51.4)) * 57.3 / 3.2 + 0.1 * n4);
    lava = max(lava, in_); h -= 0.0016 * ss(1.15, 0.95, e); flow = max(flow, ss(0.10, 0.34, n4 + 0.5 * n3 + 0.55 - d / (VO[i].z * 6.5 + 1.0)) * 0.9);
    if (r > 0.0) { float x = (d + 0.10 * r * (n + n3) - r) / (r * 0.22); vec3 dye = i == 1 || i == 10 || i == 3 ? C(196., 74., 34.) : i == 9 ? C(92., 74., 60.) : C(244., 236., 206.); a = mix(a, dye, (i == 1 ? 0.78 : 0.62) * exp(-x * x) * ss(-0.5, 0.2, n4 + 0.2) + 0.25 * ss(r, r * 0.3, d) * (i == 1 ? 1.0 : 0.4)); }
  }
  // many smaller ones without a name here
  vec3 own; float edge = stones(p * 6.5 + 0.35 * vec3(n, n4, n2), own); { ivec3 I = ivec3(floor(p * 9.0)); for (int i = 0; i < 27 + uZero; i++) { ivec3 o = I + ivec3(i / 9 - 1, (i / 3) % 3 - 1, i % 3 - 1); uint s = hsh(o, 23u); if (rnd(s) > 0.34) continue; vec3 c = vec3(o) + vec3(rnd(s), rnd(s), rnd(s)); float r = 0.05 + 0.20 * rnd(s) * rnd(s), d = length(p * 9.0 - c) / r * (1.0 + 0.4 * n3 + 0.3 * n5); lava = max(lava, ss(1.05, 0.85, d)); h -= 0.0010 * ss(1.15, 0.95, d); flow = max(flow, 0.55 * ss(0.1, 0.4, n3 + 0.62 - 0.20 * d)); } }
  a = mix(a, C(96., 70., 44.), 0.55 * flow); a = mix(a, C(26., 18., 16.), 0.93 * lava);
  // steep single mountains, higher than Everest, and low cliffs between the plains
  float block = ss(0.20, 0.30, noise(p * 5.3 + 11.0) + 0.10 * n4) * ss(0.0, 0.25, noise(p * 2.0 + 4.0) + 0.05); h += block * (0.0052 + 0.0050 * (ridged(p * 19.0, 5, 0.5, 19.0) - 0.6)); a = mix(a, a * vec3(0.92, 0.80, 0.66), 0.5 * block);
  h += 0.0009 * ss(0.05, 0.09, n4 + 0.3 * n) + 0.0007 * ss(0.06, 0.0, edge) + 0.00065 * n3 + 0.00035 * n5;
  a = max(a, 0.0);
}
`,europa:`
void surface(vec3 p, out vec3 a, out float h) {
  ask(0, 3.0, 3.0, NO, 7.0, 0.60); ask(1, 1.6, 1.6, NO, 4.0, 0.52); ask(2, 24.0, 24.0, NO, 6.5, 0.60); ask(3, 9.0, 9.0, vec3(5.0), 6.0, 0.58); ask(4, 90.0, 90.0, NO, 5.5, 0.55); answer(p, 5);
  float n = GOT[0], n2 = GOT[1], n3 = GOT[2], n4 = GOT[3], n5 = GOT[4], brown = 0.0, fr = 0.0, back = ss(-0.25, 0.75, dot(p, LL(0.0, 90.0))); h = 0.0;
  a = mix(C(206., 196., 180.), C(236., 233., 226.), ss(-0.26, 0.24, n + 0.4 * n3 + 0.25 * n2)); a = mix(a, C(190., 160., 128.), 0.42 * back * ss(-0.20, 0.35, n4 + 0.5 * n));
  // long cracks: opened and closed by the tides, stained brown with salt from the ocean below. Each is a pair of ridges with a groove between
  vec3 w = p + 0.055 * vec3(n2, n, n2 - n) + 0.0035 * vec3(n3, n4, n5); uint s = 91u;
  for (int i = 0; i < 46 + uZero; i++) {
    vec3 N = normalize(vec3(rnd(s) - 0.5, rnd(s) - 0.5, rnd(s) - 0.5)), W = normalize(vec3(rnd(s) - 0.5, rnd(s) - 0.5, rnd(s) - 0.5)); float off = (rnd(s) - 0.5) * 1.1, u = rnd(s), wide = 0.0022 + 0.0100 * u * u * u, dye = 0.35 + 0.65 * rnd(s), on = ss(-0.15, 0.30, dot(p, W) + 0.15 * n);
    if (on <= 0.0) continue;
    float d = (dot(w, N) - off) / sqrt(1.0 - off * off * 0.8), q = d / wide; if (abs(q) > 5.0) continue;
    brown = max(brown, on * dye * thin(d, wide * 1.15) * (0.85 + 0.5 * n3)); float ed = abs(q) - 0.55; h += on * 0.12 * wide * (exp(-ed * ed * 16.0) - 0.8 * exp(-q * q * 14.0));
    a = mix(a, vec3(0.86, 0.85, 0.83), on * 0.40 * exp(-q * q * 14.0) * min(1.0, wide * 0.5 / FP));
  }
  float hair = 0.55 * cracks(w + 4.0, 9.0, 0.0011) + 0.45 * cracks(w - 8.0, 16.0, 0.0008) + 0.35 * cracks(p + 3.0, 34.0, 0.0005) + 0.3 * cracks(p - 5.0, 70.0, 0.00028); brown = max(brown, 0.55 * hair); h += 0.00022 * hair;
  // broken ground: rafts of ice that drifted and froze again
  float chaos = ss(0.22, 0.42, max(max(blob(p, 9.0, 87.0, 9.0, 8.0), blob(p, -47.0, -172.0, 7.0, 8.0)), blob(p, 0.0, 130.0, 14.0, 12.0)) + 0.40 * n4 + 0.35 * ss(0.10, 0.30, noise(p * 4.0 + 8.0)) - 0.05); vec3 own; float joint = stones(p * 62.0 + 0.8 * vec3(n3, n5, n4), own) ;
  h += chaos * (0.0010 * (own.x - 0.6) * ss(0.0, 0.10, joint) + 0.0008 * n5); brown = max(brown, chaos * (0.50 + 0.6 * ss(0.12, 0.0, joint) + 0.4 * n3));
  a = mix(a, mix(C(150., 96., 66.), C(176., 128., 92.), ss(-0.3, 0.3, n4)), 0.82 * cl(brown)); a *= 1.0 + 0.07 * n5 + 0.07 * n3;
  // few craters, because the ice is young; Pwyll is the brightest
  PITS[0] = vec4(9.0, 0.03, 0.30, 0.0); PITS[1] = vec4(30.0, 0.05, 0.40, 1.0); PITS[2] = vec4(120.0, 0.06, 0.5, 1.0); PITS[3] = vec4(520.0, 0.10, 0.6, 0.0); PITS[4] = vec4(2100.0, 0.14, 0.6, 0.0); h += craters(p, 5, 7u, fr) * 0.8;
  float bed; NAMED[0] = vec4(-25.2, 88.6, 0.65, 0.22); h += named(p, 1, n3, bed); a = mix(a, vec3(0.88, 0.88, 0.87), 0.62 * cl(rays(p, vec4(-25.2, 88.6, 0.20, 3.0), n3)) + 0.25 * cl(fr)); a = mix(a, C(140., 100., 76.), 0.5 * bed);
}
`,ganymede:`
void surface(vec3 p, out vec3 a, out float h) {
  ask(0, 4.0, 4.0, NO, 7.0, 0.60); ask(1, 1.7, 1.7, NO, 4.0, 0.52); ask(2, 26.0, 26.0, NO, 6.5, 0.60); ask(3, 10.0, 10.0, vec3(5.0), 6.0, 0.58); ask(4, 80.0, 80.0, NO, 5.5, 0.55); answer(p, 5);
  float n = GOT[0], n2 = GOT[1], n3 = GOT[2], n4 = GOT[3], n5 = GOT[4], la = latDeg(p), fr = 0.0; h = 0.0;
  // old dark plates, the largest is Galileo Regio, cut apart by bright bands
  vec3 w = normalize(p + 0.05 * vec3(n, n4, n2)); const vec4 DK[8] = vec4[8](vec4(36., -143., 24., 29.), vec4(38., -30., 11., 17.), vec4(5., 165., 24., 17.), vec4(-18., 0., 17., 22.), vec4(-12., 112., 18., 14.), vec4(-34., -128., 12., 14.), vec4(32., 80., 15., 19.), vec4(-40., 60., 10., 18.));
  float dark = 0.0; for (int i = 0; i < 8 + uZero; i++) dark = max(dark, blob(w, DK[i].x, DK[i].y, DK[i].z, DK[i].w)); dark = ss(0.33, 0.46, dark + 0.10 * n4 + 0.09 * n3 + 0.05 * n5);
  float band = 0.0; for (int i = 0; i < 3 + uZero; i++) { float f = i == 0 ? 2.1 : i == 1 ? 3.4 : 5.2; band = max(band, ss(1.0, 0.75, abs(noise(w * f + float(i) * 9.0)) / f / (i == 0 ? 0.042 : i == 1 ? 0.022 : 0.012) + 0.25 * n3)); } dark *= 1.0 - 0.88 * band;
  // the bright ground is ploughed: every patch has its own direction
  vec3 own; float joint = stones(w * 4.6 + 0.35 * vec3(n4, n, n2), own); vec3 dir = normalize(own - 0.5); float f1 = 120.0 + 90.0 * own.y, s = dot(p, dir) * f1 + 1.6 * n4, g = 0.0;
  g += 0.60 * sin(s) * room(f1 * 0.17) + 0.40 * sin(s * 2.37 + 1.0) * room(f1 * 0.40) + 0.32 * sin(s * 5.1 + 2.0) * room(f1 * 0.86) + 0.22 * sin(s * 11.7) * room(f1 * 2.0); float ploughed = (1.0 - dark) * (0.55 + 0.45 * own.z);
  h += 0.00115 * g * ploughed - 0.0011 * (1.0 - dark) - 0.0012 * ss(0.05, 0.0, joint) * (1.0 - dark);
  // furrows in the dark ground: arcs around an old, vanished impact
  float arc = acos(clamp(dot(p, LL(-10.0, 175.0)), -1.0, 1.0)) * 46.0 + 1.4 * n4; h -= 0.0016 * dark * pow(max(cos(arc), 0.0), 8.0) * ss(-0.2, 0.2, n);
  float k = 0.42 + 0.45 * dark; float o = pits(p, k, 0.60, 101u, fr); h += o + 0.0010 * n3 + 0.0005 * n5 + 0.0012 * dark * n4;
  a = mix(mix(C(150., 138., 122.), C(186., 178., 166.), ss(-0.30, 0.30, n + 0.3 * n3)), mix(C(84., 72., 60.), C(112., 98., 84.), ss(-0.3, 0.3, n)), dark * (0.80 + 0.35 * ss(-0.3, 0.3, n3 + 0.5 * n4))); a *= 1.0 + 0.16 * g * ploughed + 0.14 * n3 + 0.10 * n5;
  // frost at the poles, and white splashes of clean ice around young craters
  a = mix(a, C(206., 206., 206.), 0.45 * ss(42.0, 66.0, abs(la) + 14.0 * n));
  const vec4 RA[7] = vec4[7](vec4(-38., -166., .34, 3.), vec4(11., -27.3, .26, 7.), vec4(-32., -64., .22, 5.), vec4(-16., 130., .20, 11.), vec4(43., 150., .22, 4.), vec4(-12., -121., .20, 8.), vec4(20., -178., .16, 6.)); float r = 0.0; for (int i = 0; i < 7 + uZero; i++) r += rays(p, RA[i], n3) * (i < 3 ? 0.9 : 0.7);
  a = mix(a, C(232., 232., 230.), 0.80 * cl(r) + 0.42 * cl(fr)); a *= 1.0 + 0.18 * cl(o * 700.0);
}
`,callisto:`
void surface(vec3 p, out vec3 a, out float h) {
  ask(0, 5.0, 5.0, NO, 7.0, 0.60); ask(1, 1.8, 1.8, NO, 4.0, 0.52); ask(2, 26.0, 26.0, NO, 6.5, 0.60); ask(3, 14.0, 14.0, vec3(5.0), 7.5, 0.56); answer(p, 4);
  float n = GOT[0], n2 = GOT[1], n3 = GOT[2], n4 = GOT[3], fr = 0.0, bed; h = 0.0;
  a = mix(C(74., 62., 52.), C(108., 92., 78.), ss(-0.30, 0.30, n2 + 0.6 * n)) * (1.0 + 0.24 * n3 + 0.12 * n4);
  // Valhalla and Asgard: bright middle, and rings like frozen waves, up to 1,900 km out
  float shine = 0.0; for (int i = 0; i < 2 + uZero; i++) {
    vec4 V = i == 0 ? vec4(14.7, -56.0, 7.5, 44.0) : vec4(32.2, -139.9, 3.5, 19.0); float d = acos(clamp(dot(p, LL(V.x, V.y)), -1.0, 1.0)) * 180.0 / PI * (1.0 + 0.10 * n2 + 0.09 * n + 0.03 * n3), x = d / V.w; if (x > 1.2) continue;
    float s = d * (i == 0 ? 2.15 : 3.0) - 0.010 * d * d, wave_ = cos(s * PI), on = ss(1.05, 0.30, x) * ss(0.12, 0.30, x) * (0.18 + 0.82 * ss(-0.12, 0.22, n4 + 0.6 * n2)); h += on * 0.0018 * (ss(-0.5, 0.95, wave_) - 0.4) * (0.8 + n); shine = max(shine, max(ss(V.z * 1.35, V.z * 0.35, d * (1.0 + 0.5 * n3 + 0.3 * n4)) * (0.72 + 0.5 * n3), on * 0.34 * ss(0.35, 0.95, wave_) * (0.7 + 1.2 * n4)));
  }
  float k = 1.0 - 0.45 * ss(0.5, 0.9, shine), o = pits(p, k, 0.66, 107u, fr); NAMED[0] = vec4(-30.0, -100.0, 3.0, 0.12); NAMED[1] = vec4(41.8, -36.0, 2.2, 0.14); NAMED[2] = vec4(0.4, -99.6, 2.6, 0.12); h += o + named(p, 3, n3, bed) + 0.0016 * n4;
  a = mix(a, C(190., 180., 166.), 0.72 * cl(shine));
  // clean ice shows on rims and around the younger craters: from far away the whole moon seems to sparkle
  float rim = cl(o * 620.0); a = mix(a, C(206., 200., 190.), 0.50 * rim * ss(-0.15, 0.25, n4 + 0.05)); a = mix(a, C(226., 224., 218.), 0.66 * cl(fr * 1.25));
  const vec4 RA[5] = vec4[5](vec4(-30., -100., .20, 3.), vec4(-9., -34., .16, 6.), vec4(-43., -20., .22, 9.), vec4(56., -25., .24, 5.), vec4(-2., 30., .18, 8.)); float r = 0.0; for (int i = 0; i < 5 + uZero; i++) r += rays(p, RA[i], n3) * 0.8; a = mix(a, C(214., 210., 202.), 0.62 * cl(r));
}
`,mimas:j,enceladus:k,tethys:l,dione:n,rhea:o,titan:`
void surface(vec3 p, out vec3 a, out float h) {
  ask(0, 4.0, 4.0, NO, 7.0, 0.58); ask(1, 1.6, 1.6, NO, 4.0, 0.52); ask(2, 18.0, 18.0, NO, 6.5, 0.58); answer(p, 3); float n = GOT[0], n2 = GOT[1], n3 = GOT[2], la = latDeg(p); vec3 w = normalize(p + 0.06 * vec3(n, n2, n3));
  // seen as Cassini's infrared eye saw it through the haze: bright Xanadu, dark seas of dunes along the equator, lakes in the far north
  float dark = 0.0; const vec4 DU[7] = vec4[7](vec4(-9., -165., 13., 22.), vec4(-6., 108., 13., 24.), vec4(-6., 38., 10., 14.), vec4(6., 14., 9., 18.), vec4(-14., 12., 8., 20.), vec4(4., -50., 9., 16.), vec4(-20., 70., 7., 12.)); for (int i = 0; i < 7 + uZero; i++) dark = max(dark, blob(w, DU[i].x, DU[i].y, DU[i].z, DU[i].w)); dark = ss(0.34, 0.50, dark + 0.25 * n);
  float bright = ss(0.30, 0.55, blob(w, -10., -100., 15., 27.) + 0.2 * n), lake = ss(0.40, 0.46, max(max(blob(w, 68., 50., 7., 9.), blob(w, 79., 112., 4., 6.)), max(blob(w, 85., 30., 3., 4.), blob(w, -72., 175., 3., 6.))) + 0.12 * n3) + ss(0.30, 0.34, noise(p * 22.0)) * ss(66.0, 74.0, abs(la));
  a = mix(C(196., 140., 66.), C(214., 160., 84.), ss(-0.3, 0.3, n2 + 0.4 * n)); a = mix(a, C(146., 96., 40.), 0.70 * dark); a = mix(a, C(238., 190., 112.), 0.65 * bright); a = mix(a, C(70., 50., 30.), 0.8 * cl(lake)); a *= 1.0 + 0.14 * n3;
  h = 0.0012 * (1.0 - cl(lake)) * n3 + 0.0010 * ridged(p * 12.0, 4, 0.5, 12.0) * bright + 0.00016 * dark * sin((p.z + 0.02 * n) * 900.0) * room(150.0);
}
`,iapetus:p,miranda:q,ariel:s,umbriel:t,titania:u,oberon:v,triton:`
void surface(vec3 p, out vec3 a, out float h) {
  ask(0, 4.0, 4.0, NO, 7.0, 0.60); ask(1, 1.8, 1.8, NO, 4.0, 0.52); ask(2, 24.0, 24.0, NO, 6.5, 0.60); ask(3, 10.0, 10.0, vec3(5.0), 6.0, 0.58); ask(4, 85.0, 85.0, NO, 5.5, 0.55); answer(p, 5);
  float n = GOT[0], n2 = GOT[1], n3 = GOT[2], n4 = GOT[3], n5 = GOT[4], la = latDeg(p), lo = lonDeg(p), fr = 0.0; h = 0.0;
  // the south is covered with pink nitrogen frost, with a ragged edge and a bluish rim
  float edge = la + 26.0 * n2 + 16.0 * n4 + 5.0 * n3 + 6.0, cap = ss(4.0, -3.0, edge), rim = exp(-(edge - 5.0) * (edge - 5.0) / 40.0);
  // melon skin: dimples about 35 km wide, pressed shoulder to shoulder
  float melon = ss(-0.10, 0.30, dot(p, LL(18.0, 35.0)) + 0.5 * n - 0.35) * (1.0 - cap); vec3 own; float j = stones(p * 33.0 + 0.9 * vec3(n4, n3, n) , own);
  h += melon * (-0.0030 * ss(0.0, 0.42, j) + 0.0014 * exp(-(j - 0.03) * (j - 0.03) * 400.0) + 0.0008 * n5);
  // long double ridges that cross each other
  uint s = 17u; vec3 w = p + 0.05 * vec3(n2, n, n2 + n); for (int i = 0; i < 11 + uZero; i++) { vec3 N = normalize(vec3(rnd(s) - 0.5, rnd(s) - 0.5, (rnd(s) - 0.5) * 0.5)); float off = (rnd(s) - 0.5) * 0.8, d = abs(dot(w, N) - off), q = d / 0.0065; if (q < 5.0) h += (1.0 - cap) * 0.0012 * (exp(-(q - 1.0) * (q - 1.0) * 5.0) - 0.7 * exp(-q * q * 5.0)); }
  // smooth frozen lakes in the east
  float lake = ss(0.30, 0.36, noise(p * 6.0 + 3.0) + 0.10 * n4) * (1.0 - cap) * (1.0 - melon); h -= 0.0016 * lake;
  a = mix(C(176., 160., 146.), C(212., 200., 184.), ss(-0.28, 0.28, n + 0.4 * n3)); a = mix(a, C(186., 178., 160.), 0.5 * melon); a = mix(a, C(214., 210., 200.), 0.6 * lake);
  a = mix(a, C(214., 226., 230.), 0.75 * rim * (1.0 - cap)); a = mix(a, mix(C(226., 198., 184.), C(244., 226., 214.), ss(-0.30, 0.25, n4 + 0.5 * n)), 0.92 * cap);
  // dark dust blown out by fountains of nitrogen; the wind carries it to the north-east
  uint t = 29u; float soot = 0.0; for (int i = 0; i < 64 + uZero; i++) {
    float A = -8.0 - 48.0 * rnd(t), O = rnd(t) * 360.0, L = 2.0 + 8.0 * rnd(t) * rnd(t), str = 0.4 + 0.6 * rnd(t); vec3 c = LL(A, O); if (dot(p, c) < 0.93) continue;
    vec3 e = normalize(cross(vec3(0.0, 0.0, 1.0), c)), u = cross(c, e), v = normalize(e * 0.80 + u * 0.60), b = cross(c, v); float x = dot(p, v) * 57.3, y = dot(p, b) * 57.3 + 0.5 * n3 + 0.5 * n4, wide = 0.22 + 0.20 * max(x, 0.0); 
    soot = max(soot, str * exp(-y * y / (wide * wide)) * ss(-0.25, 0.10, x) * exp(-max(x, 0.0) / L * 1.8));
  }
  a = mix(a, C(104., 90., 84.), 0.70 * soot * cap); a *= 1.0 + 0.09 * n3 + 0.10 * n5;
  PITS[0] = vec4(20.0, 0.05, 0.4, 0.0); PITS[1] = vec4(60.0, 0.10, 0.5, 0.0); PITS[2] = vec4(200.0, 0.14, 0.6, 0.0); PITS[3] = vec4(800.0, 0.18, 0.6, 0.0); PITS[4] = vec4(3000.0, 0.2, 0.6, 0.0); h += craters(p, 5, 9u, fr) + 0.0008 * n3 + 0.0005 * n5 + cap * 0.0010 * n4;
}
`,charon:w,ceres:`
void surface(vec3 p, out vec3 a, out float h) {
  ask(0, 6.0, 6.0, NO, 7.0, 0.60); ask(1, 2.0, 2.0, NO, 4.0, 0.50); ask(2, 26.0, 26.0, NO, 6.5, 0.60); ask(3, 17.0, 17.0, vec3(4.0), 7.5, 0.55); answer(p, 4);
  float n = GOT[0], n2 = GOT[1], n3 = GOT[2], n4 = GOT[3], fr = 0.0, bed; h = 0.0;
  a = mix(vec3(0.074, 0.073, 0.073), vec3(0.104, 0.102, 0.100), ss(-0.30, 0.30, n2 + 0.6 * n)) * (1.0 + 0.20 * n + 0.18 * n3 + 0.10 * n4);
  NAMED[0] = vec4(19.8, -120.7, 5.6, 0.20); NAMED[1] = vec4(-10.8, 123.9, 17.2, 0.06); NAMED[2] = vec4(-45.7, -111.4, 10.4, 0.12); NAMED[3] = vec4(-42.3, -66.4, 15.9, 0.08); NAMED[4] = vec4(24.3, 138.2, 7.7, 0.14); NAMED[5] = vec4(5.8, 10.8, 2.1, 0.24); NAMED[6] = vec4(35.0, -100.0, 8.0, 0.12); NAMED[7] = vec4(-30.0, -150.0, 7.0, 0.14); NAMED[8] = vec4(48.0, -140.0, 6.0, 0.16);
  float o = pits(p, 0.90, 0.74, 113u, fr), big = named(p, 9, n + 0.5 * n3, bed); h += o + big + 0.0040 * n4;
  // Ahuna Mons, a lone mountain of frozen salty mud, 4 km high
  float m = acos(clamp(dot(p, LL(-10.5, -43.8)), -1.0, 1.0)) * 57.3; h += 0.0085 * ss(1.15, 0.55, m * (1.0 + 0.2 * n3)); a *= 1.0 + 0.5 * ss(1.2, 0.8, m) * ss(0.4, 0.9, m);
  a *= 1.0 + 0.22 * cl(o * 600.0) - 0.06 * cl(-o * 300.0); a += vec3(0.030, 0.033, 0.040) * cl(fr);
  // the salt in Occator: one great spot in the middle, a string of smaller ones to the east
  float salt = 0.0; const vec4 SP[7] = vec4[7](vec4(19.6, -120.6, .95, 1.), vec4(20.2, -118.0, .42, .7), vec4(20.6, -117.3, .36, .6), vec4(19.8, -117.4, .30, .55), vec4(20.0, -118.6, .30, .5), vec4(21.0, -118.2, .22, .5), vec4(19.0, -121.4, .4, .5));
  for (int i = 0; i < 7 + uZero; i++) { float d = acos(clamp(dot(p, LL(SP[i].x, SP[i].y)), -1.0, 1.0)) * 57.3 / SP[i].z * (1.0 + 0.45 * n3 + 0.25 * n4); salt = max(salt, SP[i].w * ss(1.0, 0.35, d)); }
  a = mix(a, vec3(0.62, 0.61, 0.58), 0.92 * salt); a += vec3(0.042, 0.050, 0.066) * cl(rays(p, vec4(5.8, 10.8, 0.17, 5.0), n3));
}
`,phobos:x(`
  a = mix(vec3(0.066, 0.058, 0.051), vec3(0.088, 0.077, 0.067), ss(-0.30, 0.30, n2 + 0.6 * n)) * (1.0 + 0.20 * n3 + 0.14 * n4); a = mix(a, vec3(0.094, 0.090, 0.087), 0.65 * ss(0.30, 0.75, blob(p, 2.0, -28.0, 34.0, 30.0) + 0.3 * n));
  ${y(1,.9)} own = craters(p, 7, 127u, fr); h = own + 0.0042 * n3 + 0.0022 * n4;
  // fine furrows between the large ones from Blender
  float g = dot(p + 0.006 * vec3(n, n3, n2), LL(64.0, 20.0)), s = fract(g * 21.0) - 0.5; h -= 0.0026 * exp(-s * s * 60.0) * ss(-0.2, 0.3, dot(p, LL(0.0, -60.0))) * ss(-0.15, 0.10, n2);
  a *= 1.0 + 0.20 * cl(own * 260.0) - 0.10 * hollow; a += vec3(0.020) * cl(fr);`),deimos:x(`
  a = mix(vec3(0.070, 0.062, 0.053), vec3(0.086, 0.076, 0.065), ss(-0.30, 0.30, n2 + 0.6 * n)) * (1.0 + 0.10 * n3 + 0.08 * n4);
  ${y(.55,.42)} own = craters(p, 7, 131u, fr); h = own + 0.0022 * n3 + 0.0014 * n4; a *= 1.0 - 0.16 * hollow + 0.30 * ss(0.10, 0.36, n + 0.4 * n3 - 0.5 * hollow); a += vec3(0.022) * cl(fr);`),hyperion:x(`
  a = mix(C(146., 128., 110.), C(178., 162., 144.), ss(-0.30, 0.30, n2 + 0.6 * n)) * (1.0 + 0.16 * n3 + 0.12 * n4);
  ${y(1,1.15)} own = craters(p, 7, 137u, fr); h = own + 0.0070 * n3 + 0.0034 * n4;
  // something dark lies at the bottom of the pits
  a = mix(a, C(52., 40., 32.), 0.86 * ss(0.30, 0.95, hollow + 0.25 * n3)); a *= 1.0 + 0.26 * cl(-hollow) + 0.14 * cl(own * 260.0);`),vesta:x(`
  a = mix(vec3(0.30, 0.285, 0.265), vec3(0.42, 0.405, 0.385), ss(-0.30, 0.30, n2 + 0.7 * n)) * (1.0 + 0.18 * n3 + 0.12 * n4); a *= 1.0 - 0.42 * ss(0.08, 0.34, noise(p * 3.1 + 5.0) + 0.5 * n + 0.2 * n3); a = mix(a, vec3(0.45, 0.43, 0.40), 0.40 * ss(-35.0, -60.0, latDeg(p)));
  ${y(1,.95)} own = craters(p, 7, 139u, fr); h = own + 0.0040 * n3 + 0.0024 * n4; a *= 1.0 + 0.18 * cl(own * 260.0) - 0.12 * hollow; a += vec3(0.11, 0.108, 0.104) * cl(fr);`),arrokoth:x(`
  a = mix(vec3(0.110, 0.062, 0.042), vec3(0.215, 0.140, 0.100), ss(-0.26, 0.30, n2 + 0.8 * n + 0.5 * n3)) * (1.0 + 0.12 * n3 + 0.10 * n4);
  // the seam between the two halves is brighter, and so are some hollows
  float R = textureLod(uForm, p, 0.0).a; a = mix(a, vec3(0.30, 0.205, 0.150), 0.80 * ss(0.30, 0.16, R + 0.03 * n3)); a *= 1.0 + 0.24 * ss(0.10, 0.6, hollow + 0.3 * n);
  ${y(.35,.55)} own = craters(p, 7, 149u, fr); h = own + 0.0042 * n3 * (0.5 + R) + 0.0026 * n4 * (0.5 + R); a *= 1.0 + 0.10 * cl(own * 260.0);`)},A=["europa","ganymede","callisto","rhea","ceres"],B=["phobos","deimos","hyperion","vesta","arrokoth"];var C=a.i(58378);let D=`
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
`,E=`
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
`,F={moon:`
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
`,...z},G=`
const float STEEP = 1.6;
vec2 packSlope(vec2 s) { return sign(s) * sqrt(clamp(abs(s) / STEEP, 0.0, 1.0)) * 0.5 + 0.5; }
vec2 readSlope(vec2 e) { e = e * 2.0 - 1.0; return e * abs(e) * STEEP; }
vec3 across(vec3 n) { return normalize(cross(abs(n.z) < 0.9999 ? vec3(0, 0, 1) : vec3(1, 0, 0), n)); }
`,H=`
uniform vec3 uCam, uAway; out vec2 vQ; out vec3 vT;
void main() {
  vec3 side = normalize(cross(uAway, uCam)); vQ = vec2(position.x * 0.5 + 0.5, position.y);
  vT = uAway * (vQ.x * 15.0 - 1.0) + side * vQ.y * (1.25 + 1.5 * vQ.x);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vT, 1.0);
}
`,I=`
${C.K}
in vec2 vQ; in vec3 vT; uniform vec3 uCam; uniform float uTime, uFlash, uWave; out vec4 outColor;
void main() {
  // nothing to work out behind the planet
  vec3 d = vT - uCam; float far = length(d); d /= far; float b = dot(uCam, d), D = b * b - dot(uCam, uCam) + 1.0;
  if (D > 0.0 && b < 0.0 && -b - sqrt(D) < far) discard;
  float x = vQ.x * 15.0, w = 0.34 + 0.16 * vQ.x, s = fbm(vec3(x * 0.55 - uTime * 0.16, vQ.y * 5.0, 3.0), 4, 0.55), y = (x - 1.0 - 13.0 * uWave) / (0.5 + 2.2 * uWave);
  float body_ = exp(-vQ.y * vQ.y / (w * w)) * (0.75 + 0.9 * s) * ss(0.4, 2.2, x) * exp(-vQ.x * 2.6) * ss(1.0, 0.7, vQ.x) * ss(1.0, 0.8, abs(vQ.y));
  outColor = vec4(vec3(1.0, 0.56, 0.16) * max(body_, 0.0) * (0.075 + 0.10 * uFlash + 0.22 * exp(-y * y) * (1.0 - uWave) * step(0.001, uWave)), 0.0);
}
`;var J=a.i(36530),K=a.i(30867),L=a.i(85900);let M=new Map,N=(a,b="0.6")=>({AIRLESS:1,STRENGTH:a,NIGHT:b}),O={mercury:{AIRLESS:1,STRENGTH:"0.95",NIGHT:"0.35"},moon:{AIRLESS:1,STRENGTH:"1.0",NIGHT:"1.0"},mars:{MARS:1,STRENGTH:"1.15"},pluto:{PLUTO:1,STRENGTH:"0.80"},io:{...N("1.7"),IO:1},europa:N("2.2"),ganymede:N("1.5"),callisto:N("1.1"),mimas:N("1.0"),enceladus:{...N("1.1"),ENCELADUS:1},tethys:N("1.0"),dione:N("1.0"),rhea:N("1.0"),iapetus:N("1.0"),titan:{TITAN:1,STRENGTH:"1.5"},miranda:N("0.85"),ariel:N("0.95"),umbriel:N("1.0"),titania:N("1.0"),oberon:N("1.0"),triton:N("1.6"),charon:N("0.85"),ceres:N("0.95"),phobos:N("1.0"),deimos:N("1.0"),hyperion:N("0.9"),vesta:N("1.0"),arrokoth:N("1.0")},P={pluto:1.2,io:1.34,enceladus:2.3,titan:1.3};class Q extends K.B{id;mesh;sets=[];works=[];trash=[];companions=[];tail;spin=0;drift=0;beat=-1;spot=new c.cE(0,0,1);inverse=new c.nd;sun;gone=!1;close=null;form={value:null};uneven;constructor(a,b){let h;super(a),this.id=b,this.uneven=B.includes(b),this.sun=new c.cE(...d.s[b].sun).normalize();let i=(0,e.n)(g.h,(h=this.uneven,`
${C.K}
${h?C.m:""}
${f.W}
${G}
in vec3 vP;
uniform vec3 uCam, uSun, uSpot;
uniform samplerCube uSurf, uSlope;
uniform float uGain, uTime, uFlash, uWave, uPixel;
uniform vec2 uDrift;
// light that the planet in the sky throws on the night side: its direction and strength
uniform vec4 uShine;
out vec4 outColor;
const vec3 SUN = vec3(3.1, 3.03, 2.95);

void main() {
  vec3 o = uCam, d = normalize(vP - uCam), s = uSun;
  float b = dot(o, d); vec3 near = o - d * b; float rc = length(near), px = max(fwidth(rc), 1e-6);
#ifdef SHAPE
  float miss, t = hit(o, d, miss), cover = t > 0.0 ? 1.0 : cl(0.6 - miss / px); if (cover <= 0.0) discard;
  vec3 Q = o + d * (t > 0.0 ? t : -b), N = normalize(Q), face = normalize(textureLod(uForm, Q, 0.0).rgb); float mu = max(dot(face, -d), 0.0), g0 = dot(face, s), shade = 1.0;
  // walk towards the Sun over the large shape: hills and pits throw real shadows
  if (g0 > -0.06 && t > 0.0) { float L = 0.012; for (int i = 0; i < 12 + uZero; i++) { vec3 P = Q + face * 0.006 + s * L; float r = length(P); if (r > 1.0) break; shade = min(shade, 0.5 + 0.5 * (r - textureLod(uForm, P, 0.0).a) / (0.004 + 0.045 * L)); if (shade < 0.0) break; L *= 1.40; } shade = ss(0.0, 1.0, shade); }
#else
  float cover = cl((1.0 - rc) / px + 0.5), t = -b - sqrt(max(1.0 - rc * rc, 0.0));
  vec3 N = normalize(o + d * t), Q = N, face = N; float mu = max(dot(N, -d), 0.0), g0 = dot(N, s), shade = 1.0;
#endif
  // the wave of light that runs over the ground after every flash, and the place where the flash itself happens
  float far = acos(clamp(dot(N, uSpot), -1.0, 1.0)), x = (far - 3.3 * uWave) / (0.03 + 0.16 * uWave), wave = exp(-x * x) * (1.0 - uWave) * (1.0 - uWave);
  vec3 c = vec3(0.0);
  if (cover > 0.0) {
    // the stored surface is only read where no close-up lies over it
    vec3 dx = dFdx(N), dy = dFdy(N); vec4 A = vec4(0.0), H = vec4(0.5, 0.5, 1.0, 1.0);
    if (closeUp(Q, face, A, H) < 1.0) { A = textureGrad(uSurf, N, dx, dy); H = vec4(textureGrad(uSlope, N, dx, dy).rg, 1.0, 1.0); closeUp(Q, face, A, H); }
    vec3 a = A.rgb * A.rgb, T = across(N), B = cross(N, T);
    vec2 sl = readSlope(H.rg) * STRENGTH;
    sl /= 1.0 + 0.45 * length(sl); // very steep places are softened, or they would turn black
    vec3 n = normalize(face - T * sl.x - B * sl.y);
    float nl = max(dot(n, s), 0.0) * ss(-0.03, 0.05, g0) * H.b * shade, open = H.a;
#ifdef AIRLESS
    float f = (1.24 * nl / (nl + mu + 0.02) + 0.38 * nl) * ss(0.0, 0.08, g0);
    c = a * SUN * (f * 1.9 + 0.034 * ss(0.0, 0.4, g0) * open) * (0.75 + 0.25 * open) * (1.0 + 0.55 * wave * ss(0.0, 0.3, g0));
    // light from Earth or from the glowing sky keeps the night from being empty
    c += a * vec3(0.0050, 0.0060, 0.0078) * mu * ss(0.1, -0.2, g0) * NIGHT;
    c += a * vec3(1.0, 0.92, 0.80) * uShine.w * max(dot(n, uShine.xyz), 0.0);
#ifdef IO
    // lava lakes glow where the Sun does not reach
    c += vec3(1.0, 0.30, 0.07) * pow(cl(1.0 - a.r * 16.0), 2.0) * (0.30 + 0.9 * uFlash) * ss(0.12, -0.04, g0);
#endif
#elif defined(TITAN)
    // the ground shimmers through the haze only where one looks straight down
    float day = ss(-0.22, 0.62, g0), clear = 0.55 * pow(mu, 1.6); vec3 haze = mix(C(206., 128., 44.), C(230., 164., 78.), ss(-0.3, 0.8, N.z)) * (0.92 + 0.05 * sin(N.z * 21.0));
    c = SUN * mix(haze * (0.30 * day * (0.45 + 0.55 * cl(g0)) * (0.62 + 0.38 * mu)), a * (nl * 0.36 + 0.05 * day), clear);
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
#ifdef IO
  // umbrellas of sulphur gas above the largest volcanoes, up to 300 km high; best seen at the edge
  { vec3 q = normalize(near); float h = rc - 1.0, day = ss(-0.25, 0.25, dot(q, s)), glow = 0.0; const vec4 PL[4] = vec4[4](vec4(-18.7, 104.7, .165, .30), vec4(62., -123.5, .20, .26), vec4(-1.5, -153.9, .055, .10), vec4(-27., 152.5, .05, .09));
    if (h > -0.02 && h < 0.24) for (int i = 0; i < 4 + uZero; i++) { float th = acos(clamp(dot(q, LL(PL[i].x, PL[i].y)), -1.0, 1.0)), y = max(h, 0.0) / PL[i].z, x = th / PL[i].w, dome = length(vec2(x, y)); glow += exp(-(dome - 0.86) * (dome - 0.86) * 60.0) * 0.8 * ss(1.1, 0.9, y) + 0.5 * exp(-x * x * 40.0) * ss(1.0, 0.0, y) + 0.22 * ss(1.0, 0.6, dome); }
    outColor.rgb += vec3(0.42, 0.55, 0.85) * glow * day * (0.10 + 0.16 * uFlash) * (1.0 - cover); }
#endif
#ifdef ENCELADUS
  // fountains from the tiger stripes at the south pole: thin jets and a soft curtain, lit from behind they shine
  { vec3 q = near - d * 0.0; float down = -q.z, h = down - sqrt(max(1.0 - min(rc * rc - down * down, 1.0), 0.0)), back = 0.35 + 1.6 * pow(max(dot(d, s), 0.0), 3.0); vec3 side = normalize(cross(vec3(0.0, 0.0, 1.0), d)); float x = dot(q, side), jets = 0.0;
    if (down > 0.5 && h > 0.0 && b < 0.0) for (int i = 0; i < 9 + uZero; i++) { float k = float(i) - 4.0, foot = k * 0.047, lean = k * 0.055 + 0.05 * sin(k * 7.0), e = (x - foot - lean * h * 3.0) / (0.006 + 0.075 * h); jets += exp(-e * e) * exp(-h * (3.4 + 1.2 * sin(k * 3.7))) * (0.7 + 0.3 * sin(uTime * (0.7 + 0.13 * k) + k * 2.0)) * 0.10 / (0.10 + h); }
    float veil = exp(-x * x * 5.0) * exp(-h * 2.6) * ss(0.0, 0.05, h) * step(0.5, down); outColor.rgb += vec3(0.80, 0.90, 1.0) * (jets * 0.42 + veil * 0.050) * back * (1.0 + 1.2 * uFlash) * (1.0 - cover) * step(b, 0.0); }
#endif
#else
  // a thin shell of air: bright at the edge, blue around the place where the Sun sets
  float lit = ss(-0.35, 0.5, dot(normalize(near), s)), edge = rc - 1.0;
#ifdef MARS
  vec3 air = mix(C(150., 170., 200.), C(214., 178., 150.), ss(0.05, 0.6, dot(normalize(near), s))); float w = 0.008, h1 = 0.42, h2 = 0.35;
#elif defined(TITAN)
  // orange haze, and a thin blue-violet layer that floats above it
  vec3 air = C(222., 146., 66.); float w = 0.030, h1 = 0.62, h2 = 0.42, upper = 0.8 * exp(-pow((edge - 0.066) / 0.013, 2.0)) + 0.55 * exp(-max(edge - 0.02, 0.0) / 0.030) * ss(0.0, 0.02, edge); lit = ss(-0.62, 0.55, dot(normalize(near), s));
#else
  // Pluto's haze is blue and lies in thin layers; a flash lights them one after another
  vec3 air = C(110., 150., 200.); float w = 0.026, h1 = 0.10 + 0.30 * uFlash, h2 = 0.16;
  float layer = 0.72 + 0.28 * sin(max(edge, 0.0) * 620.0) * ss(0.0, 0.01, edge), y = (max(edge, 0.0) - 0.075 * uWave) / 0.007;
  // seen against the Sun the haze lights up all around, as New Horizons saw it when it looked back
  float back = pow(max(dot(d, s), 0.0), 30.0); h1 += 1.5 * back; lit = max(lit, back);
  lit = mix(lit, 1.0, 0.18) * (layer + 2.2 * exp(-y * y) * (1.0 - uWave) * step(0.001, uWave));
#endif
  float halo = cl(exp(-max(edge, 0.0) / w * 2.2) * lit);
  c = mix(c, air * 0.55 * lit, exp(-max(-edge, 0.0) / w * 0.55) * h2);
  outColor = vec4(mix(air * halo * h1, c, cover) * uGain, mix(halo, 1.0, cover));
#ifdef TITAN
  outColor.rgb += C(176., 170., 206.) * upper * lit * 0.105 * (1.0 - cover) * uGain;
#endif
#endif
}
`),{transparent:!0,blending:c.UM,blendEquation:c.qR,blendSrc:c.Vt,blendDst:c.oL,side:c.tw,defines:O[b],uniforms:{uCam:{value:new c.cE},uSun:{value:new c.cE},uSpot:{value:this.spot},uSurf:{value:null},uSlope:{value:null},uGain:{value:d.s[b].gain},uTime:{value:0},uFlash:{value:0},uWave:{value:1},uDrift:{value:new c.wq(1,0)},uShine:{value:new c.$h},...this.uneven?{uForm:this.form}:{},...a.close.uniforms}});if(this.mesh=new c.kE(new c.Pg(P[b]??1.06,4),i),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),"mercury"===b){let a=new c.ld;a.setAttribute("position",new c.f5(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),a.setIndex([0,1,2,2,1,3]),this.tail=new c.kE(a,(0,e.n)(H,I,{transparent:!0,blending:c.tq,premultipliedAlpha:!0,side:2,uniforms:{uCam:{value:new c.cE},uAway:{value:this.sun.clone().negate()},uTime:{value:0},uFlash:{value:0},uWave:{value:1}}})),this.tail.frustumCulled=!1,this.scene.add(this.tail)}"pluto"===b&&this.companions.push(new J.f(a,{kind:"charon",place:new c.cE(3.15,.95,-6),tall:new c.cE(1.22,1.95,-6),radius:.46,facing:(0,K.N)(20,0,20),gain:1},this.sun)),this.companions.forEach(a=>this.scene.add(a.mesh))}async prepare(){let d,i,{surfaces:j,quality:k}=this.maker,l=this.id,m="mars"===l||"moon"===l,n=this.uneven?{uForm:this.form}:{};if(this.uneven&&(this.form.value=await (0,L.F)(await (0,L.e)(l)),this.gone))return this.form.value.dispose();let o={uHigh:{value:null},uWide:{value:null}},p=(0,e.n)(g.K,`
${C.K}
${B.includes(l)?C.m:""}
${C.x}
${C.I}
${"moon"===l||"mars"===l?D:""}
${"moon"===l||"mercury"===l||A.includes(l)?E:""}
${l in z?h:""}
uniform float uEdge;
${C.Q}
${F[l]}
void main() {
  vec3 p = begin(gl_FragCoord.xy + uFrom - uEdge), a; float h;
  surface(p, a, h);
  store(vec4(sqrt(clamp(a, 0.0, 1.0)), 1.0), h);
}
`,{uniforms:{...(0,f.L)(),uFrom:{value:new c.wq},...m?o:{},...n}}),q=(0,e.n)(g.K,(d=this.uneven,`
${C.K}
${d?C.m:""}
${C.x}
uniform sampler2D uLand;
out vec4 outColor;
void main() {
  vec3 p = begin(gl_FragCoord.xy);
  outColor = vec4(texelFetch(uLand, ivec2(gl_FragCoord.xy) + 1, 0).rgb, 0.5 + 0.9 * fbm(p * vec3(4.0, 4.0, 7.0) + 0.8 * fbm(p * 5.0, 5, 0.6, 5.0), 7, 0.62, 7.0));
}
`),{uniforms:{...(0,f.L)(),...n,uLand:{value:null}}}),r=(0,e.n)(g.K,(i=this.uneven,`
${C.K}
${i?C.m:""}
${C.x}
${G}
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
    float h0 = hi(o);
#ifndef SHAPE
    float up = dot(n, uSunAt), c = sqrt(max(1.0 - up * up, 1e-6)); vec3 along = (uSunAt - n * up) / c;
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
#endif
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
`),{defines:{STRENGTH:O[l].STRENGTH},uniforms:{...(0,f.L)(),...n,uSunAt:{value:new c.cE(0,0,1)}}});this.trash.push(p,q,r);let s=async(d,e=()=>{})=>{let f,g;if(!m)return[];let h=await (f=`${l} ${d}`,!(g=M.get(f))&&((g=(async()=>{let b=await fetch(`/data/${l}-heights.bin`);if(!b.ok)throw Error(`Could not load ${l}-heights.bin`);let c=await b.arrayBuffer();return new Promise((b,e)=>{let f=a.r(15136)(Worker,{type:"module"});f.onmessage=a=>{b(a.data),f.terminate()},f.onerror=a=>{e(Error(a.message||"The heights could not be prepared.")),f.terminate()},f.postMessage({file:c,width:d,faint:"moon"===l?.05:.03},[c])})})()).catch(()=>M.delete(f)),M.set(f,g)),g);if(this.gone)return[];let i=new c.U7(h.high,h.width,h.width/2,c.Tr,c.h5),k=new Uint16Array(h.wide.length);i.minFilter=i.magFilter=c.r8;for(let a=0;a<k.length;a++)!(8191&a)&&(0,b.D)()&&await (0,b.F)(),k[a]=c.km.toHalfFloat(h.wide[a]);if(this.gone)return[];let n=new c.U7(k,1024,512,c.V9,c.HN);return n.minFilter=n.magFilter=c.VV,n.wrapS=c.FP,this.trash.push(i,n),[...j.strips(i),...j.strips(n),{cost:.01,run:()=>{let a=[o.uHigh.value,o.uWide.value];o.uHigh.value=i,o.uWide.value=n,a.forEach(a=>a?.dispose()),e()}}]},[t]=await Promise.all([s(2048),j.compile(p),j.compile(q),j.compile(r)]);if(this.gone)return;let u=a=>{let b={colour:j.cube(a),slope:j.cube(a)},c=j.pair(a+2,a+2),d=[];this.sets.push(b),this.works.push(c);let e=()=>{for(let b of[p,q,r])b.uniforms.uSize.value=a;p.uniforms.uEdge.value=r.uniforms.uEdge.value=1,r.uniforms.uCells.value.set(a+2,a+2),q.uniforms.uLand.value=c.land.texture,r.uniforms.uHeight.value=c.high.texture};for(let f=0;f<6;f++)d.push(...j.tiles(p,c,0,a+2,a+2,2.2,()=>{e(),p.uniforms.uFace.value=f})),d.push(...j.tiles(q,b.colour,f,a,a,.3,e),...j.tiles(r,b.slope,f,a,a,.08,e));d.push(j.shrinkCopies(b.colour),j.shrinkCopies(b.slope),{cost:.1,run:()=>{let a=this.mesh.material.uniforms;for(a.uSurf.value=b.colour.texture,a.uSlope.value=b.slope.texture,c.dispose();this.sets[0]!==b;)R(this.sets.shift());this.visible=!0}}),this.queue(d)};for(let a of(t.length&&this.queue(t),u(192),this.close={steps:[{material:p,to:"land",cost:3.4},{material:r,to:"data",cost:.7}],turn:this.mesh.quaternion,oval:1,begin:()=>r.uniforms.uSunAt.value.copy(this.mesh.material.uniforms.uSun.value)},this.companions))await a.prepare(a=>this.queue(a));if("moon"===l&&"full"===k.name){let a=await s(4096,()=>this.maker.close.again(this));if(this.gone)return;this.queue(a)}this.gone||u(k.rocky)}stood(a){let b=d.s[this.id];return(0,K.N)(b.lat,b.lon,a?b.tall.roll:b.wide.roll).multiply(new c.as().setFromAxisAngle(new c.cE(0,0,1),this.spin))}subject(){return this.visible?this.close:null}clean(){this.trash.forEach(a=>a.dispose()),this.trash=[]}update({camera:a,dt:b,tall:c,near:e,time:f,flash:g,wave:h,tap:i,beat:j,pose:k,alone:l,sun:m,dim:n=1,shine:o}){let p=d.s[this.id],q=this.mesh.material.uniforms;this.spin+=(0,K.K)(this.id,b)*(0,K.E)(e),this.drift+=.004*b,k?this.mesh.quaternion.copy(k):this.mesh.quaternion.copy(this.stood(c)),this.mesh.updateMatrixWorld(!0);let r=this.mesh.quaternion.clone().invert();if(q.uCam.value.copy(a.position).applyMatrix4(this.inverse.copy(this.mesh.matrixWorld).invert()),q.uSun.value.copy(m??this.sun).applyQuaternion(r),j!==this.beat&&(this.beat=j,(0,K.C)(this.spot,i&&i.clone().applyQuaternion(r),q.uCam.value,q.uSun.value)),q.uGain.value=p.gain*n,q.uTime.value=f%3600,q.uFlash.value=g,q.uWave.value=h,q.uDrift.value.set(Math.cos(this.drift),Math.sin(this.drift)),o){let a=o.from.clone().applyQuaternion(r);q.uShine.value.set(a.x,a.y,a.z,o.strength)}if(this.companions.forEach(b=>b.update(a,g,c,l)),this.tail){let b=this.tail.material.uniforms;b.uCam.value.copy(a.position),b.uTime.value=f%3600,b.uFlash.value=g,b.uWave.value=h,this.tail.renderOrder=0>a.position.dot(this.sun)?1:-1}}dispose(){this.gone=!0,this.maker.queue.drop(this.jobs),this.clean(),this.sets.forEach(R),this.works.forEach(a=>a.dispose()),this.form.value?.dispose(),this.companions.forEach(a=>a.dispose()),[this.mesh,this.tail].forEach(a=>{a?.material.dispose(),a?.geometry.dispose()})}}function R(a){a.colour.dispose(),a.slope.dispose()}a.s(["Rocky",0,Q],28043)},15136,a=>{a.v(a.r(10914).f("static/chunks/turbopack-worker-1hrsqshz0gfey.js",["static/chunks/3nbqym9jirjwf.js","static/chunks/turbopack-2096i0n840_mr.js","static/chunks/turbopack-27u243h3tbor7.js"]))}]);