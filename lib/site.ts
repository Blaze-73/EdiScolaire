export const site = {
  name: "EdiScolaire",
  legalName: "EdiScolaire",
  tagline: "Partenaire de l’enseignant(e) et de l’école",
  signature: "Nous sommes à vos côtés. Nous sommes à votre écoute.",
  description:
    "EdiScolaire accompagne les enseignants et les écoles dans leur engagement pour la réussite des apprentissages : livrets de soutien scolaire, documents d’exploitation, fiches de leçons et formations, en français, du préscolaire au lycée.",
  url: "https://ediscolaire.ma",
  locale: "fr_MA",
  city: "Asilah",
  region: "Tanger-Tétouan-Al Hoceïma",
  country: "Maroc",
  countryCode: "MA",
  address: "Asilah, Maroc",
  phone: "+212 621 01 09 78",
  phoneHref: "tel:+212621010978",
  whatsapp: "212621010978",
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
  { href: "/librairie", label: "Librairie" },
  { href: "/cours", label: "Cours" },
  { href: "/fiches", label: "Fiches" },
  { href: "/formation", label: "Formation" },
  { href: "/conseil", label: "Conseil" },
] as const;

export const footerNavigation = [
  {
    title: "Ressources",
    links: [
      { href: "/librairie", label: "Librairie" },
      { href: "/cours", label: "Cours" },
      { href: "/fiches", label: "Fiches" },
      { href: "/formation", label: "Formation" },
      { href: "/conseil", label: "Conseil & accompagnement" },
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
