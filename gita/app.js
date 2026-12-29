{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ls=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){return null}};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let L=ls('gita-lang')==='en'||(ls('gita-lang')===null&&!/^fr/i.test(navigator.language||'fr'))?1:0,V=null,cur=0,arcI=0;
const load=()=>V?Promise.resolve(V):fetch('verses.json').then(r=>r.json()).then(j=>V=j);
const T={
 h1p:["Deux armées se font face. Un guerrier pose son arc. Pendant 18 chapitres, le temps s’arrête.","Two armies face each other. A warrior lays down his bow. For 18 chapters, time stands still."],
 go1:["Commencer la lecture","Start reading"],go2:["Recevoir un verset","Receive a verse"],
 vh:["Quatre voix","Four voices"],vp:["La Gita est un dialogue raconté. Un roi aveugle demande ce qui se passe, un témoin voit tout de loin, et au milieu du champ, un homme parle à son ami.","The Gita is a dialogue being told. A blind king asks what is happening, a witness sees everything from afar, and in the middle of the field a man talks to his friend."],
 ask:["Arjuna demande","Arjuna asks"],spk:["Krishna parle, sans qu’on lui demande","Krishna speaks, unasked"],
 mm:["Mot à mot","Word by word"],full:["Les {n} versets en sanskrit","All {n} verses in Sanskrit"],cop:["Copier","Copy"],copd:["Verset copié","Verse copied"],copx:["Copie refusée par le navigateur","The browser refused to copy"],
 eye:["Garde le doigt appuyé pour ouvrir l’œil divin","Press and hold to open the divine eye"],kal:["Je suis le Temps","I am Time"],
 tour:["Retourner l’arbre","Turn the tree"],bou:["Ne bouge plus.","Stay still."],cal:["Voilà. La flamme ne vacille plus.","There. The flame no longer flickers."],
 fin:["Mon trouble est détruit, la mémoire m’est revenue, par ta grâce. Je suis debout, mes doutes sont partis. Je ferai ce que tu dis.","My confusion is gone, memory has returned to me, by your grace. I stand firm, free of doubt. I will do as you say."],finr:["Arjuna, 18.73. Le temps reprend.","Arjuna, 18.73. Time resumes."],
 ah:["Tends l’arc","Draw the bow"],ap:["Dis ce qui te pèse, ou tire la corde au hasard : vers la gauche, puis lâche. La flèche te ramène un verset.","Say what weighs on you, or draw the string at random: pull left, then release. The arrow brings you back a verse."],
 mh:["Peints par des mains humaines","Painted by human hands"],mp:["Depuis des siècles, des peintres indiens racontent cette guerre. Ces sept œuvres sont vraies ; elles sont conservées au musée d’art de Cleveland.","For centuries, Indian painters have told this war. These seven works are real; they are kept at the Cleveland Museum of Art."],
 yh:["Le voyage du texte","The journey of the text"],sh:["Continuer le voyage","Keep travelling"],
 dh:["Les 18 chapitres","The 18 chapters"],snd:["Son","Sound"],sndc:["Couper","Mute"],res:["Reprendre au chapitre ","Resume at chapter "]};
