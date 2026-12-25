import { dayOf, holidayUnconfirmed, specialText, upcomingSpecial, type SpecialDay } from '@/lib/hours'

/** Opening hours plus any special days (holidays, closures) coming up. */
export function Hours({ s }: { s: { hours?: { days: string; time: string }[] | null; specialDays?: SpecialDay[] | null; phone?: string | null } }) {
  const special = upcomingSpecial(s.specialDays)
  return (
    <>
      <ul className="hours">{s.hours?.map((h) => <li key={h.days}><span>{h.days}</span><span>{h.time}</span></li>)}</ul>
      {special.length > 0 && (
        <ul className="hours hours--special" aria-label="Special opening hours">
          {special.map((d) => (
            <li key={d.id ?? d.date}>
              <span>{new Date(`${dayOf(d.date)}T12:00:00Z`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Europe/London' })}{d.label && <small>{d.label}</small>}</span>
              <span>{specialText(d)}</span>
            </li>
          ))}
        </ul>
      )}
      {holidayUnconfirmed(s.specialDays) && <p className="hours__note">Hours may be different over Christmas and New Year{s.phone ? <> — please call <a href={`tel:${s.phone.replace(/\s/g, '')}`}>{s.phone}</a> before you visit.</> : '. Please check before you visit.'}</p>}
    </>
  )
}
