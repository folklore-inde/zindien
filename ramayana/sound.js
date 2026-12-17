// Generative music, made in the browser (no files): a tanpura drone (Sa + Pa) and plucked notes
// walking over a scale that changes with each book. Off by default; M or the ♪ button turns it on.
(() => {
  let ac = null, master = null, on = false, timer = null, scale = [0, 2, 4, 7, 9], deg = 2, drone = [];
  const SA = 146.83;                                                     // Sa = D3
  const MODES = { 1: [0, 2, 4, 7, 9], 2: [0, 1, 4, 5, 7, 8, 11], 3: [0, 2, 3, 7, 8], 4: [0, 2, 4, 5, 7, 9, 10], 5: [0, 3, 5, 7, 10], 6: [0, 1, 3, 5, 7, 8, 10] };
  const hz = st => SA * Math.pow(2, st / 12);
  function start() {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination);
    master.gain.linearRampToValueAtTime(.5, ac.currentTime + 2);
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.connect(master);
    drone = [[0, -12], [7, -12], [0, 0], [12, -12]].map(([st, oct], k) => {           // tanpura: four detuned strings
      const o = ac.createOscillator(), gn = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = hz(st + oct); o.detune.value = (k - 1.5) * 4;
      gn.gain.value = .028; o.connect(gn); gn.connect(lp); o.start();
      const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = .11 + k * .07; lg.gain.value = .012; lfo.connect(lg); lg.connect(gn.gain); lfo.start();
      return [o, lfo]; });
    tick();
  }
  function pluck(st, when, vol = .16) {
    const o = ac.createOscillator(), o2 = ac.createOscillator(), gn = ac.createGain(), f = ac.createBiquadFilter();
    o.type = 'triangle'; o2.type = 'sawtooth'; o.frequency.value = hz(st); o2.frequency.value = hz(st) * 2.003;
    f.type = 'bandpass'; f.frequency.setValueAtTime(hz(st) * 6, when); f.frequency.exponentialRampToValueAtTime(hz(st) * 1.5, when + .8); f.Q.value = 2;
    gn.gain.setValueAtTime(0, when); gn.gain.linearRampToValueAtTime(vol, when + .008); gn.gain.exponentialRampToValueAtTime(.0008, when + 1.6);
    o.connect(gn); o2.connect(f); f.connect(gn); gn.connect(master); o.start(when); o2.start(when); o.stop(when + 1.7); o2.stop(when + 1.7);
    if (Math.random() < .25) { o.frequency.setValueAtTime(hz(st) * .944, when); o.frequency.exponentialRampToValueAtTime(hz(st), when + .12); }  // meend: slide into the note
  }
  function drum(when, low) {                                             // tabla-like: a pitched thump or a short noise tap
    const gn = ac.createGain(); gn.connect(master);
    if (low) { const o = ac.createOscillator(); o.frequency.setValueAtTime(130, when); o.frequency.exponentialRampToValueAtTime(70, when + .25);
      gn.gain.setValueAtTime(.35, when); gn.gain.exponentialRampToValueAtTime(.001, when + .35); o.connect(gn); o.start(when); o.stop(when + .4); }
    else { const b = ac.createBuffer(1, ac.sampleRate * .08, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = 3; s.buffer = b;
      gn.gain.value = .22; s.connect(f); f.connect(gn); s.start(when); }
  }
  let beat = 0;
  function tick() {
    if (!on) return; const t = ac.currentTime + .05;
    if (Math.random() < .72) { deg = Math.max(0, Math.min(scale.length * 2 - 1, deg + [-2, -1, -1, 1, 1, 2][Math.random() * 6 | 0]));
      const st = scale[deg % scale.length] + 12 * Math.floor(deg / scale.length); pluck(st, t); }
    if (beat % 8 === 0) drum(t, true); else if (beat % 4 === 2) drum(t, false); else if (Math.random() < .2) drum(t, false);
    beat++; timer = setTimeout(tick, [380, 380, 760][Math.random() * 3 | 0]);
  }
  function stop() { clearTimeout(timer); if (!ac) return; const m = master, d = drone; m.gain.cancelScheduledValues(ac.currentTime); m.gain.setValueAtTime(m.gain.value, ac.currentTime);
    m.gain.linearRampToValueAtTime(0, ac.currentTime + .8); setTimeout(() => { d.forEach(p => p.forEach(o => { try { o.stop(); } catch (e) {} })); m.disconnect(); }, 900); }
  // battle sound effects: they play even when the music is off
  function sfx(type, v = 0) {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const t = ac.currentTime + .01, out = ac.createGain(); out.gain.value = .7; out.connect(ac.destination);
    const tone = (f0, f1, dur, type = 'sine', vol = .3) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type;
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .02); };
    const noise = (dur, fq, vol) => { const b = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2;
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'lowpass'; f.frequency.value = fq; s.buffer = b; g.gain.value = vol; s.connect(f); f.connect(g); g.connect(out); s.start(t); };
    if (type === 'tap') tone(330 + v * 500, 300 + v * 480, .12, 'triangle', .12);          // the bowstring tightens: higher with more power
    if (type === 'shoot') { tone(900, 140, .35, 'sawtooth', .08); noise(.3, 3000, .25); }   // twang and whoosh
    if (type === 'hit') { noise(.25, 700, .7); tone(140, 50, .3, 'sine', .5); }             // thud
    if (type === 'fall') { noise(.9, 400, .8); tone(110, 30, 1, 'sine', .6); }
    if (type === 'win') [0, 4, 7, 12, 16].forEach((st, k) => setTimeout(() => tone(SA * 2 * Math.pow(2, st / 12), SA * 2 * Math.pow(2, st / 12), 1.2, 'triangle', .14), k * 90));
  }
  window.MUSIC = {
    sfx,
    toggle() { on = !on; on ? start() : stop(); const b = document.getElementById('snd'); if (b) b.classList.toggle('on', on); return on; },
    book(n) { scale = MODES[n] || scale; deg = 2; },                     // a new book, a new scale
    swell() { if (!on) return; const t = ac.currentTime + .02; [0, 7, 12].forEach((st, k) => pluck(st + scale[1], t + k * .09, .12)); },
    hit() { if (on) drum(ac.currentTime + .01, true); },
    reveal() { if (!on) return; const t = ac.currentTime + .02; scale.concat(12).forEach((st, k) => pluck(st + 12, t + k * .07, .1)); },
  };
})();
