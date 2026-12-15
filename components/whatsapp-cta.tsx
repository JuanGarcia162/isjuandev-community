import type { ReactNode } from 'react'
import { WhatsAppIcon } from '@/components/platform-icons'
import { Button } from '@/components/ui/button'
import { SITE_CONFIG } from '@/lib/config'
import { cn } from '@/lib/utils'

export const AUDIT_MESSAGE = '¡Hola Juan! Quiero la auditoría gratuita de 90 segundos para mi negocio. Este es mi enlace: '

const TONES = {
  /** Celeste: la acción principal */
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
  /** Noche: sobre fondos celestes */
  ink: 'bg-background text-foreground hover:bg-background/90',
  /** Contorno: acción secundaria sobre fondo oscuro */
  outline: 'border border-border bg-transparent text-foreground hover:border-primary hover:text-primary',
}

interface WhatsAppCtaProps {
  message: string
  children: ReactNode
  tone?: keyof typeof TONES
  className?: string
}

/** Botón que abre WhatsApp con un mensaje ya escrito. Es el cierre de toda la web. */
export function WhatsAppCta({ message, children, tone = 'primary', className }: WhatsAppCtaProps) {
  return (
    <Button
      size="lg"
      asChild
      className={cn(
        'h-auto min-h-[3.25rem] w-full sm:w-auto gap-2.5 rounded-full px-7 py-3.5 text-base font-semibold whitespace-normal text-center transition-transform active:scale-[0.98]',
        TONES[tone],
        className
      )}
    >
      <a href={SITE_CONFIG.getWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span>{children}</span>
      </a>
    </Button>
  )
}
