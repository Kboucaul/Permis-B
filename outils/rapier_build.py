# Fabrique rapier.js : le moteur Rapier3D (Apache-2.0) compressé, chargé seulement quand on part rouler
import re,base64,gzip,subprocess,os
P='/tmp/rapv/v0.19.3/package/'; s=open(P+'rapier.mjs').read()
m=max(re.finditer(r'"([A-Za-z0-9+/=]{100000,})"',s),key=lambda m:len(m.group(1))); w=base64.b64decode(m.group(1))
i=s.rfind('(',0,m.start()); print(s[m.start()-60:m.start()],'|',s[m.end():m.end()+60])
s2=re.sub(r'//# sourceMappingURL.*','',s[:m.start()]+'"__W__"'+s[m.end():]); a=re.search(r'\{module_or_path:([^{}]*?"__W__"[^{}]*?)\}|\(([\w.$]+\("__W__"\)\.buffer)\)',s2); print(a.group(0))
g=a.group(1) or a.group(2); s2=s2.replace(g,'globalThis.__rapierW'); os.makedirs('/tmp/rapv/b',exist_ok=True); open('/tmp/rapv/b/r.mjs','w').write(s2)
open('/tmp/rapv/b/e.mjs','w').write("import * as R from './r.mjs'; globalThis.__RAPIER = R.default && R.default.World ? R.default : R;")
subprocess.run(['/tmp/rapv/node_modules/.bin/esbuild','/tmp/rapv/b/e.mjs','--bundle','--minify','--format=iife','--target=safari15','--outfile=/tmp/rapv/b/o.js'],check=True)
js=open('/tmp/rapv/b/o.js').read(); b=base64.b64encode(gzip.compress(w,9)).decode()
out="/*! Rapier3D 0.19.3 (dimforge.com), licence Apache-2.0 */\n"+js.strip()+"\nglobalThis.__rapierGz='"+b+"';\n"
open('/home/claude/permis/rapier.js','w').write(out); print(len(js),len(out))
