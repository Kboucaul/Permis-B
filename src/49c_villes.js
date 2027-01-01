// ─── Bordeaux et Bruxelles : mêmes rouages que Nantes (rues, immeubles et commerces d'OpenStreetMap), avec leurs lieux, leurs façades, leurs plaques ───
const LIEUX_BX = [
  { id: 'x_bourse', n: 'La place de la Bourse', c: [44.8412, -0.5697], r: 90, d: 'Le tram, les vélos et des visiteurs qui photographient le miroir d\'eau : regarde partout avant d\'avancer.' },
  { id: 'x_gare', n: 'La gare Saint-Jean', c: [44.8259, -0.5562], r: 100, d: 'Taxis, dépose-minute et valises : roule doucement, personne ne regarde la route.' },
  { id: 'x_comedie', n: 'La place de la Comédie', c: [44.8425, -0.5746], r: 80, d: 'Devant le Grand Théâtre, le tram n\'a pas de fils : il arrive sans prévenir.' },
  { id: 'x_quinconces', n: 'Les Quinconces', c: [44.8453, -0.5738], r: 140, d: 'Une immense place et un nœud de trams : ne t\'arrête jamais sur les rails.' },
  { id: 'x_pey', n: 'La cathédrale Saint-André', c: [44.8378, -0.5777], r: 90, d: 'Cœur piéton de la ville : la voiture y est tout juste tolérée.' },
  { id: 'x_gambetta', n: 'La place Gambetta', c: [44.8411, -0.5806], r: 70, d: 'Une place qu\'on contourne : choisis ta file tôt.' },
  { id: 'x_cailhau', n: 'La porte Cailhau', c: [44.8387, -0.5684], r: 60, d: 'Sur les quais, les vélos vont vite et sans bruit. Vérifie ton angle mort.' },
  { id: 'x_pierre', n: 'Le pont de pierre', c: [44.8388, -0.5628], r: 120, d: 'Dix-sept arches sur la Garonne. Trams, bus et vélos y passent avant tout.' },
  { id: 'x_victoire', n: 'La place de la Victoire', c: [44.8309, -0.5727], r: 80, d: 'Le quartier des étudiants : le soir, ça traverse n\'importe où.' },
  { id: 'x_michel', n: 'La flèche Saint-Michel', c: [44.8343, -0.5656], r: 80, d: 'Les jours de marché : livraisons en double file et piétons entre les étals.' },
  { id: 'x_jardin', n: 'Le Jardin public', c: [44.8489, -0.5783], r: 140, d: 'À la sortie d\'un parc, un enfant peut surgir derrière un ballon.' },
  { id: 'x_lescure', n: 'Le stade Chaban-Delmas', c: [44.8292, -0.5979], r: 130, d: 'Soir de rugby : les rues autour se ferment et tout le monde marche sur la chaussée.' },
  { id: 'x_darwin', n: 'La Bastide', c: [44.8446, -0.5570], r: 140, d: 'La rive droite, plus large et plus calme : bien pour s\'entraîner.' },
  { id: 'x_chaban', n: 'Le pont Chaban-Delmas', c: [44.8583, -0.5517], r: 140, d: 'Son tablier se lève pour les grands bateaux. S\'il est fermé, il faut faire le tour.' },
  { id: 'x_vin', n: 'La Cité du Vin', c: [44.8624, -0.5505], r: 110, d: 'Des cars de visiteurs manœuvrent devant : garde tes distances.' },
  { id: 'x_marine', n: 'La base sous-marine', c: [44.8702, -0.5590], r: 140, d: 'Rues industrielles et pavés près des bassins : freine plus tôt.' }
], LIEUX_BR = [
  { id: 'b_place', n: 'La Grand-Place', c: [50.8467, 4.3525], r: 110, d: 'Elle est piétonne, comme tout le centre autour : ici, on la contourne au pas.' },
  { id: 'b_centrale', n: 'La gare Centrale', c: [50.8455, 4.3571], r: 80, d: 'Taxis et navetteurs pressés : pied au-dessus du frein.' },
  { id: 'b_midi', n: 'La gare du Midi', c: [50.8358, 4.3358], r: 120, d: 'Trams dessus, trams dessous, et beaucoup de files : lis le marquage au sol tôt.' },
  { id: 'b_nord', n: 'La gare du Nord', c: [50.8602, 4.3612], r: 110, d: 'Entre les tours, le vent et les bus. Garde tes distances.' },
  { id: 'b_bourse', n: 'La Bourse', c: [50.8482, 4.3499], r: 80, d: 'Le boulevard Anspach est devenu piéton : la carte connaît les détours.' },
  { id: 'b_catherine', n: 'Sainte-Catherine', c: [50.8506, 4.3480], r: 80, d: 'Pavés et terrasses : sur les pavés mouillés, on freine plus tôt.' },
  { id: 'b_sablon', n: 'Le Sablon', c: [50.8407, 4.3556], r: 80, d: 'Rues étroites en pente dans la réalité, et priorité à droite partout.' },
  { id: 'b_justice', n: 'Le palais de Justice', c: [50.8368, 4.3517], r: 120, d: 'La place Poelaert domine la ville. Le trafic y tourne vite.' },
  { id: 'b_royal', n: 'Le palais Royal', c: [50.8423, 4.3623], r: 120, d: 'Une large place où rien n\'est marqué : la priorité à droite commande.' },
  { id: 'b_hal', n: 'La porte de Hal', c: [50.8332, 4.3452], r: 90, d: 'Sur la petite ceinture, place-toi dans la bonne file avant le carrefour.' },
  { id: 'b_louise', n: 'La place Louise', c: [50.8367, 4.3555], r: 90, d: 'Trams au milieu de l\'avenue : ne tourne à gauche que si tu vois loin derrière toi.' },
  { id: 'b_flagey', n: 'La place Flagey', c: [50.8276, 4.3722], r: 100, d: 'Trams, bus, vélos et étangs à côté : tout le monde se croise ici.' },
  { id: 'b_lux', n: 'La place du Luxembourg', c: [50.8388, 4.3729], r: 80, d: 'Devant le Parlement européen. Le jeudi soir, la place déborde.' },
  { id: 'b_schuman', n: 'Le rond-point Schuman', c: [50.8430, 4.3829], r: 90, d: 'Le cœur du quartier européen : les visites officielles le ferment souvent.' },
  { id: 'b_cinq', n: 'Le Cinquantenaire', c: [50.8405, 4.3930], r: 160, d: 'Un parc, un arc de triomphe et un tunnel dessous : ici, tu restes en surface.' },
  { id: 'b_taxis', n: 'Tour et Taxis', c: [50.8640, 4.3480], r: 150, d: 'Le long du canal, les camions prennent de la place : laisse-leur la leur.' },
  { id: 'b_koek', n: 'La basilique de Koekelberg', c: [50.8667, 4.3185], r: 180, d: 'Au bout d\'un long boulevard : un bon repère, on la voit de loin.' },
  { id: 'b_heysel', n: 'Le Heysel', c: [50.8950, 4.3415], r: 220, d: 'Larges avenues au pied de l\'Atomium : idéal pour t\'entraîner un dimanche.' },
  { id: 'b_cambre', n: 'Le bois de la Cambre', c: [50.8155, 4.3705], r: 180, d: 'Le week-end, une partie du bois est réservée aux marcheurs et aux vélos.' }
];
LIEUX_V.bx = () => LIEUX_BX.map(poseLieu); LIEUX_V.br = () => LIEUX_BR.map(poseLieu);

