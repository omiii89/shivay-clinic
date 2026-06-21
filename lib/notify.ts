// Clinic notification helpers.
//
// These functions degrade gracefully: if the relevant environment variables
// are not configured yet (DATABASE_URL for Neon, RESEND_API_KEY for email),
// they simply log to the server console and return without throwing, so the
// site keeps working before the integrations are connected.

// Update this to the clinic's real inbox once available.
export const CLINIC_EMAIL =
  process.env.CLINIC_EMAIL ?? 'clinic@shivayspinerehab.com'

// Resend requires a verified sender. Defaults to Resend's onboarding sender
// which works out of the box for testing.
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL ?? 'onboarding@resend.dev'

export async function sendClinicEmail(subject: string, html: string) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.log(
      `[v0] RESEND_API_KEY not set — skipping email. Subject: "${subject}"`,
    )
    return
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: `Shivay Spine Rehab <${FROM_EMAIL}>`,
      to: [CLINIC_EMAIL],
      subject,
      html,
    }),
  })

  if (!res.ok) {
    const detail = await res.text()
    console.log(`[v0] Resend email failed: ${res.status} ${detail}`)
    throw new Error('Failed to send email')
  }
}

function row(label: string, value: string) {
  if (!value) return ''
  return `<tr><td style="padding:6px 12px;font-weight:600;color:#334155;">${label}</td><td style="padding:6px 12px;color:#0f172a;">${value}</td></tr>`
}

export function appointmentEmail(data: Record<string, string>) {
  return `
  <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;">
    <h2 style="color:#0d9488;">New Appointment Request</h2>
    <table style="border-collapse:collapse;width:100%;background:#f8fafc;border-radius:8px;">
      ${row('Name', data.name)}
      ${row('Mobile', data.mobile)}
      ${row('Age', data.age)}
      ${row('Gender', data.gender)}
      ${row('Condition', data.condition)}
      ${row('Preferred Date', data.date)}
      ${row('Preferred Time', data.time)}
    </table>
    <p style="color:#64748b;font-size:13px;margin-top:16px;">Sent from the Shivay Spine Rehab website.</p>
  </div>`
}

export function contactEmail(data: Record<string, string>) {
  return `
  <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;">
    <h2 style="color:#0d9488;">New Contact Message</h2>
    <table style="border-collapse:collapse;width:100%;background:#f8fafc;border-radius:8px;">
      ${row('Name', data.name)}
      ${row('Email', data.email)}
      ${row('Phone', data.phone)}
      ${row('Message', data.message)}
    </table>
    <p style="color:#64748b;font-size:13px;margin-top:16px;">Sent from the Shivay Spine Rehab website.</p>
  </div>`
}
