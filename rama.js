/* ZINDIEN — section « Ramayana » : relie la vitrine à la carte du Ramayana (artefact séparé). */
(() => {
  const LANGS = ['fr', 'en', 'ta', 'hi'];
  const i = Math.max(0, LANGS.indexOf(window.SITE_LANG || 'fr'));
  const URL_RAMA = 'ramayana/';
  const T = {
    k: ['UNE HISTOIRE QUI A VOYAGÉ', 'A STORY THAT TRAVELLED', 'பயணம் செய்த ஒரு கதை', 'एक कहानी जो सफ़र पर निकली'],
    t: ['Ramayana', 'Ramayana', 'இராமாயணம்', 'रामायण'],
    s: ['Tout le Ramayana en 28 étapes, de la naissance de Rama à son départ, sur une carte ancienne. Chaque sceau rouge ouvre une histoire.',
        'The whole Ramayana in 28 stops, from Rama’s birth to his departure, on an old map. Each red seal opens a story.',
        'ராமனின் பிறப்பு முதல் அவன் விடைபெறும் வரை, முழு இராமாயணம் 28 நிறுத்தங்களில், ஒரு பழைய வரைபடத்தில். ஒவ்வொரு சிவப்பு முத்திரையும் ஒரு கதையைத் திறக்கும்.',
        'राम के जन्म से उनके प्रस्थान तक, पूरी रामायण 28 पड़ावों में, एक पुराने नक्शे पर। हर लाल मुहर एक कहानी खोलती है।'],
    b: ['Ouvrir la carte →', 'Open the map →', 'வரைபடத்தைத் திற →', 'नक्शा खोलें →'],
    n: ['Là où les Indiens sont partis, le Ramayana est parti avec eux : à Maurice, en Guadeloupe, à Trinidad ou à Bali, on le récite encore.',
        'Where Indians went, the Ramayana went with them: in Mauritius, Guadeloupe, Trinidad or Bali, it is still recited.',
        'இந்தியர்கள் சென்ற இடமெல்லாம் ராமாயணமும் சென்றது: மொரீஷியஸ், குவாதலூப், டிரினிடாட், பாலி எங்கும் இன்றும் ஓதப்படுகிறது.',
        'जहाँ भारतीय गए, रामायण भी साथ गई: मॉरीशस, ग्वादलूप, त्रिनिदाद या बाली में आज भी उसका पाठ होता है।'],
    c: ['Ouvre dans un nouvel onglet', 'Opens in a new tab', 'புதிய தாவலில் திறக்கும்', 'नए टैब में खुलता है'],
    d: ['RAMAYANA', 'RAMAYANA', 'ராமாயணம்', 'रामायण']
  };
  const imgs = [['images/rama-pont.jpg', 'Le pont vers Lanka', 'The bridge to Lanka', 'இலங்கைக்கு பாலம்', 'लंका का सेतु'],
                ['images/rama-char.jpg', 'Le char du voyage', 'The chariot', 'தேர்', 'रथ'],
                ['images/rama-lanka.jpg', 'La bataille de Lanka', 'The battle of Lanka', 'இலங்கைப் போர்', 'लंका का युद्ध']];
  const host = document.getElementById('videos');
  if (!host) return;
  const sec = document.createElement('section');
  sec.id = 'rama'; sec.className = 'zr';
  sec.innerHTML = `<style>
.zr{padding:0 max(5vw,16px) 22vh;position:relative;z-index:1}
.zr-head{text-align:center;margin-bottom:6vh}
.zr-box{max-width:1240px;margin:0 auto;display:grid;grid-template-columns:1.2fr 1fr;gap:clamp(18px,3vw,44px);align-items:stretch}
.zr-pics{display:grid;grid-template-columns:2fr 1fr;grid-template-rows:1fr 1fr;gap:12px;min-height:420px}
.zr-pics figure{margin:0;overflow:hidden;border-radius:3px;background:#000;position:relative}
.zr-pics figure:first-child{grid-row:1/3}
.zr-pics img{width:100%;height:100%;object-fit:cover;filter:sepia(.25) saturate(.95);transition:transform .8s var(--ease-out),filter .5s}
.zr-pics figure:hover img{transform:scale(1.05);filter:none}
.zr-pics figcaption{position:absolute;left:10px;bottom:8px;right:10px;font-family:var(--mono);font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:#fff;text-shadow:0 1px 6px #000}
.zr-side{display:flex;flex-direction:column;justify-content:center;gap:22px;padding:clamp(8px,2vw,28px)}
.zr-side p{font-size:clamp(17px,1.5vw,21px);line-height:1.4}
.zr-btn{align-self:flex-start;display:inline-flex;align-items:center;gap:10px;padding:16px 26px;border-radius:999px;background:var(--lime);color:var(--lime-ink);font-family:var(--mono);font-size:13px;letter-spacing:.05em;text-transform:uppercase;transition:transform .3s var(--ease-out)}
.zr-btn:hover{transform:translateY(-3px)}
.zr-btn:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
@media(max-width:820px){.zr-box{grid-template-columns:1fr}.zr-pics{min-height:300px}}
@media(prefers-reduced-motion:reduce){.zr-pics img{transition:none}}
</style>
<header class="zr-head"><p class="mono ash">${T.k[i]}</p><h2 class="coll-title">${T.t[i]}</h2><p class="coll-sub">${T.s[i]}</p><p class="mono ash">${T.d[i]} — 28</p></header>
<div class="zr-box"><div class="zr-pics">${imgs.map((m) => `<figure><img src="${m[0]}" alt="${m[1 + i]}" loading="lazy"><figcaption>${m[1 + i]}</figcaption></figure>`).join('')}</div>
<div class="zr-side"><p>${T.n[i]}</p><a class="zr-btn" href="${URL_RAMA}" target="_blank" rel="noopener">${T.b[i]}</a><p class="mono ash">${T.c[i]}</p></div></div>`;
  host.after(sec);

  // lien dans le menu flottant
  const nav = document.querySelector('.dock-nav');
  if (nav) {
    const a = document.createElement('a');
    a.className = 'dock-link mono'; a.href = URL_RAMA; a.target = '_blank'; a.rel = 'noopener';
    a.textContent = T.t[i].toUpperCase();
    nav.appendChild(a);
  }
})();
