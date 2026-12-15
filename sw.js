'use strict'
// Subpath installs share an origin. Partition caches by exact scope as well
// as version, and keep a verified runtime across course-only updates.
const files={"app.css":"33ab2f2fdb003d4601b6c3848a6bce96462bb471fbfc062801c12788f9c4e2d9","app.js":"1cf705b3c17c0f9ad3b55eee8a20b2040df7ed2f4fdc04a8e685566977e478eb","assets/blackout.svg":"b11ea914fa6c3c8fc0d49431742054e2d15769c4eb37b6af14cf937ea518e794","assets/byte.svg":"5ced79d6ccac76c6b44da0505753b7061df0f9066f49b9f89a1ab8f93635323a","assets/dm-sans.woff2":"9fea608a947e67020c33cad9a6fe3d60c54119dfb8cff87768a8117a15ed7543","assets/follow.svg":"a6f11b0073fbc486f7042350d38fcffd8379d476300cd64d6005c395c71fbb4f","assets/ibm-plex-mono.woff2":"7ced53420784c93cecccb7c27237594f0e41e5a7990581565f0aef8eda9e9d2f","assets/icon-180.png":"707c3231a9e8809b35aa1bb49a72f7b986e04619a46c9d247e5390c19c907ccd","assets/icon-192.png":"e47dcbafd3d5d8258309a2c22fc3666860b89263dbafc2a08fad3cb61636baaf","assets/icon-512.png":"e8999a8a99dbfbd8aa042122c834acdc1c0c19472e8ea5ef4a10ff9a3b87798e","assets/icon-maskable.png":"658b2c33718a72a1c761830d1376a96f6d626c3f77fd346f3089336542b7bd24","assets/inbox.svg":"0567f65ef16c39ef714f4d68e6626dc49f768cd6fc2aa2ceafe30c7c7ac603ed","assets/mark.svg":"5fe0cc616bdf71461ef6c7c5c9b9a05eb29368df7441115fc0eef077474c81cb","assets/orbit.webp":"2b24e32efc9e236e706f1a438ee2bf3695178e9df9e11f2ca3ed61d528f48af7","assets/satellite.svg":"64357ea7885e5b47c9cc32769a9dca97a0792ef1d9b2d5c97f3c31b3248d7b8f","assets/space-grotesk.woff2":"0640890476fc1198ab4de571fb658de443c4d85b66466ec09534a8737ab1ce9d","index.html":"ba5c741081ef492a095ca386152084193c9a4e993ac0e3b3f72404f18cb6ffd2","manifest.webmanifest":"d035d15efd83d6a7fc4d04242bd0de3cc31bc3912cd7db2644c8dd9446e60135","runtime/pyodide-lock.json":"9c45b916001a750f4102fc287494f3eab215909c7535c626a20db80fd6333e2c","runtime/pyodide.asm.js":"6b4c90de5b7172873f04f21884d0e9d2274e305fe32116558fe3e4fbe3618d51","runtime/pyodide.asm.wasm":"a50dd1843f805a0b7c45b61037ee0d7b26dfe85efe0e18ef95a34ad24e401f5f","runtime/pyodide.js":"b4cb23a53aba19c221659b9fb40a2f18281d685691dc06647fb0afd0681baf98","runtime/python_stdlib.zip":"16611534726e5d8ac2bd8f926410b2dcb8d6f49aa24913463533b457a2115c16","runtime/sqlite3-1.0.0-cp312-cp312-pyodide_2024_0_wasm32.whl":"43061928762b03482676a1e11dcef99a003148e59fe914b6a3e41180c382cfc3","worker.js":"83a99b4ec6acce019f7f6fcb6007a280355b1cd1e7eb0daf65ad1cd9cd8f06b6"}, version="352b47c04016eb0c", runtimeVersion="27b5d5cb38e1e982"
const scope=self.registration.scope
const prefix='beat-byte:'+encodeURIComponent(scope)+':'
const core=prefix+'app:'+version, python=prefix+'py:'+runtimeVersion
const names=Object.keys(files)
const isPython=name=>name.startsWith('runtime/')
const cacheName=name=>isPython(name)?python:core
const absolute=name=>new URL(name,scope).href
const runtimeFiles=names.filter(isPython)
const appFiles=names.filter(name=>!isPython(name))
async function matches(response,name){
 if(!response||response.status!==200||response.redirected)return false
 const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',await response.arrayBuffer()))
 return Array.from(hash,n=>n.toString(16).padStart(2,'0')).join('')===files[name]
}
async function cacheVerified(bucket,name){
 const url=absolute(name)
 const response=await fetch(url,{cache:'no-store',credentials:'same-origin',redirect:'error'})
 if(!await matches(response.clone(),name))throw Error('File did not match the build: '+name)
 await bucket.put(url,response)
}
async function verify(bucket,group){
 for(const name of group){
  const url=absolute(name),response=await bucket.match(url)
  if(!response)return false
  if(!await matches(response,name)){
   await bucket.delete(url)
   return false
  }
 }
 return true
}
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const bucket=await caches.open(core)
  await Promise.all(appFiles.map(name=>cacheVerified(bucket,name)))
  if(!await verify(bucket,appFiles))throw Error('Incomplete app cache')
 })())
})
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys()
  await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==core&&k!==python).map(k=>caches.delete(k)))
  await self.clients.claim()
 })())
})
self.addEventListener('message',event=>{
 const reply=event.ports[0]
 const op=event.data?.op
 if(op==='activate'){
  event.waitUntil(self.skipWaiting())
  return
 }
 if(!reply||!['verify','runtime','repair'].includes(op))return
 event.waitUntil((async()=>{
  try{
   const py=await caches.open(python),app=await caches.open(core)
   if(op!=='verify'){
    const group=op==='runtime'?runtimeFiles:appFiles
    const bucket=op==='runtime'?py:app
    for(const [i,name] of group.entries()){
     if(!await matches(await bucket.match(absolute(name)),name))await cacheVerified(bucket,name)
     reply.postMessage({type:'progress',count:i+1,total:group.length})
    }
   }
   const appOk=await verify(app,appFiles)
   const pyOk=await verify(py,runtimeFiles)
   reply.postMessage({type:'status',version,appOk,pyOk})
  }catch{
   reply.postMessage({type:'failure'})
  }finally{reply.close()}
 })())
})
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(scope)||req.headers.has('range'))return
 const name=req.url.slice(scope.length).split(/[?#]/)[0]||'index.html'
 if(!Object.hasOwn(files,name))return
 event.respondWith((async()=>{
  try{
   const result=await (await caches.open(cacheName(name))).match(absolute(name))
   if(result)return result
  }catch{}
  try{return await fetch(req)}catch{
   return new Response('Beat Byte could not load this file. Reconnect, then verify the local files in Settings.',{
    status:503,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}
   })
  }
 })())
})
