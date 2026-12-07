/* HORDEFALL offline worker. The game page is fetched fresh whenever there is a connection (so a new version
   arrives on the next start) and served from the cache when there is none. On a slow connection the cached page
   shows after 4 s, but the download goes on and replaces it, so the next start has the new version (0.6.0).
   Icons and fonts come from the cache. */
const CACHE='hordefall-0.10.3',FONTS='hordefall-fonts';
const CORE=['./','./index.html','./manifest.webmanifest','./icons/apple-touch-icon.png','./icons/icon-192.png','./icons/icon-512.png','./icons/favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
/* the game's fonts (Latin letters only) are fetched into the cache once, so the app keeps its look offline */
const FONT_CSS='https://fonts.googleapis.com/css2?family=Archivo+Black&family=Montserrat:wght@300;500;600;700;800&display=swap';
async function warmFonts(){try{const c=await caches.open(FONTS);if(await c.match(FONT_CSS,{ignoreVary:true}))return;
  const r=await fetch(FONT_CSS);if(!r.ok)return;const css=await r.clone().text();
  const urls=css.split('/* ').filter(b=>/^latin(-ext)? \*\//.test(b)).flatMap(b=>[...b.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]));
  await Promise.all(urls.map(u=>fetch(u).then(x=>x.ok?c.put(u,x):0).catch(()=>{})));await c.put(FONT_CSS,r)}catch(e){}}
self.addEventListener('activate',e=>{e.waitUntil(warmFonts());e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('hordefall-')&&k!==CACHE&&k!==FONTS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
/* the network copy of the page; whenever it arrives (even after the 4 s fallback) it goes into the cache */
function fresh(req,e){const net=fetch(req.url,{cache:'no-store',credentials:'same-origin'}).then(r=>{if(!r.ok)throw 0;return r});
  e.waitUntil(net.then(r=>{const copy=r.clone();return caches.open(CACHE).then(c=>c.put('./index.html',copy))}).catch(()=>{}));
  return new Promise((ok,no)=>{const t=setTimeout(no,4000);net.then(r=>{clearTimeout(t);ok(r)},()=>{clearTimeout(t);no()})})}
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);
  if(req.mode==='navigate'){
    e.respondWith(fresh(req,e).catch(()=>caches.match('./index.html').then(r=>r||caches.match('./'))));return}
  if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.open(FONTS).then(c=>c.match(req,{ignoreVary:true}).then(hit=>{const net=fetch(req).then(r=>{if(r.ok||r.type==='opaque')c.put(req,r.clone());return r}).catch(()=>hit);return hit||net})));return}
  if(url.origin===location.origin)e.respondWith(caches.match(req).then(hit=>hit||fetch(req)))});
