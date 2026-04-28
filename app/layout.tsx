import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Merry Plates | Fine Dining & Sharing Plates',
  description:
    'Experience exceptional seasonal cuisine and the joy of communal dining at Merry Plates. Artfully crafted sharing plates, curated wines, and a warm, celebratory atmosphere.',
  keywords: ['restaurant', 'fine dining', 'sharing plates', 'seasonal menu', 'Merry Plates'],
  openGraph: {
    title: 'Merry Plates | Fine Dining & Sharing Plates',
    description: 'Exceptional seasonal cuisine and the joy of communal dining.',
    type: 'website',
    locale: 'en_GB',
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
