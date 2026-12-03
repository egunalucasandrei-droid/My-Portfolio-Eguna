import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

if (import.meta.env.DEV) {
  const requested = new URLSearchParams(location.search).get('motionPreview')
  let enabled = requested === '1'
  try {
    if (requested === '1' || requested === '0') localStorage.setItem('portfolio-motion-preview', requested)
    enabled = localStorage.getItem('portfolio-motion-preview') === '1'
  } catch { /* The URL still works when storage is unavailable. */ }
  if (enabled) document.documentElement.dataset.motionPreview = 'enabled'
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
