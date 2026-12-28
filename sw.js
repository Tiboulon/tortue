// Hors connexion, uniquement pour ce dossier. Réseau d'abord, copie du téléphone sinon.
const V="tortue-e671d1af",F=["./","contenu.bin","mqtt.min.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("tortue-")&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!="GET"||!(u.origin==location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.host)))return;
 const net=(u.origin==location.origin?fetch(r.mode=="navigate"?u.href.split("#")[0]:r,{cache:"no-cache"}):fetch(r)).then(x=>{if(x.ok||x.type=="opaque"){const c=x.clone();caches.open(V).then(k=>k.put(r.mode=="navigate"?"./":r,c))}return x});
 e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,4000))]).catch(()=>caches.match(r.mode=="navigate"?"./":r).then(m=>m||net)))});
