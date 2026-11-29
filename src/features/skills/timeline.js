// Scroll timeline of the skills scene, as fractions (0 -> 1) of the pinned section.
//   0.00 - 0.10  assembled computer
//   0.10 - 0.45  computer blows apart into pieces
//   0.45 - 0.78  pieces morph into the architecture blueprint
//   0.78 - 0.90  connecting lines draw in
//   0.88 - 0.97  detail panel fades in
//   0.98 +       nodes become clickable
export const TIMELINE = {
  explode: [0.1, 0.45],
  morph: [0.45, 0.78],
  lines: [0.78, 0.9],
  labels: [0.66, 0.78],
  detail: [0.88, 0.97],
  live: 0.98,
}

export function captionFor(progress) {
  if (progress > TIMELINE.morph[1]) return 'System architecture / select a component'
  if (progress > TIMELINE.explode[0]) return 'Disassembling…'
  return 'Scroll to open it up ↓'
}
