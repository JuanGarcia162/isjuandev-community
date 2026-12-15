'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import { Navigation } from '@/components/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { projects } from '@/lib/data/content'
import { cases } from '@/lib/data/cases'
import { Search } from 'lucide-react'

const casePaths = new Map(cases.map((c) => [c.id, '/proyectos/' + c.slug]))

export default function ProjectsPage() {
  const [projectSearch, setProjectSearch] = useState('')
  const [projectCategory, setProjectCategory] = useState('Todos')
  const [projectSort, setProjectSort] = useState('Recent')

  const filteredProjects = useMemo(() => {
    let filtered = projects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(projectSearch.toLowerCase()) ||
        project.description.toLowerCase().includes(projectSearch.toLowerCase())
      const matchesCategory = projectCategory === 'Todos' || project.category === projectCategory
      return matchesSearch && matchesCategory
    })

    if (projectSort === 'Stream') {
      filtered = filtered.sort((a, b) => (b.stream ? 1 : 0) - (a.stream ? 1 : 0))
    } else if (projectSort === 'A-Z') {
      filtered = filtered.sort((a, b) => a.title.localeCompare(b.title))
    }

    return filtered
  }, [projectSearch, projectCategory, projectSort])

  const cats = [
    'Todos',
    'Automatizaciones con IA',
    'Aplicaciones Web',
    'Backend / APIs',
    'Aplicaciones Móviles',
    'Experimentos',
    'Código Abierto',
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main id="contenido" tabIndex={-1}>
        <section className="section" id="proyectos" data-line="proyectos">
          <div className="container mx-auto">
            <h1 className="section-title">Proyectos.</h1>
            <p className="section-lead mb-12">
              Webs, automatizaciones y aplicaciones que he construido, muchas con código abierto en mi GitHub.
            </p>

            {/* Filters */}
            <div>
              <div className="space-y-4 mb-14">
                <div className="relative max-w-md">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    aria-label="Buscar proyectos"
                    placeholder="Buscar proyectos..."
                    value={projectSearch}
                    onChange={(e) => setProjectSearch(e.target.value)}
                    className="pl-11 h-12 rounded-full bg-background"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {cats.map((cat) => (
                    <Button
                      key={cat}
                      variant={projectCategory === cat ? 'default' : 'outline'}
                      size="sm"
                      className={
                        projectCategory === cat
                          ? 'rounded-full'
                          : 'rounded-full bg-transparent border-foreground/20'
                      }
                      onClick={() => setProjectCategory(cat)}
                    >
                      {cat}
                    </Button>
                  ))}
                </div>

                <div className="flex gap-2">
                  <span className="text-sm text-muted-foreground my-auto">Ordenar por</span>
                  {['Recent', 'Stream', 'A-Z'].map((sort) => (
                    <Button
                      key={sort}
                      variant={projectSort === sort ? 'secondary' : 'ghost'}
                      size="sm"
                      className="rounded-full"
                      onClick={() => setProjectSort(sort)}
                    >
                      {sort === 'Recent' ? 'Recientes' : sort === 'Stream' ? 'Streams' : 'A-Z'}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Project grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[1.125rem]">
              {filteredProjects.map((project) => (
                <div key={project.id} className="h-full">
                  <a
                    href={casePaths.get(project.id) ?? (project.demo !== '#' ? project.demo : project.code)}
                    target={!casePaths.has(project.id) && project.demo !== '#' ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="card-editorial flex flex-col justify-between group h-full"
                  >
                    <div>
                      {project.stream && <span className="card-tag">Hecho en Stream</span>}
                      {project.image && project.image !== '/placeholder.svg' ? (
                        <Image
                          src={project.image}
                          alt={project.title}
                          width={600}
                          height={340}
                          sizes="(min-width:1320px) 410px, (min-width:1024px) 31vw, (min-width:640px) 46vw, 92vw"
                          className="card-mock card-image object-cover"
                        />
                      ) : (
                        <div className="card-mock">Sin captura todavía</div>
                      )}
                      <h2 className="font-display font-bold text-[1.25rem] mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h2>
                      {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
                      <p className="text-muted-foreground text-[0.92rem] leading-relaxed">
                        {project.description}
                      </p>
                      {(project.role || project.status) && (
                        <div className="project-meta">
                          {project.role && (
                            <span>
                              <b>Rol</b>
                              {project.role}
                            </span>
                          )}
                          {project.status && (
                            <span>
                              <b>Estado</b>
                              {project.status}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="mt-6 flex items-center justify-between gap-4">
                      <div className="card-stack">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <span className="whitespace-nowrap font-semibold text-primary underline decoration-2 underline-offset-4 decoration-transparent group-hover:decoration-primary">
                        {casePaths.has(project.id)
                          ? 'Ver caso'
                          : project.demo !== '#'
                            ? 'Ver proyecto'
                            : 'Ver código'}
                      </span>
                    </div>
                  </a>
                </div>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="py-12">
                <p className="text-muted-foreground">
                  Ningún proyecto coincide con esa búsqueda. Prueba con otra palabra o elige “Todos”.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
