import{A as e,C as t,D as n,E as r,F as i,I as a,L as o,M as s,N as c,O as l,P as u,R as d,S as f,T as p,_ as m,a as h,b as g,c as _,d as v,f as y,g as b,h as x,i as S,j as C,k as ee,l as te,m as w,n as ne,o as T,p as E,r as re,s as D,t as ie,u as ae,v as oe,w as se,x as O,y as k,z as A}from"./three.module-C_C-o-zw.js";import{n as ce,r as le,t as j}from"./index-Aus8PS58.js";var M=`
float hash21(vec2 p){
  vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash21(i), hash21(i + vec2(1., 0.)), u.x),
             mix(hash21(i + vec2(0., 1.)), hash21(i + vec2(1., 1.)), u.x), u.y);
}
float fbm(vec2 p){
  float a = .5, s = 0.;
  for(int i = 0; i < 4; i++){
    s += a * vnoise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3;
    a *= .5;
  }
  return s;
}
`,N=`
uniform vec3 uZenith;
uniform vec3 uMid;
uniform vec3 uHorizon;
uniform float uSkyGain;
uniform float uNight;
uniform float uTime;

vec3 skyColor(vec3 d){
  float h = clamp(d.y, 0., 1.);
  vec3 c = mix(uHorizon, uMid, smoothstep(0., .3, h));
  return mix(c, uZenith, smoothstep(.16, .8, h)) * uSkyGain;
}
vec3 skyFull(vec3 d){
  vec3 col = skyColor(d);
  if(d.y < -.004) return col;
  float el = max(d.y, 0.);
  // Geniş, yumuşak bulut katmanları
  vec2 p = d.xz / (el + .12);
  float c = fbm(p * vec2(.32, .9) + vec2(uTime * .008, 3.1));
  c = smoothstep(.44, .8, c) * smoothstep(.0, .1, el) * smoothstep(.8, .25, el);
  col = mix(col, mix(uHorizon, vec3(1.), .35) * uSkyGain, c * mix(.5, .1, uNight));
  // Ufukta iki kat ada silueti
  float az = atan(d.x, -d.z);
  float far = smoothstep(.42, .78, vnoise(vec2(az * 5. + 11., 1.5))) * .05 * (.75 + .25 * vnoise(vec2(az * 46., 4.)));
  float near = smoothstep(.5, .86, vnoise(vec2(az * 6.4 + 3.6, 7.5))) * .034 * (.8 + .2 * vnoise(vec2(az * 80., 9.)));
  float px = fwidth(d.y) + .0006;
  col = mix(col, mix(uHorizon, uZenith, .42) * uSkyGain, smoothstep(px, -px, d.y - far) * step(.001, far) * .55);
  col = mix(col, mix(uHorizon, uZenith, .72) * uSkyGain * .94, smoothstep(px, -px, d.y - near) * step(.001, near) * .6);
  // Yıldızlar
  if(uNight > .01){
    vec2 g = vec2(az * 60., d.y * 80.);
    vec2 id = floor(g);
    float h = hash21(id);
    vec2 o = vec2(hash21(id + 3.1), hash21(id + 8.7)) - .5;
    float s = smoothstep(.11, 0., length(fract(g) - .5 - o * .6)) * step(.9, h);
    col += vec3(.86, .92, 1.) * s * (.65 + .35 * sin(uTime * (1. + h * 2.) + h * 90.)) * uNight * smoothstep(.05, .25, d.y);
  }
  return col;
}
`,ue=`
float ridge(vec2 p){ return 1. - abs(vnoise(p) * 2. - 1.); }
float caustic(vec2 p, float t){
  vec2 w = vec2(vnoise(p * .6 + t * .2), vnoise(p * .6 - t * .17 + 9.1)) * 1.5;
  float a = ridge(p + w + vec2(t * .14, -t * .1));
  float b = ridge(p * 1.3 - w + vec2(-t * .11, t * .15) + 4.7);
  return pow(a * b, 4.) * 1.8;
}
`,de=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,et=class{scene=new ee;cam=new g(-1,1,1,-1,0,1);mesh=new m(new t(2,2));constructor(){this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}render(e,t,n){this.mesh.material=t,e.setRenderTarget(n),e.render(this.scene,this.cam)}},P=(t,n)=>new e({vertexShader:de,fragmentShader:t,uniforms:n,depthTest:!1,depthWrite:!1}),tt=(e,t)=>new A(e,t,{type:y,minFilter:E,magFilter:E,depthBuffer:!1}),nt=class{mat;a;b;out;constructor(e,t,n){this.mat=n,this.a=tt(e,t),this.b=tt(e,t),this.out={value:this.a.texture}}step(e,t){this.mat.uniforms.tPrev.value=this.a.texture,t.render(e,this.mat,this.b),[this.a,this.b]=[this.b,this.a],this.out.value=this.a.texture}setSize(e,t){this.a.setSize(e,t),this.b.setSize(e,t)}},rt=class{mat=P(`
    varying vec2 vUv; uniform sampler2D tPrev;
    uniform vec4 uSeg; uniform vec2 uVel; uniform float uAspect; uniform float uAdd; uniform float uKeep; uniform float uSize;
    void main(){
      vec2 v = texture2D(tPrev, vUv).gb;
      vec4 p = texture2D(tPrev, vUv - v * .012);
      vec2 k = vec2(uAspect, 1.);
      vec2 a = uSeg.xy * k, b = uSeg.zw * k, q = vUv * k;
      vec2 ab = b - a;
      float t = clamp(dot(q - a, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
      float d = distance(q, a + ab * t);
      float s = exp(-d * d / (uSize * uSize)) * uAdd;
      float amount = max(p.r * uKeep - .0012, s);
      vec2 vel = mix(p.gb * uKeep, uVel, s);
      gl_FragColor = vec4(max(amount, 0.), vel, 1.);
    }`,{tPrev:{value:null},uSeg:{value:new o(-1,-1,-1,-1)},uVel:{value:new i},uAspect:{value:1},uAdd:{value:0},uKeep:{value:.97},uSize:{value:.115}});buf=new nt(8,8,this.mat);out=this.buf.out;at=new i(-1,-1);to=new i(-1,-1);vel=new i;live=!1;resize(e){this.buf.setSize(Math.round(180*Math.max(1,e)),Math.round(180*Math.max(1,1/e))),this.mat.uniforms.uAspect.value=e}move(e,t){this.to.set(e*.5+.5,t*.5+.5),this.live||this.at.copy(this.to),this.live=!0}leave(){this.live=!1}step(e,t,n){let r=this.mat.uniforms,i=this.at.clone();this.at.lerp(this.to,1-Math.exp(-n*16));let a=this.at.clone().sub(i);this.vel.lerp(a.clone().divideScalar(Math.max(n,.004)),1-Math.exp(-n*12));let o=this.vel.length();r.uSeg.value.set(i.x,i.y,this.at.x,this.at.y),r.uVel.value.copy(this.vel).clampLength(0,2.2),r.uAdd.value=this.live?Math.min(1,.34+o*1.6)*Math.min(1,o*24+.55):0,r.uKeep.value=Math.exp(-n*.8),this.buf.step(e,t)}},F=class e{static AREA={x:-11,z:-11,w:22,h:14};mat=P(`
    varying vec2 vUv; uniform sampler2D tPrev; uniform vec2 uCell; uniform vec2 uArea; uniform vec4 uDrop; uniform vec4 uDrop2;
    float drop(vec4 k){
      vec2 d = (vUv - k.xy) * uArea;
      return k.w * exp(-dot(d, d) / (k.z * k.z));
    }
    void main(){
      vec2 p = texture2D(tPrev, vUv).rg;
      float n = texture2D(tPrev, vUv + vec2(uCell.x, 0.)).r + texture2D(tPrev, vUv - vec2(uCell.x, 0.)).r
              + texture2D(tPrev, vUv + vec2(0., uCell.y)).r + texture2D(tPrev, vUv - vec2(0., uCell.y)).r;
      float h = p.r * 2. - p.g + (n - p.r * 4.) * .2;
      // Köşegen komşular titreşimi yumuşatır
      h = mix(h, n * .25, .012) * .9885;
      h += drop(uDrop) + drop(uDrop2);
      vec2 e = smoothstep(vec2(0.), vec2(.06), vUv) * smoothstep(vec2(0.), vec2(.06), 1. - vUv);
      gl_FragColor = vec4(clamp(h, -1., 1.) * mix(.9, 1., e.x * e.y), p.r, 0., 1.);
    }`,{tPrev:{value:null},uCell:{value:new i(1/352,1/224)},uArea:{value:new i(e.AREA.w,e.AREA.h)},uDrop:{value:new o},uDrop2:{value:new o}});buf=new nt(352,224,this.mat);out=this.buf.out;queue=[];acc=0;quiet=999;drop(t,n,r,i){let a=e.AREA;this.queue.push(new o((t-a.x)/a.w,(n-a.z)/a.h,r,i)),this.queue.length>6&&this.queue.shift(),this.quiet=0}step(e,t,n){this.acc=Math.min(this.acc+n,.05),this.quiet+=n;let r=this.mat.uniforms;for(;this.acc>=1/60;)this.acc-=1/60,this.quiet>14||(r.uDrop.value.copy(this.queue.shift()??new o(0,0,1,0)),r.uDrop2.value.copy(this.queue.shift()??new o(0,0,1,0)),this.buf.step(e,t))}},it=`
varying vec3 vW; varying vec3 vN;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,at=`
uniform samplerCube tEnv; uniform vec3 uSunDir; uniform vec3 uSun; uniform float uTime; uniform float uMoon; uniform float uPulse;
varying vec3 vW; varying vec3 vN;
${M}
void main(){
  vec3 V = normalize(vW - cameraPosition), N = normalize(vN);
  float c = clamp(-dot(V, N), 0., 1.);
  float rim = 1. - c;
  vec3 body = vec3(
    textureCube(tEnv, refract(V, N, .835)).r,
    textureCube(tEnv, refract(V, N, .820)).g,
    textureCube(tEnv, refract(V, N, .803)).b);
  vec3 refl = textureCube(tEnv, reflect(V, N)).rgb;
  float swirl = vnoise(N.xy * 1.7 + vec2(uTime * .09, -uTime * .06)) + .5 * vnoise(N.yz * 3.1 - uTime * .07);
  float thick = swirl * .55 + N.y * .35 + rim * 1.15;
  vec3 film = .5 + .5 * cos(6.28318 * (thick + vec3(0., .34, .68)));
  vec3 pearl = mix(vec3(1.), film, .55);
  float f = .05 + .95 * pow(rim, 3.);
  vec3 col = body * mix(vec3(1.18), film * .7 + .8, .3 + .5 * pow(rim, 1.6)) + film * .035;
  col = mix(col, refl * pearl * 1.25 + film * .12, f * .8);
  col += film * pow(rim, 2.2) * .26;
  vec3 h = normalize(uSunDir - V);
  float s = max(dot(N, h), 0.);
  col += uSun * (pow(s, 900.) * 3.5 + pow(s, 60.) * .16);
  // Gece odasında ay
  float grain = vnoise(N.xy * 3.4 + 4.) * .6 + vnoise(N.xy * 8.) * .3;
  vec3 moon = vec3(.9, .93, 1.05) * (.62 + .5 * dot(N, normalize(vec3(-.4, .5, .75)))) * (.86 + .22 * grain);
  col = mix(col, moon + film * .1 * rim, uMoon * .86);
  gl_FragColor = vec4(col * (1. + uPulse * .25), 1.);
}`,ot=class{mesh;cube;cam;fresh=!1;home;constructor([t,n,r,i],o,s,l,u,d){this.cube=new ie(d,{type:y,generateMipmaps:!0,minFilter:w}),this.cam=new _(.05,700,this.cube),this.home=new a(t,n,r),this.mesh=new m(new c(i,96,64),new e({vertexShader:it,fragmentShader:at,uniforms:{tEnv:{value:this.cube.texture},uSunDir:{value:o},uSun:s,uTime:l,uMoon:{value:u},uPulse:{value:0}}})),this.mesh.position.copy(this.home),this.cam.position.copy(this.home)}capture(e,t){this.fresh||(this.fresh=!0,this.mesh.visible=!1,this.cam.update(e,t),this.mesh.visible=!0)}update(e,t,n){this.mesh.material.uniforms.uPulse.value=t,n||(this.mesh.position.y=this.home.y+.1+Math.sin(e*.8)*.07)}};function I(e,t){if(e.rotation.set(t.pitch??0,t.yaw??0,0,`YXZ`),e.position.set(...t.at),t.pivot){let n=new a(...t.pivot);e.position.sub(n).applyEuler(e.rotation).add(n)}return e.updateMatrixWorld(),e}var L=26,R=8,z=` ABCÇDEFGĞHIİJKLMNOÖPQRSŞTUÜVWXYZ0123456789.:-/+&`,B=8,st=.075,ct=`
varying vec2 vUv;
uniform sampler2D tAtlas; uniform sampler2D tCells; uniform float uOpen;
const vec2 GRID = vec2(${L}., ${R}.);
float glyph(float id, vec2 f, vec2 dx, vec2 dy){
  id = floor(id * 255. + .5);
  vec2 c = vec2(mod(id, ${B}.), 6. - floor(id / ${B}.));
  vec2 k = 1. / vec2(${B}., 7.);
  return textureGrad(tAtlas, (c + clamp(f, .01, .99)) * k, dx * k, dy * k).r;
}
void main(){
  vec2 m = vec2(.022, .04);
  vec2 g = (vUv - m) / (1. - 2. * m) * GRID;
  vec2 dx = dFdx(g), dy = dFdy(g);
  vec3 col = vec3(.012, .014, .02);
  if(g.x > 0. && g.y > 0. && g.x < GRID.x && g.y < GRID.y){
    vec2 id = floor(g), f = g - id;
    vec2 pad = vec2(.05, .07);
    vec2 q = (f - pad) / (1. - 2. * pad);
    vec4 d = texelFetch(tCells, ivec2(id.x, 7. - id.y), 0);
    float p = d.b;
    float aa = fwidth(g.x) * .7 + 1e-4;
    float box = smoothstep(0., aa, min(q.x, 1. - q.x)) * smoothstep(0., aa, min(q.y, 1. - q.y));
    float ink, shade = 1.;
    if(q.y > .5){
      ink = glyph(d.g, q, dx, dy);
      if(p < .5){
        float k = cos(p * 3.14159);
        float y = .5 + (q.y - .5) / max(k, .001);
        if(y < 1.){ ink = glyph(d.r, vec2(q.x, y), dx, dy); shade = .55 + .45 * k; } else shade = .6 + p * .8;
      }
    } else {
      ink = glyph(d.r, q, dx, dy);
      if(p > .5){
        float k = -cos(p * 3.14159);
        float y = .5 - (.5 - q.y) / max(k, .001);
        if(y > 0.){ ink = glyph(d.g, vec2(q.x, y), dx, dy); shade = 1.3 - .3 * k; } else shade = .72;
      }
    }
    float hue = floor(d.a * 255. + .5);
    vec3 paint = hue < 1.5 ? vec3(.9, .87, .78) : hue < 2.5 ? vec3(1., .66, .07) : vec3(.28, .82, .45);
    vec3 leaf = mix(vec3(.028, .032, .043), vec3(.05, .056, .074), q.y);
    vec3 c = mix(leaf, paint, ink * .96) * shade;
    // Yaprakların ortadan ayrıldığı çizgi
    c *= smoothstep(0., aa * 1.4 + .012, abs(q.y - .5)) * .75 + .25;
    col = mix(col, c, box);
  }
  // Camdaki hafif parlama
  col += vec3(.5, .62, .8) * smoothstep(.16, 0., abs(vUv.x * .8 + vUv.y * .5 - .86)) * .02 * (1. - uOpen);
  gl_FragColor = vec4(col, 1.);
}`,V=class{index;panel;pages;header;onFlap;mesh;textures=[];data=new Uint8Array(832);cells=new te(this.data,L,R);target=new Uint8Array(208);spin=new Uint8Array(208);late=new Float32Array(208);page=-1;clock=0;minute=``;constructor(n,r,a,o,s,c){this.index=n,this.panel=r,this.pages=a,this.header=o,this.onFlap=c,this.cells.unpackAlignment=1,this.mesh=I(new m(new t(r.w,r.h),new e({vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:ct,uniforms:{tAtlas:{value:null},tCells:{value:this.cells},uTime:s,uHover:{value:0},uOpen:{value:0},uPoint:{value:new i(.5,.5)}}})),r);for(let e=0;e<208;e++)this.data[e*4+3]=1}async load(e,t){let n=document.createElement(`canvas`);n.width=576,n.height=784;let r=n.getContext(`2d`);r.fillStyle=`#000`,r.fillRect(0,0,n.width,n.height),r.fillStyle=`#fff`,r.textAlign=`center`,r.textBaseline=`alphabetic`,r.font=`600 98px 'Barlow Condensed', 'Arial Narrow', sans-serif`,[...z].forEach((e,t)=>r.fillText(e,(t%B+.5)*72,Math.floor(t/B)*112+92,62));let i=new T(n);i.colorSpace=``,i.minFilter=w,i.magFilter=E,i.anisotropy=t,this.mesh.material.uniforms.tAtlas.value=i,this.textures.push(i),this.turnPage(!0)}write(e,t,n,r,i=0){let a=[...t.toLocaleUpperCase(`tr`)];for(let t=i;t<L;t++){let i=e*L+t,o=Math.max(0,z.indexOf(a[t]??` `)),s=a.slice(t).join(``).trim(),c=n===1&&t>=19&&s.length>0;this.data[i*4+3]=c?3:n,r?this.data[i*4]=this.data[i*4+1]=o:this.target[i]!==o&&(this.spin[i]=3+Math.floor(Math.random()*5),this.late[i]=t*.018+e*.09+Math.random()*.08),this.target[i]=o}}turnPage(e=!1){this.page=(this.page+1)%this.pages.length,this.clock=0,this.head(e);for(let t=1;t<R;t++)this.write(t,this.pages[this.page][t-1]??``,1,e);this.cells.needsUpdate=!0}head(e){let t=new Date;this.minute=`${String(t.getHours()).padStart(2,`0`)}:${String(t.getMinutes()).padStart(2,`0`)}`,this.write(0,this.header.slice(0,20).padEnd(21)+this.minute,2,e)}stir(e,t){let n=Math.floor((e-.022)/.956*L),r=7-Math.floor((t-.04)/.92*R);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=n+t,a=r+e;if(i<0||a<0||i>=L||a>=R||t&&e)continue;let o=a*L+i;!this.spin[o]&&!this.data[o*4+2]&&(this.spin[o]=3+Math.floor(Math.random()*3))}}update(e,t){if(t)return;this.clock+=e,this.clock>7.5?this.turnPage():new Date().getMinutes()!==Number(this.minute.slice(3))&&this.head(!1);let n=0,r=!1;for(let t=0;t<208;t++){let i=t*4;if(!this.spin[t]&&!this.data[i+2])continue;if(r=!0,this.late[t]>0){this.late[t]-=e;continue}this.data[i+2]||(this.data[i+1]=this.spin[t]>1?1+Math.floor(Math.random()*40):this.target[t]);let a=this.data[i+2]/255+e/st;a<1?this.data[i+2]=Math.max(1,a*255):(this.data[i]=this.data[i+1],this.data[i+2]=0,this.spin[t]=Math.max(0,this.spin[t]-1),n++)}r&&(this.cells.needsUpdate=!0),n&&this.onFlap(n)}relabel(e,t){this.pages=e,this.header=t,this.page--,this.textures.length&&this.turnPage()}rest(){}wake(){this.turnPage()}},lt=`
varying vec2 vUv; varying vec4 vClip;
void main(){ vUv = uv; vClip = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = vClip; }`,H=(e,t)=>`
float arch(vec2 p){
  vec2 k = vec2(${e.toFixed(3)}, ${t.toFixed(3)});
  float top = k.y - k.x;
  if(p.y > top) return length(p - vec2(0., top)) - k.x;
  vec2 q = abs(p - vec2(0., (top - k.y) * .5)) - vec2(k.x, (top + k.y) * .5);
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.);
}`,ut=(e,t)=>`
  vec2 P = (floor((vUv - .5) * vec2(${e.toFixed(2)}, ${t.toFixed(2)}) * 24.) + .5) / 24.;
  float depth = -arch(P);
  float ang = atan(P.y - .1, P.x);
  float len = length(P * vec2(1., .84));
  float sw = vnoise(vec2(ang * 2.2 + len * 3.4 - uTime * 1.1, len * 3. - uTime * .5)) * .6 + vnoise(vec2(ang * 5. - uTime * 1.7, len * 6. + uTime * .8)) * .4;
  float edge = depth + (sw - .5) * .95 + uHover * .16 + uOpen * 1.4;
  if(edge < .42) col = edge < .1 ? vec3(.055, .008, .13) : edge < .24 ? vec3(.2, .03, .46) : edge < .36 ? vec3(.5, .13, .95) : vec3(.93, .6, 1.25);
  else col *= .82 + .18 * smoothstep(.42, 1.2, edge);`,dt=({w:e,h:t},n,r,i)=>`
