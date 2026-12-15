'use client'

import { useEffect, useState } from 'react'
import { clubInfoCopy } from '@/lib/clubInfoCopy'
import { contactCopy } from '@/lib/contactCopy'
import { partnerCopy } from '@/lib/partnerCopy'
import { teamCopy } from '@/lib/teamCopy'

export type SiteLocale = 'en' | 'fr'

export const LOCALE_STORAGE_KEY = 'y4e-locale'
export const LOCALE_EVENT = 'y4e-locale-change'

export const chromeCopy = {
  en: {
    nav: {
      home: 'Home',
      whoWeAre: 'Who We Are',
      clubInfo: 'Club Info',
      partners: 'Our Partners',
      team: 'Meet the Team',
      getInvolved: 'Get Involved',
      events: 'Events',
      upcoming: 'Upcoming Events',
      past: 'Past Events',
      contact: 'Contact',
      language: 'Language / Langue',
    },
    footer: {
      cta: 'Ready to Make a Difference?',
      explore: 'Get Around',
      connect: 'Connect',
      home: 'Home',
      clubInfo: 'Club Info',
      events: 'Events',
      getInvolved: 'Get Involved',
      email: 'Email',
      contact: 'Contact',
      rights: '© 2026 Youth 4 Elders. All rights reserved.',
      scrollToTop: 'Scroll to top',
    },
    loading: {
      message: 'Loading...',
      delayed: 'Taking a bit longer than usual...',
    },
    a11y: {
      toggleMenu: 'Toggle menu',
      closeMenu: 'Close menu',
    },
    modal: {
      badge: "let's connect",
      headline: 'Help Us Grow Our Club',
      body: 'Come hang with us ♡ Follow along for events, updates, and ways to get involved.',
      noThanks: 'Maybe Another Time :)',
    },
    home: {
      heroTagline: '... is now live !',
      missionHeadlineWords: ['Nothing', 'great', 'is', 'built', 'alone.'],
      missionDescription:
        'A student-led club dedicated to bridging the gap between elders and youth in a fast-moving society. Created by passionate uOttawa students and community members, Youth 4 Elders connects generations through volunteering, workshops, and meaningful relationships.',
      updatesHeadingWords: ['Current', 'Club'],
      updatesHeadingItalic: 'Updates',
      updates: [
        {
          id: '1',
          title: 'Good luck on exams!',
          description:
            'Fall exams are here (Dec 10–22). You’ve got this — take care of yourselves, and we’ll see you after finals.',
          icon: '📚',
          hasCountdown: false,
        },
        {
          id: '2',
          title: 'Christmas is coming',
          description:
            'Wishing everyone a warm holiday season. Countdown on the right — hang in there through exams, then enjoy the break!',
          icon: '🎄',
          hasCountdown: true,
        },
        {
          id: '3',
          title: 'Bake Sale wrap-up',
          description:
            'Thanks to everyone who stopped by our bake sale in the RGN Atrium on Nov 30 (12–3 PM). [See past events →](/events/past)',
          icon: '🍪',
          hasCountdown: false,
        },
      ],
      countdown: {
        daysLeftLabel: 'DAYS LEFT UNTIL',
        eventName: 'Christmas',
        todayLabel: 'MERRY',
        todayEventName: 'Christmas!',
      },
      quote: 'Bridging generations, one connection at a time.',
      events: {
        sectionTitle: 'Our Events',
        cards: [
          {
            title: 'Workshop Series',
            date: 'Sept 18 – Nov 13, 2026',
            description:
              'Our technology workshop series is back at Glebe House! Friday mornings, helping elders with phones, apps, and everyday tech.',
          },
          {
            title: 'Krispy Kreme Fundraiser',
            date: 'Feb 11th, 2026',
            description:
              'Y4E is hosting a fundraiser in collaboration with Discover Innovate Youth Network. Pay for a box to support the mission.',
          },
          {
            title: 'Build a Bouquet',
            date: 'Feb 13, 2026',
            description:
              'Join us for a Valentine’s Day workshop—pick your flowers and create a one-of-a-kind bouquet to take home or give to someone special.',
          },
        ],
        eventTypesLabel: 'Event Types',
        eventTypesText: 'Workshops / Community / Volunteering / Social',
        viewMore: 'VIEW MORE',
      },
      getInvolved: {
        description:
          'Want to become a member? Connect with passionate students and caring elders as we build meaningful relationships that bring generations together.',
        headingLine1: ['Want', 'to', 'Get'],
        headingLine2: 'Involved?',
        buttonLabel: 'LEARN MORE',
      },
    },
    clubInfo: clubInfoCopy.en,
    contact: contactCopy.en,
    partner: partnerCopy.en,
    team: teamCopy.en,
  },
  fr: {
    nav: {
      home: 'Accueil',
      whoWeAre: 'Qui sommes-nous',
      clubInfo: 'Info du club',
      partners: 'Nos partenaires',
      team: 'Notre équipe',
      getInvolved: 'Impliquez-vous',
      events: 'Événements',
      upcoming: 'Événements à venir',
      past: 'Événements passés',
      contact: 'Contact',
      language: 'Langue / Language',
    },
    footer: {
      cta: 'Prêt à faire une différence?',
      explore: 'Explorez le site',
      connect: 'Connectez-vous',
      home: 'Accueil',
      clubInfo: 'Info du club',
      events: 'Événements',
      getInvolved: 'Impliquez-vous',
      email: 'Courriel',
      contact: 'Contact',
      rights: '© 2026 Youth 4 Elders. Tous droits réservés.',
      scrollToTop: 'Retour en haut',
    },
    loading: {
      message: 'Chargement...',
      delayed: 'Ça prend un peu plus de temps que d’habitude...',
    },
    a11y: {
      toggleMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    modal: {
      badge: 'Contactez-nous',
      headline: 'Aidez-nous à faire grandir notre club',
      body: 'Venez passer du temps avec nous ♡ Suivez-nous pour des mises à jour sur les événements et les façons de vous impliquer.',
      noThanks: 'Peut-être une autre fois :)',
    },
    home: {
      heroTagline: '... est maintenant disponible !',
      missionHeadlineWords: ['Rien', 'de', 'grand', 'ne', 'se', 'construit', 'seul.'],
      missionDescription:
        "Un club dirigé par des étudiants qui vise à rapprocher les aînés et les jeunes dans une société en constante évolution. Créé par des étudiants passionnés de l'Université d'Ottawa et des membres de la communauté, Youth 4 Elders connecte les générations grâce au bénévolat, à des ateliers et à la création de relations enrichissantes.",
      updatesHeadingWords: ['Mise', 'à', 'jour'],
      updatesHeadingItalic: 'du Club',
      updates: [
        {
          id: '1',
          title: 'Bonne chance pour les examens!',
          description:
            'Les examens d’automne sont arrivés (10–22 déc.). Vous allez y arriver — prenez soin de vous, et on se revoit après!',
          icon: '📚',
          hasCountdown: false,
        },
        {
          id: '2',
          title: 'Noël approche',
          description:
            'Nous vous souhaitons de belles fêtes. Compte à rebours à droite — tenez bon pendant les examens, puis profitez de la pause!',
          icon: '🎄',
          hasCountdown: true,
        },
        {
          id: '3',
          title: 'Retour sur la vente de pâtisseries',
          description:
            'Merci à toutes les personnes qui sont passées à notre vente de pâtisseries dans l’atrium du RGN le 30 nov. (12 h – 15 h). [Voir les événements passés →](/events/past)',
          icon: '🍪',
          hasCountdown: false,
        },
      ],
      countdown: {
        daysLeftLabel: 'JOURS AVANT',
        eventName: 'Noël',
        todayLabel: 'JOYEUX',
        todayEventName: 'Noël!',
      },
      quote: 'Rapprocher les générations, un lien à la fois.',
      events: {
        sectionTitle: 'Nos événements',
        cards: [
          {
            title: "Série d'ateliers",
            date: '18 sept. – 13 nov. 2026',
            description:
              'Notre série d’ateliers technologiques est de retour au Glebe House! Les vendredis matin, nous aidons les aînés avec leurs téléphones, applications et la techno du quotidien.',
          },
          {
            title: 'Levée de fonds Krispy Kreme',
            date: '11 février 2026',
            description:
              'Y4E organise une levée de fonds en collaboration avec Discover Innovate Youth Network. Achetez une boîte pour supporter la mission.',
          },
          {
            title: 'Créez votre bouquet',
            date: '13 février 2026',
            description:
              'Participez à notre atelier de la Saint-Valentin! Choisissez vos fleurs et créez un bouquet unique à rapporter chez vous ou à offrir à une personne qui vous est chère.',
          },
        ],
        eventTypesLabel: "Types d'événements",
        eventTypesText: 'Ateliers / Communautaire / Bénévolat / Social',
        viewMore: 'VOIR PLUS',
      },
      getInvolved: {
        description:
          'Vous voulez devenir membre? Connectez-vous avec des étudiants passionnés et des aînés bienveillants alors que nous bâtissons des relations enrichissantes qui rapprochent les générations.',
        headingLine1: ['Envie', 'de', 'vous'],
        headingLine2: 'impliquer?',
        buttonLabel: 'EN SAVOIR PLUS',
      },
    },
    clubInfo: clubInfoCopy.fr,
    contact: contactCopy.fr,
    partner: partnerCopy.fr,
    team: teamCopy.fr,
  },
} as const

export function readStoredLocale(): SiteLocale {
  if (typeof window === 'undefined') return 'en'
  const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY)
  return saved === 'fr' ? 'fr' : 'en'
}

export function setStoredLocale(locale: SiteLocale) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  document.documentElement.lang = locale
  window.dispatchEvent(new CustomEvent(LOCALE_EVENT, { detail: locale }))
}

export function useSiteLocale() {
  const [locale, setLocale] = useState<SiteLocale>('en')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const stored = readStoredLocale()
    setLocale(stored)
    document.documentElement.lang = stored
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<SiteLocale>).detail
      const next = detail === 'en' || detail === 'fr' ? detail : readStoredLocale()
      setLocale(next)
      document.documentElement.lang = next
    }
    window.addEventListener(LOCALE_EVENT, onChange)
    window.addEventListener('storage', onChange)
    return () => {
      window.removeEventListener(LOCALE_EVENT, onChange)
      window.removeEventListener('storage', onChange)
    }
  }, [])

  const setSiteLocale = (next: SiteLocale) => {
    if (next === locale) return
    // Persist first, then hard-reload so entrance transitions replay like a fresh visit
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next)
      document.documentElement.lang = next
    } catch {
      // ignore storage errors
    }
    window.scrollTo(0, 0)
    window.location.reload()
  }

  return { locale, setSiteLocale, mounted, t: chromeCopy[locale] }
}
