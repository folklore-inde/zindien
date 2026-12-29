{
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
const ls=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){return null}},calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let L=ls('gita-lang')==='en'||(ls('gita-lang')===null&&!/^fr/i.test(navigator.language||'fr'))?1:0;
const T={intro:["Tu es Arjuna. En face de toi, toute ta famille est en armes. Le temps s’arrête.","You are Arjuna. Facing you, your whole family stands armed. Time stops."],tir:["Tire la corde vers le bas, puis lâche","Pull the string down, then let go"],lire:["Lire comme un livre","Read it like a book"],rep:["Reprendre au chapitre ","Resume at chapter "],
 cont:["Continuer","Continue"],pass:["Passer le geste","Skip the gesture"],ar:["Arjuna","Arjuna"],kr:["Krishna","Krishna"],sj:["Sanjaya raconte","Sanjaya tells"],mots:["Touche un mot pour l’ouvrir","Touch a word to open it"],tout:["Les {n} versets","All {n} verses"],cop:["Copier","Copy"],copd:["Copié","Copied"],copx:["Copie refusée","Copy refused"],
 son:["Son coupé","Sound off"],sonOn:["Son","Sound"],roue:["Tourne la roue","Turn the wheel"],ent:["Entrer","Enter"],ver:["Recevoir un verset","Receive a verse"],pese:["Qu’est-ce qui te pèse ?","What weighs on you?"],fin:["Le temps reprend.","Time resumes."],fintx:["Mon trouble est détruit, la mémoire m’est revenue, par ta grâce. Je suis debout, mes doutes sont partis. Je ferai ce que tu dis.","My confusion is gone, memory has returned to me, by your grace. I stand firm, free of doubt. I will do as you say."],
 rec:["Recommencer","Start again"],fer:["Fermer","Close"],err:["Le relief 3D ne marche pas sur cet appareil. ","3D relief does not work on this device. "],chg:["Le texte n’a pas pu se charger. Recharge la page.","The text could not load. Reload the page."]},t=k=>T[k][L];
// ————————————————— rendu
const cv=$('#gl'),gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
const VS=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0,1);}`,FS=`#version 300 es
precision highp float;out vec4 O;uniform vec2 R,par,hit,sw,lum,eau;uniform vec4 bA,bB,pm;uniform sampler2D A,DA,B,DB,M,W;uniform float T,Tr,zm,mA,rot,sr,sa,nuit,lr,puls,sat,flou,ecl,sB;uniform vec3 teinte;uniform vec3 rip[8];
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1)*.28+n(p*4.3)*.17;}
vec2 marche(sampler2D D,vec2 u,vec2 q,out float z){z=0.;vec2 v=u;float pz=1.;for(int i=0;i<16;i++){float k=1.-float(i)/15.;v=u+q*(k-.3);z=texture(D,v).r;if(z>=k){vec2 w=u+q*(pz-.3);float zw=texture(D,w).r,a=z-k,b=pz-zw;float m=a/(a+b+1e-4);v=mix(v,w,m);z=texture(D,v).r;return v;}pz=k;}return v;}
vec3 bord(sampler2D S,vec2 u){vec2 c=clamp(u,.03,.97);return textureLod(S,c,6.).rgb;}
vec3 vue(sampler2D S,sampler2D D,vec2 px,vec4 b,vec2 q,bool act){vec2 u=(px-b.xy)/b.zw+.5;vec2 u0=u;
 if(act&&rot!=0.){vec2 c=(u-.5)*vec2(b.z/b.w,1.);float s=sin(rot),k=cos(rot);c=mat2(k,s,-s,k)*c;float zz=1.+.32*abs(sin(rot));u=c*vec2(b.w/b.z,1.)/zz+.5;q*=k;}
 float z,tour=1.;vec2 v=marche(D,u,q,z);
 if(act){float ew=smoothstep(eau.x+.06,eau.x-.06,z)*eau.y;vec2 of=vec2(0);float gl0=0.;for(int i=0;i<8;i++){if(rip[i].z<=0.)continue;vec2 d=(u-rip[i].xy)*vec2(b.z/b.w,1.4);float l=length(d),a=rip[i].z,w=sin((l-a*.35)*70.)*exp(-abs(l-a*.35)*16.)*exp(-a*1.5);of+=d/(l+.001)*w;gl0+=max(w,0.);}v+=of*.018*ew;
  if(sr>0.){vec2 ce=vec2(.55,.645),ra=vec2(.235,.056),e=(v-ce)/ra;float rr=length(e);if(e.y>0.&&rr<1.&&rr>.28){float an=mod(atan(e.y,e.x)+sa,3.14159),fo=smoothstep(1.,.94,rr)*smoothstep(.28,.36,rr)*smoothstep(0.,.14,e.y);v=mix(v,ce+vec2(cos(an),sin(an))*rr*ra,fo);tour=1.+fo*.42*sin(an*4.+rr*2.);}
   float pr=(v.x-.565)/.085;if(abs(pr)<1.&&v.y>.56&&v.y<.655)tour*=1.+.2*sin(asin(pr)*3.+sa*3.)*smoothstep(1.,.8,abs(pr))*smoothstep(.56,.585,v.y)*smoothstep(.655,.635,v.y);}
  v=mix(v,vec2(.5,.3),puls*.012*z);}
 vec3 c=texture(S,v).rgb;
 if(act){if(mA>0.){vec2 wv=(u0+q*(zm-.3)-pm.xy)/vec2(pm.z,pm.z*b.z/b.w*.5)+.5;if(wv.x>0.&&wv.x<1.&&wv.y>0.&&wv.y<1.){float a=texture(W,wv).r*smoothstep(zm+.05,zm-.05,z)*mA;float g=dot(c,vec3(.3,.6,.1));c=mix(c,vec3(1.,.8,.44)*(.42+g*1.05),a*.92);}}
  vec3 m=texture(M,v).rgb;float g=dot(c,vec3(.3,.59,.11));
  c=mix(c,vec3(g)*vec3(.62,.58,.55),sat*(1.-m.g));
  c=mix(c,vec3(min(g,.3))*vec3(.42,.55,.85),smoothstep(.12,.55,m.b)*smoothstep(.02,.16,c.r-c.b));
  float d=length((v-lum)*vec2(b.z/b.w,1.));float li=lr>0.?exp(-d*d/(lr*lr))*1.25:0.;li+=m.r*1.35;
  c*=mix(vec3(1.),vec3(.035,.045,.08)+li*vec3(1.25,1.,.72),nuit);
  c+=eau.y*smoothstep(eau.x+.06,eau.x-.06,z)*(lr>0.&&nuit==0.?exp(-d*d/(lr*lr*.5))*(.35+.65*step(.62,n(vec2(v.x*60.,v.y*260.+T*2.))))*vec3(.75,.85,1.):vec3(0));
  c*=teinte*tour;}
 vec2 e=smoothstep(vec2(-.004),vec2(.05),u0)*smoothstep(vec2(1.004),vec2(.95),u0);if(act&&rot!=0.){vec2 e2=smoothstep(vec2(0),vec2(.04),v)*smoothstep(vec2(1),vec2(.96),v);e=e2;}
 vec3 o=bord(S,u0)*.34;float dx=max(0.,abs(u0.x-.5)-.5);o*=exp(-dx*1.6);return mix(o,c,e.x*e.y);}
