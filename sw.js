/* أثر محمد منير — service worker */
const VERSION='athar-mounir-v2';
const CORE=['./','./index.html','./docs.html','./data.json','./manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(VERSION).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
if(u.hostname.endsWith('everyayah.com')||u.hostname.endsWith('mp3quran.net')){e.respondWith(caches.open(VERSION+'-audio').then(c=>c.match(r).then(h=>h||fetch(r).then(res=>{try{c.put(r,res.clone());}catch(_){}return res;}).catch(()=>h||new Response('',{status:504}))));return;}
e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{if(res.ok&&u.origin===location.origin){const cl=res.clone();caches.open(VERSION).then(c=>c.put(r,cl));}return res;}).catch(()=>caches.match('./index.html'))));});
