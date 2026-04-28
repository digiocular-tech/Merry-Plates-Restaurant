'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Leaf, Flame } from 'lucide-react'

type DietaryTag = 'v' | 'vg' | 'gf' | 'spicy'

interface MenuItem {
  name: string
  description: string
  price: string
  tags?: DietaryTag[]
  note?: string
}

interface MenuSection {
  title: string
  subtitle?: string
  items: MenuItem[]
}

const menuSections: MenuSection[] = [
  {
    title: 'To Begin',
    subtitle: 'Snacks & small bites to start your evening',
    items: [
      {
        name: 'Sourdough & Cultured Butter',
        description: 'House sourdough, cultured butter, flaked Maldon sea salt',
        price: '£5',
        tags: ['v'],
      },
      {
        name: 'Marinated Olives',
        description: 'Mixed heritage olives, preserved lemon, rosemary, toasted almonds',
        price: '£6',
        tags: ['v', 'vg', 'gf'],
      },
      {
        name: 'Charcuterie Selection',
        description: 'Rotating selection of aged British charcuterie, cornichons, grain mustard',
        price: '£12',
        tags: ['gf'],
      },
    ],
  },
  {
    title: 'Small Plates',
    subtitle: 'Designed to share — order 2 to 3 per person',
    items: [
      {
        name: 'Heritage Tomato Tart',
        description:
          'Seasonal heritage tomatoes, 24-month aged parmesan, fresh basil oil, aged balsamic, sourdough crumb',
        price: '£14',
        tags: ['v'],
      },
      {
        name: 'Burrata & Peach',
        description:
          'Hand-stretched burrata, grilled white peach, aged prosciutto di Parma, rocket, toasted pine nuts',
        price: '£16',
        tags: ['gf'],
      },
      {
        name: 'Crispy Squid',
        description:
          'Cornmeal-dusted squid, saffron aioli, pickled fennel, charred lemon, fresh chilli',
        price: '£15',
        tags: ['spicy'],
      },
      {
        name: 'Smoked Salmon Rillettes',
        description:
          'Hand-smoked Scottish salmon, crème fraîche, capers, shallot, sourdough crisps',
        price: '£14',
      },
      {
        name: 'Roasted Cauliflower',
        description:
          'Whole roasted cauliflower, toasted harissa butter, preserved lemon yoghurt, pomegranate, flat bread',
        price: '£13',
        tags: ['v', 'gf'],
      },
      {
        name: 'Duck Liver Parfait',
        description:
          'Smooth duck liver parfait, Sauternes jelly, warm brioche, red onion jam',
        price: '£13',
      },
    ],
  },
  {
    title: 'Larger Plates',
    subtitle: 'Centrepiece dishes — one to two per table',
    items: [
      {
        name: 'Wild Sea Bass',
        description:
          'Pan-seared line-caught sea bass, saffron butter sauce, seasonal samphire, coastal herbs, charred lemon',
        price: '£28',
        tags: ['gf'],
        note: 'Signature Dish',
      },
      {
        name: 'Grass-Fed Short Rib',
        description:
          '48-hour braised beef short rib, celeriac purée, black truffle gremolata, bone marrow jus, pickled shallot',
        price: '£36',
        note: "Chef's Favourite",
      },
      {
        name: 'Half Roast Chicken',
        description:
          'Free-range Cornish chicken, roasted garlic jus, herb butter, seasonal roasted roots',
        price: '£26',
        tags: ['gf'],
      },
      {
        name: 'Whole Grilled Celeriac',
        description:
          'Salt-baked celeriac, walnut pesto, aged sheep\'s cheese, pickled walnuts, fresh truffle shavings',
        price: '£22',
        tags: ['v', 'gf'],
        note: 'Vegetarian Main',
      },
    ],
  },
  {
    title: 'Sides',
    items: [
      {
        name: 'Truffle Fries',
        description: 'Hand-cut fries, black truffle oil, aged parmesan, chives',
        price: '£7',
        tags: ['v'],
      },
      {
        name: 'Seasonal Greens',
        description: 'Wilted seasonal greens, toasted almonds, preserved lemon',
        price: '£6',
        tags: ['v', 'vg', 'gf'],
      },
      {
        name: 'Crushed New Potatoes',
        description: 'Jersey Royals, herb butter, crispy capers',
        price: '£6',
        tags: ['v', 'gf'],
      },
    ],
  },
  {
    title: 'Desserts',
    subtitle: 'The perfect ending',
    items: [
      {
        name: 'Dark Chocolate Délice',
        description:
          'Valrhona 70% chocolate, salted caramel, toasted hazelnut praline, vanilla bean ice cream, gold leaf',
        price: '£11',
        note: 'House Favourite',
      },
      {
        name: 'Seasonal Pavlova',
        description:
          'Hand-piped meringue, Chantilly cream, seasonal British fruit, fresh herbs',
        price: '£10',
        tags: ['gf'],
      },
      {
        name: 'Affogato',
        description:
          'Double espresso poured over vanilla gelato, biscotti, optional Amaretto',
        price: '£9',
        tags: ['v', 'gf'],
      },
      {
        name: 'British Cheese Selection',
        description:
          'Three seasonal British cheeses, house crackers, quince paste, celery',
        price: '£14',
        tags: ['v'],
      },
    ],
  },
]

