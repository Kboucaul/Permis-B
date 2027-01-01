// ——— Rapier3D : la voiture est un vrai corps, posé sur quatre roues suspendues, qui roule sur les triangles réellement dessinés ———
// Le moteur (rapier.js, Apache-2.0) n'est chargé qu'au départ d'une conduite libre en ville. S'il manque, l'ancienne physique prend le relais.
let RAPP = null, RAP = null;
const chargeRapier = () => RAPP ||= (async () => {
  if (typeof WebAssembly === 'undefined' || typeof DecompressionStream === 'undefined') throw Error('Rapier');
  if (!globalThis.__RAPIER) await new Promise((ok, ko) => { const s = document.createElement('script'); s.src = 'rapier.js'; s.onload = ok; s.onerror = () => ko(Error('Rapier')); document.head.append(s); });
  const z = Uint8Array.from(atob(globalThis.__rapierGz), c => c.charCodeAt(0)); globalThis.__rapierGz = null;
  globalThis.__rapierW = await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); await globalThis.__RAPIER.init(); globalThis.__rapierW = null; return RAP = globalThis.__RAPIER;
})().catch(e => { console.warn('Rapier indisponible', e); return null; });
// Sol d'un îlot, gardé très compact (au centimètre) : c'est ce que les roues touchent
function solCompact(c, x0, z0) { const n = (c.rg || []).reduce((s, v, i) => s + (i & 1 ? v : -v), 0) + c.S.p.length, A = new Int16Array(n); let k = 0; const f = (P, a, b) => { for (let i = a; i < b; i += 3) { A[k++] = clamp(Math.round((P[i] - x0) * 100), -32768, 32767); A[k++] = clamp(Math.round(P[i + 1] * 100), -32768, 32767); A[k++] = clamp(Math.round((P[i + 2] - z0) * 100), -32768, 32767); } }; f(c.S.p, 0, c.S.p.length); c.nS = k; for (let i = 0; i < (c.rg || []).length; i += 2) f(c.G.p, c.rg[i], c.rg[i + 1]); c.rg = null; return A; }
const G_SOL = 0x0001, G_MUR = 0x0002, G_CAR = 0x0004, grp = (m, f) => (m << 16) | f;
const EMP = 1.275, VOIE = 0.76, RAYON = 0.32, REPOS = 0.3, RAIDE = 27, HC = 0.5; // demi-empattement, demi-voie, roue, débattement, raideur, hauteur du centre de gravité
class Physique {
  constructor(ch) {
    this.ch = ch; this.sim = ch.sim; this.W = ch.W; this.c = ch.c; const m = this.c.m; this.w = new RAP.World({ x: 0, y: -9.81, z: 0 }); this.ilots = new Map(); this.sol = new Map(); this.kv = new Map(); this.neuf = 1; this.lx = this.lz = 1e9; this.lt = 0;
    const b = this.b = this.w.createRigidBody(RAP.RigidBodyDesc.dynamic().setTranslation(0, 5, 0).setCanSleep(false).setCcdEnabled(true).setLinearDamping(0).setAngularDamping(0.4).setAdditionalMassProperties(m, { x: 0, y: -0.06, z: 0 }, { x: m * 0.42, y: m * 1.5, z: m * 1.35 }, { x: 0, y: 0, z: 0, w: 1 }));
    this.k = this.w.createCollider(RAP.ColliderDesc.roundCuboid(1.92, 0.24, 0.74, 0.12).setTranslation(0, 0.32, 0).setDensity(0).setFriction(0.15).setRestitution(0.12).setCollisionGroups(grp(G_CAR, G_MUR)), b);
    const v = this.v = this.w.createVehicleController(b); v.indexUpAxis = 1; v.setIndexForwardAxis = 0; for (const [x, z] of [[1, -1], [1, 1], [-1, -1], [-1, 1]]) v.addWheel({ x: x * EMP, y: RAYON + REPOS - HC - 9.81 / (4 * RAIDE), z: z * VOIE }, { x: 0, y: -1, z: 0 }, { x: 0, y: 0, z: 1 }, REPOS, RAYON);
    for (let i = 0; i < 4; i++) { v.setWheelSuspensionStiffness(i, RAIDE); v.setWheelSuspensionCompression(i, 4.2); v.setWheelSuspensionRelaxation(i, 5.2); v.setWheelMaxSuspensionForce(i, m * 30); v.setWheelMaxSuspensionTravel(i, 0.22); v.setWheelSideFrictionStiffness(i, 1); }
  }
  libere() { try { this.v.free(); this.w.free(); } catch { /* déjà libéré */ } this.w = null; }
  // ——— le décor ———
  charge(c, k) { // un îlot : ce qui est à peu près plat porte les roues, ce qui est raide arrête la caisse
    const [i, j] = k.split('_').map(Number), CH = this.W.CHx, x0 = i * CH, z0 = j * CH, A = c.sols, P = [], M = [], W = this.W; for (let q = 0; q < A.length; q += 9) { const x = [0, 3, 6].map(d => A[q + d] / 100 + x0), y = [1, 4, 7].map(d => A[q + d] / 100), z = [2, 5, 8].map(d => A[q + d] / 100 + z0), ux = x[1] - x[0], uy = y[1] - y[0], uz = z[1] - z[0], vx = x[2] - x[0], vy = y[2] - y[0], vz = z[2] - z[0], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz); if (l < 1e-4) continue; const T = Math.abs(ny) / l > 0.5 ? P : M;
      if (T === M) { if (l < 0.5 || Math.max(...y) - Math.min(...y) < 0.45) continue; }
      for (let d = 0; d < 3; d++) T.push(x[d], y[d], z[d]); }
    const L = []; for (const [T, g] of [[P, G_SOL], [M, G_MUR]]) if (T.length) { const I = new Uint32Array(T.length / 3); for (let q = 0; q < I.length; q++) I[q] = q; L.push(this.w.createCollider(RAP.ColliderDesc.trimesh(new Float32Array(T), I).setFriction(0.3).setCollisionGroups(grp(g, G_CAR)))); } return { c, L };
  }
  ote(o) { for (const k of o.L) this.w.removeCollider(k, false); }
  maj(x, z) { // garde sous la main les îlots autour de la voiture
    const V = this.W.ilots, CH = this.W.CHx, d = k => { const [i, j] = k.split('_').map(Number); return Math.max(Math.abs((i + 0.5) * CH - x), Math.abs((j + 0.5) * CH - z)) - CH / 2; }; for (const [k, o] of this.ilots) if (V.get(k) !== o.c || d(k) > 90) { this.ote(o); this.ilots.delete(k); }
    let n = 0; for (const [k, c] of [...V].filter(([k, c]) => c.sols && !this.ilots.has(k) && d(k) < 45).sort((a, b) => d(a[0]) - d(b[0]))) { if (n++ && d(k) > 6) { this.lt = 0; break; } this.ilots.set(k, this.charge(c, k)); this.neufSol = 1; }
  }
  va(c) { // le sol dessiné est-il là, sous la voiture et tout autour ?
    if (!this.w) return false; if (Math.hypot(c.x - this.lx, c.z - this.lz) > 6 || this.sim.t > this.lt) { this.lx = c.x; this.lz = c.z; this.lt = this.sim.t + 0.5; this.maj(c.x, c.z); }
    const CH = this.W.CHx; for (const a of [-5, 5]) for (const b of [-5, 5]) if (!this.ilots.has(Math.floor((c.x + a) / CH) + '_' + Math.floor((c.z + b) / CH))) return false; return true;
  }
  murs(S, y) { // façades, murets, poteaux, arbres et voitures garées proches : des volumes fixes
    const vus = new Set(), w = this.w; for (const s of S) { if (!s.k) continue; vus.add(s.k); const o = this.sol.get(s.k); if (o && o.tr === s.tr && Math.abs(o.y - y) < 2) continue; if (o) this.ote(o); const L = [], met = (D, x, h, z, a) => { const q = w.createCollider(D.setTranslation(x, h, z).setRotation({ x: 0, y: Math.sin(-a / 2), z: 0, w: Math.cos(a / 2) }).setFriction(0.12).setRestitution(0.1).setCollisionGroups(grp(G_MUR, G_CAR))); L.push(q); };
      if (s.t === 0) { const l = dist(s.a, s.b), a = cap2(s.a, s.b), T = (s.tr || []).map(t => [t[0], t[1]]).sort((p, q) => p[0] - q[0]); let u = 0; for (const [p, q] of [...T, [l, l]]) { if (p - u > 0.15) { const m = (u + Math.min(p, l)) / 2; met(RAP.ColliderDesc.cuboid((Math.min(p, l) - u) / 2, 4, 0.06), s.a[0] + Math.cos(a) * m, y + 1.5, s.a[1] + Math.sin(a) * m, a); } u = Math.max(u, q); if (u >= l) break; } }
      else if (s.t === 1) met(RAP.ColliderDesc.cylinder(3, Math.max(0.05, s.r)), s.x, y + 1, s.z, 0); else met(RAP.ColliderDesc.cuboid(s.L, 0.8, s.l), s.x, (s.y ?? y) + 0.8, s.z, s.a);
      const e = { L, tr: s.tr, y, s }; this.sol.set(s.k, e); for (const q of L) this.kv.set(q.handle, s); }
    for (const [k, o] of this.sol) if (!vus.has(k)) { for (const q of o.L) this.kv.delete(q.handle); this.ote(o); this.sol.delete(k); }
  }
  // ——— la voiture ———
  pose(c, y) { const q = { x: 0, y: Math.sin(-c.a / 2), z: 0, w: Math.cos(c.a / 2) }, p = this.W.relief ? this.W.pente || 0 : 0, r = { x: 0, y: 0, z: Math.sin(p / 2), w: Math.cos(p / 2) }; this.b.setTranslation({ x: c.x, y: y + HC + 0.03, z: c.z }, true); this.b.setRotation({ x: q.y * r.z, y: q.y * r.w, z: q.w * r.z, w: q.w * r.w }, true); this.b.setLinvel({ x: 0, y: 0, z: 0 }, true); this.b.setAngvel({ x: 0, y: 0, z: 0 }, true); this.neuf = 0; this.y0 = y; this.dos = 0; }
  axes() { const q = this.b.rotation(), f = [1 - 2 * (q.y * q.y + q.z * q.z), 2 * (q.x * q.y + q.w * q.z), 2 * (q.x * q.z - q.w * q.y)], u = [2 * (q.x * q.y - q.w * q.z), 1 - 2 * (q.x * q.x + q.z * q.z), 2 * (q.y * q.z + q.w * q.x)]; return { f, u, r: [u[1] * -f[2] + f[1] * u[2], 0, 0], d: [f[1] * u[2] - f[2] * u[1], f[2] * u[0] - f[0] * u[2], f[0] * u[1] - f[1] * u[0]] }; } // avant, haut, côté droit
  roule(dt, M) {
    const c = this.c, b = this.b, v = this.v, W = this.W, ch = this.ch, sim = this.sim; let ref = c.y; if (ref == null) ref = W.relief ? W.solH(c.x, c.z) : 0; if (W.net && W.net.doux) { const g = W.solH(c.x, c.z); if (ref < g - 0.7 && !W.net.pres(c.x, c.z, 14).some(q => q.e.lv && q.d < q.e.hw + 2.5)) { ref = c.y = g; this.neuf = 1; } } // rien ne roule sous la terre
    if (this.neuf || this.px == null || Math.hypot(c.x - this.px, c.z - this.pz) > 1.6 || Math.abs(ref - this.y0) > 2.5) this.pose(c, ref); else { const t = b.translation(); if (Math.abs(t.x - c.x) + Math.abs(t.z - c.z) > 1e-4) b.setTranslation({ x: c.x, y: t.y, z: c.z }, true); if (Math.abs(angDiff(c.a, this.pa)) > 1e-4) this.tourne(angDiff(c.a, this.pa)); }
    this.murs(ch.fixes(c), c.y || 0); if (this.neufSol) { this.neufSol = 0; this.w.timestep = 1e-5; this.w.step(); }
    const n = Math.max(1, Math.ceil(dt / 0.0115)), h = dt / n, v0 = c.v; let im = 0, qui = null, sx = 0; { const q = VOLANT[S.set.volant] || VOLANT.normal, d = c.steerWant() - (c.st || 0); c.st = (c.st || 0) + clamp(d * Math.min(1, q.r * dt), -2.7 * dt, 2.7 * dt); }
    const mu = 1.5 * c.grip * c.A.g, d = clamp(c.delta(), -0.6, 0.6); for (let i = 0; i < 4; i++) { v.setWheelFrictionSlip(i, mu); v.setWheelSteering(i, i < 2 ? -d : 0); }
    { const l = b.linvel(), w = b.angvel(); b.setLinvel({ x: Math.cos(c.a) * c.v + c.kx, y: l.y, z: Math.sin(c.a) * c.v + c.kz }, true); if (c.wz) { b.setAngvel({ x: w.x, y: w.y - c.wz, z: w.z }, true); this.libre = Math.max(this.libre || 0, 0.35); c.wz = 0; } }
    for (let s = 0; s < n; s++) {
      const x0 = c.x, z0 = c.z, a0 = c.a, X = this.axes(), sl = Math.asin(clamp(X.f[1], -0.9, 0.9)); let k = 0; for (let i = 0; i < 4; i++) if (v.wheelIsInContact(i)) k++; c.slope = k ? sl : 0; const u0 = c.v, m = Math.max(1, Math.ceil(h / 0.004)); for (let i = 0; i < m; i++) c.auto ? c.dAuto(h / m) : c.dMan(h / m); const acc = (c.v - u0) / h + 9.81 * Math.sin(c.slope), F = c.m * acc; for (let i = 0; i < 4; i++) v.setWheelEngineForce(i, k && v.wheelIsInContact(i) ? F / k : 0);
      v.updateVehicle(h, undefined, grp(G_CAR, G_SOL)); let yaw = u0 * Math.tan(d) / (2 * EMP); const lat = Math.abs(yaw * u0), mx = 10.2 * c.grip * c.A.g; if (lat > mx) yaw *= mx / lat; c.slide = lat > mx * 1.02;
      if (this.libre > 0) this.libre -= h; if (k > 1) { const w = b.angvel(), g = this.libre > 0 ? 0.06 : 0.45, U = X.u; const wu = w.x * U[0] + w.y * U[1] + w.z * U[2], e = (-yaw - wu) * g; b.setAngvel({ x: w.x + U[0] * e, y: w.y + U[1] * e, z: w.z + U[2] * e }, true); } else if (!k) { const w = b.angvel(); b.setAngvel({ x: w.x * 0.97 + X.u[2] * -0.12, y: w.y, z: w.z * 0.97 + X.u[0] * 0.12 }, true); }
      if (k > 1) { const r = -yaw * u0 * c.m * HC * 0.95 / c.A.g * h * k / 4, t = clamp(acc, -10, 6) * c.m * HC * (acc > 0 ? c.A.cab || 1 : 1) * h * k / 4; b.applyTorqueImpulse({ x: X.f[0] * r + X.d[0] * t, y: X.f[1] * r + X.d[1] * t, z: X.f[2] * r + X.d[2] * t }, true); } // la caisse penche et plonge
      const l0 = b.linvel(); this.w.timestep = h; this.w.step(); const l1 = b.linvel(), dv = Math.hypot(l1.x - l0.x, l1.z - l0.z) - 0.02; if (dv > 0.12) { let q = null; this.w.contactPairsWith(this.k, o => { const e = this.kv.get(o.handle); if (e) q = e; else if (!q && (o.collisionGroups() >>> 16) === G_MUR) q = { n: 'mur' }; }); if (q) { sx += dv; this.libre = 0.3; if (sx > im) { im = sx; qui = q; } } }
      this.lit(); for (const e of M) { e.x += e.vx * h; e.z += e.vz * h; } if (M.length) { const v1 = c.v, xx = c.x, zz = c.z, aa = c.a, [f, q] = repousse(c, M, c.m); if (f > 0 || c.x !== xx || c.z !== zz) { const t = b.translation(), l = b.linvel(), w = b.angvel(); b.setTranslation({ x: c.x, y: t.y, z: c.z }, true); b.setLinvel({ x: Math.cos(c.a) * c.v + c.kx, y: l.y, z: Math.sin(c.a) * c.v + c.kz }, true); if (c.a !== aa) this.tourne(angDiff(c.a, aa)); b.setAngvel({ x: w.x, y: w.y - c.wz, z: w.z }, true); if (c.wz) this.libre = 0.4; c.wz = 0; void v1; if (f > im) { im = f; qui = q; } } }
      const e = ch.sec(c, x0, z0, a0); if (e) { const l = b.linvel(); b.setTranslation({ x: c.x, y: b.translation().y, z: c.z }, true); this.tourne(angDiff(c.a, Math.atan2(X.f[2], X.f[0]) * 0 + this.la)); b.setLinvel({ x: Math.cos(c.a) * c.v, y: l.y, z: Math.sin(c.a) * c.v }, true); if (e > im) { im = e; qui = { n: 'eau' }; } }
    }
    { const t = this.air > 0.5 || this.axes().u[1] < 0.72 ? 1 : 0; if (t !== this.gs) { this.gs = t; this.k.setCollisionGroups(grp(G_CAR, t ? G_SOL | G_MUR : G_MUR)); } } // sur ses roues, seuls les murs l'arrêtent ; en vol ou couchée, le sol aussi
    // retour vers le jeu : position, assiette, ressenti
    c.acc = lerp(c.acc, (c.v - v0) / Math.max(dt, 1e-4), Math.min(1, dt * 6)); c.yaw = -b.angvel().y; c.roll = lerp(c.roll, c.yaw * c.v, Math.min(1, dt * 5)); this.assiette(dt, ref); this.px = c.x; this.pz = c.z; this.pa = c.a; return [im, qui];
  }
  tourne(da) { const q = this.b.rotation(), s = Math.sin(-da / 2), k = Math.cos(da / 2); this.b.setRotation({ x: k * q.x + s * q.z, y: k * q.y + s * q.w, z: k * q.z - s * q.x, w: k * q.w - s * q.y }, true); }
  lit() { const c = this.c, t = this.b.translation(), l = this.b.linvel(), X = this.axes(); c.x = t.x; c.z = t.z; c.a += angDiff(Math.atan2(X.f[2], X.f[0]), c.a); this.la = c.a; const C = Math.cos(c.a), D = Math.sin(c.a); c.v = l.x * C + l.z * D; if (Math.abs(c.v) < 0.004) c.v = 0; c.kx = l.x - C * c.v; c.kz = l.z - D * c.v; }
  assiette(dt, ref) {
    const c = this.c, W = this.W, v = this.v, X = this.axes(), t = this.b.translation(), H = []; let k = 0; for (let i = 0; i < 4; i++) { const p = v.wheelIsInContact(i) && v.wheelContactPoint(i); if (p) k++; H.push(p ? p.y : t.y - HC + (i < 2 ? 1 : -1) * EMP * X.f[1] + (i % 2 ? 1 : -1) * VOIE * X.d[1]); }
    const y = (H[0] + H[1] + H[2] + H[3]) / 4, p = clamp(Math.atan2((H[0] + H[1] - H[2] - H[3]) / 2, 2 * EMP), -0.5, 0.5), r = clamp(Math.atan2((H[1] + H[3] - H[0] - H[2]) / 2, 2 * VOIE), -0.4, 0.4), g = Math.min(1, dt * 16); c.y = k ? lerp(c.y ?? y, Math.max(y, t.y - HC - 0.09), Math.abs((c.y ?? y) - y) > 1 ? 1 : Math.min(1, dt * 26)) : t.y - HC - 0.05; c.sol4 = k; W.pente = lerp(W.pente || 0, p, g); c.dev = lerp(c.dev || 0, r, g); c.slope = W.pente; c.pitch = lerp(c.pitch, clamp(Math.asin(clamp(X.f[1], -1, 1)) - W.pente, -0.12, 0.12), g); c.lean = lerp(c.lean, clamp(-(Math.asin(clamp(X.d[1], -1, 1)) - c.dev), -0.12, 0.12), g); c.pv = c.lv = 0; this.y0 = c.y;
    if (this.air > 0.25 && k > 2) { Snd.boum(Math.min(3, this.air * 4)); this.sim.secousse = Math.min(0.4, this.air); } this.air = k ? 0 : (this.air || 0) + dt;
    // tombée dans un trou de la carte, ou sur le toit : elle revient au dernier endroit sûr, sur ses roues
    this.dos = X.u[1] < 0.45 ? this.dos + dt : 0; if (k === 4 && Math.abs(p) < 0.35 && this.sim.t > (this.ts || 0)) { this.ts = this.sim.t + 0.6; this.sur = this.sur2; this.sur2 = [c.x, c.z, c.a, c.y]; } if (this.air > 1.7 || this.dos > 1.3) { c.v = c.kx = c.kz = 0; const q = this.sur || this.sur2; if (q && Math.hypot(q[0] - c.x, q[1] - c.z) < 60) [c.x, c.z, c.a, c.y] = q; else c.y = W.relief ? W.Hr(c.x, c.z, ref) : 0; W.pente = 0; c.dev = 0; this.air = 0; this.pose(c, c.y); }
  }
}
