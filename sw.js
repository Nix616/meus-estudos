/* busca sempre a versão mais nova; sem internet, usa a última guardada */
const C='estudos',A=["./", "index.html", "nuvem.json", "app.webmanifest", "icone-192.png", "icone-512.png", "figtree-latin-ext-wght-normal.woff2", "figtree-latin-wght-normal.woff2", "conteudo/indice.json", "conteudo/adm.json", "conteudo/lai.json", "conteudo/lgpd.json", "conteudo/licitacoes.json", "conteudo/planos.json", "conteudo/revisao.json"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(u.pathname,k)))}return r}).catch(async()=>await caches.match(u.pathname,{ignoreSearch:true})||await caches.match(e.request,{ignoreSearch:true})||Response.error()))});
