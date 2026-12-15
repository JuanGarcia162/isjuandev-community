/**
 * Fuente única de precios (propuesta 2027).
 * Todo lo que muestre un precio — home, páginas de servicio, FAQ, JSON-LD, formulario de
 * contacto y public/llms.txt — debe salir de este archivo.
 */

export const TASA_COP_USD = 3300

export const RATE_NOTE = 'USD referencial a una tasa de 3.300 COP/USD. El cobro se realiza en COP.'

export function calcUsd(cop: number): number {
  return Math.round(cop / TASA_COP_USD)
}

export function formatCop(amount: number): string {
  return `$${amount.toLocaleString('es-CO')} COP`
}

/** Versión corta para tarjetas: "$850.000" */
export function formatCopShort(amount: number): string {
  return `$${amount.toLocaleString('es-CO')}`
}

export function formatUsdRef(amount: number): string {
  return `~$${calcUsd(amount)} USD ref.`
}

export function formatPriceString(cop: number): string {
  return `${formatCop(cop)} / ${formatUsdRef(cop)}`
}

export const MIN_COMMITMENT_MONTHS = 3

export const COMMITMENT_NOTE = `Permanencia mínima de ${MIN_COMMITMENT_MONTHS} meses; después, mes a mes avisando antes del siguiente ciclo.`

export const ANNUAL_NOTE = 'Paga el año completo y recibe 2 meses gratis (10 meses de 12).'

export const GUARANTEE_NOTE = 'Si en la entrega algo no funciona como lo acordamos, lo corrijo sin costo.'

// ── Mensualidades ──────────────────────────────────────────────────────────

export interface SubscriptionTier {
  id: 'esencial' | 'crecimiento' | 'pro'
  name: string
  highlight: boolean
  priceCop: number
  annualCop: number
  description: string
  features: string[]
  note: string
}

function tier(t: Omit<SubscriptionTier, 'annualCop'>): SubscriptionTier {
  return { ...t, annualCop: t.priceCop * 10 }
}

export const SUBSCRIPTION_TIERS: SubscriptionTier[] = [
  tier({
    id: 'esencial',
    name: 'Esencial',
    highlight: false,
    priceCop: 79000,
    description: 'Tu web siempre al día y segura, sin preocuparte por lo técnico.',
    features: [
      'Hosting y renovación del dominio .com',
      'Cambios menores de textos, fotos y enlaces',
      'Monitoreo de disponibilidad y certificado SSL',
      'Soporte por WhatsApp y correo',
    ],
    note: `Opcional si compraste tu web. Obligatorio en web por suscripción: ${COMMITMENT_NOTE}`,
  }),
  tier({
    id: 'crecimiento',
    name: 'Crecimiento',
    highlight: true,
    priceCop: 169000,
    description: 'Tu asistente de WhatsApp funcionando y mejorando cada mes.',
    features: [
      'Todo lo del plan Esencial',
      'Monitoreo del asistente y ajuste de respuestas',
      'Consumo del modelo de IA incluido (uso razonable)',
      'Reporte mensual: consultas atendidas y citas agendadas',
      'Soporte prioritario por WhatsApp',
    ],
    note: `Va con el asistente de WhatsApp. ${COMMITMENT_NOTE}`,
  }),
  tier({
    id: 'pro',
    name: 'Pro',
    highlight: false,
    priceCop: 390000,
    description: 'Para negocios que quieren seguir mejorando cada mes.',
    features: [
      'Todo lo del plan Crecimiento',
      '1 mejora o flujo nuevo cada mes',
      'Campañas para reactivar clientes por WhatsApp',
      'Revisión mensual de resultados contigo (30 min)',
    ],
    note: COMMITMENT_NOTE,
  }),
]

export function getTier(id: SubscriptionTier['id']): SubscriptionTier {
  const found = SUBSCRIPTION_TIERS.find((t) => t.id === id)
  if (!found) throw new Error(`Tier desconocido: ${id}`)
  return found
}

const ESENCIAL = getTier('esencial').priceCop
const CRECIMIENTO = getTier('crecimiento').priceCop

// ── Paquetes principales ──────────────────────────────────────────────────

export type BillingMode = 'oneTime' | 'subscription'

