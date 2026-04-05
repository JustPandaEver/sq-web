import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Inter, Outfit } from 'next/font/google'

// ── Self-hosted fonts via next/font (zero external requests at runtime) ──
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
})

export const viewport: Viewport = {
  themeColor: '#030507',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: 'Squads.id on Canton | Coming Soon',
  description:
    'Squads.id is the premier wallet provider built exclusively for the Canton Network — fast, seamless, and secure digital asset management.',
  keywords: ['Canton Network', 'wallet', 'Canton wallet', 'Squads', 'Web3', 'crypto wallet'],
  authors: [{ name: 'Squads.id' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Squads.id — Canton Network Wallet',
    description: 'The premier wallet provider for the Canton Network. Coming soon.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Squads.id — Canton Network Wallet',
    description: 'The premier wallet provider for the Canton Network. Coming soon.',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>{children}</body>
    </html>
  )
}
