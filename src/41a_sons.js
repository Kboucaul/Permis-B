// ─── Sons : moteur selon la voiture, roulement, vent, pluie, klaxon, sirène, oiseaux et radio (tout est fabriqué par le code) ───
const SND_ENG = { ess: [[1, 'sawtooth', 0.3], [0.5, 'triangle', 0.7], [1.51, 'triangle', 0.16]], sport: [[0.5, 'sawtooth', 0.42], [1, 'sawtooth', 0.3], [0.25, 'triangle', 0.6]], diesel: [[0.5, 'square', 0.2], [0.25, 'triangle', 0.9], [1, 'sawtooth', 0.14]], elec: [[6, 'sine', 0.2], [9.02, 'sine', 0.1], [0.5, 'triangle', 0.12]] };
const RADIO = [ // suites d'accords (demi-tons depuis do), tempo, gamme pour la mélodie
  { n: 'Radio éteinte' },
  { n: 'Lo-fi du soir', bpm: 74, ch: [[-3, 0, 4, 7], [2, 5, 9, 12], [-5, -1, 2, 5], [0, 4, 7, 11]], sc: [12, 14, 16, 19, 21], w: 'triangle', sw: 0.16, dr: 1 },
  { n: 'Route 66', bpm: 96, ch: [[0, 4, 7, 12], [5, 9, 12, 17], [-3, 0, 4, 9], [-5, -1, 2, 7]], sc: [12, 14, 16, 19, 21, 24], w: 'sawtooth', sw: 0.05, dr: 2 },
  { n: 'Nuit calme', bpm: 58, ch: [[-7, -3, 0, 4], [-5, -1, 2, 7], [-3, 0, 4, 7], [-8, -5, -1, 4]], sc: [12, 16, 19, 23, 24], w: 'sine', sw: 0, dr: 0 }
];
const Snd = {
  c: null, st: 0,
  start(kind = 'ess') {
    if (this.c) { if (this.c.state === 'suspended') this.c.resume().catch(() => {}); return; } if (!S.set.son && !S.set.radio) return;
    try {
      const c = this.c = new (window.AudioContext || window.webkitAudioContext)(), G = (v, to = c.destination) => { const g = c.createGain(); g.gain.value = v; g.connect(to); return g; }; this.m = G(0.9); this.fx = G(S.set.son ? 1 : 0, this.m); this.kind = kind;
      const f = this.f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 320; this.g = G(0, this.fx); f.connect(this.g); this.o = SND_ENG[kind].map(([k, t, v]) => { const o = c.createOscillator(); o.type = t; o.connect(G(v, f)); o.start(); return [o, k]; });
      const n = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = n.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { b = b * 0.6 + (Math.random() * 2 - 1) * 0.4; d[i] = b; } this.nb = n;
      const noise = (type, fq, q) => { const s = c.createBufferSource(), F = c.createBiquadFilter(), g = G(0, this.fx); s.buffer = n; s.loop = true; F.type = type; F.frequency.value = fq; F.Q.value = q; s.connect(F).connect(g); s.start(0, Math.random()); return { g, F }; };
      this.roll = noise('lowpass', 260, 0.6); this.wind = noise('bandpass', 900, 0.5); this.rain = noise('highpass', 2600, 0.4); this.sq = noise('bandpass', 1350, 7); this.by = noise('bandpass', 420, 0.7);
      this.rg = G(0, this.m); this.rf = c.createBiquadFilter(); this.rf.type = 'lowpass'; this.rf.frequency.value = 2600; this.rf.connect(this.rg); this.setRadio(S.set.radio || 0); this.sir = null;
    } catch { this.c = null; }
  },
  to(p, v, t = 0.08) { p.setTargetAtTime(v, this.c.currentTime, t); },
  set(rpm, thr, on) { if (!this.c) return; const el = this.kind === 'elec', t = 0.05; this.o.forEach(([o, k]) => this.to(o.frequency, el ? 26 + rpm * 0.018 * k : rpm / 30 * k * (this.kind === 'sport' ? 1.35 : 1), t)); this.to(this.f.frequency, el ? 1500 : (this.kind === 'sport' ? 330 : 230) + rpm * 0.1 + thr * (this.kind === 'sport' ? 900 : 420)); this.to(this.g.gain, on ? (el ? 0.012 + thr * 0.02 : 0.04 + thr * 0.045) : 0); },
  world({ v, wet, slide, brk, pass, out }) { // v en m/s
    if (!this.c) return; const k = out ? 1.5 : 1; this.to(this.roll.g.gain, Math.min(0.5, v * 0.013) * k, 0.15); this.to(this.roll.F.frequency, 180 + v * 16, 0.2); this.to(this.wind.g.gain, Math.min(0.16, v * v * 0.00017) * k, 0.2); this.to(this.rain.g.gain, wet * 0.09, 0.4); this.to(this.sq.g.gain, slide ? 0.16 : brk > 0.92 && v > 7 ? 0.08 : 0, 0.04); this.to(this.by.g.gain, pass * 0.3, 0.07);
  },
  blip(fq = 900, d = 0.03, v = 0.05, type = 'square') { if (!this.c || !S.set.son) return; const c = this.c, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = fq; g.gain.setValueAtTime(v, c.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + d); o.connect(g).connect(this.fx); o.start(); o.stop(c.currentTime + d); },
  bird() { if (!this.c || !S.set.son) return; const c = this.c, t0 = c.currentTime, n = ri(2, 5), f0 = rnd(2300, 4200); for (let i = 0; i < n; i++) { const o = c.createOscillator(), g = c.createGain(), t = t0 + i * rnd(0.09, 0.16); o.frequency.setValueAtTime(f0 * rnd(0.9, 1.1), t); o.frequency.exponentialRampToValueAtTime(f0 * rnd(1.1, 1.35), t + 0.07); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.012, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09); o.connect(g).connect(this.fx); o.start(t); o.stop(t + 0.1); } },
  horn(on) { if (!this.c) return; if (on && !this.h) { const c = this.c, g = c.createGain(); g.gain.value = 0.07; g.connect(this.m); this.h = [g, ...[415, 494].map(f => { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(g); o.start(); return o; })]; } else if (!on && this.h) { const [g, ...o] = this.h; this.h = null; g.gain.setTargetAtTime(0, this.c.currentTime, 0.02); o.forEach(x => x.stop(this.c.currentTime + 0.12)); } },
  siren(vol) { // deux tons français, volume selon la distance
    if (!this.c || !S.set.son) return; if (!this.sir && vol > 0) { const o = this.c.createOscillator(), g = this.c.createGain(); o.type = 'square'; g.gain.value = 0; const F = this.c.createBiquadFilter(); F.type = 'lowpass'; F.frequency.value = 1400; o.connect(F).connect(g).connect(this.fx); o.start(); this.sir = { o, g }; } if (!this.sir) return; if (vol <= 0) { this.sir.o.stop(); this.sir = null; return; } this.sir.o.frequency.setValueAtTime(this.c.currentTime % 1.1 < 0.55 ? 435 : 580, this.c.currentTime); this.to(this.sir.g.gain, vol * 0.05, 0.05);
  },
  setRadio(i) { this.st = i; S.set.radio = i; if (!this.c) return; this.to(this.rg.gain, i ? 0.55 : 0, 0.1); this.stp = 0; this.nx = this.c.currentTime + 0.1; this.sd = ri(1, 9999); },
  note(f, t, d, v, w) { const c = this.c, o = c.createOscillator(), g = c.createGain(); o.type = w; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.025); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(this.rf); o.start(t); o.stop(t + d + 0.02); },
  hit(t, k) { const c = this.c; if (k === 'k') { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12); g.gain.setValueAtTime(0.28, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2); o.connect(g).connect(this.rg); o.start(t); o.stop(t + 0.22); return; } const s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(), d = k === 's' ? 0.15 : 0.045; s.buffer = this.nb; F.type = 'highpass'; F.frequency.value = k === 's' ? 1500 : 6000; g.gain.setValueAtTime(k === 's' ? 0.12 : 0.06, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(F).connect(g).connect(this.rg); s.start(t, Math.random()); s.stop(t + d); },
  tick() { // la radio compose quelques notes d'avance
    const R = RADIO[this.st]; if (!this.c || !R.bpm) return; const q = 60 / R.bpm / 4, F = n => 220 * Math.pow(2, (n + 3) / 12); if (this.nx < this.c.currentTime) this.nx = this.c.currentTime + 0.05;
    while (this.nx < this.c.currentTime + 0.35) { const s = this.stp % 16, bar = Math.floor(this.stp / 16), C = R.ch[bar % 4], t = this.nx + (s % 2 ? R.sw * q : 0); this.sd = this.sd * 16807 % 2147483647; const r = this.sd / 2147483647; if (s === 0 || (R.dr === 2 && s === 8)) C.forEach((n, i) => this.note(F(n), t + i * 0.018, q * (R.dr === 2 ? 7 : 15), 0.045, R.dr === 2 ? 'triangle' : R.w)); if (s % (R.dr === 2 ? 4 : 8) === 0) this.note(F(C[0] - 12 + (s === 8 && r > 0.5 ? 7 : 0)), t, q * 5, 0.13, 'triangle'); if (s % 2 === 0 && r < (R.dr ? 0.34 : 0.22)) this.note(F(R.sc[Math.floor(r * 997) % R.sc.length]), t, q * (R.dr ? 3.5 : 9), 0.05, R.dr === 2 ? 'triangle' : 'sine'); if (R.dr) { if (s === 0 || s === (R.dr === 2 ? 8 : 10)) this.hit(t, 'k'); if (s === 4 || s === 12) this.hit(t, 's'); if (s % 2 === 0) this.hit(t, 'h'); } this.stp++; this.nx += q; }
  },
  son(on) { if (this.c) this.to(this.fx.gain, on ? 1 : 0); },
  stop() { if (this.c) { this.c.close().catch(() => {}); this.c = null; this.h = this.sir = null; } }
};
function say(t) { if (!S.set.voix) return; try { const u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; u.rate = 1.03; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch { /* voix indisponible */ } }
