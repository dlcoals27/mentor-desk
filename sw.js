// Mentor Desk: show the notifications the Mac sends. Nothing is cached or stored here.
self.addEventListener("install", function(){ self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener("push", function(e){
  var d={}; try{ d=e.data?e.data.json():{}; }catch(_){ d={body:e.data?e.data.text():""}; }
  e.waitUntil(self.registration.showNotification(d.title||"Mentor Desk", {body:d.body||"", icon:"icon-180.png", tag:d.title||"mentor"}));
});
self.addEventListener("notificationclick", function(e){
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:"window", includeUncontrolled:true}).then(function(list){
    for(var i=0;i<list.length;i++){ if("focus" in list[i]) return list[i].focus(); }
    return self.clients.openWindow("./");
  }));
});
