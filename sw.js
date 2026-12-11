const CACHE = 'elder-health-final-v1.1';
const ASSETS = ["./index.html", "./demo.html", "./apple-touch-icon.png", "./icon-maskable.png", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./assets/images/theme_1.webp", "./assets/images/theme_2.webp", "./assets/images/theme_3.webp", "./assets/images/theme_4.webp", "./assets/images/theme_5.webp", "./assets/images/theme_6.webp", "./assets/images/theme_7.webp", "./assets/images/theme_8.webp", "./assets/images/theme_9.webp", "./assets/images/theme_10.webp", "./assets/images/theme_11.webp", "./assets/images/theme_12.webp", "./assets/images/theme_13.webp", "./assets/images/theme_14.webp", "./assets/images/theme_15.webp", "./assets/images/theme_16.webp", "./assets/images/theme_17.webp", "./assets/images/theme_18.webp", "./assets/images/theme_19.webp", "./assets/images/theme_20.webp"];
self.addEventListener('install', event => {event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate', event => {event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('elder-health-final-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch', event => {
 const request=event.request, url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin)return;
 if(request.mode==='navigate'){
  const page = new URL(url.pathname.endsWith('/demo.html') ? './demo.html' : './index.html', self.registration.scope);
  event.respondWith(fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(page,copy));}return response;}).catch(()=>caches.match(page)));return;
 }
 if(!ASSETS.some(p=>new URL(p,self.registration.scope).href===url.href))return;
 event.respondWith(caches.open(CACHE).then(async c=>(await c.match(request))||fetch(request)));
});
