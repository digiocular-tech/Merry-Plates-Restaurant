'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Phone } from 'lucide-react'

function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  )
}

interface MenuPageItem {
  src: string
  alt: string
  label: string
}

const foodMenuPages: MenuPageItem[] = [
  { src: '/images/menu-starters-main.jpg',  alt: 'Merry Plates menu — Starters, Main Dish, and Rice selections', label: 'Starters & Main Dish' },
  { src: '/images/menu-kare-kare.jpg',       alt: 'Merry Plates menu — Kare-Kare, Bulalo, and Crispy Pata', label: 'Kare-Kare & Soups' },
  { src: '/images/menu-soups.jpg',           alt: 'Merry Plates menu — Sinigang, Bulalo, and Tinolang Manok', label: 'Filipino Soups' },
  { src: '/images/menu-silog.jpg',           alt: 'Merry Plates menu — Silog Meals (TapSiLog, ToSiLog, etc.)', label: 'Silog Meals' },
  { src: '/images/menu-pasta-noodles.jpg',   alt: 'Merry Plates menu — Pasta, Pancit Noodles, and Vegetables', label: 'Pasta, Noodles & Veggies' },
  { src: '/images/menu-pizza-ramen.jpg',     alt: 'Merry Plates menu — Pizza and Ramen selections with prices', label: 'Pizza & Ramen' },
]

const drinksMenuPages: MenuPageItem[] = [
  { src: '/images/menu-drinks-desserts.jpg', alt: 'Merry Plates menu — Drinks and Desserts', label: 'Drinks & Desserts' },
  { src: '/images/menu-coffee.jpg',          alt: 'Merry Plates menu — Hot and Cold Coffee selections', label: 'Coffee Menu' },
  { src: '/images/menu-alcohol.jpg',         alt: 'Merry Plates menu — Alcoholic Beverages and Beer Bucket Promo', label: 'Alcoholic Beverages' },
]

function MenuPageGrid({ pages }: { pages: MenuPageItem[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-8">
      {pages.map((page) => (
        <div
          key={page.src}
          className="group relative rounded-card overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 bg-white border border-[#E8DFD0]"
        >
          <div className="relative w-full aspect-[3/4]">
            <Image
              src={page.src}
              alt={page.alt}
              fill
              className="object-contain object-top p-2"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
            />
          </div>
          <div className="px-4 py-3 border-t border-[#E8DFD0] bg-[#FAF5EC]">
            <p
              className="text-[0.62rem] font-medium tracking-[0.18em] uppercase text-[#B8963A] text-center"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              {page.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function MenuPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-72 lg:h-96 flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/menu-cover.jpg"
            alt="Merry Plates Restaurant menu cover — beautifully plated dishes"
            fill
            className="object-cover object-top"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#1B3A2D]/75" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pb-12 w-full">
          <span className="section-label" style={{ color: '#B8963A' }}>
            Filipino &amp; International Cuisine
          </span>
          <h1
            className="font-display italic text-[#FAF5EC] mt-2"
            style={{ fontSize: 'clamp(2.5rem, 5vw + 1rem, 5rem)' }}
          >
            Our Menu
          </h1>
        </div>
      </section>

      {/* Menu Content */}
      <section className="py-16 lg:py-24 bg-[#FAF5EC]">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">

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
          <div className="mb-14 pb-10 border-b border-[#E8DFD0]">
            <p className="text-[#4A4540] text-base leading-[1.9] max-w-2xl"
              style={{ fontFamily: 'var(--font-inter)' }}>
              From classic Filipino favourites like Bulalo, Kare-Kare, and Silog meals to
              international dishes including hand-stretched pizzas, ramen, and artisan pasta —
              our menu has something for everyone. Dine in with a view, or message us to order.
            </p>
          </div>

          {/* Food Menu */}
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="font-display italic text-[#1B3A2D]"
                style={{ fontSize: 'clamp(1.5rem, 2.5vw + 0.5rem, 2.5rem)' }}>
                Food Menu
              </h2>
              <div className="h-px flex-1 bg-[#E8DFD0]" />
            </div>
            <MenuPageGrid pages={foodMenuPages} />
          </div>

          {/* Drinks & Beverages */}
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="font-display italic text-[#1B3A2D]"
                style={{ fontSize: 'clamp(1.5rem, 2.5vw + 0.5rem, 2.5rem)' }}>
                Drinks &amp; Beverages
              </h2>
              <div className="h-px flex-1 bg-[#E8DFD0]" />
            </div>
            <MenuPageGrid pages={drinksMenuPages} />
          </div>

          {/* Order / Reserve CTA */}
          <div className="mt-8 p-8 bg-[#1B3A2D] rounded-card text-[#FAF5EC]">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <span className="section-label" style={{ color: '#B8963A' }}>
                  Reservations &amp; Orders
                </span>
                <h3 className="font-display italic text-2xl mt-2">
                  Ready to Visit?
                </h3>
                <p className="text-[#FAF5EC]/70 text-sm mt-2 max-w-sm"
                  style={{ fontFamily: 'var(--font-inter)' }}>
                  Message us on Facebook or call 0927-400-1008 to reserve your
                  table or place an order. We&apos;d love to have you!
                </p>
              </div>
              <div className="flex flex-col sm:items-end gap-3 flex-shrink-0">
                <a
                  href="https://www.facebook.com/people/Merry-Plates-Restaurant/61585678775997/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#B8963A] text-[#FAF5EC] text-sm font-medium tracking-[0.12em] uppercase rounded-sm hover:bg-[#D4A84A] transition-all duration-300"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  <FacebookIcon size={14} />
                  Message on Facebook
                </a>
                <a
                  href="tel:+639274001008"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[#FAF5EC]/30 text-[#FAF5EC] text-sm font-medium tracking-[0.12em] uppercase rounded-sm hover:border-[#B8963A] hover:text-[#B8963A] transition-all duration-300"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  <Phone size={14} strokeWidth={1.8} />
                  0927-400-1008
                </a>
              </div>
            </div>
          </div>

          {/* Allergen Note */}
          <p className="text-[#9A9590] text-xs leading-relaxed mt-10 pt-8 border-t border-[#E8DFD0]"
            style={{ fontFamily: 'var(--font-inter)' }}>
            Please inform your server of any allergies or dietary requirements before ordering.
            Prices are in Philippine Peso (₱) and are subject to change. For the most up-to-date
            menu and seasonal specials, follow us on Facebook and Instagram
            @merryplates.restaurant.
          </p>
        </div>
      </section>
    </>
  )
}
