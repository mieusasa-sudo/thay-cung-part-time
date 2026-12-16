// Prettie Bunnie service worker — network-first để luôn nhận bản mới, offline thì dùng bản đã lưu.
const CACHE='prettie-bunnie-v3';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.origin!==location.origin)return; // CDN MediaPipe/ComfyUI: để trình duyệt tự lo
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(k=>k.put(e.request,c));return r})
  .catch(()=>caches.match(e.request).then(r=>r||caches.match('./'))));
});
