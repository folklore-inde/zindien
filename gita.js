/* ZINDIEN — section « Bhagavad Gita » : relie la vitrine à l'expérience interactive (dossier gita/).
   Réutilise les styles .zr définis par rama.js : à charger après lui. */
(() => {
  const LANGS = ['fr', 'en', 'ta', 'hi'];
  const i = Math.max(0, LANGS.indexOf(window.SITE_LANG || 'fr'));
  const URL_GITA = 'gita/';
  const T = {
    k: ['UN DIALOGUE AVANT LA BATAILLE', 'A DIALOGUE BEFORE THE BATTLE', 'போருக்கு முன் ஓர் உரையாடல்', 'युद्ध से पहले एक संवाद'],
    t: ['Bhagavad Gita', 'Bhagavad Gita', 'பகவத் கீதை', 'भगवद्गीता'],
    s: ['Prenez la place d’Arjuna dans 18 tableaux peints, un par chapitre. Chaque tableau demande un geste, puis Krishna répond.',
        'Take Arjuna’s place in 18 painted scenes, one per chapter. Each scene asks for a gesture, then Krishna answers.',
        '18 ஓவியங்களில் அர்ஜுனனின் இடத்தில் நில்லுங்கள், அத்தியாயத்துக்கு ஒன்று. ஒவ்வொன்றும் ஒரு செயலைக் கேட்கும், பிறகு கிருஷ்ணர் பதிலளிப்பார்.',
        '18 चित्रों में अर्जुन की जगह लीजिए, हर अध्याय का एक चित्र। हर चित्र एक क्रिया माँगता है, फिर कृष्ण उत्तर देते हैं।'],
    d: ['18 CHAPITRES', '18 CHAPTERS', '18 அத்தியாயங்கள்', '18 अध्याय'],
    n: ['Entre deux armées, Arjuna baisse son arc : il ne veut pas combattre les siens. Krishna, qui conduit son char, lui parle. Le texte sanskrit complet est là, à lire aussi.',
        'Between two armies, Arjuna lowers his bow: he does not want to fight his own family. Krishna, his charioteer, speaks to him. The full Sanskrit text is there to read too.',
        'இரு படைகளுக்கு நடுவே அர்ஜுனன் வில்லைத் தாழ்த்துகிறான்: தன் உறவினருடன் போரிட அவன் விரும்பவில்லை. அவனது தேரோட்டியான கிருஷ்ணர் அவனிடம் பேசுகிறார். முழு சமஸ்கிருத உரையும் படிக்கக் கிடைக்கும்.',
        'दो सेनाओं के बीच अर्जुन धनुष झुका देता है: वह अपनों से लड़ना नहीं चाहता। उसके सारथी कृष्ण उससे बात करते हैं। पूरा संस्कृत पाठ भी पढ़ने के लिए है।'],
    b: ['Entrer dans la Gita →', 'Enter the Gita →', 'கீதைக்குள் செல் →', 'गीता में प्रवेश करें →'],
    c: ['Ouvre dans un nouvel onglet', 'Opens in a new tab', 'புதிய தாவலில் திறக்கும் (பிரெஞ்சு, ஆங்கிலம்)', 'नए टैब में खुलता है (फ़्रेंच और अंग्रेज़ी में)'],
    m: ['GITA', 'GITA', 'கீதை', 'गीता']
  };
  const imgs = [['images/gita-char.jpg', '50% 62%', 'Krishna et Arjuna sur le char', 'Krishna and Arjuna on the chariot', 'தேரில் கிருஷ்ணரும் அர்ஜுனனும்', 'रथ पर कृष्ण और अर्जुन'],
                ['images/gita-arjuna.jpg', '40% 12%', 'Le doute d’Arjuna', 'Arjuna’s doubt', 'அர்ஜுனனின் தயக்கம்', 'अर्जुन की दुविधा'],
                ['images/gita-forme.jpg', '50% 12%', 'La forme universelle', 'The universal form', 'விசுவரூபம்', 'विश्वरूप']];
  const host = document.getElementById('rama') || document.getElementById('videos');
  if (!host) return;
  const sec = document.createElement('section');
  sec.id = 'gita'; sec.className = 'zr';
  sec.innerHTML = `<header class="zr-head"><p class="mono ash">${T.k[i]}</p><h2 class="coll-title">${T.t[i]}</h2><p class="coll-sub">${T.s[i]}</p><p class="mono ash">${T.d[i]}</p></header>
<div class="zr-box"><div class="zr-pics">${imgs.map((m) => `<figure><img src="${m[0]}" alt="${m[2 + i]}" loading="lazy" style="object-position:${m[1]}"><figcaption>${m[2 + i]}</figcaption></figure>`).join('')}</div>
<div class="zr-side"><p>${T.n[i]}</p><a class="zr-btn" href="${URL_GITA}" target="_blank" rel="noopener">${T.b[i]}</a><p class="mono ash">${T.c[i]}</p></div></div>`;
  host.after(sec);

  // lien dans le menu flottant
  const nav = document.querySelector('.dock-nav');
  if (nav) {
    const a = document.createElement('a');
    a.className = 'dock-link mono'; a.href = URL_GITA; a.target = '_blank'; a.rel = 'noopener';
    a.textContent = T.m[i];
    nav.appendChild(a);
  }
})();
