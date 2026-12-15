'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { usePathname } from 'next/navigation'
import { useSiteLocale } from '@/lib/siteLocale'

export default function NavigationBar() {
  const [hoveredDropdown, setHoveredDropdown] = useState<string | null>(null)
  const [closingDropdown, setClosingDropdown] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileMenuPhase, setMobileMenuPhase] = useState<'closed' | 'opening' | 'open' | 'closing'>('closed')
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false)
  const [mobileEventsOpen, setMobileEventsOpen] = useState(false)
  const [showBrandTitle, setShowBrandTitle] = useState(false)
  const [memorySheetOpen, setMemorySheetOpen] = useState(false)
  const { locale, setSiteLocale, mounted, t } = useSiteLocale()
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  // Phone / portrait tablet (<1024): hamburger.
  // Landscape tablet (lg): page links, no title. Desktop (xl+): original spacing + title.
  const drawerBreakpointClass = 'lg:hidden'
  const inlineNavBreakpointClass = 'hidden lg:flex'
  // Landscape tablet (lg): same right-aligned spacing for EN + FR; xl keeps roomier desktop
  const navLinkClass =
    locale === 'fr'
      ? 'text-xs lg:text-[0.9rem] xl:text-[0.95rem] font-medium whitespace-nowrap px-1 py-1.5 lg:px-1.5 xl:px-2.5 xl:py-2'
      : 'text-sm lg:text-[0.9rem] xl:text-base font-medium whitespace-nowrap px-1.5 py-1.5 lg:px-1.5 xl:px-3 xl:py-2'
  const desktopNavGapClass =
    locale === 'fr' ? 'gap-1 lg:gap-2.5 xl:gap-5' : 'gap-1.5 lg:gap-2.5 xl:gap-8'
  const navInnerPadClass = 'px-2 sm:px-3 lg:px-3 xl:px-8'
  const navRowGapClass = 'gap-1.5 lg:gap-3 xl:gap-6'
  const navDropdownChevronGapClass = 'gap-1'
  const tapNavRef = useRef(false)
  const whoWeAreDropdownRef = useRef<HTMLDivElement>(null)
  const eventsDropdownRef = useRef<HTMLDivElement>(null)
  const whoWeAreMenuRef = useRef<HTMLDivElement>(null)
  const eventsMenuRef = useRef<HTMLDivElement>(null)
  const whoWeAreBtnRef = useRef<HTMLButtonElement>(null)
  const eventsBtnRef = useRef<HTMLButtonElement>(null)
  const [menuPos, setMenuPos] = useState<{ id: string; top: number; left: number } | null>(null)
  const [portalReady, setPortalReady] = useState(false)

  const isTapNav = () => {
    if (typeof window === 'undefined') return false
    const w = window.innerWidth
    // Landscape tablet band: always click-toggle (hover is flaky with touch + DevTools)
    if (w >= 1024 && w < 1280) return true
    if (w < 768) return false
    const noHover = window.matchMedia('(hover: none)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const iPad =
      /iPad/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
    return noHover || coarse || iPad
  }

  const syncMenuPosition = (id: string) => {
    const btn = id === 'who-we-are' ? whoWeAreBtnRef.current : eventsBtnRef.current
    if (!btn) return
    const rect = btn.getBoundingClientRect()
    const menuWidth = 224
    const gutter = 16
    // Events sits near the right edge — prefer right-aligning under the trigger
    let left = id === 'events' ? rect.right - menuWidth : rect.left
    if (left + menuWidth > window.innerWidth - gutter) {
      left = window.innerWidth - menuWidth - gutter
    }
    if (left < gutter) left = gutter
    const top = Math.round(rect.bottom + 8)
    left = Math.round(left)
    setMenuPos((prev) => {
      if (prev && prev.id === id && prev.top === top && prev.left === left) return prev
      return { id, top, left }
    })
  }
  const pathname = usePathname()
  const isJoinUsPage = pathname === '/join-us'
  const isHomePage = pathname === '/'
  const isContactPage = pathname === '/contact'
  const isClubInfoPage = pathname === '/club-info'
  const isPartnerPage = pathname === '/partner'
  const isUpcomingEventsPage = pathname === '/events/upcoming'
  const isPastGalleryPage = pathname.startsWith('/events/past/gallery/') && !memorySheetOpen
  const isPastEventsPage = pathname === '/events/past' || memorySheetOpen
  const isTeamPage = pathname === '/team'

  useLayoutEffect(() => {
    const sync = () => setMemorySheetOpen(document.body.classList.contains('past-gallery-sheet-open'))
    sync()
    const mo = new MutationObserver(sync)
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] })
    return () => mo.disconnect()
  }, [pathname])

  // Determine navbar color scheme based on page
  const getNavbarColors = () => {
    if (isJoinUsPage) {
      // Join-us (Get Involved) page: Pink
      return {
        background: 'var(--color-pink-medium)',
        text: 'var(--color-brown-dark)',
        border: 'none',
        hover: 'rgba(98, 32, 47, 0.85)',
        shadow: 'rgba(98, 32, 47, 0.2)',
        mobileBackground: 'var(--color-pink-medium)',
        mobileBorder: 'none',
        dropdownBackground: 'var(--color-cream)',
        dropdownBorder: 'var(--color-brown-dark)',
        dropdownText: 'var(--color-brown-dark)',
        dropdownHover: 'rgba(98, 32, 47, 0.08)',
        dropdownHoverText: 'var(--color-brown-dark)'
      }
    } else if (isContactPage) {
      // Contact page: Pink option
      return {
        background: 'var(--color-pink-medium)',
        text: 'var(--color-brown-dark)',
        border: 'none',
        hover: 'rgba(98, 32, 47, 0.85)',
        shadow: 'rgba(98, 32, 47, 0.2)',
        mobileBackground: 'var(--color-pink-medium)',
        mobileBorder: 'none',
        dropdownBackground: 'var(--color-cream)',
        dropdownBorder: 'var(--color-brown-dark)',
        dropdownText: 'var(--color-brown-dark)',
        dropdownHover: 'rgba(98, 32, 47, 0.08)',
        dropdownHoverText: 'var(--color-brown-dark)'
      }
    } else if (isClubInfoPage) {
      // Club info: Pink panther background with merlot text + pink gradient at bottom
      return {
        background: 'linear-gradient(to bottom, var(--color-pink-medium) 0%, var(--color-pink-medium) 55%, var(--color-pink-light) 100%)',
        text: 'var(--color-brown-dark)',
        border: 'none',
        hover: 'rgba(98, 32, 47, 0.85)',
        shadow: 'rgba(98, 32, 47, 0.2)',
        mobileBackground: 'var(--color-pink-medium)',
        mobileBorder: 'none',
        dropdownBackground: 'var(--color-cream)',
        dropdownBorder: 'var(--color-brown-dark)',
        dropdownText: 'var(--color-brown-dark)',
        dropdownHover: 'rgba(98, 32, 47, 0.08)',
        dropdownHoverText: 'var(--color-brown-dark)'
      }
    } else if (isPartnerPage) {
      // Partner page: Chartreuse + olive tones + cream
      return {
        background: 'var(--color-olive)',
        text: 'var(--color-cream)',
        border: 'none',
        hover: 'var(--color-olive-light)',
        shadow: 'rgba(111, 101, 9, 0.25)',
        mobileBackground: 'var(--color-olive)',
        mobileBorder: 'none',
        dropdownBackground: 'var(--color-cream)',
        dropdownBorder: 'var(--color-olive-light)',
        dropdownText: 'var(--color-olive)',
        dropdownHover: 'rgba(201, 218, 168, 0.35)',
        dropdownHoverText: 'var(--color-olive)'
      }
    } else if (isHomePage) {
      // Homepage: Brown background with brown accents
      return {
        background: 'var(--color-brown-dark)',
        text: 'var(--color-cream)',
        border: 'none',
        hover: 'rgba(234, 212, 196, 0.65)', // Light brown/cream for hover (slightly darker)
        shadow: 'rgba(73, 47, 30, 0.15)',
        mobileBackground: 'var(--color-brown-dark)',
        mobileBorder: 'none',
        dropdownBackground: 'var(--color-cream)',
        dropdownBorder: 'var(--color-brown-dark)',
        dropdownText: 'var(--color-brown-dark)',
        dropdownHover: 'rgba(73, 47, 30, 0.1)',
        dropdownHoverText: 'var(--color-brown-dark)'
      }
    } else if (isUpcomingEventsPage || isPastEventsPage) {
      // Events pages: cream bar + merlot text (upcoming = olive, past = olive-light)
      return {
        background: 'var(--color-cream)',
        text: 'var(--color-brown-dark)',
        border: 'var(--color-brown-dark)',
        hover: 'rgba(98, 32, 47, 0.85)',
        shadow: 'rgba(98, 32, 47, 0.18)',
        mobileBackground: 'var(--color-cream)',
        mobileBorder: 'var(--color-brown-dark)',
        dropdownBackground: 'var(--color-cream)',
        dropdownBorder: 'var(--color-brown-dark)',
        dropdownText: 'var(--color-brown-dark)',
        dropdownHover: 'rgba(98, 32, 47, 0.08)',
        dropdownHoverText: 'var(--color-brown-dark)'
      }
    } else {
      // All other pages: Brown background with brown accents (default)
      return {
        background: 'var(--color-brown-dark)',
        text: 'var(--color-cream)',
        border: 'none',
        hover: 'rgba(234, 212, 196, 0.65)', // Light brown/cream for hover (slightly darker)
        shadow: 'rgba(73, 47, 30, 0.15)',
        mobileBackground: 'var(--color-brown-dark)',
        mobileBorder: 'none',
        dropdownBackground: 'var(--color-cream)',
        dropdownBorder: 'var(--color-brown-dark)',
        dropdownText: 'var(--color-brown-dark)',
        dropdownHover: 'rgba(73, 47, 30, 0.1)',
        dropdownHoverText: 'var(--color-brown-dark)'
      }
    }
  }

  const navColors = getNavbarColors()

  // Light nav bars use dark text; dark nav bars use cream text.
  const isLightNav =
    isJoinUsPage || isContactPage || isClubInfoPage || isUpcomingEventsPage || isPastEventsPage
  const langActiveText = isLightNav
    ? 'var(--color-cream)'
    : isPartnerPage
      ? 'var(--color-olive)'
      : 'var(--color-brown-dark)'

  const renderLanguageToggle = (key: string, size: 'default' | 'compact' | 'tiny' = 'default') => (
    <div
      key={key}
      role="group"
      aria-label="Language"
      className={`nav-lang-toggle flex items-center rounded-full border flex-shrink-0 ${
        size === 'tiny' ? 'p-0.5 w-fit' : size === 'compact' ? 'p-1 w-fit' : 'p-0.5'
      }`}
      style={{
        borderColor: navColors.text,
        background: 'transparent',
      }}
    >
      {([
        { code: 'en' as const, label: 'EN' },
        { code: 'fr' as const, label: 'FR' },
      ]).map(({ code, label }) => {
        const active = locale === code
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            aria-label={code === 'en' ? 'English' : 'Français'}
            title={code === 'fr' ? 'Français' : 'English'}
            onClick={() => setSiteLocale(code)}
            className={`rounded-full font-bold tracking-wide transition-colors duration-200 ${
              size === 'tiny'
                ? 'px-2 py-0.5 text-[10px] leading-none'
                : size === 'compact'
                  ? 'px-3.5 py-1.5 text-sm'
                  : 'px-2.5 py-1 text-[11px] lg:text-xs'
            }`}
            style={{
              fontFamily: 'var(--font-kollektif)',
              background: active ? navColors.text : 'transparent',
              color: active ? langActiveText : navColors.text,
            }}
          >
            {label}
          </button>
        )
      })}
    </div>
  )

  useEffect(() => {
    setPortalReady(true)
  }, [])

  useEffect(() => {
    const updateTapNav = () => {
      tapNavRef.current = isTapNav()
    }
    updateTapNav()
    window.addEventListener('resize', updateTapNav)
    window.addEventListener('orientationchange', updateTapNav)
    const mqTap = window.matchMedia('(min-width: 1024px) and (max-width: 1279px)')
    const mqHover = window.matchMedia('(hover: hover)')
    mqTap.addEventListener('change', updateTapNav)
    mqHover.addEventListener('change', updateTapNav)
    return () => {
      window.removeEventListener('resize', updateTapNav)
      window.removeEventListener('orientationchange', updateTapNav)
      mqTap.removeEventListener('change', updateTapNav)
      mqHover.removeEventListener('change', updateTapNav)
    }
  }, [])

  useLayoutEffect(() => {
    const openId = hoveredDropdown || closingDropdown
    if (!openId) {
      setMenuPos(null)
      return
    }
    syncMenuPosition(openId)
    const onReposition = () => syncMenuPosition(openId)
    window.addEventListener('resize', onReposition)
    window.addEventListener('scroll', onReposition, true)
    return () => {
      window.removeEventListener('resize', onReposition)
      window.removeEventListener('scroll', onReposition, true)
    }
  }, [hoveredDropdown, closingDropdown])

  // Brand title from landscape tablet (lg 1024+) — not on phone / portrait tablet
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setShowBrandTitle(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (mobileMenuOpen) {
      setMobileMenuPhase((phase) => (phase === 'open' ? 'open' : 'opening'))
      return
    }
    setMobileMenuPhase((phase) => (phase === 'closed' ? 'closed' : 'closing'))
  }, [mobileMenuOpen])

  useEffect(() => {
    if (mobileMenuPhase !== 'opening' && mobileMenuPhase !== 'closing') return
    const done = window.setTimeout(() => {
      setMobileMenuPhase(mobileMenuOpen ? 'open' : 'closed')
    }, 500)
    return () => window.clearTimeout(done)
  }, [mobileMenuPhase, mobileMenuOpen])

  useEffect(() => {
    if (!mobileMenuOpen) {
      setMobileDropdownOpen(false)
      setMobileEventsOpen(false)
      return
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    setMobileMenuOpen(false)
    setHoveredDropdown(null)
    setClosingDropdown(null)
  }, [pathname])

  const openNavDropdown = (id: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
    setClosingDropdown(null)
    syncMenuPosition(id)
    setHoveredDropdown(id)
  }

  const closeNavDropdown = (id: string) => {
    if (hoveredDropdown !== id) return
    setClosingDropdown(id)
    closeTimeoutRef.current = setTimeout(() => {
      setHoveredDropdown(null)
      setClosingDropdown(null)
      closeTimeoutRef.current = null
    }, 300)
  }

  const toggleTabletDropdown = (id: string) => {
    if (hoveredDropdown === id) {
      closeNavDropdown(id)
      return
    }
    openNavDropdown(id)
  }

  // Close on outside click whenever a dropdown is open (tap tablets + click-to-toggle)
  useEffect(() => {
    if (!hoveredDropdown) return
    const openId = hoveredDropdown
    const onDocPointer = (event: Event) => {
      const target = event.target as Node
      if (
        whoWeAreDropdownRef.current?.contains(target) ||
        eventsDropdownRef.current?.contains(target) ||
        whoWeAreMenuRef.current?.contains(target) ||
        eventsMenuRef.current?.contains(target)
      ) {
        return
      }
      setClosingDropdown(openId)
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = setTimeout(() => {
        setHoveredDropdown(null)
        setClosingDropdown(null)
        closeTimeoutRef.current = null
      }, 300)
    }
    const attachId = window.setTimeout(() => {
      document.addEventListener('pointerdown', onDocPointer)
    }, 0)
    return () => {
      window.clearTimeout(attachId)
      document.removeEventListener('pointerdown', onDocPointer)
    }
  }, [hoveredDropdown])

  const whoWeAreSubmenu = [
    { href: '/club-info', label: t.nav.clubInfo },
    { href: '/partner', label: t.nav.partners },
    { href: '/team', label: t.nav.team },
  ]
  const eventsSubmenu = [
    { href: '/events/upcoming', label: t.nav.upcoming },
    { href: '/events/past', label: t.nav.past },
  ]

  if (isPastGalleryPage) return null

  return (
    <>
    <nav 
      className="relative z-[200] overflow-visible py-2 md:py-3 nav-mobile-margins"
      style={{
        background: navColors.background,
        borderRadius: '9999px',
        border: '2px solid transparent',
        borderColor: navColors.border !== 'none' ? navColors.border : 'transparent',
        // Margins come from .nav-mobile-margins (CSS) so tablet/1024 matches the page frame
        boxShadow: `0 4px 12px ${navColors.shadow}`,
        transition: 'background 0.8s ease-in-out, border-color 0.8s ease-in-out, box-shadow 0.8s ease-in-out',
        boxSizing: 'border-box'
      }}
    >
      <div className={`max-w-7xl mx-auto ${navInnerPadClass} flex items-center w-full min-w-0 ${navRowGapClass}`}>
        {/* Logo + title from lg; can shrink so link dropdowns stay on-screen */}
        <div className="flex min-w-0 shrink items-center pr-0 xl:pr-2">
          <Link href="/" className="flex min-w-0 items-center gap-0">
            <span
              className="mr-1.5 xl:mr-2 flex items-center justify-center flex-shrink-0 w-8 h-8 lg:w-8 lg:h-8 xl:w-10 xl:h-10"
              style={
                isHomePage || isPartnerPage || isTeamPage
                  ? {
                      background: 'var(--color-cream)',
                      borderRadius: '9999px',
                      padding: 4,
                    }
                  : isClubInfoPage || isJoinUsPage || isUpcomingEventsPage || isPastEventsPage || isContactPage
                    ? {
                        background: 'var(--color-brown-dark)',
                        borderRadius: '9999px',
                        padding: 4,
                      }
                    : undefined
              }
            >
              <Image
                src={
                  isClubInfoPage || isJoinUsPage || isContactPage
                    ? '/images/Y4E_LOGO_TEXT_PINK.png'
                    : isPartnerPage
                      ? '/images/Y4E_LOGO_TEXT_OLIVE.png'
                      : isUpcomingEventsPage || isPastEventsPage
                        ? '/images/Y4E_LOGO_TEXT_CREAM.png'
                        : '/images/Y4E_LOGO_TEXT.png'
                }
                alt="Youth 4 Elders Logo"
                width={40}
                height={40}
                className="object-contain w-full h-full"
              />
            </span>
            {showBrandTitle && (
              <span
                className="nav-brand-title font-bold italic whitespace-nowrap text-base lg:text-[1.05rem] xl:text-2xl"
                style={{
                  fontFamily: 'var(--font-vintage-stylist)',
                  color: navColors.text,
                  transition: 'color 0.3s ease',
                }}
              >
                Youth 4 Elders
              </span>
            )}
          </Link>
        </div>

        {/* Phone + portrait tablet only: language + hamburger */}
        <div className={`${drawerBreakpointClass} flex items-center gap-1.5 md:gap-2 flex-shrink-0 ml-auto`}>
          <span className="md:hidden">{renderLanguageToggle('mobile-bar', 'tiny')}</span>
          <span className="hidden md:inline-flex lg:hidden">
            {renderLanguageToggle('tablet-bar', 'compact')}
          </span>
          <button
            className="flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-full transition-all duration-200"
            style={{
              color: navColors.text,
              background: mobileMenuOpen ? 'rgba(255, 255, 255, 0.1)' : 'transparent'
            }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={t.a11y.toggleMenu}
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Links from lg — always right-aligned in the pill */}
        <div className={`${inlineNavBreakpointClass} min-w-0 flex-1 items-center justify-end relative ml-auto overflow-visible ${desktopNavGapClass}`}>
          <Link 
            href="/" 
            className={navLinkClass}
            style={{ 
              color: navColors.text,
              fontFamily: 'var(--font-kollektif)',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = navColors.hover
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = navColors.text
            }}
          >
            {t.nav.home}
          </Link>
          
          <div 
            ref={whoWeAreDropdownRef}
            className="relative overflow-visible"
            onMouseEnter={() => {
              if (tapNavRef.current) return
              openNavDropdown('who-we-are')
            }}
            onMouseLeave={() => {
              if (tapNavRef.current) return
              closeNavDropdown('who-we-are')
            }}
          >
            <button
              ref={whoWeAreBtnRef}
              type="button"
              className={`${navLinkClass} flex items-center ${navDropdownChevronGapClass} cursor-pointer`}
              style={{ 
                color: hoveredDropdown === 'who-we-are' ? navColors.hover : navColors.text,
                fontFamily: 'var(--font-kollektif)',
                transition: 'color 0.3s ease',
                background: 'transparent',
                border: 'none'
              }}
              aria-expanded={hoveredDropdown === 'who-we-are'}
              aria-haspopup="menu"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                // Fresh check — resize/orientation can leave tapNavRef stale
                const tap = isTapNav()
                tapNavRef.current = tap
                if (!tap) {
                  openNavDropdown('who-we-are')
                  return
                }
                toggleTabletDropdown('who-we-are')
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = navColors.hover
              }}
              onMouseLeave={(e) => {
                if (hoveredDropdown === 'who-we-are') return
                e.currentTarget.style.color = navColors.text
              }}
            >
              {t.nav.whoWeAre}
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
          
          <Link 
            href="/join-us"
            className={navLinkClass}
            style={{ 
              color: navColors.text,
              fontFamily: 'var(--font-kollektif)',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = navColors.hover
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = navColors.text
            }}
          >
            {t.nav.getInvolved}
          </Link>
          
          <div 
            ref={eventsDropdownRef}
            className="relative overflow-visible"
            onMouseEnter={() => {
              if (tapNavRef.current) return
              openNavDropdown('events')
            }}
            onMouseLeave={() => {
              if (tapNavRef.current) return
              closeNavDropdown('events')
            }}
          >
            <button
              ref={eventsBtnRef}
              type="button"
              className={`${navLinkClass} flex items-center ${navDropdownChevronGapClass} cursor-pointer`}
              style={{ 
                color: hoveredDropdown === 'events' ? navColors.hover : navColors.text,
                fontFamily: 'var(--font-kollektif)',
                transition: 'color 0.3s ease',
                background: 'transparent',
                border: 'none'
              }}
              aria-expanded={hoveredDropdown === 'events'}
              aria-haspopup="menu"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                const tap = isTapNav()
                tapNavRef.current = tap
                if (!tap) {
                  openNavDropdown('events')
                  return
                }
                toggleTabletDropdown('events')
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = navColors.hover
              }}
              onMouseLeave={(e) => {
                if (hoveredDropdown === 'events') return
                e.currentTarget.style.color = navColors.text
              }}
            >
              {t.nav.events}
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
          
          <Link 
            href="/contact"
            className={navLinkClass}
            style={{ 
              color: navColors.text,
              fontFamily: 'var(--font-kollektif)',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = navColors.hover
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = navColors.text
            }}
          >
            {t.nav.contact}
          </Link>

          {renderLanguageToggle('desktop', 'compact')}
        </div>
      </div>
    </nav>
    {portalReady &&
      menuPos &&
      (hoveredDropdown === menuPos.id || closingDropdown === menuPos.id) &&
      createPortal(
        <div
          ref={menuPos.id === 'who-we-are' ? whoWeAreMenuRef : eventsMenuRef}
          role="menu"
          className="fixed w-56 rounded-2xl shadow-xl z-[500] overflow-hidden"
          style={{
            top: menuPos.top,
            left: menuPos.left,
            background: navColors.dropdownBackground || 'var(--color-cream)',
            border: `1px solid ${navColors.dropdownBorder || 'var(--color-brown-dark)'}`,
            boxShadow: `0 8px 24px ${navColors.shadow}`,
            // Opacity-only — scaleY collapses getBoundingClientRect and restarts on reposition
            animation:
              closingDropdown === menuPos.id
                ? 'navDropdownFadeOut 0.2s ease-in forwards'
                : 'navDropdownFadeIn 0.2s ease-out forwards',
            transformOrigin: 'top',
          }}
          onMouseEnter={() => {
            if (tapNavRef.current) return
            openNavDropdown(menuPos.id)
          }}
          onMouseLeave={() => {
            if (tapNavRef.current) return
            closeNavDropdown(menuPos.id)
          }}
        >
          <div className="py-2">
            {(menuPos.id === 'who-we-are' ? whoWeAreSubmenu : eventsSubmenu).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                role="menuitem"
                className="block px-4 py-3 text-sm"
                style={{
                  color: navColors.dropdownText || 'var(--color-brown-dark)',
                  fontFamily: 'var(--font-kollektif)',
                  background: 'transparent',
                  transition: 'background 0.3s ease, color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = navColors.dropdownHover || 'rgba(73, 47, 30, 0.1)'
                  e.currentTarget.style.color =
                    navColors.dropdownHoverText || navColors.dropdownText || 'var(--color-brown-dark)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = navColors.dropdownText || 'var(--color-brown-dark)'
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>,
        document.body
      )}
      {mounted && mobileMenuPhase !== 'closed' && createPortal(
        <div
          className={`${drawerBreakpointClass} fixed inset-0 z-[400] overflow-hidden`}
          style={{ pointerEvents: 'auto', clipPath: 'inset(0)' }}
          aria-hidden={false}
        >
          <div
            className={`nav-mobile-scrim absolute inset-0 bg-black/50 ${
              mobileMenuPhase === 'opening' ? 'is-opening' : ''
            } ${mobileMenuPhase === 'open' ? 'is-open' : ''} ${
              mobileMenuPhase === 'closing' ? 'is-closing' : ''
            }`}
            onClick={() => setMobileMenuOpen(false)}
          />
          <div
            className={`nav-mobile-drawer absolute right-0 top-0 z-[401] h-full w-80 max-w-[85vw] ${
              mobileMenuPhase === 'opening' ? 'is-opening' : ''
            } ${mobileMenuPhase === 'open' ? 'is-open' : ''} ${
              mobileMenuPhase === 'closing' ? 'is-closing' : ''
            }`}
            style={{
              background: navColors.mobileBackground,
              boxShadow: `-4px 0 24px ${navColors.shadow}`,
              border: navColors.mobileBorder !== 'none' ? `2px solid ${navColors.mobileBorder}` : 'none',
            }}
          >
            <div className="flex h-full flex-col overflow-y-auto p-6">
              <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center">
                  <span
                    className="mr-2 flex h-8 w-8 shrink-0 items-center justify-center"
                    style={
                      isHomePage || isPartnerPage || isTeamPage
                        ? { background: 'var(--color-cream)', borderRadius: '9999px', padding: 3 }
                        : isClubInfoPage || isJoinUsPage || isUpcomingEventsPage || isPastEventsPage || isContactPage
                          ? { background: 'var(--color-brown-dark)', borderRadius: '9999px', padding: 3 }
                          : undefined
                    }
                  >
                    <Image
                      src={
                        isClubInfoPage || isJoinUsPage || isContactPage
                          ? '/images/Y4E_LOGO_TEXT_PINK.png'
                          : isPartnerPage
                            ? '/images/Y4E_LOGO_TEXT_OLIVE.png'
                            : isUpcomingEventsPage || isPastEventsPage
                              ? '/images/Y4E_LOGO_TEXT_CREAM.png'
                              : '/images/Y4E_LOGO_TEXT.png'
                      }
                      alt="Youth 4 Elders Logo"
                      width={32}
                      height={32}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <span
                    className="text-lg font-bold italic"
                    style={{ fontFamily: 'var(--font-vintage-stylist)', color: navColors.text }}
                  >
                    Youth 4 Elders
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full"
                  style={{ color: navColors.text }}
                  aria-label={t.a11y.closeMenu}
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="flex flex-col gap-2">
                <Link
                  href="/"
                  className="rounded-lg px-4 py-3 text-base font-medium"
                  style={{ color: navColors.text, fontFamily: 'var(--font-kollektif)', background: 'transparent' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t.nav.home}
                </Link>

                <div className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                    className="flex items-center justify-between rounded-lg px-4 py-3 text-base font-medium"
                    style={{ color: navColors.text, fontFamily: 'var(--font-kollektif)', background: 'transparent' }}
                  >
                    <span>{t.nav.whoWeAre}</span>
                    <svg
                      className={`h-4 w-4 transition-transform duration-200 ${mobileDropdownOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className="overflow-hidden transition-all duration-300 ease-in-out"
                    style={{ maxHeight: mobileDropdownOpen ? '500px' : '0', opacity: mobileDropdownOpen ? 1 : 0 }}
                  >
                    <div className="ml-4 mt-2 flex flex-col gap-1">
                      {whoWeAreSubmenu.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="px-4 py-2 text-sm"
                          style={{ color: navColors.text, fontFamily: 'var(--font-kollektif)', background: 'transparent' }}
                          onClick={() => {
                            setMobileMenuOpen(false)
                            setMobileDropdownOpen(false)
                          }}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <Link
                  href="/join-us"
                  className="rounded-lg px-4 py-3 text-base font-medium"
                  style={{ color: navColors.text, fontFamily: 'var(--font-kollektif)', background: 'transparent' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t.nav.getInvolved}
                </Link>

                <div className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => setMobileEventsOpen(!mobileEventsOpen)}
                    className="flex items-center justify-between rounded-lg px-4 py-3 text-base font-medium"
                    style={{ color: navColors.text, fontFamily: 'var(--font-kollektif)', background: 'transparent' }}
                  >
                    <span>{t.nav.events}</span>
                    <svg
                      className={`h-4 w-4 transition-transform duration-200 ${mobileEventsOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className="overflow-hidden transition-all duration-300 ease-in-out"
                    style={{ maxHeight: mobileEventsOpen ? '500px' : '0', opacity: mobileEventsOpen ? 1 : 0 }}
                  >
                    <div className="ml-4 mt-2 flex flex-col gap-1">
                      {eventsSubmenu.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="px-4 py-2 text-sm"
                          style={{ color: navColors.text, fontFamily: 'var(--font-kollektif)', background: 'transparent' }}
                          onClick={() => {
                            setMobileMenuOpen(false)
                            setMobileEventsOpen(false)
                          }}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="rounded-lg px-4 py-3 text-base font-medium"
                  style={{ color: navColors.text, fontFamily: 'var(--font-kollektif)', background: 'transparent' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t.nav.contact}
                </Link>

                <div
                  className="mt-4 flex flex-col items-center px-4 pt-4"
                  style={{ borderTop: `1px solid ${navColors.text}` }}
                >
                  <p
                    className="mb-2.5 text-xs font-semibold uppercase tracking-wider opacity-80"
                    style={{ fontFamily: 'var(--font-kollektif)', color: navColors.text }}
                  >
                    {t.nav.language}
                  </p>
                  {renderLanguageToggle('mobile-drawer', 'compact')}
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  )
}
