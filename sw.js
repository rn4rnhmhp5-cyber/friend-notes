// 有網路時拿最新版（最多等 3 秒），沒網路就用手機裡存好的版本。
const C='friend-notes-app',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  const nav=r.mode==='navigate',k=nav?'./':r;
  const net=fetch(nav?new Request('./',{cache:'no-cache'}):r).then(async x=>{if(x.ok)await(await caches.open(C)).put(k,x.clone());return x});
  const old=caches.open(C).then(c=>c.match(k));e.waitUntil(net.catch(()=>{}));
  e.respondWith(nav?Promise.race([net.catch(()=>null),new Promise(f=>setTimeout(f,3000))]).then(async x=>x||await old||net):old.then(x=>x||net))});
