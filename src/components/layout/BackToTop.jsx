import { useState } from 'react'
import useScrollEffect from '../../hooks/useScrollEffect'
import { scrollToTop } from '../../lib/scroll'
import './BackToTop.css'

const SHOW_AFTER_PX = 600

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useScrollEffect(() => {
    // The footer has its own back-to-top control, so step aside once it is in view.
    const footer = document.querySelector('footer')
    const footerInView = footer ? footer.getBoundingClientRect().top < window.innerHeight : false
    setVisible(window.scrollY > SHOW_AFTER_PX && !footerInView)
  })

  return (
    <button
      type="button"
      className={`to-top${visible ? ' is-visible' : ''}`}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      onClick={scrollToTop}
    >
      <span className="to-top-arrow">↑</span>
      <span className="to-top-label">TOP</span>
    </button>
  )
}

export default BackToTop
