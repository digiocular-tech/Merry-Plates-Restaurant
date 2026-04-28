'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#experience', label: 'Experience' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'bg-white/96 backdrop-blur-md shadow-[0_1px_20px_rgba(27,58,45,0.08)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-20">

            {/* Logo */}
            <Link href="/" className="flex flex-col leading-none group">
              <span
                className={`font-display italic text-2xl tracking-wide transition-colors duration-300 ${
                  scrolled ? 'text-[#1B3A2D]' : 'text-[#FAF5EC]'
                }`}
                style={{ fontSize: '1.55rem' }}
              >
                Merry
              </span>
              <span
                className={`font-display text-xs tracking-[0.32em] uppercase transition-colors duration-300 ${
                  scrolled ? 'text-[#B8963A]' : 'text-[#B8963A]'
                }`}
              >
                Plates
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`text-[0.68rem] font-medium tracking-[0.18em] uppercase transition-colors duration-300 cursor-pointer hover:text-[#B8963A] ${
                    scrolled ? 'text-[#4A4540]' : 'text-[#FAF5EC]/90'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* CTA + Mobile toggle */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => handleNavClick('#reservations')}
                className={`hidden md:flex items-center gap-2 text-[0.68rem] font-medium tracking-[0.14em] uppercase px-5 py-2.5 rounded-sm border transition-all duration-300 cursor-pointer ${
                  scrolled
                    ? 'bg-[#1B3A2D] border-[#1B3A2D] text-[#FAF5EC] hover:bg-[#B8963A] hover:border-[#B8963A]'
                    : 'bg-[#B8963A] border-[#B8963A] text-[#FAF5EC] hover:bg-[#1B3A2D] hover:border-[#1B3A2D]'
                }`}
              >
                Reserve a Table
              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`md:hidden p-2 transition-colors duration-300 ${
                  scrolled ? 'text-[#1B3A2D]' : 'text-[#FAF5EC]'
                }`}
                aria-label="Toggle navigation menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#1B3A2D] flex flex-col"
          >
            {/* Close button */}
            <div className="flex justify-between items-center px-6 h-20">
              <span className="font-display italic text-[#FAF5EC] text-2xl">Merry Plates</span>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-[#FAF5EC]/70 hover:text-[#FAF5EC] transition-colors"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>

            {/* Divider */}
            <div className="h-px bg-[#FAF5EC]/10 mx-6" />

            {/* Links */}
            <nav className="flex flex-col justify-center flex-1 px-8 gap-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => handleNavClick(link.href)}
                  className="font-display italic text-4xl text-[#FAF5EC]/90 hover:text-[#B8963A] transition-colors duration-200 text-left py-2 cursor-pointer"
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>

            {/* Bottom CTA */}
            <div className="px-6 pb-12">
              <button
                onClick={() => handleNavClick('#reservations')}
                className="w-full py-4 bg-[#B8963A] text-[#FAF5EC] text-sm font-medium tracking-[0.16em] uppercase rounded-sm hover:bg-[#D4A84A] transition-colors duration-300"
              >
                Reserve a Table
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
