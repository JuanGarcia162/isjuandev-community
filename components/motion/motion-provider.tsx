'use client'
import { useEffect, type ReactNode } from 'react'
import { track } from '@vercel/analytics'

export function MotionProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    function record(event: MouseEvent) {
      if (!(event.target instanceof Element)) return
      const link = event.target.closest('a')
      const plan = event.target.closest<HTMLElement>('[data-plan]')?.dataset.plan
      if (plan && event.target.closest('summary')) track('plan_details', { plan })
      if (link?.hostname !== 'wa.me') return
      const section = link.closest('section')?.id || link.closest('header,footer')?.tagName || 'general'
      track('whatsapp_click', { section, plan: plan || 'none', page: window.location.pathname })
      if (link.textContent?.toLowerCase().includes('auditoría')) track('audit_request', { section })
    }
    document.addEventListener('click', record, true)
    return () => document.removeEventListener('click', record, true)
  }, [])
  return children
}
