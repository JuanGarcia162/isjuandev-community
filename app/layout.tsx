import React from 'react'
import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, Instrument_Sans, Spline_Sans_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Footer } from '@/components/footer'
import { WhatsAppFloat } from '@/components/whatsapp-float'
import { ChatWidgetNexobite } from '@/components/chat-widget-nexobite'
import { MotionProvider } from '@/components/motion/motion-provider'
import { getRootJsonLd, SITE_URL } from '@/lib/schema'

import './globals.css'

const display = Space_Grotesk({ subsets: ['latin'], variable: '--grotesk', display: 'swap' })
const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans-base',
})

const splineSansMono = Spline_Sans_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Páginas web y chatbot de WhatsApp con IA para negocios | isJuanDev',
    template: '%s | isJuanDev',
  },
  description:
    'Webs que hacen que te escriban y asistentes de WhatsApp con IA que responden, cotizan y agendan 24/7 para negocios en Colombia. Precios publicados y auditoría gratis.',
  authors: [{ name: 'Juan Diego García Castaño (isJuanDev)', url: SITE_URL }],
  creator: 'isJuanDev',
  publisher: 'isJuanDev',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/icon.ico',
    apple: '/profile.png',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'isJuanDev',
    locale: 'es_CO',
    url: SITE_URL,
    title: 'Páginas web y chatbot de WhatsApp con IA para negocios | isJuanDev',
    description:
      'Webs que hacen que te escriban y asistentes de WhatsApp con IA que responden, cotizan y agendan 24/7 para negocios en Colombia. Precios publicados y auditoría gratis.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Diseño web y WhatsApp con IA — isJuanDev',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@isjuandev',
    creator: '@isjuandev',
    title: 'Páginas web y chatbot de WhatsApp con IA para negocios | isJuanDev',
    description:
      'Webs que hacen que te escriban y asistentes de WhatsApp con IA que responden, cotizan y agendan 24/7 para negocios en Colombia. Precios publicados y auditoría gratis.',
    images: ['/opengraph-image'],
  },
  alternates: {
    canonical: SITE_URL,
  },
  manifest: '/manifest.webmanifest',
  category: 'technology',
}

export const viewport: Viewport = {
  themeColor: '#080A0F',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = getRootJsonLd()

  return (
    <html
      lang="es-CO"
      className={`dark ${display.variable} ${instrumentSans.variable} ${splineSansMono.variable}`}
    >
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <MotionProvider>
          <div>
            {children}
            <Footer />
          </div>
        </MotionProvider>
        <WhatsAppFloat />
        <ChatWidgetNexobite />
        {process.env.VERCEL === '1' && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  )
}
