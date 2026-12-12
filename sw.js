/* Offline cache. Shell files: show the saved copy now, refresh in the background. Crag data files have a content hash in their name, so they are cached for good. */
const SHELL="shell-74f67857",DATA="crag-data";
const ASSETS=["./","index.html","crags/index.js","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==SHELL&&k!==DATA).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin)return;
  const m=u.pathname.match(/\/crags\/([^\/]+)\.([0-9a-f]{8})\.js$/);
  if(m){e.respondWith(caches.open(DATA).then(async c=>{
    const hit=await c.match(r);if(hit)return hit;
    const res=await fetch(r);
    /* a new data file for this crag: drop the old data file and the old photos (their names carry a content hash) */
    if(res&&res.ok){for(const k of await c.keys()){const p=new URL(k.url).pathname,km=p.match(/\/crags\/([^\/]+)\.[0-9a-f]{8}\.js$/);if((km&&km[1]===m[1])||p.includes("/crags/"+m[1]+"/"))await c.delete(k)}await c.put(r,res.clone())}
    return res}));return}
  if(/\/crags\/[^\/]+\/[^\/]+\.[0-9a-f]{8}\.(jpg|jpeg|png|webp)$/.test(u.pathname)){e.respondWith(caches.open(DATA).then(async c=>{
    const hit=await c.match(r);if(hit)return hit;
    const res=await fetch(r);if(res&&res.ok)c.put(r,res.clone());return res}));return}
  e.respondWith(caches.open(SHELL).then(async c=>{
    const hit=await c.match(r,{ignoreSearch:true});
    const net=fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}
    const res=await net;
    return res||(r.mode==="navigate"?c.match("index.html"):Response.error());
  }));
});
