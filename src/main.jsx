import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'  // for tailwind to work properly you need to have this file coz it imports tailwind
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
