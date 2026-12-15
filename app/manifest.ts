import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'isJuanDev — Diseño web y automatización',
    short_name: 'isJuanDev',
    description: 'Páginas web y asistentes de WhatsApp para negocios en Colombia.',
    start_url: '/',
    display: 'standalone',
    background_color: '#080A0F',
    theme_color: '#080A0F',
    icons: [
      {
        src: '/icon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
      {
        src: '/profile.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}