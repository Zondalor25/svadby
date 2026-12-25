// Копия приложения в телефоне, чтобы оно открывалось без интернета. Страница всегда сначала берётся из сети, так приходят обновления.
const CACHE='svadby-5efb678c7a',FILES=['./','./apple-touch-icon.png','./icon-512.png','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('svadby-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(e.request.mode==='navigate')e.respondWith(fetch(new Request(e.request.url,{cache:'no-store'}),{signal:AbortSignal.timeout(5000)}).then(r=>{if(!r.ok)throw 0;return r}).catch(()=>caches.open(CACHE).then(c=>c.match('./')).then(r=>r||Response.error())));
 else e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