export interface PackagePrice {
  /** Pago inicial (instalación o compra) */
  setupCop: number
  /** Mensualidad, si aplica */
  monthlyCop?: number
  /** Cómo leer la mensualidad: "opcional", "desde el mes 3"… */
  monthlyLabel?: string
  /** Condiciones de pago en una frase */
  terms: string
}

export interface Package {
  id: 'arranque' | 'crecimiento' | 'asistente'
  name: string
  forWho: string
  description: string
  timeframe: string
  highlight: boolean
  oneTime: PackagePrice
  /** Solo los paquetes con web tienen modalidad mensual con opción de compra */
  subscription?: PackagePrice & { buyoutCop: number }
  includes: string[]
  notIncluded?: string[]
  ctaText: string
  whatsappMessage: string
  servicePath: string
}

export const PACKAGES: Package[] = [
  {
    id: 'arranque',
    name: 'Arranque',
    forWho: 'Para negocios que todavía no tienen web o tienen una que no les trae mensajes.',
    description: 'Una página clara y rápida, hecha para el celular, con un botón que lleva directo a tu WhatsApp.',
    timeframe: 'Lista en 2 a 3 días',
    highlight: false,
    oneTime: {
      setupCop: 850000,
      monthlyCop: ESENCIAL,
      monthlyLabel: 'opcional',
      terms: 'Pago único al iniciar. Dominio .com y hosting incluidos el primer año.',
    },
    subscription: {
      setupCop: 290000,
      monthlyCop: ESENCIAL,
      terms: `Incluye hosting y dominio mientras dure el plan. ${COMMITMENT_NOTE}`,
      buyoutCop: 850000,
    },
    includes: [
      'Página única con tu marca, textos y fotos',
      'Botón directo a tu WhatsApp',
      'Formulario que llega a tu correo',
      'Hecha primero para celular',
      'Dominio .com a tu nombre',
      '1 ronda de ajustes',
    ],
    notIncluded: ['Páginas adicionales ni asistente de WhatsApp'],
    ctaText: 'Quiero mi web',
    whatsappMessage: '¡Hola Juan! Me interesa el paquete Arranque (mi web).',
    servicePath: '/servicios/paginas-web',
  },
  {
    id: 'crecimiento',
    name: 'Crecimiento',
    forWho: 'Para negocios que quieren que la web traiga clientes y el asistente los atienda.',
    description: 'Una web completa conectada a un asistente de WhatsApp con IA que responde, cotiza y agenda 24/7.',
    timeframe: 'Listo en 7 días',
    highlight: true,
    oneTime: {
      setupCop: 2290000,
      monthlyCop: CRECIMIENTO,
      monthlyLabel: 'desde el mes 3',
      terms: '50% al iniciar y 50% al entregar. Los 2 primeros meses del plan Crecimiento van incluidos.',
    },
    subscription: {
      setupCop: 990000,
      monthlyCop: 259000,
      terms: `Incluye el plan Crecimiento. ${COMMITMENT_NOTE}`,
      buyoutCop: 2290000,
    },
    includes: [
      'Web completa de varias secciones con textos de venta',
      'Asistente de WhatsApp con IA 24/7',
      'Agenda citas en tu Google Calendar',
      'Te pasa la conversación cuando un cliente quiere hablar contigo',
      'Prospectos ordenados en Sheets o tu CRM',
      'Reporte mensual de resultados',
    ],
    ctaText: 'Quiero el paquete Crecimiento',
    whatsappMessage: '¡Hola Juan! Me interesa el paquete Crecimiento (web + asistente de WhatsApp).',
    servicePath: '/servicios/asistente-whatsapp-ia',
  },
  {
    id: 'asistente',
    name: 'Asistente',
    forWho: 'Para negocios que ya tienen web o redes y quieren responder al instante.',
    description: 'Un asistente de WhatsApp con IA que contesta con tu información, agenda y filtra curiosos.',
    timeframe: 'Listo en 3 a 5 días',
    highlight: false,
    oneTime: {
      setupCop: 590000,
      monthlyCop: CRECIMIENTO,
      monthlyLabel: 'plan Crecimiento',
      terms: `50% al iniciar y 50% al entregar. ${COMMITMENT_NOTE}`,
    },
    includes: [
      'Responde en segundos, de día y de noche',
      'Solo usa la información que tú apruebas',
      'Agenda citas en tu Google Calendar',
      'Te pasa la conversación en los casos clave',
      'Capacitación en video para tu equipo',
    ],
    notIncluded: ['El costo de uso de la API de WhatsApp (lo pagas directo al proveedor)'],
    ctaText: 'Quiero mi asistente',
    whatsappMessage: '¡Hola Juan! Me interesa el paquete Asistente de WhatsApp.',
    servicePath: '/servicios/asistente-whatsapp-ia',
  },
]

