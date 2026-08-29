import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ColorPicker from './color_picker.jsx'
import MouseTracker from './mouse_tracker.jsx'
import ParentComponent from './Parent_component.jsx'
import DigitalClock from './digitalClock.jsx'
import { CounterWithReducer } from './counterWithReducer.jsx'
import CustomerAdd from './customerAdd.jsx'
import CustomerView from './customerView.jsx'
createRoot(document.getElementById('root')).render(
  <>
    <App />
    <ColorPicker/>
    <ParentComponent />
    <MouseTracker />
    <DigitalClock />
    <CounterWithReducer />
    <CustomerAdd/>
   
    </>
)
