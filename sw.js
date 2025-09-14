const CACHE_NAME = "invite-hub-v1";
const CORE = ["./","./index.html","./manifest.json","./icons/icon-192.png","./icons/icon-512.png","./apple-touch-icon.png","./favicon-32.png"];
self.addEventListener("install", e=>{ e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(CORE))); self.skipWaiting(); });
self.addEventListener("activate", e=>{ e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>k===CACHE_NAME?null:caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e=>{
  const req=e.request;
  if(req.mode==="navigate"){
    e.respondWith(fetch(req).then(r=>{const copy=r.clone(); caches.open(CACHE_NAME).then(c=>c.put(req,copy)); return r;}).catch(()=>caches.match("./index.html")));
  }else{
    e.respondWith(caches.match(req).then(r=>r||fetch(req)));
  }
});
