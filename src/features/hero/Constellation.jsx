import { useEffect, useRef, useState } from 'react'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'
import { DETAILS, NODES, createScene, renderConstellation } from './constellationScene'
import './Constellation.css'

const STEP_MS = 1600 // how long the slider takes to travel from one role to the next
const HIT_RADIUS = 28
const SPAN = NODES.length - 1

const clampProgress = (progress) => Math.min(SPAN, Math.max(0, progress))
const stageFor = (progress) => Math.min(SPAN, Math.max(0, Math.floor(clampProgress(progress) + 0.001)))

function Constellation() {
  const reduced = usePrefersReducedMotion()
  const [stage, setStage] = useState(reduced ? SPAN : 0)
  const [playing, setPlaying] = useState(!reduced)

  const canvasRef = useRef(null)
  const sliderRef = useRef(null)
  const pointsRef = useRef([])
  const progressRef = useRef(reduced ? SPAN : 0)
  const playingRef = useRef(!reduced)
  const stageRef = useRef(reduced ? SPAN : 0)

  const paintSlider = () => {
    const slider = sliderRef.current
    if (!slider) return
    slider.style.setProperty('--pct', `${(progressRef.current / SPAN) * 100}%`)
    if (document.activeElement !== slider) slider.value = String(progressRef.current)
  }

  const syncStage = () => {
    const next = stageFor(progressRef.current)
    if (next === stageRef.current) return
    stageRef.current = next
    setStage(next)
  }

  const stop = () => {
    if (!playingRef.current) return
    playingRef.current = false
    setPlaying(false)
  }

  const replay = () => {
    progressRef.current = 0
    stageRef.current = 0
    setStage(0)
    playingRef.current = true
    setPlaying(true)
    paintSlider()
  }

  const goTo = (index) => {
    const next = Math.min(SPAN, Math.max(0, index))
    stop()
    progressRef.current = next
    stageRef.current = next
    setStage(next)
    paintSlider()
  }

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const scene = createScene()
    const view = { width: 0, height: 0, dpr: 1 }

    const resize = () => {
      view.dpr = Math.min(window.devicePixelRatio || 1, 2)
      view.width = canvas.clientWidth
      view.height = canvas.clientHeight
      canvas.width = Math.round(view.width * view.dpr)
      canvas.height = Math.round(view.height * view.dpr)
    }
    resize()
    paintSlider()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)

    let pointer = null
    const onMove = (event) => {
      const rect = canvas.getBoundingClientRect()
      pointer = {
        x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
        y: ((event.clientY - rect.top) / rect.height) * 2 - 1,
      }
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
      // The first frame can carry a timestamp older than `last`, so never step backwards.
      const step = Math.max(0, Math.min((now - last) / 16.67, 3))
      last = now
      if (!reduced) time += 0.016 * step

      if (playingRef.current && !reduced) {
        progressRef.current = clampProgress(progressRef.current + (step * 16.67) / STEP_MS)
        if (progressRef.current >= SPAN) {
          progressRef.current = SPAN
          playingRef.current = false
          setPlaying(false)
        }
        syncStage()
      }
      paintSlider()

      pointsRef.current = renderConstellation(ctx, scene, {
        ...view,
        time,
        progress: progressRef.current,
        active: stageRef.current,
        reduced,
        step,
        pointer,
      })
    }
    frame = requestAnimationFrame(render)

    const nodeAt = (event) => {
      const rect = canvas.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      let best = -1
      let bestDistance = HIT_RADIUS
      pointsRef.current.forEach((point, index) => {
        if (!point) return
        const distance = Math.hypot(point.x - x, point.y - y)
        if (distance < bestDistance) {
          best = index
          bestDistance = distance
        }
      })
      return best
    }

    const onClick = (event) => {
      const index = nodeAt(event)
      if (index < 0) return
      stop()
      progressRef.current = index
      stageRef.current = index
      setStage(index)
      paintSlider()
    }
    canvas.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
      canvas.removeEventListener('click', onClick)
    }
  }, [reduced])

  const node = NODES[stage] ?? NODES[0]
  const detail = DETAILS[node.id]
  const progressLabel = `${String(stage + 1).padStart(2, '0')} / ${String(NODES.length).padStart(2, '0')}`

  const onScrub = (event) => {
    stop()
    progressRef.current = clampProgress(Number(event.target.value) || 0)
    syncStage()
    paintSlider()
  }

  return (
    <figure className="constellation">
      <div className="constellation-fig">
        <p>FIG. 01 / CAREER CONSTELLATION</p>
        <p>2018 — PRESENT</p>
      </div>

      <canvas
        ref={canvasRef}
        className="constellation-canvas"
        role="img"
        aria-label="A constellation of Dennis's career, from teaching in 2018 to software engineering at Sky"
      />

      <div className="constellation-progress">
        <span>Career progression</span>
        <span className="constellation-progress-meta">
          {!playing && !reduced && (
            <button type="button" className="constellation-replay" onClick={replay}>
              Replay
            </button>
          )}
          <span>{progressLabel}</span>
        </span>
      </div>
      <input
        ref={sliderRef}
        className="constellation-slider"
        type="range"
        min={0}
        max={SPAN}
        step="any"
        defaultValue={reduced ? SPAN : 0}
        aria-label="Career progression"
        aria-valuetext={`${detail.role}, ${detail.period}. ${progressLabel}`}
        onPointerDown={stop}
        onInput={onScrub}
      />

      <div className="constellation-detail">
        <p className="constellation-period">{detail.period}</p>
        <p className="constellation-name">{detail.role}</p>
        <p className="constellation-place">{detail.place}</p>
        <p className="constellation-description">{detail.description}</p>
        <ul className={detail.technical ? 'constellation-tags is-technical' : 'constellation-tags'}>
          {detail.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
        <div className="constellation-nav">
          <button type="button" onClick={() => goTo(stageRef.current - 1)} disabled={stage === 0}>
            Previous
          </button>
          <button type="button" onClick={() => goTo(stageRef.current + 1)} disabled={stage === SPAN}>
            Next
          </button>
        </div>
      </div>
    </figure>
  )
}

export default Constellation
