import{A as e,B as t,C as n,D as r,E as i,F as a,G as o,H as s,I as c,J as l,K as u,L as d,M as f,N as p,O as m,P as h,R as g,S as _,T as v,U as y,V as b,W as x,X as S,Y as ee,_ as te,a as ne,b as re,c as C,d as ie,f as w,g as ae,h as oe,i as T,j as se,k as ce,l as E,m as le,n as ue,o as de,p as et,q as D,r as O,s as tt,t as nt,u as k,v as A,w as rt,x as j,y as M,z as N}from"./glsl-DBg9VlLO.js";import{n as it,r as at,t as ot}from"./index-D5RWrBS9.js";var st=class{scene=new N;cam=new ce(-1,1,1,-1,0,1);mesh=new i(new f(2,2));constructor(){this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}render(e,t,n){this.mesh.material=t,e.setRenderTarget(n),e.render(this.scene,this.cam)}},P=(e,n)=>new t({vertexShader:ue,fragmentShader:e,uniforms:n,depthTest:!1,depthWrite:!1}),ct=(e,t)=>new S(e,t,{type:M,minFilter:_,magFilter:_,depthBuffer:!1}),lt=class{mat;a;b;out;constructor(e,t,n){this.mat=n,this.a=ct(e,t),this.b=ct(e,t),this.out={value:this.a.texture}}step(e,t){this.mat.uniforms.tPrev.value=this.a.texture,t.render(e,this.mat,this.b),[this.a,this.b]=[this.b,this.a],this.out.value=this.a.texture}setSize(e,t){this.a.setSize(e,t),this.b.setSize(e,t)}},ut=class{mat=P(`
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
    }`,{tPrev:{value:null},uSeg:{value:new l(-1,-1,-1,-1)},uVel:{value:new u},uAspect:{value:1},uAdd:{value:0},uKeep:{value:.97},uSize:{value:.115}});buf=new lt(8,8,this.mat);out=this.buf.out;at=new u(-1,-1);to=new u(-1,-1);vel=new u;live=!1;resize(e){this.buf.setSize(Math.round(180*Math.max(1,e)),Math.round(180*Math.max(1,1/e))),this.mat.uniforms.uAspect.value=e}move(e,t){this.to.set(e*.5+.5,t*.5+.5),this.live||this.at.copy(this.to),this.live=!0}leave(){this.live=!1}step(e,t,n){let r=this.mat.uniforms,i=this.at.clone();this.at.lerp(this.to,1-Math.exp(-n*16));let a=this.at.clone().sub(i);this.vel.lerp(a.clone().divideScalar(Math.max(n,.004)),1-Math.exp(-n*12));let o=this.vel.length();r.uSeg.value.set(i.x,i.y,this.at.x,this.at.y),r.uVel.value.copy(this.vel).clampLength(0,2.2),r.uAdd.value=this.live?Math.min(1,.34+o*1.6)*Math.min(1,o*24+.55):0,r.uKeep.value=Math.exp(-n*.8),this.buf.step(e,t)}},F=class e{static AREA={x:-11,z:-11,w:22,h:14};mat=P(`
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
    }`,{tPrev:{value:null},uCell:{value:new u(1/352,1/224)},uArea:{value:new u(e.AREA.w,e.AREA.h)},uDrop:{value:new l},uDrop2:{value:new l}});buf=new lt(352,224,this.mat);out=this.buf.out;queue=[];acc=0;quiet=999;drop(t,n,r,i){let a=e.AREA;this.queue.push(new l((t-a.x)/a.w,(n-a.z)/a.h,r,i)),this.queue.length>6&&this.queue.shift(),this.quiet=0}step(e,t,n){this.acc=Math.min(this.acc+n,.05),this.quiet+=n;let r=this.mat.uniforms;for(;this.acc>=1/60;)this.acc-=1/60,this.quiet>14||(r.uDrop.value.copy(this.queue.shift()??new l(0,0,1,0)),r.uDrop2.value.copy(this.queue.shift()??new l(0,0,1,0)),this.buf.step(e,t))}},dt=`
varying vec3 vW; varying vec3 vN;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,en=`
uniform samplerCube tEnv; uniform vec3 uSunDir; uniform vec3 uSun; uniform float uTime; uniform float uPulse;
varying vec3 vW; varying vec3 vN;
${O}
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
}`,tn=class{mesh;cube;cam;fresh=!1;home;constructor([e,r,a,o],s,c,l,u){this.cube=new ne(u,{type:M,generateMipmaps:!0,minFilter:n}),this.cam=new et(.05,700,this.cube),this.home=new D(e,r,a),this.mesh=new i(new y(o,96,64),new t({vertexShader:dt,fragmentShader:en,uniforms:{tEnv:{value:this.cube.texture},uSunDir:{value:s},uSun:c,uTime:l,uPulse:{value:0}}})),this.mesh.position.copy(this.home),this.cam.position.copy(this.home)}capture(e,t){this.fresh||(this.fresh=!0,this.mesh.visible=!1,this.cam.update(e,t),this.mesh.visible=!0)}update(e,t,n){this.mesh.material.uniforms.uPulse.value=t,n||(this.mesh.position.y=this.home.y+.1+Math.sin(e*.8)*.07)}};function I(e,t){if(e.rotation.set(t.pitch??0,t.yaw??0,0,`YXZ`),e.position.set(...t.at),t.pivot){let n=new D(...t.pivot);e.position.sub(n).applyEuler(e.rotation).add(n)}return e.updateMatrixWorld(),e}var L=26,R=8,z=` ABCÇDEFGĞHIİJKLMNOÖPQRSŞTUÜVWXYZ0123456789.:-/+&`,B=8,nn=.075,rn=`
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
}`,V=class{index;panel;pages;header;onFlap;mesh;textures=[];data=new Uint8Array(832);cells=new oe(this.data,L,R);target=new Uint8Array(208);spin=new Uint8Array(208);late=new Float32Array(208);page=-1;clock=0;minute=``;constructor(e,n,r,a,o,s){this.index=e,this.panel=n,this.pages=r,this.header=a,this.onFlap=s,this.cells.unpackAlignment=1,this.mesh=I(new i(new f(n.w,n.h),new t({vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:rn,uniforms:{tAtlas:{value:null},tCells:{value:this.cells},uTime:o,uHover:{value:0},uOpen:{value:0},uPoint:{value:new u(.5,.5)}}})),n);for(let e=0;e<208;e++)this.data[e*4+3]=1}async load(e,t){let r=document.createElement(`canvas`);r.width=576,r.height=784;let i=r.getContext(`2d`);i.fillStyle=`#000`,i.fillRect(0,0,r.width,r.height),i.fillStyle=`#fff`,i.textAlign=`center`,i.textBaseline=`alphabetic`,i.font=`600 98px 'Barlow Condensed', 'Arial Narrow', sans-serif`,[...z].forEach((e,t)=>i.fillText(e,(t%B+.5)*72,Math.floor(t/B)*112+92,62));let a=new k(r);a.colorSpace=``,a.minFilter=n,a.magFilter=_,a.anisotropy=t,this.mesh.material.uniforms.tAtlas.value=a,this.textures.push(a),this.turnPage(!0)}write(e,t,n,r,i=0){let a=[...t.toLocaleUpperCase(`tr`)];for(let t=i;t<L;t++){let i=e*L+t,o=Math.max(0,z.indexOf(a[t]??` `)),s=a.slice(t).join(``).trim(),c=n===1&&t>=19&&s.length>0;this.data[i*4+3]=c?3:n,r?this.data[i*4]=this.data[i*4+1]=o:this.target[i]!==o&&(this.spin[i]=3+Math.floor(Math.random()*5),this.late[i]=t*.018+e*.09+Math.random()*.08),this.target[i]=o}}turnPage(e=!1){this.page=(this.page+1)%this.pages.length,this.clock=0,this.head(e);for(let t=1;t<R;t++)this.write(t,this.pages[this.page][t-1]??``,1,e);this.cells.needsUpdate=!0}head(e){let t=new Date;this.minute=`${String(t.getHours()).padStart(2,`0`)}:${String(t.getMinutes()).padStart(2,`0`)}`,this.write(0,this.header.slice(0,20).padEnd(21)+this.minute,2,e)}stir(e,t){let n=Math.floor((e-.022)/.956*L),r=7-Math.floor((t-.04)/.92*R);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=n+t,a=r+e;if(i<0||a<0||i>=L||a>=R||t&&e)continue;let o=a*L+i;!this.spin[o]&&!this.data[o*4+2]&&(this.spin[o]=3+Math.floor(Math.random()*3))}}update(e,t){if(t)return;this.clock+=e,this.clock>7.5?this.turnPage():new Date().getMinutes()!==Number(this.minute.slice(3))&&this.head(!1);let n=0,r=!1;for(let t=0;t<208;t++){let i=t*4;if(!this.spin[t]&&!this.data[i+2])continue;if(r=!0,this.late[t]>0){this.late[t]-=e;continue}this.data[i+2]||(this.data[i+1]=this.spin[t]>1?1+Math.floor(Math.random()*40):this.target[t]);let a=this.data[i+2]/255+e/nn;a<1?this.data[i+2]=Math.max(1,a*255):(this.data[i]=this.data[i+1],this.data[i+2]=0,this.spin[t]=Math.max(0,this.spin[t]-1),n++)}r&&(this.cells.needsUpdate=!0),n&&this.onFlap(n)}relabel(e,t){this.pages=e,this.header=t,this.page--,this.textures.length&&this.turnPage()}rest(){}wake(){this.turnPage()}},H=`
uniform vec3 uSpotAt; uniform vec3 uSpotDir; uniform vec3 uSpotCol; uniform vec3 uSpotHit; uniform vec2 uSpotCone;
float spotCone(vec3 w){ return smoothstep(uSpotCone.y, uSpotCone.x, dot(normalize(w - uSpotAt), uSpotDir)); }
`,an=`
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
`,on=(e,t)=>1-Math.exp(-e*t),sn=6,cn=class{spec;group=new A;uniforms;map;head=new A;aim;goal;held=0;at;constructor(e,t,n){this.spec=e,this.at=new D(...e.at),this.aim=new D(...e.rest),this.goal=this.aim.clone();let r=n?1024:2048;this.map=new S(r,r,{type:M,format:d,minFilter:m,magFilter:_,generateMipmaps:!1}),this.map.texture.minFilter=_;let i=e=>Math.cos(e*Math.PI/180);this.uniforms={uSpotAt:{value:this.at},uSpotDir:{value:new D(0,-1,0)},uSpotHit:{value:this.aim},uSpotCol:{value:new w(e.col).multiplyScalar(e.power)},uSpotCone:{value:new u(i(e.cone[0]),i(e.cone[1]))},tSpot:{value:this.map.texture},uSpotMat:{value:new v}},this.build(t),this.turn()}build(e){let n=e=>new t({side:2,uniforms:{uSpotCol:this.uniforms.uSpotCol},vertexShader:`varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vP = position; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vV = cameraPosition - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:e?`varying vec3 vN; varying vec3 vV; varying vec3 vP; uniform vec3 uSpotCol;
              void main(){ float k = smoothstep(-.62, -.2, vP.y); gl_FragColor = vec4(mix(vec3(.9, .36, .12) * .5, vec3(1.5, 1.02, .6), k * k), 1.); }`:`varying vec3 vN; varying vec3 vV; varying vec3 vP;
              void main(){
                vec3 n = normalize(vN) * (gl_FrontFacing ? 1. : -1.), v = normalize(vV);
                float rim = pow(1. - max(dot(n, v), 0.), 3.);
                float key = pow(max(dot(n, normalize(vec3(-.75, .35, .5))), 0.), 6.);
                vec3 c = vec3(.012, .011, .01) + vec3(.5, .3, .17) * (rim * .16 + key * .09);
                // Ağzın hemen üstünde içeriden sızan sıcaklık
                c += vec3(.95, .42, .14) * smoothstep(-.5, -.615, vP.y) * .22;
                gl_FragColor = vec4(c, 1.);
              }`}),r=.3,a=new j([[.001,.02],[.25,.02],[.288,.008],[r,-.02],[r,-.6],[.288,-.612],[.27799999999999997,-.605]].map(([e,t])=>new u(e,t)),72),o=new j([[.27799999999999997,-.605],[.25,-.34],[.12,-.2],[.001,-.2]].map(([e,t])=>new u(e,t)),72);this.head.add(new i(a,n(!1)),new i(o,n(!0)));let s=new i(new le(.014,.014,7,10),n(!1));s.position.set(0,3.5,0);let c=new i(new le(.05,.05,.16,20),n(!1));c.position.y=.06,this.group.add(s,c,this.head);let l=Math.tan(this.spec.cone[1]*.93*Math.PI/180),d=[],f=[],p=[];for(let e=0;e<=96;e++){let t=e/96*Math.PI*2;for(let e of[.55,sn]){let n=.2+(e-.55)*l;d.push(Math.cos(t)*n,-e,Math.sin(t)*n),f.push(Math.cos(t),l,Math.sin(t))}e<96&&p.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2)}let m=new E;m.setAttribute(`position`,new te(d,3)),m.setAttribute(`normal`,new te(f,3)),m.setIndex(p);let h=new i(m,new t({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uSpotCol:this.uniforms.uSpotCol,uTime:e},vertexShader:`varying vec3 vN; varying vec3 vW; varying float vY; void main(){ vN = mat3(modelMatrix) * normal; vY = -position.y; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec3 vN; varying vec3 vW; varying float vY; uniform vec3 uSpotCol; uniform float uTime; ${O}
          void main(){
            float f = abs(dot(normalize(vN), normalize(cameraPosition - vW)));
            float edge = pow(f, 1.7);
            float fall = exp(-(vY - .55) * .62) * 1.15 + .05;
            // Havada yavaşça dönen ince toz
            float dust = .78 + .44 * vnoise(vW.xy * 1.5 + vec2(uTime * .05, -uTime * .035)) * vnoise(vW.zy * 2.3 - uTime * .04);
            gl_FragColor = vec4(uSpotCol * edge * fall * dust * .052 * smoothstep(-9.2, -7.9, vW.z), 1.);
          }`}));h.frustumCulled=!1,h.renderOrder=5,this.head.add(h),this.group.position.copy(this.at)}bake(n,r){let a=new e(128,1,.3,40);a.position.copy(this.at),a.lookAt(this.at.x,this.at.y-2.6,this.at.z-3),a.updateMatrixWorld(),this.uniforms.uSpotMat.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);let o=new N,s=new t({side:2,uniforms:{uAt:{value:this.at}},vertexShader:`varying vec3 vW; void main(){ vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 vW; uniform vec3 uAt; void main(){ gl_FragColor = vec4(distance(vW, uAt), 0., 0., 1.); }`}),c=new i(r,s);c.frustumCulled=!1,o.add(c);let l=n.getRenderTarget(),u=n.getClearColor(new w),d=n.getClearAlpha();n.setRenderTarget(this.map),n.setClearColor(0xffffff,1),n.clear(),n.render(o,a),n.setRenderTarget(l),n.setClearColor(u,d),s.dispose()}follow(e){let t=this.spec.rest[2],n=(t-e.origin.z)/e.direction.z;if(!(n>0))return;let[r,i,a,o]=this.spec.reach;e.at(n,this.goal),this.goal.x=Math.min(i,Math.max(r,this.goal.x)),this.goal.y=Math.min(o,Math.max(a,this.goal.y)),this.goal.z=t,this.held=5}update(e,t,n){if(!n){if(this.held-=e,this.held<=0){let[e,n,r]=this.spec.rest;this.goal.set(e+Math.sin(t*.31)*1.35+Math.sin(t*.17)*.5,n+Math.sin(t*.23+1)*.42,r)}this.aim.lerp(this.goal,on(e,this.held>0?5.5:1.1))}this.turn()}turn(){let e=this.uniforms.uSpotDir.value;e.copy(this.aim).sub(this.at).normalize(),this.head.quaternion.copy(new h().setFromUnitVectors(new D(0,-1,0),e))}},ln=`
varying vec2 vUv; varying vec4 vClip; varying vec3 vW;
void main(){ vUv = uv; vW = (modelMatrix * vec4(position, 1.)).xyz; vClip = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = vClip; }`,U=(e,t)=>`
float arch(vec2 p){
  vec2 k = vec2(${e.toFixed(3)}, ${t.toFixed(3)});
  float top = k.y - k.x;
  if(p.y > top) return length(p - vec2(0., top)) - k.x;
  vec2 q = abs(p - vec2(0., (top - k.y) * .5)) - vec2(k.x, (top + k.y) * .5);
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.);
}`,un=(e,t)=>`
  vec2 P = (floor((vUv - .5) * vec2(${e.toFixed(2)}, ${t.toFixed(2)}) * 24.) + .5) / 24.;
  float depth = -arch(P);
  float ang = atan(P.y - .1, P.x);
  float len = length(P * vec2(1., .84));
  float sw = vnoise(vec2(ang * 2.2 + len * 3.4 - uTime * 1.1, len * 3. - uTime * .5)) * .6 + vnoise(vec2(ang * 5. - uTime * 1.7, len * 6. + uTime * .8)) * .4;
  float edge = depth + (sw - .5) * .95 + uHover * .16 + uOpen * 1.4;
  if(edge < .42) col = edge < .1 ? vec3(.055, .008, .13) : edge < .24 ? vec3(.2, .03, .46) : edge < .36 ? vec3(.5, .13, .95) : vec3(.93, .6, 1.25);
  else col *= .82 + .18 * smoothstep(.42, 1.2, edge);`,dn=({w:e,h:t},n,r,i,a)=>`
varying vec2 vUv; varying vec4 vClip; varying vec3 vW;
uniform sampler2D tA; uniform sampler2D tB; uniform sampler2D tFlow;
uniform float uAspA; uniform float uAspB; uniform float uMix; uniform float uHover; uniform float uTime; uniform float uOpen; uniform float uMirror;
uniform vec2 uPoint; uniform vec3 uTint;
${O}${n?U(e/2,t/2):``}${a?H:``}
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
  ${n?un(e,t):``}
  ${a?`float beam = spotCone(vW); col = mix(col * mix(vec3(.34, .32, .31), vec3(1.12, 1.06, .98), beam) + uSpotCol * beam * .012, col, uOpen);`:``}
  gl_FragColor = vec4(col, ${r?`0.`:`1.`});
}`,er=new o;function tr(e,t,r=!0){return e.colorSpace=``,e.magFilter=_,e.minFilter=r?n:_,e.generateMipmaps=r,e.anisotropy=t,e}async function nr(e,t){if(/\.(mp4|webm)$/i.test(e)){let t=document.createElement(`video`);return Object.assign(t,{muted:!0,loop:!0,playsInline:!0,preload:`auto`,crossOrigin:`anonymous`,src:e}),await new Promise((n,r)=>{t.addEventListener(`loadeddata`,()=>n(),{once:!0}),t.addEventListener(`error`,()=>r(Error(`Video açılamadı: ${e}`)),{once:!0}),t.load()}),{tex:tr(new ee(t),1,!1),aspect:t.videoWidth/t.videoHeight,video:t}}let n=await er.loadAsync(e),r=n.image;return{tex:tr(n,t),aspect:r.width/r.height}}function rr(e,t,n=0){let r=e/2+n,i=new b;return i.moveTo(-r,-t/2-n),i.lineTo(r,-t/2-n),i.lineTo(r,t/2-e/2),i.absarc(0,t/2-e/2,r,0,Math.PI,!1),i.closePath(),i}function ir(e,t){let n=new s(rr(e,t),48),r=n.attributes.position;for(let i=0;i<r.count;i++)n.attributes.uv.setXY(i,r.getX(i)/e+.5,r.getY(i)/t+.5);return n}var ar=class{spec;mesh;index;panel;slides=[];at=0;clock=0;hold=0;constructor(e,n,r){this.spec=e,this.index=e.index;let a=this.panel=e.panel;this.mesh=new i(a.arch?ir(a.w,a.h):new f(a.w,a.h),new t({vertexShader:ln,fragmentShader:dn(a,!!e.portal,!!e.crisp,!!e.open,!!e.lit),uniforms:{tA:{value:null},tB:{value:null},tFlow:n,uAspA:{value:1},uAspB:{value:1},uMix:{value:0},uHover:{value:0},uOpen:{value:0},uMirror:{value:0},uTime:r,uPoint:{value:new u(.5,.5)},uTint:{value:[1,1,1]},...e.lit}})),I(this.mesh,a)}async load(e,t){let n=await Promise.allSettled(this.spec.files.map(n=>nr(e(n),t)));this.slides=n.flatMap(e=>e.status===`fulfilled`?[e.value]:(console.warn(e.reason),[])),this.slides.length&&this.bind()}bind(){let e=this.mesh.material.uniforms,t=this.slides[this.at],n=this.slides[(this.at+1)%this.slides.length];e.tA.value=t.tex,e.uAspA.value=t.aspect,e.tB.value=n.tex,e.uAspB.value=n.aspect}get textures(){return this.slides.filter(e=>!e.video).map(e=>e.tex)}update(e,t){if(this.slides.length<2||t)return;let n=this.mesh.material.uniforms,r=this.slides[(this.at+1)%this.slides.length],i=this.slides[this.at];this.clock+=e;let a=i.video?9:4.2;this.hold===0&&this.clock>a-.6&&r.video?.paused&&r.video.play().catch(()=>void 0),this.clock<a||(this.hold=Math.min(1,this.hold+e/1.7),n.uMix.value=this.hold*this.hold*(3-2*this.hold),this.hold<1||(i.video?.pause(),this.at=(this.at+1)%this.slides.length,this.clock=this.hold=n.uMix.value=0,this.bind()))}rest(){this.slides.forEach(e=>e.video?.pause())}wake(){let e=this.slides[this.at];e?.video&&e.video.play().catch(()=>void 0)}};function or(e,n,r,a,o){let s=1.9,c=2.7,l=new A,u=new ar({files:e,index:-1,panel:{at:[0,0,.075],w:s,h:c,arch:1}},a,o),d=new i(new ae(rr(s,c,.075),{depth:.05,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:3,curveSegments:48}),new t({uniforms:{uCol:{value:new w(`#fbeee6`)}},vertexShader:`varying vec3 vN; void main(){ vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 vN; uniform vec3 uCol; void main(){ gl_FragColor = vec4(uCol * (.62 + .3 * dot(normalize(vN), normalize(vec3(-.5, .5, .7)))), 1.); }`})),p=new i(new f(3.3,4.1),new t({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`
        varying vec2 vP; ${U(1.03,1.4300000000000002)}
        void main(){
          float a = smoothstep(.26, -.1, arch(vP)) * .34 + smoothstep(.06, -.04, arch(vP)) * .2;
          gl_FragColor = vec4(.24, .06, .07, a);
        }`}));return p.position.set(-Math.sign(r.x)*.13,-.12,.012),l.add(p,d,u.mesh),l.position.set(...n),{group:l,pic:u}}var W=28,sr=`
uniform sampler2D tScene; uniform float uTop; uniform vec2 uGrid; uniform vec3 uPal[${W}]; uniform int uCount;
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
  for(int i = 0; i < ${W}; i++){
    if(i >= uCount) break;
    vec3 d = uPal[i] - want;
    float e = dot(d * d, vec3(.32, .5, .24));
    if(e < best){ best = e; pick = uPal[i]; }
  }
  gl_FragColor = vec4(pick, step(.5, s.a));
}`,cr=`
varying vec2 vUv;
uniform sampler2D tScene; uniform sampler2D tFlow; uniform sampler2D tText;
uniform vec4 uText; uniform float uTextOn; uniform float uReveal; uniform float uLod; uniform vec3 uInk; uniform vec2 uPx;
uniform float uTime; uniform float uSeed; uniform float uAspect;
uniform float uDive; uniform vec3 uDiveColor; uniform float uPage; uniform vec3 uPageColor; uniform float uFade;
uniform sampler2D tPix; uniform float uPixel; uniform float uTop; uniform vec2 uGrid; uniform vec2 uPixSize;
${O}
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
}`,lr=class{scene;final;pix;pixel;view={w:4,h:4};mode;constructor(e,t,n){this.scene=new S(4,4,{type:M,minFilter:_,magFilter:_,samples:e}),this.pix=new S(4,4,{minFilter:m,magFilter:m,depthBuffer:!1});let r={value:0};this.pixel=P(sr,{tScene:{value:this.scene.texture},uTop:r,uGrid:{value:new u(4,4)},uPal:{value:Array.from({length:W},()=>new D)},uCount:{value:0}}),this.final=P(cr,{tScene:{value:this.scene.texture},tFlow:n,tText:{value:null},uText:{value:new l(0,0,1,1)},uTextOn:{value:0},uReveal:{value:0},uLod:{value:1},uInk:{value:new w(`#212121`)},uPx:{value:new u(1,1)},uTime:t,uSeed:{value:0},uAspect:{value:1},uDive:{value:1},uDiveColor:{value:new w},uPage:{value:0},uPageColor:{value:new w},uFade:{value:0},tPix:{value:this.pix.texture},uTop:r,uPixel:{value:0},uGrid:{value:new u(4,4)},uPixSize:{value:new u(4,4)}})}resize(e,t,n){this.scene.setSize(Math.round(e*n),Math.round(t*n)),this.final.uniforms.uAspect.value=e/t,this.final.uniforms.uPx.value.set(1/e,1/t),this.view={w:e,h:t},this.setPixel(this.mode)}setPixel(e){if(this.mode=e,this.final.uniforms.uPixel.value=+!!e,!e)return;let{w:t,h:n}=this.view,r=Math.max(2,Math.round(Math.min(n,t*1.25)/e.satir)),i=new u(t/r,n/r);this.final.uniforms.uGrid.value.copy(i),this.pixel.uniforms.uGrid.value.copy(i),this.pix.setSize(Math.ceil(i.x),Math.ceil(i.y)),this.final.uniforms.uPixSize.value.set(this.pix.width,this.pix.height),this.pixel.uniforms.uCount.value=e.renkler.length,e.renkler.forEach((e,t)=>{let n=parseInt(e.slice(1),16);this.pixel.uniforms.uPal.value[t].set((n>>16)/255,(n>>8&255)/255,(n&255)/255)})}render(e,t){let n=this.final.uniforms;n.uPixel.value&&n.uDive.value<1&&n.uPage.value<1&&t.render(e,this.pixel,this.pix),t.render(e,this.final,null)}};function ur([e,t]){let n=e*Math.PI/180,r=t*Math.PI/180;return new D(Math.sin(n)*Math.cos(r),Math.sin(r),Math.cos(n)*Math.cos(r))}var dr=e=>`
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
}`,ei=(e,t)=>`
uniform sampler2D tFill; uniform sampler2D tSun; uniform sampler2D tPlaster; uniform sampler2D tLeaf;
uniform vec3 uFillScale;
uniform vec3 uSun; uniform vec3 uSunDir; uniform vec3 uSunR; uniform vec3 uSunU;
uniform vec4 uLeaf;
varying vec3 vW; varying vec3 vN; varying vec2 vL; varying vec4 vAlb;
${e?`uniform vec4 uFlames[${e}];`:``}
${O}${T}${nt}${t?H+an:``}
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
    float far = smoothstep(.045, .012, length(fwidth(vW)));
    float h = loops(vW), e = .012;
    bump = (h - vec2(loops(vW + T * e), loops(vW + U * e))) * 3.4 * far;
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
}`,ti=new re().setOptions({premultiplyAlpha:`none`,colorSpaceConversion:`none`});async function ni(e,t,r=!1){let i=await ti.loadAsync(e),a=new x(i);return a.flipY=!1,a.onUpdate=()=>i.close(),a.needsUpdate=!0,r&&(a.format=d),a.colorSpace=``,a.magFilter=_,a.minFilter=n,a.generateMipmaps=!0,a.anisotropy=t,a}async function ri(e){let t=await fetch(e);if(!t.ok)throw Error(`${e}: ${t.status}`);let n=await t.arrayBuffer(),r=new Uint32Array(n,0,1)[0],i=new Float32Array(n,8,6),a=new DataView(n,32),o=new Float32Array(r*3),s=new Float32Array(r*3),c=new Float32Array(r*2),l=new Float32Array(r);for(let e=0,t=0;e<r;e++,t+=16){for(let n=0;n<3;n++)o[e*3+n]=i[n]+a.getUint16(t+n*2,!0)/65535*(i[n+3]-i[n]),s[e*3+n]=a.getInt8(t+12+n)/127;l[e]=a.getUint16(t+6,!0),c[e*2]=a.getUint16(t+8,!0)/65535,c[e*2+1]=1-a.getUint16(t+10,!0)/65535}let u=new E;return u.setAttribute(`position`,new C(o,3)),u.setAttribute(`normal`,new C(s,3)),u.setAttribute(`uv`,new C(c,2)),u.setAttribute(`aMat`,new C(l,1)),u.setIndex(new C(new Uint32Array(n.slice(32+r*16)),1)),u}var ii=class{room;group=new A;sunDir;ready=!1;drop;textures=[];extra={};geometry;job;constructor(e){this.room=e,this.sunDir=ur(e.sun),this.drop=e.mats.map(()=>0),this.group.visible=!1}load(e,n,r,a,o){return this.job??=(async()=>{let{room:s}=this,c=o?`-k`:``,[u,d,f]=await Promise.all([ri(e(`dunya/${s.name}.bin`)),ni(e(`dunya/${s.name}-gok${c}.webp`),a),ni(e(`dunya/${s.name}-gunes${c}.webp`),a,!0)]);this.textures=[d,f];let p=new D(0,1,0).cross(this.sunDir).normalize(),m=this.sunDir.clone().cross(p),h=s.leaf,g=new D(...h?.at??[0,0,0]),_=new t({vertexShader:dr(s.mats.length),fragmentShader:ei(s.flames?.length??0,!!s.spot),uniforms:{uAlbedo:{value:s.mats.map(e=>{let[t,n]=e.split(`/`),{r,g:i,b:a}=new w(t);return new l(r,i,a,n===`k`?3:n===`e`?2:+(n===`s`))})},uFlames:{value:(s.flames??[]).map(e=>new l(...e))},uDrop:{value:this.drop},tFill:{value:d},tSun:{value:f},tPlaster:{value:r.plaster},tLeaf:{value:r.leaf},uFillScale:{value:new w(s.shade??`#fff`).multiplyScalar(s.skyScale*s.fill)},uSun:{value:new w(s.sunCol).multiplyScalar(s.sunPow/Math.PI*s.sunGain)},uSunDir:{value:this.sunDir},uSunR:{value:p},uSunU:{value:m},uLeaf:{value:[g.dot(p),g.dot(m),h?.size??1,h?.dark??0]}}});Object.assign(_.uniforms,n,this.extra),this.geometry=u;let v=new i(u,_);v.frustumCulled=!1,this.group.add(v),this.ready=!0})()}},ai=[[.052,.012],[.066,.02],[.072,.05],[.063,.1],[.051,.145],[.055,.19],[.07,.245],[.079,.29]],oi=.235,si=1.22,ci=(e,t)=>new ie(ai.map(([e,t])=>new D(e,t,0))).getPoints(48).filter(e=>e.y<=t).map(t=>new u(t.x-e,t.y)),li=`varying vec3 vN; varying vec3 vP; varying vec3 vW;
  void main(){ vN = mat3(modelMatrix) * normal; vP = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,ui=class{group=new A;wind={value:0};mid;last=0;constructor(e,n,r){let a={value:ur(n.sun)},o=new j([...ci(.006,oi),new u(1e-4,oi)],48),s=new j(ci(0,1),48),c=new t({uniforms:{uSunDir:a},vertexShader:li,fragmentShader:`
        varying vec3 vN; varying vec3 vP; varying vec3 vW; uniform vec3 uSunDir;
        void main(){
          vec3 N = normalize(vN), V = normalize(cameraPosition - vW);
          // Tavşan kanı: ışık ortadan geçer, kenarda ve dipte koyulaşır
          float f = max(dot(N, V), 0.);
          vec3 c = mix(vec3(.2, .012, .012), vec3(.86, .13, .035), pow(f, 1.3));
          c = mix(c, vec3(1.15, .34, .08), smoothstep(.1, .23, vP.y) * f * .55);
          if(N.y > .9) c = vec3(.62, .1, .04);
          c += vec3(1., .82, .7) * pow(max(dot(N, normalize(V + uSunDir)), 0.), 90.) * .9;
          gl_FragColor = vec4(c, 1.);
        }`}),l=new t({transparent:!0,depthWrite:!1,uniforms:{uSunDir:a},vertexShader:li,fragmentShader:`
        varying vec3 vN; varying vec3 vP; varying vec3 vW; uniform vec3 uSunDir;
        void main(){
          vec3 N = normalize(vN), V = normalize(cameraPosition - vW);
          float rim = pow(1. - abs(dot(N, V)), 2.4);
          float lip = smoothstep(.279, .287, vP.y);
          float base = 1. - smoothstep(.014, .034, vP.y);
          float spec = pow(max(dot(N, normalize(V + uSunDir)), 0.), 140.);
          gl_FragColor = vec4(vec3(1., .95, .95) * (1. + spec), clamp(rim * .62 + lip * .5 + base * .4 + spec + .05, 0., 1.));
        }`});e.forEach(([e,t,n],a)=>{let u=new A;u.position.set(e,t+.012,n);let d=new i(s,l);d.renderOrder=3;let f=new i(o,c);f.scale.setScalar(si),d.scale.setScalar(si),u.add(f,d,this.steam(a,r)),this.group.add(u)}),this.mid=e.reduce((e,t)=>e.add(new D(...t)),new D).divideScalar(e.length)}steam(e,n){let r=new i(new f(.9,1.05),new t({transparent:!0,depthWrite:!1,uniforms:{uTime:n,uSeed:{value:e*23.7},uWind:this.wind},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`
          varying vec2 vUv; uniform float uTime; uniform float uSeed; uniform float uWind; ${O}
          void main(){
            vec2 p = vec2(vUv.x * 2. - 1., clamp(vUv.y, 0., 1.));
            float t = uTime * .3 + uSeed;
            p.x -= uWind * p.y * (.35 + p.y);
            p.x += (vnoise(vec2(p.y * 2.3 - t * 1.5, t * .4)) - .5) * p.y * 1.1;
            float w = .1 + p.y * .28;
            float n = vnoise(vec2(p.x * 4., p.y * 3.4 - t * 3.)) * .65 + vnoise(vec2(p.x * 9., p.y * 8. - t * 5.)) * .35;
            float a = exp(-p.x * p.x / (w * w)) * smoothstep(.26, .8, n) * smoothstep(0., .1, p.y) * pow(1. - p.y, 1.5);
            gl_FragColor = vec4(1., .97, .96, a * .62 * smoothstep(1., .8, abs(vUv.x * 2. - 1.)));
          }`}));return r.position.y=.8537999999999999,r.renderOrder=4,r}touch(e){let t=e.at((this.mid.z-e.origin.z)/e.direction.z,new D),n=t.y-this.mid.y;Math.abs(t.x-this.mid.x)<1.1&&n>-.2&&n<1.6&&(this.wind.value=Math.max(-1.3,Math.min(1.3,this.wind.value+(t.x-this.last)*1.6))),this.last=t.x}update(e){this.wind.value*=Math.exp(-e*1.5)}},G=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,K={tall:2.62,stride:.7788*2.62,speed:1.5},di=class{time;group=new A;textures=[];heroes=[];man;walk=[-9,9];marks=[];tea;jobs=[];constructor(e,t){this.time=t,e.flames?.forEach((e,t)=>this.flame(e,t)),e.flames&&this.embers(e.flames),e.rain&&this.rain(),e.name===`karanlik`&&this.jobs.push(e=>this.crowd(e)),e.name===`makam`&&this.jobs.push(e=>this.walker(e)),e.cay&&this.group.add((this.tea=new ui(e.cay,e,t)).group),e.marks?.pasaport&&this.mark(e.marks.pasaport,ea),e.marks?.ilan&&this.mark(e.marks.ilan,ta)}async load(e){await Promise.all(this.jobs.map(t=>t(e)))}flame([e,n,r,a],o){let s=new i(new f(a*.8,a),new t({transparent:!0,depthWrite:!1,uniforms:{uTime:this.time,uSeed:{value:o*17.3}},vertexShader:G,fragmentShader:`
          varying vec2 vUv; uniform float uTime; uniform float uSeed; ${O}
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
          }`}));s.position.set(e,n+a*.42,r+.1),s.renderOrder=3,this.group.add(s)}embers(e){let n=new Float32Array(138),r=new Float32Array(46);for(let t=0;t<46;t++){let i=e[t%e.length];n.set([i[0],i[1]+.3,i[2]+.2],t*3),r[t]=Math.random()}let i=new E;i.setAttribute(`position`,new C(n,3)),i.setAttribute(`aSeed`,new C(r,1));let a=new p(i,new t({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:this.time},vertexShader:`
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
          }`,fragmentShader:`varying float vA; void main(){ gl_FragColor = vec4(vec3(1.5, .55, .14) * vA, 1.); }`}));a.frustumCulled=!1,a.renderOrder=4,this.group.add(a)}async crowd(e){let n=await new o().loadAsync(e(`projects/gloombound-kahramanlar.png`));n.colorSpace=``,n.magFilter=n.minFilter=m,n.generateMipmaps=!1,this.textures.push(n);let r=.0315;[[5,-.62,.32,-7.72,1],[2,.42,.32,-7.95,1],[3,1.3,.32,-7.62,1],[4,4.35,.32,-7.62,-1],[1,5.4,.32,-7.85,-1]].forEach(([e,a,o,s,c],l)=>{let u=new i(new f(56*r,57*r),new t({uniforms:{tMap:{value:n},uCell:{value:e},uDir:{value:c},uLight:{value:.86}},vertexShader:G,fragmentShader:`
            varying vec2 vUv; uniform sampler2D tMap; uniform float uCell; uniform float uDir; uniform float uLight;
            void main(){
              vec2 q = vec2(uDir > 0. ? vUv.x : 1. - vUv.x, vUv.y);
              vec4 c = texture2D(tMap, vec2((q.x + uCell) / 6., q.y));
              if(c.a < .5) discard;
              vec3 l = mix(c.rgb / 12.92, pow((c.rgb + .055) / 1.055, vec3(2.4)), step(.04045, c.rgb));
              gl_FragColor = vec4(l * vec3(uLight, uLight * .92, uLight * 1.02), 0.);
            }`})),d=o+24.5*r;u.position.set(a,d,s),this.heroes.push({mesh:u,hop:0,y:d,phase:l*.37}),this.group.add(u)})}async walker(e){let r=await new o().loadAsync(e(`projects/anteroom-yuruyen.webp`));r.colorSpace=``,r.minFilter=n,r.magFilter=_,r.anisotropy=8,this.textures.push(r);let a=new i(new f(K.tall*195/336,K.tall),new t({transparent:!0,depthWrite:!1,uniforms:{tMap:{value:r},uCell:{value:new u},uDir:{value:1},uGlow:{value:1}},vertexShader:G,fragmentShader:`
          varying vec2 vUv; uniform sampler2D tMap; uniform vec2 uCell; uniform float uDir; uniform float uGlow;
          void main(){
            vec2 q = clamp(vec2(uDir > 0. ? vUv.x : 1. - vUv.x, vUv.y), .004, .996);
            vec4 c = texture2D(tMap, vec2((uCell.x + q.x) / 10., 1. - (uCell.y + 1. - q.y) / 8.));
            if(c.a < .02) discard;
            vec3 l = mix(c.rgb / 12.92, pow((c.rgb + .055) / 1.055, vec3(2.4)), step(.04045, c.rgb));
            gl_FragColor = vec4(l * vec3(1.12, 1., .9) * uGlow, c.a);
          }`}));a.renderOrder=5;let s=new i(new f(K.tall*.86,.95),new t({transparent:!0,depthWrite:!1,vertexShader:G,fragmentShader:`varying vec2 vUv; void main(){ float a = smoothstep(1., 0., length(vUv * 2. - 1.)); gl_FragColor = vec4(.02, .008, .006, a * a * .85); }`}));s.rotation.x=-Math.PI/2,s.renderOrder=4,this.group.add(s,a),this.man={mesh:a,shade:s,x:0,dir:1,rest:0},this.wake()}wake(){this.man&&(Object.assign(this.man,{x:this.walk[0]+.7,dir:1,rest:0}),this.stroll(0))}stroll(e){let t=this.man;t.rest>0?t.rest-=e:(t.x+=t.dir*e*K.speed,(t.dir>0?t.x>this.walk[1]:t.x<this.walk[0])&&(t.dir*=-1,t.rest=2.4));let n=Math.floor((t.x*t.dir/K.stride%1+1)*80)%80,r=t.mesh.material.uniforms;r.uCell.value.set(n%10,Math.floor(n/10)),r.uDir.value=t.dir;let i=(e,n)=>Math.exp(-(((t.x-e)/n)**2));r.uGlow.value=1.05+i(-2.6,1.7)*.75+i(1.15,1.2)*.4,t.mesh.position.set(t.x,.2+K.tall*(.5-2/336),-7.3),t.shade.position.set(t.x-t.dir*.06,.235,-7.34)}touch(e){let t=!1,n=new D;this.tea?.touch(e);for(let r of this.heroes){let{x:i,y:a,z:o}=r.mesh.position,s=(o-e.origin.z)/e.direction.z;e.at(s,n),Math.abs(n.x-i)>.42||Math.abs(n.y-a)>.8||r.hop>0||(r.hop=1,t=!0)}return t}relabel(){this.marks.forEach(e=>e())}update(e,t){let n=.0315;this.tea?.update(e),this.man&&(t&&(this.man.x=-.3),this.stroll(t?0:e));for(let r of this.heroes){if(t)continue;r.hop=Math.max(0,r.hop-e*2.1);let i=Math.sin(r.hop*Math.PI)*.62,a=Math.sin((this.time.value+r.phase)*4.2)>.2?n:0;r.mesh.position.y=r.y+Math.round((i+a)/n)*n}}rain(){for(let[e,n,r]of[[-6.4,1,.3],[-3.2,.66,.2]]){let a=new i(new f(26,13),new t({transparent:!0,depthWrite:!1,uniforms:{uTime:this.time,uK:{value:n},uA:{value:r}},vertexShader:G,fragmentShader:`
            varying vec2 vUv; uniform float uTime; uniform float uK; uniform float uA; ${O}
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
            }`}));a.position.set(0,5,e),a.renderOrder=6,this.group.add(a)}}mark(e,r){let a=document.createElement(`canvas`);a.width=512,a.height=Math.round(512*e.h/e.w);let o=new k(a);o.colorSpace=``,o.magFilter=_,o.minFilter=n,o.anisotropy=8;let s=()=>{let e=a.getContext(`2d`);e.reset(),r(e,a.width,a.height),o.needsUpdate=!0};this.jobs.push(async()=>{s(),this.marks.push(s),this.textures.push(o)});let c=I(new i(new f(e.w,e.h),new t({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{tMap:{value:o}},vertexShader:G,fragmentShader:`varying vec2 vUv; uniform sampler2D tMap; void main(){ vec4 c = texture2D(tMap, vUv); gl_FragColor = vec4(pow(c.rgb, vec3(2.2)), c.a); }`})),e);c.renderOrder=1,this.group.add(c)}};function ea(e,t,n){e.strokeStyle=e.fillStyle=`#e2b567`,e.textAlign=`center`,e.lineWidth=5;let[r,i,a]=[t/2,n*.47,t*.24];e.beginPath(),e.arc(r,i,a,0,7);for(let t of[.36,.74])e.ellipse(r,i,a*t,a,0,0,7);for(let t of[-.5,0,.5]){let n=Math.sqrt(1-t*t)*a;e.moveTo(r-n,i+t*a),e.lineTo(r+n,i+t*a)}e.stroke(),e.font=`600 66px 'Barlow Condensed', sans-serif`,`letterSpacing`in e&&(e.letterSpacing=`9px`),e.fillText(at.pasaport,r+4,n*.2),e.strokeRect(r-40,n*.8,80,48),e.beginPath(),e.arc(r,n*.8+24,12,0,7),e.moveTo(r-40,n*.8+24),e.lineTo(r-12,n*.8+24),e.moveTo(r+12,n*.8+24),e.lineTo(r+40,n*.8+24),e.stroke()}function ta(e,t,n){e.fillStyle=`#d6c7a8`,e.fillRect(0,0,t,n),e.fillStyle=`#8f8064`,e.fillRect(48,52,t-96,26);for(let n=0;n<9;n++)e.fillRect(48,118+n*34,(t-96)*(n%4==3?.55:.94-n%3*.05),10);e.translate(t/2,n*.72),e.rotate(-.17),e.strokeStyle=e.fillStyle=`#17120f`,e.lineWidth=14,e.strokeRect(-190,-74,380,148),e.font=`400 96px 'Jersey 10', monospace`,e.textAlign=`center`,e.fillText(`BLACK STAMP`,0,32,350)}function q(e,t,n,r=t){let i=new Float32Array(t*r),a=new Float32Array(t*r),o=n*7919+13;for(let e=0;e<i.length;e++){let t=(o=o*16807%0x7fffffff)/0x7fffffff*Math.PI*2;i[e]=Math.cos(t),a[e]=Math.sin(t)}let s=new Float32Array(e*e),c=e=>e*e*e*(e*(e*6-15)+10);for(let n=0;n<e;n++){let o=(n+.5)/e*r,l=Math.floor(o),u=o-l,d=c(u),f=l%r*t,p=(l+1)%r*t;for(let r=0;r<e;r++){let o=(r+.5)/e*t,l=Math.floor(o),m=o-l,h=c(m),g=l%t,_=(l+1)%t,v=i[f+g]*m+a[f+g]*u,y=i[f+_]*(m-1)+a[f+_]*u,b=i[p+g]*m+a[p+g]*(u-1),x=i[p+_]*(m-1)+a[p+_]*(u-1),S=v+(y-v)*h;s[n*e+r]=(S+(b+(x-b)*h-S)*d)*1.45}}return s}function na(e,t,r,i){let o=new Uint8Array(t*t*4),s=t-1;for(let n=0;n<t;n++)for(let i=0;i<t;i++){let a=n*t+i,c=e[n*t+(i+1&s)]-e[n*t+(i-1&s)],l=e[(n+1&s)*t+i]-e[(n-1&s)*t+i];o[a*4]=Math.max(0,Math.min(255,127.5-c*r*127)),o[a*4+1]=Math.max(0,Math.min(255,127.5-l*r*127)),o[a*4+2]=Math.max(0,Math.min(255,127.5+e[a]*127)),o[a*4+3]=255}let c=new oe(o,t,t,a);return c.wrapS=c.wrapT=g,c.magFilter=_,c.minFilter=n,c.generateMipmaps=!0,c.anisotropy=i,c.needsUpdate=!0,c}function ra(e){let t=1024,n=1023,r=q(t,4,1),i=q(t,7,2),a=q(t,6,9),o=q(t,9,3,34),s=q(t,30,8,11),c=q(t,46,4),l=q(t,150,5),u=q(t,330,6),d=q(t,74,7),f=new Float32Array(t*t);for(let e=0;e<t;e++)for(let p=0;p<t;p++){let m=e*t+p,h=(e+a[m]*120&n)*t+(p+i[m]*120&n)|0,g=o[h]*(.5+r[m])+s[h]*(.5-r[m]),_=Math.max(0,d[h]-.52)*2.2;f[m]=r[m]*.3+i[m]*.14+g*.17+c[m]*.045+l[m]*.04+u[m]*.03-_*_*.5}return na(f,t,5.2,e)}function ia(e){let t=q(256,5,11),n=q(256,8,12),r=q(256,15,13),i=new Float32Array(65536);for(let e=0;e<i.length;e++)i[e]=t[e]*.6+n[e]*.3+r[e]*.06;return na(i,256,14,e)}function aa(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,512,512),t.fillStyle=t.strokeStyle=`#fff`,t.lineCap=`round`;let r=5,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff,a=(e,n,r,i)=>{t.save(),t.translate(e,n),t.rotate(r),t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(i*.45,-i*.17,i,0),t.quadraticCurveTo(i*.45,i*.17,0,0),t.fill(),t.restore()};for(let[e,n,r,o,s,c]of[[512,40,330,90,120,300],[512,130,400,210,300,420],[420,0,250,60,60,120]]){t.lineWidth=5,t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(r,o,s,c),t.stroke();for(let t=2;t<17;t++){let l=t/17,u=1-l,d=u*u*e+2*u*l*r+l*l*s,f=u*u*n+2*u*l*o+l*l*c,p=Math.atan2(2*u*(o-n)+2*l*(c-o),2*u*(r-e)+2*l*(s-r)),m=78*(1-l*.5)*(.8+i()*.4);a(d,f,p+.75+i()*.2,m),a(d,f,p-.75-i()*.2,m)}}let o=new k(e);return o.minFilter=n,o.generateMipmaps=!0,o}var oa={"62.5%":`extra-condensed`,"75%":`condensed`,"87.5%":`semi-condensed`},J=40,sa=class{node;texture;el=document.createElement(`canvas`);box={x:0,y:0,w:1,h:1};dpr=1;constructor(e){this.node=e,this.el.width=this.el.height=2,this.texture=new k(this.el),this.texture.colorSpace=``,this.texture.magFilter=_,this.texture.minFilter=n}draw(e){let t=this.node.getBoundingClientRect();if(!t.width)return;let n=[];this.node.querySelectorAll(`[data-t]`).forEach(e=>{let r=e.firstChild;if(!r?.textContent)return;let i=getComputedStyle(e);for(let e of r.textContent.matchAll(/\S+/g)){let a=document.createRange();a.setStart(r,e.index),a.setEnd(r,e.index+e[0].length);let o=a.getBoundingClientRect(),s=i.textTransform===`uppercase`?e[0].toLocaleUpperCase(document.documentElement.lang):e[0];n.push({text:s,x:o.left-t.left,y:o.top-t.top,h:o.height,style:i}),this.grow(n.length===1,o.left-t.left,o.top-t.top,o.width,o.height)}});let r=Math.ceil((this.box.w+80)*e),i=Math.ceil((this.box.h+80)*e);this.dpr=e,(this.el.width!==r||this.el.height!==i)&&(this.el.width=r,this.el.height=i,this.texture.dispose());let a=this.el.getContext(`2d`);a.fillStyle=`#000`,a.fillRect(0,0,r,i),a.fillStyle=`#fff`,a.textBaseline=`alphabetic`;for(let t of n){let n=t.style,r=parseFloat(n.fontSize);a.font=`${n.fontStyle} ${n.fontWeight} ${oa[n.fontStretch]??`normal`} ${r*e}px ${n.fontFamily}`,`letterSpacing`in a&&(a.letterSpacing=`${(parseFloat(n.letterSpacing)||0)*e}px`);let i=a.measureText(t.text),o=i.fontBoundingBoxAscent??r*e,s=i.fontBoundingBoxDescent??r*e*.25,c=(t.y-this.box.y+J+t.h/2)*e+(o-s)/2;a.fillText(t.text,(t.x-this.box.x+J)*e,c)}this.texture.needsUpdate=!0}grow(e,t,n,r,i){let a=this.box;if(e)Object.assign(a,{x:t,y:n,w:r,h:i});else{let e=Math.max(a.x+a.w,t+r),o=Math.max(a.y+a.h,n+i);a.x=Math.min(a.x,t),a.y=Math.min(a.y,n),a.w=e-a.x,a.h=o-a.y}}get right(){return this.node.getBoundingClientRect().left+this.box.x+this.box.w}rect(e,t){let n=this.node.getBoundingClientRect(),r=this.el.width/this.dpr,i=this.el.height/this.dpr,a=Math.round((n.left+this.box.x-J)*this.dpr)/this.dpr,o=Math.round((n.top+this.box.y-J)*this.dpr)/this.dpr;return[a/e,1-(o+i)/t,r/e,i/t]}},ca=`
