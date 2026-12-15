'use client'

import Image from 'next/image'
import { useState, useEffect, useRef, useMemo } from 'react'
import { useSiteLocale } from '@/lib/siteLocale'
import { formatYearOfStudy, localizeProgramName, localizeRoleName } from '@/lib/teamCopy'

interface TeamMember {
  name: string
  role: string
  category: 'Presidents' | 'Internal' | 'External' | 'Finance' | 'Marketing' | 'Events'
  yearOfStudy?: number
  program: string
  funFact: string
  /** Display pronouns; gender drives FR role forms. */
  pronouns?: { en: string; fr: string; gender: 'f' | 'm' }
  imageUrl?: string // Optional image URL, will use placeholder if not provided
  email?: string // Optional email
  linkedInUrl?: string // Optional LinkedIn profile URL
  focus?: {
    title: string
    points: Array<{ heading: string; description: string }>
  }
}

const she = { en: 'She/Her', fr: 'Elle', gender: 'f' as const }
const he = { en: 'He/Him', fr: 'Il', gender: 'm' as const }

const teamMembers: TeamMember[] = [
  {
    name: 'Julia Diem Hum',
    role: 'Co-Founder & Co-President',
    category: 'Presidents',
    yearOfStudy: 3,
    program: 'Translational Molecular Medicine - TMM',
    pronouns: she,
    funFact: 'Has met a mermaid',
    imageUrl: '/assets/team/julia.jpg',
    focus: {
      title: "Julia's Focus",
      points: [
        {
          heading: 'Creative connection.',
          description: 'Designing activities that feel welcoming, calm, and easy to join.',
        },
        {
          heading: 'Volunteer experience.',
          description: 'Making sure students feel prepared, supported, and confident with seniors.',
        },
        {
          heading: 'Community storytelling.',
          description: 'Sharing impact stories that highlight the relationships we build.',
        },
      ],
    },
  },
  {
    name: 'Peter Han',
    role: 'Co-Founder & Co-President',
    category: 'Presidents',
    yearOfStudy: 3,
    program: 'Translational Molecular Medicine - TMM',
    pronouns: he,
    funFact: 'Loves Nigerian Jollof',
    imageUrl: '/assets/team/peter.jpg',
    focus: {
      title: "Peter's Focus",
      points: [
        {
          heading: 'Partnerships & outreach.',
          description: 'Building relationships with community spaces and campus partners.',
        },
        {
          heading: 'Program structure.',
          description: 'Keeping sessions organized, consistent, and easy to access.',
        },
        {
          heading: 'Long-term growth.',
          description: 'Planning sustainable initiatives that expand our reach responsibly.',
        },
      ],
    },
  },
  {
    name: 'Jenna Smith',
    role: 'VP External Affairs',
    category: 'External',
    yearOfStudy: 3,
    program: 'Health Sciences',
    pronouns: she,
    funFact: 'TBD',
    imageUrl: '/assets/team/jenna.jpg',
  },
  {
    name: 'Lana Tran',
    role: 'Junior VP Finance',
    category: 'Finance',
    yearOfStudy: 2,
    program: 'Biomedical Sciences',
    pronouns: she,
    funFact: 'TBD',
    imageUrl: '/assets/team/lana.jpg',
  },
  {
    name: 'Cheyenne Hinds',
    role: 'VP of Equity & Sustainability',
    category: 'Internal',
    yearOfStudy: 3,
    program: 'Biomedical Sciences',
    pronouns: she,
    funFact: 'TBD',
    imageUrl: '/assets/team/cheyenne.jpg',
  },
  {
    name: 'Makenna Smythe',
    role: 'Social Media Coordinator',
    category: 'Marketing',
    yearOfStudy: 3,
    program: 'Conflict Studies',
    pronouns: she,
    funFact: 'TBD',
  },
  {
    name: 'Leyna Trinh',
    role: 'VP Internal',
    category: 'Internal',
    yearOfStudy: 2,
    program: 'Biomedical Sciences',
    pronouns: she,
    funFact: 'TBD',
    imageUrl: '/assets/team/leyna.jpg',
  },
  {
    name: 'Anwyn Friesen Kroeker',
    role: 'Events Director',
    category: 'Events',
    yearOfStudy: 3,
    program: 'Translational Molecular Medicine - TMM',
    pronouns: she,
    funFact: 'TBD',
    imageUrl: '/assets/team/anwyn.jpg',
  },
  {
    name: 'Jakob Rogers',
    role: 'VP Community Engagement',
    category: 'External',
    yearOfStudy: 3,
    program: 'Health Sciences',
    pronouns: he,
    funFact: 'TBD',
    imageUrl: '/assets/team/jakob.jpg',
  },
  {
    name: 'Bradley Dzimiri',
    role: 'VP Finance',
    category: 'Finance',
    yearOfStudy: 3,
    program: 'Economics',
    pronouns: he,
    funFact: 'TBD',
    imageUrl: '/assets/team/bradley.jpg',
  },
  {
    name: 'Marly Mikhail',
    role: 'Events Director',
    category: 'Events',
    yearOfStudy: 3,
    program: 'Translational Molecular Medicine - TMM',
    pronouns: she,
    funFact: 'TBD',
    imageUrl: '/assets/team/marly.jpg',
  },
  {
    name: 'Ekin Atacan',
    role: 'Internal',
    category: 'Internal',
    yearOfStudy: 3,
    program: 'Translational Molecular Medicine - TMM',
    pronouns: he,
    funFact: 'TBD',
  },
  {
    name: 'Ayman Nasrallah',
    role: 'VP Research',
    category: 'External',
    yearOfStudy: 1,
    program: 'Health Sciences',
    pronouns: he,
    funFact: 'TBD',
  },
  {
    name: 'Ella Duguay',
    role: 'Bilingual Coordinator',
    category: 'External',
    yearOfStudy: 4,
    program: 'Translational Molecular Medicine - TMM',
    pronouns: she,
    funFact: 'TBD',
  },
  {
    name: 'Karen Faltas',
    role: 'Events Director',
    category: 'Events',
    yearOfStudy: 4,
    program: 'Human Kinetics',
    pronouns: she,
    funFact: 'TBD',
  },
  {
    name: 'Maggie Divok',
    role: 'VP Marketing',
    category: 'Marketing',
    yearOfStudy: 5,
    program: 'Health Sciences',
    pronouns: she,
    funFact: 'TBD',
  },
  {
    name: 'Leanna Lin',
    role: 'Senior Outreach Coordinator',
    category: 'External',
    yearOfStudy: 1,
    program: 'Biomedical Sciences',
    pronouns: she,
    funFact: 'TBD',
  },
  {
    name: 'Lavenia Mekhael',
    role: 'Events Director',
    category: 'Events',
    yearOfStudy: 1,
    program: 'Health Sciences',
    pronouns: she,
    funFact: 'TBD',
  },
  {
    name: 'Farah Mourad',
    role: 'Student Outreach Coordinator',
    category: 'External',
    yearOfStudy: 1,
    program: 'Human Kinetics (Masters)',
    pronouns: she,
    funFact: 'TBD',
  },
  {
    name: 'Nicole Kulczynski',
    role: 'Senior Outreach Director',
    category: 'External',
    yearOfStudy: 2,
    program: 'Nursing',
    pronouns: she,
    funFact: 'TBD',
  },
  {
    name: 'Aliyah Olugbade',
    role: 'Events Director',
    category: 'Events',
    yearOfStudy: 2,
    program: 'Health Sciences',
    pronouns: she,
    funFact: 'TBD',
  },
  {
    name: 'Joseph Ojo',
    role: 'Director of Photography',
    category: 'Marketing',
    yearOfStudy: 4,
    program: 'Ethics & Philosophy',
    pronouns: he,
    funFact: 'TBD',
  },
  {
    name: 'Zalanda Khan',
    role: 'Marketing Director',
    category: 'Marketing',
    yearOfStudy: 2,
    program: 'Biomedical Sciences',
    pronouns: she,
    funFact: 'TBD',
  },
  {
    name: 'Santino Di Censo',
    role: 'Events',
    category: 'Events',
    yearOfStudy: 4,
    program: 'Biomedical Sciences',
    pronouns: he,
    funFact: 'TBD',
  },
]

