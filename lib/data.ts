export const SITE_URL = "https://www.viloris.io";

// Pricing section hidden for now (06/12/2026): also drops its menu and hero links.
export const SHOW_TARIFS = false;

export const CALENDLY_URL = "https://calendly.com/contact-viloris/30min";
export const CONTACT_EMAIL = "contact@viloris.io";

export const META = {
  title: "Viloris · Un outil sur-mesure pour votre PME",
  description:
    "Un outil sur-mesure qui répond à vos clients, prend vos appels, relance vos factures et suit vos dossiers. Branché sur vos logiciels. Audit gratuit de 30 min.",
  siteName: "Viloris",
  og: {
    title: "Viloris · Un outil sur-mesure pour votre PME",
    description: "Branché sur vos logiciels. Audit gratuit de 30 minutes.",
  },
  // Text of the share image served by app/og/route.tsx.
  image: {
    domain: "viloris.io",
    headline: "Un outil sur-mesure",
    headline_accent: "pour votre PME.",
    sub: "Branché sur vos logiciels. Audit gratuit de 30 minutes.",
    name: "Adrien Vidal",
    role: "fondateur de Viloris",
  },
};

export const NAV = {
  cta: "Audit gratuit",
};

export const NAV_LINKS = [
  { label: "L'outil", href: "/#outil" },
  { label: "Comment ça marche", href: "/#methode" },
  { label: "Réalisations", href: "/#realisation" },
  ...(SHOW_TARIFS ? [{ label: "Tarifs", href: "/#tarifs" }] : []),
  { label: "Questions", href: "/#questions" },
  { label: "Cabinets comptables", href: "/cabinets-comptables", highlight: true },
];

export const CTA_LABEL = "Réserver mon audit gratuit · 30 min";

// Contenu validé sur la maquette Claude Design du 29/11/2026 (modèle vtensor.ai)
export const HERO = {
  headline: "Un outil sur-mesure qui",
  // One ending per hero notification, shown in step with it (same order).
  rotating: [
    "répond à vos clients.",
    "prend vos appels.",
    "relance vos factures.",
    "trouve vos clients.",
  ],
  description:
    "Viloris construit l'outil de votre PME : clients, dossiers, factures et échanges au même endroit. Il répond, relance et prospecte pour vous. Vous n'avez plus qu'à valider.",
  secondary: { label: "Voir une journée type ↓", href: "#journee" },
  reassure: [
    { label: "Ce qui vous manque, ajouté en 2 à 3 jours", href: "#methode" },
    SHOW_TARIFS
      ? { label: "Dès 3 500 € HT, voir les tarifs", href: "#tarifs" }
      : { label: "Dès 3 500 € HT" },
    { label: "Vos logiciels restent en place" },
  ],
  // Photo behind the notification card (Unsplash, Vitaly Gariev).
  photo: {
    src: "/hero/dirigeante-notification.jpg",
    width: 800,
    height: 1081,
  },
};

// Hero animation: the Journee day in four notifications, same figures as the evening summary.
export const HERO_FEED = {
  label: "Exemple de journée dans votre outil",
  app: "Votre outil sur-mesure",
  initial: "J",
  when: "aujourd'hui",
  now: "à l'instant",
  earlier: "il y a 2 min",
  notifications: [
    {
      brique: "Réponses aux clients",
      dot: "bg-[var(--accent-cyan)]",
      n: "9",
      label: "mails clients traités",
      text: "Chacun rangé dans le bon dossier, la réponse partie en quelques minutes.",
    },
    {
      brique: "Téléphone",
      dot: "bg-tool-violet",
      n: "3",
      label: "appels pris",
      text: "Pendant vos rendez-vous. Résumé envoyé sur votre téléphone, rappels notés.",
    },
    {
      brique: "Relances",
      dot: "bg-foreground",
      n: "4",
      label: "relances envoyées",
      text: "Factures et devis en retard, avec la pièce jointe. La suivante est déjà programmée.",
    },
    {
      brique: "Prospection",
      dot: "bg-primary",
      n: "27",
      label: "prospects trouvés",
      text: "Des entreprises qui ressemblent à vos meilleurs clients, un mail prêt pour chacune.",
    },
  ],
  // Last notification of the day, shaped like the others.
  summary: {
    title: "Bilan du soir",
    time: "19 h 30",
    n: "2",
    label: "décisions pour vous",
    text: "Tout le reste est fait : 9 mails, 3 appels, 4 relances, 27 prospects.",
  },
  sample: "Données d'exemple",
};

export type Chip = "neutral" | "info" | "ok" | "alert";
export type UiRow = { label: string; detail?: string; chip?: { label: string; tone: Chip } };

export type JourneeMoment = {
  time: string;
  quote: string;
  card: { brique: string; meta: string };
  mail?: { to: string; subject: string; body: string };
  call?: { duration: string; caller: string; body: string };
  invoice?: { ref: string; amount: string; late: string; body: string };
  dossier?: { title: string; steps: { label: string; when: string; done: boolean }[] };
  prospects?: { found: string; rows: { label: string; status: string }[]; more: string };
  article?: { title: string; meta: string };
  foot: { left: string; right?: string; tone: "ok" | "todo"; action?: "primary" | "secondary" };
};

