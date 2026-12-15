export interface Project {
  id: number
  title: string
  subtitle?: string
  description: string
  image: string
  category: string
  tags: string[]
  demo: string
  code: string
  stream: boolean
  role?: string
  status?: string
  /** Resultados medidos y verificables. Solo se muestran si existen; no inventar cifras. */
  metrics?: { label: string; value: string }[]
}

import { essential, pro, combined, assistant, maintenance, formatCop } from '@/lib/data/pricing'

export interface FAQItem {
  question: string
  answer: string
}

export interface BlogPost {
  id: number
  slug: string
  title: string
  excerpt: string
  image: string
  category: string
  tags: string[]
  readTime: number
  date: string
  featured: boolean
  body: string
}

export interface Tip {
  id: number
  title: string
  description: string
  category: string
  code: string | null
}

export const faqs: FAQItem[] = [
  {
    question: '¿En cuánto tiempo está lista mi web o mi asistente?',
    answer: `Web Esencial tarda ${essential.days} días hábiles, Web Profesional ${pro.days} y Negocio Automatizado ${combined.days}. El plazo empieza al recibir el contenido. Para un asistente independiente acordamos la fecha según las integraciones.`,
  },
  {
    question: '¿Necesito saber de tecnología para usarlo?',
    answer:
      'No. Todo queda pensado para que tú o tu equipo lo manejen desde WhatsApp, Google Calendar o una hoja de cálculo. En la entrega te muestro cómo funciona y te dejo videos cortos de uso.',
  },
  {
    question: '¿Cómo se paga?',
    answer:
      'Pagas el 50 % al empezar y el resto al entregar. Incluyo dos rondas de ajustes. Puedes pagar por transferencia o con un enlace de pago.',
  },
  {
    question: '¿La web es mía? ¿Tengo que pagar todos los meses?',
    answer: `La web es tuya al completar el pago. Incluyo el dominio .com y el alojamiento estándar el primer año. Después puedes renovarlos por tu cuenta o contratar mantenimiento por ${formatCop(maintenance)} al mes, con renovaciones incluidas.`,
  },
  {
    question: '¿Por qué el asistente de WhatsApp tiene mensualidad?',
    answer: `La instalación independiente cuesta ${formatCop(assistant.setup)}. Desde la activación pagas ${formatCop(assistant.monthly)} al mes durante un mínimo de tres meses por monitoreo, ajustes y reportes. La cotización detalla los límites de IA y los cargos externos de WhatsApp. Después puedes cancelar antes del siguiente ciclo y pedir una exportación de tus prospectos.`,
  },
  {
    question: '¿Qué pasa si me atraso con la mensualidad?',
    answer:
      'Tienes cinco días de gracia. Si el pago sigue pendiente, pauso el servicio mensual. Al ponerte al día, lo reactivo el siguiente día hábil.',
  },
  {
    question: '¿Y si en la entrega algo no queda como acordamos?',
    answer:
      'Lo corrijo sin costo. Antes de empezar dejamos por escrito qué incluye tu paquete, y en la entrega lo probamos juntos con casos reales.',
  },
  {
    question: 'Ya tengo web en WordPress, Wix o Shopify. ¿Sirve?',
    answer: `Sí. Puedo conectar el asistente de WhatsApp a tu web actual sin rehacerla. Si tu web es lenta o no te trae mensajes, te propongo una nueva: la web completa sola cuesta ${formatCop(pro.setup)}.`,
  },
  {
    question: '¿Por qué contigo y no con una agencia?',
    answer:
      'Conmigo hablas directo con quien diseña y programa, con más de 8 años de experiencia: respuestas rápidas y foco en que la inversión se recupere.',
  },
]

