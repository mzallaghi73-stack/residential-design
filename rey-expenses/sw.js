self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{
  const list=await clients.matchAll({type:'window',includeUncontrolled:true});
  for(const client of list){
   if('focus' in client){await client.focus();client.postMessage({type:'OPEN_PENDING_REVIEWS'});return;}
  }
  await clients.openWindow('./');
 })());
});
