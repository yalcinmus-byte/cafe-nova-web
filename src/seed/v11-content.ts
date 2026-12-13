import type { Payload, PayloadRequest } from 'payload'

/**
 * v11 — photos from the café's own shoot (Oct 2026), a "Cakes & bakes" counter section and a refreshed home pick.
 * Only touches photo paths and flags by slug; safe to run twice.
 */
const P = '/img/dishes/'
const PHOTOS: Record<string, { photoPath: string; signature?: boolean; inShop?: boolean }> = {
  'the-english-feast': { photoPath: P + 'english-feast.webp', signature: true, inShop: true },
  'istanbul-special-breakfast': { photoPath: P + 'istanbul-special.webp' },
  'mixed-grill-platter': { photoPath: P + 'mixed-grill.webp', signature: true, inShop: true },
  'hot-mezze-platter': { photoPath: P + 'hot-mezze.webp', signature: true },
  'cold-mezze-platter': { photoPath: P + 'cold-mezze.webp', inShop: true },
  'supernova-pancakes-or-french-toast': { photoPath: P + 'supernova-pancakes.webp', signature: true, inShop: true },
  'two-american-pancakes': { photoPath: '', inShop: false },
  'fresh-mint-tea': { photoPath: P + 'mint-tea.webp', inShop: true },
  'hot-chocolate': { photoPath: P + 'hot-chocolate.webp', inShop: true },
  latte: { photoPath: P + 'latte-real.webp' },
}
const CAKES: [string, string, string][] = [
  ['Red Velvet Cake', 'A slice from the counter, served with cream.', 'cake-red-velvet.webp'],
  ['Carrot Cake', 'A slice from the counter, served with cream.', 'cake-carrot.webp'],
  ['Cupcakes', 'Baked and decorated in small batches — ask what’s on today.', 'cupcakes-v2.webp'],
  ['Cake of the Day', 'The counter changes through the week. Lovely with a latte.', 'cake-berry.webp'],
]
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export async function applyV11Content(payload: Payload, req?: PayloadRequest) {
  const o = { req, depth: 0 } as const
  for (const [slug, data] of Object.entries(PHOTOS)) {
    const hit = (await payload.find({ collection: 'menu-items', where: { slug: { equals: slug } }, limit: 1, ...o })).docs[0]
    if (!hit) continue
    const { photoPath, ...flags } = data
    await payload.update({ collection: 'menu-items', id: hit.id, data: { ...(photoPath ? { photoPath } : {}), ...flags }, ...o })
  }

  // Cakes & bakes: shown as "from the counter" (no price yet — the owner adds prices in the CMS to make them orderable).
  let cat = (await payload.find({ collection: 'menu-categories', where: { slug: { equals: 'cakes' } }, limit: 1, ...o })).docs[0]
  if (!cat) cat = await payload.create({ collection: 'menu-categories', data: { name: 'Cakes & bakes', slug: 'cakes', group: 'sweet', note: 'From the counter — the selection changes through the week, so ask the team what’s fresh today.', order: 5.5 }, ...o })
  for (const [i, [name, description, file]] of CAKES.entries()) {
    const slug = slugify(name)
    const hit = (await payload.find({ collection: 'menu-items', where: { slug: { equals: slug } }, limit: 1, ...o })).docs[0]
    if (!hit) await payload.create({ collection: 'menu-items', data: { name, slug, description, category: cat.id, photoPath: P + file, dietary: ['v'], order: i, available: true, orderable: false }, ...o })
  }
  const offer = (await payload.find({ collection: 'offers', where: { title: { equals: 'Half-price cakes after 3pm' } }, limit: 1, ...o })).docs[0]
  if (offer && !(offer.categories ?? []).length) await payload.update({ collection: 'offers', id: offer.id, data: { categories: [cat.id] }, ...o })

  // Home "pick" section: a dish with a real photo instead of the Halloween soup.
  const pick = (await payload.find({ collection: 'menu-items', where: { slug: { equals: 'mixed-grill-platter' } }, limit: 1, ...o })).docs[0]
  const home = await payload.findGlobal({ slug: 'homepage', ...o })
  if (pick) await payload.updateGlobal({ slug: 'homepage', data: { newOnMenu: { ...(home.newOnMenu ?? {}), eyebrow: 'From our kitchen', title: 'Our pick this month', text: 'Cooked to order, all day.', dish: pick.id } }, ...o })
}
