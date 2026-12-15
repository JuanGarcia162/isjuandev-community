import { Reveal } from '@/components/motion/reveal'

const STEPS = [
  {
    when: 'Día 1',
    title: 'Reviso tu caso',
    description: 'Veo cómo te encuentran hoy tus clientes y cómo les respondes. Te propongo qué hacer antes de construir nada.',
  },
  {
    when: 'Días 2 a 5',
    title: 'Lo construyo',
    description: 'Armo tu web o tu asistente y lo conecto con lo que ya usas. Tú sigues atendiendo tu negocio mientras tanto.',
  },
  {
    when: 'Días 6 y 7',
    title: 'Lo probamos juntos y te lo entrego',
    description: 'Hacemos pruebas reales, ajusto las respuestas y te entrego todo funcionando, con videos cortos para tu equipo.',
  },
]

export function Process() {
  return (
    <section className="section bg-card" id="proceso">
      <div className="container mx-auto grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="section-title">Cómo trabajo, día por día</h2>
          <p className="section-lead">El plazo queda cerrado desde el primer día. Este es el caso del paquete Crecimiento; los demás son más cortos.</p>
        </Reveal>

        <div className="relative">
          <div className="absolute bottom-0 left-[1.1875rem] top-0 w-0.5 bg-border" aria-hidden />
          <ol className="space-y-14">
            {STEPS.map((step, i) => (
              <Reveal key={step.when} delay={i * 0.05}>
                <li className="relative pl-16">
                  <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary bg-background font-display font-semibold text-primary">
                    {i + 1}
                  </span>
                  <p className="font-display text-3xl font-semibold tracking-tight text-primary">{step.when}</p>
                  <h3 className="mt-2 font-display text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 max-w-md leading-relaxed text-muted-foreground">{step.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
