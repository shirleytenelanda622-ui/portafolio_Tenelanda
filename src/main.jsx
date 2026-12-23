import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './normalize.css'
import App from './App.jsx'
import '@fontsource/fredoka/400.css'
import '@fontsource/fredoka/600.css'
import '@fontsource/fredoka/700.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
