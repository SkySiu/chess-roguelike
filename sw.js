/* Newest version when online, last played version when offline.
   Other games share this web address, so only this game's own caches are ever cleared. */
const PRE='chess-roguelike-',CACHE=PRE+'10',CORE=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const CDN=['cdnjs.cloudflare.com'],LIB='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE).then(()=>c.add(LIB).catch(()=>{}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PRE)&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const keep=(q,r)=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(CACHE).then(k=>k.put(q,c))}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(CDN.includes(u.hostname))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>keep(q,r))));
 else if(u.origin===location.origin)e.respondWith(fetch(q).then(r=>keep(q,r)).catch(()=>caches.match(q,{ignoreSearch:true})))});
