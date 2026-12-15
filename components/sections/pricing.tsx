'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'motion/react'
import { Check, Minus, ShieldCheck } from 'lucide-react'
import { AnimatedPrice } from '@/components/motion/animated-price'
import { Reveal } from '@/components/motion/reveal'
import { WhatsAppCta } from '@/components/whatsapp-cta'
import { WhatsAppIcon } from '@/components/platform-icons'
import { SITE_CONFIG } from '@/lib/config'
import { cn } from '@/lib/utils'
import {
  ANNUAL_NOTE,
  COMPARISON_ROWS,
  CRECIMIENTO_SAVINGS_COP,
  CUSTOM_AUDIT,
  CUSTOM_SYSTEM,
  GUARANTEE_NOTE,
  PACKAGES,
  SUBSCRIPTION_TIERS,
  WEB_COMPLETA,
  formatCopShort,
  packagePrice,
  type BillingMode,
  type Package,
} from '@/lib/data/pricing'

const MODES: { id: BillingMode; label: string }[] = [
  { id: 'oneTime', label: 'Pago único' },
  { id: 'subscription', label: 'Mensual' },
]

// En móvil, el paquete recomendado va primero
const ORDER: Package['id'][] = ['arranque', 'crecimiento', 'asistente']

export function Pricing() {
  const [mode, setMode] = useState<BillingMode>('oneTime')
  const packages = ORDER.map((id) => PACKAGES.find((p) => p.id === id)!)

  return (
    <section className="section relative" id="precios">
      <div className="container mx-auto">
        <Reveal className="max-w-3xl">
          <h2 className="section-title">Cuánto cuesta</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Elige si pagas tu web de una vez o en cuotas mensuales. En las dos, el asistente lleva una mensualidad pequeña para mantenerlo funcionando.
          </p>
        </Reveal>

        {/* Selector de modalidad */}
        <div className="mt-10">
          <div role="radiogroup" aria-label="Modalidad de pago" className="relative inline-flex rounded-full border border-border bg-card p-1">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={mode === m.id}
                onClick={() => setMode(m.id)}
                className={cn(
                  'relative z-10 min-h-11 rounded-full px-6 text-sm font-semibold transition-colors',
                  mode === m.id ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {mode === m.id && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-primary"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                {m.label}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          {mode === 'oneTime' ? 'La web es tuya desde la entrega.' : 'Empiezas con menos y la web pasa a ser tuya al completar el precio de pago único.'}
        </p>

        {/* Paquetes */}
        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
          {packages.map((pkg, i) => (
            <Reveal key={pkg.id} delay={i * 0.08} className={cn(pkg.highlight && 'order-first lg:order-none')}>
              <PackageCard pkg={pkg} mode={mode} />
            </Reveal>
          ))}
        </div>

        <p className="mt-8 flex items-center gap-2 text-muted-foreground">
          <ShieldCheck className="h-5 w-5 shrink-0 text-secondary" />
          {GUARANTEE_NOTE}
        </p>

        {/* Comparativa */}
        <Reveal className="mt-20">
          <h3 className="font-display text-2xl font-bold">Compara los paquetes</h3>
          <div className="mt-8 overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[40rem] text-left">
              <thead className="bg-card">
                <tr>
                  <th scope="col" className="p-5 font-semibold text-muted-foreground">Qué incluye</th>
                  {PACKAGES.map((p) => (
                    <th key={p.id} scope="col" className={cn('p-5 font-display text-lg font-bold', p.highlight && 'text-primary')}>
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="p-5 font-normal">{row.label}</th>
                    {PACKAGES.map((p) => {
                      const v = row.included[p.id]
                      return (
                        <td key={p.id} className={cn('p-5', p.highlight && 'bg-primary/[0.04]')}>
                          {v === true ? (
                            <Check className="h-5 w-5 text-secondary" strokeWidth={3} aria-label="Incluido" />
                          ) : v === false ? (
                            <Minus className="h-5 w-5 text-muted-foreground/50" aria-label="No incluido" />
                          ) : (
                            <span className="text-sm">{v}</span>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Mensualidades */}
        <Reveal className="mt-20" id="mensualidad">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h3 className="font-display text-2xl font-bold">Qué cubre la mensualidad</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Cada mes reviso tu web y tu asistente, ajusto lo que haga falta y te muestro los resultados. {ANNUAL_NOTE}
              </p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-3">
              {SUBSCRIPTION_TIERS.map((tier) => (
                <li key={tier.id} className="rounded-lg border border-border p-5">
                  <p className="font-display text-lg font-bold">{tier.name}</p>
                  <p className="mt-1 font-display text-2xl font-semibold">
                    {formatCopShort(tier.priceCop)}
                    <span className="text-sm font-medium text-muted-foreground"> /mes</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tier.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Algo más grande */}
        <Reveal className="mt-20" id="sistemas">
          <h3 className="font-display text-2xl font-bold">¿Necesitas algo más grande?</h3>
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {[
              {
                title: WEB_COMPLETA.title,
                price: `${formatCopShort(WEB_COMPLETA.oneTimeCop)} o ${formatCopShort(WEB_COMPLETA.subscription.setupCop)} + ${formatCopShort(WEB_COMPLETA.subscription.monthlyCop)}/mes`,
                description: WEB_COMPLETA.description,
                message: '¡Hola Juan! Me interesa la web completa.',
                href: '/servicios/paginas-web',
              },
              {
                title: CUSTOM_SYSTEM.title,
                price: `Desde ${formatCopShort(CUSTOM_SYSTEM.priceCop)}`,
                description: CUSTOM_SYSTEM.description,
                message: '¡Hola Juan! Quiero evaluar un sistema a medida para mi negocio.',
                href: '/servicios/sistemas-a-medida',
              },
              {
                title: CUSTOM_AUDIT.title,
                price: formatCopShort(CUSTOM_AUDIT.priceCop),
                description: CUSTOM_AUDIT.description,
                message: '¡Hola Juan! Quiero una auditoría de procesos.',
                href: '/servicios/automatizacion-n8n',
              },
            ].map((o) => (
              <li key={o.title} className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
                <div>
                  <h4 className="font-display text-xl font-bold">
                    <Link href={o.href} className="hover:text-primary">{o.title}</Link>
                    <span className="ml-3 text-base font-semibold text-primary">{o.price}</span>
                  </h4>
                  <p className="mt-1.5 max-w-2xl leading-relaxed text-muted-foreground">{o.description}</p>
                </div>
                <a
                  href={SITE_CONFIG.getWhatsAppUrl(o.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full border border-border px-5 font-semibold hover:border-primary hover:text-primary sm:self-center"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Preguntar
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">Precios en pesos colombianos. Si estás fuera de Colombia, te paso el valor en dólares.</p>
        </Reveal>
      </div>
    </section>
  )
}

function PackageCard({ pkg, mode }: { pkg: Package; mode: BillingMode }) {
  const price = packagePrice(pkg, mode)
  const hasSubscription = Boolean(pkg.subscription)
  const monthly = price.monthlyCop
    ? `+ ${formatCopShort(price.monthlyCop)}/mes${price.monthlyLabel ? ` (${price.monthlyLabel})` : ''}`
    : null

  return (
    <div
      className={cn(
        'flex h-full flex-col rounded-xl border bg-card p-7 sm:p-8',
        pkg.highlight ? 'border-primary border-2' : 'border-border'
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-2xl font-bold">{pkg.name}</h3>
        {pkg.highlight && (
          <span className="rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground">Recomendado</span>
        )}
      </div>
      <p className="mt-2 leading-relaxed text-muted-foreground">{pkg.forWho}</p>

      <div className="mt-7">
        <p className="font-display text-[2.6rem] font-semibold leading-none tracking-tight">
          <AnimatedPrice value={formatCopShort(price.setupCop)} />
        </p>
        <p className="mt-2 min-h-6 text-sm font-semibold text-secondary">
          {monthly && <AnimatedPrice value={monthly} />}
        </p>
        {mode === 'subscription' && !hasSubscription && (
          <p className="mt-1 text-xs text-muted-foreground">Mismo precio en las dos modalidades.</p>
        )}
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{price.terms}</p>
        {pkg.id === 'crecimiento' && mode === 'oneTime' && (
          <p className="mt-3 text-sm font-semibold text-foreground">
            Ahorras {formatCopShort(CRECIMIENTO_SAVINGS_COP)} frente a comprarlo por separado
          </p>
        )}
      </div>

      <ul className="mt-7 flex-1 space-y-3 border-t border-border pt-6">
        {pkg.includes.map((item) => (
          <li key={item} className="flex gap-3 leading-snug">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-secondary" strokeWidth={3} />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-sm text-muted-foreground">{pkg.timeframe}</p>
      <WhatsAppCta
        message={pkg.whatsappMessage}
        tone={pkg.highlight ? 'primary' : 'outline'}
        className="mt-4 sm:w-full"
      >
        {pkg.ctaText}
      </WhatsAppCta>
    </div>
  )
}