export const JOURNEE: {
  eyebrow: string;
  title: string;
  title_accent: string;
  intro: string;
  card_prefix: string;
  more: string;
  moments: JourneeMoment[];
  evening: { time: string; text: string; counts: { n: string; label: string }[] };
} = {
  eyebrow: "Une journée avec votre outil",
  title: "Six moments que vous connaissez",
  title_accent: "trop bien.",
  intro:
    "Et ce que votre outil en fait pendant que vous travaillez. Exemple : une entreprise de rénovation de huit personnes.",
  card_prefix: "Votre outil",
  more: "Voir la suite de la journée",
  moments: [
    {
      time: "07 h 40",
      quote: "Un client attend votre réponse depuis vendredi.",
      card: { brique: "Réponses aux clients", meta: "email · 07 h 40" },
      mail: {
        to: "Mme Morel",
        subject: "Re: Votre salle de bains",
        body: "Bonjour Madame Morel, le carrelage est commandé : la pose est prévue la semaine du 14 décembre. Je reviens vers vous pour le choix des joints.",
      },
      foot: { left: "Envoyée 3 min après réception", right: "vous en copie", tone: "ok" },
    },
    {
      time: "10 h 15",
      quote: "Le téléphone sonne, et vous ne pouvez pas décrocher.",
      card: { brique: "Téléphone", meta: "appel entrant · 10 h 15" },
      call: {
        duration: "1 min 45",
        caller: "M. Garnier",
        body: "veut un devis pour refaire sa cuisine, maison à Pessac. Rappel souhaité demain avant 10 h.",
      },
      foot: { left: "Résumé envoyé sur votre téléphone", right: "rappel noté", tone: "ok" },
    },
    {
      time: "13 h 15",
      quote: "Des factures en retard, et personne n'a relancé.",
      card: { brique: "Relances", meta: "facture · 13 h 15" },
      invoice: {
        ref: "Facture F-2026-087",
        amount: "2 480,00 € HT",
        late: "En retard de 24 jours",
        body: "Relance courtoise envoyée à M. Lefèvre, avec la facture en pièce jointe.",
      },
      foot: { left: "Relance envoyée", right: "suivante dans 7 jours", tone: "ok" },
    },
    {
      time: "15 h 00",
      quote: "Un client demande où en est son dossier. Il faut tout chercher.",
      card: { brique: "Suivi des dossiers", meta: "fiche dossier" },
      dossier: {
        title: "Rénovation Dubois · salle de bains",
        steps: [
          { label: "Devis signé", when: "02/11", done: true },
          { label: "Matériaux commandés", when: "18/11", done: true },
          { label: "Pose en cours, par Karim", when: "cette semaine", done: false },
          { label: "Réception des travaux", when: "19/12", done: false },
        ],
      },
      foot: { left: "Réponse donnée en 10 secondes", right: "fiche à jour", tone: "ok" },
    },
    {
      time: "16 h 30",
      quote: "Il faudrait prospecter, mais vous n'avez jamais le temps.",
      card: { brique: "Prospection", meta: "prospection · 16 h 30" },
      prospects: {
        found: "27 entreprises trouvées en Gironde",
        rows: [
          { label: "Syndic de copropriété · Bordeaux", status: "mail prêt" },
          { label: "Agence immobilière · Mérignac", status: "mail prêt" },
          { label: "Gestionnaire de biens · Talence", status: "mail prêt" },
        ],
        more: "+ 24 autres",
      },
      foot: { left: "27 mails à valider", right: "Valider", tone: "todo", action: "primary" },
    },
    {
      time: "18 h 05",
      quote: "Sur Google, on trouve vos concurrents. Pas vous.",
      card: { brique: "Site web", meta: "site web · 18 h 05" },
      article: {
        title: "Une salle de bains refaite en dix jours à Pessac",
        meta: "article · 5 photos · « rénovation salle de bains Bordeaux »",
      },
      foot: { left: "Prêt à publier", right: "Relire", tone: "todo", action: "secondary" },
    },
  ],
  evening: {
    time: "19 h 30 · le soir",
    text: "Vous ouvrez votre outil. Tout est fait, sauf deux validations.",
    counts: [
      { n: "9", label: "mails clients traités" },
      { n: "3", label: "appels pris" },
      { n: "4", label: "relances envoyées" },
      { n: "2", label: "décisions pour vous" },
    ],
  },
};

export const BRIQUES_SECTION = {
  title: "Six briques pour commencer.",
  title_accent: "La vôtre, sur mesure.",
  intro:
    "Des exemples pour vous donner des idées : vous gardez ce qui vous sert, nous construisons ce qui vous manque.",
  tools_intro: "Rien à ressaisir, l'outil se branche sur :",
  tools: [
    "Pennylane",
    "Qonto",
    "Gmail",
    "Outlook",
    "Google Agenda",
    "Yousign",
    "WhatsApp",
    "Excel",
  ],
  tools_more: "et vos autres logiciels",
  card_prefix: "Votre outil",
  // Entry price per brick, in € HT per month. Empty = price lines stay hidden.
  price: "",
  labels: { missions: "Missions", example: "Exemple", tools: "Branché sur" },
  own: {
    name: "Votre besoin",
    short: "on le construit",
    text: "Il n'est pas dans la liste ? C'est souvent par là qu'on commence.",
    // Service checked in the contact form when this row opens it.
    service: "Un autre besoin",
  },
};

