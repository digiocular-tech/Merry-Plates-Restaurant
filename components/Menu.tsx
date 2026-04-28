'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const dishes = [
  {
    name: 'Black Ink Pasta',
    category: 'Pasta',
    description:
      'Squid ink pasta with calamari rings, garlic cream sauce, and grilled sourdough — plated with the mountains as your backdrop.',
    price: '₱340',
    tag: 'Signature',
    image: '/images/food-pasta.jpg',
    imageAlt: 'Black ink pasta with calamari held over the Merry Plates infinity pool',
  },
  {
    name: 'Clubhouse Sandwich',
    category: 'Starters',
    description:
      'Triple-decker toasted sandwich stacked with ham, egg, tomato, and lettuce — served with golden seasoned fries.',
    price: '₱335',
    tag: 'Bestseller',
    image: '/images/food-sandwich.jpg',
    imageAlt: 'Clubhouse sandwich with fries held over the infinity pool at Merry Plates',
  },
  {
    name: 'Aloha Pizza',
    category: 'Pizza',
    description:
      'Hand-stretched dough topped with tomato sauce, mozzarella, sweet pineapple, and ham — baked to golden perfection.',
    price: '₱339',
    tag: "Crowd Favourite",
    image: '/images/food-ramen-pizza.jpg',
    imageAlt: 'Merry Plates Aloha pizza and ramen overhead flat lay',
  },
  {
    name: 'TapSiLog',
    category: 'Filipino Breakfast',
    description:
      'Classic Filipino tapsilog: marinated beef tapa, garlic fried rice, and sunny-side up egg — a Merry Plates morning staple.',
    price: '₱179',
    tag: 'Local Favourite',
    image: '/images/food-silog.jpg',
    imageAlt: 'TapSiLog Filipino breakfast spread on the Merry Plates terrace',
  },
]

const tagColors: Record<string, string> = {
  Signature: 'bg-[#B8963A]/15 text-[#8A6C2A]',
  Bestseller: 'bg-[#7A9E82]/15 text-[#567A5E]',
  "Crowd Favourite": 'bg-[#1B3A2D]/10 text-[#1B3A2D]',
  'Local Favourite': 'bg-[#1B3A2D]/10 text-[#1B3A2D]',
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
            <span className="section-label">From Our Kitchen</span>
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
            From classic Filipino silog breakfasts to artisan pizzas, ramen, and
            signature pasta — every dish is made with heart and served with a view.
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
                  <span className="font-display text-[#B8963A] text-xl flex-shrink-0">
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
              Filipino &amp; International Cuisine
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
