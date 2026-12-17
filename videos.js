/* ZINDIEN — section vidéos « Le monde en mouvement » (vidéos libres : Wikimedia Commons et Internet Archive). */
(() => {
  const LANGS = ['fr', 'en', 'ta', 'hi'];
  const i = Math.max(0, LANGS.indexOf(window.SITE_LANG || 'fr'));
  const T = {
    k: ['LE MONDE EN MOUVEMENT', 'THE WORLD IN MOTION', 'இயக்கத்தில் உலகம்', 'चलती दुनिया'],
    t: ['Neuf fêtes, de 1913 à aujourd’hui', 'Nine festivals, from 1913 to today', 'ஒன்பது திருவிழாக்கள், 1913 முதல் இன்று வரை', 'नौ त्योहार, 1913 से आज तक'],
    s: ['Singapour, Paris, New York, Inde : la diaspora et ses fêtes en images animées.', 'Singapore, Paris, New York, India: the diaspora and its festivals in moving pictures.', 'சிங்கப்பூர், பாரிஸ், நியூயார்க், இந்தியா: நகரும் படங்களில் புலம்பெயர் சமூகமும் திருவிழாக்களும்.', 'सिंगापुर, पेरिस, न्यूयॉर्क, भारत: चलती तस्वीरों में प्रवासी समुदाय और उसके त्योहार।'],
    m: ['VIDÉOS LIBRES — WIKIMEDIA COMMONS, INTERNET ARCHIVE', 'FREE VIDEOS — WIKIMEDIA COMMONS, INTERNET ARCHIVE', 'கட்டற்ற காணொளிகள் — WIKIMEDIA COMMONS, INTERNET ARCHIVE', 'मुक्त वीडियो — WIKIMEDIA COMMONS, INTERNET ARCHIVE'],
    pd: ['domaine public', 'public domain', 'பொது உரிமை', 'सार्वजनिक डोमेन'],
    un: ['auteur non indiqué', 'author not stated', 'ஆசிரியர் குறிப்பிடப்படவில்லை', 'लेखक का नाम नहीं'],
    play: ['Lire / mettre en pause', 'Play / pause', 'இயக்கு / நிறுத்து', 'चलाएँ / रोकें']
  };
  const V = [
    { f: 'sgp-1913', n: ['Marche sur le feu, temple Sri Mariamman', 'Fire walk, Sri Mariamman Temple', 'தீமிதி, ஸ்ரீ மாரியம்மன் கோயில்', 'अग्नि-पथ, श्री मरियम्मन मंदिर'], m: ['SINGAPOUR — 1913', 'SINGAPORE — 1913', 'சிங்கப்பூர் — 1913', 'सिंगापुर — 1913'], cr: 'Michael IJsbrand Rogge', lic: 'PD' },
    { f: 'sgp-thaipusam', n: ['Thaipusam', 'Thaipusam', 'தைப்பூசம்', 'थाईपूसम'], m: ['SINGAPOUR', 'SINGAPORE', 'சிங்கப்பூர்', 'सिंगापुर'], cr: 'Hectonichus', lic: 'CC BY-SA 4.0' },
    { f: 'paris-ganesh', n: ['Fête de Ganesh', 'Ganesh festival', 'விநாயகர் ஊர்வலம்', 'गणेश उत्सव'], m: ['PARIS — 2011', 'PARIS — 2011', 'பாரிஸ் — 2011', 'पेरिस — 2011'], cr: 'Coyau, Nablazzz', lic: 'CC BY-SA 3.0' },
    { f: 'ny-holi', n: ['Holi à Ozone Park', 'Holi in Ozone Park', 'ஓசோன் பார்க்கில் ஹோலி', 'ओज़ोन पार्क में होली'], m: ['NEW YORK', 'NEW YORK', 'நியூயார்க்', 'न्यूयॉर्क'], cr: 'Gothamist', lic: 'CC BY 3.0' },
    { f: 'dussehra-idole', n: ['Dussehra : le char de la déesse', 'Dussehra: the goddess’s float', 'தசரா: தெய்வத்தின் ரதம்', 'दशहरा: देवी की झाँकी'], m: ['BELAGAVI, INDE', 'BELAGAVI, INDIA', 'பெலகாவி, இந்தியா', 'बेलगावी, भारत'], cr: 'IA: dussehra-2026-belagavi', lic: 'CC0' },
    { f: 'dussehra-foule', n: ['Dussehra : la foule en fête', 'Dussehra: the festive crowd', 'தசரா: திருவிழாக் கூட்டம்', 'दशहरा: उत्सव की भीड़'], m: ['BELAGAVI, INDE', 'BELAGAVI, INDIA', 'பெலகாவி, இந்தியா', 'बेलगावी, भारत'], cr: 'IA: dussehra-2026-belagavi', lic: 'CC0' },
    { f: 'dussehra-kali', n: ['Dussehra : masques et dévots', 'Dussehra: masks and devotees', 'தசரா: முகமூடிகளும் பக்தர்களும்', 'दशहरा: मुखौटे और भक्त'], m: ['INDE — 2026', 'INDIA — 2026', 'இந்தியா — 2026', 'भारत — 2026'], cr: 'IA: dussehra-2026', lic: 'CC0' },
    { f: 'pongal-bucher', n: ['Pongal : le grand bûcher', 'Pongal: the great bonfire', 'பொங்கல்: பெரிய தீ மேடை', 'पोंगल: विशाल अलाव'], m: ['ANDHRA PRADESH — 2026', 'ANDHRA PRADESH — 2026', 'ஆந்திரப் பிரதேசம் — 2026', 'आंध्र प्रदेश — 2026'], cr: 'BluCox', lic: 'CC BY 4.0' },
    { f: 'diwali-dahod', n: ['Diwali : feux d’artifice', 'Diwali: fireworks', 'தீபாவளி: வாணவேடிக்கை', 'दिवाली: आतिशबाज़ी'], m: ['DAHOD — 2024', 'DAHOD — 2024', 'தாஹோத் — 2024', 'दाहोद — 2024'], cr: 'Aayush Damor', lic: 'CC BY 4.0' }
  ];
  const $ = (s) => document.querySelector(s);
  const sec = $('#videos');
  if (!sec) return;
  $('#zvK').textContent = T.k[i]; $('#zvT').textContent = T.t[i]; $('#zvS').textContent = T.s[i]; $('#zvM').textContent = T.m[i];
  $('#zvGrid').innerHTML = V.map((v) =>
    `<figure><video muted loop playsinline preload="none" poster="videos/${v.f}.jpg" aria-label="${v.n[i]}" title="${T.play[i]}"><source src="videos/${v.f}.mp4" type="video/mp4"></video>` +
    `<figcaption>${v.n[i]}<span class="mono">${v.m[i]}</span><small class="mono">${v.cr.startsWith('IA:') ? T.un[i] : v.cr} · ${v.lic === 'PD' ? T.pd[i] : v.lic}</small></figcaption></figure>`
  ).join('');
  const vids = [...sec.querySelectorAll('video')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  vids.forEach((v) => v.addEventListener('click', () => (v.paused ? v.play() : v.pause())));
  if (still || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.preload = 'auto'; e.target.play().catch(() => {}); } else e.target.pause();
  }), { threshold: 0.35 });
  vids.forEach((v) => io.observe(v));
})();
