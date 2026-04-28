'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { Calendar, Wine, Users, Gift } from 'lucide-react'

const pillars = [
  {
    icon: Calendar,
    title: 'Seasonal Menus',
    body: 'Our menu changes quarterly — sometimes sooner when something extraordinary arrives. Every visit is a different story.',
  },
  {
    icon: Wine,
    title: 'Wine & Pairings',
    body: 'Our sommelier curates a list of 120+ wines from small producers. Optional pairing menus add a whole new dimension to your meal.',
  },
  {
    icon: Users,
    title: 'Private Dining',
    body: 'Our private dining room seats up to 20 guests. Perfect for celebrations, corporate entertaining, or intimate occasions.',
  },
  {
    icon: Gift,
    title: 'Gift Experiences',
    body: 'Give the gift of an extraordinary meal. Our experience vouchers are available online and make for an unforgettable present.',
  },
]

export default function Experience() {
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
    <section id="experience" ref={sectionRef} className="relative overflow-hidden">
      {/* Background image with dark overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80"
          alt="Merry Plates restaurant atmosphere"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#1B3A2D]/90" />
        {/* Subtle texture overlay */}
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.3\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}
        />
      </div>

      <div className="relative z-10 py-24 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          {/* Header */}
          <div className="text-center mb-20">
            <div className="reveal">
              <span className="section-label" style={{ color: '#B8963A' }}>The Experience</span>
              <span className="gold-line-center" />
            </div>
            <h2
              className="font-display italic text-[#FAF5EC] reveal reveal-delay-1"
              style={{ fontSize: 'clamp(2rem, 3.5vw + 0.5rem, 3.75rem)' }}
            >
              More Than a Meal
            </h2>
            <p
              className="text-[#FAF5EC]/70 text-base max-w-lg mx-auto mt-5 leading-relaxed reveal reveal-delay-2"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              From the moment you walk through our door to the final farewell,
              every detail is crafted to make your evening truly memorable.
            </p>
          </div>

          {/* Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className={`group p-8 border border-[#FAF5EC]/10 rounded-card hover:border-[#B8963A]/50 hover:bg-[#FAF5EC]/5 transition-all duration-500 reveal reveal-delay-${i + 1}`}
                >
                  <div className="w-11 h-11 rounded-full border border-[#B8963A]/40 flex items-center justify-center text-[#B8963A] mb-6 group-hover:bg-[#B8963A] group-hover:border-[#B8963A] group-hover:text-[#FAF5EC] transition-all duration-400">
                    <Icon size={16} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display italic text-[#FAF5EC] text-xl mb-4">
                    {pillar.title}
                  </h3>
                  <p
                    className="text-[#FAF5EC]/60 text-sm leading-relaxed"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    {pillar.body}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Chef Quote */}
          <div className="mt-24 max-w-3xl mx-auto text-center reveal reveal-delay-5">
            <div className="text-[#B8963A]/50 font-display text-8xl leading-none select-none mb-2" aria-hidden="true">
              &ldquo;
            </div>
            <blockquote className="font-display italic text-[#FAF5EC] text-2xl lg:text-3xl leading-[1.45] -mt-6">
              Cooking is an act of generosity. Every dish we send out is our way
              of saying: sit down, slow down, and let us take care of you.
            </blockquote>
            <p
              className="text-[#B8963A] text-sm tracking-[0.16em] uppercase mt-8"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              — Marcus Whitfield, Head Chef
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
