// ─── Noyau : icônes, raccourcis, état de l'élève, sauvegarde ───
const IC = {
  house:'<path d="M3 11l9-8 9 8M5.5 9.5V20h13V9.5M10 20v-6h4v6"/>',
  pad:'<path d="M7 7h10a5 5 0 0 1 5 5.5c0 3-1 5.5-3 5.5-1.7 0-2.5-2.5-4-2.5H9c-1.5 0-2.3 2.5-4 2.5-2 0-3-2.5-3-5.5A5 5 0 0 1 7 7zM7.5 10v4M5.5 12h4M15.5 11v.01M18 13v.01"/>',
  pin:'<path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7"/>',
  wheel:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.4"/><path d="M3.4 10.5l6.3.8M20.6 10.500l-6.3.8M12 14.400V21"/>',
  car:'<path d="M3 16v-4l2.5-5.500A2 2 0 0 1 7.3 5.300h9.400a2 2 0 0 1 1.8 1.200L21 12v4zM3 12h18M5 16v3M19 16v3M7 14h.01M17 14h.01"/>',
  sign:'<path d="M12 2.500L21 17H3zM12 7.500v4.500M12 14.300v.01M12 17v5"/>',
  cross:'<path d="M9 2v7H2M22 9h-7V2M2 15h7v7M15 22v-7h7M12 3v3M12 10v3M12 18v3"/>',
  round:'<circle cx="12" cy="12" r="3"/><path d="M12 4a8 8 0 1 0 8 8M20 5v4h-4"/>',
  gauge:'<path d="M4 18a9 9 0 1 1 16 0M12 14l4-5"/><circle cx="12" cy="14" r="1.5"/>',
  park:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9.5 17V7h3.500a3 3 0 0 1 0 6H9.5"/>',
  moon:'<path d="M20 14A8.5 8.5 0 1 1 10 4a7 7 0 0 0 10 10z"/>',
  heart:'<path d="M12 20s-8-4.8-8-10.500A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.500C20 15.2 12 20 12 20z"/>',
  help:'<path d="M12 3v18M3 12h18"/><rect x="2.5" y="2.5" width="19" height="19" rx="5"/>',
  wrench:'<path d="M14.7 6.300a4 4 0 0 0-5.4 5.400L3 18l3 3 6.3-6.300a4 4 0 0 0 5.4-5.400l-2.5 2.5-2.4-.6-.6-2.400z"/>',
  users:'<circle cx="8" cy="7" r="3"/><path d="M2.5 20c0-4 2-7 5.5-7s5.5 3 5.5 7M16 4.500a2.8 2.8 0 0 1 0 5.500M17 13c3 .4 4.5 3 4.5 7"/>',
  road:'<path d="M8 3L3 21M16 3l5 18M12 4v3M12 10.500v3M12 17v3"/>',
  doc:'<path d="M6 2.500h8l4.5 4.500v14.500H6zM14 2.500V7h4.500M9 12h6.500M9 16h6.5"/>',
  pedal:'<path d="M4 20l5-14h5l-3 14zM15 12h5v8h-6z"/>',
  exam:'<path d="M9 3h6v3H9zM7 5H5v16h14V5h-2M8 13l3 3 5-6"/>',
  cards:'<rect x="3" y="6" width="14" height="15" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.500M17.5 17.500L19 19M5 19l1.5-1.500M17.5 6.500L19 5"/>',
  flame:'<path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4 3 7 7 7z"/>',
  star:'<path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 7L12 17.8 5.8 21.200l1.4-7L2 9.400l7-.9z"/>',
  back:'<path d="M15 5l-7 7 7 7"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  find:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  save:'<path d="M5 3h11l3 3v15H5zM8 3v6h8V3M8 21v-7h8v7"/>',
  chart:'<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>',
  play:'<path d="M7 4l13 8-13 8z"/>', eye:'<path d="M2 12s3.5-6.5 10-6.500S22 12 22 12s-3.5 6.5-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/>',
  bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', cone:'<path d="M10 3h4l4 16H6zM3 20.500h18M8.3 10h7.400M7.3 14.500h9.4"/>',
  brake:'<circle cx="12" cy="12" r="6"/><path d="M4 5a11 11 0 0 0 0 14M20 5a11 11 0 0 1 0 14M12 9v3.500M12 15v.01"/>',
  qcm:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="5" cy="6" r="1.5"/><circle cx="5" cy="12" r="1.5"/><circle cx="5" cy="18" r="1.5"/>',
  ord:'<path d="M4 6h10M4 12h7M4 18h4M17 4v16M14 17l3 3 3-3"/>', hw:'<path d="M4 21L9 3M20 21L15 3M12 4v3M12 10v4M12 17v4"/>',
  cam:'<rect x="2.5" y="6" width="13" height="12" rx="2.5"/><path d="M15.5 11l6-3.500v9l-6-3.5"/>', vol:'<path d="M4 9v6h4l5 4V5L8 9zM16.5 8.500a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/>'
};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ic = (n, c = 'ic') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ''}</svg>`;
const esc = s => String(s).replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const rnd = (a = 1, b) => (b == null ? Math.random() * a : a + Math.random() * (b - a));
const ri = (a, b) => Math.floor(rnd(a, b + 1)), pick = a => a[Math.floor(Math.random() * a.length)];
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fr = (n, d = 0) => Number(n).toLocaleString('fr-FR', { minimumFractionDigits: 0, maximumFractionDigits: d });
const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const onC = h => { const v = parseInt(h.slice(1), 16); return ((v >> 16) * 299 + ((v >> 8) & 255) * 587 + (v & 255) * 114) / 1000 > 150 ? '#1d2b4f' : '#ffffff'; };
const app = () => $('#app');
let toastT;
function toast(t) { $('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; d.setAttribute('role', 'status'); document.body.append(d); clearTimeout(toastT); toastT = setTimeout(() => d.remove(), 2600); }

// — État unique de l'élève : chaque clé a une valeur par défaut —
const KEY = 'cahier-permis-v1';
const S0 = () => ({ t: 0, xp: 0, days: {}, ex: {}, mis: {}, lab: {}, code: [], prat: [], peur: [], pan: {}, cards: {}, tab: 'acc', resume: null, set: { boite: 'auto', aide: 0, trafic: 1, meteo: 'jour', voix: false, son: true, vue: 0, radio: 1, volant: 'normal', prise: 'pouce', ombres: true, tilt: false, bal: { auto: 'citadine', par: 'libre', meteo: 'soir', trafic: 1, imp: 1, co: 'calme' } } });
let S = S0();
const norm = o => { const d = S0(); o = o && typeof o === 'object' ? o : {}; const r = { ...d, ...o, set: { ...d.set, ...(o.set || {}) } }; if (!r.set.v14) { r.set.v14 = 1; r.set.prise = r.set.tilt ? 'incline' : 'pouce'; r.set.volant = 'normal'; } if (!r.set.v13) { r.set.v13 = 1; r.set.aide = 0; } r.set.bal = { ...d.set.bal, ...(r.set.bal || {}) }; for (const k of ['days', 'ex', 'mis', 'lab', 'pan', 'cards']) if (!r[k] || typeof r[k] !== 'object') r[k] = {}; for (const k of ['code', 'prat', 'peur']) if (!Array.isArray(r[k])) r[k] = []; return r; };
try { S = norm(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch { /* stockage indisponible : on garde l'état en mémoire */ }
let cloud = null, cloudT, cloudOk = false;
function save(quiet) {
  if (!quiet) S.t = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* rien */ }
  if (cloudOk && !quiet) { clearTimeout(cloudT); cloudT = setTimeout(pushCloud, 2500); }
  if (!quiet && typeof comptePousse === 'function') comptePousse();
  stats();
}
async function pushCloud() { try { await cloud.set({ json: JSON.stringify(S), t: S.t }); } catch { /* réessai à la prochaine action */ } }
const merge = (a, b) => { // fusionne deux progressions sans jamais rien perdre
  const n = norm(a.t >= b.t ? a : b), o = norm(a.t >= b.t ? b : a);
  n.xp = Math.max(n.xp, o.xp);
  for (const k in o.days) n.days[k] = Math.max(n.days[k] || 0, o.days[k]);
  for (const k in o.ex) if (!n.ex[k] || (o.ex[k].n || 0) > (n.ex[k].n || 0)) n.ex[k] = o.ex[k];
  for (const g of ['mis', 'lab', 'pan', 'cards']) for (const k in o[g]) if (n[g][k] == null || (typeof o[g][k] === 'number' && o[g][k] > n[g][k])) n[g][k] = o[g][k];
  for (const g of ['code', 'prat', 'peur']) { const m = new Map([...o[g], ...n[g]].map(x => [x.t, x])); n[g] = [...m.values()].sort((x, y) => x.t - y.t).slice(-80); }
  return n;
};
async function initCloud() {
  try {
    if (!window.claude?.use) return;
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const doc = db.doc(`data/users/${id}/permis`), snap = await doc.get();
    if (snap.metadata?.fromCache && !snap.exists) return;
    cloud = doc;
    if (snap.exists) { const r = JSON.parse(snap.data().json || 'null'); if (r) { S = merge(S, r); save(true); if (CUR === 'home') home(); } }
    cloudOk = true; if (S.t) pushCloud();
  } catch { /* hors ligne : la copie locale suffit */ }
}
function xp(n) { S.xp += n; const d = today(); S.days[d] = (S.days[d] || 0) + n; save(); }
function streak() { let n = 0, d = new Date(); if (!S.days[today(d)]) d.setDate(d.getDate() - 1); while (S.days[today(d)]) { n++; d.setDate(d.getDate() - 1); } return n; }
const TITRES = [[0, 'Passager curieux'], [150, 'Élève au volant'], [450, 'Conducteur accompagné'], [1000, 'Conducteur appliqué'], [2000, 'Conducteur serein'], [3500, 'Prêt pour l\'examen'], [6000, 'As du volant']];
const titre = () => [...TITRES].reverse().find(t => S.xp >= t[0]);
function stats() { const e = $('#stats'); if (e && VILLE_SEULE) e.innerHTML = `<span class="stat" title="Kilomètres parcourus">${ic('road')} ${fr(S.lab.km || 0, 1)} km</span>`; else if (e) e.innerHTML = `<span class="stat" title="Jours de suite">${ic('flame')} ${streak()} j</span><span class="stat">${ic('bolt')} ${fr(S.xp)} XP</span><button class="stat" id="sfind" aria-label="Chercher dans le cours">${ic('find')}</button>`; const f = $('#sfind'); if (f) f.onclick = () => go(chercher); }

// — Navigation —
// true : l'appli ne montre que la conduite en ville. false : les cours, le code, les ateliers, les leçons et les examens reviennent, avec la progression
let VILLE_SEULE = false;
let CUR = '', leave = null;
function go(f, ...a) { if (leave) { const l = leave; leave = null; l(); } CUR = f.name; f(...a); window.scrollTo(0, 0); }
const page = (html, c = '#ffcf1a') => { app().innerHTML = `<div class="wrap" style="--c:${c};--on:${onC(c)}">${html}</div>`; };
const back = (f = home, t = 'Accueil') => { const b = $('#bk'); if (b) b.onclick = () => go(f); return t; };
const bkBtn = (t = { code: 'Le code', cond: 'La conduite', libre: 'Conduite libre' }[S.tab] || 'Accueil') => `<button class="back" id="bk">${ic('back')} ${t}</button>`;
const head = (t, p, tag) => `<header class="mhead">${tag ? `<span class="tag" style="background:#fff5;color:inherit">${tag}</span>` : ''}<h2>${t}</h2>${p ? `<p style="margin:6px 0 0;font-weight:700">${p}</p>` : ''}</header>`;
const starsH = n => `<span class="stars" aria-label="${n} étoiles sur 3">${[1, 2, 3].map(i => `<svg viewBox="0 0 24 24" fill="${i <= n ? '#ffb800' : 'none'}" stroke="${i <= n ? '#1d2b4f' : 'currentColor'}" stroke-width="1.5">${IC.star}</svg>`).join('')}</span>`;
// Un ennui ne doit jamais arrêter la partie : on le note dans le téléphone, et on continue
function incident(e, ou) { const m = `${ou} : ${String(e && e.message || e).slice(0, 90)} ${String(e && e.stack || '').split('\n').slice(0, 3).map(l => (l.match(/(?:at )?([\w$.]{2,30})[ @(]/) || [])[1] || '').filter(Boolean).join(' < ')}`.trim(); if (incident.m === m) return; incident.m = m; try { console.warn('incident', m); localStorage.setItem(KEY + '-souci', JSON.stringify({ t: Date.now(), m })); } catch { /* rien */ } }
const essai = (f, ou) => { try { return f(); } catch (e) { incident(e, ou); } };
function dialog(html, c) { const d = document.createElement('div'); d.className = 'dlg'; d.setAttribute('role', 'dialog'); d.style.setProperty('--c', c || '#ffcf1a'); d.innerHTML = `<div>${html}</div>`; document.body.append(d); $('button', d)?.focus({ preventScroll: true }); return d; }
const seg = (id, val, opts) => `<div class="seg" id="${id}" role="group">${opts.map(([v, t]) => `<button data-v="${v}" class="${String(v) === String(val) ? 'on' : ''}">${t}</button>`).join('')}</div>`;
const onSeg = (id, f) => $$(`#${id} button`).forEach(b => b.onclick = () => { $$(`#${id} button`).forEach(x => x.classList.toggle('on', x === b)); f(b.dataset.v); });

// — Mini-markdown des cours (même syntaxe que le cahier électricien) —
const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
function md(src) {
  const out = []; let ul = false, tb = null;
  const close = () => { if (ul) { out.push('</ul>'); ul = false; } if (tb) { out.push('<div class="scroll"><table><thead><tr>' + tb[0].map(c => `<th>${inl(c)}</th>`).join('') + '</tr></thead><tbody>' + tb.slice(1).map(r => '<tr>' + r.map(c => `<td>${inl(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>'); tb = null; } };
  for (let ln of src.split('\n')) {
    ln = ln.trim();
    if (ln.startsWith('|')) { if (ul) { out.push('</ul>'); ul = false; } (tb || (tb = [])).push(ln.replace(/^\||\|$/g, '').split('|').map(c => c.trim())); continue; }
    if (tb) close();
    if (!ln) { close(); continue; }
    if (ln.startsWith('- ')) { if (!ul) { out.push('<ul>'); ul = true; } out.push(`<li>${inl(ln.slice(2))}</li>`); continue; }
    close();
    if (ln.startsWith('## ')) out.push(`<h4>${inl(ln.slice(3))}</h4>`);
    else if (ln.startsWith('# ')) out.push(`<h3>${inl(ln.slice(2))}</h3>`);
    else if (ln.startsWith('> ')) out.push(`<div class="key">${inl(ln.slice(2))}</div>`);
    else if (ln.startsWith('! ')) out.push(`<div class="warn">${inl(ln.slice(2))}</div>`);
    else if (ln.startsWith('= ')) out.push(`<div class="fx">${inl(ln.slice(2))}</div>`);
    else if (ln.startsWith('@pan ')) out.push(`<div class="fig">${ln.slice(5).split(',').map(id => { id = id.trim(); return `<figure>${panneau(id)}${esc(PAN[id]?.n || id)}</figure>`; }).join('')}</div>`);
    else if (ln.startsWith('@go ')) { const [k, t] = ln.slice(4).split('|'); out.push(`<button class="btn y go" data-go="${k.trim()}">${ic('wheel')} ${esc(t.trim())}</button>`); }
    else out.push(`<p>${inl(ln)}</p>`);
  }
  close(); return out.join('');
}