export const projects: Project[] = [
  // ── Soluciones de Alto Impacto ─────────────────────────────────────────────
  {
    id: 1,
    title: 'NexoBite',
    subtitle: 'Chatbots con IA y automatización de ventas en WhatsApp',
    description:
      'Ecosistema de atención comercial y chatbots con IA para WhatsApp. Diseñado para responder consultas en segundos, filtrar clientes calificados y agendar citas o pedidos automáticamente sin intervención manual.',
    image: '/proyectos/nexobite.png',
    category: 'Automatizaciones con IA',
    tags: ['Next.js 16', 'n8n', 'WhatsApp API', 'DeepSeek', 'TypeScript'],
    demo: 'https://nexobite.com',
    code: 'https://github.com/isjuandev/nexobite',
    stream: false,
    role: 'Arquitectura & FullStack',
    status: 'Producción',
  },
  {
    id: 2,
    title: 'Auditor Web Multimodal con IA',
    subtitle: 'Diagnóstico visual y técnico para detección de fugas de conversión',
    description:
      'Motor inteligente automatizado con n8n que toma capturas de pantalla de sitios web con Chromium headless, procesa el diseño visual con DeepSeek Vision y analiza elementos de conversión (WhatsApp, formularios, legibilidad móvil), generando un informe accionable en Notion y un guion de video en 30 segundos.',
    image: '/proyectos/generic.png',
    category: 'Automatizaciones con IA',
    tags: ['n8n', 'DeepSeek Vision', 'Browserless', 'Notion API'],
    demo: 'https://www.isjuandev.com/#auditoria',
    code: '#',
    stream: false,
    role: 'Lead Architect',
    status: 'Producción',
  },
  {
    id: 3,
    title: 'EA-RIF',
    subtitle: 'Plataforma de rifas digitales — Club Élite',
    description:
      'Venta de entradas (números) de rifa digital: pago con MercadoPago o métodos manuales (WhatsApp, Nequi, Daviplata) y ganadores con la Lotería de Boyacá. Next.js + Supabase + Resend.',
    image: '/proyectos/eliteclub.png',
    category: 'Aplicaciones Web',
    tags: ['Next.js', 'TypeScript', 'MercadoPago', 'Supabase'],
    demo: 'https://ea-rif.vercel.app',
    code: 'https://github.com/isjuandev/ea-rif',
    stream: false,
    role: 'FullStack',
    status: 'Producción',
  },
  {
    id: 4,
    title: 'ViralyShop',
    subtitle: 'Landing de venta (funnel) para dropshipping',
    description:
      'Landing de venta con pago contra entrega, carrito y secciones de conversión para dropshipping. React + Vite + shadcn.',
    image: '/proyectos/viralyshop.png',
    category: 'Aplicaciones Web',
    tags: ['React', 'Vite', 'shadcn', 'Funnel'],
    demo: 'https://viralyshop.vercel.app',
    code: 'https://github.com/isjuandev/viralyshop',
    stream: false,
    role: 'FullStack',
    status: 'Producción',
  },
  {
    id: 5,
    title: 'CRM NexoBite (Frontend)',
    subtitle: 'CRM para gestión comercial',
    description: 'Interfaz del sistema CRM de NexoBite para gestionar clientes, oportunidades y ventas.',
    image: '/proyectos/generic.png',
    category: 'Aplicaciones Web',
    tags: ['Next.js', 'TypeScript', 'CRM'],
    demo: 'https://crm-front-nexobite.vercel.app',
    code: 'https://github.com/isjuandev/crm-front-nexobite',
    stream: false,
    role: 'Frontend',
    status: 'Producción',
  },
  {
    id: 6,
    title: 'IEJMO',
    description:
      'Sitio institucional del colegio Jesús María Ocampo (Armenia, Quindío): matrículas, PEI, SIEE, proyectos educativos, transparencia y PQRS. Next.js 16 + shadcn/ui.',
    image: '/proyectos/iejmo.png',
    category: 'Aplicaciones Web',
    tags: ['Next.js', 'TypeScript', 'shadcn/ui', 'SEO'],
    demo: 'https://iejmo.vercel.app',
    code: 'https://github.com/isjuandev/iejmo',
    stream: false,
  },

  // ── Backend / APIs ───────────────────────────────────────────────────────
  {
    id: 7,
    title: 'NexoBite · Menú Digital',
    description:
      'Sistema de pedidos para restaurantes: backend multi-tenant con QRs por mesa y frontend público Astro SSR. NestJS + TypeORM + PostgreSQL.',
    image: '/proyectos/menudigital.png',
    category: 'Backend / APIs',
    tags: ['NestJS', 'TypeORM', 'PostgreSQL', 'Astro'],
    demo: '#',
    code: 'https://github.com/isjuandev/menu-digital',
    stream: false,
  },
  {
    id: 8,
    title: 'NanoBank Ledger',
    description:
      'Gestión de billeteras y transacciones personales con Spring Boot + JWT, Angular y PostgreSQL.',
    image: '/proyectos/generic.png',
    category: 'Backend / APIs',
    tags: ['Spring Boot', 'Angular', 'PostgreSQL', 'JWT'],
    demo: '#',
    code: 'https://github.com/isjuandev/nanobank-ledger',
    stream: false,
  },
  {
    id: 9,
    title: 'CRM NexoBite (Backend)',
    description: 'API del sistema CRM de NexoBite',
    image: '/proyectos/generic.png',
    category: 'Backend / APIs',
    tags: ['Node.js', 'API', 'JavaScript'],
    demo: '#',
    code: 'https://github.com/isjuandev/crm-back-nexobite',
    stream: false,
  },
  {
    id: 10,
    title: 'MW2019',
    description: 'Proyecto de bajo nivel desarrollado en C++',
    image: '/proyectos/generic.png',
    category: 'Backend / APIs',
    tags: ['C++'],
    demo: '#',
    code: 'https://github.com/isjuandev/MW2019',
    stream: false,
  },

  // ── Aplicaciones Móviles ─────────────────────────────────────────────────
  {
    id: 11,
    title: 'Amazon Tracker',
    description:
      'App Flutter para rastrear precios de Amazon con diseño iOS, sincronización con Supabase y notificaciones push (FCM).',
    image: '/proyectos/generic.png',
    category: 'Aplicaciones Móviles',
    tags: ['Flutter', 'Supabase', 'Firebase', 'Dart'],
    demo: '#',
    code: 'https://github.com/isjuandev/Amazon-Tracker',
    stream: false,
  },
  {
    id: 12,
    title: 'ToDo BLoC',
    description:
      'App de tareas en Flutter con patrón BLoC, CRUD completo, temas claro/oscuro y persistencia en Firestore.',
    image: '/proyectos/generic.png',
    category: 'Aplicaciones Móviles',
    tags: ['Flutter', 'BLoC', 'Firestore', 'Dart'],
    demo: '#',
    code: 'https://github.com/isjuandev/ToDo-BLoC',
    stream: false,
  },
  {
    id: 13,
    title: 'WhatsApp UI Flutter',
    description: 'Clon de la interfaz de WhatsApp construido en Flutter',
    image: '/proyectos/generic.png',
    category: 'Aplicaciones Móviles',
    tags: ['Flutter', 'UI', 'Dart'],
    demo: '#',
    code: 'https://github.com/isjuandev/WhatsApp-IU-Flutter',
    stream: false,
  },
]

