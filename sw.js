const C='dj-estudio-v1';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png',
'fonts/dm-serif-display-latin-400-normal.woff2','fonts/dancing-script-latin-700-normal.woff2','fonts/nunito-sans-latin-600-normal.woff2','fonts/nunito-sans-latin-800-normal.woff2','fonts/nunito-sans-latin-900-normal.woff2',
'img/julia-clasica.webp','img/julia-navidad.webp','img/julia-anio-nuevo.webp','img/julia-enamorados.webp','img/julia-pascuas.webp','img/julia-patria.webp','img/julia-madre.webp','img/julia-tradicion.webp',
'img/ejemplo-pollo.jpg','img/ejemplo-empanadas.jpg','img/ejemplo-miga.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).catch(()=>{}));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{});return r;}).catch(()=>caches.match(e.request)));});
