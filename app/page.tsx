import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { WhatsAppIcon } from '@/components/platform-icons'
import { Navigation } from '@/components/navigation'
import { Button } from '@/components/ui/button'
import { businessSolutions, faqs } from '@/lib/data/content'
import { RATE_NOTE, SUBSCRIPTION_TIERS, ANNUAL_NOTE, ENTRY_SETUP_COP, formatCop } from '@/lib/data/pricing'
import { testimonials, canRenderTestimonials } from '@/lib/data/testimonials'
import { PricingPlans } from '@/components/pricing-plans'
import { MonthlyPlans } from '@/components/monthly-plans'
import { HeroChatMockup } from '@/components/hero-chat-mockup'
import { SITE_CONFIG } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Páginas Web y Asistente de WhatsApp con IA | IsJuanDev',
  description: 'Diseño páginas web de alta conversión y configuro tu asistente de WhatsApp con IA. Automatización con IA para captar clientes y escalar tu negocio.',
  openGraph: {
    type: 'website',
    siteName: 'IsJuanDev',
    locale: 'es_CO',
    title: 'Páginas Web y Asistente de WhatsApp con IA | IsJuanDev',
    description: 'Diseño páginas web de alta conversión y configuro tu asistente de WhatsApp con IA. Automatización con IA para captar clientes y escalar tu negocio.',
    url: 'https://www.isjuandev.com',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'IsJuanDev — Webs de Alta Conversión y Automatizaciones IA',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@isjuandev',
    creator: '@isjuandev',
    title: 'Páginas Web y Asistente de WhatsApp con IA | IsJuanDev',
    description: 'Diseño páginas web de alta conversión y configuro tu asistente de WhatsApp con IA. Automatización con IA para captar clientes y escalar tu negocio.',
    images: ['/opengraph-image'],
  },
  alternates: {
    canonical: 'https://www.isjuandev.com',
  },
}

const AUDIT_MESSAGE = '¡Hola Juan! Quiero la auditoría gratuita de 90 segundos para mi negocio. Este es mi enlace: '

const auditSteps = [
  'Me mandas por WhatsApp el enlace de tu web o de tu Instagram.',
  'Lo reviso desde un celular, tal como lo ve un cliente que te encuentra por primera vez.',
  'En menos de 24 horas te llega un video de 90 segundos con lo que yo cambiaría primero.',
]

const workSteps = [
  {
    when: 'Día 1',
    title: 'Reviso tu caso',
    description: 'Veo cómo te encuentran hoy tus clientes y cómo les respondes. Te propongo qué automatizar antes de construir nada.',
  },
  {
    when: 'Días 2 a 5',
    title: 'Lo construyo',
    description: 'Armo tu web o tu asistente y lo conecto con lo que ya usas. Tú sigues atendiendo tu negocio mientras tanto.',
  },
  {
    when: 'Días 6 y 7',
    title: 'Lo probamos juntos y te lo entrego',
    description: 'Hacemos pruebas reales, ajusto las respuestas y te entrego todo funcionando, con videos cortos para tu equipo.',
  },
]

const commitments = [
  {
    title: 'Hablas directo conmigo',
    description: 'Sin intermediarios ni gerentes de cuenta: trabajas con quien diseña y programa tu solución.',
  },
  {
    title: 'Plazo y precio cerrados',
    description: 'Cada plan tiene un plazo de 2 a 7 días y un precio publicado. Sin sorpresas al final.',
  },
  {
    title: 'Todo queda a tu nombre',
    description: 'Compras tu web o la tomas en suscripción con opción de compra. El dominio, el código y los flujos son tuyos.',
  },
]

const BIGGER_OPTIONS = [
  {
    title: 'Tu Nueva Web para Vender',
    description: 'Una web completa con varias secciones, textos de venta y tu dominio .com, para cuando una sola página se queda corta.',
    message: '¡Hola Juan! Me interesa Tu Nueva Web para Vender.',
  },
  {
    title: 'Plan Pro mensual',
    description: 'Un flujo o mejora nueva cada mes, campañas para reactivar clientes por WhatsApp y una revisión de resultados contigo.',
    message: '¡Hola Juan! Quiero saber más sobre el plan mensual Pro.',
  },
  {
    title: 'Sistemas a medida y CRM',
    description: 'Pagos con Wompi, PSE o Stripe, CRM, portales privados y automatización con n8n. Empieza con una auditoría de tus procesos.',
    message: '¡Hola Juan! Quiero evaluar un sistema a medida para mi negocio.',
  },
]

