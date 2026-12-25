// ─── Moteur « Qui passe en premier ? » : la réponse est calculée à partir des règles, jamais écrite à la main ───
const RAD = Math.PI / 180, mod360 = a => ((a % 360) + 360) % 360;
// Chemin d'un véhicule qui traverse une intersection. th = angle du bras (0 est, 90 sud, 180 ouest, 270 nord)
function turnPts(cx, cz, thIn, thOut, r, off, rOut = r, offOut = off) {
  const a = (thIn + 180) * RAD, b = thOut * RAD;
  const p0 = [cx + r * Math.cos(thIn * RAD) - off * Math.sin(a), cz + r * Math.sin(thIn * RAD) + off * Math.cos(a)];
  const p3 = [cx + rOut * Math.cos(b) - offOut * Math.sin(b), cz + rOut * Math.sin(b) + offOut * Math.cos(b)];
  const det = Math.cos(a) * Math.sin(b) - Math.sin(a) * Math.cos(b); let c;
  if (Math.abs(det) < 0.05) c = [(p0[0] + p3[0]) / 2, (p0[1] + p3[1]) / 2];
  else { const dx = p3[0] - p0[0], dz = p3[1] - p0[1], t = (dx * Math.sin(b) - dz * Math.cos(b)) / det; c = [p0[0] + t * Math.cos(a), p0[1] + t * Math.sin(a)]; }
  const n = 16, out = [];
  for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; out.push([u * u * p0[0] + 2 * u * t * c[0] + t * t * p3[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p3[1]]); }
  return out;
}
const VEH = { voiture: { w: 2, l: 4.4 }, moto: { w: 1, l: 2.2 }, velo: { w: 0.8, l: 1.9 }, camion: { w: 2.5, l: 7 }, bus: { w: 2.5, l: 8 }, tram: { w: 2.5, l: 11 }, pompiers: { w: 2.4, l: 6.4 } };
const COLS = [['rouge', '#d8343c'], ['bleue', '#2d6fd6'], ['verte', '#2f9e55'], ['jaune', '#f3bd1f'], ['blanche', '#f4f5f7'], ['noire', '#30343d']];
function vehTop(k, col, cl) { // vue de dessus, avant vers +x
  const { w, l } = VEH[k], x = -l / 2, y = -w / 2, B = (sx, sy) => `<circle cx="${sx}" cy="${sy}" r=".46" fill="#ffb300" stroke="#7a4a00" stroke-width=".08"><animate attributeName="opacity" values="1;.1;1" dur=".9s" repeatCount="indefinite"/></circle>`;
  const bl = cl ? B(l / 2 - 0.4, cl === 'd' ? w / 2 : -w / 2) + B(-l / 2 + 0.4, cl === 'd' ? w / 2 : -w / 2) : '';
  if (k === 'velo' || k === 'moto') return `<rect x="${x}" y="-.16" width="${l}" height=".32" rx=".16" fill="#22252c"/><path d="M${l * 0.22} ${-w / 2}v${w}" stroke="#22252c" stroke-width=".2"/><ellipse cx="-.1" cy="0" rx=".42" ry="${w * 0.42}" fill="${col}"/><circle cx=".05" cy="0" r=".32" fill="${k === 'moto' ? '#111' : '#f2f2f2'}"/>${bl}`;
  const S_ = `<rect x="${x + 0.15}" y="${y + 0.2}" width="${l}" height="${w}" rx=".5" fill="#0004"/>`;
  if (k === 'camion' || k === 'bus' || k === 'tram' || k === 'pompiers') return `${S_}<rect x="${x}" y="${y}" width="${l}" height="${w}" rx=".35" fill="${col}" stroke="#0006" stroke-width=".1"/><rect x="${l / 2 - 1.1}" y="${y + 0.2}" width=".7" height="${w - 0.4}" rx=".2" fill="#22303f"/><rect x="${x + 0.4}" y="${y + 0.35}" width="${l - 2}" height="${w - 0.7}" rx=".2" fill="#ffffff38"/>${k === 'pompiers' ? `<rect x="${l / 2 - 2}" y="${y + 0.3}" width=".5" height="${w - 0.6}" fill="#3aa0ff"><animate attributeName="fill" values="#3aa0ff;#fff;#3aa0ff" dur=".5s" repeatCount="indefinite"/></rect>` : ''}${bl}`;
  return `${S_}<rect x="${x}" y="${y}" width="${l}" height="${w}" rx=".62" fill="${col}" stroke="#0007" stroke-width=".1"/><path d="M${l * 0.13} ${y + 0.22}h.5c.35.5.35 ${w - 0.95} 0 ${w - 0.44}h-.5zM${x + 0.75} ${y + 0.3}h.42v${w - 0.6}h-.42z" fill="#1f2c3a"/><rect x="${x + 1.3}" y="${y + 0.26}" width="1.45" height="${w - 0.52}" rx=".25" fill="#ffffff30"/><path d="M${l / 2 - 0.2} ${y + 0.15}v.4M${l / 2 - 0.2} ${-y - 0.55}v.4" stroke="#fff6cf" stroke-width=".22"/>${bl}`;
}
const TURN = { t: 180, d: -90, g: 90 }, TURN_N = { t: 'va tout droit', d: 'tourne à droite', g: 'tourne à gauche' };
const armOut = v => mod360(v.th + TURN[v.tu]);
const pth = v => v.p || (v.p = turnPts(0, 0, v.th, armOut(v), 9, 1.75));
function conflict(a, b) { if (a.th === b.th) return false; const A = pth(a), B = pth(b); for (const p of A) for (const q of B) if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 2.1) return true; return armOut(a) === armOut(b); }
// a doit-il laisser passer b ? renvoie la règle qui s'applique, ou ''
function mustYield(a, b, sc) {
  if (!conflict(a, b)) return '';
  if (b.k === 'tram' && a.k !== 'tram') return 'tram'; if (a.k === 'tram' && b.k !== 'tram') return '';
  if (b.k === 'pompiers' && a.k !== 'pompiers') return 'secours'; if (a.k === 'pompiers' && b.k !== 'pompiers') return '';
  const ra = sc.rank[a.th] || 0, rb = sc.rank[b.th] || 0; if (rb > ra) return 'signe'; if (ra > rb) return '';
  const d = mod360(a.th - b.th); if (d === 180) return a.tu === 'g' && b.tu !== 'g' ? 'gauche' : '';
  return d === 90 && sc.t !== 'feu' ? 'droite' : '';
}
function solve(sc) { // vagues successives de véhicules qui peuvent passer ensemble
  let R = [...sc.v]; const W = []; while (R.length) { const w = R.filter(a => !R.some(b => b !== a && mustYield(a, b, sc))); if (!w.length) return null; W.push(w); R = R.filter(x => !w.includes(x)); } return W;
}
const cap = t => t[0].toUpperCase() + t.slice(1), per = v => v.me ? 1 : v.k === 'pompiers' ? 3 : 0, pron = v => v.me ? 'tu' : v.k === 'pompiers' ? 'ils' : v.k === 'voiture' || v.k === 'moto' ? 'elle' : 'il';
function whyLine(a, b, r, sc) { // phrase accordée : tu / il / elle / ils
  const vb = (v, f) => f[per(v) === 1 ? 1 : per(v) === 3 ? 2 : 0], A = cap(a.me ? 'tu' : a.n);
  const h = b.me ? `${A} ${vb(a, ['te laisse', '', 'te laissent'])} passer` : `${A} ${vb(a, ['laisse', 'laisses', 'laissent'])} passer ${b.n}`;
  if (r === 'tram') return h + ' : un tramway est toujours prioritaire.';
  if (r === 'secours') return h + ' : on facilite toujours le passage des secours en intervention.';
  if (r === 'signe') return `${h} : ${pron(a)} ${vb(a, ['a', 'as', 'ont'])} un ${sc.sg[a.th] === 'AB4' ? 'stop' : 'cédez-le-passage'}.`;
  if (r === 'gauche') return `${h} : ${pron(a)} ${vb(a, ['tourne', 'tournes', 'tournent'])} à gauche et ${pron(b)} ${vb(b, ['arrive', 'arrives', 'arrivent'])} en face.`;
  return `${h} : ${pron(b)} ${vb(b, ['arrive', 'arrives', 'arrivent'])} de ${a.me ? 'ta' : a.k === 'pompiers' ? 'leur' : 'sa'} droite.`;
}
function why(sc) { const out = []; for (const a of sc.v) for (const b of sc.v) if (a !== b) { const r = mustYield(a, b, sc); if (r) out.push(whyLine(a, b, r, sc)); } return out.length ? out : ['Aucune trajectoire ne se croise : tout le monde peut passer en même temps.']; }
const artN = (k, c) => k === 'voiture' ? `la voiture ${c[0]}` : k === 'velo' ? 'le vélo' : k === 'moto' ? 'la moto' : k === 'camion' ? 'le camion' : k === 'bus' ? 'le bus' : k === 'tram' ? 'le tramway' : 'les pompiers';
function makeScene(lv = 1) { // lv 1 à 4
  for (let tries = 0; tries < 400; tries++) {
    const arms = lv === 1 && Math.random() < 0.6 ? shuf([[90, 0, 270], [90, 180, 270], [90, 0, 180]])[0] : [90, 0, 270, 180];
    const t = pick(lv === 1 ? ['droite', 'stop'] : lv === 2 ? ['droite', 'stop', 'cedez', 'feu'] : ['droite', 'stop', 'cedez', 'feu', 'droite']);
    const sc = { t, arms, rank: {}, sg: {}, v: [] };
    if (t === 'stop' || t === 'cedez') {
      const maj = arms.length === 3 ? arms.filter(a => arms.includes(mod360(a + 180))) : pick([[0, 180], [90, 270]]);
      arms.forEach(a => { const m = maj.includes(a); sc.rank[a] = m ? 1 : 0; sc.sg[a] = m ? pick(['AB2', 'AB6']) : t === 'stop' ? 'AB4' : 'AB3a'; });
      const one = maj.map(a => sc.sg[a])[0]; maj.forEach(a => sc.sg[a] = one);
    }
    if (t === 'feu') { const g = pick([[90, 270], [90, 270], [0, 180]]).filter(a => arms.includes(a)); if (!g.includes(90)) continue; sc.green = g; }
    if (t === 'droite' && Math.random() < 0.5) arms.forEach(a => sc.sg[a] = 'AB1');
    const src = t === 'feu' ? sc.green : arms, n = Math.min(src.length, lv === 1 ? 2 : lv === 4 ? 4 : 3);
    const cols = shuf(COLS), from = [90, ...shuf(src.filter(a => a !== 90))].slice(0, n);
    from.forEach((th, i) => {
      let k = 'voiture'; if (th !== 90 && lv > 1 && Math.random() < 0.3) k = pick(lv > 2 ? ['velo', 'moto', 'camion', 'bus', 'pompiers', 'tram'] : ['velo', 'moto', 'camion']);
      const opts = ['t', 'd', 'g'].filter(x => arms.includes(mod360(th + TURN[x]))); const tu = k === 'tram' ? 't' : pick(opts);
      if (!opts.includes(tu)) return;
      const c = k === 'voiture' ? cols[i] : k === 'pompiers' ? ['', '#d5202a'] : k === 'tram' ? ['', '#1c8f8a'] : k === 'bus' ? ['', '#7a4fc9'] : cols[i];
      sc.v.push({ th, tu, k, c: c[1], n: th === 90 ? 'toi' : artN(k, c), me: th === 90 });
    });
    if (new Set(sc.v.map(v => v.n)).size < sc.v.length || sc.v.length < 2) continue;
    const W = solve(sc); if (!W || W.length < 2) continue;
    if (lv >= 3 && W.length < 3 && tries < 200) continue;
    sc.w = W; sc.why = why(sc);
    return sc;
  }
  return makeScene(1);
}
function sceneSvg(sc, big) {
  const R = 21, hw = 3.5; let s = `<rect x="-22" y="-22" width="44" height="44" fill="#8fc07a"/>`;
  const rot = (a, h) => `<g transform="rotate(${a - 90})">${h}</g>`; // dessin d'un bras vers le bas
  sc.arms.forEach(a => s += rot(a, `<rect x="${-hw - 1.7}" y="0" width="${2 * hw + 3.4}" height="${R + 2}" fill="#d9d5c8"/>`));
  s += `<rect x="-5.2" y="-5.2" width="10.4" height="10.4" fill="#d9d5c8"/>`;
  sc.arms.forEach(a => s += rot(a, `<rect x="${-hw}" y="0" width="${2 * hw}" height="${R + 2}" fill="#565b66"/>`));
  s += `<rect x="-3.5" y="-3.5" width="7" height="7" fill="#565b66"/>`;
  sc.arms.forEach(a => {
    const g = sc.sg[a]; s += rot(a, `<path d="M0 8.6V22" stroke="#fff" stroke-width=".22" stroke-dasharray="1.3 1.3"/>` + (g === 'AB4' || sc.t === 'feu' ? '<rect x=".2" y="7.4" width="3.2" height=".6" fill="#fff"/>' : g === 'AB3a' ? '<path d="M.2 7.7h3.2" stroke="#fff" stroke-width=".5" stroke-dasharray=".6 .4"/>' : ''));
    const u = [Math.cos(a * RAD), Math.sin(a * RAD)], rx = [-Math.sin((a + 180) * RAD), Math.cos((a + 180) * RAD)], px = u[0] * 9 + rx[0] * 7, pz = u[1] * 9 + rx[1] * 7;
    if (g) s += `<svg x="${px - 2.4}" y="${pz - 2.4}" width="4.8" height="4.8" viewBox="0 0 100 100">${PAN[g].s}</svg>`;
    if (sc.t === 'feu') { const gr = sc.green.includes(a); s += `<g transform="translate(${px} ${pz})"><rect x="-1" y="-2.3" width="2" height="4.6" rx=".5" fill="#1a1d24"/><circle cy="-1.4" r=".6" fill="${gr ? '#4a2020' : '#ff3b30'}"/><circle r=".6" fill="#4a3a18"/><circle cy="1.4" r=".6" fill="${gr ? '#30e070' : '#1b3a26'}"/></g>`; }
  });
  sc.v.forEach(v => { const P = pth(v).slice(3, 15), e = P[P.length - 1], f = P[P.length - 2], a = Math.atan2(e[1] - f[1], e[0] - f[0]), c = v.c === '#30343d' ? '#aeb4c2' : v.c; s += `<path d="M${P.map(q => q.map(n => n.toFixed(2)).join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width=".5" stroke-dasharray="1 .6"/><path d="M1.2 0L-.5 -.9V.9z" fill="${c}" transform="translate(${e[0]} ${e[1]}) rotate(${a / RAD})"/>`; });
  sc.v.forEach((v, i) => { const l = VEH[v.k].l, d = 9 + l / 2 - 0.4, h = (v.th + 180) * RAD, x = Math.cos(v.th * RAD) * d - 1.75 * Math.sin(h), y = Math.sin(v.th * RAD) * d + 1.75 * Math.cos(h); s += `<g class="veh" data-i="${i}" transform="translate(${x} ${y}) rotate(${v.th + 180})" style="cursor:pointer"><rect x="${-l / 2 - 1}" y="-2" width="${l + 2}" height="4" fill="transparent"/>${vehTop(v.k, v.c, v.tu === 't' ? '' : v.tu)}</g>${v.me ? `<text x="${x}" y="${y + 4.6}" text-anchor="middle" font-family="Nunito,sans-serif" font-size="2.4" font-weight="800" fill="#fff" stroke="#1d2b4f" stroke-width=".5" paint-order="stroke">toi</text>` : ''}`; });
  return `<svg viewBox="-20 -20 40 40" ${big ? 'id="scsvg"' : ''} role="img" aria-label="Intersection vue du dessus">${s}</svg>`.replace(/(\.\d)00/g, '$1');
}
// Une question d'examen tirée d'une scène
function qPrio(lv = 2) {
  let sc; do sc = makeScene(lv); while (!sc.v.find(v => v.me));
  const me = sc.v.find(v => v.me);
  const need = sc.v.filter(b => b !== me && mustYield(me, b, sc));
  const verb = me.tu === 't' ? 'Tu vas tout droit' : me.tu === 'd' ? 'Tu tournes à droite' : 'Tu tournes à gauche';
  const pass = !need.length, o = [{ t: 'Je passe en premier', ok: pass }, { t: sc.v.length > 2 && need.length && need.length < sc.v.length - 1 ? `Je cède seulement ${need[0].n.replace(/^la /, 'à la ').replace(/^le /, 'au ').replace(/^les /, 'aux ')}` : 'Je cède le passage', ok: !pass }];
  return { id: 'gprio', m: 'prio', k: 'Q', gen: 1, svg: sceneSvg(sc), big: 1, q: `${verb}. Que fais-tu à cette intersection ?`, o, x: sc.why.join(' '), sc };
}
