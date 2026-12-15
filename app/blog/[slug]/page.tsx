import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Button } from '@/components/ui/button'
import { blogPosts, formatDate } from '@/lib/data/content'
import { WhatsAppCta, AUDIT_MESSAGE } from '@/components/whatsapp-cta'
import { ArrowLeft, Clock, Calendar } from 'lucide-react'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) return {}
  const url = `https://www.isjuandev.com/blog/${post.slug}`
  const ogImageUrl = `https://www.isjuandev.com/blog/${post.slug}/opengraph-image`

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      url,
      siteName: 'isJuanDev',
      locale: 'es_CO',
      publishedTime: post.date,
      authors: ['Juan Diego García Castaño'],
      tags: post.tags,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@isjuandev',
      creator: '@isjuandev',
      title: post.title,
      description: post.excerpt,
      images: [ogImageUrl],
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) notFound()

  const paragraphs = post.body.split('\n\n').filter(Boolean)

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    url: `https://www.isjuandev.com/blog/${post.slug}`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.isjuandev.com/blog/${post.slug}`,
    },
    author: {
      '@type': 'Person',
      name: 'Juan Diego García Castaño',
      alternateName: 'isJuanDev',
      url: 'https://www.isjuandev.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'isJuanDev',
      url: 'https://www.isjuandev.com',
    },
    image: `https://www.isjuandev.com/blog/${post.slug}/opengraph-image`,
    keywords: post.tags.join(', '),
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Navigation />
      <main id="contenido" tabIndex={-1}>
        {/* Hero */}
        <section className="section" data-line="post">
          <div className="container mx-auto max-w-3xl">
            <Button asChild variant="ghost" className="mb-8 gap-2 -ml-3 rounded-full">
              <Link href="/blog">
                <ArrowLeft className="h-4 w-4" />
                Volver al blog
              </Link>
            </Button>

            <span className="inline-block rounded-full bg-card px-3 py-1 text-sm font-semibold">
              {post.category}
            </span>

            <h1 className="mt-5 mb-6 font-display font-semibold tracking-[-0.03em] text-[clamp(2.2rem,5.4vw,3.6rem)] leading-[1.05] text-balance">
              {post.title}
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8">{post.excerpt}</p>

            <div className="flex items-center gap-6 text-sm text-muted-foreground pb-8 border-b border-border">
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {post.readTime} min de lectura
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {formatDate(post.date)}
              </span>
            </div>
          </div>
        </section>

        {/* Article body */}
        <article className="px-4 pb-24">
          <div className="container mx-auto max-w-3xl">
            <div className="max-w-[68ch] space-y-6 text-lg sm:text-[1.2rem] leading-[1.75] text-foreground/90">
              {paragraphs.map((paragraph, index) =>
                paragraph.startsWith('## ') ? (
                  <h2
                    key={index}
                    className="pt-6 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                  >
                    {paragraph.slice(3)}
                  </h2>
                ) : (
                  <p key={index}>
                    {paragraph.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
                      part.startsWith('**') ? (
                        <strong key={i} className="font-semibold text-foreground">
                          {part.slice(2, -2)}
                        </strong>
                      ) : (
                        part
                      ),
                    )}
                  </p>
                ),
              )}
            </div>

            {post.category === 'Para tu negocio' && (
              <div className="mt-14 rounded-[1.5rem] bg-primary p-8 text-primary-foreground">
                <p className="font-display text-2xl font-semibold tracking-tight">
                  ¿Quieres que revise tu caso?
                </p>
                <p className="mt-2 text-primary-foreground/80">
                  Mándame el enlace de tu web o tu Instagram y te grabo un video de 90 segundos con lo que
                  cambiaría primero.
                </p>
                <WhatsAppCta message={AUDIT_MESSAGE} tone="ink" className="mt-6">
                  Pedir mi auditoría gratis
                </WhatsAppCta>
              </div>
            )}

            {post.category === 'Para tu negocio' && (
              <nav className="flex gap-6 flex-wrap mt-8 text-primary underline">
                <Link href="/precios">Comparar precios</Link>
                <Link href="/servicios/paginas-web">Diseño web</Link>
                <Link href="/servicios/asistente-whatsapp-ia">WhatsApp con IA</Link>
              </nav>
            )}
            <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="text-muted-foreground text-sm">
                ¿Te gustó este artículo? Compártelo con alguien que lo necesite.
              </p>
              <Button
                asChild
                variant="outline"
                className="gap-2 rounded-full bg-transparent border-foreground/25"
              >
                <Link href="/blog">
                  <ArrowLeft className="h-4 w-4" />
                  Ver todos los artículos
                </Link>
              </Button>
            </div>
          </div>
        </article>
      </main>
    </div>
  )
}