export const BRIQUES: {
  name: string;
  short: string;
  promise: string;
  description: string;
  missions: string[];
  example: { from: string; ask: string; done: string; decide: string };
  tools: string[];
}[] = [
  {
    name: "Réponses aux clients",
    short: "l'urgent en tête",
    promise: "Vos clients ont une réponse en quelques minutes, même quand vous êtes occupé.",
    description:
      "Chaque mail est lu, classé et rangé dans le bon dossier. Les questions simples (un délai, un rendez-vous, un document) reçoivent une réponse préparée à partir de vos dossiers. Le reste arrive en tête de liste, avec un résumé.",
    missions: [
      "Tri et classement des mails",
      "Réponses aux questions courantes",
      "L'urgent en tête de liste",
      "Résumé de ce qui vous attend",
      "Vous en copie de chaque envoi",
    ],
    example: {
      from: "Mme Morel · email",
      ask: "Bonjour, où en est la pose de ma salle de bains ? On m'avait dit début décembre.",
      done: "Répondu à Mme Morel en 3 minutes : carrelage commandé, pose la semaine du 14 décembre d'après votre planning. Elle demande si la couleur des joints peut encore changer :",
      decide: "je vous laisse trancher.",
    },
    tools: ["Gmail", "Outlook", "Votre planning"],
  },
  {
    name: "Téléphone",
    short: "décroche à votre place",
    promise: "Plus aucun appel perdu, même les mains prises.",
    description:
      "Quand vous ne pouvez pas décrocher, l'outil répond, prend la demande et vous envoie un résumé sur votre téléphone. Les rendez-vous se calent dans votre agenda.",
    missions: [
      "Accueil des appels",
      "Prise des demandes de devis",
      "Résumé par SMS",
      "Rendez-vous dans votre agenda",
      "Transfert si urgence",
    ],
    example: {
      from: "M. Garnier · appel",
      ask: "Bonjour, je voudrais un devis pour refaire ma cuisine.",
      done: "Résumé envoyé à 10 h 17 : cuisine complète, maison à Pessac, rappel souhaité demain avant 10 h. Créneau proposé :",
      decide: "jeudi 9 h, à confirmer.",
    },
    tools: ["Votre numéro actuel", "Votre agenda", "SMS"],
  },
  {
    name: "Relances",
    short: "factures, devis, pièces",
    promise: "L'argent qui vous est dû rentre, sans courir après.",
    description:
      "Factures en retard, devis sans réponse, pièces manquantes : l'outil relance au bon moment, sur le bon ton, et s'arrête dès que le client répond ou paie.",
    missions: [
      "Factures impayées",
      "Devis sans réponse",
      "Pièces manquantes",
      "Ton qui monte d'une relance à l'autre",
      "Arrêt au paiement",
    ],
    example: {
      from: "Facture F-2026-087 · 2 480 € HT",
      ask: "En retard de 24 jours. Personne ne l'avait relancée.",
      done: "Relance courtoise envoyée à M. Lefèvre, facture jointe. Payée deux jours plus tard :",
      decide: "relances arrêtées.",
    },
    tools: ["Votre logiciel de facturation", "Gmail", "Outlook"],
  },
  {
    name: "Suivi des dossiers",
    short: "chaque client sur une fiche",
    promise: "Chaque client sur une seule fiche. Toute l'équipe voit la même chose.",
    description:
      "Devis, échanges, étapes, documents et échéances au même endroit. Un nouveau client ? Sa fiche se crée depuis son SIRET, et la liste de ce qu'il faut lui demander part toute seule.",
    missions: [
      "Fiche client unique",
      "Étapes et responsables",
      "Échéances et rappels",
      "Nouveau client depuis le SIRET",
      "Vue par personne",
    ],
    example: {
      from: "M. Dubois · appel",
      ask: "Bonjour, où en est ma salle de bains ?",
      done: "Fiche ouverte : devis signé le 02/11, matériaux commandés le 18/11, pose en cours par Karim.",
      decide: "Réponse donnée en 10 secondes.",
    },
    tools: ["Vos mails", "Votre agenda", "Vos documents"],
  },
  {
    name: "Prospection",
    short: "trouve vos prochains clients",
    promise: "Une liste de prospects prête chaque semaine, avec les mails déjà écrits.",
    description:
      "L'outil cherche les entreprises qui ressemblent à vos meilleurs clients, dans votre zone, et prépare un premier message pour chacune. Rien ne part sans votre accord.",
    missions: [
      "Recherche par zone et métier",
      "Mails personnalisés",
      "Vous validez avant envoi",
      "Relance des sans-réponse",
      "Suivi des réponses",
    ],
    example: {
      from: "Recherche · Gironde",
      ask: "Syndics, agences immobilières et gestionnaires de biens, à moins de 30 km.",
      done: "27 entreprises trouvées, un mail prêt pour chacune.",
      decide: "Vous validez les 27 en un clic.",
    },
    tools: ["Gmail", "Outlook", "Votre fichier clients"],
  },
  {
    name: "Site web",
    short: "vous fait trouver sur Google",
    promise: "Quand on cherche votre métier près de chez vous, on vous trouve.",
    description:
      "Un site rapide, puis un article à chaque projet terminé, écrit à partir de vos photos. Chaque article vous fait monter sur Google.",
    missions: [
      "Site rapide et clair",
      "Articles à partir de vos photos",
      "Mots que vos clients cherchent",
      "Fiche Google à jour",
      "Vous relisez avant publication",
    ],
    example: {
      from: "Vos photos · 5 images",
      ask: "Une salle de bains terminée à Pessac.",
      done: "Article prêt : « Une salle de bains refaite en dix jours à Pessac ».",
      decide: "À relire avant publication.",
    },
    tools: ["Google", "Vos photos", "Votre site"],
  },
];

