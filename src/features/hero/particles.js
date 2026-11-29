// Physics and drawing for the hero particle field. Pure functions over typed
// arrays, so the React component only owns state and the animation loop.

import { clamp } from '../../lib/math'
import { waveHeight } from './shapes'

const FOCAL = 3.2 // camera distance for the perspective projection
const SPRING = 0.045 // pull towards the target shape
const DAMPING = 0.86
const REPEL_RADIUS = 90 // css px around the cursor that pushes particles away
const REPEL_STRENGTH = 0.09
const SPIN_SPEED = 0.0045
const MINT = 'rgb(190, 230, 210)'
const ORANGE = 'rgb(255, 154, 77)'

const wrapAngle = (angle) => ((((angle + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI

/** Particles at random positions; they spring into the first shape on their first frames. */
export function createParticles(count) {
  const pos = new Float32Array(count * 3)
  for (let i = 0; i < pos.length; i++) pos[i] = (Math.random() - 0.5) * 4
  return { count, pos, vel: new Float32Array(count * 3) }
}

/**
 * Eases the shape's rotation and lean. Spinning shapes turn continuously;
 * flat ones sway gently. `time` stops while paused, so a swaying shape holds
 * still but still eases into place.
 */
export function updatePose(pose, shape, { time, step, frozen, snap }) {
  if (snap) {
    pose.rotation = 0
    pose.tilt = shape.tilt
    return
  }
  if (shape.spin) {
    if (!frozen) pose.rotation += SPIN_SPEED * step
  } else {
    const sway = Math.sin(time * 0.5) * (shape.sway ?? 0.35)
    pose.rotation += wrapAngle(sway - pose.rotation) * 0.06 * step
  }
  pose.tilt += (shape.tilt - pose.tilt) * 0.05 * step
}

/** Moves each particle towards its place in the shape and applies the cursor push. */
export function stepParticles(particles, target, shape, pose, { time, step, snap, pointer, scale, width, height }) {
  const { count, pos, vel } = particles
  const cosR = Math.cos(pose.rotation)
  const sinR = Math.sin(pose.rotation)
  const cosT = Math.cos(pose.tilt)
  const sinT = Math.sin(pose.tilt)
  const cx = width / 2
  const cy = height / 2
  const repel = pointer ? REPEL_RADIUS / scale : 0
  const px = pointer ? (pointer.x - cx) / scale : 0
  const py = pointer ? (pointer.y - cy) / scale : 0

  for (let i = 0; i < count; i++) {
    const k = i * 3
    const bx = target[k]
    const by = shape.wave ? waveHeight(bx, target[k + 2], time) : target[k + 1]
    const bz = target[k + 2]

    // Rotate about Y, then lean towards the camera about X.
    const rx = bx * cosR + bz * sinR
    const rz = -bx * sinR + bz * cosR
    const tx = rx
    const ty = by * cosT - rz * sinT
    const tz = by * sinT + rz * cosT

    if (snap) {
      pos[k] = tx
      pos[k + 1] = ty
      pos[k + 2] = tz
      continue
    }

    vel[k] += (tx - pos[k]) * SPRING * step
    vel[k + 1] += (ty - pos[k + 1]) * SPRING * step
    vel[k + 2] += (tz - pos[k + 2]) * SPRING * step

    if (repel) {
      const depth = FOCAL / (FOCAL - pos[k + 2])
      const dx = pos[k] * depth - px
      const dy = pos[k + 1] * depth - py
      const dist = Math.hypot(dx, dy)
      if (dist < repel && dist > 0.0001) {
        const push = (1 - dist / repel) * REPEL_STRENGTH * step
        vel[k] += (dx / dist) * push
        vel[k + 1] += (dy / dist) * push
      }
    }

    vel[k] *= DAMPING
    vel[k + 1] *= DAMPING
    vel[k + 2] *= DAMPING
    pos[k] += vel[k]
    pos[k + 1] += vel[k + 1]
    pos[k + 2] += vel[k + 2]
  }
}

/** Draws every particle, sized and faded by depth. Every 7th particle is orange. */
export function drawParticles(ctx, particles, { dpr, width, height, scale }) {
  const { count, pos } = particles
  const cx = width / 2
  const cy = height / 2

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, width, height)

  for (let i = 0; i < count; i++) {
    const k = i * 3
    const depth = FOCAL / (FOCAL - pos[k + 2])
    const x = cx + pos[k] * depth * scale
    const y = cy - pos[k + 1] * depth * scale
    const size = 1.1 + depth * 0.9
    ctx.globalAlpha = clamp(0.2 + ((pos[k + 2] + 1.3) / 2.6) * 0.8, 0.15, 1)
    ctx.fillStyle = i % 7 === 0 ? ORANGE : MINT
    ctx.fillRect(x - size / 2, y - size / 2, size, size)
  }
  ctx.globalAlpha = 1
}