const t=k=>T[k][L];
const VOIX=[["Dhritarashtra",["Le roi aveugle. Il pose la première question, et ne dira plus un mot.","The blind king. He asks the first question, and never speaks again."]],["Sanjaya",["Son conducteur de char. Il a reçu le don de voir la bataille à distance, et il raconte.","His charioteer. He was given the gift of seeing the battle from afar, and he tells it."]],["Arjuna",["Le meilleur archer du monde. Il doute, il questionne, il insiste.","The best archer in the world. He doubts, he asks, he insists."]],["Krishna",["Son ami, qui tient les rênes. Il est bien plus que cela.","His friend, who holds the reins. He is far more than that."]]];
const VOY=[[["200 av. – 200 apr. J.-C.","200 BCE – 200 CE"],["Dates souvent proposées par les chercheurs pour la composition de la Gita. La tradition, elle, la place au moment même de la guerre.","Dates often proposed by scholars for the composition of the Gita. Tradition places it at the very moment of the war."]],["1785",["Charles Wilkins publie à Londres la première traduction anglaise, préparée à Bénarès avec l’aide du pandit Kashinatha.","Charles Wilkins publishes the first English translation in London, prepared in Benares with the help of the pandit Kashinatha."]],["1787",["La version de Wilkins est traduite en français.","Wilkins’s version is translated into French."]],["1861",["Émile Burnouf publie à Paris une traduction française.","Émile Burnouf publishes a French translation in Paris."]],["1885",["Edwin Arnold en fait un poème anglais, The Song Celestial.","Edwin Arnold turns it into an English poem, The Song Celestial."]]];
const vers=(c,n)=>V&&V[c-1].find(x=>x[0]===n);
const KEY={};// versets clés affichés sans attendre le gros fichier : remplis dès son arrivée
const card=(c,n,tr,extra='')=>`<div class="vs" data-c="${c}" data-n="${n}"><p class="dv" lang="sa"></p><p class="ia" lang="sa-Latn"></p><p class="tr">${esc(tr)}</p>${extra}<div class="rf"><span>Bhagavad Gita ${c}.${n}</span><button data-copy>${t('cop')}</button></div></div>`;
const fill=()=>{if(V)$$('.vs').forEach(e=>{const x=vers(+e.dataset.c,+e.dataset.n);e.querySelector('.dv').textContent=x[2]+' ॥';e.querySelector('.ia').textContent=x[3]})};
const spokes=(r0,r1,hl)=>`<circle r="${r1+3}" fill="none" stroke="#f4c86a" stroke-width="4"/><circle r="${r0}" fill="none" stroke="#f4c86a" stroke-width="3"/>`+Array.from({length:18},(_,i)=>`<path d="M0 ${-r0}V${-r1}" transform="rotate(${i*20})" stroke="${i===hl?'#ff7a2f':'#f4c86a'}" stroke-width="${i===hl?6:2}"/>`).join('');
function draw(){
 document.documentElement.lang=L?'en':'fr';
 for(const k of['go1','go2','ah','ap','mh','mp','dh'])$('#'+k).textContent=t(k);$('#h1p').textContent=t('h1p');
 const last=+ls('gita-ch');if(last>1){$('#go1').textContent=t('res')+last;$('#go1').href='#ch'+last}
 $('#lang').textContent=L?'FR':'EN';$('#lang').setAttribute('aria-label',L?'Passer en français':'Switch to English');sndL();
 $('#voixin').innerHTML=`<h2>${t('vh')}</h2><p class="lead">${t('vp')}</p><ol>${VOIX.map(([n,d])=>`<li><b>${n}</b><p>${d[L]}</p></li>`).join('')}</ol>`;
 $('#chs').innerHTML=GITA.map(c=>`<section class="ch" id="ch${c.n}"><div class="im"><img src="img/ch${String(c.n).padStart(2,'0')}.webp" alt="${esc(c.alt[L])}" loading="lazy" decoding="async">${c.n===11?`<div class="veil"></div><canvas class="suns"></canvas><p class="oeil">${t('eye')}</p><p class="kal"><span lang="sa">कालोऽस्मि</span>${t('kal')}</p>`:c.n===6?`<div class="fx omb"></div><div class="fx lue"></div><p class="leg" id="calme"></p>`:c.n===15?`<button class="tour">${t('tour')}</button>`:c.n===18?`<svg class="fx vol" viewBox="0 0 460 40" aria-hidden="true">${$('#fl').innerHTML.replaceAll('#4a1d0c','#fff1d6').replaceAll('#33140a','#fff1d6')}</svg>`:''}</div>
<div class="tt"><header><div class="no">${c.n}</div><h2>${c.t[L]}</h2><p class="sk" lang="sa-Latn">${c.sk}</p></header>
<blockquote class="q ${c.who==='Arjuna'?'ar':'kr'}"><p>${L?'“':'« '}${c.q[L]}${L?'”':' »'}</p><footer>${c.who==='Arjuna'?t('ask'):t('spk')}, ${c.qr}</footer></blockquote>
<div class="rep">${(L?c.ae:c.a).map(p=>`<p>${p}</p>`).join('')}</div>${card(c.n,c.k,c.tr[L])}
<details><summary>${t('mm')}</summary><dl class="mm">${c.w.split('|').map(w=>w.split('=')).map(w=>`<dt lang="sa-Latn">${w[0]}</dt><dd>${w[1+L]}</dd>`).join('')}</dl></details>
<details data-full="${c.n}"><summary>${t('full').replace('{n}',c.v)}</summary><ol class="full"></ol></details></div></section>`).join('');
 $('#fin').innerHTML=`<p class="dv" lang="sa">नष्टो मोहः स्मृतिर्लब्धा\nत्वत्प्रसादान्मयाच्युत</p><p class="f">${t('fin')}</p><small>${t('finr')}</small>`;
 $('#pk').innerHTML=ARC.map((a,i)=>`<button data-i="${i}" aria-pressed="${i===arcI}">${a[L]}</button>`).join('');show(arcI);
 $('#sv').setAttribute('aria-label',L?'A bow facing the sun. Pull and release to shoot.':'Un arc face au soleil. Tire et lâche pour envoyer la flèche.');
 $('#gal').innerHTML=MUSEE.map(m=>`<figure><img src="img/${m[0]}.webp" alt="${esc(m[1+L])}" loading="lazy"><figcaption><b>${m[1+L]}</b>${m[3+L]}. Cleveland Museum of Art, ${m[5]}.</figcaption></figure>`).join('');
 $('#gp').setAttribute('aria-label',L?'Previous':'Précédent');$('#gn').setAttribute('aria-label',L?'Next':'Suivant');
 $('#voyin').innerHTML=`<h2 class="h2">${t('yh')}</h2><ol>${VOY.map(([d,x])=>`<li><b>${Array.isArray(d)?d[L]:d}</b><p>${x[L]}</p></li>`).join('')}</ol>`;
 $('#sitin').innerHTML=`<h2 class="h2">${t('sh')}</h2><div class="two"><a href="../ramayana/"><h3>Ramayana</h3><p>${L?'The whole journey of Rama, step by step on an old map.':'Tout le voyage de Rama, étape par étape, sur une carte ancienne.'}</p><img src="img/rama.webp" alt="" loading="lazy"></a><a href="../globe.html"><h3>ZINDIEN</h3><p>${L?'Spin the globe: the Indians of the world, country by country.':'Fais tourner le globe : les Indiens du monde, pays par pays.'}</p><svg viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb627"/><stop offset="1" stop-color="#e4007c"/></linearGradient></defs><circle cx="20" cy="20" r="19" fill="url(#lg)"/><path d="M7 24h26l-4 6H11z" fill="#fff"/><path d="M20 8v15M20 9l9 12h-9z" fill="#fff" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg></a></div>`;
 $('#piedin').innerHTML=L?`<h2>Sources</h2><p>Sanskrit text: 701 verses, from the open data set of the gita/gita project. Many editions count 700, because they leave out the first verse of chapter 13. Transliteration is computed from the Devanagari.</p><p>Translations and summaries were written for this site with the help of an AI, from the Sanskrit and its word-by-word glosses. They are a doorway, not an authority: for study, compare with a published translation or ask a teacher.</p><p>The chapter paintings and the opening image are AI-generated with Canva. The seven works in “${t('mh')}” are real, from the Cleveland Museum of Art (CC0). Dates: E. J. Sharpe, R. H. Davis, Cambridge University Press.</p><p>Folklore Inde, 2026.</p>`
 :`<h2>Sources</h2><p>Texte sanskrit : 701 versets, d’après les données ouvertes du projet gita/gita. Beaucoup d’éditions en comptent 700, car elles laissent de côté le premier verset du chapitre 13. La translittération est calculée à partir de la devanagari.</p><p>Les traductions et les résumés ont été écrits pour ce site avec l’aide d’une IA, à partir du sanskrit et de son mot à mot. C’est une porte d’entrée, pas une autorité : pour étudier, compare avec une traduction publiée ou demande à un maître.</p><p>Les peintures des chapitres et l’image d’ouverture sont générées par IA avec Canva. Les sept œuvres de « ${t('mh')} » sont vraies, musée d’art de Cleveland (CC0). Dates : E. J. Sharpe, R. H. Davis, Cambridge University Press.</p><p>Folklore Inde, 2026.</p>`;
 $('.ls').innerHTML=GITA.map(c=>`<li><button data-go="${c.n}"><b>${c.n}</b><span>${c.t[L]}</span></button></li>`).join('');
 $('#dlg .x').setAttribute('aria-label',L?'Close':'Fermer');$('#roue').setAttribute('aria-label',t('dh'));
 fill();eye();fx();paint(true);
}
const toast=m=>{const e=$('#to');e.textContent=m;e.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove('on'),1800)};
// ——— défilement : la flèche et la poussière n'avancent que si tu lis ———
const cv=$('#dust'),cx=cv.getContext('2d');let P=[],W=0,H=0;
const size=()=>{const r=cv.getBoundingClientRect();W=cv.width=r.width;H=cv.height=r.height;const n=Math.min(150,W*H/4500|0);let s=7;const R=()=>(s=s*16807%2147483647)/2147483647;P=Array.from({length:n},()=>[R()*W,R()*H,.6+R()*2.2,.3+R()*.9])};
const dust=y=>{cx.clearRect(0,0,W,H);cx.fillStyle='#fff3d8';for(const[p,q,r,k]of P){cx.globalAlpha=.25+k*.45;cx.beginPath();cx.arc((p+y*k*.55)%W,(q+H-y*k*.22%H)%H,r,0,7);cx.fill()}cx.globalAlpha=1};
let tick=0,lastY=-1;
function paint(force){tick=0;const y=scrollY,vh=innerHeight;if(y===lastY&&!force)return;lastY=y;
 $('#top').classList.toggle('on',y>vh*.7);
 if(y<vh*1.4){dust(calm?0:y);if(!calm)$('#fl').style.transform=`translateX(${y*.9}px)`}
 const a=$('#ch1').offsetTop,b=$('#fin').offsetTop,p=Math.max(0,Math.min(1,(y-a)/(b-a)));$('#fil i').style.width=p*100+'%';$('#fil svg').style.left=p*100+'%';
 let c=0;for(const s of $$('.ch')){const r=s.getBoundingClientRect();if(r.top<vh*.5)c=+s.id.slice(2);if(!calm&&s.id!=='ch11'&&r.top<vh&&r.bottom>0){const im=s.querySelector('.im img'),h=s.querySelector('.im').getBoundingClientRect();im.style.transform=`translateY(${-Math.max(0,Math.min(1,(vh-h.top)/(vh+h.height)))*10.7}%)`}}
 if(c!==cur||force){cur=c;if(c&&y<b)ls('gita-ch',c);const w=$('#roue svg');w.innerHTML=spokes(17,42,c-1);w.style.transform=`rotate(${-(c-1)*20}deg)`;$('#roue b').textContent=c||''}}
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(()=>paint())},{passive:true});
addEventListener('resize',()=>{size();paint(true)});
// ——— roue ———
$('#roue').onclick=()=>{const g=$('.gr');g.innerHTML=`<svg viewBox="-100 -100 200 200" aria-hidden="true">${spokes(22,64,cur-1)}</svg>`+GITA.map((c,i)=>{const a=i*20*Math.PI/180;return`<button data-go="${c.n}" class="${c.n===cur?'c':''}" aria-label="${c.n}. ${esc(c.t[L])}" style="left:${50+44*Math.sin(a)}%;top:${50-44*Math.cos(a)}%">${c.n}</button>`}).join('');$('#dlg').showModal();$('#dlg').scrollTop=0};
$('#dlg').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('#dlg').close();if(b.dataset.go)$('#ch'+b.dataset.go).scrollIntoView({behavior:'instant'})};
// ——— clics communs ———
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;const c=b.closest('.vs');try{await navigator.clipboard.writeText(['.dv','.ia','.tr'].map(s=>c.querySelector(s).textContent).join('\n\n')+`\n\nBhagavad Gita ${c.dataset.c}.${c.dataset.n}`);toast(t('copd'))}catch(x){toast(t('copx'))}});
document.addEventListener('toggle',async e=>{const d=e.target;if(!d.dataset||!d.dataset.full||!d.open)return;const o=d.querySelector('.full');if(o.children.length)return;try{await load()}catch(x){o.innerHTML=`<li>${L?'The text could not load. Reload the page.':'Le texte n’a pas pu se charger. Recharge la page.'}</li>`;return}
 const c=+d.dataset.full,k=GITA[c-1].k;o.innerHTML=V[c-1].map(x=>`<li${x[0]===k?' class="k"':''}><small>${c}.${x[0]}${x[1]?' · '+x[1]:''}</small><p class="d" lang="sa">${esc(x[2])} ॥</p><p class="i" lang="sa-Latn">${esc(x[3])}</p></li>`).join('')},true);
