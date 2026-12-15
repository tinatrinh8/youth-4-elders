/** Official uOttawa FR program names (display labels used on the team page). */
export const programNameFr: Record<string, string> = {
  'Translational Molecular Medicine - TMM': 'Médecine moléculaire et translationnelle - MMT',
  'Biomedical Sciences': 'Sciences biomédicales',
  'Health Sciences': 'Sciences de la santé',
  Economics: 'Science économique',
  Psychology: 'Psychologie',
  'Conflict Studies': "Études des conflits",
  'Human Kinetics': "Sciences de l'activité physique",
  Nursing: 'Sciences infirmières',
  "Ethics & Philosophy": 'Éthique et philosophie',
  'Human Kinetics (Masters)': "Sciences de l'activité physique (maîtrise)",
}

/** Masculine French role titles. */
const roleNameFrM: Record<string, string> = {
  'Co-Founder & Co-President': 'Cofondateur et coprésident',
  'VP External Affairs': 'VP Affaires externes',
  'Junior VP Finance': 'VP adjoint Finances',
  'VP of Equity & Sustainability': 'VP Équité et durabilité',
  'Social Media Coordinator': 'Coordonnateur des médias sociaux',
  'VP Internal': 'VP Interne',
  'Events Director': 'Directeur des événements',
  'VP Community Engagement': 'VP Engagement communautaire',
  'VP Finance': 'VP Finances',
  Internal: 'Interne',
  'VP Research': 'VP Recherche',
  'Bilingual Coordinator': 'Coordonnateur bilingue',
  'VP Marketing': 'VP Marketing',
  'Senior Outreach Coordinator': 'Coordonnateur principal de rayonnement',
  'Student Outreach Coordinator': 'Coordonnateur de rayonnement étudiant',
  'Senior Outreach Director': 'Directeur principal de rayonnement',
  'Director of Photography': 'Directeur de la photographie',
  'Marketing Director': 'Directeur marketing',
  Events: 'Événements',
}

/** Feminine French role titles. */
const roleNameFrF: Record<string, string> = {
  'Co-Founder & Co-President': 'Cofondatrice et coprésidente',
  'VP External Affairs': 'VP Affaires externes',
  'Junior VP Finance': 'VP adjointe Finances',
  'VP of Equity & Sustainability': 'VP Équité et durabilité',
  'Social Media Coordinator': 'Coordonnatrice des médias sociaux',
  'VP Internal': 'VP Interne',
  'Events Director': 'Directrice des événements',
  'VP Community Engagement': 'VP Engagement communautaire',
  'VP Finance': 'VP Finances',
  Internal: 'Interne',
  'VP Research': 'VP Recherche',
  'Bilingual Coordinator': 'Coordonnatrice bilingue',
  'VP Marketing': 'VP Marketing',
  'Senior Outreach Coordinator': 'Coordonnatrice principale de rayonnement',
  'Student Outreach Coordinator': 'Coordonnatrice de rayonnement étudiant',
  'Senior Outreach Director': 'Directrice principale de rayonnement',
  'Director of Photography': 'Directrice de la photographie',
  'Marketing Director': 'Directrice marketing',
  Events: 'Événements',
}

export function localizeProgramName(program: string, locale: 'en' | 'fr') {
  if (locale !== 'fr') return program
  return programNameFr[program] ?? program
}

export function localizeRoleName(
  role: string,
  locale: 'en' | 'fr',
  gender: 'f' | 'm' = 'm'
) {
  if (locale !== 'fr') return role
  const map = gender === 'f' ? roleNameFrF : roleNameFrM
  return map[role] ?? roleNameFrM[role] ?? role
}

/** EN: "Year 3" · FR: "3e année" (1re for year 1) */
export function formatYearOfStudy(year: number | undefined, locale: 'en' | 'fr') {
  if (year == null) return null
  if (locale === 'fr') return year === 1 ? '1re année' : `${year}e année`
  return `Year ${year}`
}

export const teamCopy = {
  en: {
    titleWords: ['OUR', 'TEAM'] as const,
    description:
      'Get to know the passionate students who make Youth 4 Elders possible. From organizing workshops to building connections, our team brings creativity and dedication to everything we do.',
    categories: {
      Presidents: { title: 'Presidents', blurb: 'Founders steering the vision.' },
      Internal: { title: 'Internal', blurb: 'Culture, equity, and team operations.' },
      External: { title: 'External', blurb: 'Partnerships, outreach, and community ties.' },
      Events: { title: 'Events', blurb: 'Workshops and experiences that bring people together.' },
      Finance: { title: 'Finance', blurb: 'Budgeting and sustainable growth.' },
      Marketing: { title: 'Marketing', blurb: 'Storytelling and brand presence.' },
    },
  },
  fr: {
    titleWords: ['NOTRE', 'ÉQUIPE'] as const,
    description:
      "Apprenez à connaître les étudiants passionnés qui rendent possible Youth4Elders. D'organiser des ateliers à bâtir des connexions, notre équipe apporte la créativité et le dévouement à tout ce que nous faisons.",
    categories: {
      Presidents: { title: 'Présidents', blurb: 'Les fondateurs qui orientent la vision.' },
      Internal: { title: 'Interne', blurb: "Culture, équité et opérations d'équipe." },
      External: { title: 'Externe', blurb: 'Partenariats, rayonnement et liens communautaires.' },
      Events: { title: 'Événements', blurb: 'Ateliers et expériences qui rassemblent les gens.' },
      Finance: { title: 'Finances', blurb: 'Budgétisation et croissance durable.' },
      Marketing: { title: 'Marketing', blurb: 'Narration et présence de la marque.' },
    },
  },
} as const
