import { useState } from 'react'

const INITIAL = { name: '', email: '', message: '' }

const SOCIALS = [
  { label: 'GitHub', url: 'https://github.com/brite222' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/bright-tosin-954a47358' },
  { label: 'Twitter / X', url: 'https://x.com/brite201?s=21' },
  { label: 'Email', url: 'mailto:brighttosin222@gmail.com' },
]

export default function Contact() {
  const [form, setForm]           = useState(INITIAL)
  const [errors, setErrors]       = useState({})
  const [status, setStatus]       = useState('idle')
  const [serverMsg, setServerMsg] = useState('')

  const validate = () => {
    const e = {}
    if (!form.name.trim())                      e.name    = 'Name is required'
    if (!form.email.trim())                     e.email   = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email   = 'Enter a valid email'
    if (!form.message.trim())                   e.message = 'Message is required'
    else if (form.message.trim().length < 10)   e.message = 'Min 10 characters'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) {
        setServerMsg(data.errors?.[0]?.msg || data.error || 'Something went wrong.')
        setStatus('error')
        return
      }
      setStatus('success')
      setServerMsg(data.message)
      setForm(INITIAL)
    } catch {
      setStatus('error')
      setServerMsg('Network error. Please try again.')
    }
  }

  return (
    <div id="contact" className="card-frame">
      <div className="section-inner">
        <p className="label-sm" style={{ marginBottom: '1.5rem' }}>GET IN TOUCH</p>
        <h2 className="display-xl" style={{ marginBottom: '2.5rem' }}>
          LET'S <span className="orange">TALK</span>
        </h2>

        <div className="contact-grid">

          {/* Left */}
          <div>
            <p className="contact-desc">
              Open to freelance projects, full-time roles, and interesting collaborations.
              Drop me a message and I'll get back to you within 24 hours.
            </p>
            <div className="contact-socials">
              {SOCIALS.map(({ label, url }) => (
                <a key={label} href={url} className="contact-social-row"
                  target={url.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer">
                  <span>{label}</span>
                  <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your name</label>
                <input id="name" name="name" type="text" placeholder="John Doe"
                  value={form.name} onChange={handleChange}
                  className={errors.name ? 'error' : ''} disabled={status === 'sending'} />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="email">Email address</label>
                <input id="email" name="email" type="email" placeholder="john@example.com"
                  value={form.email} onChange={handleChange}
                  className={errors.email ? 'error' : ''} disabled={status === 'sending'} />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" placeholder="Tell me about your project..."
                value={form.message} onChange={handleChange}
                className={errors.message ? 'error' : ''} disabled={status === 'sending'} />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            {status === 'success' && (
              <div className="form-success"><span>✓</span> {serverMsg}</div>
            )}
            {status === 'error' && (
              <div className="form-err-box">{serverMsg}</div>
            )}

            {status !== 'success' && (
              <button type="submit" className="submit-btn" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending...' : 'Send Message →'}
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}
