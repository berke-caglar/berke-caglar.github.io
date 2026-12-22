import{A as e,B as t,C as n,D as r,E as i,F as a,G as o,H as s,I as c,J as l,K as u,L as d,M as f,N as p,O as m,P as h,R as g,S as _,T as v,U as y,V as b,W as x,Y as S,_ as C,a as ee,b as te,c as w,d as T,f as ne,g as re,h as ie,i as E,j as D,k as O,l as ae,m as oe,n as se,o as ce,p as le,q as k,r as A,s as ue,t as de,u as j,v as M,w as et,x as N,y as tt,z as P}from"./glsl-Cr-zMYtP.js";import{n as nt,r as rt,t as it}from"./index-kUcG7N20.js";var at=class{scene=new g;cam=new m(-1,1,1,-1,0,1);mesh=new v(new D(2,2));constructor(){this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}render(e,t,n){this.mesh.material=t,e.setRenderTarget(n),e.render(this.scene,this.cam)}},F=(e,t)=>new P({vertexShader:se,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}),ot=(e,t)=>new S(e,t,{type:M,minFilter:N,magFilter:N,depthBuffer:!1}),st=class{mat;a;b;out;constructor(e,t,n){this.mat=n,this.a=ot(e,t),this.b=ot(e,t),this.out={value:this.a.texture}}step(e,t){this.mat.uniforms.tPrev.value=this.a.texture,t.render(e,this.mat,this.b),[this.a,this.b]=[this.b,this.a],this.out.value=this.a.texture}setSize(e,t){this.a.setSize(e,t),this.b.setSize(e,t)}},ct=class{mat=F(`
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
    }`,{tPrev:{value:null},uSeg:{value:new k(-1,-1,-1,-1)},uVel:{value:new o},uAspect:{value:1},uAdd:{value:0},uKeep:{value:.97},uSize:{value:.115}});buf=new st(8,8,this.mat);out=this.buf.out;at=new o(-1,-1);to=new o(-1,-1);vel=new o;live=!1;resize(e){this.buf.setSize(Math.round(180*Math.max(1,e)),Math.round(180*Math.max(1,1/e))),this.mat.uniforms.uAspect.value=e}move(e,t){this.to.set(e*.5+.5,t*.5+.5),this.live||this.at.copy(this.to),this.live=!0}leave(){this.live=!1}step(e,t,n){let r=this.mat.uniforms,i=this.at.clone();this.at.lerp(this.to,1-Math.exp(-n*16));let a=this.at.clone().sub(i);this.vel.lerp(a.clone().divideScalar(Math.max(n,.004)),1-Math.exp(-n*12));let o=this.vel.length();r.uSeg.value.set(i.x,i.y,this.at.x,this.at.y),r.uVel.value.copy(this.vel).clampLength(0,2.2),r.uAdd.value=this.live?Math.min(1,.34+o*1.6)*Math.min(1,o*24+.55):0,r.uKeep.value=Math.exp(-n*.8),this.buf.step(e,t)}},lt=class e{static AREA={x:-11,z:-11,w:22,h:14};mat=F(`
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
    }`,{tPrev:{value:null},uCell:{value:new o(1/352,1/224)},uArea:{value:new o(e.AREA.w,e.AREA.h)},uDrop:{value:new k},uDrop2:{value:new k}});buf=new st(352,224,this.mat);out=this.buf.out;queue=[];acc=0;quiet=999;drop(t,n,r,i){let a=e.AREA;this.queue.push(new k((t-a.x)/a.w,(n-a.z)/a.h,r,i)),this.queue.length>6&&this.queue.shift(),this.quiet=0}step(e,t,n){this.acc=Math.min(this.acc+n,.05),this.quiet+=n;let r=this.mat.uniforms;for(;this.acc>=1/60;)this.acc-=1/60,this.quiet>14||(r.uDrop.value.copy(this.queue.shift()??new k(0,0,1,0)),r.uDrop2.value.copy(this.queue.shift()??new k(0,0,1,0)),this.buf.step(e,t))}},ut=`
varying vec3 vW; varying vec3 vN;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,dt=`
uniform samplerCube tEnv; uniform vec3 uSunDir; uniform vec3 uSun; uniform float uTime; uniform float uPulse;
varying vec3 vW; varying vec3 vN;
${A}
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
  gl_FragColor = vec4(col * (1. + uPulse * .25), 1.);
}`,en=class{mesh;cube;cam;fresh=!1;home;constructor([e,t,n,r],i,a,o,c){this.cube=new ee(c,{type:M,generateMipmaps:!0,minFilter:_}),this.cam=new ne(.05,700,this.cube),this.home=new u(e,t,n),this.mesh=new v(new s(r,96,64),new P({vertexShader:ut,fragmentShader:dt,uniforms:{tEnv:{value:this.cube.texture},uSunDir:{value:i},uSun:a,uTime:o,uPulse:{value:0}}})),this.mesh.position.copy(this.home),this.cam.position.copy(this.home)}capture(e,t){this.fresh||(this.fresh=!0,this.mesh.visible=!1,this.cam.update(e,t),this.mesh.visible=!0)}update(e,t,n){this.mesh.material.uniforms.uPulse.value=t,n||(this.mesh.position.y=this.home.y+.1+Math.sin(e*.8)*.07)}};function tn(e,t){if(e.rotation.set(t.pitch??0,t.yaw??0,0,`YXZ`),e.position.set(...t.at),t.pivot){let n=new u(...t.pivot);e.position.sub(n).applyEuler(e.rotation).add(n)}return e.updateMatrixWorld(),e}var I=26,L=8,nn=` ABCÇDEFGĞHIİJKLMNOÖPQRSŞTUÜVWXYZ0123456789.:-/+&`,R=8,rn=.075,an=`
varying vec2 vUv;
uniform sampler2D tAtlas; uniform sampler2D tCells; uniform float uOpen;
const vec2 GRID = vec2(${I}., ${L}.);
float glyph(float id, vec2 f, vec2 dx, vec2 dy){
  id = floor(id * 255. + .5);
  vec2 c = vec2(mod(id, ${R}.), 6. - floor(id / ${R}.));
  vec2 k = 1. / vec2(${R}., 7.);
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
}`,z=class{index;panel;pages;header;onFlap;mesh;textures=[];data=new Uint8Array(832);cells=new oe(this.data,I,L);target=new Uint8Array(208);spin=new Uint8Array(208);late=new Float32Array(208);page=-1;clock=0;minute=``;constructor(e,t,n,r,i,a){this.index=e,this.panel=t,this.pages=n,this.header=r,this.onFlap=a,this.cells.unpackAlignment=1,this.mesh=tn(new v(new D(t.w,t.h),new P({vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:an,uniforms:{tAtlas:{value:null},tCells:{value:this.cells},uTime:i,uHover:{value:0},uOpen:{value:0},uPoint:{value:new o(.5,.5)}}})),t);for(let e=0;e<208;e++)this.data[e*4+3]=1}async load(e,t){let n=document.createElement(`canvas`);n.width=576,n.height=784;let r=n.getContext(`2d`);r.fillStyle=`#000`,r.fillRect(0,0,n.width,n.height),r.fillStyle=`#fff`,r.textAlign=`center`,r.textBaseline=`alphabetic`,r.font=`600 98px 'Barlow Condensed', 'Arial Narrow', sans-serif`,[...nn].forEach((e,t)=>r.fillText(e,(t%R+.5)*72,Math.floor(t/R)*112+92,62));let i=new j(n);i.colorSpace=``,i.minFilter=_,i.magFilter=N,i.anisotropy=t,this.mesh.material.uniforms.tAtlas.value=i,this.textures.push(i),this.turnPage(!0)}write(e,t,n,r,i=0){let a=[...t.toLocaleUpperCase(`tr`)];for(let t=i;t<I;t++){let i=e*I+t,o=Math.max(0,nn.indexOf(a[t]??` `)),s=a.slice(t).join(``).trim(),c=n===1&&t>=19&&s.length>0;this.data[i*4+3]=c?3:n,r?this.data[i*4]=this.data[i*4+1]=o:this.target[i]!==o&&(this.spin[i]=3+Math.floor(Math.random()*5),this.late[i]=t*.018+e*.09+Math.random()*.08),this.target[i]=o}}turnPage(e=!1){this.page=(this.page+1)%this.pages.length,this.clock=0,this.head(e);for(let t=1;t<L;t++)this.write(t,this.pages[this.page][t-1]??``,1,e);this.cells.needsUpdate=!0}head(e){let t=new Date;this.minute=`${String(t.getHours()).padStart(2,`0`)}:${String(t.getMinutes()).padStart(2,`0`)}`,this.write(0,this.header.slice(0,20).padEnd(21)+this.minute,2,e)}stir(e,t){let n=Math.floor((e-.022)/.956*I),r=7-Math.floor((t-.04)/.92*L);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=n+t,a=r+e;if(i<0||a<0||i>=I||a>=L||t&&e)continue;let o=a*I+i;!this.spin[o]&&!this.data[o*4+2]&&(this.spin[o]=3+Math.floor(Math.random()*3))}}update(e,t){if(t)return;this.clock+=e,this.clock>7.5?this.turnPage():new Date().getMinutes()!==Number(this.minute.slice(3))&&this.head(!1);let n=0,r=!1;for(let t=0;t<208;t++){let i=t*4;if(!this.spin[t]&&!this.data[i+2])continue;if(r=!0,this.late[t]>0){this.late[t]-=e;continue}this.data[i+2]||(this.data[i+1]=this.spin[t]>1?1+Math.floor(Math.random()*40):this.target[t]);let a=this.data[i+2]/255+e/rn;a<1?this.data[i+2]=Math.max(1,a*255):(this.data[i]=this.data[i+1],this.data[i+2]=0,this.spin[t]=Math.max(0,this.spin[t]-1),n++)}r&&(this.cells.needsUpdate=!0),n&&this.onFlap(n)}relabel(e,t){this.pages=e,this.header=t,this.page--,this.textures.length&&this.turnPage()}rest(){}wake(){this.turnPage()}},on=`
uniform vec3 uSpotAt; uniform vec3 uSpotDir; uniform vec3 uSpotCol; uniform vec3 uSpotHit; uniform vec2 uSpotCone;
float spotCone(vec3 w){ return smoothstep(uSpotCone.y, uSpotCone.x, dot(normalize(w - uSpotAt), uSpotDir)); }
`,sn=`
uniform sampler2D tSpot; uniform mat4 uSpotMat;
float spotShadow(vec3 w, vec3 n, float seed){
  vec4 q = uSpotMat * vec4(w + n * .025, 1.);
  vec2 uv = q.xy / q.w * .5 + .5;
  float d = distance(w, uSpotAt) - .035;
  float a0 = seed * 6.2831;
  float block = 0., hits = 0.;
  for(int i = 0; i < 6; i++){
    float a = a0 + float(i) * 2.39996, r = sqrt((float(i) + .5) / 6.) * .011;
    float z = textureLod(tSpot, uv + vec2(cos(a), sin(a)) * r, 0.).r;
    if(z < d){ block += z; hits += 1.; }
  }
  if(hits < .5) return 1.;
  // Gölge, cisimden uzaklaştıkça yumuşar
  float soft = clamp((d - block / hits) / d * .05, .0012, .012);
  float lit = 0.;
  for(int i = 0; i < 14; i++){
    float a = a0 + float(i) * 2.39996, r = sqrt((float(i) + .5) / 14.) * soft;
    lit += step(d, textureLod(tSpot, uv + vec2(cos(a), sin(a)) * r, 0.).r);
  }
  return lit / 14.;
}
`,cn=(e,t)=>1-Math.exp(-e*t),ln=6,un=class{spec;group=new C;uniforms;map;head=new C;aim;goal;held=0;at;constructor(e,t,n){this.spec=e,this.at=new u(...e.at),this.aim=new u(...e.rest),this.goal=this.aim.clone();let i=n?1024:2048;this.map=new S(i,i,{type:M,format:c,minFilter:r,magFilter:N,generateMipmaps:!1}),this.map.texture.minFilter=N;let a=e=>Math.cos(e*Math.PI/180);this.uniforms={uSpotAt:{value:this.at},uSpotDir:{value:new u(0,-1,0)},uSpotHit:{value:this.aim},uSpotCol:{value:new T(e.col).multiplyScalar(e.power)},uSpotCone:{value:new o(a(e.cone[0]),a(e.cone[1]))},tSpot:{value:this.map.texture},uSpotMat:{value:new et}},this.build(t),this.turn()}build(e){let t=e=>new P({side:2,uniforms:{uSpotCol:this.uniforms.uSpotCol},vertexShader:`varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vP = position; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vV = cameraPosition - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:e?`varying vec3 vN; varying vec3 vV; varying vec3 vP; uniform vec3 uSpotCol;
              void main(){ float k = smoothstep(-.62, -.2, vP.y); gl_FragColor = vec4(mix(vec3(.9, .36, .12) * .5, vec3(1.5, 1.02, .6), k * k), 1.); }`:`varying vec3 vN; varying vec3 vV; varying vec3 vP;
              void main(){
                vec3 n = normalize(vN) * (gl_FrontFacing ? 1. : -1.), v = normalize(vV);
                float rim = pow(1. - max(dot(n, v), 0.), 3.);
                float key = pow(max(dot(n, normalize(vec3(-.75, .35, .5))), 0.), 6.);
                vec3 c = vec3(.012, .011, .01) + vec3(.5, .3, .17) * (rim * .16 + key * .09);
                // Ağzın hemen üstünde içeriden sızan sıcaklık
                c += vec3(.95, .42, .14) * smoothstep(-.5, -.615, vP.y) * .22;
                gl_FragColor = vec4(c, 1.);
              }`}),n=.3,r=new te([[.001,.02],[.25,.02],[.288,.008],[n,-.02],[n,-.6],[.288,-.612],[.27799999999999997,-.605]].map(([e,t])=>new o(e,t)),72),i=new te([[.27799999999999997,-.605],[.25,-.34],[.12,-.2],[.001,-.2]].map(([e,t])=>new o(e,t)),72);this.head.add(new v(r,t(!1)),new v(i,t(!0)));let a=new v(new le(.014,.014,7,10),t(!1));a.position.set(0,3.5,0);let s=new v(new le(.05,.05,.16,20),t(!1));s.position.y=.06,this.group.add(a,s,this.head);let c=Math.tan(this.spec.cone[1]*.93*Math.PI/180),l=[],u=[],d=[];for(let e=0;e<=96;e++){let t=e/96*Math.PI*2;for(let e of[.55,ln]){let n=.2+(e-.55)*c;l.push(Math.cos(t)*n,-e,Math.sin(t)*n),u.push(Math.cos(t),c,Math.sin(t))}e<96&&d.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2)}let f=new ae;f.setAttribute(`position`,new re(l,3)),f.setAttribute(`normal`,new re(u,3)),f.setIndex(d);let p=new v(f,new P({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uSpotCol:this.uniforms.uSpotCol,uTime:e},vertexShader:`varying vec3 vN; varying vec3 vW; varying float vY; void main(){ vN = mat3(modelMatrix) * normal; vY = -position.y; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec3 vN; varying vec3 vW; varying float vY; uniform vec3 uSpotCol; uniform float uTime; ${A}
          void main(){
            float f = abs(dot(normalize(vN), normalize(cameraPosition - vW)));
            float edge = pow(f, 1.7);
            float fall = exp(-(vY - .55) * .62) * 1.15 + .05;
            // Havada yavaşça dönen ince toz
            float dust = .78 + .44 * vnoise(vW.xy * 1.5 + vec2(uTime * .05, -uTime * .035)) * vnoise(vW.zy * 2.3 - uTime * .04);
            gl_FragColor = vec4(uSpotCol * edge * fall * dust * .052 * smoothstep(-9.2, -7.9, vW.z), 1.);
          }`}));p.frustumCulled=!1,p.renderOrder=5,this.head.add(p),this.group.position.copy(this.at)}hang(e){let[t,n,r]=e?this.spec.atP:this.spec.at;return this.at.x===t&&this.at.y===n&&this.at.z===r?!1:(this.at.set(t,n,r),this.group.position.copy(this.at),this.turn(),!0)}bake(e,t){let n=new O(128,1,.3,40);n.position.copy(this.at),n.lookAt(this.at.x+(this.spec.rest[0]-this.at.x)*.5,this.at.y-2.6,this.at.z-3),n.updateMatrixWorld(),this.uniforms.uSpotMat.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let r=new g,i=new P({side:2,uniforms:{uAt:{value:this.at}},vertexShader:`varying vec3 vW; void main(){ vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 vW; uniform vec3 uAt; void main(){ gl_FragColor = vec4(distance(vW, uAt), 0., 0., 1.); }`}),a=new v(t,i);a.frustumCulled=!1,r.add(a);let o=e.getRenderTarget(),s=e.getClearColor(new T),c=e.getClearAlpha();e.setRenderTarget(this.map),e.setClearColor(0xffffff,1),e.clear(),e.render(r,n),e.setRenderTarget(o),e.setClearColor(s,c),i.dispose()}follow(e){let t=this.spec.rest[2],n=(t-e.origin.z)/e.direction.z;if(!(n>0))return;let[r,i,a,o]=this.spec.reach;e.at(n,this.goal),this.goal.x=Math.min(i,Math.max(r,this.goal.x)),this.goal.y=Math.min(o,Math.max(a,this.goal.y)),this.goal.z=t,this.held=5}show(e){this.goal.set(e.x,e.y,this.spec.rest[2]),this.held=5}update(e,t,n){if(!n){if(this.held-=e,this.held<=0){let[e,n,r]=this.spec.rest;this.goal.set(e+Math.sin(t*.31)*1.35+Math.sin(t*.17)*.5,n+Math.sin(t*.23+1)*.42,r)}this.aim.lerp(this.goal,cn(e,this.held>0?5.5:1.1))}this.turn()}turn(){let e=this.uniforms.uSpotDir.value;e.copy(this.aim).sub(this.at).normalize(),this.head.quaternion.copy(new p().setFromUnitVectors(new u(0,-1,0),e))}},dn=`
varying vec2 vUv; varying vec4 vClip; varying vec3 vW;
void main(){ vUv = uv; vW = (modelMatrix * vec4(position, 1.)).xyz; vClip = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = vClip; }`,er=(e,t)=>`
float arch(vec2 p){
  vec2 k = vec2(${e.toFixed(3)}, ${t.toFixed(3)});
  float top = k.y - k.x;
  if(p.y > top) return length(p - vec2(0., top)) - k.x;
  vec2 q = abs(p - vec2(0., (top - k.y) * .5)) - vec2(k.x, (top + k.y) * .5);
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.);
}`,tr=(e,t)=>`
  vec2 P = (floor((vUv - .5) * vec2(${e.toFixed(2)}, ${t.toFixed(2)}) * 24.) + .5) / 24.;
  float depth = -arch(P);
  float ang = atan(P.y - .1, P.x);
  float len = length(P * vec2(1., .84));
  float sw = vnoise(vec2(ang * 2.2 + len * 3.4 - uTime * 1.1, len * 3. - uTime * .5)) * .6 + vnoise(vec2(ang * 5. - uTime * 1.7, len * 6. + uTime * .8)) * .4;
  float edge = depth + (sw - .5) * .95 + uHover * .16 + uOpen * 1.4;
  if(edge < .42) col = edge < .1 ? vec3(.055, .008, .13) : edge < .24 ? vec3(.2, .03, .46) : edge < .36 ? vec3(.5, .13, .95) : vec3(.93, .6, 1.25);
  else col *= .82 + .18 * smoothstep(.42, 1.2, edge);`,nr=({w:e,h:t},n,r,i)=>`
varying vec2 vUv; varying vec4 vClip; varying vec3 vW;
uniform sampler2D tA; uniform sampler2D tB; uniform sampler2D tFlow;
uniform float uAspA; uniform float uAspB; uniform float uMix; uniform float uHover; uniform float uTime; uniform float uOpen; uniform float uMirror;
uniform vec2 uPoint; uniform vec3 uTint;
${A}${n?er(e/2,t/2):``}${i?on:``}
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
  float bev = exp(-min(e.x, e.y) * 34.) * (1. - uOpen);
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
  col += film * (bev * .07 + max(ring, 0.) * .1);
  col += uTint * smoothstep(.12, 0., abs(vUv.x * .9 + vUv.y * .55 - .98 - uPoint.x * .12)) * .035 * (1. - uOpen);
  ${n?tr(e,t):``}
  ${i?`float beam = spotCone(vW); col = mix(col * mix(vec3(.34, .32, .31), vec3(1.12, 1.06, .98), beam) + uSpotCol * beam * .012, col, uOpen);`:``}
  gl_FragColor = vec4(col, ${r?`0.`:`1.`});
}`,rr=new x;function ir(e,t,n=!0){return e.colorSpace=``,e.magFilter=N,e.minFilter=n?_:N,e.generateMipmaps=n,e.anisotropy=t,e}async function ar(e,t){if(/\.(mp4|webm)$/i.test(e)){let t=document.createElement(`video`);return Object.assign(t,{muted:!0,loop:!0,playsInline:!0,preload:`auto`,crossOrigin:`anonymous`,src:e}),await new Promise((n,r)=>{t.addEventListener(`loadeddata`,()=>n(),{once:!0}),t.addEventListener(`error`,()=>r(Error(`Video açılamadı: ${e}`)),{once:!0}),t.load()}),{tex:ir(new l(t),1,!1),aspect:t.videoWidth/t.videoHeight,video:t}}let n=await rr.loadAsync(e),r=n.image;return{tex:ir(n,t),aspect:r.width/r.height}}function or(e,n,r=0){let i=e/2+r,a=new t;return a.moveTo(-i,-n/2-r),a.lineTo(i,-n/2-r),a.lineTo(i,n/2-e/2),a.absarc(0,n/2-e/2,i,0,Math.PI,!1),a.closePath(),a}function sr(e,t){let n=new b(or(e,t),48),r=n.attributes.position;for(let i=0;i<r.count;i++)n.attributes.uv.setXY(i,r.getX(i)/e+.5,r.getY(i)/t+.5);return n}var cr=class{spec;mesh;index;panel;slides=[];at=0;clock=0;hold=0;constructor(e,t,n){this.spec=e,this.index=e.index;let r=this.panel=e.panel;this.mesh=new v(r.arch?sr(r.w,r.h):new D(r.w,r.h),new P({vertexShader:dn,fragmentShader:nr(r,!!e.portal,!!e.crisp,!!e.lit),uniforms:{tA:{value:null},tB:{value:null},tFlow:t,uAspA:{value:1},uAspB:{value:1},uMix:{value:0},uHover:{value:0},uOpen:{value:0},uMirror:{value:0},uTime:n,uPoint:{value:new o(.5,.5)},uTint:{value:[1,1,1]},...e.lit}})),tn(this.mesh,r)}async load(e,t){let n=await Promise.allSettled(this.spec.files.map(n=>ar(e(n),t)));this.slides=n.flatMap(e=>e.status===`fulfilled`?[e.value]:(console.warn(e.reason),[])),this.slides.length&&this.bind()}bind(){let e=this.mesh.material.uniforms,t=this.slides[this.at],n=this.slides[(this.at+1)%this.slides.length];e.tA.value=t.tex,e.uAspA.value=t.aspect,e.tB.value=n.tex,e.uAspB.value=n.aspect}get textures(){return this.slides.filter(e=>!e.video).map(e=>e.tex)}update(e,t){if(this.slides.length<2||t)return;let n=this.mesh.material.uniforms,r=this.slides[(this.at+1)%this.slides.length],i=this.slides[this.at];this.clock+=e;let a=i.video?9:4.2;this.hold===0&&this.clock>a-.6&&r.video?.paused&&r.video.play().catch(()=>void 0),this.clock<a||(this.hold=Math.min(1,this.hold+e/1.7),n.uMix.value=this.hold*this.hold*(3-2*this.hold),this.hold<1||(i.video?.pause(),this.at=(this.at+1)%this.slides.length,this.clock=this.hold=n.uMix.value=0,this.bind()))}rest(){this.slides.forEach(e=>e.video?.pause())}wake(){let e=this.slides[this.at];e?.video&&e.video.play().catch(()=>void 0)}};function lr(e,t,n,r,i){let a=1.9,o=2.7,s=new C,c=new cr({files:e,index:-1,panel:{at:[0,0,.075],w:a,h:o,arch:1}},r,i),l=new v(new ie(or(a,o,.075),{depth:.05,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:3,curveSegments:48}),new P({uniforms:{uCol:{value:new T(`#fbeee6`)}},vertexShader:`varying vec3 vN; void main(){ vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 vN; uniform vec3 uCol; void main(){ gl_FragColor = vec4(uCol * (.62 + .3 * dot(normalize(vN), normalize(vec3(-.5, .5, .7)))), 1.); }`})),u=new v(new D(3.3,4.1),new P({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`
        varying vec2 vP; ${er(1.03,1.4300000000000002)}
        void main(){
          float a = smoothstep(.26, -.1, arch(vP)) * .34 + smoothstep(.06, -.04, arch(vP)) * .2;
          gl_FragColor = vec4(.24, .06, .07, a);
        }`}));return u.position.set(-Math.sign(n.x)*.13,-.12,.012),s.add(u,l,c.mesh),s.position.set(...t),{group:s,pic:c}}var B=28,ur=`
uniform sampler2D tScene; uniform float uTop; uniform vec2 uGrid; uniform vec3 uPal[${B}]; uniform int uCount;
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
  for(int i = 0; i < ${B}; i++){
    if(i >= uCount) break;
    vec3 d = uPal[i] - want;
    float e = dot(d * d, vec3(.32, .5, .24));
    if(e < best){ best = e; pick = uPal[i]; }
  }
  gl_FragColor = vec4(pick, step(.5, s.a));
}`,dr=`
varying vec2 vUv;
uniform sampler2D tScene; uniform sampler2D tFlow; uniform sampler2D tText;
uniform vec4 uText; uniform float uTextOn; uniform float uReveal; uniform float uLod; uniform vec3 uInk; uniform vec2 uPx;
uniform float uTime; uniform float uSeed; uniform float uAspect;
uniform float uDive; uniform vec3 uDiveColor; uniform float uPage; uniform vec3 uPageColor; uniform float uFade;
uniform sampler2D tPix; uniform float uPixel; uniform float uTop; uniform vec2 uGrid; uniform vec2 uPixSize; uniform float uGlitch;
${A}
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
  // Perde arkasına geçerken sayfanın yayını kopar: şeritler kayar, renkler ayrılır
  float slip = 0.;
  if(uGlitch > 0.){
    float s = floor(uSeed * .5), r1 = floor(vUv.y * 38.), r2 = floor(vUv.y * 11.);
    slip = ((hash21(vec2(r1, s)) - .5) * step(.66, hash21(vec2(r1 + 31., s))) + (hash21(vec2(r2, s + 5.)) - .5) * step(.72, hash21(vec2(r2 + 7., s)))) * uGlitch;
    uv.x += slip * .12;
  }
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
    if(uGlitch > 0.){
      float sp = (.005 + abs(slip) * .05) * uGlitch;
      col = vec3(look(uv + vec2(sp, 0.)).r, col.g, look(uv - vec2(sp, 0.)).b);
      // Yer yer çözülemeyen renk kareleri
      vec2 cell = floor(vUv * vec2(52., 30.));
      float t = floor(uSeed * .2);
      // Tek tük değil, birkaç satırda yan yana kümelenir
      float h = hash21(vec2(cell.x + t, cell.y)) * step(.8, hash21(vec2(cell.y * 3.7, t))) * step(.45, hash21(vec2(floor(cell.x / 9.), cell.y + t)));
      if(h > .42) col = mix(col, h > .7 ? col.brg * vec3(.7, .95, 1.1) : col.gbr * vec3(1.05, .8, .85), .75 * uGlitch);
    }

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
}`,ei=class{scene;final;pix;pixel;view={w:4,h:4};mode;constructor(e,t,n){this.scene=new S(4,4,{type:M,minFilter:N,magFilter:N,samples:e}),this.pix=new S(4,4,{minFilter:r,magFilter:r,depthBuffer:!1});let i={value:0};this.pixel=F(ur,{tScene:{value:this.scene.texture},uTop:i,uGrid:{value:new o(4,4)},uPal:{value:Array.from({length:B},()=>new u)},uCount:{value:0}}),this.final=F(dr,{tScene:{value:this.scene.texture},tFlow:n,tText:{value:null},uText:{value:new k(0,0,1,1)},uTextOn:{value:0},uReveal:{value:0},uLod:{value:1},uInk:{value:new T(`#212121`)},uPx:{value:new o(1,1)},uTime:t,uSeed:{value:0},uAspect:{value:1},uDive:{value:1},uDiveColor:{value:new T},uPage:{value:0},uPageColor:{value:new T},uFade:{value:0},uGlitch:{value:0},tPix:{value:this.pix.texture},uTop:i,uPixel:{value:0},uGrid:{value:new o(4,4)},uPixSize:{value:new o(4,4)}})}resize(e,t,n){this.scene.setSize(Math.round(e*n),Math.round(t*n)),this.final.uniforms.uAspect.value=e/t,this.final.uniforms.uPx.value.set(1/e,1/t),this.view={w:e,h:t},this.setPixel(this.mode)}setPixel(e){if(this.mode=e,this.final.uniforms.uPixel.value=+!!e,!e)return;let{w:t,h:n}=this.view,r=Math.max(2,Math.round(Math.min(n,t*1.25)/e.satir)),i=new o(t/r,n/r);this.final.uniforms.uGrid.value.copy(i),this.pixel.uniforms.uGrid.value.copy(i),this.pix.setSize(Math.ceil(i.x),Math.ceil(i.y)),this.final.uniforms.uPixSize.value.set(this.pix.width,this.pix.height),this.pixel.uniforms.uCount.value=e.renkler.length,e.renkler.forEach((e,t)=>{let n=parseInt(e.slice(1),16);this.pixel.uniforms.uPal.value[t].set((n>>16)/255,(n>>8&255)/255,(n&255)/255)})}render(e,t){let n=this.final.uniforms;n.uPixel.value&&n.uDive.value<1&&n.uPage.value<1&&t.render(e,this.pixel,this.pix),t.render(e,this.final,null)}},V=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,ti=class{time;group=new C;textures=[];heroes=[];marks=[];jobs=[];constructor(e,t){this.time=t,e.flames?.forEach((e,t)=>this.flame(e,t)),e.flames&&this.embers(e.flames),e.rain&&this.rain(),e.name===`karanlik`&&this.jobs.push(e=>this.crowd(e)),e.marks?.pasaport&&this.mark(e.marks.pasaport,ni),e.marks?.ilan&&this.mark(e.marks.ilan,ri)}async load(e){await Promise.all(this.jobs.map(t=>t(e)))}flame([e,t,n,r],i){let a=new v(new D(r*.8,r),new P({transparent:!0,depthWrite:!1,uniforms:{uTime:this.time,uSeed:{value:i*17.3}},vertexShader:V,fragmentShader:`
          varying vec2 vUv; uniform float uTime; uniform float uSeed; ${A}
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
          }`}));a.position.set(e,t+r*.42,n+.1),a.renderOrder=3,this.group.add(a)}embers(e){let t=new Float32Array(138),n=new Float32Array(46);for(let r=0;r<46;r++){let i=e[r%e.length];t.set([i[0],i[1]+.3,i[2]+.2],r*3),n[r]=Math.random()}let r=new ae;r.setAttribute(`position`,new w(t,3)),r.setAttribute(`aSeed`,new w(n,1));let i=new f(r,new P({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:this.time},vertexShader:`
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
          }`,fragmentShader:`varying float vA; void main(){ gl_FragColor = vec4(vec3(1.5, .55, .14) * vA, 1.); }`}));i.frustumCulled=!1,i.renderOrder=4,this.group.add(i)}async crowd(e){let t=await new x().loadAsync(e(`projects/gloombound-kahramanlar.png`));t.colorSpace=``,t.magFilter=t.minFilter=r,t.generateMipmaps=!1,this.textures.push(t);let n=.0315;[[5,-.62,.32,-7.72,1],[2,.42,.32,-7.95,1],[3,1.3,.32,-7.62,1],[4,4.35,.32,-7.62,-1],[1,5.4,.32,-7.85,-1]].forEach(([e,r,i,a,o],s)=>{let c=new v(new D(56*n,57*n),new P({uniforms:{tMap:{value:t},uCell:{value:e},uDir:{value:o},uLight:{value:.86}},vertexShader:V,fragmentShader:`
            varying vec2 vUv; uniform sampler2D tMap; uniform float uCell; uniform float uDir; uniform float uLight;
            void main(){
              vec2 q = vec2(uDir > 0. ? vUv.x : 1. - vUv.x, vUv.y);
              vec4 c = texture2D(tMap, vec2((q.x + uCell) / 6., q.y));
              if(c.a < .5) discard;
              vec3 l = mix(c.rgb / 12.92, pow((c.rgb + .055) / 1.055, vec3(2.4)), step(.04045, c.rgb));
              gl_FragColor = vec4(l * vec3(uLight, uLight * .92, uLight * 1.02), 0.);
            }`})),l=i+24.5*n;c.position.set(r,l,a),this.heroes.push({mesh:c,hop:0,y:l,phase:s*.37}),this.group.add(c)})}touch(e){let t=!1,n=new u;for(let r of this.heroes){let{x:i,y:a,z:o}=r.mesh.position,s=(o-e.origin.z)/e.direction.z;e.at(s,n),Math.abs(n.x-i)>.42||Math.abs(n.y-a)>.8||r.hop>0||(r.hop=1,t=!0)}return t}relabel(){this.marks.forEach(e=>e())}update(e,t){let n=.0315;for(let r of this.heroes){if(t)continue;r.hop=Math.max(0,r.hop-e*2.1);let i=Math.sin(r.hop*Math.PI)*.62,a=Math.sin((this.time.value+r.phase)*4.2)>.2?n:0;r.mesh.position.y=r.y+Math.round((i+a)/n)*n}}rain(){for(let[e,t,n]of[[-6.4,1,.3],[-3.2,.66,.2]]){let r=new v(new D(26,13),new P({transparent:!0,depthWrite:!1,uniforms:{uTime:this.time,uK:{value:t},uA:{value:n}},vertexShader:V,fragmentShader:`
            varying vec2 vUv; uniform float uTime; uniform float uK; uniform float uA; ${A}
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
            }`}));r.position.set(0,5,e),r.renderOrder=6,this.group.add(r)}}mark(e,t){let n=document.createElement(`canvas`);n.width=512,n.height=Math.round(512*e.h/e.w);let r=new j(n);r.colorSpace=``,r.magFilter=N,r.minFilter=_,r.anisotropy=8;let i=()=>{let e=n.getContext(`2d`);e.reset(),t(e,n.width,n.height),r.needsUpdate=!0};this.jobs.push(async()=>{i(),this.marks.push(i),this.textures.push(r)});let a=tn(new v(new D(e.w,e.h),new P({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{tMap:{value:r}},vertexShader:V,fragmentShader:`varying vec2 vUv; uniform sampler2D tMap; void main(){ vec4 c = texture2D(tMap, vUv); gl_FragColor = vec4(pow(c.rgb, vec3(2.2)), c.a); }`})),e);a.renderOrder=1,this.group.add(a)}};function ni(e,t,n){e.strokeStyle=e.fillStyle=`#e2b567`,e.textAlign=`center`,e.lineWidth=5;let[r,i,a]=[t/2,n*.47,t*.24];e.beginPath(),e.arc(r,i,a,0,7);for(let t of[.36,.74])e.ellipse(r,i,a*t,a,0,0,7);for(let t of[-.5,0,.5]){let n=Math.sqrt(1-t*t)*a;e.moveTo(r-n,i+t*a),e.lineTo(r+n,i+t*a)}e.stroke(),e.font=`600 66px 'Barlow Condensed', sans-serif`,`letterSpacing`in e&&(e.letterSpacing=`9px`),e.fillText(rt.pasaport,r+4,n*.2),e.strokeRect(r-40,n*.8,80,48),e.beginPath(),e.arc(r,n*.8+24,12,0,7),e.moveTo(r-40,n*.8+24),e.lineTo(r-12,n*.8+24),e.moveTo(r+12,n*.8+24),e.lineTo(r+40,n*.8+24),e.stroke()}function ri(e,t,n){e.fillStyle=`#d6c7a8`,e.fillRect(0,0,t,n),e.fillStyle=`#8f8064`,e.fillRect(48,52,t-96,26);for(let n=0;n<9;n++)e.fillRect(48,118+n*34,(t-96)*(n%4==3?.55:.94-n%3*.05),10);e.translate(t/2,n*.72),e.rotate(-.17),e.strokeStyle=e.fillStyle=`#17120f`,e.lineWidth=14,e.strokeRect(-190,-74,380,148),e.font=`400 96px 'Jersey 10', monospace`,e.textAlign=`center`,e.fillText(`BLACK STAMP`,0,32,350)}function ii([e,t]){let n=e*Math.PI/180,r=t*Math.PI/180;return new u(Math.sin(n)*Math.cos(r),Math.sin(r),Math.cos(n)*Math.cos(r))}var ai=(e,t)=>`
attribute float aMat;
uniform vec4 uAlbedo[${e}];
uniform float uDrop[${e}];
${t?`uniform float uSeat[${e}]; uniform vec3 uTurn[${t}];`:``}
varying vec3 vW; varying vec3 vN; varying vec2 vL; varying vec4 vAlb; varying vec3 vO;
void main(){
  int m = int(aMat + .5);
  vAlb = uAlbedo[m];
  vec3 p = position;
  p.y -= uDrop[m];
  vO = p;
  vN = normal;
  ${t?`// Koltuk ayağının üstünde döner: xy ayağın yeri, z açı
  int s = int(uSeat[m]);
  if(s >= 0){
    vec3 t = uTurn[s];
    float c = cos(t.z), k = sin(t.z);
    mat2 r = mat2(c, k, -k, c);
    p.xz = r * (p.xz - t.xy) + t.xy;
    vN.xz = r * vN.xz;
  }`:``}
  vW = p;
  vL = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,oi=(e,t)=>`
