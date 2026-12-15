import { packages, assistant } from '@/lib/data/pricing'

export const SITE_URL = 'https://www.isjuandev.com'

export interface StructuredDataGraph {
  '@context': 'https://schema.org'
  '@graph': Array<Record<string, unknown>>
}

export function getRootJsonLd(): StructuredDataGraph {
  const serviceNodes = [...packages, assistant].map((plan) => ({
    '@type': 'Service',
    name: plan.name,
    provider: { '@id': SITE_URL + '/#organization' },
    offers: {
      '@type': 'Offer',
      name: plan.name,
      url: SITE_URL + '/precios',
      priceSpecification: [
        {
          '@type': 'UnitPriceSpecification',
          name: 'Inversión inicial',
          price: plan.setup,
          priceCurrency: 'COP',
        },
        ...(plan.monthly
          ? [
              {
                '@type': 'UnitPriceSpecification',
                name: 'Mensualidad',
                price: plan.monthly,
                priceCurrency: 'COP',
                unitCode: 'MON',
              },
            ]
          : []),
      ],
    },
  }))

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'isJuanDev',
    description:
      'Páginas web de alta conversión y asistentes de WhatsApp con automatización e inteligencia artificial.',
    inLanguage: 'es-CO',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
  }

  const organizationNode = {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#organization`,
    name: 'isJuanDev',
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image`,
    description:
      'Consultoría y desarrollo de páginas web de alta conversión, asistentes automáticos de WhatsApp y flujos de automatización con inteligencia artificial.',
    telephone: '+573178073598',
    email: 'hola@isjuandev.com',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'CO',
      addressLocality: 'Colombia (Servicio Global)',
    },
    areaServed: [
      { '@type': 'Country', name: 'Colombia' },
      { '@type': 'AdministrativeArea', name: 'Latinoamérica' },
      { '@type': 'AdministrativeArea', name: 'Global' },
    ],
    founder: {
      '@id': `${SITE_URL}/#person`,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios de Crecimiento & Automatización Digital',
      itemListElement: serviceNodes.map((node) => node.offers),
    },
    sameAs: [
      'https://github.com/isjuandev',
      'https://kick.com/isjuandev',
      'https://instagram.com/isjuandev',
      'https://tiktok.com/@isjuandev',
    ],
  }

  const personNode = {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    url: SITE_URL,
    name: 'Juan Diego García Castaño',
    alternateName: 'isJuanDev',
    jobTitle: 'Consultor de Automatizaciones IA & Desarrollador Web FullStack',
    description:
      'Ingeniero de software especializado en diseño de páginas web de alta conversión, asistentes de WhatsApp con IA y automatizaciones con n8n.',
    image: `${SITE_URL}/profile.png`,
    knowsAbout: [
      'Desarrollo Web',
      'Next.js',
      'React',
      'TypeScript',
      'Inteligencia Artificial',
      'Automatizaciones n8n',
      'WhatsApp API',
      'Chatbots con IA',
      'Arquitectura de Software',
      'Sistemas CRM',
    ],
    sameAs: [
      'https://github.com/isjuandev',
      'https://kick.com/isjuandev',
      'https://instagram.com/isjuandev',
      'https://tiktok.com/@isjuandev',
    ],
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [websiteNode, organizationNode, personNode, ...serviceNodes],
  }
}
