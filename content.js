/* ZINDIEN — vitrine Site Immersif. Seul window.SITE_CONTENT est à modifier.
   Les images sont locales, dans images/ (voir les noms ci-dessous). */

// lien du globe : relatif sur GitHub (marche quel que soit le nom du compte), lien claude.ai sinon
const ZGLOBE = /claudeusercontent\.com$/.test(location.hostname) ? "https://claude.ai/artifact/JFt5dYDdXV4zNJV4sscaJ6" : "globe.html";

window.SITE_CONTENT = {

  brand: {
    name: 'ZINDIEN',
    title: 'ZINDIEN — Les Indiens du monde, pays par pays',
    description: 'ZINDIEN, les Indiens du monde : faites tourner la Terre, touchez un pays et découvrez ses temples, ses fêtes, sa cuisine et son histoire indienne.',
    kicker: 'ZINDIEN — LES INDIENS DU MONDE, DEPUIS LA GUADELOUPE',
    copyright: '© 2026 — LE MOULE, GUADELOUPE',
    signature: 'FAIT EN GUADELOUPE',
    socials: [
      { label: 'OUVRIR LE GLOBE ↗', url: ZGLOBE }
    ]
  },

  nav: { proof: 'PAYS', universes: 'GLOBE', cta: 'CONTACT' },

  hook: {
    line1: 'Faites tourner la Terre,',
    line2a: 'touchez un',
    line2b: 'pays.',
    image: 'images/hero.jpg',
    imageAlt: 'Une fête indienne de la diaspora, couleurs et lumières',
    floaters: [
      'images/fl-01.jpg', 'images/fl-02.jpg', 'images/fl-03.jpg', 'images/fl-04.jpg', 'images/fl-05.jpg',
      'images/fl-06.jpg', 'images/fl-07.jpg', 'images/fl-08.jpg', 'images/fl-09.jpg', 'images/fl-10.jpg'
    ]
  },

  positioning: 'Les Indiens du monde, pays par pays.',

  manifesto: {
    text: 'Des Antilles aux îles du Pacifique, des millions de familles portent une part de l’Inde. ZINDIEN rassemble leurs temples, leurs fêtes et leur cuisine sur [[un seul globe]]. Chaque pays y raconte sa propre histoire indienne.'
  },

  proof: {
    layout: 'masonry',
    kicker: 'VINGT ESCALES',
    title: 'Une même origine, vingt histoires',
    sub: 'Chaque pays a reçu l’Inde à sa façon, et l’a faite sienne.',
    meta: 'VINGT PAYS — 1834 → AUJOURD’HUI · CHIFFRES : MEA',
    projects: [
      { img: 'images/pr-1.jpg', title: 'Guadeloupe', meta: 'ANTILLES — DEPUIS 1854' },
      { img: 'images/pr-2.jpg', title: 'Martinique', meta: 'ANTILLES — DEPUIS 1853' },
      { img: 'images/pr-3.jpg', title: 'Maurice', meta: 'OCÉAN INDIEN — DEPUIS 1834' },
      { img: 'images/pr-4.jpg', title: 'La Réunion', meta: 'OCÉAN INDIEN — XIXE SIÈCLE' },
      { img: 'images/pr-5.jpg', title: 'Trinité-et-Tobago', meta: 'CARAÏBES — DEPUIS 1845' },
      { img: 'images/pr-6.jpg', title: 'Guyana', meta: 'AMÉRIQUE DU SUD — DEPUIS 1838' },
      { img: 'images/pr-7.jpg', title: 'Afrique du Sud', meta: 'NATAL — DEPUIS 1860' },
      { img: 'images/pr-8.jpg', title: 'Fidji', meta: 'PACIFIQUE — DEPUIS 1879' },
      { img: 'img/ind/ind-5-meenakshi-temple-madurai-india.jpg', title: 'Inde', meta: 'ASIE — LE POINT DE DÉPART' },
      { img: 'img/usa/usa-1-74th-street-east-sidewalk-between-37th-ave-and-37t.jpg', title: 'États-Unis', meta: 'AMÉRIQUE DU NORD — 6,1 MILLIONS' },
      { img: 'img/are/are-0-baps-shri-swaminarayan-hindu-mandir-night-view.jpg', title: 'Émirats arabes unis', meta: 'GOLFE — 4,3 MILLIONS' },
      { img: 'img/can/can-0-gerrard-street-toronto.jpg', title: 'Canada', meta: 'AMÉRIQUE DU NORD — 3,2 MILLIONS' },
      { img: 'img/mys/mys-0-gombak-selangor-batu-caves-01.jpg', title: 'Malaisie', meta: 'ASIE DU SUD-EST — 2,9 MILLIONS' },
      { img: 'img/chap/lka-religion.jpg', title: 'Sri Lanka', meta: 'ASIE DU SUD — 1,6 MILLION' },
      { img: 'img/gbr/gbr-0-neasden-baps-shri-swaminarayan-hindu-mandir-geogra.jpg', title: 'Royaume-Uni', meta: 'EUROPE — 1,3 MILLION' },
      { img: 'img/chap/aus-religion.jpg', title: 'Australie', meta: 'OCÉANIE — 846 000' },
      { img: 'img/sgp/sgp-2-sri-mariamman-temple-singapore-3-amk.jpg', title: 'Singapour', meta: 'ASIE DU SUD-EST — 483 000' },
      { img: 'img/sur/sur-1-lalla-rookh-complex-3.jpg', title: 'Suriname', meta: 'AMÉRIQUE DU SUD — DEPUIS 1873' },
      { img: 'img/chap/ken-religion.jpg', title: 'Kenya', meta: 'AFRIQUE DE L’EST — 80 000' },
      { img: 'img/chap/fra-religion.jpg', title: 'France', meta: 'EUROPE — 109 000' }
    ],
    features: []
  },

  motto: {
    kicker: 'CE QUI GUIDE CHAQUE PAGE',
    words: [
      { word: 'Mémoire', hint: 'Les traversées, les noms, les familles.' },
      { word: 'Fête', hint: 'Les tambours, les lampes, les couleurs.' },
      { word: 'Partage', hint: 'Une culture qui se transmet à table.' }
    ]
  },

  universes: {
    introA: 'Un',
    introB: 'globe,',
    introC: '3 gestes.',
    cta: 'Ouvrir le globe →',
    image: 'images/process.jpg',
    items: [
      { name: 'Tourner', meta: 'GESTE — 01', desc: 'Faites pivoter la Terre du doigt. Les pays où vivent des familles indiennes s’allument.' },
      { name: 'Toucher', meta: 'GESTE — 02', desc: 'Touchez un pays. Sa fiche s’ouvre, avec ses chiffres et ses couleurs.' },
      { name: 'Découvrir', meta: 'GESTE — 03', desc: 'Temples, fêtes, cuisine, histoire : chaque thème a son dessin animé et ses sources.' }
    ]
  },

  testimonial: {
    kicker: 'DIASPORA INDIENNE DANS LE MONDE',
    figure: '35',
    unit: 'M',
    quote: 'Derrière chaque pays allumé sur le globe, il y a des familles qui ont gardé leurs fêtes et leurs recettes pendant des générations.',
    author: 'ZINDIEN — LE PROJET'
  },

  objections: {
    items: ['Pas de clichés.', 'Pas de frontières.', 'Pas d’oubli.'],
    finale: 'Juste nos',
    pill: 'racines.'
  },

  contact: {
    kicker: 'UNE HISTOIRE À PARTAGER ?',
    email: 'zindien.contact@gmail.com',
    reassurance: 'PHOTOS, FÊTES, RECETTES, SOUVENIRS : CHAQUE PAYS COMPTE'
  },

  trail: [
    'images/tr-01.jpg', 'images/tr-02.jpg', 'images/tr-03.jpg', 'images/tr-04.jpg', 'images/tr-05.jpg',
    'images/tr-06.jpg', 'images/tr-07.jpg', 'images/tr-08.jpg', 'images/tr-09.jpg', 'images/tr-10.jpg',
    'images/tr-11.jpg', 'images/tr-12.jpg', 'images/tr-13.jpg', 'images/tr-14.jpg', 'images/tr-15.jpg',
    'images/tr-16.jpg', 'images/tr-17.jpg', 'images/tr-18.jpg', 'images/tr-19.jpg', 'images/tr-20.jpg'
  ]
};

