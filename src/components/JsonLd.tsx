import type { MenuSection } from '@/lib/data'
import { hoursSchema, specialSchema, type SpecialDay } from '@/lib/hours'

type S = { hours?: { days: string; time: string }[] | null; specialDays?: SpecialDay[] | null; address?: string | null; phone?: string | null; links?: Record<string, string | null | undefined> | null }

export function RestaurantJsonLd({ s, menu, orderLive = false }: { s: S; menu?: MenuSection[]; orderLive?: boolean }) {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: 'Cafe Nova Bistro',
    alternateName: 'Cafe Nova Bistro, East Twickenham',
    url: base,
    image: ['/img/place/drone.webp', '/img/place/frontage.webp', '/img/meals/full-english-breakfast.webp', '/img/meals/istanbul-special-breakfast.webp'].map((x) => base + x),
    servesCuisine: ['British', 'Turkish', 'Breakfast', 'Brunch', 'Coffee'],
    priceRange: '££',
    address: { '@type': 'PostalAddress', streetAddress: '424 Richmond Road', addressLocality: 'East Twickenham', addressRegion: 'London', postalCode: 'TW1 2EB', addressCountry: 'GB' },
    telephone: s.phone || undefined,
    openingHoursSpecification: hoursSchema(s.hours),
    specialOpeningHoursSpecification: specialSchema(s.specialDays),
    sameAs: Object.values(s.links ?? {}).filter(Boolean),
    hasMenu: `${base}/menu`,
    acceptsReservations: false,
    potentialAction: orderLive ? { '@type': 'OrderAction', target: { '@type': 'EntryPoint', urlTemplate: `${base}/order?add={dish-slug}:{quantity}`, inLanguage: 'en-GB' } } : undefined,
    ...(menu && {
      hasMenu: {
        '@type': 'Menu',
        name: 'Cafe Nova menu',
        hasMenuSection: menu.map((c) => ({
          '@type': 'MenuSection',
          name: c.name,
          hasMenuItem: c.items.map((i) => ({
            '@type': 'MenuItem',
            name: i.localName ? `${i.name} (${i.localName})` : i.name,
            description: i.description || undefined,
            image: i.photoPath ? `${base}${i.photoPath}` : undefined,
            offers: i.price != null ? { '@type': 'Offer', price: i.price.toFixed(2), priceCurrency: 'GBP' } : undefined,
            suitableForDiet: i.dietary?.map((d) => ({ v: 'https://schema.org/VegetarianDiet', vg: 'https://schema.org/VeganDiet', gf: 'https://schema.org/GlutenFreeDiet' } as Record<string, string>)[d]).filter(Boolean),
          })),
        })),
      },
    }),
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
