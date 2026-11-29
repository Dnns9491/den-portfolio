import profile from '../../data/profile'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      {profile.name}
      <p>{profile.footerTagline}</p>
    </footer>
  )
}

export default Footer
