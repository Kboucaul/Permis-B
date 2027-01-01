// ─── Simulateur 3/5 : la voiture (moteur, embrayage, boîte, freins, direction) ───
const GEARS = { '-1': -3.4, 0: 0, 1: 3.6, 2: 1.95, 3: 1.29, 4: 0.96, 5: 0.76 }, FINAL = 4.1, RW = 0.3, MASS = 1180, JE = 0.2;
const biteOf = p => { const t = clamp((0.64 - p) / 0.36, 0, 1); return t * t * (3 - 2 * t); }; // pédale 1 = enfoncée → 0 ; relâchée → 1
// Quatre caractères de voiture : masse, puissance, adhérence, hauteur des yeux, moteur
const AUTOS = {
  citadine: { n: 'Citadine', d: 'Légère et facile, comme à l\'auto-école', col: '#d8343c', m: 1180, p: 74000, f: 5400, fk: 0.8, g: 1, eye: 1.24, snd: 'ess', tq: 1, sc: [1, 1, 1] },
  coupe: { n: 'Coupé sport', d: 'Basse, vive, elle colle à la route', col: '#1f4fa8', m: 1290, p: 175000, f: 8600, fk: 0.71, g: 1.12, eye: 1.08, snd: 'sport', tq: 1.75, sc: [1, 1, 1] },
  gt: { n: 'GT Azurine', d: 'Sportive originale, moteur à l\'arrière : elle bondit en montée', col: '#d8601c', m: 1430, p: 215000, f: 8000, g: 1.22, eye: 1.04, snd: 'boxer', tq: 2.4, sc: [1, 1, 1], vm: 58, vk: 2.7, cab: 1.7 },
  van: { n: 'Van aménagé', d: 'Haut perché, lourd, on prend son temps', col: '#5b9a8b', m: 1950, p: 92000, f: 6800, fk: 0.87, g: 0.9, eye: 1.72, snd: 'diesel', tq: 1.6, sc: [1, 1, 1] },
  elec: { n: 'Électrique', d: 'Silencieuse, elle freine quand tu lèves le pied', col: '#e9e9ec', m: 1520, p: 140000, f: 7600, fk: 0.73, g: 1.02, eye: 1.26, snd: 'elec', tq: 1, sc: [1, 1, 1] }
};
// Volant : un même geste fait tourner la voiture au même rythme à toute vitesse (Y : virage maximal en rad/s, g : appui maximal en m/s², c : course du pouce en points)
const VOLANT = { doux: { R: 125, e: 1.34, a: 6.6, Y: 0.64, c: 88, r: 11 }, normal: { R: 110, e: 1.32, a: 8, Y: 0.82, c: 78, r: 13 }, vif: { R: 95, e: 1.2, a: 9.4, Y: 1.1, c: 62, r: 17 } };
class Car {
  steerMax(v = this.v) { const q = VOLANT[S.set.volant] || VOLANT.normal, u = Math.max(0.7, Math.abs(v)), a = Math.min(q.a * (u > 12 ? Math.pow(12 / u, 0.3) : 1), 9.4 * this.grip * this.A.g); return Math.min(36 * RAD, Math.atan(2.55 * Math.min(q.Y / u, a / (u * u)))); }
  steerWant() { const q = VOLANT[S.set.volant] || VOLANT.normal, w = clamp(this.wheel / q.R, -1, 1); return Math.sign(w) * Math.pow(Math.abs(w), q.e) * this.steerMax(); }
  constructor(auto = true, k = 'citadine') { const A = this.A = { ...(AUTOS[k] || AUTOS.citadine), col: AUTOS[k] ? maCoul(k) : AUTOS.citadine.col }; this.m = A.m; this.pitch = this.pv = this.lean = this.lv = 0; this.auto = auto || k === 'elec'; this.x = this.z = this.a = this.v = 0; this.thr = this.brk = this.clu = 0; this.hb = false; this.wheel = 0; this.gear = auto ? 1 : 0; this.sel = 'D'; this.rpm = 850; this.on = true; this.stalls = 0; this.slope = 0; this.grip = 1; this.steerAdd = 0; this.acc = 0; this.roll = 0; }
  get kmh() { return Math.abs(this.v) * 3.6; }
  delta() { return (this.st || 0) + this.steerAdd; }
  start() { this.on = true; this.rpm = 850; }
  step(dt) {
    const n = Math.max(1, Math.ceil(dt / 0.004)), h = dt / n, v0 = this.v; { const q = VOLANT[S.set.volant] || VOLANT.normal, d = this.steerWant() - (this.st || 0); this.st = (this.st || 0) + clamp(d * Math.min(1, q.r * dt), -2.7 * dt, 2.7 * dt); }
    for (let i = 0; i < n; i++) { this.auto ? this.dAuto(h) : this.dMan(h); }
    const d = clamp(this.delta(), -0.6, 0.6); let yaw = this.v * Math.tan(d) / 2.55; const lat = Math.abs(yaw * this.v), mx = 10.2 * this.grip * this.A.g; if (lat > mx) yaw *= mx / lat; this.slide = lat > mx * 1.02;
    this.a += yaw * dt; this.x += Math.cos(this.a) * this.v * dt; this.z += Math.sin(this.a) * this.v * dt; this.acc = lerp(this.acc, (this.v - v0) / Math.max(dt, 1e-4), Math.min(1, dt * 6)); this.roll = lerp(this.roll, yaw * this.v, Math.min(1, dt * 5)); this.yaw = yaw;
    // suspension : la caisse plonge au freinage, se cabre à l'accélération, penche en virage, puis revient
    const a = clamp((this.v - v0) / Math.max(dt, 1e-4), -8, 4); this.pv += (-(this.pitch - a * 0.0062 * (a > 0 ? this.A.cab || 1 : 1)) * 95 - this.pv * 8.5) * dt; this.pitch += this.pv * dt; this.lv += (-(this.lean - yaw * this.v * 0.0062 / this.A.g) * 80 - this.lv * 8) * dt; this.lean += this.lv * dt;
  }
  move(F, h) { // forces résistantes : elles arrêtent la voiture mais ne la font jamais repartir
    const MASS = this.m; F -= MASS * 9.81 * Math.sin(this.slope); const res = MASS * 9.1 * this.grip * (this.fr || 1) * this.brk + (this.frot ? MASS * this.frot * Math.min(1, Math.abs(this.v) * 0.2) : 0) + (this.hb ? MASS * 4.5 : 0) + 130, drag = 0.42 * this.v * Math.abs(this.v); F -= drag;
    if (Math.abs(this.v) < 0.03 && Math.abs(F) <= res) { this.v = 0; return; } const s = this.v !== 0 ? Math.sign(this.v) : Math.sign(F), nv = this.v + (F - s * res) / MASS * h; this.v = this.v !== 0 && Math.sign(nv) !== s && Math.abs(F) <= res ? 0 : nv;
  }
  dAuto(h) {
    if (this.co) { const c = this.cple ?? this.thr; this.cple = this.thr < c ? lerp(c, this.thr, Math.min(1, h * 14)) : lerp(c, this.thr, Math.min(1, h / (this.co * 0.7 + 0.02))); } else this.cple = this.thr;
    if (this.sel === 'P') { this.hbP = true; this.v = 0; this.rpm = 850; return; } const dir = this.sel === 'R' ? -1 : this.sel === 'N' ? 0 : 1, k = this.v * 3.6 * dir;
    let F = 0; if (dir) { const cr = k < 7 && this.brk < 0.08 && !this.hb ? (7 - k) * 260 * this.m / 1180 + Math.max(0, dir * this.slope) * this.m * 9 : 0; F = dir * Math.max(cr, Math.min(this.A.f, this.A.p / Math.max(Math.abs(this.v), 6)) * (this.libre ? this.A.fk || 1 : 1) * Math.pow(this.cple, this.libre ? 1.4 : 1.25)) * clamp((2.5 + (this.A.vm || (this.libre ? 41 : 46)) * Math.pow(this.thr, this.A.vk || 2) - Math.abs(this.v)) / 2.5 + (this.slope * dir > 0.02 ? 0.5 : 0), k < 7 ? 1 : 0, 1); if (this.thr < 0.03 && k > 9) F -= dir * (this.A.snd === 'elec' ? 1500 : 200 + k * 5); if (dir < 0 && k > (this.arR || 14)) F = 0; }
    const g0 = this.gear; this.gear = k < 16 ? 1 : k < 32 ? 2 : k < 52 ? 3 : k < 78 ? 4 : 5; const wr = Math.abs(this.v) / RW * GEARS[this.gear] * FINAL * 9.55; this.rpm += (Math.max(850 + this.thr * 900 * (k < 8 ? 1 : 0.3), wr) - this.rpm) * h * 7; if (this.gear > g0 && this.thr > 0.1 && this.A.snd !== 'elec') this.sh = 0.2; if (this.sh > 0) { this.sh -= h; F *= 0.3; } this.move(F, h);
  }
  dMan(h) {
    const r = GEARS[this.gear] * FINAL, we = this.rpm / 9.549, ww = this.v / RW * r; let Tc = 0;
    if (this.gear && biteOf(this.clu) > 0) Tc = 190 * this.A.tq * biteOf(this.clu) * clamp((we - ww) / 7, -1, 1);
    let Te = 0; if (this.on) { const R = this.rpm; Te = Math.pow(this.thr, 1.1) * 135 * this.A.tq * clamp(R / 1600, 0.6, 1) * (R > 5600 ? Math.max(0, 1 - (R - 5600) / 500) : 1) - 7 - R * 0.0045; if (R < 950) Te += clamp((950 - R) * 0.3, 0, 48); }
    else Te = -we * 3; const nw = we + (Te - Tc) / JE * h; this.rpm = clamp(nw * 9.549, 0, 6500); if (this.on && this.rpm < 430) { this.on = false; this.stalls++; this.justStalled = true; } this.tc = Tc; this.move(Tc * r / RW * 0.92, h);
  }
}
