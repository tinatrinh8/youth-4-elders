export type PastEventsLocale = 'en' | 'fr'

export const pastEventsCopy = {
  en: {
    scrapbookEyebrow: 'Memory scrapbook',
    sinceAug: 'Since Aug 2025',
    heroTitle: 'Look back with us',
    heroBody:
      "Flip through our memory scrapbook — workshops, meetups, and moments we've already shared.",
    heroCue: 'Scroll down to look back',
    calendarDots: '● Dots = club events already held this month',
    searchPlaceholder: 'Search past events...',
    clearSearch: 'Clear search',
    filterAll: 'All types',
    filterClub: 'Club',
    filterSchool: 'School',
    filterHoliday: 'Holiday',
    sectionTitleWords: ['Past', 'events'] as const,
    eventSingular: 'event',
    eventPlural: 'events',
    clubMemory: 'Club memory',
    multiDay: 'Multi-day',
    school: 'School',
    holiday: 'Holiday',
    openMemory: 'Open memory',
    lookingAhead: "Looking ahead? See what's coming up next.",
    close: 'Close',
    of: 'of',
    playVideo: 'Play video',
    play: 'Play',
    pause: 'Pause',
    mute: 'Mute',
    unmute: 'Unmute',
    seek: 'Seek',
    year: 'Year',
    announcement: 'Announcement',
    eventRecap: 'Event recap',
    seePost: 'See the post',
    scrollTo: 'Scroll to',
    openContents: 'Open contents',
    closeContents: 'Close contents',
    scrollToMonth: 'Scroll to month',
    jumpToMonth: 'Jump to month',
    checkUpcoming: 'Check Upcoming Events',
    noPastFound: 'No past events found',
    noPastHint: "Try another filter or see what's coming up.",
    upcomingEvents: 'Upcoming Events',
    votedFavourite: 'Voted favourite this year',
    thisMonthMemory: "This month's memory",
    lastMonthMemory: "Last month's memory",
    recentMemory: 'A recent memory',
    ofYear: "of '26",
    featuredAria: 'Featured club memory',
    prevEvent: 'Previous event',
    nextEvent: 'Next event',
    swipeEvents: 'Swipe events',
    // Gallery
    underConstruction: 'Under construction',
    stillDeveloping: 'Still developing this memory',
    stillDevelopingBody:
      "Photos, clips, and Friday notes are getting their glow-up. Pop back later — we'll have something sweet to share.",
    galleryLabel: 'Gallery',
    photos: 'photos',
    clips: 'clips',
    photo: 'Photo',
    clip: 'Clip',
    saveImage: 'Save image',
    saveVideo: 'Save video',
    viewAllPast: 'View all past events →',
    fromTheProjector: 'From the projector',
    clubMemoryAria: 'Club memory',
    clubRecap: 'Club recap',
    takeMeBack: 'Take me back',
    loadingMemory: 'Loading memory…',
    videoRecap: 'Video recap',
    keepLookingBack: 'Keep looking back',
    moreMemories: 'More club memories from around this time',
    fridayClassroom: 'Friday classroom',
    fridayWhatWe: 'What We',
    fridayTaught: 'Taught',
    fridayIntro:
      'Peek at each Friday on the board—what we practiced, and the slides we projected.',
    fridayScrollCue: 'Scroll the lessons ↓',
    fridayOnSyllabus: 'On the syllabus',
    fridayOnBoard: 'On the board',
    fridayWeekSingular: 'week on the syllabus',
    fridayWeekPlural: 'weeks on the syllabus',
    months: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ] as const,
    weekdaysShort: ['S', 'M', 'T', 'W', 'T', 'F', 'S'] as const,
    dateLocale: 'en-CA',
  },
  fr: {
    scrapbookEyebrow: 'Album-souvenir',
    sinceAug: 'Depuis août 2025',
    heroTitle: 'Nos souvenirs',
    heroBody:
      'Ateliers, rencontres et activités déjà organisées. Feuilletez notre album pour vous en souvenir.',
    heroCue: 'Descendez pour en voir plus',
    calendarDots: '● Les points indiquent les activités du club ce mois-ci',
    searchPlaceholder: 'Rechercher un événement…',
    clearSearch: 'Effacer la recherche',
    filterAll: 'Tous',
    filterClub: 'Club',
    filterSchool: 'École',
    filterHoliday: 'Jours fériés',
    sectionTitleWords: ['Événements', 'passés'] as const,
    eventSingular: 'événement',
    eventPlural: 'événements',
    clubMemory: 'Activité du club',
    multiDay: 'Plusieurs jours',
    school: 'École',
    holiday: 'Jour férié',
    openMemory: 'Voir le souvenir',
    lookingAhead: 'Et ensuite ? Voyez ce qui s’en vient.',
    close: 'Fermer',
    of: 'sur',
    playVideo: 'Lire la vidéo',
    play: 'Lecture',
    pause: 'Pause',
    mute: 'Couper le son',
    unmute: 'Activer le son',
    seek: 'Défilement',
    year: 'Année',
    announcement: 'Annonce',
    eventRecap: 'Retour sur l’activité',
    seePost: 'Voir la publication',
    scrollTo: 'Aller à',
    openContents: 'Ouvrir le sommaire',
    closeContents: 'Fermer le sommaire',
    scrollToMonth: 'Aller au mois',
    jumpToMonth: 'Aller au mois',
    checkUpcoming: 'Voir les événements à venir',
    noPastFound: 'Aucun événement passé',
    noPastHint: 'Essayez un autre filtre, ou voyez ce qui s’en vient.',
    upcomingEvents: 'Événements à venir',
    votedFavourite: 'Coup de cœur de l’année',
    thisMonthMemory: 'Ce mois-ci',
    lastMonthMemory: 'Le mois dernier',
    recentMemory: 'Récemment',
    ofYear: '2026',
    featuredAria: 'Activité du club en vedette',
    prevEvent: 'Événement précédent',
    nextEvent: 'Événement suivant',
    swipeEvents: 'Faire défiler les événements',
    underConstruction: 'En préparation',
    stillDeveloping: 'Galerie bientôt disponible',
    stillDevelopingBody:
      'Les photos, vidéos et notes arrivent bientôt. Revenez un peu plus tard.',
    galleryLabel: 'Galerie',
    photos: 'photos',
    clips: 'vidéos',
    photo: 'Photo',
    clip: 'Vidéo',
    saveImage: 'Enregistrer l’image',
    saveVideo: 'Enregistrer la vidéo',
    viewAllPast: 'Retour aux événements passés →',
    fromTheProjector: 'À l’écran',
    clubMemoryAria: 'Activité du club',
    clubRecap: 'Retour sur l’activité',
    takeMeBack: 'Retour',
    loadingMemory: 'Chargement…',
    videoRecap: 'Vidéo',
    keepLookingBack: 'Continuez à explorer',
    moreMemories: 'D’autres activités du club autour de cette période',
    fridayClassroom: 'Cours du vendredi',
    fridayWhatWe: 'Ce qu’on a',
    fridayTaught: 'enseigné',
    fridayIntro:
      'Un aperçu de chaque vendredi au tableau : ce qu’on a pratiqué, et les diapos projetées.',
    fridayScrollCue: 'Faites défiler les leçons ↓',
    fridayOnSyllabus: 'Au programme',
    fridayOnBoard: 'Au tableau',
    fridayWeekSingular: 'semaine au programme',
    fridayWeekPlural: 'semaines au programme',
    months: [
      'janvier',
      'février',
      'mars',
      'avril',
      'mai',
      'juin',
      'juillet',
      'août',
      'septembre',
      'octobre',
      'novembre',
      'décembre',
    ] as const,
    weekdaysShort: ['D', 'L', 'M', 'M', 'J', 'V', 'S'] as const,
    dateLocale: 'fr-CA',
  },
} as const

