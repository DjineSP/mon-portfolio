/**
 * TOUT le contenu du site est ici. Règle : n'écrire que du vrai.
 * Les projets viennent des dépôts GitHub de DjineSP et des dépôts d'équipe où il contribue.
 */

type Visibilite = "Public" | "Privé";

export interface ProjetPhare {
  nom: string;
  periode: string;
  visibilite: Visibilite;
  /** Version courte, pour l'accueil. */
  accroche: string;
  /** À quoi ça sert, et pour qui. */
  resume: string;
  /** Contribution personnelle. */
  role: string;
  stack: string[];
  image?: { src: string; alt: string; width: number; height: number };
  liens?: { label: string; url: string }[];
}

export interface Projet {
  nom: string;
  annee: string;
  visibilite: Visibilite;
  resume: string;
  stack: string;
  url?: string;
}

export const githubUser = "DjineSP";
export const githubUrl = `https://github.com/${githubUser}`;

export const navigation = [
  { href: "/projets", label: "Projets" },
  { href: "/approche", label: "Approche" },
  { href: "/histoire", label: "Histoire" },
  { href: "/contact", label: "Contact" },
];

export const site = {
  prenoms: ["Sinto", "Pafing"],
  nom: "Djine",
  /** Nom affiché en grand en haut de page. */
  nomAffiche: "Sinto Pafing D.",
  phrase: "Je conçois des logiciels qu’on comprend du premier coup d’œil.",
  intro:
    "Un bon outil se fait oublier : on l’ouvre, on comprend, on avance. C’est ce que je cherche à chaque projet, de la première esquisse à la dernière ligne\u00a0de\u00a0code.",
};

export const projetsPhares: ProjetPhare[] = [
  {
    nom: "Gestion académique",
    periode: "Depuis octobre 2026",
    visibilite: "Privé",
    accroche: "Le système d’une université, des inscriptions aux diplômes.",
    resume:
      "Le système de gestion académique d’une université : inscriptions, notes, délibérations, procès-verbaux, relevés et diplômes. La version 2 est une réécriture complète, module par module.",
    role: "J’écris la quasi-totalité du code, de l’API Laravel à l’interface React, avec des tests automatisés des deux côtés.",
    stack: ["Laravel", "React", "TypeScript", "PostgreSQL"],
  },
  {
    nom: "SharePay",
    periode: "2026",
    visibilite: "Public",
    accroche: "Une plateforme de paiement pour marchands.",
    resume:
      "Une plateforme de paiement pour marchands : mobile money, cartes et cagnottes, liens de paiement à partager, clés API et retraits.",
    role: "J’ai conçu et développé les deux moitiés du produit : l’interface web et le serveur qui dialogue avec les opérateurs de paiement.",
    stack: ["Next.js", "Spring Boot", "PostgreSQL"],
    image: {
      src: "/images/sharepay.webp",
      alt: "Page d’accueil de SharePay : « Encaissez partout, par tous les moyens »",
      width: 1428,
      height: 660,
    },
    liens: [
      { label: "Voir le site", url: "https://share-p.com" },
      { label: "Code de l’interface", url: "https://github.com/Soutenance-ICT4D/sharepay" },
      { label: "Code du serveur", url: "https://github.com/Soutenance-ICT4D/aggregator" },
    ],
  },
  {
    nom: "Espace assuré",
    periode: "2026",
    visibilite: "Privé",
    accroche: "L’application mobile d’un organisme de protection sociale.",
    resume:
      "L’application mobile d’un organisme de protection sociale. Les assurés y suivent leurs renouvellements, leurs revenus et leurs preuves de vie, et trouvent leur agence.",
    role: "Je suis le développeur principal de l’application.",
    stack: ["Flutter", "Riverpod"],
  },
  {
    nom: "Activation SIM",
    periode: "2026",
    visibilite: "Privé",
    accroche: "L’activation des cartes SIM d’un opérateur, directement en point de vente.",
    resume:
      "L’outil mobile des équipes et points de vente d’un opérateur télécom pour activer, réactiver et mettre à jour les cartes SIM.",
    role: "J’ai développé l’application mobile, seul.",
    stack: ["Flutter"],
  },
];