uniform mat4 textureMatrix;
varying vec4 vProj;
varying vec3 vW;
varying vec4 vC;
void main(){
  vProj = textureMatrix * vec4(position, 1.);
  vec4 w = modelMatrix * vec4(position, 1.);
  vW = w.xyz;
  gl_Position = vC = projectionMatrix * viewMatrix * w;
}`,la=`
uniform sampler2D tDiffuse; uniform sampler2D tWaves; uniform sampler2D tRipple;
uniform vec3 uWater; uniform vec4 uArea; uniform float uRough;
uniform vec3 uCalm; uniform vec3 uCalmColor;
varying vec4 vProj; varying vec3 vW; varying vec4 vC;
${O}${T}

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
}`,ua=class{mesh;target;twin=new e;matrix=new v;constructor(e,r){this.target=new S(64,64,{type:M,minFilter:n,magFilter:_,generateMipmaps:!0,samples:r});let a=F.AREA,o=new t({vertexShader:ca,fragmentShader:la});o.uniforms={...e,tDiffuse:{value:this.target.texture},textureMatrix:{value:this.matrix},uArea:{value:new l(a.x,a.z,a.w,a.h)}},this.mesh=new i(new f(600,600),o),this.mesh.rotation.x=-Math.PI/2,this.mesh.updateMatrixWorld(),this.mesh.frustumCulled=!1}reflect(e,t,n){let{twin:r}=this,i=new D().setFromMatrixPosition(n.matrixWorld),a=new D(0,0,-1).transformDirection(n.matrixWorld),o=new D(0,1,0).transformDirection(n.matrixWorld);r.position.set(i.x,-i.y,i.z),r.up.set(o.x,-o.y,o.z),r.lookAt(i.x+a.x,-(i.y+a.y),i.z+a.z),r.projectionMatrix.copy(n.projectionMatrix),r.projectionMatrix.elements[8]*=-1,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.updateMatrixWorld(),this.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.matrix.multiply(r.projectionMatrix).multiply(r.matrixWorldInverse).multiply(this.mesh.matrixWorld),this.mesh.visible=!1,e.setRenderTarget(this.target),e.render(t,r),this.mesh.visible=!0}resize(e,t){this.target.setSize(Math.max(64,e|0),Math.max(64,t|0))}},{clamp:Y,lerp:X,smoothstep:Z}=rt,Q=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,$=(e,t)=>1-Math.exp(-e*t),da=.27;function eo(e){return[`giris`,...e.map((e,t)=>e.oda??ot[t%ot.length]),`piyano`,`sohbet`]}var to=class{opts;renderer;scene=new N;camera=new e(40,1,.1,900);stops;quad=new st;trail=new ut;ripples=new F;water;sky;bed;post;common;shared;aniso;tweens=[];target=0;p=0;active=-1;intro=1;introColor;open=0;openIndex=-1;hovered=-1;under=-1;drip=0;mouse=new u;mouseSoft=new u;ray=new c;floor=new se(new D(0,1,0),0);lastHit=new D(999,0,0);audio=0;last=0;raf=0;size={w:1,h:1};tall=!1;quality=1;slow=0;fast=0;calm=0;raises=0;reveal=0;wait=0;keys=[];keyAt=-1;constructor(e,n,a){this.opts=a,this.renderer=new de({canvas:e,antialias:!1,alpha:!1,stencil:!1,powerPreference:`high-performance`}),this.renderer.autoClear=!0,this.renderer.debug.checkShaderErrors=!1,this.aniso=Math.min(a.light?4:16,this.renderer.capabilities.getMaxAnisotropy()),this.common={plaster:ra(this.aniso),leaf:aa()},this.introColor=new w(a.intro),this.shared={uZenith:{value:new w},uMid:{value:new w},uHorizon:{value:new w},uSkyGain:{value:1},uNight:{value:0},uTime:{value:20},uWater:{value:new w},uRough:{value:.34},tWaves:{value:ia(this.aniso)},tRipple:this.ripples.out,uCalm:{value:new D},uCalmColor:{value:new w}},this.stops=eo(n).map(e=>{let t=it(e),n=new di(t,this.shared.uTime),r=new ii(t);r.group.add(n.group);let i=t.spot&&new cn(t.spot,this.shared.uTime,a.light);return i&&(r.extra=i.uniforms,r.group.add(i.group)),{room:t,lens:{s:1,x:0,y:0,calm:[0,0]},view:r,pictures:[],props:n,spot:i,loaded:!1}}),n.forEach((e,t)=>{let n=this.stops[t+1],{room:r}=n,i=e.sahne??[e.kapak];n.pictures=r.screens.map((o,s)=>e.pano?new V(t,o,e.pano.sayfalar,e.pano.baslik,this.shared.uTime,a.onFlap):new ar({files:i[s]??i[0],index:t,panel:o,portal:r.name===`karanlik`,open:r.name===`makam`,crisp:!!r.pixel,lit:n.spot?.uniforms},this.trail.out,this.shared.uTime)),n.pictures.forEach(e=>n.view.group.add(e.mesh))});let o=this.stops[this.stops.length-2];if(a.photos.length){let{group:e,pic:t}=or(a.photos,[.55,3.35,-10],o.view.sunDir,this.trail.out,this.shared.uTime);o.view.group.add(e),o.pictures=[t],o.photo=e,o.room.span=[-.5,-10,1.6,-10]}for(let e of this.stops){if(e.room.orb){let t={value:new w(e.room.sunCol).multiplyScalar(e.room.sunPow/Math.PI)};e.orb=new tn(e.room.orb,e.view.sunDir,t,this.shared.uTime,a.light?256:512),e.view.group.add(e.orb.mesh)}this.scene.add(e.view.group)}this.sky=new i(new y(600,48,32),new t({side:1,depthWrite:!1,uniforms:this.shared,vertexShader:`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; ${O}${T} void main(){ gl_FragColor = vec4(skyFull(normalize(vD)), 1.); }`})),this.sky.frustumCulled=!1,this.sky.renderOrder=-1,this.scene.add(this.sky),this.water=new ua(this.shared,a.light?2:4),this.scene.add(this.water.mesh),this.bed=new i(new f(600,600),new r),this.bed.rotation.x=-Math.PI/2,this.bed.visible=!1,this.scene.add(this.bed),this.post=new lr(4,this.shared.uTime,this.trail.out),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.stop(),a.onLost()}),this.buildKeys()}get stationCount(){return this.stops.length}setTitles(e){e.forEach((e,t)=>{e&&this.stops[t]&&(this.stops[t].title=new sa(e))}),this.drawTitles(),this.compose()}relabel(e){this.stops.forEach((t,n)=>{t.props.relabel();let r=e[n-1]?.pano;r&&t.pictures.forEach(e=>e instanceof V&&e.relabel(r.sayfalar,r.baslik))}),this.drawTitles(),this.compose()}seat(){let t=this.stops.find(e=>e.room.disk),n=t?.title?.node.closest(`.copy`);if(!t||!n)return;let{w:r,h:i}=this.size,{room:a,lens:o}=t,s=new e(this.lensFov(a),r/i,.1,900);s.position.fromArray(this.tall?a.camP:a.cam),s.lookAt(...this.tall?a.aimP:a.aim),s.updateMatrixWorld();let[c,l,u]=a.disk,d=new D(c,l,-10).project(s),f=(new D(c+u,l,-10).project(s).x-d.x)*r/2,p=this.tall?Math.min(r*.46,i*.3):Math.min(i*.355,r*.3),m=i*(this.tall?.42:.44);o.s=p/f,o.x=-o.s*d.x,o.y=1-2*m/i-o.s*d.y,n.style.setProperty(`--cap`,`${(p*2).toFixed(1)}px`),n.style.setProperty(`--orta`,`${m.toFixed(1)}px`)}drawTitles(){this.seat();let e=this.dpr();this.stops.forEach(t=>t.title?.draw(e))}prepare(e){this.renderer.setRenderTarget(this.post.scene);let t=this.renderer.compileAsync(e,this.camera,this.scene);return this.renderer.setRenderTarget(null),t}async loadStop(e){let t=this.stops[e];await Promise.all([t.view.load(this.opts.resolve,this.shared,this.common,this.aniso,this.opts.light),t.props.load(this.opts.resolve),...t.pictures.map(e=>e.load(this.opts.resolve,this.aniso))]);for(let e of[...t.view.textures,...t.props.textures,...t.pictures.flatMap(e=>e.textures)])this.renderer.initTexture(e),this.active>=0&&!document.hidden&&await new Promise(requestAnimationFrame);if(t.spot&&t.view.geometry&&t.spot.bake(this.renderer,t.view.geometry),t.view.group.visible=!1,await this.prepare(t.view.group),t.view.group.visible=e===this.active,t.orb){let n=this.active;this.setRoom(e),this.water.mesh.visible=!1,this.bed.visible=!0,this.bed.material.color.set(t.room.water).multiplyScalar(.8),t.orb.capture(this.renderer,this.scene),this.water.mesh.visible=!0,this.bed.visible=!1,this.setRoom(n<0?e:n)}t.loaded=!0}async load(e,t){await this.prepare(this.scene),t(.4),await this.loadStop(e),t(1);let n=this.stops.map((e,t)=>t).filter(t=>t!==e);n.sort((t,n)=>Math.abs(t-e)-Math.abs(n-e)),(async()=>{for(let e of n)await this.loadStop(e).catch(t=>console.error(`Oda yüklenemedi: ${this.stops[e].room.name}`,t))})()}resize(e,t){this.size={w:e,h:t};let n=e/t;this.tall=n<=1,this.camera.aspect=n,this.trail.resize(n),this.applySize(),this.drawTitles(),this.compose()}lensFov(e){if(this.tall)return e.fovP;let t=this.camera.aspect;return t>1.9?e.fov*Math.max(.8,(1.9/t)**.45):e.fov}compose(){let{w:t,h:n}=this.size,r=new e(40,t/n,.1,900),i=new D,a=(e,a,o)=>(i.set(e,a,o).project(r),[(i.x+1)/2*t,(1-i.y)/2*n]),o=t<=640,s=Y(t*.026,20,40),c=o?0:38;for(let e of this.stops){let{room:l,lens:u,title:d}=e,f=d?.node.closest(`.copy`);if(!d||!f||l.disk)continue;r.fov=this.lensFov(l),r.updateProjectionMatrix(),r.position.fromArray(this.tall?l.camP:l.cam),r.lookAt(i.fromArray(this.tall?l.aimP:l.aim)),r.updateMatrixWorld();let p=f.getBoundingClientRect();u.calm=[0,0];let m=(e,r,i,o)=>{let[s,c]=a(e,0,-10);u.s=r/(a(e+1,0,-10)[0]-s),u.x=2*(i-t/2-u.s*(s-t/2))/t,u.y=-2*(o-n/2-u.s*(c-n/2))/n},h=(e,r,i)=>{let[o,s]=a(e,r,i);return[t/2+u.s*(o-t/2)+u.x*t/2,n/2+u.s*(s-n/2)-u.y*n/2]};if(!this.tall){if(u.s=1,u.x=u.y=0,!l.span||l.name===`giris`)continue;let[e,r,i,o]=l.span,m=p.left<t/2,h=Math.max(d.right,f.querySelector(`.body`)?.getBoundingClientRect().right??0),g=m?h+26:s,_=m?t-s-c-8:p.left-26,v=a(e,0,r)[0],y=a(i,0,o)[0],b=Y((_-g)/(y-v),.55,1),x=e=>b*(e-t/2)+t/2,S=x(v)<g?g-x(v):x(y)>_?_-x(y):0,[,ee]=a(0,0,-10);u.s=b,u.x=2*S/t,u.y=-2*(1-b)*(ee-n/2)/n;continue}let g;if(l.screens){let{at:e,w:n,h:r}=l.screens[0],[i,a]=e,u=Math.max(n,l.genis??4.2),d=Math.min((o?.9:.56)*t/u,(p.top-62)/(a+r/2+.9)),f=u/2*d;g=p.top-.6*d,m(i,d,o?t/2:i>0?t-s-c-f:s+f,g)}else if(l.keys){g=p.bottom+24;let t=Math.max(o?78:86,(g-44)/6.8),n=e.photo,r=()=>o?m(-3,t,0,g):m(n?1.62:-3.25,t,p.left-28,g);r();let i=Math.min(...l.keys.map(e=>h(e.x,e.y+e.h,e.z)[1]));if(g+=Math.max(0,p.bottom+16-i),r(),n&&o){let e=e=>{let n=(g-e)/t;for(let r=0;r<4;r++)n+=(h(-2,n,-10)[1]-e)/t;return n},[r,i]=[e(p.top-20),e(68)],a=(i-r)/2.85,o=(r+i)/2,[c,l]=[h(-3,o,-10)[0],h(-2,o,-10)[0]];n.scale.setScalar(a),n.position.set(-3+(s-c)/(l-c)+1.03*a,o,-10)}else n?.scale.setScalar(1),n?.position.set(.55,3.35,-10)}else g=n*.79,m(l.orb[0],(g-n*.07)/7.5,t*(o?.8:.76),g);!l.keys&&l.name!==`giris`&&(u.calm=[1-2*(p.top-40)/n,1-2*(p.top+30)/n])}this.photoY(),this.strolls(),this.active>=0&&this.setRoom(this.active)}strolls(){let t=this.stops.find(e=>e.room.name===`makam`);if(!t)return;let{room:n,lens:r}=t,i=new e(this.lensFov(n),this.camera.aspect,.1,900);i.position.fromArray(this.tall?n.camP:n.cam),i.lookAt(...this.tall?n.aimP:n.aim),i.updateMatrixWorld();let a=e=>new D(e,.2,-7.3).project(i).x*r.s+r.x,o=a(0),s=a(1)-o;t.props.walk=[(-1-o)/s-1,(1-o)/s+1]}photoY(){if(!this.tall)for(let e of this.stops)e.photo?.scale.setScalar(1),e.photo?.position.set(.55,3.35,-10)}dpr(){return Math.min(window.devicePixelRatio||1,this.opts.light?2.5:2)}applySize(){let{w:e,h:t}=this.size,n=this.dpr(),r=Math.max(2,Math.round(e*n)),i=Math.max(2,Math.round(t*n));this.renderer.setSize(r,i,!1);let a=this.opts.light?Math.min(1,1.75/n):n<1.5?1.5/n:1,o=Math.sqrt((this.opts.light?22e5:64e5)/(r*i)),s=Math.min(a,o)*this.quality;this.post.resize(r,i,s);let c=s*(this.opts.light?.6:.75);this.water.resize(r*c,i*c)}start(){if(this.raf)return;this.last=performance.now();let e=t=>{this.raf=requestAnimationFrame(e);let n=t-this.last;this.last=t,this.frame(Math.min(n/1e3,.1)),this.adapt(n)};this.raf=requestAnimationFrame(e)}stop(){cancelAnimationFrame(this.raf),this.raf=0}adapt(e){e>250||document.hidden||(e>30?this.slow++:this.fast++,this.slow+this.fast<90||(this.slow>50&&this.quality>.45?(this.quality=Math.max(.45,this.quality*.8),this.calm=0,this.applySize()):this.slow<4&&this.quality<1&&++this.calm>=4&&this.raises<2&&(this.quality=Math.min(1,this.quality/.8),this.calm=0,this.raises++,this.applySize()),this.slow=this.fast=0))}setProgress(e){this.target=Y(e,0,this.stationCount-1)}jump(e){this.target=this.p=Y(e,0,this.stationCount-1)}setAudio(e){this.audio=e}pointer(e,t){if(this.mouse.set(e,t),this.opts.reduced||this.openIndex>=0||this.intro>.6)return;this.trail.move(e,t),this.ray.setFromCamera(this.mouse,this.camera);let n=this.ray.ray.intersectPlane(this.floor,new D);if(n&&n.z>F.AREA.z&&n.distanceTo(this.camera.position)<16){let e=n.distanceTo(this.lastHit);e>.12&&(e<5&&this.ripples.drop(n.x,n.z,.34,-Math.min(.055,.018+e*.03)),this.lastHit.copy(n))}else this.lastHit.set(999,0,0);this.pressKey();let r=this.stops[this.active];r?.spot?.follow(this.ray.ray),r?.loaded&&r.props.touch(this.ray.ray)&&this.opts.onHop()}leave(){this.mouse.set(0,0),this.trail.leave(),this.keyAt=-1}splash(e,t){if(this.opts.reduced)return;this.ray.setFromCamera(new u(e,t),this.camera);let n=this.ray.ray.intersectPlane(this.floor,new D);n&&n.distanceTo(this.camera.position)<20&&this.ripples.drop(n.x,n.z,.42,-.3)}pick(e,t){let n=this.stops[this.active];if(!n?.pictures.length||n.pictures[0].index<0||!n.loaded||Math.abs(this.p-this.active)>.32)return-1;this.ray.setFromCamera(new u(e,t),this.camera);let r=this.ray.intersectObjects(n.pictures.map(e=>e.mesh),!1)[0];if(this.under=n.pictures.findIndex(e=>e.mesh===r?.object),!r?.uv)return-1;let i=n.pictures[this.under];return i.mesh.material.uniforms.uPoint.value.copy(r.uv),i instanceof V&&i.stir(r.uv.x,r.uv.y),i.index}hover(e){this.hovered=e,e<0&&(this.under=-1)}buildKeys(){let e=this.stops.findIndex(e=>e.room.keys),t=this.stops[e]?.room;if(!t?.keys)return;let n=[0,2,4,5,7,9,11],r=-1;for(let e of t.keys){e.black||r++;let t=48+Math.floor(r/7)*12+n[r%7]+ +!!e.black,i=new tt(new D(e.x-e.w/2,e.y-e.h,e.z-e.d/2),new D(e.x+e.w/2,e.y,e.z+e.d/2));this.keys.push({key:e,box:i,midi:t,press:0,hold:!1})}}onPiano(){let e=this.stops[this.active];return!!e?.room.keys&&e.loaded&&Math.abs(this.p-this.active)<da}pressKey(){if(!this.onPiano()){this.keyAt=-1;return}let e=-1,t=1/0,n=new D;if(this.keys.forEach((r,i)=>{if(!this.ray.ray.intersectBox(r.box,n))return;let a=n.distanceTo(this.ray.ray.origin);a<t&&(t=a,e=i)}),e===this.keyAt||(this.keyAt=e,e<0))return;let{key:r,midi:i}=this.keys[e];this.opts.onKey(i),this.ripples.drop(r.x,r.z+r.d/2+.25,.32,-.16)}enter(){return this.tween(`intro`,this.opts.reduced?500:3e3,e=>{this.intro=1-e})}skipIntro(){this.intro=0}pageColor(e){return new w(this.stops[e+1].room.page)}async openProject(e,t=!1){this.openIndex=e,this.post.final.uniforms.uPageColor.value.copy(this.pageColor(e));let n=this.open;t?(this.jump(e+1),this.setOpen(1)):await this.tween(`open`,this.opts.reduced?420:1750,e=>this.setOpen(X(n,1,e)))}async closeProject(){let e=this.open;await this.tween(`open`,this.opts.reduced?420:1500,t=>this.setOpen(X(e,0,t))),this.openIndex=-1}async switchProject(e){let t=this.post.final.uniforms.uPageColor.value,n=t.clone(),r=this.pageColor(e);await this.tween(`swap`,this.opts.reduced?300:700,e=>t.lerpColors(n,r,Q(e))),this.openIndex=e,this.jump(e+1)}setOpen(e){this.open=e,this.post.final.uniforms.uPage.value=this.opts.reduced?e:Q(Y((e-.42)/.58,0,1))}tween(e,t,n){return this.tweens=this.tweens.filter(t=>t.key!==e||(t.done(),!1)),new Promise(r=>this.tweens.push({key:e,t:0,dur:t,fn:n,done:r}))}setRoom(e){let{shared:t}=this,n=this.stops[e];this.stops.forEach((t,n)=>{t.view.group.visible=n===e}),e!==this.active&&(this.stops[this.active]?.pictures.forEach(e=>e.rest()),n.pictures.forEach(e=>e.wake()),n.props.wake(),this.post.setPixel(n.room.pixel),this.reveal=0,this.keyAt=-1),this.active=e;let r=n.room;t.uZenith.value.set(r.zenith),t.uMid.value.set(r.mid),t.uHorizon.value.set(r.horizon),t.uSkyGain.value=r.sky,t.uNight.value=r.night??0,t.uWater.value.set(r.water),t.uCalmColor.value.set(r.dive),t.uCalm.value.set(n.lens.calm[0],n.lens.calm[1],+!!n.lens.calm[0]);let i=this.post.final.uniforms;i.uInk.value.set(r.ink),i.uTop.value=r.top??(r.tone===`dark`?.35:-.5),i.tText.value=n.title?.texture??null,i.uTextOn.value=n.title&&!this.opts.reduced?1:0}diveColor(e,t){let n=Math.round(e),r=e-n,i=Y(n+Math.sign(r),0,this.stationCount-1);return t.set(this.stops[n].room.dive).lerp(new w(this.stops[i].room.dive),Math.abs(r)),this.intro>0&&t.lerp(this.introColor,Z(this.intro,.25,.9)),t}frame(e){let{opts:t,camera:n,shared:r}=this,i=this.post.final.uniforms;t.reduced||(r.uTime.value+=e);for(let t of[...this.tweens])t.t=Math.min(1,t.t+e*1e3/t.dur),t.fn(t.t),t.t>=1&&(this.tweens=this.tweens.filter(e=>e!==t),t.done());t.reduced?this.p=Math.round(this.target):this.p+=(this.target-this.p)*$(e,5),Math.abs(this.target-this.p)<4e-4&&(this.p=this.target);let a=this.p,o=Y(Math.round(a),0,this.stationCount-1);o!==this.active&&(t.reduced&&this.active>=0&&this.tween(`fade`,420,e=>i.uFade.value=1-e),this.setRoom(o));let s=this.stops[o],c=s.room;if(t.onFrame(a,c.tone,c.ink),t.reduced||(i.uSeed.value=(i.uSeed.value+13.7)%311),i.uPage.value>=1){this.post.render(this.renderer,this.quad);return}let l=a-o,u=Math.abs(l),d=t.reduced?0:Z(u,da,.49);this.wait+=(+!s.loaded-this.wait)*(s.loaded?$(e,3.5):1),d=Math.max(d,Z(this.wait,0,1),t.reduced?0:1-Q(Y((1-this.intro)*1.12,0,1))),t.reduced&&this.intro>0&&(i.uFade.value=this.intro),i.uDive.value=d,this.diveColor(a,i.uDiveColor.value),this.mouseSoft.lerp(this.mouse,$(e,2.6)),t.reduced||(this.trail.step(this.renderer,this.quad,e),this.ripples.step(this.renderer,this.quad,e));let f=s.loaded&&d<.35&&this.open<.05&&this.intro<.6;this.reveal=t.reduced?1:Y(this.reveal+(f?e/1.8:-e/.45),0,1),i.uReveal.value=this.reveal,s.title&&i.uTextOn.value&&(i.uText.value.fromArray(s.title.rect(this.size.w,this.size.h)),i.uLod.value=Math.max(0,Math.log2(s.title.dpr*1.35))),d>=1||(this.place(s,l,d),s.orb?.update(r.uTime.value,this.audio,t.reduced),s.props.update(e,t.reduced),s.spot?.update(e,r.uTime.value,t.reduced),s.pictures.forEach((n,r)=>{let i=n.mesh.material.uniforms,a=+(n.index>=0&&this.hovered===n.index&&r===Math.max(0,this.under)&&this.openIndex<0&&!t.reduced);i.uHover.value+=(a-i.uHover.value)*$(e,5),i.uOpen.value=this.openIndex>=0&&this.openIndex===n.index&&r===0&&!t.reduced?Z(Q(this.open),.1,.7):0,n.update(e,t.reduced||this.openIndex>=0)}),c.rain&&!t.reduced&&(this.drip-=e)<0&&(this.drip=.05+Math.random()*.11,this.ripples.drop(-9+Math.random()*18,-6.9+Math.random()*8,.16,-.05-Math.random()*.05)),c.keys&&this.keys.forEach((t,n)=>{let r=+(n===this.keyAt);t.press+=(r-t.press)*$(e,r?22:7),s.view.drop[t.key.mat]=t.press*(t.key.black?.1:.13)}),this.water.reflect(this.renderer,this.scene,n),this.renderer.setRenderTarget(this.post.scene),this.renderer.render(this.scene,n)),this.post.render(this.renderer,this.quad)}place({room:e,lens:t},n,r){let{opts:i,camera:a,tall:o}=this,s=new D().fromArray(o?e.camP:e.cam),c=new D().fromArray(o?e.aimP:e.aim),l=this.lensFov(e),u=0;if(!i.reduced){let e=1-this.open,t=this.shared.uTime.value;s.z-=n*3.4,s.x+=n*.7,s.y=X(s.y,.5,r*.75),s.x+=(this.mouseSoft.x*.62+Math.sin(t*.21)*.05)*e,s.y+=(this.mouseSoft.y*.22+Math.sin(t*.33)*.03)*e,c.x+=this.mouseSoft.x*1.05*e,c.y+=this.mouseSoft.y*.42*e;let i=this.intro*this.intro;s.z+=i*5,s.y+=i*.8}if(this.openIndex>=0&&this.open>0&&!i.reduced&&e.screens){let e=u=Q(Y(this.open/.86,0,1)),{mesh:t,panel:n}=this.stops[this.active].pictures[0],r=t.getWorldPosition(new D),i=new D(0,0,1).applyQuaternion(t.quaternion),o=Math.tan(l*Math.PI/360),d=Math.min(n.h/2.34/o,n.w/2.58/(o*a.aspect));s.lerp(r.clone().addScaledVector(i,d*.92),e),c.lerp(r,Math.min(1,e*1.4))}a.fov=l,a.updateProjectionMatrix();let d=X(t.s,1,u),f=a.projectionMatrix.elements;f[0]*=d,f[5]*=d,f[8]=-X(t.x,0,u),f[9]=-X(t.y,0,u),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),s.y=Math.max(.3,s.y),a.position.copy(s),a.lookAt(c),a.updateMatrixWorld()}};function no(){try{return!!document.createElement(`canvas`).getContext(`webgl2`)}catch{return!1}}export{to as World,no as hasWebGL};