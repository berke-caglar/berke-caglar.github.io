import{A as e,C as t,F as n,_ as r,b as i,k as a,m as o,n as s,o as c,p as l}from"./three.module-C_C-o-zw.js";var u={x:1.24,y:1.3},d={w:800,h:980,side:46,top:48},f=(e,t,n)=>Math.min(n,Math.max(t,e)),p=(e,t,n)=>{let r=f((e-t)/(n-t),0,1);return r*r*(3-2*r)},m=e=>e<.5?8*e**4:1-(-2*e+2)**4/2,h=(e,t)=>1-Math.exp(-e*t),g=`
  varying vec2 vS;
  uniform float uR, uK, uSnow, uPx, uSeed, uGlow, uRim;
  uniform vec2 uOff, uMouse;
  float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float lines(vec2 s){
    float r = length(s);
    vec2 q = (r < 1e-4 ? s : s / r * asin(min(r / uR, .9995)) * uK) + uOff;
    vec2 g = q / ${.31.toFixed(3)};
    vec2 fw = max(fwidth(g), 1e-5);
    vec2 d = abs(fract(g - .5) - .5);
    vec2 a = (1. - smoothstep(fw * .35, fw * 1.35, d)) * (1. - smoothstep(.22, .55, fw));
    return max(a.x, a.y);
  }
  void main(){
    vec3 col = vec3(.016, .016, .019);
    float r = length(vS);
    if (uR > .004) {
      float in_ = 1. - smoothstep(uR - 1.5 * uPx, uR, r);
      float th = asin(min(r / uR, .9995));
      // Kenara doğru renkler hafifçe ayrılır, eski bir mercek gibi
      vec3 l = vec3(lines(vS * 1.0016), lines(vS), lines(vS * .9984));
      float far = mix(1., .3, smoothstep(.5, 1.45, th));
      float near = exp(-dot(vS - uMouse, vS - uMouse) * 5.) * uGlow;
      col += l * (.2 * far + .5 * near) * in_;
      col += (1. - smoothstep(.6, 2.2, abs(r - uR) / uPx)) * .55 * uRim;
    }
    // Yayın bulunana kadar karlı ekran
    if (uSnow > .001) {
      vec2 p = floor(gl_FragCoord.xy * uPx * 300.);
      float row = floor(vS.y * 38.);
      float tear = step(.86, hash(vec2(row, floor(uSeed * 3.)))) * .7;
      float n = hash(p + uSeed * 91.7 + vec2(tear * 40., 0.));
      float bar = .75 + .25 * sin(vS.y * 7. - uSeed * 5.);
      col += vec3(n * n * .46 * bar + tear * .1 * hash(vec2(row, uSeed))) * uSnow;
    }
    col += (hash(gl_FragCoord.xy + uSeed * 57.) - .5) * .05;
    gl_FragColor = vec4(col, 1.);
  }`,_=`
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
  }`,v=`
  uniform sampler2D uMap;
  uniform float uAlpha, uDim, uSeed;
  varying vec2 vUv; varying float vTh;
  float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  void main(){
    if (vTh > 1.5) discard;
    vec4 t = texture2D(uMap, vUv, -.6);
    vec3 c = t.rgb * uDim * mix(1., .3, smoothstep(.5, 1.4, vTh));
    c += (hash(gl_FragCoord.xy + uSeed * 57.) - .5) * .045;
    gl_FragColor = vec4(c, t.a * uAlpha);
  }`,y=class{kareler;opts;renderer;scene=new a;camera=new i;grid;items=[];wrap={x:1,y:1};raf=0;last=0;aspect=1;height=1;zoom=1;full=3;R=0;K=1.5;t=0;out=-1;done;ready=!1;off=new n;vel=new n;grab;goal;mouse=new n(9,9);glow=0;hovered=-1;touched=!1;focused=-1;constructor(i,a,o){this.kareler=a,this.opts=o,this.renderer=new s({canvas:i,antialias:!0,alpha:!1,powerPreference:`high-performance`}),this.renderer.autoClear=!1,this.grid=new r(new t(2,2),new e({depthTest:!1,depthWrite:!1,uniforms:{uR:{value:0},uK:{value:1.5},uSnow:{value:0},uPx:{value:.002},uSeed:{value:0},uGlow:{value:0},uRim:{value:1},uOff:{value:new n},uMouse:{value:new n(9,9)},uAspect:{value:1}},vertexShader:`varying vec2 vS; uniform float uAspect; void main(){ vS = position.xy * vec2(uAspect, 1.); gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:g})),this.grid.frustumCulled=!1,this.scene.add(this.grid),i.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.stop(),o.onLost()})}async load(){await Promise.all([document.fonts.load(`400 90px 'Caveat Brush'`,`MEZUNİYET ’26 ŞĞıöüç`),document.fonts.load(`400 90px 'Instrument Sans Variable'`,`ğşıİ`),document.fonts.load(`italic 300 90px 'Noto Serif Display Variable'`,`ğşıİ`)]);let{kareler:i}=this,a=Math.max(3,Math.ceil(Math.sqrt(i.length*1.5))),s=Math.max(3,Math.ceil(i.length/a));this.wrap={x:a*u.x,y:s*u.y};let d=new t(1,1,16,18),f=this.renderer.capabilities.getMaxAnisotropy(),p=5,m=()=>(p=p*16807%0x7fffffff)/0x7fffffff-.5;m(),(await Promise.all(i.map(e=>(e.tur===`foto`?S(e,this.opts.resolve(e.src)):C(e.yazi)).catch(()=>void 0)))).forEach((t,s)=>{let p=m(),h=m(),g=m();if(!t)return;let y=i[s].tur===`foto`,b=new c(t);b.colorSpace=``,b.minFilter=o,b.magFilter=l,b.anisotropy=f;let x=y?.8:.96,S=x*t.height/t.width,C=new r(d,new e({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uR:{value:0},uK:{value:1},uAspect:{value:1},uRot:{value:0},uScale:{value:1},uAlpha:{value:0},uDim:{value:1},uSeed:{value:0},uC:{value:new n},uSize:{value:new n(x,S)},uMap:{value:b}},vertexShader:_,fragmentShader:v}));C.frustumCulled=!1,this.scene.add(C),this.renderer.initTexture(b);let w=s%a,T=s===0;this.items.push({mesh:C,w:x,h:S,s:1,r:0,d:1,x:(w+(T?0:p*.2))*u.x,y:-(Math.floor(s/a)+(w%2?.5:0)+(T?0:h*.14))*u.y,rot:T?-.05:g*(y?.26:.03)})}),await this.renderer.compileAsync(this.scene,this.camera),this.ready=!0}resize(e,t){if(!e||!t)return;let n=Math.min(devicePixelRatio||1,this.opts.touch?2.5:2);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.aspect=e/t,this.height=t,this.zoom=Math.min(1.06,this.aspect*2*.76/.8),this.full=Math.hypot(this.aspect,1)*1.24,this.grid.material.uniforms.uPx.value=2/(t*n)}open(){this.t=this.opts.reduced?9:0,this.out=-1,this.touched=!1,this.vel.set(0,0),this.goal=this.grab=void 0,this.unfocus();let[e]=this.items;this.off.set(e?.x??0,e?.y??0),this.start()}close(){return this.opts.reduced||!this.raf?(this.stop(),Promise.resolve()):(this.out=0,this.grab=void 0,new Promise(e=>this.done=e))}skip(){this.ready&&(this.t=Math.max(this.t,2.3))}get free(){return this.ready&&this.out<0&&this.t>2.5}start(){if(this.raf)return;this.last=performance.now();let e=t=>{this.raf=requestAnimationFrame(e);let n=Math.min((t-this.last)/1e3,.1);this.last=t,this.frame(n)};this.raf=requestAnimationFrame(e)}stop(){cancelAnimationFrame(this.raf),this.raf=0,this.done?.(),this.done=void 0}rel(e,t){let n=this.toScreen(e,t),r=n.length();return r<1e-4?n.set(0,0):n.multiplyScalar(Math.asin(Math.min(r/this.R,.98))*this.K/r)}toScreen(e,t){return new n(e/this.height*2-this.aspect,1-t/this.height*2)}near(e,t){return((e+t/2)%t+t)%t-t/2}pick(e,t){let n=this.rel(e,t).add(this.off),r=-1;return this.items.forEach((e,t)=>{let i=this.near(n.x-e.x,this.wrap.x),a=this.near(n.y-e.y,this.wrap.y),o=Math.cos(-e.r),s=Math.sin(-e.r);Math.abs(i*o-a*s)<e.w*e.s/2&&Math.abs(i*s+a*o)<e.h*e.s/2&&(r=t===this.focused||r<0?t:r)}),r}down(e,t){if(!this.free)return this.skip();this.grab=this.rel(e,t).add(this.off),this.goal=void 0,this.vel.set(0,0),this.touched=!0}move(e,t){if(this.mouse.copy(this.toScreen(e,t)),!this.free)return;if(!this.grab){this.hovered=this.pick(e,t);return}let n=this.grab.clone().sub(this.rel(e,t)),r=n.clone().sub(this.off);this.vel.lerp(r.multiplyScalar(60),.35),this.off.copy(n)}up(){this.grab=void 0}leave(){this.hovered=-1,this.mouse.set(9,9)}push(e,t){if(!this.free)return this.skip();this.touched=!0,this.goal=void 0,this.unfocus(),this.vel.x=f(this.vel.x+e,-4,4),this.vel.y=f(this.vel.y+t,-4,4)}tap(e,t){let n=this.pick(e,t);n<0||n===this.focused||this.kareler[n].tur!==`foto`?this.unfocus():this.focus(n)}focus(e){let t=this.items[e];t&&(this.skip(),this.focused=e,this.touched=!0,this.vel.set(0,0),this.goal=new n(this.off.x+this.near(t.x-this.off.x,this.wrap.x),this.off.y+this.near(t.y-this.off.y,this.wrap.y)-.1),this.opts.onFocus(e))}unfocus(){this.focused<0||(this.focused=-1,this.opts.onFocus(-1))}loosen(){this.unfocus()}frame(e){let{opts:t}=this;(this.t<.72||this.ready)&&(this.t+=e);let{t:n}=this,r=p(n,.72,1.45),i=m(f((n-2.3)/1.25,0,1)),a=this.full/this.zoom;this.R=r*.6*(this.full/.6)**i,this.K=1.35*(a/1.35)**i;let o=n<.72?p(n,0,.05):Math.max((1-p(n,.72,1.3))*.8,.45*p(n,1.5,1.56)*(1-p(n,1.66,1.9)));if(this.out>=0){this.out+=e;let t=p(this.out,0,.42);if(this.R*=(1-t)**2.2,this.K=b(this.K,1.35,t),o=Math.max(p(this.out,.1,.2)*(1-p(this.out,.36,.52))*.8,0),this.out>.55)return this.render(),this.stop()}this.free&&!this.grab&&(this.goal?(this.off.lerp(this.goal,t.reduced?1:h(e,6)),this.off.distanceTo(this.goal)<5e-4&&(this.goal=void 0)):(this.off.addScaledVector(this.vel,e),this.vel.multiplyScalar(Math.exp(-e*2.6)),!this.touched&&!t.reduced&&(this.off.x+=e*.035*p(n,3.6,5)))),this.off.x=this.near(this.off.x,this.wrap.x),this.off.y=this.near(this.off.y,this.wrap.y),this.goal&&this.goal.set(this.off.x+this.near(this.goal.x-this.off.x,this.wrap.x),this.off.y+this.near(this.goal.y-this.off.y,this.wrap.y));let s=-3.4*(1-p(n,.7,3.6));this.glow+=(+!!this.free-this.glow)*h(e,3);let c=this.grid.material.uniforms;t.reduced||(c.uSeed.value=(c.uSeed.value+.317)%17),c.uR.value=this.R,c.uK.value=this.K,c.uAspect.value=this.aspect,c.uSnow.value=o,c.uGlow.value=this.glow,c.uRim.value=1-p(this.R,.9,1.8),c.uOff.value.set(this.off.x+s,this.off.y),c.uMouse.value.lerp(this.mouse,h(e,9)),this.items.forEach((r,a)=>{let o=r.mesh.material.uniforms,l=this.near(r.x-this.off.x,this.wrap.x)-s,u=this.near(r.y-this.off.y,this.wrap.y),d=Math.hypot(l,u)/this.K;r.mesh.visible=d<1.75&&i>.05;let f=a===this.focused,m=a===this.hovered&&!this.grab&&this.kareler[a].tur===`foto`,g=this.out>=0?1-p(this.out,0,.3):p(n,2.75+d*.35,3.3+d*.35);r.s+=((f?Math.min(1.34,this.aspect*1.8/(r.w*this.zoom)):m?1.05:1)-r.s)*(t.reduced?1:h(e,7)),r.r+=((f?0:m?r.rot*.35:r.rot)-r.r)*(t.reduced?1:h(e,7)),r.d+=((this.focused>=0&&!f?.3:1)-r.d)*(t.reduced?1:h(e,6)),r.mesh.renderOrder=f?3:m?2:1,o.uR.value=this.R,o.uK.value=this.K,o.uAspect.value=this.aspect,o.uC.value.set(l,u),o.uRot.value=r.r,o.uScale.value=r.s*(.8+.2*g),o.uAlpha.value=g,o.uDim.value=r.d,o.uSeed.value=c.uSeed.value}),this.render()}render(){this.renderer.render(this.scene,this.camera)}},b=(e,t,n)=>e+(t-e)*n;function x(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}async function S(e,t){let n=new Image;n.src=t,await n.decode();let{w:r,h:i,side:a,top:o}=d,[s,c]=x(r,i),l=c.createLinearGradient(0,0,r,i);l.addColorStop(0,`#f7f5f1`),l.addColorStop(1,`#e9e6e0`),c.fillStyle=l,c.fillRect(0,0,r,i);let u=r-a*2,f=Math.max(u/n.width,u/n.height),[p,m]=[n.width*f,n.height*f];c.save(),c.beginPath(),c.rect(a,o,u,u),c.clip(),c.imageSmoothingQuality=`high`,c.drawImage(n,a+(u-p)*(e.yan??.5),o+(u-m)*e.odak,p,m);let h=c.createRadialGradient(r/2,o+u/2,u*.42,r/2,o+u/2,u*.78);if(h.addColorStop(0,`rgb(12 10 26 / 0)`),h.addColorStop(1,`rgb(12 10 26 / 0.34)`),c.fillStyle=h,c.fillRect(a,o,u,u),c.restore(),c.strokeStyle=`rgb(20 18 30 / 0.28)`,c.lineWidth=2,c.strokeRect(a+1,o+1,u-2,u-2),e.yazi){let t=104,n=()=>c.font=`400 ${t}px 'Caveat Brush', cursive`;for(n();c.measureText(e.yazi).width>u-30&&t>40;)t-=2,n();c.save(),c.translate(r/2,o+u+(i-o-u)/2),c.rotate(-.028),c.fillStyle=`#1b1a24`,c.textAlign=`center`,c.textBaseline=`middle`,c.fillText(e.yazi,0,2),c.restore()}return s}async function C(e){let t=1e3,[,n]=x(2,2),r=!1,i=e.split(/(\s+|\*)/).flatMap(e=>e===`*`?(r=!r,[]):e.trim()?[{p:e,it:r}]:[]),a=e=>e?`italic 300 condensed 143.36px 'Noto Serif Display Variable', serif`:`400 128px 'Instrument Sans Variable', sans-serif`,o=25.6,s=[[]],c=0;for(let e of i){n.font=a(e.it),`letterSpacing`in n&&(n.letterSpacing=`-5.76px`);let t=n.measureText(e.p).width;c+t>970&&c&&(s.push([]),c=0),s[s.length-1].push({...e,w:t}),c+=t+o}let l=133.12,[u,d]=x(t,Math.ceil(s.length*l+51.2));return d.fillStyle=`#f4f1ea`,d.textBaseline=`alphabetic`,s.forEach((e,n)=>{let r=(t-e.reduce((e,t)=>e+t.w+o,-25.6))/2;for(let t of e)d.font=a(t.it),`letterSpacing`in d&&(d.letterSpacing=`-5.76px`),d.fillText(t.p,r,(n+.94)*l),r+=t.w+o}),u}export{y as Album};