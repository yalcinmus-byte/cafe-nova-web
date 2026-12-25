/** Dish photos in /img/meals ship in three widths; anything else (CMS uploads, older photos) is used as it is. */
export function photoSet(src: string) {
  if (!src.startsWith('/img/meals/') || !src.endsWith('.webp')) return undefined
  const b = src.slice(0, -5)
  return `${b}-480.webp 480w, ${b}-900.webp 900w, ${src} 1400w`
}

export function Photo({ src, alt, sizes, eager = false, className }: { src: string; alt: string; sizes: string; eager?: boolean; className?: string }) {
  return <img className={className} src={src} srcSet={photoSet(src)} sizes={photoSet(src) ? sizes : undefined} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
}
