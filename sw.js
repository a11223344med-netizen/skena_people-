const F=['./','index.html','ui.css','ui.js','quran.js','extra.js','boost.js','more.js','names.js','week.js','theme.js','v1.js','public.js','adhkar.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('s').then(c=>c.addAll(F)))});
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.status==200||r.type=='opaque'){const c=r.clone();caches.open('s').then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