/* ═══ AJOUT ZINDIEN — 4 langues : fr (ci-dessus), en, ta, hi ═══
   Langue choisie par #fr / #en / #ta / #hi dans l'adresse, puis par le
   dernier choix du visiteur, puis par la langue de son navigateur. */
window.SITE_I18N = {
  en: {
    brand: {
      title: 'ZINDIEN — Indians of the world, country by country',
      description: 'ZINDIEN, Indians of the world: spin the Earth, tap a country and discover its temples, festivals, food and Indian history.',
      kicker: 'ZINDIEN — INDIANS OF THE WORLD, FROM GUADELOUPE',
      signature: 'MADE IN GUADELOUPE',
      socials: [{ label: 'OPEN THE GLOBE ↗' }]
    },
    nav: { proof: 'COUNTRIES', universes: 'GLOBE', cta: 'CONTACT' },
    hook: { line1: 'Spin the Earth,', line2a: 'touch a', line2b: 'country.', imageAlt: 'Oil lamps lit for an Indian festival of the diaspora' },
    positioning: 'Indians of the world, country by country.',
    manifesto: { text: 'From the Antilles to the Pacific islands, millions of families carry a part of India. ZINDIEN gathers their temples, festivals and food on [[a single globe]]. Each country tells its own Indian story.' },
    proof: {
      kicker: 'TWENTY STOPS', title: 'One origin, twenty stories',
      sub: 'Each country received India in its own way, and made it its own.',
      meta: 'TWENTY COUNTRIES — 1834 → TODAY · FIGURES: MEA',
      projects: [
        { title: 'Guadeloupe', meta: 'ANTILLES — SINCE 1854' },
        { title: 'Martinique', meta: 'ANTILLES — SINCE 1853' },
        { title: 'Mauritius', meta: 'INDIAN OCEAN — SINCE 1834' },
        { title: 'Réunion', meta: 'INDIAN OCEAN — 19TH CENTURY' },
        { title: 'Trinidad and Tobago', meta: 'CARIBBEAN — SINCE 1845' },
        { title: 'Guyana', meta: 'SOUTH AMERICA — SINCE 1838' },
        { title: 'South Africa', meta: 'NATAL — SINCE 1860' },
        { title: 'Fiji', meta: 'PACIFIC — SINCE 1879' },
        { title: 'India', meta: 'ASIA — WHERE IT BEGAN' },
        { title: 'United States', meta: 'NORTH AMERICA — 6.1 MILLION' },
        { title: 'United Arab Emirates', meta: 'GULF — 4.3 MILLION' },
        { title: 'Canada', meta: 'NORTH AMERICA — 3.2 MILLION' },
        { title: 'Malaysia', meta: 'SOUTHEAST ASIA — 2.9 MILLION' },
        { title: 'Sri Lanka', meta: 'SOUTH ASIA — 1.6 MILLION' },
        { title: 'United Kingdom', meta: 'EUROPE — 1.3 MILLION' },
        { title: 'Australia', meta: 'OCEANIA — 846,000' },
        { title: 'Singapore', meta: 'SOUTHEAST ASIA — 483,000' },
        { title: 'Suriname', meta: 'SOUTH AMERICA — SINCE 1873' },
        { title: 'Kenya', meta: 'EAST AFRICA — 80,000' },
        { title: 'France', meta: 'EUROPE — 109,000' }
      ]
    },
    motto: {
      kicker: 'WHAT GUIDES EVERY PAGE',
      words: [
        { word: 'Memory', hint: 'Crossings, names, families.' },
        { word: 'Festival', hint: 'Drums, lamps, colours.' },
        { word: 'Sharing', hint: 'A culture passed on at the table.' }
      ]
    },
    universes: {
      introA: 'One', introB: 'globe,', introC: '3 gestures.', cta: 'Open the globe →',
      items: [
        { name: 'Spin', meta: 'GESTURE — 01', desc: 'Turn the Earth with your finger. Countries where Indian families live light up.' },
        { name: 'Tap', meta: 'GESTURE — 02', desc: 'Tap a country. Its card opens, with its figures and its colours.' },
        { name: 'Discover', meta: 'GESTURE — 03', desc: 'Temples, festivals, food, history: each theme has its own animated drawing and its sources.' }
      ]
    },
    testimonial: {
      kicker: 'INDIAN DIASPORA WORLDWIDE',
      quote: 'Behind every country lit up on the globe, there are families who kept their festivals and recipes alive for generations.',
      author: 'ZINDIEN — THE PROJECT'
    },
    objections: { items: ['No clichés.', 'No borders.', 'No forgetting.'], finale: 'Just our', pill: 'roots.' },
    contact: { kicker: 'A STORY TO SHARE?', reassurance: 'PHOTOS, FESTIVALS, RECIPES, MEMORIES: EVERY COUNTRY COUNTS' }
  },

  ta: {
    brand: {
      title: 'ZINDIEN — உலக இந்தியர்கள், நாடு நாடாக',
      description: 'ZINDIEN: பூமியைச் சுழற்றி, ஒரு நாட்டைத் தொட்டு, அதன் கோயில்கள், திருவிழாக்கள், உணவு, இந்திய வரலாற்றைக் கண்டறியுங்கள்.',
      kicker: 'ZINDIEN — உலக இந்தியர்கள், குவாதலூப்பிலிருந்து',
      copyright: '© 2026 — லெ மூல், குவாதலூப்',
      signature: 'குவாதலூப்பில் உருவானது',
      socials: [{ label: 'உருண்டையைத் திற ↗' }]
    },
    nav: { proof: 'நாடுகள்', universes: 'உருண்டை', cta: 'தொடர்பு' },
    hook: { line1: 'பூமியைச் சுழற்றுங்கள்,', line2a: 'ஒரு நாட்டைத்', line2b: 'தொடுங்கள்.', imageAlt: 'புலம்பெயர் இந்தியர்களின் திருவிழாவுக்கு ஏற்றிய அகல் விளக்குகள்' },
    positioning: 'உலக இந்தியர்கள், நாடு நாடாக.',
    manifesto: { text: 'ஆன்டிலீஸ் தீவுகள் முதல் பசிபிக் தீவுகள் வரை, லட்சக்கணக்கான குடும்பங்கள் இந்தியாவின் ஒரு பகுதியைத் தம்முடன் சுமந்து வாழ்கின்றன. அவர்களின் கோயில்கள், திருவிழாக்கள், உணவு அனைத்தையும் ZINDIEN [[ஒரே உருண்டையில்]] ஒன்றிணைக்கிறது. ஒவ்வொரு நாடும் தன் இந்திய வரலாற்றைத் தானே சொல்கிறது.' },
    proof: {
      kicker: 'இருபது நிறுத்தங்கள்', title: 'ஒரே வேர், இருபது கதைகள்',
      sub: 'ஒவ்வொரு நாடும் இந்தியாவைத் தன் வழியில் ஏற்று, தனதாக்கிக் கொண்டது.',
      meta: 'இருபது நாடுகள் — 1834 → இன்று · எண்ணிக்கை: MEA',
      projects: [
        { title: 'குவாதலூப்', meta: 'ஆன்டிலீஸ் — 1854 முதல்' },
        { title: 'மார்டினிக்', meta: 'ஆன்டிலீஸ் — 1853 முதல்' },
        { title: 'மொரீஷியஸ்', meta: 'இந்தியப் பெருங்கடல் — 1834 முதல்' },
        { title: 'ரீயூனியன்', meta: 'இந்தியப் பெருங்கடல் — 19ஆம் நூற்றாண்டு' },
        { title: 'டிரினிடாட் & டொபாகோ', meta: 'கரீபியன் — 1845 முதல்' },
        { title: 'கயானா', meta: 'தென் அமெரிக்கா — 1838 முதல்' },
        { title: 'தென்னாப்பிரிக்கா', meta: 'நடால் — 1860 முதல்' },
        { title: 'பிஜி', meta: 'பசிபிக் — 1879 முதல்' },
        { title: 'இந்தியா', meta: 'ஆசியா — தொடக்கப் புள்ளி' },
        { title: 'அமெரிக்கா', meta: 'வட அமெரிக்கா — 61 லட்சம்' },
        { title: 'ஐக்கிய அரபு எமிரேட்ஸ்', meta: 'வளைகுடா — 43 லட்சம்' },
        { title: 'கனடா', meta: 'வட அமெரிக்கா — 32 லட்சம்' },
        { title: 'மலேசியா', meta: 'தென்கிழக்கு ஆசியா — 29 லட்சம்' },
        { title: 'இலங்கை', meta: 'தெற்காசியா — 16 லட்சம்' },
        { title: 'ஐக்கிய இராச்சியம்', meta: 'ஐரோப்பா — 13 லட்சம்' },
        { title: 'ஆஸ்திரேலியா', meta: 'ஓசியானியா — 8.5 லட்சம்' },
        { title: 'சிங்கப்பூர்', meta: 'தென்கிழக்கு ஆசியா — 4.8 லட்சம்' },
        { title: 'சுரினாம்', meta: 'தென் அமெரிக்கா — 1873 முதல்' },
        { title: 'கென்யா', meta: 'கிழக்கு ஆப்பிரிக்கா — 80,000' },
        { title: 'பிரான்ஸ்', meta: 'ஐரோப்பா — 1.1 லட்சம்' }
      ]
    },
    motto: {
      kicker: 'ஒவ்வொரு பக்கத்தையும் வழிநடத்துவது',
      words: [
        { word: 'நினைவு', hint: 'கடல் பயணங்கள், பெயர்கள், குடும்பங்கள்.' },
        { word: 'திருவிழா', hint: 'மேளங்கள், தீபங்கள், வண்ணங்கள்.' },
        { word: 'பகிர்வு', hint: 'உணவு மேசையில் கைமாறும் பண்பாடு.' }
      ]
    },
    universes: {
      introA: 'ஒரு', introB: 'உருண்டை,', introC: '3 அசைவுகள்.', cta: 'உருண்டையைத் திறக்க →',
      items: [
        { name: 'சுழற்று', meta: 'அசைவு — 01', desc: 'விரலால் பூமியைச் சுழற்றுங்கள். இந்தியக் குடும்பங்கள் வாழும் நாடுகள் ஒளிரும்.' },
        { name: 'தொடு', meta: 'அசைவு — 02', desc: 'ஒரு நாட்டைத் தொடுங்கள். அதன் அட்டை எண்களுடனும் வண்ணங்களுடனும் திறக்கும்.' },
        { name: 'கண்டறி', meta: 'அசைவு — 03', desc: 'கோயில்கள், திருவிழாக்கள், உணவு, வரலாறு: ஒவ்வொரு தலைப்புக்கும் தனி அசைவோவியமும் ஆதாரங்களும் உண்டு.' }
      ]
    },
    testimonial: {
      kicker: 'உலகெங்கும் இந்திய வம்சாவளியினர்', figure: '3.5', unit: 'கோடி',
      quote: 'உருண்டையில் ஒளிரும் ஒவ்வொரு நாட்டுக்குப் பின்னாலும், தலைமுறை தலைமுறையாகத் தங்கள் திருவிழாக்களையும் சமையலையும் காத்து வந்த குடும்பங்கள் உள்ளன.',
      author: 'ZINDIEN — திட்டம்'
    },
    objections: { items: ['பழகிய பிம்பங்கள் இல்லை.', 'எல்லைகள் இல்லை.', 'மறதி இல்லை.'], finale: 'நம்', pill: 'வேர்கள் மட்டுமே.' },
    contact: { kicker: 'பகிர ஒரு கதை உள்ளதா?', reassurance: 'புகைப்படங்கள், திருவிழாக்கள், சமையல், நினைவுகள்: ஒவ்வொரு நாடும் முக்கியம்' }
  },

  hi: {
    brand: {
      title: 'ZINDIEN — दुनिया के भारतीय, देश-दर-देश',
      description: 'ZINDIEN: धरती को घुमाइए, किसी देश को छुइए और उसके मंदिर, त्योहार, खान-पान और भारतीय इतिहास जानिए।',
      kicker: 'ZINDIEN — दुनिया के भारतीय, ग्वादलूप से',
      copyright: '© 2026 — ले मूल, ग्वादलूप',
      signature: 'ग्वादलूप में बना',
      socials: [{ label: 'ग्लोब खोलें ↗' }]
    },
    nav: { proof: 'देश', universes: 'ग्लोब', cta: 'संपर्क' },
    hook: { line1: 'धरती को घुमाइए,', line2a: 'किसी देश को', line2b: 'छुइए।', imageAlt: 'प्रवासी भारतीयों के त्योहार पर जलाए गए दीये' },
    positioning: 'दुनिया के भारतीय, देश-दर-देश।',
    manifesto: { text: 'एंटीलीज़ से लेकर प्रशांत के द्वीपों तक, लाखों परिवार अपने भीतर भारत का एक अंश लिए जीते हैं। ZINDIEN उनके मंदिरों, त्योहारों और खान-पान को [[एक ही ग्लोब]] पर लाता है। हर देश अपनी भारतीय कहानी खुद सुनाता है।' },
    proof: {
      kicker: 'बीस पड़ाव', title: 'एक ही जड़, बीस कहानियाँ',
      sub: 'हर देश ने भारत को अपने ढंग से अपनाया और उसे अपना बना लिया।',
      meta: 'बीस देश — 1834 → आज · आँकड़े: MEA',
      projects: [
        { title: 'ग्वादलूप', meta: 'एंटीलीज़ — 1854 से' },
        { title: 'मार्टीनिक', meta: 'एंटीलीज़ — 1853 से' },
        { title: 'मॉरीशस', meta: 'हिंद महासागर — 1834 से' },
        { title: 'रियूनियन', meta: 'हिंद महासागर — 19वीं सदी' },
        { title: 'त्रिनिदाद और टोबैगो', meta: 'कैरिबियन — 1845 से' },
        { title: 'गयाना', meta: 'दक्षिण अमेरिका — 1838 से' },
        { title: 'दक्षिण अफ़्रीका', meta: 'नटाल — 1860 से' },
        { title: 'फ़िजी', meta: 'प्रशांत — 1879 से' },
        { title: 'भारत', meta: 'एशिया — जहाँ से शुरुआत हुई' },
        { title: 'अमेरिका', meta: 'उत्तरी अमेरिका — 61 लाख' },
        { title: 'संयुक्त अरब अमीरात', meta: 'खाड़ी — 43 लाख' },
        { title: 'कनाडा', meta: 'उत्तरी अमेरिका — 32 लाख' },
        { title: 'मलेशिया', meta: 'दक्षिण-पूर्व एशिया — 29 लाख' },
        { title: 'श्रीलंका', meta: 'दक्षिण एशिया — 16 लाख' },
        { title: 'ब्रिटेन', meta: 'यूरोप — 13 लाख' },
        { title: 'ऑस्ट्रेलिया', meta: 'ओशिनिया — 8.5 लाख' },
        { title: 'सिंगापुर', meta: 'दक्षिण-पूर्व एशिया — 4.8 लाख' },
        { title: 'सूरीनाम', meta: 'दक्षिण अमेरिका — 1873 से' },
        { title: 'केन्या', meta: 'पूर्वी अफ़्रीका — 80,000' },
        { title: 'फ़्रांस', meta: 'यूरोप — 1.1 लाख' }
      ]
    },
    motto: {
      kicker: 'हर पन्ने की राह',
      words: [
        { word: 'स्मृति', hint: 'समुद्री यात्राएँ, नाम, परिवार।' },
        { word: 'उत्सव', hint: 'ढोल, दीये, रंग।' },
        { word: 'साझा', hint: 'थाली पर आगे बढ़ती संस्कृति।' }
      ]
    },
    universes: {
      introA: 'एक', introB: 'ग्लोब,', introC: '3 इशारे।', cta: 'ग्लोब खोलें →',
      items: [
        { name: 'घुमाइए', meta: 'इशारा — 01', desc: 'उंगली से धरती घुमाइए। जिन देशों में भारतीय परिवार रहते हैं, वे जगमगा उठते हैं।' },
        { name: 'छुइए', meta: 'इशारा — 02', desc: 'किसी देश को छुइए। उसका कार्ड अपने आँकड़ों और रंगों के साथ खुल जाता है।' },
        { name: 'जानिए', meta: 'इशारा — 03', desc: 'मंदिर, त्योहार, खान-पान, इतिहास: हर विषय का अपना एनिमेशन और अपने स्रोत हैं।' }
      ]
    },
    testimonial: {
      kicker: 'दुनिया भर में भारतीय प्रवासी', figure: '3.5', unit: 'करोड़',
      quote: 'ग्लोब पर जगमगाते हर देश के पीछे ऐसे परिवार हैं जिन्होंने पीढ़ियों तक अपने त्योहार और अपने व्यंजन सँभाले रखे।',
      author: 'ZINDIEN — परियोजना'
    },
    objections: { items: ['घिसी-पिटी छवियाँ नहीं।', 'कोई सरहद नहीं।', 'कोई भुलावा नहीं।'], finale: 'बस हमारी', pill: 'जड़ें।' },
    contact: { kicker: 'साझा करने को कोई कहानी है?', reassurance: 'तस्वीरें, त्योहार, व्यंजन, यादें: हर देश मायने रखता है' }
  }
};