function WhatsAppCta({
  message,
  children,
  tone = 'primary',
  className,
}: {
  message: string
  children: ReactNode
  tone?: 'primary' | 'ink' | 'mango'
  className?: string
}) {
  const tones = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
    ink: 'bg-foreground text-background hover:bg-foreground/90',
    mango: 'bg-secondary text-secondary-foreground hover:bg-secondary/90',
  }
  return (
    <Button
      size="lg"
      asChild
      className={`h-auto min-h-[52px] w-full sm:w-auto gap-2.5 rounded-full px-7 py-3.5 text-base font-semibold whitespace-normal text-center ${tones[tone]} ${className ?? ''}`}
    >
      <a href={SITE_CONFIG.getWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span>{children}</span>
      </a>
    </Button>
  )
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* 1. Hero: la escena de las 9:41 p. m. */}
      <section className="pt-12 pb-16 sm:pt-20 md:pt-24 md:pb-24" id="top">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
            <div>
              <h1 className="font-display font-extrabold tracking-[-0.035em] text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.6rem] [font-variation-settings:'wdth'_88] text-balance">
                Son las 9:41 p.&nbsp;m. y un cliente te está escribiendo.
              </h1>
              <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-muted-foreground">
                ¿Quién le responde? Hago la web que hace que te escriban y el asistente de WhatsApp que contesta, cotiza y agenda aunque tu negocio esté cerrado.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                <WhatsAppCta message={AUDIT_MESSAGE}>Pedir mi auditoría gratis</WhatsAppCta>
                <Link
                  href="#servicios"
                  className="inline-flex min-h-11 items-center justify-center font-semibold text-foreground underline decoration-secondary decoration-[3px] underline-offset-[6px] hover:decoration-primary"
                >
                  Ver planes y precios
                </Link>
              </div>

              <p className="mt-7 max-w-lg text-[0.95rem] leading-relaxed text-muted-foreground">
                Entrega en 2 a 7 días, desde {formatCop(ENTRY_SETUP_COP)}. Hablas directo conmigo, no con un call center.
              </p>
            </div>

            <HeroChatMockup />
          </div>
        </div>
      </section>

      {/* 2. Auditoría gratis (gancho principal) */}
      <section className="section bg-secondary text-secondary-foreground" id="auditoria">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16">
            <div>
              <p className="font-semibold">Auditoría gratis, en 90 segundos</p>
              <h2 className="section-title mt-3">Te digo gratis por qué no te están escribiendo.</h2>
              <p className="max-w-lg text-lg leading-relaxed text-secondary-foreground/80">
                Casi siempre es algo concreto: la web tarda en abrir en el celular, el botón de WhatsApp no se ve o no queda claro cuánto cuesta. Te lo muestro en un video corto, con tu propio sitio.
              </p>
            </div>

            <div>
              <ol className="space-y-5">
                {auditSteps.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground font-display text-lg font-extrabold text-secondary">
                      {i + 1}
                    </span>
                    <span className="pt-1.5 text-lg leading-snug">{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-9 flex flex-col gap-3">
                <WhatsAppCta message={AUDIT_MESSAGE} tone="ink">
                  Pedir mi auditoría por WhatsApp
                </WhatsAppCta>
                <p className="text-sm text-secondary-foreground/75">
                  Es gratis y no te compromete a nada. Sin llamadas de venta.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Planes y precios */}
      <section className="section" id="servicios">
        <div className="container mx-auto">
          <h2 className="section-title max-w-3xl">Precios publicados. Sin cotizaciones eternas.</h2>
          <p className="section-lead">
            Pagas una instalación para arrancar y una mensualidad pequeña con la que mantengo todo funcionando y mejorando.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">{RATE_NOTE}</p>

          <PricingPlans solutions={businessSolutions} />
        </div>
      </section>

      {/* 4. Mensualidad */}
      <section className="section bg-card" id="mensualidad">
        <div className="container mx-auto">
          <h2 className="section-title max-w-3xl">Tu mensualidad mantiene todo funcionando.</h2>
          <p className="section-lead">
            Cada mes reviso tu web y tu asistente, ajusto lo que haga falta y te muestro los resultados. {ANNUAL_NOTE}
          </p>

          <MonthlyPlans tiers={SUBSCRIPTION_TIERS.filter((tier) => tier.id !== 'pro')} />
        </div>
      </section>

      {/* 5. Proceso (secuencia real de días) */}
      <section className="section" id="proceso">
        <div className="container mx-auto">
          <h2 className="section-title max-w-3xl">De la primera conversación a funcionando en una semana.</h2>

          <ol className="mt-10 sm:mt-14 grid gap-10 lg:grid-cols-3 lg:gap-12">
            {workSteps.map((step) => (
              <li key={step.when} className="border-t-[3px] border-foreground pt-6">
                <p className="font-display text-3xl font-extrabold tracking-tight text-primary">{step.when}</p>
                <h3 className="mt-3 font-display text-xl font-bold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Sobre mí: confianza personal */}
      <section className="section bg-card" id="sobre-mi">
        <div className="container mx-auto">
          <div className="grid gap-10 md:grid-cols-[minmax(0,320px)_1fr] md:gap-16 items-start">
            <Image
              src="/juan.jpg"
              alt="Juan Diego García, fundador de IsJuanDev"
              width={640}
              height={760}
              className="w-full max-w-[280px] md:max-w-none aspect-[4/5] rounded-[28px] object-cover object-top"
            />
            <div>
              <h2 className="section-title">Soy Juan Diego. Tu proyecto lo hago yo.</h2>
              <p className="section-lead">
                Soy desarrollador en Colombia y trabajo con negocios pequeños que quieren vender más sin vivir pegados al celular. No vendo plantillas: reviso tu caso, te digo qué te conviene y lo construyo contigo.
              </p>
              <ul className="mt-9 grid gap-6 sm:grid-cols-3">
                {commitments.map((item) => (
                  <li key={item.title}>
                    <Check className="h-6 w-6 text-primary" strokeWidth={3} />
                    <h3 className="mt-3 font-display text-lg font-bold">{item.title}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">{item.description}</p>
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="mt-9 inline-flex min-h-11 items-center font-semibold underline decoration-secondary decoration-[3px] underline-offset-[6px] hover:decoration-primary"
              >
                Conocer mi trayectoria
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Testimonios (solo si hay testimonios reales) */}
      {canRenderTestimonials && (
        <section className="section" id="testimonios">
          <div className="container mx-auto">
            <h2 className="section-title max-w-3xl">Lo que cuentan los negocios que ya lo usan.</h2>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {testimonials.map((t) => (
                <figure key={t.name} className="flex flex-col justify-between rounded-[20px] bg-card p-7">
                  <blockquote className="text-lg leading-relaxed">&ldquo;{t.text}&rdquo;</blockquote>
                  <figcaption className="mt-6">
                    <p className="inline-block rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
                      {t.result}
                    </p>
                    <p className="mt-4 font-display font-bold">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.business}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Proyectos más grandes */}
      <section className="section" id="sistemas">
        <div className="container mx-auto">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 className="section-title">¿Tu negocio ya necesita algo más grande?</h2>
              <p className="section-lead">
                Escríbeme y en una conversación te digo qué te conviene y cuánto cuesta.
              </p>
            </div>
            <ul className="divide-y divide-border border-y border-border">
              {BIGGER_OPTIONS.map((option) => (
                <li key={option.title} className="flex flex-col gap-3 py-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                  <div>
                    <h3 className="font-display text-xl font-bold">{option.title}</h3>
                    <p className="mt-1.5 max-w-lg leading-relaxed text-muted-foreground">{option.description}</p>
                  </div>
                  <a
                    href={SITE_CONFIG.getWhatsAppUrl(option.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full border border-foreground/20 px-5 font-semibold hover:border-primary hover:text-primary"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Preguntar
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9. Preguntas frecuentes */}
      <section className="section bg-card" id="faq">
        <div className="container mx-auto">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 className="section-title">Lo que me preguntan antes de empezar.</h2>
              <p className="section-lead">¿No ves tu duda? Escríbeme y te respondo yo.</p>
            </div>
            <div className="divide-y divide-border border-y border-border">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-1">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left [&::-webkit-details-marker]:hidden">
                    <h3 className="font-display text-lg font-bold leading-snug group-hover:text-primary">{faq.question}</h3>
                    <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <p className="max-w-2xl pb-5 leading-relaxed text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Cierre */}
      <section className="section bg-primary text-primary-foreground" id="contacto">
        <div className="container mx-auto">
          <div className="max-w-3xl">
            <h2 className="section-title text-[clamp(2.4rem,6vw,4.4rem)]">
              Tu próximo cliente puede escribirte esta noche.
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-primary-foreground/85">
              Empieza por la auditoría gratis: te grabo un video de 90 segundos con lo que ajustaría en tu web o tus redes. Lo recibes en menos de 24 horas.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <WhatsAppCta message={AUDIT_MESSAGE} tone="mango">
                Pedir mi auditoría gratis
              </WhatsAppCta>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center font-semibold underline decoration-primary-foreground/40 decoration-2 underline-offset-[6px] hover:decoration-secondary"
              >
                Prefiero llenar un formulario
              </Link>
            </div>
            <p className="mt-10 text-primary-foreground/80">
              Normalmente respondo en menos de 2 horas. También puedes escribirme a{' '}
              <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-primary-foreground underline underline-offset-4">
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
