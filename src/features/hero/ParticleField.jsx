import { useEffect, useRef, useState } from 'react'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'
import { CYCLE_MS, FORMS } from './forms'
import { drawParticles, createParticles, stepParticles, updatePose } from './particles'
import { PARTICLE_COUNT, SHAPES } from './shapes'
import './ParticleField.css'

const SMALL_SCREEN = '(max-width: 700px)'
const SMALL_SCREEN_SHARE = 0.55 // fewer particles on phones

function buildTargets(count) {
  return Object.fromEntries(Object.entries(SHAPES).map(([key, shape]) => [key, shape.build(count)]))
}

function ParticleField() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const frozen = paused || reducedMotion

  const canvasRef = useRef(null)
  // The animation loop reads these each frame, so it never needs restarting.
  const controls = useRef({ shape: FORMS[0].shape, frozen: false, snap: false })

  useEffect(() => {
    controls.current = { shape: FORMS[activeIndex].shape, frozen, snap: reducedMotion }
  }, [activeIndex, frozen, reducedMotion])

  // Step through the career on a timer until paused or the visitor picks one.
  useEffect(() => {
    if (frozen) return undefined
    const timer = setInterval(() => setActiveIndex((i) => (i + 1) % FORMS.length), CYCLE_MS)
    return () => clearInterval(timer)
  }, [frozen, activeIndex])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const count = window.matchMedia(SMALL_SCREEN).matches
      ? Math.round(PARTICLE_COUNT * SMALL_SCREEN_SHARE)
      : PARTICLE_COUNT

    const targets = buildTargets(count)
    const particles = createParticles(count)
    const pose = { rotation: 0, tilt: 0 }
    const view = { width: 0, height: 0, dpr: 1 }

    const resize = () => {
      view.dpr = Math.min(window.devicePixelRatio || 1, 2)
      view.width = canvas.clientWidth
      view.height = canvas.clientHeight
      canvas.width = Math.round(view.width * view.dpr)
      canvas.height = Math.round(view.height * view.dpr)
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)

    let pointer = null
    const onMove = (event) => {
      const rect = canvas.getBoundingClientRect()
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top }
    }
    const onLeave = () => {
      pointer = null
    }
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)

    let time = 0
    let last = performance.now()
    let frame = 0

    const render = (now) => {
      frame = requestAnimationFrame(render)
      const step = Math.min((now - last) / 16.67, 3) // 1 = one 60fps frame
      last = now

      const { shape: key, frozen: isFrozen, snap } = controls.current
      const shape = SHAPES[key]
      if (!isFrozen) time += 0.016 * step

      updatePose(pose, shape, { time, step, frozen: isFrozen, snap })
      const scale = Math.min(view.width, view.height) * 0.3
      const { width, height, dpr } = view

      stepParticles(particles, targets[key], shape, pose, {
        time,
        step,
        snap,
        pointer,
        scale,
        width,
        height,
      })
      drawParticles(ctx, particles, { dpr, width, height, scale })
    }
    frame = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const { caption } = FORMS[activeIndex]

  return (
    <figure className="particles">
      <p className="particles-fig">FIG. 01 / CAREER FORM</p>
      <canvas
        ref={canvasRef}
        className="particles-canvas"
        role="img"
        aria-label="Animated particles forming a shape for each stage of Dennis's career"
      />

      <div className="particles-controls" role="group" aria-label="Career stage">
        {FORMS.map((form, index) => (
          <button
            key={form.id}
            type="button"
            className={index === activeIndex ? 'is-active' : undefined}
            aria-pressed={index === activeIndex}
            onClick={() => setActiveIndex(index)}
          >
            {form.label}
          </button>
        ))}
        <button
          type="button"
          className="particles-pause"
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
          disabled={reducedMotion}
        >
          {paused ? 'Resume motion' : 'Pause motion'}
        </button>
      </div>

      <figcaption className="particles-caption">
        <span className="particles-head">{caption.head}</span>
        <span>{caption.detail}</span>
      </figcaption>
      <p className="particles-hint">Move your cursor / select a stage</p>
    </figure>
  )
}

export default ParticleField
