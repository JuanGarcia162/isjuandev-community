import { socialImage } from '@/components/social-image'
import { cases } from '@/lib/data/cases'
import { SERVICES, SERVICE_SLUGS } from '@/lib/data/services'
export const dynamic = 'force-static'
export const dynamicParams = false
export const generateStaticParams = () =>
  [...SERVICE_SLUGS, ...cases.map((c) => c.slug), 'precios'].map((slug) => ({ slug }))
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = cases.find((c) => c.slug === slug)
  return socialImage(
    project?.title ?? SERVICES[slug]?.seoTitle ?? 'Precios de páginas web y WhatsApp con IA',
    project ? 'Proyecto' : 'Servicios en Colombia',
  )
}
