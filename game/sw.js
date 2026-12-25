const CACHE='borsuk-game-pwa-470-release-hotfix1';
const CORE=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const OPTIONAL=['./LICENSE.txt','/analytics.js'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE);await Promise.allSettled(OPTIONAL.map(p=>c.add(p)));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('borsuk-game-pwa-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||(!u.pathname.startsWith(new URL('./',self.location).pathname)&&u.pathname!=='/analytics.js'))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request);if(r.ok&&e.request.mode==='navigate'){try{await c.put('./index.html',r.clone());}catch{}}if(r.ok)return r;return (await c.match(e.request.mode==='navigate'?'./index.html':e.request))||r;}catch{ return (await c.match(e.request.mode==='navigate'?'./index.html':e.request))||new Response('Offline',{status:503});}})());});
