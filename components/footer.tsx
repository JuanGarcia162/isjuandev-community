import Link from 'next/link'
import { WhatsAppIcon } from '@/components/platform-icons'
import { Wordmark } from '@/components/wordmark'
import { Button } from '@/components/ui/button'
import { SiteCredit } from '@/components/site-credit'
import { SITE_CONFIG } from '@/lib/config'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer data-line="footer" className="border-t border-border bg-card">
      <div className="container mx-auto pt-14 pb-12 md:pt-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-x-6 gap-y-10 lg:gap-8 pb-12 border-b border-border/60">
          {/* Brand & Value Prop (5 columnas) */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <Wordmark size="sm" />
            </Link>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Desarrollo de páginas web de alta conversión y automatizaciones comerciales con IA para negocios que buscan escalar sin perder ventas.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Button size="sm" asChild className="rounded-full px-5">
                <a href={SITE_CONFIG.getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="h-4 w-4" />
                  Cotizar por WhatsApp
                </a>
              </Button>

              <Button size="sm" variant="outline" asChild className="rounded-full px-5 bg-transparent">
                <Link href="/#auditoria">
                  Auditoría gratis
                </Link>
              </Button>
            </div>
          </div>

          {/* Columna 1: Soluciones (3 columnas) */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-3 space-y-3.5">
            <p className="text-sm font-semibold text-foreground">
              Soluciones
            </p>
            <ul className="space-y-0 text-sm text-muted-foreground">
              <li>
                <Link href="/servicios/paginas-web" className="hover:text-foreground transition-colors block py-2.5">
                  Páginas web para negocios
                </Link>
              </li>
              <li>
                <Link href="/servicios/asistente-whatsapp-ia" className="hover:text-foreground transition-colors block py-2.5">
                  Asistente de WhatsApp con IA
                </Link>
              </li>
              <li>
                <Link href="/servicios/automatizacion-n8n" className="hover:text-foreground transition-colors block py-2.5">
                  Automatización con n8n
                </Link>
              </li>
              <li>
                <Link href="/servicios/sistemas-a-medida" className="hover:text-foreground transition-colors block py-2.5">
                  Sistemas a medida y CRM
                </Link>
              </li>
              <li>
                <Link href="/#precios" className="hover:text-foreground transition-colors block py-2.5">
                  Precios
                </Link>
              </li>
              <li>
                <Link href="/#auditoria" className="hover:text-foreground transition-colors block py-2.5">
                  Auditoría gratis en 90 s
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 2: Ecosistema & Recursos (2 columnas) */}
          <div className="lg:col-span-2 space-y-3.5">
            <p className="text-sm font-semibold text-foreground">
              Ecosistema
            </p>
            <ul className="space-y-0 text-sm text-muted-foreground">
              <li>
                <Link href="/blog" className="hover:text-foreground transition-colors inline-flex items-center gap-1 group py-2.5">
                  <span>Aprendizajes</span>
                </Link>
              </li>
              <li>
                <Link href="/tips" className="hover:text-foreground transition-colors inline-flex items-center gap-1 group py-2.5">
                  <span>Tips de Código</span>
                </Link>
              </li>
              <li>
                <Link href="/comunidad" className="hover:text-foreground transition-colors inline-flex items-center gap-1 group py-2.5">
                  <span>Comunidad</span>
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-foreground transition-colors inline-flex items-center gap-1 group py-2.5">
                  <span>Archivo Proyectos</span>
                </Link>
              </li>
              <li>
                <a href="/CV_JuanDiegoGarcia.pdf" download className="hover:text-foreground transition-colors inline-flex items-center gap-1 group py-2.5">
                  <span>Descargar CV</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Canales Directos (2 columnas) */}
          <div className="lg:col-span-2 space-y-3.5">
            <p className="text-sm font-semibold text-foreground">
              Canales
            </p>
            <ul className="space-y-0 text-sm text-muted-foreground">
              <li>
                <a href={SITE_CONFIG.social.kick} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors inline-flex items-center gap-1 group py-2.5">
                  <span>Kick (Streams)</span>
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.social.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors inline-flex items-center gap-1 group py-2.5">
                  <span>TikTok</span>
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors inline-flex items-center gap-1 group py-2.5">
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.social.github} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors inline-flex items-center gap-1 group py-2.5">
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-foreground transition-colors inline-flex items-center gap-1 group py-2.5">
                  <span>Email Directo</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-6">
            <p>© {currentYear} IsJuanDev. Todos los derechos reservados.</p>
            <SiteCredit className="font-sans" />
          </div>
          <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6">
            <Link href="/" className="hover:text-foreground transition-colors py-2.5">
              Inicio
            </Link>
            <Link href="/about" className="hover:text-foreground transition-colors py-2.5">
              Sobre mí
            </Link>
            <Link href="/projects" className="hover:text-foreground transition-colors py-2.5">
              Proyectos
            </Link>
            <Link href="/contact" className="hover:text-foreground transition-colors py-2.5">
              Contacto
            </Link>
            <Link href="/privacidad" className="hover:text-foreground transition-colors py-2.5">
              Privacidad
            </Link>
            <Link href="/terminos" className="hover:text-foreground transition-colors py-2.5">
              Términos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
