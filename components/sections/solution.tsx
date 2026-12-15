import Link from 'next/link'
import { Check } from 'lucide-react'

const PARTS = [
  {
    title: 'Tu página web',
    lead: 'Para que quien te encuentra en Google o Instagram entienda en segundos qué vendes y te escriba.',
    points: [
      'Abre rápido en el celular, aunque la señal sea mala',
      'Muestra tus servicios y desde cuánto cuestan',
      'El botón de WhatsApp siempre a la vista, con el mensaje ya escrito',
    ],
    href: '/servicios/paginas-web',
    link: 'Más sobre las páginas web',
  },
  {
    title: 'Tu asistente de WhatsApp',
    lead: 'Para que ningún mensaje se quede sin respuesta, ni de noche ni el fin de semana.',
    points: [
      'Responde en segundos con tus precios y horarios',
      'Agenda la cita en tu Google Calendar',
      'Te pasa la conversación cuando el cliente quiere hablar contigo',
      'Cada mes te muestro cuántas consultas atendió y cuántas citas agendó',
    ],
    href: '/servicios/asistente-whatsapp-ia',
    link: 'Más sobre el asistente',
  },
]

export function Solution() {
  return (
    <section className="section" id="solucion">
      <div className="container mx-auto">
        <h2 className="section-title max-w-3xl">Lo que hago por tu negocio</h2>

        <div className="mt-12 grid gap-12 border-t border-border pt-12 md:grid-cols-2 md:gap-16">
          {PARTS.map((part) => (
            <div key={part.title}>
              <h3 className="font-display text-2xl font-bold">{part.title}</h3>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-muted-foreground">{part.lead}</p>
              <ul className="mt-6 space-y-3">
                {part.points.map((point) => (
                  <li key={point} className="flex gap-3 leading-snug">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-secondary" strokeWidth={3} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={part.href}
                className="mt-7 inline-flex min-h-11 items-center font-semibold underline decoration-border decoration-2 underline-offset-[0.375rem] hover:decoration-primary"
              >
                {part.link}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
