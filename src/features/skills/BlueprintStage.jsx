import {
  STAGE,
  blueprintLines,
  blueprintNodes,
  blueprintPieces,
} from '../../data/blueprint'
import { clamp, easeInOutCubic, lerp, range } from '../../lib/math'
import { TIMELINE } from './timeline'

const lerpRect = (a, b, t) => ({
  x: lerp(a.x, b.x, t),
  y: lerp(a.y, b.y, t),
  w: lerp(a.w, b.w, t),
  h: lerp(a.h, b.h, t),
  r: lerp(a.r, b.r, t),
})

// The computer-to-blueprint scene. Purely presentational: everything it draws
// is derived from `progress` (0 -> 1), see ./timeline.js.
function BlueprintStage({ progress, scale, activeId, onSelect }) {
  const explode = easeInOutCubic(range(progress, ...TIMELINE.explode))
  const morph = easeInOutCubic(range(progress, ...TIMELINE.morph))
  const lineDraw = range(progress, ...TIMELINE.lines)
  const detailOpacity = range(progress, ...TIMELINE.detail)
  const labelOpacity = range(progress, ...TIMELINE.labels)
  const live = progress >= TIMELINE.live

  const active =
    blueprintNodes.find((node) => node.id === activeId) ?? blueprintNodes[0]

  return (
    <div
      className="bp-stage-wrap"
      style={{ width: STAGE.width * scale, height: STAGE.height * scale }}
    >
      <div
        className="bp-stage"
        style={{
          width: STAGE.width,
          height: STAGE.height,
          transform: `scale(${scale})`,
        }}
      >
        {/* Connecting lines + travelling data packets */}
        <svg
          className="bp-lines"
          viewBox={`0 0 ${STAGE.width} ${STAGE.height}`}
          aria-hidden="true"
        >
          {blueprintLines.map((d) => (
            <path
              key={d}
              d={d}
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={1 - lineDraw}
            />
          ))}
          {lineDraw >= 1 &&
            blueprintLines.map((d, i) => (
              <circle key={d} r="3.5" className="bp-packet">
                <animateMotion
                  dur="2.4s"
                  begin={`${i * 0.6}s`}
                  repeatCount="indefinite"
                  path={d}
                />
              </circle>
            ))}
        </svg>

        {/* Parts of the computer that become the skill components */}
        {blueprintNodes.map((node) => {
          const rect = lerpRect(lerpRect(node.asm, node.exp, explode), node.fin, morph)
          const isActive = live && node.id === activeId
          return (
            <button
              key={node.id}
              type="button"
              className={`bp-node${live ? ' is-live' : ''}${isActive ? ' is-active' : ''}`}
              disabled={!live}
              aria-pressed={isActive}
              onClick={() => onSelect(node.id)}
              style={{
                left: rect.x,
                top: rect.y,
                width: rect.w,
                height: rect.h,
                transform: `rotate(${rect.r}deg)`,
              }}
            >
              <span className="bp-node-content" style={{ opacity: labelOpacity }}>
                <span className="bp-node-label">
                  {node.glyph} {node.label}
                </span>
                <span className="bp-node-tech">{node.tech}</span>
              </span>
            </button>
          )
        })}

        {/* Small details of the computer that fly apart and vanish.
            Drawn on top of the main parts so they stay visible. */}
        {blueprintPieces.map((piece, i) => {
          const travel = explode + 0.35 * morph
          return (
            <span
              key={i}
              className={`bp-piece ${piece.kind}`}
              style={{
                left: piece.x,
                top: piece.y,
                width: piece.w,
                height: piece.h,
                opacity: clamp(1 - morph * 1.6),
                transform: `translate(${piece.dx * travel}px, ${
                  piece.dy * travel
                }px) rotate(${piece.rot * explode}deg) scale(${1 - 0.5 * morph})`,
              }}
            />
          )
        })}

        <div className="bp-detail" style={{ opacity: detailOpacity }}>
          <h3 key={active.id}>{active.heading}</h3>
          <p>{active.description}</p>
          <div className="tags">
            {active.items.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlueprintStage
