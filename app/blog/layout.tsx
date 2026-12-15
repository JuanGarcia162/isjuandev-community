import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog: vender más con tu web y WhatsApp',
  description: 'Guías claras para dueños de negocio: cuánto cuesta una web, cómo usar un asistente de WhatsApp con IA y por qué tu web no te trae mensajes.',
  openGraph: {
    type: 'website',
    title: 'Blog: vender más con tu web y WhatsApp | isJuanDev',
    description: 'Guías claras para dueños de negocio: cuánto cuesta una web, cómo usar un asistente de WhatsApp con IA y por qué tu web no te trae mensajes.',
    url: '/blog',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Blog de isJuanDev',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog: vender más con tu web y WhatsApp | isJuanDev',
    description: 'Guías claras para dueños de negocio: cuánto cuesta una web, cómo usar un asistente de WhatsApp con IA y por qué tu web no te trae mensajes.',
    images: ['/opengraph-image'],
  },
  alternates: {
    canonical: '/blog',
  },
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children
}
