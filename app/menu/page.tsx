import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import MenuPage from '@/components/MenuPage'

export const metadata: Metadata = {
  title: 'Menu | Merry Plates',
  description:
    'Explore our seasonal sharing plates menu — crafted from the finest local and seasonal ingredients. Starters, small plates, large plates, desserts, and curated wine pairings.',
}

export default function Menu() {
  return (
    <>
      <Navigation />
      <MenuPage />
      <Footer />
    </>
  )
}
