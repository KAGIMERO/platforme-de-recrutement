/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Core Roles
export type UserRole = 'CANDIDAT' | 'RECRUTEUR' | 'ADMIN';

// Job Offer Status
export type OfferStatus = 'brouillon' | 'publiée' | 'pourvu' | 'archivée';

// Contract Types
export type ContractType = 'CDI' | 'CDD' | 'Freelance' | 'Alternance' | 'Stage';

// Work Modes
export type WorkMode = 'Sur site' | 'Hybride' | 'Télétravail';

// Pipeline steps
export type PipelineStep =
  | 'Nouveau'
  | 'Pré-qualifié'
  | 'Entretien RH'
  | 'Entretien technique'
  | 'Offre envoyée'
  | 'Accepté'
  | 'Refusé';

// Job Offer Interface
export interface JobOffer {
  id: string;
  title: string;
  department: string;
  location: string;
  contractType: ContractType;
  workMode: WorkMode;
  salaryMin: number;
  salaryMax: number;
  description: string;
  requirements: string[];
  responsibilities: string[];
  questions: string[]; // Custom screening questions
  status: OfferStatus;
  createdAt: string;
  viewsCount: number;
  clicksCount: number;
}

// Application Interface
export interface CandidateApplication {
  id: string;
  offerId: string;
  offerTitle: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  resumeUrl: string; // Mock PDF link or name
  resumeName: string;
  coverLetter: string;
  answers: { question: string; answer: string }[];
  status: PipelineStep;
  createdAt: string;
  score: number; // 1 to 5 stars
  notes: ProjectNote[];
  interviews: Interview[];
  skills: string[];
  consentGiven: boolean;
  consentDate: string;
}

// Internal Note
export interface ProjectNote {
  id: string;
  author: string;
  content: string;
  createdAt: string;
}

// Interview Info
export interface Interview {
  id: string;
  type: 'RH' | 'Technique' | 'Final';
  date: string;
  time: string;
  status: 'Planifié' | 'Passé' | 'Annulé';
  feedback?: string;
}

// Preset Email Templates
export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
}