/** Natural FR titles — not word-for-word from English. */
const eventTitleFr: Record<string, string> = {
  'Technology Literacy Workshop': 'Atelier d’initiation au numérique',
  'Technology Workshop': 'Atelier technologique',
  'Technology Literacy Workshop · Session 1':
    'Atelier d’initiation au numérique · Session 1',
  'Technology Literacy Workshop · Session 2':
    'Atelier d’initiation au numérique · Session 2',
  'Technology Literacy Workshop · Session 3':
    'Atelier d’initiation au numérique · Session 3',
  'Technology Workshop · Session 1': 'Atelier technologique · Session 1',
  'Technology Workshop · Session 2': 'Atelier technologique · Session 2',
  'Technology Workshop · Session 3': 'Atelier technologique · Session 3',
  'Club Fair': 'Foire des clubs',
  'Krispy Kreme Fundraiser': 'Collecte de fonds Krispy Kreme',
  'SPCO Grant Signing': 'Signature de l’entente SPCO',
  'Sips, Samples, Social': 'Sips, Samples, Social',
  'Spikeball Social': 'Soirée Spikeball',
  'Build-a-Bouquet': 'Crée ton bouquet',
  'Bingo Night': 'Soirée bingo',
  'Card Making & Fundraising': 'Création de cartes et collecte de fonds',
  'Board Game with Seniors': 'Jeux de société avec les aînés',
  'Bake Sale': 'Vente de pâtisseries',
  'Fall Term Starts': 'Début du trimestre d’automne',
  'Fall Term Ends': 'Fin du trimestre d’automne',
  'Winter Term Starts': 'Début du trimestre d’hiver',
  'Winter Term Ends': 'Fin du trimestre d’hiver',
  'Reading Week': 'Semaine de lecture',
  'Exam Period': 'Période d’examens',
  'Exam Period (Session A)': 'Période d’examens (session A)',
  'Exam Period (Session B)': 'Période d’examens (session B)',
  'Exam Period (Session C)': 'Période d’examens (session C)',
  'Spring/Summer Term - Session A Starts': 'Début de la session A (printemps-été)',
  'Spring/Summer Term - Session A Ends': 'Fin de la session A (printemps-été)',
  'Spring/Summer Term - Session B Starts': 'Début de la session B (printemps-été)',
  'Spring/Summer Term - Session B Ends': 'Fin de la session B (printemps-été)',
  'Spring/Summer Term - Session C Starts': 'Début de la session C (printemps-été)',
  'Spring/Summer Term - Session C Ends': 'Fin de la session C (printemps-été)',
  'Make-up Classes (Victoria Day)': 'Cours de rattrapage (fête de la Reine)',
  'Make-up Classes (Canada Day)': 'Cours de rattrapage (fête du Canada)',
  'Make-up Classes (Civic Holiday)': 'Cours de rattrapage (congé civique)',
  'Make-up Classes (Good Friday)': 'Cours de rattrapage (Vendredi saint)',
  'Make-up Classes (Easter Saturday)': 'Cours de rattrapage (samedi de Pâques)',
  'Make-up Classes (Thanksgiving)': 'Cours de rattrapage (Action de grâce)',
  "New Year's Day": 'Jour de l’An',
  'Good Friday': 'Vendredi saint',
  'Easter Monday': 'Lundi de Pâques',
  'Victoria Day': 'Fête de la Reine',
  'Canada Day': 'Fête du Canada',
  'Labour Day': 'Fête du Travail',
  Thanksgiving: 'Action de grâce',
  'Remembrance Day': 'Jour du Souvenir',
  'Christmas Eve': 'Veille de Noël',
  Christmas: 'Noël',
  'Boxing Day': 'Lendemain de Noël',
  'Civic Holiday': 'Congé civique',
  'Family Day': 'Jour de la Famille',
}

