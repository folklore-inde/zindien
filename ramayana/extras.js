// Extra overlays in one Rajput folio with five tabs: heroes, families, Ravana's ten heads, divine weapons, the Ramayana in the world.
// Opened with the ✦ button or the keys G (heroes), K (families), 0 (Ravana), E (weapons), W (world). Esc closes, ← → change tab.
(() => {
  const T = (o) => (window.LANG === 'en' ? o.en : o.fr), L2 = (fr, en) => (window.LANG === 'en' ? en : fr);
  const BG = { ayo: '#2f6a3a', kis: '#1f3d7a', lan: '#6e1a1a', for: '#6b4a24' };
  const TABS = [['heroes', () => L2('Héros', 'Heroes'), 'G'], ['tree', () => L2('Familles', 'Families'), 'K'], ['ravana', () => L2('Ravana aux 10 têtes', 'Ten-headed Ravana'), '0'],
    ['astras', () => L2('Armes divines', 'Divine weapons'), 'E'], ['world', () => L2('Le Ramayana dans le monde', 'The Ramayana in the world'), 'W'], ['fetes', () => L2('Fêtes en vidéo', 'Festivals on video'), ''], ['beast', () => L2('Bestiaire et forêts', 'Beasts and trees'), '']];
  let tab = 'heroes', heroSel = null, headSel = null, astraSel = 0, worldSel = 'guadeloupe';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---- painting helpers ----
  const hidpi = (c, w, h) => { const d = Math.min(2, devicePixelRatio || 1); c.width = w * d; c.height = h * d; c.style.width = w + 'px'; c.style.height = h + 'px'; const g = c.getContext('2d'); g.scale(d, d); return g; };
  function arch(g, w, h, col) {   // Mughal cusped arch: flat colour inside, gold frame, floor band
    g.fillStyle = '#f3e3bd'; g.fillRect(0, 0, w, h);
    g.save(); g.beginPath(); const m = 8, top = h * .2; g.moveTo(m, h - m); g.lineTo(m, top);
    g.quadraticCurveTo(m, m + 4, w / 2 - 14, m + 10); g.quadraticCurveTo(w / 2, m - 2, w / 2, m - 2); g.quadraticCurveTo(w / 2, m - 2, w / 2 + 14, m + 10); g.quadraticCurveTo(w - m, m + 4, w - m, top); g.lineTo(w - m, h - m); g.closePath();
    g.fillStyle = col; g.fill(); g.clip();
    for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(255,240,200,.16)'; g.beginPath(); g.arc((i * 47) % w, 14 + (i * 31) % (h * .55), 1.4, 0, 7); g.fill(); }   // gold flowers on the ground colour
    g.fillStyle = 'rgba(20,10,4,.25)'; g.fillRect(0, h - 26, w, 26); g.restore();
    g.strokeStyle = '#d4a017'; g.lineWidth = 3; g.stroke(); g.strokeStyle = '#1a0d05'; g.lineWidth = 1; g.stroke();
  }
  const CHARS = Object.fromEntries('rama sita hanuman ravana lakshmana bharata sugriva vali guha rishi shabari surpanakha rakshasa dasharatha kaikeyi kumbhakarna indrajit vibhishana'.split(' ').map(k => [k, 'chars/' + k + '.webp'])), CIMG = { bharadvaja: null };
  CHARS.bharadvaja = CHARS.rishi;
  'vishvamitra janaka parashurama valmiki tataka ahalya kausalya guha shabari surpanakha vali'.split(' ').forEach(k => CHARS[k] = 'chars/' + k + '.webp');
  CHARS['lava & kusha'] = 'chars/lavakusha.webp'; CHARS['bhumi devi'] = 'chars/bhumi.webp';
  function photo(g, k, w, ht) {   // painted character in the arch; the picture loads once and is reused
    const im = CIMG[k] || (CIMG[k] = Object.assign(new Image(), { src: CHARS[k] })), draw = () => { const s = Math.min((ht - 30) / im.height, (w - 24) / im.width), dw = im.width * s, dh = im.height * s;
      g.save(); g.beginPath(); g.rect(8, 8, w - 16, ht - 16); g.clip(); g.drawImage(im, (w - dw) / 2, ht - 12 - dh, dw, dh); g.restore(); };
    if (im.complete && im.naturalWidth) draw(); else im.addEventListener('load', draw, { once: true });
  }
  function portrait(c, h, w, ht) {
    const g = hidpi(c, w, ht), K = window.SK; arch(g, w, ht, BG[h.side]);
    if (CHARS[String(h.id).toLowerCase()]) { photo(g, String(h.id).toLowerCase(), w, ht); return; }   // painted figure cut out of the Canva images
    if (!K) return; K.noTags();
    const s = (h.pose && h.pose.s || 1) * ht / 160, x = w / 2, y = ht - 14;
    g.save(); g.beginPath(); g.rect(8, 8, w - 16, ht - 16); g.clip();
    if (h.ravana) K.ravana(g, x, y, s * .95, 1.2, 3.4); else K.puppet(g, { x, y, s, face: 1, ...(h.pose || {}), hero: h.id, walk: 0 });
    g.restore();
  }
  function glyph(c, kind, w, ht) {   // drawn icons for the divine weapons, in gold and ink
    const g = hidpi(c, w, ht); g.fillStyle = '#1f3d7a'; g.fillRect(0, 0, w, ht); g.strokeStyle = '#d4a017'; g.lineWidth = 3; g.strokeRect(4, 4, w - 8, ht - 8);
    g.translate(w / 2, ht / 2); g.lineCap = 'round'; g.lineJoin = 'round'; const gold = '#f2c230', ink = '#fbf3dc';
    const bow = (r, broken) => { g.strokeStyle = gold; g.lineWidth = 5; g.beginPath(); if (broken) { g.arc(-6, 0, r, Math.PI * .62, Math.PI * .96); g.stroke(); g.beginPath(); g.arc(6, 0, r, Math.PI * 1.04, Math.PI * 1.38); } else g.arc(0, 0, r, Math.PI * .62, Math.PI * 1.38); g.stroke();
      if (!broken) { g.strokeStyle = ink; g.lineWidth = 1.2; g.beginPath(); g.moveTo(r * Math.cos(Math.PI * .62), r * Math.sin(Math.PI * .62)); g.lineTo(r * Math.cos(Math.PI * 1.38), r * Math.sin(Math.PI * 1.38)); g.stroke(); } };
    if (kind === 'bow' || kind === 'bow2') { g.rotate(kind === 'bow2' ? -.5 : 0); bow(34); if (kind === 'bow2') { g.strokeStyle = ink; g.lineWidth = 2; g.beginPath(); g.moveTo(-30, 0); g.lineTo(30, 0); g.stroke(); g.fillStyle = gold; g.beginPath(); g.moveTo(34, 0); g.lineTo(26, -5); g.lineTo(26, 5); g.fill(); } }
    if (kind === 'bowbroken') bow(34, true);
    if (kind === 'arrow') { g.rotate(-.6); g.strokeStyle = gold; g.lineWidth = 3; g.beginPath(); g.moveTo(-36, 0); g.lineTo(30, 0); g.stroke(); g.fillStyle = gold; g.beginPath(); g.moveTo(40, 0); g.lineTo(26, -8); g.lineTo(26, 8); g.fill();
      g.fillStyle = '#e8562a'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(-28 + i * 5, 0, 7 - i, 3, 0, 0, 7); g.fill(); } }
    if (kind === 'noose') { g.strokeStyle = '#7fcf8a'; g.lineWidth = 4; g.beginPath(); for (let a = 0; a < 12; a += .1) { const r = 10 + a * 2.2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r * .8); } g.stroke(); g.fillStyle = '#7fcf8a'; g.beginPath(); g.ellipse(34, -4, 7, 4.5, .3, 0, 7); g.fill(); g.fillStyle = '#c8321e'; g.fillRect(40, -4, 6, 1.5); }
    if (kind === 'spear') { g.rotate(-.7); g.strokeStyle = '#b07a3e'; g.lineWidth = 3; g.beginPath(); g.moveTo(-40, 0); g.lineTo(22, 0); g.stroke(); g.fillStyle = gold; g.beginPath(); g.moveTo(44, 0); g.quadraticCurveTo(30, -10, 20, 0); g.quadraticCurveTo(30, 10, 44, 0); g.fill(); }
    if (kind === 'sword') { g.rotate(-.5); g.fillStyle = '#dfe6ea'; g.beginPath(); g.moveTo(-18, -3); g.quadraticCurveTo(20, -14, 42, -2); g.quadraticCurveTo(18, -2, -18, 3); g.fill(); g.fillStyle = gold; g.fillRect(-24, -8, 5, 16); g.fillRect(-38, -2.5, 15, 5); }
    if (kind === 'bolt') { g.fillStyle = gold; g.beginPath(); g.moveTo(-8, -38); g.lineTo(14, -38); g.lineTo(2, -6); g.lineTo(18, -6); g.lineTo(-14, 40); g.lineTo(-4, 4); g.lineTo(-18, 4); g.closePath(); g.fill(); }
    if (kind === 'mace') { g.rotate(-.6); g.strokeStyle = '#b07a3e'; g.lineWidth = 5; g.beginPath(); g.moveTo(-36, 0); g.lineTo(16, 0); g.stroke(); g.fillStyle = gold; g.beginPath(); g.ellipse(28, 0, 16, 13, 0, 0, 7); g.fill(); g.strokeStyle = '#8a4a10'; g.lineWidth = 1.5; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(16, i * 7); g.lineTo(42, i * 7); g.stroke(); } g.fillStyle = gold; g.beginPath(); g.arc(46, 0, 3, 0, 7); g.fill(); }
    if (kind === 'chariot') { g.fillStyle = gold; g.beginPath(); g.moveTo(-34, 6); g.lineTo(34, 6); g.lineTo(26, 18); g.lineTo(-26, 18); g.fill(); g.fillRect(-22, -16, 44, 22); g.beginPath(); g.moveTo(-28, -16); g.quadraticCurveTo(0, -42, 28, -16); g.fill();
      g.fillStyle = '#c8321e'; g.fillRect(-14, -10, 8, 14); g.fillRect(6, -10, 8, 14); g.strokeStyle = ink; g.lineWidth = 2; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * 34, 4); g.quadraticCurveTo(sx * 52, -12, sx * 46, -24); g.stroke(); } }
  }

  // ---- overlay shell ----
  const box = document.createElement('div'); box.id = 'xo';
  box.innerHTML = '<div class="xbox"><button class="xx" aria-label="Fermer / Close">✕</button><div class="xtabs"></div><div class="xbody"></div></div>';
  document.body.appendChild(box);
  box.addEventListener('click', e => { if (e.target === box) close(); });
  box.querySelector('.xx').onclick = close;
  const css = document.createElement('style'); css.textContent = `
#xo{position:fixed;inset:0;z-index:28;display:none;place-items:center;background:rgba(10,14,34,.86)}#xo.on{display:grid}
#xo .xbox{position:relative;width:min(94vw,1320px);height:min(90vh,860px);display:flex;flex-direction:column;background:radial-gradient(ellipse at 50% 0,#fbf3dc,#efdcae 80%);border:12px solid var(--verm,#b8261b);outline:2px solid #d4a017;box-shadow:inset 0 0 0 2px #f2c230,inset 0 0 0 3px #1a0d05,0 0 0 5px #1a0d05,0 30px 80px rgba(0,0,0,.6)}
#xo .xx{position:absolute;top:-6px;right:-6px;width:42px;height:42px;border-radius:50%;border:2px solid #f2c230;background:#b8261b;color:#fbeed2;font:600 19px Corm;cursor:pointer;z-index:2}
#xo .xtabs{display:flex;gap:4px;padding:12px 16px 0;background-image:var(--frieze);background-repeat:repeat-x;background-position:left bottom;background-size:28px 14px;padding-bottom:18px;flex-wrap:wrap}
#xo .xtabs button{font:600 17px Corm;padding:7px 14px;border:1px solid #8b6a3e;background:#f7ecd2;color:#3b2614;cursor:pointer}#xo .xtabs button.on{background:#1f3d7a;color:#fbeed2;border-color:#1f3d7a}#xo .xtabs kbd{font:12px Corm;opacity:.6;margin-left:6px}
#xo .xbody{flex:1;overflow:auto;padding:16px 22px 22px}#xo h3{font:400 30px Fell;color:#1f3d7a;margin:0 0 4px}#xo .lead{font:italic 18px Corm;color:#5a3d20;margin:0 0 12px}
.hgrid{display:grid;grid-template-columns:repeat(6,1fr);gap:14px}.hcard{cursor:pointer;text-align:center;transition:transform .2s}.hcard:hover{transform:translateY(-4px)}.hcard canvas{display:block;margin:0 auto;box-shadow:0 6px 16px rgba(40,20,5,.35)}
.hcard b{display:block;font:400 22px Fell;color:#1f3d7a;margin-top:6px}.hcard i{font:italic 15px Corm;color:#7a1d1d}
.hdet{display:grid;grid-template-columns:auto 1fr;gap:26px;align-items:start}.hdet canvas{box-shadow:0 10px 30px rgba(40,20,5,.4)}.hdet h3{font-size:46px}.hdet .mean{font:italic 20px Corm;color:#b8261b}
.hdet dl{margin:14px 0;font:500 18px/1.45 Corm}.hdet dt{font:13px FellSC;letter-spacing:.14em;color:#2f6a3a;margin-top:10px}.hdet dd{margin:2px 0 0}.hdet ul{font:500 18px/1.45 Corm;padding-left:20px}.hdet li{margin:6px 0}
.xbtn{font:600 16px Corm;padding:7px 16px;border:0;background:#b8261b;color:#fbeed2;cursor:pointer;margin-right:8px;box-shadow:0 0 0 1px #f2c230}.xbtn.alt{background:#1f3d7a}
.tree{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.house{border:2px solid;padding:0 0 12px;background:rgba(255,250,235,.6)}.house h4{margin:0 0 10px;padding:8px 12px;color:#fbeed2;font:400 22px Fell}
.trow{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:0 10px;position:relative}.trow+.trow{margin-top:18px}.trow+.trow::before{content:'';position:absolute;top:-16px;left:50%;height:14px;border-left:2px solid #8b6a3e}
.tnode{font:600 17px Corm;padding:6px 10px;background:#fbf3dc;border:1px solid #8b6a3e;box-shadow:0 2px 0 #c9a227}
.rav{display:grid;grid-template-columns:auto 1fr;gap:24px;align-items:start}.rav canvas{cursor:pointer;box-shadow:0 10px 30px rgba(40,20,5,.4)}.rav .word{font:400 44px Fell;color:#5a1f6b}.rav .tr{font:italic 22px Corm;color:#b8261b}.rav p{font:500 20px/1.5 Corm}
.heads{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}.heads button{font:600 15px Corm;padding:5px 10px;border:1px solid #5a1f6b;background:#fbf3dc;color:#5a1f6b;cursor:pointer}.heads button.on{background:#5a1f6b;color:#fbeed2}
.agrid{display:grid;grid-template-columns:repeat(5,1fr);gap:12px}.acard{cursor:pointer;text-align:center}.acard b{display:block;font:400 20px Fell;color:#1f3d7a;margin-top:4px}.acard i{font:italic 14px Corm;color:#7a1d1d}.acard.on canvas{outline:3px solid #b8261b;outline-offset:2px}
.adet{margin-top:16px;padding:14px 18px;border-left:6px solid #b8261b;background:rgba(184,38,27,.07);font:500 20px/1.5 Corm}.adet h4{margin:0;font:400 30px Fell;color:#b8261b}
.world{display:grid;grid-template-columns:1fr 340px;gap:18px;align-items:start}.world svg{width:100%;height:auto;background:#0f1f4a;border:6px solid #b8261b;box-shadow:0 0 0 2px #f2c230}
.world .pt{cursor:pointer}.world .arc{fill:none;stroke-width:1.2;stroke-dasharray:4 3;opacity:.8}.wcard h4{margin:0;font:400 34px Fell;color:#1f3d7a}.wcard p{font:500 19px/1.5 Corm}.wleg{font:15px Corm;margin-top:10px}.wleg span{display:inline-block;margin-right:14px}.wleg i{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:5px;vertical-align:-1px}
@media (max-width:900px){.hgrid{grid-template-columns:repeat(2,1fr)}.hcard canvas,.acard canvas,.hdet canvas,.rav canvas{max-width:100%!important;height:auto!important}.hdet,.rav,.world{grid-template-columns:1fr}.tree{grid-template-columns:1fr}.agrid{grid-template-columns:repeat(2,1fr)}}`;
  document.head.appendChild(css);

  function open(t) { if (t) tab = t; box.classList.add('on'); render(); }
  function close() { box.classList.remove('on'); }
  function render() {
    box.querySelector('.xtabs').innerHTML = TABS.map(([k, n, key]) => `<button data-t="${k}" class="${k === tab ? 'on' : ''}">${n()}<kbd>${key}</kbd></button>`).join('');
    box.querySelectorAll('.xtabs button').forEach(b => b.onclick = () => { tab = b.dataset.t; render(); });
    const body = box.querySelector('.xbody'); body.scrollTop = 0; ({ heroes, tree, ravana, astras, world, fetes, beast })[tab](body);
  }

  // ---- 1. heroes gallery ----
  function heroes(body) {
    if (heroSel) {
      const h = XD.HEROES.find(x => x.id === heroSel), d = T(h);
      body.innerHTML = `<div class="hdet"><canvas></canvas><div><h3>${h.id}</h3><div class="mean">${esc(d.meaning)} · ${esc(d.title)}</div>
        <dl><dt>${L2('QUI EST-CE ?', 'WHO IS IT?')}</dt><dd>${esc(d.role)}</dd><dt>${L2('POUVOIRS ET ARMES', 'POWERS AND WEAPONS')}</dt><dd>${esc(d.power)}</dd><dt>${L2('FAMILLE', 'FAMILY')}</dt><dd>${esc(d.family)}</dd></dl>
        <div class="num">${L2('À RACONTER', 'TO TELL')}</div><ul>${d.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
        <button class="xbtn alt" data-back>← ${L2('Tous les héros', 'All heroes')}</button><button class="xbtn" data-go>${L2('Aller à l\'étape', 'Go to step')} ${h.step}</button></div></div>`;
      portrait(body.querySelector('canvas'), h, 300, 380);
      body.querySelector('[data-back]').onclick = () => { heroSel = null; render(); };
      body.querySelector('[data-go]').onclick = () => { close(); go(h.step); };
      return;
    }
    body.innerHTML = `<h3>${L2('La galerie des héros', 'The gallery of heroes')}</h3><p class="lead">${L2('Cliquez sur un personnage pour ouvrir sa fiche.', 'Click a character to open their card.')}</p><div class="hgrid">` +
      XD.HEROES.map(h => `<div class="hcard" data-id="${h.id}"><canvas></canvas><b>${h.id}</b><i>${esc(T(h).title)}</i></div>`).join('') + '</div>';
    body.querySelectorAll('.hcard').forEach(c => { portrait(c.querySelector('canvas'), XD.HEROES.find(x => x.id === c.dataset.id), 150, 190); c.onclick = () => { heroSel = c.dataset.id; render(); }; });
  }

  // ---- family tree ----
  function tree(body) {
    body.innerHTML = `<h3>${L2('Les trois familles', 'The three families')}</h3><p class="lead">${L2('Qui est le frère, le fils, la femme de qui ? (♥ = mariage)', 'Who is whose brother, son, wife? (♥ = marriage)')}</p><div class="tree">` +
      T(XD.TREE).map(hs => `<div class="house" style="border-color:${hs.col}"><h4 style="background:${hs.col}">${esc(hs.name)}</h4>${hs.rows.map(r => `<div class="trow">${r.map(n => `<span class="tnode">${esc(n)}</span>`).join('')}</div>`).join('')}</div>`).join('') + '</div>';
  }

  // ---- 2. Ravana's ten heads ----
  // a big Ravana whose nine other heads open in a wide fan around the central head (the ego), each easy to touch
  const RV = { w: 560, h: 600, x: 290, y: 600, s: 2.7 };
  const FAN = [0, 1, 2, 3, 4, 5, 6, 7, 8];   // XD.HEADS indices on the fan, left to right; index 9 (Ahamkara) is the central head
  function headPos(i) { const cx = RV.x - RV.s, cy = RV.y - 88 * RV.s; if (i === 9) return [cx, cy];
    const j = FAN.indexOf(i), a = Math.PI * (1.08 + j * .84 / 8); return [cx + Math.cos(a) * 128, cy + Math.sin(a) * 112 + 8]; }
  function rHead(g, x, y, r, on, t) {   // one painted rakshasa head: green face, crown, long eye, moustache
    g.save(); g.translate(x, y); if (on) { g.shadowColor = '#ffd36a'; g.shadowBlur = 22; }
    g.fillStyle = '#4f7a5e'; g.strokeStyle = '#1a0d05'; g.lineWidth = 1.6; g.beginPath(); g.ellipse(0, 0, r * .8, r, 0, 0, 7); g.fill(); g.stroke(); g.shadowBlur = 0;
    g.fillStyle = '#e2b13c'; g.beginPath(); g.moveTo(-r * .8, -r * .55); for (let k = 0; k <= 4; k++) { g.lineTo(-r * .8 + k * r * .4, -r * (k % 2 ? 1.05 : 1.55)); } g.lineTo(r * .8, -r * .55); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#c8321e'; g.beginPath(); g.arc(0, -r * 1.2, r * .13, 0, 7); g.fill();
    g.fillStyle = '#fbf6ea'; for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx * r * .32, -r * .1, r * .22, r * .1, 0, 0, 7); g.fill(); }
    g.fillStyle = '#120806'; for (const sx of [-1, 1]) { g.beginPath(); g.arc(sx * r * .32, -r * .1, r * .07, 0, 7); g.fill(); }
    g.strokeStyle = '#120806'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(-r * .45, r * .3); g.quadraticCurveTo(0, r * .15, r * .45, r * .3); g.stroke();
    g.beginPath(); g.moveTo(-r * .45, r * .3); g.quadraticCurveTo(-r * .62, r * .26, -r * .66, r * .1); g.moveTo(r * .45, r * .3); g.quadraticCurveTo(r * .62, r * .26, r * .66, r * .1); g.stroke(); g.restore(); }
  function drawRavana(c) {
    const g = hidpi(c, RV.w, RV.h); arch(g, RV.w, RV.h, '#6e1a1a'); if (!window.SK) return; SK.noTags();
    g.save(); g.beginPath(); g.rect(8, 8, RV.w - 16, RV.h - 16); g.clip();
    SK.puppet(g, { x: RV.x, y: RV.y, s: RV.s, face: -1, hero: 'Ravana', arm: 3.4, sword: true, walk: 0 });
    const [cx, cy] = headPos(9);
    for (const i of FAN) { const [x, y] = headPos(i); g.strokeStyle = '#3e5f4a'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy + 26); g.quadraticCurveTo((cx + x) / 2, (cy + y) / 2 + 30, x, y + 14); g.stroke(); }   // necks
    for (let i = 0; i < 10; i++) { const [x, y] = headPos(i); rHead(g, x, y, i === 9 ? 30 : 24, headSel === i); }
    g.restore();
    for (let i = 0; i < 10; i++) { const [x, y] = headPos(i); g.font = '700 17px Corm'; g.textAlign = 'center'; g.lineWidth = 4; g.strokeStyle = '#1a0d05'; g.fillStyle = headSel === i ? '#f2c230' : '#fbf3dc';
      g.strokeText(i + 1, x, y + (i === 9 ? 50 : 42)); g.fillText(i + 1, x, y + (i === 9 ? 50 : 42)); }
  }
  function ravana(body) {
    const hd = headSel != null ? XD.HEADS[headSel] : null, d = hd && T(hd);
    body.innerHTML = `<div class="rav"><canvas></canvas><div><h3>${L2('Ravana aux dix têtes', 'Ten-headed Ravana')}</h3>
      <p class="lead">${L2('Une lecture répandue : les dix têtes sont les dix passions de l\'esprit. Touchez une tête.', 'A common reading: the ten heads are the ten passions of the mind. Touch a head.')}</p>
      ${hd ? `<div class="word">${hd.word}</div><div class="tr">${esc(d[0])}</div><p>${esc(d[1])}</p>` : `<p>${L2('Dix têtes, vingt bras, un roi savant et orgueilleux. Choisissez une tête pour découvrir ce qu\'elle représente.', 'Ten heads, twenty arms, a learned and proud king. Pick a head to find out what it stands for.')}</p>`}
      <div class="heads">${XD.HEADS.map((h, i) => `<button data-i="${i}" class="${i === headSel ? 'on' : ''}">${i + 1}. ${h.word}</button>`).join('')}</div></div></div>`;
    const c = body.querySelector('canvas'); drawRavana(c);
    c.onclick = e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) * RV.w / r.width, y = (e.clientY - r.top) * RV.h / r.height;
      let best = -1, bd = 1e9; XD.HEADS.forEach((h, i) => { const [hx, hy] = headPos(i), dd = Math.hypot(hx - x, hy - y); if (dd < bd) { bd = dd; best = i; } }); if (bd < 34) { headSel = best; ravana(body); if (window.MUSIC) MUSIC.sfx('tap', .6); } };
    body.querySelectorAll('.heads button').forEach(b => b.onclick = () => { headSel = +b.dataset.i; ravana(body); });
  }

  // ---- 3. divine weapons ----
  function astras(body) {
    const a = XD.ASTRAS[astraSel], d = T(a);
    body.innerHTML = `<h3>${L2('Les armes divines', 'The divine weapons')}</h3><p class="lead">${L2('Les astras sont des armes données par les dieux. Cliquez sur une arme.', 'Astras are weapons given by the gods. Click a weapon.')}</p><div class="agrid">` +
      XD.ASTRAS.map((x, i) => `<div class="acard ${i === astraSel ? 'on' : ''}" data-i="${i}"><canvas></canvas><b>${esc(T(x)[0])}</b><i>${esc(T(x)[1])}</i></div>`).join('') + `</div>
      <div class="adet"><h4>${esc(d[0])} · ${esc(d[1])}</h4>${esc(d[2])}<div style="margin-top:10px"><button class="xbtn" data-go>${L2('Aller à l\'étape', 'Go to step')} ${a.step}</button></div></div>`;
    body.querySelectorAll('.acard').forEach(c => { glyph(c.querySelector('canvas'), XD.ASTRAS[+c.dataset.i].glyph, 150, 110); c.onclick = () => { astraSel = +c.dataset.i; astras(body); }; });
    body.querySelector('[data-go]').onclick = () => { close(); go(a.step); };
  }

  // ---- 4. the Ramayana in the world ----
  let WJ = null; fetch('world.json').then(r => r.json()).then(j => { WJ = j; if (box.classList.contains('on') && tab === 'world') render(); }).catch(() => {});
  const KC = { origin: '#f2c230', asia: '#e8562a', diaspora: '#7fcf8a' };
  function world(body) {
    if (!WJ) { body.innerHTML = '<p class="lead">…</p>'; return; }
    const sel = XD.WORLD.find(w => w.id === worldSel) || XD.WORLD[0], d = T(sel), [ix, iy] = WJ.pts.india;
    const arcs = XD.WORLD.filter(w => w.id !== 'india').map(w => { const [x, y] = WJ.pts[w.id], mx = (ix + x) / 2, my = Math.min(iy, y) - Math.abs(x - ix) * .22 - 18;
      return `<path class="arc" d="M${ix} ${iy}Q${mx} ${my} ${x} ${y}" stroke="${KC[w.kind]}"${w.id === sel.id ? ' style="stroke-width:2.6;opacity:1;stroke-dasharray:none"' : ''}/>`; }).join('');
    const pts = XD.WORLD.map(w => { const [x, y] = WJ.pts[w.id], on = w.id === sel.id;
      return `<g class="pt" data-id="${w.id}"><circle cx="${x}" cy="${y}" r="${on ? 7 : 4.5}" fill="${KC[w.kind]}" stroke="#1a0d05" stroke-width="1.2"/>${on ? `<circle cx="${x}" cy="${y}" r="12" fill="none" stroke="#f2c230" stroke-width="1.5"/>` : ''}
        <text x="${x + 7}" y="${y - 6}" font-family="Corm" font-size="${on ? 15 : 11}" font-weight="600" fill="#fbf3dc" stroke="#0f1f4a" stroke-width="3" paint-order="stroke">${esc(T(w)[0])}</text></g>`; }).join('');
    body.innerHTML = `<h3>${L2('Le Ramayana dans le monde', 'The Ramayana in the world')}</h3><p class="lead">${L2('Parti de l\'Inde, le récit a voyagé dans toute l\'Asie, puis avec les engagés indiens jusqu\'aux Antilles.', 'From India, the story travelled across Asia, then with Indian indentured workers all the way to the Caribbean.')}</p>
      <div class="world"><div><svg viewBox="0 0 1000 520"><path d="${WJ.sphere}" fill="#16295c" stroke="#d4a017" stroke-width="1.5"/><path d="${WJ.d}" fill="#e6bd62" stroke="#5a3d20" stroke-width=".6"/>${arcs}${pts}</svg>
      <div class="wleg"><span><i style="background:${KC.origin}"></i>${L2('Berceau', 'Cradle')}</span><span><i style="background:${KC.asia}"></i>${L2('Versions d\'Asie', 'Versions in Asia')}</span><span><i style="background:${KC.diaspora}"></i>${L2('Diaspora des engagés', 'Indentured diaspora')}</span></div></div>
      <div class="wcard"><h4>${esc(d[0])}</h4><p>${esc(d[1])}</p><div class="heads">${XD.WORLD.map(w => `<button data-id="${w.id}" class="${w.id === sel.id ? 'on' : ''}">${esc(T(w)[0])}</button>`).join('')}</div></div></div>`;
    body.querySelectorAll('[data-id]').forEach(el => el.onclick = () => { worldSel = el.dataset.id; world(body); });
  }

  // ---- 5. festivals on video (free videos: CC0 and CC BY 4.0, Internet Archive) ----
  const FV = [
    { f: 'dussehra-idole', fr: ['Dussehra : le char de la déesse', 'Dix nuits de fête avant le grand final. Ici, un char illuminé défile à Belagavi, au Karnataka.', 'Domaine libre (CC0) — Internet Archive, « dussehra 2026 »'], en: ['Dussehra: the goddess’s float', 'Ten nights of festivities before the grand finale. Here an illuminated float parades in Belagavi, Karnataka.', 'Public domain (CC0) — Internet Archive, “dussehra 2026”'] },
    { f: 'dussehra-foule', fr: ['Dussehra : la foule en fête', 'Dussehra fête la victoire du bien sur le mal : dans le nord, celle de Rama sur Ravana ; ailleurs, celle de la déesse Durga.', 'Domaine libre (CC0) — Internet Archive, « dussehra 2026 »'], en: ['Dussehra: the festive crowd', 'Dussehra celebrates good over evil: in the north, Rama’s victory over Ravana; elsewhere, the goddess Durga’s.', 'Public domain (CC0) — Internet Archive, “dussehra 2026”'] },
    { f: 'dussehra-kali', fr: ['Dussehra : masques et dévots', 'Des costumes et des masques rythment les processions, jusqu’à la nuit.', 'Domaine libre (CC0) — Internet Archive, « Dussehra 2026 »'], en: ['Dussehra: masks and devotees', 'Costumes and masks mark the processions, late into the night.', 'Public domain (CC0) — Internet Archive, “Dussehra 2026”'] },
    { f: 'diwali-dahod', fr: ['Diwali : le retour de Rama', 'À Diwali, on allume des lumières pour fêter le retour de Rama à Ayodhya. Feux d’artifice à Dahod, en 2024.', 'Aayush Damor — CC BY 4.0, Internet Archive'], en: ['Diwali: Rama’s homecoming', 'At Diwali, lights are lit to celebrate Rama’s return to Ayodhya. Fireworks in Dahod, 2024.', 'Aayush Damor — CC BY 4.0, Internet Archive'] }
  ];
  function fetes(body) {
    body.innerHTML = `<h3>${L2('Les fêtes du Ramayana en vidéo', 'Ramayana festivals on video')}</h3><p class="lead">${L2('Dussehra et Diwali rejouent chaque année l’histoire de Rama. Touchez une vidéo pour la lancer.', 'Dussehra and Diwali replay the story of Rama every year. Tap a video to play it.')}</p><div class="fvg">` +
      FV.map(v => { const d = T(v); return `<figure><video muted loop playsinline preload="none" poster="videos/${v.f}.jpg" aria-label="${esc(d[0])}"><source src="videos/${v.f}.mp4" type="video/mp4"></video><figcaption><b>${esc(d[0])}</b>${esc(d[1])}<small>${esc(d[2])}</small></figcaption></figure>`; }).join('') + '</div>';
    body.querySelectorAll('video').forEach(v => v.onclick = () => { if (v.paused) { body.querySelectorAll('video').forEach(o => o.pause()); v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); });
  }

  const BE = [
    { f: 'jatayu', bg: '#6e1a1a', fr: ['Jatayu', 'Le roi des vautours, ami de Dasharatha. Il attaque Ravana pour sauver Sita et meurt dans les bras de Rama.'], en: ['Jatayu', 'The vulture king, friend of Dasharatha. He fights Ravana to save Sita and dies in Rama’s arms.'] },
    { f: 'golden-deer', bg: '#2f6a3a', fr: ['Le cerf d’or', 'Le rakshasa Maricha prend la forme d’un cerf doré pour attirer Rama loin de Sita.'], en: ['The golden deer', 'The rakshasa Maricha takes the shape of a golden deer to lure Rama away from Sita.'] },
    { f: 'vanara', bg: '#1f3d7a', fr: ['Soldat vanara', 'Les vanaras, peuple-singe de Kishkindha, portent rochers et arbres pour bâtir le pont vers Lanka.'], en: ['Vanara soldier', 'The vanaras, the monkey people of Kishkindha, carry rocks and trees to build the bridge to Lanka.'] },
    { f: 'jambavan', bg: '#6e1a1a', fr: ['Jambavan', 'Le sage roi des ours. Il rappelle à Hanuman sa force oubliée pour qu’il franchisse l’océan.'], en: ['Jambavan', 'The wise bear king. He reminds Hanuman of his forgotten strength so he can leap the ocean.'] },
    { f: 'elephant', bg: '#1f3d7a', fr: ['Éléphant royal', 'Monture des rois d’Ayodhya dans les cortèges et le couronnement de Rama.'], en: ['Royal elephant', 'Mount of the kings of Ayodhya in processions and at Rama’s coronation.'] },
    { f: 'ashoka', bg: '#2f6a3a', fr: ['L’arbre ashoka', 'À Lanka, Sita est gardée prisonnière dans un bois d’ashokas. C’est là que Hanuman la retrouve.'], en: ['The ashoka tree', 'In Lanka, Sita is held in a grove of ashoka trees. That is where Hanuman finds her.'] },
    { f: 'banyan', bg: '#6e1a1a', fr: ['Le banian', 'Panchavati, « les cinq banians » : le lieu de l’exil de Rama, Sita et Lakshmana près de la Godavari.'], en: ['The banyan', 'Panchavati, “the five banyans”: where Rama, Sita and Lakshmana lived in exile near the Godavari.'] },
    { f: 'pushpaka', bg: '#1f3d7a', fr: ['Le char Pushpaka', 'Le char volant pris par Ravana. Après la victoire, il ramène Rama et Sita à Ayodhya.'], en: ['The Pushpaka chariot', 'The flying chariot taken by Ravana. After the victory it carries Rama and Sita back to Ayodhya.'] },
  ];
  function beast(body) {
    body.innerHTML = `<h3>${L2('Bestiaire et forêts du Ramayana', 'Beasts and trees of the Ramayana')}</h3><p class="lead">${L2('Les animaux, les arbres et le char volant qui reviennent dans le récit.', 'The animals, trees and flying chariot that return through the story.')}</p><div class="bgrid">` +
      BE.map(b => { const d = T(b); return `<figure style="--c:${b.bg}"><div class="bimg"><img loading="lazy" src="bestiaire/${b.f}.webp" alt="${esc(d[0])}"></div><figcaption><b>${esc(d[0])}</b>${esc(d[1])}</figcaption></figure>`; }).join('') + '</div>';
  }
  const bcss = document.createElement('style'); bcss.textContent = `.bgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.bgrid figure{margin:0}.bimg{height:190px;background:var(--c);border:3px solid #d4a017;box-shadow:0 0 0 1px #1a0d05;display:flex;align-items:flex-end;justify-content:center;padding:8px;box-sizing:border-box}.bimg img{max-width:100%;max-height:100%;object-fit:contain}.bgrid figcaption{font:500 15px/1.35 Corm;margin-top:6px}.bgrid figcaption b{display:block;font:400 20px Fell;color:#1f3d7a}@media (max-width:900px){.bgrid{grid-template-columns:repeat(2,1fr)}.bimg{height:150px}}`; document.head.appendChild(bcss);
  const fcss = document.createElement('style'); fcss.textContent = `.fvg{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.fvg figure{margin:0}.fvg video{display:block;width:100%;aspect-ratio:4/5;object-fit:cover;background:#1a0d05;border:5px solid #b8261b;box-shadow:0 0 0 2px #f2c230,0 6px 16px rgba(40,20,5,.35);cursor:pointer}.fvg figcaption{font:500 16px/1.35 Corm;margin-top:8px}.fvg figcaption b{display:block;font:400 21px Fell;color:#1f3d7a}.fvg small{display:block;font:italic 13px Corm;color:#7a5a3a;margin-top:3px}@media (max-width:900px){.fvg{grid-template-columns:repeat(2,1fr)}}`; document.head.appendChild(fcss);

  // ---- keys and menu ----
  const KEYS = { g: 'heroes', k: 'tree', '0': 'ravana', e: 'astras', w: 'world' };
  window.XO = {
    open, close, isOpen: () => box.classList.contains('on'),
    key(e) {
      const k = e.key.toLowerCase();
      if (box.classList.contains('on')) {
        if (e.key === 'Escape') { if (heroSel) { heroSel = null; render(); } else close(); }
        else if (KEYS[k]) { tab = KEYS[k]; render(); }
        else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const i = TABS.findIndex(t => t[0] === tab); tab = TABS[(i + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length][0]; heroSel = null; render(); }
        return true;
      }
      if (KEYS[k]) { open(KEYS[k]); return true; }
      return false;
    },
  };
  // ✦ button in the bar opens the folio
  const bar = document.getElementById('bar'); if (bar) { const b = document.createElement('button'); b.id = 'xob'; b.textContent = '✦'; b.title = L2('Héros, familles, Ravana, armes, monde (G K 0 E W)', 'Heroes, families, Ravana, weapons, world (G K 0 E W)'); b.onclick = () => open(); bar.appendChild(b); }
})();
