// Geometry lives in a fixed 800 x 480 "stage" that the component scales to fit.
//   asm = the part's place in the assembled computer
//   exp = where the part drifts to when the computer is blown apart
//   fin = the part's final spot in the architecture blueprint
//
// Edit the text (label, tech, description, items) freely - it's your content.

export const STAGE = { width: 800, height: 480 }

export const blueprintNodes = [
  {
    id: 'frontend',
    glyph: '▣',
    label: 'FRONTEND',
    tech: 'React / TypeScript',
    heading: '01 / FRONTEND DEVELOPMENT',
    description:
      'Building React and TypeScript interfaces with JavaScript, HTML and CSS.',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML/CSS'],
    asm: { x: 110, y: 10, w: 380, h: 240, r: 0 }, // monitor
    exp: { x: 30, y: -20, w: 380, h: 240, r: -9 },
    fin: { x: 200, y: 20, w: 400, h: 64, r: 0 },
  },
  {
    id: 'backend',
    glyph: '{ }',
    label: 'BACKEND',
    tech: 'Java / Spring Boot',
    heading: '02 / BACKEND ENGINEERING',
    description:
      'Building Java Spring Boot microservices and REST APIs, focused on data correctness, validation and resilience.',
    items: ['Java', 'Spring Boot', 'REST APIs', 'Microservices'],
    asm: { x: 130, y: 345, w: 340, h: 56, r: 0 }, // keyboard
    exp: { x: 150, y: 410, w: 340, h: 56, r: 6 },
    fin: { x: 200, y: 120, w: 400, h: 64, r: 0 },
  },
  {
    id: 'data',
    glyph: '▤',
    label: 'DATA',
    tech: 'PostgreSQL / Kafka',
    heading: '03 / DATA & MESSAGING',
    description:
      'Querying relational data with SQL and PostgreSQL, plus Kafka messaging and Solr search across streaming services.',
    items: ['SQL', 'PostgreSQL', 'Kafka', 'Solr'],
    asm: { x: 560, y: 60, w: 130, h: 270, r: 0 }, // tower
    exp: { x: 640, y: 0, w: 130, h: 270, r: 12 },
    fin: { x: 20, y: 230, w: 240, h: 64, r: 0 },
  },
  {
    id: 'devops',
    glyph: '◇',
    label: 'DEVOPS',
    tech: 'Kubernetes / AWS',
    heading: '04 / CLOUD & DEVOPS',
    description:
      'Running Kubernetes workloads on AWS with Docker and Terraform, shipped through Jenkins and GitHub Actions CI/CD and monitored with Grafana and Prometheus.',
    items: ['Kubernetes', 'AWS', 'Terraform', 'Docker', 'Jenkins', 'GitHub Actions', 'Grafana', 'Prometheus'],
    asm: { x: 220, y: 300, w: 160, h: 16, r: 0 }, // stand base
    exp: { x: 30, y: 300, w: 160, h: 16, r: -18 },
    fin: { x: 280, y: 230, w: 240, h: 64, r: 0 },
  },
  {
    id: 'testing',
    glyph: '✓',
    label: 'TESTING',
    tech: 'JUnit / Jest / Cypress',
    heading: '05 / TESTING & QUALITY',
    description:
      'Writing automated tests across the stack: JUnit, Spock and Groovy on the backend, Jest, React Testing Library and Cypress on the frontend.',
    items: ['JUnit', 'Spock', 'Groovy', 'Jest', 'React Testing Library', 'Cypress'],
    asm: { x: 280, y: 250, w: 40, h: 50, r: 0 }, // stand neck
    exp: { x: 470, y: 270, w: 40, h: 50, r: 40 },
    fin: { x: 540, y: 230, w: 240, h: 64, r: 0 },
  },
]

// Connecting lines of the blueprint (stage coordinates).
export const blueprintLines = [
  'M400 84 V120',
  'M400 184 V207 H140 V230',
  'M400 184 V230',
  'M400 184 V207 H660 V230',
]

// Small details that make the assembled computer look like the real thing.
// They sit on top of the main parts, then fly off and fade as it opens up.
const keys = Array.from({ length: 30 }, (_, i) => {
  const row = Math.floor(i / 10)
  const col = i % 10
  return {
    kind: 'key',
    x: 142 + col * 32 + (row === 1 ? 8 : 0),
    y: 351 + row * 13,
    w: 28,
    h: 10,
  }
})

const codeWidths = [120, 200, 150, 90, 170, 130, 110]
const codeIndents = [0, 0, 18, 18, 0, 18, 0]
const codeLines = codeWidths.map((w, k) => ({
  kind: k % 3 === 0 ? 'code' : 'code alt',
  x: 202 + codeIndents[k],
  y: 54 + k * 22,
  w,
  h: 8,
}))

const rawPieces = [
  // keyboard
  ...keys,
  { kind: 'space', x: 200, y: 390, w: 200, h: 8 },

  // monitor: webcam, screen, window chrome, sidebar, code, power LED
  { kind: 'cam', x: 297, y: 15, w: 6, h: 6 },
  { kind: 'screen', x: 124, y: 24, w: 352, h: 196 },
  { kind: 'bar', x: 124, y: 24, w: 352, h: 16 },
  { kind: 'dot dot-r', x: 131, y: 29, w: 6, h: 6 },
  { kind: 'dot dot-y', x: 141, y: 29, w: 6, h: 6 },
  { kind: 'dot dot-g', x: 151, y: 29, w: 6, h: 6 },
  { kind: 'panel', x: 124, y: 40, w: 64, h: 180 },
  ...codeLines,
  { kind: 'led', x: 296, y: 231, w: 8, h: 8 },

  // mouse
  { kind: 'mouse', x: 505, y: 350, w: 34, h: 52 },
  { kind: 'seam', x: 505, y: 374, w: 34, h: 1 },
  { kind: 'wheel', x: 519, y: 358, w: 6, h: 12 },

  // tower: drive bays, power button, vents, ports
  { kind: 'bay', x: 576, y: 78, w: 98, h: 16 },
  { kind: 'bay', x: 576, y: 100, w: 98, h: 16 },
  { kind: 'power', x: 615, y: 134, w: 20, h: 20 },
  { kind: 'led', x: 657, y: 140, w: 8, h: 8 },
  ...Array.from({ length: 7 }, (_, k) => ({
    kind: 'vent',
    x: 578,
    y: 190 + k * 10,
    w: 94,
    h: 3,
  })),
  { kind: 'port', x: 584, y: 300, w: 20, h: 8 },
  { kind: 'port', x: 612, y: 300, w: 20, h: 8 },
  { kind: 'port', x: 640, y: 300, w: 20, h: 8 },
]

// Deterministic "random" so the explosion looks the same every render.
const pseudoRandom = (i) => {
  const v = Math.sin((i + 1) * 12.9898) * 43758.5453
  return v - Math.floor(v)
}

export const blueprintPieces = rawPieces.map((piece, i) => {
  const rnd = pseudoRandom(i)
  const cx = piece.x + piece.w / 2 - 400
  const cy = piece.y + piece.h / 2 - 200
  const len = Math.hypot(cx, cy) || 1
  return {
    ...piece,
    dx: (cx / len) * (200 + rnd * 240) + (rnd - 0.5) * 140,
    dy: (cy / len) * (150 + rnd * 180) + (pseudoRandom(i + 40) - 0.5) * 160,
    rot: (rnd - 0.5) * 200,
  }
})