$('#lang').onclick=()=>{const id=cur?'ch'+cur:null,o=id?$('#'+id).getBoundingClientRect().top:0;L=1-L;ls('gita-lang',L?'en':'fr');draw();if(id)scrollTo({top:$('#'+id).offsetTop-o,behavior:'instant'})};
// ——— chapitre 11 : l'œil divin ———
function eye(){const im=$('#ch11 .im'),c=im.querySelector('.suns'),x=c.getContext('2d');let v=1,hold=false,run=0,vu=false;
 const rays=()=>{c.width=im.clientWidth;c.height=im.clientHeight;const w=c.width,h=c.height,o=1-v;x.globalCompositeOperation='lighter';if(o<=.02||o>=.995)return;const n=o*90|0;for(let i=0;i<n;i++){const a=i*2.39996,r=Math.sqrt(i)*w*.062,px=w/2+Math.cos(a)*r,py=h*.34+Math.sin(a)*r*1.25,s=w*.05*(1-o*.5);const g=x.createRadialGradient(px,py,0,px,py,s);g.addColorStop(0,`rgba(255,236,180,${.75*(1-o)+.05})`);g.addColorStop(1,'rgba(255,140,50,0)');x.fillStyle=g;x.fillRect(px-s,py-s,2*s,2*s)}};
 const step=()=>{v=Math.max(0,Math.min(1,v+(hold?-.011:vu?0:.016)));im.style.setProperty('--v',v);rays();if(v===0&&!vu){vu=true;im.classList.add('vu');boom()}run=(hold&&v>0)||(!vu&&v<1)?requestAnimationFrame(step):0};
 const on=e=>{if(vu)return;hold=true;if(!run)run=requestAnimationFrame(step)},off=()=>{hold=false};
 im.addEventListener('pointerdown',on);for(const k of['pointerup','pointercancel','pointerleave'])im.addEventListener(k,off);im.addEventListener('contextmenu',e=>e.preventDefault());
 im.tabIndex=0;im.setAttribute('role','button');im.setAttribute('aria-label',t('eye'));im.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();on()}};im.onkeyup=off;
 if(calm){im.onclick=()=>{v=0;vu=true;im.style.setProperty('--v',0);im.classList.add('vu')}}}
