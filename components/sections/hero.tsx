import { WhatsAppCta, AUDIT_MESSAGE } from '@/components/whatsapp-cta'
import { HeroChatMockup } from '@/components/hero-chat-mockup'
import { ArrowDown } from 'lucide-react'

export function Hero() {
  return (
    <section className="studio" id="top">
      <div className="container studio-grid">
        <div className="intro">
          <h1>Páginas web y reservas por WhatsApp.</h1>
          <p>
            Soy Juan, desarrollador en Colombia. Diseño tu web y configuro un asistente de IA para que tus
            clientes consulten precios, hagan pedidos o aparten una cita.
          </p>
          <div className="flex flex-wrap gap-6 items-center">
            <WhatsAppCta message={AUDIT_MESSAGE}>Pedir mi auditoría gratis</WhatsAppCta>
            <a href="#solucion" className="inline-flex gap-2 items-center font-semibold">
              Ver servicios <ArrowDown size={16} />
            </a>
          </div>
        </div>
        <HeroChatMockup />
      </div>
    </section>
  )
}
