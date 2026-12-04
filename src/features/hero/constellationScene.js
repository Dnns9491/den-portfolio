// The hero constellation. Every career stage is a fixed point; later stages
// reveal more of the network. Positions are in a roughly -1.2..1.2 box, y up.
// Copy for the panel under the slider lives in DETAILS, matched by id.

export const NODES = [
  {
    id: 'teaching',
    name: 'Teaching',
    year: '2018',
    nameSide: 'left',
    x: -1.2,
    y: 0.05,
    z: 0.18,
  },
  {
    id: 'physio',
    name: 'Physiotherapy',
    year: '2019',
    x: -0.72,
    y: 0.62,
    z: -0.22,
  },
  {
    id: 'sabbatical',
    name: 'Travel',
    year: '2019',
    x: -0.22,
    y: -0.72,
    z: 0.28,
  },
  {
    id: 'care',
    name: 'Healthcare',
    year: '2020',
    x: 0.02,
    y: 0.88,
    z: 0.02,
  },
  {
    id: 'recruiting',
    name: 'Recruitment',
    year: '2021',
    x: 0.38,
    y: -0.02,
    z: -0.26,
  },
  {
    id: 'init',
    name: 'FDM',
    year: '2022',
    x: 0.78,
    y: 0.52,
    z: 0.2,
  },
  {
    id: 'head',
    name: 'Sky',
    year: '2023–Present',
    x: 1.15,
    y: -0.02,
    z: 0,
  },
]

// `technical` marks the engineering stages, which use orange tags.
export const DETAILS = {
  teaching: {
    period: 'Aug 2018 – Jun 2019',
    role: 'English Teacher',
    place: 'Barcelona, Spain',
    description:
      'Planned and delivered English lessons to diverse age groups, adapting communication and teaching methods to different learning needs. Evaluated student progress, provided constructive feedback and organised educational and cultural activities.',
    skills: ['Communication', 'Presentation', 'Adaptability', 'Planning & Organisation'],
  },
  physio: {
    period: 'Jan 2019 – Jun 2019',
    role: 'Physiotherapy Assistant',
    place: 'Barcelona, Spain',
    description:
      'Worked alongside chartered physiotherapists, assisting with rehabilitation programmes and developing an understanding of patients’ individual needs. Built rapport and trust through active listening, supporting a personalised approach to recovery.',
    skills: ['Analytical Thinking', 'Active Listening', 'Problem-solving', 'Empathy'],
  },
  sabbatical: {
    period: 'Jun 2019 – Aug 2020',
    role: 'Travel & Volunteering',
    place: 'Sabbatical · South America & Europe',
    description:
      'Spent over a year travelling and volunteering across South America and Europe, becoming immersed in local cultures and communities. Took on a diverse range of roles, from teaching English and translating in the Amazon rainforest to working in hospitality in Rio de Janeiro, assisting tour guides and contributing to agriculture and permaculture projects in the Galápagos Islands.',
    skills: ['Independence', 'Adaptability', 'Learning Agility', 'Resourceful'],
  },
  care: {
    period: 'Aug 2020 – Jul 2021',
    role: 'Healthcare Worker',
    place: 'United Kingdom',
    description:
      'Provided personalised care and support to individuals with complex physical, learning and behavioural needs. Adapted to individual circumstances, collaborated with healthcare professionals and maintained high standards of care through patience, empathy and effective communication.',
    skills: ['Empathy', 'Accountability', 'Attention to Detail', 'Collaboration'],
  },
  recruiting: {
    period: 'Nov 2021 – May 2022',
    role: 'Recruitment Consultant',
    place: 'Gravitas Recruitment Group',
    description:
      'Specialised in software engineering recruitment, working directly with FTSE 250 clients to understand technical hiring requirements and connect engineering talent with technology teams. Managed recruitment processes, built strong client and candidate relationships, and generated £37,000 in billings within my first month.',
    skills: ['Stakeholder Management', 'Negotiation', 'Commercial Awareness', 'Requirements Gathering'],
  },
  init: {
    period: 'Oct 2022 – Jun 2023',
    role: 'Software Engineer',
    place: 'FDM Group',
    technical: true,
    description:
      'Transitioned into software engineering through an intensive 14-week Java development programme, developing foundations in backend engineering, object-oriented programming, automated testing and full-stack development. Applied these skills through practical projects, including leading the full-stack development of an internal application within an Agile environment.',
    skills: ['Java', 'Spring Boot', 'Full Stack Development', 'Leadership', 'Agile'],
  },
  head: {
    period: 'Jun 2023 – Present',
    role: 'Software Engineer',
    place: 'Sky (via FDM)',
    technical: true,
    description:
      'Designing, developing and operating distributed systems across a global streaming platform, spanning backend engineering, cloud infrastructure, automation and production reliability. Embracing AI-assisted development to enhance technical planning, accelerate software delivery and improve engineering productivity, while maintaining ownership of technical decisions, code quality and security.',
    skills: ['Backend Engineering', 'SDLC', 'Agentic Workflows', 'AI-assisted Engineering'],
  },
}

