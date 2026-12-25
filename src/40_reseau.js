// ─── Simulateur 1/5 : le réseau routier de Valbourg (sans affichage, testable seul) ───
// t : rond = giratoire · feu · stop · cedez · droite = priorité à droite
const NET_N = { G1: { x: 0, z: 0, t: 'rond' }, F1: { x: 170, z: 0, t: 'feu' }, S1: { x: 0, z: 150, t: 'stop' }, F2: { x: 170, z: 150, t: 'feu' }, C1: { x: 340, z: 150, t: 'cedez' }, D1: { x: 0, z: 300, t: 'droite' }, D2: { x: 170, z: 300, t: 'droite' }, G2: { x: 340, z: 300, t: 'rond' }, D4: { x: 170, z: 440, t: 'droite' } };
const NET_E = [
  ['G1', 'F1', 50, 'avenue de la Gare'], ['F1', 'C1', 50, 'boulevard du Nord', { via: [[340, 0]], R: 34, cw: [0.3] }], ['G1', 'S1', 50, 'rue des Lilas', { pk: 1 }], ['F1', 'F2', 50, 'rue du Marché', { cw: [0.5] }],
  ['S1', 'F2', 50, 'rue Pasteur'], ['F2', 'C1', 50, 'rue du Pont'], ['S1', 'D1', 30, 'rue de l\'Église'], ['F2', 'D2', 50, 'rue Victor-Hugo'], ['C1', 'G2', 50, 'avenue des Écoles', { cw: [0.5], ecole: 1 }],
  ['D1', 'D2', 30, 'rue du Moulin', { pk: 1, cw: [0.6] }], ['D2', 'G2', 50, 'rue du Stade'], ['D1', 'D4', 30, 'rue du Lavoir', { via: [[0, 440]], R: 26 }], ['D2', 'D4', 30, 'rue Étroite', { one: 1 }],
  ['G2', 'D4', 30, 'rue du Parc', { via: [[340, 440]], R: 26 }],
  ['G1', 'G2', 80, 'route de campagne', { via: [[-130, 0], [-190, -90], [-120, -210], [70, -250], [270, -215], [450, -150], [520, 10], [500, 300]], R: 75, rural: 1 }],
  ['S1', 'D4', 80, 'route du lac', { via: [[-110, 150], [-250, 185], [-330, 300], [-325, 440], [-240, 540], [-90, 600], [80, 590], [170, 540]], R: 80, rural: 1 }]
];
// Relief : la ville est plate, la campagne ondule. Une seule formule sert au dessin et à la physique.
const LAC = { x: -165, z: 372, r: 104 }, sm01 = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
function relief(x, z) {
  const d = Math.hypot(Math.max(-28 - x, 0, x - 372), Math.max(-28 - z, 0, z - 470)), m = sm01((d - 22) / 100); if (!m) return 0;
  const h = 5.2 * Math.sin(x * 0.0165 + 1) * Math.cos(z * 0.0145) + 3.2 * Math.sin((x + z) * 0.0105 + 2) + 2.2, l = 1 - sm01((Math.hypot(x - LAC.x, z - LAC.z) - LAC.r + 10) / 60); return lerp(h * m, -2.6, l * m);
}
const LW = 3.5; // largeur d'une voie
function fillet(P, R) { // arrondit les coins d'une ligne brisée
  const o = [P[0]]; for (let i = 1; i < P.length - 1; i++) { const a = P[i - 1], b = P[i], c = P[i + 1], l1 = Math.hypot(a[0] - b[0], a[1] - b[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]), d = Math.min(R, l1 * 0.48, l2 * 0.48), p = [b[0] + (a[0] - b[0]) / l1 * d, b[1] + (a[1] - b[1]) / l1 * d], q = [b[0] + (c[0] - b[0]) / l2 * d, b[1] + (c[1] - b[1]) / l2 * d]; for (let k = 0; k <= 12; k++) { const t = k / 12, u = 1 - t; o.push([u * u * p[0] + 2 * u * t * b[0] + t * t * q[0], u * u * p[1] + 2 * u * t * b[1] + t * t * q[1]]); } } o.push(P[P.length - 1]); return o;
}
const cum = P => { const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return S; };
function at(pc, s) { // point et cap à l'abscisse s d'un morceau {P,S,len}
  const { P, S: C } = pc; s = clamp(s, 0, pc.len); let lo = 0, hi = C.length - 2; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (C[m] <= s) lo = m; else hi = m - 1; } const t = (s - C[lo]) / ((C[lo + 1] - C[lo]) || 1), a = P[lo], b = P[lo + 1]; return { x: lerp(a[0], b[0], t), z: lerp(a[1], b[1], t), a: Math.atan2(b[1] - a[1], b[0] - a[0]) };
}
const piece = (P, o = {}) => { const C = cum(P); return Object.assign(o, { P, S: C, len: C[C.length - 1] }); };
function resample(P, d) { const p = piece(P), n = Math.max(1, Math.round(p.len / d)), o = []; for (let i = 0; i <= n; i++) { const q = at(p, p.len * i / n); o.push([q.x, q.z]); } return o; }
function offsetLine(P, d) { return P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - (b[1] - a[1]) / l * d, p[1] + (b[0] - a[0]) / l * d]; }); }
const angDiff = (a, b) => { let d = (a - b) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return d; };
const RING = 11.6;
function buildNet() {
  const N = {}, E = [], L = []; for (const k in NET_N) N[k] = { id: k, ...NET_N[k], r: NET_N[k].t === 'rond' ? 21 : 10, arms: [], in: [], out: [] };
  NET_E.forEach(([a, b, v, name, o = {}], i) => {
    const A = N[a], B = N[b], full = piece(resample(fillet([[A.x, A.z], ...(o.via || []), [B.x, B.z]], o.R || 0), 2.5)), P = []; const n = Math.round((full.len - A.r - B.r) / 2.5);
    for (let k = 0; k <= n; k++) { const q = at(full, A.r + (full.len - A.r - B.r) * k / n); P.push([q.x, q.z]); }
    const e = piece(P, { i, a, b, v, name, ...o }); E.push(e);
    const thA = mod360(Math.atan2(P[1][1] - A.z, P[1][0] - A.x) / RAD), thB = mod360(Math.atan2(P[n - 1][1] - B.z, P[n - 1][0] - B.x) / RAD);
    const mk = (Q, f, t, th0, th1, dir) => { const l = piece(offsetLine(Q, LW / 2), { id: L.length, e, a: f, b: t, v, thA: Math.round(th0 / 90) * 90 % 360, thB: Math.round(th1 / 90) * 90 % 360, dir }); L.push(l); N[f].out.push(l); N[t].in.push(l); return l; };
    e.f = mk(P, a, b, thA, thB, 1); if (!o.one) e.r = mk([...P].reverse(), b, a, thB, thA, -1);
    A.arms.push({ th: Math.round(thA / 90) * 90 % 360, e }); B.arms.push({ th: Math.round(thB / 90) * 90 % 360, e });
  });
  const C = {}; // raccordements dans les intersections
  for (const k in N) { const n = N[k]; n.arms.sort((a, b) => a.th - b.th); n.conns = []; for (const i of n.in) for (const o of n.out) { if (i.e === o.e) continue; const P = n.t === 'rond' ? ringPts(n, i.thB, o.thA) : turnPts(n.x, n.z, i.thB, o.thA, n.r, LW / 2); const turn = mod360(o.thA - i.thB); const c = piece(P, { node: n, in: i, out: o, turn: turn === 180 ? 't' : turn === 270 ? 'd' : 'g', conn: 1, v: n.t === 'rond' ? 22 : turn === 180 ? 45 : turn === 270 ? 17 : 21 }); C[i.id + '>' + o.id] = c; n.conns.push(c); } }
  // rang de priorité par bras
  const minor = { S1: [0, 180], C1: [180] };
  for (const k in N) { const n = N[k]; n.rank = {}; n.arms.forEach(a => n.rank[a.th] = (minor[k] || []).includes(a.th) ? 0 : 1); }
  const lim = L.map(l => l.v);
  return { N, E, L, C, lim };
}
function ringPts(n, ti, to) { // anneau parcouru dans le sens inverse des aiguilles d'une montre
  const P = [], A = th => [n.x + RING * Math.cos(th * RAD), n.z + RING * Math.sin(th * RAD)], tan = th => (th - 90) * RAD;
  const bez = (p0, h0, p3, h3) => { const d = Math.hypot(p3[0] - p0[0], p3[1] - p0[1]) * 0.42, p1 = [p0[0] + Math.cos(h0) * d, p0[1] + Math.sin(h0) * d], p2 = [p3[0] - Math.cos(h3) * d, p3[1] - Math.sin(h3) * d], o = []; for (let i = 0; i <= 10; i++) { const t = i / 10, u = 1 - t; o.push([0, 1].map(k => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k])); } return o; };
  const hi = (ti + 180) * RAD, ho = to * RAD, pi = [n.x + n.r * Math.cos(ti * RAD) - LW / 2 * Math.sin(hi), n.z + n.r * Math.sin(ti * RAD) + LW / 2 * Math.cos(hi)], po = [n.x + n.r * Math.cos(ho) - LW / 2 * Math.sin(ho), n.z + n.r * Math.sin(ho) + LW / 2 * Math.cos(ho)];
  const sweep = mod360(ti - to) || 360, s0 = ti - 36, s1 = ti - sweep + 36;
  P.push(...bez(pi, hi, A(s0), tan(s0))); for (let t = s0 - 6; t > s1 + 3; t -= 6) P.push(A(t)); P.push(...bez(A(s1), tan(s1), po, ho).slice(s0 - s1 < 3 ? 1 : 0)); return P;
}
const laneBetween = (net, a, b, rural) => net.L.find(l => l.a === a && l.b === b && !!l.e.rural === !!rural);
function planRoute(net, from, toNode) { // plus court chemin en temps
  const D = new Map([[from.id, 0]]), prev = {}, Q = [from]; while (Q.length) { Q.sort((a, b) => D.get(a.id) - D.get(b.id)); const l = Q.shift(); if (l.b === toNode) { const r = [l]; while (prev[r[0].id]) r.unshift(prev[r[0].id]); return r; } for (const o of net.N[l.b].out) if (o.e !== l.e) { const d = D.get(l.id) + o.len / o.v + 1; if (d < (D.get(o.id) ?? 1e9)) { D.set(o.id, d); prev[o.id] = l; if (!Q.includes(o)) Q.push(o); } } } return [from];
}
function locate(net, x, z) { if (net.trouve) return net.trouve(x, z); // position du joueur : intersection, ou route la plus proche + écart latéral (droite positif, sens a→b)
  for (const k in net.N) { const n = net.N[k]; if (Math.hypot(x - n.x, z - n.z) < n.r) return { node: n }; }
  let b = null, bd = 1e9; for (const e of net.E) for (let i = 0; i < e.P.length - 1; i++) { const p = e.P[i], q = e.P[i + 1], dx = q[0] - p[0], dz = q[1] - p[1], t = clamp(((x - p[0]) * dx + (z - p[1]) * dz) / (dx * dx + dz * dz), 0, 1), X = p[0] + dx * t, Z = p[1] + dz * t, d = (x - X) * (x - X) + (z - Z) * (z - Z); if (d < bd) { bd = d; const l = Math.sqrt(dx * dx + dz * dz); b = { e, s: e.S[i] + t * l, lat: ((x - X) * -dz + (z - Z) * dx) / l, a: Math.atan2(dz, dx) }; } } b.d = Math.sqrt(bd); return b;
}
// Un usager a (bras ta, virage) doit-il céder à b dans l'intersection n ? (même logique que l'atelier priorités)
function nodeYield(n, a, b) {
  if (a === b || a.in === b.in || n.t === 'rond') return false; if (!connHit(a, b)) return false;
  const ra = n.rank[a.in.thB], rb = n.rank[b.in.thB]; if (n.t !== 'feu' && ra !== rb) return rb > ra;
  if (n.osm) { const d = mod360((a.in.hB - b.in.hB) / RAD); if (d > 140 && d < 220) return a.turn === 'g' && b.turn !== 'g'; return n.t === 'droite' && d >= 40 && d <= 140; }
  const d = mod360(a.in.thB - b.in.thB); if (d === 180) return a.turn === 'g' && b.turn !== 'g'; return n.t === 'droite' && d === 90;
}
const hitCache = new Map();
function connHit(a, b) { if (a.node.osm) { const m = a.hm || (a.hm = new Map()); if (m.has(b)) return m.get(b); let h = a.out === b.out; if (!h) for (const p of a.P) { for (const q of b.P) if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 2.2) { h = true; break; } if (h) break; } m.set(b, h); return h; } const k = a.in.id * 1e6 + a.out.id * 1e4 + b.in.id * 100 + b.out.id; if (hitCache.has(k)) return hitCache.get(k); let h = a.out === b.out; if (!h) for (const p of a.P) for (const q of b.P) if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 2.2) { h = true; break; } hitCache.set(k, h); return h; }
const LIGHT = { v: 13, o: 3, r: 1.6 }, LCYC = 2 * (LIGHT.v + LIGHT.o + LIGHT.r);
function light(n, th, t) { const ph = (t + n.x * 0.05 + ((n.grp ? n.grp[th] === 0 : th % 180 === 0) ? 0 : LCYC / 2)) % LCYC; return ph < LIGHT.v ? 'v' : ph < LIGHT.v + LIGHT.o ? 'o' : 'r'; }
