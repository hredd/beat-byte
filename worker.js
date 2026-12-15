/* A new interpreter per run keeps imports, sqlite connections and patches isolated.
   Only the main thread owns the hard execution timer and the Stop command. */
'use strict'
// Pyodide knows a public package mirror. Restrict the loader to the exact
// local build files, even if one is missing. No network fallback to a CDN.
const base=new URL('runtime/',self.location.href).href
const allowed=new Set((["pyodide-lock.json","pyodide.asm.js","pyodide.asm.wasm","pyodide.js","python_stdlib.zip","sqlite3-1.0.0-cp312-cp312-pyodide_2024_0_wasm32.whl"]).map(name=>base+name))
const localFetch=self.fetch.bind(self)
self.fetch=(file,init)=>{
 const url=new URL(file instanceof Request?file.url:file,self.location.href).href
 if(!allowed.has(url))return Promise.reject(new Error('This file is outside the bundled runtime.'))
 return localFetch(file,{...init,redirect:'error'})
}
const localScript=self.importScripts.bind(self)
self.importScripts=(...scripts)=>{
 if(scripts.some(file=>!allowed.has(new URL(file,self.location.href).href)))throw Error('Use the bundled scripts.')
 return localScript(...scripts)
}
self.onmessage=async({data})=>{
 const reply=(type,value)=>self.postMessage({type,value,token:data.token})
 try{
  reply('progress','Loading local Python files…')
  importScripts(base+'pyodide.js')
  const py=await loadPyodide({
   indexURL:base, fullStdLib:false, stdout:()=>{},stderr:()=>{},stdin:()=>null
  })
  if(data.spec.id==='inbox'){
   reply('progress','Opening SQLite in a temporary filesystem…')
   try{
    await py.loadPackage('sqlite3',{messageCallback:()=>{},errorCallback:()=>{}})
    py.runPython('import sqlite3')
   }catch{throw Error('The local SQLite extension is missing or incomplete. Reconnect and save Python + SQLite in Settings.')}
  }
  py.globals.set('_spec_text',JSON.stringify(data.spec))
  py.globals.set('_source_text',data.source)
  py.runPython(data.grader)
  reply('ready','Running '+data.spec.checks+' checks…')
  const result=py.runPython('json.dumps(grade_python(_source_text, json.loads(_spec_text)))')
  reply('result',JSON.parse(result))
 }catch(err){
  reply('error',String(err.message||err).slice(-750))
 }
}
