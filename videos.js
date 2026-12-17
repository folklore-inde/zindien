/* ZINDIEN — section vidéos « Le monde en mouvement » (vidéos libres de Wikimedia Commons). */
(() => {
  const LANGS = ['fr', 'en', 'ta', 'hi'];
  const i = Math.max(0, LANGS.indexOf(window.SITE_LANG || 'fr'));
  const T = {
    k: ['LE MONDE EN MOUVEMENT', 'THE WORLD IN MOTION', 'இயக்கத்தில் உலகம்', 'चलती दुनिया'],
    t: ['Quatre fêtes, de 1913 à aujourd’hui', 'Four festivals, from 1913 to today', 'நான்கு திருவிழாக்கள், 1913 முதல் இன்று வரை', 'चार त्योहार, 1913 से आज तक'],
    s: ['Singapour, Paris, New York : la diaspora en images animées.', 'Singapore, Paris, New York: the diaspora in moving pictures.', 'சிங்கப்பூர், பாரிஸ், நியூயார்க்: நகரும் படங்களில் புலம்பெயர் சமூகம்.', 'सिंगापुर, पेरिस, न्यूयॉर्क: चलती तस्वीरों में प्रवासी समुदाय।'],
    m: ['VIDÉOS — WIKIMEDIA COMMONS', 'VIDEOS — WIKIMEDIA COMMONS', 'காணொளிகள் — WIKIMEDIA COMMONS', 'वीडियो — WIKIMEDIA COMMONS'],
    pd: ['domaine public', 'public domain', 'பொது உரிமை', 'सार्वजनिक डोमेन']
  };
  const V = [
    { f: 'sgp-1913', n: ['Marche sur le feu, temple Sri Mariamman', 'Fire walk, Sri Mariamman Temple', 'தீமிதி, ஸ்ரீ மாரியம்மன் கோயில்', 'अग्नि-पथ, श्री मरियम्मन मंदिर'], m: ['SINGAPOUR — 1913', 'SINGAPORE — 1913', 'சிங்கப்பூர் — 1913', 'सिंगापुर — 1913'], cr: 'Michael IJsbrand Rogge', lic: 'PD' },
    { f: 'sgp-thaipusam', n: ['Thaipusam', 'Thaipusam', 'தைப்பூசம்', 'थाईपूसम'], m: ['SINGAPOUR', 'SINGAPORE', 'சிங்கப்பூர்', 'सिंगापुर'], cr: 'Hectonichus', lic: 'CC BY-SA 4.0' },
    { f: 'paris-ganesh', n: ['Fête de Ganesh', 'Ganesh festival', 'விநாயகர் ஊர்வலம்', 'गणेश उत्सव'], m: ['PARIS — 2011', 'PARIS — 2011', 'பாரிஸ் — 2011', 'पेरिस — 2011'], cr: 'Coyau, Nablazzz', lic: 'CC BY-SA 3.0' },
    { f: 'ny-holi', n: ['Holi à Ozone Park', 'Holi in Ozone Park', 'ஓசோன் பார்க்கில் ஹோலி', 'ओज़ोन पार्क में होली'], m: ['NEW YORK', 'NEW YORK', 'நியூயார்க்', 'न्यूयॉर्क'], cr: 'Gothamist', lic: 'CC BY 3.0' }
  ];
  const $ = (s) => document.querySelector(s);
  const sec = $('#videos');
  if (!sec) return;
  $('#zvK').textContent = T.k[i]; $('#zvT').textContent = T.t[i]; $('#zvS').textContent = T.s[i]; $('#zvM').textContent = T.m[i];
  $('#zvGrid').innerHTML = V.map((v) =>
    `<figure><video muted loop playsinline preload="metadata" poster="videos/${v.f}.jpg" aria-label="${v.n[i]}"><source src="videos/${v.f}.mp4" type="video/mp4"></video>` +
    `<figcaption>${v.n[i]}<span class="mono">${v.m[i]}</span><small class="mono">${v.cr} · ${v.lic === 'PD' ? T.pd[i] : v.lic}</small></figcaption></figure>`
  ).join('');
  const vids = [...sec.querySelectorAll('video')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  vids.forEach((v) => v.addEventListener('click', () => (v.paused ? v.play() : v.pause())));
  if (still || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause();
  }), { threshold: 0.35 });
  vids.forEach((v) => io.observe(v));
})();
