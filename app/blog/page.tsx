'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { blogPosts } from '@/lib/data/content'
import { timeAgo } from '@/lib/utils'
import { Search } from 'lucide-react'

export default function BlogPage() {
  const [blogSearch, setBlogSearch] = useState('')
  const [blogCategory, setBlogCategory] = useState('Todos')
  const [blogSort, setBlogSort] = useState('Latest')

  const filteredBlogPosts = useMemo(() => {
    let filtered = blogPosts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(blogSearch.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(blogSearch.toLowerCase())
      const matchesCategory = blogCategory === 'Todos' || post.category === blogCategory
      return matchesSearch && matchesCategory
    })

    if (blogSort === 'Most Popular') {
      filtered = filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    } else if (blogSort === 'Oldest') {
      filtered = filtered.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    } else {
      filtered = filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    }

    return filtered
  }, [blogSearch, blogCategory, blogSort])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main id="contenido" tabIndex={-1}>
        <section className="section" id="aprendizajes" data-line="aprendizajes">
          <div className="container mx-auto">
            <h1 className="section-title">Ideas para vender más con tu web y tu WhatsApp.</h1>
            <p className="section-lead">
              Guías cortas y sin jerga para dueños de negocio, y algunas notas de mi camino como
              desarrollador.
            </p>
            <Link
              href="/tips"
              className="mt-6 mb-10 inline-flex min-h-11 items-center font-semibold underline decoration-primary decoration-[3px] underline-offset-[0.375rem] hover:decoration-primary"
            >
              ¿Buscas algo rápido? Ver tips cortos
            </Link>

            {/* Filters */}
            <div>
              <div className="space-y-4 mb-8">
                <div className="relative max-w-md">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    aria-label="Buscar artículos"
                    placeholder="Buscar artículos..."
                    value={blogSearch}
                    onChange={(e) => setBlogSearch(e.target.value)}
                    className="pl-11 h-12 rounded-full bg-background"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {['Todos', 'Para tu negocio', 'Trayectoria'].map((cat) => (
                    <Button
                      key={cat}
                      variant={blogCategory === cat ? 'default' : 'outline'}
                      size="sm"
                      className={
                        blogCategory === cat
                          ? 'rounded-full'
                          : 'rounded-full bg-transparent border-foreground/20'
                      }
                      onClick={() => setBlogCategory(cat)}
                    >
                      {cat}
                    </Button>
                  ))}
                </div>

                <div className="flex gap-2 items-center">
                  <span className="text-sm text-muted-foreground">Ordenar por:</span>
                  {['Latest', 'Most Popular', 'Oldest'].map((sort) => (
                    <Button
                      key={sort}
                      variant={blogSort === sort ? 'secondary' : 'ghost'}
                      size="sm"
                      className="rounded-full"
                      onClick={() => setBlogSort(sort)}
                    >
                      {sort === 'Latest'
                        ? 'Más recientes'
                        : sort === 'Most Popular'
                          ? 'Populares'
                          : 'Más antiguos'}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 divide-y divide-border border-y border-border">
              {filteredBlogPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group grid gap-3 py-8 md:grid-cols-[12.5rem_1fr] md:gap-10"
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground md:flex-col md:items-start">
                    <span className="rounded-full bg-card px-3 py-1 font-semibold text-foreground">
                      {post.category}
                    </span>
                    <span>
                      {timeAgo(post.date)}, {post.readTime} min de lectura
                    </span>
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold leading-snug tracking-tight group-hover:text-primary">
                      {post.title}
                    </h2>
                    <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">{post.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>

            {filteredBlogPosts.length === 0 && (
              <div className="py-16">
                <p className="text-muted-foreground">
                  Ningún artículo coincide con esa búsqueda. Prueba con otra palabra o elige “Todos”.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
