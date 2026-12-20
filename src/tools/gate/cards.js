import qr from 'qrcode-generator'

export function filename(guest,index){
  const roll=guest.roll.replace(/[^a-zA-Z0-9_-]/g,'_')
  return 'pass-'+String(index+1).padStart(3,'0')+'-'+roll+'.png'
}

export async function card(event,guest){
  const canvas=document.createElement('canvas')
  canvas.width=1100
  canvas.height=520
  const ctx=canvas.getContext('2d')
  function block(x,y,w,h,color){
    ctx.fillStyle=color
    ctx.fillRect(x,y,w,h)
  }
  function label(text,x,y,size,color,width=580){
    ctx.fillStyle=color
    ctx.font='bold '+size+'px sans-serif'
    ctx.fillText(text,x,y,width)
  }
  const ink='#142039',paper='#fffaf1',orange='#ff6329'
  block(0,0,1100,520,paper)
  block(0,0,1100,92,ink)
  block(0,0,14,520,orange)
  label('Wyklive  /  FAREWELL GATE',52,58,30,paper)
  label('TEST PASS',845,58,28,paper)
  label(event.title,52,158,37,ink)
  label([event.date,event.venue].filter(Boolean).join('   /   '),52,202,22,'#50596b')
  label(guest.name,52,302,50,ink)
  label('Roll No.  '+guest.roll,52,360,26,ink)
  label('Section  '+(guest.section||'—'),52,400,26,ink)
  block(52,433,570,3,orange)
  label('ONE ENTRY   /   ONE DINNER',52,478,22,ink)
  const matrix=qr(0,'M')
  matrix.addData(guest.code)
  matrix.make()
  const count=matrix.getModuleCount()
  const unit=Math.floor(390/(count+8))
  const offset=Math.floor((390-count*unit)/2)
  block(670,110,390,390,'#fff')
  for(let i=0;i<count;i++)for(let j=0;j<count;j++){
    if(matrix.isDark(i,j))block(670+offset+j*unit,110+offset+i*unit,unit,unit,'#000')
  }
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error('Unable to create ticket.')),'image/png'))
}

export async function saveCards(event,guest,progress){
  let file,name
  if(guest){
    file=await card(event,guest)
    name=filename(guest,event.rows.findIndex(r=>r.code===guest.code))
  }else{
    const {zipSync}=await import('fflate')
    const files={}
    for(const [i,row] of event.rows.entries()){
      const blob=await card(event,row)
      files['tickets/'+filename(row,i)]=new Uint8Array(await blob.arrayBuffer())
      progress(i+1)
    }
    file=new Blob([zipSync(files,{level:0})],{type:'application/zip'})
    name='farewell-tickets.zip'
  }
  const link=document.createElement('a')
  link.href=URL.createObjectURL(file)
  link.download=name
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
