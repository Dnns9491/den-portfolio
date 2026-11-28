import { useEffect, useRef } from 'react'

const CLOUD_SIZE = 260

function MatBackground() {
  const overlayRef = useRef(null)
  const cloudRef = useRef(null)

  useEffect(() => {
    const overlay = overlayRef.current
    const cloud = cloudRef.current
    // No hover on touch devices, so skip the effect entirely.
    if (!overlay || !cloud || window.matchMedia('(pointer: coarse)').matches) {
      return
    }

    // Everything is positioned straight from the pointer event, with no
    // easing or trailing, so the glow is always exactly under the cursor.
    const onMove = (event) => {
      const { clientX: x, clientY: y } = event
      cloud.style.transform = `translate3d(${x - CLOUD_SIZE / 2}px, ${
        y - CLOUD_SIZE / 2
      }px, 0)`
      overlay.style.setProperty('--mx', `${x}px`)
      overlay.style.setProperty('--my', `${y}px`)
      overlay.classList.add('is-active')
    }

    const onLeave = () => overlay.classList.remove('is-active')

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <>
      <div className="mat-ruler" aria-hidden="true" />
      <div className="mat-overlay" ref={overlayRef} aria-hidden="true">
        <div className="mat-glow" />
        <div
          className="cloud-blob"
          ref={cloudRef}
          style={{ width: CLOUD_SIZE, height: CLOUD_SIZE }}
        />
      </div>
    </>
  )
}

export default MatBackground
