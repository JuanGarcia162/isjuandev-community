import { Reveal } from '@/components/motion/reveal'
import { WhatsAppCta, AUDIT_MESSAGE } from '@/components/whatsapp-cta'

const STEPS = [
  'Me mandas por WhatsApp el enlace de tu web o de tu Instagram.',
  'Lo reviso desde un celular, como lo ve un cliente que te encuentra por primera vez.',
  'En menos de 24 horas te llega un video de 90 segundos con lo que yo cambiaría primero.',
]

export function Audit() {
  return (
    <section className="section bg-primary text-primary-foreground" id="auditoria">
      <div className="container mx-auto">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="section-title">Te digo gratis por qué no te están escribiendo.</h2>
            <p className="max-w-lg text-lg leading-relaxed text-primary-foreground/80">
              Casi siempre es algo concreto: la web tarda en abrir en el celular, el botón de WhatsApp no se ve o no queda claro cuánto cuesta. Te lo muestro en un video corto, con tu propio sitio.
            </p>
          </Reveal>

          <div>
            <ol className="space-y-5">
              {STEPS.map((step, i) => (
                <Reveal key={step} delay={0.1 + i * 0.12}>
                  <li className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background font-display text-lg font-semibold text-primary">
                      {i + 1}
                    </span>
                    <span className="pt-1.5 text-lg leading-snug">{step}</span>
                  </li>
                </Reveal>
              ))}
            </ol>
            <Reveal delay={0.5} className="mt-9 flex flex-col gap-3">
              <WhatsAppCta message={AUDIT_MESSAGE} tone="ink">
                Pedir mi auditoría por WhatsApp
              </WhatsAppCta>
              <p className="text-sm text-primary-foreground/75">Es gratis y no te compromete a nada. Sin llamadas de venta.</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
