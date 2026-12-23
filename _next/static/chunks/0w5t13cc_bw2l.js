(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,92320,33150,a=>{"use strict";var b=a.i(90072);let c=`
out vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,d=`
in vec2 vUv; uniform sampler2D uTex; uniform vec2 uTexel; out vec4 outColor;
void main() {
  outColor = vec4(0.25 * (texture(uTex, vUv + uTexel * vec2(-1, -1)).rgb + texture(uTex, vUv + uTexel * vec2(1, -1)).rgb
    + texture(uTex, vUv + uTexel * vec2(-1, 1)).rgb + texture(uTex, vUv + uTexel * vec2(1, 1)).rgb), 1.0);
}
`,e=`
in vec2 vUv; uniform sampler2D uTex; uniform vec2 uStep; out vec4 outColor;
void main() {
  vec3 c = texture(uTex, vUv).rgb * 0.2270270;
  c += (texture(uTex, vUv + uStep * 1.3846154).rgb + texture(uTex, vUv - uStep * 1.3846154).rgb) * 0.3162162;
  c += (texture(uTex, vUv + uStep * 3.2307692).rgb + texture(uTex, vUv - uStep * 3.2307692).rgb) * 0.0702703;
  outColor = vec4(c, 1.0);
}
`,f=`
in vec2 vUv; uniform sampler2D uTex, uG1, uG2, uG3; uniform vec2 uS1, uS2, uS3; uniform float uGlow, uFade, uTime; out vec4 outColor;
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
  c += (texture(uG1, vUv).rgb + smoothRead(uG2, vUv, uS2) + smoothRead(uG3, vUv, uS3)) * uGlow / 3.0;
  c = clamp(neutral(max(c * uFade, 0.0)), 0.0, 1.0);
  c = mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  float n = hash(gl_FragCoord.xy + uTime * 61.7), m = hash(gl_FragCoord.yx + uTime * 37.1);
  c += (n + m - 1.0) * (0.010 * (0.35 + dot(c, vec3(0.3333)))) * step(0.002, c.r + c.g + c.b) + (n - 0.5) / 255.0;
  outColor = vec4(c, 1.0);
}
`,g=`
in vec2 aStar; in vec3 aColor; uniform float uSize, uGain; out vec3 vC;
void main() {
  vC = aColor * aStar.x * uGain;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = uSize * aStar.y * 6.0;
}
`,h=`
in vec3 vC; uniform float uSize; out vec4 outColor;
void main() { vec2 q = (gl_PointCoord - 0.5) * 6.0; outColor = vec4(vC * exp(-dot(q, q) * 0.5) , 0.0); }
`;a.s(["E",0,c,"H",0,d,"U",0,f,"g",0,e,"j",0,g,"k",0,h],33150);var i=a.i(95599);function j(a){let b=a>>>0;return()=>{let a=Math.imul((b=b+0x6d2b79f5>>>0)^b>>>15,1|b);return(((a=a+Math.imul(a^a>>>7,61|a)^a)^a>>>14)>>>0)/0x100000000}}function k(a){let b=a/100,c=b<=66?99.47*Math.log(b)-161.12:288.12*(b-60)**-.0755,d=b>=66?255:b<=19?0:138.52*Math.log(b-10)-305.04;return[b<=66?255:329.7*(b-60)**-.1332,c,d].map(a=>{let b=Math.min(255,Math.max(0,a))/255;return b<=.04045?b/12.92:((b+.055)/1.055)**2.4})}let l=[3600,4500,5600,6500,8500,11e3],m=[.16,.38,.6,.78,.91,1];a.s(["A",0,k,"I",0,j,"h",0,function(a,c){let d=j(c),e=new Float32Array(3*a),f=new Float32Array(3*a),n=new Float32Array(2*a);for(let b=0;b<a;){let a=2*d()-1,c=d()*Math.PI*2,g=Math.sqrt(1-a*a),h=g*Math.cos(c),i=g*Math.sin(c),j=.35*h+.62*i-.7*a;if(d()>.62+.38*Math.exp(-j*j*9))continue;let o=Math.min(1.9,((1-d())**(-1/1.75)-1+.25)*.035),p=d(),q=k(l[m.findIndex(a=>p<=a)]*(.94+.12*d()));e.set([900*h,900*i,900*a],3*b),f.set(q,3*b),n.set([o,1+.3*Math.min(2,Math.max(0,Math.log10(o/.1+1)))],2*b),b++}let o=new b.ld;o.setAttribute("position",new b.f5(e,3)),o.setAttribute("aColor",new b.f5(f,3)),o.setAttribute("aStar",new b.f5(n,2));let p=(0,i.n)(g,h,{transparent:!0,blending:b.tq,premultipliedAlpha:!0,uniforms:{uSize:{value:.62},uGain:{value:.42}}}),q=new b.sy(o,p);return q.frustumCulled=!1,q.renderOrder=-10,q}],92320)},87570,a=>{a.v(b=>Promise.all(["static/chunks/1tbpek4ff0u22.js"].map(b=>a.l(b))).then(()=>b(47370)))},595,a=>{a.v(b=>Promise.all(["static/chunks/3p4crap7pfiju.js","static/chunks/0bxx-dn9-s-w6.js"].map(b=>a.l(b))).then(()=>b(17055)))},7625,a=>{a.v(b=>Promise.all(["static/chunks/35ag8j6nqk0jh.js","static/chunks/0bxx-dn9-s-w6.js"].map(b=>a.l(b))).then(()=>b(28639)))}]);