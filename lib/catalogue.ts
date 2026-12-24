// Contenu de référence : catalogue de services AskiaTech.
// Les pages Accueil, Services, À propos et le formulaire de contact lisent ce fichier.

export const slogan = "Votre partenaire technologique pour digitaliser votre activité.";
export const signature = "Des solutions technologiques pour faire évoluer votre organisation.";

export const presentation = [
  "AskiaTech est une entreprise technologique qui accompagne les PME, les ONG et les organisations dans leur transformation numérique.",
  "Nous concevons des sites web professionnels, développons des applications métier adaptées aux besoins des organisations et déployons des solutions de gestion permettant d'améliorer leur organisation et leur performance.",
];

export const principes = [
  { titre: "Comprendre les besoins", texte: "Nous partons des enjeux de votre organisation." },
  { titre: "Proposer des solutions adaptées", texte: "Nous définissons une réponse adaptée à votre situation." },
  { titre: "Accompagner nos clients", texte: "Nous vous accompagnons dans la mise en œuvre et l'utilisation." },
];

export type Groupe = { titre: string; elements: string[] };

export type Domaine = {
  id: string;
  titre: string;
  titreCourt: string;
  resume: string;
  description: string;
  groupes: Groupe[];
  note?: string;
  objectif?: string;
};

export const domaines: Domaine[] = [
  {
    id: "sites-web",
    titre: "Création de sites web professionnels",
    titreCourt: "Sites web",
    resume: "Présence en ligne, visibilité et communication professionnelle.",
    description:
      "Nous concevons des sites web modernes, accessibles et adaptés aux objectifs de communication et de développement de nos clients.",
    groupes: [
      {
        titre: "Nos prestations",
        elements: [
          "Sites vitrines pour entreprises et professionnels",
          "Sites institutionnels pour ONG et organisations",
          "Sites e-commerce et boutiques en ligne",
          "Sites dynamiques avec espace d'administration",
          "Refonte et modernisation de sites existants",
        ],
      },
      {
        titre: "Services complémentaires",
        elements: [
          "Réservation de nom de domaine et hébergement",
          "Mise en place du certificat SSL",
          "Formulaires de contact et intégration WhatsApp",
          "Référencement naturel de base (SEO)",
          "Formation à la gestion du contenu",
          "Maintenance et assistance technique",
        ],
      },
    ],
    objectif:
      "Renforcer votre présence en ligne, valoriser votre image et faciliter les interactions avec vos clients, partenaires et bénéficiaires.",
  },
  {
    id: "applications-metier",
    titre: "Applications web et logiciels de gestion",
    titreCourt: "Applications métier",
    resume: "Outils adaptés aux processus et aux besoins de gestion.",
    description:
      "Nous concevons des applications adaptées aux processus et aux besoins spécifiques des entreprises et organisations. Notre approche combine le développement de solutions réutilisables et la personnalisation selon les besoins de chaque client.",
    groupes: [
      {
        titre: "Gestion commerciale",
        elements: [
          "Gestion des clients et fournisseurs",
          "Gestion des ventes et commandes",
          "Gestion des stocks",
          "Facturation et suivi des paiements",
        ],
      },
      {
        titre: "Gestion administrative",
        elements: [
          "Gestion des utilisateurs et des accès",
          "Gestion documentaire",
          "Suivi des courriers et dossiers",
          "Automatisation de processus administratifs",
        ],
      },
      {
        titre: "Gestion de projets et programmes",
        elements: [
          "Suivi des activités",
          "Gestion des bénéficiaires",
          "Suivi des indicateurs",
          "Tableaux de bord et rapports",
        ],
      },
    ],
    objectif:
      "Réduire les tâches manuelles, centraliser les informations et améliorer le suivi des activités.",
  },
  {
    id: "erp",
    titre: "Déploiement et configuration de solutions ERP",
    titreCourt: "ERP Odoo & Dolibarr",
    resume: "Déploiement et configuration de solutions de gestion intégrées.",
    description:
      "Nous accompagnons les entreprises et les organisations dans la mise en place de solutions de gestion intégrées (ERP) permettant de centraliser leurs activités, d'améliorer leurs processus et de faciliter le suivi de leurs opérations.",
    groupes: [
      {
        titre: "Nos prestations",
        elements: [
          "Analyse des besoins et choix de la solution adaptée",
          "Installation et configuration d'Odoo ou Dolibarr",
          "Paramétrage des modules standards",
          "Configuration des utilisateurs et des droits d'accès",
          "Importation de données compatibles",
          "Formation et accompagnement des utilisateurs",
          "Maintenance, assistance et suivi technique",
        ],
      },
      {
        titre: "Odoo",
        elements: [
          "CRM : prospects et clients",
          "Ventes : devis, commandes et ventes",
          "Achats : fournisseurs et achats",
          "Inventaire : gestion des stocks",
          "Facturation : factures et suivi des paiements",
          "Point de vente : ventes en magasin",
          "Projet : suivi des tâches et projets",
        ],
      },
      {
        titre: "Dolibarr",
        elements: [
          "Tiers : clients et fournisseurs",
          "Propositions commerciales : devis et offres",
          "Commandes : clients et fournisseurs",
          "Facturation : factures et règlements",
          "Produits et services : gestion du catalogue",
          "Stocks : mouvements et disponibilités",
          "Projets : projets et interventions",
        ],
      },
    ],
    note: "Hébergement sur notre infrastructure, sur le serveur ou l'hébergement du client, ou sur une infrastructure cloud externe. Des options de sauvegarde, de maintenance et d'assistance peuvent être proposées.",
    objectif:
      "Simplifier la gestion, centraliser les informations et améliorer le suivi des opérations.",
  },
  {
    id: "maintenance",
    titre: "Maintenance, assistance et accompagnement",
    titreCourt: "Maintenance et assistance",
    resume: "Un accompagnement technique adapté, après la mise en service.",
    description:
      "Parce qu'une solution numérique doit évoluer avec votre organisation, nous proposons un accompagnement technique adapté.",
    groupes: [
      {
        titre: "Nos prestations",
        elements: [
          "Maintenance corrective",
          "Assistance technique",
          "Sauvegardes et vérifications",
          "Mises à jour planifiées",
          "Améliorations fonctionnelles",
          "Accompagnement des utilisateurs",
        ],
      },
    ],
    note: "Les modalités et délais d'intervention sont définis dans un contrat ou une offre de maintenance.",
  },
];

