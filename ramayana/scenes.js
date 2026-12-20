// Scènes animées façon théâtre d'ombres (canvas) : une par étape forte. Tout est dessiné en code.
(function () {
  const W = 480, H = 220, INK = '#2a160a';
  const TAU = Math.PI * 2;
  // ---------- drawing kit ----------
  // a standing / moving puppet. p: {x,y,s,face(1|-1),walk(phase),arm(angle of front arm),crown,bow,sword,tail,female,kneel}
  function seg2(g, x1, y1, x2, y2, w1, w2) {          // tapered limb
    const a = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2, c = Math.cos(a), s = Math.sin(a);
    g.beginPath(); g.moveTo(x1 + c * w1, y1 + s * w1); g.lineTo(x2 + c * w2, y2 + s * w2); g.arc(x2, y2, w2, a, a + Math.PI); g.lineTo(x1 - c * w1, y1 - s * w1); g.arc(x1, y1, w1, a + Math.PI, a); g.fill(); }
  function limb(g, x1, y1, x2, y2, w) { g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
  // articulated shadow puppet. p: {x,y,s,face,walk,arm,crown,bow,sword,tail,female,kneel,draw,col}
  // name tags: the first seconds of a scene, each puppet gets its name above the head (TAGS lists them in draw order)
  const TAGS = { 25: ['Rama', 'Lakshmana', 'Sita'], 26: ['Valmiki', 'Sita', 'Lava & Kusha'], 27: ['Rama', 'Lava & Kusha', 'Sita', 'Bhumi'], 28: ['Rama'], 1: ['Dasharatha', 'Kausalya'], 2: ['Vishvamitra', 'Rama', 'Tataka'], 3: ['Janaka', 'Sita', 'Rama'], 4: ['Dasharatha', 'Rama', 'Parashurama'], 5: ['Rama', 'Sita', 'Lakshmana'], 6: ['Lakshmana', 'Sita', 'Rama', 'Guha'], 7: ['Bharadvaja', 'Rama'], 8: ['Rama', 'Bharata'], 9: ['Rakshasa', 'Rama', 'Rishi'],
    10: ['Surpanakha', 'Lakshmana'], 11: ['Sita', 'Rama'], 12: ['Ravana', 'Sita'], 13: ['Rama', 'Shabari'], 14: ['Rama', 'Lakshmana', 'Hanuman'], 15: ['Sugriva', 'Vali', 'Rama'],
    17: ['Hanuman'], 18: ['Sita', 'Hanuman'], 19: ['Hanuman'], 20: ['Vibhishana', 'Rama', 'Hanuman'], 22: ['Rama'], 23: ['Ravana', 'Rama', 'Hanuman'] };
  let tagI = 0, tagN = 0, tagT = 9;
  const PLACED = [];
  function nameTag(g, p) { if (tagI === 0) PLACED.length = 0; const nm = (TAGS[tagN] || [])[tagI++]; if (!nm || tagT > 5) return nm; const a = Math.min(1, tagT * 2, 5 - tagT), s = p.s || 1;
    g.save(); g.globalAlpha = Math.max(0, a); g.font = '600 11px Corm, serif'; g.textAlign = 'center'; const w = g.measureText(nm).width + 10, fly = p.y < 120; let y = fly ? p.y + 20 : p.y - ((window.__SZ && window.__SZ[String(nm).toLowerCase()]) || 128) * s - 14 - (tagI % 2 ? 0 : 16);
    for (let k = 0; k < 6 && PLACED.some(q => Math.abs(q[0] - p.x) < (q[1] + w) / 2 + 2 && Math.abs(q[2] - y) < 15); k++) y -= 16;   // tags never overlap
    PLACED.push([p.x, w, y]);   // staggered; a flying figure gets its tag below
    g.fillStyle = 'rgba(247,236,210,.92)'; g.fillRect(p.x - w / 2, y - 9, w, 14); g.strokeStyle = '#8e2416'; g.lineWidth = .8; g.strokeRect(p.x - w / 2, y - 9, w, 14);
    g.beginPath(); fly ? (g.moveTo(p.x - 3, y - 9), g.lineTo(p.x, y - 13), g.lineTo(p.x + 3, y - 9)) : (g.moveTo(p.x - 3, y + 5), g.lineTo(p.x, y + 9), g.lineTo(p.x + 3, y + 5)); g.fillStyle = '#8e2416'; g.fill();
    g.fillStyle = '#2a160a'; g.fillText(nm, p.x, y + 2); g.restore(); return nm; }
  const HERO = {
    Rama: { skin: '#3a6cb8', cloth: '#f2b632', sash: '#c8321f', top: '#3a6cb8', crown: '#e2b13c', hair: '#14090a' },
    Lakshmana: { skin: '#e9b98a', cloth: '#c8321f', sash: '#f2b632', top: '#e9b98a', crown: '#e2b13c', hair: '#14090a' },
    Bharata: { skin: '#5a86c4', cloth: '#e07a2e', sash: '#2f6a3a', top: '#5a86c4', crown: '#e2b13c', hair: '#14090a' },
    Sita: { skin: '#f0c49a', cloth: '#c8321f', sash: '#f2b632', top: '#c8321f', crown: '#e2b13c', hair: '#14090a' },
    Hanuman: { skin: '#e0852f', cloth: '#f2b632', sash: '#c8321f', top: '#e0852f', crown: '#e2b13c', hair: '#b85a1c', fur: '#e0852f' },
    Sugriva: { skin: '#b07a3e', cloth: '#2f6a3a', sash: '#f2b632', top: '#b07a3e', crown: '#e2b13c', hair: '#6a3e18', fur: '#b07a3e' },
    Vali: { skin: '#9a6230', cloth: '#7a1f5a', sash: '#f2b632', top: '#9a6230', crown: '#e2b13c', hair: '#5a3010', fur: '#9a6230' },
    Guha: { skin: '#9b6b44', cloth: '#e07a2e', sash: '#2f6a3a', top: '#9b6b44', crown: '#e2b13c', hair: '#14090a' },
    Bharadvaja: { skin: '#e0b48a', cloth: '#e88a2e', sash: '#f6efe0', top: '#e0b48a', crown: '#e2b13c', hair: '#f2ede2' },
    Rishi: { skin: '#e0b48a', cloth: '#e88a2e', sash: '#f6efe0', top: '#e0b48a', crown: '#e2b13c', hair: '#f2ede2' },
    Shabari: { skin: '#9b6b44', cloth: '#8a6a3a', sash: '#c8a46a', top: '#8a6a3a', crown: '#e2b13c', hair: '#e8e2d4' },
    Surpanakha: { skin: '#5f8a6a', cloth: '#6b1f6b', sash: '#c8321f', top: '#6b1f6b', crown: '#e2b13c', hair: '#14090a' },
    Rakshasa: { skin: '#5f8a6a', cloth: '#6b1f6b', sash: '#c8321f', top: '#5f8a6a', crown: '#e2b13c', hair: '#14090a' },
    Ravana: { skin: '#4f7a5e', cloth: '#5a1f6b', sash: '#c8321f', top: '#4f7a5e', crown: '#e2b13c', hair: '#14090a' },
    Dasharatha: { skin: '#e9b98a', cloth: '#f6efe0', sash: '#c8321f', top: '#e9b98a', crown: '#e2b13c', hair: '#f2ede2' },
    Kaikeyi: { skin: '#f0c49a', cloth: '#2f6a3a', sash: '#e2b13c', top: '#2f6a3a', crown: '#e2b13c', hair: '#14090a' },
    Kumbhakarna: { skin: '#4a6a55', cloth: '#7a1d1d', sash: '#e2b13c', top: '#4a6a55', crown: '#e2b13c', hair: '#14090a' },
    Indrajit: { skin: '#5f8a6a', cloth: '#1f3d7a', sash: '#e2b13c', top: '#5f8a6a', crown: '#e2b13c', hair: '#14090a' },
    Vibhishana: { skin: '#c99868', cloth: '#2f5fa8', sash: '#f2b632', top: '#c99868', crown: '#e2b13c', hair: '#14090a' },
  };
  // painted figures (cut out of the generated pictures): used when the picture is loaded, otherwise the shadow puppet below is drawn
  const KEYS = ['rama', 'sita', 'hanuman', 'ravana', 'lakshmana', 'bharata', 'sugriva', 'vali', 'guha', 'rishi', 'shabari', 'surpanakha', 'rakshasa', 'dasharatha', 'kaikeyi', 'kumbhakarna', 'indrajit', 'vibhishana', 'vishvamitra', 'janaka', 'parashurama', 'valmiki', 'lavakusha', 'tataka', 'ahalya', 'kausalya', 'bhumi', 'rama_sansarc', 'rama_tend', 'rama_casse', 'rama_tir', 'rama_bebe', 'sita_pleurs', 'sita_assise', 'sita_portee', 'hanuman_vol', 'hanuman_genou', 'arc_shiva'], ALIAS = { bharadvaja: 'rishi' }, IM = {};
  const SIZE = { ravana: 146, kumbhakarna: 180, shabari: 112, dasharatha: 122, rishi: 124, rakshasa: 132, guha: 124, hanuman: 126, tataka: 150, lavakusha: 104, parashurama: 134, vishvamitra: 126, valmiki: 124, kausalya: 118, ahalya: 116, bhumi: 130, janaka: 124, rama_sansarc: 128, rama_tend: 128, rama_casse: 128, rama_tir: 128, rama_bebe: 52, sita_pleurs: 118, sita_assise: 74, sita_portee: 118, hanuman_vol: 64, hanuman_genou: 100, arc_shiva: 30 };
  window.__SZ = SIZE; KEYS.forEach(k => { const i = new Image(); i.src = 'chars/' + k + '.webp'; IM[k] = i; });
  function painted(g, p, name) {
    const k0 = String(name || '').toLowerCase(); let key = ALIAS[k0] || k0; if (p.pose && IM[key + '_' + p.pose]) key = key + '_' + p.pose; const im = IM[key];
    if (!im || !im.complete || !im.naturalWidth) return false;
    const s = p.s || 1, f = p.face || 1, w = p.walk || 0, h = (SIZE[key] || 128) * s * (p.kneel ? .82 : 1), wd = im.naturalWidth / im.naturalHeight * h;
    const bob = Math.abs(Math.cos(w)) * 2 * s, br = Math.sin(performance.now() / 600 + p.x) * .8;
    g.save(); g.translate(p.x, p.y);
    g.fillStyle = 'rgba(20,10,4,.28)'; g.beginPath(); g.ellipse(0, 0, Math.min(wd * .38, 26 * s), 3.2 * s, 0, 0, TAU); g.fill();
    g.translate(0, -bob - br); g.rotate(Math.sin(w) * .035 * f); g.scale(f, 1);
    g.shadowColor = 'rgba(20,8,2,.9)'; g.shadowBlur = 2; g.drawImage(im, -wd / 2, -h, wd, h); g.restore(); return true;
  }
  const BI = {}; ['vanara', 'jambavan', 'surasa', 'mainaka', 'simhika', 'golden-deer', 'jatayu', 'sampati_sans', 'sampati_ailes', 'elephant', 'banyan', 'ashoka'].forEach(k => { const i = new Image(); i.src = 'bestiaire/' + k + '.webp'; BI[k] = i; });
  function bpic(g, key, x, y, h, flip, rot, al) { const im = BI[key]; if (!im || !im.complete || !im.naturalWidth) return false; const w = im.naturalWidth / im.naturalHeight * h; g.save(); g.translate(x, y); if (rot) g.rotate(rot); g.scale(flip ? -1 : 1, 1); if (al != null) g.globalAlpha = al; g.shadowColor = 'rgba(20,8,2,.8)'; g.shadowBlur = 2; g.drawImage(im, -w / 2, -h, w, h); g.restore(); return true; }
  function pic(g, key, x, y, h, flip, rot) { const im = IM[key]; if (!im || !im.complete || !im.naturalWidth) return false; const w = im.naturalWidth / im.naturalHeight * h; g.save(); g.translate(x, y); if (rot) g.rotate(rot); g.scale(flip ? -1 : 1, 1); g.shadowColor = 'rgba(20,8,2,.9)'; g.shadowBlur = 2; g.drawImage(im, -w / 2, -h, w, h); g.restore(); return true; }
  function puppet(g, p) {
    const who = nameTag(g, p);
    if (painted(g, p, p.hero || who)) return;
    const HC = (p.hero && HERO[p.hero]) || (!p.col && HERO[who]);
    if (who === 'Lakshmana' && !p.col && !HC) p = { ...p, col: '#1d4a3e' };
    const s = p.s || 1, f = p.face || 1; g.save(); g.translate(p.x, p.y); g.scale(s * f, s);
    g.fillStyle = g.strokeStyle = p.col || (p.tail ? '#7a4210' : p.female ? '#5a1f42' : p.bow ? '#1f2c52' : INK);
    const w = p.walk || 0, sw = Math.sin(w), kn = p.kneel ? 1 : 0, bob = Math.abs(Math.cos(w)) * 1.5;
    const keep = g.fillStyle; g.fillStyle = 'rgba(20,10,4,.28)'; g.beginPath(); g.ellipse(2, 0, 16, 3, 0, 0, TAU); g.fill(); g.fillStyle = keep;   // ground shadow
    const br = Math.sin(performance.now() / 600 + p.x) * .6; g.translate(0, -bob - br);                                                        // walk bob + idle breath
    if (HC) { g.shadowColor = 'rgba(20,8,2,.95)'; g.shadowBlur = 1.8; }                                                                                  // painted figure: dark outline
    else if (!p.norim) { g.shadowColor = 'rgba(255,238,200,.9)'; g.shadowBlur = 5; }
    const paint = k => { if (HC) g.fillStyle = g.strokeStyle = HC[k]; };                                                                                  // rim light
    // legs: thigh + shin with knee bend
    const leg = (ph, side) => { const a = Math.sin(w + ph) * .45, hx = side * 3, hy = -40;
      const kx = hx + Math.sin(a) * 19, ky = hy + Math.cos(a) * 19, b2 = a - Math.max(0, Math.sin(w + ph + 1.2)) * .7;
      seg2(g, hx, hy, kx, ky, 5, 4); seg2(g, kx, ky, kx + Math.sin(b2) * 19, ky + Math.cos(b2) * 19, 4, 3);
      g.beginPath(); g.ellipse(kx + Math.sin(b2) * 19 + 4, ky + Math.cos(b2) * 19, 6, 2.6, 0, 0, TAU); g.fill(); };
    paint('skin');
    if (kn) { seg2(g, -2, -40, 12, -24, 5, 4); seg2(g, 12, -24, 12, -2, 4, 3); seg2(g, 2, -40, -6, -18, 5, 4); seg2(g, -6, -18, -22, -14, 4, 3); }
    else { leg(0, -1); leg(Math.PI, 1); }
    // dhoti / sari: flared cloth with a swinging hem
    paint('cloth'); const fl = p.female ? 17 : 12, sway = sw * 3;
    g.beginPath(); g.moveTo(-9, -48); g.quadraticCurveTo(-fl - 2, -36, -fl + sway, -26 - kn * 8); g.quadraticCurveTo(sway, -22 - kn * 8, fl + sway, -26 - kn * 8); g.quadraticCurveTo(fl + 2, -36, 9, -48); g.fill();
    // torso: chest wider than waist
    paint('top');
    g.beginPath(); g.moveTo(-6, -46); g.bezierCurveTo(-12, -58, -13, -70, -9, -76); g.lineTo(9, -76); g.bezierCurveTo(13, -70, 12, -58, 6, -46); g.fill();
    // sash
    paint('sash');
    g.beginPath(); g.moveTo(9, -74); g.quadraticCurveTo(-4, -60, -14 + sw * 3, -38); g.lineTo(-10 + sw * 3, -38); g.quadraticCurveTo(0, -60, 11, -70); g.fill();
    // neck + head (profile with nose) + hair / crown
    if (HC && /^(Rama|Sita|Lakshmana|Bharata|Hanuman)$/.test(p.hero || who)) { g.save(); g.shadowBlur = 0; g.fillStyle = '#e8b830'; g.strokeStyle = '#8a4a10'; g.lineWidth = 1; g.beginPath(); g.arc(0, -90, 13, 0, TAU); g.fill(); g.stroke();
      g.strokeStyle = 'rgba(255,240,180,.9)'; g.beginPath(); g.arc(0, -90, 10.5, 0, TAU); g.stroke(); g.restore(); }   // nimbus
    paint('skin'); seg2(g, 0, -76, 1, -81, 3, 3);
    g.beginPath(); g.ellipse(1, -88, 7, 8.5, .1, 0, TAU); g.fill(); g.beginPath(); g.moveTo(7, -90); g.lineTo(10.5, -86); g.lineTo(7, -84); g.fill();
    if (HC) { g.save(); g.shadowBlur = 0; g.fillStyle = '#fbf6ea'; g.beginPath(); g.ellipse(4.3, -89.5, 2.8, 1.35, -.08, 0, TAU); g.fill();   // the long almond eye of Rajput painting
      g.fillStyle = '#120806'; g.beginPath(); g.arc(5.4, -89.5, 1.05, 0, TAU); g.fill(); g.strokeStyle = '#120806'; g.lineWidth = .7; g.beginPath(); g.moveTo(1.2, -92.4); g.quadraticCurveTo(4.5, -94, 7.6, -92.2); g.stroke();
      g.fillStyle = '#c8321f'; g.fillRect(4.2, -97, 1, 2.6); g.restore(); }   // brow and tilak
    if (p.crown || (HC && /Rama|Lakshmana|Bharata|Vibhishana|Sugriva|Vali|Ravana/.test(p.hero || who))) { paint('crown'); g.beginPath(); g.moveTo(-7, -93); g.lineTo(-4, -104); g.lineTo(-1, -98); g.lineTo(2, -110); g.lineTo(5, -98); g.lineTo(8, -104); g.lineTo(9, -93); g.fill(); }
    else if (!p.female) { paint('hair'); g.beginPath(); g.ellipse(-2, -98, 4.5, 4, 0, 0, TAU); g.fill(); }
    if (p.female) { paint('sash'); g.beginPath(); g.moveTo(-5, -94); g.quadraticCurveTo(-14, -80, -10 + sw * 2, -62); g.quadraticCurveTo(-6, -78, -1, -92); g.fill(); }
    // arms: upper + forearm
    paint('skin'); const a = p.arm ?? 1.2, ex = Math.cos(a) * 14, ey = -72 + Math.sin(a) * 14, hx = ex + Math.cos(a - .25) * 14, hy = ey + Math.sin(a - .25) * 14;
    seg2(g, 2, -72, ex, ey, 3.8, 3); seg2(g, ex, ey, hx, hy, 3, 2.4);
    const ba = 1.9 + sw * .25; seg2(g, -2, -72, -2 + Math.cos(ba) * 13, -72 + Math.sin(ba) * 13, 3.6, 3); seg2(g, -2 + Math.cos(ba) * 13, -72 + Math.sin(ba) * 13, -6 + Math.cos(ba) * 13, -50, 3, 2.4);
    if (p.bow) { if (HC) g.strokeStyle = '#7a4a1c'; const bx = hx, by = hy; g.lineWidth = 3; g.beginPath(); g.arc(bx + 4, by, 22, -1.3, 1.3); g.stroke(); g.lineWidth = 1; g.beginPath(); g.moveTo(bx + 4 + Math.cos(-1.3) * 22, by + Math.sin(-1.3) * 22); g.lineTo(bx - (p.draw || 0) * 14, by); g.lineTo(bx + 4 + Math.cos(1.3) * 22, by + Math.sin(1.3) * 22); g.stroke(); }
    if (p.sword) { limb(g, hx, hy, hx + Math.cos(a - .4) * 32, hy + Math.sin(a - .4) * 32, 3); }
    if (p.tail) { paint('skin'); g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-8, -44); g.bezierCurveTo(-40, -40, -30, -92 + sw * 8, -54, -98); g.stroke(); }
    g.restore();
  }
  function foliage(g, x, y, r, t, col) {           // noisy organic crown, never a plain circle
    g.fillStyle = col || INK; g.beginPath();
    for (let i = 0; i <= 96; i++) { const a = i / 96 * TAU, n = 1 + .07 * Math.sin(a * 5 + x) + .05 * Math.sin(a * 11 + t * .8) + .035 * Math.sin(a * 19 - x) + .02 * Math.sin(a * 37);
      g.lineTo(x + Math.cos(a) * r * n * 1.15, y + Math.sin(a) * r * n * .85); } g.fill(); }
  function trunk(g, x, y, h, col) { g.fillStyle = col || INK; g.beginPath(); g.moveTo(x - 7, y); g.quadraticCurveTo(x - 3, y - h * .6, x - 2, y - h); g.lineTo(x + 3, y - h); g.quadraticCurveTo(x + 4, y - h * .6, x + 8, y); g.fill(); }
  function arrow(g, x, y, col) { g.save(); g.strokeStyle = col || INK; g.fillStyle = col || INK; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x - 30, y); g.lineTo(x, y); g.stroke();
    g.beginPath(); g.moveTo(x + 8, y); g.lineTo(x - 2, y - 5); g.lineTo(x - 2, y + 5); g.fill(); g.beginPath(); g.moveTo(x - 30, y); g.lineTo(x - 38, y - 6); g.lineTo(x - 26, y); g.lineTo(x - 38, y + 6); g.fill();
    for (let i = 1; i < 5; i++) { g.globalAlpha = .25 / i; g.fillRect(x - 30 - i * 16, y - 1, 14, 2); } g.restore(); }
  function impact(g, x, y, k) { if (k <= 0 || k > 1) return; g.save(); g.globalAlpha = 1 - k; g.strokeStyle = '#fff6d8'; g.lineWidth = 3;
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; g.beginPath(); g.moveTo(x + Math.cos(a) * (8 + k * 10), y + Math.sin(a) * (8 + k * 10)); g.lineTo(x + Math.cos(a) * (22 + k * 30), y + Math.sin(a) * (22 + k * 30)); g.stroke(); }
    g.fillStyle = 'rgba(255,246,216,.8)'; g.beginPath(); g.arc(x, y, 12 * (1 - k) + 4, 0, TAU); g.fill(); g.restore(); }
  function ground(g, col) { g.fillStyle = col || '#3a2110'; g.fillRect(0, H - 18, W, 18); }
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (c1, c2, k) => { const x = hex(c1), y = hex(c2); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(',')})`; };
  // sky: gradient, then depth (two ranges of distant hills in aerial perspective, soft drifting clouds on light skies, a horizon haze)
  function sky(g, a, b) { for (let i = 0; i < 4; i++) { g.fillStyle = mix(a, b, i / 3); g.fillRect(0, H * i * .19, W, H * .19 + 1); } g.fillStyle = b; g.fillRect(0, H * .76, W, H * .24);   // hard-edged bands
    const now = performance.now() / 1000, seed = [...(a + b)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 9973, 7), lum = hex(a).reduce((x, y) => x + y) / 3;
    if (lum > 150) for (let i = 0; i < 4; i++) {                                   // clouds
      const cx = ((seed * (i + 3) * 37 + now * (4 + i * 2)) % (W + 160)) - 80, cy = 22 + ((seed * (i + 1)) % 50);
      g.fillStyle = '#fbf8f0'; g.strokeStyle = '#2a1a10'; g.lineWidth = .9; g.beginPath(); for (let k = 0; k < 5; k++) g.arc(cx + k * 9 - 20, cy - (k % 2) * 3, 6 + (k % 2) * 2, Math.PI, 0); g.lineTo(cx + 28, cy + 4); g.lineTo(cx - 26, cy + 4); g.closePath(); g.fill(); g.stroke();
      g.beginPath(); for (let k = 0; k < 4; k++) { g.moveTo(cx + k * 9 - 18, cy); g.arc(cx + k * 9 - 20, cy, 2.2, 0, Math.PI * 1.4); } g.stroke(); }
    [[.6, 16, .22, .013], [.7, 11, .4, .027]].forEach(([yy, amp, dk, f], L) => {    // distant hills
      g.fillStyle = mix(b, '#2a160a', dk); g.globalAlpha = .55 + L * .2; g.beginPath(); g.moveTo(0, H);
      for (let x = 0; x <= W; x += 6) g.lineTo(x, H * yy - amp * (Math.sin(x * f + seed) * .6 + Math.sin(x * f * 2.3 + seed * .7) * .3 + Math.sin(x * f * 5.1) * .1));
      g.lineTo(W, H); g.fill(); g.globalAlpha = 1; });
    { const night = lum < 90; g.fillStyle = night ? '#141a3a' : '#2f5fa8'; g.fillRect(0, 0, W, 9);       // the painted sky band of Mewar miniatures
      g.fillStyle = night ? 'rgba(226,177,60,.9)' : '#f4f1ea'; g.strokeStyle = night ? '#e2b13c' : '#2f5fa8'; g.lineWidth = .8;
      for (let x = -6; x < W + 12; x += 18) { g.beginPath(); g.arc(x, 9, 7, Math.PI, 0); g.arc(x + 9, 9, 4.5, Math.PI, 0); g.fill(); g.beginPath(); g.arc(x + 2, 8, 3.2, Math.PI * 1.1, Math.PI * 2.2); g.stroke(); } }
    const hz = g.createLinearGradient(0, H * .55, 0, H * .85); hz.addColorStop(0, 'rgba(255,240,210,0)'); hz.addColorStop(1, mix(b, '#ffffff', .25).replace('rgb', 'rgba').replace(')', ',.35)'));
    g.fillStyle = hz; g.fillRect(0, H * .55, W, H * .3); }
  function sun(g, x, y, r, col) { g.save(); g.fillStyle = '#e8b830'; g.strokeStyle = '#8a4a10'; g.lineWidth = 1.2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(138,74,16,.5)'; g.beginPath(); g.arc(x, y, r * .72, 0, TAU); g.stroke(); g.restore(); }
  function waves(g, t, y, col, amp = 6) { g.fillStyle = col; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 8) g.lineTo(x, y + Math.sin(x * .05 + t * 2) * amp); g.lineTo(W, H); g.fill(); }
  function fire(g, x, y, t, n = 14, sz = 1) { for (let i = 0; i < n; i++) { const k = (t * 1.6 + i / n) % 1, xx = x + Math.sin(i * 7.3 + t * 3) * 14 * sz, yy = y - k * 46 * sz; g.fillStyle = `rgba(${255},${120 + 100 * (1 - k) | 0},40,${1 - k})`; g.beginPath(); g.arc(xx, yy, (7 - 5 * k) * sz, 0, TAU); g.fill(); } }
  function deer(g, x, y, t, col) { g.save(); g.translate(x, y); g.fillStyle = g.strokeStyle = col; const leap = Math.sin(t * 6) * 6;
    g.beginPath(); g.ellipse(0, -30 - leap, 22, 10, -.1, 0, TAU); g.fill(); g.beginPath(); g.ellipse(22, -46 - leap, 6, 9, .5, 0, TAU); g.fill();
    limb(g, 25, -54 - leap, 30, -66 - leap, 2); limb(g, 21, -54 - leap, 18, -67 - leap, 2);
    for (const [lx, ph] of [[-14, 0], [-8, 1], [10, 2], [16, 3]]) limb(g, lx, -24 - leap, lx + Math.sin(t * 6 + ph) * 8, -2 - leap * .2, 3); g.restore(); }
  function bird(g, x, y, t, s) {   // vulture: tapered body, hooked beak, wings of separate primaries, fanned tail
    g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = INK; g.strokeStyle = INK; const ph = Math.sin(t * 7), fl = ph * 24;
    const wing = d => { g.save(); g.scale(d, 1);
      const tx = 74, ty = -fl * 1.1 - 6;                                       // wing tip follows the flap
      g.beginPath(); g.moveTo(4, -3); g.quadraticCurveTo(26, -14 - fl * .7, tx - 18, ty - 2); g.lineTo(tx - 14, ty + 10); g.quadraticCurveTo(26, 8 - fl * .2, 4, 5); g.fill();
      for (let k = 0; k < 6; k++) { const bx = tx - 22 + k * 5, by = ty + k * 2.2, a = -.15 + k * .16 - ph * .12;   // primaries spread like fingers
        g.beginPath(); g.moveTo(bx - 4, by); g.quadraticCurveTo(bx + 10 * Math.cos(a), by + 10 * Math.sin(a) - 2, bx + 18 * Math.cos(a), by + 18 * Math.sin(a)); g.quadraticCurveTo(bx + 8 * Math.cos(a), by + 8 * Math.sin(a) + 4, bx - 4, by + 5); g.fill(); }
      g.restore(); };
    wing(-1); wing(1);
    g.beginPath(); g.moveTo(-22, 0); g.quadraticCurveTo(-4, -9, 18, -3); g.quadraticCurveTo(22, 2, 16, 5); g.quadraticCurveTo(-4, 8, -22, 2); g.fill();  // body
    g.beginPath(); g.moveTo(-20, 0); g.lineTo(-38, -7); g.lineTo(-40, 1); g.lineTo(-38, 8); g.lineTo(-20, 3); g.fill();                                 // tail fan
    g.beginPath(); g.moveTo(14, -2); g.quadraticCurveTo(22, -9, 29, -5); g.quadraticCurveTo(34, -3, 35, 2); g.quadraticCurveTo(31, 0, 28, 1); g.quadraticCurveTo(22, 3, 15, 4); g.fill();  // head and hooked beak
    g.fillStyle = '#f0c24a'; g.beginPath(); g.arc(26, -4, 1.2, 0, TAU); g.fill();                                                                       // eye
    g.restore(); }
  function feather(g, x, y, a, s, col) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.fillStyle = col || INK;
    g.beginPath(); g.moveTo(0, -10); g.quadraticCurveTo(4, -3, 1, 10); g.lineTo(-1, 10); g.quadraticCurveTo(-4, -3, 0, -10); g.fill();
    g.strokeStyle = col || INK; g.lineWidth = .6; g.beginPath(); g.moveTo(0, 10); g.lineTo(0, 14); g.stroke(); g.restore(); }
  const PUSH = Object.assign(new Image(), { src: 'bestiaire/pushpaka.webp' });
  function chariot(g, x, y, s) { if (PUSH.complete && PUSH.naturalWidth) { const w = 150 * s, ht = w * PUSH.naturalHeight / PUSH.naturalWidth; g.save(); g.shadowColor = 'rgba(20,8,2,.7)'; g.shadowBlur = 3; g.drawImage(PUSH, x - w / 2, y - ht + 6 * s, w, ht); g.restore(); return; } g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = INK;
    g.beginPath(); g.moveTo(-40, 0); g.lineTo(40, 0); g.lineTo(30, -18); g.lineTo(-34, -18); g.fill(); g.fillRect(-30, -40, 4, 22); g.fillRect(24, -40, 4, 22);
    g.beginPath(); g.moveTo(-36, -40); g.quadraticCurveTo(0, -62, 34, -40); g.fill(); g.restore(); }
  function ravana(g, x, y, s, t, arm, gone) { puppet(g, { x, y, s, face: -1, crown: true, arm: arm ?? 3.6, sword: true, walk: 0, hero: 'Ravana' });
    if (IM.ravana && IM.ravana.complete && IM.ravana.naturalWidth) return;   // the painted Ravana already has his ten heads
    g.save(); g.translate(x, y); g.scale(s, s); g.shadowColor = 'rgba(20,8,2,.95)'; g.shadowBlur = 1.5; g.fillStyle = '#4f7a5e'; for (let k = 0; k < 10; k++) { if (k === 4 || (gone && gone.has(k))) continue; const a = -Math.PI / 2 + (k - 4.5) * .2, r = 16, hx = Math.cos(a) * r * 1.6, hy = -86 + Math.sin(a) * r + 14 + Math.sin(t * 3 + k) * 1.2; g.fillStyle = '#4f7a5e'; g.beginPath(); g.ellipse(hx, hy, 5.5, 6.5, 0, 0, TAU); g.fill(); g.fillStyle = '#e2b13c'; g.beginPath(); g.moveTo(hx - 4, hy - 5); g.lineTo(hx, hy - 13); g.lineTo(hx + 4, hy - 5); g.fill();
      g.fillStyle = '#fbf6ea'; g.beginPath(); g.ellipse(hx + (hx < 0 ? -1.8 : 1.8), hy - 1, 1.6, .9, 0, 0, TAU); g.fill(); } g.restore(); }
  function word(g, txt, x, y, t, col = '#b3231a') { txt = (window.TR && TR[txt]) || txt; const k = (t % 2.4) / 2.4; if (k > .55) return; const sc = 1 + Math.sin(Math.min(k / .12, 1) * Math.PI / 2) * .25 - k * .2;
    g.save(); g.translate(x, y); g.rotate(-.12); g.scale(sc, sc); g.font = '900 34px Fell, serif'; g.textAlign = 'center'; g.lineWidth = 6; g.strokeStyle = '#f4e3b8'; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore(); }
  function bubble(g, txt, x, y) { txt = (window.TR && TR[txt]) || txt; g.save(); g.font = 'italic 17px Corm, serif'; const w = g.measureText(txt).width + 22; y = Math.min(y, 26); x = Math.max(w / 2 + 4, Math.min(W - w / 2 - 4, x));
    g.fillStyle = 'rgba(247,236,210,.95)'; g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); g.roundRect(x - w / 2, y - 18, w, 28, 12); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(x - 6, y + 10); g.lineTo(x - 12, y + 22); g.lineTo(x + 4, y + 10); g.fill(); g.fillStyle = INK; g.textAlign = 'center'; g.fillText(txt, x, y + 2); g.restore(); }
  const DUSK = ['#f2c27a', '#c9784a'], NIGHT = ['#3b3a5e', '#a4583c'], DAY = ['#f6dea6', '#e3b36f'];

  // ---------- scenes ----------
  const S = {
    5(g, t) { sky(g, ...DUSK); sun(g, 380, 150, 46, '#f7e0a0');
      g.fillStyle = '#4a2a14'; [[20, 70], [60, 100], [110, 60]].forEach(([x, h]) => { g.fillRect(x, H - 18 - h, 36, h); g.beginPath(); g.moveTo(x - 4, H - 18 - h); g.lineTo(x + 18, H - 40 - h); g.lineTo(x + 40, H - 18 - h); g.fill(); });
      ground(g); const x = 170 + (t * 26) % 260;
      puppet(g, { x, y: H - 18, walk: t * 6, crown: false, arm: 1.3, bow: true }); puppet(g, { x: x - 34, y: H - 18, walk: t * 6 + 1, female: true, arm: 1.5 }); puppet(g, { x: x - 66, y: H - 18, walk: t * 6 + 2, bow: true, arm: 1.3 });
      bubble(g, 'Quatorze ans de forêt…', 300, 40); },
    8(g, t) { sky(g, ...DAY); ground(g, '#4a3018'); g.fillStyle = '#5a3a1c'; g.beginPath(); g.moveTo(-10, H - 18); g.bezierCurveTo(20, 60, 120, 50, 190, H - 18); g.fill(); g.fillStyle = '#4a2e14'; g.beginPath(); g.moveTo(90, H - 18); g.bezierCurveTo(130, 110, 190, 100, 240, H - 18); g.fill(); for (let i = 0; i < 7; i++) foliage(g, 30 + i * 22, 78 + Math.abs(i - 3) * 12, 10, t, '#3c2a12');
      puppet(g, { x: 300, y: H - 18, bow: true, arm: 1.0 }); puppet(g, { x: 230, y: H - 18, face: 1, kneel: true, arm: -.3 });
      const k = Math.min(1, (t % 4) / 2); g.fillStyle = '#c4902f'; g.fillRect(262 - k * 20, H - 24 - (1 - k) * 4, 16, 6); g.fillRect(282 - k * 20, H - 24 - (1 - k) * 4, 16, 6);
      bubble(g, 'Reviens régner, mon frère !', 190, 46); },
    10(g, t) { sky(g, ...DAY); ground(g); bpic(g, 'banyan', 425, H - 16, 140);
      const k = (t % 2.4) / 2.4, lunge = Math.min(1, k * 3);
      puppet(g, { x: 150 + lunge * 60, y: H - 18, face: 1, female: true, arm: -.6 + lunge * .4, walk: t * 4 });
      puppet(g, { x: 320, y: H - 18, face: -1, sword: true, arm: k > .3 ? 2.2 - (k - .3) * 4 : 3.8 });
      word(g, 'TCHAK !', 215, 64, t); bubble(g, 'Surpanakha attaque Sita', 380, 26); },
    11(g, t) { sky(g, '#d9e3b0', '#b9a35c'); ground(g, '#3c3214'); for (let i = 0; i < 8; i++) foliage(g, 30 + i * 62, H - 34, 26, t, '#4a4a1a');
      const k = (t % 3) / 3, ddx = 260 + Math.sin(t * 1.2) * 80;
      g.fillStyle = '#3a2410'; g.beginPath(); g.moveTo(388, H - 18); g.lineTo(388, H - 62); g.lineTo(420, H - 86); g.lineTo(456, H - 62); g.lineTo(456, H - 18); g.fill();   // Sita's hut
      g.fillStyle = '#5a3a1c'; g.beginPath(); g.moveTo(378, H - 60); g.lineTo(420, H - 92); g.lineTo(466, H - 60); g.fill();
      puppet(g, { x: 372, y: H - 18, s: .8, face: -1, female: true, arm: 1.6 + Math.sin(t * 3) * .15 });
      const gl = g.createRadialGradient(ddx, H - 50, 4, ddx, H - 50, 60); gl.addColorStop(0, 'rgba(255,214,110,.55)'); gl.addColorStop(1, 'rgba(255,214,110,0)'); g.fillStyle = gl; g.fillRect(ddx - 60, H - 110, 120, 120);
      if (!bpic(g, 'golden-deer', ddx, H - 16 - Math.abs(Math.sin(t * 6)) * 3, 70, Math.cos(t * 1.2) < 0)) { g.save(); g.translate(ddx, H - 18); g.scale(1.35, 1.35); deer(g, 0, 0, t, '#e8b43a'); g.restore(); }
      for (let i = 0; i < 6; i++) { const a = t * 2 + i; g.fillStyle = `rgba(255,240,170,${.5 + .5 * Math.sin(a * 3)})`; g.fillRect(ddx + Math.cos(a) * 30, H - 60 + Math.sin(a * 1.3) * 20, 2, 2); }   // sparkles
      puppet(g, { x: 80, y: H - 18, bow: true, arm: -.15, draw: k < .5 ? k * 2 : 0 });
      const dx = ddx; if (k > .5 && k < .85) arrow(g, 110 + (k - .5) / .35 * (dx - 110), H - 80); impact(g, dx, H - 48, (k - .85) / .15);
      if (k > .85) bubble(g, '« Ô Lakshmana ! »', 340, 36); },
    12(g, t) { sky(g, ...NIGHT); const cx = 300 + Math.sin(t) * 20; chariot(g, cx, 142, 1);
      ravana(g, cx + 20, 134, .42, t, 3.3); puppet(g, { x: cx - 22, y: 134, s: .4, female: true, arm: 2.4, pose: 'portee' });
      { const bx = 140 + Math.sin(t * 1.4) * 60, by = 70 + Math.cos(t * 2) * 18; if (!bpic(g, 'jatayu', bx, by + 30, 62, true, Math.sin(t * 2) * .12)) bird(g, bx, by, t, 1); }
      for (let i = 0; i < 5; i++) { const k = (t * .45 + i / 5) % 1; g.globalAlpha = 1 - k * .7; feather(g, 165 + i * 34 + Math.sin(t * 3 + i) * 12, 85 + k * 125, Math.sin(t * 2.4 + i) * .9, .9); g.globalAlpha = 1; }
      word(g, 'KRAAA !', 150, 40, t, '#f0c24a'); },
    15(g, t) { sky(g, ...DUSK); ground(g); trunk(g, 61, H - 18, H - 70, '#2f1a0b'); foliage(g, 60, 52, 46, t, '#2f1a0b');
      const k = (t % 3) / 3, hit = k > .6;
      puppet(g, { x: 270 + Math.sin(t * 5) * 10, y: H - 18, face: 1, tail: true, walk: t * 5, arm: hit ? -1 : .2 + Math.sin(t * 8) * .8 });
      puppet(g, { x: 330 - Math.sin(t * 5) * 10, y: H - 18, face: -1, tail: true, walk: t * 5 + 2, arm: .2 + Math.cos(t * 8) * .8, crown: true });
      puppet(g, { x: 96, y: H - 18, bow: true, arm: -.2, draw: hit ? 0 : k });
      if (k > .6 && k < .82) arrow(g, 120 + (k - .6) / .22 * 200, H - 82); impact(g, 330, H - 82, (k - .82) / .18);
      word(g, 'BAM !', 300, 60, t); },
    17(g, t) { sky(g, '#bcd6d8', '#8fb5b5'); waves(g, t, H - 46, '#3f6e78', 7); waves(g, t + 1, H - 30, '#2d5560', 5);
      const k = (t % 4) / 4, x = 40 + k * 400, y = H - 50 - Math.sin(k * Math.PI) * 80;
      g.fillStyle = '#35503c'; g.beginPath(); g.moveTo(W - 90, H - 46); g.quadraticCurveTo(W - 40, H - 80, W + 10, H - 66); g.lineTo(W + 10, H - 46); g.fill();   // Lanka, far away
      g.fillStyle = '#6b6a3a'; g.fillRect(W - 46, H - 84, 3, 14); g.fillRect(W - 36, H - 90, 3, 20);
      for (let i = 1; i <= 6; i++) { const kk = k - i * .025; if (kk < 0) continue; const tx = 40 + kk * 400, ty = H - 50 - Math.sin(kk * Math.PI) * 80;   // speed trail
        g.fillStyle = `rgba(255,236,190,${.35 - i * .05})`; g.beginPath(); g.ellipse(tx, ty + 10, 12 - i, 5 - i * .5, -.4 + kk, 0, TAU); g.fill(); }
      const rise = (c, w) => Math.max(0, Math.min(1, 1 - Math.abs(k - c) / w));                  // each trial rises from the sea as Hanuman passes
      const rm = rise(.22, .2), rs = rise(.52, .2), rh = rise(.8, .2);
      if (rm > 0) { if (!bpic(g, 'mainaka', 130, H - 28 + (1 - rm) * 90, 92)) { g.fillStyle = '#b8932a'; g.beginPath(); g.moveTo(95, H - 30); g.lineTo(130, H - 90); g.lineTo(165, H - 30); g.fill(); } }
      if (rs > 0) { const sr = Math.sin(t * 1.5) * 4; if (!bpic(g, 'surasa', 255, H - 26 + (1 - rs) * 90, 96 + sr)) { g.strokeStyle = '#2a4a2a'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(232, H - 36); g.bezierCurveTo(226, H - 80, 262, H - 86 + sr, 250, H - 112 + sr); g.stroke(); } }
      if (rh > 0) { if (!bpic(g, 'simhika', 365, H - 26 + (1 - rh) * 90, 90 + Math.sin(t * 3) * 3)) { g.fillStyle = '#3a2a4a'; g.beginPath(); g.arc(365, H - 60, 24, 0, TAU); g.fill(); } }
      waves(g, t + .5, H - 30, '#2d5560', 5);
      g.save(); g.translate(x, y); g.rotate(-.6 + k * .9); puppet(g, { x: 0, y: 34, s: .85, tail: true, arm: -2.6, walk: 2, pose: 'vol' }); g.restore();
      bubble(g, k < .38 ? 'Mainaka : repose-toi !' : k < .68 ? 'Surasa : entre dans ma gueule !' : 'Simhika attrape son ombre…', 300, 34); },
    18(g, t) { sky(g, ...NIGHT); ground(g, '#1e130a'); if (!bpic(g, 'ashoka', 90, H - 16, 176)) { trunk(g, 91, H - 18, H - 64, '#1a2a14'); foliage(g, 90, 50, 54, t, '#1a2a14'); }
      puppet(g, { x: 120, y: H - 18, female: true, arm: 1.6 }); puppet(g, { x: 230, y: H - 18, face: -1, s: .7, tail: true, arm: 3.4, pose: 'genou' });
      const r = 3 + Math.sin(t * 4); g.strokeStyle = '#f5d36a'; g.lineWidth = 2; g.beginPath(); g.arc(196, H - 66, r + 3, 0, TAU); g.stroke();
      bubble(g, "L'anneau de Rama…", 220, 40); },
    19(g, t) { sky(g, '#3a1d18', '#c2502a'); g.fillStyle = '#1e0f08'; for (let i = 0; i < 9; i++) { const x = i * 56, h = 50 + (i * 37 % 60); g.fillRect(x, H - 18 - h, 46, h); g.beginPath(); g.moveTo(x - 4, H - 18 - h); g.lineTo(x + 23, H - 40 - h); g.lineTo(x + 50, H - 18 - h); g.fill(); fire(g, x + 23, H - 30 - h, t + i * .3, 8, .8); }
      const k = (t % 3) / 3, x = 20 + k * 440, y = 70 - Math.abs(Math.sin(k * Math.PI * 3)) * 40;
      puppet(g, { x, y: y + 30, s: .7, tail: true, arm: -2, walk: t * 8 }); fire(g, x - 34, y - 34, t, 10, .8);
      word(g, 'FWOOSH !', 300, 60, t, '#f2b13a'); },
    21(g, t) { sky(g, '#d7e6df', '#a9c7bd');
      g.fillStyle = '#2f4a3a'; g.beginPath(); g.moveTo(W - 70, H - 44); g.quadraticCurveTo(W - 30, H - 86, W + 10, H - 70); g.lineTo(W + 10, H - 40); g.fill();      // Lanka on the horizon
      for (let i = 0; i < 4; i++) foliage(g, W - 52 + i * 14, H - 78 + Math.abs(i - 1.5) * 5, 7, t, '#24382c');
      waves(g, t, H - 44, '#4f8288', 4); waves(g, t * 1.3 + 2, H - 36, '#3c6b70', 5);
      const built = 10 + Math.min(12, Math.floor(t * 2.2));                                   // the bridge grows stone by stone toward Lanka
      for (let i = 0; i < built; i++) { const x = 8 + i * 20, y = H - 40 + Math.sin(i * 1.7) * 1.5;
        g.fillStyle = i % 2 ? '#6b5638' : '#5b4a33'; g.beginPath(); g.ellipse(x, y, 13, 6.5, Math.sin(i) * .2, 0, TAU); g.fill();
        g.fillStyle = 'rgba(240,215,160,.55)'; g.font = 'bold 5px serif'; g.textAlign = 'center'; g.fillText('राम', x, y + 2); }
      const end = 8 + (built - 1) * 20;
      for (let m = 0; m < 5; m++) { const mx = 30 + m * ((end - 40) / 4), ph = t * 4 + m * 1.3;  // a chain of monkeys passes the rocks along
        if (!bpic(g, 'vanara', mx, H - 44, 46, m % 2, Math.sin(ph) * .08)) puppet(g, { x: mx, y: H - 46, s: .45, tail: true, face: 1, arm: -1.2 + Math.sin(ph) * .9, walk: 0 }); }
      const k = (t * 1.1) % 1, rx = 30 + k * (end - 10), ry = H - 92 - Math.sin(k * Math.PI) * 26;  // the rock in flight from hand to hand
      if (k < .92) { g.fillStyle = '#7b6646'; g.beginPath(); g.arc(rx, ry, 6, 0, TAU); g.fill(); }
      else { word(g, 'PLOUF', end + 14, H - 64, 0, '#2d5560'); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1.2; for (let r = 0; r < 2; r++) { g.beginPath(); g.ellipse(end + 18, H - 40, 6 + r * 6 + (k - .92) * 80, 2 + r * 2, 0, 0, TAU); g.stroke(); } }
      const sq = (t * 30) % (end - 20);                                                          // the squirrel rolls in the sand and runs along
      g.fillStyle = '#6a4424'; g.beginPath(); g.ellipse(sq + 10, H - 49, 4.5, 2.8, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(sq + 15, H - 51, 2.2, 0, TAU); g.fill();
      g.beginPath(); g.moveTo(sq + 6, H - 50); g.quadraticCurveTo(sq - 2, H - 60, sq + 4, H - 62); g.lineWidth = 2.5; g.strokeStyle = '#6a4424'; g.stroke();
      bubble(g, 'Un pont en cinq jours !', 330, 30); },
    23(g, t) { sky(g, '#4b2a20', '#d7783c'); ground(g, '#1e110a');
      for (let i = 0; i < 14; i++) { const row = i % 3, bx = 130 + (i * 23) % 170, sw = ((t * 26 + i * 37) % 60) - 30;   // the army of monkeys and bears charges
        const hh = 60 - row * 7; bpic(g, i % 5 === 4 ? 'jambavan' : 'vanara', bx + sw * .5, H - 12 - row * 9, hh + (i % 5 === 4 ? 6 : 0), false, Math.sin(t * 8 + i) * .05); }
      bpic(g, 'elephant', 300, H - 34, 62, true, Math.sin(t * 3) * .02); bpic(g, 'elephant', 435, H - 12, 88, true, Math.sin(t * 3 + 1) * .02);   // Ravana's war elephants
      const k = (t % 3.2) / 3.2; ravana(g, 360, H - 18, 1.05, t, 3.8);
      puppet(g, { x: 90, y: H - 18, bow: true, arm: -.25, draw: k < .5 ? k * 2 : 0, crown: true });
      if (k > .5 && k < .88) { const ax = 120 + (k - .5) / .38 * 230; arrow(g, ax, H - 84, '#f0c24a'); fire(g, ax + 6, H - 80, t, 6, .5); } impact(g, 358, H - 84, (k - .88) / .12);
      if (k > .92) word(g, 'BRAHMASTRA !', 300, 60, 0, '#f0c24a');
      g.save(); g.translate(170 + Math.sin(t) * 30, 92); if (!pic(g, 'hanuman_vol', 0, 36, 46, false, 0)) puppet(g, { x: 0, y: 30, s: .45, tail: true, arm: -2.6 }); g.fillStyle = '#3a5a2a'; g.beginPath(); g.moveTo(-4, 20); g.lineTo(18, -6); g.lineTo(42, 20); g.fill(); g.restore(); },
    24(g, t) { sky(g, '#16152e', '#4a2f4f'); for (let i = 0; i < 46; i++) { g.fillStyle = `rgba(255,240,200,${.35 + .4 * Math.sin(t * 2 + i)})`; g.fillRect((i * 97) % W, (i * 53) % 110, 1.6, 1.6); }
      // fireworks: bursts of sparks on a cycle
      for (let f = 0; f < 3; f++) { const k = ((t * .45 + f / 3) % 1), fx = 90 + f * 150 + (f % 2) * 30, fy = 50 + (f % 2) * 18, col = ['#ffcf6a', '#ff7a4a', '#f3e1ff'][f];
        if (k < .25) { g.fillStyle = col; g.fillRect(fx, H - 40 - (H - 40 - fy) * k / .25, 1.5, 6); }
        else { const r = (k - .25) * 70, al = 1 - (k - .25) / .75; g.fillStyle = col; g.globalAlpha = al; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; g.beginPath(); g.arc(fx + Math.cos(a) * r, fy + Math.sin(a) * r + (k - .25) * 20, 1.6, 0, TAU); g.fill(); } g.globalAlpha = 1; } }
      // Ayodhya skyline: domes, temple towers, flags; windows glow
      g.fillStyle = '#1a0f12'; const sk = [[10, 60, 'd'], [70, 40, 's'], [112, 76, 'd'], [190, 46, 's'], [238, 64, 'd'], [305, 54, 's'], [360, 80, 'd'], [440, 46, 's']];
      for (const [x, w, k] of sk) { const top = H - 22 - (k === 's' ? 70 : 46); g.fillRect(x, top, w, H - 22 - top);
        if (k === 'd') { g.beginPath(); g.ellipse(x + w / 2, top, w * .32, w * .3, 0, Math.PI, 0); g.fill(); g.fillRect(x + w / 2 - 1, top - w * .3 - 10, 2, 10); }
        else { g.beginPath(); g.moveTo(x + 4, top); g.lineTo(x + w / 2, top - 46); g.lineTo(x + w - 4, top); g.fill(); g.fillStyle = '#c2271b'; g.beginPath(); g.moveTo(x + w / 2, top - 46); g.lineTo(x + w / 2 + 10, top - 42); g.lineTo(x + w / 2, top - 39); g.fill(); g.fillStyle = '#1a0f12'; }
        for (let wy = top + 10; wy < H - 32; wy += 14) for (let wx = x + 6; wx < x + w - 6; wx += 12) { g.fillStyle = `rgba(255,200,110,${.45 + .4 * Math.sin(t * 3 + wx * .3 + wy)})`; g.fillRect(wx, wy, 4, 6); } g.fillStyle = '#1a0f12'; }
      ground(g, '#140c06'); const lit = Math.min(48, Math.floor(t * 9));
      for (let row = 0; row < 2; row++) for (let i = 0; i < 24; i++) { const n = row * 24 + i, x = 10 + i * 20 + row * 10, y = H - 16 + row * 8;   // diyas light up one by one
        g.fillStyle = '#7a4a1c'; g.beginPath(); g.ellipse(x, y, 5, 2.4, 0, 0, Math.PI); g.fill();
        if (n <= lit) { const gl = g.createRadialGradient(x, y - 6, 0, x, y - 6, 14); gl.addColorStop(0, 'rgba(255,190,90,.45)'); gl.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = gl; g.fillRect(x - 14, y - 20, 28, 28);
          g.fillStyle = '#ffd77a'; g.beginPath(); g.ellipse(x, y - 5, 2.2, 4.5 + Math.sin(t * 9 + n) * 1.2, 0, 0, TAU); g.fill(); } }
      for (let i = 0; i < 9; i++) { const px = 40 + i * 50 + (i % 2) * 12, up = Math.sin(t * 2 + i) * .3;   // the crowd raises lamps toward the sky
        puppet(g, { x: px, y: H - 8, s: .55, face: i < 5 ? 1 : -1, arm: -2.5 + up, col: '#0d0807', female: i % 3 === 1, norim: true });
        const hx = px + (i < 5 ? 8 : -8), hy = H - 8 - 78 * .55; g.fillStyle = 'rgba(255,200,100,.35)'; g.beginPath(); g.arc(hx, hy, 7, 0, TAU); g.fill(); g.fillStyle = '#ffd77a'; g.beginPath(); g.arc(hx, hy, 2, 0, TAU); g.fill(); }
      const x = Math.min(250, 40 + t * 60), cy = 70 + Math.sin(t * 2) * 5;   // the Pushpaka arrives and stays above the city, dark against its own halo
      const hg = g.createRadialGradient(x, cy - 6, 6, x, cy - 6, 70); hg.addColorStop(0, 'rgba(255,226,150,.95)'); hg.addColorStop(.5, 'rgba(255,190,90,.35)'); hg.addColorStop(1, 'rgba(255,190,90,0)');
      g.fillStyle = hg; g.fillRect(x - 70, cy - 76, 140, 140); chariot(g, x, cy, .8);
      bubble(g, 'Diwali : Rama est de retour !', 370, 30); },
  };
  // chat battle (B): every tap charges Rama's bow; ten charges fire an arrow that knocks off one of Ravana's heads
  const ORDER = [0, 9, 1, 8, 2, 7, 3, 6, 5];
  window.BATTLE = { power: 0, shots: [], gone: new Set(), falls: [], won: 0, taps: 0 };
  window.battleTap = () => { const B = BATTLE; if (B.won) { if (performance.now() - B.won > 1500) { battleReset(); const c = document.getElementById('thcap'); if (c) c.textContent = L('Chat : tapez pour charger l\'arc de Rama !', 'Chat: tap to charge Rama\'s bow!'); document.getElementById('theatre').classList.remove('won'); } return; } B.taps++; B.power = Math.min(10, B.power + 2);   // 5 taps per arrow, 50 for the ten heads
    if (window.MUSIC) MUSIC.sfx('tap', B.power / 10);
    if (B.power >= 10) { B.power = 0; B.shots.push(performance.now()); if (window.MUSIC) MUSIC.sfx('shoot'); } };
  window.battleReset = () => Object.assign(BATTLE, { power: 0, shots: [], gone: new Set(), falls: [], won: 0, taps: 0 });
  S.battle = (g, t) => { const B = BATTLE, now = performance.now(), rx = 360, ry = H - 18, rs = 1.05;
    sky(g, '#4b2a20', '#d7783c'); ground(g, '#1e110a');
    const dtf = Math.min(.1, (now - (B.last || now)) / 1000); B.last = now; B.power = Math.max(0, B.power - dtf * .25);                                       // the charge slowly fades if the chat stops
    // shots in flight; on arrival a head falls (the last arrow takes the main head)
    B.shots = B.shots.filter(st => { const k = (now - st) / 700;
      if (k < 1) { const ax = 120 + k * 230; arrow(g, ax, H - 84, '#f0c24a'); fire(g, ax + 6, H - 80, t, 6, .5); return true; }
      const left = ORDER.filter(h => !B.gone.has(h));
      if (left.length) { const h = left[0], a = -Math.PI / 2 + (h - 4.5) * .2; B.gone.add(h);
        B.falls.push({ x: rx + Math.cos(a) * 16 * 1.6 * rs, y: ry + (-86 + Math.sin(a) * 16 + 14) * rs, vx: (h < 4.5 ? -1 : 1) * (1 + Math.random()), vy: -3, r: 0, t0: now }); }
      else if (!B.won) B.won = now;
      B.hit = now; if (window.MUSIC) MUSIC.sfx(B.won ? 'fall' : 'hit'); return false; });
    const fall = B.won ? Math.min(1, (now - B.won) / 900) : 0;
    g.save(); g.translate(rx + 20 - fall * 110, ry + fall * 10); g.rotate(fall * 1.45); g.translate(-rx - 20, -ry); g.globalAlpha = 1 - fall * .35;
    ravana(g, rx, ry, rs, t, 3.8, B.gone); g.restore();
    if (B.hit && now - B.hit < 400) impact(g, rx - 2, H - 84, (now - B.hit) / 400);
    for (const f of B.falls) { const dt = (now - f.t0) / 16; const x = f.x + f.vx * dt, y = Math.min(H - 22, f.y + f.vy * dt + .09 * dt * dt);
      g.save(); g.translate(x, y); g.rotate(dt * .08 * f.vx); g.fillStyle = '#4a0c0c'; g.beginPath(); g.ellipse(0, 0, 6, 7, 0, 0, TAU); g.fill();
      g.beginPath(); g.moveTo(-4, -5); g.lineTo(0, -13); g.lineTo(4, -5); g.fill(); g.restore(); }
    const dr = B.power / 10;
    puppet(g, { x: 90, y: H - 18, bow: true, arm: -.25, draw: dr, crown: true });
    if (dr > .6) { g.save(); g.globalAlpha = (dr - .6) * 2; g.fillStyle = '#f0c24a'; g.shadowColor = '#ffd36a'; g.shadowBlur = 14; g.beginPath(); g.arc(112, H - 86, 4 + dr * 4, 0, TAU); g.fill(); g.restore(); }
    // power gauge and counters
    g.save(); g.fillStyle = 'rgba(247,236,210,.9)'; g.fillRect(20, 16, 160, 12); g.fillStyle = dr > .8 ? '#f0c24a' : '#8e2416'; g.fillRect(22, 18, 156 * dr, 8);
    g.font = '600 12px Corm, serif'; g.fillStyle = '#fbeed2'; g.fillText(L('PUISSANCE DE L\'ARC', 'BOW POWER'), 20, 42);
    g.textAlign = 'right'; g.fillText(L('Têtes de Ravana : ', "Ravana's heads: ") + (10 - B.gone.size - (B.won ? 1 : 0)) + ' / 10', W - 16, 26); g.fillText(B.taps + L(' coups envoyés', ' shots sent'), W - 16, 42); g.restore();
    if (B.won) { word(g, 'VICTOIRE !', W / 2, 80, Math.min((now - B.won) / 1000, 1.2), '#f0c24a'); if (!B.petals) { B.petals = 1; const c = document.getElementById('thcap'); if (c) c.textContent = matchMedia('(pointer: coarse)').matches ? L('Ravana est vaincu ! Touchez pour rejouer', 'Ravana is defeated! Tap to play again') : L('Ravana est vaincu ! Clic ou R : rejouer · Échap : fermer', 'Ravana is defeated! Click or R: play again · Esc: close'); document.getElementById('theatre').classList.add('won'); if (window.petals) petals(); if (window.MUSIC) MUSIC.sfx('win'); } }
    else B.petals = 0;
  };
  window.SCENES = S; window.SK = { bpic, pic, feather, arrow, impact, foliage, trunk, puppet, sky, ground, waves, bird, word, bubble, fire, ravana, chariot, deer, limb, sun, HERO, noTags: () => { tagN = 99; tagT = 9; tagI = 0; } };
  let raf = null, GR = null;
  function finish(g, t) {
    const hz = g.createLinearGradient(0, H - 70, 0, H); hz.addColorStop(0, 'rgba(240,220,180,0)'); hz.addColorStop(1, 'rgba(240,220,180,.22)'); g.fillStyle = hz; g.fillRect(0, H - 70, W, 70);
    const bl = g.createRadialGradient(W * .7, H * .35, 10, W * .7, H * .35, W * .6); bl.addColorStop(0, 'rgba(255,230,170,.16)'); bl.addColorStop(1, 'rgba(255,230,170,0)'); g.globalCompositeOperation = 'lighter'; g.fillStyle = bl; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
    if (!GR) { GR = document.createElement('canvas'); GR.width = GR.height = 128; const q = GR.getContext('2d'), d = q.createImageData(128, 128); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 16; } q.putImageData(d, 0, 0); }
    g.save(); g.globalCompositeOperation = 'overlay'; g.fillStyle = g.createPattern(GR, 'repeat'); g.translate((t * 97 | 0) % 128, (t * 61 | 0) % 128); g.fillRect(-128, -128, W + 256, H + 256); g.restore();
    const vg = g.createRadialGradient(W / 2, H / 2, H * .45, W / 2, H / 2, W * .62); vg.addColorStop(0, 'rgba(40,20,5,0)'); vg.addColorStop(1, 'rgba(40,20,5,.35)'); g.fillStyle = vg; g.fillRect(0, 0, W, H); }
  window.stopScene = () => cancelAnimationFrame(raf);
  window.renderAt = (n, g, t) => { tagI = 0; tagN = +n; tagT = t; S[n](g, t); finish(g, t); };   // one frame at time t, name tags included (video export)
  window.renderStill = (n, g, t) => { tagI = 0; tagN = +n; tagT = 9; S[n](g, t); finish(g, t); };   // one frame, no name tags (posters)
  window.playScene = function (n, canvas) { if (window.stopTheatre && canvas && canvas.id !== 'thc') {}
    cancelAnimationFrame(raf); if (!S[n] || !canvas) return false;
    const g = canvas.getContext('2d'), dpr = Math.min(4, Math.max(Math.min(2, devicePixelRatio || 1), (canvas.clientWidth || W) * (devicePixelRatio || 1) / W)); canvas.width = W * dpr; canvas.height = H * dpr;
    const big = canvas.id === 'thc';   // theatre: sharp at its real size, slow camera push-in
    const t0 = performance.now(), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const loop = now => { const t = reduce ? 1.2 : (now - t0) / 1000; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      if (big && n !== 'battle') { const z = 1 + Math.min(t, 12) * .006; g.translate(W / 2, H * .6); g.scale(z, z); g.translate(-W / 2, -H * .6); }
      tagI = 0; tagN = +n; tagT = t; S[n](g, t); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      finish(g, t);
      if (big && n !== 'battle') {   // theatre: a flickering oil lamp behind the paper screen, it follows the pointer
        const L = window.LAMP || { x: W * .45, y: H * .45 }, fl = 1 + .05 * Math.sin(t * 13) + .03 * Math.sin(t * 31 + 1.7), r = 300 * fl;
        const lg = g.createRadialGradient(L.x, L.y, 10, L.x, L.y, r); lg.addColorStop(0, 'rgba(255,205,130,.16)'); lg.addColorStop(.45, 'rgba(120,60,20,.05)'); lg.addColorStop(1, 'rgba(18,7,2,.62)');
        g.fillStyle = lg; g.fillRect(0, 0, W, H);
        g.strokeStyle = 'rgba(80,45,20,.06)'; g.lineWidth = .6; for (let i = 0; i < 26; i++) { const y = (i * 37) % H; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(W * .3, y + 3, W * .6, y - 3, W, y + 1); g.stroke(); }   // paper fibres
      }
      if (!reduce) raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop); return true;
  };
})();
// extra scenes (Shabari, Hanuman, Rameshwaram) — same articulated kit
Object.assign(window.SCENES, (() => { const K = window.SK, H = 220, W = 480, TAU = Math.PI * 2;
  return {
    13(g, t) { K.sky(g, '#e9d9a6', '#b98f4f'); K.ground(g); K.trunk(g, 70, H - 18, 120, '#2f1a0b'); K.foliage(g, 70, 70, 46, t, '#2f1a0b');
      g.fillStyle = '#3a2412'; g.beginPath(); g.moveTo(120, H - 18); g.quadraticCurveTo(150, H - 80, 190, H - 18); g.fill();
      K.puppet(g, { x: 320, y: H - 18, face: -1, bow: true, arm: .9 + Math.sin(t) * .05 }); K.puppet(g, { x: 250, y: H - 18, female: true, kneel: true, arm: -.2 + Math.sin(t * 2) * .15, col: '#4a2a1a' });
      for (let i = 0; i < 5; i++) { const k = ((t * .8 + i / 5) % 1); g.fillStyle = '#9e2a18'; g.beginPath(); g.arc(270 + k * 34, H - 74 - Math.sin(k * Math.PI) * 18, 4, 0, TAU); g.fill(); }
      K.bubble(g, 'Goûte, elles sont sucrées !', 250, 34); },
    14(g, t) { K.sky(g, '#f3d9a0', '#c98a4a'); K.ground(g); g.fillStyle = '#5a3a1c'; g.beginPath(); g.ellipse(400, H - 18, 120, 70, 0, Math.PI, 0); g.fill();
      K.puppet(g, { x: 130, y: H - 18, bow: true, arm: 1.0 }); K.puppet(g, { x: 170, y: H - 18, bow: true, arm: 1.1 });
      const k = Math.min(1, (t % 5) / 1.8); K.puppet(g, { x: 300 - k * 70, y: H - 18, face: -1, kneel: k >= 1, tail: true, arm: k >= 1 ? 3.6 : 3.2, walk: k < 1 ? t * 6 : 0, pose: k >= 1 ? 'genou' : undefined });
      K.bubble(g, 'Hanuman reconnaît Rama', 300, 34); },
    22(g, t) { K.sky(g, '#f1d39a', '#d28d4e'); K.waves(g, t, H - 52, '#3f6e78', 4); K.ground(g, '#6b5434');
      g.fillStyle = '#4a3a2c'; g.beginPath(); g.ellipse(300, H - 24, 28, 8, 0, 0, TAU); g.fill(); g.beginPath(); g.roundRect(289, H - 66, 22, 42, 11); g.fill();
      K.puppet(g, { x: 232, y: H - 18, kneel: true, crown: true, bow: false, arm: -.35 });
      for (let i = 0; i < 7; i++) { const k = (t * 1.5 + i / 7) % 1; g.fillStyle = 'rgba(190,225,240,.95)'; g.beginPath(); g.arc(266 + k * 26, H - 86 + k * 22, 2.4, 0, TAU); g.fill(); }
      K.bubble(g, 'Rama adore Shiva sur le rivage', 300, 34); },
  }; })());
// remaining stops, drawn with the shared kit
Object.assign(window.SCENES, (() => { const K = window.SK, H = 220, W = 480;
  return {
    6(g, t) { K.sky(g, '#f6c77e', '#d98b4c'); K.sun(g, 390, 120, 40, '#fbe3a3'); K.waves(g, t, H - 50, '#6a7f86', 4); K.waves(g, t + 2, H - 34, '#4f6670', 3);
      const x = 60 + ((t * 30) % 380); g.fillStyle = '#2a160a'; g.beginPath(); g.moveTo(x - 60, H - 52); g.lineTo(x + 60, H - 52); g.lineTo(x + 46, H - 38); g.lineTo(x - 46, H - 38); g.fill();
      K.puppet(g, { x: x - 30, y: H - 52, s: .6, bow: true, arm: 1.2 }); K.puppet(g, { x: x - 6, y: H - 52, s: .6, female: true }); K.puppet(g, { x: x + 18, y: H - 52, s: .6, bow: true, arm: 1.2 });
      K.puppet(g, { x: x + 46, y: H - 52, s: .6, arm: -.6 }); K.limb(g, x + 52, H - 92, x + 70, H - 30, 2); K.bubble(g, 'Guha leur fait traverser le Gange', 240, 34); },
    7(g, t) { K.sky(g, '#f4e0aa', '#d9b06a'); g.fillStyle = '#7d8e8c'; g.fillRect(0, H - 60, W / 2, 44); g.fillStyle = '#4d6b78'; g.fillRect(W / 2, H - 60, W / 2, 44);
      g.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 6; i++) g.fillRect(W / 2 - 3 + Math.sin(t * 2 + i) * 6, H - 58 + i * 7, 6, 3); K.ground(g);
      g.fillStyle = '#2a160a'; g.fillRect(40, H - 68, 56, 50); g.beginPath(); g.moveTo(32, H - 68); g.lineTo(68, H - 98); g.lineTo(104, H - 68); g.fill();
      K.puppet(g, { x: 250, y: H - 18, arm: .3 }); K.puppet(g, { x: 300, y: H - 18, bow: true, kneel: true, arm: -.4 });
      K.bubble(g, 'Gange + Yamuna : le confluent', 240, 34); },
    9(g, t) { K.sky(g, '#c9cf9a', '#7d7a3e'); K.ground(g, '#2c2a12'); for (let i = 0; i < 7; i++) K.foliage(g, 20 + i * 75, H - 70, 46, t, '#353a16');
      const k = (t % 3) / 3; K.puppet(g, { x: 330, y: H - 18, s: 1.7, face: -1, arm: 3.0 + Math.sin(t * 3) * .3, walk: t * 2 });
      K.puppet(g, { x: 70, y: H - 18, bow: true, arm: -.3, draw: k < .5 ? k * 2 : 0 }); K.puppet(g, { x: 120, y: H - 18, sword: true, arm: -.8 + Math.sin(t * 6) * .5 });
      if (k > .5 && k < .85) K.arrow(g, 100 + (k - .5) / .35 * 210, H - 84); K.impact(g, 318, H - 90, (k - .85) / .15); K.word(g, 'GRAOU !', 330, 50, t); },
    16(g, t) { K.sky(g, '#cfe0dc', '#9fb9a8'); K.waves(g, t, H - 40, '#3c6b70', 5); g.fillStyle = '#3a2a18'; g.beginPath(); g.moveTo(0, H - 18); g.lineTo(0, 84); g.bezierCurveTo(40, 70, 100, 92, 150, 108); g.bezierCurveTo(176, 118, 186, 150, 206, H - 18); g.fill();
      for (let i = 0; i < 4; i++) K.foliage(g, 14 + i * 26, 76 + i * 4, 11, t, '#2f2412');
      const grow = Math.min(1, (t % 5) / 3); if (!K.bpic(g, grow >= 1 ? 'sampati_ailes' : 'sampati_sans', 110, 108, 56 + grow * 14, true, Math.sin(t * 3) * .03)) K.bird(g, 110, 92 - grow * 10, t * grow, .55 + grow * .25);
      for (let i = 0; i < 4; i++) if (!K.bpic(g, i === 3 ? 'jambavan' : 'vanara', 230 + i * 50, H - 26 + Math.abs(Math.sin(t * 2 + i)) * -2, 52, false)) K.puppet(g, { x: 230 + i * 50, y: H - 30, s: .6, tail: true, arm: -.5 - i * .2, walk: t * 2 + i });
      K.bubble(g, '« Sita est à Lanka ! »', 330, 34); },
    20(g, t) { K.sky(g, '#d6c7a2', '#9a8b68'); K.waves(g, t, H - 40, '#466c72', 4); K.ground(g, '#3a2614');
      const k = Math.min(1, (t % 5) / 2.5); K.puppet(g, { x: 420 - k * 170, y: H - 18, face: -1, crown: true, kneel: k >= 1, arm: 3.4, walk: t * 5 });
      K.puppet(g, { x: 150, y: H - 18, bow: true, arm: .6, crown: true }); K.puppet(g, { x: 100, y: H - 18, s: .8, tail: true, arm: .4 });
      K.bubble(g, '« Je demande ta protection »', 300, 34); },
  }; })());

// ---- the opening books: Bala Kanda (steps 1-4) ----
Object.assign(window.SCENES, (() => { const K = window.SK, H = 220, W = 480, TAU = Math.PI * 2;
  const DAY = ['#f6dea6', '#e3b36f'], DUSK = ['#f2c27a', '#c9784a'], STORM = ['#8a7a8e', '#c9906a'];
  function palace(g, x, w, h, col) {   // a pavilion with a dome and two small towers, as in the miniatures
    g.fillStyle = col; g.fillRect(x, H - 18 - h, w, h);
    g.beginPath(); g.ellipse(x + w / 2, H - 18 - h, w * .3, w * .28, 0, Math.PI, 0); g.fill(); g.fillRect(x + w / 2 - 1, H - 18 - h - w * .28 - 9, 2, 9);
    [x + 3, x + w - 11].forEach(tx => { g.fillRect(tx, H - 18 - h - 16, 8, 16); g.beginPath(); g.moveTo(tx - 2, H - 34 - h); g.lineTo(tx + 4, H - 46 - h); g.lineTo(tx + 10, H - 34 - h); g.fill(); });
    g.fillStyle = 'rgba(255,214,140,.55)'; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(x + w * (k + 1) / 4, H - 18 - h * .45, 4, 9, 0, Math.PI, 0); g.fill(); g.fillRect(x + w * (k + 1) / 4 - 4, H - 18 - h * .45, 8, 10); }
  }
  function pillars(g, col) { g.fillStyle = col; for (let x = 20; x < W; x += 92) { g.fillRect(x, 20, 12, H - 38); g.fillRect(x - 5, 20, 22, 7); g.fillRect(x - 5, H - 26, 22, 8); }
    g.fillRect(0, 12, W, 9); g.fillStyle = 'rgba(178,38,27,.75)'; for (let x = 0; x < W; x += 46) { g.beginPath(); g.moveTo(x, 21); g.quadraticCurveTo(x + 23, 42, x + 46, 21); g.fill(); } }   // red festoons
  function stone(g, x, y, r) { g.fillStyle = '#6e6458'; g.strokeStyle = '#2a160a'; g.lineWidth = 1; g.beginPath(); for (let k = 0; k < 7; k++) { const a = k / 7 * TAU, rr = r * (.8 + .2 * Math.sin(k * 3.1)); g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); g.stroke(); }
  return {
    1(g, t) { K.sky(g, ...DAY); palace(g, 20, 120, 70, '#c98f5a'); palace(g, 340, 120, 62, '#c98f5a'); palace(g, 170, 140, 90, '#d9a26a'); K.ground(g, '#7a4a24');
      const fx = 240, fy = H - 22; g.fillStyle = '#6b3a1c'; g.fillRect(fx - 22, fy - 6, 44, 8);                 // the sacrificial fire and its altar
      K.fire(g, fx, fy - 4, t, 18, 1.1);
      const k = (t % 5) / 5, by = fy - 30 - Math.min(1, k * 2) * 50;                                            // the golden bowl rises out of the flames
      g.save(); g.globalAlpha = Math.min(1, k * 4, (1 - k) * 4); g.fillStyle = 'rgba(255,226,150,.5)'; g.beginPath(); g.arc(fx, by, 22, 0, TAU); g.fill();
      g.fillStyle = '#e8b830'; g.strokeStyle = '#8a4a10'; g.lineWidth = 1.2; g.beginPath(); g.ellipse(fx, by, 15, 6, 0, 0, Math.PI); g.lineTo(fx - 15, by); g.fill(); g.stroke();
      g.fillStyle = '#fbf3dc'; g.beginPath(); g.ellipse(fx, by, 15, 3.5, 0, 0, TAU); g.fill(); g.stroke(); g.restore();
      K.puppet(g, { x: 120, y: H - 18, hero: 'Dasharatha' }); K.puppet(g, { x: 360, y: H - 18, hero: 'Kausalya', face: -1 }); K.pic(g, 'rama_bebe', 300, H - 18, 34 + Math.sin(t * 2) * 1.2);
      K.bubble(g, 'Quatre fils sont nés !', 240, 26); },
    2(g, t) { K.sky(g, ...DUSK); for (let i = 0; i < 9; i++) { K.trunk(g, 10 + i * 58, H - 18, 70 + (i % 3) * 14, '#3a2414'); K.foliage(g, 10 + i * 58, H - 100 - (i % 3) * 14, 26, t, '#2f4a24'); } K.ground(g, '#3a2414');
      K.puppet(g, { x: 70, y: H - 18, s: .92, hero: 'Vishvamitra' }); K.puppet(g, { x: 170, y: H - 18, hero: 'Rama', pose: 'tir', s: 1 });
      const k = (t % 2.6) / 2.6, hit = k > .62; K.puppet(g, { x: 395 + (hit ? Math.sin(t * 40) * 2 : 0), y: H - 18, hero: 'Tataka', face: -1 });
      for (let i = 0; i < 3; i++) { const q = (t * .9 + i / 3) % 1; stone(g, 360 - q * 150, 70 + q * 60 - Math.sin(q * Math.PI) * 40, 6 + i); }   // a rain of stones
      if (!hit) K.arrow(g, 205 + k / .62 * 160, 120, '#2a160a'); else K.impact(g, 380, 118, (k - .62) / .38);
      K.bubble(g, 'Protège le sacrifice, Rama !', 120, 26); },
    3(g, t) { K.sky(g, '#f4e2b4', '#e0b66e'); pillars(g, '#8a5a2c'); K.ground(g, '#6b3a1c');
      K.puppet(g, { x: 80, y: H - 18, hero: 'Janaka' }); K.puppet(g, { x: 395, y: H - 18, hero: 'Sita', face: -1 });
      const k = (t % 4) / 4, cx = 240;                                                                      // k<.25: the bow of Shiva waits; .25-.7: Rama bends it; then it snaps
      if (k < .25) { K.pic(g, 'arc_shiva', 335, H - 18, 20); K.puppet(g, { x: 200, y: H - 18, hero: 'Rama', pose: 'sansarc' }); }
      else if (k < .7) { K.puppet(g, { x: cx, y: H - 18, hero: 'Rama', pose: 'tend' }); }
      else { const f = (k - .7) / .3; K.puppet(g, { x: cx, y: H - 18, hero: 'Rama', pose: 'casse' }); K.impact(g, cx, 70, f); K.word(g, 'CRAC !', cx, 40, (k - .7) * 4); } },
    4(g, t) { K.sky(g, ...STORM); const fl = (t % 3.2) < .12; if (fl) { g.fillStyle = 'rgba(255,250,230,.55)'; g.fillRect(0, 0, W, H); g.strokeStyle = '#fff6d8'; g.lineWidth = 2; g.beginPath(); g.moveTo(330, 10); g.lineTo(316, 40); g.lineTo(330, 44); g.lineTo(312, 80); g.stroke(); }   // lightning
      g.fillStyle = '#5a4a3a'; g.beginPath(); g.moveTo(0, H - 18); g.bezierCurveTo(120, H - 40, 300, H - 30, W, H - 50); g.lineTo(W, H - 18); g.fill(); K.ground(g, '#5a3a1c');
      K.puppet(g, { x: 70, y: H - 18, s: .9, hero: 'Dasharatha' }); K.puppet(g, { x: 200, y: H - 18, hero: 'Rama' }); K.puppet(g, { x: 380, y: H - 18, hero: 'Parashurama', face: -1 });
      const k = (t % 4) / 4; if (k > .5) K.arrow(g, 210 + (k - .5) * 2 * 120, 92 - (k - .5) * 120, '#e8b830');   // the arrow that cannot be wasted flies to the sky
      K.bubble(g, "Bande l'arc de Vishnu, si tu peux !", 330, 26); },
  };
})());

// ---- the last book: Uttara Kanda (steps 25-28) ----
Object.assign(window.SCENES, (() => { const K = window.SK, H = 220, W = 480, TAU = Math.PI * 2;
  function hut(g, x, col) { g.fillStyle = col; g.fillRect(x, H - 58, 70, 40); g.beginPath(); g.moveTo(x - 10, H - 56); g.quadraticCurveTo(x + 35, H - 98, x + 80, H - 56); g.fill();
    g.fillStyle = 'rgba(20,10,4,.55)'; g.fillRect(x + 26, H - 44, 18, 26); }
  function note(g, x, y, a) { g.save(); g.globalAlpha = a; g.fillStyle = '#4a2a10'; g.beginPath(); g.ellipse(x, y, 4, 3, -.4, 0, TAU); g.fill(); g.fillRect(x + 3, y - 16, 1.6, 16); g.beginPath(); g.moveTo(x + 4.6, y - 16); g.quadraticCurveTo(x + 12, y - 12, x + 9, y - 5); g.lineTo(x + 4.6, y - 12); g.fill(); g.restore(); }
  return {
    25(g, t) { K.sky(g, '#f4d9a0', '#cf9a5c'); g.fillStyle = '#b07a48'; [[10, 80], [70, 110], [150, 70]].forEach(([x, h]) => { g.fillRect(x, H - 18 - h, 56, h); g.beginPath(); g.ellipse(x + 28, H - 18 - h, 18, 16, 0, Math.PI, 0); g.fill(); }); K.ground(g, '#6b4a24');
      K.puppet(g, { x: 110, y: H - 18, hero: 'Rama', pose: 'sansarc' });
      const k = Math.min(1, (t % 7) / 5), x = 260 + k * 170;                                                   // Lakshmana leads Sita away from the city
      K.puppet(g, { x: x + 40, y: H - 18, hero: 'Lakshmana', walk: t * 5, face: -1 }); K.puppet(g, { x, y: H - 18, hero: 'Sita', pose: 'pleurs', walk: t * 5 + 1, face: -1 });
      K.bubble(g, 'Le peuple murmure…', 150, 26); },
    26(g, t) { K.sky(g, '#f2e6b8', '#bcd08a'); for (let i = 0; i < 6; i++) { K.trunk(g, 300 + i * 34, H - 18, 80 + (i % 2) * 20, '#4a3018'); K.foliage(g, 300 + i * 34, H - 106 - (i % 2) * 20, 26, t, '#3f6a2a'); }
      hut(g, 20, '#8a6a3a'); K.waves(g, t, H - 26, '#6a8f9a', 2); K.ground(g, '#5a4a24');
      K.puppet(g, { x: 140, y: H - 18, hero: 'Valmiki' }); K.puppet(g, { x: 230, y: H - 18, hero: 'Sita' }); K.puppet(g, { x: 340, y: H - 18, hero: 'lavakusha', s: .95 });
      for (let i = 0; i < 4; i++) { const q = (t * .35 + i / 4) % 1; note(g, 330 + Math.sin(q * 6 + i) * 18, 110 - q * 90, Math.min(1, (1 - q) * 2)); }   // the poem, sung
      K.bubble(g, 'Lava et Kusha sont nés', 240, 26); },
    27(g, t) { K.sky(g, '#f0d6a0', '#c98a52'); K.ground(g, '#6b3a1c');
      const k = (t % 8) / 8, open = Math.max(0, Math.min(1, (k - .2) / .2)), rise = Math.max(0, Math.min(1, (k - .35) / .25)), sink = Math.max(0, Math.min(1, (k - .65) / .25));
      K.puppet(g, { x: 70, y: H - 18, hero: 'Rama', pose: 'sansarc' }); K.puppet(g, { x: 160, y: H - 18, hero: 'lavakusha', s: .9 });
      if (open) { const gl = g.createRadialGradient(330, H - 18, 4, 330, H - 18, 90); gl.addColorStop(0, `rgba(255,222,140,${.9 * open})`); gl.addColorStop(1, 'rgba(255,222,140,0)'); g.fillStyle = gl; g.fillRect(230, H - 110, 200, 110);
        g.fillStyle = '#1a0d05'; g.beginPath(); g.ellipse(330, H - 16, 60 * open, 7 * open, 0, 0, TAU); g.fill(); }   // the ground splits open
      g.save(); g.beginPath(); g.rect(0, 0, W, H - 16); g.clip();
      K.puppet(g, { x: 310, y: H - 18 + sink * 140, hero: 'Sita', pose: 'assise' });
      K.puppet(g, { x: 385, y: rise ? H - 18 + (1 - rise) * 140 + sink * 140 : H + 400, hero: 'Bhumi', s: .95 }); g.restore();   // the Earth goddess rises, then takes Sita down
      for (let i = 0; i < 10 && sink; i++) { const q = (t * .5 + i / 10) % 1; g.fillStyle = `rgba(232,${120 + i * 10},90,${1 - q})`; g.beginPath(); g.arc(250 + i * 17, q * 150, 3, 0, TAU); g.fill(); }   // a rain of flowers
      K.bubble(g, 'Terre, ma mère, reprends-moi', 300, 26); },
    28(g, t) { K.sky(g, '#f2b86e', '#8a5a6a'); K.sun(g, 380, 70, 34, '#fbe3a3'); K.waves(g, t, H - 58, '#4f7a8a', 4); K.waves(g, t + 1.5, H - 40, '#3f6578', 3);
      g.fillStyle = '#5a3a1c'; g.beginPath(); g.moveTo(0, H); g.lineTo(0, H - 34); g.quadraticCurveTo(120, H - 44, 190, H - 30); g.lineTo(190, H); g.fill();
      const k = Math.min(1, (t % 9) / 6), x = 150 + k * 190, y = H - 30 + k * 26;                                    // Rama walks into the river and glows
      const gl = g.createRadialGradient(x, y - 70, 6, x, y - 70, 70 + k * 30); gl.addColorStop(0, `rgba(255,236,170,${.3 + k * .6})`); gl.addColorStop(1, 'rgba(255,236,170,0)'); g.fillStyle = gl; g.fillRect(x - 110, y - 180, 220, 200);
      g.save(); g.beginPath(); g.rect(0, 0, W, H - 30 + 4); g.clip(); g.globalAlpha = 1 - k * .55; K.puppet(g, { x, y, hero: 'Rama', pose: 'sansarc', walk: t * 4 }); g.restore(); K.waves(g, t + .7, H - 22, 'rgba(63,101,120,.85)', 2);   // the river closes over his feet
      for (let i = 0; i < 6; i++) K.puppet(g, { x: 20 + i * 26, y: H - 32, s: .5, face: 1, walk: t * 4 + i, col: '#1a0f12', female: i % 2 === 1, norim: true, arm: 1.4 });   // all Ayodhya follows
      K.bubble(g, 'Rama retourne au ciel', 300, 26); },
  };
})());
