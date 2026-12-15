'use client'

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { events } from '../events'
import {
  type DisplayEvent,
  normalizeDay,
  getLocationFromDescription,
  mergeConsecutiveEvents
} from '../shared'
import { useSiteLocale } from '@/lib/siteLocale'
import { upcomingEventsCopy } from '@/lib/upcomingEventsCopy'
import {
  localizePastEventTitle,
  localizePastEventDescription,
} from '@/lib/pastEventsCopy'

const EVENT_TYPE_STICKERS = {
  club: '/assets/events/club.png',
  school: '/assets/events/school.png',
  holiday: '/assets/events/holiday.png',
} as const

/** iPad/Safari CSS sticky often only updates on scroll-up; emulate the push with transforms. */
function needsStickyDatePolyfill() {
  if (typeof window === 'undefined') return false
  if (!window.matchMedia('(min-width: 768px)').matches) return false
  // Tablet widths: always use JS (CSS sticky is unreliable here)
  if (window.matchMedia('(max-width: 1023px)').matches) return true
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const noHover = window.matchMedia('(hover: none)').matches
  const iPadOS =
    navigator.maxTouchPoints > 1 &&
    (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))
  return coarse || noHover || iPadOS
}

const STICKY_DATE_TOP = 92

function useStickyDatePush(revision: string | number) {
  useEffect(() => {
    let active = needsStickyDatePolyfill()
    let raf = 0
    let idleTimer = 0
    let looping = false

    const sync = () => {
      if (!active) return
      document.querySelectorAll<HTMLElement>('[data-date-row]').forEach(row => {
        const pin = row.querySelector<HTMLElement>('[data-date-pin]')
        if (!pin) return
        pin.classList.add('is-js-pinned')
        const rowTop = row.getBoundingClientRect().top
        const maxY = Math.max(0, row.offsetHeight - pin.offsetHeight)
        const y = Math.max(0, Math.min(maxY, STICKY_DATE_TOP - rowTop))
        pin.style.transform = `translate3d(0, ${y}px, 0)`
      })
    }

    const loop = () => {
      sync()
      if (looping) {
        raf = requestAnimationFrame(loop)
      } else {
        raf = 0
        sync()
      }
    }

    const startLoop = () => {
      if (!active) return
      window.clearTimeout(idleTimer)
      if (!looping) {
        looping = true
        raf = requestAnimationFrame(loop)
      }
      idleTimer = window.setTimeout(() => {
        looping = false
      }, 200)
    }

    const onChange = () => {
      active = needsStickyDatePolyfill()
      if (!active) {
        looping = false
        document.querySelectorAll<HTMLElement>('[data-date-pin]').forEach(pin => {
          pin.classList.remove('is-js-pinned')
          pin.style.transform = ''
        })
        return
      }
      startLoop()
    }

    sync()
    window.addEventListener('scroll', startLoop, { passive: true })
    window.addEventListener('resize', onChange)
    document.addEventListener('touchstart', startLoop, { passive: true })
    document.addEventListener('touchmove', startLoop, { passive: true })
    document.addEventListener('touchend', startLoop, { passive: true })

    const tabletMq = window.matchMedia('(min-width: 768px) and (max-width: 1023px)')
    tabletMq.addEventListener('change', onChange)

    return () => {
      window.removeEventListener('scroll', startLoop)
      window.removeEventListener('resize', onChange)
      document.removeEventListener('touchstart', startLoop)
      document.removeEventListener('touchmove', startLoop)
      document.removeEventListener('touchend', startLoop)
      tabletMq.removeEventListener('change', onChange)
      window.clearTimeout(idleTimer)
      looping = false
      if (raf) cancelAnimationFrame(raf)
      document.querySelectorAll<HTMLElement>('[data-date-pin]').forEach(pin => {
        pin.classList.remove('is-js-pinned')
        pin.style.transform = ''
      })
    }
  }, [revision])
}

