(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,68860,a=>{let b;var c=a.i(90072);a.s(["f",0,function(){if(b)return b;let a=new Float32Array(262144),d=new Uint8Array(1048576),e=new Float32Array(12288),f=7,g=()=>{let a=Math.imul((f=f+0x6d2b79f5|0)^f>>>15,1|f);return(((a=a+Math.imul(a^a>>>7,61|a)^a)^a>>>14)>>>0)/0x100000000};for(let a=0;a<e.length;a+=3){let b=2*g()-1,c=2*g()*Math.PI,d=Math.sqrt(1-b*b);e[a]=d*Math.cos(c),e[a+1]=d*Math.sin(c),e[a+2]=b}let h=a=>a*a*a*(a*(6*a-15)+10);for(let b=0,c=0;b<64;b++)for(let d=0;d<64;d++)for(let f=0;f<64;f++){let g=[(f+.5)*.25,(d+.5)*.25,(b+.5)*.25],i=g.map(Math.floor),j=g.map((a,b)=>a-i[b]),k=j.map(h),l=0;for(let a=0;a<8;a++){let b=[1&a,a>>1&1,a>>2],c=((i[2]+b[2])%16*256+(i[1]+b[1])%16*16+(i[0]+b[0])%16)*3;l+=(e[c]*(j[0]-b[0])+e[c+1]*(j[1]-b[1])+e[c+2]*(j[2]-b[2]))*(b[0]?k[0]:1-k[0])*(b[1]?k[1]:1-k[1])*(b[2]?k[2]:1-k[2])}a[c++]=1.35*l}let i=a=>Math.min(255,Math.max(0,Math.round((.5*a+.5)*255))),j=(b,c,d)=>a[((63&d)*64+(63&c))*64+(63&b)];for(let a=0,b=0;a<64;a++)for(let c=0;c<64;c++)for(let e=0;e<64;e++)for(let[f,g,h]of(d[b++]=i(j(e,c,a)),[[1,0,0],[0,1,0],[0,0,1]]))d[b++]=i((j(e+f,c+g,a+h)-j(e-f,c-g,a-h))/2);let k=new c.HY(d,64,64,64);return k.format=c.W1,k.type=c.Zi,k.minFilter=c._j,k.magFilter=c.VV,k.generateMipmaps=!0,k.wrapS=k.wrapT=k.wrapR=c.FP,k.unpackAlignment=1,k.needsUpdate=!0,b={value:k}}])},16330,86476,a=>{var b=a.i(58378);let c=`
in vec3 aWay; in vec4 aInfo; in vec2 aFlat; uniform mat4 uTurn, uShadowOf, viewMatrix; uniform float uMetres;
out vec3 vAt, vWay, vOwn; out vec4 vShade; out vec2 vFlat; out float vOpen; flat out int vKind;
void main() {
  vec4 p = uTurn * vec4(position, 1.0); vAt = p.xyz; vWay = mat3(uTurn) * aWay; vOwn = position * uMetres; vFlat = aFlat * 0.01; vKind = int(aInfo.x + 0.5); vOpen = aInfo.y / 255.0; vShade = uShadowOf * p;
  gl_Position = projectionMatrix * viewMatrix * p;
}
`,d=`
uniform mat4 uTurn, uShadowOf;
void main() { gl_Position = uShadowOf * uTurn * vec4(position, 1.0); }
`,e=`
out vec4 outColor;
void main() { outColor = vec4(1.0); }
`,f=`
${b.c}
in vec3 vAt, vWay, vOwn; in vec4 vShade; in vec2 vFlat; in float vOpen; flat in int vKind;
uniform vec3 uCam, uSun, uDown, uGround; uniform float uEdge, uMetres, uShadows, uFlash; uniform highp sampler2DShadow uShadow;
out vec4 outColor;
float ss(float a, float b, float x) { float t = clamp((x - a) / (b - a), 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
// thin lines every "step" metres, w metres wide; they fade out before they could flicker
float rows(float x, float step_, float w) { float e = max(fwidth(x), 1e-5), d = abs(fract(x / step_ - 0.5) - 0.5) * step_; return (1.0 - ss(w * 0.5, w * 0.5 + e, d)) * ss(step_ * 0.45, step_ * 0.12, e); }
// each look at the map of shadows already compares four of its points and blends them
float shadow(vec3 n) {
  if (uShadows < 0.5) return 1.0;
  vec3 q = vShade.xyz * 0.5 + 0.5; vec2 t = 1.0 / vec2(textureSize(uShadow, 0)); q.z -= 0.0010 + 0.0030 * (1.0 - max(dot(n, uSun), 0.0)); float s = 0.0;
  for (int i = 0; i < 5; i++) { vec2 o = i == 4 ? vec2(0.0) : vec2(float(i & 1) * 2.0 - 1.0, float(i >> 1) * 2.0 - 1.0) * 1.1; s += textureLod(uShadow, vec3(q.xy + o * t, q.z), 0.0); }
  return s * 0.2;
}
// what a mirror would show: the lit ground below, black sky, and a soft bright spot around the Sun
vec3 mirror(vec3 r, float rough) { float g = dot(r, uDown); vec3 c = uGround * (0.75 + 0.35 * quickAt(r * 7.0 + 3.0, 0.5)) * ss(uEdge - 0.10 - rough * 0.6, uEdge + 0.10 + rough * 0.6, g); c += 0.035 + 0.05 * ss(0.4, 1.0, dot(r, uSun)); c += vec3(0.30, 0.45, 0.80) * uGround.b * 0.6 * exp(-pow((g - uEdge) / (0.05 + rough * 0.3), 2.0)); return c; }
void main() {
  vec3 v = normalize(uCam - vAt), n = normalize(vWay); if (dot(n, v) < 0.0) n = -n;
  vec3 a = vec3(0.6), m = vec3(0.0); float rough = 0.55, metal = 0.0, bump = 0.0; vec2 f = vFlat; float far = max(length(dFdx(vOwn)), length(dFdy(vOwn))), size = vKind == 2 ? 8.5 : 3.2;
  // two looks at the block of grain serve both the stains and the creases
  vec4 g1 = slopeAt(vOwn * size, far * size), g2 = vKind == 1 ? vec4(0.0) : slopeAt(vOwn * size * 2.7 + 7.0, far * size * 2.7); float dirt = 0.6 * g1.x + 0.5 * g2.x;
  if (vKind == 0) { // white blankets, sewn in squares
    float seam = max(rows(f.x, 1.10, 0.022), rows(f.y, 0.92, 0.022)); a = vec3(0.70, 0.695, 0.68) * (1.0 + 0.10 * dirt) * (1.0 - 0.34 * seam); bump = 0.05; rough = 0.62; }
  else if (vKind == 1) { // solar cells: dark blue squares on a copper coloured sheet
    float cell = max(rows(f.x, 0.40, 0.020), rows(f.y, 0.40, 0.020)), strip = max(rows(f.x, 2.28, 0.05), rows(f.y, 1.6, 0.035)), wide = max(fwidth(f.x), fwidth(f.y)); a = mix(vec3(0.020, 0.034, 0.105), vec3(0.055, 0.046, 0.062), 0.30 + 0.35 * dirt); a = mix(a, vec3(0.30, 0.25, 0.19), 0.42 * cell + 0.40 * strip); a += vec3(0.024, 0.022, 0.024) * ss(0.02, 0.3, wide); rough = 0.23; metal = 0.25; m = vec3(0.05, 0.06, 0.10); }
  else if (vKind == 2) { a = vec3(0.84, 0.53, 0.18); metal = 0.80; rough = 0.26; bump = 0.50; } // gold foil, crumpled
  else if (vKind == 3) { a = vec3(0.50, 0.51, 0.53) * (1.0 + 0.14 * dirt); metal = 0.75; rough = 0.38; bump = 0.05; }
  else if (vKind == 4) { float seam = max(rows(f.x, 0.82, 0.03), rows(f.y, 0.69, 0.02)); a = vec3(0.80, 0.80, 0.79) * (1.0 - 0.20 * seam) * (1.0 + 0.05 * dirt); rough = 0.35; bump = 0.01; }
  else if (vKind == 5) { a = vec3(0.010, 0.013, 0.018); rough = 0.06; m = vec3(0.10); }
  else if (vKind == 6) { a = vec3(0.034, 0.034, 0.036) * (1.0 + 0.4 * dirt); rough = 0.55; bump = 0.04; }
  else if (vKind == 7) { a = vec3(0.46, 0.36, 0.23) * (1.0 + 0.18 * dirt) * (1.0 - 0.25 * max(rows(f.x, 0.8, 0.02), rows(f.y, 0.8, 0.02))); rough = 0.7; bump = 0.20; }
  else if (vKind == 8) a = vec3(0.42, 0.07, 0.04);
  else if (vKind == 10) { a = vec3(0.44, 0.45, 0.46) * clamp(0.035 / max(far, 1e-4), 0.16, 1.0); rough = 0.75; } // struts
  else { float seam = max(rows(f.x, 0.62, 0.018), rows(f.y, 0.62, 0.018)); a = vec3(0.33, 0.335, 0.345) * (1.0 + 0.12 * dirt) * (1.0 - 0.35 * seam); metal = 0.35; rough = 0.42; bump = 0.03; }
  // foil and blankets are never flat
  if (bump > 0.0) { float keep = ss(1.2, 0.3, far * size); n = normalize(n + (0.50 * g1.yzw + 0.62 * g2.yzw) * bump * keep); rough = mix(min(1.0, rough + bump * 0.6), rough, keep); }
  float nl = max(dot(n, uSun), 0.0), nv = max(dot(n, v), 1e-3), open = 0.25 + 0.75 * vOpen, s = nl > 0.0 ? shadow(normalize(vWay)) : 0.0;
  const vec3 SUN = vec3(3.1, 3.03, 2.95);
  vec3 h = normalize(v + uSun); float nh = max(dot(n, h), 0.0), al = rough * rough, al2 = al * al, dn = nh * nh * (al2 - 1.0) + 1.0, D = al2 / (3.14159 * dn * dn), k = (rough + 1.0) * (rough + 1.0) / 8.0, G = (nl / (nl * (1.0 - k) + k + 1e-4)) * (nv / (nv * (1.0 - k) + k)); vec3 F0 = mix(vec3(0.04) + m, a, metal), F = F0 + (1.0 - F0) * pow(1.0 - max(dot(h, v), 0.0), 5.0);
  vec3 c = a * (1.0 - metal) * SUN * nl * s * 0.42 + SUN * s * min(D * G / max(4.0 * nl * nv, 1e-3), 18.0) * F * nl * 0.42;
  // light that comes up from the ground, and what the surface mirrors
  float below = 0.5 + 0.5 * dot(n, uDown); c += a * (1.0 - metal) * uGround * (0.10 + 0.52 * below * below) * open; vec3 r = reflect(-v, n), Fr = F0 + (max(vec3(1.0 - rough), F0) - F0) * pow(1.0 - nv, 5.0); c += mirror(r, rough) * Fr * open;
  // thin wings glow a little when the Sun stands behind them
  if (vKind == 1) c += vec3(0.30, 0.13, 0.05) * 0.10 * max(-dot(n, uSun), 0.0);
  c *= 0.55 + 0.45 * vOpen;
  outColor = vec4(sqrt(c / (1.0 + c)), 1.0); // see engine/Solid.ts
}
`,g=`
in vec3 aWay; in vec4 aPlace; in vec4 aSpin; in float aTint; uniform mat4 viewMatrix; uniform vec3 uCam; uniform float uTime; out vec3 vAt, vWay, vOwn; out float vTint; flat out vec3 vTurn0, vTurn1, vTurn2; // the axes of the surface detail, in the scene
// turns v around the axis k
vec3 spin(vec3 v, vec3 k, float c, float s) { return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c); }
void main() {
  float an = aSpin.w * uTime + aTint * 40.0, c = cos(an), s = sin(an); vec3 k = aSpin.xyz, p = spin(position, k, c, s), w = spin(aWay, k, c, s);
  // every copy wears the same skin, but each turned another way, so no two look alike
#ifdef HERO
  vec3 o = vec3(0.0, 0.0, 1.0); float a2 = 0.0;
#else
  vec3 o = normalize(vec3(sin(aTint * 91.0), cos(aTint * 57.0), sin(aTint * 33.0 + 1.0)) + 1e-3); float a2 = aTint * 77.0;
#endif
  float c2 = cos(a2), s2 = sin(a2); vOwn = spin(position, o, c2, s2);
  vTurn0 = spin(spin(vec3(1.0, 0.0, 0.0), o, c2, -s2), k, c, s); vTurn1 = spin(spin(vec3(0.0, 1.0, 0.0), o, c2, -s2), k, c, s); vTurn2 = spin(spin(vec3(0.0, 0.0, 1.0), o, c2, -s2), k, c, s);
  // a rock that would hit the camera shrinks out of the way
  float size = aPlace.w * (aPlace.w > 0.6 ? 1.0 : smoothstep(1.4, 4.2, distance(uCam, aPlace.xyz)));
  vAt = p * size + aPlace.xyz; vWay = w; vTint = aTint; gl_Position = projectionMatrix * viewMatrix * vec4(vAt, 1.0);
}
`,h=`
${b.c}
float ss(float a, float b, float x) { float t = clamp((x - a) / (b - a), 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
// everything here returns the height in x and its slope in yzw
// grain of several sizes; the finest one that still fits into a pixel is used
vec4 grain(vec3 p, float far) { vec4 s = vec4(0.0); float a = 0.5, f = 3.0; for (int i = 0; i < 7; i++) { float k = ss(0.9, 0.35, far * f); if (k <= 0.0) break; s += a * k * slopeAt(p * f + float(i) * 7.3, far * f) * vec4(1.0, f, f, f); a *= 0.62; f *= 2.03; } return s; }
// small round pits, like those on every old surface in space
vec4 pits(vec3 p, float f, float far) { float keep = ss(0.45, 0.2, far * f); if (keep <= 0.0) return vec4(0.0); vec3 q = p * f, i = floor(q), side = step(fract(q), vec3(0.5)), slope = vec3(0.0); float d = 0.0;
  for (int k = 0; k < 8; k++) { vec3 c = i + vec3(k & 1, (k >> 1) & 1, (k >> 2) & 1) - side, r = fract(sin(vec3(dot(c, vec3(127.1, 311.7, 74.7)), dot(c, vec3(269.5, 183.3, 246.1)), dot(c, vec3(113.5, 271.9, 124.6)))) * 43758.5453); float R = 0.12 + 0.30 * r.x * r.y; vec3 v = q - c - 0.25 - 0.5 * r; float l = max(length(v), 1e-4), x = l / R; if (x > 1.7) continue;
    float rim = 0.22 * exp(-(x - 1.0) * (x - 1.0) * 14.0) * ss(1.7, 1.4, x), w = min(0.8 * far * f / R, 0.5); d += R * ((x < 1.0 ? 0.8 * (x * x - 1.0) : 0.0) + rim); slope += v / l * (1.6 * x * ss(1.0 + w, 1.0 - w, x) - 28.0 * (x - 1.0) * rim); }
  return vec4(d / f, slope) * keep; }
// slope of the surface in rgb, lighter and darker places in a
vec4 skinAt(vec3 p, float far) {
  vec4 g = grain(p + 5.6, far), H = vec4(0.055, vec3(0.080)) * g + pits(p + 3.1, 3.1, far) + pits(p.yzx - 1.9, 7.3, far).xwyz + pits(p.zxy + 2.0, 17.0, far).xzwy;
  return vec4(H.yzw, 0.6 * g.x + 5.0 * min(H.x, 0.02));
}
`,i=`
${b.W}
${h}
uniform float uSize; out vec4 outColor;
void main() { vec4 s = skinAt(normalize(cubeDir(gl_FragCoord.xy / uSize * 2.0 - 1.0)), 1.6 / uSize); outColor = vec4(s.rgb * 0.2, s.a * 0.5) + 0.5; }
`,j=`
${h}
in vec3 vAt, vWay, vOwn; in float vTint; flat in vec3 vTurn0, vTurn1, vTurn2; uniform vec3 uCam, uSun; uniform float uFar; uniform samplerCube uSkin; out vec4 outColor;
void main() {
  vec3 v = normalize(uCam - vAt), n = normalize(vWay); float g0 = dot(n, uSun), nl = 0.0, mu = max(dot(n, v), 0.0);
#ifdef HERO
  // the rock in the middle can fill the screen: it is worked out exactly
  float far = max(length(dFdx(vOwn)), length(dFdy(vOwn))); vec4 skin = g0 > -0.04 ? skinAt(vOwn, far) : vec4(0.0);
#else
  vec4 skin = (texture(uSkin, vOwn) - 0.5) * vec4(5.0, 5.0, 5.0, 2.0);
#endif
  // the slope is known in the axes of the skin; its part along the surface leans the light
  vec3 s = vTurn0 * skin.x + vTurn1 * skin.y + vTurn2 * skin.z; s -= n * dot(s, n); nl = max(dot(normalize(n - s), uSun), 0.0) * ss(-0.04, 0.10, g0);
  vec3 a = mix(vec3(0.085, 0.078, 0.070), vec3(0.23, 0.185, 0.145), fract(vTint * 7.7)) * (1.0 + skin.a); float f = 1.24 * nl / (nl + mu + 0.02) + 0.38 * nl;
  vec3 c = a * vec3(3.1, 3.03, 2.95) * (f * 1.05 + 0.010); float d = length(uCam - vAt); c *= mix(1.0, 0.35, ss(uFar * 0.5, uFar, d));
  outColor = vec4(sqrt(c / (1.0 + c)), 1.0); // see engine/Solid.ts
}
`;a.s(["J",0,g,"K",0,d,"b",0,c,"o",0,j,"u",0,f,"w",0,i,"x",0,e],16330);var k=a.i(90072),l=a.i(85900);let m=new Map;a.s(["h",0,async function(a){let{n:b,r:c}=await (0,l.e)(a),d=b+1,e=new Float32Array(6*d*d*3),f=new Float32Array(e.length),g=[];for(let a=0;a<6;a++)for(let f=0;f<d;f++)for(let h=0;h<d;h++){let i=a*d*d+f*d+h,j=(0,l.a)(a,h/b*2-1,f/b*2-1);for(let a=0;a<3;a++)e[3*i+a]=j[a]*c[i];f<b&&h<b&&g.push(i,i+1,i+d+1,i,i+d+1,i+d)}let h=new Map,i=a=>[0,1,2].map(b=>Math.round(4096*e[3*a+b])).join();for(let a=0;a<g.length;a+=3){let[b,c,d]=[g[a],g[a+1],g[a+2]],f=(a,b)=>e[3*a+b],j=[0,1,2].map(a=>f(c,a)-f(b,a)),k=[0,1,2].map(a=>f(d,a)-f(b,a)),l=[j[1]*k[2]-j[2]*k[1],j[2]*k[0]-j[0]*k[2],j[0]*k[1]-j[1]*k[0]];for(let a of(l[0]*f(b,0)+l[1]*f(b,1)+l[2]*f(b,2)<0&&(l=l.map(a=>-a)),[b,c,d])){let b=i(a),c=h.get(b)??[0,0,0];for(let a=0;a<3;a++)c[a]+=l[a];h.set(b,c)}}for(let a=0;a<e.length/3;a++){let b=h.get(i(a))??[e[3*a],e[3*a+1],e[3*a+2]],c=Math.hypot(...b)||1;for(let d=0;d<3;d++)f[3*a+d]=b[d]/c}return[1,2,4,8,16].map(a=>{let c=new k.Kx,g=b/a,h=[];for(let b=0;b<6;b++)for(let c=0;c<g;c++)for(let e=0;e<g;e++){let f=b*d*d+(c*d+e)*a,g=f+a,i=f+d*a,j=i+a;h.push(f,g,j,f,j,i)}let i=[...new Set(h)],j=new Map(i.map((a,b)=>[a,b])),l=a=>{let b=new Float32Array(3*i.length);return i.forEach((c,d)=>b.set(a.subarray(3*c,3*c+3),3*d)),new k.f5(b,3)};return c.setAttribute("position",l(e)),c.setAttribute("aWay",l(f)),c.setIndex(h.map(a=>j.get(a))),c})},"q",0,function(a){let b=m.get(a);return b||((b=(async()=>{let b=await fetch(`/models/${a}.craft`);if(!b.ok)throw Error(`Could not load ${a}.craft`);let c=await b.arrayBuffer(),d=new DataView(c);if(0x52435a4c!==d.getUint32(0,!0))throw Error("The model file is damaged");let e=d.getUint32(4,!0),f=d.getUint32(8,!0),g=new Int16Array(4*e),h=new Int8Array(4*e),i=new Uint8Array(4*e),j=new Int16Array(2*e);for(let a=0;a<e;a++){let b=28+16*a;for(let c=0;c<3;c++)g[4*a+c]=d.getInt16(b+2*c,!0),h[4*a+c]=d.getInt8(b+8+c);i[4*a]=d.getUint8(b+6),i[4*a+1]=d.getUint8(b+7),j[2*a]=d.getInt16(b+12,!0),j[2*a+1]=d.getInt16(b+14,!0)}let l=28+16*e,m=e>65535?new Uint32Array(c.slice(l,l+4*f)):new Uint16Array(c.slice(l,l+2*f)),n=new k.ld;return n.setAttribute("position",new k.f5(g,4,!0)),n.setAttribute("aWay",new k.f5(h,4,!0)),n.setAttribute("aInfo",new k.f5(i,4)),n.setAttribute("aFlat",new k.f5(j,2)),n.setIndex(new k.f5(m,1)),{geometry:n,middle:[d.getFloat32(12,!0),d.getFloat32(16,!0),d.getFloat32(20,!0)],metres:d.getFloat32(24,!0)}})()).catch(()=>m.delete(a)),m.set(a,b)),b}],86476)},58378,a=>{let b=`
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
`;a.s(["I",0,j,"K",0,b,"Q",0,h,"W",0,e,"b",0,f,"c",0,c,"m",0,g,"r",0,d,"x",0,i])},85900,a=>{var b=a.i(90072);let c=new Map;function d(a,b,c){let d=0===a?[1,-c,-b]:1===a?[-1,-c,b]:2===a?[b,1,c]:3===a?[b,-1,-c]:4===a?[b,-c,1]:[-b,-c,-1],e=Math.hypot(...d);return[d[0]/e,d[1]/e,d[2]/e]}a.s(["F",0,function({n:a,r:c}){let e=a+1,f=(b,f,g)=>{let h=d(b,g/a*2-1,f/a*2-1),i=c[b*e*e+f*e+g];return[h[0]*i,h[1]*i,h[2]*i,i]},g=[0,1,2,3,4,5].map(c=>{let d=new Uint16Array(a*a*4);for(let e=0;e<a;e++)for(let g=0;g<a;g++){let h=f(c,e,g),i=f(c,e,g+1),j=f(c,e+1,g),k=f(c,e+1,g+1),l=[0,1,2].map(a=>i[a]+k[a]-h[a]-j[a]),m=[0,1,2].map(a=>j[a]+k[a]-h[a]-i[a]),n=[l[1]*m[2]-l[2]*m[1],l[2]*m[0]-l[0]*m[2],l[0]*m[1]-l[1]*m[0]],o=Math.hypot(...n)||1,p=n[0]*h[0]+n[1]*h[1]+n[2]*h[2]<0?-1:1,q=(e*a+g)*4;n=n.map(a=>a*p/o);for(let a=0;a<3;a++)d[q+a]=b.km.toHalfFloat(n[a]);d[q+3]=b.km.toHalfFloat((h[3]+i[3]+j[3]+k[3])/4)}let e=new b.U7(d,a,a,b.W1,b.HN);return e.needsUpdate=!0,e}),h=new b.z0(g);return h.format=b.W1,h.type=b.HN,h.magFilter=b.VV,h.minFilter=b.Q4,h.generateMipmaps=!0,h.flipY=!1,h.needsUpdate=!0,h},"a",0,d,"e",0,function(a){let b=c.get(a);return b||((b=(async()=>{let b=await fetch(`/models/${a}.shape`);if(!b.ok)throw Error(`Could not load ${a}.shape`);let c=await b.arrayBuffer(),d=new DataView(c);if(0x48535a4c!==d.getUint32(0,!0))throw Error("The shape file is damaged");let e=d.getUint32(4,!0),f=d.getFloat32(8,!0),g=d.getFloat32(12,!0),h=new Uint16Array(c,16),i=new Float32Array(h.length);for(let a=0;a<i.length;a++)i[a]=(f+(g-f)*h[a]/65535)/g;return{n:e,r:i}})()).catch(()=>c.delete(a)),c.set(a,b)),b}])}]);})()