type TeamCategory = TeamMember['category']

const CATEGORY_ORDER: TeamCategory[] = [
  'Presidents',
  'Internal',
  'External',
  'Events',
  'Finance',
  'Marketing',
]

type CategoryMeta = Record<TeamCategory, { title: string; blurb: string }>

function roleRank(role: string) {
  const r = role.toLowerCase()
  if (r.includes('founder')) return 0
  if (r.includes('president')) return 1
  if (r.includes('vp') && !r.includes('junior')) return 2
  if (r.includes('junior') && r.includes('vp')) return 3
  if (r.includes('director')) return 4
  return 5
}

function buildTeamSections(categories: CategoryMeta) {
  return CATEGORY_ORDER
    .map(category => ({
      key: category,
      ...categories[category],
      members: teamMembers
        .filter(m => m.category === category)
        .sort((a, b) => {
          const rankDiff = roleRank(a.role) - roleRank(b.role)
          if (rankDiff !== 0) return rankDiff
          return a.name.localeCompare(b.name)
        }),
    }))
    .filter(section => section.members.length > 0)
}

type TeamSection = ReturnType<typeof buildTeamSections>[number]

/** Photos that exist in /public/assets/team — skip Image if the file is missing. */
const EXISTING_TEAM_PHOTOS = new Set([
  '/assets/team/anwyn.jpg',
  '/assets/team/bradley.jpg',
  '/assets/team/cheyenne.jpg',
  '/assets/team/jakob.jpg',
  '/assets/team/jenna.jpg',
  '/assets/team/julia.jpg',
  '/assets/team/lana.jpg',
  '/assets/team/leyna.jpg',
  '/assets/team/marly.jpg',
  '/assets/team/peter.jpg',
])

