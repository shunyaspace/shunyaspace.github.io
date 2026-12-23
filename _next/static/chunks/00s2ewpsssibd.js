(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,79291,a=>{let b=["factSheet","moonTable","elements"],c=[{id:"sun",name:"Sun",kind:"Star",diameterKm:1391400,distanceMkm:null,nearestMkm:null,farthestMkm:null,yearDays:null,spinHours:609.12,dayHours:null,tiltDeg:7.25,meanTempC:null,pressureBar:null,moons:null,rings:!1,orbit:null,sources:["sunSheet"]},{id:"mercury",name:"Mercury",kind:"Rocky planet",diameterKm:4879,distanceMkm:57.9,nearestMkm:46,farthestMkm:69.8,yearDays:88,spinHours:1407.6,dayHours:4222.6,tiltDeg:.034,meanTempC:167,pressureBar:0,moons:0,rings:!1,orbit:{a:.38709927,e:.20563593,i:7.00497902,L:252.2503235,peri:77.45779628,node:48.33076593,rate:149472.67411175},sources:b},{id:"venus",name:"Venus",kind:"Rocky planet",diameterKm:12104,distanceMkm:108.2,nearestMkm:107.5,farthestMkm:108.9,yearDays:224.7,spinHours:-5832.5,dayHours:2802,tiltDeg:177.4,meanTempC:464,pressureBar:92,moons:0,rings:!1,orbit:{a:.72333566,e:.00677672,i:3.39467605,L:181.9790995,peri:131.60246718,node:76.67984255,rate:58517.81538729},sources:b},{id:"earth",name:"Earth",kind:"Rocky planet",diameterKm:12756,distanceMkm:149.6,nearestMkm:147.1,farthestMkm:152.1,yearDays:365.256,spinHours:23.9345,dayHours:24,tiltDeg:23.4,meanTempC:15,pressureBar:1,moons:1,rings:!1,orbit:{a:1.00000261,e:.01671123,i:-1531e-8,L:100.46457166,peri:102.93768193,node:0,rate:35999.37244981},sources:b},{id:"moon",name:"Moon",kind:"Moon of Earth",diameterKm:3475,distanceMkm:.384,nearestMkm:.363,farthestMkm:.406,yearDays:27.3,spinHours:655.7,dayHours:708.7,tiltDeg:6.7,meanTempC:-20,pressureBar:0,moons:0,rings:!1,orbit:null,sources:["factSheet"]},{id:"mars",name:"Mars",kind:"Rocky planet",diameterKm:6792,distanceMkm:228,nearestMkm:206.7,farthestMkm:249.3,yearDays:687,spinHours:24.6,dayHours:24.7,tiltDeg:25.2,meanTempC:-65,pressureBar:.01,moons:2,rings:!1,orbit:{a:1.52371034,e:.0933941,i:1.84969142,L:-4.55343205,peri:-23.94362959,node:49.55953891,rate:19140.30268499},sources:b},{id:"jupiter",name:"Jupiter",kind:"Gas giant",diameterKm:142984,distanceMkm:778.5,nearestMkm:740.6,farthestMkm:816.4,yearDays:4331,spinHours:9.9,dayHours:9.9,tiltDeg:3.1,meanTempC:-110,pressureBar:null,moons:115,rings:!0,orbit:{a:5.202887,e:.04838624,i:1.30439695,L:34.39644051,peri:14.72847983,node:100.47390909,rate:3034.74612775},sources:b},{id:"saturn",name:"Saturn",kind:"Gas giant",diameterKm:120536,distanceMkm:1432,nearestMkm:1357.6,farthestMkm:1506.5,yearDays:10747,spinHours:10.7,dayHours:10.7,tiltDeg:26.7,meanTempC:-140,pressureBar:null,moons:293,rings:!0,orbit:{a:9.53667594,e:.05386179,i:2.48599187,L:49.95424423,peri:92.59887831,node:113.66242448,rate:1222.49362201},sources:b},{id:"uranus",name:"Uranus",kind:"Ice giant",diameterKm:51118,distanceMkm:2867,nearestMkm:2732.7,farthestMkm:3001.4,yearDays:30589,spinHours:-17.2,dayHours:17.2,tiltDeg:97.8,meanTempC:-195,pressureBar:null,moons:29,rings:!0,orbit:{a:19.18916464,e:.04725744,i:.77263783,L:313.23810451,peri:170.9542763,node:74.01692503,rate:428.48202785},sources:b},{id:"neptune",name:"Neptune",kind:"Ice giant",diameterKm:49528,distanceMkm:4515,nearestMkm:4471.1,farthestMkm:4558.9,yearDays:59800,spinHours:16.1,dayHours:16.1,tiltDeg:28.3,meanTempC:-200,pressureBar:null,moons:16,rings:!0,orbit:{a:30.06992276,e:.00859048,i:1.77004347,L:-55.12002969,peri:44.96476227,node:131.78422574,rate:218.45945325},sources:b},{id:"pluto",name:"Pluto",kind:"Dwarf planet",diameterKm:2376,distanceMkm:5906.4,nearestMkm:4436.8,farthestMkm:7375.9,yearDays:90560,spinHours:-153.3,dayHours:153.3,tiltDeg:119.5,meanTempC:-225,pressureBar:1e-5,moons:5,rings:!1,orbit:{a:39.48211675,e:.2488273,i:17.14001206,L:238.92903833,peri:224.06891629,node:110.30393684,rate:145.20780515},sources:["factSheet","moonTable","plutoElements"]}];a.s(["U",0,a=>c.find(b=>b.id===a),"f",0,c])},9609,28515,a=>{a.s(["f",0,class{now=0;ring=1;next=4;flash(a,b=1){this.ring<.28||(this.now=Math.min(1.5,this.now+b),this.ring=.002,this.next=a+3+3.5*Math.random())}update(a,b,c=!0){c&&b>this.next&&this.flash(b,.45+.45*Math.random()),this.now*=Math.exp(-(2.1*a)),this.ring<1&&(this.ring=Math.min(1,this.ring+.55*a))}}],9609);var b=a.i(90072);a.s(["f",0,class{tapped;at;lean;seen;down;constructor(a){this.tapped=a,this.at=new b.wq,this.lean=new b.wq,this.seen=!1,this.down={x:0,y:0},this.move=a=>{"mouse"===a.pointerType&&(this.seen=!0,this.at.set(a.clientX/innerWidth*2-1,a.clientY/innerHeight*2-1))},this.press=a=>{this.down={x:a.clientX,y:a.clientY}},this.click=a=>{8>Math.hypot(a.clientX-this.down.x,a.clientY-this.down.y)&&this.tapped()},addEventListener("pointermove",this.move,{passive:!0}),addEventListener("pointerdown",this.press,{passive:!0}),addEventListener("click",this.click)}move;press;click;follow(a){this.lean.lerp(this.at,1-Math.exp(-(2.2*a)))}near(a,b,c){if(!this.seen)return 0;let d=(this.at.x+1)/2*innerWidth-a,e=(this.at.y+1)/2*innerHeight-b;return Math.exp(-(d*d+e*e)/(c*c))}dispose(){removeEventListener("pointermove",this.move),removeEventListener("pointerdown",this.press),removeEventListener("click",this.click)}}],28515)},92320,33150,a=>{var b=a.i(90072);let c=`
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
`;a.s(["E",0,c,"H",0,e,"K",0,d,"U",0,g,"g",0,f,"j",0,h,"k",0,i],33150);var j=a.i(95599);function k(a){let b=a>>>0;return()=>{let a=Math.imul((b=b+0x6d2b79f5>>>0)^b>>>15,1|b);return(((a=a+Math.imul(a^a>>>7,61|a)^a)^a>>>14)>>>0)/0x100000000}}function l(a){let b=a/100,c=b<=66?99.47*Math.log(b)-161.12:288.12*(b-60)**-.0755,d=b>=66?255:b<=19?0:138.52*Math.log(b-10)-305.04;return[b<=66?255:329.7*(b-60)**-.1332,c,d].map(a=>{let b=Math.min(255,Math.max(0,a))/255;return b<=.04045?b/12.92:((b+.055)/1.055)**2.4})}let m=[3600,4500,5600,6500,8500,11e3],n=[.16,.38,.6,.78,.91,1];function o(a){let b=1023&a;return((b=((b=((b=(b|b<<8)&0xff00ff)|b<<4)&0xf0f0f0f)|b<<2)&0x33333333)|b<<1)&0x55555555}a.s(["A",0,l,"I",0,k,"h",0,function(a,c){let d=k(c),e=new Float32Array(3*a),f=new Float32Array(3*a),g=new Float32Array(2*a);for(let b=0;b<a;){let a=2*d()-1,c=d()*Math.PI*2,h=Math.sqrt(1-a*a),i=h*Math.cos(c),j=h*Math.sin(c),k=.35*i+.62*j-.7*a;if(d()>.62+.38*Math.exp(-k*k*9))continue;let o=Math.min(1.9,((1-d())**(-1/1.75)-1+.25)*.035),p=d(),q=l(m[n.findIndex(a=>p<=a)]*(.94+.12*d()));e.set([i,j,a],3*b),f.set(q,3*b),g.set([o,1+.3*Math.min(2,Math.max(0,Math.log10(o/.1+1)))],2*b),b++}let p=[...Array(a).keys()],q=new Uint32Array(a);for(let b=0;b<a;b++){let[a,c,d]=e.subarray(3*b),f=Math.atan2(c,a)/Math.PI/2+.5,g=d/2+.5;q[b]=o(1023*f)|o(1023*g)<<1}p.sort((a,b)=>q[a]-q[b]);let r=(a,c)=>{let d=new Float32Array(a.length);return p.forEach((b,e)=>{for(let f=0;f<c;f++)d[e*c+f]=a[b*c+f]}),new b.VZ(d,c)},s=new b.Kx;s.instanceCount=a,s.setAttribute("position",new b.f5(new Float32Array(9),3)),s.setAttribute("aDir",r(e,3)),s.setAttribute("aColor",r(f,3)),s.setAttribute("aStar",r(g,2));let t=(0,j.n)(h,i,{transparent:!0,blending:b.tq,premultipliedAlpha:!0,side:2,uniforms:{uSize:{value:.62},uGain:{value:2.7},uTurn:{value:new b.hm},uHalf:{value:new b.wq(1,1)},uTime:{value:0},uTwinkle:{value:0}}}),u=new b.kE(s,t);return u.frustumCulled=!1,u.renderOrder=-10,u}],92320)},36163,a=>{let b={week:{label:"7 days",seconds:604800},hour:{label:"1 hour",seconds:3600},minute:{label:"1 minute",seconds:60}},c=new class{pace="week";date;constructor(a){this.date=a}get speed(){return 31558118.4/b[this.pace].seconds}get spinSpeed(){return Math.min(this.speed,1782)}get spinIsLimited(){return this.speed>1782}advance(a){this.date+=a*this.speed*1e3}turn(a,b){return b*this.spinSpeed/(3600*a)*Math.PI*2}}(Date.now());a.s(["U",0,c,"y",0,b])},23178,48244,a=>{var b=a.i(79291);let c=Math.PI/180,d=Date.UTC(2e3,0,1,12);function e(a,b){let d=(a.peri-a.node)*c,e=a.node*c,f=a.i*c,g=function(a,b){let c=a+b*Math.sin(a);for(let d=0;d<12;d++){let d=(c-b*Math.sin(c)-a)/(1-b*Math.cos(c));if(c-=d,1e-10>Math.abs(d))break}return c}(b,a.e),h=a.a*(Math.cos(g)-a.e),i=a.a*Math.sqrt(1-a.e*a.e)*Math.sin(g),j=Math.cos(d),k=Math.sin(d),l=Math.cos(e),m=Math.sin(e),n=Math.cos(f),o=Math.sin(f);return[(j*l-k*m*n)*h+(-k*l-j*m*n)*i,(j*m+k*l*n)*h+(-k*m+j*l*n)*i,k*o*h+j*o*i]}let f=(a,b)=>{let f;return e(a,(f=(a.L+a.rate*(b-d)/315576e7-a.peri)*c)-2*Math.round(f/(2*Math.PI))*Math.PI)};a.s(["a",0,function(a,b=0,c=360){return Array.from({length:c+1},(d,f)=>e(a,b-f/c*2*Math.PI))},"e",0,f,"z",0,function(a,b){let c=Math.hypot(...a);if(0===c)return a;let d=b?.17129274571179098:c**-.48;return[a[0]*d,a[1]*d,a[2]*d]}],48244);var g=a.i(92320);function h(a,b,c=0){let d=[Math.cos(b)*Math.cos(a),Math.cos(b)*Math.sin(a),Math.sin(b)],e=[-Math.sin(a),Math.cos(a),0],f=[d[1]*e[2]-d[2]*e[1],d[2]*e[0]-d[0]*e[2],d[0]*e[1]-d[1]*e[0]],g=Math.cos(c),i=Math.sin(c),j=e.map((a,b)=>-a*g+f[b]*i),k=f.map((a,b)=>a*g+e[b]*i);return[j[0],k[0],-d[0],j[1],k[1],-d[1],j[2],k[2],-d[2]]}a.s(["T",0,h,"X",0,function(){let a=Math.PI/180,b=266.405*a,c=-28.936*a,d=[192.8595*a,27.1283*a],e=h(b,c),f=[Math.cos(d[1])*Math.cos(d[0]),Math.cos(d[1])*Math.sin(d[0]),Math.sin(d[1])];return{ra:b,de:c,roll:Math.atan2(-(e[0]*f[0]+e[3]*f[1]+e[6]*f[2]),e[1]*f[0]+e[4]*f[1]+e[7]*f[2])}},"c",0,function(a){let b=new DataView(a);if(0x31535a4c!==b.getUint32(0,!0))throw Error("stars.bin is damaged");let c=b.getUint32(4,!0),d=new Float32Array(3*c),e=new Float32Array(3*c),f=new Float32Array(2*c);for(let a=0;a<c;a++){let c=8+6*a,h=b.getUint16(c,!0)/65535*Math.PI*2,i=(b.getUint16(c+2,!0)/65535-.5)*Math.PI,j=b.getUint8(c+4)/255*8.5-1.5,k=b.getUint8(c+5)/255*2.4-.4;d.set([Math.cos(i)*Math.cos(h),Math.cos(i)*Math.sin(h),Math.sin(i)],3*a);let l=4600*(1/(.92*k+1.7)+1/(.92*k+.62)),m=10**(-.4*(j-2.2)*.86),n=m/(1+.1*m);e.set((0,g.A)(Math.min(2e4,Math.max(2600,l))).map(a=>a*n),3*a),f.set([1+.42*Math.min(2.2,Math.max(0,Math.log10(n/.25))),Math.min(1,Math.max(0,(j+.5)/7.5))],2*a)}return{n:c,dir:d,colour:e,light:f}},"d",0,function(a){let[c,d,e]=f(b.f.find(a=>"earth"===a.id).orbit,a),g=23.44*Math.PI/180;return Math.atan2(d*Math.cos(g)-e*Math.sin(g),c)}],23178)},50624,a=>{let b=[.35,.7,1,1.25],c=a=>Math.min(255,255*Math.cbrt(a/90)+.5);a.s(["O",0,b,"l",0,90,"t",0,function(a,d,e,f,g){let h=new Float32Array(e*e*e),i=new Float32Array((d+1)*3),j=(e/f)**3,k=(.5*e+2)**2,l=e*e,m=b[g]*e,n=new Int32Array(f),o=new Float32Array(f);for(let a=0;a<f;a++){let b=(a+.5)/f*d-.5,c=Math.floor(b);n[a]=(c+d)%d,o[a]=b-c}for(let b=0;b<f;b++){let c=n[b],g=(c+1)%d,j=o[b],p=(b+.5)/f*e;for(let b=0;b<f;b++){let q=n[b],r=(q+1)%d,s=o[b],t=(b+.5)/f*e;if((t-e/2)**2+(p-e/2)**2>(.62*e)**2)continue;let u=(1-s)*(1-j),v=s*(1-j),w=(1-s)*j,x=s*j;for(let b=0;b<=d;b++){let e=b%d*d*d*4,f=e+(q*d+c)*4,h=e+(r*d+c)*4,j=e+(q*d+g)*4,k=e+(r*d+g)*4;for(let c=0;c<3;c++)i[3*b+c]=(a[f+c]*u+a[h+c]*v+a[j+c]*w+a[k+c]*x)*m}for(let a=0;a<f;a++){let b=3*n[a],c=o[a],d=1-c,g=(a+.5)/f*e+i[b]*d+i[b+3]*c-.5,j=t+i[b+1]*d+i[b+4]*c-.5,m=p+i[b+2]*d+i[b+5]*c-.5,q=g-e/2,r=j-e/2,s=m-e/2;if(q*q+r*r+s*s>k)continue;let u=Math.floor(g),v=Math.floor(j),w=Math.floor(m);if(u<0||v<0||w<0||u>e-2||v>e-2||w>e-2)continue;let x=g-u,y=j-v,z=m-w,A=1-x,B=(w*e+v)*e+u,C=(1-y)*(1-z),D=y*(1-z),E=(1-y)*z,F=y*z;h[B]+=A*C,h[B+1]+=x*C,h[B+e]+=A*D,h[B+e+1]+=x*D,h[B+l]+=A*E,h[B+l+1]+=x*E,h[B+l+e]+=A*F,h[B+l+e+1]+=x*F}}}let p=a=>{for(let b of[1,e,l])!function(a,b,c){let d=2*b,e=a.length-d,f=c?.375:.5,g=.0625*!!c,h=a.slice(0,d);for(let c=d,i=0;c<e;c++){let e=h[i],j=h[i<b?i+b:i-b],k=a[c];h[i]=k,a[c]=k*f+(j+a[c+b])*.25+(e+a[c+d])*g,++i===d&&(i=0)}}(h,b,a)};e>200&&p(!1);let q=new Uint8Array(h.length);for(let a=0;a<q.length;a++)q[a]=c(h[a]*j);p(!0),p(!0);for(let a=0;a<q.length;a++){let b=h[a]*j,d=Math.min(1,Math.max(0,(b-.5)/2)),e=d*d*(3-2*d);e<1&&(q[a]=c(b)*(1-e)+q[a]*e)}return q}])},58378,a=>{let b=`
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
`;a.s(["K",0,b,"W",0,d,"b",0,e,"r",0,c])}]);})()