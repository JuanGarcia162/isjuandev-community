import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sobre mí: Juan Diego García, desarrollador web',
  description: 'Soy Juan Diego García (isJuanDev), desarrollador en Colombia con más de 8 años de experiencia. Hago webs y asistentes de WhatsApp para negocios pequeños.',
  openGraph: {
    type: 'profile',
    title: 'Sobre mí: Juan Diego García, desarrollador web | isJuanDev',
    description: 'Soy Juan Diego García (isJuanDev), desarrollador en Colombia con más de 8 años de experiencia. Hago webs y asistentes de WhatsApp para negocios pequeños.',
    url: '/about',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Sobre Juan Diego (isJuanDev)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sobre mí: Juan Diego García, desarrollador web | isJuanDev',
    description: 'Soy Juan Diego García (isJuanDev), desarrollador en Colombia con más de 8 años de experiencia. Hago webs y asistentes de WhatsApp para negocios pequeños.',
    images: ['/opengraph-image'],
  },
  alternates: {
    canonical: '/about',
  },
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}
