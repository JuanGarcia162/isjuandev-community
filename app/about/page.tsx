import Image from 'next/image'
import { Navigation } from '@/components/navigation'
import { Badge } from '@/components/ui/badge'
import { WhatsAppIcon } from '@/components/platform-icons'
import { Button } from '@/components/ui/button'
import { SITE_CONFIG } from '@/lib/config'

const stats = [
  { value: '8+', label: 'años construyendo software' },
  { value: '26', label: 'repositorios públicos' },
  { value: '25+', label: 'tecnologías en producción' },
  { value: '2', label: 'empresas de software' },
]

export default function AboutPage() {
  const stack = [
    {
      title: 'Automatizaciones e IA',
      items: ['n8n', 'WhatsApp API', 'DeepSeek', 'OpenAI', 'Browserless', 'Notion API'],
    },
    {
      title: 'Webs y conversión',
      items: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Vite'],
    },
    {
      title: 'Backend y APIs',
      items: ['.NET Core', 'Node.js', 'Express', 'NestJS', 'APIs REST', 'Microservicios'],
    },
    { title: 'Datos y nube', items: ['PostgreSQL', 'Supabase', 'SQL Server', 'Docker', 'AWS', 'CI/CD'] },
  ]

  const experience = [
    {
      role: 'Consultor de Automatización IA & Desarrollador Web',
      company: 'isJuanDev / NexoBite',
      period: '2024-Presente',
      text: 'Diseño e implementación de ecosistemas web de alta conversión y flujos automatizados con n8n e IA. Creación de agentes de WhatsApp para atención y agendamiento 24/7, sistemas de pago en línea y optimización operativa para negocios.',
      tags: ['n8n', 'Next.js', 'WhatsApp API', 'DeepSeek', 'Supabase'],
    },
    {
      role: 'Desarrollador FullStack Senior',
      company: 'CODERLAND',
      period: '2025-2026',
      text: 'Desarrollo de aplicaciones empresariales con .NET y React. Implementación de APIs REST, marketplaces, integración de pasarelas de pago. Contenedorización con Docker y automatización CI/CD con Azure DevOps.',
      tags: ['.NET', 'React', 'Docker', 'CI/CD', 'Azure DevOps'],
    },
    {
      role: 'Desarrollador FullStack .NET Sr',
      company: 'IMAGINAMOS',
      period: '2022-2025',
      text: 'Desarrollo de aplicaciones web con React y .NET Core. Arquitecturas escalables basadas en microservicios, optimización de consultas SQL Server, reducción de tiempos de carga en 30%. Integración AWS.',
      tags: ['React', 'TypeScript', '.NET Core', 'SQL Server', 'AWS'],
    },
    {
      role: 'Desarrollador Frontend & Backend',
      company: 'Freelance',
      period: '2016-2022',
      text: 'Desarrollo de interfaces modernas con React y Context API. Diseño de APIs REST/GraphQL con Node.js y .NET Core. Integraciones de pago y optimización de conversión web.',
      tags: ['React', 'Node.js', 'APIs REST', 'JavaScript'],
    },
  ]

  const timeline = [
    {
      year: '2016',
      title: 'Primeros pasos en la industria',
      text: 'Comencé como desarrollador freelance, construyendo sitios web comerciales y aprendiendo las bases de la arquitectura de software.',
    },
    {
      year: '2022',
      title: 'Ingeniería empresarial y microservicios',
      text: 'Me uní a IMAGINAMOS, donde fui promovido a desarrollador .NET SENIOR, especializándome en arquitecturas de microservicios, alta concurrencia y rendimiento empresarial.',
    },
    {
      year: '2025',
      title: 'Liderazgo técnico y e-commerce',
      text: 'En CODERLAND lideré y participé en plataformas de e-commerce complejas con .NET y React, automatizando despliegues continuos con Docker y Azure DevOps.',
    },
    {
      year: 'Hoy',
      title: 'Webs que venden y asistentes de WhatsApp con IA',
      text: 'Combino 8+ años de ingeniería senior con Inteligencia Artificial práctica (n8n, visión multimodal, WhatsApp) para construir activos digitales que generan ventas y ahorran horas de trabajo a empresas reales.',
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main id="contenido" tabIndex={-1}>
        {/* Perfil */}
        <section className="section" id="sobre-mi">
          <div className="container mx-auto">
            <div className="grid gap-10 md:grid-cols-[minmax(0,21.25rem)_1fr] md:gap-16 items-center">
              <div className="relative w-full max-w-[18.75rem] md:max-w-none aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-card">
                <Image
                  src="/profile.png"
                  alt="Juan Diego García Castaño"
                  fill
                  sizes="(min-width: 768px) 340px, 300px"
                  className="object-cover"
                  priority
                />
              </div>

              <div>
                <h1 className="font-display font-semibold tracking-[-0.025em] text-5xl sm:text-6xl leading-[1.02]">
                  Soy Juan Diego.
                </h1>
                <p className="mt-4 text-xl font-semibold text-foreground">
                  Hago webs que venden y asistentes de WhatsApp con IA para negocios.
                </p>
                <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted-foreground">
                  <p>
                    Llevo más de 8 años en la industria del software: pasé de construir plataformas para
                    empresas grandes a crear herramientas que le traen ventas medibles a negocios pequeños.
                  </p>
                  <p>
                    No te vendo tecnología por vender. Busco dónde estás perdiendo clientes (visitas que no
                    escriben, chats sin responder, tareas que repites a mano) y lo resuelvo con una web clara
                    y un asistente que atiende por ti.
                  </p>
                  <p>
                    Trabajas directo conmigo: yo diseño, programo y me aseguro de que todo funcione, sin
                    intermediarios.
                  </p>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Button asChild className="h-auto min-h-12 gap-2 rounded-full px-6 font-semibold">
                    <a href={SITE_CONFIG.getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon className="h-4 w-4" />
                      Hablemos de tu negocio
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    asChild
                    className="h-auto min-h-12 rounded-full px-6 font-semibold border-foreground/25 bg-transparent"
                  >
                    <a href="/CV_JuanDiegoGarcia.pdf" download>
                      Descargar mi CV
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-border pt-10 md:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-5xl font-semibold tracking-[-0.03em] text-primary">
                    {stat.value}
                  </dd>
                  <dd className="mt-1 text-muted-foreground">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Stack */}
        <section className="section bg-card" id="stack">
          <div className="container mx-auto">
            <h2 className="section-title">Con qué trabajo.</h2>
            <p className="section-lead">
              Herramientas probadas en proyectos reales. No necesitas conocerlas: yo me encargo.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {stack.map((group) => (
                <div key={group.title} className="rounded-[1.25rem] bg-background p-6">
                  <h3 className="font-display text-lg font-bold">{group.title}</h3>
                  <div className="card-stack">
                    {group.items.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experiencia */}
        <section className="section" id="experiencia">
          <div className="container mx-auto">
            <h2 className="section-title">Dónde he trabajado.</h2>

            <div className="mt-10 max-w-4xl divide-y divide-border border-y border-border">
              {experience.map((job) => (
                <article key={job.role} className="py-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-bold">{job.role}</h3>
                      <p className="text-muted-foreground">{job.company}</p>
                    </div>
                    <Badge variant="secondary" className="rounded-full px-3 py-1 text-sm">
                      {job.period}
                    </Badge>
                  </div>
                  <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{job.text}</p>
                  {job.tags && (
                    <div className="card-stack">
                      {job.tags.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Trayectoria (secuencia real de años) */}
        <section className="section bg-card" id="trayectoria">
          <div className="container mx-auto">
            <h2 className="section-title">Cómo llegué hasta aquí.</h2>

            <ol className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {timeline.map((item) => (
                <li key={item.year} className="border-t-[3px] border-foreground pt-6">
                  <p className="font-display text-3xl font-semibold tracking-tight text-primary">
                    {item.year}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
    </div>
  )
}
