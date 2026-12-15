'use client'
import { useEffect, useRef, useState } from 'react'

import { CalendarCheck } from 'lucide-react'

const steps = [
  ['Tu negocio ya cerró.', 'Hola, ¿hay cita para mañana?'],
  ['El asistente identifica el servicio.', '¿Quieres el servicio de corte y barba que viste en la web?'],
  ['Revisa tu agenda.', 'Para ese servicio tengo 10:00 a. m. y 4:30 p. m. ¿Cuál prefieres?'],
  ['Tu cliente confirma.', 'La de las 4:30, por favor.'],
  ['Tu agenda se actualiza.', 'Corte y barba · Mañana, 4:30 p. m.'],
]
export function ProblemScroll() {
  const ref = useRef<HTMLElement>(null)
  const [stage, setStage] = useState(0)
  useEffect(() => {
    const section = ref.current
    if (!section) return
    const media = window.matchMedia('(min-width:1024px) and (prefers-reduced-motion:no-preference)')
    function update() {
      const bounds = section?.getBoundingClientRect()
      if (!bounds || bounds.bottom < 0 || bounds.top > window.innerHeight) return
      const progress = -bounds.top / Math.max(1, bounds.height - window.innerHeight)
      setStage(Math.max(0, Math.min(steps.length - 1, Math.floor(progress * steps.length))))
    }
    function disconnect() {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
    function sync() {
      disconnect()
      if (!media.matches) return
      update()
      window.addEventListener('scroll', update, { passive: true })
      window.addEventListener('resize', update)
    }
    sync()
    media.addEventListener('change', sync)
    return () => {
      disconnect()
      media.removeEventListener('change', sync)
    }
  }, [])
  return (
    <section id="problema" ref={ref} className="lg:motion-safe:h-[180vh]">
      <div className="sticky top-0 container grid items-center gap-10 lg:grid-cols-2 py-20 lg:motion-safe:min-h-screen">
        <div>
          <h2 className="text-primary text-xl">Son las 9:41 p. m.</h2>
          <p className="section-title my-6">{steps[stage][0]}</p>
          <div className="flex gap-2">
            {steps.map(([name], i) => (
              <button
                key={name}
                className="rounded-full w-11 h-11 border border-border aria-pressed:bg-primary aria-pressed:text-background"
                aria-label={`${i + 1}. ${name}`}
                aria-pressed={i === stage}
                onClick={() => setStage(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-lg p-6 md:p-10 bg-card min-h-80">
          <p className="text-muted-foreground mb-5">Simulación de una reserva</p>
          {steps.slice(0, stage + 1).map(([, message], i) => (
            <div key={message} className={'chatline ' + (i === 0 || i === 3 ? '' : 'reply')}>
              {i === 4 && <CalendarCheck className="inline text-[#52D6A0] mr-2" />}
              {message}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
