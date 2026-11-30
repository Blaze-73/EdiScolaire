export const site = {
  name: "Ecolic",
  legalName: "Ecolic",
  tagline: "Partenaire de l’enseignant(e) et de l’école",
  signature: "Nous sommes à vos côtés. Nous sommes à votre écoute.",
  description:
    "Livrets de soutien, fiches de leçons, documents d’exploitation et formations en français, pour les enseignants et les écoles, à Asilah comme partout au Maroc.",
  url: "https://ecolic.ma",
  locale: "fr_MA",
  city: "Asilah",
  region: "Tanger-Tétouan-Al Hoceïma",
  country: "Maroc",
  countryCode: "MA",
  address: "Asilah, Maroc",
  phone: "+212 621 01 09 78",
  phoneHref: "tel:+212621010978",
  whatsapp: "212621010978",
  phone2: "06 77 00 23 39",
  phone2Href: "tel:+212677002339",
  whatsapp2: "212677002339",
  email: "contact@ecolic.ma",
  pricing: {
    currency: "DH",
    teacher: 150,
    school: 500,
    teacherYearly: 1500,
    schoolYearly: 5000,
  },
} as const;

/** Numéros à joindre : abonnements, puis conseil et rédaction sur mesure. */
export const contacts = [
  {
    label: "Abonnements & commandes",
    phone: site.phone,
    href: site.phoneHref,
    whatsapp: site.whatsapp,
  },
  {
    label: "Conseil & rédaction sur mesure",
    phone: site.phone2,
    href: site.phone2Href,
    whatsapp: site.whatsapp2,
  },
] as const;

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
    title: "Ecolic",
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

export const whatsappLink = (message?: string, number: string = site.whatsapp) =>
  `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
