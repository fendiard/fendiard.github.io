// Menyimpan kalkulator di perangkat supaya bisa dibuka tanpa sinyal.
// Naikkan angka versi setiap kali isi file berubah.
const V='head-pompa-v8';
const FILES=['./','rumus/','tiga-d.js','overpass.woff2','simbol.woff2','ikon.svg','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('head-pompa-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Halaman: coba jaringan dulu paling lama 2,5 detik, lalu pakai simpanan. File lain: simpanan dulu.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.mode==='navigate'){
    e.respondWith((async()=>{
      const c=await caches.open(V),kunci=/\/rumus\/(index\.html)?$/.test(new URL(e.request.url).pathname)?'rumus/':'./',ada=await c.match(kunci);
      const baru=fetch(e.request).then(r=>{if(r.ok)c.put(kunci,r.clone());return r});
      if(!ada)return baru;
      e.waitUntil(baru.catch(()=>{}));
      return Promise.race([baru.catch(()=>ada),new Promise(r=>setTimeout(()=>r(ada),2500))]);
    })());
    return;
  }
  e.respondWith(caches.open(V).then(async c=>(await c.match(e.request))||fetch(e.request)));
});
