import { useEffect, useRef, useState } from 'react'
import NavIcon from './NavIcon'
import PAGES from '../pages/pagesConfig'

// Header del sito: titolo, navigazione con icone e descrizione della pagina aperta.
// Su desktop i link sono sempre visibili; su mobile stanno in un menu a tendina.
function NavHeader({ currentPage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef(null)
  const activePage = PAGES.find((page) => page.id === currentPage)

  // Con il menu aperto: si chiude con Esc o cliccando fuori dall'header
  useEffect(() => {
    if (!menuOpen) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    function handleClickOutside(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [menuOpen])

  function handleNavigate(pageId) {
    onNavigate(pageId)
    setMenuOpen(false)
  }

  return (
    <>
      <header ref={headerRef} className={`site-header ${menuOpen ? 'menu-open' : ''}`}>
        <div className="header-bar">
          <p className="site-title">Aniimo Squads</p>

          {/* Pulsante del menu: visibile solo su mobile */}
          <button
            className="btn btn-ghost btn-icon-only menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <NavIcon name={menuOpen ? 'x' : 'menu'} className="nav-icon" />
          </button>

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
