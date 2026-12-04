import { useEffect, useRef, useState } from 'react'
import ContactButton from '../../components/contact/ContactButton'
import { SECTION } from '../../config/sections'
import experience from '../../data/experience'
import profile from '../../data/profile'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'
import useScrollEffect from '../../hooks/useScrollEffect'
import { clamp } from '../../lib/math'
import './Experience.css'

// How far down the viewport the "git line" has drawn itself.
const DRAW_LINE = 0.7
// Distance from a commit's top edge to its dot.
const DOT_OFFSET = 30
const TYPING_DELAY_MS = 28

// Types its text out one character at a time. Give it a `key` so it starts
// over whenever the text changes.
function Typed({ text }) {
  const reduced = usePrefersReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          clearInterval(id)
          return c
        }
        return c + 1
      })
    }, TYPING_DELAY_MS)
    return () => clearInterval(id)
  }, [text])

  return (
    <>
      {reduced ? text : text.slice(0, count)}
      <span className="git-cursor">▌</span>
    </>
  )
}

function Experience() {
  const listRef = useRef(null)
  const itemRefs = useRef([])
  const [activeId, setActiveId] = useState(experience[0].id)
  const [fillY, setFillY] = useState(0)
  const [reached, setReached] = useState(0)

  // The orange line "draws itself" down the timeline as you scroll.
  useScrollEffect(() => {
    const list = listRef.current
    if (!list) return

    const rect = list.getBoundingClientRect()
    const y = clamp(window.innerHeight * DRAW_LINE - rect.top, 0, rect.height)
    setFillY(Math.round(y))
    setReached(
      itemRefs.current.filter((el) => el && el.offsetTop + DOT_OFFSET <= y).length,
    )
  })

  const active = experience.find((item) => item.id === activeId) ?? experience[0]

  return (
    <section id={SECTION.experience} className="section narrow">
      <h2>Professional Experience</h2>
      <p className="section-caption">Git log / career history</p>

      <p className="section-intro">{profile.experienceSummary}</p>

      <div className="git-layout">
        <ol className="git-timeline" ref={listRef}>
          <li className="git-rail" aria-hidden="true">
            <span className="git-rail-fill" style={{ height: fillY }} />
            <span className="git-pulse" />
          </li>

          {/* Uncommitted work-in-progress sits above HEAD, like `git status` */}
          <li
            className={`git-commit git-next${reached > 0 ? ' is-reached' : ''}`}
            ref={(el) => {
              itemRefs.current[0] = el
            }}
          >
            <span className="git-dot" />
            <ContactButton className="git-card git-card-next">
              <span className="git-meta">working tree · uncommitted changes</span>
              <strong className="git-message">
                The next chapter<span className="git-cursor">...</span>
              </strong>
              <span className="git-sub">Open to new backend Java roles</span>
            </ContactButton>
          </li>

          {experience.map((item, i) => {
            const isActive = item.id === activeId
            return (
              <li
                key={item.id}
                className={`git-commit${item.branch ? ' is-branch' : ''}${
                  reached > i + 1 ? ' is-reached' : ''
                }${isActive ? ' is-active' : ''}`}
                ref={(el) => {
                  itemRefs.current[i + 1] = el
                }}
              >
                <span className="git-dot" />
                <button
                  type="button"
                  className={`git-card${isActive ? ' is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveId(item.id)}
                >
                  <span className="git-meta">{item.meta}</span>
                  <strong className="git-message">{item.message}</strong>
                  <span className="git-sub">{item.subtitle}</span>
                </button>
              </li>
            )
          })}
        </ol>

        <aside className="git-details" aria-live="polite">
          <p className="git-details-label">COMMIT DETAILS</p>
          <p className="git-hash">commit {active.hash}</p>

          <p className="git-typed">
            <Typed key={active.id} text={active.message} />
          </p>

          <h3>{active.title}</h3>
          <p className="git-period">
            {active.subtitle} · {active.period}
          </p>

          <ul className="git-achievements">
            {active.achievements.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>

          <div className="tags">
            {active.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <p className="git-status">{active.status}</p>
        </aside>
      </div>
    </section>
  )
}

export default Experience
