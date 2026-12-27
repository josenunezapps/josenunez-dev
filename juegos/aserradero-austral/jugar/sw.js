// Guarda el juego para que abra rápido y también sin internet. Si cambian archivos de p1/, renombrar la carpeta y subir la versión.
const C='aserradero-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('aserradero-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL('./',location).pathname))return;
 const put=r=>{if(r.ok&&r.status===200&&!r.redirected){const c=r.clone();caches.open(C).then(k=>k.put(q,c)).catch(()=>{})}return r};
 if(u.pathname.includes('/p1/'))e.respondWith(caches.match(q).then(m=>m||fetch(q).then(put)));
 else e.respondWith(fetch(q).then(put).catch(()=>caches.match(q,{ignoreSearch:true}).then(m=>m||Response.error())))});
