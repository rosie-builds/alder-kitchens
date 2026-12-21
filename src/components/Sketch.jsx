import { useState } from 'react'
import { sketchTabs } from '../data/site.js'
import { Arrow } from './Icons.jsx'

export default function Sketch() {
  const [active, setActive] = useState(sketchTabs[0].id)
  const tab = sketchTabs.find((t) => t.id === active) ?? sketchTabs[0]

  return (
    <section className="sketch section" id="about">
      <div className="container">
        <div className="sketch__head">
          <span className="label reveal">
            <span className="dot" />
            02 — How a kitchen happens
          </span>
          <h2 className="display h2 sketch__title reveal">
            From first sketch to first breakfast.
          </h2>
        </div>

        <div className="sketch__stage reveal">
          <figure className="sketch__card sketch__card--a">
            <img src={tab.imageA} alt={tab.altA} key={tab.imageA} />
            <figcaption>{tab.captionA}</figcaption>
          </figure>

          <figure className="sketch__card sketch__card--b">
            <img src={tab.imageB} alt={tab.altB} key={tab.imageB} />
            <figcaption>{tab.captionB}</figcaption>
          </figure>
        </div>

        <div className="sketch__tabs reveal" role="tablist" aria-label="Design stages">
          {sketchTabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={t.id === active}
              className={`chip${t.id === active ? ' chip--on' : ''}`}
              onClick={() => setActive(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <p className="sketch__copy reveal">{tab.copy}</p>

        <a className="link-arrow sketch__link reveal" href="#process">
          What&rsquo;s included
          <Arrow />
        </a>
      </div>
    </section>
  )
}
