import {
  CUSTOM_AUDIT,
  CUSTOM_SYSTEM,
  WEB_COMPLETA,
  formatCopShort,
  getPackage,
  getTier,
} from '@/lib/data/pricing'

/** Contenido de las páginas /servicios/*. Los precios salen de pricing.ts. */
export interface ServicePageData {
  slug: string
  /** Título SEO (sin la marca; el layout agrega "| IsJuanDev") */
  seoTitle: string
  seoDescription: string
  eyebrow: string
  h1: string
  intro: string
  priceLabel: string
  priceNote: string
  benefits: { title: string; text: string }[]
  includes: string[]
  faqs: { question: string; answer: string }[]
  whatsappMessage: string
  ctaText: string
}

const arranque = getPackage('arranque')
const crecimiento = getPackage('crecimiento')
const asistente = getPackage('asistente')
const tCrecimiento = getTier('crecimiento')

export const SERVICES: Record<string, ServicePageData> = {
  'paginas-web': {
    slug: 'paginas-web',
    seoTitle: 'Diseño de páginas web para negocios en Colombia',
    seoDescription: `Páginas web rápidas, hechas para el celular y conectadas a tu WhatsApp. Desde ${formatCopShort(arranque.oneTime.setupCop)} COP en pago único o ${formatCopShort(arranque.subscription!.setupCop)} + mensualidad. Lista en 2 a 7 días.`,
    eyebrow: 'Páginas web',
    h1: 'Una página web que hace que te escriban por WhatsApp.',
    intro: 'Tu cliente te encuentra en Google o Instagram, abre tu web desde el celular y en 5 segundos entiende qué vendes, cuánto cuesta y cómo escribirte. Eso es lo que construyo.',
    priceLabel: `Desde ${formatCopShort(arranque.oneTime.setupCop)}`,
    priceNote: `Pago único, o ${formatCopShort(arranque.subscription!.setupCop)} + ${formatCopShort(arranque.subscription!.monthlyCop!)}/mes con opción de compra. Web completa: ${formatCopShort(WEB_COMPLETA.oneTimeCop)}.`,
    benefits: [
      { title: 'Rápida en el celular', text: 'Abre en segundos aunque la señal sea mala. Si tarda, el cliente se va.' },
      { title: 'Precios claros', text: 'Muestra lo que vendes y cuánto cuesta, para que te escriban clientes listos para comprar.' },
      { title: 'WhatsApp a un toque', text: 'El botón está siempre visible y abre el chat con un mensaje ya escrito.' },
    ],
    includes: [...arranque.includes, 'Dominio .com y hosting el primer año (pago único)'],
    faqs: [
      {
        question: '¿Cuánto cuesta una página web para mi negocio?',
        answer: `Una página única (paquete Arranque) cuesta ${formatCopShort(arranque.oneTime.setupCop)} COP en pago único. Si prefieres empezar con menos, son ${formatCopShort(arranque.subscription!.setupCop)} COP y ${formatCopShort(arranque.subscription!.monthlyCop!)} COP al mes, con opción de compra. Una web completa de varias secciones cuesta ${formatCopShort(WEB_COMPLETA.oneTimeCop)} COP.`,
      },
      {
        question: '¿En cuánto tiempo está lista?',
        answer: 'La página única está lista en 2 a 3 días hábiles; la web completa, en 5 a 7 días.',
      },
      {
        question: '¿El dominio queda a mi nombre?',
        answer: 'Sí. El dominio .com se registra a tu nombre y en pago único la web es tuya desde la entrega.',
      },
    ],
    whatsappMessage: arranque.whatsappMessage,
    ctaText: 'Quiero mi página web',
  },
  'asistente-whatsapp-ia': {
    slug: 'asistente-whatsapp-ia',
    seoTitle: 'Chatbot de WhatsApp con IA para negocios',
    seoDescription: `Asistente de WhatsApp con inteligencia artificial que responde en segundos, cotiza y agenda citas 24/7 con tu información. Instalación ${formatCopShort(asistente.oneTime.setupCop)} COP + ${formatCopShort(tCrecimiento.priceCop)}/mes.`,
    eyebrow: 'Asistente de WhatsApp con IA',
    h1: 'Un asistente que responde tu WhatsApp mientras duermes.',
    intro: 'Contesta en segundos con tus precios y horarios, agenda citas en tu Google Calendar y te pasa la conversación cuando un cliente quiere hablar contigo. Solo usa la información que tú apruebas.',
    priceLabel: `${formatCopShort(asistente.oneTime.setupCop)} + ${formatCopShort(tCrecimiento.priceCop)}/mes`,
    priceNote: `Instalación más plan Crecimiento. Con web incluida: paquete Crecimiento desde ${formatCopShort(crecimiento.oneTime.setupCop)}.`,
    benefits: [
      { title: 'Responde en segundos', text: 'De día y de noche, también fines de semana y festivos.' },
      { title: 'Agenda sin cruces', text: 'Ofrece los horarios libres y deja la cita en tu Google Calendar.' },
      { title: 'Tú sigues al mando', text: 'Cuando hace falta una persona, te pasa la conversación con el contexto.' },
    ],
    includes: [...asistente.includes, ...tCrecimiento.features.slice(1, 4)],
    faqs: [
      {
        question: '¿Cuánto cuesta un chatbot de WhatsApp con IA?',
        answer: `La instalación cuesta ${formatCopShort(asistente.oneTime.setupCop)} COP y el plan Crecimiento ${formatCopShort(tCrecimiento.priceCop)} COP al mes, con permanencia mínima de 3 meses. La mensualidad cubre el monitoreo, los ajustes, el consumo de IA y un reporte mensual.`,
      },
      {
        question: '¿Puede inventar respuestas?',
        answer: 'Responde solo con la información que tú apruebas. Si no sabe algo, te pasa la conversación en lugar de improvisar.',
      },
      {
        question: '¿Necesito WhatsApp Business?',
        answer: 'Sí. Te ayudo a configurarlo. El costo de uso de la API de WhatsApp lo pagas directo al proveedor.',
      },
    ],
    whatsappMessage: asistente.whatsappMessage,
    ctaText: 'Quiero mi asistente',
  },
  'automatizacion-n8n': {
    slug: 'automatizacion-n8n',
    seoTitle: 'Automatización de procesos con n8n e IA',
    seoDescription: `Conecto tu WhatsApp, pagos, CRM y hojas de cálculo con flujos en n8n e inteligencia artificial para quitarte tareas repetitivas. Empieza con una auditoría de procesos de ${formatCopShort(CUSTOM_AUDIT.priceCop)} COP.`,
    eyebrow: 'Automatización con n8n',
    h1: 'Deja de copiar y pegar datos entre herramientas.',
    intro: 'Conecto tus canales de venta, pagos y registros para que la información viaje sola: un prospecto entra por WhatsApp y aparece en tu CRM, un pago se confirma y el cliente recibe su correo.',
    priceLabel: `Auditoría ${formatCopShort(CUSTOM_AUDIT.priceCop)}`,
    priceNote: `Se descuenta si avanzas con el proyecto. Proyectos desde ${formatCopShort(CUSTOM_SYSTEM.priceCop)}.`,
    benefits: [
      { title: 'Menos tareas manuales', text: 'Lo que hoy haces a mano cada día, sucede solo.' },
      { title: 'Sin datos perdidos', text: 'Cada prospecto y cada pago quedan registrados en un solo lugar.' },
      { title: 'A tu nombre', text: 'Los flujos y las cuentas quedan en tus herramientas, no en las mías.' },
    ],
    includes: [
      'Prospectos de WhatsApp directo a Notion, Sheets o tu CRM',
      'Calificación automática de prospectos con IA',
      'Pagos con Wompi, PSE o Stripe con confirmación inmediata',
      'Avisos automáticos por correo a tu equipo',
      ...CUSTOM_AUDIT.deliverables,
    ],
    faqs: [
      {
        question: '¿Qué es n8n?',
        answer: 'Es una herramienta para conectar aplicaciones y automatizar tareas. Puede correr en tu propio servidor, así que tus datos no dependen de un tercero.',
      },
      {
        question: '¿Cuánto cuesta automatizar un proceso?',
        answer: `Empiezo con una auditoría de ${formatCopShort(CUSTOM_AUDIT.priceCop)} COP para entender tu operación y darte un presupuesto cerrado. Si avanzas, ese valor se descuenta. Los proyectos arrancan en ${formatCopShort(CUSTOM_SYSTEM.priceCop)} COP.`,
      },
    ],
    whatsappMessage: '¡Hola Juan! Me gustaría evaluar una automatización con n8n para mi negocio.',
    ctaText: 'Evaluar mi caso',
  },
  'sistemas-a-medida': {
    slug: 'sistemas-a-medida',
    seoTitle: 'Desarrollo de software a medida y CRM',
    seoDescription: `Sistemas a medida, CRM, portales privados y pagos en línea para negocios que ya crecieron. Presupuesto cerrado desde ${formatCopShort(CUSTOM_SYSTEM.priceCop)} COP.`,
    eyebrow: 'Sistemas a medida',
    h1: 'Software hecho para cómo trabaja tu negocio.',
    intro: 'Cuando las hojas de cálculo y las herramientas genéricas se quedan cortas, construyo el sistema que necesitas: un CRM, un portal para tus clientes o una plataforma con pagos en línea.',
    priceLabel: CUSTOM_SYSTEM.priceDisplay.replace(' COP', ''),
    priceNote: 'Presupuesto cerrado según el alcance, después de una auditoría de procesos.',
    benefits: [
      { title: 'Primera versión en semanas', text: 'Entregas cortas para que uses el sistema pronto y lo mejoremos con uso real.' },
      { title: 'Se integra con lo que tienes', text: 'Pasarelas de pago, WhatsApp, correo y tus hojas de cálculo.' },
      { title: 'El código es tuyo', text: 'Todo queda en tus cuentas y repositorios.' },
    ],
    includes: [...CUSTOM_SYSTEM.deliverables, ...CUSTOM_AUDIT.deliverables],
    faqs: [
      {
        question: '¿Cuánto cuesta un sistema a medida?',
        answer: `Los proyectos arrancan en ${formatCopShort(CUSTOM_SYSTEM.priceCop)} COP. El valor exacto sale de una auditoría de procesos de ${formatCopShort(CUSTOM_AUDIT.priceCop)} COP, que se descuenta si avanzamos.`,
      },
      {
        question: '¿Qué tecnologías usas?',
        answer: 'Next.js, TypeScript, Supabase o PostgreSQL y n8n para automatizaciones. Elijo según tu caso, priorizando que sea fácil de mantener.',
      },
    ],
    whatsappMessage: '¡Hola Juan! Quiero evaluar un sistema a medida para mi negocio.',
    ctaText: 'Contarte mi proyecto',
  },
}

export const SERVICE_SLUGS = Object.keys(SERVICES)
