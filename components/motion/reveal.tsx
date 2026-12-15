import type { ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Se conserva por compatibilidad: ya no hay entradas animadas por sección (ver design.md). */
  delay?: number
  y?: number
  id?: string
}

/**
 * Agrupa contenido. Antes animaba la entrada de cada bloque al hacer scroll; se quitó porque
 * ese fundido en cada sección es el gesto más genérico de una página hecha en serie.
 */
export function Reveal({ children, className, id }: RevealProps) {
  return (
    <div id={id} className={className}>
      {children}
    </div>
  )
}
