'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

function InstagramIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  )
}

function FacebookIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  )
}

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#experience', label: 'Experience' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reservations', label: 'Reservations' },
  { href: '#contact', label: 'Contact' },
]

const policies = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Allergen Info', href: '/allergens' },
  { label: 'Accessibility', href: '/accessibility' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubscribed(true)
  }

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#1B3A2D] text-[#FAF5EC]">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <p className="font-display italic text-3xl text-[#FAF5EC] leading-none">Merry</p>
              <p className="text-[0.65rem] tracking-[0.28em] uppercase text-[#B8963A]"
                style={{ fontFamily: 'var(--font-inter)' }}>
                Plates
              </p>
            </div>
            <p className="text-[#FAF5EC]/60 text-sm leading-relaxed mb-2"
              style={{ fontFamily: 'var(--font-inter)' }}>
              Hilltop dining in Mataas na Kahoy, Batangas.
              Filipino &amp; international cuisine, infinity pool views,
              warm hospitality.
            </p>
            <p className="text-[#FAF5EC]/40 text-xs mb-6"
              style={{ fontFamily: 'var(--font-inter)' }}>
              0927-400-1008
            </p>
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
                  className="w-9 h-9 rounded-full border border-[#FAF5EC]/15 flex items-center justify-center text-[#FAF5EC]/50 hover:border-[#B8963A] hover:text-[#B8963A] transition-all duration-300"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[0.62rem] font-medium tracking-[0.2em] uppercase text-[#B8963A] mb-5"
              style={{ fontFamily: 'var(--font-inter)' }}>
              Navigate
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-[#FAF5EC]/60 text-sm hover:text-[#FAF5EC] transition-colors duration-300 cursor-pointer text-left"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <p className="text-[0.62rem] font-medium tracking-[0.2em] uppercase text-[#B8963A] mb-5"
              style={{ fontFamily: 'var(--font-inter)' }}>
              Opening Hours
            </p>
            <ul className="space-y-2.5 text-sm text-[#FAF5EC]/60"
              style={{ fontFamily: 'var(--font-inter)' }}>
              <li>
                <span className="text-[#FAF5EC]/40 text-xs">Mon</span>
                <br /><span>Closed</span>
              </li>
              <li>
                <span className="text-[#FAF5EC]/40 text-xs">Tue – Thu</span>
                <br /><span>7:00am – 9:00pm</span>
              </li>
              <li>
                <span className="text-[#FAF5EC]/40 text-xs">Fri – Sun</span>
                <br /><span>7:00am – 10:00pm</span>
              </li>
            </ul>
            <p className="text-[#FAF5EC]/30 text-xs mt-5 leading-relaxed"
              style={{ fontFamily: 'var(--font-inter)' }}>
              For bookings, message us on Facebook or call 0927-400-1008
            </p>
          </div>

          {/* Newsletter */}
          <div>
            <p className="text-[0.62rem] font-medium tracking-[0.2em] uppercase text-[#B8963A] mb-5"
              style={{ fontFamily: 'var(--font-inter)' }}>
              Stay in the Loop
            </p>
            <p className="text-[#FAF5EC]/60 text-sm leading-relaxed mb-5"
              style={{ fontFamily: 'var(--font-inter)' }}>
              New menu launches, special events, and exclusive promos — direct to your inbox.
            </p>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-transparent border border-[#FAF5EC]/20 rounded-sm px-4 py-3 text-sm text-[#FAF5EC] placeholder-[#FAF5EC]/30 focus:border-[#B8963A] focus:outline-none transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-inter)' }}
                />
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 py-3 bg-[#B8963A] text-[#FAF5EC] text-xs font-medium tracking-[0.14em] uppercase rounded-sm hover:bg-[#D4A84A] transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  Subscribe
                  <ArrowRight size={12} strokeWidth={2} />
                </button>
              </form>
            ) : (
              <p className="text-[#B8963A] text-sm italic font-display">
                Thank you for subscribing!
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#FAF5EC]/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#FAF5EC]/30 text-xs"
            style={{ fontFamily: 'var(--font-inter)' }}>
            © {new Date().getFullYear()} Merry Plates Restaurant. All rights reserved.
          </p>
          <div className="flex gap-5">
            {policies.map((p) => (
              <a
                key={p.label}
                href={p.href}
                className="text-[#FAF5EC]/30 text-xs hover:text-[#FAF5EC]/60 transition-colors duration-300"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                {p.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
