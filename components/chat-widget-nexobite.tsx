'use client'

import Script from 'next/script'
import { useState } from 'react'
import { MessageCircle, LoaderCircle } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/config'

const WIDGET_ROOT_ID = 'omnichat-widget-root'
const STYLE_ID = 'omnichat-panel-touch-fix'

/**
 * El panel cerrado conserva el iframe del chat activo: en iOS ese iframe recibe los gestos de
 * scroll aunque esté con `pointer-events: none`, y bloquea el scroll de la página desde el centro.
 * `visibility: hidden` lo saca del área táctil; la transición retrasa el cambio para que el cierre se anime.
 */
const PANEL_TOUCH_FIX_CSS = `
@media (max-width: 767px) { :host { display: none !important; } }
.ocw-panel {
  visibility: hidden;
  transition: opacity 220ms ease, transform 220ms ease, visibility 0s linear 220ms;
}
.ocw-panel.open {
  visibility: visible;
  transition: opacity 220ms ease, transform 220ms ease, visibility 0s;
}
`

/**
 * Configuración del widget de chat de Nexobite (OmniChat).
 * Se expone en `window.OmniChat` antes de cargar `widget.js`.
 */
const OMNICHAT_CONFIG = {
  tenantSlug: 'isjuandev',
  widgetBaseUrl: 'https://app.nexobite.com',
  widgetPath: '/chat',
  launcher: {
    position: 'right',
    primaryColor: '#7CC4FF',
    secondaryColor: '#3B82F6',
    iconColor: '#0B1220',
    glowColor: '#7CC4FF',
    pulseColor: '#3B82F6',
    shadowColor: '#000000',
    size: 50,
    iconSize: 24,
    bottomOffset: 24,
    sideOffset: 24,
    showPulse: false,
  },
} as const

// El iframe se descarga únicamente cuando el visitante decide abrir el chat.
export function ChatWidgetNexobite() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle')
  function openChat(attempt = 0) {
    const shadow = document.getElementById(WIDGET_ROOT_ID)?.shadowRoot
    const launcher = shadow?.querySelector<HTMLButtonElement>('.ocw-button')
    if (!shadow || !launcher) {
      if (attempt < 50) requestAnimationFrame(() => openChat(attempt + 1))
      else setStatus('error')
      return
    }
    if (!shadow.getElementById(STYLE_ID)) {
      const style = document.createElement('style')
      style.id = STYLE_ID
      style.textContent = PANEL_TOUCH_FIX_CSS
      shadow.appendChild(style)
    }
    launcher.focus({ preventScroll: true })
    launcher.click()
    setStatus('ready')
  }
  if (status === 'error')
    return (
      <a
        href={SITE_CONFIG.getWhatsAppUrl()}
        className="fixed bottom-6 right-6 z-40 hidden md:block rounded-full bg-primary text-primary-foreground px-5 py-3"
      >
        Chat no disponible. Abrir WhatsApp
      </a>
    )
  return (
    <>
      {status !== 'ready' && (
        <button
          className="fixed bottom-6 right-6 z-40 hidden md:grid place-items-center h-[50px] w-[50px] rounded-full bg-primary text-primary-foreground shadow-lg"
          aria-label={status === 'idle' ? 'Abrir chat' : 'Cargando chat'}
          aria-busy={status === 'loading'}
          onClick={() => {
            Object.assign(window, { OmniChat: OMNICHAT_CONFIG })
            setStatus('loading')
          }}
        >
          {status === 'idle' ? <MessageCircle /> : <LoaderCircle className="animate-spin" />}
        </button>
      )}
      {status !== 'idle' && (
        <Script
          id="omnichat-widget"
          src="https://app.nexobite.com/widget.js"
          onLoad={() => openChat()}
          onError={() => setStatus('error')}
        />
      )}
    </>
  )
}
