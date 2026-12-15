export const formatCopShort = (value: number) => '$' + value.toLocaleString('es-CO')
export const formatCop = (value: number) => formatCopShort(value) + ' COP'

export const maintenance = 89000
export const assistantMonthly = 199000
export const automation = 490000
export const CUSTOM_AUDIT = {
  priceCop: 250000,
  deliverables: ['Mapa de procesos', 'Tareas prioritarias', 'Presupuesto cerrado'],
}
export const CUSTOM_SYSTEM = {
  title: 'Software a medida',
  priceCop: 3500000,
  deliverables: ['Plan de entregas', 'Integración con tus herramientas', 'Pruebas con tu equipo'],
}

const professional = [
  'Hasta 5 páginas',
  'Redacción comercial',
  'SEO técnico completo',
  'Formulario de contacto',
]
export const assistant = {
  name: 'Asistente de WhatsApp con IA',
  setup: 690000,
  monthly: assistantMonthly,
  includes: [
    'Respuestas con tus precios y horarios',
    'Reservas en Google Calendar',
    'Ajustes y monitoreo',
    'Reporte mensual',
  ],
  whatsappMessage: 'Hola Juan, quiero conectar un asistente a mi WhatsApp.',
}

export const packages = [
  {
    name: 'Web Esencial',
    setup: 890000,
    monthly: 0,
    days: '3–5',
    description: 'Para presentar tu negocio y recibir consultas por WhatsApp.',
    includes: ['Una página', 'Textos de presentación', 'SEO técnico básico'],
  },
  {
    name: 'Web Profesional',
    setup: 1690000,
    monthly: 0,
    days: '7–10',
    description: 'Para explicar cada servicio y recibir solicitudes de cotización.',
    includes: professional,
  },
  {
    name: 'Negocio Automatizado',
    setup: 2490000,
    monthly: assistantMonthly,
    days: '10–15',
    description: 'Para responder consultas y reservar citas aunque estés ocupado.',
    includes: ['Todo lo de Web Profesional', assistant.name, ...assistant.includes],
  },
]
export const [essential, pro, combined] = packages
export const extras = [
  [assistant.name, formatCopShort(assistant.setup) + ' + ' + formatCopShort(assistant.monthly) + '/mes'],
  ['Mantenimiento web opcional', formatCopShort(maintenance) + '/mes'],
  ['Automatización individual', 'Desde ' + formatCopShort(automation)],
  ['Auditoría avanzada de procesos', formatCopShort(CUSTOM_AUDIT.priceCop)],
  [CUSTOM_SYSTEM.title, 'Desde ' + formatCopShort(CUSTOM_SYSTEM.priceCop)],
]
