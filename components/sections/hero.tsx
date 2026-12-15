import Link from 'next/link'
import { HeroChatMockup } from '@/components/hero-chat-mockup'
import { WhatsAppCta, AUDIT_MESSAGE } from '@/components/whatsapp-cta'
import { ENTRY_SETUP_COP, formatCopShort } from '@/lib/data/pricing'

export function Hero() {
  return (
    <section className="pb-16 pt-12 sm:pt-20 md:pb-24 md:pt-24" id="top">
      <div className="container mx-auto">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <h1 className="text-balance font-display text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.025em] sm:text-6xl lg:text-[4.6rem]">
              Son las 9:41 p.&nbsp;m. y un cliente te está escribiendo.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              ¿Quién le responde? Hago la web que hace que te escriban y el asistente de WhatsApp que contesta, cotiza y agenda aunque tu negocio esté cerrado.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <WhatsAppCta message={AUDIT_MESSAGE}>Pedir mi auditoría gratis</WhatsAppCta>
              <Link
                href="#precios"
                className="inline-flex min-h-11 items-center justify-center font-semibold underline decoration-border decoration-2 underline-offset-[0.375rem] hover:decoration-primary"
              >
                Ver precios
              </Link>
            </div>

            <p className="mt-7 max-w-lg text-[0.95rem] leading-relaxed text-muted-foreground">
              Para salones, consultorios, restaurantes y tiendas en Colombia. Listo en 2 a 7 días, desde {formatCopShort(ENTRY_SETUP_COP)} COP, y hablas directo conmigo.
            </p>
          </div>

          <HeroChatMockup />
        </div>
      </div>
    </section>
  )
}
