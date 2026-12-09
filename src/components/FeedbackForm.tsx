import { useState, type FormEvent } from 'react'

const TO = 'souravxbera@gmail.com'

type Status = 'idle' | 'sent'

export function FeedbackForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const honey = new FormData(event.currentTarget).get('_honey')
    if (typeof honey === 'string' && honey.trim()) return

    const body = [`Name: ${name.trim()}`, `Email: ${email.trim()}`, '', message.trim()].join('\n')
    const href = `mailto:${TO}?subject=${encodeURIComponent('MCU Atlas feedback')}&body=${encodeURIComponent(body)}`
    window.location.href = href
    setStatus('sent')
  }

  return (
    <form className="feedback panel" onSubmit={onSubmit}>
      <div className="feedback-copy">
        <h2>Feedback</h2>
        <p>
          A missing title, a wrong date, or anything else. Send opens your email app with the note addressed to {TO}.
        </p>
      </div>
      <div className="feedback-grid">
        <label>
          Name
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={80}
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              if (status === 'sent') setStatus('idle')
            }}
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
            onChange={(event) => {
              setEmail(event.target.value)
              if (status === 'sent') setStatus('idle')
            }}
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
          onChange={(event) => {
            setMessage(event.target.value)
            if (status === 'sent') setStatus('idle')
          }}
        />
      </label>
      <input className="sr-only" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="feedback-actions">
        <button className="solid-button" type="submit">
          Send feedback
        </button>
        <p className="feedback-status" role="status">
          {status === 'sent' && 'Your email app has this note ready. Send it there and it will arrive.'}
        </p>
      </div>
    </form>
  )
}