const guide = {
  image: '/opengraph-image',
  category: 'Para tu negocio',
  date: '2026-12-14',
  featured: false,
  readTime: 2,
}

export const blogPosts: BlogPost[] = [
  {
    ...guide,
    id: 104,
    slug: 'cuanto-cuesta-automatizar-whatsapp',
    title: '¿Cuánto cuesta automatizar WhatsApp para un negocio?',
    excerpt: 'Separa la instalación, el soporte y el consumo antes de comparar cotizaciones.',
    tags: ['WhatsApp', 'Precios', 'IA'],
    body: `Si ya tienes una web, puedes conectar un asistente a tu WhatsApp sin cambiarla. Para comparar dos propuestas, pide que te separen estos tres costes.

## Lo que pagas una vez

La instalación independiente cuesta ${formatCop(assistant.setup)}. Configuro tus servicios, horarios y respuestas. Antes de activar el asistente, probamos qué ocurre cuando alguien pide una fecha ocupada o pregunta por algo que no vendes.

## Lo que pagas cada mes

El monitoreo, los ajustes y el reporte cuestan ${formatCop(assistant.monthly)} al mes desde la activación, con un mínimo de tres meses. Eso suma ${formatCop(assistant.setup + assistant.monthly * 3)} por instalación y tres mensualidades.

## Lo que depende del consumo

La cifra anterior excluye los cargos de la API de WhatsApp y los consumos que superen el límite de IA acordado. Para estimarlos, dime cuántas conversaciones recibes en una semana normal y qué mensajes necesitas iniciar tú. Así podemos comparar el coste con el tiempo que hoy dedica tu equipo.`,
  },
  {
    ...guide,
    id: 105,
    slug: 'automatizar-reservas-barberia',
    title: 'Cómo automatizar las reservas de una barbería',
    excerpt: 'Organiza horarios, duración de los cortes y cambios de cita antes de conectar WhatsApp.',
    tags: ['Barbería', 'Reservas', 'WhatsApp'],
    body: `Un cliente escribe a las nueve de la noche y pide un turno para mañana. Antes de ofrecerle una hora, el asistente necesita saber qué servicio busca y quién puede atenderlo.

## Prepara la agenda

Anota la duración de cada servicio. Si un corte toma treinta minutos y la barba otros quince, el calendario debe tener cuarenta y cinco minutos consecutivos libres. Incluye los descansos de cada barbero.

## Confirma antes de reservar

Ofrece dos horarios libres y espera a que el cliente elija. Vuelve a consultar la disponibilidad justo antes de guardar la cita. Si alguien ocupó ese espacio, ofrece el siguiente.

## Prueba el cambio de turno

Haz una reserva de prueba y pide cambiarla por WhatsApp. Comprueba que la hora anterior quede disponible después de confirmar la nueva. Deja una opción para hablar con una persona si el cliente quiere un servicio especial.`,
  },
  {
    ...guide,
    id: 106,
    slug: 'pedidos-restaurante-whatsapp',
    title: 'Cómo recibir pedidos de un restaurante por WhatsApp',
    excerpt: 'Del menú a la cocina con un resumen que el cliente pueda revisar antes de confirmar.',
    tags: ['Restaurantes', 'Pedidos', 'WhatsApp'],
    body: `Un mensaje como “quiero dos de esos” obliga a volver a preguntar por el plato, el tamaño y los acompañamientos. Una carta digital puede enviar esa información junto con el pedido.

## Empieza con el menú de hoy

Publica nombre, precio y opciones de cada plato. Asigna a alguien del equipo la tarea de marcar los agotados al iniciar el turno y durante el servicio.

## Distingue mesa, recogida y domicilio

Para una mesa, un código QR puede identificar el puesto. Para recoger, pregunta la hora. Pide la dirección únicamente cuando haya entrega a domicilio y calcula el envío antes de confirmar.

## Cierra el pedido

Muestra cantidades, cambios, coste de envío y total. Envía a cocina solo después de que el cliente confirme. Si cambia un plato, conserva el mismo número de pedido para evitar que se prepare dos veces.`,
  },
  {
    ...guide,
    id: 107,
    slug: 'pagina-web-o-instagram',
    title: 'Página web o Instagram, ¿qué necesita tu negocio?',
    excerpt: 'Decide qué canal mejorar a partir de las dudas que recibes por mensaje.',
    tags: ['Instagram', 'Página web'],
    body: `Revisa las últimas diez conversaciones con posibles clientes. ¿Cuántas empezaron porque alguien vio tu trabajo? ¿Cuántas se quedaron a medias después de pedir información?

## Si necesitas que te descubran

Usa Instagram para mostrar el resultado de tu trabajo. Publica un ejemplo concreto, explica para quién sirve y deja claro cómo pedir una cita. Mantén los horarios y la ubicación visibles en el perfil.

## Si siempre respondes lo mismo

Reúne servicios, precios de referencia, preguntas frecuentes y ejemplos en una página. Una persona que llega desde una publicación debería encontrar el servicio que vio sin revisar todo el catálogo.

## Una prueba sencilla

Enlaza un servicio desde tu perfil durante dos semanas. Anota cuántas consultas llegan y cuántas incluyen los datos que necesitas para cotizar. Compara con las dos semanas anteriores y revisa las preguntas que se siguen repitiendo.`,
  },
  {
    id: 101,
    slug: 'cuanto-cuesta-una-pagina-web-en-colombia',
    title: '¿Cuánto cuesta una página web para un negocio en Colombia?',
    excerpt: 'Compara el coste de una sola página, una web de servicios y una web con asistente.',
    image: '/opengraph-image',
    category: 'Para tu negocio',
    tags: ['Precio página web', 'Colombia', 'Pequeños negocios'],
    readTime: 6,
    date: '2026-12-10',
    featured: true,
    body: `Una web de una sola página cuesta ${formatCop(essential.setup)} conmigo. Si tienes varias líneas de negocio o necesitas gestionar citas, el alcance cambia. Te explico qué incluye cada alternativa.

## Qué deberías pagar, según tu caso

Para presentar una oferta y recibir consultas por WhatsApp, una sola página puede bastar. Web Esencial cuesta ${formatCop(essential.setup)} en pago único.

Si vendes varios servicios y necesitas explicar cada uno, una web completa de varias secciones está alrededor de ${formatCop(pro.setup)}.

Para responder consultas y agendar citas, Negocio Automatizado combina la web y el asistente por ${formatCop(combined.setup)} más ${formatCop(combined.monthly)} al mes desde la activación.

## Lo que casi nadie te cuenta

El precio de la web es solo el comienzo. Pregunta siempre quién paga el dominio desde el segundo año, quién hace los cambios cuando subas precios y a nombre de quién queda el dominio. Si la respuesta a la última no es "a tu nombre", busca otra opción.

## Cómo decidir sin perder plata

Antes de pagar, pide que te muestren qué cambiarían en tu web o tus redes actuales. Si no pueden explicártelo en dos minutos, tampoco lo van a resolver en la web. Por eso hago la auditoría gratis de 90 segundos: te muestro qué cambiaría primero, sin compromiso.`,
  },
  {
    id: 102,
    slug: 'que-es-un-asistente-de-whatsapp-con-ia',
    title: 'Qué es un asistente de WhatsApp con IA y cuándo le conviene a tu negocio',
    excerpt:
      'No es un menú de "marque 1". Te explico qué hace, qué no hace, cuánto cuesta y las señales de que ya lo necesitas.',
    image: '/opengraph-image',
    category: 'Para tu negocio',
    tags: ['Chatbot WhatsApp', 'Inteligencia artificial', 'Atención al cliente'],
    readTime: 5,
    date: '2026-12-06',
    featured: false,
    body: `Cuando escuchas "chatbot" seguro piensas en esos menús de "marque 1 para ventas". Un asistente con IA es otra cosa: entiende lo que el cliente escribe con sus propias palabras y le responde como lo haría alguien de tu equipo.

## Qué hace en el día a día

Responde preguntas frecuentes: precios, horarios, ubicación, formas de pago. Ofrece los horarios libres y deja la cita en tu Google Calendar. Filtra a los curiosos y guarda los datos de los interesados en una hoja de cálculo o en tu CRM. Y cuando un cliente necesita a una persona, te pasa la conversación con todo el contexto.

## Lo que no hace

Puede equivocarse. Lo configuro para responder con la información que tú apruebas, y si no sabe algo, te lo pasa. Tampoco reemplaza tu trato personal: lo protege, porque te quita las preguntas repetidas para que dediques tiempo a los clientes que de verdad van a comprar.

## Señales de que ya lo necesitas

Respondes los mismos cinco mensajes todos los días. Te escriben de noche o los fines de semana y contestas al día siguiente. Pierdes citas porque no alcanzas a confirmar. O te das cuenta de que un cliente se fue con la competencia porque le respondieron primero.

## Cuánto cuesta

La instalación cuesta ${formatCop(assistant.setup)} y la mensualidad ${formatCop(assistant.monthly)}. La mensualidad existe porque un asistente no se instala y se olvida: hay que ajustar las respuestas cuando cambian tus precios, cubrir el consumo de la IA y revisar los resultados cada mes.

## Cómo empezar

Escríbeme con las diez preguntas que más te hacen tus clientes. Con eso te muestro cómo respondería tu asistente antes de que pagues nada.`,
  },
  {
    id: 103,
    slug: 'por-que-tu-web-tiene-visitas-pero-nadie-te-escribe',
    title: '5 razones por las que tu web recibe visitas pero nadie te escribe',
    excerpt:
      'Si la gente entra pero no te contacta, casi siempre es una de estas cinco cosas. Todas tienen arreglo.',
    image: '/opengraph-image',
    category: 'Para tu negocio',
    tags: ['Conversión', 'WhatsApp', 'Diseño web'],
    readTime: 4,
    date: '2026-12-02',
    featured: false,
    body: `Tener visitas y cero mensajes es frustrante, pero también es buena noticia: la gente ya te está encontrando. El problema está en lo que pasa cuando llegan. Estas son las cinco causas que más veo al revisar webs de negocios pequeños.

## 1. Tarda en abrir en el celular

La mayoría de tus clientes entra desde el teléfono, muchas veces con datos. Si tu web tarda más de tres segundos en mostrar algo, una buena parte se va antes de ver qué vendes. Imágenes muy pesadas y plantillas cargadas de efectos son los culpables de siempre.

## 2. No se entiende qué vendes en cinco segundos

Frases como "soluciones integrales de excelencia" no le dicen nada a nadie. Lo primero que ve el cliente debe responder: qué haces, para quién y por qué elegirte. Con palabras simples.

## 3. No hay precios ni rangos

Si el cliente no tiene ninguna idea de cuánto cuesta, muchas veces prefiere no preguntar. No tienes que publicar todo, pero un "desde" o un rango ya baja la barrera para escribirte.

## 4. El botón de WhatsApp no se ve

Está escondido al final, es del mismo color que todo lo demás o abre un chat vacío. El botón debe estar siempre visible y abrir WhatsApp con un mensaje ya escrito, para que el cliente solo tenga que tocar "enviar".

## 5. Nadie responde a tiempo

A veces la web sí funciona: te escriben, pero respondes horas después y el cliente ya le compró a otro. Ahí el problema no es la web, es la velocidad de respuesta. Es justo lo que resuelve un asistente de WhatsApp.

## ¿Cuál es la tuya?

Si no estás seguro, mándame el enlace de tu web o tu Instagram. Te grabo un video de 90 segundos con lo que yo cambiaría primero. Es gratis.`,
  },
  {
    id: 1,
    slug: 'por-que-empece-a-hacer-stream',
    title: '¿Por qué empecé a hacer stream?',
    excerpt:
      'Tenía miedo y muchas preguntas, no tenía equipo caro y tampoco sabía si alguien me iba a ver. Aun así le di al botón de "empezar directo". Esto es lo que pasó.',
    image: 'https://images.unsplash.com/photo-1613160717888-faa82cdb8a94?q=80&w=1740&auto=format&fit=crop',
    category: 'Trayectoria',
    tags: ['Comunidad', 'Streaming', 'Inicio'],
    readTime: 4,
    date: '2025-02-10',
    featured: false,
    body: `Al principio hacía streams porque me generaba mucho temor: la idea de crear contenido, ponerme frente a una cámara y hablar en público me daba nervios. Sabía que si quería crecer como creador y como desarrollador tenía que enfrentar eso, así que tomé la decisión de dejar el miedo atrás y comenzar.

  En vez de forzarme a hacer algo que no disfrutaba, la mejor idea fue empezar por lo que más me gustaba: combinar dos pasiones sencillas —jugar videojuegos y construir pequeñas aplicaciones— y hacerlo en público. Eso me permitió mantener la motivación, pasar un buen rato y, al mismo tiempo, hablar sobre lo que hacía sin sentir que estaba actuando.

  Hacer streaming de partidas y sesiones de código me dio un espacio seguro para practicar hablar en voz alta, explicar decisiones técnicas y recibir feedback inmediato. Poco a poco el miedo se volvió menos grande: empecé a ver el stream como un lugar para aprender, experimentar y conectar con personas que compartían intereses similares.

  Si te da miedo empezar, mi recomendación es similar: empieza pequeño, con lo que te hace feliz, y usa esa energía como combustible para aprender a comunicar. No necesitas un set perfecto —necesitas constancia y algo que realmente disfrutes mostrar.`,
  },
  {
    id: 2,
    slug: 'de-junior-a-senior-lo-que-nadie-te-dice',
    title: 'De junior a senior: lo que nadie te dice',
    excerpt:
      'Todos hablan de cuántos años de experiencia necesitas. Pero nadie habla de lo que realmente cambia cuando cruzas esa línea.',
    image: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?w=1200&q=80&auto=format&fit=crop',
    category: 'Trayectoria',
    tags: ['Carrera', 'Aprendizaje', 'Crecimiento'],
    readTime: 5,
    date: '2025-01-28',
    featured: false,
    body: `Cuando me contrataron como junior tenía mucho miedo de equivocarme. Revisaba el código tres veces antes de hacer un commit. Pedía permiso a mis compañeros para tomar decisiones pequeñas.

Eso es normal. Pero lo que nadie te dice es que el salto a senior no es solo técnico.

El mayor cambio fue aprender a tomar decisiones sin tener toda la información. Como senior nadie te explica cada contexto, nadie te dice exactamente qué hacer. Tienes que leer la situación, proponer algo y hacerte responsable del resultado.

También cambió mucho cómo me comunico. Antes explicaba el código. Ahora explico el impacto. ¿Por qué hacemos esto? ¿Qué pasa si no lo hacemos? ¿Cuánto nos va a costar mantenerlo?

Y una cosa más que me tomó tiempo aceptar: ser senior no significa saber todo. Significa saber cómo encontrar lo que no sabes y cuándo pedirle ayuda a alguien más.

Si estás en ese camino, no te afanes por el título. Afánate por entender el problema antes de escribir la solución.`,
  },
  {
    id: 3,
    slug: 'por-que-react-sigue-siendo-mi-opcion',
    title: '¿Por qué React sigue siendo mi opción?',
    excerpt:
      'Cada semana aparece un nuevo framework que "va a reemplazar a React". Llevo años escuchando eso. Y sigo usando React. Te cuento por qué.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80&auto=format&fit=crop',
    category: 'Trayectoria',
    tags: ['React', 'Frontend', 'Opinión'],
    readTime: 4,
    date: '2025-01-15',
    featured: false,
    body: `No es que React sea perfecto. Tiene sus cosas raras, su curva de aprendizaje inicial y sus debates eternos sobre cuándo usar useEffect.

Pero hay algo que React tiene que pocos frameworks logran: un ecosistema brutal y una comunidad enorme.

Cuando me atasco con algo en React, en diez minutos encuentro la respuesta. Hay ejemplos, hay librerías para todo lo que puedas imaginar y hay miles de personas que ya tuvieron el mismo problema que yo.

También valoro mucho que React no te impone una sola forma de hacer las cosas. Puedes usarlo para una app pequeña o para una plataforma gigante. Puedes combinarlo con Next.js si necesitas SSR, o dejarlo como SPA si con eso te alcanza.

¿Voy a cambiar algún día? Probablemente. La industria cambia y uno tiene que moverse con ella. Pero mientras React siga siendo la tecnología más demandada en el mercado y la que más proyectos reales mueve, no hay razón para abandonarlo solo porque algo nuevo está de moda.

Aprende React bien. Luego aprende lo que necesites.`,
  },
]

