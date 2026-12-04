const key='nexo-static-v3'
const assets=['./','index.html','app.webmanifest','app.js?v=3','data.js','icons.js','style.css?v=3',...['180.png','192.png','512.png','alpha.png','mark.svg','word.svg','400.woff2','700.woff2','3.jpg','4.jpg','5.jpg','6.jpg','7.jpg','8.jpg'].map(x=>'media/'+x)]
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(assets.map(url=>new Request(url,{cache:"reload"}))).then(()=>self.skipWaiting()))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('nexo-static-')&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{if(e.request.url.startsWith(self.registration.scope)&&!e.request.url.endsWith('.mp4'))e.respondWith(caches.open(key).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))})
