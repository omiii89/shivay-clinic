'use client'

import { useState } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const timeSlots = [
  '09:30 AM',
  '10:30 AM',
  '11:30 AM',
  '12:30 PM',
  '04:00 PM',
  '05:00 PM',
  '06:00 PM',
  '07:00 PM',
]

export function BookingForm() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [gender, setGender] = useState('')
  const [time, setTime] = useState('')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const payload = {
      name: String(data.get('name') ?? ''),
      mobile: String(data.get('mobile') ?? ''),
      age: String(data.get('age') ?? ''),
      gender,
      condition: String(data.get('condition') ?? ''),
      date: String(data.get('date') ?? ''),
      time,
    }

    if (!payload.name || !payload.mobile || !gender || !time) {
      toast.error('Please fill in all required fields.')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error('Request failed')
      setSuccess(true)
      form.reset()
      setGender('')
      setTime('')
      toast.success('Appointment request received!')
    } catch {
      toast.error('Something went wrong. Please call us at +91 77799 95654.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-10 text-center">
        <CheckCircle2 className="h-14 w-14 text-primary" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-bold text-foreground">
          Appointment Requested!
        </h2>
        <p className="mt-2 max-w-md text-muted-foreground">
          Thank you for choosing Shivay Spine Rehab. Our team will contact you
          shortly to confirm your appointment date and time.
        </p>
        <Button className="mt-6" onClick={() => setSuccess(false)}>
          Book Another Appointment
        </Button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-card p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name">Full Name *</Label>
          <Input id="name" name="name" placeholder="Your full name" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="mobile">Mobile Number *</Label>
          <Input
            id="mobile"
            name="mobile"
            type="tel"
            inputMode="tel"
            placeholder="+91 XXXXX XXXXX"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="age">Age</Label>
          <Input id="age" name="age" type="number" min={1} max={120} placeholder="Age" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="gender">Gender *</Label>
          <Select value={gender} onValueChange={setGender}>
            <SelectTrigger id="gender">
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Male">Male</SelectItem>
              <SelectItem value="Female">Female</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="condition">Problem / Condition</Label>
          <Textarea
            id="condition"
            name="condition"
            rows={3}
            placeholder="Briefly describe your pain or condition"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="date">Preferred Date</Label>
          <Input id="date" name="date" type="date" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="time">Preferred Time *</Label>
          <Select value={time} onValueChange={setTime}>
            <SelectTrigger id="time">
              <SelectValue placeholder="Select a time" />
            </SelectTrigger>
            <SelectContent>
              {timeSlots.map((slot) => (
                <SelectItem key={slot} value={slot}>
                  {slot}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <Button type="submit" size="lg" className="mt-6 w-full" disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Booking...
          </>
        ) : (
          'Book Appointment'
        )}
      </Button>
    </form>
  )
}
