'use client'

import type { ReactNode } from 'react'
import { MotionConfig } from 'motion/react'

/** Respeta "reducir movimiento" del sistema en todas las animaciones de motion. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
