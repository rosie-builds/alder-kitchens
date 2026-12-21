import { projects } from '../data/site.js'
import { Arrow, ArrowUpRight, Star } from './Icons.jsx'

export default function Hero({ onBook }) {
  return (
    <section className="hero" id="top">
      <div className="container hero__head">
        <span className="label hero__label reveal">
          <Star />
          Kitchen design &amp; build — Perth, WA
        </span>

        <h1 className="display h1 hero__title reveal">
          Perth kitchen design &amp; renovations.
        </h1>

        <p className="lede hero__lede reveal">
          We design and build warm, hardworking kitchens for Perth homes. One team
          from first sketch to first breakfast, with fixed pricing and no surprises.
        </p>

        <div className="hero__cta reveal">
          <button className="btn btn--dark" onClick={onBook}>
            Book a free on-site consultation
            <Arrow />
          </button>
          <a className="link-arrow" href="#work">
            View our work
            <Arrow />
          </a>
        </div>
      </div>

      <div className="container">
        <div className="work" id="work">
          <ul className="work__grid">
            {projects.map((p) => (
              <li key={p.title} className={`work__card work__card--${p.tone} reveal`}>
                <a className="work__link" href="#project">
                  <span className="work__media">
                    <img src={p.image} alt={p.alt} />
                  </span>
                  <span className="work__pill">
                    <span className="work__pillText">{p.title}</span>
                    <span className="work__pillDot">
                      <ArrowUpRight size={12} />
                    </span>
                  </span>
                  <span className="work__meta">
                    <span>{p.meta}</span>
                    <span className="work__metaDot" aria-hidden="true">·</span>
                    <span>Kitchen &amp; pantry</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="work__foot">
            <span className="work__hint">Scroll to explore</span>
            <span className="work__count">01 — 03</span>
          </div>
        </div>
      </div>
    </section>
  )
}