// Resting network. Links into the selected node are drawn in orange on top.
export const LINKS = [
  [0, 1],
  [0, 2],
  [1, 2],
  [1, 3],
  [2, 3],
  [0, 4],
  [1, 4],
  [2, 4],
  [3, 4],
  [3, 5],
  [4, 5],
  [4, 6],
  [5, 6],
]

const MINT = 'rgb(190, 230, 210)'
const ORANGE = 'rgb(255, 154, 77)'
const FOCAL = 4.4

function mulberry32(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function createScene() {
  const rand = mulberry32(11)
  const stars = Array.from({ length: 48 }, () => ({
    x: (rand() * 2 - 1) * 1.8,
    y: (rand() * 2 - 1) * 1.2,
    z: (rand() * 2 - 1) * 0.5,
  }))
  return { stars, appear: new Float32Array(NODES.length), look: { rot: 0.15, tilt: 0.42 } }
}

function project(x, y, z, rot, tilt, width, height) {
  const cos = Math.cos(rot)
  const sin = Math.sin(rot)
  const rx = x * cos - z * sin
  const rz = x * sin + z * cos
  const cosT = Math.cos(tilt)
  const sinT = Math.sin(tilt)
  const ty = y * cosT - rz * sinT
  const tz = y * sinT + rz * cosT
  const depth = FOCAL / (FOCAL - tz)
  // About 55% larger than the previous short plot, with room for the labels.
  const scale = Math.min((width - 40) / 2.55, (height - 28) / 1.97)
  return {
    x: width / 2 + rx * depth * scale,
    y: height / 2 + 6 - ty * depth * scale,
    depth,
  }
}

/** How formed node `index` is at `progress` (0 = only Teaching, length-1 = Sky). */
export function nodeStrength(index, progress) {
  if (index === 0) return 1
  return Math.min(1, Math.max(0, progress - (index - 1)))
}

/** Nodes that have started to appear, so links and clicks can include them. */
export function visibleCount(progress) {
  let count = 1
  for (let i = 1; i < NODES.length; i++) {
    if (nodeStrength(i, progress) > 0.04) count = i + 1
  }
  return count
}

/** Orange links: every neighbour of the selection, and every earlier role when Sky is selected. */
function orangeLinks(active, revealed) {
  const sky = NODES.length - 1
  if (active === sky) {
    return Array.from({ length: revealed - 1 }, (_, i) => [i, sky])
  }
  return LINKS.filter(([a, b]) => a < revealed && b < revealed && (a === active || b === active))
}

function drawLink(ctx, from, to, orange, alpha, time) {
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.lineWidth = orange ? 1.5 : 1
  ctx.strokeStyle = orange ? ORANGE : MINT
  ctx.setLineDash(orange ? [] : [4, 6])
  ctx.lineDashOffset = orange ? 0 : -time * 18
  ctx.beginPath()
  ctx.moveTo(from.x, from.y)
  ctx.lineTo(to.x, to.y)
  ctx.stroke()
  ctx.restore()
}

function drawNode(ctx, node, point, { active, appear, time, width }) {
  // Unreached roles stay faintly present, then brighten as the career reaches them.
  const presence = 0.32 + 0.68 * appear
  const radius = (active ? 7 : 4.2) * point.depth * (0.82 + 0.18 * appear)
  ctx.save()
  ctx.globalAlpha = presence * (active ? 1 : 0.8)
  ctx.fillStyle = active ? ORANGE : MINT
  ctx.beginPath()
  ctx.arc(point.x, point.y, radius, 0, Math.PI * 2)
  ctx.fill()

  if (active) {
    ctx.strokeStyle = ORANGE
    ctx.lineWidth = 1
    ctx.setLineDash([3, 4])
    ctx.lineDashOffset = time * 14
    ctx.beginPath()
    ctx.arc(point.x, point.y, radius + 9, 0, Math.PI * 2)
    ctx.stroke()
    ctx.globalAlpha = appear * 0.55
    ctx.beginPath()
    ctx.arc(point.x, point.y, radius + 18, 0, Math.PI * 2)
    ctx.stroke()
  }
  ctx.restore()

  ctx.save()
  ctx.globalAlpha = presence * (active ? 1 : 0.82)
  ctx.fillStyle = active ? '#f7f7f7' : MINT
  ctx.font = `500 ${active ? 15 : 13}px Inter, system-ui, sans-serif`
  if (node.nameSide === 'left') {
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'
    ctx.fillText(node.name, point.x - radius - 10, point.y)
  } else {
    ctx.textAlign = 'center'
    ctx.textBaseline = 'bottom'
    ctx.fillText(node.name, point.x, point.y - radius - 8)
  }
  ctx.font = '500 11px Inter, system-ui, sans-serif'
  ctx.fillStyle = ORANGE
  ctx.textBaseline = 'top'
  const yearGap = active ? 26 : 8
  const yearWidth = ctx.measureText(node.year).width
  let yearX = point.x
  ctx.textAlign = 'center'
  if (yearX + yearWidth / 2 > width - 12) {
    ctx.textAlign = 'right'
    yearX = width - 12
  } else if (yearX - yearWidth / 2 < 12) {
    ctx.textAlign = 'left'
    yearX = 12
  }
  ctx.fillText(node.year, yearX, point.y + radius + yearGap)
  ctx.restore()
}

/**
 * Draws one frame and returns each node's screen position, for hit testing.
 * `scene.appear` eases toward 1 for revealed nodes and 0 for the rest.
 */
export function renderConstellation(ctx, scene, view) {
  const { width, height, dpr, time, progress, active, reduced, step, pointer } = view
  const revealed = visibleCount(progress)
  // Idle rock, unless the cursor is over the canvas, in which case it leans that way.
  const targetRot = !pointer || reduced ? (reduced ? 0.15 : Math.sin(time * 0.35) * 0.38) : pointer.x * 0.55
  const targetTilt = !pointer || reduced ? (reduced ? 0.42 : 0.4 + Math.sin(time * 0.22) * 0.06) : 0.42 - pointer.y * 0.28
  const ease = reduced ? 1 : Math.min(1, 0.08 * step)
  scene.look.rot += (targetRot - scene.look.rot) * ease
  scene.look.tilt += (targetTilt - scene.look.tilt) * ease
  const rot = scene.look.rot
  const tilt = scene.look.tilt

  for (let i = 0; i < NODES.length; i++) {
    const target = nodeStrength(i, progress)
    // Follow the slider closely, with a little ease so nodes don't pop.
    scene.appear[i] = reduced ? target : scene.appear[i] + (target - scene.appear[i]) * Math.min(1, 0.2 * step)
  }

  const points = NODES.map((node) => project(node.x, node.y, node.z, rot, tilt, width, height))

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, width, height)

  for (const star of scene.stars) {
    const p = project(star.x, star.y, star.z, rot * 0.6, tilt, width, height)
    ctx.globalAlpha = 0.28
    ctx.fillStyle = MINT
    ctx.fillRect(p.x, p.y, 1.4, 1.4)
  }
  ctx.globalAlpha = 1

  const highlighted = new Set(orangeLinks(active, revealed).map(([a, b]) => `${a}:${b}`))

  LINKS.forEach(([a, b]) => {
    if (highlighted.has(`${a}:${b}`) || highlighted.has(`${b}:${a}`)) return
    const alpha = Math.min(scene.appear[a], scene.appear[b]) * 0.4
    if (alpha < 0.02) return
    drawLink(ctx, points[a], points[b], false, alpha, time)
  })

  orangeLinks(active, revealed).forEach(([a, b]) => {
    const alpha = Math.min(scene.appear[a], scene.appear[b]) * 0.9
    if (alpha < 0.02) return
    drawLink(ctx, points[a], points[b], true, alpha, time)
  })

  NODES.forEach((node, i) => {
    drawNode(ctx, node, points[i], { active: i === active, appear: scene.appear[i], time, width })
  })

  return points
}
