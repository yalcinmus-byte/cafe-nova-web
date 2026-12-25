import Link from 'next/link'
import { Header, Footer } from '@/components/Chrome'
import { getSettings } from '@/lib/data'

export default async function NotFound() {
  const s = await getSettings()
  return (
    <>
      <Header />
      <main id="main" className="wrap not-found">
        <header className="page-head">
          <p className="eyebrow">Page not found</p>
          <h1>That one’s off the menu.</h1>
          <p>The page has moved or never existed. Breakfast is still on, though.</p>
          <div className="row-ctas"><Link className="btn btn--river" href="/menu">See the menu</Link><Link className="btn btn--outline" href="/">Back to the start</Link></div>
        </header>
      </main>
      <Footer s={s} />
    </>
  )
}
