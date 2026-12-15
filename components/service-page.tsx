import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, ChevronRight } from 'lucide-react'
import { Navigation } from '@/components/navigation'
import { Reveal } from '@/components/motion/reveal'
import { WhatsAppCta, AUDIT_MESSAGE } from '@/components/whatsapp-cta'
import { SERVICES, type ServicePageData } from '@/lib/data/services'
import { SITE_URL } from '@/lib/schema'

export function serviceMetadata(slug: string): Metadata {
  const s = SERVICES[slug]
  const url = `${SITE_URL}/servicios/${s.slug}`
  return {
    title: s.seoTitle,
    description: s.seoDescription,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'es_CO', siteName: 'isJuanDev', title: s.seoTitle, description: s.seoDescription, url, images: ['/social/' + s.slug] },
    twitter: { card: 'summary_large_image', title: s.seoTitle, description: s.seoDescription, images: ['/social/' + s.slug] },
  }
}

function jsonLd(s: ServicePageData) {
  const url = `${SITE_URL}/servicios/${s.slug}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Servicios', item: `${SITE_URL}/#solucion` },
          { '@type': 'ListItem', position: 3, name: s.eyebrow, item: url },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: s.eyebrow,
        description: s.seoDescription,
        url,
        areaServed: { '@type': 'Country', name: 'Colombia' },
        provider: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: s.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  }
}

export function ServicePage({ slug }: { slug: string }) {
  const s = SERVICES[slug]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(s)) }} />
      <Navigation />

      <main id="contenido" tabIndex={-1}>
        <section className="pb-16 pt-10 md:pb-24 md:pt-16">
          <div className="container mx-auto max-w-5xl">
            <nav aria-label="Migas de pan" className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-primary">Inicio</Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link href="/#solucion" className="hover:text-primary">Servicios</Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-foreground">{s.eyebrow}</span>
            </nav>

            <h1 className="mt-10 max-w-4xl text-balance font-display text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.025em] sm:text-6xl">
              {s.h1}
            </h1>
            <Reveal delay={0.4}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">{s.intro}</p>
              <div className="mt-9 flex flex-col gap-6 sm:flex-row sm:items-center">
                <WhatsAppCta message={s.whatsappMessage}>{s.ctaText}</WhatsAppCta>
                <div>
                  <p className="font-display text-2xl font-semibold">{s.priceLabel}</p>
                  <p className="max-w-sm text-sm text-muted-foreground">{s.priceNote}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section bg-card">
          <div className="container mx-auto max-w-5xl">
            <div className="grid gap-5 md:grid-cols-3">
              {s.benefits.map((b, i) => (
                <Reveal key={b.title} delay={i * 0.1} className="border-t-2 border-primary pt-5">
                  <h2 className="font-display text-xl font-bold">{b.title}</h2>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{b.text}</p>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-16 grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
              <h2 className="section-title">Qué incluye</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {s.includes.map((item) => (
                  <li key={item} className="flex gap-3 leading-snug">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-secondary" strokeWidth={3} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="section">
          <div className="container mx-auto max-w-5xl">
            <Reveal>
              <h2 className="section-title">Preguntas frecuentes</h2>
            </Reveal>
            <dl className="mt-8 divide-y divide-border border-y border-border">
              {s.faqs.map((f) => (
                <Reveal key={f.question} className="py-6">
                  <dt className="font-display text-lg font-bold">{f.question}</dt>
                  <dd className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">{f.answer}</dd>
                </Reveal>
              ))}
            </dl>

            <Reveal className="mt-16 rounded-xl bg-primary p-8 text-primary-foreground sm:p-12">
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">¿No sabes si te conviene?</h2>
              <p className="mt-3 max-w-xl text-lg text-primary-foreground/80">
                Pide la auditoría gratis: te grabo un video de 90 segundos con lo que yo cambiaría en tu web o tus redes.
              </p>
              <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
                <WhatsAppCta message={AUDIT_MESSAGE} tone="ink">Pedir mi auditoría gratis</WhatsAppCta>
                <Link href="/#precios" className="font-semibold underline underline-offset-4">Ver todos los precios</Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  )
}
