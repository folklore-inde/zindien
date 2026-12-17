// Light map for phones: the sea waves, coast lines, land and a hand-painted layer (mountains, forests, rivers, paper grain)
// are drawn ONCE into a picture; the camera then only moves that picture. Desktop keeps the vector map. ?light=1 / ?light=0 forces it.
(() => {
  const q = new URLSearchParams(location.search).get('light');
  const mob = matchMedia('(max-width:900px)').matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.deviceMemory && navigator.deviceMemory <= 4);
  window.LIGHT = q === '1' ? true : q === '0' ? false : !!mob;
  if (!window.LIGHT) return;
  document.body.classList.add('light');
  const st = document.createElement('style');
  st.textContent = 'body.light #clouds,body.light #grain{display:none}body.light #ring{animation:none}';
  document.head.appendChild(st);

  window.lightMap = async (land, gS, gL) => {
    const lon0 = 56, lon1 = 104, lat0 = -2, lat1 = 38;
    const [x0, yTop] = P(lon0, lat1), [x1, yBot] = P(lon1, lat0), W = x1 - x0, H = yBot - yTop;
    const S = Math.min(2.2, 3000 / Math.max(W, H));
    const c = document.createElement('canvas'); c.width = Math.round(W * S); c.height = Math.round(H * S);
    const g = c.getContext('2d'); g.scale(S, S); g.translate(-x0, -yTop);
    const px = n => n / S;
    let s = 3; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const L = new Path2D(land);
    const onLand = (lo, la) => { const [x, y] = P(lo, la); return g.isPointInPath(L, (x - x0) * S, (y - yTop) * S); };

    // waves on the sea (the flat sea colour stays a cheap rectangle underneath)
    g.lineWidth = px(1); g.strokeStyle = 'rgba(232,228,208,.4)'; g.lineCap = 'round';
    for (let i = 0; i < 520; i++) { const x = x0 + rnd() * W, y = yTop + rnd() * H; g.beginPath(); g.moveTo(x - 9, y); g.quadraticCurveTo(x - 4.5, y - 5, x, y); g.quadraticCurveTo(x + 4.5, y + 5, x + 9, y); g.stroke(); }
    // coast water-lines, land, hatching, outline
    g.lineJoin = 'round';
    [[26, .1], [16, .16], [8, .25], [3.5, .5]].forEach(([w, o]) => { g.lineWidth = px(w * .8); g.strokeStyle = `rgba(230,240,238,${o})`; g.stroke(L); });
    g.fillStyle = '#e6bd62'; g.fill(L);
    g.save(); g.clip(L); g.strokeStyle = 'rgba(160,124,72,.16)'; g.lineWidth = px(.8);
    { const cx = x0 + W / 2, cy = yTop + H / 2, R = Math.hypot(W, H) / 2; g.translate(cx, cy); g.rotate(35 * Math.PI / 180);
      for (let t = -R; t < R; t += 6) { g.beginPath(); g.moveTo(t, -R); g.lineTo(t, R); g.stroke(); } }
    g.restore();
    g.lineWidth = px(1.5); g.strokeStyle = '#4a3018'; g.stroke(L);

    // hand-painted detail: mountain ranges
    const along = (pts, step, fn) => { for (let i = 1; i < pts.length; i++) { const [a, b] = [P(...pts[i - 1]), P(...pts[i])], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(d / step));
      for (let k = 0; k < n; k++) { const u = k / n, lo = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u + (rnd() - .5) * .8, la = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u + (rnd() - .5) * .8; if (onLand(lo, la)) fn(...P(lo, la)); } } };
    const mount = (x, y, sz) => { g.beginPath(); g.moveTo(x - sz, y); g.lineTo(x - sz * .2, y - sz * 1.25); g.lineTo(x + sz * .45, y); g.moveTo(x + sz * .1, y); g.lineTo(x + sz * .7, y - sz * .85); g.lineTo(x + sz * 1.25, y);
      g.fillStyle = 'rgba(176,122,62,.55)'; g.fill(); g.lineWidth = px(1); g.strokeStyle = 'rgba(74,48,24,.85)'; g.stroke(); };
    const tree = (x, y, r) => { g.lineWidth = px(1); g.strokeStyle = 'rgba(74,48,24,.8)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - r * .9); g.stroke(); g.fillStyle = 'rgba(70,104,48,.75)'; g.beginPath(); g.arc(x, y - r * 1.5, r, 0, 7); g.fill(); g.stroke(); };
    along([[71, 35.5], [74, 34.6], [77, 34], [80, 31.8], [84, 29.2], [88, 28.2], [92, 28.4], [96, 28.8]], 16, (x, y) => mount(x, y, 7));
    along([[73.4, 20.5], [73.3, 17], [74.5, 13.5], [76.5, 10.5], [77.3, 8.6]], 14, (x, y) => mount(x, y, 5.5));
    along([[74.5, 22.6], [78, 23.2], [82, 23.6], [85, 23.2]], 20, (x, y) => mount(x, y, 5));
    along([[80, 16], [79.2, 13]], 16, (x, y) => mount(x, y, 4.5));
    // forests: Dandaka, the Himalayan foothills, Ceylon
    const wood = (lo0, lo1, la0, la1, n, r) => { for (let i = 0; i < n; i++) { const lo = lo0 + rnd() * (lo1 - lo0), la = la0 + rnd() * (la1 - la0); if (onLand(lo, la)) tree(...P(lo, la), r); } };
    wood(78, 84.5, 17, 22.5, 90, 2.6); wood(76, 90, 27.2, 29, 40, 2.4); wood(80, 81.8, 6.6, 8.6, 14, 2.4); wood(73.6, 76.8, 11, 16, 22, 2.4);
    // rivers: Ganga, Yamuna, Godavari, Narmada
    const river = pts => { const P2 = pts.map(p => P(...p)); g.beginPath(); g.moveTo(...P2[0]); for (let i = 1; i < P2.length - 1; i++) { const m = [(P2[i][0] + P2[i + 1][0]) / 2, (P2[i][1] + P2[i + 1][1]) / 2]; g.quadraticCurveTo(...P2[i], ...m); } g.lineTo(...P2[P2.length - 1]);
      g.lineCap = 'round'; g.lineWidth = px(4); g.strokeStyle = 'rgba(240,248,246,.45)'; g.stroke(); g.lineWidth = px(2.1); g.strokeStyle = 'rgba(58,110,142,.9)'; g.stroke(); };
    river([[78.2, 30], [79.5, 27.6], [80.3, 26.4], [81.85, 25.45], [83, 25.3], [85.1, 25.6], [87.5, 24.8], [88.6, 23.6], [89.6, 22.3]]);
    river([[77.9, 30.5], [78.2, 28.4], [79.5, 26.9], [80.6, 26], [81.85, 25.45]]);
    river([[73.8, 20], [75.5, 19.4], [77.3, 19.1], [79.2, 18.6], [80.9, 17.7], [81.8, 17], [82.3, 16.6]]);
    river([[81.8, 22.7], [79.9, 23.1], [77.5, 22.3], [75.5, 22.2], [73.6, 21.8], [72.7, 21.6]]);

    // paper grain
    const nc = document.createElement('canvas'); nc.width = nc.height = 128; const ng = nc.getContext('2d'), id = ng.createImageData(128, 128);
    for (let i = 0; i < id.data.length; i += 4) { const v = 205 + rnd() * 50; id.data[i] = v; id.data[i + 1] = v - 8; id.data[i + 2] = v - 30; id.data[i + 3] = 255; }
    ng.putImageData(id, 0, 0);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.globalAlpha = .3; g.fillStyle = g.createPattern(nc, 'repeat'); g.fillRect(0, 0, c.width, c.height); g.restore();

    const blob = await new Promise(r => c.toBlob(r, 'image/png'));
    const url = blob ? URL.createObjectURL(blob) : c.toDataURL('image/png');
    const img = el('image', { x: x0, y: yTop, width: W, height: H, preserveAspectRatio: 'none' }); img.setAttribute('href', url);
    svg.insertBefore(img, gL);   // above the flat sea, below the route and the seals
    [...gS.children].forEach(n => { if (n.tagName === 'path' || (n.tagName === 'rect' && n.getAttribute('fill') === 'url(#waves)')) n.style.display = 'none'; });
    [...gL.children].forEach(n => { n.style.display = 'none'; });
  };
})();
