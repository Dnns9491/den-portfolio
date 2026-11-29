import { SECTION } from '../../config/sections'
import profile from '../../data/profile'
import './Contact.css'

function Contact() {
  return (
    <section id={SECTION.contact} className="section narrow">
      <h2>Let's Work Together</h2>
      <p className="section-caption">Contact / open a channel</p>
      <p className="section-intro">{profile.contact.blurb}</p>

      <div className="contact-layout">
        <div className="contact-info">
          {profile.contact.items.map((item) => (
            <div className="contact-info-item" key={item.label}>
              <span className="contact-icon">{item.icon}</span>
              <div>
                <strong>{item.label}</strong>
                <p>{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="contact-form-card">
          <p className="contact-form-title">Send a Message</p>
          <form className="contact-form">
            <div className="contact-form-row">
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
            </div>
            <input type="text" placeholder="Subject" />
            <textarea placeholder="Your Message" rows={5} />
            <button type="submit" className="primary contact-submit">
              &#9658; Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
