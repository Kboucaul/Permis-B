// ─── Exercices : générateurs, joueur, correction, « Dans le cours » ───
const EX = new Map(); MODS.forEach(m => m.ex.forEach(e => EX.set(e.id, e)));
const KIND = { Q: 'Choisis la bonne réponse', M: 'Plusieurs bonnes réponses', V: 'Vrai ou faux ?', T: 'Complète la phrase', O: 'Remets dans l\'ordre', R: 'Relie les paires', C: 'Range dans la bonne case', N: 'Calcule' };
const BRAVO = ['Bien vu !', 'Exact !', 'Parfait !', 'C\'est ça !', 'Tu tiens la route !'];
const mod = id => MODS.find(m => m.id === id);

// Index du cours : chaque ligne pondérée par la rareté de ses mots
const words = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]{3,}/g) || [];
const STOP = new Set('les des une que qui est pas pour dans sur avec tout plus tu ton tes cette quel quelle fais que est-ce par aux ses son elle ils quand faire peut etre fait ces deux sont vers sans comme'.split(' '));
const PASS = []; const DF = {};
MODS.forEach(m => { let ch = ''; m.cours.split('\n').forEach(l => { l = l.trim(); if (l.startsWith('# ')) { ch = l.slice(2).replace(/^\d+\.\s*/, ''); return; } if (!l || /^(@|## )/.test(l)) return; const t = l.replace(/^[-!>=]\s*/, '').replace(/^\||\|$/g, '').replace(/\|/g, ' : '), w = new Set(words(t + ' ' + ch).filter(x => !STOP.has(x)).map(x => x.slice(0, 6))); w.forEach(x => DF[x] = (DF[x] || 0) + 1); PASS.push({ m: m.id, ch, t, w }); }); });
const scorePass = (qs, p) => { let s = 0; for (const x of qs) if (p.w.has(x)) s += Math.log(1 + PASS.length / DF[x]); return s / Math.sqrt(6 + p.w.size); };
function inCourse(e) { const qs = new Set(words([e.q, e.x, e.o ? e.o.filter(o => o.ok).map(o => o.t).join(' ') : ''].join(' ')).filter(x => !STOP.has(x)).map(x => x.slice(0, 6))); let b = null, bs = 2.1; for (const p of PASS) { const s = scorePass(qs, p) * (p.m === e.m ? 1.5 : 1); if (s > bs) { bs = s; b = p; } } return b; }

// — Générateurs infinis —
function qPan(id = pick(Object.keys(PAN)), inv = Math.random() < 0.35) {
  const P = PAN[id], same = shuf(Object.keys(PAN).filter(k => k !== id && PAN[k].f === P.f && PAN[k].n !== P.n)).slice(0, 2), oth = shuf(Object.keys(PAN).filter(k => k !== id && PAN[k].f !== P.f)).slice(0, 3 - same.length), all = shuf([id, ...same, ...oth].slice(0, 4));
  if (inv) return { id: 'gpan', pid: id, m: 'signaux', k: 'Q', gen: 1, q: `Quel panneau signifie : « ${P.n} » ?`, o: all.map(k => ({ t: '', al: PAN[k].n, img: k, ok: k === id })), x: P.x };
  return { id: 'gpan', pid: id, m: 'signaux', k: 'Q', gen: 1, img: id, q: 'Que signifie ce panneau ?', o: all.map(k => ({ t: PAN[k].n, ok: k === id })), x: P.x };
}
function qCalc() {
  const v = pick([50, 60, 70, 80, 90, 100, 110, 130]), c = v / 10;
  return pick([
    () => ({ q: `Tu roules à ${v} km/h. Quelle distance parcours-tu pendant ton temps de réaction, avec (vitesse ÷ 10) × 3 ?`, a: c * 3, x: `${v} ÷ 10 = ${c}, puis ${c} × 3 = ${c * 3} mètres.` }),
    () => ({ q: `Tu roules à ${v} km/h sur sol sec. Quelle est ta distance d'arrêt approximative, avec (vitesse ÷ 10) × (vitesse ÷ 10) ?`, a: c * c, x: `${v} ÷ 10 = ${c}, puis ${c} × ${c} = ${c * c} mètres.` }),
    () => ({ q: `Tu roules à ${v} km/h sur sol mouillé. Quelle est ta distance d'arrêt approximative : sol sec × 1,5 ?`, a: c * c * 1.5, x: `Sol sec : ${c} × ${c} = ${c * c} mètres. Mouillé : ${c * c} × 1,5 = ${fr(c * c * 1.5, 1)} mètres.` }),
    () => ({ q: `Tu roules à ${v} km/h. Quelle distance de sécurité laisses-tu, avec (vitesse ÷ 10) × 6 ?`, a: c * 6, x: `${v} ÷ 10 = ${c}, puis ${c} × 6 = ${c * 6} mètres, environ 2 secondes.` })
  ])();
}
const gCalc = () => ({ id: 'gcalc', m: 'vitesse', k: 'N', gen: 1, u: 'm', ...qCalc() });

// — Correction complète, juste ou fausse —
function answerTxt(e) {
  if (e.k === 'Q' || e.k === 'M') return e.o.filter(o => o.ok).map(o => o.t || o.al).join(' + ');
  if (e.k === 'V') return e.v ? 'Vrai' : 'Faux'; if (e.k === 'T') return e.q.replace(/\[(.+?)\]/g, '$1');
  if (e.k === 'O') return e.s.map((s, i) => `${i + 1}. ${s}`).join(' → '); if (e.k === 'R') return e.p.map(p => p.join(' = ')).join(' ; ');
  if (e.k === 'C') return e.c.map((c, i) => `${c} : ${e.it.filter(x => x.c === i).map(x => x.t).join(', ')}`).join('. '); return `${fr(e.a, 1)} ${e.u}`;
}
function corr(e, ok, extra = '') {
  const p = inCourse(e);
  return `<div class="fb ${ok ? 'ok' : 'ko'}" role="status"><span class="fbh">${ok ? pick(BRAVO) : 'Pas tout à fait'}</span><span class="corr">Correction : ${esc(answerTxt(e))}</span><span class="ex">${esc(e.x || '')}${extra}</span>${p ? `<span class="course"><small>Dans le cours : ${esc(mod(p.m).t)} › ${esc(p.ch)}</small>${inl(p.t)}</span>` : ''}</div>`;
}
const illus = e => e.svg ? `<div class="qimg ${e.big ? 'big' : ''}">${e.svg}</div>` : e.img ? `<div class="qimg">${e.img.split(',').map(panneau).join('')}</div>` : '';
function note(e, ok) { // boîtes de Leitner
  if (e.pid) { S.pan[e.pid] = clamp((S.pan[e.pid] || 0) + (ok ? 1 : -1), 0, 5); }
  if (e.gen) { if (ok) xp(3); else save(); return; }
  const r = S.ex[e.id] || { b: 0, n: 0 }; r.n++; r.b = ok ? Math.min(5, r.b + 1) : 0; r.d = Date.now() + [0.25, 1, 3, 7, 15, 30][r.b] * 864e5; S.ex[e.id] = r; if (ok) xp(5); else save();
}
// Affiche UN exercice dans el ; done(ok) après validation
function renderEx(el, e, done) {
  let over = false;
  const fin = (ok, extra) => { if (over) return; over = true; $$('button,input', $('#xb', el)).forEach(b => b.disabled = true); done(ok, extra); };
  const body = h => { el.innerHTML = `<div class="kind">${KIND[e.k]}</div>${e.k === 'T' ? '' : `<p class="qt">${esc(e.q)}</p>`}${illus(e)}<div id="xb">${h}</div>`; };
  if (e.k === 'Q') {
    const o = e.gen && e.sc ? e.o : shuf(e.o), im = o.some(x => x.img);
    body(`<div class="opts" ${im ? 'style="grid-template-columns:1fr 1fr"' : ''}>${o.map((x, i) => `<button class="opt" data-i="${i}" ${x.img ? `style="justify-content:center" aria-label="Panneau ${i + 1}"` : ''}><span class="l">${'ABCD'[i]}</span>${x.img ? `<span style="width:84px">${panneau(x.img)}</span>` : `<span>${esc(x.t)}</span>`}</button>`).join('')}</div>`);
    $$('.opt', el).forEach(b => b.onclick = () => { const x = o[+b.dataset.i]; b.classList.add(x.ok ? 'ok' : 'ko'); $$('.opt', el).forEach((c, i) => o[i].ok && c.classList.add('ok')); fin(x.ok); });
  }
  if (e.k === 'M') {
    const o = shuf(e.o); body(`<div class="opts">${o.map((x, i) => `<button class="opt" data-i="${i}" aria-pressed="false"><span class="l">${'ABCD'[i]}</span><span>${esc(x.t)}</span></button>`).join('')}</div><div class="acts"><button class="btn y" id="val">Valider</button></div>`);
    $$('.opt', el).forEach(b => b.onclick = () => b.setAttribute('aria-pressed', b.classList.toggle('sel')));
    $('#val', el).onclick = () => { let ok = true; $$('.opt', el).forEach((b, i) => { const s = b.classList.contains('sel'); if (s !== o[i].ok) ok = false; b.classList.remove('sel'); if (o[i].ok) b.classList.add('ok'); else if (s) b.classList.add('ko'); }); fin(ok); };
  }
  if (e.k === 'V') { body(`<div class="vfrow"><button class="opt" data-v="1">Vrai</button><button class="opt" data-v="0">Faux</button></div>`); $$('.opt', el).forEach(b => b.onclick = () => { const ok = (b.dataset.v === '1') === e.v; b.classList.add(ok ? 'ok' : 'ko'); fin(ok); }); }
  if (e.k === 'T') {
    const bank = shuf([...e.a, ...e.d]), put = e.a.map(() => null); let n = 0;
    body(`<div class="holes">${e.q.split(/\[.+?\]/).map((s, i, A) => esc(s) + (i < A.length - 1 ? `<button class="slot" data-s="${i}" aria-label="Trou ${i + 1}"></button>` : '')).join('')}</div><div class="bank">${bank.map((w, i) => `<button class="chip" data-w="${i}">${esc(w)}</button>`).join('')}</div><div class="acts"><button class="btn y" id="val" disabled>Valider</button></div>`);
    const dr = () => { $$('.slot', el).forEach((s, i) => s.textContent = put[i] == null ? '' : bank[put[i]]); $$('.chip', el).forEach((c, i) => c.classList.toggle('used', put.includes(i))); $('#val', el).disabled = put.includes(null); };
    $$('.chip', el).forEach(c => c.onclick = () => { n = put.indexOf(null); if (n >= 0) { put[n] = +c.dataset.w; dr(); } }); $$('.slot', el).forEach(s => s.onclick = () => { put[+s.dataset.s] = null; dr(); });
    $('#val', el).onclick = () => { let ok = true; $$('.slot', el).forEach((s, i) => { const g = bank[put[i]] === e.a[i]; ok = ok && g; s.classList.add(g ? 'ok' : 'ko'); }); fin(ok); };
  }
  if (e.k === 'O') {
    let L; do L = shuf(e.s); while (L.length > 1 && L.every((x, i) => x === e.s[i])); const chosen = [];
    body(`<p class="lbl">Touche les étapes dans l'ordre. Touche à nouveau la dernière pour l'annuler.</p><div class="olist">${L.map((s, i) => `<button class="oitem" data-i="${i}"><span class="n"></span><span>${esc(s)}</span></button>`).join('')}</div>`);
    $$('.oitem', el).forEach(b => b.onclick = () => { const i = +b.dataset.i, at = chosen.indexOf(i); if (at >= 0) { if (at === chosen.length - 1) chosen.pop(); } else chosen.push(i); $$('.oitem', el).forEach((c, j) => $('.n', c).textContent = chosen.includes(j) ? chosen.indexOf(j) + 1 : ''); if (chosen.length === L.length) { let ok = true; $$('.oitem', el).forEach((c, j) => { const g = e.s[chosen.indexOf(j)] === L[j]; ok = ok && g; c.classList.add(g ? 'ok' : 'ko'); }); fin(ok); } });
  }
  if (e.k === 'R') {
    const A = e.p.map(p => p[0]), B = shuf(e.p.map(p => p[1])); let a = null, err = 0, n = 0;
    body(`<div class="cols"><div class="opts">${A.map((t, i) => `<button class="opt" data-a="${i}">${esc(t)}</button>`).join('')}</div><div class="opts">${B.map((t, i) => `<button class="opt" data-b="${i}">${esc(t)}</button>`).join('')}</div></div>`);
    let sel = {}; const tr = () => { if (sel.a == null || sel.b == null) return; const x = $(`[data-a="${sel.a}"]`, el), y = $(`[data-b="${sel.b}"]`, el), ok = e.p[sel.a][1] === B[sel.b]; [x, y].forEach(z => { z.classList.remove('sel'); if (ok) { z.classList.add('done'); z.disabled = true; } else { z.classList.add('shake'); setTimeout(() => z.classList.remove('shake'), 400); } }); if (ok) n++; else err++; sel = {}; if (n === A.length) fin(err === 0, err ? ` Tu as eu ${err} essai${err > 1 ? 's' : ''} raté${err > 1 ? 's' : ''} avant de tout relier.` : ''); };
    $$('.opt', el).forEach(b => b.onclick = () => { const k = b.dataset.a != null ? 'a' : 'b'; $$(`[data-${k}]`, el).forEach(z => z.classList.remove('sel')); b.classList.add('sel'); sel[k] = b.dataset[k]; tr(); });
  }
  if (e.k === 'C') {
    const L = shuf(e.it), put = L.map(() => null); let cur = 0;
    const dr = () => { $$('.bank .chip', el).forEach((c, i) => { c.classList.toggle('used', put[i] != null); c.classList.toggle('sel', cur === i); }); $$('.bucket', el).forEach((b, c) => { $('div', b).innerHTML = L.map((x, i) => put[i] === c ? `<span class="chip" data-i="${i}">${esc(x.t)}</span>` : '').join(''); }); $('#val', el).disabled = put.includes(null); };
    body(`<p class="lbl">Choisis une étiquette, puis touche la case.</p><div class="bank">${L.map((x, i) => `<button class="chip" data-i="${i}">${esc(x.t)}</button>`).join('')}</div><div class="buckets">${e.c.map((c, i) => `<button class="bucket" data-c="${i}"><h4>${esc(c)}</h4><div></div></button>`).join('')}</div><div class="acts"><button class="btn ghost" id="rz">Vider</button><button class="btn y" id="val" disabled>Valider</button></div>`); dr();
    $$('.bank .chip', el).forEach(c => c.onclick = () => { cur = +c.dataset.i; dr(); }); $$('.bucket', el).forEach(b => b.onclick = () => { if (cur < 0 || put[cur] != null) return; put[cur] = +b.dataset.c; cur = put.indexOf(null); dr(); });
    $('#rz', el).onclick = () => { put.fill(null); cur = 0; dr(); }; $('#val', el).onclick = () => { let ok = true; $$('.bucket .chip', el).forEach(c => { const i = +c.dataset.i, g = L[i].c === put[i]; ok = ok && g; c.classList.add(g ? 'ok' : 'ko'); }); fin(ok); };
  }
  if (e.k === 'N') {
    body(`<form class="numrow"><input id="num" inputmode="decimal" autocomplete="off" aria-label="Ta réponse"><span class="u">${esc(e.u)}</span><button class="btn y">Valider</button></form>`); moinsPose(el);
    $('form', el).onsubmit = ev => { ev.preventDefault(); const s = $('#num', el).value.trim(); if (s === '' || s === '-') return; const v = parseFloat(s.replace(',', '.').replace(/\s/g, '')); fin(Math.abs(v - e.a) <= Math.max(0.05, Math.abs(e.a) * 0.02)); };
  }
}
// Une série : liste d'exercices, puis bilan
function play(list, { title = 'Série', color = '#ffcf1a', end = home, endT = 'Accueil', onEnd } = {}) {
  let i = 0, good = 0; const miss = [];
  const step = () => {
    if (i >= list.length) return fini(); const e = list[i];
    page(`<div class="player"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><span class="bar"><i style="width:${(i / list.length) * 100}%"></i></span><b>${i + 1}/${list.length}</b></div><div class="card" id="card"></div><div id="fb"></div></div>`, color);
    $('#quit').onclick = () => go(end);
    renderEx($('#card'), e, (ok, extra) => { note(e, ok); ok ? good++ : miss.push(e); $('#fb').innerHTML = corr(e, ok, extra) + `<div class="acts"><button class="btn y" id="nx">${i + 1 < list.length ? 'Continuer' : 'Voir mon résultat'} →</button></div>`; $('#nx').onclick = () => { i++; step(); window.scrollTo(0, 0); }; $('#fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
  };
  const fini = () => {
    const pc = good / list.length; onEnd?.(good, list.length);
    page(`<div class="player"><div class="card" style="text-align:center;margin-top:24px"><h2 style="font-size:36px">${pc >= 0.8 ? 'Super série !' : pc >= 0.5 ? 'Bien joué !' : 'Continue, ça vient !'}</h2><p style="font-size:20px;font-weight:800">${good} bonne${good > 1 ? 's' : ''} réponse${good > 1 ? 's' : ''} sur ${list.length}</p>${starsH(pc >= 0.95 ? 3 : pc >= 0.75 ? 2 : pc >= 0.5 ? 1 : 0)}<p>${miss.length ? 'Les questions ratées reviendront bientôt dans ta page du jour.' : 'Aucune erreur, chapeau.'}</p><div class="acts" style="justify-content:center">${miss.length ? '<button class="btn y" id="re">Refaire mes erreurs</button>' : ''}<button class="btn" id="ok">${endT}</button></div></div></div>`, color);
    if (miss.length) $('#re').onclick = () => play(miss, { title, color, end, endT }); $('#ok').onclick = () => go(end);
  };
  step(); window.scrollTo(0, 0);
}
const exOk = e => (S.ex[e.id]?.b || 0) >= 2, modPct = m => m.ex.reduce((s, e) => s + Math.min(2, S.ex[e.id]?.b || 0) / 2, 0) / m.ex.length, nStars = p => p >= 0.9 ? 3 : p >= 0.6 ? 2 : p >= 0.3 ? 1 : 0;
const totPct = () => MODS.reduce((s, m) => s + modPct(m), 0) / MODS.length;
const errs = () => [...EX.values()].filter(e => S.ex[e.id] && S.ex[e.id].b === 0);
function daily() { const now = Date.now(), due = shuf([...EX.values()].filter(e => S.ex[e.id] && S.ex[e.id].d <= now)).slice(0, 7), seen = MODS.filter(m => modPct(m) < 1), neu = []; for (const m of seen) { for (const e of m.ex) if (!S.ex[e.id] && neu.length < 12 - due.length - 3) neu.push(e); if (neu.length >= 12 - due.length - 3) break; } return shuf([...due, ...neu, qPan(), qPrio(2), gCalc()]); }
