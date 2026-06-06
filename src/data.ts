/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Cause, Category, Testimonial, FAQItem } from './types';

export const categories: Category[] = [
  { id: 'medical', name: 'Urgence médicale', iconName: 'Activity' },
  { id: 'education', name: 'Éducation', iconName: 'GraduationCap' },
  { id: 'orphans', name: 'Orphelinats', iconName: 'Home' },
  { id: 'handicap', name: 'Handicap', iconName: 'HeartHandshake' },
  { id: 'housing', name: 'Logement', iconName: 'Building' },
  { id: 'water', name: 'Eau potable', iconName: 'Droplet' },
  { id: 'food', name: 'Alimentation', iconName: 'Utensils' },
  { id: 'women', name: 'Femmes en difficulté', iconName: 'Smile' },
  { id: 'children', name: 'Enfants', iconName: 'Baby' },
  { id: 'disasters', name: 'Catastrophes naturelles', iconName: 'Flame' },
  { id: 'elderly', name: 'Personnes âgées', iconName: 'HeartPulse' },
  { id: 'debt', name: 'Dette urgente', iconName: 'AlertCircle' },
];

export const initialCauses: Cause[] = [
  {
    id: 'cause-1',
    title: 'Une opération cardiaque vitale pour le petit Kenan',
    beneficiary: 'Kenan, 6 ans',
    description: 'Kenan souffre d\'une malformation cardiaque congénitale sévère. Sans cette opération, ses jours sont cruellement comptés.',
    detailedDescription: 'Le petit Kenan est né avec une cardiopathie complexe qui l\'empêche de courir, de jouer et de mener une vie d\'enfant normale. Aujourd\'hui âgé de 6 ans, son état de santé s\'est dégradé rapidement ces derniers mois. Après consultation des experts chirurgicaux, une opération chirurgicale à cœur ouvert à l\'hôpital universitaire est programmée en urgence pour la fin du mois. Les frais d\'hospitalisation, de chirurgie post-opératoire et d\'assistance respiratoire dépassent de loin les capacités financières modestes de sa famille monoparentale. Chaque don est une promesse d\'avenir pour Kenan.',
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=1200',
    collected: 18450,
    target: 25000,
    contributors: 247,
    views: 3120,
    shares: 412,
    category: 'medical',
    date: '6 Juin 2026',
    urgent: true
  },
  {
    id: 'cause-2',
    title: 'Construction d\'un puit durable dans le village de Douala-Est',
    beneficiary: 'Association Horizon Vert',
    description: 'Offrir un accès direct, propre et permanent à l\'eau potable pour plus de 800 habitants et enfants du village.',
    detailedDescription: 'Dans le village reculé de Douala-Est, l\'eau courante est un luxe inexistant. Les femmes et les enfants parcourent quotidiennement plus de 7 kilomètres sous une chaleur écrasante pour puiser de l\'eau dans des marres stagnantes, sources régulières de maladies hydriques graves. Ce projet vise à forer un puit moderne de 45 mètres de profondeur équipé d\'un système de filtration écologique par gravité et de pompes manuelles robustes et faciles à entretenir. L\'accès à l\'eau propre permettra également à l\'école du village de fonctionner correctement et en toute sécurité sanitaire.',
    imageUrl: 'https://images.unsplash.com/photo-1541252260730-0412e8e2108e?auto=format&fit=crop&q=80&w=1200',
    collected: 4100,
    target: 6000,
    contributors: 89,
    views: 1140,
    shares: 98,
    category: 'water',
    date: '3 Juin 2026',
    urgent: false
  },
  {
    id: 'cause-3',
    title: 'Financement des bourses scolaires pour 30 jeunes orphelins de Dakar',
    beneficiary: 'École pour Tous',
    description: 'Acheter le matériel scolaire, les uniformes et financer l\'inscription annuelle de ces enfants prometteurs.',
    detailedDescription: 'L\'éducation est l\'arme la plus puissante pour briser le cycle de la pauvreté. Malheureusement, après la perte de leurs parents, de nombreux enfants de Dakar se retrouvent exclus du système scolaire par manque de moyens financiers de leurs tuteurs d\'accueil. Nous souhaitons prendre en charge l\'intégralité des frais de scolarité, les uniformes requis, les manuels d\'apprentissage scolaires, le soutien scolaire hebdomadaire ainsi que les repas du midi pour l\'année académique 2026-2027. Rejoignez notre mouvement pour redonner un rêve à ces enfants.',
    imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=1200',
    collected: 5900,
    target: 8500,
    contributors: 115,
    views: 1890,
    shares: 145,
    category: 'education',
    date: '1 Juin 2026',
    urgent: false
  },
  {
    id: 'cause-4',
    title: 'Une rampe d\'accès et un fauteuil spécialisé pour Amandine',
    beneficiary: 'Amandine, 14 ans',
    description: 'Atteinte d\'une myopathie sévère, Amandine a besoin d\'aménagements urgents pour sa mobilité quotidienne.',
    detailedDescription: 'Amandine est une jeune fille pétillante de 14 ans adepte de lecture et de dessin. Atteinte d\'une myopathie de Duchenne ayant progressé rapidement, elle a perdu l\'usage de ses jambes et doit désormais utiliser un fauteuil roulant électrique volumineux. Pour son autonomie, la petite maison de sa maman nécessite l\'installation d\'une rampe d\'accès en aluminum sécurisée, l\'agrandissement des portes de la salle de douche et l\'achat d\'un fauteuil verticalisateur électrique adapté à sa taille. Ce réaménagement lui permettra de continuer à vivre dignement chez elle.',
    imageUrl: 'https://images.unsplash.com/photo-1534080391025-a47e055f64ee?auto=format&fit=crop&q=80&w=1200',
    collected: 9200,
    target: 12000,
    contributors: 134,
    views: 2040,
    shares: 180,
    category: 'handicap',
    date: '28 Mai 2026',
    urgent: true
  },
  {
    id: 'cause-5',
    title: 'Aide d\'urgence - Colis alimentaires de base pour 150 familles',
    beneficiary: 'Secours Solidaire',
    description: 'Distribution de paniers de nourriture complets (riz, huile, farine, sucre et lait) aux foyers en extrême précarité.',
    detailedDescription: 'L\'inflation galopante a poussé de nombreuses familles aux revenus absents ou sporadiques dans une insécurité alimentaire alarmante. Ce projet piloté par Secours Solidaire fournira un panier d\'alimentation généreux et équilibré destiné à nourrir une famille de 5 personnes pendant au moins un mois complet. Chaque colis est préparé méticuleusement avec des produits locaux pour soutenir les commerçants du quartier. Votre don de 40€ permet par exemple de nourrir entièrement une famille pour tout le mois.',
    imageUrl: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&q=80&w=1200',
    collected: 3950,
    target: 4000,
    contributors: 110,
    views: 1250,
    shares: 88,
    category: 'food',
    date: '5 Juin 2026',
    urgent: true
  },
  {
    id: 'cause-6',
    title: 'Aménagement d\'un dortoir chaleureux pour l\'orphelinat de l\'Espoir',
    beneficiary: 'Orphelinat de l\'Espoir',
    description: 'Remplacement des matelas usagers, achat de lits superposés en chêne et système d\'isolation thermique.',
    detailedDescription: 'L\'orphelinat de l\'Espoir héberge actuellement 42 enfants âgés de 2 à 15 ans. Le dortoir actuel est vétuste, très humide durant les saisons hivernales et manque de literie décente. Les structures en fer sont grinçantes et les matelas sont troumés. Grâce à vos dons, nous prévoyons de repeindre entièrement les espaces avec des peintures saines sans COV, d\'acheter 21 lits superposés en bois massif, d\'acheter des matelas orthopédiques anti-acariens de qualité et d\'installer un poêle à granulés pour chauffer décemment les chambres pendant l\'hiver.',
    imageUrl: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=1200',
    collected: 7300,
    target: 15000,
    contributors: 112,
    views: 2210,
    shares: 115,
    category: 'orphans',
    date: '25 Mai 2026',
    urgent: false
  },
  {
    id: 'cause-7',
    title: 'Reconstruction du toit d\'Yvonne suite aux inondations subites',
    beneficiary: 'Yvonne, 78 ans',
    description: 'La toiture de cette grand-mère isolée s\'est effondrée sous le poids des grêlons des tempêtes de mai.',
    detailedDescription: 'À 78 ans, Yvonne vit seule avec sa maigre retraite agricole dans sa petite maison familiale. Suite aux dernières tempêtes d\'une violence historique survenues en mai 2026, l\'immense toit de ses combles a subi des infiltrations majeures, provoquant l\'effondrement partiel du plafond de sa pièce de vie principale. Yvonne se retrouve à dormir dans sa petite cuisine avec des seaux d\'eau installés partout. L\'assurance refuse de couvrir l\'intégralité des travaux sous prétexte de vétusté préalable. Les artisans chiffrent les travaux de charpente et de tuiles urgents à 7 500€ pour la mettre hors d\'eau.',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200',
    collected: 5200,
    target: 7500,
    contributors: 94,
    views: 1475,
    shares: 162,
    category: 'housing',
    date: '4 Juin 2026',
    urgent: true
  },
  {
    id: 'cause-8',
    title: 'Fonds d\'insertion socio-professionnelle pour mères isolées',
    beneficiary: 'Collectif Femmes Fortes',
    description: 'Ateliers de couture, de bureautique et garde d\'enfants gratuite pour aider 25 mères célibataires.',
    detailedDescription: 'Le collectif "Femmes Fortes" soutient les mères seules en situation de grande vulnéribilité financière et psychologique. L\'absence de solution de garde d\'enfants à bas coût est le premier frein à un retour stable vers l\'emploi. Ce fonds permettra de financer une mini-crèche solidaire locale animée par deux éducatrices qualifiées, tout en offrant aux mères 150 heures de formations qualifiantes (bureautique, secrétariat, couture créative) et un accompagnement personnalisé vers l\'indépendance financière durable.',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1200',
    collected: 3100,
    target: 10000,
    contributors: 58,
    views: 950,
    shares: 64,
    category: 'women',
    date: '20 Mai 2026',
    urgent: false
  },
  {
    id: 'cause-9',
    title: 'Dette de soins vétérinaires et réhabilitation pour le refuge d\'Animaux',
    beneficiary: 'Refuge de la Plaine',
    description: 'Sauver le refuge de la faillite suite aux interventions chirurgicales lourdes de 18 animaux abandonnés.',
    detailedDescription: 'Le Refuge de la Plaine accueille les animaux de compagnie maltraités ou abandonnés. Ces trois derniers mois, le refuge a fait face à un afflux sans précédent de chiens et chats malades ou gravement blessés, nécessitant des amputations, bilans sanguins, opérations orthopédiques et traitements quotidiens à vie. Les vétérinaires partenaires ont retardé les factures, mais la dette s\'élève aujourd\'hui à 4 500€, sous peine de voir le refuge contraint de suspendre ses sauvetages. Aidez-nous à continuer d\'offrir un sanctuaire de paix.',
    imageUrl: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=1200',
    collected: 3800,
    target: 4500,
    contributors: 114,
    views: 1390,
    shares: 105,
    category: 'debt',
    date: '2 Juin 2026',
    urgent: true
  },
  {
    id: 'cause-10',
    title: 'Aide d\'urgence aux sinistrés du séisme côtier',
    beneficiary: 'Croix Verte d\'Entraide',
    description: 'Achat de tentes de survie pliables, de lits de camp, de kits d\'hygiène et d\'urgence pour les rescapés.',
    detailedDescription: 'Une importante faille sismique a provoqué l\'effondrement de dizaines de maisons de pêcheurs le long du littoral. Des centaines de personnes dorment à la belle étoile sur les places publiques dans le dénuement le plus total. La Croix Verte coordonne le ravitaillement d\'urgence. Nous collectons des fonds pour acheter 80 tentes familiales imperméables à montage ultra-rapide, 200 kits hygiéniques (brosses à dents, savons, produits d\'hygiène intime) et des lampes solaires rechargeables pour assurer un éclairage minimum la nuit.',
    imageUrl: 'https://images.unsplash.com/photo-1461532247728-096e4138d814?auto=format&fit=crop&q=80&w=1200',
    collected: 11800,
    target: 15000,
    contributors: 290,
    views: 4500,
    shares: 580,
    category: 'disasters',
    date: '5 Juin 2026',
    urgent: true
  }
];

