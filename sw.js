// 離線可用：先給手機裡存好的版本，有網路時在背景更新，下次打開就是新版。
const C='friend-notes-app',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  const k=r.mode==='navigate'?'./':r,net=fetch(r).then(async x=>{if(x.ok)await(await caches.open(C)).put(k,x.clone());return x});
  e.waitUntil(net.catch(()=>{}));e.respondWith(caches.open(C).then(c=>c.match(k)).then(x=>x||net))});
