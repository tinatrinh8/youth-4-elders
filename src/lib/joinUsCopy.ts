/** Localized landing + forms for /join-us. */
export const joinUsLandingCopy = {
  en: {
    page: {
      headline: 'Be Part of Something Meaningful',
      tagline: 'Choose how you’d like to join — as a general member or on the team.',
    },
    cards: {
      generalMember: {
        title: 'General member',
        description:
          'Open to everyone. Join our community and take part in events, workshops, and activities whenever you like. No commitment required, just show up when you can.',
      },
      execMember: {
        title: 'Team roles',
        description:
          'Help run the club: events, outreach, marketing, and more.',
        openStatus: 'Deadline: **September 25**.',
        deadlineNote: 'Team role applications close **September 25**.',
        pausedLabel: 'Closed',
        closedStatus: 'Closed Sept 25 — next cycle TBA',
        closedCta: 'Applications closed',
      },
    },
    applyBox: {
      generalTitle: 'Apply as a general member',
      teamTitle: 'Apply for a team role',
    },
  },
  fr: {
    page: {
      headline: 'Faites partie de quelque chose qui compte',
      tagline:
        "Choisissez comment vous souhaitez nous rejoindre : comme membre général ou au sein de l'équipe.",
    },
    cards: {
      generalMember: {
        title: 'Membre général',
        description:
          'Ouvert à tous. Rejoignez notre communauté et participez à nos événements, ateliers et activités selon vos disponibilités. Aucun engagement requis : venez simplement quand vous le pouvez.',
      },
      execMember: {
        title: "Poste au sein de l'équipe",
        description:
          "Contribuez au fonctionnement du club : organisation d'événements, communications, marketing et bien plus encore.",
        openStatus: 'Date limite : **25 septembre**.',
        deadlineNote:
          'Les candidatures pour les postes dans l’équipe ferment le **25 septembre**.',
        pausedLabel: 'Terminé',
        closedStatus: 'Recrutement terminé',
        closedCta: 'Recrutement terminé',
      },
    },
    applyBox: {
      generalTitle: "S'inscrire comme membre général",
      teamTitle: "Postuler à un poste dans l'équipe",
    },
  },
} as const

type Option = { value: string; label: string }
type Question = {
  id: string
  label: string
  type: string
  required: boolean
  placeholder?: string
  options?: Option[]
  accept?: string
}

type JoinUsFormFr = {
  title: string
  cancel: string
  submit: string
  submitting: string
  errorMessage: string
  schoolStatusLabel: string
  schoolStatusOptions: Option[]
  highSchoolNameLabel: string
  highSchoolNamePlaceholder: string
  highSchoolGradeLabel: string
  highSchoolGradeOptions: Option[]
  schoolSituationLabel: string
  schoolSituationOtherLabel: string
  schoolSituationOtherPlaceholder: string
  schoolSituationOptions: Option[]
  experienceChoiceLabel: string
  optionOutline: string
  optionResume: string
  resumeFileNote: string
  chooseFile: string
  noFileChosen: string
  fileSelected: string
  experiencePlaceholder: string
  linkedinLabel: string
  linkedinPlaceholder: string
  questions: Question[]
}

