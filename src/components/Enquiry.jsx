import { useState } from 'react'
import { Arrow } from './Icons.jsx'

const projectTypes = [
  'Kitchen renovation',
  'Butler’s pantry',
  'Outdoor kitchen',
  'Laundry & mudroom',
  'Something else',
]

const budgets = ['Under $30,000', '$30,000 – $60,000', '$60,000 – $100,000', '$100,000+', 'Not sure yet']

export default function Enquiry() {
  const [form, setForm] = useState({
    type: '',
    budget: '',
    details: '',
    name: '',
    email: '',
    phone: '',
  })
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return setError('Add your name so we know who to reply to.')
    if (!form.email.trim() && !form.phone.trim()) return setError('Add an email or a phone number.')
    setError('')
    setSent(true)
  }

  return (
    <section className="enq section" id="enquire">
      <div className="container enq__grid">
        <div className="enq__intro">
          <span className="label reveal">
            <span className="dot" />
            07 — Enquiries
          </span>
          <h2 className="display h2 enq__title reveal">What would you like to build?</h2>
          <p className="lede reveal">
            Tell us roughly what you have in mind. We reply within one working day with next
            steps, not a sales call.
          </p>
          <p className="enq__aside reveal">
            Prefer to talk? Call <a href="tel:+61861000008">(08) 6100 008</a>, Monday to Friday,
            8am – 4pm.
          </p>
        </div>

        <div className="enq__panel reveal">
          {sent ? (
            <div className="enq__done" role="status">
              <span className="enq__doneMark" aria-hidden="true">✓</span>
              <h3 className="display h3">Thank you, {form.name.split(' ')[0]}.</h3>
              <p>
                Your enquiry is with the studio. We will come back to you within one working
                day to arrange a time on site.
              </p>
              <button className="link-arrow" onClick={() => setSent(false)}>
                Send another enquiry
                <Arrow />
              </button>
            </div>
          ) : (
            <form className="enq__form" onSubmit={submit} noValidate>
              <div className="field">
                <label htmlFor="type">Project type</label>
                <div className="selectWrap">
                  <select id="type" value={form.type} onChange={set('type')}>
                    <option value="">Choose one</option>
                    {projectTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="budget">Budget</label>
                <div className="selectWrap">
                  <select id="budget" value={form.budget} onChange={set('budget')}>
                    <option value="">Choose a range</option>
                    {budgets.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field field--wide">
                <label htmlFor="details">Tell us about the room</label>
                <textarea
                  id="details"
                  rows={4}
                  placeholder="Suburb, what you have now, what is not working."
                  value={form.details}
                  onChange={set('details')}
                />
              </div>

              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" type="text" value={form.name} onChange={set('name')} autoComplete="name" />
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" value={form.email} onChange={set('email')} autoComplete="email" />
              </div>

              <div className="field field--wide">
                <label htmlFor="phone">Phone</label>
                <input id="phone" type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
              </div>

              {error && <p className="enq__error" role="alert">{error}</p>}

              <div className="enq__submit field--wide">
                <button className="btn btn--dark" type="submit">
                  Send enquiry
                  <Arrow />
                </button>
                <p className="enq__note">
                  We only use these details to reply to your enquiry. No mailing list, ever.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
