import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Proyectos: webs, chatbots y sistemas publicados',
  description: 'Proyectos reales de isJuanDev: asistentes de WhatsApp con IA, tiendas en línea, plataformas con pagos y sistemas a medida.',
  openGraph: {
    type: 'website',
    title: 'Proyectos: webs, chatbots y sistemas publicados | isJuanDev',
    description: 'Proyectos reales de isJuanDev: asistentes de WhatsApp con IA, tiendas en línea, plataformas con pagos y sistemas a medida.',
    url: '/projects',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Proyectos de isJuanDev',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Proyectos: webs, chatbots y sistemas publicados | isJuanDev',
    description: 'Proyectos reales de isJuanDev: asistentes de WhatsApp con IA, tiendas en línea, plataformas con pagos y sistemas a medida.',
    images: ['/opengraph-image'],
  },
  alternates: {
    canonical: '/projects',
  },
}

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children
}