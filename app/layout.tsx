import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Merry Plates Restaurant | Mataas na Kahoy, Batangas',
  description:
    'Hilltop dining in Mataas na Kahoy, Batangas. Enjoy Filipino and international cuisine — pizzas, ramen, pasta, and Silog meals — beside our stunning infinity pool with panoramic mountain views.',
  keywords: ['restaurant', 'Batangas restaurant', 'Mataas na Kahoy', 'hilltop dining', 'infinity pool', 'Filipino food', 'Merry Plates', 'Batangas'],
  openGraph: {
    title: 'Merry Plates Restaurant | Mataas na Kahoy, Batangas',
    description: 'Hilltop Filipino and international dining with infinity pool views in Batangas.',
    type: 'website',
    locale: 'en_PH',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
