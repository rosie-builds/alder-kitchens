import { useState } from 'react'
import { areas } from '../data/site.js'
import { Arrow } from './Icons.jsx'

export default function Areas() {
  const [hover, setHover] = useState(null)

  return (
    <section className="areas section" id="areas">
      <div className="container areas__grid">
        <div className="areas__copy">
          <span className="label reveal">
            <span className="dot" />
            09 — Service areas
          </span>
          <h2 className="display h2 areas__title reveal">From the coast to the Perth Hills.</h2>
          <p className="lede reveal">
            We work across the Perth metro and up into the Hills. If you are outside these
            suburbs, ask anyway — we travel for the right room.
          </p>

          <ul className="areas__list reveal">
            {areas.map((a, i) => (
              <li
                key={a.name}
                className={`area${hover === i ? ' area--on' : ''}`}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
              >
                <a href="#enquire" className="area__link">
                  <img src={a.image} alt={a.alt} loading="lazy" />
                  <span className="area__text">
                    <span className="area__name">{a.name}</span>
                    <span className="area__note">{a.note}</span>
                  </span>
                  <Arrow size={13} />
                </a>
              </li>
            ))}
          </ul>

          <a className="link-arrow areas__more reveal" href="#enquire">
            See all service areas
            <Arrow />
          </a>
        </div>

        <div className="areas__map reveal">
          <svg viewBox="0 0 520 420" role="presentation">
            <defs>
              <linearGradient id="sea" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#dfe6e2" />
                <stop offset="100%" stopColor="#cfd9d3" />
              </linearGradient>
              <linearGradient id="land" x1="0" y1="0" x2="0.6" y2="1">
                <stop offset="0%" stopColor="#efe6d6" />
                <stop offset="55%" stopColor="#e9dcc6" />
                <stop offset="100%" stopColor="#dfcdaf" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="520" height="420" rx="18" fill="url(#sea)" />
            <path
              d="M96 0h424v420H150c14-46 6-84-18-118C104 268 84 232 92 196c9-40 26-62 22-96C112 66 102 30 96 0Z"
              fill="url(#land)"
            />
            <path
              d="M150 420c14-46 6-84-18-118C104 268 84 232 92 196c9-40 26-62 22-96C112 66 102 30 96 0"
              fill="none"
              stroke="#c9b795"
              strokeWidth="1.2"
              strokeDasharray="3 4"
            />
            <path
              d="M150 300c40-18 60-46 96-56 30-8 54 4 84-6 26-9 44-28 72-30"
              fill="none"
              stroke="#a9c3c9"
              strokeWidth="7"
              strokeLinecap="round"
              opacity="0.55"
            />
            <circle cx="250" cy="196" r="3" fill="#8b8272" opacity="0.5" />
            <circle cx="330" cy="150" r="3" fill="#8b8272" opacity="0.45" />
            <circle cx="290" cy="270" r="3" fill="#8b8272" opacity="0.45" />

            {areas.map((a, i) => {
              const x = (a.pin.x / 100) * 520
              const y = (a.pin.y / 100) * 420
              return (
                <g key={a.name} className={`pin${hover === i ? ' pin--on' : ''}`}>
                  <circle cx={x} cy={y} r="16" fill="transparent" />
                  <circle cx={x} cy={y} r="7.5" fill="none" stroke="#1e1b18" strokeWidth="1.6" />
                  <circle cx={x} cy={y} r="2.4" fill="#1e1b18" />
                  <text x={x + 14} y={y + 4} fill="#1e1b18" fontSize="11" fontFamily="Instrument Sans, sans-serif" letterSpacing="0.06em">
                    {a.name.toUpperCase()}
                  </text>
                </g>
              )
            })}

            <text x="300" y="112" fill="#1e1b18" fontSize="12" fontFamily="Instrument Sans, sans-serif" letterSpacing="0.22em" opacity="0.5">
              PERTH
            </text>
          </svg>
          <p className="areas__mapNote" aria-hidden="true">Perth metro · roughly 40 km from the CBD</p>
        </div>
      </div>
    </section>
  )
}
