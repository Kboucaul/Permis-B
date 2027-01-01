// ─── Démarrage : toujours en dernier, quand toutes les constantes existent ───
// Double appui : jamais de zoom. En conduite, chaque appui agit tout de suite ; ailleurs, seul le deuxième appui rapproché est intercepté.
{ const D = new Map(); let t0 = 0, x0 = 0, y0 = 0; const nz = { passive: false };
  document.addEventListener('touchstart', e => { for (const t of e.changedTouches) D.set(t.identifier, [t.clientX, t.clientY]); }, { passive: true });
  document.addEventListener('touchend', e => { const t = e.changedTouches[0], d = D.get(t.identifier) || [t.clientX, t.clientY], still = Math.hypot(t.clientX - d[0], t.clientY - d[1]) < 12, n = performance.now(), dbl = n - t0 < 400 && Math.hypot(t.clientX - x0, t.clientY - y0) < 45, T = e.target.closest ? e.target : document.body, sim = T.closest('.sim') && !T.closest('.ask'); for (const c of e.changedTouches) D.delete(c.identifier); if (still) { t0 = n; x0 = t.clientX; y0 = t.clientY; } if (!(sim || (dbl && still)) || !e.cancelable || T.closest('input,textarea,select,a')) return; e.preventDefault(); if (still) (T.closest('button') || T.closest('[role=button]') || T.closest('.veh'))?.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); }, nz);
  document.addEventListener('dblclick', e => e.preventDefault(), nz); for (const g of ['gesturestart', 'gesturechange']) document.addEventListener(g, e => { if ($('.sim')) e.preventDefault(); }, nz); }
$('#logo').onclick = () => go(home);
home();
Trajet.reprendre();
initCloud();
compteDebut();
