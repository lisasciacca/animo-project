import { useEffect } from 'react'
import NavIcon from './NavIcon'

// =============================================================================
// Modal – finestra modale riutilizzabile
// -----------------------------------------------------------------------------
// Si chiude con la X, con il tasto Esc o cliccando fuori dalla finestra.
// Props:
//   - title: titolo mostrato in alto
//   - onClose: funzione chiamata quando la finestra va chiusa
//   - children: il contenuto della finestra (per esempio il form)
// =============================================================================
function Modal({ title, onClose, children }) {
  // Effetto eseguito quando la finestra si apre
  useEffect(() => {
    // Chiude la finestra quando si preme Esc
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    // Blocca lo scorrimento della pagina sotto la finestra
    // (salva il valore precedente per poterlo ripristinare)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Funzione di "pulizia": React la esegue quando la finestra si chiude.
    // Toglie l'ascoltatore del tasto e riattiva lo scorrimento della pagina.
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  return (
    // Sfondo scuro che copre la pagina: cliccandoci sopra la finestra si chiude
    <div className="modal-backdrop" onMouseDown={onClose}>
      {/* role, aria-modal e aria-labelledby dicono agli screen reader che è una finestra di dialogo e qual è il suo titolo */}
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        // Il click dentro la finestra non deve chiuderla:
        // stopPropagation impedisce che il click arrivi allo sfondo
        onMouseDown={(event) => event.stopPropagation()}
      >
        {/* Intestazione: titolo e pulsante di chiusura */}
        <div className="modal-header">
          <h2 id="modal-title" className="section-title">
            {title}
          </h2>
          {/* Pulsante con solo icona: aria-label dà il nome del pulsante agli screen reader */}
          <button className="btn btn-ghost btn-icon-only" aria-label="Close" onClick={onClose}>
            <NavIcon name="x" className="btn-icon" />
          </button>
        </div>
        {/* Contenuto passato dal componente padre */}
        <div className="modal-body">{children}</div>
      </div>
    </div>
  )
}

export default Modal
