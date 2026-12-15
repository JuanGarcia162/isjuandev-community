import Image from 'next/image'
import Link from 'next/link'
import { projects } from '@/lib/data/content'

export function AboutTeaser() {
  const facts = [
    'Más de 8 años construyendo software, primero para empresas grandes y ahora para negocios pequeños.',
    `${projects.length} proyectos publicados, desde asistentes de WhatsApp hasta plataformas con pagos en línea.`,
    'Hablas directo conmigo: quien te responde es quien diseña y programa.',
  ]

  return (
    <section className="section" id="sobre-mi">
      <div className="container mx-auto">
        <div className="grid items-start gap-10 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-16">
          <Image
            src="/profile.png"
            alt="Juan Diego García, fundador de IsJuanDev"
            width={1023}
            height={1537}
            sizes="(min-width: 768px) 30vw, 80vw"
            quality={85}
            className="aspect-[4/5] w-full max-w-[17.5rem] rounded-2xl object-cover object-top md:max-w-none"
          />
          <div>
            <h2 className="section-title">Soy Juan Diego. Tu proyecto lo hago yo.</h2>
            <p className="section-lead">
              Soy desarrollador en Colombia y trabajo con negocios pequeños que quieren vender más sin vivir pegados al celular. No vendo plantillas: reviso tu caso, te digo qué te conviene y lo construyo contigo.
            </p>
            <ul className="mt-8 max-w-2xl divide-y divide-border border-y border-border">
              {facts.map((fact) => (
                <li key={fact} className="py-4 leading-relaxed">
                  {fact}
                </li>
              ))}
            </ul>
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
