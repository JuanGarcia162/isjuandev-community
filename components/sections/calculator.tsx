'use client'
import { useState } from 'react'
import { track } from '@vercel/analytics'
import { WhatsAppCta } from '@/components/whatsapp-cta'
const fields = [
  'Consultas diarias',
  'Minutos por respuesta',
  'Días de trabajo al mes',
  'Porcentaje automatizable',
]
const hours = (v: number) => v.toLocaleString('es-CO', { maximumFractionDigits: 2 })
export function Calculator() {
  const [values, set] = useState([20, 3, 22, 50])
  const [messages, minutes, days, percent] = values
  const total = (messages * minutes * days) / 60
  const saved = hours((total * percent) / 100)
  return (
    <section className="section container grid md:grid-cols-2 gap-10" id="calculadora">
      <div>
        <h2 className="section-title">¿Cuánto tiempo dedicas a responder lo mismo?</h2>
        {fields.map((label, i) => (
          <label key={label} className="block mt-6">
            {label}
            <strong className="float-right">
              {values[i]}
              {i === 3 ? '%' : ''}
            </strong>
            <input
              type="range"
              className="block w-full h-8 accent-[#91c5ff]"
              min={i === 3 ? 0 : 1}
              max={[200, 30, 31, 100][i]}
              value={values[i]}
              onBlur={() => track('calculator_change', { field: label })}
              onChange={(e) => set(values.map((v, n) => (n === i ? Number(e.target.value) : v)))}
            />
          </label>
        ))}
      </div>
      <div className="flex flex-col items-start justify-center md:pl-12">
        <p>Hoy dedicas unas {hours(total)} horas al mes.</p>
        <output key={saved} className="scene font-display text-6xl md:text-7xl text-primary tracking-tight">
          {saved} h
        </output>
        <p className="mb-7 text-muted-foreground">
          Ahorro mensual estimado si automatizas el {percent} % del tiempo de respuesta. Es una simulación que
          excluye el tiempo de supervisión.
        </p>
        <WhatsAppCta
          message={`Hola Juan, recibo ${messages} consultas al día, de ${minutes} minutos, ${days} días al mes. ¿Podemos revisar el escenario de automatizar el ${percent} % (${saved} h)?`}
        >
          Revisar mi cálculo
        </WhatsAppCta>
      </div>
    </section>
  )
}
