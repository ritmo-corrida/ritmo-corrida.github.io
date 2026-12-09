// RITMO: funciona offline (o app abre mesmo sem internet)
const C='ritmo-v13',CORE=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','https://unpkg.com/leaflet@1.9.4/dist/leaflet.css','https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  // rádios, clima e mapas sempre pela rede
  if(/radio-browser|open-meteo|bigdatacloud|basemaps|tile/.test(u.hostname)||r.destination==='audio')return;
  e.respondWith(fetch(r).then(res=>{if(res.ok&&(u.origin===location.origin||/unpkg|fonts\.g/.test(u.hostname))){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(c=>c.length?c[0].focus():self.clients.openWindow('./')))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
