import {useEffect,useState} from 'react'
import {access,hasLegacy} from './profiles'

export default function Organizer({open}){
  const [register,create]=useState(false),[busy,wait]=useState(false)
  const [error,warn]=useState(''),[legacy,found]=useState(false)
  useEffect(()=>{
    try{found(hasLegacy())}catch{warn('Enable local storage to continue.')}
  },[])
  async function submit(e){
    e.preventDefault()
    const {user,pass,repeat,move}=e.currentTarget.elements
    warn('')
    if(register&&pass.value!==repeat.value){warn('Passwords do not match.');return}
    wait(true)
    try{open(await access(user.value,pass.value,register,!!move?.checked))}
    catch(err){warn(err.name==='Error'?err.message:'Unable to open local data. Check storage and available space.')}
    finally{wait(false)}
  }
  return <div className="dy gate dy-layout">
    <form className="dy-box" key={String(register)} onSubmit={submit} method="post">
      <small>FAREWELL GATE · LOCAL TEST</small>
      <h2>{register?'Create organizer':'Organizer sign-in'}</h2>
      <label>Username<input id="user" autoComplete="username" required maxLength={40} minLength={3}/></label>
      <label>Password<input id="pass" type="password" autoComplete={register?'new-password':'current-password'} required minLength={12} maxLength={256}/></label>
      {register&&<>
        <label>Confirm password<input id="repeat" type="password" autoComplete="new-password" required minLength={12} maxLength={256}/></label>
        <small>Use a unique test password of at least 12 characters. There is no password recovery.</small>
        {legacy&&<label className="dy-check"><input id="move" type="checkbox"/>Move my previous local test, including tickets and scans, to this organizer. This replaces the old unprotected copy.</label>}
      </>}
      {error&&<p role="alert" className="dy-error">{error}</p>}
      <button className="dy-main" disabled={busy}>{busy?'Opening…':register?'Create profile':'Sign in'}</button>
      <button type="button" disabled={busy} onClick={()=>{warn('');create(!register)}}>{register?'Back to sign in':'Register organizer'}</button>
    </form>
    <section className="dy-box dy-summary">
      <h2>One event per organizer</h2>
      <p>Register here to try the scanner with demo guests. Each organizer has a separate roster, tickets and attendance report.</p>
      <p>Profiles stay in this browser. Event records are encrypted locally. Usernames and downloaded files are not encrypted. Use fictional data only.</p>
      <p>Reloading locks the tab. Clearing site data removes your profiles. Separate devices do not sync.</p>
      {legacy&&<p>Found an earlier test in this browser. To keep it under your new profile, choose the transfer option when registering.</p>}
    </section>
  </div>
}