// ——— Tout ce qui change d'une ville à l'autre dans la page de départ ———
const PAGES_V = {
  nantes: { page: () => nantes, n: 'Nantes', col: '#8fd0b0', sous: 'Les vraies rues, la vraie forme des immeubles, les vrais commerces, la Loire et les trams.', lx: 'Mes lieux nantais', loin: 'Tu es trop loin de Nantes. Tape une adresse nantaise.', de: 'La gare de Nantes', gare: 'Partir de la gare', ex: '12 rue de…, ou un lieu', style: 'le style nantais', fr: 1 },
  bx: { page: () => bordeaux, n: 'Bordeaux', col: '#f3cf8e', sous: 'Les vraies rues, les façades blondes, les échoppes, la Garonne, ses ponts et le tram.', lx: 'Mes lieux bordelais', loin: 'Tu es trop loin de Bordeaux. Tape une adresse bordelaise.', de: 'La gare Saint-Jean', gare: 'Partir de la gare', ex: '12 cours de…, ou un lieu', style: 'le style bordelais', fr: 1 },
  br: { page: () => bruxelles, n: 'Bruxelles', col: '#f0a58c', sous: 'Les vraies rues, les maisons de brique, les boulevards, le canal et les trams.', lx: 'Mes lieux bruxellois', loin: 'Tu es trop loin de Bruxelles. Tape une adresse bruxelloise.', de: 'La gare du Midi', gare: 'Partir de la gare du Midi', ex: 'rue Neuve 12, ou un lieu', style: 'le style bruxellois' }
};
const pageV = () => NAN.id === 'mc' ? monaco : PAGES_V[NAN.id].page();
function bordeaux() { pageVille('bx'); }
function bruxelles() { pageVille('br'); }