// Initial Job Offers Mock Data
export const INITIAL_OFFERS: JobOffer[] = [
  {
    id: 'off-1',
    title: 'Développeur Senior Fullstack React & Node.js',
    department: 'Engineering',
    location: 'Paris, France',
    contractType: 'CDI',
    workMode: 'Hybride',
    salaryMin: 55000,
    salaryMax: 70000,
    description: "Nous recherchons un(e) Développeur(se) Senior Fullstack pour propulser l'architecture de notre SaaS RH. Vous rejoindrez une équipe de 12 ingénieurs passionnés par le code propre, l'accessibilité web et l'expérience utilisateur, dans un cadre de livraison continue et de forte autonomie.",
    requirements: [
      'Au moins 5 ans d’expérience sur React et Node.js (TypeScript)',
      'Forte compréhension de Tailwind CSS, bundlers (Vite/ESBuild) et architectures de bases de données relationnelles SQL',
      'Sensibilité aux performances front-end (HMR, SSR, CWV)',
      'Expérience confirmée dans la rédaction de tests unitaires et d\'intégration (Jest/Playwright)'
    ],
    responsibilities: [
      'Concevoir et développer de nouvelles fonctionnalités sur le portail de recrutement et les flux ATS',
      'Assurer la robustesse des API REST, l’optimisation des requêtes de base de données et la sécurisation des tokens JWT',
      'Mentorat technique de 2 développeurs juniors',
      'Garantir le respect des standards de sécurité et d\'accessibilité (WCAG)'
    ],
    questions: [
      'Quelle a été votre plus grande contribution technique sur un projet React complexe ?',
      'Expliquez brièvement comment vous concevez l’accès sécurisé à des fichiers privés dans un bucket cloud.'
    ],
    status: 'publiée',
    createdAt: '2026-05-15',
    viewsCount: 420,
    clicksCount: 148
  },
  {
    id: 'off-2',
    title: 'Lead Architecte Cloud & DevOps',
    department: 'Infrastructure',
    location: 'Lyon, France',
    contractType: 'CDI',
    workMode: 'Télétravail',
    salaryMin: 75000,
    salaryMax: 90000,
    description: "En tant que Lead Cloud & DevOps, vous serez le garant de la scalabilité, de la disponibilité et de la sécurité de notre infrastructure Kubernetes. Vous déploierez de nouvelles architectures multi-régions et optimiserez nos pipelines CI/CD.",
    requirements: [
      'Expérience avancée sur AWS ou Google Cloud Platform (GCP)',
      'Maîtrise de l\'Infrastructure as Code (Terraform) et de l\'orchestration Kubernetes (Helm)',
      'Expertise sur la sécurisation des endpoints, certificats SSL, pare-feux applicatifs et politiques IAM',
      'Excellente maîtrise du scripting (Bash, Python, Go)'
    ],
    responsibilities: [
      'Migrer notre plateforme principale vers une structure Cloud Run / Cloud SQL hautement résiliente',
      'Mettre en place des serveurs de cache Redis et des files d\'attente type BullMQ pour décharger les traitements lourds',
      'Assurer la surveillance système avec Prometheus, Grafana et OpenTelemetry',
      'Gérer et optimiser le budget cloud de nos plateformes'
    ],
    questions: [
      'Comment gérez-vous le "Zero Downtime Deployment" lors d\'une mise à jour de schéma sur une base de données PostgreSQL de production ?',
      'Quelle est votre approche de la conformité RGPD concernant l\'anonymisation des logs d\'infrastructure ?'
    ],
    status: 'publiée',
    createdAt: '2026-05-20',
    viewsCount: 290,
    clicksCount: 95
  },
  {
    id: 'off-3',
    title: 'Product Owner - Core Platform',
    department: 'Produit',
    location: 'Nantes, France',
    contractType: 'CDD',
    workMode: 'Hybride',
    salaryMin: 48000,
    salaryMax: 58000,
    description: "Nous recherchons un(e) Product Owner rigoureux pour piloter la roadmap de notre plateforme centrale. Vous serez l'interface clé entre les clients internes (RH/Finance), la conformité légale (RGPD) et les équipes d'ingénierie.",
    requirements: [
      '3 ans minimum d\'expérience en tant que Product Owner de SaaS B2B',
      'Excellentes qualités de communication écrite et orale en français et anglais',
      'Capacité à documenter des spécifications complexes sous forme de User Stories prêtes pour l\'ingénierie',
      'Bonne connaissance des mécaniques RGPD (droit à l\'oubli, export des données)'
    ],
    responsibilities: [
      'Animer les ateliers de cadrage fonctionnel de la V2 du moteur de recherche ATS',
      'Prioriser le backlog Produit selon la valeur métier et les réglementations en vigueur',
      'Réaliser les sessions de recette fonctionnelle pour s’assurer de la conformité des livrables',
      'Organiser et animer les rituels agiles (Sprints plan, Démo, Rétrospective)'
    ],
    questions: [
      'Comment parvenez-vous à arbitrer entre une demande urgente d\'un gros client et une mise aux normes réglementaire majeure ?',
      'Selon vous, quelle métrique définit le mieux le succès d\'un flux de candidature candidat ?'
    ],
    status: 'publiée',
    createdAt: '2026-06-01',
    viewsCount: 180,
    clicksCount: 64
  },
  {
    id: 'off-4',
    title: 'Consultant Sécurité / DPO (Data Protection Officer)',
    department: 'Légal & Compliance',
    location: 'Paris, France',
    contractType: 'Freelance',
    workMode: 'Sur site',
    salaryMin: 60000,
    salaryMax: 85000,
    description: "Dans le cadre de l'expansion européenne de notre solution SaaS, nous recrutons un DPO / Consultant en Sécurité pour mener des audits de conformité approfondis, rédiger des analyses d'impact (AIPD) et former nos équipes.",
    requirements: [
      'Certification DPO ou diplôme juridique spécialisé en droit des nouvelles technologies',
      'Solides connaissances des standards de sécurité des bases de données relationnelles SQL et du chiffrement',
      'Capacité à vulgariser les directives RGPD face à des ingénieurs réseau ou DevOps',
      'Excellente rigueur méthodologique'
    ],
    responsibilities: [
      'Valider les mécaniques de consentement et d\'exportation de notre plateforme ATS',
      'Contrôler les durées de conservation paramétrables et automatiser la purge des données inactives',
      'Intervenir en tant qu\'auditeur principal auprès de nos sous-traitants d\'hébergement Cloud',
      'Gérer les réponses aux formulaires d\'audit sécurité de nos clients grands comptes'
    ],
    questions: [
      'Quelle est la différence fondamentale entre anonymisation et pseudonymisation selon le RGPD ?',
      'Quels contrôles techniques de sécurité jugez-vous indispensables pour un traitement contenant des données sensibles comme un CV ?'
    ],
    status: 'brouillon',
    createdAt: '2026-06-05',
    viewsCount: 0,
    clicksCount: 0
  }
];

