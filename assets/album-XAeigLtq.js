import{G as e,O as t,R as n,S as r,T as i,j as a,o,r as s,u as c,x as l,z as u}from"./glsl-Cr-zMYtP.js";var d={x:1.24,y:1.3},f={w:800,h:980,side:46,top:48,pad:84},p=(e,t,n)=>Math.min(n,Math.max(t,e)),m=(e,t,n)=>{let r=p((e-t)/(n-t),0,1);return r*r*(3-2*r)},h=e=>e<.5?8*e**4:1-(-2*e+2)**4/2,g=(e,t)=>1-Math.exp(-e*t),_=`vec3(.013, .012, .016)`,v=`
  varying vec2 vS;
  uniform float uR, uSnow, uPx, uSeed, uRim, uTime;
  uniform vec2 uPan;
  ${s}
  // İnce sabun zarı: kalınlık değiştikçe renk döner
  vec3 film(float x){
    vec3 c = .5 + .5 * cos(6.28318 * (x * vec3(1., 1.13, 1.27) + vec3(.0, .27, .42)));
    // Yeşili kısık, inci gibi
    return mix(vec3(dot(c, vec3(.4, .3, .3))), c, .72) * vec3(1.04, .86, 1.08);
  }
  // Simsiyahın içinde güç seçilen bir duman; sürükleyince fotoğraflardan daha az kayar
  vec3 dark(vec2 s){
    float a = fbm(s * vec2(.8, 1.3) + uPan * .3 + vec2(uTime * .012, 4.7));
    return ${_} + vec3(.034, .030, .046) * smoothstep(.46, .86, a);
  }
  void main(){
    float r = length(vS);
    vec3 col = dark(vS);
    if (uR > .004) {
      float in_ = 1. - smoothstep(uR - 1.5 * uPx, uR, r);
      float f = min(r / uR, .9995);
      float th = asin(f), z = sqrt(1. - f * f);
      // Baloncuğun dışında da sınırlı kalmalı: büyük sayılar parlamada sonsuza gidip kareyi karartır
      vec3 N = vec3(vS / max(uR, r), z);
      float skin = fbm(N.xy * 1.7 + vec2(uTime * .06, uTime * -.09)) * 1.5 + N.y * .5;
      vec3 irid = film(skin + (1. - z) * 1.5);
      // Dışarıdan bakınca: içi boş, kenarı renk renk parlayan baloncuk
      vec3 ball = dark(-N.xy * .8) + irid * (.035 + .8 * pow(1. - z, 1.9));
      ball += pow(max(dot(N, normalize(vec3(-.52, .6, .62))), 0.), 130.) * .95;
      ball += pow(max(dot(N, normalize(vec3(.56, -.62, .5))), 0.), 34.) * .16;
      col = mix(col, ball, in_ * uRim);
      // İçerideyken: zarın rengi yalnız köşelerde
      col += irid * smoothstep(.72, 1.4, th) * .2 * (1. - uRim) * in_;
      col = mix(col, vec3(1.), (1. - smoothstep(.6, 2.4, abs(r - uR) / uPx)) * .42 * uRim);
    }
    // Havada gezen küçük baloncuklar
    for (int i = 0; i < 6; i++) {
      float h = hash21(vec2(float(i), 3.7)), k = hash21(vec2(float(i), 9.1));
      float s = .03 + h * .075;
      vec2 c = fract(vec2(k + uTime * .006 * (h - .4), h * 3.7 + uTime * (.012 + .012 * k)) - uPan * (.1 + .16 * h) * vec2(.5, .8)) * 2.6 - 1.3;
      c.x = c.x * 1.7 + sin(uTime * .4 + h * 30.) * .03;
      float d = length(vS - c) / s;
      if (d > 1.04) continue;
      float e = pow(min(d, 1.), 3.);
      vec3 sheen = mix(film(d * 1.3 + h * 4. + uTime * .05), vec3(1.), .12);
      float a = .015 + e * .42 + smoothstep(.2, .06, length((vS - c) / s - vec2(-.38, .42))) * .85;
      col = mix(col, sheen, a * smoothstep(1.03, .97, d) * (1. - uRim));
    }
    // Yayın bulunana kadar karlanan ekran
    if (uSnow > .001) {
      vec2 p = floor(gl_FragCoord.xy * uPx * 300.);
      float row = floor(vS.y * 38.);
      float tear = step(.86, hash21(vec2(row, floor(uSeed * 3.)))) * .7;
      float n = hash21(p + uSeed * 91.7 + vec2(tear * 40., 0.));
      float bar = .8 + .2 * sin(vS.y * 7. - uSeed * 5.);
      vec3 snow = mix(vec3(.03, .028, .036), vec3(.80, .79, .84), pow(clamp(n * bar + tear * .22 * hash21(vec2(row, uSeed)), 0., 1.), 1.7));
      col = mix(col, snow, uSnow);
    }
    col += (hash21(gl_FragCoord.xy + uSeed * 57.) - .5) * .014;
    gl_FragColor = vec4(col, 1.);
  }`,y=`
  uniform float uR, uK, uAspect, uRot, uScale;
  uniform vec2 uC, uSize;
  varying vec2 vUv; varying float vTh;
  void main(){
    vec2 l = position.xy * uSize * uScale;
    float c = cos(uRot), s = sin(uRot);
    vec2 q = uC + vec2(l.x * c - l.y * s, l.x * s + l.y * c);
    float n = length(q);
    vTh = n / uK;
    vec2 p = n < 1e-4 ? q * uR / uK : q / n * uR * sin(min(vTh, 1.5708));
    vUv = uv;
    gl_Position = vec4(p.x / uAspect, p.y, 0., 1.);
  }`,b=`
  uniform sampler2D uMap;
  uniform float uAlpha, uDim, uSeed, uText;
  varying vec2 vUv; varying float vTh;
  float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  void main(){
    if (vTh > 1.5) discard;
    vec4 t = texture2D(uMap, vUv, -.6);
    // Uzaktakiler ve odak dışında kalanlar karanlığa karışır
    float haze = max(smoothstep(.55, 1.35, vTh) * .8, 1. - uDim);
    vec3 c = mix(t.rgb * .96, ${_}, haze * (1. - uText));
    c += (hash(gl_FragCoord.xy + uSeed * 57.) - .5) * .02;
    gl_FragColor = vec4(c, t.a * uAlpha * (1. - haze * uText * .85));
  }`;function x(e,t){let n=new c(e);return n.colorSpace=``,n.minFilter=r,n.magFilter=l,n.anisotropy=t,n}var S=class{kareler;opts;renderer;scene=new n;camera=new t;air;items=[];wrap={x:1,y:1};raf=0;last=0;aspect=1;height=1;zoom=1;full=3;R=0;K=1.5;t=0;out=-1;done;ready=!1;off=new e;vel=new e;seen=new e;grab;goal;pan=new e;hovered=-1;touched=!1;focused=-1;constructor(e,t,n){this.kareler=t,this.opts=n,this.renderer=new o({canvas:e,antialias:!0,alpha:!1,powerPreference:`high-performance`}),this.renderer.autoClear=!1,this.air=new i(new a(2,2),new u({depthTest:!1,depthWrite:!1,uniforms:{uR:{value:0},uSnow:{value:0},uPx:{value:.002},uSeed:{value:0},uRim:{value:1},uTime:{value:40},uPan:{value:this.pan},uAspect:{value:1}},vertexShader:`varying vec2 vS; uniform float uAspect; void main(){ vS = position.xy * vec2(uAspect, 1.); gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:v})),this.air.frustumCulled=!1,this.scene.add(this.air),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.stop(),n.onLost()})}async load(){await Promise.all([document.fonts.load(`400 90px 'Caveat Brush'`,`MEZUNİYET ’26 ŞĞıöüç`),document.fonts.load(`400 90px 'Instrument Sans Variable'`,`ğşıİ`),document.fonts.load(`italic 300 90px 'Noto Serif Display Variable'`,`ğşıİ`)]);let{kareler:t}=this,n=Math.max(3,Math.ceil(Math.sqrt(t.length*1.5))),r=Math.max(3,Math.ceil(t.length/n));this.wrap={x:n*d.x,y:r*d.y};let o=new a(1,1,16,18),s=this.renderer.capabilities.getMaxAnisotropy(),c=5,l=()=>(c=c*16807%0x7fffffff)/0x7fffffff-.5;l(),(await Promise.all(t.map(e=>(e.tur===`foto`?T(e,this.opts.resolve(e.src)):E(e.yazi)).catch(()=>void 0)))).forEach((r,a)=>{let c=l(),p=l(),m=l();if(!r)return;let h=t[a].tur===`foto`,g=x(r,s),_=h?.8:.96,v=h?_*f.h/f.w:_*r.height/r.width,S=h?2*f.pad*_/f.w:0,C=new i(o,new u({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uR:{value:0},uK:{value:1},uAspect:{value:1},uRot:{value:0},uScale:{value:1},uAlpha:{value:0},uDim:{value:1},uSeed:{value:0},uText:{value:+!h},uC:{value:new e},uSize:{value:new e(_+S,v+S)},uMap:{value:g}},vertexShader:y,fragmentShader:b}));C.frustumCulled=!1,this.scene.add(C),this.renderer.initTexture(g);let w=a%n,T=a===0;this.items.push({mesh:C,w:_,h:v,s:1,r:0,d:1,x:(w+(T?0:c*.2))*d.x,y:-(Math.floor(a/n)+(w%2?.5:0)+(T?0:p*.14))*d.y,rot:T?-.05:m*(h?.26:.03)})}),await this.renderer.compileAsync(this.scene,this.camera),this.ready=!0}async relabel(e){if(this.kareler=e,!this.ready)return;let t=this.renderer.capabilities.getMaxAnisotropy();await Promise.all(this.items.map(async(n,r)=>{let i=e[r],a=await(i.tur===`foto`?T(i,this.opts.resolve(i.src)):E(i.yazi)).catch(()=>void 0);if(!a||this.kareler!==e)return;let o=n.mesh.material.uniforms;o.uMap.value.dispose(),o.uMap.value=x(a,t),i.tur!==`foto`&&(n.h=n.w*a.height/a.width,o.uSize.value.set(n.w,n.h))}))}resize(e,t){if(!e||!t)return;let n=Math.min(devicePixelRatio||1,this.opts.touch?2.5:2);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.aspect=e/t,this.height=t,this.zoom=Math.min(1.06,this.aspect*2*.76/.8),this.full=Math.hypot(this.aspect,1)*1.24,this.air.material.uniforms.uPx.value=2/(t*n)}open(){this.t=this.opts.reduced?9:0,this.out=-1,this.touched=!1,this.vel.set(0,0),this.goal=this.grab=void 0,this.unfocus();let[e]=this.items;this.off.set(e?.x??0,e?.y??0),this.start()}close(){return this.opts.reduced||!this.raf?(this.stop(),Promise.resolve()):(this.out=0,this.grab=void 0,new Promise(e=>this.done=e))}skip(){this.ready&&(this.t=Math.max(this.t,2.3))}get free(){return this.ready&&this.out<0&&this.t>2.5}start(){if(this.raf)return;this.last=performance.now();let e=t=>{this.raf=requestAnimationFrame(e);let n=Math.min((t-this.last)/1e3,.1);this.last=t,this.frame(n)};this.raf=requestAnimationFrame(e)}stop(){cancelAnimationFrame(this.raf),this.raf=0,this.done?.(),this.done=void 0}rel(e,t){let n=this.toScreen(e,t),r=n.length();return r<1e-4?n.set(0,0):n.multiplyScalar(Math.asin(Math.min(r/this.R,.98))*this.K/r)}toScreen(t,n){return new e(t/this.height*2-this.aspect,1-n/this.height*2)}near(e,t){return((e+t/2)%t+t)%t-t/2}pick(e,t){let n=this.rel(e,t).add(this.off),r=-1;return this.items.forEach((e,t)=>{let i=this.near(n.x-e.x,this.wrap.x),a=this.near(n.y-e.y,this.wrap.y),o=Math.cos(-e.r),s=Math.sin(-e.r);Math.abs(i*o-a*s)<e.w*e.s/2&&Math.abs(i*s+a*o)<e.h*e.s/2&&(r=t===this.focused||r<0?t:r)}),r}down(e,t){if(!this.free)return this.skip();this.grab=this.rel(e,t).add(this.off),this.goal=void 0,this.vel.set(0,0),this.touched=!0}move(e,t){if(!this.free)return;if(!this.grab){this.hovered=this.pick(e,t);return}let n=this.grab.clone().sub(this.rel(e,t)),r=n.clone().sub(this.off);this.vel.lerp(r.multiplyScalar(60),.35),this.off.copy(n)}up(){this.grab=void 0}leave(){this.hovered=-1}push(e,t){if(!this.free)return this.skip();this.touched=!0,this.goal=void 0,this.unfocus(),this.vel.x=p(this.vel.x+e,-4,4),this.vel.y=p(this.vel.y+t,-4,4)}tap(e,t){let n=this.pick(e,t);n<0||n===this.focused||this.kareler[n].tur!==`foto`?this.unfocus():this.focus(n)}focus(t){let n=this.items[t];n&&(this.skip(),this.focused=t,this.touched=!0,this.vel.set(0,0),this.goal=new e(this.off.x+this.near(n.x-this.off.x,this.wrap.x),this.off.y+this.near(n.y-this.off.y,this.wrap.y)-.1),this.opts.onFocus(t))}unfocus(){this.focused<0||(this.focused=-1,this.opts.onFocus(-1))}loosen(){this.unfocus()}frame(e){let{opts:t}=this;(this.t<.72||this.ready)&&(this.t+=e);let{t:n}=this,r=m(n,.72,1.45),i=h(p((n-2.3)/1.25,0,1)),a=this.full/this.zoom,o=Math.min(.6,this.aspect*.85);this.R=r*o*(this.full/o)**+i,this.K=1.35*(a/1.35)**i;let s=n<.72?m(n,0,.05):Math.max((1-m(n,.72,1.3))*.8,.45*m(n,1.5,1.56)*(1-m(n,1.66,1.9)));if(this.out>=0){this.out+=e;let t=m(this.out,0,.42);if(this.R*=(1-t)**2.2,this.K=C(this.K,1.35,t),s=Math.max(m(this.out,.1,.2)*(1-m(this.out,.36,.52))*.8,0),this.out>.55)return this.render(),this.stop()}this.free&&!this.grab&&(this.goal?(this.off.lerp(this.goal,t.reduced?1:g(e,6)),this.off.distanceTo(this.goal)<5e-4&&(this.goal=void 0)):(this.off.addScaledVector(this.vel,e),this.vel.multiplyScalar(Math.exp(-e*2.6)),!this.touched&&!t.reduced&&(this.off.x+=e*.035*m(n,3.6,5)))),this.pan.x+=this.near(this.off.x-this.seen.x,this.wrap.x),this.pan.y+=this.near(this.off.y-this.seen.y,this.wrap.y),this.off.x=this.near(this.off.x,this.wrap.x),this.off.y=this.near(this.off.y,this.wrap.y),this.goal&&this.goal.set(this.off.x+this.near(this.goal.x-this.off.x,this.wrap.x),this.off.y+this.near(this.goal.y-this.off.y,this.wrap.y)),this.seen.copy(this.off);let c=-3.4*(1-m(n,.7,3.6)),l=this.air.material.uniforms;t.reduced||(l.uSeed.value=(l.uSeed.value+.317)%17,l.uTime.value+=e);let u=l.uTime.value;l.uR.value=this.R,l.uAspect.value=this.aspect,l.uSnow.value=s,l.uRim.value=1-m(this.R,.9,1.8),this.items.forEach((r,a)=>{let o=r.mesh.material.uniforms,s=this.near(r.x-this.off.x,this.wrap.x)-c,d=this.near(r.y-this.off.y,this.wrap.y),f=Math.hypot(s,d)/this.K;r.mesh.visible=f<1.75&&i>.05;let p=a===this.focused,h=a===this.hovered&&!this.grab&&this.kareler[a].tur===`foto`,_=this.out>=0?1-m(this.out,0,.3):m(n,2.75+f*.35,3.3+f*.35);r.s+=((p?Math.min(1.34,this.aspect*1.8/(r.w*this.zoom)):h?1.05:1)-r.s)*(t.reduced?1:g(e,7)),r.r+=((p?0:h?r.rot*.35:r.rot)-r.r)*(t.reduced?1:g(e,7)),r.d+=((this.focused>=0&&!p?.3:1)-r.d)*(t.reduced?1:g(e,6)),r.mesh.renderOrder=p?3:h?2:1,o.uR.value=this.R,o.uK.value=this.K,o.uAspect.value=this.aspect;let v=p||t.reduced||this.kareler[a].tur!==`foto`?0:1;o.uC.value.set(s,d+Math.sin(u*.7+a*2.1)*.008*v),o.uRot.value=r.r+Math.sin(u*.9+a*1.7)*.014*v,o.uScale.value=r.s*(.8+.2*_),o.uAlpha.value=_,o.uDim.value=r.d,o.uSeed.value=l.uSeed.value}),this.render()}render(){this.renderer.render(this.scene,this.camera)}},C=(e,t,n)=>e+(t-e)*n;function w(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}async function T(e,t){let n=new Image;n.src=t,await n.decode();let{w:r,h:i,side:a,top:o,pad:s}=f,[c,l]=w(r+s*2,i+s*2);l.translate(s,s),l.shadowColor=`rgb(0 0 0 / 0.6)`,l.shadowBlur=56,l.shadowOffsetY=26,l.fillStyle=`#e9e6e0`,l.fillRect(6,6,r-12,i-12),l.shadowColor=`transparent`;let u=l.createLinearGradient(0,0,r,i);u.addColorStop(0,`#f7f5f1`),u.addColorStop(1,`#e9e6e0`),l.fillStyle=u,l.fillRect(0,0,r,i);let d=r-a*2,p=Math.max(d/n.width,d/n.height),[m,h]=[n.width*p,n.height*p];l.save(),l.beginPath(),l.rect(a,o,d,d),l.clip(),l.imageSmoothingQuality=`high`,l.drawImage(n,a+(d-m)*(e.yan??.5),o+(d-h)*e.odak,m,h);let g=l.createRadialGradient(r/2,o+d/2,d*.42,r/2,o+d/2,d*.78);if(g.addColorStop(0,`rgb(12 10 26 / 0)`),g.addColorStop(1,`rgb(12 10 26 / 0.34)`),l.fillStyle=g,l.fillRect(a,o,d,d),l.restore(),l.strokeStyle=`rgb(20 18 30 / 0.28)`,l.lineWidth=2,l.strokeRect(a+1,o+1,d-2,d-2),e.yazi){let t=104,n=()=>l.font=`400 ${t}px 'Caveat Brush', cursive`;for(n();l.measureText(e.yazi).width>d-30&&t>40;)t-=2,n();l.save(),l.translate(r/2,o+d+(i-o-d)/2),l.rotate(-.028),l.fillStyle=`#1b1a24`,l.textAlign=`center`,l.textBaseline=`middle`,l.fillText(e.yazi,0,2),l.restore()}return c}async function E(e){let t=1e3,[,n]=w(2,2),r=!1,i=0,a=e.split(/(\s+|\*)/).flatMap(e=>{if(e===`*`)return r=!r,[];if(!e.trim())return e&&(i=25.6),[];let t={p:e,it:r,gap:i};return i=0,[t]}),o=e=>e?`italic 300 condensed 143.36px 'Noto Serif Display Variable', serif`:`400 128px 'Instrument Sans Variable', sans-serif`,s=[[]],c=0;for(let e of a){n.font=o(e.it),`letterSpacing`in n&&(n.letterSpacing=`-5.76px`);let t=n.measureText(e.p).width;e.gap&&c+e.gap+t>970&&c&&(s.push([]),c=0);let r=c?e.gap:0;s[s.length-1].push({...e,w:t,gap:r}),c+=r+t}let l=133.12,[u,d]=w(t,Math.ceil(s.length*l+51.2));return d.fillStyle=`#f1ece2`,d.textBaseline=`alphabetic`,s.forEach((e,n)=>{let r=(t-e.reduce((e,t)=>e+t.gap+t.w,0))/2;for(let t of e)r+=t.gap,d.font=o(t.it),`letterSpacing`in d&&(d.letterSpacing=`-5.76px`),d.fillText(t.p,r,(n+.94)*l),r+=t.w}),u}export{S as Album};