import Link from 'next/link'
import { Check, Plus } from 'lucide-react'
import { packages, extras, formatCopShort, pro } from '@/lib/data/pricing'
import { WhatsAppCta } from '@/components/whatsapp-cta'
import { SITE_CONFIG } from '@/lib/config'

export function Pricing({ standalone = false }) {
  const PlanHeading = standalone ? 'h2' : 'h3'
  const Heading = standalone ? 'h1' : 'h2'
  return (
    <section id="precios" className="section container">
      <Heading className="section-title">
        {standalone
          ? 'Precios de páginas web y WhatsApp con IA en Colombia'
          : '¿Cuánto cuesta una web?'}
      </Heading>
      <p className="section-lead">
        Valores en COP. Pagas la mitad al iniciar y el resto al entregar. La web es tuya al completar el pago.
      </p>
      <div className="grid lg:grid-cols-3 gap-4 mt-12">
        {packages.map((p) => (
          <article
            key={p.name}
            data-plan={p.name}
            className={
              'flex flex-col rounded-lg border p-6 xl:p-8 ' +
              (p === pro
                ? 'border-primary/70 bg-card'
                : 'border-border')
            }
          >
            <div className="text-primary text-sm mb-3">
              {p === pro ? 'Recomendado · ' : ''}
              {p.days} días hábiles
            </div>
            <PlanHeading className="font-display text-2xl font-semibold">{p.name}</PlanHeading>
            <p className="text-muted-foreground mt-3 lg:min-h-20">{p.description}</p>
            <p className="text-4xl font-display font-semibold mt-6">{formatCopShort(p.setup)}</p>
            <p className="mb-6 text-primary">
              {p.monthly
                ? '+ ' + formatCopShort(p.monthly) + '/mes por el asistente'
                : 'Sin mensualidad obligatoria'}
            </p>
            <details className="mb-6 border-t border-border">
              <summary className="cursor-pointer flex justify-between py-4">
                Qué incluye <Plus size={20} />
              </summary>
              {p.includes.map((item) => (
                <p key={item} className="flex gap-2 mb-2">
                  <Check size={18} className="text-primary shrink-0 mt-1" />
                  {item}
                </p>
              ))}
            </details>
            <WhatsAppCta
              className="mt-auto"
              tone={p === pro ? 'primary' : 'outline'}
              message={`Hola Juan, me interesa ${p.name}. Mi negocio es `}
            >
              Consultar por WhatsApp
            </WhatsAppCta>
          </article>
        ))}
      </div>
      <p className="mt-6 text-muted-foreground max-w-4xl">
        Todas las webs incluyen diseño personalizado para móvil, WhatsApp, dos rondas de ajustes, dominio .com
        y alojamiento estándar el primer año. Después puedes renovar por tu cuenta o incluir la renovación en
        el mantenimiento.
      </p>
      <div className="grid lg:grid-cols-2 mt-14 gap-8">
        <div>
          <PlanHeading className="section-title text-3xl">Servicios independientes</PlanHeading>
          <p className="mt-4 text-muted-foreground max-w-md">
            El asistente se cobra desde su activación por un mínimo de tres meses. En la cotización detallo el
            límite de IA y los costes externos de WhatsApp. Descuento la auditoría avanzada si contratas el
            proyecto.
          </p>
          {!standalone && (
            <Link className="inline-block mt-5 text-primary underline" href="/precios">
              Comparar todas las opciones
            </Link>
          )}
        </div>
        <div>
          {extras.map(([name, price]) => (
            <a
              className="flex flex-wrap justify-between gap-2 border-b border-border py-4 hover:text-primary"
              key={name}
              href={SITE_CONFIG.getWhatsAppUrl('Hola Juan, quiero consultar por ' + name)}
            >
              {name}
              <strong>{price}</strong>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