export const initialImpactStats = {
  personnesAidees: 1245,
  collectesFinancees: 38,
  montantTotalDistribue: 247500,
  donateursUniques: 8214
};

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Karine M.',
    role: 'bénéficiaire',
    text: 'Grâce à la communauté de Collecte Solidaire, mon fils Lucas a pu recevoir sa prothèse auditive de pointe. Il a enfin pu entendre ma voix pour la première fois. Il n\'y a pas de mots pour exprimer ma gratitude éternelle.',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    location: 'Bordeaux, France'
  },
  {
    id: 'test-2',
    name: 'Stéphane R.',
    role: 'donateur',
    text: 'Ce que j\'apprécie par-dessus tout sur cette plateforme, c\'est la clarté. Je sais exactement à qui s\'adresse mon don, l\'histoire derrière la cause, et je peux suivre l\'avancement concret des travaux. C\'est l\'action solidaire simplifiée.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    location: 'Lyon, France'
  },
  {
    id: 'test-3',
    name: 'Mamadou Diallo',
    role: 'bénéficiaire',
    text: 'L\'accès direct à l\'eau potable dans notre village a libéré nos filles de la Corvée d\'eau pénible. Le taux de scolarisation a bondi de 40%, et les maladies de ventre ont disparu. C\'est toute une communauté qui revit !',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    location: 'Sénégal'
  },
  {
    id: 'test-4',
    name: 'Estelle V.',
    role: 'donateur',
    text: 'Dès que je peux aider un projet médical ou un étudiant, je le fais. L\'interface de don est fluide, ultra sécurisée et sans frais cachés. C\'est un plaisir d\'apporter ma modeste pierre à l\'édifice.',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    location: 'Nantes, France'
  }
];

