import type { CalendarEvent } from './events'

export type DisplayEvent = CalendarEvent & { endDate?: Date }

export const MS_PER_DAY = 24 * 60 * 60 * 1000

export function normalizeDay(d: Date) {
  const copy = new Date(d)
  copy.setHours(0, 0, 0, 0)
  return copy
}

export function isConsecutiveDay(a: Date, b: Date) {
  return normalizeDay(b).getTime() - normalizeDay(a).getTime() === MS_PER_DAY
}

export function formatRange(start: Date, end?: Date, locale: 'en' | 'fr' = 'en') {
  const dateLocale = locale === 'fr' ? 'fr-CA' : 'en-US'
  const s = normalizeDay(start)
  const e = end ? normalizeDay(end) : undefined

  if (!e || e.getTime() === s.getTime()) {
    return s.toLocaleDateString(dateLocale, {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const sameYear = s.getFullYear() === e.getFullYear()
  const sameMonth = sameYear && s.getMonth() === e.getMonth()

  const startStr = s.toLocaleDateString(dateLocale, {
    month: 'long',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' })
  })

  const endStr = e.toLocaleDateString(dateLocale, {
    month: sameMonth ? undefined : 'long',
    day: 'numeric',
    year: 'numeric'
  } as Intl.DateTimeFormatOptions)

  return `${startStr} – ${endStr}`
}

function to24h(hourStr: string, meridian: string): string {
  let h = parseInt(hourStr.split(':')[0], 10)
  const mins = hourStr.includes(':') ? hourStr.split(':')[1] : null
  const m = meridian.toUpperCase()
  if (m === 'PM' && h < 12) h += 12
  if (m === 'AM' && h === 12) h = 0
  return mins ? `${h} h ${mins}` : `${h} h`
}

export function getTimeFromDescription(description?: string, locale: 'en' | 'fr' = 'en') {
  if (!description) return null
  const range = description.match(
    /(\d{1,2}(?::\d{2})?)\s*[–-]\s*(\d{1,2}(?::\d{2})?)\s*(AM|PM|am|pm)/
  )
  if (range) {
    const start = range[1]
    const end = range[2]
    const meridian = range[3].toUpperCase()
    if (locale === 'fr') {
      return `${to24h(start, meridian)} – ${to24h(end, meridian)}`
    }
    return `${start}–${end} ${meridian}`
  }
  // French already in description: "de 17 h à 18 h"
  const frRange = description.match(/de\s+(\d{1,2})\s*h(?:\s*(\d{2}))?\s*à\s+(\d{1,2})\s*h(?:\s*(\d{2}))?/i)
  if (frRange) {
    const a = frRange[2] ? `${frRange[1]} h ${frRange[2]}` : `${frRange[1]} h`
    const b = frRange[4] ? `${frRange[3]} h ${frRange[4]}` : `${frRange[3]} h`
    return `${a} – ${b}`
  }
  const timeMatch = description.match(/(\d{1,2}:\d{2}\s*(?:AM|PM|am|pm))|(\d{1,2}\s*(?:AM|PM|am|pm))/i)
  if (!timeMatch) return null
  if (locale === 'fr') {
    const raw = timeMatch[0]
    const m = raw.match(/(\d{1,2}(?::\d{2})?)\s*(AM|PM|am|pm)/i)
    if (m) return to24h(m[1], m[2])
  }
  return timeMatch[0].replace(/\s*(am|pm)$/i, (m) => ` ${m.trim().toUpperCase()}`)
}

const LOCATION_FR: Record<string, string> = {
  'Abbotsford Seniors Centre': 'Centre pour aînés Abbotsford',
  'Glebe Centre Abbotsford': 'Glebe Centre Abbotsford',
  'Glebe House': 'Glebe House',
  'RGN Student Lounge': 'Salon étudiant du RGN',
  'RGN Atrium': 'Atrium du RGN',
  'UCU lobby': 'Hall du UCU',
  'University Centre': 'Centre universitaire',
  CRX: 'CRX',
}

export function localizeLocation(raw: string | null | undefined, locale: 'en' | 'fr' = 'en') {
  if (!raw) return null
  if (locale !== 'fr') return raw
  return LOCATION_FR[raw] ?? raw
}

export function getLocationFromDescription(description?: string, locale: 'en' | 'fr' = 'en') {
  if (!description) return null
  const locationMatch = description.match(/(?:at|located at|in|à)\s+([^.!—–]+)/i)
  if (!locationMatch) return null
  const raw = locationMatch[1].trim().replace(/[,;:\s]+$/g, '')
  return localizeLocation(raw, locale)
}

export function getEventColor(type: CalendarEvent['type']) {
  switch (type) {
    case 'holiday':
      return 'var(--color-brown-medium)'
    case 'school':
    case 'club':
    default:
      return 'var(--color-brown-medium)'
  }
}

export function getEventTint(type: CalendarEvent['type']) {
  switch (type) {
    case 'holiday':
      return 'rgba(211, 165, 165, 0.12)'
    case 'school':
      return 'rgba(175, 121, 120, 0.10)'
    case 'club':
      return 'rgba(175, 121, 120, 0.06)'
    default:
      return 'rgba(175, 121, 120, 0.08)'
  }
}

export function mergeConsecutiveEvents(
  filteredBase: CalendarEvent[]
): DisplayEvent[] {
  const merged: DisplayEvent[] = []
  let i = 0

  while (i < filteredBase.length) {
    const current = filteredBase[i]
    const keyTitle = current.title
    const keyType = current.type
    const keyDesc = current.description ?? ''

    let endDate: Date | undefined
    let j = i

    while (j + 1 < filteredBase.length) {
      const next = filteredBase[j + 1]
      const nextDesc = next.description ?? ''

      const sameKey = next.title === keyTitle && next.type === keyType && nextDesc === keyDesc
      if (!sameKey) break
      if (!isConsecutiveDay(filteredBase[j].date, next.date)) break

      endDate = next.date
      j++
    }

    merged.push(endDate ? { ...current, endDate } : current)
    i = j + 1
  }

  return merged
}