export function getPackage(id: Package['id']): Package {
  const found = PACKAGES.find((p) => p.id === id)
  if (!found) throw new Error(`Paquete desconocido: ${id}`)
  return found
}

/** Precio que se muestra para un paquete según la modalidad elegida. */
export function packagePrice(pkg: Package, mode: BillingMode): PackagePrice {
  return mode === 'subscription' && pkg.subscription ? pkg.subscription : pkg.oneTime
}

// ── Ofertas fuera de los paquetes ─────────────────────────────────────────

export const WEB_COMPLETA = {
  title: 'Web completa',
  description: 'Una web de varias secciones con textos de venta y tu dominio .com, para cuando una sola página se queda corta.',
  timeframe: 'Lista en 5 a 7 días',
  oneTimeCop: 1650000,
  subscription: { setupCop: 790000, monthlyCop: ESENCIAL, buyoutCop: 1650000 },
}

export const CUSTOM_AUDIT = {
  title: 'Auditoría de procesos',
  priceCop: 200000,
  description: 'Antes de construir, entiendo cómo trabaja tu equipo y dónde se pierde el tiempo. Si avanzas con el proyecto, se descuenta del total.',
  deliverables: [
    'Mapa de tus procesos actuales',
    'Tareas manuales y cuellos de botella detectados',
    'Alcance priorizado, plan de entregas y presupuesto cerrado',
  ],
}

export const CUSTOM_SYSTEM = {
  title: 'Sistemas a medida y CRM',
  priceCop: 3200000,
  priceDisplay: `Desde ${formatCop(3200000)}`,
  description: 'Pagos con Wompi, PSE o Stripe, CRM, portales privados y automatización con n8n. Presupuesto cerrado según lo que necesitas.',
  deliverables: [
    'Primera versión funcionando en semanas, no en meses',
    'Avances y ajustes durante el desarrollo',
    'Integración con tus herramientas y pasarelas de pago',
  ],
}

// ── Derivados ─────────────────────────────────────────────────────────────

/** El precio de entrada más bajo de todo el catálogo (web por suscripción). */
export const ENTRY_SETUP_COP = Math.min(
  ...PACKAGES.flatMap((p) => [p.oneTime.setupCop, p.subscription?.setupCop ?? Infinity])
)

/** Cuánto ahorra Crecimiento frente a comprar sus piezas por separado. */
export const CRECIMIENTO_SAVINGS_COP = (() => {
  const separate = WEB_COMPLETA.oneTimeCop + getPackage('asistente').oneTime.setupCop + CRECIMIENTO * 2
  return separate - getPackage('crecimiento').oneTime.setupCop
})()

/** Filas de la tabla comparativa: qué incluye cada paquete. */
export const COMPARISON_ROWS: { label: string; included: Record<Package['id'], boolean | string> }[] = [
  { label: 'Web para celular con botón a WhatsApp', included: { arranque: true, crecimiento: true, asistente: false } },
  { label: 'Páginas', included: { arranque: '1', crecimiento: 'Varias secciones', asistente: false } },
  { label: 'Dominio .com a tu nombre', included: { arranque: true, crecimiento: true, asistente: false } },
  { label: 'Asistente de WhatsApp con IA 24/7', included: { arranque: false, crecimiento: true, asistente: true } },
  { label: 'Agenda en Google Calendar', included: { arranque: false, crecimiento: true, asistente: true } },
  { label: 'Reporte mensual de resultados', included: { arranque: false, crecimiento: true, asistente: true } },
  { label: 'Entrega', included: { arranque: '2–3 días', crecimiento: '7 días', asistente: '3–5 días' } },
]
