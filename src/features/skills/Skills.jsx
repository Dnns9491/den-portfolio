import { useRef, useState } from 'react'
import { SECTION } from '../../config/sections'
import { STAGE } from '../../data/blueprint'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'
import useScrollEffect from '../../hooks/useScrollEffect'
import { HEADER_HEIGHT } from '../../lib/layout'
import { clamp } from '../../lib/math'
import BlueprintStage from './BlueprintStage'
import { captionFor } from './timeline'
import './Skills.css'

// Vertical space the heading takes above the scene.
const HEADING_SPACE = 130
// The scene may grow a little on large screens, but never shrinks below this.
const MIN_SCALE = 0.35
const MAX_SCALE = 1.25

function fitScale() {
  return clamp(
    Math.min(
      (window.innerWidth - 32) / STAGE.width,
      (window.innerHeight - HEADER_HEIGHT - HEADING_SPACE) / STAGE.height,
    ),
    MIN_SCALE,
    MAX_SCALE,
  )
}

// Pinned section: scrolling plays the computer -> blueprint animation.
function Skills() {
  const sectionRef = useRef(null)
  const reduced = usePrefersReducedMotion()
  const [scrolled, setScrolled] = useState(0)
  const [scale, setScale] = useState(fitScale)
  const [activeId, setActiveId] = useState('backend')

  useScrollEffect(() => {
    setScale(fitScale())

    const section = sectionRef.current
    if (!section) return
    const rect = section.getBoundingClientRect()
    const total = rect.height - (window.innerHeight - HEADER_HEIGHT)
    setScrolled(clamp((HEADER_HEIGHT - rect.top) / total))
  })

  // Visitors who prefer reduced motion get the finished blueprint.
  const progress = reduced ? 1 : scrolled

  return (
    <section
      id={SECTION.skills}
      className={`blueprint${reduced ? ' is-static' : ''}`}
      ref={sectionRef}
    >
      <div className="bp-sticky">
        <div className="bp-heading">
          <h2>Technical Skills</h2>
          <p className="section-caption">{captionFor(progress)}</p>
        </div>

        <BlueprintStage
          progress={progress}
          scale={scale}
          activeId={activeId}
          onSelect={setActiveId}
        />
      </div>
    </section>
  )
}

export default Skills
