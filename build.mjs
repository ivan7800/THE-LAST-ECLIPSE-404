import { build } from 'esbuild'
import { readFileSync as file, writeFileSync as put, cpSync as copy, mkdirSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
const dest = 'dist/'
mkdirSync(dest, { recursive: true })
const files = ['index.html', 'ui.css', 'manifest.webmanifest', 'THIRD_PARTY_NOTICES.md', 'eclipse.js']
for (const f of files.slice(0, -1).concat('media')) copy(f, dest + f, { recursive: true })
await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  minify: true,
  outfile: dest + 'eclipse.js',
  legalComments: 'inline',
  target: 'es2021',
})
files.push(...readdirSync('media').map((x) => 'media/' + x))
const hash = createHash('sha256')
for (const f of files) hash.update(file(dest + f))
put(
  dest + 'sw.js',
  `const base='tle404-'+self.registration.scope+'-',name=base+'${hash.digest('hex').slice(0, 14)}',files=${JSON.stringify(['./', ...files])}
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'})))))
self.onactivate=e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(base)&&k!==name)await caches.delete(k);await clients.claim()})())
self.onfetch=e=>{
 let q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
 let c=await caches.open(name),r=await c.match(q,{ignoreSearch:true})
 if(!r){let n=await fetch(q);if(n.ok&&n.status===200&&files.some(f=>new URL(f,self.registration.scope).href===q.url))await c.put(q,n.clone());return n}
 const range=q.headers.get('range')
 if(!range)return r
 const m=/^bytes=(\\d+)-(\\d*)$/.exec(range);if(!m)return r
 let a=await r.arrayBuffer(),lo=+m[1],hi=m[2]?Math.min(+m[2],a.byteLength-1):a.byteLength-1
 if(lo>hi)return new Response(null,{status:416})
 return new Response(a.slice(lo,hi+1),{status:206,headers:{'Content-Range':'bytes '+lo+'-'+hi+'/'+a.byteLength,'Content-Length':String(hi-lo+1),'Content-Type':r.headers.get('Content-Type'),'Accept-Ranges':'bytes'}})
 })())
}`,
)
console.log('Web ready:', files.length, 'resources')
for (const f of ['sw.js', 'eclipse.js']) copy(dest + f, f)