export const joinUsFormCopy: {
  en: null
  fr: JoinUsFormFr
} = {
  en: null,
  fr: {
    title: 'Formulaire d’inscription — membre général Y4E',
    cancel: 'Annuler',
    submit: 'Envoyer',
    submitting: 'Envoi…',
    errorMessage: 'Une erreur est survenue. Veuillez réessayer.',
    schoolStatusLabel: 'Quelle est votre situation scolaire actuelle ?',
    schoolStatusOptions: [
      { value: '', label: 'Choisir une option' },
      { value: 'university-college', label: 'Études universitaires ou collégiales' },
      { value: 'high-school', label: 'École secondaire' },
      { value: 'not-in-school', label: 'Pas aux études en ce moment' },
    ],
    highSchoolNameLabel: 'Quelle école secondaire fréquentez-vous ?',
    highSchoolNamePlaceholder: 'ex. École secondaire Longfields, Lisgar…',
    highSchoolGradeLabel: 'En quelle année êtes-vous ?',
    highSchoolGradeOptions: [
      { value: '', label: 'Choisir une année' },
      { value: 'Grade 9', label: '9e année' },
      { value: 'Grade 10', label: '10e année' },
      { value: 'Grade 11', label: '11e année' },
      { value: 'Grade 12', label: '12e année' },
      { value: 'Other', label: 'Autre' },
    ],
    schoolSituationLabel: 'Parlez-nous un peu de votre situation',
    schoolSituationOtherLabel: 'Précisez',
    schoolSituationOtherPlaceholder:
      'ex. proche aidant, diplômé récent, inscription avec un ami…',
    schoolSituationOptions: [
      { value: '', label: 'Choisir une option' },
      {
        value: 'Community member (no school or group)',
        label: 'Membre de la communauté (sans école ni groupe)',
      },
      { value: 'Working / employed', label: 'En emploi' },
      { value: 'Parent or caregiver', label: 'Parent ou proche aidant' },
      { value: 'Retired', label: 'À la retraite' },
      {
        value: 'Volunteer or community organizer',
        label: 'Bénévole ou organisateur communautaire',
      },
      {
        value: 'Part of another club or organization',
        label: "Membre d'un autre club ou organisme",
      },
      { value: 'Taking time off / gap year', label: 'En pause ou année sabbatique' },
      { value: 'Just finished high school', label: 'Diplômé du secondaire' },
      {
        value: 'Just finished university / college',
        label: "Diplômé de l'université ou du collège",
      },
      { value: 'Other', label: 'Autre' },
    ],
    experienceChoiceLabel: 'Parlez-nous de votre expérience (une option)',
    optionOutline: 'Décrire une expérience pertinente',
    optionResume: 'Joindre un CV',
    resumeFileNote: 'Formats acceptés : PDF et DOC/DOCX.',
    chooseFile: 'Choisir un fichier',
    noFileChosen: 'Aucun fichier choisi',
    fileSelected: 'Fichier :',
    experiencePlaceholder: 'ex. bénévolat, soins, enseignement, événements…',
    linkedinLabel: 'Profil LinkedIn (facultatif)',
    linkedinPlaceholder: 'https://linkedin.com/in/votreprofil',
    questions: [
      {
        id: 'name',
        label: 'Quel est votre nom complet ?',
        type: 'text',
        required: true,
        placeholder: 'Votre nom complet',
      },
      {
        id: 'email',
        label: 'Quelle est votre adresse courriel ?',
        type: 'email',
        required: true,
        placeholder: 'Votre courriel',
      },
      {
        id: 'schoolName',
        label: 'Quelle université ou quel collège fréquentez-vous ?',
        type: 'text',
        required: true,
        placeholder: "ex. Université d'Ottawa, Université Carleton",
      },
      {
        id: 'program',
        label: "Quel est votre programme ou domaine d'études ?",
        type: 'text',
        required: false,
        placeholder: 'ex. informatique, sciences infirmières',
      },
      {
        id: 'year',
        label: 'En quelle année êtes-vous ?',
        type: 'select',
        required: false,
        options: [
          { value: '', label: 'Choisir une année' },
          { value: '1st Year', label: '1re année' },
          { value: '2nd Year', label: '2e année' },
          { value: '3rd Year', label: '3e année' },
          { value: '4th Year', label: '4e année' },
          { value: '5th Year', label: '5e année' },
          { value: 'Graduate', label: 'Études supérieures' },
        ],
      },
      {
        id: 'howHeard',
        label: 'Comment avez-vous entendu parler de nous ?',
        type: 'select',
        required: false,
        options: [
          { value: '', label: 'Choisir une option' },
          { value: 'Club Fair', label: 'Foire des clubs' },
          { value: 'Social Media', label: 'Réseaux sociaux' },
          { value: 'Friend/Classmate', label: 'Ami ou camarade de classe' },
          { value: 'Website', label: 'Site web' },
          { value: 'Poster/Flyer', label: 'Affiche ou dépliant' },
          { value: 'Event', label: 'Événement' },
          { value: 'Other', label: 'Autre' },
        ],
      },
      {
        id: 'whyJoin',
        label: 'Pourquoi souhaitez-vous rejoindre Youth 4 Elders ?',
        type: 'textarea',
        required: true,
        placeholder: 'Ce qui vous intéresse dans notre mission…',
      },
      {
        id: 'experience',
        label: 'Parlez-nous de votre expérience (facultatif)',
        type: 'textarea',
        required: false,
        placeholder: 'ex. bénévolat, soins, enseignement, événements…',
      },
    ],
  },
}