function UpcomingToolsAndTitle({
  searchQuery,
  setSearchQuery,
  filterType,
  setFilterType,
  reveal,
}: {
  searchQuery: string
  setSearchQuery: (v: string) => void
  filterType: 'all' | 'holiday' | 'school' | 'club'
  setFilterType: (v: 'all' | 'holiday' | 'school' | 'club') => void
  reveal: boolean
}) {
  const { locale } = useSiteLocale()
  const ue = upcomingEventsCopy[locale]
  const [stage, setStage] = useState(0)
  // 0 = hidden, 1 = search/filters, 2 = title, 3 = logo

  useEffect(() => {
    if (!reveal) {
      setStage(0)
      return
    }
    setStage(1)
    const titleTimer = window.setTimeout(() => setStage(2), 750)
    const logoTimer = window.setTimeout(() => setStage(3), 750 + 1000)
    return () => {
      window.clearTimeout(titleTimer)
      window.clearTimeout(logoTimer)
    }
  }, [reveal])

  const searchReady = stage >= 1
  const titleReady = stage >= 2
  const logoReady = stage >= 3

  const filterLabel = (t: typeof filterType) =>
    t === 'all' ? ue.filterAll : t === 'club' ? ue.filterClub : t === 'school' ? ue.filterSchool : ue.filterHoliday

  return (
    <div className="mb-10 md:mb-16 lg:mb-32">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 md:gap-3 mb-20 md:mb-24 lg:mb-48">
        <div
          className={`relative w-full sm:flex-1 sm:max-w-xl md:max-w-xl lg:max-w-3xl transition-all duration-700 ease-out ${searchReady ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'}`}
        >
          <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder={ue.searchPlaceholder} className="w-full h-10 md:h-11 lg:h-12 pl-9 md:pl-10 lg:pl-11 pr-9 md:pr-10 lg:pr-11 rounded-lg md:rounded-xl border-2 focus:outline-none text-sm md:text-[0.95rem] lg:text-base" style={{ fontFamily: 'var(--font-kollektif)', background: 'var(--color-cream)', borderColor: searchQuery ? 'var(--color-brown-dark)' : 'rgba(234, 225, 203, 0.55)', color: 'var(--color-brown-dark)' }} />
          <svg className="absolute left-3 md:left-3.5 lg:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-[1.1rem] md:h-[1.1rem] lg:w-5 lg:h-5" style={{ color: 'var(--color-olive)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          {searchQuery && (
            <button type="button" onClick={() => setSearchQuery('')} className="absolute right-2 md:right-2.5 lg:right-3 top-1/2 -translate-y-1/2 w-7 h-7 md:w-8 md:h-8 lg:w-9 lg:h-9 rounded-lg transition-all" style={{ background: 'rgba(98, 32, 47, 0.1)', color: 'var(--color-brown-dark)' }} aria-label={ue.clearSearch}>
              <svg className="w-4 h-4 md:w-[1.1rem] md:h-[1.1rem] lg:w-5 lg:h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        <div
          className={`flex flex-wrap gap-1.5 md:gap-2 justify-center sm:justify-end shrink-0 transition-all duration-700 ease-out ${searchReady ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-5'}`}
          style={{ transitionDelay: searchReady ? '100ms' : '0ms' }}
        >
          {(['all', 'club', 'school', 'holiday'] as const).map(t => (
            <button key={t} type="button" onClick={() => setFilterType(t)} className="h-8 md:h-9 lg:h-10 px-2.5 md:px-3 lg:px-4 rounded-lg font-semibold text-xs md:text-[0.8rem] lg:text-sm transition-all" style={{ fontFamily: 'var(--font-kollektif)', background: filterType === t ? 'var(--color-brown-dark)' : 'var(--color-cream)', color: filterType === t ? 'var(--color-cream)' : 'var(--color-brown-dark)', border: `2px solid ${filterType === t ? 'var(--color-brown-dark)' : 'rgba(234, 225, 203, 0.55)'}` }}>
              {filterLabel(t)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center gap-3 md:gap-4 lg:gap-5 px-1">
        <h2
          className="text-[2.35rem] sm:text-5xl md:text-5xl lg:text-7xl xl:text-8xl font-bold uppercase tracking-tight text-center leading-[1.05]"
          style={{ fontFamily: 'var(--font-vintage-stylist)', color: 'var(--color-pink-medium)' }}
        >
          {ue.sectionTitleWords.map((word, i) => (
            <span key={word}>
              <span
                className={`inline-block transition-all duration-700 ease-out ${titleReady ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-6 blur-sm'}`}
                style={{ transitionDelay: titleReady ? `${i * 220}ms` : '0ms' }}
              >
                {word}
              </span>
              {i === 0 ? '\u00A0' : ''}
            </span>
          ))}
        </h2>
        <span
          className={`relative flex items-center justify-center flex-shrink-0 w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 transition-all duration-700 ease-out ${logoReady ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-75 -rotate-6'}`}
          style={{
            background: 'var(--color-pink-medium)',
            borderRadius: '9999px',
          }}
        >
          <Image
            src="/images/Y4E_LOGO_TEXT.png"
            alt="Youth 4 Elders Logo"
            width={96}
            height={96}
            priority
            className="object-contain"
            style={{ width: '68%', height: '68%' }}
          />
        </span>
      </div>
    </div>
  )
}

function MobileMonthCarousel({
  events: monthEvents,
  renderCard,
  showTopBadge,
}: {
  events: DisplayEvent[]
  renderCard: (event: DisplayEvent) => ReactNode
  showTopBadge: boolean
}) {
  const { locale } = useSiteLocale()
  const ue = upcomingEventsCopy[locale]
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-mobile-event-card]')
    const amount = card ? card.offsetWidth + 12 : el.clientWidth * 0.8
    el.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  const scrollToIndex = (index: number) => {
    const el = scrollerRef.current
    if (!el) return
    const cards = el.querySelectorAll<HTMLElement>('[data-mobile-event-card]')
    cards[index]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    const updateActive = () => {
      const cards = Array.from(el.querySelectorAll<HTMLElement>('[data-mobile-event-card]'))
      if (!cards.length) return
      const mid = el.getBoundingClientRect().left + el.clientWidth / 2
      let closest = 0
      let closestDist = Infinity
      cards.forEach((card, i) => {
        const rect = card.getBoundingClientRect()
        const dist = Math.abs(rect.left + rect.width / 2 - mid)
        if (dist < closestDist) {
          closestDist = dist
          closest = i
        }
      })
      setActiveIndex(closest)
    }
    el.addEventListener('scroll', updateActive, { passive: true })
    updateActive()
    return () => el.removeEventListener('scroll', updateActive)
  }, [monthEvents.length])

  if (monthEvents.length === 0) return null

  return (
    <div className="md:hidden relative">
      {monthEvents.length > 1 && (
        <div className="mb-3 flex items-center justify-center gap-2.5 px-1">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            className="flex h-6 w-6 items-center justify-center opacity-55"
            style={{ color: 'var(--color-cream)' }}
            aria-label={ue.prevEvent}
          >
            <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.25} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex items-center gap-1.5" role="tablist" aria-label={ue.swipeEvents}>
            {monthEvents.map((event, index) => (
              <button
                key={event.id}
                type="button"
                role="tab"
                aria-label={`${index + 1} ${ue.of} ${monthEvents.length}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => scrollToIndex(index)}
                className="h-1.5 rounded-full transition-all duration-200"
                style={{
                  width: index === activeIndex ? '1.1rem' : '0.375rem',
                  background: index === activeIndex ? 'var(--color-pink-medium)' : 'rgba(251, 247, 232, 0.35)',
                }}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            className="flex h-6 w-6 items-center justify-center opacity-55"
            style={{ color: 'var(--color-cream)' }}
            aria-label={ue.nextEvent}
          >
            <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.25} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}

      <div className="w-full max-w-full">
        <div
          ref={scrollerRef}
          className="flex w-full max-w-full items-start gap-3 overflow-x-auto overscroll-x-contain pt-3 pb-2 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
            touchAction: 'pan-x',
            overscrollBehaviorX: 'contain',
            scrollPaddingInline: 'max(1.25rem, calc(50% - min(39vw, 9.5rem)))',
            paddingInline: 'max(1.25rem, calc(50% - min(39vw, 9.5rem)))',
          }}
        >
          {monthEvents.map((event, eventIndex) => (
            <div
              key={event.id}
              data-mobile-event-card
              className="relative w-[min(78vw,19rem)] max-w-[calc(100vw-2.5rem)] shrink-0 snap-center"
            >
              {showTopBadge && eventIndex === 0 && (
                <div
                  className="pointer-events-none absolute -top-2 right-3 z-20 flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[10px] font-bold uppercase leading-none"
                  style={{
                    background: 'var(--color-pink-medium)',
                    color: 'var(--color-cream)',
                    fontFamily: 'var(--font-kollektif)',
                    border: '2px solid var(--color-cream)',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                  }}
                >
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                  {ue.topPick}
                </div>
              )}
              {renderCard(event)}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function UpcomingEventsPage() {
  const { locale } = useSiteLocale()
  const ue = upcomingEventsCopy[locale]
  const MONTH_NAMES = ue.months
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState<'all' | 'holiday' | 'school' | 'club'>('all')
  const [today, setToday] = useState(() => normalizeDay(new Date()))
  const [heroCardVisible, setHeroCardVisible] = useState(false)
  const [heroTextVisible, setHeroTextVisible] = useState(false)
  const [bannerVisible, setBannerVisible] = useState(false)
  const [toolsVisible, setToolsVisible] = useState(false)
  const [tocOpen, setTocOpen] = useState(false)
  const [tocYear, setTocYear] = useState<number | null>(null)
  const [activeMonthKey, setActiveMonthKey] = useState<number | null>(null)

  useEffect(() => {
    const update = () => setToday(normalizeDay(new Date()))
    update()
    const now = new Date()
    const msUntilMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - now.getTime()
    const t = setTimeout(update, msUntilMidnight)
    return () => clearTimeout(t)
  }, [])

  // Stage reveal: scrapbook → banner → search/title (paced so each finishes before the next)
  useEffect(() => {
    const cardTimer = setTimeout(() => setHeroCardVisible(true), 900)
    const textTimer = setTimeout(() => setHeroTextVisible(true), 1500)
    const bannerTimer = setTimeout(() => setBannerVisible(true), 2500)
    const toolsTimer = setTimeout(() => setToolsVisible(true), 3400)
    return () => {
      clearTimeout(cardTimer)
      clearTimeout(textTimer)
      clearTimeout(bannerTimer)
      clearTimeout(toolsTimer)
    }
  }, [])

  useEffect(() => {
    const prev = document.documentElement.style.scrollBehavior
    document.documentElement.style.scrollBehavior = 'smooth'
    return () => {
      document.documentElement.style.scrollBehavior = prev
    }
  }, [])

  // Phone + tablet: lock horizontal swipe (JS date-push does not need overflow visible)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)')
    const html = document.documentElement
    const body = document.body
    const prevHtml = html.style.overflowX
    const prevBody = body.style.overflowX
    const prevTouch = body.style.touchAction

    const apply = () => {
      if (mq.matches) {
        html.style.overflowX = 'clip'
        body.style.overflowX = 'clip'
        body.style.touchAction = 'pan-y'
      } else {
        html.style.overflowX = ''
        body.style.overflowX = ''
        body.style.touchAction = ''
      }
    }
    apply()
    mq.addEventListener('change', apply)
    return () => {
      mq.removeEventListener('change', apply)
      html.style.overflowX = prevHtml
      body.style.overflowX = prevBody
      body.style.touchAction = prevTouch
    }
  }, [])

  useEffect(() => {
    if (!tocOpen) return
    const isMobile = window.matchMedia('(max-width: 767px)').matches
    if (!isMobile) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [tocOpen])

  const allMergedEvents = useMemo(
    () => mergeConsecutiveEvents([...events].sort((a, b) => a.date.getTime() - b.date.getTime())),
    []
  )

  const upcomingBase = useMemo(() => {
    return allMergedEvents.filter(e => normalizeDay(e.endDate ?? e.date) >= today)
  }, [allMergedEvents, today])

  const filteredBase = useMemo(() => {
    let list = filterType === 'all' ? upcomingBase : upcomingBase.filter(e => e.type === filterType)
    const q = searchQuery.trim().toLowerCase()
    if (q) {
      list = list.filter(e => {
        const title = e.title.toLowerCase()
        const titleFr = localizePastEventTitle(e.title, 'fr').toLowerCase()
        const desc = (e.description ?? '').toLowerCase()
        const descFr = (localizePastEventDescription(e.id, e.description, 'fr') ?? '').toLowerCase()
        const loc = (getLocationFromDescription(e.description) ?? '').toLowerCase()
        return (
          title.includes(q) ||
          titleFr.includes(q) ||
          desc.includes(q) ||
          descFr.includes(q) ||
          (loc && loc.includes(q))
        )
      })
    }
    return [...list].sort((a, b) => a.date.getTime() - b.date.getTime())
  }, [filterType, upcomingBase, searchQuery])

  const displayEvents = filteredBase

  const groupedByMonth = useMemo(() => {
    const dateGroups = new Map<number, DisplayEvent[]>()
    for (const e of displayEvents) {
      const key = normalizeDay(e.date).getTime()
      const arr = dateGroups.get(key) ?? []
      arr.push(e)
      dateGroups.set(key, arr)
    }

    const sortedDates = [...dateGroups.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([k, v]) => ({ startKey: k, date: new Date(k), events: v }))

    const months: {
      monthKey: number
      label: string
      dateGroups: { startKey: number; date: Date; events: DisplayEvent[] }[]
    }[] = []

    for (const group of sortedDates) {
      const monthKey = new Date(group.date.getFullYear(), group.date.getMonth(), 1).getTime()
      const label = `${MONTH_NAMES[group.date.getMonth()]} ${group.date.getFullYear()}`
      const last = months[months.length - 1]
      if (last?.monthKey === monthKey) {
        last.dateGroups.push(group)
      } else {
        months.push({ monthKey, label, dateGroups: [group] })
      }
    }

    return months
  }, [displayEvents, MONTH_NAMES])

  const tocByYear = useMemo(() => {
    const years: { year: number; months: typeof groupedByMonth }[] = []
    for (const month of groupedByMonth) {
      const year = new Date(month.monthKey).getFullYear()
      const last = years[years.length - 1]
      if (last?.year === year) {
        last.months.push(month)
      } else {
        years.push({ year, months: [month] })
      }
    }
    return years
  }, [groupedByMonth])

  const stickyRevision = `${displayEvents.length}:${filterType}:${searchQuery}`
  useStickyDatePush(stickyRevision)

  useEffect(() => {
    if (tocByYear.length === 0) {
      setTocYear(null)
      return
    }
    setTocYear(prev => (prev != null && tocByYear.some(y => y.year === prev) ? prev : tocByYear[0].year))
  }, [tocByYear])

  // Track which month section is currently on screen
  useEffect(() => {
    const sections = groupedByMonth
      .map(m => document.getElementById(`month-${m.monthKey}`))
      .filter((el): el is HTMLElement => !!el)

    if (sections.length === 0) {
      setActiveMonthKey(null)
      return
    }

    const visible = new Map<number, number>()

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          const key = Number(entry.target.id.replace('month-', ''))
          if (entry.isIntersecting) {
            visible.set(key, entry.intersectionRatio)
          } else {
            visible.delete(key)
          }
        }

        if (visible.size === 0) return

        const topMost = [...visible.entries()].sort((a, b) => {
          const aEl = document.getElementById(`month-${a[0]}`)
          const bEl = document.getElementById(`month-${b[0]}`)
          const aTop = aEl?.getBoundingClientRect().top ?? 0
          const bTop = bEl?.getBoundingClientRect().top ?? 0
          // Prefer the section closest to the upper third of the viewport
          const target = window.innerHeight * 0.28
          return Math.abs(aTop - target) - Math.abs(bTop - target)
        })[0]

        if (topMost) setActiveMonthKey(topMost[0])
      },
      {
        root: null,
        rootMargin: '-15% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.55, 0.75],
      }
    )

    sections.forEach(section => observer.observe(section))
    setActiveMonthKey(groupedByMonth[0]?.monthKey ?? null)

    return () => observer.disconnect()
  }, [groupedByMonth])

  // When opening TOC, jump year tab to the month currently on screen
  useEffect(() => {
    if (!tocOpen || activeMonthKey == null) return
    const year = new Date(activeMonthKey).getFullYear()
    if (tocByYear.some(y => y.year === year)) setTocYear(year)
  }, [tocOpen, activeMonthKey, tocByYear])

  const activeTocYear = tocByYear.find(y => y.year === tocYear) ?? tocByYear[0]

  const heroMonthGrid = useMemo(() => {
    const year = today.getFullYear()
    const month = today.getMonth()
    const startPad = new Date(year, month, 1).getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const cells: (number | null)[] = Array.from({ length: startPad }, () => null)
    for (let d = 1; d <= daysInMonth; d++) cells.push(d)
    while (cells.length % 7 !== 0) cells.push(null)
    return cells
  }, [today])

  const heroEventDays = useMemo(() => {
    const days = new Set<number>()
    for (const e of upcomingBase) {
      if (e.type !== 'club') continue
      if (e.date.getFullYear() === today.getFullYear() && e.date.getMonth() === today.getMonth()) {
        days.add(e.date.getDate())
      }
      if (e.endDate && e.endDate.getFullYear() === today.getFullYear() && e.endDate.getMonth() === today.getMonth()) {
        const start = Math.max(1, e.date.getMonth() === today.getMonth() ? e.date.getDate() : 1)
        const end = e.endDate.getDate()
        for (let d = start; d <= end; d++) days.add(d)
      }
    }
    return days
  }, [upcomingBase, today])

  const renderCard = (event: DisplayEvent) => {
    const start = normalizeDay(event.date)
    const end = normalizeDay(event.endDate ?? event.date)
    const isActiveToday = today.getTime() >= start.getTime() && today.getTime() <= end.getTime()
    const shortDate = event.date.toLocaleDateString(ue.dateLocale, { month: 'short', day: 'numeric' })
    const endShort = event.endDate
      ? event.endDate.toLocaleDateString(ue.dateLocale, { month: 'short', day: 'numeric' })
      : null
    const displayTitle = localizePastEventTitle(event.title, locale)
    const displayDescription = localizePastEventDescription(event.id, event.description, locale)

    const typeAccent =
      event.type === 'club'
        ? { bg: 'var(--color-pink-dark)', text: 'var(--color-cream)', label: ue.club, cardBg: 'var(--color-pink-medium)' }
        : event.type === 'school'
          ? { bg: 'var(--color-olive-light)', text: 'var(--color-olive-deep)', label: ue.school, cardBg: 'var(--color-cream)' }
          : { bg: 'rgba(98, 32, 47, 0.12)', text: 'var(--color-brown-dark)', label: ue.holiday, cardBg: 'var(--color-cream)' }

    return (
      <article
        className="upcoming-event-card relative scrapbook-paper w-full overflow-hidden rounded-[1.1rem] md:rounded-[1.35rem] lg:rounded-[1.5rem] border-2 transition-transform duration-300 md:hover:-translate-y-0.5"
        style={{
          background: typeAccent.cardBg,
          borderColor: 'var(--color-brown-dark)',
          boxShadow: '0 10px 28px rgba(98, 32, 47, 0.1), 0 1px 0 rgba(251, 247, 232, 0.85) inset',
        }}
      >
        {/* Soft top accent strip — absolute so it hugs the card edges */}
        <div
          className="absolute inset-x-0 top-0 z-[1] h-1.5 md:h-1.5 lg:h-2"
          style={{ background: typeAccent.bg }}
          aria-hidden
        />

        <div className="relative flex flex-col sm:flex-row gap-4 sm:gap-5 md:gap-5 lg:gap-6 p-4 pt-5 sm:p-5 sm:pt-6 md:p-5 md:pt-6 lg:p-7 lg:pt-8">
          {/* Type sticker */}
          <div
            className="scrapbook-stamp shrink-0 self-start relative w-[4.25rem] h-[4.25rem] md:w-[4.5rem] md:h-[4.5rem] lg:w-[5.25rem] lg:h-[5.25rem] -rotate-6"
          aria-hidden
        >
            <Image
              src={EVENT_TYPE_STICKERS[event.type]}
              alt=""
              width={96}
              height={96}
              className="object-contain w-full h-full drop-shadow-[0_4px_10px_rgba(61,57,10,0.22)]"
            />
        </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2.5 md:mb-3">
              <span
                className="inline-flex items-center px-2.5 py-1 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.14em]"
                style={{
                  fontFamily: 'var(--font-kollektif)',
                  background: event.type === 'club' ? 'var(--color-cream)' : typeAccent.bg,
                  color: event.type === 'club' ? 'var(--color-brown-dark)' : typeAccent.text,
                  borderRadius: '9999px',
                }}
              >
                {typeAccent.label}
              </span>
              {event.endDate && (
                <span
                  className="inline-flex items-center px-2.5 py-1 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.12em]"
                  style={{
                    fontFamily: 'var(--font-kollektif)',
                    color: 'var(--color-brown-dark)',
                    border: '1.5px solid rgba(98, 32, 47, 0.25)',
                    borderRadius: '9999px',
                  }}
                >
                  {ue.multiDay}
                </span>
              )}
              {isActiveToday && (
                <span
                  className="inline-flex items-center px-2.5 py-1 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.12em]"
                  style={{
                    fontFamily: 'var(--font-kollektif)',
                    background: 'var(--color-brown-dark)',
                    color: 'var(--color-cream)',
                    borderRadius: '9999px',
                  }}
                >
                  {ue.today}
                </span>
              )}
            </div>

            <h3
              className="text-xl sm:text-2xl md:text-2xl lg:text-[2.1rem] font-bold leading-tight mb-2"
              style={{ fontFamily: 'var(--font-vintage-stylist)', color: 'var(--color-brown-dark)' }}
            >
              {displayTitle}
            </h3>

            <p
              className="text-sm md:text-base font-semibold tabular-nums mb-2.5 md:mb-3"
              style={{ fontFamily: 'var(--font-kollektif)', color: 'var(--color-olive)' }}
            >
              {shortDate}
              {endShort ? ` – ${endShort}` : ''}
            </p>

            {displayDescription && (
              <p
                className="text-[0.95rem] sm:text-base md:text-[0.95rem] lg:text-lg leading-relaxed"
                style={{ fontFamily: 'var(--font-leiko)', color: 'var(--color-brown-medium)', lineHeight: 1.75 }}
              >
                {displayDescription}
              </p>
            )}
          </div>
        </div>
      </article>
    )
  }

  const renderMobileCard = (event: DisplayEvent) => {
    const shortDate = event.date.toLocaleDateString(ue.dateLocale, { month: 'short', day: 'numeric' })
    const endShort = event.endDate
      ? event.endDate.toLocaleDateString(ue.dateLocale, { month: 'short', day: 'numeric' })
      : null
    const displayTitle = localizePastEventTitle(event.title, locale)
    const displayDescription = localizePastEventDescription(event.id, event.description, locale)
    const typeAccent =
      event.type === 'club'
        ? { bg: 'var(--color-pink-dark)', text: 'var(--color-cream)', label: ue.club, cardBg: 'var(--color-pink-medium)' }
        : event.type === 'school'
          ? { bg: 'var(--color-olive-light)', text: 'var(--color-olive-deep)', label: ue.school, cardBg: 'var(--color-cream)' }
          : { bg: 'rgba(98, 32, 47, 0.12)', text: 'var(--color-brown-dark)', label: ue.holiday, cardBg: 'var(--color-cream)' }

  return (
      <article
        className="relative w-full overflow-hidden rounded-xl border-2"
          style={{
          background: typeAccent.cardBg,
          borderColor: 'var(--color-brown-dark)',
          boxShadow: '0 6px 16px rgba(98, 32, 47, 0.08)',
        }}
      >
        <div className="absolute inset-x-0 top-0 z-[1] h-1.5" style={{ background: typeAccent.bg }} aria-hidden />
        <div
          className="pointer-events-none absolute top-3 right-4 z-10 w-[3.35rem] h-[3.35rem] rotate-[8deg]"
              aria-hidden
            >
          <Image
            src={EVENT_TYPE_STICKERS[event.type]}
            alt=""
            width={56}
            height={56}
            className="object-contain w-full h-full drop-shadow-[0_3px_8px_rgba(61,57,10,0.28)]"
          />
            </div>
        <div className="relative p-3.5 pt-5 pr-[4.25rem]">
          <div className="mb-2">
            <span
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em]"
              style={{
                fontFamily: 'var(--font-kollektif)',
                background: event.type === 'club' ? 'var(--color-cream)' : typeAccent.bg,
                color: event.type === 'club' ? 'var(--color-brown-dark)' : typeAccent.text,
              }}
            >
              {typeAccent.label}
            </span>
          </div>
          <h3
            className="mb-1.5 text-lg font-bold leading-snug"
            style={{ fontFamily: 'var(--font-vintage-stylist)', color: 'var(--color-brown-dark)' }}
          >
            {displayTitle}
          </h3>
          <p
            className="mb-2.5 text-[11px] font-bold tabular-nums leading-none"
            style={{ fontFamily: 'var(--font-kollektif)', color: 'var(--color-olive)' }}
          >
            {shortDate}
            {endShort ? ` – ${endShort}` : ''}
          </p>
          {displayDescription && (
            <p
              className="text-sm leading-relaxed"
              style={{ fontFamily: 'var(--font-leiko)', color: 'var(--color-brown-medium)', lineHeight: 1.65 }}
            >
              {displayDescription}
            </p>
          )}
        </div>
      </article>
    )
  }

  return (
    <div
      className="upcoming-events-page-lock min-h-screen pt-[60px] pb-20 overflow-x-clip max-w-[100vw]"
      style={{ background: 'transparent', touchAction: 'pan-y' }}
    >
      {/* Hero — scrapbook planner calendar */}
      <section className="upcoming-hero mx-3 sm:mx-4 md:mx-10 lg:mx-24 mb-8 md:mb-12 lg:mb-14">
        <div
          className={`upcoming-scrapbook relative scrapbook-paper rounded-[1.25rem] md:rounded-[1.55rem] lg:rounded-[1.75rem] overflow-visible md:overflow-hidden lg:overflow-visible border-2 transition-all duration-700 ease-out ${heroCardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{
            background: 'var(--color-cream)',
            borderColor: 'var(--color-brown-dark)',
            boxShadow: '0 18px 48px rgba(98, 32, 47, 0.14), 0 1px 0 rgba(251, 247, 232, 0.8) inset',
          }}
        >
          {/* Washi tape strips */}
          <div className="washi-tape washi-tape-pink -top-3 left-6 sm:left-8 md:left-12 lg:left-16 -rotate-6" aria-hidden />
          <div className="hidden sm:block washi-tape washi-tape-olive -top-2 right-16 md:right-20 lg:right-28 rotate-3" aria-hidden />

          {/* Paper corner fold */}
          <div className="scrapbook-corner hidden sm:block" aria-hidden />

          <div className="upcoming-scrapbook-inner overflow-hidden rounded-[1.15rem] md:rounded-[1.45rem] lg:rounded-[1.65rem]">
            {/* Calendar binding / header */}
            <div
              className="upcoming-scrapbook-header relative px-4 sm:px-6 md:px-8 lg:px-10 py-3.5 md:py-4 lg:py-5 flex items-center justify-center md:justify-between gap-3 md:gap-3.5 lg:gap-4"
              style={{ background: 'var(--color-brown-dark)' }}
            >
              <div className="hidden md:flex items-center gap-2 md:gap-2 lg:gap-2.5" aria-hidden>
                {[0, 1, 2, 3].map(i => (
                  <span
                    key={i}
                    className="planner-ring w-3 h-3 md:w-3 md:h-3 lg:w-3.5 lg:h-3.5 rounded-full border-2"
                    style={{
                      background: 'var(--color-pink-light)',
                      borderColor: 'rgba(248, 218, 212, 0.5)',
                      animationDelay: `${i * 0.08}s`,
                    }}
                  />
                ))}
              </div>
              <div className="text-center min-w-0 px-1">
                <p
                  className="text-[9px] sm:text-[10px] md:text-[11px] lg:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.28em] mb-1"
                  style={{ fontFamily: 'var(--font-freshwost)', color: 'var(--color-olive-light)' }}
                >
                  {ue.scrapbookEyebrow}
                </p>
                <p
                  className="text-xs sm:text-sm md:text-[0.95rem] lg:text-base font-bold uppercase tracking-[0.14em] sm:tracking-[0.22em]"
                  style={{ fontFamily: 'var(--font-kollektif)', color: 'var(--color-pink-light)' }}
                >
                  {today.toLocaleDateString(ue.dateLocale, { month: 'long', year: 'numeric' })}
                </p>
              </div>
              <div className="hidden md:flex items-center gap-2 md:gap-2 lg:gap-2.5" aria-hidden>
                {[0, 1, 2, 3].map(i => (
                  <span
                    key={i}
                    className="planner-ring w-3 h-3 md:w-3 md:h-3 lg:w-3.5 lg:h-3.5 rounded-full border-2"
                    style={{
                      background: 'var(--color-pink-light)',
                      borderColor: 'rgba(248, 218, 212, 0.5)',
                      animationDelay: `${0.32 + i * 0.08}s`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Calendar page body — side-by-side from tablet up (desktop layout, scaled down) */}
            <div className="upcoming-scrapbook-body grid grid-cols-1 md:grid-cols-2 min-h-0 md:min-h-[320px] lg:min-h-[400px] scrapbook-lines">
              <div className="upcoming-scrapbook-copy relative flex flex-col justify-center px-5 sm:px-6 md:px-8 lg:px-14 py-8 sm:py-10 md:py-10 lg:py-14 border-b-2 md:border-b-0 md:border-r-2" style={{ borderColor: 'rgba(187, 180, 123, 0.45)' }}>
                {/* Polaroid-ish date sticker */}
                <div
                  className={`planner-sticker mb-4 md:mb-4 lg:mb-5 w-fit px-3 py-2 md:px-2.5 md:py-1.5 lg:px-3 lg:py-2 rounded-md border-2 transition-all duration-700 ease-out ${heroTextVisible ? 'opacity-100 translate-y-0 rotate-[-2deg]' : 'opacity-0 translate-y-3'}`}
                  style={{
                    background: 'var(--color-pink-light)',
                    borderColor: 'var(--color-brown-dark)',
                    boxShadow: '2px 3px 0 rgba(98, 32, 47, 0.12)',
                    fontFamily: 'var(--font-kollektif)',
                    color: 'var(--color-brown-dark)',
                  }}
                >
                  <span className="text-[10px] md:text-[9px] lg:text-[10px] font-bold uppercase tracking-widest block">{ue.today}</span>
                  <span className="text-sm md:text-[0.8rem] lg:text-sm font-bold">
                    {today.toLocaleDateString(ue.dateLocale, { weekday: 'short' })} · {today.getDate()}
                  </span>
                </div>

                <h1
                  className={`text-[1.75rem] leading-[1.12] sm:text-3xl md:text-3xl lg:text-5xl font-bold uppercase tracking-tight mb-3 md:mb-3 lg:mb-4 transition-all duration-700 ease-out ${heroTextVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ fontFamily: 'var(--font-kollektif)', color: 'var(--color-brown-dark)', transitionDelay: heroTextVisible ? '180ms' : '0ms' }}
                >
                  {ue.heroTitle}
            </h1>
            <p
                  className={`upcoming-scrapbook-desc text-[0.95rem] sm:text-base md:text-base lg:text-lg max-w-md mb-6 md:mb-5 lg:mb-8 transition-all duration-700 ease-out ${heroTextVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                  style={{ fontFamily: 'var(--font-leiko)', color: 'var(--color-olive)', lineHeight: '1.6', transitionDelay: heroTextVisible ? '340ms' : '0ms' }}
                >
                  {ue.heroBody}
                </p>
                <p
                  className={`upcoming-scrapbook-cue inline-block w-fit max-w-full text-xs md:text-sm lg:text-base italic px-2 py-0.5 md:px-2 md:py-0.5 lg:px-2.5 lg:py-1 transition-all duration-700 ease-out ${heroTextVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                  style={{
                    fontFamily: 'var(--font-leiko)',
                    color: 'var(--color-brown-dark)',
                    background: 'linear-gradient(transparent 55%, var(--color-pink-medium) 55%)',
                    boxDecorationBreak: 'clone',
                    WebkitBoxDecorationBreak: 'clone',
                    transitionDelay: heroTextVisible ? '500ms' : '0ms',
                  }}
                >
                  {ue.heroCue}
                </p>
          </div>

              <div
                className={`upcoming-scrapbook-calendar relative px-4 sm:px-5 md:px-6 lg:px-10 py-6 sm:py-8 md:py-8 lg:py-10 flex flex-col justify-center transition-all duration-700 ease-out ${heroTextVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                style={{ transitionDelay: heroTextVisible ? '280ms' : '0ms' }}
              >
                <div className="grid grid-cols-7 gap-1 sm:gap-1.5 md:gap-1.5 lg:gap-2 mb-2 upcoming-cal-weekdays">
                  {ue.weekdaysShort.map((label, i) => (
                    <div
                      key={`${label}-${i}`}
                      className="text-center text-[9px] sm:text-[10px] md:text-[10px] lg:text-xs font-bold uppercase tracking-wider py-1"
                      style={{ fontFamily: 'var(--font-freshwost)', color: 'var(--color-olive)' }}
                    >
                      {label}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1 sm:gap-1.5 md:gap-1.5 lg:gap-2 upcoming-cal-days">
                  {heroMonthGrid.map((day, i) => {
                    const isToday = day === today.getDate()
                    const hasEvent = day != null && heroEventDays.has(day)
                    const isPast = day != null && day < today.getDate()
                    return (
                      <div
                        key={i}
                        className="relative aspect-square rounded-md sm:rounded-lg flex flex-col items-center justify-center text-[11px] sm:text-sm md:text-sm lg:text-base font-bold tabular-nums"
                        style={{
                          fontFamily: 'var(--font-kollektif)',
                          background: day == null
                            ? 'transparent'
                            : isToday
                              ? 'var(--color-brown-dark)'
                              : isPast
                                ? 'rgba(187, 180, 123, 0.18)'
                                : 'var(--color-pink-light)',
                          color: day == null
                            ? 'transparent'
                            : isToday
                              ? 'var(--color-pink-light)'
                              : isPast
                                ? 'rgba(111, 101, 9, 0.45)'
                                : 'var(--color-brown-dark)',
                          boxShadow: isToday ? '0 4px 12px rgba(98, 32, 47, 0.28)' : undefined,
                          transform: isToday ? 'rotate(-2deg) scale(1.05)' : undefined,
                          zIndex: isToday ? 2 : 1,
                        }}
                      >
                        {day ?? ''}
                        {hasEvent && !isToday && (
                          <span
                            className="absolute bottom-0.5 sm:bottom-1 w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full"
                            style={{ background: 'var(--color-pink-dark)' }}
                          />
                        )}
                        {hasEvent && isToday && (
                          <span
                            className="absolute bottom-0.5 sm:bottom-1 w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full"
                            style={{ background: 'var(--color-pink-light)' }}
                          />
                        )}
                      </div>
                    )
                  })}
                </div>
                <p
                  className="mt-3 sm:mt-4 md:mt-3 lg:mt-4 text-[10px] sm:text-[11px] md:text-[10px] lg:text-xs font-semibold uppercase tracking-widest"
                  style={{ fontFamily: 'var(--font-kollektif)', color: 'var(--color-olive)' }}
                >
                  {ue.calendarDots}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Short programs teaser — full detail lives on Club Info */}
      <section className="mx-3 sm:mx-4 md:mx-10 lg:mx-24 mb-10 md:mb-12 lg:mb-16">
        {/* Mobile: slim banner */}
        <Link
          href="/club-info#programs"
          className={`md:hidden flex items-center gap-3 rounded-2xl border-2 px-4 py-3 transition-all duration-700 ease-out ${
            bannerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{
            background: 'var(--color-brown-dark)',
            borderColor: 'var(--color-brown-dark)',
            boxShadow: '0 8px 20px rgba(98, 32, 47, 0.22)',
          }}
        >
          <div className="min-w-0 flex-1">
            <p
              className="mb-0.5 text-[9px] font-bold uppercase tracking-[0.18em]"
              style={{ fontFamily: 'var(--font-freshwost)', color: 'var(--color-olive-light)' }}
            >
              {ue.sessionsEyebrow}
            </p>
            <h2
              className="text-lg font-bold leading-tight"
              style={{ fontFamily: 'var(--font-vintage-stylist)', color: 'var(--color-olive-light)' }}
            >
              {ue.whatY4eOffers}
            </h2>
          </div>
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
            style={{ background: 'var(--color-olive-light)', color: 'var(--color-brown-dark)' }}
            aria-hidden
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </Link>

        {/* Tablet/Desktop: full teaser (thin on tablet) */}
        <div
          className={`upcoming-programs-banner relative hidden overflow-hidden rounded-[1.25rem] lg:rounded-[1.75rem] border-2 px-5 py-3.5 md:px-5 md:py-3.5 lg:px-9 lg:py-8 md:block transition-all duration-700 ease-out ${
            bannerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{
            background: 'var(--color-brown-dark)',
            borderColor: 'var(--color-brown-dark)',
            boxShadow: '0 12px 32px rgba(98, 32, 47, 0.28)',
          }}
        >
          <div className="flex flex-row items-center lg:items-end justify-between gap-4 lg:gap-10">
            <div className="min-w-0 max-w-2xl">
              <p
                className="mb-0.5 lg:mb-2 text-[10px] lg:text-xs font-bold uppercase tracking-[0.2em]"
                style={{ fontFamily: 'var(--font-freshwost)', color: 'var(--color-olive-light)' }}
              >
                {ue.sessionsEyebrow}
              </p>
              <h2
                className="mb-1 lg:mb-2.5 text-xl md:text-2xl lg:text-4xl font-bold leading-tight"
                style={{ fontFamily: 'var(--font-vintage-stylist)', color: 'var(--color-olive-light)' }}
              >
                {ue.whatY4eOffers}
              </h2>
              <p
                className="md:block lg:hidden text-[0.8rem] leading-snug max-w-lg"
                style={{ fontFamily: 'var(--font-leiko)', color: 'var(--color-olive-light)', opacity: 0.9 }}
              >
                {ue.programsTeaserShort}
              </p>
              <p
                className="hidden lg:block text-base leading-relaxed"
                style={{ fontFamily: 'var(--font-leiko)', color: 'var(--color-olive-light)', lineHeight: 1.65, opacity: 0.9 }}
              >
                {ue.programsTeaserLong}
              </p>
        </div>

            <Link
              href="/club-info#programs"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border-2 px-3 py-1.5 lg:px-4 lg:py-2 text-[11px] lg:text-sm font-bold uppercase tracking-[0.1em] transition-transform duration-300 hover:-translate-y-0.5"
              style={{
                fontFamily: 'var(--font-kollektif)',
                background: 'var(--color-olive-light)',
                borderColor: 'var(--color-olive-light)',
                color: 'var(--color-brown-dark)',
              }}
            >
              {ue.clubInfo}
              <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
      </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-8 md:py-14 w-full max-w-[100vw] overflow-x-clip box-border">
        <UpcomingToolsAndTitle
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filterType={filterType}
          setFilterType={setFilterType}
          reveal={toolsVisible}
        />

        <section id="events-grid" className="scroll-mt-28 md:pr-0">
          {groupedByMonth.length > 0 ? (
            <>
              {/* Blurred backdrop when month TOC is open */}
              <div
                aria-hidden={!tocOpen}
                onClick={() => setTocOpen(false)}
                className="fixed inset-0 z-30 transition-opacity duration-300 ease-out"
                style={{
                  background: 'rgba(61, 57, 10, 0.28)',
                  backdropFilter: 'blur(6px)',
                  WebkitBackdropFilter: 'blur(6px)',
                  opacity: tocOpen ? 1 : 0,
                  pointerEvents: tocOpen ? 'auto' : 'none',
                }}
              />

              {/* Mobile TOC — floating controls + bottom sheet */}
              <div className="md:hidden">
                <div
                  className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-end"
                  style={{
                    paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom, 0px))',
                    paddingRight: 'max(0.75rem, env(safe-area-inset-right, 0px))',
                    paddingLeft: 'max(0.75rem, env(safe-area-inset-left, 0px))',
                  }}
                >
                  <div className="pointer-events-auto flex max-w-full flex-col items-end gap-2">
                    <button
                      type="button"
                      onClick={() => setTocOpen(open => !open)}
                      aria-expanded={tocOpen}
                      aria-controls="month-toc-panel-mobile"
                      aria-label={tocOpen ? ue.closeContents : ue.openMonthContents}
                      className="flex items-center gap-1.5 rounded-full border-2 px-3 py-2 shadow-lg"
                      style={{
                        fontFamily: 'var(--font-kollektif)',
                        background: 'var(--color-olive-light)',
                        borderColor: 'var(--color-olive-deep)',
                        color: 'var(--color-olive-deep)',
                      }}
                    >
                      <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h10M4 18h14" />
                      </svg>
                      <span className="text-[10px] font-bold uppercase tracking-[0.12em]">{ue.scrollTo}</span>
            </button>
        </div>
                </div>

                <div
                  id="month-toc-panel-mobile"
                  role="dialog"
                  aria-label={ue.scrollToMonth}
                  aria-hidden={!tocOpen}
                  className="fixed inset-x-0 bottom-0 z-[60] w-full max-w-[100vw] transition-transform duration-300 ease-out"
                  style={{
                    transform: tocOpen ? 'translateY(0)' : 'translateY(110%)',
                    pointerEvents: tocOpen ? 'auto' : 'none',
                  }}
                >
                  <div
                    className="box-border w-full max-w-[100vw] rounded-t-[1.5rem] border-2 border-b-0 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3"
                    style={{
                      background: 'var(--color-cream)',
                      borderColor: 'var(--color-olive-deep)',
                      boxShadow: '0 -12px 40px rgba(61, 57, 10, 0.22)',
                      maxHeight: 'min(70vh, 28rem)',
                    }}
                  >
                    <div className="mx-auto mb-3 h-1 w-10 rounded-full" style={{ background: 'rgba(61, 57, 10, 0.2)' }} aria-hidden />
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <p
                        className="min-w-0 text-sm font-bold uppercase tracking-[0.16em]"
                        style={{ fontFamily: 'var(--font-kollektif)', color: 'var(--color-olive-deep)' }}
                      >
                        {ue.jumpToMonth}
                      </p>
                      <button
                        type="button"
                        onClick={() => setTocOpen(false)}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                        style={{ background: 'rgba(111, 101, 9, 0.12)', color: 'var(--color-olive-deep)' }}
                        aria-label={ue.close}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
        </div>

                    <div
                      className="mb-3 grid w-full gap-2"
                      style={{ gridTemplateColumns: `repeat(${Math.min(tocByYear.length || 1, 3)}, minmax(0, 1fr))` }}
                      role="tablist"
                      aria-label={ue.year}
                    >
                      {tocByYear.map(({ year }) => {
                        const isActive = activeTocYear?.year === year
                        return (
                          <button
                            key={year}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setTocYear(year)}
                            className="min-w-0 rounded-full border-2 px-3 py-2 text-sm font-bold tabular-nums transition-colors"
                            style={{
                              fontFamily: 'var(--font-kollektif)',
                              background: isActive ? 'var(--color-olive-light)' : 'transparent',
                              borderColor: 'var(--color-olive-deep)',
                              color: 'var(--color-olive-deep)',
                            }}
                          >
                            {year}
                          </button>
                        )
                      })}
                    </div>

                    <ul
                      key={activeTocYear?.year}
                      className="grid w-full grid-cols-3 gap-2 overflow-y-auto overscroll-contain pb-2"
                      style={{ maxHeight: 'min(42vh, 16rem)' }}
                    >
                      {(activeTocYear?.months ?? []).map(month => {
                        const monthName = MONTH_NAMES[new Date(month.monthKey).getMonth()].slice(0, 3)
                        const isCurrent = activeMonthKey === month.monthKey
                        return (
                          <li key={month.monthKey} className="min-w-0">
                            <a
                              href={`#month-${month.monthKey}`}
                              onClick={() => setTocOpen(false)}
                              aria-current={isCurrent ? 'true' : undefined}
                              className="flex min-h-[3rem] w-full items-center justify-center rounded-xl border-2 px-1.5 py-3 text-center text-sm font-bold tracking-tight transition-colors"
                              style={{
                                fontFamily: 'var(--font-kollektif)',
                                color: 'var(--color-olive-deep)',
                                background: isCurrent ? 'rgba(111, 101, 9, 0.14)' : 'var(--color-cream)',
                                borderColor: isCurrent ? 'var(--color-olive-deep)' : 'rgba(61, 57, 10, 0.18)',
                              }}
                            >
                              {monthName}
                            </a>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Desktop/tablet TOC — peek tab stays inside viewport */}
              <div
                className="upcoming-month-toc hidden md:flex fixed right-0 top-1/2 z-40 -translate-y-1/2 items-stretch"
              >
                <button
                  type="button"
                  onClick={() => setTocOpen(open => !open)}
                  aria-expanded={tocOpen}
                  aria-controls="month-toc-panel"
                  aria-label={tocOpen ? ue.closeContents : ue.openContents}
                  className={`relative z-10 flex items-center gap-1.5 self-center rounded-l-[1.75rem] border-2 border-r-0 px-2.5 py-6 ${tocOpen ? '' : 'animate-month-tab-peek'}`}
                  style={{
                    fontFamily: 'var(--font-kollektif)',
                    background: 'var(--color-olive-light)',
                    borderColor: 'var(--color-olive-deep)',
                    color: 'var(--color-olive-deep)',
                  }}
                >
                  <svg
                    className={`w-4 h-4 shrink-0 transition-transform duration-300 ${tocOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                  </svg>
                  <span
                    className="text-[10px] font-bold uppercase tracking-[0.2em]"
                    style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                  >
                    {ue.scrollTo}
                  </span>
                </button>

                <nav
                  id="month-toc-panel"
                  aria-label={ue.scrollToMonth}
                  className="overflow-hidden transition-all duration-300 ease-out"
                  style={{
                    width: tocOpen ? '13.5rem' : '0',
                    opacity: tocOpen ? 1 : 0,
                    pointerEvents: tocOpen ? 'auto' : 'none',
                  }}
                >
                  <div
                    className="w-[13.5rem] max-h-[75vh] flex flex-col"
                    style={{
                      filter: 'drop-shadow(-8px 4px 20px rgba(61, 57, 10, 0.22))',
                    }}
                  >
                    {/* Folder year tabs — flush seam with folder body */}
                    <div className="relative z-[3] flex items-stretch -mb-[2px]" role="tablist" aria-label={ue.year}>
                      {tocByYear.map(({ year }, index) => {
                        const isActive = activeTocYear?.year === year
                        return (
                          <button
                            key={year}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setTocYear(year)}
                            className={`year-folder-tab relative flex-1 min-w-0 px-2 text-xs font-bold tabular-nums ${
                              isActive ? 'is-front' : 'is-back'
                            }`}
                            style={{
                              fontFamily: 'var(--font-kollektif)',
                              color: 'var(--color-olive-deep)',
                              zIndex: isActive ? 5 : index + 1,
                              marginLeft: index === 0 ? 0 : '-2px',
                            }}
                          >
                            {year}
                          </button>
                        )
                      })}
                    </div>

                    {/* Folder body */}
                    <div
                      role="tabpanel"
                      className="relative z-[2] overflow-y-auto border-2 px-3 py-3.5"
                      style={{
                        background: 'var(--color-cream)',
                        borderColor: 'var(--color-olive-deep)',
                        borderRadius: '0 0 12px 12px',
                        maxHeight: 'min(62vh, 26rem)',
                      }}
                    >
                      <ul
                        key={activeTocYear?.year}
                        className="flex flex-col gap-1 year-folder-panel-in"
                      >
                        {(activeTocYear?.months ?? []).map(month => {
                          const monthName = MONTH_NAMES[new Date(month.monthKey).getMonth()].slice(0, 3)
                          const isCurrent = activeMonthKey === month.monthKey
                          return (
                            <li key={month.monthKey}>
                              <a
                                href={`#month-${month.monthKey}`}
                                onClick={() => setTocOpen(false)}
                                aria-current={isCurrent ? 'true' : undefined}
                                className={`block rounded-xl px-3 py-2 tracking-tight transition-all duration-200 hover:bg-[rgba(111,101,9,0.14)] hover:translate-x-0.5 ${
                                  isCurrent
                                    ? 'text-xl font-extrabold bg-[rgba(111,101,9,0.1)]'
                                    : 'text-lg font-semibold opacity-80 hover:opacity-100'
                                }`}
                                style={{ fontFamily: 'var(--font-kollektif)', color: 'var(--color-olive-deep)' }}
                              >
                                {monthName}
                              </a>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  </div>
                </nav>
              </div>

              <div className="space-y-12 md:space-y-20 lg:space-y-28">
                {tocByYear.map(({ year, months }, yearIndex) => {
                  const yearEventCount = months.reduce(
                    (n, m) => n + m.dateGroups.reduce((c, g) => c + g.events.length, 0),
                    0
                  )
                  return (
                    <div key={year} className={yearIndex > 0 ? 'pt-4 md:pt-8 lg:pt-12' : ''}>
                      {/* Year divider */}
                      <div
                        className="flex items-baseline gap-3 md:gap-4 lg:gap-6 mb-7 md:mb-10 lg:mb-14"
                        style={{ borderBottom: '2px solid rgba(234, 225, 203, 0.4)' }}
                      >
                        <h2
                          className="text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-none pb-2 md:pb-3 lg:pb-4"
                          style={{ fontFamily: 'var(--font-kollektif)', color: 'var(--color-pink-medium)' }}
                        >
                          {year}
                </h2>
                        <span
                          className="text-xs sm:text-sm md:text-sm lg:text-base font-semibold tabular-nums pb-2 md:pb-3 lg:pb-4"
                          style={{ fontFamily: 'var(--font-kollektif)', color: 'var(--color-olive-light)' }}
                        >
                          {yearEventCount}{' '}
                          {yearEventCount === 1 ? ue.eventSingular : ue.eventPlural}
                        </span>
              </div>

                      <div className="space-y-10 md:space-y-14 lg:space-y-20">
                        {months.map((month, monthIndexInYear) => {
                  const eventCount = month.dateGroups.reduce((n, g) => n + g.events.length, 0)
                          const monthName = MONTH_NAMES[new Date(month.monthKey).getMonth()]
                          const isFirstMonthOverall = yearIndex === 0 && monthIndexInYear === 0
                  return (
                  <section
                    key={month.monthKey}
                              id={`month-${month.monthKey}`}
                              className="scroll-mt-28"
                  >
                              <div className="flex items-end justify-between gap-3 md:gap-4 mb-5 md:mb-7 lg:mb-10">
                      <h3
                                  className="text-2xl sm:text-3xl md:text-3xl lg:text-5xl xl:text-6xl font-bold uppercase tracking-tight leading-[1.05]"
                                  style={{ fontFamily: 'var(--font-kollektif)', color: 'var(--color-pink-medium)' }}
                      >
                                  {monthName}
                      </h3>
                      <span
                                  className="text-xs sm:text-sm md:text-sm lg:text-base font-semibold tabular-nums shrink-0 pb-1"
                        style={{ fontFamily: 'var(--font-kollektif)', color: 'var(--color-olive-light)' }}
                      >
                        {eventCount}{' '}
                        {eventCount === 1 ? ue.eventSingular : ue.eventPlural}
                      </span>
                    </div>

                              {/* Mobile: horizontal swipe carousel per month */}
                              <MobileMonthCarousel
                                events={month.dateGroups.flatMap(group => group.events)}
                                renderCard={renderMobileCard}
                                showTopBadge={isFirstMonthOverall}
                              />

                              {/* Tablet/Desktop: date-grouped list (same sticky push as desktop) */}
                              <div className="hidden md:block space-y-14 lg:space-y-16">
                      {month.dateGroups.map((group, groupIndex) => (
                                  <div key={group.startKey} data-date-row className="grid grid-cols-12 items-stretch gap-5 lg:gap-8">
                                    <div className="col-span-3 self-stretch relative min-h-full">
                                      <div className="upcoming-sticky-date" data-date-pin>
                                        <div
                                          className="w-full rounded-xl border-2 px-3.5 py-2 md:px-4 md:py-2.5 lg:px-5 lg:py-2.5"
                                style={{
                                            background: 'var(--color-olive-light)',
                                            borderColor: 'var(--color-brown-dark)',
                                            boxShadow: '0 4px 14px rgba(73, 47, 30, 0.1)'
                                          }}
                                        >
                                          <div className="text-xs md:text-sm font-semibold leading-none mb-1 tracking-tight" style={{ fontFamily: 'var(--font-kollektif)', color: 'var(--color-brown-dark)' }}>
                                            {group.date.toLocaleDateString(ue.dateLocale, { weekday: 'short' })}
                                </div>
                                          <div className="text-2xl md:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-none" style={{ fontFamily: 'var(--font-kollektif)', color: 'var(--color-brown-dark)' }}>
                                  {group.date.toLocaleDateString(ue.dateLocale, { month: 'short', day: 'numeric' })}
                                </div>
                                </div>
                              </div>
                            </div>
                                    <div className="col-span-9">
                                      <div className="flex flex-col gap-5 lg:gap-6">
                              {group.events.map((event, eventIndex) => (
                                <div key={event.id} className="relative">
                                            {isFirstMonthOverall && groupIndex === 0 && eventIndex === 0 && (
                                    <div className="pointer-events-none absolute -top-2 right-3 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-bold uppercase" style={{ background: 'var(--color-pink-medium)', color: 'var(--color-cream)', fontFamily: 'var(--font-kollektif)', boxShadow: '0 2px 8px rgba(0,0,0,0.12)', border: '2px solid var(--color-cream)' }}>
                                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                      </svg>
                                      {ue.topPick}
                                    </div>
                                  )}
                                  {renderCard(event)}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                  )
                })}
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-10 md:mt-16 lg:mt-24 flex flex-col items-center text-center gap-1.5 md:gap-2.5 lg:gap-3 px-3">
                <p
                  className="text-xs md:text-base lg:text-lg leading-snug md:leading-normal max-w-[18rem] md:max-w-none md:whitespace-nowrap"
                  style={{ fontFamily: 'var(--font-leiko)', color: 'var(--color-olive-light)' }}
                >
                  {ue.lookingBack}
                </p>
                <Link
                  href="/events/past"
                  className="past-events-link group inline-flex items-center gap-1 md:gap-1.5 text-[11px] md:text-sm lg:text-base font-semibold"
                  style={{ fontFamily: 'var(--font-kollektif)', color: 'var(--color-cream)' }}
                >
                  <span className="past-events-link-text">{ue.checkPast}</span>
                  <svg
                    className="past-events-link-arrow w-3 h-3 md:w-4 md:h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.25} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center text-center py-24 md:py-32 max-w-md mx-auto">
              <svg
                className="w-14 h-14 mb-8"
                style={{ color: 'var(--color-olive-light)' }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              <h3
                className="text-2xl md:text-3xl font-normal mb-3"
                style={{ fontFamily: 'var(--font-leiko)', color: 'var(--color-cream)' }}
              >
                {ue.noUpcomingFound}
              </h3>
              <p
                className="text-base mb-10 leading-relaxed"
                style={{ fontFamily: 'var(--font-leiko)', color: 'var(--color-olive-light)' }}
              >
                {ue.noUpcomingHint}
              </p>
              <Link
                href="/events/past"
                className="inline-block px-6 py-3 rounded-xl font-semibold transition-opacity hover:opacity-90"
                style={{
                  fontFamily: 'var(--font-kollektif)',
                  background: 'var(--color-brown-dark)',
                  color: 'var(--color-cream)',
                }}
              >
                {ue.pastEvents}
              </Link>
            </div>
          )}
        </section>

      </div>
    </div>
  )
}
