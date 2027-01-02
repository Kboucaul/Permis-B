//
// La touche +/− à côté de chaque case à nombre. Le même que dans les autres cahiers.
//
// Le pavé numérique de l'iPhone n'a pas de signe moins. La touche est toujours là, même quand la réponse est positive :
// elle ne souffle donc rien. Posée par renderEx (21). data-pos sur une case : jamais négatif (un devis, un code).
function moinsPose(racine) {
  const L = racine.matches && racine.matches('input[inputmode="decimal"]') ? [racine] : racine.querySelectorAll ? racine.querySelectorAll('input[inputmode="decimal"]') : [];
  for (const e of L) {
    if (e.dataset.pm || e.dataset.pos !== undefined || e.readOnly) continue;
    e.dataset.pm = 1;
    const b = document.createElement('button'),
      w = document.createElement('span');
    b.type = 'button';
    b.className = 'pm-b';
    b.textContent = '+/−';
    b.setAttribute('aria-label', 'Changer de signe');
    w.className = 'pm';
    const actif = document.activeElement === e;
    e.replaceWith(w);
    w.append(b, e);
    if (actif) e.focus({ preventScroll: true });
    b.disabled = e.disabled;
    b.onpointerdown = z => z.preventDefault(); // le clavier reste ouvert
    b.onclick = z => {
      z.preventDefault();
      z.stopPropagation();
      if (e.disabled) return;
      const v = e.value.trim();
      e.value = /^[-−]/.test(v) ? v.slice(1) : '-' + v;
      if (e.type === 'number' && !v) e.type = 'text';
      if (e.type === 'number' && !e.value) ((e.type = 'text'), (e.value = '-' + v));
      e.focus({ preventScroll: true });
      e.dispatchEvent(new Event('input', { bubbles: true }));
    };
  }
}