const memoryBlurbFr: Record<string, string> = {
  'spco-grant-signing-2025':
    'Nous avons signé notre entente avec le Conseil de planification sociale d’Ottawa et reçu une subvention pour soutenir Youth 4 Elders. Ce partenariat nous aide à faire grandir le club et à resserrer nos liens avec les aînés.',
  'sips-samples':
    'Un après-midi intimiste à Abbotsford pour goûter des douceurs de commerces locaux, jaser et créer des liens entre générations. Entrée à 10 $, maximum 15 personnes : petit groupe, belle compagnie.',
  spikeball:
    'Notre toute première soirée Spikeball Social a rempli la salle : tournoi ouvert à tout le monde, gagnants couronnés et pizza Domino’s sur la table. Belle énergie, belles rencontres. Merci à toutes les personnes venues.',
  'build-a-bouquet-2026':
    'Pour la Saint-Valentin, Crée ton bouquet a réuni étudiantes, étudiants et bénévoles pour assembler de petits bouquets au CRX. Plusieurs sont partis à Abbotsford pour égayer la journée de quelqu’un : fleurs, sourires et un peu d’amour en plus.',
  'bingo-night-2026':
    'Soirée chaleureuse au salon étudiant du RGN : pizza, quiz, puis trois parties de bingo avec des cartes-cadeaux FNS de 30 $. Environ 40 personnes, bonne bouffe et belle compagnie jusqu’en soirée.',
  'card-making-2026':
    'Table libre dans le hall du UCU pour écrire des mots aux aînés, fabriquer des cartes et discuter un peu. Chaque personne qui s’est arrêtée a aussi aidé la collecte de fonds de Y4E.',
  'board-game-seniors-2026':
    'Pour clore la session d’automne 2026, une matinée de jeux de société à Glebe House avec les aînés. Conversations faciles, parties amicales : une belle façon de terminer la saison ensemble.',
  'bake-sale-2026':
    'Vente de pâtisseries dans l’atrium du RGN. Les étudiants et étudiantes s’arrêtaient entre les cours pour se régaler. Chaque vente a aidé à soutenir les aînés grâce à Youth 4 Elders.',
  'technology-workshop-session-1':
    'Première série d’automne au Glebe Centre Abbotsford : des vendredis pour aider les aînés à se sentir plus à l’aise avec les téléphones, les applis et la techno du quotidien. Beaucoup d’exemples concrets, chacun à son rythme.',
  'technology-workshop-session-2':
    'Prochaine série d’ateliers numériques pour accompagner les aînés avec les téléphones et les applis. Les photos et les notes du vendredi arrivent bientôt. Revenez un peu plus tard.',
  'technology-workshop-session-3':
    'Vendredis d’automne à Glebe House pour poursuivre l’initiation au numérique avec les aînés. Les photos et les notes du vendredi arrivent bientôt. Revenez un peu plus tard.',
}

