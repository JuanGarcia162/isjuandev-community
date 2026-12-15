'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const services = [
  {
    name: 'Páginas web',
    slug: 'paginas-web',
    image: 'web',
    alt: 'Catálogo del taller con una solicitud de cotización para doce jarrones.',
    story:
      'Una clienta encuentra tu taller en Google, elige un jarrón del catálogo y te pide una cotización para doce piezas.',
    link: 'Ver opciones de diseño web',
  },
  {
    name: 'WhatsApp con IA',
    slug: 'asistente-whatsapp-ia',
    image: 'agenda',
    alt: 'El cliente elige las cuatro por WhatsApp y la cita aparece en el calendario de la barbería.',
    story:
      'Un cliente escribe cuando ya cerraste la barbería. El asistente consulta tu agenda, le ofrece dos horarios y reserva el que él elige.',
    link: 'Cómo funciona el asistente',
  },
  {
    name: 'Automatizaciones',
    slug: 'automatizacion-n8n',
    image: 'contactos',
    alt: 'El formulario de Laura crea un contacto y avisa a ventas que la llame por la tarde.',
    story:
      'Alguien llena el formulario de tu web. Sus datos quedan en la lista de clientes y la persona encargada de llamar recibe un aviso.',
    link: 'Ver qué tareas puedo automatizar',
  },
  {
    name: 'Software a medida',
    slug: 'sistemas-a-medida',
    image: 'pedidos',
    alt: 'El portal muestra la silla de roble en fabricación y la fecha prevista de entrega.',
    story:
      'Tu carpintería recibe un pedido. El equipo registra cada avance y el cliente puede consultar desde el celular cuándo estará lista su silla.',
    link: 'Ver cómo desarrollo un sistema',
  },
]

export function Solution() {
  const [selected, select] = useState(0)
  const current = services[selected]
  return (
    <section id="solucion" aria-labelledby="service-heading" className="section container services">
      <div>
        <h2 id="service-heading" className="section-title">
          ¿Qué necesita tu negocio hoy?
        </h2>
        <div role="group" aria-label="Elige un servicio" className="service-index">
          {services.map((s, i) => (
            <button
              type="button"
              key={s.slug}
              aria-pressed={i === selected}
              aria-controls="service-story"
              onClick={() => select(i)}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>
      <figure id="service-story" aria-live="polite" aria-atomic="true">
        <Image
          src={`/servicios/${current.image}.svg`}
          width={720}
          height={460}
          alt={current.alt}
          sizes="(min-width: 1320px) 708px, (min-width: 900px) 54vw, 94vw"
          className="w-full rounded-lg"
        />
        <figcaption className="mt-5 max-w-xl text-lg leading-relaxed">
          {current.story}
          <Link
            className="block w-fit mt-3 text-base text-primary underline underline-offset-4"
            href={'/servicios/' + current.slug}
          >
            {current.link}
          </Link>
        </figcaption>
      </figure>
    </section>
  )
}
