import NavIcon from './NavIcon'

// Indirizzi dei link del footer: le news ufficiali di Aniimo e la repository del progetto
const NEWS_URL = 'https://aniimo.com/newslist'
const GITHUB_URL = 'https://github.com/lisasciacca/animo-project'

// =============================================================================
// Footer – piè di pagina comune a tutte le pagine
// -----------------------------------------------------------------------------
// A sinistra i link (novità ufficiali di Aniimo e repository GitHub del progetto),
// a destra il copyright.
// =============================================================================
function Footer() {
  // Anno attuale, così il copyright si aggiorna da solo
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <nav className="footer-links" aria-label="Footer">
        {/* target="_blank" apre il link in una nuova scheda;
            rel="noopener noreferrer" impedisce alla pagina aperta di accedere al nostro sito */}
        <a className="footer-link" href={NEWS_URL} target="_blank" rel="noopener noreferrer">
          <NavIcon name="news" className="btn-icon" />
          News
          {/* Piccola freccia che indica un sito esterno */}
          <NavIcon name="external" className="footer-external" />
          {/* Testo letto solo dagli screen reader */}
          <span className="visually-hidden">(opens the official Aniimo website)</span>
        </a>
        <a className="footer-link" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          <NavIcon name="github" className="btn-icon" />
          GitHub
        </a>
      </nav>

      <p className="footer-copy">© {year} Lisa Irene Sciacca</p>
    </footer>
  )
}

export default Footer
