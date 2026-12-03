import { SECTION } from '../../config/sections'
import profile from '../../data/profile'
import Constellation from './Constellation.jsx'
import './Hero.css'

function Hero() {
  return (
    <section id={SECTION.home} className="hero">
      <div className="hero-text">
        <p className="hero-kicker">01 / Introduction</p>
        <h1>Hello, I'm {profile.name}</h1>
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

        <div className="stats">
          {profile.stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-image">
        <Constellation />
      </div>
    </section>
  )
}

export default Hero
