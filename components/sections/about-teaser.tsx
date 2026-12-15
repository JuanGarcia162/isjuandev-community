import Image from 'next/image'
import Link from 'next/link'

export function AboutTeaser() {
  return (
    <section className="section" id="sobre-mi">
      <div className="container mx-auto">
        <div className="grid items-start gap-10 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-16">
          <Image
            src="/profile.png"
            alt="Juan Diego García, fundador de isJuanDev"
            width={1023}
            height={1537}
            sizes="(min-width: 768px) 30vw, 80vw"
            quality={85}
            className="aspect-[4/5] w-full max-w-[17.5rem] rounded-2xl object-cover object-top md:max-w-none"
          />
          <div>
            <h2 className="section-title">Soy Juan Diego García.</h2>
            <p className="section-lead">
              Llevo más de ocho años desarrollando software. Empecé trabajando para empresas grandes y hoy
              trabajo directamente con dueños de pequeños negocios en Colombia.
            </p>
            <p className="section-lead">
              Antes de diseñar una página, me gusta ver cómo llega un pedido y qué haces para atenderlo. A
              veces basta con cambiar el formulario. Otras veces conviene conectar la web con la agenda que ya
              usas.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex min-h-11 items-center font-semibold underline decoration-border decoration-2 underline-offset-[0.375rem] hover:decoration-primary"
            >
              Conocer mi trayectoria
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
