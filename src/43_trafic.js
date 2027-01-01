// ─── Simulateur 4/5 : la circulation, les piétons et les règles en ville ───
const KM = 3.6;
class Town { // P = voiture du joueur
  constructor(sim, W, o) {
    this.sim = sim; this.W = W; this.net = W.net; this.P = sim.car; this.o = o; this.t = rnd(LCYC); this.ag = []; this.route = null; this.ri = 0; this.st = { v0: 0 }; this.minV = 9; this.lookT = { g: -99, d: -99, mg: -99, md: -99 }; this.blT = { g: -99, d: -99 }; this.tm = {}; this.trip = 0; this.nodes = 0;
    const n = this.net, L = o.chemin ? o.chemin : o.route ? o.route.slice(1).map((b, i) => laneBetween(n, o.route[i], b, o.rural && o.rural.includes(i))) : null;
    this.lane = L ? L[0] : o.dep || laneBetween(n, 'S1', 'F2'); this.but = o.but; this.route = o.loop ? this.loopL() : L; this.dest = L ? L[L.length - 1] : null; this.place(this.lane, o.sx != null ? clamp(o.sx, 2, Math.max(2, this.lane.len - 4)) : Math.min(o.s0 ?? 14, this.lane.len / 2));
    if (o.loop) { this.dest = null; } const nb = [0, 6, 11, 16][o.trafic ?? 1]; if (nb && W.meteo !== 'nuit') this.pas = W.osm ? new PassantsN(W, this) : new Passants(W, n); for (let i = 0; i < nb; i++) this.spawn(i);
    W.cross.forEach(c => { c.next = rnd(2, 8); c.p = null; });
  }
  place(l, s) { const q = at(l, s), P = this.P; P.x = q.x; P.z = q.z; P.a = q.a; P.v = 0; P.wheel = 0; this.loc = { lane: l, s, d: l.len - s }; this.inNode = null; this.lane = l; this.minV = 9; }
  spawn(i, old) {
    const L = this.net.L, a = old || { kind: i % 7 === 3 ? 'velo' : i % 9 === 5 ? 'camion' : i % 11 === 8 ? 'bus' : i % 6 === 5 ? 'moto' : 'voiture' };
    for (let k = 0; k < 60; k++) { const l = pick(L), s = rnd(8, l.len - 25), q = at(l, s); if (a.kind === 'velo' && l.e.rural) continue; if (Math.hypot(q.x - this.P.x, q.z - this.P.z) < 55 || this.ag.some(b => b !== a && Math.hypot(q.x - b.x, q.z - b.z) < 16)) continue; Object.assign(a, { cur: l, s, v: 5, x: q.x, z: q.z, a: q.a, ox: 0, oz: 0, oa: 0, kx: 0, kz: 0, kw: 0, hit: 0, wait: 0, stuck: 0, go: false, halt: false, f: a.kind === 'velo' ? 0.36 : rnd(0.84, 1), len: { voiture: 4.3, moto: 2, velo: 1.8, camion: 7.8, bus: 9.2, tracteur: 6.6, ambulance: 5, livraison: 5 }[a.kind] }); this.next(a); break; }
    if (!a.cur) return; if (!old) { a.mesh = new CarMesh(this.W, pick(['#c23a3f', '#2f6db5', '#e9e9ec', '#2f343e', '#d59a2a', '#4d8a63', '#8a8f9a']), a.kind); this.ag.push(a); }
  }
  next(a) { const o = this.net.N[a.cur.b].out.filter(l => l.e !== a.cur.e && !(a.kind === 'velo' && l.e.rural) && !(a.me && a.rt)); let l = a.rt ? a.rt[a.ri + 1] : pick(o.length ? o : this.net.N[a.cur.b].out.filter(l => l.e !== a.cur.e)); if (!l) l = pick(o); a.nxt = this.net.C[a.cur.id + '>' + l.id]; a.aft = l; }
  bodies() { const B = []; const add = (x, z, a, len, v, o) => { const c = Math.cos(a), s = Math.sin(a), y = o === 'P' ? this.P.y : o.y; for (const k of len > 3 ? [-0.36, 0, 0.36] : [0]) B.push({ x: x + c * len * k, z: z + s * len * k, y, v: v, a, o }); }; this.ag.forEach(g => add(g.x, g.z, g.a, g.len, g.v, g)); if (!this.ego) add(this.P.x, this.P.z, this.P.a, 4.2, this.P.v, 'P'); if (this.amis) for (const p of this.amis.values()) if (p.m) add(p.x, p.z, p.a, 4.2, p.v, p); return B; }
  approach() { // tous ceux qui arrivent sur une intersection ou s'y trouvent
    const A = this.ag.map(g => g.cur.conn ? { g, in: g.cur, p: g.s, v: g.v } : { g, ap: g.nxt, d: g.cur.len - g.s - g.len / 2, v: g.v, go: g.go }); if (!this.ego) { if (this.inNode) { const c = this.myConn; A.push({ g: 'P', in: c || { node: this.inNode, any: 1 }, p: 5, v: this.P.v }); } else if (this.loc?.lane) A.push({ g: 'P', ap: this.guess(), d: this.loc.d - 2.1, v: this.P.v }); } return A;
  }
  guess(b = this.sim.bl) { // direction probable du joueur : itinéraire, puis clignotant, puis tout droit
    const l = this.lane; if (!l) return null; const n = this.net.N[l.b], nx = this.route && this.route[this.ri] === l ? this.route[this.ri + 1] : null; if (nx) return this.net.C[l.id + '>' + nx.id]; const cs = n.conns.filter(c => c.in === l); return cs.find(c => c.turn === (b === 'g' ? 'g' : b === 'd' ? 'd' : 't')) || cs[0];
  }
  ringThreat(n, th, A, me, lim) { if (n.R) lim = clamp(lim * RING / n.R, 22, 110); const tin = th * RAD; return A.find(o => o.g !== me && o.in && o.in.node === n && (() => { const x = o.g === 'P' ? this.P.x : o.g.x, z = o.g === 'P' ? this.P.z : o.g.z, to = mod360(Math.atan2(z - n.z, x - n.x) / RAD), d = mod360(to - th); if (d > lim && d < 345) return false; if (!o.in.any && o.in.out) { const ex = mod360(to - o.in.out.thA); if (ex < d + 12 && d < 345) return false; } else if (o.g === 'P' && this.sim.bl === 'd') return false; return true; })()); }
  canGo(a, A, B) {
    if (a.sos) return true; if (this.sos && a.cur.b === this.sos.cur.b && a.cur !== this.sos.cur) return false; const c = a.nxt, n = c.node, th = a.cur.thB; if (n.t === 'rond') { if (this.ringThreat(n, th, A, a, 78)) return false; }
    else {
      if (n.t === 'feu') { const l = light(n, th, this.t), d = a.cur.len - a.s - a.len / 2; if (l === 'r' || (l === 'o' && d > a.v * a.v / 7)) return false; }
      if (n.t === 'stop' && n.rank[th] === 0 && !a.halt) return false;
      for (const o of A) { if (o.g === a) continue; if (o.in && o.in.node === n) { if (o.in.any || (connHit(c, o.in) && o.in.in !== c.in)) return false; } else if (o.ap && o.ap.node === n && nodeYield(n, c, o.ap)) { if (n.t === 'feu' && light(n, o.ap.in.thB, this.t) !== 'v') continue; if (o.d / Math.max(o.v, 1.5) < 4.2 && !(a.wait > 7 && o.v < 0.4)) return false; } else if (o.g.go && o.ap && o.ap.node === n && connHit(c, o.ap) && o.ap.in !== c.in) return false; }
    }
    const q = at(a.aft, 5); for (const b of B) if (b.o !== a && b.v < 1 && Math.hypot(b.x - q.x, b.z - q.z) < 3.4) return false; return true;
  }
  scan(a, B, D) { // premier obstacle sur la trajectoire
    const F = B.filter(b => b.o !== a && Math.hypot(b.x - a.x, b.z - a.z) < D + 8 && (b.y == null || a.y == null || Math.abs(b.y - a.y) < 2.5 + D * 0.12)); if (!F.length) return null; let pc = a.cur, s = a.s, rest = 0; const h0 = a.len / 2;
    for (let d = h0; d < D + h0; d += 1.5) { let ss = a.s + d; if (ss <= a.cur.len) { pc = a.cur; } else { ss -= a.cur.len; pc = a.cur.conn ? a.aft : a.nxt; if (ss > pc.len && !a.cur.conn) { ss -= pc.len; pc = a.aft; } if (ss > pc.len) break; } const q = at(pc, ss); for (const b of F) if (Math.hypot(b.x - q.x, b.z - q.z) < (b.o?.kind === 'velo' ? 1.3 : 1.75)) { const back = d < h0 + 1 && ((b.x - a.x) * Math.cos(a.a) + (b.z - a.z) * Math.sin(a.a)) < 0; if (!back) return { d: d - h0 - 0.8, v: b.v * Math.max(0, Math.cos(b.a - q.a)) }; } } return null;
  }
  step(dt) {
    this.t += dt; const B = this.bodies(), A = this.approach();
    for (const a of this.ag) {
      const on = a.cur.conn, lim = (a.kind === 'velo' ? 18 : a.kind === 'tracteur' ? 26 : a.cur.v * a.f) / KM; let vt = on ? Math.min(a.cur.v / KM, 14) : lim; const q0 = at(a.cur, a.s), q1 = at(a.cur, a.s + 10), k = Math.abs(angDiff(q1.a, q0.a)) / 10; if (!on && k > 0.004) vt = Math.min(vt, Math.sqrt(2.4 / k));
      if (!on) { const d = a.cur.len - a.s - a.len / 2, vc = Math.min(a.nxt.v / KM, lim + 3); vt = Math.min(vt, Math.sqrt(vc * vc + 2 * 1.9 * Math.max(0, d))); const pr = a.nxt.node.t === 'droite' ? 26 / KM : 99; vt = Math.min(vt, Math.sqrt(pr * pr + 2 * 1.9 * Math.max(0, d)));
        if (d < 34) { if (a.v < 0.25 && d < 3.5) a.halt = true; if (!a.go || d > a.v * a.v / 6 + 1.5) { const g = this.canGo(a, A, B); if (g && !a.go && a.wait > 0) a.wait = 0; a.go = g; } if (!a.go) { vt = Math.min(vt, Math.sqrt(2 * 2.1 * Math.max(0, d - 0.5))); if (d < 1.2) vt = 0; if (a.v < 0.4) a.wait += dt; } }
        for (const c of this.W.cross) if (c.e === a.cur.e && c.p) { const s = a.cur.dir > 0 ? c.s : a.cur.e.len - c.s, dd = s * a.cur.len / a.cur.e.len - a.s - a.len / 2 - 2.6; if (dd > -0.6 && dd < 40) vt = Math.min(vt, dd < 0.5 ? 0 : Math.sqrt(2 * 2.4 * dd)); } }
      if (a.sos) vt = Math.max(vt, on ? 7 : 19); if (this.sos && a !== this.sos && Math.hypot(a.x - this.sos.x, a.z - this.sos.z) < 45 && !on) { a.want = 1.1; vt = Math.min(vt, 4); } else if (!a.sos) a.want = 0;
      if (this.flics && this.flics.length && !on && !a.sos && this.flics.some(f => f.gyro && Math.hypot(f.x - a.x, f.z - a.z) < 30)) { a.want = 1.1; vt = Math.min(vt, 3); } if (a.hit > 0) { a.hit -= dt; vt = 0; }
      const o = a.sos ? null : this.scan(a, B, a.v * 1.5 + a.v * a.v / 6 + 5); if (o) { vt = Math.min(vt, Math.max(0, o.v + (o.d - 2 - a.v * 1.1) * 0.7)); if (o.d < 0.7) vt = 0; }
      a.br = vt < a.v - 0.5 || (a.v < 0.3 && !a.me); a.v = Math.max(0, a.v + clamp((vt - a.v) * 2.4, -7.5, 1.7) * dt); a.s += a.v * dt; a.stuck = a.v < 0.15 ? a.stuck + dt : 0;
      if (a.s > a.cur.len) { a.s -= a.cur.len; if (a.cur.conn) { a.cur = a.aft; if (a.rt) a.ri++; a.go = a.halt = false; a.wait = 0; this.next(a); } else a.cur = a.nxt; }
      const q = at(a.cur, a.s); a.off = lerp(a.off || 0, a.want || 0, Math.min(1, dt * 1.6)); if (a.ox || a.oz || a.oa || a.kx || a.kz || a.kw) deporte(a, dt); a.x = q.x - Math.sin(q.a) * a.off + (a.ox || 0); a.z = q.z + Math.cos(q.a) * a.off + (a.oz || 0); a.a = lerpA(a.a, q.a + (a.oa || 0), Math.min(1, dt * 14));
      a.bl = !a.cur.conn ? a.cur.len - a.s >= 38 ? '' : (a.nxt.node.t === 'rond' ? (a.nxt.turn === 'd' ? 'd' : a.nxt.turn === 'g' ? 'g' : '') : a.nxt.turn === 't' ? '' : a.nxt.turn) : (a.cur.node.t === 'rond' ? (a.s > a.cur.len - 17 ? 'd' : a.cur.turn === 'g' ? 'g' : '') : a.cur.turn === 't' ? '' : a.cur.turn);
      if (a.stuck > 26 && !a.me && !a.ev && Math.hypot(a.x - this.P.x, a.z - this.P.z) > 45) this.spawn(0, a);
    }
    this.peds(dt);
  }
  peds(dt) {
    for (const c of this.W.cross) {
      const dP = Math.hypot(c.x - this.P.x, c.z - this.P.z); if (!c.p) { c.next -= dt; if (c.next < 0 && dP > 24 && dP < 130) { c.p = { u: -(c.hw + 0.9), d: Math.random() < 0.5 ? 1 : -1, st: 'w', t: 0, ph: 0 }; if (!c.m) c.m = new PedMesh(this.W, pick(['#d8a13a', '#b1405c', '#3a6ea8', '#5a8f5c']), c.e.ecole && Math.random() < 0.7); c.m.o.visible = true; } continue; }
      const p = c.p; p.t += dt; if (p.st === 'w' && p.t > 1) { const veh = [...this.ag, ...(this.ego ? [] : [this.P])]; const danger = veh.some(v => { const d = (c.x - v.x) * Math.cos(v.a) + (c.z - v.z) * Math.sin(v.a), l = Math.abs(-(c.x - v.x) * Math.sin(v.a) + (c.z - v.z) * Math.cos(v.a)); return l < 5 && d > -3 && v.v > 1.6 && d < v.v * 2.6 + 2; }); if (!danger) p.st = 'x'; }
      if (p.st === 'x') { p.u += 1.3 * dt; p.ph += dt * 8; if (p.u > c.hw + 1.4) { c.p = null; c.next = rnd(9, 22); c.m.o.visible = false; continue; } }
      const r = [-Math.sin(c.a), Math.cos(c.a)], w = p.u * p.d; p.x = c.x + r[0] * w; p.z = c.z + r[1] * w; p.w = w; if (c.y != null) c.m.y0 = c.y; c.m.set(p.x, p.z, Math.atan2(r[1] * p.d, r[0] * p.d), p.ph);
    }
  }
  draw(t) { const H = this.W.H; this.ag.forEach(a => a.mesh.set(a.x, a.z, a.a, a.warn ? 'x' : a.bl, a.br, t, H)); if (this.pas) this.pas.step(this.sim.fdt || 0, this.P); this.W.lights.forEach(l => { const s = light(l.n, l.th, this.t); for (const k of ['r', 'o', 'v']) l[k].material.color.set(s === k ? { r: '#ff2d20', o: '#ffb01a', v: '#2dff78' }[k] : { r: '#3d1210', o: '#3d2a10', v: '#0f3a1f' }[k]); }); }
  limit() { return this.lane ? this.lane.v : 50; }
  // Point visé sur la trajectoire idéale (aide au volant)
  aim(Ld) {
    const P = this.P; let pc, s; const nxC = this.guess(); if (this.inNode && this.myConn) { pc = this.myConn; let b = 0, bd = 1e9; for (let i = 0; i < pc.P.length; i++) { const d = Math.hypot(pc.P[i][0] - P.x, pc.P[i][1] - P.z); if (d < bd) { bd = d; b = pc.S[i]; } } s = b + Ld; if (s > pc.len) { const l = pc.out; s -= pc.len; pc = l; } } else { pc = this.lane; s = this.loc.s + Ld; if (s > pc.len && nxC) { s -= pc.len; pc = nxC; if (s > pc.len) { s -= pc.len; pc = nxC.out; } } } const q = at(pc, s); return [q.x, q.z];
  }
  gps() {
    const c = this.inNode ? null : this.guess(''); if (!this.route) return null; if (this.ri >= this.route.length - 1) return this.route ? { i: 't', t: 'Tu arrives : arrête-toi à droite dans la rue', d: this.loc.d } : null; if (!c) return { i: 't', t: 'Continue', d: 0 }; const n = c.node, d = this.loc.d, on = c.out.e.name; if (d > 320) return { i: 't', t: 'Suis la route', d };
    if (n.t === 'rond') { const k = this.exitNo(c); return { i: 'r', t: `Au giratoire, ${k === 1 ? '1re' : k + 'e'} sortie, ${on}`, d }; } return { i: c.turn, t: c.turn === 't' ? 'Continue tout droit' : `Tourne à ${c.turn === 'd' ? 'droite' : 'gauche'}, ${on}`, d };
  }
  exitNo(c) { return c.node.arms.filter(a => c.node.out.some(o => o.thA === a.th)).map(a => mod360(c.in.thB - a.th) || 360).sort((a, b) => a - b).indexOf(mod360(c.in.thB - c.out.thA) || 360) + 1; }
  // ——— Les règles, vérifiées en continu ———
  rules(dt) {
    const P = this.P, M = this.sim.coach, t = this.sim.t, k = P.v * KM, L = locate(this.net, P.x, P.z); this.trip += Math.abs(P.v) * dt; if (this.sim.bl) this.blT[this.sim.bl] = t; if (this.sim.gaze < -0.7) this.lookT.g = t; if (this.sim.gaze > 0.7) this.lookT.d = t;
    this.ecart = L.node ? null : L.d - (L.e.hw || LW) - (L.e.pk && !L.e.bo ? 2.3 : 0);
    if (L.node) { if (this.inNode !== L.node) { this.enter(L.node); } this.inNode = L.node; this.nT = (this.nT || 0) + dt; }
    else {
      const dir = Math.cos(P.a - L.a) >= 0 ? 1 : -1, lane = dir > 0 ? L.e.f : (L.e.r || L.e.f), s = dir > 0 ? L.s : L.e.len - L.s, lat = L.lat * dir; if (this.inNode) { this.exit(this.inNode, lane); this.inNode = null; this.nT = 0; } this.lane = lane; const ls = clamp(s / L.e.len * lane.len, 0, lane.len); this.loc = { lane, s: ls, d: lane.len - ls, lat: lat - (lane.lo ?? LW / 2) }; const hw = (L.e.hw || LW) + (L.e.pk ? 2.3 : 0);
      if (this.loc.d < 6.6) this.minV = Math.min(this.minV, Math.abs(P.v)); else this.minV = 99;
      if (L.e.one && dir < 0 && k > 3) M.err('interdit', 'E', 'Sens interdit !', 'Tu roules à contresens dans une rue à sens unique. Arrête-toi et recule prudemment.');
      const dep = this.ag.some(a => (a.v < 9 || a.ev) && Math.abs((a.x - P.x) * Math.cos(P.a) + (a.z - P.z) * Math.sin(P.a)) < 24 && Math.hypot(a.x - P.x, a.z - P.z) < 26); this.timer('gauche', lat < -0.35 && k > 8 && !L.e.one && !dep, dt, 1.1, () => M.err('gauche', this.tm.gauche2 ? 'E' : 'g', 'Tu roules à gauche', 'Reviens dans ta voie. Regarde loin, au milieu de ta voie de droite.')); this.tm.gauche2 = lat < -1 && k > 25;
      if (L.d > hw + 0.35 && !L.e.rural && !(L.e.hw0 && [L.e.a, L.e.b].some(k => this.net.N[k].t === 'fin' && Math.hypot(this.net.N[k].x - P.x, this.net.N[k].z - P.z) < 18))) M.err('trottoir', 'g', 'Tu montes sur le trottoir', 'Écarte-toi un peu du bord : regarde le milieu de ta voie, pas le trottoir.');
      if (!this.o.free && L.d > hw + (L.e.rural ? 6.5 : 3.2)) return this.sim.crash('Sortie de route', 'Ralentis avant de tourner et regarde l\'endroit où tu veux aller.', 1);
      for (const c of this.W.cross) if (c.e === L.e) { const cs = dir > 0 ? c.s : L.e.len - c.s, dd = cs - s; if (c.last != null && c.last > 0.5 && dd <= 0.5 && Math.abs(c.last - dd) < 4) { if (c.p) { const w = c.p.w * dir, mine = lat; if (c.p.st === 'x' && (Math.abs(w - mine) < 3.2 || (w - mine) * c.p.d * dir < 0 && Math.abs(w - mine) < 5.2)) M.err('pieton', 'E', 'Piéton pas respecté', 'Il traversait. On s\'arrête dès qu\'un piéton est engagé ou veut traverser : 6 points en jeu.'); else if (c.p.st === 'w' && c.p.t > 2.2 && k > 9) M.err('pieton', 'g', 'Un piéton attendait', 'Il montrait clairement qu\'il voulait traverser : ralentis et laisse-le passer.'); else if (k < 25) M.ok('Piéton respecté, parfait.'); } } c.last = dd; } else c.last = null;
      if (this.route && this.ri >= this.route.length - 1 && lane === this.dest && ls > Math.min(lane.len * 0.42, 60) && this.o.end !== false) { this.sim.arrive(); }
    }
    const lim = this.limit() * 1; const over = k - lim; this.timer('v1', over > 5 && over <= 12, dt, 2, () => M.err('vitesse', 'l', `Trop vite : ${Math.round(k)} au lieu de ${lim}`, 'Lâche l\'accélérateur, la voiture ralentit toute seule.')); this.timer('v2', over > 12 && over <= 28, dt, 1.2, () => M.err('vitesse', 'g', `Beaucoup trop vite : ${Math.round(k)} au lieu de ${lim}`, 'Freine doucement et regarde la limite affichée.')); this.timer('v3', over > 28, dt, 0.8, () => M.err('vitesse', 'E', `Excès de vitesse : ${Math.round(k)} au lieu de ${lim}`, 'À cette allure, la distance d\'arrêt explose.'));
    // écart avec le véhicule devant
    let lead = null; for (const a of this.ag) { const dx = a.x - P.x, dz = a.z - P.z, f = dx * Math.cos(P.a) + dz * Math.sin(P.a), l = Math.abs(-dx * Math.sin(P.a) + dz * Math.cos(P.a)); if (f > 0 && f < 45 && l < 1.9 && !(a.y != null && P.y != null && Math.abs(a.y - P.y) > 5) && Math.cos(a.a - P.a) > 0.6 && (!lead || f < lead)) lead = f - a.len / 2 - 2.1; } this.lead = lead; this.timer('dist', lead != null && k > 22 && lead < P.v * 0.9, dt, 1.4, () => M.err('distance', 'g', 'Trop près de la voiture devant', 'Lève le pied et compte « un crocodile, deux crocodiles » entre elle et toi.'));
    this.timer('lent', !this.o.free && k < lim * 0.5 && k > 4 && !this.inNode && this.loc.d > 60 && lead == null && !this.W.cross.some(c => c.p && Math.hypot(c.x - P.x, c.z - P.z) < 45), dt, 11, () => M.tip('La voie est libre : tu peux accélérer un peu, tranquillement.'));
    // chocs : en conduite libre, la physique des chocs s'en occupe
    if (this.o.free) return; const pc = [[2, 0], [0, 0], [-2, 0]].map(([u]) => [P.x + Math.cos(P.a) * u * 0.85, P.z + Math.sin(P.a) * u * 0.85]); for (const b of this.bodies()) if (b.o !== 'P') for (const c of pc) if (Math.hypot(b.x - c[0], b.z - c[1]) < (b.o.len < 3 ? 1.35 : 1.72)) { if (Math.abs(P.v) < 0.4 && b.v > 0) { b.o.v = 0; continue; } return this.sim.crash('Contact avec un véhicule', 'Garde plus d\'espace et ralentis plus tôt. En vraie leçon, le moniteur aurait freiné avant.'); }
    for (const c of this.W.cross) if (c.p) for (const q of pc) if (Math.hypot(c.p.x - q[0], c.p.z - q[1]) < 1.15 && Math.abs(P.v) > 0.5) return this.sim.crash('Piéton touché', 'Au passage piéton, ton pied doit déjà être devant le frein.'); for (const p of this.W.parked) if (pc.some(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1.7)) return this.sim.crash('Voiture garée touchée', 'Laisse un mètre d\'espace le long des voitures garées.'); for (const o of this.W.obst) if (Math.abs(o[0] - P.x) < 3 && Math.abs(o[1] - P.z) < 3 && pc.some(q => Math.hypot(o[0] - q[0], o[1] - q[1]) < 0.85 + o[2])) return this.sim.crash('Obstacle touché', 'La voiture va où tu regardes : vise l\'espace libre, pas l\'obstacle.'); if (this.inNode?.t === 'rond' && Math.hypot(P.x - this.inNode.x, P.z - this.inNode.z) < (this.inNode.R ? (this.inNode.R < 8 ? 0 : this.inNode.R - 4) : 7.6)) return this.sim.crash('Tu montes sur l\'îlot', 'Ralentis en 2e et garde l\'anneau : regarde ta sortie.');
  }
  loopL() { const o = this.o, L = []; for (let k = 0; k < 6; k++) o.route.slice(1).forEach((b, i) => { const l = laneBetween(this.net, o.route[i], b, o.rural && o.rural.includes(i)); if (l) L.push(l); }); return L; }
  timer(k, c, dt, lim, f) { this.tm[k] = c ? (this.tm[k] || 0) + dt : 0; if (this.tm[k] > lim) { this.tm[k] = 0; f(); } }
  looked(d, s = 7) { return this.sim.t - this.lookT[d] < s; }
  enter(n) {
    const l = this.lane, M = this.sim.coach, P = this.P, t = this.sim.t; if (!l || l.b !== n.id) { this.myConn = null; return; } const c = this.myConn = this.guess(), th = l.thB, k = P.v * KM, e0 = M.n; this.nodes++; this.nodeIn = { n, l, t, e: e0, stop: n.t === 'stop' && n.rank[th] === 0 }; if (!c) return;
    if (n.t === 'feu') { const q = light(n, th, this.t); if (q === 'r') M.err('feu', 'E', 'Feu rouge grillé', 'Au rouge, arrêt à la ligne. Dès l\'orange, prépare-toi à t\'arrêter.'); else if (q === 'o' && k < 45 && light(n, th, this.t - 1.3) === 'o') M.err('feu', 'l', 'Passage à l\'orange', 'Tu avais le temps de t\'arrêter : l\'orange impose l\'arrêt.'); }
    if (this.nodeIn.stop && this.minV > 0.35) M.err('stop', 'E', 'Stop non marqué', 'Les roues doivent être immobiles à la ligne, même si la route est vide.');
    const A = this.approach().filter(o => o.g !== 'P'); let bad = null; if (n.t === 'rond') { const o = this.ringThreat(n, th, A, 'P', 44); if (o && o.v > 1.5) bad = 'Un véhicule arrivait de ta gauche sur l\'anneau : il est prioritaire.'; } else for (const o of A) { if (o.ap && o.ap.node === n && nodeYield(n, c, o.ap) && o.v > 2 && o.d / o.v < 2 && !(n.t === 'feu' && light(n, o.ap.in.thB, this.t) !== 'v')) { bad = n.rank[th] < n.rank[o.ap.in.thB] ? 'Sa route était prioritaire sur la tienne.' : n.t === 'droite' ? 'Il arrivait de ta droite.' : 'Tu tournais à gauche et il arrivait en face.'; } }
    if (bad) M.err('priorite', 'E', 'Priorité refusée', bad + ' Ralentis plus tôt pour avoir le temps de regarder.');
    const need = n.t === 'rond' ? (c.turn === 'd' ? 'd' : '') : c.turn === 't' ? '' : c.turn; if (need && t - this.blT[need] > 4) M.err('cligno', 'l', 'Clignotant oublié', `Il fallait le clignotant ${need === 'd' ? 'droit' : 'gauche'} environ 30 mètres avant l'intersection.`);
    if (this.sim.strict !== false) { const want = n.t === 'rond' ? ['g'] : n.t === 'droite' ? ['d'] : n.rank[th] === 0 ? ['g', 'd'] : c.turn !== 't' ? [c.turn] : []; const miss = want.filter(w => !this.looked(w)); if (miss.length) M.err('regard', 'l', `Regarde à ${miss[0] === 'g' ? 'gauche' : 'droite'} avant d'entrer`, 'Appuie sur les boutons de regard à l\'approche de l\'intersection.'); }
    if (n.t === 'droite' && k > 38) M.err('allure', 'l', 'Intersection abordée trop vite', 'Priorité à droite : arrive à 30 maximum, prêt à t\'arrêter.');
  }
  exit(n, lane) {
    const M = this.sim.coach, t = this.sim.t, I = this.nodeIn; if (this.route && this.route[this.ri]?.b === n.id) { if (this.route[this.ri + 1] === lane) { this.ri++; } else if (this.o.loop) { const k = this.route.findIndex((r, i) => i > this.ri && r === lane); if (k > 0) this.ri = k; else { const p = planRoute(this.net, lane, this.o.route[0]); this.route = [...p, ...this.loopL()]; this.ri = 0; } M.tip('Pas grave, on rejoint la balade par une autre rue.'); } else { this.route = planRoute(this.net, lane, this.dest.a); const e = laneBetween(this.net, this.dest.a, this.dest.b, this.dest.e.rural); if (this.route[this.route.length - 1] !== e && this.route[this.route.length - 1].e !== e.e) this.route.push(e); this.ri = 0; M.tip('Pas grave, l\'itinéraire est recalculé. Se tromper de route n\'est pas une faute.'); } }
    if (I && n.t === 'rond' && this.inNode === n && t - this.blT.d > 2.2) M.err('cligno', 'l', 'Clignotant droit pour sortir', 'Mets-le juste après avoir passé la sortie d\'avant.'); if (I && M.n === I.e && (this.nT || 0) > 0.5) M.ok(n.t === 'rond' ? 'Giratoire bien passé.' : I.stop ? 'Stop bien marqué.' : n.t === 'feu' ? 'Feu bien géré.' : n.t === 'droite' ? 'Bien, intersection maîtrisée.' : 'Priorité bien gérée.'); if (['g', 'd'].includes(this.sim.bl)) this.sim.setBl(''); this.nodeIn = null; this.myConn = null;
  }
  reset() { const l = this.lane || this.net.L[0]; let s = clamp((this.loc?.s ?? 10) - 9, 4, l.len - 14); this.place(l, s); this.ag.forEach(a => { if (Math.hypot(a.x - this.P.x, a.z - this.P.z) < 22) this.spawn(0, a); }); }
}
const lerpA = (a, b, t) => a + angDiff(b, a) * t;
