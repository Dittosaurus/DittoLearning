const CACHE='dittolearning-v3';
const SHELL=['/','/index.html'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))) .then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET')return;event.respondWith(fetch(req).catch(()=>caches.match(req).then(r=>r||caches.match('/index.html'))))});
self.addEventListener('push',event=>{let payload={title:'DittoLearning',body:'Ada pengingat belajar untukmu.',url:'/dashboard'};try{payload=event.data?.json()||payload}catch{}event.waitUntil(self.registration.showNotification(payload.title,{body:payload.body,icon:'/vite.svg',badge:'/vite.svg',tag:`ditto-${payload.entityId||payload.url}`,data:{url:payload.url||'/dashboard'}}))});
self.addEventListener('notificationclick',event=>{event.notification.close();const url=event.notification.data?.url||'/dashboard';event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(clients=>{for(const client of clients){if('focus'in client&&'navigate'in client){client.navigate(url);return client.focus()}}return self.clients.openWindow(url)}))});
