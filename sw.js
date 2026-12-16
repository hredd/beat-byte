'use strict'
// Subpath installs share an origin. Partition caches by exact scope as well
// as version, and keep a verified runtime across course-only updates.
const files={"app.css":"16e87443a0a897fee86b105317378f76a90a1277cf7cefb5d9657f778ca012da","app.js":"fa9006401664b2c4b8c83a38fdd3d55be56b0ef2c5fef2a4c9fef4d3c267445e","assets/blackout.svg":"b11ea914fa6c3c8fc0d49431742054e2d15769c4eb37b6af14cf937ea518e794","assets/byte.svg":"5ced79d6ccac76c6b44da0505753b7061df0f9066f49b9f89a1ab8f93635323a","assets/dm-sans.woff2":"9fea608a947e67020c33cad9a6fe3d60c54119dfb8cff87768a8117a15ed7543","assets/follow.svg":"a6f11b0073fbc486f7042350d38fcffd8379d476300cd64d6005c395c71fbb4f","assets/ibm-plex-mono.woff2":"7ced53420784c93cecccb7c27237594f0e41e5a7990581565f0aef8eda9e9d2f","assets/icon-180.png":"707c3231a9e8809b35aa1bb49a72f7b986e04619a46c9d247e5390c19c907ccd","assets/icon-192.png":"e47dcbafd3d5d8258309a2c22fc3666860b89263dbafc2a08fad3cb61636baaf","assets/icon-512.png":"e8999a8a99dbfbd8aa042122c834acdc1c0c19472e8ea5ef4a10ff9a3b87798e","assets/icon-maskable.png":"658b2c33718a72a1c761830d1376a96f6d626c3f77fd346f3089336542b7bd24","assets/inbox.svg":"0567f65ef16c39ef714f4d68e6626dc49f768cd6fc2aa2ceafe30c7c7ac603ed","assets/mark.svg":"5fe0cc616bdf71461ef6c7c5c9b9a05eb29368df7441115fc0eef077474c81cb","assets/orbit.webp":"2b24e32efc9e236e706f1a438ee2bf3695178e9df9e11f2ca3ed61d528f48af7","assets/satellite.svg":"64357ea7885e5b47c9cc32769a9dca97a0792ef1d9b2d5c97f3c31b3248d7b8f","assets/space-grotesk.woff2":"0640890476fc1198ab4de571fb658de443c4d85b66466ec09534a8737ab1ce9d","index.html":"5dc04163068dc2fafa8aa46f8757ff5b28d019de2b7d5201cafa01c0b23d8446","manifest.webmanifest":"d035d15efd83d6a7fc4d04242bd0de3cc31bc3912cd7db2644c8dd9446e60135","runtime/pyodide-lock.json":"9c45b916001a750f4102fc287494f3eab215909c7535c626a20db80fd6333e2c","runtime/pyodide.asm.js":"6b4c90de5b7172873f04f21884d0e9d2274e305fe32116558fe3e4fbe3618d51","runtime/pyodide.asm.wasm":"a50dd1843f805a0b7c45b61037ee0d7b26dfe85efe0e18ef95a34ad24e401f5f","runtime/pyodide.js":"b4cb23a53aba19c221659b9fb40a2f18281d685691dc06647fb0afd0681baf98","runtime/python_stdlib.zip":"16611534726e5d8ac2bd8f926410b2dcb8d6f49aa24913463533b457a2115c16","runtime/sqlite3-1.0.0-cp312-cp312-pyodide_2024_0_wasm32.whl":"43061928762b03482676a1e11dcef99a003148e59fe914b6a3e41180c382cfc3","worker.js":"1674ced5a28f547527253bbe49a6c0c202ab35edc459c291d0dfbe0d69e60f17"}, version="73a273441216c663", runtimeVersion="27b5d5cb38e1e982"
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
 // The first page may already have fetched these assets. Reuse bytes only
 // when they match this revision, even if the HTTP cache considers them fresh.
 const options={credentials:'same-origin',redirect:'error'}
 let response=await fetch(url,{...options,cache:'force-cache'})
 if(!await matches(response.clone(),name)){
  response=await fetch(url,{...options,cache:'no-store'})
  if(!await matches(response.clone(),name))throw Error('File did not match the build: '+name)
 }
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
// Check only the two boot files on the read path. A corrupt cache entry
// must not strand a learner offline or load a script from a different build.
async function bootFile(name){
 const url=absolute(name)
 let bucket
 try{
  bucket=await caches.open(core)
  const saved=await bucket.match(url)
  if(saved){
   if(await matches(saved.clone(),name))return saved
   await bucket.delete(url)
  }
 }catch{}
 const fresh=await fetch(url,{credentials:'same-origin',redirect:'error',cache:'no-store'})
 if(!await matches(fresh.clone(),name))throw Error('A complete update is needed')
 try{await bucket?.put(url,fresh.clone())}catch{}
 return fresh
}
// No dependency on the cached document, application script, styles or fonts.
function recoveryDocument(){
 const html=`<!doctype html><html lang="en"><meta charset="utf-8">
 <meta name="viewport" content="width=device-width,initial-scale=1">
 <title>Recover Beat Byte</title>
 <style>body{color-scheme:dark;background:#080e1b;color:#f6f8ff;max-width:32rem;margin:12vh auto;padding:1.5rem;font:100%/1.55 system-ui}h1{line-height:1.2}button{font:inherit;color:#051d20;background:#50efcd;padding:.8rem 1.5rem;border:0;border-radius:.75rem}</style>
 <main id="loadFailure"><h1>Beat Byte couldn’t start</h1>
 <p>Reconnect and retry to repair the app or load a complete update. Keep your browser data to preserve your practice.</p>
 <button type="button" onclick="retryLaunch(this)">Retry</button></main>
 <script>${retryLaunch.toString()}</script></html>`
 return new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})
}
// This function also runs in the recovery page.
function retryLaunch(button){
 button.disabled=true
 const reload=()=>location.reload(),sw=navigator.serviceWorker
 if(!sw?.controller)return reload()
 const channel=new MessageChannel()
 channel.port1.onmessage=reload
 sw.addEventListener('controllerchange',reload,{once:true})
 setTimeout(reload,30000)
 sw.controller.postMessage({op:'recover'},[channel.port2])
}
async function recover(reply){
 // Repair both entries before a retry. The browser may otherwise reuse a
 // still-healthy in-memory script and never repopulate the offline cache.
 try{
  await Promise.all(['index.html','app.js'].map(bootFile))
  reply.postMessage({type:'retry'})
  return
 }catch{}
 // A changed release must install a complete, verified set before activation.
 try{
  if(!self.registration.waiting)await self.registration.update()
  const next=self.registration.installing
  if(next)await new Promise(done=>{
   const ready=()=>{if(['installed','activated','redundant'].includes(next.state))done()}
   next.addEventListener('statechange',ready)
   ready()
  })
  if(self.registration.waiting){
   self.registration.waiting.postMessage({op:'activate'})
   return
  }
 }catch{}
 reply.postMessage({type:'retry'})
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
 if(op==='recover'&&reply){event.waitUntil(recover(reply));return}
 if(op==='activate'){
  event.waitUntil(self.skipWaiting())
  return
 }
 if(!reply||!['verify','lessons','runtime','repair'].includes(op))return
 event.waitUntil((async()=>{
  try{
   const app=await caches.open(core),py=op==='lessons'?null:await caches.open(python)
   if(op==='repair'||op==='runtime'){
    const group=op==='runtime'?runtimeFiles:appFiles
    const bucket=op==='runtime'?py:app
    for(const [i,name] of group.entries()){
     if(!await matches(await bucket.match(absolute(name)),name))await cacheVerified(bucket,name)
     reply.postMessage({type:'progress',count:i+1,total:group.length})
    }
   }
   const appOk=await verify(app,appFiles)
   const pyOk=op!=='lessons'&&await verify(py,runtimeFiles)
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
 if(name==='index.html'||name==='app.js'){
  event.respondWith(bootFile(name).catch(()=>name==='index.html'?recoveryDocument():Response.error()))
  return
 }
 event.respondWith((async()=>{
  try{
   const result=await (await caches.open(cacheName(name))).match(absolute(name))
   if(result)return result
  }catch{}
  // An idle interpreter may only use previously saved files. Eviction
  // cancels preparation without turning a background task into a download.
  if((name==='worker.js'||isPython(name))&&new URL(req.url).searchParams.get('prepare')==='1')return Response.error()
  try{return await fetch(req)}catch{
   return new Response('Beat Byte could not load this file. Reconnect, then verify the local files in Settings.',{
    status:503,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}
   })
  }
 })())
})
