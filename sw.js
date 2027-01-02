const C='stock-v55',IMG='stock-img2';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','lib/html5-qrcode.min.js','lib/xlsx.core.min.js','lib/qrcode.js','lib/zxing.min.js','lib/firebase-app-compat.js','lib/firebase-auth-compat.js','lib/firebase-firestore-compat.js','lib/pdf.min.js','lib/pdf.worker.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==IMG).map(x=>caches.delete(x)))));self.clients.claim()});
/* miniaturas de Open Food Facts: se guardan al verlas para que se vean sin cobertura */
const trim=async c=>{const k=await c.keys();if(k.length>4000)for(const r of k.slice(0,500))await c.delete(r)};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method==='GET'&&u.origin!==location.origin&&e.request.destination==='image'&&/(^|\.)openfoodfacts\.(org|net)$/.test(u.hostname)){
    e.respondWith(caches.open(IMG).then(c=>c.match(e.request).then(h=>h||fetch(u.href,{mode:'cors',credentials:'omit'}).catch(()=>fetch(e.request)).then(r=>{if(r.ok){c.put(e.request,r.clone()).then(()=>trim(c)).catch(()=>{})}return r}).catch(()=>h||Response.error()))));return}
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
