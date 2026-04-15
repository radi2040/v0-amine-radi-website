import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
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

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Amine Radi | IT-Enthusiast & Entwickler',
  description: 'Motivierter IT-Enthusiast mit Leidenschaft für Software, digitale Prozesse und zukunftsorientierte IT-Lösungen. Auf der Suche nach einer Ausbildung im IT-Bereich.',
  generator: 'v0.app',
  keywords: ['IT', 'Software', 'Entwicklung', 'Ausbildung', 'Fachinformatiker', 'Wiesbaden', 'Digitalisierung'],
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
    title: 'Amine Radi | IT-Enthusiast & Entwickler',
    description: 'Motivierter IT-Enthusiast mit Leidenschaft für Software, digitale Prozesse und zukunftsorientierte IT-Lösungen.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0d1117',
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
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
