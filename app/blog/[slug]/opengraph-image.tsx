import { socialImage } from '@/components/social-image'
import { blogPosts } from '@/lib/data/content'
export const alt = 'Artículo de isJuanDev'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  return socialImage(post?.title ?? 'Blog', post?.category ?? 'isJuanDev')
}
