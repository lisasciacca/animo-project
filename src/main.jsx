// =============================================================================
// main.jsx – punto di ingresso dell'applicazione
// -----------------------------------------------------------------------------
// Vite carica questo file da index.html (<script type="module" src="/src/main.jsx">).
// Qui React viene "montato" dentro il <div id="root"> di index.html.
// =============================================================================
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Stile globale: variabili CSS e stile di base del body
import './index.css'
import App from './App.jsx'

// createRoot collega React al div #root; render mostra il componente App al suo interno.
// StrictMode attiva controlli extra durante lo sviluppo (non cambia niente nel sito pubblicato).
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
