import {useEffect,useRef,useState} from 'react'

export function download(name,text){
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
  link.download=name
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}

export function useWorkspace(key,kind,blank,build){
  const [data,set]=useState(()=>blank(kind))
  const [previous,undo]=useState(null)
  const [mode,status]=useState('Loading')
  const [error,warn]=useState('')
  const [pending,ask]=useState(null)
  const last=useRef(null)
  const restoreRequest=useRef(0)
  useEffect(()=>{
    try{
      last.current=localStorage.getItem(key)
      if(last.current!==null){
        const saved=JSON.parse(last.current)
        build(kind,saved)
        set(saved)
      }
      status('Saved locally')
    }catch{status(last.current===null?'Temporary only':'Unreadable save')}
  },[key,kind,build])
  function change(next,record=true,repair=false){
    if(mode==='Loading')return false
    restoreRequest.current++
    try{build(kind,next)}catch(e){warn(e.message);return false}
    if(record) undo(data)
    set(next)
    warn('')
    ask(null)
    if(mode==='Saved locally'||repair){
      try{
        if(localStorage.getItem(key)!==last.current) status('Another tab changed this file. Export and reload.')
        else{
          const raw=JSON.stringify(next)
          localStorage.setItem(key,raw)
          last.current=raw
          status('Saved locally')
        }
      }catch{status('Temporary only')}
    }
    return true
  }
  async function restore(e){
    const file=e.target.files[0]
    e.target.value=''
    if(!file)return
    const request=++restoreRequest.current
    try{
      if(file.size>250000)throw Error()
      const saved=JSON.parse(await file.text())
      if(request!==restoreRequest.current)return
      build(kind,saved)
      ask({next:saved,label:'Replace this workspace with '+saved.rows.length+' backup rows?'})
      warn('')
    }catch{if(request===restoreRequest.current)warn('Invalid backup. Choose a matching JSON file under 250 KB. Your work is unchanged.')}
  }
  return {data,previous,mode,error,warn,pending,ask,last,change,restore}
}
