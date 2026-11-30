import NavIcon from './NavIcon'

const NEWS_URL = 'https://aniimo.com/newslist'
const GITHUB_URL = 'https://github.com/lisasciacca'

// Footer: a sinistra i link (novità ufficiali di Aniimo e GitHub), a destra il copyright
function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <nav className="footer-links" aria-label="Footer">
        <a className="footer-link" href={NEWS_URL} target="_blank" rel="noopener noreferrer">
          <NavIcon name="news" className="btn-icon" />
          News
          <NavIcon name="external" className="footer-external" />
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
