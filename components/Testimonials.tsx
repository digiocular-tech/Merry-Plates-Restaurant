'use client'

import { useEffect, useRef } from 'react'
import { Star } from 'lucide-react'

const testimonials = [
  {
    quote:
      'Merry Plates is everything a great restaurant should be — exceptional food, warm hospitality, and an atmosphere that makes you never want to leave. The short rib is life-changing.',
    author: 'Sarah M.',
    title: 'Regular Guest',
    stars: 5,
  },
  {
    quote:
      'We celebrated our anniversary here and it was absolutely perfect. The sharing plates encouraged us to try everything, and the sommelier&apos;s pairing suggestions were spot-on. Already planning our return.',
    author: 'James & Claire T.',
    title: 'Anniversary Dinner',
    stars: 5,
  },
  {
    quote:
      'The tasting menu is a masterclass in seasonal cooking. Chef Marcus has an incredible gift for making ingredients sing. This is the kind of restaurant that restores your faith in dining out.',
    author: 'The Weekend Table',
    title: 'Food & Travel Publication',
    stars: 5,
  },
]

const press = [
  { name: 'The Sunday Times', logo: 'T' },
  { name: 'Olive Magazine', logo: 'O' },
  { name: 'Eater London', logo: 'E' },
  { name: 'Square Meal', logo: 'S' },
  { name: 'Time Out London', logo: 'TO' },
]

export default function Testimonials() {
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
    <section ref={sectionRef} className="py-20 lg:py-32 bg-[#FAF5EC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal">
            <span className="section-label">What People Say</span>
            <span className="gold-line-center" />
          </div>
          <h2
            className="font-display italic text-[#1B3A2D] reveal reveal-delay-1"
            style={{ fontSize: 'clamp(2rem, 3vw + 0.5rem, 3.25rem)' }}
          >
            Voices from Our Tables
          </h2>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((t, i) => (
            <div
              key={t.author}
              className={`bg-[#F0E8D8] rounded-card p-8 reveal reveal-delay-${i + 1}`}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <Star
                    key={si}
                    size={13}
                    className="fill-[#B8963A] text-[#B8963A]"
                  />
                ))}
              </div>

              {/* Quote */}
              <p
                className="text-[#2E2924] text-sm leading-[1.8] mb-7 italic"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Attribution */}
              <div className="border-t border-[#B8963A]/20 pt-5">
                <p className="font-display italic text-[#1B3A2D] text-lg">{t.author}</p>
                <p
                  className="text-[0.62rem] tracking-[0.16em] uppercase text-[#B8963A] mt-0.5"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {t.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Press Strip */}
        <div className="reveal reveal-delay-4">
          <div className="flex items-center gap-6 mb-8">
            <div className="h-px flex-1 bg-[#E8DFD0]" />
            <span
              className="text-[0.62rem] tracking-[0.2em] uppercase text-[#7A9E82] whitespace-nowrap"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              As Featured In
            </span>
            <div className="h-px flex-1 bg-[#E8DFD0]" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-14">
            {press.map((pub) => (
              <div key={pub.name} className="flex flex-col items-center gap-1 group">
                <div className="w-10 h-10 rounded-full border border-[#E8DFD0] flex items-center justify-center text-[#4A4540] font-display text-base group-hover:border-[#B8963A] group-hover:text-[#B8963A] transition-colors duration-300">
                  {pub.logo}
                </div>
                <span
                  className="text-[0.58rem] tracking-[0.16em] uppercase text-[#7A9E82] group-hover:text-[#B8963A] transition-colors duration-300 text-center"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {pub.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