// ——— effets : 6 la flamme se calme si tu t'arrêtes, 15 l'arbre se retourne, 18 la flèche part ———
let vit=0,fy=scrollY,fr=0,still=0;
function flamme(){fr=0;const im=$('#ch6 .im'),r=im.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight){vit=0;return}const n=performance.now()/1000;vit*=.965;const k=Math.min(1,vit/30),w=Math.sin(n*31)*.5+Math.sin(n*17.3)*.5;
 im.querySelector('.omb').style.opacity=k*(.36+.24*w);im.querySelector('.lue').style.transform=`translate(${w*k*7}%,${-k*3}%) scale(${1+.03*Math.sin(n*1.6)+k*w*.22})`;
 const c=$('#calme'),q=k<.06;if(q!==still){still=q;c.textContent=q?t('cal'):t('bou')}fr=requestAnimationFrame(flamme)}
let io=null;function fx(){$('#calme').textContent=t('bou');still=null;$('#ch15 .tour').onclick=()=>$('#ch15 .im').classList.toggle('r');if(io)io.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('go',e.isIntersecting)),{threshold:.55});io.observe($('#ch18 .im'))}
addEventListener('scroll',()=>{vit=Math.min(60,vit+Math.abs(scrollY-fy)*.35);fy=scrollY;if(!fr&&!calm)fr=requestAnimationFrame(flamme)},{passive:true});
// ——— arc ———
const CO=$('#cor'),FL=$('#fle'),SN=$('#sn');let drag=null,pull=0,fly=false;
const setP=p=>{pull=p;CO.setAttribute('d',`M92 34L${92-p} 112 92 190`);FL.setAttribute('transform',`translate(${-p} 0)`)};
function show(i){arcI=i;const a=ARC[i];$$('#pk button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));SN.textContent=a[2]+'.'+a[3];$('#rs').innerHTML=card(a[2],a[3],a[4+L],`<p class="mot">${a[6+L]}</p>`);fill()}
function shoot(i){if(fly)return;if(calm){show(i);return}fly=true;const p0=Math.max(pull,46);setP(p0);twang();const t0=performance.now();SN.textContent='';
 const f=n=>{const k=Math.min(1,(n-t0)/420),d=-p0+k*(150+p0);FL.setAttribute('transform',`translate(${d} ${-Math.sin(k*Math.PI)*16})`);const o=Math.exp(-k*6)*Math.cos(k*26)*p0*.5;CO.setAttribute('d',`M92 34L${92-o} 112 92 190`);if(k<1)return requestAnimationFrame(f);
  const s=$('#ecl');s.innerHTML=Array.from({length:18},(_,j)=>`<path d="M318 60V44" stroke="#fff1c9" stroke-width="4" stroke-linecap="round" transform="rotate(${j*20} 318 112)"/>`).join('');s.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(1.5)'}],{duration:700,easing:'ease-out',fill:'forwards'});s.style.transformOrigin='318px 112px';show(i);setTimeout(()=>{setP(0);fly=false},500)};requestAnimationFrame(f)}
const alea=()=>{let i;do i=Math.random()*ARC.length|0;while(i===arcI);return i};
const st=$('#st');st.addEventListener('pointerdown',e=>{if(fly)return;drag=e.clientX;st.setPointerCapture(e.pointerId)});
st.addEventListener('pointermove',e=>{if(drag!==null)setP(Math.max(0,Math.min(66,(drag-e.clientX)*400/st.clientWidth*1.1)))});
const rel=()=>{if(drag===null)return;drag=null;pull>18?shoot(alea()):pull>3?setP(0):shoot(alea())};st.addEventListener('pointerup',rel);st.addEventListener('pointercancel',()=>{drag=null;setP(0)});
$('#pk').onclick=e=>{const b=e.target.closest('button');if(b){if(st.getBoundingClientRect().top<60)scrollTo({top:st.getBoundingClientRect().top+scrollY-80,behavior:calm?'auto':'smooth'});shoot(+b.dataset.i)}};
// ——— galerie ———
const gal=$('#gal'),go=d=>{const f=[...gal.children],m=gal.scrollLeft+gal.clientWidth/2;let i=f.findIndex(x=>x.offsetLeft-gal.offsetLeft+x.offsetWidth>m);i=Math.max(0,Math.min(f.length-1,(i<0?f.length-1:i)+d));const x=f[i];gal.scrollTo({left:x.offsetLeft-gal.offsetLeft-(gal.clientWidth-x.offsetWidth)/2,behavior:calm?'auto':'smooth'})};
$('#gp').onclick=()=>go(-1);$('#gn').onclick=()=>go(1);gal.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(e.key==='ArrowRight'?1:-1)}};
// ——— son : tanpura calculé (cordes pincées), rien à télécharger ———
let AC=null,bourdon=null,son=false;function sndL(){$('#snd').textContent=son?t('sndc'):t('snd');$('#snd').setAttribute('aria-pressed',son)}
const corde=(f,dur,sr)=>{const n=sr*dur|0,o=new Float32Array(n),N=Math.round(sr/f),b=new Float32Array(N);for(let i=0;i<N;i++)b[i]=Math.random()*2-1;for(let k=0;k<3;k++)for(let i=1;i<N;i++)b[i]=(b[i]+b[i-1])/2;for(let i=0;i<n;i++){const j=i%N,x=b[j];o[i]=x*Math.min(1,i/200);b[j]=(x+b[(j+1)%N])*.4995}return o};
function twang(){if(!son)return;const b=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);b.copyToChannel(corde(98,1,AC.sampleRate),0);const s=AC.createBufferSource(),g=AC.createGain();g.gain.value=.5;s.buffer=b;s.connect(g).connect(AC.destination);s.start()}
function boom(){if(!son)return;const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.frequency.setValueAtTime(110,n);o.frequency.exponentialRampToValueAtTime(36,n+2.4);g.gain.setValueAtTime(.5,n);g.gain.exponentialRampToValueAtTime(.001,n+3);o.connect(g).connect(AC.destination);o.start();o.stop(n+3)}
$('#snd').onclick=()=>{son=!son;try{if(!AC)AC=new(window.AudioContext||webkitAudioContext)();if(son){AC.resume();const sr=AC.sampleRate,D=6.4,b=AC.createBuffer(1,sr*D|0,sr),d=b.getChannelData(0);[[103.83,0],[138.59,1.5],[138.9,2.9],[69.3,4.3]].forEach(([f,at])=>{const c=corde(f,6,sr),o=at*sr|0;for(let i=0;i<c.length;i++)d[(o+i)%d.length]+=c[i]*.5});bourdon=AC.createBufferSource();const g=AC.createGain();g.gain.setValueAtTime(0,AC.currentTime);g.gain.linearRampToValueAtTime(.3,AC.currentTime+1.5);bourdon.buffer=b;bourdon.loop=true;bourdon.connect(g).connect(AC.destination);bourdon.start()}else if(bourdon){bourdon.stop();bourdon=null}}catch(e){son=false}sndL()};
size();draw();load().then(fill).catch(()=>{});
}
