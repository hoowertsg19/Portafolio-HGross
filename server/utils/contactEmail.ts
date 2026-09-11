// Pure builder for contact emails sent from Hoowerts's portfolio.
// Kept separate from the endpoint so it's easy to tweak copy without
// touching transport logic.

const TYPE_LABELS_ES: Record<string, string> = {
  showcase: 'Pasantía / oportunidad laboral',
  ecommerce: 'Desarrollo web / frontend',
  webapp: 'Desarrollo backend / API',
  redesign: 'Aplicación móvil',
  other: 'Otro',
}

export interface ContactEmailInput {
  name: string
  email: string
  type: 'showcase' | 'ecommerce' | 'webapp' | 'redesign' | 'other'
  message: string
}

export interface BuiltEmail {
  subject: string
  text: string
  html: string
}

export function buildEmail(input: ContactEmailInput): BuiltEmail {
  const typeLabel = TYPE_LABELS_ES[input.type] || input.type
  const subject = `[Portfolio] ${typeLabel} — ${input.name}`
  const receivedAt = new Date().toLocaleString('es-NI', {
    timeZone: 'America/Managua',
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  const text = [
    'Nuevo contacto desde el portafolio:',
    '',
    `Nombre     : ${input.name}`,
    `Email      : ${input.email}`,
    `Type       : ${typeLabel}`,
    '',
    'Mensaje:',
    input.message,
    '',
    '—',
    `Recibido el ${receivedAt}`,
  ].join('\n')

  const escape = (s: string) =>
    s.replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
  const messageHtml = escape(input.message).replace(/\n/g, '<br>')
  const html = `
<div style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.6;color:#111">
  <p>Nuevo contacto desde el portafolio:</p>
  <table cellpadding="0" cellspacing="0" border="0" style="margin:16px 0;border-collapse:collapse">
    <tr><td style="padding-right:16px;color:#666">Nombre</td><td>${escape(input.name)}</td></tr>
    <tr><td style="padding-right:16px;color:#666">Email</td><td>${escape(input.email)}</td></tr>
    <tr><td style="padding-right:16px;color:#666">Type</td><td>${escape(typeLabel)}</td></tr>
  </table>
  <p style="color:#666;margin-bottom:8px">Mensaje:</p>
  <div style="padding:12px;background:#f5f5f5;border-radius:4px">${messageHtml}</div>
  <p style="margin-top:24px;color:#999;font-size:12px">Recibido el ${escape(receivedAt)}</p>
</div>`.trim()

  return { subject, text, html }
}
