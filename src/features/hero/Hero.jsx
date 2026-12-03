import { SECTION } from '../../config/sections'
import profile from '../../data/profile'
import Constellation from './Constellation.jsx'
import './Hero.css'

function Hero() {
  return (
    <section id={SECTION.home} className="hero">
      <div className="hero-text">
        <p className="hero-kicker">01 / Introduction</p>
        <h1>
          Hello, I'm
          <br />
          {profile.name}.
        </h1>
        <h2>{profile.headline}</h2>
        {profile.intro.map((paragraph) => (
          <p key={paragraph} className="hero-paragraph">
            {paragraph}
          </p>
        ))}

        <div className="actions">
          <a className="primary" href={`#${SECTION.projects}`}>View My Work</a>
          <a className="secondary" href={`#${SECTION.contact}`}>Contact Me</a>
        </div>
      </div>

      <div className="hero-image">
        <div className="journey">
          <h2>My journey into software engineering</h2>
          <p>
            Before moving into technology, I worked across education, healthcare and technical recruitment, alongside spending time travelling and volunteering abroad.
          </p>
          <p>Explore the constellation below to see how my career has evolved over the years.</p>
        </div>
        <Constellation />
      </div>
    </section>
  )
}

export default Hero
