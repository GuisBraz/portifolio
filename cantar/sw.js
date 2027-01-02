// Guarda o app no aparelho. Ao mudar qualquer arquivo, aumente o número da versão.
const V='cantar-app-12',ARQ=['./','index.html','manifest.json','inter.woff2','mono.woff2','avatar.png','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ARQ.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('cantar-app-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?c.match('index.html').then(i=>i||fetch(r)):fetch(r)))))});