export const methode = [
  "Analyse des besoins",
  "Proposition de la solution et définition du périmètre",
  "Développement et tests",
  "Déploiement et formation des utilisateurs",
  "Maintenance et accompagnement",
];

export const clients: Groupe[] = [
  {
    titre: "PME et entreprises",
    elements: [
      "Commerces et distributeurs",
      "Entreprises de services",
      "Cabinets et bureaux d'études",
      "Entreprises de transport et de logistique",
      "Structures commerciales et prestataires",
    ],
  },
  {
    titre: "ONG et organisations",
    elements: [
      "ONG nationales et internationales",
      "Associations",
      "Projets et programmes de développement",
      "Organisations professionnelles",
      "Institutions et structures administratives",
    ],
  },
];

export const raisons = [
  "Des solutions adaptées aux besoins réels de votre organisation.",
  "Une approche qui privilégie l'analyse avant le développement.",
  "Des solutions évolutives.",
  "Un accompagnement de la conception à la mise en service.",
  "Une équipe capable de mobiliser des compétences complémentaires selon les projets.",
];

export const ambition =
  "Notre ambition est de devenir un partenaire de référence pour les PME et les organisations qui recherchent un site web professionnel, une application métier ou un système de gestion adapté.";

// « Formation » reste proposé car la page Formations utilise le même formulaire.
export const servicesFormulaire = [...domaines.map((d) => d.titreCourt), "Formation", "Autre projet"];
