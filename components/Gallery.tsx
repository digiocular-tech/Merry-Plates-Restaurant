'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

const images = [
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=85',
    alt: 'Warm candlelit dining room at Merry Plates',
    caption: 'The Dining Room',
    span: 'col-span-2 row-span-2',
    aspect: 'aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&q=85',
    alt: 'Beautifully plated seasonal dish',
    caption: 'The Kitchen',
    span: 'col-span-1 row-span-1',
    aspect: 'aspect-[4/3]',
  },
  {
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=700&q=85',
    alt: 'Chef preparing dishes in the kitchen',
    caption: 'Behind the Pass',
    span: 'col-span-1 row-span-1',
    aspect: 'aspect-[4/3]',
  },
  {
    src: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=700&q=85',
    alt: 'Curated wine and cocktail selection',
    caption: 'Wine & Cocktails',
    span: 'col-span-1 row-span-2',
    aspect: 'aspect-[3/4]',
  },
  {
    src: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=700&q=85',
    alt: 'A stunning sharing plate to start the evening',
    caption: 'Sharing Plates',
    span: 'col-span-1 row-span-1',
    aspect: 'aspect-[4/3]',
  },
  {
    src: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=700&q=85',
    alt: 'Guests enjoying the atmosphere',
    caption: 'The Experience',
    span: 'col-span-1 row-span-1',
    aspect: 'aspect-[4/3]',
  },
]

export default function Gallery() {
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
    <section id="gallery" ref={sectionRef} className="py-20 lg:py-32 bg-[#F0E8D8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-14 gap-6">
          <div className="reveal">
            <span className="section-label">Gallery</span>
            <span className="gold-line" />
            <h2
              className="font-display italic text-[#1B3A2D]"
              style={{ fontSize: 'clamp(2rem, 3.5vw + 0.5rem, 3.5rem)' }}
            >
              Through Our Lens
            </h2>
          </div>
          <p
            className="text-[#4A4540] text-sm max-w-xs leading-relaxed reveal reveal-delay-2"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            A glimpse into our kitchen, our dining room, and the dishes
            that define each season at Merry Plates.
          </p>
        </div>

        {/* Asymmetric Grid — desktop */}
        <div className="hidden lg:grid grid-cols-4 grid-rows-3 gap-4 h-[680px] reveal reveal-delay-1">
          {/* Large feature image */}
          <div className="col-span-2 row-span-2 relative group rounded-card overflow-hidden img-zoom cursor-pointer">
            <Image
              src={images[0].src}
              alt={images[0].alt}
              fill
              className="object-cover"
              sizes="(max-width: 1280px) 50vw, 640px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1B3A2D]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-5 left-5 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
              <span className="text-[#FAF5EC] text-xs tracking-[0.18em] uppercase font-medium"
                style={{ fontFamily: 'var(--font-inter)' }}>
                {images[0].caption}
              </span>
            </div>
          </div>

          {/* Top right pair */}
          {[images[1], images[2]].map((img) => (
            <div key={img.src} className="col-span-1 row-span-1 relative group rounded-card overflow-hidden img-zoom cursor-pointer">
              <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="25vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B3A2D]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-4 left-4 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
                <span className="text-[#FAF5EC] text-xs tracking-[0.18em] uppercase font-medium"
                  style={{ fontFamily: 'var(--font-inter)' }}>{img.caption}</span>
              </div>
            </div>
          ))}

          {/* Bottom row */}
          {[images[3], images[4], images[5]].map((img) => (
            <div key={img.src} className={`relative group rounded-card overflow-hidden img-zoom cursor-pointer ${img.span === 'col-span-1 row-span-2' ? 'col-span-1 row-span-2' : 'col-span-1 row-span-1'}`}>
              <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="25vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B3A2D]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-4 left-4 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
                <span className="text-[#FAF5EC] text-xs tracking-[0.18em] uppercase font-medium"
                  style={{ fontFamily: 'var(--font-inter)' }}>{img.caption}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile grid */}
        <div className="lg:hidden grid grid-cols-2 gap-3">
          {images.map((img, i) => (
            <div
              key={img.src}
              className={`relative group rounded-card overflow-hidden img-zoom cursor-pointer ${i === 0 ? 'col-span-2 aspect-video' : 'aspect-square'}`}
            >
              <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 640px) 50vw, 25vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B3A2D]/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3">
                <span className="text-[#FAF5EC] text-[0.6rem] tracking-[0.15em] uppercase"
                  style={{ fontFamily: 'var(--font-inter)' }}>{img.caption}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="text-center mt-12 reveal reveal-delay-4">
          <p className="text-[#4A4540] text-sm mb-3" style={{ fontFamily: 'var(--font-inter)' }}>
            Follow our journey on Instagram
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1B3A2D] text-sm font-medium tracking-[0.12em] uppercase hover:text-[#B8963A] transition-colors duration-300 inline-flex items-center gap-2"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            @merryplates
            <span className="w-6 h-px bg-current" />
          </a>
        </div>
      </div>
    </section>
  )
}
