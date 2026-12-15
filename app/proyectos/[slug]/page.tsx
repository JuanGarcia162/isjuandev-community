import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Navigation } from '@/components/navigation'
import { cases } from '@/lib/data/cases'
import { SERVICES } from '@/lib/data/services'
import { WhatsAppCta } from '@/components/whatsapp-cta'
import { SITE_URL } from '@/lib/schema'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = () => cases.map(({ slug }) => ({ slug }))
async function getCase({ params }: Props) {
  const { slug } = await params
  return cases.find((c) => c.slug === slug) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const c = await getCase(props)
  const url = '/proyectos/' + c.slug
  const share = { title: c.title, description: c.solution, images: ['/social/' + c.slug] }
  return {
    title: c.title,
    description: c.solution,
    alternates: { canonical: url },
    openGraph: { ...share, url },
    twitter: { ...share, card: 'summary_large_image' as const },
  }
}
export default async function CasePage(props: Props) {
  const c = await getCase(props)
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: ['Inicio', 'Proyectos', c.title].map((name, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: SITE_URL + ['/', '/projects', '/proyectos/' + c.slug][i],
    })),
  }
  return (
    <>
      <Navigation />
      <main id="contenido" tabIndex={-1} className="section container">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
        <Link className="text-primary" href="/projects">
          Todos los proyectos
        </Link>
        <h1 className="section-title mt-6">{c.title}</h1>
        <p className="section-lead">{c.problem}</p>
        <Image
          className="my-10 rounded-2xl w-full"
          alt={c.title}
          src={c.image}
          width={1440}
          height={900}
          sizes="(min-width:1320px) 1264px,95vw"
          priority
        />
        <h2 className="text-3xl font-display">Cómo lo resolví</h2>
        <p className="section-lead">{c.solution}</p>
        <ol className="grid md:grid-cols-3 gap-5 my-10">
          {c.steps.map((step, i) => (
            <li key={step} className="border-t border-border pt-5">
              {i + 1}. {step}
            </li>
          ))}
        </ol>
        <div className="flex items-center flex-wrap gap-7">
          <WhatsAppCta message={'Hola Juan, me interesa algo parecido a ' + c.title}>
            Consultar un proyecto similar
          </WhatsAppCta>
          <Link className="underline" href={'/servicios/' + c.service}>
            {SERVICES[c.service].eyebrow}
          </Link>
          <a className="underline" href={c.demo === '#' ? c.code : c.demo}>
            {c.demo === '#' ? 'Ver código' : 'Abrir proyecto'}
          </a>
        </div>
      </main>
    </>
  )
}
