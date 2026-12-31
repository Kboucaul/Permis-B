"""Assemble src/ en un seul index.html prêt pour GitHub Pages.  Usage : python3 build.py"""
import glob, re
css = '\n'.join(open(f, encoding='utf8').read() for f in sorted(glob.glob('src/*.css')))
js = '\n'.join(open(f, encoding='utf8').read() for f in sorted(glob.glob('src/*.js')))
js = js.replace('« ', '«\u00a0').replace(' »', '\u00a0»')
js, n = re.subn(r"const THREE_URL = '[^']+'", "const THREE_URL = 'lib/three-r128.min.js'", js); assert n == 1
js, n = re.subn(r"s\.src = 'rapier\.js'", "s.src = 'lib/rapier.js'", js); assert n == 1  # moteur physique, chargé au départ d'une conduite libre
polices = """@font-face{font-family:Nunito;font-weight:200 1000;font-display:swap;src:url(fonts/nunito.woff2) format('woff2')}
@font-face{font-family:'Patrick Hand';font-display:swap;src:url(fonts/patrick-hand.woff2) format('woff2')}
"""
t = open('src/page.html', encoding='utf8').read()
t = re.sub(r'<link rel="preconnect".*?rel="stylesheet">', """<meta name="description" content="Cahier du permis B : cours du code de la route, exercices corrigés, ateliers pratiques et simulateur de conduite en 3D.">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
<link rel="manifest" href="manifest.webmanifest">
<meta name="apple-mobile-web-app-title" content="Permis B">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#ffcf1a">""", t, count=1, flags=re.S)
sw = "\nif ('serviceWorker' in navigator && location.protocol === 'https:' || location.hostname === 'localhost') navigator.serviceWorker.register('sw.js').catch(() => {});\n"
open('index.html', 'w', encoding='utf8').write(t.replace('/*CSS*/', polices + css).replace('/*JS*/', js.replace('</script', '<\\/script') + sw))
print('index.html écrit')
