const V="aria-9646b4753c",F=["./", "index.html", "manifest.webmanifest", "jsqr.js", "qr.html", "icon-180.png", "icon-192.png", "icon-512.png", "maskable-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("aria-")&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* réseau d'abord (3 s maximum), copie locale sinon */
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
 if(e.request.method!=="GET"||u.origin!==location.origin||!u.pathname.startsWith(new URL("./",location).pathname))return;
 e.respondWith((async()=>{const c=await caches.open(V),cle=u.origin+u.pathname;
  const copie=await c.match(cle)||(e.request.mode==="navigate"&&u.pathname.endsWith("/")?await c.match("index.html"):undefined);
  const stop=new AbortController(),t=copie?setTimeout(()=>stop.abort(),3000):0;
  try{const r=await fetch(e.request.url,{signal:stop.signal,cache:"no-cache"});
   if(r.ok){const corps=await r.blob(),neuf=()=>new Response(corps,{status:r.status,headers:r.headers});await c.put(cle,neuf());return neuf()}
   return copie||r}
  catch(x){return copie||(e.request.mode==="navigate"&&await c.match("index.html"))||Response.error()}
  finally{clearTimeout(t)}})())});