// ——— Adresses en Belgique : Photon (Komoot), puis OpenStreetMap si Photon ne répond pas ———
async function adresseBE(q) {
  const b = NAN.ville; let L; try { const j = await lireJson(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=8&lang=fr&lat=${NAN.lat}&lon=${NAN.lon}&bbox=${[b[1] - 0.05, b[0] - 0.04, b[3] + 0.05, b[2] + 0.04].map(v => v.toFixed(3)).join()}`, 7000); L = (j.features || []).filter(f => f.geometry && f.properties).map(f => { const p = f.properties, [lo, la] = f.geometry.coordinates, rue = p.street || (p.osm_key === 'highway' ? p.name : '') || ''; return { rue, no: p.housenumber || '', nom: p.name && p.name !== rue ? p.name : '', ville: p.city || p.district || '', la, lo }; }); } catch {
    const no = (/\b\d+[a-z]?\b/i.exec(q) || [''])[0], mot = q.replace(/\d+\w*/g, ' ').split(/[^\p{L}]+/u).filter(w => w.length > 2 && !/^(rue|avenue|boulevard|place|chaussée|chaussee|quai|des|les|bruxelles|ixelles)$/i.test(w)).sort((a, b) => b.length - a.length)[0]; if (!no || !mot) return [];
    const E = await overpass(`[out:json][timeout:15][bbox:${b.join()}];/*adresse*/nwr["addr:housenumber"="${no}"]["addr:street"~"${mot}",i];out center 8;`, 16000, 2); L = E.map(e => ({ rue: String(e.tags?.['addr:street'] || '').split(' - ')[0], no, nom: '', ville: e.tags?.['addr:city'] || '', la: e.center?.lat ?? e.lat, lo: e.center?.lon ?? e.lon })).filter(p => p.la); }
  const vus = new Set(); return L.map(p => { const [x, z] = geoXZ(p.la, p.lo), ad = [p.rue, p.no].filter(Boolean).join(' ') || p.nom; return { n: (p.nom && p.rue && !p.no ? p.nom + ', ' + p.rue : ad) + (p.ville && !/^(ville de )?bruxelles/i.test(p.ville) ? ', ' + p.ville : ''), rue: p.rue || p.nom, ville: p.ville, la: p.la, lo: p.lo, x, z, km: Math.hypot(x, z) / 1000 }; }).filter(p => p.n && p.km < 45 && !vus.has(p.n) && vus.add(p.n));
}

// ——— Les immeubles que la carte décrit mal : hauteur et époque plausibles pour la ville ———
function styleVille(b, S) {
  if (b.sv) return; b.sv = 1; const h1 = hachN(b.c[0] + 3, b.c[1]), h2 = hachN(b.c[1], b.c[0] + 11), loin = Math.hypot(b.c[0], b.c[1]) > 1400, maison = !b.y || /^(yes|house|residential|terrace|detached|semidetached_house)$/.test(b.y);
  if (NAN.id === 'bx') { if (!b.h && !b.l && maison && loin && S > 40 && S < 190) { b.l = h1 < 0.62 ? 1 : 2; b.an ||= 1900; } if (!b.to) b.to = 1; return; }
  if (NAN.id === 'pf') { b.ao = b.an || 0; if (!b.h && !b.l && maison) b.l = S > 45 && h1 < 0.32 ? 2 : 1; if (maison) { b.an = 1960; if (!b.to) b.to = h1 < 0.72 ? 1 : 2; if (!b.tv) b.tc ||= b.to === 1 ? [[0.74, 0.43, 0.3], [0.68, 0.38, 0.27], [0.78, 0.5, 0.36]][Math.floor(h2 * 3)] : [0.33, 0.37, 0.43]; if (b.mu !== 1 && !b.co) b.col = h2 < 0.66 ? [0.98, 0.975, 0.955] : h2 < 0.84 ? [0.97, 0.94, 0.86] : h2 < 0.93 ? [0.93, 0.9, 0.84] : [0.88, 0.9, 0.91]; if (b.y === 'yes' && b.mu) b.mu = 0; } return; }
  if (!b.h && !b.l && maison) b.l = S < 40 ? 1 : S < 230 ? (h1 < 0.16 ? 2 : h1 < 0.72 ? 3 : 4) : S < 700 ? 4 + Math.floor(h1 * 3) : 5 + Math.floor(h1 * 4); const L = b.l || Math.round((b.h || 9) / 3.1); if (maison && !b.an) b.an = L < 6 && h2 < 0.8 ? 1905 : 1970; if (!b.to) b.to = L > 6 || b.an > 1950 && L > 4 ? 4 : h1 < 0.42 ? 1 : 2;
}
function plaqueBelge(C, x, y, R) { // fond blanc, caractères rouge rubis
  const l = () => 'ABCDEFGHJKLNPRSTUVWXYZ'[Math.floor(R() * 22)], r = '#8a1f35'; C.fillStyle = '#f7f7f4'; C.fillRect(x, y, 250, 52); C.strokeStyle = r; C.lineWidth = 3; C.strokeRect(x + 1.5, y + 1.5, 247, 49); C.fillStyle = '#1f4fa3'; C.fillRect(x + 4, y + 4, 24, 44); C.textAlign = 'center'; C.fillStyle = '#fff'; C.font = '700 17px Arial'; C.fillText('B', x + 16, y + 42); C.fillStyle = r; C.font = '700 39px "Arial Narrow",Arial'; C.fillText(`${1 + Math.floor(R() * 2)}-${l()}${l()}${l()}-${100 + Math.floor(R() * 899)}`, x + 138, y + 40, 196);
}

// ——— Images de la page ———
const auto_ = (x, y, c) => `<g stroke="#1d2b4f" stroke-width="2" stroke-linejoin="round"><path d="M${x} ${y}v-9l9-3 9-11h22l11 11 11 3v9z" fill="${c}"/><circle cx="${x + 15}" cy="${y + 1}" r="6" fill="#1d2b4f"/><circle cx="${x + 48}" cy="${y + 1}" r="6" fill="#1d2b4f"/></g>`;
const bordeauxArt = () => `<svg class="scn" viewBox="0 0 400 186" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un quai de Bordeaux : façades blondes, toits d'ardoise et un pont à arches sur la Garonne"><path fill="#b5dcf0" d="M0 0h400v186H0z"/><circle cx="352" cy="30" r="15" fill="#ffe08a"/><g stroke="#1d2b4f" stroke-width="2" stroke-linejoin="round">${[0, 1, 2, 3, 4].map(i => { const x = 10 + i * 78; return `<path d="M${x} 56h74v64H${x}z" fill="${i === 2 ? '#f5dfb0' : '#efd39c'}"/><path d="M${x - 2} 56l8-${i === 2 ? 24 : 16}h62l8 ${i === 2 ? 24 : 16}z" fill="#5f6b78"/>${[0, 1, 2, 3].map(c => `<path d="M${x + 8 + c * 16} 66h9v13h-9zM${x + 8 + c * 16} 85h9v11h-9z" fill="#6b8597" stroke-width="1.2"/><path d="M${x + 7 + c * 16} 120v-10a5.500 5.500 0 0 1 11 0v10z" fill="#8a6a45" stroke-width="1.2"/>`).join('')}`; }).join('')}</g><path d="M0 120h400v20H0z" fill="#6b7280"/><path d="M0 130h400" stroke="#fff" stroke-width="2" stroke-dasharray="14 12"/>${auto_(120, 130, '#7a1f3d')}<path d="M0 140h400v46H0z" fill="#b39a72"/><path d="M190 142h210v12H190z" fill="#e6cfa3" stroke="#1d2b4f" stroke-width="2"/>${[0, 1, 2, 3].map(i => `<path d="M${190 + i * 54} 154h54v20h-8a19 17 0 0 0-38 0h-8z" fill="#d8b98a" stroke="#1d2b4f" stroke-width="2"/>`).join('')}<path d="M16 162h52M84 174h66M24 180h30" stroke="#d8c7a2" stroke-width="3" stroke-linecap="round"/></svg>`;
const bruxellesArt = () => `<svg class="scn" viewBox="0 0 400 186" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Une rue de Bruxelles : maisons de brique à pignons et un tram"><path fill="#c3d6e2" d="M0 0h400v186H0z"/><path d="M40 34c8-13 26-10 29 0 12-3 17 9 8 12H36c-8-3-5-12 4-12zM290 24c6-9 20-8 23 0 9-2 13 7 6 9h-32c-6-2-4-9 3-9z" fill="#fff"/><g stroke="#1d2b4f" stroke-width="2" stroke-linejoin="round">${[['#b4553f', 0], ['#e9dcc0', 1], ['#8f3f34', 0], ['#c98a5a', 1], ['#a84c3a', 0], ['#efe6d2', 1], ['#9c4637', 0]].map(([c, g], i) => { const x = 6 + i * 56, y = 62 - (i * 7) % 13; return `<path d="M${x} ${y}h54v${132 - y}H${x}z" fill="${c}"/>${g ? `<path d="M${x} ${y}v-8h9v-9h9v-9h18v9h9v9h9v8z" fill="${c}"/>` : `<path d="M${x - 1} ${y}l28-24 28 24z" fill="#4e5864"/>`}${[0, 1].map(r => [0, 1, 2].map(k => `<path d="M${x + 7 + k * 15} ${y + 9 + r * 24}h10v15h-10z" fill="#5b7c93" stroke="#f3ead6" stroke-width="1.6"/>`).join('')).join('')}<path d="M${x + 7} 132v-20h12v20zM${x + 26} ${132 - 18}h21v12h-21z" fill="#2f4a45" stroke-width="1.4"/>`; }).join('')}</g><path d="M0 132h400v54H0z" fill="#69707c"/><path d="M0 172h400M0 180h400" stroke="#c7ccd4" stroke-width="2"/><path d="M0 144h400" stroke="#fff" stroke-width="2" stroke-dasharray="14 12"/><g stroke="#1d2b4f" stroke-width="2" stroke-linejoin="round"><path d="M196 138h140l12 16v20H188v-20z" fill="#d9d4c6"/><path d="M188 160h160v7H188z" fill="#c08a3e"/><path d="M204 143h26v14h-26zM238 143h26v14h-26zM272 143h26v14h-26zM306 143h26l8 14h-34z" fill="#4d7690"/></g>${auto_(70, 166, '#2f6fb0')}</svg>`;
