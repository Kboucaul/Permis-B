// ─── Simulateur 3/5 : la voiture (moteur, embrayage, boîte, freins, direction) ───
const GEARS = { '-1': -3.4, 0: 0, 1: 3.6, 2: 1.95, 3: 1.29, 4: 0.96, 5: 0.76 }, FINAL = 4.1, RW = 0.3, MASS = 1180, JE = 0.2;
const biteOf = p => { const t = clamp((0.64 - p) / 0.36, 0, 1); return t * t * (3 - 2 * t); }; // pédale 1 = enfoncée → 0 ; relâchée → 1
class Car {
  constructor(auto = true) { this.auto = auto; this.x = this.z = this.a = this.v = 0; this.thr = this.brk = this.clu = 0; this.hb = false; this.wheel = 0; this.gear = auto ? 1 : 0; this.sel = 'D'; this.rpm = 850; this.on = true; this.stalls = 0; this.slope = 0; this.grip = 1; this.steerAdd = 0; this.acc = 0; this.roll = 0; }
  get kmh() { return Math.abs(this.v) * 3.6; }
  delta() { const w = clamp(this.wheel / 180, -1, 1); return Math.sign(w) * Math.pow(Math.abs(w), 1.4) * 33 * RAD + this.steerAdd; }
  start() { this.on = true; this.rpm = 850; }
  step(dt) {
    const n = Math.max(1, Math.ceil(dt / 0.004)), h = dt / n, v0 = this.v;
    for (let i = 0; i < n; i++) { this.auto ? this.dAuto(h) : this.dMan(h); }
    const d = clamp(this.delta(), -0.6, 0.6); let yaw = this.v * Math.tan(d) / 2.55; const lat = Math.abs(yaw * this.v), mx = 8.3 * this.grip; if (lat > mx) yaw *= mx / lat; this.slide = lat > mx * 1.02;
    this.a += yaw * dt; this.x += Math.cos(this.a) * this.v * dt; this.z += Math.sin(this.a) * this.v * dt; this.acc = lerp(this.acc, (this.v - v0) / Math.max(dt, 1e-4), Math.min(1, dt * 6)); this.roll = lerp(this.roll, yaw * this.v, Math.min(1, dt * 5));
  }
  move(F, h) { // forces résistantes : elles arrêtent la voiture mais ne la font jamais repartir
    F -= MASS * 9.81 * Math.sin(this.slope); const res = MASS * 9.1 * this.grip * this.brk + (this.hb ? MASS * 4.5 : 0) + 130, drag = 0.42 * this.v * Math.abs(this.v); F -= drag;
    if (Math.abs(this.v) < 0.03 && Math.abs(F) <= res) { this.v = 0; return; } const s = this.v !== 0 ? Math.sign(this.v) : Math.sign(F), nv = this.v + (F - s * res) / MASS * h; this.v = this.v !== 0 && Math.sign(nv) !== s && Math.abs(F) <= res ? 0 : nv;
  }
  dAuto(h) {
    if (this.sel === 'P') { this.hbP = true; this.v = 0; this.rpm = 850; return; } const dir = this.sel === 'R' ? -1 : this.sel === 'N' ? 0 : 1, k = this.v * 3.6 * dir;
    let F = 0; if (dir) { const cr = k < 7 && this.brk < 0.08 && !this.hb ? (7 - k) * 260 : 0; F = dir * Math.max(cr, Math.min(5400, 74000 / Math.max(Math.abs(this.v), 6)) * Math.pow(this.thr, 1.25)); if (this.thr < 0.03 && k > 9) F -= dir * (200 + k * 5); if (dir < 0 && k > 14) F = 0; }
    this.gear = k < 16 ? 1 : k < 32 ? 2 : k < 52 ? 3 : k < 78 ? 4 : 5; const wr = Math.abs(this.v) / RW * GEARS[this.gear] * FINAL * 9.55; this.rpm += (Math.max(850 + this.thr * 900 * (k < 8 ? 1 : 0.3), wr) - this.rpm) * h * 7; this.move(F, h);
  }
  dMan(h) {
    const r = GEARS[this.gear] * FINAL, we = this.rpm / 9.549, ww = this.v / RW * r; let Tc = 0;
    if (this.gear && biteOf(this.clu) > 0) Tc = 190 * biteOf(this.clu) * clamp((we - ww) / 7, -1, 1);
    let Te = 0; if (this.on) { const R = this.rpm; Te = Math.pow(this.thr, 1.1) * 135 * clamp(R / 1600, 0.6, 1) * (R > 5600 ? Math.max(0, 1 - (R - 5600) / 500) : 1) - 7 - R * 0.0045; if (R < 950) Te += clamp((950 - R) * 0.3, 0, 48); }
    else Te = -we * 3; const nw = we + (Te - Tc) / JE * h; this.rpm = clamp(nw * 9.549, 0, 6500); if (this.on && this.rpm < 430) { this.on = false; this.stalls++; this.justStalled = true; } this.tc = Tc; this.move(Tc * r / RW * 0.92, h);
  }
}
// Son : moteur, clignotant, choc
const Snd = { c: null, start() { if (!S.set.son || this.c) return; try { const c = this.c = new (window.AudioContext || window.webkitAudioContext)(), f = this.f = c.createBiquadFilter(), g = this.g = c.createGain(); f.type = 'lowpass'; f.frequency.value = 320; g.gain.value = 0; this.o = [1, 0.5, 1.51].map((k, i) => { const o = c.createOscillator(), a = c.createGain(); o.type = i ? 'triangle' : 'sawtooth'; a.gain.value = [0.3, 0.7, 0.16][i]; o.connect(a).connect(f); o.start(); return [o, k]; }); f.connect(g).connect(c.destination); } catch { this.c = null; } },
  set(rpm, thr, on) { if (!this.c) return; const t = this.c.currentTime; this.o.forEach(([o, k]) => o.frequency.setTargetAtTime(rpm / 30 * k, t, 0.05)); this.f.frequency.setTargetAtTime(240 + rpm * 0.1 + thr * 420, t, 0.08); this.g.gain.setTargetAtTime(on ? 0.045 + thr * 0.045 : 0, t, 0.08); },
  blip(fq = 900, d = 0.03, v = 0.05, type = 'square') { if (!this.c) return; const c = this.c, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = fq; g.gain.setValueAtTime(v, c.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + d); o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime + d); },
  stop() { if (this.c) { this.c.close().catch(() => {}); this.c = null; } } };
function say(t) { if (!S.set.voix) return; try { const u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; u.rate = 1.03; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch { /* voix indisponible */ } }
