import { useEffect, useEffectEvent, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import contact from '../../data/contact'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'
import { gmailUrl, mailtoUrl, outlookUrl } from '../../lib/contactLinks'
import './ContactDialog.css'

const EXIT_MS = 220 // keep in step with the exit animation in ContactDialog.css
const STATUS_MS = 2400 // how long the copy confirmation stays on screen
const FOCUSABLE = 'a[href], button:not(:disabled)'

/** Copies text, falling back to the older API where the clipboard API is unavailable. */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Insecure origin or older browser: use the legacy path below.
  }

  const previous = document.activeElement
  const field = document.createElement('textarea')
  field.value = text
  field.setAttribute('readonly', '')
  field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none'
  document.body.appendChild(field)
  field.select()
  field.setSelectionRange(0, text.length) // iOS Safari ignores select() alone
  let copied
  try {
    copied = document.execCommand('copy')
  } catch {
    copied = false
  }
  field.remove()
  if (previous instanceof HTMLElement) previous.focus()
  return copied
}

function ContactSheet({ ref, open, onClose, subject, body }) {
  const titleId = useId()
  const descriptionId = useId()
  const [status, setStatus] = useState('idle') // 'idle' | 'copied' | 'failed'
  const timerRef = useRef(0)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const message = { email: contact.email, subject, body }

  const copy = async () => {
    const copied = await copyText(contact.email)
    setStatus(copied ? 'copied' : 'failed')
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setStatus('idle'), STATUS_MS)
  }

  const statusText = {
    idle: '',
    copied: 'Email address copied to clipboard',
    failed: 'Copy failed. Select the address above.',
  }[status]

  return (
    <div
      className={`contact-modal${open ? ' is-open' : ''}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={ref}
        className="contact-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
      >
        <header className="contact-sheet-header">
          <div>
            <h2 id={titleId} className="contact-sheet-title">Get in touch</h2>
            <p id={descriptionId} className="contact-sheet-lead">
              Choose how you would like to reach out.
            </p>
          </div>
          <button type="button" className="contact-sheet-close" aria-label="Close" onClick={onClose}>
            <span aria-hidden="true">✕</span>
          </button>
        </header>

        <dl className="contact-sheet-meta">
          <div>
            <dt>To</dt>
            <dd>{contact.email}</dd>
          </div>
          <div>
            <dt>Subject</dt>
            <dd>{subject}</dd>
          </div>
        </dl>

        <ul className="contact-options">
          <li>
            <a className="contact-option" href={mailtoUrl(message)} data-autofocus>
              <span className="contact-option-icon" aria-hidden="true">✉</span>
              <span className="contact-option-text">
                <strong>Email app</strong>
                <small>Open your default mail app</small>
              </span>
            </a>
          </li>
          <li>
            <a
              className="contact-option"
              href={gmailUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-option-icon" aria-hidden="true">G</span>
              <span className="contact-option-text">
                <strong>Gmail</strong>
                <small>Compose in your browser</small>
              </span>
              <span className="contact-option-mark" aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a
              className="contact-option"
              href={outlookUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-option-icon" aria-hidden="true">O</span>
              <span className="contact-option-text">
                <strong>Outlook</strong>
                <small>Compose in your browser</small>
              </span>
              <span className="contact-option-mark" aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <button
              type="button"
              className="contact-option"
              data-copied={status === 'copied'}
              onClick={copy}
            >
              <span className="contact-option-icon" aria-hidden="true">
                {status === 'copied' ? '✓' : '❐'}
              </span>
              <span className="contact-option-text">
                <strong>Copy email address</strong>
                <small>{status === 'copied' ? 'Copied to clipboard' : 'Paste it anywhere'}</small>
              </span>
            </button>
          </li>
          <li>
            <a
              className="contact-option"
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-option-icon" aria-hidden="true">in</span>
              <span className="contact-option-text">
                <strong>LinkedIn</strong>
                <small>Open my profile</small>
              </span>
              <span className="contact-option-mark" aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>

        <p className="contact-status" role="status" aria-live="polite" data-state={status}>
          {statusText}
        </p>
      </div>
    </div>
  )
}

/**
 * Contact options in a small modal. Controlled: the parent owns `open`.
 * `subject` and `body` default to the values in data/contact.js.
 */
function ContactDialog({
  open,
  onClose,
  subject = contact.subject,
  body = contact.body,
}) {
  const reduced = usePrefersReducedMotion()
  const sheetRef = useRef(null)
  const [mounted, setMounted] = useState(open)
  const handleClose = useEffectEvent(onClose)

  // Stay mounted while the exit animation plays.
  if (open && !mounted) setMounted(true)
  useEffect(() => {
    if (open || !mounted) return
    const timer = window.setTimeout(() => setMounted(false), reduced ? 0 : EXIT_MS)
    return () => window.clearTimeout(timer)
  }, [open, mounted, reduced])

  // Focus, keyboard and page behind the dialog, for as long as it is open.
  useEffect(() => {
    if (!open) return
    const sheet = sheetRef.current
    if (!sheet) return

    const previous = document.activeElement
    const app = document.getElementById('root')
    const scrollbar = window.innerWidth - document.documentElement.clientWidth

    if (app) app.inert = true
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
    sheet.querySelector('[data-autofocus]')?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        handleClose()
        return
      }
      if (event.key !== 'Tab') return

      const items = [...sheet.querySelectorAll(FOCUSABLE)]
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement

      if (!sheet.contains(active)) {
        event.preventDefault()
        first.focus()
      } else if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      if (app) app.inert = false
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [open])

  if (!mounted) return null

  return createPortal(
    <ContactSheet ref={sheetRef} open={open} onClose={onClose} subject={subject} body={body} />,
    document.body,
  )
}

export default ContactDialog
