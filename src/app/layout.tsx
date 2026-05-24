import type { Metadata } from 'next'
import { cormorant, dmSans } from '@/lib/fonts'
import './globals.css'
import LenisProvider from '@/components/motion/LenisProvider'

export const metadata: Metadata = {
  title: 'ICONBEE — Pure Himalayan Honey',
  description: 'Raw, unprocessed, batch-tested honey harvested directly from our hives in the Himalayas. Beekeeper-owned. Transparency-first.',
  keywords: ['himalayan honey', 'raw honey', 'organic honey', 'premium honey', 'iconbee'],
  openGraph: {
    title: 'ICONBEE — Pure Himalayan Honey',
    description: 'Sourced, tested, and trusted from hive to home.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  )
}