import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Postcomposer from './components/Postcomposer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Postcomposer />
  </StrictMode>,
)