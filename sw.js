// Only the public offline screen is cached. Never cache Auth/API requests or user data.
const CACHE='nagrikone-offline-v1';
const offline=new URL('offline.html',self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.add(offline))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('nagrikone-offline-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||request.mode!=='navigate'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 event.respondWith(fetch(request).catch(async()=>{const response=await caches.match(offline);return response||new Response('You are offline. Please reconnect.',{status:503,headers:{'Content-Type':'text/plain'}})}));
});
