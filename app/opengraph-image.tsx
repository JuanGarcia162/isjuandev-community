import { socialImage } from '@/components/social-image'
export const alt = 'Diseño web y WhatsApp con IA en Colombia'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export default function Image() {
  return socialImage(
    'Páginas web y reservas por WhatsApp.',
    'Juan Diego García · Colombia',
  )
}
