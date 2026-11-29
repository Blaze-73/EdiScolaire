# EdiScolaire

**Partenaire de l'enseignant(e) et de l'école.**

Plateforme d'accompagnement pédagogique : livrets de soutien scolaire, fiches, cours
(découverte et conceptualisation) et formations, pour le préscolaire, le primaire,
le collège et le lycée.

> Site vitrine + catalogue, en français, prêt à recevoir les PDF réels.
> Le parcours de commande passe volontairement par WhatsApp / e-mail (phase de lancement) :
> aucun paiement en ligne n'est encore branché.

## Stack

- Next.js 16 (App Router, Turbopack) · React 19 · TypeScript
- Tailwind CSS v4 (tokens dans `app/globals.css`)
- Framer Motion (animations, respect de `prefers-reduced-motion`)
- Contenu typé dans `content/` — remplaçable par un CMS / Supabase plus tard

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production
```

## Structure

```
app/
  page.tsx                 accueil
  librairie/               catalogue + fiche produit (achat à l'unité)
  fiches/                  extraits gratuits
  cours/                   séquences de découverte et conceptualisation
  formation/               formations enseignants
  abonnement/              tarifs + comparatif
  ecoles/                  offre établissement + devis
  demande/                 commande sur mesure
  notre-approche/ a-propos/ faq/ contact/ connexion/
  cgv/ mentions-legales/ confidentialite/
  sitemap.ts robots.ts manifest.ts opengraph-image.tsx
components/
  ui/                      boutons, titres de section
  home/                    sections de la page d'accueil
  forms/                   formulaire de contact / devis (WhatsApp)
  navbar.tsx footer.tsx hero.tsx book-cover.tsx resource-card.tsx
content/
  resources.ts             catalogue (25 entrées de démonstration)
  taxonomy.ts              cycles, matières, types
  faq.ts
lib/
  site.ts                  coordonnées, navigation, tarifs
  catalogue.ts             filtres et helpers
  seo.ts                   JSON-LD
```

## À personnaliser avant mise en ligne

1. **Numéro de téléphone** — `lib/site.ts` → `phone`, `phoneHref`, `whatsapp`.
   La valeur actuelle (`+212 6 XX XX XX XX`) est un **placeholder**.
2. **Domaine** — `lib/site.ts` → `url` (utilisé par le sitemap, les OG et les canoniques).
3. **Tarifs** — `lib/site.ts` → `pricing` (150 DH enseignant / 500 DH école, mensuel).
4. **Catalogue** — remplacer `content/resources.ts` par les vrais titres et métadonnées
   quand les PDF arrivent ; ajouter `file` (URL Supabase) le moment venu.
5. **Pages légales** — `app/cgv`, `app/mentions-legales`, `app/confidentialite`
   sont des modèles à faire relire avant publication.

## Accessibilité & SEO

- Navigation clavier, `skip link`, `aria-current`, `aria-expanded`, focus visible.
- Contrastes validés sur les paires encre/crème/safran.
- `prefers-reduced-motion` respecté dans les animations.
- Métadonnées par page, canonical, Open Graph + image générée, `sitemap.xml`,
  `robots.txt`, JSON-LD (`EducationalOrganization`, `WebSite`, `Product`,
  `LearningResource`, `BreadcrumbList`).

## Prochaines étapes (fullstack)

1. Supabase : `profiles`, `schools`, `resources`, `orders`, `subscriptions`,
   `entitlements`, `requests`, `downloads_log` + RLS.
2. Auth enseignant / école, comptes multiples par établissement.
3. Stockage privé + URLs signées + filigrane nominatif sur les PDF.
4. Paiement (CMI / Stripe) et facturation ; en attendant : virement + activation manuelle.
5. Espace membre réel (bibliothèque, téléchargements, demandes, factures) et back-office.
