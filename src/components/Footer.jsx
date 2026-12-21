import { Arrow, Logo } from './Icons.jsx'

export default function Footer({ onBook }) {
  return (
    <footer className="foot">
      <div className="container">
        <div className="foot__top reveal">
          <h2 className="display h2 foot__headline">Let&rsquo;s design your kitchen.</h2>
          <div className="foot__topSide">
            <p>
              Free on-site consultation, no obligation. We come to you with samples, a tape
              and a sketchbook.
            </p>
            <button className="btn btn--light" onClick={onBook}>
              Book a free consultation
              <Arrow />
            </button>
          </div>
        </div>

        <div className="foot__cols">
          <div className="foot__col foot__col--brand">
            <a className="brand brand--foot" href="#top">
              <Logo className="brand__mark" />
              <span className="brand__text">
                <span className="brand__name">Alder</span>
                <span className="brand__sub">Perth</span>
              </span>
            </a>
            <p className="foot__blurb">
              Kitchen design, cabinetry and renovations in Perth, Western Australia. Designed
              and built by one team.
            </p>
          </div>

          <div className="foot__col">
            <h3>Studio</h3>
            <p>
              14 Glyde Street
              <br />
              Mosman Park WA 6012
            </p>
            <p>
              <a href="tel:+61861000008">(08) 6100 008</a>
              <br />
              <a href="mailto:hello@alder.studio">hello@alder.studio</a>
            </p>
            <p className="foot__hours">Mon – Fri, 8am – 4pm</p>
          </div>

          <div className="foot__col">
            <h3>Explore</h3>
            <ul>
              <li><a href="#work">Our work</a></li>
              <li><a href="#about">How we work</a></li>
              <li><a href="#services">Layout studies</a></li>
              <li><a href="#areas">Service areas</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>

          <div className="foot__col">
            <h3>Services</h3>
            <ul>
              <li><a href="#enquire">Kitchen renovations</a></li>
              <li><a href="#enquire">Butler&rsquo;s pantries</a></li>
              <li><a href="#enquire">Outdoor kitchens</a></li>
              <li><a href="#enquire">Laundries &amp; mudrooms</a></li>
              <li><a href="#enquire">Cabinetry only</a></li>
            </ul>
          </div>
        </div>

        <div className="foot__base">
          <p>© 2026 Alder Kitchen Studio. ABN 12 345 678 901.</p>
          <div className="foot__legal">
            <a href="#faq">Privacy</a>
            <a href="#faq">Terms</a>
            <a href="#faq">Instagram</a>
          </div>
          <p className="foot__built">Designed &amp; built in Perth.</p>
        </div>
      </div>
    </footer>
  )
}
