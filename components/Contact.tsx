'use client'

import { useEffect, useRef } from 'react'
import { MapPin, Phone } from 'lucide-react'

function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  )
}

function FacebookIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  )
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)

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

  return (
    <section id="contact" ref={sectionRef} className="py-20 lg:py-28 bg-[#FAF5EC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="mb-14">
          <div className="reveal">
            <span className="section-label">Find Us</span>
            <span className="gold-line" />
          </div>
          <h2
            className="font-display italic text-[#1B3A2D] reveal reveal-delay-1"
            style={{ fontSize: 'clamp(2rem, 3.5vw + 0.5rem, 3.25rem)' }}
          >
            Come and See Us
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8 reveal reveal-delay-1">

            {/* Address */}
            <div className="flex gap-4">
              <div className="w-10 h-10 flex-shrink-0 rounded-full border border-[#B8963A]/30 flex items-center justify-center text-[#B8963A]">
                <MapPin size={14} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[0.62rem] font-medium tracking-[0.18em] uppercase text-[#B8963A] mb-2"
                  style={{ fontFamily: 'var(--font-inter)' }}>Address</p>
                <address className="not-italic text-[#2E2924] text-sm leading-relaxed"
                  style={{ fontFamily: 'var(--font-inter)' }}>
                  Barangay Mangahan<br />
                  Mataas na Kahoy<br />
                  Batangas, Philippines
                </address>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=13.9647167,121.0940251"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#1B3A2D] text-xs tracking-[0.12em] uppercase mt-3 hover:text-[#B8963A] transition-colors duration-300 font-medium"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  Get Directions
                  <span className="w-4 h-px bg-current" />
                </a>
              </div>
            </div>

            <div className="h-px bg-[#E8DFD0]" />

            {/* Phone */}
            <div className="flex gap-4">
              <div className="w-10 h-10 flex-shrink-0 rounded-full border border-[#B8963A]/30 flex items-center justify-center text-[#B8963A]">
                <Phone size={14} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[0.62rem] font-medium tracking-[0.18em] uppercase text-[#B8963A] mb-2"
                  style={{ fontFamily: 'var(--font-inter)' }}>Telephone</p>
                <a
                  href="tel:+639274001008"
                  className="text-[#2E2924] text-sm hover:text-[#B8963A] transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  0927-400-1008
                </a>
                <p className="text-[#9A9590] text-xs mt-1"
                  style={{ fontFamily: 'var(--font-inter)' }}>
                  For reservations &amp; orders
                </p>
              </div>
            </div>

            <div className="h-px bg-[#E8DFD0]" />

            {/* Book via Facebook */}
            <div className="flex gap-4">
              <div className="w-10 h-10 flex-shrink-0 rounded-full border border-[#B8963A]/30 flex items-center justify-center text-[#B8963A]">
                <FacebookIcon size={14} />
              </div>
              <div>
                <p className="text-[0.62rem] font-medium tracking-[0.18em] uppercase text-[#B8963A] mb-2"
                  style={{ fontFamily: 'var(--font-inter)' }}>Book via Facebook</p>
                <a
                  href="https://www.facebook.com/people/Merry-Plates-Restaurant/61585678775997/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2E2924] text-sm hover:text-[#B8963A] transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  Merry Plates Restaurant
                </a>
                <p className="text-[#9A9590] text-xs mt-1"
                  style={{ fontFamily: 'var(--font-inter)' }}>
                  Message us to reserve your table
                </p>
              </div>
            </div>

            <div className="h-px bg-[#E8DFD0]" />

            {/* Social */}
            <div>
              <p className="text-[0.62rem] font-medium tracking-[0.18em] uppercase text-[#B8963A] mb-4"
                style={{ fontFamily: 'var(--font-inter)' }}>Follow Us</p>
              <div className="flex gap-3">
                {[
                  { icon: InstagramIcon, label: 'Instagram', href: 'https://www.instagram.com/merryplates.restaurant/' },
                  { icon: FacebookIcon, label: 'Facebook', href: 'https://www.facebook.com/people/Merry-Plates-Restaurant/61585678775997/' },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-full border border-[#E8DFD0] flex items-center justify-center text-[#4A4540] hover:border-[#B8963A] hover:text-[#B8963A] transition-all duration-300"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-3 reveal reveal-delay-2">
            <div className="w-full h-80 lg:h-full min-h-[360px] rounded-card overflow-hidden shadow-card border border-[#E8DFD0]">
              <iframe
                title="Merry Plates Restaurant location — Mataas na Kahoy, Batangas"
                src="https://maps.google.com/maps?q=13.9647167,121.0940251&z=16&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'contrast(1.05) saturate(0.85)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
