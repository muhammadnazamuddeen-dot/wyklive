import {useEffect,useRef,useState} from 'react'

async function read(source,w,h){
  const {default:decode}=await import('jsqr')
  const canvas=document.createElement('canvas'),scale=Math.min(1,1200/Math.max(w,h))
  canvas.width=w*scale
  canvas.height=h*scale
  const ctx=canvas.getContext('2d',{willReadFrequently:true})
  ctx.drawImage(source,0,0,canvas.width,canvas.height)
  return decode(ctx.getImageData(0,0,canvas.width,canvas.height).data,canvas.width,canvas.height)?.data
}

export default function Scanner({lookup}){
  const camera=useRef(null),callback=useRef(lookup)
  const [active,start]=useState(false),[error,warn]=useState('')
  useEffect(()=>{callback.current=lookup},[lookup])
  useEffect(()=>{
    if(!active)return
    let stopped=false,stream,timer
    const close=()=>stream?.getTracks().forEach(t=>t.stop())
    async function open(){
      try{
        stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false})
        if(stopped){close();return}
        const view=camera.current
        view.srcObject=stream
        await view.play()
        while(!stopped){
          if(view.readyState>=2){
            const code=await read(view,view.videoWidth,view.videoHeight)
            if(stopped)return
            if(code){start(false);callback.current(code);return}
          }
          await new Promise(resolve=>{timer=setTimeout(resolve,300)})
        }
      }catch{if(!stopped){start(false);warn('Camera unavailable. Allow access or upload a ticket image instead.')}}
    }
    open()
    return ()=>{stopped=true;clearTimeout(timer);close()}
  },[active])
  async function upload(e){
    const file=e.target.files[0]
    e.target.value=''
    if(!file)return
    warn('')
    let image
    try{
      if(file.size>8000000)throw Error()
      image=await createImageBitmap(file)
      const code=await read(image,image.width,image.height)
      if(!code)throw Error()
      callback.current(code)
    }catch{warn('Use a clear QR image under 8 MB.')}
    finally{image?.close()}
  }
  return <>
    <button className="dy-main" onClick={()=>{warn('');start(!active)}}>{active?'Stop camera':'Scan with camera'}</button>
    {active?<video muted playsInline ref={camera} style={{width:'100%',maxHeight:360}}/>:
      <label>Scan a ticket image<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={upload}/></label>}
    {error&&<p role="alert" className="dy-error">{error}</p>}
  </>
}