export const autresProjets: Projet[] = [
  {
    nom: "DataShift",
    annee: "2026",
    visibilite: "Privé",
    resume: "Migration de bases MySQL vers PostgreSQL, avec suivi des rejets.",
    stack: "Python",
  },
  {
    nom: "Migration Hub",
    annee: "2026",
    visibilite: "Privé",
    resume: "Pipeline de migration reproductible et auditable entre plusieurs bases.",
    stack: "FastAPI, Next.js",
  },
  {
    nom: "Data Migrator",
    annee: "2026",
    visibilite: "Privé",
    resume: "Assistant de synchronisation entre MySQL et PostgreSQL, en cours.",
    stack: "TypeScript",
  },
  {
    nom: "Vérification de relevés",
    annee: "2026",
    visibilite: "Privé",
    resume: "Authentification des relevés de notes par QR code.",
    stack: "Laravel",
  },
  {
    nom: "Démarches sociales",
    annee: "2026",
    visibilite: "Privé",
    resume: "Application grand public : agences, simulateurs, démarches.",
    stack: "Flutter",
  },
  {
    nom: "Fret et colis",
    annee: "2026",
    visibilite: "Privé",
    resume: "Application mobile de gestion de fret et de colis.",
    stack: "Flutter",
  },
  {
    nom: "Portefeuille mobile",
    annee: "2026",
    visibilite: "Privé",
    resume: "Solde, opérations et crédit électronique, au stade des écrans.",
    stack: "Flutter",
  },
  {
    nom: "Ekofind",
    annee: "2026",
    visibilite: "Privé",
    resume: "Prototype d’application de capture audio et vidéo.",
    stack: "Flutter",
  },
  {
    nom: "Infrastructure de paiement",
    annee: "2026",
    visibilite: "Privé",
    resume: "Encaissement mobile money pour marchands. Contribution ponctuelle.",
    stack: "TypeScript",
  },
  {
    nom: "Révisions",
    annee: "2026",
    visibilite: "Privé",
    resume: "Mon site de cours et de révisions, avec formules et code.",
    stack: "Next.js",
  },
  {
    nom: "Maths Library",
    annee: "2026",
    visibilite: "Privé",
    resume: "Bibliothèque de mathématiques, premiers jalons.",
    stack: "Next.js, Fastify",
  },
  {
    nom: "Banking",
    annee: "2026",
    visibilite: "Public",
    resume: "Banque simulée : comptes, frais et virements entre banques.",
    stack: "Java",
    url: "https://github.com/DjineSP/banking",
  },
  {
    nom: "Banking API",
    annee: "2026",
    visibilite: "Public",
    resume: "API bancaire avec authentification par jeton.",
    stack: "Java",
    url: "https://github.com/DjineSP/banking-api",
  },
  {
    nom: "Banking Frontend",
    annee: "2026",
    visibilite: "Public",
    resume: "Espaces client et administrateur de la banque simulée.",
    stack: "React",
    url: "https://github.com/DjineSP/banking-frontend",
  },
  {
    nom: "Simulateur de péage",
    annee: "2026",
    visibilite: "Public",
    resume: "Files d’attente aux péages de l’axe Yaoundé-Douala, en multithread.",
    stack: "Java, MySQL",
    url: "https://github.com/DjineSP/peage-simulateur-ict308",
  },
  {
    nom: "Principes SOLID",
    annee: "2025",
    visibilite: "Public",
    resume: "Cinq principes de conception, chacun avant et après correction.",
    stack: "Java",
    url: "https://github.com/DjineSP/TP_0_ICT301_Djine_Sinto_Pafing",
  },
  {
    nom: "PayPoint",
    annee: "2025",
    visibilite: "Privé",
    resume: "Portefeuille mobile, ma première application Flutter. Projet arrêté.",
    stack: "Flutter",
  },
  {
    nom: "Import et saisie de notes",
    annee: "2025",
    visibilite: "Public",
    resume: "API d’importation et de saisie de notes d’étudiants.",
    stack: "C#",
    url: "https://github.com/DjineSP/Import_Saisie_Notes",
  },
  {
    nom: "Facturation scolaire",
    annee: "2025",
    visibilite: "Public",
    resume: "Simulation de la facturation d’un collège et lycée.",
    stack: "C",
    url: "https://github.com/DjineSP/Projet_C_Facturation_Scolaire",
  },
  {
    nom: "Morpion",
    annee: "2025",
    visibilite: "Public",
    resume: "Le jeu classique, en application .NET.",
    stack: "C#",
    url: "https://github.com/DjineSP/TicTacToe_C_Sharp_dotnet",
  },
];