(() => {
  const LANGS = ['fr', 'en', 'ta', 'hi'];
  // anciens liens du globe (…/zindien/#Pays) : on les renvoie vers globe.html
  const h0 = (location.hash || '').slice(1);
  if (h0 && !LANGS.includes(h0)) { location.replace('globe.html' + location.hash); return; }
  let lang = (location.hash || '').slice(1);
  if (!LANGS.includes(lang)) {
    try { lang = localStorage.getItem('zlang') || ''; } catch (e) { lang = ''; }
  }
  if (!LANGS.includes(lang)) {
    const nav = (navigator.language || 'fr').slice(0, 2);
    lang = LANGS.includes(nav) ? nav : 'fr';
  }
  try { localStorage.setItem('zlang', lang); } catch (e) {}
  window.SITE_LANG = lang;
  document.documentElement.lang = lang;

  // fusion : objets champ par champ, tableaux d'objets par position
  const merge = (base, over) => {
    if (Array.isArray(over)) {
      if (!Array.isArray(base) || typeof over[0] !== 'object') return over;
      return base.map((b, i) => (over[i] ? merge(b, over[i]) : b));
    }
    if (over && typeof over === 'object') {
      const out = { ...base };
      Object.keys(over).forEach((k) => { out[k] = merge(base ? base[k] : undefined, over[k]); });
      return out;
    }
    return over;
  };
  if (lang !== 'fr') window.SITE_CONTENT = merge(window.SITE_CONTENT, window.SITE_I18N[lang]);

  // polices tamoule et devanagari (Google Fonts)
  if (lang === 'ta' || lang === 'hi') {
    const fam = lang === 'ta' ? 'Noto Sans Tamil' : 'Noto Sans Devanagari';
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=' + fam.replace(/ /g, '+') + ':wght@300;400;500&display=swap';
    document.head.appendChild(link);
    const st = document.createElement('style');
    st.textContent = `html[lang="${lang}"]{--sans:'Bricolage Grotesque','${fam}',ui-sans-serif,sans-serif;--mono:'DM Mono','${fam}',ui-monospace,monospace}`;
    document.head.appendChild(st);
  }

  // sélecteur de langue
  const st2 = document.createElement('style');
  st2.textContent = `.zlang{position:fixed;right:12px;bottom:12px;z-index:60;display:flex;gap:2px;padding:4px;border-radius:999px;background:var(--white,#1a1915);border:1px solid color-mix(in srgb,currentColor 18%,transparent);box-shadow:0 6px 20px rgba(0,0,0,.25)}
.zlang a{display:grid;place-items:center;min-width:44px;height:36px;padding:0 10px;border-radius:999px;text-decoration:none;color:inherit;font:500 13px/1 var(--mono);letter-spacing:.02em}
.zlang a[aria-current]{background:var(--lime);color:var(--lime-ink)}
.zlang a:focus-visible{outline:2px solid var(--lime);outline-offset:2px}
@media(max-width:480px){.zlang{right:8px;bottom:8px}.zlang a{min-width:40px;padding:0 8px;font-size:12px}}`;
  document.head.appendChild(st2);
  const sw = document.createElement('nav');
  sw.className = 'zlang';
  sw.setAttribute('aria-label', 'Langue / Language');
  sw.innerHTML = [['fr', 'FR', 'Français'], ['en', 'EN', 'English'], ['ta', 'தமிழ்', 'தமிழ்'], ['hi', 'हिन्दी', 'हिन्दी']]
    .map(([c, t, l]) => `<a href="#${c}" lang="${c}" title="${l}"${c === lang ? ' aria-current="true"' : ''}>${t}</a>`).join('');
  document.body.appendChild(sw);
  window.addEventListener('hashchange', () => {
    const h = location.hash.slice(1);
    if (LANGS.includes(h) && h !== window.SITE_LANG) {
      try { localStorage.setItem('zlang', h); } catch (e) {}
      location.reload();
    }
  });
})();

