import { useState } from 'react'
import Kitchen3D from './Kitchen3D.jsx'

const layouts = ['Island', 'Galley', 'L-shape']
const specs = [
  ['Island', '4.3 m bench, seats three'],
  ['Galley', 'two runs, walk-in pantry'],
  ['L-shape', 'corner return, window bench'],
]

export default function Studio() {
  const [lay, setLay] = useState(0)

  return (
    <section className="studio section" id="studio">
      <div className="container">
        <div className="studio__panel reveal">
          <div className="studio__copy">
            <span className="label label--onDark">
              <span className="dot" />
              03 — In-browser studio
            </span>
            <h2 className="display h2 studio__title">Step inside the kitchen.</h2>
            <p className="studio__text">
              Oak, stone and brass — the same room, three honest layouts. Drag to orbit,
              tap a cabinet to open it, and switch on the evening light.
            </p>

            <div className="studio__tabs" role="tablist" aria-label="Layout">
              {layouts.map((t, i) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={i === lay}
                  className={`studio__tab${i === lay ? ' studio__tab--on' : ''}`}
                  onClick={() => setLay(i)}
                >
                  {t}
                </button>
              ))}
            </div>

            <ul className="studio__specs">
              {specs.map(([name, note]) => (
                <li key={name}>
                  <b>{name}</b> {note}
                </li>
              ))}
            </ul>
          </div>

          <div className="studio__stage">
            <Kitchen3D layout={lay} />
          </div>
        </div>
      </div>
    </section>
  )
}