export const tips: Tip[] = [
  {
    id: 1,
    title: 'Usa Atajos de Teclado',
    description: 'Domina los atajos de VS Code para 10x tu velocidad de programación',
    category: 'Productividad',
    code: null,
  },
  {
    id: 2,
    title: 'Poder de Array.reduce()',
    description: 'Reduce es más versátil de lo que piensas',
    category: 'Fragmentos',
    code: `const sum = arr.reduce((acc, val) => acc + val, 0);`,
  },
  {
    id: 3,
    title: 'Mensajes de Commit en Git',
    description: 'Usa commits convencionales para mejor historial de git',
    category: 'Buenas Prácticas',
    code: 'feat: add user authentication\nfix: resolve memory leak\ndocs: update API docs',
  },
  {
    id: 4,
    title: 'Chrome DevTools',
    description: 'Usa console.table() para mejor debugging',
    category: 'Herramientas',
    code: `console.table([{name: 'Alice', age: 25}, {name: 'Bob', age: 30}]);`,
  },
  {
    id: 5,
    title: 'CSS Grid Auto-Fit',
    description: 'Grids responsivos sin media queries',
    category: 'Fragmentos',
    code: `.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; }`,
  },
  {
    id: 6,
    title: 'Generador de Favicon',
    description: 'Usa realfavicongenerator.net para todas las plataformas',
    category: 'Recursos',
    code: null,
  },
  {
    id: 7,
    title: 'Encadenamiento Opcional',
    description: 'Accede a propiedades de objetos anidados de forma segura',
    category: 'Fragmentos',
    code: `const value = obj?.nested?.property ?? 'default';`,
  },
  {
    id: 8,
    title: 'Plantillas de README',
    description: 'Usa readme.so para documentación hermosa de proyectos',
    category: 'Recursos',
    code: null,
  },
  {
    id: 9,
    title: 'Función Debounce',
    description: 'Optimiza inputs de búsqueda con debouncing',
    category: 'Fragmentos',
    code: `const debounce = (fn, delay) => {\n  let timeout;\n  return (...args) => {\n    clearTimeout(timeout);\n    timeout = setTimeout(() => fn(...args), delay);\n  };\n};`,
  },
  {
    id: 10,
    title: 'Usa Lighthouse',
    description: 'Audita el rendimiento de tu sitio regularmente',
    category: 'Buenas Prácticas',
    code: null,
  },
  {
    id: 11,
    title: 'Excalidraw',
    description: 'Dibuja diagramas de arquitectura con excalidraw.com',
    category: 'Herramientas',
    code: null,
  },
  {
    id: 12,
    title: 'Error Boundaries',
    description: 'Siempre implementa error boundaries en React',
    category: 'Buenas Prácticas',
    code: `class ErrorBoundary extends React.Component {\n  componentDidCatch(error, info) {\n    logError(error, info);\n  }\n  render() {\n    return this.state.hasError ? <Fallback /> : this.props.children;\n  }\n}`,
  },
]

export const formatDate = (dateString: string) => {
  const [year, month, day] = dateString.split('-').map(Number)
  return `${month}/${day}/${year}`
}
