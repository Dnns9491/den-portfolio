import { useRef } from 'react'
import usePointerMove from '../../hooks/usePointerMove'
import './CursorEffects.css'

const CLOUD_SIZE = 260
const CROSSHAIR_SIZE = 64

// Anything the visitor can click, type into or select.
const INTERACTIVE =
  'a[href], button:not(:disabled), input, textarea, select, label, [role="button"], .project-card'

// The orange cloud, the orange grid reveal and the crosshair that follow the
// cursor. Everything is placed straight from the pointer event - no easing -
// so it always sits exactly under the cursor.
function CursorEffects() {
  const overlayRef = useRef(null)
  const cloudRef = useRef(null)
  const crosshairRef = useRef(null)

  usePointerMove(
    (event) => {
      const overlay = overlayRef.current
      const cloud = cloudRef.current
      const crosshair = crosshairRef.current
      if (!overlay || !cloud || !crosshair) return

      const { clientX: x, clientY: y } = event

      cloud.style.transform = `translate3d(${x - CLOUD_SIZE / 2}px, ${
        y - CLOUD_SIZE / 2
      }px, 0)`
      crosshair.style.transform = `translate3d(${x - CROSSHAIR_SIZE / 2}px, ${
        y - CROSSHAIR_SIZE / 2
      }px, 0)`
      overlay.style.setProperty('--mx', `${x}px`)
      overlay.style.setProperty('--my', `${y}px`)
      overlay.classList.add('is-active')

      // The crosshair appears when the cursor is over something interactive.
      const overInteractive =
        event.target instanceof Element && !!event.target.closest(INTERACTIVE)
      overlay.classList.toggle('is-targeting', overInteractive)
    },
    () => overlayRef.current?.classList.remove('is-active', 'is-targeting'),
  )

  return (
    <div className="cursor-overlay" ref={overlayRef} aria-hidden="true">
      <div className="mat-glow" />
      <div
        className="cloud-blob"
        ref={cloudRef}
        style={{ width: CLOUD_SIZE, height: CLOUD_SIZE }}
      />
      <div
        className="crosshair"
        ref={crosshairRef}
        style={{ width: CROSSHAIR_SIZE, height: CROSSHAIR_SIZE }}
      >
        <svg viewBox="0 0 64 64">
          <circle className="crosshair-ring" cx="32" cy="32" r="20" />
          <path d="M32 2 V16 M32 48 V62 M2 32 H16 M48 32 H62" />
          <circle className="crosshair-dot" cx="32" cy="32" r="2.5" />
        </svg>
      </div>
    </div>
  )
}

export default CursorEffects
