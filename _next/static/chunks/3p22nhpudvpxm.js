(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,47370,a=>{var b=a.i(90072),c=a.i(54741),d=a.i(95599),e=a.i(92320),f=a.i(58378);let g=`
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
uniform mat3 uSky; uniform vec2 uSpot;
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

/** A clump of hotter gas on its round through the disc, with a tail behind it. Real ones have been seen around the hole in our galaxy. */
float hot(float r, float ph) {
  float a = mod(uSpot.x - ph, 2.0 * PI), front = (2.0 * PI - a) * 4.0, x = (r - 5.2 + 0.25 * a) / 0.95, y = (r - 5.2) / 0.95;
  return (exp(-x * x - a * 1.5) + exp(-y * y - front * front)) * uSpot.y;
}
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
  float ang = atan(er.z, er.x), de = streaks(r, ang, w), spot = hot(r, ang);
  float prof = pow(r / 3.0, -2.1) * pow(max(0.0, 1.0 - sqrt(3.0 / r)), 0.55) * 3.6;
  float a = cl((0.22 + 0.95 * de) * ss(15.5, 9.5, r) * ss(3.0, 3.35, r) * 1.15);
  vec3 c = glow(6600.0 * pow(r / 4.2, -0.62) * gg * (1.0 + 0.35 * spot)) * prof * pow(gg, 3.4) * (0.25 + 1.25 * de + 1.6 * spot) * 3.1;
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
  return glow(3800.0 + 6500.0 * rnd(s)) * m * 1.7 * dim * exp(-q2 * 0.9);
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
    // the sky turns behind the hole, so its stars slide around the shadow
    d = uSky * d;
    float m = textureLod(uBand, d, 0.0).r;
    c += tr * (stars(d, sg, dim) + m * m * 2.0 * vec3(0.050, 0.043, 0.037)) * ss(uCritical, uCritical + uPixel * 1.5, al);
  }
  outColor = vec4(min(c, vec3(60.0)) * uGain, 1.0);
}
`;var k=a.i(76740);let l={width:512,height:320,phiMax:9.6,right:1.25};function m(a){let b=1/a;return Math.asin(Math.min(1,b/Math.sqrt(4/27+b*b*b)))}var n=a.i(30867);class o extends n.B{id="black-hole";mesh;paths=new Float32Array(l.width*l.height*2);escape=new Float32Array(l.width);escapeRG=new Float32Array(2*l.width);pathMap;escapeMap;glowMap;disc;band;solvedAt=0;float;trash=[];toDisc=new b.as;back=new b.hm;gone=!1;constructor(a,f){super(a),this.float=f;let g=(a,c)=>{let d=new b.U7(f?new Float32Array(a*c*2):new Uint16Array(a*c*2),a,c,b.V9,f?b.h5:b.HN);return d.minFilter=d.magFilter=b.VV,d};this.pathMap=g(l.width,l.height),this.escapeMap=g(l.width,1);let h=new Uint16Array(1024);for(let a=0;a<256;a++){let c=(0,e.A)(1500+(a+.5)/256*11e3);h.set([...c.map(a=>b.km.toHalfFloat(a)),b.km.toHalfFloat(1)],4*a)}this.glowMap=new b.U7(h,256,1,b.W1,b.HN),this.glowMap.minFilter=this.glowMap.magFilter=b.VV,this.glowMap.needsUpdate=!0;let[k,m]=a.quality.disc;this.disc=a.surfaces.sheet(k,m,b.Tr,b.Zi,!0),this.band=a.surfaces.cube(256,b.Tr,b.Zi);let n=(0,d.n)(i,j,{defines:{SUBS:a.quality.ringSamples,PHI_MAX:l.phiMax.toFixed(4),RIGHT:l.right.toFixed(4),DISC_TEXELS:`${k}.0`},uniforms:{uUnproject:{value:new b.nd},uCam:{value:new b.cE},uView:{value:new b.hm},uPath:{value:this.pathMap},uEscape:{value:this.escapeMap},uDisc:{value:this.disc.texture},uGlow:{value:this.glowMap},uBand:{value:this.band.texture},uSky:{value:new b.hm},uSpot:{value:new b.wq},uCritical:{value:0},uPixel:{value:.001},uGain:{value:c.f["black-hole"].gain},uClock:{value:new b.$h(0,0,1,0)}}});this.mesh=new b.kE((0,d.q)(),n),this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}async prepare(){let a=this.maker.surfaces,[c,e]=this.maker.quality.disc,f=(0,d.n)(k.K,g,{uniforms:{uSizes:{value:new b.wq(c,e)}}}),i=(0,d.n)(k.K,h,{uniforms:{uFace:{value:0},uSize:{value:256}}});if(this.trash.push(f,i),await Promise.all([a.compile(f),a.compile(i)]),this.gone)return;let j=[];this.disc.texture.generateMipmaps=!1;let l=a.tiles(f,this.disc,0,c,e,.4),m=l[l.length-1];l[l.length-1]={cost:m.cost,run:()=>{this.disc.texture.generateMipmaps=!0,m.run()}},j.push(...l);for(let b=0;b<6;b++)j.push(...a.tiles(i,this.band,b,256,256,.5));j.push(a.shrinkCopies(this.band),{cost:.1,run:()=>{this.visible=!0,this.trash.forEach(a=>a.dispose()),this.trash=[]}}),this.queue(j)}solve(a){if(!(Math.abs(a-this.solvedAt)<2e-4*a)){this.solvedAt=a,function(a,b,c){let{width:d,height:e,phiMax:f,right:g}=l,h=m(a),i=f/e,j=1/a;for(let a=0;a<d;a++){let f=(a+.5)/d*2-1,k=j,l=j/Math.tan(Math.max(1e-5,h+(f<0?h:g)*f*f*f)),m=-1,n=!1,o=a=>{let b=l,c=1.5*k*k-k,d=k+a/2*b,e=l+a/2*c,f=1.5*d*d-d,g=k+a/2*e,h=l+a/2*f,i=1.5*g*g-g,j=k+a*h,m=l+a*i,n=1.5*j*j-j;k+=a/6*(b+2*e+2*h+m),l+=a/6*(c+2*f+2*i+n)};for(let c=0;c<e;c++){let e=k,f=l;if(!n){if(o(0===c?i/2:i),m<0&&k<=0){let a=0===c?i/2:i;m=(0===c?0:(c-.5)*i)+e/(e-k)*a}k>1.4&&(n=!0,k=1.4,l=f)}m>=0&&(n=!0,k=Math.max(-.4,e+Math.min(l,-.02)*i));let g=(c*d+a)*2;b[g]=k,b[g+1]=l}c[a]=m}let k=f;for(let a=d-1;a>=0;a--)c[a]>0?k=c[a]:c[a]=k}(a,this.paths,this.escape);for(let a=0;a<l.width;a++)this.escapeRG[2*a]=this.escape[a];if(this.float)this.pathMap.image.data.set(this.paths),this.escapeMap.image.data.set(this.escapeRG);else{let a=this.pathMap.image.data,c=this.escapeMap.image.data;for(let c=0;c<a.length;c++)a[c]=b.km.toHalfFloat(this.paths[c]);for(let a=0;a<c.length;a++)c[a]=b.km.toHalfFloat(this.escapeRG[a])}this.pathMap.needsUpdate=this.escapeMap.needsUpdate=!0}}update({camera:a,time:d,pixel:e,tall:f,sky:g,flash:h}){let i=c.f["black-hole"],j=this.mesh.material.uniforms;this.solve(a.position.length());let k=i.lat*Math.PI/180,l=(f?i.tall.roll:i.wide.roll)*Math.PI/180;this.toDisc.setFromAxisAngle(new b.cE(1,0,0),-k).multiply(new b.as().setFromAxisAngle(new b.cE(0,0,1),l)),j.uCam.value.copy(a.position).applyQuaternion(this.toDisc),j.uView.value.setFromMatrix4(new b.nd().makeRotationFromQuaternion(this.toDisc).multiply(new b.nd().extractRotation(a.matrixWorld))),j.uUnproject.value.copy(a.projectionMatrixInverse),j.uCritical.value=m(a.position.length()),j.uPixel.value=e,j.uSky.value.setFromMatrix4(new b.nd().makeRotationFromQuaternion(this.toDisc.clone().invert())).premultiply(this.back.copy(g).transpose()),j.uSpot.value.set(.2*d%(2*Math.PI),.38+.1*Math.sin(1.1*d)+1.1*h);let n=d/26%1,o=(n+.5)%1,p=Math.sin(Math.PI*n),q=Math.sin(Math.PI*o);j.uClock.value.set((n-.5)*26*2.2,(o-.5)*26*2.2+211,p,q)}dispose(){this.gone=!0,this.maker.queue.drop(this.jobs),[...this.trash,this.pathMap,this.escapeMap,this.glowMap,this.disc,this.band,this.mesh.material,this.mesh.geometry].forEach(a=>a.dispose())}}a.s(["BlackHole",0,o],47370)},30867,a=>{var b=a.i(90072);a.s(["B",0,class{maker;scene;jobs;total;left;visible;constructor(a){this.maker=a,this.scene=new b.P6,this.jobs=new Set,this.total=0,this.left=0,this.visible=!1}subject(){return null}get progress(){return this.total?1-this.left/this.total:0}get finished(){return this.total>0&&0===this.left}queue(a){let b=a.map(a=>{let b={cost:a.cost,run:()=>{a.run(),this.jobs.delete(b),this.left-=a.cost,this.jobs.size||(this.left=0)}};return this.jobs.add(b),this.total+=a.cost,this.left+=a.cost,b});this.maker.queue.add(b)}},"C",0,function(a,b,c,d){if(b)return a.copy(b);let e=c.clone().normalize();for(let b=0;b<40&&(a.set(2*Math.random()-1,2*Math.random()-1,2*Math.random()-1).normalize(),!(a.dot(e)>.25&&a.dot(d)>.15));b++);return a},"E",0,a=>1-.92*a,"N",0,function(a,c,d){let e,f,g=(e=a*Math.PI/180,f=c*Math.PI/180,new b.cE(Math.cos(e)*Math.cos(f),Math.cos(e)*Math.sin(f),Math.sin(e))),h=new b.cE(0,0,1).cross(g).normalize(),i=g.clone().cross(h),j=d*Math.PI/180,k=Math.cos(j),l=Math.sin(j),m=h.clone().multiplyScalar(k).addScaledVector(i,l),n=h.clone().multiplyScalar(-l).addScaledVector(i,k);return new b.as().setFromRotationMatrix(new b.nd().makeBasis(m,n,g).transpose())}])}]);})()