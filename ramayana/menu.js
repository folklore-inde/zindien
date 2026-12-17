// Menu ☰ (all modes in one place, usable on a phone) + festival videos shown on the steps they illustrate.
(() => {
  const L2 = (fr, en) => (window.LANG === 'en' ? en : fr);
  const key = k => window.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
  const css = document.createElement('style');
  css.textContent = `
#mnb{font:600 20px Corm,serif}
#mnp{position:fixed;right:24px;bottom:92px;width:330px;max-height:70vh;overflow-y:auto;z-index:40;display:none;background:radial-gradient(ellipse at 50% 0,#fbf3dc,#f1e2bb 70%);border:6px solid #b8261b;box-shadow:inset 0 0 0 2px #f2c230,0 10px 40px rgba(40,20,5,.55);padding:12px 14px 8px}
#mnp.on{display:block}
#mnp h4{font:400 15px FellSC,serif;letter-spacing:.14em;color:#8e2416;margin:8px 0 4px;border-bottom:1px dashed #c6a772}
#mnp .g{display:grid;grid-template-columns:1fr 1fr;gap:5px}
#mnp .g button{font:600 15px Corm,serif;letter-spacing:0;text-align:left;padding:7px 9px;background:#5a3d20;color:#f6ead0}
#mnp .g button:hover{background:#8e2416}
#mnp .g button small{opacity:.65;font-weight:400;margin-left:4px}
#mnp .x{position:sticky;top:0;float:right;background:#8e2416;width:28px;height:28px;padding:0;border-radius:50%}
.vfest{margin:14px 0;padding:10px 12px;border:1px solid #8b6a3e;background:rgba(255,248,230,.55)}
.vfest .num{margin-bottom:4px}
.vfest p.vi{font:italic 500 17px/1.4 Corm,serif;color:#3b2614;margin:2px 0 8px}
.vfest .vg{display:grid;grid-template-columns:1fr;gap:10px}
.vfest figure{margin:0;border:5px solid #2f6a3a;box-shadow:0 0 0 2px #f2c230,0 0 0 3px #1a0d05;background:#1a0d05}
.vfest video{display:block;width:100%;max-height:220px;background:#1a0d05}
.vfest figcaption{font:italic 13px Corm,serif;color:#6b4a2a;padding:4px 6px;background:#f7ecd2}
@media (max-width:900px){#mnb{position:fixed;right:8px;top:276px;width:40px;height:40px;z-index:7;border-radius:50%;padding:0;box-shadow:0 2px 8px rgba(40,15,4,.35)}#mnp{left:8px;right:8px;bottom:70px;width:auto;max-height:62vh}}
@media (prefers-reduced-motion:reduce){.vfest video{animation:none}}`;
  document.head.appendChild(css);

  const GROUPS = [
    [L2('VISITE', 'TOUR'), [[L2('Étape suivante', 'Next step'), 'ArrowRight', '→'], [L2('Précédente', 'Back'), 'ArrowLeft', '←'], [L2('Vue d\'ensemble', 'Overview'), 'o', 'O'], [L2('Visite auto', 'Auto tour'), 'a', 'A'], [L2('Plein écran', 'Full screen'), 'f', 'F'], [L2('Replier le texte', 'Hide text'), 'v', 'V']]],
    [L2('LIVE', 'LIVE'), [[L2('Question au chat', 'Chat question'), 'q', 'Q'], [L2('Gros texte', 'Big text'), 'l', 'L'], [L2('Chrono animateur', 'Host timer'), 'h', 'H'], [L2('Notes animateur', 'Host notes'), 'n', 'N'], [L2('Péripétie suivante', 'Next episode'), 'p', 'P']]],
    [L2('OUTILS', 'TOOLS'), [[L2('Théâtre', 'Theatre'), 't', 'T'], [L2('Affiche', 'Poster'), 'x', 'X'], [L2('Musique', 'Music'), 'm', 'M'], [L2('Récit complet', 'Full story'), 'd', 'D']]],
    [L2('SAVOIR', 'LEARN'), [[L2('Héros', 'Heroes'), 'g', 'G'], [L2('Familles', 'Families'), 'k', 'K'], [L2('Ravana', 'Ravana'), '0', '0'], [L2('Armes divines', 'Weapons'), 'e', 'E'], [L2('Le monde', 'The world'), 'w', 'W'], [L2('Fêtes en vidéo', 'Festivals'), 'FETES', ''], [L2('Bestiaire et forêts', 'Beasts and trees'), 'BEAST', '']]],
  ];
  const bar = document.getElementById('bar'), mn = document.createElement('button'), mp = document.createElement('div');
  mn.id = 'mnb'; mn.textContent = '☰'; mn.title = L2('Menu : tous les modes', 'Menu: all modes'); mn.setAttribute('aria-haspopup', 'true');
  mp.id = 'mnp'; mp.setAttribute('role', 'menu');
  mp.innerHTML = `<button class="x" aria-label="${L2('Fermer', 'Close')}">✕</button>` + GROUPS.map(([t, items]) => `<h4>${t}</h4><div class="g">${items.map(([n, k, h]) => `<button data-k="${k}" role="menuitem">${n}${h ? `<small class="kbd">${h}</small>` : ''}</button>`).join('')}</div>`).join('');
  bar.insertBefore(mn, document.getElementById('lng'));
  document.body.appendChild(mp);
  const close = () => { mp.classList.remove('on'); mn.setAttribute('aria-expanded', 'false'); };
  mn.onclick = e => { e.stopPropagation(); mp.classList.toggle('on'); mn.setAttribute('aria-expanded', mp.classList.contains('on')); };
  mp.onclick = e => {
    e.stopPropagation(); const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('x')) { close(); return; }
    const k = b.dataset.k; close(); b.blur();
    if (k === 'FETES' || k === 'BEAST') { const x = document.getElementById('xob'); if (x) { x.click(); setTimeout(() => { const t = document.querySelector('.xtabs button[data-t="' + (k === 'FETES' ? 'fetes' : 'beast') + '"]'); if (t) t.click(); }, 250); } return; }
    key(k);
  };
  document.addEventListener('click', e => { if (!mp.contains(e.target) && e.target !== mn) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  // ---- festival videos on the steps they illustrate ----
  const VF = {
    23: { intro: L2('Dans le monde aujourd\'hui · Le Dussehra : selon les régions, on fête la victoire de Rama sur Ravana ou celle de la déesse Durga.', 'In the world today · Dussehra: depending on the region, it marks Rama\'s victory over Ravana or the goddess Durga\'s victory.'),
      v: [['dussehra-idole', L2('Dussehra à Belagavi (Inde), 2026 : une idole en procession', 'Dussehra in Belagavi (India), 2026: an idol in procession'), 'CC0'], ['dussehra-foule', L2('Dussehra à Belagavi (Inde), 2026 : la foule', 'Dussehra in Belagavi (India), 2026: the crowd'), 'CC0'], ['dussehra-kali', L2('Dussehra 2026 : fidèles masqués', 'Dussehra 2026: masked devotees'), 'CC0']] },
    24: { intro: L2('Dans le monde aujourd\'hui · Diwali : la fête des lumières rappelle, dans la tradition, le retour de Rama à Ayodhya.', 'In the world today · Diwali: the festival of lights recalls, in tradition, Rama\'s return to Ayodhya.'),
      v: [['diwali-dahod', L2('Feux d\'artifice de Diwali à Dahod (Inde), 2024 · Aayush Damor', 'Diwali fireworks in Dahod (India), 2024 · Aayush Damor'), 'CC BY 4.0']] },
  };
  const panel = document.getElementById('panel');
  const addVideos = () => {
    if (panel.querySelector('.vfest') || typeof cur === 'undefined' || !VF[cur] || !panel.querySelector('.src')) return;
    const f = VF[cur], d = document.createElement('div'); d.className = 'vfest';
    d.innerHTML = `<div class="num">${L2('FÊTES EN VIDÉO', 'FESTIVALS ON VIDEO')}</div><p class="vi">${f.intro}</p><div class="vg">${f.v.map(([n, t, lic]) => `<figure><video controls muted loop playsinline preload="none" poster="videos/${n}.jpg" src="videos/${n}.mp4" aria-label="${t}"></video><figcaption>${t} · ${L2('licence', 'licence')} ${lic} · Internet Archive</figcaption></figure>`).join('')}</div>`;
    d.querySelectorAll('video').forEach(v => v.addEventListener('play', () => d.querySelectorAll('video').forEach(o => { if (o !== v) o.pause(); })));
    panel.querySelector('.src').before(d);
  };
  new MutationObserver(addVideos).observe(panel, { childList: true });
})();