void main(){vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec3 c;float s=min(R.x,R.y);
 if(Tr<=0.){c=vue(A,DA,px,bA,par,true);}else{vec2 d=px-hit;float l=length(d)/s,ns=fb(px/s*7.)*.34+fb(px/s*26.)*.07,Ra=Tr*Tr*3.1,e=l+ns-Ra;
  float on=exp(-abs(l-Tr*2.6)*9.)*(1.-Tr);vec2 pa=px+d/(l*s+1.)*on*s*.05;
  if(e<0.)c=vue(B,DB,px,bB,par*.6+d/s*.05*(1.-Tr),false);else{c=vue(A,DA,pa,bA,par,true);c*=1.-smoothstep(.2,0.,e)*.85;}
  float fe=exp(-abs(e)*34.);c+=vec3(1.6,.62,.14)*fe*(1.-Tr*.55)+vec3(1.,.9,.6)*exp(-abs(e)*130.)*(1.-Tr*.5);}
 float ph=step(R.x,R.y*1.02),y=px.y/R.y;c*=mix(1.,1.-smoothstep(sB-.3,sB+.12,y)*.82,ph);c*=1.-smoothstep(.12,0.,y)*.4;if(ph<.5)c*=1.-smoothstep(.5,.78,px.x/R.x)*.72;
 c+=ecl*vec3(1.,.9,.68);c*=1.+(h(px+T)-.5)*.045;O=vec4(c,1);}`,
VP=`#version 300 es
in vec3 a;uniform vec2 R,par;uniform float T,S;out float k;void main(){vec2 p=a.xy;p+=vec2(sin(a.z*40.+T*.7)*.02+T*(.01+.02*a.z),-T*(.006+.012*a.z)+cos(a.z*70.+T)*.008);p=fract(p+vec2(-par.x,par.y)*(.5+a.z*2.));gl_Position=vec4(p*2.-1.,0,1);gl_PointSize=S*(1.+a.z*a.z*4.5);k=.25+.6*fract(a.z*91.);}`,
FP=`#version 300 es
precision mediump float;in float k;out vec4 O;void main(){float d=length(gl_PointCoord-.5);O=vec4(1.,.86,.62,1.)*smoothstep(.5,.0,d)*k*.55;}`;
const prog=(v,f)=>{const p=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name.replace('[0]','');u[a]=gl.getUniformLocation(p,a)}return{p,u}};
if(!gl){$('#att').innerHTML=`<p style="max-width:18em">${t('err')}<a href="lire.html">${t('lire')}</a></p>`;throw Error('webgl2')}
const P=prog(VS,FS),Q=prog(VP,FP),q0=gl.createBuffer(),q1=gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER,q0);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);{let s=11;const r=()=>(s=s*16807%2147483647)/2147483647;gl.bindBuffer(gl.ARRAY_BUFFER,q1);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(Array.from({length:170*3},r)),gl.STATIC_DRAW)}
const tex=(src,mip)=>{const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);if(mip)gl.generateMipmap(gl.TEXTURE_2D);return x};
const mk=document.createElement('canvas');mk.width=216;mk.height=270;const mx=mk.getContext('2d');let MT=null,mdirty=true;
const wk=document.createElement('canvas');wk.width=1024;wk.height=512;const wx=wk.getContext('2d',{willReadFrequently:true});
const nomF=n=>n===0?(innerWidth>innerHeight*1.02?'hero-wide':'hero'):'ch'+String(n).padStart(2,'0');
const IMG={},img=u=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>ok(i));i.onerror=no;i.src=u});
const charge=n=>IMG[nomF(n)]||(IMG[nomF(n)]=Promise.all([img(`img/${nomF(n)}.webp`),img(`img/${nomF(n)}-d.jpg`)]).then(([a,d])=>({c:tex(a,true),d:tex(d),r:a.width/a.height,n})).catch(e=>{delete IMG[nomF(n)];throw e}));
const motTex=n=>{wx.fillStyle='#000';wx.fillRect(0,0,1024,512);wx.fillStyle='#fff';wx.textAlign='center';wx.textBaseline='alphabetic';let f=330;const m=SCN[n].mot;do{f-=8;wx.font=`800 ${f}px Eczar`}while(wx.measureText(m).width>980);wx.fillText(m,512,330);return tex(wk,true)};
let S0=null,S1=null,W0=null,n0=0,Tr=0,hit=[0,0],mt=0;
const U={rot:0,sr:0,sw:[0,0],sa:0,nuit:0,lum:[.5,.5],lr:0,puls:0,sat:0,ecl:0,eau:[0,0],teinte:[1,1,1],zoom:1,foc:[.5,.4],sB:.62};
const reset=()=>{Object.assign(U,{rot:0,sr:0,sa:0,nuit:0,lr:0,puls:0,sat:0,ecl:0,eau:[0,0],teinte:[1,1,1],zoom:1,foc:[.5,.4]});mx.globalCompositeOperation='source-over';mx.fillStyle='#000';mx.fillRect(0,0,216,270);mdirty=true};
let W=0,H=0,dp=1,qual=1;const taille=()=>{dp=Math.min(devicePixelRatio||1,1.6)*qual;W=innerWidth;H=innerHeight;cv.width=W*dp;cv.height=H*dp};
const pan=[0,0],vis=[0,0];let sway=0;
const boite=(s,z=1,foc=[.5,.4])=>{const large=W>H*1.02;let h,w,cx,cy;if(s.n===0){const k=Math.max(W/s.r,H);h=k*1.06;w=h*s.r;cx=W/2;cy=H/2}else if(large){h=H*1.06;w=h*s.r;const cw=W*.56;if(w<cw*.8){}cx=Math.max(w/2-w*.04,W*.31);cy=H/2;if(s.r<.7){w=W*.5;h=w/s.r;cy=h/2-H*.05}}else{h=H*(s.r<.7?.9:.74);w=h*s.r;if(w<W*1.1){w=W*1.1;h=w/s.r}cx=W/2;cy=h/2-H*.012}
 const mxp=Math.max(0,(w*z-(large&&s.n?w:W))/2);cx+=cl(-vis[0]*w*.5,-mxp,mxp);w*=z;h*=z;cx-=(foc[0]-.5)*(w-w/z);cy-=(foc[1]-.5)*(h-h/z);return[cx,cy,w,h]};
const rip=new Float32Array(24);let ri=0;const onde=(u,v)=>{rip.set([u,v,.001],ri*3);ri=(ri+1)%8};
let tps=0,vit=0,der=0,lent=0;
function rendu(now){requestAnimationFrame(rendu);if(document.hidden||!S0)return;const dt=Math.min(.05,(now-der)/1000||.016);der=now;
 if(dt>.045&&qual>.6){if(++lent>50){qual*=.8;lent=0;taille()}}else lent=Math.max(0,lent-1);
 sway+=dt;vit*=Math.pow(.2,dt);tps+=dt*(libre?1:.04+Math.min(1.6,vit));const ix=calm?0:Math.sin(sway*.55)*.16,iy=calm?0:Math.sin(sway*.37+1)*.1;for(const i of[0,1])vis[i]+=((pan[i]+(i?iy:ix))-vis[i])*Math.min(1,dt*6);
 for(let i=0;i<8;i++)if(rip[i*3+2]>0){rip[i*3+2]+=dt;if(rip[i*3+2]>3)rip[i*3+2]=0}
 tic(dt);if(Tr>0){Tr+=dt/(calm?.5:1.25);if(Tr>=1){S0=S1;S1=null;Tr=0;const f=apres;apres=null;f&&f()}}
 mt+=((motOn?1:0)-mt)*Math.min(1,dt*2.2);
 const bA=boite(S0,U.zoom,U.foc);BA=bA;const bB=S1?boite(S1,1+.22*(1-Tr)):bA,par=[-vis[0]*.075,vis[1]*.05],pm=(()=>{const q=n0===0&&nomF(0)==='hero-wide'?[.335,.19,.32]:SCN[n0].pm,v=(W>H*1.02&&n0?W*.56:W)/boite(S0)[2],w=Math.min(q[2],v*.92);return[cl(q[0],.5-v/2+w/2+v*.03,.5+v/2-w/2-v*.03),q[1]+(W>H*1.02?0:.045),w]})();
 gl.viewport(0,0,cv.width,cv.height);gl.disable(gl.BLEND);gl.useProgram(P.p);const u=P.u,px=a=>a.map(x=>x*dp);
 if(!MT)MT=tex(mk);if(mdirty){gl.bindTexture(gl.TEXTURE_2D,MT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,mk);mdirty=false}
 [[S0.c,'A'],[S0.d,'DA'],[(S1||S0).c,'B'],[(S1||S0).d,'DB'],[MT,'M'],[W0,'W']].forEach(([x,k],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);gl.uniform1i(u[k],i)});gl.activeTexture(gl.TEXTURE0);
 gl.uniform2f(u.R,cv.width,cv.height);gl.uniform2f(u.par,...par);gl.uniform4f(u.bA,...px(bA));gl.uniform4f(u.bB,...px(bB));gl.uniform2f(u.hit,...px(hit));gl.uniform1f(u.T,tps%100);gl.uniform1f(u.Tr,Tr);gl.uniform1f(u.zm,SCN[n0].zm);gl.uniform4f(u.pm,...pm,0);gl.uniform1f(u.mA,mt);
 for(const k of['rot','sr','sa','nuit','lr','puls','sat','ecl','sB'])u[k]&&gl.uniform1f(u[k],U[k]);gl.uniform2f(u.sw,...U.sw);gl.uniform2f(u.lum,...U.lum);gl.uniform2f(u.eau,...U.eau);gl.uniform3f(u.teinte,...U.teinte);gl.uniform3fv(u.rip,rip);
 gl.bindBuffer(gl.ARRAY_BUFFER,q0);let a=gl.getAttribLocation(P.p,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(Q.p);gl.uniform2f(Q.u.par,...par);gl.uniform1f(Q.u.T,tps);gl.uniform1f(Q.u.S,2.1*dp);gl.bindBuffer(gl.ARRAY_BUFFER,q1);a=gl.getAttribLocation(Q.p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,0,0);gl.drawArrays(gl.POINTS,0,170);
 places()}
let BA=[0,0,1,1],libre=false,motOn=false,apres=null;
const uvA=(x,y)=>[(x-BA[0])/BA[2]+.5,(y-BA[1])/BA[3]+.5],deUv=(u,v)=>[(u-.5)*BA[2]+BA[0],(v-.5)*BA[3]+BA[1]];
const lueur=(u,v,r,ch='255,0,0',a=1)=>{const x=u*216,y=v*270,g=mx.createRadialGradient(x,y,0,x,y,r*216);g.addColorStop(0,`rgba(${ch},${a})`);g.addColorStop(.35,`rgba(${ch},${a*.45})`);g.addColorStop(1,`rgba(${ch},0)`);mx.globalCompositeOperation='lighter';mx.fillStyle=g;mx.fillRect(0,0,216,270);mdirty=true};
// ————————————————— son
let AC=null,son=ls('gita-son')!=='0',bourdon=null;
const corde=(f,d,am=.4995)=>{const sr=AC.sampleRate,n=sr*d|0,o=new Float32Array(n),N=Math.round(sr/f),b=new Float32Array(N);for(let i=0;i<N;i++)b[i]=Math.random()*2-1;for(let k=0;k<3;k++)for(let i=1;i<N;i++)b[i]=(b[i]+b[i-1])/2;for(let i=0;i<n;i++){const j=i%N,x=b[j];o[i]=x*Math.min(1,i/160);b[j]=(x+b[(j+1)%N])*am}return o};
const joue=(d,v)=>{const b=AC.createBuffer(1,d.length,AC.sampleRate);b.copyToChannel(d,0);const s=AC.createBufferSource(),g=AC.createGain();g.gain.value=v;s.buffer=b;s.connect(g).connect(AC.destination);s.start();return[s,g]};
const audio=()=>{if(!son)return;try{if(!AC)AC=new(window.AudioContext||webkitAudioContext)();AC.resume();if(!bourdon){const sr=AC.sampleRate,D=6.4,d=new Float32Array(sr*D|0);[[103.83,0],[138.59,1.5],[138.9,2.9],[69.3,4.3]].forEach(([f,at])=>{const c=corde(f,6),o=at*sr|0;for(let i=0;i<c.length;i++)d[(o+i)%d.length]+=c[i]*.5});bourdon=joue(d,0);bourdon[0].loop=true;bourdon[1].gain.linearRampToValueAtTime(.22,AC.currentTime+2)}}catch(e){son=false}sonL()};
const GAM=[1,1.125,1.25,1.5,1.667,2,2.25,2.5];
const cloche=(k=0,v=.16)=>{if(!son||!AC)return;const n=AC.currentTime,f=277.2*GAM[k%8];[[1,1],[2.76,.4],[5.4,.18]].forEach(([m,a])=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f*m;g.gain.setValueAtTime(v*a,n);g.gain.exponentialRampToValueAtTime(.0004,n+2.2/m+.3);o.connect(g).connect(AC.destination);o.start();o.stop(n+3)})};
const grave=()=>{if(!son||!AC)return;const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.frequency.setValueAtTime(120,n);o.frequency.exponentialRampToValueAtTime(34,n+1.8);g.gain.setValueAtTime(.5,n);g.gain.exponentialRampToValueAtTime(.001,n+2.4);o.connect(g).connect(AC.destination);o.start();o.stop(n+2.5)};
const souffle=()=>{if(!son||!AC)return;const sr=AC.sampleRate,d=new Float32Array(sr*.7|0);let y=0;for(let i=0;i<d.length;i++){const k=i/d.length;y+=((Math.random()*2-1)-y)*(.08+.4*k);d[i]=y*Math.sin(Math.PI*k)}joue(d,.55)};
const sonL=()=>{$('#son').textContent=son?t('sonOn'):t('son');$('#son').setAttribute('aria-pressed',son)};
$('#son').onclick=()=>{son=!son;ls('gita-son',son?'1':'0');if(son)audio();else if(bourdon){bourdon[0].stop();bourdon=null}sonL()};
// ————————————————— récit
const V=$('#voix'),AR=$('#arc'),HOT=$('#hot');let phase='',cur=0,VERS=null,G=null,ret=null;
const vers=()=>VERS?Promise.resolve(VERS):fetch('verses.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>VERS=j);
const nb=s=>s.replace(/ ([?!:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0');
const mots=(s,d=.045)=>nb(s).split(' ').map((m,i)=>`<i style="animation-delay:${(i*d).toFixed(2)}s">${esc(m)}</i>`).join(' ');
const guil=s=>nb(L?'“'+s+'”':'« '+s+' »');
const anneau=`<svg viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="19" fill="none" stroke="#ffce7344" stroke-width="4"/><circle class="p" cx="23" cy="23" r="19" fill="none" stroke="#ffce73" stroke-width="4" stroke-dasharray="119.4" stroke-dashoffset="119.4" transform="rotate(-90 23 23)"/></svg>`;
const bandeau=()=>{const y=V.getBoundingClientRect(),f=V.firstElementChild;U.sB=f&&W<=H*1.02?cl(f.getBoundingClientRect().top/H+.1,.34,.78):.62};
const arcOn=(o,h)=>{AR.classList.toggle('on',o);V.classList.toggle('arc',o);if(o){AR.querySelector('p').textContent=h||t('tir');corde2(0)}requestAnimationFrame(bandeau)};
const roueSvg=(hl,r0=15,r1=40)=>`<circle r="${r1+3}" fill="none" stroke="#ffce73" stroke-width="4.5"/><circle r="${r0}" fill="none" stroke="#ffce73" stroke-width="2.5"/>`+Array.from({length:18},(_,i)=>`<path d="M0 ${-r0}V${-r1}" transform="rotate(${i*20})" stroke="${i===hl?'#fff':'#ffce73'}" stroke-width="${i===hl?6:2.2}"/>`).join('');
function rl0(){$('#roue svg').innerHTML=roueSvg(cur-1);$('#roue svg').style.transform=`rotate(${-(cur-1)*20}deg)`;$('#roue b').textContent=cur||'';$('#roue').setAttribute('aria-label',t('roue'));$('#lang').textContent=L?'FR':'EN';$('#lang').setAttribute('aria-label',L?'Passer en français':'Switch to English');document.documentElement.lang=L?'en':'fr';sonL()}
function ouverture(){phase='intro';cur=0;motOn=true;rl0();const l=+ls('gita-ch');V.innerHTML=`<h1>Bhagavad Gita</h1><p class="d">${mots(t('intro'))}</p><div class="suite">${l>1?`<button data-a="rep">${t('rep')}${l}</button>`:''}<a href="lire.html">${t('lire')}</a></div>`;arcOn(true)}
function scene(){const c=GITA[cur-1],s=SCN[cur];phase='geste';motOn=true;rl0();ls('gita-ch',cur);arcOn(false);
 V.innerHTML=`<h2>${c.t[L]}</h2><p class="mot"><span lang="sa">${s.mot}</span> <em lang="sa-Latn">${s.iast}</em>, ${s.sens[L]}</p><p class="d ${c.who==='Arjuna'?'a':'k'}">${guil(c.q[L])}</p><p class="qui">${c.who}, ${c.qr}</p><div class="geste">${anneau}<span>${s.g.h[L]}</span><button data-a="passe" aria-label="${t('pass')}">${L?'Skip':'Passer'}</button></div>`;geste();requestAnimationFrame(bandeau)}
const prog0=k=>{const c=V.querySelector('circle.p');if(c)c.style.strokeDashoffset=119.4*(1-cl(k))};
function reussi(){if(phase!=='geste')return;phase='fini';prog0(1);cloche(5,.2);HOT.querySelectorAll('button:not(.f)').forEach(b=>b.remove());setTimeout(()=>reponse(0),SCN[cur].g.fx==='oeil'?2600:900)}
function reponse(i){const c=GITA[cur-1],a=L?c.ae:c.a;if(i>=a.length)return verset();phase='rep'+i;HOT.innerHTML='';const kr=cur!==1;V.innerHTML=`<p class="d ${kr?'k':''}">${mots(a[i],.035)}</p><p class="qui">${kr?t('kr'):t('sj')}</p><div class="suite"><button data-a="suite" data-i="${i+1}">${t('cont')}</button></div>`;requestAnimationFrame(bandeau)}
function verset(p){V.classList.remove('ouvert');const c=p?null:GITA[cur-1],ch=p?p[2]:cur,k=p?p[3]:c.k;phase='verset';HOT.innerHTML='';
 V.innerHTML=`<p class="dv" lang="sa"></p><p class="tr">${esc(p?p[4+L]:c.tr[L])}</p>${p?`<p class="d k" style="margin-top:12px;font-size:21px">${esc(p[6+L])}</p>`:`<p class="mots" lang="sa-Latn">${c.w.split('|').map((w,i)=>`<button data-m="${i}">${w.split('=')[0]}</button>`).join(' ')}</p><p id="sens" role="status">${t('mots')}</p>`}<div class="suite">${p?'':`<button class="mm" data-a="mm">${L?'Word by word':'Mot à mot'}</button>`}<button data-a="tout" data-c="${ch}">${t('tout').replace('{n}',GITA[ch-1].v)}</button><button data-a="cop">${ch}.${k}, ${t('cop').toLowerCase()}</button></div>`;
 vers().then(v=>{const e=V.querySelector('.dv');if(e)e.textContent=v[ch-1].find(x=>x[0]===k)[2]+' ॥';bandeau()}).catch(()=>{});arcOn(true)}
function fin(){phase='fin';libre=true;motOn=false;HOT.innerHTML='';V.innerHTML=`<p class="dv" lang="sa">नष्टो मोहः स्मृतिर्लब्धा\nत्वत्प्रसादान्मयाच्युत</p><p class="d a" style="margin-top:8px">${mots(t('fintx'))}</p><p class="qui">Arjuna, 18.73. ${t('fin')}</p><div class="suite"><button data-a="ver">${t('ver')}</button><a href="lire.html">${t('lire')}</a><button data-a="rec">${t('rec')}</button></div>`;arcOn(false);grave()}
V.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
 if(b.dataset.m){const w=GITA[cur-1].w.split('|')[b.dataset.m].split('=');V.querySelectorAll('.mots button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#sens').textContent=w[1+L];cloche(+b.dataset.m,.1);return}
 if(a==='mm'){const o=V.classList.toggle('ouvert');b.textContent=o?(L?'Translation':'Traduction'):(L?'Word by word':'Mot à mot');bandeau()}else if(a==='passe')reussi();else if(a==='suite'){cloche(+b.dataset.i,.08);reponse(+b.dataset.i)}else if(a==='rep')tire(+ls('gita-ch'));else if(a==='rec'){libre=false;tire(1)}else if(a==='ver')pese();else if(a==='tout')texte(+b.dataset.c);
 else if(a==='cop'){try{await navigator.clipboard.writeText(V.querySelector('.dv').textContent+'\n\n'+V.querySelector('.tr').textContent+'\n\nBhagavad Gita '+b.textContent.split(',')[0]);b.textContent=t('copd')}catch(x){b.textContent=t('copx')}}};
// ————————————————— gestes
let doigt=null,prg=0,cible=null;
function geste(){const g=SCN[cur].g;G=g;prg=0;reset();HOT.innerHTML='';
 if(g.t==='tourner'){U.sw=g.p;U.sr=g.r}if(g.eau)U.eau=[g.eau,1];if(g.fx==='aube'){U.nuit=.86;U.lum=[.3,.75];U.lr=.3}if(g.fx==='oeil'){U.nuit=.96;U.lum=g.p;U.lr=.07}if(g.fx==='leve'){U.nuit=.7;U.lum=g.p;U.lr=.22}if(g.t==='calme'){U.nuit=.86;U.lum=g.p;U.lr=.34}
 if(g.nuit)U.nuit=g.nuit;if(g.t==='retourner')U.rot=Math.PI;if(g.t==='essuyer')U.sat=.95;if(g.t==='soleil'){U.nuit=0}
 if(g.pts)HOT.innerHTML=g.pts.map((p,i)=>`<button data-i="${i}" aria-label="${esc(p[2+L]||(L?'Light the lamp':'Allumer la lampe'))}"><svg viewBox="-20 -20 40 40" aria-hidden="true"><path d="M0-15L4-4 15 0 4 4 0 15-4 4-15 0-4-4z" fill="#ffce73"/><circle r="18" fill="none" stroke="#ffce73" stroke-width="1.6"/></svg><span>${p[2+L]}</span></button>`).join('')}
const places=()=>{if(!G||!G.pts||phase!=='geste'&&phase!=='fini')return;HOT.querySelectorAll('button').forEach(b=>{const p=G.pts[b.dataset.i],[x,y]=deUv(p[0],p[1]);b.style.left=cl(x,b.classList.contains('f')?70:26,W-(b.classList.contains('f')?70:26))+'px';b.style.top=y+'px'})};
HOT.onclick=e=>{const b=e.target.closest('button');if(!b||b.classList.contains('f')||phase!=='geste')return;const p=G.pts[b.dataset.i];b.classList.add('f');prg+=1/G.pts.length;prog0(prg);cloche(Math.round(prg*G.pts.length),.16);vit+=.8;
 if(G.portes){lueur(p[0],p[1]+.02,.3,'0,0,255',1);lueur(p[0],p[1]+.09,.24,'0,0,255',.9)}else if(G.brins)cible=[[1.12,1.12,1.02],[1.25,.72,.58],[.42,.46,.6]][b.dataset.i];else lueur(p[0],p[1],G.nuit?.36:.17,'255,0,0',G.nuit?1:.8);
 if(!G.nuit&&!G.portes&&!G.brins)eclat=.16;if(prg>.99)setTimeout(reussi,G.brins?900:350)};
let eclat=0,ang=null,soleil=0,cote=0;
function tic(dt){eclat*=Math.pow(.03,dt);U.ecl=eclat;if(cible)for(let i=0;i<3;i++)U.teinte[i]+=(cible[i]-U.teinte[i])*dt*4;
 if(!G)return;const g=G,on=phase==='geste';
 if(phase!=='geste'){ // après le geste : tout s'apaise vers le tableau plein
  U.nuit=Math.max(0,U.nuit-dt*.9);U.sat=Math.max(0,U.sat-dt*.9);U.puls*=.93;U.sa+=vsw*dt;vsw*=Math.pow(.4,dt);if(Math.abs(vsw)<.6)U.sa+=(Math.round(U.sa/Math.PI)*Math.PI-U.sa)*dt*3;if(g.t==='retourner')U.rot+=(0-U.rot)*Math.min(1,dt*3);if(g.fx==='zoom')U.zoom+=(1-U.zoom)*dt*.5;if(cible&&phase!=='fini')cible=[1,1,1];if(g.portes&&0){}return}
 if(g.t==='tenir'){const ok=doigt&&Math.hypot(...[0,1].map(i=>(doigt.uv[i]-g.p[i])*(i?1.25:1)))<(g.fx==='oeil'?.6:.24);prg=cl(prg+(ok?dt/(g.lent?3.4:2.4):-dt*.35));prog0(prg);
  if(g.fx==='coeur'){const b=(sway*1.15)%1;U.puls=(ok?1:.35)*(Math.exp(-b*9)+.6*Math.exp(-Math.abs(b-.22)*22));if(ok&&b<dt*1.2)battement()}
  if(g.fx==='oeil'){U.nuit=.96*(1-prg*prg);U.lr=.07+prg*.55;U.puls=prg*2.2*Math.sin(sway*22)*.4}
  if(g.fx==='leve'){U.nuit=.7*(1-prg);U.lr=.22+prg*.6;U.zoom=1+prg*.08;U.foc=g.p}
  if(prg>=1){if(g.fx==='oeil'||g.fx==='leve'){eclat=.95;grave()}reussi()}}
 if(g.t==='haut'){if(g.fx==='zoom'){U.foc=g.p;U.zoom+=((1+prg*1.15)-U.zoom)*dt*7}else{U.nuit=.86*(1-prg);U.lum=[.3,.75-prg*.62];U.lr=.3+prg*.4}}
 if(g.t==='tourner'){U.sa+=vsw*dt;vsw*=Math.pow(.35,dt)}
 if(g.t==='calme'){const bouge=doigt||vit>.12;prg=cl(prg+(bouge?-dt*.9:dt/4.6));prog0(prg);agit+=((bouge?1:1-prg)-agit)*dt*3;const f=Math.sin(sway*31)*.5+Math.sin(sway*17.3)*.5;U.lum=[g.p[0]+f*.012*agit,g.p[1]-.02];U.lr=.36+f*.12*agit+prg*.16;U.nuit=.9-.25*prg;if(prg>=1)reussi()}
 if(g.t==='soleil'){const j=(Math.cos(soleil*Math.PI*2)+1)/2;U.nuit=(1-j)*.78;U.lum=[g.p[0]+(soleil%1-.0)*0,g.p[1]];U.lr=.2;U.teinte=[1,.86+.14*j,.78+.22*j]}
 if(g.t==='retourner'&&!doigt){U.rot+=((Math.abs(U.rot)<.9?0:U.rot)-U.rot)*dt*4;if(Math.abs(U.rot)<.12)reussi()}}
let vsw=0,agit=1;const battement=()=>{if(!son||!AC)return;const o=AC.createOscillator(),q=AC.createGain(),n=AC.currentTime;o.frequency.setValueAtTime(62,n);o.frequency.exponentialRampToValueAtTime(38,n+.16);q.gain.setValueAtTime(.5,n);q.gain.exponentialRampToValueAtTime(.001,n+.26);o.connect(q).connect(AC.destination);o.start();o.stop(n+.3)};
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);doigt={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,uv:uvA(e.clientX,e.clientY),d:0};ang=null;if(son&&!AC&&phase!=='intro')audio();const g=G;if(phase!=='geste'||!g)return;const[u,v]=doigt.uv;
 if(g.t==='poser'&&u>0&&u<1&&v>g.y&&v<1.02){lueur(u,v,.07,'255,0,0',.95);onde(u,v);U.eau=[.8,1];const s=HOT.childElementCount;HOT.insertAdjacentHTML('beforeend','<b hidden></b>');lampes.push([u,v]);prg=(s+1)/g.n;prog0(prg);cloche(s+1);eclat=.05;U.nuit=Math.min(.5,prg*.5);if(prg>.99)setTimeout(reussi,600)}
 if(g.t==='frotter')onde(u,v)});
const lampes=[];
cv.addEventListener('pointermove',e=>{if(!doigt)return;const dx=e.clientX-doigt.x,dy=e.clientY-doigt.y;doigt.x=e.clientX;doigt.y=e.clientY;doigt.uv=uvA(e.clientX,e.clientY);const l=Math.hypot(dx,dy);vit=Math.min(2.4,vit+l*.012);const g=phase==='geste'?G:null,k=g&&['tourner','retourner','essuyer','soleil','haut'].includes(g.t)?.25:1;pan[0]=cl(pan[0]-dx/W*1.5*k,-1,1);pan[1]=cl(pan[1]+dy/H*1.1*k,-1,1);if(!g)return;const[u,v]=doigt.uv;
 if(g.t==='haut'){prg=cl(prg-dy/H*2.1);prog0(prg);if(prg>=1){if(g.fx==='aube'){eclat=.5}reussi()}}
 if(g.t==='tourner'||g.t==='retourner'){const c=g.p?deUv(...g.p):[BA[0],BA[1]],a=Math.atan2(e.clientY-c[1],e.clientX-c[0]);if(ang!==null){let d=a-ang;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;if(Math.abs(d)<1){if(g.t==='tourner'){vsw=cl(vsw+d*2.2,-22,22);prg=cl(prg+Math.abs(d)/16);prog0(prg);if(prg>=1)reussi()}else{U.rot-=d*1.25;if(U.rot>Math.PI)U.rot-=2*Math.PI;if(U.rot<-Math.PI)U.rot+=2*Math.PI;prog0(1-Math.abs(U.rot)/Math.PI)}}}ang=a}
 if(g.t==='frotter'){prg=cl(prg+l/(W*2.6));prog0(prg);if(g.lune){U.lum=[u,v];U.lr=.17}if((doigt.d+=l)>26){doigt.d=0;onde(u,v)}if(prg>=1){U.lr=g.lune?U.lr:0;reussi()}}
 if(g.t==='essuyer'){lueur(u,v,.2,'0,255,0',.32);prg=cl(prg+l/(W*3.4));prog0(prg);if(prg>=1)reussi()}
 if(g.t==='soleil'){soleil+=dx/W*.9;prg=cl(prg+Math.abs(dx)/(W*2.6));prog0(prg);if(prg>=1)reussi()}});
const leve=()=>{doigt=null;pan[0]*=.55;pan[1]*=.3};cv.addEventListener('pointerup',leve);cv.addEventListener('pointercancel',leve);cv.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!doigt){pan[0]=(e.clientX/W-.5)*.9;pan[1]=(e.clientY/H-.5)*.7}});
// ————————————————— arc et passage
const COR=$('#cor'),FLE=$('#fle'),VOL=$('#vol');let tirage=null,pull=0;
const corde2=p=>{pull=p;COR.setAttribute('d',`M22 70L195 ${74+p} 368 70`);FLE.setAttribute('transform',`translate(0 ${p})`);AR.querySelector('p').style.opacity=p>4?0:1};
AR.addEventListener('pointerdown',e=>{if(Tr)return;tirage=e.clientY;AR.setPointerCapture(e.pointerId);audio()});AR.addEventListener('pointermove',e=>{if(tirage!==null)corde2(cl((e.clientY-tirage)*.95,0,54))});
AR.addEventListener('pointerup',()=>{if(tirage===null)return;tirage=null;suivant()});AR.addEventListener('pointercancel',()=>{tirage=null;corde2(0)});AR.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();audio();suivant()}};
function suivant(){if(ret){const r=ret;ret=null;return tire(r===19?19:r)}if(phase==='intro')tire(1);else if(cur<18)tire(cur+1);else tire(19)}
async function tire(n,p){if(Tr||phase==='vol')return;const av=phase;phase='vol';const p0=Math.max(pull,34);corde2(p0);if(son&&AC){joue(corde(98,1.2),.55);souffle()}const d=n===19?18:n;charge(d<18?d+1:1).catch(()=>{});
 const r=AR.classList.contains('on')?AR.getBoundingClientRect():{left:W/2-10,width:20,top:H-60,height:60},x0=r.left+r.width/2,y0=r.top+r.height*.35,x1=W>H*1.02?W*.34:W/2,y1=H*.31;hit=[x1,y1];V.style.transition='opacity .25s';V.style.opacity=0;HOT.innerHTML='';
 let s;const pr=charge(d).then(x=>s=x);if(!calm){VOL.style.display='block';FLE.style.visibility='hidden';const a=Math.atan2(x1-x0,y0-y1);VOL.animate([{transform:`translate(${x0}px,${y0}px) rotate(${a}rad) scale(1)`},{transform:`translate(${x1}px,${y1}px) rotate(${a}rad) scale(.06,.05)`}],{duration:460,easing:'cubic-bezier(.25,.6,.5,1)',fill:'forwards'});const t0=performance.now();const vib=q=>{const k=(q-t0)/460;corde2(Math.max(-20,Math.exp(-k*5)*Math.cos(k*24)*p0));if(k<1)requestAnimationFrame(vib)};requestAnimationFrame(vib);await new Promise(o=>setTimeout(o,440))}
 try{await pr}catch(e){V.style.opacity=1;VOL.style.display='none';FLE.style.visibility='';phase=av;corde2(0);return}VOL.style.display='none';arcOn(false);FLE.style.visibility='';grave();vit=2.4;eclat=.1;S1=s;motOn=false;mt=0;libre=n===19;Tr=.001;
 setTimeout(()=>{},0);apres=()=>{cible=null;reset();G=null;n0=d;if(W0)gl.deleteTexture(W0);W0=motTex(d);V.style.opacity=1;pan[0]=pan[1]=0;cur=d;rl0();if(n===19)fin();else if(p){motOn=true;verset(p)}else scene()}}
// ————————————————— roue à faire tourner
const RL=$('#rl'),GRS=$('#gr svg');let ra=0,rv=0,rd=null,ouv=false,rn=1;
const roueDessin=()=>{GRS.innerHTML=`<g>${roueSvg(-1,24,74)}</g><path d="M0-96l7 14h-14z" fill="#fff"/><g class="nb"></g>`};
function roueMaj(){const k=((Math.round(-ra/20)%18)+18)%18+1;GRS.firstChild.setAttribute('transform',`rotate(${ra})`);GRS.querySelector('.nb').innerHTML=GITA.map((c,i)=>{const a=(i*20+ra)*Math.PI/180,s=i+1===k;return`<text x="${Math.sin(a)*62}" y="${-Math.cos(a)*62+5}" text-anchor="middle" font-family="Eczar" font-weight="800" font-size="${s?19:12}" fill="${s?'#fff':'#ffce73'}" stroke="#120b0a" stroke-width="4" paint-order="stroke">${i+1}</text>`}).join('');
 if(k!==rn||!RL.querySelector('.bas').firstChild){rn=k;cloche(k%8,.07);RL.querySelector('.bas').innerHTML=`<h2>${k}. ${GITA[k-1].t[L]}</h2><p class="mot" style="color:var(--or)"><span lang="sa" style="font:400 22px var(--s)">${SCN[k].mot}</span> ${SCN[k].sens[L]}</p><div class="suite"><button data-e="${k}">${t('ent')}</button><button data-e="v">${t('ver')}</button><a href="lire.html">${t('lire')}</a></div>`;
  charge(k).then(s=>{if(ouv&&rn===k&&!Tr){S0=s;n0=k;if(W0)gl.deleteTexture(W0);W0=motTex(k)}}).catch(()=>{})}}
const roueTic=()=>{if(!ouv)return;if(!rd){ra+=rv;rv*=.95;if(Math.abs(rv)<.25){const c=Math.round(ra/20)*20;ra+=(c-ra)*.14}roueMaj()}requestAnimationFrame(roueTic)};
let avant=null;$('#roue').onclick=()=>{if(Tr||phase==='vol')return;avant={s:S0,n:n0,m:motOn};G=null;const gph=phase;avant.p=gph;reset();cible=null;HOT.innerHTML='';ouv=true;ra=-(Math.max(1,cur)-1)*20;rv=calm?0:1.2;rn=0;roueDessin();RL.classList.add('on');motOn=true;audio();roueMaj();requestAnimationFrame(roueTic);RL.querySelector('.x').focus()};
const roueFin=()=>{ouv=false;RL.classList.remove('on')};
const GR=$('#gr'),angD=e=>{const r=GR.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI};
GR.addEventListener('pointerdown',e=>{rd=angD(e);rv=0;GR.setPointerCapture(e.pointerId)});GR.addEventListener('pointermove',e=>{if(rd===null)return;const a=angD(e);let d=a-rd;if(d>180)d-=360;if(d<-180)d+=360;ra+=d;rv=d;rd=a;roueMaj()});for(const k of['pointerup','pointercancel'])GR.addEventListener(k,()=>rd=null);
RL.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.classList.contains('x')){roueFin();S0=avant.s;n0=avant.n;if(W0)gl.deleteTexture(W0);W0=motTex(n0);motOn=avant.m;if(cur&&/geste|fini/.test(phase))scene()}else if(b.dataset.e==='v'){roueFin();pese()}else{const k=+b.dataset.e;roueFin();phase='saut';tire(k)}});
addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelectorAll('.plan.on .x').forEach(b=>b.click())}if(ouv&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){ra+=e.key==='ArrowRight'?-20:20;roueMaj()}});
// ————————————————— choix et texte entier
function pese(){const b=$('#ch');b.firstElementChild.innerHTML=`<button class="x">${t('fer')}</button><h2>${t('pese')}</h2>${ARC.map((a,i)=>`<button class="c" data-i="${i}">${a[L]}</button>`).join('')}`;b.classList.add('on');b.scrollTop=0}
$('#ch').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('#ch').classList.remove('on');if(b.dataset.i){audio();const a=ARC[b.dataset.i];phase='saut';tire(a[2],a)}else if(phase!=='fin'&&cur===0)ouverture()};
async function texte(c){const b=$('#tx');b.firstElementChild.innerHTML=`<button class="x">${t('fer')}</button><h2>${c}. ${GITA[c-1].t[L]}</h2><ol></ol>`;b.classList.add('on');b.scrollTop=0;b.querySelector('.x').focus();try{const v=await vers();b.querySelector('ol').innerHTML=v[c-1].map(x=>`<li><p class="n">${c}.${x[0]}${x[1]?', '+x[1]:''}</p><p class="s" lang="sa">${esc(x[2])} ॥</p><p class="i" lang="sa-Latn">${esc(x[3])}</p></li>`).join('')}catch(e){b.querySelector('ol').innerHTML=`<li>${t('chg')}</li>`}}
$('#tx').onclick=e=>{if(e.target.closest('.x'))$('#tx').classList.remove('on')};
$('#lang').onclick=()=>{L=1-L;ls('gita-lang',L?'en':'fr');rl0();AR.setAttribute('aria-label',t('tir'));for(const x of document.querySelectorAll('.plan .x'))x.textContent=t('fer');if(phase==='intro')ouverture();else if(phase==='geste'){scene()}else if(phase==='fin')fin();else if(phase.startsWith('rep'))reponse(+phase.slice(3));else if(phase==='verset')verset()};
addEventListener('resize',()=>{taille();bandeau()});cv.addEventListener('webglcontextlost',e=>{e.preventDefault();location.reload()});
window.GX={tire,scene,U,get phase(){return phase},get cur(){return cur},reussi};
(async()=>{for(const x of document.querySelectorAll('.plan .x'))x.textContent=t('fer');AR.setAttribute('aria-label',t('tir'));taille();const b=$('#att i');b.style.transition='width 1.2s';b.style.width='70%';
 try{await Promise.race([document.fonts.load('800 100px Eczar','गीता'),new Promise(o=>setTimeout(o,3500))]);S0=await charge(0);W0=motTex(0)}catch(e){$('#att').innerHTML=`<p style="max-width:16em">${t('chg')}<br><a href="lire.html">${t('lire')}</a></p>`;return}
 b.style.width='100%';reset();ouverture();requestAnimationFrame(rendu);$('#att').classList.add('off');charge(1).catch(()=>{});vers().catch(()=>{})})();
}
