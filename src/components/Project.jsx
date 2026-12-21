import { Arrow } from './Icons.jsx'

const specs = [
  ['Location', 'Somerset Street, Perth'],
  ['Scope', 'Kitchen, pantry & laundry'],
  ['Completed', 'March 2026'],
  ['Duration', '9 weeks on site'],
  ['Materials', 'American oak, honed travertine, brass'],
]

export default function Project({ onBook }) {
  return (
    <section className="proj" id="project">
      <div className="container">
        <figure className="proj__hero reveal">
          <img src="images/somerset.jpg" alt="Renovated heritage kitchen with a long oak island and garden windows" loading="lazy" />
          <figcaption className="proj__cap">
            <span className="label label--onImage">
              <span className="dot" />
              08 — Project
            </span>
          </figcaption>
        </figure>

        <div className="proj__grid">
          <div className="proj__intro">
            <h2 className="display h2 reveal">Kitchen renovation in Somerset.</h2>
            <p className="lede reveal">
              A 1920s cottage with a kitchen the family had stopped using. We opened the back
              wall, moved the sink to the garden window and built the pantry into the old
              laundry. The room went from two doors and a corridor to one long bench that
              faces the trees.
            </p>
            <div className="proj__actions reveal">
              <button className="btn btn--dark" onClick={onBook}>
                Enquire about a similar project
                <Arrow />
              </button>
              <a className="link-arrow" href="#work">
                See all work
                <Arrow />
              </a>
            </div>
          </div>

          <div className="proj__side reveal">
            <dl className="specs">
              {specs.map(([k, v]) => (
                <div className="specs__row" key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <img className="proj__detail" src="images/somerset-detail.jpg" alt="Oak cabinet door with a brass knob and stone benchtop" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  )
}