export const REALISATION = {
  title: "Déjà en place",
  title_accent: "dans un cabinet comptable.",
  intro:
    "Un cabinet d'expertise comptable travaille chaque jour avec son outil. Nous construisons le même niveau de détail pour votre métier.",
  bricks_label: "Brique en place",
  caption: "Captures réelles, données fictives",
  prev: "Réalisation précédente",
  next: "Réalisation suivante",
  // One entry per client. Arrows show from two clients on.
  // Empty photo, logo or quote: the block stays hidden. With a quote, it replaces the screenshots.
  clients: [
    {
      person: "Clément Serre",
      role: "Expert-comptable, Cabinet Serre",
      company: "Cabinet Serre",
      sector: "Expertise comptable",
      // Photo waiting for Clément Serre's consent: file kept in assets/pending-consent/.
      photo: "",
      logo: "",
      bricks: "Suivi des dossiers",
      detail: "Dossiers, échéances TVA, lettres de mission, historique",
      // Measured results, validated by Adrien (08/12). Empty list: the block stays hidden.
      results: [
        { n: "3 h", label: "gagnées chaque semaine sur le suivi des dossiers" },
        { n: "0", label: "échéance TVA manquée" },
      ],
      results_note: "Depuis la mise en place de l'outil",
      quote: "",
      link: { label: "Voir le CRM pour cabinets comptables →", href: "/cabinets-comptables" },
      // Illustration screen built from the cabinet's real CRM features (fictitious data).
      screen: {
        window: "Serre Expertise · Échéances",
        nav: ["Clients", "Échéances", "Historique", "Lettres de mission"],
        active: 1,
        title: "Échéances 2026",
        tabs: ["TVA", "IS", "CFE", "CVAE"],
        progress: [
          { n: 25, label: "à traiter", tone: "todo" },
          { n: 9, label: "préparées", tone: "prepared" },
          { n: 14, label: "télédéclarées", tone: "filed" },
          { n: 36, label: "validées", tone: "validated" },
        ],
        list_title: "Prochaines échéances",
        list_meta: "10 dossiers assujettis",
        rows: [
          {
            company: "Optique Bois & Co",
            what: "TVA novembre",
            date: "27/11",
            left: "dans 3 jours",
            tone: "prepared",
            status: "Préparée",
            soon: true,
          },
          {
            company: "Carrosserie Martineau",
            what: "Acompte IS",
            date: "15/12",
            left: "dans 21 jours",
            tone: "todo",
            status: "À traiter",
          },
          {
            company: "Pharmacie de la Vallée",
            what: "TVA novembre",
            date: "20/12",
            left: "dans 26 jours",
            tone: "filed",
            status: "Télédéclarée",
          },
          {
            company: "Immobilier Atlantique",
            what: "TVA trimestrielle",
            date: "12/01",
            left: "dans 49 jours",
            tone: "validated",
            status: "Validée",
          },
        ],
        letters: {
          label: "Lettres de mission",
          detail: "2 à signer, 4 en signature",
          link: "Voir →",
        },
        notes: [
          "Toutes les échéances de l'année, dossier par dossier",
          "Le statut de chaque déclaration, d'un coup d'œil",
          "Les lettres de mission à faire signer",
        ],
        caption: "Écran d'illustration, d'après l'outil du cabinet · données fictives",
      },
      shots: {
        header: {
          src: "/realisations/serre-entete.png",
          alt: "En-tête de la fiche dossier Carrosserie Martineau : clôture, réviseur, régime TVA, honoraires (données fictives)",
          width: 1264,
          height: 112,
        },
        focus: {
          src: "/realisations/serre-echeances.png",
          alt: "Prochaines échéances du dossier : acompte d'IS, solde de CFE, TVA de novembre (données fictives)",
          width: 606,
          height: 235,
        },
        label: "Fiche d'un dossier client, dans l'outil du cabinet",
      },
    },
  ],
};

export const PARTOUT = {
  title: "Vous gardez la main,",
  title_accent: "où que vous soyez.",
  intro:
    "Votre outil vous rend compte au même endroit, sur votre ordinateur comme sur votre téléphone.",
  points: [
    {
      title: "Validez d'un geste",
      text: "Mails de prospection, articles, relances : vous validez avant l'envoi, si vous le souhaitez.",
    },
    {
      title: "Retrouvez tout",
      text: "Mails, appels, factures et dossiers de chaque client, au même endroit.",
    },
    {
      title: "Toute l'équipe sur la même page",
      text: "Chacun voit ses dossiers et ce qui l'attend aujourd'hui.",
    },
  ],
  // The evening dashboard of the Journee example (same company, same figures).
  phone: {
    label: "Exemple d'écran sur téléphone : le bilan du soir",
    app: "Votre outil",
    initial: "J",
    hello: "Bonsoir Julie",
    pending_label: "À valider",
    pending: [
      {
        brique: "Prospection",
        dot: "bg-primary",
        tone: "text-primary-glow",
        text: "27 mails de prospection · syndics et agences, Gironde",
        secondary: "Voir",
        primary: "Valider",
      },
      {
        brique: "Site web",
        dot: "bg-[var(--accent-mint)]",
        tone: "text-[var(--accent-mint)]",
        text: "Article : Une salle de bains refaite en dix jours à Pessac",
        secondary: "Relire",
        primary: "Publier",
      },
    ],
    today_label: "Aujourd'hui",
    today: [
      { dot: "bg-[var(--accent-cyan)]", label: "9 mails clients traités" },
      { dot: "bg-[#c8b6ff]", label: "3 appels pris, résumés envoyés" },
      { dot: "bg-foreground", label: "4 relances envoyées" },
    ],
    sample: "Données d'exemple",
  },
};

