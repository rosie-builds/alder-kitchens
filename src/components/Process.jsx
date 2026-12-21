import { steps } from '../data/site.js'
import { Arrow } from './Icons.jsx'

export default function Process() {
  return (
    <section className="process section" id="process">
      <div className="container">
        <div className="process__head">
          <div>
            <span className="label reveal">
              <span className="dot" />
              06 — The studio
            </span>
            <h2 className="display h2 process__title reveal">How can we work together?</h2>
          </div>
          <p className="lede process__lede reveal">
            Four steps, one contract, and the same two people from the first visit to the
            last coat of oil. No sales team, no subcontractor surprises.
          </p>
        </div>

        <ol className="process__grid">
          {steps.map((s) => (
            <li className="step reveal" key={s.n}>
              <span className="step__n">{s.n}</span>
              <h3 className="display step__title">{s.title}</h3>
              <p className="step__copy">{s.copy}</p>
            </li>
          ))}
        </ol>

        <div className="process__foot reveal">
          <p>
            Kitchens from $45,000 · Pantries from $18,000 · Fixed price after the first visit.
          </p>
          <a className="link-arrow" href="#enquire">
            Start with a visit
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  )
}
