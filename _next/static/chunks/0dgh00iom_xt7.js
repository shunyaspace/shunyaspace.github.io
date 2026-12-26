(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,63045,a=>{let b=0;a.s(["D",0,()=>performance.now()-b>6,"F",0,async function(){await new Promise(a=>setTimeout(a,0)),b=performance.now()}])},68860,a=>{let b;var c=a.i(90072);a.s(["f",0,function(){if(b)return b;let a=new Float32Array(262144),d=new Uint8Array(1048576),e=new Float32Array(12288),f=7,g=()=>{let a=Math.imul((f=f+0x6d2b79f5|0)^f>>>15,1|f);return(((a=a+Math.imul(a^a>>>7,61|a)^a)^a>>>14)>>>0)/0x100000000};for(let a=0;a<e.length;a+=3){let b=2*g()-1,c=2*g()*Math.PI,d=Math.sqrt(1-b*b);e[a]=d*Math.cos(c),e[a+1]=d*Math.sin(c),e[a+2]=b}let h=a=>a*a*a*(a*(6*a-15)+10);for(let b=0,c=0;b<64;b++)for(let d=0;d<64;d++)for(let f=0;f<64;f++){let g=[(f+.5)*.25,(d+.5)*.25,(b+.5)*.25],i=g.map(Math.floor),j=g.map((a,b)=>a-i[b]),k=j.map(h),l=0;for(let a=0;a<8;a++){let b=[1&a,a>>1&1,a>>2],c=((i[2]+b[2])%16*256+(i[1]+b[1])%16*16+(i[0]+b[0])%16)*3;l+=(e[c]*(j[0]-b[0])+e[c+1]*(j[1]-b[1])+e[c+2]*(j[2]-b[2]))*(b[0]?k[0]:1-k[0])*(b[1]?k[1]:1-k[1])*(b[2]?k[2]:1-k[2])}a[c++]=1.35*l}let i=a=>Math.min(255,Math.max(0,Math.round((.5*a+.5)*255))),j=(b,c,d)=>a[((63&d)*64+(63&c))*64+(63&b)];for(let a=0,b=0;a<64;a++)for(let c=0;c<64;c++)for(let e=0;e<64;e++)for(let[f,g,h]of(d[b++]=i(j(e,c,a)),[[1,0,0],[0,1,0],[0,0,1]]))d[b++]=i((j(e+f,c+g,a+h)-j(e-f,c-g,a-h))/2);let k=new c.HY(d,64,64,64);return k.format=c.W1,k.type=c.Zi,k.minFilter=c._j,k.magFilter=c.VV,k.generateMipmaps=!0,k.wrapS=k.wrapT=k.wrapR=c.FP,k.unpackAlignment=1,k.needsUpdate=!0,b={value:k}}])},16330,86476,a=>{var b=a.i(58378);let c=`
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
`;a.s(["J",0,g,"K",0,d,"b",0,c,"o",0,j,"u",0,f,"w",0,i,"x",0,e],16330);var k=a.i(90072),l=a.i(63045),m=a.i(85900);let n=new Map;a.s(["h",0,async function(a){let{n:b,r:c}=await (0,m.e)(a),d=b+1,e=new Float32Array(6*d*d*3),f=new Float32Array(e.length),g=[];for(let a=0;a<6;a++)for(let f=0;f<d;f++){(0,l.D)()&&await (0,l.F)();for(let h=0;h<d;h++){let i=a*d*d+f*d+h,j=(0,m.a)(a,h/b*2-1,f/b*2-1);for(let a=0;a<3;a++)e[3*i+a]=j[a]*c[i];f<b&&h<b&&g.push(i,i+1,i+d+1,i,i+d+1,i+d)}}let h=new Map,i=a=>[0,1,2].map(b=>Math.round(4096*e[3*a+b])).join();for(let a=0;a<g.length;a+=3){!(a%384)&&(0,l.D)()&&await (0,l.F)();let[b,c,d]=[g[a],g[a+1],g[a+2]],f=(a,b)=>e[3*a+b],j=[0,1,2].map(a=>f(c,a)-f(b,a)),k=[0,1,2].map(a=>f(d,a)-f(b,a)),m=[j[1]*k[2]-j[2]*k[1],j[2]*k[0]-j[0]*k[2],j[0]*k[1]-j[1]*k[0]];for(let a of(m[0]*f(b,0)+m[1]*f(b,1)+m[2]*f(b,2)<0&&(m=m.map(a=>-a)),[b,c,d])){let b=i(a),c=h.get(b)??[0,0,0];for(let a=0;a<3;a++)c[a]+=m[a];h.set(b,c)}}for(let a=0;a<e.length/3;a++){!(127&a)&&(0,l.D)()&&await (0,l.F)();let b=h.get(i(a))??[e[3*a],e[3*a+1],e[3*a+2]],c=Math.hypot(...b)||1;for(let d=0;d<3;d++)f[3*a+d]=b[d]/c}let j=[];for(let a of[1,2,4,8,16]){await (0,l.F)();let c=new k.Kx,g=b/a,h=[];for(let b=0;b<6;b++)for(let c=0;c<g;c++)for(let e=0;e<g;e++){let f=b*d*d+(c*d+e)*a,g=f+a,i=f+d*a,j=i+a;h.push(f,g,j,f,j,i)}let i=[...new Set(h)],m=new Map(i.map((a,b)=>[a,b])),n=a=>{let b=new Float32Array(3*i.length);return i.forEach((c,d)=>b.set(a.subarray(3*c,3*c+3),3*d)),new k.f5(b,3)};c.setAttribute("position",n(e)),c.setAttribute("aWay",n(f)),c.setIndex(h.map(a=>m.get(a))),j.push(c)}return j},"q",0,function(a){let b=n.get(a);return b||((b=(async()=>{let b=await fetch(`/models/${a}.craft`);if(!b.ok)throw Error(`Could not load ${a}.craft`);let c=await b.arrayBuffer(),d=new DataView(c);if(0x52435a4c!==d.getUint32(0,!0))throw Error("The model file is damaged");let e=d.getUint32(4,!0),f=d.getUint32(8,!0),g=new Int16Array(4*e),h=new Int8Array(4*e),i=new Uint8Array(4*e),j=new Int16Array(2*e);for(let a=0;a<e;a++){!(1023&a)&&(0,l.D)()&&await (0,l.F)();let b=28+16*a;for(let c=0;c<3;c++)g[4*a+c]=d.getInt16(b+2*c,!0),h[4*a+c]=d.getInt8(b+8+c);i[4*a]=d.getUint8(b+6),i[4*a+1]=d.getUint8(b+7),j[2*a]=d.getInt16(b+12,!0),j[2*a+1]=d.getInt16(b+14,!0)}let m=28+16*e,n=e>65535?new Uint32Array(c.slice(m,m+4*f)):new Uint16Array(c.slice(m,m+2*f)),o=new k.ld;return o.setAttribute("position",new k.f5(g,4,!0)),o.setAttribute("aWay",new k.f5(h,4,!0)),o.setAttribute("aInfo",new k.f5(i,4)),o.setAttribute("aFlat",new k.f5(j,2)),o.setIndex(new k.f5(n,1)),{geometry:o,middle:[d.getFloat32(12,!0),d.getFloat32(16,!0),d.getFloat32(20,!0)],metres:d.getFloat32(24,!0)}})()).catch(()=>n.delete(a)),n.set(a,b)),b}],86476)},63423,a=>{var b=a.i(90072),c=a.i(54741),d=a.i(95599),e=a.i(68860),f=a.i(92320),g=a.i(76740),h=a.i(16330),i=a.i(86476),j=a.i(30867);let k=[1/0,330,90,24,6.5];class l extends j.B{id="asteroids";solid=new b.P6;groups=[];hero;rocks=[];skin;gone=!1;since=0;sortedFrom=new b.cE;view=new b.eW;constructor(a){super(a)}async prepare(){let a={full:130,balanced:90,light:46}[this.maker.quality.name],j=new b.cE(...c.s.asteroids.sun).normalize(),k=(0,f.I)(77),{surfaces:l}=this.maker,m="light"===this.maker.quality.name?256:512,n=this.skin=l.cube(m),o=(0,d.n)(g.K,h.w,{uniforms:{uFace:{value:0},uSize:{value:m},uGrainBlock:(0,e.f)()}}),p={value:0},q={value:new b.cE},r=a=>(0,d.n)(h.J,h.o,{depthTest:!0,depthWrite:!0,side:b.Vs,defines:a?{HERO:1}:{},uniforms:{uTime:p,uCam:q,uSun:{value:j},uFar:{value:52},uGrainBlock:(0,e.f)(),uSkin:{value:n.texture}}}),s=(a,c,d)=>{let e=new b.hC(new Float32Array(9*d),9),f=new b.kE(a,c);return e.setUsage(b.DT),a.setAttribute("aPlace",new b.Zq(e,4,0)),a.setAttribute("aSpin",new b.Zq(e,4,4)),a.setAttribute("aTint",new b.Zq(e,1,8)),a.instanceCount=0,f.frustumCulled=!1,this.solid.add(f),{mesh:f,data:e,geometry:a}},t=r(!1);for(let c=0;c<6;c++){let d=await (0,i.h)(`rock-${c+1}`);if(this.gone)return d.forEach(a=>a.dispose());for(let e=0;e<a;e++){let a=new b.cE(k()-.5,k()-.5,k()-.5).normalize(),f=2===c&&0===e,g=k()*Math.PI*2,h=1.9+46*k()**1.7,i=f?.8:.035+.3*k()**3.2*Math.min(1,h/7),j=f?new b.cE:new b.cE(Math.cos(g)*h,(k()-.5)*(1.6+.3*h),Math.sin(g)*h),l=[j.x,j.y,j.z,i,a.x,a.y,a.z,f?.045:(k()-.5)*.5,f?.62:k()];f?(this.hero=s(d[0].clone(),r(!0),1),this.hero.data.array.set(l),this.hero.geometry.instanceCount=1):this.rocks.push({shape:c,at:j,size:i,numbers:l,far:0})}this.groups.push(d.map(b=>s(b,t,a)))}if(await Promise.all([this.warm(),l.compile(o)]),this.gone)return o.dispose();let u=[0,1,2,3,4,5].flatMap(a=>l.tiles(o,n,a,m,m,.6));this.queue([...u,l.shrinkCopies(n),{cost:.1,run:()=>{o.dispose(),this.visible=!0}}])}sort(a,c){let d=a.position,e=new b.L0;for(let c of(this.view.setFromProjectionMatrix(new b.nd().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse.copy(a.matrixWorld).invert())),this.sortedFrom.copy(d),this.groups.flat().forEach(a=>{a.geometry.instanceCount=0}),this.rocks))c.far=c.at.distanceTo(d);for(let a of(this.rocks.sort((a,b)=>a.far-b.far),this.rocks)){let b=Math.min(1,Math.max(0,(a.far-1.4)/2.8)),d=a.size*b*b*(3-2*b)*1.05;if(e.center.copy(a.at),e.radius=1.3*d+.02*a.far,d<=0||!this.view.intersectsSphere(e))continue;let f=d/Math.max(.1,a.far)/c,g=0;for(;g<k.length-1&&f<k[g+1];)g++;let h=this.groups[a.shape][g];h.data.array.set(a.numbers,9*h.geometry.instanceCount),h.geometry.instanceCount++}for(let a of this.groups.flat())a.mesh.visible=a.geometry.instanceCount>0,a.mesh.visible&&(a.data.needsUpdate=!0)}update({camera:a,time:b,pixel:c}){if(!this.hero)return;let d=this.hero.mesh.material.uniforms;d.uTime.value=b,d.uCam.value.copy(a.position),a.updateMatrixWorld(),(++this.since>10||a.position.distanceTo(this.sortedFrom)>.12)&&(this.since=0,this.sort(a,c))}dispose(){for(let a of(this.gone=!0,this.maker.queue.drop(this.jobs),this.skin?.dispose(),[...this.groups.flat(),...this.hero?[this.hero]:[]]))a.mesh.material.dispose(),a.geometry.dispose()}}a.s(["Rocks",0,l])},85900,a=>{var b=a.i(90072),c=a.i(63045);let d=new Map;function e(a,b,c){let d=0===a?[1,-c,-b]:1===a?[-1,-c,b]:2===a?[b,1,c]:3===a?[b,-1,-c]:4===a?[b,-c,1]:[-b,-c,-1],e=Math.hypot(...d);return[d[0]/e,d[1]/e,d[2]/e]}a.s(["F",0,async function({n:a,r:d}){let f=a+1,g=(b,c,g)=>{let h=e(b,g/a*2-1,c/a*2-1),i=d[b*f*f+c*f+g];return[h[0]*i,h[1]*i,h[2]*i,i]},h=[];for(let d=0;d<6;d++){let e=new Uint16Array(a*a*4);for(let f=0;f<a;f++){(0,c.D)()&&await (0,c.F)();for(let c=0;c<a;c++){let h=g(d,f,c),i=g(d,f,c+1),j=g(d,f+1,c),k=g(d,f+1,c+1),l=[0,1,2].map(a=>i[a]+k[a]-h[a]-j[a]),m=[0,1,2].map(a=>j[a]+k[a]-h[a]-i[a]),n=[l[1]*m[2]-l[2]*m[1],l[2]*m[0]-l[0]*m[2],l[0]*m[1]-l[1]*m[0]],o=Math.hypot(...n)||1,p=n[0]*h[0]+n[1]*h[1]+n[2]*h[2]<0?-1:1,q=(f*a+c)*4;n=n.map(a=>a*p/o);for(let a=0;a<3;a++)e[q+a]=b.km.toHalfFloat(n[a]);e[q+3]=b.km.toHalfFloat((h[3]+i[3]+j[3]+k[3])/4)}}let f=new b.U7(e,a,a,b.W1,b.HN);f.needsUpdate=!0,h.push(f)}let i=new b.z0(h);return i.format=b.W1,i.type=b.HN,i.magFilter=b.VV,i.minFilter=b.Q4,i.generateMipmaps=!0,i.flipY=!1,i.needsUpdate=!0,i},"a",0,e,"e",0,function(a){let b=d.get(a);return b||((b=(async()=>{let b=await fetch(`/models/${a}.shape`);if(!b.ok)throw Error(`Could not load ${a}.shape`);let c=await b.arrayBuffer(),d=new DataView(c);if(0x48535a4c!==d.getUint32(0,!0))throw Error("The shape file is damaged");let e=d.getUint32(4,!0),f=d.getFloat32(8,!0),g=d.getFloat32(12,!0),h=new Uint16Array(c,16),i=new Float32Array(h.length);for(let a=0;a<i.length;a++)i[a]=(f+(g-f)*h[a]/65535)/g;return{n:e,r:i}})()).catch(()=>d.delete(a)),d.set(a,b)),b}])}]);})()