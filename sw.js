// Вход Б — инсталиране на телефона (28.12.2026).
// Страницата ВИНАГИ се взима от мрежата (без стар кеш), затова ново качване на index.html се вижда веднага.
// Запазва се само последната страница, за да се отвори порталът и при липса на интернет. Данните (суми, плащания)
// идват от Apps Script с POST — те не минават оттук и НЕ се пазят на телефона.
var CACHE = 'vhodB-page-1';

self.addEventListener('install', function(){ self.skipWaiting(); });

self.addEventListener('activate', function(e){
  // Трите портала са на един адрес (github.io) — чистим само своите стари кешове.
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k.indexOf('vhodB-') === 0 && k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

self.addEventListener('fetch', function(e){
  if (e.request.mode !== 'navigate') return; // всичко друго — както без този файл
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(function(res){
    if (res.ok) { var copy = res.clone(); e.waitUntil(caches.open(CACHE).then(function(c){ return c.put('./', copy); })); }
    return res;
  }).catch(function(){
    return caches.open(CACHE).then(function(c){ return c.match('./'); }).then(function(hit){ return hit || Response.error(); });
  }));
});
