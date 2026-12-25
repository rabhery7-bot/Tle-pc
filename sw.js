const C="bacc-app-v2",G="https://www.gstatic.com/firebasejs/13.5.1/firebase-",P="https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/legacy/build/pdf";
const BASE=["./","index.html","inscription.html","icone.png",G+"app.js",G+"auth.js",G+"firestore.js",P+".min.js",P+".worker.min.js"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(BASE.map(u=>c.add(u)))))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{
 const r=e.request,u=r.url;
 const lib=u.startsWith(G)||u.startsWith(P),page=r.mode==="navigate"||BASE.slice(1,4).some(f=>u.endsWith("/"+f));
 if(r.method!=="GET"||!(lib||page))return;
 const net=()=>fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x});
 e.respondWith(lib?caches.match(r).then(x=>x||net()):net().catch(()=>caches.match(r,{ignoreSearch:true})));
});
