import { useEffect, useRef, useState } from 'react'
import {
  STAGE,
  blueprintLines,
  blueprintNodes,
  blueprintPieces,
} from '../data/blueprint'

const NAV_HEIGHT = 72
const HEADER_SPACE = 130

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))
const lerp = (a, b, t) => a + (b - a) * t
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const range = (p, start, end) => clamp((p - start) / (end - start))

const lerpRect = (a, b, t) => ({
  x: lerp(a.x, b.x, t),
  y: lerp(a.y, b.y, t),
  w: lerp(a.w, b.w, t),
  h: lerp(a.h, b.h, t),
  r: lerp(a.r, b.r, t),
})

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const fitScale = () => {
  if (typeof window === 'undefined') return 1
  return clamp(
    Math.min(
      (window.innerWidth - 32) / STAGE.width,
      (window.innerHeight - NAV_HEIGHT - HEADER_SPACE) / STAGE.height,
    ),
    0.35,
    1.25, // let the scene grow a little on large screens
  )
}

// Scroll timeline (0 -> 1 across the pinned section)
//   0.00 - 0.10  assembled computer
//   0.10 - 0.45  computer blows apart into pieces
//   0.45 - 0.78  pieces morph into the architecture blueprint
//   0.78 - 0.90  connecting lines draw in
//   0.88 - 1.00  detail panel + data packets appear, nodes become clickable
function Skills() {
  const sectionRef = useRef(null)
  const [reduced] = useState(prefersReducedMotion)
  const [progress, setProgress] = useState(() => (prefersReducedMotion() ? 1 : 0))
  const [scale, setScale] = useState(fitScale)
  const [activeId, setActiveId] = useState('backend')

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      setScale(fitScale())

      const section = sectionRef.current
      if (!section || reduced) return

      const rect = section.getBoundingClientRect()
      const total = rect.height - (window.innerHeight - NAV_HEIGHT)
      setProgress(clamp((NAV_HEIGHT - rect.top) / total))
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [reduced])

  const explode = ease(range(progress, 0.1, 0.45))
  const morph = ease(range(progress, 0.45, 0.78))
  const lineDraw = range(progress, 0.78, 0.9)
  const detailOpacity = range(progress, 0.88, 0.97)
  const labelOpacity = range(progress, 0.66, 0.78)
  const live = progress >= 0.98

  const active =
    blueprintNodes.find((node) => node.id === activeId) ?? blueprintNodes[0]

  let caption = 'Scroll to open it up ↓'
  if (progress > 0.1) caption = 'Disassembling…'
  if (progress > 0.78) caption = 'System architecture / select a component'

  return (
    <section
      id="skills"
      className={`blueprint${reduced ? ' is-static' : ''}`}
      ref={sectionRef}
    >
      <div className="bp-sticky">
        <div className="bp-heading">
          <h2>Technical Skills</h2>
          <p className="bp-caption">{caption}</p>
        </div>

        <div
          className="bp-stage-wrap"
          style={{ width: STAGE.width * scale, height: STAGE.height * scale }}
        >
          <div
            className="bp-stage"
            style={{
              width: STAGE.width,
              height: STAGE.height,
              transform: `scale(${scale})`,
            }}
          >
            {/* Connecting lines + travelling data packets */}
            <svg
              className="bp-lines"
              viewBox={`0 0 ${STAGE.width} ${STAGE.height}`}
              aria-hidden="true"
            >
              {blueprintLines.map((d) => (
                <path
                  key={d}
                  d={d}
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset={1 - lineDraw}
                />
              ))}
              {lineDraw >= 1 &&
                blueprintLines.map((d, i) => (
                  <circle key={d} r="3.5" className="bp-packet">
                    <animateMotion
                      dur="2.4s"
                      begin={`${i * 0.6}s`}
                      repeatCount="indefinite"
                      path={d}
                    />
                  </circle>
                ))}
            </svg>

            {/* Parts of the computer that become the skill components */}
            {blueprintNodes.map((node) => {
              const rect = lerpRect(
                lerpRect(node.asm, node.exp, explode),
                node.fin,
                morph,
              )
              const isActive = live && node.id === activeId
              return (
                <button
                  key={node.id}
                  type="button"
                  className={`bp-node${live ? ' is-live' : ''}${
                    isActive ? ' is-active' : ''
                  }`}
                  disabled={!live}
                  aria-pressed={isActive}
                  onClick={() => setActiveId(node.id)}
                  style={{
                    left: rect.x,
                    top: rect.y,
                    width: rect.w,
                    height: rect.h,
                    transform: `rotate(${rect.r}deg)`,
                  }}
                >
                  <span className="bp-node-content" style={{ opacity: labelOpacity }}>
                    <span className="bp-node-label">
                      {node.glyph} {node.label}
                    </span>
                    <span className="bp-node-tech">{node.tech}</span>
                  </span>
                </button>
              )
            })}

            {/* Small details of the computer that fly apart and vanish.
                Drawn on top of the main parts so they stay visible. */}
            {blueprintPieces.map((piece, i) => {
              const travel = explode + 0.35 * morph
              const opacity = clamp(1 - morph * 1.6)
              return (
                <span
                  key={i}
                  className={`bp-piece ${piece.kind}`}
                  style={{
                    left: piece.x,
                    top: piece.y,
                    width: piece.w,
                    height: piece.h,
                    opacity,
                    transform: `translate(${piece.dx * travel}px, ${
                      piece.dy * travel
                    }px) rotate(${piece.rot * explode}deg) scale(${
                      1 - 0.5 * morph
                    })`,
                  }}
                />
              )
            })}

            <div className="bp-detail" style={{ opacity: detailOpacity }}>
              <h3 key={active.id}>{active.heading}</h3>
              <p>{active.description}</p>
              <div className="tags">
                {active.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
