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
                  src="/images/terrace-dining.jpg"
                  alt="Guests dining on the outdoor terrace at Merry Plates Restaurant with mountain views"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Subtle dark overlay at bottom */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1C1714]/40 to-transparent" />
              </div>

              {/* Floating accent card */}
              <div className="absolute -bottom-8 -right-4 lg:-right-10 bg-[#1B3A2D] text-[#FAF5EC] p-6 max-w-[200px] shadow-elevated rounded-card reveal reveal-delay-3">
                <p className="font-display italic text-3xl leading-none mb-1">∞</p>
                <p className="text-[0.65rem] tracking-[0.18em] uppercase text-[#B8963A]"
                  style={{ fontFamily: 'var(--font-inter)' }}>
                  Infinity Pool Views
                </p>
                <div className="h-px bg-[#FAF5EC]/20 my-3" />
                <p className="text-[#FAF5EC]/70 text-xs leading-relaxed"
                  style={{ fontFamily: 'var(--font-inter)' }}>
                  Dine above the clouds in Batangas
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
              A Hilltop Retreat for
              <br />Food, Views &amp; Good Company
            </h2>

            <div className="space-y-5 reveal reveal-delay-2">
              <p
                className="text-[#4A4540] text-base leading-[1.85]"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Nestled in the mountains of Mataas na Kahoy, Batangas, Merry Plates
                Restaurant was born from a simple belief: that exceptional food is made
                even better when paired with breathtaking views and warm Filipino hospitality.
              </p>
              <p
                className="text-[#4A4540] text-base leading-[1.85]"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Perched above the valleys of Batangas with a sweeping infinity pool that
                blends into the horizon, every visit becomes a memory. From hearty
                Bulalo and Kare-Kare to handcrafted pizzas, ramen, and our signature
                Black Ink Pasta — every dish is prepared with heart.
              </p>
              <p
                className="text-[#4A4540] text-base leading-[1.85]"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Whether it&apos;s a weekend breakfast with the family, a romantic dinner at
                sunset, or a celebration with friends — Merry Plates is your hilltop escape
                in the heart of Batangas.
              </p>
            </div>

            {/* Stats strip */}
            <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-[#B8963A]/20 reveal reveal-delay-4">
              {[
                { value: 'Est.', sub: '2019' },
                { value: '100+', sub: 'Menu Items' },
                { value: '∞', sub: 'Pool Views' },
              ].map((stat) => (
                <div key={stat.sub}>
                  <p className="font-display text-[#1B3A2D] text-2xl">{stat.value}</p>
                  <p
                    className="text-[0.62rem] tracking-[0.15em] uppercase text-[#7A9E82] mt-0.5"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    {stat.sub}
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