/* ═══════════════════════════════════════════════════════════
   INJECTION — NE PAS MODIFIER (remplit le DOM avant app.js)
   ═══════════════════════════════════════════════════════════ */
(() => {
  const C = window.SITE_CONTENT;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const set = (sel, txt) => { const el = $(sel); if (el) el.textContent = txt; };

  document.title = C.brand.title;
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', C.brand.description);

  // chrome
  set('.loader-wordmark', C.brand.name);
  set('.dock-wordmark', C.brand.name);
  set('.dock-link[href="#travaux"]', C.nav.proof);
  set('.dock-link[href="#explorer"]', C.nav.universes);
  set('.dock-cta', C.nav.cta);

  // 1 · accroche
  set('#heroKicker', C.brand.kicker);
  set('#heroLine1', C.hook.line1);
  const hls = $$('#heroLine2 .hl');
  if (hls.length === 2) { hls[0].textContent = C.hook.line2a; hls[1].textContent = C.hook.line2b; }
  const g1 = $('#grow1 img');
  if (g1) { g1.src = C.hook.image; g1.alt = C.hook.imageAlt; }
  $$('.floaters .fl img').forEach((img, i) => { if (C.hook.floaters[i]) img.src = C.hook.floaters[i]; });

  // 2 · positionnement (un span par mot)
  const intro = $('#spotIntro');
  if (intro) intro.innerHTML = C.positioning.split(' ').map((w) => `<span>${w}</span>`).join(' ');

  // 3 · démarche
  const fill = $('#fillText');
  if (fill) {
    fill.innerHTML = C.manifesto.text.replace(
      /\[\[(.+?)\]\]/,
      '<span class="boxed" id="boxedPhrase">$1<svg class="box-svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path id="boxPath" d="M50,6 C88,4 98,22 97,50 C96,82 76,96 49,95 C16,94 3,76 4,48 C5,18 20,7 50,6 Z"/></svg></span>'
    );
  }

  // 4 · preuve : masonry (8 photos) ou bento (4 features big/tall/tall/big)
  const head = $$('.coll-head > *');
  if (head.length === 4) {
    head[0].textContent = C.proof.kicker;
    head[1].textContent = C.proof.title;
    head[2].textContent = C.proof.sub;
    head[3].textContent = C.proof.meta;
  }
  const grid = $('#collGrid');
  if (grid && C.proof.layout === 'bento') {
    grid.className = 'bento-grid';
    grid.innerHTML = C.proof.features.map((f) =>
      `<figure class="card${f.size ? ' b-' + f.size : ''}"><div class="card-img"><img src="${f.illu}" alt="${f.title}"></div><figcaption>${f.title}<span class="mono">${f.meta}</span></figcaption></figure>`
    ).join('');
  } else if (grid) {
    grid.className = 'coll-grid';
    const SPEEDS = [-0.05, 0.06, -0.028, 0.085];
    grid.innerHTML = SPEEDS.map((s, ci) =>
      `<div class="col" data-pspeed="${s}">` +
      C.proof.projects.filter((p, i) => i % 4 === ci).map((p) =>
        `<figure class="card"><div class="card-img"><img src="${p.img}" alt="${p.title} — ${p.meta}"></div><figcaption>${p.title}<span class="mono">${p.meta}</span></figcaption></figure>`
      ).join('') + '</div>'
    ).join('');
  }

  // 5 · devise (train de mots-clés)
  set('#mottoKicker', C.motto.kicker);
  const mtrack = $('#mottoTrack');
  if (mtrack) mtrack.innerHTML = C.motto.words.map((w) => `<span class="mw">${w.word}</span>`).join('');

  // 6-7 · processus immersif (visuels posés un à un)
  set('#nw1', C.universes.introA);
  set('#nw2', C.universes.introB);
  set('#nw3', C.universes.introC);
  const g2 = $('#grow2 img');
  if (g2) g2.src = C.universes.image || (C.universes.items[0] || {}).img || g2.src;
  const psteps = $('#psteps');
  if (psteps) {
    psteps.innerHTML = C.universes.items.map((u) =>
      `<div class="pstep"><span class="pstep-meta mono ash">${u.meta}</span><h3>${u.name}</h3><p>${u.desc || ''}</p></div>`
    ).join('');
  }
  const sCta = $('#stepsCtaLink');
  if (sCta) sCta.childNodes[0].textContent = C.universes.cta;

  // 8 · preuve sociale — le chiffre qui frappe
  set('#figKicker', C.testimonial.kicker || '');
  const figM = String(C.testimonial.figure || '').trim().match(/^([^\d.,+-]*[+\u2212-]?)\s*(-?[\d.,]+)/);
  set('#figPre', figM ? figM[1] : '');
  set('#figVal', figM ? figM[2] : '');
  set('#figUnit', C.testimonial.unit || '');
  set('#quoteText', C.testimonial.quote);
  set('#quoteAuthor', C.testimonial.author);

  // 9 · objections
  C.objections.items.forEach((t, i) => set('#fs' + (i + 1), t));
  const fs4 = $('#fs4');
  if (fs4) {
    fs4.innerHTML = `${C.objections.finale} <span class="pill" id="pillPhrase">${C.objections.pill}<svg class="pill-svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path id="pillPath" d="M50,6 C88,4 98,22 97,50 C96,82 76,96 49,95 C16,94 3,76 4,48 C5,18 20,7 50,6 Z"/></svg></span>`;
  }
  $$('#trail img').forEach((img, i) => { img.src = C.trail[i % C.trail.length]; });

  // 10 · conversion
  set('.footer-kicker', C.contact.kicker);
  const mail = $('.footer-mail');
  if (mail) { mail.href = 'mailto:' + C.contact.email; mail.querySelector('.footer-mail-text').textContent = C.contact.email; }
  set('.footer-reassurance', C.contact.reassurance);
  const fname = $('#footerName');
  if (fname) { fname.textContent = C.brand.name; fname.setAttribute('aria-label', C.brand.name); }
  const bottom = $$('.footer-bottom > p');
  if (bottom.length === 3) {
    bottom[0].textContent = C.brand.copyright;
    bottom[1].innerHTML = C.brand.socials.map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`).join('&nbsp;&nbsp;&nbsp;');
    bottom[2].textContent = C.brand.signature;
  }
})();

/* ═══ AJOUT ZINDIEN — liens vers le globe (hors moteur du modèle) ═══
   Le lien « GLOBE » du menu et le bouton du processus ouvrent le globe
   au lieu de défiler dans la page. */
(() => {
  const GLOBE = ZGLOBE;
  ['.dock-link[href="#explorer"]', '#stepsCtaLink'].forEach((sel) => {
    const a = document.querySelector(sel);
    if (!a) return;
    a.href = GLOBE;
    a.removeAttribute('data-nav');
    a.target = '_blank';
    a.rel = 'noopener';
  });
})();
