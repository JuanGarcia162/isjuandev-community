'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { WhatsAppIcon } from '@/components/platform-icons'
import { Button } from '@/components/ui/button'
import { Wordmark } from '@/components/wordmark'
import { SITE_CONFIG } from '@/lib/config'
import { cn } from '@/lib/utils'

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  useEffect(() => {
    const update = () => setCompact(window.scrollY > 32)
    update()
    window.addEventListener('scroll', update)
    return () => window.removeEventListener('scroll', update)
  }, [])
  const pathname = usePathname()

  const primaryNavLinks = [
    { href: '/#solucion', label: 'Servicios' },
    { href: '/#precios', label: 'Precios' },
    { href: '/about', label: 'Sobre mí' },
  ]

  // Páginas de servicio, solo en el menú móvil
  const ecosystemLinks = [
    { href: '/servicios/paginas-web', label: 'Páginas web' },
    { href: '/servicios/asistente-whatsapp-ia', label: 'Asistente de WhatsApp' },
    { href: '/#auditoria', label: 'Auditoría gratis' },
  ]

  const isActive = (href: string) => {
    if (href.startsWith('/#')) return false
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <header className={cn('nav-shell sticky z-30', compact && 'compact')}>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <div className="container mx-auto px-7">
        <div className="flex items-center justify-between h-[4rem]">
          <Link href="/" className="inline-flex items-center min-h-11">
            <Wordmark size="sm" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {primaryNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-[0.92rem] text-muted-foreground hover:text-foreground transition-colors font-medium',
                  isActive(link.href) && 'text-primary',
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/contact"
              className="text-[0.88rem] text-muted-foreground hover:text-foreground transition-colors px-1"
            >
              Contacto
            </Link>
            <Button
              size="sm"
              asChild
              className="gap-2 rounded-lg px-5 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              <a href={SITE_CONFIG.getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-4 w-4" />
                Hablemos
              </a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-sm font-semibold text-foreground hover:bg-card border border-border px-5 min-h-11 rounded-lg"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? 'Cerrar' : 'Menú'}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background">
          <div className="container mx-auto px-7 py-6 flex flex-col gap-5">
            {/* Principales de Venta */}
            <div className="flex flex-col gap-3">
              <span className="text-sm text-muted-foreground font-medium">Navegación</span>
              <Link
                href="/"
                className="text-[0.95rem] text-foreground font-medium hover:text-primary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Inicio
              </Link>
              {primaryNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[0.95rem] text-foreground font-medium hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="text-[0.95rem] text-foreground font-medium hover:text-primary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contacto
              </Link>
            </div>

            {/* Ecosistema */}
            <div className="flex flex-col gap-2.5 pt-4 border-t border-border/50">
              <span className="text-sm text-muted-foreground font-medium">Servicios</span>
              {ecosystemLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[0.88rem] text-muted-foreground hover:text-primary transition-colors flex items-center justify-between"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>{link.label}</span>
                </Link>
              ))}
            </div>

            {/* Acciones */}
            <div className="flex flex-col gap-2.5 pt-4 border-t border-border/50">
              <Button
                className="w-full gap-2 rounded-lg min-h-12 bg-primary text-primary-foreground font-semibold"
                asChild
              >
                <a href={SITE_CONFIG.getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="h-4 w-4" />
                  Hablemos por WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
