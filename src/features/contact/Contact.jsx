import ContactButton from '../../components/contact/ContactButton'
import { SECTION, SECTION_NAV } from '../../config/sections'
import contact from '../../data/contact'
import { mailtoUrl } from '../../lib/contactLinks'
import './Contact.css'

// Same number and name the scroll indicator uses, so the two can't drift apart.
const nav = SECTION_NAV.find((section) => section.id === SECTION.contact)
const CORNERS = ['tl', 'tr', 'bl', 'br']

// The closing section: a short invitation that hands off to the contact dialog.
function Contact() {
  const emailHref = mailtoUrl({
    email: contact.email,
    subject: contact.subject,
    body: contact.body,
  })

  return (
    <section id={SECTION.contact} className="section closing" aria-labelledby="closing-title">
      <div className="closing-frame">
        {CORNERS.map((corner) => (
          <span key={corner} className={`closing-corner is-${corner}`} aria-hidden="true" />
        ))}

        <p className="closing-label">
          {nav.number} / {nav.label}
        </p>
        <h2 id="closing-title" className="closing-title">Get in touch</h2>
        <p className="closing-lead">{contact.blurb}</p>

        <ContactButton className="primary closing-cta">Contact Me</ContactButton>

        <nav className="closing-links" aria-label="Contact links">
          <ul>
            {contact.links.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                  <span aria-hidden="true"> ↗</span>
                </a>
              </li>
            ))}
            <li>
              <a href={emailHref}>{contact.email}</a>
            </li>
          </ul>
        </nav>

        <p className="closing-location">
          <span aria-hidden="true">◎</span> {contact.location}
        </p>
      </div>
    </section>
  )
}

export default Contact
