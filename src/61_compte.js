// ─── Compte en ligne : le même que le Cahier du CAP Électricien et les Jeux de société ───
// E-mail et mot de passe sur Supabase, par appels directs, sans bibliothèque. La clé est publique : ce sont les règles de la base qui protègent.
// Installation côté serveur : supabase/installation.sql
const SBP = window.PERMIS_COMPTE || { url: 'https://zrjirhlfhvoojqsuxwcj.supabase.co', cle: 'sb_publishable_zT3IFEKiVOuIuV9x3Fdy1A_QqSFmYvN' }, CPT_K = 'permis-compte-v1', SITE = 'https://kboucaul.github.io/Permis-B/';
const compteOn = () => !!window.PERMIS_COMPTE || /github\.io$/.test(location.hostname); // ailleurs (aperçu, artifact), le réseau est fermé
let CPT = {}; try { CPT = JSON.parse(localStorage.getItem(CPT_K)) || {}; } catch { /* rien */ }
const cptSave = () => { try { localStorage.setItem(CPT_K, JSON.stringify(CPT)); } catch { /* rien */ } }, compteLie = () => compteOn() && !!CPT.uid;
class CErr extends Error { constructor(m, st, code) { super(m); this.st = st; this.code = code; } }
async function capi(path, { m = 'GET', b, auth = false, fin = false } = {}) {
  const H = { apikey: SBP.cle, 'Content-Type': 'application/json' }; if (auth) { await cptJeton(); H.Authorization = 'Bearer ' + CPT.at; } const t = b ? JSON.stringify(b) : undefined; let r, j = null;
  try { r = await fetch(SBP.url + path, { method: m, headers: H, body: t, keepalive: fin && (t || '').length < 6e4 }); } catch { throw new CErr('réseau', 0); } try { j = JSON.parse(await r.text()); } catch { /* réponse vide */ }
  if (!r.ok) { if (auth && r.status === 401) CPT.exp = 0; throw new CErr(j?.msg || j?.message || j?.error_description || j?.error || 'erreur ' + r.status, r.status, j?.error_code || j?.code || j?.error); } return j;
}
const rpc = (f, b = {}, fin) => capi('/rest/v1/rpc/permis_' + f, { m: 'POST', b, auth: true, fin });
function cptSession(j) { CPT.at = j.access_token; CPT.rt = j.refresh_token; CPT.exp = Date.now() + (+j.expires_in || 3600) * 1e3; if (j.user) { CPT.uid = j.user.id; CPT.email = j.user.email; } delete CPT.perdu; cptSave(); }
let cptRaf = null; async function cptJeton() {
  if (!CPT.rt) throw new CErr('déconnecté', 401); if (CPT.at && CPT.exp - Date.now() > 6e4) return;
  cptRaf = cptRaf || capi('/auth/v1/token?grant_type=refresh_token', { m: 'POST', b: { refresh_token: CPT.rt } }).then(cptSession).catch(e => { if (e.st >= 400 && e.st < 500 && e.st !== 429) { cptOublie(1); majAmis(); } throw e; }).finally(() => { cptRaf = null; }); return cptRaf;
}
function cptOublie(perdu) { CPT = { email: CPT.email, inv: CPT.inv, ...(perdu ? { perdu: 1 } : {}) }; MOI = undefined; AMIS = null; cptSave(); }
const cptDit = e => { const c = String(e.code || ''), m = String(e.message || '').toLowerCase();
  return e.st === 0 ? 'Pas de connexion internet. Réessaie dans un instant.' : c === 'invalid_credentials' || m.includes('invalid login') ? 'E-mail ou mot de passe incorrect.' : /already_exists|email_exists/.test(c) || m.includes('already registered') ? 'Un compte existe déjà avec cet e-mail. Choisis « J\'ai déjà un compte ».' : c === 'weak_password' || m.includes('password should') ? 'Mot de passe trop simple : au moins 8 caractères, avec des lettres et des chiffres.' : c === 'same_password' ? 'C\'est déjà ton mot de passe actuel.' : c === 'email_not_confirmed' ? 'Ton adresse n\'est pas encore confirmée. Ouvre le lien reçu par e-mail, puis reviens te connecter.' : e.st === 429 ? 'Trop d\'essais. Attends quelques minutes.' : /invalid.*email|email.*invalid/.test(c + m) ? 'Cette adresse e-mail n\'est pas valable.' : 'Ça n\'a pas marché. Réessaie dans un instant.'; };
