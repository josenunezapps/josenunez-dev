// Generado por armar.mjs. Guarda el juego para que funcione sin internet.
const V='senal-perdida-1bbebf4dd4',L=["d_arena.jpg","d_grava.jpg","d_hielo.jpg","d_roca.jpg","estrellas.json","fuentes/saira-condensed-latin-600-normal.woff2","fuentes/saira-latin-400-normal.woff2","fuentes/saira-latin-500-normal.woff2","fuentes/saira-latin-600-normal.woff2","icono-192.png","icono-512.png","./","juego.js","jupiter.jpg","lander.glb","manifest.webmanifest","neptuno.jpg","obrero.js","rover.glb","saturno.jpg","station.glb","tierra.jpg","wheel.glb"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(L.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('senal-perdida-')&&x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(registration.scope))return;
 if(r.mode=='navigate'){e.respondWith(fetch(r).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))));return}
 e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true})).then(x=>x||fetch(r)))});
