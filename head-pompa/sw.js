// Menyimpan kalkulator di perangkat supaya bisa dibuka tanpa sinyal.
// Naikkan angka versi kalau daftar file berubah.
const V='head-pompa-v1';
const FILES=['./','ikon.svg','manifest.webmanifest','../assets/fonts/saira.woff2','../assets/fonts/hanken-grotesk.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('head-pompa-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const kunci=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(V).then(async c=>{
    const ada=await c.match(kunci);
    const baru=fetch(e.request).then(r=>{if(r.ok)c.put(kunci,r.clone());return r});
    if(!ada)return baru;
    e.waitUntil(baru.catch(()=>{}));
    return ada;
  }));
});