const galleryBlurbFr: Record<string, string> = {
  'spco-grant-signing-2025':
    'Nous avons signé notre entente avec le Conseil de planification sociale d’Ottawa et reçu une subvention de 5 000 $ pour soutenir Youth 4 Elders et notre travail auprès des aînés. Le SPCO nous aide à faire grandir le club (programmes, rayonnement et liens entre les générations), et nous leur en sommes profondément reconnaissants.',
  spikeball:
    'Y4E a organisé sa toute première soirée Spikeball Social, un tournoi ouvert à tout le monde. Belle participation, belle énergie et de très belles rencontres. Bravo aux gagnants, et merci à Domino’s Pizza, notre commanditaire. Merci à toutes les personnes présentes. D’autres activités Y4E s’en viennent bientôt.',
  'sips-samples':
    'Rencontre Y4E intimiste à Abbotsford le 10 novembre, de 17 h à 18 h : dégustation de douceurs de commerces locaux. Entrée à 10 $, maximum 15 personnes. Un moment pour goûter, jaser et créer des liens entre générations.',
  'build-a-bouquet-2026':
    'Pour la Saint-Valentin, Crée ton bouquet a réuni tout le monde pour assembler de petits bouquets au CRX, avec des amies, des amis, un partenaire ou pour quelqu’un de spécial. Quelle belle participation. Merci à toutes les personnes venues.\n\nDes dizaines de bouquets sont partis à Abbotsford pour égayer la journée de quelqu’un. Les fleurs étaient magnifiques, mais les sourires reçus en retour comptaient encore plus.',
  'bingo-night-2026':
    'La soirée bingo Y4E a rempli le salon étudiant du RGN le 7 avril, de 19 h à 22 h. Une soirée chaleureuse pour environ 40 personnes, avec pizza, boissons, jeux et prix. On a commencé par la pizza, les boissons et un quiz, puis trois parties de bingo (cinq d’affilée, cadre intérieur et X), avec une carte-cadeau FNS de 30 $ pour la personne gagnante de chaque partie. Ensuite : photos et moment détente, bonne bouffe, belle compagnie.',
  'card-making-2026':
    'Table libre de création de cartes dans le hall du UCU, de 10 h à 14 h. Les étudiantes et étudiants s’arrêtaient pour écrire des mots aux aînés, fabriquer des cartes, discuter un peu et contribuer à la collecte de fonds de Y4E.',
  'board-game-seniors-2026':
    'Pour clore la session d’automne 2026, nous avons passé une matinée à Glebe House, de 10 h à 12 h, à jouer aux jeux de société avec les aînés. Conversations faciles, parties amicales : une belle façon de terminer la saison ensemble.',
  'bake-sale-2026':
    'Vente de pâtisseries dans l’atrium du RGN, de 12 h à 15 h. Les étudiantes et étudiants venaient se régaler, et chaque vente a aidé à soutenir les aînés grâce à Y4E.',
  'technology-workshop-session-1':
    'Notre première série d’automne : un atelier d’initiation au numérique au Glebe Centre Abbotsford. Des vendredis pour aider les aînés à se sentir plus à l’aise avec les téléphones, les applis et la techno du quotidien. On arrive avec beaucoup d’exemples, d’activités et de situations concrètes, pour que chacun avance à son rythme.',
  'technology-workshop-session-2':
    'Notre prochaine série d’ateliers numériques. Les photos et les notes du vendredi arrivent bientôt. Revenez un peu plus tard.',
  'technology-workshop-session-3':
    'Vendredis d’automne à Glebe House. Les photos et les notes du vendredi arrivent bientôt. Revenez un peu plus tard.',
  'club-fair':
    'Du matin jusqu’en après-midi au UCU (Centre universitaire) de l’Université d’Ottawa, nous avons tenu un kiosque parmi les autres clubs pour présenter Youth 4 Elders, expliquer ce que nous faisons et accueillir les personnes intéressées.',
  'krispy-kreme-2026':
    'En partenariat avec Discover Innovate Youth Network, collecte de fonds Krispy Kreme au sous-sol du UCU et au salon étudiant du RGN : chaque boîte vendue a aidé à soutenir les aînés grâce à Y4E.',
}

