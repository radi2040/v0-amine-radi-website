import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Amine Radi | Interesse an Verwaltung & Institutionen',
  description: 'Auf dem Weg in die öffentliche Verwaltung. Mit Interesse an Institutionen, Governance-Systemen und der Organisation gesellschaftlicher Strukturen.',
  generator: 'v0.app',
  keywords: ['öffentliche Verwaltung', 'Institutionen', 'Governance', 'Ausbildung', 'Verwaltungsfachangestellter'],
  authors: [{ name: 'Amine Radi' }],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Amine Radi | Interesse an Verwaltung & Institutionen',
    description: 'Auf dem Weg in die öffentliche Verwaltung. Mit Interesse an Institutionen und Governance-Systemen.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className="scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
