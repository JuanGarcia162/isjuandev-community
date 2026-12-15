import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cotiza tu página web o asistente de WhatsApp',
  description: 'Cuéntame de tu negocio y te digo qué te conviene y cuánto cuesta: página web, asistente de WhatsApp con IA o automatización. Respuesta en menos de 2 horas.',
  openGraph: {
    type: 'website',
    title: 'Cotiza tu página web o asistente de WhatsApp | IsJuanDev',
    description: 'Cuéntame de tu negocio y te digo qué te conviene y cuánto cuesta: página web, asistente de WhatsApp con IA o automatización. Respuesta en menos de 2 horas.',
    url: '/contact',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Contacto IsJuanDev',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cotiza tu página web o asistente de WhatsApp | IsJuanDev',
    description: 'Cuéntame de tu negocio y te digo qué te conviene y cuánto cuesta: página web, asistente de WhatsApp con IA o automatización. Respuesta en menos de 2 horas.',
    images: ['/opengraph-image'],
  },
  alternates: {
    canonical: '/contact',
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}