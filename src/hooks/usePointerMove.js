import { useEffect, useEffectEvent } from 'react'

/**
 * Calls `onMove(event)` on every pointer move, and `onLeave()` when the
 * cursor leaves the window. Does nothing on touch devices, where there is
 * no hover.
 */
export default function usePointerMove(onMove, onLeave) {
  const handleMove = useEffectEvent(onMove)
  const handleLeave = useEffectEvent(() => onLeave?.())

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    const move = (event) => handleMove(event)
    const leave = () => handleLeave()
    const root = document.documentElement

    window.addEventListener('pointermove', move, { passive: true })
    root.addEventListener('mouseleave', leave)

    return () => {
      window.removeEventListener('pointermove', move)
      root.removeEventListener('mouseleave', leave)
    }
  }, [])
}
