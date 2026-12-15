import { Pricing } from '@/components/sections/pricing'
import { Navigation } from '@/components/navigation'
import { Faq } from '@/components/sections/faq'
export const metadata = {
  title: 'Precios de páginas web y asistentes de WhatsApp en Colombia',
  description:
    'Compara diseño web, automatización y asistentes en COP. Revisa qué incluye cada opción y cuánto pagas al mes.',
  openGraph: {
    title: 'Precios de diseño web y WhatsApp con IA',
    url: '/precios',
    images: ['/social/precios'],
  },
  twitter: { card: 'summary_large_image' as const, images: ['/social/precios'] },
  alternates: { canonical: '/precios' },
}
export default function Prices() {
  return (
    <>
      <Navigation />
      <main id="contenido" tabIndex={-1}>
        <Pricing standalone />
        <Faq />
      </main>
    </>
  )
}