uniform sampler2D tFill; uniform sampler2D tSun; uniform sampler2D tPlaster; uniform sampler2D tLeaf;
uniform vec3 uFillScale;
uniform vec3 uSun; uniform vec3 uSunDir; uniform vec3 uSunR; uniform vec3 uSunU;
uniform vec4 uLeaf;
varying vec3 vW; varying vec3 vN; varying vec2 vL; varying vec4 vAlb; varying vec3 vO;
${e?`uniform vec4 uFlames[${e}];`:``}
${A}${E}${de}${t?on+sn:``}
// Kumaşın ilmekleri: üç düzlemden örneklenen gürültü, böylece yüzeyde ek yeri oluşmaz
float loops(vec3 p){
  p *= 38.;
  float a = vnoise(p.xy) + vnoise(p.yz + 5.3) + vnoise(p.zx + 11.7);
  p *= 2.1;
  float b = vnoise(p.xy + 3.1) + vnoise(p.yz + 17.) + vnoise(p.zx + 8.2);
  return (a * .68 + b * .32) / 3.;
}
void main(){
  // vAlb.w: 0 sıva, 1 saten (pürüzsüz, hafif parlak), 2 kendi ışıyan, 3 kumaş
  if(vAlb.w > 1.5 && vAlb.w < 2.5){ gl_FragColor = vec4(vAlb.rgb * 1.9, 1.); return; }
  float cloth = step(2.5, vAlb.w);
  float satin = step(.5, vAlb.w) - cloth;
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
  if(cloth > .5){
    // Buklet: iri ilmekler ve aralarındaki ince iplik; uzakta kendiliğinden düzleşir
    float far = smoothstep(.045, .012, length(fwidth(vO)));
    float h = loops(vO), e = .012;
    bump = (h - vec2(loops(vO + T * e), loops(vO + U * e))) * 3.4 * far;
    rise = (h - .5) * 1.5 * far;
  }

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
  ${t?`
  // Asılı lamba: huzme, çevresindeki hafif saçılma ve vurduğu yerden odaya sıçrayan ışık
  vec3 sl = uSpotAt - vW;
  float sd = length(sl); sl /= sd;
  float along = max(dot(-sl, uSpotDir), 0.);
  float beam = smoothstep(uSpotCone.y, uSpotCone.x, along);
  float spill = pow(along, 9.) * .06;
  vec3 hit = uSpotCol * (3.4 / (1.2 + sd * .65));
  float shade = beam + spill > .004 ? spotShadow(vW, N, hash21(gl_FragCoord.xy + fract(uTime) * 61.)) : 0.;
  vec3 h = vW - uSpotHit;
  col += alb * hit * shade * (beam * max(dot(n, sl), 0.) + spill * (dot(n, sl) * .4 + .6));
  col += alb * uSpotCol * .11 * exp(-dot(h, h) * .11) * (1. - beam * .6);
  if(satin > .5) col += hit * shade * beam * pow(max(dot(N, normalize(normalize(cameraPosition - vW) + sl)), 0.), 40.) * .25;`:``}
  if(cloth > .5){
    float rim = 1. - max(dot(normalize(cameraPosition - vW), N), 0.);
    col += alb * (fill + uSun * sun * .4) * rim * rim * .55;
  }
  if(satin > .5){
    vec3 V = normalize(cameraPosition - vW);
    float rim = pow(1. - max(dot(V, N), 0.), 4.);
    float spec = pow(max(dot(N, normalize(V + uSunDir)), 0.), 60.);
    col += fill * rim * .3 + uSun * sun * spec * .32;
  }
  gl_FragColor = vec4(col, 1.);
}`,si=new tt().setOptions({premultiplyAlpha:`none`,colorSpaceConversion:`none`});async function ci(e,t,n=!1){let r=await si.loadAsync(e),i=new y(r);return i.flipY=!1,i.onUpdate=()=>r.close(),i.needsUpdate=!0,n&&(i.format=c),i.colorSpace=``,i.magFilter=N,i.minFilter=_,i.generateMipmaps=!0,i.anisotropy=t,i}async function li(e){let t=await fetch(e);if(!t.ok)throw Error(`${e}: ${t.status}`);let n=await t.arrayBuffer(),r=new Uint32Array(n,0,1)[0],i=new Float32Array(n,8,6),a=new DataView(n,32),o=new Float32Array(r*3),s=new Float32Array(r*3),c=new Float32Array(r*2),l=new Float32Array(r);for(let e=0,t=0;e<r;e++,t+=16){for(let n=0;n<3;n++)o[e*3+n]=i[n]+a.getUint16(t+n*2,!0)/65535*(i[n+3]-i[n]),s[e*3+n]=a.getInt8(t+12+n)/127;l[e]=a.getUint16(t+6,!0),c[e*2]=a.getUint16(t+8,!0)/65535,c[e*2+1]=1-a.getUint16(t+10,!0)/65535}let u=new ae;return u.setAttribute(`position`,new w(o,3)),u.setAttribute(`normal`,new w(s,3)),u.setAttribute(`uv`,new w(c,2)),u.setAttribute(`aMat`,new w(l,1)),u.setIndex(new w(new Uint32Array(n.slice(32+r*16)),1)),u}var ui=class{room;group=new C;sunDir;ready=!1;drop;turns;textures=[];extra={};geometry;job;constructor(e){this.room=e,this.sunDir=ii(e.sun),this.drop=e.mats.map(()=>0),this.turns=(e.turns??[]).map(e=>new u(...e.at,0)),this.group.visible=!1}load(e,t,n,r,i){return this.job??=(async()=>{let{room:a}=this;if(!a.mats.length)return void(this.ready=!0);let o=i?`-k`:``,[s,c,l]=await Promise.all([li(e(`dunya/${a.name}.bin`)),ci(e(`dunya/${a.name}-gok${o}.webp`),r),ci(e(`dunya/${a.name}-gunes${o}.webp`),r,!0)]);this.textures=[c,l];let d=new u(0,1,0).cross(this.sunDir).normalize(),f=this.sunDir.clone().cross(d),p=a.leaf,m=new u(...p?.at??[0,0,0]),h=new P({vertexShader:ai(a.mats.length,this.turns.length),fragmentShader:oi(a.flames?.length??0,!!a.spot),uniforms:{uAlbedo:{value:a.mats.map(e=>{let[t,n]=e.split(`/`),{r,g:i,b:a}=new T(t);return new k(r,i,a,n===`k`?3:n===`e`?2:+(n===`s`))})},uFlames:{value:(a.flames??[]).map(e=>new k(...e))},uDrop:{value:this.drop},uSeat:{value:a.mats.map((e,t)=>(a.turns??[]).findIndex(e=>e.mats.includes(t)))},uTurn:{value:this.turns},tFill:{value:c},tSun:{value:l},tPlaster:{value:n.plaster},tLeaf:{value:n.leaf},uFillScale:{value:new T(a.shade??`#fff`).multiplyScalar(a.skyScale*a.fill)},uSun:{value:new T(a.sunCol).multiplyScalar(a.sunPow/Math.PI*a.sunGain)},uSunDir:{value:this.sunDir},uSunR:{value:d},uSunU:{value:f},uLeaf:{value:[m.dot(d),m.dot(f),p?.size??1,p?.dark??0]}}});Object.assign(h.uniforms,t,this.extra),this.geometry=s;let g=new v(s,h);g.frustumCulled=!1,this.group.add(g),this.ready=!0})()}},H=8.85,U=H*2800/1344,W=.697,G={tall:.277*H,foot:.07599999999999996*H,stride:.7788*.277*H,speed:1.35},di=.448*U,K={left:1.3,right:.5},ea=-.06,ta=-10,na=`vec3 lin(vec3 c){ return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }`,ra=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,ia=`
  varying vec2 vUv; uniform sampler2D tMap; uniform vec2 uCell; uniform float uDir;
  vec4 cell(float bias){
    vec2 q = clamp(vec2(uDir > 0. ? vUv.x : 1. - vUv.x, vUv.y), .004, .996);
    return texture2D(tMap, vec2((uCell.x + q.x) / 10., 1. - (uCell.y + 1. - q.y) / 8.), bias);
  }`,aa=(e,t,n)=>Math.min(n,Math.max(t,e)),oa=new x;async function sa(e,t){let n=await oa.loadAsync(e);return n.colorSpace=``,n.minFilter=_,n.magFilter=N,n.anisotropy=t,n}var ca=class{index;file;group=new C;mesh;panel={at:[0,0,ta],w:3.4,h:3};textures=[];pan=0;man;shade;x=0;dir=1;wait=0;half=7.5;resolve=e=>e;anisotropy=1;constructor(e,t,n){this.index=e,this.file=t;let r=K.left+K.right,i=new D(U+r,H*W);this.mesh=new v(i,new P({uniforms:{tMap:{value:null},uTime:n,uHover:{value:0},uOpen:{value:0},uPoint:{value:new o}},vertexShader:ra,fragmentShader:`
          varying vec2 vUv; uniform sampler2D tMap; uniform float uTime; ${A}${na}
          void main(){
            float x = (vUv.x * ${(U+r).toFixed(3)} - ${K.left.toFixed(3)}) / ${U.toFixed(3)};
            // Kenarın ötesinde resim aynalanır: ağacın gövdesi ve sıva sürüp gider
            x = 1. - abs(1. - abs(x));
            vec3 c = lin(texture2D(tMap, vec2(x, 1. - ${W} + vUv.y * ${W}), -.4).rgb);
            // Sokak lambası hafifçe titrer
            float near = smoothstep(.55, .97, x);
            c *= 1.42 * (1. + near * .07 * (vnoise(vec2(uTime * 3.1, 2.)) - .5) + near * .12);
            gl_FragColor = vec4(c, 1.);
          }`})),this.mesh.position.set((K.right-K.left)/2,H*W/2,ta);let a=[G.tall*195/336,G.tall],s={tMap:{value:null},uCell:{value:new o},uDir:{value:1}};this.man=new v(new D(...a),new P({transparent:!0,depthWrite:!1,uniforms:{...s,uGlow:{value:1}},vertexShader:ra,fragmentShader:`${ia}${na} uniform float uGlow;
          void main(){ vec4 c = cell(-.5); if(c.a < .02) discard; gl_FragColor = vec4(lin(c.rgb) * vec3(1.06, 1., .94) * uGlow, c.a); }`})),this.shade=new v(new D(...a),new P({transparent:!0,depthWrite:!1,uniforms:{...s,uDark:{value:0},uFloor:{value:0}},vertexShader:ra,fragmentShader:`${ia} uniform float uDark; uniform float uFloor;
          void main(){ if(vUv.y < uFloor) discard; gl_FragColor = vec4(.004, .002, .001, (cell(2.6).a * .5 + cell(3.6).a * .5) * uDark); }`})),this.shade.material.uniforms.uFloor.value=.11340000000000006*H/G.tall,this.shade.position.y=-.0044000000000000705*H+G.tall/2,this.man.position.y=G.foot+G.tall*(.5-2/336),this.shade.position.z=-9.99,this.man.position.z=-9.98,this.shade.renderOrder=4,this.man.renderOrder=5,this.group.add(this.mesh,this.shade,this.man)}async load(e,t){this.resolve=e,this.anisotropy=t;let[n,r]=await Promise.all([sa(e(this.file),t),sa(e(`projects/anteroom-yuruyen.webp`),8)]);this.textures=[n,r],this.mesh.material.uniforms.tMap.value=n,this.man.material.uniforms.tMap.value=this.shade.material.uniforms.tMap.value=r,this.wake()}async relabel(e){if(e===this.file||!this.textures.length)return void(this.file=e);this.file=e;let t=await sa(this.resolve(e),this.anisotropy);if(this.file!==e)return t.dispose();this.textures[0].dispose(),this.textures[0]=this.mesh.material.uniforms.tMap.value=t}fit(e){this.half=e,this.place()}range(){let e=this.half*.09,t=-9.21875-K.left+this.half+e,n=U/2+K.right-this.half-e;return t<n?[t,n]:[(t+n)/2,(t+n)/2]}focus(){return new u(this.x-this.pan,G.foot+G.tall*.62,ta)}wake(){this.x=this.range()[0]-this.half-.6,this.dir=1,this.wait=0,this.place()}rest(){}update(e,t){if(t&&this.x<this.range()[0]&&(this.x=this.range()[0]+this.half*.2),!t){let[t,n]=this.range();this.wait>0?this.wait-=e:(this.x+=this.dir*e*G.speed,(this.dir>0?this.x>n+this.half+1:this.x<t-this.half-1)&&(this.dir*=-1,this.wait=2.2))}this.place()}place(){let[e,t]=this.range();this.pan=aa(this.x-this.dir*ea*this.half,e,t),this.group.position.x=-this.pan;let n=Math.floor((this.x*this.dir/G.stride%1+1)*80%80);for(let e of[this.man,this.shade])e.material.uniforms.uCell.value.set(n%10,Math.floor(n/10)),e.material.uniforms.uDir.value=this.dir;let r=aa((this.x+U/2)/17.478749999999998,0,1);this.man.position.x=this.x,this.shade.position.x=this.x-1.02,this.shade.material.uniforms.uDark.value=.14+.56*r*r,this.man.material.uniforms.uGlow.value=1.15+.6*Math.exp(-(((this.x-di)/3.4)**2))}};function q(e,t,n,r=t){let i=new Float32Array(t*r),a=new Float32Array(t*r),o=n*7919+13;for(let e=0;e<i.length;e++){let t=(o=o*16807%0x7fffffff)/0x7fffffff*Math.PI*2;i[e]=Math.cos(t),a[e]=Math.sin(t)}let s=new Float32Array(e*e),c=e=>e*e*e*(e*(e*6-15)+10);for(let n=0;n<e;n++){let o=(n+.5)/e*r,l=Math.floor(o),u=o-l,d=c(u),f=l%r*t,p=(l+1)%r*t;for(let r=0;r<e;r++){let o=(r+.5)/e*t,l=Math.floor(o),m=o-l,h=c(m),g=l%t,_=(l+1)%t,v=i[f+g]*m+a[f+g]*u,y=i[f+_]*(m-1)+a[f+_]*u,b=i[p+g]*m+a[p+g]*(u-1),x=i[p+_]*(m-1)+a[p+_]*(u-1),S=v+(y-v)*h;s[n*e+r]=(S+(b+(x-b)*h-S)*d)*1.45}}return s}function la(e,t,n,r){let i=new Uint8Array(t*t*4),a=t-1;for(let r=0;r<t;r++)for(let o=0;o<t;o++){let s=r*t+o,c=e[r*t+(o+1&a)]-e[r*t+(o-1&a)],l=e[(r+1&a)*t+o]-e[(r-1&a)*t+o];i[s*4]=Math.max(0,Math.min(255,127.5-c*n*127)),i[s*4+1]=Math.max(0,Math.min(255,127.5-l*n*127)),i[s*4+2]=Math.max(0,Math.min(255,127.5+e[s]*127)),i[s*4+3]=255}let o=new oe(i,t,t,h);return o.wrapS=o.wrapT=d,o.magFilter=N,o.minFilter=_,o.generateMipmaps=!0,o.anisotropy=r,o.needsUpdate=!0,o}function ua(e){let t=1024,n=1023,r=q(t,4,1),i=q(t,7,2),a=q(t,6,9),o=q(t,9,3,34),s=q(t,30,8,11),c=q(t,46,4),l=q(t,150,5),u=q(t,330,6),d=q(t,74,7),f=new Float32Array(t*t);for(let e=0;e<t;e++)for(let p=0;p<t;p++){let m=e*t+p,h=(e+a[m]*120&n)*t+(p+i[m]*120&n)|0,g=o[h]*(.5+r[m])+s[h]*(.5-r[m]),_=Math.max(0,d[h]-.52)*2.2;f[m]=r[m]*.3+i[m]*.14+g*.17+c[m]*.045+l[m]*.04+u[m]*.03-_*_*.5}return la(f,t,5.2,e)}function da(e){let t=q(256,5,11),n=q(256,8,12),r=q(256,15,13),i=new Float32Array(65536);for(let e=0;e<i.length;e++)i[e]=t[e]*.6+n[e]*.3+r[e]*.06;return la(i,256,14,e)}function eo(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,512,512),t.fillStyle=t.strokeStyle=`#fff`,t.lineCap=`round`;let n=5,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff,i=(e,n,r,i)=>{t.save(),t.translate(e,n),t.rotate(r),t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(i*.45,-i*.17,i,0),t.quadraticCurveTo(i*.45,i*.17,0,0),t.fill(),t.restore()};for(let[e,n,a,o,s,c]of[[512,40,330,90,120,300],[512,130,400,210,300,420],[420,0,250,60,60,120]]){t.lineWidth=5,t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(a,o,s,c),t.stroke();for(let t=2;t<17;t++){let l=t/17,u=1-l,d=u*u*e+2*u*l*a+l*l*s,f=u*u*n+2*u*l*o+l*l*c,p=Math.atan2(2*u*(o-n)+2*l*(c-o),2*u*(a-e)+2*l*(s-a)),m=78*(1-l*.5)*(.8+r()*.4);i(d,f,p+.75+r()*.2,m),i(d,f,p-.75-r()*.2,m)}}let a=new j(e);return a.minFilter=_,a.generateMipmaps=!0,a}var to={"62.5%":`extra-condensed`,"75%":`condensed`,"87.5%":`semi-condensed`},J=40,no=class{node;texture;el=document.createElement(`canvas`);box={x:0,y:0,w:1,h:1};dpr=1;constructor(e){this.node=e,this.el.width=this.el.height=2,this.texture=new j(this.el),this.texture.colorSpace=``,this.texture.magFilter=N,this.texture.minFilter=_}draw(e){let t=this.node.getBoundingClientRect();if(!t.width)return;let n=[];this.node.querySelectorAll(`[data-t]`).forEach(e=>{let r=e.firstChild;if(!r?.textContent)return;let i=getComputedStyle(e);for(let e of r.textContent.matchAll(/\S+/g)){let a=document.createRange();a.setStart(r,e.index),a.setEnd(r,e.index+e[0].length);let o=a.getBoundingClientRect(),s=i.textTransform===`uppercase`?e[0].toLocaleUpperCase(document.documentElement.lang):e[0];n.push({text:s,x:o.left-t.left,y:o.top-t.top,h:o.height,style:i}),this.grow(n.length===1,o.left-t.left,o.top-t.top,o.width,o.height)}});let r=Math.ceil((this.box.w+80)*e),i=Math.ceil((this.box.h+80)*e);this.dpr=e,(this.el.width!==r||this.el.height!==i)&&(this.el.width=r,this.el.height=i,this.texture.dispose());let a=this.el.getContext(`2d`);a.fillStyle=`#000`,a.fillRect(0,0,r,i),a.fillStyle=`#fff`,a.textBaseline=`alphabetic`;for(let t of n){let n=t.style,r=parseFloat(n.fontSize);a.font=`${n.fontStyle} ${n.fontWeight} ${to[n.fontStretch]??`normal`} ${r*e}px ${n.fontFamily}`,`letterSpacing`in a&&(a.letterSpacing=`${(parseFloat(n.letterSpacing)||0)*e}px`);let i=a.measureText(t.text),o=i.fontBoundingBoxAscent??r*e,s=i.fontBoundingBoxDescent??r*e*.25,c=(t.y-this.box.y+J+t.h/2)*e+(o-s)/2;a.fillText(t.text,(t.x-this.box.x+J)*e,c)}this.texture.needsUpdate=!0}grow(e,t,n,r,i){let a=this.box;if(e)Object.assign(a,{x:t,y:n,w:r,h:i});else{let e=Math.max(a.x+a.w,t+r),o=Math.max(a.y+a.h,n+i);a.x=Math.min(a.x,t),a.y=Math.min(a.y,n),a.w=e-a.x,a.h=o-a.y}}get right(){return this.node.getBoundingClientRect().left+this.box.x+this.box.w}rect(e,t){let n=this.node.getBoundingClientRect(),r=this.el.width/this.dpr,i=this.el.height/this.dpr,a=Math.round((n.left+this.box.x-J)*this.dpr)/this.dpr,o=Math.round((n.top+this.box.y-J)*this.dpr)/this.dpr;return[a/e,1-(o+i)/t,r/e,i/t]}},ro=`
