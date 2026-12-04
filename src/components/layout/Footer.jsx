import profile from '../../data/profile'
import { scrollToTop } from '../../lib/scroll'
import './Footer.css'

const YEAR = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-copy">
          © {YEAR} {profile.name}
        </p>
        <p className="footer-credit">{profile.footerCredit}</p>
        <button type="button" className="footer-top" onClick={scrollToTop}>
          Back to top <span aria-hidden="true">↑</span>
        </button>
      </div>
    </footer>
  )
}

export default Footer
