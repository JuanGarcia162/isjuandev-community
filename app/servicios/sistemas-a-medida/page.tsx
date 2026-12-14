import type { Metadata } from 'next'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Button } from '@/components/ui/button'
import { SITE_CONFIG } from '@/lib/config'
import { CUSTOM_SYSTEM } from '@/lib/data/pricing'
import { WhatsAppIcon } from '@/components/platform-icons'
import { ArrowLeft, CheckCircle2, Layers, AlertCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Sistemas a Medida & CRM | IsJuanDev (Borrador)',
  description: 'Desarrollo de software empresarial, portales privados, arquitecturas escalables y conexión de bases de datos para operaciones complejas.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function SistemasAMedidaPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/25">
      <Navigation />

      <main className="container mx-auto px-6 lg:px-8 py-16 max-w-4xl">
        <Link 
          href="/" 
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver al inicio
        </Link>

        {/* Banner de Borrador */}
        <div className="p-4 rounded-xl border border-border bg-card/60 text-xs text-muted-foreground mb-10 flex items-center gap-2.5">
          <AlertCircle className="h-4 w-4 text-primary shrink-0" />
          <span>[BORRADOR / DRAFT] — Página de servicio dedicada basada únicamente en el catálogo actual de la home. No indexada en sitemap ni buscadores.</span>
        </div>

        <div className="space-y-4 mb-12">
          <span className="text-[0.95rem] font-semibold text-primary">
            Ingeniería de Software
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-[-0.03em] leading-[1.05] text-foreground">
            Sistemas a Medida &amp; CRM
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            ¿Necesitas conectar pasarelas de pago locales, bases de datos o tu CRM? Desarrollo de software robusto, portales privados y flujos para operaciones de alto volumen.
          </p>
        </div>

        <div className="rounded-[20px] bg-card p-6 sm:p-8 mb-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-block text-sm px-3 py-1 rounded-full bg-secondary text-secondary-foreground font-semibold">
                DESARROLLO DEDICADO
              </span>
              <h2 className="text-2xl font-display font-bold text-foreground mt-2">
                {CUSTOM_SYSTEM.title}
              </h2>
            </div>
            <div className="text-right">
              <div className="text-2xl font-display font-bold text-foreground">{CUSTOM_SYSTEM.priceDisplay}</div>
              <div className="text-xs text-muted-foreground">Presupuesto cerrado según alcance</div>
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {CUSTOM_SYSTEM.description}
          </p>

          <div className="space-y-3 pt-4 border-t border-border/60">
            <p className="text-sm font-semibold text-foreground">Capacidades técnicas incluidas:</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                'Arquitectura con Next.js, Node.js / .NET Core y PostgreSQL / Supabase',
                'Autenticación segura de usuarios y roles de administración',
                'Conexión con pasarelas de pago colombianas e internacionales (Wompi, PSE, Stripe)',
                'Modelado de bases de datos relacionales optimizadas para alta concurrencia',
                'Despliegue en infraestructura cloud (Vercel, Docker, AWS)',
                '100% código propio sin licencias mensuales forzadas'
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-foreground/90">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Button size="lg" asChild className="h-auto min-h-12 gap-2 rounded-full px-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
              <a href={SITE_CONFIG.getWhatsAppUrl('¡Hola Juan! Tengo un requerimiento de sistema a medida o CRM que me gustaría evaluar.')} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-4 w-4" />
                <span>Cotizar Proyecto a Medida</span>
              </a>
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
