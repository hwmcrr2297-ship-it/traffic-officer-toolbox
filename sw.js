const base = self.registration.scope;
const prefix = 'traffic-toolbox:' + base + ':';
const version = prefix + '0.17';
const files = ['index.html','manifest.json','icon-192.png','icon-512.png','map/area.jpg','map/leaflet.js','map/leaflet.css','map/images/layers.png','map/images/layers-2x.png','map/images/marker-icon.png','map/images/marker-icon-2x.png','map/images/marker-shadow.png'].map(path=>new URL(path,base).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(files.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==version)await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const u=new URL(event.request.url);
 if(event.request.method!=='GET'||u.origin!==location.origin)return;
 const path=u.origin+u.pathname;
 const file=path===base?files[0]:path;
 if(!files.includes(file))return;
 event.respondWith((async()=>{
 const cache=await caches.open(version);
 const hit=await cache.match(file);
 return hit||fetch(event.request);
 })());
});
