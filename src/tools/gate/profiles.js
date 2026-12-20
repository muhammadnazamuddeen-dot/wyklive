import {blank} from './roster.js'

const legacy='wyklive-gate-v1'
const utf8=new TextEncoder()
const random=n=>crypto.getRandomValues(new Uint8Array(n))
const encode=bytes=>{
  let text=''
  for(let i=0;i<bytes.length;i+=8192)text+=String.fromCharCode(...bytes.subarray(i,i+8192))
  return btoa(text)
}
const decode=text=>Uint8Array.from(atob(text),c=>c.charCodeAt(0))

export function hasLegacy(){
  return localStorage.getItem(legacy)!==null
}

export function validateEvent(current){
  if(!Array.isArray(current?.rows)||current.rows.length>500||
    !['title','date','venue'].every(k=>typeof current[k]==='string')||
    !current.rows.every(r=>r&&['code','roll','name','section','entry','dinner'].every(k=>typeof r[k]==='string')&&
      r.code.startsWith('FAREWELL:')&&r.name&&r.roll&&(!r.dinner||r.entry))||
    ['code','roll'].some(k=>new Set(current.rows.map(r=>r[k])).size!==current.rows.length))
    throw Error('Unreadable event. No records changed.')
  return current
}

async function derive(password,salt){
  const key=await crypto.subtle.importKey('raw',utf8.encode(password),'PBKDF2',false,['deriveKey'])
  return crypto.subtle.deriveKey({name:'PBKDF2',salt:decode(salt),hash:'SHA-256',iterations:600000},
    key,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
async function save({id,key,salt},event){
  const iv=random(12)
  const plain=utf8.encode(JSON.stringify(validateEvent(event)))
  const encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:utf8.encode(id)},key,plain)
  localStorage.setItem(id,JSON.stringify({salt,iv:encode(iv),data:encode(new Uint8Array(encrypted))}))
}
async function read({id,key,salt}){
  const saved=JSON.parse(localStorage.getItem(id))
  if(!saved||saved.salt!==salt)throw Error('This profile has changed. Sign in again.')
  const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(saved.iv),additionalData:utf8.encode(id)},key,decode(saved.data))
  return validateEvent(JSON.parse(new TextDecoder().decode(bytes)))
}

export async function access(username,password,register=false,migrate=false){
  if(!navigator.locks||!crypto.subtle)throw Error('Use a current browser with HTTPS and local storage enabled.')
  const name=username.trim().normalize('NFC').toLowerCase()
  if(!/^[\p{L}\p{N}_.-]{3,40}$/u.test(name))throw Error('Use 3–40 letters, numbers, dots, dashes or underscores.')
  if(password.length<12||password.length>256)throw Error('Use a password with 12–256 characters.')
  const id='wyklive-gate-v2:'+name
  return navigator.locks.request(id,async()=>{
    const value=localStorage.getItem(id)
    if(register){
      if(value!==null)throw Error('This organizer already exists in this browser. Sign in instead.')
      const salt=encode(random(16))
      const profile={name,id,salt,key:await derive(password,salt)}
      if(migrate){
        await navigator.locks.request(legacy,async()=>{
          if(!hasLegacy())throw Error('The earlier test has already been moved.')
          const event=validateEvent(JSON.parse(localStorage.getItem(legacy)))
          await save(profile,event)
          await read(profile)
          localStorage.removeItem(legacy)
        })
      }else await save(profile,blank())
      return profile
    }
    try{
      const {salt}=JSON.parse(value)
      const profile={name,id,salt,key:await derive(password,salt)}
      await read(profile)
      return profile
    }catch{throw Error('Could not unlock this organizer. Check the browser, username and password.')}
  })
}

// Read again inside the lock so competing tabs cannot both confirm a scan.
export function update(profile,transform){
  return navigator.locks.request(profile.id,async()=>{
    const current=await read(profile)
    if(!transform)return current
    const next=transform(current)
    await save(profile,next)
    return next
  })
}
