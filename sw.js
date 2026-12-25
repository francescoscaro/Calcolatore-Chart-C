const CACHE='chartc-v2';
const ASSETS=[
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './icon-192-maskable.png',
  './icon-512-maskable.png'
];

self.addEventListener('install',event=>{
  event.waitUntil(
    caches.open(CACHE)
      .then(cache=>cache.addAll(ASSETS))
      .then(()=>self.skipWaiting())
  );
});

self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;

  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);

    // Pagine: prima la rete (contenuto sempre aggiornato), cache come fallback offline.
    if(req.mode==='navigate'){
      try{
        const fresh=await fetch(req);
        if(fresh&&fresh.ok)cache.put(req,fresh.clone());
        return fresh;
      }catch(e){
        const cached=await cache.match(req,{ignoreSearch:true})
          ||await cache.match('./index.html')
          ||await cache.match('./');
        if(cached)return cached;
        return new Response('Offline',{status:503,statusText:'Offline'});
      }
    }

    // Asset statici: prima la cache, aggiornamento in background quando c'è rete.
    const cached=await cache.match(req,{ignoreSearch:true});
    const network=fetch(req).then(res=>{
      if(res&&res.ok)cache.put(req,res.clone());
      return res;
    }).catch(()=>null);

    if(cached){
      event.waitUntil(network);
      return cached;
    }
    const res=await network;
    if(res)return res;
    return new Response('',{status:504,statusText:'Offline'});
  })());
});
