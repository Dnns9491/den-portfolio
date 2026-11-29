// Point clouds the hero particles morph between.
// Each builder returns a flat Float32Array [x, y, z, x, y, z, ...] in roughly
// the -1.3..1.3 range. `tilt` leans the shape towards the camera, `spin` says
// whether it rotates (true) or just sways (false, for shapes that read as text).

export const PARTICLE_COUNT = 1800

/** Random point inside a disc centred on (cx, cy). */
function around(cx, cy, radius) {
  const angle = Math.random() * Math.PI * 2
  const r = radius * Math.sqrt(Math.random())
  return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r]
}

const jitter = (amount) => (Math.random() - 0.5) * amount

function sphere(count) {
  const points = new Float32Array(count * 3)
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const radius = Math.sqrt(1 - y * y)
    const angle = golden * i
    points.set([Math.cos(angle) * radius, y, Math.sin(angle) * radius].map((v) => v * 1.05), i * 3)
  }
  return points
}

function torus(count) {
  const points = new Float32Array(count * 3)
  const major = 0.8
  const minor = 0.32
  for (let i = 0; i < count; i++) {
    const u = Math.random() * Math.PI * 2
    const v = Math.random() * Math.PI * 2
    const ring = major + minor * Math.cos(v)
    points.set([ring * Math.cos(u), minor * Math.sin(v), ring * Math.sin(u)], i * 3)
  }
  return points
}

// Flat sheet; ParticleField lifts it into a travelling wave every frame.
function wave(count) {
  const points = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    points.set([(Math.random() * 2 - 1) * 1.3, 0, (Math.random() * 2 - 1) * 0.95], i * 3)
  }
  return points
}

/** Particles filling the pixels of a word, shrunk if the word is too wide. */
function text(label) {
  return (count) => {
    const canvas = document.createElement('canvas')
    canvas.width = 480
    canvas.height = 200
    const ctx = canvas.getContext('2d')
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    ctx.font = '800 170px Inter, system-ui, sans-serif'
    const fit = Math.min(1, 440 / ctx.measureText(label).width)
    ctx.font = `800 ${Math.round(170 * fit)}px Inter, system-ui, sans-serif`
    ctx.fillStyle = '#fff'
    ctx.fillText(label, canvas.width / 2, canvas.height / 2 + 8)

    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const filled = []
    for (let y = 0; y < canvas.height; y += 2) {
      for (let x = 0; x < canvas.width; x += 2) {
        if (data[(y * canvas.width + x) * 4 + 3] > 128) filled.push(x, y)
      }
    }

    const points = new Float32Array(count * 3)
    const pixels = filled.length / 2
    const unit = 3.2 / canvas.width // same scale on both axes
    for (let i = 0; i < count; i++) {
      const pick = Math.floor(Math.random() * pixels) * 2
      points.set(
        [
          (filled[pick] - canvas.width / 2) * unit,
          -(filled[pick + 1] - canvas.height / 2) * unit,
          jitter(0.18),
        ],
        i * 3,
      )
    }
    return points
  }
}

// One heartbeat per third of the width: P wave, QRS spike, T wave.
function heartbeat(phase) {
  const bump = (centre, width, height) => height * Math.exp(-(((phase - centre) / width) ** 2))
  return (
    bump(0.15, 0.04, 0.12) -
    bump(0.36, 0.012, 0.12) +
    bump(0.4, 0.012, 1) -
    bump(0.44, 0.015, 0.25) +
    bump(0.62, 0.07, 0.25)
  )
}

function pulse(count) {
  const points = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const x = (Math.random() * 2 - 1) * 1.3
    const phase = (((x + 1.3) / 2.6) * 3) % 1
    points.set([x, heartbeat(phase) * 0.9 + jitter(0.035), jitter(0.12)], i * 3)
  }
  return points
}

// Two cities joined by a flight path.
const CITIES = [
  [-1.2, -0.5],
  [1.2, -0.5],
]

function arc(count) {
  const points = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    if (Math.random() < 0.85) {
      const t = Math.random()
      const x = -1.2 + 2.4 * t
      const y = -0.5 + 1.5 * Math.sin(Math.PI * t)
      points.set([x + jitter(0.03), y + jitter(0.03), jitter(0.1)], i * 3)
    } else {
      const [cx, cy] = CITIES[Math.random() < 0.5 ? 0 : 1]
      const [x, y] = around(cx, cy, 0.09)
      points.set([x, y, jitter(0.1)], i * 3)
    }
  }
  return points
}

// Plus sign, built by rejecting points outside the two bars.
function cross(count) {
  const points = new Float32Array(count * 3)
  const bar = 0.26
  for (let i = 0; i < count; i++) {
    let x
    let y
    do {
      x = Math.random() * 2 - 1
      y = Math.random() * 2 - 1
    } while (Math.abs(x) > bar && Math.abs(y) > bar)
    points.set([x * 1.1, y * 1.1, jitter(0.2)], i * 3)
  }
  return points
}

// Connected nodes: particles sit on the links and cluster around each node.
const NODES = [
  [-1.0, 0.5],
  [-0.4, 0.9],
  [0.3, 0.7],
  [0.95, 0.3],
  [-0.7, -0.2],
  [0.0, 0.1],
  [0.7, -0.3],
  [-0.3, -0.8],
  [0.5, -0.9],
]
const LINKS = []
NODES.forEach((a, i) =>
  NODES.forEach((b, j) => {
    if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 1.0) LINKS.push([a, b])
  }),
)

function network(count) {
  const points = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    let x
    let y
    if (Math.random() < 0.45) {
      const [a, b] = LINKS[Math.floor(Math.random() * LINKS.length)]
      const t = Math.random()
      x = a[0] + (b[0] - a[0]) * t + jitter(0.02)
      y = a[1] + (b[1] - a[1]) * t + jitter(0.02)
    } else {
      const node = NODES[Math.floor(Math.random() * NODES.length)]
      ;[x, y] = around(node[0], node[1], 0.1)
    }
    points.set([x, y, jitter(0.3)], i * 3)
  }
  return points
}

export const SHAPES = {
  sphere: { build: sphere, tilt: 0.25, spin: true },
  torus: { build: torus, tilt: 0.95, spin: true },
  wave: { build: wave, tilt: 0.55, spin: false, wave: true },
  // Flat shapes sway less, so they don't foreshorten while they move
  sky: { build: text('SKY'), tilt: 0, spin: false, sway: 0.12 },
  teach: { build: text('TEACH'), tilt: 0, spin: false, sway: 0.12 },
  pulse: { build: pulse, tilt: 0, spin: false, sway: 0.12 },
  arc: { build: arc, tilt: 0.35, spin: false },
  cross: { build: cross, tilt: 0, spin: false, sway: 0 },
  network: { build: network, tilt: 0.45, spin: true },
}

/** Height of the travelling wave at (x, z) and time t. */
export function waveHeight(x, z, t) {
  return 0.28 * Math.sin(2.4 * x + 1.6 * t) + 0.2 * Math.sin(2.8 * z - 1.1 * t)
}
