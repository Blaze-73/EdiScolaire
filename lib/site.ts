export const site = {
  name: "EdiScolaire",
  legalName: "EdiScolaire",
  tagline: "Partenaire de l'enseignant(e) et de l'école",
  description:
    "EdiScolaire accompagne les enseignants et les écoles du préscolaire au lycée : livrets de soutien scolaire, fiches pédagogiques, cours et formations, en PDF, prêts à l'emploi.",
  url: "https://ediscolaire.ma",
  locale: "fr_MA",
  city: "Asilah",
  region: "Tanger-Tétouan-Al Hoceïma",
  country: "Maroc",
  countryCode: "MA",
  address: "Asilah, Maroc",
  // TODO: remplacer par le numéro réel du client (un seul endroit à modifier).
  phone: "+212 6 XX XX XX XX",
  phoneHref: "tel:+2126XXXXXXXX",
  whatsapp: "2126XXXXXXXX",
  email: "contact@ediscolaire.ma",
  hours: "Lun – Sam · 9h00 – 18h00",
  pricing: {
    currency: "DH",
    teacher: 150,
    school: 500,
    teacherYearly: 1500,
    schoolYearly: 5000,
  },
} as const;

export const navigation = [
  { href: "/cours", label: "Cours" },
  { href: "/fiches", label: "Fiches" },
  { href: "/librairie", label: "Librairie" },
  { href: "/formation", label: "Formation" },
  { href: "/abonnement", label: "Abonnement" },
] as const;

export const footerNavigation = [
  {
    title: "Ressources",
    links: [
      { href: "/cours", label: "Cours" },
      { href: "/fiches", label: "Fiches" },
      { href: "/librairie", label: "Librairie" },
      { href: "/formation", label: "Formation" },
    ],
  },
  {
    title: "EdiScolaire",
    links: [
      { href: "/notre-approche", label: "Notre approche" },
      { href: "/ecoles", label: "Pour les écoles" },
      { href: "/a-propos", label: "À propos" },
      { href: "/demande", label: "Commande sur mesure" },
    ],
  },
  {
    title: "Informations",
    links: [
      { href: "/abonnement", label: "Tarifs & abonnement" },
      { href: "/faq", label: "Questions fréquentes" },
      { href: "/contact", label: "Contact" },
      { href: "/mentions-legales", label: "Mentions légales" },
    ],
  },
] as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
