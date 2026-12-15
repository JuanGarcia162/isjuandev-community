import type { Metadata } from 'next'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { SITE_CONFIG } from '@/lib/config'
import { ArrowLeft, AlertTriangle, FileText, CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Términos y Condiciones',
  description: 'Términos y condiciones de uso y contratación de servicios de desarrollo web, asistentes de WhatsApp y automatizaciones con IA de isJuanDev.',
  alternates: {
    canonical: 'https://www.isjuandev.com/terminos',
  },
  openGraph: {
    title: 'Términos y Condiciones | isJuanDev',
    description: 'Condiciones de contratación y uso de servicios de desarrollo web y automatizaciones con IA.',
    url: 'https://www.isjuandev.com/terminos',
  },
}

export default function TerminosPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/25">
      <Navigation />

      <main id="contenido" tabIndex={-1} className="container mx-auto px-6 lg:px-8 py-16 max-w-4xl">
        <Link 
          href="/" 
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver al Inicio
        </Link>

        {/* Banner de Aviso de Revisión Legal */}
        <div className="p-4 sm:p-5 rounded-xl border border-primary/40 bg-primary/10 text-foreground text-xs sm:text-sm leading-relaxed mb-10 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 shrink-0 text-foreground mt-0.5" />
          <div>
            <strong className="font-semibold block text-foreground mb-1">
              AVISO DE REVISIÓN LEGAL PENDIENTE (TODO)
            </strong>
            El presente documento constituye una versión base para los términos y condiciones de contratación de servicios de desarrollo de software y consultoría tecnológica. Se encuentra sujeto a revisión y validación legal definitiva antes de su entrada en vigor vinculante.
          </div>
        </div>

        <div className="space-y-4 mb-12">
          <div className="text-[0.95rem] font-semibold text-primary">
            Condiciones de Contratación &amp; Uso
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground">
            Términos y Condiciones de Servicio
          </h1>
          <p className="text-sm text-muted-foreground">
            Última actualización referencial: Diciembre 2026 · Versión preliminar
          </p>
        </div>

        <div className="prose prose-invert max-w-none space-y-8 text-sm sm:text-base text-muted-foreground leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground">
              1. Objeto del Servicio
            </h2>
            <p>
              isJuanDev, liderado por el desarrollador de software Juan Diego García Castaño, ofrece servicios especializados de diseño y desarrollo de sitios web de alta conversión, asistentes automáticos de WhatsApp con inteligencia artificial, integración de flujos operativos con n8n y arquitecturas de software a medida.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground">
              2. Esquema de Pago y Plazos de Ejecución
            </h2>
            <p>
              Los precios se expresan en pesos colombianos. Los acuerdos anteriores conservan las condiciones pactadas.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Se paga el 50 % al iniciar y el 50 % al entregar. Se incluyen dos rondas de ajustes.</li>
              <li>La web incluye dominio .com a nombre del cliente y alojamiento estándar por un año. El mantenimiento es opcional.</li>
              <li>El asistente se factura mensualmente desde su activación con una permanencia mínima de tres meses.</li>
              <li>
                <strong className="text-foreground">Medios de pago:</strong> Los pagos se realizan por transferencia bancaria o mediante un enlace de pago enviado por isJuanDev. Las mensualidades no se debitan de forma automática: cada mes se pagan con una transferencia o con el enlace de pago que isJuanDev envía al cliente.
              </li>
            </ul>
            <p className="pt-2">
              <strong className="text-foreground">Pago de mensualidades, plazo de gracia y mora:</strong>
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-foreground">Ciclo y fecha de pago:</strong> Las mensualidades se pagan por adelantado, en ciclos de 30 días contados desde la fecha de entrega del servicio o desde el inicio del plan, según corresponda. isJuanDev enviará al cliente los datos de transferencia o el enlace de pago con al menos 3 días de anticipación a la fecha de corte.
              </li>
              <li>
                <strong className="text-foreground">Plazo de gracia:</strong> Si el pago no se recibe en la fecha de corte, el cliente cuenta con un plazo de gracia de 5 días calendario durante el cual el servicio continúa sin interrupción.
              </li>
              <li>
                <strong className="text-foreground">Suspensión:</strong> Vencido el plazo de gracia sin que se haya recibido el pago, isJuanDev podrá suspender los servicios mensuales: monitoreo, ajustes, soporte y el funcionamiento del asistente de WhatsApp. La suspensión no afecta los entregables ya pagados ni la propiedad del código y de la página web que el cliente haya comprado.
              </li>
              <li>
                <strong className="text-foreground">Reactivación:</strong> El cliente puede reactivar el servicio pagando el ciclo vencido. isJuanDev lo reactivará dentro de 1 día hábil tras confirmar el pago, sin cobro adicional por reconexión.
              </li>
              <li>
                <strong className="text-foreground">Terminación por falta de pago:</strong> Si transcurren 30 días desde la suspensión sin pago, el plan mensual se entenderá cancelado. isJuanDev conservará la configuración del cliente durante 30 días adicionales y, pasado ese plazo, podrá eliminarla. Antes de eso, el cliente puede solicitar una copia de sus datos y configuraciones.
              </li>
              <li>
                <strong className="text-foreground">Cancelación voluntaria:</strong> El cliente puede cancelar notificando antes de su siguiente fecha de corte; la cancelación aplica a partir del siguiente ciclo. Si cancela el asistente antes de cumplir la permanencia mínima de 3 meses, deberá pagar los meses restantes hasta completarla.
              </li>
              <li>
                Al cancelar el asistente se entrega una exportación de prospectos. Al terminar el mantenimiento se facilitan los accesos para transferir el dominio.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground">
              3. Propiedad Intelectual y Código Entregado
            </h2>
            <p>
              Una vez pagado el valor total del proyecto:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>El cliente adquiere la titularidad total sobre el código fuente, flujos de trabajo e interfaces desarrolladas para su solución.</li>
              <li>No existen tarifas mensuales forzadas por licenciamiento de código propietario.</li>
              <li>Las credenciales de despliegue, repositorios y accesos a bases de datos se entregan en su totalidad al cliente o su equipo técnico.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground">
              4. Servicios y Costos de Terceros
            </h2>
            <p>
              El cliente reconoce que ciertos servicios complementarios dependen de proveedores tecnológicos de infraestructura ajenos a isJuanDev:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Costos de consumo de la API oficial de WhatsApp (Meta / Cloud API / BSP).</li>
              <li>Renovación del dominio y alojamiento después del primer año, salvo si hay mantenimiento contratado.</li>
              <li>Consumo de IA que exceda los límites definidos en la cotización.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground">
              5. Limitación de Responsabilidad
            </h2>
            <p>
              isJuanDev diseña e implementa soluciones con altos estándares de ingeniería y buenas prácticas de seguridad. Sin embargo, no se hace responsable por caídas generales de servicios de terceros (interrupciones globales de Meta, OpenAI, Vercel o proveedores DNS), ni por modificaciones o alteraciones al código realizadas por personas ajenas al equipo de isJuanDev tras la entrega final.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground">
              6. Canales de Contacto
            </h2>
            <p>
              Para cualquier consulta o solicitud relativa a los presentes Términos, comunícate a través del correo{' '}
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-primary underline underline-offset-4 hover:text-foreground">
                {SITE_CONFIG.email}
              </a>{' '}
              o mediante el canal de WhatsApp habilitado en{' '}
              <a href="https://www.isjuandev.com" className="text-primary underline underline-offset-4 hover:text-foreground">
                www.isjuandev.com
              </a>.
            </p>
          </section>
        </div>
      </main>
    </div>
  )
}
