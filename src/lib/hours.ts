import { londonNow } from './offers'

export type SpecialDay = { id?: string | null; date: string; label?: string | null; closed?: boolean | null; opens?: string | null; closes?: string | null }
type Hours = { days: string; time: string; id?: string | null }[]

const HM = /^([01]?\d|2[0-3]):([0-5]\d)$/
const hm12 = (t: string) => { const m = t.match(HM); if (!m) return t; const h = Number(m[1]); return `${h % 12 || 12}${m[2] !== '00' ? ':' + m[2] : ''}${h < 12 ? 'am' : 'pm'}` }
/** Date fields are stored as an instant; the calendar day the café picked is the London one. */
export const dayOf = (iso: string) => londonNow(new Date(iso)).date
export const specialText = (d: SpecialDay) => (d.closed || !d.opens || !d.closes ? 'Closed' : `${hm12(d.opens)} – ${hm12(d.closes)}`)
export const specialOn = (days: SpecialDay[] | null | undefined, date: string) => (days ?? []).find((d) => dayOf(d.date) === date) ?? null

/** Special days from today up to three weeks ahead. */
export function upcomingSpecial(days: SpecialDay[] | null | undefined, now = new Date()) {
  const from = londonNow(now).date, to = londonNow(new Date(now.getTime() + 21 * 864e5)).date
  return (days ?? []).filter((d) => { const x = dayOf(d.date); return x >= from && x <= to }).sort((a, b) => a.date.localeCompare(b.date))
}

/** Christmas Eve to New Year's Day: ask people to check until the café has entered its holiday hours. */
export function holidayUnconfirmed(days: SpecialDay[] | null | undefined, now = new Date()) {
  const d = londonNow(now).date.slice(5)
  return (d >= '12-24' || d === '01-01') && upcomingSpecial(days, now).length === 0
}

const NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const to24 = (t: string) => { const m = t.trim().toLowerCase().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)$/); if (!m) return null; const h = (Number(m[1]) % 12) + (m[3] === 'pm' ? 12 : 0); return `${String(h).padStart(2, '0')}:${m[2] ?? '00'}` }

/** schema.org opening hours from the plain lines in the CMS ("Monday – Friday", "7am – 5pm"). Lines it can't read are left out. */
export function hoursSchema(hours: Hours | null | undefined) {
  return (hours ?? []).flatMap((h) => {
    const [o, c] = h.time.split(/[–—-]/).map(to24)
    const found = NAMES.map((n, i) => (h.days.toLowerCase().includes(n.slice(0, 3).toLowerCase()) ? i : -1)).filter((i) => i >= 0)
    if (!o || !c || !found.length) return []
    const range = /[–—]|\bto\b| - /.test(h.days) && found.length === 2
    const dayOfWeek = range ? NAMES.slice(found[0], found[1] + 1) : found.map((i) => NAMES[i])
    return [{ '@type': 'OpeningHoursSpecification', dayOfWeek, opens: o, closes: c }]
  })
}
export const specialSchema = (days: SpecialDay[] | null | undefined) =>
  upcomingSpecial(days).map((d) => { const day = dayOf(d.date); const shut = specialText(d) === 'Closed'; return { '@type': 'OpeningHoursSpecification', validFrom: day, validThrough: day, opens: shut ? '00:00' : d.opens, closes: shut ? '00:00' : d.closes } })
