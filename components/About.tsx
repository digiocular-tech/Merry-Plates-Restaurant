'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

export default function About() {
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
      { threshold: 0.12 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-20 lg:py-32 bg-[#F0E8D8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Image Column */}
          <div className="reveal order-2 lg:order-1">
            <div className="relative">
              {/* Main image */}
              <div className="relative aspect-[4/5] rounded-card overflow-hidden img-zoom shadow-elevated">
                <Image
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=900&q=85"
                  alt="Chef at work in the Merry Plates kitchen"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Subtle dark overlay at bottom */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1C1714]/40 to-transparent" />
              </div>

              {/* Floating accent card */}
              <div className="absolute -bottom-8 -right-4 lg:-right-10 bg-[#1B3A2D] text-[#FAF5EC] p-6 max-w-[200px] shadow-elevated rounded-card reveal reveal-delay-3">
                <p className="font-display italic text-3xl leading-none mb-1">15+</p>
                <p className="text-[0.65rem] tracking-[0.18em] uppercase text-[#B8963A]"
                  style={{ fontFamily: 'var(--font-inter)' }}>
                  Years of Craft
                </p>
                <div className="h-px bg-[#FAF5EC]/20 my-3" />
                <p className="text-[#FAF5EC]/70 text-xs leading-relaxed"
                  style={{ fontFamily: 'var(--font-inter)' }}>
                  Seasonal menus, locally sourced ingredients
                </p>
              </div>

              {/* Background accent rectangle */}
              <div
                className="absolute -top-6 -left-6 w-full h-full rounded-card border border-[#B8963A]/20 -z-10"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Text Column */}
          <div className="order-1 lg:order-2">
            <div className="reveal">
              <span className="section-label">Our Story</span>
              <span className="gold-line" />
            </div>

            <h2
              className="font-display italic text-[#1B3A2D] leading-[1.08] mb-6 reveal reveal-delay-1"
              style={{ fontSize: 'clamp(2rem, 3.5vw + 0.5rem, 3.5rem)' }}
            >
              Born from a Love of
              <br />Food and Community
            </h2>

            <div className="space-y-5 reveal reveal-delay-2">
              <p
                className="text-[#4A4540] text-base leading-[1.85]"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Merry Plates began with a single conviction: that great food is best
                enjoyed in good company. Founded in 2019 by Chef Marcus Whitfield after
                years cooking in London and Lyon, our restaurant takes its name from the
                old English tradition of a merry table — one filled with laughter, warmth,
                and dishes meant to be passed around.
              </p>
              <p
                className="text-[#4A4540] text-base leading-[1.85]"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Every dish on our menu tells the story of a season, a supplier, or a
                memory. We work with the same handful of farms we&apos;ve trusted since
                day one — because provenance matters as much as technique.
              </p>
              <p
                className="text-[#4A4540] text-base leading-[1.85]"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Our menu is small, seasonal, and built around ingredients at their absolute
                peak. It changes every quarter — sometimes sooner, if something exceptional
                comes our way.
              </p>
            </div>

            {/* Chef signature area */}
            <div className="flex items-center gap-5 mt-10 reveal reveal-delay-3">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#B8963A]/30 flex-shrink-0">
                <Image
                  src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=200&q=85"
                  alt="Chef Marcus Whitfield"
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>
              <div>
                <p className="font-display italic text-[#1B3A2D] text-xl">Marcus Whitfield</p>
                <p
                  className="text-[0.65rem] tracking-[0.18em] uppercase text-[#B8963A]"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  Head Chef &amp; Founder
                </p>
              </div>
            </div>

            {/* Awards strip */}
            <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-[#B8963A]/20 reveal reveal-delay-4">
              {[
                { value: '4.9', label: 'Guest Rating' },
                { value: '★★', label: 'AA Rosettes' },
                { value: '#8', label: 'Best New Restaurant' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-[#1B3A2D] text-2xl">{stat.value}</p>
                  <p
                    className="text-[0.62rem] tracking-[0.15em] uppercase text-[#7A9E82] mt-0.5"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
