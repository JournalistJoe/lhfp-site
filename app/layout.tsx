import type { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { DeveloperEasterEggs } from '@/components/developer-easter-eggs'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LHFP - Long Haired Freaky People Consulting',
  description:
    'Digital consulting for mission-driven businesses. We read the water before we cast.',
  keywords: [
    'consulting',
    'digital strategy',
    'web development',
    'automation',
    'mission-driven',
  ],
  authors: [{ name: 'LHFP Consulting' }],
  openGraph: {
    title: 'LHFP - Long Haired Freaky People Consulting',
    description:
      'Digital consulting for mission-driven businesses. We read the water before we cast.',
    url: 'https://www.longhairedfreakypeople.com',
    siteName: 'LHFP Consulting',
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    // Stopgap: the light version hides headings, the phone menu button and
    // prices, so everyone gets the dark version until the site is redrawn.
    <html lang="en" className="dark">
      <body className="flex min-h-screen flex-col antialiased">
        <DeveloperEasterEggs />
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
