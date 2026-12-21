import { useEffect, useState } from 'react'
import { nav } from '../data/site.js'
import { Logo, Phone, Close } from './Icons.jsx'

export default function Header({ onBook }) {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('is-locked', menu)
    return () => document.body.classList.remove('is-locked')
  }, [menu])

  return (
    <>
      <header className={`hdr${scrolled ? ' hdr--scrolled' : ''}`}>
        <div className="hdr__inner">
          <a className="brand" href="#top" aria-label="Alder — home">
            <Logo className="brand__mark" />
            <span className="brand__text">
              <span className="brand__name">Alder</span>
              <span className="brand__sub">Perth</span>
            </span>
          </a>

          <nav className="nav" aria-label="Primary">
            {nav.map((item) => (
              <a key={item.label} className="nav__link" href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hdr__actions">
            <a className="hdr__phone" href="tel:+61861000008">
              <Phone />
              <span>(08) 6100 008</span>
            </a>
            <button className="btn btn--dark btn--sm hdr__cta" onClick={onBook}>
              Book a consultation
            </button>
            <button
              className="hdr__burger"
              aria-label={menu ? 'Close menu' : 'Open menu'}
              aria-expanded={menu}
              onClick={() => setMenu((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`drawer${menu ? ' drawer--open' : ''}`} aria-hidden={!menu}>
        <div className="drawer__top">
          <span className="label">Menu</span>
          <button className="drawer__close" aria-label="Close menu" onClick={() => setMenu(false)}>
            <Close size={18} />
          </button>
        </div>
        <nav className="drawer__nav" aria-label="Mobile">
          {nav.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setMenu(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="drawer__foot">
          <a className="drawer__phone" href="tel:+61861000008">
            <Phone size={14} /> (08) 6100 008
          </a>
          <button
            className="btn btn--dark"
            onClick={() => {
              setMenu(false)
              onBook()
            }}
          >
            Book a free consultation
          </button>
          <p className="drawer__addr">
            14 Glyde Street, Mosman Park WA 6012
            <br />
            Mon to Fri, 8am – 4pm
          </p>
        </div>
      </div>
    </>
  )
}
