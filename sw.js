/* Joseph Wharton offline support: network-first with cache fallback.
   Every page/script you open is cached, so the site works offline; your
   records live in localStorage and sync.js pushes them when you're back online. */
const CACHE="jw-offline-v1";
const CORE=["./","index.html","sync.html","assets/hub.css","assets/hub.js","assets/catalog.js","assets/sync.js",
 "term-3/","term-3/index.html","term-3/oidd-6140/","term-3/oidd-6140/index.html",
 "term-3/oidd-6140/dashboard/","term-3/oidd-6140/dashboard/index.html","term-3/oidd-6140/dashboard/data.js","term-3/oidd-6140/dashboard/app.js","term-3/oidd-6140/dashboard/long.js",
 "term-3/oidd-6140/pdfs/OIDD6140_Reading_Pack.pdf",
 "term-3/oidd-6110/","term-3/oidd-6110/learn/","term-3/oidd-6110/learn/index.html","term-3/oidd-6110/learn/engine.js","term-3/oidd-6110/cheat-sheet/"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));}return res;})
   .catch(()=>caches.match(r).then(m=>m||caches.match(r,{ignoreSearch:true})).then(m=>m||(r.mode==="navigate"?caches.match(u.pathname.replace(/[^/]*$/,"")+"index.html",{ignoreSearch:true}):undefined)).then(m=>m||new Response("Offline and not cached yet. Open this page once while online.",{status:503,headers:{"content-type":"text/plain"}}))));});
