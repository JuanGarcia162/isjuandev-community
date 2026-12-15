import type { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Hero } from '@/components/sections/hero'
import { ProblemScroll } from '@/components/sections/problem-scroll'
import { Solution } from '@/components/sections/solution'
import { Audit } from '@/components/sections/audit'
import { Pricing } from '@/components/sections/pricing'
import { Process } from '@/components/sections/process'
import { AboutTeaser } from '@/components/sections/about-teaser'
import { Faq } from '@/components/sections/faq'
import { FinalCta } from '@/components/sections/final-cta'
import { Reveal } from '@/components/motion/reveal'
import { testimonials, canRenderTestimonials } from '@/lib/data/testimonials'
import { Calculator } from '@/components/sections/calculator'
import { essential, formatCopShort } from '@/lib/data/pricing'

const TITLE = 'Diseño de páginas web y WhatsApp con IA en Colombia'
const DESCRIPTION = `Diseño páginas web para negocios en Colombia desde ${formatCopShort(essential.setup)} COP. Automatiza tu WhatsApp, responde consultas y agenda citas. Solicita una auditoría gratis.`

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | isJuanDev` },
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    siteName: 'isJuanDev',
    locale: 'es_CO',
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.isjuandev.com',
    images: [
      { url: '/opengraph-image', width: 1200, height: 630, alt: 'Diseño web y WhatsApp con IA — isJuanDev' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@isjuandev',
    creator: '@isjuandev',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/opengraph-image'],
  },
  alternates: {
    canonical: 'https://www.isjuandev.com',
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Solution />
        <ProblemScroll />
        <Calculator />
        <Pricing />
        <Process />
        <AboutTeaser />

        {canRenderTestimonials && (
          <section className="section" id="testimonios">
            <div className="container mx-auto">
              <Reveal>
                <h2 className="section-title max-w-3xl">Lo que cuentan los negocios que ya lo usan.</h2>
              </Reveal>
              <div className="mt-10 grid gap-6 lg:grid-cols-3">
                {testimonials.map((t, i) => (
                  <Reveal key={t.name} delay={i * 0.1}>
                    <figure className="flex h-full flex-col justify-between rounded-xl border border-border bg-card p-7">
                      <blockquote className="text-lg leading-relaxed">&ldquo;{t.text}&rdquo;</blockquote>
                      <figcaption className="mt-6">
                        <p className="inline-block rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground">
                          {t.result}
                        </p>
                        <p className="mt-4 font-display font-bold">{t.name}</p>
                        <p className="text-sm text-muted-foreground">{t.business}</p>
                      </figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        <Audit />
        <Faq />
        <FinalCta />
      </main>
    </div>
  )
}