export const faqItems: FAQItem[] = [
  {
    question: 'Où va exactement l\'argent de mes dons ?',
    answer: '100% de l\'argent récolté lors d\'une campagne est directement transféré à la personne bénéficiaire ou à son association de soutien attitrée après vérification des factures ou justificatifs. Collecte Solidaire ne prélève absolument aucun frais sur les dons.'
  },
  {
    question: 'Comment les cagnottes sont-elles vérifiées ?',
    answer: 'Chaque demande de création fait l\'objet d\'un processus d\'audit strict par notre équipe éthique : justificatifs d\'identité officiels, certificats médicaux d\'établissements agréés, devis signés d\'artisans certifiés et appels téléphoniques de contrôle. Cela garantit un écosystème sain et sécurisé.'
  },
  {
    question: 'Mes paiements sur la plateforme sont-ils sécurisés ?',
    answer: 'Oui, de manière absolue. Tous les règlements par carte bancaire, virement européen ou passerelles Wise/Skill sont traités par des protocoles cryptographiques SSL renforcés de bout en bout conformes aux normes réglementaires PCI-DSS de niveau supérieur.'
  },
  {
    question: 'Puis-je modifier ou annuler l\'un de mes dons ?',
    answer: 'Puisque les fonds sont bloqués au profit du bénéficiaire de manière instantanée pour répondre aux urgences, l\'annulation n\'est pas automatique en ligne. Toutefois, si vous avez commis une erreur manifeste de saisie, contactez sans attendre notre support solidaire pour un remboursement par virement.'
  },
  {
    question: 'Comment puis-je créer ma propre collecte de fonds ?',
    answer: 'Il vous suffit de cliquer sur le menu latéral, puis sur "Soumettre un projet". Complétez l\'histoire du bénéficiaire, importez une belle photo valorisante et joignez vos pièces justificatives. Notre équipe valide généralement la campagne sous 24 à 48 heures.'
  }
];
