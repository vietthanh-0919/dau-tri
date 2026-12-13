const V='dautri-v10';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./chars/mac.webp','./chars/luu.webp','./chars/truc.webp','./chars/ho.webp','./chars/suong.webp','./chars/lam.webp',...['luu','mac','truc','ho','suong','lam'].map(k=>'./chars/army/'+k+'/tok.webp')];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!/^https?:/.test(r.url))return;
 e.respondWith(fetch(r).then(res=>{if(res&&(res.ok||res.type=='opaque')){const cl=res.clone();caches.open(V).then(c=>c.put(r,cl)).catch(()=>{})}return res})
  .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode=='navigate'?caches.match('./index.html'):undefined))))});