export const PROCESS_SECTION = {
  title: "En quatre étapes,",
  title_accent: "votre outil au travail.",
  intro:
    "Rien à installer de votre côté, et vous gardez vos logiciels : l'outil se branche dessus.",
};

export const PROCESS_STEPS = [
  {
    when: "30 min, en visio",
    title: "Audit gratuit",
    body: "Nous repérons avec vous ce qui vous fait perdre le plus de temps, et les logiciels que vous utilisez déjà.",
  },
  {
    when: "sous 48 h",
    title: "Proposition",
    body: "Les briques à construire, ce que chacune fera chez vous, dans quel ordre et à quel prix. Par écrit.",
  },
  {
    when: "par étapes",
    title: "Réalisation",
    body: "Nous branchons vos logiciels et construisons vos briques. Vous testez chacune avec vos vrais dossiers avant de l'activer.",
  },
  {
    when: "en continu",
    title: "Au travail",
    body: "Vous suivez tout depuis votre tableau de bord. Avec le suivi mensuel, un changement demandé est en ligne en 2 à 3 jours.",
  },
];

// Prix d'octobre 2026, règle d'estimation proposée le 29/11 : à confirmer avec Adrien avant la prod
export const TARIFS = {
  title: "Un prix clair,",
  title_accent: "avant même l'audit.",
  intro: "Le prix définitif est fixé dans la proposition, puis il ne bouge plus.",
  options: [
    {
      id: "dossiers",
      label: "Suivi des dossiers",
      hint: "chaque client sur une fiche",
      checked: true,
    },
    { id: "echeances", label: "Échéances", hint: "le calendrier se remplit seul", checked: true },
    { id: "relances", label: "Relances", hint: "pièces, signatures, impayés", checked: true },
    { id: "mails", label: "Tri des mails par l'IA", hint: "l'urgent en tête", checked: false },
    { id: "nouveaux", label: "Nouveaux clients", hint: "de la lettre au dossier", checked: false },
    { id: "connexions", label: "Connexions", hint: "vos logiciels branchés", checked: false },
  ],
  assistant: {
    label: "Assistant IA pour vos clients",
    hint: "répond, qualifie, prend les rendez-vous",
    price: "dès 1 500 € HT + 90 € HT / mois",
  },
  tiers: [
    { max: 1, kind: "Automatisation seule", price: "800 €" },
    { max: 4, kind: "Outil prêt à l'emploi", price: "3 500 €" },
    { max: 99, kind: "Application dédiée", price: "6 000 €" },
  ],
  suivi: "dès 140 € HT / mois",
  fine: "Une estimation, pas un devis : le prix ferme arrive sous 48 h après l'audit.",
  band: {
    kicker: "sur-mesure · sur devis",
    title: "Pour les entreprises qui veulent une application à elles.",
    cta: "Demander un devis",
  },
};

// Security facts from the client DPAs (Serre, Pyrène), validated by Adrien on 06/12/2026
// as a promise for every client.
export const SECURITE = {
  title: "Vos données",
  title_accent: "restent les vôtres.",
  intro:
    "Quatre garanties, écrites dans un contrat signé avec vous avant la moindre donnée réelle.",
  items: [
    {
      icon: "server",
      title: "En Europe, à votre nom",
      text: "Vos données sont hébergées dans l'Union européenne, sur des comptes ouverts à votre nom. Vous pouvez tout exporter, à tout moment.",
    },
    {
      icon: "shield",
      title: "Chacun voit son périmètre",
      text: "Les droits de chaque collaborateur sont appliqués par la base de données elle-même, pas seulement par l'écran.",
    },
    {
      icon: "history",
      title: "Sauvegardées, chiffrées, tracées",
      text: "Une sauvegarde automatique chaque jour, des données chiffrées, et chaque modification enregistrée : qui, quand, avant, après.",
    },
    {
      icon: "eye-off",
      title: "L'IA ne voit pas vos données",
      text: "L'IA qui nous aide à écrire le code ne travaille que sur des données fictives. Vos données n'entraînent jamais aucun modèle.",
    },
  ],
} as const;

export const FAQ_SECTION = {
  title: "Vos questions,",
  title_accent: "nos réponses.",
  intro: "Il en manque une ? Écrivez à contact@viloris.io, réponse sous 24 h.",
};

