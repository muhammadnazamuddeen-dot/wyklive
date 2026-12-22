import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
// Keep prerendered tool screens styled before their interactive code loads.
import './tools/tools.css'
import './tools/daily/daily.css'
import './tools/gate/gate.css'
import './tools/inkcraft/inkcraft.css'
import './tools/codemotion/codemotion.css'
import './index.css'

const root = document.getElementById('root')
const path = window.location.pathname.replace(/\/+$/, '') || '/'
const toolsRoute = path === '/tool' || path === '/tools' || path.startsWith('/tools/')

function render(Tools) {
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <App Tools={Tools} />
    </React.StrictMode>,
  )
}

if (toolsRoute) {
  import('./components/Tools.jsx').then(module => render(module.default)).catch(() => {
    // Preserve the crawlable pre-rendered page and explain why the controls are unavailable.
    const notice = document.createElement('p')
    notice.setAttribute('role', 'alert')
    notice.className = 'wrap'
    notice.textContent = 'The interactive tool could not load. Refresh this page to try again.'
    root.prepend(notice)
  })
} else {
  render()
}
