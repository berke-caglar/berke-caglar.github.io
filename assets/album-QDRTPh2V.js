import{G as e,K as t,O as n,R as r,S as i,T as a,U as o,Y as s,j as c,o as l,q as u,r as d,u as f,x as p,z as m}from"./glsl-Cr-zMYtP.js";var h=1.16,g=.36,_={w:800,h:980,side:46,top:48,pad:84},v={hole:.1,cover:.98,globe:.6,name:1.02,name2:1.6,zoom:2.75,free:3.15,items:2.95},y={bare:.3,end:1.05},b={hand:7.5,glide:3.6},x=(e,t,n)=>Math.min(n,Math.max(t,e)),S=(e,t,n)=>{let r=x((e-t)/(n-t),0,1);return r*r*(3-2*r)},C=e=>e<.5?8*e**4:1-(-2*e+2)**4/2,w=(e,t)=>1-Math.exp(-e*t),T=(e,t,n)=>e+(t-e)*n,E=(e,t,n)=>e<t?0:Math.max(0,1-(e-t)/n),D=`vec3(.020, .019, .023)`,O=`varying vec2 vUv; varying vec2 vS; uniform float uAspect; void main(){ vUv = uv; vS = position.xy * vec2(uAspect, 1.); gl_Position = vec4(position.xy, 0., 1.); }`,k=`
  varying vec2 vUv; varying vec2 vS;
  uniform float uPx, uTime, uGr, uGa;
  uniform vec2 uGc, uPan;
  uniform vec3 uSpin;
  ${d}
  const float TAU = 6.2831853;
  const float MER = 26., PAR = 14.;
  vec3 turn(vec3 n){
    float c = cos(uSpin.z), s = sin(uSpin.z);
    n.xy = mat2(c, -s, s, c) * n.xy;
    c = cos(uSpin.y); s = sin(uSpin.y);
    n.yz = mat2(c, -s, s, c) * n.yz;
    c = cos(uSpin.x); s = sin(uSpin.x);
    n.xz = mat2(c, -s, s, c) * n.xz;
    return n;
  }
  float hair(float a, float w){
    return clamp(1.15 - abs(fract(a - .5) - .5) / w, 0., 1.) * clamp(.42 / w, 0., 1.);
  }
  // x: çizgi, y: ışık, z: ışığın rengi
  vec3 net(vec3 n){
    n = turn(n);
    float lat = asin(clamp(n.y, -1., 1.)) / 3.14159265 * PAR;
    float a = atan(n.x, n.z) / TAU * MER, b = atan(-n.x, -n.z) / TAU * MER;
    float wa = min(length(vec2(dFdx(a), dFdy(a))), length(vec2(dFdx(b), dFdy(b))));
    float wl = length(vec2(dFdx(lat), dFdy(lat)));
    float cs = sqrt(max(1. - n.y * n.y, 0.));
    // Kutuplarda boylamlar birbirine girmesin
    float line = max(hair(a, wa) * smoothstep(.12, .3, cs), hair(lat, wl));
    vec2 id = floor(vec2(a, lat) + .5);
    vec2 d = (vec2(a, lat) - id) * vec2(TAU / MER * cs, 3.14159265 / PAR);
    float h = hash21(id * 1.7 + 11.3);
    float lit = step(.8, h) * step(.3, cs) * (.5 + .5 * sin(uTime * (.6 + h * 1.6) + h * 70.));
    float dot_ = exp(-dot(d, d) * 5200.) + .22 * exp(-dot(d, d) * 420.);
    return vec3(line, dot_ * lit, fract(h * 37.));
  }
  void main(){
    float smoke = fbm(vS * vec2(.8, 1.3) + uPan * .3 + vec2(uTime * .012, 4.7));
    vec3 col = ${D} + vec3(.022, .019, .032) * smoothstep(.46, .9, smoke);
    vec2 q = (vS - uGc) / max(uGr, .001);
    float r2 = dot(q, q), r = sqrt(r2);
    vec2 e = q * min(1., .9995 / max(r, .0001));
    float z = sqrt(1. - dot(e, e));
    vec3 near = net(vec3(e, z)), far = net(vec3(e, -z));
    float in_ = 1. - smoothstep(1. - uPx / max(uGr, .001), 1., r);
    // Kürenin içi hafif aydınlık, bir kenarında ılık bir ışık var
    vec3 ball = vec3(.018, .016, .024) * (.4 + r2);
    float rim = pow(clamp(r, 0., 1.), 9.);
    float side = dot(normalize(q + 1e-4), normalize(vec2(-.62, .78)));
    ball += mix(vec3(.10, .08, .19), vec3(.52, .30, .22), smoothstep(-.4, 1., side)) * rim * (.1 + .34 * smoothstep(-.1, 1., side));
    vec3 ink = mix(vec3(.40, .39, .46), vec3(.66, .52, .46), smoothstep(-.2, 1., side) * r2);
    ball += ink * (near.x * .72 + far.x * .24);
    vec3 lamp = mix(vec3(1., .74, .56), vec3(.76, .68, 1.), step(.5, near.z));
    ball += lamp * near.y * 1.1 + mix(vec3(1., .74, .56), vec3(.76, .68, 1.), step(.5, far.z)) * far.y * .3;
    float ring = 1. - smoothstep(.5, 1.7, abs(r - 1.) * uGr / uPx);
    col += (ball * in_ + ink * ring * .55) * uGa;
    // Dışına taşan ışık
    col += mix(vec3(.05, .04, .10), vec3(.18, .09, .07), smoothstep(-.4, 1., side)) * exp(-max(r - 1., 0.) * uGr * 7.) * step(1., r) * .55 * uGa;
    // Alfa, karelerin nerede olduğunu taşır: zemin 0, kareler 1
    gl_FragColor = vec4(col, 0.);
  }`,A=`
  uniform float uR, uK, uAspect, uRot, uScale;
  uniform vec2 uC, uSize, uVel;
  varying vec2 vUv; varying float vTh;
  void main(){
    vec2 l = position.xy * uSize * uScale;
    float c = cos(uRot), s = sin(uRot);
    vec2 q = uC + vec2(l.x * c - l.y * s, l.x * s + l.y * c);
    // Hızlanınca kâğıt gibi gerisinde kalır
    q -= uVel * dot(l, l) * .5;
    float n = length(q);
    vTh = n / uK;
    vec2 p = n < 1e-4 ? q * uR / uK : q / n * uR * sin(min(vTh, 1.5708));
    vUv = uv;
    gl_Position = vec4(p.x / uAspect, p.y, 0., 1.);
  }`,j=`
  uniform sampler2D uMap;
  uniform float uAlpha, uDim, uSeed, uText, uHot;
  varying vec2 vUv; varying float vTh;
  float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  void main(){
    if (vTh > 1.5) discard;
    // Üstüne gelince görüntü bir an kayar
    float row = floor(vUv.y * 22.);
    float slip = (hash(vec2(row, floor(uSeed * 5.))) - .5) * step(.62, hash(vec2(row * 3.1, floor(uSeed * 5.) + 7.))) * uHot;
    vec2 uv = vUv + vec2(slip * .11, 0.);
    vec4 t = texture2D(uMap, uv, -.6);
    float sp = .004 * uHot + abs(slip) * .05;
    if (sp > .0005) { t.r = texture2D(uMap, uv + vec2(sp, 0.), -.6).r; t.b = texture2D(uMap, uv - vec2(sp, 0.), -.6).b; }
    vec2 e = min(vUv, 1. - vUv) / max(fwidth(vUv), 1e-5);
    float edge = mix(clamp(min(e.x, e.y), 0., 1.), 1., uText);
    // Uzaktakiler ve odak dışında kalanlar karanlığa karışır
    float haze = max(smoothstep(.62, 1.4, vTh) * .72, 1. - uDim);
    vec3 c = mix(t.rgb, ${D}, haze * (1. - uText));
    gl_FragColor = vec4(c, t.a * edge * uAlpha * (1. - haze * uText * .85));
  }`,M=`
  varying vec2 vUv; varying vec2 vS;
  uniform sampler2D tScene, tPrev; uniform float uKeep, uWhole; uniform vec2 uStep;
  float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  void main(){
    // Yol boyunca toplanır ki hızlıyken tek tek kopyalar değil, sürekli bir iz kalsın
    vec3 s = vec3(0.);
    float j = hash(gl_FragCoord.xy);
    for (int i = 0; i < 12; i++) {
      vec4 t = texture2D(tScene, vUv + uStep * (float(i) + j) / 12.);
      s += t.rgb * max(t.a, uWhole);
    }
    s /= 12.;
    vec3 p = max(texture2D(tPrev, vUv).rgb * mix(vec3(.93, .87, 1.), vec3(1.), .35) * uKeep - .003, 0.);
    gl_FragColor = vec4(max(s, p), 1.);
  }`,N=`
  varying vec2 vUv; varying vec2 vS;
  uniform sampler2D tScene, tTrail, tName;
  uniform float uAspect, uPx, uTime, uSeed, uHole, uFull, uGlitch, uTrail, uSplit;
  uniform vec2 uFrom, uWord;
  uniform vec4 uName;
  uniform vec2 uNameFx;
  ${d}
  float word(vec2 t){
    vec2 a = step(vec2(0.), t) * step(t, vec2(1.));
    float in_ = a.x * a.y;
    // İkinci söz ilkinin arkasından çıkar
    vec2 k = t - vec2((uWord.y - 1.) * .26, 0.);
    float second = texture2D(tName, clamp(k, 0., 1.)).g * step(0., k.x) * step(k.x, 1.) * smoothstep(.0, .5, uWord.y);
    return max(texture2D(tName, clamp(t, 0., 1.)).r * uWord.x, second) * in_;
  }
  void main(){
    float step_ = floor(uSeed * 7.);
    // Kopan şeritler: bazı satır kümeleri yana kayar
    float row = floor(vUv.y * 34.), thick = floor(vUv.y * 9.);
    float tear = (hash21(vec2(row, step_)) - .5) * step(.7, hash21(vec2(row + 40., step_ * 1.3))) + (hash21(vec2(thick, step_ + 3.)) - .5) * step(.8, hash21(vec2(thick + 9., step_)));
    float shift = tear * .16 * uGlitch;
    vec2 uv = vec2(vUv.x + shift, vUv.y);

    // Renkler kenarlarda ve hız arttıkça ayrılır
    vec2 c = vUv - .5;
    float sp = uSplit + dot(c, c) * .0016 + uGlitch * .009 + abs(shift) * .14;
    vec3 col = vec3(texture2D(tScene, uv + vec2(sp, 0.)).r, texture2D(tScene, uv).g, texture2D(tScene, uv - vec2(sp, 0.)).b);
    // İz karelerin arkasında kalır, üstlerini örtmez
    if (uTrail > .004) col = max(col, texture2D(tTrail, uv).rgb * uTrail * (1. - .92 * texture2D(tScene, uv).a));

    if (uWord.x + uWord.y > .004) {
      vec2 t = (vS - uName.xy) / uName.zw;
      if (t.y > -.1 && t.y < 1.1) {
        float line = floor(t.y * 46.);
        // Yazının içinden geçen bozuk bant
        float at = fract(uTime * .41) * 1.5 - .25;
        float band = exp(-pow((t.y - at) * 7., 2.));
        float jag = (hash21(vec2(line, step_ * 1.7)) - .5);
        t.x += jag * band * .05 + jag * uNameFx.x * .2 * step(.45, hash21(vec2(line, step_)));
        // Çıkarken şeritler halinde yana çekilir
        float pull = uNameFx.y * (.4 + 1.6 * hash21(vec2(line, 3.)));
        t.x = (t.x - .4) / (1. + pull * 1.9) + .4;
        float s2 = .0032 + band * .006 + uNameFx.x * .008 + uNameFx.y * .006;
        vec3 w = vec3(word(t + vec2(s2, 0.)), word(t), word(t - vec2(s2, 0.)));
        col = mix(col, vec3(.965, .945, .91), w * (1. - uNameFx.y) );
      }
    }
    col += (hash21(gl_FragCoord.xy + uSeed * 57.) - .5) * .022;
    // Çok hafif tarama çizgisi
    col *= 1. - .035 * step(.5, fract(gl_FragCoord.y * uPx * 200.));

    if (uHole >= 1.) { gl_FragColor = vec4(col, 1.); return; }
    // Yırtık: kenarı düzensiz, bozulan şeritlerde birden sıçrar
    vec2 p = vS - uFrom + vec2(tear * .22, 0.);
    float rr = uHole * uFull;
    float n = (fbm(p * 1.5 + 3.1 + uTime * .25) - .47) * 1.1 * (.12 + rr * .62) + (fbm(p * 5.5 - uTime * .5) - .47) * .24 * min(1., rr * 2.4);
    float d = length(p * vec2(.82, 1.)) - rr + n;
    float a = smoothstep(.012, -.012, d) * step(.0005, uHole);
    // Kenarı kor gibi: beyazdan şeftaliye, sonra eflatuna
    float g = max(d, 0.);
    float warm = exp(-g * 26.), wide = exp(-g * 8.5);
    vec3 glow = vec3(1., .97, .93) * warm + vec3(1., .66, .52) * wide * .62 + vec3(.62, .48, 1.) * exp(-g * 4.) * .26;
    float ga = clamp(warm + wide * .6 + exp(-g * 4.) * .16, 0., 1.) * smoothstep(0., .05, uHole) * (1. - a);
    // Karanlığın iç kenarına da ışık sızar
    col += vec3(1., .72, .6) * exp(min(d, 0.) * 22.) * .5 * a;
    gl_FragColor = vec4(col * a + glow * ga, a + ga * (1. - a));
  }`;function P(e,t){let n=new f(e);return n.colorSpace=``,n.minFilter=i,n.magFilter=p,n.anisotropy=t,n}var F=class{kareler;opts;renderer;scene=new r;flat=new r;camera=new n;air;quad;trail;final;shot=new s(4,4,{depthBuffer:!1,minFilter:p,magFilter:p});wake=[0,1].map(()=>new s(4,4,{depthBuffer:!1,minFilter:p,magFilter:p}));items=[];wrap={x:1,y:1};raf=0;last=0;aspect=1;height=1;width=1;zoom=1;R=3;K=3;t=0;out=-1;covered=!1;from=new e(0,-.9);done;ready=!1;off=new e;vel=new e;seen=new e;speed=new e;grab;aim=new e;goal;pan=new e;pull=0;drift=0;hovered=-1;touched=!1;flicker=6;focused=-1;constructor(n,r,i){this.kareler=r,this.opts=i,this.renderer=new l({canvas:n,antialias:!1,alpha:!0,premultipliedAlpha:!0,powerPreference:`high-performance`}),this.renderer.autoClear=!1,this.renderer.setClearColor(0,0);let s={value:1},d={value:.002},f={value:40},p={value:0},h=(e,t,n=!1)=>new m({depthTest:!1,depthWrite:!1,transparent:n,vertexShader:O,fragmentShader:e,uniforms:{uAspect:s,uPx:d,uTime:f,uSeed:p,...t}}),g=new c(2,2);this.air=new a(g,h(k,{uGr:{value:.5},uGa:{value:0},uGc:{value:new e},uPan:{value:this.pan},uSpin:{value:new t(0,.3,.34)}})),this.trail=h(M,{tScene:{value:this.shot.texture},tPrev:{value:null},uKeep:{value:.8},uWhole:{value:1},uStep:{value:new e}}),this.final=h(N,{tScene:{value:this.shot.texture},tTrail:{value:null},tName:{value:new o},uHole:{value:0},uFull:{value:3},uGlitch:{value:0},uTrail:{value:0},uSplit:{value:0},uFrom:{value:new e},uWord:{value:new e},uName:{value:new u(0,0,1,1)},uNameFx:{value:new e}}),this.quad=new a(g,this.final),this.air.frustumCulled=this.quad.frustumCulled=!1,this.scene.add(this.air),this.flat.add(this.quad),n.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.stop(),i.onLost()})}async load(){await this.renderer.compileAsync(this.scene,this.camera),await this.renderer.compileAsync(this.flat,this.camera),await Promise.all([document.fonts.load(`400 90px 'Caveat Brush'`,`MEZUNİYET ’26 ŞĞıöüç`),document.fonts.load(`400 90px 'Instrument Sans Variable'`,`ğşıİ`),document.fonts.load(`italic 300 90px 'Noto Serif Display Variable'`,`ğşıİ`)]),this.title();let{kareler:t}=this,n=new c(1,1,18,18),r=this.renderer.capabilities.getMaxAnisotropy(),i=5,o=()=>(i=i*16807%0x7fffffff)/0x7fffffff-.5;o();let s=(await Promise.all(t.map(e=>this.draw(e).catch(()=>void 0)))).flatMap((e,t)=>e?[{el:e,i:t}]:[]),l=Math.max(3,Math.round(Math.sqrt(s.length*1.05))),u=Array.from({length:l},()=>0),d=[],f=e=>e?e.tur===`soz`?`soz`:e.cerceve?`ben`:`is`:``,p=Array.from({length:l},()=>``);s.forEach(({el:i,i:s})=>{let c=t[s],{w:v,h:y}=this.size(c,i),b=c.tur===`foto`&&c.cerceve,x=b?2*_.pad*v/_.w:0,S=P(i,r),C=new a(n,new m({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uR:{value:3},uK:{value:3},uAspect:{value:1},uRot:{value:0},uScale:{value:1},uAlpha:{value:0},uDim:{value:1},uSeed:{value:0},uText:{value:+(c.tur===`soz`)},uHot:{value:0},uC:{value:new e},uVel:{value:new e},uSize:{value:new e(v+x,y+x)},uMap:{value:S}},vertexShader:A,fragmentShader:j}));C.frustumCulled=!1,C.userData.i=s,this.scene.add(C),this.renderer.initTexture(S);let w=f(c),T=u.map((e,t)=>e+(p[t]===w?w===`is`?.5:1.6:0)+[t-1,t+1].filter(e=>p[(e+l)%l]===w).length*(w===`is`?.1:.45)),E=T.indexOf(Math.min(...T));p[E]=w;let D=o(),O=o(),k={mesh:C,w:v,h:y,s:1,r:0,d:1,hot:0,x:(E+D*.26)*h,y:-(u[E]+y/2),rot:b?O*.24:0};u[E]+=y+g,d.push({item:k,col:E})});let v=Math.max(...u);this.wrap={x:l*h,y:v},u.forEach((e,t)=>{let n=d.filter(e=>e.col===t);n.forEach(({item:r},i)=>r.y-=(v-e)/n.length*i+(t*.41%1-.2)*.9)}),this.items=d.map(e=>e.item),await this.renderer.compileAsync(this.scene,this.camera),this.ready=!0}draw(e){return e.tur===`soz`?z(e.yazi):e.cerceve?R(e,this.opts.resolve(e.src)):I(this.opts.resolve(e.src))}size(e,t){if(e.tur===`foto`&&e.cerceve)return{w:.62,h:.62*_.h/_.w};let n=t.width/t.height,r=e.tur===`soz`?.74:x(.72*Math.sqrt(n),.5,.96);return{w:r,h:r/n}}async relabel(e,t){if(this.kareler=e,t&&(this.opts.ad=t),!this.ready)return;this.title();let n=this.renderer.capabilities.getMaxAnisotropy();await Promise.all(this.items.map(async t=>{let r=e[t.mesh.userData.i];if(r.tur===`foto`&&!r.cerceve)return;let i=await this.draw(r).catch(()=>void 0);if(!i||this.kareler!==e)return;let a=t.mesh.material.uniforms;a.uMap.value.dispose(),a.uMap.value=P(i,n),r.tur!==`foto`&&(t.h=t.w*i.height/i.width,a.uSize.value.set(t.w,t.h))}))}title(){let[e,t]=this.opts.ad,n=this.aspect>1,r=this.renderer.getPixelRatio(),i=this.height/2*r,a=Math.min(.42,this.aspect*1.72/5.2)*i,o=a*.3,[s,c]=L(8,8),l=()=>[`italic 300 condensed ${a*1.12}px 'Noto Serif Display Variable', serif`,`400 ${a}px 'Instrument Sans Variable', sans-serif`],u=()=>{let[n,r]=l();c.font=n,`letterSpacing`in c&&(c.letterSpacing=`${-a*.03}px`);let i=c.measureText(e).width;return c.font=r,`letterSpacing`in c&&(c.letterSpacing=`${-a*.05}px`),[i,c.measureText(t).width]},[d,m]=u(),h=this.aspect*2*(n?.62:.86)*i;d+m+a*.2>h&&(a*=h/(d+m+a*.2),[d,m]=u());let g=a*.2;s.width=Math.ceil(d+g+m+o*2),s.height=Math.ceil(a*1.5),c.globalCompositeOperation=`lighter`,c.textBaseline=`alphabetic`;let[_,v]=l();c.font=_,`letterSpacing`in c&&(c.letterSpacing=`${-a*.03}px`),c.fillStyle=`#f00`,c.fillText(e,o,a*1.06),c.font=v,`letterSpacing`in c&&(c.letterSpacing=`${-a*.05}px`),c.fillStyle=`#0f0`,c.fillText(t,o+d+g,a*1.06);let y=this.final.uniforms;y.tName.value.dispose();let b=y.tName.value=new f(s);b.colorSpace=``,b.minFilter=b.magFilter=p,b.generateMipmaps=!1;let S=x(this.width*.036,18,56)/(this.height/2),C=s.width/i,w=s.height/i;y.uName.value.set(-this.aspect+S-o/i,(n?0:-.3)-w*.52,C,w)}resize(e,t){if(!e||!t)return;let n=Math.min(devicePixelRatio||1,2);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.shot.setSize(Math.round(e*n),Math.round(t*n)),this.wake.forEach(r=>r.setSize(Math.round(e*n/2),Math.round(t*n/2))),this.aspect=e/t,this.width=e,this.height=t,this.zoom=Math.min(1.04,this.aspect*2*.76/.8),this.R=Math.hypot(this.aspect,1)*1.24,this.air.material.uniforms.uPx.value=2/(t*n),this.air.material.uniforms.uAspect.value=this.aspect,this.final.uniforms.uFull.value=(Math.hypot(this.aspect,1)+.95)*1.15,document.fonts.status===`loaded`&&this.title()}open(e=this.width/2,t=this.height){this.done?.(),this.done=void 0,this.from.copy(this.toScreen(e,t)),this.t=this.opts.reduced?9:0,this.out=-1,this.touched=!1,this.vel.set(0,0),this.speed.set(0,0),this.pull=0,this.goal=this.grab=void 0,this.unfocus();let n=this.items.find((e,t)=>{let n=this.kare(t);return n.tur===`foto`&&n.cerceve});this.off.set((n?.x??0)-(this.aspect>1?.5:0),(n?.y??0)+.02),this.drift=this.opts.reduced?0:1.15,this.off.x-=this.drift,this.seen.copy(this.off),this.raf||(this.covered=!1),this.start()}close(){return this.opts.reduced||!this.raf?(this.cover(!1),this.stop(),Promise.resolve()):(this.out=this.covered?0:y.bare+(y.end-y.bare)*x(1-this.hole(),0,.9),this.grab=void 0,new Promise(e=>this.done=e))}skip(){this.ready&&this.t>v.cover&&(this.t=Math.max(this.t,v.zoom))}get free(){return this.ready&&this.out<0&&this.t>v.free}hole(){return x(((this.t-v.hole)/(v.cover-v.hole))**1.7||0,0,1)}cover(e){this.covered!==e&&(this.covered=e,this.opts.onCover(e))}start(){if(this.raf)return;this.last=performance.now();let e=t=>{this.raf=requestAnimationFrame(e);let n=Math.min((t-this.last)/1e3,.1);this.last=t,this.frame(n)};this.raf=requestAnimationFrame(e)}stop(){cancelAnimationFrame(this.raf),this.raf=0,this.opts.onGlitch(0),this.renderer.setRenderTarget(null),this.renderer.clear(),this.done?.(),this.done=void 0}rel(e,t){let n=this.toScreen(e,t),r=n.length();return r<1e-4?n.set(0,0):n.multiplyScalar(Math.asin(Math.min(r/this.R,.98))*this.K/r)}toScreen(t,n){return new e(t/this.height*2-this.aspect,1-n/this.height*2)}near(e,t){return((e+t/2)%t+t)%t-t/2}pick(e,t){let n=this.rel(e,t).add(this.off),r=-1;return this.items.forEach((e,t)=>{let i=this.near(n.x-e.x,this.wrap.x),a=this.near(n.y-e.y,this.wrap.y),o=Math.cos(-e.r),s=Math.sin(-e.r);Math.abs(i*o-a*s)<e.w*e.s/2&&Math.abs(i*s+a*o)<e.h*e.s/2&&(r=t===this.focused||r<0?t:r)}),r}kare(e){return this.kareler[this.items[e]?.mesh.userData.i]}down(e,t){if(!this.free)return this.skip();this.grab=this.rel(e,t).add(this.off),this.aim.copy(this.off),this.goal=void 0,this.vel.set(0,0),this.touched=!0}move(e,t){if(this.free){if(this.grab)this.aim.copy(this.grab).sub(this.rel(e,t));else{let n=this.pick(e,t);n!==this.hovered&&n>=0&&n!==this.focused&&this.kare(n)?.tur===`foto`&&(this.items[n].hot=1,this.opts.onHover()),this.hovered=n}}}up(){this.grab&&this.vel.clampLength(0,b.glide),this.grab=void 0}leave(){this.hovered=-1}push(e,t){if(!this.free)return this.skip();this.touched=!0,this.goal=void 0,this.unfocus(),this.vel.x=x(this.vel.x+e,-5,5),this.vel.y=x(this.vel.y+t,-5,5)}tap(e,t){let n=this.pick(e,t);n<0||n===this.focused||this.kare(n)?.tur!==`foto`?this.unfocus():this.bring(n)}focus(e){this.bring(this.items.findIndex(t=>t.mesh.userData.i===e))}bring(t){let n=this.items[t];n&&(this.skip(),this.focused=t,this.touched=!0,this.vel.set(0,0),n.hot=1,this.goal=new e(this.off.x+this.near(n.x-this.off.x,this.wrap.x),this.off.y+this.near(n.y-this.off.y,this.wrap.y)-.07),this.opts.onFocus(n.mesh.userData.i))}unfocus(){this.focused<0||(this.focused=-1,this.opts.onFocus(-1))}loosen(){this.unfocus()}frame(t){let{opts:n}=this;(this.t<v.zoom-.1||this.ready)&&(this.t+=t);let{t:r}=this,i=n.reduced,a=i?1:this.hole(),o=i?0:Math.max(E(r,0,.5)*.7,E(r,v.globe,.4)*.9,E(r,v.name2,.34)*.6,E(r,v.zoom,.5)*.8),s=i?1:C(x((r-v.zoom)/1.35,0,1)),c=i?0:S(r,v.name,v.name+.12),l=i?0:1-(1-x((r-v.name2)/.55,0,1))**3,u=S(r,v.zoom-.05,v.zoom+.34),d=i?1:S(r,v.globe,v.globe+.5),f=1;if(this.out<0&&a>=1&&this.cover(!0),this.out>=0&&(this.out+=t,this.out>y.bare&&this.cover(!1),f=1-S(this.out,0,y.bare),d*=1-S(this.out,y.bare*.6,y.bare+.25),a=Math.min(a,this.out<y.bare?1:.8*(1-S(this.out,y.bare-.12,y.end))),o=Math.max(E(this.out,0,.4)*.7,E(this.out,y.bare,.6)),c*=f,l*=f,this.out>y.end))return this.stop();if(!i&&this.free&&(this.flicker-=t)<0&&(this.flicker<-.16&&(this.flicker=5+Math.random()*6),o=Math.max(o,.12)),n.onGlitch(this.covered?0:this.out>=0?E(this.out,y.bare,.7):S(r,0,.16)*(.55+.45*a)),this.pull+=(+!!this.grab-this.pull)*w(t,6),this.K=this.R/(this.zoom*(1-.07*this.pull)*T(.42,1,s)),this.grab){let e=this.aim.clone().sub(this.off).multiplyScalar(i?1:w(t,20));i||e.clampLength(0,b.hand*t),this.off.add(e),t>0&&this.vel.lerp(e.divideScalar(t),w(t,16))}else this.free&&(this.goal?(this.off.lerp(this.goal,i?1:w(t,5)),this.off.distanceTo(this.goal)<5e-4&&(this.goal=void 0)):(this.off.addScaledVector(this.vel,t),this.vel.multiplyScalar(Math.exp(-t*2.3))));if(!this.touched&&!i){let e=1.15*(1-x((r-v.zoom)/2.9,0,1))**3;this.off.x+=t*.04*s+this.drift-e,this.off.y-=t*.01*s,this.drift=e}let p=this.near(this.off.x-this.seen.x,this.wrap.x),m=this.near(this.off.y-this.seen.y,this.wrap.y);this.pan.x+=p,this.pan.y+=m,t>0&&this.speed.lerp(new e(p/t,m/t),w(t,14));let h=this.off.clone();this.off.set(this.near(this.off.x,this.wrap.x),this.near(this.off.y,this.wrap.y)),h.sub(this.off),this.aim.sub(h),this.grab?.sub(h),this.goal&&this.goal.set(this.off.x+this.near(this.goal.x-this.off.x,this.wrap.x),this.off.y+this.near(this.goal.y-this.off.y,this.wrap.y)),this.seen.copy(this.off);let g=this.air.material.uniforms,_=this.final.uniforms;i||(g.uSeed.value=(g.uSeed.value+t*3.1)%17,g.uTime.value+=t);let D=g.uTime.value,O=this.aspect>1,k=O?.62:this.aspect*.82,A=O?.98:this.aspect*1.16,j=.86+.14*(1-(1-x((r-v.globe)/.7,0,1))**3);g.uGr.value=T(k*(i?1:j),A,s)*(.55+.45*f),g.uGa.value=d*T(1,.62,s),g.uGc.value.set(T(O?Math.min(.42,this.aspect*.24):0,0,s),T(O?0:.12,0,s)),g.uSpin.value.set(D*.07+this.pan.x*.55-2.6*(1-S(r,v.globe,v.zoom+1.4)),.32-this.pan.y*.4,.34);let M=this.speed.length(),N=Math.min(1,M/2.6),P=this.trail.uniforms;P.uKeep.value=Math.exp(-t*(11+M*3)),P.uWhole.value=+(s<1||this.out>=0),P.uStep.value.set(-p/this.aspect,-m).multiplyScalar(.5*this.R/this.K).clampLength(0,.12),_.uTrail.value=i?0:Math.max(S(N,.08,.7)*.5,S(s,.02,.2)*(1-S(s,.8,1))*.75,this.out>=0?.7*f:0),_.uSplit.value=7e-4+N*7e-4,_.uGlitch.value=o,_.uHole.value=a,_.uFrom.value.copy(this.from).multiplyScalar(1-.75*S(a,0,.55)),_.uWord.value.set(c,l),_.uNameFx.value.set(Math.max(E(r,v.name,.42),E(r,v.name2,.3)*.5),u),this.items.forEach((e,n)=>{let a=e.mesh.material.uniforms,o=this.kare(n),c=this.near(e.x-this.off.x,this.wrap.x),l=this.near(e.y-this.off.y,this.wrap.y),u=Math.hypot(c,l),d=u/this.K;e.mesh.visible=d<1.75&&s>.01;let p=n===this.focused,m=n===this.hovered&&!this.grab&&o.tur===`foto`,h=(i?1:S(r,v.items+u*.16,v.items+.5+u*.16))*f,_=x(Math.min(this.aspect*1.72/(e.w*this.zoom),1.4/(e.h*this.zoom)),1,1.9),y=(e,n,r)=>e+(n-e)*(i?1:w(t,r));e.s=y(e.s,p?_:m?1.045:1,7),e.r=y(e.r,p?0:m?e.rot*.35:e.rot,7),e.d=y(e.d,this.focused>=0&&!p?.26:1,6),e.hot=i?0:Math.max(0,e.hot-t*(this.grab?14:3.2)),e.mesh.renderOrder=p?3:m?2:1,a.uR.value=this.R,a.uK.value=this.K,a.uAspect.value=this.aspect;let b=p||i?0:1;a.uC.value.set((c+Math.sin(D*.31+n*2.7)*.014*b)*(.4+.6*f),(l+Math.sin(D*.47+n*2.1)*.022*b)*(.4+.6*f)),a.uVel.value.copy(this.speed).multiplyScalar(p||i?0:.05/(1+M*.3)),a.uRot.value=e.r+(o.tur===`foto`&&o.cerceve?Math.sin(D*.6+n*1.7)*.018*b:0),a.uScale.value=e.s*(.7+.3*h),a.uAlpha.value=h,a.uDim.value=e.d,a.uHot.value=e.hot,a.uSeed.value=g.uSeed.value}),this.render()}render(){let e=this.renderer;e.setRenderTarget(this.shot),e.render(this.scene,this.camera);let t=this.final.uniforms;if(t.uTrail.value>0){let[n,r]=this.wake;this.trail.uniforms.tPrev.value=n.texture,this.quad.material=this.trail,e.setRenderTarget(r),e.render(this.flat,this.camera),t.tTrail.value=r.texture,this.wake.reverse(),this.quad.material=this.final}e.setRenderTarget(null),e.clear(),e.render(this.flat,this.camera)}};async function I(e){let t=new Image;t.src=e,await t.decode();let n=Math.min(1,1180/Math.max(t.width,t.height*.8)),[r,i]=L(Math.round(t.width*n),Math.round(t.height*n));return i.imageSmoothingQuality=`high`,i.drawImage(t,0,0,r.width,r.height),r}function L(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}async function R(e,t){let n=new Image;n.src=t,await n.decode();let{w:r,h:i,side:a,top:o,pad:s}=_,[c,l]=L(r+s*2,i+s*2);l.translate(s,s),l.shadowColor=`rgb(0 0 0 / 0.6)`,l.shadowBlur=56,l.shadowOffsetY=26,l.fillStyle=`#e9e6e0`,l.fillRect(6,6,r-12,i-12),l.shadowColor=`transparent`;let u=l.createLinearGradient(0,0,r,i);u.addColorStop(0,`#f7f5f1`),u.addColorStop(1,`#e9e6e0`),l.fillStyle=u,l.fillRect(0,0,r,i);let d=r-a*2,f=Math.max(d/n.width,d/n.height),[p,m]=[n.width*f,n.height*f];l.save(),l.beginPath(),l.rect(a,o,d,d),l.clip(),l.imageSmoothingQuality=`high`,l.drawImage(n,a+(d-p)*(e.yan??.5),o+(d-m)*e.odak,p,m);let h=l.createRadialGradient(r/2,o+d/2,d*.42,r/2,o+d/2,d*.78);if(h.addColorStop(0,`rgb(12 10 26 / 0)`),h.addColorStop(1,`rgb(12 10 26 / 0.34)`),l.fillStyle=h,l.fillRect(a,o,d,d),l.restore(),l.strokeStyle=`rgb(20 18 30 / 0.28)`,l.lineWidth=2,l.strokeRect(a+1,o+1,d-2,d-2),e.yazi){let t=104,n=()=>l.font=`400 ${t}px 'Caveat Brush', cursive`;for(n();l.measureText(e.yazi).width>d-30&&t>40;)t-=2,n();l.save(),l.translate(r/2,o+d+(i-o-d)/2),l.rotate(-.028),l.fillStyle=`#1b1a24`,l.textAlign=`center`,l.textBaseline=`middle`,l.fillText(e.yazi,0,2),l.restore()}return c}async function z(e){let t=1e3,[,n]=L(2,2),r=!1,i=0,a=e.split(/(\s+|\*)/).flatMap(e=>{if(e===`*`)return r=!r,[];if(!e.trim())return e&&(i=25.6),[];let t={p:e,it:r,gap:i};return i=0,[t]}),o=e=>e?`italic 300 condensed 143.36px 'Noto Serif Display Variable', serif`:`400 128px 'Instrument Sans Variable', sans-serif`,s=[[]],c=0;for(let e of a){n.font=o(e.it),`letterSpacing`in n&&(n.letterSpacing=`-5.76px`);let t=n.measureText(e.p).width;e.gap&&c+e.gap+t>970&&c&&(s.push([]),c=0);let r=c?e.gap:0;s[s.length-1].push({...e,w:t,gap:r}),c+=r+t}let l=133.12,[u,d]=L(t,Math.ceil(s.length*l+51.2));return d.fillStyle=`#f1ece2`,d.textBaseline=`alphabetic`,s.forEach((e,n)=>{let r=(t-e.reduce((e,t)=>e+t.gap+t.w,0))/2;for(let t of e)r+=t.gap,d.font=o(t.it),`letterSpacing`in d&&(d.letterSpacing=`-5.76px`),d.fillText(t.p,r,(n+.94)*l),r+=t.w}),u}export{F as Album};