import {useState} from 'react'
import {Printer,Archive,FileSpreadsheet,FilePlus2} from 'lucide-react'
import {report,sample} from './roster'
import {download} from '../daily/useWorkspace'

export function CardDownload({event,guest}){
  const [status,progress]=useState(''),[error,warn]=useState('')
  async function save(){
    warn('')
    progress('Preparing…')
    try{
      const {saveCards}=await import('./cards')
      await saveCards(event,guest,n=>progress(n+' of '+event.rows.length))
    }catch{warn('Ticket download failed. Try an individual pass or print to PDF.')}
    finally{progress('')}
  }
  return <>
    <button className={guest?'':'gate-action'} onClick={save} disabled={!!status||!event.rows.length}>
      {guest?(status||'Download card'):<><Archive aria-hidden="true"/><span>Download all tickets<small aria-live="polite">{status||'ZIP with individual PNG cards'}</small></span></>}
    </button>
    {error&&<p role="alert" className="dy-error">{error}</p>}
  </>
}

export default function Desk({event,onPrint}){
  const empty=!event.rows.length
  return <section className="dy-box gate-desk" id="ticket-tools">
    <small>TICKET DESK</small>
    <h2>Ticket cards and downloads</h2>
    <p>{empty?'Load demo guests or import your test roster to enable printing and exports.':'Each card includes the guest’s name, roll number, section and existing QR code.'}</p>
    <div className="gate-actions">
      <button className="gate-action" disabled={empty} onClick={onPrint}><Printer aria-hidden="true"/><span>Print ticket cards<small>Print or save all as PDF</small></span></button>
      <CardDownload event={event}/>
      <button className="gate-action" disabled={empty} onClick={()=>download('attendance.csv','\uFEFF'+report(event))}><FileSpreadsheet aria-hidden="true"/><span>Attendance report<small>Entry and dinner status CSV</small></span></button>
      <button className="gate-action" onClick={()=>download('test-guests.csv',sample)}><FilePlus2 aria-hidden="true"/><span>Roster CSV template<small>Example rows and headers</small></span></button>
    </div>
  </section>
}
