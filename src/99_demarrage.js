// ─── Démarrage : toujours en dernier, quand toutes les constantes existent ───
// Double appui : jamais de zoom. En conduite, chaque appui agit tout de suite ; ailleurs, seul le deuxième appui rapproché est intercepté.
{ const D = new Map(); let t0 = 0, x0 = 0, y0 = 0; const nz = { passive: false };
  document.addEventListener('touchstart', e => { for (const t of e.changedTouches) D.set(t.identifier, [t.clientX, t.clientY]); }, { passive: true });
  document.addEventListener('touchend', e => { const t = e.changedTouches[0], d = D.get(t.identifier) || [t.clientX, t.clientY], still = Math.hypot(t.clientX - d[0], t.clientY - d[1]) < 12, n = performance.now(), dbl = n - t0 < 400 && Math.hypot(t.clientX - x0, t.clientY - y0) < 45, T = e.target.closest ? e.target : document.body, sim = T.closest('.sim') && !T.closest('.ask'); for (const c of e.changedTouches) D.delete(c.identifier); if (still) { t0 = n; x0 = t.clientX; y0 = t.clientY; } if (!(sim || (dbl && still)) || !e.cancelable || T.closest('input,textarea,select,a')) return; e.preventDefault(); if (still) (T.closest('button') || T.closest('[role=button]') || T.closest('.veh'))?.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); }, nz);
  document.addEventListener('dblclick', e => e.preventDefault(), nz); for (const g of ['gesturestart', 'gesturechange']) document.addEventListener(g, e => { if ($('.sim')) e.preventDefault(); }, nz); }
$('#logo').onclick = () => { S.tab = 'acc'; go(home); };
S.tab = 'acc';
home();
Trajet.reprendre();
initCloud();
compteDebut();
// Le cahier s'ouvre une fois par jour ; ensuite, on entre tout de suite. Un appui le referme.
{ const el = $('#intro'); if (el) { if (S.set.livre === today()) el.remove(); else { S.set.livre = today(); save(true); const fin = () => { el.classList.add('out'); setTimeout(() => el.remove(), 700); }, calme = matchMedia('(prefers-reduced-motion: reduce)').matches; el.onclick = fin; setTimeout(fin, Math.max(calme ? 0 : 150, (calme ? 300 : 2700) - performance.now())); } } }
