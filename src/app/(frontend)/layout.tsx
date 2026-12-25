import type { Metadata } from 'next'
import '@fontsource-variable/fraunces/full.css'
import '@fontsource-variable/fraunces/full-italic.css'
import '@fontsource-variable/instrument-sans/index.css'
import React from 'react'
import { getActiveTheme, getSettings } from '@/lib/data'
import { SeasonArt } from '@/components/HomeSections'
import { CartDrawer } from '@/components/CartDrawer'
import { BrandIcon } from '@/components/BrandIcon'
import { specialOn, specialText } from '@/lib/hours'
import { londonNow } from '@/lib/offers'
import './styles.css'


export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Cafe Nova Bistro, East Twickenham — breakfast & lunch by Richmond Bridge', template: '%s · Cafe Nova Bistro, East Twickenham' },
  description: 'British and Turkish breakfasts, proper lunches and Alchemy coffee, cooked fresh at 424 Richmond Road, East Twickenham — a short walk from Richmond Bridge.',
  icons: { icon: '/brand/nova-icon.svg' },
  openGraph: { type: 'website', siteName: 'Cafe Nova Bistro', locale: 'en_GB', images: [{ url: '/img/og.jpg', width: 1200, height: 630, alt: 'Breakfast at Cafe Nova Bistro, East Twickenham' }] },
  twitter: { card: 'summary_large_image' },
}

export const dynamic = 'force-dynamic'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [theme, settings] = await Promise.all([getActiveTheme(), getSettings()])
  const style = theme?.accent ? ({ '--accent': theme.accent, '--banner-bg': theme.accent, '--banner-fg': '#fff' } as React.CSSProperties) : undefined
  const today = specialOn(settings.specialDays, londonNow().date)
  const closedToday = today && specialText(today) === 'Closed' ? `We’re closed today${today.label ? ` for ${today.label}` : ''}. See you soon.` : null
  const bannerText = closedToday || settings.announcement || theme?.banner
  const decor = theme?.decor && theme.decor !== 'none' ? theme.decor : undefined
  return (
    <html lang="en-GB" style={style} data-theme={theme?.name?.toLowerCase() ?? 'everyday'} data-decor={decor ?? 'none'} className={bannerText ? 'has-banner' : undefined}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {bannerText && (
          <div className="banner" role="note">
            {decor && <SeasonArt decor={decor} small />}
            {theme?.bannerLink && !settings.announcement && !closedToday ? <a href={theme.bannerLink}>{bannerText}</a> : <span>{bannerText}</span>}
          </div>
        )}
        {children}
        <CartDrawer />
        {settings.whatsapp?.show !== false && settings.whatsapp?.number && (
          <a
            className="wa-fab"
            href={`https://wa.me/${settings.whatsapp.number.replace(/\D/g, '')}${settings.whatsapp.message ? `?text=${encodeURIComponent(settings.whatsapp.message)}` : ''}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message Cafe Nova on WhatsApp"
          >
            <BrandIcon name="whatsapp" size={30} color="#fff" />
          </a>
        )}
      </body>
    </html>
  )
}