/** Full card/list descriptions (used when there is no short memory blurb, or for recap-only events). */
const clubDescriptionFr: Record<string, string> = {
  ...galleryBlurbFr,
  'technology-workshop':
    'Série d’ateliers du vendredi pour accompagner les aînés avec les téléphones, les applis et la techno du quotidien. On arrive avec des exemples concrets pour que chacun avance à son rythme.',
  'technology-workshop-session-2':
    'Série de six semaines d’ateliers numériques au Glebe Centre Abbotsford. Des vendredis pour aider les aînés avec les bases de la techno, les téléphones et les applis, chacun à son rythme.',
  'technology-workshop-session-3':
    'Série d’ateliers technologiques à Glebe House. Des vendredis matin pour accompagner les aînés avec les téléphones, les applis et la techno du quotidien.',
}

export function localizePastEventTitle(title: string, locale: PastEventsLocale) {
  if (locale !== 'fr') return title
  if (eventTitleFr[title]) return eventTitleFr[title]
  const session = title.match(/^(Technology Literacy Workshop|Technology Workshop)\s*·\s*Session\s*(\d+)$/i)
  if (session) {
    const base =
      /Literacy/i.test(session[1])
        ? 'Atelier d’initiation au numérique'
        : 'Atelier technologique'
    return `${base} · Session ${session[2]}`
  }
  return title
}

