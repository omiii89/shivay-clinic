import { NextResponse } from "next/server"
import { sql, isDbConfigured, ensureSchema } from "@/lib/db"
import { sendClinicEmail, appointmentEmail } from "@/lib/notify"

export async function POST(request: Request) {
  let body: Record<string, string>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
  }

  const name = (body.name ?? "").trim()
  const mobile = (body.mobile ?? "").trim()

  if (!name || !mobile) {
    return NextResponse.json(
      { error: "Name and mobile number are required." },
      { status: 400 },
    )
  }

  const data = {
    name,
    mobile,
    age: (body.age ?? "").trim(),
    gender: (body.gender ?? "").trim(),
    condition: (body.condition ?? "").trim(),
    date: (body.date ?? "").trim(),
    time: (body.time ?? "").trim(),
  }

  // Persist to the database when Neon is connected.
  try {
    if (isDbConfigured && sql) {
      await ensureSchema()
      await sql`
        INSERT INTO appointments
          (name, mobile, age, gender, condition, preferred_date, preferred_time)
        VALUES
          (${data.name}, ${data.mobile}, ${data.age}, ${data.gender},
           ${data.condition}, ${data.date}, ${data.time})
      `
    } else {
      console.log("[v0] DATABASE_URL not set — appointment not stored:", data)
    }
  } catch (error) {
    console.log("[v0] Failed to store appointment:", error)
  }

  // Notify the clinic via email when Resend is connected.
  try {
    await sendClinicEmail(
      `New Appointment Request — ${data.name}`,
      appointmentEmail(data),
    )
  } catch (error) {
    console.log("[v0] Failed to email appointment:", error)
  }

  return NextResponse.json({ ok: true })
}
