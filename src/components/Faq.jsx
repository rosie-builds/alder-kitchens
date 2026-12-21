import { useState } from 'react'
import { faqs } from '../data/site.js'
import { Plus } from './Icons.jsx'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="faq section" id="faq">
      <div className="container faq__grid">
        <div className="faq__intro">
          <span className="label reveal">
            <span className="dot" />
            10 — Before we visit
          </span>
          <h2 className="display h2 reveal">Before we visit.</h2>
          <p className="lede reveal">
            The questions that come up on the first call, answered plainly. Anything else,
            ask us directly.
          </p>
        </div>

        <div className="faq__list reveal">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div className={`qa${isOpen ? ' qa--open' : ''}`} key={f.q}>
                <button
                  className="qa__head"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="qa__q">{f.q}</span>
                  <Plus open={isOpen} />
                </button>
                <div className="qa__body">
                  <div className="qa__inner">
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
