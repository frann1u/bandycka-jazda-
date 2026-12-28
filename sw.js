// Najpierw sieć (nowa wersja wczytuje się sama), bez internetu gra z pamięci telefonu.
const V='nocna-jazda-2',F=["./","icon-180.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('nocna-jazda-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const key=e.request.mode==='navigate'?'./':e.request;
 const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(V);await c.put(key,r.clone())}return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith((async()=>{const old=await caches.match(key,{ignoreSearch:true});if(!old)return net;
  return Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old),3500))])})());
});
