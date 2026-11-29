import profile from '../../data/profile'
import './Navbar.css'

// Section links live in the scroll indicator, so the header stays minimal.
function Navbar() {
  return (
    <nav className="navbar" aria-label="Site header">
      <span className="nav-brand">
        <span className="nav-badge">{profile.initials}</span>
        <span className="nav-tagline">{profile.portfolioLabel}</span>
      </span>
      <a className="nav-cv" href={profile.cv.href} download={profile.cv.filename}>
        Download CV ↓
      </a>
    </nav>
  )
}

export default Navbar
