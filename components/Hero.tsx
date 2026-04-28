'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight, ChevronDown } from 'lucide-react'

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease },
  }),
}

export default function Hero() {
  const scrollToMenu = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToReservations = () => {
    document.querySelector('#reservations')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToMenuSection = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Merry Plates Restaurant outdoor terrace with sweeping mountain and valley views in Batangas"
          fill
          className="object-cover object-center"
          priority
          fetchPriority="high"
          sizes="100vw"
        />
        {/* Forest-green directional overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(108deg, rgba(27,58,45,0.95) 0%, rgba(27,58,45,0.70) 45%, rgba(27,58,45,0.25) 100%)',
          }}
        />
        {/* Bottom vignette */}
        <div
          className="absolute inset-x-0 bottom-0 h-40"
          style={{
            background: 'linear-gradient(to top, rgba(27,58,45,0.6) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="max-w-2xl">

          {/* Eyebrow */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="flex items-center gap-3 mb-6"
          >
            <span className="block w-8 h-px bg-[#B8963A]" />
            <span className="section-label text-[#B8963A]" style={{ color: '#B8963A' }}>
              Mountain Dining &middot; Mataas na Kahoy, Batangas
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.35}
            className="font-display italic text-[#FAF5EC] leading-[1.04] mb-6"
            style={{ fontSize: 'clamp(3rem, 5vw + 1rem, 7rem)' }}
          >
            Where Every
            <br />
            <span className="not-italic font-light">Plate Tells</span>
            <br />a Story
          </motion.h1>

          {/* Sub */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.5}
            className="text-[#FAF5EC]/80 text-lg font-light leading-relaxed mb-10 max-w-md"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Perched above the valleys of Batangas, we offer
            exceptional Filipino and international cuisine —
            enjoyed beside our infinity pool with panoramic
            mountain views.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.65}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={scrollToReservations}
              className="flex items-center gap-2.5 px-7 py-3.5 bg-[#B8963A] text-[#FAF5EC] text-sm font-medium tracking-[0.13em] uppercase rounded-sm hover:bg-[#D4A84A] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(184,150,58,0.35)] hover:-translate-y-0.5"
            >
              Reserve a Table
              <ArrowRight size={14} strokeWidth={1.8} />
            </button>
            <button
              onClick={scrollToMenuSection}
              className="flex items-center gap-2.5 px-7 py-3.5 border border-[#FAF5EC]/50 text-[#FAF5EC] text-sm font-medium tracking-[0.13em] uppercase rounded-sm hover:border-[#FAF5EC] hover:bg-[#FAF5EC]/10 transition-all duration-300"
            >
              Explore Menu
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        onClick={scrollToMenu}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer group"
        aria-label="Scroll down"
      >
        <span className="text-[#FAF5EC]/50 text-[0.6rem] tracking-[0.28em] uppercase"
          style={{ fontFamily: 'var(--font-inter)' }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="text-[#FAF5EC]/50 group-hover:text-[#B8963A] transition-colors duration-300"
        >
          <ChevronDown size={18} strokeWidth={1.5} />
        </motion.div>
      </motion.button>

      {/* Decorative corner badge */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-10 right-10 z-10 hidden lg:block text-right"
      >
        <p className="text-[#FAF5EC]/40 text-[0.6rem] tracking-[0.22em] uppercase"
          style={{ fontFamily: 'var(--font-inter)' }}>
          Est. 2019
        </p>
        <p className="text-[#FAF5EC]/30 text-[0.6rem] tracking-[0.16em] uppercase"
          style={{ fontFamily: 'var(--font-inter)' }}>
          Mataas na Kahoy, Batangas
        </p>
      </motion.div>
    </section>
  )
}
