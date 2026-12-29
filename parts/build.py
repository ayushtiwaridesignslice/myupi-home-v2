#!/usr/bin/env python3
"""Assemble home-app/index.html and sw.js from parts/. Run: python3 parts/build.py"""
import json, os, hashlib
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda f: open(os.path.join(D, 'parts', f), encoding='utf-8').read()

assets = sorted(
    os.path.relpath(os.path.join(r, f), D)
    for r, _, fs in os.walk(os.path.join(D, 'assets')) for f in fs if not f.startswith('.'))

html = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover">
<title>MyUPI Home v2</title>
<meta name="description" content="Playable MyUPI Home mock-up inside five host apps: slice, Paytm, PhonePe, Navi and BHIM, in light and dark, with and without cards, plus Autopay and UPI transactions.">
<meta name="theme-color" content="#FAF3F8">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="MyUPI v2">
<meta name="color-scheme" content="light dark">
<script>/* paint the theme colour before first frame: iOS fills the home-indicator band with the html background */
(function(){{var m;try{{var h=location.hash.slice(1).split('/')[2];m=(h==='dark'||h==='light')?h:(JSON.parse(localStorage.getItem('myupi-home-state'))||{{}}).m}}catch(e){{}}
if(m!=='dark'&&m!=='light')m=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
var d=document.documentElement,c=m==='dark'?'#090b0c':'#fff';d.style.backgroundColor=c;d.style.colorScheme=m;}})();</script>
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Rubik:ital,wght@0,400;0,500;1,400&family=Space+Grotesk:wght@500&family=Darker+Grotesque:wght@600&family=Roboto:ital,wght@0,400;0,600;0,800;1,700&display=swap" rel="stylesheet">
<style>
{P('phone.css')}
{P('app.css')}
{P('flows-shell.css')}
{P('flows.css')}
{P('flows-sp.css')}
{P('flows-vp.css')}
{P('flows-ss.css')}
{P('flows-cm.css')}
{P('flows-ai.css')}
</style>
</head>
<body>
<main id="stage"><p class="cap"><b>MyUPI Home · v2</b><span>Tap the logo to switch app, layout or theme</span></p></main>
<div class="scrim" id="scrim"></div>
<div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-labelledby="sh-t" aria-hidden="true">
  <div class="grab"></div>
  <h2 id="sh-t">Preview</h2>
  <p class="sd">Pick the host app, layout and theme.</p>
  <div class="grp"><div class="gl">App</div><div class="hosts"></div></div>
  <div class="grp"><div class="gl">Logo</div><div class="seg2"><button data-k="lg" data-v="v1">V1</button><button data-k="lg" data-v="v2">V2</button></div></div>
  <div class="grp"><div class="gl">Logo V2 tagline font</div><div class="seg2"><button data-k="lf" data-v="space">Space Grotesk</button><button data-k="lf" data-v="darker">Darker Grotesque</button></div></div>
  <div class="grp"><div class="gl">Transaction list item</div><div class="seg2"><button data-k="t" data-v="v1">V1</button><button data-k="t" data-v="v2">V2</button></div></div>
  <div class="grp"><div class="gl">Theme</div><div class="seg2"><button data-k="m" data-v="light">Light</button><button data-k="m" data-v="dark">Dark</button></div></div>
  <div class="grp"><div class="gl">Zomato payment in Transactions</div><div class="seg2 three"><button data-k="z" data-v="ok">Success</button><button data-k="z" data-v="failed">Failed</button><button data-k="z" data-v="pending">Pending</button></div></div>
  <button class="done">Done</button>
</div>
<div class="hint" id="hint" role="status">Tap the logo to switch app, layout or theme</div>
<script>
const ASSETS={json.dumps(assets)};
{P('phone.js')}
{P('flows.js')}
{P('flows-ap.js')}
{P('flows-sp.js')}
{P('flows-vp.js')}
{P('flows-ss.js')}
{P('flows-cm.js')}
{P('flows-ai.js')}
{P('flows-ui.js')}
{P('app.js')}
</script>
</body>
</html>
'''
open(os.path.join(D, 'index.html'), 'w', encoding='utf-8').write(html)

shell = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png']
ver = hashlib.sha1((html + ''.join(assets) + open(os.path.join(D, 'manifest.webmanifest'), encoding='utf-8').read()).encode()).hexdigest()[:10]
sw = f'''const V='myupi-home-{ver}';
const PRE={json.dumps(shell + assets)};
self.addEventListener('install',e=>{{e.waitUntil(caches.open(V).then(c=>c.addAll(PRE)));self.skipWaiting();}});
self.addEventListener('activate',e=>{{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));}});
self.addEventListener('fetch',e=>{{
  const r=e.request; if(r.method!=='GET') return;
  if(r.mode==='navigate'){{e.respondWith(fetch(r,{{cache:'no-store'}}).then(res=>{{const c=res.clone();caches.open(V).then(x=>x.put('index.html',c));return res;}}).catch(()=>caches.match('index.html')));return;}}
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{{if(res.ok||res.type==='opaque'){{const c=res.clone();caches.open(V).then(x=>x.put(r,c));}}return res;}})));
}});
'''
open(os.path.join(D, 'sw.js'), 'w', encoding='utf-8').write(sw)
print('built', len(assets), 'assets, cache', ver)