const cptRet = () => '?redirect_to=' + encodeURIComponent(location.origin + location.pathname);
// ——— La progression voyage avec le compte ; les réglages et les adresses tapées restent sur l'appareil ———
const cptPaquet = () => { const { set, ...d } = S; return d; };
let cptT = 0; function comptePousse() { if (!compteLie() || !MOI) return; clearTimeout(cptT); CPT.sale = 1; cptT = setTimeout(() => comptePart(), 15000); }
async function comptePart(fin) { if (!compteLie() || !MOI || !CPT.sale) return; clearTimeout(cptT); CPT.sale = 0; try { await rpc('sauver', { p_data: cptPaquet() }, fin); } catch { CPT.sale = 1; } cptSave(); }
let MOI; // undefined : pas encore lu ; null : connecté sans pseudo ; sinon { id, pseudo, code, voiture, visible }
async function compteLit() {
  if (!compteLie()) return; const r = await rpc('moi'); MOI = r && r.id ? r : null; if (MOI) { const { data } = MOI; delete MOI.data; if (data && typeof data === 'object') { const garde = S.set; S = merge(S, { ...data, set: {} }); S.set = garde; save(true); } if (CPT.sale !== 0) { CPT.sale = 1; comptePart(); } } return MOI;
}
// ——— Connexion ———
function compteDlg(mode = 'up', msg = '') {
  let vieux = CPT.email || CPT.att || ''; if (!vieux) for (const k of ['capelec-compte-v1', 'tablee-compte']) try { vieux = vieux || JSON.parse(localStorage.getItem(k))?.email || ''; } catch { /* rien */ }
  $('#cptd')?.remove(); const mail = esc(vieux), E = `<label class="cfl">Ton e-mail<input id="cem" class="nin" type="email" inputmode="email" autocomplete="username" autocapitalize="off" spellcheck="false" value="${mail}"></label>`, P = (a, t) => `<label class="cfl">${t}<input id="cpw" class="nin" type="password" autocomplete="${a}" enterkeyhint="go"></label><label class="cvo"><input type="checkbox" id="cvo"> Afficher le mot de passe</label>`, M = `<p class="cms" id="cms" role="alert">${esc(msg)}</p>`;
  const h = mode === 'up' || mode === 'in' ? `<h2>${mode === 'up' ? 'Crée ton compte' : 'Content de te revoir'}</h2>${seg('cmo', mode, [['up', 'Créer un compte'], ['in', 'J\'ai déjà un compte']])}<p>${mode === 'up' ? 'Si tu as déjà un compte dans le Cahier du CAP Électricien ou les Jeux de société, c\'est le même : choisis « J\'ai déjà un compte ».' : 'Le même que dans le Cahier du CAP Électricien et les Jeux de société.'}</p>${E}${P(mode === 'up' ? 'new-password' : 'current-password', mode === 'up' ? 'Mot de passe, 8 caractères minimum' : 'Mot de passe')}${M}<div class="acts"><button type="button" class="btn ghost" id="cx">Plus tard</button><button class="btn y" id="cgo">${mode === 'up' ? 'Créer mon compte' : 'Me connecter'}</button></div>${mode === 'in' ? '<button type="button" class="clien" id="cou">Mot de passe oublié</button>' : '<small>On garde ton e-mail, ton pseudo, tes amis et tes kilomètres. Rien d\'autre, et pas de publicité.</small>'}`
    : mode === 'oubli' ? `<h2>Mot de passe oublié</h2><p>Tu vas recevoir un lien pour en choisir un nouveau. Il vaut pour toutes tes applis.</p>${E}${M}<div class="acts"><button type="button" class="btn ghost" id="cx">Retour</button><button class="btn y" id="cgo">Envoyer le lien</button></div>`
    : mode === 'mail' || mode === 'envoye' ? `<h2>Regarde tes e-mails</h2><p>${mode === 'mail' ? `Un lien vient de partir à <b>${mail}</b>. Ouvre-le pour confirmer ton adresse, puis reviens ici te connecter.` : `Si un compte existe avec <b>${mail}</b>, un lien vient de partir. Ouvre-le, choisis ton nouveau mot de passe, puis reviens ici.`} Pense aux courriers indésirables.</p>${M}<div class="acts"><button type="button" class="btn ghost" id="cx">Fermer</button><button type="button" class="btn y" id="cin">Me connecter</button></div>`
    : `<h2>Nouveau mot de passe</h2><input type="hidden" autocomplete="username" value="${mail}">${P('new-password', '8 caractères minimum')}${M}<div class="acts"><button class="btn y" id="cgo">Enregistrer</button></div>`;
  const d = dialog(`<form novalidate>${h}</form>`, '#8fd0b0'); d.id = 'cptd'; document.activeElement?.blur?.(); const dit = t => { const e = $('#cms', d); if (e) e.innerHTML = esc(t); };
  if ($('#cmo', d)) onSeg('cmo', v => { CPT.att = $('#cem').value.trim(); compteDlg(v); }); const on = (q, f) => { const e = $(q, d); if (e) e.onclick = f; }; on('#cx', () => mode === 'oubli' ? compteDlg('in') : d.remove()); on('#cou', () => { CPT.att = $('#cem').value.trim(); compteDlg('oubli'); }); on('#cin', () => compteDlg('in')); const vo = $('#cvo', d); if (vo) vo.onchange = () => { $('#cpw').type = vo.checked ? 'text' : 'password'; };
  $('form', d).onsubmit = async ev => {
    ev.preventDefault(); const b = $('#cgo', d); if (!b || b.disabled) return; const e = $('#cem', d)?.value.trim() || '', p = $('#cpw', d)?.value || ''; dit(''); if (mode !== 'nouveau' && !/^\S+@\S+\.\S+$/.test(e)) return dit('Écris ton adresse e-mail complète.'); if ($('#cpw', d) && p.length < (mode === 'in' ? 1 : 8)) return dit(mode === 'in' ? 'Écris ton mot de passe.' : 'Choisis au moins 8 caractères.');
    const t = b.textContent; b.disabled = true; b.textContent = 'Un instant…'; try {
      if (mode === 'oubli') { await capi('/auth/v1/recover' + cptRet(), { m: 'POST', b: { email: e } }); CPT.att = CPT.email = e; cptSave(); return compteDlg('envoye'); }
      if (mode === 'nouveau') { await capi('/auth/v1/user', { m: 'PUT', auth: true, b: { password: p } }); d.remove(); toast('Mot de passe changé.'); return go(amis); }
      const j = mode === 'up' ? await capi('/auth/v1/signup' + cptRet(), { m: 'POST', b: { email: e, password: p } }) : await capi('/auth/v1/token?grant_type=password', { m: 'POST', b: { email: e, password: p } });
      if (!j.access_token) { CPT.email = e; cptSave(); return (j.user || j).identities?.length === 0 ? compteDlg('in', 'Un compte existe déjà avec cet e-mail. Connecte-toi.') : compteDlg('mail'); }
      CPT = { inv: CPT.inv }; cptSession(j); MOI = undefined; d.remove(); go(amis);
    } catch (x) { if (x.code === 'email_not_confirmed') { CPT.email = e; return compteDlg('mail', cptDit(x)); } dit(cptDit(x)); if (b.isConnected) { b.disabled = false; b.textContent = t; } }
  };
}