const dietaryLegend: { tag: DietaryTag; label: string; color: string }[] = [
  { tag: 'v', label: 'Vegetarian', color: '#567A5E' },
  { tag: 'vg', label: 'Vegan', color: '#2D6752' },
  { tag: 'gf', label: 'Gluten Free', color: '#8A6C2A' },
  { tag: 'spicy', label: 'Contains Spice', color: '#8B3A3A' },
]

const tagStyles: Record<DietaryTag, string> = {
  v: 'border-[#567A5E] text-[#567A5E]',
  vg: 'border-[#2D6752] text-[#2D6752]',
  gf: 'border-[#8A6C2A] text-[#8A6C2A]',
  spicy: 'border-[#8B3A3A] text-[#8B3A3A]',
}

const tagLabels: Record<DietaryTag, string> = {
  v: 'V',
  vg: 'VG',
  gf: 'GF',
  spicy: '🌶',
}

export default function MenuPage() {
  const sectionsRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'))
          }
        })
      },
      { threshold: 0.06 }
    )
    if (sectionsRef.current) observer.observe(sectionsRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="relative h-72 lg:h-96 flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=85"
            alt="Beautifully plated Merry Plates dish"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#1B3A2D]/75" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pb-12 w-full">
          <span className="section-label" style={{ color: '#B8963A' }}>Spring / Summer 2025</span>
          <h1
            className="font-display italic text-[#FAF5EC] mt-2"
            style={{ fontSize: 'clamp(2.5rem, 5vw + 1rem, 5rem)' }}
          >
            Our Menu
          </h1>
        </div>
      </section>

      {/* Menu Content */}
      <section ref={sectionsRef} className="py-16 lg:py-24 bg-[#FAF5EC]">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">

          {/* Back link */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[0.68rem] tracking-[0.16em] uppercase text-[#7A9E82] hover:text-[#1B3A2D] transition-colors duration-300 mb-12 group"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform duration-300" />
            Back to Home
          </Link>

          {/* Intro */}
          <div className="mb-14 pb-10 border-b border-[#E8DFD0] reveal">
            <p className="text-[#4A4540] text-base leading-[1.9] max-w-2xl"
              style={{ fontFamily: 'var(--font-inter)' }}>
              Our menu is seasonal and changes regularly to reflect the finest ingredients available.
              All dishes are designed to be shared — we recommend 3–4 plates per person for dinner.
              Please let us know about any allergies or dietary requirements when booking.
            </p>

            {/* Dietary Legend */}
            <div className="flex flex-wrap gap-4 mt-6">
              {dietaryLegend.map(({ tag, label }) => (
                <div key={tag} className="flex items-center gap-2">
                  <span
                    className={`text-[0.6rem] font-medium w-6 h-6 rounded-full border flex items-center justify-center ${tagStyles[tag]}`}
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    {tagLabels[tag]}
                  </span>
                  <span className="text-[#9A9590] text-xs" style={{ fontFamily: 'var(--font-inter)' }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Menu Sections */}
          {menuSections.map((section, si) => (
            <div key={section.title} className={`mb-14 reveal reveal-delay-${(si % 4) + 1}`}>
              {/* Section Header */}
              <div className="mb-6">
                <div className="flex items-center gap-4">
                  <span className="font-display italic text-[#1B3A2D] text-3xl lg:text-4xl">
                    {section.title}
                  </span>
                  <div className="h-px flex-1 bg-[#E8DFD0]" />
                </div>
                {section.subtitle && (
                  <p className="text-[#9A9590] text-sm mt-1"
                    style={{ fontFamily: 'var(--font-inter)' }}>
                    {section.subtitle}
                  </p>
                )}
              </div>

              {/* Items */}
              <div className="space-y-0">
                {section.items.map((item, ii) => (
                  <div
                    key={item.name}
                    className={`flex gap-4 py-5 ${ii < section.items.length - 1 ? 'border-b border-[#E8DFD0]' : ''} group hover:bg-[#F0E8D8]/40 -mx-4 px-4 rounded transition-colors duration-300`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-display italic text-[#1B3A2D] text-xl leading-snug">
                          {item.name}
                        </h3>
                        {item.tags?.map((tag) => (
                          <span
                            key={tag}
                            className={`text-[0.55rem] font-medium w-5 h-5 rounded-full border flex-shrink-0 flex items-center justify-center ${tagStyles[tag]}`}
                            style={{ fontFamily: 'var(--font-inter)' }}
                            title={dietaryLegend.find((d) => d.tag === tag)?.label}
                          >
                            {tagLabels[tag]}
                          </span>
                        ))}
                        {item.note && (
                          <span
                            className="text-[0.58rem] font-medium tracking-[0.12em] uppercase text-[#B8963A] px-2 py-0.5 border border-[#B8963A]/30 rounded-full"
                            style={{ fontFamily: 'var(--font-inter)' }}
                          >
                            {item.note}
                          </span>
                        )}
                      </div>
                      <p className="text-[#7A7570] text-sm leading-relaxed"
                        style={{ fontFamily: 'var(--font-inter)' }}>
                        {item.description}
                      </p>
                    </div>
                    <div className="flex-shrink-0 pt-1">
                      <span className="font-display text-[#1B3A2D] text-xl">{item.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Wine Pairing CTA */}
          <div className="mt-8 p-8 bg-[#1B3A2D] rounded-card text-[#FAF5EC] reveal">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <span className="section-label" style={{ color: '#B8963A' }}>Wine Programme</span>
                <h3 className="font-display italic text-2xl mt-2">
                  Enhance Your Experience
                </h3>
                <p className="text-[#FAF5EC]/70 text-sm mt-2"
                  style={{ fontFamily: 'var(--font-inter)' }}>
                  Our sommelier has curated 4-glass pairing menus to complement
                  your meal. Ask your server for details.
                </p>
              </div>
              <Link
                href="/#reservations"
                className="flex-shrink-0 px-6 py-3 border border-[#B8963A] text-[#B8963A] text-sm font-medium tracking-[0.12em] uppercase rounded-sm hover:bg-[#B8963A] hover:text-[#FAF5EC] transition-all duration-300"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Reserve a Table
              </Link>
            </div>
          </div>

          {/* Allergen Note */}
          <p className="text-[#9A9590] text-xs leading-relaxed mt-10 pt-8 border-t border-[#E8DFD0]"
            style={{ fontFamily: 'var(--font-inter)' }}>
            Please inform your server of any allergies or dietary requirements before ordering.
            Our kitchen handles all 14 major allergens. A full allergen guide is available upon request.
            Some dishes may contain traces of nuts, gluten, dairy, or other allergens.
            All prices include VAT. A discretionary 12.5% service charge will be added to your bill.
          </p>
        </div>
      </section>
    </>
  )
}
