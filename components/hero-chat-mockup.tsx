'use client'

import { useEffect, useState } from 'react'
import { CheckCheck } from 'lucide-react'
import { cn } from '@/lib/utils'

type Message = {
  from: 'client' | 'assistant'
  text: string
  time: string
}

const MESSAGES: Message[] = [
  { from: 'client', text: 'Hola, ¿tienen cita disponible para mañana?', time: '9:41 p. m.' },
  { from: 'assistant', text: '¡Hola! Sí, tengo 10:00 a. m. y 4:30 p. m. ¿Cuál te sirve?', time: '9:41 p. m.' },
  { from: 'client', text: 'La de 4:30, por favor', time: '9:42 p. m.' },
  { from: 'assistant', text: 'Listo, quedó agendada para mañana a las 4:30 p. m. Te recuerdo una hora antes.', time: '9:42 p. m.' },
]

// Momento (ms) en que aparece cada mensaje; antes de cada respuesta se ve "escribiendo…"
const SHOW_AT = [500, 1900, 2900, 4300]
const TYPING_FROM: (number | null)[] = [null, 1000, null, 3400]
const DONE_AT = 4900

/**
 * Chat ilustrativo de WhatsApp para el hero: la escena de las 9:41 p. m.
 * Es la única animación orquestada de la home; con movimiento reducido se muestra completo.
 */
export function HeroChatMockup({ className }: { className?: string }) {
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setElapsed(DONE_AT)
      return
    }
    const timers = [...SHOW_AT, ...TYPING_FROM.filter((t): t is number => t !== null), DONE_AT].map((t) =>
      window.setTimeout(() => setElapsed((prev) => Math.max(prev, t)), t)
    )
    return () => timers.forEach(window.clearTimeout)
  }, [])

  const done = elapsed >= DONE_AT
  const typingNow = TYPING_FROM.some((t, i) => t !== null && elapsed >= t && elapsed < SHOW_AT[i])

  return (
    <figure className={cn('w-full max-w-[400px] mx-auto lg:mx-0 lg:ml-auto', className)}>
      <div
        role="img"
        aria-label="Ejemplo ilustrativo de un chat de WhatsApp: a las 9:41 p. m. un cliente pide una cita y el asistente le ofrece horarios y la agenda en segundos."
        className="rounded-[28px] bg-card border border-border overflow-hidden"
      >
        {/* Cabecera del chat */}
        <div className="flex items-center gap-3 px-5 py-4 bg-primary text-primary-foreground">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/15 font-display font-extrabold text-lg">
            L
          </div>
          <div className="leading-tight">
            <div className="font-semibold">Luna Spa · Asistente</div>
            <div className="text-sm text-primary-foreground/80" aria-hidden="true">
              {typingNow ? 'escribiendo…' : 'en línea'}
            </div>
          </div>
        </div>

        {/* Mensajes */}
        <div className="space-y-2.5 px-4 py-5" aria-hidden="true">
          {MESSAGES.map((m, i) => {
            const visible = elapsed >= SHOW_AT[i]
            const typingFrom = TYPING_FROM[i]
            const typing = typingFrom !== null && elapsed >= typingFrom && !visible
            return (
              <div
                key={i}
                className={cn('relative flex', m.from === 'client' ? 'justify-start' : 'justify-end')}
              >
                <div
                  className={cn(
                    'max-w-[84%] rounded-[18px] px-3.5 py-2 text-[0.9rem] leading-snug text-foreground transition-all duration-300 ease-out',
                    m.from === 'client' ? 'rounded-tl-md bg-background' : 'rounded-tr-md bg-[hsl(var(--bubble))]',
                    visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                  )}
                >
                  <p>{m.text}</p>
                  <div className="mt-1 flex items-center justify-end gap-1 text-[0.7rem] text-muted-foreground">
                    <span>{m.time}</span>
                    {m.from === 'assistant' && <CheckCheck className="h-3.5 w-3.5 text-primary" />}
                  </div>
                </div>
                {typing && (
                  <div className="absolute right-0 top-0 flex gap-1 rounded-[18px] rounded-tr-md bg-[hsl(var(--bubble))] px-4 py-3">
                    {[0, 1, 2].map((d) => (
                      <span
                        key={d}
                        className="h-1.5 w-1.5 rounded-full bg-primary/70 animate-bounce"
                        style={{ animationDelay: `${d * 120}ms` }}
                      />
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Resultado */}
        <div
          className={cn(
            'flex items-center justify-between gap-3 px-5 py-3.5 border-t border-border text-sm transition-opacity duration-500',
            done ? 'opacity-100' : 'opacity-0'
          )}
        >
          <span className="rounded-full bg-secondary px-3 py-1 font-semibold text-secondary-foreground">
            Respondió en 8 s
          </span>
          <span className="text-muted-foreground">Cita agendada sin ti</span>
        </div>
      </div>
      <figcaption className="mt-3 text-center lg:text-right text-sm text-muted-foreground">
        Ejemplo ilustrativo de un asistente configurado
      </figcaption>
    </figure>
  )
}
