import Link from 'next/link'
import { Reveal } from '@/components/motion/reveal'
import { WhatsAppCta, AUDIT_MESSAGE } from '@/components/whatsapp-cta'
import { SITE_CONFIG } from '@/lib/config'

export function FinalCta() {
  return (
    <section className="section border-t border-border" id="contacto">
      <div className="container mx-auto">
        <h2 className="max-w-4xl text-balance font-display text-[clamp(2.6rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.025em]">
          Tu próximo cliente puede escribirte esta noche.
        </h2>
        <Reveal delay={0.4}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Empieza por la auditoría gratis: te grabo un video de 90 segundos con lo que ajustaría en tu web o tus redes. Lo recibes en menos de 24 horas.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <WhatsAppCta message={AUDIT_MESSAGE}>Pedir mi auditoría gratis</WhatsAppCta>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center font-semibold underline decoration-border decoration-2 underline-offset-[0.375rem] hover:decoration-primary"
            >
              Prefiero llenar un formulario
            </Link>
          </div>
          <p className="mt-10 text-muted-foreground">
            Normalmente respondo en menos de 2 horas. También puedes escribirme a{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-foreground underline underline-offset-4 hover:text-primary">
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  )
}
