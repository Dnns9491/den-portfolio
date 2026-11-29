import earlyCareer from '../../data/earlyCareer'
import experience from '../../data/experience'

// The hero's particle stages, oldest first. Each stage pairs a shape with a
// role from data/earlyCareer.js or data/experience.js, matched by `id`.
const STAGES = [
  { id: 'teaching', label: 'Teacher · 2018', shape: 'teach' },
  { id: 'physio', label: 'Physio · 2019', shape: 'pulse' },
  { id: 'sabbatical', label: 'Travel · 2019', shape: 'arc' },
  { id: 'care', label: 'Care · 2020', shape: 'cross' },
  { id: 'recruiting', label: 'Recruiter · 2021', shape: 'network' },
  { id: 'init', label: 'FDM · 2022', shape: 'sphere' },
  { id: 'platform', label: 'Platform', shape: 'torus' },
  { id: 'reliability', label: 'Reliability', shape: 'wave' },
  { id: 'head', label: 'Sky · HEAD', shape: 'sky' },
]

const earlyById = Object.fromEntries(earlyCareer.map((role) => [role.id, role]))
const commitById = Object.fromEntries(experience.map((commit) => [commit.id, commit]))

function captionFor(id) {
  const early = earlyById[id]
  if (early) {
    return {
      head: `${early.title} · ${early.employer}`,
      detail: `${early.place} · ${early.period}`,
    }
  }
  const commit = commitById[id]
  return {
    head: `${commit.hash} · ${commit.message}`,
    detail: `${commit.subtitle} · ${commit.period}`,
  }
}

export const FORMS = STAGES.map(({ id, label, shape }) => ({
  id,
  label,
  shape,
  caption: captionFor(id),
}))

export const CYCLE_MS = 6000
