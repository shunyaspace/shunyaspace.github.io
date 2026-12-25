(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,30403,a=>{a.s(["f",0,class{el;yaw;pitch;distance;min;max;enabled;turnPerPixel;onUse;spinYaw;spinPitch;zoomTo;pointers;spread;moved;stop;constructor(a){this.el=a,this.yaw=0,this.pitch=0,this.distance=7,this.min=2,this.max=20,this.enabled=!0,this.turnPerPixel=.005,this.spinYaw=0,this.spinPitch=0,this.zoomTo=7,this.pointers=new Map,this.spread=0,this.moved=0;let b=b=>{this.enabled&&("mouse"!==b.pointerType||0===b.button)&&(a.setPointerCapture(b.pointerId),this.pointers.set(b.pointerId,{x:b.clientX,y:b.clientY}),this.spinYaw=this.spinPitch=0,this.spread=this.gap(),a.dataset.dragging="true",this.onUse?.())},c=a=>{let b=this.pointers.get(a.pointerId);if(!b||!this.enabled)return;let c=a.clientX-b.x,d=a.clientY-b.y;if(b.x=a.clientX,b.y=a.clientY,1===this.pointers.size)this.spinYaw=-c*this.turnPerPixel,this.spinPitch=d*this.turnPerPixel,this.turn(this.spinYaw,this.spinPitch),this.moved=performance.now();else if(2===this.pointers.size){let a=this.gap();this.spread>0&&a>0&&this.zoom(this.spread/a),this.spread=a,this.turn(-c*this.turnPerPixel/2,d*this.turnPerPixel/2)}},d=b=>{this.pointers.delete(b.pointerId)&&(this.spread=this.gap(),(performance.now()-this.moved>70||this.pointers.size)&&(this.spinYaw=this.spinPitch=0),this.pointers.size||delete a.dataset.dragging)},e=a=>{if(a.preventDefault(),!this.enabled)return;let b=1===a.deltaMode?32:2===a.deltaMode?400:1;this.zoom(Math.exp(.0011*Math.max(-240,Math.min(240,a.deltaY*b)))),this.onUse?.()},f=a=>{if(this.enabled){if("ArrowLeft"===a.key)this.turn(-.09,0);else if("ArrowRight"===a.key)this.turn(.09,0);else if("ArrowUp"===a.key)this.turn(0,.09);else if("ArrowDown"===a.key)this.turn(0,-.09);else if("+"===a.key||"="===a.key)this.zoom(.88);else{if("-"!==a.key&&"_"!==a.key)return;this.zoom(1.14)}a.preventDefault(),this.onUse?.()}};a.addEventListener("pointerdown",b),a.addEventListener("pointermove",c),a.addEventListener("pointerup",d),a.addEventListener("pointercancel",d),a.addEventListener("wheel",e,{passive:!1}),a.addEventListener("keydown",f),this.stop=()=>{a.removeEventListener("pointerdown",b),a.removeEventListener("pointermove",c),a.removeEventListener("pointerup",d),a.removeEventListener("pointercancel",d),a.removeEventListener("wheel",e),a.removeEventListener("keydown",f)}}gap(){let[a,b]=[...this.pointers.values()];return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0}turn(a,b){this.yaw+=a,this.pitch=Math.max(-1.45,Math.min(1.45,this.pitch+b))}zoom(a){this.zoomTo=Math.max(this.min,Math.min(this.max,this.zoomTo*a))}set(a,b,c){this.yaw=a,this.pitch=b,this.distance=this.zoomTo=c,this.spinYaw=this.spinPitch=0}update(a){if(!this.pointers.size&&(this.spinYaw||this.spinPitch)){this.turn(this.spinYaw*a*60,this.spinPitch*a*60);let b=Math.exp(-(3.6*a));this.spinYaw*=b,this.spinPitch*=b,Math.abs(this.spinYaw)+Math.abs(this.spinPitch)<1e-5&&(this.spinYaw=this.spinPitch=0)}this.distance+=(this.zoomTo-this.distance)*(1-Math.exp(-(9*a)))}dispose(){this.stop()}}])},92320,33150,a=>{var b=a.i(90072);let c=`
out vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,d=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,e=`
in vec2 vUv; uniform sampler2D uTex; uniform vec2 uTexel; out vec4 outColor;
void main() {
  outColor = vec4(0.25 * (texture(uTex, vUv + uTexel * vec2(-1, -1)).rgb + texture(uTex, vUv + uTexel * vec2(1, -1)).rgb
    + texture(uTex, vUv + uTexel * vec2(-1, 1)).rgb + texture(uTex, vUv + uTexel * vec2(1, 1)).rgb), 1.0);
  outColor.rgb = min(outColor.rgb, vec3(24.0));
}
`,f=`
in vec2 vUv; uniform sampler2D uTex; uniform vec2 uStep; out vec4 outColor;
void main() {
  vec3 c = texture(uTex, vUv).rgb * 0.2270270;
  c += (texture(uTex, vUv + uStep * 1.3846154).rgb + texture(uTex, vUv - uStep * 1.3846154).rgb) * 0.3162162;
  c += (texture(uTex, vUv + uStep * 3.2307692).rgb + texture(uTex, vUv - uStep * 3.2307692).rgb) * 0.0702703;
  outColor = vec4(c, 1.0);
}
`,g=`
in vec2 vUv; uniform sampler2D uTex, uG1, uG2, uG3; uniform vec2 uS0, uS1, uS2, uS3; uniform float uBlend; uniform float uGlow, uFade, uTime; out vec4 outColor;
vec3 smoothRead(sampler2D t, vec2 uv, vec2 size) {
  vec2 q = uv * size - 0.5, f = fract(q), i = q - f;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0, w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0;
  vec2 w3 = f * f * f / 6.0, w2 = 1.0 - w0 - w1 - w3, s0 = w0 + w1, s1 = w2 + w3;
  vec2 a = (i - 0.5 + w1 / s0) / size, b = (i + 1.5 + w3 / s1) / size;
  return (texture(t, a).rgb * s0.x + texture(t, vec2(b.x, a.y)).rgb * s1.x) * s0.y + (texture(t, vec2(a.x, b.y)).rgb * s0.x + texture(t, b).rgb * s1.x) * s1.y;
}
vec3 neutral(vec3 c) {
  float x = min(c.r, min(c.g, c.b)), off = x < 0.08 ? x - 6.25 * x * x : 0.04; c -= off;
  float pk = max(c.r, max(c.g, c.b)); if (pk < 0.76) return c;
  float d = 0.24, np = 1.0 - d * d / (pk + d - 0.76), g = 1.0 - 1.0 / (0.15 * (pk - np) + 1.0);
  return mix(c * np / pk, vec3(np), g);
}
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  vec3 c = texture(uTex, vUv).rgb;
  if (uBlend > 0.0) c = mix(c, smoothRead(uTex, vUv, uS0), uBlend); // enlarged pictures: no visible blocks
  c += (texture(uG1, vUv).rgb + smoothRead(uG2, vUv, uS2) + smoothRead(uG3, vUv, uS3)) * uGlow / 3.0;
  c = clamp(neutral(max(c * uFade, 0.0)), 0.0, 1.0);
  c = mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  float n = hash(gl_FragCoord.xy + uTime * 61.7), m = hash(gl_FragCoord.yx + uTime * 37.1);
  c += (n + m - 1.0) * (0.010 * (0.35 + dot(c, vec3(0.3333)))) * step(0.002, c.r + c.g + c.b) + (n - 0.5) / 255.0;
  outColor = vec4(c, 1.0);
}
`,h=`
in vec3 aDir; in vec3 aColor; in vec2 aStar;
uniform mat3 uTurn; uniform vec2 uHalf; uniform float uSize, uGain, uTime, uTwinkle; out vec3 vC; out vec2 vQ;
void main() {
  int corner = gl_VertexID % 3;
  float own = fract(float(gl_InstanceID) * 0.61803399), beat = sin(uTime * (1.3 + 2.9 * own) + own * 190.0) * sin(uTime * (0.7 + 1.7 * fract(own * 7.3)) + own * 71.0);
  vC = aColor * aStar.x * uGain * (1.0 + uTwinkle * beat);
  vQ = (corner == 0 ? vec2(0.0, 2.0) : corner == 1 ? vec2(-1.7320508, -1.0) : vec2(1.7320508, -1.0)) * 2.6;
  gl_Position = projectionMatrix * vec4(mat3(modelViewMatrix) * (uTurn * aDir) * 100.0, 1.0);
  gl_Position.xy += vQ * uSize * aStar.y / uHalf * gl_Position.w;
  gl_Position.z = 0.0; // endlessly far away, never cut off
}
`,i=`
in vec3 vC; in vec2 vQ; out vec4 outColor;
void main() { outColor = vec4(vC * exp(-dot(vQ, vQ) * 0.5), 0.0); }
`;a.s(["E",0,c,"H",0,e,"K",0,d,"U",0,g,"g",0,f,"j",0,h,"k",0,i],33150);var j=a.i(95599);function k(a){let b=a>>>0;return()=>{let a=Math.imul((b=b+0x6d2b79f5>>>0)^b>>>15,1|b);return(((a=a+Math.imul(a^a>>>7,61|a)^a)^a>>>14)>>>0)/0x100000000}}function l(a){let b=a/100,c=b<=66?99.47*Math.log(b)-161.12:288.12*(b-60)**-.0755,d=b>=66?255:b<=19?0:138.52*Math.log(b-10)-305.04;return[b<=66?255:329.7*(b-60)**-.1332,c,d].map(a=>{let b=Math.min(255,Math.max(0,a))/255;return b<=.04045?b/12.92:((b+.055)/1.055)**2.4})}let m=[3600,4500,5600,6500,8500,11e3],n=[.16,.38,.6,.78,.91,1];function o(a){let b=1023&a;return((b=((b=((b=(b|b<<8)&0xff00ff)|b<<4)&0xf0f0f0f)|b<<2)&0x33333333)|b<<1)&0x55555555}a.s(["A",0,l,"I",0,k,"h",0,function(a,c){let d=k(c),e=new Float32Array(3*a),f=new Float32Array(3*a),g=new Float32Array(2*a);for(let b=0;b<a;){let a=2*d()-1,c=d()*Math.PI*2,h=Math.sqrt(1-a*a),i=h*Math.cos(c),j=h*Math.sin(c),k=.35*i+.62*j-.7*a;if(d()>.62+.38*Math.exp(-k*k*9))continue;let o=Math.min(1.9,((1-d())**(-1/1.75)-1+.25)*.035),p=d(),q=l(m[n.findIndex(a=>p<=a)]*(.94+.12*d()));e.set([i,j,a],3*b),f.set(q,3*b),g.set([o,1+.3*Math.min(2,Math.max(0,Math.log10(o/.1+1)))],2*b),b++}let p=[...Array(a).keys()],q=new Uint32Array(a);for(let b=0;b<a;b++){let[a,c,d]=e.subarray(3*b),f=Math.atan2(c,a)/Math.PI/2+.5,g=d/2+.5;q[b]=o(1023*f)|o(1023*g)<<1}p.sort((a,b)=>q[a]-q[b]);let r=(a,c)=>{let d=new Float32Array(a.length);return p.forEach((b,e)=>{for(let f=0;f<c;f++)d[e*c+f]=a[b*c+f]}),new b.VZ(d,c)},s=new b.Kx;s.instanceCount=a,s.setAttribute("position",new b.f5(new Float32Array(9),3)),s.setAttribute("aDir",r(e,3)),s.setAttribute("aColor",r(f,3)),s.setAttribute("aStar",r(g,2));let t=(0,j.n)(h,i,{transparent:!0,blending:b.tq,premultipliedAlpha:!0,side:2,uniforms:{uSize:{value:.62},uGain:{value:2.7},uTurn:{value:new b.hm},uHalf:{value:new b.wq(1,1)},uTime:{value:0},uTwinkle:{value:0}}}),u=new b.kE(s,t);return u.frustumCulled=!1,u.renderOrder=-10,u}],92320)},48244,a=>{let b=Math.PI/180,c=Date.UTC(2e3,0,1,12);function d(a,c){let d=(a.peri-a.node)*b,e=a.node*b,f=a.i*b,g=function(a,b){let c=a+b*Math.sin(a);for(let d=0;d<12;d++){let d=(c-b*Math.sin(c)-a)/(1-b*Math.cos(c));if(c-=d,1e-10>Math.abs(d))break}return c}(c,a.e),h=a.a*(Math.cos(g)-a.e),i=a.a*Math.sqrt(1-a.e*a.e)*Math.sin(g),j=Math.cos(d),k=Math.sin(d),l=Math.cos(e),m=Math.sin(e),n=Math.cos(f),o=Math.sin(f);return[(j*l-k*m*n)*h+(-k*l-j*m*n)*i,(j*m+k*l*n)*h+(-k*m+j*l*n)*i,k*o*h+j*o*i]}function e(a,d){let e=(a.L+a.rate*(d-c)/315576e7-a.peri)*b;return e-2*Math.round(e/(2*Math.PI))*Math.PI}a.s(["_",0,e,"a",0,function(a,b=0,c=360){return Array.from({length:c+1},(e,f)=>d(a,b-f/c*2*Math.PI))},"e",0,(a,b)=>d(a,e(a,b)),"z",0,function(a,b){let c=Math.hypot(...a);if(0===c)return a;let d=b?.17129274571179098:c**-.48;return[a[0]*d,a[1]*d,a[2]*d]}])},56828,a=>{var b=a.i(90072),c=a.i(89970),d=a.i(79291),e=a.i(90783),f=a.i(9609),g=a.i(30403),h=a.i(28515),i=a.i(92320),j=a.i(36163),k=a.i(95599),l=a.i(48244),m=a.i(76740),n=a.i(58378);let o=`
uniform float uTrue;
vec3 toScene(vec3 p) { float r = max(length(p), 1e-6); return p * mix(pow(r, -0.48), 0.1712, uTrue); }
`,p=`
${n.K}
${n.W}
uniform float uSize; uniform int uKind;
out vec4 outColor;
const vec4 JB[13] = vec4[13](vec4(90,130,122,116),vec4(45,164,148,132),vec4(33,196,180,160),vec4(28,174,134,106),vec4(24,226,214,197),vec4(17,176,130,98),vec4(9,150,108,82),vec4(5,228,216,197),vec4(-5,230,218,200),vec4(-9,164,120,94),vec4(-19,160,116,90),vec4(-24,224,211,194),vec4(-90,122,116,113));
const vec4 SB[8] = vec4[8](vec4(90,150,143,120),vec4(52,205,188,152),vec4(28,208,188,148),vec4(13,218,198,156),vec4(0,236,220,186),vec4(-20,221,202,163),vec4(-45,198,180,144),vec4(-90,156,148,126));
void main() {
  vec3 p = normalize(cubeDir(gl_FragCoord.xy / uSize * 2.0 - 1.0)), a = vec3(0.2); float la = latDeg(p), n = fbm(p * 4.0, 5, 0.58), n2 = fbm(p * 11.0 + 3.0, 4, 0.58);
  if (uKind == 0) a = mix(vec3(0.075, 0.068, 0.062), vec3(0.150, 0.136, 0.120), ss(-0.3, 0.3, n + 0.7 * n2)) * 2.2;
  else if (uKind == 1) a = mix(C(214., 188., 142.), C(246., 235., 210.), ss(-0.35, 0.3, fbm(vec3(p.xy * 1.6, p.z * 5.0), 4, 0.5)));
  else if (uKind == 2) {
    // the continents as soft patches; at this size their outlines cannot be seen anyway
    float l = max(max(max(blob(p, 5., 20., 26., 17.), blob(p, 25., 8., 13., 24.)), max(blob(p, 52., 70., 18., 58.), blob(p, 24., 80., 12., 11.))), max(max(blob(p, 47., -100., 20., 26.), blob(p, -14., -58., 25., 14.)), max(blob(p, -25., 134., 11., 17.), blob(p, 26., 45., 9., 9.))));
    a = mix(vec3(0.012, 0.045, 0.105), mix(C(70., 92., 48.), C(196., 164., 118.), ss(0.0, 0.7, g1(la - 24.0, 12.0) + n)), ss(0.30, 0.48, l + 0.35 * n2));
    a = mix(a, vec3(0.75, 0.78, 0.80), cl(ss(0.05, 0.40, n + 0.6 * n2 + 0.05) + ss(66.0, 74.0, abs(la)))) * 1.25;
  } else if (uKind == 3) {
    float d = max(max(blob(p, 10., 70., 13., 8.), blob(p, -8., 15., 6., 24.)), max(max(blob(p, 45., -30., 13., 16.), blob(p, -22., -35., 11., 20.)), max(blob(p, -25., 150., 9., 32.), blob(p, -28., -155., 7., 22.))));
    a = mix(mix(C(172., 118., 84.), C(206., 158., 118.), ss(-0.3, 0.3, n)), C(92., 68., 56.), ss(0.25, 0.7, d + 0.5 * n2)); a = mix(a, vec3(0.8), cl(ss(79.0, 82.0, la) + ss(-82.0, -86.0, la)));
  } else if (uKind == 4 || uKind == 5) {
    float w = fbm(vec3(p.xy * 5.0, p.z * 24.0), 4, 0.55), l = la + (uKind == 4 ? 5.0 : 1.5) * w, t = 0.0;
    for (int i = 0; i < 12 + uZero; i++) {
      vec4 A = uKind == 4 ? JB[i] : SB[min(i, 6)], B = uKind == 4 ? JB[i + 1] : SB[min(i + 1, 7)];
      if (l <= A.x && l >= B.x) { t = (A.x - l) / (A.x - B.x); a = mix(C(A.y, A.z, A.w), C(B.y, B.z, B.w), t * t * (3.0 - 2.0 * t)); }
    }
    if (uKind == 4) { float r = length(vec2(lonDeg(p) * 0.92 / 9.5, (la + 22.3) / 6.2)); a = mix(a, C(228., 216., 199.), 0.8 * exp(-(r - 1.25) * (r - 1.25) * 14.0)); a = mix(a, C(196., 122., 92.), ss(1.1, 0.85, r)); a *= 1.0 + 0.25 * w; }
  } else if (uKind == 6) a = mix(C(158., 206., 212.), C(204., 231., 229.), ss(28.0, 62.0, la));
  else if (uKind == 7) { a = mix(C(140., 190., 206.), C(158., 203., 214.), ss(-0.3, 0.3, fbm(vec3(p.xy * 2.0, p.z * 9.0), 4, 0.5))); a = mix(a, vec3(0.86, 0.9, 0.93), 0.5 * ss(0.1, 0.4, n2) * g1(la + 38.0, 6.0)); }
  else if (uKind == 9) a = vec3(0.17, 0.165, 0.16) * (1.0 + 0.7 * n + 0.8 * n2); // Ceres
  else if (uKind == 10) a = vec3(0.70, 0.71, 0.73) * (1.0 + 0.10 * n2); // Haumea and Eris: clean ice
  else if (uKind == 11) a = mix(C(214., 176., 146.), C(236., 210., 184.), ss(-0.3, 0.3, n)); // Makemake is reddish
  else { a = mix(C(150., 120., 98.), C(196., 170., 142.), ss(-0.3, 0.3, n)); a = mix(a, C(74., 46., 36.), ss(0.3, 0.6, blob(p, -5., 110., 12., 50.) + 0.4 * n2)); a = mix(a, C(234., 222., 204.), ss(0.3, 0.5, blob(p, 20., 184., 26., 24.) + 0.2 * n2)); }
  outColor = vec4(sqrt(clamp(a, 0.0, 1.0)), 1.0);
}
`,q=`
uniform float uRadius; out vec2 vQ;
void main() { vQ = position.xy * 1.35; vec4 c = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); c.xy += vQ * uRadius; gl_Position = projectionMatrix * c; }
`,r=`
in vec2 vQ; uniform samplerCube uSurf; uniform mat3 uBody; uniform vec3 uSun, uAir; uniform float uFlat, uFade, uGlint; out vec4 outColor;
void main() {
  // the ball may be flattened along its own axis
  vec3 ax = vec3(uBody[0].z, uBody[1].z, uBody[2].z); vec2 q = vQ; float up = length(ax.xy); if (up > 1e-3) { vec2 u = ax.xy / up; q += u * dot(q, u) * uFlat * up; }
  float r = length(q), px = fwidth(r), cover = clamp((1.0 - r) / px + 0.5, 0.0, 1.0); vec3 n = vec3(q, sqrt(max(1.0 - r * r, 0.0))); float g = dot(n, uSun);
  vec3 a = texture(uSurf, uBody * n).rgb; a *= a;
  vec3 c = a * 3.0 * pow(max(g, 0.0), 0.92) * smoothstep(-0.03, 0.10, g) * 0.42 * (0.55 + 0.45 * n.z) * uGlint + a * 0.006;
  float lit = smoothstep(-0.35, 0.5, dot(normalize(vec3(q, 0.25)), uSun)), halo = exp(-max(r - 1.0, 0.0) * 16.0) * lit * smoothstep(1.34, 1.1, r); vec3 air = uAir * halo * 0.30;
  outColor = vec4(mix(air, c + uAir * 0.18 * lit * pow(1.0 - n.z, 3.0), cover), mix(0.0, 1.0, cover)) * uFade;
}
`,s=`
uniform float uRadius; out vec2 vQ; out vec3 vV;
void main() { vQ = position.xy * 2.36; vec4 p = modelViewMatrix * vec4(position.xy * 2.36 * uRadius, 0.0, 1.0); vV = p.xyz; gl_Position = projectionMatrix * p; }
`,t=`
in vec2 vQ; in vec3 vV; uniform vec3 uCentre, uSunFlat; uniform float uRadius, uFade; out vec4 outColor;
float box(float a, float b, float x, float w) { return clamp((x - a) / w + 0.5, 0.0, 1.0) * clamp((b - x) / w + 0.5, 0.0, 1.0); }
void main() {
  float r = length(vQ), w = max(fwidth(r), 1e-4); vec3 d = normalize(vV); float b = dot(uCentre, d), m = length(uCentre - d * b) / uRadius;
  float a = 0.16 * box(1.24, 1.53, r, w) + 0.92 * box(1.53, 1.95, r, w) + 0.10 * box(1.95, 2.03, r, w) + 0.62 * box(2.03, 2.27, r, w); a *= 1.0 - 0.5 * box(2.212, 2.222, r, w);
  if (length(vV) > b) a *= clamp((m - 1.0) / fwidth(m) + 0.5, 0.0, 1.0);
  float side = dot(vQ, normalize(uSunFlat.xy)), off = length(vQ - normalize(uSunFlat.xy) * side), dark = side < 0.0 ? smoothstep(1.03, 0.93, off) : 0.0;
  vec3 c = mix(vec3(0.40, 0.33, 0.24), vec3(0.72, 0.62, 0.46), smoothstep(1.50, 1.75, r)) * (0.92 + 0.08 * sin(r * 90.0)) * (1.0 - 0.96 * dark);
  outColor = vec4(c * a, a) * uFade;
}
`,u=`
in vec3 aFrom, aTo; in vec2 aPart; in float aOrbit;
uniform vec2 uHalf; uniform float uWidth, uWave, uDwarf; uniform float uHead[ORBITS], uPick[ORBITS], uFaint[ORBITS];
out float vSide, vLight;
${o}
void main() {
  vec3 a = toScene(aFrom), b = toScene(aTo); vec4 A = projectionMatrix * modelViewMatrix * vec4(a, 1.0), B = projectionMatrix * modelViewMatrix * vec4(b, 1.0), P = position.x < 0.5 ? A : B;
  float t = position.x < 0.5 ? aPart.x : aPart.y; int k = int(aOrbit);
  vec2 d = (B.xy / max(B.w, 0.01) - A.xy / max(A.w, 0.01)) * uHalf; d = normalize(d + 1e-5); vSide = position.y * (uWidth + 1.0);
  P.xy += vec2(-d.y, d.x) * vSide / uHalf * P.w; gl_Position = P;
  float back = fract(uHead[k] - t), r = length(position.x < 0.5 ? a : b), x = (r - 9.5 * uWave) / (0.25 + 0.9 * uWave);
  vLight = (0.10 + 0.52 * exp(-back * 5.5)) * mix(1.0 + 2.2 * uPick[k], 2.6 * uPick[k] + 0.28 * uDwarf, uFaint[k]) + (0.35 * exp(-x * x) * (1.0 - uWave) * (1.0 - uWave)) * step(0.001, uWave);
}
`,v=`
in float vSide, vLight; uniform float uWidth, uFade; out vec4 outColor;
void main() { outColor = vec4(vec3(0.255, 0.265, 0.285) * vLight * clamp(uWidth * 0.5 + 0.5 - abs(vSide), 0.0, 1.0) * uFade, 0.0); }
`,w=`
in vec4 aPath; in vec4 aPlace; // see tools/build-small-data.py: seven numbers for each body
uniform vec2 uHalf; uniform float uSize, uDays, uWave, uGain, uFlash; out vec3 vC; out vec2 vQ;
${o}
void main() {
  float a = 1.7 * exp(aPath.x * 4.0943446), e = aPath.y, i = aPath.z * 3.1415927, n = aPath.w * 6.2831853, w = aPlace.x * 6.2831853, M = mod(aPlace.y * 6.2831853 + uDays * 0.01720210 * pow(a, -1.5), 6.2831853), H = aPlace.z * 6553.5 - 10.0;
  float E = M + e * sin(M); for (int k = 0; k < 4; k++) E -= (E - e * sin(E) - M) / (1.0 - e * cos(E));
  float x0 = a * (cos(E) - e), y0 = a * sqrt(1.0 - e * e) * sin(E), cw = cos(w), sw = sin(w), cn = cos(n), sn = sin(n), ci = cos(i), si = sin(i);
  vec3 p = toScene(vec3((cw * cn - sw * sn * ci) * x0 + (-sw * cn - cw * sn * ci) * y0, (cw * sn + sw * cn * ci) * x0 + (-sw * sn + cw * cn * ci) * y0, sw * si * x0 + cw * si * y0)); int corner = gl_VertexID % 3;
  bool ice = a > 25.0; float own = ice ? 0.09 + 0.9 * exp(-0.55 * max(H, 0.0)) : 0.030 + 0.8 * exp(-0.55 * max(H - 4.5, 0.0)); vec3 look = (ice ? vec3(0.86, 0.92, 1.0) : vec3(1.0, 0.92, 0.82)) * (0.88 + 0.24 * fract(aPlace.y * 977.0));
  float r = length(p), x = (r - 9.5 * uWave) / (0.22 + 0.7 * uWave), pulse = exp(-x * x) * (1.0 - uWave) * step(0.001, uWave);
  vQ = (corner == 0 ? vec2(0.0, 2.0) : corner == 1 ? vec2(-1.7320508, -1.0) : vec2(1.7320508, -1.0)) * 2.4;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); float size = uSize * (0.8 + 0.5 * min(own * 4.0, 1.0));
  vC = look * own * uGain * (1.0 + 1.5 * pulse + 0.25 * uFlash * exp(-r * 0.5));
  gl_Position.xy += vQ * size / uHalf * gl_Position.w;
}
`,x=`
in vec3 vC; in vec2 vQ; out vec4 outColor;
void main() { outColor = vec4(vC * exp(-dot(vQ, vQ) * 0.5), 0.0); }
`,y=`
uniform vec2 uHalf; uniform float uReach; out vec2 vQ;
void main() { vQ = position.xy * uReach; vec4 c = projectionMatrix * modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); c.xy += vQ / uHalf * c.w; gl_Position = c; }
`,z=`
in vec2 vQ; uniform float uCore, uTime, uFlash, uReach, uAlive; out vec4 outColor;
float ray(vec2 q, float a, float wide, float reach) { vec2 d = vec2(cos(a), sin(a)); float x = abs(q.x * d.y - q.y * d.x), y = abs(dot(q, d)); return exp(-x / (wide * (0.35 + 0.65 * exp(-y / reach)))) * exp(-y / reach); }
void main() {
  float r = length(vQ), e = r / uCore, a = atan(vQ.y, vQ.x), big = uCore * (1.6 + 5.0 * uFlash), thin = max(uCore * 0.10, 0.8), slow = 0.10 * sin(uTime * 0.13);
  float shine = ray(vQ, 1.32 + slow, thin, big) + ray(vQ, 2.8908 + slow, thin, big * 0.9) + 0.55 * (ray(vQ, 0.52 - slow, thin, big * 0.45) + ray(vQ, 2.0908 - slow, thin, big * 0.4));
  float stream = 0.5 + 0.25 * sin(a * 5.0 + uTime * 0.31) * sin(a * 8.0 - uTime * 0.23 + 1.0) + 0.25 * sin(a * 17.0 + uTime * 0.67) * sin(a * 11.0 - uTime * 0.9);
  float e4 = e * e; e4 *= e4;
  vec3 c = vec3(1.0, 0.87, 0.66) * (exp(-e4) * 3.2 + exp(-e / 1.1) * 0.9 * uAlive + exp(-r / (uCore * 5.4)) * 0.10 * uAlive + (shine * (0.4 + 1.2 * uFlash) + stream * stream * exp(-r / (uCore * (1.4 + 2.6 * uFlash))) * (0.10 + 0.6 * uFlash)) * (1.0 - exp(-e4)));
  outColor = vec4(c * smoothstep(uReach, uReach * 0.6, r), 0.0);
}
`,A=d.f.filter(a=>null!==a.orbit),B={ceres:{size:3.4},haumea:{size:3.6,flat:.2},makemake:{size:3.6},eris:{size:4.2},mercury:{size:4.5},venus:{size:8,air:[.9,.8,.55]},earth:{size:9,air:[.25,.5,1]},mars:{size:6.5,air:[.5,.35,.25]},jupiter:{size:33,flat:.0694,air:[.5,.45,.36]},saturn:{size:22,flat:.108,air:[.55,.48,.34]},uranus:{size:16,flat:.0234,air:[.4,.7,.75]},neptune:{size:15.5,flat:.0174,air:[.3,.6,.8]},pluto:{size:4.5,air:[.12,.2,.35]}},C={mercury:0,venus:1,earth:2,mars:3,jupiter:4,saturn:5,uranus:6,neptune:7,pluto:8,ceres:9,haumea:10,makemake:11,eris:10},D=a=>C[a]>8,E={elevation:27*Math.PI/180,azimuth:200*Math.PI/180,distance:19,focal:2620};class F extends e.f{host;control;scene;front;balls;hoop;paths;belts;sun;stars;surfacesOf;quad;flare;pointer;round;spin;done;list;shown;chosen;aside;at;constructor(a,c,d){let e,i,j,m,n,o;super(a,c,d),this.host=c,this.scene=new b.P6,this.front=new b.P6,this.balls=new Map,this.surfacesOf=[],this.quad=new b.ld,this.flare=new f.f,this.round=0,this.spin=new Map,this.done=0,this.list=[],this.shown={light:0,belts:0,scale:0,orbits:1},this.chosen=null,this.aside={x:0,y:0,on:0},this.at=null,this.control=new g.f(a),this.control.min=5,this.control.max=34,this.control.turnPerPixel=.004,this.control.set(0,0,E.distance),this.pointer=new h.f((a,b)=>this.tapped(a,b)),this.quad.setAttribute("position",new b.f5(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),this.quad.setIndex([0,1,2,2,1,3]);let p={transparent:!0,blending:b.UM,blendEquation:b.qR,blendSrc:b.Vt,blendDst:b.oL,side:2},C={transparent:!0,blending:b.tq,premultipliedAlpha:!0,side:2};for(let a of A){let c=B[a.id],d=new b.kE(this.quad,(0,k.n)(q,r,{...p,uniforms:{uRadius:{value:1},uSurf:{value:null},uBody:{value:new b.hm},uSun:{value:new b.cE},uAir:{value:new b.cE(...c.air??[0,0,0])},uFlat:{value:c.flat??0},uFade:{value:1},uGlint:{value:1}}}));d.frustumCulled=d.visible=!1,this.balls.set(a.id,d),this.front.add(d)}this.hoop=new b.kE(this.quad,(0,k.n)(s,t,{...p,uniforms:{uRadius:{value:1},uCentre:{value:new b.cE},uSunFlat:{value:new b.cE},uFade:{value:1}}})),this.sun=new b.kE(this.quad,(0,k.n)(y,z,{...C,uniforms:{uHalf:{value:new b.wq},uCore:{value:13},uReach:{value:300},uTime:{value:0},uFlash:{value:0},uAlive:{value:1}}})),this.paths=new b.kE((e=new b.Kx,j=new Float32Array(3*(i=360*A.length)),m=new Float32Array(3*i),n=new Float32Array(2*i),o=new Float32Array(i),e.setAttribute("position",new b.f5(new Float32Array([0,-1,0,1,-1,0,0,1,0,1,1,0]),3)),e.setIndex([0,1,2,2,1,3]),A.forEach((a,b)=>{let c=(0,l.a)(a.orbit,0,360);for(let a=0;a<360;a++){let d=360*b+a;j.set(c[a],3*d),m.set(c[a+1],3*d),n.set([-a/360,-(a+1)/360],2*d),o[d]=b}}),e.setAttribute("aFrom",new b.VZ(j,3)),e.setAttribute("aTo",new b.VZ(m,3)),e.setAttribute("aPart",new b.VZ(n,2)),e.setAttribute("aOrbit",new b.VZ(o,1)),e.instanceCount=i,e),(0,k.n)(u,v,{...C,defines:{ORBITS:A.length},uniforms:{uDwarf:{value:0},uFaint:{value:A.map(a=>+!!D(a.id))},uHalf:{value:new b.wq},uWidth:{value:1.4},uWave:{value:1},uTrue:{value:0},uFade:{value:1},uHead:{value:A.map(()=>0)},uPick:{value:A.map(()=>0)}}})),this.belts=new b.kE(new b.Kx,(0,k.n)(w,x,{...C,uniforms:{uHalf:{value:new b.wq},uSize:{value:.6},uDays:{value:0},uWave:{value:1},uTrue:{value:0},uGain:{value:1},uFlash:{value:0}}})),this.hoop.frustumCulled=this.sun.frustumCulled=this.paths.frustumCulled=this.belts.frustumCulled=!1,this.belts.visible=!1,this.scene.add(this.belts,this.paths),this.front.add(this.hoop,this.sun),this.start(),this.prepare()}async prepare(){try{let a=this.surfaces,b=(0,k.n)(m.K,p,{uniforms:{uFace:{value:0},uSize:{value:96},uKind:{value:0}}});if(await Promise.all([a.compile(b),this.renderer.compileAsync(this.front,this.camera),this.renderer.compileAsync(this.scene,this.camera)]),this.stopped)return;this.fillBelts(),c.f.to(this.shown,{light:1,duration:this.calm?.3:1.6,ease:"power2.out"}),A.forEach(c=>{let d=a.cube(96);this.surfacesOf.push(d);let e=[0,1,2,3,4,5].flatMap(e=>a.tiles(b,d,e,96,96,1,()=>{b.uniforms.uKind.value=C[c.id]}));this.queue.add([...e,a.shrinkCopies(d),{cost:.1,run:()=>{let a=this.balls.get(c.id);a.material.uniforms.uSurf.value=d.texture,a.visible=!0,this.done++,this.done===A.length&&b.dispose()}}])})}catch(a){this.stopped||this.events.error(a instanceof Error?a.message:String(a))}}async fillBelts(){try{let a=await async function(a){let c=await fetch("/data/asteroids.bin");if(!c.ok)throw Error("Could not load the orbits of the asteroids");let d=await c.arrayBuffer(),e=new DataView(d),f=e.getUint32(4,!0),g=e.getUint32(8,!0),h=new Uint16Array(d,16),i=[[0,Math.floor(f*a)],[f,Math.floor(g*Math.min(1,1.5*a))]],j=i[0][1]+i[1][1],k=new Uint16Array(4*j),l=new Uint16Array(4*j),m=0;for(let[a,b]of i)for(let c=a;c<a+b;c++,m++)k.set(h.subarray(7*c,7*c+4),4*m),l.set(h.subarray(7*c+4,7*c+7),4*m);let n=new b.Kx;return n.setAttribute("position",new b.f5(new Float32Array(9),3)),n.setAttribute("aPath",new b.VZ(k,4,!0)),n.setAttribute("aPlace",new b.VZ(l,4,!0)),n.instanceCount=j,n}("light"===this.quality.name?.4:1);if(this.stopped)return a.dispose();this.belts.geometry.dispose(),this.belts.geometry=a,this.belts.visible=!0,c.f.to(this.shown,{belts:1,duration:this.calm?.3:1.4,ease:"power1.out"})}catch(a){this.stopped||this.events.error(a instanceof Error?a.message:String(a))}}trueScale(a){c.f.to(this.shown,{scale:+!!a,duration:this.calm?.01:1.8,ease:"power2.inOut",overwrite:"auto"})}showOrbits(a){c.f.to(this.shown,{orbits:+!!a,duration:.5,overwrite:"auto"})}reset(){let a=this.control,b={yaw:a.yaw%(2*Math.PI),pitch:a.pitch,distance:a.distance,round:this.round%(2*Math.PI)};c.f.to(b,{yaw:0,pitch:0,distance:E.distance,round:0,duration:this.calm?.01:1.2,ease:"power2.inOut",onUpdate:()=>{a.set(b.yaw,b.pitch,b.distance),this.round=b.round}})}tapped(a,b){let c=this.canvas.getBoundingClientRect(),d,e=1/0;for(let f of this.list){let g=Math.hypot(f.x-(a-c.left),f.y-(b-c.top))-f.r;g<Math.max(14,24-f.r)&&g<e&&(e=g,d=f)}document.elementFromPoint(a,b)===this.canvas&&(d&&this.host.choose(d.id),this.calm||this.flare.flash(this.time))}describe(a){return a}progress(){return this.done/A.length}showing(){return this.done>0}settled(){return this.done===A.length}rebuild(){this.fillBelts(),this.dropStars()}dropStars(){this.stars?.removeFromParent(),this.stars?.geometry.dispose(),this.stars?.material.dispose(),this.stars=void 0}draw(a){let{w:c,h:d}=this.css,e=c/d<1,f=this.control,g=this.post.picture,h=g.height/d,k=+!this.calm,{scale:m,light:n}=this.shown;f.update(a),this.calm||(this.flare.update(a,this.time,!this.testing),this.pointer.follow(a),this.round+=.012*a*(this.chosen?.2:1));let o=!e&&d<480,p=e?c/1880:Math.max(c/1920,d/1200)*(o?.82:1),q=this.aside,r=E.focal*p*(1+(c<768?.5:.15)*q.on),s=e?.42*d:d/2-10*p,t=E.azimuth-f.yaw-this.round-.05*this.pointer.lean.x,u=Math.min(1.53,Math.max(.03,E.elevation+f.pitch+.025*k*Math.sin(.11*this.time)+.03*this.pointer.lean.y));f.pitch=Math.min(1.53,Math.max(.03,E.elevation+f.pitch))-E.elevation;let v=a||!this.calm?1-Math.exp(-(3.4*a)):1,w=(a,b,c)=>Math.max(b,Math.min(c,a))-a,x=this.chosen&&this.at?o?{x:w(this.at.x,.24*c,.36*c),y:w(this.at.y,.42*d,.62*d),on:1}:c<768?{x:w(this.at.x,.35*c,.65*c),y:w(this.at.y,.25*d,.29*d),on:1}:{x:w(this.at.x,90,c-400-Math.min(160,.12*c)),y:w(this.at.y,Math.min(170,.3*d),d-Math.min(240,.4*d)),on:1}:{x:0,y:0,on:0};q.x+=(x.x-q.x)*v,q.y+=(x.y-q.y)*v,q.on+=(x.on-q.on)*v;let y=this.camera,z=new b.cE(Math.cos(u)*Math.cos(t),Math.cos(u)*Math.sin(t),Math.sin(u));y.position.copy(z).multiplyScalar(f.distance),y.up.set(0,0,1),y.lookAt(0,0,0),y.fov=360*Math.atan(d/2/r)/Math.PI,y.aspect=c/d,y.near=.05,y.far=400,y.setViewOffset(c,d,-q.x-(o?.16*c*(1-q.on):0),d/2-s-q.y,c,d),y.updateMatrixWorld(!0);let C=new b.hm().setFromMatrix4(y.matrixWorldInverse),F=C.clone().transpose(),H=new b.wq(g.width/2,g.height/2),I=Math.min(1.5,this.flare.now),J=this.flare.ring<1?this.flare.ring:0,K=this.paths.material.uniforms;K.uDwarf.value=Math.min(1,Math.max(0,(f.distance/E.distance-1.12)/.4));let L=[],M=[],N=this.paths.material.uniforms.uHead.value,O=this.paths.material.uniforms.uPick.value;A.forEach((g,h)=>{let i=(0,l.e)(g.orbit,j.U.date),k=(0,l.z)(i,!1),o=(0,l.z)(i,!0),q=new b.cE(...k.map((a,b)=>a+(o[b]-a)*m)),s=B[g.id],t=this.balls.get(g.id),u=t.material.uniforms;N[h]=(0,l._)(g.orbit,j.U.date)/(2*Math.PI)+1,O[h]+=((this.chosen===g.id)-O[h])*(1-Math.exp(-(6*a))),t.position.copy(q);let v=-q.clone().applyMatrix4(y.matrixWorldInverse).z,w=q.clone().project(y),x=Math.max(s.size*(e?1.4:1)*p*19*(1-.72*m)/Math.max(v,.1),Math.min(2.1,1.1+.06*s.size)),z=x*v/r;u.uRadius.value=z;let A=D(g.id)&&"ceres"!==g.id?Math.max(K.uDwarf.value,O[h]):1;u.uFade.value=n*A,a&&this.spin.set(g.id,(this.spin.get(g.id)??0)+j.U.turn(g.spinHours,a));let G=(g.tiltDeg??0)*Math.PI/180,H=new b.cE(Math.sin(E.azimuth),-Math.cos(E.azimuth),0),I=new b.cE(0,0,Math.cos(G)).addScaledVector(H,Math.sin(G)),P=new b.as().setFromUnitVectors(new b.cE(0,0,1),I).multiply(new b.as().setFromAxisAngle(new b.cE(0,0,1),(this.spin.get(g.id)??0)+2.2)),Q=new b.hm().setFromMatrix4(new b.nd().makeRotationFromQuaternion(P.clone().invert()));u.uBody.value.copy(Q).multiply(F),u.uSun.value.copy(q).negate().normalize().applyMatrix3(C);let R=(q.length()-9.5*J)/(.25+.5*J);if(u.uGlint.value=1+(J?.9*Math.exp(-R*R)*(1-J):0),"saturn"===g.id){let a=this.hoop,b=a.material.uniforms;a.visible=t.visible,a.position.copy(q),a.quaternion.copy(P),b.uRadius.value=z,b.uFade.value=n,b.uCentre.value.copy(q).applyMatrix4(y.matrixWorldInverse),b.uSunFlat.value.copy(q).negate().applyMatrix3(Q)}M.push({id:g.id,depth:v}),w.z<1&&L.push({id:g.id,x:(w.x+1)/2*c,y:(1-w.y)/2*d,r:x*("saturn"===g.id?1.9:1),depth:v,hidden:D(g.id)&&"ceres"!==g.id&&this.chosen!==g.id&&f.distance<1.15*E.distance})});let P=f.distance;M.sort((a,b)=>b.depth-a.depth).forEach(({id:a,depth:b},c)=>{let d=100*(b<P)+2*c;this.balls.get(a).renderOrder=d,"saturn"===a&&(this.hoop.renderOrder=d+1)}),this.sun.renderOrder=60;let Q=E.distance/f.distance,R=Math.max(2.5,13*p*h*Q**.8*(1-.6*m)),S=this.sun.material.uniforms,T=new b.cE().project(y),U=(T.x+1)/2*c,V=(1-T.y)/2*d,W=.35*k*this.pointer.near(U,V,120);S.uHalf.value.copy(H),S.uCore.value=R,S.uReach.value=44*R,S.uTime.value=this.time%3600,S.uFlash.value=(I+W)*n,S.uAlive.value=n*(1+k*(.06*Math.sin(1.7*this.time)+.04*Math.sin(4.3*this.time+1))+(I+W)*.6),L.push({id:"sun",x:U,y:V,r:R/h*1.15,depth:P});let X=this.belts.material.uniforms;for(let a of[K,X])a.uHalf.value.copy(H),a.uTrue.value=m,a.uWave.value=J;K.uWidth.value=Math.max(1,1.15*h),K.uFade.value=n*this.shown.orbits,X.uSize.value=Math.max(.55,.62*p*h*Math.min(1.6,Q**.35)),X.uDays.value=j.U.date/864e5-G,X.uGain.value=n*this.shown.belts*1.15*(1-.5*m)*(e?.7:1),X.uFlash.value=I,this.stars||this.scene.add(this.stars=(0,i.h)(Math.min(this.quality.stars,24e3),21));let Y=this.stars.material.uniforms;Y.uSize.value=Math.max(.6,.72*p*h),Y.uGain.value=1.9*n,Y.uHalf.value.copy(H),Y.uTurn.value.setFromMatrix4(new b.nd().makeRotationZ(.004*this.time)),Y.uTime.value=this.time%3600,Y.uTwinkle.value=.5*k,this.renderer.setRenderTarget(g),this.renderer.setClearColor(0,0),this.renderer.clear(!0,!1,!1),this.renderer.render(this.scene,y),this.renderer.render(this.front,y),this.post.finish(.1,1,this.time,p*h),this.list=L;let Z=L.find(a=>a.id===this.chosen);this.at=Z?{x:Z.x-q.x-(o?.16*c*(1-q.on):0),y:Z.y-q.y}:null,this.host.marks(L,c,d)}spots(){return[{name:"Solar system",go:()=>{},ready:()=>this.settled(),move:a=>{let b=c.f.to(this.control,{yaw:"+=0.8",duration:a,ease:"none"});return()=>void b.kill()}}]}dispose(){c.f.killTweensOf(this.shown),this.pointer.dispose(),this.control.dispose(),this.dropStars(),this.surfacesOf.forEach(a=>a.dispose()),[...this.balls.values(),this.hoop,this.sun,this.paths,this.belts].forEach(a=>{a.material.dispose(),a.geometry.dispose()}),super.dispose()}}let G=20613;a.s(["Overview",0,F],56828)}]);})()