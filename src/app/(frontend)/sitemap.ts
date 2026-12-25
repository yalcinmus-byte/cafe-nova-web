import type { MetadataRoute } from 'next'
export const revalidate = 3600
import { getJobs, getPosts } from '@/lib/data'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const pages = ['', '/menu', '/order', '/events', '/visit', '/about', '/contact', '/blog', '/careers', '/private-hire'].map((p) => ({ url: `${base}${p}`, changeFrequency: 'weekly' as const }))
  const posts = (await getPosts()).map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.updatedAt }))
  const jobs = (await getJobs()).map((j) => ({ url: `${base}/careers/${j.slug}`, lastModified: j.updatedAt }))
  return [...pages, ...posts, ...jobs]
}
