import { useState } from 'react'
import Button from '../ui/Button'

const FORM_ID = import.meta.env.VITE_FORMSPREE_ID
const ENDPOINT = FORM_ID ? `https://formspree.io/f/${FORM_ID}` : null

const inputClass =
  'w-full border border-bone-dim bg-onyx p-[18px] text-bone outline-none placeholder:text-ash focus:border-ember'

function Field({ label, htmlFor, children }) {
  return (
    <div className="flex flex-col gap-2.5">
      <label htmlFor={htmlFor} className="stamp text-ash">
        {label}
      </label>
      {children}
    </div>
  )
}

export default function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [sentTo, setSentTo] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    if (data.get('_gotcha')) return // honeypot: bot mengisi field tersembunyi ini
    if (!ENDPOINT) {
      setStatus('error')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      if (res.ok) {
        setSentTo(String(data.get('email')))
        form.reset()
        setStatus('sent')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex flex-col gap-5 bg-bone p-8 text-soot lg:p-10">
        <span className="stamp text-ember">Parachute released</span>
        <p className="font-display text-[64px] leading-[60px] font-extrabold uppercase">
          Message received.
        </p>
        <p className="text-onyx-raised">
          Your note has landed. I will reply to {sentTo} as soon as I can.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="stamp w-fit border-[1.5px] border-soot px-7 py-[18px] hover:bg-soot hover:text-bone"
        >
          Send another
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-7">
      <Field label="Name" htmlFor="name">
        <input id="name" name="name" required placeholder="Your name" autoComplete="name" className={inputClass} />
      </Field>

      <Field label="Email" htmlFor="email">
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          autoComplete="email"
          className={inputClass}
        />
      </Field>

      <Field label="Message" htmlFor="message">
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="Write your note here…"
          className={`${inputClass} resize-y`}
        />
      </Field>

      {/* Honeypot anti-spam: disembunyikan dari manusia */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />

      {status === 'error' && (
        <p role="alert" className="stamp text-ember">
          The parachute got stuck. Try again, or email me directly.
        </p>
      )}

      <div className="flex flex-wrap items-center gap-5">
        <Button type="submit" disabled={status === 'sending'} className="disabled:cursor-wait disabled:opacity-50">
          {status === 'sending' ? 'Releasing…' : 'Release parachute →'}
        </Button>
        <span className="stamp text-ash">Estimated landing: 1–2 days</span>
      </div>
    </form>
  )
}