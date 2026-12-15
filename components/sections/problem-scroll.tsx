'use client'

import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, AnimatePresence } from 'motion/react'
import { CheckCheck, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const STAGES = [
  {
    time: '9:41 p. m.',
    title: 'Te escriben.',
    text: 'Un cliente vio tu Instagram y quiere saber si tienes cita mañana. Tu negocio ya cerró.',
  },
  {
    time: '10:15 p. m.',
    title: 'Nadie responde.',
    text: 'Tú estás cenando, con tu familia o descansando. El mensaje sigue en "visto" o ni siquiera eso.',
  },
  {
    time: '11:02 p. m.',
    title: 'Le escribió a otro.',
    text: 'El cliente no espera. Busca el siguiente negocio en Google y ese sí le contesta.',
  },
  {
    time: '9:41 p. m.',
    title: 'O le responde tu asistente.',
    text: 'En 8 segundos, con tus horarios y tus precios. La cita queda agendada y tú te enteras mañana.',
  },
]

type Bubble = { from: 'client' | 'assistant' | 'system'; text: string }

const CHATS: Bubble[][] = [
  [{ from: 'client', text: 'Hola, ¿tienen cita para mañana?' }],
  [
    { from: 'client', text: 'Hola, ¿tienen cita para mañana?' },
    { from: 'client', text: '¿Hola?' },
  ],
  [
    { from: 'client', text: 'Hola, ¿tienen cita para mañana?' },
    { from: 'client', text: '¿Hola?' },
    { from: 'system', text: 'Último mensaje hace 1 h' },
  ],
  [
    { from: 'client', text: 'Hola, ¿tienen cita para mañana?' },
    { from: 'assistant', text: '¡Hola! Sí, tengo 10:00 a. m. y 4:30 p. m. ¿Cuál te sirve?' },
    { from: 'client', text: 'La de 4:30' },
    { from: 'assistant', text: 'Listo, quedó agendada. Te recuerdo una hora antes.' },
  ],
]

/**
 * La sección más fuerte de la home: un celular fijo mientras haces scroll,
 * y la misma conversación termina mal… o bien.
 */
export function ProblemScroll() {
  const ref = useRef<HTMLDivElement>(null)
  const [stage, setStage] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = Math.min(STAGES.length - 1, Math.floor(v * STAGES.length))
    setStage((prev) => (prev === next ? prev : next))
  })

  const answered = stage === STAGES.length - 1
  const lost = stage === 2

  return (
    <section id="problema" aria-labelledby="problema-title" className="relative">
      <h2 id="problema-title" className="sr-only">
        Lo que pasa cuando nadie responde en WhatsApp
      </h2>

      {/* Escritorio: celular fijo y frases que cambian con el scroll */}
      <div ref={ref} className="relative hidden lg:block" style={{ height: `${STAGES.length * 85}vh` }}>
        <div className="sticky top-0 flex h-screen items-center">
          <div className="container mx-auto grid grid-cols-[1fr_23.75rem] items-center gap-20">
            <div className="relative min-h-[20rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stage}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className={cn('font-display text-2xl font-bold', answered ? 'text-secondary' : lost ? 'text-destructive' : 'text-primary')}>
                    {STAGES[stage].time}
                  </p>
                  <p className="mt-3 font-display text-[clamp(3rem,6vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.025em]">
                    {STAGES[stage].title}
                  </p>
                  <p className="mt-6 max-w-lg text-xl leading-relaxed text-muted-foreground">{STAGES[stage].text}</p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-12 flex gap-2" aria-hidden>
                {STAGES.map((_, i) => (
                  <span
                    key={i}
                    className={cn('h-1.5 rounded-full transition-all duration-500', i === stage ? 'w-10 bg-primary' : 'w-4 bg-border')}
                  />
                ))}
              </div>
            </div>

            <Phone bubbles={CHATS[stage]} answered={answered} lost={lost} />
          </div>
        </div>
      </div>

      {/* Móvil: la misma historia como lista, sin scroll fijo */}
      <div className="section lg:hidden">
        <div className="container mx-auto">
          <ol className="space-y-10">
            {STAGES.map((s, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                transition={{ duration: 0.5 }}
              >
                <p className={cn('font-display font-bold', i === 3 ? 'text-secondary' : i === 2 ? 'text-destructive' : 'text-primary')}>{s.time}</p>
                <p className="mt-1 font-display text-4xl font-semibold leading-[1.02] tracking-tight">{s.title}</p>
                <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{s.text}</p>
              </motion.li>
            ))}
          </ol>
          <div className="mt-10">
            <Phone bubbles={CHATS[3]} answered lost={false} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Phone({ bubbles, answered, lost }: { bubbles: Bubble[]; answered: boolean; lost: boolean }) {
  return (
    <div
      aria-hidden
      className={cn(
        'mx-auto w-full max-w-[22.5rem] rounded-[2.75rem] border-[0.625rem] border-[hsl(var(--surface-2))] bg-card p-1 transition-colors duration-700',
        answered ? 'border-[hsl(var(--bubble))]' : lost ? 'border-destructive/30' : ''
      )}
    >
      <div className="flex items-center gap-3 rounded-t-[2rem] bg-[hsl(var(--surface-2))] px-5 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary font-display font-semibold text-secondary-foreground">T</div>
        <div className="leading-tight">
          <div className="font-semibold">Tu negocio</div>
          <div className={cn('text-sm', answered ? 'text-secondary' : 'text-muted-foreground')}>
            {answered ? 'Asistente en línea' : 'últ. vez hoy a las 6:00 p. m.'}
          </div>
        </div>
      </div>
      <div className="min-h-[22.5rem] space-y-2.5 px-4 py-5">
        <AnimatePresence initial={false}>
          {bubbles.map((b, i) => (
            <motion.div
              key={`${b.from}-${b.text}`}
              layout
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className={cn('flex', b.from === 'client' ? 'justify-start' : b.from === 'assistant' ? 'justify-end' : 'justify-center')}
            >
              {b.from === 'system' ? (
                <span className="rounded-full bg-destructive/15 px-3 py-1 text-xs font-semibold text-destructive">{b.text}</span>
              ) : (
                <div
                  className={cn(
                    'max-w-[84%] rounded-[1.125rem] px-3.5 py-2 text-[0.92rem] leading-snug',
                    b.from === 'client' ? 'rounded-tl-md bg-[hsl(var(--surface-2))]' : 'rounded-tr-md bg-[hsl(var(--bubble))]'
                  )}
                >
                  {b.text}
                  <span className="mt-1 flex justify-end text-muted-foreground">
                    {b.from === 'assistant' ? <CheckCheck className="h-3.5 w-3.5 text-secondary" /> : <Check className="h-3.5 w-3.5" />}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {answered && (
        <div className="flex items-center justify-between rounded-b-[2rem] border-t border-border px-5 py-3.5 text-sm">
          <span className="rounded-full bg-primary px-3 py-1 font-semibold text-primary-foreground">Respondió en 8 s</span>
          <span className="text-muted-foreground">Cita agendada</span>
        </div>
      )}
    </div>
  )
}
