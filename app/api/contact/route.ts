import { NextResponse } from "next/server"
import { sql, isDbConfigured, ensureSchema } from "@/lib/db"
import { sendClinicEmail, contactEmail } from "@/lib/notify"

export async function POST(request: Request) {
  let body: Record<string, string>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
  }

  const name = (body.name ?? "").trim()
  const message = (body.message ?? "").trim()

  if (!name || !message) {
    return NextResponse.json(
      { error: "Name and message are required." },
      { status: 400 },
    )
  }

  const data = {
    name,
    email: (body.email ?? "").trim(),
    phone: (body.phone ?? "").trim(),
    message,
  }

  // Persist to the database when Neon is connected.
  try {
    if (isDbConfigured && sql) {
      await ensureSchema()
      await sql`
        INSERT INTO contact_messages (name, email, phone, message)
        VALUES (${data.name}, ${data.email}, ${data.phone}, ${data.message})
      `
    } else {
      console.log("[v0] DATABASE_URL not set — message not stored:", data)
    }
  } catch (error) {
    console.log("[v0] Failed to store contact message:", error)
  }

  // Notify the clinic via email when Resend is connected.
  try {
    await sendClinicEmail(`New Contact Message — ${data.name}`, contactEmail(data))
  } catch (error) {
    console.log("[v0] Failed to email contact message:", error)
  }

  return NextResponse.json({ ok: true })
}
