'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Calendar, Clock, Users, ArrowRight } from 'lucide-react'

export default function Reservations() {
  const sectionRef = useRef<HTMLElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    occasion: '',
    notes: '',
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el) => {
              el.classList.add('visible')
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputClass =
    'w-full bg-transparent border border-[#E8DFD0] rounded-sm px-4 py-3.5 text-sm text-[#2E2924] placeholder-[#9A9590] focus:border-[#B8963A] focus:outline-none transition-colors duration-300'

  const labelClass = 'block text-[0.62rem] font-medium tracking-[0.16em] uppercase text-[#7A9E82] mb-2'

  return (
    <section
      id="reservations"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-[#F0E8D8] relative overflow-hidden"
    >
      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none"
        aria-hidden="true"
      >
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=60"
          alt=""
          fill
          className="object-cover"
          sizes="50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F0E8D8] to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left: Info */}
          <div>
            <div className="reveal">
              <span className="section-label">Book Your Table</span>
              <span className="gold-line" />
            </div>
            <h2
              className="font-display italic text-[#1B3A2D] mb-6 reveal reveal-delay-1"
              style={{ fontSize: 'clamp(2rem, 3.5vw + 0.5rem, 3.5rem)' }}
            >
              Reserve Your
              <br />Evening
            </h2>
            <p
              className="text-[#4A4540] text-base leading-relaxed mb-10 reveal reveal-delay-2"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              Tables fill quickly — we recommend booking at least two weeks in advance,
              especially for weekends. For same-week availability, please call us directly.
            </p>

            {/* Info Boxes */}
            <div className="space-y-4 reveal reveal-delay-3">
              {[
                {
                  icon: Clock,
                  title: 'Opening Hours',
                  lines: [
                    'Tuesday – Thursday: 6pm – 10pm',
                    'Friday – Saturday: 12pm – 2:30pm | 6pm – 11pm',
                    'Sunday: 12pm – 4pm (Sunday Lunch)',
                    'Monday: Closed',
                  ],
                },
                {
                  icon: Users,
                  title: 'Groups & Private Dining',
                  lines: [
                    'Groups of 7+ please call or email directly.',
                    'Private dining room available for up to 20 guests.',
                  ],
                },
                {
                  icon: Calendar,
                  title: 'Cancellation Policy',
                  lines: [
                    '48 hours notice required to cancel or amend.',
                    'A discretionary cancellation fee may apply.',
                  ],
                },
              ].map(({ icon: Icon, title, lines }) => (
                <div
                  key={title}
                  className="flex gap-4 p-5 bg-[#FAF5EC] rounded-card border border-[#E8DFD0]"
                >
                  <div className="w-9 h-9 flex-shrink-0 rounded-full border border-[#B8963A]/30 flex items-center justify-center text-[#B8963A]">
                    <Icon size={14} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p
                      className="text-[0.65rem] font-medium tracking-[0.16em] uppercase text-[#1B3A2D] mb-2"
                      style={{ fontFamily: 'var(--font-inter)' }}
                    >
                      {title}
                    </p>
                    {lines.map((line) => (
                      <p
                        key={line}
                        className="text-[#4A4540] text-xs leading-relaxed"
                        style={{ fontFamily: 'var(--font-inter)' }}
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-[#FAF5EC] rounded-card p-8 lg:p-10 shadow-card reveal reveal-delay-2">
            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="font-display italic text-[#1B3A2D] text-2xl mb-8">
                  Make a Reservation
                </h3>

                <div className="grid grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div className="col-span-2">
                    <label htmlFor="name" className={labelClass} style={{ fontFamily: 'var(--font-inter)' }}>Full Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      className={inputClass}
                      style={{ fontFamily: 'var(--font-inter)' }}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className={labelClass} style={{ fontFamily: 'var(--font-inter)' }}>Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@email.com"
                      value={form.email}
                      onChange={handleChange}
                      className={inputClass}
                      style={{ fontFamily: 'var(--font-inter)' }}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className={labelClass} style={{ fontFamily: 'var(--font-inter)' }}>Phone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+44 ..."
                      value={form.phone}
                      onChange={handleChange}
                      className={inputClass}
                      style={{ fontFamily: 'var(--font-inter)' }}
                    />
                  </div>

                  {/* Date */}
                  <div>
                    <label htmlFor="date" className={labelClass} style={{ fontFamily: 'var(--font-inter)' }}>Date</label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      required
                      value={form.date}
                      onChange={handleChange}
                      className={inputClass}
                      style={{ fontFamily: 'var(--font-inter)' }}
                    />
                  </div>

                  {/* Time */}
                  <div>
                    <label htmlFor="time" className={labelClass} style={{ fontFamily: 'var(--font-inter)' }}>Time</label>
                    <select
                      id="time"
                      name="time"
                      required
                      value={form.time}
                      onChange={handleChange}
                      className={inputClass}
                      style={{ fontFamily: 'var(--font-inter)' }}
                    >
                      <option value="">Select time</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="12:30">12:30 PM</option>
                      <option value="13:00">1:00 PM</option>
                      <option value="13:30">1:30 PM</option>
                      <option value="18:00">6:00 PM</option>
                      <option value="18:30">6:30 PM</option>
                      <option value="19:00">7:00 PM</option>
                      <option value="19:30">7:30 PM</option>
                      <option value="20:00">8:00 PM</option>
                      <option value="20:30">8:30 PM</option>
                      <option value="21:00">9:00 PM</option>
                    </select>
                  </div>

                  {/* Guests */}
                  <div>
                    <label htmlFor="guests" className={labelClass} style={{ fontFamily: 'var(--font-inter)' }}>Guests</label>
                    <select
                      id="guests"
                      name="guests"
                      value={form.guests}
                      onChange={handleChange}
                      className={inputClass}
                      style={{ fontFamily: 'var(--font-inter)' }}
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'guest' : 'guests'}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Occasion */}
                  <div>
                    <label htmlFor="occasion" className={labelClass} style={{ fontFamily: 'var(--font-inter)' }}>Occasion</label>
                    <select
                      id="occasion"
                      name="occasion"
                      value={form.occasion}
                      onChange={handleChange}
                      className={inputClass}
                      style={{ fontFamily: 'var(--font-inter)' }}
                    >
                      <option value="">None / Not specified</option>
                      <option value="birthday">Birthday</option>
                      <option value="anniversary">Anniversary</option>
                      <option value="date">Date Night</option>
                      <option value="business">Business Dinner</option>
                      <option value="celebration">Celebration</option>
                    </select>
                  </div>

                  {/* Notes */}
                  <div className="col-span-2">
                    <label htmlFor="notes" className={labelClass} style={{ fontFamily: 'var(--font-inter)' }}>
                      Special Requests or Dietary Requirements
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      placeholder="Allergies, dietary requirements, accessibility needs, or anything else we should know..."
                      value={form.notes}
                      onChange={handleChange}
                      className={`${inputClass} resize-none`}
                      style={{ fontFamily: 'var(--font-inter)' }}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-7 w-full flex items-center justify-center gap-2.5 py-4 bg-[#1B3A2D] text-[#FAF5EC] text-sm font-medium tracking-[0.12em] uppercase rounded-sm hover:bg-[#B8963A] transition-all duration-400 hover:shadow-[0_8px_30px_rgba(184,150,58,0.3)]"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  Confirm Reservation
                  <ArrowRight size={14} strokeWidth={1.8} />
                </button>

                <p
                  className="text-center text-[#9A9590] text-xs mt-4"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  We&apos;ll confirm your reservation via email within 24 hours.
                </p>
              </form>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full border-2 border-[#B8963A] flex items-center justify-center mx-auto mb-6 text-[#B8963A]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-display italic text-[#1B3A2D] text-3xl mb-3">
                  Thank You, {form.name.split(' ')[0]}
                </h3>
                <p className="text-[#4A4540] text-sm leading-relaxed max-w-xs mx-auto"
                  style={{ fontFamily: 'var(--font-inter)' }}>
                  Your reservation request has been received. We&apos;ll confirm your table
                  at {form.time} on {form.date} by email within 24 hours.
                </p>
                <div className="h-px bg-[#E8DFD0] my-8" />
                <p className="text-[#B8963A] text-sm font-medium tracking-[0.12em] uppercase"
                  style={{ fontFamily: 'var(--font-inter)' }}>
                  We look forward to welcoming you
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
