import { packages, formatCopShort, extras } from '@/lib/data/pricing'
import { SERVICES } from '@/lib/data/services'
import { cases } from '@/lib/data/cases'
import { SITE_CONFIG } from '@/lib/config'

export const dynamic = 'force-static'
export function GET() {
  return new Response(
    `# isJuanDev — Juan Diego García Castaño
Diseño web, asistentes de WhatsApp con IA y software para negocios en Colombia.
Contacto: ${SITE_CONFIG.email} · ${SITE_CONFIG.url}/contact

## Precios en COP
${packages.map((p) => '- ' + p.name + ': ' + formatCopShort(p.setup) + (p.monthly ? ' + ' + formatCopShort(p.monthly) + '/mes' : ' en pago único') + ', ' + p.days + ' días hábiles').join('\n')}
${extras.map((pair) => '- ' + pair.join(': ')).join('\n')}
La web es del cliente al completar el pago. Dominio .com y hosting estándar incluidos el primer año. El asistente requiere tres meses desde la activación. Límites de IA y cargos externos según cotización.
Condiciones: ${SITE_CONFIG.url}/precios

## Servicios
${Object.values(SERVICES)
  .map((s) => '- [' + s.eyebrow + '](' + SITE_CONFIG.url + '/servicios/' + s.slug + ')')
  .join('\n')}

## Proyectos
${cases.map((c) => '- [' + c.title + '](' + SITE_CONFIG.url + '/proyectos/' + c.slug + ')').join('\n')}
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  )
}
