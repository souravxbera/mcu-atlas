import { useEffect, useState, type FormEvent } from 'react'

const FORM_ACTION = 'https://formsubmit.co/00860df819358f7ee6b2e253cd8a54e2'

function returnUrl() {
  const url = new URL(window.location.href)
  url.searchParams.set('feedback', 'sent')
  return url.toString()
}

export function FeedbackForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent] = useState(() => new URLSearchParams(window.location.search).get('feedback') === 'sent')

  useEffect(() => {
    if (!sent) return
    const url = new URL(window.location.href)
    if (!url.searchParams.has('feedback')) return
    url.searchParams.delete('feedback')
    const next = `${url.pathname}${url.search}${url.hash}`
    window.history.replaceState(null, '', next || '/')
  }, [sent])

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const honey = new FormData(event.currentTarget).get('_honey')
    if (typeof honey === 'string' && honey.trim()) {
      event.preventDefault()
      return
    }
    const next = event.currentTarget.querySelector<HTMLInputElement>('input[name="_next"]')
    if (next) next.value = returnUrl()
  }

  return (
    <form className="feedback panel" action={FORM_ACTION} method="POST" onSubmit={onSubmit}>
      <div className="feedback-copy">
        <h2>Feedback</h2>
        <p>A missing title, a wrong date, or anything else. The note is delivered to the inbox that keeps this chart.</p>
      </div>
      <input type="hidden" name="_subject" value="MCU Atlas feedback" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_next" value="https://mcuinorder.vercel.app/?feedback=sent" />
      <div className="feedback-grid">
        <label>
          Name
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={80}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={120}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
      </div>
      <label>
        Message
        <textarea
          name="message"
          required
          minLength={8}
          maxLength={1500}
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </label>
      <input className="sr-only" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="feedback-actions">
        <button className="solid-button" type="submit">
          Send feedback
        </button>
        {sent && (
          <p className="feedback-status" role="status">
            Sent. Thank you.
          </p>
        )}
      </div>
    </form>
  )
}