uniform mat4 textureMatrix;
varying vec4 vProj;
varying vec3 vW;
varying vec4 vC;
void main(){
  vProj = textureMatrix * vec4(position, 1.);
  vec4 w = modelMatrix * vec4(position, 1.);
  vW = w.xyz;
  gl_Position = vC = projectionMatrix * viewMatrix * w;
}`,io=`
uniform sampler2D tDiffuse; uniform sampler2D tWaves; uniform sampler2D tRipple;
uniform vec3 uWater; uniform vec4 uArea; uniform float uRough;
uniform vec3 uCalm; uniform vec3 uCalmColor; uniform vec3 uRoad;
varying vec4 vProj; varying vec3 vW; varying vec4 vC;
${A}${E}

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

/** Gece yolu: birikintiler ayna gibi, kuru yerler donuk; ortasında kesik çizgi. uRoad: yolun kayması, lambanın yeri, 1 ise yol */
vec3 road(vec3 refl, vec2 uv, vec2 off, float fres){
  vec2 q = vec2(vW.x + uRoad.x, vW.z);
  float grain = vnoise(q * vec2(17., 30.)) * .55 + vnoise(q * vec2(41., 67.)) * .45;
  float pool = smoothstep(.36, .62, fbm(q * vec2(.42, 1.1) + 7.3) + (grain - .5) * .1);
  float lamp = exp(-pow((q.x - uRoad.y) / 5.2, 2.));
  vec3 dry = textureLod(tDiffuse, uv + off * .5, 4.6).rgb * .52 + textureLod(tDiffuse, uv + off * .3, 6.2).rgb * .4;
  vec3 tar = vec3(.017, .0115, .0085) * (.55 + grain * .9) + vec3(.09, .042, .014) * lamp * exp(vW.z * .32 + 2.4) * (.5 + grain * .6);
  // Boya yer yer aşınmış
  float x = mod(q.x + 1.2, 5.7);
  float line = smoothstep(0., .05, x) * smoothstep(3.36, 3.31, x) * smoothstep(.2, .17, abs(q.y + 7.35));
  line *= .55 + .45 * smoothstep(.28, .5, vnoise(q * vec2(3., 9.)) + grain * .25);
  tar = mix(tar, vec3(.21, .105, .05) * (.42 + lamp * 1.1), line * .85);
  return mix(tar + dry * (.3 + grain * .22), tar * .5 + refl * (.35 + fres * .6), pool * (1. - line * .55));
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
  vec3 col = uRoad.z > .5 ? road(refl, uv, off, fres) : mix(deep, refl, fres);
  // Dalga sırtında gökten gelen ince ışık
  col += mix(uHorizon, vec3(1.), .3) * uSkyGain * smoothstep(.03, .16, length(s)) * .05;
  col = mix(col, uCalmColor * (.95 + n.z * .8), calm * .78);
  gl_FragColor = vec4(col, 1.);
}`,ao=class{mesh;target;twin=new O;matrix=new et;constructor(e,t){this.target=new S(64,64,{type:M,minFilter:_,magFilter:N,generateMipmaps:!0,samples:t});let n=lt.AREA,r=new P({vertexShader:ro,fragmentShader:io});r.uniforms={...e,tDiffuse:{value:this.target.texture},textureMatrix:{value:this.matrix},uArea:{value:new k(n.x,n.z,n.w,n.h)}},this.mesh=new v(new D(600,600),r),this.mesh.rotation.x=-Math.PI/2,this.mesh.updateMatrixWorld(),this.mesh.frustumCulled=!1}reflect(e,t,n){let{twin:r}=this,i=new u().setFromMatrixPosition(n.matrixWorld),a=new u(0,0,-1).transformDirection(n.matrixWorld),o=new u(0,1,0).transformDirection(n.matrixWorld);r.position.set(i.x,-i.y,i.z),r.up.set(o.x,-o.y,o.z),r.lookAt(i.x+a.x,-(i.y+a.y),i.z+a.z),r.projectionMatrix.copy(n.projectionMatrix),r.projectionMatrix.elements[8]*=-1,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.updateMatrixWorld(),this.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.matrix.multiply(r.projectionMatrix).multiply(r.matrixWorldInverse).multiply(this.mesh.matrixWorld),this.mesh.visible=!1,e.setRenderTarget(this.target),e.render(t,r),this.mesh.visible=!0}resize(e,t){this.target.setSize(Math.max(64,e|0),Math.max(64,t|0))}},{clamp:Y,lerp:X,smoothstep:Z}=n,Q=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,$=(e,t)=>1-Math.exp(-e*t),oo=.27;function so(e){return[`giris`,...e.map((e,t)=>e.oda??it[t%it.length]),`piyano`,`sohbet`]}var co=class{opts;renderer;scene=new g;camera=new O(40,1,.1,900);stops;quad=new at;trail=new ct;ripples=new lt;water;sky;bed;post;common;shared;aniso;tweens=[];target=0;p=0;active=-1;intro=1;introColor;open=0;openIndex=-1;hovered=-1;under=-1;door=0;drip=0;mouse=new o;mouseSoft=new o;ray=new a;floor=new e(new u(0,1,0),0);lastHit=new u(999,0,0);audio=0;last=0;raf=0;size={w:1,h:1};tall=!1;quality=1;slow=0;fast=0;calm=0;raises=0;reveal=0;wait=0;keys=[];keyAt=-1;constructor(e,t,n){this.opts=n,this.renderer=new ce({canvas:e,antialias:!1,alpha:!1,stencil:!1,powerPreference:`high-performance`}),this.renderer.autoClear=!0,this.renderer.debug.checkShaderErrors=!1,this.aniso=Math.min(n.light?4:16,this.renderer.capabilities.getMaxAnisotropy()),this.common={plaster:ua(this.aniso),leaf:eo()},this.introColor=new T(n.intro),this.shared={uZenith:{value:new T},uMid:{value:new T},uHorizon:{value:new T},uSkyGain:{value:1},uNight:{value:0},uTime:{value:20},uWater:{value:new T},uRough:{value:.34},tWaves:{value:da(this.aniso)},tRipple:this.ripples.out,uCalm:{value:new u},uCalmColor:{value:new T},uRoad:{value:new u(0,di,0)}},this.stops=so(t).map(e=>{let t=nt(e),r=new ti(t,this.shared.uTime),i=new ui(t);i.group.add(r.group);let a=t.spot&&new un(t.spot,this.shared.uTime,n.light);return a&&(i.extra=a.uniforms,i.group.add(a.group)),{room:t,lens:{s:1,x:0,y:0,calm:[0,0]},view:i,pictures:[],props:r,spot:a,loaded:!1}}),t.forEach((e,t)=>{let r=this.stops[t+1],{room:i}=r;if(i.name===`makam`&&e.gun){r.street=new ca(t,e.gun.sokak,this.shared.uTime),r.view.group.add(r.street.group),r.pictures=[r.street];return}let a=e.siteler?.map(e=>e.kareler)??e.sahne??[e.kapak];r.pictures=i.screens.map((o,s)=>e.pano?new z(t,o,e.pano.sayfalar,e.pano.baslik,this.shared.uTime,n.onFlap):new cr({files:a[s]??a[0],index:t,panel:o,portal:i.name===`karanlik`,crisp:!!i.pixel,lit:r.spot?.uniforms},this.trail.out,this.shared.uTime)),r.pictures.forEach(e=>r.view.group.add(e.mesh))});let r=this.stops[this.stops.length-2];if(n.photos.length){let{group:e,pic:t}=lr(n.photos,[.55,3.35,-10],r.view.sunDir,this.trail.out,this.shared.uTime);r.view.group.add(e),r.pictures=[t],r.photo=e,r.room.span=[-.5,-10,1.6,-10]}for(let e of this.stops){if(e.room.orb){let t={value:new T(e.room.sunCol).multiplyScalar(e.room.sunPow/Math.PI)};e.orb=new en(e.room.orb,e.view.sunDir,t,this.shared.uTime,n.light?256:512),e.view.group.add(e.orb.mesh)}this.scene.add(e.view.group)}this.sky=new v(new s(600,48,32),new P({side:1,depthWrite:!1,uniforms:this.shared,vertexShader:`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; ${A}${E} void main(){ gl_FragColor = vec4(skyFull(normalize(vD)), 1.); }`})),this.sky.frustumCulled=!1,this.sky.renderOrder=-1,this.scene.add(this.sky),this.water=new ao(this.shared,n.light?2:4),this.scene.add(this.water.mesh),this.bed=new v(new D(600,600),new i),this.bed.rotation.x=-Math.PI/2,this.bed.visible=!1,this.scene.add(this.bed),this.post=new ei(4,this.shared.uTime,this.trail.out),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.stop(),n.onLost()}),this.buildKeys()}get stationCount(){return this.stops.length}setTitles(e){e.forEach((e,t)=>{e&&this.stops[t]&&(this.stops[t].title=new no(e))}),this.drawTitles(),this.compose()}relabel(e){this.stops.forEach((t,n)=>{t.props.relabel();let{pano:r,gun:i}=e[n-1]??{};i&&t.street?.relabel(i.sokak),r&&t.pictures.forEach(e=>e instanceof z&&e.relabel(r.sayfalar,r.baslik))}),this.drawTitles(),this.compose()}drawTitles(){let e=this.dpr();this.stops.forEach(t=>t.title?.draw(e))}prepare(e){this.renderer.setRenderTarget(this.post.scene);let t=this.renderer.compileAsync(e,this.camera,this.scene);return this.renderer.setRenderTarget(null),t}async loadStop(e){let t=this.stops[e];await Promise.all([t.view.load(this.opts.resolve,this.shared,this.common,this.aniso,this.opts.light),t.props.load(this.opts.resolve),...t.pictures.map(e=>e.load(this.opts.resolve,this.aniso))]);for(let e of[...t.view.textures,...t.props.textures,...t.pictures.flatMap(e=>e.textures)])this.renderer.initTexture(e),this.active>=0&&!document.hidden&&await new Promise(requestAnimationFrame);if(t.spot&&t.view.geometry&&t.spot.bake(this.renderer,t.view.geometry),t.view.group.visible=!1,await this.prepare(t.view.group),t.view.group.visible=e===this.active,t.orb){let n=this.active;this.setRoom(e),this.water.mesh.visible=!1,this.bed.visible=!0,this.bed.material.color.set(t.room.water).multiplyScalar(.8),t.orb.capture(this.renderer,this.scene),this.water.mesh.visible=!0,this.bed.visible=!1,this.setRoom(n<0?e:n)}t.loaded=!0}async load(e,t){await this.prepare(this.scene),t(.4),await this.loadStop(e),t(1);let n=this.stops.map((e,t)=>t).filter(t=>t!==e);n.sort((t,n)=>Math.abs(t-e)-Math.abs(n-e)),(async()=>{for(let e of n)await this.loadStop(e).catch(t=>console.error(`Oda yüklenemedi: ${this.stops[e].room.name}`,t))})()}resize(e,t){this.size={w:e,h:t};let n=e/t;this.tall=n<=1,this.camera.aspect=n,this.trail.resize(n),this.applySize(),this.drawTitles(),this.compose()}lensFov(e){if(this.tall)return e.fovP;let t=this.camera.aspect;return t>1.9?e.fov*Math.max(.8,(1.9/t)**.45):e.fov}compose(){let{w:e,h:t}=this.size;for(let{spot:e,view:t}of this.stops)e?.hang(this.tall)&&t.geometry&&e.bake(this.renderer,t.geometry);let n=new O(40,e/t,.1,900),r=new u,i=(i,a,o)=>(r.set(i,a,o).project(n),[(r.x+1)/2*e,(1-r.y)/2*t]),a=e<=640,o=Y(e*.026,20,40),s=a?0:38;for(let c of this.stops){let{room:l,lens:u,title:d}=c,f=d?.node.closest(`.copy`);if(!d||!f)continue;if(c.street){this.road(c,f.getBoundingClientRect());continue}n.fov=this.lensFov(l),n.updateProjectionMatrix(),n.position.fromArray(this.tall?l.camP:l.cam),n.lookAt(r.fromArray(this.tall?l.aimP:l.aim)),n.updateMatrixWorld();let p=f.getBoundingClientRect();u.calm=[0,0];let m=(n,r,a,o)=>{let[s,c]=i(n,0,-10);u.s=r/(i(n+1,0,-10)[0]-s),u.x=2*(a-e/2-u.s*(s-e/2))/e,u.y=-2*(o-t/2-u.s*(c-t/2))/t},h=(n,r,a)=>{let[o,s]=i(n,r,a);return[e/2+u.s*(o-e/2)+u.x*e/2,t/2+u.s*(s-t/2)-u.y*t/2]};if(!this.tall){if(u.s=1,u.x=u.y=0,!l.span)continue;let[n,r,a,c]=l.span,m=p.left<e/2,h=Math.max(d.right,f.querySelector(`.body`)?.getBoundingClientRect().right??0),g=m?h+26:o,_=m?e-o-s-8:p.left-26,v=i(n,0,r)[0],y=i(a,0,c)[0],b=Y((_-g)/(y-v),.55,1),x=t=>b*(t-e/2)+e/2,S=x(v)<g?g-x(v):x(y)>_?_-x(y):0,[,C]=i(0,0,-10);u.s=b,u.x=2*S/e,u.y=-2*(1-b)*(C-t/2)/t;continue}let g;if(l.cerceve||l.screens){let{at:t,w:n,h:r}=l.screens?.[0]??{at:[0,0],w:0,h:0},[i,c,u]=l.cerceve??[t[0]-Math.max(n,4.2)/2,t[0]+Math.max(n,4.2)/2,t[1]+r/2],d=l.taban??.6,f=(i+c)/2,h=c-i,_=Math.min((a?.92:l.cerceve?.74:.56)*e/h,(p.top-62)/(u+d+.3)),v=h/2*_;g=p.top-d*_,m(f,_,a?e/2:f>0?e-o-s-v:o+v,g)}else{g=p.bottom+24;let e=Math.max(a?78:86,(g-44)/6.8),t=c.photo,n=()=>a?m(-3,e,0,g):m(t?1.62:-3.25,e,p.left-28,g);n();let r=Math.min(...l.keys.map(e=>h(e.x,e.y+e.h,e.z)[1]));if(g+=Math.max(0,p.bottom+16-r),n(),t&&a){let n=t=>{let n=(g-t)/e;for(let r=0;r<4;r++)n+=(h(-2,n,-10)[1]-t)/e;return n},[r,i]=[n(p.top-20),n(68)],a=(i-r)/2.85,s=(r+i)/2,[c,l]=[h(-3,s,-10)[0],h(-2,s,-10)[0]];t.scale.setScalar(a),t.position.set(-3+(o-c)/(l-c)+1.03*a,s,-10)}else t?.scale.setScalar(1),t?.position.set(.55,3.35,-10)}l.keys||(u.calm=[1-2*(p.top-40)/t,1-2*(p.top+30)/t])}this.photoY(),this.active>=0&&this.setRoom(this.active)}road({room:e,lens:t,street:n},r){let{w:i,h:a}=this.size,o=new O(this.lensFov(e),i/a,.1,900);o.position.fromArray(this.tall?e.camP:e.cam),o.lookAt(...this.tall?e.aimP:e.aim),o.updateMatrixWorld();let s=(e,t)=>new u(e,t,-10).project(o),c=s(0,0),l=s(0,5.55),d=s(1,0).x,f=1-2*Math.min(r.top-Math.min(76,a*.09),a*.64)/a;t.s=Math.max((1.04-f)/(l.y-c.y),1/(d*8.6)),t.x=0,t.y=f-t.s*c.y,t.calm=[1-2*(r.top-30)/a,1-2*(r.top+60)/a],n.fit(1/(d*t.s))}photoY(){if(!this.tall)for(let e of this.stops)e.photo?.scale.setScalar(1),e.photo?.position.set(.55,3.35,-10)}dpr(){return Math.min(window.devicePixelRatio||1,this.opts.light?2.5:2)}applySize(){let{w:e,h:t}=this.size,n=this.dpr(),r=Math.max(2,Math.round(e*n)),i=Math.max(2,Math.round(t*n));this.renderer.setSize(r,i,!1);let a=this.opts.light?Math.min(1,1.75/n):n<1.5?1.5/n:1,o=Math.sqrt((this.opts.light?22e5:64e5)/(r*i)),s=Math.min(a,o)*this.quality;this.post.resize(r,i,s);let c=s*(this.opts.light?.6:.75);this.water.resize(r*c,i*c)}start(){if(this.raf)return;this.last=performance.now();let e=t=>{this.raf=requestAnimationFrame(e);let n=t-this.last;this.last=t,this.frame(Math.min(n/1e3,.1)),this.adapt(n)};this.raf=requestAnimationFrame(e)}stop(){cancelAnimationFrame(this.raf),this.raf=0}adapt(e){e>250||document.hidden||(e>30?this.slow++:this.fast++,this.slow+this.fast<90||(this.slow>50&&this.quality>.45?(this.quality=Math.max(.45,this.quality*.8),this.calm=0,this.applySize()):this.slow<4&&this.quality<1&&++this.calm>=4&&this.raises<2&&(this.quality=Math.min(1,this.quality/.8),this.calm=0,this.raises++,this.applySize()),this.slow=this.fast=0))}setProgress(e){this.target=Y(e,0,this.stationCount-1)}jump(e){this.target=this.p=Y(e,0,this.stationCount-1)}setAudio(e){this.audio=e}pointer(e,t){if(this.mouse.set(e,t),this.opts.reduced||this.openIndex>=0||this.intro>.6)return;this.trail.move(e,t),this.ray.setFromCamera(this.mouse,this.camera);let n=this.ray.ray.intersectPlane(this.floor,new u);if(n&&n.z>lt.AREA.z&&n.distanceTo(this.camera.position)<16){let e=n.distanceTo(this.lastHit);e>.12&&(e<5&&this.ripples.drop(n.x,n.z,.34,-Math.min(.055,.018+e*.03)),this.lastHit.copy(n))}else this.lastHit.set(999,0,0);this.pressKey();let r=this.stops[this.active];r?.spot?.follow(this.ray.ray),r?.loaded&&r.props.touch(this.ray.ray)&&this.opts.onHop()}leave(){this.mouse.set(0,0),this.trail.leave(),this.keyAt=-1}splash(e,t){if(this.opts.reduced)return;this.ray.setFromCamera(new o(e,t),this.camera);let n=this.ray.ray.intersectPlane(this.floor,new u);n&&n.distanceTo(this.camera.position)<20&&this.ripples.drop(n.x,n.z,.42,-.3)}pick(e,t){let n=this.stops[this.active];if(!n?.pictures.length||n.pictures[0].index<0||!n.loaded||Math.abs(this.p-this.active)>.32)return-1;this.ray.setFromCamera(new o(e,t),this.camera);let r=this.ray.intersectObjects(n.pictures.map(e=>e.mesh),!1)[0];if(this.under=n.pictures.findIndex(e=>e.mesh===r?.object),!r?.uv)return-1;let i=n.pictures[this.under];return i.mesh.material.uniforms.uPoint.value.copy(r.uv),i instanceof z&&i.stir(r.uv.x,r.uv.y),i.index}hover(e,t){if(this.hovered=e,e<0&&(this.under=-1),t===void 0)return;this.under=t;let n=this.stops[this.active],r=n?.pictures[t];if(!n?.spot||r?.index!==e)return;let i=r.mesh.getWorldPosition(new u);n.spot.show(i),this.mouse.set(Y(i.x/7,-1,1),0)}get screen(){return this.under}buildKeys(){let e=this.stops.findIndex(e=>e.room.keys),t=this.stops[e]?.room;if(!t?.keys)return;let n=[0,2,4,5,7,9,11],r=-1;for(let e of t.keys){e.black||r++;let t=48+Math.floor(r/7)*12+n[r%7]+ +!!e.black,i=new ue(new u(e.x-e.w/2,e.y-e.h,e.z-e.d/2),new u(e.x+e.w/2,e.y,e.z+e.d/2));this.keys.push({key:e,box:i,midi:t,press:0,hold:!1})}}onPiano(){let e=this.stops[this.active];return!!e?.room.keys&&e.loaded&&Math.abs(this.p-this.active)<oo}pressKey(){if(!this.onPiano()){this.keyAt=-1;return}let e=-1,t=1/0,n=new u;if(this.keys.forEach((r,i)=>{if(!this.ray.ray.intersectBox(r.box,n))return;let a=n.distanceTo(this.ray.ray.origin);a<t&&(t=a,e=i)}),e===this.keyAt||(this.keyAt=e,e<0))return;let{key:r,midi:i}=this.keys[e];this.opts.onKey(i),this.ripples.drop(r.x,r.z+r.d/2+.25,.32,-.16)}enter(){return this.tween(`intro`,this.opts.reduced?500:3e3,e=>{this.intro=1-e})}skipIntro(){this.intro=0}setGlitch(e){this.post.final.uniforms.uGlitch.value=this.opts.reduced?0:e}pageColor(e){return new T(this.stops[e+1].room.page)}async openProject(e,t=!1){this.openIndex=e,this.door=Math.max(0,this.under),this.post.final.uniforms.uPageColor.value.copy(this.pageColor(e));let n=this.open;t?(this.jump(e+1),this.setOpen(1)):await this.tween(`open`,this.opts.reduced?420:1750,e=>this.setOpen(X(n,1,e)))}async closeProject(){let e=this.open;await this.tween(`open`,this.opts.reduced?420:1500,t=>this.setOpen(X(e,0,t))),this.openIndex=-1}async switchProject(e){let t=this.post.final.uniforms.uPageColor.value,n=t.clone(),r=this.pageColor(e);await this.tween(`swap`,this.opts.reduced?300:700,e=>t.lerpColors(n,r,Q(e))),this.openIndex=e,this.jump(e+1)}setOpen(e){this.open=e,this.post.final.uniforms.uPage.value=this.opts.reduced?e:Q(Y((e-.42)/.58,0,1))}tween(e,t,n){return this.tweens=this.tweens.filter(t=>t.key!==e||(t.done(),!1)),new Promise(r=>this.tweens.push({key:e,t:0,dur:t,fn:n,done:r}))}setRoom(e){let{shared:t}=this,n=this.stops[e];this.stops.forEach((t,n)=>{t.view.group.visible=n===e}),e!==this.active&&(this.stops[this.active]?.pictures.forEach(e=>e.rest()),n.pictures.forEach(e=>e.wake()),this.post.setPixel(n.room.pixel),this.reveal=0,this.keyAt=-1),this.active=e;let r=n.room;t.uZenith.value.set(r.zenith),t.uMid.value.set(r.mid),t.uHorizon.value.set(r.horizon),t.uSkyGain.value=r.sky,t.uNight.value=r.night??0,t.uWater.value.set(r.water),t.uCalmColor.value.set(r.dive),t.uCalm.value.set(n.lens.calm[0],n.lens.calm[1],+!!n.lens.calm[0]),t.uRoad.value.z=+!!n.street;let i=this.post.final.uniforms;i.uInk.value.set(r.ink),i.uTop.value=r.top??(r.tone===`dark`?.35:-.5),i.tText.value=n.title?.texture??null,i.uTextOn.value=n.title&&!this.opts.reduced?1:0}diveColor(e,t){let n=Math.round(e),r=e-n,i=Y(n+Math.sign(r),0,this.stationCount-1);return t.set(this.stops[n].room.dive).lerp(new T(this.stops[i].room.dive),Math.abs(r)),this.intro>0&&t.lerp(this.introColor,Z(this.intro,.25,.9)),t}frame(e){let{opts:t,camera:n,shared:r}=this,i=this.post.final.uniforms;t.reduced||(r.uTime.value+=e);for(let t of[...this.tweens])t.t=Math.min(1,t.t+e*1e3/t.dur),t.fn(t.t),t.t>=1&&(this.tweens=this.tweens.filter(e=>e!==t),t.done());t.reduced?this.p=Math.round(this.target):this.p+=(this.target-this.p)*$(e,5),Math.abs(this.target-this.p)<4e-4&&(this.p=this.target);let a=this.p,o=Y(Math.round(a),0,this.stationCount-1);o!==this.active&&(t.reduced&&this.active>=0&&this.tween(`fade`,420,e=>i.uFade.value=1-e),this.setRoom(o));let s=this.stops[o],c=s.room;if(t.onFrame(a,c.tone,c.ink),t.reduced||(i.uSeed.value=(i.uSeed.value+13.7)%311),i.uPage.value>=1){this.post.render(this.renderer,this.quad);return}let l=a-o,u=Math.abs(l),d=t.reduced?0:Z(u,oo,.49);this.wait+=(+!s.loaded-this.wait)*(s.loaded?$(e,3.5):1),d=Math.max(d,Z(this.wait,0,1),t.reduced?0:1-Q(Y((1-this.intro)*1.12,0,1))),t.reduced&&this.intro>0&&(i.uFade.value=this.intro),i.uDive.value=d,this.diveColor(a,i.uDiveColor.value),this.mouseSoft.lerp(this.mouse,$(e,2.6)),t.reduced||(this.trail.step(this.renderer,this.quad,e),this.ripples.step(this.renderer,this.quad,e));let f=s.loaded&&d<.35&&this.open<.05&&this.intro<.6;this.reveal=t.reduced?1:Y(this.reveal+(f?e/1.8:-e/.45),0,1),i.uReveal.value=this.reveal,s.title&&i.uTextOn.value&&(i.uText.value.fromArray(s.title.rect(this.size.w,this.size.h)),i.uLod.value=Math.max(0,Math.log2(s.title.dpr*1.35))),d>=1||(this.place(s,l,d),s.orb?.update(r.uTime.value,this.audio,t.reduced),s.props.update(e,t.reduced),s.spot?.update(e,r.uTime.value,t.reduced),s.pictures.forEach((n,r)=>{let i=n.mesh.material.uniforms,a=+(n.index>=0&&this.hovered===n.index&&r===Math.max(0,this.under)&&this.openIndex<0&&!t.reduced);i.uHover.value+=(a-i.uHover.value)*$(e,5),i.uOpen.value=this.openIndex>=0&&this.openIndex===n.index&&r===this.door&&!t.reduced?Z(Q(this.open),.1,.7):0,n.update(e,t.reduced||this.openIndex>=0)}),s.street&&(r.uRoad.value.x=s.street.pan),this.swivel(s,e),c.rain&&!t.reduced&&(this.drip-=e)<0&&(this.drip=.05+Math.random()*.11,this.ripples.drop(-9+Math.random()*18,-6.9+Math.random()*8,.16,-.05-Math.random()*.05)),c.keys&&this.keys.forEach((t,n)=>{let r=+(n===this.keyAt);t.press+=(r-t.press)*$(e,r?22:7),s.view.drop[t.key.mat]=t.press*(t.key.black?.1:.13)}),this.water.reflect(this.renderer,this.scene,n),this.renderer.setRenderTarget(this.post.scene),this.renderer.render(this.scene,n)),this.post.render(this.renderer,this.quad)}swivel({room:e,view:t},n){if(!e.turns)return;let{reduced:r}=this.opts,i=1-(this.reveal<1?Q(this.reveal):1);t.turns.forEach((e,t)=>{let a=t?-1:1,o=r?0:i*-.62*a+this.mouseSoft.x*.2-this.mouseSoft.y*.05*a;e.z+=(o-e.z)*$(n,1.8+t*.5)})}place({room:e,lens:t},n,r){let{opts:i,camera:a,tall:o}=this,s=new u().fromArray(o?e.camP:e.cam),c=new u().fromArray(o?e.aimP:e.aim),l=this.lensFov(e),d=0;if(!i.reduced){let t=(1-this.open)*(e.gez??1),i=this.shared.uTime.value;s.z-=n*3.4,s.x+=n*.7,s.y=X(s.y,.5,r*.75),s.x+=(this.mouseSoft.x*.62+Math.sin(i*.21)*.05)*t,s.y+=(this.mouseSoft.y*.22+Math.sin(i*.33)*.03)*t,c.x+=this.mouseSoft.x*1.05*t,c.y+=this.mouseSoft.y*.42*t;let a=this.intro*this.intro;s.z+=a*5,s.y+=a*.8}let f=this.stops[this.active].pictures[this.door]??this.stops[this.active].pictures[0];if(this.openIndex>=0&&this.open>0&&!i.reduced&&f){let e=d=Q(Y(this.open/.86,0,1)),{mesh:t,panel:n}=f,r=f.focus?.()??t.getWorldPosition(new u),i=new u(0,0,1).applyQuaternion(t.quaternion),o=Math.tan(l*Math.PI/360),p=Math.min(n.h/2.34/o,n.w/2.58/(o*a.aspect));s.lerp(r.clone().addScaledVector(i,p*.92),e),c.lerp(r,Math.min(1,e*1.4))}a.fov=l,a.updateProjectionMatrix();let p=X(t.s,1,d),m=a.projectionMatrix.elements;m[0]*=p,m[5]*=p,m[8]=-X(t.x,0,d),m[9]=-X(t.y,0,d),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),s.y=Math.max(.3,s.y),a.position.copy(s),a.lookAt(c),a.updateMatrixWorld()}};function lo(){try{return!!document.createElement(`canvas`).getContext(`webgl2`)}catch{return!1}}export{co as World,lo as hasWebGL};