export type JoinUsTeamFormCopy = {
  title: string
  uOttawaConfirmEyebrow: string
  uOttawaConfirmTitle: string
  uOttawaConfirmBody: string
  uOttawaConfirmAckLabel: string
  uOttawaConfirmLabel: string
  uOttawaConfirmError: string
  programLabel: string
  programPlaceholder: string
  yearLabel: string
  yearRequired: boolean
  teamRoleFirstLabel: string
  teamRoleSecondLabel: string
  teamRoleHint: string
  teamRoleOtherLabel: string
  teamRoleOtherPlaceholder: string
  referralNameLabel: string
  referralNamePlaceholder: string
  whyJoinLabel: string
  whyJoinPlaceholder: string
  selectPlaceholder: string
  teamRoleOptions: Option[]
  teamRoleSecondOptions: Option[]
}

export const joinUsTeamFormCopy: Record<'en' | 'fr', JoinUsTeamFormCopy> = {
  en: {
    title: 'Y4E Team Application Form',
    uOttawaConfirmEyebrow: 'Eligibility declaration',
    uOttawaConfirmTitle: 'University of Ottawa enrolment',
    uOttawaConfirmBody:
      'Team roles are reserved for currently enrolled University of Ottawa students. By checking the box below, you formally confirm your enrolment status for this application.',
    uOttawaConfirmAckLabel: 'Applicant acknowledgement',
    uOttawaConfirmLabel:
      'I confirm that I am a currently enrolled University of Ottawa student.',
    uOttawaConfirmError:
      'Please confirm you are a University of Ottawa student to continue.',
    programLabel: "What's your program or field of study?",
    programPlaceholder: 'e.g., Health Sciences, Biomedical Sciences',
    yearLabel: 'What year are you in?',
    yearRequired: true,
    teamRoleFirstLabel: "First choice — role you're applying for",
    teamRoleSecondLabel: 'Second choice — fallback role',
    teamRoleHint:
      'A few priority roles are open right now. You can also stay open to any role or suggest another.',
    teamRoleOtherLabel: 'Which role are you interested in?',
    teamRoleOtherPlaceholder: 'e.g., VP External Affairs, Junior VP Marketing…',
    referralNameLabel: 'Referral name (optional)',
    referralNamePlaceholder: 'Name of the person who referred you',
    whyJoinLabel: 'Why do you want this role, and what would you bring?',
    whyJoinPlaceholder:
      "Tell us why this role fits you and what you'd like to own...",
    selectPlaceholder: 'Select...',
    teamRoleOptions: [
      { value: '', label: 'Select a role' },
      { value: 'VP Marketing', label: 'VP Marketing' },
      { value: 'VP Bilingual Affairs', label: 'VP Bilingual Affairs' },
      { value: 'Events Director', label: 'Events Director' },
      { value: 'Jr VP Finance', label: 'Jr VP Finance' },
      { value: 'Internal Team Director', label: 'Internal Team Director' },
      { value: 'Senior Outreach Director', label: 'Senior Outreach Director' },
      { value: 'Open to any team role', label: 'Open to any team role' },
      { value: 'Other', label: 'Other' },
    ],
    teamRoleSecondOptions: [
      { value: '', label: 'Select a fallback role' },
      { value: 'VP Marketing', label: 'VP Marketing' },
      { value: 'VP Bilingual Affairs', label: 'VP Bilingual Affairs' },
      { value: 'Events Director', label: 'Events Director' },
      { value: 'Jr VP Finance', label: 'Jr VP Finance' },
      { value: 'Internal Team Director', label: 'Internal Team Director' },
      { value: 'Senior Outreach Director', label: 'Senior Outreach Director' },
      { value: 'Open to any team role', label: 'Open to any team role' },
      { value: 'Other', label: 'Other' },
      { value: 'No second preference', label: 'No second preference' },
    ],
  },
  fr: {
    title: "Formulaire de candidature pour l'équipe Y4E",
    uOttawaConfirmEyebrow: "Déclaration d'admissibilité",
    uOttawaConfirmTitle: "Inscription à l'Université d'Ottawa",
    uOttawaConfirmBody:
      "Les postes dans l'équipe sont réservés aux étudiants actuellement inscrits à l'Université d'Ottawa. En cochant la case ci-dessous, vous confirmez officiellement votre inscription pour cette candidature.",
    uOttawaConfirmAckLabel: 'Confirmation du candidat',
    uOttawaConfirmLabel:
      "Je confirme que je suis actuellement inscrit à l'Université d'Ottawa.",
    uOttawaConfirmError:
      "Veuillez confirmer que vous êtes étudiant à l'Université d'Ottawa pour continuer.",
    programLabel: "Quel est votre programme ou domaine d'études ?",
    programPlaceholder: 'ex. sciences de la santé, sciences biomédicales',
    yearLabel: 'En quelle année êtes-vous ?',
    yearRequired: true,
    teamRoleFirstLabel: 'Premier choix — poste visé',
    teamRoleSecondLabel: 'Deuxième choix — poste de rechange',
    teamRoleHint:
      'Quelques postes prioritaires sont ouverts pour le moment. Vous pouvez aussi rester ouvert à tout poste ou en suggérer un autre.',
    teamRoleOtherLabel: 'Quel poste vous intéresse ?',
    teamRoleOtherPlaceholder: 'ex. VP Affaires externes, VP adjoint Marketing…',
    referralNameLabel: 'Nom de la personne qui vous a recommandé (facultatif)',
    referralNamePlaceholder: 'Nom de la personne',
    whyJoinLabel: 'Pourquoi ce poste, et qu’y apporteriez-vous ?',
    whyJoinPlaceholder:
      'Expliquez pourquoi ce rôle vous convient et ce que vous aimeriez prendre en charge…',
    selectPlaceholder: 'Choisir…',
    teamRoleOptions: [
      { value: '', label: 'Choisir un poste' },
      { value: 'VP Marketing', label: 'VP Marketing' },
      { value: 'VP Bilingual Affairs', label: 'VP Affaires bilingues' },
      { value: 'Events Director', label: 'Direction des événements' },
      { value: 'Jr VP Finance', label: 'VP adjoint Finances' },
      { value: 'Internal Team Director', label: "Direction de l'équipe interne" },
      {
        value: 'Senior Outreach Director',
        label: 'Direction principale du rayonnement',
      },
      { value: 'Open to any team role', label: 'Ouvert à tout poste' },
      { value: 'Other', label: 'Autre' },
    ],
    teamRoleSecondOptions: [
      { value: '', label: 'Choisir un poste de rechange' },
      { value: 'VP Marketing', label: 'VP Marketing' },
      { value: 'VP Bilingual Affairs', label: 'VP Affaires bilingues' },
      { value: 'Events Director', label: 'Direction des événements' },
      { value: 'Jr VP Finance', label: 'VP adjoint Finances' },
      { value: 'Internal Team Director', label: "Direction de l'équipe interne" },
      {
        value: 'Senior Outreach Director',
        label: 'Direction principale du rayonnement',
      },
      { value: 'Open to any team role', label: 'Ouvert à tout poste' },
      { value: 'Other', label: 'Autre' },
      { value: 'No second preference', label: 'Pas de deuxième choix' },
    ],
  },
}

