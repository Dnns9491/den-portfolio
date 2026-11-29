import { useRef } from 'react'
import usePointerMove from '../../hooks/usePointerMove'
import './CursorCoords.css'

// Live X / Y readout of the cursor, like a drafting tool.
function CursorCoords() {
  const valueRef = useRef(null)

  usePointerMove((event) => {
    if (valueRef.current) {
      valueRef.current.textContent = `X: ${Math.round(event.clientX)}  Y: ${Math.round(
        event.clientY,
      )}`
    }
  })

  return (
    <div className="cursor-coords" aria-hidden="true">
      <span className="cursor-coords-label">CURSOR</span>
      <span ref={valueRef}>X: ----  Y: ----</span>
    </div>
  )
}

export default CursorCoords