varying vec2 vUv; varying vec4 vClip;
uniform sampler2D tA; uniform sampler2D tB; uniform sampler2D tFlow;
uniform float uAspA; uniform float uAspB; uniform float uMix; uniform float uHover; uniform float uTime; uniform float uOpen; uniform float uMirror;
uniform vec2 uPoint; uniform vec3 uTint;
${M}${n?H(e/2,t/2):``}
const float FRAME = ${(e/t).toFixed(4)};
vec3 lin(vec3 c){ return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }
vec2 fit(vec2 uv, float asp){
  vec2 k = asp > FRAME ? vec2(FRAME / asp, 1.) : vec2(1., asp / FRAME);
  return (uv - .5) * k + .5;
}
vec3 pic(vec2 uv){
  uv = clamp((uv - .5) * (1. + .02 * (1. - uOpen)) + .5, .002, .998);
  vec3 a = lin(texture2D(tA, fit(uv, uAspA)).rgb);
  if(uMix <= 0.) return a;
  float n = vnoise(uv * vec2(5., 3.4)) * .5 + (1. - uv.y) * .5;
  float m = smoothstep(n - .16, n + .16, uMix * 1.32 - .16);
  return mix(a, lin(texture2D(tB, fit(uv, uAspB)).rgb), m);
}
void main(){
  vec2 uv = vUv;
  // Camın pahı: kenara yaklaştıkça görüntü içe kırılır
  vec2 e = min(uv, 1. - uv) * vec2(${e.toFixed(2)}, ${t.toFixed(2)});
  float bev = ${i?`0.`:`exp(-min(e.x, e.y) * 34.) * (1. - uOpen)`};
  vec2 dir = (uv - .5) * 2.;
  uv -= dir * bev * .028;
  // İmlecin çevresinde halkalar
  vec2 d = (vUv - uPoint) * vec2(FRAME, 1.);
  float r = length(d) + 1e-4;
  float ring = sin(r * 30. - uTime * 5.5) * exp(-r * 4.2) * uHover;
  uv += d / r / vec2(FRAME, 1.) * ring * .011;
  // Ekrandaki akış izi görüntüyü sürükler
  vec3 fl = vec3(0.);
  if(uMirror < .5){ fl = texture2D(tFlow, vClip.xy / vClip.w * .5 + .5).rgb; uv -= fl.gb * fl.r * .03; }
  float split = (abs(ring) * .006 + fl.r * length(fl.gb) * .006 + bev * .004);
  vec3 col = vec3(pic(uv + dir * split).r, pic(uv).g, pic(uv - dir * split).b);
  // Kenardaki hafif gölge ve cam parlaması
  float ao = smoothstep(0., .3, vUv.x) * smoothstep(0., .3, 1. - vUv.x) * smoothstep(0., .25, 1. - vUv.y) * smoothstep(0., .4, vUv.y + .2);
  col *= mix(mix(.86, 1., ao), 1., uOpen);
  vec3 film = .5 + .5 * cos(6.28318 * (vUv.x * .7 - vUv.y * .5 + r * .8 + uTime * .03 + vec3(0., .33, .67)));
  col += film * (bev * ${i?`0.`:`.07`} + max(ring, 0.) * .1);
  col += uTint * smoothstep(.12, 0., abs(vUv.x * .9 + vUv.y * .55 - .98 - uPoint.x * .12)) * .035 * (1. - uOpen);
  ${n?ut(e,t):``}
  gl_FragColor = vec4(col, ${r?`0.`:`1.`});
}`,en=new u;function tn(e,t,n=!0){return e.colorSpace=``,e.magFilter=E,e.minFilter=n?w:E,e.generateMipmaps=n,e.anisotropy=t,e}async function nn(e,t){if(/\.(mp4|webm)$/i.test(e)){let t=document.createElement(`video`);return Object.assign(t,{muted:!0,loop:!0,playsInline:!0,preload:`auto`,crossOrigin:`anonymous`,src:e}),await new Promise((n,r)=>{t.addEventListener(`loadeddata`,()=>n(),{once:!0}),t.addEventListener(`error`,()=>r(Error(`Video açılamadı: ${e}`)),{once:!0}),t.load()}),{tex:tn(new d(t),1,!1),aspect:t.videoWidth/t.videoHeight,video:t}}let n=await en.loadAsync(e),r=n.image;return{tex:tn(n,t),aspect:r.width/r.height}}function rn(e,t,n=0){let r=e/2+n,i=new C;return i.moveTo(-r,-t/2-n),i.lineTo(r,-t/2-n),i.lineTo(r,t/2-e/2),i.absarc(0,t/2-e/2,r,0,Math.PI,!1),i.closePath(),i}function an(e,t){let n=new s(rn(e,t),48),r=n.attributes.position;for(let i=0;i<r.count;i++)n.attributes.uv.setXY(i,r.getX(i)/e+.5,r.getY(i)/t+.5);return n}var on=class{spec;mesh;index;panel;slides=[];at=0;clock=0;hold=0;constructor(n,r,a){this.spec=n,this.index=n.index;let o=this.panel=n.panel;this.mesh=new m(o.arch?an(o.w,o.h):new t(o.w,o.h),new e({vertexShader:lt,fragmentShader:dt(o,!!n.portal,!!n.crisp,!!n.open),uniforms:{tA:{value:null},tB:{value:null},tFlow:r,uAspA:{value:1},uAspB:{value:1},uMix:{value:0},uHover:{value:0},uOpen:{value:0},uMirror:{value:0},uTime:a,uPoint:{value:new i(.5,.5)},uTint:{value:[1,1,1]}}})),I(this.mesh,o)}async load(e,t){let n=await Promise.allSettled(this.spec.files.map(n=>nn(e(n),t)));this.slides=n.flatMap(e=>e.status===`fulfilled`?[e.value]:(console.warn(e.reason),[])),this.slides.length&&this.bind()}bind(){let e=this.mesh.material.uniforms,t=this.slides[this.at],n=this.slides[(this.at+1)%this.slides.length];e.tA.value=t.tex,e.uAspA.value=t.aspect,e.tB.value=n.tex,e.uAspB.value=n.aspect}get textures(){return this.slides.filter(e=>!e.video).map(e=>e.tex)}update(e,t){if(this.slides.length<2||t)return;let n=this.mesh.material.uniforms,r=this.slides[(this.at+1)%this.slides.length],i=this.slides[this.at];this.clock+=e;let a=i.video?9:4.2;this.hold===0&&this.clock>a-.6&&r.video?.paused&&r.video.play().catch(()=>void 0),this.clock<a||(this.hold=Math.min(1,this.hold+e/1.7),n.uMix.value=this.hold*this.hold*(3-2*this.hold),this.hold<1||(i.video?.pause(),this.at=(this.at+1)%this.slides.length,this.clock=this.hold=n.uMix.value=0,this.bind()))}rest(){this.slides.forEach(e=>e.video?.pause())}wake(){let e=this.slides[this.at];e?.video&&e.video.play().catch(()=>void 0)}};function sn(n,r,i,a,o){let s=1.9,c=2.7,l=new v,u=new on({files:n,index:-1,panel:{at:[0,0,.075],w:s,h:c,arch:1}},a,o),d=new m(new ae(rn(s,c,.075),{depth:.05,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:3,curveSegments:48}),new e({uniforms:{uCol:{value:new D(`#fbeee6`)}},vertexShader:`varying vec3 vN; void main(){ vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 vN; uniform vec3 uCol; void main(){ gl_FragColor = vec4(uCol * (.62 + .3 * dot(normalize(vN), normalize(vec3(-.5, .5, .7)))), 1.); }`})),f=new m(new t(3.3,4.1),new e({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`
        varying vec2 vP; ${H(1.03,1.4300000000000002)}
        void main(){
          float a = smoothstep(.26, -.1, arch(vP)) * .34 + smoothstep(.06, -.04, arch(vP)) * .2;
          gl_FragColor = vec4(.24, .06, .07, a);
        }`}));return f.position.set(-Math.sign(i.x)*.13,-.12,.012),l.add(f,d,u.mesh),l.position.set(...r),{group:l,pic:u}}var U=28,cn=`