export const FAQ = [
  {
    q: "Pourquoi pas un logiciel du marché ?",
    a: "Un logiciel du marché vous fait travailler comme lui. Le vôtre suit votre façon de faire, et change quand elle change.",
  },
  {
    q: "Comment se passe l'intégration avec nos logiciels ?",
    a: "L'outil se branche sur ce que vous utilisez déjà : logiciel comptable, messagerie, agenda, signature électronique. Rien à réinstaller, rien à ressaisir.",
  },
  {
    q: "Combien de temps avant un premier outil ?",
    a: "Une première version utilisable arrive vite, puis nous l'ajustons avec vous, étape par étape. Le calendrier est écrit dans la proposition.",
  },
  {
    q: "Peut-on faire des modifications ensuite ?",
    a: "Oui. Avec le suivi mensuel, dès 140 € HT par mois, une évolution demandée est en ligne en 2 à 3 jours. Sans suivi, chaque évolution fait l'objet d'un devis.",
  },
  {
    q: "L'outil s'améliore-t-il avec le temps ?",
    a: "Il évolue avec votre activité : nouvelles briques, nouveaux réglages, nouvelles connexions, au rythme de vos demandes.",
  },
  {
    q: "Suis-je engagé sur une durée ?",
    a: "L'outil vous appartient une fois livré. Le suivi mensuel est sans engagement de durée : vous l'arrêtez quand vous voulez, avec un mois de préavis.",
  },
  {
    q: "Que se passe-t-il si l'outil fait une erreur ?",
    a: "Vous validez ce qui part en votre nom si vous le souhaitez, tout est tracé dans l'historique, et nous corrigeons dans le cadre du suivi.",
  },
  {
    q: "Nos données sont-elles vraiment en sécurité ?",
    a: "Elles sont hébergées dans l'Union européenne, sur des comptes ouverts à votre nom. Chaque collaborateur ne voit que son périmètre, et elles n'entraînent jamais aucun modèle.",
  },
  {
    q: "Comment fonctionne la tarification ?",
    a: "Un prix de construction, payé une fois, à partir de 800 € HT pour une automatisation et 3 500 € HT pour un outil. Puis, si vous le souhaitez, le suivi mensuel.",
  },
  {
    q: "Mon équipe va-t-elle se sentir remplacée ?",
    a: "Non : l'outil prend les relances, les ressaisies et les recherches. Votre équipe garde le conseil et la relation client, ce qu'elle fait de mieux.",
  },
];

export const FOUNDER_SECTION = {
  title: "Qui est",
  title_accent: "derrière.",
  quote:
    "Je construis des outils depuis douze ans, pour Chanel, Fnac Darty ou Prisma Media. Ma propre entreprise tourne sur le mien : dossiers, tâches, comptabilité, banque. Un seul interlocuteur : celui qui fait l'audit construit aussi votre outil.",
  signature: "Adrien Vidal · fondateur de Viloris",
};
export const AUDIT = {
  title: "Parlons de",
  title_accent: "votre entreprise.",
  alt: "ou écrivez-nous :",
  takeaways_intro: "Ce que vous emportez de l'audit, même si nous ne travaillons pas ensemble :",
  takeaways: [
    "La carte de vos tâches qui se répètent, et le temps qu'elles vous prennent.",
    "Les briques qui vous rendraient le plus de temps, et ce que chacune ferait chez vous.",
    "Un ordre de prix, par écrit, sans engagement.",
  ],
};

