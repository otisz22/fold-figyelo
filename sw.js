// Föld-figyelő – csak a program saját fájljait és könyvtárait tárolja; térképcsempéket nem.
const V='ff-v2';
const SHELL=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png',
 'https://unpkg.com/maplibre-gl@5.6.0/dist/maplibre-gl.js','https://unpkg.com/maplibre-gl@5.6.0/dist/maplibre-gl.css',
 'https://cdn.jsdelivr.net/npm/satellite.js@5.0.0/dist/satellite.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const u=e.request.url;
 if(e.request.method!=='GET'||!SHELL.some(s=>u===new URL(s,self.registration.scope).href))return;
 // hálózat előnyben (friss verzió), offline esetén a tárolt példány
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
});