export type JoinUsValidationCopy = {
  fieldRequired: string
  emailAt: string
  emailInvalid: string
  nameTooShort: string
  whyJoinTooShort: string
  programRequired: string
  yearRequired: string
  teamRoleRequired: string
  teamRoleOtherRequired: string
  teamRoleSecondRequired: string
  teamRoleSecondOtherRequired: string
  teamRoleSecondDifferent: string
  schoolStatusRequired: string
  universityRequired: string
  highSchoolRequired: string
  gradeRequired: string
  schoolSituationRequired: string
  schoolSituationOtherRequired: string
  experienceOrResumeRequired: string
  experienceOutlineRequired: string
  resumeRequired: string
  resumeFileType: string
  resumeFileSize: string
}

export const joinUsValidationCopy: Record<'en' | 'fr', JoinUsValidationCopy> = {
  en: {
    fieldRequired: 'This field is required',
    emailAt: 'Email must contain an @ symbol',
    emailInvalid: 'Please enter a valid email address',
    nameTooShort: 'Name must be at least 2 characters',
    whyJoinTooShort: 'Please provide a more detailed answer (at least 10 characters)',
    programRequired: 'Please enter your program',
    yearRequired: 'Please select your year',
    teamRoleRequired: 'Please select your first-choice role',
    teamRoleOtherRequired: 'Please tell us which role you’re interested in',
    teamRoleSecondRequired:
      'Please select a second-choice role (or “No second preference”)',
    teamRoleSecondOtherRequired:
      'Please tell us which fallback role you’re interested in',
    teamRoleSecondDifferent: 'Please choose a different fallback role',
    schoolStatusRequired: 'Please select your current school status',
    universityRequired: 'Please enter your university or college',
    highSchoolRequired: 'Please enter your high school',
    gradeRequired: 'Please select your grade',
    schoolSituationRequired: 'Please select what best describes you',
    schoolSituationOtherRequired: 'Please tell us a bit more',
    experienceOrResumeRequired:
      'Please choose to upload a resume or outline your relevant experience',
    experienceOutlineRequired: 'Please outline your relevant experience',
    resumeRequired: 'Please upload a resume',
    resumeFileType: 'Please upload a PDF or DOC/DOCX file',
    resumeFileSize: 'Resume must be 8 MB or smaller',
  },
  fr: {
    fieldRequired: 'Ce champ est obligatoire',
    emailAt: 'Le courriel doit contenir le symbole @',
    emailInvalid: 'Veuillez entrer une adresse courriel valide',
    nameTooShort: 'Le nom doit comporter au moins 2 caractères',
    whyJoinTooShort:
      'Veuillez fournir une réponse plus détaillée (au moins 10 caractères)',
    programRequired: 'Veuillez indiquer votre programme',
    yearRequired: 'Veuillez sélectionner votre année',
    teamRoleRequired: 'Veuillez choisir votre premier choix de poste',
    teamRoleOtherRequired: 'Veuillez indiquer le poste qui vous intéresse',
    teamRoleSecondRequired:
      'Veuillez choisir un deuxième poste (ou « Pas de deuxième choix »)',
    teamRoleSecondOtherRequired:
      'Veuillez indiquer le poste de rechange qui vous intéresse',
    teamRoleSecondDifferent: 'Veuillez choisir un autre poste de rechange',
    schoolStatusRequired: 'Veuillez sélectionner votre situation scolaire',
    universityRequired: 'Veuillez indiquer votre université ou collège',
    highSchoolRequired: 'Veuillez indiquer votre école secondaire',
    gradeRequired: 'Veuillez sélectionner votre année',
    schoolSituationRequired: 'Veuillez sélectionner ce qui vous décrit le mieux',
    schoolSituationOtherRequired: 'Veuillez en dire un peu plus',
    experienceOrResumeRequired:
      'Veuillez téléverser un CV ou décrire votre expérience pertinente',
    experienceOutlineRequired: 'Veuillez décrire votre expérience pertinente',
    resumeRequired: 'Veuillez téléverser un CV',
    resumeFileType: 'Veuillez téléverser un fichier PDF ou DOC/DOCX',
    resumeFileSize: 'Le CV doit faire 8 Mo ou moins',
  },
}