function frMonths(text: string): string {
  return text
    .replace(/\bSeptember\b/g, 'septembre')
    .replace(/\bOctober\b/g, 'octobre')
    .replace(/\bNovember\b/g, 'novembre')
    .replace(/\bDecember\b/g, 'décembre')
    .replace(/\bJanuary\b/g, 'janvier')
    .replace(/\bFebruary\b/g, 'février')
    .replace(/\bMarch\b/g, 'mars')
    .replace(/\bApril\b/g, 'avril')
    .replace(/\bMay\b/g, 'mai')
    .replace(/\bJune\b/g, 'juin')
    .replace(/\bJuly\b/g, 'juillet')
    .replace(/\bAugust\b/g, 'août')
    .replace(/\bMonday\b/g, 'lundi')
    .replace(/\bTuesday\b/g, 'mardi')
    .replace(/\bWednesday\b/g, 'mercredi')
    .replace(/\bThursday\b/g, 'jeudi')
    .replace(/\bFriday\b/g, 'vendredi')
    .replace(/\bSaturday\b/g, 'samedi')
    .replace(/\bSunday\b/g, 'dimanche')
}

function localizeGenericDescription(description: string): string {
  let out = description
  const swaps: [RegExp, string][] = [
    [/^Course dates:\s*/i, 'Dates des cours : '],
    [/^End of fall term\.\s*/i, 'Fin du trimestre d’automne. '],
    [/^End of winter term\.\s*/i, 'Fin du trimestre d’hiver. '],
    [/^End of Session A\.\s*/i, 'Fin de la session A. '],
    [/^End of Session B\.\s*/i, 'Fin de la session B. '],
    [/^End of Session C\.\s*/i, 'Fin de la session C. '],
    [
      /^Reading Week:\s*(.+)\.\s*No classes for most faculties\.\s*No exams or assignments due\.$/i,
      'Semaine de lecture : $1. Pas de cours pour la plupart des facultés. Aucun examen ni travail à remettre.',
    ],
    [
      /^Exams are scheduled during the week and on the weekend, both during the day and in the evening\.\s*/i,
      'Les examens ont lieu en semaine et la fin de semaine, le jour comme en soirée. ',
    ],
    [
      /^Classes are cancelled on (.+?)(?:, in lieu of|.+)\((?:a )?statutory holiday\)[,.]?\s*are cancelled\.\s*They will (?:be held|take place) on (.+?)(?:, when| when) the usual (.+) course schedule will apply\.\s*This does not affect CO-OP(?: or| and) clinical placements\.$/i,
      'Les cours du $1 sont annulés (jour férié). Ils auront lieu le $2, selon l’horaire habituel du $3. Cela ne touche pas les stages COOP ni les stages cliniques.',
    ],
    [
      /^Classes are cancelled on (.+?), in lieu of (.+) \(statutory holiday\)\.\s*They will be held on (.+?) when the usual (.+) course schedule will apply\.\s*This does not affect CO-OP or clinical placements\.$/i,
      'Les cours du $1 sont annulés en raison de $2 (jour férié). Ils auront lieu le $3, selon l’horaire habituel du $4. Cela ne touche pas les stages COOP ni les stages cliniques.',
    ],
    [/^Christmas Eve$/i, 'Veille de Noël'],
    [/\s*-\s*a public holiday in Canada$/i, ', jour férié au Canada'],
    [/\b(\d{1,2})\s+to\s+(\d{1,2})\b/g, '$1 au $2'],
    [/\b(\d{1,2})\s+to\s+([A-Za-zéû]+)\b/g, '$1 au $2'],
  ]
  for (const [re, rep] of swaps) {
    out = out.replace(re, rep)
  }
  return frMonths(out)
}

export function localizePastEventDescription(
  eventId: string,
  description: string | undefined,
  locale: PastEventsLocale
) {
  if (locale !== 'fr' || !description) return description
  if (clubDescriptionFr[eventId]) return clubDescriptionFr[eventId]
  if (memoryBlurbFr[eventId]) return memoryBlurbFr[eventId]
  if (isWorkshopish(eventId)) {
    const d = description.toLowerCase()
    if (d.includes('glebe house')) {
      return clubDescriptionFr['technology-workshop-session-3']
    }
    if (d.includes('6-week') || d.includes('six-week')) {
      return clubDescriptionFr['technology-workshop-session-2']
    }
    return (
      clubDescriptionFr['technology-workshop-session-1'] ??
      'Atelier technologique du vendredi pour accompagner les aînés.'
    )
  }
  return localizeGenericDescription(description)
}

