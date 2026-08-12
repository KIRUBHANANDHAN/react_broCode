import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ColorPicker from './color_picker.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <ColorPicker/>
  </StrictMode>,
)