function resolveTeamPhoto(imageUrl?: string) {
  if (!imageUrl || !EXISTING_TEAM_PHOTOS.has(imageUrl)) return undefined
  return imageUrl
}

function getInitials(name: string) {
  const parts = name.split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0][0]?.toUpperCase() ?? '?'
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase()
}

function useScrollReveal<T extends HTMLElement>(rootMargin = '0px 0px -10% 0px') {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setVisible(true)
        observer.unobserve(el)
      },
      { threshold: 0.12, rootMargin }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin])

  return { ref, visible }
}

export default function Team() {
  const { locale, t } = useSiteLocale()
  const c = t.team
  const [titleVisible, setTitleVisible] = useState(false)
  const [descVisible, setDescVisible] = useState(false)
  const teamSections = useMemo(() => buildTeamSections(c.categories), [c.categories])

  useEffect(() => {
    const t1 = setTimeout(() => setTitleVisible(true), 100)
    // Wait for title word animation (~0.4s delay + ~0.8–1s anim) before desc
    const t2 = setTimeout(() => setDescVisible(true), 1100)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  return (
    <main className="min-h-screen pt-[120px] pb-24 md:pb-32 team-page-tablet-lock" style={{ background: 'transparent' }}>
      <div className="team-page-inner w-full max-w-7xl mx-auto px-4 md:px-8">
        <header className="team-page-hero pt-2 pb-[120px] md:pb-20">
          <div className="max-w-4xl">
            <h1
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95]"
              style={{ fontFamily: 'var(--font-vintage-stylist)', color: 'var(--color-brown-dark)' }}
            >
              <span className="block">
                {c.titleWords.map((word, i) => (
                  <span key={word}>
                    <span
                      className={titleVisible ? 'word-fade-in-up-blur-slow' : ''}
                      style={{
                        display: 'inline-block',
                        animationDelay: titleVisible ? `${i * 0.4}s` : undefined,
                        opacity: titleVisible ? undefined : 0
                      }}
                    >
                      {word}
                    </span>
                    {i < c.titleWords.length - 1 ? '\u00A0' : ''}
                  </span>
                ))}
              </span>
            </h1>

            <div
              className={`mt-4 md:mt-8 h-1 w-10 md:w-14 rounded-full transition-all duration-700 ease-out ${descVisible ? 'opacity-100 translate-y-0 scale-x-100' : 'opacity-0 translate-y-3 scale-x-50'}`}
              style={{
                background: 'var(--color-olive)',
                transformOrigin: 'left center',
                transitionDelay: descVisible ? '0ms' : '0ms',
              }}
              aria-hidden
            />
          </div>

          <p
            className={`text-sm md:text-xl mt-4 md:mt-8 leading-relaxed font-normal max-w-5xl transition-all duration-700 ease-out ${descVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            style={{
              fontFamily: 'var(--font-leiko)',
              color: 'var(--color-olive-dark)',
              transitionDelay: descVisible ? '120ms' : '0ms',
            }}
          >
            {c.description}
          </p>
        </header>

        <section className="space-y-24 md:space-y-20" aria-label="Team members">
          {teamSections.map(section => (
            <TeamSectionBlock
              key={section.key}
              section={section}
              locale={locale}
            />
          ))}
        </section>
      </div>
    </main>
  )
}

function TeamSectionBlock({
  section,
  locale,
}: {
  section: TeamSection
  locale: 'en' | 'fr'
}) {
  const { ref, visible } = useScrollReveal<HTMLDivElement>()

  return (
    <div ref={ref}>
      <div
        className={`mb-5 md:mb-10 flex items-stretch gap-3 md:gap-5 transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      >
        <div
          className={`w-1 shrink-0 rounded-full self-stretch min-h-[2rem] md:min-h-[3rem] transition-all duration-700 ease-out ${visible ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-50'}`}
          style={{ background: 'var(--color-olive)', transformOrigin: 'top center', transitionDelay: visible ? '80ms' : '0ms' }}
          aria-hidden
        />
        <div>
          <h2
            className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-none"
            style={{ fontFamily: 'var(--font-freshwost)', color: 'var(--color-brown-dark)' }}
          >
            {section.title}
          </h2>
          <p
            className={`mt-1.5 md:mt-3 text-sm md:text-xl lg:text-2xl font-normal leading-snug transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{
              fontFamily: 'var(--font-kollektif)',
              color: 'var(--color-olive-dark)',
              transitionDelay: visible ? '140ms' : '0ms',
            }}
          >
            {section.blurb}
          </p>
        </div>
      </div>

      <div
        className={`grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-8 md:gap-y-12 ${
          section.key === 'Presidents' || section.members.length <= 2
            ? 'lg:grid-cols-2 lg:max-w-3xl'
            : 'lg:grid-cols-3'
        }`}
      >
        {section.members.map((member, memberIndex) => (
          <TeamMemberCard
            key={member.name}
            member={member}
            staggerDelay={0.1 + memberIndex * 0.08}
            locale={locale}
          />
        ))}
      </div>
    </div>
  )
}

function TeamMemberCard({
  member,
  staggerDelay,
  locale,
}: {
  member: TeamMember
  staggerDelay: number
  locale: 'en' | 'fr'
}) {
  const { ref, visible } = useScrollReveal<HTMLElement>()
  const photoSrc = resolveTeamPhoto(member.imageUrl)
  const initials = getInitials(member.name)

  return (
    <article
      ref={ref}
      className={`team-member-card w-full transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: visible ? `${staggerDelay}s` : '0s' }}
    >
      <div
        className={`team-member-photo relative w-full max-w-none md:max-w-[300px] aspect-[4/5] overflow-hidden rounded-xl mb-3 md:mb-4 transition-all duration-700 ease-out ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.96]'}`}
        style={{
          background: 'var(--color-cream)',
          boxShadow: '0 1px 0 rgba(98, 32, 47, 0.06)',
          transitionDelay: visible ? `${staggerDelay + 0.05}s` : '0s',
        }}
      >
        {photoSrc ? (
          <Image
            src={photoSrc}
            alt={member.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-top"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: 'var(--color-cream)' }}
          >
            <span
              className="text-3xl md:text-4xl font-bold tracking-wide"
              style={{ fontFamily: 'var(--font-kollektif)', color: 'var(--color-olive)' }}
              aria-hidden
            >
              {initials}
            </span>
          </div>
        )}
      </div>

      <h3
        className={`text-sm md:text-xl font-bold leading-snug tracking-tight transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
        style={{
          fontFamily: 'var(--font-kollektif)',
          color: 'var(--color-brown-dark)',
          transitionDelay: visible ? `${staggerDelay + 0.12}s` : '0s',
        }}
      >
        {member.name}
      </h3>
      <p
        className={`text-xs md:text-[0.95rem] leading-snug mt-1 font-semibold transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
        style={{
          fontFamily: 'var(--font-kollektif)',
          color: 'var(--color-olive-dark)',
          transitionDelay: visible ? `${staggerDelay + 0.18}s` : '0s',
        }}
      >
        {localizeRoleName(member.role, locale, member.pronouns?.gender ?? 'm')}
      </p>
      {member.pronouns && (
        <p
          className={`text-[11px] md:text-xs leading-snug mt-0.5 font-normal transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
          style={{
            fontFamily: 'var(--font-kollektif)',
            color: 'rgba(98, 32, 47, 0.55)',
            transitionDelay: visible ? `${staggerDelay + 0.2}s` : '0s',
          }}
        >
          {locale === 'fr' ? member.pronouns.fr : member.pronouns.en}
        </p>
      )}
      <p
        className={`text-xs md:text-sm leading-snug mt-1.5 font-normal transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
        style={{
          fontFamily: 'var(--font-kollektif)',
          color: 'rgba(98, 32, 47, 0.7)',
          transitionDelay: visible ? `${staggerDelay + 0.24}s` : '0s',
        }}
      >
        {[formatYearOfStudy(member.yearOfStudy, locale), localizeProgramName(member.program, locale)]
          .filter(Boolean)
          .join(' · ')}
      </p>
    </article>
  )
}
