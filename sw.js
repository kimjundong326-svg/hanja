const V='hanja-v32',F='hanja-font';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('hanja-')&&k!==V&&k!==F).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  if(r.mode==='navigate'){ // 최신 버전 우선, 인터넷 없으면 저장본
    e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();e.waitUntil(caches.open(V).then(c=>c.put('./index.html',cp)))}return res}).catch(()=>caches.match('./index.html')));return}
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(new URL(r.url).hostname);
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();e.waitUntil(caches.open(font?F:V).then(c=>c.put(r,cp)))}return res})))});
