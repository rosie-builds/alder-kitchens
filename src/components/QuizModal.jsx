import { useEffect, useRef, useState } from 'react'
import { layouts } from '../data/site.js'
import { Arrow, ArrowLeft, Close } from './Icons.jsx'

const planning = [
  { id: 'kitchen', title: 'Kitchen renovation', note: 'Cabinetry, stone, layout and build', image: 'images/project-1.jpg' },
  { id: 'pantry', title: 'Butler’s pantry', note: 'Storage, sink and a hidden bench', image: 'images/project-2.jpg' },
  { id: 'outdoor', title: 'Outdoor kitchen', note: 'Alfresco cooking, all year round', image: 'images/project-3.jpg' },
]

const TOTAL = 3

export default function QuizModal({ open, onClose }) {
  const [step, setStep] = useState(1)
  const [choice, setChoice] = useState(null)
  const [postcode, setPostcode] = useState('')
  const [contact, setContact] = useState({ name: '', phone: '', email: '' })
  const [done, setDone] = useState(false)
  const [slide, setSlide] = useState(0)
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return
    setStep(1)
    setDone(false)
    document.body.classList.add('is-locked')
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
    }
  }, [open, onClose])

  useEffect(() => {
    if (open && panelRef.current) panelRef.current.focus()
  }, [open, step])

  if (!open) return null

  const next = () => setStep((s) => Math.min(TOTAL, s + 1))
  const back = () => setStep((s) => Math.max(1, s - 1))

  const submit = (e) => {
    e.preventDefault()
    setDone(true)
  }

  const stepTitle = done
    ? 'Thank you.'
    : step === 1
    ? 'What are you planning?'
    : step === 2
    ? 'Where’s your property?'
    : 'How can we reach you?'

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Design your kitchen">
      <button className="modal__backdrop" aria-label="Close" onClick={onClose} />

      <div className="modal__panel" ref={panelRef} tabIndex={-1}>
        <div className="modal__bar">
          <span className="modal__brand">Design your kitchen</span>
          <span className="modal__step">{done ? 'All done' : `Step ${step} of ${TOTAL}`}</span>
          <button className="modal__close" onClick={onClose} aria-label="Close">
            <Close size={14} />
          </button>
        </div>

        <div className="modal__body">
          <div className="modal__visual">
            <span className="modal__visualLabel">The plan</span>
            <div className="modal__visualStage">
              {layouts.map((l, i) => (
                <img
                  key={l.id}
                  src={l.image}
                  alt=""
                  className={i === slide ? 'is-on' : ''}
                />
              ))}
            </div>
            <div className="modal__visualNav">
              <button onClick={() => setSlide((s) => (s + 2) % layouts.length)} aria-label="Previous view">
                <ArrowLeft size={12} />
              </button>
              <div className="modal__visualDots">
                {layouts.map((l, i) => (
                  <span key={l.id} className={i === slide ? 'is-on' : ''} />
                ))}
              </div>
              <button onClick={() => setSlide((s) => (s + 1) % layouts.length)} aria-label="Next view">
                <Arrow size={12} />
              </button>
            </div>
          </div>

          <div className="modal__form">
            <h2 className="display h3 modal__title">{stepTitle}</h2>

            {done ? (
              <div className="modal__done">
                <p>
                  Your details are with the studio. We will call {contact.name || 'you'} within
                  one working day to book the visit{postcode ? ` in ${postcode}` : ''}.
                </p>
                <button className="btn btn--dark" onClick={onClose}>
                  Close
                  <Arrow />
                </button>
              </div>
            ) : step === 1 ? (
              <>
                <p className="modal__lede">Pick the closest fit. You can change your mind on site.</p>
                <ul className="opts">
                  {planning.map((p) => (
                    <li key={p.id}>
                      <button
                        className={`opt${choice === p.id ? ' opt--on' : ''}`}
                        onClick={() => {
                          setChoice(p.id)
                          next()
                        }}
                      >
                        <img src={p.image} alt="" />
                        <span className="opt__text">
                          <span className="opt__title">{p.title}</span>
                          <span className="opt__note">{p.note}</span>
                        </span>
                        <Arrow size={12} />
                      </button>
                    </li>
                  ))}
                </ul>
                <button className="modal__skip" onClick={next}>
                  Something else? Tell us
                  <Arrow size={12} />
                </button>
              </>
            ) : step === 2 ? (
              <form
                className="modal__fields"
                onSubmit={(e) => {
                  e.preventDefault()
                  next()
                }}
              >
                <p className="modal__lede">
                  We only work in Perth, so this tells us who is coming and how far we travel.
                </p>
                <label className="mfield">
                  <span>Postcode or suburb</span>
                  <input
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    placeholder="6012 or Mosman Park"
                    autoFocus
                  />
                </label>
                <button className="btn btn--dark modal__submit" type="submit">
                  Continue
                  <Arrow />
                </button>
                <button type="button" className="modal__back" onClick={back}>
                  Back
                </button>
              </form>
            ) : (
              <form className="modal__fields" onSubmit={submit}>
                <label className="mfield">
                  <span>Name</span>
                  <input
                    value={contact.name}
                    onChange={(e) => setContact({ ...contact, name: e.target.value })}
                    autoFocus
                  />
                </label>
                <label className="mfield">
                  <span>Phone</span>
                  <input
                    value={contact.phone}
                    onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                    inputMode="tel"
                  />
                </label>
                <label className="mfield">
                  <span>Email</span>
                  <input
                    value={contact.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                    inputMode="email"
                  />
                </label>
                <button className="btn btn--dark modal__submit" type="submit">
                  Book my consultation
                  <Arrow />
                </button>
                <button type="button" className="modal__back" onClick={back}>
                  Back
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