// Initial Applications Mock Data
export const INITIAL_APPLICATIONS: CandidateApplication[] = [
  {
    id: 'app-1',
    offerId: 'off-1',
    offerTitle: 'Développeur Senior Fullstack React & Node.js',
    firstName: 'Thomas',
    lastName: 'Dubois',
    email: 'thomas.dubois@gmail.com',
    phone: '06 12 34 56 78',
    resumeUrl: '#',
    resumeName: 'Thomas_Dubois_CV_LeadDev.pdf',
    coverLetter: "Passionné par l'écosystème React et Node.js depuis ses débuts, c'est avec un grand enthousiasme que je postule pour cette offre Senior. J'ai configuré de nombreux pipelines de production et l'optimisation des performances web me tient particulièrement à cœur.",
    answers: [
      { question: 'Quelle a été votre plus grande contribution technique sur un projet React complexe ?', answer: 'La refonte d\'un éditeur de documents collaboratifs en temps réel avec optimisation du rendu récursif, diminuant le TTI de 45%.' },
      { question: 'Expliquez brièvement comment vous concevez l’accès sécurisé à des fichiers privés dans un bucket cloud.', answer: 'Génération d\'URL pré-signées de courte durée (ex: 5 min) côté backend JWT, afin de ne jamais exposer publiquement le stockage Cloud.' }
    ],
    status: 'Nouveau',
    createdAt: '2026-06-02',
    score: 4,
    skills: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Vite', 'Docker'],
    consentGiven: true,
    consentDate: '2026-06-02',
    notes: [
      { id: 'n-1', author: 'Sophie RH', content: 'Profil technique très intéressant. Le CV montre une belle évolution. À contacter rapidement !', createdAt: '2026-06-03T10:15:00Z' }
    ],
    interviews: []
  },
  {
    id: 'app-2',
    offerId: 'off-1',
    offerTitle: 'Développeur Senior Fullstack React & Node.js',
    firstName: 'Julie',
    lastName: 'Martin',
    email: 'julie.martin.dev@outlook.fr',
    phone: '07 89 45 12 30',
    resumeUrl: '#',
    resumeName: 'Martin_Julie_Fullstack_Engineer.pdf',
    coverLetter: "Ayant travaillé 4 ans au sein d'une licorne FinTech, j'ai l'habitude de concevoir des parcours utilisateurs sans friction et de collaborer étroitement avec les équipes sécurité sur la gestion des permissions.",
    answers: [
      { question: 'Quelle a été votre plus grande contribution technique sur un projet React complexe ?', answer: 'Mise en place d\'un micro-frontend pour dissocier le tunnel de paiement de l\'application principale.' },
      { question: 'Expliquez brièvement comment vous concevez l’accès sécurisé à des fichiers privés dans un bucket cloud.', answer: 'Mise en place de politiques de bucket IAM strictes interdisant l\'accès public direct, relayé par une passerelle applicative contrôlée.' }
    ],
    status: 'Pré-qualifié',
    createdAt: '2026-06-03',
    score: 5,
    skills: ['React', 'TypeScript', 'Tailwind', 'Next.js', 'Node.js', 'Jest'],
    consentGiven: true,
    consentDate: '2026-06-03',
    notes: [
      { id: 'n-2', author: 'Pierre CTO', content: 'Excellente expérience de l\'architecture modulaire. Son profil FinTech apporte une vraie valeur de rigueur.', createdAt: '2026-06-04T14:30:00Z' }
    ],
    interviews: [
      { id: 'i-1', type: 'RH', date: '2026-06-12', time: '10:00', status: 'Planifié' }
    ]
  },
  {
    id: 'app-3',
    offerId: 'off-2',
    offerTitle: 'Lead Architecte Cloud & DevOps',
    firstName: 'Nicolas',
    lastName: 'Gomez',
    email: 'nicolas.gomez.infra@gmail.com',
    phone: '06 99 88 77 66',
    resumeUrl: '#',
    resumeName: 'Nicolas_Gomez_DevOps_Architect.docx',
    coverLetter: "Terraform est mon outil quotidien pour automatiser des parcs de centaines de serveurs. Je souhaite intégrer vos équipes pour sécuriser nos flux et minimiser les temps de latence inter-régions.",
    answers: [
      { question: 'Comment gérez-vous le "Zero Downtime Deployment" lors d\'une mise à jour de schéma sur une base de données PostgreSQL de production ?', answer: 'Pratiques de migrations additives rétrocompatibles (expand-and-contract pattern) de façon à ce que le code actif et les anciennes versions puissent s\'exécuter simultanément.' },
      { question: 'Quelle est votre approche de la conformité RGPD concernant l\'anonymisation des logs d\'infrastructure ?', answer: 'Filtrage dynamique local de toute adresse IP ou email via fluentd avant transferts vers Splunk/Elastic.' }
    ],
    status: 'Entretien technique',
    createdAt: '2026-05-25',
    score: 5,
    skills: ['Kubernetes', 'Terraform', 'AWS', 'GCP', 'Docker', 'Python', 'Redis'],
    consentGiven: true,
    consentDate: '2026-05-25',
    notes: [
      { id: 'n-3', author: 'Pierre CTO', content: 'Solides fondations d’automatisation. Le test technique s\'est très bien passé. Entretien final à prévoir.', createdAt: '2026-05-28T09:00:00Z' }
    ],
    interviews: [
      { id: 'i-2', type: 'RH', date: '2026-05-27', time: '14:30', status: 'Passé', feedback: 'Très bon relationnel, comprend les enjeux de livraison continue.' },
      { id: 'i-3', type: 'Technique', date: '2026-06-10', time: '11:00', status: 'Planifié' }
    ]
  },
  {
    id: 'app-4',
    offerId: 'off-3',
    offerTitle: 'Product Owner - Core Platform',
    firstName: 'Amélie',
    lastName: 'Rousseau',
    email: 'amelie.rousseau@outlook.com',
    phone: '06 00 11 22 33',
    resumeUrl: '#',
    resumeName: 'CV_Amelie_Rousseau_ProductOwner.pdf',
    coverLetter: "Je pilote la priorisation de backlogs avec l'obsession de maximiser l'impact utilisateur et le ROI. Intégrer votre équipe pour façonner l'ATS européen de demain est pour moi un défi captivant.",
    answers: [
      { question: 'Comment parvenez-vous à arbitrer entre une demande urgente d\'un gros client et une mise aux normes réglementaire majeure ?', answer: 'J\'utilise le framework WSJF (Weighted Shortest Job First) et l\'évaluation d\'amendes/risques de réputation avec la conformité juridique pour justifier la priorisation.' },
      { question: 'Selon vous, quelle métrique définit le mieux le succès d\'un flux de candidature candidat ?', answer: 'Le taux d\'abandon par étape, qui permet de repérer immédiatement la question ou l\'étape de trop.' }
    ],
    status: 'Offre envoyée',
    createdAt: '2026-06-02',
    score: 4,
    skills: ['Agile', 'Jira', 'Figma', 'Product Strategy', 'Analytics'],
    consentGiven: true,
    consentDate: '2026-06-02',
    notes: [
      { id: 'n-4', author: 'Sophie RH', content: 'A validé toutes les étapes. Proposition d\'embauche transmise ce jour.', createdAt: '2026-06-05T16:00:00Z' }
    ],
    interviews: [
      { id: 'i-4', type: 'RH', date: '2026-06-03', time: '15:00', status: 'Passé', feedback: 'Fit excellent.' },
      { id: 'i-5', type: 'Final', date: '2026-06-04', time: '10:00', status: 'Passé', feedback: 'Excellente vision produit.' }
    ]
  }
];

