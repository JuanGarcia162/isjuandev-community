'use client'
import { useState } from 'react'
import {
  Scissors,
  Utensils,
  Stethoscope,
  CheckCheck,
  BadgeCheck,
  ArrowUpRight,
  RotateCcw,
} from 'lucide-react'
import { track } from '@vercel/analytics'
import { WhatsAppIcon } from './platform-icons'

const examples = [
  {
    label: 'Barbería',
    icon: Scissors,
    name: 'Distrito Barber',
    offer: 'Corte y barba',
    price: '$45.000',
    question: '¿Tienen espacio mañana?',
    reply: 'Sí. ¿Te reservo a las 4:30 p. m.?',
    action: 'Sí, reservar',
    result: 'Cita reservada',
    time: 'Mañana, 4:30 p. m.',
  },
  {
    label: 'Restaurante',
    icon: Utensils,
    name: 'Casa Oliva',
    offer: 'Pasta artesanal',
    price: '$32.000',
    question: '¿Qué pasta tienen hoy?',
    reply: 'Ravioles de ricota. ¿Te preparo una porción para recoger?',
    action: 'Sí, pedir',
    result: 'Pedido en preparación',
    time: 'Recoge en 20 minutos',
  },
  {
    label: 'Consultorio',
    icon: Stethoscope,
    name: 'Clínica Alba',
    offer: 'Consulta general',
    price: '$95.000',
    question: '¿Hay citas el viernes?',
    reply: 'Tenemos un turno a las 10 a. m. ¿Lo agendo?',
    action: 'Sí, agendar',
    result: 'Consulta agendada',
    time: 'Viernes, 10:00 a. m.',
  },
]
export function HeroChatMockup() {
  const [index, select] = useState(0)
  const [done, confirm] = useState(false)
  const e = examples[index]
  return (
    <div className="sim">
      <div className="switcher">
        {examples.map((item, i) => (
          <button
            key={item.label}
            aria-pressed={index === i}
            onClick={() => {
              select(i)
              confirm(false)
              track('demo', { business: item.label })
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="scene" key={index}>
        <div className="shop">
          <e.icon size={26} aria-hidden="true" />
          <div>
            <strong>{e.name}</strong>
            <p className="text-sm">{e.offer}</p>
          </div>
          <span className="ml-auto font-semibold">{e.price}</span>
        </div>
        <div className="conversation">
          <div className="flex items-center gap-2 font-semibold">
            <WhatsAppIcon className="w-5 h-5 text-[#52D6A0]" />
            WhatsApp<span className="ml-auto text-xs text-muted-foreground">9:41 p. m.</span>
          </div>
          <div className="chatline">
            {e.question} <CheckCheck size={15} className="inline ml-1" />
          </div>
          <div className="chatline reply">{e.reply}</div>
          <div aria-live="polite">
            {done ? (
              <button
                className="receipt"
                aria-label={e.result + '. ' + e.time + '. Reiniciar demo'}
                onClick={() => confirm(false)}
              >
                <BadgeCheck />
                <span>
                  {e.result}
                  <small className="block font-normal">{e.time}</small>
                </span>
                <RotateCcw size={16} className="ml-auto" />
              </button>
            ) : (
              <button
                className="receipt"
                onClick={() => {
                  confirm(true)
                  track('demo_complete', { business: e.label })
                }}
              >
                {e.action}
                <ArrowUpRight size={18} className="ml-auto" />
              </button>
            )}
          </div>
        </div>
      </div>
      <p className="text-center text-sm text-muted-foreground">
        Prueba la conversación. La reserva o el pedido son de ejemplo.
      </p>
    </div>
  )
}
