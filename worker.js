/* A new interpreter per run keeps imports, sqlite connections and patches isolated.
   Only the main thread owns the hard execution timer and the Stop command. */
'use strict'
// Pyodide knows a public package mirror. Restrict the loader to the exact
// local build files, even if one is missing. No network fallback to a CDN.
const base=new URL('runtime/',self.location.href).href
let preparing=false
const allowed=new Set((["pyodide-lock.json","pyodide.asm.js","pyodide.asm.wasm","pyodide.js","python_stdlib.zip","sqlite3-1.0.0-cp312-cp312-pyodide_2024_0_wasm32.whl"]).map(name=>base+name))
const localFetch=self.fetch.bind(self)
self.fetch=(file,init)=>{
 const url=new URL(file instanceof Request?file.url:file,self.location.href).href
 if(!allowed.has(url))return Promise.reject(new Error('This file is outside the bundled runtime.'))
 // Preparation is allowed only from the verified cache. The service worker
 // refuses a cache miss with this flag, even if the device is online.
 return localFetch(preparing?url+'?prepare=1':file,{...init,redirect:'error'})
}
const localScript=self.importScripts.bind(self)
self.importScripts=(...scripts)=>{
 if(scripts.some(file=>!allowed.has(new URL(file,self.location.href).href)))throw Error('Use the bundled scripts.')
 return localScript(...scripts.map(file=>preparing?file+'?prepare=1':file))
}
// Loading the interpreter never requires a draft, tests or grading code.
// Each worker accepts exactly one initialization and one explicit execution.
const protocol=2
self.onmessage=async({data})=>{
 if(!data||typeof data.token!=='string')return
 // The original single-message client understands errors with its own token.
 // The following release used an unversioned but compatible init/run pair.
 if(data.type!=='init'||(data.protocol!==undefined&&data.protocol!==protocol)){
  self.onmessage=null
  self.postMessage({type:'error',protocol,token:data.token,value:'Back up your work, reload this tab for the update, then press Run tests.'})
  return
 }
 self.onmessage=null
 const {token,sqlite}=data
 // A cached worker response can retain the original URL without its query.
 // Carry the cache-only requirement explicitly through initialization.
 preparing=data.cacheOnly===true
 const reply=(type,value)=>self.postMessage({type,value,token,protocol})
 // Pyodide starts several independent downloads before it awaits them.
 // A missing file can reject early. End setup immediately so the editor
 // can recheck its cache and offer a retry. No draft has been sent yet.
 function setupFailed(event){
  event?.preventDefault()
  reply('error')
  self.close()
 }
 self.addEventListener('unhandledrejection',setupFailed)
 try{
  reply('progress','Loading files and setting up Python…')
  importScripts(base+'pyodide.js')
  const py=await loadPyodide({
   indexURL:base, fullStdLib:false, stdout:()=>{},stderr:()=>{},stdin:()=>null
  })
  // Charge standard library startup to loading, outside the learner's six
  // seconds. The grader itself arrives only with the explicit run message.
  py.runPython('import contextlib, copy, io, json, traceback, unittest')
  if(sqlite){
   reply('progress','Opening SQLite in a temporary filesystem…')
   await py.loadPackage('sqlite3',{messageCallback:()=>{},errorCallback:()=>{}})
   py.runPython('import sqlite3, tempfile, pathlib')
  }
  self.removeEventListener('unhandledrejection',setupFailed)
  self.onmessage=({data:run})=>{
   if(run?.type!=='run'||run.token!==token)return
   self.onmessage=null
   try{
    py.globals.set('_spec_text',JSON.stringify(run.spec))
    py.globals.set('_source_text',run.source)
    py.runPython(run.grader)
    const result=py.runPython('json.dumps(grade_python(_source_text, json.loads(_spec_text)))')
    reply('result',JSON.parse(result))
   }catch{reply('error')}
  }
  reply('ready')
 }catch{setupFailed()}
}
