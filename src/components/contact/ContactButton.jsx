import { useState } from 'react'
import ContactDialog from './ContactDialog'

/**
 * A button that opens the contact dialog. Style it with `className`; pass
 * `subject` or `body` to prefill something other than the defaults.
 */
function ContactButton({ children, className, subject, body }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        className={className}
        aria-haspopup="dialog"
        onClick={(event) => {
          // Safari and Firefox on macOS don't focus a button when it is clicked.
          // Focus it so the dialog can hand focus back here when it closes.
          event.currentTarget.focus()
          setOpen(true)
        }}
      >
        {children}
      </button>
      <ContactDialog
        open={open}
        onClose={() => setOpen(false)}
        subject={subject}
        body={body}
      />
    </>
  )
}

export default ContactButton
