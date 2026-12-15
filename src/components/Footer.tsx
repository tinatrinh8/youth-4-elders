'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState, useRef, useEffect, useLayoutEffect } from 'react'
import { useSiteLocale } from '@/lib/siteLocale'

const SCROLL_RANGE_PX = 420

export default function Footer() {
  const pathname = usePathname()
  const { locale, t } = useSiteLocale()
  const [memorySheetOpen, setMemorySheetOpen] = useState(false)
  const isHome = pathname === '/'
  const isClubInfo = pathname === '/club-info'
  const isPartner = pathname === '/partner'
  const isJoinUs = pathname === '/join-us'
  const isUpcomingEvents = pathname === '/events/upcoming'
  const isPastGallery = pathname.startsWith('/events/past/gallery/') && !memorySheetOpen
  const isPastEvents = pathname === '/events/past' || pathname.startsWith('/events/past/') || memorySheetOpen
  const isTeam = pathname === '/team'
  const isContact = pathname === '/contact'

  useLayoutEffect(() => {
    const sync = () => setMemorySheetOpen(document.body.classList.contains('past-gallery-sheet-open'))
    sync()
    const mo = new MutationObserver(sync)
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] })
    return () => mo.disconnect()
  }, [pathname])
  const footerBackground = isPastGallery
    ? 'var(--color-brown-dark)'
    : isPastEvents
    ? 'var(--color-olive)'
    : isUpcomingEvents
      ? 'var(--color-olive-light)'
      : isPartner
        ? 'var(--color-olive)'
        : isJoinUs
          ? 'var(--color-pink-medium)'
          : isClubInfo
            ? 'var(--color-pink-medium)'
            : isHome
              ? 'var(--color-brown-dark)'
              : 'var(--color-brown-dark)'
  const footerTextColor = isPastEvents || isUpcomingEvents
    ? 'var(--color-cream)'
    : isPartner
      ? 'var(--color-olive-light)'
      : isJoinUs || isClubInfo
        ? 'var(--color-brown-dark)'
        : 'var(--color-cream)'
  const footerHoverColor = isPastEvents || isUpcomingEvents
    ? '#351219'
    : isPartner
      ? 'var(--color-cream)'
      : isJoinUs || isClubInfo
        ? '#351219'
        : 'var(--color-olive)'
  const footerBorderColor = isPastGallery
    ? 'rgba(251, 247, 232, 0.2)'
    : isPastEvents
    ? 'rgba(251, 247, 232, 0.25)'
    : isUpcomingEvents
      ? 'rgba(251, 247, 232, 0.35)'
      : isPartner
        ? 'rgba(251, 247, 232, 0.25)'
        : isJoinUs || isClubInfo
          ? 'rgba(98, 32, 47, 0.2)'
          : isHome
            ? 'rgba(247, 240, 227, 0.2)'
            : 'rgba(247, 240, 227, 0.2)'

  const footerRef = useRef<HTMLElement>(null)
  const [scrollProgress, setScrollProgress] = useState(1)

  useEffect(() => {
    if (isPastGallery) return
    const footer = footerRef.current
    if (!footer) return

    const update = () => {
      const rect = footer.getBoundingClientRect()
      const vh = window.innerHeight
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / SCROLL_RANGE_PX))
      setScrollProgress(progress)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [isPastGallery])

  if (isPastGallery) return null

  // Grow as the footer enters view. Keep scale inside the footer box so zoomed
  // text covers the footer instead of getting clipped by overflow-x-clip ancestors.
  const scale = scrollProgress <= 0 ? 1 : 1 + 1.4 * (1 - scrollProgress)
  const transition = 'transform 0.28s ease-out'

  return (
    <footer
      ref={footerRef}
      className={`footer-root mt-auto relative ${isPartner ? 'z-40 overflow-hidden' : 'overflow-visible'}`}
      style={{ background: footerBackground }}
    >
      {isPartner && (
        <div className="relative z-10 w-full h-1" style={{ background: 'var(--color-brown-dark)' }} aria-hidden />
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-10 pb-8 md:py-7 lg:py-20 overflow-visible">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-5 lg:gap-16 mb-8 md:mb-5 lg:mb-12 overflow-visible">
          {/* Left Side - Call to Action: paints over links while scaled */}
          <div className="footer-cta relative z-20 min-w-0 overflow-visible">
            <h2
              className={`footer-cta-heading font-bold mb-4 md:mb-3 lg:mb-6 ${
                locale === 'fr'
                  ? 'text-lg sm:text-xl md:text-2xl lg:text-4xl xl:text-5xl whitespace-normal'
                  : 'text-xl sm:text-2xl md:text-3xl lg:text-5xl xl:text-6xl whitespace-normal'
              }`}
              style={{
                fontFamily: 'var(--font-vintage-stylist)',
                color: footerTextColor,
                transform: `scale(${scale})`,
                transformOrigin: 'left top',
                transition,
                willChange: 'transform',
              }}
            >
              {t.footer.cta}
            </h2>
          </div>

          {/* Right Side - Quick Links: two columns on all screens, tighter on mobile */}
          <div className="relative z-10 grid grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-12">
            {/* Get Around Section - centered on mobile */}
            <div className="text-center md:text-left">
              <h3
                className={`font-black uppercase tracking-wider mb-2 md:mb-2.5 lg:mb-4 ${
                  locale === 'fr' ? 'text-[10px] md:text-xs' : 'text-xs md:text-sm'
                }`}
                style={{ fontFamily: 'var(--font-leiko)', color: footerTextColor }}
              >
                {t.footer.explore}
              </h3>
              <ul className="space-y-2 md:space-y-2 lg:space-y-3">
                <li>
                  <Link
                    href="/"
                    className="text-sm md:text-base italic transition-all duration-300"
                    style={{ fontFamily: 'var(--font-leiko)', color: footerTextColor, opacity: 0.9 }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '1'
                      e.currentTarget.style.color = footerHoverColor
                      e.currentTarget.style.transform = 'translateX(4px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '0.9'
                      e.currentTarget.style.color = footerTextColor
                      e.currentTarget.style.transform = 'translateX(0)'
                    }}
                  >
                    {t.footer.home}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/club-info"
                    className="text-sm md:text-base italic transition-all duration-300"
                    style={{ fontFamily: 'var(--font-leiko)', color: footerTextColor, opacity: 0.9 }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '1'
                      e.currentTarget.style.color = footerHoverColor
                      e.currentTarget.style.transform = 'translateX(4px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '0.9'
                      e.currentTarget.style.color = footerTextColor
                      e.currentTarget.style.transform = 'translateX(0)'
                    }}
                  >
                    {t.footer.clubInfo}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/events/upcoming"
                    className="text-sm md:text-base italic transition-all duration-300"
                    style={{ fontFamily: 'var(--font-leiko)', color: footerTextColor, opacity: 0.9 }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '1'
                      e.currentTarget.style.color = footerHoverColor
                      e.currentTarget.style.transform = 'translateX(4px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '0.9'
                      e.currentTarget.style.color = footerTextColor
                      e.currentTarget.style.transform = 'translateX(0)'
                    }}
                  >
                    {t.footer.events}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/join-us"
                    className="text-sm md:text-base italic transition-all duration-300"
                    style={{ fontFamily: 'var(--font-leiko)', color: footerTextColor, opacity: 0.9 }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '1'
                      e.currentTarget.style.color = footerHoverColor
                      e.currentTarget.style.transform = 'translateX(4px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '0.9'
                      e.currentTarget.style.color = footerTextColor
                      e.currentTarget.style.transform = 'translateX(0)'
                    }}
                  >
                    {t.footer.getInvolved}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Connect Section - centered on mobile only, left-aligned on desktop */}
            <div className="text-center md:text-left">
              <h3
                className={`font-black uppercase tracking-wider mb-2 md:mb-2.5 lg:mb-4 ${
                  locale === 'fr' ? 'text-[10px] md:text-xs' : 'text-xs md:text-sm'
                }`}
                style={{ fontFamily: 'var(--font-leiko)', color: footerTextColor }}
              >
                {t.footer.connect}
              </h3>
              <ul className="space-y-2 md:space-y-2 lg:space-y-3">
                <li>
                  <a
                    href="https://www.instagram.com/youth4elders/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm md:text-base italic transition-all duration-300"
                    style={{ fontFamily: 'var(--font-leiko)', color: footerTextColor, opacity: 0.9 }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '1'
                      e.currentTarget.style.color = footerHoverColor
                      e.currentTarget.style.transform = 'translateX(4px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '0.9'
                      e.currentTarget.style.color = footerTextColor
                      e.currentTarget.style.transform = 'translateX(0)'
                    }}
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/youth4elders/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm md:text-base italic transition-all duration-300"
                    style={{ fontFamily: 'var(--font-leiko)', color: footerTextColor, opacity: 0.9 }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '1'
                      e.currentTarget.style.color = footerHoverColor
                      e.currentTarget.style.transform = 'translateX(4px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '0.9'
                      e.currentTarget.style.color = footerTextColor
                      e.currentTarget.style.transform = 'translateX(0)'
                    }}
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:youth4elders@gmail.com"
                    className="text-sm md:text-base italic transition-all duration-300"
                    style={{ fontFamily: 'var(--font-leiko)', color: footerTextColor, opacity: 0.9 }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '1'
                      e.currentTarget.style.color = footerHoverColor
                      e.currentTarget.style.transform = 'translateX(4px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '0.9'
                      e.currentTarget.style.color = footerTextColor
                      e.currentTarget.style.transform = 'translateX(0)'
                    }}
                  >
                    {t.footer.email}
                  </a>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-sm md:text-base italic transition-all duration-300"
                    style={{ fontFamily: 'var(--font-leiko)', color: footerTextColor, opacity: 0.9 }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '1'
                      e.currentTarget.style.color = footerHoverColor
                      e.currentTarget.style.transform = 'translateX(4px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '0.9'
                      e.currentTarget.style.color = footerTextColor
                      e.currentTarget.style.transform = 'translateX(0)'
                    }}
                  >
                    {t.footer.contact}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bottom - Copyright and Logo */}
        <div className="pt-6 md:pt-3 lg:pt-8 border-t" style={{ borderColor: footerBorderColor }}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-5 lg:gap-6">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-xs md:text-sm" style={{ fontFamily: 'var(--font-kollektif)', color: footerTextColor, opacity: 0.8 }}>
                {t.footer.rights}
              </p>
            </div>

            {/* Logo */}
            <div className="flex-shrink-0">
              <Image
                src={
                  isPartner
                    ? '/images/Y4E_LOGO_TEXT_OLIVE_LIGHT.png'
                    : isHome || isTeam || isUpcomingEvents || isPastEvents || isContact
                      ? '/images/Y4E_LOGO_TEXT_CREAM.png'
                      : '/images/Y4E_LOGO_TEXT.png'
                }
                alt="Youth 4 Elders Logo"
                width={60}
                height={60}
                className="object-contain w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top — fixed 3rem box (avoids 100%-width frame overflowing the viewport) */}
      <div
        className={`scroll-to-top-frame pointer-events-none fixed z-50 ${
          isUpcomingEvents || isPastEvents ? 'hidden md:block' : 'block'
        }`}
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="scroll-to-top-btn pointer-events-auto absolute rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
          style={{
            background: 'var(--color-brown-dark)',
            border: '2px solid var(--color-cream)',
            color: 'var(--color-cream)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--color-olive-light)'
            e.currentTarget.style.borderColor = 'var(--color-olive-light)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'var(--color-brown-dark)'
            e.currentTarget.style.borderColor = 'var(--color-cream)'
          }}
          aria-label={t.footer.scrollToTop}
        >
          <svg
            className={
              isUpcomingEvents || isPastEvents
                ? 'h-4 w-4 md:h-6 md:w-6'
                : 'h-6 w-6'
            }
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </div>
    </footer>
  )
}