// Page dédiée au CRM pour cabinets comptables, validée sur la maquette du 29/11/2026
export const CABINET = {
  meta: {
    title: "CRM pour cabinets comptables · Viloris",
    description:
      "Dossiers, échéances fiscales, pièces, lettres de mission et relances au même endroit. Un CRM prêt à l'emploi, adapté à votre cabinet.",
  },
  kicker: "Pour les cabinets d'expertise comptable",
  title: "Le CRM qui ne laisse passer",
  title_accent: "aucune échéance.",
  description:
    "Dossiers, échéances fiscales, pièces, lettres de mission et relances au même endroit. Construit avec un vrai cabinet, adapté au vôtre, et vos évolutions en ligne en 2 à 3 jours.",
  reassure: ["Dès 3 500 € HT", "Prêt à l'emploi, adapté à vous", "Vos logiciels restent en place"],
  // Illustration of the CRM's TVA deadline grid, statuses taken from the real capture.
  // Cell codes: VA validated, TE filed, PR prepared, TODO to do, "" no deadline that month.
  hero_screen: {
    window: "Serre Expertise · Échéances TVA",
    title: "Échéances · TVA",
    meta: "10 dossiers assujettis",
    tabs: ["TVA", "IS", "CVAE", "CFE"],
    months: ["JUIL", "AOÛT", "SEP", "OCT", "NOV", "DÉC"],
    rows: [
      {
        company: "Carrosserie Martineau",
        cells: ["VA", "TE", "PR", "TODO", "TODO", "TODO"],
      },
      {
        company: "Électricité du Centre",
        cells: ["VA", "TODO", "PR", "VA", "TODO", "TODO"],
      },
      {
        company: "Fleuriste des Alpes",
        cells: ["VA", "TE", "TODO", "VA", "TODO", "TODO"],
      },
      {
        company: "Immobilier Bois & Co",
        cells: ["PR", "TE", "VA", "TODO", "TODO", "TODO"],
      },
      {
        company: "Optique Bois & Co",
        cells: ["VA", "VA", "PR", "TODO", "TODO", "TODO"],
      },
      {
        company: "Pharmacie de la Vallée",
        cells: ["VA", "VA", "VA", "TODO", "TODO", "TODO"],
      },
      {
        company: "Immobilier Atlantique",
        cells: ["", "", "VA", "", "", "TODO"],
      },
    ],
    totals: [
      { n: 25, label: "à traiter", tone: "todo" },
      { n: 9, label: "préparées", tone: "prepared" },
      { n: 14, label: "télédéclarées", tone: "filed" },
      { n: 36, label: "validées", tone: "validated" },
    ],
    caption: "Écran d'illustration, d'après l'outil du cabinet · données fictives",
    label:
      "Grille des échéances TVA de juillet à décembre pour sept dossiers, avec le statut de chaque déclaration.",
  },
  serre: {
    title: "Déjà en service",
    title_accent: "au Cabinet Serre.",
    // Citation à recueillir auprès de Clément Serre : affichée quand elle est renseignée
    quote: "",
    note: "Écran d'illustration, d'après l'outil du cabinet · données fictives",
    shots_link: "Voir les vraies captures",
    close: "Fermer",
    next: "Suivante",
    // Illustration of the CRM's client file: same blocks as the real one, cleaner look.
    fiche: {
      window: "Serre Expertise · Fiche dossier",
      label:
        "Illustration de la fiche d'un dossier client : bandeau du dossier, prochaines échéances, journal des échanges et historique.",
      client: "Carrosserie Martineau",
      meta: "SA · SIREN 971 728 979",
      status: "Mission en cours",
      tiles: [
        { label: "Clôture", value: "30/06" },
        { label: "Régime TVA", value: "Réel mensuel" },
        { label: "Honoraires", value: "6 800 €" },
        { label: "Lettre de mission", value: "✓ Signée", ok: true },
        { label: "Réviseur", value: "CLM" },
      ],
      dues_title: "Prochaines échéances",
      dues_meta: "3 à venir",
      dues: [
        { label: "Acompte 4 · IS", date: "limite 15/12", left: "dans 21 jours", soon: true },
        { label: "Solde CFE 2026", date: "limite 15/12", left: "dans 21 jours", soon: true },
        { label: "TVA novembre", date: "limite 17/12", left: "dans 23 jours", soon: false },
      ],
      log_title: "Journal des échanges",
      log_meta: "12 échanges",
      log: [
        {
          who: "MLT",
          kind: "Appel · 02/12",
          text: "Le client envoie le relevé bancaire de novembre d'ici vendredi.",
        },
        {
          who: "CLM",
          kind: "Mail · 28/11",
          text: "Question sur la déductibilité du véhicule : répondu, pièce classée.",
        },
      ],
      history: ["14/11 · Lettre de mission signée", "06/11 · Régime TVA mis à jour"],
    },
    notes: [
      {
        title: "Le dossier en un coup d'œil",
        text: "Clôture, régime TVA, honoraires, lettre de mission : tout en haut de la fiche.",
      },
      {
        title: "Ses prochaines échéances",
        text: "IS, CFE, TVA : la date limite et le temps qu'il reste, sans ouvrir le calendrier.",
      },
      {
        title: "La vie du dossier",
        text: "Chaque appel, chaque mail et chaque modification, consignés sur la fiche.",
      },
    ],
    shots: [
      {
        src: "/realisations/serre-dossiers.png",
        alt: "Liste des dossiers clients (données fictives)",
        caption: "Tous les dossiers, avec leur régime et leur lettre de mission",
      },
      {
        src: "/realisations/serre-matrice-tva.png",
        alt: "Matrice des échéances (données fictives)",
        caption: "TVA, IS, CVAE, CFE : chaque échéance et son statut",
      },
      {
        src: "/realisations/serre-fiche-dossier.png",
        alt: "Fiche d'un dossier client (données fictives)",
        caption: "La fiche d'un dossier, ses échéances et son historique",
      },
    ],
  },
  journee: {
    title: "Une journée au cabinet,",
    title_accent: "avec lui.",
    intro: "Exemple : un cabinet de six collaborateurs.",
    moments: [
      {
        time: "08 h 50",
        quote: "Il manque encore les relevés de la pharmacie.",
        what: "La relance est partie à 7 h, avec un lien pour déposer les pièces.",
      },
      {
        time: "10 h 30",
        quote: "La TVA de qui, ce mois-ci ?",
        what: "Le calendrier se remplit tout seul, dossier par dossier.",
      },
      {
        time: "13 h 15",
        quote: "Trois mails du même client. Lequel est urgent ?",
        what: "Chaque mail est classé dans le bon dossier, l'urgent remonte en tête.",
      },
      {
        time: "16 h 00",
        quote: "Un client appelle : où en est mon bilan ?",
        what: "La réponse est sur sa fiche, en dix secondes.",
      },
      {
        time: "17 h 40",
        quote: "Un nouveau client, et toute la paperasse qui va avec.",
        what: "Le dossier se crée, la lettre de mission part en signature.",
      },
    ],
  },
  fonctions: {
    title: "Ce qu'il fait",
    title_accent: "pour votre cabinet.",
    intro:
      "La base existe et a fait ses preuves. Nous l'adaptons à votre façon de travailler, puis elle évolue avec vous.",
    items: [
      {
        title: "Dossiers clients",
        text: "Régime, mission, collaborateur, pièces et historique sur une seule fiche.",
      },
      {
        title: "Échéances fiscales",
        text: "TVA, IS, CVAE, CFE : la matrice de l'année, avec le statut de chaque déclaration.",
      },
      {
        title: "Pièces et relances",
        text: "Les pièces manquantes relancées au bon moment, arrêtées dès que le client répond.",
      },
      {
        title: "Lettres de mission",
        text: "Préparées, envoyées en signature, suivies jusqu'au retour.",
      },
      {
        title: "Tri des mails par l'IA",
        text: "Chaque mail rattaché au bon dossier, l'urgent remonté en tête.",
      },
      {
        title: "Nouveaux clients",
        text: "Le dossier se crée depuis le SIREN, la liste des pièces part toute seule.",
      },
    ],
  },
  prix: {
    title: "Un prix clair,",
    title_accent: "fixé avant de commencer.",
    intro:
      "Le prix définitif est fixé dans la proposition, sous 48 h après l'audit, puis il ne bouge plus.",
    offer: "Le CRM cabinet, prêt à l'emploi",
    price: "3 500 €",
    suivi: { label: "Suivi mensuel, évolutions en 2 à 3 jours", price: "dès 140 € HT / mois" },
    // « Reprise de vos dossiers existants » à confirmer avec Adrien avant de l'ajouter
    included: ["Adapté à vos process", "Formation de l'équipe", "Hébergé en Europe"],
  },
  faq: {
    title: "Les questions",
    title_accent: "des cabinets.",
    items: [
      {
        q: "Fonctionne-t-il avec notre logiciel de production ?",
        a: "Il se branche sur vos logiciels plutôt que de les remplacer. Nous vérifions le vôtre pendant l'audit.",
      },
      {
        q: "Combien de collaborateurs peuvent l'utiliser ?",
        a: "Toute l'équipe : chacun a son accès et voit les dossiers qui le concernent.",
      },
      {
        q: "Et le secret professionnel ?",
        a: "Vos données sont hébergées dans l'Union européenne, sur des comptes ouverts au nom du cabinet. Chaque collaborateur ne voit que son périmètre, et l'IA qui nous aide à écrire le code ne voit jamais vos vraies données.",
      },
      {
        q: "Combien de temps avant de démarrer ?",
        a: "La base existe déjà : nous l'adaptons à votre cabinet par étapes, avec une démonstration à chacune. Le calendrier est dans la proposition.",
      },
      {
        q: "Et si on veut changer quelque chose ensuite ?",
        a: "Avec le suivi mensuel, dès 140 € HT par mois, chaque évolution demandée est en ligne en 2 à 3 jours.",
      },
    ],
  },
  audit: {
    title: "Parlons de",
    title_accent: "votre cabinet.",
    intro: "En 30 minutes, nous regardons ensemble :",
    points: [
      "Vos échéances, vos relances et vos ressaisies, et le temps qu'elles prennent.",
      "Ce que le CRM ferait chez vous, concrètement.",
      "Un ordre de prix, par écrit, sans engagement.",
    ],
    other: {
      text: "Vous n'êtes pas un cabinet ?",
      link: "Voir ce que nous construisons pour les PME →",
    },
  },
};

