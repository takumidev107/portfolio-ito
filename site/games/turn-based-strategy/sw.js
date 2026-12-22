const CACHE='crownbound-v2-0ed0b7a0efbff444';
const FILES=["./assets/ai.worker-DR7G_JbW.js","./assets/animations.json","./assets/audio/bgm-battle.m4a","./assets/audio/bgm-boss.m4a","./assets/audio/bgm-danger.m4a","./assets/audio/bgm-result.m4a","./assets/audio/bgm-title.m4a","./assets/audio/jingle-lose.m4a","./assets/audio/jingle-win.m4a","./assets/audio/sfx-attack.m4a","./assets/audio/sfx-capture.m4a","./assets/audio/sfx-confirm.m4a","./assets/audio/sfx-destroy.m4a","./assets/audio/sfx-error.m4a","./assets/audio/sfx-hit.m4a","./assets/audio/sfx-level.m4a","./assets/audio/sfx-miss.m4a","./assets/audio/sfx-move.m4a","./assets/audio/sfx-recruit.m4a","./assets/audio/sfx-select.m4a","./assets/audio/sfx-supply.m4a","./assets/index-COcWZZwc.js","./assets/index-D4WpBTZ-.css","./assets/portraits.png","./assets/structures.png","./assets/terrain-variants.png","./assets/terrain.png","./assets/title.png","./assets/units-back.png","./assets/units-east.png","./assets/units.png","./en/index.html","./favicon.svg","./index.html"];
const URLS=new Set(FILES.map(file=>new URL(file,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('crownbound-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url),navigation=event.request.mode==='navigate';
  if(event.request.method!=='GET'||url.origin!==location.origin||!url.href.startsWith(self.registration.scope)||(!navigation&&!URLS.has(url.href)))return;
  event.respondWith((async()=>{
    try{return await fetch(event.request);}
    catch{
      const cache=await caches.open(CACHE);
      // Only our versioned static assets are cached. Preview servers may vary CORS
      // headers by Origin even though the same-origin asset bytes are identical.
      const entry=url.pathname.startsWith(new URL('./en/',self.registration.scope).pathname)?'./en/index.html':'./index.html';
      return await cache.match(navigation?new URL(entry,self.registration.scope).href:event.request,{ignoreVary:true})||Response.error();
    }
  })());
});
