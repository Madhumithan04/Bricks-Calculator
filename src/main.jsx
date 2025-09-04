import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import BrickCalculator from './Project.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrickCalculator />
  </StrictMode>,
)