export const CONTACT_FORM = {
  title: "Réservez votre audit gratuit",
  subtitle: "30 minutes pour repérer ce qui vous prend du temps. Je reviens vers vous sous 24 h.",
  fields: {
    name: { label: "Prénom & Nom", placeholder: "Jean Dupont" },
    email: { label: "Email", placeholder: "jean@entreprise.com" },
    company: { label: "Entreprise", placeholder: "Votre société (optionnel)" },
    services: { label: "Ce qui vous prend du temps" },
    message: {
      label: "Votre situation en quelques mots",
      placeholder: "Ex : on passe nos fins de journée à relancer les factures impayées…",
    },
  },
  services: [
    "Réponses aux clients",
    "Téléphone",
    "Relances",
    "Suivi des dossiers",
    "Prospection",
    "Site web",
    "Un autre besoin",
    "Je ne sais pas encore",
  ],
  cta: "Envoyer ma demande",
  gdpr: "Données hébergées en Europe · RGPD",
  success: {
    title: "Demande reçue !",
    message:
      "Je reviens vers vous sous 24h. En attendant, vous pouvez réserver directement un créneau dans mon agenda.",
    cta: "Réserver mon créneau maintenant",
  },
  error: {
    message:
      "L'envoi n'a pas abouti. Écrivez-moi directement ou réservez un créneau dans mon agenda.",
    emailCta: "M'écrire",
    calendlyCta: "Réserver un créneau",
    mailSubject: "Demande d'audit",
  },
};

export const FOOTER = {
  address: {
    street: "4 place Auguste Métivier",
    city: "75020 Paris",
  },
  contact: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/adrien-vidal-308b4864/",
      icon: "linkedin",
    },
    {
      label: "contact@viloris.io",
      href: "mailto:contact@viloris.io",
      icon: "email",
    },
  ],
  ressources: [{ label: "Questions", href: "#questions" }],
  legal: [
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "Conditions générales d'utilisation", href: "/cgu" },
    { label: "Politique de confidentialité", href: "/confidentialite" },
    { label: "Politique de cookies (UE)", href: "/cookies" },
  ],
  subfooter: {
    text: "© Tous droits réservés — Site réalisé par ",
    linkLabel: "Viloris.io",
    linkHref: SITE_URL,
  },
};

// Who runs the site, for search engines and AI assistants (structured data and /llms.txt).
export const ORG = {
  name: "Viloris",
  legalName: "WEBNROLLS EURL",
  siret: "92989529000013",
  email: CONTACT_EMAIL,
  address: { street: FOOTER.address.street, postalCode: "75020", city: "Paris", country: "FR" },
  founder: { name: "Adrien Vidal", jobTitle: "Fondateur", linkedin: FOOTER.contact[0].href },
  // Same starting price as the hero reassurance line.
  priceFrom: 3500,
};

// Section headings of /llms.txt; every other line is taken from the texts above.
export const LLMS = {
  offer: "Ce que fait Viloris",
  bricks: "Les six briques",
  method: "Comment ça se passe",
  pricing: "Prix",
  pricingLine: (price: string) =>
    `À partir de ${price} € HT, prix donné par écrit après l'audit gratuit de 30 minutes.`,
  pages: "Pages",
  faq: "Questions fréquentes",
  contact: "Contact",
};
