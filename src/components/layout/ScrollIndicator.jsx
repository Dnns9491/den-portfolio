import { useState } from 'react'
import { SECTION, SECTION_NAV } from '../../config/sections'
import useScrollEffect from '../../hooks/useScrollEffect'
import { HEADER_HEIGHT } from '../../lib/layout'
import { clamp } from '../../lib/math'
import './ScrollIndicator.css'

// A section becomes "current" once its top passes this fraction of the viewport.
const CURRENT_LINE = 0.35

function goTo(id) {
  const el = document.getElementById(id)
  if (!el) return
  const top =
    id === SECTION.home
      ? 0
      : el.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT
  window.scrollTo({ top, behavior: 'smooth' })
}

// Thin vertical navigation line that lights up as you move through the page.
function ScrollIndicator() {
  const [current, setCurrent] = useState(0)
  const [progress, setProgress] = useState(0)

  useScrollEffect(() => {
    let index = 0
    SECTION_NAV.forEach((section, i) => {
      const el = document.getElementById(section.id)
      if (el && el.getBoundingClientRect().top <= window.innerHeight * CURRENT_LINE) {
        index = i
      }
    })
    setCurrent(index)

    const max = document.documentElement.scrollHeight - window.innerHeight
    setProgress(max > 0 ? clamp(window.scrollY / max) : 0)
  })

  return (
    <nav className="scroll-nav" aria-label="Page sections">
      <span className="scroll-nav-fill" style={{ height: `${progress * 100}%` }} />
      {SECTION_NAV.map((section, i) => (
        <button
          key={section.id}
          type="button"
          className={`scroll-nav-item${i === current ? ' is-current' : ''}${
            i < current ? ' is-passed' : ''
          }`}
          aria-current={i === current ? 'true' : undefined}
          onClick={() => goTo(section.id)}
        >
          <span className="scroll-nav-label">
            {section.number} {section.label}
          </span>
          <span className="scroll-nav-dot" />
        </button>
      ))}
    </nav>
  )
}

export default ScrollIndicator
