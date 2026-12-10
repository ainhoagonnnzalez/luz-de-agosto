import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Importamos BrowserRouter, el "motor" de las rutas
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Envolvemos App con BrowserRouter para que TODA la app pueda usar rutas */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)