uniform sampler2D tScene; uniform float uTop; uniform vec2 uGrid; uniform vec3 uPal[${U}]; uniform int uCount;
vec3 enc(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
void main(){
  vec2 id = floor(gl_FragCoord.xy);
  vec4 s = vec4(0.);
  for(int i = 0; i < 9; i++){
    vec2 o = vec2(float(i % 3), float(i / 3)) / 3. + 1. / 6.;
    s += texture2D(tScene, (id + o) / uGrid);
  }
  s /= 9.;
  vec2 c = (id + .5) / uGrid - .5;
  vec3 col = enc(min(s.rgb, 1.) * (1. - dot(c, c) * .35) * (1. + uTop * smoothstep(.36, .5, c.y)));
  float b = bayer2(id * .5) * .25 + bayer2(id);
  vec3 want = col + (b - .47) * .045;
  float best = 9.;
  vec3 pick = col;
  for(int i = 0; i < ${U}; i++){
    if(i >= uCount) break;
    vec3 d = uPal[i] - want;
    float e = dot(d * d, vec3(.32, .5, .24));
    if(e < best){ best = e; pick = uPal[i]; }
  }
  gl_FragColor = vec4(pick, step(.5, s.a));
}`,ln=`
varying vec2 vUv;
uniform sampler2D tScene; uniform sampler2D tFlow; uniform sampler2D tText;
uniform vec4 uText; uniform float uTextOn; uniform float uReveal; uniform float uLod; uniform vec3 uInk; uniform vec2 uPx;
uniform float uTime; uniform float uSeed; uniform float uAspect;
uniform float uDive; uniform vec3 uDiveColor; uniform float uPage; uniform vec3 uPageColor; uniform float uFade;
uniform sampler2D tPix; uniform float uPixel; uniform float uTop; uniform vec2 uGrid; uniform vec2 uPixSize;
${M}
vec2 V;

vec3 shoulder(vec3 x){
  vec3 h = max(x - .8, 0.);
  return min(x, .8) + .2 * (1. - exp(-h / .2));
}
vec3 lin(vec3 c){ return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }
vec2 snap(vec2 uv){ return (floor(uv * uGrid) + .5) / uGrid; }
vec3 scene(vec2 uv){
  vec2 c = uv - .5;
  vec2 off = c * dot(c, c) * .0032;
  vec3 s = vec3(texture2D(tScene, uv + off).r, texture2D(tScene, uv).g, texture2D(tScene, uv - off).b);
  // Üst menünün arkası: koyu yazıda hafif açılır, açık yazıda koyulaşır
  return shoulder(s * (1. + uTop * smoothstep(.36, .5, c.y))) * (1. - dot(c, c) * .2);
}
/** Piksel odalarda iri pikseller; alfa 0 yazan yüzeyler (oyun görselleri) olduğu gibi kalır */
vec3 look(vec2 uv){
  vec3 c = scene(uv);
  if(uPixel > .5){
    vec4 p = texture2D(tPix, (floor(clamp(uv, .001, .999) * uGrid) + .5) / uPixSize);
    if(p.a > .5) c = lin(p.rgb);
  }
  return c;
}
vec3 raw(vec2 uv){ return uPixel > .5 ? look(uv) : texture2D(tScene, uv).rgb; }
float inkAt(vec2 uv, float lod){
  vec2 t = (uv - uText.xy) / uText.zw;
  vec2 b = step(vec2(.002), t) * step(t, vec2(.998));
  return textureLod(tText, clamp(t, 0., 1.), lod).r * b.x * b.y;
}
float linePos(float v, float k){
  float x = V.x * uAspect;
  float w = sin(x * 2.1 + uTime * 1.15) * .02 + sin(x * 4.7 - uTime * 1.7) * .008 + sin(x * 9.3 + uTime * 2.3) * .0028;
  return mix(-.07, 1.08, v) + w * k;
}

void main(){
  vec3 col;
  V = uPixel > .5 ? snap(vUv) : vUv;
  vec2 uv = vUv;
  float line = -1., under = 0., depth = 0.;
  if(uDive > 0.){
    line = linePos(uDive, 1.);
    depth = line - V.y;
    under = smoothstep(-.0014, .0014, depth);
    // Suyun altı: görüntü kırılır ve ağır ağır sallanır
    float k = min(depth * 7., 1.) * under;
    uv += vec2(sin(V.y * 13. + uTime * 1.5), cos(V.x * uAspect * 9. - uTime * 1.25)) * .0065 * k;
    uv.y += .055 * exp(-max(depth, 0.) * 15.) * under;
    uv = (uv - .5) * (1. - .05 * under) + .5;
  }

  if(uDive < 1. && uPage < 1.){
    vec4 fl = texture2D(tFlow, uv);
    float flow = clamp(fl.r, 0., 1.);
    col = look(uv);

    if(uTextOn > .5){
      vec2 tx = (uv - uText.xy) / uText.zw;
      if(tx.x > -.1 && tx.x < 1.1 && tx.y > -.3 && tx.y < 1.3){
        // Açılış: harfler soldan sağa sıvı halde belirir, sonra mürekkebe döner
        float wob = vnoise(uv * vec2(uAspect, 1.) * 9. + uTime * .35) - .5;
        float show = smoothstep(0., .34, uReveal * 1.7 - tx.x * .62 + wob * .16);
        float dry = smoothstep(0., .5, uReveal * 1.9 - .55 - tx.x * .6 + wob * .2);
        float liquid = clamp(max(smoothstep(.06, .46, flow), 1. - dry), 0., 1.);

        vec2 tuv = uv - fl.gb * flow * .012 + wob * liquid * vec2(.004, .007);
        tuv.y += (1. - show) * .02;
        if(uPixel > .5){
          tuv = mix(tuv, snap(tuv), step(.08, liquid));
          // Oyun yazılarındaki gibi sert gölge
          col = mix(col, vec3(.004, .002, .012), inkAt(tuv + vec2(-1., 1.) / uGrid, 0.) * show * (1. - liquid) * .85);
        }
        float sharp = inkAt(tuv, 0.);
        float fat = inkAt(tuv, uLod + 1.6);
        float mask = mix(sharp, smoothstep(.2, .34, fat), smoothstep(0., .35, liquid)) * show;

        if(mask > .002){
          vec3 glass = uInk;
          if(liquid > .001){
            vec2 e = uPx * exp2(uLod + 1.);
            float hx = inkAt(tuv + vec2(e.x, 0.), uLod + 2.) - inkAt(tuv - vec2(e.x, 0.), uLod + 2.);
            float hy = inkAt(tuv + vec2(0., e.y), uLod + 2.) - inkAt(tuv - vec2(0., e.y), uLod + 2.);
            vec2 g = vec2(hx, hy);
            float body = smoothstep(.2, .85, fat);
            vec2 bend = g * vec2(1. / uAspect, 1.) * .11;
            vec3 r = vec3(raw(uv + bend * .86).r, raw(uv + bend).g, raw(uv + bend * 1.16).b);
            vec3 n = normalize(vec3(-g * 2.6, 1.));
            float rim = 1. - n.z;
            float ph = dot(g, vec2(.9, 1.3)) * 1.1 + body * .75 + uTime * .07 + tx.x * .8 + wob * .5;
            vec3 film = .5 + .5 * cos(6.28318 * (ph + vec3(0., .33, .67)));
            float spec = pow(max(dot(n, normalize(vec3(-.45, .75, .55))), 0.), 26.);
            glass = shoulder(r * (1.05 + .1 * body) + film * (.06 + rim * .62) + spec * .85);
            glass *= 1. - smoothstep(.55, .2, fat) * .3;
          }
          col = mix(col, mix(uInk, glass, liquid), mask);
        }
      }
    }
  } else col = uDiveColor;

  if(uDive > 0.){
    float d = max(depth, 0.);
    float dens = clamp(.26 + d * .5 + smoothstep(.45, 1., uDive), 0., 1.);
    dens = mix(dens, 1., smoothstep(.86, 1., uDive));
    float beam = vnoise(vec2((V.x * uAspect + (1. - V.y) * .5) * 4.2, uTime * .28)) * vnoise(vec2((V.x * uAspect + (1. - V.y) * .5) * 9.7, 5. - uTime * .2));
    vec3 w = mix(col * (uDiveColor * .7 + .42), uDiveColor, dens);
    w += (uDiveColor * .5 + .3) * beam * exp(-d * 2.6) * .55 * (1. - smoothstep(.7, 1., uDive));
    w += (uDiveColor * .4 + .6) * exp(-d * 60.) * .3 * (1. - smoothstep(.9, 1., uDive));
    col *= 1. - exp(-max(-depth, 0.) * 70.) * .16 * (1. - under);
    col = mix(col, w, under);
  }
  if(uPage > 0.){
    float d = linePos(uPage, 1.25) - V.y;
    col *= 1. - exp(-max(-d, 0.) * 26.) * .2;
    col = mix(col, uPageColor, smoothstep(-.0014, .0014, d));
  }
  col = mix(col, uDiveColor, uFade);

  col = mix(col * 12.92, 1.055 * pow(max(col, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, col));
  float n = hash21(gl_FragCoord.xy + uSeed) + hash21(gl_FragCoord.yx * 1.37 + uSeed + 17.) - 1.;
  col += n * mix(.013 * (1. - uPixel), .006, max(step(1., uPage), step(1., uDive)));
  gl_FragColor = vec4(col, 1.);
}`,un=class{scene;final;pix;pixel;view={w:4,h:4};mode;constructor(e,t,n){this.scene=new A(4,4,{type:y,minFilter:E,magFilter:E,samples:e}),this.pix=new A(4,4,{minFilter:k,magFilter:k,depthBuffer:!1});let r={value:0};this.pixel=P(cn,{tScene:{value:this.scene.texture},uTop:r,uGrid:{value:new i(4,4)},uPal:{value:Array.from({length:U},()=>new a)},uCount:{value:0}}),this.final=P(ln,{tScene:{value:this.scene.texture},tFlow:n,tText:{value:null},uText:{value:new o(0,0,1,1)},uTextOn:{value:0},uReveal:{value:0},uLod:{value:1},uInk:{value:new D(`#212121`)},uPx:{value:new i(1,1)},uTime:t,uSeed:{value:0},uAspect:{value:1},uDive:{value:1},uDiveColor:{value:new D},uPage:{value:0},uPageColor:{value:new D},uFade:{value:0},tPix:{value:this.pix.texture},uTop:r,uPixel:{value:0},uGrid:{value:new i(4,4)},uPixSize:{value:new i(4,4)}})}resize(e,t,n){this.scene.setSize(Math.round(e*n),Math.round(t*n)),this.final.uniforms.uAspect.value=e/t,this.final.uniforms.uPx.value.set(1/e,1/t),this.view={w:e,h:t},this.setPixel(this.mode)}setPixel(e){if(this.mode=e,this.final.uniforms.uPixel.value=+!!e,!e)return;let{w:t,h:n}=this.view,r=Math.max(2,Math.round(Math.min(n,t*1.25)/e.satir)),a=new i(t/r,n/r);this.final.uniforms.uGrid.value.copy(a),this.pixel.uniforms.uGrid.value.copy(a),this.pix.setSize(Math.ceil(a.x),Math.ceil(a.y)),this.final.uniforms.uPixSize.value.set(this.pix.width,this.pix.height),this.pixel.uniforms.uCount.value=e.renkler.length,e.renkler.forEach((e,t)=>{let n=parseInt(e.slice(1),16);this.pixel.uniforms.uPal.value[t].set((n>>16)/255,(n>>8&255)/255,(n&255)/255)})}render(e,t){let n=this.final.uniforms;n.uPixel.value&&n.uDive.value<1&&n.uPage.value<1&&t.render(e,this.pixel,this.pix),t.render(e,this.final,null)}},W=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,G={tall:2.62,stride:.7788*2.62,speed:1.5},dn=class{time;group=new v;textures=[];heroes=[];man;walk=[-9,9];marks=[];jobs=[];constructor(e,t){this.time=t,e.flames?.forEach((e,t)=>this.flame(e,t)),e.flames&&this.embers(e.flames),e.rain&&this.rain(),e.name===`karanlik`&&this.jobs.push(e=>this.crowd(e)),e.name===`makam`&&this.jobs.push(e=>this.walker(e)),e.marks?.pasaport&&this.mark(e.marks.pasaport,er),e.marks?.ilan&&this.mark(e.marks.ilan,tr)}async load(e){await Promise.all(this.jobs.map(t=>t(e)))}flame([n,r,i,a],o){let s=new m(new t(a*.8,a),new e({transparent:!0,depthWrite:!1,uniforms:{uTime:this.time,uSeed:{value:o*17.3}},vertexShader:W,fragmentShader:`
          varying vec2 vUv; uniform float uTime; uniform float uSeed; ${M}
          void main(){
            vec2 p = vec2(vUv.x * 2. - 1., vUv.y);
            float t = uTime * 1.9 + uSeed;
            p.x += (vnoise(vec2(p.y * 2.6 - t * 1.6, t * .4)) - .5) * p.y * 1.1;
            float n = vnoise(vec2(p.x * 3.4 + uSeed, p.y * 3.2 - t * 2.4));
            float shape = 1. - abs(p.x) * 1.7 / (1.04 - p.y * .85) - p.y * .72 + (n - .5) * .85 * p.y;
            shape *= smoothstep(0., .1, p.y);
            if(shape < .14) discard;
            vec3 c = shape > .62 ? vec3(1.5, 1.25, .62) : shape > .4 ? vec3(1.35, .62, .12) : shape > .24 ? vec3(.92, .22, .04) : vec3(.4, .05, .03);
            gl_FragColor = vec4(c, 1.);
          }`}));s.position.set(n,r+a*.42,i+.1),s.renderOrder=3,this.group.add(s)}embers(t){let n=new Float32Array(138),r=new Float32Array(46);for(let e=0;e<46;e++){let i=t[e%t.length];n.set([i[0],i[1]+.3,i[2]+.2],e*3),r[e]=Math.random()}let i=new h;i.setAttribute(`position`,new S(n,3)),i.setAttribute(`aSeed`,new S(r,1));let a=new se(i,new e({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:this.time},vertexShader:`
          attribute float aSeed; uniform float uTime; varying float vA;
          void main(){
            float s = fract(aSeed * 7.13), t = fract(uTime * (.09 + s * .09) + aSeed);
            vec3 p = position;
            p.y += t * (2.2 + s * 1.8);
            p.x += sin(t * 7. + aSeed * 40.) * .28 + (s - .5) * 1.6 * t;
            p.z += t * 1.5 * fract(aSeed * 31.7);
            vA = smoothstep(0., .08, t) * (1. - t);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
            gl_PointSize = projectionMatrix[1][1] * (.5 + s * .5) * 58. / gl_Position.w;
          }`,fragmentShader:`varying float vA; void main(){ gl_FragColor = vec4(vec3(1.5, .55, .14) * vA, 1.); }`}));a.frustumCulled=!1,a.renderOrder=4,this.group.add(a)}async crowd(n){let r=await new u().loadAsync(n(`projects/gloombound-kahramanlar.png`));r.colorSpace=``,r.magFilter=r.minFilter=k,r.generateMipmaps=!1,this.textures.push(r);let i=.0315;[[5,-.62,.32,-7.72,1],[2,.42,.32,-7.95,1],[3,1.3,.32,-7.62,1],[4,4.35,.32,-7.62,-1],[1,5.4,.32,-7.85,-1]].forEach(([n,a,o,s,c],l)=>{let u=new m(new t(56*i,57*i),new e({uniforms:{tMap:{value:r},uCell:{value:n},uDir:{value:c},uLight:{value:.86}},vertexShader:W,fragmentShader:`
            varying vec2 vUv; uniform sampler2D tMap; uniform float uCell; uniform float uDir; uniform float uLight;
            void main(){
              vec2 q = vec2(uDir > 0. ? vUv.x : 1. - vUv.x, vUv.y);
              vec4 c = texture2D(tMap, vec2((q.x + uCell) / 6., q.y));
              if(c.a < .5) discard;
              vec3 l = mix(c.rgb / 12.92, pow((c.rgb + .055) / 1.055, vec3(2.4)), step(.04045, c.rgb));
              gl_FragColor = vec4(l * vec3(uLight, uLight * .92, uLight * 1.02), 0.);
            }`})),d=o+24.5*i;u.position.set(a,d,s),this.heroes.push({mesh:u,hop:0,y:d,phase:l*.37}),this.group.add(u)})}async walker(n){let r=await new u().loadAsync(n(`projects/anteroom-yuruyen.webp`));r.colorSpace=``,r.minFilter=w,r.magFilter=E,r.anisotropy=8,this.textures.push(r);let a=new m(new t(G.tall*195/336,G.tall),new e({transparent:!0,depthWrite:!1,uniforms:{tMap:{value:r},uCell:{value:new i},uDir:{value:1},uGlow:{value:1}},vertexShader:W,fragmentShader:`
          varying vec2 vUv; uniform sampler2D tMap; uniform vec2 uCell; uniform float uDir; uniform float uGlow;
          void main(){
            vec2 q = clamp(vec2(uDir > 0. ? vUv.x : 1. - vUv.x, vUv.y), .004, .996);
            vec4 c = texture2D(tMap, vec2((uCell.x + q.x) / 10., 1. - (uCell.y + 1. - q.y) / 8.));
            if(c.a < .02) discard;
            vec3 l = mix(c.rgb / 12.92, pow((c.rgb + .055) / 1.055, vec3(2.4)), step(.04045, c.rgb));
            gl_FragColor = vec4(l * vec3(1.12, 1., .9) * uGlow, c.a);
          }`}));a.renderOrder=5;let o=new m(new t(G.tall*.86,.95),new e({transparent:!0,depthWrite:!1,vertexShader:W,fragmentShader:`varying vec2 vUv; void main(){ float a = smoothstep(1., 0., length(vUv * 2. - 1.)); gl_FragColor = vec4(.02, .008, .006, a * a * .85); }`}));o.rotation.x=-Math.PI/2,o.renderOrder=4,this.group.add(o,a),this.man={mesh:a,shade:o,x:0,dir:1,rest:0},this.wake()}wake(){this.man&&(Object.assign(this.man,{x:this.walk[0]+.7,dir:1,rest:0}),this.stroll(0))}stroll(e){let t=this.man;t.rest>0?t.rest-=e:(t.x+=t.dir*e*G.speed,(t.dir>0?t.x>this.walk[1]:t.x<this.walk[0])&&(t.dir*=-1,t.rest=2.4));let n=Math.floor((t.x*t.dir/G.stride%1+1)*80)%80,r=t.mesh.material.uniforms;r.uCell.value.set(n%10,Math.floor(n/10)),r.uDir.value=t.dir;let i=(e,n)=>Math.exp(-(((t.x-e)/n)**2));r.uGlow.value=1.05+i(-2.6,1.7)*.75+i(1.15,1.2)*.4,t.mesh.position.set(t.x,.2+G.tall*(.5-2/336),-7.3),t.shade.position.set(t.x-t.dir*.06,.235,-7.34)}touch(e){let t=!1,n=new a;for(let r of this.heroes){let{x:i,y:a,z:o}=r.mesh.position,s=(o-e.origin.z)/e.direction.z;e.at(s,n),Math.abs(n.x-i)>.42||Math.abs(n.y-a)>.8||r.hop>0||(r.hop=1,t=!0)}return t}relabel(){this.marks.forEach(e=>e())}update(e,t){let n=.0315;this.man&&(t&&(this.man.x=-.3),this.stroll(t?0:e));for(let r of this.heroes){if(t)continue;r.hop=Math.max(0,r.hop-e*2.1);let i=Math.sin(r.hop*Math.PI)*.62,a=Math.sin((this.time.value+r.phase)*4.2)>.2?n:0;r.mesh.position.y=r.y+Math.round((i+a)/n)*n}}rain(){for(let[n,r,i]of[[-6.4,1,.3],[-3.2,.66,.2]]){let a=new m(new t(26,13),new e({transparent:!0,depthWrite:!1,uniforms:{uTime:this.time,uK:{value:r},uA:{value:i}},vertexShader:W,fragmentShader:`
            varying vec2 vUv; uniform float uTime; uniform float uK; uniform float uA; ${M}
            void main(){
              vec2 p = vUv * vec2(26., 13.) * uK;
              p.x += p.y * .16;
              float col = floor(p.x * 15.);
              float h = hash21(vec2(col, 3.7));
              float y = p.y * .34 + uTime * (2.2 + h * 1.3) + h * 31.;
              float cell = hash21(vec2(col, floor(y)));
              float f = fract(y);
              float s = step(.62, cell) * smoothstep(0., .02, f) * smoothstep(.1 + cell * .1, .02, f);
              s *= smoothstep(.5, .3, abs(fract(p.x * 15.) - .5));
              if(s < .02) discard;
              gl_FragColor = vec4(vec3(.42, .6, .7), s * uA);
            }`}));a.position.set(0,5,n),a.renderOrder=6,this.group.add(a)}}mark(n,r){let i=document.createElement(`canvas`);i.width=512,i.height=Math.round(512*n.h/n.w);let a=new T(i);a.colorSpace=``,a.magFilter=E,a.minFilter=w,a.anisotropy=8;let o=()=>{let e=i.getContext(`2d`);e.reset(),r(e,i.width,i.height),a.needsUpdate=!0};this.jobs.push(async()=>{o(),this.marks.push(o),this.textures.push(a)});let s=I(new m(new t(n.w,n.h),new e({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{tMap:{value:a}},vertexShader:W,fragmentShader:`varying vec2 vUv; uniform sampler2D tMap; void main(){ vec4 c = texture2D(tMap, vUv); gl_FragColor = vec4(pow(c.rgb, vec3(2.2)), c.a); }`})),n);s.renderOrder=1,this.group.add(s)}};function er(e,t,n){e.strokeStyle=e.fillStyle=`#e2b567`,e.textAlign=`center`,e.lineWidth=5;let[r,i,a]=[t/2,n*.47,t*.24];e.beginPath(),e.arc(r,i,a,0,7);for(let t of[.36,.74])e.ellipse(r,i,a*t,a,0,0,7);for(let t of[-.5,0,.5]){let n=Math.sqrt(1-t*t)*a;e.moveTo(r-n,i+t*a),e.lineTo(r+n,i+t*a)}e.stroke(),e.font=`600 66px 'Barlow Condensed', sans-serif`,`letterSpacing`in e&&(e.letterSpacing=`9px`),e.fillText(le.pasaport,r+4,n*.2),e.strokeRect(r-40,n*.8,80,48),e.beginPath(),e.arc(r,n*.8+24,12,0,7),e.moveTo(r-40,n*.8+24),e.lineTo(r-12,n*.8+24),e.moveTo(r+12,n*.8+24),e.lineTo(r+40,n*.8+24),e.stroke()}function tr(e,t,n){e.fillStyle=`#d6c7a8`,e.fillRect(0,0,t,n),e.fillStyle=`#8f8064`,e.fillRect(48,52,t-96,26);for(let n=0;n<9;n++)e.fillRect(48,118+n*34,(t-96)*(n%4==3?.55:.94-n%3*.05),10);e.translate(t/2,n*.72),e.rotate(-.17),e.strokeStyle=e.fillStyle=`#17120f`,e.lineWidth=14,e.strokeRect(-190,-74,380,148),e.font=`400 96px 'Jersey 10', monospace`,e.textAlign=`center`,e.fillText(`BLACK STAMP`,0,32,350)}function nr([e,t]){let n=e*Math.PI/180,r=t*Math.PI/180;return new a(Math.sin(n)*Math.cos(r),Math.sin(r),Math.cos(n)*Math.cos(r))}var rr=e=>`
attribute float aMat;
uniform vec4 uAlbedo[${e}];
uniform float uDrop[${e}];
varying vec3 vW; varying vec3 vN; varying vec2 vL; varying vec4 vAlb;
void main(){
  int m = int(aMat + .5);
  vAlb = uAlbedo[m];
  vec3 p = position;
  p.y -= uDrop[m];
  vW = p;
  vN = normal;
  vL = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,ir=e=>`
uniform sampler2D tFill; uniform sampler2D tSun; uniform sampler2D tPlaster; uniform sampler2D tLeaf;
uniform vec3 uFillScale;
uniform vec3 uSun; uniform vec3 uSunDir; uniform vec3 uSunR; uniform vec3 uSunU;
uniform vec4 uLeaf;
varying vec3 vW; varying vec3 vN; varying vec2 vL; varying vec4 vAlb;
${e?`uniform vec4 uFlames[${e}];`:``}
${M}${N}${ue}
void main(){
  // vAlb.w: 0 sıva, 1 saten (pürüzsüz, hafif parlak), 2 kendi ışıyan
  if(vAlb.w > 1.5){ gl_FragColor = vec4(vAlb.rgb * 1.9, 1.); return; }
  float satin = step(.5, vAlb.w);
  vec3 N = normalize(vN);
  vec3 an = abs(N);
  vec3 T, U; vec2 q;
  if(an.y > max(an.x, an.z)){ q = vW.xz; T = vec3(1., 0., 0.); U = vec3(0., 0., 1.); }
  else if(an.x > an.z){ q = vW.zy; T = vec3(0., 0., 1.); U = vec3(0., 1., 0.); }
  else { q = vW.xy; T = vec3(1., 0., 0.); U = vec3(0., 1., 0.); }
  vec3 a = texture2D(tPlaster, q * .21).xyz - .5;
  vec3 b = texture2D(tPlaster, q.yx * .83 + .31).xyz - .5;
  vec2 bump = a.xy * 1.05 + b.xy * .6;
  float rise = a.z * .7 + b.z * .3;
  bump *= 1. - satin; rise *= 1. - satin;
  vec3 n = normalize(N + (T * bump.x + U * bump.y) * .5);

  vec3 fill = texture2D(tFill, vL).rgb;
  fill = fill * fill * uFillScale;
  ${e?`for(int i = 0; i < ${e}; i++){
    vec3 d = vW - uFlames[i].xyz;
    float k = vnoise(vec2(uTime * 7., float(i) * 9.7)) * .7 + vnoise(vec2(uTime * 17., float(i) * 3.1)) * .3;
    fill *= 1. + (k - .5) * .75 * exp(-dot(d, d) * .16);
  }`:``}
  float sun = texture2D(tSun, vL).r;
  sun *= sun;

  // Eğim: güneşe dönen pürüz parlar, arkası koyulaşır; gölgede ışık gökten gelir
  float relief = (max(dot(n, uSunDir), 0.) + .12) / (max(dot(N, uSunDir), 0.) + .12);
  sun *= clamp(relief, .45, 1.6);
  fill *= 1. + (n.y - N.y) * .85 + rise * .16;

  // Rüzgârda hafifçe sallanan dal gölgesi
  if(uLeaf.w > 0.){
    vec2 l = (vec2(dot(vW, uSunR), dot(vW, uSunU)) - uLeaf.xy) / uLeaf.z;
    float s = sin(uTime * .55) * .02 + sin(uTime * .9 + l.y * 4.) * .009;
    l += vec2(s * (1. - l.y), s * .5) + .5;
    float leaf = texture2D(tLeaf, l, 2.6).r;
    sun *= 1. - leaf * uLeaf.w;
  }

  vec3 alb = vAlb.rgb * (1. + rise * .14);
  // Su çizgisi: ıslak, biraz koyu
  float line = vW.y + (vnoise(vec2(q.x * 1.7, uTime * .3)) - .5) * .05;
  float wet = smoothstep(.16, .03, line) * step(an.y, .7);
  alb *= 1. - wet * .3;

  vec3 col = alb * (fill + uSun * sun);
  // Sudan duvara vuran ışık
  float c = caustic(q * vec2(.85, 1.25), uTime);
  col += alb * uSun * c * exp(-max(vW.y, 0.) * .95) * (1. - an.y) * .2;
  col += (fill * .25 + uSun * sun * .1) * wet;
  if(satin > .5){
    vec3 V = normalize(cameraPosition - vW);
    float rim = pow(1. - max(dot(V, N), 0.), 4.);
    float spec = pow(max(dot(N, normalize(V + uSunDir)), 0.), 60.);
    col += fill * rim * .3 + uSun * sun * spec * .32;
  }
  gl_FragColor = vec4(col, 1.);
}`,ar=new u;async function or(e,t,r=!1){let i=await ar.loadAsync(e);return r&&(i.format=n),i.colorSpace=``,i.magFilter=E,i.minFilter=w,i.generateMipmaps=!0,i.anisotropy=t,i}async function sr(e){let t=await fetch(e);if(!t.ok)throw Error(`${e}: ${t.status}`);let n=await t.arrayBuffer(),r=new Uint32Array(n,0,1)[0],i=new Float32Array(n,8,6),a=new DataView(n,32),o=new Float32Array(r*3),s=new Float32Array(r*3),c=new Float32Array(r*2),l=new Float32Array(r);for(let e=0,t=0;e<r;e++,t+=16){for(let n=0;n<3;n++)o[e*3+n]=i[n]+a.getUint16(t+n*2,!0)/65535*(i[n+3]-i[n]),s[e*3+n]=a.getInt8(t+12+n)/127;l[e]=a.getUint16(t+6,!0),c[e*2]=a.getUint16(t+8,!0)/65535,c[e*2+1]=a.getUint16(t+10,!0)/65535}let u=new h;return u.setAttribute(`position`,new S(o,3)),u.setAttribute(`normal`,new S(s,3)),u.setAttribute(`uv`,new S(c,2)),u.setAttribute(`aMat`,new S(l,1)),u.setIndex(new S(new Uint32Array(n.slice(32+r*16)),1)),u}var cr=class{room;group=new v;sunDir;ready=!1;drop;textures=[];job;constructor(e){this.room=e,this.sunDir=nr(e.sun),this.drop=e.mats.map(()=>0),this.group.visible=!1}load(t,n,r,i,s){return this.job??=(async()=>{let{room:c}=this,l=s?`-k`:``,[u,d,f]=await Promise.all([sr(t(`dunya/${c.name}.bin`)),or(t(`dunya/${c.name}-gok${l}.webp`),i),or(t(`dunya/${c.name}-gunes${l}.webp`),i,!0)]);this.textures=[d,f];let p=new a(0,1,0).cross(this.sunDir).normalize(),h=this.sunDir.clone().cross(p),g=c.leaf,_=new a(...g?.at??[0,0,0]),v=new e({vertexShader:rr(c.mats.length),fragmentShader:ir(c.flames?.length??0),uniforms:{uAlbedo:{value:c.mats.map(e=>{let[t,n]=e.split(`/`),{r,g:i,b:a}=new D(t);return new o(r,i,a,n===`e`?2:+(n===`s`))})},uFlames:{value:(c.flames??[]).map(e=>new o(...e))},uDrop:{value:this.drop},tFill:{value:d},tSun:{value:f},tPlaster:{value:r.plaster},tLeaf:{value:r.leaf},uFillScale:{value:new D(c.shade??`#fff`).multiplyScalar(c.skyScale*c.fill)},uSun:{value:new D(c.sunCol).multiplyScalar(c.sunPow/Math.PI*c.sunGain)},uSunDir:{value:this.sunDir},uSunR:{value:p},uSunU:{value:h},uLeaf:{value:[_.dot(p),_.dot(h),g?.size??1,g?.dark??0]}}});Object.assign(v.uniforms,n);let y=new m(u,v);y.frustumCulled=!1,this.group.add(y),this.ready=!0})()}};function K(e,t,n,r=t){let i=new Float32Array(t*r),a=new Float32Array(t*r),o=n*7919+13;for(let e=0;e<i.length;e++){let t=(o=o*16807%0x7fffffff)/0x7fffffff*Math.PI*2;i[e]=Math.cos(t),a[e]=Math.sin(t)}let s=new Float32Array(e*e),c=e=>e*e*e*(e*(e*6-15)+10);for(let n=0;n<e;n++){let o=(n+.5)/e*r,l=Math.floor(o),u=o-l,d=c(u),f=l%r*t,p=(l+1)%r*t;for(let r=0;r<e;r++){let o=(r+.5)/e*t,l=Math.floor(o),m=o-l,h=c(m),g=l%t,_=(l+1)%t,v=i[f+g]*m+a[f+g]*u,y=i[f+_]*(m-1)+a[f+_]*u,b=i[p+g]*m+a[p+g]*(u-1),x=i[p+_]*(m-1)+a[p+_]*(u-1),S=v+(y-v)*h;s[n*e+r]=(S+(b+(x-b)*h-S)*d)*1.45}}return s}function lr(e,t,n,r){let i=new Uint8Array(t*t*4),a=t-1;for(let r=0;r<t;r++)for(let o=0;o<t;o++){let s=r*t+o,c=e[r*t+(o+1&a)]-e[r*t+(o-1&a)],l=e[(r+1&a)*t+o]-e[(r-1&a)*t+o];i[s*4]=Math.max(0,Math.min(255,127.5-c*n*127)),i[s*4+1]=Math.max(0,Math.min(255,127.5-l*n*127)),i[s*4+2]=Math.max(0,Math.min(255,127.5+e[s]*127)),i[s*4+3]=255}let o=new te(i,t,t,p);return o.wrapS=o.wrapT=l,o.magFilter=E,o.minFilter=w,o.generateMipmaps=!0,o.anisotropy=r,o.needsUpdate=!0,o}function ur(e){let t=1024,n=1023,r=K(t,4,1),i=K(t,7,2),a=K(t,6,9),o=K(t,9,3,34),s=K(t,30,8,11),c=K(t,46,4),l=K(t,150,5),u=K(t,330,6),d=K(t,74,7),f=new Float32Array(t*t);for(let e=0;e<t;e++)for(let p=0;p<t;p++){let m=e*t+p,h=(e+a[m]*120&n)*t+(p+i[m]*120&n)|0,g=o[h]*(.5+r[m])+s[h]*(.5-r[m]),_=Math.max(0,d[h]-.52)*2.2;f[m]=r[m]*.3+i[m]*.14+g*.17+c[m]*.045+l[m]*.04+u[m]*.03-_*_*.5}return lr(f,t,5.2,e)}function dr(e){let t=K(256,5,11),n=K(256,8,12),r=K(256,15,13),i=new Float32Array(65536);for(let e=0;e<i.length;e++)i[e]=t[e]*.6+n[e]*.3+r[e]*.06;return lr(i,256,14,e)}function ei(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,512,512),t.fillStyle=t.strokeStyle=`#fff`,t.lineCap=`round`;let n=5,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff,i=(e,n,r,i)=>{t.save(),t.translate(e,n),t.rotate(r),t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(i*.45,-i*.17,i,0),t.quadraticCurveTo(i*.45,i*.17,0,0),t.fill(),t.restore()};for(let[e,n,a,o,s,c]of[[512,40,330,90,120,300],[512,130,400,210,300,420],[420,0,250,60,60,120]]){t.lineWidth=5,t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(a,o,s,c),t.stroke();for(let t=2;t<17;t++){let l=t/17,u=1-l,d=u*u*e+2*u*l*a+l*l*s,f=u*u*n+2*u*l*o+l*l*c,p=Math.atan2(2*u*(o-n)+2*l*(c-o),2*u*(a-e)+2*l*(s-a)),m=78*(1-l*.5)*(.8+r()*.4);i(d,f,p+.75+r()*.2,m),i(d,f,p-.75-r()*.2,m)}}let a=new T(e);return a.minFilter=w,a.generateMipmaps=!0,a}var ti={"62.5%":`extra-condensed`,"75%":`condensed`,"87.5%":`semi-condensed`},q=40,ni=class{node;texture;el=document.createElement(`canvas`);box={x:0,y:0,w:1,h:1};dpr=1;constructor(e){this.node=e,this.el.width=this.el.height=2,this.texture=new T(this.el),this.texture.colorSpace=``,this.texture.magFilter=E,this.texture.minFilter=w}draw(e){let t=this.node.getBoundingClientRect();if(!t.width)return;let n=[];this.node.querySelectorAll(`[data-t]`).forEach(e=>{let r=e.firstChild;if(!r?.textContent)return;let i=getComputedStyle(e);for(let e of r.textContent.matchAll(/\S+/g)){let a=document.createRange();a.setStart(r,e.index),a.setEnd(r,e.index+e[0].length);let o=a.getBoundingClientRect(),s=i.textTransform===`uppercase`?e[0].toLocaleUpperCase(document.documentElement.lang):e[0];n.push({text:s,x:o.left-t.left,y:o.top-t.top,h:o.height,style:i}),this.grow(n.length===1,o.left-t.left,o.top-t.top,o.width,o.height)}});let r=Math.ceil((this.box.w+80)*e),i=Math.ceil((this.box.h+80)*e);this.dpr=e,(this.el.width!==r||this.el.height!==i)&&(this.el.width=r,this.el.height=i,this.texture.dispose());let a=this.el.getContext(`2d`);a.fillStyle=`#000`,a.fillRect(0,0,r,i),a.fillStyle=`#fff`,a.textBaseline=`alphabetic`;for(let t of n){let n=t.style,r=parseFloat(n.fontSize);a.font=`${n.fontStyle} ${n.fontWeight} ${ti[n.fontStretch]??`normal`} ${r*e}px ${n.fontFamily}`,`letterSpacing`in a&&(a.letterSpacing=`${(parseFloat(n.letterSpacing)||0)*e}px`);let i=a.measureText(t.text),o=i.fontBoundingBoxAscent??r*e,s=i.fontBoundingBoxDescent??r*e*.25,c=(t.y-this.box.y+q+t.h/2)*e+(o-s)/2;a.fillText(t.text,(t.x-this.box.x+q)*e,c)}this.texture.needsUpdate=!0}grow(e,t,n,r,i){let a=this.box;if(e)Object.assign(a,{x:t,y:n,w:r,h:i});else{let e=Math.max(a.x+a.w,t+r),o=Math.max(a.y+a.h,n+i);a.x=Math.min(a.x,t),a.y=Math.min(a.y,n),a.w=e-a.x,a.h=o-a.y}}get right(){return this.node.getBoundingClientRect().left+this.box.x+this.box.w}rect(e,t){let n=this.node.getBoundingClientRect(),r=this.el.width/this.dpr,i=this.el.height/this.dpr,a=Math.round((n.left+this.box.x-q)*this.dpr)/this.dpr,o=Math.round((n.top+this.box.y-q)*this.dpr)/this.dpr;return[a/e,1-(o+i)/t,r/e,i/t]}},ri=`
uniform mat4 textureMatrix;
varying vec4 vProj;
varying vec3 vW;
varying vec4 vC;
void main(){
  vProj = textureMatrix * vec4(position, 1.);
  vec4 w = modelMatrix * vec4(position, 1.);
  vW = w.xyz;
  gl_Position = vC = projectionMatrix * viewMatrix * w;
}`,ii=`
uniform sampler2D tDiffuse; uniform sampler2D tWaves; uniform sampler2D tRipple;
uniform vec3 uWater; uniform vec4 uArea; uniform float uRough;
uniform vec3 uCalm; uniform vec3 uCalmColor;
varying vec4 vProj; varying vec3 vW; varying vec4 vC;
${M}${N}

vec2 slope(vec2 p, float dist){
  float t = uTime;
  vec2 a = texture2D(tWaves, p * .052 + vec2(t * .0062, t * .0104)).xy - .5;
  vec2 b = texture2D(tWaves, mat2(.8, .6, -.6, .8) * p * .105 + vec2(-t * .0105, t * .0072)).xy - .5;
  vec2 s = (a * 1. + b * .55) * uRough;
  vec2 u = (p - uArea.xy) / uArea.zw;
  if(u.x > .01 && u.x < .99 && u.y > .01 && u.y < .99){
    vec2 e = vec2(1. / 352., 1. / 224.);
    float l = texture2D(tRipple, u - vec2(e.x, 0.)).r, r = texture2D(tRipple, u + vec2(e.x, 0.)).r;
    float d = texture2D(tRipple, u - vec2(0., e.y)).r, w = texture2D(tRipple, u + vec2(0., e.y)).r;
    s += vec2(l - r, d - w) * 1.5;
  }
  return s / (1. + dist * .035 + dist * dist * .0024);
}

void main(){
  vec3 v = cameraPosition - vW;
  float dist = length(v);
  v /= dist;
  vec2 s = slope(vW.xz, dist);
  vec3 n = normalize(vec3(s.x, 1., s.y));

  vec2 uv = vProj.xy / vProj.w;
  vec2 off = vec2(-n.x * .5, n.z * .95);
  // Yakındaki su yansımayı biraz daha yumuşatır
  vec2 soft = vec2(.0012, .0034) * smoothstep(3., 11., dist) + .0004;
  vec3 refl = texture2D(tDiffuse, uv + off).rgb * .4
            + texture2D(tDiffuse, uv + off * 1.04 + soft).rgb * .3
            + texture2D(tDiffuse, uv + off * .96 - soft).rgb * .3;

  // Dik ekranda yazı suyun üstüne gelir: orada yansıma dağılır, su kendi rengine yaklaşır
  float calm = uCalm.z * smoothstep(uCalm.x, uCalm.y, vC.y / vC.w);
  if(calm > 0.) refl = mix(refl, textureLod(tDiffuse, uv + off * .6, 6.).rgb, calm * .9);

  // Yansıtma oranı düz yüzeyden hesaplanır: dalga kenarlarında koyu çizgi kalmaz
  float c = max(dot(v, normalize(vec3(s.x * .25, 1., s.y * .25))), 0.);
  float fres = mix(.42, .98, pow(1. - c, 2.6));
  vec3 deep = uWater * (.86 + n.z * .9);
  vec3 col = mix(deep, refl, fres);
  // Dalga sırtında gökten gelen ince ışık
  col += mix(uHorizon, vec3(1.), .3) * uSkyGain * smoothstep(.03, .16, length(s)) * .05;
  col = mix(col, uCalmColor * (.95 + n.z * .8), calm * .62);
  gl_FragColor = vec4(col, 1.);
}`,ai=class{mesh;target;twin=new O;matrix=new b;constructor(n,r){this.target=new A(64,64,{type:y,minFilter:w,magFilter:E,generateMipmaps:!0,samples:r});let i=F.AREA,a=new e({vertexShader:ri,fragmentShader:ii});a.uniforms={...n,tDiffuse:{value:this.target.texture},textureMatrix:{value:this.matrix},uArea:{value:new o(i.x,i.z,i.w,i.h)}},this.mesh=new m(new t(600,600),a),this.mesh.rotation.x=-Math.PI/2,this.mesh.updateMatrixWorld(),this.mesh.frustumCulled=!1}reflect(e,t,n){let{twin:r}=this,i=new a().setFromMatrixPosition(n.matrixWorld),o=new a(0,0,-1).transformDirection(n.matrixWorld),s=new a(0,1,0).transformDirection(n.matrixWorld);r.position.set(i.x,-i.y,i.z),r.up.set(s.x,-s.y,s.z),r.lookAt(i.x+o.x,-(i.y+o.y),i.z+o.z),r.projectionMatrix.copy(n.projectionMatrix),r.projectionMatrix.elements[8]*=-1,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.updateMatrixWorld(),this.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.matrix.multiply(r.projectionMatrix).multiply(r.matrixWorldInverse).multiply(this.mesh.matrixWorld),this.mesh.visible=!1,e.setRenderTarget(this.target),e.render(t,r),this.mesh.visible=!0}resize(e,t){this.target.setSize(Math.max(64,e|0),Math.max(64,t|0))}},{clamp:J,lerp:Y,smoothstep:X}=x,Z=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,Q=(e,t)=>1-Math.exp(-e*t),$=.27;function oi(e){return[`giris`,...e.map((e,t)=>e.oda??j[t%j.length]),`piyano`,`gece`]}var si=class{opts;renderer;scene=new ee;camera=new O(40,1,.1,900);stops;quad=new et;trail=new rt;ripples=new F;water;sky;bed;post;common;shared;aniso;tweens=[];target=0;p=0;active=-1;intro=1;introColor;open=0;openIndex=-1;hovered=-1;under=-1;drip=0;mouse=new i;mouseSoft=new i;ray=new r;floor=new f(new a(0,1,0),0);lastHit=new a(999,0,0);audio=0;last=0;raf=0;size={w:1,h:1};tall=!1;quality=1;slow=0;fast=0;calm=0;raises=0;reveal=0;wait=0;keys=[];keyAt=-1;constructor(n,r,i){this.opts=i,this.renderer=new ne({canvas:n,antialias:!1,alpha:!1,stencil:!1,powerPreference:`high-performance`}),this.renderer.autoClear=!0,this.aniso=Math.min(i.light?4:16,this.renderer.capabilities.getMaxAnisotropy()),this.common={plaster:ur(this.aniso),leaf:ei()},this.introColor=new D(i.intro),this.shared={uZenith:{value:new D},uMid:{value:new D},uHorizon:{value:new D},uSkyGain:{value:1},uNight:{value:0},uTime:{value:20},uWater:{value:new D},uRough:{value:.34},tWaves:{value:dr(this.aniso)},tRipple:this.ripples.out,uCalm:{value:new a},uCalmColor:{value:new D}},this.stops=oi(r).map(e=>{let t=ce(e),n=new dn(t,this.shared.uTime),r=new cr(t);return r.group.add(n.group),{room:t,lens:{s:1,x:0,y:0,calm:[0,0]},view:r,pictures:[],props:n,loaded:!1}}),r.forEach((e,t)=>{let n=this.stops[t+1],{room:r}=n,a=e.sahne??[e.kapak];n.pictures=r.screens.map((n,o)=>e.pano?new V(t,n,e.pano.sayfalar,e.pano.baslik,this.shared.uTime,i.onFlap):new on({files:a[o]??a[0],index:t,panel:n,portal:r.name===`karanlik`,open:r.name===`makam`,crisp:!!r.pixel},this.trail.out,this.shared.uTime)),n.pictures.forEach(e=>n.view.group.add(e.mesh))});let o=this.stops[this.stops.length-2];if(i.photos.length){let{group:e,pic:t}=sn(i.photos,[.55,3.35,-10],o.view.sunDir,this.trail.out,this.shared.uTime);o.view.group.add(e),o.pictures=[t],o.photo=e,o.room.span=[-.5,-10,1.6,-10]}for(let e of this.stops){if(e.room.orb){let t={value:new D(e.room.sunCol).multiplyScalar(e.room.sunPow/Math.PI)};e.orb=new ot(e.room.orb,e.view.sunDir,t,this.shared.uTime,e.room.night??0,i.light?256:512),e.view.group.add(e.orb.mesh)}this.scene.add(e.view.group)}this.sky=new m(new c(600,48,32),new e({side:1,depthWrite:!1,uniforms:this.shared,vertexShader:`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; ${M}${N} void main(){ gl_FragColor = vec4(skyFull(normalize(vD)), 1.); }`})),this.sky.frustumCulled=!1,this.sky.renderOrder=-1,this.scene.add(this.sky),this.water=new ai(this.shared,i.light?2:4),this.scene.add(this.water.mesh),this.bed=new m(new t(600,600),new oe),this.bed.rotation.x=-Math.PI/2,this.bed.visible=!1,this.scene.add(this.bed),this.post=new un(4,this.shared.uTime,this.trail.out),n.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.stop(),i.onLost()}),this.buildKeys()}get stationCount(){return this.stops.length}setTitles(e){e.forEach((e,t)=>{e&&this.stops[t]&&(this.stops[t].title=new ni(e))}),this.drawTitles(),this.compose()}relabel(e){this.stops.forEach((t,n)=>{t.props.relabel();let r=e[n-1]?.pano;r&&t.pictures.forEach(e=>e instanceof V&&e.relabel(r.sayfalar,r.baslik))}),this.drawTitles(),this.compose()}drawTitles(){let e=this.dpr();this.stops.forEach(t=>t.title?.draw(e))}async loadStop(e){let t=this.stops[e];await Promise.all([t.view.load(this.opts.resolve,this.shared,this.common,this.aniso,this.opts.light),t.props.load(this.opts.resolve),...t.pictures.map(e=>e.load(this.opts.resolve,this.aniso))]);for(let e of[...t.view.textures,...t.props.textures,...t.pictures.flatMap(e=>e.textures)])this.renderer.initTexture(e);if(t.view.group.visible=!0,await this.renderer.compileAsync(t.view.group,this.camera,this.scene),t.view.group.visible=e===this.active,t.orb){let n=this.active;this.setRoom(e),this.water.mesh.visible=!1,this.bed.visible=!0,this.bed.material.color.set(t.room.water).multiplyScalar(.8),t.orb.capture(this.renderer,this.scene),this.water.mesh.visible=!0,this.bed.visible=!1,this.setRoom(n<0?e:n)}t.loaded=!0}async load(e,t){await this.renderer.compileAsync(this.scene,this.camera),t(.4),await this.loadStop(e),t(1);let n=this.stops.map((e,t)=>t).filter(t=>t!==e);n.sort((t,n)=>Math.abs(t-e)-Math.abs(n-e)),(async()=>{for(let e of n)await this.loadStop(e).catch(t=>console.error(`Oda yüklenemedi: ${this.stops[e].room.name}`,t))})()}resize(e,t){this.size={w:e,h:t};let n=e/t;this.tall=n<=1,this.camera.aspect=n,this.trail.resize(n),this.applySize(),this.drawTitles(),this.compose()}lensFov(e){if(this.tall)return e.fovP;let t=this.camera.aspect;return t>1.9?e.fov*Math.max(.8,(1.9/t)**.45):e.fov}compose(){let{w:e,h:t}=this.size,n=new O(40,e/t,.1,900),r=new a,i=(i,a,o)=>(r.set(i,a,o).project(n),[(r.x+1)/2*e,(1-r.y)/2*t]),o=e<=640,s=J(e*.026,20,40),c=o?0:38;for(let a of this.stops){let{room:l,lens:u,title:d}=a,f=d?.node.closest(`.copy`);if(!d||!f)continue;n.fov=this.lensFov(l),n.updateProjectionMatrix(),n.position.fromArray(this.tall?l.camP:l.cam),n.lookAt(r.fromArray(this.tall?l.aimP:l.aim)),n.updateMatrixWorld();let p=f.getBoundingClientRect();u.calm=[0,0];let m=(n,r,a,o)=>{let[s,c]=i(n,0,-10);u.s=r/(i(n+1,0,-10)[0]-s),u.x=2*(a-e/2-u.s*(s-e/2))/e,u.y=-2*(o-t/2-u.s*(c-t/2))/t},h=(n,r,a)=>{let[o,s]=i(n,r,a);return[e/2+u.s*(o-e/2)+u.x*e/2,t/2+u.s*(s-t/2)-u.y*t/2]};if(!this.tall){if(u.s=1,u.x=u.y=0,!l.span||l.name===`giris`)continue;let[n,r,a,o]=l.span,m=p.left<e/2,h=Math.max(d.right,f.querySelector(`.body`)?.getBoundingClientRect().right??0),g=m?h+26:s,_=m?e-s-c-8:p.left-26,v=i(n,0,r)[0],y=i(a,0,o)[0],b=J((_-g)/(y-v),.55,1),x=t=>b*(t-e/2)+e/2,S=x(v)<g?g-x(v):x(y)>_?_-x(y):0,[,C]=i(0,0,-10);u.s=b,u.x=2*S/e,u.y=-2*(1-b)*(C-t/2)/t;continue}let g;if(l.screens){let{at:t,w:n,h:r}=l.screens[0],[i,a]=t,u=Math.max(n,l.genis??4.2),d=Math.min((o?.9:.56)*e/u,(p.top-62)/(a+r/2+.9)),f=u/2*d;g=p.top-.6*d,m(i,d,o?e/2:i>0?e-s-c-f:s+f,g)}else if(l.keys){g=p.bottom+24;let e=Math.max(o?78:86,(g-44)/6.8),t=a.photo,n=()=>o?m(-3,e,0,g):m(t?1.62:-3.25,e,p.left-28,g);n();let r=Math.min(...l.keys.map(e=>h(e.x,e.y+e.h,e.z)[1]));if(g+=Math.max(0,p.bottom+16-r),n(),t&&o){let n=t=>{let n=(g-t)/e;for(let r=0;r<4;r++)n+=(h(-2,n,-10)[1]-t)/e;return n},[r,i]=[n(p.top-20),n(68)],a=(i-r)/2.85,o=(r+i)/2,[c,l]=[h(-3,o,-10)[0],h(-2,o,-10)[0]];t.scale.setScalar(a),t.position.set(-3+(s-c)/(l-c)+1.03*a,o,-10)}else t?.scale.setScalar(1),t?.position.set(.55,3.35,-10)}else if(l.name===`gece`){let t=Math.min(e*.8/4.3,(p.top-62)/7.4);g=p.top-1.1*t,m(0,t,e/2,g)}else g=t*.79,m(l.orb[0],(g-t*.07)/7.5,e*(o?.8:.76),g);!l.keys&&l.name!==`giris`&&(u.calm=[1-2*(p.top-40)/t,1-2*(p.top+30)/t])}this.photoY(),this.strolls(),this.active>=0&&this.setRoom(this.active)}strolls(){let e=this.stops.find(e=>e.room.name===`makam`);if(!e)return;let{room:t,lens:n}=e,r=new O(this.lensFov(t),this.camera.aspect,.1,900);r.position.fromArray(this.tall?t.camP:t.cam),r.lookAt(...this.tall?t.aimP:t.aim),r.updateMatrixWorld();let i=e=>new a(e,.2,-7.3).project(r).x*n.s+n.x,o=i(0),s=i(1)-o;e.props.walk=[(-1-o)/s-1,(1-o)/s+1]}photoY(){if(!this.tall)for(let e of this.stops)e.photo?.scale.setScalar(1),e.photo?.position.set(.55,3.35,-10)}dpr(){return Math.min(window.devicePixelRatio||1,this.opts.light?2.5:2)}applySize(){let{w:e,h:t}=this.size,n=this.dpr(),r=Math.max(2,Math.round(e*n)),i=Math.max(2,Math.round(t*n));this.renderer.setSize(r,i,!1);let a=this.opts.light?Math.min(1,1.75/n):n<1.5?1.5/n:1,o=Math.sqrt((this.opts.light?22e5:64e5)/(r*i)),s=Math.min(a,o)*this.quality;this.post.resize(r,i,s);let c=s*(this.opts.light?.6:.75);this.water.resize(r*c,i*c)}start(){if(this.raf)return;this.last=performance.now();let e=t=>{this.raf=requestAnimationFrame(e);let n=t-this.last;this.last=t,this.frame(Math.min(n/1e3,.1)),this.adapt(n)};this.raf=requestAnimationFrame(e)}stop(){cancelAnimationFrame(this.raf),this.raf=0}adapt(e){e>250||document.hidden||(e>30?this.slow++:this.fast++,this.slow+this.fast<90||(this.slow>50&&this.quality>.45?(this.quality=Math.max(.45,this.quality*.8),this.calm=0,this.applySize()):this.slow<4&&this.quality<1&&++this.calm>=4&&this.raises<2&&(this.quality=Math.min(1,this.quality/.8),this.calm=0,this.raises++,this.applySize()),this.slow=this.fast=0))}setProgress(e){this.target=J(e,0,this.stationCount-1)}jump(e){this.target=this.p=J(e,0,this.stationCount-1)}setAudio(e){this.audio=e}pointer(e,t){if(this.mouse.set(e,t),this.opts.reduced||this.openIndex>=0||this.intro>.6)return;this.trail.move(e,t),this.ray.setFromCamera(this.mouse,this.camera);let n=this.ray.ray.intersectPlane(this.floor,new a);if(n&&n.z>F.AREA.z&&n.distanceTo(this.camera.position)<16){let e=n.distanceTo(this.lastHit);e>.12&&(e<5&&this.ripples.drop(n.x,n.z,.34,-Math.min(.055,.018+e*.03)),this.lastHit.copy(n))}else this.lastHit.set(999,0,0);this.pressKey();let r=this.stops[this.active];r?.loaded&&r.props.touch(this.ray.ray)&&this.opts.onHop()}leave(){this.mouse.set(0,0),this.trail.leave(),this.keyAt=-1}splash(e,t){if(this.opts.reduced)return;this.ray.setFromCamera(new i(e,t),this.camera);let n=this.ray.ray.intersectPlane(this.floor,new a);n&&n.distanceTo(this.camera.position)<20&&this.ripples.drop(n.x,n.z,.42,-.3)}pick(e,t){let n=this.stops[this.active];if(!n?.pictures.length||n.pictures[0].index<0||!n.loaded||Math.abs(this.p-this.active)>.32)return-1;this.ray.setFromCamera(new i(e,t),this.camera);let r=this.ray.intersectObjects(n.pictures.map(e=>e.mesh),!1)[0];if(this.under=n.pictures.findIndex(e=>e.mesh===r?.object),!r?.uv)return-1;let a=n.pictures[this.under];return a.mesh.material.uniforms.uPoint.value.copy(r.uv),a instanceof V&&a.stir(r.uv.x,r.uv.y),a.index}hover(e){this.hovered=e,e<0&&(this.under=-1)}buildKeys(){let e=this.stops.findIndex(e=>e.room.keys),t=this.stops[e]?.room;if(!t?.keys)return;let n=[0,2,4,5,7,9,11],r=-1;for(let e of t.keys){e.black||r++;let t=48+Math.floor(r/7)*12+n[r%7]+ +!!e.black,i=new re(new a(e.x-e.w/2,e.y-e.h,e.z-e.d/2),new a(e.x+e.w/2,e.y,e.z+e.d/2));this.keys.push({key:e,box:i,midi:t,press:0,hold:!1})}}onPiano(){let e=this.stops[this.active];return!!e?.room.keys&&e.loaded&&Math.abs(this.p-this.active)<$}pressKey(){if(!this.onPiano()){this.keyAt=-1;return}let e=-1,t=1/0,n=new a;if(this.keys.forEach((r,i)=>{if(!this.ray.ray.intersectBox(r.box,n))return;let a=n.distanceTo(this.ray.ray.origin);a<t&&(t=a,e=i)}),e===this.keyAt||(this.keyAt=e,e<0))return;let{key:r,midi:i}=this.keys[e];this.opts.onKey(i),this.ripples.drop(r.x,r.z+r.d/2+.25,.32,-.16)}enter(){return this.tween(`intro`,this.opts.reduced?500:3e3,e=>{this.intro=1-e})}skipIntro(){this.intro=0}pageColor(e){return new D(this.stops[e+1].room.page)}async openProject(e,t=!1){this.openIndex=e,this.post.final.uniforms.uPageColor.value.copy(this.pageColor(e));let n=this.open;t?(this.jump(e+1),this.setOpen(1)):await this.tween(`open`,this.opts.reduced?420:1750,e=>this.setOpen(Y(n,1,e)))}async closeProject(){let e=this.open;await this.tween(`open`,this.opts.reduced?420:1500,t=>this.setOpen(Y(e,0,t))),this.openIndex=-1}async switchProject(e){let t=this.post.final.uniforms.uPageColor.value,n=t.clone(),r=this.pageColor(e);await this.tween(`swap`,this.opts.reduced?300:700,e=>t.lerpColors(n,r,Z(e))),this.openIndex=e,this.jump(e+1)}setOpen(e){this.open=e,this.post.final.uniforms.uPage.value=this.opts.reduced?e:Z(J((e-.42)/.58,0,1))}tween(e,t,n){return this.tweens=this.tweens.filter(t=>t.key!==e||(t.done(),!1)),new Promise(r=>this.tweens.push({key:e,t:0,dur:t,fn:n,done:r}))}setRoom(e){let{shared:t}=this,n=this.stops[e];this.stops.forEach((t,n)=>{t.view.group.visible=n===e}),e!==this.active&&(this.stops[this.active]?.pictures.forEach(e=>e.rest()),n.pictures.forEach(e=>e.wake()),n.props.wake(),this.post.setPixel(n.room.pixel),this.reveal=0,this.keyAt=-1),this.active=e;let r=n.room;t.uZenith.value.set(r.zenith),t.uMid.value.set(r.mid),t.uHorizon.value.set(r.horizon),t.uSkyGain.value=r.sky,t.uNight.value=r.night??0,t.uWater.value.set(r.water),t.uCalmColor.value.set(r.dive),t.uCalm.value.set(n.lens.calm[0],n.lens.calm[1],+!!n.lens.calm[0]);let i=this.post.final.uniforms;i.uInk.value.set(r.ink),i.uTop.value=r.top??(r.tone===`dark`?.35:-.5),i.tText.value=n.title?.texture??null,i.uTextOn.value=n.title&&!this.opts.reduced?1:0}diveColor(e,t){let n=Math.round(e),r=e-n,i=J(n+Math.sign(r),0,this.stationCount-1);return t.set(this.stops[n].room.dive).lerp(new D(this.stops[i].room.dive),Math.abs(r)),this.intro>0&&t.lerp(this.introColor,X(this.intro,.25,.9)),t}frame(e){let{opts:t,camera:n,shared:r}=this,i=this.post.final.uniforms;t.reduced||(r.uTime.value+=e);for(let t of[...this.tweens])t.t=Math.min(1,t.t+e*1e3/t.dur),t.fn(t.t),t.t>=1&&(this.tweens=this.tweens.filter(e=>e!==t),t.done());t.reduced?this.p=Math.round(this.target):this.p+=(this.target-this.p)*Q(e,5),Math.abs(this.target-this.p)<4e-4&&(this.p=this.target);let a=this.p,o=J(Math.round(a),0,this.stationCount-1);o!==this.active&&(t.reduced&&this.active>=0&&this.tween(`fade`,420,e=>i.uFade.value=1-e),this.setRoom(o));let s=this.stops[o],c=s.room;if(t.onFrame(a,c.tone,c.ink),t.reduced||(i.uSeed.value=(i.uSeed.value+13.7)%311),i.uPage.value>=1){this.post.render(this.renderer,this.quad);return}let l=a-o,u=Math.abs(l),d=t.reduced?0:X(u,$,.49);this.wait+=(+!s.loaded-this.wait)*(s.loaded?Q(e,3.5):1),d=Math.max(d,X(this.wait,0,1),t.reduced?0:1-Z(J((1-this.intro)*1.12,0,1))),t.reduced&&this.intro>0&&(i.uFade.value=this.intro),i.uDive.value=d,this.diveColor(a,i.uDiveColor.value),this.mouseSoft.lerp(this.mouse,Q(e,2.6)),t.reduced||(this.trail.step(this.renderer,this.quad,e),this.ripples.step(this.renderer,this.quad,e));let f=s.loaded&&d<.35&&this.open<.05&&this.intro<.6;this.reveal=t.reduced?1:J(this.reveal+(f?e/1.8:-e/.45),0,1),i.uReveal.value=this.reveal,s.title&&i.uTextOn.value&&(i.uText.value.fromArray(s.title.rect(this.size.w,this.size.h)),i.uLod.value=Math.max(0,Math.log2(s.title.dpr*1.35))),d>=1||(this.place(s,l,d),s.orb?.update(r.uTime.value,this.audio,t.reduced),s.props.update(e,t.reduced),s.pictures.forEach((n,r)=>{let i=n.mesh.material.uniforms,a=+(n.index>=0&&this.hovered===n.index&&r===Math.max(0,this.under)&&this.openIndex<0&&!t.reduced);i.uHover.value+=(a-i.uHover.value)*Q(e,5),i.uOpen.value=this.openIndex>=0&&this.openIndex===n.index&&r===0&&!t.reduced?X(Z(this.open),.1,.7):0,n.update(e,t.reduced||this.openIndex>=0)}),c.rain&&!t.reduced&&(this.drip-=e)<0&&(this.drip=.05+Math.random()*.11,this.ripples.drop(-9+Math.random()*18,-6.9+Math.random()*8,.16,-.05-Math.random()*.05)),c.keys&&this.keys.forEach((t,n)=>{let r=+(n===this.keyAt);t.press+=(r-t.press)*Q(e,r?22:7),s.view.drop[t.key.mat]=t.press*(t.key.black?.1:.13)}),this.water.reflect(this.renderer,this.scene,n),this.renderer.setRenderTarget(this.post.scene),this.renderer.render(this.scene,n)),this.post.render(this.renderer,this.quad)}place({room:e,lens:t},n,r){let{opts:i,camera:o,tall:s}=this,c=new a().fromArray(s?e.camP:e.cam),l=new a().fromArray(s?e.aimP:e.aim),u=this.lensFov(e),d=0;if(!i.reduced){let e=1-this.open,t=this.shared.uTime.value;c.z-=n*3.4,c.x+=n*.7,c.y=Y(c.y,.5,r*.75),c.x+=(this.mouseSoft.x*.62+Math.sin(t*.21)*.05)*e,c.y+=(this.mouseSoft.y*.22+Math.sin(t*.33)*.03)*e,l.x+=this.mouseSoft.x*1.05*e,l.y+=this.mouseSoft.y*.42*e;let i=this.intro*this.intro;c.z+=i*5,c.y+=i*.8}if(this.openIndex>=0&&this.open>0&&!i.reduced&&e.screens){let e=d=Z(J(this.open/.86,0,1)),{mesh:t,panel:n}=this.stops[this.active].pictures[0],r=t.getWorldPosition(new a),i=new a(0,0,1).applyQuaternion(t.quaternion),s=Math.tan(u*Math.PI/360),f=Math.min(n.h/2.34/s,n.w/2.58/(s*o.aspect));c.lerp(r.clone().addScaledVector(i,f*.92),e),l.lerp(r,Math.min(1,e*1.4))}o.fov=u,o.updateProjectionMatrix();let f=Y(t.s,1,d),p=o.projectionMatrix.elements;p[0]*=f,p[5]*=f,p[8]=-Y(t.x,0,d),p[9]=-Y(t.y,0,d),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),c.y=Math.max(.3,c.y),o.position.copy(c),o.lookAt(l),o.updateMatrixWorld()}};function ci(){try{return!!document.createElement(`canvas`).getContext(`webgl2`)}catch{return!1}}export{si as World,ci as hasWebGL};