function isWorkshopish(eventId: string) {
  return (
    eventId.startsWith('workshop-') ||
    eventId.startsWith('technology-workshop')
  )
}

export function localizeMemoryBlurb(
  eventId: string,
  english: string | undefined,
  locale: PastEventsLocale
) {
  if (locale !== 'fr') return english
  return (
    memoryBlurbFr[eventId] ??
    clubDescriptionFr[eventId] ??
    english
  )
}

export function localizeGalleryBlurb(
  eventId: string,
  english: string | undefined,
  locale: PastEventsLocale
) {
  if (locale !== 'fr') return english
  return galleryBlurbFr[eventId] ?? memoryBlurbFr[eventId] ?? english
}

export function localizeHighlightLabel(
  label:
    | 'Voted favourite this year'
    | "This month's memory"
    | "Last month's memory"
    | 'A recent memory',
  locale: PastEventsLocale
) {
  if (locale !== 'fr') return label
  const c = pastEventsCopy.fr
  switch (label) {
    case 'Voted favourite this year':
      return c.votedFavourite
    case "This month's memory":
      return c.thisMonthMemory
    case "Last month's memory":
      return c.lastMonthMemory
    case 'A recent memory':
      return c.recentMemory
  }
}

export function localizeSocialLabel(label: string, locale: PastEventsLocale) {
  if (locale !== 'fr') return label
  const c = pastEventsCopy.fr
  if (label === 'Announcement') return c.announcement
  if (label === 'Event recap') return c.eventRecap
  if (label === 'See the post') return c.seePost
  return label
}

type FridayLessonCopy = {
  week: string
  slideTitle: string
  summary: string
  discuss: string[]
}

/** Natural FR Friday lesson copy — keyed by English slideTitle. */
const fridayLessonFr: Record<string, FridayLessonCopy> = {
  'Tech 101': {
    week: 'Semaine 1 · 19 sept.',
    slideTitle: 'Tech 101',
    summary:
      'On commence par les bases : internet, Wi-Fi, Bluetooth et le nuage. Ensuite iPhone et Android, les gestes essentiels, télécharger des apps et repérer les arnaques.',
    discuss: [
      'Internet, Wi-Fi, Bluetooth et le nuage',
      'iPhone / iOS et Android',
      'Gestes de base (allumer, déverrouiller, apps)',
      'Télécharger des applications',
      'Signes d’arnaque',
    ],
  },
  'Staying Safe from Scams': {
    week: '4 oct.',
    slideTitle: 'Se protéger des arnaques',
    summary:
      'Un vendredi axé sur les vraies arnaques : téléphone, textos, courriel, marketplace et faux soutien technique. Des réflexes simples pour pauser, vérifier et demander de l’aide.',
    discuss: [
      'Signes d’arnaque au téléphone',
      'Arnaques par texto',
      'Arnaques par courriel et marketplace',
      'Faux soutien technique',
      'Conseils de sécurité généraux',
    ],
  },
  Rideshare: {
    week: '24 oct.',
    slideTitle: 'Covoiturage (Uber)',
    summary:
      'Comment Uber fonctionne du début à la fin : télécharger l’app, demander une course, vérifier le chauffeur et utiliser les réglages de sécurité en toute confiance.',
    discuss: [
      'C’est quoi le covoiturage',
      'Télécharger l’application Uber',
      'Commander une course',
      'Infos du chauffeur et suivi',
      'Réglages et fonctions de sécurité',
    ],
  },
}

export function localizeWorkshopFridayExample<T extends FridayLessonCopy>(
  example: T,
  locale: PastEventsLocale
): T {
  if (locale !== 'fr') return example
  const fr = fridayLessonFr[example.slideTitle]
  if (!fr) return example
  return {
    ...example,
    week: fr.week,
    slideTitle: fr.slideTitle,
    summary: fr.summary,
    discuss: fr.discuss,
  }
}
