/* Filo Vivo · service worker della demo: tiene sul telefono le schermate principali */
var V='filovivo-v1';
var CORE=['./','./index.html','./manifest.webmanifest','./favicon.svg','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./badge-96.png','../lib/u2.css','../lib/u2.js','../lib/qrcode.js','../lib/fonts/geologica-full-normal.woff2'];

self.addEventListener('install',function(e){
  e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}));
});

self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k!==V&&k.indexOf('filovivo-')===0}).map(function(k){return caches.delete(k)}));
  }).then(function(){return self.clients.claim()}));
});

self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET')return;
  var u=new URL(r.url);
  if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){
    /* pagina: prima la rete (per gli aggiornamenti), se non c'è la copia sul telefono */
    var net=fetch(r).then(function(res){
      if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put('./index.html',cp)})}
      return res;
    });
    var late=new Promise(function(ok){setTimeout(function(){caches.match('./index.html').then(function(h){if(h)ok(h)})},3500)});
    e.respondWith(Promise.race([net,late]).catch(function(){return caches.match('./index.html')}));
    return;
  }
  /* file: subito dalla copia, intanto si aggiorna in silenzio */
  var fresh=fetch(r).then(function(res){
    if(res&&res.ok&&res.type==='basic'){var cp=res.clone();return caches.open(V).then(function(c){return c.put(r,cp)}).then(function(){return res})}
    return res;
  });
  e.respondWith(caches.match(r).then(function(hit){return hit||fresh}));
  e.waitUntil(fresh.then(function(){},function(){}));
});

self.addEventListener('notificationclick',function(e){
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){
    for(var i=0;i<cs.length;i++){if('focus' in cs[i])return cs[i].focus()}
    return self.clients.openWindow('./?app=1&nointro#lavori');
  }));
});
