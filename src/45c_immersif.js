// ─── Écran immersif : la route sur tout l'écran, des commandes discrètes, les caméras, et la simulation libre ───
const ecranImm = sim => !!(sim.o.free && !sim.o.direct && S.set.ecran !== 'classique');
// ——— Simulation libre : deux réglages indépendants, gardés d'une fois sur l'autre. Les leçons et les examens ne changent pas ———
const REGLES = new Set(['vitesse', 'feu', 'stop', 'priorite', 'pieton', 'interdit', 'ligne', 'trottoir', 'bau', 'coupe', 'distance', 'cligno', 'rabat']);
const avecAnalyse = sim => !sim.o.free || !!S.set.ana, avecRegles = sim => !sim.o.free || !!S.set.regl, simuLibre = () => !S.set.ana && !S.set.regl;
const OUI_NON = [[true, 'Activée'], [false, 'Désactivée']];
const aidesH = (k = '') => `<div id="xai${k}" style="display:contents">${aidesDedans(k)}</div>`; // k : « s » dans le menu pause, pour ne pas confondre avec la page en dessous
const aidesDedans = k => `<div><button class="btn ${simuLibre() ? 'ghost' : ''}" id="xsl${k}" style="width:100%">${simuLibre() ? ic('check') + ' Simulation libre : tu roules sans être jugé' : 'Passer en simulation libre'}</button></div><div><span>Analyse de conduite : conseils, douceur, bilan</span>${seg('xan' + k, !!S.set.ana, OUI_NON)}</div><div><span>Règles enfreintes : vitesse, feux, stops, priorités</span>${seg('xrg' + k, !!S.set.regl, [[true, 'Signalées'], [false, 'Ignorées']])}</div>`;
function onAides(sim) {
  const k = sim ? 's' : '', maj = () => { save(true); const e = $('#xai' + k); if (e) { e.innerHTML = aidesDedans(k); onAides(sim); } if (sim) sim.aides(); }; $('#xsl' + k).onclick = () => { S.set.ana = S.set.regl = false; maj(); toast('Simulation libre : ni conseils, ni remarques.'); };
  onSeg('xan' + k, v => { S.set.ana = v === 'true'; maj(); }); onSeg('xrg' + k, v => { S.set.regl = v === 'true'; maj(); });
}
IC.check = IC.check || '<path d="M5 12.5l4.500 4.500L19 7.500"/>'.replace(/(\.\d)00/g, '$1'); IC.plus3 = '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>';
Sim.prototype.aides = function () { const e = this.el; e.classList.toggle('nana', !avecAnalyse(this)); e.classList.toggle('nreg', !avecRegles(this)); if (!avecAnalyse(this)) { const c = this.$('.coach'); if (c) c.innerHTML = ''; } };
// ——— Mise en place de l'écran ———
Sim.prototype.immersif = function () {
  const e = this.el, on = ecranImm(this); e.classList.toggle('imm', on); this.aides(); if (!on || this.immP) { this.size(); return; } this.immP = 1; const col = this.$('.fcol');
  const cpt = document.createElement('div'); cpt.className = 'cpt'; cpt.setAttribute('aria-hidden', 'true'); cpt.innerHTML = '<b>0</b><small>km/h</small><em></em><u><i></i></u>'; e.append(cpt); this.cpt = [cpt.querySelector('b'), cpt.querySelector('em'), cpt.querySelector('u i')];
  if (col) { const p = document.createElement('button'); p.className = 'hb plus'; p.setAttribute('aria-label', 'Autres boutons'); p.setAttribute('aria-expanded', 'false'); p.innerHTML = ic('plus3'); col.prepend(p); p.onclick = () => { const o = col.classList.toggle('ouv'); p.setAttribute('aria-expanded', o); clearTimeout(this.tcol); if (o) this.tcol = setTimeout(() => { col.classList.remove('ouv'); p.setAttribute('aria-expanded', 'false'); }, 9000); }; }
  this.size();
};
Sim.prototype.hudImm = function () { const c = this.car, q = this.cpt, set = (e, v) => { if (e.textContent !== v) e.textContent = v; }; if (!q) return; set(q[0], String(Math.round(c.kmh))); set(q[1], this.man ? (c.on ? c.gear === -1 ? 'R' : c.gear === 0 ? 'N' : String(c.gear) : 'calé') : c.sel === 'D' ? '' : c.sel); q[2].style.transform = `scaleX(${clamp((c.rpm - 700) / 5300, 0, 1).toFixed(3)})`; this.el.classList.toggle('cam0', this.cam === 0); };
// ——— Caméra derrière la voiture : basse, proche, un peu en retard sur la voiture, le regard déjà dans le virage ———
const RECUL = { citadine: 4.7, coupe: 4.9, gt: 4.9, elec: 5.1, van: 6.1 };
function vueArriere(s, gy, sl) {
  const c = s.car, C = s.C, W = s.W, dt = s.fdt, k = r => 1 - Math.exp(-r * dt), v = Math.abs(c.v), large = C.aspect > 1.15, van = c.A.eye > 1.5 ? 0.45 : 0, pm = s.pm, O = s.orb ||= { a: 0, h: 0, t: -9, w: 0 };
  // vue libre à 360° : stick droit, ou un doigt sur l'image ; elle revient derrière dès qu'on roule
  const ox = pm ? pm.ox || 0 : 0, oy = pm ? pm.oy || 0 : 0, st = Math.hypot(ox, oy); let vis = null; if (pm && pm.look > 3) vis = Math.PI; else if (st > 0.3) vis = Math.atan2(ox, -oy); else if (s.lk) vis = s.lk === 'g' ? -1.5 : 1.5;
  const rd = performance.now() / 1000, kl = 1 - Math.exp(-7 * Math.min(0.05, Math.max(0, rd - (s.rd || rd)))); s.rd = rd; if (vis != null) { O.a += angDiff(vis, O.a) * kl; O.t = s.t; O.pad = 1; } else if (!O.doigt && (O.pad ? s.t - O.t > 0.15 : s.t - O.t > 1.8 && v > 1.5)) { O.a -= angDiff(O.a, 0) * k(3.2); O.h -= O.h * k(3.2); O.a = angDiff(O.a, 0); if (Math.abs(O.a) < 0.002) O.pad = 0; }
  if (s.ch == null) { s.ch = c.a; s.cl = s.cv = 0; s.cy = null; s.cle = 0; } const rec = c.sel === 'R' && c.v < -0.6 ? 1 : 0;
  s.ch = lerpA(s.ch, c.a, k(4.2 + v * 0.16)); // le retard donne le poids
  const ac = clamp((c.acc || 0) * 0.1, -0.5, 0.7); s.cv += ((ac - s.cl) * 42 - s.cv * 10.5) * Math.min(dt, 0.05); s.cl += s.cv * Math.min(dt, 0.05); s.cle = lerp(s.cle || 0, clamp((c.yaw || 0) * (v > 1 ? 0.42 : 0), -0.3, 0.3), k(2.6)); void rec;
  const w = clamp(Math.abs(O.a) / 0.5, 0, 1), d = (RECUL[s.o.auto] || 4.8) * (large ? 1.13 : 1.22) + clamp(s.cl, -0.6, 0.9) + v * 0.012 + w * 0.5, h = s.ch - s.cle * 0.25 + O.a; let X = c.x - Math.cos(h) * d, Z = c.z - Math.sin(h) * d; const lb = Math.max(0.3, reculLibre(W, c.x, c.z, X, Z) - 0.05); s.cr_ = s.cr_ == null || lb < s.cr_ ? lb : lerp(s.cr_, lb, k(2.4)); X = lerp(c.x, X, s.cr_); Z = lerp(c.z, Z, s.cr_);
  const sol = W.H ? W.H(X, Z) : 0, Y = Math.max(gy + (large ? 1.5 : 1.85) + van + O.h * d * 0.8 - sl * d * 0.55 * Math.cos(O.a) + (1 - s.cr_) * 1.2, sol + 0.55); s.cy = s.cy == null || Math.abs(s.cy - Y) > 6 ? Y : lerp(s.cy, Y, k(7)); C.position.set(X, s.cy, Z); C.up.set(0, 1, 0);
  const av = (large ? 6.5 : 5) * (1 - w), a = c.a + s.cle * 1.15; C.lookAt(c.x + Math.cos(a) * av, gy + (large ? 0.82 : 0.9) + van * 0.6 + sl * av * 0.9, c.z + Math.sin(a) * av); C.rotateZ(-clamp(c.lean || 0, -0.1, 0.1) * 0.22 * (1 - w)); if (s.secousse > 0.02) { C.position.y += Math.sin(s.t * 71) * s.secousse * 0.1; C.rotateZ(Math.sin(s.t * 53) * s.secousse * 0.012); }
}
const ouvreAngle = (v, cam) => 1 + (cam ? 0.24 : 0.12) * Math.pow(clamp((v - 3) / 36, 0, 1), 0.85); // la sensation de vitesse vient avec l'allure
// ——— Poste de conduite : volant qui tourne et rétroviseurs accrochés à la voiture ———
function posteConduite(W, o, mir, van) {
  const g = new Geo(), A = [0.11, 0.112, 0.122], B = [0.5, 0.51, 0.54], R = 0.186, n = 40, m = 8; const P = (i, j, r = 0.0165) => { const t = i / n * 6.2832, u = j / m * 6.2832, q = R + Math.cos(u) * r; return [Math.sin(u) * r, Math.sin(t) * q, Math.cos(t) * q]; }; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const h = Math.abs(Math.sin(i / n * 6.2832)) < 0.35 ? [0.17, 0.172, 0.185] : A; g.quad(P(i, j), P(i, j + 1), P(i + 1, j + 1), P(i + 1, j), h); }
  for (const [y, z, h, w, c] of [[-0.004, 0.105, 0.034, 0.125, A], [-0.004, -0.105, 0.034, 0.125, A], [-0.1, 0, 0.125, 0.036, A], [0.004, 0.092, 0.01, 0.062, B], [0.004, -0.092, 0.01, 0.062, B]]) g.box(c === B ? -0.012 : 0.008, y - h / 2, z, 0.014, h, w, 0, c); g.cyl(0.006, 0, 0, 0.001, 0.001, 0.001, A, 6);
  for (let i = 0; i < 20; i++) { const a = i / 20 * 6.2832, b = (i + 1) / 20 * 6.2832, p = (t, r, x) => [x, Math.sin(t) * r * 0.82, Math.cos(t) * r]; g.quad(p(a, 0.066, -0.004), p(b, 0.066, -0.004), p(b, 0.045, -0.024), p(a, 0.045, -0.024), A); g.tri([-0.026, 0, 0], p(a, 0.045, -0.024), p(b, 0.045, -0.024), [0.075, 0.076, 0.084]); g.tri([-0.026, 0, 0], p(b, 0.045, -0.024), p(a, 0.045, -0.024), [0.075, 0.076, 0.084]); }
  const mo = g.build(matCab(W)); mo.matrixAutoUpdate = true; lisseGeo(mo.geometry, 0.7); const col = new THREE.Group(), vo = new THREE.Group(); vo.add(mo); col.add(vo); col.position.set(0.245, 0.905, -0.36); col.rotation.z = -0.36; o.add(col); { const ma = mainsVolant(W, col); o.vol = a => { vo.rotation.x = a; ma(a); }; }
  const M = (x, y, z, w, h, yaw, pit, t) => { const q = new THREE.Group(), c = new Geo(); const s = new THREE.Mesh(new THREE.BoxGeometry(0.03, h + 0.022, w + 0.022), new THREE.MeshPhongMaterial({ color: '#0d0e11', shininess: 30, specular: '#333' })); void c; const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); f.rotation.y = -Math.PI / 2; f.position.x = -0.0165; f.scale.x = -1; f.material.side = THREE.DoubleSide; q.add(s, f); q.position.set(x, y, z); q.rotation.order = 'YZX'; q.rotation.y = yaw; q.rotation.z = pit; o.add(q); return q; };
  const dy = van ? 0.02 : 0; o.ret = [M(0.37, 1.335 + dy, -0.12, 0.25, 0.07, 0.3, -0.1, mir[0].texture), M(0.66, 0.985, -0.93, 0.21, 0.15, -0.3, 0.08, mir[1].texture), M(0.66, 0.985, 0.93, 0.21, 0.15, 0.62, 0.08, mir[2].texture)];
}
