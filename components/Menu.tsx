'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const dishes = [
  {
    name: 'Heritage Tomato Tart',
    category: 'Small Plate',
    description:
      'Seasonal heritage tomatoes, 24-month aged parmesan, fresh basil oil, aged balsamic reduction, sourdough crumb.',
    price: '£14',
    tag: 'Vegetarian',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700&q=85',
    imageAlt: 'Heritage tomato tart with basil oil and parmesan',
  },
  {
    name: 'Wild Sea Bass',
    category: 'Sharing Plate',
    description:
      'Pan-seared line-caught sea bass, saffron butter sauce, seasonal samphire, coastal herbs, charred lemon.',
    price: '£28',
    tag: 'Signature',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=700&q=85',
    imageAlt: 'Wild sea bass with saffron butter and samphire',
  },
  {
    name: 'Grass-Fed Short Rib',
    category: 'Large Plate',
    description:
      '48-hour braised beef short rib, celeriac purée, black truffle gremolata, bone marrow jus, pickled shallot.',
    price: '£36',
    tag: 'Chef\'s Favourite',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=700&q=85',
    imageAlt: 'Braised grass-fed short rib with celeriac and truffle',
  },
  {
    name: 'Dark Chocolate Délice',
    category: 'Dessert',
    description:
      'Valrhona 70% chocolate, salted caramel, toasted hazelnut praline, vanilla bean ice cream, gold leaf.',
    price: '£11',
    tag: 'House Favourite',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700&q=85',
    imageAlt: 'Dark chocolate délice with salted caramel and praline',
  },
]

const tagColors: Record<string, string> = {
  Vegetarian: 'bg-[#7A9E82]/15 text-[#567A5E]',
  Signature: 'bg-[#B8963A]/15 text-[#8A6C2A]',
  "Chef's Favourite": 'bg-[#1B3A2D]/10 text-[#1B3A2D]',
  'House Favourite': 'bg-[#1B3A2D]/10 text-[#1B3A2D]',
}

export default function Menu() {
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
      { threshold: 0.08 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="menu" ref={sectionRef} className="py-20 lg:py-32 bg-[#FAF5EC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal">
            <span className="section-label">Signature Dishes</span>
            <span className="gold-line-center" />
          </div>
          <h2
            className="font-display italic text-[#1B3A2D] reveal reveal-delay-1"
            style={{ fontSize: 'clamp(2rem, 3.5vw + 0.5rem, 3.75rem)' }}
          >
            A Taste of What Awaits
          </h2>
          <p
            className="text-[#4A4540] text-base max-w-lg mx-auto mt-5 leading-relaxed reveal reveal-delay-2"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Handpicked from our current seasonal menu — dishes that capture everything
            we love about sharing plates and exceptional ingredients.
          </p>
        </div>

        {/* Dish Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {dishes.map((dish, i) => (
            <div
              key={dish.name}
              className={`group bg-white rounded-card overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1 reveal reveal-delay-${i + 1}`}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden img-zoom">
                <Image
                  src={dish.image}
                  alt={dish.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Tag */}
                <div className="absolute top-3 left-3">
                  <span
                    className={`text-[0.6rem] font-medium tracking-[0.12em] uppercase px-2.5 py-1 rounded-full ${tagColors[dish.tag] ?? 'bg-[#1B3A2D]/10 text-[#1B3A2D]'}`}
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    {dish.tag}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <p
                      className="text-[0.62rem] tracking-[0.18em] uppercase text-[#B8963A] mb-1"
                      style={{ fontFamily: 'var(--font-inter)' }}
                    >
                      {dish.category}
                    </p>
                    <h3 className="font-display italic text-[#1B3A2D] text-xl leading-snug">
                      {dish.name}
                    </h3>
                  </div>
                  <span
                    className="font-display text-[#B8963A] text-xl flex-shrink-0"
                  >
                    {dish.price}
                  </span>
                </div>

                <p
                  className="text-[#4A4540] text-xs leading-relaxed mt-3"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {dish.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14 reveal reveal-delay-5">
          <div className="inline-flex items-center gap-3">
            <div className="h-px w-12 bg-[#E8DFD0]" />
            <span
              className="text-[0.65rem] tracking-[0.18em] uppercase text-[#7A9E82]"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              Spring / Summer Menu 2025
            </span>
            <div className="h-px w-12 bg-[#E8DFD0]" />
          </div>

          <div className="mt-6">
            <a
              href="/menu"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#1B3A2D] text-[#1B3A2D] text-sm font-medium tracking-[0.12em] uppercase rounded-sm hover:bg-[#1B3A2D] hover:text-[#FAF5EC] transition-all duration-400 group"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              View Full Menu
              <ArrowRight
                size={13}
                strokeWidth={1.8}
                className="group-hover:translate-x-0.5 transition-transform duration-300"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
