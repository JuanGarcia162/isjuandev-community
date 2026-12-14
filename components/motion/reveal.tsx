import type { ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Se conserva por compatibilidad; la identidad 2027 no anima entradas por sección (ver design.md). */
  delay?: number
}

/**
 * Antes animaba la entrada de cada bloque al hacer scroll. La identidad nueva reserva el
 * movimiento para un solo momento (el chat del hero), así que ahora solo agrupa el contenido.
 */
export function Reveal({ children, className }: RevealProps) {
  return <div className={className}>{children}</div>
}
