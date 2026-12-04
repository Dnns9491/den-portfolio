// Builds the links behind the contact options. Every value is run through
// encodeURIComponent, so spaces, ampersands, line breaks and non-ASCII text
// in a subject or message cannot break out of the URL.

const encode = encodeURIComponent

// Mail clients expect CRLF line breaks in a body.
const toCrlf = (text) => text.replace(/\r?\n/g, '\r\n')

function withQuery(base, pairs) {
  const query = pairs
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}=${encode(value)}`)
    .join('&')
  return query ? `${base}?${query}` : base
}

/** Opens the visitor's default mail app. */
export function mailtoUrl({ email, subject, body }) {
  // Keep "@" readable; everything else in the address is still encoded.
  const to = encode(email).replace('%40', '@')
  return withQuery(`mailto:${to}`, [
    ['subject', subject],
    ['body', toCrlf(body ?? '')],
  ])
}

/** Opens a Gmail compose window in the browser. */
export function gmailUrl({ email, subject, body }) {
  return withQuery('https://mail.google.com/mail/', [
    ['view', 'cm'],
    ['fs', '1'],
    ['to', email],
    ['su', subject],
    ['body', toCrlf(body ?? '')],
  ])
}

/** Opens an Outlook compose window in the browser (work, school and personal accounts). */
export function outlookUrl({ email, subject, body }) {
  return withQuery('https://outlook.office.com/mail/deeplink/compose', [
    ['to', email],
    ['subject', subject],
    ['body', toCrlf(body ?? '')],
  ])
}
