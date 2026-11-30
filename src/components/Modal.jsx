import { useEffect } from 'react'
import NavIcon from './NavIcon'

// Finestra modale: si chiude con la X, con il tasto Esc o cliccando fuori
function Modal({ title, onClose, children }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    // Blocca lo scorrimento della pagina sotto la finestra
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        // Il click dentro la finestra non deve chiuderla
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="modal-title" className="section-title">
            {title}
          </h2>
          <button className="btn btn-ghost btn-icon-only" aria-label="Close" onClick={onClose}>
            <NavIcon name="x" className="btn-icon" />
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  )
}

export default Modal
