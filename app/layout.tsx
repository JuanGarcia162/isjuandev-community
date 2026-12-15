import React from "react"
import type { Metadata, Viewport } from 'next'
import { Instrument_Sans, Spline_Sans_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Footer } from '@/components/footer'
import { WhatsAppFloat } from '@/components/whatsapp-float'
import { ChatWidgetNexobite } from '@/components/chat-widget-nexobite'
import { MotionProvider } from '@/components/motion/motion-provider'
import { getRootJsonLd, SITE_URL } from '@/lib/schema'

import './globals.css'

// Una sola familia para titulares y texto: sobria y legible. Ver design.md
const instrumentSans = Instrument_Sans({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-sans-base',
})

const splineSansMono = Spline_Sans_Mono({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Páginas web y chatbot de WhatsApp con IA para negocios | IsJuanDev',
    template: '%s | IsJuanDev',
  },
  description: 'Webs que hacen que te escriban y asistentes de WhatsApp con IA que responden, cotizan y agendan 24/7 para negocios en Colombia. Precios publicados y auditoría gratis.',
  authors: [{ name: 'Juan Diego García Castaño (IsJuanDev)', url: SITE_URL }],
  creator: 'IsJuanDev',
  publisher: 'IsJuanDev',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/icon.ico',
    apple: '/icon.ico',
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
    siteName: 'IsJuanDev',
    locale: 'es_CO',
    url: SITE_URL,
    title: 'Páginas web y chatbot de WhatsApp con IA para negocios | IsJuanDev',
    description: 'Webs que hacen que te escriban y asistentes de WhatsApp con IA que responden, cotizan y agendan 24/7 para negocios en Colombia. Precios publicados y auditoría gratis.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Son las 9:41 p. m. y un cliente te está escribiendo — IsJuanDev',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@isjuandev',
    creator: '@isjuandev',
    title: 'Páginas web y chatbot de WhatsApp con IA para negocios | IsJuanDev',
    description: 'Webs que hacen que te escriban y asistentes de WhatsApp con IA que responden, cotizan y agendan 24/7 para negocios en Colombia. Precios publicados y auditoría gratis.',
    images: ['/opengraph-image'],
  },
  alternates: {
    canonical: SITE_URL,
  },
  manifest: '/manifest.webmanifest',
  category: 'technology',
}

export const viewport: Viewport = {
  themeColor: '#0B1220',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = getRootJsonLd()

  return (
    <html lang="es-CO" className={`${instrumentSans.variable} ${splineSansMono.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Google Analytics 4 (Opcional: descomentar y configurar NEXT_PUBLIC_GA_ID en .env.local)
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
          </>
        )}
        */}
        <MotionProvider>
          <div>
            {children}
            <Footer />
          </div>
        </MotionProvider>
        <WhatsAppFloat />
        <ChatWidgetNexobite />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
