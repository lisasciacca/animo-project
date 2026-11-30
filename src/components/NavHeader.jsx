import { useEffect, useRef, useState } from 'react'
import NavIcon from './NavIcon'
import PAGES from '../pages/pagesConfig'

// =============================================================================
// NavHeader – header del sito e intestazione della pagina aperta
// -----------------------------------------------------------------------------
// Mostra il titolo del sito, la navigazione con icone e, sotto l'header,
// il titolo e la descrizione della pagina aperta.
// Su desktop i link sono sempre visibili; su mobile stanno in un menu a tendina.
// Props:
//   - currentPage: id della pagina aperta (es. 'page-1')
//   - onNavigate: funzione che cambia pagina, riceve l'id della pagina scelta
// =============================================================================
function NavHeader({ currentPage, onNavigate }) {
  // true quando il menu a tendina (solo mobile) è aperto
  const [menuOpen, setMenuOpen] = useState(false)
  // Riferimento all'elemento <header>, per capire se un click è avvenuto dentro o fuori
  const headerRef = useRef(null)
  // Dati della pagina aperta (nome e descrizione), presi da pagesConfig.js
  const activePage = PAGES.find((page) => page.id === currentPage)

  // Con il menu aperto: si chiude con Esc o cliccando fuori dall'header
  useEffect(() => {
    // Se il menu è chiuso non serve ascoltare niente
    if (!menuOpen) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    // contains() controlla se l'elemento cliccato si trova dentro l'header
    function handleClickOutside(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousedown', handleClickOutside)
    // Pulizia: quando il menu si chiude, gli ascoltatori vengono tolti
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [menuOpen])

  // Cambia pagina e chiude il menu mobile
  function handleNavigate(pageId) {
    onNavigate(pageId)
    setMenuOpen(false)
  }

  return (
    <>
      {/* La classe menu-open, aggiunta quando il menu è aperto, mostra i link su mobile (vedi App.css) */}
      <header ref={headerRef} className={`site-header ${menuOpen ? 'menu-open' : ''}`}>
        <div className="header-bar">
          <p className="site-title">Aniimo Squads</p>

          {/* Pulsante del menu: visibile solo su mobile.
              Mostra l'icona ☰ quando il menu è chiuso e la ✕ quando è aperto.
              aria-expanded dice agli screen reader se il menu è aperto. */}
          <button
            className="btn btn-ghost btn-icon-only menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <NavIcon name={menuOpen ? 'x' : 'menu'} className="nav-icon" />
          </button>

          {/* Un pulsante per ogni pagina di pagesConfig.js.
              La pagina aperta ha la classe "active" e aria-current="page". */}
          <nav id="site-nav" className="site-nav">
            {PAGES.map((page) => (
              <button
                key={page.id}
                className={`nav-link ${page.id === currentPage ? 'active' : ''}`}
                aria-current={page.id === currentPage ? 'page' : undefined}
                onClick={() => handleNavigate(page.id)}
              >
                <NavIcon name={page.icon} />
                {page.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Titolo e descrizione della pagina aperta, sotto l'header */}
      {activePage && (
        <div className="page-intro">
          <h1 className="page-title">{activePage.label}</h1>
          <p className="page-description">{activePage.description}</p>
        </div>
      )}
    </>
  )
}

export default NavHeader
