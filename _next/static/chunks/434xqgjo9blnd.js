(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,68860,a=>{let b;var c=a.i(90072);a.s(["f",0,function(){if(b)return b;let a=new Float32Array(262144),d=new Uint8Array(1048576),e=new Float32Array(12288),f=7,g=()=>{let a=Math.imul((f=f+0x6d2b79f5|0)^f>>>15,1|f);return(((a=a+Math.imul(a^a>>>7,61|a)^a)^a>>>14)>>>0)/0x100000000};for(let a=0;a<e.length;a+=3){let b=2*g()-1,c=2*g()*Math.PI,d=Math.sqrt(1-b*b);e[a]=d*Math.cos(c),e[a+1]=d*Math.sin(c),e[a+2]=b}let h=a=>a*a*a*(a*(6*a-15)+10);for(let b=0,c=0;b<64;b++)for(let d=0;d<64;d++)for(let f=0;f<64;f++){let g=[(f+.5)*.25,(d+.5)*.25,(b+.5)*.25],i=g.map(Math.floor),j=g.map((a,b)=>a-i[b]),k=j.map(h),l=0;for(let a=0;a<8;a++){let b=[1&a,a>>1&1,a>>2],c=((i[2]+b[2])%16*256+(i[1]+b[1])%16*16+(i[0]+b[0])%16)*3;l+=(e[c]*(j[0]-b[0])+e[c+1]*(j[1]-b[1])+e[c+2]*(j[2]-b[2]))*(b[0]?k[0]:1-k[0])*(b[1]?k[1]:1-k[1])*(b[2]?k[2]:1-k[2])}a[c++]=1.35*l}let i=a=>Math.min(255,Math.max(0,Math.round((.5*a+.5)*255))),j=(b,c,d)=>a[((63&d)*64+(63&c))*64+(63&b)];for(let a=0,b=0;a<64;a++)for(let c=0;c<64;c++)for(let e=0;e<64;e++)for(let[f,g,h]of(d[b++]=i(j(e,c,a)),[[1,0,0],[0,1,0],[0,0,1]]))d[b++]=i((j(e+f,c+g,a+h)-j(e-f,c-g,a-h))/2);let k=new c.HY(d,64,64,64);return k.format=c.W1,k.type=c.Zi,k.minFilter=c._j,k.magFilter=c.VV,k.generateMipmaps=!0,k.wrapS=k.wrapT=k.wrapR=c.FP,k.unpackAlignment=1,k.needsUpdate=!0,b={value:k}}])},17055,a=>{var b=a.i(90072);let c=360/65536;function d(a,b,d,e){let f=(a*c-180)*Math.PI/180,g=(b*c-90)*Math.PI/180;d[e]=Math.cos(g)*Math.cos(f),d[e+1]=Math.cos(g)*Math.sin(f),d[e+2]=Math.sin(g)}var e=a.i(54741),f=a.i(53954),g=a.i(95599),h=a.i(68860),i=a.i(92320),j=a.i(76740),k=a.i(47230),l=a.i(30867);let m=.439453*Math.PI/180;class n extends l.B{id="earth";view=e.f.earth;mesh;moon;sets=[];trash=[];spin=0;drift=0;turnQ=new b.as;inverse=new b.nd;sun=new b.cE(...e.f.earth.sun).normalize();gone=!1;close=null;driftAt=[0,0];constructor(a){super(a);let c=a.quality,d=(0,g.n)(j.h,j.W,{transparent:!0,blending:b.UM,blendEquation:b.qR,blendSrc:b.Vt,blendDst:b.oL,side:b.tw,defines:{AIR_STEPS:c.airSteps,CLOUD_SIZE:`${c.clouds}.0`},uniforms:{uCam:{value:new b.cE},uSun:{value:new b.cE},uSurf:{value:null},uData:{value:null},uCloud:{value:null},uDepthTable:{value:function(){let a=new Uint16Array(32768);for(let c=0;c<64;c++){let d=1+(c+.5)/64*(1.0157-1);for(let e=0;e<256;e++){let f=(e+.5)/256*2-1,g=Math.sign(f)*f*f,h=d*g,i=-h+Math.sqrt(h*h-d*d+1.0157*1.0157),j=0,k=0;for(let a=0;a<64;a++){let b=(a/64)**2*i,c=((a+1)/64)**2*i,e=(b+c)/2,f=Math.max(0,Math.sqrt(d*d+e*e+2*d*g*e)-1);j+=Math.exp(-f/.00126)*(c-b),k+=Math.exp(-f/19e-5)*(c-b)}a[(256*c+e)*2]=b.km.toHalfFloat(j),a[(256*c+e)*2+1]=b.km.toHalfFloat(k)}}let c=new b.U7(a,256,64,b.V9,b.HN);return c.minFilter=c.magFilter=b.VV,c.needsUpdate=!0,c}()},uGrainBlock:(0,h.f)(),uTime:{value:0},uFlash:{value:0},uDrift:{value:new b.wq(1,0)},uGain:{value:this.view.gain},uSlip:{value:new b.$h(1,0,1,0)},...a.close.uniforms}});this.mesh=new b.kE(new b.Pg(1.06,4),d),this.mesh.frustumCulled=!1,this.moon=new k.f(a,{kind:"moon",place:new b.cE(4.52,3.32,-20),radius:.381,sun:new b.cE(-.8,.12,.48),facing:(0,l.N)(2,0,-10),gain:.7}),this.scene.add(this.mesh,this.moon.mesh)}async prepare(){let{surfaces:a,quality:e}=this.maker,[h,k]=await Promise.all(["data/coastlines.bin","data/city-lights.bin"].map(async a=>{let b=await fetch(`/${a}`);if(!b.ok)throw Error(`Could not load ${a}`);return b.arrayBuffer()}));if(this.gone)return;let l=function(a){let b=new DataView(a),c=new Uint8Array(a);if(0x31435a4c!==b.getUint32(0,!0))throw Error("coastlines.bin is damaged");let e=b.getUint32(4,!0),f=b.getUint32(8,!0),g=12,h=()=>{let a=0,b=0,d;do a|=(127&(d=c[g++]))<<b,b+=7;while(128&d)return a},i=()=>{let a=h();return 1&a?-(a+1>>1):a>>1},j=new Float32Array(9*f),k=new Float32Array(6*f),l=0,m=0;for(let a=0;a<e;a++){let a=h(),b=new Int32Array(a),c=new Int32Array(a),e=0,f=0;for(let d=0;d<a;d++)b[d]=e+=i(),c[d]=f+=i();for(let e=0;e<a;e++){let f=(e+1)%a;d(b[0],c[0],j,l),d(b[e],c[e],j,l+3),d(b[f],c[f],j,l+6),l+=9,(b[e]!==b[f]||0!==b[e]&&65536!==b[e])&&(0!==c[e]||0!==c[f])&&(b[e]!==b[f]||c[e]!==c[f])&&(d(b[e],c[e],k,m),d(b[f],c[f],k,m+3),m+=6)}}return{edges:l/9,fill:j,lines:k.slice(0,m),lineCount:m/6}}(h),n=function(a,b){let e=new DataView(a);if(0x314c5a4c!==e.getUint32(0,!0))throw Error("city-lights.bin is damaged");let f=e.getUint32(4,!0),g=new Float32Array(5*f*3),h=new Float32Array(5*f*2),i=()=>Math.sqrt(-2*Math.log(1-b()))*Math.cos(2*Math.PI*b());for(let a=0;a<f;a++){let f=8+5*a,j=e.getUint16(f,!0),k=e.getUint16(f+2,!0),l=e.getUint8(f+4)/255,m=1/Math.max(.15,Math.cos((k*c-90)*Math.PI/180));for(let c=0;c<5;c++){let e=5*a+c,f=0===c,n=1===c?0:(4+9*l)*(.5+2.2*b()**3);d(j+(f?0:i()*n*m),k+(f?0:i()*n),g,3*e),h[2*e]=f?l*l*.012:(.22+.8*l)*(.06+1.6*b()**5)*(1===c?1.5:.9),h[2*e+1]=f?.0036:66e-5+2e-4*l}}return{count:5*f,place:g,light:h}}(k,(0,i.I)(3)),p=(a,c,d)=>{let e=new b.Kx;return e.setAttribute("position",new b.f5(new Float32Array(3*a),3)),c&&e.setIndex(c),e.instanceCount=d,this.trash.push(e),e},q=p(3,null,l.edges),r=new b.hC(l.fill,9);q.setAttribute("aPivot",new b.Zq(r,3,0)),q.setAttribute("aFrom",new b.Zq(r,3,3)),q.setAttribute("aTo",new b.Zq(r,3,6));let s=p(4,[0,1,2,2,1,3],l.lineCount),t=new b.hC(l.lines,6);s.setAttribute("aFrom",new b.Zq(t,3,0)),s.setAttribute("aTo",new b.Zq(t,3,3));let u=p(4,[0,1,2,2,1,3],n.count);u.setAttribute("aFrom",new b.VZ(n.place,3)),u.setAttribute("aLight",new b.VZ(n.light,2));let v=()=>({uFace:{value:0}}),w=f.L,x={fill:(0,g.n)(j.k,j.O,{side:b.Vs,transparent:!0,blending:b.UM,blendEquation:b.qR,blendSrc:b._k,blendDst:b.DB,uniforms:v()}),dist:(0,g.n)(j.n,j.S,{side:b.Vs,transparent:!0,blending:b.UM,blendEquation:b.Tv,blendSrc:b.Vt,blendDst:b.Vt,uniforms:{...v(),uReach:{value:m}}}),city:(0,g.n)(j.N,j.B,{side:b.Vs,transparent:!0,blending:b.UM,blendEquation:b.qR,blendSrc:b.Vt,blendDst:b.Vt,uniforms:v()}),land:(0,g.n)(j.K,j.M,{uniforms:{...w(),uFrom:{value:new b.wq}}}),cloud:(0,g.n)(j.K,j.w,{uniforms:w()}),colour:(0,g.n)(j.K,j.t,{defines:{PACK_COLOR:1},uniforms:{...w(),uLand:{value:null}}}),data:(0,g.n)(j.K,j.t,{uniforms:{...w(),uFill:{value:null},uDist:{value:null},uCity:{value:null}}}),near:(0,g.n)(j.K,j.Z,{uniforms:{...w(),uDriftAt:{value:new b.wq(1,0)}}})};if(this.trash.push(...Object.values(x)),await Promise.all([a.compile(x.land),a.compile(x.cloud),a.compile(x.colour),a.compile(x.data),a.compile(x.near),a.compile(x.fill,q),a.compile(x.dist,s),a.compile(x.city,u)]),this.gone)return;let y=(c,d)=>{let e={surf:a.cube(c),data:a.cube(c),cloud:a.cube(d,b.Tr,b.HN)};this.sets.push(e);let f={land:a.pair(c+2,c+2),fill:a.flat(c,c,b.Tr,b.Zi),dist:a.flat(c,c,b.Tr,b.Zi),city:a.flat(c,c,b.Tr,b.HN)},g=()=>{x.land.uniforms.uSize.value=x.colour.uniforms.uSize.value=x.data.uniforms.uSize.value=c,x.cloud.uniforms.uSize.value=d,x.land.uniforms.uEdge.value=x.data.uniforms.uEdge.value=1,x.colour.uniforms.uLand.value=f.land.land.texture,x.data.uniforms.uHeight.value=f.land.high.texture,x.data.uniforms.uCells.value.set(c+2,c+2),x.data.uniforms.uFill.value=f.fill.texture,x.data.uniforms.uDist.value=f.dist.texture,x.data.uniforms.uCity.value=f.city.texture},h=[];for(let b=0;b<6;b++)h.push({cost:1,run:()=>{for(let a of[x.fill,x.dist,x.city])a.uniforms.uFace.value=b;a.draw(x.fill,f.fill,0,void 0,q,0),a.draw(x.dist,f.dist,0,void 0,s,1),a.draw(x.city,f.city,0,void 0,u,0)}}),h.push(...a.tiles(x.land,f.land,0,c+2,c+2,1,()=>{g(),x.land.uniforms.uFace.value=b})),h.push(...a.tiles(x.colour,e.surf,b,c,c,.1,g)),h.push(...a.tiles(x.data,e.data,b,c,c,.05,g)),h.push(...a.tiles(x.cloud,e.cloud,b,d,d,.7,g));h.push(a.shrinkCopies(e.surf),a.shrinkCopies(e.data),a.shrinkCopies(e.cloud)),h.push({cost:.1,run:()=>{let a=this.mesh.material.uniforms;for(a.uSurf.value=e.surf.texture,a.uData.value=e.data.texture,a.uCloud.value=e.cloud.texture,Object.values(f).forEach(a=>a.dispose());this.sets[0]!==e;)o(this.sets.shift());this.visible=!0}}),this.queue(h)};y(256,256),this.close={steps:[{material:x.land,to:"land",cost:1.8},{material:x.near,to:"data",cost:1.3}],turn:this.mesh.quaternion,oval:1,begin:a=>{this.driftAt[a]=this.drift,x.near.uniforms.uDriftAt.value.set(Math.cos(this.drift),Math.sin(this.drift))}},await this.moon.prepare(a=>this.queue(a)),this.gone||y(e.earth,e.clouds)}subject(){return this.visible?this.close:null}clean(){this.trash.forEach(a=>a.dispose()),this.trash=[]}update({camera:a,dt:c,tall:d,near:e,time:f,flash:g,pose:h,alone:i,sun:j,dim:k=1}){this.spin+=(0,l.K)("earth",c)*(0,l.E)(e),this.drift+=35e-5*c;let m=this.view;this.turnQ.setFromAxisAngle(new b.cE(0,0,1),this.spin),h?this.mesh.quaternion.copy(h):this.mesh.quaternion.copy((0,l.N)(m.lat,m.lon,d?m.tall.roll:m.wide.roll)).multiply(this.turnQ),this.mesh.updateMatrixWorld(!0);let n=this.mesh.material.uniforms;n.uCam.value.copy(a.position).applyMatrix4(this.inverse.copy(this.mesh.matrixWorld).invert()),n.uSun.value.copy(j??this.sun).applyQuaternion(this.mesh.quaternion.clone().invert()),n.uGain.value=m.gain*k,n.uDrift.value.set(Math.cos(this.drift),Math.sin(this.drift));let[o,p]=this.maker.close.order.map(a=>a<0?0:this.drift-this.driftAt[a]);n.uSlip.value.set(Math.cos(o),Math.sin(o),Math.cos(p),Math.sin(p)),n.uTime.value=f%3600,n.uFlash.value=g,this.moon.update(a,a.position.length(),i)}dispose(){this.gone=!0,this.maker.queue.drop(this.jobs),this.clean(),this.sets.forEach(o),this.moon.dispose(),this.mesh.material.uniforms.uDepthTable.value.dispose(),this.mesh.material.dispose(),this.mesh.geometry.dispose()}}function o(a){a.surf.dispose(),a.data.dispose(),a.cloud.dispose()}a.s(["Earth",0,n],17055)},47230,a=>{var b=a.i(90072),c=a.i(95599),d=a.i(76740),e=a.i(58378);let f=`
${e.K}
${e.r}
${e.W}
uniform float uSize;
out vec4 outColor;
const vec4 MA[14] = vec4[14](vec4(33,-16,17,18),vec4(28,17,10,11),vec4(8,31,11,13),vec4(17,59,6.5,8),vec4(-8,51,11,7),vec4(-15,35,5.5,5.5),vec4(-24,-39,6.5,6.5),vec4(-21,-17,10,12),vec4(18,-57,22,15),vec4(-3,-45,10,14),vec4(56,1,4,28),vec4(7,-31,7,9),vec4(13,3,4,5),vec4(-10,-23,6,7));
const float MB[14] = float[14](1.,1.,1.,1.,.95,.9,1.,.95,.95,.9,.75,.7,.8,.85);
const vec4 RA[6] = vec4[6](vec4(-43,-11,.62,3),vec4(10,-20,.20,5),vec4(8,-38,.15,7),vec4(23.7,-47.5,.10,9),vec4(-9,61,.13,2),vec4(16,30,.05,4));
const float RB[6] = float[6](.85,.6,.6,.9,.6,.4);
float rays(vec3 p, vec4 R) {
  vec3 c = LL(R.x, R.y); float d = acos(clamp(dot(p, c), -1.0, 1.0));
  if (d > R.z * 4.0) return 0.0;
  vec3 t = normalize(cross(vec3(0, 0, 1), c)), b = cross(c, t); float an = atan(dot(p, b), dot(p, t));
  vec2 k = vec2(cos(an), sin(an));
  float n = noise(vec3(k.x * 4.5 + R.w, k.y * 4.5, R.w * 1.7)) + 0.6 * noise(vec3(k.x * 13.0 + R.w, k.y * 13.0, 4.0)) + 0.35 * noise(vec3(k.x * 30.0, k.y * 30.0 + R.w, d * 9.0));
  return ss(-0.05, 0.75, n) * exp(-d / R.z) * (1.0 + 0.5 * fbm(p * 30.0, 3, 0.6)) + exp(-d * d / (R.z * R.z * 0.05)) * 0.7;
}
void main() {
  vec3 p = normalize(cubeDir((gl_FragCoord.xy - 1.0) / uSize * 2.0 - 1.0));
  vec3 w = normalize(p + warp3(p * 4.0, vec3(9, 1, 4), vec3(3, 8, 2), 5, 0.5) * 0.16);
  float m = 0.0, fr = 0.0, no = 0.0, h = 0.0;
  for (int i = 0; i < 14 + uZero; i++) m = max(m, ss(0.30, 0.52, blob(w, MA[i].x, MA[i].y, MA[i].z, MA[i].w)) * MB[i]);
  float k = 1.0 - 0.86 * m;
  h += craters(p, 3.2, 11u, 0.55 * k + 0.03, no) * 0.55 * (1.0 - 0.7 * m);
  h += craters(p, 7.0, 12u, 0.7 * k + 0.05, no) * 0.8;
  h += craters(p, 16.0, 13u, 0.75 * k + 0.1, fr) * 0.9;
  h += craters(p, 38.0, 14u, 0.7 * k + 0.16, fr);
  h += fbm(p * 24.0, 6, 0.55) * 0.0035 * (1.0 - 0.75 * m) - m * 0.004;
  float n = fbm(p * 9.0, 7, 0.6), n2 = fbm(p * 3.0, 4, 0.5);
  float a = mix(0.150 * (1.0 + 0.55 * n + 0.2 * n2), 0.060 * (1.0 + 0.5 * n), m), r = 0.0;
  for (int i = 0; i < 6 + uZero; i++) r += rays(p, RA[i]) * RB[i];
  outColor = vec4(a + 0.115 * cl(r) + 0.05 * cl(fr), 0.0, 0.0, h);
}
`,g=`
${e.K}
${e.W}
uniform float uSize;
uniform sampler2D uLand;
out vec4 outColor;
vec3 at(ivec2 q) { return normalize(cubeDir((vec2(q) + 0.5) / uSize * 2.0 - 1.0)); }
void main() {
  ivec2 q = ivec2(gl_FragCoord.xy);
  vec3 n = at(q), tx = at(q + ivec2(1, 0)) - at(q - ivec2(1, 0)), ty = at(q + ivec2(0, 1)) - at(q - ivec2(0, 1));
  float hx = texelFetch(uLand, q + ivec2(2, 1), 0).a - texelFetch(uLand, q + ivec2(0, 1), 0).a;
  float hy = texelFetch(uLand, q + ivec2(1, 2), 0).a - texelFetch(uLand, q + ivec2(1, 0), 0).a;
  vec3 g = (hx * cross(ty, n) + hy * cross(n, tx)) / dot(n, cross(tx, ty));
  vec3 T = normalize(cross(abs(n.z) < 0.9999 ? vec3(0, 0, 1) : vec3(1, 0, 0), n));
  outColor = vec4(sqrt(cl(texelFetch(uLand, q + 1, 0).r)), clamp(vec2(dot(g, T), dot(g, cross(n, T))) * 0.4, -0.5, 0.5) + 0.5, 1.0);
}
`,h=`
${e.K}
in vec3 vP;
uniform vec3 uCam, uSun;
uniform samplerCube uSurf;
uniform float uGain;
out vec4 outColor;
void main() {
  vec3 o = uCam, d = normalize(vP - uCam), s = uSun;
  float b = dot(o, d); vec3 near = o - d * b; float rc = length(near), px = max(fwidth(rc), 1e-6);
  float cover = cl((1.0 - rc) / px + 0.5);
  vec3 N = normalize(o + d * (-b - sqrt(max(1.0 - rc * rc, 0.0))));
  float mu = max(dot(N, -d), 0.0), g0 = dot(N, s);
  const vec3 SUN = vec3(3.1, 3.03, 2.95);
#ifdef MOON
  vec4 M = texture(uSurf, N);
  vec3 T = normalize(cross(vec3(0.0, 0.0, 1.0), N) + vec3(1e-5, 0.0, 0.0)); vec2 sl = (M.gb - 0.5) / 0.4 * 0.72;
  float nl = max(dot(normalize(N - T * sl.x - cross(N, T) * sl.y), s), 0.0) * ss(-0.03, 0.05, g0);
  float f = (1.24 * nl / (nl + mu + 0.02) + 0.38 * nl) * ss(0.0, 0.08, g0);
  vec3 c = M.r * M.r * vec3(1.0, 0.955, 0.89) * SUN * f * 1.9;
  outColor = vec4(c * uGain * cover, cover);
#else
  float la = asin(clamp(N.z, -1.0, 1.0));
  vec3 a = mix(C(214., 160., 82.), C(226., 178., 102.), ss(-0.4, 0.6, la));
  vec3 c = a * SUN * pow(cl(g0), 0.92) * pow(mu + 0.02, 0.24) * ss(-0.02, 0.12, g0) * 0.42;
  // Titan's high blue haze
  float lit = ss(-0.35, 0.5, dot(normalize(near), s)), halo = exp(-max(rc - 1.0, 0.0) / 0.045 * 2.2) * lit * 0.42;
  outColor = vec4(mix(C(190., 150., 200.) * halo, c, cover) * uGain, mix(halo, 1.0, cover));
#endif
}
`;a.s(["f",0,class{maker;options;mesh;surface;inverse;constructor(a,e){this.maker=a,this.options=e,this.inverse=new b.nd;let f=(0,c.n)(d.h,h,{transparent:!0,blending:b.UM,blendEquation:b.qR,blendSrc:b.Vt,blendDst:b.oL,side:b.tw,defines:"moon"===e.kind?{MOON:1}:{},uniforms:{uCam:{value:new b.cE},uSun:{value:new b.cE},uSurf:{value:null},uGain:{value:e.gain}}});this.mesh=new b.kE(new b.Pg(1.2,3),f),this.mesh.position.copy(e.place),this.mesh.scale.setScalar(e.radius),this.mesh.quaternion.copy(e.facing),this.mesh.frustumCulled=!1,this.mesh.visible="moon"!==e.kind,this.mesh.updateMatrixWorld(!0),this.inverse.copy(this.mesh.matrixWorld).invert(),f.uniforms.uSun.value.copy(e.sun).normalize().applyQuaternion(e.facing.clone().invert())}async prepare(a){if("moon"!==this.options.kind)return;let b=this.maker.surfaces,e=(0,c.n)(d.K,f,{uniforms:{uFace:{value:0},uSize:{value:256}}}),h=(0,c.n)(d.K,g,{uniforms:{uFace:{value:0},uSize:{value:256},uLand:{value:null}}});await Promise.all([b.compile(e),b.compile(h)]);let i=b.flat(258,258),j=b.cube(256);this.surface=j,h.uniforms.uLand.value=i.texture;let k=[];for(let a=0;a<6;a++)k.push(...b.tiles(e,i,0,258,258,2,()=>{e.uniforms.uFace.value=a})),k.push(...b.tiles(h,j,a,256,256,.05));k.push(b.shrinkCopies(j),{cost:.1,run:()=>{this.mesh.material.uniforms.uSurf.value=j.texture,this.mesh.visible=!0,[e,h,i].forEach(a=>a.dispose())}}),a(k)}update(a,b,c=!1){this.mesh.visible=("moon"!==this.options.kind||!!this.mesh.material.uniforms.uSurf.value)&&!c,this.mesh.renderOrder=a.position.distanceTo(this.mesh.position)>b?-1:1,this.mesh.material.uniforms.uCam.value.copy(a.position).applyMatrix4(this.inverse)}dispose(){this.surface?.dispose(),this.mesh.material.dispose(),this.mesh.geometry.dispose()}}],47230)}]);})()