/** Des décisions prises sur de vrais projets, plutôt que des slogans. */
export const decisions = [
  {
    titre: "Remplacer un système sans l’arrêter",
    projet: "Gestion académique",
    probleme:
      "Une université ne peut pas suspendre ses notes et ses diplômes le temps d’un chantier.",
    choix:
      "L’ancienne version reste en service pendant que la nouvelle est réécrite, un module à la fois.",
  },
  {
    titre: "Ne perdre aucune donnée en silence",
    projet: "DataShift et Migration Hub",
    probleme:
      "Quand des millions de lignes changent de base, une erreur discrète peut passer inaperçue pendant des mois.",
    choix:
      "Mes migrations peuvent être rejouées à l’identique, et chaque ligne refusée est consignée au lieu de disparaître.",
  },
  {
    titre: "Ne pas répéter une action dans le doute",
    projet: "Démarches sociales",
    probleme:
      "Sur un réseau instable, un délai dépassé ne dit pas si le serveur a déjà traité la demande.",
    choix:
      "L’application ne relance que les pannes clairement identifiées. Une démarche n’est jamais renvoyée automatiquement après un délai dépassé.",
  },
  {
    titre: "Prouver que ça marche",
    projet: "Gestion académique",
    probleme: "Une moyenne fausse peut coûter une année à un étudiant.",
    choix:
      "Les règles de calcul et les écrans sont couverts par plus de 200 fichiers de tests, côté serveur et côté interface.",
  },
];

export const outils = [
  { usage: "Web", noms: "React, Next.js, TypeScript, Tailwind CSS" },
  { usage: "Serveur", noms: "Laravel, Spring Boot, FastAPI" },
  { usage: "Mobile", noms: "Flutter" },
  { usage: "Données", noms: "PostgreSQL, MySQL, Python" },
];

/** Devise de son profil GitHub : « Maybe not today, but certainly tomorrow. » */
export const devise = "Peut-être pas aujourd’hui, mais certainement demain.";

export const histoire = [
  "Je suis Djine Sinto Pafing, développeur. J’ai appris le métier à l’université, en commençant par le C, le C# et le Java.",
  "Très vite, les exercices ont laissé place à des outils que des gens utilisent : des paiements pour les marchands, des démarches sociales sur téléphone, la gestion des notes d’une université.",
  "Ce qui m’intéresse, c’est ce passage : prendre une procédure lourde et en faire quelque chose de simple, du premier écran à la base de données.",
];

export const etapes = [
  {
    date: "Janvier 2025",
    texte: "Je publie mes premiers projets : une facturation scolaire en C et un morpion en C#.",
  },
  {
    date: "Mars 2025",
    texte: "Je commence PayPoint, ma première application mobile avec Flutter.",
  },
  {
    date: "Janvier 2026",
    texte: "Je développe une application d’activation de cartes SIM pour un opérateur télécom.",
  },
  {
    date: "Février 2026",
    texte: "Je lance SharePay, une plateforme de paiement complète, interface et serveur.",
  },
  {
    date: "Avril 2026",
    texte: "Je prends en main l’application mobile d’un organisme de protection sociale.",
  },
  {
    date: "Octobre 2026",
    texte: "Je réécris le système de gestion académique d’une université.",
  },
];

/** Adresse affichée sur la page Contact : variable CONTACT_EMAIL (.env.local, puis hébergeur). */
const email = process.env.CONTACT_EMAIL;

export const contacts: { label: string; detail: string; url: string }[] = [
  ...(email ? [{ label: "E-mail", detail: email, url: `mailto:${email}` }] : []),
  { label: "GitHub", detail: githubUser, url: githubUrl },
];

/** Adresse publique : NEXT_PUBLIC_SITE_URL, ou domaine de production fourni par Vercel. */
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelDomain ? `https://${vercelDomain}` : undefined);

export const nomComplet = [...site.prenoms, site.nom].join(" ");
