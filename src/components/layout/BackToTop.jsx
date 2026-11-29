import { useState } from 'react'
import useScrollEffect from '../../hooks/useScrollEffect'
import './BackToTop.css'

const SHOW_AFTER_PX = 600

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useScrollEffect(() => setVisible(window.scrollY > SHOW_AFTER_PX))

  return (
    <button
      type="button"
      className={`to-top${visible ? ' is-visible' : ''}`}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <span className="to-top-arrow">↑</span>
      <span className="to-top-label">TOP</span>
    </button>
  )
}

export default BackToTop
