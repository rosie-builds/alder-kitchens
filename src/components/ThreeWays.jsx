import { useState } from 'react'
import { layouts } from '../data/site.js'
import { Arrow, ArrowLeft } from './Icons.jsx'

export default function ThreeWays({ onBook }) {
  const [active, setActive] = useState(0)
  const layout = layouts[active]

  const shift = (dir) => setActive((i) => (i + dir + layouts.length) % layouts.length)

  return (
    <section className="ways section" id="services">
      <div className="container">
        <div className="ways__panel reveal">
          <div className="ways__copy">
            <span className="label label--onDark">
              <span className="dot" />
              05 — Layout studies
            </span>
            <h2 className="display h2 ways__title">One kitchen, three ways.</h2>
            <p className="ways__text">
              Every plan gets three honest options at the same budget, so you can see how
              the room changes before you commit. Same footprint, different life.
            </p>

            <div className="ways__tabs" role="tablist" aria-label="Layout style">
              {layouts.map((l, i) => (
                <button
                  key={l.id}
                  role="tab"
                  aria-selected={i === active}
                  className={`ways__tab${i === active ? ' ways__tab--on' : ''}`}
                  onClick={() => setActive(i)}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <p className="ways__note">{layout.copy}</p>

            <button className="btn btn--ghostLight ways__btn" onClick={onBook}>
              Book a free quote
              <Arrow />
            </button>
          </div>

          <div className="ways__stage">
            {layouts.map((l, i) => (
              <img
                key={l.id}
                src={l.image}
                alt={l.alt}
                className={`ways__img${i === active ? ' ways__img--on' : ''}`}
                loading="lazy"
              />
            ))}
            <div className="ways__controls">
              <button className="ways__arrow" onClick={() => shift(-1)} aria-label="Previous layout">
                <ArrowLeft size={13} />
              </button>
              <div className="ways__dots">
                {layouts.map((l, i) => (
                  <button
                    key={l.id}
                    className={`dotBtn dotBtn--onDark${i === active ? ' dotBtn--on' : ''}`}
                    onClick={() => setActive(i)}
                    aria-label={l.label}
                    aria-selected={i === active}
                    role="tab"
                  />
                ))}
              </div>
              <span className="ways__hint">Drag to rotate</span>
              <button className="ways__arrow" onClick={() => shift(1)} aria-label="Next layout">
                <Arrow size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