// Preset Email Templates
export const DEFAULT_EMAIL_TEMPLATES: EmailTemplate[] = [
  {
    id: 'emp-1',
    name: 'Accusé de réception de candidature',
    subject: '[TalentFlow] Confirmation de votre candidature pour le poste de {{OFFRE_TITRE}}',
    body: `Bonjour {{PRENOM}},\n\nNous vous remercions pour l'intérêt que vous portez à TalentFlow ainsi que pour le dépôt de votre candidature pour le poste de {{OFFRE_TITRE}}.\n\nNos équipes de recrutement vont étudier attentivement votre profil. Si votre profil correspond à nos critères de recherche, nous reprendrons contact avec vous sous un délai de 10 jours.\n\nCordialement,\n\nL'équipe de Recrutement`
  },
  {
    id: 'emp-2',
    name: 'Invitation à un entretien RH',
    subject: '[TalentFlow] Proposition d’entretien de recrutement pour le poste de {{OFFRE_TITRE}}',
    body: `Bonjour {{PRENOM}},\n\nVotre candidature pour le poste de {{OFFRE_TITRE}} a retenu toute notre attention.\n\nDans le cadre de notre processus de sélection, nous aimerions vous proposer un premier entretien RH afin d'échanger sur votre parcours et votre intérêt pour le poste.\n\nNous vous invitons à choisir un créneau horaire dans notre agenda en vous connectant à votre espace candidat TalentFlow.\n\nNous attendons vos disponibilités avec impatience.\n\nBien cordialement,\n\nL'équipe de Recrutement`
  },
  {
    id: 'emp-3',
    name: 'Refus de candidature (Post-étude)',
    subject: '[TalentFlow] Suite à votre candidature pour le poste de {{OFFRE_TITRE}}',
    body: `Bonjour {{PRENOM}},\n\nNous tenons à vous remercier pour votre candidature à l'offre de {{OFFRE_TITRE}} ainsi que pour le temps que vous y avez consacré.\n\nAprès un examen attentif de votre dossier, nous regrettons de devoir vous informer que nous n'avons pas retenu votre candidature pour cette offre. Notre choix s'est porté sur des candidats dont les compétences techniques s'approchent plus précisément du cahier des charges.\n\nNous conservons votre profil dans notre CVthèque (sauf opposition de votre part sous réserve du RGPD) pour de futures opportunités cohérentes.\n\nNous vous souhaitons pleine réussite dans vos recherches futures.\n\nSincèrement,\n\nL'équipe de Recrutement`
  }
];
