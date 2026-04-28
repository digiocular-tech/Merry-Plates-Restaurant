'use client'

import { useEffect, useRef } from 'react'
import { Leaf, Wine, Users } from 'lucide-react'

const pillars = [
  {
    icon: Leaf,
    number: '01',
    title: 'Seasonal & Local',
    body: 'We partner with trusted local farms and artisan producers to bring you ingredients at their absolute peak. Our menus change with the seasons — never the same twice.',
  },
  {
    icon: Users,
    number: '02',
    title: 'Crafted to Share',
    body: 'Every dish is designed for the table, not just the plate. Our sharing format encourages conversation, discovery, and the simple pleasure of eating together.',
  },
  {
    icon: Wine,
    number: '03',
    title: 'A Curated Experience',
    body: 'From our thoughtfully selected wine list to the final petit four, every detail is considered — because a great meal deserves an equally great setting.',
  },
]

export default function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null)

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
      { threshold: 0.15 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-[#FAF5EC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Top rule */}
        <div className="flex items-center gap-6 mb-16 reveal">
          <div className="h-px flex-1 bg-[#E8DFD0]" />
          <span className="section-label whitespace-nowrap">Our Philosophy</span>
          <div className="h-px flex-1 bg-[#E8DFD0]" />
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.number}
                className={`reveal reveal-delay-${i + 1} group`}
              >
                {/* Number + Icon Row */}
                <div className="flex items-start justify-between mb-6">
                  <span
                    className="font-display text-8xl leading-none text-[#E8DFD0] select-none"
                    aria-hidden="true"
                  >
                    {pillar.number}
                  </span>
                  <div className="w-10 h-10 rounded-full border border-[#B8963A]/30 flex items-center justify-center text-[#B8963A] group-hover:bg-[#B8963A] group-hover:text-[#FAF5EC] transition-all duration-400 mt-1">
                    <Icon size={16} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Gold rule */}
                <div className="w-8 h-px bg-[#B8963A] mb-5" />

                <h3 className="font-display italic text-[#1B3A2D] text-2xl mb-4">
                  {pillar.title}
                </h3>
                <p
                  className="text-[#4A4540] text-sm leading-relaxed"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {pillar.body}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
