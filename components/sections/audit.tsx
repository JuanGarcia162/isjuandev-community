import { Reveal } from '@/components/motion/reveal'
import { WhatsAppCta, AUDIT_MESSAGE } from '@/components/whatsapp-cta'

const STEPS = [
  'Me mandas por WhatsApp el enlace de tu web o de tu Instagram.',
  'Lo reviso desde un celular, como lo ve un cliente que te encuentra por primera vez.',
  'En menos de 24 horas te llega un video de 90 segundos con lo que yo cambiaría primero.',
]

export function Audit() {
  return (
    <section className="section border-y border-border" id="auditoria">
      <div className="container mx-auto">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="section-title">¿Quieres que revise tu web?</h2>
            <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
              Intento hacer un pedido o reservar una cita desde el celular. Te muestro en qué paso me quedé
              con dudas y cómo lo cambiaría.
            </p>
          </Reveal>

          <div>
            <ol className="space-y-5">
              {STEPS.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background font-display text-lg font-semibold text-primary">
                    {i + 1}
                  </span>
                  <span className="pt-1.5 text-lg leading-snug">{step}</span>
                </li>
              ))}
            </ol>
            <Reveal delay={0.5} className="mt-9 flex flex-col gap-3">
              <WhatsAppCta message={AUDIT_MESSAGE}>Quiero mi auditoría gratis</WhatsAppCta>
              <p className="text-sm text-muted-foreground">
                Es gratis y no te compromete a nada. Sin llamadas de venta.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
