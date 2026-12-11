const base='tle404-'+self.registration.scope+'-',name=base+'da23a0f555ac57',files=["./","index.html","ui.css","manifest.webmanifest","THIRD_PARTY_NOTICES.md","eclipse.js","media/0.mp3","media/1.mp3","media/10.mp3","media/11.mp3","media/12.mp3","media/192.png","media/2.mp3","media/3.mp3","media/4.mp3","media/5.mp3","media/512.png","media/6.mp3","media/7.mp3","media/8.mp3","media/9.mp3","media/icon.svg","media/night.webp","media/text.woff2","media/title.woff2"]
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'})))))
self.onactivate=e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(base)&&k!==name)await caches.delete(k);await clients.claim()})())
self.onfetch=e=>{
 let q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
 let c=await caches.open(name),r=await c.match(q,{ignoreSearch:true})
 if(!r){let n=await fetch(q);if(n.ok&&n.status===200&&files.some(f=>new URL(f,self.registration.scope).href===q.url))await c.put(q,n.clone());return n}
 const range=q.headers.get('range')
 if(!range)return r
 const m=/^bytes=(\d+)-(\d*)$/.exec(range);if(!m)return r
 let a=await r.arrayBuffer(),lo=+m[1],hi=m[2]?Math.min(+m[2],a.byteLength-1):a.byteLength-1
 if(lo>hi)return new Response(null,{status:416})
 return new Response(a.slice(lo,hi+1),{status:206,headers:{'Content-Range':'bytes '+lo+'-'+hi+'/'+a.byteLength,'Content-Length':String(hi-lo+1),'Content-Type':r.headers.get('Content-Type'),'Accept-Ranges':'bytes'}})
 })())
}