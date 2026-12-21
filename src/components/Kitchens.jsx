import { useCallback, useEffect, useRef, useState } from 'react'
import { kitchenSlides } from '../data/site.js'
import { Arrow, ArrowLeft, ArrowUpRight } from './Icons.jsx'

export default function Kitchens() {
  const railRef = useRef(null)
  const [index, setIndex] = useState(0)

  const measure = useCallback(() => {
    const rail = railRef.current
    if (!rail) return
    const cards = Array.from(rail.querySelectorAll('.kcard'))
    if (!cards.length) return
    const center = rail.scrollLeft + rail.clientWidth / 2
    let best = 0
    let bestDist = Infinity
    cards.forEach((card, i) => {
      const mid = card.offsetLeft + card.offsetWidth / 2
      const dist = Math.abs(mid - center)
      if (dist < bestDist) {
        bestDist = dist
        best = i
      }
    })
    setIndex(best)
  }, [])

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return
    measure()
    rail.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      rail.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  const go = (dir) => {
    const rail = railRef.current
    if (!rail) return
    const card = rail.querySelector('.kcard')
    const step = card ? card.offsetWidth + 20 : rail.clientWidth * 0.6
    rail.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  const goTo = (i) => {
    const rail = railRef.current
    if (!rail) return
    const card = rail.querySelectorAll('.kcard')[i]
    if (!card) return
    rail.scrollTo({ left: card.offsetLeft - (rail.clientWidth - card.offsetWidth) / 2, behavior: 'smooth' })
  }

  return (
    <section className="kitchens" id="journal">
      <div className="container kitchens__head">
        <span className="label reveal">
          <span className="dot" />
          04 — Kitchens
        </span>
        <h2 className="display h2 reveal">Inside our Perth kitchens.</h2>
      </div>

      <div className="kitchens__railWrap">
        <button className="kitchens__arrow kitchens__arrow--prev" onClick={() => go(-1)} aria-label="Previous kitchen">
          <ArrowLeft size={16} />
        </button>

        <div className="kitchens__rail" ref={railRef} tabIndex={0} aria-label="Kitchen gallery">
          {kitchenSlides.map((s) => (
            <article className="kcard" key={s.title}>
              <img src={s.image} alt={s.alt} loading="lazy" />
              <span className="kcard__shade" />
              <span className="kcard__kicker">{s.kicker}</span>
              <h3 className="display kcard__title">{s.title}</h3>
              <span className="kcard__go" aria-hidden="true">
                <ArrowUpRight size={13} />
              </span>
            </article>
          ))}
        </div>

        <button className="kitchens__arrow kitchens__arrow--next" onClick={() => go(1)} aria-label="Next kitchen">
          <Arrow size={16} />
        </button>
      </div>

      <div className="container kitchens__foot">
        <div className="kitchens__dots" role="tablist" aria-label="Choose a kitchen">
          {kitchenSlides.map((s, i) => (
            <button
              key={s.title}
              role="tab"
              aria-selected={i === index}
              aria-label={s.title}
              className={`dotBtn${i === index ? ' dotBtn--on' : ''}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>

        <figure className="quote reveal">
          <span className="label quote__label">
            <span className="dot" />
            01 — Client story
          </span>
          <blockquote>
            &ldquo;They solved a room we had stopped using. The pantry now does more work
            than the kitchen did, and it still feels like the old house.&rdquo;
          </blockquote>
          <figcaption>Claire &amp; Tom — Mount Lawley</figcaption>
          <a className="btn btn--dark quote__btn" href="#project">
            Read the full story
            <Arrow />
          </a>
        </figure>
      </div>
    </section>
  )
}
