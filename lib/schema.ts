import { PACKAGES, CUSTOM_SYSTEM, SUBSCRIPTION_TIERS, WEB_COMPLETA } from '@/lib/data/pricing'
import { faqs } from '@/lib/data/content'

export const SITE_URL = 'https://www.isjuandev.com'

export interface StructuredDataGraph {
  '@context': 'https://schema.org'
  '@graph': Array<Record<string, unknown>>
}

export function getRootJsonLd(): StructuredDataGraph {
  const servicePlans = [
    ...PACKAGES.map((pkg) => ({
      id: `service-${pkg.id}`,
      name: `Paquete ${pkg.name}`,
      serviceType: pkg.id === 'arranque' ? 'Diseño de páginas web' : pkg.id === 'asistente' ? 'Asistente de WhatsApp con IA' : 'Páginas web y asistente de WhatsApp con IA',
      description: pkg.description,
      price: pkg.oneTime.setupCop,
    })),
    {
      id: 'service-web-completa',
      name: WEB_COMPLETA.title,
      serviceType: 'Diseño de páginas web',
      description: WEB_COMPLETA.description,
      price: WEB_COMPLETA.oneTimeCop,
    },
  ]

  const serviceNodes = servicePlans.map((plan) => ({
    '@type': 'Service',
    '@id': `${SITE_URL}/#${plan.id}`,
    name: plan.name,
    serviceType: plan.serviceType,
    description: plan.description,
    provider: {
      '@id': `${SITE_URL}/#organization`,
    },
    offers: {
      '@type': 'Offer',
      price: plan.price,
      priceCurrency: 'COP',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: plan.price,
        priceCurrency: 'COP',
        valueAddedTaxIncluded: true,
      },
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}/#precios`,
    },
  }))

  const faqNode = {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'IsJuanDev',
    description: 'Páginas web de alta conversión y asistentes de WhatsApp con automatización e inteligencia artificial.',
    inLanguage: 'es-CO',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
  }

  const organizationNode = {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#organization`,
    name: 'IsJuanDev',
    url: SITE_URL,
    logo: `${SITE_URL}/profile.png`,
    image: `${SITE_URL}/opengraph-image`,
    description: 'Consultoría y desarrollo de páginas web de alta conversión, asistentes automáticos de WhatsApp y flujos de automatización con inteligencia artificial.',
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
      itemListElement: [
        ...servicePlans.map((plan) => ({
          '@type': 'Offer',
          name: plan.name,
          description: plan.description,
          price: plan.price,
          priceCurrency: 'COP',
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}/#precios`,
        })),
        {
          '@type': 'Offer',
          name: CUSTOM_SYSTEM.title,
          description: CUSTOM_SYSTEM.description,
          price: CUSTOM_SYSTEM.priceCop,
          priceCurrency: 'COP',
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}/servicios/sistemas-a-medida`,
        },
        ...PACKAGES.filter((pkg) => pkg.subscription).map((pkg) => ({
          '@type': 'Offer',
          name: `Paquete ${pkg.name} (mensual)`,
          description: pkg.subscription!.terms,
          price: pkg.subscription!.setupCop,
          priceCurrency: 'COP',
          priceSpecification: [
            {
              '@type': 'UnitPriceSpecification',
              name: 'Pago inicial',
              price: pkg.subscription!.setupCop,
              priceCurrency: 'COP',
            },
            {
              '@type': 'UnitPriceSpecification',
              name: 'Mensualidad',
              price: pkg.subscription!.monthlyCop,
              priceCurrency: 'COP',
              billingDuration: 1,
              unitCode: 'MON',
            },
          ],
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}/#precios`,
        })),
        ...SUBSCRIPTION_TIERS.map((tier) => ({
          '@type': 'Offer',
          name: `Plan mensual ${tier.name}`,
          description: tier.description,
          price: tier.priceCop,
          priceCurrency: 'COP',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: tier.priceCop,
            priceCurrency: 'COP',
            billingDuration: 1,
            unitCode: 'MON',
          },
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}/#precios`,
        })),
      ],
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
    alternateName: 'IsJuanDev',
    jobTitle: 'Consultor de Automatizaciones IA & Desarrollador Web FullStack',
    description: 'Ingeniero de software especializado en diseño de páginas web de alta conversión, asistentes de WhatsApp con IA y automatizaciones con n8n.',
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
    '@graph': [
      websiteNode,
      organizationNode,
      personNode,
      ...serviceNodes,
      faqNode,
    ],
  }
}
