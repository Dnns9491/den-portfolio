import { useEffect, useEffectEvent } from 'react'

/**
 * Runs `callback` once on mount, then after every scroll or resize.
 * Calls are throttled to one per animation frame.
 */
export default function useScrollEffect(callback) {
  const run = useEffectEvent(callback)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      run()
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
  }, [])
}
